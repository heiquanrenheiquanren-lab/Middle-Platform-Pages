const suppliers = ['JASIC 供应商', 'ARCCAP 供应商', '华南五金', '东莞焊材', '测试供应商'];
const warehouses = ['东莞采购仓', '深圳采购仓', '宁波采购仓', '洛杉矶海外仓', '供应商直发仓'];
const platforms = ['Amazon', 'eBay', 'B2C', '线下订单'];
const stores = ['ARCCAP', 'Lowes_ar', 'arccaptain', 'Amazon US 旗舰店', '线下订单'];
const teams = ['亚马逊团队', 'Jasic团队', 'eBay团队', 'B端团队', '公共库存'];
const receivers = ['张敏', '李晨', '王磊', '赵倩', '仓库管理员'];
const creators = ['Admin', '张敏', '李晨', '王磊', '系统管理员'];
const purchaseSubjects = ['焊捷创新（深圳）工业技术有限公司', '电弧领航科技（深圳）有限公司', '焊捷创新（深圳）技术有限公司', '香港铭晟国际贸易有限公司', '深圳市洋海进出口有限公司', '深圳市雨瑞云商技术有限公司'];
const settlementOptions = ['月结30天', '月结90天', '月结150天', '月结180天', '款到发货', '预款20%，余款80%款到发货', '预款30%，余款70%款到发货'];
const skuPool = ['140US260008', '42101000004', 'XX123456-1', 'DD123456', 'EE123456', 'FF123456', 'KK123456', 'fan-test-sku'];
const icons = ['🎒', '🧰', '▧', '📦', '🧯', '🪖', '🌺', '🐹'];
const statusPool = ['待提交', '待提交', '待审核', '待收货', '部分收货', '已完成', '待收货', '已完成', '待提交', '部分收货', '已完成', '待提交', '已驳回'];
const docItemCounts = [6, 5, 1, 3, 1, 2, 3, 2, 5, 1, 3, 5, 3];

function money(value) { return `¥ ${Number(value).toFixed(2)}`; }

const purchaseAmountFormula = '采购单金额 = 货款 + 运费 + 其他费用 - 优惠金额';
function formulaHelp(formula) { return `<span class="col-help-icon" data-tooltip="${formula}" aria-label="${formula}">?</span>`; }
function normalizePurchaseLabels(root = document) {
  const normalize = value => String(value).replaceAll('采购计划号', '采购计划').replaceAll('收货批次号', '收货批次').replaceAll('计划号', '采购计划').replaceAll('批次号', '收货批次');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node; while (node = walker.nextNode()) node.nodeValue = normalize(node.nodeValue);
  root.querySelectorAll?.('[placeholder],[title],[aria-label]').forEach(element => ['placeholder', 'title', 'aria-label'].forEach(attribute => { const value = element.getAttribute(attribute); if (value) element.setAttribute(attribute, normalize(value)); }));
}

const lineRows = Array.from({ length: 40 }, (_, i) => ({
  id: `line-${i + 1}`, index: i, sku: skuPool[i % skuPool.length], icon: icons[i % icons.length], urgent: i % 4 === 0 || i % 7 === 0,
  planNo: `CGJH202608${String(1001 + i)}`, batchNo: `PC2026${String(8001 + i)}`,
  platform: platforms[i % platforms.length], store: stores[i % stores.length], team: teams[i % teams.length],
  receiver: receivers[i % receivers.length], receiveDate: `2026-08-${String(6 + (i % 22)).padStart(2, '0')}`,
  purchaseQty: [9, 66, 100, 2000, 110][i % 5], unitPrice: [12, 15, 18, 20][i % 4], lastPurchasePrice: [10.8, 14.2, 16.5, 19.9][i % 4], lastPurchaseTaxIncluded: i % 2 === 0 ? '是' : '否', transitQty: [0, 66, 100, 2000, 110][i % 5],
  arrivedQty: i % 4 === 0 ? 9 : i % 4 === 1 ? 0 : i % 4 === 2 ? 0 : 210, pendingQty: i % 3 === 0 ? 0 : i % 3 === 1 ? 2000 : 11,
  receiveQty: i % 4 === 0 ? 8 : i % 4 === 3 ? 6 : 0, materialFee: i % 5 === 0 ? 100 : 0, freight: i % 5 === 0 ? 10 : 0, otherFee: 0,
  name: ['140US 焊接工具套装', '焊接防护手套', '测试商品 XX123456', '焊接面罩自动变光', '电焊钳 300A'][i % 5],
  lingxingSku: `LXSKU-${String(360008 + i).padStart(6, '0')}`, sellerSku: `SELLER-${String(260008 + i).padStart(8, '0')}`, fnsku: i % 3 === 0 ? `X00FN${String(100 + i)}` : '—',
  supplierItemNo: i % 3 === 0 ? `SUP-${String(110700 + i)}` : '—', firstOrder: i % 4 === 0, minOrderQty: [1, 10, 20, 50][i % 4], grossWeight: [0.8, 1.5, 3.2, 5][i % 4], boxes: [1, 2, 4, 6][i % 4], leadTime: [7, 10, 15, 20][i % 4], demandGap: [0, 20, 100, 300][i % 4], suggestedQty: [0, 20, 100, 300][i % 4],
  expectedDeliveryDate: `2026-09-${String(8 + (i % 18)).padStart(2, '0')}`, plannedShipmentQty: [0, 100, 1000, 20][i % 4],
  expectedShipDate: `2026-09-${String(12 + (i % 12)).padStart(2, '0')}`, expectedArrivalDate: `2026-10-${String(2 + (i % 20)).padStart(2, '0')}`,
  platformStock: i % 5 === 0 ? 0 : 2, platformTransit: i % 4 === 0 ? 0 : 20, overseasStock: i % 3 === 0 ? 300 : 0, overseasPending: i % 4 === 0 ? 20 : 0,
  overseasTransit: i % 3 === 1 ? 20 : 0, localStock: i % 5 === 0 ? 7 : 0, localPending: i % 4 === 1 ? 10 : 0, supplierStock: i % 3 === 0 ? 600 : 0,
  otherInboundFee: i % 6 === 0 ? 30 : 0, receiveRemark: i % 4 === 0 ? '已核对入库' : '—'
}));
lineRows.forEach(item => { const quantity = Number(item.receiveQty || 0); item.receiveBatches = quantity ? [3, 3, Math.max(quantity - 6, 0)].filter(Boolean).map((qty, index) => ({ batchNo: `${item.batchNo}-${String(index + 1).padStart(2, '0')}`, quantity: qty, receiver: item.receiver, date: item.receiveDate, remark: item.receiveRemark })) : []; });

let lineCursor = 0;
const purchaseOrders = docItemCounts.map((itemCount, docIndex) => {
  const source = lineRows.slice(lineCursor, lineCursor + itemCount); lineCursor += itemCount;
  const first = source[0];
  const isLingxing = docIndex % 2 === 1;
  const doc = {
    id: `po-${docIndex + 1}`, ecNo: isLingxing ? '—' : `ECPO2026${String(805001 + docIndex)}`, lxNo: isLingxing ? `LXPO2026${String(610001 + docIndex)}` : '—', erpSource: isLingxing ? '领星' : '易仓',
    midNo: `PO2026${String(727001 + docIndex)}`, trackingNo: `PO2026${String(805001 + docIndex)}`,
    supplier: suppliers[docIndex % suppliers.length], supplierCode: ['JASIC-001', 'ARCCAP-002', 'HW-003', 'DG-004', 'TEST-005'][docIndex % 5], warehouse: warehouses[docIndex % warehouses.length],
    purchaseOwner: ['张敏', '李晨', '王磊', '赵倩'][docIndex % 4], settlement: settlementOptions[docIndex % settlementOptions.length],
    purchaseSubject: ['焊捷科技有限公司', '焊捷供应链（深圳）有限公司'][docIndex % 2], currency: docIndex % 3 === 0 ? 'USD' : 'CNY',
    taxIncluded: docIndex % 3 === 0 ? '否' : '是', prepayRate: [0, 20, 30, 50][docIndex % 4], creator: creators[docIndex % creators.length],
    status: statusPool[docIndex], tax: [0, 5, 13, 0][docIndex % 4], receiveDate: first.receiveDate,
    logistics: docIndex % 3 === 0 ? [{ no: `SF${String(20260831001 + docIndex)}`, company: '顺丰速运' }, { no: `YTO${String(20260831001 + docIndex)}`, company: '圆通速递' }] : [{ no: `UPS${String(20260831001 + docIndex)}`, company: 'UPS' }], logisticsIndex: 0,
    remark: docIndex % 3 === 0 ? '部分到货，待供应商补发' : '', attachments: docIndex % 3 === 0 ? ['采购合同.pdf', '装箱单.xlsx'] : [], updatedBy: ['Admin', '张敏', '李晨'][docIndex % 3],
    createdAt: `2026-08-${String(6 + docIndex).padStart(2, '0')} 10:20`, updatedAt: `2026-08-${String(7 + docIndex).padStart(2, '0')} 16:40`, items: source
  };
  doc.purchaseQty = source.reduce((sum, row) => sum + row.purchaseQty, 0);
  doc.transitQty = source.reduce((sum, row) => sum + row.transitQty, 0);
  doc.arrivedQty = source.reduce((sum, row) => sum + row.arrivedQty, 0);
  doc.pendingQty = source.reduce((sum, row) => sum + row.pendingQty, 0);
  doc.receiveQty = source.reduce((sum, row) => sum + row.receiveQty, 0);
  doc.freight = [0, 12, 25, 0, 18][docIndex % 5];
  doc.discount = [0, 0, 10, 5, 0][docIndex % 5];
  doc.otherFee = [0, 8, 0, 12, 6][docIndex % 5];
  const merchandiseAmount = source.reduce((sum, row) => sum + row.purchaseQty * row.unitPrice, 0);
  doc.amount = Math.max(0, merchandiseAmount + doc.freight + doc.otherFee - doc.discount);
  doc.totalFees = doc.freight + doc.otherFee;
  return doc;
});
/* 演示数据：构造两组可合并采购单（po-1+po-2、po-9+po-12），四项信息对齐后角标/分组面板可直接体验 */
(function seedMergeableOrders() {
  const align = (target, follower) => { follower.supplier = target.supplier; follower.supplierCode = target.supplierCode; follower.purchaseOwner = target.purchaseOwner; follower.warehouse = target.warehouse; follower.purchaseSubject = target.purchaseSubject; };
  const pending = purchaseOrders.filter(row => ['待提交'].includes(row.status));
  if (pending[1]) align(pending[0], pending[1]);
  if (pending[3]) align(pending[2], pending[3]);
})();

