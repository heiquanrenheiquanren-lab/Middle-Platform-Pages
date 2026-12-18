// 属性管理和产品列表共用的原型数据。旧快捷新增数据只在首次初始化时合并。
(function () {
  'use strict';
  var seedProducts = [
    { id: 101, sku: 'ARDH001US001', relatedSpu: 'ARDH001', codeSource: '新规则', lingxingSku: 'LX-ARDH001-US1', barcode: '6975421301019', name: 'ARCCAPTAIN MIG-250P 多功能逆变焊机（美规）', model: 'MIG-250P', brand: 'ARCCAPTAIN', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', productType: '单品', salesStatus: '在售', unit: '台', owner: 'Admin', creator: '陈思琪', updater: '陈思琪', logistics: '带磁', supplier: '深圳焊虎机电有限公司', proxySupplier: '深圳市华焊制造有限公司', supplierCount: 2, pushedEchang: true, pushedLingxing: true, price: '1560.00', createdAt: '2026-12-10 09:35', updatedAt: '2026-12-11 10:12', icon: '⚡', salesPlatforms: ['Amazon US', 'Amazon CA', '独立站'], firstProjectDate: '2025-06-15', launchDate: '2025-11-20', ratedPower: '5.5 kW', voltage: '110V / 220V', current: '20-250A', frequency: '50/60Hz', usageEnv: '室内 / 户外工业', tempRange: '-10℃ ~ 40℃', ipRating: 'IP21S', firmwareVersion: 'MCU v2.1.4 / APP v1.3', corePerfParams: 'IGBT 逆变技术，暂载率 60% @ 250A，适配 0.8/1.0mm 药芯及实心焊丝', featureConfig: '支持 Synergic 一元化调节、双脉冲 MIG、无气自保护、防粘条、热引弧', productDocs: [{ id: 'pd-101-1', category: '说明书', name: 'MIG-250P_US_Manual_EN.pdf', sizeText: '2.4 MB', uploader: '陈思琪', uploadedAt: '2026-08-10', isActiveSpec: false, url: '' }, { id: 'pd-101-2', category: '说明书', name: 'MIG-250P_US_QuickStart_ES.pdf', sizeText: '1.1 MB', uploader: '陈思琪', uploadedAt: '2026-08-10', isActiveSpec: false, url: '' }, { id: 'pd-101-3', category: '规格书', name: 'MIG-250P_US_SPEC_V2.3.pdf', sizeText: '1.8 MB', uploader: '林晓明', uploadedAt: '2026-08-10', isActiveSpec: true, url: '' }, { id: 'pd-101-4', category: '规格书', name: 'MIG-250P_US_SPEC_V2.0.pdf', sizeText: '1.5 MB', uploader: '陈思琪', uploadedAt: '2025-11-05', isActiveSpec: false, url: '' }, { id: 'pd-101-5', category: '产品标签', name: 'MIG-250P_US_UL_RatingLabel_V2.pdf', sizeText: '4.2 MB', uploader: '陈思琪', uploadedAt: '2026-07-22', isActiveSpec: false, url: '' }, { id: 'pd-101-7', category: '合规认证', name: 'MIG-250P_US_UL_E528901.pdf', sizeText: '1.9 MB', uploader: '陈思琪', uploadedAt: '2025-07-10', isActiveSpec: false, url: '' }, { id: 'pd-101-8', category: '合规认证', name: 'MIG-250P_US_FCC_2A9K8.pdf', sizeText: '1.2 MB', uploader: '陈思琪', uploadedAt: '2025-08-01', isActiveSpec: false, url: '' }, { id: 'pd-101-6', category: '其他资料', name: 'MIG-250P_US_彩盒刀模与泡棉说明.pdf', sizeText: '6.8 MB', uploader: '林晓明', uploadedAt: '2026-07-25', isActiveSpec: false, url: '' }], techChanges: [{ id: 'ecn-101-1', date: '2026-08-10', changeType: '自然变更', dept: '产品部', beforeContent: '旧款铝制散热片，110V 低压起弧存在偶发断弧', afterContent: '升级 IGBT 驱动板加厚散热片，优化 110V 低压起弧稳定性', planConfirm: '更换加厚阳极氧化散热片并更新驱动固件至 v2.1.4', inventoryHandling: '现有库存正常售完，下批次生产自然切换', costEval: '单台 BOM 成本增加 3.2 元，无额外呆滞处理费', skus: ['ARDH001US001'], changer: '陈思琪', fileName: 'MIG-250P_IGBT散热片技改ECN_20260810.docx', sizeText: '148 KB', url: '', parsed: true }], certifications: [{ type: 'UL', certNo: 'UL-E528901', holder: 'ARCCAPTAIN Inc.', applyDate: '2025-07-10', validUntil: '2028-07-09', renewDate: '2028-04-01', status: '有效' }, { type: 'FCC', certNo: 'FCC-2A9K8-MIG250', holder: 'ARCCAPTAIN Inc.', applyDate: '2025-08-01', validUntil: '2027-08-01', renewDate: '2027-05-01', status: '有效' }] },
    { id: 102, sku: 'ARDH001EU002', relatedSpu: 'ARDH001', codeSource: '新规则', lingxingSku: 'LX-ARDH001-EU2', barcode: '6975421301026', name: 'ARCCAPTAIN MIG-250P 多功能逆变焊机（欧规）', model: 'MIG-250P', brand: 'ARCCAPTAIN', country: 'EU', color: '黑红色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', productType: '单品', salesStatus: '在途', unit: '台', owner: 'Admin', creator: '陈思琪', updater: '林晓明', logistics: '带磁', supplier: '深圳焊虎机电有限公司', proxySupplier: '深圳市华焊制造有限公司', supplierCount: 2, pushedEchang: true, pushedLingxing: false, price: '1590.00', createdAt: '2026-12-10 09:42', updatedAt: '2026-12-11 11:20', icon: '⚡', salesPlatforms: ['Amazon EU', 'Amazon UK', '独立站'], firstProjectDate: '2025-06-15', launchDate: '2026-01-12', ratedPower: '5.5 kW', voltage: '230V', current: '20-250A', frequency: '50Hz', usageEnv: '室内 / 户外工业', tempRange: '-10℃ ~ 40℃', ipRating: 'IP21S', firmwareVersion: 'MCU v2.1.4 / APP v1.3', corePerfParams: 'IGBT 逆变技术，欧标 230V 单相输入，暂载率 60% @ 250A', featureConfig: '支持 Synergic 一元化调节、双脉冲 MIG、VRD 防触电保护', productDocs: [{ id: 'pd-102-1', category: '说明书', name: 'MIG-250P_EU_Manual_MultiLang.pdf', sizeText: '3.6 MB', uploader: '林晓明', uploadedAt: '2026-01-12', isActiveSpec: false, url: '' }, { id: 'pd-102-2', category: '规格书', name: 'MIG-250P_EU_SPEC_V2.1.pdf', sizeText: '1.6 MB', uploader: '林晓明', uploadedAt: '2026-01-12', isActiveSpec: true, url: '' }, { id: 'pd-102-3', category: '产品标签', name: 'MIG-250P_EU_CE_WEEE_Label.pdf', sizeText: '980 KB', uploader: '陈思琪', uploadedAt: '2026-01-10', isActiveSpec: false, url: '' }, { id: 'pd-102-4', category: '合规认证', name: 'MIG-250P_EU_CE_2025_88412.pdf', sizeText: '1.7 MB', uploader: '林晓明', uploadedAt: '2025-09-01', isActiveSpec: false, url: '' }, { id: 'pd-102-5', category: '合规认证', name: 'MIG-250P_EU_RoHS_SZ250911.pdf', sizeText: '1.1 MB', uploader: '林晓明', uploadedAt: '2025-09-05', isActiveSpec: false, url: '' }], techChanges: [{ id: 'ecn-102-1', date: '2026-01-05', changeType: '立即变更', dept: '产品部', beforeContent: '欧规机型未标配 VRD 防触电指示灯，说明书仅含英德双语', afterContent: '适配欧盟 VRD 安全标准，新增指示灯并更新英德法意西五语说明书', planConfirm: '面板丝印增加 VRD 标识，随箱切换五语说明书', inventoryHandling: '在库 32 台返工补换五语说明书后出货', costEval: '返工人工及印刷费合计 640 元', skus: ['ARDH001EU002'], changer: '林晓明', fileName: 'MIG-250P_EU_VRD安全标准ECN_20260105.docx', sizeText: '216 KB', url: '', parsed: true }], certifications: [{ type: 'CE', certNo: 'CE-2025-88412', holder: 'ARCCAPTAIN EU GmbH', applyDate: '2025-09-01', validUntil: '2027-08-31', renewDate: '2027-06-01', status: '有效' }, { type: 'RoHS', certNo: 'ROHS-SZ-250911', holder: 'ARCCAPTAIN EU GmbH', applyDate: '2025-09-05', validUntil: '2026-12-31', renewDate: '2026-11-15', status: '待更新' }] },
    { id: 103, sku: 'ARDH001GL003', relatedSpu: 'ARDH001', codeSource: '新规则', lingxingSku: 'LX-ARDH001-GL3', barcode: '6975421301033', name: 'ARCCAPTAIN MIG-250P 多功能逆变焊机（B端定制）', model: 'MIG-250P', brand: 'ARCCAPTAIN', country: 'GL', color: '黑色', size: '', specialTag: 'B端产品', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', productType: '单品', salesStatus: '在售', unit: '台', owner: '张三', creator: '陈思琪', updater: '张三', logistics: '带磁', supplier: '深圳焊虎机电有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: false, price: '1480.00', createdAt: '2026-12-10 10:15', updatedAt: '2026-12-10 16:40', icon: '⚡' },
    { id: 104, sku: 'MRDH001US001', relatedSpu: 'MRDH001', codeSource: '新规则', lingxingSku: 'LX-MRDH001-US1', barcode: '6975421301040', name: '摩瑞斯 Maros MIG-200S 工业焊机（美规）', model: 'MIG-200S', brand: '摩瑞斯', country: 'US', color: '灰黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', productType: '单品', salesStatus: '在途', unit: '台', owner: '李四', creator: '王正', updater: '王正', logistics: '带磁', supplier: '深圳市摩仕达焊接设备有限公司', supplierCount: 1, pushedEchang: true, pushedLingxing: true, price: '1320.00', createdAt: '2026-12-10 14:20', updatedAt: '2026-12-11 09:05', icon: '⚡' },
    { id: 105, sku: 'MRDH001EU002', relatedSpu: 'MRDH001', codeSource: '新规则', lingxingSku: 'LX-MRDH001-EU2', barcode: '6975421301057', name: '摩瑞斯 Maros MIG-200S 工业焊机（欧规）', model: 'MIG-200S', brand: '摩瑞斯', country: 'EU', color: '灰黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', productType: '单品', salesStatus: '开发中', unit: '台', owner: '李四', creator: '王正', updater: '王正', logistics: '带磁', supplier: '深圳市摩仕达焊接设备有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: false, price: '1350.00', createdAt: '2026-12-10 14:28', updatedAt: '2026-12-10 14:28', icon: '⚡' },
    { id: 106, sku: 'BARUSDH001', relatedSpu: '—', codeSource: '新规则', lingxingSku: 'LX-BARUSDH001', barcode: '6975421301064', name: 'ARCCAPTAIN MIG-250P 焊机 + 自动变光面罩美规套装', model: 'MIG-250P-KIT', brand: 'ARCCAPTAIN', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', productType: '组合品', comboItems: [{ sku: 'ARDH001US001', quantity: 1 }, { sku: 'WELD-HELMET-01', quantity: 1 }], salesStatus: '在途', unit: '套', owner: 'Admin', creator: '陈思琪', updater: '陈思琪', logistics: '带磁', supplier: '深圳焊虎机电有限公司', supplierCount: 1, pushedEchang: true, pushedLingxing: true, price: '1720.00', createdAt: '2026-12-11 08:50', updatedAt: '2026-12-11 08:50', icon: '⌇' },
    { id: 1, sku: 'MIG-200A', lingxingSku: 'LX-MIG-200A-001', barcode: '6975421300012', name: 'MIG-200A 逆变式气体保护焊机', model: 'MIG-200A', brand: 'ARCCAPTAIN', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', productType: '单品', salesStatus: '在售', unit: '台', owner: 'Admin', creator: 'Admin', updater: 'Admin', logistics: '带磁', supplier: '深圳焊虎机电有限公司', proxySupplier: '深圳市华焊制造有限公司', supplierCount: 2, pushedEchang: true, pushedLingxing: true, price: '1280.00', createdAt: '2026-09-18 10:32', updatedAt: '2026-09-20 10:30', icon: '⚡' },
    { id: 2, sku: 'TIG-ROD-316L', lingxingSku: 'LX-TIG-316L-002', barcode: '6975421300067', name: 'TIG 316L 不锈钢氩弧焊丝 1.6mm', model: 'TIG 316L', brand: 'JASIC', country: 'GL', color: '银色', size: '', specialTag: 'B端产品', fitType: '耗材&辅料', category1: '电弧焊', category2: '焊材', category3: 'TIG焊丝', productType: '单品', salesStatus: '在售', unit: '卷', owner: '张三', creator: 'Admin', updater: '张三', logistics: '普货', supplier: '东莞市华诚五金有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: true, price: '86.50', createdAt: '2026-09-17 14:20', updatedAt: '2026-09-19 15:08', icon: '〰' },
    { id: 3, sku: 'PLASMA-45', lingxingSku: 'LX-CUT-45-003', barcode: '6975421300135', name: 'CUT-45 等离子切割机 45A', model: 'CUT-45', brand: 'ARCCAPTAIN', country: 'EU', color: '黑红色', size: '', specialTag: '', fitType: '配件', category1: '电弧焊', category2: 'CUT', category3: '常规系列', productType: '单品', salesStatus: '开发中', unit: '台', owner: '李四', creator: 'Admin', updater: '李四', logistics: '含电', supplier: '宁波锐虎机械有限公司', supplierCount: 3, pushedEchang: false, pushedLingxing: false, price: '938.00', createdAt: '2026-09-16 09:15', updatedAt: '2026-09-18 09:42', icon: '✦' },
    { id: 4, sku: 'WELD-HELMET-01', lingxingSku: 'LX-HELMET-004', barcode: '6975421300227', name: '自动变光焊接面罩 Pro', model: 'WELD-HELMET-01', brand: 'ARCCAPTAIN', country: 'GL', color: '黑色', size: '7 1/2', specialTag: '', fitType: '配件', category1: '电弧焊', category2: '焊帽', category3: '自动变光', productType: '单品', salesStatus: '在售', unit: '件', owner: 'Admin', creator: 'Admin', updater: 'Admin', logistics: '普货', supplier: '深圳焊虎机电有限公司', supplierCount: 1, pushedEchang: true, pushedLingxing: false, price: '198.00', createdAt: '2026-09-12 16:40', updatedAt: '2026-09-15 16:40', icon: '◒' },
    { id: 5, sku: 'CABLE-35MM', lingxingSku: 'LX-CABLE-005', barcode: '6975421300289', name: '35mm² 铜芯焊把线 + 氩气减压器套装', model: 'CABLE-35MM', brand: '摩瑞斯', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '耗材&辅料', category1: '电弧焊', category2: '焊配', category3: '焊把线', productType: '组合品', comboItems: [{ sku: 'TIG-ROD-316L', quantity: 1 }, { sku: 'GAS-REGULATOR', quantity: 2 }], salesStatus: '清仓', unit: '套', owner: '张三', creator: 'Admin', updater: '张三', logistics: '普货', supplier: '东莞市华诚五金有限公司', supplierCount: 2, pushedEchang: false, pushedLingxing: false, price: '152.00', createdAt: '2026-09-10 11:08', updatedAt: '2026-09-13 11:08', icon: '⌇' },
    { id: 6, sku: 'GAS-REGULATOR', lingxingSku: 'LX-AR-25-006', barcode: '6975421300357', name: '氩气减压器带流量计', model: 'AR-25', brand: '摩瑞斯', country: 'GL', color: '铜色', size: '', specialTag: '返修件', fitType: '配件', category1: '电弧焊', category2: '焊配', category3: '气体配件', productType: '单品', salesStatus: '停售', unit: '件', owner: '李四', creator: 'Admin', logistics: '带磁', supplier: '宁波锐虎机电有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: true, price: '68.00', createdAt: '2026-09-08 15:25', icon: '◉' }
  ];
  /* 清洗后的 5 大正式一级类目 + 二级 + 三级初始数据（已剔除测试/脏类目） */
  var INITIAL_CATEGORIES = [
    // 1. 电弧焊
    { id: 'c-1', parentId: null, name: '电弧焊', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:15:00' },
    { id: 'c-1-1', parentId: 'c-1', name: 'MIG', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:18:00' },
    { id: 'c-1-1-1', parentId: 'c-1-1', name: 'AC系列', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:20:00' },
    { id: 'c-1-1-2', parentId: 'c-1-1', name: 'PRO系列', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 10:20:00' },
    { id: 'c-1-1-3', parentId: 'c-1-1', name: '全渠道定制', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 10:20:00' },

    { id: 'c-1-2', parentId: 'c-1', name: 'TIG', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 10:22:00' },
    { id: 'c-1-2-1', parentId: 'c-1-2', name: 'AC系列', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:22:00' },
    { id: 'c-1-2-2', parentId: 'c-1-2', name: 'PRO系列', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 10:22:00' },

    { id: 'c-1-3', parentId: 'c-1', name: 'MMA', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 10:25:00' },
    { id: 'c-1-3-1', parentId: 'c-1-3', name: 'AC系列', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:25:00' },
    { id: 'c-1-3-2', parentId: 'c-1-3', name: 'PRO系列', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 10:25:00' },
    { id: 'c-1-3-3', parentId: 'c-1-3', name: '全渠道定制', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 10:25:00' },

    { id: 'c-1-4', parentId: 'c-1', name: 'CUT', sort: 40, updatedBy: '孟磊', updatedAt: '2026-12-01 10:28:00' },
    { id: 'c-1-4-1', parentId: 'c-1-4', name: 'AC系列', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:28:00' },
    { id: 'c-1-4-2', parentId: 'c-1-4', name: 'PRO系列', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 10:28:00' },

    { id: 'c-1-5', parentId: 'c-1', name: '焊配', sort: 50, updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },
    { id: 'c-1-5-1', parentId: 'c-1-5', name: 'MIG焊配', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },
    { id: 'c-1-5-2', parentId: 'c-1-5', name: 'TIG焊配', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },
    { id: 'c-1-5-3', parentId: 'c-1-5', name: 'ARC焊配', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },
    { id: 'c-1-5-4', parentId: 'c-1-5', name: 'CUT焊配', sort: 40, updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },

    { id: 'c-1-6', parentId: 'c-1', name: '定制焊配', sort: 60, updatedBy: '孟磊', updatedAt: '2026-12-01 10:32:00' },
    { id: 'c-1-6-1', parentId: 'c-1-6', name: '定制枪配件', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:32:00' },

    { id: 'c-1-7', parentId: 'c-1', name: '焊材', sort: 70, updatedBy: '程小成', updatedAt: '2026-12-01 10:35:00' },
    { id: 'c-1-7-1', parentId: 'c-1-7', name: 'MIG焊材', sort: 10, updatedBy: '程小成', updatedAt: '2026-12-01 10:35:00' },
    { id: 'c-1-7-2', parentId: 'c-1-7', name: 'TIG焊材', sort: 20, updatedBy: '程小成', updatedAt: '2026-12-01 10:35:00' },
    { id: 'c-1-7-3', parentId: 'c-1-7', name: 'MMA焊材', sort: 30, updatedBy: '程小成', updatedAt: '2026-12-01 10:35:00' },

    { id: 'c-1-8', parentId: 'c-1', name: '焊帽', sort: 80, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-1', parentId: 'c-1-8', name: '大屏', sort: 10, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-2', parentId: 'c-1-8', name: '小屏', sort: 20, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-3', parentId: 'c-1-8', name: '侧窗', sort: 30, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-4', parentId: 'c-1-8', name: '面罩/翻盖', sort: 40, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-5', parentId: 'c-1-8', name: '焊帽配件', sort: 50, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },

    { id: 'c-1-9', parentId: 'c-1', name: '焊接防护', sort: 90, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },
    { id: 'c-1-9-1', parentId: 'c-1-9', name: '帽子', sort: 10, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },
    { id: 'c-1-9-2', parentId: 'c-1-9', name: '服饰', sort: 20, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },
    { id: 'c-1-9-3', parentId: 'c-1-9', name: '手套', sort: 30, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },
    { id: 'c-1-9-4', parentId: 'c-1-9', name: '防护屏/防火毯', sort: 40, updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },

    { id: 'c-1-10', parentId: 'c-1', name: '焊接工具', sort: 100, updatedBy: '孟磊', updatedAt: '2026-12-01 10:48:00' },
    { id: 'c-1-10-1', parentId: 'c-1-10', name: '钳子/锤子', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 10:48:00' },
    { id: 'c-1-10-2', parentId: 'c-1-10', name: '定位/测量', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 10:48:00' },
    { id: 'c-1-10-3', parentId: 'c-1-10', name: '线缆', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 10:48:00' },

    // 2. 激光焊
    { id: 'c-2', parentId: null, name: '激光焊', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 11:00:00' },
    { id: 'c-2-1', parentId: 'c-2', name: '激光焊机', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:00:00' },
    { id: 'c-2-1-1', parentId: 'c-2-1', name: '手持激光焊机', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:00:00' },
    { id: 'c-2-2', parentId: 'c-2', name: '激光焊帽', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 11:02:00' },
    { id: 'c-2-2-1', parentId: 'c-2-2', name: '激光全盔/半盔', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:02:00' },
    { id: 'c-2-2-2', parentId: 'c-2-2', name: '激光防护眼镜', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 11:02:00' },
    { id: 'c-2-3', parentId: 'c-2', name: '激光焊配', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 11:04:00' },
    { id: 'c-2-3-1', parentId: 'c-2-3', name: '激光焊枪', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:04:00' },
    { id: 'c-2-3-2', parentId: 'c-2-3', name: '激光镜片', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 11:04:00' },
    { id: 'c-2-4', parentId: 'c-2', name: '激光防护', sort: 40, updatedBy: '孟磊', updatedAt: '2026-12-01 11:06:00' },
    { id: 'c-2-4-1', parentId: 'c-2-4', name: '激光防护屏', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:06:00' },

    // 3. 通用工具
    { id: 'c-3', parentId: null, name: '通用工具', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 11:10:00' },
    { id: 'c-3-1', parentId: 'c-3', name: '手动工具', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:10:00' },
    { id: 'c-3-1-1', parentId: 'c-3-1', name: '常规手动工具', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:10:00' },
    { id: 'c-3-2', parentId: 'c-3', name: '电动工具', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 11:12:00' },
    { id: 'c-3-2-1', parentId: 'c-3-2', name: '锂电角磨机', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:12:00' },
    { id: 'c-3-2-2', parentId: 'c-3-2', name: '锂电冲击扳手', sort: 20, updatedBy: '孟磊', updatedAt: '2026-12-01 11:12:00' },
    { id: 'c-3-2-3', parentId: 'c-3-2', name: '电链锯/吹叶机', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 11:12:00' },
    { id: 'c-3-3', parentId: 'c-3', name: '综合工具', sort: 30, updatedBy: '孟磊', updatedAt: '2026-12-01 11:14:00' },
    { id: 'c-3-3-1', parentId: 'c-3-3', name: '其他工具', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:14:00' },
    { id: 'c-3-4', parentId: 'c-3', name: '火焰切割', sort: 40, updatedBy: '孟磊', updatedAt: '2026-12-01 11:16:00' },
    { id: 'c-3-4-1', parentId: 'c-3-4', name: '乙炔相关', sort: 10, updatedBy: '孟磊', updatedAt: '2026-12-01 11:16:00' },

    // 4. 通用物料
    { id: 'c-4', parentId: null, name: '通用物料', sort: 40, updatedBy: 'Admin', updatedAt: '2026-12-01 11:20:00' },
    { id: 'c-4-1', parentId: 'c-4', name: '包材资料', sort: 10, updatedBy: 'Admin', updatedAt: '2026-12-01 11:20:00' },
    { id: 'c-4-1-1', parentId: 'c-4-1', name: '外箱/内盒/说明书', sort: 10, updatedBy: 'Admin', updatedAt: '2026-12-01 11:20:00' },
    { id: 'c-4-2', parentId: 'c-4', name: '品牌物料', sort: 20, updatedBy: 'Admin', updatedAt: '2026-12-01 11:22:00' },
    { id: 'c-4-2-1', parentId: 'c-4-2', name: '品牌贴纸/周边', sort: 10, updatedBy: 'Admin', updatedAt: '2026-12-01 11:22:00' },

    // 5. 汽修汽配
    { id: 'c-5', parentId: null, name: '汽修汽配', sort: 50, updatedBy: 'Admin', updatedAt: '2026-12-01 11:30:00' },
    { id: 'c-5-1', parentId: 'c-5', name: '汽修工具', sort: 10, updatedBy: 'Admin', updatedAt: '2026-12-01 11:30:00' },
    { id: 'c-5-2', parentId: 'c-5', name: '车载电子', sort: 20, updatedBy: 'Admin', updatedAt: '2026-12-01 11:30:00' },
    { id: 'c-5-2-1', parentId: 'c-5-2', name: '车载电源/诊断', sort: 10, updatedBy: 'Admin', updatedAt: '2026-12-01 11:30:00' }
  ];

  var SEED_OPERATORS = ['林晓雯', '陈志远', '周明辉', '赵雪梅', '许嘉诚'];
  var seedOpIdx = 0;

  function makeDictItem(id, name, enName, code, sort, extra) {
    var operator = SEED_OPERATORS[seedOpIdx % SEED_OPERATORS.length];
    seedOpIdx += 1;
    var item = Object.assign({
      id: id,
      name: name,
      enName: enName || '',
      code: code,
      sort: sort || 10,
      remark: '',
      updatedBy: operator,
      updatedAt: '2026-12-06 10:30:00',
      logs: [{ type: '新建', content: '初始化属性「' + name + '（' + code + '）」', operator: '系统初始化', time: '2026-12-02 09:00:00' }]
    }, extra || {});
    return item;
  }

  var initialCatalog = {
    categories: INITIAL_CATEGORIES,
    data: {
      brand: [
        makeDictItem('br-1', 'ARCCAPTAIN', 'ARCCAPTAIN', 'AR', 10, { remark: '核心自有品牌（跨境主品牌）' }),
        makeDictItem('br-2', 'JASIC', 'JASIC', 'JS', 20, { remark: '佳士自有品牌线' }),
        makeDictItem('br-3', 'B端', 'ToB', 'TB', 30, { remark: '品名带 B 端的工程/大客户专属线' }),
        makeDictItem('br-4', '摩瑞斯 (MROACE)', 'MROACE', 'MR', 40, { remark: '摩瑞斯工具与工业品品牌，编码统一为 MR' })
      ].concat((function () {
        try {
          var saved = JSON.parse(localStorage.getItem('mp-shared-quick-brands-v1') || '[]');
          if (!Array.isArray(saved)) return [];
          return saved.filter(function (b) { return b && b.name && b.code; }).map(function (b, idx) {
            return makeDictItem('br-qa-' + (idx + 1), b.name, b.name, String(b.code).toUpperCase(), 50 + idx * 10, { remark: '从「产品列表」建品快捷新增' });
          });
        } catch (e) { return []; }
      }())),
      color: [
        makeDictItem('co-1', '黑色', 'Black', '1', 10, { hex: '#1f2329' }),
        makeDictItem('co-2', '白色', 'White', '2', 20, { hex: '#ffffff' }),
        makeDictItem('co-3', '铜色', 'Copper', '3', 30, { hex: '#b87333' }),
        makeDictItem('co-4', '银色', 'Silver', '4', 40, { hex: '#c0c4cc' }),
        makeDictItem('co-5', '灰色', 'Gray', '5', 50, { hex: '#8c939d' }),
        makeDictItem('co-6', '红色', 'Red', '6', 60, { hex: '#e53935' }),
        makeDictItem('co-7', '蓝色', 'Blue', '7', 70, { hex: '#1e88e5' }),
        makeDictItem('co-8', '黑灰色', 'Black Gray', '8', 80, { hex: '#2c2f33', hex2: '#7b828c' }),
        makeDictItem('co-9', '黑白色', 'Black White', '9', 90, { hex: '#1f2329', hex2: '#f5f7fa' }),
        makeDictItem('co-10', '金色', 'Gold', 'A', 100, { hex: '#d4af37' }),
        makeDictItem('co-11', '绿色', 'Green', 'B', 110, { hex: '#43a047' }),
        makeDictItem('co-12', '紫色', 'Purple', 'C', 120, { hex: '#8e24aa' }),
        makeDictItem('co-13', '棕色', 'Brown', 'D', 130, { hex: '#8d5524' }),
        makeDictItem('co-14', '橙色', 'Orange', 'E', 140, { hex: '#fb8c00' }),
        makeDictItem('co-15', '深咖色', 'Dark Coffee', 'F', 150, { hex: '#4e342e' }),
        makeDictItem('co-16', '卡其色', 'Khaki', 'G', 160, { hex: '#c3b091' }),
        makeDictItem('co-17', '藏蓝色', 'Dark Navy', 'H', 170, { hex: '#1a237e' }),
        makeDictItem('co-18', '黑红色', 'Black Red', 'I', 180, { hex: '#1f2329', hex2: '#d32f2f' }),
        makeDictItem('co-19', '橄榄绿', 'Olive Green', 'J', 190, { hex: '#556b2f' }),
        makeDictItem('co-20', '深蓝色', 'Deep Blue', 'L', 200, { hex: '#0d47a1' }),
        makeDictItem('co-21', '宝蓝色', 'Royal Blue', 'M', 210, { hex: '#2962ff' }),
        makeDictItem('co-22', '海军蓝', 'Navy Blue', 'N', 220, { hex: '#1b365d' }),
        makeDictItem('co-23', '灰黑色', 'Gray Black', '', 230, { hex: '#7b828c', hex2: '#1f2329' })
      ],
      size: [
        makeDictItem('sz-1', '6 7/8', '', '1', 10, { group: '帽围码' }),
        makeDictItem('sz-2', '7', '', '2', 20, { group: '帽围码' }),
        makeDictItem('sz-3', '7 1/2', '', '3', 30, { group: '帽围码' }),
        makeDictItem('sz-4', '7 1/4', '', '4', 40, { group: '帽围码' }),
        makeDictItem('sz-5', '7 1/8', '', '5', 50, { group: '帽围码' }),
        makeDictItem('sz-6', '7 3/4', '', '6', 60, { group: '帽围码' }),
        makeDictItem('sz-7', '7 3/8', '', '7', 70, { group: '帽围码' }),
        makeDictItem('sz-8', '7 5/8', '', '8', 80, { group: '帽围码' }),
        makeDictItem('sz-9', '7 7/8', '', '9', 90, { group: '帽围码' }),
        makeDictItem('sz-10', '8', '', 'A', 100, { group: '帽围码' }),
        makeDictItem('sz-11', 'S', '', 'E', 110, { group: '成人服装码' }),
        makeDictItem('sz-12', 'M', '', 'B', 120, { group: '成人服装码' }),
        makeDictItem('sz-13', 'L', '', 'C', 130, { group: '成人服装码' }),
        makeDictItem('sz-14', 'XL', '', 'D', 140, { group: '成人服装码' }),
        makeDictItem('sz-15', 'XXL / 2XL', '', 'F', 150, { group: '成人服装码' }),
        makeDictItem('sz-16', '3XL', '', 'G', 160, { group: '成人服装码' }),
        makeDictItem('sz-17', '4XL', '', 'H', 170, { group: '成人服装码' }),
        makeDictItem('sz-18', '5XL', '', 'I', 180, { group: '成人服装码' }),
        makeDictItem('sz-19', '6码 (5-6岁)', '', 'J', 190, { group: '童装码' }),
        makeDictItem('sz-20', '8码 (7-8岁)', '', 'K', 200, { group: '童装码' }),
        makeDictItem('sz-21', '10码 (9-10岁)', '', 'L', 210, { group: '童装码' }),
        makeDictItem('sz-22', '12码 (11-12岁)', '', 'M', 220, { group: '童装码' })
      ],
      country: [
        makeDictItem('ct-1', '全球通用', 'Global', 'GL', 10, { remark: '适配全球销售的通用产品' }),
        makeDictItem('ct-2', '美国', 'United States', 'US', 20, { remark: '美规电压/认证专属产品' }),
        makeDictItem('ct-3', '欧盟', 'European Union', 'EU', 30, { remark: '欧规插头/CE 认证专属产品' }),
        makeDictItem('ct-4', '英国', 'United Kingdom', 'UK', 40, { remark: '英规插头/UKCA 认证专属产品' }),
        makeDictItem('ct-5', '澳大利亚', 'Australia', 'AU', 50, { remark: '澳规插头专属产品' }),
        makeDictItem('ct-6', '加拿大', 'Canada', 'CA', 60, { remark: '加拿大市场专属产品' }),
        makeDictItem('ct-7', '日本', 'Japan', 'JP', 70, { remark: '日规电压/PSE 认证专属产品' }),
        makeDictItem('ct-8', '中国', 'China', 'CN', 80, { remark: '国内及国标产品' })
      ],
      unit: [
        makeDictItem('un-1', '台', 'Set', 'SET', 10, { remark: '焊机、切割机等整机设备' }),
        makeDictItem('un-2', '件', 'Piece', 'PCS', 20, { remark: '常规单品与零配件' }),
        makeDictItem('un-3', '套', 'Kit', 'KIT', 30, { remark: '组合套装与工具套组' }),
        makeDictItem('un-4', '盒', 'Box', 'BOX', 40, { remark: '盒装耗材、导电嘴等' }),
        makeDictItem('un-5', '卷', 'Roll', 'ROLL', 50, { remark: '卷装焊丝、线缆等' }),
        makeDictItem('un-6', '双', 'Pair', 'PAIR', 60, { remark: '焊接手套、防护鞋等' }),
        makeDictItem('un-7', '米', 'Meter', 'M', 70, { remark: '按长度计量的气管/线材' }),
        makeDictItem('un-8', '千克', 'Kilogram', 'KG', 80, { remark: '按重量计量的焊条/焊丝' })
      ].concat((function () {
        try {
          var savedU = JSON.parse(localStorage.getItem('mp-shared-quick-units-v1') || '[]');
          if (!Array.isArray(savedU)) return [];
          return savedU.filter(function (name) { return name && !['台','件','套','盒','卷','双','米','千克'].includes(name); }).map(function (u, idx) {
            return makeDictItem('un-qa-' + (idx + 1), u, u, 'U' + (idx + 1), 90 + idx * 10, { remark: '从「产品列表」建品快捷新增' });
          });
        } catch (e) { return []; }
      }())),
      'spec-style': [
        makeDictItem('ss-1', '常规款', '', '', 10),
        makeDictItem('ss-2', '升级款', '', '', 20),
        makeDictItem('ss-3', '便携款', '', '', 30),
        makeDictItem('ss-4', '工业重载款', '', '', 40)
      ],
      'spec-helmet-style': [
        makeDictItem('shs-1', '大视野自动变光', '', '', 10),
        makeDictItem('shs-2', '翻盖式焊帽', '', '', 20),
        makeDictItem('shs-3', '头戴式轻量化', '', '', 30),
        makeDictItem('shs-4', '棉质阻燃焊帽', '', '', 40)
      ],
      'spec-series': [
        makeDictItem('ssr-1', 'AC 系列', '', '', 10),
        makeDictItem('ssr-2', 'PRO 系列', '', '', 20),
        makeDictItem('ssr-3', 'iControl 智能系列', '', '', 30),
        makeDictItem('ssr-4', '全渠道定制系列', '', '', 40)
      ],
      'spec-cut': [
        makeDictItem('sct-1', 'CUT-45', '', '', 10),
        makeDictItem('sct-2', 'CUT-50', '', '', 20),
        makeDictItem('sct-3', 'CUT-55 Pro', '', '', 30),
        makeDictItem('sct-4', '非高频引弧', '', '', 40)
      ],
      'spec-arc': [
        makeDictItem('sar-1', 'ARC-130', '', '', 10),
        makeDictItem('sar-2', 'ARC-160', '', '', 20),
        makeDictItem('sar-3', 'ARC-200', '', '', 30),
        makeDictItem('sar-4', 'ARC-205 Pro', '', '', 40)
      ],
      'spec-tig': [
        makeDictItem('stg-1', 'TIG-200P ACDC', '', '', 10),
        makeDictItem('stg-2', 'TIG-200 DC', '', '', 20),
        makeDictItem('stg-3', '脉冲氩弧焊', '', '', 30),
        makeDictItem('stg-4', '高频起弧', '', '', 40)
      ],
      'spec-thickness': [
        makeDictItem('sth-1', '0.8mm', '', '', 10),
        makeDictItem('sth-2', '1.0mm', '', '', 20),
        makeDictItem('sth-3', '1.2mm', '', '', 30),
        makeDictItem('sth-4', '1.6mm', '', '', 40),
        makeDictItem('sth-5', '2.0mm', '', '', 50)
      ],
      'spec-accessory': [
        makeDictItem('sac-1', 'MIG 焊枪', '', '', 10),
        makeDictItem('sac-2', 'TIG 焊枪', '', '', 20),
        makeDictItem('sac-3', '导电嘴', '', '', 30),
        makeDictItem('sac-4', '地线夹', '', '', 40),
        makeDictItem('sac-5', '脚踏开关', '', '', 50)
      ],
      'spec-shoe-size': [
        makeDictItem('ssz-1', '38码', '', '', 10),
        makeDictItem('ssz-2', '40码', '', '', 20),
        makeDictItem('ssz-3', '42码', '', '', 30),
        makeDictItem('ssz-4', '44码', '', '', 40)
      ],
      'spec-design': [
        makeDictItem('sdg-1', '经典暗黑', '', '', 10),
        makeDictItem('sdg-2', '骷髅火焰', '', '', 20),
        makeDictItem('sdg-3', '美式星条', '', '', 30),
        makeDictItem('sdg-4', '碳纤维纹理', '', '', 40)
      ],
      'spec-hat-size': [
        makeDictItem('shz-1', '7', '', '', 10),
        makeDictItem('shz-2', '7 1/4', '', '', 20),
        makeDictItem('shz-3', '7 1/2', '', '', 30),
        makeDictItem('shz-4', '7 3/4', '', '', 40),
        makeDictItem('shz-5', '均码可调', '', '', 50)
      ],
      'spec-mig': [
        makeDictItem('smg-1', 'MIG-130', '', '', 10),
        makeDictItem('smg-2', 'MIG-200', '', '', 20),
        makeDictItem('smg-3', 'MIG-205 Pro', '', '', 30),
        makeDictItem('smg-4', '气保/无气两用', '', '', 40)
      ],
      'spec-helmet-look': [
        makeDictItem('shl-1', '磨砂哑光', '', '', 10),
        makeDictItem('shl-2', '亮面烤漆', '', '', 20),
        makeDictItem('shl-3', '水转印图案', '', '', 30)
      ],
      'spec-region': [
        makeDictItem('srg-1', '北美区', '', '', 10),
        makeDictItem('srg-2', '欧洲区', '', '', 20),
        makeDictItem('srg-3', '澳新地区', '', '', 30),
        makeDictItem('srg-4', '全球通用区', '', '', 40)
      ],
      'spec-dimension': [
        makeDictItem('sdm-1', '3m', '', '', 10),
        makeDictItem('sdm-2', '5m', '', '', 20),
        makeDictItem('sdm-3', '10m', '', '', 30),
        makeDictItem('sdm-4', '14寸', '', '', 40),
        makeDictItem('sdm-5', '16寸', '', '', 50)
      ],
      'spec-plug-qty': [
        makeDictItem('spq-1', '美规单插头 (1个)', '', '', 10),
        makeDictItem('spq-2', '欧规单插头 (1个)', '', '', 20),
        makeDictItem('spq-3', '双电压转接头 (2个)', '', '', 30),
        makeDictItem('spq-4', '英规三脚插头 (1个)', '', '', 40)
      ],
      'spec-pattern': [
        makeDictItem('spt-1', '直柄样式', '', '', 10),
        makeDictItem('spt-2', '弯柄样式', '', '', 20),
        makeDictItem('spt-3', '加长款样式', '', '', 30)
      ]
    },
    specAttrs: [
      { id: 'spec-style', name: '款式', categories: ['ALL'], sort: 10 },
      { id: 'spec-helmet-style', name: '焊帽款式', categories: ['电弧焊'], sort: 20 },
      { id: 'spec-series', name: '系列', categories: ['电弧焊', '激光焊'], sort: 30 },
      { id: 'spec-cut', name: 'CUT', categories: ['电弧焊'], sort: 40 },
      { id: 'spec-arc', name: 'ARC', categories: ['电弧焊'], sort: 50 },
      { id: 'spec-tig', name: 'TIG', categories: ['电弧焊'], sort: 60 },
      { id: 'spec-thickness', name: '厚度', categories: ['电弧焊', '通用物料'], sort: 70 },
      { id: 'spec-accessory', name: '配件', categories: ['电弧焊', '激光焊'], sort: 80 },
      { id: 'spec-shoe-size', name: '码数', categories: ['电弧焊', '通用工具'], sort: 90 },
      { id: 'spec-design', name: '设计', categories: ['电弧焊'], sort: 100 },
      { id: 'spec-hat-size', name: '帽子尺码', categories: ['电弧焊'], sort: 110 },
      { id: 'spec-mig', name: 'MIG', categories: ['电弧焊'], sort: 120 },
      { id: 'spec-helmet-look', name: '焊帽外观', categories: ['电弧焊'], sort: 130 },
      { id: 'spec-region', name: '区域', categories: ['ALL'], sort: 140 },
      { id: 'spec-dimension', name: '尺寸', categories: ['电弧焊', '通用工具', '通用物料'], sort: 150 },
      { id: 'spec-plug-qty', name: '插头规（数量）', categories: ['电弧焊', '激光焊', '通用工具'], sort: 160 },
      { id: 'spec-pattern', name: '样式', categories: ['电弧焊', '通用工具'], sort: 170 }
    ],
  };
  (function hydrateQuickCategoriesFromProductList() {
    try {
      var saved = JSON.parse(localStorage.getItem('mp-shared-quick-categories-v1') || '[]');
      if (!Array.isArray(saved)) return;
      saved.forEach(function (c) {
        if (!c || !c.name) return;
        var parentId = null;
        if (c.level === 2) {
          var p1 = initialCatalog.categories.find(function (n) { return !n.parentId && n.name === c.parentL1; });
          if (!p1) return;
          parentId = p1.id;
        } else if (c.level === 3) {
          var p1b = initialCatalog.categories.find(function (n) { return !n.parentId && n.name === c.parentL1; });
          var p2b = p1b && initialCatalog.categories.find(function (n) { return n.parentId === p1b.id && n.name === c.parentL2; });
          if (!p2b) return;
          parentId = p2b.id;
        }
        if (initialCatalog.categories.some(function (n) { return n.parentId === parentId && n.name === c.name; })) return;
        var newId = 'c-qa-' + (initialCatalog.categories.length + 1);
        initialCatalog.categories.push({
          id: newId,
          parentId: parentId,
          name: c.name,
          sort: (initialCatalog.categories.length + 1) * 10,
          updatedBy: c.operator || 'Admin',
          updatedAt: c.createdAt || ''
        });
      });
    } catch (e) { }
  }());


  var catalogKey = 'mp-product-attributes-v1';
  var productKey = 'mp-saved-products-v1';
  function variantKey(id) {
    if (id === 'unit') return 'unitAttr';
    if (id === 'spec-plug-qty') return 'plugSpec';
    if (/^spec-\d+$/.test(id)) return id;
    return id.replace(/^spec-/, '').replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
  }
  // 与电子表格列号相同，Z → AA，ZZ → AAA。按实际父节点独立分配。
  function categoryLetters(number) {
    var code = '';
    while (number > 0) {
      number -= 1;
      code = String.fromCharCode(65 + number % 26) + code;
      number = Math.floor(number / 26);
    }
    return code;
  }
  // 每个上级独立保留历史最大序号，删除或迁出时不回退。
  function recordCategorySequences(catalog) {
    var sequences = catalog.categorySequences || {};
    catalog.categories.forEach(function (node) {
      var key = node.parentId || 'root';
      var number = 0;
      for (var letter of node.code) number = number * 26 + letter.charCodeAt(0) - 64;
      sequences[key] = Math.max(sequences[key] || 0, number);
    });
    catalog.categorySequences = sequences;
  }
  function nextCategoryCode(catalog, parentId, offset) {
    return categoryLetters((catalog.categorySequences[parentId || 'root'] || 0) + 1 + (offset || 0));
  }
  // 只在初始化或读取旧版字典时按页面显示顺序分配。后续改名、删除都不重排。
  function initializeCategoryCodes(catalog) {
    if (catalog.sequentialCategoryCodes) return;
    var counts = new Map();
    catalog.categories.slice().sort(function (a, b) {
      return a.sort - b.sort || a.name.localeCompare(b.name, 'zh-CN');
    }).forEach(function (node) {
      var number = (counts.get(node.parentId) || 0) + 1;
      counts.set(node.parentId, number);
      if (node.code) node.previousCode = node.code;
      node.code = categoryLetters(number);
    });
    catalog.sequentialCategoryCodes = true;
  }
  initializeCategoryCodes(initialCatalog);

  function categoryCodeError(categories, parentId, code, editingId) {
    if (!/^[A-Z]+$/.test(code)) return '类目码须为大写英文字母';
    var parent = categories.find(function (c) { return c.id === parentId; });
    if (parentId && !parent) return '上级类目已变化，请重新选择';
    var dup = categories.find(function (c) { return c.parentId === parentId && c.id !== editingId && c.code === code; });
    return dup ? '同级类目码「' + code + '」已被「' + dup.name + '」使用' : '';
  }
  function categoryPath(categories, first, second, third) {
    var path = [];
    var parent = null;
    var names = [first, second, third];
    for (var i = 0; i < names.length && names[i]; i++) {
      var node = categories.find(function (c) { return c.parentId === parent && c.name === names[i]; });
      if (!node) break;
      path.push(node);
      parent = node.id;
    }
    return path;
  }
  function validBrand(code) { return /^[A-Z]{1,3}$/.test(code); }
  function validCountry(code) { return /^[A-Z]{2}$/.test(code); }

  function readCatalog() {
    var saved = localStorage.getItem(catalogKey);
    var result = JSON.parse(saved || JSON.stringify(initialCatalog));
    initializeCategoryCodes(result);
    recordCategorySequences(result);
    return result;
  }
  function saveCatalog(catalog) {
    recordCategorySequences(catalog);
    catalog.revision = (catalog.revision || 0) + 1;
    localStorage.setItem(catalogKey, JSON.stringify(catalog));
  }
  function brandName(item) {
    return item.id === 'br-4' && item.name === '摩瑞斯 (MROACE)' ? '摩瑞斯' : item.name;
  }
  function variants(row) {
    if (Array.isArray(row.variantRows)) return row.variantRows;
    return ['color','size'].filter(function (key) { return row[key]; }).map(function (key) {
      return { attrKey: key, values: row[key].split(/[,，、]+/).map(function (v) { return v.trim(); }) };
    });
  }
  // 每次保存重新绑定当前值。按维度和 ID 判断引用，改名、改编码或不同维度同名都不会串用。
  function references(row, catalog) {
    var refs = [];
    function bind(tab, value, path, parent) {
      if (!value) return;
      var list = tab === 'category' ? catalog.categories : catalog.data[tab];
      var hit = list && list.find(function (item) {
        if (tab === 'category' && item.parentId !== parent) return false;
        return (tab === 'country' ? item.code : tab === 'brand' ? brandName(item) : item.name) === value;
      });
      if (hit) refs.push({ tab: tab, id: hit.id, path: path });
      return hit && hit.id;
    }
    ['brand','country','unit'].forEach(function (key) { bind(key, row[key], [key]); });
    var parent = null;
    for (var i = 1; i <= 3; i++) {
      var field = 'category' + i;
      parent = bind('category', row[field], [field], parent);
      if (!parent) break;
    }
    variants(row).forEach(function (v, index) {
      var tab = Object.keys(catalog.data).find(function (key) { return variantKey(key) === v.attrKey; });
      if (!tab) return;
      v.values.forEach(function (value, j) { bind(tab, value, ['variantRows', index, 'values', j]); });
    });
    return refs;
  }
  function refreshLabels(row, catalog) {
    if (!row.attributeRefs) return;
    row.attributeRefs.forEach(function (ref) {
      var list = ref.tab === 'category' ? catalog.categories : catalog.data[ref.tab];
      var item = list && list.find(function (v) { return v.id === ref.id; });
      if (!item) return;
      var target = row;
      var path = ref.path;
      for (var i = 0; i < path.length - 1; i++) target = target[path[i]];
      target[path[i]] = ref.tab === 'country' ? item.code : ref.tab === 'brand' ? brandName(item) : item.name;
    });
    (row.variantRows || []).forEach(function (v) {
      if (v.attrKey === 'color' || v.attrKey === 'size') row[v.attrKey] = v.values.join(' / ');
    });
  }
  seedProducts.forEach(function (p) {
    p.variantRows = variants(p);
    p.attributeRefs = references(p, initialCatalog);
  });
  // 兼容旧版整表快照。新写入按 SKU 分开，避免不同窗口同时建品覆盖彼此。
  var rowKey = productKey + ':sku:';
  function readProducts() {
    var base = JSON.parse(localStorage.getItem(productKey) || JSON.stringify(seedProducts));
    var byCode = new Map(base.map(function (row) { return [row.sku, row]; }));
    var added = [];
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (!key || !key.startsWith(rowKey)) continue;
      var sku = key.slice(rowKey.length);
      var row = JSON.parse(localStorage.getItem(key));
      if (!row) byCode.delete(sku);
      else if (byCode.has(sku)) byCode.set(sku, row);
      else added.push(row);
    }
    return added.sort(function (a, b) { return b.id - a.id; }).concat(Array.from(byCode.values()));
  }
  function inUse(tab, id) {
    return readProducts().some(function (row) {
      return row.attributeRefs.some(function (r) { return r.tab === tab && (!id || r.id === id); });
    });
  }

  // 跨页共享已保存的样例与草稿。仅合并本页变更，避免搜索、筛选或其他窗口的旧快照覆盖新引用。
  function trackProducts(products, getCatalog) {
    var snapshot = new Map();
    function serialize(row) {
      return JSON.stringify(row, function (key, v) {
        return typeof v === 'string' && /^(blob:|data:image\/)/.test(v) ? '' : v;
      });
    }
    products.forEach(function (row) { snapshot.set(row.sku, serialize(row)); });
    return function () {
      var removed = new Set(snapshot.keys());
      var changed = [];
      products.forEach(function (row) {
        removed.delete(row.sku);
        if (snapshot.get(row.sku) !== serialize(row)) changed.push(row);
      });
      if (!removed.size && !changed.length) return;
      var catalog = getCatalog();
      changed.forEach(function (row) {
        var key = rowKey + row.sku;
        if (localStorage.getItem(key) === 'null') return;
        row.attributeRefs = references(row, catalog);
        var value = serialize(row);
        localStorage.setItem(key, value);
        snapshot.set(row.sku, value);
      });
      removed.forEach(function (sku) {
        localStorage.setItem(rowKey + sku, 'null');
        snapshot.delete(sku);
      });
    };
  }
  window.ProductData = {
    nextCategoryCode: nextCategoryCode, categoryCodeError: categoryCodeError, categoryPath: categoryPath,
    validBrand: validBrand, validCountry: validCountry,
    catalogKey: catalogKey, readCatalog: readCatalog, saveCatalog: saveCatalog,
    readProducts: readProducts, trackProducts: trackProducts, inUse: inUse,
    variantKey: variantKey, brandName: brandName, refreshLabels: refreshLabels,
    initialSkus: seedProducts.map(function (row) { return row.sku; }), makeDictItem: makeDictItem
  };
}());
