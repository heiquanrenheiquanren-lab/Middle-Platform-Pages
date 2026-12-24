function distribution(b) {
  const rows = b.tasks.flatMap((t) => t.rows);
  const sent = b.tasks.filter((t) => t.sent);
  const timely = sent.filter((t) => time(new Date(t.sent)) < b.originalDeadline);
  return {
    total: rows.length,
    filled: rows.filter(complete).length,
    sent: sent.length,
    timely: timely.length,
    inherited: rows.filter((r) => r.prev.some((v) => v !== '')).length,
    modified: rows.filter((r) => r.values.some((v, i) => v !== r.initial[i])).length,
    added: rows.filter((r) => r.prev.every((v) => v === '')).length,
  };
}
const worksheet = {
  data() {
    return {
      transferTask: null,
      recipient: '',
      moveIds: [],
      undoStack: [],
      lastSaved: '',
      startCell: null,
      range: [],
      dragging: false,
      reasons: ['销售趋势', '营销活动', '价格变化', '平台异常', '商品变化', '预测修正', '其他'],
      reason: '',
      explanation: '',
      importErrors: [],
      columns: ['销售编码', '产品状态'],
      scrollTop: 0,
    };
  },
  mounted() {
    this.release = () => {
      this.dragging = false;
    };
    this.checkExit = (e) => {
      if (this.dirty()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('mouseup', this.release);
    window.addEventListener('beforeunload', this.checkExit);
  },
  beforeUnmount() {
    window.removeEventListener('mouseup', this.release);
    window.removeEventListener('beforeunload', this.checkExit);
    clearTimeout(this.autosave);
  },
  watch: {
    task() {
      this.undoStack = [];
      this.range = [];
      this.lastSaved = '';
      clearTimeout(this.autosave);
    },
    work: {
      deep: true,
      handler() {
        clearTimeout(this.autosave);
        if (!this.editable) return;
        this.autosave = setTimeout(() => {
          if (!this.editable || !this.dirty()) return;
          this.task.rows = clone(this.work);
          this.task.saved = true;
          if (this.persist()) this.lastSaved = now().slice(11) + ' 已自动保存';
        }, 1800);
      },
    },
  },
  computed: {
    transferOptions() {
      return this.selected?.tasks.filter((t) => t !== this.transferTask && !t.sent) || [];
    },
    virtual() {
      return this.sheet && this.size > 100;
    },
    startIndex() {
      return this.virtual ? Math.max(0, Math.min(this.visible.length - 1, Math.floor(this.scrollTop / 80) - 4)) : 0;
    },
    windowRows() {
      return this.virtual ? this.visible.slice(this.startIndex, this.startIndex + 30) : this.visible;
    },
  },
  methods: {
    distribution,
    sentText: (v) => time(new Date(v)),
    adjustment,
    dirty() {
      return this.editable && JSON.stringify(this.work) !== JSON.stringify(this.task.rows);
    },
    beginTransfer(t) {
      this.transferTask = t;
      this.recipient = '';
      this.moveIds = [];
    },
    transfer() {
      const dest = this.transferOptions.find((t) => t.owner === this.recipient);
      const from = this.transferTask,
        b = this.selected;
      if (!dest || !this.moveIds.length || from.sent || this.phase(b) !== '进行中')
        return message.warning('请选择未提交的接收人及商品，并确认批次仍在进行中');
      const moved = from.rows.filter((r) => this.moveIds.includes(r.id));
      for (const r of moved) {
        r.owner = dest.owner;
        dest.rows.push(r);
      }
      from.rows = from.rows.filter((r) => !this.moveIds.includes(r.id));
      if (!from.rows.length) b.tasks = b.tasks.filter((t) => t !== from);
      b.events.unshift(
        now() +
          ' 计划专员转移 ' +
          from.owner +
          ' → ' +
          dest.owner +
          ' · ' +
          moved.map((r) => r.seller || r.sku).join('、'),
      );
      this.transferTask = null;
      this.persist('已转移未提交商品');
    },
    checkpoint() {
      this.undoStack.push(this.work.map((r) => ({ id: r.id, values: r.values.slice(), note: r.note })));
      if (this.undoStack.length > 12) this.undoStack.shift();
    },
    undoEdit() {
      const snapshot = this.undoStack.pop();
      if (!snapshot || !this.canEdit()) return;
      const old = new Map(snapshot.map((r) => [r.id, r]));
      this.work.forEach((r) => {
        if (old.has(r.id)) Object.assign(r, old.get(r.id));
      });
      this.range = [];
    },
    mark(i, j, start = false) {
      if (!this.editable) return;
      if (start) {
        this.startCell = [i, j];
        this.dragging = true;
      }
      if (!this.dragging) return;
      const [x, y] = this.startCell;
      this.range = [];
      for (let row = Math.min(x, i); row <= Math.max(x, i); row++)
        for (let col = Math.min(y, j); col <= Math.max(y, j); col++) this.range.push({ id: this.visible[row].id, col });
    },
    fillRange() {
      if (!this.canEdit() || this.range.length < 2) return;
      const [i, j] = this.startCell;
      const v = this.visible[i]?.values[j];
      if (!v || invalid(v)) return message.warning('起始格须为非负整数');
      this.checkpoint();
      const rows = new Map(this.work.map((r) => [r.id, r]));
      this.range.forEach((cell) => (rows.get(cell.id).values[cell.col] = v));
      this.range = [];
    },
    applyReason() {
      if (!this.reason || !this.checked.length || !this.canEdit()) return;
      if (this.reason === '其他' && !this.explanation.trim()) return message.warning('请填写具体原因');
      this.checkpoint();
      for (const r of this.visible.filter((r) => this.checked.includes(r.id)))
        r.note = this.reason + ' ' + this.explanation.trim();
      this.reason = '';
      this.explanation = '';
      this.checked = [];
    },
    nextBlank() {
      // Search within the current filter first, wrapping once.
      if (!this.results.some((r) => !complete(r))) {
        if (!this.work.some((r) => !complete(r))) return message.success('已全部填写');
        this.reset();
        message.info('当前筛选已填完，已切换到全部商品');
      }
      const rows = this.results;
      const last = rows.findIndex((r) => r.id === this.lastCell?.id);
      const start = last < 0 ? 0 : last * 6 + this.lastCell.col + 1;
      for (let offset = 0; offset < rows.length * 6; offset++) {
        const pos = (start + offset) % (rows.length * 6);
        const row = rows[Math.floor(pos / 6)];
        if (row.values[pos % 6] !== '') continue;
        this.lastCell = { id: row.id, col: pos % 6 };
        const index = this.results.findIndex((r) => r.id === row.id);
        const page = Math.floor(index / this.size) + 1;
        if (page !== this.page) this.paginate(page);
        this.$nextTick(() => this.focus(index % this.size, pos % 6));
        return;
      }
    },
  },
};