const statusDefs = [['全部', null], ['待提交', '待提交'], ['待审核', '待审核'], ['待到齐', '待到齐'], ['已完成', '已完成'], ['已作废', '已作废'], ['已驳回', '已驳回']];
const awaitingArrivalStatuses = ['待收货', '部分收货'];
function matchesStatus(status, filter) { return !filter || (filter === '待到齐' ? awaitingArrivalStatuses.includes(status) : status === filter); }
function statusLabels(status, row) { const base = awaitingArrivalStatuses.includes(status) ? `<span class="status-tag status-pending">待到齐</span><span class="status-tag status-progress">${status}</span>` : `<span class="status-tag status-${status === '已完成' ? 'done' : status === '已作废' ? 'void' : status === '已驳回' ? 'rejected' : 'pending'}">${status}</span>`; const pending = row && row.hasPendingChange ? `<span class="status-tag status-change-pending" title="该采购单存在待审核的变更单${row.pendingChangeId ? `（${row.pendingChangeId}）` : ''}，暂不可收货或再次发起变更">变更中</span>` : ''; return base + pending; }
const state = { suppliers: [], warehouses: [], platforms: [], stores: [], teams: [], receivers: [], creators: [], status: null, page: 1, pageSize: 10, selected: new Set(), expanded: new Set(), defaultExpand: false, listMode: 'normal', filtered: [...purchaseOrders] };
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const loginAccount = 'admin';
const purchaseOwnerOptions = [...new Set([loginAccount, ...creators])];
function initWatermark() { $('#watermarkLayer').innerHTML = Array.from({ length: 20 }, () => `<span>${loginAccount}</span>`).join(''); }
function toast(text, type = 'success') { const el = $('#toast'); el.textContent = text; el.classList.toggle('error', type === 'error'); el.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 1800); }
async function askConfirm(message, title, confirmButtonText) { try { await ElementPlus.ElMessageBox.confirm(message, title, { type: 'warning', confirmButtonText, cancelButtonText: '取消' }); return true; } catch { return false; } }
function closeMenus(except) { $$('.multi').forEach(m => { if (m !== except) { m.querySelector('[data-menu]').classList.remove('show'); m.querySelector('[data-trigger]').classList.remove('open'); } }); }
document.addEventListener('click', () => closeMenus());
function initMulti(rootId, items, key, placeholder) {
  const root = $(rootId), trigger = root.querySelector('[data-trigger]'), menu = root.querySelector('[data-menu]');
  const sync = () => { state[key] = [...menu.querySelectorAll('input:checked')].map(x => x.value); trigger.textContent = state[key].length ? `${state[key].slice(0, 2).join('、')}${state[key].length > 2 ? ` +${state[key].length - 2}` : ''}` : placeholder; trigger.classList.toggle('has-value', !!state[key].length); };
  menu.innerHTML = items.map(v => `<label><input type="checkbox" value="${v}" ${state[key].includes(v) ? 'checked' : ''}>${v}</label>`).join('');
  trigger.onclick = e => { e.stopPropagation(); closeMenus(root); menu.classList.toggle('show'); trigger.classList.toggle('open', menu.classList.contains('show')); }; menu.onclick = e => e.stopPropagation(); menu.onchange = sync; sync();
}
function splitValues(value) { return [...new Set(value.trim().toLowerCase().split(/[\s,，;；]+/).filter(Boolean))]; }
function includesAny(value, values) { return !values.length || values.some(v => (value || '').toLowerCase().includes(v)); }
function equalsAny(value, values) { return !values.length || values.includes(value); }
function docMatches(row, { orderNos, orderQueryType, skus, skuQueryType, batches, productName, start, end, quantityType, quantityMin, quantityMax, urgent, firstPurchase, changed, pickupReceive }) {
  const hasQuantityRange = quantityMin !== '' || quantityMax !== '';
  const matchesLine = line => { const quantity = Number(line[quantityType] || 0), code = skuQueryType === 'sellerSku' ? line.supplierItemNo : line[skuQueryType]; return includesAny(String(code || ''), skus) && includesAny(line.batchNo, batches) && (!productName || String(line.name || '').toLowerCase().includes(productName)) && (!state.teams.length || state.teams.includes(line.team)) && (!hasQuantityRange || (quantityMin === '' || quantity >= Number(quantityMin)) && (quantityMax === '' || quantity <= Number(quantityMax))); };
  const hasLineCriteria = skus.length || batches.length || productName || state.teams.length || hasQuantityRange;
  const matchesOrder = orderQueryType === 'plan' ? row.items.some(line => includesAny(line.planNo, orderNos)) : orderQueryType === 'logistics' ? row.logistics.some(item => includesAny(item.no, orderNos)) : includesAny(row.midNo, orderNos);
  /* 是否首次采购：采购单明细中存在「首」标记 SKU 即视为首次采购单 */
  const hasFirstOrder = row.items.some(item => item.firstOrder);
  /* 是否加急：采购单明细中存在加急明细即视为加急采购单 */
  const hasUrgent = row.items.some(item => item.urgent);
  /* 是否变更：仅存在已审核通过（已生效）的采购变更单才算已变更，待审核/已驳回/已作废均不算 */
  const hasChanged = Boolean(row.hasEffectiveChange) || (Array.isArray(row.changeLogs) && row.changeLogs.length > 0);
  const hasPickupReceive = row.items.some(item => (item.receiveBatches || []).some(batch => batch.isPickupReceive));
  return matchesOrder &&
    (!hasLineCriteria || row.items.some(matchesLine)) &&
    (urgent !== '是' || hasUrgent) && (urgent !== '否' || !hasUrgent) &&
    (firstPurchase !== '是' || hasFirstOrder) && (firstPurchase !== '否' || !hasFirstOrder) &&
    (!changed || (changed === '是' && hasChanged) || (changed === '否' && !hasChanged)) &&
    (!pickupReceive || (pickupReceive === '是' && hasPickupReceive) || (pickupReceive === '否' && !hasPickupReceive)) &&
    equalsAny(row.supplier, state.suppliers) && equalsAny(row.warehouse, state.warehouses) &&
    (!state.platforms.length || row.items.some(item => state.platforms.includes(item.platform))) &&
    (!state.stores.length || row.items.some(item => state.stores.includes(item.store))) &&
    equalsAny(row.creator, state.creators) && matchesStatus(row.status, state.status) &&
    (() => { const timeType = $('#timeType').value, date = timeType === '创建时间' ? row.createdAt : timeType === '更新时间' ? row.updatedAt : row.receiveDate; const dayStart = String(date || '').slice(0, 10); return (!start || dayStart >= start) && (!end || dayStart <= end); })();
}
function validateDates() { const start = $('#startDate').value, end = $('#endDate').value; if ((start && !end) || (!start && end)) { toast('请选择完整的时间范围', 'error'); return false; } if (start && end && start > end) { toast('开始日期不能晚于结束日期', 'error'); return false; } return true; }
function validateQuantityRange() { const min = $('#quantityMin').value, max = $('#quantityMax').value; if ((min && !/^\d+$/.test(min)) || (max && !/^\d+$/.test(max))) { toast('数量范围仅支持输入非负整数', 'error'); return false; } if (min !== '' && max !== '' && Number(min) > Number(max)) { toast('数量范围最小值不能大于最大值', 'error'); return false; } return true; }
const actionVisibility = {
  '待提交': ['openPurchaseCreate', 'batchVoidPurchase', 'submitPurchaseReview', 'batchEditOrders'],
  '待审核': ['openPurchaseCreate', 'auditPurchaseOrders', 'batchVoidPurchase'],
  '待到齐': ['openPurchaseCreate', 'openBatchPurchaseReceive', 'openOwnershipAdjustment', 'openPurchaseChangeList'],
  '已完成': ['openPurchaseCreate'],
  '已作废': ['openPurchaseCreate'],
  '已驳回': ['openPurchaseCreate', 'batchVoidPurchase', 'submitPurchaseReview']
};
function syncActionVisibility() { const allowed = state.status === null ? null : actionVisibility[state.status]; $$('.head-actions > button:not(.merge-pill)').forEach(button => { button.hidden = !!allowed && !allowed.includes(button.id); button.disabled = false; }); }
function renderTabs() { purchaseOrders.forEach(row => { if (row.status === '待收货' && row.receiveQty > 0 && row.receiveQty < row.purchaseQty) row.status = '部分收货'; }); $('#statusTabs').innerHTML = statusDefs.map(([label, key]) => { const count = purchaseOrders.filter(row => matchesStatus(row.status, key)).length; return `<div class="status-tab ${state.status === key ? 'active' : ''}" data-key="${key === null ? '__all' : key}">${label}<span class="tab-count">${count}</span></div>`; }).join(''); syncActionVisibility(); $$('.status-tab').forEach(tab => tab.onclick = () => { state.status = tab.dataset.key === '__all' ? null : tab.dataset.key; state.page = 1; applyFilters(false); renderTabs(); }); }
function applyFilters(showMessage = true) {
  if (!validateDates() || !validateQuantityRange()) return;
  const criteria = { orderNos: splitValues($('#purchaseOrderNo').value), orderQueryType: $('#orderQueryType').value, skus: splitValues($('#skuInput').value), skuQueryType: $('#skuQueryType').value, batches: splitValues($('#batchNo').value), productName: $('#productName').value.trim().toLowerCase(), start: $('#startDate').value, end: $('#endDate').value, quantityType: $('#quantityType').value, quantityMin: $('#quantityMin').value, quantityMax: $('#quantityMax').value, urgent: $('#urgentFilter').value, firstPurchase: $('#firstPurchaseFilter').value, changed: $('#changedFilter') ? $('#changedFilter').value : '', pickupReceive: $('#pickupReceiveFilter') ? $('#pickupReceiveFilter').value : '' };
  state.filtered = purchaseOrders.filter(row => docMatches(row, criteria)); if (state.defaultExpand) state.expanded = new Set(state.filtered.map(row => row.id)); state.page = Math.min(state.page, Math.max(1, Math.ceil(state.filtered.length / state.pageSize))); renderTable(); if (showMessage) toast(`查询完成，共 ${state.filtered.length} 张采购单`);
}
const multiConfigs = [['#supplierMulti', suppliers, 'suppliers', '供应商'], ['#warehouseMulti', warehouses, 'warehouses', '采购仓库'], ['#platformMulti', platforms, 'platforms', '平台'], ['#storeMulti', stores, 'stores', '店铺'], ['#teamMulti', teams, 'teams', '团队'], ['#creatorMulti', creators, 'creators', '创建人']];
function reset() {
  Object.assign(state, { suppliers: [], warehouses: [], platforms: [], stores: [], teams: [], creators: [], status: null, page: 1, expanded: new Set(), filtered: [...purchaseOrders] });
  ['#purchaseOrderNo', '#skuInput', '#productName', '#batchNo', '#startDate', '#endDate', '#quantityMin', '#quantityMax'].forEach(id => $(id).value = ''); $('#orderQueryType').value = 'purchase'; $('#skuQueryType').value = 'sku'; $('#urgentFilter').value = ''; $('#firstPurchaseFilter').value = ''; if ($('#changedFilter')) $('#changedFilter').value = ''; if ($('#pickupReceiveFilter')) $('#pickupReceiveFilter').value = '';
  $('#quantityType').value = 'transitQty';
  if (state.defaultExpand) state.expanded = new Set(state.filtered.map(row => row.id));
  multiConfigs.forEach(([id, , key, placeholder]) => { const root = $(id); root.querySelectorAll('input').forEach(input => input.checked = state[key].includes(input.value)); const trigger = root.querySelector('[data-trigger]'); trigger.textContent = state[key].length ? state[key].join('、') : placeholder; trigger.classList.toggle('has-value', !!state[key].length); }); renderTabs(); renderTable(); toast('已重置查询条件');
}
const copyIconSvg = '<svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.6" height="6.6" rx="1.2"/><path d="M8 4V2.6A1.6 1.6 0 0 0 6.4 1H2.6A1.6 1.6 0 0 0 1 2.6v3.8A1.6 1.6 0 0 0 2.6 8H4"/></svg>';
/* 单个编码后的复制图标；空值与占位符「—」不展示 */
const escapeCopyAttr = value => String(value).replace(/[&<>"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[character]));
function copyButton(value, label = '复制') { const text = String(value ?? '').trim(); if (!text || text === '—') return ''; return `<button class="copy-icon-btn" type="button" data-copy="${escapeCopyAttr(text)}" title="${label}" aria-label="${label}">${copyIconSvg}</button>`; }
/* 表头批量复制图标：按 key 收集当前页数据 */
function batchCopyButton(key, label) { return `<button class="copy-icon-btn copy-icon-btn-head" type="button" data-copy-batch="${key}" title="${label}" aria-label="${label}">${copyIconSvg}</button>`; }
function copyValue(value, message) {
  const done = () => toast(message || `已复制：${value}`);
  const fallback = () => { const area = document.createElement('textarea'); area.value = value; area.style.position = 'fixed'; area.style.opacity = '0'; document.body.appendChild(area); area.select(); try { document.execCommand('copy'); done(); } catch { toast('复制失败', 'error'); } document.body.removeChild(area); };
  if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(value).then(done, fallback); return; }
  fallback();
}
function currentPageOrders() { const start = (state.page - 1) * state.pageSize; return state.filtered.slice(start, start + state.pageSize); }
function copyBatchValues(key) {
  const rows = currentPageOrders();
  const values = key === 'orderNo' ? rows.map(row => row.midNo) : rows.filter(row => state.listMode === 'collapsed' || state.expanded.has(row.id)).flatMap(row => row.items.map(item => item[key]));
  const list = [...new Set(values.map(value => String(value ?? '').trim()).filter(value => value && value !== '—'))];
  const label = key === 'orderNo' ? '采购单号' : key === 'lingxingSku' ? '领星 SKU' : 'SKU';
  if (!list.length) { toast(`当前页面没有可复制的${label}`, 'error'); return; }
  copyValue(list.join('\n'), `已复制 ${list.length} 个 ${label}`);
}
document.addEventListener('click', event => {
  const target = event.target instanceof Element ? event.target : null; if (!target) return;
  const batch = target.closest('[data-copy-batch]');
  if (batch) { event.preventDefault(); event.stopPropagation(); copyBatchValues(batch.dataset.copyBatch); return; }
  const button = target.closest('[data-copy]');
  if (button) { event.preventDefault(); event.stopPropagation(); copyValue(button.dataset.copy, `已复制：${button.dataset.copy}`); }
});
function itemNameCell(item) { return `<div class="detail-product"><span class="thumb">${item.icon}</span><span><b>${item.name}</b></span></div>`; }
function ensureReceiveBatches(item) { item.receiveBatches = Array.isArray(item.receiveBatches) ? item.receiveBatches : []; const total = item.receiveBatches.reduce((sum, batch) => sum + Number(batch.quantity || 0), 0), diff = Number(item.receiveQty || 0) - total; if (diff > 0) item.receiveBatches.push({ batchNo: `SH${Date.now()}-${item.id.replace('line-', '')}`, quantity: diff, receiver: item.receiver, date: item.receiveDate, remark: item.receiveRemark }); if (diff < 0) { let remaining = -diff; for (let index = item.receiveBatches.length - 1; index >= 0 && remaining > 0; index -= 1) { const batch = item.receiveBatches[index], decrease = Math.min(Number(batch.quantity || 0), remaining); batch.quantity -= decrease; remaining -= decrease; if (batch.quantity <= 0) item.receiveBatches.splice(index, 1); } } return item.receiveBatches; }
function receiveDetailRows(row) { return row.items.flatMap(item => ensureReceiveBatches(item).map(batch => ({ ...item, itemId: item.id, batchId: `${item.id}::${batch.batchNo}`, batchNo: batch.batchNo, receiveQty: batch.quantity, receiver: batch.receiver, date: batch.date, receiveRemark: batch.remark, isPickupReceive: Boolean(batch.isPickupReceive) }))); }
function allocationTypes(index) { return index % 4 === 2 ? [] : index % 3 === 0 ? ['辅料包材费', '运费'] : index % 3 === 1 ? ['运费', '其他入库费'] : ['辅料包材费', '运费', '其他入库费']; }
function receiveAllocationRows(row) { return receiveDetailRows(row).flatMap((item, index) => allocationTypes(index).map(type => ({ ...item, allocationType: type, allocationRule: index % 2 === 0 ? '按收货数量占比分摊' : '按 SKU 数量等额分摊', allocationOwner: index % 2 === 0 ? 'Admin' : '张敏', materialFee: type === '辅料包材费' ? 30 + index * 5 : 0, freight: type === '运费' ? 12 + index * 3 : 0, otherInboundFee: type === '其他入库费' ? 5 + index * 2 : 0 }))); }
const remarkEditIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.9 2.1a1.5 1.5 0 0 1 2.1 2.1l-7.7 7.7-2.8.7.7-2.8 7.7-7.7Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="m9.8 3.2 3 3" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
let remarkPopover = null;
function closeRemarkPopover() { if (remarkPopover) { remarkPopover.remove(); remarkPopover = null; } }
function openRemarkPopover(anchor, value, onSave) {
  closeRemarkPopover();
  if (!anchor) return;
  const rect = anchor.getBoundingClientRect(), pop = document.createElement('div');
  pop.className = 'remark-popover';
  pop.innerHTML = `<textarea class="remark-popover__input" maxlength="500" rows="4" placeholder="请输入备注"></textarea><div class="remark-popover__actions"><button class="btn" type="button" data-remark-action="cancel">取消</button><button class="btn primary" type="button" data-remark-action="confirm">确定</button></div>`;
  document.body.appendChild(pop);
  const width = 330;
  pop.style.width = `${width}px`;
  pop.style.left = `${Math.max(8, Math.min(rect.left - 8, window.innerWidth - width - 8))}px`;
  pop.style.top = `${Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 230))}px`;
  remarkPopover = pop;
  const textarea = pop.querySelector('.remark-popover__input');
  textarea.value = value || '';
  textarea.focus();
  textarea.setSelectionRange(textarea.value.length, textarea.value.length);
  pop.addEventListener('click', event => event.stopPropagation());
  pop.querySelector('[data-remark-action="cancel"]').onclick = closeRemarkPopover;
  pop.querySelector('[data-remark-action="confirm"]').onclick = () => { const next = textarea.value.trim(); closeRemarkPopover(); onSave(next); };
  window.setTimeout(() => { if (remarkPopover === pop) document.addEventListener('click', closeRemarkPopover, { once: true }); }, 0);
}
function buildDetailLayout(targetWidth) {
  const columns = window.PurchaseOrderColumnConfig ? PurchaseOrderColumnConfig.columns('child') : [];
  /* 固定列：二级列表前三列固定，不参与横向滚动 */
  const stickyKeys = new Set();
  columns.slice(0, 3).forEach(column => stickyKeys.add(column.key));
  const lastStickyKey = [...stickyKeys].pop();
  let offset = 0, stickyOffset = 0;
  const layout = columns.map(column => { const sticky = stickyKeys.has(column.key); const entry = { column, sticky, width: column.width, left: stickyOffset }; if (sticky) stickyOffset += column.width; offset += column.width; return entry; });
  /* 传入容器可用宽度时：富余空间按列宽比例分摊到所有列，并重算固定列偏移，明细撑满且固定列不错位（收起/常规模式通用） */
  if (targetWidth && targetWidth > offset && offset > 0) {
    const scale = targetWidth / offset;
    layout.forEach(entry => { entry.width = Math.round(entry.width * scale); });
    let acc = 0; layout.forEach(entry => { if (entry.sticky) { entry.left = acc; acc += entry.width; } });
    offset = layout.reduce((sum, entry) => sum + entry.width, 0);
  }
  return { layout, lastStickyKey, offset };
}
function detailHeadCells(layout, lastStickyKey) { return layout.map(({ column, sticky, width, left }) => `<th class="${column.className || ''}${sticky ? ' is-sticky-col' : ''}${sticky && column.key === lastStickyKey ? ' is-sticky-last' : ''}" style="width:${width ?? column.width}px${sticky ? `;left:${left}px` : ''}">${column.label}${column.key === 'sku' ? batchCopyButton('sku', '复制本页 SKU') : column.key === 'lingxingSku' ? batchCopyButton('lingxingSku', '复制本页领星 SKU') : ''}</th>`).join(''); }
/* 二级明细列宽：列宽由 buildDetailLayout 按容器宽度缩放，渲染后 syncDetailFlexCols 校准；常规/收起模式共用 */
function detailColsMarkup(layout) { return layout.map(({ column, width }) => `<col style="width:${width ?? column.width}px">`).join(''); }
let detailAvail = null;
function syncDetailFlexCols() {
  const poTable = $('.po-table');
  if (!poTable) return;
  if (state.listMode === 'collapsed') {
    /* 收起模式：整表最小宽度取「明细列基准总宽 / 摘要行自然宽度」较大值，避免列少留白、内容多裁剪 */
    const strip = poTable.querySelector('.po-strip');
    const stripNeed = strip ? strip.scrollWidth + 2 : 0;
    const baseNeed = buildDetailLayout().offset + 30;
    poTable.style.minWidth = `${Math.max(baseNeed, stripNeed)}px`;
  } else {
    poTable.style.minWidth = '';
  }
  /* 明细可用宽度 = 表格宽度 - 明细面板左右留白；变化时按新宽度缩放列宽并重渲染一次 */
  const avail = Math.max(Math.round(poTable.getBoundingClientRect().width) - 28, 0);
  if (detailAvail !== avail) { detailAvail = avail; renderTable(); }
}
function renderCollapsedHead(colspan) { const { layout, lastStickyKey, offset } = buildDetailLayout(detailAvail); return `<tr class="po-shared-head"><td colspan="${colspan}"><table class="detail-table detail-head-table" style="width:${offset}px;min-width:${offset}px;table-layout:fixed"><colgroup>${detailColsMarkup(layout)}</colgroup><thead><tr>${detailHeadCells(layout, lastStickyKey)}</tr></thead></table></td></tr>`; }
function renderDetail(row) {
  const { layout, lastStickyKey, offset } = buildDetailLayout(detailAvail);
  const decorateSticky = (html, left, isLast) => html.replace(/^<td([^>]*)>/i, (match, attrs) => {
    let rest = attrs, cls = '', style = '';
    const classMatch = rest.match(/class="([^"]*)"/);
    if (classMatch) { rest = rest.replace(classMatch[0], ''); cls = classMatch[1] + ' '; }
    const styleMatch = rest.match(/style="([^"]*)"/);
    if (styleMatch) { rest = rest.replace(styleMatch[0], ''); style = styleMatch[1]; }
    return `<td${rest} class="${cls}is-sticky-col${isLast ? ' is-sticky-last' : ''}" style="left:${left}px;${style}">`;
  });
  const head = detailHeadCells(layout, lastStickyKey);
  const collapsed = state.listMode === 'collapsed';
  const cols = detailColsMarkup(layout);
  const body = row.items.map(item => `<tr>${layout.map(({ column, sticky, left }) => { const isLast = column.key === lastStickyKey; if (column.key === 'sku') { const cell = `<td class="detail-sku-cell"><span class="sku-thumb">${item.icon}</span><span>${item.sku}</span>${item.firstOrder ? '<span class="po-first-order-tag">首</span>' : ''}${item.urgent ? '<span class="po-urgent-tag">加急</span>' : ''}${copyButton(item.sku, '复制 SKU')}</td>`; return sticky ? decorateSticky(cell, left, isLast) : cell; } const cell = childCellRenderers[column.key] ? childCellRenderers[column.key](item, row) : '<td></td>'; return sticky ? decorateSticky(cell, left, isLast) : cell; }).join('')}</tr>`).join('');
  return `<div class="detail-panel"><div class="detail-scroll"><table class="detail-table" style="width:${offset}px;min-width:${offset}px${collapsed ? ';table-layout:fixed' : ''}"><colgroup>${cols}</colgroup>${collapsed ? '' : `<thead><tr>${head}</tr></thead>`}<tbody>${body}</tbody></table></div></div>`;
}
/* 二级明细单元格：按列配置的 key 输出对应字段。 */
const childCellRenderers = {
  planNo: item => `<td>${item.planNo}</td>`,
  sku: item => `<td class="detail-sku-cell"><span class="sku-thumb">${item.icon}</span><span>${item.sku}</span>${item.firstOrder ? '<span class="po-first-order-tag">首</span>' : ''}${copyButton(item.sku, '复制 SKU')}</td>`,
  name: item => `<td class="detail-left"><span class="detail-name-text">${item.name}</span></td>`,
  purchaseQty: item => `<td>${item.purchaseQty}</td>`,
  receiveQty: item => `<td class="receive-number">${item.receiveQty}</td>`,
  transitQty: item => `<td>${item.transitQty}</td>`,
  unitPrice: item => `<td>${money(item.unitPrice)}</td>`,
  /* 上次采购价：位于采购单价右侧；含税价格在数值后追加「含税」标签，不含税或价格为空时不展示 */
  lastPurchasePrice: item => `<td>${money(item.lastPurchasePrice)}${Number(item.lastPurchasePrice || 0) > 0 && item.lastPurchaseTaxIncluded === '是' ? '<span class="po-tax-included-tag">含税</span>' : ''}</td>`,
  skuAmount: item => `<td>${money(item.purchaseQty * item.unitPrice)}</td>`,
  team: item => `<td>${item.team}</td>`,
  platform: item => `<td>${item.platform}</td>`,
  store: item => `<td>${item.store}</td>`,
  lingxingSku: item => `<td>${item.lingxingSku}${copyButton(item.lingxingSku, '复制领星 SKU')}</td>`,
  sellerSku: item => `<td>${item.sellerSku}</td>`,
  fnsku: item => `<td>${item.fnsku}</td>`,
  supplierItemNo: item => `<td>${item.supplierItemNo}</td>`,
  minOrderQty: item => `<td>${item.minOrderQty}</td>`,
  grossWeight: item => `<td>${Number(item.grossWeight || 0).toFixed(2)}</td>`,
  boxes: item => `<td>${item.boxes}</td>`,
  leadTime: item => `<td>${item.leadTime}</td>`,
  remark: (item, row) => `<td class="detail-remark"><div class="batch-remark"><span class="batch-remark__text" title="${item.remark || '暂无备注'}">${item.remark || '—'}</span><button class="batch-remark__edit detail-remark__edit" type="button" data-remark-order="${row.id}" data-remark-item="${item.id}" aria-label="编辑 SKU ${item.sku} 的备注">${remarkEditIcon}</button></div></td>`
};
function renderLogistics(row) { const current = row.logistics[row.logisticsIndex] || row.logistics[0]; return `<div class="logistics-cell"><div class="logistics-no">物流单号：${current.no}</div><div class="logistics-company">物流公司：${current.company}</div><div class="logistics-dots">${row.logistics.map((item, index) => `<button class="logistics-dot ${index === row.logisticsIndex ? 'active' : ''}" data-action="logistics" data-id="${row.id}" data-index="${index}" aria-label="切换物流 ${index + 1}"></button>`).join('')}</div></div>`; }
function refreshErpPurchaseOrder(row, button) { if (!row || !button) return; button.disabled = true; button.classList.add('is-refreshing'); window.setTimeout(() => { button.disabled = false; button.classList.remove('is-refreshing'); toast(`已刷新${row.erpSource}采购单信息`); }, 450); }
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeRemarkPopover(); closeRemoveReasonPopover(); closeSupplierChangePopover(); closePurchaseDetail(); closePurchaseLog(); closePurchaseReceive(); closePurchaseBatchReceive(); closeReceiveAdjust(); closePurchaseComplete(); closePurchaseAudit(); closeMergeModal(); } });
function detailFields(fields) { return `<div class="purchase-detail-field-grid">${fields.filter(([label]) => !['更新人', '更新时间'].includes(label)).map(([label, value]) => `<div class="purchase-detail-field"><span>${label}</span><b>${value ?? '—'}</b></div>`).join('')}</div>`; }
function purchaseLogs(row) { const logs = [{ type: '新增', content: `创建采购单 ${row.midNo}`, operator: row.creator, time: row.createdAt }, { type: '同步', content: `采购单状态更新为${row.status}`, operator: '系统', time: row.updatedAt }, { type: '编辑', content: '采购单信息更新', operator: row.updatedBy, time: row.updatedAt }]; if (row.auditDecision) logs.splice(1, 0, { type: '审核', content: row.auditReason || `审核${row.auditDecision === 'approve' ? '通过' : '驳回'}`, operator: row.auditOperator || 'Admin', time: row.auditAt || row.updatedAt }); (row.mergeLogs || []).forEach(log => logs.unshift({ type: '合并', content: `合并来源采购单：${log.from.join('、')}；保留本单号 ${row.midNo}`, operator: log.operator, time: log.time })); (row.supplierChanges || []).forEach(change => logs.unshift({ type: '换供应商', content: `${change.sku}：${change.from} → ${change.to}`, operator: change.operator, time: change.time })); (row.autoInboundLogs || []).forEach(log => logs.unshift(log)); (row.changeLogs || []).forEach(log => logs.unshift({ type: '采购变更', content: log.content, operator: log.operator || 'Admin', time: log.time || row.updatedAt })); return logs; }
function renderPurchaseDetailModal(row) { const erpNo = row.erpSource === '易仓' ? row.ecNo : row.lxNo, logs = purchaseLogs(row); return `<div class="purchase-detail-dialog"><header class="purchase-detail-header"><div><h2>采购单详情</h2><span>中台跟踪号：${row.midNo}</span></div><button class="purchase-detail-close" type="button" aria-label="关闭采购单详情">×</button></header><div class="purchase-detail-layout"><main class="purchase-detail-content"><section id="purchase-detail-info" class="purchase-detail-section"><div class="purchase-detail-section-head">采购单信息</div>${detailFields([['中台跟踪号', row.midNo], ['ERP采购单号', `${erpNo}（${row.erpSource}）`], ['采购单状态', `<span class="status-tag status-${row.status === '已完成' ? 'done' : row.status === '已作废' ? 'void' : row.status === '已驳回' ? 'rejected' : 'pending'}">${row.status}</span>`], ['供应商名称', row.supplier], ['供应商代码', row.supplierCode], ['采购仓库', row.warehouse], ['采购负责人', row.purchaseOwner], ['采购主体', row.purchaseSubject], ['结算方式', row.settlement], ['结算币种', row.currency], ['预付比例', `${row.prepayRate}%`], ['是否含税', row.taxIncluded], ['税率', `${row.tax}%`], ['创建人', row.creator], ['创建时间', row.createdAt], ['更新人', row.updatedBy], ['更新时间', row.updatedAt]])}<div class="purchase-detail-remark"><span>备注</span><p>${row.remark || '—'}</p></div></section><section id="purchase-detail-sku" class="purchase-detail-section"><div class="purchase-detail-section-head">采购明细</div>${renderDetail(row)}</section><section id="purchase-detail-receive" class="purchase-detail-section"><div class="purchase-detail-section-head">收货明细</div><div class="purchase-detail-table-wrap"><table class="purchase-detail-record-table"><thead><tr><th>序号</th><th>计划号</th><th>批次号</th><th>SKU</th><th>采购数</th><th>到货数</th><th>收货数量</th><th>在途数</th><th>收货人</th><th>收货时间</th><th>收货备注</th></tr></thead><tbody>${row.items.map((item, index) => `<tr><td>${index + 1}</td><td>${item.planNo}</td><td>${item.batchNo}</td><td>${item.sku}</td><td>${item.purchaseQty}</td><td>${item.arrivedQty}</td><td class="receive-number">${item.receiveQty}</td><td>${item.transitQty}</td><td>${item.receiver}</td><td>${item.receiveDate}</td><td>${item.receiveRemark}</td></tr>`).join('')}</tbody></table></div></section><section id="purchase-detail-logistics" class="purchase-detail-section"><div class="purchase-detail-section-head">物流信息</div><div class="purchase-logistics-list">${row.logistics.map((item, index) => `<div class="purchase-logistics-card"><div><span class="purchase-logistics-index ${index === row.logisticsIndex ? 'active' : ''}">${index + 1}</span><b>物流单号：${item.no}</b></div><span>物流公司：${item.company}</span><span>当前状态：${index === row.logisticsIndex ? '当前物流单' : '备用物流单'}</span></div>`).join('')}</div></section><section id="purchase-detail-money" class="purchase-detail-section"><div class="purchase-detail-section-head">金额与结算</div>${detailFields([['采购金额', money(row.amount)], ['采购总数量', row.purchaseQty], ['收货总金额', money(row.receiveQty * 12)], ['在途总金额', money(row.transitQty * 12)], ['预付金额', money(row.amount * row.prepayRate / 100)], ['采购单税率', `${row.tax}%`], ['含税状态', row.taxIncluded], ['费用合计', money(row.totalFees)], ['结算方式', row.settlement], ['结算币种', row.currency]])}</section><section id="purchase-detail-log" class="purchase-detail-section"><div class="purchase-detail-section-head">操作日志</div><div class="purchase-log-list">${logs.map(log => `<div class="purchase-log-item"><span class="purchase-log-dot"></span><div><b>${log.type}</b><p>${log.content}</p><small>${log.operator} · ${log.time}</small></div></div>`).join('')}</div></section></main><nav class="purchase-detail-anchor"><button class="purchase-detail-anchor-item active" data-detail-target="purchase-detail-info">采购单信息</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-sku">采购明细</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-receive">收货明细</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-logistics">物流信息</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-money">金额与结算</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-log">操作日志</button></nav></div></div>`; }
function renderPurchaseDetailModal(row) { const erpNo = row.erpSource === '易仓' ? row.ecNo : row.lxNo, logs = purchaseLogs(row), receiveRows = receiveDetailRows(row); return `<div class="purchase-detail-dialog"><header class="purchase-detail-header"><div><h2>采购单详情</h2><span>中台跟踪号：${row.midNo}</span></div><button class="purchase-detail-close" type="button" aria-label="关闭采购单详情">×</button></header><div class="purchase-detail-layout"><main class="purchase-detail-content"><section id="purchase-detail-info" class="purchase-detail-section"><div class="purchase-detail-section-head">采购单信息</div>${detailFields([['中台跟踪号', row.midNo], ['ERP采购单号', `${erpNo}（${row.erpSource}）`], ['采购单状态', `<span class="status-tag status-${row.status === '已完成' ? 'done' : row.status === '已作废' ? 'void' : row.status === '已驳回' ? 'rejected' : 'pending'}">${row.status}</span>`], ['供应商名称', row.supplier], ['供应商代码', row.supplierCode], ['采购仓库', row.warehouse], ['采购负责人', row.purchaseOwner], ['采购主体', row.purchaseSubject], ['结算方式', row.settlement], ['结算币种', row.currency], ['预付比例', `${row.prepayRate}%`], ['是否含税', row.taxIncluded], ['税率', `${row.tax}%`], ['创建人', row.creator], ['创建时间', row.createdAt], ['更新人', row.updatedBy], ['更新时间', row.updatedAt]])}<div class="purchase-detail-remark"><span>备注</span><p>${row.remark || '—'}</p></div></section><section id="purchase-detail-sku" class="purchase-detail-section"><div class="purchase-detail-section-head">采购明细</div>${renderDetail(row)}</section><section id="purchase-detail-receive" class="purchase-detail-section"><div class="purchase-detail-section-head">收货明细</div><div class="purchase-detail-table-wrap"><table class="purchase-detail-record-table"><thead><tr><th>序号</th><th>计划号</th><th>批次号</th><th>SKU</th><th>采购数</th><th>到货数</th><th>收货数量</th><th>在途数</th><th>收货人</th><th>收货时间</th><th>收货备注</th></tr></thead><tbody>${receiveRows.length ? receiveRows.map((item, index) => `<tr><td>${index + 1}</td><td>${item.planNo}</td><td>${item.batchNo}</td><td>${item.sku}</td><td>${item.purchaseQty}</td><td>${item.arrivedQty}</td><td class="receive-number">${item.receiveQty}</td><td>${item.transitQty}</td><td>${item.receiver}</td><td>${item.date}</td><td>${item.receiveRemark}</td></tr>`).join('') : '<tr><td colspan="11" class="detail-empty">暂无收货记录</td></tr>'}</tbody></table></div></section><section id="purchase-detail-logistics" class="purchase-detail-section"><div class="purchase-detail-section-head">物流信息</div><div class="purchase-logistics-list">${row.logistics.map((item, index) => `<div class="purchase-logistics-card"><div><span class="purchase-logistics-index ${index === row.logisticsIndex ? 'active' : ''}">${index + 1}</span><b>物流单号：${item.no}</b></div><span>物流公司：${item.company}</span><span>当前状态：${index === row.logisticsIndex ? '当前物流单' : '备用物流单'}</span></div>`).join('')}</div></section><section id="purchase-detail-money" class="purchase-detail-section"><div class="purchase-detail-section-head">金额与结算</div>${detailFields([['采购金额', money(row.amount)], ['采购总数量', row.purchaseQty], ['收货总金额', money(row.receiveQty * 12)], ['在途总金额', money(row.transitQty * 12)], ['预付金额', money(row.amount * row.prepayRate / 100)], ['采购单税率', `${row.tax}%`], ['含税状态', row.taxIncluded], ['费用合计', money(row.totalFees)], ['结算方式', row.settlement], ['结算币种', row.currency]])}</section><section id="purchase-detail-log" class="purchase-detail-section"><div class="purchase-detail-section-head">操作日志</div><div class="purchase-log-list">${logs.map(log => `<div class="purchase-log-item"><span class="purchase-log-dot"></span><div><b>${log.type}</b><p>${log.content}</p><small>${log.operator} · ${log.time}</small></div></div>`).join('')}</div></section></main><nav class="purchase-detail-anchor"><button class="purchase-detail-anchor-item active" data-detail-target="purchase-detail-info">采购单信息</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-sku">采购明细</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-receive">收货明细</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-logistics">物流信息</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-money">金额与结算</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-log">操作日志</button></nav></div></div>`; }
function renderPurchaseDetailModal(row) { const erpNo = row.erpSource === '易仓' ? row.ecNo : row.lxNo, receiveRows = receiveDetailRows(row); return `<div class="purchase-detail-dialog"><header class="purchase-detail-header"><div><h2>采购单详情</h2><span>中台跟踪号：${row.midNo}</span></div><button class="purchase-detail-close" type="button" aria-label="关闭采购单详情">×</button></header><div class="purchase-detail-layout"><main class="purchase-detail-content"><section id="purchase-detail-info" class="purchase-detail-section"><div class="purchase-detail-section-head">采购单信息</div>${detailFields([['中台跟踪号', row.midNo], ['ERP采购单号', `${erpNo}（${row.erpSource}）`], ['采购单状态', `<span class="status-tag status-${row.status === '已完成' ? 'done' : row.status === '已作废' ? 'void' : row.status === '已驳回' ? 'rejected' : 'pending'}">${row.status}</span>`], ['供应商名称', row.supplier], ['供应商代码', row.supplierCode], ['采购仓库', row.warehouse], ['采购负责人', row.purchaseOwner], ['采购主体', row.purchaseSubject], ['结算方式', row.settlement], ['结算币种', row.currency], ['预付比例', `${row.prepayRate}%`], ['是否含税', row.taxIncluded], ['税率', `${row.tax}%`], ['创建人', row.creator], ['创建时间', row.createdAt], ['更新人', row.updatedBy], ['更新时间', row.updatedAt]])}<div class="purchase-detail-remark"><span>备注</span><p>${row.remark || '—'}</p></div></section><section id="purchase-detail-sku" class="purchase-detail-section"><div class="purchase-detail-section-head">采购明细</div>${renderDetail(row)}</section><section id="purchase-detail-receive" class="purchase-detail-section"><div class="purchase-detail-section-head">收货明细</div><div class="purchase-detail-table-wrap"><table class="purchase-detail-record-table"><thead><tr><th>序号</th><th>计划号</th><th>批次号</th><th>SKU</th><th>采购数</th><th>收货数量</th><th>分摊费用类型</th><th>在途数</th><th>收货人</th><th>收货时间</th><th>收货备注</th><th>是否提货收货</th></tr></thead><tbody>${receiveRows.length ? receiveRows.map((item, index) => `<tr><td>${index + 1}</td><td>${item.planNo}</td><td>${item.batchNo}</td><td>${item.sku}</td><td>${item.purchaseQty}</td><td class="receive-number">${item.receiveQty}</td><td><span class="expense-type-list">${allocationTypes(index).map(type => `<span class="expense-type-tag">${type}</span>`).join('')}</span></td><td>${item.transitQty}</td><td>${item.receiver}</td><td>${item.date}</td><td>${item.receiveRemark}</td><td>${item.isPickupReceive ? '<span class="status-tag status-done">是</span>' : '<span style="color:#909399">否</span>'}</td></tr>`).join('') : '<tr><td colspan="12" class="detail-empty">暂无收货记录</td></tr>'}</tbody></table></div></section></main><nav class="purchase-detail-anchor"><button class="purchase-detail-anchor-item active" data-detail-target="purchase-detail-info">采购单信息</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-sku">采购明细</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-receive">收货明细</button></nav></div></div>`; }
function closePurchaseDetail() { const modal = $('#purchaseDetailModal'); modal.hidden = true; }
function renderReceiveAdjustModal(row) { const pending = Math.max(row.purchaseQty - row.receiveQty, 0); return `<div class="receive-adjust-dialog"><header class="receive-adjust-header"><div><h2>修改收货数量</h2><span>采购单：${row.midNo}</span></div><button class="receive-adjust-close" type="button" aria-label="关闭修改收货数量">×</button></header><div class="receive-adjust-body"><div class="receive-adjust-summary"><div><span>SKU数量</span><b>${row.items.length}</b></div><div><span>采购总数</span><b>${row.purchaseQty}</b></div><div><span>当前收货数</span><b>${row.receiveQty}</b></div><div><span>在途数</span><b>${row.transitQty}</b></div><div><span>待收数</span><b>${pending}</b></div></div><div class="receive-adjust-alert">调整后的收货数量不能超过对应 SKU 的采购数，确认后会同步更新采购单汇总数据并写入操作日志。</div><div class="receive-adjust-table-wrap"><table class="receive-adjust-table"><thead><tr><th>序号</th><th>SKU / 品名</th><th>采购数</th><th>当前收货数量</th><th>到货数</th><th>在途数</th><th>调整后收货数量</th></tr></thead><tbody>${row.items.map((item, index) => `<tr><td>${index + 1}</td><td class="receive-adjust-product">${itemNameCell(item)}<div class="receive-adjust-sku">${item.sku}</div></td><td>${item.purchaseQty}</td><td>${item.receiveQty}</td><td>${item.arrivedQty}</td><td>${item.transitQty}</td><td><input class="receive-adjust-input" type="number" min="0" max="${item.purchaseQty}" step="1" value="${item.receiveQty}" data-item-id="${item.id}"><div class="receive-adjust-row-error"></div></td></tr>`).join('')}</tbody></table></div><div class="receive-adjust-form"><label>调整原因 <em>*</em></label><select class="receive-adjust-reason"><option value="">请选择调整原因</option><option>录入错误</option><option>仓库复核后数量不一致</option><option>接口同步数据修正</option><option>少收已确认</option><option>其他</option></select><label>备注（选填）</label><textarea class="receive-adjust-remark" rows="3" maxlength="300" placeholder="请输入调整说明；选择“其他”时必填"></textarea><div class="receive-adjust-form-error"></div></div></div><footer class="receive-adjust-footer"><span>修改后将重新计算采购单收货汇总</span><div><button class="btn" data-receive-adjust-action="cancel">取消</button><button class="btn primary" data-receive-adjust-action="confirm">确认调整</button></div></footer></div>`; }
function closeReceiveAdjust() { const modal = $('#receiveAdjustModal'); modal.hidden = true; }
function openReceiveAdjust(row) { const modal = $('#receiveAdjustModal'); modal.innerHTML = renderReceiveAdjustModal(row); modal.hidden = false; modal.querySelector('.receive-adjust-close').onclick = closeReceiveAdjust; modal.onclick = event => { if (event.target === modal) closeReceiveAdjust(); }; modal.querySelector('[data-receive-adjust-action="cancel"]').onclick = closeReceiveAdjust; modal.querySelectorAll('.receive-adjust-input').forEach(input => input.oninput = () => { const value = Number(input.value), max = Number(input.max), error = input.parentElement.querySelector('.receive-adjust-row-error'); error.textContent = !Number.isInteger(value) || value < 0 ? '请输入不小于 0 的整数' : value > max ? `不能超过采购数 ${max}` : ''; }); modal.querySelectorAll('.copy-btn').forEach(button => button.onclick = event => { event.stopPropagation(); copyValue(button.dataset.copy); }); modal.querySelector('[data-receive-adjust-action="confirm"]').onclick = async () => { const reason = modal.querySelector('.receive-adjust-reason').value, remark = modal.querySelector('.receive-adjust-remark').value.trim(), formError = modal.querySelector('.receive-adjust-form-error'), inputs = [...modal.querySelectorAll('.receive-adjust-input')]; formError.textContent = ''; let invalid = false; const changes = []; inputs.forEach(input => { const value = Number(input.value), max = Number(input.max), error = input.parentElement.querySelector('.receive-adjust-row-error'); error.textContent = !Number.isInteger(value) || value < 0 ? '请输入不小于 0 的整数' : value > max ? `不能超过采购数 ${max}` : ''; if (error.textContent) { invalid = true; return; } const item = row.items.find(item => item.id === input.dataset.itemId); if (item && value !== Number(item.receiveQty)) changes.push({ item, value }); }); if (invalid) return; if (!changes.length) { formError.textContent = '请至少调整一个 SKU 的收货数量'; return; } if (!reason) { formError.textContent = '请选择调整原因'; return; } if (reason === '其他' && !remark) { formError.textContent = '选择“其他”时请填写备注'; return; } if (!(await askConfirm(`确认调整 ${row.midNo} 的收货数量吗？本次将调整 ${changes.length} 个 SKU。`, '确认数量调整', '确认调整'))) return; changes.forEach(({ item, value }) => { item.receiveQty = value; }); row.receiveQty = row.items.reduce((sum, item) => sum + Number(item.receiveQty || 0), 0); if (row.receiveQty >= row.purchaseQty) row.status = '已完成'; else if (row.status === '已完成') row.status = '待收货'; row.updatedBy = 'Admin'; row.updatedAt = '2026-09-03 16:40'; closeReceiveAdjust(); renderTabs(); renderTable(); toast(`收货数量调整成功，原因：${reason}`); }; }
function closePurchaseReceive() { const modal = $('#purchaseReceiveModal'); modal.hidden = true; }
function purchaseReceiveRows(row) { return row.items.map((item, index) => ({ ...item, index, remain: Math.max(Number(item.arrivedQty || 0) - Number(item.receiveQty || 0), 0) })); }
function renderPurchaseReceiveModal(row) { const rows = purchaseReceiveRows(row), available = rows.filter(item => item.remain > 0), arrived = rows.reduce((sum, item) => sum + Number(item.arrivedQty || 0), 0), received = rows.reduce((sum, item) => sum + Number(item.receiveQty || 0), 0); return `<div class="purchase-receive-dialog"><header class="purchase-receive-header"><div><h2>收货</h2><span>采购单：${row.midNo}</span></div><button class="purchase-receive-close" type="button" aria-label="关闭收货弹窗">×</button></header><div class="purchase-receive-body"><div class="purchase-receive-summary"><div><span>采购单状态</span><b><span class="status-tag status-${row.status === '已完成' ? 'done' : row.status === '已作废' ? 'void' : row.status === '已驳回' ? 'rejected' : 'pending'}">${row.status}</span></b></div><div><span>SKU数量</span><b>${row.items.length}</b></div><div><span>累计到货</span><b>${arrived}</b></div><div><span>累计收货</span><b>${received}</b></div><div><span>剩余可收</span><b data-receive-summary="available">${available.reduce((sum, item) => sum + item.remain, 0)}</b></div></div><div class="purchase-receive-toolbar"><div><b>SKU 收货明细</b><span>仅填写本次收货数量</span></div><button class="btn" data-purchase-receive-action="fill">按剩余可收数量填充</button></div><div class="purchase-receive-table-wrap"><table class="purchase-receive-table"><thead><tr><th><input class="purchase-receive-select-all" type="checkbox" ${available.length ? 'checked' : ''} ${available.length ? '' : 'disabled'} aria-label="全选可收货 SKU"></th><th>SKU</th><th>品名</th><th>计划号</th><th>到货数</th><th>累计收货</th><th>剩余可收</th><th>本次收货数量</th></tr></thead><tbody>${rows.map(item => `<tr class="${item.remain ? '' : 'is-received'}"><td><input class="purchase-receive-select" type="checkbox" data-item-id="${item.id}" ${item.remain ? 'checked' : ''} ${item.remain ? '' : 'disabled'} aria-label="选择 ${item.sku}"></td><td>${item.sku}</td><td class="purchase-receive-product"><span class="thumb">${item.icon}</span><span>${item.name}</span></td><td>${item.planNo}</td><td>${item.arrivedQty}</td><td>${item.receiveQty}</td><td>${item.remain}</td><td><input class="purchase-receive-input" type="number" min="1" max="${item.remain}" step="1" data-item-id="${item.id}" placeholder="请输入" ${item.remain ? '' : 'disabled'}><div class="purchase-receive-row-error"></div></td></tr>`).join('')}</tbody></table></div></div><footer class="purchase-receive-footer"><div class="purchase-receive-result">已选 <b data-receive-summary="selected">${available.length}</b> 个 SKU · 本次收货 <b data-receive-summary="thisQty">0</b> · 收货后剩余 <b data-receive-summary="afterRemaining">${available.reduce((sum, item) => sum + item.remain, 0)}</b> · 提交后状态 <span class="status-tag status-pending" data-receive-summary="nextStatus">—</span></div><div><button class="btn" data-purchase-receive-action="cancel">取消</button><button class="btn primary" data-purchase-receive-action="confirm">确认收货</button></div></footer></div>`; }
function syncPurchaseReceiveDialog(modal) { const selects = [...modal.querySelectorAll('.purchase-receive-select')], inputs = [...modal.querySelectorAll('.purchase-receive-input')], selected = selects.filter(input => input.checked), available = inputs.reduce((sum, input) => sum + Number(input.max || 0), 0), thisQty = selected.reduce((sum, select) => { const input = modal.querySelector(`.purchase-receive-input[data-item-id="${select.dataset.itemId}"]`); return sum + Number(input?.value || 0); }, 0), afterRemaining = Math.max(available - thisQty, 0), nextStatus = thisQty <= 0 ? '—' : afterRemaining === 0 ? '已完成' : '待收货'; modal.querySelector('[data-receive-summary="selected"]').textContent = selected.length; modal.querySelector('[data-receive-summary="thisQty"]').textContent = thisQty; modal.querySelector('[data-receive-summary="afterRemaining"]').textContent = afterRemaining; const status = modal.querySelector('[data-receive-summary="nextStatus"]'); status.textContent = nextStatus; status.className = `status-tag status-${nextStatus === '已完成' ? 'done' : 'pending'}`; }
function openPurchaseReceive(row) { if (row && row.hasPendingChange) { toast(`该采购单存在待审核的变更单${row.pendingChangeId ? `（${row.pendingChangeId}）` : ''}，暂不可收货`, 'error'); return; } const modal = $('#purchaseReceiveModal'), rows = purchaseReceiveRows(row); if (!rows.some(item => item.remain > 0)) { toast('当前采购单暂无可收货数量', 'error'); return; } modal.innerHTML = renderPurchaseReceiveModal(row); modal.hidden = false; const selects = [...modal.querySelectorAll('.purchase-receive-select')], inputs = [...modal.querySelectorAll('.purchase-receive-input')]; modal.querySelector('.purchase-receive-close').onclick = closePurchaseReceive; modal.onclick = event => { if (event.target === modal) closePurchaseReceive(); }; modal.querySelector('[data-purchase-receive-action="cancel"]').onclick = closePurchaseReceive; modal.querySelector('[data-purchase-receive-action="fill"]').onclick = () => { const selected = selects.filter(input => input.checked); if (!selected.length) { toast('请先勾选需要收货的 SKU', 'error'); return; } selected.forEach(select => { const input = modal.querySelector(`.purchase-receive-input[data-item-id="${select.dataset.itemId}"]`); if (input) input.value = input.max; }); syncPurchaseReceiveDialog(modal); toast('已按剩余可收数量填充'); }; modal.querySelector('.purchase-receive-select-all').onchange = event => { selects.forEach(select => { if (!select.disabled) { select.checked = event.target.checked; const input = modal.querySelector(`.purchase-receive-input[data-item-id="${select.dataset.itemId}"]`); if (input) input.disabled = !select.checked; } }); syncPurchaseReceiveDialog(modal); }; selects.forEach(select => select.onchange = () => { const input = modal.querySelector(`.purchase-receive-input[data-item-id="${select.dataset.itemId}"]`); if (input) { input.disabled = !select.checked; if (!select.checked) input.value = ''; } syncPurchaseReceiveDialog(modal); }); inputs.forEach(input => input.oninput = () => { const value = Number(input.value), max = Number(input.max), error = input.parentElement.querySelector('.purchase-receive-row-error'); error.textContent = input.value && !Number.isInteger(value) ? '请输入正整数' : value > max ? `不能超过剩余可收数量 ${max}` : value < 1 && input.value ? '请输入大于 0 的整数' : ''; syncPurchaseReceiveDialog(modal); }); modal.querySelectorAll('.copy-btn').forEach(button => button.onclick = event => { event.stopPropagation(); copyValue(button.dataset.copy); }); modal.querySelector('[data-purchase-receive-action="confirm"]').onclick = async () => { const formRows = selects.filter(select => select.checked).map(select => { const input = modal.querySelector(`.purchase-receive-input[data-item-id="${select.dataset.itemId}"]`), item = rows.find(rowItem => rowItem.id === select.dataset.itemId), value = Number(input?.value), error = input?.parentElement.querySelector('.purchase-receive-row-error'); if (error) error.textContent = !Number.isInteger(value) || value < 1 ? '请输入正整数' : value > Number(input.max) ? `不能超过剩余可收数量 ${input.max}` : ''; return { item, value, error }; }); if (!formRows.length) { toast('请至少选择一个 SKU', 'error'); return; } if (formRows.some(entry => entry.error?.textContent)) return; if (!(await askConfirm(`本次共收货 ${formRows.reduce((sum, entry) => sum + entry.value, 0)} 件，确认提交吗？`, '确认收货', '确认收货'))) return; const now = '2026-09-03 16:40'; formRows.forEach(({ item, value }) => { item.receiveQty = Number(item.receiveQty || 0) + value; item.receiveDate = now.slice(0, 10); item.receiver = 'Admin'; item.receiveRemark = '已确认收货'; item.receiveBatches = Array.isArray(item.receiveBatches) ? item.receiveBatches : []; item.receiveBatches.push({ batchNo: `SH${Date.now()}-${item.id.replace('line-', '')}`, quantity: value, receiver: item.receiver, date: item.receiveDate, remark: item.receiveRemark }); }); row.receiveQty = row.items.reduce((sum, item) => sum + Number(item.receiveQty || 0), 0); row.pendingQty = Math.max(row.purchaseQty - row.receiveQty, 0); row.status = row.receiveQty >= row.purchaseQty ? '已完成' : '待收货'; row.receiveDate = now.slice(0, 10); row.updatedBy = 'Admin'; row.updatedAt = now; closePurchaseReceive(); renderTabs(); renderTable(); toast(`收货成功，本次收货 ${formRows.reduce((sum, entry) => sum + entry.value, 0)} 件`); }; syncPurchaseReceiveDialog(modal); }
/* 结束到货：仅待到齐标签下可用；列出未收完的 SKU，勾选确认后在途数量清零 */
function closePurchaseFinish() { const modal = $('#purchaseFinishModal'); modal.hidden = true; }
function finishArrivalRows(row) { return row.items.filter(item => Number(item.receiveQty || 0) < Number(item.purchaseQty || 0)).map(item => ({ ...item, shortQty: Math.max(Number(item.purchaseQty || 0) - Number(item.receiveQty || 0), 0) })); }
function renderPurchaseFinishModal(row) { const rows = finishArrivalRows(row), inTransit = rows.reduce((sum, item) => sum + Number(item.transitQty || 0), 0); return `<div class="purchase-receive-dialog"><header class="purchase-receive-header"><div><h2>结束到货</h2><span>采购单：${row.midNo} · 勾选 SKU 确认后，对应在途数量将清零</span></div><button class="purchase-receive-close" type="button" aria-label="关闭结束到货弹窗">×</button></header><div class="purchase-receive-body"><div class="purchase-receive-summary"><div><span>采购单状态</span><b><span class="status-tag status-pending">${row.status}</span></b></div><div><span>未收完 SKU</span><b>${rows.length}</b></div><div><span>未收数量</span><b>${rows.reduce((sum, item) => sum + item.shortQty, 0)}</b></div><div><span>在途数量</span><b>${inTransit}</b></div></div><div class="purchase-receive-table-wrap"><table class="purchase-receive-table"><thead><tr><th><input class="purchase-finish-select-all" type="checkbox" aria-label="全选未收完 SKU"></th><th>SKU</th><th>品名</th><th>计划号</th><th>采购数</th><th>累计收货</th><th>未收数量</th><th>在途数量</th></tr></thead><tbody>${rows.map(item => `<tr><td><input class="purchase-finish-select" type="checkbox" data-item-id="${item.id}" aria-label="选择 ${item.sku}"></td><td>${item.sku}</td><td class="purchase-receive-product"><span class="thumb">${item.icon}</span><span>${item.name}</span></td><td>${item.planNo}</td><td>${item.purchaseQty}</td><td>${item.receiveQty}</td><td>${item.shortQty}</td><td>${item.transitQty}</td></tr>`).join('')}</tbody></table></div></div><footer class="purchase-receive-footer"><div class="purchase-receive-result">已选 <b data-finish-summary="selected">0</b> 个 SKU · 确认后在途清零 <b data-finish-summary="transit">0</b> 件</div><div><button class="btn" data-purchase-finish-action="cancel">取消</button><button class="btn primary" data-purchase-finish-action="confirm">确认结束到货</button></div></footer></div>`; }
function openPurchaseFinish(row) {
  const modal = $('#purchaseFinishModal'), rows = finishArrivalRows(row);
  if (!rows.length) { toast('该采购单所有 SKU 均已收齐，无需结束到货', 'error'); return; }
  modal.innerHTML = renderPurchaseFinishModal(row); normalizePurchaseLabels(modal); modal.hidden = false;
  const selects = [...modal.querySelectorAll('.purchase-finish-select')], sync = () => { const selected = selects.filter(input => input.checked); modal.querySelector('[data-finish-summary="selected"]').textContent = selected.length; modal.querySelector('[data-finish-summary="transit"]').textContent = selected.reduce((sum, select) => sum + Number(row.items.find(item => item.id === select.dataset.itemId)?.transitQty || 0), 0); };
  modal.querySelector('.purchase-receive-close').onclick = closePurchaseFinish;
  modal.onclick = event => { if (event.target === modal) closePurchaseFinish(); };
  modal.querySelector('[data-purchase-finish-action="cancel"]').onclick = closePurchaseFinish;
  modal.querySelector('.purchase-finish-select-all').onchange = event => { selects.forEach(select => select.checked = event.target.checked); sync(); };
  selects.forEach(select => select.onchange = sync);
  modal.querySelector('[data-purchase-finish-action="confirm"]').onclick = async () => {
    const selected = selects.filter(input => input.checked);
    if (!selected.length) { toast('请至少勾选一个 SKU', 'error'); return; }
    if (!(await askConfirm(`确认结束到货吗？选中的 ${selected.length} 个 SKU 在途数量将清零，后续不再等待到货。`, '确认结束到货', '确认结束'))) return;
    const now = '2026-09-03 16:40';
    selected.forEach(select => { const item = row.items.find(item => item.id === select.dataset.itemId); if (item) item.transitQty = 0; });
    row.transitQty = row.items.reduce((sum, item) => sum + Number(item.transitQty || 0), 0);
    row.updatedBy = 'Admin'; row.updatedAt = now;
    closePurchaseFinish(); renderTabs(); renderTable(); toast(`结束到货成功，${selected.length} 个 SKU 在途数量已清零`);
  };
  sync();
}
function closePurchaseBatchReceive() { const modal = $('#purchaseBatchReceiveModal'); modal.hidden = true; }
function batchPurchaseReceiveRows(rows) { return rows.flatMap(order => order.items.map(item => ({ orderId: order.id, orderNo: order.midNo, itemId: item.id, sku: item.sku, name: item.name, icon: item.icon, purchaseQty: Number(item.purchaseQty || 0), receiveQty: Number(item.receiveQty || 0), remain: Math.max(0, Math.min(Number(item.arrivedQty || 0) - Number(item.receiveQty || 0), Number(item.purchaseQty || 0) - Number(item.receiveQty || 0))) }))); }
function renderPurchaseBatchReceiveModal(orders, rows) { const orderById = new Map(orders.map(order => [order.id, order])); let previousOrderId = ''; const body = rows.map((item, index) => { const order = orderById.get(item.orderId), group = previousOrderId !== item.orderId; previousOrderId = item.orderId; return `${group ? `<tr class="purchase-batch-order-row"><td colspan="7"><b>采购单：${order.midNo}</b><span class="status-tag status-${order.status === '部分收货' ? 'partial' : 'pending'}">${order.status}</span><span>剩余可收 ${Math.max(order.purchaseQty - order.receiveQty, 0)} 件</span></td></tr>` : ''}<tr class="${item.remain ? '' : 'is-unavailable'}"><td>${item.orderNo}</td><td>${item.sku}</td><td class="purchase-batch-product"><span class="thumb">${item.icon}</span><span>${item.name}</span></td><td>${item.purchaseQty}</td><td>${item.receiveQty}</td><td>${item.remain}</td><td><input class="purchase-batch-input" type="number" min="0" max="${item.remain}" step="1" data-row-index="${index}" placeholder="请输入" ${item.remain ? '' : 'disabled'}><div class="purchase-batch-row-error"></div></td></tr>`; }).join(''); return `<div class="purchase-batch-dialog"><header class="purchase-batch-header"><div><h2>批量收货</h2><span>仅支持待收货、部分收货状态，仅展示剩余可收大于 0 的SKU</span></div><button class="purchase-batch-close" type="button" aria-label="关闭批量收货">×</button></header><div class="purchase-batch-body"><div class="purchase-batch-alert">请按采购单分别核对收货数量；本次可收数量不超过累计到货数量和采购剩余数量。</div><div class="purchase-batch-toolbar"><b>收货明细</b><button class="btn" type="button" data-batch-receive-action="fill">按剩余可收数量填充</button></div><div class="purchase-batch-table-wrap"><table class="purchase-batch-table"><thead><tr><th>采购单号</th><th>SKU</th><th>品名</th><th>采购数量</th><th>累计收货</th><th>剩余可收</th><th>本次收货数量</th></tr></thead><tbody>${body || '<tr><td colspan="7" class="purchase-batch-empty">没有可收货的明细</td></tr>'}</tbody></table></div></div><footer class="purchase-batch-footer"><span>涉及采购单 <b data-batch-summary="orders">${orders.length}</b> 张 · SKU <b data-batch-summary="skus">0</b> 个 · 本次收货 <b data-batch-summary="qty">0</b> 件</span><div><button class="btn" type="button" data-batch-receive-action="cancel">取消</button><button class="btn primary" type="button" data-batch-receive-action="submit">确认收货</button></div></footer></div>`; }
function syncPurchaseBatchReceive(modal) {
  const visibleRows = [...modal.querySelectorAll('.purchase-batch-item-row:not([hidden])')];
  const inputs = visibleRows.map(row => row.querySelector('.purchase-batch-input')).filter(Boolean);
  const qtyInputs = inputs.filter(input => Number(input.value) > 0);
  const qty = qtyInputs.reduce((sum, input) => sum + Number(input.value || 0), 0);
  const purchaseQty = visibleRows.reduce((sum, row) => sum + Number(row.dataset.purchaseQty || 0), 0);
  const receivedQty = visibleRows.reduce((sum, row) => sum + Number(row.dataset.receiveQty || 0), 0);
  const remainingQty = visibleRows.reduce((sum, row) => sum + Number(row.dataset.remainQty || 0), 0);
  const orderCount = new Set(visibleRows.map(row => row.dataset.orderId).filter(Boolean)).size;
  const summaryValues = { orders: orderCount, skus: qtyInputs.length, qty, afterRemaining: Math.max(0, remainingQty - qty) };
  Object.entries(summaryValues).forEach(([key, value]) => { const target = modal.querySelector(`[data-batch-summary="${key}"]`); if (target) target.textContent = value; });
  const totalValues = { purchase: purchaseQty, received: receivedQty, remaining: remainingQty, current: qty };
  Object.entries(totalValues).forEach(([key, value]) => { const target = modal.querySelector(`[data-batch-total="${key}"]`); if (target) target.textContent = value; });
}
function openPurchaseBatchReceive() { const eligibleOrders = purchaseOrders.filter(row => ['待收货', '部分收货'].includes(row.status) && !row.hasPendingChange); const modal = $('#purchaseBatchReceiveModal'), rows = batchPurchaseReceiveRows(eligibleOrders); modal.innerHTML = renderPurchaseBatchReceiveModal(eligibleOrders, rows); modal.hidden = false; modal.querySelector('.purchase-batch-close').onclick = closePurchaseBatchReceive; modal.onclick = event => { if (event.target === modal) closePurchaseBatchReceive(); }; modal.querySelector('[data-batch-receive-action="cancel"]').onclick = closePurchaseBatchReceive; const inputs = [...modal.querySelectorAll('.purchase-batch-input')]; inputs.forEach(input => input.oninput = () => { const value = Number(input.value), max = Number(input.max), error = input.parentElement.querySelector('.purchase-batch-row-error'); error.textContent = input.value && (!Number.isInteger(value) || value < 0) ? '请输入不小于 0 的整数' : value > max ? `不能超过剩余可收数量 ${max}` : ''; syncPurchaseBatchReceive(modal); }); modal.querySelector('[data-batch-receive-action="fill"]').onclick = () => { inputs.forEach(input => { if (!input.disabled) input.value = input.max; }); syncPurchaseBatchReceive(modal); toast('已按剩余可收数量填充'); }; modal.querySelector('[data-batch-receive-action="submit"]').onclick = async () => { let invalidInput = false; const entries = inputs.map(input => { const max = Number(input.max), error = input.parentElement.querySelector('.purchase-batch-row-error'), hidden = input.closest('tr').hidden; if (input.disabled || hidden) { error.textContent = ''; return { row: rows[Number(input.dataset.rowIndex)], value: 0 }; } const empty = input.value === '', value = empty ? 0 : Number(input.value); error.textContent = empty ? '请填写本次收货数量' : !Number.isInteger(value) || value < 0 ? '请输入不小于 0 的整数' : value > max ? `不能超过剩余可收数量 ${max}` : ''; if (error.textContent) invalidInput = true; return { row: rows[Number(input.dataset.rowIndex)], value }; }).filter(entry => entry.value > 0); if (invalidInput) return; if (!entries.length) { toast('请至少填写一条本次收货数量', 'error'); return; } const affectedOrders = [...new Set(entries.map(entry => entry.row.orderId))]; const totalQty = entries.reduce((sum, entry) => sum + entry.value, 0); if (!(await askConfirm(`本次将收货 ${affectedOrders.length} 张采购单、${entries.length} 个 SKU，共 ${totalQty} 件，确认提交吗？`, '确认批量收货', '确认收货'))) return; const now = new Date().toISOString().slice(0, 16).replace('T', ' '), failed = []; for (const orderId of affectedOrders) { const order = purchaseOrders.find(row => row.id === orderId); try { entries.filter(entry => entry.row.orderId === orderId).forEach(({ row, value }) => { const item = order.items.find(line => line.id === row.itemId); if (!item) throw new Error('采购明细不存在'); item.receiveQty = Number(item.receiveQty || 0) + value; item.transitQty = Math.max(0, Number(item.transitQty || 0) - value); item.receiveDate = now.slice(0, 10); item.receiver = 'Admin'; item.receiveRemark = '批量收货'; item.receiveBatches = Array.isArray(item.receiveBatches) ? item.receiveBatches : []; item.receiveBatches.push({ batchNo: `SH${Date.now()}-${item.id.replace('line-', '')}`, quantity: value, receiver: item.receiver, date: item.receiveDate, remark: item.receiveRemark }); }); order.receiveQty = order.items.reduce((sum, item) => sum + Number(item.receiveQty || 0), 0); order.pendingQty = Math.max(order.purchaseQty - order.receiveQty, 0); order.transitQty = order.items.reduce((sum, item) => sum + Number(item.transitQty || 0), 0); order.status = order.receiveQty >= order.purchaseQty ? '已完成' : order.receiveQty > 0 ? '部分收货' : '待收货'; order.receiveDate = now.slice(0, 10); order.updatedBy = 'Admin'; order.updatedAt = now; } catch (error) { failed.push({ order, error }); } } if (failed.length) { const failedIds = new Set(failed.map(entry => entry.order.id)); const remainingOrders = eligibleOrders.filter(order => failedIds.has(order.id)); const remainingRows = rows.filter(row => failedIds.has(row.orderId)); modal.innerHTML = renderPurchaseBatchReceiveModal(remainingOrders, remainingRows); modal.hidden = false; toast(`部分采购单收货失败：${failed.map(entry => entry.order.midNo).join('、')}，请核对后重试`, 'error'); return; } closePurchaseBatchReceive(); state.selected.clear(); renderTabs(); renderTable(); toast(`批量收货成功，共 ${affectedOrders.length} 张采购单、${totalQty} 件`); }; syncPurchaseBatchReceive(modal); }
function closePurchaseComplete() { const modal = $('#purchaseCompleteModal'); modal.hidden = true; }
function renderPurchaseCompleteModal(row) { const unreceived = Math.max(row.purchaseQty - row.receiveQty, 0); return `<div class="purchase-complete-dialog"><header class="purchase-complete-header"><div><h2>手动完成</h2><span>采购单：${row.midNo}</span></div><button class="purchase-complete-close" type="button" aria-label="关闭手动完成弹窗">×</button></header><div class="purchase-complete-body"><div class="purchase-complete-summary"><div><span>采购单状态</span><b><span class="status-tag status-pending">${row.status}</span></b></div><div><span>采购总数</span><b>${row.purchaseQty}</b></div><div><span>已收数量</span><b>${row.receiveQty}</b></div><div><span>未收数量</span><b>${unreceived}</b></div></div><div class="purchase-complete-alert">手动完成后，未收数量将不再进入待收货处理，请确认已核实差异并填写完结原因。</div><div class="purchase-complete-form"><label>完结原因 <em>*</em></label><select class="purchase-complete-reason"><option value="">请选择完结原因</option><option>货物丢失</option><option>货物损坏</option><option>业务取消</option><option>其他</option></select><label>备注（选填）</label><textarea class="purchase-complete-remark" rows="3" maxlength="300" placeholder="请输入备注（选填）"></textarea><div class="purchase-complete-error"></div></div></div><footer class="purchase-complete-footer"><button class="btn" data-purchase-complete-action="cancel">取消</button><button class="btn primary" data-purchase-complete-action="confirm">确认完结</button></footer></div>`; }
function openPurchaseComplete(row) { if (row.status !== '部分收货') { toast('当前状态不允许手动完成', 'error'); return; } const modal = $('#purchaseCompleteModal'); modal.innerHTML = renderPurchaseCompleteModal(row); modal.hidden = false; modal.querySelector('.purchase-complete-close').onclick = closePurchaseComplete; modal.onclick = event => { if (event.target === modal) closePurchaseComplete(); }; modal.querySelector('[data-purchase-complete-action="cancel"]').onclick = closePurchaseComplete; modal.querySelector('[data-purchase-complete-action="confirm"]').onclick = async () => { const reason = modal.querySelector('.purchase-complete-reason').value, error = modal.querySelector('.purchase-complete-error'); if (!reason) { error.textContent = '请选择完结原因'; return; } if (!(await askConfirm(`确认将采购单 ${row.midNo} 手动完成吗？未收数量 ${Math.max(row.purchaseQty - row.receiveQty, 0)} 将不再继续收货。`, '手动完结确认', '确认完结'))) return; const now = '2026-09-03 16:40'; row.status = '已完成'; row.pendingQty = 0; row.updatedBy = 'Admin'; row.updatedAt = now; closePurchaseComplete(); renderTabs(); renderTable(); toast(`采购单 ${row.midNo} 已手动完成`); }; }
function syncPurchaseDetailAnchor() { const modal = $('#purchaseDetailModal'), content = modal.querySelector('.purchase-detail-content'), buttons = [...modal.querySelectorAll('[data-detail-target]')]; let active = buttons[0]?.dataset.detailTarget; buttons.forEach(button => { const section = modal.querySelector(`#${button.dataset.detailTarget}`); if (section && section.offsetTop - content.scrollTop <= 90) active = button.dataset.detailTarget; }); buttons.forEach(button => button.classList.toggle('active', button.dataset.detailTarget === active)); }
function openPurchaseDetail(row) { const modal = $('#purchaseDetailModal'); modal.innerHTML = renderPurchaseDetailModal(row); modal.hidden = false; modal.querySelector('.purchase-detail-close').onclick = closePurchaseDetail; modal.onclick = event => { if (event.target === modal) closePurchaseDetail(); }; const content = modal.querySelector('.purchase-detail-content'); modal.querySelectorAll('[data-detail-target]').forEach(button => button.onclick = () => { const section = modal.querySelector(`#${button.dataset.detailTarget}`); if (section) content.scrollTo({ top: section.offsetTop - 12, behavior: 'smooth' }); }); content.onscroll = syncPurchaseDetailAnchor; modal.querySelectorAll('.copy-btn').forEach(button => button.onclick = event => { event.stopPropagation(); copyValue(button.dataset.copy); }); syncPurchaseDetailAnchor(); }
function renderDetailNoCopy(row) { return renderDetail(row).replace(/<button class="copy-btn"[^>]*>⧉<\/button>/g, ''); }
function renderExpenseTypeText(types) { return types.length ? '<span class="expense-type-list">' + types.map(type => '<span class="expense-type-text">' + type + '</span>').join('') + '</span>' : '<span class="empty-value">—</span>'; }
function renderPickupReceiveBadge(isPickup) {
  return isPickup
    ? '<span class="pickup-receive-pill">是</span>'
    : '<span class="pickup-receive-no">否</span>';
}
function renderPurchaseReceiveDetailRows(row) {
  const rows = receiveDetailRows(row);
  return rows.map((item, index) => {
    const types = allocationTypes(index), editing = row.editingReceiveBatchId === item.batchId;
    const quantity = editing ? '<input class="receive-detail-qty-input" type="number" min="0" max="' + item.purchaseQty + '" value="' + item.receiveQty + '" data-receive-batch-id="' + item.batchId + '">' : '<span class="receive-number">' + item.receiveQty + '</span>';
    const action = editing ? '<button class="link-btn" data-receive-detail-action="cancel" data-batch-id="' + item.batchId + '">取消</button><button class="link-btn" data-receive-detail-action="save" data-batch-id="' + item.batchId + '">保存</button>' : '<button class="link-btn receive-detail-edit-btn" data-receive-detail-action="edit" data-batch-id="' + item.batchId + '" ' + (types.length ? 'disabled title="已有费用分摊，不允许修改收货数量"' : '') + '>修改收货数量</button>';
    return '<tr><td>' + (index + 1) + '</td><td>' + item.planNo + '</td><td>' + item.batchNo + '</td><td>' + item.sku + '</td><td>' + item.purchaseQty + '</td><td class="receive-number-cell">' + quantity + '</td><td>' + renderExpenseTypeText(types) + '</td><td>' + item.transitQty + '</td><td>' + item.receiver + '</td><td>' + item.date + '</td><td>' + (item.receiveRemark || '—') + '</td><td>' + renderPickupReceiveBadge(item.isPickupReceive) + '</td><td class="receive-detail-action-cell">' + action + '</td></tr>';
  }).join('');
}
function renderPurchaseAllocationDetailRows(row) {
  const rows = receiveAllocationRows(row);
  return rows.map((item, index) => '<tr><td>' + (index + 1) + '</td><td>' + item.planNo + '</td><td>' + item.batchNo + '</td><td>' + item.sku + '</td><td>' + item.team + '</td><td class="receive-number">' + item.receiveQty + '</td><td><span class="expense-type-text">' + item.allocationType + '</span></td><td>' + item.allocationRule + '</td><td>' + money(Number(item.materialFee || 0) + Number(item.freight || 0) + Number(item.otherInboundFee || 0)) + '</td><td>' + item.allocationOwner + '</td><td>' + item.receiver + '</td><td>' + item.date + '</td></tr>').join('');
}
function syncPurchaseAllocationTable(modal) {
  const table = modal.querySelector('.purchase-allocation-table');
  if (!table) return;
  const headers = ['序号', '计划号', '收货批次', 'SKU', '团队', '收货数量', '分摊费用类型', '分摊规则', '分摊金额', '分摊负责人', '收货人', '收货时间'];
  table.querySelector('thead tr').innerHTML = headers.map(label => '<th>' + label + '</th>').join('');
  const empty = table.querySelector('.detail-empty');
  if (empty) empty.colSpan = headers.length;
}
const detailModalFilter = { codeType: 'sku', code: '', productName: '', team: '' };
function detailItemMatchesFilter(item, f) {
  const codeTokens = String(f.code || '').trim().split(/[\s,，;；]+/).map(v => v.trim().toLowerCase()).filter(Boolean);
  const nameKw = String(f.productName || '').trim().toLowerCase();
  const team = f.team || '';
  const codeKey = f.codeType || 'sku';
  if (codeTokens.length && !codeTokens.some(token => String(item[codeKey] || '').toLowerCase().includes(token))) return false;
  if (nameKw && !String(item.name || '').toLowerCase().includes(nameKw)) return false;
  if (team && item.team !== team) return false;
  return true;
}
function applyPurchaseDetailFilter(modal, row) {
  const sec = modal.querySelector('#purchase-detail-sku');
  if (!sec || !row) return;
  const items = row.items || [];
  const rows = [...sec.querySelectorAll('tbody tr:not(.pd-detail-empty-filter)')];
  let visible = 0;
  rows.forEach((tr, idx) => {
    const item = items[idx];
    const show = Boolean(item && detailItemMatchesFilter(item, detailModalFilter));
    tr.hidden = !show;
    if (show) visible++;
  });
  let emptyRow = sec.querySelector('.pd-detail-empty-filter');
  if (!emptyRow && sec.querySelector('tbody')) {
    const cols = sec.querySelectorAll('thead th').length || 12;
    sec.querySelector('tbody').insertAdjacentHTML('beforeend', `<tr class="pd-detail-empty-filter" hidden><td colspan="${cols}" class="detail-empty">当前筛选条件下无匹配明细</td></tr>`);
    emptyRow = sec.querySelector('.pd-detail-empty-filter');
  }
  if (emptyRow) emptyRow.hidden = !(items.length > 0 && visible === 0);
  const active = Boolean(String(detailModalFilter.code || '').trim() || String(detailModalFilter.productName || '').trim() || detailModalFilter.team);
  const hitEl = sec.querySelector('[data-pd-filter-hit]');
  if (hitEl) {
    hitEl.hidden = !active;
    hitEl.textContent = `已筛选 ${visible} / 共 ${items.length} 条`;
  }
  const resetBtn = sec.querySelector('[data-pd-filter-reset]');
  if (resetBtn) resetBtn.hidden = !active;
}
function renderPurchaseDetailModalV2(row) {
  const erpNo = row.erpSource === '易仓' ? row.ecNo : row.lxNo, receiveRows = receiveDetailRows(row);
  const teamOptions = [...new Set((row.items || []).map(item => item.team).filter(Boolean))];
  if (detailModalFilter.team && !teamOptions.includes(detailModalFilter.team)) detailModalFilter.team = '';
  const skuFilterHtml = (row.items || []).length ? `<div class="pb-detail-filter"><div class="pb-detail-code-group"><select class="purchase-create-control pb-detail-code-type" data-pd-filter="codeType"><option value="sku"${detailModalFilter.codeType === 'sku' ? ' selected' : ''}>SKU</option><option value="lingxingSku"${detailModalFilter.codeType === 'lingxingSku' ? ' selected' : ''}>领星 SKU</option><option value="supplierItemNo"${detailModalFilter.codeType === 'supplierItemNo' ? ' selected' : ''}>供应商料号</option><option value="fnsku"${detailModalFilter.codeType === 'fnsku' ? ' selected' : ''}>FNSKU</option></select><input class="purchase-create-control pb-detail-code-input" data-pd-filter="code" value="${escapeCopyAttr(detailModalFilter.code)}" placeholder="编码，支持多个"></div><input class="purchase-create-control pb-detail-name" data-pd-filter="productName" value="${escapeCopyAttr(detailModalFilter.productName)}" placeholder="请输入品名"><select class="purchase-create-control pb-detail-team" data-pd-filter="team"><option value="">全部团队</option>${teamOptions.map(t => `<option value="${escapeCopyAttr(t)}"${detailModalFilter.team === t ? ' selected' : ''}>${t}</option>`).join('')}</select><span class="pb-detail-hit" data-pd-filter-hit hidden></span><button class="link-btn" type="button" data-pd-filter-reset hidden>查看全部</button></div>` : '';
  return '<div class="purchase-detail-dialog"><header class="purchase-detail-header"><div><h2>采购单详情</h2><span>中台跟踪号：' + row.midNo + '</span></div><button class="purchase-detail-close" type="button" aria-label="关闭采购单详情">×</button></header><div class="purchase-detail-layout"><main class="purchase-detail-content"><section id="purchase-detail-info" class="purchase-detail-section"><div class="purchase-detail-section-head">采购单信息</div>' + detailFields([['中台跟踪号', row.midNo], ['ERP采购单号', erpNo + '（' + row.erpSource + '）'], ['采购单状态', '<span class="status-tag status-' + (row.status === '已完成' ? 'done' : row.status === '已作废' ? 'void' : 'pending') + '">' + row.status + '</span>'], ['供应商名称', row.supplier], ['供应商代码', row.supplierCode], ['采购仓库', row.warehouse], ['采购负责人', row.purchaseOwner], ['采购主体', row.purchaseSubject], ['结算方式', row.settlement], ['预付比例', row.prepayRate + '%'], ['是否含税', row.taxIncluded], ['税率', row.tax + '%'], ['创建人', row.creator], ['创建时间', row.createdAt], ['更新人', row.updatedBy], ['更新时间', row.updatedAt]]) + '<div class="purchase-detail-remark"><span>备注</span><p>' + (row.remark || '—') + '</p></div></section><section id="purchase-detail-sku" class="purchase-detail-section"><div class="purchase-detail-section-head"><span>采购明细</span>' + skuFilterHtml + '</div>' + renderDetailNoCopy(row) + '</section><section id="purchase-detail-receive" class="purchase-detail-section"><div class="purchase-detail-section-head">收货明细</div><div class="purchase-detail-table-wrap"><table class="purchase-detail-record-table purchase-receive-detail-table"><thead><tr><th>序号</th><th>计划号</th><th>批次号</th><th>SKU</th><th>采购数</th><th>收货数量</th><th>分摊费用类型</th><th>在途数</th><th>收货人</th><th>收货时间</th><th>备注</th><th>是否提货收货</th><th>操作</th></tr></thead><tbody>' + (receiveRows.length ? renderPurchaseReceiveDetailRows(row) : '<tr><td colspan="13" class="detail-empty">暂无收货记录</td></tr>') + '</tbody></table></div></section></main><nav class="purchase-detail-anchor"><button class="purchase-detail-anchor-item active" data-detail-target="purchase-detail-info">采购单信息</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-sku">采购明细</button><button class="purchase-detail-anchor-item" data-detail-target="purchase-detail-receive">收货明细</button></nav></div></div>';
}
function updatePurchaseReceiveTotals(row) {
  row.items.forEach(item => { const batches = Array.isArray(item.receiveBatches) ? item.receiveBatches : []; item.receiveQty = batches.reduce((sum, batch) => sum + Number(batch.quantity || 0), 0); });
  row.receiveQty = row.items.reduce((sum, item) => sum + Number(item.receiveQty || 0), 0);
  row.pendingQty = Math.max(row.purchaseQty - row.receiveQty, 0);
  if (row.receiveQty >= row.purchaseQty) row.status = '已完成'; else if (row.receiveQty > 0) row.status = '部分收货'; else if (row.status === '部分收货' || row.status === '已完成') row.status = '待收货';
  row.updatedBy = 'Admin'; row.updatedAt = '2026-09-03 16:40';
}
function bindPurchaseDetailModal(row) {
  const modal = $('#purchaseDetailModal'), content = modal.querySelector('.purchase-detail-content');
  modal.querySelector('.purchase-detail-close').onclick = closePurchaseDetail;
  modal.onclick = event => { if (event.target === modal) closePurchaseDetail(); };
  modal.querySelectorAll('[data-detail-target]').forEach(button => button.onclick = () => { const section = modal.querySelector('#' + button.dataset.detailTarget); if (section) content.scrollTo({ top: section.offsetTop - 12, behavior: 'smooth' }); });
  content.onscroll = syncPurchaseDetailAnchor;
  modal.querySelectorAll('[data-pd-filter]').forEach(ctrl => {
    const handler = () => {
      detailModalFilter[ctrl.dataset.pdFilter] = ctrl.value;
      applyPurchaseDetailFilter(modal, row);
    };
    ctrl.oninput = handler;
    ctrl.onchange = handler;
  });
  const resetPdFilter = modal.querySelector('[data-pd-filter-reset]');
  if (resetPdFilter) resetPdFilter.onclick = () => {
    Object.assign(detailModalFilter, { codeType: 'sku', code: '', productName: '', team: '' });
    modal.querySelectorAll('[data-pd-filter]').forEach(ctrl => { ctrl.value = ctrl.dataset.pdFilter === 'codeType' ? 'sku' : ''; });
    applyPurchaseDetailFilter(modal, row);
  };
  applyPurchaseDetailFilter(modal, row);
  modal.querySelectorAll('[data-receive-detail-action="edit"]').forEach(button => button.onclick = () => { row.editingReceiveBatchId = button.dataset.batchId; mountPurchaseDetailModal(row, 'purchase-detail-receive'); });
  modal.querySelectorAll('[data-receive-detail-action="cancel"]').forEach(button => button.onclick = () => { row.editingReceiveBatchId = null; mountPurchaseDetailModal(row, 'purchase-detail-receive'); });
  modal.querySelectorAll('[data-receive-detail-action="save"]').forEach(button => button.onclick = () => {
    const batchId = button.dataset.batchId, input = modal.querySelector('[data-receive-batch-id="' + batchId + '"]'), value = Number(input?.value), detail = receiveDetailRows(row).find(item => item.batchId === batchId), errorMessage = !input || !Number.isInteger(value) || value < 0 ? '请输入不小于 0 的整数' : detail && value > detail.purchaseQty ? '不能超过采购数 ' + detail.purchaseQty : '';
    if (errorMessage) { toast(errorMessage, 'error'); return; }
    if (!detail) return;
    const item = row.items.find(item => item.id === detail.itemId), batch = item && Array.isArray(item.receiveBatches) ? item.receiveBatches.find(batch => batch.batchNo === detail.batchNo) : null;
    if (!item || !batch) return;
    batch.quantity = value; item.receiveQty = (item.receiveBatches || []).reduce((sum, currentBatch) => sum + Number(currentBatch.quantity || 0), 0); row.editingReceiveBatchId = null; updatePurchaseReceiveTotals(row); renderTabs(); renderTable(); mountPurchaseDetailModal(row, 'purchase-detail-receive'); toast('收货数量保存成功');
  });
}
function mountPurchaseDetailModal(row, targetId) {
  const modal = $('#purchaseDetailModal'); modal.innerHTML = renderPurchaseDetailModalV2(row); syncPurchaseAllocationTable(modal); normalizePurchaseLabels(modal); modal.hidden = false; bindPurchaseDetailModal(row);
  if (targetId) { const section = modal.querySelector('#' + targetId); if (section) modal.querySelector('.purchase-detail-content').scrollTop = Math.max(0, section.offsetTop - 12); }
  syncPurchaseDetailAnchor();
}
function openPurchaseDetail(row, targetId) {
  if (targetId === undefined) {
    row.editingReceiveBatchId = null;
    const outerType = $('#skuQueryType')?.value || 'sku';
    Object.assign(detailModalFilter, {
      codeType: outerType === 'sellerSku' ? 'supplierItemNo' : outerType,
      code: $('#skuInput')?.value?.trim() || '',
      productName: $('#productName')?.value?.trim() || '',
      team: state.teams?.length === 1 ? state.teams[0] : ''
    });
  }
  mountPurchaseDetailModal(row, targetId);
}
let purchaseLogState = { row: null, page: 1, pageSize: 10 };
function renderPurchaseLogModal(row) {
  const logs = purchaseLogs(row), pages = Math.max(1, Math.ceil(logs.length / purchaseLogState.pageSize)), page = Math.min(purchaseLogState.page, pages), start = (page - 1) * purchaseLogState.pageSize, rows = logs.slice(start, start + purchaseLogState.pageSize);
  purchaseLogState.page = page;
  return '<div class="purchase-log-dialog"><header class="purchase-log-header"><div><h2>操作日志</h2><span>采购单：' + row.midNo + '</span></div><button class="purchase-log-close" type="button" aria-label="关闭操作日志">×</button></header><div class="purchase-log-body"><div class="purchase-log-table-card"><table class="purchase-log-table"><thead><tr><th>操作类型</th><th>日志内容</th><th>操作人</th><th>操作时间</th></tr></thead><tbody>' + (rows.length ? rows.map(log => '<tr><td>' + log.type + '</td><td class="purchase-log-content">' + log.content + '</td><td>' + log.operator + '</td><td>' + log.time + '</td></tr>').join('') : '<tr><td colspan="4" class="detail-empty">暂无操作日志</td></tr>') + '</tbody></table></div></div><footer class="purchase-log-footer"><span>共 ' + logs.length + ' 条</span><div><button class="purchase-log-page" data-page="' + Math.max(1, page - 1) + '" ' + (page <= 1 ? 'disabled' : '') + '>‹</button>' + Array.from({ length: pages }, (_, index) => '<button class="purchase-log-page ' + (page === index + 1 ? 'active' : '') + '" data-page="' + (index + 1) + '">' + (index + 1) + '</button>').join('') + '<button class="purchase-log-page" data-page="' + Math.min(pages, page + 1) + '" ' + (page >= pages ? 'disabled' : '') + '>›</button></div></footer></div>';
}
function openPurchaseLog(row) {
  const modal = $('#purchaseLogModal'); purchaseLogState = { row, page: 1, pageSize: 10 }; modal.innerHTML = renderPurchaseLogModal(row); modal.hidden = false;
  modal.querySelector('.purchase-log-close').onclick = closePurchaseLog;
  modal.onclick = event => { if (event.target === modal) closePurchaseLog(); };
  modal.querySelectorAll('.purchase-log-page').forEach(button => button.onclick = () => { if (button.disabled) return; purchaseLogState.page = Number(button.dataset.page); modal.innerHTML = renderPurchaseLogModal(row); openPurchaseLogBindings(row); });
}
function openPurchaseLogBindings(row) {
  const modal = $('#purchaseLogModal'); modal.querySelector('.purchase-log-close').onclick = closePurchaseLog; modal.onclick = event => { if (event.target === modal) closePurchaseLog(); }; modal.querySelectorAll('.purchase-log-page').forEach(button => button.onclick = () => { if (button.disabled) return; purchaseLogState.page = Number(button.dataset.page); modal.innerHTML = renderPurchaseLogModal(row); openPurchaseLogBindings(row); });
}
function closePurchaseLog() { $('#purchaseLogModal').hidden = true; }
function renderLegacyTable() {
  const total = state.filtered.length, pages = Math.max(1, Math.ceil(total / state.pageSize)), start = (state.page - 1) * state.pageSize, data = state.filtered.slice(start, start + state.pageSize);
  $('#totalCount').textContent = total; $('#jumpPage').value = state.page; $('#prevPage').disabled = state.page <= 1; $('#nextPage').disabled = state.page >= pages; $('#pageButtons').innerHTML = Array.from({ length: pages }, (_, i) => `<button class="page-btn ${state.page === i + 1 ? 'current' : ''}" data-page="${i + 1}">${i + 1}</button>`).join(''); $$('[data-page]').forEach(button => button.onclick = () => { state.page = Number(button.dataset.page); renderTable(); });
  if (!data.length) { $('#tableBody').innerHTML = '<tr class="empty-row"><td colspan="9"><div class="empty-icon">◇</div>暂无符合条件的数据</td></tr>'; syncSelection(); return; }
  $('#tableBody').innerHTML = data.map(row => { const expanded = state.expanded.has(row.id), progress = row.purchaseQty ? Math.min(100, Math.round(row.receiveQty / row.purchaseQty * 100)) : 0, statusClass = row.status === '已完成' ? 'done' : 'pending'; return `<tr class="po-parent-row ${expanded ? 'is-expanded' : ''}" data-id="${row.id}"><td class="check-cell"><input class="row-check" type="checkbox" data-id="${row.id}" ${state.selected.has(row.id) ? 'checked' : ''}></td><td class="expand-cell"><button class="expand-btn ${expanded ? 'open' : ''}" data-action="toggle" data-id="${row.id}" aria-label="${expanded ? '收起' : '展开'}采购明细">⌄</button></td><td class="po-info-cell"><div class="po-title"><span class="po-label">中台</span><a>${row.midNo}</a><span class="status-tag status-${statusClass}">${row.status}</span></div><div class="po-subline">易仓 ${row.ecNo} · 领星 ${row.lxNo}</div><div class="po-subline muted">跟踪号 ${row.trackingNo}</div></td><td><div class="stack-cell"><b>${row.supplier}</b><span>${row.warehouse}</span></div></td><td><div class="summary-cell"><b>${row.items.length} 个 SKU</b><span>采购 ${row.purchaseQty} · 到货 ${row.arrivedQty}</span><span>在途 ${row.transitQty} · 待收 ${row.pendingQty}</span></div></td><td><div class="summary-cell"><b>${money(row.amount)}</b><span>税率 ${row.tax}%</span><span>费用 ${money(row.totalFees)}</span></div></td><td><div class="progress-cell"><div><b>${row.receiveQty}</b> / ${row.purchaseQty}</div><div class="progress-track"><i style="width:${progress}%"></i></div><span>${progress}% 已收货</span></div></td><td><div class="stack-cell"><b>${row.creator}</b><span>${row.receiveDate}</span></div></td><td class="action-cell"><button class="link-btn" data-action="view" data-id="${row.id}">查看</button><button class="link-btn" data-action="receive-list" data-id="${row.id}">收货</button><button class="more-btn" data-action="more" data-id="${row.id}">更多⌄</button></td></tr>${expanded ? `<tr class="po-detail-row" data-parent-id="${row.id}"><td colspan="9">${renderDetail(row)}</td></tr>` : ''}`; }).join('');
  $$('.row-check').forEach(check => check.onchange = () => { const id = check.dataset.id; check.checked ? state.selected.add(id) : state.selected.delete(id); syncSelection(); });
  $$('#tableBody .expand-btn').forEach(button => button.onclick = () => { const id = button.dataset.id; state.expanded.has(id) ? state.expanded.delete(id) : state.expanded.add(id); renderTable(); });
  $$('[data-action]').forEach(button => { const action = button.dataset.action; if (action === 'toggle' || action === 'more') return; button.onclick = () => { const row = purchaseOrders.find(item => item.id === button.dataset.id); if (action === 'view') toast(`已打开 ${row.midNo}`); if (action === 'receive' || action === 'receive-list') toast(`已进入 ${row.midNo} 的收货处理`); }; });
  syncSelection();
}
function renderAmountComposition(row) {
  const merchandiseAmount = (row.items || []).reduce((sum, item) => sum + Number(item.purchaseQty || 0) * Number(item.unitPrice || 0), 0);
  return `<div class="summary-cell labeled-cell amount-breakdown"><span>货款：${money(merchandiseAmount)}</span><span>运费：${money(row.freight || 0)}</span><span>其他费用：${money(row.otherFee || 0)}</span><span>优惠金额：${money(row.discount || 0)}</span></div>`;
}
/* 采购单一级表格：勾选、展开列固定，其余列按列配置顺序渲染。 */
function purchaseOrderParentColumns() { return window.PurchaseOrderColumnConfig ? PurchaseOrderColumnConfig.columns('parent') : []; }
function handleSelectAllChange(event) { $$('.row-check').forEach(check => { check.checked = event.target.checked; event.target.checked ? state.selected.add(check.dataset.id) : state.selected.delete(check.dataset.id); }); syncSelection(); }
function syncPurchaseOrderHead() {
  const columns = purchaseOrderParentColumns(), table = $('.po-table'), colgroup = table.querySelector('colgroup'), headRow = table.querySelector('thead tr');
  if (colgroup) colgroup.innerHTML = '<col class="col-check" style="width:52px"><col class="col-expand" style="width:40px">' + columns.map(column => `<col class="${column.className || ''}" style="width:${column.width}px">`).join('');
  if (headRow) headRow.innerHTML = '<th><input class="head-check" id="selectAll" type="checkbox"></th><th><button class="expand-btn" id="expandAllBtn" type="button" aria-label="展开全部采购单" aria-expanded="false" title="展开全部采购单">⌄</button></th>' + columns.map(column => `<th>${column.label}${column.key === 'po' ? batchCopyButton('orderNo', '复制本页采购单号') : ''}</th>`).join('');
  table.style.minWidth = `${92 + columns.reduce((sum, column) => sum + column.width, 0)}px`;
  const selectAll = $('#selectAll'), expandAll = $('#expandAllBtn');
  if (selectAll) selectAll.onchange = handleSelectAllChange;
  if (expandAll) expandAll.onclick = toggleExpandAll;
  syncExpandAllState();
}
/* 一级单元格：按列配置的 key 输出对应字段。 */
const parentCellRenderers = {
  po: row => { const erpNo = row.erpSource === '易仓' ? row.ecNo : row.lxNo, statusClass = row.status === '已完成' ? 'done' : row.status === '已作废' ? 'void' : row.status === '已驳回' ? 'rejected' : 'pending', pendingTag = row.hasPendingChange ? `<span class="status-tag status-change-pending" title="该采购单存在待审核的变更单${row.pendingChangeId ? `（${row.pendingChangeId}）` : ''}，暂不可收货或再次发起变更">变更中</span>` : ''; return `<td class="po-info-cell"><div class="po-title"><a>${row.midNo}</a>${copyButton(row.midNo, '复制采购单号')}</div><div class="po-subline po-erp-line"><span>ERP采购单号：</span><span class="erp-number">${erpNo}</span><span class="erp-tag">${row.erpSource}</span><button class="erp-refresh-btn" type="button" data-action="erp-refresh" data-id="${row.id}" title="刷新ERP采购单信息" aria-label="刷新ERP采购单信息">↻</button></div><div class="po-subline">${row.warehouse}</div><div class="po-status-line"><span class="status-tag status-${statusClass}">${row.status}</span>${pendingTag}</div></td>`; },
  supplier: row => `<td><div class="stack-cell labeled-cell"><span>供应商名称：<b>${row.supplier}</b></span><span>供应商代码：${row.supplierCode}</span><span>采购负责人：${row.purchaseOwner}</span><span>结算方式：${row.settlement}</span><span>采购主体：${row.purchaseSubject}</span></div></td>`,
  amount: row => `<td><div class="summary-cell labeled-cell"><span>采购金额${formulaHelp(purchaseAmountFormula)}：<b>${money(row.amount)}</b></span><span>预付比例：${row.prepayRate}%</span><span>是否含税：${row.taxIncluded}</span><span>税率：${row.tax}%</span></div></td>`,
  composition: row => `<td class="amount-breakdown-cell">${renderAmountComposition(row)}</td>`,
  inbound: row => `<td><div class="summary-cell labeled-cell"><span>下单总数量：<b>${row.purchaseQty}</b></span><span>收货总数量：<b class="receive-number">${row.receiveQty}</b></span><span>在途总数量：<b>${row.transitQty}</b></span><span>收货总金额：${money(row.receiveQty * 12)}</span><span>在途总金额：${money(row.transitQty * 12)}</span></div></td>`,
  logistics: row => `<td>${renderLogistics(row)}</td>`,
  remark: row => `<td class="remark-cell"><div class="batch-remark"><span class="batch-remark__text" title="${row.remark || '暂无备注'}">${row.remark || '—'}</span><button class="batch-remark__edit" type="button" data-remark-order="${row.id}" aria-label="编辑采购单 ${row.midNo} 的备注">${remarkEditIcon}</button></div></td>`,
  creator: row => `<td><div class="stack-cell labeled-cell"><span>创建人：${row.creator}</span><span>创建时间：${row.createdAt}</span><span>更新人：${row.updatedBy}</span><span>更新时间：${row.updatedAt}</span></div></td>`,
  action: row => { const canReceive = ['待收货', '部分收货'].includes(row.status), canEdit = ['待提交', '已驳回'].includes(row.status), canSubmitReview = row.status === '待提交', canFinish = canReceive && state.status === '待到齐'; return `<td class="action-cell"><button class="link-btn" data-action="view" data-id="${row.id}">查看</button>${canEdit ? `<button class="link-btn" data-action="edit" data-id="${row.id}">编辑</button>` : ''}${canSubmitReview ? `<button class="link-btn" data-action="submit-review" data-id="${row.id}">提交审核</button>` : ''}${canReceive ? `<button class="link-btn" data-action="receive" data-id="${row.id}">收货</button>` : ''}${canFinish ? `<button class="link-btn finish-arrival-btn" data-action="finish-arrival" data-id="${row.id}">结束到货</button>` : ''}<button class="link-btn muted-link" data-action="log" data-id="${row.id}">日志</button></td>`; }
};
/* 收起一级列表：单条采购单压缩为一行摘要横条；展开后下方为二级明细表（自带二级表头）。 */
let stripMenuLayer = null;
function closeStripMenu() { if (stripMenuLayer) { stripMenuLayer.remove(); stripMenuLayer = null; } }
function openStripMenu(trigger, id) {
  closeStripMenu();
  const row = purchaseOrders.find(item => item.id === id); if (!row) return;
  const canEdit = ['待提交', '已驳回'].includes(row.status), canReceive = ['待收货', '部分收货'].includes(row.status), canFinish = canReceive && state.status === '待到齐';
  const menu = document.createElement('div');
  menu.className = 'po-strip__menu po-strip__menu--float show';
  menu.innerHTML = `<button type="button" data-action="view" data-id="${row.id}">查看</button>${canEdit ? `<button type="button" data-action="edit" data-id="${row.id}">编辑</button>` : ''}${canReceive ? `<button type="button" data-action="receive" data-id="${row.id}">收货</button>` : ''}${canFinish ? `<button type="button" class="finish-arrival-btn" data-action="finish-arrival" data-id="${row.id}">结束到货</button>` : ''}<button type="button" data-action="log" data-id="${row.id}">日志</button>`;
  document.body.appendChild(menu);
  const rect = trigger.getBoundingClientRect();
  menu.style.top = `${rect.bottom + 4}px`;
  menu.style.right = `${Math.max(8, window.innerWidth - rect.right)}px`;
  trigger.setAttribute('aria-expanded', 'true');
  menu.querySelectorAll('[data-action]').forEach(button => button.onclick = event => { event.stopPropagation(); handlePurchaseAction(button); closeStripMenu(); });
  stripMenuLayer = menu;
}
function handlePurchaseAction(button) {
  const action = button.dataset.action, row = purchaseOrders.find(item => item.id === button.dataset.id); if (!row) return;
  if (action === 'attachments') toast(row.attachments.length ? `已打开附件：${row.attachments.join('、')}` : '该采购单暂无附件');
  else if (action === 'erp-refresh') refreshErpPurchaseOrder(row, button);
  else if (action === 'view') openPurchaseDetail(row);
  else if (action === 'edit' && ['待提交', '已驳回'].includes(row.status)) openPurchaseEdit(row);
  else if (action === 'submit-review' && row.status === '待提交') submitPurchasesForReview([row]);
  else if (action === 'receive') openPurchaseReceive(row);
  else if (action === 'finish-arrival') openPurchaseFinish(row);
  else if (action === 'complete') openPurchaseComplete(row);
  else if (action === 'receive-adjust' && row.status === '部分收货') openReceiveAdjust(row);
  else if (action === 'log') openPurchaseLog(row);
  else if (action === 'change') openPurchaseChange(row);
}
/* 发起采购变更：唯一入口在采购单列表；跳转采购变更页并自动带出该单全部 SKU */
function openPurchaseChange(row) {
  if (!['待到齐', '待收货', '部分收货'].includes(row.status)) { toast('仅审核通过且处于待到齐的采购单可以发起变更', 'error'); return; }
  if (Number(row.receiveQty) > 0) { toast('该采购单已有入库记录，不能发起采购变更', 'error'); return; }
  const pad = value => String(value).padStart(2, '0'), date = new Date();
  const todayIso = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  date.setDate(date.getDate() + 7);
  const fallbackDate = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const plannedDate = /^\d{4}-\d{2}-\d{2}$/.test(row.receiveDate || '') ? row.receiveDate : '';
  const preset = {
    id: row.midNo, status: '待到齐', supplier: row.supplier, warehouse: row.warehouse, buyer: row.purchaseOwner,
    deliveryDate: plannedDate && plannedDate >= todayIso ? plannedDate : fallbackDate,
    settlement: row.settlement, prepayRate: row.prepayRate, taxIncluded: row.taxIncluded, tax: row.tax,
    paid: false, invoiced: false, remark: row.remark || '', freight: Number(row.freight) || 0, otherFee: Number(row.otherFee) || 0, discount: Number(row.discount) || 0,
    items: (row.items || []).map(item => ({ sku: item.sku, name: item.name, quantity: Number(item.purchaseQty) || 0, received: Number(item.receiveQty) || 0, price: Number(item.unitPrice) || 0, remark: '' }))
  };
  try { sessionStorage.setItem('pcPresetOrder', JSON.stringify(preset)); } catch (error) { }
  const url = `../purchase-changes/index.html?orderId=${encodeURIComponent(preset.id)}`;
  if (window.parent !== window) { try { window.parent.location.href = url; return; } catch (error) { } }
  window.location.href = url;
}
function renderStripRow(row, colspan) {
  const statusClass = row.status === '已完成' ? 'done' : row.status === '已作废' ? 'void' : row.status === '已驳回' ? 'rejected' : 'pending';
  const pendingTag = row.hasPendingChange ? `<span class="status-tag status-change-pending" title="该采购单存在待审核的变更单${row.pendingChangeId ? `（${row.pendingChangeId}）` : ''}，暂不可收货或再次发起变更">变更中</span>` : '';
  /* 收起模式：无展开箭头，明细常驻；勾选框+采购单号+供应商 固定在左侧，不随横向滚动 */
  return `<tr class="po-strip-row" data-id="${row.id}"><td colspan="${colspan}"><div class="po-strip"><span class="po-strip__pin"><input class="row-check" type="checkbox" data-id="${row.id}" ${state.selected.has(row.id) ? 'checked' : ''} aria-label="选择采购单 ${row.midNo}"><span class="po-strip__no"><a>${row.midNo}</a>${copyButton(row.midNo, '复制采购单号')}<span class="status-tag status-${statusClass}">${row.status}</span>${pendingTag}</span><span class="po-strip__field" title="${row.supplier}"><em>供应商</em><b>${row.supplier}</b></span></span><span class="po-strip__field"><em>采购仓库</em><span>${row.warehouse}</span></span><span class="po-strip__field"><em>采购员</em><span>${row.purchaseOwner}</span></span><span class="po-strip__field" title="${row.purchaseSubject}"><em>采购主体</em><span>${row.purchaseSubject}</span></span><span class="po-strip__field po-strip__num"><em>采购金额</em><b>${money(row.amount)}</b></span><span class="po-strip__field po-strip__num"><em>到货数量</em><b>${row.receiveQty}</b><span class="po-strip__total">/ ${row.purchaseQty}</span></span><span class="po-strip__ops"><button class="po-strip__trigger" type="button" data-strip-menu="${row.id}" aria-haspopup="true" aria-expanded="false">操作 ⌄</button></span></div></td></tr><tr class="po-detail-row" data-parent-id="${row.id}"><td colspan="${colspan}">${renderDetail(row)}</td></tr>`;
}
function renderTable() {
  closeStripMenu();
  const total = state.filtered.length, pages = Math.max(1, Math.ceil(total / state.pageSize)), start = (state.page - 1) * state.pageSize, data = state.filtered.slice(start, start + state.pageSize);
  syncPurchaseOrderHead();
  const collapsed = state.listMode === 'collapsed', poTable = $('.po-table');
  poTable.classList.toggle('collapsed-mode', collapsed);
  if (!collapsed) poTable.style.minWidth = '';
  /* 整表最小宽度与明细列宽统一由 syncDetailFlexCols 校准 */
  updateMergePill();
  /* 底部统计：口径与列表一致（当前筛选+状态标签，跨页合计） */
  const skuCount = new Set(state.filtered.flatMap(row => row.items.map(item => item.sku))).size;
  const sumBy = key => state.filtered.reduce((sum, row) => sum + Number(row[key] || 0), 0);
  $('#poSummary').innerHTML = `<b>${state.filtered.length}</b> 张采购单 · <b>${skuCount}</b> 个 SKU · 采购金额合计 <b>${money(sumBy('amount'))}</b> · 采购数量 <b>${sumBy('purchaseQty')}</b> · 收货数量 <b>${sumBy('receiveQty')}</b> · 采购在途 <b>${sumBy('transitQty')}</b>`;
  $('#totalCount').textContent = total; $('#jumpPage').value = state.page; $('#prevPage').disabled = state.page <= 1; $('#nextPage').disabled = state.page >= pages; $('#pageButtons').innerHTML = Array.from({ length: pages }, (_, i) => `<button class="page-btn ${state.page === i + 1 ? 'current' : ''}" data-page="${i + 1}">${i + 1}</button>`).join(''); $$('[data-page]').forEach(button => button.onclick = () => { state.page = Number(button.dataset.page); renderTable(); });
  const columns = purchaseOrderParentColumns(), colspan = columns.length + 2;
  if (!data.length) { $('#tableBody').innerHTML = `<tr class="empty-row"><td colspan="${colspan}"><div class="empty-icon">◇</div>暂无符合条件的数据</td></tr>`; syncSelection(); return; }
  $('#tableBody').innerHTML = (state.listMode === 'collapsed' ? renderCollapsedHead(colspan) : '') + data.map(row => {
    const expanded = state.expanded.has(row.id);
    if (state.listMode === 'collapsed') return renderStripRow(row, colspan);
    return `<tr class="po-parent-row ${expanded ? 'is-expanded' : ''}" data-id="${row.id}"><td class="check-cell"><input class="row-check" type="checkbox" data-id="${row.id}" ${state.selected.has(row.id) ? 'checked' : ''}></td><td class="expand-cell"><button class="expand-btn ${expanded ? 'open' : ''}" data-action="toggle" data-id="${row.id}" aria-label="${expanded ? '收起' : '展开'}采购明细">⌄</button></td>${columns.map(column => parentCellRenderers[column.key] ? parentCellRenderers[column.key](row) : '<td></td>').join('')}</tr>${expanded ? `<tr class="po-detail-row" data-parent-id="${row.id}"><td colspan="${colspan}">${renderDetail(row)}</td></tr>` : ''}`;
  }).join('');
  $$('.row-check').forEach(check => check.onchange = () => { const id = check.dataset.id; check.checked ? state.selected.add(id) : state.selected.delete(id); syncSelection(); });
  $$('#tableBody .expand-btn').forEach(button => button.onclick = () => { const id = button.dataset.id; state.expanded.has(id) ? state.expanded.delete(id) : state.expanded.add(id); renderTable(); });
  syncDetailFlexCols();
  $$('.logistics-dot').forEach(button => button.onclick = () => { const row = purchaseOrders.find(item => item.id === button.dataset.id); row.logisticsIndex = Number(button.dataset.index); renderTable(); });
  $$('.batch-remark__edit').forEach(button => button.onclick = event => { event.stopPropagation(); const row = purchaseOrders.find(item => item.id === button.dataset.remarkOrder); if (!row) return; if (button.dataset.remarkItem) { const line = row.items.find(item => item.id === button.dataset.remarkItem); if (!line) return; openRemarkPopover(button, line.remark, value => { line.remark = value; row.updatedBy = 'Admin'; row.updatedAt = '2026-09-03 16:40'; renderTable(); toast('SKU 备注已保存'); }); return; } openRemarkPopover(button, row.remark, value => { row.remark = value; row.updatedBy = 'Admin'; row.updatedAt = '2026-09-03 16:40'; renderTable(); toast('备注已保存'); }); });
  $$('.po-title a').forEach(link => link.onclick = event => { event.preventDefault(); event.stopPropagation(); const row = purchaseOrders.find(item => item.id === link.closest('.po-parent-row')?.dataset.id); if (row) openPurchaseDetail(row); });
  $$('.copy-btn').forEach(button => button.onclick = event => { event.stopPropagation(); copyValue(button.dataset.copy); });
  $$('.po-strip__no a').forEach(link => link.onclick = event => { event.preventDefault(); event.stopPropagation(); const row = purchaseOrders.find(item => item.id === link.closest('.po-strip-row')?.dataset.id); if (row) openPurchaseDetail(row); });
  $$('[data-strip-menu]').forEach(trigger => trigger.onclick = event => { event.stopPropagation(); openStripMenu(trigger, trigger.dataset.stripMenu); });
  $$('[data-action]').forEach(button => { const action = button.dataset.action; if (['toggle', 'logistics', 'remark', 'copy'].includes(action)) return; button.onclick = () => handlePurchaseAction(button); });
  syncSelection(); normalizePurchaseLabels();
}
const renderPurchaseOrderTable = renderTable;
renderTable = function () {
  renderPurchaseOrderTable();
  $$('.po-parent-row').forEach(tableRow => {
    const row = purchaseOrders.find(item => item.id === tableRow.dataset.id);
    const title = tableRow.querySelector('.po-title');
    const statusLine = tableRow.querySelector('.po-status-line');
    if (row && title && statusLine) { title.insertAdjacentHTML('beforeend', statusLabels(row.status, row)); statusLine.remove(); }
    else if (row && statusLine) statusLine.innerHTML = statusLabels(row.status, row);
    tableRow.querySelector('.po-erp-line')?.remove();
    tableRow.querySelectorAll('[data-action="view"],[data-action="submit-review"],[data-action="void"]').forEach(button => button.remove());
  });
  syncExpandAllState();
};
function isAllExpanded() { return state.filtered.length > 0 && state.filtered.every(row => state.expanded.has(row.id)); }
function syncExpandAllState() { const button = $('#expandAllBtn'); if (!button) return; const all = isAllExpanded(); button.classList.toggle('open', all); button.setAttribute('aria-expanded', String(all)); const label = all ? '收起全部采购单' : '展开全部采购单'; button.setAttribute('aria-label', label); button.title = label; }
function toggleExpandAll() { state.expanded = isAllExpanded() ? new Set() : new Set(state.filtered.map(row => row.id)); renderTable(); }
$('#expandAllBtn').onclick = toggleExpandAll;
function syncSelection() { const visible = $$('.row-check'), checked = visible.filter(x => x.checked).length; const counter = $('#selectedCount'); if (counter) counter.textContent = state.selected.size; $('#selectAll').checked = visible.length > 0 && checked === visible.length; $('#selectAll').indeterminate = checked > 0 && checked < visible.length; syncActionVisibility(); }
$('#selectAll').onchange = handleSelectAllChange;
$('#toggleListView').onclick = () => {
  state.listMode = state.listMode === 'collapsed' ? 'normal' : 'collapsed';
  const collapsed = state.listMode === 'collapsed', button = $('#toggleListView');
  button.textContent = collapsed ? '展开一级列表' : '收起一级列表';
  button.title = collapsed ? '恢复常规一级列表展示' : '收起一级列表：每张采购单压缩为一行摘要';
  renderTable();
};
document.addEventListener('click', event => { if (!stripMenuLayer) return; if (stripMenuLayer.contains(event.target) || event.target.closest('[data-strip-menu]')) return; closeStripMenu(); });
window.addEventListener('scroll', closeStripMenu, true);
window.addEventListener('resize', () => { closeStripMenu(); syncDetailFlexCols(); });
$('#openBatchPurchaseReceive').onclick = openPurchaseBatchReceive;
$('#auditPurchaseOrders').onclick = openPurchaseAudit;
$('#submitPurchaseReview').onclick = () => submitPurchasesForReview([...state.selected].map(id => purchaseOrders.find(row => row.id === id)));
$('#mergePill').onclick = openMergeModal;
$('#batchEditOrders').onclick = () => {
  const rows = [...state.selected].map(id => purchaseOrders.find(row => row.id === id)).filter(Boolean);
  if (!rows.length) { toast('请先勾选需要批量编辑的待提交采购单', 'error'); return; }
  const invalid = rows.filter(row => row.status !== '待提交');
  if (invalid.length) { toast(`批量编辑仅支持待提交状态的采购单，请取消勾选 ${invalid.map(row => row.midNo).join('、')}`, 'error'); return; }
  if (typeof openBatchEditModal !== 'function') { alert('页面脚本是旧缓存，批量编辑功能未加载，请按 Cmd + Shift + R 强制刷新'); return; }
  try { openBatchEditModal(rows); } catch (error) { alert('打开批量编辑弹窗失败：' + error.message); }
};
$('#batchVoidPurchase').onclick = () => voidPurchases([...state.selected].map(id => purchaseOrders.find(row => row.id === id)));
if (window.PurchaseOrderColumnConfig) { PurchaseOrderColumnConfig.onChange(() => renderTable()); $('#openColumnConfig').onclick = () => PurchaseOrderColumnConfig.open(); }
$('#searchBtn').onclick = () => { state.page = 1; applyFilters(); }; $('#resetBtn').onclick = reset; $('#pageSize').onchange = e => { state.pageSize = Number(e.target.value); state.page = 1; renderTable(); }; $('#prevPage').onclick = () => { if (state.page > 1) { state.page--; renderTable(); } }; $('#nextPage').onclick = () => { const pages = Math.ceil(state.filtered.length / state.pageSize); if (state.page < pages) { state.page++; renderTable(); } }; $('#jumpPage').onchange = e => { const pages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize)); state.page = Math.min(pages, Math.max(1, Number(e.target.value) || 1)); renderTable(); };
$$('#purchaseOrderNo,#skuInput,#productName,#batchNo,#quantityMin,#quantityMax').forEach(input => input.addEventListener('keydown', e => { if (e.key === 'Enter') $('#searchBtn').click(); })); $$('#quantityMin,#quantityMax').forEach(input => input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, ''); })); $$('#startDate,#endDate').forEach(input => input.addEventListener('click', () => { if (typeof input.showPicker === 'function') { try { input.showPicker(); } catch { } } }));
function initQueryExpand() { const panel = $('.query-panel'), button = $('#queryExpand'), label = button.querySelector('.query-expand-text'); button.onclick = () => { const expanded = panel.classList.toggle('expanded'); label.textContent = expanded ? '收起' : '展开'; button.setAttribute('aria-expanded', String(expanded)); }; }
function initResponsiveQueryLayout() { const panel = $('.query-panel'), rowOne = $('#queryRowOne'), rowTwo = $('#queryRowTwo'), advanced = $('.advanced-query-row'), actions = $('.query-actions'), items = $$('.query-item[data-query-order]').sort((a, b) => Number(a.dataset.queryOrder) - Number(b.dataset.queryOrder)); const itemWidth = item => { if (item.classList.contains('time-query')) return [...item.children].reduce((sum, child) => sum + (child.getBoundingClientRect().width || parseFloat(getComputedStyle(child).width) || 0), 0) + 10; const child = item.firstElementChild; return child.getBoundingClientRect().width || parseFloat(getComputedStyle(child).width) || 0; }; const layout = () => { const expanded = panel.classList.contains('expanded'); items.forEach(item => rowOne.appendChild(item)); rowTwo.appendChild(actions); const available = panel.clientWidth - 28, gap = 10, actionWidth = actions.getBoundingClientRect().width + gap; let row = 1, usedOne = 0, usedTwo = actionWidth; items.forEach(item => { const width = itemWidth(item), needed = width + ((row === 1 && usedOne) || (row === 2 && usedTwo > actionWidth) ? gap : 0); if (row === 1 && usedOne + needed <= available) { rowOne.appendChild(item); usedOne += needed; return; } row = 2; const secondNeeded = width + (usedTwo > actionWidth ? gap : 0); if (usedTwo + secondNeeded <= available) { rowTwo.insertBefore(item, actions); usedTwo += secondNeeded; return; } advanced.appendChild(item); }); const hasAdvanced = advanced.querySelector('.query-item'); $('#queryExpand').hidden = !hasAdvanced; if (!hasAdvanced && expanded) { panel.classList.remove('expanded'); const expandButton = $('#queryExpand'); expandButton.setAttribute('aria-expanded', 'false'); expandButton.querySelector('.query-expand-text').textContent = '展开'; } }; layout(); let timer; window.addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(layout, 80); }); }
const purchasePlanSkuRows = lineRows.map((item, index) => ({
  id: `plan-sku-${item.id}`,
  planNo: item.planNo,
  sku: item.sku,
  name: item.name,
  icon: item.icon,
  supplier: suppliers[index % suppliers.length],
  purchaseWarehouse: warehouses[index % warehouses.length],
  platform: item.platform,
  store: item.store,
  team: item.team,
  sellerSku: item.sellerSku,
  fnsku: item.fnsku,
  lingxingSku: item.lingxingSku,
  plannedQty: item.purchaseQty,
  orderedQty: 0,
  remainQty: item.purchaseQty,
  orderQty: item.purchaseQty,
  unitPrice: item.unitPrice,
  planOrderDate: `2026-08-${String(1 + (index % 22)).padStart(2, '0')}`,
  planDeliveryDate: item.expectedDeliveryDate,
  remark: '',
  minOrderQty: item.minOrderQty,
  grossWeight: item.grossWeight,
  boxes: item.boxes,
  leadTime: item.leadTime
}));
const purchaseCreateState = {
  activeTab: 'purchase-plan',
  editingRowId: null,
  checkedIds: new Set(),
  form: { supplier: '', warehouse: '', purchaseOwner: loginAccount, purchaseSubject: '', settlement: '', prepayRate: '0', taxIncluded: '否', tax: '0', freight: '0', discount: '0', otherFee: '0', remark: '' },
  selected: [],
  query: { planNo: '', sku: '', supplier: '', platform: '', team: '' }
};
const skuSupplierBindings = (() => {
  const map = new Map();
  purchaseOrders.forEach(order => {
    if (!order.supplier) return;
    (order.items || []).forEach(item => {
      if (!map.has(item.sku)) map.set(item.sku, new Set());
      map.get(item.sku).add(order.supplier);
    });
  });
  return map;
})();
function findUnboundSkus(items, supplier) {
  if (!supplier) return [];
  return (items || []).filter(item => {
    const set = skuSupplierBindings.get(item.sku);
    return set && !set.has(supplier);
  }).map(item => item.sku);
}
function supplierErrorBannerHtml(orderNo, supplier, skus) {
  return `<div class="pb-supplier-error-banner" role="alert"><span>采购单 <b>${orderNo}</b> 中 SKU（${skus.join('、')}）尚未维护供应商「${supplier}」，请先前往产品资料维护</span><button class="btn small-btn" type="button" data-goto-product-list>前往产品资料 →</button></div>`;
}
function bindGotoProductList(root) {
  root.querySelectorAll('[data-goto-product-list]').forEach(btn => btn.onclick = () => { window.open('../product-list/index.html', '_blank'); });
}
function purchaseCreateOptionList(items, selected = '') { return items.map(item => `<option value="${item}" ${item === selected ? 'selected' : ''}>${item}</option>`).join(''); }
function purchaseCreateSelect(name, placeholder, items, selected = '') { return `<div class="purchase-select" data-purchase-select="${name}"><button class="purchase-select-trigger" type="button" data-select-trigger>${selected || placeholder}<span>⌄</span></button><div class="purchase-select-menu" data-select-menu>${items.map(item => `<button type="button" data-select-option="${item}" class="${item === selected ? 'selected' : ''}">${item}</button>`).join('')}</div></div>`; }
function closePurchaseSelectMenus(except) { $$('.purchase-select').forEach(select => { if (select !== except) select.querySelector('[data-select-menu]')?.classList.remove('show'); }); }
function bindPurchaseSelects(root, change) { root.querySelectorAll('[data-purchase-select]').forEach(select => { const trigger = select.querySelector('[data-select-trigger]'), menu = select.querySelector('[data-select-menu]'); trigger.onclick = event => { event.stopPropagation(); closePurchaseSelectMenus(select); menu.classList.toggle('show'); }; menu.querySelectorAll('[data-select-option]').forEach(option => option.onclick = event => { event.stopPropagation(); const value = option.dataset.selectOption; trigger.childNodes[0].textContent = value; menu.classList.remove('show'); menu.querySelectorAll('[data-select-option]').forEach(item => item.classList.toggle('selected', item === option)); change(select.dataset.purchaseSelect, value); }); }); }
document.addEventListener('click', () => closePurchaseSelectMenus());
function purchaseCreateField(label, control, required = false) { return `<label class="purchase-create-field"><span>${required ? '<em>*</em>' : ''}${label}</span>${control}</label>`; }
function selectedPurchasePlanRows() {
  if (!purchaseCreateState.selected.length) return '<tr><td colspan="16" class="purchase-create-empty"><div class="purchase-create-empty-inner"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="7" y="14" width="34" height="26" rx="4" stroke="currentColor" stroke-width="2"/><path d="M16 14v-3a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" stroke="currentColor" stroke-width="2"/><path d="M17 24h14M17 30h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><p>暂未添加采购 SKU</p><span>点击右上角「新增 SKU」，从采购计划中选择商品</span></div></td></tr>';
  return purchaseCreateState.selected.map((item, index) => `<tr data-create-row="${item.id}"><td><input type="checkbox" data-create-check="${item.id}" ${purchaseCreateState.checkedIds.has(item.id) ? 'checked' : ''}></td><td>${index + 1}</td><td>${item.planNo}</td><td><b>${item.sku}</b></td><td class="purchase-create-name"><span class="sku-thumb">${item.icon}</span><span>${item.name}</span></td><td>${item.team}</td><td>${item.platform}</td><td>${item.store}</td><td>${item.plannedQty}</td><td><input class="purchase-create-number" data-selected-field="orderQty" data-id="${item.id}" type="number" min="${item.minOrderQty}" value="${item.orderQty}"></td><td><input class="purchase-create-number" data-selected-field="unitPrice" data-id="${item.id}" type="number" min="0" step="0.01" value="${item.unitPrice}"></td><td>${money(Number(item.orderQty || 0) * Number(item.unitPrice || 0))}</td><td>${item.boxes}</td><td><span class="purchase-create-readonly-date">${item.planOrderDate}</span></td><td>${item.planDeliveryDate}</td><td><input class="purchase-create-remark" data-selected-field="remark" data-id="${item.id}" value="${item.remark || ''}" placeholder="请输入备注"></td></tr>`).join('');
}
function purchaseCreateTotals() {
  return purchaseCreateState.selected.reduce((sum, item) => { sum.planned += Number(item.plannedQty) || 0; sum.qty += Number(item.orderQty) || 0; sum.amount += (Number(item.orderQty) || 0) * (Number(item.unitPrice) || 0); sum.boxes += Number(item.boxes) || 0; return sum; }, { planned: 0, qty: 0, amount: 0, boxes: 0 });
}
function purchaseCreateTotalsRow() {
  const t = purchaseCreateTotals();
  return `<tr><td></td><td>合计</td><td></td><td></td><td></td><td></td><td></td><td></td><td data-total="planned">${t.planned}</td><td data-total="qty">${t.qty}</td><td></td><td data-total="amount">${money(t.amount)}</td><td data-total="boxes">${t.boxes}</td><td></td><td></td><td></td></tr>`;
}
function syncPurchaseCreateTotals() {
  const modal = $('#purchaseCreateModal'); if (!modal || modal.hidden) return; const t = purchaseCreateTotals();
  const set = (key, value) => { const cell = modal.querySelector(`[data-total="${key}"]`); if (cell) cell.textContent = value; };
  set('planned', t.planned); set('qty', t.qty); set('amount', money(t.amount)); set('boxes', t.boxes);
  const stat = (key, value) => { const el = modal.querySelector(`[data-stat="${key}"]`); if (el) el.textContent = value; };
  stat('count', purchaseCreateState.selected.length); stat('qty', t.qty); stat('amount', money(t.amount));
}
function renderPurchaseCreateModal() {
  const modal = $('#purchaseCreateModal'), form = purchaseCreateState.form, canAddSku = ['supplier', 'warehouse', 'purchaseOwner', 'settlement'].every(key => Boolean(form[key]));
  modal.innerHTML = `<div class="purchase-create-dialog"><header class="purchase-create-header"><div><h2>新建采购单</h2><span>从采购计划选择 SKU，填写采购单基础信息</span></div><button class="purchase-create-close" type="button" aria-label="关闭新建采购单">×</button></header><div class="purchase-create-body"><section class="purchase-create-section"><div class="purchase-create-section-head">采购单资料</div><div class="purchase-create-grid">${purchaseCreateField('供应商', purchaseCreateSelect('supplier', '请选择供应商', suppliers, form.supplier), true)}${purchaseCreateField('采购仓', purchaseCreateSelect('warehouse', '请选择采购仓', warehouses, form.warehouse), true)}${purchaseCreateField('采购负责人', purchaseCreateSelect('purchaseOwner', '请选择采购负责人', creators, form.purchaseOwner), true)}${purchaseCreateField('结算方式', purchaseCreateSelect('settlement', '请选择结算方式', settlementOptions, form.settlement), true)}${purchaseCreateField('采购主体', `<input class="purchase-create-control" data-create-form="purchaseSubject" value="${form.purchaseSubject}" placeholder="请输入采购主体">`)}${purchaseCreateField('预付比例', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-create-form="prepayRate" type="number" min="0" max="100" value="${form.prepayRate}"><span>%</span></div>`)}${purchaseCreateField('是否含税', purchaseCreateSelect('taxIncluded', '请选择是否含税', ['否', '是'], form.taxIncluded))}${purchaseCreateField('税率', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-create-form="tax" type="number" min="0" max="100" value="${form.tax}"><span>%</span></div>`)}${purchaseCreateField('备注', `<textarea class="purchase-create-textarea" data-create-form="remark" placeholder="请输入备注">${form.remark}</textarea>`)}</div></section><section class="purchase-create-section purchase-create-plan-section"><div class="purchase-create-section-head purchase-create-plan-head"><div><b>采购明细</b><span>已选 ${purchaseCreateState.selected.length} 个 SKU · 采购数量 ${selectedTotal} · 采购金额 ${money(amount)}</span></div><button class="btn primary small-btn" type="button" id="openPurchasePlanSku">＋ 新增 SKU</button></div><div class="purchase-create-table-wrap"><table class="purchase-create-table"><thead><tr><th>序号</th><th>计划号</th><th>SKU</th><th>品名</th><th>平台</th><th>店铺</th><th>团队</th><th>供应商料号</th><th>计划采购数</th><th>采购数量</th><th>采购单价</th><th>箱数</th><th>操作</th></tr></thead><tbody>${selectedPurchasePlanRows()}</tbody></table></div></section></div><footer class="purchase-create-footer"><span>带 <em>*</em> 为必填项；采购 SKU 必须关联采购计划</span><div><button class="btn" type="button" data-create-close>取消</button><button class="btn primary" type="button" data-create-submit>提交</button></div></footer></div>`;
  modal.hidden = false; bindPurchaseCreateModal();
}
function closePurchaseCreate() { $('#purchaseCreateModal').hidden = true; $('#purchasePlanSkuModal').hidden = true; }
function resetPurchaseCreate() { purchaseCreateState.activeTab = 'purchase-plan'; purchaseCreateState.editingRowId = null; purchaseCreateState.form = { supplier: '', warehouse: '', purchaseOwner: loginAccount, purchaseSubject: '', settlement: '', prepayRate: '0', taxIncluded: '否', tax: '0', discount: '0', otherFee: '0', remark: '' }; purchaseCreateState.selected = []; purchaseCreateState.query = { planNo: '', sku: '', supplier: '', platform: '', team: '' }; }
function bindPurchaseCreateModal() {
  const modal = $('#purchaseCreateModal');
  modal.querySelector('.purchase-create-close').onclick = closePurchaseCreate;
  modal.querySelector('[data-create-close]').onclick = closePurchaseCreate;
  modal.onclick = event => { if (event.target === modal) closePurchaseCreate(); };
  modal.querySelectorAll('[data-create-form]').forEach(input => input.oninput = input.onchange = () => { purchaseCreateState.form[input.dataset.createForm] = input.value; syncPurchaseCreateAddSku(); });
  bindPurchaseSelects(modal, (name, value) => { purchaseCreateState.form[name] = value; syncPurchaseCreateAddSku(); });
  modal.querySelectorAll('[data-create-tab]').forEach(button => button.onclick = () => { purchaseCreateState.activeTab = button.dataset.createTab; renderPurchaseCreateModal(); });
  const addSkuTrigger = modal.querySelector('#openPurchasePlanSku'); if (addSkuTrigger) addSkuTrigger.onclick = openPurchasePlanSkuModal;
  const splitTrigger = modal.querySelector('#openCreateSplitOrder');
  if (splitTrigger) splitTrigger.onclick = async () => {
    const row = purchaseOrders.find(entry => entry.id === purchaseCreateState.editingRowId);
    if (!row) return;
    const picked = purchaseCreateState.selected.filter(item => purchaseCreateState.checkedIds.has(item.id));
    if (!picked.length) { toast('请先勾选需要拆出的采购明细', 'error'); return; }
    if (picked.length >= purchaseCreateState.selected.length) { toast('不能将全部 SKU 拆出，请至少在原采购单保留 1 个 SKU', 'error'); return; }
    const skus = picked.map(item => item.sku).join('、');
    const ok = await askConfirm(`确认将选中的 ${picked.length} 个 SKU（${skus}）从 ${row.midNo} 拆出生成新采购单吗？`, '拆采购单', '确认拆单');
    if (!ok) return;
    const { newDoc, pickedIds } = createSplitOrderFromSource(row, purchaseCreateState.form, picked);
    purchaseCreateState.selected = purchaseCreateState.selected.filter(entry => !pickedIds.has(entry.id));
    pickedIds.forEach(id => purchaseCreateState.checkedIds.delete(id));
    renderPurchaseCreateModal(); renderTabs(); renderTable();
    toast(`已拆出新采购单 ${newDoc.midNo}`);
  };
  const removeSelectedTrigger = modal.querySelector('#removeCreateSelectedSkus');
  if (removeSelectedTrigger) removeSelectedTrigger.onclick = async () => {
    const picked = purchaseCreateState.selected.filter(item => purchaseCreateState.checkedIds.has(item.id));
    if (!picked.length) { toast('请先勾选需要移除的采购明细', 'error'); return; }
    if (!purchaseCreateState.editingRowId) {
      const pickedIds = new Set(picked.map(item => item.id));
      purchaseCreateState.selected = purchaseCreateState.selected.filter(entry => !pickedIds.has(entry.id));
      pickedIds.forEach(id => purchaseCreateState.checkedIds.delete(id));
      renderPurchaseCreateModal();
      return;
    }
    const row = purchaseOrders.find(entry => entry.id === purchaseCreateState.editingRowId);
    if (!row) return;
    if (picked.length >= purchaseCreateState.selected.length) { toast('采购单至少保留 1 个 SKU，如需整单取消请使用「作废」', 'error'); return; }
    const skus = picked.map(item => item.sku).join('、');
    const ok = await askConfirm(`确认从采购单 ${row.midNo} 移除选中的 ${picked.length} 个 SKU（${skus}）吗？`, '移除 SKU', '确认移除');
    if (!ok) return;
    const pickedIds = new Set(picked.map(item => item.id));
    const rawIds = new Set(picked.map(item => String(item.id).replace('plan-sku-', '')));
    row.items = (row.items || []).filter(entry => !pickedIds.has(entry.id) && !rawIds.has(entry.id));
    row.updatedBy = loginAccount || 'Admin'; row.updatedAt = '2026-09-03 16:40';
    recalcPurchaseOrder(row);
    purchaseCreateState.selected = purchaseCreateState.selected.filter(entry => !pickedIds.has(entry.id));
    pickedIds.forEach(id => purchaseCreateState.checkedIds.delete(id));
    renderPurchaseCreateModal(); renderTable();
    toast(`已移除 ${picked.length} 个 SKU`);
  };
  const selectAll = modal.querySelector('[data-create-select-all]');
  if (selectAll) selectAll.onchange = () => {
    purchaseCreateState.selected.forEach(item => selectAll.checked ? purchaseCreateState.checkedIds.add(item.id) : purchaseCreateState.checkedIds.delete(item.id));
    modal.querySelectorAll('[data-create-check]').forEach(cb => { cb.checked = selectAll.checked; });
  };
  modal.querySelectorAll('[data-create-check]').forEach(cb => cb.onchange = () => {
    cb.checked ? purchaseCreateState.checkedIds.add(cb.dataset.createCheck) : purchaseCreateState.checkedIds.delete(cb.dataset.createCheck);
    if (selectAll) selectAll.checked = purchaseCreateState.selected.length > 0 && purchaseCreateState.selected.every(item => purchaseCreateState.checkedIds.has(item.id));
  });
  modal.querySelectorAll('[data-selected-field]').forEach(input => input.oninput = () => { const item = purchaseCreateState.selected.find(row => row.id === input.dataset.id); if (item) item[input.dataset.selectedField] = input.dataset.selectedField === 'remark' ? input.value : Math.max(0, Number(input.value) || 0); syncPurchaseCreateTotals(); });
  const submitBtn = modal.querySelector('[data-create-submit]'); if (submitBtn) submitBtn.onclick = () => purchaseCreateState.editingRowId ? savePurchaseOrderEdit(false) : submitPurchaseCreate(false);
  const draftBtn = modal.querySelector('[data-create-save-draft]'); if (draftBtn) draftBtn.onclick = () => savePurchaseOrderEdit(false);
  const reviewBtn = modal.querySelector('[data-create-submit-review]'); if (reviewBtn) reviewBtn.onclick = () => savePurchaseOrderEdit(true);
}
function filteredPurchasePlanRows() {
  const query = purchaseCreateState.query;
  return purchasePlanSkuRows.filter(item => (!query.planNo || item.planNo.toLowerCase().includes(query.planNo.toLowerCase())) && (!query.sku || item.sku.toLowerCase().includes(query.sku.toLowerCase())) && (!query.supplier || item.supplier === query.supplier) && (!query.platform || item.platform === query.platform) && (!query.team || item.team === query.team));
}
function renderPurchasePlanSkuModal() {
  const modal = $('#purchasePlanSkuModal'), rows = filteredPurchasePlanRows(), selectedIds = new Set(purchaseCreateState.selected.map(item => item.id));
  modal.innerHTML = `<div class="purchase-plan-sku-dialog"><header class="purchase-plan-sku-header"><div><h2>新增 SKU</h2><span>选择采购计划中的 SKU 加入采购单</span></div><button class="purchase-plan-sku-close" type="button" aria-label="关闭新增 SKU">×</button></header><div class="purchase-plan-sku-body"><div class="purchase-plan-sku-query"><input class="purchase-create-control" data-plan-query="planNo" value="${purchaseCreateState.query.planNo}" placeholder="采购计划号"><input class="purchase-create-control" data-plan-query="sku" value="${purchaseCreateState.query.sku}" placeholder="SKU">${purchaseCreateSelect('supplier', '供应商（全部）', suppliers, purchaseCreateState.query.supplier)}${purchaseCreateSelect('platform', '平台（全部）', platforms, purchaseCreateState.query.platform)}${purchaseCreateSelect('team', '团队（全部）', teams, purchaseCreateState.query.team)}<button class="btn primary" type="button" data-plan-search>查询</button><button class="btn" type="button" data-plan-reset>重置</button></div><div class="purchase-plan-sku-hint">共 ${rows.length} 条采购计划 SKU，可采购数量为计划采购数减去已采购数</div><div class="purchase-plan-sku-table-wrap"><table class="purchase-plan-sku-table"><thead><tr><th><input type="checkbox" data-plan-select-all ${rows.length && rows.every(item => selectedIds.has(item.id)) ? 'checked' : ''}></th><th>计划号</th><th>SKU</th><th>品名</th><th>供应商</th><th>平台</th><th>店铺</th><th>团队</th><th>计划采购数</th><th>已采购数</th><th>可采购数</th><th>采购数量</th><th>采购单价</th></tr></thead><tbody>${rows.length ? rows.map(item => `<tr><td><input type="checkbox" data-plan-select="${item.id}" ${selectedIds.has(item.id) ? 'checked' : ''}></td><td>${item.planNo}</td><td class="purchase-create-sku"><span class="sku-thumb">${item.icon}</span><b>${item.sku}</b></td><td class="purchase-create-name">${item.name}</td><td>${item.supplier}</td><td>${item.platform}</td><td>${item.store}</td><td>${item.team}</td><td>${item.plannedQty}</td><td>${item.orderedQty}</td><td class="purchase-plan-remain">${item.remainQty}</td><td><input class="purchase-create-number" data-plan-number="orderQty" data-id="${item.id}" type="number" min="${item.minOrderQty}" value="${item.orderQty}"></td><td><input class="purchase-create-number" data-plan-number="unitPrice" data-id="${item.id}" type="number" min="0" step="0.01" value="${item.unitPrice}"></td></tr>`).join('') : '<tr><td colspan="13" class="purchase-create-empty">暂无符合条件的采购计划 SKU</td></tr>'}</tbody></table></div></div><footer class="purchase-plan-sku-footer"><span>已选 ${purchaseCreateState.selected.length} 个 SKU</span><div><button class="btn" type="button" data-plan-close>取消</button><button class="btn primary" type="button" data-plan-confirm>确认选择</button></div></footer></div>`;
  modal.hidden = false; bindPurchasePlanSkuModal(rows);
}
function bindPurchasePlanSkuModal(rows) {
  const modal = $('#purchasePlanSkuModal');
  modal.querySelector('.purchase-plan-sku-close').onclick = () => { modal.hidden = true; };
  modal.querySelector('[data-plan-close]').onclick = () => { modal.hidden = true; };
  modal.onclick = event => { if (event.target === modal) modal.hidden = true; };
  bindPurchaseSelects(modal, (name, value) => { purchaseCreateState.query[name] = value; });
  modal.querySelectorAll('[data-plan-query]').forEach(input => input.oninput = input.onchange = () => { purchaseCreateState.query[input.dataset.planQuery] = input.value; });
  modal.querySelector('[data-plan-search]').onclick = renderPurchasePlanSkuModal;
  modal.querySelector('[data-plan-reset]').onclick = () => { purchaseCreateState.query = { planNo: '', sku: '', supplier: '', platform: '', team: '' }; renderPurchasePlanSkuModal(); };
  const setSelected = (id, checked) => { const source = purchasePlanSkuRows.find(item => item.id === id); if (!source) return; if (checked && !purchaseCreateState.selected.some(item => item.id === id)) purchaseCreateState.selected.push({ ...source }); if (!checked) purchaseCreateState.selected = purchaseCreateState.selected.filter(item => item.id !== id); };
  modal.querySelectorAll('[data-plan-select]').forEach(input => input.onchange = () => setSelected(input.dataset.planSelect, input.checked));
  const all = modal.querySelector('[data-plan-select-all]'); if (all) all.onchange = () => { rows.forEach(item => setSelected(item.id, all.checked)); renderPurchasePlanSkuModal(); };
  modal.querySelectorAll('[data-plan-number]').forEach(input => input.oninput = () => { const selected = purchaseCreateState.selected.find(item => item.id === input.dataset.id), source = purchasePlanSkuRows.find(item => item.id === input.dataset.id); if (selected) selected[input.dataset.planNumber] = Math.max(0, Number(input.value) || 0); if (source) source[input.dataset.planNumber] = Math.max(0, Number(input.value) || 0); });
  modal.querySelector('[data-plan-confirm]').onclick = () => { modal.hidden = true; renderPurchaseCreateModal(); };
}
function renderPurchasePlanSkuModal() {
  const modal = $('#purchasePlanSkuModal'), rows = filteredPurchasePlanRows(), selectedIds = new Set(purchaseCreateState.selected.map(item => item.id));
  modal.innerHTML = `<div class="purchase-plan-sku-dialog"><header class="purchase-plan-sku-header"><div><h2>新增 SKU</h2><span>选择采购计划中的 SKU 加入采购单</span></div><button class="purchase-plan-sku-close" type="button" aria-label="关闭新增 SKU">×</button></header><div class="purchase-plan-sku-body"><div class="purchase-plan-sku-query"><input class="purchase-create-control" data-plan-query="planNo" value="${purchaseCreateState.query.planNo}" placeholder="采购计划号"><input class="purchase-create-control" data-plan-query="sku" value="${purchaseCreateState.query.sku}" placeholder="SKU">${purchaseCreateSelect('supplier', '供应商（全部）', suppliers, purchaseCreateState.query.supplier)}${purchaseCreateSelect('platform', '平台（全部）', platforms, purchaseCreateState.query.platform)}${purchaseCreateSelect('team', '团队（全部）', teams, purchaseCreateState.query.team)}<button class="btn primary" type="button" data-plan-search>查询</button><button class="btn" type="button" data-plan-reset>重置</button></div><div class="purchase-plan-sku-hint">共 ${rows.length} 条采购计划 SKU</div><div class="purchase-plan-sku-table-wrap"><table class="purchase-plan-sku-table"><thead><tr><th><input type="checkbox" data-plan-select-all ${rows.length && rows.every(item => selectedIds.has(item.id)) ? 'checked' : ''}></th><th>采购计划</th><th>SKU</th><th>计划采购数量</th><th>采购单价</th><th>计划采购金额</th><th>箱数</th><th>采购仓</th><th>团队</th><th>平台</th><th>店铺</th><th>FNSKU</th><th>领星SKU</th><th>计划下单日期</th><th>计划交货日期</th><th>备注</th></tr></thead><tbody>${rows.length ? rows.map(item => `<tr><td><input type="checkbox" data-plan-select="${item.id}" ${selectedIds.has(item.id) ? 'checked' : ''}></td><td>${item.planNo}</td><td class="purchase-create-sku"><span class="sku-thumb">${item.icon}</span><b>${item.sku}</b></td><td>${item.plannedQty}</td><td><input class="purchase-create-number" data-plan-number="unitPrice" data-id="${item.id}" type="number" min="0" step="0.01" value="${item.unitPrice}"></td><td>${money(Number(item.plannedQty || 0) * Number(item.unitPrice || 0))}</td><td>${item.boxes}</td><td>${item.purchaseWarehouse}</td><td>${item.team}</td><td>${item.platform}</td><td>${item.store}</td><td>${item.fnsku}</td><td>${item.lingxingSku}</td><td><span class="purchase-create-readonly-date">${item.planOrderDate}</span></td><td>${item.planDeliveryDate}</td><td>${item.remark || '—'}</td></tr>`).join('') : '<tr><td colspan="16" class="purchase-create-empty">暂无符合条件的采购计划 SKU</td></tr>'}</tbody></table></div></div><footer class="purchase-plan-sku-footer"><span>已选 ${purchaseCreateState.selected.length} 个 SKU</span><div><button class="btn" type="button" data-plan-close>取消</button><button class="btn primary" type="button" data-plan-confirm>确认选择</button></div></footer></div>`;
  modal.hidden = false; bindPurchasePlanSkuModal(rows);
}
function openPurchasePlanSkuModal() { renderPurchasePlanSkuModal(); }
function buildPurchaseOrderFromCreate(isDraft) {
  const form = purchaseCreateState.form, items = purchaseCreateState.selected.map((source, index) => { const base = lineRows.find(item => item.id === source.id.replace('plan-sku-', '')) || lineRows[index % lineRows.length]; return { ...base, id: `line-new-${Date.now()}-${index}`, purchaseQty: Number(source.orderQty) || 0, unitPrice: Number(source.unitPrice) || 0, receiveQty: 0, transitQty: 0, arrivedQty: 0, pendingQty: Number(source.orderQty) || 0, receiveBatches: [] }; });
  const freight = Number(form.freight) || 0, discount = Number(form.discount) || 0, otherFee = Number(form.otherFee) || 0;
  const now = '2026-09-03 16:40', docIndex = purchaseOrders.length + 1, doc = { id: `po-new-${Date.now()}`, ecNo: '—', lxNo: '—', erpSource: '易仓', midNo: `PO202609${String(727000 + docIndex)}`, trackingNo: `PO202609${String(805000 + docIndex)}`, supplier: form.supplier, supplierCode: '待维护', warehouse: form.warehouse, purchaseOwner: form.purchaseOwner, purchaseSubject: form.purchaseSubject, settlement: form.settlement, currency: 'CNY', taxIncluded: form.taxIncluded, prepayRate: Number(form.prepayRate) || 0, freight, discount, otherFee, creator: 'Admin', status: '待提交', tax: Number(form.tax) || 0, receiveDate: '—', logistics: [{ no: '—', company: '待维护' }], logisticsIndex: 0, remark: form.remark, attachments: [], updatedBy: 'Admin', createdAt: now, updatedAt: now, items };
  doc.purchaseQty = items.reduce((sum, item) => sum + item.purchaseQty, 0); doc.transitQty = 0; doc.arrivedQty = 0; doc.pendingQty = doc.purchaseQty; doc.receiveQty = 0; doc.amount = Math.max(0, items.reduce((sum, item) => sum + item.purchaseQty * item.unitPrice, 0) + freight + otherFee - discount); doc.totalFees = freight + otherFee; return doc;
}
function submitPurchaseCreate(isDraft) {
  const form = purchaseCreateState.form, required = [['supplier', '请选择供应商'], ['warehouse', '请选择采购仓'], ['purchaseOwner', '请确认采购员'], ['purchaseSubject', '请选择采购主体'], ['settlement', '请选择结算方式']];
  const missing = required.find(([key]) => !form[key]); if (missing) { toast(missing[1], 'error'); return; } if (!purchaseCreateState.selected.length) { toast('请至少选择一个采购计划 SKU', 'error'); return; } if (purchaseCreateState.selected.some(item => Number(item.orderQty) <= 0)) { toast('采购数量必须大于 0', 'error'); return; }
  purchaseOrders.unshift(buildPurchaseOrderFromCreate(isDraft)); state.filtered = [...purchaseOrders]; state.page = 1; renderTabs(); renderTable(); closePurchaseCreate(); toast(isDraft ? '采购单草稿已保存' : '采购单已提交');
}
async function submitPurchasesForReview(rows) {
  const candidates = (rows || []).filter(Boolean);
  if (!candidates.length) { toast('请先勾选待提交或已驳回的采购单', 'error'); return; }
  if (candidates.some(row => !['待提交', '已驳回'].includes(row.status))) { toast('只能提交待提交或已驳回状态的采购单', 'error'); return; }
  if (!(await askConfirm(`确认提交 ${candidates.length} 张采购单审核吗？`, '提交审核', '提交审核'))) return;
  const now = '2026-09-03 16:40';
  candidates.forEach(row => { row.status = '待审核'; row.updatedBy = 'Admin'; row.updatedAt = now; });
  state.selected.clear(); applyFilters(false); renderTabs(); syncSelection(); toast(`已提交 ${candidates.length} 张采购单审核`);
}
/* 可合并分组：仅待提交单，按供应商+采购员+采购仓库+采购主体聚类，≥2 张为一组 */
function mergeGroups() {
  const rows = state.filtered.filter(row => matchesStatus(row.status, state.status) && row.status === '待提交');
  const map = new Map();
  rows.forEach(row => { const key = `${row.supplier}|${row.purchaseOwner}|${row.warehouse}|${row.purchaseSubject}`; if (!map.has(key)) map.set(key, []); map.get(key).push(row); });
  return [...map.values()].filter(list => list.length > 1);
}
function updateMergePill() {
  const groups = mergeGroups(), pill = $('#mergePill');
  const count = groups.reduce((sum, list) => sum + list.length, 0);
  pill.hidden = !count;
  pill.textContent = count ? `可合并 ${count} 张` : '';
  pill.title = count ? `当前有 ${groups.length} 组共 ${count} 张待提交采购单可合并，点击打开分组弹窗` : '';
}
const mergeDialogState = { groups: [], selected: new Set(), active: 0 };
function closeMergeModal() { const modal = $('#purchaseMergeModal'); if (modal) modal.hidden = true; }
function openMergeModal() {
  const groups = mergeGroups();
  if (!groups.length) { toast('当前没有可合并的采购单', 'error'); return; }
  mergeDialogState.groups = groups; mergeDialogState.selected = new Set(); mergeDialogState.active = 0; renderMergeModal();
}
function selectedMergeGroups() { return mergeDialogState.groups.map(group => group.filter(row => mergeDialogState.selected.has(row.id))).filter(group => group.length); }
function earliestMergeOrder(rows) { return [...rows].sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')) || String(a.midNo).localeCompare(String(b.midNo)))[0]; }
function mergeInfoLine(label, value, emphasis = false) {
  const display = value === undefined || value === null || value === '' ? '—' : value;
  return `<div class="purchase-merge-info${emphasis ? ' is-emphasis' : ''}"><span>${label}</span><b>${display}</b></div>`;
}
function renderMergeModal() {
  const modal = $('#purchaseMergeModal'), previousMain = modal.querySelector('.purchase-merge-main'), scrollTop = previousMain?.scrollTop || 0;
  const groups = mergeDialogState.groups, total = groups.reduce((sum, group) => sum + group.length, 0);
  if (mergeDialogState.active >= groups.length) mergeDialogState.active = 0;
  const active = mergeDialogState.active, group = groups[active];
  const selectedGroups = selectedMergeGroups(), selectedCount = selectedGroups.reduce((sum, item) => sum + item.length, 0);
  const selectedRows = group.filter(row => mergeDialogState.selected.has(row.id)), target = selectedRows.length >= 2 ? earliestMergeOrder(selectedRows) : null, allChecked = selectedRows.length === group.length, amount = group.reduce((sum, row) => sum + Number(row.amount || 0), 0);
  modal.innerHTML = `<div class="purchase-merge-dialog">
    <header class="purchase-merge-header"><div><h2>合并采购</h2><p>系统按「供应商 + 采购员 + 采购仓库 + 采购主体」自动分组 · 可合并 ${groups.length} 组 / ${total} 张 · 每组保留实际勾选单中创建时间最早的采购单号</p></div><button class="purchase-merge-close" type="button" aria-label="关闭合并采购弹窗">×</button></header>
    <div class="purchase-merge-body">
      <aside class="purchase-merge-side"><div class="purchase-merge-side-title"><label class="purchase-merge-side-all"><input type="checkbox" data-merge-all ${selectedCount === total ? 'checked' : ''} aria-label="全选全部分组采购单"><span>全选</span></label><span>可合并分组（${groups.length}）</span></div>${groups.map((item, index) => {
    const checkedCount = item.filter(row => mergeDialogState.selected.has(row.id)).length, checkedAll = checkedCount === item.length, first = item[0];
    return `<div class="purchase-merge-side-item ${index === active ? 'is-active' : ''}" data-merge-group-switch="${index}">
          <input type="checkbox" data-merge-group-check="${index}" ${checkedAll ? 'checked' : ''} aria-label="勾选第 ${index + 1} 组全部采购单">
          <div class="purchase-merge-side-info"><b>${first.supplier}</b><p>采购员：${first.purchaseOwner}</p><p>采购仓库：${first.warehouse || '—'}</p><p>采购主体：${first.purchaseSubject || '—'}</p><span>${checkedCount ? `${checkedCount} / ${item.length} 张已选` : `共 ${item.length} 张`}</span></div>
        </div>`;
  }).join('')}</aside>
      <section class="purchase-merge-main">
        <div class="purchase-merge-main-head">
          <label class="purchase-merge-select-all"><input type="checkbox" data-merge-group-check="${active}" ${allChecked ? 'checked' : ''} aria-label="全选本组采购单"><span>全选本组</span></label>
          <div class="purchase-merge-group-summary"><span><em>供应商</em><b>${group[0].supplier}</b></span><span><em>采购员</em><b>${group[0].purchaseOwner}</b></span><span><em>采购仓库</em><b>${group[0].warehouse || '—'}</b></span><span><em>采购主体</em><b>${group[0].purchaseSubject || '—'}</b></span></div>
          <span class="purchase-merge-group-amount">共 ${group.length} 张 · 合计 ${money(amount)}</span>
        </div>
        <table class="purchase-merge-table"><thead><tr><th class="purchase-merge-check"></th><th>采购单号</th><th>金额</th><th>结算信息</th><th>明细信息</th><th>备注</th><th>创建时间/更新时间</th></tr></thead><tbody>
          ${group.map(row => {
    const goodsAmount = row.items.reduce((sum, item) => sum + Number(item.purchaseQty || 0) * Number(item.unitPrice || 0), 0), planCount = new Set(row.items.map(item => item.planNo).filter(Boolean)).size;
    return `<tr class="purchase-merge-order ${target?.id === row.id ? 'is-retained' : ''}">
              <td class="purchase-merge-check"><input type="checkbox" data-merge-order="${row.id}" ${mergeDialogState.selected.has(row.id) ? 'checked' : ''} aria-label="勾选采购单 ${row.midNo}"></td>
              <td><div class="purchase-merge-order-no">${row.midNo}${target?.id === row.id ? '<span class="purchase-merge-retained">保留单号</span>' : ''}</div></td>
              <td>${mergeInfoLine('采购金额', money(row.amount), true)}${mergeInfoLine('货款', money(goodsAmount))}${mergeInfoLine('运费', money(row.freight))}${mergeInfoLine('其他费用', money(row.otherFee))}${mergeInfoLine('优惠金额', money(row.discount))}</td>
              <td>${mergeInfoLine('结算方式', row.settlement)}${mergeInfoLine('币种', row.currency)}${mergeInfoLine('含税', row.taxIncluded)}${mergeInfoLine('预付比例', `${Number(row.prepayRate || 0)}%`)}</td>
              <td>${mergeInfoLine('SKU 数', `${row.items.length} 个`)}${mergeInfoLine('关联计划', `${planCount} 个`)}</td>
              <td><div class="purchase-merge-remark">${row.remark || '—'}</div></td>
              <td>${mergeInfoLine('创建人', row.creator)}${mergeInfoLine('创建时间', row.createdAt)}${mergeInfoLine('更新人', row.updatedBy)}${mergeInfoLine('更新时间', row.updatedAt)}</td>
            </tr>`;
  }).join('')}
        </tbody></table>
      </section>
    </div>
    <footer class="purchase-merge-footer"><span>已选 <b>${selectedGroups.length}</b> 组 / <b>${selectedCount}</b> 张采购单</span><div><button class="btn" type="button" data-merge-action="cancel">取消</button><button class="btn primary" type="button" data-merge-action="confirm">合并采购单</button></div></footer>
  </div>`;
  modal.hidden = false;
  const main = modal.querySelector('.purchase-merge-main'); if (main) main.scrollTop = scrollTop;
  modal.querySelector('.purchase-merge-close').onclick = closeMergeModal;
  modal.querySelector('[data-merge-action="cancel"]').onclick = closeMergeModal;
  modal.querySelector('[data-merge-action="confirm"]').onclick = confirmMergePurchases;
  modal.onclick = event => { if (event.target === modal) closeMergeModal(); };
  modal.querySelectorAll('[data-merge-group-switch]').forEach(el => el.onclick = event => { if (event.target.closest('input')) return; mergeDialogState.active = Number(el.dataset.mergeGroupSwitch); renderMergeModal(); });
  const allInput = modal.querySelector('[data-merge-all]');
  if (allInput) { const allOrders = groups.flat(), checkedTotal = allOrders.filter(row => mergeDialogState.selected.has(row.id)).length; allInput.indeterminate = checkedTotal > 0 && checkedTotal < allOrders.length; allInput.onchange = event => { event.stopPropagation(); allOrders.forEach(row => allInput.checked ? mergeDialogState.selected.add(row.id) : mergeDialogState.selected.delete(row.id)); renderMergeModal(); }; }
  modal.querySelectorAll('[data-merge-group-check]').forEach(input => { const items = groups[Number(input.dataset.mergeGroupCheck)], checkedCount = items.filter(row => mergeDialogState.selected.has(row.id)).length; input.indeterminate = checkedCount > 0 && checkedCount < items.length; input.onchange = event => { event.stopPropagation(); items.forEach(row => input.checked ? mergeDialogState.selected.add(row.id) : mergeDialogState.selected.delete(row.id)); renderMergeModal(); }; });
  modal.querySelectorAll('[data-merge-order]').forEach(input => input.onchange = () => { input.checked ? mergeDialogState.selected.add(input.dataset.mergeOrder) : mergeDialogState.selected.delete(input.dataset.mergeOrder); renderMergeModal(); });
}
function mergeOrderGroup(rows) {
  const target = earliestMergeOrder(rows), merged = rows.filter(row => row.id !== target.id), now = '2026-09-03 16:40';
  target.items = target.items.concat(...merged.map(row => row.items));
  ['purchaseQty', 'transitQty', 'arrivedQty', 'pendingQty', 'receiveQty'].forEach(key => { target[key] = target.items.reduce((sum, item) => sum + Number(item[key] || 0), 0); });
  target.freight = merged.reduce((sum, row) => sum + Number(row.freight || 0), Number(target.freight || 0));
  target.otherFee = merged.reduce((sum, row) => sum + Number(row.otherFee || 0), Number(target.otherFee || 0));
  target.discount = merged.reduce((sum, row) => sum + Number(row.discount || 0), Number(target.discount || 0));
  const merchandiseAmount = target.items.reduce((sum, item) => sum + Number(item.purchaseQty || 0) * Number(item.unitPrice || 0), 0);
  target.amount = Math.max(0, merchandiseAmount + target.freight + target.otherFee - target.discount); target.totalFees = target.freight + target.otherFee;
  const mergedRemarks = merged.map(row => row.remark).filter(Boolean); if (mergedRemarks.length) target.remark = [target.remark, ...mergedRemarks].filter(Boolean).join('；');
  target.mergeSources = [...new Set([...(target.mergeSources || []), ...merged.flatMap(row => [row.midNo, ...(row.mergeSources || [])])])];
  target.mergeLogs = target.mergeLogs || []; target.mergeLogs.unshift({ from: merged.map(row => row.midNo), operator: 'Admin', time: now });
  target.updatedBy = 'Admin'; target.updatedAt = now;
  merged.forEach(row => { const index = purchaseOrders.indexOf(row); if (index > -1) purchaseOrders.splice(index, 1); state.expanded.delete(row.id); });
  return target;
}
async function confirmMergePurchases() {
  const groups = selectedMergeGroups(), rows = groups.flat();
  if (!rows.length) { toast('请勾选需要合并的采购单', 'error'); return; }
  if (groups.some(group => group.length < 2)) { toast('每个参与合并的分组至少勾选 2 张采购单', 'error'); return; }
  if (rows.some(row => row.status !== '待提交')) { toast('仅待提交状态的采购单支持合并', 'error'); return; }
  const checks = ['supplier', 'purchaseOwner', 'warehouse', 'purchaseSubject'];
  if (groups.some(group => checks.some(key => new Set(group.map(row => row[key])).size > 1))) { toast('同组采购单的供应商、采购员、采购仓库、采购主体必须完全一致', 'error'); return; }
  const targets = groups.map(earliestMergeOrder), targetNos = targets.map(row => row.midNo);
  if (!(await askConfirm(`确认按 ${groups.length} 个分组分别合并 ${rows.length} 张采购单吗？合并后保留 ${groups.length} 张待提交采购单，单号为 ${targetNos.join('、')}。`, '合并采购', '确定'))) return;
  groups.forEach(mergeOrderGroup);
  state.selected.clear(); closeMergeModal(); applyFilters(false); renderTabs(); syncSelection();
  toast(`合并成功：${groups.length} 组共 ${rows.length} 张采购单已分别合并，保留采购单号 ${targetNos.join('、')}`);
}
function purchaseAuditRows() {
  const rows = [...state.selected].map(id => purchaseOrders.find(row => row.id === id)).filter(Boolean);
  if (!rows.length) { toast('请先选择待审核采购单', 'error'); return null; }
  if (rows.some(row => row.status !== '待审核')) { toast('仅支持对待审核状态的采购单执行审核', 'error'); return null; }
  return rows;
}
function renderPurchaseAudit(rows) { return `<div class="purchase-audit-dialog"><header class="purchase-audit-header"><div><h2>审核采购单</h2><p>已选择 ${rows.length} 张待审核采购单</p></div><button class="purchase-audit-close" type="button" aria-label="关闭审核弹窗">×</button></header><div class="purchase-audit-body"><section class="purchase-audit-opinion"><label for="purchaseAuditReason">审核意见</label><textarea id="purchaseAuditReason" maxlength="500" placeholder="审核通过可留空，驳回时请填写原因"></textarea><div class="purchase-audit-counter"><em id="purchaseAuditReasonCount">0 / 500</em></div><p class="purchase-audit-error" id="purchaseAuditError" aria-live="polite"></p></section></div><footer class="purchase-audit-footer"><button class="btn" data-purchase-audit="cancel">取消</button><button class="btn danger" data-purchase-audit="reject">驳回</button><button class="btn success" data-purchase-audit="approve">通过</button></footer></div>`; }
function closePurchaseAudit() { const modal = $('#purchaseAuditModal'); if (modal) modal.hidden = true; }
function openPurchaseAudit() {
  const rows = purchaseAuditRows(); if (!rows) return;
  const modal = $('#purchaseAuditModal'); modal.innerHTML = renderPurchaseAudit(rows); modal.hidden = false;
  modal.querySelector('.purchase-audit-close').onclick = closePurchaseAudit;
  modal.querySelector('[data-purchase-audit="cancel"]').onclick = closePurchaseAudit;
  modal.onclick = event => { if (event.target === modal) closePurchaseAudit(); };
  const reason = $('#purchaseAuditReason', modal), counter = $('#purchaseAuditReasonCount', modal), error = $('#purchaseAuditError', modal);
  reason.oninput = () => { counter.textContent = `${reason.value.length} / 500`; error.textContent = ''; reason.classList.remove('is-error'); };
  modal.querySelector('[data-purchase-audit="approve"]').onclick = () => submitPurchaseAudit(rows, 'approve', modal);
  modal.querySelector('[data-purchase-audit="reject"]').onclick = () => submitPurchaseAudit(rows, 'reject', modal);
}
function submitPurchaseAudit(rows, decision, modal) {
  const reason = $('#purchaseAuditReason', modal).value.trim(), error = $('#purchaseAuditError', modal);
  if (decision === 'reject' && !reason) { error.textContent = '驳回时必须填写原因'; $('#purchaseAuditReason', modal).classList.add('is-error'); $('#purchaseAuditReason', modal).focus(); return; }
  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  rows.forEach(row => { row.status = decision === 'approve' ? '待收货' : '已驳回'; row.auditDecision = decision; row.auditReason = reason || '审核通过'; row.auditOperator = 'Admin'; row.auditAt = now; row.updatedBy = 'Admin'; row.updatedAt = now; state.selected.delete(row.id); });
  closePurchaseAudit(); applyFilters(false); renderTabs(); syncSelection(); toast(decision === 'approve' ? `已通过 ${rows.length} 张采购单` : `已驳回 ${rows.length} 张采购单，单据已流转至已驳回`);
}
async function voidPurchases(rows) {
  const candidates = (rows || []).filter(Boolean);
  if (!candidates.length) { toast('请先勾选待提交、待审核或已驳回的采购单', 'error'); return; }
  if (candidates.some(row => !['待提交', '待审核', '已驳回'].includes(row.status))) { toast('只能作废待提交、待审核或已驳回状态的采购单', 'error'); return; }
  const target = candidates.length === 1 ? `采购单 ${candidates[0].midNo}` : `选中的 ${candidates.length} 张采购单`;
  if (!(await askConfirm(`确认作废${target}吗？作废后将流转至“已作废”状态。`, '作废确认', '确认作废'))) return;
  const now = '2026-09-03 16:40';
  candidates.forEach(row => { row.status = '已作废'; row.updatedBy = 'Admin'; row.updatedAt = now; });
  state.selected.clear(); applyFilters(false); renderTabs(); syncSelection(); toast(`已作废 ${candidates.length} 张采购单`);
}
// ===== 编辑采购单弹窗内「移除 SKU」（小气泡填原因，点确定立即生效） =====
let removeReasonPopover = null;
function closeRemoveReasonPopover() { if (removeReasonPopover) { removeReasonPopover.remove(); removeReasonPopover = null; } }
function openRemoveReasonPopover(anchor, item, onConfirm) {
  closeRemoveReasonPopover();
  if (!anchor || !item) return;
  const rect = anchor.getBoundingClientRect(), pop = document.createElement('div');
  pop.className = 'remark-popover remove-reason-popover';
  pop.innerHTML = `<div class="remove-reason-popover__title">移除原因 <em>*</em><span>${item.sku}</span></div><textarea class="remark-popover__input remove-reason-popover__input" maxlength="200" rows="3" placeholder="请填写移除原因（必填，最多 200 字）"></textarea><div class="remove-reason-popover__error"></div><div class="remark-popover__actions"><button class="btn" type="button" data-remove-action="cancel">取消</button><button class="btn danger" type="button" data-remove-action="confirm">确定移除</button></div>`;
  document.body.appendChild(pop);
  const width = 340;
  pop.style.width = `${width}px`;
  pop.style.left = `${Math.max(8, Math.min(rect.left - 8, window.innerWidth - width - 8))}px`;
  pop.style.top = `${Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 210))}px`;
  removeReasonPopover = pop;
  const textarea = pop.querySelector('.remove-reason-popover__input'), error = pop.querySelector('.remove-reason-popover__error');
  textarea.focus();
  pop.addEventListener('click', event => event.stopPropagation());
  pop.querySelector('[data-remove-action="cancel"]').onclick = closeRemoveReasonPopover;
  pop.querySelector('[data-remove-action="confirm"]').onclick = () => { const reason = textarea.value.trim(); if (!reason) { error.textContent = '请填写移除原因'; textarea.focus(); return; } onConfirm(reason); };
  window.setTimeout(() => { if (removeReasonPopover === pop) document.addEventListener('click', closeRemoveReasonPopover, { once: true }); }, 0);
}
function removeItemFromEditingOrder(item, reason) {
  const row = purchaseOrders.find(order => order.id === purchaseCreateState.editingRowId);
  if (!row) return;
  const itemId = String(item.id).replace('plan-sku-', '');
  const line = row.items.find(entry => entry.id === itemId) || row.items.find(entry => entry.sku === item.sku);
  if (!line) return;
  row.items = row.items.filter(entry => entry !== line);
  recordPlanRemoval(row, line, reason);
  recalcPurchaseOrder(row);
  row.updatedBy = loginAccount || 'Admin'; row.updatedAt = '2026-09-03 16:40';
  purchaseCreateState.selected = purchaseCreateState.selected.filter(entry => entry.id !== item.id);
  closeRemoveReasonPopover();
  renderPurchaseCreateModal();
  renderTable();
  toast(`已从采购单移除 ${line.sku}，采购计划对应明细已标记已移除`);
}
function recalcPurchaseOrder(row) {
  const qty = row.items.reduce((sum, item) => sum + Number(item.purchaseQty || 0), 0);
  const goods = row.items.reduce((sum, item) => sum + Number(item.purchaseQty || 0) * Number(item.unitPrice || 0), 0);
  row.purchaseQty = qty;
  row.pendingQty = Math.max(0, qty - Number(row.receiveQty || 0));
  row.amount = Math.max(0, goods + Number(row.freight || 0) + Number(row.otherFee || 0) - Number(row.discount || 0));
}
function recordPlanRemoval(row, item, reason) {
  try {
    const key = 'mpp-plan-removed';
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    list.push({ planNo: item.planNo || '', sku: item.sku, name: item.name, reason, operator: loginAccount || 'Admin', time: '2026-09-03 16:40', poNo: row.midNo });
    localStorage.setItem(key, JSON.stringify(list));
  } catch { }
}
// ===== 编辑采购单弹窗内「更换供应商」（SKU 转移到目标供应商的单） =====
let supplierChangePopover = null;
function closeSupplierChangePopover() { if (supplierChangePopover) { supplierChangePopover.remove(); supplierChangePopover = null; } }
function supplierTargetOrder(source, newSupplier) {
  return purchaseOrders.find(order => order.id !== source.id && order.status === '待提交' && order.supplier === newSupplier && order.warehouse === source.warehouse) || null;
}
function openSupplierChangePopover(anchor, items, opts) {
  closeSupplierChangePopover(); closeRemoveReasonPopover();
  const picked = Array.isArray(items) ? items : [items];
  const row = opts?.row || purchaseOrders.find(order => order.id === purchaseCreateState.editingRowId);
  const selectedCount = opts?.selectedCount ?? purchaseCreateState.selected.length;
  if (!anchor || !picked.length || !row) return;
  if (row.status !== '待提交') { toast('仅待提交状态的采购单可更换供应商', 'error'); return; }
  if (selectedCount - picked.length < 1) { toast('更换后本单将无 SKU，如需整单取消请使用「作废」', 'error'); return; }
  const rect = anchor.getBoundingClientRect(), pop = document.createElement('div');
  pop.className = 'remark-popover supplier-change-popover';
  const currentSupplier = opts?.currentSupplier || row.supplier;
  const options = [...new Set([...suppliers, currentSupplier].filter(Boolean))];
  pop.innerHTML = `<div class="supplier-change-popover__title">更换供应商 <span>已选 ${picked.length} 个 SKU</span></div><div class="supplier-change-popover__skus">${picked.map(entry => entry.sku).join('、')}</div><select class="supplier-change-popover__select" aria-label="选择新的供应商">${options.map(name => `<option value="${name}" ${name === currentSupplier ? 'selected' : ''}>${name}</option>`).join('')}</select><div class="supplier-change-popover__hint"></div><div class="remark-popover__actions"><button class="btn" type="button" data-supplier-action="cancel">取消</button><button class="btn primary" type="button" data-supplier-action="confirm">确定</button></div>`;
  document.body.appendChild(pop);
  const width = 360;
  pop.style.width = `${width}px`;
  pop.style.left = `${Math.max(8, Math.min(rect.left - 8, window.innerWidth - width - 8))}px`;
  pop.style.top = `${Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 240))}px`;
  supplierChangePopover = pop;
  const select = pop.querySelector('.supplier-change-popover__select'), hint = pop.querySelector('.supplier-change-popover__hint');
  const refreshHint = () => {
    if (select.value === currentSupplier) { hint.textContent = '请选择新的供应商'; return; }
    const target = supplierTargetOrder(row, select.value);
    hint.textContent = target ? `${picked.length} 个 SKU 将并入 ${target.midNo}（${select.value} · ${target.warehouse}）` : `将新建采购单（${select.value} · ${row.warehouse}），转入 ${picked.length} 个 SKU`;
  };
  select.onchange = refreshHint; refreshHint();
  pop.addEventListener('click', event => event.stopPropagation());
  pop.querySelector('[data-supplier-action="cancel"]').onclick = closeSupplierChangePopover;
  pop.querySelector('[data-supplier-action="confirm"]').onclick = () => {
    const next = select.value;
    if (!next || next === currentSupplier) { toast('请选择新的供应商', 'error'); return; }
    applySupplierChange(row, picked, next, opts?.onAfterChange);
  };
  window.setTimeout(() => { if (supplierChangePopover === pop) document.addEventListener('click', closeSupplierChangePopover, { once: true }); }, 0);
}
function applySupplierChange(source, picked, newSupplier, onAfterChange) {
  const now = '2026-09-03 16:40';
  const lines = picked.map(entry => { const id = String(entry.id).replace('plan-sku-', ''); return source.items.find(item => item.id === id) || source.items.find(item => item.sku === entry.sku); }).filter(Boolean);
  if (!lines.length) { toast('未找到采购明细', 'error'); return; }
  const target = supplierTargetOrder(source, newSupplier), skus = lines.map(line => line.sku).join('、'), fromSupplier = source.supplier;
  source.items = source.items.filter(entry => !lines.includes(entry));
  source.updatedBy = loginAccount || 'Admin'; source.updatedAt = now;
  lines.forEach(line => (source.supplierChanges = source.supplierChanges || []).push({ sku: line.sku, from: fromSupplier, to: newSupplier, operator: loginAccount || 'Admin', time: now }));
  recalcPurchaseOrder(source);
  let message = '';
  if (target) {
    lines.forEach(line => {
      const same = target.items.find(entry => entry.sku === line.sku);
      if (same) { same.purchaseQty = Number(same.purchaseQty || 0) + Number(line.purchaseQty || 0); same.pendingQty = Number(same.pendingQty || 0) + Number(line.purchaseQty || 0); }
      else target.items.push({ ...line });
    });
    target.updatedBy = loginAccount || 'Admin'; target.updatedAt = now;
    recalcPurchaseOrder(target);
    message = `已将 ${lines.length} 个 SKU（${skus}）并入 ${target.midNo}（${newSupplier}）`;
  } else {
    const doc = buildSupplierTransferOrder(source, lines, newSupplier);
    purchaseOrders.unshift(doc);
    message = `已新建采购单 ${doc.midNo}，${lines.length} 个 SKU（${skus}）已转入（${newSupplier}）`;
  }
  closeSupplierChangePopover();
  if (typeof onAfterChange === 'function') {
    onAfterChange({ source, target, lines });
  } else {
    purchaseCreateState.selected = purchaseCreateState.selected.filter(entry => !picked.some(item => item.id === entry.id));
    renderPurchaseCreateModal();
  }
  renderTabs(); renderTable();
  toast(message);
}
function buildSupplierTransferOrder(source, lines, newSupplier) {
  const now = '2026-09-03 16:40', docIndex = purchaseOrders.length + 1;
  const items = lines.map((line, index) => ({ ...line, id: `line-move-${Date.now()}-${index}`, transitQty: 0, arrivedQty: 0, receiveQty: 0, pendingQty: Number(line.purchaseQty) || 0, receiveBatches: [] }));
  const doc = { id: `po-move-${Date.now()}`, ecNo: '—', lxNo: '—', erpSource: '易仓', midNo: `PO202609${String(727000 + docIndex)}`, trackingNo: `PO202609${String(805000 + docIndex)}`, supplier: newSupplier, supplierCode: '待维护', warehouse: source.warehouse, purchaseOwner: source.purchaseOwner, purchaseSubject: source.purchaseSubject, settlement: source.settlement, currency: source.currency || 'CNY', taxIncluded: source.taxIncluded || '否', prepayRate: Number(source.prepayRate) || 0, freight: 0, discount: 0, otherFee: 0, creator: loginAccount || 'Admin', status: '待提交', tax: Number(source.tax) || 0, receiveDate: '—', logistics: [{ no: '—', company: '待维护' }], logisticsIndex: 0, remark: '', attachments: [], updatedBy: loginAccount || 'Admin', createdAt: now, updatedAt: now, items, totalFees: 0, receiveQty: 0, transitQty: 0, arrivedQty: 0 };
  recalcPurchaseOrder(doc);
  return doc;
}
// ===== 批量编辑采购单 =====
const batchEditState = { ids: [], activeId: null, drafts: {}, originals: {}, checkedByOrder: {}, splitIds: new Set(), singleMode: false, detailFilter: { codeType: 'sku', code: '', productName: '', team: '' } };
function batchEditSnapshot(row) {
  return {
    supplier: row.supplier || '', warehouse: row.warehouse || '', purchaseOwner: row.purchaseOwner || loginAccount,
    purchaseSubject: row.purchaseSubject || '', settlement: row.settlement || '', prepayRate: String(row.prepayRate ?? 0),
    taxIncluded: row.taxIncluded || '否', tax: String(row.tax ?? 0), freight: String(row.freight ?? 0), discount: String(row.discount ?? 0), otherFee: String(row.otherFee ?? 0), remark: row.remark || '',
    items: (row.items || []).map((item, index) => {
      const plan = purchasePlanSkuRows.find(source => source.id === `plan-sku-${item.id}` || (source.planNo === item.planNo && source.sku === item.sku)) || {};
      return { ...plan, ...item, planNo: item.planNo || plan.planNo || `CGJH202608${String(1001 + index)}`, plannedQty: Number(item.plannedQty ?? item.purchaseQty) || 0, orderQty: Number(item.purchaseQty) || 0, unitPrice: Number(item.unitPrice) || 0, remark: item.remark || '' };
    })
  };
}
function batchEditOrder(id) { return purchaseOrders.find(row => row.id === id); }
function batchEditOrderAmount(draft) {
  const itemsAmount = (draft.items || []).reduce((sum, item) => sum + (Number(item.orderQty) || 0) * (Number(item.unitPrice) || 0), 0);
  return Math.max(0, itemsAmount + (Number(draft.freight) || 0) + (Number(draft.otherFee) || 0) - (Number(draft.discount) || 0));
}
function batchEditIsDirty(id) {
  const draft = batchEditState.drafts[id], orig = batchEditState.originals[id];
  if (!draft || !orig) return false;
  const baseKeys = ['supplier', 'warehouse', 'purchaseOwner', 'purchaseSubject', 'settlement', 'prepayRate', 'taxIncluded', 'tax', 'freight', 'discount', 'otherFee', 'remark'];
  if (baseKeys.some(key => String(draft[key] ?? '') !== String(orig[key] ?? ''))) return true;
  if (draft.items.length !== orig.items.length) return true;
  return draft.items.some((item, idx) => {
    const o = orig.items[idx];
    return !o || item.id !== o.id || Number(item.orderQty) !== Number(o.orderQty) || Number(item.unitPrice) !== Number(o.unitPrice) || String(item.remark || '') !== String(o.remark || '');
  });
}
function batchEditItemMatches(item) {
  const f = batchEditState.detailFilter;
  const codeTokens = String(f.code || '').trim().split(/[\s,，;；]+/).map(v => v.trim().toLowerCase()).filter(Boolean);
  const nameKw = String(f.productName || '').trim().toLowerCase();
  const team = f.team || '';
  const codeKey = f.codeType || 'sku';
  if (codeTokens.length && !codeTokens.some(token => String(item[codeKey] || '').toLowerCase().includes(token))) return false;
  if (nameKw && !String(item.name || '').toLowerCase().includes(nameKw)) return false;
  if (team && item.team !== team) return false;
  return true;
}
function hasBatchDetailFilter() {
  const f = batchEditState.detailFilter;
  return Boolean(String(f.code || '').trim() || String(f.productName || '').trim() || f.team);
}
function applyBatchDetailFilter(modal) {
  const draft = batchEditState.drafts[batchEditState.activeId];
  if (!modal || !draft) return;
  let visible = 0;
  modal.querySelectorAll('[data-batch-item-row]').forEach(tr => {
    const item = draft.items[Number(tr.dataset.batchItemRow)];
    const show = Boolean(item && batchEditItemMatches(item));
    tr.hidden = !show;
    if (show) visible++;
  });
  const emptyFilterRow = modal.querySelector('.pb-detail-empty-filter');
  if (emptyFilterRow) emptyFilterRow.hidden = !(draft.items.length > 0 && visible === 0);
  const activeFilter = hasBatchDetailFilter();
  const hitEl = modal.querySelector('[data-batch-filter-hit]');
  if (hitEl) {
    hitEl.hidden = !activeFilter;
    hitEl.textContent = `已筛选 ${visible} / 共 ${draft.items.length} 条`;
  }
  const resetBtn = modal.querySelector('[data-batch-filter-reset]');
  if (resetBtn) resetBtn.hidden = !activeFilter;
  const selectAll = modal.querySelector('[data-batch-select-all]');
  if (selectAll) {
    const set = batchEditState.checkedByOrder[batchEditState.activeId] || new Set();
    const visibleItems = draft.items.filter(item => batchEditItemMatches(item));
    selectAll.checked = visibleItems.length > 0 && visibleItems.every(item => set.has(item.id));
  }
}
function openBatchEditModal(rows, opts) {
  if (!rows || !rows.length) return;
  batchEditState.singleMode = Boolean(opts?.singleMode);
  batchEditState.ids = rows.map(row => row.id);
  batchEditState.drafts = {};
  batchEditState.originals = {};
  batchEditState.checkedByOrder = {};
  batchEditState.splitIds = new Set();
  const outerType = $('#skuQueryType')?.value || 'sku';
  batchEditState.detailFilter = {
    codeType: outerType === 'sellerSku' ? 'supplierItemNo' : outerType,
    code: $('#skuInput')?.value?.trim() || '',
    productName: $('#productName')?.value?.trim() || '',
    team: state.teams?.length === 1 ? state.teams[0] : ''
  };
  rows.forEach(row => {
    batchEditState.drafts[row.id] = batchEditSnapshot(row);
    batchEditState.originals[row.id] = batchEditSnapshot(row);
    batchEditState.checkedByOrder[row.id] = new Set();
  });
  batchEditState.activeId = rows[0].id;
  renderBatchEditModal();
}
function renderBatchEditModal() {
  const modal = $('#batchEditModal');
  if (!batchEditState.ids.length) { modal.hidden = true; return; }
  const active = batchEditState.activeId, draft = batchEditState.drafts[active], row = batchEditOrder(active);
  const checkedSet = batchEditState.checkedByOrder[active] || (batchEditState.checkedByOrder[active] = new Set());
  const canRemoveNav = batchEditState.ids.length > 1;
  const navItems = batchEditState.ids.map(id => {
    const doc = batchEditOrder(id), d = batchEditState.drafts[id], dirty = batchEditIsDirty(id), isSplit = batchEditState.splitIds.has(id);
    const skuCount = (d.items || []).length, amt = batchEditOrderAmount(d);
    return `<div class="pb-nav-item${id === active ? ' active' : ''}" data-batch-nav="${id}"><div class="pb-nav-main"><div class="pb-nav-top"><b>${doc.midNo}</b>${isSplit ? '<span class="pb-nav-split">已拆单</span>' : ''}${dirty ? '<span class="pb-nav-dirty">已修改</span>' : ''}</div><span class="pb-nav-meta">${d.supplier || '未选择供应商'} · ${d.purchaseOwner || '未指定采购员'}</span><span class="pb-nav-sub">${skuCount} 个 SKU · ${money(amt)}</span></div>${canRemoveNav ? `<button class="pb-nav-remove" type="button" data-batch-remove="${id}" aria-label="移除 ${doc.midNo}" title="移出本次批量编辑">✕</button>` : ''}</div>`;
  }).join('');
  const baseGrid =
    purchaseCreateField('供应商', purchaseCreateSelect('batch-supplier', '请选择供应商', suppliers, draft.supplier), true) +
    purchaseCreateField('采购仓', purchaseCreateSelect('batch-warehouse', '请选择采购仓', warehouses, draft.warehouse), true) +
    purchaseCreateField('采购员', purchaseCreateSelect('batch-purchaseOwner', '请选择采购员', purchaseOwnerOptions, draft.purchaseOwner), true) +
    purchaseCreateField('结算方式', purchaseCreateSelect('batch-settlement', '请选择结算方式', settlementOptions, draft.settlement), true) +
    purchaseCreateField('采购主体', purchaseCreateSelect('batch-purchaseSubject', '请选择采购主体', purchaseSubjects, draft.purchaseSubject), true) +
    purchaseCreateField('预付比例', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-batch-form="prepayRate" type="number" min="0" max="100" value="${draft.prepayRate}"><span>%</span></div>`) +
    purchaseCreateField('是否含税', purchaseCreateSelect('batch-taxIncluded', '请选择是否含税', ['否', '是'], draft.taxIncluded)) +
    purchaseCreateField('税率', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-batch-form="tax" type="number" min="0" max="100" value="${draft.tax}"><span>%</span></div>`) +
    purchaseCreateField('运费', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-batch-form="freight" type="number" min="0" step="0.01" value="${draft.freight}"><span>¥</span></div>`) +
    purchaseCreateField('优惠金额', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-batch-form="discount" type="number" min="0" step="0.01" value="${draft.discount}"><span>¥</span></div>`) +
    purchaseCreateField('其他费用', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-batch-form="otherFee" type="number" min="0" step="0.01" value="${draft.otherFee}"><span>¥</span></div>`) +
    purchaseCreateField('备注', `<textarea class="purchase-create-textarea" data-batch-form="remark" placeholder="请输入备注">${draft.remark}</textarea>`);
  const df = batchEditState.detailFilter;
  const teamOptions = [...new Set((draft.items || []).map(item => item.team).filter(Boolean))];
  if (df.team && !teamOptions.includes(df.team)) df.team = '';
  const itemRows = draft.items.length ? draft.items.map((item, index) => {
    const lastPriceHtml = `${money(Number(item.lastPurchasePrice) || 0)}${Number(item.lastPurchasePrice || 0) > 0 && item.lastPurchaseTaxIncluded === '是' ? '<span class="po-tax-included-tag">含税</span>' : ''}`;
    const hiddenAttr = batchEditItemMatches(item) ? '' : ' hidden';
    return `<tr data-batch-item-row="${index}"${hiddenAttr}><td><input type="checkbox" data-batch-item-check="${index}" ${checkedSet.has(item.id) ? 'checked' : ''}></td><td>${index + 1}</td><td>${item.planNo}</td><td><b>${item.sku}</b></td><td class="purchase-create-name"><span class="sku-thumb">${item.icon || '📦'}</span><span>${item.name}</span></td><td>${item.lingxingSku || '—'}</td><td>${item.supplierItemNo || '—'}</td><td>${item.team || '—'}</td><td>${item.platform || '—'}</td><td>${item.store || '—'}</td><td>${item.plannedQty}</td><td><input class="purchase-create-control pb-item-input" data-batch-item="${index}" data-batch-field="orderQty" type="number" min="${item.minOrderQty || 1}" value="${item.orderQty}"></td><td><input class="purchase-create-control pb-item-input" data-batch-item="${index}" data-batch-field="unitPrice" type="number" min="0" step="0.01" value="${item.unitPrice}"></td><td>${lastPriceHtml}</td><td data-batch-amount="${index}">${money(item.orderQty * item.unitPrice)}</td><td>${Number(item.boxes) || 0}</td><td><span class="purchase-create-readonly-date">${item.planOrderDate || '—'}</span></td><td>${item.planDeliveryDate || '—'}</td><td><input class="purchase-create-control" data-batch-item="${index}" data-batch-field="remark" value="${item.remark}" placeholder="请输入备注"></td></tr>`;
  }).join('') + `<tr class="pb-detail-empty-filter" hidden><td colspan="19" class="purchase-create-empty"><div class="purchase-create-empty-inner"><p>当前筛选条件下无匹配明细</p></div></td></tr>` : `<tr><td colspan="19" class="purchase-create-empty"><div class="purchase-create-empty-inner"><p>该采购单暂无明细，请至少保留一个采购 SKU</p></div></td></tr>`;
  const totalPlanned = draft.items.reduce((sum, item) => sum + (Number(item.plannedQty) || 0), 0);
  const totalQty = draft.items.reduce((sum, item) => sum + (Number(item.orderQty) || 0), 0);
  const totalAmount = draft.items.reduce((sum, item) => sum + (Number(item.orderQty) || 0) * (Number(item.unitPrice) || 0), 0);
  const totalBoxes = draft.items.reduce((sum, item) => sum + (Number(item.boxes) || 0), 0);
  const allChecked = draft.items.length > 0 && draft.items.every(item => checkedSet.has(item.id));
  const modalTitle = batchEditState.singleMode && batchEditState.ids.length === 1 ? '编辑采购单' : '批量编辑采购单';
  const modalSub = batchEditState.singleMode && batchEditState.ids.length === 1 ? (row.status === '已驳回' ? '编辑已驳回采购单，可保存到待提交或直接提交审核' : '编辑采购单信息，底部按钮统一生效') : `已选 ${batchEditState.ids.length} 张待提交采购单 · 切换单据自动暂存，底部按钮统一生效`;
  const splitBtnHtml = row.status === '待提交' ? '<button class="btn small-btn" type="button" data-batch-split>拆单</button>' : '';
  const filterHtml = draft.items.length ? `<div class="pb-detail-filter"><div class="pb-detail-code-group"><select class="purchase-create-control pb-detail-code-type" data-batch-filter="codeType"><option value="sku"${df.codeType === 'sku' ? ' selected' : ''}>SKU</option><option value="lingxingSku"${df.codeType === 'lingxingSku' ? ' selected' : ''}>领星 SKU</option><option value="supplierItemNo"${df.codeType === 'supplierItemNo' ? ' selected' : ''}>供应商料号</option><option value="fnsku"${df.codeType === 'fnsku' ? ' selected' : ''}>FNSKU</option></select><input class="purchase-create-control pb-detail-code-input" data-batch-filter="code" value="${escapeCopyAttr(df.code)}" placeholder="编码，支持多个"></div><input class="purchase-create-control pb-detail-name" data-batch-filter="productName" value="${escapeCopyAttr(df.productName)}" placeholder="请输入品名"><select class="purchase-create-control pb-detail-team" data-batch-filter="team"><option value="">全部团队</option>${teamOptions.map(t => `<option value="${escapeCopyAttr(t)}"${df.team === t ? ' selected' : ''}>${t}</option>`).join('')}</select><span class="pb-detail-hit" data-batch-filter-hit hidden></span><button class="link-btn" type="button" data-batch-filter-reset hidden>查看全部</button></div>` : '';
  modal.innerHTML = `<div class="purchase-batch-dialog">
    <header class="purchase-create-header pb-head"><div><h2>${modalTitle}</h2><span class="pb-head-sub">${modalSub}</span></div><button class="purchase-create-close" type="button" data-batch-close aria-label="关闭">✕</button></header>
    <div class="purchase-batch-body">
      <aside class="purchase-batch-nav"><div class="pb-nav-title">采购单（${batchEditState.ids.length}）</div><div class="pb-nav-list">${navItems}</div></aside>
      <div class="purchase-batch-panel">
        <div class="pb-panel-head"><b>当前编辑：${row.midNo}</b><span>${batchEditState.ids.length > 1 ? '点击左侧或按 ↑ ↓ 键切换采购单' : '当前仅编辑该采购单'}</span></div>
        <section class="purchase-create-section"><div class="purchase-create-section-title"><i class="purchase-create-title-bar"></i>采购单资料</div><div class="purchase-create-grid">${baseGrid}</div></section>
        <section class="purchase-create-section"><div class="purchase-create-plan-toolbar"><div class="purchase-create-plan-title"><i class="purchase-create-title-bar"></i><b>采购明细</b></div>${filterHtml}<div class="purchase-create-plan-actions">${splitBtnHtml}<button class="btn danger small-btn" type="button" data-batch-remove-skus>移除</button></div></div><div class="purchase-create-table-wrap pb-item-table-wrap"><table class="purchase-create-table"><thead><tr><th><input type="checkbox" data-batch-select-all ${allChecked ? 'checked' : ''}></th><th>序号</th><th>采购计划</th><th>SKU</th><th>品名</th><th>领星SKU</th><th>供应商料号</th><th>团队</th><th>平台</th><th>店铺</th><th>计划采购数量</th><th>采购数量</th><th>采购单价</th><th>上次采购价</th><th>采购金额</th><th>箱规数量</th><th>计划下单日期</th><th>计划交货日期</th><th>备注</th></tr></thead><tbody>${itemRows}</tbody><tfoot><tr><td></td><td>合计</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td data-batch-total="planned">${totalPlanned}</td><td data-batch-total="qty">${totalQty}</td><td></td><td></td><td data-batch-total="amount">${money(totalAmount)}</td><td data-batch-total="boxes">${totalBoxes}</td><td></td><td></td><td></td></tr></tfoot></table></div></section>
      </div>
    </div>
    <footer class="purchase-create-footer pb-footer"><div class="purchase-create-footer-stats"><span class="purchase-create-stat">共 <em data-batch-stat="count">${draft.items.length}</em> 个 SKU</span><span class="purchase-create-stat">采购数量 <em data-batch-stat="qty">${totalQty}</em></span><span class="purchase-create-stat">采购金额 <em data-batch-stat="amount">${money(totalAmount)}</em></span></div><div class="pb-footer-actions"><button class="btn" type="button" data-batch-close2>取消</button><button class="btn" type="button" data-batch-save>保存到待提交</button><button class="btn primary" type="button" data-batch-review>提交审核</button></div></footer>
  </div>`;
  modal.hidden = false;
  if (typeof normalizePurchaseLabels === 'function') normalizePurchaseLabels(modal);
  applyBatchDetailFilter(modal);
  bindBatchEditModal();
}
function syncBatchNavItem(modal, id) {
  const nav = modal.querySelector(`[data-batch-nav="${id}"]`), draft = batchEditState.drafts[id];
  if (!nav || !draft) return;
  const meta = nav.querySelector('.pb-nav-meta'), sub = nav.querySelector('.pb-nav-sub'), top = nav.querySelector('.pb-nav-top');
  if (meta) meta.textContent = `${draft.supplier || '未选择供应商'} · ${draft.purchaseOwner || '未指定采购员'}`;
  if (sub) sub.textContent = `${(draft.items || []).length} 个 SKU · ${money(batchEditOrderAmount(draft))}`;
  const dirty = batchEditIsDirty(id);
  let badge = top?.querySelector('.pb-nav-dirty');
  if (dirty && !badge && top) { badge = document.createElement('span'); badge.className = 'pb-nav-dirty'; badge.textContent = '已修改'; top.appendChild(badge); }
  if (!dirty && badge) badge.remove();
}
function bindBatchEditModal() {
  const modal = $('#batchEditModal');
  modal.querySelectorAll('[data-batch-close],[data-batch-close2]').forEach(button => button.onclick = closeBatchEdit);
  modal.onclick = event => { if (event.target === modal) closeBatchEdit(); };
  modal.querySelectorAll('[data-batch-nav]').forEach(node => node.onclick = event => {
    if (event.target.closest('[data-batch-remove]')) return;
    const id = node.dataset.batchNav;
    if (id !== batchEditState.activeId) { batchEditState.activeId = id; renderBatchEditModal(); }
  });
  modal.querySelectorAll('[data-batch-remove]').forEach(button => button.onclick = () => removeBatchOrder(button.dataset.batchRemove));
  const syncForm = (name, value) => {
    const draft = batchEditState.drafts[batchEditState.activeId]; if (!draft) return;
    draft[name.replace('batch-', '')] = value;
    syncBatchNavItem(modal, batchEditState.activeId);
  };
  modal.querySelectorAll('[data-batch-form]').forEach(input => { const handler = () => syncForm(input.dataset.batchForm, input.value); input.oninput = handler; input.onchange = handler; });
  bindPurchaseSelects(modal, (name, value) => syncForm(name, value));
  modal.querySelectorAll('[data-batch-item]').forEach(input => {
    const handler = () => {
      const draft = batchEditState.drafts[batchEditState.activeId]; if (!draft) return;
      const item = draft.items[Number(input.dataset.batchItem)]; if (!item) return;
      item[input.dataset.batchField] = input.dataset.batchField === 'remark' ? input.value : Number(input.value) || 0;
      if (input.dataset.batchField !== 'remark') {
        const lineAmountCell = modal.querySelector(`[data-batch-amount="${input.dataset.batchItem}"]`);
        if (lineAmountCell) lineAmountCell.textContent = money(item.orderQty * item.unitPrice);
        const totalQty = draft.items.reduce((sum, line) => sum + (Number(line.orderQty) || 0), 0);
        const totalAmount = draft.items.reduce((sum, line) => sum + (Number(line.orderQty) || 0) * (Number(line.unitPrice) || 0), 0);
        const totalQtyCell = modal.querySelector('[data-batch-total="qty"]'), totalAmountCell = modal.querySelector('[data-batch-total="amount"]');
        if (totalQtyCell) totalQtyCell.textContent = totalQty; if (totalAmountCell) totalAmountCell.textContent = money(totalAmount);
        const statQty = modal.querySelector('[data-batch-stat="qty"]'), statAmount = modal.querySelector('[data-batch-stat="amount"]');
        if (statQty) statQty.textContent = totalQty; if (statAmount) statAmount.textContent = money(totalAmount);
      }
      syncBatchNavItem(modal, batchEditState.activeId);
    };
    input.oninput = handler; input.onchange = handler;
  });
  modal.querySelectorAll('[data-batch-filter]').forEach(ctrl => {
    const handler = () => {
      batchEditState.detailFilter[ctrl.dataset.batchFilter] = ctrl.value;
      applyBatchDetailFilter(modal);
    };
    ctrl.oninput = handler;
    ctrl.onchange = handler;
  });
  const resetFilterBtn = modal.querySelector('[data-batch-filter-reset]');
  if (resetFilterBtn) resetFilterBtn.onclick = () => {
    batchEditState.detailFilter = { codeType: 'sku', code: '', productName: '', team: '' };
    modal.querySelectorAll('[data-batch-filter]').forEach(ctrl => {
      ctrl.value = ctrl.dataset.batchFilter === 'codeType' ? 'sku' : '';
    });
    applyBatchDetailFilter(modal);
  };
  const selectAll = modal.querySelector('[data-batch-select-all]');
  if (selectAll) selectAll.onchange = () => {
    const activeId = batchEditState.activeId, draft = batchEditState.drafts[activeId];
    if (!draft) return;
    const set = batchEditState.checkedByOrder[activeId] || (batchEditState.checkedByOrder[activeId] = new Set());
    modal.querySelectorAll('[data-batch-item-row]').forEach(tr => {
      if (tr.hidden) return;
      const item = draft.items[Number(tr.dataset.batchItemRow)];
      const cb = tr.querySelector('[data-batch-item-check]');
      if (!item || !cb) return;
      selectAll.checked ? set.add(item.id) : set.delete(item.id);
      cb.checked = selectAll.checked;
    });
  };
  modal.querySelectorAll('[data-batch-item-check]').forEach(cb => cb.onchange = () => {
    const activeId = batchEditState.activeId, draft = batchEditState.drafts[activeId];
    if (!draft) return;
    const set = batchEditState.checkedByOrder[activeId] || (batchEditState.checkedByOrder[activeId] = new Set());
    const item = draft.items[Number(cb.dataset.batchItemCheck)];
    if (!item) return;
    cb.checked ? set.add(item.id) : set.delete(item.id);
    if (selectAll) selectAll.checked = draft.items.length > 0 && draft.items.every(entry => set.has(entry.id));
  });
  const splitBtn = modal.querySelector('[data-batch-split]');
  if (splitBtn) splitBtn.onclick = async () => {
    const activeId = batchEditState.activeId, draft = batchEditState.drafts[activeId], row = batchEditOrder(activeId);
    if (!draft || !row) return;
    const set = batchEditState.checkedByOrder[activeId] || new Set();
    const picked = draft.items.filter(item => set.has(item.id));
    if (!picked.length) { toast('请先勾选需要拆出的采购明细', 'error'); return; }
    if (picked.length >= draft.items.length) { toast('不能将全部 SKU 拆出，请至少在原采购单保留 1 个 SKU', 'error'); return; }
    const skus = picked.map(item => item.sku).join('、');
    const ok = await askConfirm(`确认将选中的 ${picked.length} 个 SKU（${skus}）从 ${row.midNo} 拆出生成新采购单吗？`, '拆采购单', '确认拆单');
    if (!ok) return;
    const { newDoc, pickedIds } = createSplitOrderFromSource(row, draft, picked);
    draft.items = draft.items.filter(entry => !pickedIds.has(entry.id));
    if (batchEditState.originals[activeId]?.items) batchEditState.originals[activeId].items = batchEditState.originals[activeId].items.filter(entry => !pickedIds.has(entry.id));
    pickedIds.forEach(id => set.delete(id));
    batchEditState.ids.unshift(newDoc.id);
    batchEditState.drafts[newDoc.id] = batchEditSnapshot(newDoc);
    batchEditState.originals[newDoc.id] = batchEditSnapshot(newDoc);
    batchEditState.checkedByOrder[newDoc.id] = new Set();
    batchEditState.splitIds.add(newDoc.id);
    batchEditState.activeId = newDoc.id;
    renderBatchEditModal(); renderTabs(); renderTable();
    toast(`已拆出新采购单 ${newDoc.midNo}`);
  };
  const removeSkusBtn = modal.querySelector('[data-batch-remove-skus]');
  if (removeSkusBtn) removeSkusBtn.onclick = async () => {
    const activeId = batchEditState.activeId, draft = batchEditState.drafts[activeId], row = batchEditOrder(activeId);
    if (!draft || !row) return;
    const set = batchEditState.checkedByOrder[activeId] || new Set();
    const picked = draft.items.filter(item => set.has(item.id));
    if (!picked.length) { toast('请先勾选需要移除的采购明细', 'error'); return; }
    if (picked.length >= draft.items.length) { toast('采购单至少保留 1 个 SKU，如需整单取消请使用「作废」', 'error'); return; }
    const skus = picked.map(item => item.sku).join('、');
    const ok = await askConfirm(`确认从采购单 ${row.midNo} 移除选中的 ${picked.length} 个 SKU（${skus}）吗？`, '移除 SKU', '确认移除');
    if (!ok) return;
    const pickedIds = new Set(picked.map(item => item.id));
    row.items = (row.items || []).filter(entry => !pickedIds.has(entry.id));
    row.updatedBy = loginAccount || 'Admin'; row.updatedAt = '2026-09-03 16:40';
    recalcPurchaseOrder(row);
    draft.items = draft.items.filter(entry => !pickedIds.has(entry.id));
    if (batchEditState.originals[activeId]?.items) batchEditState.originals[activeId].items = batchEditState.originals[activeId].items.filter(entry => !pickedIds.has(entry.id));
    pickedIds.forEach(id => set.delete(id));
    renderBatchEditModal(); renderTable();
    toast(`已移除 ${picked.length} 个 SKU`);
  };
  const saveButton = modal.querySelector('[data-batch-save]'); if (saveButton) saveButton.onclick = () => saveBatchEdits(false);
  const reviewButton = modal.querySelector('[data-batch-review]'); if (reviewButton) reviewButton.onclick = () => saveBatchEdits(true);
}
function removeBatchOrder(id) {
  batchEditState.ids = batchEditState.ids.filter(item => item !== id);
  delete batchEditState.drafts[id];
  delete batchEditState.originals[id];
  delete batchEditState.checkedByOrder[id];
  if (!batchEditState.ids.length) {
    closeBatchEdit(); toast('已移除全部采购单，本次批量编辑取消');
    state.selected.clear(); applyFilters(false); renderTabs(); renderTable(); syncSelection();
    return;
  }
  if (batchEditState.activeId === id) batchEditState.activeId = batchEditState.ids[0];
  renderBatchEditModal();
}
function closeBatchEdit() { $('#batchEditModal').hidden = true; }
function showBatchSupplierError(orderNo, supplier, skus) {
  const panel = $('#batchEditModal .purchase-batch-panel');
  if (!panel) return;
  panel.querySelectorAll('.pb-supplier-error-banner').forEach(el => el.remove());
  panel.insertAdjacentHTML('afterbegin', supplierErrorBannerHtml(orderNo, supplier, skus));
  bindGotoProductList(panel);
  panel.scrollTop = 0;
}
async function saveBatchEdits(asReview) {
  const missing = batchEditState.ids.find(id => {
    const draft = batchEditState.drafts[id];
    return ['supplier', 'warehouse', 'purchaseOwner', 'purchaseSubject', 'settlement'].some(key => !draft[key]);
  });
  if (missing) {
    const doc = batchEditOrder(missing);
    batchEditState.activeId = missing; renderBatchEditModal();
    toast(`${doc.midNo} 存在未填写的必填项（供应商/采购仓/采购员/结算方式/采购主体），已定位到该单，请补全后再提交`, 'error');
    return;
  }
  const emptyItemOrder = batchEditState.ids.find(id => !(batchEditState.drafts[id]?.items || []).length);
  if (emptyItemOrder) {
    const doc = batchEditOrder(emptyItemOrder);
    batchEditState.activeId = emptyItemOrder; renderBatchEditModal();
    toast(`${doc.midNo} 请至少保留一个采购 SKU`, 'error');
    return;
  }
  const invalidQtyOrder = batchEditState.ids.find(id => (batchEditState.drafts[id]?.items || []).some(item => Number(item.orderQty) <= 0));
  if (invalidQtyOrder) {
    const doc = batchEditOrder(invalidQtyOrder);
    batchEditState.activeId = invalidQtyOrder; renderBatchEditModal();
    toast(`${doc.midNo} 存在采购数量小于等于 0 的明细，请修改后再提交`, 'error');
    return;
  }
  const unboundOrder = batchEditState.ids.find(id => {
    const draft = batchEditState.drafts[id];
    return findUnboundSkus(draft.items, draft.supplier).length > 0;
  });
  if (unboundOrder) {
    const doc = batchEditOrder(unboundOrder), draft = batchEditState.drafts[unboundOrder];
    const unbound = findUnboundSkus(draft.items, draft.supplier);
    batchEditState.activeId = unboundOrder; renderBatchEditModal();
    showBatchSupplierError(doc.midNo, draft.supplier, unbound);
    toast(`${doc.midNo} 中部分 SKU 未维护供应商「${draft.supplier}」`, 'error');
    return;
  }
  const count = batchEditState.ids.length;
  const orderNos = batchEditState.ids.map(id => batchEditOrder(id)?.midNo).filter(Boolean).join('、');
  const ok = await askConfirm(asReview ? `确认将采购单 ${orderNos} 提交审核吗？` : `确认将采购单 ${orderNos} 保存到待提交吗？`, asReview ? '提交审核' : '保存到待提交', asReview ? '确认提交' : '确认保存');
  if (!ok) return;
  batchEditState.ids.forEach(id => {
    const row = batchEditOrder(id), draft = batchEditState.drafts[id];
    const items = (draft.items || []).map(snap => ({
      ...snap,
      purchaseQty: Number(snap.orderQty) || 0,
      unitPrice: Number(snap.unitPrice) || 0,
      remark: snap.remark || ''
    }));
    const freight = Number(draft.freight) || 0, discount = Number(draft.discount) || 0, otherFee = Number(draft.otherFee) || 0;
    const purchaseQty = items.reduce((sum, item) => sum + Number(item.purchaseQty || 0), 0);
    const receiveQty = items.reduce((sum, item) => sum + Number(item.receiveQty || 0), 0);
    const itemsAmount = items.reduce((sum, item) => sum + Number(item.purchaseQty || 0) * Number(item.unitPrice || 0), 0);
    Object.assign(row, {
      supplier: draft.supplier, warehouse: draft.warehouse, purchaseOwner: draft.purchaseOwner,
      purchaseSubject: draft.purchaseSubject, settlement: draft.settlement,
      prepayRate: Number(draft.prepayRate) || 0, taxIncluded: draft.taxIncluded, tax: Number(draft.tax) || 0,
      freight, discount, otherFee, remark: draft.remark,
      items, purchaseQty, receiveQty,
      pendingQty: Math.max(purchaseQty - receiveQty, 0),
      amount: Math.max(0, itemsAmount + freight + otherFee - discount),
      totalFees: freight + otherFee,
      updatedBy: 'Admin', updatedAt: '2026-09-03 16:40'
    });
    if (asReview) row.status = '待审核';
    else if (row.status === '已驳回') row.status = '待提交';
  });
  if (!batchEditState.singleMode) state.selected.clear();
  applyFilters(false); renderTabs(); renderTable(); syncSelection();
  closeBatchEdit();
  toast(asReview ? `已提交审核 ${count} 张采购单` : `已保存 ${count} 张采购单到待提交`);
}
// ===== 拆采购单（单个编辑 & 批量编辑共用） =====
function createSplitOrderFromSource(sourceRow, sourceForm, pickedItems) {
  const now = '2026-09-03 16:40', docIndex = purchaseOrders.length + 1;
  const pickedIds = new Set(pickedItems.map(it => it.id));
  const newItems = pickedItems.map((it, idx) => ({ ...it, id: `line-split-${Date.now()}-${idx}`, purchaseQty: Number(it.orderQty ?? it.purchaseQty) || 0, unitPrice: Number(it.unitPrice) || 0, transitQty: 0, arrivedQty: 0, receiveQty: 0, pendingQty: Number(it.orderQty ?? it.purchaseQty) || 0, receiveBatches: [] }));
  const newDoc = {
    id: `po-split-${Date.now()}`, ecNo: '—', lxNo: '—', erpSource: '易仓',
    midNo: `PO202609${String(727000 + docIndex)}`, trackingNo: `PO202609${String(805000 + docIndex)}`,
    supplier: sourceForm?.supplier || sourceRow.supplier || '', supplierCode: sourceRow.supplierCode || '待维护',
    warehouse: sourceForm?.warehouse || sourceRow.warehouse || '',
    purchaseOwner: sourceForm?.purchaseOwner || sourceRow.purchaseOwner || loginAccount,
    purchaseSubject: sourceForm?.purchaseSubject || sourceRow.purchaseSubject || '',
    settlement: sourceForm?.settlement || sourceRow.settlement || '',
    currency: sourceRow.currency || 'CNY',
    taxIncluded: sourceForm?.taxIncluded || sourceRow.taxIncluded || '否',
    prepayRate: Number(sourceForm?.prepayRate ?? sourceRow.prepayRate) || 0,
    freight: 0, discount: 0, otherFee: 0, creator: loginAccount || 'Admin', status: '待提交',
    tax: Number(sourceForm?.tax ?? sourceRow.tax) || 0, receiveDate: '—',
    logistics: [{ no: '—', company: '待维护' }], logisticsIndex: 0, remark: sourceForm?.remark || '', attachments: [],
    updatedBy: loginAccount || 'Admin', createdAt: now, updatedAt: now, items: newItems, totalFees: 0, receiveQty: 0, transitQty: 0, arrivedQty: 0
  };
  recalcPurchaseOrder(newDoc);
  purchaseOrders.unshift(newDoc);
  const rawIds = new Set([...pickedIds].map(id => String(id).replace('plan-sku-', '')));
  sourceRow.items = (sourceRow.items || []).filter(entry => !pickedIds.has(entry.id) && !rawIds.has(entry.id));
  sourceRow.updatedBy = loginAccount || 'Admin'; sourceRow.updatedAt = now;
  recalcPurchaseOrder(sourceRow);
  return { newDoc, pickedIds };
}
document.addEventListener('keydown', event => {
  const modal = $('#batchEditModal');
  if (!modal || modal.hidden) return;
  if (event.key === 'Escape') { closeBatchEdit(); return; }
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const idx = batchEditState.ids.indexOf(batchEditState.activeId);
    if (idx < 0) return;
    const nextIdx = event.key === 'ArrowDown' ? idx + 1 : idx - 1;
    if (nextIdx >= 0 && nextIdx < batchEditState.ids.length) {
      event.preventDefault();
      batchEditState.activeId = batchEditState.ids[nextIdx];
      renderBatchEditModal();
    }
  }
});
function openPurchaseEdit(row) {
  if (!row || !['待提交', '已驳回'].includes(row.status)) return;
  openBatchEditModal([row], { singleMode: true });
}
function showCreateSupplierError(orderNo, supplier, skus) {
  const body = $('#purchaseCreateModal .purchase-create-body');
  if (!body) return;
  body.querySelectorAll('.pb-supplier-error-banner').forEach(el => el.remove());
  body.insertAdjacentHTML('afterbegin', supplierErrorBannerHtml(orderNo, supplier, skus));
  bindGotoProductList(body);
  body.scrollTop = 0;
}
async function savePurchaseOrderEdit(saveAsReview) {
  const form = purchaseCreateState.form, row = purchaseOrders.find(item => item.id === purchaseCreateState.editingRowId);
  const required = [['supplier', '请选择供应商'], ['warehouse', '请选择采购仓'], ['purchaseOwner', '请确认采购员'], ['purchaseSubject', '请选择采购主体'], ['settlement', '请选择结算方式']];
  const missing = required.find(([key]) => !form[key]);
  if (missing) { toast(missing[1], 'error'); return; }
  if (!row) { toast('采购单不存在，无法修改', 'error'); return; }
  const wasRejected = row.status === '已驳回';
  if (!purchaseCreateState.selected.length) { toast('请至少保留一个采购计划 SKU', 'error'); return; }
  if (purchaseCreateState.selected.some(item => Number(item.orderQty) <= 0)) { toast('采购数量必须大于 0', 'error'); return; }
  if (purchaseCreateState.selected.some(item => Number(item.orderQty) < Number(item.receiveQty || 0))) { toast('采购数量不能小于已收货数量', 'error'); return; }
  const unbound = findUnboundSkus(purchaseCreateState.selected, form.supplier);
  if (unbound.length) {
    showCreateSupplierError(row.midNo, form.supplier, unbound);
    toast(`采购单 ${row.midNo} 中部分 SKU 未维护供应商「${form.supplier}」`, 'error');
    return;
  }
  const ok = await askConfirm(saveAsReview ? `确认将采购单 ${row.midNo} 提交审核吗？` : `确认保存采购单 ${row.midNo} 到待提交吗？`, saveAsReview ? '提交审核' : '保存到待提交', saveAsReview ? '确认提交' : '确认保存');
  if (!ok) return;
  const items = purchaseCreateState.selected.map((source, index) => {
    const existing = row.items.find(item => item.id === source.id.replace('plan-sku-', '')) || row.items[index] || {};
    return { ...existing, ...source, id: existing.id || source.id.replace('plan-sku-', ''), purchaseQty: Number(source.orderQty) || 0, unitPrice: Number(source.unitPrice) || 0, receiveQty: Number(existing.receiveQty) || 0, receiveBatches: existing.receiveBatches || [] };
  });
  Object.assign(row, { supplier: form.supplier, warehouse: form.warehouse, purchaseOwner: form.purchaseOwner, purchaseSubject: form.purchaseSubject, settlement: form.settlement, prepayRate: Number(form.prepayRate) || 0, taxIncluded: form.taxIncluded, tax: Number(form.tax) || 0, freight: Number(form.freight) || 0, discount: Number(form.discount) || 0, otherFee: Number(form.otherFee) || 0, remark: form.remark, items, updatedBy: 'Admin', updatedAt: '2026-09-03 16:40' });
  row.purchaseQty = items.reduce((sum, item) => sum + Number(item.purchaseQty || 0), 0);
  row.receiveQty = items.reduce((sum, item) => sum + Number(item.receiveQty || 0), 0);
  row.transitQty = items.reduce((sum, item) => sum + Number(item.transitQty || 0), 0);
  row.arrivedQty = items.reduce((sum, item) => sum + Number(item.arrivedQty || 0), 0);
  row.pendingQty = Math.max(row.purchaseQty - row.receiveQty, 0);
  row.amount = Math.max(0, items.reduce((sum, item) => sum + Number(item.purchaseQty || 0) * Number(item.unitPrice || 0), 0) + row.freight + row.otherFee - row.discount);
  row.totalFees = row.freight + row.otherFee;
  if (saveAsReview) { row.status = '待审核'; } else if (wasRejected) { row.status = '待提交'; }
  purchaseCreateState.editingRowId = null; state.filtered = [...purchaseOrders]; state.page = 1; renderTabs(); renderTable(); closePurchaseCreate(); toast(saveAsReview ? '采购单已提交审核' : wasRejected ? '采购单已保存到待提交' : '采购单信息已保存');
}
function syncPurchaseCreateAddSku() { const button = $('#purchaseCreateModal #openPurchasePlanSku'); if (!button) return; const enabled = ['supplier', 'warehouse', 'purchaseOwner', 'purchaseSubject', 'settlement'].every(key => Boolean(purchaseCreateState.form[key])); button.disabled = !enabled; button.title = enabled ? '' : '请先填写供应商、采购仓、采购员、采购主体和结算方式'; }
function renderPurchaseCreateModal() {
  const modal = $('#purchaseCreateModal'), form = purchaseCreateState.form, editingRow = purchaseOrders.find(item => item.id === purchaseCreateState.editingRowId), editing = Boolean(purchaseCreateState.editingRowId), rejectedEdit = editing && editingRow && editingRow.status === '已驳回', canSplit = Boolean(editingRow && editingRow.status === '待提交'), title = editing ? '编辑采购单' : '新建采购单', subtitle = editing ? (rejectedEdit ? '编辑已驳回采购单，可保存到待提交或直接提交审核' : '编辑采购单信息，保存后可重新提交审核') : '从采购计划选择 SKU，填写采购单基础信息', submitText = editing ? '保存' : '提交', canAddSku = ['supplier', 'warehouse', 'purchaseOwner', 'purchaseSubject', 'settlement'].every(key => Boolean(form[key]));
  const totals = purchaseCreateTotals();
  const addSkuButton = editing ? (canSplit ? `<button class="btn small-btn" type="button" id="openCreateSplitOrder">拆单</button><button class="btn danger small-btn" type="button" id="removeCreateSelectedSkus">移除</button>` : `<button class="btn danger small-btn" type="button" id="removeCreateSelectedSkus">移除</button>`) : `<button class="btn primary small-btn" type="button" id="openPurchasePlanSku" ${canAddSku ? '' : 'disabled'}>＋ 新增 SKU</button><button class="btn danger small-btn" type="button" id="removeCreateSelectedSkus">移除</button>`;
  const checkHead = `<th><input type="checkbox" data-create-select-all ${purchaseCreateState.selected.length && purchaseCreateState.selected.every(item => purchaseCreateState.checkedIds.has(item.id)) ? 'checked' : ''}></th>`;
  const footerBtns = editing ? `<button class="btn" type="button" data-create-save-draft>保存到待提交</button><button class="btn primary" type="button" data-create-submit-review>提交审核</button>` : `<button class="btn primary" type="button" data-create-submit>${submitText}</button>`;
  modal.innerHTML = `<div class="purchase-create-dialog"><header class="purchase-create-header"><div><h2>${title}</h2><span>${subtitle}</span></div><button class="purchase-create-close" type="button" aria-label="关闭采购单弹窗">×</button></header><div class="purchase-create-body"><section class="purchase-create-section purchase-create-base-section"><div class="purchase-create-section-title"><i class="purchase-create-title-bar"></i>采购单资料</div><div class="purchase-create-grid">${purchaseCreateField('供应商', purchaseCreateSelect('supplier', '请选择供应商', suppliers, form.supplier), true)}${purchaseCreateField('采购仓', purchaseCreateSelect('warehouse', '请选择采购仓', warehouses, form.warehouse), true)}${purchaseCreateField('采购员', purchaseCreateSelect('purchaseOwner', '请选择采购员', purchaseOwnerOptions, form.purchaseOwner), true)}${purchaseCreateField('结算方式', purchaseCreateSelect('settlement', '请选择结算方式', settlementOptions, form.settlement), true)}${purchaseCreateField('采购主体', purchaseCreateSelect('purchaseSubject', '请选择采购主体', purchaseSubjects, form.purchaseSubject), true)}${purchaseCreateField('预付比例', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-create-form="prepayRate" type="number" min="0" max="100" value="${form.prepayRate}"><span>%</span></div>`)}${purchaseCreateField('是否含税', purchaseCreateSelect('taxIncluded', '请选择是否含税', ['否', '是'], form.taxIncluded))}${purchaseCreateField('税率', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-create-form="tax" type="number" min="0" max="100" value="${form.tax}"><span>%</span></div>`)}${purchaseCreateField('运费', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-create-form="freight" type="number" min="0" step="0.01" value="${form.freight}" placeholder="请输入运费"><span>¥</span></div>`)}${purchaseCreateField('优惠金额', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-create-form="discount" type="number" min="0" step="0.01" value="${form.discount}" placeholder="请输入优惠金额"><span>¥</span></div>`)}${purchaseCreateField('其他费用', `<div class="purchase-create-suffix"><input class="purchase-create-control" data-create-form="otherFee" type="number" min="0" step="0.01" value="${form.otherFee}" placeholder="请输入其他费用"><span>¥</span></div>`)}${purchaseCreateField('备注', `<textarea class="purchase-create-textarea" data-create-form="remark" placeholder="请输入备注">${form.remark}</textarea>`)}</div></section><section class="purchase-create-section purchase-create-plan-section"><div class="purchase-create-plan-toolbar"><div class="purchase-create-plan-title"><i class="purchase-create-title-bar"></i><b>采购明细</b></div><div class="purchase-create-plan-actions">${addSkuButton}</div></div><div class="purchase-create-table-wrap"><table class="purchase-create-table"><thead><tr>${checkHead}<th>序号</th><th>采购计划</th><th>SKU</th><th>品名</th><th>团队</th><th>平台</th><th>店铺</th><th>计划采购数量</th><th>采购数量</th><th>采购单价</th><th>采购金额</th><th>箱规数量</th><th>计划下单日期</th><th>计划交货日期</th><th>备注</th></tr></thead><tbody>${selectedPurchasePlanRows()}</tbody><tfoot>${purchaseCreateTotalsRow()}</tfoot></table></div></section></div><footer class="purchase-create-footer"><div class="purchase-create-footer-stats"><span class="purchase-create-stat">已选 <em data-stat="count">${purchaseCreateState.selected.length}</em> 个 SKU</span><span class="purchase-create-stat">采购数量 <em data-stat="qty">${totals.qty}</em></span><span class="purchase-create-stat">采购金额 <em data-stat="amount">${money(totals.amount)}</em></span></div><div><button class="btn" type="button" data-create-close>取消</button>${footerBtns}</div></footer></div>`;
  modal.hidden = false; bindPurchaseCreateModal(); syncPurchaseCreateAddSku();
}
function initPurchaseCreate() { const trigger = $('#openPurchaseCreate'); if (trigger) trigger.onclick = () => { resetPurchaseCreate(); renderPurchaseCreateModal(); }; }
const purchaseFeeApportionState = { form: { type: '运费', amount: '', startDate: '', endDate: '', rule: '按数量分摊', owner: 'Admin', remark: '' }, query: { docNo: '', team: '', batchNo: '' }, rows: [], selectedKeys: new Set() };
function purchaseFeeRows() {
  return purchaseOrders.flatMap(order => receiveDetailRows(order).map(item => ({ key: `${order.id}-${item.batchId}`, orderId: order.id, itemId: item.itemId, orderNo: order.midNo, erpNo: order.erpSource === '易仓' ? order.ecNo : order.lxNo, batchNo: item.batchNo, planNo: item.planNo, sku: item.sku, name: item.name, icon: item.icon, sellerSku: item.sellerSku, lingxingSku: item.lingxingSku, store: item.store, team: item.team, qty: item.receiveQty, remark: item.receiveRemark, receiveDate: item.date, freight: item.freight || 0, materialFee: item.materialFee || 0, otherInboundFee: item.otherFee || 0 })));
}
function filteredPurchaseFeeRows() { const query = purchaseFeeApportionState.query; return purchaseFeeRows().filter(row => (!query.docNo || [row.orderNo, row.erpNo].some(value => String(value || '').toLowerCase().includes(query.docNo.toLowerCase()))) && (!query.team || row.team === query.team) && (!query.batchNo || row.batchNo.toLowerCase().includes(query.batchNo.toLowerCase()))); }
function purchaseFeeTypeAmount(row, type) { return type === '运费' ? Number(row.freight) || 0 : type === '辅料包材费' ? Number(row.materialFee) || 0 : Number(row.otherInboundFee) || 0; }
function recalcPurchaseFeeAmounts() { const type = purchaseFeeApportionState.form.type, rule = purchaseFeeApportionState.form.rule, total = Number(purchaseFeeApportionState.form.amount) || 0, rows = purchaseFeeApportionState.rows.filter(row => purchaseFeeApportionState.selectedKeys.has(row.key)); const bases = rows.map(row => rule === '按金额分摊' ? purchaseFeeTypeAmount(row, type) : Number(row.qty) || 0), baseTotal = bases.reduce((sum, value) => sum + value, 0), amounts = new Map(); let allocated = 0; rows.forEach((row, index) => { const amount = !total || !baseTotal ? 0 : index === rows.length - 1 ? total - allocated : Number((total * bases[index] / baseTotal).toFixed(2)); allocated += amount; amounts.set(row.key, amount); }); rows.forEach(row => { const cell = $(`[data-fee-apportion-amount="${row.key}"]`); if (cell) cell.textContent = money(amounts.get(row.key) || 0); }); const summaryTotal = [...amounts.values()].reduce((sum, value) => sum + value, 0), countEl = $('#purchaseFeeSelectedCount'), skuEl = $('#purchaseFeeSkuCount'), qtyEl = $('#purchaseFeeQtyTotal'), totalEl = $('#purchaseFeeTotal'); if (countEl) countEl.textContent = rows.length; if (skuEl) skuEl.textContent = new Set(rows.map(row => row.sku)).size; if (qtyEl) qtyEl.textContent = rows.reduce((sum, row) => sum + Number(row.qty || 0), 0); if (totalEl) totalEl.textContent = money(summaryTotal); }
function purchaseFeeTableRows() { if (!purchaseFeeApportionState.rows.length) return '<tr><td colspan="14" class="purchase-fee-empty">未查询到符合条件的收货批次，请调整筛选条件</td></tr>'; return purchaseFeeApportionState.rows.map(row => `<tr><td><input type="checkbox" data-fee-row="${row.key}" ${purchaseFeeApportionState.selectedKeys.has(row.key) ? 'checked' : ''}></td><td>${row.batchNo}</td><td>${row.planNo}</td><td class="purchase-create-sku"><span class="sku-thumb">${row.icon}</span><b>${row.sku}</b></td><td>${row.lingxingSku}</td><td>${row.name}</td><td>${row.store}</td><td>${row.team}</td><td>${row.qty}</td><td>${row.remark || '—'}</td><td>${money(row.freight)}</td><td>${money(row.materialFee)}</td><td>${money(row.otherInboundFee)}</td><td class="purchase-fee-apportion-cell" data-fee-apportion-amount="${row.key}">${money(0)}</td></tr>`).join(''); }
function renderPurchaseFeeApportionModal() { const modal = $('#purchaseFeeApportionModal'), form = purchaseFeeApportionState.form; modal.innerHTML = `<div class="purchase-fee-apportion-dialog"><header class="purchase-fee-apportion-header"><div><h2>采购运费分摊</h2><span>按收货批次筛选采购单，将费用分摊到对应 SKU</span></div><button class="purchase-fee-apportion-close" type="button" aria-label="关闭采购运费分摊">×</button></header><div class="purchase-fee-apportion-body"><section class="purchase-fee-section"><div class="purchase-fee-section-title">费用资料</div><div class="purchase-fee-form-grid">${purchaseCreateField('费用类型', purchaseCreateSelect('fee-type', '请选择费用类型', ['运费', '辅料包材费', '其他入库费'], form.type), true)}${purchaseCreateField('费用金额', `<input class="purchase-create-control" data-fee-form="amount" type="number" min="0" step="0.01" value="${form.amount}" placeholder="请输入费用金额">`, true)}${purchaseCreateField('费用周期', `<div class="purchase-fee-date-range"><input class="purchase-create-control" data-fee-form="startDate" type="date" value="${form.startDate}"><span>至</span><input class="purchase-create-control" data-fee-form="endDate" type="date" value="${form.endDate}"></div>`, true)}${purchaseCreateField('分摊规则', purchaseCreateSelect('fee-rule', '请选择分摊规则', ['按数量分摊', '按金额分摊'], form.rule), true)}${purchaseCreateField('负责人', purchaseCreateSelect('fee-owner', '请选择负责人', creators, form.owner), true)}${purchaseCreateField('备注', `<textarea class="purchase-fee-remark" data-fee-form="remark" placeholder="请输入备注">${form.remark}</textarea>`)}</div></section><section class="purchase-fee-section"><div class="purchase-fee-section-title">收货批次筛选</div><div class="purchase-fee-query"><input class="purchase-create-control" data-fee-filter="docNo" value="${purchaseFeeApportionState.query.docNo}" placeholder="采购单号"><div class="purchase-fee-query-select">${purchaseCreateSelect('fee-filter-team', '团队（全部）', teams, purchaseFeeApportionState.query.team)}</div><input class="purchase-create-control" data-fee-filter="batchNo" value="${purchaseFeeApportionState.query.batchNo}" placeholder="收货批次号"><div class="purchase-fee-query-actions"><button class="btn primary" type="button" data-fee-search>查询</button><button class="btn" type="button" data-fee-reset>重置</button></div></div></section><section class="purchase-fee-section purchase-fee-batch-section"><div class="purchase-fee-section-head"><span class="purchase-fee-section-title">收货批次</span><span class="purchase-fee-section-hint">查询结果将自动全量纳入分摊</span></div><div class="purchase-fee-table-wrap"><table class="purchase-fee-table"><thead><tr><th><input type="checkbox" data-fee-select-all ${purchaseFeeApportionState.rows.length && purchaseFeeApportionState.rows.every(row => purchaseFeeApportionState.selectedKeys.has(row.key)) ? 'checked' : ''}></th><th>批次号</th><th>计划号</th><th>SKU</th><th>领星SKU</th><th>品名</th><th>店铺</th><th>团队</th><th>收货数量</th><th>备注</th><th>运费</th><th>辅料包材费</th><th>其他入库费</th><th>本次分摊金额</th></tr></thead><tbody>${purchaseFeeTableRows()}</tbody></table></div><div class="purchase-fee-summary">已纳入 <b id="purchaseFeeSelectedCount">0</b> 个批次 · 涉及 <b id="purchaseFeeSkuCount">0</b> 个 SKU · 共 <b id="purchaseFeeQtyTotal">0</b> 件 · 本次分摊合计 <b id="purchaseFeeTotal">¥ 0.00</b></div></section></div><footer class="purchase-fee-apportion-footer"><button class="btn" type="button" data-fee-close>取消</button><button class="btn" type="button" data-fee-reset-form>重置</button><button class="btn primary" type="button" data-fee-submit>提交</button></footer></div>`; modal.hidden = false; bindPurchaseFeeApportionModal(); recalcPurchaseFeeAmounts(); }
function bindPurchaseFeeApportionModal() { const modal = $('#purchaseFeeApportionModal'); modal.querySelector('.purchase-fee-apportion-close').onclick = closePurchaseFeeApportion; modal.querySelector('[data-fee-close]').onclick = closePurchaseFeeApportion; modal.onclick = event => { if (event.target === modal) closePurchaseFeeApportion(); }; modal.querySelectorAll('[data-fee-form]').forEach(input => input.oninput = input.onchange = () => { purchaseFeeApportionState.form[input.dataset.feeForm] = input.value; recalcPurchaseFeeAmounts(); }); bindPurchaseSelects(modal, (name, value) => { const key = name.replace('fee-', ''); if (key === 'filter-team') purchaseFeeApportionState.query.team = value; else { purchaseFeeApportionState.form[key] = value; recalcPurchaseFeeAmounts(); } }); modal.querySelectorAll('[data-fee-filter]').forEach(input => input.oninput = () => { purchaseFeeApportionState.query[input.dataset.feeFilter] = input.value; }); modal.querySelector('[data-fee-search]').onclick = () => { purchaseFeeApportionState.rows = filteredPurchaseFeeRows(); purchaseFeeApportionState.selectedKeys = new Set(purchaseFeeApportionState.rows.map(row => row.key)); renderPurchaseFeeApportionModal(); }; modal.querySelector('[data-fee-reset]').onclick = () => { purchaseFeeApportionState.query = { docNo: '', team: '', batchNo: '' }; purchaseFeeApportionState.rows = purchaseFeeRows(); purchaseFeeApportionState.selectedKeys = new Set(purchaseFeeApportionState.rows.map(row => row.key)); renderPurchaseFeeApportionModal(); }; modal.querySelectorAll('[data-fee-row]').forEach(input => input.onchange = () => { input.checked ? purchaseFeeApportionState.selectedKeys.add(input.dataset.feeRow) : purchaseFeeApportionState.selectedKeys.delete(input.dataset.feeRow); recalcPurchaseFeeAmounts(); }); const all = modal.querySelector('[data-fee-select-all]'); if (all) all.onchange = () => { purchaseFeeApportionState.rows.forEach(row => all.checked ? purchaseFeeApportionState.selectedKeys.add(row.key) : purchaseFeeApportionState.selectedKeys.delete(row.key)); renderPurchaseFeeApportionModal(); }; modal.querySelector('[data-fee-reset-form]').onclick = () => { purchaseFeeApportionState.form = { type: '运费', amount: '', startDate: '', endDate: '', rule: '按数量分摊', owner: 'Admin', remark: '' }; renderPurchaseFeeApportionModal(); }; modal.querySelector('[data-fee-submit]').onclick = submitPurchaseFeeApportion; }
function closePurchaseFeeApportion() { $('#purchaseFeeApportionModal').hidden = true; }
function submitPurchaseFeeApportion() { const form = purchaseFeeApportionState.form, selected = purchaseFeeApportionState.rows.filter(row => purchaseFeeApportionState.selectedKeys.has(row.key)), amount = Number(form.amount) || 0; if (!form.type || !form.rule || !form.owner) { toast('请填写完整的费用资料', 'error'); return; } if (!amount) { toast('请输入大于 0 的费用金额', 'error'); return; } if (!selected.length) { toast('请至少选择一个收货批次', 'error'); return; } const rows = selected.map(row => ({ ...row })), bases = rows.map(row => form.rule === '按金额分摊' ? purchaseFeeTypeAmount(row, form.type) : Number(row.qty) || 0), baseTotal = bases.reduce((sum, value) => sum + value, 0); if (!baseTotal) { toast('当前批次没有可用于分摊的数量或金额', 'error'); return; } let allocated = 0; rows.forEach((row, index) => { const part = index === rows.length - 1 ? amount - allocated : Number((amount * bases[index] / baseTotal).toFixed(2)); allocated += part; const doc = purchaseOrders.find(item => item.id === row.orderId), item = doc?.items.find(item => item.id === row.itemId); if (item) { item.purchaseFeeAllocations = item.purchaseFeeAllocations || []; item.purchaseFeeAllocations.push({ type: form.type, amount: part, rule: form.rule, owner: form.owner, remark: form.remark, startDate: form.startDate, endDate: form.endDate }); if (form.type === '运费') item.freight = Number(item.freight || 0) + part; if (form.type === '辅料包材费') item.materialFee = Number(item.materialFee || 0) + part; if (form.type === '其他入库费') item.otherFee = Number(item.otherFee || 0) + part; } }); closePurchaseFeeApportion(); toast(`采购${form.type}分摊成功，共 ${selected.length} 个收货批次`); }
function initPurchaseFeeApportion() { const trigger = $('#openPurchaseFeeApportion'); if (trigger) trigger.onclick = () => { purchaseFeeApportionState.form = { type: '运费', amount: '', startDate: '', endDate: '', rule: '按数量分摊', owner: 'Admin', remark: '' }; purchaseFeeApportionState.query = { docNo: '', team: '', batchNo: '' }; purchaseFeeApportionState.rows = purchaseFeeRows(); purchaseFeeApportionState.selectedKeys = new Set(purchaseFeeApportionState.rows.map(row => row.key)); renderPurchaseFeeApportionModal(); }; }
const purchaseReceiveOpenOriginal = openPurchaseReceive;
openPurchaseReceive = function (row) { purchaseReceiveOpenOriginal(row); normalizePurchaseLabels($('#purchaseReceiveModal')); };
const purchaseCreateRenderOriginal = renderPurchaseCreateModal;
renderPurchaseCreateModal = function () { purchaseCreateRenderOriginal(); normalizePurchaseLabels($('#purchaseCreateModal')); };
const purchasePlanSkuRenderOriginal = renderPurchasePlanSkuModal;
renderPurchasePlanSkuModal = function () { purchasePlanSkuRenderOriginal(); normalizePurchaseLabels($('#purchasePlanSkuModal')); };
const purchaseFeeRenderOriginal = renderPurchaseFeeApportionModal;
renderPurchaseFeeApportionModal = function () { purchaseFeeRenderOriginal(); normalizePurchaseLabels($('#purchaseFeeApportionModal')); };
document.addEventListener('keydown', event => { if (event.key === 'Escape') closePurchaseFeeApportion(); });
initPurchaseFeeApportion();
initWatermark(); initQueryExpand(); multiConfigs.forEach(config => initMulti(...config)); initResponsiveQueryLayout(); initPurchaseCreate(); renderTabs(); renderTable();

/* 批量/单笔收货展示统一补充采购计划与团队信息，查询区将收货相关条件前置。 */
purchaseReceiveRows = function (row) { return row.items.map((item, index) => ({ ...item, index, remain: Math.max(0, Math.min(Number(item.arrivedQty || 0) - Number(item.receiveQty || 0), Number(item.purchaseQty || 0) - Number(item.receiveQty || 0))) })); };
renderPurchaseBatchReceiveModal = function (orders, rows) {
  const body = rows.map((item, index) => `<tr class="purchase-batch-item-row ${item.remain ? '' : 'is-unavailable'}" data-row-index="${index}" data-order-id="${item.orderId}" data-purchase-qty="${item.purchaseQty}" data-receive-qty="${item.receiveQty}" data-remain-qty="${item.remain}"><td>${item.orderNo}</td><td>${item.sku}</td><td>${item.lingxingSku}</td><td class="purchase-batch-product"><div class="purchase-batch-product-content"><span class="thumb">${item.icon}</span><span class="purchase-batch-product-name" title="${item.name}">${item.name}</span></div></td><td>${item.supplier}</td><td>${item.warehouse}</td><td>${item.planNo}</td><td>${item.team}</td><td>${item.purchaseQty}</td><td>${item.receiveQty}</td><td>${item.remain}</td><td><input class="purchase-batch-input" type="number" min="0" max="${item.remain}" step="1" data-row-index="${index}" placeholder="请输入" ${item.remain ? '' : 'disabled'}><div class="purchase-batch-row-error"></div></td></tr>`).join('');
  return `<div class="purchase-batch-dialog"><header class="purchase-batch-header"><div><h2>批量收货</h2><span>仅支持待收货、部分收货状态，仅展示剩余可收大于 0 的SKU</span></div><button class="purchase-batch-close" type="button" aria-label="关闭批量收货">×</button></header><div class="purchase-batch-body"><div class="purchase-batch-query"><input class="control common-input" data-batch-filter="orderNo" aria-label="查询采购单号" placeholder="采购单号，支持输入多个"><div class="purchase-batch-sku-query"><select data-batch-sku-type data-native-select="true" aria-label="SKU 查询类型"><option value="sku">SKU</option><option value="lingxingSku">领星 SKU</option></select><input class="control common-input" data-batch-filter="skuKeyword" aria-label="查询 SKU" placeholder="请输入多个 SKU，使用逗号或空格分隔"></div><input class="control common-input" data-batch-filter="planNo" aria-label="查询采购计划号" placeholder="采购计划号，多个请用逗号或空格隔开"><div class="multi" id="batchTeamMulti"><div class="multi-trigger" data-trigger>团队</div><div class="dropdown" data-menu></div></div><div class="multi" id="batchSupplierMulti"><div class="multi-trigger" data-trigger>供应商</div><div class="dropdown" data-menu></div></div><div class="multi" id="batchWarehouseMulti"><div class="multi-trigger" data-trigger>采购仓库</div><div class="dropdown" data-menu></div></div><div class="purchase-batch-query-actions"><button class="btn primary" type="button" data-batch-filter-action="search">查询</button><button class="btn" type="button" data-batch-filter-action="reset">重置</button></div></div><div class="purchase-batch-detail-section"><div class="purchase-batch-toolbar"><b>收货明细</b><button class="btn" type="button" data-batch-receive-action="fill">按剩余可收数量填充</button></div><div class="purchase-batch-table-wrap"><table class="purchase-batch-table"><thead><tr><th>采购单号</th><th>SKU</th><th>领星 SKU</th><th>品名</th><th>供应商</th><th>采购仓库</th><th>采购计划</th><th>团队</th><th>采购数量</th><th>累计收货</th><th>剩余可收</th><th>本次收货数量<em class="purchase-batch-required">*</em></th></tr></thead><tbody>${body || '<tr><td colspan="12" class="purchase-batch-empty">没有可收货的明细</td></tr>'}<tr class="purchase-batch-no-results" hidden><td colspan="12">暂无符合条件的收货明细</td></tr></tbody><tfoot><tr class="purchase-batch-total-row"><td colspan="8">合计</td><td data-batch-total="purchase">0</td><td data-batch-total="received">0</td><td data-batch-total="remaining">0</td><td data-batch-total="current">0</td></tr></tfoot></table></div></div></div><footer class="purchase-batch-footer"><span class="purchase-batch-stats">涉及采购单：<b data-batch-summary="orders">0</b> · SKU：<b data-batch-summary="skus">0</b> · 本次收货：<b data-batch-summary="qty">0</b> · 收货后剩余：<b data-batch-summary="afterRemaining">0</b></span><div><button class="btn" type="button" data-batch-receive-action="cancel">取消</button><button class="btn primary" type="button" data-batch-receive-action="submit">确认收货</button></div></footer></div>`;
};
batchPurchaseReceiveRows = function (orders) { return orders.flatMap(order => order.items.map(item => ({ orderId: order.id, orderNo: order.midNo, supplier: order.supplier, warehouse: order.warehouse, planNo: item.planNo, team: item.team, itemId: item.id, sku: item.sku, lingxingSku: item.lingxingSku || '—', name: item.name, icon: item.icon, purchaseQty: Number(item.purchaseQty || 0), receiveQty: Number(item.receiveQty || 0), remain: Math.max(0, Math.min(Number(item.arrivedQty || 0) - Number(item.receiveQty || 0), Number(item.purchaseQty || 0) - Number(item.receiveQty || 0))) }))).filter(item => item.remain > 0); };
const openPurchaseBatchReceiveBase = openPurchaseBatchReceive;
openPurchaseBatchReceive = function () {
  openPurchaseBatchReceiveBase();
  const modal = $('#purchaseBatchReceiveModal');
  if (modal.hidden) return;
  const eligibleOrders = purchaseOrders.filter(order => ['待收货', '部分收货'].includes(order.status) && !order.hasPendingChange);
  const rows = batchPurchaseReceiveRows(eligibleOrders);
  const fields = [...modal.querySelectorAll('[data-batch-filter]')];
  const skuTypeField = modal.querySelector('[data-batch-sku-type]');
  const skuKeywordField = modal.querySelector('[data-batch-filter="skuKeyword"]');
  const multiState = { supplier: [], warehouse: [], team: [] };
  const multiDefs = [['#batchSupplierMulti', suppliers, 'supplier', '供应商'], ['#batchWarehouseMulti', warehouses, 'warehouse', '采购仓库'], ['#batchTeamMulti', teams, 'team', '团队']];
  const apply = () => {
    const criteria = Object.fromEntries(fields.map(field => [field.dataset.batchFilter, field.value.trim().toLowerCase()]));
    const orderNos = splitValues(criteria.orderNo || '');
    const skuValues = splitValues(criteria.skuKeyword || '');
    const skuType = skuTypeField?.value || 'sku';
    let visible = 0;
    modal.querySelectorAll('.purchase-batch-item-row').forEach(tr => {
      const item = rows[Number(tr.dataset.rowIndex)];
      const skuText = String(item?.[skuType] || '').toLowerCase();
      const show = !!item && (!orderNos.length || orderNos.some(no => item.orderNo.toLowerCase().includes(no))) && (!multiState.supplier.length || multiState.supplier.includes(item.supplier)) && (!multiState.warehouse.length || multiState.warehouse.includes(item.warehouse)) && (!multiState.team.length || multiState.team.includes(item.team)) && (!skuValues.length || skuValues.some(value => skuText.includes(value))) && (!criteria.planNo || item.planNo.toLowerCase().includes(criteria.planNo));
      tr.hidden = !show; if (show) visible++;
    });
    modal.querySelector('.purchase-batch-no-results').hidden = visible > 0;
    syncPurchaseBatchReceive(modal);
  };
  multiDefs.forEach(([rootId, items, key, placeholder]) => {
    const root = modal.querySelector(rootId), trigger = root.querySelector('[data-trigger]'), menu = root.querySelector('[data-menu]');
    const sync = () => { multiState[key] = [...menu.querySelectorAll('input:checked')].map(input => input.value); trigger.textContent = multiState[key].length ? `${multiState[key].slice(0, 2).join('、')}${multiState[key].length > 2 ? ` +${multiState[key].length - 2}` : ''}` : placeholder; trigger.classList.toggle('has-value', !!multiState[key].length); apply(); };
    menu.innerHTML = items.map(value => `<label><input type="checkbox" value="${value}">${value}</label>`).join('');
    trigger.onclick = event => { event.stopPropagation(); closeMenus(root); menu.classList.toggle('show'); trigger.classList.toggle('open', menu.classList.contains('show')); };
    menu.onclick = event => event.stopPropagation();
    menu.onchange = sync;
    menu.querySelectorAll('input').forEach(input => input.onchange = sync);
    sync();
  });
  fields.forEach(field => { field.oninput = apply; field.onkeydown = event => { if (event.key === 'Enter') apply(); }; });
  skuTypeField.onchange = () => { skuKeywordField.placeholder = skuTypeField.value === 'lingxingSku' ? '请输入多个领星 SKU，使用逗号或空格分隔' : '请输入多个 SKU，使用逗号或空格分隔'; skuKeywordField.setAttribute('aria-label', skuTypeField.value === 'lingxingSku' ? '查询领星 SKU' : '查询 SKU'); apply(); };
  modal.querySelector('[data-batch-filter-action="search"]').onclick = apply;
  modal.querySelector('[data-batch-filter-action="reset"]').onclick = () => { fields.forEach(field => field.value = ''); skuTypeField.value = 'sku'; skuTypeField.onchange(); multiDefs.forEach(([rootId, , key, placeholder]) => { const root = modal.querySelector(rootId), trigger = root.querySelector('[data-trigger]'), menu = root.querySelector('[data-menu]'); menu.querySelectorAll('input').forEach(input => input.checked = false); multiState[key] = []; trigger.textContent = placeholder; trigger.classList.remove('has-value'); }); apply(); };
  modal.querySelector('[data-batch-receive-action="fill"]').onclick = () => { modal.querySelectorAll('.purchase-batch-item-row:not([hidden]) .purchase-batch-input:not(:disabled)').forEach(input => input.value = input.max); syncPurchaseBatchReceive(modal); toast('已按当前筛选结果的剩余可收数量填充'); };
  const orderNoField = modal.querySelector('[data-batch-filter="orderNo"]');
  const selectedNos = [...state.selected].map(id => purchaseOrders.find(order => order.id === id)).filter(order => order && ['待收货', '部分收货'].includes(order.status) && !order.hasPendingChange).map(order => order.midNo);
  if (orderNoField && selectedNos.length) { orderNoField.value = selectedNos.join(' '); apply(); }
};
$('#openBatchPurchaseReceive').onclick = openPurchaseBatchReceive;
renderPurchaseReceiveModal = function (row) { const rows = purchaseReceiveRows(row), available = rows.filter(item => item.remain > 0), arrived = rows.reduce((sum, item) => sum + Number(item.arrivedQty || 0), 0), received = rows.reduce((sum, item) => sum + Number(item.receiveQty || 0), 0); return `<div class="purchase-receive-dialog" data-purchase-total="${row.purchaseQty}" data-received-total="${received}"><header class="purchase-receive-header"><div><h2>收货</h2><span>采购单：${row.midNo}</span></div><button class="purchase-receive-close" type="button" aria-label="关闭收货弹窗">×</button></header><div class="purchase-receive-body"><div class="purchase-receive-summary"><div><span>采购单状态</span><b><span class="status-tag status-${row.status === '已完成' ? 'done' : row.status === '已作废' ? 'void' : row.status === '已驳回' ? 'rejected' : 'pending'}">${row.status}</span></b></div><div><span>SKU数量</span><b>${row.items.length}</b></div><div><span>采购总数</span><b>${row.purchaseQty}</b></div><div><span>累计收货</span><b>${received}</b></div><div><span>剩余可收</span><b data-receive-summary="available">${available.reduce((sum, item) => sum + item.remain, 0)}</b></div></div><div class="purchase-receive-toolbar"><div><b>SKU 收货明细</b><span>仅填写本次收货数量</span></div><button class="btn" data-purchase-receive-action="fill">按剩余可收数量填充</button></div><div class="purchase-receive-table-wrap"><table class="purchase-receive-table"><thead><tr><th><input class="purchase-receive-select-all" type="checkbox" ${available.length ? 'checked' : ''} ${available.length ? '' : 'disabled'} aria-label="全选可收货 SKU"></th><th>SKU</th><th>品名</th><th>采购计划</th><th>团队</th><th>采购数</th><th>累计收货</th><th>剩余可收</th><th>本次收货数量</th></tr></thead><tbody>${rows.map(item => `<tr class="${item.remain ? '' : 'is-received'}"><td><input class="purchase-receive-select" type="checkbox" data-item-id="${item.id}" ${item.remain ? 'checked' : ''} ${item.remain ? '' : 'disabled'} aria-label="选择 ${item.sku}"></td><td>${item.sku}</td><td class="purchase-receive-product"><span class="thumb">${item.icon}</span><span>${item.name}</span></td><td>${item.planNo}</td><td>${item.team}</td><td>${item.purchaseQty}</td><td>${item.receiveQty}</td><td>${item.remain}</td><td><input class="purchase-receive-input" type="number" min="1" max="${item.remain}" step="1" data-item-id="${item.id}" placeholder="请输入" ${item.remain ? '' : 'disabled'}><div class="purchase-receive-row-error"></div></td></tr>`).join('')}</tbody></table></div></div><footer class="purchase-receive-footer"><div class="purchase-receive-result">已选 <b data-receive-summary="selected">${available.length}</b> 个 SKU · 本次收货 <b data-receive-summary="thisQty">0</b> · 收货后剩余 <b data-receive-summary="afterRemaining">${available.reduce((sum, item) => sum + item.remain, 0)}</b> · 提交后状态 <span class="status-tag status-pending" data-receive-summary="nextStatus">—</span></div><div><button class="btn" data-purchase-receive-action="cancel">取消</button><button class="btn primary" data-purchase-receive-action="confirm">确认收货</button></div></footer></div>`; };
syncPurchaseReceiveDialog = function (modal) { const selects = [...modal.querySelectorAll('.purchase-receive-select')], inputs = [...modal.querySelectorAll('.purchase-receive-input')], selected = selects.filter(input => input.checked), available = inputs.reduce((sum, input) => sum + Number(input.max || 0), 0), thisQty = selected.reduce((sum, select) => sum + Number(modal.querySelector(`.purchase-receive-input[data-item-id="${select.dataset.itemId}"]`)?.value || 0), 0), afterRemaining = Math.max(available - thisQty, 0), purchaseTotal = Number(modal.querySelector('.purchase-receive-dialog')?.dataset.purchaseTotal || 0), received = Number(modal.querySelector('.purchase-receive-dialog')?.dataset.receivedTotal || 0), nextStatus = thisQty <= 0 ? '—' : received + thisQty >= purchaseTotal ? '已完成' : '部分收货'; modal.querySelector('[data-receive-summary="selected"]').textContent = selected.length; modal.querySelector('[data-receive-summary="thisQty"]').textContent = thisQty; modal.querySelector('[data-receive-summary="afterRemaining"]').textContent = afterRemaining; const status = modal.querySelector('[data-receive-summary="nextStatus"]'); status.textContent = nextStatus; status.className = `status-tag status-${nextStatus === '已完成' ? 'done' : nextStatus === '部分收货' ? 'partial' : 'pending'}`; };
const purchaseReceiveOpenWithLayout = openPurchaseReceive;
openPurchaseReceive = function (row) { purchaseReceiveOpenWithLayout(row); const modal = $('#purchaseReceiveModal'); if (modal.hidden) return; syncPurchaseReceiveDialog(modal); const confirm = modal.querySelector('[data-purchase-receive-action="confirm"]'), originalConfirm = confirm.onclick; confirm.onclick = async () => { const before = Number(row.receiveQty || 0); await originalConfirm(); if (Number(row.receiveQty || 0) !== before) { row.status = row.receiveQty >= row.purchaseQty ? '已完成' : row.receiveQty > 0 ? '部分收货' : '待收货'; renderTabs(); renderTable(); } }; normalizePurchaseLabels(modal); };

/* 批量收货：在同一弹窗内切换「输入收货」和「导入收货」。 */
const purchaseBatchReceiveImportState = { file: null, rowCount: 0, error: '' };
function purchaseBatchReceiveImportSteps() {
  const hasFile = Boolean(purchaseBatchReceiveImportState.file);
  return `<div class="purchase-batch-import-steps"><div class="purchase-batch-import-step active"><span>1</span><b>下载模板</b></div><i></i><div class="purchase-batch-import-step ${hasFile ? 'active' : ''}"><span>2</span><b>选择文件</b></div><i></i><div class="purchase-batch-import-step"><span>3</span><b>确认导入</b></div></div>`;
}
function renderPurchaseBatchReceiveImport() {
  const state = purchaseBatchReceiveImportState, hasFile = Boolean(state.file);
  return `<section class="purchase-batch-import-panel" data-batch-panel="import" hidden><div class="purchase-batch-import-card"><div class="purchase-batch-import-type"><span>导入类型</span><label><input type="radio" name="purchaseBatchImportType" value="按单导入" checked> 按单导入</label></div>${purchaseBatchReceiveImportSteps()}<div class="purchase-batch-import-guide"><b>第一步：使用标准模板整理收货数据</b><p>1. 请勿修改模板表头。支持 .xlsx、.xls、.csv 文件，单次仅导入一个文件。</p><p class="purchase-batch-import-rule">2. 系统将按采购单号、SKU 及团队匹配可收货明细：填写团队时，仅在该团队对应的采购明细间分配；未填写团队时，在该采购单及 SKU 对应的全部可收货明细间分配。单条明细的分配数量不得超过其剩余可收数量；如无法整除，余数优先分配至剩余可收数量较大的明细，确保各明细分配数量之和等于本次收货数量。</p><a class="btn plain" href="https://www.kdocs.cn/l/caigDqifgmQq" target="_blank" rel="noopener noreferrer">下载模板</a></div><div class="purchase-batch-import-drop ${state.error ? 'has-error' : ''}" data-batch-import-drop><input type="file" accept=".xlsx,.xls,.csv" data-batch-import-file hidden><span class="purchase-batch-import-icon">↑</span><div>将 Excel 文件拖到此处，或<button type="button" data-batch-import-action="choose">点击选择文件</button></div></div><p class="purchase-batch-import-tip">选择文件后点击「确认导入」，系统将自动校验文件，校验不通过会提示具体原因。</p>${hasFile ? `<div class="purchase-batch-import-preview"><b>已选择文件：${escapeHtml(state.file.name)}</b><span>识别到 ${state.rowCount} 条待校验收货明细</span></div>` : ''}${state.error ? `<p class="purchase-batch-import-error">${escapeHtml(state.error)}</p>` : ''}</div></section>`;
}
function renderPurchaseBatchReceiveImportFooter() {
  const state = purchaseBatchReceiveImportState, hasFile = Boolean(state.file);
  return `<footer class="purchase-batch-import-footer" data-batch-footer="import" hidden><span>${hasFile ? `当前文件：${escapeHtml(state.file.name)}` : '尚未选择文件'}</span><div><button class="btn" type="button" data-batch-import-action="cancel">取消</button><button class="btn primary" type="button" data-batch-import-action="confirm" ${hasFile && !state.error ? '' : 'disabled'}>确认导入</button></div></footer>`;
}
function loadPurchaseBatchReceiveFile(file, modal) {
  if (!file) return;
  const name = String(file.name || '').toLowerCase(), valid = ['.xlsx', '.xls', '.csv'].some(extension => name.endsWith(extension));
  purchaseBatchReceiveImportState.file = valid ? file : null;
  purchaseBatchReceiveImportState.rowCount = valid ? Math.max(1, Math.min(99, Math.round(Number(file.size || 1) / 160))) : 0;
  purchaseBatchReceiveImportState.error = valid ? '' : '文件格式不正确，请上传 .xlsx、.xls 或 .csv 文件';
  refreshPurchaseBatchReceiveImport(modal);
  if (!valid) toast(purchaseBatchReceiveImportState.error, 'error');
}
function refreshPurchaseBatchReceiveImport(modal) {
  modal.querySelector('[data-batch-panel="import"]')?.remove();
  modal.querySelector('[data-batch-footer="import"]')?.remove();
  const inputPanel = modal.querySelector('[data-batch-panel="input"]'), inputFooter = modal.querySelector('[data-batch-footer="input"]');
  inputPanel.insertAdjacentHTML('afterend', renderPurchaseBatchReceiveImport());
  inputFooter.insertAdjacentHTML('afterend', renderPurchaseBatchReceiveImportFooter());
  bindPurchaseBatchReceiveImport(modal);
  switchPurchaseBatchReceiveTab(modal, 'import');
}
function switchPurchaseBatchReceiveTab(modal, tab) {
  modal.querySelectorAll('[data-batch-tab]').forEach(button => { const active = button.dataset.batchTab === tab; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); });
  modal.querySelectorAll('[data-batch-panel]').forEach(panel => panel.hidden = panel.dataset.batchPanel !== tab);
  modal.querySelectorAll('[data-batch-footer]').forEach(footer => footer.hidden = footer.dataset.batchFooter !== tab);
}
function bindPurchaseBatchReceiveImport(modal) {
  const panel = modal.querySelector('[data-batch-panel="import"]'); if (!panel) return;
  const input = panel.querySelector('[data-batch-import-file]'), drop = panel.querySelector('[data-batch-import-drop]');
  panel.querySelector('[data-batch-import-action="choose"]').onclick = event => { event.stopPropagation(); input.click(); };
  drop.onclick = event => { if (!event.target.closest('button')) input.click(); };
  input.onchange = () => loadPurchaseBatchReceiveFile(input.files[0], modal);
  drop.ondragover = event => { event.preventDefault(); drop.classList.add('drag-over'); };
  drop.ondragleave = () => drop.classList.remove('drag-over');
  drop.ondrop = event => { event.preventDefault(); drop.classList.remove('drag-over'); loadPurchaseBatchReceiveFile(event.dataTransfer.files[0], modal); };
  const footer = modal.querySelector('[data-batch-footer="import"]');
  footer.querySelector('[data-batch-import-action="cancel"]').onclick = closePurchaseBatchReceive;
  footer.querySelector('[data-batch-import-action="confirm"]').onclick = () => { if (!purchaseBatchReceiveImportState.file || purchaseBatchReceiveImportState.error) { toast('请先选择正确的导入文件', 'error'); return; } closePurchaseBatchReceive(); toast(`按单导入收货成功，共 ${purchaseBatchReceiveImportState.rowCount} 条明细`); };
}
function enhancePurchaseBatchReceiveTabs(modal) {
  const dialog = modal.querySelector('.purchase-batch-dialog'), header = dialog?.querySelector('.purchase-batch-header'), inputPanel = dialog?.querySelector('.purchase-batch-body'), inputFooter = dialog?.querySelector('.purchase-batch-footer');
  if (!dialog || !header || !inputPanel || !inputFooter) return;
  inputPanel.dataset.batchPanel = 'input'; inputFooter.dataset.batchFooter = 'input';
  header.insertAdjacentHTML('afterend', '<div class="purchase-batch-tabs" role="tablist"><button class="active" type="button" role="tab" aria-selected="true" data-batch-tab="input">输入收货</button><button type="button" role="tab" aria-selected="false" data-batch-tab="import">导入收货</button></div>');
  inputPanel.insertAdjacentHTML('afterend', renderPurchaseBatchReceiveImport());
  inputFooter.insertAdjacentHTML('afterend', renderPurchaseBatchReceiveImportFooter());
  dialog.querySelectorAll('[data-batch-tab]').forEach(button => button.onclick = () => switchPurchaseBatchReceiveTab(modal, button.dataset.batchTab));
  bindPurchaseBatchReceiveImport(modal);
}
const openPurchaseBatchReceiveWithFilters = openPurchaseBatchReceive;
openPurchaseBatchReceive = function () {
  purchaseBatchReceiveImportState.file = null; purchaseBatchReceiveImportState.rowCount = 0; purchaseBatchReceiveImportState.error = '';
  openPurchaseBatchReceiveWithFilters();
  const modal = $('#purchaseBatchReceiveModal'); if (!modal.hidden) enhancePurchaseBatchReceiveTabs(modal);
};
$('#openBatchPurchaseReceive').onclick = openPurchaseBatchReceive;

/* ===== 提货入库自动冲减采购单在途（按同团队优先 FIFO → 全平台最早采购单跨团队兜底） ===== */
const PICKUP_PO_BRIDGE_KEY = 'dmp_fba_plan_v2_bridge';
const appliedAutoInboundInSession = new Set();
function seedPickupLinkedPurchaseOrders() {
  const extras = [
    {
      id: 'po-pickup-1', ecNo: 'ECPO2026111202', lxNo: '—', erpSource: '易仓', midNo: 'PO2026111202', trackingNo: 'PO2026111202',
      supplier: 'JASIC 供应商', supplierCode: 'JASIC-001', warehouse: '深圳采购仓', purchaseOwner: '张敏', settlement: '月结30天',
      purchaseSubject: '焊捷科技有限公司', currency: 'CNY', taxIncluded: '是', prepayRate: 30, creator: '张敏',
      status: '部分收货', tax: 13, receiveDate: '2026-11-15',
      logistics: [{ no: 'SF2026111202', company: '顺丰速运' }], logisticsIndex: 0,
      remark: '提货入库自动冲减联动示范单（部分到货）', attachments: [], updatedBy: '张敏',
      createdAt: '2026-11-12 10:30', updatedAt: '2026-11-15 11:20',
      items: [
        { id: 'sync-line-1', sku: 'DD123456', icon: '📦', urgent: true, planNo: 'CGJH2026111201', batchNo: 'PC2026111201', platform: 'Amazon', store: 'ARCCAP', team: '刘绎天', receiver: '仓库管理员', receiveDate: '2026-11-15', purchaseQty: 24, unitPrice: 18, lastPurchasePrice: 16.5, lastPurchaseTaxIncluded: '是', transitQty: 12, arrivedQty: 24, pendingQty: 12, receiveQty: 12, materialFee: 0, freight: 0, otherFee: 0, otherInboundFee: 0, name: '测试-DD123456', lingxingSku: 'LXSKU-360011', sellerSku: 'SELLER-260011', fnsku: 'X00FN103', supplierItemNo: 'SUP-DD-01', firstOrder: false, minOrderQty: 10, grossWeight: 3.2, boxes: 4, leadTime: 15, demandGap: 20, suggestedQty: 20, expectedDeliveryDate: '2026-11-20', plannedShipmentQty: 24, expectedShipDate: '2026-11-22', expectedArrivalDate: '2026-12-05', platformStock: 2, platformTransit: 20, overseasStock: 300, overseasPending: 20, overseasTransit: 0, localStock: 7, localPending: 0, supplierStock: 600, receiveBatches: [{ batchNo: 'PC2026111201-01', quantity: 6, receiver: '仓库管理员', date: '2026-11-15', remark: '首批发运签收', isPickupReceive: false }, { batchNo: 'TH2611170003-01', quantity: 6, receiver: '跨跃猫陈仓管', date: '2026-11-18', remark: '首批发运签收', isPickupReceive: true }], receiveRemark: '首批发运签收' },
        { id: 'sync-line-2', sku: '153US0000024', icon: '🧰', urgent: false, planNo: 'CGJH2026111202', batchNo: 'PC2026111202', platform: 'B2C', store: 'WEM_Walmart_US', team: '北美大件组', receiver: '仓库管理员', receiveDate: '2026-11-15', purchaseQty: 30, unitPrice: 15, lastPurchasePrice: 14.2, lastPurchaseTaxIncluded: '是', transitQty: 30, arrivedQty: 30, pendingQty: 30, receiveQty: 0, materialFee: 0, freight: 0, otherFee: 0, otherInboundFee: 0, name: '焊枪配件套装', lingxingSku: '153US0000024', sellerSku: 'SELLER-15324', fnsku: '—', supplierItemNo: 'SUP-153-24', firstOrder: false, minOrderQty: 10, grossWeight: 1.5, boxes: 2, leadTime: 10, demandGap: 30, suggestedQty: 30, expectedDeliveryDate: '2026-11-20', plannedShipmentQty: 30, expectedShipDate: '2026-11-22', expectedArrivalDate: '2026-12-06', platformStock: 2, platformTransit: 20, overseasStock: 0, overseasPending: 0, overseasTransit: 20, localStock: 0, localPending: 10, supplierStock: 0, receiveBatches: [], receiveRemark: '—' }
      ]
    },
    {
      id: 'po-pickup-2', ecNo: '—', lxNo: 'LXPO2026111503', erpSource: '领星', midNo: 'PO2026111503', trackingNo: 'PO2026111503',
      supplier: 'ARCCAP 供应商', supplierCode: 'ARCCAP-002', warehouse: '东莞采购仓', purchaseOwner: '李晨', settlement: '月结90天',
      purchaseSubject: '焊捷供应链（深圳）有限公司', currency: 'CNY', taxIncluded: '是', prepayRate: 20, creator: '李晨',
      status: '待收货', tax: 13, receiveDate: '2026-11-16',
      logistics: [{ no: 'UPS2026111503', company: 'UPS' }], logisticsIndex: 0,
      remark: '提货单常用 SKU 在途采购单', attachments: [], updatedBy: '李晨',
      createdAt: '2026-11-15 14:15', updatedAt: '2026-11-15 14:15',
      items: [
        { id: 'sync-line-3', sku: 'ARC-TIG200-US', icon: '🧰', urgent: true, planNo: 'CGJH2026111501', batchNo: 'PC2026111501', platform: 'Amazon', store: 'ARCCAPTAIN_US', team: '亚马逊团队', receiver: '仓库管理员', receiveDate: '2026-11-16', purchaseQty: 30, unitPrice: 20, lastPurchasePrice: 19.5, lastPurchaseTaxIncluded: '是', transitQty: 30, arrivedQty: 30, pendingQty: 30, receiveQty: 0, materialFee: 0, freight: 0, otherFee: 0, otherInboundFee: 0, name: '氩弧焊机 TIG200', lingxingSku: 'ARC-TIG200-US', sellerSku: 'SELLER-TIG200', fnsku: 'X004TIG200', supplierItemNo: 'SUP-TIG-02', firstOrder: false, minOrderQty: 1, grossWeight: 5.0, boxes: 6, leadTime: 15, demandGap: 30, suggestedQty: 30, expectedDeliveryDate: '2026-11-22', plannedShipmentQty: 30, expectedShipDate: '2026-11-24', expectedArrivalDate: '2026-12-08', platformStock: 2, platformTransit: 20, overseasStock: 0, overseasPending: 0, overseasTransit: 0, localStock: 0, localPending: 0, supplierStock: 0, receiveBatches: [], receiveRemark: '—' },
        { id: 'sync-line-4', sku: 'ARC-MIG200-US', icon: '🎒', urgent: false, planNo: 'CGJH2026111502', batchNo: 'PC2026111502', platform: 'Amazon', store: 'ARCCAPTAIN_US', team: '亚马逊团队', receiver: '仓库管理员', receiveDate: '2026-11-16', purchaseQty: 40, unitPrice: 20, lastPurchasePrice: 18.8, lastPurchaseTaxIncluded: '是', transitQty: 40, arrivedQty: 40, pendingQty: 40, receiveQty: 0, materialFee: 0, freight: 0, otherFee: 0, otherInboundFee: 0, name: '逆变焊机 MIG200', lingxingSku: 'ARC-MIG200-US', sellerSku: 'SELLER-MIG200', fnsku: 'X004MIG200', supplierItemNo: 'SUP-MIG-01', firstOrder: false, minOrderQty: 1, grossWeight: 5.0, boxes: 8, leadTime: 15, demandGap: 40, suggestedQty: 40, expectedDeliveryDate: '2026-11-22', plannedShipmentQty: 40, expectedShipDate: '2026-11-24', expectedArrivalDate: '2026-12-08', platformStock: 2, platformTransit: 20, overseasStock: 0, overseasPending: 0, overseasTransit: 0, localStock: 0, localPending: 0, supplierStock: 0, receiveBatches: [], receiveRemark: '—' },
        { id: 'sync-line-5', sku: '140US260008', icon: '🧰', urgent: false, planNo: 'CGJH2026111503', batchNo: 'PC2026111503', platform: 'Amazon', store: 'ARCCAP', team: '亚马逊团队', receiver: '仓库管理员', receiveDate: '2026-11-16', purchaseQty: 50, unitPrice: 12, lastPurchasePrice: 11.2, lastPurchaseTaxIncluded: '否', transitQty: 50, arrivedQty: 50, pendingQty: 50, receiveQty: 0, materialFee: 0, freight: 0, otherFee: 0, otherInboundFee: 0, name: '140US 焊接工具套装', lingxingSku: 'LXSKU-360008', sellerSku: 'SELLER-260008', fnsku: 'X00FN100', supplierItemNo: 'SUP-110700', firstOrder: false, minOrderQty: 10, grossWeight: 1.5, boxes: 5, leadTime: 10, demandGap: 50, suggestedQty: 50, expectedDeliveryDate: '2026-11-22', plannedShipmentQty: 50, expectedShipDate: '2026-11-24', expectedArrivalDate: '2026-12-08', platformStock: 0, platformTransit: 0, overseasStock: 300, overseasPending: 20, overseasTransit: 0, localStock: 7, localPending: 0, supplierStock: 600, receiveBatches: [], receiveRemark: '—' }
      ]
    }
  ];
  extras.forEach(doc => {
    if (purchaseOrders.some(existing => existing.midNo === doc.midNo)) return;
    doc.purchaseQty = doc.items.reduce((s, r) => s + r.purchaseQty, 0);
    doc.transitQty = doc.items.reduce((s, r) => s + r.transitQty, 0);
    doc.arrivedQty = doc.items.reduce((s, r) => s + r.arrivedQty, 0);
    doc.pendingQty = doc.items.reduce((s, r) => s + r.pendingQty, 0);
    doc.receiveQty = doc.items.reduce((s, r) => s + r.receiveQty, 0);
    doc.freight = 0; doc.discount = 0; doc.otherFee = 0;
    doc.amount = doc.items.reduce((s, r) => s + r.purchaseQty * r.unitPrice, 0);
    doc.totalFees = 0;
    purchaseOrders.unshift(doc);
  });
}

function syncPickupAutoInboundFromBridge() {
  let bridge = {};
  try { bridge = JSON.parse(localStorage.getItem(PICKUP_PO_BRIDGE_KEY) || '{}') || {}; } catch { bridge = {}; }
  const events = Array.isArray(bridge.purchaseAutoInbound) ? bridge.purchaseAutoInbound : [];
  let replayedCount = 0;
  let newToastCount = 0;
  events.forEach(entry => {
    const eventKey = entry.id || `${entry.pickupNo}-${entry.batchNo}-${entry.sku}`;
    if (appliedAutoInboundInSession.has(eventKey)) return;
    const isFresh = !entry.appliedToPo;
    (entry.allocations || []).forEach(alloc => {
      const doc = purchaseOrders.find(order => order.midNo === alloc.poNo);
      if (!doc) return;
      const line = doc.items.find(item => item.sku === entry.sku && (!alloc.poTeam || item.team === alloc.poTeam)) || doc.items.find(item => item.sku === entry.sku);
      if (!line) return;
      const qty = Number(alloc.qty || 0);
      if (qty <= 0) return;
      line.transitQty = Math.max(0, Number(line.transitQty || 0) - qty);
      line.receiveQty = Number(line.receiveQty || 0) + qty;
      line.arrivedQty = Math.max(Number(line.arrivedQty || 0), line.receiveQty);
      line.pendingQty = Math.max(0, Number(line.purchaseQty || 0) - line.receiveQty);
      line.receiveBatches = line.receiveBatches || [];
      line.receiveBatches.push({
        batchNo: entry.batchNo || `${entry.pickupNo}-01`,
        quantity: qty,
        receiver: entry.receiver || '提货签收自动入库',
        date: String(entry.time || '2026-11-17').slice(0, 10),
        remark: line.receiveRemark || '—',
        isPickupReceive: true
      });
      line.receiver = entry.receiver || '提货签收自动入库';
      line.receiveDate = String(entry.time || '2026-11-17').slice(0, 10);

      doc.purchaseQty = doc.items.reduce((s, r) => s + Number(r.purchaseQty || 0), 0);
      doc.transitQty = doc.items.reduce((s, r) => s + Number(r.transitQty || 0), 0);
      doc.arrivedQty = doc.items.reduce((s, r) => s + Number(r.arrivedQty || 0), 0);
      doc.pendingQty = doc.items.reduce((s, r) => s + Number(r.pendingQty || 0), 0);
      doc.receiveQty = doc.items.reduce((s, r) => s + Number(r.receiveQty || 0), 0);
      doc.status = doc.transitQty <= 0 && doc.receiveQty >= doc.purchaseQty ? '已完成' : doc.receiveQty > 0 ? '部分收货' : doc.status;
      doc.updatedBy = '提货自动入库';
      doc.updatedAt = entry.time || '2026-11-17 15:20';
      doc.autoInboundLogs = doc.autoInboundLogs || [];
      doc.autoInboundLogs.push({
        type: '自动收货',
        content: alloc.crossTeam
          ? `由提货单 ${entry.pickupNo}（批次 ${entry.batchNo}）跨团队自动收货：SKU ${entry.sku}（原团队：${line.team || '未指定'} → 需求团队：${entry.targetTeam}）实收 ${qty} 件`
          : `由提货单 ${entry.pickupNo}（批次 ${entry.batchNo}）自动收货：SKU ${entry.sku}（${line.team || '未指定'}）实收 ${qty} 件`,
        operator: entry.receiver || '系统自动',
        time: entry.time || '2026-11-17 15:20'
      });
      replayedCount++;
      if (isFresh) newToastCount++;
    });
    appliedAutoInboundInSession.add(eventKey);
    entry.appliedToPo = true;
  });

  bridge.purchaseOrderCatalog = purchaseOrders.map(po => ({
    midNo: po.midNo,
    createdAt: po.createdAt,
    status: po.status,
    supplier: po.supplier,
    items: po.items.map(item => ({
      id: item.id,
      sku: item.sku,
      team: item.team,
      purchaseQty: item.purchaseQty,
      arrivedQty: item.arrivedQty,
      receiveQty: item.receiveQty,
      transitQty: item.transitQty
    }))
  }));
  try { localStorage.setItem(PICKUP_PO_BRIDGE_KEY, JSON.stringify(bridge)); } catch { }
  if (replayedCount > 0) {
    applyFilters(false); renderTabs(); renderTable();
    if (newToastCount > 0) toast(`已同步提货单自动入库，共冲减 ${newToastCount} 条采购在途明细`);
  }
  refreshPoAnomalyBadge();
}

const PO_ANOMALY_SEED_VER = 3;
const SEED_PICKUP_ANOMALIES = [
  {
    id: 'ANM-2026112401',
    time: '2026-11-24 16:45',
    pickupNo: 'TH2611240001',
    batchNo: 'TH2611240001-01',
    sku: 'DD123456',
    productName: '测试-DD123456',
    targetTeam: '亚马逊团队',
    category: 'auto_po_cross',
    receivedQty: 18,
    qty: 18,
    allocations: [{ poNo: 'PO2026111202', poTeam: '刘绎天', qty: 18, crossTeam: true }],
    status: '待处理',
    remark: '待月底与刘绎天组核对调拨'
  },
  {
    id: 'ANM-2026112402',
    time: '2026-11-24 14:10',
    pickupNo: 'TH2611240002',
    batchNo: 'TH2611240002-01',
    sku: 'ARC-MIG200-US',
    productName: '逆变焊机 MIG200',
    targetTeam: '北美大件组',
    category: 'auto_po_lack',
    receivedQty: 52,
    qty: 12,
    allocations: [{ poNo: 'PO2026111503', poTeam: '亚马逊团队', qty: 40, crossTeam: true }],
    status: '待处理',
    remark: '已联系采购小张排查是否漏建单'
  },
  {
    id: 'ANM-2026112301',
    time: '2026-11-23 17:30',
    pickupNo: 'TH2611230004',
    batchNo: 'TH2611230004-01',
    sku: 'ARC-TIG200-US',
    productName: '氩弧焊机 TIG200',
    targetTeam: '沃尔玛团队',
    category: 'auto_po_cross',
    receivedQty: 45,
    qty: 25,
    allocations: [
      { poNo: 'PO2026111108', poTeam: '沃尔玛团队', qty: 20, crossTeam: false },
      { poNo: 'PO2026111503', poTeam: '亚马逊团队', qty: 15, crossTeam: true },
      { poNo: 'PO2026111602', poTeam: 'B端团队', qty: 10, crossTeam: true }
    ],
    status: '待处理',
    remark: ''
  },
  {
    id: 'ANM-2026112201',
    time: '2026-11-22 11:20',
    pickupNo: 'TH2611220003',
    batchNo: 'TH2611220003-01',
    sku: '153US0000024',
    productName: '焊枪配件套装',
    targetTeam: '欧洲运营组',
    category: 'auto_po_lack',
    receivedQty: 30,
    qty: 30,
    allocations: [],
    status: '待处理',
    remark: '无计划清库提货，全平台无在途单'
  },
  {
    id: 'ANM-2026112101',
    time: '2026-11-21 15:05',
    pickupNo: 'TH2611210006',
    batchNo: 'TH2611210006-01',
    sku: 'EE123456',
    productName: '测试-EE123456',
    targetTeam: 'Jasic团队',
    category: 'auto_po_cross',
    receivedQty: 60,
    qty: 20,
    allocations: [
      { poNo: 'PO2026110905', poTeam: 'Jasic团队', qty: 40, crossTeam: false },
      { poNo: 'PO2026727007', poTeam: 'eBay团队', qty: 20, crossTeam: true }
    ],
    status: '待处理',
    remark: ''
  },
  {
    id: 'ANM-2026111901',
    time: '2026-11-19 10:15',
    pickupNo: 'TH2611190002',
    batchNo: 'TH2611190002-01',
    sku: '140US260008',
    productName: '140US 焊接工具套装',
    targetTeam: 'B端团队',
    category: 'auto_po_cross',
    receivedQty: 30,
    qty: 10,
    allocations: [
      { poNo: 'PO2026111001', poTeam: 'B端团队', qty: 20, crossTeam: false },
      { poNo: 'PO2026111503', poTeam: '亚马逊团队', qty: 10, crossTeam: true }
    ],
    status: '已处理',
    remark: '已同步财务与亚马逊团队完成调拨'
  },
  {
    id: 'ANM-2026111803',
    time: '2026-11-18 09:40',
    pickupNo: 'TH2611180001',
    batchNo: 'TH2611180001-01',
    sku: '42101000004',
    productName: '焊接防护手套',
    targetTeam: 'eBay团队',
    category: 'auto_po_lack',
    receivedQty: 80,
    qty: 15,
    allocations: [
      { poNo: 'PO2026110802', poTeam: 'eBay团队', qty: 50, crossTeam: false },
      { poNo: 'PO2026111009', poTeam: '亚马逊团队', qty: 15, crossTeam: true }
    ],
    status: '已处理',
    remark: '确认系供应商多送赠品，已登记核销'
  },
  {
    id: 'ANM-2026111501',
    time: '2026-11-15 18:00',
    pickupNo: 'TH2611150002',
    batchNo: 'TH2611150002-01',
    sku: 'DD123456',
    productName: '测试-DD123456',
    targetTeam: '北美大件组',
    category: 'auto_po_cross',
    receivedQty: 24,
    qty: 24,
    allocations: [{ poNo: 'PO2026727007', poTeam: 'Jasic团队', qty: 24, crossTeam: true }],
    status: '已处理',
    remark: '已走线下货权调整'
  }
];
const PO_ANOMALY_CATEGORIES = new Set(['auto_po_cross', 'auto_po_lack']);
function isAnomalyResolved(a) {
  return a.status === '已处理' || a.status === '已核对';
}
function readPickupBridge() {
  try { return JSON.parse(localStorage.getItem(PICKUP_PO_BRIDGE_KEY) || '{}') || {}; } catch { return {}; }
}
function getPickupAnomalies() {
  const b = readPickupBridge();
  const raw = Array.isArray(b.pickupAnomalies) ? b.pickupAnomalies : [];
  const valid = raw.filter(a => PO_ANOMALY_CATEGORIES.has(a.category));
  if (b.poAnomalySeedVer !== PO_ANOMALY_SEED_VER || !valid.length) {
    const oldSeedIds = new Set(['ANM-2026111801', 'ANM-2026111802', 'ANM-2026111401']);
    const customValid = valid.filter(a => !oldSeedIds.has(a.id) && !SEED_PICKUP_ANOMALIES.some(s => s.id === a.id));
    const others = raw.filter(a => !PO_ANOMALY_CATEGORIES.has(a.category));
    const merged = [...customValid, ...JSON.parse(JSON.stringify(SEED_PICKUP_ANOMALIES)), ...others];
    b.pickupAnomalies = merged;
    b.poAnomalySeedVer = PO_ANOMALY_SEED_VER;
    try { localStorage.setItem(PICKUP_PO_BRIDGE_KEY, JSON.stringify(b)); } catch { }
    return merged.filter(a => PO_ANOMALY_CATEGORIES.has(a.category));
  }
  return valid;
}
function savePickupAnomalies(poVisibleList) {
  const b = readPickupBridge();
  const raw = Array.isArray(b.pickupAnomalies) ? b.pickupAnomalies : [];
  const others = raw.filter(a => !PO_ANOMALY_CATEGORIES.has(a.category));
  b.pickupAnomalies = [...poVisibleList, ...others];
  b.poAnomalySeedVer = PO_ANOMALY_SEED_VER;
  try { localStorage.setItem(PICKUP_PO_BRIDGE_KEY, JSON.stringify(b)); } catch { }
  refreshPoAnomalyBadge();
}
function refreshPoAnomalyBadge() {
  const badge = $('#poAnomalyBadge');
  if (!badge) return;
  const pending = getPickupAnomalies().filter(a => !isAnomalyResolved(a)).length;
  badge.textContent = String(pending);
  badge.hidden = pending === 0;
}
function findSkuProductName(sku) {
  if (!sku) return '';
  for (const po of purchaseOrders) {
    const hit = (po.items || []).find(it => it.sku === sku);
    if (hit && hit.name) return hit.name;
  }
  return '';
}
function openPickupAnomalyModal() {
  const mask = $('#pickupAnomalyModal');
  if (!mask) return;
  let catFilter = '', kw = '';
  const escHtml = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const renderModal = () => {
    const list = getPickupAnomalies();
    const pendingTotal = list.filter(a => !isAnomalyResolved(a)).length;
    const crossList = list.filter(a => a.category === 'auto_po_cross');
    const lackList = list.filter(a => a.category === 'auto_po_lack');
    const crossPending = crossList.filter(a => !isAnomalyResolved(a)).length;
    const lackPending = lackList.filter(a => !isAnomalyResolved(a)).length;
    const rows = list.filter(a => {
      const catOk = !catFilter || a.category === catFilter;
      const pname = a.productName || findSkuProductName(a.sku);
      const poText = (a.allocations || []).map(al => `${al.poNo} ${al.poTeam}`).join(' ');
      const kwOk = !kw || `${a.pickupNo || ''} ${a.batchNo || ''} ${a.sku || ''} ${pname} ${a.targetTeam || ''} ${poText} ${a.remark || ''}`.toLowerCase().includes(kw);
      return catOk && kwOk;
    });

    mask.innerHTML = `<div class="anomaly-dialog">
      <div class="anomaly-dialog__head">
        <div>
          <h2>提货自动入库异常</h2>
          <p>物流提货签收后系统会自动帮对应团队的在途采购单入库，仅自动入库出现偏差时展示在此</p>
        </div>
        <button class="anomaly-dialog__close" id="closeAnomalyModal" type="button" aria-label="关闭">×</button>
      </div>
      <div class="anomaly-dialog__body">
        <div class="anomaly-guide">
          <span class="anomaly-guide__icon">i</span>
          <div><b>如何查看与处理：</b>① <b>跨团队借单</b>（本团队无足够在途单，系统已借用同供应商其他团队采购单入库）→ 后续可做货权调拨；② <b>在途不足 / 疑似漏单</b>（同供应商在途单全部冲完仍有盈余未匹配）→ 核查是否漏建采购单或者供应商备货时未提货数量有误</div>
        </div>
        <div class="anomaly-summary">
          <button type="button" class="anomaly-stat ${catFilter === '' ? 'is-active' : ''}" data-cat-card="">
            <div class="anomaly-stat__top"><span class="anomaly-stat__title">全部异常</span><span class="anomaly-stat__num">${list.length}</span></div>
            <div class="anomaly-stat__desc">待处理 ${pendingTotal} 条 · 已处理 ${list.length - pendingTotal} 条</div>
          </button>
          <button type="button" class="anomaly-stat ${catFilter === 'auto_po_cross' ? 'is-active' : ''}" data-cat-card="auto_po_cross">
            <div class="anomaly-stat__top"><span class="anomaly-stat__title">跨团队借单</span><span class="anomaly-stat__num is-warn">${crossList.length}</span></div>
            <div class="anomaly-stat__desc">待处理 ${crossPending} 条 · 借用其他团队采购单入库</div>
          </button>
          <button type="button" class="anomaly-stat ${catFilter === 'auto_po_lack' ? 'is-active' : ''}" data-cat-card="auto_po_lack">
            <div class="anomaly-stat__top"><span class="anomaly-stat__title">在途不足 / 疑似漏单</span><span class="anomaly-stat__num is-danger">${lackList.length}</span></div>
            <div class="anomaly-stat__desc">待处理 ${lackPending} 条 · 货已到仓但在途采购单不足</div>
          </button>
        </div>
        <div class="anomaly-toolbar">
          <div class="anomaly-filters">
            <input class="control" id="poAnmKw" style="width:280px" value="${escHtml(kw)}" placeholder="搜索提货单号 / SKU / 品名 / 需求团队 / 采购单号 / 备注">
            <button class="btn primary" id="poAnmSearch" type="button">查询</button>
            <button class="btn" id="poAnmReset" type="button">重置</button>
            <button class="btn" id="poAnmExport" type="button" data-custom-export="true">导出</button>
          </div>
        </div>
        <div class="anomaly-table-card">
          <table class="anomaly-table">
            <thead>
              <tr>
                <th>提货单 / 签收时间</th>
                <th>SKU/品名/需求团队</th>
                <th>异常类型</th>
                <th>本团队自动入库</th>
                <th>异常入库 / 未入库</th>
                <th>建议处理动作</th>
                <th>状态与操作</th>
              </tr>
            </thead>
            <tbody>${rows.length ? rows.map(a => {
              const isDone = isAnomalyResolved(a);
              const isLack = a.category === 'auto_po_lack';
              const pname = a.productName || findSkuProductName(a.sku) || '—';
              const allocs = a.allocations || [];
              const sameAllocs = allocs.filter(al => !al.crossTeam);
              const crossAllocs = allocs.filter(al => al.crossTeam);
              const sameQty = sameAllocs.reduce((s, x) => s + Number(x.qty || 0), 0);
              const crossQty = crossAllocs.reduce((s, x) => s + Number(x.qty || 0), 0);
              const lackQty = isLack ? Number(a.qty || 0) : 0;
              const receivedTotal = Number(a.receivedQty || (sameQty + crossQty + lackQty));
              const sameChips = sameAllocs.map(al => `<span class="anomaly-chip">${escHtml(al.poNo)}（${escHtml(al.poTeam)}）<em class="anomaly-chip__qty">+${al.qty}</em></span>`).join('');
              const crossChips = crossAllocs.map(al => `<span class="anomaly-chip is-cross">${escHtml(al.poNo)}（${escHtml(al.poTeam)}）<em class="anomaly-chip__qty">+${al.qty}</em></span>`).join('');
              const adviceText = isLack ? '核查是否漏建采购单' : '后续可做货权调拨';
              return `<tr data-anm-id="${escHtml(a.id)}">
                <td><div class="anomaly-code-line"><span class="anomaly-code-highlight">${escHtml(a.pickupNo || '—')}</span>${copyButton(a.pickupNo, '复制提货单号')}</div><div class="anomaly-sub">${escHtml(a.time || '—')}</div></td>
                <td><div class="anomaly-code-line"><span class="anomaly-code-highlight">${escHtml(a.sku || '—')}</span>${copyButton(a.sku, '复制 SKU')}</div><div class="anomaly-sku-name" title="${escHtml(pname)}">${escHtml(pname)}</div><div class="anomaly-sub">需求团队：${escHtml(a.targetTeam || '—')}</div></td>
                <td><span class="anomaly-type-tag ${isLack ? 'lack' : 'cross'}">${isLack ? '在途不足' : '跨团队借单'}</span></td>
                <td>
                  <div class="anomaly-flow-line">实收 <b>${receivedTotal}</b> 件 · 本团队入库 <b>${sameQty}</b> 件</div>
                  ${sameChips ? `<div class="anomaly-chips">${sameChips}</div>` : '<div class="anomaly-flow-muted">本团队无可冲减在途单</div>'}
                </td>
                <td>
                  ${crossQty > 0 ? `<div class="anomaly-flow-highlight cross">跨团队借单 ${crossQty} 件</div><div class="anomaly-chips">${crossChips}</div>` : ''}
                  ${lackQty > 0 ? `<div class="anomaly-flow-highlight lack">未入库（在途不足）${lackQty} 件</div>` : ''}
                </td>
                <td><span class="anomaly-advice">${adviceText}</span></td>
                <td>
                  <div class="anomaly-status-row">
                    <span class="anomaly-status-pill ${isDone ? 'is-resolved' : 'is-pending'}">${isDone ? '已处理' : '待处理'}</span>
                    <button class="anomaly-action-btn" type="button" data-action-anm="${escHtml(a.id)}">${isDone ? '恢复待处理' : '已处理'}</button>
                  </div>
                  <div class="batch-remark anomaly-remark"><span class="batch-remark__text" title="${escHtml(a.remark || '暂无备注')}">${escHtml(a.remark || '—')}</span><button class="batch-remark__edit" type="button" data-anm-remark="${escHtml(a.id)}" title="编辑备注" aria-label="编辑异常备注">${remarkEditIcon}</button></div>
                </td>
              </tr>`;
            }).join('') : '<tr><td colspan="7" style="text-align:center;color:#909399;padding:42px">暂无符合条件的提货自动入库异常记录</td></tr>'}</tbody>
          </table>
        </div>
      </div>
      <div class="anomaly-dialog__foot">
        <span>当前显示 ${rows.length} 条 · 全部待处理 ${pendingTotal} 条</span>
        <button class="btn" id="closeAnomalyFoot" type="button">关闭</button>
      </div>
    </div>`;

    $('#closeAnomalyModal', mask).onclick = () => { mask.hidden = true; };
    $('#closeAnomalyFoot', mask).onclick = () => { mask.hidden = true; };
    mask.onclick = e => { if (e.target === mask) mask.hidden = true; };
    mask.querySelectorAll('[data-cat-card]').forEach(card => card.onclick = () => {
      catFilter = card.dataset.catCard;
      renderModal();
    });
    const runSearch = () => {
      kw = $('#poAnmKw', mask).value.trim().toLowerCase();
      renderModal();
    };
    $('#poAnmSearch', mask).onclick = runSearch;
    $('#poAnmKw', mask).onkeydown = e => { if (e.key === 'Enter') runSearch(); };
    $('#poAnmReset', mask).onclick = () => {
      kw = '';
      catFilter = '';
      renderModal();
      toast('已重置筛选条件');
    };
    $('#poAnmExport', mask).onclick = () => {
      if (!rows.length) { toast('当前筛选条件下暂无可导出的异常记录', 'error'); return; }
      const exportHeaders = ['提货单号', '签收时间', 'SKU', '品名', '需求团队', '异常类型', '本次实收数量', '本团队自动入库数量', '本团队入库采购单', '跨团队借单数量', '跨团队借单采购单', '未入库数量（在途不足）', '建议处理动作', '处理状态', '备注'];
      const exportRows = rows.map(a => {
        const isDone = isAnomalyResolved(a);
        const isLack = a.category === 'auto_po_lack';
        const pname = a.productName || findSkuProductName(a.sku) || '';
        const allocs = a.allocations || [];
        const sameAllocs = allocs.filter(al => !al.crossTeam);
        const crossAllocs = allocs.filter(al => al.crossTeam);
        const sameQty = sameAllocs.reduce((s, x) => s + Number(x.qty || 0), 0);
        const crossQty = crossAllocs.reduce((s, x) => s + Number(x.qty || 0), 0);
        const lackQty = isLack ? Number(a.qty || 0) : 0;
        const receivedTotal = Number(a.receivedQty || (sameQty + crossQty + lackQty));
        return [
          a.pickupNo || '',
          a.time || '',
          a.sku || '',
          pname,
          a.targetTeam || '',
          isLack ? '在途不足' : '跨团队借单',
          receivedTotal,
          sameQty,
          sameAllocs.map(al => `${al.poNo}（${al.poTeam}）+${al.qty}`).join('；'),
          crossQty,
          crossAllocs.map(al => `${al.poNo}（${al.poTeam}）+${al.qty}`).join('；'),
          lackQty,
          isLack ? '核查是否漏建采购单' : '后续可做货权调拨',
          isDone ? '已处理' : '待处理',
          a.remark || ''
        ];
      });
      if (window.GlobalExportWorkbench && typeof window.GlobalExportWorkbench.createTask === 'function') {
        window.GlobalExportWorkbench.createTask({
          taskType: '提货自动入库异常导出',
          templateName: '提货自动入库异常明细',
          sourcePage: '采购单',
          fileType: 'xlsx',
          exportHeaders,
          exportRows
        });
      }
      toast(`已发起 ${rows.length} 条提货自动入库异常明细导出（.xlsx）`);
    };
    mask.querySelectorAll('[data-action-anm]').forEach(btn => btn.onclick = () => {
      const id = btn.dataset.actionAnm;
      const next = getPickupAnomalies();
      const target = next.find(x => x.id === id);
      if (!target) return;
      const toResolved = !isAnomalyResolved(target);
      target.status = toResolved ? '已处理' : '待处理';
      savePickupAnomalies(next);
      renderModal();
      toast(toResolved ? '已标记为已处理' : '已恢复为待处理');
    });
    mask.querySelectorAll('[data-anm-remark]').forEach(btn => btn.onclick = e => {
      e.stopPropagation();
      const id = btn.dataset.anmRemark;
      const curr = getPickupAnomalies().find(x => x.id === id);
      if (!curr) return;
      openRemarkPopover(btn, curr.remark || '', value => {
        const latest = getPickupAnomalies();
        const item = latest.find(x => x.id === id);
        if (!item) return;
        item.remark = value;
        savePickupAnomalies(latest);
        renderModal();
        toast('异常备注已保存');
      });
    });
  };
  renderModal();
  mask.hidden = false;
}

if ($('#openPickupAnomalies')) $('#openPickupAnomalies').onclick = openPickupAnomalyModal;

seedPickupLinkedPurchaseOrders();
applyFilters(false); renderTabs(); renderTable();
syncPickupAutoInboundFromBridge();
refreshPoAnomalyBadge();
syncPickupAutoInboundFromBridge();
window.addEventListener('storage', event => { if (event.key === PICKUP_PO_BRIDGE_KEY) syncPickupAutoInboundFromBridge(); });
