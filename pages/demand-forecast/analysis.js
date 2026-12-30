// Monthly scoring uses the last published regular batch for each team.
// The source adapter represents quantities already calculated by each ERP.
function sourceSales(row, month) {
  const index = row.sku.startsWith('DEMO-') ? Number(row.sku.slice(5)) % 13 : Number(row.sku.slice(3)) - 10680;
  const calendar = Number(month.slice(5));
  if (row.kind === '已停售') return 0;
  if (index === 3) return 0;
  const factor = row.country === 'CA' ? 0.8 : row.platform === 'Walmart' ? 1.1 : 1;
  return Math.round((1380 - index * 86 + ((calendar % 4) - 2) * 38) * factor);
}
const sourceName = (r) => (r.platform === 'Amazon' ? '领星' : '易仓');
const percentText = (n) => (n == null ? '—' : (100 * n).toFixed(2) + '%');
const score = (f, a) => (f > 0 && a != null ? Math.max(0, 1 - Math.abs(a - f) / f) : null);
const avg = (values) =>
  values.length && values.every((v) => v != null) ? values.reduce((a, b) => a + b, 0) / values.length : null;
const groupKey = (r) => [r.team, r.platform, r.country, r.sku].join('/');
const settingsKey = 'demand-rules';
const defaultRules = {
  weights: [20, 30, 50],
  limits: {
    全局: { enabled: true, error: 30, adjust: 50, count: 50, pass: 80 },
    ...Object.fromEntries(
      ['普通', '重点', '新品', '清货', '已停售'].map((kind) => [
        kind,
        { enabled: false, error: 30, adjust: 50, count: 50, pass: 80 },
      ]),
    ),
  },
};
const limitsFor = (rules, kind) => (rules.limits[kind]?.enabled ? rules.limits[kind] : rules.limits['全局']);
function adjustment(row, rules) {
  const limits = limitsFor(rules, row.kind);
  return row.values.flatMap((v, i) => {
    const p = row.prev[i];
    if (p === '' || v === '' || invalid(v) || +v === +p) return [];
    if (+p > 0 && +v === 0) return ['清零'];
    if (Math.abs(v - p) < limits.count) return [];
    if (+p === 0) return ['恢复需求'];
    if (Math.abs(v - p) * 100 >= limits.adjust * p) return [+v > +p ? '大幅上调' : '大幅下调'];
    return [];
  });
}
function entriesFor(b, role) {
  const groups = new Map();
  for (const t of b.tasks) {
    if (role !== people[0] && role !== t.owner) continue;
    for (const r of t.rows) {
      const id = groupKey(r);
      if (!groups.has(id))
        groups.set(id, { ...r, id, owners: new Set(), rows: [], values: Array(6).fill(0), missing: false });
      const g = groups.get(id);
      g.owners.add(t.owner);
      g.rows.push(r);
      if (!t.sent) {
        g.missing = true;
        continue;
      }
      r.values.forEach((v, i) => (g.values[i] += Number(v)));
    }
  }
  return groups;
}
function calculate(ref, month, index, rules) {
  const actual = month < now().slice(0, 7) ? sourceSales(ref, month) : null;
  const versions = Array.from({ length: 6 }, (_, lead) => index.get(shifted(month, -lead) + '|' + ref.id));
  const forecasts = versions.map((g, j) => (g && !g.missing ? g.values[j] : null));
  const accuracy = forecasts.map((f) => score(f, actual));
  const composite = accuracy.slice(1, 4).includes(null)
    ? null
    : rules.weights.reduce((sum, w, i) => sum + (w * accuracy[i + 1]) / 100, 0);
  return { month, actual, versions, forecasts, accuracy, composite };
}
function describe(ref, month, lead, index, rules) {
  const history = [0, -1, -2].map((d) => calculate(ref, shifted(month, d), index, rules));
  const sample = history[0];
  const row = sample.versions[lead] || ref;
  const limits = limitsFor(rules, row.kind);
  const f = sample.forecasts[lead],
    a = sample.actual;
  const diff = f == null || a == null ? null : a - f;
  const error = f > 0 && diff != null ? Math.abs(diff) / f : null;
  const quality = sample.accuracy[lead];
  const rolling = avg(history.map((v) => v.composite));
  const far = avg(history.map((v) => v.accuracy[3]));
  const direction = diff == null ? '—' : diff > 0 ? '低估' : diff < 0 ? '高估' : '一致';
  const sustained =
    diff && history.every((s) => s.forecasts[lead] > 0 && Math.sign(s.actual - s.forecasts[lead]) === Math.sign(diff));
  const risk =
    f == null
      ? '预测缺失'
      : a == null
        ? '未结月'
        : !f
          ? a
            ? '有销量无预测'
            : '无需求'
          : !a
            ? '有预测无销量'
            : error * 100 >= limits.error && Math.abs(diff) >= limits.count
              ? '预测' + (diff > 0 ? '偏低' : '偏高')
              : sustained
                ? '持续' + direction
                : '';
  const trust =
    rolling == null || far == null
      ? '样本不足'
      : Math.min(rolling, far) < 0.6
        ? '可信度低'
        : sustained || Math.min(rolling, far) < 0.8
          ? '重点关注'
          : '可信度高';
  return {
    ...row,
    ...sample,
    f,
    diff,
    error,
    quality,
    rolling,
    far,
    direction,
    risk,
    trust,
    pass: quality != null && quality * 100 >= limits.pass,
    base: sample.versions[lead]?.batch,
  };
}
function report(rows) {
  const valid = rows.filter((r) => r.quality != null);
  const sum = valid.reduce((a, r) => a + r.f, 0);
  return {
    n: valid.length,
    weighted: sum ? Math.max(0, 1 - valid.reduce((a, r) => a + Math.abs(r.diff), 0) / sum) : null,
    pass: valid.length ? valid.filter((r) => r.pass).length / valid.length : null,
    zero: rows.filter((r) => r.f === 0 && r.actual > 0).length,
    missing: rows.filter((r) => r.f == null).length,
    low: valid.filter((r) => r.diff > 0).length,
    high: valid.filter((r) => r.diff < 0).length,
  };
}
function excel(name, rows) {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), '明细');
  XLSX.writeFile(wb, name + '.xlsx');
}
const analytics = {
  data() {
    return {
      rules: JSON.parse(localStorage.getItem(settingsKey) || 'null') || clone(defaultRules),
      config: null,
      targetMonth: shifted(now().slice(0, 7), -1),
      lead: 1,
      filterTeam: '',
      filterPlatform: '',
      filterCountry: '',
      filterRisk: '',
      term: '',
      riskOnly: false,
      selectedGroup: '',
      allVersions: false,
      metric: '预测量',
      caseState: '',
      trendKey: 'weighted',
      correctionTab: '异常清单',
      cases: JSON.parse(localStorage.getItem('forecast-actions') || '[]'),
      selectedAlerts: [],
      noteOwner: '',
      analysisPage: 1,
      groupBy: '团队',
      showQuality: false,
    };
  },
  computed: {
    analysis() {
      return !this.task && ['偏差分析', '预测瀑布表', '质量看板', '异常与纠偏'].includes(this.view);
    },
    snapshots() {
      const published = this.available.slice().sort((a, b) => b.order - a.order);
      const index = new Map(),
        refs = new Map(),
        locked = new Set();
      const history = published.map((b) => {
        const groups = entriesFor(b, this.role);
        const baseline = new Set();
        const closed = this.phase(b) === '已结束';
        if (b.type === '常规' && closed) {
          for (const team of b.teams) {
            const key = b.month + '|' + team;
            if (!locked.has(key)) {
              baseline.add(team);
              locked.add(key);
            }
          }
        }
        for (const [id, g] of groups) {
          if (!refs.has(id)) refs.set(id, g);
          if (baseline.has(g.team)) index.set(b.month + '|' + id, { ...g, batch: b });
        }
        return { b, groups, baseline };
      });
      return { history, index, refs };
    },
    choices() {
      return Array.from({ length: 12 }, (_, i) => shifted(now().slice(0, 7), -1 - i));
    },
    scopeRows() {
      return [...this.snapshots.refs.values()].filter(
        (r) =>
          (!this.filterTeam || r.team === this.filterTeam) &&
          (!this.filterPlatform || r.platform === this.filterPlatform) &&
          (!this.filterCountry || r.country === this.filterCountry) &&
          [r.sku, r.name].join(' ').toLowerCase().includes(this.term.trim().toLowerCase()),
      );
    },
    analysisRows() {
      return this.scopeRows.map((r) => describe(r, this.targetMonth, this.lead, this.snapshots.index, this.rules));
    },
    highlights() {
      return report(this.analysisRows);
    },
    rankings() {
      const by = new Map();
      for (const r of this.analysisRows) {
        const name = r[this.groupBy === '团队' ? 'team' : this.groupBy === '平台' ? 'platform' : 'country'];
        if (!by.has(name)) by.set(name, []);
        by.get(name).push(r);
      }
      return Array.from(by, ([name, rows]) => ({ name, ...report(rows) })).sort(
        (a, b) => (b.weighted ?? -1) - (a.weighted ?? -1),
      );
    },
    trends() {
      return this.choices.map((month) => ({
        month,
        ...report(this.scopeRows.map((r) => describe(r, month, this.lead, this.snapshots.index, this.rules))),
      }));
    },
    focusGroup() {
      return this.scopeRows.find((r) => r.id === this.selectedGroup) || this.scopeRows[0];
    },
    waterMonths() {
      return Array.from({ length: 11 }, (_, i) => shifted(this.targetMonth, i - 5));
    },
    waterfall() {
      if (!this.focusGroup) return [];
      const rows = [];
      for (const { b, groups, baseline } of this.snapshots.history) {
        const g = groups.get(this.focusGroup.id);
        if (
          !g ||
          (!this.allVersions && !baseline.has(g.team)) ||
          !period(b.month).some((m) => this.waterMonths.includes(m))
        )
          continue;
        const data = this.waterMonths.map((m) => {
          const j = period(b.month).indexOf(m);
          if (j < 0) return '—';
          if (g.missing) return '未提交';
          const f = g.values[j];
          if (this.metric === '预测量') return f;
          if (m >= now().slice(0, 7)) return '—';
          const a = sourceSales(g, m);
          if (!f) return a ? '零预测异常' : '无需求';
          return percentText(this.metric === '准确率' ? score(f, a) : Math.abs(f - a) / f);
        });
        rows.push({ g, b, data });
      }
      return rows.reverse();
    },
    myCases() {
      return this.cases.filter(
        (c) => (this.planner || c.owner === this.role) && this.scopeRows.some((r) => r.id === c.id),
      );
    },
    alerts() {
      const rows = [];
      for (const r of this.analysisRows) {
        if (!r.risk || r.risk === '无需求') continue;
        for (const owner of r.owners)
          rows.push({
            ...r,
            owner,
            origin: r.base?.name || '无有效基准',
            key: [r.id, r.month, this.lead, owner, r.base?.id].join('|'),
            context: r.month + ' · M-' + this.lead + ' · 预测 ' + (r.f ?? '—') + ' / 实销 ' + r.actual,
          });
      }
      const scoped = new Set(this.scopeRows.map((g) => g.id));
      const seen = new Set();
      for (const { b } of this.snapshots.history)
        for (const t of b.tasks) {
          if (!t.sent || (!this.planner && this.role !== t.owner)) continue;
          for (const r of t.rows) {
            if (seen.has(r.id) || !scoped.has(groupKey(r))) continue;
            seen.add(r.id);
            const reasons = new Set(adjustment(r, this.rules));
            const n30 = Number(r.sales?.[4] || 0);
            const n7 = Number(r.sales?.[6] || 0);
            const limits = limitsFor(this.rules, r.kind);
            if (b.month === now().slice(0, 7)) {
              const m0 = Number(r.values[0]);
              if (r.values[0] !== '' && n30 > 0 && n30 > m0 * 1.15 && n30 - m0 >= limits.count)
                reasons.add('近期实销超预测');
              if (n30 > 0 && r.values.every((v) => +v === 0)) reasons.add('近期有销量，未来无预测');
              if (
                (n7 - (n30 * 7) / 30) * (r.values[1] - r.prev[1]) < 0 &&
                r.prev[1] &&
                Math.abs(r.values[1] - r.prev[1]) >= limits.count
              )
                reasons.add('销量与预测方向相反');
            }
            if (reasons.size)
              rows.push({
                ...r,
                id: groupKey(r),
                risk: [...reasons].join('、'),
                origin: b.name,
                context: (r.asin || r.sku) + ' · ' + r.values.join(' / ') + (r.note ? ' · ' + r.note : ''),
                key: b.id + '|' + r.id,
              });
          }
        }
      return rows;
    },
    chronological() {
      return [...this.trends].reverse();
    },
    riskOptions() {
      const set = new Set();
      const pool = this.correctionTab === '异常清单' ? this.alerts : this.myCases;
      for (const r of pool) {
        for (const tag of String(r.risk || '').split('、')) if (tag) set.add(tag);
      }
      return [...set];
    },
    caseOptions() {
      return this.correctionTab === '异常清单' ? ['待提醒', '已提醒留痕'] : ['已提醒留痕'];
    },
    listed() {
      if (this.view === '异常与纠偏') {
        let rows = this.correctionTab === '异常清单' ? this.alerts : this.myCases;
        if (this.filterRisk) rows = rows.filter((r) => String(r.risk || '').split('、').includes(this.filterRisk));
        if (this.caseState)
          rows = rows.filter((r) => (this.activeCase(r) ? '已提醒留痕' : '待提醒') === this.caseState);
        return rows;
      }
      return this.analysisRows.filter((r) => !this.riskOnly || (r.risk && r.risk !== '无需求'));
    },
    portion() {
      return this.listed.slice((this.analysisPage - 1) * 20, this.analysisPage * 20);
    },
    helpers() {
      const map = new Map();
      for (const g of this.snapshots.refs.values())
        map.set(g.id, describe(g, shifted(now().slice(0, 7), -1), 1, this.snapshots.index, this.rules));
      return map;
    },
  },
  watch: {
    listed() {
      this.analysisPage = 1;
      this.selectedAlerts = this.selectedAlerts.filter((k) => this.listed.some((r) => r.key === k));
    },
  },
  methods: {
    percentText,
    sourceSales,
    sourceName,
    groupKey,
    caseColor(state) {
      return state === '已提醒留痕' ? 'success' : 'warning';
    },
    drill(row) {
      if (row.month) this.targetMonth = row.month;
      else if (this.groupBy === '团队') this.filterTeam = row.name;
      else if (this.groupBy === '平台') this.filterPlatform = row.name;
      else this.filterCountry = row.name;
      this.riskOnly = false;
      this.view = '偏差分析';
      this.analysisPage = 1;
    },
    goWater(r) {
      this.selectedGroup = r.id;
      this.view = '预测瀑布表';
    },
    saveRules() {
      if (this.config.weights.some((w) => !(w > 0)) || this.config.weights.reduce((a, b) => a + b, 0) !== 100)
        return message.warning('三个权重均须大于零且合计为 100%');
      if (
        Object.values(this.config.limits).some((l) =>
          [l.error, l.adjust, l.count, l.pass].some((v) => v == null || v < 0),
        )
      )
        return message.warning('请补全阈值');
      this.rules = this.config;
      localStorage.setItem(settingsKey, JSON.stringify(this.rules));
      this.config = null;
      message.success('规则已更新');
    },
    clone(value) {
      return clone(value);
    },
    waterDetail(item) {
      this.selected = null;
      this.inspection = null;
      this.panelTitle = item.b.name + ' · ' + item.g.sku;
      this.logs = [
        period(item.b.month).join(' / '),
        ...item.g.rows.map((r) =>
          [
            r.owner,
            r.seller || r.sku,
            item.b.tasks.find((t) => t.owner === r.owner).sent ? r.values.join(' / ') : '未提交',
            r.note,
          ].join('　'),
        ),
      ];
      this.panel = true;
    },
    exportReport() {
      if (this.view === '异常与纠偏')
        return excel((this.correctionTab === '异常清单' ? this.targetMonth + '异常清单' : '计划建议留痕'), [
          ['SKU', '品名', '平台', '国家', '团队', '运营', '异常类型', '来源批次', '判断依据', '计划建议留痕', '留痕时间', '状态'],
          ...this.listed.map((r) => {
            const c = this.activeCase(r);
            return [
              r.sku,
              r.name,
              r.platform || r.id.split('/')[1],
              r.country || r.id.split('/')[2],
              r.team || r.id.split('/')[0],
              r.owner,
              r.risk,
              r.origin,
              r.context,
              c?.advice || '',
              c?.at || '',
              c ? '已提醒留痕' : '待提醒',
            ];
          }),
        ]);
      if (this.view === '预测瀑布表')
        return excel(this.focusGroup.sku + '-' + this.metric, [
          ['版本', ...this.waterMonths],
          ...this.waterfall.map((w) => [w.b.name, ...w.data]),
          ['实际销量', ...this.waterMonths.map((m) => (m < now().slice(0, 7) ? sourceSales(this.focusGroup, m) : '—'))],
        ]);
      excel(this.targetMonth + '偏差分析', [
        [
          '商品',
          '团队',
          '平台',
          '国家',
          '基准',
          '预测',
          '实销',
          '偏差量',
          '绝对偏差量',
          '偏差率',
          '准确率',
          '达成率',
          '综合',
          '滚动',
          '异常',
        ],
        ...this.listed.map((r) => [
          r.sku,
          r.team,
          r.platform,
          r.country,
          r.base?.name,
          r.f,
          r.actual,
          r.diff,
          r.diff == null ? '' : Math.abs(r.diff),
          r.error,
          r.quality,
          r.f ? r.actual / r.f : null,
          r.composite,
          r.rolling,
          r.risk,
        ]),
      ]);
    },
    activeCase(r) {
      return this.cases.find((c) => c.key === r.key);
    },
    pending(r) {
      return this.cases.find((c) => c.id === groupKey(r) && c.owner === r.owner);
    },
    advice(r) {
      return this.pending(r)?.advice || r.feedback;
    },
    selectAllAlerts(checked) {
      this.selectedAlerts = checked ? this.portion.map((r) => r.key) : [];
    },
    async startCase(r) {
      const existing = this.activeCase(r);
      const result = await box
        .prompt(r.risk + ' · ' + r.sku + ' · ' + r.owner, existing ? '补充计划建议' : '记录计划建议（留痕）', {
          inputPlaceholder: '请填写给运营的调整建议（留痕备查，不影响线上流程）',
          inputValue: existing?.advice || '',
          inputPattern: /\S/,
          inputErrorMessage: '请输入建议内容',
          confirmButtonText: '保存留痕',
          cancelButtonText: '取消',
        })
        .catch(() => null);
      if (!result) return;
      if (existing) {
        existing.advice = result.value;
        existing.at = now();
        existing.state = '已提醒留痕';
      } else {
        const { id, key, owner, name, sku, risk, origin, context } = r;
        this.cases.unshift({
          id,
          key,
          owner,
          name,
          sku,
          risk,
          origin,
          context,
          advice: result.value,
          state: '已提醒留痕',
          at: now(),
          opened: Date.now(),
        });
      }
      this.storeCases(false);
    },
    async batchRecordAdvice() {
      const targets = this.listed.filter((r) => this.selectedAlerts.includes(r.key));
      if (!targets.length) return;
      const result = await box
        .prompt('将为已勾选的 ' + targets.length + ' 条异常统一记录计划建议并留痕', '批量留痕建议', {
          inputPlaceholder: '例如：当前预测与近 30 天实销偏差较大，请核对未来 3 个月需求',
          inputPattern: /\S/,
          inputErrorMessage: '请输入建议内容',
          confirmButtonText: '批量保存留痕',
          cancelButtonText: '取消',
        })
        .catch(() => null);
      if (!result) return;
      const stamp = now();
      for (const r of targets) {
        const existing = this.activeCase(r);
        if (existing) {
          existing.advice = result.value;
          existing.at = stamp;
          existing.state = '已提醒留痕';
        } else {
          const { id, key, owner, name, sku, risk, origin, context } = r;
          this.cases.unshift({
            id,
            key,
            owner,
            name,
            sku,
            risk,
            origin,
            context,
            advice: result.value,
            state: '已提醒留痕',
            at: stamp,
            opened: Date.now(),
          });
        }
      }
      this.selectedAlerts = [];
      this.storeCases(false);
    },
    storeCases(switchTab = true) {
      localStorage.setItem('forecast-actions', JSON.stringify(this.cases));
      if (switchTab) {
        this.caseState = '';
        this.correctionTab = '建议留痕';
      }
      message.success('已保存计划建议留痕');
    },
  },
};
