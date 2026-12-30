const { ElMessage: message, ElMessageBox: box } = ElementPlus;
const key = 'forecast-review-4';
const people = ['计划专员', '陈晓', '林悦', '周宁'];
const teams = ['亚马逊组', '海外渠道组'];
const products = [
  '自动变光焊帽',
  '气体保护焊机',
  '等离子切割机',
  '无线角磨机',
  '焊接防护手套',
  '焊枪配件套装',
  '无刷冲击扳手',
  '电链锯套装',
  '焊接磁性定位器',
  '焊丝盘',
  '氩气流量计',
  '电极夹',
  '数字焊接面罩',
  '便携式逆变焊机',
];
const clone = (value) => JSON.parse(JSON.stringify(value));
const pad = (n) => String(n).padStart(2, '0');
const time = (d) =>
  [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-') +
  ' ' +
  pad(d.getHours()) +
  ':' +
  pad(d.getMinutes());
const now = () => time(new Date());
function shifted(month, i) {
  const [y, m] = month.split('-').map(Number);
  return time(new Date(y, m - 1 + i, 1)).slice(0, 7);
}
const period = (month) => Array.from({ length: 6 }, (_, i) => shifted(month, i));
const complete = (r) => r.values.every((v) => v !== '');
const invalid = (v) => v !== '' && (!/^\d+$/.test(v) || !Number.isSafeInteger(+v));
function basicIssue(row) {
  if (row.values.some(invalid)) return '请填写非负整数';
  if (!complete(row)) return '待补 ' + row.values.filter((v) => !v).length + ' 个月';
  if (!['已停售', '清货'].includes(row.kind) && row.values.every((v) => +v === 0) && !row.note.trim())
    return '请填写零预测原因';
  return '';
}
function catalog(owner, extra) {
  const amazon = owner !== '周宁';
  return products.slice(0, extra ? 14 : 13).map((name, i) => {
    const code = amazon && i === 5 ? 0 : i;
    const sku = 'HJ-' + (10680 + code);
    const country = owner === '林悦' ? 'CA' : 'US';
    const seller = amazon && i !== 12 ? sku + '-' + country + (i === 5 ? '-B' : '') : '';
    const platform = amazon ? 'Amazon' : 'Walmart';
    const team = teams[amazon ? 0 : 1];
    const asin = amazon && i !== 12 ? 'B0HJT' + (10210 + i) : '';
    return {
      owner,
      team,
      name: products[code],
      country,
      platform,
      seller,
      sku,
      id: [team, platform, country, amazon ? asin || '预售-' + sku : sku].join('/'),
      asin,
      kind: ['重点', '普通', '新品', '清货', '已停售'][i % 5],
    };
  });
}
function sales(index, base, row) {
  const n30 = row.kind === '已停售' ? 0 : Math.max(0, 1380 - index * 86);
  const lastYear = sourceSales(row, shifted(now().slice(0, 7), -12));
  const m3 = [-3, -2, -1].map((offset) => sourceSales(row, shifted(now().slice(0, 7), offset)));
  const n14 = Math.round((n30 * 14) / 30);
  const n7 = Math.round((n30 * 7) / 30);
  return [lastYear, ...m3, n30, n14, n7];
}
function buildRows(b, owner, batches, extra = false) {
  const prior = effectiveIndex(batches, b.month, b.id);
  return catalog(owner, extra)
    .filter((r) => inScope(b, r))
    .map((r, i) => {
      const cells = prior.get(r.id) || Array(6).fill(null);
      const source = cells.find(Boolean)?.row;
      const prev = cells.map((c) => c?.value ?? '');
      const values = r.kind === '已停售' ? Array(6).fill('0') : prev.slice();
      return {
        ...r,
        prev,
        values,
        initial: values.slice(),
        note: '',
        feedback: source?.feedback || '',
        sales: sales(products.indexOf(r.name), cells[period(b.month).indexOf(now().slice(0, 7))]?.value, r),
      };
    });
}
function generate(b, batches) {
  b.order = 1 + Math.max(0, ...batches.map((item) => item.order || 0));
  b.originalDeadline = b.deadline;
  b.tasks = people
    .slice(1)
    .map((owner) => ({
      owner,
      baseAt: Date.now(),
      rows: buildRows(
        b,
        owner,
        batches,
        batches.some((batch) => batch.tasks.some((t) => t.owner === owner && t.rows.some((r) => r.sku === 'HJ-10693'))),
      ),
      events: [],
      sent: 0,
      saved: false,
    }))
    .filter((t) => t.rows.length);
  if (b.large)
    for (const t of b.tasks) {
      const original = t.rows.slice();
      while (t.rows.length < 987) {
        const i = t.rows.length;
        const r = clone(original[i % original.length]);
        r.sku = 'DEMO-' + i;
        r.id = r.team + '/' + r.country + '/' + r.sku;
        r.seller = r.platform === 'Amazon' ? r.sku : '';
        r.asin = '';
        r.prev = Array(6).fill('');
        r.values = Array(6).fill(r.kind === '已停售' ? '0' : '');
        r.initial = r.values.slice();
        t.rows.push(r);
      }
    }
  b.draft = false;
}
function seed() {
  const batches = [];
  const month = now().slice(0, 7);
  const future = (days, hhmm = '18:00') =>
    time(new Date(Date.now() + days * 86400000)).slice(0, 10) + ' ' + hhmm;
  const past = (days, hhmm = '10:00') =>
    time(new Date(Date.now() - days * 86400000)).slice(0, 10) + ' ' + hhmm;
  const markDraftProgress = (b, keepFilledRatio = 0.6, at) => {
    for (const t of b.tasks) {
      t.saved = true;
      t.sent = 0;
      const active = t.rows.filter((r) => r.kind !== '已停售');
      const fillCount = Math.max(1, Math.floor(active.length * keepFilledRatio));
      active.forEach((r, idx) => {
        if (idx < fillCount) {
          r.values = r.values.map((v, k) =>
            v !== '' ? String(Math.max(0, Number(v) + (k === 0 ? 20 : 0))) : String(860 - idx * 45 + k * 15),
          );
          if (idx === 0) r.note = '结合近 7 天销量小幅上调';
        } else {
          r.values[5] = '';
        }
      });
      t.events.unshift({
        at: at || past(1, '16:30'),
        action: '暂存',
        rows: t.rows.map(({ id, values, note }) => ({ id, values: values.slice(), note })),
      });
    }
  };

  for (let i = 0; i < 2; i++) {
    const start = shifted(month, -1);
    const b = {
      id: 'YC' + start.replace('-', '') + '0' + (i + 1),
      name: start + (i ? ' 第二版' : ' 第一版'),
      slot: i + 1,
      type: '常规',
      teams: [...teams],
      month: start,
      deadline: start + (i ? '-23' : '-08') + ' 18:00',
      tasks: [],
      events: [],
      closed: true,
    };
    generate(b, batches);
    for (const t of b.tasks) {
      t.rows.forEach((r, j) => {
        if (r.kind !== '已停售') {
          const base = j < 2 ? 980 - j * 110 : 1220 + i * 45 - j * 75;
          r.values = r.values.map((v, k) => String(Math.max(0, base + k * 18)));
        }
      });
      t.sent = Date.parse(start + (i ? '-22' : '-07') + 'T10:00');
      t.events.push({ at: time(new Date(t.sent)), action: '提交', rows: clone(t.rows) });
    }
    batches.unshift(b);
  }

  // 当月常规第一版（进行中，各运营均为「填报中」，保留第二版为草稿供「发布常规预测」使用）
  const regular1 = {
    id: 'YC' + month.replace('-', '') + '01',
    name: month + ' 第一版',
    slot: 1,
    type: '常规',
    teams: [...teams],
    month,
    planned: past(2, '09:30'),
    publishedAt: past(2, '09:30'),
    deadline: future(3, '18:00'),
    tasks: [],
    events: [past(2, '09:30') + ' 计划专员 发布 ' + month + ' 第一版'],
    closed: false,
  };
  generate(regular1, batches);
  markDraftProgress(regular1, 0.55, past(1, '17:20'));
  batches.unshift(regular1);

  // 当月临时预测-01（指定商品，进行中，各运营均为「填报中」）
  const pickedIds = people.slice(1).flatMap((owner) =>
    catalog(owner, false)
      .slice(0, 4)
      .map((r) => r.id),
  );
  const temp1 = {
    id: 'LS' + month.replace('-', '') + '01',
    name: month + ' 临时预测-01',
    type: '临时',
    scope: '指定销售商品',
    teams: [...teams],
    owners: [],
    ids: pickedIds,
    reason: '营销活动调整',
    instruction: '重点大促商品备货复核，请优先确认未来 3 个月需求',
    month,
    publishedAt: past(1, '11:00'),
    deadline: future(2, '18:00'),
    tasks: [],
    events: [past(1, '11:00') + ' 计划专员 发布 营销活动调整'],
    closed: false,
  };
  generate(temp1, batches);
  markDraftProgress(temp1, 0.5, past(0, '10:15'));
  batches.unshift(temp1);

  // 当月临时预测-02（按团队，进行中，各运营均为「填报中」）
  const temp2 = {
    id: 'LS' + month.replace('-', '') + '02',
    name: month + ' 临时预测-02',
    type: '临时',
    scope: '按团队',
    teams: [...teams],
    owners: [],
    ids: [],
    reason: '销量突然增长',
    instruction: '近期多款核心产品日均销量高于预期，请复核并更新需求',
    month,
    publishedAt: past(1, '15:00'),
    deadline: future(4, '18:00'),
    tasks: [],
    events: [past(1, '15:00') + ' 计划专员 发布 销量突然增长'],
    closed: false,
  };
  generate(temp2, batches);
  markDraftProgress(temp2, 0.4, past(0, '11:40'));
  batches.unshift(temp2);

  // 运营主动调整草稿（陈晓，进行中，「填报中」）
  const selfIds = catalog('陈晓', false)
    .slice(1, 4)
    .map((r) => r.id);
  const selfAdjust = {
    id: 'LS' + month.replace('-', '') + '03',
    name: month + ' 陈晓 主动调整-01',
    type: '临时',
    scope: '指定销售商品',
    teams: ['亚马逊组'],
    owners: [],
    ids: selfIds,
    reason: '商品链接恢复',
    instruction: '原受限链接已恢复可售，补报后续需求',
    month,
    publishedAt: past(0, '09:20'),
    deadline: future(5, '18:00'),
    tasks: [],
    events: [past(0, '09:20') + ' 陈晓 主动调整 商品链接恢复'],
    closed: false,
    self: true,
  };
  generate(selfAdjust, batches);
  markDraftProgress(selfAdjust, 0.5, past(0, '14:05'));
  batches.unshift(selfAdjust);

  return batches;
}
const ask = async (text) =>
  box.confirm(text, '操作确认', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' }).then(
    () => true,
    () => false,
  );
function prepareBatches() {
  const data = JSON.parse(localStorage.getItem(key) || 'null') || seed();
  data
    .slice()
    .reverse()
    .forEach((b, i) => {
      b.order ??= i + 30;
      b.originalDeadline ??=
        b.events
          .findLast((v) => v.includes('延期 '))
          ?.split('延期 ')[1]
          .split(' → ')[0] || b.deadline;
    });
  if (!data.some((b) => b.archive)) {
    const anchor = now().slice(0, 7);
    for (let i = 2; i <= 17; i++) {
      const month = shifted(anchor, -i);
      if (data.some((b) => b.month === month && !b.draft && !b.void)) continue;
      const b = {
        archive: true,
        id: 'H' + month,
        name: month + ' 月末版',
        month,
        teams: [...teams],
        type: '常规',
        deadline: month + '-28 18:00',
        events: [],
        closed: true,
      };
      generate(b, []);
      b.order = 1 - i;
      for (const t of b.tasks) {
        t.sent = Date.parse(month + '-25T10:00');
        t.rows.forEach((r, j) => {
          r.values = period(month).map((m, k) => {
            if (r.kind === '已停售' || j === 6) return '0';
            return String(Math.round((1310 - j * 83) * (1 + (((i + j + k) % 5) - 2) * 0.14)));
          });
        });
      }
      data.push(b);
    }
  }
  ensureCycles(data, now().slice(0, 7));
  return data;
}
Vue.createApp({
  mixins: [analytics, worksheet, cycleManagement, forecastHelp],
  data() {
    return {
      people,
      teams,
      batches: prepareBatches(),
      priorityFirst: true,
      reference: null,
      focusMonth: -1,
      lastCell: null,
      role: people[0],
      operator: people[1],
      view: '预测批次',
      task: null,
      work: [],
      batchId: '',
      mode: '商品明细',
      filters: {},
      query: {},
      tab: '全部',
      size: 20,
      page: 1,
      checked: [],
      showSales: false,
      editing: false,
      form: {},
      extending: false,
      deadline: '',
      target: null,
      panel: false,
      panelTitle: '',
      selected: null,
      inspection: null,
      logs: [],
      clock: now(),
    };
  },
  mounted() {
    const cached = JSON.parse(localStorage.getItem(key) || '[]');
    if (this.batches.some((b) => !b.archive && !cached.some((v) => v.id === b.id))) this.persist();
    window.addEventListener('storage', this.refreshFromStorage);
    this.timer = setInterval(() => {
      this.clock = now();
    }, 1000);
  },
  unmounted() {
    window.removeEventListener('storage', this.refreshFromStorage);
    clearInterval(this.timer);
  },
  computed: {
    planner() {
      return this.role === people[0];
    },
    menus() {
      return [this.planner ? '预测批次' : '我的任务', '预测明细', '偏差分析', '预测瀑布表', '质量看板', '异常与纠偏'];
    },
    detail() {
      return this.view === '预测明细';
    },
    sheet() {
      return this.detail || !!this.task;
    },
    summary() {
      return this.detail && this.mode !== '商品明细';
    },
    globalSummary() {
      return this.detail && this.mode === 'SKU 全局汇总';
    },
    available() {
      return this.batches.filter((b) => !b.draft && !b.void && (this.planner || this.mine(b)));
    },
    batch() {
      return this.batches.find((b) => b.id === this.batchId);
    },
    months() {
      return this.latest ? period(this.currentMonth) : this.batch ? period(this.batch.month) : [];
    },
    editable() {
      return this.task && !this.task.sent && this.phase(this.batch) === '进行中';
    },
    salesTitles() {
      return ['去年同期', ...[-3, -2, -1].map((i) => shifted(now().slice(0, 7), i)), '近30天', '近14天', '近7天'];
    },
    source() {
      if (this.task) return this.work;
      if (this.latest) return this.latestRows;
      if (this.detail)
        return (
          this.batch?.tasks.filter((t) => t.sent && (this.planner || t.owner === this.role)).flatMap((t) => t.rows) ||
          []
        );
      return (this.planner ? this.batches : this.available).map((b) => ({
        ...b,
        state: this.planner ? this.phase(b) : this.status(b, this.mine(b)),
      }));
    },
    filterFields() {
      const fields = this.sheet
        ? {
            platform: '平台',
            country: '国家',
            kind: '产品状态',
            ...(this.detail && this.planner ? { owner: '运营' } : {}),
          }
        : { type: '批次类型' };
      return Object.entries(fields).map(([key, label]) => ({
        key,
        label,
        values: [...new Set(this.source.map((r) => r[key]))],
      }));
    },
    filtered() {
      const terms = (this.query.keyword || '').toLowerCase().split(/[，,\s]+/);
      const rows = this.source.filter(
        (r) =>
          terms.some((s) => [r.name, r.id, r.asin, r.sku, r.seller].join(' ').toLowerCase().includes(s)) &&
          this.filterFields.every((f) => !this.query[f.key] || this.query[f.key] === r[f.key]),
      );
      if (!this.summary) return rows;
      const sums = new Map();
      for (const row of rows) {
        const id = this.globalSummary ? row.sku : [row.sku, row.country, row.platform].join('/');
        if (!sums.has(id))
          sums.set(id, {
            ...row,
            id,
            platform: this.globalSummary ? '全平台' : row.platform,
            country: this.globalSummary ? '全国家' : row.country,
            itemCount: 0,
            values: Array(6).fill('0'),
          });
        const sum = sums.get(id);
        sum.itemCount += 1;
        sum.pendingInput ||= row.pendingInput;
        sum.missing ||= row.missing;
        sum.values = sum.values.map((v, i) =>
          v === '' || row.values[i] === '' ? '' : String(+v + Number(row.values[i])),
        );
      }
      return [...sums.values()];
    },
    tabs() {
      if (this.task) return ['全部', '待填写', '已填写', '异常', '已修改'];
      if (this.detail) return ['全部'];
      return this.planner
        ? ['全部', '草稿', '进行中', '已逾期', '已结束', '已作废']
        : ['全部', '待填报', '填报中', '已提交', '逾期未提交', '已关闭'];
    },
    nextTask() {
      if (this.planner || this.sheet) return null;
      return this.results
        .filter(this.needsAction)
        .sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'))[0];
    },
    fillProgress() {
      return this.percent(this.work.filter(complete).length, this.work.length);
    },
    results() {
      const rows = this.filtered.filter(
        (r) => this.matches(r, this.tab) || (this.editable && this.lastCell?.id === r.id),
      );
      if (this.sheet || !this.priorityFirst) return rows;
      return rows.sort((a, b) => Number(this.needsAction(b)) - Number(this.needsAction(a)));
    },
    visible() {
      return this.results.slice((this.page - 1) * this.size, this.page * this.size);
    },
    headers() {
      return [
        '批次',
        '明细标识',
        'SKU',
        '品名',
        '国家',
        '平台',
        '运营',
        'Seller SKU',
        'ASIN',
        ...this.months,
        '预测备注',
      ];
    },
  },
  watch: {
    results(rows) {
      this.checked = this.checked.filter((id) => this.visible.some((r) => r.id === id));
      this.page = Math.min(this.page, Math.ceil(rows.length / this.size) || 1);
    },
  },
  methods: {
    refreshFromStorage(e) {
      if (e.key !== key || !e.newValue) return;
      const active = this.task;
      this.batches = prepareBatches();
      if (active) {
        this.task = this.batch && this.mine(this.batch);
        if (
          !this.task ||
          this.task.sent !== active.sent ||
          this.task.rows.map((r) => r.id).join() !== active.rows.map((r) => r.id).join()
        ) {
          this.task = null;
          this.reset();
          message.warning('其他窗口已更新当前任务，请重新进入查看');
        }
      }
    },
    needsAction(b) {
      return this.planner ? ['草稿', '进行中', '已逾期'].includes(b.state) : ['待填报', '填报中'].includes(b.state);
    },
    barColor(b) {
      if (b.state.includes('逾期')) return '#f56c6c';
      return this.needsAction(b) ? '#409eff' : '#a5c9f2';
    },
    behindSales(row, j) {
      if (j > 1 || row.kind === '已停售') return false;
      const n30 = Number(row.sales?.[4] || 0);
      const val = row.values?.[j];
      if (!n30 || val === '' || invalid(val)) return false;
      const num = Number(val);
      return n30 > num * 1.15 && n30 - num >= 50;
    },
    hasBehindSales(row) {
      return this.behindSales(row, 0) || this.behindSales(row, 1);
    },
    delta(row, j) {
      if (!this.direction(row, j)) return '';
      const previous = Number(row.prev[j]);
      const change = Number(row.values[j]) - previous;
      const sign = change > 0 ? '+' : '';
      return previous
        ? '较上版 ' + sign + change + ' 件（' + sign + ((change / previous) * 100).toFixed(1) + '%）'
        : '从 0 增至 ' + change + ' 件';
    },
    locate(row, i) {
      const j = row.values.findIndex((v) => v === '' || invalid(v));
      if (j < 0) this.reference = row;
      else this.focus(i, j);
    },
    period,
    complete,
    invalid,
    now,
    issue(row) {
      return basicIssue(row) || (!row.note.trim() && adjustment(row, this.rules).length ? '请填写调整原因' : '');
    },
    percent: (a, b) => (b ? Math.min(a < b ? 99 : 100, Math.round((a / b) * 100)) : 0),
    tag: (s) =>
      ['已提交', '已结束', '重点'].includes(s)
        ? 'success'
        : ['逾期未提交', '已逾期'].includes(s)
          ? 'danger'
          : ['清货', '填报中'].includes(s)
            ? 'warning'
            : ['进行中', '新品'].includes(s)
              ? 'primary'
              : 'info',
    phase(b) {
      if (b.void) return '已作废';
      if (b.draft) return '草稿';
      if (b.closed) return '已结束';
      if (b.deadline && b.deadline <= this.clock) return b.tasks.every((t) => t.sent) ? '已结束' : '已逾期';
      return '进行中';
    },
    status(b, t) {
      if (t.sent) return '已提交';
      if (b.closed) return '已关闭';
      if (b.deadline && b.deadline <= this.clock) return '逾期未提交';
      return t.saved ? '填报中' : '待填报';
    },
    mine(b) {
      return b.tasks.find((t) => t.owner === this.role);
    },
    items(b) {
      return this.planner ? b.tasks.flatMap((t) => t.rows) : this.mine(b).rows;
    },
    progress(b) {
      const rows = this.items(b);
      return this.planner
        ? [b.tasks.filter((t) => t.sent).length, b.tasks.length]
        : [rows.filter(complete).length, rows.length];
    },
    matches(r, label) {
      if (label === '全部') return true;
      if (!this.task) return r.state === label;
      if (label === '待填写') return !complete(r);
      if (label === '已填写') return complete(r);
      if (label === '异常') return !!this.issue(r);
      return r.values.some((v, i) => v !== r.initial[i]);
    },
    count(label) {
      return this.filtered.filter((r) => this.matches(r, label)).length;
    },
    paginate(n) {
      this.lastCell = null;
      this.range = [];
      this.scrollTop = 0;
      this.page = n;
      this.checked = [];
      this.$refs.matrix?.scrollTo(0, 0);
    },
    search() {
      this.query = { ...this.filters };
      if (this.detail) this.batchId = this.filters.batch;
      this.tab = '全部';
      this.paginate(1);
    },
    reset() {
      this.filters = { batch: this.batchId };
      this.search();
    },
    leave() {
      return !this.task || JSON.stringify(this.work) === JSON.stringify(this.task.rows) || ask('放弃尚未保存的更改？');
    },
    async changeRole(role) {
      if (role === this.role || !(await this.leave())) return;
      this.task = null;
      if (role !== people[0]) this.operator = role;
      this.role = role;
      this.go(this.menus[0]);
    },
    async go(view, id) {
      if (!(await this.leave())) return;
      this.task = null;
      this.size = 20;
      this.showQuality = false;
      this.view = view;
      this.periodView = id ? '按历史批次查看' : '当前生效预测';
      this.mode = '商品明细';
      this.batchId = this.latest
        ? ''
        : id || this.available.find((b) => b.tasks.some((t) => t.sent && (this.planner || t.owner === this.role)))?.id;
      this.reset();
    },
    open(row) {
      const b = this.batches.find((item) => item.id === row.id);
      if (this.planner && b.draft) return this.edit(b);
      if (this.planner) {
        this.inspection = null;
        this.selected = b;
        this.panelTitle = b.name + ' · 填报进度';
        this.logs = b.events;
        this.panel = true;
        return;
      }
      this.batchId = b.id;
      this.size = b.large ? 1000 : 20;
      this.showQuality = false;
      this.task = this.mine(b);
      this.work = clone(this.task.rows);
      this.reset();
    },
    persist(info) {
      try {
        localStorage.setItem(key, JSON.stringify(this.batches.filter((b) => !b.archive)));
        if (info) message.success(info);
        return true;
      } catch {
        message.error('浏览器存储空间不足，本次编辑仅在本页有效，请导出留存');
        return false;
      }
    },
    original(row) {
      return this.batches.find((b) => b.id === row.id);
    },
    async finish(row, cancel = false) {
      const b = this.original(row);
      if (
        !(await ask(
          cancel ? '确认作废「' + b.name + '」？' : '结束「' + b.name + '」后将锁定全部任务，未提交草稿仅供追溯。',
        ))
      )
        return;
      b.draft = false;
      b.void = cancel;
      b.closed = true;
      if (cancel) ensureCycles(this.batches, this.currentMonth);
      this.persist(cancel ? '已作废' : '批次已结束');
    },
    extend(row) {
      this.target = this.original(row);
      this.deadline = time(new Date(Math.max(Date.now(), Date.parse(row.deadline.replace(' ', 'T'))) + 86400000));
      this.extending = true;
    },
    saveDeadline() {
      if (!this.deadline || this.deadline <= now() || this.deadline <= this.target.deadline)
        return message.warning('请选择晚于原截止时间且在未来的时间');
      this.target.events.unshift(now() + ' 计划专员延期 ' + this.target.deadline + ' → ' + this.deadline);
      this.target.deadline = this.deadline;
      this.extending = false;
      this.persist('已延期');
    },
    remind(t) {
      this.selected.events.unshift(now() + ' 模拟催办 ' + t.owner);
      this.persist('已记录模拟催办');
    },
    async feedback(row) {
      const res = await box.prompt('计划备注', '反馈给' + row.owner, { inputValue: row.feedback }).catch(() => null);
      if (res) {
        (row.originRow || row).feedback = res.value || '';
        this.persist('已更新反馈');
      }
    },
    inspect(task) {
      this.inspection = { batch: this.selected, task };
      this.selected = null;
      this.panelTitle = task.owner + ' · 填报记录';
      this.logs = task.events.map((e) => e.at + ' ' + e.action);
    },
    history(row) {
      this.inspection = null;
      this.selected = null;
      this.panelTitle = row.name + ' · 预测记录';
      this.logs = [];
      for (const b of this.available)
        for (const t of b.tasks) {
          if (!this.planner && t.owner !== this.role) continue;
          for (const e of t.events) {
            const r = e.rows.find((r) => r.id === row.id);
            if (r)
              this.logs.push(
                e.at +
                  '　' +
                  t.owner +
                  ' · ' +
                  e.action +
                  '　' +
                  b.name +
                  '（' +
                  b.month +
                  ' 起） ' +
                  r.values.map((v) => v || '—').join(' / ') +
                  '　' +
                  r.note,
              );
          }
        }
      if (!this.logs.length) this.logs = ['暂无操作记录'];
      this.panel = true;
    },

    canEdit() {
      this.clock = now();
      if (this.editable) return true;
      message.warning('当前任务已锁定');
      return false;
    },
    sync() {
      if (!this.canEdit()) return;
      const added = buildRows(this.batch, this.role, this.batches, true).filter(
        (r) => !this.batch.tasks.some((t) => t.rows.some((w) => w.id === r.id)),
      );
      if (!added.length) return message.info('暂无新增商品');
      this.work.push(...added);
      this.reset();
      this.save('同步新增 ' + added.length + ' 条商品，已保存草稿');
    },
    selectAll(value) {
      this.checked = value ? this.visible.map((r) => r.id) : [];
    },
    async bulk(action) {
      if (!(await ask(action + '将覆盖所选 ' + this.checked.length + ' 条商品的预测，继续？')) || !this.canEdit())
        return;
      this.checkpoint();
      for (const r of this.visible.filter((r) => this.checked.includes(r.id)))
        r.values = action === '批量填零' ? Array(6).fill('0') : r.prev.map((v, i) => v || r.values[i]);
      this.checked = [];
      message.success('已更新，请保存草稿');
    },
    previous(r, j) {
      const p = r.prev[j];
      return p === ''
        ? '暂无上版'
        : (this.direction(r, j) === 'up' ? '↑ ' : this.direction(r, j) === 'down' ? '↓ ' : '') + '上版 ' + p;
    },
    direction(r, j) {
      const a = r.values[j],
        b = r.prev[j];
      if (!a || !b || +a === +b || invalid(a)) return '';
      return +a > +b ? 'up' : 'down';
    },
    focus(i, j) {
      const matrix = this.$refs.matrix;
      if (!matrix || i < 0 || i >= this.visible.length) return;
      if (this.virtual && (i < this.startIndex || i >= this.startIndex + this.windowRows.length)) {
        matrix.scrollTop = i * 80;
        this.scrollTop = matrix.scrollTop;
      }
      this.$nextTick(() => {
        const input = matrix.querySelector('[data-position="' + i + '-' + j + '"]');
        if (!input) return;
        input.focus({ preventScroll: true });
        input.select();
        input.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      });
    },
    nextCell(e, i, j) {
      const k = i * 6 + j + (e.shiftKey ? -1 : 1);
      if (k >= 0 && k < this.visible.length * 6) {
        e.preventDefault();
        this.focus(Math.floor(k / 6), k % 6);
      }
    },
    paste(e, i, j) {
      e.preventDefault();
      const matrix = e.clipboardData
        .getData('text/plain')
        .replace(/\r/g, '')
        .replace(/\n$/, '')
        .split('\n')
        .map((line) => line.split('\t').map((v) => v.trim()));
      const rows = this.visible.slice(i, i + matrix.length);
      if (rows.length !== matrix.length || matrix.some((line) => line.length + j > 6))
        return message.error('粘贴超出本页或六个月范围');
      for (const [k, line] of matrix.entries()) {
        const pos = line.findIndex(invalid);
        if (pos >= 0) return message.error(rows[k].sku + ' ' + this.months[j + pos] + ' 仅允许非负整数');
      }
      this.checkpoint();
      matrix.forEach((line, k) => rows[k].values.splice(j, line.length, ...line));
      message.success('已粘贴 ' + rows.length + ' 行');
    },
    record(action) {
      this.task.events.unshift({
        action,
        at: now(),
        rows: this.task.rows.map(({ id, values, note }) => ({ id, values: values.slice(), note })),
      });
    },
    save(info) {
      if (!this.canEdit()) return;
      this.task.rows = clone(this.work);
      this.task.saved = true;
      this.lastSaved = now().slice(11) + ' 已保存';
      this.record('暂存');
      this.persist(typeof info === 'string' ? info : '草稿已保存');
    },
    async submit() {
      if (!this.canEdit() || this.detectConflicts()) return;
      const errors = this.work.filter(this.issue);
      if (errors.length) {
        this.reset();
        this.tab = '异常';
        return message.error(errors.length + ' 条商品待处理，请检查月份和调整原因');
      }
      if (!(await ask('提交全部 ' + this.work.length + ' 条预测？提交后立即生效。')) || !this.canEdit()) return;
      if (this.detectConflicts()) return;
      this.task.rows = clone(this.work);
      this.task.sent = Date.now();
      if (this.batch.self) this.batch.closed = true;
      this.task.firstSent ??= this.task.sent;
      this.record('提交');
      this.reset();
      this.persist('预测已提交');
    },
    async withdraw() {
      if (!(await ask('撤回后本版预测暂时失效，请在截止前重新提交。'))) return;
      this.clock = now();
      if (this.phase(this.batch) !== '进行中') return message.error('已过截止时间');
      this.task.sent = 0;
      this.task.saved = true;
      this.record('撤回');
      this.persist('已撤回');
    },
    download() {
      let data;
      if (this.sheet) {
        const rows = this.task ? this.work : this.results;
        data = [
          this.latest ? [...this.headers, '覆盖情况', ...this.months.map((m) => m + ' 来源')] : this.headers,
          ...rows.map((r) => [
            this.latest ? (this.summary ? this.mode : r.sourceLabel) : this.batchId,
            r.id,
            r.sku,
            r.name,
            r.country,
            r.platform,
            ...(this.summary ? ['', '', ''] : [r.owner, r.seller, r.asin]),
            ...r.values,
            this.summary ? '' : r.note,
            ...(this.latest
              ? [
                  r.pendingInput ? '有未提交任务' : r.missing ? '存在缺失' : '完整',
                  ...(this.summary ? Array(6).fill('汇总') : r.sources),
                ]
              : []),
          ]),
        ];
      } else
        data = [
          ['批次编号', '名称', '类型', '起始月', '截止时间', '状态', '完成数', '总数'],
          ...this.results.map((b) => [b.id, b.name, b.type, b.month, b.deadline, b.state, ...this.progress(b)]),
        ];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(data), '预测');
      XLSX.writeFile(wb, (this.latest ? '当前生效预测' : this.sheet ? this.batch.name : this.view) + '.xlsx');
    },
    async upload(event) {
      const file = event.target.files[0];
      event.target.value = '';
      if (!file) return;
      const task = this.task;
      try {
        const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' });
        const [titles, ...rows] = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {
          header: 1,
          defval: '',
          blankrows: false,
        });
        if (!rows.length || JSON.stringify(titles) !== JSON.stringify(this.headers))
          throw Error('请使用本任务导出的模板');
        const seen = new Set();
        this.importErrors = [];
        const updates = rows.map((cells, i) => {
          const r = this.work.find((w) => w.id === cells[1]);
          if (!r || seen.has(r.id) || cells[0] !== this.batchId || cells[6] !== this.role || String(cells[2]) !== r.sku)
            return this.importErrors.push([i + 2, cells[2], '重复或不属于本任务']);
          seen.add(r.id);
          const values = cells.slice(9, 15).map((v) => String(v).trim());
          if (values.some(invalid)) return this.importErrors.push([i + 2, cells[2], '预测数量无效']);
          return { r, values, note: String(cells[15]) };
        });
        if (this.importErrors.length) {
          excel('预测导入错误', [['行号', 'SKU', '错误说明'], ...this.importErrors]);
          return message.error(this.importErrors.length + ' 行错误，已下载明细，未写入');
        }
        if (
          (await ask('已匹配 ' + updates.length + ' 条明细，覆盖对应预测及备注？')) &&
          task === this.task &&
          this.canEdit()
        ) {
          this.checkpoint();
          updates.forEach(({ r, values, note }) => Object.assign(r, { values, note }));
          this.save('导入成功，已保存草稿');
        }
      } catch (err) {
        message.error(err.message);
      }
    },
  },
})
  .use(ElementPlus, {
    locale: {
      name: 'zh-cn',
      el: {
        pagination: { pagesize: '条/页', goto: '前往', pageClassifier: '页' },
        datepicker: {
          now: '此刻',
          today: '今天',
          confirm: '确认',
          cancel: '取消',
          year: '年',
          selectDate: '选择日期',
          selectTime: '选择时间',
          weeks: { sun: '日', mon: '一', tue: '二', wed: '三', thu: '四', fri: '五', sat: '六' },
          ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => ['month' + (i + 1), i + 1 + '月'])),
          months: Object.fromEntries(
            'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').map((m, i) => [m, i + 1 + '月']),
          ),
        },
        select: { noMatch: '无匹配数据', noData: '暂无数据', placeholder: '请选择' },
      },
    },
  })
  .mount('#forecast');
