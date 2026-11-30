/* 发货计划 V2：严格对齐测试环境（68 列表格、18 项查询、状态 Tab、操作按钮、行内编辑与新建弹窗） */
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));

  const STATUS_META = {
    pending_confirm: { label: '待确认' },
    pending_fba_create: { label: '待创建货件' },
    pending_review: { label: '待复核' },
    pending_shipping_order: { label: '待生成发货单' },
    pending_ship: { label: '待发货' },
    pending_arrival: { label: '待到齐' },
    completed: { label: '已完成' },
    void: { label: '已作废' }
  };

  const OPTIONS = {
    pickupWarehouses: ['常州市佳士精密工业有限公司仓库', '深圳市摩仕达焊接设备有限公司仓库', '坪山石井本地仓'],
    shipWarehouses: ['跨跃猫物流仓'],
    destWarehouses: ['跨跃猫美西一件代发仓 纽约仓', 'ONT8-美西FBA仓', 'LGB8-美西FBA仓', 'DE-法兰克福海外仓', 'UK-曼彻斯特海外仓', '坪山石井本地仓'],
    providers: ['跨越猫头程', '森鸿物流', '美森快船专送', 'UPS官方物流', 'DHL国际快递', '中远海运头程'],
    planOwners: ['Admin', '毛粤风', '王方圆', '陈晓', '林思雨', '李明'],
    shipMethods: ['本地仓发货'],
    transportModes: ['海派（6000）', '海卡（6000）', '空派（5000）', '快递（8000）', '铁运（5000）', '卡航（5000）', '一件代发（8000）'],
    platforms: ['亚马逊', '沃尔玛', 'Ozon', 'Shopify', 'TikTok'],
    countries: ['US', 'DE', 'UK', 'CA', 'JP', 'RU'],
    stores: ['ARCCAPTAIN_US', 'ARCCAPTAIN_DE', 'ARCCAPTAIN_UK', 'WEM_Walmart_US', 'Ozon_Direct', 'B端独立站'],
    teams: ['刘绎天', '亚马逊团队', 'Jasic团队', '欧洲运营组', '北美大件组'],
    creators: ['Admin', '毛粤风', '王方圆', '陈晓', '系统']
  };

  /* 列表列定义（支持列配置显隐与非固定列拖拽排序） */
  const COLUMNS = [
    { key: '_check', label: '', fixed: 'left-0', system: true },
    { key: 'sku', label: 'SKU', fixed: 'left-1', locked: true },
    { key: 'lingxingSku', label: '领星SKU', fixed: 'left-2', locked: true },
    { key: 'planNo', label: '发货计划', fixed: 'left-3', locked: true },
    { key: 'productName', label: '品名' },
    { key: 'asin', label: 'ASIN' },
    { key: 'fnsku', label: 'FNSKU' },
    { key: 'team', label: '团队' },
    { key: 'platform', label: '平台' },
    { key: 'store', label: '店铺' },
    { key: 'country', label: '国家' },
    { key: 'planShipQty', label: '计划发货数量', editable: 'number' },
    { key: 'teamOwner', label: '团队负责人' },
    { key: 'opsOwner', label: '运营负责人' },
    { key: 'fbaShipmentNo', label: 'FBA 货件号' },
    { key: 'fbaRefId', label: 'FBA 货件名称' },
    { key: 'remark', label: '备注' },
    { key: 'pickupWarehouse', label: '提货仓' },
    { key: 'pickupOrderNo', label: '提货单号' },
    { key: 'shippingOrderNo', label: '发货单号' },
    { key: 'shipWarehouse', label: '发货仓', editable: 'select', options: 'shipWarehouses' },
    { key: 'destWarehouse', label: '目的地仓', editable: 'select', options: 'destWarehouses' },
    { key: 'shipMethod', label: '发货方式', editable: 'select', options: 'shipMethods' },
    { key: 'provider', label: '头程服务商' },
    { key: 'transportMode', label: '运输方式', editable: 'select', options: 'transportModes', allowEmpty: true },
    { key: 'channel', label: '物流渠道' },
    { key: 'cartons', label: '箱数' },
    { key: 'volume', label: '体积(m³)' },
    { key: 'volWeight', label: '体积重(kg)' },
    { key: 'estDays', label: '预计物流时效(天)', editable: 'number' },
    { key: 'estShipDate', label: '预计发货日期', editable: 'date' },
    { key: 'estArrivalDate', label: '期望到货日期', editable: 'date' },
    { key: 'totalGrossWeight', label: '总毛重(kg)' },
    { key: 'totalVolume', label: '总体积(m³)' },
    { key: 'totalVolWeight', label: '总体积重(kg)' },
    { key: 'planDiff', label: '计划差额' },
    { key: 'createdAt', label: '创建时间' },
    { key: 'updatedAt', label: '修改时间' },
    { key: 'creator', label: '创建人' },
    { key: 'boxSpec', label: '箱规' },
    { key: 'boxWeight', label: '箱规重量(kg)' },
    { key: 'boxQty', label: '箱规数量' },
    { key: 'planDeliveryDate', label: '计划交货日期' },
    { key: 'expectedDeliveryDate', label: '期望交货日期' },
    { key: '_action', label: '操作', fixed: 'right', system: true }
  ];

  const COL_DEFS = COLUMNS.filter(c => !c.system);
  const DEFAULT_COL_KEYS = COL_DEFS.map(c => c.key);
  const COL_STORAGE_KEY = 'shipment-plan-v2-column-config';
  const COL_CONFIG_VERSION = 7;

  function normalizeColKeys(keys, mergeMissing) {
    const available = DEFAULT_COL_KEYS;
    const valid = Array.isArray(keys)
      ? keys.filter((key, idx) => available.includes(key) && keys.indexOf(key) === idx)
      : [...available];
    if (Array.isArray(keys) && mergeMissing) {
      DEFAULT_COL_KEYS.forEach(key => {
        if (valid.includes(key)) return;
        const prev = [...DEFAULT_COL_KEYS.slice(0, DEFAULT_COL_KEYS.indexOf(key))].reverse().find(k => valid.includes(k));
        if (prev) valid.splice(valid.indexOf(prev) + 1, 0, key);
        else valid.unshift(key);
      });
    }
    const locked = COL_DEFS.filter(c => c.locked).map(c => c.key);
    return [...locked, ...valid.filter(k => !locked.includes(k))];
  }

  function loadSavedColKeys() {
    try {
      const saved = JSON.parse(localStorage.getItem(COL_STORAGE_KEY) || '{}');
      if ((Number(saved.version) || 0) < COL_CONFIG_VERSION) {
        return [...DEFAULT_COL_KEYS];
      }
      return normalizeColKeys(saved.keys, false);
    } catch {
      return [...DEFAULT_COL_KEYS];
    }
  }

  const rows = [
    {
      id: 1, sku: 'DD123456', thumbColor: '#2563eb', thumbText: 'DD', linked: true,
      planNo: 'SP2611060001', lingxingSku: 'DD123456', productName: '测试-DD123456', model: '型号-DD123456',
      cat1: '通用', cat2: '通用', saleType: '常规', fnsku: '-', sellerSku: 'SL-DD123456', asin: 'B0DD123456',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '刘绎天', teamOwner: '刘绎天', opsOwner: '毛粤风',
      pickupWarehouse: [{ warehouse: '坪山石井本地仓', qty: 16 }, { warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 10 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: '跨跃猫美西一件代发仓 纽约仓', destType: '海外仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '美森限时达', boxNo: 'BOX-001',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-08', estArrivalDate: '2026-11-26',
      planShipQty: 26, remark: '旺季海外仓补货', estUnitPrice: 12.5,
      boxSpec: '1716.00*1716.00*1716.00', boxWeight: 18.5, boxQty: 13, supplierCode: 'SUP-DD-01',
      planPurchaseQty: 30, planDeliveryDate: '2026-11-05', demandGap: 26, suggestedOrderQty: 30, expectedDeliveryDate: '2026-11-25',
      platformInStock: 120, platformInTransit: 40, overseasInStock: 85, overseasPendingShip: 10, overseasInTransit: 20,
      localInStock: 60, localPendingShip: 5, poTotal: 30, poInTransit: 10, supplierInStock: 15, supplierInProd: 20,
      purchaseNo: 'PO2226110630006', shippingOrderNo: 'DN20260808001', fbaShipmentNo: 'FBA18XYZ001', fbaRefId: 'REF-88210',
      status: 'pending_ship', createdAt: '2026-11-06 15:56:18', updatedAt: '2026-11-06 16:12:05', creator: 'Admin'
    },
    {
      id: 2, sku: 'KK123456', thumbColor: '#7c3aed', thumbText: 'KK', linked: false,
      planNo: 'SP2611060002', lingxingSku: 'KK123456', productName: '测试-KK123456', model: '型号-KK123456',
      cat1: '通用', cat2: '通用', saleType: '常规', fnsku: 'X003KK1234', sellerSku: 'SL-KK123456', asin: 'B0KK123456',
      store: 'WEM_Walmart_US', platform: '沃尔玛', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: 'BOX-002',
      transportMode: '海卡（6000）', estDays: 16, estShipDate: '2026-11-10', estArrivalDate: '2026-11-26',
      planShipQty: 40, remark: '沃尔玛常规补货', estUnitPrice: 11.0,
      boxSpec: '60.00*45.00*40.00', boxWeight: 14.2, boxQty: 10, supplierCode: 'SUP-KK-02',
      planPurchaseQty: 40, planDeliveryDate: '2026-11-07', demandGap: 40, suggestedOrderQty: 40, expectedDeliveryDate: '2026-11-26',
      platformInStock: 90, platformInTransit: 20, overseasInStock: 30, overseasPendingShip: 0, overseasInTransit: 15,
      localInStock: 100, localPendingShip: 12, poTotal: 40, poInTransit: 0, supplierInStock: 30, supplierInProd: 0,
      purchaseNo: 'PO2226110630009', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: 'pending_confirm', createdAt: '2026-11-06 14:20:00', updatedAt: '2026-11-06 14:20:00', creator: '王方圆'
    },
    {
      id: 3, sku: 'FF123456', thumbColor: '#ea580c', thumbText: 'FF', linked: false,
      planNo: 'SP2611040001', lingxingSku: 'FF123456', productName: '测试-FF123456', model: '型号-FF123456',
      cat1: '通用', cat2: '通用', saleType: '常规', fnsku: 'X003FF1234', sellerSku: 'SL-FF123456', asin: 'B0FF123456',
      store: 'ARCCAPTAIN_DE', platform: '亚马逊', country: 'DE', team: '欧洲运营组', teamOwner: '陈晓', opsOwner: '林思雨',
      pickupWarehouse: '常州市佳士精密工业有限公司仓库', shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'DE-法兰克福海外仓', destType: '海外仓', shipMethod: '工厂直发',
      provider: '森鸿物流', providerSub: 'SH-EU', channel: '欧洲空派专线', boxNo: 'BOX-003',
      transportMode: '空派（5000）', estDays: 9, estShipDate: '2026-11-05', estArrivalDate: '2026-11-14',
      planShipQty: 60, remark: '德国仓急单补货', estUnitPrice: 28.5,
      boxSpec: '55.00*42.00*38.00', boxWeight: 16.0, boxQty: 12, supplierCode: 'SUP-FF-03',
      planPurchaseQty: 60, planDeliveryDate: '2026-11-04', demandGap: 55, suggestedOrderQty: 60, expectedDeliveryDate: '2026-11-15',
      platformInStock: 45, platformInTransit: 10, overseasInStock: 22, overseasPendingShip: 4, overseasInTransit: 30,
      localInStock: 80, localPendingShip: 10, poTotal: 60, poInTransit: 20, supplierInStock: 10, supplierInProd: 25,
      purchaseNo: 'PO2226110430012', shippingOrderNo: 'DN20260808002', fbaShipmentNo: 'FBA18XYZ003', fbaRefId: 'REF-88219',
      status: 'completed', createdAt: '2026-11-04 11:12:30', updatedAt: '2026-11-05 18:45:10', creator: '陈晓'
    },
    {
      id: 4, sku: 'EE123456', thumbColor: '#16a34a', thumbText: 'EE', linked: false,
      planNo: 'SP2611040002', lingxingSku: 'EE123456', productName: '测试-EE123456', model: '型号-EE123456',
      cat1: '通用', cat2: '通用', saleType: '常规', fnsku: '-', sellerSku: 'SL-EE123456', asin: 'B0EE123456',
      store: 'Ozon_Direct', platform: 'Ozon', country: 'RU', team: 'Jasic团队', teamOwner: '李明', opsOwner: '李明',
      pickupWarehouse: '坪山石井本地仓', shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'UK-曼彻斯特海外仓', destType: '海外仓', shipMethod: '本地仓发货',
      provider: 'UPS官方物流', providerSub: 'UPS-EXP', channel: 'UPS红单快递', boxNo: 'BOX-004',
      transportMode: '快递（8000）', estDays: 7, estShipDate: '2026-11-05', estArrivalDate: '2026-11-12',
      planShipQty: 24, remark: '测试计划，已作废', estUnitPrice: 36.0,
      boxSpec: '50.00*40.00*35.00', boxWeight: 12.0, boxQty: 8, supplierCode: 'SUP-EE-04',
      planPurchaseQty: 24, planDeliveryDate: '2026-11-03', demandGap: 24, suggestedOrderQty: 24, expectedDeliveryDate: '2026-11-12',
      platformInStock: 18, platformInTransit: 0, overseasInStock: 12, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 40, localPendingShip: 0, poTotal: 24, poInTransit: 0, supplierInStock: 8, supplierInProd: 0,
      purchaseNo: 'PO2226110430015', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: 'void', createdAt: '2026-11-04 09:30:15', updatedAt: '2026-11-04 10:05:22', creator: 'Admin'
    },
    {
      id: 5, sku: 'TEST-LINK-INV-BATCH-OK', thumbColor: '', thumbText: '无图', linked: false,
      planNo: 'SP2611040003', lingxingSku: 'TEST-BATCH-OK', productName: '-', model: '-',
      cat1: '通用', cat2: '通用', saleType: '0', fnsku: '-', sellerSku: '-', asin: '-',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: 'Admin',
      pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'LGB8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: '',
      transportMode: '卡航（5000）', estDays: 20, estShipDate: '2026-11-12', estArrivalDate: '2026-12-02',
      planShipQty: 2, remark: '', estUnitPrice: 10.0,
      boxSpec: '40.00*30.00*30.00', boxWeight: 8.0, boxQty: 2, supplierCode: 'SUP-TEST-05',
      planPurchaseQty: 0, planDeliveryDate: '2026-11-10', demandGap: 2, suggestedOrderQty: 2, expectedDeliveryDate: '2026-12-02',
      platformInStock: 0, platformInTransit: 0, overseasInStock: 0, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 10, localPendingShip: 0, poTotal: 0, poInTransit: 0, supplierInStock: 0, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: 'pending_fba_create', createdAt: '2026-11-04 08:15:00', updatedAt: '2026-11-04 08:15:00', creator: 'Admin'
    },
    {
      id: 6, sku: 'ARC-MIG200-US', thumbColor: '#0284c7', thumbText: 'MI', linked: true,
      planNo: 'SP2611050001', lingxingSku: 'ARC-MIG200-US', productName: '逆变焊机 MIG200', model: 'MIG200',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004MIG200', sellerSku: 'SL-MIG200 / B09MIG200', asin: 'B09MIG200',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 20 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '工厂直发',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: '',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-12', estArrivalDate: '2026-11-28',
      planShipQty: 20, remark: 'FBA按整箱建单少了2件，待复核确认', estUnitPrice: 45.0,
      boxSpec: '60.00*45.00*40.00', boxWeight: 18.0, boxQty: 10, supplierCode: 'SUP-MIG-01',
      planPurchaseQty: 20, planDeliveryDate: '2026-11-09', demandGap: 20, suggestedOrderQty: 20, expectedDeliveryDate: '2026-11-28',
      platformInStock: 30, platformInTransit: 20, overseasInStock: 10, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 60, localPendingShip: 0, poTotal: 20, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: 'FBA18XYZ009', fbaRefId: 'US-MIG200-ONT8',
      fbaLinkCount: 1, fbaLinkDeclaredQty: 18, planDiffOverride: -2,
      status: 'pending_review', createdAt: '2026-11-05 10:15:00', updatedAt: '2026-11-05 11:20:00', creator: '王方圆'
    },
    {
      id: 7, sku: '153US0000031', thumbColor: '#059669', thumbText: '焊丝', linked: true,
      planNo: 'SP2611050002', lingxingSku: '153US0000031', productName: '不锈钢焊丝', model: 'ER308L',
      cat1: '焊材', cat2: '耗材', saleType: '常规', fnsku: '-', sellerSku: 'SL-15331', asin: '-',
      store: 'WEM_Walmart_US', platform: '沃尔玛', country: 'US', team: '北美大件组', teamOwner: '毛粤风', opsOwner: '毛粤风',
      pickupWarehouse: [{ warehouse: '坪山石井本地仓', qty: 24 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: '跨跃猫美西一件代发仓 纽约仓', destType: '海外仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '美森限时达', boxNo: 'BOX-009',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-07', estArrivalDate: '2026-11-25',
      planShipQty: 24, remark: '发货单已发出，部分入库中', estUnitPrice: 14.0,
      boxSpec: '44.00*44.00*32.00', boxWeight: 12.0, boxQty: 12, supplierCode: 'SUP-153-31',
      planPurchaseQty: 24, planDeliveryDate: '2026-11-05', demandGap: 24, suggestedOrderQty: 24, expectedDeliveryDate: '2026-11-25',
      platformInStock: 20, platformInTransit: 24, overseasInStock: 12, overseasPendingShip: 0, overseasInTransit: 12,
      localInStock: 50, localPendingShip: 0, poTotal: 24, poInTransit: 0, supplierInStock: 0, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: 'DN20260808004', fbaShipmentNo: '', fbaRefId: '',
      status: 'pending_arrival', arrivalSubStatus: 'partial_received', createdAt: '2026-11-05 09:20:00', updatedAt: '2026-11-07 14:10:00', creator: '毛粤风'
    },
    {
      id: 8, sku: '153US0000024', thumbColor: '#d97706', thumbText: '配件', linked: true,
      planNo: 'SP2611050003', lingxingSku: '153US0000024', productName: '焊枪配件套装', model: 'WP-17',
      cat1: '配件', cat2: '常规', saleType: '常规', fnsku: '-', sellerSku: 'SL-15324', asin: '-',
      store: 'WEM_Walmart_US', platform: '沃尔玛', country: 'US', team: '北美大件组', teamOwner: '陈晓', opsOwner: '陈晓',
      pickupWarehouse: [{ warehouse: '常州市佳士精密工业有限公司仓库', qty: 30 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: '跨跃猫美西一件代发仓 纽约仓', destType: '海外仓', shipMethod: '工厂直发',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '美森限时达', boxNo: '',
      transportMode: '海卡（6000）', estDays: 18, estShipDate: '2026-11-15', estArrivalDate: '2026-12-03',
      planShipQty: 30, remark: '已确认待物流生成发货单', estUnitPrice: 9.5,
      boxSpec: '50.00*40.00*34.00', boxWeight: 10.5, boxQty: 15, supplierCode: 'SUP-153-24',
      planPurchaseQty: 30, planDeliveryDate: '2026-11-12', demandGap: 30, suggestedOrderQty: 30, expectedDeliveryDate: '2026-12-03',
      platformInStock: 10, platformInTransit: 0, overseasInStock: 8, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 45, localPendingShip: 0, poTotal: 30, poInTransit: 0, supplierInStock: 0, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: 'pending_shipping_order', createdAt: '2026-11-05 16:00:00', updatedAt: '2026-11-05 16:30:00', creator: '陈晓'
    },
    {
      id: 9, sku: 'ARC-MIG200-US', thumbColor: '#0284c7', thumbText: 'MI', linked: true,
      planNo: 'SP2611170001', lingxingSku: 'ARC-MIG200-US', productName: '逆变焊机 MIG200', model: 'MIG200',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004MIG200', sellerSku: 'SL-MIG200', asin: 'B09MIG200',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 12 }, { warehouse: '坪山石井本地仓', qty: 8 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: '',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-20', estArrivalDate: '2026-12-06',
      planShipQty: 20, remark: '待运营分仓创建 2 个 FBA 货件并关联', estUnitPrice: 45.0,
      boxSpec: '60.00*45.00*40.00', boxWeight: 18.0, boxQty: 10, supplierCode: 'SUP-MIG-01',
      planPurchaseQty: 20, planDeliveryDate: '2026-11-18', demandGap: 20, suggestedOrderQty: 20, expectedDeliveryDate: '2026-12-06',
      platformInStock: 30, platformInTransit: 20, overseasInStock: 10, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 60, localPendingShip: 0, poTotal: 20, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '', fbaLinks: [],
      status: 'pending_fba_create', createdAt: '2026-11-17 09:30:00', updatedAt: '2026-11-17 09:30:00', creator: '王方圆'
    },
    {
      id: 10, sku: '10230100501', thumbColor: '#7c3aed', thumbText: '脚踏', linked: false,
      planNo: 'SP2611180001', lingxingSku: '10230100501', productName: '焊机脚踏开关（TIG通用）', model: 'TIG-PEDAL',
      cat1: '配件', cat2: '常规', saleType: '常规', fnsku: 'X004Q36S81', sellerSku: 'TIG-PEDAL-US', asin: 'B0Q36S81',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 20 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'LGB8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: '',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-24', estArrivalDate: '2026-12-12',
      planShipQty: 20, remark: '多SKU拼箱货件体验数据（对应 FBA19MULTI001）', estUnitPrice: 18.0,
      boxSpec: '46.00*36.00*32.00', boxWeight: 10.0, boxQty: 10, supplierCode: 'SUP-1023-01',
      planPurchaseQty: 20, planDeliveryDate: '2026-11-20', demandGap: 20, suggestedOrderQty: 20, expectedDeliveryDate: '2026-12-12',
      platformInStock: 12, platformInTransit: 0, overseasInStock: 0, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 35, localPendingShip: 0, poTotal: 20, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '', fbaLinks: [],
      status: 'pending_fba_create', createdAt: '2026-11-18 10:00:00', updatedAt: '2026-11-18 10:00:00', creator: '王方圆'
    },
    {
      id: 11, sku: '140US260008', thumbColor: '#2563eb', thumbText: '140', linked: false,
      planNo: 'SP2611180002', lingxingSku: '140US260008', productName: '电焊机 140A', model: 'MIG140',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004140US1', sellerSku: 'SL-140US', asin: 'B09140US',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 16 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'LGB8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: '',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-24', estArrivalDate: '2026-12-12',
      planShipQty: 16, remark: '多SKU拼箱货件体验数据（对应 FBA19MULTI001）', estUnitPrice: 58.0,
      boxSpec: '58.00*44.00*38.00', boxWeight: 16.0, boxQty: 8, supplierCode: 'SUP-140-01',
      planPurchaseQty: 16, planDeliveryDate: '2026-11-20', demandGap: 16, suggestedOrderQty: 16, expectedDeliveryDate: '2026-12-12',
      platformInStock: 20, platformInTransit: 0, overseasInStock: 5, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 40, localPendingShip: 0, poTotal: 16, poInTransit: 0, supplierInStock: 8, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '', fbaLinks: [],
      status: 'pending_fba_create', createdAt: '2026-11-18 10:05:00', updatedAt: '2026-11-18 10:05:00', creator: '王方圆'
    },
    {
      id: 12, sku: '153US0000017', thumbColor: '#059669', thumbText: 'S1', linked: false,
      planNo: 'SP2611180003', lingxingSku: '153US0000017', productName: '送丝管耗材套装 S1 500W', model: 'S1-500W',
      cat1: '焊材', cat2: '耗材', saleType: '常规', fnsku: 'X004153S1A', sellerSku: 'SL-153S1', asin: 'B09153S1',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 40 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'LGB8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: '',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-24', estArrivalDate: '2026-12-12',
      planShipQty: 40, remark: '多SKU拼箱货件体验数据（对应 FBA19MULTI001，差-2）', estUnitPrice: 12.0,
      boxSpec: '48.00*38.00*32.00', boxWeight: 9.0, boxQty: 20, supplierCode: 'SUP-153-17',
      planPurchaseQty: 40, planDeliveryDate: '2026-11-20', demandGap: 40, suggestedOrderQty: 40, expectedDeliveryDate: '2026-12-12',
      platformInStock: 50, platformInTransit: 0, overseasInStock: 10, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 80, localPendingShip: 0, poTotal: 40, poInTransit: 0, supplierInStock: 20, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '', fbaLinks: [],
      status: 'pending_fba_create', createdAt: '2026-11-18 10:10:00', updatedAt: '2026-11-18 10:10:00', creator: '王方圆'
    },
    {
      id: 13, sku: 'ARC-TIG200-US', thumbColor: '#d97706', thumbText: 'TIG', linked: false,
      planNo: 'SP2611180004', lingxingSku: 'ARC-TIG200-US', productName: '氩弧焊机 TIG200', model: 'TIG200',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004TIG200', sellerSku: 'SL-TIG200', asin: 'B09TIG200',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 16 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'LGB8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: '',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-24', estArrivalDate: '2026-12-12',
      planShipQty: 16, remark: '多SKU拼箱货件体验数据（对应 FBA19MULTI001）', estUnitPrice: 64.0,
      boxSpec: '55.00*42.00*38.00', boxWeight: 17.0, boxQty: 8, supplierCode: 'SUP-TIG-02',
      planPurchaseQty: 16, planDeliveryDate: '2026-11-20', demandGap: 16, suggestedOrderQty: 16, expectedDeliveryDate: '2026-12-12',
      platformInStock: 18, platformInTransit: 0, overseasInStock: 4, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 30, localPendingShip: 0, poTotal: 16, poInTransit: 0, supplierInStock: 6, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '', fbaLinks: [],
      status: 'pending_fba_create', createdAt: '2026-11-18 10:15:00', updatedAt: '2026-11-18 10:15:00', creator: '王方圆'
    },
    {
      id: 14, sku: '153US0000024', thumbColor: '#0284c7', thumbText: '配件', linked: false,
      planNo: 'SP2611190001', lingxingSku: '153US0000024', productName: '焊枪配件套装', model: 'MIG-ACC',
      cat1: '配件', cat2: '常规', saleType: '常规', fnsku: 'X00415324A', sellerSku: 'SL-15324', asin: 'B0915324',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: 'Jasic团队', teamOwner: '陈晓', opsOwner: '陈晓',
      pickupWarehouse: [{ warehouse: '常州市佳士精密工业有限公司仓库', qty: 30 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: '',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-25', estArrivalDate: '2026-12-11',
      planShipQty: 30, remark: '待计划员确认提货仓与交期', estUnitPrice: 15.0,
      boxSpec: '50.00*40.00*34.00', boxWeight: 11.0, boxQty: 15, supplierCode: 'SUP-153-24',
      planPurchaseQty: 30, planDeliveryDate: '2026-11-22', demandGap: 30, suggestedOrderQty: 30, expectedDeliveryDate: '2026-12-11',
      platformInStock: 24, platformInTransit: 0, overseasInStock: 6, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 50, localPendingShip: 0, poTotal: 30, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: 'pending_confirm', createdAt: '2026-11-19 09:00:00', updatedAt: '2026-11-19 09:00:00', creator: '陈晓'
    },
    {
      id: 15, sku: '42101000004', thumbColor: '#0ea5e9', thumbText: '丝', linked: false,
      planNo: 'SP2611190002', lingxingSku: '42101000004', productName: 'TIG 焊丝-不锈钢', model: 'TIG-WIRE',
      cat1: '焊材', cat2: '耗材', saleType: '常规', fnsku: 'X0042104DE', sellerSku: 'SL-42104', asin: 'B0942104',
      store: 'ARCCAPTAIN_DE', platform: '亚马逊', country: 'DE', team: '欧洲运营组', teamOwner: '林思雨', opsOwner: '林思雨',
      pickupWarehouse: [{ warehouse: '常州市佳士精密工业有限公司仓库', qty: 40 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'DE-法兰克福FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-EU', channel: '中欧卡航', boxNo: '',
      transportMode: '卡航（5000）', estDays: 22, estShipDate: '2026-11-26', estArrivalDate: '2026-12-18',
      planShipQty: 40, remark: '欧洲补货计划，待确认', estUnitPrice: 14.0,
      boxSpec: '40.00*40.00*30.00', boxWeight: 12.0, boxQty: 10, supplierCode: 'SUP-421-04',
      planPurchaseQty: 40, planDeliveryDate: '2026-11-23', demandGap: 40, suggestedOrderQty: 40, expectedDeliveryDate: '2026-12-18',
      platformInStock: 18, platformInTransit: 0, overseasInStock: 8, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 60, localPendingShip: 0, poTotal: 40, poInTransit: 0, supplierInStock: 15, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: 'pending_confirm', createdAt: '2026-11-19 09:15:00', updatedAt: '2026-11-19 09:15:00', creator: '林思雨'
    },
    {
      id: 16, sku: '10230100501', thumbColor: '#7c3aed', thumbText: '脚踏', linked: true,
      planNo: 'SP2611190003', lingxingSku: '10230100501', productName: '焊机脚踏开关（TIG通用）', model: 'TIG-PEDAL',
      cat1: '配件', cat2: '常规', saleType: '常规', fnsku: 'X004Q36S82', sellerSku: 'TIG-PEDAL-US', asin: 'B0Q36S82',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 30 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'FTW1-美中FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: '',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-22', estArrivalDate: '2026-12-08',
      planShipQty: 30, remark: 'FBA多建4件备安全库存，待复核', estUnitPrice: 18.0,
      boxSpec: '46.00*36.00*32.00', boxWeight: 10.0, boxQty: 10, supplierCode: 'SUP-1023-01',
      planPurchaseQty: 30, planDeliveryDate: '2026-11-18', demandGap: 30, suggestedOrderQty: 30, expectedDeliveryDate: '2026-12-08',
      platformInStock: 10, platformInTransit: 0, overseasInStock: 4, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 45, localPendingShip: 0, poTotal: 30, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: 'FBA19PEDAL34', fbaRefId: 'US-PEDAL-FTW1',
      fbaLinkCount: 1, fbaLinkDeclaredQty: 34, planDiffOverride: 4,
      status: 'pending_review', createdAt: '2026-11-19 10:00:00', updatedAt: '2026-11-19 10:25:00', creator: '王方圆'
    },
    {
      id: 17, sku: '140US260008', thumbColor: '#2563eb', thumbText: '140', linked: true,
      planNo: 'SP2611190004', lingxingSku: '140US260008', productName: '电焊机 140A', model: 'MIG140',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004140US2', sellerSku: 'SL-140US', asin: 'B09140US',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 24 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'LGB8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: '',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-23', estArrivalDate: '2026-12-11',
      planShipQty: 24, remark: '货件少建4件，待计划员审核', estUnitPrice: 58.0,
      boxSpec: '58.00*44.00*38.00', boxWeight: 16.0, boxQty: 8, supplierCode: 'SUP-140-01',
      planPurchaseQty: 24, planDeliveryDate: '2026-11-19', demandGap: 24, suggestedOrderQty: 24, expectedDeliveryDate: '2026-12-11',
      platformInStock: 16, platformInTransit: 0, overseasInStock: 6, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 36, localPendingShip: 0, poTotal: 24, poInTransit: 0, supplierInStock: 8, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: 'FBA19MIG14020', fbaRefId: 'US-140-LGB8',
      fbaLinkCount: 1, fbaLinkDeclaredQty: 20, planDiffOverride: -4,
      status: 'pending_review', createdAt: '2026-11-19 10:30:00', updatedAt: '2026-11-19 11:00:00', creator: '王方圆'
    },
    {
      id: 18, sku: 'ARC-TIG200-US', thumbColor: '#d97706', thumbText: 'TIG', linked: true,
      planNo: 'SP2611190005', lingxingSku: 'ARC-TIG200-US', productName: '氩弧焊机 TIG200', model: 'TIG200',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004TIG200B', sellerSku: 'SL-TIG200', asin: 'B09TIG200',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 16 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: '',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-22', estArrivalDate: '2026-12-08',
      planShipQty: 16, remark: '已关联货件待齐套生单，可测编辑提货量/作废联动', estUnitPrice: 64.0,
      boxSpec: '55.00*42.00*38.00', boxWeight: 17.0, boxQty: 8, supplierCode: 'SUP-TIG-02',
      planPurchaseQty: 16, planDeliveryDate: '2026-11-18', demandGap: 16, suggestedOrderQty: 16, expectedDeliveryDate: '2026-12-08',
      platformInStock: 18, platformInTransit: 0, overseasInStock: 4, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 32, localPendingShip: 0, poTotal: 16, poInTransit: 0, supplierInStock: 6, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: 'FBA19TIG20016', fbaRefId: 'US-TIG200-ONT8',
      fbaLinkCount: 1, fbaLinkDeclaredQty: 16, planDiffOverride: 0,
      status: 'pending_shipping_order', createdAt: '2026-11-19 11:15:00', updatedAt: '2026-11-19 11:40:00', creator: '王方圆'
    },
    {
      id: 19, sku: '153US0000017', thumbColor: '#059669', thumbText: 'S1', linked: true,
      planNo: 'SP2611190006', lingxingSku: '153US0000017', productName: '送丝管耗材套装 S1 500W', model: 'S1-500W',
      cat1: '焊材', cat2: '耗材', saleType: '常规', fnsku: 'X004153S1B', sellerSku: 'SL-153S1', asin: 'B09153S1',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '坪山石井本地仓', qty: 60 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'LGB8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: '',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-23', estArrivalDate: '2026-12-11',
      planShipQty: 60, remark: '等待同货件其他 SKU 齐套生单', estUnitPrice: 12.0,
      boxSpec: '48.00*38.00*32.00', boxWeight: 9.0, boxQty: 20, supplierCode: 'SUP-153-17',
      planPurchaseQty: 60, planDeliveryDate: '2026-11-19', demandGap: 60, suggestedOrderQty: 60, expectedDeliveryDate: '2026-12-11',
      platformInStock: 40, platformInTransit: 0, overseasInStock: 10, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 90, localPendingShip: 0, poTotal: 60, poInTransit: 0, supplierInStock: 20, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: 'FBA19S1KIT60', fbaRefId: 'US-S1-LGB8',
      fbaLinkCount: 1, fbaLinkDeclaredQty: 60, planDiffOverride: 0,
      status: 'pending_shipping_order', createdAt: '2026-11-19 11:30:00', updatedAt: '2026-11-19 11:50:00', creator: '王方圆'
    },
    {
      id: 20, sku: '153US0000024', thumbColor: '#0284c7', thumbText: '配件', linked: true,
      planNo: 'SP2611190007', lingxingSku: '153US0000024', productName: '焊枪配件套装', model: 'MIG-ACC',
      cat1: '配件', cat2: '常规', saleType: '常规', fnsku: 'X00415324A', sellerSku: 'SL-15324', asin: 'B0915324',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: 'Jasic团队', teamOwner: '陈晓', opsOwner: '陈晓',
      pickupWarehouse: [{ warehouse: '常州市佳士精密工业有限公司仓库', qty: 45 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: 'BOX-020',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-21', estArrivalDate: '2026-12-07',
      planShipQty: 45, remark: '已生成正式发货单，待物流确认发货', estUnitPrice: 15.0,
      boxSpec: '50.00*40.00*34.00', boxWeight: 11.0, boxQty: 15, supplierCode: 'SUP-153-24',
      planPurchaseQty: 45, planDeliveryDate: '2026-11-17', demandGap: 45, suggestedOrderQty: 45, expectedDeliveryDate: '2026-12-07',
      platformInStock: 20, platformInTransit: 0, overseasInStock: 5, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 60, localPendingShip: 15, poTotal: 45, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: 'PO2226111930001', shippingOrderNo: 'DN20261119001', fbaShipmentNo: 'FBA19ACC45', fbaRefId: 'US-ACC-ONT8',
      status: 'pending_ship', createdAt: '2026-11-19 12:00:00', updatedAt: '2026-11-19 13:10:00', creator: '陈晓'
    },
    {
      id: 21, sku: '42101000004', thumbColor: '#0ea5e9', thumbText: '丝', linked: true,
      planNo: 'SP2611190008', lingxingSku: '42101000004', productName: 'TIG 焊丝-不锈钢', model: 'TIG-WIRE',
      cat1: '焊材', cat2: '耗材', saleType: '常规', fnsku: 'X0042104DE', sellerSku: 'SL-42104', asin: 'B0942104',
      store: 'ARCCAPTAIN_DE', platform: '亚马逊', country: 'DE', team: '欧洲运营组', teamOwner: '林思雨', opsOwner: '林思雨',
      pickupWarehouse: [{ warehouse: '常州市佳士精密工业有限公司仓库', qty: 30 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'DE-法兰克福FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-EU', channel: '中欧卡航', boxNo: 'BOX-021',
      transportMode: '卡航（5000）', estDays: 22, estShipDate: '2026-11-22', estArrivalDate: '2026-12-14',
      planShipQty: 30, remark: '草稿发货单待核对实发数量', estUnitPrice: 14.0,
      boxSpec: '40.00*40.00*30.00', boxWeight: 12.0, boxQty: 10, supplierCode: 'SUP-421-04',
      planPurchaseQty: 30, planDeliveryDate: '2026-11-18', demandGap: 30, suggestedOrderQty: 30, expectedDeliveryDate: '2026-12-14',
      platformInStock: 12, platformInTransit: 0, overseasInStock: 6, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 45, localPendingShip: 10, poTotal: 30, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: 'PO2226111930002', shippingOrderNo: 'DN20261119002', fbaShipmentNo: 'FBA19WIRE30', fbaRefId: 'DE-WIRE-FRA',
      status: 'pending_ship', createdAt: '2026-11-19 12:15:00', updatedAt: '2026-11-19 13:20:00', creator: '林思雨'
    },
    {
      id: 22, sku: 'ARC-MIG200-US', thumbColor: '#0284c7', thumbText: 'MI', linked: true,
      planNo: 'SP2611190009', lingxingSku: 'ARC-MIG200-US', productName: '逆变焊机 MIG200', model: 'MIG200',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004MIG200', sellerSku: 'SL-MIG200', asin: 'B09MIG200',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 30 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'LGB8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: 'BOX-022',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-14', estArrivalDate: '2026-11-30',
      planShipQty: 30, remark: '头程在途，等待目的仓收货', estUnitPrice: 45.0,
      boxSpec: '60.00*45.00*40.00', boxWeight: 18.0, boxQty: 10, supplierCode: 'SUP-MIG-01',
      planPurchaseQty: 30, planDeliveryDate: '2026-11-10', demandGap: 30, suggestedOrderQty: 30, expectedDeliveryDate: '2026-11-30',
      platformInStock: 25, platformInTransit: 30, overseasInStock: 8, overseasPendingShip: 0, overseasInTransit: 30,
      localInStock: 50, localPendingShip: 0, poTotal: 30, poInTransit: 0, supplierInStock: 8, supplierInProd: 0,
      purchaseNo: 'PO2226111430001', shippingOrderNo: 'DN20261114001', fbaShipmentNo: 'FBA19MIG30', fbaRefId: 'US-MIG-LGB8',
      status: 'pending_arrival', arrivalSubStatus: 'pending_receive', createdAt: '2026-11-14 10:00:00', updatedAt: '2026-11-16 09:00:00', creator: '王方圆'
    },
    {
      id: 23, sku: '10230100501', thumbColor: '#7c3aed', thumbText: '脚踏', linked: true,
      planNo: 'SP2611190010', lingxingSku: '10230100501', productName: '焊机脚踏开关（TIG通用）', model: 'TIG-PEDAL',
      cat1: '配件', cat2: '常规', saleType: '常规', fnsku: 'X004Q36S81', sellerSku: 'TIG-PEDAL-US', asin: 'B0Q36S81',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 50 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: 'BOX-023',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-10', estArrivalDate: '2026-11-28',
      planShipQty: 50, remark: '目的仓已部分上架 30 件', estUnitPrice: 18.0,
      boxSpec: '46.00*36.00*32.00', boxWeight: 10.0, boxQty: 10, supplierCode: 'SUP-1023-01',
      planPurchaseQty: 50, planDeliveryDate: '2026-11-06', demandGap: 50, suggestedOrderQty: 50, expectedDeliveryDate: '2026-11-28',
      platformInStock: 40, platformInTransit: 20, overseasInStock: 5, overseasPendingShip: 0, overseasInTransit: 20,
      localInStock: 60, localPendingShip: 0, poTotal: 50, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: 'PO2226111030005', shippingOrderNo: 'DN20261110005', fbaShipmentNo: 'FBA19PEDAL50', fbaRefId: 'US-PEDAL-ONT8',
      status: 'pending_arrival', arrivalSubStatus: 'partial_received', createdAt: '2026-11-10 09:00:00', updatedAt: '2026-11-19 14:20:00', creator: '王方圆'
    },
    {
      id: 24, sku: '140US260008', thumbColor: '#2563eb', thumbText: '140', linked: true,
      planNo: 'SP2611190011', lingxingSku: '140US260008', productName: '电焊机 140A', model: 'MIG140',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004140US1', sellerSku: 'SL-140US', asin: 'B09140US',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 24 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: 'BOX-024',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-01', estArrivalDate: '2026-11-17',
      planShipQty: 24, remark: '已完成全部上架入库', estUnitPrice: 58.0,
      boxSpec: '58.00*44.00*38.00', boxWeight: 16.0, boxQty: 8, supplierCode: 'SUP-140-01',
      planPurchaseQty: 24, planDeliveryDate: '2026-10-28', demandGap: 24, suggestedOrderQty: 24, expectedDeliveryDate: '2026-11-17',
      platformInStock: 68, platformInTransit: 0, overseasInStock: 10, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 40, localPendingShip: 0, poTotal: 24, poInTransit: 0, supplierInStock: 8, supplierInProd: 0,
      purchaseNo: 'PO2226110130002', shippingOrderNo: 'DN20261101002', fbaShipmentNo: 'FBA18MIG140', fbaRefId: 'REF-14002',
      status: 'completed', createdAt: '2026-11-01 10:00:00', updatedAt: '2026-11-17 16:40:00', creator: '王方圆'
    },
    {
      id: 25, sku: 'ARC-TIG200-US', thumbColor: '#d97706', thumbText: 'TIG', linked: true,
      planNo: 'SP2611190012', lingxingSku: 'ARC-TIG200-US', productName: '氩弧焊机 TIG200', model: 'TIG200',
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: 'X004TIG200', sellerSku: 'SL-TIG200', asin: 'B09TIG200',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '亚马逊团队', teamOwner: '王方圆', opsOwner: '王方圆',
      pickupWarehouse: [{ warehouse: '深圳市摩仕达焊接设备有限公司仓库', qty: 16 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'FTW1-美中FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: 'BOX-025',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-02', estArrivalDate: '2026-11-20',
      planShipQty: 16, remark: 'FBA货件已 CLOSED 完结', estUnitPrice: 64.0,
      boxSpec: '55.00*42.00*38.00', boxWeight: 17.0, boxQty: 8, supplierCode: 'SUP-TIG-02',
      planPurchaseQty: 16, planDeliveryDate: '2026-10-29', demandGap: 16, suggestedOrderQty: 16, expectedDeliveryDate: '2026-11-20',
      platformInStock: 34, platformInTransit: 0, overseasInStock: 6, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 30, localPendingShip: 0, poTotal: 16, poInTransit: 0, supplierInStock: 6, supplierInProd: 0,
      purchaseNo: 'PO2226110230003', shippingOrderNo: 'DN20261102003', fbaShipmentNo: 'FBA18TIG200', fbaRefId: 'REF-TIG03',
      status: 'completed', createdAt: '2026-11-02 11:00:00', updatedAt: '2026-11-20 11:15:00', creator: '王方圆'
    },
    {
      id: 26, sku: '153US0000031', thumbColor: '#64748b', thumbText: '丝', linked: false,
      planNo: 'SP2611190013', lingxingSku: '153US0000031', productName: '不锈钢焊丝', model: 'SS-WIRE',
      cat1: '焊材', cat2: '耗材', saleType: '常规', fnsku: 'X00415331A', sellerSku: 'SL-15331', asin: 'B0915331',
      store: 'WEM_Walmart_US', platform: '沃尔玛', country: 'US', team: '北美大件组', teamOwner: '毛粤风', opsOwner: '毛粤风',
      pickupWarehouse: [{ warehouse: '坪山石井本地仓', qty: 24 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'US-沃尔玛WFS仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '跨越猫头程', providerSub: 'KYM-US', channel: '海运卡派', boxNo: '',
      transportMode: '海派（6000）', estDays: 18, estShipDate: '2026-11-15', estArrivalDate: '2026-12-03',
      planShipQty: 24, remark: '运营取消补货，计划已作废', estUnitPrice: 16.0,
      boxSpec: '44.00*44.00*32.00', boxWeight: 12.0, boxQty: 12, supplierCode: 'SUP-153-31',
      planPurchaseQty: 24, planDeliveryDate: '2026-11-11', demandGap: 24, suggestedOrderQty: 24, expectedDeliveryDate: '2026-12-03',
      platformInStock: 10, platformInTransit: 0, overseasInStock: 0, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 36, localPendingShip: 0, poTotal: 24, poInTransit: 0, supplierInStock: 8, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: 'void', createdAt: '2026-11-11 09:00:00', updatedAt: '2026-11-12 10:00:00', creator: '毛粤风'
    },
    {
      id: 27, sku: 'DD123456', thumbColor: '#64748b', thumbText: 'DD', linked: false,
      planNo: 'SP2611190014', lingxingSku: 'DD123456', productName: '组合产品 DD', model: 'DD-KIT',
      cat1: '通用', cat2: '通用', saleType: '常规', fnsku: 'X004DD123A', sellerSku: 'SL-DD123', asin: 'B0DD123456',
      store: 'ARCCAPTAIN_US', platform: '亚马逊', country: 'US', team: '刘绎天', teamOwner: '毛粤风', opsOwner: '毛粤风',
      pickupWarehouse: [{ warehouse: '坪山石井本地仓', qty: 26 }], shipWarehouse: '跨跃猫物流仓',
      destWarehouse: 'ONT8-美西FBA仓', destType: '平台仓', shipMethod: '本地仓发货',
      provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船', boxNo: '',
      transportMode: '海派（6000）', estDays: 16, estShipDate: '2026-11-16', estArrivalDate: '2026-12-02',
      planShipQty: 26, remark: '重复建单，已作废', estUnitPrice: 28.0,
      boxSpec: '60.00*45.00*40.00', boxWeight: 15.0, boxQty: 13, supplierCode: 'SUP-DD-01',
      planPurchaseQty: 26, planDeliveryDate: '2026-11-12', demandGap: 26, suggestedOrderQty: 26, expectedDeliveryDate: '2026-12-02',
      platformInStock: 12, platformInTransit: 0, overseasInStock: 4, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 40, localPendingShip: 0, poTotal: 26, poInTransit: 0, supplierInStock: 10, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: 'void', createdAt: '2026-11-12 14:00:00', updatedAt: '2026-11-13 09:30:00', creator: '毛粤风'
    }
  ];

  const logsByPlan = new Map();
  rows.forEach(r => {
    logsByPlan.set(r.id, [
      { type: '创建', content: `创建发货计划 ${r.planNo}（SKU：${r.sku}，数量：${r.planShipQty}）`, operator: r.creator, time: r.createdAt }
    ]);
  });

  const state = {
    statusTab: 'all',
    filtered: [...rows],
    selected: new Set(),
    colKeys: loadSavedColKeys(),
    colDraftKeys: [],
    colSearch: '',
    page: 1,
    pageSize: 25,
    createSkus: []
  };

  function deriveLogisticsInfo(shipWarehouse, destWarehouse, shipMethod) {
    if (String(destWarehouse || '').includes('DE-') || String(shipWarehouse || '').includes('东莞')) {
      return { provider: '森鸿物流', providerSub: 'SH-EU', channel: '欧洲空派专线' };
    }
    if (String(destWarehouse || '').includes('UK-') || String(shipWarehouse || '').includes('义乌')) {
      return { provider: 'UPS官方物流', providerSub: 'UPS-EXP', channel: 'UPS红单快递' };
    }
    if (String(destWarehouse || '').includes('FBA')) {
      return { provider: '美森快船专送', providerSub: 'MATSON-01', channel: '美森正班船' };
    }
    if (shipMethod === '工厂直发') {
      return { provider: '跨越猫头程', providerSub: 'KYM-FACTORY', channel: '工厂直发专线' };
    }
    return { provider: '跨越猫头程', providerSub: 'KYM-US', channel: '美森限时达' };
  }

  function calcDerived(r) {
    const qty = Number(r.planShipQty) || 0;
    const boxQty = Number(r.boxQty) || 1;
    const cartons = Math.ceil(qty / boxQty);
    const parts = String(r.boxSpec || '50*40*30').split('*').map(n => parseFloat(n) || 0);
    const singleVol = parts.length === 3 ? (parts[0] * parts[1] * parts[2]) / 1000000 : 0.06;
    const totalVolume = Number((cartons * singleVol).toFixed(3));
    const singleVolWeight = Number(((singleVol * 1000000) / 6000).toFixed(2));
    const totalVolWeight = Number((cartons * singleVolWeight).toFixed(2));
    const totalGrossWeight = Number((cartons * (Number(r.boxWeight) || 0)).toFixed(2));
    const planDiff = r.planDiffOverride !== undefined && r.planDiffOverride !== null
      ? Number(r.planDiffOverride)
      : (r.team === '亚马逊团队' && r.fbaShipmentNo && Number(r.fbaLinkDeclaredQty) > 0
        ? Number(r.fbaLinkDeclaredQty) - qty
        : qty - (Number(r.planPurchaseQty) || 0));
    return { cartons, volume: Number(singleVol.toFixed(3)), volWeight: singleVolWeight, totalVolume, totalVolWeight, totalGrossWeight, planDiff };
  }

  function addDays(dateStr, days) {
    if (!dateStr || !days) return '-';
    const d = new Date(dateStr + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return '-';
    d.setDate(d.getDate() + Number(days));
    return d.toISOString().slice(0, 10);
  }

  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function shortPickupWarehouseLabel(whName) {
    const s = String(whName || '');
    if (s.includes('摩仕达')) return '摩仕达仓';
    if (s.includes('坪山')) return '坪山石井仓';
    if (s.includes('佳士')) return '佳士精密仓';
    return s || '未知提货仓';
  }

  function nextPickupOrderNo(nowStr, usedSet) {
    const d = (nowStr || new Date().toISOString().replace('T', ' ').slice(0, 19)).slice(2, 10).replace(/-/g, '');
    const prefix = `TH${d}`;
    let maxSeq = 0;
    const scan = no => {
      String(no || '').split(/[、,，\s]+/).forEach(tok => {
        if (tok.startsWith(prefix)) {
          const n = Number(tok.slice(prefix.length));
          if (Number.isInteger(n) && n > maxSeq) maxSeq = n;
        }
      });
    };
    rows.forEach(r => scan(r.pickupOrderNo));
    if (usedSet) usedSet.forEach(scan);
    return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
  }

  function triggerPickupOrdersForPlans(enteredPlans, nowStr) {
    if (!Array.isArray(enteredPlans) || !enteredPlans.length) {
      return { results: [], skippedZeroCount: 0 };
    }
    const bridge = readFbaBridge();
    if (!bridge.pickupOrderLinks || typeof bridge.pickupOrderLinks !== 'object') {
      bridge.pickupOrderLinks = {};
    }
    if (!bridge.pendingPickupByWarehouse || typeof bridge.pendingPickupByWarehouse !== 'object') {
      bridge.pendingPickupByWarehouse = {};
    }
    // 扫描已存在的「待生成发货单」计划所关联的单仓提货单，作为同仓已有「待备货确认」提货单池
    rows.forEach(existing => {
      if (existing.status !== 'pending_shipping_order' || !existing.pickupOrderNo) return;
      if (enteredPlans.some(ep => ep.id === existing.id)) return;
      const allocs = normalizePickupAllocs(existing.pickupWarehouse, existing.planShipQty).filter(a => Number(a.qty) > 0);
      const nos = String(existing.pickupOrderNo).split(/[、,，]+/).map(s => s.trim()).filter(Boolean);
      if (allocs.length === 1 && nos.length === 1 && !bridge.pendingPickupByWarehouse[allocs[0].warehouse]) {
        bridge.pendingPickupByWarehouse[allocs[0].warehouse] = nos[0];
      }
    });

    const usedNos = new Set(Object.values(bridge.pendingPickupByWarehouse).filter(Boolean));
    const resultMap = new Map();
    let skippedZeroCount = 0;

    enteredPlans.forEach(r => {
      const allocs = normalizePickupAllocs(r.pickupWarehouse, r.planShipQty).filter(a => Number(a.qty) > 0);
      if (!allocs.length) {
        skippedZeroCount += 1;
        return;
      }
      const assignedNos = [];
      allocs.forEach(a => {
        const wh = a.warehouse;
        let pickupNo = bridge.pendingPickupByWarehouse[wh];
        let action = 'MERGED';
        if (!pickupNo) {
          pickupNo = nextPickupOrderNo(nowStr, usedNos);
          bridge.pendingPickupByWarehouse[wh] = pickupNo;
          usedNos.add(pickupNo);
          action = 'CREATED';
        }
        assignedNos.push(pickupNo);
        if (!resultMap.has(pickupNo)) {
          resultMap.set(pickupNo, {
            pickupOrderNo: pickupNo,
            action,
            pickupWarehouse: wh,
            addedPlanCount: 1
          });
        } else {
          resultMap.get(pickupNo).addedPlanCount += 1;
        }
      });
      const uniqueNos = [...new Set(assignedNos)];
      r.pickupOrderNo = uniqueNos.join('、');
      bridge.pickupOrderLinks[r.planNo] = r.pickupOrderNo;
    });

    writeFbaBridge(bridge);
    return {
      results: [...resultMap.values()],
      skippedZeroCount
    };
  }

  function showPickupTriggerNotice({ title, pickupResults = [], skippedZeroCount = 0, autoDraftOrders = 0 }) {
    let container = document.querySelector('.spv2-notify-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'spv2-notify-container';
      document.body.appendChild(container);
    }
    const itemsHtml = [];
    pickupResults.forEach(item => {
      const isCreated = item.action === 'CREATED';
      const tagCls = isCreated ? 'spv2-notify-tag--created' : 'spv2-notify-tag--merged';
      const tagText = isCreated ? '新建提货单' : '并入待备货确认';
      const actionPrefix = isCreated ? '已自动生成提货单' : '已自动并入待备货确认提货单';
      const href = `../pickup-orders/index.html?pickupNo=${encodeURIComponent(item.pickupOrderNo)}`;
      itemsHtml.push(
        `<li><span class="spv2-notify-tag ${tagCls}">${tagText}</span>${actionPrefix} <a class="spv2-doc-link" href="${href}">${esc(item.pickupOrderNo)}</a> <span class="spv2-notify-meta">（${esc(shortPickupWarehouseLabel(item.pickupWarehouse))}，新增 ${item.addedPlanCount} 条计划）</span></li>`
      );
    });
    if (skippedZeroCount > 0) {
      itemsHtml.push(`<li class="spv2-notify-meta">另有 ${skippedZeroCount} 条计划提货数量为 0，未生成提货单</li>`);
    }
    if (autoDraftOrders > 0) {
      itemsHtml.push(`<li>已同步触发自动生成 <strong>${autoDraftOrders}</strong> 张草稿发货单（流转至「待发货」）</li>`);
    }

    const card = document.createElement('div');
    card.className = 'spv2-notify-card';
    card.setAttribute('role', 'status');
    card.innerHTML = `
      <div class="spv2-notify-head">
        <div class="spv2-notify-title"><span class="spv2-notify-icon">✓</span><span>${esc(title || '已触发提货单')}</span></div>
        <button type="button" class="spv2-notify-close" data-notify-close aria-label="关闭通知">×</button>
      </div>
      <ul class="spv2-notify-list">${itemsHtml.join('')}</ul>
    `;
    container.prepend(card);

    let timer = null;
    const dismiss = () => {
      clearTimeout(timer);
      if (card.parentNode) card.parentNode.removeChild(card);
    };
    const startTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(dismiss, 6000);
    };
    card.addEventListener('mouseenter', () => clearTimeout(timer));
    card.addEventListener('mouseleave', startTimer);
    const closeBtn = card.querySelector('[data-notify-close]');
    if (closeBtn) closeBtn.addEventListener('click', dismiss);
    startTimer();
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function addLog(rowId, type, content) {
    const list = logsByPlan.get(rowId) || [];
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
    list.unshift({ type, content, operator: 'Admin', time: now });
    logsByPlan.set(rowId, list.slice(0, 200));
  }

  /* 多选组件初始化 */
  const multiMap = {};
  function initMulti(id, placeholder, list) {
    const wrap = document.getElementById(id);
    if (!wrap) return;
    const trigger = wrap.querySelector('[data-trigger]');
    const menu = wrap.querySelector('[data-menu]');
    const selected = new Set();
    multiMap[id] = {
      selected,
      clear() {
        selected.clear();
        menu.querySelectorAll('input').forEach(i => { i.checked = false; });
        updateTrigger();
      }
    };
    function updateTrigger() {
      const label = placeholder.replace(/^请选择/, '').replace('（可多选）', '');
      trigger.textContent = selected.size ? `${label}（${selected.size}）` : placeholder;
      trigger.classList.toggle('has-value', selected.size > 0);
      wrap.classList.toggle('has-value', selected.size > 0);
    }
    menu.innerHTML = list.map(v => `<label class="multi-opt"><input type="checkbox" value="${esc(v)}"><span>${esc(v)}</span></label>`).join('');
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const wasOpen = wrap.classList.contains('open');
      $$('.multi.open').forEach(m => m.classList.remove('open'));
      if (!wasOpen) wrap.classList.add('open');
    });
    menu.addEventListener('change', e => {
      const cb = e.target;
      if (!cb || cb.type !== 'checkbox') return;
      if (cb.checked) selected.add(cb.value);
      else selected.delete(cb.value);
      updateTrigger();
    });
  }

  document.addEventListener('click', () => $$('.multi.open').forEach(m => m.classList.remove('open')));

  function fillSelect(sel, list, placeholder) {
    if (!sel) return;
    const head = placeholder ? `<option value="">${esc(placeholder)}</option>` : '';
    sel.innerHTML = head + list.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
  }

  /* 查询区两行自动溢出折叠（UI_SPEC 3.9.5 / 3.9.6）：按实际渲染行高测量，默认最多展示两行 */
  let queryExpanded = false;
  function layoutQueryItems() {
    const grid = $('#queryGrid');
    const actionItem = grid ? grid.querySelector('.query-action-item') : null;
    const expandBtn = $('#queryExpand');
    const items = $$('#queryGrid .query-item:not(.query-action-item)');
    if (!grid || !items.length || !actionItem) return;

    items.forEach(el => el.classList.remove('is-collapsed-hidden'));
    if (expandBtn) expandBtn.hidden = false;

    const getRowTops = () => {
      const tops = [];
      items.forEach(el => {
        if (el.classList.contains('is-collapsed-hidden')) return;
        const t = el.offsetTop;
        if (!tops.some(x => Math.abs(x - t) <= 4)) tops.push(t);
      });
      return tops.sort((a, b) => a - b);
    };

    const allTops = getRowTops();
    const actionTop = actionItem.offsetTop;
    const hasOverflow = allTops.length > 2 || (allTops.length === 2 && actionTop > allTops[1] + 4);

    if (expandBtn) expandBtn.hidden = !hasOverflow;

    if (hasOverflow && !queryExpanded) {
      const secondRowTop = allTops[1] !== undefined ? allTops[1] : allTops[0];
      items.forEach(el => {
        if (el.offsetTop > secondRowTop + 4) el.classList.add('is-collapsed-hidden');
      });
      // 确保「展开 / 查询 / 重置」按钮组留在第 2 行末尾，不被挤到第 3 行
      for (let i = items.length - 1; i >= 0; i--) {
        if (actionItem.offsetTop <= secondRowTop + 4) break;
        if (!items[i].classList.contains('is-collapsed-hidden')) {
          items[i].classList.add('is-collapsed-hidden');
        }
      }
    }

    if (expandBtn) {
      expandBtn.setAttribute('aria-expanded', String(queryExpanded));
      expandBtn.querySelector('.query-expand-text').textContent = queryExpanded ? '收起' : '展开';
    }
  }
  window.addEventListener('resize', () => {
    clearTimeout(layoutQueryItems._t);
    layoutQueryItems._t = setTimeout(layoutQueryItems, 80);
  });

  function splitTokens(val) {
    return String(val || '').split(/[,，\s]+/).map(s => s.trim().toLowerCase()).filter(Boolean);
  }

  const LEGACY_PICKUP_MAP = {
    '深圳坂田总仓': '深圳市摩仕达焊接设备有限公司仓库',
    '东莞清溪仓': '常州市佳士精密工业有限公司仓库',
    '义乌集货仓': '坪山石井本地仓',
    '900609': '深圳市摩仕达焊接设备有限公司仓库',
    '跨跃猫物流仓': '深圳市摩仕达焊接设备有限公司仓库'
  };
  function normalizePickupAllocs(val, fallbackQty = 0) {
    const map = new Map();
    const pushItem = (w, q) => {
      const rawName = String(w || '').trim();
      const name = LEGACY_PICKUP_MAP[rawName] || rawName;
      if (!name) return;
      const num = Number(q);
      const cleanQty = Number.isFinite(num) && num > 0 ? Math.floor(num) : null;
      if (map.has(name)) {
        const prev = map.get(name);
        map.set(name, { warehouse: name, qty: cleanQty !== null ? (Number(prev.qty || 0) + cleanQty) : prev.qty });
      } else {
        map.set(name, { warehouse: name, qty: cleanQty });
      }
    };
    if (Array.isArray(val)) {
      val.forEach(item => {
        if (item && typeof item === 'object') pushItem(item.warehouse || item.name, item.qty);
        else pushItem(item, null);
      });
    } else if (typeof val === 'string') {
      val.split(/[、,，;；]+/).forEach(w => pushItem(w, null));
    }
    const list = Array.from(map.values());
    if (list.length === 1 && list[0].qty === null && Number(fallbackQty) > 0) {
      list[0].qty = Math.floor(Number(fallbackQty));
    } else if (list.length > 1 && list.every(a => a.qty === null) && Number(fallbackQty) > 0) {
      const total = Math.floor(Number(fallbackQty));
      const base = Math.max(1, Math.floor(total / list.length));
      let remain = total;
      list.forEach((a, idx) => {
        const take = idx === list.length - 1 ? Math.max(1, remain) : Math.min(remain, base);
        a.qty = take;
        remain = Math.max(0, remain - take);
      });
    }
    return list;
  }

  function getPickupList(val) {
    return normalizePickupAllocs(val).map(a => a.warehouse);
  }

  function getPickupTotalQty(val) {
    return normalizePickupAllocs(val).reduce((acc, a) => acc + (Number(a.qty) > 0 ? Number(a.qty) : 0), 0);
  }

  function formatPickupSummary(val) {
    return normalizePickupAllocs(val).map(a => a.qty > 0 ? `${a.warehouse}(${a.qty})` : `${a.warehouse}(待填)`).join('、');
  }

  function renderPickupCellHtml(allocs, opts) {
    const { planQty = 0, readonly = false, delAttr = '', delIdx = '', openAttr = '', openIdx = '', emptyText = '请选择提货仓', btnText = '+ 追加' } = opts;
    const total = getPickupTotalQty(allocs);
    const overLimit = planQty > 0 && total > planQty;
    const missingQty = allocs.some(a => !(Number(a.qty) > 0));
    const visible = allocs.slice(0, 2);
    const extra = allocs.length - visible.length;
    const detailText = allocs.length ? allocs.map(a => `${a.warehouse} × ${a.qty > 0 ? a.qty : '待填'}`).join('、') : '暂未设置提货仓';
    const warnSuffix = overLimit ? `（提货合计 ${total} 大于计划发货数量 ${planQty}）` : (missingQty ? '（存在未填写提货数量的仓库）' : '');
    const fullTitle = `提货分配（合计 ${total} / 计划 ${planQty}）：${detailText}${warnSuffix}`;
    const makeTag = a => {
      const warn = !(Number(a.qty) > 0);
      const qtyHtml = `<span class="spv2-pw-tag-qty">· ${a.qty > 0 ? a.qty : '待填'}</span>`;
      const delHtml = readonly ? '' : `<button class="spv2-pw-tag-del" type="button" ${delAttr}="${delIdx}" data-pw-val="${esc(a.warehouse)}" title="移除 ${esc(a.warehouse)}" aria-label="移除 ${esc(a.warehouse)}">×</button>`;
      return `<span class="spv2-pw-tag ${warn ? 'is-warn' : ''}"><span class="spv2-pw-tag-text">${esc(a.warehouse)}</span>${qtyHtml}${delHtml}</span>`;
    };
    if (readonly) {
      if (!allocs.length) return '-';
      const tags = visible.map(makeTag).join('');
      const more = extra > 0 ? `<span class="spv2-pw-more" title="${esc(fullTitle)}">+${extra}</span>` : '';
      return `<div class="spv2-pw-cell is-readonly" title="${esc(fullTitle)}">${tags}${more}</div>`;
    }
    const tags = visible.map(makeTag).join('');
    const more = extra > 0 ? `<span class="spv2-pw-more" title="${esc(fullTitle)}">+${extra}</span>` : '';
    const emptyHint = !allocs.length ? `<span class="spv2-pw-placeholder">${esc(emptyText)}</span>` : '';
    const statusCls = !allocs.length ? 'is-empty' : (overLimit || missingQty ? 'is-overlimit' : '');
    return `<div class="spv2-pw-cell ${statusCls}" ${openAttr}="${openIdx}" title="${esc(fullTitle + '（点击编辑仓库与提货数量）')}">${emptyHint}${tags}${more}<button class="spv2-pw-add-btn" type="button" ${openAttr}="${openIdx}">${esc(btnText)}</button></div>`;
  }

  function applyFilter(showMsg = false) {
    const codeType = $('#codeType').value;
    const codeTokens = splitTokens($('#codeInput').value);
    const orderType = $('#orderType') ? $('#orderType').value : 'planNo';
    const orderTokens = $('#orderNoInput') ? splitTokens($('#orderNoInput').value) : [];
    const pickupWhs = multiMap.pickupWarehouseMulti ? multiMap.pickupWarehouseMulti.selected : new Set();
    const destWhs = multiMap.destinationWarehouseMulti.selected;
    const destType = $('#destinationType').value;
    const provider = $('#firstMileProvider').value;
    const channel = $('#logisticsChannel').value.trim().toLowerCase();
    const transport = $('#transportMode').value;
    const platforms = multiMap.platformMulti.selected;
    const countries = multiMap.countryMulti.selected;
    const stores = multiMap.storeMulti.selected;
    const teams = multiMap.teamMulti.selected;
    const timeType = $('#timeType').value;
    const startDate = $('#startDate').value;
    const endDate = $('#endDate').value;
    const ownerType = $('#ownerType') ? $('#ownerType').value : 'opsOwner';
    const ownerVal = $('#ownerSelect') ? $('#ownerSelect').value : '';
    const remark = $('#remarkQuery').value.trim().toLowerCase();
    const fbaLinkStatus = $('#fbaLinkStatusQuery').value;
    const planDiffFilter = $('#planDiffFilter') ? $('#planDiffFilter').value : '';

    const baseFiltered = rows.filter(r => {
      if (codeTokens.length && !codeTokens.some(t => String(r[codeType] || '').toLowerCase().includes(t))) return false;
      if (orderTokens.length && !orderTokens.some(t => String(r[orderType] || '').toLowerCase().includes(t))) return false;
      if (pickupWhs.size && !getPickupList(r.pickupWarehouse).some(w => pickupWhs.has(w))) return false;
      if (destWhs.size && !destWhs.has(r.destWarehouse)) return false;
      if (destType && r.destType !== destType) return false;
      if (provider && r.provider !== provider) return false;
      if (channel && !r.channel.toLowerCase().includes(channel)) return false;
      if (transport && r.transportMode !== transport) return false;
      if (platforms.size && !platforms.has(r.platform)) return false;
      if (countries.size && !countries.has(r.country)) return false;
      if (stores.size && !stores.has(r.store)) return false;
      if (teams.size && !teams.has(r.team)) return false;
      if (ownerVal && String(r[ownerType] || '') !== ownerVal) return false;
      if (remark && !r.remark.toLowerCase().includes(remark)) return false;
      if (fbaLinkStatus === 'unlinked' && !(r.team === '亚马逊团队' && !r.fbaShipmentNo)) return false;
      if (fbaLinkStatus === 'linked' && !r.fbaShipmentNo) return false;
      if (planDiffFilter) {
        const diffVal = calcDerived(r).planDiff;
        if (planDiffFilter === 'has_diff' && diffVal === 0) return false;
        if (planDiffFilter === 'no_diff' && diffVal !== 0) return false;
      }
      if (startDate || endDate) {
        const dVal = String(r[timeType] || '').slice(0, 10);
        if (startDate && (!dVal || dVal < startDate)) return false;
        if (endDate && (!dVal || dVal > endDate)) return false;
      }
      return true;
    });

    renderStatusTabs(baseFiltered);
    state.filtered = state.statusTab === 'all' ? baseFiltered : baseFiltered.filter(r => r.status === state.statusTab);
    state.page = Math.min(state.page, Math.max(1, Math.ceil(state.filtered.length / state.pageSize)));
    renderTable();
    if (showMsg) toast(`查询完成，共 ${state.filtered.length} 条发货计划`);
  }

  const REMARK_EDIT_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.9 2.1a1.5 1.5 0 0 1 2.1 2.1l-7.7 7.7-2.8.7.7-2.8 7.7-7.7Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="m9.8 3.2 3 3" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
  const ACTION_VISIBILITY = {
    all: ['createPlanBtn', 'confirmBtn', 'batchEditBtn', 'linkFbaBtn', 'unlinkFbaBtn', 'reviewBtn', 'exportPlanBtn', 'batchVoidBtn'],
    pending_confirm: ['createPlanBtn', 'confirmBtn', 'batchEditBtn', 'exportPlanBtn', 'batchVoidBtn'],
    pending_fba_create: ['createPlanBtn', 'batchEditBtn', 'linkFbaBtn', 'exportPlanBtn', 'batchVoidBtn'],
    pending_review: ['createPlanBtn', 'batchEditBtn', 'linkFbaBtn', 'unlinkFbaBtn', 'reviewBtn', 'exportPlanBtn', 'batchVoidBtn'],
    pending_shipping_order: ['createPlanBtn', 'batchEditBtn', 'exportPlanBtn', 'batchVoidBtn'],
    pending_ship: ['createPlanBtn', 'exportPlanBtn', 'batchVoidBtn'],
    pending_arrival: ['createPlanBtn', 'exportPlanBtn'],
    completed: ['createPlanBtn', 'exportPlanBtn'],
    void: ['createPlanBtn', 'exportPlanBtn']
  };
  const EDITABLE_STATUSES = ['pending_confirm', 'pending_fba_create', 'pending_review', 'pending_shipping_order'];
  function canEditPlanRow(row) {
    return Boolean(row && EDITABLE_STATUSES.includes(row.status) && !row.shippingOrderNo);
  }

  function syncActionVisibility() {
    const allowed = ACTION_VISIBILITY[state.statusTab] || ACTION_VISIBILITY.all;
    const selectedRows = rows.filter(r => state.selected.has(r.id));
    const allowVoid = new Set(['pending_confirm', 'pending_fba_create', 'pending_review', 'pending_shipping_order', 'pending_ship']);
    const ruleMap = {
      confirmBtn: {
        ok: selectedRows.some(r => r.status === 'pending_confirm'),
        tip: '请先勾选「待确认」状态的发货计划'
      },
      batchEditBtn: {
        ok: selectedRows.some(r => canEditPlanRow(r)),
        tip: '请先勾选未生成发货单的可编辑发货计划'
      },
      linkFbaBtn: {
        ok: selectedRows.some(r => r.team === '亚马逊团队' && ['pending_fba_create', 'pending_review'].includes(r.status)),
        tip: '请先勾选「待创建货件 / 待复核」状态的亚马逊发货计划'
      },
      unlinkFbaBtn: {
        ok: selectedRows.some(r => r.team === '亚马逊团队' && Boolean(r.fbaShipmentNo) && ['pending_fba_create', 'pending_review'].includes(r.status) && !r.shippingOrderNo),
        tip: '请先勾选「待创建货件 / 待复核」且已关联 FBA 货件的亚马逊发货计划（待生成发货单不允许取消关联）'
      },
      reviewBtn: {
        ok: selectedRows.some(r => r.status === 'pending_review'),
        tip: '请先勾选「待复核」状态的发货计划'
      },
      batchVoidBtn: {
        ok: selectedRows.some(r => allowVoid.has(r.status)),
        tip: '请先勾选未进入「待到齐 / 已完成 / 已作废」的发货计划'
      }
    };
    $$('.head-actions > button').forEach(btn => {
      btn.hidden = !allowed.includes(btn.id);
      const rule = ruleMap[btn.id];
      if (rule) {
        btn.disabled = !rule.ok;
        btn.title = rule.ok ? '' : rule.tip;
      }
    });
  }

  function closeRemarkPopover() {
    document.querySelectorAll('.remark-popover').forEach(el => el.remove());
  }

  function openRemarkPopover(trigger, row) {
    closeRemarkPopover();
    const pop = document.createElement('div');
    pop.className = 'remark-popover';
    pop.innerHTML = `<textarea class="remark-popover__input" maxlength="500" rows="4" placeholder="请输入备注"></textarea><div class="remark-popover__actions"><button class="btn" type="button" data-remark-action="cancel">取消</button><button class="btn primary" type="button" data-remark-action="confirm">确定</button></div>`;
    document.body.appendChild(pop);
    const textarea = pop.querySelector('.remark-popover__input');
    textarea.value = row.remark || '';

    const rect = trigger.getBoundingClientRect();
    const popW = pop.offsetWidth || 330;
    const popH = pop.offsetHeight || 160;
    let left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.right - popW));
    let top = rect.bottom + 6;
    if (top + popH > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popH - 6);
    }
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
    textarea.focus();
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);

    pop.querySelector('[data-remark-action="cancel"]').onclick = closeRemarkPopover;
    pop.querySelector('[data-remark-action="confirm"]').onclick = () => {
      const oldVal = (row.remark || '').trim();
      const nextVal = textarea.value.trim();
      closeRemarkPopover();
      if (nextVal === oldVal) return;
      row.remark = nextVal;
      row.updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
      addLog(row.id, '编辑', nextVal ? `修改备注：${oldVal || '空'} → ${nextVal}` : '清空备注');
      publishV2PlansToBridge();
      applyFilter(false);
      toast('备注已保存');
    };
  }

  function renderStatusTabs(baseRows) {
    const tabs = [['all', '全部'], ...Object.entries(STATUS_META).map(([k, v]) => [k, v.label])];
    $('#statusTabs').innerHTML = tabs.map(([key, label]) => {
      const count = key === 'all' ? baseRows.length : baseRows.filter(r => r.status === key).length;
      return `
        <button class="spv2-status-tab ${state.statusTab === key ? 'is-active' : ''}" type="button" data-status-tab="${key}">
          <span>${label}</span>
          <span class="count-pill">${count}</span>
        </button>`;
    }).join('');
    syncActionVisibility();
  }

  function getVisibleColumns() {
    const colMap = new Map(COLUMNS.map(c => [c.key, c]));
    const checkCol = colMap.get('_check');
    const actionCol = colMap.get('_action');
    const bodyCols = state.colKeys.map(k => colMap.get(k)).filter(Boolean);
    return [checkCol, ...bodyCols, actionCol].filter(Boolean);
  }

  const SORTABLE_COL_KEYS = new Set(['planDiff', 'planShipQty', 'estShipDate', 'estArrivalDate', 'cartons', 'totalVolume', 'totalGrossWeight']);
  function getSortValue(r, key) {
    const d = calcDerived(r);
    if (key === 'planDiff') return d.planDiff;
    if (key === 'planShipQty') return Number(r.planShipQty);
    if (key === 'cartons') return d.cartons;
    if (key === 'totalVolume') return d.totalVolume;
    if (key === 'totalGrossWeight') return d.totalGrossWeight;
    if (key === 'estShipDate' || key === 'estArrivalDate') {
      const s = String(r[key] || '').trim();
      return s && s !== '-' ? s : null;
    }
    return null;
  }

  function renderTable() {
    const visibleCols = getVisibleColumns();
    $('#tableHead').innerHTML = `<tr>${visibleCols.map(c => {
      const cls = c.fixed ? `sticky-${c.fixed}` : '';
      if (c.key === '_check') return `<th class="${cls}"><input type="checkbox" id="headSelectAll" aria-label="全选当前页"></th>`;
      if (SORTABLE_COL_KEYS.has(c.key)) {
        const dirCls = state.sortKey === c.key ? (state.sortDir === 'asc' ? 'is-asc' : state.sortDir === 'desc' ? 'is-desc' : '') : '';
        return `<th class="${cls}"><button class="spv2-sort-btn ${dirCls}" type="button" data-sort-key="${c.key}"><span>${esc(c.label)}</span><span class="spv2-sort-arrows"><i>▲</i><i>▼</i></span></button></th>`;
      }
      return `<th class="${cls}">${esc(c.label)}</th>`;
    }).join('')}</tr>`;

    let displayRows = [...state.filtered];
    if (state.sortKey && state.sortDir && SORTABLE_COL_KEYS.has(state.sortKey)) {
      const mul = state.sortDir === 'asc' ? 1 : -1;
      displayRows.sort((a, b) => {
        const va = getSortValue(a, state.sortKey);
        const vb = getSortValue(b, state.sortKey);
        const aEmpty = va === null || va === undefined || Number.isNaN(va);
        const bEmpty = vb === null || vb === undefined || Number.isNaN(vb);
        if (aEmpty && bEmpty) return 0;
        if (aEmpty) return 1;
        if (bEmpty) return -1;
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * mul;
        return String(va).localeCompare(String(vb)) * mul;
      });
    }

    const start = (state.page - 1) * state.pageSize;
    const pageRows = displayRows.slice(start, start + state.pageSize);
    $('#empty').hidden = pageRows.length > 0;

    $('#tableBody').innerHTML = pageRows.map(r => {
      const d = calcDerived(r);
      const fullReadonly = r.status === 'completed' || r.status === 'void';
      const cells = visibleCols.map(c => {
        const cls = c.fixed ? `sticky-${c.fixed}` : '';
        if (c.key === '_check') {
          return `<td class="${cls}"><input class="row-check" type="checkbox" data-row-id="${r.id}" ${state.selected.has(r.id) ? 'checked' : ''} aria-label="选择 ${esc(r.planNo)}"></td>`;
        }
        if (c.key === 'sku') {
          const link = r.linked ? `<span class="spv2-link-icon" title="已关联产品主数据">⛓</span>` : '';
          return `<td class="${cls}"><div class="spv2-sku-cell"><span class="spv2-sku-code">${esc(r.sku)}</span>${link}</div></td>`;
        }
        if (c.key === 'productName') {
          return `<td class="${cls}" title="${esc(r.productName)}"><div class="spv2-prod-cell"><img class="spv2-prod-img" src="../purchase-plan-2/product-placeholder.svg" alt=""><span class="spv2-prod-name">${esc(r.productName)}</span></div></td>`;
        }
        if (c.key === 'planNo') {
          const meta = STATUS_META[r.status] || { label: r.status };
          let subHtml = '';
          if (r.status === 'pending_arrival') {
            const subCls = r.arrivalSubStatus === 'partial_received' ? 'partial_received' : 'pending_receive';
            const subText = r.arrivalSubStatus === 'partial_received' ? '部分收货' : '待收货';
            subHtml = `<span class="spv2-sub-tag ${subCls}">${subText}</span>`;
          }
          return `<td class="${cls}"><div class="spv2-plan-cell"><span class="spv2-plan-code">${esc(r.planNo)}</span><span class="spv2-status-tag ${r.status}">${meta.label}</span>${subHtml}</div></td>`;
        }
        if (c.key === '_action') {
          const canLinkFba = r.team === '亚马逊团队' && ['pending_fba_create', 'pending_review'].includes(r.status);
          const linkBtnHtml = canLinkFba
            ? `<button class="spv2-op-btn is-primary" type="button" data-open-fba-link="${r.id}">${r.fbaShipmentNo ? '调整货件' : '关联货件'}</button>`
            : '';
          const editBtnHtml = canEditPlanRow(r)
            ? `<button class="spv2-op-btn is-primary" type="button" data-edit-row="${r.id}">编辑</button>`
            : '';
          return `<td class="${cls}"><div class="spv2-op-links">${linkBtnHtml}${editBtnHtml}<button class="spv2-op-btn is-gray" type="button" data-row-log="${r.id}">日志</button></div></td>`;
        }
        if (c.key === 'fbaShipmentNo') {
          const val = r.fbaShipmentNo;
          if (val) {
            const nos = String(val).split(/[、,，]+/).filter(Boolean);
            const count = r.fbaLinkCount || nos.length;
            const qty = Number(r.fbaLinkDeclaredQty || 0);
            const badgeText = qty > 0
              ? `已关联 ${count} 货件 / ${qty} 件`
              : (count > 1 ? `已关联 ${count} 货件` : '');
            const title = badgeText ? `${val}（${badgeText}）` : val;
            return `<td class="${cls}" title="${esc(title)}"><div class="spv2-fba-cell"><span class="spv2-fba-nos">${esc(val)}</span>${badgeText ? `<span class="spv2-fba-link-summary">${esc(badgeText)}</span>` : ''}</div></td>`;
          }
          if (r.team === '亚马逊团队') {
            return `<td class="${cls}"><div class="spv2-fba-cell"><span class="spv2-unlinked-tag">未关联</span></div></td>`;
          }
          return `<td class="${cls}">-</td>`;
        }
        if (c.key === 'remark') {
          const canEditRemark = !fullReadonly;
          const text = r.remark ? r.remark : '—';
          const editBtn = canEditRemark
            ? `<button class="batch-remark__edit" type="button" data-remark-row="${r.id}" title="编辑备注" aria-label="编辑计划 ${esc(r.planNo)} 的备注">${REMARK_EDIT_ICON}</button>`
            : '';
          return `<td class="${cls} remark-cell"><div class="batch-remark"><span class="batch-remark__text" title="${esc(r.remark || '暂无备注')}">${esc(text)}</span>${editBtn}</div></td>`;
        }
        if (c.key === 'fbaRefId') {
          const val = r[c.key];
          if (val) return `<td class="${cls}" title="${esc(val)}">${esc(val)}</td>`;
          if (r.team === '亚马逊团队' && !r.fbaShipmentNo) {
            return `<td class="${cls}"><span class="spv2-unlinked-tag">未关联</span></td>`;
          }
          return `<td class="${cls}">-</td>`;
        }
        if (c.key === 'pickupWarehouse') {
          const allocs = normalizePickupAllocs(r.pickupWarehouse, r.planShipQty);
          const html = renderPickupCellHtml(allocs, {
            planQty: Number(r.planShipQty) || 0,
            readonly: true
          });
          return `<td class="${cls}">${html}</td>`;
        }
        if (c.key === 'pickupOrderNo' || c.key === 'shippingOrderNo') {
          const rawVal = r[c.key];
          if (!rawVal) return `<td class="${cls}">-</td>`;
          const nos = String(rawVal).split(/[、,，]+/).map(s => s.trim()).filter(Boolean);
          if (!nos.length) return `<td class="${cls}">-</td>`;
          const targetPage = c.key === 'pickupOrderNo' ? '../pickup-orders/index.html?pickupNo=' : '../shipment-orders/index.html?orderNo=';
          const labelName = c.key === 'pickupOrderNo' ? '提货单' : '发货单';
          const linksHtml = nos.map(no => `<a class="spv2-doc-link" href="${targetPage}${encodeURIComponent(no)}" title="点击跳转查看${labelName} ${esc(no)}">${esc(no)}</a>`).join('');
          return `<td class="${cls}"><div class="spv2-doc-links">${linksHtml}</div></td>`;
        }
        const val = d[c.key] !== undefined ? d[c.key] : (r[c.key] !== undefined && r[c.key] !== '' ? r[c.key] : '-');
        if (c.key === 'planDiff' && Number(val) !== 0) {
          const prefix = Number(val) > 0 ? `+${val}` : `${val}`;
          return `<td class="${cls}"><span class="spv2-diff-warn">${esc(prefix)}</span></td>`;
        }
        return `<td class="${cls}">${esc(val)}</td>`;
      }).join('');
      return `<tr>${cells}</tr>`;
    }).join('');

    const allChecked = pageRows.length > 0 && pageRows.every(r => state.selected.has(r.id));
    const headCb = $('#headSelectAll');
    if (headCb) headCb.checked = allChecked;
    const bottomCb = $('#bottomSelectAll');
    if (bottomCb) bottomCb.checked = allChecked;
    const selectedCntEl = $('#selectedCount');
    if (selectedCntEl) selectedCntEl.textContent = state.selected.size;
    $('#totalCount').textContent = state.filtered.length;
    const summaryEl = $('#bottomSummary');
    if (summaryEl) {
      const planCount = state.filtered.length;
      const skuCount = new Set(state.filtered.map(r => String(r.sku || '').trim()).filter(Boolean)).size;
      const totalShipQty = state.filtered.reduce((acc, r) => acc + (Number(r.planShipQty) || 0), 0);
      summaryEl.innerHTML = `<b>${planCount}</b> 个计划 · <b>${skuCount}</b> 个 SKU · 计划发货数量 <b>${totalShipQty}</b>`;
    }
    renderPagination();
    syncActionVisibility();
  }

  function renderPagination() {
    const totalPages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize));
    const btns = [];
    for (let i = 1; i <= totalPages; i++) {
      btns.push(`<button class="page-btn ${i === state.page ? 'active' : ''}" type="button" data-page="${i}">${i}</button>`);
    }
    $('#pageButtons').innerHTML = btns.join('');
    $('#prevPage').disabled = state.page <= 1;
    $('#nextPage').disabled = state.page >= totalPages;
    $('#jumpPage').value = state.page;
  }

  $('#tableHead').addEventListener('click', e => {
    const sortBtn = e.target.closest('[data-sort-key]');
    if (!sortBtn) return;
    const key = sortBtn.dataset.sortKey;
    if (state.sortKey !== key) {
      state.sortKey = key;
      state.sortDir = 'asc';
    } else if (state.sortDir === 'asc') {
      state.sortDir = 'desc';
    } else {
      state.sortKey = '';
      state.sortDir = '';
    }
    state.page = 1;
    renderTable();
  });

  /* 行内编辑事件 */
  $('#spv2Table').addEventListener('change', e => {
    const target = e.target;
    if (target.id === 'headSelectAll') {
      const start = (state.page - 1) * state.pageSize;
      state.filtered.slice(start, start + state.pageSize).forEach(r => {
        if (target.checked) state.selected.add(r.id);
        else state.selected.delete(r.id);
      });
      renderTable();
      return;
    }
    if (target.classList.contains('row-check')) {
      const id = Number(target.dataset.rowId);
      if (target.checked) state.selected.add(id);
      else state.selected.delete(id);
      renderTable();
      return;
    }
    const editId = Number(target.dataset.editId);
    const key = target.dataset.editKey;
    if (!editId || !key) return;
    const row = rows.find(r => r.id === editId);
    if (!row) return;
    const oldVal = row[key];
    const nextVal = target.type === 'number' ? (target.value === '' ? '' : (Number(target.value) || 0)) : target.value;
    if (key === 'planShipQty') {
      const pickupTotal = getPickupTotalQty(row.pickupWarehouse);
      if (nextVal < pickupTotal) {
        target.value = oldVal;
        return toast(`计划发货数量(${nextVal})不能小于各提货仓提货数量合计(${pickupTotal})`);
      }
    }
    row[key] = nextVal;
    if (key === 'estShipDate' || key === 'estDays') {
      const calc = addDays(row.estShipDate, row.estDays);
      if (calc !== '-') row.estArrivalDate = calc;
    }
    if (key === 'shipWarehouse' || key === 'destWarehouse' || key === 'shipMethod') {
      Object.assign(row, deriveLogisticsInfo(row.shipWarehouse, row.destWarehouse, row.shipMethod));
    }
    row.updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
    addLog(row.id, '编辑', `修改「${COLUMNS.find(c => c.key === key)?.label || key}」：${oldVal || '空'} → ${row[key]}`);
    publishV2PlansToBridge();
    applyFilter(false);
    toast('已保存修改');
  });

  if ($('#bottomSelectAll')) {
    $('#bottomSelectAll').addEventListener('change', e => {
      const start = (state.page - 1) * state.pageSize;
      state.filtered.slice(start, start + state.pageSize).forEach(r => {
        if (e.target.checked) state.selected.add(r.id);
        else state.selected.delete(r.id);
      });
      renderTable();
    });
  }

  /* 行内日志、关联货件、取消关联、提货仓多选操作 */
  function unlinkFbaPlans(targets) {
    if (!targets.length) return;
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const bridge = readFbaBridge();
    const metaMap = getSyncedFbaMetaMap(bridge);
    targets.forEach(r => {
      const prevFba = r.fbaShipmentNo || '—';
      r.fbaShipmentNo = '';
      r.fbaRefId = '';
      r.fbaLinkCount = 0;
      r.fbaLinkDeclaredQty = 0;
      r.fbaLinks = [];
      r.planDiffOverride = null;
      r.status = 'pending_fba_create';
      r.updatedAt = now;
      delete bridge.links[r.planNo];
      delete bridge.v2StatusFromUpstream[r.planNo];
      bridge.prelinkedShipments = (bridge.prelinkedShipments || []).filter(p => p && p.planNo !== r.planNo);
      if (!bridge.unlinkedPlans.includes(r.planNo)) bridge.unlinkedPlans.push(r.planNo);
      Object.values(metaMap).forEach(grp => {
        (grp.children || []).forEach(c => {
          if (Array.isArray(c.linkedPlans)) c.linkedPlans = c.linkedPlans.filter(p => p !== r.planNo);
        });
      });
      addLog(r.id, '取消', `取消发货计划 ${r.planNo} 的 FBA 货件关联（原货件：${prevFba}），退回「待创建货件」`);
    });
    bridge.fbaShipmentsMeta = metaMap;
    writeFbaBridge(bridge);
    publishV2PlansToBridge();
    applyFilter(false);
    toast(`已取消 ${targets.length} 条发货计划的 FBA 货件关联，已退回「待创建货件」`);
  }

  $('#tableBody').addEventListener('click', e => {
    const fbaLinkBtn = e.target.closest('[data-open-fba-link]');
    if (fbaLinkBtn) {
      e.stopPropagation();
      const row = rows.find(r => r.id === Number(fbaLinkBtn.dataset.openFbaLink));
      if (row) openV2FbaLinkModal([row]);
      return;
    }
    const fbaUnlinkBtn = e.target.closest('[data-unlink-fba]');
    if (fbaUnlinkBtn) {
      e.stopPropagation();
      const row = rows.find(r => r.id === Number(fbaUnlinkBtn.dataset.unlinkFba));
      if (row) unlinkFbaPlans([row]);
      return;
    }
    const remarkBtn = e.target.closest('[data-remark-row]');
    if (remarkBtn) {
      e.stopPropagation();
      const row = rows.find(r => r.id === Number(remarkBtn.dataset.remarkRow));
      if (row) openRemarkPopover(remarkBtn, row);
      return;
    }
    const editBtn = e.target.closest('[data-edit-row]');
    if (editBtn) {
      openSingleEditModal(Number(editBtn.dataset.editRow));
      return;
    }
    const logBtn = e.target.closest('[data-row-log]');
    if (logBtn) {
      openPlanLogModal(Number(logBtn.dataset.rowLog));
    }
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.remark-popover') && !e.target.closest('[data-remark-row]')) {
      closeRemarkPopover();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeRemarkPopover();
  });

  const planLogState = { rowId: 0, page: 1, pageSize: 10 };

  function renderPlanLogModal() {
    const row = rows.find(r => r.id === planLogState.rowId);
    if (!row) return;
    const logs = logsByPlan.get(row.id) || [];
    const totalPages = Math.max(1, Math.ceil(logs.length / planLogState.pageSize));
    const current = Math.min(planLogState.page, totalPages);
    planLogState.page = current;
    const pageLogs = logs.slice((current - 1) * planLogState.pageSize, current * planLogState.pageSize);
    $('#planLogTitle').textContent = '操作日志';
    $('#planLogSub').textContent = `发货计划：${row.planNo}`;
    $('#planLogBody').innerHTML = pageLogs.length
      ? pageLogs.map(l => `<tr><td>${esc(l.type)}</td><td class="purchase-log-content">${esc(l.content)}</td><td>${esc(l.operator)}</td><td>${esc(l.time)}</td></tr>`).join('')
      : `<tr><td colspan="4" class="purchase-log-empty">暂无操作日志</td></tr>`;
    $('#planLogCount').textContent = `共 ${logs.length} 条`;
    const pagesHtml = Array.from({ length: totalPages }, (_, idx) => {
      const p = idx + 1;
      return `<button class="purchase-log-page ${p === current ? 'active' : ''}" type="button" data-log-page="${p}">${p}</button>`;
    }).join('');
    $('#planLogPager').innerHTML = `
      <button class="purchase-log-page" type="button" data-log-page="${Math.max(1, current - 1)}" ${current <= 1 ? 'disabled' : ''}>‹</button>
      ${pagesHtml}
      <button class="purchase-log-page" type="button" data-log-page="${Math.min(totalPages, current + 1)}" ${current >= totalPages ? 'disabled' : ''}>›</button>
    `;
  }

  function openPlanLogModal(id) {
    const row = rows.find(r => r.id === id);
    if (!row) return;
    planLogState.rowId = id;
    planLogState.page = 1;
    renderPlanLogModal();
    $('#planLogMask').classList.remove('hidden');
  }

  function closePlanLogModal() {
    $('#planLogMask').classList.add('hidden');
  }

  $('#planLogClose').addEventListener('click', closePlanLogModal);
  $('#planLogMask').addEventListener('click', e => {
    if (e.target === $('#planLogMask')) closePlanLogModal();
  });
  $('#planLogPager').addEventListener('click', e => {
    const btn = e.target.closest('[data-log-page]');
    if (!btn || btn.disabled) return;
    planLogState.page = Number(btn.dataset.logPage) || 1;
    renderPlanLogModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#planLogMask').classList.contains('hidden')) {
      closePlanLogModal();
    }
  });

  /* 状态 Tab 切换 */
  $('#statusTabs').addEventListener('click', e => {
    const tab = e.target.closest('[data-status-tab]');
    if (!tab) return;
    state.statusTab = tab.dataset.statusTab;
    state.page = 1;
    applyFilter(false);
  });

  /* 查询与重置 */
  $('#queryExpand').addEventListener('click', () => {
    queryExpanded = !queryExpanded;
    layoutQueryItems();
  });
  $('#searchBtn').addEventListener('click', () => { state.page = 1; applyFilter(true); });
  $('#resetBtn').addEventListener('click', () => {
    $('#codeType').value = 'sku';
    $('#codeInput').value = '';
    if ($('#orderType')) $('#orderType').value = 'planNo';
    if ($('#orderNoInput')) $('#orderNoInput').value = '';
    $('#destinationType').value = '';
    $('#firstMileProvider').value = '';
    $('#logisticsChannel').value = '';
    $('#transportMode').value = '';
    $('#timeType').value = 'createdAt';
    $('#startDate').value = '';
    $('#endDate').value = '';
    if ($('#ownerType')) $('#ownerType').value = 'opsOwner';
    if ($('#ownerSelect')) $('#ownerSelect').value = '';
    $('#remarkQuery').value = '';
    $('#fbaLinkStatusQuery').value = '';
    if ($('#planDiffFilter')) $('#planDiffFilter').value = '';
    Object.values(multiMap).forEach(m => m.clear());
    state.statusTab = 'all';
    state.page = 1;
    applyFilter(false);
    toast('已重置查询条件');
  });

  /* 高风险主操作二次确认弹窗（确认 / 取消关联 / 作废） */
  let pendingConfirmAction = { type: '', ids: [] };
  function openActionConfirmModal({ type, ids, title, subtitle, html, submitText, submitClass }) {
    pendingConfirmAction = { type, ids };
    if ($('#confirmPlanTitle')) $('#confirmPlanTitle').textContent = title;
    if ($('#confirmPlanSubtitle')) $('#confirmPlanSubtitle').textContent = subtitle;
    if ($('#confirmPlanDesc')) $('#confirmPlanDesc').innerHTML = html;
    const submitBtn = $('#confirmPlanSubmitBtn');
    if (submitBtn) {
      submitBtn.textContent = submitText || '确认提交';
      submitBtn.className = `btn ${submitClass || 'primary'}`;
    }
    if ($('#confirmPlanMask')) $('#confirmPlanMask').classList.remove('hidden');
    if ($('#confirmPlanModal')) $('#confirmPlanModal').classList.remove('hidden');
  }
  function closeConfirmPlanModal() {
    pendingConfirmAction = { type: '', ids: [] };
    if ($('#confirmPlanMask')) $('#confirmPlanMask').classList.add('hidden');
    if ($('#confirmPlanModal')) $('#confirmPlanModal').classList.add('hidden');
  }
  $('#confirmBtn').addEventListener('click', () => {
    const targets = rows.filter(r => state.selected.has(r.id) && r.status === 'pending_confirm');
    if (!targets.length) return toast('请先勾选「待确认」状态的发货计划');
    const amazonTargets = targets.filter(r => r.team === '亚马逊团队');
    const nonAmazonTargets = targets.filter(r => r.team !== '亚马逊团队');
    const parts = [];
    if (amazonTargets.length) parts.push(`<b>${amazonTargets.length}</b> 条亚马逊团队计划将流转至「待创建货件」`);
    if (nonAmazonTargets.length) parts.push(`<b>${nonAmazonTargets.length}</b> 条非亚马逊团队计划将直接流转至「待生成发货单」并生成「待备货确认」提货单`);
    openActionConfirmModal({
      type: 'confirm',
      ids: targets.map(r => r.id),
      title: '确认发货计划',
      subtitle: '确认后计划将按团队分流至下游环节',
      html: `已选择 <b>${targets.length}</b> 条「待确认」发货计划：${parts.join('，')}。确认执行吗？`,
      submitText: '确认提交',
      submitClass: 'primary'
    });
  });
  if ($('#confirmPlanCloseBtn')) $('#confirmPlanCloseBtn').addEventListener('click', closeConfirmPlanModal);
  if ($('#confirmPlanCancelBtn')) $('#confirmPlanCancelBtn').addEventListener('click', closeConfirmPlanModal);
  if ($('#confirmPlanMask')) $('#confirmPlanMask').addEventListener('click', closeConfirmPlanModal);
  if ($('#confirmPlanSubmitBtn')) {
    $('#confirmPlanSubmitBtn').addEventListener('click', () => {
      const { type, ids } = pendingConfirmAction;
      const idSet = new Set(ids || []);
      closeConfirmPlanModal();
      if (!type || !idSet.size) return;
      const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
      if (type === 'confirm') {
        const targets = rows.filter(r => idSet.has(r.id) && r.status === 'pending_confirm');
        if (!targets.length) return;
        let amazonFbaCnt = 0;
        const enteredReadyPlans = [];
        targets.forEach(r => {
          const isOverseasDest = Boolean(r.destWarehouse && !/FBA/i.test(r.destWarehouse));
          if (r.team === '亚马逊团队' && !isOverseasDest) {
            r.status = 'pending_fba_create';
            amazonFbaCnt += 1;
            addLog(r.id, '审核', `确认发货计划 ${r.planNo}，流转至「待创建货件」（待运营创建并关联 FBA 货件）`);
          } else {
            r.status = 'pending_shipping_order';
            enteredReadyPlans.push(r);
            const reasonTag = r.team === '亚马逊团队' ? '亚马逊发海外仓' : '非亚马逊团队';
            addLog(r.id, '审核', `确认发货计划 ${r.planNo}（${reasonTag}），跳过货件步骤，流转至「待生成发货单」`);
          }
          r.updatedAt = now;
        });
        const pickupInfo = triggerPickupOrdersForPlans(enteredReadyPlans, now);
        publishV2PlansToBridge();
        applyFilter(false);
        const parts = [];
        if (amazonFbaCnt) parts.push(`${amazonFbaCnt} 条进入「待创建货件」`);
        if (enteredReadyPlans.length) parts.push(`${enteredReadyPlans.length} 条进入「待生成发货单」`);
        if (pickupInfo.results.length) {
          showPickupTriggerNotice({
            title: `已确认 ${targets.length} 条发货计划（${parts.join('，')}）`,
            pickupResults: pickupInfo.results,
            skippedZeroCount: pickupInfo.skippedZeroCount
          });
        } else {
          toast(`已确认 ${targets.length} 条（${parts.join('，')}）`);
        }
      } else if (type === 'void') {
        const allowVoid = new Set(['pending_confirm', 'pending_fba_create', 'pending_review', 'pending_shipping_order', 'pending_ship']);
        const targets = rows.filter(r => idSet.has(r.id) && allowVoid.has(r.status));
        if (!targets.length) return;
        const bridge = readFbaBridge();
        targets.forEach(r => {
          r.status = 'void';
          r.arrivalSubStatus = '';
          r.updatedAt = now;
          delete bridge.links[r.planNo];
          if (!bridge.unlinkedPlans.includes(r.planNo)) bridge.unlinkedPlans.push(r.planNo);
          addLog(r.id, '批量作废', `批量作废发货计划 ${r.planNo}`);
        });
        writeFbaBridge(bridge);
        publishV2PlansToBridge();
        applyFilter(false);
        toast(`已作废 ${targets.length} 条发货计划`);
      } else if (type === 'unlink') {
        const targets = rows.filter(r => idSet.has(r.id) && r.team === '亚马逊团队' && Boolean(r.fbaShipmentNo) && ['pending_fba_create', 'pending_review', 'pending_shipping_order'].includes(r.status) && !r.shippingOrderNo);
        if (targets.length) unlinkFbaPlans(targets);
      }
    });
  }

  let pendingRejectIds = [];
  function openReviewModal(targets) {
    pendingRejectIds = targets.map(r => r.id);
    $('#rejectReasonInput').value = '';
    $('#rejectReasonInput').classList.remove('is-error');
    if ($('#rejectReasonCount')) $('#rejectReasonCount').textContent = '0 / 500';
    if ($('#rejectError')) {
      $('#rejectError').textContent = '';
      $('#rejectError').classList.add('hidden');
    }
    $('#rejectSummaryDesc').textContent = `已选择 ${targets.length} 条待复核发货计划`;
    if ($('#rejectTargetList')) {
      $('#rejectTargetList').innerHTML = targets.map(t => {
        const d = calcDerived(t);
        const fbaQty = Number(t.fbaLinkDeclaredQty || 0);
        const diffText = d.planDiff > 0 ? `+${d.planDiff}` : `${d.planDiff}`;
        return `<div class="spv2-review-target-item">
          <span><b>${esc(t.planNo)}</b> · ${esc(t.sku)}</span>
          <span>计划 ${t.planShipQty} / 申报 ${fbaQty} / 差额 <b style="color:#f56c6c">${diffText}</b></span>
        </div>`;
      }).join('');
    }
    $('#rejectModalMask').classList.remove('hidden');
    setTimeout(() => $('#rejectReasonInput').focus(), 20);
  }
  function closeRejectModal() {
    pendingRejectIds = [];
    $('#rejectModalMask').classList.add('hidden');
  }
  if ($('#reviewBtn')) {
    $('#reviewBtn').addEventListener('click', () => {
      const targets = rows.filter(r => state.selected.has(r.id) && r.status === 'pending_review');
      if (!targets.length) return toast('请先勾选「待复核」状态的发货计划');
      openReviewModal(targets);
    });
  }
  if ($('#rejectReasonInput')) {
    $('#rejectReasonInput').addEventListener('input', () => {
      const val = $('#rejectReasonInput').value || '';
      if ($('#rejectReasonCount')) $('#rejectReasonCount').textContent = `${val.length} / 500`;
      $('#rejectReasonInput').classList.remove('is-error');
      if ($('#rejectError')) {
        $('#rejectError').textContent = '';
        $('#rejectError').classList.add('hidden');
      }
    });
  }
  $('#rejectCloseBtn').addEventListener('click', closeRejectModal);
  $('#rejectCancelBtn').addEventListener('click', closeRejectModal);
  $('#rejectModalMask').addEventListener('click', e => {
    if (e.target === $('#rejectModalMask')) closeRejectModal();
  });
  if ($('#reviewApproveSubmitBtn')) {
    $('#reviewApproveSubmitBtn').addEventListener('click', () => {
      const targets = rows.filter(r => pendingRejectIds.includes(r.id) && r.status === 'pending_review');
      if (!targets.length) return closeRejectModal();
      const reason = $('#rejectReasonInput').value.trim();
      const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
      targets.forEach(r => {
        r.status = 'pending_shipping_order';
        r.updatedAt = now;
        addLog(r.id, '审核', `复核通过，发货计划 ${r.planNo} 流转至「待生成发货单」${reason ? `。意见：${reason}` : ''}`);
      });
      closeRejectModal();
      const pickupInfo = triggerPickupOrdersForPlans(targets, now);
      publishV2PlansToBridge();
      const autoCount = tryAutoGenerateDraftOrdersFromV2();
      applyFilter(false);
      if (pickupInfo.results.length) {
        showPickupTriggerNotice({
          title: `已复核通过 ${targets.length} 条，流转至「待生成发货单」`,
          pickupResults: pickupInfo.results,
          skippedZeroCount: pickupInfo.skippedZeroCount,
          autoDraftOrders: autoCount
        });
      } else {
        toast(autoCount > 0
          ? `已复核通过 ${targets.length} 条，并自动生成 ${autoCount} 张草稿发货单（流转至「待发货」）`
          : `已复核通过 ${targets.length} 条，流转至「待生成发货单」`
        );
      }
    });
  }
  $('#rejectConfirmBtn').addEventListener('click', () => {
    const targets = rows.filter(r => pendingRejectIds.includes(r.id) && r.status === 'pending_review');
    if (!targets.length) return closeRejectModal();
    const reason = $('#rejectReasonInput').value.trim();
    if (!reason) {
      $('#rejectReasonInput').classList.add('is-error');
      if ($('#rejectError')) {
        $('#rejectError').textContent = '驳回时必须填写原因';
        $('#rejectError').classList.remove('hidden');
      }
      $('#rejectReasonInput').focus();
      return;
    }
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const bridge = readFbaBridge();
    targets.forEach(r => {
      const prevFba = r.fbaShipmentNo || '—';
      r.status = 'pending_fba_create';
      r.updatedAt = now;
      if (bridge.v2StatusFromUpstream[r.planNo]) {
        bridge.v2StatusFromUpstream[r.planNo].status = 'pending_fba_create';
      }
      addLog(r.id, '审核', `复核驳回，退回「待创建货件」（保留原关联货件 ${prevFba}，可通过「调整货件」追加/减少/更换）。原因：${reason}`);
    });
    writeFbaBridge(bridge);
    publishV2PlansToBridge();
    closeRejectModal();
    applyFilter(false);
    toast(`已驳回 ${targets.length} 条计划，已退回「待创建货件」（保留原 FBA 货件关联）`);
  });

  $('#batchVoidBtn').addEventListener('click', () => {
    const allowVoid = new Set(['pending_confirm', 'pending_fba_create', 'pending_review', 'pending_shipping_order', 'pending_ship']);
    const targets = rows.filter(r => state.selected.has(r.id) && allowVoid.has(r.status));
    if (!targets.length) return toast('请先勾选未进入「待到齐/已完成/已作废」状态的发货计划');
    openActionConfirmModal({
      type: 'void',
      ids: targets.map(r => r.id),
      title: '作废发货计划',
      subtitle: '作废后不可恢复，并同步清理未发运「待备货确认」提货单及未出库货件绑定',
      html: `确定要作废选中的 <b>${targets.length}</b> 条发货计划（${esc(targets.map(r => r.planNo).slice(0, 3).join('、'))}${targets.length > 3 ? ' 等' : ''}）吗？`,
      submitText: '确认作废',
      submitClass: 'danger'
    });
  });

  if ($('#exportPlanBtn')) {
    $('#exportPlanBtn').addEventListener('click', () => {
      const exportCount = state.selected.size ? state.selected.size : state.filtered.length;
      if (!exportCount) return toast('当前暂无可导出的发货计划数据');
      if (window.GlobalExportWorkbench && typeof window.GlobalExportWorkbench.createTask === 'function') {
        window.GlobalExportWorkbench.createTask({
          title: '发货计划V2列表导出.xlsx',
          module: '发货计划 V2',
          count: exportCount
        });
      } else {
        toast(`已触发列表导出（.xlsx），共 ${exportCount} 条`);
      }
    });
  }

  /* 可添加的 SKU 商品池（用于「添加 SKU」小弹窗；fnskuList 含多个时不默认选中，仅唯一 1 个时自动选中） */
  const SKU_POOL = [
    { sku: '10230100501', lingxingSku: '10230100501', productName: '焊机脚踏开关（TIG通用）', fnskuList: ['X004Q36S81', 'X004Q36S82'], team: '亚马逊团队', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', sellerSku: 'TIG-PEDAL-US', opsOwner: '王方圆', packSpec: '28*20*14', boxSpec: '46*36*32', boxQty: 10, pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', planShipQty: 8, remark: '', supplierCode: 'SUP-1023-01' },
    { sku: '140US260008', lingxingSku: '140US260008', productName: '电焊机 140A', fnskuList: ['X004140US1', 'X004140US2', 'X004140US3'], team: '亚马逊团队', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', sellerSku: 'SL-140US / B09140US', opsOwner: '王方圆', packSpec: '42*24*28', boxSpec: '58*44*38', boxQty: 8, pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', planShipQty: 16, remark: '', supplierCode: 'SUP-140-01' },
    { sku: '153US0000017', lingxingSku: '153US0000017', productName: '送丝管耗材套装 S1 500W', fnskuList: ['X004153S1A', 'X004153S1B'], team: '亚马逊团队', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', sellerSku: 'SL-153S1 / B09153S1', opsOwner: '王方圆', packSpec: '22*18*10', boxSpec: '48*38*32', boxQty: 20, pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', planShipQty: 40, remark: '', supplierCode: 'SUP-153-17' },
    { sku: '153US0000024', lingxingSku: '153US0000024', productName: '焊枪配件套装', fnskuList: ['X00415324A'], team: 'Jasic团队', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', sellerSku: 'SL-15324 / B0915324', opsOwner: '陈晓', packSpec: '25*18*12', boxSpec: '50*40*34', boxQty: 15, pickupWarehouse: '常州市佳士精密工业有限公司仓库', planShipQty: 30, remark: '', supplierCode: 'SUP-153-24' },
    { sku: '153US0000031', lingxingSku: '153US0000031', productName: '不锈钢焊丝', fnskuList: ['X00415331A'], team: '北美大件组', platform: '沃尔玛', store: 'WEM_Walmart_US', country: 'US', sellerSku: 'SL-15331 / B0915331', opsOwner: '毛粤风', packSpec: '20*20*15', boxSpec: '44*44*32', boxQty: 12, pickupWarehouse: '坪山石井本地仓', planShipQty: 24, remark: '', supplierCode: 'SUP-153-31' },
    { sku: '42101000004', lingxingSku: '42101000004', productName: 'TIG 焊丝-不锈钢', fnskuList: ['X0042104DE'], team: '欧洲运营组', platform: '亚马逊', store: 'ARCCAPTAIN_DE', country: 'DE', sellerSku: 'SL-42104 / B0942104', opsOwner: '林思雨', packSpec: '18*18*12', boxSpec: '40*40*30', boxQty: 10, pickupWarehouse: '常州市佳士精密工业有限公司仓库', planShipQty: 20, remark: '', supplierCode: 'SUP-421-04' },
    { sku: 'ARC-MIG200-US', lingxingSku: 'ARC-MIG200-US', productName: '逆变焊机 MIG200', fnskuList: ['X004MIG200', 'X004MIG200B'], team: '亚马逊团队', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', sellerSku: 'SL-MIG200 / B09MIG200', opsOwner: '王方圆', packSpec: '42*25*30', boxSpec: '60*45*40', boxQty: 10, pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', planShipQty: 20, remark: '', supplierCode: 'SUP-MIG-01' },
    { sku: 'ARC-TIG200-US', lingxingSku: 'ARC-TIG200-US', productName: '氩弧焊机 TIG200', fnskuList: ['X004TIG200', 'X004TIG200B'], team: '亚马逊团队', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', sellerSku: 'SL-TIG200 / B09TIG200', opsOwner: '王方圆', packSpec: '45*28*32', boxSpec: '55*42*38', boxQty: 8, pickupWarehouse: '深圳市摩仕达焊接设备有限公司仓库', planShipQty: 16, remark: '', supplierCode: 'SUP-TIG-02' },
    { sku: 'DD123456', lingxingSku: 'DD123456', productName: '组合产品 DD', fnskuList: ['X004DD123A', 'X004DD123B'], team: '刘绎天', platform: '亚马逊', store: 'ARCCAPTAIN_US', country: 'US', sellerSku: 'SL-DD123 / B0DD123456', opsOwner: '毛粤风', packSpec: '40*30*28', boxSpec: '60*45*40', boxQty: 13, pickupWarehouse: '坪山石井本地仓', planShipQty: 26, remark: '', supplierCode: 'SUP-DD-01' },
    { sku: 'EE123456', lingxingSku: 'EE123456', productName: '组合产品子项 EE', fnskuList: ['X004EE1234'], team: 'Jasic团队', platform: 'Ozon', store: 'Ozon_Direct', country: 'RU', sellerSku: 'SL-EE123 / B0EE123456', opsOwner: '李明', packSpec: '35*25*22', boxSpec: '50*40*35', boxQty: 8, pickupWarehouse: '坪山石井本地仓', planShipQty: 24, remark: '', supplierCode: 'SUP-EE-04' },
    { sku: 'FF123456', lingxingSku: 'FF123456', productName: '组合产品子项 FF', fnskuList: ['X003FF1234'], team: '欧洲运营组', platform: '亚马逊', store: 'ARCCAPTAIN_DE', country: 'DE', sellerSku: 'SL-FF123 / B0FF123456', opsOwner: '林思雨', packSpec: '38*26*24', boxSpec: '55*42*38', boxQty: 12, pickupWarehouse: '常州市佳士精密工业有限公司仓库', planShipQty: 24, remark: '', supplierCode: 'SUP-FF-03' }
  ];

  /* 新建发货计划弹窗（UI_SPEC 1.8：底部汇总 + 取消/提交，前4列固定，添加SKU独立小弹窗） */
  function updateCreateStats() {
    const skuCount = state.createSkus.length;
    const totalQty = state.createSkus.reduce((acc, s) => acc + (Number(s.planShipQty) || 0), 0);
    const pickupQty = state.createSkus.reduce((acc, s) => acc + getPickupTotalQty(normalizePickupAllocs(s.pickupWarehouse, s.planShipQty)), 0);
    const teamCount = new Set(state.createSkus.map(s => String(s.team || '').trim()).filter(Boolean)).size;
    if ($('#statSkuCount')) $('#statSkuCount').textContent = skuCount;
    if ($('#statTotalQty')) $('#statTotalQty').textContent = totalQty;
    if ($('#statPickupQty')) $('#statPickupQty').textContent = pickupQty;
    if ($('#statTeamCount')) $('#statTeamCount').textContent = teamCount;
  }

  function renderCreateSkus() {
    const selHtml = (idx, key, list, val, placeholder = '') => `
      <select class="spv2-inline-control" data-csku-idx="${idx}" data-csku-key="${key}">
        ${placeholder ? `<option value="" ${!val ? 'selected' : ''}>${esc(placeholder)}</option>` : ''}
        ${list.map(opt => `<option value="${esc(opt)}" ${val === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
      </select>`;
    const renderCreatePwCell = (s, idx) => renderPickupCellHtml(normalizePickupAllocs(s.pickupWarehouse, s.planShipQty), {
      planQty: Number(s.planShipQty) || 0,
      readonly: false,
      delAttr: 'data-csku-pw-del',
      delIdx: idx,
      openAttr: 'data-csku-pw-idx',
      openIdx: idx,
      emptyText: '请选择提货仓（可多选）',
      btnText: '+ 选仓'
    });
    $('#createSkuBody').innerHTML = state.createSkus.length ? state.createSkus.map((s, idx) => {
      return `
      <tr>
        <td class="spv2-c-fix-1">${esc(s.sku)}</td>
        <td class="spv2-c-fix-2" title="${esc(s.lingxingSku)}">${esc(s.lingxingSku)}</td>
        <td class="spv2-c-fix-3" title="${esc(s.productName)}"><div class="spv2-prod-cell"><img class="spv2-prod-img is-sm" src="../purchase-plan-2/product-placeholder.svg" alt=""><span class="spv2-prod-name">${esc(s.productName)}</span></div></td>
        <td class="spv2-c-fix-4">${selHtml(idx, 'team', OPTIONS.teams, s.team, '请选择')}</td>
        <td>${selHtml(idx, 'platform', OPTIONS.platforms, s.platform, '请选择')}</td>
        <td>${selHtml(idx, 'store', OPTIONS.stores, s.store, '请选择')}</td>
        <td>${esc(s.country)}</td>
        <td><input class="spv2-inline-control" data-csku-idx="${idx}" data-csku-key="asin" value="${esc(s.asin)}" placeholder="请输入 ASIN"></td>
        <td>${selHtml(idx, 'fnsku', Array.isArray(s.fnskuList) ? s.fnskuList : [], s.fnsku, '请选择')}</td>
        <td>${selHtml(idx, 'opsOwner', OPTIONS.planOwners, s.opsOwner, '请选择')}</td>
        <td>${selHtml(idx, 'shipMethod', OPTIONS.shipMethods, s.shipMethod || '本地仓发货')}</td>
        <td>${selHtml(idx, 'shipWarehouse', OPTIONS.shipWarehouses, s.shipWarehouse || '跨跃猫物流仓')}</td>
        <td>${selHtml(idx, 'transportMode', OPTIONS.transportModes, s.transportMode, '请选择')}</td>
        <td>${selHtml(idx, 'destWarehouse', OPTIONS.destWarehouses, s.destWarehouse, '请选择')}</td>
        <td><input class="spv2-inline-control" type="date" data-csku-idx="${idx}" data-csku-key="estShipDate" value="${esc(s.estShipDate || '')}"></td>
        <td><input class="spv2-inline-control spv2-inline-num" type="number" min="1" data-csku-idx="${idx}" data-csku-key="estDays" value="${s.estDays === '' || s.estDays == null ? '' : esc(s.estDays)}" placeholder="天数"></td>
        <td><input class="spv2-inline-control" type="date" data-csku-idx="${idx}" data-csku-key="estArrivalDate" value="${esc(s.estArrivalDate || '')}"></td>
        <td>${esc(s.supplierCode)}</td>
        <td>${esc(s.packSpec)}</td>
        <td>${esc(s.boxSpec)}</td>
        <td>${esc(s.boxQty)}</td>
        <td data-csku-cartons="${idx}">${Math.ceil((Number(s.planShipQty) || 0) / (Number(s.boxQty) || 1))}</td>
        <td>${renderCreatePwCell(s, idx)}</td>
        <td><input class="spv2-inline-control" data-csku-idx="${idx}" data-csku-key="remark" value="${esc(s.remark)}" placeholder="请输入备注"></td>
        <td class="spv2-c-fix-right-2"><input class="spv2-inline-control spv2-inline-num" type="number" min="1" data-csku-idx="${idx}" data-csku-key="planShipQty" value="${s.planShipQty === '' || s.planShipQty == null ? '' : esc(s.planShipQty)}" placeholder="请输入"></td>
        <td class="spv2-c-fix-right"><button class="spv2-op-btn is-danger" type="button" data-csku-del="${idx}">移除</button></td>
      </tr>
    `; }).join('') : `<tr><td colspan="26" class="spv2-create-empty"><div class="spv2-create-empty-inner"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="7" y="14" width="34" height="26" rx="4" stroke="currentColor" stroke-width="2"/><path d="M16 14v-3a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" stroke="currentColor" stroke-width="2"/><path d="M17 24h14M17 30h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><p>暂未添加发货 SKU</p><span>点击右上角「添加 SKU」或「导入新建」，录入需要发货的商品</span></div></td></tr>`;
    updateCreateStats();
  }

  /* 明细表头「批量」编辑浮层（对齐采购计划交互，提货仓支持多选「追加 / 覆盖」） */
  const BATCH_FIELDS = {
    team: { label: '团队', type: 'select', options: 'teams', placeholder: '请选择团队' },
    platform: { label: '平台', type: 'select', options: 'platforms', placeholder: '请选择平台' },
    store: { label: '店铺', type: 'select', options: 'stores', placeholder: '请选择店铺' },
    opsOwner: { label: '运营负责人', type: 'select', options: 'planOwners', placeholder: '请选择运营负责人' },
    shipMethod: { label: '发货方式', type: 'select', options: 'shipMethods', placeholder: '请选择发货方式' },
    shipWarehouse: { label: '发货仓', type: 'select', options: 'shipWarehouses', placeholder: '请选择发货仓' },
    transportMode: { label: '运输方式', type: 'select', options: 'transportModes', placeholder: '请选择运输方式' },
    destWarehouse: { label: '目的地仓', type: 'select', options: 'destWarehouses', placeholder: '请选择目的地仓' },
    estShipDate: { label: '预计发货日期', type: 'date', placeholder: '请选择日期' },
    estDays: { label: '预计物流时长(天)', type: 'number', placeholder: '请输入天数' },
    estArrivalDate: { label: '期望到货日期', type: 'date', placeholder: '请选择日期' },
    pickupWarehouse: { label: '提货仓', type: 'multi-pickup', options: 'pickupWarehouses', placeholder: '请勾选提货仓（可多选）' },
    planShipQty: { label: '计划发货数量', type: 'number', placeholder: '请输入计划发货数量' },
    remark: { label: '备注', type: 'text', placeholder: '请输入备注' }
  };
  let activeBatchField = '';

  function closeBatchFillPopover() {
    activeBatchField = '';
    const pop = $('#batchFillPopover');
    if (pop) pop.classList.add('hidden');
  }

  function openBatchFillPopover(field, trigger) {
    const cfg = BATCH_FIELDS[field];
    if (!cfg) return;
    closePickupMgrPopover();
    if (activeBatchField === field) {
      closeBatchFillPopover();
      return;
    }
    activeBatchField = field;
    const body = $('#batchFillBody');
    const appendBtn = $('#batchFillAppendBtn');
    const confirmBtn = $('#batchFillConfirmBtn');
    if (cfg.type === 'multi-pickup') {
      const list = OPTIONS[cfg.options] || [];
      body.innerHTML = `
        <div class="spv2-batch-multi-head">勾选提货仓并填写提货数量</div>
        <div class="spv2-batch-multi-list">
          ${list.map(v => `
            <div class="spv2-batch-multi-item">
              <label class="spv2-batch-multi-check"><input type="checkbox" value="${esc(v)}" data-batch-pw-check><span>${esc(v)}</span></label>
              <input class="control spv2-batch-qty-input" type="number" min="1" placeholder="提货数" data-batch-pw-qty="${esc(v)}" disabled>
            </div>`).join('')}
        </div>`;
      if (appendBtn) appendBtn.classList.remove('hidden');
      if (confirmBtn) confirmBtn.textContent = '覆盖';
    } else {
      if (appendBtn) appendBtn.classList.add('hidden');
      if (confirmBtn) confirmBtn.textContent = '确认';
      if (cfg.type === 'select') {
        const list = OPTIONS[cfg.options] || [];
        body.innerHTML = `<select class="control" id="batchFillInput"><option value="">${esc(cfg.placeholder)}</option>${list.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join('')}</select>`;
      } else if (cfg.type === 'number') {
        body.innerHTML = `<input class="control" id="batchFillInput" type="number" min="1" placeholder="${esc(cfg.placeholder)}">`;
      } else if (cfg.type === 'date') {
        body.innerHTML = `<input class="control" id="batchFillInput" type="date" placeholder="${esc(cfg.placeholder)}">`;
      } else {
        body.innerHTML = `<input class="control" id="batchFillInput" type="text" placeholder="${esc(cfg.placeholder)}">`;
      }
    }
    const pop = $('#batchFillPopover');
    pop.classList.remove('hidden');
    const rect = trigger.getBoundingClientRect();
    const popW = pop.offsetWidth || 236;
    const popH = pop.offsetHeight || 110;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left + rect.width / 2 - popW / 2));
    const top = Math.max(12, rect.top - popH - 10);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
    const input = $('#batchFillInput');
    if (input) input.focus();
  }

  $('#batchFillBody').addEventListener('change', e => {
    const cb = e.target.closest('[data-batch-pw-check]');
    if (!cb) return;
    const val = cb.value;
    const qtyInput = $$('[data-batch-pw-qty]').find(el => el.dataset.batchPwQty === val);
    if (!qtyInput) return;
    qtyInput.disabled = !cb.checked;
    if (!cb.checked) qtyInput.value = '';
    else qtyInput.focus();
  });

  function applyBatchPickupWarehouses(mode) {
    const checkedBoxes = $$('[data-batch-pw-check]:checked');
    if (!checkedBoxes.length) return toast('请至少勾选 1 个提货仓');
    if (!state.createSkus.length) return toast('请先添加 SKU 明细');
    const qtyInputs = $$('[data-batch-pw-qty]');
    const picked = [];
    for (const cb of checkedBoxes) {
      const w = cb.value;
      const input = qtyInputs.find(el => el.dataset.batchPwQty === w);
      const qty = Math.floor(Number(input ? input.value : 0));
      if (!(qty > 0)) return toast(`请为「${w}」填写大于 0 的提货数量`);
      picked.push({ warehouse: w, qty });
    }
    const nextByIdx = [];
    for (let i = 0; i < state.createSkus.length; i++) {
      const item = state.createSkus[i];
      const cur = normalizePickupAllocs(item.pickupWarehouse, item.planShipQty);
      let next;
      if (mode === 'append') {
        const map = new Map(cur.map(a => [a.warehouse, { ...a }]));
        picked.forEach(p => { map.set(p.warehouse, { ...p }); });
        next = Array.from(map.values());
      } else {
        next = picked.map(p => ({ ...p }));
      }
      const total = getPickupTotalQty(next);
      const planQty = Number(item.planShipQty) || 0;
      if (planQty > 0 && total > planQty) {
        return toast(`SKU ${item.sku} 提货数量合计(${total})不能大于计划发货数量(${planQty})`);
      }
      nextByIdx.push(next);
    }
    state.createSkus.forEach((item, i) => { item.pickupWarehouse = nextByIdx[i]; });
    const count = state.createSkus.length;
    const desc = formatPickupSummary(picked);
    closeBatchFillPopover();
    renderCreateSkus();
    toast(mode === 'append' ? `已为 ${count} 个明细追加提货仓：${desc}` : `已将提货仓配置覆盖应用到 ${count} 个明细`);
  }

  $('#createModal').addEventListener('click', e => {
    const trigger = e.target.closest('[data-batch-field]');
    if (trigger) {
      e.stopPropagation();
      openBatchFillPopover(trigger.dataset.batchField, trigger);
      return;
    }
    if (!e.target.closest('#batchFillPopover')) closeBatchFillPopover();
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('#batchFillPopover') && !e.target.closest('[data-batch-field]')) {
      closeBatchFillPopover();
    }
    if (!e.target.closest('#pickupMgrPopover') && !e.target.closest('[data-pw-open-row]') && !e.target.closest('[data-csku-pw-idx]')) {
      closePickupMgrPopover();
    }
  });

  $('#batchFillCancelBtn').addEventListener('click', closeBatchFillPopover);
  $('#batchFillAppendBtn').addEventListener('click', () => {
    if (activeBatchField === 'pickupWarehouse') applyBatchPickupWarehouses('append');
  });
  $('#batchFillConfirmBtn').addEventListener('click', () => {
    const cfg = BATCH_FIELDS[activeBatchField];
    if (!cfg) return;
    if (cfg.type === 'multi-pickup') {
      applyBatchPickupWarehouses('replace');
      return;
    }
    const input = $('#batchFillInput');
    if (!input) return;
    const raw = input.value;
    if (raw === null || raw === undefined || raw === '') {
      return toast(`请先填写${cfg.label}`);
    }
    if (!state.createSkus.length) return toast('请先添加 SKU 明细');
    const val = cfg.type === 'number' ? Math.max(1, Number(raw) || 0) : raw;
    state.createSkus.forEach(item => {
      item[activeBatchField] = val;
      if (activeBatchField === 'estShipDate' || activeBatchField === 'estDays') {
        const calc = addDays(item.estShipDate, item.estDays);
        if (calc !== '-') item.estArrivalDate = calc;
      }
    });
    const count = state.createSkus.length;
    const label = cfg.label;
    closeBatchFillPopover();
    renderCreateSkus();
    toast(`已将${label}批量应用到 ${count} 个明细`);
  });

  /* 提货仓多选与提货数量管理浮层（支持列表行与新建明细行的新增/修改/追加） */
  const pwMgrState = {
    open: false,
    mode: '',
    rowId: 0,
    cskuIdx: -1,
    planQty: 0,
    draft: [],
    search: ''
  };

  function closePickupMgrPopover() {
    pwMgrState.open = false;
    const pop = $('#pickupMgrPopover');
    if (pop) pop.classList.add('hidden');
  }

  function renderPickupMgrSummary() {
    const draft = pwMgrState.draft;
    const total = getPickupTotalQty(draft);
    const planQty = Number(pwMgrState.planQty) || 0;
    const remain = planQty - total;
    const over = planQty > 0 && remain < 0;
    $('#pickupMgrCount').textContent = `已选 ${draft.length} 个`;
    const quotaEl = $('#pickupMgrQuota');
    quotaEl.classList.toggle('is-over', over);
    quotaEl.innerHTML = `
      <span>计划发货：<b>${planQty}</b> 件</span>
      <span>已填提货：<b>${total}</b> 件</span>
      <span>${over ? `超出：<b>${Math.abs(remain)}</b> 件` : `剩余可配：<b>${remain}</b> 件`}</span>
    `;
    const selEl = $('#pickupMgrSelected');
    if (draft.length) {
      selEl.innerHTML = draft.map(a => `
        <span class="spv2-pw-tag ${!(Number(a.qty) > 0) ? 'is-warn' : ''}">
          <span class="spv2-pw-tag-text">${esc(a.warehouse)}</span>
          <span class="spv2-pw-tag-qty">· ${a.qty > 0 ? a.qty : '待填'}</span>
          <button class="spv2-pw-tag-del" type="button" data-pwmgr-del="${esc(a.warehouse)}" title="移除 ${esc(a.warehouse)}" aria-label="移除 ${esc(a.warehouse)}">×</button>
        </span>`).join('');
    } else {
      selEl.innerHTML = `<span class="spv2-pw-popover__empty-sel">暂未选择提货仓，请在下方勾选并填写提货数量</span>`;
    }
  }

  function renderPickupMgrPopover() {
    renderPickupMgrSummary();
    const draftMap = new Map(pwMgrState.draft.map(a => [a.warehouse, a]));
    const allOptions = [...new Set([...OPTIONS.pickupWarehouses, ...pwMgrState.draft.map(a => a.warehouse)])];
    const q = pwMgrState.search.trim().toLowerCase();
    const filtered = allOptions.filter(w => w.toLowerCase().includes(q));
    const listEl = $('#pickupMgrList');
    if (filtered.length) {
      listEl.innerHTML = filtered.map(w => {
        const entry = draftMap.get(w);
        const checked = Boolean(entry);
        const qtyVal = checked && entry.qty > 0 ? entry.qty : '';
        return `
          <div class="spv2-pw-option ${checked ? 'is-checked' : ''}">
            <label class="spv2-pw-opt-check">
              <input type="checkbox" value="${esc(w)}" data-pwmgr-check ${checked ? 'checked' : ''}>
              <span title="${esc(w)}">${esc(w)}</span>
            </label>
            <div class="spv2-pw-opt-qty">
              <input class="spv2-pw-qty-input" type="number" min="1" placeholder="数量" data-pwmgr-qty="${esc(w)}" value="${esc(qtyVal)}" ${checked ? '' : 'disabled'}>
              <span>件</span>
            </div>
          </div>`;
      }).join('');
    } else {
      listEl.innerHTML = `<div class="spv2-pw-popover__empty-sel" style="padding:8px 10px;">无匹配提货仓</div>`;
    }
  }

  function openPickupMgrPopover(target, anchorEl) {
    closeBatchFillPopover();
    pwMgrState.open = true;
    pwMgrState.mode = target.mode;
    pwMgrState.rowId = target.rowId || 0;
    pwMgrState.cskuIdx = target.cskuIdx !== undefined ? target.cskuIdx : -1;
    pwMgrState.search = '';
    const searchInput = $('#pickupMgrSearch');
    if (searchInput) searchInput.value = '';
    if (target.mode === 'list-row') {
      const row = rows.find(r => r.id === target.rowId);
      if (!row) return;
      pwMgrState.planQty = Number(row.planShipQty) || 0;
      pwMgrState.draft = normalizePickupAllocs(row.pickupWarehouse, row.planShipQty).map(a => ({ ...a }));
      $('#pickupMgrTitle').textContent = `提货仓管理｜${row.planNo}`;
    } else {
      const s = state.createSkus[target.cskuIdx];
      if (!s) return;
      pwMgrState.planQty = Number(s.planShipQty) || 0;
      pwMgrState.draft = normalizePickupAllocs(s.pickupWarehouse, s.planShipQty).map(a => ({ ...a }));
      $('#pickupMgrTitle').textContent = `选择提货仓｜${s.sku}`;
    }
    renderPickupMgrPopover();
    const pop = $('#pickupMgrPopover');
    pop.classList.remove('hidden');
    if (anchorEl) {
      const rect = anchorEl.getBoundingClientRect();
      const popW = pop.offsetWidth || 368;
      const popH = pop.offsetHeight || 340;
      const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
      const top = rect.bottom + popH + 12 <= window.innerHeight
        ? rect.bottom + 6
        : Math.max(12, rect.top - popH - 6);
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    }
  }

  $('#pickupMgrSearch').addEventListener('input', e => {
    pwMgrState.search = e.target.value;
    renderPickupMgrPopover();
  });
  $('#pickupMgrSelected').addEventListener('click', e => {
    const delBtn = e.target.closest('[data-pwmgr-del]');
    if (!delBtn) return;
    const val = delBtn.dataset.pwmgrDel;
    pwMgrState.draft = pwMgrState.draft.filter(a => a.warehouse !== val);
    renderPickupMgrPopover();
  });
  $('#pickupMgrList').addEventListener('change', e => {
    const cb = e.target.closest('[data-pwmgr-check]');
    if (!cb) return;
    const val = cb.value;
    if (cb.checked) {
      if (!pwMgrState.draft.some(a => a.warehouse === val)) {
        const remain = Math.max(0, (Number(pwMgrState.planQty) || 0) - getPickupTotalQty(pwMgrState.draft));
        pwMgrState.draft.push({ warehouse: val, qty: remain > 0 ? remain : null });
      }
      renderPickupMgrPopover();
      const qtyEl = $$('[data-pwmgr-qty]').find(el => el.dataset.pwmgrQty === val);
      if (qtyEl) qtyEl.focus();
    } else {
      pwMgrState.draft = pwMgrState.draft.filter(a => a.warehouse !== val);
      renderPickupMgrPopover();
    }
  });
  $('#pickupMgrList').addEventListener('input', e => {
    const qtyInput = e.target.closest('[data-pwmgr-qty]');
    if (!qtyInput) return;
    const val = qtyInput.dataset.pwmgrQty;
    const entry = pwMgrState.draft.find(a => a.warehouse === val);
    if (!entry) return;
    const num = Math.floor(Number(qtyInput.value));
    entry.qty = Number.isFinite(num) && num > 0 ? num : null;
    renderPickupMgrSummary();
  });
  $('#pickupMgrCancelBtn').addEventListener('click', closePickupMgrPopover);
  $('#pickupMgrConfirmBtn').addEventListener('click', () => {
    const nextList = pwMgrState.draft.map(a => ({ warehouse: a.warehouse, qty: a.qty }));
    if (pwMgrState.mode === 'list-row' && !nextList.length) {
      return toast('请至少保留 1 个提货仓');
    }
    if (nextList.some(a => !(Number(a.qty) > 0))) {
      return toast('请为所有已选提货仓填写大于 0 的提货数量');
    }
    const total = getPickupTotalQty(nextList);
    if (pwMgrState.planQty > 0 && total > pwMgrState.planQty) {
      return toast(`各提货仓提货数量合计(${total})不能大于计划发货数量(${pwMgrState.planQty})`);
    }
    if (pwMgrState.mode === 'list-row') {
      const row = rows.find(r => r.id === pwMgrState.rowId);
      if (!row) return;
      const oldList = normalizePickupAllocs(row.pickupWarehouse, row.planShipQty);
      const oldNames = new Set(oldList.map(a => a.warehouse));
      const added = nextList.filter(a => !oldNames.has(a.warehouse));
      row.pickupWarehouse = nextList;
      row.updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
      const oldSummary = formatPickupSummary(oldList);
      const newSummary = formatPickupSummary(nextList);
      if (oldSummary !== newSummary) {
        if (added.length && added.length === nextList.length - oldList.length) {
          addLog(row.id, '追加提货仓', `追加提货仓：${formatPickupSummary(added)}（当前：${newSummary}）`);
        } else {
          addLog(row.id, '修改提货仓', `修改「提货仓及提货数量」：${oldSummary || '空'} → ${newSummary}`);
        }
      }
      closePickupMgrPopover();
      publishV2PlansToBridge();
      applyFilter(false);
      toast(`已更新提货仓与数量（共 ${nextList.length} 仓，合计 ${total} 件）`);
      return;
    }
    if (pwMgrState.mode === 'create-row') {
      const s = state.createSkus[pwMgrState.cskuIdx];
      if (!s) return;
      s.pickupWarehouse = nextList;
      closePickupMgrPopover();
      renderCreateSkus();
      toast(nextList.length ? `已设置 ${nextList.length} 个提货仓（合计 ${total} 件）` : '已清空提货仓');
    }
  });

  const createTableWrap = document.querySelector('.spv2-create-table-wrap');
  if (createTableWrap) createTableWrap.addEventListener('scroll', closeBatchFillPopover);

  const modalEditorState = {
    mode: 'create',
    editRowId: 0,
    batchIds: [],
    activeBatchId: 0,
    drafts: {}
  };

  function closeCreateModal() {
    closeBatchFillPopover();
    $('#createModalMask').classList.add('hidden');
    $('#createModal').classList.add('hidden');
  }

  function snapshotRowToDraft(row) {
    const poolItem = SKU_POOL.find(p => p.sku === row.sku);
    const fnskuSet = new Set(
      (poolItem && Array.isArray(poolItem.fnskuList) ? poolItem.fnskuList : [])
        .concat(row.fnsku && row.fnsku !== '-' ? [row.fnsku] : [])
    );
    return {
      shipMethod: row.shipMethod || '本地仓发货',
      shipWarehouse: row.shipWarehouse || '跨跃猫物流仓',
      transportMode: row.transportMode || '',
      destWarehouse: row.destWarehouse || '',
      estShipDate: row.estShipDate || '',
      estDays: row.estDays != null && row.estDays !== '' ? String(row.estDays) : '',
      estArrivalDate: row.estArrivalDate || '',
      skus: [{
        sku: row.sku,
        lingxingSku: row.lingxingSku || '',
        productName: row.productName || '',
        boxSpec: row.boxSpec || '',
        boxQty: Number(row.boxQty) || 1,
        supplierCode: row.supplierCode || '',
        sellerSku: row.sellerSku || '',
        fnskuList: Array.from(fnskuSet),
        asin: row.asin && row.asin !== '-' ? row.asin : '',
        fnsku: row.fnsku && row.fnsku !== '-' ? row.fnsku : '',
        team: row.team || '',
        platform: row.platform || '',
        store: row.store || '',
        country: row.country || '',
        opsOwner: row.opsOwner || '',
        shipMethod: '本地仓发货',
        shipWarehouse: row.shipWarehouse || '跨跃猫物流仓',
        transportMode: row.transportMode || '',
        destWarehouse: row.destWarehouse || '',
        estShipDate: row.estShipDate || '',
        estDays: row.estDays || '',
        estArrivalDate: row.estArrivalDate || '',
        pickupWarehouse: normalizePickupAllocs(row.pickupWarehouse, row.planShipQty),
        planShipQty: Number(row.planShipQty) || '',
        remark: row.remark || ''
      }]
    };
  }

  function loadDraftIntoForm(draft) {
    state.createSkus = (draft.skus || []).map(item => ({
      ...item,
      shipMethod: item.shipMethod || draft.shipMethod || '本地仓发货',
      shipWarehouse: item.shipWarehouse || draft.shipWarehouse || '跨跃猫物流仓',
      transportMode: item.transportMode || draft.transportMode || '',
      destWarehouse: item.destWarehouse || draft.destWarehouse || '',
      estShipDate: item.estShipDate || draft.estShipDate || '',
      estDays: item.estDays || draft.estDays || '',
      estArrivalDate: item.estArrivalDate || draft.estArrivalDate || '',
      fnskuList: Array.isArray(item.fnskuList) ? [...item.fnskuList] : [],
      pickupWarehouse: normalizePickupAllocs(item.pickupWarehouse, item.planShipQty)
    }));
    renderCreateSkus();
  }

  function saveFormToActiveDraft() {
    if (modalEditorState.mode !== 'batch-edit' || !modalEditorState.activeBatchId) return;
    const draft = modalEditorState.drafts[modalEditorState.activeBatchId];
    if (!draft) return;
    const first = state.createSkus[0] || {};
    draft.shipMethod = first.shipMethod || '本地仓发货';
    draft.shipWarehouse = first.shipWarehouse || '跨跃猫物流仓';
    draft.transportMode = first.transportMode || '';
    draft.destWarehouse = first.destWarehouse || '';
    draft.estShipDate = first.estShipDate || '';
    draft.estDays = first.estDays || '';
    draft.estArrivalDate = first.estArrivalDate || '';
    draft.skus = state.createSkus.map(item => ({
      ...item,
      fnskuList: Array.isArray(item.fnskuList) ? [...item.fnskuList] : [],
      pickupWarehouse: normalizePickupAllocs(item.pickupWarehouse, item.planShipQty)
    }));
  }

  function renderBatchEditNav() {
    const isBatch = modalEditorState.mode === 'batch-edit';
    $('#batchEditNav').classList.toggle('hidden', !isBatch);
    $('#statBatchPlansWrap').classList.toggle('hidden', !isBatch);
    if (!isBatch) return;
    const count = modalEditorState.batchIds.length;
    $('#batchEditNavCount').textContent = count;
    $('#statBatchPlans').textContent = count;
    $('#batchEditNavList').innerHTML = modalEditorState.batchIds.map(id => {
      const row = rows.find(r => r.id === id);
      const draft = modalEditorState.drafts[id];
      if (!row || !draft) return '';
      const statusLabel = (STATUS_META[row.status] && STATUS_META[row.status].label) || row.status;
      const destLabel = draft.destWarehouse || row.destWarehouse || '未选目的地仓';
      const skuCount = (draft.skus || []).length;
      const activeCls = id === modalEditorState.activeBatchId ? 'is-active' : '';
      return `
        <div class="spv2-batch-nav-item ${activeCls}" data-batch-nav-id="${id}">
          <div class="spv2-batch-nav-main">
            <b>${esc(row.planNo)}</b>
            <span>${esc(statusLabel)} · ${skuCount} 个 SKU · ${esc(destLabel)}</span>
          </div>
          <button class="spv2-batch-nav-remove" type="button" data-batch-nav-remove="${id}" aria-label="移除 ${esc(row.planNo)}">✕</button>
        </div>`;
    }).join('');
  }

  function configureModalChrome(title, subtitle, submitText) {
    $('#createModalTitle').textContent = title;
    $('#createModalSubtitle').textContent = subtitle;
    $('#createSubmitBtn').textContent = submitText;
    if ($('#createImportBtn')) {
      $('#createImportBtn').classList.toggle('hidden', modalEditorState.mode !== 'create');
    }
    renderBatchEditNav();
    $('#createModalMask').classList.remove('hidden');
    $('#createModal').classList.remove('hidden');
  }

  function resetCreateForm() {
    state.createSkus = [];
    renderCreateSkus();
  }

  $('#createPlanBtn').addEventListener('click', () => {
    modalEditorState.mode = 'create';
    modalEditorState.editRowId = 0;
    modalEditorState.batchIds = [];
    modalEditorState.activeBatchId = 0;
    modalEditorState.drafts = {};
    resetCreateForm();
    configureModalChrome('新建发货计划', '添加发货 SKU 明细并填写对应发货方式、仓库与物流轨迹', '提交');
  });

  function openSingleEditModal(id) {
    const row = rows.find(r => r.id === id);
    if (!row) return;
    if (!canEditPlanRow(row)) {
      toast(row.shippingOrderNo ? `计划 ${row.planNo} 已生成发货单，不支持编辑` : `计划 ${row.planNo} 当前状态不支持编辑`);
      return;
    }
    modalEditorState.mode = 'edit';
    modalEditorState.editRowId = id;
    modalEditorState.batchIds = [];
    modalEditorState.activeBatchId = 0;
    modalEditorState.drafts = {};
    loadDraftIntoForm(snapshotRowToDraft(row));
    configureModalChrome('编辑发货计划', `发货计划：${row.planNo} · 修改后点击保存生效`, '保存');
  }

  function openBatchEditModal(selectedRows) {
    if (!selectedRows.length) return;
    modalEditorState.mode = 'batch-edit';
    modalEditorState.editRowId = 0;
    modalEditorState.batchIds = selectedRows.map(r => r.id);
    modalEditorState.drafts = {};
    selectedRows.forEach(r => {
      modalEditorState.drafts[r.id] = snapshotRowToDraft(r);
    });
    modalEditorState.activeBatchId = selectedRows[0].id;
    loadDraftIntoForm(modalEditorState.drafts[modalEditorState.activeBatchId]);
    configureModalChrome(
      '批量编辑发货计划',
      `已选 ${selectedRows.length} 个发货计划 · 修改自动暂存，底部按钮统一生效`,
      '保存全部'
    );
  }

  $('#batchEditBtn').addEventListener('click', () => {
    const selectedRows = rows.filter(r => state.selected.has(r.id));
    if (!selectedRows.length) {
      toast('请先勾选需要编辑的发货计划');
      return;
    }
    const invalidShipOrder = selectedRows.filter(r => Boolean(r.shippingOrderNo));
    if (invalidShipOrder.length) {
      toast(`已生成发货单的计划不支持编辑：${invalidShipOrder.map(r => r.planNo).join('、')}`);
      return;
    }
    const invalidStatus = selectedRows.filter(r => !canEditPlanRow(r));
    if (invalidStatus.length) {
      toast(`当前状态不支持编辑（仅待确认/待创建货件/待复核/待生成发货单可编辑）：${invalidStatus.map(r => r.planNo).join('、')}`);
      return;
    }
    openBatchEditModal(selectedRows);
  });

  $('#batchEditNavList').addEventListener('click', e => {
    const removeBtn = e.target.closest('[data-batch-nav-remove]');
    if (removeBtn) {
      e.stopPropagation();
      const removeId = Number(removeBtn.dataset.batchNavRemove);
      saveFormToActiveDraft();
      modalEditorState.batchIds = modalEditorState.batchIds.filter(id => id !== removeId);
      delete modalEditorState.drafts[removeId];
      if (!modalEditorState.batchIds.length) {
        closeCreateModal();
        toast('已移除全部发货计划，本次批量编辑取消');
        return;
      }
      if (modalEditorState.activeBatchId === removeId) {
        modalEditorState.activeBatchId = modalEditorState.batchIds[0];
        loadDraftIntoForm(modalEditorState.drafts[modalEditorState.activeBatchId]);
      }
      $('#createModalSubtitle').textContent = `已选 ${modalEditorState.batchIds.length} 个发货计划 · 修改自动暂存，底部按钮统一生效`;
      renderBatchEditNav();
      return;
    }
    const navItem = e.target.closest('[data-batch-nav-id]');
    if (!navItem) return;
    const nextId = Number(navItem.dataset.batchNavId);
    if (nextId === modalEditorState.activeBatchId) return;
    saveFormToActiveDraft();
    modalEditorState.activeBatchId = nextId;
    loadDraftIntoForm(modalEditorState.drafts[nextId]);
    renderBatchEditNav();
  });

  $('#createCloseBtn').addEventListener('click', closeCreateModal);
  $('#createCancelBtn').addEventListener('click', closeCreateModal);

  /* 添加 SKU 小弹窗逻辑 */
  const pickerState = { list: [...SKU_POOL], selected: new Set() };

  function renderSkuPickerRows() {
    const existingSet = new Set(state.createSkus.map(s => s.sku));
    $('#skuPickerBody').innerHTML = pickerState.list.length ? pickerState.list.map(p => {
      const added = existingSet.has(p.sku);
      const checked = pickerState.selected.has(p.sku);
      return `
        <tr>
          <td class="spv2-picker-check-col">
            <input type="checkbox" class="spv2-picker-cb" data-pick-sku="${esc(p.sku)}" ${checked ? 'checked' : ''} ${added ? 'disabled title="已添加"' : ''}>
          </td>
          <td>${esc(p.sku)}${added ? ' <span style="color:#909399;font-size:11px;">(已添加)</span>' : ''}</td>
          <td>
            <div class="spv2-picker-prod">
              <span class="spv2-picker-icon">📦</span>
              <span>${esc(p.productName)}</span>
            </div>
          </td>
        </tr>
      `;
    }).join('') : `<tr><td colspan="3" style="text-align:center;color:#909399;padding:28px;">暂无匹配的 SKU</td></tr>`;

    const selectable = pickerState.list.filter(p => !existingSet.has(p.sku));
    $('#skuPickerSelectAll').checked = selectable.length > 0 && selectable.every(p => pickerState.selected.has(p.sku));
    $('#skuPickerSelectedCount').textContent = pickerState.selected.size;
  }

  function filterSkuPicker() {
    const codes = splitTokens($('#skuPickerCodeInput').value);
    const nameKey = $('#skuPickerNameInput').value.trim().toLowerCase();
    pickerState.list = SKU_POOL.filter(p => {
      if (codes.length && !codes.some(c => p.sku.toLowerCase().includes(c))) return false;
      if (nameKey && !p.productName.toLowerCase().includes(nameKey)) return false;
      return true;
    });
    renderSkuPickerRows();
  }

  function closeSkuPicker() {
    $('#skuPickerMask').classList.add('hidden');
    $('#skuPickerModal').classList.add('hidden');
  }

  $('#createAddSkuBtn').addEventListener('click', () => {
    $('#skuPickerCodeInput').value = '';
    $('#skuPickerNameInput').value = '';
    pickerState.selected.clear();
    pickerState.list = [...SKU_POOL];
    renderSkuPickerRows();
    $('#skuPickerMask').classList.remove('hidden');
    $('#skuPickerModal').classList.remove('hidden');
  });
  $('#skuPickerCloseBtn').addEventListener('click', closeSkuPicker);
  $('#skuPickerCancelBtn').addEventListener('click', closeSkuPicker);
  $('#skuPickerSearchBtn').addEventListener('click', filterSkuPicker);
  $('#skuPickerSelectAll').addEventListener('change', e => {
    const existingSet = new Set(state.createSkus.map(s => s.sku));
    pickerState.list.forEach(p => {
      if (existingSet.has(p.sku)) return;
      if (e.target.checked) pickerState.selected.add(p.sku);
      else pickerState.selected.delete(p.sku);
    });
    renderSkuPickerRows();
  });
  $('#skuPickerBody').addEventListener('change', e => {
    const cb = e.target;
    if (!cb.classList.contains('spv2-picker-cb')) return;
    const sku = cb.dataset.pickSku;
    if (cb.checked) pickerState.selected.add(sku);
    else pickerState.selected.delete(sku);
    renderSkuPickerRows();
  });
  $('#skuPickerConfirmBtn').addEventListener('click', () => {
    if (!pickerState.selected.size) return toast('请先勾选需要添加的 SKU');
    const existingSet = new Set(state.createSkus.map(s => s.sku));
    let addedCount = 0;
    pickerState.selected.forEach(sku => {
      if (existingSet.has(sku)) return;
      const item = SKU_POOL.find(p => p.sku === sku);
      if (item) {
        const fnskuOptions = Array.isArray(item.fnskuList) && item.fnskuList.length
          ? item.fnskuList
          : (item.fnsku && item.fnsku !== '-' ? [item.fnsku] : []);
        state.createSkus.push({
          ...item,
          fnskuList: fnskuOptions,
          asin: '',
          fnsku: fnskuOptions.length === 1 ? fnskuOptions[0] : '',
          team: '',
          platform: '',
          store: '',
          opsOwner: '',
          shipMethod: '本地仓发货',
          shipWarehouse: '跨跃猫物流仓',
          transportMode: '',
          destWarehouse: '',
          estShipDate: '',
          estDays: '',
          estArrivalDate: '',
          pickupWarehouse: [],
          planShipQty: '',
          remark: ''
        });
        addedCount += 1;
      }
    });
    closeSkuPicker();
    renderCreateSkus();
    toast(`已添加 ${addedCount} 个 SKU`);
  });

  $('#createSkuBody').addEventListener('input', e => {
    const idx = Number(e.target.dataset.cskuIdx);
    const key = e.target.dataset.cskuKey;
    if (!Number.isNaN(idx) && key && state.createSkus[idx]) {
      const s = state.createSkus[idx];
      s[key] = (key === 'planShipQty' || key === 'estDays') ? (e.target.value === '' ? '' : (Number(e.target.value) || 0)) : e.target.value;
      if (key === 'estDays' || key === 'estShipDate') {
        const calc = addDays(s.estShipDate, s.estDays);
        if (calc !== '-') {
          s.estArrivalDate = calc;
          const arrEl = document.querySelector(`[data-csku-idx="${idx}"][data-csku-key="estArrivalDate"]`);
          if (arrEl) arrEl.value = calc;
        }
      }
      if (key === 'planShipQty') {
        const cartonCell = document.querySelector(`[data-csku-cartons="${idx}"]`);
        if (cartonCell) cartonCell.textContent = Math.ceil((Number(s.planShipQty) || 0) / (Number(s.boxQty) || 1));
        const pwCell = document.querySelector(`[data-csku-pw-idx="${idx}"]`);
        if (pwCell) {
          const allocs = normalizePickupAllocs(s.pickupWarehouse, s.planShipQty);
          const total = getPickupTotalQty(allocs);
          const planQty = Number(s.planShipQty) || 0;
          pwCell.classList.toggle('is-overlimit', allocs.length > 0 && ((planQty > 0 && total > planQty) || allocs.some(a => !(Number(a.qty) > 0))));
        }
        updateCreateStats();
      }
    }
  });
  $('#createSkuBody').addEventListener('change', e => {
    const idx = Number(e.target.dataset.cskuIdx);
    const key = e.target.dataset.cskuKey;
    if (!Number.isNaN(idx) && key && state.createSkus[idx]) {
      state.createSkus[idx][key] = e.target.value;
      if (key === 'estShipDate' || key === 'estDays') {
        const s = state.createSkus[idx];
        const calc = addDays(s.estShipDate, s.estDays);
        if (calc !== '-') {
          s.estArrivalDate = calc;
          const arrEl = document.querySelector(`[data-csku-idx="${idx}"][data-csku-key="estArrivalDate"]`);
          if (arrEl) arrEl.value = calc;
        }
      }
      if (key === 'team') {
        updateCreateStats();
      }
      if (key === 'destWarehouse' && modalEditorState.mode === 'batch-edit') {
        saveFormToActiveDraft();
        renderBatchEditNav();
      }
    }
  });
  $('#createSkuBody').addEventListener('click', e => {
    const pwDel = e.target.closest('[data-csku-pw-del]');
    if (pwDel) {
      e.stopPropagation();
      const idx = Number(pwDel.dataset.cskuPwDel);
      const val = pwDel.dataset.pwVal;
      const s = state.createSkus[idx];
      if (!s) return;
      s.pickupWarehouse = normalizePickupAllocs(s.pickupWarehouse, s.planShipQty).filter(a => a.warehouse !== val);
      renderCreateSkus();
      return;
    }
    const pwOpen = e.target.closest('[data-csku-pw-idx]');
    if (pwOpen) {
      e.stopPropagation();
      const idx = Number(pwOpen.dataset.cskuPwIdx);
      const cell = pwOpen.closest('.spv2-pw-cell') || pwOpen;
      openPickupMgrPopover({ mode: 'create-row', cskuIdx: idx }, cell);
      return;
    }
    const del = e.target.closest('[data-csku-del]');
    if (!del) return;
    state.createSkus.splice(Number(del.dataset.cskuDel), 1);
    renderCreateSkus();
    if (modalEditorState.mode === 'batch-edit') {
      saveFormToActiveDraft();
      renderBatchEditNav();
    }
  });
  function readCurrentFormDraft() {
    const first = state.createSkus[0] || {};
    return {
      shipMethod: first.shipMethod || '本地仓发货',
      shipWarehouse: first.shipWarehouse || '跨跃猫物流仓',
      transportMode: first.transportMode || '',
      destWarehouse: first.destWarehouse || '',
      estShipDate: first.estShipDate || '',
      estDays: first.estDays || '',
      estArrivalDate: first.estArrivalDate || '',
      skus: state.createSkus
    };
  }

  function validatePlanDraft(draft) {
    if (!draft.skus || !draft.skus.length) return '请至少添加一条 SKU 明细';
    for (const s of draft.skus) {
      if (!s.team) return `请为 SKU ${s.sku} 选择团队`;
      if (!(s.shipMethod || draft.shipMethod)) return `请为 SKU ${s.sku} 选择发货方式`;
      if (!(s.shipWarehouse || draft.shipWarehouse)) return `请为 SKU ${s.sku} 选择发货仓`;
      if (!(Number(s.planShipQty) > 0)) return `请为 SKU ${s.sku} 填写大于 0 的计划发货数量`;
      const allocs = normalizePickupAllocs(s.pickupWarehouse, s.planShipQty);
      if (!allocs.length) return `请为 SKU ${s.sku} 选择提货仓`;
      if (allocs.some(a => !(Number(a.qty) > 0))) return `请为 SKU ${s.sku} 的所有提货仓填写大于 0 的提货数量`;
      const total = getPickupTotalQty(allocs);
      const planQty = Number(s.planShipQty) || 0;
      if (total > planQty) {
        return `SKU ${s.sku} 各提货仓提货数量合计(${total})不能大于计划发货数量(${planQty})`;
      }
    }
    return '';
  }

  function resolveDraftMeta(itemOrDraft, fallbackDest) {
    const shipWarehouse = itemOrDraft.shipWarehouse || '跨跃猫物流仓';
    const destWarehouse = itemOrDraft.destWarehouse !== undefined ? itemOrDraft.destWarehouse : (fallbackDest || '');
    const shipMethod = itemOrDraft.shipMethod || '本地仓发货';
    const logistics = deriveLogisticsInfo(shipWarehouse, destWarehouse, shipMethod);
    const estShipDate = itemOrDraft.estShipDate || '';
    const estDays = itemOrDraft.estDays ? Number(itemOrDraft.estDays) : '';
    const calcArrival = estShipDate && estDays ? addDays(estShipDate, estDays) : '';
    const estArrivalDate = itemOrDraft.estArrivalDate || (calcArrival !== '-' ? calcArrival : '');
    return { shipWarehouse, transportMode: itemOrDraft.transportMode || '', destWarehouse, shipMethod, logistics, estShipDate, estDays, estArrivalDate };
  }

  function generateShipmentPlanNo(now) {
    const datePart = String(now || '').slice(2, 10).replace(/-/g, '');
    const prefix = `SP${datePart}`;
    let maxSeq = 0;
    rows.forEach(r => {
      const no = String(r && r.planNo || '');
      if (no.startsWith(prefix)) {
        const tail = Number(no.slice(prefix.length));
        if (Number.isFinite(tail) && tail > maxSeq) maxSeq = tail;
      }
    });
    return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
  }

  function buildPlanRowFromSku(s, meta, now, status) {
    const newId = Math.max(0, ...rows.map(r => r.id)) + 1;
    const planNo = generateShipmentPlanNo(now);
    const allocs = normalizePickupAllocs(s.pickupWarehouse, s.planShipQty);
    return {
      id: newId, sku: s.sku, thumbColor: '#2563eb', thumbText: s.sku.slice(0, 2).toUpperCase(), linked: true,
      planNo, lingxingSku: s.lingxingSku, productName: s.productName, model: s.sku,
      cat1: '焊机', cat2: '常规', saleType: '常规', fnsku: (s.fnsku || '').trim() || '-', sellerSku: s.sellerSku, asin: (s.asin || '').trim() || '-',
      store: s.store, platform: s.platform, country: s.country, team: s.team, teamOwner: '王方圆', opsOwner: s.opsOwner,
      pickupWarehouse: allocs, shipWarehouse: meta.shipWarehouse,
      destWarehouse: meta.destWarehouse, destType: '海外仓', shipMethod: meta.shipMethod,
      provider: meta.logistics.provider, providerSub: meta.logistics.providerSub, channel: meta.logistics.channel, boxNo: '',
      transportMode: meta.transportMode, estDays: meta.estDays,
      estShipDate: meta.estShipDate, estArrivalDate: meta.estArrivalDate,
      planShipQty: Number(s.planShipQty) || 1, remark: s.remark, estUnitPrice: 12.0,
      boxSpec: s.boxSpec, boxWeight: 15.0, boxQty: s.boxQty, supplierCode: s.supplierCode,
      planPurchaseQty: Number(s.planShipQty) || 1, planDeliveryDate: meta.estShipDate, demandGap: 0,
      suggestedOrderQty: Number(s.planShipQty) || 1, expectedDeliveryDate: meta.estArrivalDate,
      platformInStock: 0, platformInTransit: 0, overseasInStock: 0, overseasPendingShip: 0, overseasInTransit: 0,
      localInStock: 50, localPendingShip: 0, poTotal: 0, poInTransit: 0, supplierInStock: 0, supplierInProd: 0,
      purchaseNo: '', shippingOrderNo: '', fbaShipmentNo: '', fbaRefId: '',
      status: status || 'pending_confirm', createdAt: now, updatedAt: now, creator: 'Admin', _custom: true
    };
  }

  function applyDraftToExistingRow(row, draft, now) {
    const primary = draft.skus[0];
    const meta = resolveDraftMeta(primary, row.destWarehouse);
    const allocs = normalizePickupAllocs(primary.pickupWarehouse, primary.planShipQty);
    Object.assign(row, {
      sku: primary.sku,
      lingxingSku: primary.lingxingSku || row.lingxingSku,
      productName: primary.productName || row.productName,
      model: primary.sku,
      fnsku: (primary.fnsku || '').trim() || '-',
      sellerSku: primary.sellerSku || row.sellerSku,
      asin: (primary.asin || '').trim() || '-',
      store: primary.store,
      platform: primary.platform,
      country: primary.country || row.country,
      team: primary.team,
      opsOwner: primary.opsOwner,
      pickupWarehouse: allocs,
      shipWarehouse: meta.shipWarehouse,
      destWarehouse: meta.destWarehouse,
      shipMethod: meta.shipMethod,
      provider: meta.logistics.provider,
      providerSub: meta.logistics.providerSub,
      channel: meta.logistics.channel,
      transportMode: meta.transportMode,
      estDays: meta.estDays,
      estShipDate: meta.estShipDate,
      estArrivalDate: meta.estArrivalDate,
      planShipQty: Number(primary.planShipQty) || 1,
      remark: primary.remark || '',
      boxSpec: primary.boxSpec || row.boxSpec,
      boxQty: Number(primary.boxQty) || row.boxQty,
      supplierCode: primary.supplierCode || row.supplierCode,
      planDeliveryDate: meta.estShipDate,
      expectedDeliveryDate: meta.estArrivalDate,
      updatedAt: now
    });
    addLog(row.id, '编辑', `编辑发货计划 ${row.planNo}（SKU：${row.sku}，计划发货数量：${row.planShipQty}）`);
    draft.skus.slice(1).forEach((extraSku, idx) => {
      const extraMeta = resolveDraftMeta(extraSku, row.destWarehouse);
      const extraRow = buildPlanRowFromSku(extraSku, extraMeta, now, row.status);
      rows.unshift(extraRow);
      addLog(extraRow.id, '新建', `编辑 ${row.planNo} 时新增发货计划 ${extraRow.planNo}（明细 #${idx + 2}）`);
    });
  }

  $('#createSubmitBtn').addEventListener('click', () => {
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
    if (modalEditorState.mode === 'create') {
      const draft = readCurrentFormDraft();
      const err = validatePlanDraft(draft);
      if (err) return toast(err);
      draft.skus.forEach((s, idx) => {
        const skuMeta = resolveDraftMeta(s);
        const newRow = buildPlanRowFromSku(s, skuMeta, now, 'pending_confirm');
        rows.unshift(newRow);
        addLog(newRow.id, '新建', `新建发货计划 ${newRow.planNo}（明细 #${idx + 1}）`);
      });
      closeCreateModal();
      publishV2PlansToBridge();
      applyFilter(false);
      toast(`成功新建 ${draft.skus.length} 条发货计划`);
      return;
    }

    if (modalEditorState.mode === 'edit') {
      const targetRow = rows.find(r => r.id === modalEditorState.editRowId);
      if (!targetRow) return closeCreateModal();
      const draft = readCurrentFormDraft();
      const err = validatePlanDraft(draft);
      if (err) return toast(err);
      applyDraftToExistingRow(targetRow, draft, now);
      closeCreateModal();
      publishV2PlansToBridge();
      applyFilter(false);
      toast(`已保存发货计划 ${targetRow.planNo}`);
      return;
    }

    if (modalEditorState.mode === 'batch-edit') {
      saveFormToActiveDraft();
      for (const id of modalEditorState.batchIds) {
        const row = rows.find(r => r.id === id);
        const draft = modalEditorState.drafts[id];
        if (!row || !draft) continue;
        const err = validatePlanDraft(draft);
        if (err) {
          modalEditorState.activeBatchId = id;
          loadDraftIntoForm(draft);
          renderBatchEditNav();
          toast(`${row.planNo}：${err}`);
          return;
        }
      }
      let updatedCount = 0;
      modalEditorState.batchIds.forEach(id => {
        const row = rows.find(r => r.id === id);
        const draft = modalEditorState.drafts[id];
        if (!row || !draft) return;
        applyDraftToExistingRow(row, draft, now);
        updatedCount += 1;
      });
      closeCreateModal();
      publishV2PlansToBridge();
      applyFilter(false);
      toast(`已保存 ${updatedCount} 个发货计划的修改`);
    }
  });

  /* 列配置抽屉（对齐采购计划交互：单级平铺、搜索、锁定固定列、拖拽排序、恢复默认、持久化） */
  let draggedColKey = '';

  function renderColConfigDrawer() {
    const q = state.colSearch.trim().toLowerCase();
    const filteredDefs = COL_DEFS.filter(c => c.label.toLowerCase().includes(q));
    const draftSet = new Set(state.colDraftKeys);
    const checksEl = $('#colConfigChecks');
    const noneEl = $('#colConfigNone');

    checksEl.innerHTML = filteredDefs.map(c => `
      <label class="${c.locked ? 'locked' : ''}" title="${esc(c.label)}">
        <input type="checkbox" data-col-key="${esc(c.key)}" ${draftSet.has(c.key) ? 'checked' : ''} ${c.locked ? 'disabled' : ''}>
        <span>${esc(c.label)}</span>
      </label>
    `).join('');
    noneEl.classList.toggle('hidden', filteredDefs.length > 0);

    const defMap = new Map(COL_DEFS.map(c => [c.key, c]));
    const selectedDefs = state.colDraftKeys.map(k => defMap.get(k)).filter(Boolean);
    $('#colConfigSelectedCount').textContent = `(${selectedDefs.length})`;
    $('#colConfigSelectedList').innerHTML = selectedDefs.map((c, idx) => `
      <div class="spv2-col-selected-item ${c.locked ? 'locked' : ''}" data-drag-key="${esc(c.key)}" draggable="${c.locked ? 'false' : 'true'}" title="${esc(c.label)}">
        <span class="spv2-col-grip">${c.locked ? '·' : '⋮⋮'}</span>
        <span class="spv2-col-order">${idx + 1}</span>
        <span>${esc(c.label)}</span>
      </div>
    `).join('');
  }

  function openColConfigDrawer() {
    state.colDraftKeys = [...state.colKeys];
    state.colSearch = '';
    $('#colConfigSearch').value = '';
    renderColConfigDrawer();
    $('#colConfigMask').classList.remove('hidden');
    $('#colConfigDrawer').classList.remove('hidden');
  }

  function closeColConfigDrawer() {
    draggedColKey = '';
    $('#colConfigMask').classList.add('hidden');
    $('#colConfigDrawer').classList.add('hidden');
  }

  $('#colConfigBtn').addEventListener('click', openColConfigDrawer);
  $('#colConfigMask').addEventListener('click', closeColConfigDrawer);
  $('#colConfigCancelBtn').addEventListener('click', closeColConfigDrawer);
  $('#colConfigSearch').addEventListener('input', e => {
    state.colSearch = e.target.value;
    renderColConfigDrawer();
  });
  $('#colConfigChecks').addEventListener('change', e => {
    const cb = e.target;
    if (!cb || cb.type !== 'checkbox') return;
    const key = cb.dataset.colKey;
    const def = COL_DEFS.find(c => c.key === key);
    if (!def || def.locked) return;
    if (cb.checked && !state.colDraftKeys.includes(key)) {
      state.colDraftKeys.push(key);
    } else if (!cb.checked) {
      state.colDraftKeys = state.colDraftKeys.filter(k => k !== key);
    }
    renderColConfigDrawer();
  });

  const colSelectedList = $('#colConfigSelectedList');
  colSelectedList.addEventListener('dragstart', e => {
    const item = e.target.closest('.spv2-col-selected-item');
    if (!item || item.classList.contains('locked')) {
      e.preventDefault();
      return;
    }
    draggedColKey = item.dataset.dragKey || '';
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', draggedColKey);
    }
  });
  colSelectedList.addEventListener('dragover', e => {
    e.preventDefault();
  });
  colSelectedList.addEventListener('drop', e => {
    e.preventDefault();
    const target = e.target.closest('.spv2-col-selected-item');
    if (!target || target.classList.contains('locked')) return;
    const targetKey = target.dataset.dragKey || '';
    const sourceKey = draggedColKey || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
    draggedColKey = '';
    if (!sourceKey || sourceKey === targetKey) return;
    if (!state.colDraftKeys.includes(sourceKey) || !state.colDraftKeys.includes(targetKey)) return;
    const next = state.colDraftKeys.filter(k => k !== sourceKey);
    next.splice(next.indexOf(targetKey), 0, sourceKey);
    state.colDraftKeys = next;
    renderColConfigDrawer();
  });

  $('#colConfigResetBtn').addEventListener('click', () => {
    state.colDraftKeys = [...DEFAULT_COL_KEYS];
    renderColConfigDrawer();
  });

  $('#colConfigSaveBtn').addEventListener('click', () => {
    state.colKeys = normalizeColKeys(state.colDraftKeys, false);
    try {
      localStorage.setItem(COL_STORAGE_KEY, JSON.stringify({ version: COL_CONFIG_VERSION, keys: state.colKeys }));
    } catch {}
    closeColConfigDrawer();
    renderTable();
    toast('列配置已应用');
  });

  /* 分页 */
  $('#pageSize').addEventListener('change', e => { state.pageSize = Number(e.target.value) || 25; state.page = 1; renderTable(); });
  $('#prevPage').addEventListener('click', () => { if (state.page > 1) { state.page -= 1; renderTable(); } });
  $('#nextPage').addEventListener('click', () => {
    const totalPages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize));
    if (state.page < totalPages) { state.page += 1; renderTable(); }
  });
  $('#pageButtons').addEventListener('click', e => {
    const btn = e.target.closest('[data-page]');
    if (!btn) return;
    state.page = Number(btn.dataset.page);
    renderTable();
  });
  $('#jumpPage').addEventListener('change', e => {
    const totalPages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize));
    state.page = Math.min(totalPages, Math.max(1, Number(e.target.value) || 1));
    renderTable();
  });

  /* 初始化控件选项与首次渲染 */
  initMulti('pickupWarehouseMulti', '请选择提货仓', OPTIONS.pickupWarehouses);
  initMulti('destinationWarehouseMulti', '请选择目的地仓', OPTIONS.destWarehouses);
  initMulti('platformMulti', '请选择平台', OPTIONS.platforms);
  initMulti('countryMulti', '请选择国家', OPTIONS.countries);
  initMulti('storeMulti', '请选择店铺', OPTIONS.stores);
  initMulti('teamMulti', '请选择团队', OPTIONS.teams);

  /* FBA 货件 / 发货单 / 提货单 跨页联动桥（localStorage） */
  const FBA_BRIDGE_KEY = 'dmp_fba_plan_v2_bridge';
  if (typeof window !== 'undefined' && window.location && window.location.search.includes('reset=1')) {
    try { localStorage.removeItem(FBA_BRIDGE_KEY); } catch {}
  }

  function readFbaBridge() {
    try {
      const raw = JSON.parse(localStorage.getItem(FBA_BRIDGE_KEY) || '{}');
      return {
        links: raw && typeof raw.links === 'object' && raw.links ? raw.links : {},
        shippingOrderLinks: raw && typeof raw.shippingOrderLinks === 'object' && raw.shippingOrderLinks ? raw.shippingOrderLinks : {},
        unlinkedPlans: Array.isArray(raw && raw.unlinkedPlans) ? raw.unlinkedPlans : [],
        v2PendingPlans: Array.isArray(raw && raw.v2PendingPlans) ? raw.v2PendingPlans : [],
        v2CustomPlans: Array.isArray(raw && raw.v2CustomPlans) ? raw.v2CustomPlans : [],
        v2Overrides: raw && typeof raw.v2Overrides === 'object' && raw.v2Overrides ? raw.v2Overrides : {},
        v2StatusFromUpstream: raw && typeof raw.v2StatusFromUpstream === 'object' && raw.v2StatusFromUpstream ? raw.v2StatusFromUpstream : {},
        fbaShipmentsMeta: raw && typeof raw.fbaShipmentsMeta === 'object' && raw.fbaShipmentsMeta ? raw.fbaShipmentsMeta : {},
        fbaShipmentOrderLinks: raw && typeof raw.fbaShipmentOrderLinks === 'object' && raw.fbaShipmentOrderLinks ? raw.fbaShipmentOrderLinks : {},
        autoShippingOrders: Array.isArray(raw && raw.autoShippingOrders) ? raw.autoShippingOrders : [],
        warehouseStockAdds: raw && typeof raw.warehouseStockAdds === 'object' && raw.warehouseStockAdds ? raw.warehouseStockAdds : {},
        v2PickupDemands: Array.isArray(raw && raw.v2PickupDemands) ? raw.v2PickupDemands : [],
        prelinkedShipments: Array.isArray(raw && raw.prelinkedShipments) ? raw.prelinkedShipments : []
      };
    } catch {
      return {
        links: {}, shippingOrderLinks: {}, unlinkedPlans: [], v2PendingPlans: [],
        v2CustomPlans: [], v2Overrides: {}, v2StatusFromUpstream: {}, fbaShipmentsMeta: {},
        fbaShipmentOrderLinks: {}, autoShippingOrders: [], warehouseStockAdds: {}, v2PickupDemands: [],
        prelinkedShipments: []
      };
    }
  }

  /* 当尚未访问过 FBA 货件页时，内置一份与 FBA 货件页一致的已同步货件快照种子，确保 V2 直接关联可用 */
  const DEFAULT_FBA_META_SEED = {
    FBA18ARC201: {
      id: 'fba-group-8', shipmentNo: 'FBA18ARC201', shipmentName: 'US-MIG200-ONT8-A', reference: '201ONT8A',
      center: 'ONT8', seller: 'ARCCAPTAIN主账号-US', countryCode: 'US', status: 'WORKING', shipmentOrderNo: '',
      children: [{ id: 'fba-8-1', sku: 'ARC-MIG200-US', product: '逆变焊机 MIG200', fnsku: 'X004MIG200', declared: 12, linkedPlans: [] }]
    },
    FBA18XYZ009: {
      id: 'fba-group-12', shipmentNo: 'FBA18XYZ009', shipmentName: 'US-MIG200-ONT8', reference: '209ONT8X',
      center: 'ONT8', seller: 'ARCCAPTAIN主账号-US', countryCode: 'US', status: 'WORKING', shipmentOrderNo: '',
      children: [{ id: 'fba-12-1', sku: 'ARC-MIG200-US', product: '逆变焊机 MIG200', fnsku: 'X004MIG200', declared: 18, linkedPlans: ['SP2611050001'] }]
    },
    FBA18ARC202: {
      id: 'fba-group-9', shipmentNo: 'FBA18ARC202', shipmentName: 'US-MIG200-FTW1-B', reference: '202FTW1B',
      center: 'FTW1', seller: 'ARCCAPTAIN主账号-US', countryCode: 'US', status: 'WORKING', shipmentOrderNo: '',
      children: [{ id: 'fba-9-1', sku: 'ARC-MIG200-US', product: '逆变焊机 MIG200', fnsku: 'X004MIG200', declared: 8, linkedPlans: [] }]
    },
    FBA18ARC203: {
      id: 'fba-group-10', shipmentNo: 'FBA18ARC203', shipmentName: 'US-MIG200-LGB8-C', reference: '203LGB8C',
      center: 'LGB8', seller: 'ARCCAPTAIN主账号-US', countryCode: 'US', status: 'WORKING', shipmentOrderNo: '',
      children: [{ id: 'fba-10-1', sku: 'ARC-MIG200-US', product: '逆变焊机 MIG200', fnsku: 'X004MIG200', declared: 15, linkedPlans: [] }]
    },
    FBA18TEST001: {
      id: 'fba-group-11', shipmentNo: 'FBA18TEST001', shipmentName: 'US-BATCH-LGB8', reference: '204TEST1',
      center: 'LGB8', seller: 'ARCCAPTAIN主账号-US', countryCode: 'US', status: 'WORKING', shipmentOrderNo: '',
      children: [{ id: 'fba-11-1', sku: 'TEST-BATCH-OK', product: 'TEST-LINK-INV-BATCH-OK', fnsku: '-', declared: 2, linkedPlans: [] }]
    },
    FBA19W5V3L7J: {
      id: 'fba-group-3', shipmentNo: 'FBA19W5V3L7J', shipmentName: 'CA-Foot Pedal-YYZ7', reference: '84MQKRVU',
      center: 'YYZ7', seller: 'ARCCAPTAIN主账号-CA', countryCode: 'CA', status: 'SHIPPED', shipmentOrderNo: '',
      children: [
        { id: 'fba-3-1', sku: '10230100501', product: '焊机脚踏开关（TIG通用）', fnsku: 'X004TXODRL', declared: 20, linkedPlans: [] },
        { id: 'fba-3-2', sku: '10230100401', product: '脚踏开关（MIG205MP专用）', fnsku: 'X00588G76B', declared: 36, linkedPlans: ['SHP20261111-05'] }
      ]
    },
    FBA19JV2DS11: {
      id: 'fba-group-6', shipmentNo: 'FBA19JV2DS11', shipmentName: 'US-MIG140-ONT8', reference: '8W2JA3LC',
      center: 'ONT8', seller: 'ARCCAP', countryCode: 'US', status: 'RECEIVING', shipmentOrderNo: 'DN20261108005',
      children: [
        { id: 'fba-6-1', sku: '140US260008', product: 'MIG140 便携式气体保护焊机（美规）', fnsku: 'X00800001', declared: 100, linkedPlans: [] },
        { id: 'fba-6-2', sku: '43201000001', product: '自动变光焊接面罩 Pro 黑金款', fnsku: 'X004LQ7279', declared: 60, linkedPlans: ['SHP20261106-03'] }
      ]
    },
    FBA19MULTI001: {
      id: 'fba-group-7', shipmentNo: 'FBA19MULTI001', shipmentName: 'US-MultiSKU-LGB8', reference: 'MULTI-001',
      center: 'LGB8', seller: 'ARCCAPTAIN_US', countryCode: 'US', status: 'WORKING', shipmentOrderNo: '',
      children: [
        { id: 'fba-7-1', sku: '10230100501', product: '焊机脚踏开关（TIG通用）', fnsku: 'X004Q36S81', declared: 20, linkedPlans: [] },
        { id: 'fba-7-2', sku: '140US260008', product: '电焊机 140A', fnsku: 'X004140US1', declared: 16, linkedPlans: [] },
        { id: 'fba-7-3', sku: '153US0000017', product: '送丝管耗材套装 S1 500W', fnsku: 'X004153S1A', declared: 38, linkedPlans: [] },
        { id: 'fba-7-4', sku: 'ARC-TIG200-US', product: '氩弧焊机 TIG200', fnsku: 'X004TIG200', declared: 16, linkedPlans: [] },
        { id: 'fba-7-5', sku: '42101000004', product: 'TIG 焊丝-不锈钢（无关SKU测试行）', fnsku: 'X0042104DE', declared: 25, linkedPlans: [] }
      ]
    },
    FBA19MIG200B: {
      id: 'fba-group-8', shipmentNo: 'FBA19MIG200B', shipmentName: 'US-MIG200-FNSKU-B', reference: 'MIG-B02',
      center: 'ONT8', seller: 'ARCCAPTAIN_US', countryCode: 'US', status: 'WORKING', shipmentOrderNo: '',
      children: [
        { id: 'fba-8-2', sku: 'ARC-MIG200-US', product: '逆变焊机 MIG200（新标FNSKU测试）', fnsku: 'X004MIG200B', declared: 20, linkedPlans: [] }
      ]
    },
    FBA19KK1234: {
      id: 'fba-group-9', shipmentNo: 'FBA19KK1234', shipmentName: 'US-KK123456-ONT8', reference: 'KK-001',
      center: 'ONT8', seller: 'ARCCAPTAIN_US', countryCode: 'US', status: 'WORKING', shipmentOrderNo: '',
      children: [
        { id: 'fba-9-1', sku: 'KK123456', product: '测试-KK123456', fnsku: 'X003KK1234', declared: 40, linkedPlans: [] },
        { id: 'fba-9-2', sku: 'TEST-BATCH-OK', product: '测试批量关联产品', fnsku: '-', declared: 2, linkedPlans: [] }
      ]
    }
  };

  function getSyncedFbaMetaMap(bridge) {
    const b = bridge || readFbaBridge();
    const meta = { ...(b.fbaShipmentsMeta || {}) };
    if (!Object.keys(meta).length) {
      Object.entries(DEFAULT_FBA_META_SEED).forEach(([k, v]) => {
        meta[k] = JSON.parse(JSON.stringify(v));
      });
    } else {
      Object.entries(DEFAULT_FBA_META_SEED).forEach(([k, v]) => {
        if (!meta[k]) meta[k] = JSON.parse(JSON.stringify(v));
      });
    }
    return meta;
  }

  function isStoreMatchForFba(planStore, seller) {
    const a = String(planStore || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const b = String(seller || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!a || !b) return true;
    if (a === b || b.includes(a) || a.includes(b)) return true;
    if (a.includes('ARCCAPTAIN') && b.includes('ARCCAP')) {
      const ca = a.endsWith('CA'), cb = b.endsWith('CA');
      const us = a.endsWith('US'), ub = b.endsWith('US') || b === 'ARCCAP';
      return (ca && cb) || (us && ub);
    }
    return false;
  }

  function writeFbaBridge(bridge) {
    try {
      localStorage.setItem(FBA_BRIDGE_KEY, JSON.stringify(bridge));
    } catch {}
  }

  function mapDestWarehouseFromFba(grp) {
    const seller = String(grp.seller || '').toUpperCase();
    if (seller.includes('CA')) return '跨跃猫美西一件代发仓 多伦多3仓';
    if (seller.includes('UK')) return 'UK-曼彻斯特海外仓';
    if (seller.includes('DE')) return 'DE-法兰克福海外仓';
    if (String(grp.center || '').toUpperCase() === 'LGB8') return 'LGB8-美西FBA仓';
    if (String(grp.center || '').toUpperCase() === 'ONT8') return 'ONT8-美西FBA仓';
    return '跨跃猫美西一件代发仓 美西仓';
  }

  function tryAutoGenerateDraftOrdersFromV2() {
    const bridge = readFbaBridge();
    const shipments = Object.values(bridge.fbaShipmentsMeta || {});
    if (!shipments.length) return 0;
    const planMap = new Map(rows.map(r => [r.planNo, r]));
    let createdCount = 0;
    const touchedPlanMap = new Map();
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 19);

    shipments.forEach(grp => {
      if (!grp || !grp.shipmentNo) return;
      if (bridge.fbaShipmentOrderLinks[grp.shipmentNo] || grp.shipmentOrderNo) return;
      if (['DELETED', 'CANCELLED', 'ABANDONED'].includes(grp.status)) return;
      const children = grp.children || [];
      if (!children.length) return;
      if (children.some(c => !c.linkedPlans || !c.linkedPlans.length)) return;
      const linkedPlanNos = [...new Set(children.flatMap(c => c.linkedPlans || []))];
      const linkedPlans = linkedPlanNos.map(no => planMap.get(no)).filter(Boolean);
      if (linkedPlans.length !== linkedPlanNos.length) return;
      if (!linkedPlans.every(p => p.status === 'pending_shipping_order')) return;

      const orderNo = `SO${nowStr.slice(2, 10).replace(/-/g, '')}${String(Math.floor(1000 + Math.random() * 8999))}`;
      const items = children.map(c => {
        const pNo = (c.linkedPlans || [])[0] || '';
        const planObj = planMap.get(pNo);
        const qty = Number(c.declared || planObj?.planShipQty || 0);
        return {
          sku: c.sku,
          name: c.product || planObj?.productName || c.sku,
          plan: pNo,
          remark: planObj?.remark || '',
          declare: qty,
          planQty: Number(planObj?.planShipQty || qty),
          pick: 0,
          ship: qty,
          shipped: 0,
          receive: 0,
          status: '草稿'
        };
      });
      const totalDecl = items.reduce((s, it) => s + Number(it.declare || 0), 0);
      bridge.autoShippingOrders = bridge.autoShippingOrders.filter(o => o.fbaShipmentNo !== grp.shipmentNo);
      bridge.autoShippingOrders.unshift({
        id: orderNo,
        creator: '系统自动生成',
        created: nowStr.slice(0, 10),
        status: '草稿',
        logistics: '未提交',
        from: '跨跃猫物流仓',
        to: mapDestWarehouseFromFba(grp),
        shipMode: '本地仓发货',
        channel: '—',
        transport: '海卡（6000）',
        provider: '—',
        country: grp.countryCode === 'US' ? '美国 - US' : (grp.countryCode || '美国 - US'),
        warehouseType: '平台仓',
        shipmentNo: grp.shipmentNo,
        fbaShipmentNo: grp.shipmentNo,
        referenceId: grp.reference || grp.shipmentName || '—',
        remark: `由 FBA 货件 ${grp.shipmentNo} 全量复核通过自动生成`,
        plans: linkedPlanNos.length,
        skus: items.length,
        planQty: items.reduce((s, it) => s + Number(it.planQty || 0), 0),
        declare: totalDecl,
        pick: 0,
        ship: totalDecl,
        receive: 0,
        pendingReceive: 0,
        items
      });
      bridge.fbaShipmentOrderLinks[grp.shipmentNo] = orderNo;
      bridge.shippingOrderDestMap = bridge.shippingOrderDestMap || {};
      bridge.shippingOrderDestMap[orderNo] = mapDestWarehouseFromFba(grp);
      grp.shipmentOrderNo = orderNo;
      linkedPlans.forEach(p => touchedPlanMap.set(p.planNo, p));
      createdCount += 1;
    });

    touchedPlanMap.forEach(p => {
      const syncedShipNos = (p.fbaLinks || [])
        .filter(x => x && x.syncState !== 'prelinked')
        .map(x => x.shipmentNo)
        .filter(Boolean);
      const rawNos = syncedShipNos.length
        ? syncedShipNos
        : String(p.fbaShipmentNo || '').split(/[、,，]+/).map(s => s.trim()).filter(Boolean);
      const linkedFromMeta = shipments
        .filter(g => (g.children || []).some(c => (c.linkedPlans || []).includes(p.planNo)))
        .map(g => g.shipmentNo);
      const shipNos = [...new Set([...rawNos, ...linkedFromMeta])];
      const hasPendingPrelink = (bridge.prelinkedShipments || []).some(pr => pr && pr.planNo === p.planNo)
        || (p.fbaLinks || []).some(x => x && x.syncState === 'prelinked');
      const allOrderNos = [...new Set(shipNos.map(no => {
        if (bridge.fbaShipmentOrderLinks[no]) return bridge.fbaShipmentOrderLinks[no];
        const metaGrp = bridge.fbaShipmentsMeta && bridge.fbaShipmentsMeta[no];
        return (metaGrp && metaGrp.shipmentOrderNo) || '';
      }).filter(Boolean))];
      const mergedOrderNos = allOrderNos.join('、');
      const allShipmentsGenerated = !hasPendingPrelink && shipNos.length > 0 && shipNos.every(no => {
        if (bridge.fbaShipmentOrderLinks[no]) return true;
        const metaGrp = bridge.fbaShipmentsMeta && bridge.fbaShipmentsMeta[no];
        return Boolean(metaGrp && metaGrp.shipmentOrderNo);
      });
      p.shippingOrderNo = mergedOrderNos;
      p.updatedAt = nowStr;
      bridge.shippingOrderLinks[p.planNo] = mergedOrderNos;
      if (allShipmentsGenerated) {
        p.status = 'pending_ship';
        bridge.v2Overrides[p.planNo] = {
          ...(bridge.v2Overrides[p.planNo] || {}),
          status: 'pending_ship',
          bridgeVer: 2,
          updatedAt: nowStr
        };
        bridge.v2StatusFromUpstream[p.planNo] = {
          ...(bridge.v2StatusFromUpstream[p.planNo] || {}),
          status: 'pending_ship',
          arrivalSubStatus: '',
          shippingOrderNo: mergedOrderNos
        };
        addLog(p.id, '自动生成发货单', `关联的全部 FBA 货件（${shipNos.join('、')}）均已生成草稿发货单（${mergedOrderNos}），计划进入「待发货」`);
      } else {
        bridge.v2StatusFromUpstream[p.planNo] = {
          ...(bridge.v2StatusFromUpstream[p.planNo] || {}),
          status: 'pending_shipping_order',
          arrivalSubStatus: '',
          shippingOrderNo: mergedOrderNos
        };
        addLog(p.id, '部分货件生成发货单', `已生成草稿发货单（${mergedOrderNos}），其余关联货件尚未全部生单，计划暂保持「待生成发货单」`);
      }
    });

    if (createdCount > 0) writeFbaBridge(bridge);
    return createdCount;
  }

  function applyFbaBridgeToV2Rows() {
    const bridge = readFbaBridge();
    bridge.v2CustomPlans.forEach(cp => {
      if (!rows.some(r => r.planNo === cp.planNo)) {
        const migrated = { ...cp, _custom: true };
        if (migrated.status === 'pending_ship' && !migrated.shippingOrderNo) {
          migrated.status = migrated.team === '亚马逊团队'
            ? (migrated.fbaShipmentNo ? 'pending_shipping_order' : 'pending_fba_create')
            : 'pending_shipping_order';
        }
        rows.unshift(migrated);
        if (!logsByPlan.has(cp.id)) addLog(cp.id, '新建', `新建发货计划 ${cp.planNo}`);
      }
    });
    const unlinkedSet = new Set(bridge.unlinkedPlans);
    const metaMap = getSyncedFbaMetaMap(bridge);
    rows.forEach(r => {
      const ov = bridge.v2Overrides[r.planNo];
      if (ov && typeof ov === 'object') {
        if (ov.bridgeVer === 2 && ov.status && STATUS_META[ov.status]) {
          r.status = ov.status;
          if (ov.arrivalSubStatus !== undefined) r.arrivalSubStatus = ov.arrivalSubStatus;
        }
        if (ov.pickupWarehouse !== undefined) r.pickupWarehouse = normalizePickupAllocs(ov.pickupWarehouse, r.planShipQty);
        if (ov.updatedAt) r.updatedAt = ov.updatedAt;
      }
      r.pickupWarehouse = normalizePickupAllocs(r.pickupWarehouse, r.planShipQty);
      const SEED_PICKUP_MAP = {
        SP2611060001: 'TH2611160003',
        SP2611040001: 'TH2611120005',
        SP2611050002: 'TH2611150004',
        SP2611050003: 'TH2611170002',
        SP2611040002: 'TH2611100006',
        SP2611170002: 'TH2611170001'
      };
      if (bridge.pickupOrderLinks && bridge.pickupOrderLinks[r.planNo] !== undefined) {
        r.pickupOrderNo = bridge.pickupOrderLinks[r.planNo];
      } else if (!r.pickupOrderNo && SEED_PICKUP_MAP[r.planNo]) {
        r.pickupOrderNo = SEED_PICKUP_MAP[r.planNo];
      } else if (!r.pickupOrderNo && ['pending_shipping_order', 'pending_ship', 'pending_arrival', 'completed'].includes(r.status)) {
        const planDigits = String(r.planNo || '').replace(/\D/g, '');
        const yymmdd = planDigits.length >= 6 ? planDigits.slice(0, 6) : '261118';
        const tail = planDigits.length >= 10 ? planDigits.slice(-4) : String(r.id).padStart(4, '0');
        r.pickupOrderNo = `TH${yymmdd}${tail}`;
      }
      if (bridge.shippingOrderLinks && bridge.shippingOrderLinks[r.planNo] !== undefined) {
        r.shippingOrderNo = bridge.shippingOrderLinks[r.planNo];
      }
      if (unlinkedSet.has(r.planNo)) {
        r.fbaShipmentNo = '';
        r.fbaRefId = '';
        r.fbaLinkCount = 0;
        r.fbaLinkDeclaredQty = 0;
        r.fbaLinks = [];
        r.planDiffOverride = null;
      }
      const link = bridge.links[r.planNo];
      if (link && link.shipmentNo) {
        r.fbaShipmentNo = link.shipmentNo;
        r.fbaRefId = link.shipmentName || '';
        r.fbaLinkCount = Number(link.shipmentCount || String(link.shipmentNo).split(/[、,，]+/).filter(Boolean).length || 1);
        r.fbaLinkDeclaredQty = Number(link.declaredTotal || 0);
        if (Array.isArray(link.items)) {
          r.fbaLinks = link.items.map(it => ({ ...it }));
        } else {
          const nos = String(link.shipmentNo).split(/[、,，]+/).map(s => s.trim()).filter(Boolean);
          r.fbaLinks = nos.map(no => {
            const grp = metaMap[no];
            const ch = grp && (grp.children || []).find(c => (c.linkedPlans || []).includes(r.planNo) || String(c.sku).toLowerCase() === String(r.sku).toLowerCase());
            return {
              shipmentNo: no,
              shipmentName: (grp && grp.shipmentName) || '',
              sku: r.sku,
              declaredQty: ch ? Number(ch.declared || 0) : 0,
              syncState: grp ? 'synced' : 'prelinked',
              shippingOrderNo: (grp && grp.shipmentOrderNo) || (bridge.fbaShipmentOrderLinks && bridge.fbaShipmentOrderLinks[no]) || ''
            };
          });
        }
      } else if (!Array.isArray(r.fbaLinks)) {
        r.fbaLinks = r.fbaShipmentNo
          ? String(r.fbaShipmentNo).split(/[、,，]+/).map(s => s.trim()).filter(Boolean).map(no => ({
              shipmentNo: no,
              shipmentName: r.fbaRefId || '',
              sku: r.sku,
              declaredQty: Number(r.fbaLinkDeclaredQty || r.planShipQty || 0),
              syncState: 'synced',
              shippingOrderNo: r.shippingOrderNo || ''
            }))
          : [];
      }
      const up = bridge.v2StatusFromUpstream[r.planNo];
      if (up && typeof up === 'object' && STATUS_META[up.status]) {
        r.status = up.status;
        r.arrivalSubStatus = up.arrivalSubStatus || '';
        if (up.planDiff !== undefined) r.planDiffOverride = up.planDiff;
        if (up.shippingOrderNo !== undefined) r.shippingOrderNo = up.shippingOrderNo;
        if (up.fbaShipmentNo !== undefined) r.fbaShipmentNo = up.fbaShipmentNo;
        if (up.fbaRefId !== undefined) r.fbaRefId = up.fbaRefId;
      }
    });
  }

  function publishV2PlansToBridge() {
    const bridge = readFbaBridge();
    bridge.v2CustomPlans = rows.filter(r => r._custom);
    bridge.v2Overrides = {};
    rows.forEach(r => {
      bridge.v2Overrides[r.planNo] = {
        bridgeVer: 2,
        status: r.status,
        arrivalSubStatus: r.arrivalSubStatus || '',
        pickupWarehouse: r.pickupWarehouse,
        updatedAt: r.updatedAt
      };
    });
    const toCandidateObj = r => ({
      id: `v2-plan-${r.id}`,
      plan: r.planNo,
      team: r.team,
      platform: r.platform === '亚马逊' ? 'Amazon' : r.platform,
      sku: r.sku,
      msku: r.sellerSku || r.sku,
      fnsku: r.fnsku || '-',
      product: r.productName,
      store: r.store,
      center: r.destWarehouse,
      status: (STATUS_META[r.status] || {}).label || r.status,
      statusKey: r.status,
      quantity: r.planShipQty,
      shipDate: r.estShipDate,
      arrivalDate: r.estArrivalDate,
      remark: r.remark || '',
      pickupSummary: formatPickupSummary(r.pickupWarehouse),
      pickupWarehouse: normalizePickupAllocs(r.pickupWarehouse, r.planShipQty),
      fromV2: true
    });
    bridge.v2PendingPlans = rows
      .filter(r => r.team === '亚马逊团队' && ['pending_fba_create', 'pending_review', 'pending_shipping_order'].includes(r.status))
      .map(toCandidateObj);
    bridge.v2ShipOrderCandidates = rows
      .filter(r => r.status === 'pending_shipping_order' && !r.shippingOrderNo)
      .map(toCandidateObj);
    bridge.v2PickupDemands = rows
      .filter(r => ['pending_shipping_order', 'pending_ship', 'pending_arrival', 'completed'].includes(r.status))
      .map(r => ({
        planNo: r.planNo,
        sku: r.sku,
        lingxingSku: r.lingxingSku || r.sku,
        productName: r.productName,
        team: r.team,
        opsOwner: r.opsOwner || '—',
        platform: r.platform || '—',
        store: r.store || '—',
        country: r.country || '—',
        planRemark: r.remark || '',
        fnsku: r.fnsku || '—',
        supplierCode: r.supplierCode || '—',
        destWarehouse: r.destWarehouse || '—',
        shipMethod: r.shipMethod || '—',
        expectedDeliveryDate: r.expectedDeliveryDate || r.estArrivalDate || '—',
        statusKey: r.status,
        statusLabel: (STATUS_META[r.status] || {}).label || r.status,
        shippingOrderNo: r.shippingOrderNo || '',
        shipWarehouse: r.shipWarehouse,
        planShipQty: r.planShipQty,
        updatedAt: r.updatedAt || '',
        allocs: normalizePickupAllocs(r.pickupWarehouse, r.planShipQty).filter(a => OPTIONS.pickupWarehouses.includes(a.warehouse))
      }));
    writeFbaBridge(bridge);
  }

  /* ===================== 发货计划 V2：关联 FBA 货件（1对多 + 预关联 + 一次性关联完成） ===================== */
  const FBA_SHIPMENT_STATUS_LABEL = {
    UNCONFIRMED: '未确认',
    WORKING: '待发货-已创建',
    READY_TO_SHIP: '待发货-已装箱',
    SHIPPED: '运输中-已取件',
    IN_TRANSIT: '运输中-已通知',
    DELIVERED: '已到达-待登记',
    CHECKED_IN: '已到达-待入库',
    RECEIVING: '已到达-入库中',
    CLOSED: '已完成'
  };

  let v2FbaLinkState = { items: [], activeIdx: 0, search: '', lxSkuFilter: '', fnskuFilter: '', storeFilter: '', centerFilter: '', hideUnrelated: true, hideOccupied: true };

  function getActiveV2FbaItem() {
    return v2FbaLinkState.items[v2FbaLinkState.activeIdx] || null;
  }

  function findMatchedChildInGroup(grp, plan) {
    if (!grp || !Array.isArray(grp.children)) return null;
    const pLxSku = String(plan.lingxingSku || '').trim().toLowerCase();
    const pFnsku = String(plan.fnsku || '').trim().toLowerCase();
    if (!pLxSku || pLxSku === '-') return null;
    const sameLxSku = grp.children.filter(c => {
      const cSku = String(c.sku || '').trim().toLowerCase();
      const cLx = String(c.lingxingSku || '').trim().toLowerCase();
      return cSku === pLxSku || cLx === pLxSku;
    });
    if (!sameLxSku.length) return null;
    if (pFnsku && pFnsku !== '-') {
      const exactFnsku = sameLxSku.find(c => String(c.fnsku || '').trim().toLowerCase() === pFnsku);
      if (exactFnsku) return exactFnsku;
    }
    return sameLxSku[0];
  }

  function hasV2FbaQueryFilters() {
    return Boolean(
      splitTokens(v2FbaLinkState.search || '').length ||
      String(v2FbaLinkState.lxSkuFilter || '').trim() ||
      String(v2FbaLinkState.fnskuFilter || '').trim() ||
      String(v2FbaLinkState.storeFilter || '').trim() ||
      String(v2FbaLinkState.centerFilter || '').trim()
    );
  }

  function matchV2FbaGroupFilters(grp) {
    const tokens = splitTokens(v2FbaLinkState.search || '');
    const storeQ = String(v2FbaLinkState.storeFilter || '').trim().toLowerCase();
    const centerQ = String(v2FbaLinkState.centerFilter || '').trim().toLowerCase();
    if (tokens.length) {
      const hay = `${grp.shipmentNo} ${grp.shipmentName || ''} ${grp.reference || ''}`.toLowerCase();
      if (!tokens.some(t => hay.includes(t))) return false;
    }
    if (storeQ) {
      const s = String(grp.seller || '').toLowerCase();
      if (!s.includes(storeQ) && !storeQ.includes(s)) return false;
    }
    if (centerQ && !String(grp.center || '').toLowerCase().includes(centerQ)) return false;
    return true;
  }

  function matchV2FbaChildFilters(ch) {
    const lxQ = String(v2FbaLinkState.lxSkuFilter || '').trim().toLowerCase();
    const fnQ = String(v2FbaLinkState.fnskuFilter || '').trim().toLowerCase();
    if (lxQ) {
      const cSku = String((ch && ch.sku) || '').toLowerCase();
      const cLx = String((ch && ch.lingxingSku) || '').toLowerCase();
      if (!cSku.includes(lxQ) && !cLx.includes(lxQ)) return false;
    }
    if (fnQ) {
      const cFn = String((ch && ch.fnsku) || '').toLowerCase();
      if (!cFn.includes(fnQ)) return false;
    }
    return true;
  }

  function getCandidateFbaShipmentsForPlan(plan, metaMap, _searchVal, pickedSet, hideUnrelated = true, hideOccupied = true) {
    const picked = pickedSet || new Set();
    const list = [];
    const pLxSku = String(plan.lingxingSku || '').trim().toLowerCase();
    const pFnsku = String(plan.fnsku || '').trim().toLowerCase();
    const getModalOccupiedForChild = (shipmentNo, ch) => {
      const res = [];
      const cSku = String((ch && ch.sku) || '').trim().toLowerCase();
      const cLx = String((ch && ch.lingxingSku) || '').trim().toLowerCase();
      const cFn = String((ch && ch.fnsku) || '').trim().toLowerCase();
      (v2FbaLinkState.items || []).forEach(other => {
        if (!other || !other.plan || other.plan.planNo === plan.planNo) return;
        if (!other.pickedSyncedNos.has(shipmentNo)) return;
        const oLx = String(other.plan.lingxingSku || '').trim().toLowerCase();
        const oFn = String(other.plan.fnsku || '').trim().toLowerCase();
        const sameSku = oLx && oLx !== '-' && (cSku === oLx || cLx === oLx);
        const sameFn = !oFn || oFn === '-' || !cFn || cFn === '-' || oFn === cFn;
        if (sameSku && sameFn) res.push(`${other.plan.planNo}(本弹窗已选)`);
      });
      return res;
    };

    Object.values(metaMap || {}).forEach(grp => {
      if (!grp || !grp.shipmentNo) return;
      if (['DELETED', 'CANCELLED', 'ABANDONED'].includes(grp.status)) return;
      const isPicked = picked.has(grp.shipmentNo);
      if (!isPicked && !matchV2FbaGroupFilters(grp)) return;
      const matchedChild = findMatchedChildInGroup(grp, plan);
      const storeOk = isStoreMatchForFba(plan.store, grp.seller);
      const childrenToRender = (!hideUnrelated && Array.isArray(grp.children) && grp.children.length)
        ? grp.children
        : (matchedChild ? [matchedChild] : (isPicked && grp.children && grp.children[0] ? [grp.children[0]] : (hideUnrelated ? [] : (grp.children || []))));

      if (!childrenToRender.length) return;

      childrenToRender.filter(targetChild => isPicked || matchV2FbaChildFilters(targetChild)).forEach(targetChild => {
        const cSku = String((targetChild && targetChild.sku) || '').trim().toLowerCase();
        const cLx = String((targetChild && targetChild.lingxingSku) || '').trim().toLowerCase();
        const cFnsku = String((targetChild && targetChild.fnsku) || '').trim().toLowerCase();
        const skuMismatch = !pLxSku || pLxSku === '-' || (cSku !== pLxSku && cLx !== pLxSku);
        const fnskuMismatch = Boolean(pFnsku && pFnsku !== '-' && cFnsku && cFnsku !== '-' && cFnsku !== pFnsku);
        const isRowPicked = Boolean(isPicked && (!matchedChild || targetChild === matchedChild));
        const persistedOccupied = ((targetChild && targetChild.linkedPlans) || []).filter(p => p !== plan.planNo);
        const modalOccupied = getModalOccupiedForChild(grp.shipmentNo, targetChild);
        const occupiedBy = Array.from(new Set([...persistedOccupied, ...modalOccupied]));
        if (hideOccupied && !isRowPicked && occupiedBy.length) return;
        const childSku = targetChild ? (targetChild.sku || '—') : '—';
        const lingxingSku = targetChild ? (targetChild.lingxingSku || targetChild.sku || '—') : '—';
        const childFnsku = targetChild ? (targetChild.fnsku || '—') : '—';
        const childProduct = targetChild ? (targetChild.product || targetChild.name || targetChild.productName || childSku) : '—';
        list.push({
          shipmentNo: grp.shipmentNo,
          shipmentName: grp.shipmentName || '—',
          reference: grp.reference || '',
          status: grp.status || 'WORKING',
          seller: grp.seller || '',
          center: grp.center || '',
          shipmentOrderNo: grp.shipmentOrderNo || '',
          declaredQty: targetChild ? Number(targetChild.declared || 0) : 0,
          childSku,
          lingxingSku,
          childFnsku,
          childProduct,
          occupiedBy,
          skuMismatch,
          fnskuMismatch,
          isMatch: Boolean(!skuMismatch && !fnskuMismatch && storeOk),
          isPicked: isRowPicked
        });
      });
    });
    list.sort((a, b) => {
      if (a.isPicked !== b.isPicked) return a.isPicked ? -1 : 1;
      if (a.skuMismatch !== b.skuMismatch) return a.skuMismatch ? 1 : -1;
      if (a.occupiedBy.length !== b.occupiedBy.length) return a.occupiedBy.length - b.occupiedBy.length;
      if (a.isMatch !== b.isMatch) return a.isMatch ? -1 : 1;
      return a.shipmentNo.localeCompare(b.shipmentNo);
    });
    return list;
  }

  function calcItemLinkStats(item, metaMap) {
    const plan = item.plan;
    let syncedQty = 0;
    const syncedList = [];
    item.pickedSyncedNos.forEach(sNo => {
      const grp = metaMap[sNo];
      const ch = grp ? (findMatchedChildInGroup(grp, plan) || (grp.children && grp.children[0])) : null;
      const q = ch ? Number(ch.declared || 0) : Number(item.knownQtyMap[sNo] || 0);
      syncedQty += q;
      syncedList.push({
        shipmentNo: sNo,
        shipmentName: (grp && grp.shipmentName) || '',
        declaredQty: q,
        shippingOrderNo: (grp && grp.shipmentOrderNo) || ''
      });
    });
    const totalCount = syncedList.length;
    const planQty = Number(plan.planShipQty || 0);
    const diff = syncedQty - planQty;
    return { syncedQty, syncedList, totalCount, planQty, hasPrelink: false, diff };
  }

  function renderV2FbaModal() {
    const bridge = readFbaBridge();
    const metaMap = getSyncedFbaMetaMap(bridge);
    const activeItem = getActiveV2FbaItem();
    if (!activeItem) return;

    const sidebar = $('#v2FbaSidebar');
    sidebar.classList.remove('hidden');
    const doneCnt = v2FbaLinkState.items.filter(it => it.pickedSyncedNos.size > 0).length;
    $('#v2FbaSidebarProgress').textContent = `${doneCnt} / ${v2FbaLinkState.items.length}`;
    const canRemoveNav = v2FbaLinkState.items.length > 1;
    $('#v2FbaSidebarList').innerHTML = v2FbaLinkState.items.map((it, idx) => {
      const st = calcItemLinkStats(it, metaMap);
      const cls = idx === v2FbaLinkState.activeIdx ? 'active' : '';
      const statusTag = st.totalCount === 0
        ? '<span style="color:#909399">未选货件</span>'
        : st.diff === 0
          ? `<span style="color:#52a31b">${st.totalCount} 货件 · 无差异</span>`
          : `<span style="color:#f56c6c">${st.totalCount} 货件 · 差 ${st.diff > 0 ? `+${st.diff}` : st.diff}</span>`;
      const removeBtn = canRemoveNav
        ? `<button class="spv2-fba-nav-remove" type="button" data-v2fba-remove="${idx}" aria-label="移出 ${esc(it.plan.planNo)}" title="移出本次关联">✕</button>`
        : '';
      return `<div class="spv2-fba-nav-item ${cls}" role="button" tabindex="0" data-v2fba-nav="${idx}">
        <div class="spv2-fba-nav-main">
          <div class="spv2-fba-nav-top"><span>${esc(it.plan.planNo)}</span>${statusTag}</div>
          <div class="spv2-fba-nav-sub">${esc(it.plan.sku)} · 计划 ${it.plan.planShipQty} 件</div>
        </div>
        ${removeBtn}
      </div>`;
    }).join('');

    const stats = calcItemLinkStats(activeItem, metaMap);
    const plan = activeItem.plan;
    let diffText = '—';
    let diffCls = '';
    if (stats.totalCount > 0) {
      if (stats.diff === 0) {
        diffText = '0（完全匹配）';
        diffCls = 'is-ok';
      } else {
        diffText = `${stats.diff > 0 ? `+${stats.diff}` : stats.diff}（提交待复核）`;
        diffCls = 'is-err';
      }
    }
    const copySvg = '<svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.6" height="6.6" rx="1.2"/><path d="M8 4V2.6A1.6 1.6 0 0 0 6.4 1H2.6A1.6 1.6 0 0 0 1 2.6v3.8A1.6 1.6 0 0 0 2.6 8H4"/></svg>';
    const mkCopyBtn = (label, val) => (val && val !== '-')
      ? `<button class="spv2-copy-btn" type="button" data-v2fba-copy="${esc(val)}" data-v2fba-copy-label="${esc(label)}" title="复制${esc(label)}" aria-label="复制${esc(label)}">${copySvg}</button>`
      : '';
    const pSku = plan.sku || '-';
    const pLxSku = plan.lingxingSku || '-';
    const pAsin = plan.asin || '-';
    const pFnsku = plan.fnsku || '-';
    $('#v2FbaPlanCtx').innerHTML = `
      <div class="spv2-fba-ctx-item"><span>发货计划号</span><b title="${esc(plan.planNo)}">${esc(plan.planNo)}</b></div>
      <div class="spv2-fba-ctx-item"><span>SKU</span><b title="${esc(pSku)}">${esc(pSku)}</b></div>
      <div class="spv2-fba-ctx-item"><span>领星 SKU</span><div class="spv2-fba-ctx-val"><b class="${pLxSku !== '-' ? 'spv2-fba-ctx-highlight' : ''}" title="${esc(pLxSku)}">${esc(pLxSku)}</b>${mkCopyBtn('领星 SKU', pLxSku)}</div></div>
      <div class="spv2-fba-ctx-item"><span>ASIN</span><b title="${esc(pAsin)}">${esc(pAsin)}</b></div>
      <div class="spv2-fba-ctx-item"><span>FNSKU</span><div class="spv2-fba-ctx-val"><b class="${pFnsku !== '-' ? 'spv2-fba-ctx-highlight' : ''}" title="${esc(pFnsku)}">${esc(pFnsku)}</b>${mkCopyBtn('FNSKU', pFnsku)}</div></div>
      <div class="spv2-fba-ctx-divider" aria-hidden="true"></div>
      <div class="spv2-fba-ctx-item"><span>计划发货数量</span><b>${stats.planQty} 件</b></div>
      <div class="spv2-fba-ctx-item"><span>已选申报合计</span><b>${stats.syncedQty} 件</b></div>
      <div class="spv2-fba-ctx-item"><span>计划差额</span><b class="${diffCls}">${esc(diffText)}</b></div>
    `;

    const hasQueried = hasV2FbaQueryFilters();
    const hideUnrelated = v2FbaLinkState.hideUnrelated !== false;
    const hideOccupied = v2FbaLinkState.hideOccupied !== false;
    if ($('#v2FbaHideUnrelatedCheck')) $('#v2FbaHideUnrelatedCheck').checked = hideUnrelated;
    if ($('#v2FbaHideOccupiedCheck')) $('#v2FbaHideOccupiedCheck').checked = hideOccupied;
    const cands = getCandidateFbaShipmentsForPlan(plan, metaMap, v2FbaLinkState.search, activeItem.pickedSyncedNos, hideUnrelated, hideOccupied);
    const tbody = $('#v2FbaTableBody');
    if (!cands.length) {
      const emptyMsg = hideUnrelated
        ? '当前暂无匹配本计划领星 SKU 的 FBA 货件明细（可取消勾选右上角「隐藏同货件其他无关 SKU」查看全部货件明细）'
        : '未查询到匹配的 FBA 货件明细';
      tbody.innerHTML = `<tr><td colspan="9" style="padding:44px 12px;color:#909399">${emptyMsg}</td></tr>`;
    } else {
      tbody.innerHTML = cands.map(c => {
        const picked = Boolean(c.isPicked);
        const lockedDn = Boolean(picked && c.shipmentOrderNo);
        const occupiedLock = Boolean(!picked && c.occupiedBy.length);
        const mismatchLock = Boolean(!picked && c.skuMismatch);
        const disabledLock = lockedDn || occupiedLock || mismatchLock;
        const lockTitle = lockedDn
          ? `已生成发货单 ${c.shipmentOrderNo}，不可取消勾选`
          : (mismatchLock
            ? `该货件不含计划领星SKU（${plan.lingxingSku || '-'}），不可关联`
            : (occupiedLock ? `已被 ${c.occupiedBy.join('、')} 占用` : ''));
        const subNote = c.occupiedBy.length
          ? `<div style="font-size:11px;color:#e6a23c">已关联 ${esc(c.occupiedBy.join('、'))}</div>`
          : (mismatchLock
            ? `<div style="font-size:11px;color:#f56c6c">不含计划领星SKU，不可关联</div>`
            : (c.shipmentOrderNo ? `<div style="font-size:11px;color:#1677ff">发货单 ${esc(c.shipmentOrderNo)}</div>` : ''));
        const trCls = [picked ? 'is-picked' : '', disabledLock ? 'is-locked' : ''].filter(Boolean).join(' ');
        const skuText = c.lingxingSku || c.childSku;
        const copyNoBtn = `<button class="spv2-copy-btn" type="button" data-v2fba-copy="${esc(c.shipmentNo)}" data-v2fba-copy-label="FBA 货件单号" title="复制 FBA 货件单号" aria-label="复制 ${esc(c.shipmentNo)}"><svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.6" height="6.6" rx="1.2"/><path d="M8 4V2.6A1.6 1.6 0 0 0 6.4 1H2.6A1.6 1.6 0 0 0 1 2.6v3.8A1.6 1.6 0 0 0 2.6 8H4"/></svg></button>`;
        return `<tr class="${trCls}">
          <td><input type="checkbox" class="spv2-check-lg" data-v2fba-pick="${esc(c.shipmentNo)}" ${picked ? 'checked' : ''} ${disabledLock ? `disabled title="${esc(lockTitle)}"` : ''}></td>
          <td title="${esc(c.shipmentNo)}"><div class="spv2-fba-ctx-val"><b>${esc(c.shipmentNo)}</b>${copyNoBtn}</div>${subNote}</td>
          <td title="${esc(c.shipmentName)}">${esc(c.shipmentName)}</td>
          <td title="${esc(skuText)}">${esc(skuText)}</td>
          <td title="${esc(c.childFnsku)}">${esc(c.childFnsku)}</td>
          <td title="${esc(c.childProduct)}">${esc(c.childProduct)}</td>
          <td title="${esc(c.seller || '—')}">${esc(c.seller || '—')}</td>
          <td title="${esc(c.center || '—')}">${esc(c.center || '—')}</td>
          <td><b>${c.declaredQty}</b></td>
        </tr>`;
      }).join('');
    }
    const selectableCands = cands.filter(c => !(activeItem.pickedSyncedNos.has(c.shipmentNo) && c.shipmentOrderNo) && !(!activeItem.pickedSyncedNos.has(c.shipmentNo) && (c.occupiedBy.length || c.skuMismatch)));
    $('#v2FbaSelectAllVisible').checked = selectableCands.length > 0 && selectableCands.every(c => activeItem.pickedSyncedNos.has(c.shipmentNo));
    $('#v2FbaSelectAllVisible').disabled = selectableCands.length === 0;
    const clearBtn = $('#v2FbaClearPlanLinksBtn');
    if (clearBtn) {
      clearBtn.hidden = activeItem.pickedSyncedNos.size === 0;
    }

    let totalPickedPlans = 0;
    let totalPickedShipments = 0;
    let totalZeroDiffPlans = 0;
    let totalDiffPlans = 0;
    v2FbaLinkState.items.forEach(it => {
      const s = calcItemLinkStats(it, metaMap);
      if (s.totalCount > 0) {
        totalPickedPlans += 1;
        totalPickedShipments += s.totalCount;
        if (s.diff === 0) totalZeroDiffPlans += 1;
        else totalDiffPlans += 1;
      }
    });
    const zeroStyle = totalZeroDiffPlans > 0 ? ' style="color:#52a31b"' : '';
    const diffStyle = totalDiffPlans > 0 ? ' style="color:#f56c6c"' : '';
    $('#v2FbaFooterSummary').innerHTML = `
      <span class="spv2-footer-stat">待关联计划 <em>${v2FbaLinkState.items.length}</em> 条</span>
      <span class="spv2-footer-stat">已选货件 <em>${totalPickedShipments}</em> 个</span>
      <span class="spv2-footer-stat">无差异 <em${zeroStyle}>${totalZeroDiffPlans}</em> 条</span>
      <span class="spv2-footer-stat">存在差异 <em${diffStyle}>${totalDiffPlans}</em> 条</span>
    `;
    if ($('#v2FbaSubmitBtn')) {
      $('#v2FbaSubmitBtn').textContent = totalPickedPlans > 0 ? `确认关联（已配 ${totalPickedPlans} 条）` : '确认关联';
    }
  }

  const v2FbaImportState = { file: null, rowCount: 0, error: '', errors: [], parsedRows: [], groupedPlans: [], onlyErrors: false };
  let v2FbaPendingSubmitSource = 'query';

  function switchV2FbaTab(tab) {
    const modal = $('#v2FbaLinkModal');
    if (!modal) return;
    modal.querySelectorAll('[data-fba-tab]').forEach(btn => {
      const active = btn.dataset.fbaTab === tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    modal.querySelectorAll('[data-fba-panel]').forEach(p => {
      p.hidden = p.dataset.fbaPanel !== tab;
    });
    modal.querySelectorAll('[data-fba-footer]').forEach(f => {
      f.hidden = f.dataset.fbaFooter !== tab;
    });
  }

  function refreshV2FbaImportUI() {
    const hasFile = Boolean(v2FbaImportState.file);
    const parsedRows = v2FbaImportState.parsedRows || [];
    const okCount = parsedRows.filter(r => r.ok).length;
    const errCount = parsedRows.filter(r => !r.ok).length;
    const hasErr = Boolean(v2FbaImportState.error || (v2FbaImportState.errors && v2FbaImportState.errors.length) || errCount > 0);
    const canConfirm = hasFile && !hasErr && v2FbaImportState.groupedPlans.length > 0;
    const step2 = $('#v2FbaImportStep2');
    if (step2) step2.classList.toggle('is-active', hasFile);
    const step3 = $('#v2FbaImportStep3');
    if (step3) step3.classList.toggle('is-active', canConfirm);

    const previewTabBtn = $('#v2FbaPreviewTabBtn');
    if (previewTabBtn) previewTabBtn.disabled = !(hasFile && (parsedRows.length > 0 || (v2FbaImportState.errors && v2FbaImportState.errors.length > 0)));

    const statsEl = $('#v2FbaPreviewStats');
    if (statsEl) {
      statsEl.innerHTML = `
        <span class="spv2-footer-stat">共解析 <em>${parsedRows.length}</em> 行</span>
        <span class="spv2-footer-stat">校验通过 <em style="color:#52a31b">${okCount}</em> 行</span>
        <span class="spv2-footer-stat">异常拦截 <em style="${errCount > 0 ? 'color:#f56c6c' : ''}">${errCount}</em> 行</span>
      `;
    }

    const tbody = $('#v2FbaPreviewTableBody');
    if (tbody) {
      const showRows = v2FbaImportState.onlyErrors ? parsedRows.filter(r => !r.ok) : parsedRows;
      if (!showRows.length) {
        const msg = parsedRows.length ? '当前暂无异常行' : '请先在「导入关联」页签上传 .xlsx 文件';
        tbody.innerHTML = `<tr><td colspan="10" style="padding:36px 12px;color:#909399">${msg}</td></tr>`;
      } else {
        tbody.innerHTML = showRows.map(r => {
          const diffHtml = r.diff === null || r.diff === undefined
            ? '—'
            : (r.diff === 0
              ? '<span style="color:#52a31b;font-weight:600">0</span>'
              : `<span style="color:#f56c6c;font-weight:600">${r.diff > 0 ? `+${r.diff}` : r.diff}</span>`);
          const targetHtml = r.targetStatus
            ? (r.targetStatus === '待生成发货单'
              ? '<span style="color:#52a31b;font-weight:600">待生成发货单</span>'
              : '<span style="color:#f56c6c;font-weight:600">待复核</span>')
            : '—';
          const statusHtml = r.ok
            ? `<span style="color:#52a31b;font-weight:600">校验通过</span>${r.qtyWarnMsg ? `<div style="font-size:11px;color:#e6a23c">${esc(r.qtyWarnMsg)}</div>` : ''}`
            : `<span style="color:#f56c6c">${esc(r.errorMsg)}</span>`;
          return `<tr class="${r.ok ? '' : 'is-locked'}">
            <td>第 ${r.rowNum} 行</td>
            <td><b>${esc(r.planNo || '—')}</b></td>
            <td>${esc(r.planLx || '—')}</td>
            <td><b>${esc(r.shipmentNo || '—')}</b></td>
            <td>${esc(r.fbaLx || '—')}</td>
            <td>${r.planQty !== null && r.planQty !== undefined ? r.planQty : '—'}</td>
            <td>${r.declaredQty !== null && r.declaredQty !== undefined ? r.declaredQty : '—'}</td>
            <td>${diffHtml}</td>
            <td>${targetHtml}</td>
            <td>${statusHtml}</td>
          </tr>`;
        }).join('');
      }
    }

    const errEl = $('#v2FbaImportError');
    if (errEl) {
      const topErrs = v2FbaImportState.error ? [v2FbaImportState.error] : (parsedRows.length === 0 ? (v2FbaImportState.errors || []) : []);
      errEl.hidden = topErrs.length === 0;
      errEl.innerHTML = topErrs.map(msg => `<div>• ${esc(msg)}</div>`).join('');
    }

    const summaryText = hasFile
      ? (canConfirm ? `${v2FbaImportState.file.name}（${v2FbaImportState.groupedPlans.length} 条计划校验通过）` : `${v2FbaImportState.file.name}（存在 ${errCount || (v2FbaImportState.errors || []).length} 处异常，请修改后重新上传）`)
      : '尚未选择文件';
    if ($('#v2FbaImportFileLabel')) $('#v2FbaImportFileLabel').textContent = summaryText;
    if ($('#v2FbaPreviewFileLabel')) $('#v2FbaPreviewFileLabel').textContent = summaryText;
    const confirmBtn = $('#v2FbaImportConfirmBtn');
    if (confirmBtn) confirmBtn.disabled = !canConfirm;
  }

  function validateV2FbaImportTable(table) {
    const errors = [];
    const parsedRows = [];
    if (!table || !table.length) {
      return { errors: ['Excel 文件中未读取到数据，请使用标准模板填写后再导入'], parsedRows, groupedPlans: [], rowCount: 0 };
    }
    const headers = (table[0] || []).map(h => String(h || '').replace(/\*/g, '').trim());
    const colIdx = name => headers.indexOf(name);
    const iPlanNo = colIdx('发货计划号');
    const iPlanLx = colIdx('发货计划的领星 SKU');
    const iPlanQty = colIdx('计划发货量');
    const iFbaNo = colIdx('FBA 货件单号');
    const iFbaLx = colIdx('FBA 货件的领星 SKU');
    const iFbaQty = colIdx('FBA 货件申报量');
    if ([iPlanNo, iPlanLx, iFbaNo, iFbaLx].some(i => i < 0)) {
      return {
        errors: ['模板表头不正确，必须包含「发货计划号」「发货计划的领星 SKU」「FBA 货件单号」「FBA 货件的领星 SKU」4 个必填列'],
        parsedRows,
        groupedPlans: [],
        rowCount: 0
      };
    }

    const bridge = readFbaBridge();
    const metaMap = getSyncedFbaMetaMap(bridge);
    const eligibleStatuses = new Set(['pending_fba_create', 'pending_review', 'pending_shipping_order']);
    const seenPairs = new Set();
    const claimedChildren = new Map();
    const byPlan = new Map();
    let validRows = 0;

    table.slice(1).forEach((rowArr, idx) => {
      const rowNum = idx + 2;
      const cells = (rowArr || []).map(v => String(v == null ? '' : v).trim());
      if (cells.some(v => /^【(必填|选填)】/.test(v))) return;
      const planNo = cells[iPlanNo] || '';
      const planLx = cells[iPlanLx] || '';
      const shipmentNo = cells[iFbaNo] || '';
      const fbaLx = cells[iFbaLx] || '';
      const excelPlanQty = iPlanQty >= 0 ? cells[iPlanQty] : '';
      const excelFbaQty = iFbaQty >= 0 ? cells[iFbaQty] : '';
      if (!planNo && !planLx && !shipmentNo && !fbaLx && !excelPlanQty && !excelFbaQty) return;

      const pushErr = msg => {
        errors.push(`第 ${rowNum} 行：${msg}`);
        parsedRows.push({
          rowNum, planNo, planLx, shipmentNo, fbaLx,
          planQty: excelPlanQty || null,
          declaredQty: excelFbaQty || null,
          diff: null, targetStatus: '', ok: false, errorMsg: msg, qtyWarnMsg: ''
        });
      };

      if (!planNo || !planLx || !shipmentNo || !fbaLx) {
        return pushErr('4 个必填字段均不能为空');
      }
      const pairKey = `${planNo}::${shipmentNo}::${fbaLx.toLowerCase()}`;
      if (seenPairs.has(pairKey)) {
        return pushErr(`存在重复关联记录（${planNo} + ${shipmentNo} + ${fbaLx}）`);
      }
      seenPairs.add(pairKey);

      const plan = rows.find(r => r.planNo === planNo);
      if (!plan) {
        return pushErr(`发货计划号「${planNo}」不存在`);
      }
      if (plan.team !== '亚马逊团队' || !eligibleStatuses.has(plan.status)) {
        return pushErr(`发货计划「${planNo}」当前状态不支持关联 FBA 货件`);
      }
      const realPlanLx = String(plan.lingxingSku || '').trim();
      if (realPlanLx.toLowerCase() !== planLx.toLowerCase()) {
        return pushErr(`「发货计划的领星 SKU（${planLx}）」与计划实际领星 SKU（${realPlanLx || '-'}）不一致`);
      }
      if (planLx.toLowerCase() !== fbaLx.toLowerCase()) {
        return pushErr(`「发货计划的领星 SKU（${planLx}）」与「FBA 货件的领星 SKU（${fbaLx}）」不一致`);
      }
      const grp = metaMap[shipmentNo];
      if (!grp || ['DELETED', 'CANCELLED', 'ABANDONED'].includes(grp.status)) {
        return pushErr(`FBA 货件单号「${shipmentNo}」未同步或已取消/作废`);
      }
      const matchedCh = findMatchedChildInGroup(grp, plan);
      if (!matchedCh) {
        return pushErr(`货件「${shipmentNo}」不含领星 SKU（${fbaLx}）`);
      }
      const pFnsku = String(plan.fnsku || '').trim().toLowerCase();
      const cFnsku = String(matchedCh.fnsku || '').trim().toLowerCase();
      if (pFnsku && pFnsku !== '-' && cFnsku && cFnsku !== '-' && pFnsku !== cFnsku) {
        return pushErr(`货件「${shipmentNo}」FNSKU（${matchedCh.fnsku}）与计划（${plan.fnsku}）不一致`);
      }
      const occupiedBy = (matchedCh.linkedPlans || []).filter(p => p !== planNo);
      if (occupiedBy.length) {
        return pushErr(`货件「${shipmentNo}」对应明细已被计划「${occupiedBy.join('、')}」占用`);
      }
      const childKey = `${shipmentNo}::${matchedCh.id || matchedCh.sku}`;
      if (claimedChildren.has(childKey) && claimedChildren.get(childKey) !== planNo) {
        return pushErr(`货件「${shipmentNo}」对应明细在本文件中已被「${claimedChildren.get(childKey)}」占用`);
      }
      claimedChildren.set(childKey, planNo);
      validRows += 1;

      const sysPlanQty = Number(plan.planShipQty || 0);
      const sysDeclared = Number(matchedCh.declared || 0);
      const warns = [];
      if (excelPlanQty !== '' && Number(excelPlanQty) !== sysPlanQty) {
        warns.push(`计划量表填 ${excelPlanQty} / 系统 ${sysPlanQty}`);
      }
      if (excelFbaQty !== '' && Number(excelFbaQty) !== sysDeclared) {
        warns.push(`申报量表填 ${excelFbaQty} / 领星 ${sysDeclared}`);
      }

      if (!byPlan.has(planNo)) {
        byPlan.set(planNo, { plan, shipmentNos: [], declaredTotal: 0 });
      }
      const entry = byPlan.get(planNo);
      entry.shipmentNos.push(shipmentNo);
      entry.declaredTotal += sysDeclared;

      parsedRows.push({
        rowNum, planNo, planLx, shipmentNo, fbaLx,
        planQty: sysPlanQty,
        declaredQty: sysDeclared,
        diff: sysDeclared - sysPlanQty,
        targetStatus: '',
        ok: true,
        errorMsg: '',
        qtyWarnMsg: warns.length ? `提示：${warns.join('，')}（以系统为准）` : ''
      });
    });

    if (!parsedRows.length && !errors.length) {
      errors.push('未检测到有效数据行（请在第 2 行说明下方填写数据）');
    }
    const groupedPlans = Array.from(byPlan.values()).map(g => {
      const planQty = Number(g.plan.planShipQty || 0);
      return {
        plan: g.plan,
        shipmentNos: g.shipmentNos,
        planQty,
        declaredTotal: g.declaredTotal,
        diff: g.declaredTotal - planQty
      };
    });
    const planGroupMap = new Map(groupedPlans.map(g => [g.plan.planNo, g]));
    parsedRows.forEach(r => {
      if (r.ok && planGroupMap.has(r.planNo)) {
        const g = planGroupMap.get(r.planNo);
        r.diff = g.diff;
        r.targetStatus = g.diff === 0 ? '待生成发货单' : '待复核';
      }
    });
    return { errors, parsedRows, groupedPlans, rowCount: validRows };
  }

  function loadV2FbaImportFile(file) {
    if (!file) return;
    const name = String(file.name || '').toLowerCase();
    v2FbaImportState.file = file;
    v2FbaImportState.errors = [];
    v2FbaImportState.parsedRows = [];
    v2FbaImportState.groupedPlans = [];
    v2FbaImportState.rowCount = 0;
    v2FbaImportState.onlyErrors = false;
    if ($('#v2FbaPreviewOnlyErrCheck')) $('#v2FbaPreviewOnlyErrCheck').checked = false;
    if (!name.endsWith('.xlsx')) {
      v2FbaImportState.file = null;
      v2FbaImportState.error = '文件格式不正确，仅支持上传 .xlsx 文件';
      refreshV2FbaImportUI();
      return toast(v2FbaImportState.error);
    }
    if (!window.XLSX) {
      v2FbaImportState.error = 'Excel 解析组件未加载';
      refreshV2FbaImportUI();
      return;
    }
    v2FbaImportState.error = '';
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const wb = window.XLSX.read(new Uint8Array(ev.target.result), { type: 'array' });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        const table = window.XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false, defval: '' });
        const result = validateV2FbaImportTable(table);
        v2FbaImportState.errors = result.errors;
        v2FbaImportState.parsedRows = result.parsedRows;
        v2FbaImportState.groupedPlans = result.groupedPlans;
        v2FbaImportState.rowCount = result.rowCount;
        refreshV2FbaImportUI();
        if (result.parsedRows.length > 0) {
          switchV2FbaTab('preview');
        }
      } catch (err) {
        v2FbaImportState.errors = [`文件解析失败：${err && err.message ? err.message : '请使用标准 .xlsx 模板'}`];
        refreshV2FbaImportUI();
      }
    };
    reader.readAsArrayBuffer(file);
  }

  function openV2FbaLinkModal(targetPlans, initialTab = 'query') {
    let eligible = (targetPlans || []).filter(r => r && r.team === '亚马逊团队' && ['pending_fba_create', 'pending_review'].includes(r.status));
    if (!eligible.length) {
      eligible = rows.filter(r => r && r.team === '亚马逊团队' && ['pending_fba_create', 'pending_review'].includes(r.status));
    }
    if (!eligible.length && initialTab === 'query') {
      return toast('当前暂无可关联 FBA 货件的亚马逊团队发货计划');
    }
    const bridge = readFbaBridge();
    const metaMap = getSyncedFbaMetaMap(bridge);
    v2FbaLinkState = {
      activeIdx: 0,
      search: '',
      lxSkuFilter: '',
      fnskuFilter: '',
      storeFilter: '',
      centerFilter: '',
      hideUnrelated: true,
      hideOccupied: true,
      items: eligible.map(r => {
        const pickedSyncedNos = new Set();
        const knownQtyMap = {};
        (r.fbaLinks || []).forEach(lk => {
          if (!lk || !lk.shipmentNo) return;
          if (metaMap[lk.shipmentNo] || lk.syncState !== 'prelinked') {
            pickedSyncedNos.add(lk.shipmentNo);
            knownQtyMap[lk.shipmentNo] = Number(lk.declaredQty || 0);
          }
        });
        if (!pickedSyncedNos.size && r.fbaShipmentNo) {
          String(r.fbaShipmentNo).split(/[、,，]+/).map(s => s.trim()).filter(Boolean).forEach(no => {
            pickedSyncedNos.add(no);
          });
        }
        return { plan: r, pickedSyncedNos, prelinks: [], knownQtyMap };
      })
    };
    v2FbaImportState.file = null;
    v2FbaImportState.rowCount = 0;
    v2FbaImportState.error = '';
    v2FbaImportState.errors = [];
    v2FbaImportState.parsedRows = [];
    v2FbaImportState.groupedPlans = [];
    v2FbaImportState.onlyErrors = false;
    v2FbaPendingSubmitSource = 'query';
    if ($('#v2FbaImportFile')) $('#v2FbaImportFile').value = '';
    refreshV2FbaImportUI();
    if ($('#v2FbaSearchInput')) $('#v2FbaSearchInput').value = '';
    if ($('#v2FbaLxSkuInput')) $('#v2FbaLxSkuInput').value = '';
    if ($('#v2FbaFnskuInput')) $('#v2FbaFnskuInput').value = '';
    if ($('#v2FbaCenterInput')) $('#v2FbaCenterInput').value = '';
    if ($('#v2FbaStoreSelect')) {
      const sellers = Array.from(new Set(
        (OPTIONS.stores || []).concat(Object.values(metaMap).map(g => g && g.seller).filter(Boolean))
      ));
      $('#v2FbaStoreSelect').innerHTML = `<option value="">全部店铺</option>${sellers.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('')}`;
      $('#v2FbaStoreSelect').value = '';
    }
    $('#v2FbaLinkMask').classList.remove('hidden');
    $('#v2FbaLinkModal').classList.remove('hidden');
    switchV2FbaTab(initialTab);
    renderV2FbaModal();
  }

  function closeV2FbaLinkModal() {
    $('#v2FbaLinkMask').classList.add('hidden');
    $('#v2FbaLinkModal').classList.add('hidden');
    v2FbaLinkState.items = [];
  }

  function commitV2FbaLinks() {
    const bridge = readFbaBridge();
    const metaMap = getSyncedFbaMetaMap(bridge);
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 19);
    let readyCnt = 0;
    let reviewCnt = 0;
    let prelinkCnt = 0;
    let unlinkedCnt = 0;
    const enteredPickupPlans = [];

    v2FbaLinkState.items.forEach(item => {
      const r = item.plan;
      const stats = calcItemLinkStats(item, metaMap);
      const selectedSyncedSet = new Set(stats.syncedList.map(x => x.shipmentNo));

      /* 同步写回 fbaShipmentsMeta，保持「FBA 货件」页面明细状态实时一致 */
      Object.values(metaMap).forEach(grp => {
        if (!grp || !Array.isArray(grp.children)) return;
        const shouldLink = selectedSyncedSet.has(grp.shipmentNo);
        const matchCh = findMatchedChildInGroup(grp, r) || grp.children[0];
        grp.children.forEach(ch => {
          const cur = Array.isArray(ch.linkedPlans) ? ch.linkedPlans : [];
          if (shouldLink && ch === matchCh) {
            if (!cur.includes(r.planNo)) ch.linkedPlans = [...cur, r.planNo];
          } else if (cur.includes(r.planNo)) {
            ch.linkedPlans = cur.filter(p => p !== r.planNo);
          }
        });
      });

      bridge.prelinkedShipments = (bridge.prelinkedShipments || []).filter(p => p && p.planNo !== r.planNo);

      if (stats.totalCount === 0) {
        r.fbaShipmentNo = '';
        r.fbaRefId = '';
        r.fbaLinkCount = 0;
        r.fbaLinkDeclaredQty = 0;
        r.fbaLinks = [];
        r.planDiffOverride = null;
        r.status = 'pending_fba_create';
        r.updatedAt = nowStr;
        delete bridge.links[r.planNo];
        delete bridge.v2StatusFromUpstream[r.planNo];
        if (!bridge.unlinkedPlans.includes(r.planNo)) bridge.unlinkedPlans.push(r.planNo);
        addLog(r.id, '解除关联', `清空发货计划 ${r.planNo} 的 FBA 货件关联，恢复「待创建货件」`);
        unlinkedCnt += 1;
        return;
      }

      const newLinks = [
        ...stats.syncedList.map(s => ({
          shipmentNo: s.shipmentNo,
          shipmentName: s.shipmentName,
          sku: r.sku,
          declaredQty: s.declaredQty,
          syncState: 'synced',
          shippingOrderNo: s.shippingOrderNo || ''
        })),
        ...item.prelinks.map(p => ({
          shipmentNo: p.shipmentNo,
          shipmentName: '',
          sku: r.sku,
          declaredQty: 0,
          declaredHint: Number(p.declaredHint || 0),
          syncState: 'prelinked',
          shippingOrderNo: ''
        }))
      ];
      item.prelinks.forEach(p => {
        bridge.prelinkedShipments.push({
          shipmentNo: p.shipmentNo,
          planNo: r.planNo,
          sku: r.sku,
          fnsku: r.fnsku || '-',
          productName: r.productName || r.sku,
          store: r.store,
          country: r.country || 'US',
          planShipQty: Number(r.planShipQty || 0),
          declaredHint: Number(p.declaredHint || 0),
          createdAt: nowStr
        });
      });

      const allNos = newLinks.map(x => x.shipmentNo).join('、');
      const allNames = newLinks.map(x => x.shipmentName).filter(Boolean).join('、');
      r.fbaLinks = newLinks;
      r.fbaShipmentNo = allNos;
      r.fbaRefId = allNames;
      r.fbaLinkCount = newLinks.length;
      r.fbaLinkDeclaredQty = stats.syncedQty;
      r.updatedAt = nowStr;
      bridge.unlinkedPlans = bridge.unlinkedPlans.filter(p => p !== r.planNo);

      if (stats.hasPrelink) {
        r.status = 'pending_fba_create';
        r.planDiffOverride = null;
        prelinkCnt += 1;
        addLog(r.id, '预关联FBA货件', `计划 ${r.planNo} 已一次性完成关联（含 ${item.prelinks.length} 个待同步预关联单号：${item.prelinks.map(p => p.shipmentNo).join('、')}），待领星同步后自动校验数量差异`);
      } else if (stats.diff === 0) {
        r.status = 'pending_shipping_order';
        r.planDiffOverride = 0;
        readyCnt += 1;
        enteredPickupPlans.push(r);
        addLog(r.id, '编辑', `计划 ${r.planNo} 一次性关联 FBA 货件 ${allNos}（合计 ${stats.syncedQty} 件，与计划一致），流转至「待生成发货单」`);
      } else {
        r.status = 'pending_review';
        r.planDiffOverride = stats.diff;
        reviewCnt += 1;
        addLog(r.id, '关联FBA货件（待复核）', `计划 ${r.planNo} 关联 FBA 货件 ${allNos}（合计 ${stats.syncedQty} 件，计划 ${stats.planQty} 件，差额 ${stats.diff > 0 ? `+${stats.diff}` : stats.diff}），流转至「待复核」`);
      }

      bridge.links[r.planNo] = {
        shipmentNo: allNos,
        shipmentName: allNames,
        shipmentCount: newLinks.length,
        declaredTotal: stats.syncedQty,
        items: newLinks
      };
      bridge.v2StatusFromUpstream[r.planNo] = {
        status: r.status,
        arrivalSubStatus: '',
        planDiff: r.planDiffOverride === null ? undefined : r.planDiffOverride,
        fbaShipmentNo: allNos,
        fbaRefId: allNames
      };
    });

    bridge.fbaShipmentsMeta = metaMap;
    writeFbaBridge(bridge);
    const pickupInfo = triggerPickupOrdersForPlans(enteredPickupPlans, nowStr);
    publishV2PlansToBridge();
    const autoCount = tryAutoGenerateDraftOrdersFromV2();
    publishV2PlansToBridge();
    closeV2FbaLinkModal();
    applyFilter(false);

    const msgs = [];
    if (autoCount > 0) msgs.push(`已触发自动生成 ${autoCount} 张草稿发货单`);
    if (readyCnt > 0 && autoCount === 0) msgs.push(`${readyCnt} 条无差异进入「待生成发货单」`);
    if (reviewCnt > 0) msgs.push(`${reviewCnt} 条存在差异已提交「待复核」`);
    if (prelinkCnt > 0) msgs.push(`${prelinkCnt} 条已记录预关联（待领星同步）`);
    if (unlinkedCnt > 0) msgs.push(`${unlinkedCnt} 条已清空关联`);
    if (pickupInfo.results.length) {
      showPickupTriggerNotice({
        title: `确认关联成功：${msgs.join('；') || '已更新'}`,
        pickupResults: pickupInfo.results,
        skippedZeroCount: pickupInfo.skippedZeroCount,
        autoDraftOrders: autoCount
      });
    } else {
      toast(`确认关联成功：${msgs.join('；') || '已更新'}`);
    }
  }

  $('#linkFbaBtn').addEventListener('click', () => {
    const selectedRows = rows.filter(r => state.selected.has(r.id));
    openV2FbaLinkModal(selectedRows, 'query');
  });
  $('#unlinkFbaBtn').addEventListener('click', () => {
    const targets = rows.filter(r => state.selected.has(r.id) && r.team === '亚马逊团队' && Boolean(r.fbaShipmentNo) && ['pending_fba_create', 'pending_review'].includes(r.status) && !r.shippingOrderNo);
    if (!targets.length) {
      return toast('请先勾选「待创建货件 / 待复核」且已关联 FBA 货件的亚马逊发货计划（待生成发货单不允许取消关联）');
    }
    openActionConfirmModal({
      type: 'unlink',
      ids: targets.map(r => r.id),
      title: '取消关联 FBA 货件',
      subtitle: '取消后将彻底解绑已选 FBA 货件并退回「待创建货件」',
      html: `确定要取消关联选中的 <b>${targets.length}</b> 条发货计划（${esc(targets.map(r => r.planNo).slice(0, 3).join('、'))}${targets.length > 3 ? ' 等' : ''}）吗？`,
      submitText: '确认取消关联',
      submitClass: 'danger'
    });
  });
  $('#v2FbaClearPlanLinksBtn').addEventListener('click', () => {
    const activeItem = getActiveV2FbaItem();
    if (!activeItem || !activeItem.pickedSyncedNos.size) return;
    const bridge = readFbaBridge();
    const metaMap = getSyncedFbaMetaMap(bridge);
    let lockedCnt = 0;
    Array.from(activeItem.pickedSyncedNos).forEach(sNo => {
      const grp = metaMap[sNo];
      const lockedDn = Boolean(grp && grp.shipmentOrderNo);
      if (lockedDn) lockedCnt += 1;
      else activeItem.pickedSyncedNos.delete(sNo);
    });
    renderV2FbaModal();
    if (lockedCnt > 0) {
      toast(`已清空可解绑货件（${lockedCnt} 个货件已生成发货单不可解绑）`);
    } else {
      toast(`已清空 ${activeItem.plan.planNo} 已选的 FBA 货件，点击「确认关联」即可退回待创建货件`);
    }
  });
  $('#v2FbaLinkModal').querySelectorAll('[data-fba-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchV2FbaTab(btn.dataset.fbaTab));
  });
  $('#v2FbaDownloadTplBtn').addEventListener('click', () => {
    if (!window.XLSX) return toast('Excel 组件未加载');
    const aoa = [
      ['发货计划号', '发货计划的领星 SKU', '计划发货量', 'FBA 货件单号', 'FBA 货件的领星 SKU', 'FBA 货件申报量'],
      [
        '【必填】系统生成的发货计划单号（如 SP2611180001），1条计划关联多个货件时分多行填写',
        '【必填】发货计划对应的领星 SKU，导入时校验须与计划一致',
        '【选填】仅作核对参考，实际以系统最新计划发货量为准',
        '【必填】领星已同步的 FBA 货件单号（如 FBA19MULTI001）',
        '【必填】FBA 货件明细下的领星 SKU，须与发货计划领星 SKU 一致',
        '【选填】仅作核对参考，实际以领星同步申报量为准'
      ],
      ['SP2611180001', '10230100501', 20, 'FBA19MULTI001', '10230100501', 20],
      ['SP2611180002', '140US260008', 16, 'FBA19MULTI001', '140US260008', 16],
      ['SP2611180003', '153US0000017', 40, 'FBA19MULTI001', '153US0000017', 38]
    ];
    const ws = window.XLSX.utils.aoa_to_sheet(aoa);
    ws['!cols'] = [{ wch: 28 }, { wch: 24 }, { wch: 18 }, { wch: 24 }, { wch: 24 }, { wch: 18 }];
    const wb = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(wb, ws, '导入关联模板');
    window.XLSX.writeFile(wb, '发货计划关联FBA货件导入模板.xlsx');
    toast('已下载标准模板《发货计划关联FBA货件导入模板.xlsx》');
  });
  if ($('#v2FbaPreviewOnlyErrCheck')) {
    $('#v2FbaPreviewOnlyErrCheck').addEventListener('change', e => {
      v2FbaImportState.onlyErrors = Boolean(e.target.checked);
      refreshV2FbaImportUI();
    });
  }
  if ($('#v2FbaPreviewReuploadBtn')) {
    $('#v2FbaPreviewReuploadBtn').addEventListener('click', () => {
      if ($('#v2FbaImportFile')) $('#v2FbaImportFile').value = '';
      switchV2FbaTab('import');
    });
  }
  $('#v2FbaImportChooseBtn').addEventListener('click', e => {
    e.stopPropagation();
    $('#v2FbaImportFile').click();
  });
  $('#v2FbaImportDrop').addEventListener('click', e => {
    if (!e.target.closest('button')) $('#v2FbaImportFile').click();
  });
  $('#v2FbaImportFile').addEventListener('change', e => {
    loadV2FbaImportFile(e.target.files[0]);
  });
  $('#v2FbaImportDrop').addEventListener('dragover', e => {
    e.preventDefault();
    $('#v2FbaImportDrop').classList.add('is-drag-over');
  });
  $('#v2FbaImportDrop').addEventListener('dragleave', () => {
    $('#v2FbaImportDrop').classList.remove('is-drag-over');
  });
  $('#v2FbaImportDrop').addEventListener('drop', e => {
    e.preventDefault();
    $('#v2FbaImportDrop').classList.remove('is-drag-over');
    loadV2FbaImportFile(e.dataTransfer.files[0]);
  });
  $('#v2FbaImportCancelBtn').addEventListener('click', closeV2FbaLinkModal);
  $('#v2FbaImportConfirmBtn').addEventListener('click', () => {
    if (!v2FbaImportState.file || v2FbaImportState.error || (v2FbaImportState.errors && v2FbaImportState.errors.length) || !v2FbaImportState.groupedPlans.length) {
      return toast('请先上传校验通过的 .xlsx 导入文件');
    }
    v2FbaPendingSubmitSource = 'import';
    const plans = v2FbaImportState.groupedPlans;
    const zeroDiffCount = plans.filter(g => g.diff === 0).length;
    const discrepancies = plans.filter(g => g.diff !== 0).map(g => ({
      planNo: g.plan.planNo,
      sku: g.plan.sku,
      planQty: g.planQty,
      declaredQty: g.declaredTotal,
      diff: g.diff
    }));
    if ($('#v2FbaDiffTitle')) {
      $('#v2FbaDiffTitle').textContent = discrepancies.length ? '确认导入关联并提交差异复核？' : '确认导入关联 FBA 货件？';
    }
    if ($('#v2FbaDiffDesc')) {
      $('#v2FbaDiffDesc').innerHTML = `本次共导入关联 <b>${plans.length}</b> 条发货计划：其中 <b style="color:#52a31b">${zeroDiffCount}</b> 条无差异将进入「待生成发货单」，<b style="color:#f56c6c">${discrepancies.length}</b> 条存在差异将提交「待复核」。确认导入吗？`;
    }
    if ($('#v2FbaDiffTableWrap')) {
      $('#v2FbaDiffTableWrap').hidden = discrepancies.length === 0;
    }
    $('#v2FbaDiffBody').innerHTML = discrepancies.map(d => `
      <tr>
        <td><b>${esc(d.planNo)}</b></td>
        <td>${esc(d.sku)}</td>
        <td>${d.planQty}</td>
        <td>${d.declaredQty}</td>
        <td><span style="color:#f56c6c;font-weight:600">${d.diff > 0 ? `+${d.diff}` : d.diff}</span></td>
      </tr>`).join('');
    $('#v2FbaDiffMask').classList.remove('hidden');
  });
  $('#v2FbaCloseBtn').addEventListener('click', closeV2FbaLinkModal);
  $('#v2FbaCancelBtn').addEventListener('click', closeV2FbaLinkModal);
  $('#v2FbaLinkMask').addEventListener('click', closeV2FbaLinkModal);
  if ($('#v2FbaTableBody')) {
    $('#v2FbaTableBody').addEventListener('click', e => {
      const btn = e.target.closest('[data-v2fba-copy]');
      if (!btn) return;
      e.stopPropagation();
      const val = btn.dataset.v2fbaCopy || '';
      const label = btn.dataset.v2fbaCopyLabel || 'FBA 货件单号';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      toast(`已复制 ${label}：${val}`);
    });
  }
  if ($('#v2FbaPlanCtx')) {
    $('#v2FbaPlanCtx').addEventListener('click', e => {
      const btn = e.target.closest('[data-v2fba-copy]');
      if (!btn) return;
      const val = btn.dataset.v2fbaCopy || '';
      const label = btn.dataset.v2fbaCopyLabel || '内容';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      toast(`已复制 ${label}：${val}`);
    });
  }
  $('#v2FbaSidebarList').addEventListener('click', e => {
    const removeBtn = e.target.closest('[data-v2fba-remove]');
    if (removeBtn) {
      e.stopPropagation();
      if (v2FbaLinkState.items.length <= 1) return;
      const idx = Number(removeBtn.dataset.v2fbaRemove);
      v2FbaLinkState.items.splice(idx, 1);
      if (v2FbaLinkState.activeIdx >= v2FbaLinkState.items.length) {
        v2FbaLinkState.activeIdx = v2FbaLinkState.items.length - 1;
      }
      renderV2FbaModal();
      return;
    }
    const navBtn = e.target.closest('[data-v2fba-nav]');
    if (!navBtn) return;
    v2FbaLinkState.activeIdx = Number(navBtn.dataset.v2fbaNav) || 0;
    renderV2FbaModal();
  });
  document.addEventListener('keydown', e => {
    const modal = $('#v2FbaLinkModal');
    if (!modal || modal.classList.contains('hidden')) return;
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    const tag = (e.target && e.target.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (v2FbaLinkState.items.length <= 1) return;
    e.preventDefault();
    const delta = e.key === 'ArrowDown' ? 1 : -1;
    v2FbaLinkState.activeIdx = (v2FbaLinkState.activeIdx + delta + v2FbaLinkState.items.length) % v2FbaLinkState.items.length;
    renderV2FbaModal();
  });
  if ($('#v2FbaHideUnrelatedCheck')) {
    $('#v2FbaHideUnrelatedCheck').addEventListener('change', e => {
      v2FbaLinkState.hideUnrelated = Boolean(e.target.checked);
      renderV2FbaModal();
    });
  }
  if ($('#v2FbaHideOccupiedCheck')) {
    $('#v2FbaHideOccupiedCheck').addEventListener('change', e => {
      v2FbaLinkState.hideOccupied = Boolean(e.target.checked);
      renderV2FbaModal();
    });
  }
  const triggerV2FbaSearch = () => {
    v2FbaLinkState.search = ($('#v2FbaSearchInput')?.value || '').trim();
    v2FbaLinkState.lxSkuFilter = ($('#v2FbaLxSkuInput')?.value || '').trim();
    v2FbaLinkState.fnskuFilter = ($('#v2FbaFnskuInput')?.value || '').trim();
    v2FbaLinkState.storeFilter = ($('#v2FbaStoreSelect')?.value || '').trim();
    v2FbaLinkState.centerFilter = ($('#v2FbaCenterInput')?.value || '').trim();
    renderV2FbaModal();
  };
  ['#v2FbaSearchInput', '#v2FbaLxSkuInput', '#v2FbaFnskuInput', '#v2FbaCenterInput'].forEach(sel => {
    const el = $(sel);
    if (el) {
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          triggerV2FbaSearch();
        }
      });
    }
  });
  if ($('#v2FbaStoreSelect')) {
    $('#v2FbaStoreSelect').addEventListener('change', triggerV2FbaSearch);
  }
  $('#v2FbaSearchBtn').addEventListener('click', triggerV2FbaSearch);
  $('#v2FbaSearchResetBtn').addEventListener('click', () => {
    v2FbaLinkState.search = '';
    v2FbaLinkState.lxSkuFilter = '';
    v2FbaLinkState.fnskuFilter = '';
    v2FbaLinkState.storeFilter = '';
    v2FbaLinkState.centerFilter = '';
    if ($('#v2FbaSearchInput')) $('#v2FbaSearchInput').value = '';
    if ($('#v2FbaLxSkuInput')) $('#v2FbaLxSkuInput').value = '';
    if ($('#v2FbaFnskuInput')) $('#v2FbaFnskuInput').value = '';
    if ($('#v2FbaStoreSelect')) $('#v2FbaStoreSelect').value = '';
    if ($('#v2FbaCenterInput')) $('#v2FbaCenterInput').value = '';
    renderV2FbaModal();
  });
  $('#v2FbaSelectAllVisible').addEventListener('change', e => {
    const activeItem = getActiveV2FbaItem();
    if (!activeItem) return;
    const bridge = readFbaBridge();
    const metaMap = getSyncedFbaMetaMap(bridge);
    const cands = getCandidateFbaShipmentsForPlan(activeItem.plan, metaMap, v2FbaLinkState.search, activeItem.pickedSyncedNos);
    cands.forEach(c => {
      const lockedDn = Boolean(c.shipmentOrderNo && !String(c.shipmentOrderNo).startsWith('DN草稿'));
      const occupiedLock = Boolean(!activeItem.pickedSyncedNos.has(c.shipmentNo) && c.occupiedBy.length);
      if (e.target.checked && !occupiedLock) activeItem.pickedSyncedNos.add(c.shipmentNo);
      else if (!e.target.checked && !lockedDn) activeItem.pickedSyncedNos.delete(c.shipmentNo);
    });
    renderV2FbaModal();
  });
  $('#v2FbaTableBody').addEventListener('change', e => {
    const cb = e.target.closest('[data-v2fba-pick]');
    const activeItem = getActiveV2FbaItem();
    if (!cb || !activeItem) return;
    const sNo = cb.dataset.v2fbaPick;
    if (cb.checked) activeItem.pickedSyncedNos.add(sNo);
    else activeItem.pickedSyncedNos.delete(sNo);
    renderV2FbaModal();
  });

  function closeV2FbaDiffModal() {
    $('#v2FbaDiffMask').classList.add('hidden');
  }
  $('#v2FbaDiffCloseBtn').addEventListener('click', closeV2FbaDiffModal);
  $('#v2FbaDiffCancelBtn').addEventListener('click', closeV2FbaDiffModal);
  $('#v2FbaDiffConfirmBtn').addEventListener('click', () => {
    closeV2FbaDiffModal();
    if (v2FbaPendingSubmitSource === 'import' && v2FbaImportState.groupedPlans.length) {
      v2FbaLinkState.items = v2FbaImportState.groupedPlans.map(g => ({
        plan: g.plan,
        pickedSyncedNos: new Set(g.shipmentNos),
        prelinks: [],
        knownQtyMap: {}
      }));
    }
    v2FbaPendingSubmitSource = 'query';
    commitV2FbaLinks();
  });
  $('#v2FbaSubmitBtn').addEventListener('click', () => {
    v2FbaPendingSubmitSource = 'query';
    const bridge = readFbaBridge();
    const metaMap = getSyncedFbaMetaMap(bridge);
    const mismatchErrs = [];
    v2FbaLinkState.items.forEach(item => {
      const plan = item.plan;
      const pLxSku = String(plan.lingxingSku || '').trim().toLowerCase();
      const pFnsku = String(plan.fnsku || '').trim().toLowerCase();
      item.pickedSyncedNos.forEach(sNo => {
        const grp = metaMap[sNo];
        if (!grp) return;
        const ch = findMatchedChildInGroup(grp, plan) || (grp.children && grp.children[0]) || null;
        if (!ch) {
          mismatchErrs.push(`${plan.planNo} → ${sNo}（未找到匹配明细）`);
          return;
        }
        const cSku = String(ch.sku || '').trim().toLowerCase();
        const cLx = String(ch.lingxingSku || '').trim().toLowerCase();
        const skuOk = Boolean(pLxSku && pLxSku !== '-' && (cSku === pLxSku || cLx === pLxSku));
        const cFnsku = String(ch.fnsku || '').trim().toLowerCase();
        const fnskuOk = !pFnsku || pFnsku === '-' || !cFnsku || cFnsku === '-' || cFnsku === pFnsku;
        if (!skuOk || !fnskuOk) {
          mismatchErrs.push(`${plan.planNo} 与货件 ${sNo} 的领星 SKU / FNSKU 不一致（计划：${plan.lingxingSku || '-'} / ${plan.fnsku || '-'}；货件：${ch.lingxingSku || ch.sku || '-'} / ${ch.fnsku || '-'}）`);
        }
      });
    });
    if (mismatchErrs.length) {
      toast(`关联失败：${mismatchErrs[0]}`, 'error');
      return;
    }
    const discrepancies = [];
    let pickedCount = 0;
    let zeroDiffCount = 0;
    let unlinkedCount = 0;
    v2FbaLinkState.items.forEach(item => {
      const s = calcItemLinkStats(item, metaMap);
      if (s.totalCount > 0) {
        pickedCount += 1;
        if (s.diff === 0) {
          zeroDiffCount += 1;
        } else {
          discrepancies.push({
            planNo: item.plan.planNo,
            sku: item.plan.sku,
            planQty: s.planQty,
            declaredQty: s.syncedQty,
            diff: s.diff
          });
        }
      } else if (item.plan && item.plan.fbaShipmentNo) {
        unlinkedCount += 1;
      }
    });
    if ($('#v2FbaDiffTitle')) {
      $('#v2FbaDiffTitle').textContent = discrepancies.length ? '确认关联并提交差异复核？' : '确认关联 FBA 货件？';
    }
    if ($('#v2FbaDiffDesc')) {
      const clearNote = unlinkedCount ? `（另有 <b>${unlinkedCount}</b> 条已清空货件将退回「待创建货件」）` : '';
      $('#v2FbaDiffDesc').innerHTML = `本次共关联 <b>${pickedCount}</b> 条发货计划：其中 <b style="color:#52a31b">${zeroDiffCount}</b> 条无差异将进入「待生成发货单」，<b style="color:#f56c6c">${discrepancies.length}</b> 条存在差异将提交「待复核」${clearNote}。确认提交吗？`;
    }
    if ($('#v2FbaDiffTableWrap')) {
      $('#v2FbaDiffTableWrap').hidden = discrepancies.length === 0;
    }
    $('#v2FbaDiffBody').innerHTML = discrepancies.map(d => `
      <tr>
        <td><b>${esc(d.planNo)}</b></td>
        <td>${esc(d.sku)}</td>
        <td>${d.planQty}</td>
        <td>${d.declaredQty}</td>
        <td><span style="color:#f56c6c;font-weight:600">${d.diff > 0 ? `+${d.diff}` : d.diff}</span></td>
      </tr>`).join('');
    $('#v2FbaDiffMask').classList.remove('hidden');
  });

  window.addEventListener('storage', e => {
    if (e.key === FBA_BRIDGE_KEY) {
      applyFbaBridgeToV2Rows();
      applyFilter(false);
    }
  });

  /* 导入新建发货计划弹窗（16 列 .xlsx 标准模板 + 第 2 行说明 + 3 提货仓独立数值列 + 先导后校） */
  const PLAN_IMPORT_PICKUP_COLS = [
    { header: '摩仕达提货数量', shortLabel: '摩仕达', full: '深圳市摩仕达焊接设备有限公司仓库' },
    { header: '坪山石井提货数量', shortLabel: '坪山石井', full: '坪山石井本地仓' },
    { header: '佳士精密提货数量', shortLabel: '佳士精密', full: '常州市佳士精密工业有限公司仓库' }
  ];

  const PLAN_IMPORT_HEADERS = [
    '*SKU',
    '*团队',
    '领星 SKU',
    '平台',
    '店铺',
    'ASIN',
    'FNSKU',
    '摩仕达提货数量',
    '坪山石井提货数量',
    '佳士精密提货数量',
    '*计划发货数量',
    '运营负责人',
    '目的地仓',
    '运输方式',
    '期望到货日期',
    '备注'
  ];

  const PLAN_IMPORT_DESCS = [
    '【必填】填写该发货计划对应的SKU',
    '【必填】填写该发货计划对应的团队名称（用于关联团队及校验提货仓可用库存）',
    '【选填】填写该SKU在领星系统中的对应编码；属于亚马逊团队时请尽量填写，方便运营绑定 FBA 货件',
    '【选填】填写销售平台名称（如：亚马逊、沃尔玛、Shopify、Ozon）',
    '【选填】填写具体的店铺名称',
    '【选填】填写亚马逊商品 ASIN 编码',
    '【选填】填写亚马逊 FBA 产品条码',
    '【选填】填非负整数，留空或填 0 表示不从「深圳市摩仕达焊接设备有限公司仓库」提货',
    '【选填】填非负整数，留空或填 0 表示不从「坪山石井本地仓」提货',
    '【选填】填非负整数，留空或填 0 表示不从「常州市佳士精密工业有限公司仓库」提货',
    '【必填】本次计划发货的数量，必须为大于 0 的整数',
    '【选填】填写负责该计划的运营人员姓名；属于亚马逊团队时请尽量填写，方便运营绑定 FBA 货件',
    '【选填】填写货物到达的目的仓库名称',
    '【选填】填写头程运输方式（如：海派、海卡、空派、快递、铁运、卡航、一件代发）',
    '【选填】期望到达目的仓的日期，格式：YYYY/MM/DD',
    '【选填】填写发货计划备注信息'
  ];

  const PLAN_IMPORT_SAMPLE_ROWS = [
    ['ARC-MIG200-US', '亚马逊团队', 'ARC-MIG200-US', '亚马逊', 'ARCCAPTAIN_US', 'B09MIG200', 'X004MIG200', 20, 10, '', 30, '王方圆', 'ONT8-美西FBA仓', '海派（6000）', '2026/12/15', '多仓提货示例（摩仕达+坪山）'],
    ['10230100501', '亚马逊团队', '10230100501', '亚马逊', 'ARCCAPTAIN_US', 'B0Q36S82', 'X004Q36S82', 25, '', '', 25, '王方圆', 'LGB8-美西FBA仓', '海卡（6000）', '2026/12/18', '单仓摩仕达提货示例'],
    ['140US260008', '亚马逊团队', '140US260008', '亚马逊', 'ARCCAPTAIN_US', 'B09140US', 'X004140US2', '', 24, '', 24, '王方圆', 'ONT8-美西FBA仓', '海派（6000）', '2026/12/20', '单仓坪山石井提货示例'],
    ['ARC-TIG200-US', '亚马逊团队', 'ARC-TIG200-US', '亚马逊', 'ARCCAPTAIN_US', 'B09TIG200', 'X004TIG200', '', '', 25, 40, '王方圆', 'ONT8-美西FBA仓', '海卡（6000）', '2026/12/22', '部分提货（25<40）'],
    ['153US0000017', '亚马逊团队', '153US0000017', '亚马逊', 'ARCCAPTAIN_US', 'B0915317', 'X004153017', '', '', '', 20, '王方圆', 'LGB8-美西FBA仓', '空派（5000）', '2026/12/10', '三仓留空（跨跃猫现货直发）'],
    ['KK123456', '亚马逊团队', 'KK123456', '亚马逊', 'ARCCAPTAIN_US', 'B0KK123456', 'X003KK1234', '', 15, 15, 30, '毛粤风', 'ONT8-美西FBA仓', '海派（6000）', '2026/12/25', '多仓提货示例（坪山+佳士）'],
    ['153US0000024', '北美大件组', '', '沃尔玛', 'WEM_Walmart_US', '', '', '', '', 30, 30, '陈晓', '跨跃猫美西一件代发仓 纽约仓', '海卡（6000）', '2026/12/28', '非亚马逊海外仓补货'],
    ['153US0000031', '北美大件组', '', '沃尔玛', 'WEM_Walmart_US', '', '', '', 14, 10, 24, '陈晓', '跨跃猫美西一件代发仓 纽约仓', '海派（6000）', '2026/12/26', '沃尔玛两仓合提'],
    ['FF123456', '欧洲运营组', 'FF123456', '亚马逊', 'ARCCAPTAIN_DE', 'B0FF123456', 'X003FF1234', '', '', 50, 50, '林思雨', 'DE-法兰克福海外仓', '铁运（5000）', '2027/01/05', '欧洲铁运补货'],
    ['EE123456', 'Jasic团队', '', 'Ozon', 'Ozon_Direct', '', '', '', 20, '', 20, '李明', 'UK-曼彻斯特海外仓', '空派（5000）', '2026/12/16', 'Ozon 渠道补货'],
    ['DD123456', '刘绎天', '', 'Shopify', 'B端独立站', '', '', 16, 10, '', 26, '毛粤风', '跨跃猫美西一件代发仓 纽约仓', '快递（8000）', '2026/12/12', '独立站急单补货'],
    ['ARC-CUT50-US', '亚马逊团队', 'ARC-CUT50-US', '亚马逊', 'ARCCAPTAIN_US', 'B09CUT50', 'X004CUT50', 36, '', '', 36, '王方圆', 'LGB8-美西FBA仓', '海派（6000）', '2026/12/30', '常规整批补货']
  ];

  function parsePickupColumns(cellFn, planQty) {
    const allocs = [];
    const colErrs = [];
    for (let i = 0; i < PLAN_IMPORT_PICKUP_COLS.length; i += 1) {
      const col = PLAN_IMPORT_PICKUP_COLS[i];
      const raw = cellFn(col.header);
      if (raw === '') continue;
      if (!/^\d+$/.test(raw)) {
        colErrs.push(`${col.header}必须为非负整数（当前值：${raw}）`);
        continue;
      }
      const qty = Number(raw);
      if (qty > 0) {
        allocs.push({ warehouse: col.full, shortLabel: col.shortLabel, qty });
      }
    }
    if (colErrs.length) {
      return { ok: false, error: colErrs.join('；'), allocs: [] };
    }
    const sum = allocs.reduce((acc, a) => acc + a.qty, 0);
    if (Number.isInteger(planQty) && planQty > 0 && sum > planQty) {
      return { ok: false, error: `各提货仓数量之和(${sum})不能大于计划发货数量(${planQty})`, allocs: [] };
    }
    return {
      ok: true,
      allocs: allocs.map(({ warehouse, qty }) => ({ warehouse, qty })),
      displayList: allocs
    };
  }

  function downloadPlanImportTemplateXlsx() {
    if (!window.XLSX) return toast('Excel 组件未加载');
    const aoa = [PLAN_IMPORT_HEADERS, PLAN_IMPORT_DESCS, ...PLAN_IMPORT_SAMPLE_ROWS];
    const ws = window.XLSX.utils.aoa_to_sheet(aoa);
    ws['!cols'] = [
      { wch: 16 }, { wch: 14 }, { wch: 18 }, { wch: 12 }, { wch: 18 },
      { wch: 14 }, { wch: 14 }, { wch: 18 }, { wch: 20 }, { wch: 20 },
      { wch: 14 }, { wch: 14 }, { wch: 24 }, { wch: 16 }, { wch: 14 },
      { wch: 24 }
    ];
    const wb = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(wb, ws, '导入创建发货计划模板');
    window.XLSX.writeFile(wb, '导入创建发货计划模板.xlsx');
    toast(`已下载《导入创建发货计划模板.xlsx》（16 列，含第 2 行填写说明与 ${PLAN_IMPORT_SAMPLE_ROWS.length} 条示范数据）`);
  }

  let lastPlanImportParsed = [];

  function parsePlanImportFile(file) {
    lastPlanImportParsed = [];
    if (!file || !String(file.name || '').toLowerCase().endsWith('.xlsx')) {
      return Promise.reject(new Error('仅支持上传 .xlsx 格式文件，请使用标准模板'));
    }
    if (!window.XLSX) {
      return Promise.reject(new Error('Excel 解析组件未加载'));
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('文件读取失败，请重试'));
      reader.onload = ev => {
        try {
          const wb = window.XLSX.read(new Uint8Array(ev.target.result), { type: 'array' });
          const sheetName = wb.SheetNames && wb.SheetNames[0];
          const sheet = sheetName ? wb.Sheets[sheetName] : null;
          if (!sheet) return reject(new Error('Excel 文件中未找到有效工作表'));
          const table = window.XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false, defval: '' });
          if (!table.length) return reject(new Error('文件内容为空，请使用标准模板填写后上传'));

          const normHeader = s => String(s || '').replace(/^\*/, '').replace(/\s+/g, '').trim();
          const fileHeaders = (table[0] || []).map(normHeader);
          const expectedHeaders = PLAN_IMPORT_HEADERS.map(normHeader);
          const missingHeaders = expectedHeaders.filter(h => !fileHeaders.includes(h));
          if (missingHeaders.length) {
            return reject(new Error(`模板表头不匹配，缺少列：${missingHeaders.join('、')}`));
          }
          const colIdx = {};
          expectedHeaders.forEach(h => { colIdx[h] = fileHeaders.indexOf(h); });

          const previewCols = ['行号', 'SKU', '团队', '领星 SKU', '提货仓分配', '计划发货数量', '目的地仓', '校验状态'];
          const previewRows = [];
          const rowStates = {};
          const rowErrors = {};
          const errors = [];
          const validRecords = [];

          for (let rIdx = 1; rIdx < table.length; rIdx += 1) {
            const rawRow = table[rIdx] || [];
            const isEmpty = rawRow.every(cell => !String(cell || '').trim());
            if (isEmpty) continue;

            const cell = key => String(rawRow[colIdx[normHeader(key)]] || '').trim();
            const sku = cell('*SKU');
            const team = cell('*团队');
            const lingxingSku = cell('领星 SKU');
            const platform = cell('平台');
            const store = cell('店铺');
            const asin = cell('ASIN');
            const fnsku = cell('FNSKU');
            const qtyRaw = cell('*计划发货数量');
            const opsOwner = cell('运营负责人');
            const destWarehouse = cell('目的地仓');
            const transportMode = cell('运输方式');
            const estArrivalDate = cell('期望到货日期').replace(/\//g, '-');
            const remark = cell('备注');

            // 跳过第 2 行填写说明
            if (rIdx === 1 && (/^【必填】|^【选填】/.test(sku) || /^【必填】|^【选填】/.test(team))) {
              continue;
            }

            const excelRowNo = rIdx + 1;
            const rowErrs = [];
            if (!sku) rowErrs.push('SKU 不能为空');
            if (!team) rowErrs.push('团队不能为空');
            const planShipQty = Number(qtyRaw);
            if (!qtyRaw || !Number.isInteger(planShipQty) || planShipQty <= 0) {
              rowErrs.push('计划发货数量必须为大于 0 的整数');
            }
            const pickupRes = parsePickupColumns(cell, planShipQty);
            if (!pickupRes.ok) {
              rowErrs.push(pickupRes.error);
            }

            const previewIndex = previewRows.length;
            if (rowErrs.length) {
              rowStates[previewIndex] = 'error';
              rowErrors[previewIndex] = rowErrs;
              errors.push(`第 ${excelRowNo} 行：${rowErrs.join('；')}`);
            } else {
              validRecords.push({
                sku,
                team,
                lingxingSku: lingxingSku || sku,
                platform: platform || (team === '亚马逊团队' ? '亚马逊' : ''),
                store,
                asin,
                fnsku,
                pickupWarehouse: pickupRes.allocs,
                planShipQty,
                opsOwner: opsOwner || '王方圆',
                destWarehouse: destWarehouse || 'ONT8-美西FBA仓',
                transportMode: transportMode || '海派（6000）',
                estArrivalDate,
                remark
              });
            }

            const pickupDisplay = pickupRes.ok
              ? (pickupRes.displayList.length ? pickupRes.displayList.map(a => `${a.shortLabel}×${a.qty}`).join(' + ') : '—（无需提货）')
              : '数量异常';
            previewRows.push([
              `第 ${excelRowNo} 行`,
              sku || '—',
              team || '—',
              lingxingSku || (sku || '—'),
              pickupDisplay,
              qtyRaw || '—',
              destWarehouse || '—',
              rowErrs.length ? `异常：${rowErrs[0]}` : '校验通过'
            ]);
          }

          if (!previewRows.length) {
            return reject(new Error('模板中未检测到数据行（第 2 行为填写说明，请从第 3 行开始填写）'));
          }
          lastPlanImportParsed = errors.length ? [] : validRecords;
          resolve({
            columns: previewCols,
            rows: previewRows,
            rowStates,
            rowErrors,
            errors,
            total: previewRows.length,
            validCount: errors.length ? 0 : validRecords.length,
            duplicateCount: 0
          });
        } catch (err) {
          reject(new Error(`文件解析失败：${err && err.message ? err.message : '请使用标准 .xlsx 模板'}`));
        }
      };
      reader.readAsArrayBuffer(file);
    });
  }

  function commitImportedPlanRecords(records) {
    if (!records.length) return;
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const today = now.slice(0, 10);
    const createdPlans = [];
    records.forEach(rec => {
      const cat = typeof SKU_CATALOG !== 'undefined' && Array.isArray(SKU_CATALOG)
        ? SKU_CATALOG.find(c => String(c.sku).toLowerCase() === rec.sku.toLowerCase())
        : null;
      const newId = Math.max(0, ...rows.map(r => r.id)) + 1;
      const planNo = generateShipmentPlanNo(now);
      const newRow = {
        id: newId,
        sku: rec.sku,
        lingxingSku: rec.lingxingSku || rec.sku,
        planNo,
        productName: (cat && cat.productName) || `商品-${rec.sku}`,
        asin: rec.asin || (cat && cat.asin) || '',
        fnsku: rec.fnsku || (cat && cat.fnsku) || '',
        team: rec.team,
        platform: rec.platform || (cat && cat.platform) || '亚马逊',
        store: rec.store || (cat && cat.store) || 'ARCCAPTAIN_US',
        country: (cat && cat.country) || 'US',
        planShipQty: rec.planShipQty,
        teamOwner: '王方圆',
        opsOwner: rec.opsOwner || '王方圆',
        fbaShipmentNo: '',
        fbaRefId: '',
        fbaLinkCount: 0,
        fbaLinkDeclaredQty: 0,
        fbaLinks: [],
        remark: rec.remark,
        pickupWarehouse: rec.pickupWarehouse,
        pickupOrderNo: '',
        shippingOrderNo: '',
        shipWarehouse: '跨跃猫物流仓',
        destWarehouse: rec.destWarehouse || 'ONT8-美西FBA仓',
        destType: rec.destWarehouse && rec.destWarehouse.includes('FBA') ? '平台仓' : '海外仓',
        shipMethod: '本地仓发货',
        provider: '跨越猫头程',
        transportMode: rec.transportMode || '海派（6000）',
        channel: '美森限时达',
        boxSpec: (cat && cat.boxSpec) || '50*40*30',
        boxWeight: (cat && cat.boxWeight) || 15,
        boxQty: (cat && cat.boxQty) || 10,
        estShipDate: today,
        estArrivalDate: rec.estArrivalDate || '',
        purchaseNo: '',
        creator: 'Admin',
        createdAt: now,
        updater: 'Admin',
        updatedAt: now,
        status: 'pending_confirm'
      };
      rows.unshift(newRow);
      addLog(newId, '新增', `通过 Excel 模板导入创建发货计划 ${planNo}（数量 ${rec.planShipQty}）`);
      createdPlans.push(planNo);
    });
    publishV2PlansToBridge();
    applyFilter(false);
    toast(`已成功导入 ${createdPlans.length} 条发货计划（状态：待确认）`);
  }

  if ($('#createImportBtn')) {
    $('#createImportBtn').addEventListener('click', () => {
      if (window.UIKit && typeof window.UIKit.openImportDialog === 'function') {
        lastPlanImportParsed = [];
        window.UIKit.openImportDialog({
          title: '导入创建发货计划',
          guideTitle: '第一步：使用 16 列标准模板整理数据（第 2 行为填写说明）',
          guideText: '必填字段：*SKU、*团队、*计划发货数量；「摩仕达提货数量 / 坪山石井提货数量 / 佳士精密提货数量」选填非负整数（留空或填 0 表示不提），三列之和须 ≤ 计划发货数量；模板内置 12 条示范数据可直接上传体验。',
          parsePreview: parsePlanImportFile,
          onDownload: downloadPlanImportTemplateXlsx,
          onConfirm: (_file, close) => {
            if (!lastPlanImportParsed.length) {
              toast('请先上传校验通过的 .xlsx 导入文件');
              return;
            }
            const toInsert = [...lastPlanImportParsed];
            lastPlanImportParsed = [];
            commitImportedPlanRecords(toInsert);
            if (typeof close === 'function') close();
          }
        });
        const masks = document.querySelectorAll('.ui-dialog-mask');
        if (masks.length) masks[masks.length - 1].classList.add('spv2-import-mask');
      } else {
        toast('导入组件未加载');
      }
    });
  }

  fillSelect($('#firstMileProvider'), OPTIONS.providers, '头程物流商');
  fillSelect($('#ownerSelect'), [...new Set([...OPTIONS.planOwners, ...OPTIONS.creators])], '全部人员');

  applyFbaBridgeToV2Rows();
  publishV2PlansToBridge();
  layoutQueryItems();
  try {
    const urlPlanNo = new URLSearchParams(window.location.search || '').get('planNo');
    if (urlPlanNo && urlPlanNo.trim()) {
      if ($('#orderType')) $('#orderType').value = 'planNo';
      if ($('#orderNoInput')) $('#orderNoInput').value = urlPlanNo.trim();
      state.statusTab = 'all';
    }
  } catch {}
  applyFilter(false);
})();
