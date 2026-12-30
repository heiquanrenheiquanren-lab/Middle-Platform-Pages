// Use the actual submission time, independently for each sales item and target month.
function effectiveIndex(batches, month, exclude) {
  const months = period(month),
    index = new Map();
  for (const b of batches) {
    if (b.void || b.draft || b.id === exclude || b.month > months[5]) continue;
    const targets = period(b.month);
    const offsets = months.map((m) => targets.indexOf(m));
    if (offsets.every((i) => i < 0)) continue;
    for (const t of b.tasks) {
      if (!t.sent) continue;
      for (const row of t.rows) {
        if (!index.has(row.id)) index.set(row.id, Array(6).fill(null));
        const cells = index.get(row.id);
        offsets.forEach((i, j) => {
          if (i < 0 || row.values[i] === '' || cells[j]?.sent >= t.sent) return;
          cells[j] = { value: row.values[i], sent: t.sent, b, row };
        });
      }
    }
  }
  return index;
}
function ensureCycles(batches, month) {
  const existing = batches
    .filter((b) => b.type === '常规' && b.month === month && !b.void)
    .sort((a, b) => a.order - b.order);
  for (const [i, b] of existing.entries()) {
    b.slot ??= b.name.includes('第二版') ? 2 : b.name.includes('第一版') ? 1 : i + 1;
    if (b.draft && !('planned' in b)) {
      b.planned = '';
      b.deadline = '';
    }
  }
  const added = [];
  for (const slot of [1, 2]) {
    if (existing.some((b) => b.slot === slot) || existing.length + added.length >= 2) continue;
    const code = month.replace('-', '') + '-' + slot;
    const suffix = batches.filter((b) => b.type === '常规' && b.month === month && b.slot === slot && b.void).length;
    added.push({
      id: 'CG' + code + (suffix ? '-' + suffix : ''),
      month,
      slot,
      name: month + ' 第' + (slot === 1 ? '一' : '二') + '版预测' + (suffix ? '（重建' + suffix + '）' : ''),
      type: '常规',
      teams: [...teams],
      tasks: [],
      events: [],
      draft: true,
      deadline: '',
      planned: '',
    });
  }
  batches.unshift(...added);
  return added.length;
}
function inScope(b, r) {
  if (b.type === '常规' || !b.scope || b.scope === '按团队') return b.teams.includes(r.team);
  return b.scope === '按运营' ? b.owners.includes(r.owner) : b.ids.includes(r.id);
}
function selectionCatalog(batches) {
  return people.slice(1).flatMap((owner) =>
    catalog(
      owner,
      batches.some(
        (b) => !b.void && b.tasks.some((t) => t.owner === owner && t.rows.some((r) => r.sku === 'HJ-10693')),
      ),
    ),
  );
}
const cycleManagement = {
  data() {
    return {
      pickTerm: '',
      pickOwner: '',
      conflicts: [],
      publishing: false,
      periodView: '当前生效预测',
      changeReasons: [
        '商品链接异常',
        '商品链接恢复',
        '销量突然增长',
        '销量突然下降',
        '营销活动调整',
        '新品上市',
        '商品停售',
        '商品清货',
        '预测数据错误',
        '其他',
      ],
    };
  },
  computed: {
    currentMonth() {
      return this.clock.slice(0, 7);
    },
    currentDrafts() {
      return this.batches
        .filter((b) => b.draft && b.month === this.currentMonth && b.type === '常规')
        .sort((a, b) => a.slot - b.slot);
    },
    currentRegularPublishedCount() {
      return this.batches.filter((b) => !b.draft && !b.void && b.month === this.currentMonth && b.type === '常规').length;
    },
    latest() {
      return this.detail && this.periodView === '当前生效预测';
    },
    goodsPool() {
      return selectionCatalog(this.batches).filter((r) => this.planner || r.owner === this.role);
    },
    candidates() {
      const terms = this.pickTerm
        .toLowerCase()
        .split(/[，,\s]+/)
        .filter(Boolean);
      return this.goodsPool.filter(
        (r) =>
          (!this.pickOwner || r.owner === this.pickOwner) &&
          (!terms.length ||
            terms.some((s) =>
              [r.name, r.seller, r.asin, r.sku, r.platform, r.country].join(' ').toLowerCase().includes(s),
            )),
      );
    },
    selectedGoods() {
      return this.goodsPool.filter((r) => inScope(this.form, r));
    },
    latestRows() {
      const idx = effectiveIndex(this.available, this.currentMonth);
      const pool = new Map(this.goodsPool.map((r) => [r.id, r]));
      const waiting = new Set();
      for (const b of this.available) {
        if (b.month !== this.currentMonth) continue;
        for (const t of b.tasks) {
          if (!this.planner && t.owner !== this.role) continue;
          for (const row of t.rows) {
            if (!pool.has(row.id)) pool.set(row.id, row);
            if (!t.sent) waiting.add(row.id);
          }
        }
      }
      return [...pool.values()].map((r, i) => {
        const cells = idx.get(r.id) || Array(6).fill(null);
        const values = cells.map((c) => c?.value ?? '');
        const first = cells.find(Boolean);
        const src = first?.row;
        return {
          ...r,
          values,
          prev: Array(6).fill(''),
          note: src?.note || '',
          feedback: src?.feedback || '',
          sales: src?.sales || sales(i % 13, null, r),
          sourceTypes: cells.map(c=>!c?'未提交':c.b.type==='临时'?'临时调整':'常规预测'),
          sources: cells.map((c) => (c ? c.b.name + ' · ' + c.b.type + ' · ' + time(new Date(c.sent)) : '无有效提交')),
          originRow: src,
          sourceLabel: first ? first.b.name : '暂无提交',
          updated: first ? time(new Date(first.sent)) : '—',
          pendingInput: waiting.has(r.id),
          missing: values.includes(''),
        };
      });
    },
  },
  watch: {
    currentMonth(m) {
      if (ensureCycles(this.batches, m)) this.persist();
    },
  },
  methods: {
    switchDetails() {
      this.batchId = this.latest
        ? ''
        : this.available.find((b) => b.tasks.some((t) => t.sent && (this.planner || t.owner === this.role)))?.id;
      this.reset();
    },
    pickAll(on) {
      const ids = new Set(this.form.ids);
      for (const r of this.candidates) on ? ids.add(r.id) : ids.delete(r.id);
      this.form.ids = [...ids];
    },
    openRegular() {
      if (this.currentDrafts.length) return this.edit(this.currentDrafts[0], true);
      const nextSlot =
        1 + this.batches.filter((v) => v.type === '常规' && v.month === this.currentMonth && !v.void).length;
      const numText = { 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九', 10: '十' }[
        nextSlot
      ] || nextSlot;
      this.edit(
        {
          id: '',
          month: this.currentMonth,
          slot: nextSlot,
          name: this.currentMonth + ' 第' + numText + '版预测',
          type: '常规',
          scope: '按团队',
          teams: [...teams],
          owners: [],
          ids: [],
          tasks: [],
          events: [],
          draft: true,
          deadline: '',
          planned: now(),
        },
        true,
      );
    },
    edit(b, publish = false) {
      this.pickTerm = this.pickOwner = '';
      this.publishing = publish;
      this.form = b
        ? clone(b)
        : {
            name:
              this.currentMonth +
              (this.planner ? ' 临时预测' : ' ' + this.role + ' 主动调整') +
              '-' +
              pad(1 + this.batches.filter((v) => v.type === '临时' && v.month === this.currentMonth).length),
            type: '临时',
            month: this.currentMonth,
            teams: [],
            owners: [],
            ids: [],
            scope: '指定销售商品',
            reason: '',
            instruction: '',
            deadline: '',
            tasks: [],
            events: [],
            draft: true,
            self: !this.planner,
          };
      if (!this.form.scope) Object.assign(this.form, { scope: '按团队', ids: [], owners: [] });
      this.editing = true;
    },
    async saveForm(release = false) {
      const b = clone(this.form),
        regular = b.type === '常规',
        goods = this.selectedGoods;
      if (!b.name || this.batches.some((r) => r.name === b.name && r.id !== b.id && !r.void))
        return message.warning('请填写唯一的批次名称');
      if (!goods.length) return message.warning('请选择至少一个可填报的销售商品');
      if (!regular && (!b.reason || (b.reason === '其他' && !b.instruction?.trim())))
        return message.warning('请选择调整原因，其他原因需填写说明');
      if (regular && (!b.planned || !b.planned.startsWith(b.month)))
        return message.warning('请指定预测当月的计划发布时间');
      if (release && b.month !== now().slice(0, 7)) return message.warning('仅可发布本月批次，请使用本月草稿');
      if (!b.self && (!b.deadline || b.deadline <= now() || (regular && b.deadline <= b.planned)))
        return message.warning('截止时间须晚于当前时间及计划发布时间');
      if (regular && release && b.planned > now())
        return message.warning('尚未到计划发布时间，可保存草稿或修改发布时间');
      b.teams = [...new Set(goods.map((r) => r.team))];
      if (
        release &&
        !b.self &&
        !(await ask(
          '确认立即发布「' + b.name + '」？将生成 ' + new Set(goods.map((r) => r.owner)).size + ' 个运营任务。',
        ))
      )
        return;
      if (b.id && !this.original(b)?.draft) return message.warning('批次状态已变化，请刷新');
      b.id ||= (regular ? 'CG' : 'LS') + Date.now();
      if (release) {
        generate(b, this.batches);
        if (!b.tasks.length) return message.warning('没有可分配的商品');
        b.publishedAt = now();
        b.events.unshift(now() + ' ' + this.role + (b.self ? ' 主动调整' : ' 发布') + ' ' + (b.reason || b.name));
      }
      const i = this.batches.findIndex((v) => v.id === b.id);
      if (i >= 0) this.batches.splice(i, 1);
      this.batches.unshift(b);
      this.editing = false;
      this.reset();
      this.persist(!release ? '已保存批次草稿' : b.self ? '请核对预测并提交' : '已生成 ' + b.tasks.length + ' 个任务');
      if (b.self) this.open(b);
    },
    detectConflicts() {
      const idx = effectiveIndex(this.batches, this.batch.month, this.batch.id);
      const found = [];
      for (const r of this.work) {
        idx.get(r.id)?.forEach((c, j) => {
          if (
            !c ||
            c.sent <= (r.accepted?.[j] ?? this.task.baseAt ?? 0) ||
            c.value === r.values[j] ||
            c.value === r.prev[j]
          )
            return;
          if (!this.task.baseAt && c.b.order <= this.batch.order && c.b.type !== '临时') return;
          found.push({ r, j, value: c.value, name: c.b.name, sent: c.sent, choice: '', reason: '' });
        });
      }
      this.conflicts = found;
      return found.length > 0;
    },
    resolveChanges() {
      if (!this.canEdit()) return;
      if (this.conflicts.some((c) => !c.choice || (c.choice === '保留本次' && !c.reason.trim())))
        return message.warning('请逐项确认，保留本次填写时需说明原因');
      for (const c of this.conflicts) {
        const r = c.r;
        r.accepted ??= {};
        r.accepted[c.j] = c.sent;
        r.prev[c.j] = c.value;
        if (c.choice === '采用最新') r.values[c.j] = c.value;
        else r.note = [r.note, this.months[c.j] + ' 保留本次：' + c.reason.trim()].filter(Boolean).join('；');
      }
      this.undoStack = [];
      this.conflicts = [];
      this.submit();
    },
  },
};
