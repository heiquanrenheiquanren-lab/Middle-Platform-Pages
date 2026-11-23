const { createApp, reactive, ref, computed } = Vue;
const rawRows = [
  { id: 1, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'GY-WM8960-A', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26101201711', taxIncluded: true, warehouse: '东莞2仓', status: '待发货', purchaseDate: '2026-10-12 18:53', price: 40, purchaseQty: 25, receivedQty: 18, firstReceivedAt: '2026-10-13 09:26' },
  { id: 2, sku: 'FBBA0032-001', lxSku: 'LX-ESP32C6', itemNo: 'GY-ESP32C6', product: 'ESP32-C6-Zero 开发板 WiFi6 蓝牙模块', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26101201711', taxIncluded: true, warehouse: '东莞2仓', status: '部分收货', purchaseDate: '2026-10-12 18:53', price: 23, purchaseQty: 9, receivedQty: 9, firstReceivedAt: '2026-10-13 10:08' },
  { id: 3, sku: 'FBCB0015-001', lxSku: '', itemNo: 'GY-RP2350', product: 'RP2350-LCD-0.96 微控制器开发板', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26101201711', taxIncluded: true, warehouse: '东莞2仓', status: '待发货', purchaseDate: '2026-10-12 18:53', price: 43, purchaseQty: 1, receivedQty: 0, firstReceivedAt: '' },
  { id: 4, sku: 'X-HX0042B', lxSku: 'LX-XHX42B', itemNo: '', product: 'TYPE-C 5-9V 5-20W 无线充电器模块', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26101201402', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', purchaseDate: '2026-10-12 18:49', price: 18.6, purchaseQty: 5, receivedQty: 5, firstReceivedAt: '2026-10-13 08:42' },
  { id: 5, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'XY-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26101201402', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', purchaseDate: '2026-10-12 18:49', price: 8.5, purchaseQty: 30, receivedQty: 30, firstReceivedAt: '2026-10-13 08:45' },
  { id: 6, sku: 'KBAB0057-009', lxSku: 'LX-WH0057', itemNo: 'DG-HZ0057-9', product: '重型牛皮阻燃焊接头罩自动变光款', supplier: '东莞焊材', supplierCode: 'DG-004', buyer: '张敏', orderNo: 'PO26101100886', taxIncluded: true, warehouse: '深圳采购仓', status: '部分收货', purchaseDate: '2026-10-11 15:20', price: 86, purchaseQty: 80, receivedQty: 56, firstReceivedAt: '2026-10-12 13:15' },
  { id: 7, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'GY-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26100901120', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', purchaseDate: '2026-10-09 14:10', price: 8.8, purchaseQty: 50, receivedQty: 50, firstReceivedAt: '2026-10-10 16:05' },
  { id: 8, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'XY-WM8960', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26100800915', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', purchaseDate: '2026-10-08 11:30', price: 38, purchaseQty: 40, receivedQty: 40, firstReceivedAt: '2026-10-09 10:20' },
  { id: 9, sku: 'FBBA0032-001', lxSku: 'LX-ESP32C6', itemNo: 'GY-ESP32C6', product: 'ESP32-C6-Zero 开发板 WiFi6 蓝牙模块', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26100500642', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', purchaseDate: '2026-10-05 16:40', price: 22.5, purchaseQty: 20, receivedQty: 20, firstReceivedAt: '2026-10-06 14:00' },
  { id: 10, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'XY-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26092800418', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', purchaseDate: '2026-09-28 09:15', price: 8.2, purchaseQty: 60, receivedQty: 60, firstReceivedAt: '2026-09-29 11:00' },
  { id: 11, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'GY-WM8960-A', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26092500310', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', purchaseDate: '2026-09-25 10:05', price: 40, purchaseQty: 30, receivedQty: 30, firstReceivedAt: '2026-09-26 15:30' }
];

// 按采购日期升序计算跨供应商与同供应商上次采购价
const rows = (() => {
  const sorted = [...rawRows].sort((a, b) => a.purchaseDate.localeCompare(b.purchaseDate) || a.id - b.id);
  const lastAll = new Map(), lastSame = new Map();
  for (const r of sorted) {
    r.lastPriceAll = lastAll.has(r.sku) ? lastAll.get(r.sku) : null;
    const sameKey = `${r.sku}__${r.supplierCode}`;
    r.lastPriceSame = lastSame.has(sameKey) ? lastSame.get(sameKey) : null;
    lastAll.set(r.sku, r.price);
    lastSame.set(sameKey, r.price);
  }
  return sorted.sort((a, b) => b.purchaseDate.localeCompare(a.purchaseDate) || b.orderNo.localeCompare(a.orderNo) || a.id - b.id || a.sku.localeCompare(b.sku));
})();

const split = v => String(v || '').toLowerCase().split(/[\s,，、;；]+/).filter(Boolean), match = (v, q) => { const s = String(v || '').toLowerCase(), a = split(q); return !a.length || a.some(x => s.includes(x)) };
createApp({
  setup() {
    const query = reactive({ skuType: 'sku', sku: '', orderNo: '', product: '', supplier: '', buyers: [], statuses: [], warehouses: [], taxType: '全部', dateType: 'purchaseDate', dateRange: null }), applied = reactive({ ...query }), priceScope = ref('all'), page = ref(1), pageSize = 10, selected = ref([]);
    const typeLabels = { sku: 'SKU', lxSku: '领星 SKU', itemNo: '供应商料号' };
    const skuPlaceholder = computed(() => `请输入${typeLabels[query.skuType] || '编码'}，支持多个，用逗号或空格分隔`);
    const buyers = [...new Set(rows.map(x => x.buyer))], statuses = [...new Set(rows.map(x => x.status))], warehouses = [...new Set(rows.map(x => x.warehouse))];
    const filteredRows = computed(() => rows.filter(r => match(r[applied.skuType] || '', applied.sku) && match(r.orderNo, applied.orderNo) && match(r.product, applied.product) && (match(r.supplier, applied.supplier) || match(r.supplierCode, applied.supplier)) && (!applied.buyers.length || applied.buyers.includes(r.buyer)) && (!applied.statuses.length || applied.statuses.includes(r.status)) && (!applied.warehouses.length || applied.warehouses.includes(r.warehouse)) && (applied.taxType === '全部' || ((applied.taxType === '含税') === r.taxIncluded)) && (!applied.dateRange || applied.dateRange.length !== 2 || (() => { const v = String(r[applied.dateType] || '').slice(0, 10); return !!v && v >= applied.dateRange[0] && v <= applied.dateRange[1] })())));
    const pageRows = computed(() => filteredRows.value.slice((page.value - 1) * pageSize, page.value * pageSize)), allSelected = computed(() => pageRows.value.length && pageRows.value.every(x => selected.value.includes(x.id)));
    const lastPriceOf = r => priceScope.value === 'same' ? r.lastPriceSame : r.lastPriceAll;
    const deltaOf = r => { const lp = lastPriceOf(r); return lp == null || lp === 0 ? null : { diff: r.price - lp, pct: (r.price - lp) / lp * 100 } };
    const deltaText = r => { const d = deltaOf(r); if (!d || Math.abs(d.diff) < 1e-9) return '—'; return `${d.diff > 0 ? '↑' : '↓'} ${Math.abs(d.diff).toFixed(2)}（${Math.abs(d.pct).toFixed(1)}%）` };
    const deltaClass = r => { const d = deltaOf(r); return !d || Math.abs(d.diff) < 1e-9 ? 'delta-flat' : d.diff > 0 ? 'delta-up' : 'delta-down' };
    const search = () => { Object.assign(applied, JSON.parse(JSON.stringify(query))); page.value = 1; ElementPlus.ElMessage.success(`查询完成，共 ${filteredRows.value.length} 条`) };
    const reset = () => { Object.assign(query, { skuType: 'sku', sku: '', orderNo: '', product: '', supplier: '', buyers: [], statuses: [], warehouses: [], taxType: '全部', dateType: 'purchaseDate', dateRange: null }); search() };
    const toggleAll = e => { const ids = pageRows.value.map(x => x.id); selected.value = e.target.checked ? [...new Set([...selected.value, ...ids])] : selected.value.filter(x => !ids.includes(x)) };
    const exportRows = () => {
      const data = selected.value.length ? filteredRows.value.filter(x => selected.value.includes(x.id)) : filteredRows.value;
      const scopeText = priceScope.value === 'same' ? '同供应商' : '跨供应商';
      const heads = ['SKU', '领星SKU', '供应商料号', '品名', '供应商', '供应商编码', '采购员', '采购单号', '含税口径', '采购单状态', '采购仓库', '本次采购价', `上次采购价(${scopeText})`, '价差/涨跌幅', '采购数量', '收货数量', '采购日期', '最早收货时间'];
      const aoa = [heads, ...data.map(r => { const lp = lastPriceOf(r); return [r.sku, r.lxSku || '—', r.itemNo || '—', r.product, r.supplier, r.supplierCode, r.buyer, r.orderNo, r.taxIncluded ? '含税' : '未税', r.status, r.warehouse, Number(r.price.toFixed(2)), lp != null ? Number(lp.toFixed(2)) : '—', deltaText(r), r.purchaseQty, r.receivedQty, r.purchaseDate, r.firstReceivedAt || '—'] })];
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      XLSX.utils.book_append_sheet(wb, ws, '历史采购价');
      XLSX.writeFile(wb, `历史采购价_${scopeText}.xlsx`);
      ElementPlus.ElMessage.success(`已导出 ${data.length} 条数据（${scopeText}）`);
    };
    const writeClipboard = (text, msg) => {
      const done = () => ElementPlus.ElMessage.success(msg);
      const fallback = () => { const area = document.createElement('textarea'); area.value = text; area.style.position = 'fixed'; area.style.opacity = '0'; document.body.appendChild(area); area.select(); try { document.execCommand('copy'); done(); } catch { ElementPlus.ElMessage.error('复制失败'); } document.body.removeChild(area); };
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fallback); return; }
      fallback();
    };
    const copyText = val => { const text = String(val ?? '').trim(); if (!text || text === '—') return; writeClipboard(text, `已复制：${text}`); };
    const copyBatch = key => {
      const labels = { sku: 'SKU', lxSku: '领星 SKU', orderNo: '采购单号' };
      const list = [...new Set(pageRows.value.map(r => String(r[key] ?? '').trim()).filter(v => v && v !== '—'))];
      const label = labels[key] || '编码';
      if (!list.length) { ElementPlus.ElMessage.warning(`当前页面没有可复制的${label}`); return; }
      writeClipboard(list.join('\n'), `已复制 ${list.length} 个 ${label}`);
    };
    return { query, priceScope, buyers, statuses, warehouses, page, pageSize, selected, filteredRows, pageRows, allSelected, lastPriceOf, deltaText, deltaClass, skuPlaceholder, search, reset, toggleAll, exportRows, copyText, copyBatch };
  }
}).use(ElementPlus).mount('#app');
