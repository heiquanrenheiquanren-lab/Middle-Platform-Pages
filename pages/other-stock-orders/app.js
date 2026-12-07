(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = value => Number(value || 0).toFixed(2);
  const now = () => '2026-12-07 10:40';
  const CURRENT_USER = 'Admin';

  // 直接复用库存查询页的共享仓库主数据与级联树（warehouse-attributes.js），当前仅开放自营仓与物流中转仓
  const WA = window.WarehouseAttributes;
  const ALLOWED_WAREHOUSE_TYPES = ['自营仓', '物流中转仓'];
  const cascadeTree = WA.buildCascadeTree('inventory-query').filter(t => ALLOWED_WAREHOUSE_TYPES.includes(t.label));
  const allowedWarehouses = WA.catalog.filter(w => ALLOWED_WAREHOUSE_TYPES.includes(w.type));
  const warehouseItemByName = Object.fromEntries(allowedWarehouses.map(w => [w.name, w]));
  const allCatalogByName = Object.fromEntries(WA.catalog.map(w => [w.name, w]));
  const allCatalogByCode = Object.fromEntries(WA.catalog.map(w => [w.code.toUpperCase(), w]));
  const isFbaWarehouse = () => false;

  const teams = ['B端团队', '亚马逊团队', 'Temu团队', '独立站团队', 'Jasic团队'];

  const HELP_TIPS = {
    warehouse: '当前仅支持选择「自营仓」与「物流中转仓」（二级级联选择）；一单仅限一个仓库，确认过账后自动联动批次 FIFO 与库龄。',
    partner: '通用往来对象字段：B端销售出库可填客户或指定货代，借样/领用可填领用人或部门，送修填维修商，退货/赠品填对应来源方。',
    refNo: '选填，可记录外部客户订单号、提货单号或反向冲销的原单据号，便于财务与仓库追溯。',
    available: '该仓库下对应团队当前的实时可用库存；确认出库时严禁超过实时可用量（禁止负库存）。',
    cost: '系统按「SKU + 仓库」自动带出当前未税移动加权平均价（CNY），不可手工修改；无历史成本记录时显示「—」。',
    amount: '出/入库金额 = 出/入库数量 × 移动加权价（保留 2 位小数）；移动加权价为空时展示「—」，汇总按 0 计。'
  };

  const helpIcon = tip => `<span class="col-help-icon" tabindex="0" data-help-tip="${escapeHtml(tip)}" aria-label="字段说明">?</span>`;
  const COPY_ICON = '<svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.6" height="6.6" rx="1.2"/><path d="M8 4V2.6A1.6 1.6 0 0 0 6.4 1H2.6A1.6 1.6 0 0 0 1 2.6v3.8A1.6 1.6 0 0 0 2.6 8H4"/></svg>';
  const copyBtn = (val, label) => val ? `<button class="copy-icon-btn" type="button" data-copy="${escapeHtml(val)}" data-copy-label="${escapeHtml(label)}" title="复制${escapeHtml(label)}" aria-label="复制${escapeHtml(label)}">${COPY_ICON}</button>` : '';
  function copyText(text, label) {
    try { navigator.clipboard?.writeText(String(text)); } catch {}
    toast(`已复制${label}：${text}`);
  }
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    e.stopPropagation();
    copyText(btn.dataset.copy, btn.dataset.copyLabel || '');
  });

  // 全局防裁切悬浮问号提示（对齐 UI_SPEC 2.6.4 深色气泡样式）
  let helpTooltipEl = null;
  function hideHelpTip() { if (helpTooltipEl) { helpTooltipEl.remove(); helpTooltipEl = null; } }
  function showHelpTip(target) {
    hideHelpTip();
    const tip = target.dataset.helpTip;
    if (!tip) return;
    const el = document.createElement('div');
    el.className = 'help-tooltip-float';
    el.textContent = tip;
    document.body.appendChild(el);
    const rect = target.getBoundingClientRect();
    const top = rect.top - el.offsetHeight - 8 >= 8 ? rect.top - el.offsetHeight - 8 : rect.bottom + 8;
    const left = Math.max(8, Math.min(rect.left + rect.width / 2 - el.offsetWidth / 2, window.innerWidth - el.offsetWidth - 8));
    el.style.top = `${top}px`;
    el.style.left = `${left}px`;
    helpTooltipEl = el;
  }
  document.addEventListener('mouseover', e => { const icon = e.target.closest('[data-help-tip]'); if (icon) showHelpTip(icon); });
  document.addEventListener('mouseout', e => { if (e.target.closest('[data-help-tip]')) hideHelpTip(); });
  document.addEventListener('focusin', e => { const icon = e.target.closest('[data-help-tip]'); if (icon) showHelpTip(icon); });
  document.addEventListener('focusout', e => { if (e.target.closest('[data-help-tip]')) hideHelpTip(); });

  const DIRECTION_META = {
    outbound: {
      label: '其它出库',
      orderTitle: '其它出库单',
      confirmAction: '确认出库',
      prefix: 'QTCK',
      qtyLabel: '出库数量',
      amountLabel: '出库金额',
      partnerPlaceholder: '选填，如客户、货代、领用人或维修商',
      bizTypes: ['B端销售出库', '借样出库', '领用出库', '补寄出库', '送修出库', '报废出库', '其它出库'],
      fallbackType: '其它出库'
    },
    inbound: {
      label: '其它入库',
      orderTitle: '其它入库单',
      confirmAction: '确认入库',
      prefix: 'QTRK',
      qtyLabel: '入库数量',
      amountLabel: '入库金额',
      partnerPlaceholder: '选填，如客户、归还人、供应商或维修商',
      bizTypes: ['B端退货入库', '还样入库', '送修入库', '赠品入库', '其它入库'],
      fallbackType: '其它入库'
    }
  };

  // SKU 池（含领星 SKU 与移动加权平均价；最后一个 SKU 无移动加权价用于演示空值兜底）
  const skuPool = [
    { sku: 'KBAB0057-009', lingxingSku: 'LX-KBAB0057-009', name: '焊接面罩自动变光款', available: 284, weightedCost: 68.50 },
    { sku: '34001001110', lingxingSku: 'LX-34001001110', name: '焊接帽子迷彩 2-白色', available: 228, weightedCost: 12.86 },
    { sku: '34001001206', lingxingSku: 'LX-34001001206', name: '焊接手套加厚牛皮款', available: 162, weightedCost: 18.50 },
    { sku: '34001001401', lingxingSku: 'LX-34001001401', name: '焊接护目镜防雾专业款', available: 150, weightedCost: 25.20 },
    { sku: '34001001501', lingxingSku: 'LX-34001001501', name: '焊接面罩手持式工业级', available: 42, weightedCost: 32.80 },
    { sku: '34001001602', lingxingSku: 'LX-34001001602', name: '防火围裙加厚阻燃款', available: 90, weightedCost: 28.30 },
    { sku: 'HJ-NEW-0099', lingxingSku: 'LX-HJ-NEW-0099', name: '新款激光焊防护镜（未定成本）', available: 35, weightedCost: null }
  ];
  const skuByCode = Object.fromEntries(skuPool.map(s => [s.sku, s]));

  function makeItem(skuCode, team, qty, remark = '') {
    const p = skuByCode[skuCode] || skuPool[0];
    return {
      sku: p.sku,
      lingxingSku: p.lingxingSku,
      name: p.name,
      team,
      available: p.available,
      qty: Number(qty || 0),
      cost: p.weightedCost,
      remark
    };
  }

  function createOrder(opts) {
    const date = `20${opts.no.slice(4, 6)}-${opts.no.slice(6, 8)}-${opts.no.slice(8, 10)}`;
    return {
      id: opts.no,
      no: opts.no,
      direction: opts.direction,
      status: opts.status,
      bizType: opts.bizType,
      warehouse: opts.warehouse,
      partner: opts.partner || '',
      refNo: opts.refNo || '',
      remark: opts.remark || '',
      items: opts.items,
      creator: opts.creator || CURRENT_USER,
      createdAt: opts.createdAt || `${date} 10:20`,
      completedAt: opts.status === '已完成' ? (opts.completedAt || `${date} 15:10`) : '',
      logs: opts.logs || [{
        type: '新增',
        content: `创建${DIRECTION_META[opts.direction].orderTitle}（${opts.bizType}），仓库：${opts.warehouse}`,
        operator: opts.creator || CURRENT_USER,
        time: opts.createdAt || `${date} 10:20`
      }]
    };
  }

  let orders = [
    // 其它出库 mock 数据（3 态：草稿 / 已完成 / 已作废）
    createOrder({
      no: 'QTCK2612070001', direction: 'outbound', status: '草稿', bizType: 'B端销售出库',
      warehouse: '跨跃猫物流仓', partner: '精装客户指定货代-华南仓', refNo: 'B2B-20261207-01',
      remark: '客户国内自有货代提货发运，系统无发货单，确认出库后直接扣减跨跃猫库存',
      creator: 'Admin',
      items: [makeItem('KBAB0057-009', 'B端团队', 60, '客户提货第1批'), makeItem('34001001206', 'B端团队', 40, '随主货发出')]
    }),
    createOrder({
      no: 'QTCK2612060002', direction: 'outbound', status: '草稿', bizType: '借样出库',
      warehouse: '坪山自营仓', partner: '市场部-展会样机', refNo: 'SMP-261206',
      remark: '展会借样出库，待核对数量后确认出库',
      creator: 'Admin',
      items: [makeItem('34001001401', '独立站团队', 5, '展会样品')]
    }),
    createOrder({
      no: 'QTCK2612050003', direction: 'outbound', status: '草稿', bizType: '领用出库',
      warehouse: '跨跃猫物流仓', partner: '研发测试组', refNo: 'USE-261205-02',
      remark: '用于演示确认出库时实时可用库存不足拦截（申请 80 > 可用 42）',
      creator: '李晨',
      items: [makeItem('34001001501', 'B端团队', 80, '待复核库存')]
    }),
    createOrder({
      no: 'QTCK2611300004', direction: 'outbound', status: '已完成', bizType: 'B端销售出库',
      warehouse: '跨跃猫物流仓', partner: '精装海外贸易货代', refNo: 'B2B-20261130-03',
      remark: '已提至客户指定货代，已自动扣减 FIFO 批次库存',
      creator: 'Admin',
      items: [makeItem('34001001110', 'B端团队', 100, '已签收提货单'), makeItem('34001001602', 'B端团队', 30)]
    }),
    createOrder({
      no: 'QTCK2611280005', direction: 'outbound', status: '已完成', bizType: '补寄出库',
      warehouse: '美通物流中转仓', partner: '北美售后补寄客户', refNo: 'RP-261128',
      remark: '售后少件补寄出库',
      creator: '张敏',
      items: [makeItem('34001001206', '亚马逊团队', 12, '售后补寄')]
    }),
    createOrder({
      no: 'QTCK2611250006', direction: 'outbound', status: '已作废', bizType: '借样出库',
      warehouse: '耗材仓-东莞2号', partner: '研发测试组', refNo: '',
      remark: '重复建单作废',
      creator: 'Admin',
      items: [makeItem('34001001401', 'Temu团队', 3)]
    }),

    // 其它入库 mock 数据（3 态：草稿 / 已完成 / 已作废）
    createOrder({
      no: 'QTRK2612070001', direction: 'inbound', status: '草稿', bizType: 'B端退货入库',
      warehouse: '跨跃猫物流仓', partner: '精装客户国内退回', refNo: 'RET-261207-01',
      remark: '客户退回未发运余货，质检良品重新入跨跃猫仓',
      creator: 'Admin',
      items: [makeItem('KBAB0057-009', 'B端团队', 15, '外箱完好'), makeItem('34001001206', 'B端团队', 10)]
    }),
    createOrder({
      no: 'QTRK2612060002', direction: 'inbound', status: '草稿', bizType: '赠品入库',
      warehouse: '坪山自营仓', partner: 'JASIC 精密随货赠送', refNo: '',
      remark: '供应商赠送配件，含无移动加权价 SKU 示例',
      creator: 'Admin',
      items: [makeItem('HJ-NEW-0099', 'Jasic团队', 20, '新品无移动加权价')]
    }),
    createOrder({
      no: 'QTRK2611290003', direction: 'inbound', status: '已完成', bizType: '还样入库',
      warehouse: '耗材仓-东莞2号', partner: '市场部展会归还', refNo: 'SMP-261110',
      remark: '展会样品归还入库，已生成新批次 PC2611290008',
      creator: 'Admin',
      items: [makeItem('34001001401', '独立站团队', 8, '外观完好')]
    }),
    createOrder({
      no: 'QTRK2611260004', direction: 'inbound', status: '已作废', bizType: '其它入库',
      warehouse: '坪山自营仓', partner: '', refNo: '',
      remark: '重复录入作废',
      creator: '王磊',
      items: [makeItem('34001001110', '亚马逊团队', 6, '测试作废')]
    })
  ];

  // 暂不做审核流程：保留 3 态（草稿 / 已完成 / 已作废）
  const statuses = ['全部', '草稿', '已完成', '已作废'];
  const state = {
    direction: 'outbound',
    status: '全部',
    page: 1,
    pageSize: 10,
    selected: new Set(),
    expanded: new Set(),
    bizTypes: [],
    warehouses: [],
    teams: [],
    creators: [],
    queryExpanded: false,
    editing: null,
    editorItems: []
  };

  const meta = (dir = state.direction) => DIRECTION_META[dir];
  const qtySum = row => row.items.reduce((sum, item) => sum + Number(item.qty || 0), 0);
  const amountSum = row => row.items.reduce((sum, item) => sum + Number(item.qty || 0) * Number(item.cost || 0), 0);
  const formatCost = cost => (cost == null || cost === '') ? '—' : `¥${num(cost)}`;
  const split = value => [...new Set(String(value || '').trim().toLowerCase().split(/[\s,，;；]+/).filter(Boolean))];

  function toast(message) {
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => node.classList.remove('show'), 2400);
  }

  function nextNo(dir) {
    const prefix = `${meta(dir).prefix}261207`;
    const max = orders.filter(r => r.no.startsWith(prefix)).reduce((m, r) => Math.max(m, Number(r.no.slice(-4)) || 0), 0);
    return `${prefix}${String(max + 1).padStart(4, '0')}`;
  }

  /* =========================================================================
   * 复用库存查询页「仓库级联下拉」组件（支持多选查询 & 表单单选）
   * ========================================================================= */
  let activeCascaderFloat = null;
  function closeCascaderFloat() {
    if (activeCascaderFloat) {
      activeCascaderFloat.trigger?.classList.remove('is-focus');
      activeCascaderFloat.trigger?.querySelector('.wh-cascader-trigger__arrow')?.classList.remove('is-reverse');
      activeCascaderFloat.panel.remove();
      activeCascaderFloat = null;
    }
  }

  const allSearchableWarehouses = cascadeTree.flatMap(typeNode => {
    if (typeNode.hasSubGroup) {
      return typeNode.subGroups.flatMap(sg => sg.warehouses.map(w => ({
        ...w,
        pathText: `${typeNode.label} / ${sg.label}`,
        searchText: `${typeNode.label} ${sg.label} ${w.name} ${w.code} ${w.shortName || ''}`.toLowerCase()
      })));
    }
    return typeNode.warehouses.map(w => ({
      ...w,
      pathText: typeNode.label,
      searchText: `${typeNode.label} ${w.name} ${w.code} ${w.shortName || ''}`.toLowerCase()
    }));
  });

  function createWarehouseCascader(container, options) {
    const mode = options.multiple ? 'multi' : 'single';
    const placeholder = options.placeholder || '请选择仓库';
    let value = options.multiple ? [...(options.value || [])] : (options.value || '');

    const trigger = document.createElement('div');
    trigger.className = `wh-cascader-trigger${mode === 'single' ? ' wh-cascader-trigger--single' : ''}`;
    trigger.tabIndex = 0;
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-haspopup', 'listbox');
    container.innerHTML = '';
    container.appendChild(trigger);

    function renderTrigger() {
      const hasVal = mode === 'multi' ? value.length > 0 : Boolean(value);
      trigger.classList.toggle('has-value', hasVal);
      if (mode === 'multi') {
        const list = value;
        const first = list[0];
        const firstLabel = first ? WA.labelOf(first) : '';
        trigger.innerHTML = `<span class="wh-cascader-trigger__content">${
          list.length
            ? `<span class="wh-cascader-tag wh-cascader-tag--primary" title="${escapeHtml(firstLabel)}"><span class="wh-cascader-tag__text">${escapeHtml(firstLabel)}</span><button type="button" class="wh-cascader-tag__close" data-remove-first aria-label="移除所选仓库">×</button></span>${list.length > 1 ? `<span class="wh-cascader-tag wh-cascader-tag--count" title="${escapeHtml(list.slice(1).map(WA.labelOf).join('\n'))}">+${list.length - 1}</span>` : ''}`
            : `<span class="wh-cascader-trigger__placeholder">${escapeHtml(placeholder)}</span>`
        }</span><span class="wh-cascader-trigger__suffix">${
          list.length ? '<button type="button" class="wh-cascader-trigger__clear" data-clear-all aria-label="清空仓库筛选">×</button>' : ''
        }<svg class="wh-cascader-trigger__arrow" viewBox="0 0 12 12"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
        const rm = trigger.querySelector('[data-remove-first]');
        if (rm) rm.onclick = e => { e.stopPropagation(); value = value.slice(1); renderTrigger(); options.onChange?.([...value]); if (activeCascaderFloat?.owner === trigger) renderPanel(); };
        const clr = trigger.querySelector('[data-clear-all]');
        if (clr) clr.onclick = e => { e.stopPropagation(); value = []; renderTrigger(); options.onChange?.([]); if (activeCascaderFloat?.owner === trigger) renderPanel(); };
      } else {
        const item = value ? warehouseItemByName[value] : null;
        const label = value ? WA.labelOf(value) : '';
        trigger.innerHTML = `<span class="wh-cascader-trigger__content">${
          value
            ? `<span class="wh-cascader-trigger__val" title="${escapeHtml(label)}">${escapeHtml(label)}</span>${item ? `<span class="wh-cascader-trigger__type">${escapeHtml(item.type)}</span>` : ''}`
            : `<span class="wh-cascader-trigger__placeholder">${escapeHtml(placeholder)}</span>`
        }</span><span class="wh-cascader-trigger__suffix">${
          value ? '<button type="button" class="wh-cascader-trigger__clear" data-clear-all aria-label="清空仓库">×</button>' : ''
        }<svg class="wh-cascader-trigger__arrow" viewBox="0 0 12 12"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
        const clr = trigger.querySelector('[data-clear-all]');
        if (clr) clr.onclick = e => { e.stopPropagation(); value = ''; renderTrigger(); options.onChange?.(''); closeCascaderFloat(); };
      }
    }

    let activeType = cascadeTree[0]?.type || '';
    let activeSubGroup = cascadeTree[0]?.subGroups?.[0]?.key || '';
    let keyword = '';

    function syncActiveToSelected() {
      const first = mode === 'multi' ? value[0] : value;
      const typeNode = (first && cascadeTree.find(n => n.leafValues.includes(first))) || cascadeTree[0];
      if (!typeNode) return;
      activeType = typeNode.type;
      activeSubGroup = typeNode.hasSubGroup
        ? ((first && typeNode.subGroups.find(sg => sg.leafValues.includes(first))) || typeNode.subGroups[0])?.key || ''
        : '';
    }

    function renderPanel() {
      if (!activeCascaderFloat || activeCascaderFloat.owner !== trigger) return;
      const panel = activeCascaderFloat.panel;
      const selectedSet = new Set(mode === 'multi' ? value : (value ? [value] : []));
      const typeNode = cascadeTree.find(n => n.type === activeType) || cascadeTree[0];
      const subNode = typeNode?.hasSubGroup ? (typeNode.subGroups.find(s => s.key === activeSubGroup) || typeNode.subGroups[0]) : null;
      const leaves = typeNode ? (typeNode.hasSubGroup ? (subNode?.warehouses || []) : typeNode.warehouses) : [];
      const kw = keyword.trim().toLowerCase();
      const searchHits = kw ? allSearchableWarehouses.filter(w => w.searchText.includes(kw)) : [];
      const panelWidth = kw ? 560 : (typeNode?.hasSubGroup ? 654 : 490);
      panel.style.width = `${Math.min(panelWidth, window.innerWidth - 24)}px`;

      const checkState = vals => {
        const count = vals.filter(v => selectedSet.has(v)).length;
        if (count === 0) return '';
        if (count === vals.length) return 'is-checked';
        return 'is-indeterminate';
      };

      let bodyHtml = '';
      if (kw) {
        bodyHtml = `<div class="wh-cascader-search-list">${
          searchHits.length
            ? searchHits.map(w => `<div class="wh-cascader-search-item ${selectedSet.has(w.value) ? 'is-checked' : ''}" data-pick-leaf="${escapeHtml(w.value)}">${mode === 'multi' ? `<span class="wh-check-box ${selectedSet.has(w.value) ? 'is-checked' : ''}"></span>` : ''}<span class="wh-cascader-search-item__path">${escapeHtml(w.pathText)}</span><span class="wh-cascader-search-item__name" title="${escapeHtml(w.label)}">${escapeHtml(w.name)} <small>（${escapeHtml(w.code)}）</small></span></div>`).join('')
            : '<div class="wh-cascader-empty">暂无匹配的仓库</div>'
        }</div>`;
      } else {
        const col1 = `<div class="wh-cascader-col"><div class="wh-cascader-col__header">仓库类型</div><div class="wh-cascader-col__list">${
          cascadeTree.map(node => {
            const cnt = node.leafValues.filter(v => selectedSet.has(v)).length;
            return `<div class="wh-cascader-row ${node.type === typeNode.type ? 'is-active' : ''}" data-hover-type="${escapeHtml(node.type)}">${mode === 'multi' ? `<span class="wh-check-box ${checkState(node.leafValues)}" data-toggle-type="${escapeHtml(node.type)}"></span>` : ''}<span class="wh-cascader-row__label">${escapeHtml(node.label)}</span><span class="wh-cascader-row__count ${cnt ? 'has-selected' : ''}">${cnt ? `${cnt}/` : ''}${node.leafValues.length}</span><span class="wh-cascader-row__chevron">›</span></div>`;
          }).join('')
        }</div></div>`;

        const col2 = typeNode.hasSubGroup
          ? `<div class="wh-cascader-col"><div class="wh-cascader-col__header">${escapeHtml(typeNode.subGroupTitle)}</div><div class="wh-cascader-col__list">${
            typeNode.subGroups.map(sg => {
              const cnt = sg.leafValues.filter(v => selectedSet.has(v)).length;
              return `<div class="wh-cascader-row ${sg.key === subNode?.key ? 'is-active' : ''}" data-hover-sub="${escapeHtml(sg.key)}">${mode === 'multi' ? `<span class="wh-check-box ${checkState(sg.leafValues)}" data-toggle-sub="${escapeHtml(sg.key)}"></span>` : ''}<span class="wh-cascader-row__label">${escapeHtml(sg.label)}</span><span class="wh-cascader-row__count ${cnt ? 'has-selected' : ''}">${cnt ? `${cnt}/` : ''}${sg.leafValues.length}</span><span class="wh-cascader-row__chevron">›</span></div>`;
            }).join('')
          }</div></div>`
          : '';

        const col3 = `<div class="wh-cascader-col wh-cascader-col--leaf"><div class="wh-cascader-col__header">具体仓库</div><div class="wh-cascader-col__list">${
          leaves.map(w => `<div class="wh-cascader-leaf-row ${selectedSet.has(w.value) ? 'is-checked' : ''}" data-pick-leaf="${escapeHtml(w.value)}">${mode === 'multi' ? `<span class="wh-check-box ${selectedSet.has(w.value) ? 'is-checked' : ''}"></span>` : ''}<span class="wh-cascader-leaf-row__text" title="${escapeHtml(w.label)}"><span class="wh-cascader-leaf-row__name">${escapeHtml(w.name)}</span> <span class="wh-cascader-leaf-row__code">（${escapeHtml(w.code)}）</span></span></div>`).join('')
        }</div></div>`;

        bodyHtml = `<div class="wh-cascader-columns ${typeNode.hasSubGroup ? '' : 'is-two-cols'}">${col1}${col2}${col3}</div>`;
      }

      const footerHtml = mode === 'multi'
        ? `<div class="wh-cascader-footer"><span class="wh-cascader-footer__summary">已选 <b>${value.length}</b> 个仓库</span><div class="wh-cascader-footer__actions">${kw && searchHits.length ? '<button type="button" class="wh-cascader-footer__link" data-select-all-search>全选搜索结果</button>' : ''}<button type="button" class="wh-cascader-footer__link" data-clear-panel ${value.length ? '' : 'disabled'}>清空已选</button><button type="button" class="wh-cascader-footer__confirm" data-confirm-panel>确定</button></div></div>`
        : `<div class="wh-cascader-footer"><span class="wh-cascader-footer__summary">${value ? `当前：<b>${escapeHtml(WA.labelOf(value))}</b>` : '点击具体仓库完成单选'}</span><div class="wh-cascader-footer__actions"><button type="button" class="wh-cascader-footer__link" data-confirm-panel>关闭</button></div></div>`;

      const slot = panel.querySelector('[data-cascader-body]');
      slot.innerHTML = bodyHtml + footerHtml;

      $$('[data-hover-type]', slot).forEach(el => {
        const activate = () => {
          const nextType = el.dataset.hoverType;
          if (activeType === nextType) return;
          activeType = nextType;
          const nextNode = cascadeTree.find(n => n.type === activeType);
          activeSubGroup = nextNode?.hasSubGroup ? (nextNode.subGroups[0]?.key || '') : '';
          renderPanel();
        };
        el.onmouseenter = activate;
        el.onclick = e => { if (!e.target.closest('[data-toggle-type]')) activate(); };
      });

      $$('[data-hover-sub]', slot).forEach(el => {
        const activate = () => {
          if (activeSubGroup === el.dataset.hoverSub) return;
          activeSubGroup = el.dataset.hoverSub;
          renderPanel();
        };
        el.onmouseenter = activate;
        el.onclick = e => { if (!e.target.closest('[data-toggle-sub]')) activate(); };
      });

      const applyMulti = nextArr => {
        value = [...new Set(nextArr)];
        renderTrigger();
        options.onChange?.([...value]);
        renderPanel();
      };

      $$('[data-toggle-type]', slot).forEach(el => el.onclick = e => {
        e.stopPropagation();
        const node = cascadeTree.find(n => n.type === el.dataset.toggleType);
        if (!node) return;
        const allIn = node.leafValues.every(v => selectedSet.has(v));
        applyMulti(allIn ? value.filter(v => !node.leafValues.includes(v)) : [...value, ...node.leafValues]);
      });

      $$('[data-toggle-sub]', slot).forEach(el => el.onclick = e => {
        e.stopPropagation();
        const sg = typeNode?.subGroups?.find(s => s.key === el.dataset.toggleSub);
        if (!sg) return;
        const allIn = sg.leafValues.every(v => selectedSet.has(v));
        applyMulti(allIn ? value.filter(v => !sg.leafValues.includes(v)) : [...value, ...sg.leafValues]);
      });

      $$('[data-pick-leaf]', slot).forEach(el => el.onclick = e => {
        e.stopPropagation();
        const leaf = el.dataset.pickLeaf;
        if (mode === 'multi') {
          applyMulti(selectedSet.has(leaf) ? value.filter(v => v !== leaf) : [...value, leaf]);
        } else {
          value = leaf;
          renderTrigger();
          options.onChange?.(value);
          closeCascaderFloat();
        }
      });

      const selAllSearchBtn = slot.querySelector('[data-select-all-search]');
      if (selAllSearchBtn) selAllSearchBtn.onclick = () => applyMulti([...value, ...searchHits.map(w => w.value)]);
      const clrBtn = slot.querySelector('[data-clear-panel]');
      if (clrBtn) clrBtn.onclick = () => applyMulti([]);
      const okBtn = slot.querySelector('[data-confirm-panel]');
      if (okBtn) okBtn.onclick = closeCascaderFloat;
    }

    function openPanel() {
      if (activeCascaderFloat?.owner === trigger) { closeCascaderFloat(); return; }
      closeCascaderFloat();
      keyword = '';
      syncActiveToSelected();
      const panel = document.createElement('div');
      panel.className = 'wh-cascader-float wh-cascader-panel';
      panel.innerHTML = `<div class="wh-cascader-search"><input type="text" placeholder="搜索仓库名称 / 仓库编码 / 简称 / 服务商..." data-cascader-search></div><div data-cascader-body></div>`;
      document.body.appendChild(panel);
      panel.onclick = e => e.stopPropagation();
      activeCascaderFloat = { owner: trigger, trigger, panel };
      trigger.classList.add('is-focus');
      trigger.querySelector('.wh-cascader-trigger__arrow')?.classList.add('is-reverse');
      renderPanel();

      const rect = trigger.getBoundingClientRect();
      const left = Math.max(12, Math.min(rect.left, window.innerWidth - panel.offsetWidth - 12));
      const spaceBelow = window.innerHeight - rect.bottom;
      const top = spaceBelow >= panel.offsetHeight + 12 ? rect.bottom + 6 : Math.max(12, rect.top - panel.offsetHeight - 6);
      panel.style.left = `${left}px`;
      panel.style.top = `${top}px`;

      const input = panel.querySelector('[data-cascader-search]');
      input.oninput = () => { keyword = input.value; renderPanel(); };
      input.focus();
    }

    trigger.onclick = e => { e.stopPropagation(); openPanel(); };
    trigger.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPanel(); } };
    renderTrigger();

    return {
      getValue: () => (mode === 'multi' ? [...value] : value),
      setValue: next => { value = mode === 'multi' ? [...(next || [])] : (next || ''); renderTrigger(); }
    };
  }

  let queryWarehouseCascader = null;

  function queryMulti(rootId, options, key, placeholder) {
    const root = $(rootId), menu = $('[data-menu]', root), trigger = $('[data-trigger]', root);
    state[key] = state[key].filter(v => options.includes(v));
    menu.innerHTML = options.map(value => `<label><input type="checkbox" value="${escapeHtml(value)}" ${state[key].includes(value) ? 'checked' : ''}> <span>${escapeHtml(value)}</span></label>`).join('');
    const sync = () => {
      state[key] = $$('input:checked', menu).map(input => input.value);
      trigger.textContent = state[key].length ? `${state[key].slice(0, 2).join('、')}${state[key].length > 2 ? ` +${state[key].length - 2}` : ''}` : placeholder;
      root.classList.toggle('has-value', state[key].length > 0);
    };
    trigger.onclick = e => {
      e.stopPropagation();
      closeCascaderFloat();
      $$('.multi .dropdown.show').forEach(n => { if (n !== menu) n.classList.remove('show'); });
      menu.classList.toggle('show');
    };
    menu.onclick = e => e.stopPropagation();
    menu.onchange = sync;
    sync();
    if (!root.dataset.outsideBound) {
      root.dataset.outsideBound = '1';
      document.addEventListener('click', event => { if (!root.contains(event.target)) menu.classList.remove('show'); });
    }
  }

  function setupMultis() {
    const dirOrders = orders.filter(o => o.direction === state.direction);
    const creators = [...new Set([CURRENT_USER, ...dirOrders.map(r => r.creator)])];
    queryMulti('#bizTypeMulti', meta().bizTypes, 'bizTypes', '请选择业务类型');
    queryMulti('#teamMulti', teams, 'teams', '请选择团队');
    queryMulti('#creatorMulti', creators, 'creators', '请选择创建人');
    if (!queryWarehouseCascader) {
      queryWarehouseCascader = createWarehouseCascader($('#warehouseCascaderMount'), {
        multiple: true,
        value: state.warehouses,
        placeholder: '请选择仓库',
        onChange: next => { state.warehouses = next; }
      });
    } else {
      queryWarehouseCascader.setValue(state.warehouses);
    }
  }

  function syncDocNoLabel() {
    const docSel = $('#docNoType');
    if (!docSel) return;
    const firstOpt = docSel.options[0];
    if (firstOpt) firstOpt.text = meta().orderTitle;
    const activeText = docSel.options[docSel.selectedIndex]?.text || meta().orderTitle;
    $('#docNoText').placeholder = `请输入${activeText}，支持输入多个，用逗号、空格或换行隔开`;
    // 同步自定义下拉显示文案（若已被 custom-select 接管）
    const customTrigger = docSel.nextElementSibling?.classList?.contains('custom-select')
      ? docSel.nextElementSibling.querySelector('.custom-select__label, .custom-select-trigger, button')
      : null;
    if (customTrigger && docSel.value === 'no') {
      const textNode = [...customTrigger.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim());
      if (textNode) textNode.nodeValue = meta().orderTitle;
      else if (customTrigger.classList.contains('custom-select__label')) customTrigger.textContent = meta().orderTitle;
    }
    const customMenuOpt = docSel.nextElementSibling?.querySelector?.('[data-value="no"]');
    if (customMenuOpt) {
      const labelEl = customMenuOpt.querySelector('span:last-child') || customMenuOpt;
      if (labelEl === customMenuOpt) {
        const tn = [...customMenuOpt.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim());
        if (tn) tn.nodeValue = meta().orderTitle;
      } else {
        labelEl.textContent = meta().orderTitle;
      }
    }
  }

  function filtered(ignoreStatus = false, dir = state.direction) {
    const docValues = split($('#docNoText').value);
    const docType = $('#docNoType').value;
    const skuValues = split($('#skuText').value);
    const skuType = $('#skuType').value;
    const productName = $('#productNameText').value.trim().toLowerCase();
    const remarkKw = $('#remarkText').value.trim().toLowerCase();
    const remarkType = $('#remarkType').value;
    const start = $('#startDate').value;
    const end = $('#endDate').value;
    const timeType = $('#timeType').value;
    return orders.filter(row => {
      if (row.direction !== dir) return false;
      if (!ignoreStatus && state.status !== '全部' && row.status !== state.status) return false;
      if (docValues.length) {
        const fieldVal = String(row[docType] || '').toLowerCase();
        if (!docValues.some(v => fieldVal.includes(v))) return false;
      }
      if (skuValues.length) {
        const hit = row.items.some(item => skuValues.some(v => String(item[skuType] || '').toLowerCase().includes(v)));
        if (!hit) return false;
      }
      if (productName && !row.items.some(item => String(item.name || '').toLowerCase().includes(productName))) return false;
      if (remarkKw) {
        const hitRemark = remarkType === 'orderRemark'
          ? String(row.remark || '').toLowerCase().includes(remarkKw)
          : row.items.some(item => String(item.remark || '').toLowerCase().includes(remarkKw));
        if (!hitRemark) return false;
      }
      if (state.bizTypes.length && !state.bizTypes.includes(row.bizType)) return false;
      if (state.warehouses.length && !state.warehouses.includes(row.warehouse)) return false;
      if (state.teams.length && !row.items.some(item => state.teams.includes(item.team))) return false;
      if (state.creators.length && !state.creators.includes(row.creator)) return false;
      if (start && String(row[timeType] || '').slice(0, 10) < start) return false;
      if (end && String(row[timeType] || '').slice(0, 10) > end) return false;
      return true;
    });
  }

  const statusTag = status => {
    const map = { '草稿': 'draft', '已完成': 'done', '已作废': 'void' };
    return `<span class="status-tag status-${map[status] || 'draft'}">${status}</span>`;
  };

  const stripActions = row => {
    const items = [];
    if (row.status === '草稿') {
      items.push(['edit', '编辑'], ['void', '作废']);
    }
    items.push(['log', '日志']);
    return items;
  };

  const parentCols = [
    'col-check', 'col-expand', 'col-no', 'col-biz', 'col-wh',
    'col-qty', 'col-amt', 'col-partner', 'col-ref', 'col-remark',
    'col-creator', 'col-created', 'col-completed', 'col-ops'
  ];
  const detailCols = ['13%', '14%', '20%', '10%', '9%', '11%', '11%', '12%'];
  const detailColgroup = `<colgroup>${detailCols.map(w => `<col style="width:${w}">`).join('')}</colgroup>`;

  function renderTableHead(pageRows) {
    const dMeta = meta();
    const allExpanded = pageRows.length > 0 && pageRows.every(r => state.expanded.has(r.id));
    $('#tableColgroup').innerHTML = parentCols.map(c => `<col class="${c}">`).join('');
    $('#tableHead').innerHTML = `<tr>`
      + `<th><input class="head-check" id="selectAll" type="checkbox" aria-label="全选当前筛选结果" title="全选"></th>`
      + `<th><button class="document-expand expand-all${allExpanded ? ' is-expanded' : ''}" id="expandAllBtn" type="button" aria-label="展开/折叠全部" title="${allExpanded ? '一键收起全部明细' : '一键展开全部明细'}"></button></th>`
      + `<th>${dMeta.orderTitle}号</th>`
      + `<th>业务类型</th>`
      + `<th>仓库</th>`
      + `<th>${dMeta.qtyLabel}</th>`
      + `<th>${dMeta.amountLabel}</th>`
      + `<th>往来对象</th>`
      + `<th>关联单号</th>`
      + `<th>单据备注</th>`
      + `<th>创建人</th>`
      + `<th>创建时间</th>`
      + `<th>完成时间</th>`
      + `<th>操作</th>`
      + `</tr>`;
  }

  function productThumbCell(name) {
    return `<span class="detail-product"><span class="detail-product-thumb" aria-hidden="true"><svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="1.5"/><path d="m4 11 2.6-3.2 2 2.2 1.6-1.6 1.8 2.6"/><circle cx="10.8" cy="5.8" r="1.1"/></svg></span><span class="detail-product-name" title="${escapeHtml(name)}">${escapeHtml(name)}</span></span>`;
  }

  function orderRowsHtml(row) {
    const wh = warehouseItemByName[row.warehouse];
    const sign = row.direction === 'inbound' ? '+' : '-';
    const numClass = row.direction === 'inbound' ? 'in-num' : 'out-num';
    const dMeta = meta(row.direction);
    const isExpanded = state.expanded.has(row.id);
    const canEditRemark = row.status !== '已作废';
    const pencilSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.9 2.1a1.5 1.5 0 0 1 2.1 2.1l-7.7 7.7-2.8.7.7-2.8 7.7-7.7Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="m9.8 3.2 3 3" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
    const remarkBtnHtml = canEditRemark
      ? `<button class="strip-remark-edit" type="button" data-remark-edit="${row.id}" aria-label="编辑单据 ${row.no} 的备注">${pencilSvg}</button>`
      : '';
    const opsHtml = stripActions(row)
      .map(([action, label]) => `<button class="op-link${action === 'void' ? ' danger' : ''}" type="button" data-row-action="${action}" data-row-id="${row.id}">${label}</button>`)
      .join('');

    const parentHtml = `<tr class="parent-row${isExpanded ? ' is-expanded' : ''}" data-id="${row.id}">`
      + `<td><input class="row-check" type="checkbox" data-id="${row.id}" ${state.selected.has(row.id) ? 'checked' : ''} aria-label="选择单据 ${row.no}"></td>`
      + `<td><button class="document-expand${isExpanded ? ' is-expanded' : ''}" type="button" data-expand-row="${row.id}" aria-label="${isExpanded ? '收起明细' : '展开明细'}"></button></td>`
      + `<td><div class="doc-line"><button class="link doc-no" type="button" data-open-detail="${row.id}">${row.no}</button>${copyBtn(row.no, `${dMeta.orderTitle}号`)}${statusTag(row.status)}</div></td>`
      + `<td><span class="biz-tag ${row.direction}">${escapeHtml(row.bizType)}</span></td>`
      + `<td><div class="wh-cell" title="${escapeHtml(row.warehouse)}"><span class="wh-cell__name">${escapeHtml(row.warehouse)}</span>${wh ? `<span class="wh-type-tag">${wh.type}</span>` : ''}</div></td>`
      + `<td><span class="parent-num ${numClass}">${sign}${qtySum(row)}</span></td>`
      + `<td>¥${num(amountSum(row))}</td>`
      + `<td title="${escapeHtml(row.partner || '')}">${escapeHtml(row.partner || '—')}</td>`
      + `<td>${row.refNo ? `<span class="ref-cell" title="${escapeHtml(row.refNo)}"><span class="ref-cell__text">${escapeHtml(row.refNo)}</span>${copyBtn(row.refNo, '关联单号')}</span>` : '—'}</td>`
      + `<td><div class="batch-remark"><span class="batch-remark__text" title="${escapeHtml(row.remark || '暂无备注')}">${escapeHtml(row.remark || '—')}</span>${remarkBtnHtml}</div></td>`
      + `<td>${escapeHtml(row.creator)}</td>`
      + `<td>${escapeHtml(row.createdAt)}</td>`
      + `<td>${escapeHtml(row.completedAt || '—')}</td>`
      + `<td><div class="ops-cell">${opsHtml}</div></td>`
      + `</tr>`;

    if (!isExpanded) return parentHtml;

    const detailHtml = `<tr class="detail-row" data-parent-id="${row.id}"><td colspan="${parentCols.length}"><div class="detail-wrap">`
      + `<table class="other-detail-table">${detailColgroup}`
      + `<thead><tr><th>SKU</th><th>领星 SKU</th><th>品名</th><th>团队</th><th>${dMeta.qtyLabel}</th><th>移动加权价${helpIcon(HELP_TIPS.cost)}</th><th>${dMeta.amountLabel}${helpIcon(HELP_TIPS.amount)}</th><th>明细备注</th></tr></thead>`
      + `<tbody>`
      + row.items.map((item, idx) => `<tr>`
        + `<td>${escapeHtml(item.sku)}${copyBtn(item.sku, 'SKU')}</td>`
        + `<td>${escapeHtml(item.lingxingSku || '—')}${copyBtn(item.lingxingSku, '领星 SKU')}</td>`
        + `<td>${productThumbCell(item.name)}</td>`
        + `<td>${escapeHtml(item.team)}</td>`
        + `<td class="${numClass}">${sign}${item.qty}</td>`
        + `<td>${formatCost(item.cost)}</td>`
        + `<td>${item.cost == null ? '—' : `¥${num(item.qty * item.cost)}`}</td>`
        + `<td><span class="detail-remark"><span class="detail-remark__text" title="${escapeHtml(item.remark || '暂无备注')}">${escapeHtml(item.remark || '—')}</span>${canEditRemark ? `<button class="strip-remark-edit" type="button" data-item-remark-edit="${row.id}" data-item-index="${idx}" aria-label="编辑 ${escapeHtml(item.sku)} 明细备注">${pencilSvg}</button>` : ''}</span></td>`
        + `</tr>`).join('')
      + `</tbody>`
      + `</table></div></td></tr>`;

    return parentHtml + detailHtml;
  }

  function render() {
    $$('.direction-tab').forEach(btn => {
      const active = btn.dataset.direction === state.direction;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    $('#newBtn').textContent = `新建${meta().orderTitle}`;
    $('#confirmPostBtn').textContent = meta().confirmAction;
    syncDocNoLabel();

    const rows = filtered();
    const pages = Math.max(1, Math.ceil(rows.length / state.pageSize));
    state.page = Math.min(state.page, pages);
    const pageRows = rows.slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
    const baseRows = filtered(true);

    $('#statusTabs').innerHTML = statuses.map(status => `<div class="status-tab ${state.status === status ? 'active' : ''}" data-status="${status}">${status}<em>${status === '全部' ? baseRows.length : baseRows.filter(r => r.status === status).length}</em></div>`).join('');
    renderTableHead(pageRows);
    $('#tableBody').innerHTML = pageRows.length ? pageRows.map(orderRowsHtml).join('') : '';
    $('#empty').hidden = Boolean(pageRows.length);
    $('#empty').textContent = `暂无符合条件的${meta().orderTitle}`;
    $('#totalCount').textContent = rows.length;

    // 仅「全部 / 草稿」页签展示确认出/入库与作废按钮
    const showDraftActions = ['全部', '草稿'].includes(state.status);
    $('#confirmPostBtn').hidden = !showDraftActions;
    $('#voidBtn').hidden = !showDraftActions;

    const skuCount = new Set(rows.flatMap(r => r.items.map(i => i.sku))).size;
    const totalQty = rows.reduce((s, r) => s + qtySum(r), 0);
    const totalAmount = rows.reduce((s, r) => s + amountSum(r), 0);
    const sign = state.direction === 'inbound' ? '+' : '-';
    $('#orderSummary').innerHTML = `共 <b>${rows.length}</b> 张 · <b>${skuCount}</b> 个 SKU · ${meta().qtyLabel}合计 <b>${totalQty ? `${sign}${totalQty}` : '0'}</b> · ${meta().amountLabel}合计 <b>¥${num(totalAmount)}</b>`;

    $('#pageButtons').innerHTML = Array.from({ length: pages }, (_, i) => `<button class="page-btn ${state.page === i + 1 ? 'active' : ''}" type="button" data-page="${i + 1}">${i + 1}</button>`).join('');
    $('#prevPage').disabled = state.page <= 1;
    $('#nextPage').disabled = state.page >= pages;

    $$('.status-tab').forEach(tab => tab.onclick = () => { state.status = tab.dataset.status; state.page = 1; state.selected.clear(); state.expanded.clear(); render(); });
    $$('[data-page]').forEach(btn => btn.onclick = () => { state.page = Number(btn.dataset.page); render(); });
    $$('#tableBody .row-check').forEach(check => check.onchange = e => { e.target.checked ? state.selected.add(check.dataset.id) : state.selected.delete(check.dataset.id); render(); });

    const selectAll = $('#selectAll');
    if (selectAll) {
      const selectedRows = rows.filter(row => state.selected.has(row.id));
      selectAll.checked = rows.length > 0 && selectedRows.length === rows.length;
      selectAll.indeterminate = selectedRows.length > 0 && selectedRows.length < rows.length;
      selectAll.onchange = e => {
        rows.forEach(row => e.target.checked ? state.selected.add(row.id) : state.selected.delete(row.id));
        render();
      };
    }

    const expandAllBtn = $('#expandAllBtn');
    if (expandAllBtn) {
      expandAllBtn.onclick = () => {
        const allExpanded = pageRows.length > 0 && pageRows.every(r => state.expanded.has(r.id));
        if (allExpanded) pageRows.forEach(r => state.expanded.delete(r.id));
        else pageRows.forEach(r => state.expanded.add(r.id));
        render();
      };
    }

    $$('[data-expand-row]').forEach(btn => btn.onclick = () => {
      const id = btn.dataset.expandRow;
      if (state.expanded.has(id)) state.expanded.delete(id);
      else state.expanded.add(id);
      render();
    });

    $$('[data-open-detail]').forEach(link => link.onclick = () => {
      const row = orders.find(r => r.id === link.dataset.openDetail);
      if (row) openDetail(row);
    });
    $$('[data-row-action]').forEach(btn => btn.onclick = event => {
      event.stopPropagation();
      const row = orders.find(r => r.id === btn.dataset.rowId);
      if (row) handleAction(btn.dataset.rowAction, row);
    });
    $$('[data-remark-edit]').forEach(btn => btn.onclick = event => {
      event.stopPropagation();
      const row = orders.find(r => r.id === btn.dataset.remarkEdit);
      if (row) openRemarkEditor(btn, row);
    });
    $$('[data-item-remark-edit]').forEach(btn => btn.onclick = event => {
      event.stopPropagation();
      const row = orders.find(r => r.id === btn.dataset.itemRemarkEdit);
      const item = row && row.items[Number(btn.dataset.itemIndex)];
      if (row && item) openItemRemarkEditor(btn, row, item);
    });
  }

  let remarkPopover = null;
  function closeRemarkPopover() { if (remarkPopover) { remarkPopover.remove(); remarkPopover = null; } }
  function positionRemarkPopover(pop, trigger) {
    const rect = trigger.getBoundingClientRect();
    const popH = pop.offsetHeight || 190;
    const top = rect.bottom + 6 + popH <= window.innerHeight - 8 ? rect.bottom + 6 : Math.max(8, rect.top - popH - 6);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - 346));
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
  }
  function openRemarkEditor(trigger, row) {
    closeRemarkPopover();
    const pop = document.createElement('div');
    pop.className = 'remark-popover';
    pop.innerHTML = `<div class="remark-popover-title">编辑单据备注</div><textarea maxlength="100" rows="4" placeholder="请输入备注（最多 100 字）">${escapeHtml(row.remark || '')}</textarea><div class="remark-popover-actions"><button class="btn" type="button" data-cancel>取消</button><button class="btn primary" type="button" data-save>确定</button></div>`;
    document.body.appendChild(pop);
    pop.onclick = event => event.stopPropagation();
    positionRemarkPopover(pop, trigger);
    pop.querySelector('[data-cancel]').onclick = closeRemarkPopover;
    pop.querySelector('[data-save]').onclick = () => {
      const oldVal = row.remark || '';
      const newVal = pop.querySelector('textarea').value.trim();
      if (row.bizType === meta(row.direction).fallbackType && !newVal) {
        toast(`业务类型为「${row.bizType}」时备注必填`);
        return;
      }
      if (oldVal === newVal) { closeRemarkPopover(); return; }
      row.remark = newVal;
      row.logs.unshift({ type: '编辑', content: `单据备注：${oldVal || '未填写'} → ${newVal || '未填写'}`, operator: CURRENT_USER, time: now() });
      closeRemarkPopover();
      render();
      toast('备注已更新');
    };
    remarkPopover = pop;
    pop.querySelector('textarea').focus();
  }
  function openItemRemarkEditor(trigger, row, item) {
    closeRemarkPopover();
    const pop = document.createElement('div');
    pop.className = 'remark-popover';
    pop.innerHTML = `<div class="remark-popover-title">编辑明细备注（${escapeHtml(item.sku)}）</div><textarea maxlength="100" rows="4" placeholder="请输入明细备注（最多 100 字）">${escapeHtml(item.remark || '')}</textarea><div class="remark-popover-actions"><button class="btn" type="button" data-cancel>取消</button><button class="btn primary" type="button" data-save>确定</button></div>`;
    document.body.appendChild(pop);
    pop.onclick = event => event.stopPropagation();
    positionRemarkPopover(pop, trigger);
    pop.querySelector('[data-cancel]').onclick = closeRemarkPopover;
    pop.querySelector('[data-save]').onclick = () => {
      const oldVal = item.remark || '';
      const newVal = pop.querySelector('textarea').value.trim();
      if (oldVal === newVal) { closeRemarkPopover(); return; }
      item.remark = newVal;
      row.logs.unshift({ type: '编辑', content: `明细备注（${item.sku}）：${oldVal || '未填写'} → ${newVal || '未填写'}`, operator: CURRENT_USER, time: now() });
      closeRemarkPopover();
      render();
      toast('明细备注已更新');
    };
    remarkPopover = pop;
    pop.querySelector('textarea').focus();
  }

  let stripMenuLayer = null;
  function closeStripMenu() { if (stripMenuLayer) { stripMenuLayer.remove(); stripMenuLayer = null; } }
  function toggleStripMenu(trigger) {
    if (stripMenuLayer) { closeStripMenu(); return; }
    const row = orders.find(item => item.id === trigger.dataset.stripMenu);
    if (!row) return;
    const menu = document.createElement('div');
    menu.className = 'po-strip__menu po-strip__menu--float show';
    menu.innerHTML = stripActions(row).map(([action, label]) => `<button type="button" ${action === 'void' ? 'class="danger-menu-item"' : ''} data-action="${action}">${label}</button>`).join('');
    document.body.appendChild(menu);
    const rect = trigger.getBoundingClientRect();
    menu.style.top = `${rect.bottom + 4}px`;
    menu.style.right = `${Math.max(8, window.innerWidth - rect.right)}px`;
    menu.querySelectorAll('[data-action]').forEach(button => button.onclick = event => {
      event.stopPropagation();
      closeStripMenu();
      handleAction(button.dataset.action, row);
    });
    stripMenuLayer = menu;
  }

  function modal(content, className = 'modal-mask') {
    const mask = document.createElement('div');
    mask.className = className;
    mask.innerHTML = content;
    document.body.appendChild(mask);
    mask.addEventListener('click', e => {
      if (e.target === mask) { mask.remove(); closeBatchPopovers(); closeCascaderFloat(); hideHelpTip(); }
    });
    $$('[data-close]', mask).forEach(btn => btn.onclick = () => { mask.remove(); closeBatchPopovers(); closeCascaderFloat(); hideHelpTip(); });
    return mask;
  }

  function warehouseNoticeHtml(warehouseName, dir) {
    const wh = warehouseItemByName[warehouseName];
    if (!wh) return '';
    return `<div class="wh-notice">说明：${wh.type}确认过账后将自动写入库存流水（${dir === 'outbound' ? '按入库批次 FIFO 扣减' : '自动生成新入库批次 PC… 并起算库龄'}）。</div>`;
  }

  function editorTemplate(row) {
    const dir = row ? row.direction : state.direction;
    const dMeta = meta(dir);
    const draft = row || { direction: dir, bizType: dMeta.bizTypes[0], warehouse: '', partner: '', refNo: '', remark: '' };
    return `<section class="dialog editor-dialog" role="dialog" aria-modal="true" aria-label="${row ? '编辑' : '新建'}${dMeta.orderTitle}">`
      + `<header class="dialog-header"><div><h2>${row ? '编辑' : '新建'}${dMeta.orderTitle}</h2><p>${row ? `${row.no} · 当前状态：${row.status}` : `可保存为草稿，或直接点击「${dMeta.confirmAction}」自动过账完成`}</p></div><button class="dialog-close" type="button" data-close>×</button></header>`
      + `<div class="dialog-body editor-body">`
      + `<section class="section-card section-card--meta"><div class="section-card__head"><span class="section-card__title">基础信息</span></div>`
      + `<div class="form-grid-4">`
      + `<div class="top-field required"><label>仓库${helpIcon(HELP_TIPS.warehouse)}</label><div id="editorWarehouseMount"></div></div>`
      + `<div class="top-field required"><label>业务类型</label><select class="control" id="editBizType"><option value="">请选择业务类型</option>${dMeta.bizTypes.map(t => `<option value="${escapeHtml(t)}" ${draft.bizType === t ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('')}</select></div>`
      + `<div class="top-field"><label>往来对象${helpIcon(HELP_TIPS.partner)}</label><input class="control" id="editPartner" maxlength="20" value="${escapeHtml(draft.partner || '')}" placeholder="${dMeta.partnerPlaceholder}"></div>`
      + `<div class="top-field"><label>关联单号${helpIcon(HELP_TIPS.refNo)}</label><input class="control" id="editRefNo" maxlength="60" value="${escapeHtml(draft.refNo || '')}" placeholder="选填，如客户单号 / 提货单号"></div>`
      + `<div class="top-field span-4" id="remarkFieldWrap"><label>单据备注</label><textarea class="control" id="editRemark" maxlength="100" placeholder="请输入备注（最多 100 字；选择「${dMeta.fallbackType}」时必填）">${escapeHtml(draft.remark || '')}</textarea></div>`
      + `</div><div id="whNoticeSlot">${warehouseNoticeHtml(draft.warehouse, dir)}</div></section>`
      + `<section class="section-card section-card--items"><div class="section-card__head"><span class="section-card__title">SKU 明细</span><div class="section-card__tools"><button class="btn primary" type="button" id="addSkuBtn">＋ 添加 SKU</button></div></div>`
      + `<div class="editor-table-wrap"><table class="editor-table"><colgroup><col style="width:130px"><col style="width:142px"><col style="width:185px"><col style="width:138px"><col style="width:100px"><col style="width:110px"><col style="width:110px"><col style="width:110px"><col style="width:135px"><col style="width:60px"></colgroup>`
      + `<thead><tr><th>SKU</th><th>领星 SKU</th><th>品名</th><th><i class="th-required">*</i>团队<button type="button" class="batch-edit-btn" data-batch="team">批量</button></th><th>实时可用量${helpIcon(HELP_TIPS.available)}</th><th><i class="th-required">*</i>${dMeta.qtyLabel}<button type="button" class="batch-edit-btn" data-batch="qty">批量</button></th><th>移动加权价${helpIcon(HELP_TIPS.cost)}</th><th>${dMeta.amountLabel}${helpIcon(HELP_TIPS.amount)}</th><th>明细备注<button type="button" class="batch-edit-btn" data-batch="remark">批量</button></th><th>操作</th></tr></thead>`
      + `<tbody id="editorItems"></tbody><tfoot id="editorFoot"></tfoot></table>`
      + `<div class="editor-empty" id="editorEmpty"><strong>尚未添加 SKU 明细</strong><p>请先选择仓库，再点击右上角「＋ 添加 SKU」录入数据</p></div></div></section>`
      + `</div>`
      + `<footer class="editor-footer"><div class="footer-pills" id="editorPills"></div><div class="footer-actions"><button class="btn" type="button" data-close>取消</button><button class="btn" type="button" id="saveDraftBtn">保存草稿</button><button class="btn primary" type="button" id="confirmEditorBtn">${dMeta.confirmAction}</button></div></footer>`
      + `</section>`;
  }

  function renderEditorItems(mask, dir, currentWarehouse) {
    const dMeta = meta(dir);
    const fixedTeam = isFbaWarehouse(currentWarehouse) ? '亚马逊团队' : '';
    if (fixedTeam) state.editorItems.forEach(item => { item.team = fixedTeam; });

    $('#editorItems', mask).innerHTML = state.editorItems.map((item, index) => {
      const over = dir === 'outbound' && Number(item.qty || 0) > Number(item.available || 0);
      return `<tr data-index="${index}">`
        + `<td>${escapeHtml(item.sku)}</td>`
        + `<td>${escapeHtml(item.lingxingSku || '—')}</td>`
        + `<td class="product-cell">${productThumbCell(item.name)}</td>`
        + `<td><select class="control item-team" ${fixedTeam ? 'disabled' : ''}><option value="">请选择团队</option>${teams.map(t => `<option ${item.team === t ? 'selected' : ''}>${t}</option>`).join('')}</select></td>`
        + `<td>${item.available}</td>`
        + `<td><input class="control item-qty ${over ? 'over-stock' : ''}" type="number" min="1" step="1" value="${item.qty || ''}" placeholder="正整数"></td>`
        + `<td>${formatCost(item.cost)}</td>`
        + `<td class="item-amount">${item.cost == null ? '—' : `¥${num(Number(item.qty || 0) * Number(item.cost || 0))}`}</td>`
        + `<td><input class="control item-remark" maxlength="100" value="${escapeHtml(item.remark || '')}" placeholder="选填"></td>`
        + `<td><button class="link danger-link remove-item" type="button">移除</button></td>`
        + `</tr>`;
    }).join('');

    $('#editorEmpty', mask).hidden = state.editorItems.length > 0;
    const totalQty = state.editorItems.reduce((s, i) => s + Number(i.qty || 0), 0);
    const totalAmount = state.editorItems.reduce((s, i) => s + Number(i.qty || 0) * Number(i.cost || 0), 0);
    $('#editorFoot', mask).innerHTML = state.editorItems.length
      ? `<tr><td>合计</td><td>—</td><td class="product-cell">共 ${state.editorItems.length} 条明细</td><td>—</td><td>—</td><td>${totalQty}</td><td>—</td><td>¥${num(totalAmount)}</td><td>—</td><td>—</td></tr>`
      : '';
    $('#editorPills', mask).innerHTML = `<span class="footer-pill">已选 <b>${state.editorItems.length}</b> 条明细</span><span class="footer-pill">${dMeta.qtyLabel} <b>${totalQty}</b></span><span class="footer-pill">${dMeta.amountLabel} <b>¥${num(totalAmount)}</b></span>`;

    $$('#editorItems tr', mask).forEach(tr => {
      const item = state.editorItems[Number(tr.dataset.index)];
      const sync = () => {
        item.team = $('.item-team', tr).value;
        item.qty = Number($('.item-qty', tr).value || 0);
        item.remark = $('.item-remark', tr).value;
        $('.item-amount', tr).textContent = item.cost == null ? '—' : `¥${num(item.qty * Number(item.cost || 0))}`;
        $('.item-qty', tr).classList.toggle('over-stock', dir === 'outbound' && item.qty > item.available);
        const tq = state.editorItems.reduce((s, i) => s + Number(i.qty || 0), 0);
        const ta = state.editorItems.reduce((s, i) => s + Number(i.qty || 0) * Number(i.cost || 0), 0);
        $('#editorPills', mask).innerHTML = `<span class="footer-pill">已选 <b>${state.editorItems.length}</b> 条明细</span><span class="footer-pill">${dMeta.qtyLabel} <b>${tq}</b></span><span class="footer-pill">${dMeta.amountLabel} <b>¥${num(ta)}</b></span>`;
        if ($('#editorFoot tr', mask)) {
          $('#editorFoot tr td:nth-child(6)', mask).textContent = tq;
          $('#editorFoot tr td:nth-child(8)', mask).textContent = `¥${num(ta)}`;
        }
      };
      $$('input,select', tr).forEach(el => { el.oninput = sync; el.onchange = sync; });
      $('.remove-item', tr).onclick = () => { state.editorItems.splice(Number(tr.dataset.index), 1); renderEditorItems(mask, dir, currentWarehouse); };
    });
  }

  function openSkuPicker(editorMask, dir, warehouse) {
    if (!warehouse) { toast('请先在基础信息中选择仓库'); return; }
    const lockedTeam = isFbaWarehouse(warehouse) ? '亚马逊团队' : '';
    const candidates = skuPool.map((item, idx) => ({ ...item, team: lockedTeam || teams[idx % teams.length] }));
    const selected = new Set();
    const picker = modal(`<section class="dialog picker-dialog" role="dialog" aria-modal="true" aria-label="添加 SKU"><header class="dialog-header"><div><h2>添加 SKU</h2><p>仓库：${escapeHtml(warehouse)}（成本单价自动带出当前移动加权价）</p></div><button class="dialog-close" type="button" data-close>×</button></header><div class="dialog-body"><div class="picker-search"><div class="picker-combo"><select class="control picker-code-type" id="pickerCodeType" aria-label="编码类型"><option value="sku">SKU</option><option value="lingxingSku">领星 SKU</option></select><input class="control picker-code-input" id="pickerSku" placeholder="请输入SKU，支持多个，逗号或空格分隔"></div><input class="control picker-name-input" id="pickerName" placeholder="品名"><select class="control picker-team-select" id="pickerTeam" ${lockedTeam ? 'disabled' : ''}><option value="">全部团队</option>${teams.map(t => `<option ${lockedTeam === t ? 'selected' : ''}>${t}</option>`).join('')}</select><button class="btn primary" id="pickerSearchBtn" type="button">查询</button></div><div class="detail-table-wrap"><table class="picker-table"><thead><tr><th width="46"><input type="checkbox" id="pickerAll"></th><th width="140">SKU</th><th width="160">领星 SKU</th><th>品名</th><th width="120">团队</th><th width="100" class="num">实时可用量</th><th width="100" class="num">移动加权价</th></tr></thead><tbody id="pickerBody"></tbody></table></div></div><footer class="picker-footer"><button class="btn" type="button" data-close>取消</button><button class="btn primary" id="pickerConfirm" type="button">添加选中 SKU</button></footer></section>`);
    const key = item => `${item.sku}@@${item.team}`;
    const exists = item => state.editorItems.some(cur => cur.sku === item.sku && cur.team === item.team);
    const filteredRows = () => {
      const codeType = $('#pickerCodeType', picker).value;
      const codeValues = split($('#pickerSku', picker).value);
      const name = $('#pickerName', picker).value.trim().toLowerCase();
      const team = $('#pickerTeam', picker).value;
      return candidates.filter(item => (!codeValues.length || codeValues.some(v => String(item[codeType] || '').toLowerCase().includes(v))) && (!name || item.name.toLowerCase().includes(name)) && (!team || item.team === team));
    };
    const renderRows = () => {
      const rows = filteredRows();
      $('#pickerBody', picker).innerHTML = rows.map(item => `<tr><td><input class="picker-check" type="checkbox" data-key="${key(item)}" ${selected.has(key(item)) ? 'checked' : ''} ${exists(item) ? 'disabled' : ''}></td><td>${escapeHtml(item.sku)}</td><td>${escapeHtml(item.lingxingSku || '—')}</td><td style="text-align:left">${productThumbCell(item.name)}</td><td>${escapeHtml(item.team)}</td><td class="num">${item.available}</td><td class="num">${formatCost(item.weightedCost)}</td></tr>`).join('') || '<tr><td colspan="7" class="empty">暂无符合条件的 SKU</td></tr>';
      $('#pickerAll', picker).checked = rows.length > 0 && rows.every(item => selected.has(key(item)) || exists(item));
    };
    renderRows();
    $('#pickerCodeType', picker).onchange = e => {
      const label = e.target.options[e.target.selectedIndex].text;
      $('#pickerSku', picker).placeholder = `请输入${label}，支持多个，逗号或空格分隔`;
    };
    $('#pickerSearchBtn', picker).onclick = renderRows;
    [$('#pickerSku', picker), $('#pickerName', picker)].forEach(input => { input.onkeydown = e => { if (e.key === 'Enter') renderRows(); }; });
    $('#pickerAll', picker).onchange = event => {
      filteredRows().forEach(item => { if (!exists(item)) event.target.checked ? selected.add(key(item)) : selected.delete(key(item)); });
      renderRows();
    };
    $('#pickerBody', picker).onchange = event => {
      const input = event.target.closest('.picker-check');
      if (!input) return;
      input.checked ? selected.add(input.dataset.key) : selected.delete(input.dataset.key);
    };
    $('#pickerConfirm', picker).onclick = () => {
      const rows = candidates.filter(item => selected.has(key(item)));
      if (!rows.length) { toast('请至少选择一个 SKU'); return; }
      state.editorItems.push(...rows.map(item => ({ sku: item.sku, lingxingSku: item.lingxingSku, name: item.name, team: item.team, available: item.available, qty: '', cost: item.weightedCost, remark: '' })));
      picker.remove();
      renderEditorItems(editorMask, dir, warehouse);
      toast(`已添加 ${rows.length} 条 SKU 明细`);
    };
  }

  function closeBatchPopovers() { $$('.batch-popover').forEach(node => node.remove()); }
  function openBatchEdit(mask, kind, anchor, dir, currentWarehouse) {
    const existing = $('.batch-popover');
    if (existing) { existing.remove(); return; }
    if (!state.editorItems.length) { toast('请先添加 SKU 明细'); return; }
    if (kind === 'team' && isFbaWarehouse(currentWarehouse)) { toast('当前 FBA 仓已锁定团队为「亚马逊团队」'); return; }
    const dMeta = meta(dir);
    const configs = {
      team: { title: '批量设置团队', label: '团队', field: `<select class="control" id="batchValue"><option value="">请选择团队</option>${teams.map(v => `<option>${v}</option>`).join('')}</select>`, apply: (item, value) => { item.team = value; } },
      qty: { title: `批量设置${dMeta.qtyLabel}`, label: dMeta.qtyLabel, field: `<input class="control" id="batchValue" type="number" min="1" step="1" placeholder="请输入正整数">`, apply: (item, value) => { item.qty = Number(value); } },
      remark: { title: '批量设置明细备注', label: '明细备注', field: `<input class="control" id="batchValue" maxlength="100" placeholder="请输入备注（最多 100 字）">`, apply: (item, value) => { item.remark = value; } }
    };
    const config = configs[kind];
    if (!config) return;
    const rect = anchor.getBoundingClientRect();
    const popover = document.createElement('div');
    popover.className = 'batch-popover';
    popover.innerHTML = `<div class="batch-popover-title">${config.title}</div>${config.field}<div class="batch-popover-actions"><button type="button" class="btn small" data-batch-cancel>取消</button><button type="button" class="btn primary small" data-batch-confirm>确认</button></div>`;
    document.body.appendChild(popover);
    popover.style.top = `${Math.min(rect.bottom + 6, window.innerHeight - popover.offsetHeight - 8)}px`;
    popover.style.left = `${Math.min(Math.max(8, rect.left + rect.width / 2 - popover.offsetWidth / 2), window.innerWidth - popover.offsetWidth - 8)}px`;
    const close = () => { popover.remove(); document.removeEventListener('click', onDocClick); };
    const onDocClick = event => { if (!popover.contains(event.target) && !anchor.contains(event.target)) close(); };
    $('[data-batch-cancel]', popover).onclick = close;
    $('[data-batch-confirm]', popover).onclick = () => {
      const raw = $('#batchValue', popover).value.trim();
      if (!raw) { toast(`请先填写${config.label}`); return; }
      const value = kind === 'qty' ? Number(raw) : raw;
      if (kind === 'qty' && (!Number.isInteger(value) || value <= 0)) { toast(`${dMeta.qtyLabel}必须为正整数`); return; }
      state.editorItems.forEach(item => config.apply(item, value));
      close();
      renderEditorItems(mask, dir, currentWarehouse);
      toast(`已将${config.label}批量应用到 ${state.editorItems.length} 条明细`);
    };
    setTimeout(() => document.addEventListener('click', onDocClick));
  }

  const warehouseByCode = Object.fromEntries(allowedWarehouses.map(w => [w.code.toUpperCase(), w]));

  function resolveWarehouse(raw) {
    const text = String(raw || '').trim();
    if (!text) return null;
    if (warehouseItemByName[text]) return warehouseItemByName[text];
    return warehouseByCode[text.toUpperCase()] || null;
  }

  function resolveDisallowedWarehouse(raw) {
    const text = String(raw || '').trim();
    if (!text) return null;
    const hit = allCatalogByName[text] || allCatalogByCode[text.toUpperCase()] || null;
    return hit && !ALLOWED_WAREHOUSE_TYPES.includes(hit.type) ? hit : null;
  }

  const TEMPLATE_LINK = 'https://www.kdocs.cn/l/caigDqifgmQq';

  function downloadImportTemplate(dir) {
    window.open(TEMPLATE_LINK, '_blank', 'noopener');
    toast(`已打开「${meta(dir).label}导入模板」在线文档`);
  }

  async function parseUploadedRows(file, dir) {
    const dMeta = meta(dir);
    if (window.XLSX && file.size > 64) {
      try {
        const buf = await file.arrayBuffer();
        const wb = window.XLSX.read(buf, { type: 'array' });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        const matrix = window.XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
        // 第 1 行为表头，第 2 行为字段文字说明，第 3 行起为真实填报数据
        const startRow = matrix.length > 1 && String(matrix[1][0] || '').includes('必填') ? 2 : 1;
        const rows = matrix.slice(startRow)
          .filter(r => r.some(cell => String(cell ?? '').trim() !== ''))
          .map((r, i) => ({
            lineNo: startRow + i + 1,
            warehouseRaw: String(r[0] ?? '').trim(),
            bizType: String(r[1] ?? '').trim(),
            sku: String(r[2] ?? '').trim(),
            team: String(r[3] ?? '').trim(),
            qty: String(r[4] ?? '').trim(),
            partner: String(r[5] ?? '').trim(),
            refNo: String(r[6] ?? '').trim(),
            orderRemark: String(r[7] ?? '').trim(),
            itemRemark: String(r[8] ?? '').trim()
          }));
        if (rows.length) return rows;
      } catch { /* fallback to prototype demo rows for mock buffers */ }
    }
    const isErrorDemo = /error|错|fail/i.test(file.name);
    if (isErrorDemo) {
      return [
        { lineNo: 3, warehouseRaw: '跨跃猫仓', bizType: dMeta.bizTypes[0], sku: 'KBAB0057-009', team: 'B端团队', qty: '20', partner: '精装客户货代', refNo: 'ERR-01', orderRemark: '测试', itemRemark: '' },
        { lineNo: 4, warehouseRaw: '跨跃猫物流仓', bizType: '样品出库', sku: '34001001206', team: 'B端团队', qty: '10', partner: '', refNo: '', orderRemark: '', itemRemark: '' },
        { lineNo: 5, warehouseRaw: '坪山自营仓', bizType: dMeta.fallbackType, sku: '34001001401', team: '独立站团队', qty: '5', partner: '', refNo: '', orderRemark: '', itemRemark: '兜底类型缺单据备注' }
      ];
    }
    const secondBiz = dir === 'outbound' ? '借样出库' : '还样入库';
    return [
      { lineNo: 3, warehouseRaw: '跨跃猫物流仓', bizType: dMeta.bizTypes[0], sku: 'KBAB0057-009', team: 'B端团队', qty: '20', partner: '精装客户货代', refNo: `${dMeta.prefix}-IMP-01`, orderRemark: '批量导入单据1', itemRemark: '第1箱' },
      { lineNo: 4, warehouseRaw: 'CNSZ-KYM-01', bizType: dMeta.bizTypes[0], sku: 'KBAB0057-009', team: 'B端团队', qty: '15', partner: '精装客户货代', refNo: `${dMeta.prefix}-IMP-01`, orderRemark: '批量导入单据1', itemRemark: '第2箱（自动合并）' },
      { lineNo: 5, warehouseRaw: '跨跃猫物流仓', bizType: dMeta.bizTypes[0], sku: '34001001501', team: 'B端团队', qty: '60', partner: '精装客户货代', refNo: `${dMeta.prefix}-IMP-01`, orderRemark: '批量导入单据1', itemRemark: dir === 'outbound' ? '超可用量软提示' : '正常入库' },
      { lineNo: 6, warehouseRaw: '坪山自营仓', bizType: secondBiz, sku: '34001001401', team: '独立站团队', qty: '5', partner: '市场部', refNo: `${dMeta.prefix}-IMP-02`, orderRemark: '自动拆为第2张草稿', itemRemark: '展会用' }
    ];
  }

  function openImportDialogFor(dir) {
    const dMeta = meta(dir);
    let parsedGroups = [];
    const trigger = document.activeElement;
    const mask = document.createElement('div');
    mask.className = 'ui-dialog-mask';
    mask.innerHTML = `<section class="ui-dialog ui-dialog--import ui-dialog--import-preview ui-dialog--import-wide" role="dialog" aria-modal="true" aria-label="导入新建${dMeta.orderTitle}">`
      + `<header class="ui-dialog__header ui-import__header"><div><h2>导入新建${dMeta.orderTitle}</h2><p class="ui-import__subtitle">按「仓库 + 业务类型 + 往来对象 + 关联单号」自动拆单生成草稿 · 仅支持 .xlsx</p></div><button class="ui-dialog__close" type="button" data-close aria-label="关闭">×</button></header>`
      + `<div class="ui-import__tabs"><div class="ui-tabs"><button type="button" class="is-active" data-tab="import">导入</button><button type="button" data-tab="preview" disabled>数据预览<span class="ui-tabs__count" data-preview-count hidden></span></button></div></div>`
      + `<div class="ui-dialog__body ui-import__body"><div data-panel="import"><div data-flow-body></div></div><div data-panel="preview" hidden></div></div>`
      + `<footer class="ui-dialog__footer ui-import__footer" data-flow-footer></footer>`
      + `<footer class="ui-dialog__footer ui-import__footer" data-preview-footer hidden><span class="ui-import__summary" data-preview-summary></span><div><button class="ui-button" type="button" data-preview-back>返回修改</button><button class="ui-button ui-button--primary" type="button" data-preview-confirm>确认导入</button></div></footer>`
      + `</section>`;
    document.body.appendChild(mask);
    const close = () => { mask.remove(); if (trigger && typeof trigger.focus === 'function') trigger.focus(); };
    mask.addEventListener('click', e => { if (e.target === mask) close(); });
    mask.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', close));

    const importPanel = $('[data-panel="import"]', mask);
    const previewPanel = $('[data-panel="preview"]', mask);
    const flowFooter = $('[data-flow-footer]', mask);
    const previewFooter = $('[data-preview-footer]', mask);
    const importTab = $('[data-tab="import"]', mask);
    const previewTab = $('[data-tab="preview"]', mask);
    const previewCount = $('[data-preview-count]', mask);
    const previewSummary = $('[data-preview-summary]', mask);
    const previewConfirm = $('[data-preview-confirm]', mask);

    let api = null;
    let lastAutoPreviewFile = null;
    const syncPreviewTab = st => {
      const ready = Boolean(st.preview) && !st.error && !st.parsing;
      previewTab.disabled = !ready;
      if (!ready) { previewCount.hidden = true; return; }
      const errCount = (st.preview.errors || []).length;
      previewCount.hidden = false;
      previewCount.textContent = errCount ? errCount : st.preview.total;
      previewCount.classList.toggle('is-error', errCount > 0);
      if (st.file && st.file !== lastAutoPreviewFile) {
        lastAutoPreviewFile = st.file;
        setTab('preview');
      }
    };

    const renderPreviewPanel = () => {
      const data = api.getPreview();
      api.renderPreview(previewPanel);
      if (!data) { previewSummary.textContent = '尚未选择文件'; previewConfirm.disabled = true; return; }
      const errCount = (data.errors || []).length;
      if (errCount) {
        previewSummary.textContent = `共 ${data.total} 行，发现 ${errCount} 处错误，请修正后重新上传`;
        previewConfirm.disabled = true;
      } else {
        previewSummary.textContent = `共 ${data.total} 行，校验通过，将拆单生成 ${parsedGroups.length} 张草稿`;
        previewConfirm.disabled = parsedGroups.length === 0;
      }
    };

    const setTab = tab => {
      const isPreview = tab === 'preview';
      importTab.classList.toggle('is-active', !isPreview);
      previewTab.classList.toggle('is-active', isPreview);
      importPanel.hidden = isPreview;
      previewPanel.hidden = !isPreview;
      flowFooter.hidden = isPreview;
      previewFooter.hidden = !isPreview;
      if (isPreview) renderPreviewPanel();
    };

    importTab.onclick = () => setTab('import');
    previewTab.onclick = () => { if (!previewTab.disabled) setTab('preview'); };
    $('[data-preview-back]', mask).onclick = () => setTab('import');
    previewConfirm.onclick = () => { if (api) api.confirm(); };

    const flow = window.UIKit.createImportFlow({
      title: `导入新建${dMeta.orderTitle}`,
      intro: `模板第 1 行为标准表头、第 2 行为逐列文字说明、第 3 行起填写数据（仓库支持名称或编码，不含单价与领星 SKU）。同单相同 SKU+团队自动累加合并；任一行错误将整批阻断。`,
      guideTitle: '第一步：下载标准模板并填写数据',
      guideText: '请勿修改第 1 行表头与第 2 行说明，从第 3 行起填写数据。支持 .xlsx 文件，单次仅导入一个文件。',
      accepted: '.xlsx',
      downloadLabel: `下载${dMeta.label}导入模板.xlsx`,
      previewTab: true,
      previewHint: `按「仓库 + 业务类型 + 往来对象 + 关联单号」自动拆单生成草稿；同单同 SKU+团队自动累加数量${dir === 'outbound' ? '；超可用量标黄软提示，确认出库时硬拦截' : ''}。`,
      onDownload: () => downloadImportTemplate(dir),
      onRequestPreview: () => setTab('preview'),
      onPreviewChange: syncPreviewTab,
      parsePreview: async file => {
        if (!/\.xlsx$/i.test(file.name)) {
          throw new Error('仅支持 .xlsx 格式文件，请使用标准模板重新上传');
        }
        const rawRows = await parseUploadedRows(file, dir);
        const errors = [];
        const rowErrors = [];
        const groupMap = new Map();
        const previewRows = [];

        rawRows.forEach((r, idx) => {
          const lineNo = r.lineNo || (idx + 3);
          const rowErrs = [];
          const wh = resolveWarehouse(r.warehouseRaw);
          if (!wh || wh.status !== '启用') {
            const disallowed = resolveDisallowedWarehouse(r.warehouseRaw);
            if (disallowed) {
              rowErrs.push(`第 ${lineNo} 行：仓库「${disallowed.name}」属于${disallowed.type}，其它出入库当前仅支持自营仓与物流中转仓`);
            } else {
              rowErrs.push(`第 ${lineNo} 行：仓库「${r.warehouseRaw || '空'}」不存在或未启用，请填写自营仓/物流中转仓名称或编码`);
            }
          }
          if (!dMeta.bizTypes.includes(r.bizType)) rowErrs.push(`第 ${lineNo} 行：业务类型「${r.bizType || '空'}」无效，可选：${dMeta.bizTypes.join('、')}`);
          const skuObj = skuByCode[String(r.sku || '').trim()];
          if (!skuObj) rowErrs.push(`第 ${lineNo} 行：SKU「${r.sku || '空'}」不存在于产品主数据`);
          const resolvedTeam = wh && isFbaWarehouse(wh.name) ? '亚马逊团队' : String(r.team || '').trim();
          if (!teams.includes(resolvedTeam)) rowErrs.push(`第 ${lineNo} 行：团队「${resolvedTeam || '空'}」无效`);
          const qtyNum = Number(r.qty);
          if (!Number.isInteger(qtyNum) || qtyNum <= 0) rowErrs.push(`第 ${lineNo} 行：${dMeta.qtyLabel}必须为正整数`);
          if (r.bizType === dMeta.fallbackType && !String(r.orderRemark || '').trim()) {
            rowErrs.push(`第 ${lineNo} 行：业务类型为「${dMeta.fallbackType}」时，单据备注必填`);
          }
          if (String(r.partner || '').length > 20) rowErrs.push(`第 ${lineNo} 行：往来对象不能超过 20 字`);
          if (String(r.orderRemark || '').length > 100) rowErrs.push(`第 ${lineNo} 行：单据备注不能超过 100 字`);
          if (String(r.itemRemark || '').length > 100) rowErrs.push(`第 ${lineNo} 行：明细备注不能超过 100 字`);

          let statusText = '校验通过';
          if (rowErrs.length) {
            errors.push(...rowErrs);
            statusText = '校验失败';
          } else {
            const gKey = `${wh.name}@@${r.bizType}@@${r.partner || ''}@@${r.refNo || ''}`;
            if (!groupMap.has(gKey)) {
              groupMap.set(gKey, {
                warehouse: wh.name,
                bizType: r.bizType,
                partner: r.partner || '',
                refNo: r.refNo || '',
                remark: r.orderRemark || '',
                itemMap: new Map(),
                mergedCount: 0
              });
            }
            const grp = groupMap.get(gKey);
            if (!grp.remark && r.orderRemark) grp.remark = r.orderRemark;
            const iKey = `${skuObj.sku}@@${resolvedTeam}`;
            if (grp.itemMap.has(iKey)) {
              const exist = grp.itemMap.get(iKey);
              exist.qty += qtyNum;
              if (r.itemRemark) exist.remark = exist.remark ? `${exist.remark}；${r.itemRemark}` : r.itemRemark;
              grp.mergedCount += 1;
              statusText = `已与同组行合并（累计 ${exist.qty}）`;
            } else {
              const createdItem = makeItem(skuObj.sku, resolvedTeam, qtyNum, r.itemRemark || '');
              grp.itemMap.set(iKey, createdItem);
              if (dir === 'outbound' && qtyNum > skuObj.available) {
                statusText = `⚠️ 超可用量(${skuObj.available})，可生成草稿`;
              }
            }
          }

          rowErrors.push(rowErrs);
          previewRows.push([
            wh ? `${wh.name}（${wh.code}）` : r.warehouseRaw,
            r.bizType,
            r.sku,
            resolvedTeam || r.team,
            String(r.qty),
            r.partner || '—',
            r.refNo || '—',
            r.orderRemark || '—',
            r.itemRemark || '—',
            statusText
          ]);
        });

        parsedGroups = errors.length ? [] : [...groupMap.values()];

        return {
          columns: ['仓库', '业务类型', 'SKU', '团队', dMeta.qtyLabel, '往来对象', '关联单号', '单据备注', '明细备注', '校验结果'],
          rows: previewRows,
          rowErrors,
          total: previewRows.length,
          validCount: errors.length ? 0 : previewRows.length,
          errors
        };
      },
      onConfirm: (file, done) => {
        if (!parsedGroups.length) return;
        const createdNos = [];
        let mergedTotal = 0;
        parsedGroups.forEach(grp => {
          mergedTotal += grp.mergedCount;
          const no = nextNo(dir);
          const created = createOrder({
            no,
            direction: dir,
            status: '草稿',
            bizType: grp.bizType,
            warehouse: grp.warehouse,
            partner: grp.partner,
            refNo: grp.refNo,
            remark: grp.remark || `通过 ${file.name} 导入新建草稿`,
            creator: CURRENT_USER,
            createdAt: now(),
            items: [...grp.itemMap.values()]
          });
          orders.unshift(created);
          createdNos.push(no);
        });
        done();
        state.status = '草稿';
        render();
        setupMultis();
        toast(`导入成功：${mergedTotal ? `自动合并 ${mergedTotal} 条重复明细，` : ''}拆单生成 ${createdNos.length} 张草稿（${createdNos.join('、')}）`);
      }
    });
    api = flow.mount($('[data-flow-body]', mask), flowFooter, { onClose: close });
  }

  function validateEditor(mask, dir, warehouse, asDraft) {
    const dMeta = meta(dir);
    const bizType = $('#editBizType', mask).value;
    const remark = $('#editRemark', mask).value.trim();
    if (!warehouse) { toast('请选择仓库'); return null; }
    if (!bizType) { toast('请选择业务类型'); return null; }
    if (!state.editorItems.length) { toast('请至少添加一条 SKU 明细'); return null; }
    if (!asDraft && bizType === dMeta.fallbackType && !remark) {
      toast(`业务类型为「${dMeta.fallbackType}」时，请填写单据备注说明原因`);
      return null;
    }
    const seen = new Set();
    for (const item of state.editorItems) {
      if (!item.team) { toast(`${item.sku} 请选择归属团队`); return null; }
      const dupKey = `${item.sku}@@${item.team}`;
      if (seen.has(dupKey)) { toast(`${item.sku} + ${item.team} 存在重复行，请合并数量`); return null; }
      seen.add(dupKey);
      if (!Number.isInteger(Number(item.qty)) || Number(item.qty) <= 0) {
        toast(`${item.sku} 的${dMeta.qtyLabel}必须为正整数`);
        return null;
      }
      if (!asDraft && dir === 'outbound' && Number(item.qty) > Number(item.available)) {
        toast(`${item.sku} 出库数量（${item.qty}）超过实时可用量（${item.available}）`);
        return null;
      }
    }
    return {
      warehouse,
      bizType,
      partner: $('#editPartner', mask).value.trim(),
      refNo: $('#editRefNo', mask).value.trim(),
      remark,
      items: state.editorItems.map(i => ({ ...i, qty: Number(i.qty) }))
    };
  }

  function openEditor(row) {
    const dir = row ? row.direction : state.direction;
    const dMeta = meta(dir);
    state.editing = row ? row.id : null;
    state.editorItems = (row ? row.items : []).map(item => ({ ...item }));
    const mask = modal(editorTemplate(row));

    let currentWarehouse = row ? row.warehouse : '';
    const whCascader = createWarehouseCascader($('#editorWarehouseMount', mask), {
      multiple: false,
      value: currentWarehouse,
      placeholder: '请选择仓库',
      onChange: next => {
        currentWarehouse = next;
        $('#whNoticeSlot', mask).innerHTML = warehouseNoticeHtml(currentWarehouse, dir);
        renderEditorItems(mask, dir, currentWarehouse);
      }
    });

    const syncRemarkRequired = () => {
      $('#remarkFieldWrap', mask).classList.toggle('required', $('#editBizType', mask).value === dMeta.fallbackType);
    };
    syncRemarkRequired();
    renderEditorItems(mask, dir, currentWarehouse);

    $('#editBizType', mask).onchange = syncRemarkRequired;
    $('#addSkuBtn', mask).onclick = () => openSkuPicker(mask, dir, whCascader.getValue());
    $$('[data-batch]', mask).forEach(btn => btn.onclick = event => { event.stopPropagation(); openBatchEdit(mask, btn.dataset.batch, btn, dir, whCascader.getValue()); });

    const commit = asDraft => {
      const data = validateEditor(mask, dir, whCascader.getValue(), asDraft);
      if (!data) return;
      const targetStatus = asDraft ? '草稿' : '已完成';
      if (!asDraft) {
        data.items.forEach(i => {
          if (dir === 'outbound') i.available = Math.max(0, i.available - i.qty);
          else i.available += i.qty;
        });
      }
      if (row) {
        const changes = [];
        if (row.warehouse !== data.warehouse) changes.push(`仓库：${row.warehouse} → ${data.warehouse}`);
        if (row.bizType !== data.bizType) changes.push(`业务类型：${row.bizType} → ${data.bizType}`);
        if (row.remark !== data.remark) changes.push(`单据备注：${row.remark || '未填写'} → ${data.remark || '未填写'}`);
        Object.assign(row, data, { status: targetStatus, completedAt: asDraft ? '' : now() });
        row.logs.unshift({
          type: '编辑',
          content: asDraft
            ? (changes.length ? changes.join('；') : '保存草稿修改')
            : `${dMeta.confirmAction}并完成库存过账${changes.length ? `（${changes.join('；')}）` : ''}`,
          operator: CURRENT_USER,
          time: now()
        });
      } else {
        const created = createOrder({
          no: nextNo(dir),
          direction: dir,
          status: targetStatus,
          ...data,
          creator: CURRENT_USER,
          createdAt: now(),
          completedAt: asDraft ? '' : now()
        });
        if (!asDraft) {
          created.logs.unshift({ type: '编辑', content: `${dMeta.confirmAction}并完成${data.bizType}库存过账`, operator: CURRENT_USER, time: now() });
        }
        orders.unshift(created);
      }
      mask.remove();
      closeBatchPopovers();
      closeCascaderFloat();
      hideHelpTip();
      state.status = '全部';
      render();
      setupMultis();
      toast(asDraft ? `${dMeta.orderTitle}已保存为草稿` : `${dMeta.confirmAction}成功，库存与流水已自动过账`);
    };

    $('#saveDraftBtn', mask).onclick = () => commit(true);
    $('#confirmEditorBtn', mask).onclick = () => {
      const data = validateEditor(mask, dir, whCascader.getValue(), false);
      if (!data) return;
      const skuCount = new Set(data.items.map(i => i.sku)).size;
      const totalQty = data.items.reduce((s, i) => s + Number(i.qty || 0), 0);
      const confirmText = dir === 'outbound'
        ? `确定对当前单据执行出库吗？（仓库：${data.warehouse}，共 ${skuCount} 个 SKU，出库总数 ${totalQty} 件）确认后将立即扣减对应可用库存并生成库存流水，操作不可撤回。`
        : `确定对当前单据执行入库吗？（仓库：${data.warehouse}，共 ${skuCount} 个 SKU，入库总数 ${totalQty} 件）确认后将立即增加对应可用库存并生成库存流水，操作不可撤回。`;
      window.UIKit.openConfirmDialog({
        title: dMeta.confirmAction,
        message: confirmText,
        type: 'primary',
        confirmText: dMeta.confirmAction,
        onConfirm: () => commit(false)
      });
    };
  }

  function confirmPostRows(rows) {
    const eligible = rows.filter(r => r.status === '草稿');
    if (!eligible.length) { toast('请选择草稿状态的单据'); return; }
    const dir = eligible[0].direction;
    const dMeta = meta(dir);
    const totalQty = eligible.reduce((s, r) => s + qtySum(r), 0);
    const text = dir === 'outbound'
      ? `确定对已选择的 ${eligible.length} 张草稿单（合计 ${totalQty} 件）执行出库吗？确认后将立即扣减对应可用库存并转为已完成，操作不可撤回；库存不足的单据将保持草稿。`
      : `确定对已选择的 ${eligible.length} 张草稿单（合计 ${totalQty} 件）执行入库吗？确认后将立即增加对应可用库存并转为已完成，操作不可撤回。`;
    window.UIKit.openConfirmDialog({
      title: `批量${dMeta.confirmAction}`,
      message: text,
      type: 'success',
      confirmText: dMeta.confirmAction,
      onConfirm: () => {
      const passed = [];
      const failed = [];
      eligible.forEach(row => {
        if (row.bizType === meta(row.direction).fallbackType && !String(row.remark || '').trim()) {
          failed.push(`${row.no}（兜底类型需填备注）`);
          return;
        }
        if (row.direction === 'outbound') {
          const lack = row.items.find(i => i.qty > i.available);
          if (lack) {
            failed.push(`${row.no}（${lack.sku} 实时可用 ${lack.available} < 出库 ${lack.qty}）`);
            return;
          }
          row.items.forEach(i => { i.available = Math.max(0, i.available - i.qty); });
        } else {
          row.items.forEach(i => { i.available += i.qty; });
        }
        row.status = '已完成';
        row.completedAt = now();
        row.logs.unshift({
          type: '编辑',
          content: `${dMeta.confirmAction}并自动完成${row.bizType}库存过账`,
          operator: CURRENT_USER,
          time: now()
        });
        passed.push(row.no);
      });
      state.selected.clear();
      render();
      if (failed.length && !passed.length) {
        toast(`${dMeta.confirmAction}失败，实时可用库存不足或校验未通过：${failed[0]}`);
      } else if (failed.length) {
        toast(`成功过账 ${passed.length} 张；${failed.length} 张保持草稿：${failed[0]}`);
      } else {
        toast(`已${dMeta.confirmAction} ${passed.length} 张，库存与流水已自动过账`);
      }
      }
    });
  }

  function openDetail(row) {
    const dMeta = meta(row.direction);
    const wh = warehouseItemByName[row.warehouse];
    const sign = row.direction === 'inbound' ? '+' : '-';
    const numClass = row.direction === 'inbound' ? 'in-num' : 'out-num';
    const fields = [
      ['单据号', row.no],
      ['单据状态', row.status],
      ['业务类型', row.bizType],
      ['仓库', `${row.warehouse}${wh ? `（${wh.type}）` : ''}`],
      ['往来对象', row.partner || '—'],
      ['关联单号', row.refNo || '—'],
      ['创建信息', `${row.creator} / ${row.createdAt}`],
      ['完成/过账时间', row.completedAt || '—'],
      ['单据备注', row.remark || '—']
    ];
    modal(`<section class="dialog detail-dialog" role="dialog" aria-modal="true" aria-label="${dMeta.orderTitle}详情"><header class="dialog-header"><div><h2>${dMeta.orderTitle}详情</h2><p>${row.no}${copyBtn(row.no, `${dMeta.orderTitle}号`)}</p></div><button class="dialog-close" type="button" data-close>×</button></header><div class="dialog-body editor-body"><div class="detail-grid">${fields.map(([label, value], i) => `<div class="detail-field ${i === 8 ? 'wide' : ''}"><label>${label}</label><span>${escapeHtml(value)}</span></div>`).join('')}</div><div class="detail-items"><table class="order-detail-table"><thead><tr><th>SKU</th><th>领星 SKU</th><th>品名</th><th>团队</th><th>${dMeta.qtyLabel}</th><th>移动加权价${helpIcon(HELP_TIPS.cost)}</th><th>${dMeta.amountLabel}${helpIcon(HELP_TIPS.amount)}</th><th>明细备注</th></tr></thead><tbody>${row.items.map(item => `<tr><td>${escapeHtml(item.sku)}${copyBtn(item.sku, 'SKU')}</td><td>${escapeHtml(item.lingxingSku || '—')}${copyBtn(item.lingxingSku, '领星 SKU')}</td><td style="text-align:left">${productThumbCell(item.name)}</td><td>${escapeHtml(item.team)}</td><td class="${numClass}">${sign}${item.qty}</td><td>${formatCost(item.cost)}</td><td>${item.cost == null ? '—' : `¥${num(item.qty * item.cost)}`}</td><td>${escapeHtml(item.remark || '—')}</td></tr>`).join('')}</tbody></table></div></div><footer class="dialog-footer"><button class="btn" type="button" data-close>关闭</button></footer></section>`);
  }

  function openLog(row) {
    const dMeta = meta(row.direction);
    modal(`<div class="transfer-log-dialog"><header class="transfer-log-header"><div><h2>操作日志</h2><span>${dMeta.orderTitle}：${row.no}</span></div><button class="transfer-log-close" type="button" data-close>×</button></header><div class="transfer-log-body"><div class="transfer-log-table-card"><table class="transfer-log-table"><thead><tr><th>操作类型</th><th>日志内容</th><th>操作人</th><th>操作时间</th></tr></thead><tbody>${row.logs.map(log => `<tr><td>${escapeHtml(log.type)}</td><td class="transfer-log-content">${escapeHtml(log.content)}</td><td>${escapeHtml(log.operator)}</td><td>${escapeHtml(log.time)}</td></tr>`).join('')}</tbody></table></div></div><footer class="transfer-log-footer"><span>共 ${row.logs.length} 条</span><div><button class="transfer-log-page" type="button" disabled>‹</button><button class="transfer-log-page active" type="button">1</button><button class="transfer-log-page" type="button" disabled>›</button></div></footer></div>`, 'transfer-log-modal');
  }

  function voidRows(rows) {
    const eligible = rows.filter(r => r.status === '草稿');
    if (!eligible.length) { toast('仅草稿状态的单据允许作废'); return; }
    window.UIKit.openVoidConfirmDialog({
      docType: meta().orderTitle,
      count: eligible.length,
      docNo: eligible.length === 1 ? eligible[0].no : '',
      subMessage: '作废后不可恢复，未产生库存变动。',
      onConfirm: () => {
        eligible.forEach(row => {
          row.status = '已作废';
          row.logs.unshift({ type: '编辑', content: `作废${meta(row.direction).orderTitle}，未产生库存变动`, operator: CURRENT_USER, time: now() });
        });
        state.selected.clear();
        render();
        toast(`已作废 ${eligible.length} 张${meta().orderTitle}`);
      }
    });
  }

  function handleAction(action, row) {
    if (action === 'edit') openEditor(row);
    if (action === 'void') voidRows([row]);
    if (action === 'log') openLog(row);
  }

  function switchDirection(dir) {
    if (state.direction === dir) return;
    state.direction = dir;
    state.status = '全部';
    state.page = 1;
    state.selected.clear();
    state.expanded.clear();
    state.bizTypes = [];
    setupMultis();
    render();
  }

  function layoutQuery() {
    const card = $('#queryCard');
    const items = $$('.query-item:not(.query-action-item)', $('#queryGrid'));
    items.forEach(item => item.classList.remove('query-overflow-item'));
    const tops = [];
    items.forEach(item => {
      const top = Math.round(item.getBoundingClientRect().top);
      if (!tops.some(v => Math.abs(v - top) < 3)) tops.push(top);
      if (tops.length > 2) item.classList.add('query-overflow-item');
    });
    const overflow = items.some(item => item.classList.contains('query-overflow-item'));
    $('#queryExpand').hidden = !overflow;
    if (!overflow) { state.queryExpanded = false; card.classList.add('query-collapsed'); }
  }

  function init() {
    setupMultis();
    render();
    $$('.direction-tab').forEach(btn => { btn.onclick = () => switchDirection(btn.dataset.direction); });
    $('#newBtn').onclick = () => openEditor();
    $('#importBtn').onclick = () => openImportDialogFor(state.direction, null);
    $('#confirmPostBtn').onclick = () => confirmPostRows(orders.filter(r => state.selected.has(r.id)));
    $('#voidBtn').onclick = () => voidRows(orders.filter(r => state.selected.has(r.id)));
    $('#exportBtn').onclick = () => {
      const dMeta = meta();
      const selectedRows = orders.filter(r => r.direction === state.direction && state.selected.has(r.id));
      const targetRows = selectedRows.length ? selectedRows : filtered();
      if (!targetRows.length) { toast('暂无可导出数据'); return; }
      const exportHeaders = [
        `${dMeta.orderTitle}号`, '单据状态', '业务类型', '仓库名称', '仓库编码', '仓库类型',
        '往来对象', '关联单号', '单据备注', 'SKU', '领星 SKU', '品名', '团队',
        dMeta.qtyLabel, '移动加权价', dMeta.amountLabel, '明细备注', '创建人', '创建时间', '完成时间'
      ];
      const exportRows = targetRows.flatMap(row => {
        const wh = warehouseItemByName[row.warehouse];
        return row.items.map(item => [
          row.no,
          row.status,
          row.bizType,
          row.warehouse,
          wh ? wh.code : '',
          wh ? wh.type : '',
          row.partner || '',
          row.refNo || '',
          row.remark || '',
          item.sku,
          item.lingxingSku || '',
          item.name,
          item.team,
          Number(item.qty || 0),
          item.cost == null ? '' : num(item.cost),
          item.cost == null ? '' : num(Number(item.qty || 0) * Number(item.cost)),
          item.remark || '',
          row.creator,
          row.createdAt,
          row.completedAt || ''
        ]);
      });
      if (window.GlobalExportWorkbench && typeof window.GlobalExportWorkbench.createTask === 'function') {
        window.GlobalExportWorkbench.createTask({
          taskType: `${dMeta.orderTitle}导出`,
          templateName: `${dMeta.orderTitle}导出`,
          sourcePage: '其它出入库',
          fileType: 'xlsx',
          exportHeaders,
          exportRows
        });
      } else {
        toast(`已创建 ${targetRows.length} 张${dMeta.orderTitle}（${exportRows.length} 条明细）的 .xlsx 导出任务`);
      }
    };

    $('#searchBtn').onclick = () => {
      if (($('#startDate').value && !$('#endDate').value) || (!$('#startDate').value && $('#endDate').value)) {
        toast('开始和结束日期必须同时填写');
        return;
      }
      if ($('#startDate').value && $('#endDate').value && $('#startDate').value > $('#endDate').value) {
        toast('开始日期不能晚于结束日期');
        return;
      }
      state.page = 1;
      render();
    };
    $('#resetBtn').onclick = () => {
      $$('#queryGrid input').forEach(input => { if (input.type !== 'checkbox') input.value = ''; });
      $('#docNoType').value = 'no';
      $('#docNoType').dispatchEvent(new Event('change', { bubbles: true }));
      syncDocNoLabel();
      $('#skuType').value = 'sku';
      $('#skuType').dispatchEvent(new Event('change', { bubbles: true }));
      $('#skuText').placeholder = '请输入SKU，支持输入多个，用逗号、空格或换行隔开';
      $('#remarkType').value = 'orderRemark';
      $('#remarkType').dispatchEvent(new Event('change', { bubbles: true }));
      $('#remarkText').placeholder = '请输入单据备注';
      $('#timeType').value = 'createdAt';
      state.bizTypes = [];
      state.warehouses = [];
      state.teams = [];
      state.creators = [];
      state.page = 1;
      setupMultis();
      render();
      toast('查询条件已重置');
    };
    $('#queryExpand').onclick = () => {
      state.queryExpanded = !state.queryExpanded;
      $('#queryCard').classList.toggle('query-collapsed', !state.queryExpanded);
      $('.query-expand-text').textContent = state.queryExpanded ? '收起' : '展开';
    };
    $('#pageSize').onchange = e => { state.pageSize = Number(e.target.value); state.page = 1; render(); };
    $('#prevPage').onclick = () => { if (state.page > 1) { state.page--; render(); } };
    $('#nextPage').onclick = () => { const pages = Math.max(1, Math.ceil(filtered().length / state.pageSize)); if (state.page < pages) { state.page++; render(); } };
    $('#docNoType').onchange = syncDocNoLabel;
    $('#skuType').onchange = e => { $('#skuText').placeholder = `请输入${e.target.options[e.target.selectedIndex].text}，支持输入多个，用逗号、空格或换行隔开`; };
    $('#remarkType').onchange = e => { $('#remarkText').placeholder = `请输入${e.target.options[e.target.selectedIndex].text}`; };
    document.addEventListener('click', () => { closeStripMenu(); closeRemarkPopover(); closeCascaderFloat(); $$('.multi .dropdown.show').forEach(n => n.classList.remove('show')); });
    window.addEventListener('resize', () => { layoutQuery(); closeCascaderFloat(); hideHelpTip(); });
    requestAnimationFrame(() => requestAnimationFrame(layoutQuery));
  }

  init();
})();
