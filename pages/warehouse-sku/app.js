(function () {
  'use strict';

  var rows = [
    { id: 1, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 多伦多仓', sku: 'MIG1309Lif TIG10-25', status: '已配对', pairedAt: '2026-07-16 16:36:03', length: '0.01', width: '0.01', height: '0.01', weight: '0.01', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: 'B10US000015 MIG130(美规)+TIG枪（Lift TIG）' },
    { id: 2, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 德国仓', sku: '10100200306ST', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 3, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: '10300200906', status: '已配对', pairedAt: '2026-07-16 16:36:03', length: '39', width: '16', height: '33', weight: '7.22', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '130US160012 ARC200L 焊机+LIFT TIG枪套装' },
    { id: 4, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: '10400100510ST16', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 5, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: '10400100610ST16', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 6, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: '10400102710ST16', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 7, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: '71Pcs TIGLincoln100L...', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 8, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: 'AR-MIG200ST16', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 9, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: 'BA07010003', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 10, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: 'BA07010004', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 11, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: 'BA07010005', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' },
    { id: 12, group: '自建仓 / 供应商仓', provider: '跨跃猫', related: '跨跃猫美国一件代发仓 美国仓', sku: 'BA07010006', status: '未配对', pairedAt: '', length: '0', width: '0', height: '0', weight: '0', creator: 'Admin', createdAt: '2026-07-16 16:36:03', updatedAt: '2026-07-16 16:36:03', relatedSku: '—' }
  ];
  var suppliers = ['山东八福焊割工具有限公司', '摩锐斯工业科技（上海）有限公司', '宁波市宁海县莹弘电器厂', '深圳市光为焊接技术有限公司', '任丘市昊宇焊割设备有限公司', '深圳市镭屏科技有限公司', '一拓钰包装制品（定州）有限公司', '佛山市明彩包装有限公司', '永康市精进科技有限公司', '无极县尚瑞防护用品有限公司', '台州市安安焊接设备有限公司', '河北申澳焊材有限公司', '东莞焊王焊接技术有限公司', '深圳市宏名轩电子科技有限公司', '震坤行工业超市（上海）有限公司', '临沂市美罗迪劳保用品有限公司', '上海瀚斯拓实业有限公司', '温州讯达电子科技有限公司', '佛山市三矛焊接实业有限公司', '台州瑞凌光电科技有限公司', '东莞焊王技术有限公司'];
  var filteredRows = rows.slice();
  var treeGroupOpen = true;
  var nextId = 13;
  var editingRow = null;
  var warehouseCountries = [
    '中国（CN）', '美国（US）', '日本（JP）', '韩国（KR）', '英国（GB）',
    '德国（DE）', '法国（FR）', '加拿大（CA）', '澳大利亚（AU）', '新加坡（SG）',
    '印度（IN）', '俄罗斯（RU）', '意大利（IT）', '西班牙（ES）', '荷兰（NL）',
    '瑞士（CH）', '瑞典（SE）', '巴西（BR）', '墨西哥（MX）', '泰国（TH）',
    '马来西亚（MY）', '印度尼西亚（ID）', '越南（VN）', '菲律宾（PH）', '新西兰（NZ）',
    '阿联酋（AE）', '沙特阿拉伯（SA）', '土耳其（TR）', '南非（ZA）', '埃及（EG）',
    '阿根廷（AR）', '比利时（BE）', '奥地利（AT）', '丹麦（DK）', '挪威（NO）',
    '芬兰（FI）', '波兰（PL）', '葡萄牙（PT）', '爱尔兰（IE）', '以色列（IL）'
  ];
  var warehouseRows = [
    { id: 1, name: '盘古H097-波兰A2仓', shortName: '波兰A2仓', code: 'PHG097-PLA2', country: '波兰（PL）', type: '海外仓', platform: '—', pushToEc: '是', status: '启用', address: '波兰 Lubuskie Międzyrzecki Przytoczna Nowa Niedrzwica 58', owner: 'Jeremy-H097', phone: '579320685', website: '—', relation: '跨跃猫', logs: [{ type: '新增', content: '创建仓库，仓库类型为海外仓', operator: 'Admin', time: '2026-07-16 16:36:03' }] },
    { id: 2, name: '4PX-法国巴黎2仓', shortName: '法国巴黎2仓', code: '4PX-FR', country: '法国（FR）', type: '海外仓', platform: '—', pushToEc: '是', status: '启用', address: '法国 Île-de-France Seine-et-Marne Moussy-le-Neuf', owner: 'FB4-11955060', phone: '06 52 61 32 21', website: '—', relation: '4PX', logs: [] },
    { id: 3, name: 'AE平台仓波兰1仓', shortName: 'AE波兰1仓', code: 'SMT-AEPL-GFC', country: '波兰（PL）', type: '平台仓', platform: 'AliExpress', stores: ['SMT001', 'SMT004'], pushToEc: '是', status: '启用', address: '波兰 Lubuskie Międzyrzecki Przytoczna Nowa', owner: 'Polanin Grzegorz', phone: '48510841730', website: '—', relation: 'AliExpress', logs: [] },
    { id: 4, name: 'AE平台仓法国1仓', shortName: 'AE法国1仓', code: 'SMT-AEFR-GFC', country: '法国（FR）', type: '平台仓', platform: 'AliExpress', stores: ['SMT006'], pushToEc: '是', status: '启用', address: '法国 Île-de-France Seine-et-Marne Moussy-le-Neuf', owner: 'shao yan', phone: '0033698543679', website: '—', relation: 'AliExpress', logs: [] },
    { id: 5, name: 'Temu09-全托管平台仓', shortName: 'Temu09仓', code: 'Temu09', country: '中国（CN）', type: '平台仓', platform: 'Temu', stores: ['Temu-US01'], pushToEc: '是', status: '启用', address: '中国 Temu09国内平台仓', owner: '苏坚宇', phone: '—', website: '—', relation: 'Temu', logs: [] },
    { id: 6, name: '耗材仓-东莞2号', shortName: '东莞2号耗材仓', code: 'DG-HC02', country: '中国（CN）', type: '自营仓', platform: '—', status: '启用', address: '中国广东省东莞市清溪镇', owner: '—', phone: '—', website: '—', relation: '', logs: [] },
    { id: 7, name: '供应商仓-深圳焊材仓', shortName: '深圳焊材仓', code: 'SUP-SZ01', country: '中国（CN）', type: '供应商仓', platform: '—', status: '停用', address: '中国广东省深圳市宝安区', owner: '供应商仓管理员', phone: '—', website: '—', relation: '深圳市康仕达科技有限公司', logs: [{ type: '编辑', content: '仓库状态由启用调整为停用', operator: 'Admin', time: '2026-07-20 10:12:00' }] }
  ];
  var filteredWarehouseRows = warehouseRows.slice();
  var editingWarehouse = null;
  var warehouseNameSelections = [];
  var warehouseCascadeState = { platforms: [], stores: [] };
  var warehouseEditStoreSelections = [];
  var warehouseFilterValues = { type: '', status: '', country: '' };
  var warehouseRelationOptions = {
    '自营仓': [],
    '供应商仓': ['深圳市康仕达科技有限公司', '梧州市友盟焊接防护用品有限公司', '江苏奥信光电科技有限公司'],
    '物流中转仓': ['顺丰头程服务商', '跨跃猫头程服务商', '易仓物流中转服务商'],
    '海外仓': ['跨跃猫', '4PX', '易仓海外仓'],
    '平台仓': ['AliExpress', 'Amazon', 'Shopee', 'Temu']
  };
  var warehouseStoreOptions = {
    AliExpress: ['SMT001', 'SMT004', 'SMT006', 'SMT037'],
    Amazon: ['AMZ-US01', 'AMZ-DE02', 'AMZ-JP03'],
    Shopee: ['Shopee-PL01', 'Shopee-FR02', 'Shopee-CN03'],
    Temu: ['Temu-US01', 'Temu-EU02', 'Temu-CN03']
  };
  var warehouseStationOptions = {
    AliExpress: ['波兰站', '法国站', '西班牙站'],
    Amazon: ['美国站', '加拿大站', '英国站'],
    Shopee: ['波兰站', '法国站', '中国站'],
    Temu: ['美国站', '欧洲站', '中国站']
  };

  function escapeHtml(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]; }); }
  function nowText() { var date = new Date(); var pad = function (value) { return String(value).padStart(2, '0'); }; return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes()) + ':' + pad(date.getSeconds()); }
  function renderTree() {
    var tree = document.querySelector('#warehouseSkuTree');
    if (!tree) return;
    tree.innerHTML = '<div class="wsku-tree-node"><div class="wsku-tree-row selected" data-tree="group"><span class="wsku-tree-toggle">' + (treeGroupOpen ? '⌄' : '›') + '</span><input class="wsku-tree-checkbox" type="checkbox"><span class="wsku-tree-label">自建仓</span></div><div class="wsku-tree-children" ' + (treeGroupOpen ? '' : 'hidden') + '><div class="wsku-tree-row"><span class="wsku-tree-toggle">' + (treeGroupOpen ? '⌄' : '›') + '</span><input class="wsku-tree-checkbox" type="checkbox"><span class="wsku-tree-label">供应商仓</span></div><div class="wsku-tree-children">' + suppliers.map(function (supplier) { return '<div class="wsku-tree-child"><input class="wsku-tree-checkbox" type="checkbox"><span class="wsku-tree-label">' + escapeHtml(supplier) + '</span></div>'; }).join('') + '</div></div></div>';
  }
  function rowHtml(row) {
    var statusClass = row.status === '已配对' ? 'paired' : 'unpaired';
    var pairAction = row.status === '已配对' ? '<button class="wsku-action-link warning" data-action="unpair" data-id="' + row.id + '">取消配对</button>' : '<button class="wsku-action-link" data-action="pair" data-id="' + row.id + '">添加配对</button>';
    return '<tr><td>' + escapeHtml(row.provider) + '</td><td title="' + escapeHtml(row.related) + '">' + escapeHtml(row.related) + '</td><td>' + escapeHtml(row.sku) + '</td><td><span class="wsku-status ' + statusClass + '">' + row.status + '</span></td><td>' + escapeHtml(row.pairedAt || '') + '</td><td>' + escapeHtml(row.length) + '</td><td>' + escapeHtml(row.width) + '</td><td>' + escapeHtml(row.height) + '</td><td>' + escapeHtml(row.weight) + '</td><td>' + escapeHtml(row.creator) + '</td><td>' + escapeHtml(row.createdAt) + '</td><td>' + escapeHtml(row.updatedAt) + '</td><td title="' + escapeHtml(row.relatedSku) + '">' + escapeHtml(row.relatedSku) + '</td><td class="wsku-action-col">' + pairAction + '<button class="wsku-action-link" data-action="edit" data-id="' + row.id + '">编辑</button><button class="wsku-action-link danger" data-action="delete" data-id="' + row.id + '">删除</button></td></tr>';
  }
  function renderTable() {
    var tableBody = document.querySelector('#warehouseSkuTableBody');
    if (!tableBody) return;
    var empty = document.querySelector('#warehouseSkuEmpty');
    document.querySelector('#warehouseSkuResultCount').textContent = '共 ' + filteredRows.length + ' 条';
    empty.hidden = filteredRows.length > 0;
    tableBody.innerHTML = filteredRows.map(rowHtml).join('');
  }
  function applySearch() {
    var keyword = (document.querySelector('#warehouseSkuKeyword').value || '').trim().toLowerCase();
    var status = document.querySelector('#warehouseSkuStatus').value;
    filteredRows = rows.filter(function (row) { return (!keyword || [row.sku, row.related, row.relatedSku].join(' ').toLowerCase().indexOf(keyword) >= 0) && (!status || row.status === status); });
    renderTable();
  }
  function createModal() {
    var wrapper = document.createElement('div');
    wrapper.innerHTML = '<div id="warehouseSkuModal" class="wsku-modal-mask" hidden><section class="wsku-modal" role="dialog" aria-modal="true" aria-labelledby="warehouseSkuModalTitle"><header class="wsku-modal-header"><span id="warehouseSkuModalTitle">新增仓库SKU</span><button class="wsku-modal-close" type="button" data-wsku-close>×</button></header><div class="wsku-modal-body"><div class="wsku-form-grid"><div class="wsku-form-item"><label><em>*</em> 仓库分组</label><select id="wskuGroup"><option>自建仓 / 供应商仓</option></select></div><div class="wsku-form-item"><label><em>*</em> 仓库服务商</label><input id="wskuProvider" class="wsku-input" value="跨跃猫"></div><div class="wsku-form-item"><label><em>*</em> 关联仓库</label><input id="wskuRelated" class="wsku-input" placeholder="请输入关联仓库"></div><div class="wsku-form-item"><label><em>*</em> 仓库SKU</label><input id="wskuSku" class="wsku-input" placeholder="请输入仓库SKU"></div><div class="wsku-form-item"><label>包装规格（长cm）</label><input id="wskuLength" class="wsku-input" value="0"></div><div class="wsku-form-item"><label>包装规格（宽cm）</label><input id="wskuWidth" class="wsku-input" value="0"></div><div class="wsku-form-item"><label>包装规格（高cm）</label><input id="wskuHeight" class="wsku-input" value="0"></div><div class="wsku-form-item"><label>包装规格（重kg）</label><input id="wskuWeight" class="wsku-input" value="0"></div></div><div id="wskuError" class="wsku-error"></div></div><footer class="wsku-modal-footer"><button class="warehouse-sku-button" type="button" data-wsku-close>取消</button><button id="wskuSave" class="warehouse-sku-button primary" type="button">保存</button></footer></section></div>';
    document.body.appendChild(wrapper.firstElementChild);
  }
  function openModal(row) {
    editingRow = row || null;
    document.querySelector('#warehouseSkuModalTitle').textContent = row ? '编辑仓库SKU' : '新增仓库SKU';
    document.querySelector('#wskuRelated').value = row ? row.related : '';
    document.querySelector('#wskuSku').value = row ? row.sku : '';
    document.querySelector('#wskuProvider').value = row ? row.provider : '跨跃猫';
    document.querySelector('#wskuLength').value = row ? row.length : '0';
    document.querySelector('#wskuWidth').value = row ? row.width : '0';
    document.querySelector('#wskuHeight').value = row ? row.height : '0';
    document.querySelector('#wskuWeight').value = row ? row.weight : '0';
    document.querySelector('#wskuError').textContent = '';
    document.querySelector('#warehouseSkuModal').hidden = false;
    document.querySelector('#wskuSku').focus();
  }
  function closeModal() { document.querySelector('#warehouseSkuModal').hidden = true; }
  function saveRow() {
    var sku = document.querySelector('#wskuSku').value.trim();
    var related = document.querySelector('#wskuRelated').value.trim();
    var error = document.querySelector('#wskuError');
    if (!sku || !related) { error.textContent = '请填写关联仓库和仓库SKU'; return; }
    var timestamp = nowText();
    if (editingRow) { editingRow.provider = document.querySelector('#wskuProvider').value.trim() || '跨跃猫'; editingRow.related = related; editingRow.sku = sku; editingRow.length = document.querySelector('#wskuLength').value || '0'; editingRow.width = document.querySelector('#wskuWidth').value || '0'; editingRow.height = document.querySelector('#wskuHeight').value || '0'; editingRow.weight = document.querySelector('#wskuWeight').value || '0'; editingRow.updatedAt = timestamp; }
    else { rows.unshift({ id: nextId++, group: document.querySelector('#wskuGroup').value, provider: document.querySelector('#wskuProvider').value.trim() || '跨跃猫', related: related, sku: sku, status: '未配对', pairedAt: '', length: document.querySelector('#wskuLength').value || '0', width: document.querySelector('#wskuWidth').value || '0', height: document.querySelector('#wskuHeight').value || '0', weight: document.querySelector('#wskuWeight').value || '0', creator: 'Admin', createdAt: timestamp, updatedAt: timestamp, relatedSku: '—' }); }
    closeModal(); applySearch();
  }
  function handleAction(action, id) {
    var row = rows.find(function (item) { return String(item.id) === String(id); });
    if (!row) return;
    if (action === 'edit') openModal(row);
    if (action === 'pair' || action === 'unpair') { row.status = action === 'pair' ? '已配对' : '未配对'; row.pairedAt = action === 'pair' ? nowText() : ''; row.updatedAt = nowText(); renderTable(); }
    if (action === 'delete' && window.confirm('确定删除该仓库SKU吗？')) { rows = rows.filter(function (item) { return item.id !== row.id; }); applySearch(); }
  }
  function downloadRows() {
    var content = '\ufeff仓库分组,仓库服务商,关联仓库,仓库SKU,配对状态,配对时间\n' + filteredRows.map(function (row) { return [row.group, row.provider, row.related, row.sku, row.status, row.pairedAt].map(function (value) { return '"' + String(value).replace(/"/g, '""') + '"'; }).join(','); }).join('\n');
    var link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' })); link.download = '仓库SKU管理.csv'; link.click(); URL.revokeObjectURL(link.href);
  }
  function showToast(message) { var node = document.querySelector('#warehouseSkuToast'); if (!node) { node = document.createElement('div'); node.id = 'warehouseSkuToast'; node.className = 'gx-toast'; document.body.appendChild(node); } node.textContent = message; node.className = 'gx-toast gx-toast-show'; setTimeout(function () { node.className = 'gx-toast'; }, 2200); }
  function warehouseStatusTag(status) { return '<span class="warehouse-state ' + (status === '启用' ? 'enabled' : 'disabled') + '">' + escapeHtml(status) + '</span>'; }
  function renderWarehouseNameOptions() {
    var keyword = (document.querySelector('#warehouseNameKeyword').value || '').trim().toLowerCase();
    var names = warehouseRows.filter(function (row) { return row.name.toLowerCase().indexOf(keyword) >= 0; });
    document.querySelector('#warehouseNameOptions').innerHTML = names.length ? names.map(function (row) { return '<label class="warehouse-name-option"><input type="checkbox" value="' + escapeHtml(row.name) + '" ' + (warehouseNameSelections.indexOf(row.name) >= 0 ? 'checked' : '') + '><span>' + escapeHtml(row.name) + '</span></label>'; }).join('') : '<div class="warehouse-name-empty">暂无匹配仓库</div>';
    document.querySelectorAll('#warehouseNameOptions input').forEach(function (input) { input.addEventListener('change', function () { if (input.checked && warehouseNameSelections.indexOf(input.value) < 0) warehouseNameSelections.push(input.value); if (!input.checked) warehouseNameSelections = warehouseNameSelections.filter(function (name) { return name !== input.value; }); updateWarehouseNameTrigger(); }); });
  }
  function updateWarehouseNameTrigger() { document.querySelector('#warehouseNameTrigger').textContent = warehouseNameSelections.length ? '已选 ' + warehouseNameSelections.length + ' 个仓库' : '请选择仓库名称'; document.querySelector('#warehouseNameTrigger').classList.toggle('has-value', warehouseNameSelections.length > 0); }
  function cascadePlatformsList() { return warehouseRelationOptions['平台仓'] || []; }
  function cascadeUnionStores() {
    var list = [];
    warehouseCascadeState.platforms.forEach(function (platform) {
      (warehouseStoreOptions[platform] || []).forEach(function (store) {
        if (list.indexOf(store) < 0) list.push(store);
      });
    });
    return list;
  }
  function cascadeOptionHtml(value, label, checked, isAll) {
    return '<button type="button" class="warehouse-cascade-option' + (isAll ? ' is-all' : '') + (checked ? ' is-checked' : '') + '" data-cascade-value="' + escapeHtml(value) + '"><span class="warehouse-cascade-box">✓</span><span>' + escapeHtml(label) + '</span></button>';
  }
  function renderWarehouseCascadePanel() {
    var platformsEl = document.querySelector('#warehouseCascadePlatforms');
    var storesEl = document.querySelector('#warehouseCascadeStores');
    if (!platformsEl || !storesEl) return;
    var allPlatforms = cascadePlatformsList();
    var isAllP = allPlatforms.length > 0 && warehouseCascadeState.platforms.length === allPlatforms.length;
    var leftHtml = cascadeOptionHtml('__allp__', '全选', isAllP, true);
    allPlatforms.forEach(function (p) { leftHtml += cascadeOptionHtml(p, p, warehouseCascadeState.platforms.indexOf(p) >= 0, false); });
    platformsEl.innerHTML = leftHtml;

    var union = cascadeUnionStores();
    if (!warehouseCascadeState.platforms.length) {
      storesEl.innerHTML = '<p class="warehouse-cascade-empty">请先选择平台</p>';
    } else {
      var isAllS = union.length > 0 && union.every(function (s) { return warehouseCascadeState.stores.indexOf(s) >= 0; });
      var rightHtml = cascadeOptionHtml('__alls__', '全选', isAllS, true);
      union.forEach(function (s) { rightHtml += cascadeOptionHtml(s, s, warehouseCascadeState.stores.indexOf(s) >= 0, false); });
      storesEl.innerHTML = rightHtml;
    }
    updateWarehouseCascadeTrigger();
  }
  function updateWarehouseCascadeTrigger() {
    var trigger = document.querySelector('#warehousePlatformStoreTrigger');
    if (!trigger) return;
    var pList = warehouseCascadeState.platforms;
    var sList = warehouseCascadeState.stores;
    var union = cascadeUnionStores();
    var text = '请选择关联平台/店铺';
    if (pList.length) {
      var pText = pList.length === cascadePlatformsList().length ? '全部平台' : pList.join('、');
      if (!sList.length || (union.length > 0 && union.every(function (s) { return sList.indexOf(s) >= 0; }))) {
        text = pText + ' / 全部店铺';
      } else {
        text = pText + ' / ' + sList.join('、');
      }
    }
    trigger.textContent = text;
    trigger.classList.toggle('has-value', pList.length > 0);
  }
  function updateWarehouseFilterTrigger(key, value, label) { warehouseFilterValues[key] = value; var defaults = { type: '仓库类型（全部）', status: '启用状态（全部）', country: '所在国家（全部）' }; var trigger = document.querySelector('[data-filter-key="' + key + '"]'); if (trigger) { trigger.textContent = value ? label : defaults[key]; trigger.classList.toggle('has-value', Boolean(value)); } }
  function warehouseRowHtml(row, index) {
    var storesText = Array.isArray(row.stores) && row.stores.length ? row.stores.join('、') : '—';
    return '<tr><td>' + (index + 1) + '</td><td class="warehouse-name-col"><span class="warehouse-name-main">' + escapeHtml(row.name) + '</span><span class="warehouse-code">' + escapeHtml(row.code) + '</span></td><td class="warehouse-short-col">' + escapeHtml(row.shortName || '—') + '</td><td>' + escapeHtml(row.country || '—') + '</td><td><span class="warehouse-type-tag">' + escapeHtml(row.type) + '</span></td><td>' + escapeHtml(row.platform || '—') + '</td><td class="warehouse-store-col" title="' + escapeHtml(storesText) + '">' + escapeHtml(storesText) + '</td><td>' + warehouseStatusTag(row.status) + '</td><td class="warehouse-address-col" title="' + escapeHtml(row.address) + '">' + escapeHtml(row.address) + '</td><td>' + escapeHtml(row.owner) + '<br><span class="warehouse-code">' + escapeHtml(row.phone) + '</span></td><td class="warehouse-action-col"><button class="wsku-action-link" data-warehouse-action="edit" data-id="' + row.id + '">编辑</button><button class="wsku-action-link danger" data-warehouse-action="delete" data-id="' + row.id + '">删除</button><button class="wsku-action-link" data-warehouse-action="log" data-id="' + row.id + '">日志</button></td></tr>';
  }
  function renderWarehouseTable() {
    var body = document.querySelector('#warehouseManagementTableBody');
    if (!body) return;
    document.querySelector('#warehouseManagementCount').textContent = '共 ' + filteredWarehouseRows.length + ' 条';
    document.querySelector('#warehouseManagementEmpty').hidden = filteredWarehouseRows.length > 0;
    body.innerHTML = filteredWarehouseRows.map(warehouseRowHtml).join('');
  }
  function filterWarehouses() {
    var type = warehouseFilterValues.type;
    var status = warehouseFilterValues.status;
    var country = warehouseFilterValues.country;
    var platforms = warehouseCascadeState.platforms;
    var stores = warehouseCascadeState.stores;
    filteredWarehouseRows = warehouseRows.filter(function (row) {
      var nameMatched = !warehouseNameSelections.length || warehouseNameSelections.indexOf(row.name) >= 0;
      var platformMatched = !platforms.length || platforms.indexOf(row.platform) >= 0;
      var storeMatched = !platforms.length || !stores.length || (Array.isArray(row.stores) && row.stores.some(function (s) { return stores.indexOf(s) >= 0; }));
      return nameMatched && platformMatched && storeMatched && (!type || row.type === type) && (!status || row.status === status) && (!country || row.country === country);
    });
    renderWarehouseTable();
  }
  function setFieldInvalid(selector, invalid) {
    var el = document.querySelector(selector);
    if (!el) return;
    el.classList.toggle('is-invalid', Boolean(invalid));
    var customSelect = el.closest('.custom-select');
    if (customSelect) customSelect.classList.toggle('is-invalid', Boolean(invalid));
  }
  function clearWarehouseValidation() {
    ['#warehouseEditCode', '#warehouseEditName', '#warehouseEditCountry', '#warehouseEditType', '#warehouseEditRelation', '#warehouseEditPushToEc'].forEach(function (sel) { setFieldInvalid(sel, false); });
    var err = document.querySelector('#warehouseEditError');
    if (err) err.textContent = '';
  }
  function isPushToEcRequired(type) {
    return type === '平台仓' || type === '海外仓';
  }
  function updateWarehouseRelationFields(type, selected, selectedStores, pushToEcVal) {
    var options = warehouseRelationOptions[type] || [];
    var wrap = document.querySelector('#warehouseEditRelatedWrap');
    var label = document.querySelector('#warehouseEditRelatedLabel');
    var select = document.querySelector('#warehouseEditRelation');
    var storeWrap = document.querySelector('#warehouseEditStoreWrap');
    var pushWrap = document.querySelector('#warehouseEditPushWrap');
    var pushSelect = document.querySelector('#warehouseEditPushToEc');
    if (pushWrap && pushSelect) {
      var showPush = isPushToEcRequired(type);
      pushWrap.hidden = !showPush;
      pushSelect.value = showPush ? (pushToEcVal || '') : '';
      if (!showPush) setFieldInvalid('#warehouseEditPushToEc', false);
    }
    if (!options.length) {
      wrap.hidden = true;
      select.innerHTML = '<option value="">请选择</option>';
      select.value = '';
      if (storeWrap) storeWrap.hidden = true;
      updateWarehouseStoreOptions('', []);
      updateWarehouseStationOptions('', '');
      return;
    }
    wrap.hidden = false;
    var labelText = type === '供应商仓' ? '关联供应商' : type === '平台仓' ? '关联平台' : type === '物流中转仓' ? '关联头程服务商' : '关联海外仓服务商';
    label.innerHTML = '<em class="ui-field__required">*</em>' + labelText;
    select.innerHTML = '<option value="">请选择' + labelText + '</option>' + options.map(function (item) { return '<option value="' + escapeHtml(item) + '">' + escapeHtml(item) + '</option>'; }).join('');
    select.value = selected || '';
    if (storeWrap) storeWrap.hidden = type !== '平台仓';
    updateWarehouseStoreOptions(type === '平台仓' ? selected : '', type === '平台仓' ? (selectedStores || []) : []);
    updateWarehouseStationOptions(type === '平台仓' ? selected : '', '');
  }
  function updateWarehouseStoreOptions(platform, selectedList) {
    var wrap = document.querySelector('#warehouseEditStoreWrap');
    var multi = document.querySelector('#warehouseEditStoreMulti');
    var trigger = document.querySelector('#warehouseEditStoreTrigger');
    var optionsEl = document.querySelector('#warehouseEditStoreOptions');
    if (!wrap || !multi || !trigger || !optionsEl) return;
    var options = warehouseStoreOptions[platform] || [];
    warehouseEditStoreSelections = Array.isArray(selectedList) ? selectedList.filter(function (item) { return options.indexOf(item) >= 0; }) : [];
    trigger.disabled = !options.length;
    multi.classList.remove('is-open');
    optionsEl.innerHTML = options.length
      ? options.map(function (store) { return '<label class="warehouse-name-option"><input type="checkbox" value="' + escapeHtml(store) + '" ' + (warehouseEditStoreSelections.indexOf(store) >= 0 ? 'checked' : '') + '><span>' + escapeHtml(store) + '</span></label>'; }).join('')
      : '<div class="warehouse-name-empty">请先选择关联平台</div>';
    optionsEl.querySelectorAll('input').forEach(function (input) {
      input.addEventListener('change', function () {
        if (input.checked && warehouseEditStoreSelections.indexOf(input.value) < 0) warehouseEditStoreSelections.push(input.value);
        if (!input.checked) warehouseEditStoreSelections = warehouseEditStoreSelections.filter(function (item) { return item !== input.value; });
        updateWarehouseEditStoreTrigger();
      });
    });
    updateWarehouseEditStoreTrigger();
  }
  function updateWarehouseEditStoreTrigger() {
    var trigger = document.querySelector('#warehouseEditStoreTrigger');
    if (!trigger) return;
    trigger.textContent = warehouseEditStoreSelections.length ? warehouseEditStoreSelections.join('、') : '请选择关联店铺';
    trigger.classList.toggle('has-value', warehouseEditStoreSelections.length > 0);
  }
  function updateWarehouseStationOptions(platform, selected) {
    var select = document.querySelector('#warehouseEditStation');
    if (!select) return;
    var options = warehouseStationOptions[platform] || [];
    select.disabled = !options.length;
    select.innerHTML = '<option value="">请选择站点</option>' + options.map(function (item) { return '<option value="' + escapeHtml(item) + '">' + escapeHtml(item) + '</option>'; }).join('');
    select.value = selected || '';
  }
  var deletingWarehouseRow = null;
  function renderCountryFilterDropdown() {
    var dropdown = document.querySelector('#warehouseCountryDropdown');
    if (!dropdown) return;
    dropdown.innerHTML = '<button type="button" data-filter-select="country" data-filter-value="">所在国家（全部）</button>' +
      warehouseCountries.map(function (c) { return '<button type="button" data-filter-select="country" data-filter-value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>'; }).join('');
  }
  function createWarehouseModal() {
    var countryOptions = '<option value="">请选择国家</option>' + warehouseCountries.map(function (c) { return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>'; }).join('');
    var wrapper = document.createElement('div');
    wrapper.innerHTML =
      '<div id="warehouseEditModal" class="ui-dialog-mask warehouse-modal-mask" hidden>' +
        '<section class="ui-dialog warehouse-management-modal" role="dialog" aria-modal="true" aria-labelledby="warehouseEditTitle">' +
          '<header class="ui-dialog__header">' +
            '<div><h2 id="warehouseEditTitle">新增仓库</h2></div>' +
            '<button class="ui-dialog__close" type="button" data-warehouse-close aria-label="关闭">×</button>' +
          '</header>' +
          '<div class="ui-dialog__body">' +
            '<div class="ui-form-card warehouse-form-card">' +
              '<div class="ui-form-grid warehouse-form-grid">' +
                '<div class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>仓库编码</span><input id="warehouseEditCode" class="wsku-input" placeholder="请输入仓库编码"></div>' +
                '<div class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>仓库名称</span><input id="warehouseEditName" class="wsku-input" placeholder="请输入仓库名称"></div>' +
                '<div class="ui-field"><span class="ui-field__label">简称</span><input id="warehouseEditShortName" class="wsku-input" placeholder="请输入简称"></div>' +
                '<div class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>所在国家</span><select id="warehouseEditCountry">' + countryOptions + '</select></div>' +
                '<div class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>仓库类型</span><select id="warehouseEditType"><option value="">请选择仓库类型</option><option value="自营仓">自营仓</option><option value="供应商仓">供应商仓</option><option value="物流中转仓">物流中转仓</option><option value="海外仓">海外仓</option><option value="平台仓">平台仓</option></select></div>' +
                '<div class="ui-field warehouse-related-field" id="warehouseEditRelatedWrap" hidden><span class="ui-field__label" id="warehouseEditRelatedLabel"><em class="ui-field__required">*</em>关联对象</span><select id="warehouseEditRelation"></select></div>' +
                '<div class="ui-field warehouse-related-field" id="warehouseEditStoreWrap" hidden><span class="ui-field__label">关联店铺</span><div class="warehouse-modal-multi" id="warehouseEditStoreMulti"><button class="warehouse-modal-multi-trigger" id="warehouseEditStoreTrigger" type="button" disabled>请选择关联店铺</button><div class="warehouse-modal-multi-dropdown" id="warehouseEditStoreDropdown"><div id="warehouseEditStoreOptions"></div></div></div></div>' +
                '<div class="ui-field warehouse-related-field" id="warehouseEditPushWrap" hidden><span class="ui-field__label"><em class="ui-field__required">*</em>发货单是否推送易仓<span class="ui-help-icon" tabindex="0" role="img" aria-label="发货单是否推送易仓说明" data-tooltip="选择「是」：该仓库作为发货单目的仓时，发货单将推送至易仓并同步状态与收货数据；选择「否」：该仓库作为发货单目的仓时，不推送至易仓，发货单状态及数据均需在中台手动操作维护。">?</span></span><select id="warehouseEditPushToEc"><option value="">请选择</option><option value="是">是</option><option value="否">否</option></select></div>' +
                '<div class="ui-field"><span class="ui-field__label">仓库负责人</span><input id="warehouseEditOwner" class="wsku-input" placeholder="请输入负责人"></div>' +
                '<div class="ui-field" hidden><span class="ui-field__label">站点</span><select id="warehouseEditStation"><option value="">请选择站点</option></select></div>' +
                '<div class="ui-field"><span class="ui-field__label">海外仓箱唛尺寸(mm)</span><select id="warehouseEditSize"><option value="">请选择箱唛尺寸</option><option value="100*100">100*100</option><option value="100*150">100*150</option></select></div>' +
                '<div class="ui-field"><span class="ui-field__label">条码类型</span><select id="warehouseEditBarcodeType"><option value="">请选择条码类型</option><option value="条形码">条形码</option><option value="二维码">二维码</option></select></div>' +
                '<div class="ui-field"><span class="ui-field__label">条码尺寸(mm)</span><select id="warehouseEditBarcodeSize"><option value="">请选择条码尺寸</option><option value="70*30">70*30</option><option value="70*50">70*50</option><option value="50*30">50*30</option></select></div>' +
                '<div class="ui-field"><span class="ui-field__label">联系电话</span><input id="warehouseEditPhone" class="wsku-input" placeholder="请输入联系电话"></div>' +
                '<div class="ui-field ui-field--wide"><span class="ui-field__label">仓库地址</span><div class="warehouse-address-grid"><select id="warehouseEditAddressCountry">' + countryOptions + '</select><input id="warehouseEditProvince" class="wsku-input" placeholder="省/州"><input id="warehouseEditCity" class="wsku-input" placeholder="城市"><input id="warehouseEditDistrict" class="wsku-input" placeholder="区/县"><input id="warehouseEditAddress" class="wsku-input" placeholder="详细地址"></div></div>' +
                '<div class="ui-field"><span class="ui-field__label">仓库功能</span><select id="warehouseEditFunction"><option value="">请选择功能</option><option value="存储">存储</option><option value="中转">中转</option><option value="存储+配送">存储+配送</option></select></div>' +
                '<div class="ui-field"><span class="ui-field__label">邮编</span><input id="warehouseEditPostal" class="wsku-input" placeholder="请输入邮编"></div>' +
                '<div class="ui-field ui-field--wide"><span class="ui-field__label">官网链接</span><input id="warehouseEditWebsite" class="wsku-input" placeholder="请输入官网链接"></div>' +
                '<div class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>仓库状态</span><select id="warehouseEditStatus"><option value="启用">启用</option><option value="停用">停用</option></select></div>' +
              '</div>' +
              '<div id="warehouseEditError" class="wsku-error" role="alert"></div>' +
            '</div>' +
          '</div>' +
          '<footer class="ui-dialog__footer">' +
            '<button class="ui-button" type="button" data-warehouse-close>取消</button>' +
            '<button id="warehouseEditSave" class="ui-button ui-button--primary" type="button">确定</button>' +
          '</footer>' +
        '</section>' +
      '</div>' +
      '<div id="warehouseLogModal" class="ui-dialog-mask warehouse-modal-mask" hidden>' +
        '<section class="ui-dialog ui-dialog--log warehouse-management-log" role="dialog" aria-modal="true" aria-labelledby="warehouseLogTitle">' +
          '<header class="ui-dialog__header">' +
            '<div><h2 id="warehouseLogTitle">操作日志</h2><span id="warehouseLogSubtitle"></span></div>' +
            '<button class="ui-dialog__close" type="button" data-warehouse-log-close aria-label="关闭">×</button>' +
          '</header>' +
          '<div class="ui-dialog__body">' +
            '<div class="warehouse-log-table-card"><table class="warehouse-management-log-table"><thead><tr><th>操作类型</th><th>日志内容</th><th>操作人</th><th>操作时间</th></tr></thead><tbody id="warehouseLogBody"></tbody></table><div id="warehouseLogEmpty" class="warehouse-management-log-empty" hidden>暂无操作日志</div></div>' +
          '</div>' +
          '<footer class="ui-dialog__footer warehouse-log-footer"><span id="warehouseLogCount">共 0 条</span></footer>' +
        '</section>' +
      '</div>' +
      '<div id="warehouseDeleteModal" class="ui-dialog-mask warehouse-modal-mask" hidden>' +
        '<section class="ui-dialog ui-dialog--confirm warehouse-delete-dialog" role="dialog" aria-modal="true" aria-labelledby="warehouseDeleteTitle">' +
          '<header class="ui-dialog__header">' +
            '<div><h2 id="warehouseDeleteTitle">删除仓库</h2></div>' +
            '<button class="ui-dialog__close" type="button" data-warehouse-delete-close aria-label="关闭">×</button>' +
          '</header>' +
          '<div class="ui-dialog__body warehouse-delete-body"><p>确定删除仓库 <strong id="warehouseDeleteName"></strong> 吗？删除后不可恢复。</p></div>' +
          '<footer class="ui-dialog__footer">' +
            '<button class="ui-button" type="button" data-warehouse-delete-close>取消</button>' +
            '<button id="warehouseDeleteConfirm" class="ui-button ui-button--danger" type="button">删除</button>' +
          '</footer>' +
        '</section>' +
      '</div>';
    while (wrapper.firstElementChild) {
      document.body.appendChild(wrapper.firstElementChild);
    }
  }
  function openWarehouseModal(row) {
    editingWarehouse = row || null;
    clearWarehouseValidation();
    document.querySelector('#warehouseEditTitle').textContent = row ? '编辑仓库' : '新增仓库';
    document.querySelector('#warehouseEditCode').value = row ? row.code : 'WH-' + String(warehouseRows.length + 1).padStart(4, '0');
    document.querySelector('#warehouseEditName').value = row ? row.name : '';
    document.querySelector('#warehouseEditShortName').value = row && row.shortName && row.shortName !== '—' ? row.shortName : '';
    document.querySelector('#warehouseEditCountry').value = row ? row.country : '';
    document.querySelector('#warehouseEditType').value = row ? row.type : '';
    document.querySelector('#warehouseEditOwner').value = row && row.owner !== '—' ? row.owner : '';
    document.querySelector('#warehouseEditPhone').value = row && row.phone !== '—' ? row.phone : '';
    document.querySelector('#warehouseEditSize').value = row && row.size ? row.size : '';
    document.querySelector('#warehouseEditBarcodeType').value = row && row.barcodeType ? row.barcodeType : '';
    document.querySelector('#warehouseEditBarcodeSize').value = row && row.barcodeSize ? row.barcodeSize : '';
    document.querySelector('#warehouseEditFunction').value = row && row.func ? row.func : '';
    document.querySelector('#warehouseEditPostal').value = row && row.postal ? row.postal : '';
    document.querySelector('#warehouseEditAddressCountry').value = row ? row.country : '';
    document.querySelector('#warehouseEditProvince').value = row && row.addressParts ? row.addressParts.province : '';
    document.querySelector('#warehouseEditCity').value = row && row.addressParts ? row.addressParts.city : '';
    document.querySelector('#warehouseEditDistrict').value = row && row.addressParts ? row.addressParts.district : '';
    document.querySelector('#warehouseEditAddress').value = row && row.addressParts ? row.addressParts.detail : (row && row.address !== '—' ? row.address : '');
    document.querySelector('#warehouseEditWebsite').value = row && row.website !== '—' ? row.website : '';
    document.querySelector('#warehouseEditStatus').value = row ? row.status : '启用';
    var defaultPushToEc = row && isPushToEcRequired(row.type) ? (row.pushToEc || '是') : '';
    updateWarehouseRelationFields(row ? row.type : '', row ? row.relation : '', row ? row.stores : [], defaultPushToEc);
    updateWarehouseStationOptions(row && row.type === '平台仓' ? row.relation : '', row ? row.station : '');
    document.querySelector('#warehouseEditModal').hidden = false;
    document.querySelector('#warehouseEditName').focus();
  }
  function closeWarehouseModal() { document.querySelector('#warehouseEditModal').hidden = true; }
  function logFieldText(value) {
    if (Array.isArray(value)) return value.length ? value.join('、') : '未填写';
    var str = String(value == null ? '' : value).trim();
    return (!str || str === '—') ? '未填写' : str;
  }
  function buildWarehouseEditDiff(oldRow, nextForm) {
    var oldRelLabel = oldRow.type === '供应商仓' ? '关联供应商' : oldRow.type === '平台仓' ? '关联平台' : oldRow.type === '物流中转仓' ? '关联头程服务商' : oldRow.type === '海外仓' ? '关联海外仓服务商' : '关联对象';
    var newRelLabel = nextForm.type === '供应商仓' ? '关联供应商' : nextForm.type === '平台仓' ? '关联平台' : nextForm.type === '物流中转仓' ? '关联头程服务商' : nextForm.type === '海外仓' ? '关联海外仓服务商' : oldRelLabel;
    var fields = [
      ['仓库编码', oldRow.code, nextForm.code],
      ['仓库名称', oldRow.name, nextForm.name],
      ['简称', oldRow.shortName, nextForm.shortName],
      ['所在国家', oldRow.country, nextForm.country],
      ['仓库类型', oldRow.type, nextForm.type],
      [newRelLabel, oldRow.relation, nextForm.relation],
      ['关联店铺', oldRow.stores, nextForm.stores],
      ['发货单是否推送易仓', oldRow.pushToEc, nextForm.pushToEc],
      ['仓库负责人', oldRow.owner, nextForm.owner],
      ['海外仓箱唛尺寸(mm)', oldRow.size, nextForm.size],
      ['条码类型', oldRow.barcodeType, nextForm.barcodeType],
      ['条码尺寸(mm)', oldRow.barcodeSize, nextForm.barcodeSize],
      ['联系电话', oldRow.phone, nextForm.phone],
      ['仓库地址', oldRow.address, nextForm.address],
      ['仓库功能', oldRow.func, nextForm.func],
      ['邮编', oldRow.postal, nextForm.postal],
      ['官网链接', oldRow.website, nextForm.website],
      ['仓库状态', oldRow.status, nextForm.status]
    ];
    var changes = [];
    fields.forEach(function (pair) {
      var prev = logFieldText(pair[1]);
      var curr = logFieldText(pair[2]);
      if (prev !== curr) changes.push(pair[0] + '：' + prev + ' → ' + curr);
    });
    return changes.join('；');
  }
  function saveWarehouse() {
    clearWarehouseValidation();
    var code = document.querySelector('#warehouseEditCode').value.trim();
    var name = document.querySelector('#warehouseEditName').value.trim();
    var shortName = document.querySelector('#warehouseEditShortName').value.trim() || '—';
    var country = document.querySelector('#warehouseEditCountry').value;
    var type = document.querySelector('#warehouseEditType').value;
    var relation = document.querySelector('#warehouseEditRelation').value;
    var pushToEc = document.querySelector('#warehouseEditPushToEc').value;
    var station = document.querySelector('#warehouseEditStation').value;
    var error = document.querySelector('#warehouseEditError');
    var needRelation = Boolean(type && warehouseRelationOptions[type] && warehouseRelationOptions[type].length);
    var needPush = isPushToEcRequired(type);
    if (!code || !name || !country || !type) {
      setFieldInvalid('#warehouseEditCode', !code);
      setFieldInvalid('#warehouseEditName', !name);
      setFieldInvalid('#warehouseEditCountry', !country);
      setFieldInvalid('#warehouseEditType', !type);
      if (!code && name && country && type) error.textContent = '请输入仓库编码';
      else if (code && !name && country && type) error.textContent = '请输入仓库名称';
      else if (code && name && !country && type) error.textContent = '请选择所在国家';
      else if (code && name && country && !type) error.textContent = '请选择仓库类型';
      else error.textContent = '请填写仓库编码、仓库名称、所在国家和仓库类型';
      return;
    }
    if (needRelation && !relation) {
      setFieldInvalid('#warehouseEditRelation', true);
      var relLabel = document.querySelector('#warehouseEditRelatedLabel').textContent.replace(/^\*\s*/, '');
      error.textContent = '请选择' + relLabel;
      return;
    }
    if (needPush && !pushToEc) {
      setFieldInvalid('#warehouseEditPushToEc', true);
      error.textContent = '请选择发货单是否推送易仓';
      return;
    }
    var timestamp = nowText();
    var addressParts = { province: document.querySelector('#warehouseEditProvince').value.trim(), city: document.querySelector('#warehouseEditCity').value.trim(), district: document.querySelector('#warehouseEditDistrict').value.trim(), detail: document.querySelector('#warehouseEditAddress').value.trim() };
    var address = [addressParts.province, addressParts.city, addressParts.district, addressParts.detail].filter(Boolean).join(' ') || '—';
    var form = { name: name, shortName: shortName, code: code, country: country, type: type, platform: type === '平台仓' ? relation : '—', stores: type === '平台仓' ? warehouseEditStoreSelections.slice() : [], pushToEc: needPush ? pushToEc : '', station: station, status: document.querySelector('#warehouseEditStatus').value, address: address, addressParts: addressParts, owner: document.querySelector('#warehouseEditOwner').value.trim() || '—', phone: document.querySelector('#warehouseEditPhone').value.trim() || '—', website: document.querySelector('#warehouseEditWebsite').value.trim() || '—', relation: relation, size: document.querySelector('#warehouseEditSize').value, barcodeType: document.querySelector('#warehouseEditBarcodeType').value, barcodeSize: document.querySelector('#warehouseEditBarcodeSize').value, func: document.querySelector('#warehouseEditFunction').value, postal: document.querySelector('#warehouseEditPostal').value.trim() };
    if (editingWarehouse) {
      var diffText = buildWarehouseEditDiff(editingWarehouse, form);
      editingWarehouse.name = form.name; editingWarehouse.shortName = form.shortName; editingWarehouse.code = form.code; editingWarehouse.country = form.country; editingWarehouse.type = form.type; editingWarehouse.platform = form.platform; editingWarehouse.stores = form.stores; editingWarehouse.pushToEc = form.pushToEc; editingWarehouse.station = form.station; editingWarehouse.status = form.status; editingWarehouse.address = form.address; editingWarehouse.addressParts = form.addressParts; editingWarehouse.owner = form.owner; editingWarehouse.phone = form.phone; editingWarehouse.website = form.website; editingWarehouse.relation = form.relation; editingWarehouse.size = form.size; editingWarehouse.barcodeType = form.barcodeType; editingWarehouse.barcodeSize = form.barcodeSize; editingWarehouse.func = form.func; editingWarehouse.postal = form.postal;
      if (diffText) editingWarehouse.logs.unshift({ type: '编辑', content: diffText, operator: 'Admin', time: timestamp });
    } else {
      form.id = warehouseRows.length + 1; form.logs = [{ type: '新增', content: '创建仓库，仓库类型为' + form.type, operator: 'Admin', time: timestamp }]; warehouseRows.push(form);
    }
    closeWarehouseModal(); filterWarehouses(); showToast('仓库保存成功');
  }
  function openWarehouseLog(row) { document.querySelector('#warehouseLogSubtitle').textContent = row.name + '（' + row.code + '）'; var body = document.querySelector('#warehouseLogBody'); var logs = row.logs || []; body.innerHTML = logs.map(function (log) { return '<tr><td>' + escapeHtml(log.type) + '</td><td>' + escapeHtml(log.content) + '</td><td>' + escapeHtml(log.operator) + '</td><td>' + escapeHtml(log.time) + '</td></tr>'; }).join(''); document.querySelector('#warehouseLogCount').textContent = '共 ' + logs.length + ' 条'; document.querySelector('#warehouseLogEmpty').hidden = logs.length > 0; document.querySelector('#warehouseLogModal').hidden = false; }
  function closeWarehouseLog() { document.querySelector('#warehouseLogModal').hidden = true; }
  function openWarehouseDelete(row) { deletingWarehouseRow = row; document.querySelector('#warehouseDeleteName').textContent = row.name + '（' + row.code + '）'; document.querySelector('#warehouseDeleteModal').hidden = false; }
  function closeWarehouseDelete() { deletingWarehouseRow = null; document.querySelector('#warehouseDeleteModal').hidden = true; }
  function confirmWarehouseDelete() { if (!deletingWarehouseRow) return; warehouseRows = warehouseRows.filter(function (item) { return item.id !== deletingWarehouseRow.id; }); closeWarehouseDelete(); filterWarehouses(); showToast('仓库已删除'); }
  function bind() {
    renderCountryFilterDropdown(); createWarehouseModal(); renderWarehouseTable();
    document.querySelector('#warehouseAddButton').addEventListener('click', function () { openWarehouseModal(); });
    document.querySelector('#warehouseSearchButton').addEventListener('click', filterWarehouses);
    document.querySelector('#warehouseResetButton').addEventListener('click', function () { warehouseNameSelections = []; updateWarehouseNameTrigger(); document.querySelector('#warehouseNameKeyword').value = ''; warehouseCascadeState = { platforms: [], stores: [] }; renderWarehouseCascadePanel(); ['type', 'status', 'country'].forEach(function (key) { updateWarehouseFilterTrigger(key, '', ''); }); document.querySelectorAll('[data-filter-select]').forEach(function (item) { item.classList.remove('selected'); }); filterWarehouses(); });
    document.querySelector('#warehouseNameKeyword').addEventListener('keydown', function (event) { if (event.key === 'Enter') filterWarehouses(); });
    document.querySelector('#warehouseNameTrigger').addEventListener('click', function (event) { event.stopPropagation(); var wrapper = this.closest('.warehouse-filter-select'); document.querySelectorAll('.warehouse-filter-select.is-open').forEach(function (item) { if (item !== wrapper) item.classList.remove('is-open'); }); document.querySelector('#warehousePlatformStorePanel').hidden = true; wrapper.classList.toggle('is-open'); renderWarehouseNameOptions(); });
    document.querySelector('#warehouseNameDropdown').addEventListener('click', function (event) { event.stopPropagation(); });
    document.querySelector('#warehouseNameKeyword').addEventListener('input', renderWarehouseNameOptions);
    document.querySelector('#warehousePlatformStoreTrigger').addEventListener('click', function (event) {
      event.stopPropagation();
      document.querySelectorAll('.warehouse-filter-select.is-open').forEach(function (item) { item.classList.remove('is-open'); });
      var panel = document.querySelector('#warehousePlatformStorePanel');
      panel.hidden = !panel.hidden;
      if (!panel.hidden) renderWarehouseCascadePanel();
    });
    document.querySelector('#warehousePlatformStorePanel').addEventListener('click', function (event) {
      event.stopPropagation();
      var btn = event.target.closest('.warehouse-cascade-option');
      if (!btn) return;
      var val = btn.getAttribute('data-cascade-value');
      var allP = cascadePlatformsList();
      if (val === '__allp__') {
        if (warehouseCascadeState.platforms.length === allP.length) {
          warehouseCascadeState.platforms = [];
          warehouseCascadeState.stores = [];
        } else {
          warehouseCascadeState.platforms = allP.slice();
          warehouseCascadeState.stores = cascadeUnionStores();
        }
      } else if (val === '__alls__') {
        var union = cascadeUnionStores();
        var allSelected = union.length > 0 && union.every(function (s) { return warehouseCascadeState.stores.indexOf(s) >= 0; });
        warehouseCascadeState.stores = allSelected ? [] : union;
      } else if (btn.closest('[data-col="left"]')) {
        var idxP = warehouseCascadeState.platforms.indexOf(val);
        if (idxP >= 0) warehouseCascadeState.platforms.splice(idxP, 1);
        else warehouseCascadeState.platforms.push(val);
        var validStores = cascadeUnionStores();
        warehouseCascadeState.stores = warehouseCascadeState.stores.filter(function (s) { return validStores.indexOf(s) >= 0; });
      } else if (btn.closest('[data-col="right"]')) {
        var idxS = warehouseCascadeState.stores.indexOf(val);
        if (idxS >= 0) warehouseCascadeState.stores.splice(idxS, 1);
        else warehouseCascadeState.stores.push(val);
      }
      renderWarehouseCascadePanel();
    });
    document.querySelectorAll('.warehouse-filter-trigger[data-filter-key]').forEach(function (trigger) { trigger.addEventListener('click', function (event) { event.stopPropagation(); document.querySelector('#warehousePlatformStorePanel').hidden = true; var wrapper = this.closest('.warehouse-filter-select'); document.querySelectorAll('.warehouse-filter-select.is-open').forEach(function (item) { if (item !== wrapper) item.classList.remove('is-open'); }); wrapper.classList.toggle('is-open'); }); });
    document.querySelectorAll('[data-filter-select]').forEach(function (option) { option.addEventListener('click', function () { var key = this.getAttribute('data-filter-select'); var value = this.getAttribute('data-filter-value') || ''; var label = this.textContent.trim(); updateWarehouseFilterTrigger(key, value, label); this.parentElement.querySelectorAll('[data-filter-select]').forEach(function (item) { item.classList.toggle('selected', item === option); }); this.closest('.warehouse-filter-select').classList.remove('is-open'); }); });
    document.addEventListener('click', function () { document.querySelectorAll('.warehouse-filter-select.is-open, .warehouse-modal-multi.is-open').forEach(function (item) { item.classList.remove('is-open'); }); document.querySelector('#warehousePlatformStorePanel').hidden = true; });
    document.querySelector('#warehouseManagementTableBody').addEventListener('click', function (event) { var button = event.target.closest('[data-warehouse-action]'); if (!button) return; var row = warehouseRows.find(function (item) { return String(item.id) === button.getAttribute('data-id'); }); if (!row) return; var action = button.getAttribute('data-warehouse-action'); if (action === 'edit') openWarehouseModal(row); if (action === 'log') openWarehouseLog(row); if (action === 'delete') openWarehouseDelete(row); });
    document.querySelector('#warehouseEditCode').addEventListener('input', function () { if (this.value.trim()) setFieldInvalid('#warehouseEditCode', false); });
    document.querySelector('#warehouseEditName').addEventListener('input', function () { if (this.value.trim()) setFieldInvalid('#warehouseEditName', false); });
    document.querySelector('#warehouseEditType').addEventListener('change', function () { setFieldInvalid('#warehouseEditType', false); updateWarehouseRelationFields(this.value, '', [], ''); });
    document.querySelector('#warehouseEditPushToEc').addEventListener('change', function () { if (this.value) setFieldInvalid('#warehouseEditPushToEc', false); });
    document.querySelector('#warehouseEditRelation').addEventListener('change', function () { setFieldInvalid('#warehouseEditRelation', false); var type = document.querySelector('#warehouseEditType').value; if (type === '平台仓') { updateWarehouseStoreOptions(this.value, []); updateWarehouseStationOptions(this.value, ''); } });
    document.querySelector('#warehouseEditStoreTrigger').addEventListener('click', function (event) { event.stopPropagation(); if (this.disabled) return; document.querySelector('#warehouseEditStoreMulti').classList.toggle('is-open'); });
    document.querySelector('#warehouseEditStoreDropdown').addEventListener('click', function (event) { event.stopPropagation(); });
    document.querySelector('#warehouseEditCountry').addEventListener('change', function () { setFieldInvalid('#warehouseEditCountry', false); document.querySelector('#warehouseEditAddressCountry').value = this.value; });
    document.querySelector('#warehouseEditAddressCountry').addEventListener('change', function () { document.querySelector('#warehouseEditCountry').value = this.value; if (this.value) setFieldInvalid('#warehouseEditCountry', false); });
    document.querySelector('#warehouseEditModal').addEventListener('click', function (event) { if (event.target === event.currentTarget || event.target.closest('[data-warehouse-close]')) closeWarehouseModal(); if (event.target.id === 'warehouseEditSave') saveWarehouse(); });
    document.querySelector('#warehouseLogModal').addEventListener('click', function (event) { if (event.target === event.currentTarget || event.target.closest('[data-warehouse-log-close]')) closeWarehouseLog(); });
    document.querySelector('#warehouseDeleteModal').addEventListener('click', function (event) { if (event.target === event.currentTarget || event.target.closest('[data-warehouse-delete-close]')) closeWarehouseDelete(); if (event.target.id === 'warehouseDeleteConfirm') confirmWarehouseDelete(); });
    document.querySelector('#warehouseManagementPrev').addEventListener('click', function () { showToast('已是第 1 页'); });
    document.querySelector('#warehouseManagementNext').addEventListener('click', function () { showToast('当前为原型演示分页'); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { closeWarehouseModal(); closeWarehouseLog(); closeWarehouseDelete(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();
})();
