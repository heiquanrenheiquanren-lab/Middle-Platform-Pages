(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NOW = '2026-11-17 15:20';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sum = (a, k) => a.reduce((n, x) => n + Number(x[k] || 0), 0);
  const split = v => String(v || '').trim().toLowerCase().split(/[\s,，;；]+/).filter(Boolean);

  const PLACEHOLDER_IMG = '../purchase-plan-2/product-placeholder.svg';
  const COPY_ICON = '<svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.6" height="6.6" rx="1.2"/><path d="M8 4V2.6A1.6 1.6 0 0 0 6.4 1H2.6A1.6 1.6 0 0 0 1 2.6v3.8A1.6 1.6 0 0 0 2.6 8H4"/></svg>';
  const PENCIL_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.9 2.1a1.5 1.5 0 0 1 2.1 2.1l-7.7 7.7-2.8.7.7-2.8 7.7-7.7Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="m9.8 3.2 3 3" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';

  const BRIDGE_KEY = 'dmp_fba_plan_v2_bridge';
  const PICKUP_STATE_VER = 14;
  const COL_STORAGE_KEY = 'pickup-order-column-config-v8';
  const PICKUP_WAREHOUSE_SUPPLIER_DISPLAY_MAP = {
    '深圳市摩仕达焊接设备有限公司仓库': '深圳市摩仕达焊接设备有限公司',
    '常州市佳士精密工业有限公司仓库': '常州市佳士精密工业有限公司',
    '坪山石井本地仓': '—'
  };
  const DEFAULT_SKU_UNIT_MAP = {
    'ARC-TIG200-US': '台',
    'ARC-MIG200-US': '台',
    '153US0000024': '套',
    '153US0000017': '套',
    'DD123456': '台'
  };
  const DEFAULT_SKU_IDCODE_MAP = {
    'ARC-TIG200-US': '6970011220011',
    'ARC-MIG200-US': '6970011220028',
    '153US0000024': '6970011220035',
    '153US0000017': '6970011220042',
    'DD123456': '6970011220059'
  };
  const getWarehouseSupplierName = wh => PICKUP_WAREHOUSE_SUPPLIER_DISPLAY_MAP[normalizeWh(wh)] || '—';
  const getItemUnit = it => (it && it.unit) || DEFAULT_SKU_UNIT_MAP[it && it.sku] || '台';
  const getItemIdentificationCode = it => (it && it.identificationCode) || DEFAULT_SKU_IDCODE_MAP[it && it.sku] || (it && it.sku) || '—';
  const SKU_BOX_QTY_MAP = {
    'ARC-TIG200-US': 2,
    'ARC-MIG200-US': 2,
    '153US0000024': 10,
    'DD123456': 10,
    '153US0000031': 12,
    'FF123456': 10,
    'EE123456': 8,
    '140US260008': 4,
    '42101000004': 20
  };
  const getSkuBoxQty = sku => SKU_BOX_QTY_MAP[String(sku || '').trim()] || 10;
  const calcDefaultCartons = (planQty, boxQty) => Math.max(1, Math.ceil((Number(planQty) || 0) / (Number(boxQty) || 10)));
  const getEffectiveQty = it => Number(it?.actualQty !== undefined ? it.actualQty : (it?.planQty || 0));
  const getOrderSkuQtyMap = o => {
    const map = new Map();
    (o?.items || []).forEach(it => {
      map.set(it.sku, (map.get(it.sku) || 0) + getEffectiveQty(it));
    });
    return map;
  };
  const getOrderSkuCarton = (o, sku) => {
    const custom = o?.skuCartons && Number(o.skuCartons[sku]);
    if (custom > 0) return Math.round(custom);
    const totalQty = getOrderSkuQtyMap(o).get(sku) || 0;
    return calcDefaultCartons(totalQty, getSkuBoxQty(sku));
  };
  const calcOrderTotalCartons = o => {
    const skus = [...new Set((o?.items || []).map(it => it.sku).filter(Boolean))];
    return skus.reduce((n, sku) => n + getOrderSkuCarton(o, sku), 0);
  };
  const getOrderAnomalyLabel = o => {
    const reasons = [];
    (o.batches || []).forEach(b => {
      if (b.anomalyReason && b.anomalyReason !== '正常到货') reasons.push(b.anomalyReason);
    });
    return reasons[0] || '';
  };
  const hasOrderAnomaly = o => Boolean(getOrderAnomalyLabel(o));
  const readBridge = () => {
    try { return JSON.parse(localStorage.getItem(BRIDGE_KEY) || '{}') || {}; } catch { return {}; }
  };
  const writeBridge = d => {
    try { localStorage.setItem(BRIDGE_KEY, JSON.stringify(d)); } catch {}
  };

  const PICKUP_WAREHOUSES = [
    '常州市佳士精密工业有限公司仓库',
    '深圳市摩仕达焊接设备有限公司仓库',
    '坪山石井本地仓'
  ];
  const LEGACY_PICKUP_MAP = {
    '深圳坂田总仓': '深圳市摩仕达焊接设备有限公司仓库',
    '东莞清溪仓': '常州市佳士精密工业有限公司仓库',
    '义乌集货仓': '坪山石井本地仓',
    '900609': '深圳市摩仕达焊接设备有限公司仓库'
  };
  const normalizeWh = w => LEGACY_PICKUP_MAP[String(w || '').trim()] || String(w || '').trim();
  const TARGET_WAREHOUSES = ['跨跃猫物流仓'];
  const DEFAULT_TARGET = '跨跃猫物流仓';
  const TEAMS = ['亚马逊团队', 'Jasic团队', '欧洲运营组', '北美大件组', '刘绎天'];
  const STATUSES = ['全部', '待备货确认', '提货中', '部分入库', '已完成', '已作废'];
  const RECEIVE_ANOMALY_OPTIONS = [
    '正常到货',
    '供应商库存不足少发',
    '货不对板 / 错货退回待下批补发',
    '包装破损拒收'
  ];
  const NO_PLAN_SKU_CATALOG = [
    { sku: 'ARC-MIG200-US', lingxingSku: 'ARC-MIG200-US', name: '逆变焊机 MIG200（清库/凑重）', fnsku: 'X004MIG200', supplierSku: 'SUP-MIG-01', defaultWh: '深圳市摩仕达焊接设备有限公司仓库', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US' },
    { sku: 'ARC-TIG200-US', lingxingSku: 'ARC-TIG200-US', name: '氩弧焊机 TIG200（尾货清仓）', fnsku: 'X004TIG200', supplierSku: 'SUP-TIG-02', defaultWh: '常州市佳士精密工业有限公司仓库', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US' },
    { sku: 'DD123456', lingxingSku: 'LXSKU-360011', name: '测试-DD123456', fnsku: 'X00FN103', supplierSku: 'SUP-DD-01', defaultWh: '坪山石井本地仓', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US' },
    { sku: '153US0000024', lingxingSku: '153US0000024', name: '焊枪配件套装', fnsku: '—', supplierSku: 'SUP-153-24', defaultWh: '常州市佳士精密工业有限公司仓库', platform: '沃尔玛', store: 'WEM_Walmart_US', country: 'US' },
    { sku: '140US260008', lingxingSku: 'LXSKU-360008', name: '140US 焊接工具套装', fnsku: 'X00FN100', supplierSku: 'SUP-110700', defaultWh: '深圳市摩仕达焊接设备有限公司仓库', platform: '亚马逊', store: 'ARCCAP', country: 'US' },
    { sku: 'EE123456', lingxingSku: 'EE123456', name: '测试-EE123456', fnsku: '—', supplierSku: 'SUP-EE-04', defaultWh: '坪山石井本地仓', platform: 'Ozon', store: 'Ozon_Direct', country: 'RU' },
    { sku: '42101000004', lingxingSku: 'LXSKU-360009', name: '焊接防护手套', fnsku: '—', supplierSku: '—', defaultWh: '坪山石井本地仓', platform: 'eBay', store: 'Lowes_ar', country: 'US' }
  ];
  const DEFAULT_PO_CATALOG = [
    {
      midNo: 'PO2026727007',
      createdAt: '2026-08-12 10:20',
      status: '待收货',
      supplier: 'ARCCAP 供应商',
      items: [
        { id: 'line-12', sku: 'DD123456', team: 'Jasic团队', purchaseQty: 66, arrivedQty: 0, receiveQty: 0, transitQty: 66 },
        { id: 'line-13', sku: 'EE123456', team: 'eBay团队', purchaseQty: 100, arrivedQty: 0, receiveQty: 0, transitQty: 100 },
        { id: 'line-14', sku: 'FF123456', team: 'B端团队', purchaseQty: 2000, arrivedQty: 0, receiveQty: 0, transitQty: 2000 }
      ]
    },
    {
      midNo: 'PO2026111202',
      createdAt: '2026-11-12 10:30',
      status: '部分收货',
      supplier: 'JASIC 供应商',
      items: [
        { id: 'sync-line-1', sku: 'DD123456', team: '刘绎天', purchaseQty: 24, arrivedQty: 6, receiveQty: 6, transitQty: 18 },
        { id: 'sync-line-2', sku: '153US0000024', team: '北美大件组', purchaseQty: 30, arrivedQty: 0, receiveQty: 0, transitQty: 30 }
      ]
    },
    {
      midNo: 'PO2026111503',
      createdAt: '2026-11-15 14:15',
      status: '待收货',
      supplier: '摩仕达供应链',
      items: [
        { id: 'sync-line-3', sku: 'ARC-TIG200-US', team: '亚马逊团队', purchaseQty: 30, arrivedQty: 0, receiveQty: 0, transitQty: 30 },
        { id: 'sync-line-4', sku: 'ARC-MIG200-US', team: '亚马逊团队', purchaseQty: 40, arrivedQty: 0, receiveQty: 0, transitQty: 40 },
        { id: 'sync-line-5', sku: '140US260008', team: '亚马逊团队', purchaseQty: 50, arrivedQty: 0, receiveQty: 0, transitQty: 50 }
      ]
    }
  ];
  const SEED_ANOMALIES = [
    {
      id: 'ANM-2026111601',
      time: '2026-11-16 18:05',
      pickupNo: 'TH2611150004',
      batchNo: 'TH2611150004-01',
      sku: '153US0000031',
      targetTeam: '欧洲运营组',
      category: 'receive_diff',
      typeLabel: '签收少发异常',
      reason: '仓库签收原因：供应商库存不足少发（常州佳士仓实收 30 件，待补提 10 件）',
      qty: 10,
      isNoPlan: false,
      allocations: [],
      status: '待核对',
      handler: '跨跃猫陈仓管'
    }
  ];

  // 一级列定义（对齐采购计划：仅单据头字段，无固定列）
  const PARENT_DEFS = [
    { key: 'number', label: '提货单号', locked: true, tableClass: 'no-col' },
    { key: 'target', label: '目标入库仓', tableClass: 'target-col' },
    { key: 'planQtyTotal', label: '计划提货总量', tableClass: 'num-col', num: true },
    { key: 'actualQtyTotal', label: '实际提货总量', tableClass: 'num-col', num: true },
    { key: 'receivedQtyTotal', label: '已入库总量', tableClass: 'num-col', num: true },
    { key: 'cartonsTotal', label: '总箱数', tableClass: 'num-col', num: true },
    { key: 'expectedDate', label: '预计提货日期', tableClass: 'date-col' },
    { key: 'providerPickup', label: '服务商包提货', tableClass: 'pickup-flag-col' },
    { key: 'pickupFee', label: '提货运费', tableClass: 'fee-col', num: true },
    { key: 'remark', label: '备注', tableClass: 'remark-col' },
    { key: 'creator', label: '创建人', tableClass: 'creator-col' },
    { key: 'createdAt', label: '创建时间', tableClass: 'created-at-col' }
  ];

  // 二级列定义（前 3 列固定不参与滚动：SKU、领星 SKU、默认供应商料号；共 26 列）
  const CHILD_DEFS = [
    { key: 'sku', label: 'SKU', locked: true, sticky: true, width: 150, tableClass: 'detail-sku', merged: true },
    { key: 'lingxingSku', label: '领星 SKU', locked: true, sticky: true, width: 150, tableClass: 'detail-lingxing-sku', merged: true },
    { key: 'supplierSku', label: '默认供应商料号', locked: true, sticky: true, width: 145, tableClass: 'detail-attr', merged: true },
    { key: 'productName', label: '品名', locked: true, width: 210, tableClass: 'detail-name', merged: true },
    { key: 'fnsku', label: 'FNSKU', width: 130, tableClass: 'detail-attr', merged: true },
    { key: 'planNo', label: '发货计划号', locked: true, width: 210, tableClass: 'detail-plan-no', merged: true },
    { key: 'team', label: '团队', width: 120, tableClass: 'detail-team', merged: true },
    { key: 'fbaShipmentNo', label: 'FBA 货件号', width: 145, tableClass: 'detail-attr', merged: true },
    { key: 'opsOwner', label: '运营负责人', width: 112, tableClass: 'detail-attr', merged: true },
    { key: 'productUnit', label: '产品单位', width: 112, tableClass: 'detail-attr', merged: true, tooltip: '默认从产品资料自动带出，支持在本单行内编辑调整；仅对当前提货单生效，不反向修改产品资料。' },
    { key: 'identificationCode', label: '识别码', width: 136, tableClass: 'detail-attr', merged: true, tooltip: '从产品资料自动带出，仅用于仓库核对与扫码识别，不支持在此编辑；如需调整请前往「产品资料」维护。' },
    { key: 'planShipQty', label: '计划发货数量', width: 108, tableClass: 'detail-ship-qty', num: true, merged: true },
    { key: 'pickupWarehouse', label: '提货仓', locked: true, width: 248, tableClass: 'detail-wh', merged: false },
    { key: 'supplierName', label: '供应商名称', width: 220, tableClass: 'detail-attr', merged: false },
    { key: 'planQty', label: '计划提货数量', locked: true, width: 106, tableClass: 'detail-qty', num: true, merged: false },
    { key: 'actualQty', label: '实际提货数量', locked: true, width: 106, tableClass: 'detail-qty', num: true, merged: false },
    { key: 'skuTotalQty', label: 'SKU 总提货数量', width: 124, tableClass: 'detail-qty', num: true, merged: true },
    { key: 'boxQty', label: '箱规数量', width: 92, tableClass: 'detail-qty', num: true, merged: true },
    { key: 'cartons', label: '箱数', width: 106, tableClass: 'detail-qty', num: true, merged: true },
    { key: 'receivedQty', label: '已入库数量', width: 100, tableClass: 'detail-qty', num: true, merged: false },
    { key: 'diffQty', label: '待入库数量', width: 100, tableClass: 'detail-qty', num: true, merged: false },
    { key: 'platform', label: '平台', width: 98, tableClass: 'detail-attr', merged: true },
    { key: 'store', label: '店铺', width: 145, tableClass: 'detail-attr', merged: true },
    { key: 'shipmentOrderNo', label: '关联发货单号', width: 155, tableClass: 'detail-dn', merged: true },
    { key: 'country', label: '国家', width: 80, tableClass: 'detail-attr', merged: true },
    { key: 'planRemark', label: '发货计划备注', width: 190, tableClass: 'detail-attr', merged: true },
    { key: 'destWarehouse', label: '目的仓', width: 195, tableClass: 'detail-dest', merged: true }
  ];

  const colConfig = (() => {
    const defaults = { parent: PARENT_DEFS.map(c => c.key), child: CHILD_DEFS.map(c => c.key) };
    const normalize = (tab, keys) => {
      const defs = tab === 'parent' ? PARENT_DEFS : CHILD_DEFS;
      const available = defs.map(c => c.key);
      const valid = Array.isArray(keys) ? keys.filter((k, i) => available.includes(k) && keys.indexOf(k) === i) : [...available];
      const stickyLocked = defs.filter(c => c.sticky && c.locked).map(c => c.key);
      defs.filter(c => c.locked && !c.sticky && !valid.includes(c.key)).forEach(c => valid.push(c.key));
      return [...stickyLocked, ...valid.filter(k => !stickyLocked.includes(k))];
    };
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(COL_STORAGE_KEY) || '{}') || {}; } catch {}
    return {
      defaults,
      applied: { parent: normalize('parent', saved.parent), child: normalize('child', saved.child) },
      normalize,
      save() {
        try { localStorage.setItem(COL_STORAGE_KEY, JSON.stringify(this.applied)); } catch {}
      },
      visibleParent() { return this.applied.parent.map(k => PARENT_DEFS.find(c => c.key === k)).filter(Boolean); },
      visibleChild() { return this.applied.child.map(k => CHILD_DEFS.find(c => c.key === k)).filter(Boolean); }
    };
  })();

  const itemKey = (planNo, warehouse, sku) => `${planNo || 'NOPLAN'}::${normalizeWh(warehouse)}::${sku}`;
  const makeItem = ({
    planNo = '', isNoPlan = false, shipmentOrderNo = '', fbaShipmentNo = '', team, opsOwner = '—', pickupWarehouse = '深圳市摩仕达焊接设备有限公司仓库',
    sku, lingxingSku = sku, name, fnsku = '—', supplierSku = '—', planShipQty, planQty = 0, actualQty, receivedQty = 0,
    boxQty, cartons,
    platform = '亚马逊', store = 'ARCCAPTAIN_US', country = 'US', planRemark = '',
    destWarehouse = '', imageUrl = PLACEHOLDER_IMG, note = ''
  }) => {
    const cleanPlan = isNoPlan ? '' : String(planNo || '').trim();
    const noPlan = Boolean(isNoPlan || !cleanPlan);
    const cleanWh = normalizeWh(pickupWarehouse);
    const cleanTeam = noPlan ? String(team || '').trim() : (String(team || '').trim() || '亚马逊团队');
    const resolvedBoxQty = Number(boxQty) > 0 ? Number(boxQty) : getSkuBoxQty(sku);
    const resolvedActualQty = Number(actualQty !== undefined ? actualQty : planQty || 0);
    const resolvedCartons = Number(cartons) > 0 ? Math.round(Number(cartons)) : calcDefaultCartons(resolvedActualQty, resolvedBoxQty);
    return {
      key: itemKey(cleanPlan, cleanWh, sku),
      planNo: cleanPlan,
      isNoPlan: noPlan,
      shipmentOrderNo,
      fbaShipmentNo: noPlan ? '' : (fbaShipmentNo || ''),
      team: cleanTeam,
      opsOwner: opsOwner || '—',
      pickupWarehouse: cleanWh,
      targetWarehouse: DEFAULT_TARGET,
      sku,
      lingxingSku: lingxingSku || sku,
      name,
      imageUrl: imageUrl || PLACEHOLDER_IMG,
      fnsku: fnsku || '—',
      supplierSku: supplierSku || '—',
      planShipQty: Number(planShipQty ?? planQty ?? 0),
      planQty: Number(planQty || 0),
      actualQty: resolvedActualQty,
      boxQty: resolvedBoxQty,
      cartons: resolvedCartons,
      receivedQty: Number(receivedQty || 0),
      platform,
      store,
      country,
      planRemark: planRemark || (noPlan ? '无发货计划补提（清库/凑重）' : ''),
      destWarehouse: shipmentOrderNo ? (destWarehouse || '—') : '—',
      note
    };
  };

  const makeOrder = o => Object.assign({
    status: '待备货确认',
    target: DEFAULT_TARGET,
    carrier: '跨越猫头程车队',
    providerPickup: null,
    pickupFee: 0,
    remark: '',
    expectedDate: '',
    completedAt: '—',
    creator: '系统自动',
    createdAt: NOW,
    items: [],
    batches: [],
    logs: []
  }, o);

  // 初始示范数据（全部使用 3 个规范提货仓，目标入库仓唯一为跨跃猫物流仓）
  const SEED_ORDERS = [
    makeOrder({
      id: 101,
      no: 'TH2611170001',
      status: '待备货确认',
      target: DEFAULT_TARGET,
      carrier: '摩仕达专车配送',
      expectedDate: '2026-11-18',
      creator: '系统自动',
      createdAt: '2026-11-17 09:30',
      remark: '多提货仓合提待备货确认示例（含 1 个计划 3 仓合提、2 仓合提与同 SKU 跨计划汇总）',
      items: [
        makeItem({ planNo: 'SP2611170002', shipmentOrderNo: 'DN20261117901', fbaShipmentNo: 'FBA18XYZ001', team: '亚马逊团队', opsOwner: '王方圆', pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', sku: 'ARC-TIG200-US', lingxingSku: 'ARC-TIG200-US', name: '氩弧焊机 TIG200', fnsku: 'X004TIG200', supplierSku: 'SUP-TIG-02', planShipQty: 30, planQty: 12, platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', planRemark: '同一计划分 3 个前置仓合提至跨跃猫', destWarehouse: 'ONT8-美西FBA仓' }),
        makeItem({ planNo: 'SP2611170002', shipmentOrderNo: 'DN20261117901', fbaShipmentNo: 'FBA18XYZ001', team: '亚马逊团队', opsOwner: '王方圆', pickupWarehouse: '坪山石井本地仓', sku: 'ARC-TIG200-US', lingxingSku: 'ARC-TIG200-US', name: '氩弧焊机 TIG200', fnsku: 'X004TIG200', supplierSku: 'SUP-TIG-02', planShipQty: 30, planQty: 8, platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', planRemark: '同一计划分 3 个前置仓合提至跨跃猫', destWarehouse: 'ONT8-美西FBA仓' }),
        makeItem({ planNo: 'SP2611170002', shipmentOrderNo: 'DN20261117901', fbaShipmentNo: 'FBA18XYZ001', team: '亚马逊团队', opsOwner: '王方圆', pickupWarehouse: '常州市佳士精密工业有限公司仓库', sku: 'ARC-TIG200-US', lingxingSku: 'ARC-TIG200-US', name: '氩弧焊机 TIG200', fnsku: 'X004TIG200', supplierSku: 'SUP-TIG-02', planShipQty: 30, planQty: 10, platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', planRemark: '同一计划分 3 个前置仓合提至跨跃猫', destWarehouse: 'ONT8-美西FBA仓' }),
        makeItem({ planNo: 'SP2611170001', shipmentOrderNo: '', team: '亚马逊团队', opsOwner: '王方圆', pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', sku: 'ARC-MIG200-US', lingxingSku: 'ARC-MIG200-US', name: '逆变焊机 MIG200', fnsku: 'X004MIG200', supplierSku: 'SUP-MIG-01', planShipQty: 20, planQty: 12, platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', planRemark: '2 仓分提备货批次', destWarehouse: '' }),
        makeItem({ planNo: 'SP2611170001', shipmentOrderNo: '', team: '亚马逊团队', opsOwner: '王方圆', pickupWarehouse: '坪山石井本地仓', sku: 'ARC-MIG200-US', lingxingSku: 'ARC-MIG200-US', name: '逆变焊机 MIG200', fnsku: 'X004MIG200', supplierSku: 'SUP-MIG-01', planShipQty: 20, planQty: 8, platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', planRemark: '2 仓分提备货批次', destWarehouse: '' }),
        makeItem({ planNo: 'SP2611050001', shipmentOrderNo: '', fbaShipmentNo: 'FBA18XYZ009', team: '亚马逊团队', opsOwner: '王方圆', pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', sku: 'ARC-MIG200-US', lingxingSku: 'ARC-MIG200-US', name: '逆变焊机 MIG200', fnsku: 'X004MIG200', supplierSku: 'SUP-MIG-01', planShipQty: 20, planQty: 20, platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', planRemark: 'FBA按整箱建单少了2件，待复核确认', destWarehouse: '' })
      ],
      logs: [
        { type: '新增', content: '来源计划 SP2611170002（摩仕达12 + 坪山石井8 + 常州佳士10，共30件）自动创建待备货确认', operator: '系统自动', time: '2026-11-17 09:30' },
        { type: '同步', content: '来源计划 SP2611170001（摩仕达12 + 坪山石井8）及 SP2611050001（摩仕达20）自动并入当前待备货确认', operator: '系统自动', time: '2026-11-17 09:50' }
      ]
    }),
    makeOrder({
      id: 102,
      no: 'TH2611170002',
      status: '待备货确认',
      target: DEFAULT_TARGET,
      carrier: '佳士华东物流车',
      expectedDate: '2026-11-18',
      creator: '系统自动',
      createdAt: '2026-11-17 10:40',
      remark: '常州市佳士精密仓库待提待备货确认',
      items: [
        makeItem({ planNo: 'SP2611050003', shipmentOrderNo: '', team: '北美大件组', opsOwner: '陈晓', pickupWarehouse: '常州市佳士精密工业有限公司仓库', sku: '153US0000024', lingxingSku: '153US0000024', name: '焊枪配件套装', fnsku: '—', supplierSku: 'SUP-153-24', planShipQty: 30, planQty: 30, platform: '沃尔玛', store: 'WEM_Walmart_US', country: 'US', planRemark: '已确认待物流生成发货单', destWarehouse: '' })
      ],
      logs: [
        { type: '新增', content: '来源计划 SP2611050003（常州市佳士精密工业有限公司仓库 · 30件）自动创建待备货确认', operator: '系统自动', time: '2026-11-17 10:40' }
      ]
    }),
    makeOrder({
      id: 103,
      no: 'TH2611160003',
      status: '提货中',
      target: DEFAULT_TARGET,
      carrier: '宏达物流专车 · 粤B·8H2K9',
      expectedDate: '2026-11-17',
      creator: 'Admin',
      createdAt: '2026-11-16 14:20',
      remark: '一车跨坪山石井本地仓 + 摩仕达仓库多点提货',
      items: [
        makeItem({ planNo: 'SP2611060001', shipmentOrderNo: 'DN20260808001', team: '刘绎天', opsOwner: '毛粤风', pickupWarehouse: '坪山石井本地仓', sku: 'DD123456', lingxingSku: 'DD123456', name: '测试-DD123456', fnsku: '—', supplierSku: 'SUP-DD-01', planShipQty: 26, planQty: 16, platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', planRemark: '旺季海外仓补货', destWarehouse: '跨跃猫美西一件代发仓 纽约仓' }),
        makeItem({ planNo: 'SP2611060001', shipmentOrderNo: 'DN20260808001', team: '刘绎天', opsOwner: '毛粤风', pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', sku: 'DD123456', lingxingSku: 'DD123456', name: '测试-DD123456', fnsku: '—', supplierSku: 'SUP-DD-01', planShipQty: 26, planQty: 10, platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', planRemark: '旺季海外仓补货', destWarehouse: '跨跃猫美西一件代发仓 纽约仓' })
      ],
      logs: [
        { type: '新增', content: '由发货计划 SP2611060001 两个提货仓合并创建待备货确认', operator: '系统自动', time: '2026-11-16 14:15' },
        { type: '编辑', content: '提交提货单，进入「提货中」，已指派粤B·8H2K9前往 2 个提货仓揽货', operator: 'Admin', time: '2026-11-16 14:20' }
      ]
    }),
    makeOrder({
      id: 104,
      no: 'TH2611150004',
      status: '部分入库',
      target: DEFAULT_TARGET,
      carrier: '自有厢式货车 · 粤B·3D7L2',
      expectedDate: '2026-11-16',
      creator: '张敏',
      createdAt: '2026-11-15 11:00',
      remark: '多提货仓分批入库：坪山先到 12/14 件，常州仓 10 件在途待入',
      items: [
        makeItem({ planNo: 'SP2611050002', shipmentOrderNo: 'DN20260808004', team: '北美大件组', opsOwner: '毛粤风', pickupWarehouse: '坪山石井本地仓', sku: '153US0000031', lingxingSku: '153US0000031', name: '不锈钢焊丝', fnsku: '—', supplierSku: 'SUP-153-31', planShipQty: 24, planQty: 14, receivedQty: 12, platform: '沃尔玛', store: 'WEM_Walmart_US', country: 'US', planRemark: '发货单已发出，部分入库中', destWarehouse: '跨跃猫美西一件代发仓 纽约仓' }),
        makeItem({ planNo: 'SP2611050002', shipmentOrderNo: 'DN20260808004', team: '北美大件组', opsOwner: '毛粤风', pickupWarehouse: '常州市佳士精密工业有限公司仓库', sku: '153US0000031', lingxingSku: '153US0000031', name: '不锈钢焊丝', fnsku: '—', supplierSku: 'SUP-153-31', planShipQty: 24, planQty: 10, receivedQty: 0, platform: '沃尔玛', store: 'WEM_Walmart_US', country: 'US', planRemark: '发货单已发出，部分入库中', destWarehouse: '跨跃猫美西一件代发仓 纽约仓' })
      ],
      batches: [
        { no: 'TH2611150004-01', date: '2026-11-16 16:40', receiver: '跨跃猫陈仓管', qty: 12, anomalyReason: '货不对板 / 错货退回待下批补发', remark: '第一批到仓签收（2件错货已退回供应商）', details: [{ planNo: 'SP2611050002', pickupWarehouse: '坪山石井本地仓', sku: '153US0000031', qty: 12 }] }
      ],
      logs: [
        { type: '编辑', content: '提交进入「提货中」', operator: '张敏', time: '2026-11-15 11:05' },
        { type: '编辑', content: '批次 TH2611150004-01 入库跨跃猫物流仓 12 件，单据进入「部分入库」', operator: '跨跃猫陈仓管', time: '2026-11-16 16:40' }
      ]
    }),
    makeOrder({
      id: 105,
      no: 'TH2611120005',
      status: '已完成',
      target: DEFAULT_TARGET,
      carrier: '顺丰零担专车',
      expectedDate: '2026-11-13',
      completedAt: '2026-11-13 17:10',
      creator: '李晨',
      createdAt: '2026-11-12 09:20',
      remark: '德国补货前置提货已完成入库',
      items: [
        makeItem({ planNo: 'SP2611040001', shipmentOrderNo: 'DN20260808002', team: '欧洲运营组', pickupWarehouse: '常州市佳士精密工业有限公司仓库', sku: 'FF123456', lingxingSku: 'FF123456', name: '测试-FF123456', fnsku: 'X003FF1234', supplierSku: 'SUP-FF-03', planShipQty: 60, planQty: 60, receivedQty: 60, platform: '亚马逊', store: 'ARCCAPTAIN_DE', country: 'DE', destWarehouse: 'DE-法兰克福海外仓' })
      ],
      batches: [
        { no: 'TH2611120005-01', date: '2026-11-13 17:10', receiver: '跨跃猫周主管', qty: 60, remark: '全额签收入库', details: [{ planNo: 'SP2611040001', pickupWarehouse: '常州市佳士精密工业有限公司仓库', sku: 'FF123456', qty: 60 }] }
      ],
      logs: [
        { type: '编辑', content: '提交进入「提货中」', operator: '李晨', time: '2026-11-12 09:25' },
        { type: '编辑', content: '全部签收入库跨跃猫物流仓 60 件，单据完成', operator: '跨跃猫周主管', time: '2026-11-13 17:10' }
      ]
    }),
    makeOrder({
      id: 106,
      no: 'TH2611100006',
      status: '已作废',
      target: DEFAULT_TARGET,
      carrier: '—',
      expectedDate: '2026-11-11',
      creator: 'Admin',
      createdAt: '2026-11-10 15:40',
      remark: '上游计划取消作废',
      items: [
        makeItem({ planNo: 'SP2611040002', shipmentOrderNo: '', team: 'Jasic团队', pickupWarehouse: '坪山石井本地仓', sku: 'EE123456', lingxingSku: 'EE123456', name: '测试-EE123456', fnsku: '—', supplierSku: 'SUP-EE-04', planShipQty: 24, planQty: 24, platform: 'Ozon', store: 'Ozon_Direct', country: 'RU', destWarehouse: 'UK-曼彻斯特海外仓' })
      ],
      logs: [
        { type: '新增', content: '创建提货单待备货确认', operator: 'Admin', time: '2026-11-10 15:40' },
        { type: '编辑', content: '对应发货计划已取消，作废提货单', operator: 'Admin', time: '2026-11-10 16:00' }
      ]
    })
  ];

  let orders = [];
  let seq = 10;
  let totalAllocsByPlan = new Map();
  let pickupAnomalies = [];
  const state = { status: '全部', page: 1, pageSize: 10, expanded: new Set([101, 103]), selected: new Set(), queryExpanded: false, editingId: null, editingItems: [] };
  const statusClass = s => s === '待备货确认' ? 'draft' : s === '提货中' ? 'pending' : s === '部分入库' ? 'partial' : s === '已完成' ? 'done' : 'voided';

  const getAnomalies = () => pickupAnomalies;
  function updateAnomalyBadge() {
    const badge = $('#anomalyCountBadge');
    if (!badge) return;
    const pendingCount = pickupAnomalies.filter(a => a.status !== '已核对').length;
    badge.textContent = String(pendingCount);
    badge.hidden = pendingCount <= 0;
  }

  function ensurePoCatalog(bridge) {
    const existing = Array.isArray(bridge.purchaseOrderCatalog) && bridge.purchaseOrderCatalog.length
      ? JSON.parse(JSON.stringify(bridge.purchaseOrderCatalog))
      : [];
    const byNo = new Map(existing.map(po => [po.midNo, po]));
    DEFAULT_PO_CATALOG.forEach(seedPo => {
      if (!byNo.has(seedPo.midNo)) existing.push(JSON.parse(JSON.stringify(seedPo)));
    });
    return existing;
  }

  // 仅供应商仓提货签收才触发采购单 FIFO 自动入库；坪山石井本地仓为我方自有仓（已入过库），不触发采购单自动入库
  const WAREHOUSE_SUPPLIER_MAP = {
    '常州市佳士精密工业有限公司仓库': 'JASIC 供应商',
    '深圳市摩仕达焊接设备有限公司仓库': '摩仕达供应链'
  };

  function runFifoPurchaseAutoInbound({ order, batchNo, date, receiver, picks, anomalyType, anomalyNote, bridge }) {
    const catalog = ensurePoCatalog(bridge);
    bridge.purchaseAutoInbound = Array.isArray(bridge.purchaseAutoInbound) ? bridge.purchaseAutoInbound : [];
    const activeStatuses = new Set(['待收货', '部分收货']);
    const timeStr = `${date} ${NOW.slice(11)}`;
    const summaryAllocs = [];
    let totalDeducted = 0;
    let totalCrossQty = 0;
    let totalUnmatchedQty = 0;

    picks.forEach(({ item, qty }) => {
      const expectedSupplier = WAREHOUSE_SUPPLIER_MAP[item.pickupWarehouse] || '';
      if (!expectedSupplier) return;
      let remain = Number(qty || 0);
      const allCandidates = [];
      catalog.forEach(po => {
        if (!activeStatuses.has(po.status)) return;
        (po.items || []).forEach(line => {
          if (line.sku === item.sku && Number(line.transitQty || 0) > 0) {
            allCandidates.push({ po, line });
          }
        });
      });
      allCandidates.sort((a, b) => String(a.po.createdAt || '').localeCompare(String(b.po.createdAt || '')));
      // 同供应商约束：若提货仓有明确对应供应商且目录存在该供应商订单，优先并限定在同供应商内冲减，避免误冲其他供应商应付账款
      const sameSupCandidates = expectedSupplier ? allCandidates.filter(c => c.po.supplier === expectedSupplier) : [];
      const candidates = sameSupCandidates.length ? sameSupCandidates : (expectedSupplier ? [] : allCandidates);

      const allocs = [];
      const deductFrom = (pool, crossTeam) => {
        pool.forEach(({ po, line }) => {
          if (remain <= 0) return;
          const avail = Number(line.transitQty || 0);
          if (avail <= 0) return;
          const take = Math.min(remain, avail);
          line.transitQty = avail - take;
          line.receiveQty = Number(line.receiveQty || 0) + take;
          line.arrivedQty = Math.max(Number(line.arrivedQty || 0), line.receiveQty);
          remain -= take;
          totalDeducted += take;
          if (crossTeam) totalCrossQty += take;
          const allReceived = (po.items || []).every(l => Number(l.transitQty || 0) <= 0);
          po.status = allReceived ? '已完成' : '部分收货';
          allocs.push({ poNo: po.midNo, poTeam: line.team || '未指定', createdAt: po.createdAt, qty: take, crossTeam });
          summaryAllocs.push({ sku: item.sku, poNo: po.midNo, poTeam: line.team || '未指定', qty: take, crossTeam });
        });
      };

      // 第一优先级：同团队 + 同 SKU 按最早创建时间 FIFO 依次入完
      deductFrom(candidates.filter(c => c.line.team === item.team), false);
      const sameTeamQty = allocs.reduce((n, a) => n + a.qty, 0);

      // 第二优先级（理解A）：同团队找不到或不足时，首笔按「最早创建 + 同时间比团队在途总数最多」，后续按「在途数量从大到小」依次入完
      if (remain > 0) {
        const otherPool = candidates.filter(c => c.line.team !== item.team);
        if (otherPool.length) {
          const teamTransitTotals = new Map();
          otherPool.forEach(({ line }) => {
            const t = line.team || '';
            teamTransitTotals.set(t, (teamTransitTotals.get(t) || 0) + Number(line.transitQty || 0));
          });
          otherPool.sort((a, b) => {
            const cmpTime = String(a.po.createdAt || '').localeCompare(String(b.po.createdAt || ''));
            if (cmpTime !== 0) return cmpTime;
            const cmpTeam = (teamTransitTotals.get(b.line.team || '') || 0) - (teamTransitTotals.get(a.line.team || '') || 0);
            if (cmpTeam !== 0) return cmpTeam;
            return Number(b.line.transitQty || 0) - Number(a.line.transitQty || 0);
          });
          const firstPick = otherPool[0];
          deductFrom([firstPick], true);
          if (remain > 0 && otherPool.length > 1) {
            const restPool = otherPool.slice(1).sort((a, b) => {
              const cmpQty = Number(b.line.transitQty || 0) - Number(a.line.transitQty || 0);
              if (cmpQty !== 0) return cmpQty;
              return String(a.po.createdAt || '').localeCompare(String(b.po.createdAt || ''));
            });
            deductFrom(restPool, true);
          }
        }
      }

      const crossTeamQty = allocs.filter(a => a.crossTeam).reduce((n, a) => n + a.qty, 0);
      const unmatchedQty = remain;
      totalUnmatchedQty += unmatchedQty;

      if (allocs.length) {
        bridge.purchaseAutoInbound.push({
          id: `PA-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          appliedToPo: false,
          pickupNo: order.no,
          batchNo,
          time: timeStr,
          receiver,
          sku: item.sku,
          targetTeam: item.team || '未指定',
          isNoPlan: Boolean(item.isNoPlan || !item.planNo),
          allocations: allocs
        });
      }

      if (crossTeamQty > 0) {
        const noSameTeam = sameTeamQty === 0;
        pickupAnomalies.unshift({
          id: `ANM-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          time: timeStr,
          pickupNo: order.no,
          batchNo,
          sku: item.sku,
          targetTeam: item.team || '未指定',
          category: 'auto_po_cross',
          typeLabel: noSameTeam ? '跨团队入库（无本团队单）' : '跨团队入库（本团队在途不足）',
          reason: noSameTeam
            ? `采购系统未找到「${item.team}」SKU ${item.sku} 的在途采购单，已按全平台最早在途采购单跨团队入库 ${crossTeamQty} 件`
            : `「${item.team}」在途仅够冲减 ${sameTeamQty} 件，剩余 ${crossTeamQty} 件已按全平台最早在途采购单跨团队借单入库`,
          qty: crossTeamQty,
          isNoPlan: Boolean(item.isNoPlan || !item.planNo),
          allocations: allocs,
          status: '待核对',
          handler: receiver
        });
      }

      if (unmatchedQty > 0) {
        pickupAnomalies.unshift({
          id: `ANM-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          time: timeStr,
          pickupNo: order.no,
          batchNo,
          sku: item.sku,
          targetTeam: item.team || '未指定',
          category: 'auto_po_lack',
          typeLabel: '全平台在途采购不足',
          reason: `SKU ${item.sku} 本次入库 ${qty} 件，全平台在途采购单冲减后仍盈余/未匹配 ${unmatchedQty} 件，请采购核对是否漏建采购单`,
          qty: unmatchedQty,
          isNoPlan: Boolean(item.isNoPlan || !item.planNo),
          allocations: allocs,
          status: '待核对',
          handler: receiver
        });
      }

      const itemShortage = Math.max(0, Number(item.planQty || 0) - Number(item.receivedQty || 0));
      if (anomalyType && anomalyType !== '正常到货') {
        pickupAnomalies.unshift({
          id: `ANM-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          time: timeStr,
          pickupNo: order.no,
          batchNo,
          sku: item.sku,
          targetTeam: item.team || '未指定',
          category: 'receive_diff',
          typeLabel: `签收异常｜${anomalyType}`,
          reason: `${anomalyNote ? `${anomalyNote}；` : ''}仓库签收标注「${anomalyType}」，本行累计入库 ${item.receivedQty}/${item.planQty}${itemShortage > 0 ? `（差 ${itemShortage} 件待补发或完结）` : ''}`,
          qty: itemShortage || qty,
          isNoPlan: Boolean(item.isNoPlan || !item.planNo),
          allocations: allocs,
          status: '待核对',
          handler: receiver
        });
      }
    });

    bridge.purchaseOrderCatalog = catalog;
    bridge.pickupAnomalies = JSON.parse(JSON.stringify(pickupAnomalies));
    return { totalDeducted, totalCrossQty, totalUnmatchedQty, summaryAllocs };
  }

  const orderWarehouses = o => [...new Set((o.items || []).map(i => i.pickupWarehouse).filter(Boolean))];
  const orderPlans = o => [...new Set((o.items || []).map(i => i.planNo).filter(Boolean))];
  const orderTeams = o => [...new Set((o.items || []).map(i => i.team).filter(Boolean))];
  const orderShipNos = o => [...new Set((o.items || []).map(i => i.shipmentOrderNo).filter(Boolean))];
  const orderFbaNos = o => [...new Set((o.items || []).flatMap(i => String(i.fbaShipmentNo || '').split(/[、,，]+/).map(s => s.trim()).filter(Boolean)))];
  const nextNo = () => {
    const d = new Date();
    const yy = String(d.getFullYear()).slice(-2);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `TH${yy}${mm}${dd}${String(++seq).padStart(4, '0')}`;
  };

  function saveOrdersToBridge(handledKeysOverride) {
    const bridge = readBridge();
    const handled = new Set(Array.isArray(handledKeysOverride) ? handledKeysOverride : (bridge.pickupHandledKeys || []));
    orders.filter(o => o.status !== '已作废').forEach(o => (o.items || []).forEach(it => {
      if (it.planNo && it.pickupWarehouse && it.sku) handled.add(itemKey(it.planNo, it.pickupWarehouse, it.sku));
    }));
    bridge.pickupStateVer = PICKUP_STATE_VER;
    bridge.pickupOrdersState = JSON.parse(JSON.stringify(orders));
    bridge.pickupHandledKeys = [...handled];
    bridge.pickupOrderSeq = seq;
    const pickupOrderLinks = {};
    orders.filter(o => o.status !== '已作废').forEach(o => {
      (o.items || []).forEach(it => {
        if (!it.planNo) return;
        if (!pickupOrderLinks[it.planNo]) pickupOrderLinks[it.planNo] = [];
        if (!pickupOrderLinks[it.planNo].includes(o.no)) pickupOrderLinks[it.planNo].push(o.no);
      });
    });
    Object.keys(pickupOrderLinks).forEach(k => {
      pickupOrderLinks[k] = pickupOrderLinks[k].join('、');
    });
    bridge.pickupOrderLinks = pickupOrderLinks;
    bridge.pickupAnomalies = JSON.parse(JSON.stringify(pickupAnomalies));
    if (!Array.isArray(bridge.purchaseOrderCatalog) || !bridge.purchaseOrderCatalog.length) {
      bridge.purchaseOrderCatalog = ensurePoCatalog(bridge);
    }
    writeBridge(bridge);
    updateAnomalyBadge();
  }

  function syncWithV2Bridge() {
    const bridge = readBridge();
    if (bridge.pickupStateVer === PICKUP_STATE_VER && Array.isArray(bridge.pickupOrdersState) && bridge.pickupOrdersState.length) {
      orders = JSON.parse(JSON.stringify(bridge.pickupOrdersState));
      seq = Math.max(seq, Number(bridge.pickupOrderSeq || 10));
      pickupAnomalies = Array.isArray(bridge.pickupAnomalies) ? JSON.parse(JSON.stringify(bridge.pickupAnomalies)) : [];
    } else if (!orders.length) {
      orders = JSON.parse(JSON.stringify(SEED_ORDERS));
      pickupAnomalies = JSON.parse(JSON.stringify(SEED_ANOMALIES));
      seq = 10;
    }

    const handled = new Set();
    orders.filter(o => o.status !== '已作废').forEach(o => (o.items || []).forEach(it => {
      it.pickupWarehouse = normalizeWh(it.pickupWarehouse);
      it.isNoPlan = Boolean(it.isNoPlan || !it.planNo);
      if (!(Number(it.boxQty) > 0)) it.boxQty = getSkuBoxQty(it.sku);
      if (it.actualQty === undefined) it.actualQty = Number(it.planQty || 0);
      if (!(Number(it.cartons) > 0)) it.cartons = calcDefaultCartons(getEffectiveQty(it), it.boxQty);
      it.key = itemKey(it.planNo, it.pickupWarehouse, it.sku);
      if (it.planNo && it.pickupWarehouse && it.sku) handled.add(it.key);
    }));

    const demands = Array.isArray(bridge.v2PickupDemands) ? bridge.v2PickupDemands : [];
    const shipLinks = bridge.shippingOrderLinks || {};
    const shipDestMap = bridge.shippingOrderDestMap || {};
    const demandByPlan = new Map(demands.map(d => [d.planNo, d]));
    totalAllocsByPlan = new Map(demands.map(d => [d.planNo, Array.isArray(d.allocs) ? d.allocs.length : 1]));

    let changed = false;
    orders.forEach(o => {
      (o.items || []).forEach(it => {
        if (it.isNoPlan || !it.planNo) return;
        const d = demandByPlan.get(it.planNo);
        const latestDn = shipLinks[it.planNo] || d?.shippingOrderNo || '';
        if (latestDn && it.shipmentOrderNo !== latestDn) { it.shipmentOrderNo = latestDn; changed = true; }
        // 目的仓由关联发货单带过来（未生成发货单则为 '—'）
        const nextDest = it.shipmentOrderNo ? (shipDestMap[it.shipmentOrderNo] || (it.destWarehouse && it.destWarehouse !== '—' ? it.destWarehouse : '—')) : '—';
        if (it.destWarehouse !== nextDest) { it.destWarehouse = nextDest; changed = true; }
        if (d) {
          ['team', 'opsOwner', 'lingxingSku', 'platform', 'store', 'fnsku', 'country'].forEach(k => {
            if (d[k] && it[k] !== d[k]) { it[k] = d[k]; changed = true; }
          });
          if (d.planRemark !== undefined && it.planRemark !== d.planRemark) { it.planRemark = d.planRemark; changed = true; }
          if (d.supplierCode && it.supplierSku !== d.supplierCode) { it.supplierSku = d.supplierCode; changed = true; }
          if (d.planShipQty && it.planShipQty !== Number(d.planShipQty)) { it.planShipQty = Number(d.planShipQty); changed = true; }
        }
      });
    });

    const activeStatuses = new Set(['pending_shipping_order', 'pending_ship']);
    demands.filter(d => !d.statusKey || activeStatuses.has(d.statusKey)).forEach(d => {
      const allocs = Array.isArray(d.allocs) && d.allocs.length ? d.allocs : [];
      allocs.forEach(a => {
        const wh = normalizeWh(a.warehouse), qty = Number(a.qty || 0);
        if (!wh || !PICKUP_WAREHOUSES.includes(wh) || qty <= 0) return;
        const k = itemKey(d.planNo, wh, d.sku);
        if (handled.has(k)) return;

        const draftsWithWh = orders.filter(o => o.status === '待备货确认' && (o.items || []).some(i => i.pickupWarehouse === wh));
        const pureDraft = draftsWithWh.find(o => orderWarehouses(o).length === 1);
        const targetDraft = pureDraft || draftsWithWh[0];

        const dn = shipLinks[d.planNo] || d.shippingOrderNo || '';
        const newItem = makeItem({
          planNo: d.planNo,
          shipmentOrderNo: dn,
          team: d.team || '亚马逊团队',
          opsOwner: d.opsOwner || '—',
          pickupWarehouse: wh,
          sku: d.sku,
          lingxingSku: d.lingxingSku || d.sku,
          name: d.productName || d.sku,
          fnsku: d.fnsku || '—',
          supplierSku: d.supplierCode || '—',
          planShipQty: d.planShipQty || qty,
          planQty: qty,
          platform: d.platform || '亚马逊',
          store: d.store || '—',
          country: d.country || 'US',
          planRemark: d.planRemark || '',
          destWarehouse: dn ? (shipDestMap[dn] || '—') : ''
        });

        if (targetDraft) {
          targetDraft.items.push(newItem);
          targetDraft.logs.unshift({
            type: '同步',
            content: `同提货仓计划 ${d.planNo}（${wh} · ${qty}件）自动并入当前待备货确认`,
            operator: '系统自动',
            time: NOW
          });
        } else {
          orders.unshift(makeOrder({
            id: Date.now() + Math.floor(Math.random() * 1000),
            no: nextNo(),
            status: '待备货确认',
            target: DEFAULT_TARGET,
            carrier: '待分配车队',
            creator: '系统自动',
            createdAt: NOW,
            remark: `由发货计划自动生成（${wh}）`,
            items: [newItem],
            logs: [{
              type: '新增',
              content: `来源计划 ${d.planNo}（${wh} · ${qty}件）自动创建提货单待备货确认，目标入库仓：${DEFAULT_TARGET}`,
              operator: '系统自动',
              time: NOW
            }]
          }));
        }
        handled.add(k);
        changed = true;
      });
    });

    if (changed || bridge.pickupStateVer !== PICKUP_STATE_VER) {
      saveOrdersToBridge([...handled]);
    }
  }

  function toast(msg) {
    const n = $('#toast');
    n.textContent = msg;
    n.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => n.classList.remove('show'), 2400);
  }
  function copyText(text, label) {
    try { navigator.clipboard?.writeText(String(text)); } catch {}
    toast(`已复制${label}：${text}`);
  }
  function modal(html, klass = 'modal-mask') {
    const mask = document.createElement('div');
    mask.className = klass + ' ui-dialog-mask';
    mask.innerHTML = html;
    document.body.append(mask);
    $$('[data-close]', mask).forEach(b => b.onclick = () => mask.remove());
    return mask;
  }

  const multiState = { sourceWarehouse: new Set(), team: new Set(), creator: new Set() };
  const multiInstances = [];
  function initMultiSelect(id, options, selectedSet, placeholder) {
    const root = $(id);
    if (!root) return;
    const trigger = $('[data-trigger]', root);
    const menu = $('[data-menu]', root);
    const sync = () => {
      const vals = [...selectedSet];
      trigger.textContent = vals.length ? (vals.length === 1 ? vals[0] : `已选 ${vals.length} 项`) : placeholder;
      trigger.classList.toggle('has-value', vals.length > 0);
      trigger.title = vals.join('、');
    };
    const renderMenu = () => {
      menu.innerHTML = options.map(opt => `<label class="multi-opt"><input type="checkbox" value="${esc(opt)}" ${selectedSet.has(opt) ? 'checked' : ''}><span>${esc(opt)}</span></label>`).join('');
      $$('input', menu).forEach(cb => cb.onchange = e => {
        if (e.target.checked) selectedSet.add(cb.value);
        else selectedSet.delete(cb.value);
        sync();
      });
    };
    trigger.onclick = e => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains('show');
      $$('.multi .dropdown.show').forEach(m => { m.classList.remove('show', 'open'); m.previousElementSibling?.classList.remove('open'); });
      if (willOpen) {
        renderMenu();
        menu.classList.add('show', 'open');
        trigger.classList.add('open');
      }
    };
    menu.onclick = e => e.stopPropagation();
    sync();
    multiInstances.push({ sync });
  }
  document.addEventListener('click', () => {
    $$('.multi .dropdown.show').forEach(m => { m.classList.remove('show', 'open'); m.previousElementSibling?.classList.remove('open'); });
  });

  function filtered() {
    const type = $('#codeType').value, keys = split($('#codeText').value);
    const skuType = $('#skuType').value, rawSku = $('#skuText').value.trim().toLowerCase(), skuKeys = split(rawSku);
    const nameKey = ($('#nameQuery') ? $('#nameQuery').value : '').trim().toLowerCase();
    const providerPickup = $('#providerPickupQuery') ? $('#providerPickupQuery').value : '';
    const sourceType = $('#sourceTypeQuery') ? $('#sourceTypeQuery').value : '';
    const remarkKey = ($('#remarkQuery') ? $('#remarkQuery').value : '').trim().toLowerCase();
    const timeType = $('#timeType').value, start = $('#startDate').value, end = $('#endDate').value;
    return orders
      .filter(o => state.status === '全部' || o.status === state.status)
      .filter(o => !keys.length || keys.some(k => {
        const list = type === 'no' ? [o.no] : type === 'planNo' ? orderPlans(o) : type === 'fbaNo' ? orderFbaNos(o) : orderShipNos(o);
        return list.some(v => String(v || '').toLowerCase() === k);
      }))
      .filter(o => {
        if (!rawSku) return true;
        if (skuType === 'lingxingSku') return o.items.some(i => skuKeys.includes(String(i.lingxingSku || '').toLowerCase()));
        if (skuType === 'fnsku') return o.items.some(i => skuKeys.includes(String(i.fnsku || '').toLowerCase()));
        if (skuType === 'supplierSku') return o.items.some(i => skuKeys.includes(String(i.supplierSku || '').toLowerCase()));
        if (skuType === 'identificationCode') return o.items.some(i => skuKeys.includes(String(getItemIdentificationCode(i)).toLowerCase()));
        return o.items.some(i => skuKeys.includes(String(i.sku || '').toLowerCase()));
      })
      .filter(o => !nameKey || o.items.some(i => String(i.name || '').toLowerCase().includes(nameKey)))
      .filter(o => !multiState.sourceWarehouse.size || o.items.some(i => multiState.sourceWarehouse.has(i.pickupWarehouse)))
      .filter(o => !multiState.team.size || o.items.some(i => multiState.team.has(i.team)))
      .filter(o => !multiState.creator.size || multiState.creator.has(o.creator))
      .filter(o => !providerPickup || (providerPickup === '是' ? Boolean(o.providerPickup) : !o.providerPickup))
      .filter(o => !remarkKey || String(o.remark || '').toLowerCase().includes(remarkKey))
      .filter(o => {
        if (!sourceType) return true;
        if (sourceType === 'plan') return o.items.some(i => !i.isNoPlan && i.planNo);
        if (sourceType === 'noPlan') return o.items.some(i => i.isNoPlan || !i.planNo);
        if (sourceType === 'pureNoPlan') return o.items.length > 0 && o.items.every(i => i.isNoPlan || !i.planNo);
        return true;
      })
      .filter(o => {
        if (!start && !end) return true;
        const val = String(o[timeType] || '');
        if (!val || val === '—') return false;
        const day = val.slice(0, 10);
        return (!start || day >= start) && (!end || day <= end);
      });
  }

  function renderTabs() {
    const box = $('#statusTabs');
    box.innerHTML = STATUSES.map(s => `<button class="status-tab ${state.status === s ? 'active' : ''}" data-status="${s}">${s}<em>${s === '全部' ? orders.length : orders.filter(o => o.status === s).length}</em></button>`).join('');
    $$('[data-status]', box).forEach(b => b.onclick = () => { state.status = b.dataset.status; state.page = 1; render(); });
  }

  function buildPlanDetailRows(doc) {
    const groupsMap = new Map();
    (doc.items || []).forEach(it => {
      const key = it.planNo || it.key;
      if (!groupsMap.has(key)) groupsMap.set(key, []);
      groupsMap.get(key).push(it);
    });
    const out = [];
    groupsMap.forEach((itemsInPlan) => {
      const span = itemsInPlan.length;
      const planTotalAllocs = Math.max(span, Number(totalAllocsByPlan.get(itemsInPlan[0].planNo) || span));
      itemsInPlan.forEach((item, idx) => {
        out.push({ key: item.key, first: idx === 0, span, planTotalAllocs, item });
      });
    });
    return out;
  }

  function detailRowTemplate(doc, parentColCount) {
    const childCols = colConfig.visibleChild();
    const detailRows = buildPlanDetailRows(doc);
    // 统计本提货单内相同 SKU 的总提货数量（跨不同发货计划/提货仓）
    const skuTotals = new Map();
    (doc.items || []).forEach(it => {
      skuTotals.set(it.sku, (skuTotals.get(it.sku) || 0) + getEffectiveQty(it));
    });
    // 二级仅前 3 列固定（发货计划号、SKU、领星 SKU）
    let leftOffset = 0;
    const stickyStyleByKey = {};
    let lastStickyKey = '';
    childCols.forEach(c => {
      if (c.sticky) {
        stickyStyleByKey[c.key] = leftOffset;
        leftOffset += c.width;
        lastStickyKey = c.key;
      }
    });

    const thHtml = childCols.map(c => {
      const cls = [c.tableClass || '', c.num ? 'num' : '', c.sticky ? 'is-sticky-col' : '', c.key === lastStickyKey ? 'is-sticky-last' : ''].filter(Boolean).join(' ');
      const st = c.sticky ? `style="left:${stickyStyleByKey[c.key]}px;width:${c.width}px"` : `style="width:${c.width}px"`;
      const helpHtml = c.tooltip ? `<span class="col-help-icon" tabindex="0" data-tooltip="${esc(c.tooltip)}" aria-label="${esc(c.label)}说明">?</span>` : '';
      return `<th class="${cls}" ${st}>${esc(c.label)}${helpHtml}</th>`;
    }).join('');

    const bodyHtml = detailRows.length ? detailRows.map(d => {
      const it = d.item;
      const effQty = getEffectiveQty(it);
      const diff = Math.max(0, effQty - Number(it.receivedQty || 0));
      const cells = childCols.map(c => {
        if (c.merged && !d.first) return '';
        const spanAttr = c.merged ? ` rowspan="${d.span}"` : '';
        const cls = [c.tableClass || '', c.num ? 'num' : '', c.sticky ? 'is-sticky-col' : '', c.key === lastStickyKey ? 'is-sticky-last' : ''].filter(Boolean).join(' ');
        const st = c.sticky ? `style="left:${stickyStyleByKey[c.key]}px"` : '';
        let content = '';
        switch (c.key) {
          case 'planNo': {
            if (it.isNoPlan || !it.planNo) {
              content = '<span class="no-plan-tag" title="清库/凑重无计划追加提货">无计划补提</span>';
              break;
            }
            const badge = d.span > 1
              ? `<span class="multi-wh-tag">${d.span} 仓合提</span>`
              : d.planTotalAllocs > 1
                ? `<span class="split-wh-tag" title="该发货计划共分配 ${d.planTotalAllocs} 个提货仓，本单承担其中 1 仓">本单 1/${d.planTotalAllocs} 仓</span>`
                : '';
            content = `<a class="pickup-doc-link" href="../shipment-plan-v2/index.html?planNo=${encodeURIComponent(it.planNo)}" title="点击跳转查看发货计划 ${esc(it.planNo)}"><b>${esc(it.planNo)}</b></a><button class="copy-icon-btn" type="button" data-copy="${esc(it.planNo)}" data-copy-label="发货计划号" title="复制发货计划号">${COPY_ICON}</button>${badge}`;
            break;
          }
          case 'sku':
            content = `${esc(it.sku)}<button class="copy-icon-btn" type="button" data-copy="${esc(it.sku)}" data-copy-label="SKU" title="复制 SKU">${COPY_ICON}</button>`;
            break;
          case 'lingxingSku':
            content = `${esc(it.lingxingSku || '—')}${it.lingxingSku ? `<button class="copy-icon-btn" type="button" data-copy="${esc(it.lingxingSku)}" data-copy-label="领星 SKU" title="复制领星 SKU">${COPY_ICON}</button>` : ''}`;
            break;
          case 'productName':
            content = `<div class="detail-product" title="${esc(it.name)}"><img class="detail-product__img" src="${esc(it.imageUrl || PLACEHOLDER_IMG)}" alt=""><span class="detail-product__name">${esc(it.name)}</span></div>`;
            break;
          case 'team':
            content = `<span class="team-tag">${esc(it.team || '待补全')}</span>`;
            break;
          case 'fbaShipmentNo':
            content = esc(it.isNoPlan || !it.planNo ? '—' : (it.fbaShipmentNo || '—'));
            break;
          case 'productUnit': {
            const unitVal = getItemUnit(it);
            const canEditUnit = doc.status === '待备货确认' || doc.status === '提货中';
            const editBtn = canEditUnit
              ? `<button class="batch-remark__edit" type="button" data-edit-unit="${doc.id}::${esc(it.sku)}" title="编辑产品单位" aria-label="编辑 ${esc(it.sku)} 产品单位">${PENCIL_ICON}</button>`
              : '';
            content = `<div class="carton-cell" style="justify-content:center"><span>${esc(unitVal)}</span>${editBtn}</div>`;
            break;
          }
          case 'identificationCode':
            content = esc(getItemIdentificationCode(it));
            break;
          case 'supplierName':
            content = esc(getWarehouseSupplierName(it.pickupWarehouse));
            break;
          case 'shipmentOrderNo': {
            const dns = String(it.shipmentOrderNo || '').split(/[、,，]+/).map(s => s.trim()).filter(Boolean);
            content = dns.length
              ? `<div class="pickup-dn-links">${dns.map(dn => `<a class="dn-tag pickup-doc-link" href="../shipment-orders/index.html?orderNo=${encodeURIComponent(dn)}" title="点击跳转查看发货单 ${esc(dn)}">${esc(dn)}</a>`).join('')}</div>`
              : '<span class="dn-tag is-empty">待生成</span>';
            break;
          }
          case 'planShipQty':
            content = Number(it.planShipQty || 0).toLocaleString();
            break;
          case 'pickupWarehouse':
            content = `<span class="wh-pill" title="${esc(it.pickupWarehouse)}">${esc(it.pickupWarehouse)}</span>`;
            break;
          case 'planQty':
            content = it.isNoPlan || !it.planNo ? '—' : `<span class="qty-plan">${Number(it.planQty || 0).toLocaleString()}</span>`;
            break;
          case 'actualQty':
            content = `<span class="qty-actual">${getEffectiveQty(it).toLocaleString()}</span>`;
            break;
          case 'skuTotalQty':
            content = Number(skuTotals.get(it.sku) || effQty || 0).toLocaleString();
            break;
          case 'boxQty':
            content = Number(getSkuBoxQty(it.sku));
            break;
          case 'cartons': {
            const cartonsVal = getOrderSkuCarton(doc, it.sku);
            const canEditCarton = doc.status === '待备货确认' || doc.status === '提货中';
            const editBtn = canEditCarton
              ? `<button class="batch-remark__edit" type="button" data-edit-sku-cartons="${doc.id}::${esc(it.sku)}" title="按 SKU 修改箱数" aria-label="修改 ${esc(it.sku)} 箱数">${PENCIL_ICON}</button>`
              : '';
            content = `<div class="carton-cell"><span>${cartonsVal}</span>${editBtn}</div>`;
            break;
          }
          case 'receivedQty':
            content = `<span class="${it.receivedQty > 0 ? 'qty-positive' : ''}">${Number(it.receivedQty || 0).toLocaleString()}</span>`;
            break;
          case 'diffQty':
            content = `<span class="${diff > 0 && doc.status !== '已完成' ? 'qty-diff' : ''}">${diff.toLocaleString()}</span>`;
            break;
          case 'planRemark':
            content = `<span title="${esc(it.planRemark || '—')}">${esc(it.planRemark || '—')}</span>`;
            break;
          case 'destWarehouse':
            content = esc(it.shipmentOrderNo ? (it.destWarehouse || '—') : '—');
            break;
          default:
            content = esc(it[c.key] || '—');
        }
        return `<td class="${cls}" ${st}${spanAttr}>${content}</td>`;
      }).join('');
      return `<tr>${cells}</tr>`;
    }).join('') : `<tr><td colspan="${childCols.length}" style="text-align:center;color:#909399;height:52px">暂无发货计划明细</td></tr>`;

    const totalPlanQty = sum(doc.items, 'planQty');
    const totalActualQty = (doc.items || []).reduce((n, i) => n + getEffectiveQty(i), 0);
    const totalCartons = calcOrderTotalCartons(doc);
    const totalRecvQty = sum(doc.items, 'receivedQty');
    const totalDiffQty = Math.max(0, totalActualQty - totalRecvQty);
    const planCount = orderPlans(doc).length;
    const noPlanCount = doc.items.filter(i => i.isNoPlan || !i.planNo).length;
    const tfootHtml = childCols.map((c, idx) => {
      const cls = [c.tableClass || '', c.num ? 'num' : '', c.sticky ? 'is-sticky-col' : '', c.key === lastStickyKey ? 'is-sticky-last' : ''].filter(Boolean).join(' ');
      const st = c.sticky ? `style="left:${stickyStyleByKey[c.key]}px"` : '';
      let val = '';
      if (idx === 0) val = `合计（${planCount} 计划${noPlanCount ? ` + ${noPlanCount} 无计划` : ''} / ${doc.items.length} 分仓）`;
      else if (c.key === 'planQty') val = totalPlanQty.toLocaleString();
      else if (c.key === 'actualQty') val = totalActualQty.toLocaleString();
      else if (c.key === 'cartons') val = totalCartons;
      else if (c.key === 'receivedQty') val = totalRecvQty.toLocaleString();
      else if (c.key === 'diffQty') val = totalDiffQty.toLocaleString();
      return `<td class="${cls}" ${st}>${val}</td>`;
    }).join('');

    return `<tr class="detail-row"><td colspan="${parentColCount}"><div class="detail-wrap"><table class="pickup-detail-table"><thead><tr>${thHtml}</tr></thead><tbody>${bodyHtml}</tbody><tfoot><tr>${tfootHtml}</tr></tfoot></table></div></td></tr>`;
  }

  // 操作列：保留编辑、入库签收、继续入库、灰色日志（手动完结已移至顶部操作栏）
  function actions(o) {
    if (o.status === '待备货确认') {
      return '<button class="link" data-action="edit">编辑</button><button class="link log-link" data-action="log">日志</button>';
    }
    if (o.status === '提货中') {
      return '<button class="link" data-action="edit">编辑</button><button class="link" data-action="receive">入库签收</button><button class="link log-link" data-action="log">日志</button>';
    }
    if (o.status === '部分入库') {
      return '<button class="link" data-action="receive">继续入库</button><button class="link log-link" data-action="log">日志</button>';
    }
    if (o.status === '已作废') {
      return '<button class="link" data-action="edit">编辑</button><button class="link log-link" data-action="log">日志</button>';
    }
    return '<button class="link log-link" data-action="log">日志</button>';
  }

  function updateBatchBtns() {
    const selectedOrders = [...state.selected].map(id => orders.find(o => o.id === id)).filter(Boolean);
    const editBtn = $('#batchEditBtn');
    const submitBtn = $('#batchSubmitBtn');
    const receiveBtn = $('#batchReceiveBtn');
    const completeBtn = $('#batchCompleteBtn');
    const voidBtn = $('#batchVoidBtn');
    const showEdit = state.status === '全部' || state.status === '待备货确认' || state.status === '提货中';
    const showSubmit = state.status === '全部' || state.status === '待备货确认';
    const showReceive = state.status === '全部' || state.status === '提货中' || state.status === '部分入库';
    const showComplete = state.status === '全部' || state.status === '部分入库';
    const showVoid = state.status === '全部' || state.status === '待备货确认' || state.status === '提货中';

    if (editBtn) {
      editBtn.hidden = !showEdit;
      const canEdit = selectedOrders.some(o => o.status === '待备货确认' || o.status === '提货中');
      editBtn.disabled = !canEdit;
      editBtn.title = canEdit ? '批量编辑所选「待备货确认 / 提货中」提货单' : '请勾选至少 1 张「待备货确认 / 提货中」提货单';
    }

    if (submitBtn) {
      submitBtn.hidden = !showSubmit;
      const canSubmit = selectedOrders.some(o => o.status === '待备货确认' && (o.items || []).length > 0);
      submitBtn.disabled = !canSubmit;
      submitBtn.title = canSubmit ? '将所选待备货确认提货单提交至「提货中」' : '请勾选至少 1 张「待备货确认」提货单';
    }
    if (receiveBtn) {
      receiveBtn.hidden = !showReceive;
      const canReceive = selectedOrders.some(o => (o.status === '提货中' || o.status === '部分入库') && (o.items || []).some(i => Number(i.receivedQty || 0) < getEffectiveQty(i)));
      receiveBtn.disabled = !canReceive;
      receiveBtn.title = canReceive ? '批量签收所选「提货中 / 部分入库」提货单' : '请勾选至少 1 张可签收的「提货中 / 部分入库」提货单';
    }
    if (completeBtn) {
      completeBtn.hidden = !showComplete;
      const canComplete = selectedOrders.some(o => o.status === '部分入库');
      completeBtn.disabled = !canComplete;
      completeBtn.title = canComplete ? '手动完结所选「部分入库」提货单' : '请勾选至少 1 张「部分入库」提货单';
    }
    if (voidBtn) {
      voidBtn.hidden = !showVoid;
      const canVoid = selectedOrders.some(o => o.status === '待备货确认' || (o.status === '提货中' && sum(o.items, 'receivedQty') === 0));
      voidBtn.disabled = !canVoid;
      voidBtn.title = canVoid ? '作废所选未入库提货单' : '请勾选「待备货确认」或未入库的「提货中」提货单';
    }
  }

  function render() {
    renderTabs();
    updateAnomalyBadge();
    const pCols = colConfig.visibleParent();
    const parentColCount = pCols.length + 3;

    $('#tableColgroup').innerHTML = `<col class="check-col"><col class="expand-col">${pCols.map(c => `<col class="${c.tableClass || ''}">`).join('')}<col class="action-col">`;
    $('#tableHead').innerHTML = `<tr><th><input id="selectAll" type="checkbox" aria-label="全选"></th><th><button class="document-expand expand-all" id="expandAllBtn" type="button" aria-label="展开/折叠全部"></button></th>${pCols.map(c => `<th class="${c.num ? 'num-col' : ''}">${esc(c.label)}</th>`).join('')}<th>操作</th></tr>`;

    const rows = filtered(), pages = Math.max(1, Math.ceil(rows.length / state.pageSize));
    state.page = Math.min(state.page, pages);
    const shown = rows.slice((state.page - 1) * state.pageSize, state.page * state.pageSize);

    const isManualCompleted = o => o.status === '已完成' && (Boolean(o.manualCompleted) || (o.logs || []).some(l => String(l.content || '').includes('手动完结')));
    $('#tableBody').innerHTML = shown.map(o => {
      const planTotal = sum(o.items, 'planQty'), actualTotal = (o.items || []).reduce((n, i) => n + getEffectiveQty(i), 0), recvTotal = sum(o.items, 'receivedQty');
      const cartonsTotal = calcOrderTotalCartons(o);
      const cells = pCols.map(c => {
        if (c.key === 'number') {
          const manualBadge = isManualCompleted(o) ? '<span class="manual-complete-tag">手动完结</span>' : '';
          return `<td><div class="doc-line"><button class="link doc-no" type="button" data-action="${o.status === '待备货确认' ? 'edit' : 'detail'}">${esc(o.no)}</button><button class="copy-icon-btn" type="button" data-copy="${esc(o.no)}" data-copy-label="提货单号" title="复制提货单号">${COPY_ICON}</button><span class="pp-status pp-status--${statusClass(o.status)}">${o.status}</span>${manualBadge}</div></td>`;
        }
        if (c.key === 'target') return `<td>${esc(o.target || DEFAULT_TARGET)}</td>`;
        if (c.key === 'planQtyTotal') return `<td class="num-col">${planTotal.toLocaleString()}</td>`;
        if (c.key === 'actualQtyTotal') return `<td class="num-col">${actualTotal.toLocaleString()}</td>`;
        if (c.key === 'receivedQtyTotal') return `<td class="num-col">${recvTotal.toLocaleString()}</td>`;
        if (c.key === 'cartonsTotal') return `<td class="num-col">${cartonsTotal}</td>`;
        if (c.key === 'expectedDate') return `<td>${esc(o.expectedDate || '—')}</td>`;
        if (c.key === 'providerPickup') return `<td><span class="pp-status ${o.providerPickup === true ? 'pp-status--done' : 'pp-status--draft'}">${o.providerPickup === true ? '是' : o.providerPickup === false ? '否' : '待选择'}</span></td>`;
        if (c.key === 'pickupFee') return `<td class="num-col">${o.pickupFee != null && Number(o.pickupFee) > 0 ? `¥${Number(o.pickupFee).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '¥0.00'}</td>`;
        if (c.key === 'remark') {
          return `<td><div class="batch-remark"><span class="batch-remark__text" title="${esc(o.remark || '暂无备注')}">${esc(o.remark || '—')}</span><button class="batch-remark__edit" type="button" data-remark-id="${o.id}" title="编辑备注" aria-label="编辑备注">${PENCIL_ICON}</button></div></td>`;
        }
        if (c.key === 'creator') return `<td>${esc(o.creator || '—')}</td>`;
        if (c.key === 'createdAt') return `<td>${esc(o.createdAt || '—')}</td>`;
        return '<td>—</td>';
      }).join('');

      return `<tr class="parent-row ${state.expanded.has(o.id) ? 'is-expanded' : ''}" data-id="${o.id}">
        <td><input class="row-check" type="checkbox" ${state.selected.has(o.id) ? 'checked' : ''}></td>
        <td><button class="document-expand ${state.expanded.has(o.id) ? 'is-expanded' : ''}" data-action="expand" aria-label="展开明细"></button></td>
        ${cells}
        <td><div class="action-links">${actions(o)}</div></td>
      </tr>${state.expanded.has(o.id) ? detailRowTemplate(o, parentColCount) : ''}`;
    }).join('');

    const allPlanTotal = rows.reduce((n, o) => n + sum(o.items, 'planQty'), 0);
    const allRecvTotal = rows.reduce((n, o) => n + sum(o.items, 'receivedQty'), 0);
    const allCartonsTotal = rows.reduce((n, o) => n + calcOrderTotalCartons(o), 0);
    $('#bottomSummary').innerHTML = `<b>${rows.length}</b> 张提货单 · 计划提货总量 <b>${allPlanTotal}</b> · 已入库总量 <b>${allRecvTotal}</b> · 总箱数 <b>${allCartonsTotal}</b>`;

    $('#empty').hidden = rows.length > 0;
    $('#totalCount').textContent = rows.length;
    $('#pageButtons').innerHTML = `<button class="page-btn active">${state.page}</button>`;

    const expandAll = $('#expandAllBtn');
    if (expandAll) {
      const allExpanded = shown.length > 0 && shown.every(o => state.expanded.has(o.id));
      expandAll.disabled = !shown.length;
      expandAll.classList.toggle('is-expanded', allExpanded);
      expandAll.onclick = () => {
        if (!shown.length) return;
        shown.forEach(o => allExpanded ? state.expanded.delete(o.id) : state.expanded.add(o.id));
        render();
      };
    }
    const selectAll = $('#selectAll');
    if (selectAll) {
      const checkedCount = shown.filter(o => state.selected.has(o.id)).length;
      selectAll.checked = shown.length > 0 && checkedCount === shown.length;
      selectAll.indeterminate = checkedCount > 0 && checkedCount < shown.length;
      selectAll.onchange = e => {
        shown.forEach(o => e.target.checked ? state.selected.add(o.id) : state.selected.delete(o.id));
        render();
      };
    }
    updateBatchBtns();
    bindTableEvents();
  }

  function openRemarkPopover(orderId, anchorBtn) {
    $$('.remark-popover').forEach(el => el.remove());
    const o = orders.find(x => x.id === orderId);
    if (!o) return;
    const pop = document.createElement('div');
    pop.className = 'remark-popover';
    pop.innerHTML = `<textarea maxlength="500" placeholder="请输入备注">${esc(o.remark || '')}</textarea><div class="remark-popover__actions"><button class="btn" type="button" data-pop-cancel>取消</button><button class="btn primary" type="button" data-pop-save>确定</button></div>`;
    document.body.append(pop);
    const rect = anchorBtn.getBoundingClientRect();
    pop.style.left = `${Math.max(12, Math.min(window.innerWidth - 332, rect.left))}px`;
    pop.style.top = `${Math.min(window.innerHeight - 150, rect.bottom + 6)}px`;
    $('[data-pop-cancel]', pop).onclick = () => pop.remove();
    $('[data-pop-save]', pop).onclick = () => {
      const oldRemark = o.remark || '';
      const nextRemark = $('textarea', pop).value.trim();
      o.remark = nextRemark;
      if (oldRemark !== nextRemark) {
        o.logs.unshift({
          type: '编辑',
          content: `备注：${oldRemark || '空'} → ${nextRemark || '空'}`,
          operator: 'Admin',
          time: NOW
        });
      }
      saveOrdersToBridge();
      pop.remove();
      render();
      toast('备注已更新');
    };
  }

  function openCartonPopover(orderId, sku, anchorBtn) {
    $$('.remark-popover').forEach(el => el.remove());
    const o = orders.find(x => x.id === orderId);
    if (!o || !(o.status === '待备货确认' || o.status === '提货中') || !sku) return;
    const curCartons = getOrderSkuCarton(o, sku);
    const skuTotalQty = getOrderSkuQtyMap(o).get(sku) || 0;
    const pop = document.createElement('div');
    pop.className = 'remark-popover';
    pop.style.width = '250px';
    pop.innerHTML = `<div style="font-size:12px;color:#606266;margin-bottom:6px">修改 SKU 箱数（${esc(sku)} · 总提货 ${skuTotalQty} 件 · 箱规 ${getSkuBoxQty(sku)}）</div><input class="control" id="cartonPopInput" type="number" min="1" step="1" value="${curCartons}" style="width:100%"><div class="remark-popover__actions"><button class="btn" type="button" data-pop-cancel>取消</button><button class="btn primary" type="button" data-pop-save>确定</button></div>`;
    document.body.append(pop);
    const rect = anchorBtn.getBoundingClientRect();
    pop.style.left = `${Math.max(12, Math.min(window.innerWidth - 262, rect.left - 100))}px`;
    pop.style.top = `${Math.min(window.innerHeight - 135, rect.bottom + 6)}px`;
    const close = () => pop.remove();
    $('[data-pop-cancel]', pop).onclick = close;
    $('[data-pop-save]', pop).onclick = () => {
      const val = Number($('#cartonPopInput', pop).value);
      if (!Number.isInteger(val) || val < 1) return toast('箱数必须为大于等于 1 的整数');
      const oldVal = curCartons;
      if (!o.skuCartons) o.skuCartons = {};
      o.skuCartons[sku] = val;
      o.logs.unshift({
        type: '编辑',
        content: `修改 SKU ${sku} 箱数：${oldVal} → ${val}（不联动修改计划提货数量）`,
        operator: 'Admin',
        time: NOW
      });
      saveOrdersToBridge();
      close();
      render();
      toast(`已更新 ${sku} 箱数为 ${val} 箱`);
    };
    $('#cartonPopInput', pop).focus();
  }

  function openUnitPopover(orderId, sku, anchorBtn) {
    $$('.remark-popover').forEach(el => el.remove());
    const o = orders.find(x => x.id === orderId);
    if (!o || !(o.status === '待备货确认' || o.status === '提货中') || !sku) return;
    const targetItem = (o.items || []).find(i => i.sku === sku);
    const curUnit = getItemUnit(targetItem);
    const pop = document.createElement('div');
    pop.className = 'remark-popover';
    pop.style.width = '240px';
    pop.innerHTML = `<div style="font-size:12px;color:#606266;margin-bottom:6px">修改产品单位（${esc(sku)}）</div><input class="control" id="unitPopInput" maxlength="16" value="${esc(curUnit)}" placeholder="如：台、个、套、件" style="width:100%"><div class="remark-popover__actions"><button class="btn" type="button" data-pop-cancel>取消</button><button class="btn primary" type="button" data-pop-save>确定</button></div>`;
    document.body.append(pop);
    const rect = anchorBtn.getBoundingClientRect();
    pop.style.left = `${Math.max(12, Math.min(window.innerWidth - 252, rect.left - 80))}px`;
    pop.style.top = `${Math.min(window.innerHeight - 135, rect.bottom + 6)}px`;
    const close = () => pop.remove();
    $('[data-pop-cancel]', pop).onclick = close;
    $('[data-pop-save]', pop).onclick = () => {
      const val = $('#unitPopInput', pop).value.trim();
      if (!val) return toast('请输入产品单位');
      (o.items || []).forEach(i => { if (i.sku === sku) i.unit = val; });
      o.logs.unshift({
        type: '编辑',
        content: `修改 SKU ${sku} 产品单位：${curUnit} → ${val}`,
        operator: 'Admin',
        time: NOW
      });
      saveOrdersToBridge();
      close();
      render();
      toast(`已更新 ${sku} 产品单位为「${val}」`);
    };
    $('#unitPopInput', pop).focus();
  }

  function bindTableEvents() {
    $$('#tableBody > tr.parent-row[data-id]').forEach(tr => {
      const o = orders.find(x => x.id === Number(tr.dataset.id));
      const c = $('.row-check', tr);
      if (c) c.onchange = e => { e.target.checked ? state.selected.add(o.id) : state.selected.delete(o.id); render(); };
      $$('[data-action]', tr).forEach(b => b.onclick = () => handle(b.dataset.action, o));
    });
    $$('[data-copy]', $('#tableBody')).forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); copyText(btn.dataset.copy, btn.dataset.copyLabel || ''); };
    });
    $$('[data-remark-id]', $('#tableBody')).forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); openRemarkPopover(Number(btn.dataset.remarkId), btn); };
    });
    $$('[data-edit-sku-cartons]', $('#tableBody')).forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const raw = String(btn.dataset.editSkuCartons || '');
        const sep = raw.indexOf('::');
        if (sep === -1) return;
        const oid = Number(raw.slice(0, sep));
        const sku = raw.slice(sep + 2);
        openCartonPopover(oid, sku, btn);
      };
    });
    $$('[data-edit-unit]', $('#tableBody')).forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const raw = String(btn.dataset.editUnit || '');
        const sep = raw.indexOf('::');
        if (sep === -1) return;
        const oid = Number(raw.slice(0, sep));
        const sku = raw.slice(sep + 2);
        openUnitPopover(oid, sku, btn);
      };
    });
  }

  function openColumnConfigDrawer() {
    let tab = 'parent';
    let search = '';
    const draft = { parent: [...colConfig.applied.parent], child: [...colConfig.applied.child] };
    let draggedKey = '';

    const mask = document.createElement('div');
    mask.className = 'col-drawer-mask';
    mask.innerHTML = `<section class="col-drawer"><header class="purchase-column-header"><div class="purchase-column-title">列配置</div><button class="purchase-column-close" type="button" data-close>×</button><div class="purchase-column-tabs"><button type="button" data-tab="parent" class="active">一级列表</button><button type="button" data-tab="child">二级列表</button></div></header><div class="purchase-column-content"><div class="purchase-column-options"><input class="purchase-column-search" id="colSearch" placeholder="搜索字段"><div class="purchase-column-checks" id="colChecks"></div></div><div class="purchase-column-selected"><div class="purchase-column-selected-title">已选 <span id="colSelCount"></span></div><p>拖动可调整非固定列顺序</p><div class="purchase-column-selected-list" id="colSelList"></div></div></div><footer class="purchase-column-footer"><button class="btn" type="button" id="colRestore">恢复默认</button><div><button class="btn" type="button" data-close>取消</button><button class="btn primary" type="button" id="colApply">保存并应用</button></div></footer></section>`;
    document.body.append(mask);

    const renderDrawer = () => {
      const defs = tab === 'parent' ? PARENT_DEFS : CHILD_DEFS;
      const list = draft[tab];
      const filteredDefs = defs.filter(d => d.label.toLowerCase().includes(search.toLowerCase()));
      $('#colChecks', mask).innerHTML = filteredDefs.length ? filteredDefs.map(d => `<label class="${d.locked ? 'locked' : ''}"><input type="checkbox" data-col-key="${d.key}" ${list.includes(d.key) ? 'checked' : ''} ${d.locked ? 'disabled' : ''}><span>${esc(d.label)}</span></label>`).join('') : '<div class="purchase-column-none">没有匹配的字段</div>';
      const selected = list.map(k => defs.find(d => d.key === k)).filter(Boolean);
      $('#colSelCount', mask).textContent = `(${selected.length})`;
      $('#colSelList', mask).innerHTML = selected.map((d, i) => `<div class="purchase-column-selected-item ${d.sticky && d.locked ? 'locked' : ''}" draggable="${!(d.sticky && d.locked)}" data-drag-key="${d.key}"><span class="purchase-column-grip">${d.sticky && d.locked ? '·' : '⋮⋮'}</span><span class="purchase-column-order">${i + 1}</span><span>${esc(d.label)}</span></div>`).join('');

      $$('[data-col-key]', mask).forEach(cb => cb.onchange = e => {
        const k = cb.dataset.colKey;
        if (e.target.checked && !draft[tab].includes(k)) draft[tab].push(k);
        if (!e.target.checked) draft[tab] = draft[tab].filter(x => x !== k);
        renderDrawer();
      });
      $$('[data-drag-key]', mask).forEach(el => {
        el.ondragstart = () => { draggedKey = el.dataset.dragKey; };
        el.ondragover = e => e.preventDefault();
        el.ondrop = e => {
          e.preventDefault();
          const targetKey = el.dataset.dragKey;
          const targetDef = defs.find(d => d.key === targetKey);
          if (!draggedKey || draggedKey === targetKey || (targetDef?.sticky && targetDef?.locked)) return;
          const arr = draft[tab].filter(x => x !== draggedKey);
          arr.splice(arr.indexOf(targetKey), 0, draggedKey);
          draft[tab] = arr;
          draggedKey = '';
          renderDrawer();
        };
      });
    };

    renderDrawer();
    $$('[data-close]', mask).forEach(b => b.onclick = () => mask.remove());
    $$('[data-tab]', mask).forEach(b => b.onclick = () => {
      $$('[data-tab]', mask).forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      tab = b.dataset.tab;
      search = '';
      $('#colSearch', mask).value = '';
      renderDrawer();
    });
    $('#colSearch', mask).oninput = e => { search = e.target.value.trim(); renderDrawer(); };
    $('#colRestore', mask).onclick = () => {
      draft.parent = [...colConfig.defaults.parent];
      draft.child = [...colConfig.defaults.child];
      renderDrawer();
    };
    $('#colApply', mask).onclick = () => {
      colConfig.applied.parent = colConfig.normalize('parent', draft.parent);
      colConfig.applied.child = colConfig.normalize('child', draft.child);
      colConfig.save();
      mask.remove();
      render();
      toast('列配置已应用');
    };
  }

  function itemsTable(items, opts = {}) {
    const lockStructure = Boolean(opts.lockStructure);
    if (!items.length) {
      return '<div class="empty" style="padding:40px 0;color:#909399;text-align:center">暂未添加提货明细，请点击「新建提货」添加明细（无需关联发货计划，适用于清库 / 凑重 / 呆滞尾货等场景）</div>';
    }
    const skuQtyMap = new Map();
    items.forEach(i => skuQtyMap.set(i.sku, (skuQtyMap.get(i.sku) || 0) + getEffectiveQty(i)));
    const hasEditableNoPlan = !lockStructure && items.some(i => Boolean(i.isNoPlan || !i.planNo));
    return `<table class="pickup-editor-table"><thead><tr><th style="width:112px">SKU</th><th style="width:136px">品名</th><th style="width:108px">发货计划号</th><th style="width:110px">关联发货单</th><th style="width:120px"><span style="color:#f56c6c">*</span> 团队${hasEditableNoPlan ? '<button class="batch-fill-trigger" type="button" data-batch-col="team">批量</button>' : ''}</th><th style="width:154px"><span style="color:#f56c6c">*</span> 提货仓<button class="batch-fill-trigger" type="button" data-batch-col="pickupWarehouse">批量</button></th><th style="width:72px">计划提货量</th><th style="width:102px"><span style="color:#f56c6c">*</span> 实际提货量<button class="batch-fill-trigger" type="button" data-batch-col="actualQty">批量</button></th><th style="width:64px">箱规数量</th><th style="width:72px">箱数(按SKU)</th><th style="width:46px">操作</th></tr></thead><tbody>${
      items.map((i, idx) => {
        const noPlan = Boolean(i.isNoPlan || !i.planNo);
        const lockTeam = lockStructure || !noPlan;
        const planVal = noPlan ? '—' : Number(i.planQty || 0);
        const actualVal = getEffectiveQty(i) > 0 ? getEffectiveQty(i) : '';
        const boxQtyVal = getSkuBoxQty(i.sku);
        const customSkuCartons = state.editingSkuCartons && Number(state.editingSkuCartons[i.sku]);
        const cartonsVal = customSkuCartons > 0 ? customSkuCartons : calcDefaultCartons(skuQtyMap.get(i.sku) || actualVal || 0, boxQtyVal);
        return `<tr data-idx="${idx}">
        <td>${esc(i.sku)}</td>
        <td class="product"><div class="detail-product"><img class="detail-product__img" src="${esc(i.imageUrl || PLACEHOLDER_IMG)}" alt=""><span class="detail-product__name">${esc(i.name)}</span></div></td>
        <td>${noPlan ? '<span class="no-plan-tag">无计划补提</span>' : `<b>${esc(i.planNo)}</b>`}</td>
        <td>${i.shipmentOrderNo ? `<span class="dn-tag">${esc(i.shipmentOrderNo)}</span>` : '—'}</td>
        <td><select class="control editor-team ${!i.team ? 'is-missing' : ''}" data-idx="${idx}" ${lockTeam ? 'disabled title="关联发货计划的明细由计划带出，不支持修改团队"' : ''}><option value="" ${!i.team ? 'selected' : ''}>请选择团队</option>${TEAMS.map(t => `<option value="${t}" ${i.team === t ? 'selected' : ''}>${t}</option>`).join('')}</select></td>
        <td><select class="control editor-wh ${!i.pickupWarehouse ? 'is-missing' : ''}" data-idx="${idx}"><option value="" ${!i.pickupWarehouse ? 'selected' : ''}>请选择提货仓</option>${PICKUP_WAREHOUSES.map(w => `<option value="${w}" ${i.pickupWarehouse === w ? 'selected' : ''}>${w}</option>`).join('')}</select></td>
        <td style="text-align:right;color:#606266">${planVal}</td>
        <td><div class="qty-cell"><input class="control editor-qty ${!actualVal ? 'is-missing' : ''}" type="number" min="1" value="${actualVal}" placeholder="必填"></div></td>
        <td style="text-align:right;color:#606266">${boxQtyVal}</td>
        <td><div class="qty-cell"><input class="control editor-cartons" data-sku-cartons="${esc(i.sku)}" type="number" min="1" step="1" value="${cartonsVal}"></div></td>
        <td><button class="link remove" type="button" ${lockStructure ? 'disabled title="提货中状态下不可移除明细"' : ''}>移除</button></td>
      </tr>`;
      }).join('')
    }</tbody></table>`;
  }

  function openBatchColPopover(anchor, colKey, mask, onDone) {
    $$('.remark-popover').forEach(el => el.remove());
    if (!state.editingItems.length) return;
    const inputHtml = colKey === 'team'
      ? `<select class="control" id="batchPopVal"><option value="">请选择团队</option>${TEAMS.map(t => `<option value="${t}">${t}</option>`).join('')}</select>`
      : colKey === 'pickupWarehouse'
        ? `<select class="control" id="batchPopVal"><option value="">请选择提货仓</option>${PICKUP_WAREHOUSES.map(w => `<option value="${w}">${w}</option>`).join('')}</select>`
        : `<input class="control" id="batchPopVal" type="number" min="1" placeholder="请输入实际提货量">`;

    const pop = document.createElement('div');
    pop.className = 'remark-popover batch-fill-popover';
    pop.innerHTML = `${inputHtml}<div class="remark-popover__actions"><button class="btn" type="button" data-pop-cancel>取消</button><button class="btn primary" type="button" data-pop-save>确认</button></div>`;
    document.body.append(pop);
    const rect = anchor.getBoundingClientRect();
    pop.style.top = `${Math.max(12, rect.top - pop.offsetHeight - 6)}px`;
    pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pop.offsetWidth - 12, rect.left - pop.offsetWidth / 2 + rect.width / 2))}px`;

    const close = () => { pop.remove(); document.removeEventListener('mousedown', onDocDown, true); };
    const onDocDown = ev => { if (!pop.contains(ev.target) && ev.target !== anchor && !anchor.contains(ev.target)) close(); };
    setTimeout(() => document.addEventListener('mousedown', onDocDown, true), 0);
    $('[data-pop-cancel]', pop).onclick = close;
    $('[data-pop-save]', pop).onclick = () => {
      const raw = $('#batchPopVal', pop).value;
      if (colKey === 'team') {
        if (!raw) return toast('请选择团队');
        state.editingItems.forEach(i => {
          if (i.isNoPlan || !i.planNo) i.team = raw;
        });
        toast(`已为无计划明细批量设置团队为「${raw}」`);
      } else if (colKey === 'pickupWarehouse') {
        if (!raw) return toast('请选择提货仓');
        state.editingItems.forEach(i => {
          i.pickupWarehouse = raw;
          i.key = itemKey(i.planNo, raw, i.sku);
        });
        toast(`已批量设置提货仓为「${raw}」`);
      } else {
        const qty = Math.round(Number(raw) || 0);
        if (!(qty > 0)) return toast('请输入大于 0 的整数');
        state.editingItems.forEach(i => { i.actualQty = qty; });
        toast(`已批量设置实际提货量为 ${qty} 件`);
      }
      close();
      if (typeof onDone === 'function') onDone();
      else refreshEditorSummary(mask);
    };
    $('#batchPopVal', pop).focus();
  }

  function refreshEditorSummary(mask) {
    const items = state.editingItems;
    const updateFooter = () => {
      const plan = sum(items, 'planQty');
      const actual = items.reduce((n, i) => n + getEffectiveQty(i), 0);
      const whs = [...new Set(items.map(i => i.pickupWarehouse).filter(Boolean))];
      const cartons = calcOrderTotalCartons({ items, skuCartons: state.editingSkuCartons });
      const el = $('.footer-summary', mask);
      if (el) el.innerHTML = `共 <b>${items.length}</b> 条明细 · 涉及提货仓 <b>${whs.length}</b> 个 · 计划提货 <b>${plan}</b> 件 · 实际提货 <b>${actual}</b> 件 · 总箱数 <b>${cartons}</b> 箱`;
    };
    updateFooter();
    const wrap = $('.pickup-items-wrap', mask);
    if (wrap) {
      wrap.innerHTML = itemsTable(items, { lockStructure: Boolean(state.editingLockStructure) });
      $$('.batch-fill-trigger', wrap).forEach(btn => btn.onclick = e => {
        e.stopPropagation();
        openBatchColPopover(btn, btn.dataset.batchCol, mask);
      });
      $$('.editor-qty', wrap).forEach((inp, n) => inp.oninput = e => {
        const raw = e.target.value.trim();
        const v = raw === '' ? 0 : Math.max(0, Math.round(Number(raw) || 0));
        items[n].actualQty = v;
        inp.classList.toggle('is-missing', !(v > 0));
        updateFooter();
      });
      $$('.editor-cartons', wrap).forEach(inp => inp.oninput = e => {
        const sku = inp.dataset.skuCartons;
        const raw = e.target.value.trim();
        const v = raw === '' ? 0 : Math.max(0, Math.round(Number(raw) || 0));
        if (!state.editingSkuCartons) state.editingSkuCartons = {};
        state.editingSkuCartons[sku] = v;
        $$('.editor-cartons', wrap).forEach(other => {
          if (other !== inp && other.dataset.skuCartons === sku) other.value = raw;
          if (other.dataset.skuCartons === sku) other.classList.toggle('is-missing', !(v >= 1));
        });
        updateFooter();
      });
      $$('.editor-team', wrap).forEach(sel => sel.onchange = e => {
        const val = e.target.value;
        items[Number(sel.dataset.idx)].team = val;
        sel.classList.toggle('is-missing', !val);
      });
      $$('.editor-wh', wrap).forEach(sel => sel.onchange = e => {
        const idx = Number(sel.dataset.idx);
        items[idx].pickupWarehouse = e.target.value;
        items[idx].key = itemKey(items[idx].planNo, items[idx].pickupWarehouse, items[idx].sku);
        sel.classList.toggle('is-missing', !e.target.value);
        updateFooter();
      });
      $$('.remove', wrap).forEach((b, n) => b.onclick = () => {
        const target = items[n];
        if (!target) return;
        confirmAction({
          title: '确认移除明细',
          message: `确定要移除「${target.sku}${target.name ? ` · ${target.name}` : ''}」吗？`,
          subMessage: target.planNo ? `该明细关联发货计划 ${target.planNo}，移除后本次提货单将不再包含此项。` : '',
          type: 'warning',
          confirmText: '确认移除',
          confirmType: 'danger',
          onConfirm: () => {
            items.splice(n, 1);
            refreshEditorSummary(mask);
            toast('已移除该明细');
          }
        });
      });
    }
  }

  function collectPlanCandidates() {
    const bridge = readBridge();
    const shipLinks = bridge.shippingOrderLinks || {};
    const shipDestMap = bridge.shippingOrderDestMap || {};
    const demands = Array.isArray(bridge.v2PickupDemands) && bridge.v2PickupDemands.length ? bridge.v2PickupDemands : [];
    const list = [];
    demands.forEach(d => {
      const allocs = Array.isArray(d.allocs) && d.allocs.length ? d.allocs : [];
      allocs.forEach(a => {
        const wh = normalizeWh(a.warehouse);
        if (!wh || !PICKUP_WAREHOUSES.includes(wh) || Number(a.qty || 0) <= 0) return;
        const dn = shipLinks[d.planNo] || d.shippingOrderNo || '';
        list.push({
          key: itemKey(d.planNo, wh, d.sku),
          planNo: d.planNo,
          shipmentOrderNo: dn,
          team: d.team || '亚马逊团队',
          opsOwner: d.opsOwner || '—',
          statusLabel: d.statusLabel || '待创建货件',
          pickupWarehouse: wh,
          sku: d.sku,
          lingxingSku: d.lingxingSku || d.sku,
          name: d.productName || d.sku,
          fnsku: d.fnsku || '—',
          supplierSku: d.supplierCode || '—',
          planShipQty: Number(d.planShipQty || a.qty),
          planQty: Number(a.qty),
          platform: d.platform || '亚马逊',
          store: d.store || '—',
          country: d.country || 'US',
          planRemark: d.planRemark || '',
          destWarehouse: dn ? (shipDestMap[dn] || '—') : ''
        });
      });
    });
    return list;
  }

  function openPlanPicker(parentMask) {
    const candidates = collectPlanCandidates();
    const chosen = new Set(state.editingItems.map(i => i.key));
    const mask = modal(`<section class="ui-dialog picker-dialog"><header class="ui-dialog__header"><div><h2>引入发货计划明细（支持多提货仓）</h2><p>按「发货计划 + 提货仓」勾选并加入当前提货单，实现多仓一车提货至「跨跃猫物流仓」</p></div><button class="ui-dialog__close" data-close>×</button></header><div class="ui-dialog__body">
<div class="picker-toolbar">
  <input class="control picker-search-input" id="pkSearch" placeholder="搜索计划号 / 发货单号 / SKU / 品名">
  <select class="control picker-team-select" id="pkWh"><option value="">全部提货仓</option>${PICKUP_WAREHOUSES.map(w => `<option>${w}</option>`).join('')}</select>
  <select class="control picker-team-select" id="pkTeam"><option value="">全部团队</option>${TEAMS.map(t => `<option>${t}</option>`).join('')}</select>
  <span class="picker-meta">目标入库仓：<b>${DEFAULT_TARGET}</b></span>
</div>
<div class="picker-table-wrap"><table class="picker-table"><thead><tr><th style="width:44px"><input type="checkbox" id="pkAll"></th><th>发货计划号</th><th>计划状态</th><th>关联发货单</th><th>团队</th><th>提货仓</th><th>SKU</th><th>产品名称</th><th>计划提货量</th></tr></thead><tbody id="pkBody"></tbody></table></div>
</div><footer class="ui-dialog__footer"><div class="footer-summary">已选 <b id="pkCount">0</b> 条明细</div><div class="footer-actions"><button class="btn" data-close>取消</button><button class="btn primary" id="pkConfirm">加入提货单</button></div></footer></section>`);

    const renderList = () => {
      const q = $('#pkSearch', mask).value.trim().toLowerCase();
      const wh = $('#pkWh', mask).value;
      const tm = $('#pkTeam', mask).value;
      const rows = candidates.filter(c =>
        (!wh || c.pickupWarehouse === wh) &&
        (!tm || c.team === tm) &&
        (!q || `${c.planNo} ${c.shipmentOrderNo} ${c.sku} ${c.name}`.toLowerCase().includes(q))
      );
      $('#pkBody', mask).innerHTML = rows.length ? rows.map(c => `<tr>
        <td><input type="checkbox" data-pk="${esc(c.key)}" ${chosen.has(c.key) ? 'checked' : ''}></td>
        <td><b>${esc(c.planNo)}</b></td>
        <td>${esc(c.statusLabel)}</td>
        <td>${c.shipmentOrderNo ? `<span class="dn-tag">${esc(c.shipmentOrderNo)}</span>` : '<span class="dn-tag is-empty">待生成</span>'}</td>
        <td><span class="team-tag">${esc(c.team)}</span></td>
        <td><span class="wh-pill">${esc(c.pickupWarehouse)}</span></td>
        <td>${esc(c.sku)}</td>
        <td class="product"><div class="detail-product"><img class="detail-product__img" src="${PLACEHOLDER_IMG}" alt=""><span class="detail-product__name">${esc(c.name)}</span></div></td>
        <td>${c.planQty}</td>
      </tr>`).join('') : '<tr><td colspan="9" style="text-align:center;color:#909399;padding:30px">暂无可引入的发货计划提货明细</td></tr>';
      $('#pkCount', mask).textContent = chosen.size;
      $$('[data-pk]', mask).forEach(cb => cb.onchange = e => {
        if (e.target.checked) chosen.add(cb.dataset.pk);
        else chosen.delete(cb.dataset.pk);
        $('#pkCount', mask).textContent = chosen.size;
      });
    };
    renderList();
    $('#pkSearch', mask).oninput = renderList;
    $('#pkWh', mask).onchange = renderList;
    $('#pkTeam', mask).onchange = renderList;
    $('#pkAll', mask).onchange = e => {
      $$('[data-pk]', mask).forEach(cb => {
        cb.checked = e.target.checked;
        if (e.target.checked) chosen.add(cb.dataset.pk);
        else chosen.delete(cb.dataset.pk);
      });
      $('#pkCount', mask).textContent = chosen.size;
    };
    $('#pkConfirm', mask).onclick = () => {
      if (!chosen.size) return toast('请至少勾选一条发货计划提货明细');
      let added = 0;
      chosen.forEach(k => {
        if (state.editingItems.some(i => i.key === k)) return;
        const c = candidates.find(x => x.key === k);
        if (c) {
          state.editingItems.push(makeItem(c));
          added++;
        }
      });
      mask.remove();
      refreshEditorSummary(parentMask);
      toast(added ? `已引入 ${added} 条跨仓提货明细` : '所选明细已在当前提货单中');
    };
  }

  function openNoPlanPicker(parentMask, onAdded) {
    const chosen = new Set();
    const mask = modal(`<section class="ui-dialog picker-dialog"><header class="ui-dialog__header"><div><h2>新建提货</h2><p>无需关联发货计划，适用于清库 / 凑重 / 呆滞尾货等场景</p></div><button class="ui-dialog__close" data-close>×</button></header><div class="ui-dialog__body">
<div class="pickup-hint">说明：新建提货无需关联发货计划，适用于清库、凑重、呆滞尾货等场景；加入提货单后，需填写必填项【团队】【提货仓】【计划提货量】。</div>
<div class="picker-toolbar">
  <input class="control picker-search-input" id="npSku" placeholder="SKU（支持多个，逗号/空格隔开）">
  <input class="control picker-search-input" id="npLxSku" placeholder="领星 SKU（支持多个，逗号/空格隔开）">
  <input class="control picker-search-input" id="npName" placeholder="品名（支持模糊搜索）">
  <button class="btn" id="npReset" type="button">重置</button>
  <span class="picker-meta" id="npMeta"></span>
</div>
<div class="picker-table-wrap"><table class="picker-table"><colgroup><col style="width:46px"><col style="width:180px"><col style="width:180px"><col></colgroup><thead><tr><th><input type="checkbox" id="npAll"></th><th>SKU</th><th>领星 SKU</th><th>产品名称</th></tr></thead><tbody id="npBody"></tbody></table></div>
</div><footer class="ui-dialog__footer"><div class="footer-summary">已选 <b id="npCount">0</b> 个 SKU（加入后请在明细中完善团队、提货仓与计划提货量）</div><div class="footer-actions"><button class="btn" data-close>取消</button><button class="btn primary" id="npConfirm">加入提货单</button></div></footer></section>`);

    const renderSkus = () => {
      const skuKeys = split($('#npSku', mask).value);
      const lxKeys = split($('#npLxSku', mask).value);
      const nameQ = $('#npName', mask).value.trim().toLowerCase();
      const rows = NO_PLAN_SKU_CATALOG
        .filter(c => !skuKeys.length || skuKeys.some(k => c.sku.toLowerCase().includes(k)))
        .filter(c => !lxKeys.length || lxKeys.some(k => c.lingxingSku.toLowerCase().includes(k)))
        .filter(c => !nameQ || c.name.toLowerCase().includes(nameQ));
      if ($('#npMeta', mask)) $('#npMeta', mask).textContent = `共 ${rows.length} 个 SKU`;
      $('#npBody', mask).innerHTML = rows.length ? rows.map(c => `<tr>
        <td><input type="checkbox" data-np="${esc(c.sku)}" ${chosen.has(c.sku) ? 'checked' : ''}></td>
        <td><b>${esc(c.sku)}</b></td>
        <td>${esc(c.lingxingSku)}</td>
        <td class="product"><div class="detail-product"><img class="detail-product__img" src="${PLACEHOLDER_IMG}" alt=""><span class="detail-product__name">${esc(c.name)}</span></div></td>
      </tr>`).join('') : '<tr><td colspan="4" style="text-align:center;color:#909399;padding:36px">未找到匹配 SKU</td></tr>';
      $('#npCount', mask).textContent = chosen.size;
      const allCbs = $$('[data-np]', mask);
      $('#npAll', mask).checked = allCbs.length > 0 && allCbs.every(cb => cb.checked);
      allCbs.forEach(cb => cb.onchange = e => {
        if (e.target.checked) chosen.add(cb.dataset.np);
        else chosen.delete(cb.dataset.np);
        $('#npCount', mask).textContent = chosen.size;
        $('#npAll', mask).checked = allCbs.length > 0 && allCbs.every(x => x.checked);
      });
    };
    renderSkus();
    $('#npSku', mask).oninput = renderSkus;
    $('#npLxSku', mask).oninput = renderSkus;
    $('#npName', mask).oninput = renderSkus;
    $('#npReset', mask).onclick = () => {
      $('#npSku', mask).value = '';
      $('#npLxSku', mask).value = '';
      $('#npName', mask).value = '';
      renderSkus();
    };
    $('#npAll', mask).onchange = e => {
      $$('[data-np]', mask).forEach(cb => {
        cb.checked = e.target.checked;
        if (e.target.checked) chosen.add(cb.dataset.np);
        else chosen.delete(cb.dataset.np);
      });
      $('#npCount', mask).textContent = chosen.size;
    };
    $('#npConfirm', mask).onclick = () => {
      if (!chosen.size) return toast('请至少勾选 1 个 SKU');
      let added = 0;
      chosen.forEach(sku => {
        const meta = NO_PLAN_SKU_CATALOG.find(x => x.sku === sku);
        if (!meta) return;
        const k = itemKey('', '', sku);
        if (state.editingItems.some(i => i.key === k)) return;
        state.editingItems.push(makeItem({
          planNo: '',
          isNoPlan: true,
          team: '',
          opsOwner: '—',
          pickupWarehouse: '',
          sku: meta.sku,
          lingxingSku: meta.lingxingSku,
          name: meta.name,
          fnsku: meta.fnsku,
          supplierSku: meta.supplierSku,
          planShipQty: 0,
          planQty: 0,
          platform: meta.platform,
          store: meta.store,
          country: meta.country,
          planRemark: '无发货计划补提（清库/凑重）'
        }));
        added++;
      });
      mask.remove();
      if (typeof onAdded === 'function') onAdded();
      else refreshEditorSummary(parentMask);
      toast(added ? `已加入 ${added} 条明细，请完善团队、提货仓和计划提货量` : '所选 SKU 已在当前待完善明细中');
    };
  }

  function openEditor(row) {
    if (row) return openBatchEditModal([row]);
    return openBatchEditModal([], { isNew: true });
  }

  function openLegacyEditorUnused(row) {
    const isInTransit = Boolean(row && row.status === '提货中');
    state.editingId = row ? row.id : null;
    state.editingLockStructure = isInTransit;
    state.editingItems = row ? row.items.map(i => ({ ...i })) : [];
    state.editingSkuCartons = row && row.skuCartons ? { ...row.skuCartons } : {};
    const packVal = row ? (row.providerPickup === true ? '1' : row.providerPickup === false ? '0' : '') : '';
    const isPack = packVal === '1';
    const feeInit = !isPack && row && Number(row.pickupFee) > 0 ? Number(row.pickupFee) : '';
    const mask = modal(`<section class="ui-dialog pickup-dialog"><header class="ui-dialog__header"><div><h2>${row ? '编辑' : '新建'}提货单</h2><p>支持同一提货单从多个提货仓揽货，也支持整单无发货计划纯清库/凑重提货</p></div><button class="ui-dialog__close" data-close>×</button></header><div class="ui-dialog__body">
<section class="ui-form-card pickup-form-card"><div class="receive-sec-head"><span class="receive-sec-title">提货单资料</span></div><div class="ui-form-grid pickup-form-grid">
<label class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>目标入库仓</span><select class="control" id="fTarget" ${isInTransit ? 'disabled' : ''}>${TARGET_WAREHOUSES.map(w => `<option value="${w}" selected>${w}</option>`).join('')}</select></label>
<label class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>预计提货日期</span><input class="control" id="fExpected" type="date" value="${row ? (row.expectedDate || '2026-11-18') : '2026-11-18'}"></label>
<label class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>服务商是否包提货</span><select class="control" id="fProviderPickup"><option value="" ${packVal === '' ? 'selected' : ''}>请选择</option><option value="1" ${packVal === '1' ? 'selected' : ''}>是</option><option value="0" ${packVal === '0' ? 'selected' : ''}>否</option></select></label>
<label class="ui-field"><span class="ui-field__label">提货运费</span><div class="pickup-fee-wrap"><input class="control" id="fPickupFee" type="number" min="0" step="0.01" value="${feeInit}" placeholder="${isPack ? '包提货无需填写运费' : '请输入提货运费'}" ${isPack ? 'disabled' : ''}><span class="pickup-fee-unit">元</span></div></label>
<label class="ui-field" style="grid-column:span 2"><span class="ui-field__label">备注</span><input class="control" id="fRemark" maxlength="200" value="${esc(row ? row.remark : '')}" placeholder="最多 200 字"></label>
</div></section>
<section class="pickup-items-card"><div class="pickup-items-toolbar"><span class="receive-sec-title" style="margin-right:auto">提货明细</span>${isInTransit ? '<span class="receive-panel-hint">提货中状态已锁定团队、提货仓及明细行增删</span>' : '<div class="pickup-toolbar-actions"><button class="btn" id="pickNoPlanBtn" type="button">新建提货</button><span class="col-help-icon" tabindex="0" data-tooltip="用于添加未关联发货计划的补提 SKU（如清库、凑重或呆滞尾货），支持直接选择商品并指定归属团队与提货仓。" aria-label="新建提货说明">?</span></div>'}</div>
<div class="pickup-items-wrap">${itemsTable(state.editingItems, { lockStructure: isInTransit })}</div></section>
</div><footer class="ui-dialog__footer"><div class="footer-summary"></div><div class="footer-actions"><button class="btn" data-close>取消</button><button class="btn" id="saveDraft">保存待备货确认</button><button class="btn primary" id="submitOrder">提交（进入提货中）</button></div></footer></section>`);

    const syncFeeState = val => {
      const checked = val === '1';
      const feeInp = $('#fPickupFee', mask);
      feeInp.disabled = checked;
      if (checked) {
        feeInp.value = '';
        feeInp.placeholder = '包提货无需填写运费';
      } else {
        feeInp.placeholder = '请输入提货运费';
      }
    };
    $('#fProviderPickup', mask).onchange = e => syncFeeState(e.target.value);
    if ($('#pickNoPlanBtn', mask)) $('#pickNoPlanBtn', mask).onclick = () => openNoPlanPicker(mask);
    refreshEditorSummary(mask);

    const validateForm = () => {
      const target = $('#fTarget', mask).value || DEFAULT_TARGET;
      const expected = $('#fExpected', mask).value;
      const packRaw = $('#fProviderPickup', mask).value;
      if (packRaw !== '1' && packRaw !== '0') { toast('请选择服务商是否包提货'); $('#fProviderPickup', mask).focus(); return null; }
      const providerPickup = packRaw === '1';
      const rawFee = $('#fPickupFee', mask).value.trim();
      const pickupFee = providerPickup ? 0 : (rawFee === '' ? 0 : Number(rawFee));
      const remark = $('#fRemark', mask).value.trim();
      if (!expected) { toast('请选择预计提货日期'); return null; }
      if (!providerPickup && (!Number.isFinite(pickupFee) || pickupFee < 0)) { toast('提货运费不能为负数'); $('#fPickupFee', mask).focus(); return null; }
      if (!state.editingItems.length) { toast('请至少添加 1 条提货明细'); return null; }
      const badTeamIdx = state.editingItems.findIndex(i => !String(i.team || '').trim());
      if (badTeamIdx !== -1) {
        const badSel = $(`.editor-team[data-idx="${badTeamIdx}"]`, mask);
        if (badSel) { badSel.classList.add('is-missing'); badSel.focus(); }
        toast(`第 ${badTeamIdx + 1} 行【团队】为必填项，请选择后保存或提交`);
        return null;
      }
      const badWhIdx = state.editingItems.findIndex(i => !String(i.pickupWarehouse || '').trim());
      if (badWhIdx !== -1) {
        const badSel = $(`.editor-wh[data-idx="${badWhIdx}"]`, mask);
        if (badSel) { badSel.classList.add('is-missing'); badSel.focus(); }
        toast(`第 ${badWhIdx + 1} 行【提货仓】为必填项，请选择后保存或提交`);
        return null;
      }
      const badQtyIdx = state.editingItems.findIndex(i => !(getEffectiveQty(i) > 0));
      if (badQtyIdx !== -1) {
        const badInp = $$('.editor-qty', mask)[badQtyIdx];
        if (badInp) { badInp.classList.add('is-missing'); badInp.focus(); }
        toast(`第 ${badQtyIdx + 1} 行【实际提货量】必须大于 0`);
        return null;
      }
      const badCartonIdx = state.editingItems.findIndex(i => {
        const sc = state.editingSkuCartons && state.editingSkuCartons[i.sku];
        return sc !== undefined && (!Number.isInteger(Number(sc)) || Number(sc) < 1);
      });
      if (badCartonIdx !== -1) {
        const badInp = $$('.editor-cartons', mask)[badCartonIdx];
        if (badInp) { badInp.classList.add('is-missing'); badInp.focus(); }
        toast(`第 ${badCartonIdx + 1} 行【箱数】必须为大于等于 1 的整数`);
        return null;
      }
      return { target, expected, providerPickup, pickupFee, remark };
    };
    const findDuplicateNoPlanGroups = () => {
      const map = new Map();
      state.editingItems.forEach((i, idx) => {
        if (!(i.isNoPlan || !i.planNo)) return;
        if (!i.sku || !i.pickupWarehouse || !i.team) return;
        const gk = `${i.sku}__${i.pickupWarehouse}__${i.team}`;
        if (!map.has(gk)) map.set(gk, []);
        map.get(gk).push({ item: i, idx });
      });
      return [...map.values()].filter(g => g.length > 1);
    };
    const mergeDuplicateNoPlanItems = () => {
      const merged = [], seen = new Map();
      state.editingItems.forEach(i => {
        if (i.isNoPlan || !i.planNo) {
          const gk = `${i.sku}__${i.pickupWarehouse}__${i.team}`;
          if (seen.has(gk)) {
            const first = seen.get(gk);
            first.planQty = Number(first.planQty || 0) + Number(i.planQty || 0);
            return;
          }
          seen.set(gk, i);
        }
        merged.push(i);
      });
      state.editingItems = merged;
      refreshEditorSummary(mask);
    };
    const checkDupAndRun = (nextFn) => {
      const form = validateForm();
      if (!form) return;
      const dups = findDuplicateNoPlanGroups();
      if (!dups.length) return nextFn(form);
      const preview = dups.slice(0, 3).map(g => `${g[0].item.sku}（${g[0].item.pickupWarehouse} · ${g[0].item.team}，共 ${g.length} 行合计 ${g.reduce((s, x) => s + Number(x.item.planQty || 0), 0)} 件）`).join('；');
      confirmAction({
        title: '检测到重复提货明细',
        message: `存在相同「SKU + 提货仓 + 团队」的无计划明细：${preview}${dups.length > 3 ? ` 等 ${dups.length} 组` : ''}。`,
        subMessage: '建议合并数量，避免入库签收时重复拆分冲减采购单在途。',
        type: 'warning',
        confirmText: '合并数量并继续',
        confirmType: 'primary',
        onConfirm: () => {
          mergeDuplicateNoPlanItems();
          toast('已合并重复明细数量');
          nextFn(form);
        }
      });
    };
    const save = (status, validated) => {
      const form = validated || validateForm();
      if (!form) return;
      const { target, expected, providerPickup, pickupFee, remark } = form;

      const items = state.editingItems.map(i => makeItem(i));
      const skuCartons = { ...(state.editingSkuCartons || {}) };
      if (state.editingId) {
        const o = orders.find(x => x.id === state.editingId);
        Object.assign(o, { target, expectedDate: expected, providerPickup, pickupFee, remark, items, skuCartons });
        if (status === '提货中') o.status = '提货中';
        else if (o.status === '已作废') o.status = '待备货确认';
        o.logs.unshift({ type: '编辑', content: `${status === '提货中' ? '更新并提交进入「提货中」' : '更新提货明细'} ${items.length} 条（${orderWarehouses(o).join('、')}），共 ${sum(items, 'planQty')} 件`, operator: 'Admin', time: NOW });
        toast(status === '提货中' ? '提货单已提交，进入「提货中」' : '待备货确认已保存');
      } else {
        const newOrder = makeOrder({
          id: Date.now(),
          no: nextNo(),
          status,
          target,
          expectedDate: expected,
          providerPickup,
          pickupFee,
          remark,
          creator: 'Admin',
          createdAt: NOW,
          items,
          logs: [{ type: '新增', content: `${status === '提货中' ? '创建并提交进入「提货中」' : '创建待备货确认'}，涉及 ${orderWarehouses({ items }).join('、')} 共 ${sum(items, 'planQty')} 件`, operator: 'Admin', time: NOW }]
        });
        orders.unshift(newOrder);
        toast(status === '提货中' ? '提货单已提交，进入「提货中」' : '待备货确认已保存');
      }
      saveOrdersToBridge();
      mask.remove();
      state.page = 1;
      render();
    };
    if (row && row.status === '提货中') {
      if ($('#saveDraft', mask)) $('#saveDraft', mask).hidden = true;
      if ($('#submitOrder', mask)) $('#submitOrder', mask).textContent = '保存修改';
    }
    $('#saveDraft', mask).onclick = () => checkDupAndRun(form => {
      const items = state.editingItems.map(i => makeItem(i));
      const whText = orderWarehouses({ items }).join('、') || '—';
      const actualTotal = items.reduce((n, i) => n + getEffectiveQty(i), 0);
      const cartonsTotal = calcOrderTotalCartons({ items, skuCartons: state.editingSkuCartons });
      confirmAction({
        title: '保存提货单待备货确认确认',
        message: row ? `确认保存提货单 ${row.no} 的修改吗？` : '确认保存新建提货单待备货确认吗？',
        subMessage: `涉及提货仓：${whText}，共 ${items.length} 条明细、实际提货 ${actualTotal} 件（${cartonsTotal} 箱），保存后仍可继续编辑。`,
        type: 'warning',
        confirmText: '确认保存',
        confirmType: 'primary',
        onConfirm: () => save('待备货确认', form)
      });
    });
    $('#submitOrder', mask).onclick = () => checkDupAndRun(form => {
      const items = state.editingItems.map(i => makeItem(i));
      const whText = orderWarehouses({ items }).join('、') || '—';
      const actualTotal = items.reduce((n, i) => n + getEffectiveQty(i), 0);
      const cartonsTotal = calcOrderTotalCartons({ items, skuCartons: state.editingSkuCartons });
      if (row && row.status === '提货中') {
        confirmAction({
          title: '保存提货单修改确认',
          message: `确认保存提货单 ${row.no} 的修改吗？`,
          subMessage: `共 ${items.length} 条明细、实际提货 ${actualTotal} 件（${cartonsTotal} 箱），保存后将同步更新剩余可入库数量与总箱数。`,
          type: 'warning',
          confirmText: '确认保存',
          confirmType: 'primary',
          onConfirm: () => save('提货中', form)
        });
        return;
      }
      confirmAction({
        title: '提交提货单确认',
        message: row ? `确认提交提货单 ${row.no} 并进入「提货中」吗？` : '确认创建并提交提货单进入「提货中」吗？',
        subMessage: `涉及提货仓：${whText}，共 ${items.length} 条明细、实际提货 ${actualTotal} 件（${cartonsTotal} 箱），提交后将进入提货发运流程。`,
        type: 'warning',
        confirmText: '确认提交',
        confirmType: 'primary',
        onConfirm: () => save('提货中', form)
      });
    });
  }

  function executeOrderReceive(o, picks, bridge) {
    const date = new Date().toISOString().slice(0, 10);
    const receiver = 'Admin';
    const remark = '到仓签收';
    const anomalyType = '正常到货';
    const anomalyNote = '';
    const batchNo = `${o.no}-${String((o.batches || []).length + 1).padStart(2, '0')}`;
    bridge.warehouseStockAdds = bridge.warehouseStockAdds || {};
    const details = [];
    picks.forEach(({ item, qty }) => {
      item.receivedQty = Number(item.receivedQty || 0) + qty;
      const sk = `${o.target || DEFAULT_TARGET}::${item.sku}`;
      bridge.warehouseStockAdds[sk] = Number(bridge.warehouseStockAdds[sk] || 0) + qty;
      details.push({ planNo: item.planNo || '无计划补提', pickupWarehouse: item.pickupWarehouse, sku: item.sku, qty });
    });
    const autoRes = runFifoPurchaseAutoInbound({ order: o, batchNo, date, receiver, picks, anomalyType, anomalyNote, bridge });
    const totalQty = picks.reduce((n, p) => n + p.qty, 0);
    o.batches.unshift({ no: batchNo, date: `${date} ${NOW.slice(11)}`, receiver, qty: totalQty, anomalyReason: '', remark, details, poAllocations: autoRes.summaryAllocs });
    const allDone = o.items.every(i => Number(i.receivedQty || 0) >= getEffectiveQty(i));
    o.status = allDone ? '已完成' : '部分入库';
    if (allDone) o.completedAt = `${date} ${NOW.slice(11)}`;
    o.logs.unshift({
      type: '编辑',
      content: `批次 ${batchNo} 入库签收「${o.target || DEFAULT_TARGET}」${totalQty} 件，状态转为「${o.status}」`,
      operator: receiver,
      time: `${date} ${NOW.slice(11)}`
    });
    return { totalQty, autoRes };
  }

  function openReceive(inputOrders, opts = {}) {
    const rawList = Array.isArray(inputOrders) ? inputOrders : [inputOrders];
    const orderList = rawList.filter(o => o && (o.items || []).some(i => Number(i.receivedQty || 0) < getEffectiveQty(i)));
    if (!orderList.length) return toast('所选提货单均已全部入库完成');

    const isBatch = Boolean(opts.isBatch);
    let activeId = orderList[0].id;
    const draftMap = new Map();
    orderList.forEach(o => {
      const rows = {};
      (o.items || []).forEach(it => {
        const rem = Math.max(0, getEffectiveQty(it) - Number(it.receivedQty || 0));
        rows[it.key] = { qty: (!isBatch && rem > 0) ? String(rem) : '' };
      });
      draftMap.set(o.id, rows);
    });

    const mask = modal(`<section class="ui-dialog receive-dialog">
<header class="ui-dialog__header"><div><h2 id="receiveModalTitle"></h2><p id="receiveModalSub"></p></div><button class="ui-dialog__close" data-close>×</button></header>
<div class="ui-dialog__body ${isBatch ? 'is-split' : ''}" id="receiveModalBody">
  ${isBatch ? '<aside class="receive-nav"><div class="receive-nav-head"><span id="receiveNavCount">提货单</span></div><div class="receive-nav-list" id="receiveNavList"></div></aside>' : ''}
  <div class="${isBatch ? 'receive-main' : ''}" id="receiveMainPane"></div>
</div>
<footer class="ui-dialog__footer">
  <div class="pickup-footer">
    <div class="pickup-result" id="receiveFooterStats"></div>
    <div class="pickup-footer-actions"><button class="btn" data-close>取消</button><button class="btn primary" id="confirmReceive">确认签收</button></div>
  </div>
</footer></section>`);

    const getOrderStats = o => {
      const d = draftMap.get(o.id) || {};
      let filledCnt = 0;
      let batchQty = 0;
      (o.items || []).forEach(it => {
        const rem = Math.max(0, getEffectiveQty(it) - Number(it.receivedQty || 0));
        const val = Number((d[it.key] && d[it.key].qty) || 0);
        if (rem > 0 && val > 0) {
          filledCnt += 1;
          batchQty += val;
        }
      });
      return { filledCnt, batchQty };
    };

    const renderFooterAndHeader = () => {
      const cur = orderList.find(x => x.id === activeId) || orderList[0];
      if (!cur) return;
      $('#receiveModalTitle', mask).textContent = isBatch ? '批量入库签收' : `入库签收｜${cur.no}`;
      $('#receiveModalSub', mask).textContent = isBatch
        ? `已选 ${orderList.length} 张待签收提货单，切换单据自动暂存，底部按钮统一生效`
        : `确认到货入库「${cur.target || DEFAULT_TARGET}」实收数量，支持跨多提货仓分批或一次性签收完成`;

      const actualTotal = (cur.items || []).reduce((n, i) => n + getEffectiveQty(i), 0);
      const receivedTotal = sum(cur.items, 'receivedQty');
      const remainTotal = Math.max(0, actualTotal - receivedTotal);
      const curStats = getOrderStats(cur);
      const afterRemain = Math.max(0, remainTotal - curStats.batchQty);
      let nextStatus = cur.status;
      let tagCls = 'is-idle';
      if (curStats.batchQty > 0) {
        if (afterRemain === 0) { nextStatus = '已完成'; tagCls = 'is-done'; }
        else { nextStatus = '部分入库'; tagCls = 'is-partial'; }
      }

      if (isBatch) {
        let filledOrders = 0;
        let totalBatchQty = 0;
        orderList.forEach(o => {
          const st = getOrderStats(o);
          if (st.filledCnt > 0 && st.batchQty > 0) { filledOrders += 1; totalBatchQty += st.batchQty; }
        });
        $('#receiveFooterStats', mask).innerHTML = `<div class="receive-footer-pills"><span class="receive-stat-pill">共 <b>${orderList.length}</b> 张提货单</span><span class="receive-stat-pill">已填 <b>${filledOrders}</b> 张</span><span class="receive-stat-pill">本次入库合计 <b>${totalBatchQty}</b> 件</span></div>`;
      } else {
        $('#receiveFooterStats', mask).innerHTML = `已填 <b>${curStats.filledCnt}</b> 条　·　本次入库 <b>${curStats.batchQty}</b>　·　入库后剩余 <b>${afterRemain}</b>　·　提交后状态 <span class="pickup-next-tag ${tagCls}">${esc(nextStatus)}</span>`;
      }
    };

    const renderNav = () => {
      if (!isBatch) return;
      $('#receiveNavCount', mask).textContent = `提货单 (${orderList.length})`;
      $('#receiveNavList', mask).innerHTML = orderList.map(o => {
        const st = getOrderStats(o);
        const actualTotal = (o.items || []).reduce((n, i) => n + getEffectiveQty(i), 0);
        const rem = Math.max(0, actualTotal - sum(o.items, 'receivedQty'));
        const dirty = st.filledCnt > 0 && st.batchQty > 0;
        const canRemove = orderList.length > 1;
        return `<div class="receive-nav-item ${o.id === activeId ? 'active' : ''}" data-rnav-id="${o.id}">
          <div class="receive-nav-main">
            <div class="receive-nav-top"><b>${esc(o.no)}</b>${dirty ? '<span class="receive-nav-dirty">已填</span>' : ''}</div>
            <div class="receive-nav-meta" title="${esc(orderWarehouses(o).join('、'))}">${esc(orderWarehouses(o).join('、') || '—')}</div>
            <div class="receive-nav-sub">${o.items.length} 条明细 · 剩 ${rem} 件${dirty ? ` · 本次 ${st.batchQty}` : ''}</div>
          </div>
          ${canRemove ? `<button class="receive-nav-remove" type="button" data-rnav-remove="${o.id}" title="移出本次批量签收">✕</button>` : ''}
        </div>`;
      }).join('');
      $$('[data-rnav-id]', mask).forEach(el => {
        el.onclick = e => {
          if (e.target.closest('[data-rnav-remove]')) return;
          activeId = Number(el.dataset.rnavId);
          renderMainPane();
          renderNav();
          renderFooterAndHeader();
        };
      });
      $$('[data-rnav-remove]', mask).forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const rmId = Number(btn.dataset.rnavRemove);
          const idx = orderList.findIndex(x => x.id === rmId);
          if (idx === -1 || orderList.length <= 1) return;
          orderList.splice(idx, 1);
          if (activeId === rmId) activeId = orderList[Math.min(idx, orderList.length - 1)].id;
          renderMainPane();
          renderNav();
          renderFooterAndHeader();
        };
      });
    };

    const renderMainPane = () => {
      const o = orderList.find(x => x.id === activeId) || orderList[0];
      if (!o) return;
      const actualTotal = (o.items || []).reduce((n, i) => n + getEffectiveQty(i), 0);
      const receivedTotal = sum(o.items, 'receivedQty');
      const remainTotal = Math.max(0, actualTotal - receivedTotal);
      const d = draftMap.get(o.id);

      const panelHeadHtml = isBatch
        ? `<div class="receive-panel-head"><b>当前签收：${esc(o.no)}</b><span class="receive-panel-hint">点击左侧或按 ↑ ↓ 键切换提货单</span></div>`
        : '';

      $('#receiveMainPane', mask).innerHTML = `
        ${panelHeadHtml}
        <div class="receive-card">
          <div class="receive-sec-head"><span class="receive-sec-title">提货单资料</span></div>
          <div class="receive-meta-row">
            <div class="receive-meta-cell"><span>单据状态</span><span class="pp-status pp-status--${statusClass(o.status)}">${esc(o.status)}</span></div>
            <div class="receive-meta-cell"><span>目标入库仓</span><b title="${esc(o.target || DEFAULT_TARGET)}">${esc(o.target || DEFAULT_TARGET)}</b></div>
            <div class="receive-meta-cell"><span>明细数</span><b>${o.items.length} 条</b></div>
            <div class="receive-meta-cell"><span>实际提货</span><b>${actualTotal} 件</b></div>
            <div class="receive-meta-cell"><span>累计入库</span><b>${receivedTotal} 件</b></div>
            <div class="receive-meta-cell"><span>剩余可入</span><b>${remainTotal} 件</b></div>
          </div>
        </div>
        <div class="receive-card">
          <div class="receive-sec-head">
            <span class="receive-sec-title">提货入库明细</span>
            <div class="receive-sec-actions">
              <button class="btn" id="fillRemainBtn" type="button">按剩余可入数量填充</button>
            </div>
          </div>
          <div class="receive-table-card">
          <table class="receive-table">
            <thead><tr>
              <th style="width:125px">SKU</th>
              <th style="width:185px;text-align:left">产品名称</th>
              <th style="width:120px">发货计划号</th>
              <th style="width:165px">提货仓</th>
              <th style="width:72px">计划提货</th>
              <th style="width:72px">实际提货</th>
              <th style="width:72px">累计入库</th>
              <th style="width:72px">剩余可入</th>
              <th style="width:72px">入库差异</th>
              <th style="width:124px"><span style="color:#f56c6c">*</span> 本次入库数量</th>
            </tr></thead>
            <tbody>${
              o.items.map(i => {
                const planQty = Number(i.planQty || 0);
                const actualQty = getEffectiveQty(i);
                const recQty = Number(i.receivedQty || 0);
                const rem = Math.max(0, actualQty - recQty);
                const disabled = rem <= 0;
                const rowDraft = d[i.key] || { qty: '' };
                const valNum = !disabled ? (Number(rowDraft.qty) || 0) : 0;
                const diff = (recQty + valNum) - actualQty;
                return `<tr data-key="${esc(i.key)}" data-rem="${rem}" data-actual="${actualQty}" data-rec="${recQty}">
                  <td><b>${esc(i.sku)}</b></td>
                  <td class="product"><div class="detail-product"><img class="detail-product__img" src="${esc(i.imageUrl || PLACEHOLDER_IMG)}" alt=""><span class="detail-product__name" title="${esc(i.name)}">${esc(i.name)}</span></div></td>
                  <td>${i.isNoPlan || !i.planNo ? '<span class="no-plan-tag">无计划补提</span>' : esc(i.planNo)}</td>
                  <td><span class="wh-pill">${esc(i.pickupWarehouse)}</span></td>
                  <td>${i.isNoPlan || !i.planNo ? '—' : planQty}</td>
                  <td>${actualQty}</td>
                  <td>${recQty}</td>
                  <td><span class="${rem === 0 ? 'muted' : ''}">${rem}</span></td>
                  <td><span class="receive-diff-cell ${diff < 0 ? 'qty-diff' : ''}">${diff}</span></td>
                  <td><input class="receive-qty-input" type="number" min="0" max="${rem}" placeholder="${disabled ? '已入满' : '请输入'}" value="${!disabled ? esc(rowDraft.qty) : ''}" ${disabled ? 'disabled' : ''}></td>
                </tr>`;
              }).join('')
            }</tbody>
          </table>
          </div>
        </div>`;

      const updateRowDiff = tr => {
        const inp = $('.receive-qty-input', tr);
        const actual = Number(tr.dataset.actual || 0);
        const rec = Number(tr.dataset.rec || 0);
        const val = Math.max(0, Number(inp.value) || 0);
        const diff = (rec + val) - actual;
        const diffEl = $('.receive-diff-cell', tr);
        if (diffEl) {
          diffEl.textContent = String(diff);
          diffEl.className = `receive-diff-cell ${diff < 0 ? 'qty-diff' : ''}`;
        }
      };

      $$('.receive-qty-input', mask).forEach(inp => inp.oninput = () => {
        const tr = inp.closest('tr');
        d[tr.dataset.key] = { qty: inp.value };
        updateRowDiff(tr);
        renderNav();
        renderFooterAndHeader();
      });

      $('#fillRemainBtn', mask).onclick = () => {
        $$('tbody tr', mask).forEach(tr => {
          const inp = $('.receive-qty-input', tr);
          if (!inp.disabled) {
            inp.value = tr.dataset.rem;
            d[tr.dataset.key] = { qty: inp.value };
            updateRowDiff(tr);
          }
        });
        renderNav();
        renderFooterAndHeader();
        toast('已按剩余可入数量填充');
      };
    };

    if (isBatch) {
      const onKey = e => {
        if (!document.body.contains(mask)) { document.removeEventListener('keydown', onKey); return; }
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName || '')) return;
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        e.preventDefault();
        const idx = orderList.findIndex(x => x.id === activeId);
        const nextIdx = e.key === 'ArrowDown' ? Math.min(orderList.length - 1, idx + 1) : Math.max(0, idx - 1);
        if (nextIdx !== idx) {
          activeId = orderList[nextIdx].id;
          renderMainPane();
          renderNav();
          renderFooterAndHeader();
        }
      };
      document.addEventListener('keydown', onKey);
    }

    renderMainPane();
    renderNav();
    renderFooterAndHeader();

    $('#confirmReceive', mask).onclick = () => {
      const tasks = [];
      for (const o of orderList) {
        const d = draftMap.get(o.id) || {};
        const picks = [];
        for (const item of o.items || []) {
          const raw = String((d[item.key] && d[item.key].qty) || '').trim();
          if (!raw || raw === '0') continue;
          const rem = Math.max(0, getEffectiveQty(item) - Number(item.receivedQty || 0));
          const v = Number(raw);
          if (!Number.isInteger(v) || v <= 0 || v > rem) {
            if (isBatch && activeId !== o.id) {
              activeId = o.id;
              renderMainPane();
              renderNav();
              renderFooterAndHeader();
            }
            return toast(`${o.no} · ${item.sku} 本次入库数量需为 1~${rem} 的整数`);
          }
          picks.push({ item, qty: v });
        }
        if (picks.length) tasks.push({ order: o, picks, totalQty: picks.reduce((n, p) => n + p.qty, 0) });
      }
      if (!tasks.length) return toast('请至少在 1 条明细中填写大于 0 的本次入库数量');

      const grandTotalQty = tasks.reduce((n, t) => n + t.totalQty, 0);
      const grandLines = tasks.reduce((n, t) => n + t.picks.length, 0);
      const nosText = tasks.map(t => t.order.no).slice(0, 3).join('、') + (tasks.length > 3 ? ` 等 ${tasks.length} 张` : '');
      confirmAction({
        title: isBatch ? '批量入库签收确认' : '入库签收确认',
        message: isBatch
          ? `确认对已填的 ${tasks.length} 张提货单（${nosText}）执行入库签收，合计入库 ${grandTotalQty} 件吗？`
          : `确认将提货单 ${tasks[0].order.no} 本次入库 ${grandTotalQty} 件收入「${tasks[0].order.target || DEFAULT_TARGET}」吗？`,
        subMessage: `共涉及 ${grandLines} 条明细，确认后将增加「跨跃猫物流仓」对应团队可用库存，并按 FIFO 自动冲减在途采购单。`,
        type: 'warning',
        confirmText: '确认签收',
        confirmType: 'primary',
        onConfirm: () => {
          const bridge = readBridge();
          let totalDeducted = 0;
          let hasAnomaly = false;
          tasks.forEach(t => {
            const res = executeOrderReceive(t.order, t.picks, bridge);
            totalDeducted += res.autoRes.totalDeducted;
            if (res.autoRes.totalCrossQty > 0 || res.autoRes.totalUnmatchedQty > 0) hasAnomaly = true;
          });
          writeBridge(bridge);
          saveOrdersToBridge();
          mask.remove();
          render();
          toast(
            hasAnomaly
              ? `已签收入库 ${tasks.length} 单共 ${grandTotalQty} 件并冲减采购 ${totalDeducted} 件（已生成异常记录）`
              : `已签收入库 ${tasks.length} 单共 ${grandTotalQty} 件并自动冲减采购单在途 ${totalDeducted} 件`
          );
        }
      });
    };
  }
  function openDetail(o) {
    const plan = sum(o.items, 'planQty'), received = sum(o.items, 'receivedQty');
    const batchRows = o.batches.length
      ? o.batches.map(b => `<tr><td>${esc(b.no)}</td><td>${esc(b.date)}</td><td>${esc(b.receiver)}</td><td>${b.qty}</td><td>${esc(b.remark || '—')}</td></tr>`).join('')
      : '<tr><td colspan="5" style="text-align:center;color:#909399">暂无入库签收记录</td></tr>';
    modal(`<section class="ui-dialog detail-dialog"><header class="ui-dialog__header"><div><h2>提货单详情</h2><p>${esc(o.no)}</p></div><button class="ui-dialog__close" data-close>×</button></header><div class="ui-dialog__body">
<div class="detail-grid">${[
      ['提货单号', o.no],
      ['单据状态', o.status],
      ['提货仓（多选汇总）', orderWarehouses(o).join('、') || '—'],
      ['目标入库仓', o.target || DEFAULT_TARGET],
      ['关联团队', orderTeams(o).join('、') || '—'],
      ['关联发货计划', orderPlans(o).join('、') || '—'],
      ['关联发货单号', orderShipNos(o).join('、') || '待生成'],
      ['计划 / 已入库', `${plan} / ${received} 件（差异 ${Math.max(0, plan - received)}）`],
      ['承运信息', o.carrier || '—'],
      ['预计提货日期', o.expectedDate || '—'],
      ['服务商包提货', o.providerPickup ? '是（包提货）' : '否'],
      ['提货运费', `¥${Number(o.pickupFee || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`],
      ['创建信息', `${o.creator} / ${o.createdAt}`],
      ['完成时间', o.completedAt || '—']
    ].map(([l, v]) => `<div class="detail-field"><label>${l}</label><span>${esc(v)}</span></div>`).join('')}
<div class="detail-field wide"><label>备注</label><span>${esc(o.remark || '—')}</span></div></div>
<section class="detail-section"><div class="detail-section-title">提货明细（发货计划明细）</div><div class="ui-table-wrap">${detailRowTemplate(o, 1).replace(/^<tr class="detail-row"><td colspan="1"><div class="detail-wrap">/, '').replace(/<\/div><\/td><\/tr>$/, '')}</div></section>
<section class="detail-section"><div class="detail-section-title">入库签收批次（${o.batches.length}）</div><div class="ui-table-wrap"><table class="pickup-detail-table" style="min-width:680px"><thead><tr><th>批次号</th><th>入库时间</th><th>签收人</th><th>入库数量</th><th>备注</th></tr></thead><tbody>${batchRows}</tbody></table></div></section>
</div><footer class="ui-dialog__footer"><div class="footer-summary">共 ${orderPlans(o).length} 条发货计划，${o.items.length} 条分仓提货明细</div><div class="footer-actions"><button class="btn" data-close>关闭</button></div></footer></section>`);
  }

  function openLog(o) {
    modal(`<div class="transfer-log-dialog"><header class="transfer-log-header"><div><h2>操作日志</h2><span>提货单：${esc(o.no)}</span></div><button class="transfer-log-close" data-close>×</button></header><div class="transfer-log-body"><div class="transfer-log-table-card"><table class="transfer-log-table"><thead><tr><th>操作类型</th><th>日志内容</th><th>操作人</th><th>操作时间</th></tr></thead><tbody>${o.logs.map(l => `<tr><td>${esc(l.type)}</td><td class="transfer-log-content">${esc(l.content)}</td><td>${esc(l.operator)}</td><td>${esc(l.time)}</td></tr>`).join('')}</tbody></table></div></div><footer class="transfer-log-footer"><span>共 ${o.logs.length} 条</span><div><button class="transfer-log-page" disabled>‹</button><button class="transfer-log-page active">1</button><button class="transfer-log-page" disabled>›</button></div></footer></div>`, 'transfer-log-modal');
  }

  function openAnomalyModal() {
    let tabStatus = '全部';
    let catFilter = '';
    let keyword = '';
    const mask = modal(`<section class="ui-dialog anomaly-dialog">
<header class="ui-dialog__header"><div><h2>提货入库异常记录</h2><p>汇总入库签收触发的「跨团队自动借单冲减」「全平台在途不足」「仓库少发/错货/破损签收差异」，供采购与供应链集中核对</p></div><button class="ui-dialog__close" data-close>×</button></header>
<div class="ui-dialog__body">
  <div class="pickup-summary anomaly-summary" id="anmSummary"></div>
  <div class="anomaly-toolbar">
    <div class="anomaly-tabs" id="anmTabs">
      <button type="button" class="anomaly-tab active" data-anm-status="全部">全部</button>
      <button type="button" class="anomaly-tab" data-anm-status="待核对">待核对</button>
      <button type="button" class="anomaly-tab" data-anm-status="已核对">已核对</button>
    </div>
    <div class="anomaly-filters">
      <select class="control" id="anmCat">
        <option value="">全部异常类型</option>
        <option value="auto_po_cross">跨团队借单入库</option>
        <option value="auto_po_lack">全平台在途不足</option>
        <option value="receive_diff">仓库签收差异</option>
      </select>
      <input class="control" id="anmSearch" style="width:240px" placeholder="搜索提货单号 / SKU / 采购单号 / 团队">
    </div>
  </div>
  <div class="anomaly-table-card">
    <table class="anomaly-table">
      <thead><tr>
        <th style="width:155px">异常时间 / 提货单</th>
        <th style="width:150px">SKU / 目标团队</th>
        <th style="width:165px">异常类型</th>
        <th>异常说明与自动冲减采购单明细</th>
        <th style="width:90px">核对状态</th>
        <th style="width:128px">操作</th>
      </tr></thead>
      <tbody id="anmBody"></tbody>
    </table>
  </div>
</div>
<footer class="ui-dialog__footer"><div class="footer-summary" id="anmFooterNote"></div><div class="footer-actions"><button class="btn" id="anmMarkAllBtn" type="button">当前待核对全部标为已核对</button><button class="btn primary" data-close>关闭</button></div></footer>
</section>`);

    const renderBody = () => {
      const list = getAnomalies();
      const pending = list.filter(a => a.status !== '已核对').length;
      const cross = list.filter(a => a.category === 'auto_po_cross').length;
      const lackOrDiff = list.filter(a => a.category !== 'auto_po_cross').length;
      $('#anmSummary', mask).innerHTML = [
        ['异常记录总数', list.length],
        ['待核对异常', `<span style="color:#f56c6c">${pending}</span>`],
        ['跨团队借单入库', cross],
        ['在途不足 / 签收差异', lackOrDiff]
      ].map(([l, v]) => `<div class="pickup-summary-item"><span class="label">${l}</span><b>${v}</b></div>`).join('');

      const rows = list.filter(a => {
        if (tabStatus !== '全部' && (a.status || '待核对') !== tabStatus) return false;
        if (catFilter && a.category !== catFilter) return false;
        if (keyword) {
          const hay = `${a.pickupNo} ${a.batchNo} ${a.sku} ${a.targetTeam} ${a.reason} ${(a.allocations || []).map(x => x.poNo).join(' ')}`.toLowerCase();
          if (!hay.includes(keyword)) return false;
        }
        return true;
      });

      $('#anmBody', mask).innerHTML = rows.length ? rows.map(a => {
        const typeCls = a.category === 'auto_po_cross' ? 'is-cross' : a.category === 'auto_po_lack' ? 'is-lack' : 'is-diff';
        const isDone = a.status === '已核对';
        const allocHtml = (a.allocations || []).length
          ? `<div class="po-alloc-list">${a.allocations.map(al => `<span class="po-alloc-chip ${al.crossTeam ? 'is-cross' : ''}">${esc(al.poNo)} · ${esc(al.poTeam)}${al.crossTeam ? '（跨团队）' : ''}：-${al.qty} 在途</span>`).join('')}</div>`
          : '';
        return `<tr>
          <td><div><b>${esc(a.pickupNo)}</b>${a.isNoPlan ? ' <span class="no-plan-tag">无计划</span>' : ''}</div><div style="color:#909399;font-size:11px;margin-top:2px">${esc(a.batchNo || '—')} · ${esc(a.time)}</div></td>
          <td><div><b>${esc(a.sku)}</b></div><div style="margin-top:3px"><span class="team-tag">${esc(a.targetTeam)}</span></div></td>
          <td><span class="anomaly-type-tag ${typeCls}">${esc(a.typeLabel)}</span></td>
          <td><div>${esc(a.reason)}</div>${allocHtml}</td>
          <td><span class="anomaly-status-pill ${isDone ? 'is-resolved' : 'is-pending'}">${isDone ? '已核对' : '待核对'}</span></td>
          <td><button class="link" type="button" data-toggle-anm="${esc(a.id)}">${isDone ? '恢复待核对' : '标记已核对'}</button> <button class="link" type="button" data-view-pickup="${esc(a.pickupNo)}">查看提货单</button></td>
        </tr>`;
      }).join('') : '<tr><td colspan="6" style="text-align:center;color:#909399;padding:40px">暂无符合筛选条件的异常记录</td></tr>';

      $('#anmFooterNote', mask).innerHTML = `共展示 <b>${rows.length}</b> 条异常记录 · 待核对 <b>${pending}</b> 条`;
      $('#anmMarkAllBtn', mask).disabled = pending === 0;

      $$('[data-toggle-anm]', mask).forEach(btn => btn.onclick = () => {
        const rec = pickupAnomalies.find(x => x.id === btn.dataset.toggleAnm);
        if (!rec) return;
        rec.status = rec.status === '已核对' ? '待核对' : '已核对';
        saveOrdersToBridge();
        renderBody();
        toast(rec.status === '已核对' ? '已标记为「已核对」' : '已恢复为「待核对」');
      });
      $$('[data-view-pickup]', mask).forEach(btn => btn.onclick = () => {
        const ord = orders.find(o => o.no === btn.dataset.viewPickup);
        if (!ord) return toast('未找到对应提货单');
        mask.remove();
        openDetail(ord);
      });
    };

    $$('[data-anm-status]', mask).forEach(tab => tab.onclick = () => {
      tabStatus = tab.dataset.anmStatus;
      $$('[data-anm-status]', mask).forEach(t => t.classList.toggle('active', t === tab));
      renderBody();
    });
    $('#anmCat', mask).onchange = e => { catFilter = e.target.value; renderBody(); };
    $('#anmSearch', mask).oninput = e => { keyword = e.target.value.trim().toLowerCase(); renderBody(); };
    $('#anmMarkAllBtn', mask).onclick = () => {
      pickupAnomalies.forEach(a => { a.status = '已核对'; });
      saveOrdersToBridge();
      renderBody();
      toast('已将当前全部异常标为「已核对」');
    };
    renderBody();
  }

  function confirmAction(arg1, text, fn, onCancel) {
    const opts = typeof arg1 === 'object' && arg1 !== null
      ? arg1
      : { title: arg1, message: text, onConfirm: fn, onCancel };
    const title = opts.title || '确认操作';
    const message = opts.message || '';
    const subMessage = opts.subMessage || '';
    const type = opts.type || 'warning';
    const confirmText = opts.confirmText || '确认';
    const cancelText = opts.cancelText || '取消';
    const confirmType = opts.confirmType || (type === 'danger' ? 'danger' : 'primary');
    const iconChar = type === 'info' ? 'i' : '!';
    const mask = modal(`<section class="ui-dialog ui-confirm-dialog">
<header class="ui-dialog__header"><h2>${esc(title)}</h2><button class="ui-dialog__close" data-close>×</button></header>
<div class="ui-dialog__body"><div class="ui-confirm-content"><span class="ui-confirm-badge is-${esc(type)}">${iconChar}</span><div><div class="ui-confirm-msg">${esc(message)}</div>${subMessage ? `<div class="ui-confirm-sub">${esc(subMessage)}</div>` : ''}</div></div></div>
<footer class="ui-dialog__footer"><button class="btn" data-close>${esc(cancelText)}</button><button class="btn ${esc(confirmType)}" id="confirmAction">${esc(confirmText)}</button></footer></section>`);
    if (opts.onCancel) $$('[data-close]', mask).forEach(b => b.onclick = () => { opts.onCancel(); mask.remove(); });
    $('#confirmAction', mask).onclick = () => { if (opts.onConfirm) opts.onConfirm(); mask.remove(); };
  }

  function openComplete(targets) {
    const list = (Array.isArray(targets) ? targets : [targets]).filter(Boolean);
    if (!list.length) return;
    const isBatch = list.length > 1;
    const planTotal = list.reduce((n, o) => n + sum(o.items, 'planQty'), 0);
    const receivedTotal = list.reduce((n, o) => n + sum(o.items, 'receivedQty'), 0);
    const unreceivedTotal = list.reduce((n, o) => n + (o.items || []).reduce((m, i) => m + Math.max(0, getEffectiveQty(i) - Number(i.receivedQty || 0)), 0), 0);
    const reasons = [
      '供应商少发 / 尾差不补',
      '实物短装 / 破损损耗',
      '发错货 / SKU 不符拒收',
      '质检不合格 / 退回供应商',
      '计划变更或取消 / 无需继续提货',
      '改由其他提货单或渠道补发',
      '其他原因'
    ];
    const nosText = list.map(o => o.no).join('、');
    const mask = modal(`<section class="ui-dialog complete-dialog">
<header class="ui-dialog__header"><div><h2>${isBatch ? `批量手动完结（${list.length} 张）` : `手动完结｜${esc(list[0].no)}`}</h2></div><button class="ui-dialog__close" data-close>×</button></header>
<div class="ui-dialog__body">
  <div class="pickup-summary">
    <div class="pickup-summary-item"><span class="label">${isBatch ? '已选单据' : '单据状态'}</span>${isBatch ? `<b>${list.length} 张</b>` : `<span class="pp-status pp-status--${statusClass(list[0].status)}">${esc(list[0].status)}</span>`}</div>
    <div class="pickup-summary-item"><span class="label">计划提货</span><b>${planTotal}</b></div>
    <div class="pickup-summary-item"><span class="label">已入库</span><b>${receivedTotal}</b></div>
    <div class="pickup-summary-item"><span class="label">未入数量</span><b>${unreceivedTotal}</b></div>
  </div>
  <div class="complete-form-card">
    <div class="form-block">
      <label class="form-block-label" for="completeReason"><span class="req">*</span><span>完结原因</span></label>
      <select class="control" id="completeReason"><option value="">请选择完结原因</option>${reasons.map(r => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}</select>
    </div>
    <div class="form-block">
      <label class="form-block-label" for="completeRemark"><span>备注</span></label>
      <div class="textarea-wrap">
        <textarea class="complete-textarea" id="completeRemark" rows="3" maxlength="300" placeholder="请输入备注（选填）"></textarea>
        <span class="textarea-count" id="completeCount">0 / 300</span>
      </div>
    </div>
  </div>
</div>
<footer class="ui-dialog__footer"><button class="btn" data-close>取消</button><button class="btn primary" id="confirmComplete">确认完结</button></footer></section>`);

    const remarkEl = $('#completeRemark', mask);
    remarkEl.oninput = () => { $('#completeCount', mask).textContent = `${remarkEl.value.length} / 300`; };
    $('#confirmComplete', mask).onclick = () => {
      const reason = $('#completeReason', mask).value;
      if (!reason) return toast('请选择完结原因');
      const remark = remarkEl.value.trim();
      confirmAction({
        title: isBatch ? '批量手动完结确认' : '手动完结确认',
        message: isBatch ? `确认手动完结选中的 ${list.length} 张提货单（${nosText}）吗？` : `确认手动完结提货单 ${list[0].no} 吗？`,
        subMessage: `未入库的 ${unreceivedTotal} 件将不再补提入库，完结原因：${reason}${remark ? `（${remark}）` : ''}。`,
        type: 'warning',
        confirmText: '确认完结',
        confirmType: 'primary',
        onConfirm: () => {
          list.forEach(o => {
            const oRecv = sum(o.items, 'receivedQty');
            o.status = '已完成';
            o.manualCompleted = true;
            o.completedAt = NOW;
            o.logs.unshift({
              type: '编辑',
              content: `手动完结：确认尾差不再补提（原因：${reason}${remark ? `，备注：${remark}` : ''}），累计入库 ${oRecv} 件，单据完结`,
              operator: 'Admin',
              time: NOW
            });
          });
          saveOrdersToBridge();
          mask.remove();
          render();
          toast(isBatch ? `已手动完结 ${list.length} 张提货单` : '提货单已完结');
        }
      });
    };
  }

  function openVoidDialog(targets) {
    const nos = targets.map(o => o.no).join('、');
    const title = targets.length > 1 ? `批量作废提货单确认（${targets.length} 张）` : '作废提货单确认';
    const alertText = targets.length > 1
      ? `确认作废选中的 ${targets.length} 张提货单（${nos}）吗？作废后单据将流转为「已作废」，不可恢复。`
      : `确认作废提货单 ${nos} 吗？作废后单据将流转为「已作废」，不可恢复。`;
    const mask = modal(`<section class="ui-dialog cancel-dialog">
<header class="ui-dialog__header"><div><h2>${esc(title)}</h2></div><button class="ui-dialog__close" data-close>×</button></header>
<div class="ui-dialog__body">
  <div class="ui-alert-warning"><span class="ui-alert-warning__icon">!</span><div class="ui-alert-warning__text">${esc(alertText)}</div></div>
  <div class="complete-form-card" style="margin-top:14px">
    <div class="form-block">
      <label class="form-block-label" for="voidRemark"><span>作废原因（选填）</span></label>
      <div class="textarea-wrap">
        <textarea class="complete-textarea" id="voidRemark" rows="2" maxlength="200" style="min-height:64px" placeholder="请输入作废原因"></textarea>
        <span class="textarea-count" id="voidCount">0 / 200</span>
      </div>
    </div>
  </div>
</div>
<footer class="ui-dialog__footer"><button class="btn" data-close>再想想</button><button class="btn primary" id="confirmVoid">确认作废</button></footer></section>`);

    const remarkEl = $('#voidRemark', mask);
    remarkEl.oninput = () => { $('#voidCount', mask).textContent = `${remarkEl.value.length} / 200`; };
    $('#confirmVoid', mask).onclick = () => {
      const reason = remarkEl.value.trim();
      targets.forEach(o => {
        o.status = '已作废';
        o.logs.unshift({
          type: '编辑',
          content: reason ? `作废提货单（原因：${reason}）` : '作废提货单',
          operator: 'Admin',
          time: NOW
        });
        state.selected.delete(o.id);
      });
      saveOrdersToBridge();
      mask.remove();
      render();
      toast(`已作废 ${targets.length} 张提货单`);
    };
  }

  function handle(action, o) {
    if (action === 'expand') { state.expanded.has(o.id) ? state.expanded.delete(o.id) : state.expanded.add(o.id); render(); }
    if (action === 'detail') openDetail(o);
    if (action === 'edit') openEditor(o);
    if (action === 'receive') openReceive(o);
    if (action === 'log') openLog(o);
    if (action === 'complete') openComplete(o);
  }

  function batchSubmitOrders() {
    const targets = [...state.selected].map(id => orders.find(o => o.id === id)).filter(o => o && o.status === '待备货确认' && (o.items || []).length > 0);
    if (!targets.length) return toast('请勾选至少 1 张含明细的「待备货确认」提货单');
    const nos = targets.map(o => o.no).join('、');
    const totalLines = targets.reduce((n, o) => n + (o.items || []).length, 0);
    const totalQty = targets.reduce((n, o) => n + sum(o.items, 'planQty'), 0);
    confirmAction({
      title: '提交提货单确认',
      message: `确认提交选中的 ${targets.length} 张提货单并进入「提货中」吗？`,
      subMessage: `涉及单号：${nos}（共 ${totalLines} 条明细、${totalQty} 件货物），提交后不可再按待备货确认合并。`,
      type: 'warning',
      confirmText: '确认提交',
      confirmType: 'primary',
      onConfirm: () => {
        targets.forEach(o => {
          o.status = '提货中';
          o.logs.unshift({ type: '编辑', content: `批量提交进入「提货中」（涉及提货仓：${orderWarehouses(o).join('、')}，共 ${sum(o.items, 'planQty')} 件）`, operator: 'Admin', time: NOW });
          state.selected.delete(o.id);
        });
        saveOrdersToBridge();
        render();
        toast(`已提交 ${targets.length} 张提货单，进入「提货中」`);
      }
    });
  }

  function batchVoidOrders() {
    const targets = [...state.selected].map(id => orders.find(o => o.id === id)).filter(o => o && (o.status === '待备货确认' || (o.status === '提货中' && sum(o.items, 'receivedQty') === 0)));
    if (!targets.length) return toast('仅「待备货确认」或 0 入库的「提货中」提货单允许作废');
    openVoidDialog(targets);
  }

  function layoutQuery() {
    const card = $('#queryCard'), items = $$('.query-item:not(.query-action-item)', $('#queryGrid'));
    items.forEach(i => i.classList.remove('query-overflow-item'));
    const tops = [];
    items.forEach(i => { const top = Math.round(i.getBoundingClientRect().top); if (!tops.some(v => Math.abs(v - top) < 3)) tops.push(top); if (tops.length > 2) i.classList.add('query-overflow-item'); });
    const overflow = items.some(i => i.classList.contains('query-overflow-item'));
    $('#queryExpand').hidden = !overflow;
    if (!overflow) { state.queryExpanded = false; card.classList.add('query-collapsed'); }
  }

  function openBatchEditModal(targets, opts = {}) {
    const isNew = Boolean(opts.isNew);
    const orderList = isNew
      ? [makeOrder({ id: -1, no: '新建提货单', status: '待备货确认', target: DEFAULT_TARGET, expectedDate: '2026-11-18', providerPickup: null, pickupFee: 0, remark: '', items: [], skuCartons: {} })]
      : (targets || []).filter(o => o && (o.status === '待备货确认' || o.status === '提货中'));
    if (!orderList.length) return toast('请先勾选「待备货确认」或「提货中」状态的提货单');

    let activeId = orderList[0].id;
    const draftMap = new Map();
    orderList.forEach(o => {
      draftMap.set(o.id, {
        target: o.target || DEFAULT_TARGET,
        expectedDate: o.expectedDate || '2026-11-18',
        packVal: o.providerPickup === true ? '1' : o.providerPickup === false ? '0' : '',
        pickupFee: o.providerPickup !== true && Number(o.pickupFee) > 0 ? String(Number(o.pickupFee)) : '',
        remark: o.remark || '',
        items: (o.items || []).map(i => ({ ...i })),
        skuCartons: o.skuCartons ? { ...o.skuCartons } : {},
        dirty: false
      });
    });

    const isSingle = orderList.length === 1;
    const modalTitle = isNew ? '新建提货单' : isSingle ? '编辑提货单' : '批量编辑提货单';
    const modalSub = isNew || isSingle
      ? '支持同一提货单从多个提货仓揽货，也支持整单无发货计划纯清库/凑重提货'
      : `已选 ${orderList.length} 张待处理提货单，切换单据自动暂存，底部按钮统一生效`;

    const mask = modal(`<section class="ui-dialog receive-dialog">
<header class="ui-dialog__header"><div><h2>${modalTitle}</h2><p>${modalSub}</p></div><button class="ui-dialog__close" data-close>×</button></header>
<div class="ui-dialog__body is-split">
  <aside class="receive-nav"><div class="receive-nav-head"><span id="beNavCount">提货单 (${orderList.length})</span></div><div class="receive-nav-list" id="beNavList"></div></aside>
  <div class="receive-main" id="beMainPane"></div>
</div>
<footer class="ui-dialog__footer">
  <div class="pickup-footer">
    <div class="pickup-result" id="beFooterStats"></div>
    <div class="pickup-footer-actions"><button class="btn" data-close>取消</button><button class="btn" id="beDraftBtn">保存待备货确认</button><button class="btn primary" id="beSubmitBtn">提交（进入提货中）</button></div>
  </div>
</footer></section>`);

    const renderFooter = () => {
      const cur = orderList.find(x => x.id === activeId) || orderList[0];
      const curDraft = cur ? draftMap.get(cur.id) : { items: [], skuCartons: {} };
      const curItems = curDraft.items || [];
      const curPlan = sum(curItems, 'planQty');
      const curActual = curItems.reduce((n, i) => n + getEffectiveQty(i), 0);
      const curWhs = [...new Set(curItems.map(i => i.pickupWarehouse).filter(Boolean))];
      const curCartons = calcOrderTotalCartons({ items: curItems, skuCartons: curDraft.skuCartons });
      if (orderList.length === 1) {
        $('#beFooterStats', mask).innerHTML = `<div class="footer-summary">共 <b>${curItems.length}</b> 条明细 · 涉及提货仓 <b>${curWhs.length}</b> 个 · 计划提货 <b>${curPlan}</b> 件 · 实际提货 <b>${curActual}</b> 件 · 总箱数 <b>${curCartons}</b> 箱</div>`;
      } else {
        const dirtyCnt = orderList.filter(o => (draftMap.get(o.id) || {}).dirty).length;
        $('#beFooterStats', mask).innerHTML = `<div class="receive-footer-pills"><span class="receive-stat-pill">共 <b>${orderList.length}</b> 张提货单</span><span class="receive-stat-pill">已修改 <b>${dirtyCnt}</b> 张</span><span class="receive-stat-pill">当前单 <b>${curItems.length}</b> 条明细 · 实际提货 <b>${curActual}</b> 件 · <b>${curCartons}</b> 箱</span></div>`;
      }
    };

    const renderNav = () => {
      $('#beNavCount', mask).textContent = `提货单 (${orderList.length})`;
      $('#beNavList', mask).innerHTML = orderList.map(o => {
        const d = draftMap.get(o.id);
        const skuCount = new Set((d.items || []).map(i => i.sku).filter(Boolean)).size;
        const actualTotal = (d.items || []).reduce((n, i) => n + getEffectiveQty(i), 0);
        const canRemove = orderList.length > 1;
        return `<div class="receive-nav-item ${o.id === activeId ? 'active' : ''}" data-benav-id="${o.id}">
          <div class="receive-nav-main">
            <div class="receive-nav-top"><b>${esc(o.no)}</b><span class="pp-status pp-status--${statusClass(o.status)}">${esc(o.status)}</span>${d.dirty ? '<span class="receive-nav-dot" title="已修改" aria-label="已修改"></span>' : ''}</div>
            <div class="receive-nav-sub">${skuCount} 个 SKU · 实际提货 ${actualTotal} 件</div>
          </div>
          ${canRemove ? `<button class="receive-nav-remove" type="button" data-benav-remove="${o.id}" title="移出本次批量编辑">✕</button>` : ''}
        </div>`;
      }).join('');
      $$('[data-benav-id]', mask).forEach(el => {
        el.onclick = e => {
          if (e.target.closest('[data-benav-remove]')) return;
          activeId = Number(el.dataset.benavId);
          renderMain();
          renderNav();
          renderFooter();
        };
      });
      $$('[data-benav-remove]', mask).forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const rmId = Number(btn.dataset.benavRemove);
          const idx = orderList.findIndex(x => x.id === rmId);
          if (idx === -1 || orderList.length <= 1) return;
          orderList.splice(idx, 1);
          if (activeId === rmId) activeId = orderList[Math.min(idx, orderList.length - 1)].id;
          renderMain();
          renderNav();
          renderFooter();
        };
      });
    };

    const renderMain = () => {
      const o = orderList.find(x => x.id === activeId) || orderList[0];
      if (!o) return;
      const d = draftMap.get(o.id);
      const isPack = d.packVal === '1';
      const isInTransit = o.status === '提货中';
      state.editingLockStructure = isInTransit;
      state.editingItems = d.items;
      state.editingSkuCartons = d.skuCartons;

      $('#beMainPane', mask).innerHTML = `
        <div class="receive-panel-head"><b>当前编辑：${esc(o.no)}</b><span class="receive-panel-hint">点击左侧或按 ↑ ↓ 键切换提货单</span></div>
        <div class="receive-card">
          <div class="receive-sec-head"><span class="receive-sec-title">提货单资料</span></div>
          <div class="ui-form-grid pickup-form-grid">
            <label class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>目标入库仓</span><select class="control" id="beTarget" ${isInTransit ? 'disabled' : ''}>${TARGET_WAREHOUSES.map(w => `<option value="${w}" ${d.target === w ? 'selected' : ''}>${w}</option>`).join('')}</select></label>
            <label class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>预计提货日期</span><input class="control" id="beExpected" type="date" value="${esc(d.expectedDate)}"></label>
            <label class="ui-field"><span class="ui-field__label"><em class="ui-field__required">*</em>服务商是否包提货</span><select class="control" id="bePack"><option value="" ${d.packVal === '' ? 'selected' : ''}>请选择</option><option value="1" ${d.packVal === '1' ? 'selected' : ''}>是</option><option value="0" ${d.packVal === '0' ? 'selected' : ''}>否</option></select></label>
            <label class="ui-field"><span class="ui-field__label">提货运费</span><div class="pickup-fee-wrap"><input class="control" id="beFee" type="number" min="0" step="0.01" value="${isPack ? '' : esc(d.pickupFee)}" placeholder="${isPack ? '包提货无需填写运费' : '请输入提货运费'}" ${isPack ? 'disabled' : ''}><span class="pickup-fee-unit">元</span></div></label>
            <label class="ui-field" style="grid-column:span 2"><span class="ui-field__label">备注</span><input class="control" id="beRemark" maxlength="200" value="${esc(d.remark)}" placeholder="最多 200 字"></label>
          </div>
        </div>
        <div class="receive-card">
          <div class="receive-sec-head"><span class="receive-sec-title">提货明细</span>${isInTransit ? '' : '<div class="pickup-toolbar-actions"><button class="btn" id="bePickNoPlanBtn" type="button">新建提货</button><span class="col-help-icon" tabindex="0" data-tooltip="用于添加未关联发货计划的补提 SKU（如清库、凑重或呆滞尾货），支持直接选择商品并指定归属团队与提货仓。" aria-label="新建提货说明">?</span></div>'}</div>
          <div class="pickup-items-wrap">${itemsTable(d.items, { lockStructure: isInTransit })}</div>
        </div>`;

      const markDirty = () => { d.dirty = true; renderNav(); renderFooter(); };
      if ($('#bePickNoPlanBtn', mask)) $('#bePickNoPlanBtn', mask).onclick = () => openNoPlanPicker(mask, () => { markDirty(); renderMain(); });
      $('#beTarget', mask).onchange = e => { d.target = e.target.value; markDirty(); };
      $('#beExpected', mask).onchange = e => { d.expectedDate = e.target.value; markDirty(); };
      $('#bePack', mask).onchange = e => {
        d.packVal = e.target.value;
        const feeEl = $('#beFee', mask);
        const pack = d.packVal === '1';
        feeEl.disabled = pack;
        if (pack) { d.pickupFee = ''; feeEl.value = ''; feeEl.placeholder = '包提货无需填写运费'; }
        else feeEl.placeholder = '请输入提货运费';
        markDirty();
      };
      $('#beFee', mask).oninput = e => { d.pickupFee = e.target.value; markDirty(); };
      $('#beRemark', mask).oninput = e => { d.remark = e.target.value; markDirty(); };

      const wrap = $('.pickup-items-wrap', mask);
      $$('.batch-fill-trigger', wrap).forEach(btn => btn.onclick = ev => {
        ev.stopPropagation();
        openBatchColPopover(btn, btn.dataset.batchCol, mask, () => { markDirty(); renderMain(); });
      });
      $$('.editor-qty', wrap).forEach((inp, n) => inp.oninput = ev => {
        const raw = ev.target.value.trim();
        const v = raw === '' ? 0 : Math.max(0, Math.round(Number(raw) || 0));
        d.items[n].actualQty = v;
        inp.classList.toggle('is-missing', !(v > 0));
        markDirty();
      });
      $$('.editor-cartons', wrap).forEach(inp => inp.oninput = ev => {
        const sku = inp.dataset.skuCartons;
        const raw = ev.target.value.trim();
        const v = raw === '' ? 0 : Math.max(0, Math.round(Number(raw) || 0));
        d.skuCartons[sku] = v;
        $$('.editor-cartons', wrap).forEach(other => {
          if (other !== inp && other.dataset.skuCartons === sku) other.value = raw;
          if (other.dataset.skuCartons === sku) other.classList.toggle('is-missing', !(v >= 1));
        });
        markDirty();
      });
      $$('.editor-team', wrap).forEach(sel => sel.onchange = ev => {
        d.items[Number(sel.dataset.idx)].team = ev.target.value;
        sel.classList.toggle('is-missing', !ev.target.value);
        markDirty();
      });
      $$('.editor-wh', wrap).forEach(sel => sel.onchange = ev => {
        const idx = Number(sel.dataset.idx);
        d.items[idx].pickupWarehouse = ev.target.value;
        d.items[idx].key = itemKey(d.items[idx].planNo, d.items[idx].pickupWarehouse, d.items[idx].sku);
        sel.classList.toggle('is-missing', !ev.target.value);
        markDirty();
      });
      $$('.remove', wrap).forEach((b, n) => b.onclick = () => {
        if (d.items.length <= 1) return toast('至少保留 1 条提货明细');
        d.items.splice(n, 1);
        markDirty();
        renderMain();
      });
    };

    const onKey = e => {
      if (!document.body.contains(mask)) { document.removeEventListener('keydown', onKey); return; }
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName || '')) return;
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      const idx = orderList.findIndex(x => x.id === activeId);
      const nextIdx = e.key === 'ArrowDown' ? Math.min(orderList.length - 1, idx + 1) : Math.max(0, idx - 1);
      if (nextIdx !== idx) {
        activeId = orderList[nextIdx].id;
        renderMain();
        renderNav();
        renderFooter();
      }
    };
    document.addEventListener('keydown', onKey);

    renderMain();
    renderNav();
    renderFooter();

    const validateAllOrders = () => {
      for (const o of orderList) {
        const d = draftMap.get(o.id);
        const focusOrder = () => { activeId = o.id; renderMain(); renderNav(); renderFooter(); };
        if (!d.expectedDate) { focusOrder(); toast(`${o.no} 请选择预计提货日期`); return false; }
        if (d.packVal !== '1' && d.packVal !== '0') { focusOrder(); toast(`${o.no} 请选择服务商是否包提货`); return false; }
        if (d.packVal === '0' && d.pickupFee !== '' && (!Number.isFinite(Number(d.pickupFee)) || Number(d.pickupFee) < 0)) {
          focusOrder(); toast(`${o.no} 提货运费不能为负数`); return false;
        }
        if (!d.items.length) { focusOrder(); toast(`${o.no} 请至少添加 1 条提货明细`); return false; }
        const badTeamIdx = d.items.findIndex(i => !String(i.team || '').trim());
        if (badTeamIdx !== -1) { focusOrder(); toast(`${o.no} 第 ${badTeamIdx + 1} 行【团队】为必填项`); return false; }
        const badWhIdx = d.items.findIndex(i => !String(i.pickupWarehouse || '').trim());
        if (badWhIdx !== -1) { focusOrder(); toast(`${o.no} 第 ${badWhIdx + 1} 行【提货仓】为必填项`); return false; }
        if (d.items.some(i => !(getEffectiveQty(i) > 0))) {
          focusOrder(); toast(`${o.no} 存在实际提货量无效的明细`); return false;
        }
        if (d.items.some(i => {
          const sc = d.skuCartons && d.skuCartons[i.sku];
          return sc !== undefined && (!Number.isInteger(Number(sc)) || Number(sc) < 1);
        })) {
          focusOrder(); toast(`${o.no} 存在无效箱数（须为大于等于 1 的整数）`); return false;
        }
      }
      return true;
    };

    const persistOrders = targetStatus => {
      orderList.forEach(o => {
        const d = draftMap.get(o.id);
        const providerPickup = d.packVal === '1';
        const pickupFee = providerPickup ? 0 : (d.pickupFee === '' ? 0 : Number(d.pickupFee));
        const items = d.items.map(i => makeItem(i));
        const skuCartons = { ...d.skuCartons };
        const nextStatus = targetStatus;
        if (isNew) {
          const newOrder = makeOrder({
            id: Date.now(),
            no: nextNo(),
            status: nextStatus,
            target: d.target,
            expectedDate: d.expectedDate,
            providerPickup,
            pickupFee,
            remark: d.remark.trim(),
            creator: 'Admin',
            createdAt: NOW,
            items,
            skuCartons,
            logs: [{ type: '新增', content: `${nextStatus === '提货中' ? '创建并提交进入「提货中」' : '创建待备货确认'}，涉及 ${orderWarehouses({ items }).join('、')} 共 ${sum(items, 'planQty')} 件`, operator: 'Admin', time: NOW }]
          });
          orders.unshift(newOrder);
        } else {
          const changes = [];
          if (o.status !== nextStatus) changes.push(`单据状态：${o.status} → ${nextStatus}`);
          if ((o.target || DEFAULT_TARGET) !== d.target) changes.push(`目标入库仓：${o.target || DEFAULT_TARGET} → ${d.target}`);
          if ((o.expectedDate || '') !== (d.expectedDate || '')) changes.push(`预计提货日期：${o.expectedDate || '空'} → ${d.expectedDate || '空'}`);
          const oldPackTxt = o.providerPickup === true ? '是' : o.providerPickup === false ? '否' : '待选择';
          const newPackTxt = providerPickup ? '是' : '否';
          if (oldPackTxt !== newPackTxt) changes.push(`服务商是否包提货：${oldPackTxt} → ${newPackTxt}`);
          if (Number(o.pickupFee || 0) !== pickupFee) changes.push(`提货运费：¥${Number(o.pickupFee || 0)} → ¥${pickupFee}`);
          if ((o.remark || '') !== d.remark.trim()) changes.push(`备注：${o.remark || '空'} → ${d.remark.trim() || '空'}`);

          const oldItems = o.items || [];
          const maxLen = Math.max(oldItems.length, items.length);
          for (let idx = 0; idx < maxLen; idx++) {
            const oi = oldItems[idx];
            const ni = items[idx];
            if (!oi && ni) { changes.push(`新增明细 ${ni.sku}（${ni.pickupWarehouse} · 实际 ${getEffectiveQty(ni)} 件）`); continue; }
            if (oi && !ni) { changes.push(`移除明细 ${oi.sku}（${oi.pickupWarehouse}）`); continue; }
            if (oi.sku !== ni.sku) { changes.push(`明细第 ${idx + 1} 行：${oi.sku} → ${ni.sku}`); continue; }
            if ((oi.team || '') !== (ni.team || '')) changes.push(`${ni.sku} 团队：${oi.team || '空'} → ${ni.team || '空'}`);
            if ((oi.pickupWarehouse || '') !== (ni.pickupWarehouse || '')) changes.push(`${ni.sku} 提货仓：${oi.pickupWarehouse || '空'} → ${ni.pickupWarehouse || '空'}`);
            if (getEffectiveQty(oi) !== getEffectiveQty(ni)) changes.push(`${ni.sku} 实际提货量：${getEffectiveQty(oi)} → ${getEffectiveQty(ni)}`);
          }
          const allSkus = [...new Set([...oldItems.map(i => i.sku), ...items.map(i => i.sku)])];
          allSkus.forEach(sku => {
            const oldC = getOrderSkuCarton(o, sku);
            const newC = getOrderSkuCarton({ items, skuCartons }, sku);
            if (oldC !== newC) changes.push(`${sku} 箱数：${oldC} → ${newC}`);
          });

          Object.assign(o, {
            target: d.target,
            expectedDate: d.expectedDate,
            providerPickup,
            pickupFee,
            remark: d.remark.trim(),
            items,
            skuCartons,
            status: nextStatus
          });
          o.logs.unshift({
            type: '编辑',
            content: changes.length ? changes.join('；') : `${orderList.length > 1 ? '批量编辑' : '保存'}提货单（无字段变更）`,
            operator: 'Admin',
            time: NOW
          });
        }
      });
      saveOrdersToBridge();
      mask.remove();
      if (isNew) state.page = 1;
      render();
      if (targetStatus === '待备货确认') toast(orderList.length === 1 ? '待备货确认已保存' : `已保存 ${orderList.length} 张提货单待备货确认`);
      else toast(orderList.length === 1 ? '提货单已提交，进入「提货中」' : `已提交 ${orderList.length} 张提货单进入「提货中」`);
    };

    $('#beDraftBtn', mask).onclick = () => {
      if (!validateAllOrders()) return;
      persistOrders('待备货确认');
    };

    $('#beSubmitBtn', mask).onclick = () => {
      if (!validateAllOrders()) return;
      const totalItems = orderList.reduce((n, o) => n + (draftMap.get(o.id).items || []).length, 0);
      const totalActual = orderList.reduce((n, o) => n + (draftMap.get(o.id).items || []).reduce((m, i) => m + getEffectiveQty(i), 0), 0);
      const totalCartons = orderList.reduce((n, o) => {
        const d = draftMap.get(o.id);
        return n + calcOrderTotalCartons({ items: d.items || [], skuCartons: d.skuCartons });
      }, 0);
      const nosText = orderList.map(o => o.no).slice(0, 3).join('、') + (orderList.length > 3 ? ` 等 ${orderList.length} 张` : '');
      confirmAction({
        title: orderList.length === 1 ? '提交提货单确认' : '批量提交提货单确认',
        message: isNew ? '确认创建并提交提货单进入「提货中」吗？' : orderList.length === 1 ? `确认提交提货单 ${orderList[0].no} 并进入「提货中」吗？` : `确认提交已选的 ${orderList.length} 张提货单（${nosText}）并进入「提货中」吗？`,
        subMessage: `共涉及 ${totalItems} 条明细、实际提货 ${totalActual} 件（${totalCartons} 箱），提交后将进入/保持「提货中」提货发运流程。`,
        type: 'warning',
        confirmText: '确认提交',
        confirmType: 'primary',
        onConfirm: () => persistOrders('提货中')
      });
    };
  }

  function batchEditOrders() {
    const selected = [...state.selected].map(id => orders.find(o => o.id === id)).filter(Boolean);
    const targets = selected.filter(o => o.status === '待备货确认' || o.status === '提货中');
    if (!targets.length) return toast('请先勾选「待备货确认」或「提货中」状态的提货单');
    if (targets.length < selected.length) toast(`已自动过滤 ${selected.length - targets.length} 张不可编辑状态的提货单`);
    openBatchEditModal(targets);
  }

  function batchReceiveOrders() {
    const selected = [...state.selected].map(id => orders.find(o => o.id === id)).filter(Boolean);
    const targets = selected.filter(o => (o.status === '提货中' || o.status === '部分入库') && (o.items || []).some(i => Number(i.receivedQty || 0) < getEffectiveQty(i)));
    if (!targets.length) return toast('请先勾选「提货中」或「部分入库」状态的提货单');
    if (targets.length < selected.length) {
      toast(`已自动过滤 ${selected.length - targets.length} 张非可签收状态的提货单`);
    }
    openReceive(targets, { isBatch: true });
  }

  function batchCompleteOrders() {
    const selected = [...state.selected].map(id => orders.find(o => o.id === id)).filter(Boolean);
    const targets = selected.filter(o => o.status === '部分入库');
    if (!targets.length) return toast('请先勾选「部分入库」状态的提货单');
    if (targets.length < selected.length) {
      toast(`已自动过滤 ${selected.length - targets.length} 张非「部分入库」状态的提货单`);
    }
    openComplete(targets);
  }

  $('#newBtn').onclick = () => openEditor();
  if ($('#batchEditBtn')) $('#batchEditBtn').onclick = batchEditOrders;
  if ($('#batchSubmitBtn')) $('#batchSubmitBtn').onclick = batchSubmitOrders;
  if ($('#batchReceiveBtn')) $('#batchReceiveBtn').onclick = batchReceiveOrders;
  if ($('#batchCompleteBtn')) $('#batchCompleteBtn').onclick = batchCompleteOrders;
  if ($('#batchVoidBtn')) $('#batchVoidBtn').onclick = batchVoidOrders;
  if ($('#colConfigBtn')) $('#colConfigBtn').onclick = openColumnConfigDrawer;
  $('#searchBtn').onclick = () => {
    if (($('#startDate').value && !$('#endDate').value) || (!$('#startDate').value && $('#endDate').value)) return toast('请选择完整的时间范围');
    if ($('#startDate').value && $('#endDate').value && $('#startDate').value > $('#endDate').value) return toast('开始日期不能晚于结束日期');
    state.page = 1;
    const hasDetailQuery =
      (['planNo', 'fbaNo', 'shipNo'].includes($('#codeType').value) && split($('#codeText').value).length > 0) ||
      Boolean($('#skuText').value.trim()) ||
      Boolean($('#nameQuery') && $('#nameQuery').value.trim()) ||
      multiState.sourceWarehouse.size > 0 ||
      multiState.team.size > 0;
    if (hasDetailQuery) {
      filtered().forEach(o => state.expanded.add(o.id));
    }
    render();
    toast('查询完成');
  };
  [$('#codeText'), $('#skuText'), $('#nameQuery'), $('#remarkQuery')].filter(Boolean).forEach(inp => {
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#searchBtn').click(); } });
  });
  $('#resetBtn').onclick = () => {
    $$('#queryGrid input:not([type="checkbox"])').forEach(i => i.value = '');
    $$('#queryGrid select').forEach(s => s.selectedIndex = 0);
    Object.values(multiState).forEach(s => s.clear());
    multiInstances.forEach(m => m.sync());
    state.status = '全部';
    state.expanded.clear();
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
  function exportPickupOrders() {
    const list = filtered();
    if (!list.length) return toast('当前筛选条件下暂无可导出的提货单');
    const pCols = colConfig.visibleParent();
    const cCols = colConfig.visibleChild();
    const isManualCompleted = o => o.status === '已完成' && (Boolean(o.manualCompleted) || (o.logs || []).some(l => String(l.content || '').includes('手动完结')));

    const headers = [];
    pCols.forEach(p => {
      if (p.key === 'number') headers.push('提货单号', '单据状态', '完结方式');
      else headers.push(p.label);
    });
    cCols.forEach(c => headers.push(c.label));

    const csvEscape = v => {
      const s = String(v == null ? '' : v);
      return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };

    const rows = [headers.map(csvEscape).join(',')];
    let detailRowCount = 0;

    list.forEach(o => {
      const planTotal = sum(o.items, 'planQty');
      const actualTotal = (o.items || []).reduce((n, i) => n + getEffectiveQty(i), 0);
      const recvTotal = sum(o.items, 'receivedQty');
      const cartonsTotal = calcOrderTotalCartons(o);
      const skuTotals = new Map();
      (o.items || []).forEach(it => skuTotals.set(it.sku, (skuTotals.get(it.sku) || 0) + getEffectiveQty(it)));

      const pVals = [];
      pCols.forEach(p => {
        if (p.key === 'number') {
          pVals.push(o.no, o.status, isManualCompleted(o) ? '手动完结' : (o.status === '已完成' ? '正常完结' : '—'));
        } else if (p.key === 'target') pVals.push(o.target || DEFAULT_TARGET);
        else if (p.key === 'planQtyTotal') pVals.push(planTotal);
        else if (p.key === 'actualQtyTotal') pVals.push(actualTotal);
        else if (p.key === 'receivedQtyTotal') pVals.push(recvTotal);
        else if (p.key === 'cartonsTotal') pVals.push(cartonsTotal);
        else if (p.key === 'expectedDate') pVals.push(o.expectedDate || '—');
        else if (p.key === 'providerPickup') pVals.push(o.providerPickup === true ? '是' : o.providerPickup === false ? '否' : '待选择');
        else if (p.key === 'pickupFee') pVals.push(o.pickupFee != null && Number(o.pickupFee) > 0 ? Number(o.pickupFee).toFixed(2) : '0.00');
        else if (p.key === 'remark') pVals.push(o.remark || '');
        else if (p.key === 'creator') pVals.push(o.creator || '—');
        else if (p.key === 'createdAt') pVals.push(o.createdAt || '—');
        else pVals.push('—');
      });

      const items = (o.items && o.items.length) ? o.items : [null];
      items.forEach(it => {
        detailRowCount += 1;
        const cVals = cCols.map(c => {
          if (!it) return '—';
          const effQty = getEffectiveQty(it);
          switch (c.key) {
            case 'sku': return it.sku || '';
            case 'lingxingSku': return it.lingxingSku || '—';
            case 'supplierSku': return it.supplierSku || '—';
            case 'productName': return it.name || '';
            case 'fnsku': return it.fnsku || '—';
            case 'planNo': return it.isNoPlan || !it.planNo ? '无计划补提' : it.planNo;
            case 'team': return it.team || '—';
            case 'fbaShipmentNo': return it.isNoPlan || !it.planNo ? '—' : (it.fbaShipmentNo || '—');
            case 'opsOwner': return it.opsOwner || '—';
            case 'productUnit': return getItemUnit(it);
            case 'identificationCode': return getItemIdentificationCode(it);
            case 'planShipQty': return Number(it.planShipQty || 0);
            case 'pickupWarehouse': return it.pickupWarehouse || '—';
            case 'supplierName': return getWarehouseSupplierName(it.pickupWarehouse);
            case 'planQty': return it.isNoPlan || !it.planNo ? '—' : Number(it.planQty || 0);
            case 'actualQty': return effQty;
            case 'skuTotalQty': return Number(skuTotals.get(it.sku) || effQty || 0);
            case 'boxQty': return Number(getSkuBoxQty(it.sku));
            case 'cartons': return getOrderSkuCarton(o, it.sku);
            case 'receivedQty': return Number(it.receivedQty || 0);
            case 'diffQty': return Math.max(0, effQty - Number(it.receivedQty || 0));
            case 'platform': return it.platform || '—';
            case 'store': return it.store || '—';
            case 'shipmentOrderNo': return it.shipmentOrderNo || '待生成';
            case 'country': return it.country || '—';
            case 'planRemark': return it.planRemark || '—';
            case 'destWarehouse': return it.shipmentOrderNo ? (it.destWarehouse || '—') : '—';
            default: return it[c.key] || '—';
          }
        });
        rows.push([...pVals, ...cVals].map(csvEscape).join(','));
      });
    });

    const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '');
    a.href = url;
    a.download = `提货单明细_${stamp}.csv`;
    a.style.display = 'none';
    document.body.append(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1000);
    toast(`已导出 ${list.length} 张提货单（共 ${detailRowCount} 行明细）`);
  }

  $('#exportBtn').onclick = exportPickupOrders;

  window.addEventListener('storage', e => {
    if (e.key === BRIDGE_KEY) {
      initMultiSelect('#sourceWarehouseMulti', PICKUP_WAREHOUSES, multiState.sourceWarehouse, '请选择提货仓');
      initMultiSelect('#teamMulti', TEAMS, multiState.team, '请选择团队');
      initMultiSelect('#creatorMulti', ['系统自动', 'Admin', '张敏', '李晨'], multiState.creator, '请选择创建人');
      syncWithV2Bridge();
      render();
    }
  });

  initMultiSelect('#sourceWarehouseMulti', PICKUP_WAREHOUSES, multiState.sourceWarehouse, '请选择提货仓');
  initMultiSelect('#teamMulti', TEAMS, multiState.team, '请选择团队');
  initMultiSelect('#creatorMulti', ['系统自动', 'Admin', '张敏', '李晨'], multiState.creator, '请选择创建人');
  syncWithV2Bridge();
  try {
    const urlPickupNo = new URLSearchParams(window.location.search || '').get('pickupNo');
    if (urlPickupNo && urlPickupNo.trim()) {
      const codeTypeEl = $('#codeType');
      const codeTextEl = $('#codeText');
      if (codeTypeEl) codeTypeEl.value = 'no';
      if (codeTextEl) codeTextEl.value = urlPickupNo.trim();
      state.tab = 'all';
      $$('#statusTabs .tab').forEach(t => t.classList.toggle('active', t.dataset.tab === 'all'));
    }
  } catch {}
  render();
  layoutQuery();
  window.addEventListener('resize', layoutQuery);
})();
