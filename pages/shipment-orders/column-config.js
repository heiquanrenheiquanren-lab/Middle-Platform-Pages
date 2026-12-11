/* 发货单列配置：复用采购单列配置抽屉结构与交互，只维护列的显示状态与顺序。 */
window.ShipmentOrderColumnConfig = (function () {
  const defs = {
    parent: [
      { key: 'docNo', label: '单号', group: '基础信息', locked: true, minWidth: 280, fixed: 'left' },
      { key: 'warehouseChannel', label: '仓库＆渠道', group: '履约信息', minWidth: 230 },
      { key: 'qtySummary', label: '数量汇总', group: '数量信息', minWidth: 180 },
      { key: 'diffQty', label: '差异数量', group: '数量信息', minWidth: 180 },
      { key: 'shipTime', label: '发货时间', group: '履约信息', minWidth: 220 },
      { key: 'inboundInfo', label: '入库信息', group: '履约信息', minWidth: 220 },
      { key: 'createRemark', label: '创建&备注', group: '其他信息', minWidth: 220 },
      { key: 'firstLegFee', label: '头程费用', group: '费用信息', minWidth: 220 },
      { key: 'action', label: '操作', group: '其他信息', locked: true, minWidth: 110, fixed: 'right' }
    ],
    child: [
      { key: 'sku', label: 'SKU', group: '基础信息', locked: true, minWidth: 145, fixed: 'left' },
      { key: 'name', label: '品名', group: '基础信息', minWidth: 220 },
      { key: 'plan', label: '发货计划', group: '基础信息', minWidth: 155 },
      { key: 'lingxingSku', label: '领星 SKU', group: '编码信息', minWidth: 125 },
      { key: 'overseasSku', label: '海外仓 SKU', group: '编码信息', minWidth: 145 },
      { key: 'fnsku', label: 'FNSKU', group: '编码信息', minWidth: 120 },
      { key: 'planQty', label: '计划发货量', group: '数量信息', minWidth: 105 },
      { key: 'ship', label: '发货量', group: '数量信息', minWidth: 90 },
      { key: 'shipped', label: '实际发货量', group: '数量信息', minWidth: 100 },
      { key: 'receive', label: '收货量', group: '数量信息', minWidth: 90 },
      { key: 'platform', label: '平台', group: '销售属性', minWidth: 115 },
      { key: 'store', label: '店铺', group: '销售属性', minWidth: 150 },
      { key: 'team', label: '团队', group: '销售属性', minWidth: 105 },
      { key: 'remark', label: '备注', group: '其他信息', minWidth: 140 }
    ]
  };
  const defaults = {
    parent: defs.parent.map(item => item.key),
    child: defs.child.map(item => item.key)
  };
  const storageKey = 'shipment-order-column-config-v1';
  const schemaVersion = 1;

  const normalize = (tab, keys) => {
    const available = defs[tab].map(item => item.key);
    let valid = Array.isArray(keys)
      ? keys.filter((key, index) => available.includes(key) && keys.indexOf(key) === index)
      : [...available];
    defs[tab].forEach(item => {
      if (item.locked && !valid.includes(item.key)) valid.push(item.key);
    });
    if (tab === 'parent') {
      valid = ['docNo', ...valid.filter(key => key !== 'docNo' && key !== 'action'), 'action'];
    }
    if (tab === 'child') {
      valid = ['sku', ...valid.filter(key => key !== 'sku')];
    }
    return valid;
  };

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  } catch {}

  const applied = {
    parent: normalize('parent', saved.parent),
    child: normalize('child', saved.child)
  };
  const draft = { parent: [], child: [] };
  let activeTab = 'parent';
  let searchKeyword = '';
  let dialog = null;
  let draggedKey = '';
  let changeHandler = () => {};

  const columnDef = (tab, key) => defs[tab].find(item => item.key === key);
  const columnsOf = tab => applied[tab].map(key => columnDef(tab, key)).filter(Boolean);
  const draftDefs = () => draft[activeTab].map(key => columnDef(activeTab, key)).filter(Boolean);
  const filteredColumns = () => {
    const query = searchKeyword.trim().toLowerCase();
    return defs[activeTab].filter(item => item.label.toLowerCase().includes(query));
  };

  const render = () => {
    if (!dialog) return;
    dialog.querySelectorAll('[data-column-tab]').forEach(button => {
      button.classList.toggle('active', button.dataset.columnTab === activeTab);
    });
    dialog.querySelector('[data-column-search]').value = searchKeyword;
    const columns = filteredColumns();
    dialog.querySelector('[data-column-groups]').innerHTML = columns.length
      ? `<div class="purchase-column-checks purchase-column-flat">${columns.map(item => `<label class="${item.locked ? 'locked' : ''}"><input type="checkbox" data-column-key="${item.key}" ${draft[activeTab].includes(item.key) ? 'checked' : ''} ${item.locked ? 'disabled' : ''}><span>${item.label}</span></label>`).join('')}</div>`
      : '<div class="purchase-column-none">没有匹配的字段</div>';
    const selected = draftDefs();
    dialog.querySelector('[data-column-count]').textContent = `(${selected.length})`;
    dialog.querySelector('[data-column-selected]').innerHTML = selected.map((item, index) => `<div class="purchase-column-selected-item ${item.locked ? 'locked' : ''}" draggable="${item.locked ? 'false' : 'true'}" data-column-item="${item.key}"><span class="purchase-column-grip">${item.locked ? '·' : '⋮⋮'}</span><span class="purchase-column-order">${index + 1}</span><span>${item.label}</span></div>`).join('');
  };

  const open = () => {
    draft.parent = [...applied.parent];
    draft.child = [...applied.child];
    activeTab = 'parent';
    searchKeyword = '';
    if (!dialog) create();
    render();
    dialog.hidden = false;
  };
  const close = () => {
    if (dialog) dialog.hidden = true;
  };

  const toggleColumn = (key, checked) => {
    const item = columnDef(activeTab, key);
    if (!item || item.locked) return;
    const list = draft[activeTab];
    if (checked && !list.includes(key)) {
      if (activeTab === 'parent') {
        const actionIndex = list.indexOf('action');
        if (actionIndex >= 0) list.splice(actionIndex, 0, key);
        else list.push(key);
      } else {
        list.push(key);
      }
    }
    if (!checked) draft[activeTab] = list.filter(value => value !== key);
    render();
  };

  const restoreDefaults = () => {
    draft.parent = [...defaults.parent];
    draft.child = [...defaults.child];
    render();
  };

  const apply = () => {
    applied.parent = normalize('parent', draft.parent);
    applied.child = normalize('child', draft.child);
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        parent: applied.parent,
        child: applied.child,
        schema: schemaVersion
      }));
    } catch {}
    close();
    changeHandler({
      parent: columnsOf('parent'),
      child: columnsOf('child')
    });
  };

  const create = () => {
    dialog = document.createElement('div');
    dialog.className = 'purchase-column-mask';
    dialog.hidden = true;
    dialog.innerHTML = `<aside class="purchase-column-drawer" role="dialog" aria-label="列配置"><div class="purchase-column-config"><header class="purchase-column-header"><div class="purchase-column-title">列配置</div><div class="purchase-column-tabs"><button type="button" data-column-tab="parent">一级列表</button><button type="button" data-column-tab="child">二级列表</button></div></header><div class="purchase-column-content"><div class="purchase-column-options"><input class="purchase-column-search" data-column-search placeholder="搜索字段" aria-label="搜索字段"><div data-column-groups></div></div><div class="purchase-column-selected"><div class="purchase-column-selected-title">已选 <span data-column-count>(0)</span></div><p>拖动可调整非固定列顺序</p><div class="purchase-column-selected-list" data-column-selected></div></div></div><footer class="purchase-column-footer"><button class="btn" type="button" data-column-action="restore">恢复默认</button><div><button class="btn" type="button" data-column-action="cancel">取消</button><button class="btn primary" type="button" data-column-action="apply">保存并应用</button></div></footer></div></aside>`;
    document.body.appendChild(dialog);
    dialog.addEventListener('click', event => {
      if (event.target === dialog) close();
      const tabButton = event.target.closest('[data-column-tab]');
      if (tabButton) {
        activeTab = tabButton.dataset.columnTab;
        searchKeyword = '';
        render();
        return;
      }
      const actionButton = event.target.closest('[data-column-action]');
      if (actionButton) {
        const action = actionButton.dataset.columnAction;
        if (action === 'restore') restoreDefaults();
        else if (action === 'cancel') close();
        else if (action === 'apply') apply();
      }
    });
    dialog.addEventListener('change', event => {
      const input = event.target.closest('[data-column-key]');
      if (input) toggleColumn(input.dataset.columnKey, input.checked);
    });
    dialog.querySelector('[data-column-search]').addEventListener('input', event => {
      searchKeyword = event.target.value;
      render();
    });
    const list = dialog.querySelector('[data-column-selected]');
    list.addEventListener('dragstart', event => {
      const item = event.target.closest('[data-column-item]');
      if (!item || item.classList.contains('locked')) {
        event.preventDefault();
        return;
      }
      draggedKey = item.dataset.columnItem;
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', draggedKey);
    });
    list.addEventListener('dragover', event => event.preventDefault());
    list.addEventListener('drop', event => {
      event.preventDefault();
      const target = event.target.closest('[data-column-item]');
      const source = draggedKey || event.dataTransfer.getData('text/plain');
      draggedKey = '';
      if (!target || !source || source === target.dataset.columnItem) return;
      if (columnDef(activeTab, target.dataset.columnItem)?.locked) return;
      const order = draft[activeTab];
      if (!order.includes(source) || !order.includes(target.dataset.columnItem)) return;
      const next = order.filter(key => key !== source);
      next.splice(next.indexOf(target.dataset.columnItem), 0, source);
      draft[activeTab] = next;
      render();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !dialog.hidden) close();
    });
  };

  return {
    open,
    close,
    columns: columnsOf,
    onChange: handler => { changeHandler = handler; }
  };
})();
