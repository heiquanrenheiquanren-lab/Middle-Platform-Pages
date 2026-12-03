const { createApp, reactive, ref, computed } = Vue;
const rawRows = [
  // SKU 1: 010724（3家供应商、7笔采购单：广源电子3笔、芯源科技2笔、华南五金2笔，时间交错）
  { id: 1, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'GY-WM8960-A', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26101502108', taxIncluded: true, warehouse: '东莞2仓', status: '待收货', auditApprovedAt: '2026-10-15 16:40', price: 41.5, purchaseQty: 40, receivedQty: 0, firstReceivedAt: '' },
  { id: 2, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'XY-WM8960', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26101301890', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '部分收货', auditApprovedAt: '2026-10-13 11:20', price: 37.5, purchaseQty: 50, receivedQty: 30, firstReceivedAt: '2026-10-14 09:15' },
  { id: 3, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'GY-WM8960-A', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26101201711', taxIncluded: true, warehouse: '东莞2仓', status: '待收货', auditApprovedAt: '2026-10-12 18:53', price: 40, purchaseQty: 25, receivedQty: 18, firstReceivedAt: '2026-10-13 09:26' },
  { id: 4, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'HN-WM8960-S', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '华南五金', supplierCode: 'HW-003', buyer: '张敏', orderNo: 'PO26101001205', taxIncluded: true, warehouse: '深圳采购仓', status: '已完成', auditApprovedAt: '2026-10-10 14:15', price: 39.2, purchaseQty: 35, receivedQty: 35, firstReceivedAt: '2026-10-11 10:40' },
  { id: 5, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'XY-WM8960', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26100800915', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-10-08 11:30', price: 38, purchaseQty: 40, receivedQty: 40, firstReceivedAt: '2026-10-09 10:20' },
  { id: 6, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'HN-WM8960-S', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '华南五金', supplierCode: 'HW-003', buyer: '张敏', orderNo: 'PO26100100512', taxIncluded: true, warehouse: '深圳采购仓', status: '已完成', auditApprovedAt: '2026-10-01 09:50', price: 39.8, purchaseQty: 30, receivedQty: 30, firstReceivedAt: '2026-10-02 14:00' },
  { id: 7, sku: '010724', lxSku: 'LX-WM8960', itemNo: 'GY-WM8960-A', product: '1套1件 WM8960 音频编解码模块支持 STM32', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26092500310', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-09-25 10:05', price: 40, purchaseQty: 30, receivedQty: 30, firstReceivedAt: '2026-09-26 15:30' },

  // SKU 2: XJ0058-03（3家供应商、7笔采购单：广源电子3笔、芯源科技2笔、东莞焊材2笔）
  { id: 8, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'GY-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26101401952', taxIncluded: true, warehouse: '东莞2仓', status: '待收货', auditApprovedAt: '2026-10-14 17:05', price: 9.1, purchaseQty: 80, receivedQty: 0, firstReceivedAt: '' },
  { id: 9, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'XY-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26101201402', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-10-12 18:49', price: 8.5, purchaseQty: 30, receivedQty: 30, firstReceivedAt: '2026-10-13 08:45' },
  { id: 10, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'DG-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '东莞焊材', supplierCode: 'DG-004', buyer: '张敏', orderNo: 'PO26101100902', taxIncluded: true, warehouse: '深圳采购仓', status: '部分收货', auditApprovedAt: '2026-10-11 11:25', price: 8.9, purchaseQty: 100, receivedQty: 60, firstReceivedAt: '2026-10-12 14:20' },
  { id: 11, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'GY-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26100901120', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-10-09 14:10', price: 8.8, purchaseQty: 50, receivedQty: 50, firstReceivedAt: '2026-10-10 16:05' },
  { id: 12, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'DG-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '东莞焊材', supplierCode: 'DG-004', buyer: '张敏', orderNo: 'PO26100300598', taxIncluded: true, warehouse: '深圳采购仓', status: '已完成', auditApprovedAt: '2026-10-03 16:00', price: 9.0, purchaseQty: 70, receivedQty: 70, firstReceivedAt: '2026-10-04 10:15' },
  { id: 13, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'XY-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26092800418', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-09-28 09:15', price: 8.2, purchaseQty: 60, receivedQty: 60, firstReceivedAt: '2026-09-29 11:00' },
  { id: 14, sku: 'XJ0058-03', lxSku: 'LX-XJ0058', itemNo: 'GY-PCBA-058', product: '无线充电器模块发射端 PCBA 电路板', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26091800192', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-09-18 15:20', price: 8.8, purchaseQty: 45, receivedQty: 45, firstReceivedAt: '2026-09-19 11:10' },

  // SKU 3: FBBA0032-001（2家供应商、6笔采购单：广源电子3笔、芯源科技3笔）
  { id: 15, sku: 'FBBA0032-001', lxSku: 'LX-ESP32C6', itemNo: 'GY-ESP32C6', product: 'ESP32-C6-Zero 开发板 WiFi6 蓝牙模块', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26101201711', taxIncluded: true, warehouse: '东莞2仓', status: '部分收货', auditApprovedAt: '2026-10-12 18:53', price: 23, purchaseQty: 9, receivedQty: 6, firstReceivedAt: '2026-10-13 10:08' },
  { id: 16, sku: 'FBBA0032-001', lxSku: 'LX-ESP32C6', itemNo: 'XY-ESP32C6', product: 'ESP32-C6-Zero 开发板 WiFi6 蓝牙模块', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26100901088', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-10-09 10:12', price: 21.8, purchaseQty: 30, receivedQty: 30, firstReceivedAt: '2026-10-10 09:30' },
  { id: 17, sku: 'FBBA0032-001', lxSku: 'LX-ESP32C6', itemNo: 'GY-ESP32C6', product: 'ESP32-C6-Zero 开发板 WiFi6 蓝牙模块', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26100500642', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-10-05 16:40', price: 22.5, purchaseQty: 20, receivedQty: 20, firstReceivedAt: '2026-10-06 14:00' },
  { id: 18, sku: 'FBBA0032-001', lxSku: 'LX-ESP32C6', itemNo: 'XY-ESP32C6', product: 'ESP32-C6-Zero 开发板 WiFi6 蓝牙模块', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26092900485', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-09-29 11:05', price: 21.5, purchaseQty: 40, receivedQty: 40, firstReceivedAt: '2026-09-30 13:45' },
  { id: 19, sku: 'FBBA0032-001', lxSku: 'LX-ESP32C6', itemNo: 'GY-ESP32C6', product: 'ESP32-C6-Zero 开发板 WiFi6 蓝牙模块', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26092400290', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-09-24 15:10', price: 22.8, purchaseQty: 25, receivedQty: 25, firstReceivedAt: '2026-09-25 10:20' },
  { id: 20, sku: 'FBBA0032-001', lxSku: 'LX-ESP32C6', itemNo: 'XY-ESP32C6', product: 'ESP32-C6-Zero 开发板 WiFi6 蓝牙模块', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26091600130', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-09-16 14:00', price: 22.0, purchaseQty: 25, receivedQty: 25, firstReceivedAt: '2026-09-17 16:20' },

  // SKU 4: KBAB0057-009（2家供应商、6笔采购单：东莞焊材3笔、华南五金3笔）
  { id: 21, sku: 'KBAB0057-009', lxSku: 'LX-WH0057', itemNo: 'DG-HZ0057-9', product: '重型牛皮阻燃焊接头罩自动变光款', supplier: '东莞焊材', supplierCode: 'DG-004', buyer: '张敏', orderNo: 'PO26101100886', taxIncluded: true, warehouse: '深圳采购仓', status: '部分收货', auditApprovedAt: '2026-10-11 15:20', price: 86, purchaseQty: 80, receivedQty: 56, firstReceivedAt: '2026-10-12 13:15' },
  { id: 22, sku: 'KBAB0057-009', lxSku: 'LX-WH0057', itemNo: 'HN-HZ0057-9', product: '重型牛皮阻燃焊接头罩自动变光款', supplier: '华南五金', supplierCode: 'HW-003', buyer: '李晨', orderNo: 'PO26100600712', taxIncluded: true, warehouse: '深圳采购仓', status: '已完成', auditApprovedAt: '2026-10-06 11:45', price: 84.5, purchaseQty: 60, receivedQty: 60, firstReceivedAt: '2026-10-07 14:20' },
  { id: 23, sku: 'KBAB0057-009', lxSku: 'LX-WH0057', itemNo: 'DG-HZ0057-9', product: '重型牛皮阻燃焊接头罩自动变光款', supplier: '东莞焊材', supplierCode: 'DG-004', buyer: '张敏', orderNo: 'PO26092900490', taxIncluded: true, warehouse: '深圳采购仓', status: '已完成', auditApprovedAt: '2026-09-29 16:30', price: 82, purchaseQty: 100, receivedQty: 100, firstReceivedAt: '2026-09-30 15:10' },
  { id: 24, sku: 'KBAB0057-009', lxSku: 'LX-WH0057', itemNo: 'HN-HZ0057-9', product: '重型牛皮阻燃焊接头罩自动变光款', supplier: '华南五金', supplierCode: 'HW-003', buyer: '李晨', orderNo: 'PO26092100235', taxIncluded: true, warehouse: '深圳采购仓', status: '已完成', auditApprovedAt: '2026-09-21 10:30', price: 83.5, purchaseQty: 50, receivedQty: 50, firstReceivedAt: '2026-09-22 14:15' },
  { id: 25, sku: 'KBAB0057-009', lxSku: 'LX-WH0057', itemNo: 'DG-HZ0057-9', product: '重型牛皮阻燃焊接头罩自动变光款', supplier: '东莞焊材', supplierCode: 'DG-004', buyer: '张敏', orderNo: 'PO26091700160', taxIncluded: true, warehouse: '深圳采购仓', status: '已完成', auditApprovedAt: '2026-09-17 09:40', price: 83, purchaseQty: 90, receivedQty: 90, firstReceivedAt: '2026-09-18 11:00' },
  { id: 26, sku: 'KBAB0057-009', lxSku: 'LX-WH0057', itemNo: 'HN-HZ0057-9', product: '重型牛皮阻燃焊接头罩自动变光款', supplier: '华南五金', supplierCode: 'HW-003', buyer: '李晨', orderNo: 'PO26091200088', taxIncluded: true, warehouse: '深圳采购仓', status: '已完成', auditApprovedAt: '2026-09-12 10:00', price: 85, purchaseQty: 50, receivedQty: 50, firstReceivedAt: '2026-09-13 11:30' },

  // SKU 5: FBCB0015-001（2家供应商、5笔采购单：广源电子3笔、芯源科技2笔）
  { id: 27, sku: 'FBCB0015-001', lxSku: '', itemNo: 'GY-RP2350', product: 'RP2350-LCD-0.96 微控制器开发板', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26101001180', taxIncluded: true, warehouse: '东莞2仓', status: '待收货', auditApprovedAt: '2026-10-10 10:20', price: 43, purchaseQty: 15, receivedQty: 0, firstReceivedAt: '' },
  { id: 28, sku: 'FBCB0015-001', lxSku: '', itemNo: 'XY-RP2350', product: 'RP2350-LCD-0.96 微控制器开发板', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26100400610', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-10-04 14:30', price: 41.2, purchaseQty: 20, receivedQty: 20, firstReceivedAt: '2026-10-05 16:00' },
  { id: 29, sku: 'FBCB0015-001', lxSku: '', itemNo: 'GY-RP2350', product: 'RP2350-LCD-0.96 微控制器开发板', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26092600355', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-09-26 13:50', price: 44.5, purchaseQty: 15, receivedQty: 15, firstReceivedAt: '2026-09-27 10:05' },
  { id: 30, sku: 'FBCB0015-001', lxSku: '', itemNo: 'XY-RP2350', product: 'RP2350-LCD-0.96 微控制器开发板', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26091900205', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-09-19 11:15', price: 42.0, purchaseQty: 25, receivedQty: 25, firstReceivedAt: '2026-09-20 15:10' },
  { id: 31, sku: 'FBCB0015-001', lxSku: '', itemNo: 'GY-RP2350', product: 'RP2350-LCD-0.96 微控制器开发板', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26091000052', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-09-10 16:20', price: 45.0, purchaseQty: 10, receivedQty: 10, firstReceivedAt: '2026-09-11 09:40' },

  // SKU 6: X-HX0042B（2家供应商、4笔采购单：芯源科技2笔、广源电子2笔）
  { id: 32, sku: 'X-HX0042B', lxSku: 'LX-XHX42B', itemNo: 'XY-WLC-42B', product: 'TYPE-C 5-9V 5-20W 无线充电器模块', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26100700805', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-10-07 18:49', price: 18.6, purchaseQty: 35, receivedQty: 35, firstReceivedAt: '2026-10-08 08:42' },
  { id: 33, sku: 'X-HX0042B', lxSku: 'LX-XHX42B', itemNo: 'GY-WLC-42B', product: 'TYPE-C 5-9V 5-20W 无线充电器模块', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26093000501', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-09-30 15:00', price: 19.5, purchaseQty: 40, receivedQty: 40, firstReceivedAt: '2026-10-01 11:20' },
  { id: 34, sku: 'X-HX0042B', lxSku: 'LX-XHX42B', itemNo: 'XY-WLC-42B', product: 'TYPE-C 5-9V 5-20W 无线充电器模块', supplier: '芯源科技', supplierCode: 'GYS0641', buyer: '王磊', orderNo: 'PO26092000219', taxIncluded: false, warehouse: 'SZ01东莞仓', status: '已完成', auditApprovedAt: '2026-09-20 10:35', price: 18.0, purchaseQty: 50, receivedQty: 50, firstReceivedAt: '2026-09-21 14:00' },
  { id: 35, sku: 'X-HX0042B', lxSku: 'LX-XHX42B', itemNo: 'GY-WLC-42B', product: 'TYPE-C 5-9V 5-20W 无线充电器模块', supplier: '广源电子', supplierCode: 'GYS0032', buyer: '刘敏平', orderNo: 'PO26091100066', taxIncluded: true, warehouse: '东莞2仓', status: '已完成', auditApprovedAt: '2026-09-11 14:10', price: 19.8, purchaseQty: 30, receivedQty: 30, firstReceivedAt: '2026-09-12 10:50' }
];

// 按采购单审核通过时间升序计算跨供应商与同供应商上次采购价，并记录各 SKU、各 SKU+供应商 的最新审核通过时间用于聚类排序
const { rows, skuLatestMap, skuSupLatestMap } = (() => {
  const sorted = [...rawRows].sort((a, b) => a.auditApprovedAt.localeCompare(b.auditApprovedAt) || a.orderNo.localeCompare(b.orderNo) || a.id - b.id);
  const lastAll = new Map(), lastSame = new Map();
  const skuLatest = new Map(), skuSupLatest = new Map();
  for (const r of sorted) {
    r.lastPriceAll = lastAll.has(r.sku) ? lastAll.get(r.sku) : null;
    const sameKey = `${r.sku}__${r.supplierCode}`;
    r.lastPriceSame = lastSame.has(sameKey) ? lastSame.get(sameKey) : null;
    lastAll.set(r.sku, r.price);
    lastSame.set(sameKey, r.price);
    skuLatest.set(r.sku, r.auditApprovedAt);
    skuSupLatest.set(sameKey, r.auditApprovedAt);
  }
  return { rows: sorted, skuLatestMap: skuLatest, skuSupLatestMap: skuSupLatest };
})();

const sortByScope = (list, scope) => [...list].sort((a, b) => {
  // 第一优先级：按 SKU 最新一笔审核通过时间降序（若相同则按 SKU 编码升序），将同一 SKU 聚合在一起
  if (a.sku !== b.sku) {
    const la = skuLatestMap.get(a.sku) || '', lb = skuLatestMap.get(b.sku) || '';
    return lb.localeCompare(la) || a.sku.localeCompare(b.sku);
  }
  // 第二优先级（仅同供应商口径）：同 SKU 内按各供应商最新一笔审核通过时间降序（若相同则按供应商编码升序），将同一供应商聚合在一起
  if (scope === 'same' && a.supplierCode !== b.supplierCode) {
    const sa = skuSupLatestMap.get(`${a.sku}__${a.supplierCode}`) || '', sb = skuSupLatestMap.get(`${b.sku}__${b.supplierCode}`) || '';
    return sb.localeCompare(sa) || a.supplierCode.localeCompare(b.supplierCode);
  }
  // 组内排序：按审核通过时间降序 → 采购单号降序 → 明细行序升序
  return b.auditApprovedAt.localeCompare(a.auditApprovedAt) || b.orderNo.localeCompare(a.orderNo) || a.id - b.id;
});

const split = v => String(v || '').toLowerCase().split(/[\s,，、;；]+/).filter(Boolean), match = (v, q) => { const s = String(v || '').toLowerCase(), a = split(q); return !a.length || a.some(x => s.includes(x)) };
createApp({
  setup() {
    const query = reactive({ skuType: 'sku', sku: '', orderNo: '', product: '', supplier: '', buyers: [], statuses: [], warehouses: [], taxType: '全部', dateType: 'auditApprovedAt', dateRange: null }), applied = reactive({ ...query }), priceScope = ref('all'), page = ref(1), pageSize = 20, selected = ref([]);
    const typeLabels = { sku: 'SKU', lxSku: '领星 SKU', itemNo: '供应商料号' };
    const skuPlaceholder = computed(() => `请输入${typeLabels[query.skuType] || '编码'}，支持多个，用逗号或空格分隔`);
    const buyers = [...new Set(rows.map(x => x.buyer))], statuses = [...new Set(rows.map(x => x.status))], warehouses = [...new Set(rows.map(x => x.warehouse))];
    const filteredRows = computed(() => {
      const matched = rows.filter(r => match(r[applied.skuType] || '', applied.sku) && match(r.orderNo, applied.orderNo) && match(r.product, applied.product) && (match(r.supplier, applied.supplier) || match(r.supplierCode, applied.supplier)) && (!applied.buyers.length || applied.buyers.includes(r.buyer)) && (!applied.statuses.length || applied.statuses.includes(r.status)) && (!applied.warehouses.length || applied.warehouses.includes(r.warehouse)) && (applied.taxType === '全部' || ((applied.taxType === '含税') === r.taxIncluded)) && (!applied.dateRange || applied.dateRange.length !== 2 || (() => { const v = String(r[applied.dateType] || '').slice(0, 10); return !!v && v >= applied.dateRange[0] && v <= applied.dateRange[1] })()));
      return sortByScope(matched, priceScope.value);
    });
    const pageRows = computed(() => filteredRows.value.slice((page.value - 1) * pageSize, page.value * pageSize)), allSelected = computed(() => pageRows.value.length && pageRows.value.every(x => selected.value.includes(x.id)));
    const lastPriceOf = r => priceScope.value === 'same' ? r.lastPriceSame : r.lastPriceAll;
    const deltaOf = r => { const lp = lastPriceOf(r); return lp == null || lp === 0 ? null : { diff: r.price - lp, pct: (r.price - lp) / lp * 100 } };
    const deltaText = r => { const d = deltaOf(r); if (!d || Math.abs(d.diff) < 1e-9) return '—'; return `${d.diff > 0 ? '↑' : '↓'} ${Math.abs(d.diff).toFixed(2)}（${Math.abs(d.pct).toFixed(1)}%）` };
    const deltaClass = r => { const d = deltaOf(r); return !d || Math.abs(d.diff) < 1e-9 ? 'delta-flat' : d.diff > 0 ? 'delta-up' : 'delta-down' };
    const search = () => { Object.assign(applied, JSON.parse(JSON.stringify(query))); page.value = 1; ElementPlus.ElMessage.success(`查询完成，共 ${filteredRows.value.length} 条`) };
    const reset = () => { Object.assign(query, { skuType: 'sku', sku: '', orderNo: '', product: '', supplier: '', buyers: [], statuses: [], warehouses: [], taxType: '全部', dateType: 'auditApprovedAt', dateRange: null }); search() };
    const toggleAll = e => { const ids = pageRows.value.map(x => x.id); selected.value = e.target.checked ? [...new Set([...selected.value, ...ids])] : selected.value.filter(x => !ids.includes(x)) };
    const exportRows = () => {
      const data = selected.value.length ? filteredRows.value.filter(x => selected.value.includes(x.id)) : filteredRows.value;
      const scopeText = priceScope.value === 'same' ? '同供应商' : '跨供应商';
      const heads = ['SKU', '领星SKU', '供应商料号', '品名', '供应商', '供应商编码', '采购员', '采购单号', '含税口径', '采购单状态', '采购仓库', '本次采购价', `上次采购价(${scopeText})`, '价差/涨跌幅', '采购数量', '收货数量', '审核通过时间', '最早收货时间'];
      const aoa = [heads, ...data.map(r => { const lp = lastPriceOf(r); return [r.sku, r.lxSku || '—', r.itemNo || '—', r.product, r.supplier, r.supplierCode, r.buyer, r.orderNo, r.taxIncluded ? '含税' : '未税', r.status, r.warehouse, Number(r.price.toFixed(2)), lp != null ? Number(lp.toFixed(2)) : '—', deltaText(r), r.purchaseQty, r.receivedQty, r.auditApprovedAt, r.firstReceivedAt || '—'] })];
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
    const dateShortcuts = window.UIKit ? window.UIKit.createDateShortcuts() : [];
    return { query, priceScope, buyers, statuses, warehouses, dateShortcuts, page, pageSize, selected, filteredRows, pageRows, allSelected, lastPriceOf, deltaText, deltaClass, skuPlaceholder, search, reset, toggleAll, exportRows, copyText, copyBatch };
  }
}).use(ElementPlus, { locale: window.UIKit && window.UIKit.elLocaleZhCn }).mount('#app');
