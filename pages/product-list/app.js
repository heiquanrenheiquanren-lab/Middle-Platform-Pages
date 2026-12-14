(function () {
  'use strict';
  var products = [
    { id: 101, sku: 'ARDH001-US001', relatedSpu: 'ARDH001', codeSource: '新规则', lingxingSku: 'LX-ARDH001-US1', barcode: '6975421301019', name: 'ARCCAPTAIN MIG-250P 多功能逆变焊机（美规）', model: 'MIG-250P', brand: 'ARCCAPTAIN', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', productType: '单品', salesStatus: '常规', unit: '台', owner: 'Admin', creator: '陈思琪', updater: '陈思琪', logistics: '带磁', supplier: '深圳焊虎机电有限公司', proxySupplier: '深圳市华焊制造有限公司', supplierCount: 2, pushedEchang: true, pushedLingxing: true, price: '¥ 1,560.00', createdAt: '2026-12-10 09:35', updatedAt: '2026-12-11 10:12', icon: '⚡', salesPlatforms: ['Amazon US', 'Amazon CA', '独立站'], firstProjectDate: '2025-06-15', launchDate: '2025-11-20', ratedPower: '5.5 kW', voltage: '110V / 220V', current: '20-250A', frequency: '50/60Hz', usageEnv: '室内 / 户外工业', tempRange: '-10℃ ~ 40℃', ipRating: 'IP21S', firmwareVersion: 'MCU v2.1.4 / APP v1.3', corePerfParams: 'IGBT 逆变技术，暂载率 60% @ 250A，适配 0.8/1.0mm 药芯及实心焊丝', featureConfig: '支持 Synergic 一元化调节、双脉冲 MIG、无气自保护、防粘条、热引弧', manualFiles: [{ name: 'MIG-250P_US_Manual_EN.pdf', sizeText: '2.4 MB', uploadedAt: '2026-08-10', url: '' }, { name: 'MIG-250P_US_QuickStart_ES.pdf', sizeText: '1.1 MB', uploadedAt: '2026-08-10', url: '' }], activeSpecFile: { name: 'MIG-250P_US_SPEC_V2.3.pdf', sizeText: '1.8 MB', uploadedAt: '2026-08-10', url: '' }, techChanges: [{ date: '2026-08-10', version: 'V2.3', content: '升级 IGBT 驱动板散热片，优化 110V 低压起弧稳定性' }, { date: '2025-11-05', version: 'V2.0', content: '量产定型规格书发布' }], certifications: [{ type: 'UL', certNo: 'UL-E528901', holder: 'ARCCAPTAIN Inc.', applyDate: '2025-07-10', validUntil: '2028-07-09', renewDate: '2028-04-01', status: '有效' }, { type: 'FCC', certNo: 'FCC-2A9K8-MIG250', holder: 'ARCCAPTAIN Inc.', applyDate: '2025-08-01', validUntil: '2027-08-01', renewDate: '2027-05-01', status: '有效' }] },
    { id: 102, sku: 'ARDH001-EU002', relatedSpu: 'ARDH001', codeSource: '新规则', lingxingSku: 'LX-ARDH001-EU2', barcode: '6975421301026', name: 'ARCCAPTAIN MIG-250P 多功能逆变焊机（欧规）', model: 'MIG-250P', brand: 'ARCCAPTAIN', country: 'EU', color: '黑红色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', productType: '单品', salesStatus: '新品', unit: '台', owner: 'Admin', creator: '陈思琪', updater: '林晓明', logistics: '带磁', supplier: '深圳焊虎机电有限公司', proxySupplier: '深圳市华焊制造有限公司', supplierCount: 2, pushedEchang: true, pushedLingxing: false, price: '¥ 1,590.00', createdAt: '2026-12-10 09:42', updatedAt: '2026-12-11 11:20', icon: '⚡', salesPlatforms: ['Amazon EU', 'Amazon UK', '独立站'], firstProjectDate: '2025-06-15', launchDate: '2026-01-12', ratedPower: '5.5 kW', voltage: '230V', current: '20-250A', frequency: '50Hz', usageEnv: '室内 / 户外工业', tempRange: '-10℃ ~ 40℃', ipRating: 'IP21S', firmwareVersion: 'MCU v2.1.4 / APP v1.3', corePerfParams: 'IGBT 逆变技术，欧标 230V 单相输入，暂载率 60% @ 250A', featureConfig: '支持 Synergic 一元化调节、双脉冲 MIG、VRD 防触电保护', manualFiles: [{ name: 'MIG-250P_EU_Manual_MultiLang.pdf', sizeText: '3.6 MB', uploadedAt: '2026-01-12', url: '' }], activeSpecFile: { name: 'MIG-250P_EU_SPEC_V2.1.pdf', sizeText: '1.6 MB', uploadedAt: '2026-01-12', url: '' }, techChanges: [{ date: '2026-01-05', version: 'V2.1', content: '适配欧盟 VRD 安全标准并更新多语说明书' }], certifications: [{ type: 'CE', certNo: 'CE-2025-88412', holder: 'ARCCAPTAIN EU GmbH', applyDate: '2025-09-01', validUntil: '2027-08-31', renewDate: '2027-06-01', status: '有效' }, { type: 'RoHS', certNo: 'ROHS-SZ-250911', holder: 'ARCCAPTAIN EU GmbH', applyDate: '2025-09-05', validUntil: '2026-12-31', renewDate: '2026-11-15', status: '待更新' }] },
    { id: 103, sku: 'ARDH001-GL003', relatedSpu: 'ARDH001', codeSource: '新规则', lingxingSku: 'LX-ARDH001-GL3', barcode: '6975421301033', name: 'ARCCAPTAIN MIG-250P 多功能逆变焊机（B端定制）', model: 'MIG-250P', brand: 'ARCCAPTAIN', country: 'GL', color: '黑色', size: '', specialTag: 'B端产品', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', productType: '单品', salesStatus: '常规', unit: '台', owner: '张三', creator: '陈思琪', updater: '张三', logistics: '带磁', supplier: '深圳焊虎机电有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: false, price: '¥ 1,480.00', createdAt: '2026-12-10 10:15', updatedAt: '2026-12-10 16:40', icon: '⚡' },
    { id: 104, sku: 'MRDH001-US001', relatedSpu: 'MRDH001', codeSource: '新规则', lingxingSku: 'LX-MRDH001-US1', barcode: '6975421301040', name: '摩瑞斯 Maros MIG-200S 工业焊机（美规）', model: 'MIG-200S', brand: '摩瑞斯', country: 'US', color: '灰黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', productType: '单品', salesStatus: '新品', unit: '台', owner: '李四', creator: '王正', updater: '王正', logistics: '带磁', supplier: '深圳市摩仕达焊接设备有限公司', supplierCount: 1, pushedEchang: true, pushedLingxing: true, price: '¥ 1,320.00', createdAt: '2026-12-10 14:20', updatedAt: '2026-12-11 09:05', icon: '⚡' },
    { id: 105, sku: 'MRDH001-EU002', relatedSpu: 'MRDH001', codeSource: '新规则', lingxingSku: 'LX-MRDH001-EU2', barcode: '6975421301057', name: '摩瑞斯 Maros MIG-200S 工业焊机（欧规）', model: 'MIG-200S', brand: '摩瑞斯', country: 'EU', color: '灰黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', productType: '单品', salesStatus: '新品', unit: '台', owner: '李四', creator: '王正', updater: '王正', logistics: '带磁', supplier: '深圳市摩仕达焊接设备有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: false, price: '¥ 1,350.00', createdAt: '2026-12-10 14:28', updatedAt: '2026-12-10 14:28', icon: '⚡' },
    { id: 106, sku: 'BARUSDH001', relatedSpu: '—', codeSource: '新规则', lingxingSku: 'LX-BARUSDH001', barcode: '6975421301064', name: 'ARCCAPTAIN MIG-250P 焊机 + 自动变光面罩美规套装', model: 'MIG-250P-KIT', brand: 'ARCCAPTAIN', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', productType: '组合品', comboItems: [{ sku: 'ARDH001-US001', quantity: 1 }, { sku: 'WELD-HELMET-01', quantity: 1 }], salesStatus: '新品', unit: '套', owner: 'Admin', creator: '陈思琪', updater: '陈思琪', logistics: '带磁', supplier: '深圳焊虎机电有限公司', supplierCount: 1, pushedEchang: true, pushedLingxing: true, price: '¥ 1,720.00', createdAt: '2026-12-11 08:50', updatedAt: '2026-12-11 08:50', icon: '⌇' },
    { id: 1, sku: 'MIG-200A', lingxingSku: 'LX-MIG-200A-001', barcode: '6975421300012', name: 'MIG-200A 逆变式气体保护焊机', model: 'MIG-200A', brand: 'ARCCAPTAIN', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', productType: '单品', salesStatus: '常规', unit: '台', owner: 'Admin', creator: 'Admin', updater: 'Admin', logistics: '带磁', supplier: '深圳焊虎机电有限公司', proxySupplier: '深圳市华焊制造有限公司', supplierCount: 2, pushedEchang: true, pushedLingxing: true, price: '¥ 1,280.00', createdAt: '2026-09-18 10:32', updatedAt: '2026-09-20 10:30', icon: '⚡' },
    { id: 2, sku: 'TIG-ROD-316L', lingxingSku: 'LX-TIG-316L-002', barcode: '6975421300067', name: 'TIG 316L 不锈钢氩弧焊丝 1.6mm', model: 'TIG 316L', brand: 'JASIC', country: 'GL', color: '银色', size: '', specialTag: 'B端产品', fitType: '耗材&辅料', category1: '电弧焊', category2: '焊材', category3: 'TIG焊丝', productType: '单品', salesStatus: '常规', unit: '卷', owner: '张三', creator: 'Admin', updater: '张三', logistics: '普货', supplier: '东莞市华诚五金有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: true, price: '¥ 86.50', createdAt: '2026-09-17 14:20', updatedAt: '2026-09-19 15:08', icon: '〰' },
    { id: 3, sku: 'PLASMA-45', lingxingSku: 'LX-CUT-45-003', barcode: '6975421300135', name: 'CUT-45 等离子切割机 45A', model: 'CUT-45', brand: 'ARCCAPTAIN', country: 'EU', color: '黑红色', size: '', specialTag: '', fitType: '配件', category1: '电弧焊', category2: 'CUT', category3: '常规系列', productType: '单品', salesStatus: '新品', unit: '台', owner: '李四', creator: 'Admin', updater: '李四', logistics: '含电', supplier: '宁波锐虎机械有限公司', supplierCount: 3, pushedEchang: false, pushedLingxing: false, price: '¥ 938.00', createdAt: '2026-09-16 09:15', updatedAt: '2026-09-18 09:42', icon: '✦' },
    { id: 4, sku: 'WELD-HELMET-01', lingxingSku: 'LX-HELMET-004', barcode: '6975421300227', name: '自动变光焊接面罩 Pro', model: 'WELD-HELMET-01', brand: 'ARCCAPTAIN', country: 'GL', color: '黑色', size: '7 1/2', specialTag: '', fitType: '配件', category1: '电弧焊', category2: '焊帽', category3: '自动变光', productType: '单品', salesStatus: '常规', unit: '件', owner: 'Admin', creator: 'Admin', updater: 'Admin', logistics: '普货', supplier: '深圳焊虎机电有限公司', supplierCount: 1, pushedEchang: true, pushedLingxing: false, price: '¥ 198.00', createdAt: '2026-09-12 16:40', updatedAt: '2026-09-15 16:40', icon: '◒' },
    { id: 5, sku: 'CABLE-35MM', lingxingSku: 'LX-CABLE-005', barcode: '6975421300289', name: '35mm² 铜芯焊把线 + 氩气减压器套装', model: 'CABLE-35MM', brand: '摩瑞斯', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '耗材&辅料', category1: '电弧焊', category2: '焊配', category3: '焊把线', productType: '组合品', comboItems: [{ sku: 'TIG-ROD-316L', quantity: 1 }, { sku: 'GAS-REGULATOR', quantity: 2 }], salesStatus: '清仓', unit: '套', owner: '张三', creator: 'Admin', updater: '张三', logistics: '普货', supplier: '东莞市华诚五金有限公司', supplierCount: 2, pushedEchang: false, pushedLingxing: false, price: '¥ 152.00', createdAt: '2026-09-10 11:08', updatedAt: '2026-09-13 11:08', icon: '⌇' },
    { id: 6, sku: 'GAS-REGULATOR', lingxingSku: 'LX-AR-25-006', barcode: '6975421300357', name: '氩气减压器带流量计', model: 'AR-25', brand: '摩瑞斯', country: 'GL', color: '铜色', size: '', specialTag: '返修件', fitType: '配件', category1: '电弧焊', category2: '焊配', category3: '气体配件', productType: '单品', salesStatus: '常规', unit: '件', owner: '李四', creator: 'Admin', logistics: '带磁', supplier: '宁波锐虎机电有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: true, price: '¥ 68.00', createdAt: '2026-09-08 15:25', icon: '◉' }
  ];
  products.forEach(function (product, index) {
    if (product.productType === '组合') product.productType = '组合品';
    if (product.salesStatus === '常规销售') product.salesStatus = '常规';
    if (product.salesStatus === '海外仓新品') product.salesStatus = '新品';
    if (product.salesStatus === '清货') product.salesStatus = '清仓';
    if (product.fitType === '耗材' || product.fitType === '辅料') product.fitType = '耗材&辅料';
    if (!product.fitType) product.fitType = ['普货', '耗材&辅料', '配件', '配件', '耗材&辅料', '配件'][index % 6] || '普货';
    if (!product.codeSource) product.codeSource = '存量';
    if (!product.relatedSpu) product.relatedSpu = product.productType === '组合品' ? '—' : ('SPU-' + String(product.sku).replace(/[^A-Z0-9]/gi, '').slice(0, 10));
    if (!product.updater) product.updater = product.creator || 'Admin';
    if (!product.updatedAt) product.updatedAt = product.createdAt;
  });
  var defaultBrands = ['ARCCAPTAIN', 'JASIC', '摩瑞斯', 'B端'];
  var supplierCatalog = [
    { code: 'SUP-001', name: '深圳焊虎机电有限公司', buyer: 'Admin' },
    { code: 'SUP-002', name: '东莞市华诚五金有限公司', buyer: '张三' },
    { code: 'SUP-003', name: '宁波锐虎机械有限公司', buyer: '李四' },
    { code: 'SUP-004', name: '深圳市光为焊接技术有限公司', buyer: 'Admin' },
    { code: 'SUP-005', name: '深圳市摩仕达焊接设备有限公司', buyer: '张三' }
  ];
  function findSupplierMeta(name) { var target = String(name || '').trim(); if (!target || target === '—') return null; return supplierCatalog.find(function (item) { return item.name === target; }) || { code: 'SUP-099', name: target, buyer: 'Admin' }; }
  var defaultProxySuppliers = ['深圳市华焊制造有限公司', '佛山精工焊机制造厂', '苏州锐力机电厂'];
  var proxySupplierStorageKey = 'product-proxy-supplier-options-v1';
  function customProxySuppliers() { try { var saved = JSON.parse(localStorage.getItem(proxySupplierStorageKey) || '[]'); return Array.isArray(saved) ? saved.filter(function (item) { return typeof item === 'string' && item.trim(); }) : []; } catch (error) { return []; } }
  function proxySupplierOptionsList(current) { var options = defaultProxySuppliers.concat(customProxySuppliers()); if (current && options.indexOf(current) === -1) options.push(current); return options.filter(function (item, index, list) { return list.indexOf(item) === index; }); }
  function persistProxySupplier(value) { var name = String(value || '').trim(); if (!name || defaultProxySuppliers.indexOf(name) !== -1) return; var saved = customProxySuppliers(); if (saved.indexOf(name) !== -1) return; saved.push(name); try { localStorage.setItem(proxySupplierStorageKey, JSON.stringify(saved)); } catch (error) { } }
  var clearanceCountries = ['美国', '英国', '澳洲', '泰国', '印度', '波兰', '阿联酋', '黎巴嫩', '丹麦', '葡萄牙', '白俄罗斯', '加拿大', '德国', '新加坡', '越南', '荷兰', '瑞典', '乌克兰', '奥地利', '爱尔兰', '斯洛伐克', '智利', '墨西哥', '法国', '马来西亚', '菲律宾', '土耳其', '巴西', '匈牙利', '瑞士', '卢森堡', '俄罗斯', '韩国', '日本', '意大利', '印度尼西亚', '西班牙', '比利时', '沙特阿拉伯', '巴基斯坦', '捷克', '挪威', '哈萨克斯坦'];
  var clearanceCurrencies = ['CNY', 'USD', 'EUR', 'JPY', 'AUD', 'CAD', 'MXN', 'GBP', 'INR', 'AED', 'SGD', 'PHP', 'IDR', 'MYR', 'THB', 'VND', 'SAR', 'BRL', 'SEK', 'PLN', 'TRY', 'HKD'];
  var queryMultiState = { fitTypes: [], logistics: [] }, queryMultiControls = {};
  products.forEach(function (product, index) { if (product.brand === '焊虎机') product.brand = defaultBrands[index] || defaultBrands[0]; });
  var brandStorageKey = 'product-brand-options-v1';
  function customBrands() { try { var saved = JSON.parse(localStorage.getItem(brandStorageKey) || '[]'); return Array.isArray(saved) ? saved.filter(function (item) { return typeof item === 'string' && item.trim(); }) : []; } catch (error) { return []; } }
  function brandOptions(current) { var options = defaultBrands.concat(customBrands()); if (current && options.indexOf(current) === -1) options.push(current); return options.filter(function (item, index, list) { return list.indexOf(item) === index; }); }
  function persistBrand(value) { var name = String(value || '').trim(); if (!name || defaultBrands.indexOf(name) !== -1) return; var saved = customBrands(); if (saved.indexOf(name) !== -1) return; saved.push(name); try { localStorage.setItem(brandStorageKey, JSON.stringify(saved)); } catch (error) { } }
  function brandOptionsMarkup(current) { return '<option value="">请选择品牌</option>' + brandOptions(current).map(function (item) { return '<option value="' + escapeHtml(item) + '"' + (item === current ? ' selected' : '') + '>' + escapeHtml(item) + '</option>'; }).join(''); }

  /* ===== V2 建品：SPU / SKU 编码生成器（规则可在此集中调整） ===== */
  var SPU_BRAND_CODES = { 'ARCCAPTAIN': 'AR', 'JASIC': 'JS', '摩瑞斯': 'MR', 'Maros': 'MR', 'B端': 'TB' };
  var SKU_COUNTRY_CODES = [
    { code: 'GL', name: '全球通用' }, { code: 'US', name: '美国' }, { code: 'EU', name: '欧盟' },
    { code: 'UK', name: '英国' }, { code: 'AU', name: '澳大利亚' }, { code: 'CA', name: '加拿大' }, { code: 'JP', name: '日本' }
  ];
  var SALES_PLATFORMS = ['Amazon US', 'Amazon CA', 'Amazon EU', 'Amazon UK', '独立站', 'eBay', 'Walmart', '线下 B2B'];
  var CERT_TYPES = ['UL', 'ETL', 'FCC', 'CE', 'UKCA', 'RoHS', 'CSA', 'RCM', '其他'];
  var CERT_STATUSES = ['有效', '待更新', '暂停', '失效'];
  function applyReadOnlyTextView(root) {
    if (!root) return;
    function makeSpan(text, isEmpty) {
      var s = document.createElement('span');
      s.className = isEmpty ? 'v2-ro-empty' : 'v2-ro-val';
      s.textContent = isEmpty ? '—' : text;
      return s;
    }
    root.querySelectorAll('.v2-url-input-wrap').forEach(function (wrap) {
      var inp = wrap.querySelector('input');
      var val = inp ? String(inp.value || '').trim() : '';
      if (val) {
        var a = document.createElement('a');
        a.className = 'v2-ro-link';
        a.href = val;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = val;
        wrap.replaceWith(a);
      } else {
        wrap.replaceWith(makeSpan('', true));
      }
    });
    root.querySelectorAll('.size-triple').forEach(function (wrap) {
      var vals = Array.prototype.map.call(wrap.querySelectorAll('input'), function (i) { return String(i.value || '').trim(); });
      var unit = wrap.querySelector('.size-unit') ? wrap.querySelector('.size-unit').textContent.trim() : '';
      var hasAny = vals.some(Boolean);
      wrap.replaceWith(makeSpan(hasAny ? (vals.map(function (v) { return v || '—'; }).join(' × ') + (unit ? (' ' + unit) : '')) : '', !hasAny));
    });
    root.querySelectorAll('.size-unit-input').forEach(function (wrap) {
      var inp = wrap.querySelector('input');
      var val = inp ? String(inp.value || '').trim() : '';
      var unit = wrap.querySelector('.size-unit') ? wrap.querySelector('.size-unit').textContent.trim() : '';
      wrap.replaceWith(makeSpan(val ? (val + (unit ? (' ' + unit) : '')) : '', !val));
    });
    root.querySelectorAll('.clearance-price').forEach(function (wrap) {
      var inp = wrap.querySelector('input');
      var sel = wrap.querySelector('select');
      var val = inp ? String(inp.value || '').trim() : '';
      var cur = sel ? sel.value : '';
      wrap.replaceWith(makeSpan(val ? (val + (cur ? (' ' + cur) : '')) : '', !val));
    });
    root.querySelectorAll('.clearance-rate').forEach(function (wrap) {
      var inp = wrap.querySelector('input');
      var val = inp ? String(inp.value || '').trim() : '';
      wrap.replaceWith(makeSpan(val ? (val + '%') : '', !val));
    });
    root.querySelectorAll('.v2-modal-cascader').forEach(function (wrap) {
      var txtEl = wrap.querySelector('.v2-mcas-text');
      var isPh = !txtEl || txtEl.classList.contains('is-placeholder');
      var val = txtEl ? txtEl.textContent.trim() : '';
      wrap.replaceWith(makeSpan(val, isPh || !val));
    });
    root.querySelectorAll('.v2-variant-list').forEach(function (list) {
      var rows = Array.prototype.slice.call(list.querySelectorAll('.v2-variant-row'));
      var items = [];
      rows.forEach(function (r) {
        var sel = r.querySelector('select');
        var attrText = (sel && sel.value && sel.selectedOptions && sel.selectedOptions[0]) ? sel.selectedOptions[0].textContent.trim() : '';
        var chips = Array.prototype.map.call(r.querySelectorAll('.v2-var-chip'), function (c) { return c.textContent.replace(/×$/, '').trim(); }).filter(Boolean);
        if (attrText) items.push({ label: attrText, chips: chips });
      });
      list.innerHTML = '';
      if (!items.length) {
        list.appendChild(makeSpan('暂无变体信息', true));
      } else {
        items.forEach(function (it) {
          var rowDiv = document.createElement('div');
          rowDiv.className = 'v2-ro-var-row';
          var lbl = document.createElement('span');
          lbl.className = 'v2-ro-var-label';
          lbl.textContent = it.label;
          var valsDiv = document.createElement('div');
          valsDiv.className = 'v2-ro-var-vals';
          if (it.chips.length) {
            it.chips.forEach(function (ch) {
              var chip = document.createElement('span');
              chip.className = 'v2-var-chip';
              chip.textContent = ch;
              valsDiv.appendChild(chip);
            });
          } else {
            valsDiv.appendChild(makeSpan('', true));
          }
          rowDiv.appendChild(lbl);
          rowDiv.appendChild(valsDiv);
          list.appendChild(rowDiv);
        });
      }
    });
    root.querySelectorAll('.v2-date-field').forEach(function (wrap) {
      var inp = wrap.querySelector('input');
      var val = inp ? String(inp.value || '').trim() : '';
      wrap.replaceWith(makeSpan(val, !val));
    });
    root.querySelectorAll('.combo-stepper').forEach(function (wrap) {
      var inp = wrap.querySelector('input');
      var val = inp ? String(inp.value || '').trim() : '';
      wrap.replaceWith(makeSpan(val, !val));
    });
    root.querySelectorAll('select').forEach(function (sel) {
      var target = sel.closest('.custom-select') || sel;
      var val = String(sel.value || '').trim();
      var optText = (sel.selectedOptions && sel.selectedOptions[0]) ? sel.selectedOptions[0].textContent.trim() : val;
      if (sel.matches('[data-cert-f="status"]') && val) {
        var tag = document.createElement('span');
        var cls = val === '有效' ? 'is-valid' : (val === '待更新' ? 'is-warn' : (val === '失效' ? 'is-danger' : 'is-muted'));
        tag.className = 'v2-ro-cert-tag ' + cls;
        tag.textContent = optText;
        target.replaceWith(tag);
      } else {
        target.replaceWith(makeSpan(optText, !val));
      }
    });
    root.querySelectorAll('textarea').forEach(function (ta) {
      var val = String(ta.value || '').trim();
      if (val) {
        var div = document.createElement('div');
        div.className = 'v2-ro-multiline';
        div.textContent = val;
        ta.replaceWith(div);
      } else {
        ta.replaceWith(makeSpan('', true));
      }
    });
    root.querySelectorAll('input').forEach(function (inp) {
      if (inp.type === 'file' || inp.type === 'hidden' || inp.type === 'checkbox') return;
      var val = String(inp.value || '').trim();
      inp.replaceWith(makeSpan(val, !val));
    });
  }
  function formatFileSize(bytes) {
    if (!bytes || isNaN(bytes)) return '0 KB';
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    return Math.max(1, Math.round(bytes / 1024)) + ' KB';
  }
  function openPdfPreviewModal(file) {
    if (!file) return;
    if (file.url) {
      window.open(file.url, '_blank', 'noopener');
      return;
    }
    var lb = document.createElement('div');
    lb.className = 'v2-img-lightbox';
    lb.innerHTML = '<div class="v2-pdf-preview-box">'
      + '<div class="v2-pdf-preview-head"><div class="v2-pdf-preview-title"><span class="v2-pdf-badge">PDF</span><strong>' + escapeHtml(file.name) + '</strong><span>' + escapeHtml((file.sizeText || '—') + ' · ' + (file.uploadedAt || '—')) + '</span></div><button type="button" class="v2-create-close" data-pdf-lb-close aria-label="关闭">×</button></div>'
      + '<div class="v2-pdf-preview-body"><div class="v2-pdf-mock-sheet"><div class="v2-pdf-mock-badge">PDF 文档预览</div><h4>' + escapeHtml(file.name) + '</h4><p>文件大小：' + escapeHtml(file.sizeText || '—') + '　|　上传日期：' + escapeHtml(file.uploadedAt || '—') + '</p><p class="v2-pdf-mock-tip">真实上传本地 PDF 后可直接在浏览器新标签页打开原文件阅读；当前为原型示例文档预览。</p></div></div>'
      + '</div>';
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.closest('[data-pdf-lb-close]')) lb.remove();
    });
    document.body.appendChild(lb);
  }
  function openImageLightbox(src, name) {
    var lb = document.createElement('div');
    lb.className = 'v2-img-lightbox';
    lb.innerHTML = '<div class="v2-img-lightbox-box"><button type="button" class="v2-img-lightbox-close" aria-label="关闭">×</button><img src="' + escapeHtml(src) + '" alt="' + escapeHtml(name || '') + '"><div class="v2-img-lightbox-cap">' + escapeHtml(name || '图片预览') + '</div></div>';
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.closest('.v2-img-lightbox-close')) lb.remove();
    });
    document.body.appendChild(lb);
  }
  function renderPictureWallCard(opts) {
    var secAttr = opts.secAttr;
    var prefix = opts.prefix;
    var isMainImg = opts.mediaTab !== 'physical';
    var mainImgs = opts.mainImages || [];
    var realImgs = opts.realImages || [];
    var curImgs = isMainImg ? mainImgs : realImgs;
    var readOnly = Boolean(opts.readOnly);
    var tilesHtml = curImgs.map(function (img, idx) {
      var coverTag = (isMainImg && idx === 0) ? '<span class="v2-photo-cover-tag">封面</span>' : '';
      var actions = '<button type="button" class="v2-photo-act" data-' + prefix + '-img-preview="' + idx + '">预览</button>';
      if (!readOnly && isMainImg && idx > 0) actions += '<button type="button" class="v2-photo-act" data-' + prefix + '-img-cover="' + idx + '">设封面</button>';
      if (!readOnly) actions += '<button type="button" class="v2-photo-act is-danger" data-' + prefix + '-img-del="' + idx + '">删除</button>';
      return '<div class="v2-photo-tile">'
        + '<img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.name || '') + '">'
        + coverTag
        + '<div class="v2-photo-overlay">' + actions + '</div>'
        + '</div>';
    }).join('');
    var uploadTileHtml = (!readOnly && curImgs.length < 30)
      ? '<button type="button" class="v2-photo-upload-tile" data-' + prefix + '-img-local data-' + prefix + '-img-drop>'
        + '<span class="v2-photo-plus">＋</span>'
        + '<span class="v2-photo-upload-txt">上传图片</span>'
        + '<span class="v2-photo-upload-sub">点击或拖拽</span>'
        + '</button><input type="file" data-' + prefix + '-img-file accept="image/jpeg,image/png,image/gif" multiple hidden>'
      : '';
    var emptyHtml = (readOnly && !curImgs.length) ? '<div class="v2-photo-empty">暂无图片</div>' : '';
    return '<section class="v2-sec-card" ' + secAttr + '>'
      + '<div class="v2-sec-card-head v2-media-card-head">'
      + '<div class="v2-media-head-left">'
      + '<span class="v2-sec-card-title">图片信息</span>'
      + '<div class="v2-media-seg" role="tablist">'
      + '<button type="button" class="v2-media-seg-btn' + (isMainImg ? ' is-active' : '') + '" data-' + prefix + '-media-tab="main">产品主图 <span class="v2-media-cnt">' + mainImgs.length + '/30</span></button>'
      + '<button type="button" class="v2-media-seg-btn' + (!isMainImg ? ' is-active' : '') + '" data-' + prefix + '-media-tab="physical">实物图 <span class="v2-media-cnt">' + realImgs.length + '/30</span></button>'
      + '</div></div>'
      + '<span class="v2-media-hint">支持 JPG/PNG/GIF，单张 ≤ 5M，默认首张为列表封面</span>'
      + '</div>'
      + '<div class="v2-photo-wall">' + tilesHtml + uploadTileHtml + emptyHtml + '</div>'
      + '</section>';
  }
  var V2_CAL_SVG = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="11" rx="2"/><path d="M5 1.8v2.4M11 1.8v2.4M2 6.5h12"/></svg>';
  function renderDateInputHtml(attrStr, value, placeholder, disabled) {
    var val = String(value || '');
    return '<div class="v2-date-field' + (val ? ' has-value' : '') + (disabled ? ' is-disabled' : '') + '">'
      + '<input type="text" class="v2-date-input" data-v2-datepicker ' + attrStr + ' value="' + escapeHtml(val) + '" placeholder="' + escapeHtml(placeholder || '请选择日期') + '" readonly' + (disabled ? ' disabled' : '') + '>'
      + '<span class="v2-date-icon" aria-hidden="true">' + V2_CAL_SVG + '</span>'
      + (disabled ? '' : '<button type="button" class="v2-date-clear" data-v2-dp-clear-btn aria-label="清除日期">×</button>')
      + '</div>';
  }
  /* 统一自绘单日期选择浮层（与 ui-kit.css 日历风格保持一致） */
  (function initV2DatePicker() {
    var pop = document.createElement('div');
    pop.className = 'v2-datepicker-popover';
    pop.hidden = true;
    document.body.appendChild(pop);
    var activeInput = null;
    var viewYear = 2026;
    var viewMonth = 11;

    function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
    function formatYmd(y, m, d) { return y + '-' + pad2(m + 1) + '-' + pad2(d); }
    function parseYmd(str) {
      var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(str || '').trim());
      if (!m) return null;
      return { y: Number(m[1]), m: Number(m[2]) - 1, d: Number(m[3]) };
    }
    function setInputValue(input, val) {
      if (!input) return;
      input.value = val;
      var wrap = input.closest('.v2-date-field');
      if (wrap) wrap.classList.toggle('has-value', Boolean(val));
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    function closePop() {
      pop.hidden = true;
      activeInput = null;
    }
    function positionPop() {
      if (!activeInput) return;
      var r = activeInput.getBoundingClientRect();
      var popW = 274, popH = 312;
      var left = Math.min(Math.max(8, r.left), window.innerWidth - popW - 8);
      var top = r.bottom + 4;
      if (top + popH > window.innerHeight - 8 && r.top - popH - 4 > 8) {
        top = r.top - popH - 4;
      }
      pop.style.left = Math.round(left) + 'px';
      pop.style.top = Math.round(top) + 'px';
    }
    function renderPop() {
      var selectedVal = activeInput ? String(activeInput.value || '').trim() : '';
      var now = new Date();
      var todayStr = formatYmd(now.getFullYear(), now.getMonth(), now.getDate());
      var firstDay = new Date(viewYear, viewMonth, 1).getDay();
      var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      var prevDays = new Date(viewYear, viewMonth, 0).getDate();
      var cells = [];
      for (var i = firstDay - 1; i >= 0; i--) {
        var py = viewMonth === 0 ? viewYear - 1 : viewYear;
        var pm = viewMonth === 0 ? 11 : viewMonth - 1;
        cells.push({ y: py, m: pm, d: prevDays - i, other: true });
      }
      for (var d = 1; d <= daysInMonth; d++) {
        cells.push({ y: viewYear, m: viewMonth, d: d, other: false });
      }
      var remain = 42 - cells.length;
      for (var n = 1; n <= remain; n++) {
        var ny = viewMonth === 11 ? viewYear + 1 : viewYear;
        var nm = viewMonth === 11 ? 0 : viewMonth + 1;
        cells.push({ y: ny, m: nm, d: n, other: true });
      }
      var daysHtml = cells.map(function (c) {
        var ymd = formatYmd(c.y, c.m, c.d);
        var cls = 'ui-daterange-cell' + (c.other ? ' is-other' : '') + (ymd === todayStr ? ' is-today' : '') + (ymd === selectedVal ? ' is-selected' : '');
        return '<button type="button" class="' + cls + '" data-v2-dp-day="' + ymd + '"><span>' + c.d + '</span></button>';
      }).join('');
      pop.innerHTML = '<div class="ui-daterange-panel">'
        + '<div class="ui-daterange-head">'
        + '<div class="ui-daterange-nav-group"><button type="button" class="ui-daterange-nav" data-v2-dp-nav="prev-year" aria-label="上一年">«</button><button type="button" class="ui-daterange-nav" data-v2-dp-nav="prev-month" aria-label="上一月">‹</button></div>'
        + '<div class="ui-daterange-title">' + viewYear + ' 年 ' + (viewMonth + 1) + ' 月</div>'
        + '<div class="ui-daterange-nav-group ui-daterange-nav-group--right"><button type="button" class="ui-daterange-nav" data-v2-dp-nav="next-month" aria-label="下一月">›</button><button type="button" class="ui-daterange-nav" data-v2-dp-nav="next-year" aria-label="下一年">»</button></div>'
        + '</div>'
        + '<div class="ui-daterange-week"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>'
        + '<div class="ui-daterange-days">' + daysHtml + '</div>'
        + '</div>'
        + '<div class="v2-datepicker-foot"><button type="button" class="v2-dp-clear" data-v2-dp-action="clear">清除</button><button type="button" class="v2-dp-today" data-v2-dp-action="today">今天</button></div>';
      positionPop();
    }
    pop.addEventListener('mousedown', function (e) { e.preventDefault(); });
    pop.addEventListener('click', function (e) {
      e.stopPropagation();
      var nav = e.target.closest('[data-v2-dp-nav]');
      if (nav) {
        var dir = nav.getAttribute('data-v2-dp-nav');
        if (dir === 'prev-year') viewYear -= 1;
        else if (dir === 'next-year') viewYear += 1;
        else if (dir === 'prev-month') { if (viewMonth === 0) { viewMonth = 11; viewYear -= 1; } else viewMonth -= 1; }
        else if (dir === 'next-month') { if (viewMonth === 11) { viewMonth = 0; viewYear += 1; } else viewMonth += 1; }
        renderPop();
        return;
      }
      var dayBtn = e.target.closest('[data-v2-dp-day]');
      if (dayBtn && activeInput) {
        setInputValue(activeInput, dayBtn.getAttribute('data-v2-dp-day'));
        closePop();
        return;
      }
      var act = e.target.closest('[data-v2-dp-action]');
      if (act && activeInput) {
        var type = act.getAttribute('data-v2-dp-action');
        if (type === 'clear') setInputValue(activeInput, '');
        else if (type === 'today') {
          var t = new Date();
          setInputValue(activeInput, formatYmd(t.getFullYear(), t.getMonth(), t.getDate()));
        }
        closePop();
      }
    });
    document.addEventListener('click', function (e) {
      var clrBtn = e.target.closest('[data-v2-dp-clear-btn]');
      if (clrBtn) {
        e.stopPropagation();
        var inp = clrBtn.closest('.v2-date-field') && clrBtn.closest('.v2-date-field').querySelector('[data-v2-datepicker]');
        if (inp && !inp.disabled) setInputValue(inp, '');
        closePop();
        return;
      }
      var dpInput = e.target.closest('[data-v2-datepicker]');
      if (dpInput) {
        if (dpInput.disabled) return;
        e.stopPropagation();
        if (activeInput === dpInput && !pop.hidden) { closePop(); return; }
        activeInput = dpInput;
        var parsed = parseYmd(dpInput.value);
        if (parsed) { viewYear = parsed.y; viewMonth = parsed.m; }
        else { var now = new Date(); viewYear = now.getFullYear(); viewMonth = now.getMonth(); }
        pop.hidden = false;
        renderPop();
        return;
      }
      if (!pop.hidden && !e.target.closest('.v2-datepicker-popover')) {
        closePop();
      }
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !pop.hidden) closePop();
    });
    window.addEventListener('scroll', function () { if (!pop.hidden) positionPop(); }, true);
    window.addEventListener('resize', function () { if (!pop.hidden) positionPop(); });
  })();
  var SKU_CATEGORY_CODES = {
    '电弧焊': 'DH', '激光焊': 'JG', '通用工具': 'GJ', '通用物料': 'WL', '汽修汽配': 'QX',
    'MIG': 'MIG', 'TIG': 'TIG', 'MMA': 'MMA', 'CUT': 'CUT', '焊配': 'HP', '焊材': 'HC',
    '焊帽': 'HM', '焊接防护': 'FH', '手持激光焊': 'LS', '激光配件': 'LJPJ',
    '电动工具': 'DD', '手动工具': 'SD', '包材辅料': 'BC', '车身修复': 'QXF'
  };
  function spuBrandCode(brand) { return SPU_BRAND_CODES[brand] || String(brand || '').slice(0, 2).toUpperCase() || 'XX'; }
  function spuCategoryCode(category1, category2) { return SKU_CATEGORY_CODES[category2] || SKU_CATEGORY_CODES[category1] || 'OT'; }
  var spuRegistry = [
    { code: 'ARDH001', name: 'ARCCAPTAIN MIG-250P 多功能逆变焊机', brand: 'ARCCAPTAIN', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', model: 'MIG-250P', source: '新规则', owner: 'Admin', creator: '陈思琪', createdAt: '2026-12-10 09:30', updater: '林晓明', updatedAt: '2026-12-11 11:20' },
    { code: 'MRDH001', name: '摩瑞斯 Maros MIG-200S 工业焊机', brand: '摩瑞斯', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', model: 'MIG-200S', source: '新规则', owner: '李四', creator: '王正', createdAt: '2026-12-10 14:15', updater: '王正', updatedAt: '2026-12-11 09:05' }
  ];
  products.forEach(function (product) {
    var code = product.relatedSpu;
    if (!code || code === '—') return;
    if (spuRegistry.some(function (spu) { return spu.code === code; })) return;
    spuRegistry.push({
      code: code,
      name: product.name || code,
      brand: product.brand || '',
      category1: product.category1 || '',
      category2: product.category2 || '',
      category3: product.category3 || '',
      model: product.model || '',
      source: product.codeSource || '存量',
      owner: product.owner || 'Admin',
      creator: product.creator || 'Admin',
      createdAt: product.createdAt || '',
      updater: product.updater || product.creator || 'Admin',
      updatedAt: product.updatedAt || product.createdAt || ''
    });
  });
  function spuVariants(code) { return products.filter(function (item) { return item.relatedSpu === code; }); }
  function spuLabel(code) { return String(code || '').indexOf('SPU-') === 0 ? String(code) : 'SPU ' + String(code || ''); }
  function nextSpuSeq(prefix) {
    var seq = 0;
    spuRegistry.forEach(function (spu) {
      if (String(spu.code).indexOf(prefix) !== 0) return;
      var n = parseInt(String(spu.code).slice(prefix.length), 10);
      if (!isNaN(n) && n > seq) seq = n;
    });
    return seq + 1;
  }
  function buildSpuCode(brand, category1, category2, abbr) {
    var prefix = spuBrandCode(brand) + (abbr || spuCategoryCode(category1, category2));
    return prefix + String(nextSpuSeq(prefix)).padStart(3, '0');
  }
  function nextSkuSeq(spuCode, countryCode) {
    var prefix = spuCode + '-' + (countryCode || 'GL'), seq = 0;
    products.forEach(function (item) {
      var sku = String(item.sku || '');
      if (sku.indexOf(prefix) !== 0) return;
      var n = parseInt(sku.slice(prefix.length), 10);
      if (!isNaN(n) && n > seq) seq = n;
    });
    return seq + 1;
  }
  function buildSkuCode(spuCode, countryCode) {
    return spuCode + '-' + (countryCode || 'GL') + String(nextSkuSeq(spuCode, countryCode)).padStart(3, '0');
  }

  var filtered = products.slice(), selected = new Set(), editing = null;
  var currentListView = 'sku';
  var expandedSpus = new Set(['ARDH001']);
  var tableEl = document.querySelector('#productTable'), theadEl = document.querySelector('#productTableHead');
  var body = document.querySelector('#productTableBody'), count = document.querySelector('#resultCount'), empty = document.querySelector('#emptyState');
  function escapeHtml(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var logFieldLabels = { relatedSpu: '关联 SPU', model: '型号', identificationCode: '识别码', productSeries: '产品系列', brand: '品牌', newness: '新品/老品', fitType: '配货类型', category1: '一级类别', category2: '二级类别', name: '品名（中文）', englishName: '品名（英文）', productType: '产品类型', salesStatus: '销售状态', unit: '单位', owner: '产品负责人', hsCode: 'HS code', declarationValue: '申报价值', declareNameCn: '申报中文名', declareNameEn: '申报英文名', logistics: '物流属性', supplier: '默认供应商', proxySupplier: '代采供应商', supplierCount: '供应商数量', remark: '备注' };
  function detailValue(value) { return String(value === undefined || value === null || value === '' ? '未填写' : value); }
  function changeDetails(previous, current, fields) { return fields.filter(function (field) { return String(previous[field] === undefined || previous[field] === null ? '' : previous[field]) !== String(current[field] === undefined || current[field] === null ? '' : current[field]); }).map(function (field) { return logFieldLabels[field] + '：' + detailValue(previous[field]) + ' → ' + detailValue(current[field]); }).join('；'); }
  function addOperationLog(row, type, content, operator, time) { if (!content) return; row.operationLogs = Array.isArray(row.operationLogs) ? row.operationLogs : []; row.operationLogs.unshift({ type: type, content: content, operator: operator || 'Admin', time: time || new Date().toISOString().slice(0, 16).replace('T', ' ') }); }
  function defaultOperationLogs(row) { return [{ type: '编辑', content: '型号：未填写 → ' + detailValue(row.model) + '；物流属性：未填写 → ' + detailValue(row.logistics) + '；默认供应商：未填写 → ' + detailValue(row.supplier) + '；供应商数量：0 → ' + detailValue(row.supplierCount), operator: row.updater || 'Admin', time: row.updatedAt || row.createdAt }, { type: '新增', content: '创建 SKU 产品档案：SKU：' + detailValue(row.sku) + '；品名（中文）：' + detailValue(row.name) + '；产品类型：' + detailValue(row.productType) + '；配货类型：' + detailValue(row.fitType), operator: row.creator || 'Admin', time: row.createdAt }]; }
  products.forEach(function (product) { if (typeof product.enabled !== 'boolean') product.enabled = true; if (typeof product.pushedEchang !== 'boolean') product.pushedEchang = false; if (typeof product.pushedLingxing !== 'boolean') product.pushedLingxing = false; if (!Array.isArray(product.operationLogs)) product.operationLogs = defaultOperationLogs(product); });
  function salesStatusClass(status) { return status === '常规' || status === '在售' ? 'sale' : status === '清仓' || status === '停售' ? 'stop' : status === '新品' || status === '未上市' ? 'dev' : 'sale'; }
  function isComboProduct(row) { return row && (row.productType === '组合品' || row.productType === '组合'); }
  function formatCategoryPath(row) {
    return [row.category1, row.category2, row.category3].filter(Boolean).join(' / ') || '—';
  }
  var THUMB_SVG = '<span class="product-thumb product-placeholder" aria-label="暂无产品图片"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="2"></rect><circle cx="8.5" cy="9" r="1.4"></circle><path d="m5.5 17 4.2-4 2.8 2.4 2.1-2 3.9 3.6"></path></svg></span>';
  function renderSourcePill(source) {
    var isNew = source === '新规则';
    return '<span class="v2-source-pill ' + (isNew ? 'v2-source-pill--new' : 'v2-source-pill--legacy') + '">' + (isNew ? '新规则' : '存量') + '</span>';
  }
  function renderSpecialTag(tag) {
    if (!tag) return '<span class="v2-muted">—</span>';
    var cls = tag === 'B端产品' ? 'v2-special-tag--b2b' : 'v2-special-tag--fx';
    return '<span class="v2-special-tag ' + cls + '">' + escapeHtml(tag) + '</span>';
  }
  function renderSwitchCell(row) {
    var enabled = row.enabled !== false;
    return '<button type="button" class="ui-switch-wrap" data-action="toggle-enabled" data-id="' + row.id + '" role="switch" aria-checked="' + enabled + '" title="点击切换启用/停用"><span class="ui-switch' + (enabled ? ' is-checked' : '') + '"><span class="ui-switch-thumb"></span></span><span class="ui-switch-text">' + (enabled ? '启用' : '停用') + '</span></button>';
  }
  function getFilteredSpus() {
    var spuMap = {};
    filtered.forEach(function (row) {
      if (!row.relatedSpu || row.relatedSpu === '—') return;
      if (!spuMap[row.relatedSpu]) spuMap[row.relatedSpu] = [];
      spuMap[row.relatedSpu].push(row);
    });
    return spuRegistry.filter(function (spu) { return Boolean(spuMap[spu.code]); }).map(function (spu) {
      return { spu: spu, variants: spuMap[spu.code] || [] };
    });
  }
  products.forEach(function (p) {
    if (!p.auditStatus) {
      if (p.sku === 'MRDH001-EU002') p.auditStatus = '待审核';
      else if (p.sku === 'ARDH001-GL003') {
        p.auditStatus = '已驳回';
        p.auditRejectReason = 'B端定制款需补充产品说明书链接及 UL 认证编号后再提交审核';
      } else if (p.sku === 'PLASMA-45') p.auditStatus = '草稿';
      else p.auditStatus = '已通过';
    }
    if (!p.auditRejectReason) p.auditRejectReason = '';
  });
  function getRowAuditStatus(row) {
    return (row && row.auditStatus) || '已通过';
  }
  function getSpuAuditInfo(spu, variants) {
    var list = variants || [];
    var counts = { draft: 0, pending: 0, approved: 0, rejected: 0 };
    list.forEach(function (v) {
      var st = getRowAuditStatus(v);
      if (st === '草稿') counts.draft++;
      else if (st === '待审核') counts.pending++;
      else if (st === '已驳回') counts.rejected++;
      else counts.approved++;
    });
    var main = '已通过';
    if (counts.approved > 0 || spu.auditStatus === '已通过') main = '已通过';
    else if (counts.pending > 0 || spu.auditStatus === '待审核') main = '待审核';
    else if (counts.rejected > 0 || spu.auditStatus === '已驳回') main = '已驳回';
    else main = '草稿';
    return { main: main, counts: counts };
  }
  function renderAuditBadge(status, reason) {
    var st = status || '已通过';
    if (st === '已通过') return '';
    var cls = st === '草稿' ? 'v2-audit-tag--draft' : (st === '待审核' ? 'v2-audit-tag--pending' : 'v2-audit-tag--rejected');
    if (st === '已驳回') {
      var tip = reason || '暂无驳回原因';
      return '<span class="v2-audit-tag v2-audit-tag--inline ' + cls + '" data-reject-tip="驳回原因：' + escapeHtml(tip) + '" tabindex="0">' + escapeHtml(st) + '</span>';
    }
    return '<span class="v2-audit-tag v2-audit-tag--inline ' + cls + '">' + escapeHtml(st) + '</span>';
  }
  var COL_CONFIG_KEY = 'product-list-v2-col-config-v6';
  var COL_WIDTHS_KEY = 'product-list-v2-col-widths-v1';
  function loadColWidths() {
    try {
      var raw = JSON.parse(localStorage.getItem(COL_WIDTHS_KEY) || '{}');
      return { sku: raw.sku || {}, spu: raw.spu || {} };
    } catch (e) { return { sku: {}, spu: {} }; }
  }
  function saveColWidths() {
    try { localStorage.setItem(COL_WIDTHS_KEY, JSON.stringify(customColWidths)); } catch (e) { }
  }
  var customColWidths = loadColWidths();
  function getColWidth(view, colDef) {
    var saved = customColWidths[view] && customColWidths[view][colDef.key];
    return (typeof saved === 'number' && saved >= 56) ? saved : colDef.width;
  }
  var SKU_COLUMNS = [
    { key: 'image', label: '图片', width: 64, locked: true },
    { key: 'sku', label: 'SKU', width: 196, locked: true },
    { key: 'name', label: '品名', width: 206, locked: true },
    { key: 'relatedSpu', label: 'SPU', width: 124 },
    { key: 'model', label: '型号', width: 124 },
    { key: 'brand', label: '品牌', width: 108 },
    { key: 'country', label: '国家', width: 72 },
    { key: 'category', label: '产品类目', width: 164 },
    { key: 'productType', label: '产品类型', width: 86 },
    { key: 'salesStatus', label: '销售状态', width: 88 },
    { key: 'unit', label: '单位', width: 66 },
    { key: 'owner', label: '产品负责人', width: 96 },
    { key: 'lingxingSku', label: '领星 SKU', width: 146, defaultVisible: false },
    { key: 'barcode', label: '识别码', width: 142, defaultVisible: false },
    { key: 'fitType', label: '配货类型', width: 96, defaultVisible: false },
    { key: 'logistics', label: '物流属性', width: 88, defaultVisible: false },
    { key: 'supplier', label: '供应商', width: 168, defaultVisible: false },
    { key: 'proxySupplier', label: '代采供应商', width: 168, defaultVisible: false },
    { key: 'remark', label: '备注', width: 128, defaultVisible: false },
    { key: 'pushedEchang', label: '推送易仓', width: 86, defaultVisible: false },
    { key: 'pushedLingxing', label: '推送领星', width: 86, defaultVisible: false },
    { key: 'creator', label: '创建人', width: 84, defaultVisible: false },
    { key: 'createdAt', label: '创建时间', width: 142, defaultVisible: false },
    { key: 'updater', label: '更新人', width: 84, defaultVisible: false },
    { key: 'updatedAt', label: '更新时间', width: 142, defaultVisible: false }
  ];
  var SPU_COLUMNS = [
    { key: 'image', label: '图片', width: 58, locked: true },
    { key: 'code', label: 'SPU', width: 176, locked: true },
    { key: 'name', label: 'SPU 名称', width: 224, locked: true },
    { key: 'model', label: '型号', width: 118 },
    { key: 'brand', label: '品牌', width: 108 },
    { key: 'category', label: '产品类目', width: 176 },
    { key: 'variantCount', label: 'SKU 数', width: 82 },
    { key: 'owner', label: '产品负责人', width: 94 },
    { key: 'creator', label: '创建人', width: 84, defaultVisible: false },
    { key: 'createdAt', label: '创建时间', width: 142, defaultVisible: false },
    { key: 'updater', label: '更新人', width: 84, defaultVisible: false },
    { key: 'updatedAt', label: '更新时间', width: 142, defaultVisible: false }
  ];
  function defaultColState(defs) {
    return defs.map(function (c) { return { key: c.key, visible: c.locked ? true : c.defaultVisible !== false }; });
  }
  function normalizeColState(saved, defs) {
    var map = {};
    defs.forEach(function (c) { map[c.key] = c; });
    var out = [], seen = {};
    if (Array.isArray(saved)) {
      saved.forEach(function (item) {
        if (!item || !map[item.key] || seen[item.key]) return;
        seen[item.key] = true;
        out.push({ key: item.key, visible: map[item.key].locked ? true : item.visible !== false });
      });
    }
    defs.forEach(function (c) {
      if (!seen[c.key]) out.push({ key: c.key, visible: c.locked ? true : c.defaultVisible !== false });
    });
    return out;
  }
  function loadColConfig() {
    try {
      var raw = JSON.parse(localStorage.getItem(COL_CONFIG_KEY) || '{}');
      return { sku: normalizeColState(raw.sku, SKU_COLUMNS), spu: normalizeColState(raw.spu, SPU_COLUMNS) };
    } catch (e) {
      return { sku: defaultColState(SKU_COLUMNS), spu: defaultColState(SPU_COLUMNS) };
    }
  }
  function saveColConfig(cfg) {
    try { localStorage.setItem(COL_CONFIG_KEY, JSON.stringify(cfg)); } catch (e) { }
  }
  var colConfig = loadColConfig();
  function getVisibleCols(view) {
    var defs = view === 'spu' ? SPU_COLUMNS : SKU_COLUMNS;
    var map = {};
    defs.forEach(function (c) { map[c.key] = c; });
    return (colConfig[view] || defaultColState(defs))
      .filter(function (item) { return item.visible && map[item.key]; })
      .map(function (item) { return map[item.key]; });
  }
  var V2_COPY_SVG = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V3.8A1.3 1.3 0 0 0 9.2 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v5.4a1.3 1.3 0 0 0 1.3 1.3h1.7"/></svg>';
  var COPYABLE_CODE_COLS = { sku: true, relatedSpu: true, model: true, lingxingSku: true, barcode: true, code: true };
  function copyTextToClipboard(text, msg) {
    var str = String(text || '');
    if (!str) { toast('无可复制的编码'); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(function () { toast(msg); }).catch(function () { fallbackCopy(str, msg); });
    } else {
      fallbackCopy(str, msg);
    }
  }
  function fallbackCopy(str, msg) {
    var ta = document.createElement('textarea');
    ta.value = str;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast(msg); } catch (e) { toast('复制失败，请手动复制'); }
    ta.remove();
  }
  function renderCopyBtn(val) {
    var v = String(val || '').trim();
    if (!v || v === '—') return '';
    return '<button type="button" class="v2-copy-btn" data-copy-val="' + escapeHtml(v) + '" title="复制 ' + escapeHtml(v) + '" aria-label="复制 ' + escapeHtml(v) + '">' + V2_COPY_SVG + '</button>';
  }
  function renderSkuCell(key, row) {
    var combo = isComboProduct(row);
    var catPath = formatCategoryPath(row);
    switch (key) {
      case 'image': return '<td style="text-align:center"><span class="v2-img-cell">' + THUMB_SVG + '</span></td>';
      case 'name': return '<td><span class="v2-name-text" title="' + escapeHtml(row.name) + '">' + escapeHtml(row.name) + '</span></td>';
      case 'sku': return '<td><div class="sku-cell v2-copy-cell"><button type="button" class="link sku-code v2-mono-code" data-action="view" data-id="' + row.id + '">' + escapeHtml(row.sku) + '</button>' + renderCopyBtn(row.sku) + (combo ? '<button type="button" class="sku-type-tag combo" data-action="combo" data-id="' + row.id + '">组合</button>' : '') + renderAuditBadge(getRowAuditStatus(row), row.auditRejectReason) + '</div></td>';
      case 'relatedSpu': return '<td>' + (row.relatedSpu && row.relatedSpu !== '—' ? '<div class="v2-copy-cell"><button type="button" class="link v2-mono-code v2-spu-link" data-action="spu" data-id="' + row.id + '" data-spu="' + escapeHtml(row.relatedSpu) + '">' + escapeHtml(row.relatedSpu) + '</button>' + renderCopyBtn(row.relatedSpu) + '</div>' : '<span class="v2-muted">—</span>') + '</td>';
      case 'model': return '<td>' + (row.model && row.model !== '—' ? '<div class="v2-copy-cell"><span class="v2-copy-text">' + escapeHtml(row.model) + '</span>' + renderCopyBtn(row.model) + '</div>' : '<span class="v2-muted">—</span>') + '</td>';
      case 'brand': return '<td>' + escapeHtml(row.brand || '—') + '</td>';
      case 'country': return '<td>' + (row.country ? '<span class="v2-country-tag">' + escapeHtml(row.country) + '</span>' : '<span class="v2-muted">—</span>') + '</td>';
      case 'category': return '<td><span class="category-text" title="' + escapeHtml(catPath) + '">' + escapeHtml(catPath) + '</span></td>';
      case 'productType': return '<td>' + escapeHtml(row.productType || '单品') + '</td>';
      case 'lingxingSku': return '<td>' + (row.lingxingSku && row.lingxingSku !== '—' ? '<div class="v2-copy-cell"><span class="lingxing-sku v2-mono-code v2-copy-text">' + escapeHtml(row.lingxingSku) + '</span>' + renderCopyBtn(row.lingxingSku) + '</div>' : '<span class="v2-muted">—</span>') + '</td>';
      case 'barcode': var bcVal = row.identificationCode || row.barcode || ''; return '<td>' + (bcVal && bcVal !== '—' ? '<div class="v2-copy-cell"><span class="v2-mono-code v2-copy-text">' + escapeHtml(bcVal) + '</span>' + renderCopyBtn(bcVal) + '</div>' : '<span class="v2-muted">—</span>') + '</td>';
      case 'fitType': return '<td>' + escapeHtml(row.fitType || '—') + '</td>';
      case 'logistics': return '<td>' + escapeHtml(row.logistics || '—') + '</td>';
      case 'salesStatus': return '<td><span class="status ' + salesStatusClass(row.salesStatus || '常规') + '">' + escapeHtml(row.salesStatus || '常规') + '</span></td>';
      case 'auditStatus': return '<td>' + renderAuditBadge(getRowAuditStatus(row), row.auditRejectReason) + '</td>';
      case 'unit': return '<td>' + escapeHtml(row.unit || '—') + '</td>';
      case 'owner': return '<td>' + escapeHtml(row.owner || '—') + '</td>';
      case 'supplier': return '<td><span class="supplier-text" title="' + escapeHtml(row.supplier || '') + '">' + escapeHtml(row.supplier || '—') + '</span></td>';
      case 'proxySupplier': return '<td><span class="supplier-text" title="' + escapeHtml(row.proxySupplier || '') + '">' + escapeHtml(row.proxySupplier || '—') + '</span></td>';
      case 'remark': return '<td><span class="remark-text" title="' + escapeHtml(row.remark || '') + '">' + escapeHtml(row.remark || '—') + '</span></td>';
      case 'pushedEchang': return '<td class="push-status-cell">' + (row.pushedEchang ? '是' : '否') + '</td>';
      case 'pushedLingxing': return '<td class="push-status-cell">' + (row.pushedLingxing ? '是' : '否') + '</td>';
      case 'creator': return '<td>' + escapeHtml(row.creator || 'Admin') + '</td>';
      case 'createdAt': return '<td>' + escapeHtml(row.createdAt || '—') + '</td>';
      case 'updater': return '<td>' + escapeHtml(row.updater || row.creator || 'Admin') + '</td>';
      case 'updatedAt': return '<td>' + escapeHtml(row.updatedAt || row.createdAt || '—') + '</td>';
      default: return '<td>—</td>';
    }
  }
  function renderSpuCell(key, spu, variants, countries, catPath) {
    switch (key) {
      case 'image': return '<td style="text-align:center"><span class="v2-img-cell">' + (spu.coverImage ? '<img class="product-thumb" style="width:36px;height:36px;border-radius:6px;object-fit:cover;border:1px solid #ebeef5" src="' + escapeHtml(spu.coverImage) + '" alt="">' : THUMB_SVG) + '</span></td>';
      case 'code':
        var aiCode = getSpuAuditInfo(spu, variants);
        var spuTagHtml = '';
        if (aiCode.main !== '已通过') {
          var rejR = (variants.find(function (v) { return v.auditRejectReason; }) || {}).auditRejectReason || '';
          spuTagHtml = renderAuditBadge(aiCode.main, rejR);
        } else if (aiCode.counts.pending > 0) {
          spuTagHtml = '<span class="v2-audit-sub-badge">待审 ' + aiCode.counts.pending + '</span>';
        } else if (aiCode.counts.draft > 0) {
          spuTagHtml = '<span class="v2-audit-sub-badge v2-audit-sub-badge--draft">草稿 ' + aiCode.counts.draft + '</span>';
        }
        return '<td><div class="sku-cell v2-copy-cell"><button type="button" class="link v2-mono-code v2-spu-code-bold" data-spu-detail="' + escapeHtml(spu.code) + '">' + escapeHtml(spu.code) + '</button>' + renderCopyBtn(spu.code) + spuTagHtml + '</div></td>';
      case 'name': return '<td><span class="v2-name-text" title="' + escapeHtml(spu.name || spu.code) + '">' + escapeHtml(spu.name || spu.code) + '</span></td>';
      case 'model': return '<td>' + (spu.model && spu.model !== '—' ? '<div class="v2-copy-cell"><span class="v2-copy-text">' + escapeHtml(spu.model) + '</span>' + renderCopyBtn(spu.model) + '</div>' : '<span class="v2-muted">—</span>') + '</td>';
      case 'brand': return '<td>' + escapeHtml(spu.brand || '—') + '</td>';
      case 'category': return '<td><span class="category-text" title="' + escapeHtml(catPath) + '">' + escapeHtml(catPath) + '</span></td>';
      case 'variantCount': return '<td><button type="button" class="spu-variant-count-btn" data-spu-expand="' + escapeHtml(spu.code) + '" title="点击展开/收起下属 SKU">' + variants.length + ' 个</button></td>';
      case 'auditStatus':
        var ai = getSpuAuditInfo(spu, variants);
        var subBadge = '';
        if (ai.main === '已通过' && ai.counts.pending > 0) subBadge = '<span class="v2-audit-sub-badge">待审 ' + ai.counts.pending + '</span>';
        else if (ai.main === '已通过' && ai.counts.draft > 0) subBadge = '<span class="v2-audit-sub-badge v2-audit-sub-badge--draft">草稿 ' + ai.counts.draft + '</span>';
        var rejReason = (variants.find(function (v) { return v.auditRejectReason; }) || {}).auditRejectReason || '';
        return '<td><div class="v2-audit-cell">' + renderAuditBadge(ai.main, rejReason) + subBadge + '</div></td>';
      case 'owner': return '<td>' + escapeHtml(spu.owner || (variants[0] && variants[0].owner) || '—') + '</td>';
      case 'creator': return '<td>' + escapeHtml(spu.creator || 'Admin') + '</td>';
      case 'createdAt': return '<td>' + escapeHtml(spu.createdAt || '—') + '</td>';
      case 'updater': return '<td>' + escapeHtml(spu.updater || spu.creator || 'Admin') + '</td>';
      case 'updatedAt': return '<td>' + escapeHtml(spu.updatedAt || spu.createdAt || '—') + '</td>';
      default: return '<td>—</td>';
    }
  }
  function openColumnConfigDrawer() {
    var activeTab = currentListView === 'spu' ? 'spu' : 'sku';
    var draft = {
      sku: colConfig.sku.map(function (c) { return { key: c.key, visible: c.visible }; }),
      spu: colConfig.spu.map(function (c) { return { key: c.key, visible: c.visible }; })
    };
    var searchKw = '', dragKey = null;
    var mask = document.createElement('div');
    mask.className = 'v2-col-mask';
    mask.innerHTML = '<aside class="v2-col-drawer" role="dialog" aria-modal="true" aria-label="列配置">'
      + '<div class="v2-col-config">'
      + '<header class="v2-col-header"><div class="v2-col-head-row"><h2 class="v2-col-title">列配置</h2><button type="button" class="v2-col-close" data-col-action="cancel" aria-label="关闭">×</button></div>'
      + '<div class="v2-col-tabs"><button type="button" data-col-tab="sku">SKU 视图</button><button type="button" data-col-tab="spu">SPU 视图</button></div></header>'
      + '<div class="v2-col-content">'
      + '<div class="v2-col-options"><input class="v2-col-search" data-col-search placeholder="搜索字段" aria-label="搜索字段"><div data-col-groups></div></div>'
      + '<div class="v2-col-selected"><div class="v2-col-selected-title">已选 <span data-col-count>(0)</span></div><p>拖动可调整字段显示顺序</p><div class="v2-col-selected-list" data-col-selected></div></div>'
      + '</div>'
      + '<footer class="v2-col-footer"><button class="ui-button" type="button" data-col-action="restore">恢复默认</button><div class="v2-col-footer-right"><button class="ui-button" type="button" data-col-action="cancel">取消</button><button class="ui-button ui-button--primary" type="button" data-col-action="apply">保存并应用</button></div></footer>'
      + '</div></aside>';
    document.body.appendChild(mask);
    function defsFor(tab) { return tab === 'spu' ? SPU_COLUMNS : SKU_COLUMNS; }
    function defMapFor(tab) { var m = {}; defsFor(tab).forEach(function (c) { m[c.key] = c; }); return m; }
    function renderDrawer() {
      mask.querySelectorAll('[data-col-tab]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-col-tab') === activeTab);
      });
      var list = draft[activeTab], defMap = defMapFor(activeTab), kw = searchKw.trim().toLowerCase();
      var defs = defsFor(activeTab).filter(function (c) { return !kw || c.label.toLowerCase().indexOf(kw) > -1; });
      var visMap = {};
      list.forEach(function (item) { visMap[item.key] = item.visible; });
      var groupsEl = mask.querySelector('[data-col-groups]');
      groupsEl.innerHTML = defs.length
        ? '<div class="v2-col-checks">' + defs.map(function (c) {
            var checked = visMap[c.key] !== false;
            return '<label class="' + (c.locked ? 'is-locked' : '') + '"><input type="checkbox" data-col-check="' + c.key + '" ' + (checked ? 'checked' : '') + (c.locked ? ' disabled' : '') + '><span>' + escapeHtml(c.label) + '</span></label>';
          }).join('') + '</div>'
        : '<div class="v2-col-empty">未找到匹配字段</div>';
      var selectedItems = list.filter(function (item) { return item.visible && defMap[item.key]; });
      mask.querySelector('[data-col-count]').textContent = '(' + selectedItems.length + ')';
      mask.querySelector('[data-col-selected]').innerHTML = selectedItems.map(function (item, idx) {
        var def = defMap[item.key];
        return '<div class="v2-col-selected-item' + (def.locked ? ' is-locked' : '') + '" data-col-item="' + def.key + '" draggable="' + (!def.locked) + '"><span class="v2-col-grip">' + (def.locked ? '' : '⋮⋮') + '</span><span class="v2-col-order">' + (idx + 1) + '</span><span class="v2-col-item-label">' + escapeHtml(def.label) + '</span></div>';
      }).join('');
    }
    mask.addEventListener('input', function (e) {
      if (e.target.matches('[data-col-search]')) { searchKw = e.target.value; renderDrawer(); }
    });
    mask.addEventListener('change', function (e) {
      if (!e.target.matches('[data-col-check]')) return;
      var key = e.target.getAttribute('data-col-check');
      var target = draft[activeTab].find(function (item) { return item.key === key; });
      if (target) target.visible = e.target.checked;
      renderDrawer();
    });
    mask.addEventListener('dragstart', function (e) {
      var item = e.target.closest('[data-col-item]');
      if (!item || item.classList.contains('is-locked')) { e.preventDefault(); return; }
      dragKey = item.getAttribute('data-col-item');
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
    });
    mask.addEventListener('dragover', function (e) {
      var item = e.target.closest('[data-col-item]');
      if (!item || !dragKey || item.classList.contains('is-locked')) return;
      e.preventDefault();
      mask.querySelectorAll('.v2-col-selected-item.is-dragover').forEach(function (el) { el.classList.remove('is-dragover'); });
      item.classList.add('is-dragover');
    });
    mask.addEventListener('drop', function (e) {
      var item = e.target.closest('[data-col-item]');
      mask.querySelectorAll('.v2-col-selected-item.is-dragover').forEach(function (el) { el.classList.remove('is-dragover'); });
      if (!item || !dragKey || item.classList.contains('is-locked')) return;
      e.preventDefault();
      var targetKey = item.getAttribute('data-col-item');
      if (dragKey === targetKey) return;
      var arr = draft[activeTab];
      var fromIdx = arr.findIndex(function (x) { return x.key === dragKey; });
      var toIdx = arr.findIndex(function (x) { return x.key === targetKey; });
      if (fromIdx > -1 && toIdx > -1) {
        var moved = arr.splice(fromIdx, 1)[0];
        arr.splice(toIdx, 0, moved);
        renderDrawer();
      }
      dragKey = null;
    });
    mask.addEventListener('dragend', function () {
      dragKey = null;
      mask.querySelectorAll('.v2-col-selected-item.is-dragover').forEach(function (el) { el.classList.remove('is-dragover'); });
    });
    mask.addEventListener('click', function (e) {
      if (e.target === mask || e.target.closest('[data-col-action="cancel"]')) { mask.remove(); return; }
      var tabBtn = e.target.closest('[data-col-tab]');
      if (tabBtn) { activeTab = tabBtn.getAttribute('data-col-tab'); searchKw = ''; mask.querySelector('[data-col-search]').value = ''; renderDrawer(); return; }
      if (e.target.closest('[data-col-action="restore"]')) {
        draft[activeTab] = defaultColState(defsFor(activeTab));
        customColWidths[activeTab] = {};
        saveColWidths();
        renderDrawer();
        return;
      }
      if (e.target.closest('[data-col-action="apply"]')) {
        colConfig = { sku: draft.sku, spu: draft.spu };
        saveColConfig(colConfig);
        mask.remove();
        render();
        toast('列配置已应用');
      }
    });
    renderDrawer();
  }
  function renderSkuActionPills(row, options) {
    var disableCopy = Boolean(options && options.disableCopy);
    return '<div class="v2-pill-actions">'
      + '<button type="button" class="v2-action-pill v2-action-pill--primary" data-action="edit" data-id="' + row.id + '">编辑</button>'
      + '<button type="button" class="v2-action-pill v2-action-pill--success" data-action="copy" data-id="' + row.id + '"' + (disableCopy ? ' disabled title="存量编码已冻结，不支持复制"' : '') + '>复制</button>'
      + '<button type="button" class="v2-action-pill v2-action-pill--danger" data-action="delete" data-id="' + row.id + '">删除</button>'
      + '<button type="button" class="v2-action-pill v2-action-pill--neutral" data-action="log" data-id="' + row.id + '">日志</button>'
      + '</div>';
  }
  var FIXED_LEFT_DATA_COUNT = 3;
  function syncStickyOffsets() {
    if (!theadEl || !body) return;
    var headerRow = theadEl.querySelector('tr');
    if (!headerRow) return;
    var ths = Array.prototype.slice.call(headerRow.children);
    var colCount = ths.length;
    if (colCount < 2) return;
    var stickyLeftCount = Math.min(1 + FIXED_LEFT_DATA_COUNT, Math.max(0, colCount - 1));
    var leftOffsets = [];
    var acc = 0;
    for (var i = 0; i < stickyLeftCount; i++) {
      leftOffsets.push(acc);
      var w = ths[i].offsetWidth || parseFloat(ths[i].style.width) || 0;
      acc += w;
    }
    var lastIdx = colCount - 1;
    function applyRow(cells) {
      for (var c = 0; c < cells.length; c++) {
        var cell = cells[c];
        cell.classList.remove('v2-sticky-left', 'v2-sticky-left-edge', 'v2-sticky-right');
        cell.style.removeProperty('--sticky-left');
        if (c < stickyLeftCount) {
          cell.classList.add('v2-sticky-left');
          if (c === stickyLeftCount - 1) cell.classList.add('v2-sticky-left-edge');
          cell.style.setProperty('--sticky-left', leftOffsets[c] + 'px');
        } else if (c === lastIdx) {
          cell.classList.add('v2-sticky-right');
        }
      }
    }
    applyRow(ths);
    Array.prototype.forEach.call(body.children, function (tr) {
      if (tr.classList.contains('spu-variants-row')) return;
      applyRow(Array.prototype.slice.call(tr.children));
    });
  }
  window.addEventListener('resize', syncStickyOffsets);
  function renderSkuView() {
    var visibleCols = getVisibleCols('sku');
    var totalWidth = 48 + 256 + visibleCols.reduce(function (sum, c) { return sum + getColWidth('sku', c); }, 0);
    tableEl.className = 'product-table ui-table v2-sku-table';
    tableEl.style.minWidth = totalWidth + 'px';
    theadEl.innerHTML = '<tr>'
      + '<th style="width:48px;min-width:48px"><input id="selectAll" type="checkbox" aria-label="全选"></th>'
      + visibleCols.map(function (c) { var w = getColWidth('sku', c); var thCopy = COPYABLE_CODE_COLS[c.key] ? '<button type="button" class="v2-th-copy-btn" data-copy-col="' + c.key + '" data-copy-label="' + escapeHtml(c.label) + '" title="复制当前列表全部' + escapeHtml(c.label) + '" aria-label="复制' + escapeHtml(c.label) + '">' + V2_COPY_SVG + '</button>' : ''; return '<th class="v2-resizable-th" data-col-key="' + c.key + '" style="width:' + w + 'px;min-width:' + w + 'px' + (c.key === 'image' ? ';text-align:center' : '') + '"><span class="v2-th-inner"><span>' + escapeHtml(c.label) + '</span>' + thCopy + '</span><span class="v2-col-resizer" data-col-resize="' + c.key + '" title="拖动调整列宽（双击恢复默认）"></span></th>'; }).join('')
      + '<th style="width:256px;min-width:256px">操作</th>'
      + '</tr>';
    body.innerHTML = filtered.map(function (row) {
      return '<tr>'
        + '<td><input class="row-check" data-id="' + row.id + '" type="checkbox" ' + (selected.has(row.id) ? 'checked' : '') + '></td>'
        + visibleCols.map(function (c) { return renderSkuCell(c.key, row); }).join('')
        + '<td>' + renderSkuActionPills(row) + '</td>'
        + '</tr>';
    }).join('');
    var selAll = document.querySelector('#selectAll');
    if (selAll) selAll.checked = filtered.length > 0 && filtered.every(function (row) { return selected.has(row.id); });
    syncStickyOffsets();
  }
  function renderSpuView(spuEntries) {
    var visibleCols = getVisibleCols('spu');
    var totalCols = visibleCols.length + 2;
    var totalWidth = 46 + 176 + visibleCols.reduce(function (sum, c) { return sum + getColWidth('spu', c); }, 0);
    var allExpanded = spuEntries.length > 0 && spuEntries.every(function (e) { return expandedSpus.has(e.spu.code); });
    tableEl.className = 'product-table ui-table v2-spu-table';
    tableEl.style.minWidth = totalWidth + 'px';
    theadEl.innerHTML = '<tr>'
      + '<th style="width:46px;min-width:46px"><button type="button" class="document-expand expand-all' + (allExpanded ? ' is-expanded' : '') + '" id="expandAllSpuBtn" aria-expanded="' + allExpanded + '" aria-label="' + (allExpanded ? '收起全部 SPU' : '展开全部 SPU') + '" title="' + (allExpanded ? '收起全部 SPU' : '展开全部 SPU') + '"></button></th>'
      + visibleCols.map(function (c) { var w = getColWidth('spu', c); var thCopy = COPYABLE_CODE_COLS[c.key] ? '<button type="button" class="v2-th-copy-btn" data-copy-col="' + c.key + '" data-copy-label="' + escapeHtml(c.label) + '" title="复制当前列表全部' + escapeHtml(c.label) + '" aria-label="复制' + escapeHtml(c.label) + '">' + V2_COPY_SVG + '</button>' : ''; return '<th class="v2-resizable-th" data-col-key="' + c.key + '" style="width:' + w + 'px;min-width:' + w + 'px' + (c.key === 'image' ? ';text-align:center' : '') + '"><span class="v2-th-inner"><span>' + escapeHtml(c.label) + '</span>' + thCopy + '</span><span class="v2-col-resizer" data-col-resize="' + c.key + '" title="拖动调整列宽（双击恢复默认）"></span></th>'; }).join('')
      + '<th style="width:176px;min-width:176px">操作</th>'
      + '</tr>';
    body.innerHTML = spuEntries.map(function (entry) {
      var spu = entry.spu, variants = entry.variants, isOpen = expandedSpus.has(spu.code);
      var countries = [];
      variants.forEach(function (v) { if (v.country && countries.indexOf(v.country) === -1) countries.push(v.country); });
      var catPath = formatCategoryPath(spu);
      var mainRow = '<tr>'
        + '<td><button type="button" class="document-expand' + (isOpen ? ' is-expanded' : '') + '" data-spu-expand="' + escapeHtml(spu.code) + '" aria-expanded="' + isOpen + '" aria-label="' + (isOpen ? '收起 SKU' : '展开 SKU') + '" title="' + (isOpen ? '收起 SKU' : '展开 SKU') + '"></button></td>'
        + visibleCols.map(function (c) { return renderSpuCell(c.key, spu, variants, countries, catPath); }).join('')
        + '<td><div class="v2-text-actions">'
        + '<button type="button" class="ui-text-action v2-text-btn--primary" data-spu-add-variant="' + escapeHtml(spu.code) + '">新增 SKU</button>'
        + '<button type="button" class="ui-text-action v2-text-btn--muted" data-spu-log="' + escapeHtml(spu.code) + '">日志</button>'
        + '</div></td>'
        + '</tr>';
      if (!isOpen) return mainRow;
      var subRows = variants.map(function (v) {
        var vCombo = isComboProduct(v);
        return '<tr>'
          + '<td><span class="v2-img-cell v2-img-cell--sm">' + THUMB_SVG + '</span></td>'
          + '<td><div class="sku-cell v2-copy-cell"><button type="button" class="link v2-mono-code" data-action="view" data-id="' + v.id + '">' + escapeHtml(v.sku) + '</button>' + renderCopyBtn(v.sku) + (vCombo ? '<button type="button" class="sku-type-tag combo" data-action="combo" data-id="' + v.id + '">组合</button>' : '') + renderAuditBadge(getRowAuditStatus(v), v.auditRejectReason) + '</div></td>'
          + '<td><span class="v2-name-text" title="' + escapeHtml(v.name) + '">' + escapeHtml(v.name) + '</span></td>'
          + '<td>' + (v.country ? '<span class="v2-country-tag">' + escapeHtml(v.country) + '</span>' : '<span class="v2-muted">—</span>') + '</td>'
          + '<td>' + escapeHtml(v.unit || '—') + '</td>'
          + '<td><span class="status ' + salesStatusClass(v.salesStatus || '常规') + '">' + escapeHtml(v.salesStatus || '常规') + '</span></td>'
          + '<td>' + renderSkuActionPills(v) + '</td>'
          + '</tr>';
      }).join('');
      return mainRow + '<tr class="spu-variants-row"><td colspan="' + totalCols + '"><div class="spu-variants-panel"><div class="spu-variants-card"><table class="spu-variants-subtable"><thead><tr><th style="width:58px">图片</th><th style="width:206px"><span class="v2-th-inner"><span>SKU</span><button type="button" class="v2-th-copy-btn" data-copy-spu-variants="' + escapeHtml(spu.code) + '" title="复制该 SPU 下全部 SKU" aria-label="复制 SKU">' + V2_COPY_SVG + '</button></span></th><th>品名</th><th style="width:76px">国家</th><th style="width:64px">单位</th><th style="width:88px">销售状态</th><th style="width:256px">操作</th></tr></thead><tbody>' + subRows + '</tbody></table></div></div></td></tr>';
    }).join('');
    syncStickyOffsets();
  }
  function render() {
    var spuEntries = getFilteredSpus();
    document.querySelectorAll('[data-list-view]').forEach(function (btn) {
      var active = btn.getAttribute('data-list-view') === currentListView;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (currentListView === 'spu') {
      if (count) count.textContent = '共 ' + spuEntries.length + ' 个 SPU（含 ' + filtered.filter(function (r) { return r.relatedSpu && r.relatedSpu !== '—'; }).length + ' 个单品 SKU）';
      empty.hidden = spuEntries.length > 0;
      renderSpuView(spuEntries);
    } else {
      if (count) count.textContent = '共 ' + filtered.length + ' 条';
      empty.hidden = filtered.length > 0;
      renderSkuView();
    }
    var selCount = document.querySelector('#selectedCount');
    if (selCount) {
      selCount.hidden = currentListView === 'spu';
      selCount.textContent = '已选 ' + selected.size + ' 项';
    }
    var isSpu = currentListView === 'spu';
    var pushMenuEl = document.querySelector('#pushButton') && document.querySelector('#pushButton').closest('.push-menu');
    var pushRecordsEl = document.querySelector('#pushRecordsButton');
    var kindSwitcherEl = document.querySelector('.product-kind-switcher');
    var addComboEl = document.querySelector('#addComboButton');
    var batchEl = document.querySelector('#batchButton');
    var auditToolbarEl = document.querySelector('#auditButton');
    var submitAuditToolbarEl = document.querySelector('#submitAuditButton');
    if (pushMenuEl) pushMenuEl.hidden = isSpu;
    if (pushRecordsEl) pushRecordsEl.hidden = isSpu;
    if (kindSwitcherEl) kindSwitcherEl.hidden = isSpu;
    if (addComboEl) addComboEl.hidden = isSpu;
    if (batchEl) batchEl.hidden = isSpu;
    if (auditToolbarEl) auditToolbarEl.hidden = isSpu;
    if (submitAuditToolbarEl) submitAuditToolbarEl.hidden = isSpu;
    var pendingTotal = products.filter(function (p) { return getRowAuditStatus(p) === '待审核'; }).length;
    var auditBadgeEl = document.querySelector('#auditPendingBadge');
    if (auditBadgeEl) {
      auditBadgeEl.hidden = pendingTotal <= 0;
      auditBadgeEl.textContent = String(pendingTotal);
    }
    var pendingPillEl = document.querySelector('#pendingAuditPill');
    var pendingCountEl = document.querySelector('#pendingAuditCount');
    var curAuditFilter = (document.querySelector('#auditStatusFilter') && document.querySelector('#auditStatusFilter').value) || '';
    if (pendingPillEl) {
      pendingPillEl.hidden = pendingTotal <= 0;
      pendingPillEl.classList.toggle('is-active', curAuditFilter === '待审核');
      if (pendingCountEl) pendingCountEl.textContent = String(pendingTotal);
    }
    var skuOnlyQueryIds = ['#colorFilter', '#sizeFilter', '#specialTagFilter', '#productType', '#salesPlatformFilter', '#supplierFilter', '#certTypeFilter', '#certStatusFilter', '#fitTypeMulti', '#salesStatus', '#logisticsMulti', '#remarkQuery', '#enabledStatus', '#pushedEchang', '#pushedLingxing'];
    skuOnlyQueryIds.forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var wrap = el.closest('.custom-select') || el;
      wrap.hidden = isSpu;
    });
    var searchTypeEl = document.querySelector('#skuSearchType');
    if (searchTypeEl) {
      var spuHiddenTypes = ['lingxingSku', 'identificationCode'];
      Array.prototype.forEach.call(searchTypeEl.options, function (opt, idx) {
        var hideOpt = isSpu && spuHiddenTypes.indexOf(opt.value) > -1;
        opt.hidden = hideOpt;
        opt.disabled = hideOpt;
        var menu = searchTypeEl._customSelectMenu;
        if (menu) {
          var btn = menu.querySelector('.custom-select-option[data-index="' + idx + '"]');
          if (btn) btn.hidden = hideOpt;
        }
      });
      if (isSpu && spuHiddenTypes.indexOf(searchTypeEl.value) > -1) {
        searchTypeEl.value = 'relatedSpu';
        searchTypeEl.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    var nameInput = document.querySelector('#productNameQuery');
    if (nameInput) nameInput.placeholder = isSpu ? 'SPU 名称' : '品名';
    if (typeof layoutQuery === 'function') layoutQuery();
  }
  function split(v) { return v.split(/[\s,，、;；]+/).map(function (x) { return x.trim().toLowerCase(); }).filter(Boolean); }
  var CATEGORY_TREE = [
    { name: '电弧焊', code: 'DH', children: [
      { name: 'MIG', children: ['AC系列', 'PRO系列', '全渠道定制'] },
      { name: 'TIG', children: ['ACDC系列', '常规系列'] },
      { name: 'MMA', children: ['便携系列', '工业系列'] },
      { name: 'CUT', children: ['常规系列', 'PRO系列'] },
      { name: '焊配', children: ['焊枪配件', '焊把线', '气体配件', '导电嘴'] },
      { name: '焊材', children: ['MIG焊丝', 'TIG焊丝', '焊条'] },
      { name: '焊帽', children: ['自动变光', '棉质焊帽', '阻燃焊帽'] },
      { name: '焊接防护', children: ['焊接手套', '焊接服', '防护面罩'] }
    ] },
    { name: '激光焊', code: 'JG', children: [
      { name: '手持激光焊', children: ['风冷系列', '水冷系列'] },
      { name: '激光配件', children: ['保护镜片', '铜嘴'] }
    ] },
    { name: '通用工具', code: 'GJ', children: [
      { name: '电动工具', children: ['角磨机', '冲击钻'] },
      { name: '手动工具', children: ['焊工钳', '敲渣锤'] }
    ] },
    { name: '通用物料', code: 'WL', children: [
      { name: '包材辅料', children: ['纸箱', '彩盒', '说明书'] }
    ] },
    { name: '汽修汽配', code: 'QX', children: [
      { name: '车身修复', children: ['介子机', '整形拉锤'] }
    ] }
  ];
  var cascaderState = { l1: '', l2: '', l3: '', draftL1: '', draftL2: '', draftL3: '' };
  function updateCascaderTrigger() {
    var textEl = document.querySelector('#categoryCascaderText');
    var clearEl = document.querySelector('#categoryCascaderClear');
    var path = [cascaderState.l1, cascaderState.l2, cascaderState.l3].filter(Boolean).join(' / ');
    if (textEl) {
      textEl.textContent = path || '产品类目';
      textEl.classList.toggle('is-placeholder', !path);
      textEl.title = path || '产品类目';
    }
    if (clearEl) clearEl.hidden = !path;
  }
  function renderCascaderLists() {
    var l1El = document.querySelector('#casList1'), l2El = document.querySelector('#casList2'), l3El = document.querySelector('#casList3'), prevEl = document.querySelector('#casPreviewPath');
    if (!l1El || !l2El || !l3El) return;
    l1El.innerHTML = CATEGORY_TREE.map(function (n1) {
      var act = n1.name === cascaderState.draftL1 ? ' is-active' : '';
      return '<button type="button" class="cat-cascader-opt' + act + '" data-cas-l1="' + escapeHtml(n1.name) + '"><span>' + escapeHtml(n1.name) + '</span><em>›</em></button>';
    }).join('');
    var node1 = CATEGORY_TREE.find(function (n) { return n.name === cascaderState.draftL1; });
    var l2List = node1 ? node1.children : [];
    l2El.innerHTML = l2List.length
      ? l2List.map(function (n2) {
          var act = n2.name === cascaderState.draftL2 ? ' is-active' : '';
          return '<button type="button" class="cat-cascader-opt' + act + '" data-cas-l2="' + escapeHtml(n2.name) + '"><span>' + escapeHtml(n2.name) + '</span><em>›</em></button>';
        }).join('')
      : '<div class="cat-cascader-empty">请先选择一级类目</div>';
    var node2 = l2List.find(function (n) { return n.name === cascaderState.draftL2; });
    var l3List = node2 ? node2.children : [];
    l3El.innerHTML = l3List.length
      ? l3List.map(function (n3) {
          var act = n3 === cascaderState.draftL3 ? ' is-active' : '';
          return '<button type="button" class="cat-cascader-opt' + act + '" data-cas-l3="' + escapeHtml(n3) + '"><span>' + escapeHtml(n3) + '</span></button>';
        }).join('')
      : '<div class="cat-cascader-empty">' + (node1 ? '请选择二级类目' : '—') + '</div>';
    if (prevEl) {
      var dp = [cascaderState.draftL1, cascaderState.draftL2, cascaderState.draftL3].filter(Boolean).join(' / ');
      prevEl.innerHTML = dp ? ('已选：<b>' + escapeHtml(dp) + '</b>') : '可选择任意层级后点击确定';
    }
  }
  function setupCategoryCascader() {
    var root = document.querySelector('#categoryCascader'), trigger = document.querySelector('#categoryCascaderTrigger'), panel = document.querySelector('#categoryCascaderPanel');
    if (!root || !trigger || !panel) return;
    function closePanel() { panel.hidden = true; root.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); }
    function openPanel() {
      cascaderState.draftL1 = cascaderState.l1;
      cascaderState.draftL2 = cascaderState.l2;
      cascaderState.draftL3 = cascaderState.l3;
      renderCascaderLists();
      panel.hidden = false;
      root.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
    trigger.addEventListener('click', function (e) {
      if (e.target.closest('#categoryCascaderClear')) {
        e.stopPropagation();
        cascaderState.l1 = cascaderState.l2 = cascaderState.l3 = '';
        cascaderState.draftL1 = cascaderState.draftL2 = cascaderState.draftL3 = '';
        updateCascaderTrigger();
        closePanel();
        search();
        return;
      }
      e.stopPropagation();
      if (panel.hidden) openPanel(); else closePanel();
    });
    panel.addEventListener('click', function (e) {
      e.stopPropagation();
      var b1 = e.target.closest('[data-cas-l1]');
      if (b1) { cascaderState.draftL1 = b1.getAttribute('data-cas-l1'); cascaderState.draftL2 = ''; cascaderState.draftL3 = ''; renderCascaderLists(); return; }
      var b2 = e.target.closest('[data-cas-l2]');
      if (b2) { cascaderState.draftL2 = b2.getAttribute('data-cas-l2'); cascaderState.draftL3 = ''; renderCascaderLists(); return; }
      var b3 = e.target.closest('[data-cas-l3]');
      if (b3) {
        cascaderState.draftL3 = b3.getAttribute('data-cas-l3');
        cascaderState.l1 = cascaderState.draftL1;
        cascaderState.l2 = cascaderState.draftL2;
        cascaderState.l3 = cascaderState.draftL3;
        updateCascaderTrigger();
        closePanel();
        return;
      }
      if (e.target.closest('#casClearBtn')) {
        cascaderState.l1 = cascaderState.l2 = cascaderState.l3 = '';
        cascaderState.draftL1 = cascaderState.draftL2 = cascaderState.draftL3 = '';
        updateCascaderTrigger();
        renderCascaderLists();
        return;
      }
      if (e.target.closest('#casConfirmBtn')) {
        cascaderState.l1 = cascaderState.draftL1;
        cascaderState.l2 = cascaderState.draftL2;
        cascaderState.l3 = cascaderState.draftL3;
        updateCascaderTrigger();
        closePanel();
      }
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('#categoryCascader')) closePanel(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) closePanel(); });
    updateCascaderTrigger();
  }
  var datePicker = document.querySelector('#productDatePicker');
  if (datePicker) datePicker.hidden = true;
  function formatDateLabel(value) { if (!value) return ''; return String(value).slice(0, 10); }
  function updateDateLabel(target) { var input = document.querySelector('#' + target), trigger = document.querySelector('#' + target + 'Trigger'); if (trigger) trigger.querySelector('span').textContent = input && input.value ? formatDateLabel(input.value) : (target === 'startDate' ? '开始日期' : '结束日期'); }
  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-date-target]');
    if (trigger && window.UIKit && typeof window.UIKit.openDateRangePicker === 'function') {
      event.preventDefault();
      event.stopPropagation();
      var startInput = document.querySelector('#startDate'), endInput = document.querySelector('#endDate'), host = trigger.closest('.date-field') || trigger;
      window.UIKit.openDateRangePicker({
        anchor: host,
        start: startInput ? startInput.value : '',
        end: endInput ? endInput.value : '',
        onSelect: function (startVal, endVal) {
          if (startInput) startInput.value = startVal;
          if (endInput) endInput.value = endVal;
          updateDateLabel('startDate');
          updateDateLabel('endDate');
        }
      });
    }
  });
  function syncSkuQueryPlaceholder() { var type = document.querySelector('#skuSearchType').value, placeholder = { sku: '请输入 SKU，支持多个，用逗号或空格隔开', lingxingSku: '请输入领星 SKU，支持多个，用逗号或空格隔开', relatedSpu: '请输入 SPU，支持多个，用逗号或空格隔开', model: '请输入型号，支持多个，用逗号或空格隔开', identificationCode: '请输入识别码，支持多个，用逗号或空格隔开' }; document.querySelector('#keyword').placeholder = placeholder[type] || placeholder.sku; }
  function setupQueryMultis() { queryMultiControls.fitTypes = window.createUiMultiSelect({ root: '#fitTypeMulti', options: ['普货', '配件', '耗材&辅料'], values: queryMultiState.fitTypes, placeholder: '配货类型', onChange: function (values) { queryMultiState.fitTypes = values; } }); queryMultiControls.logistics = window.createUiMultiSelect({ root: '#logisticsMulti', options: ['普货', '含电', '纯电', '液体', '粉末', '膏体', '带磁', '纺织品', '木质'], values: queryMultiState.logistics, placeholder: '物流属性', onChange: function (values) { queryMultiState.logistics = values; } }); }
  function resetQueryMultis() { queryMultiControls.fitTypes.setValues([]); queryMultiControls.logistics.setValues([]); }
  var currentKindFilter = '';
  function search() {
    var terms = split(document.querySelector('#keyword').value),
      searchType = document.querySelector('#skuSearchType').value,
      productName = String(document.querySelector('#productNameQuery').value || '').trim().toLowerCase(),
      remarkQuery = String(document.querySelector('#remarkQuery').value || '').trim().toLowerCase(),
      category1 = cascaderState.l1,
      category2 = cascaderState.l2,
      category3 = cascaderState.l3,
      brandVal = (document.querySelector('#brandFilter') && document.querySelector('#brandFilter').value) || '',
      countryVal = (document.querySelector('#countryFilter') && document.querySelector('#countryFilter').value) || '',
      salesPlatformVal = (document.querySelector('#salesPlatformFilter') && document.querySelector('#salesPlatformFilter').value) || '',
      supplierVal = (document.querySelector('#supplierFilter') && document.querySelector('#supplierFilter').value) || '',
      certTypeVal = (document.querySelector('#certTypeFilter') && document.querySelector('#certTypeFilter').value) || '',
      certStatusVal = (document.querySelector('#certStatusFilter') && document.querySelector('#certStatusFilter').value) || '',
      colorVal = (document.querySelector('#colorFilter') && document.querySelector('#colorFilter').value) || '',
      sizeVal = (document.querySelector('#sizeFilter') && document.querySelector('#sizeFilter').value) || '',
      specialVal = (document.querySelector('#specialTagFilter') && document.querySelector('#specialTagFilter').value) || '',
      productType = (document.querySelector('#productType') && document.querySelector('#productType').value) || '',
      salesStatus = document.querySelector('#salesStatus').value,
      auditStatusVal = (document.querySelector('#auditStatusFilter') && document.querySelector('#auditStatusFilter').value) || '',
      owner = document.querySelector('#owner').value,
      enabledStatus = (document.querySelector('#enabledStatus') && document.querySelector('#enabledStatus').value) || '',
      creator = document.querySelector('#creator').value,
      pushedEchang = document.querySelector('#pushedEchang').value,
      pushedLingxing = document.querySelector('#pushedLingxing').value,
      fitTypes = queryMultiState.fitTypes,
      logistics = queryMultiState.logistics,
      timeType = document.querySelector('#auditTimeType').value,
      start = document.querySelector('#startDate').value,
      end = document.querySelector('#endDate').value;
    filtered = products.filter(function (row) {
      var date = String(row[timeType] || '').slice(0, 10),
        searchable = String(row[searchType] || '').toLowerCase(),
        names = (String(row.name || '') + ' ' + String(row.englishName || '')).toLowerCase(),
        combo = isComboProduct(row),
        isEnabled = row.enabled !== false;
      return (!terms.length || terms.some(function (term) { return searchable.indexOf(term) > -1; }))
        && (!productName || names.indexOf(productName) > -1)
        && (!remarkQuery || String(row.remark || '').toLowerCase().indexOf(remarkQuery) > -1)
        && (!category1 || row.category1 === category1)
        && (!category2 || row.category2 === category2)
        && (!category3 || row.category3 === category3)
        && (!brandVal || row.brand === brandVal)
        && (!countryVal || row.country === countryVal)
        && (!salesPlatformVal || (Array.isArray(row.salesPlatforms) && row.salesPlatforms.indexOf(salesPlatformVal) > -1))
        && (!supplierVal || row.supplier === supplierVal || (Array.isArray(row.purchaseSuppliers) && row.purchaseSuppliers.some(function (ps) { return ps && ps.name === supplierVal; })))
        && (!certTypeVal || (Array.isArray(row.certifications) && row.certifications.some(function (ct) { return ct && ct.type === certTypeVal; })))
        && (!certStatusVal || (Array.isArray(row.certifications) && row.certifications.some(function (ct) { return ct && ct.status === certStatusVal; })))
        && (!colorVal || row.color === colorVal)
        && (!sizeVal || row.size === sizeVal)
        && (!specialVal || row.specialTag === specialVal)
        && (!productType || row.productType === productType)
        && (currentListView === 'spu' || !currentKindFilter || (currentKindFilter === '组合品' ? combo : !combo))
        && (!fitTypes.length || fitTypes.indexOf(row.fitType) > -1)
        && (!salesStatus || row.salesStatus === salesStatus)
        && (!auditStatusVal || getRowAuditStatus(row) === auditStatusVal)
        && (!owner || row.owner === owner)
        && (!enabledStatus || (enabledStatus === 'enabled' ? isEnabled : !isEnabled))
        && (!creator || row.creator === creator)
        && (!pushedEchang || (pushedEchang === 'yes' ? Boolean(row.pushedEchang) : !row.pushedEchang))
        && (!pushedLingxing || (pushedLingxing === 'yes' ? Boolean(row.pushedLingxing) : !row.pushedLingxing))
        && (!logistics.length || logistics.indexOf(row.logistics) > -1)
        && (!start || date >= start)
        && (!end || date <= end);
    });
    selected.clear();
    render();
  }
  function openModal(row, options) {
    var readOnly = Boolean(options && options.readOnly);
    var copyMode = Boolean(options && options.copy);
    var boundSpu = options && options.spu ? options.spu : null;
    var copySourceSku = copyMode && row ? row.sku : '';
    editing = copyMode ? null : (row || null);
    var product;
    if (copyMode && row) { product = Object.assign({}, row); product.sku = ''; }
    else { product = row || { sku: '', barcode: '', name: '', specification: '', status: '可售', logistics: '普货', supplier: '', price: '—', createdAt: '', icon: '◈', productType: '单品', comboItems: [], country: 'GL' }; }
    if (boundSpu && !row) { product.relatedSpu = boundSpu.code; product.brand = boundSpu.brand; product.category1 = boundSpu.category1; product.category2 = boundSpu.category2; product.category3 = boundSpu.category3; product.model = boundSpu.model || ''; }
    var mask = document.createElement('div');
    mask.className = 'sku-editor-mask';
    var comboRows = Array.isArray(product.comboItems) ? product.comboItems.map(function (item) { return { sku: item.sku || '', quantity: item.quantity || 1 }; }) : [];
    var clearanceRows = Array.isArray(product.clearanceFees) ? product.clearanceFees.map(function (item) { return { country: String(item.country || ''), hsCode: String(item.hsCode || ''), unitPrice: String(item.unitPrice || ''), currency: item.currency || 'CNY', taxRate: String(item.taxRate || ''), remark: String(item.remark || '') }; }).filter(function (item) { return item.country; }) : [];
    function comboProduct(sku) { return products.find(function (item) { return item.sku === sku; }); }
    function productThumbMarkup(item) { return '<span class="combo-picker-thumb product-placeholder" aria-label="暂无产品图片"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="2"></rect><circle cx="8.5" cy="9" r="1.4"></circle><path d="m5.5 17 4.2-4 2.8 2.4 2.1-2 3.9 3.6"></path></svg></span>'; }
    function productCategory(item) { return (item && item.category1 ? item.category1 : '—') + ' / ' + (item && item.category2 ? item.category2 : '—'); }
    function productBrand(item) { return item && item.brand ? item.brand : '—'; }
    function renderComboRows() {
      var tbody = mask.querySelector('[data-combo-rows]'), empty = mask.querySelector('[data-combo-empty]');
      if (!tbody) return;
      tbody.innerHTML = comboRows.map(function (item, index) { var child = comboProduct(item.sku); return '<tr data-combo-index="' + index + '"><td>' + (index + 1) + '</td><td><div class="combo-child-product">' + (child ? productThumbMarkup(child) : '<span class="combo-child-empty">请选择子 SKU</span>') + (child ? '<div><b>' + escapeHtml(child.sku) + '</b><small>' + escapeHtml(child.name) + '</small></div>' : '') + '</div></td><td>' + escapeHtml(child ? productCategory(child) : '—') + '</td><td>' + escapeHtml(productBrand(child)) + '</td><td>' + escapeHtml(child ? child.model : '—') + '</td><td><span class="status ' + salesStatusClass(child ? child.salesStatus : '') + '">' + escapeHtml(child ? child.salesStatus : '—') + '</span></td><td>' + escapeHtml(child ? child.unit : '—') + '</td><td><input data-combo-field="quantity" type="number" min="1" step="1" value="' + escapeHtml(item.quantity || 1) + '" aria-label="子 SKU 数量"></td><td><button type="button" class="link danger-link combo-remove-button" data-combo-remove="' + index + '">移除</button></td></tr>'; }).join('');
      if (empty) empty.hidden = comboRows.length > 0;
    }
    function openComboPicker() {
      var pickerMask = document.createElement('div'), selectedSku = '';
      pickerMask.className = 'combo-picker-mask';
      pickerMask.innerHTML = '<section class="combo-picker-dialog" role="dialog" aria-modal="true" aria-label="选择子 SKU"><header class="combo-picker-header"><div><h3>选择子 SKU</h3><span>请选择要加入组合 SKU 的子 SKU</span></div><button type="button" class="combo-picker-close" data-combo-picker-close aria-label="关闭">×</button></header><div class="combo-picker-body"><div class="combo-picker-search"><label for="comboPickerSearch">SKU</label><input id="comboPickerSearch" data-combo-picker-search placeholder="请输入 SKU 编码查询"><button type="button" class="button primary" data-combo-picker-query>查询</button><button type="button" class="button" data-combo-picker-reset>重置</button></div><div class="combo-picker-table"><div class="combo-picker-table-head"><span>SKU</span><span>产品名称</span><span>产品类目</span><span>品牌</span><span>型号</span><span>销售状态</span><span>单位</span></div><div data-combo-picker-rows></div><div class="combo-picker-empty" data-combo-picker-empty hidden>暂无匹配的 SKU</div></div></div><footer class="combo-picker-footer"><button type="button" class="button" data-combo-picker-cancel>取消</button><button type="button" class="button primary" data-combo-picker-confirm>确定</button></footer></section>';
      mask.appendChild(pickerMask);
      var searchInput = pickerMask.querySelector('[data-combo-picker-search]'), activeQuery = '';
      function renderPickerRows() {
        var query = activeQuery, used = comboRows.map(function (item) { return item.sku; });
        var available = products.filter(function (item) { return (!row || item.id !== row.id) && used.indexOf(item.sku) === -1 && (!query || item.sku.toLowerCase().indexOf(query) > -1); });
        var rows = available.map(function (item) { return '<button type="button" class="combo-picker-row ' + (item.sku === selectedSku ? 'is-selected' : '') + '" data-picker-sku="' + escapeHtml(item.sku) + '"><span class="combo-picker-sku">' + escapeHtml(item.sku) + '</span><span class="combo-picker-name">' + productThumbMarkup(item) + '<b>' + escapeHtml(item.name) + '</b></span><span class="combo-picker-cell" title="' + escapeHtml(productCategory(item)) + '">' + escapeHtml(productCategory(item)) + '</span><span class="combo-picker-cell">' + escapeHtml(productBrand(item)) + '</span><span class="combo-picker-cell">' + escapeHtml(item.model || '—') + '</span><span class="combo-picker-cell"><span class="status ' + salesStatusClass(item.salesStatus || '') + '">' + escapeHtml(item.salesStatus || '—') + '</span></span><span class="combo-picker-cell">' + escapeHtml(item.unit || '—') + '</span></button>'; }).join('');
        pickerMask.querySelector('[data-combo-picker-rows]').innerHTML = rows;
        pickerMask.querySelector('[data-combo-picker-empty]').hidden = available.length > 0;
      }
      pickerMask.addEventListener('keydown', function (event) { if (event.target === searchInput && event.key === 'Enter') { activeQuery = String(searchInput.value || '').trim().toLowerCase(); renderPickerRows(); } });
      pickerMask.addEventListener('click', function (event) {
        if (event.target === pickerMask || event.target.closest('[data-combo-picker-close]') || event.target.closest('[data-combo-picker-cancel]')) { pickerMask.remove(); return; }
        var choice = event.target.closest('[data-picker-sku]');
        if (choice) { selectedSku = choice.dataset.pickerSku; renderPickerRows(); return; }
        if (event.target.closest('[data-combo-picker-query]')) { activeQuery = String(searchInput.value || '').trim().toLowerCase(); renderPickerRows(); return; }
        if (event.target.closest('[data-combo-picker-reset]')) { searchInput.value = ''; activeQuery = ''; renderPickerRows(); return; }
        if (event.target.closest('[data-combo-picker-confirm]')) { if (!selectedSku) { toast('请选择一个子 SKU'); return; } comboRows.push({ sku: selectedSku, quantity: 1 }); pickerMask.remove(); renderComboRows(); }
      });
      renderPickerRows();
      searchInput.focus();
    }
    function setComboVisibility(show){var section=mask.querySelector('[data-combo-section]');if(section)section.hidden=!show;}
    var copyOriginSku=copyMode?copySourceSku:(product.copySourceSku||''),editorSpuCode=String(product.relatedSpu||'').trim(),editorVariantCount=editorSpuCode&&editorSpuCode!=='—'?spuVariants(editorSpuCode).filter(function(item){return !row||item.id!==row.id;}).length:0,editorSubtitle=(product.name||'请完善产品基础信息')+(editorSpuCode&&editorSpuCode!=='—'?'　·　'+spuLabel(editorSpuCode)+(editorVariantCount?'（同 SPU 已有 '+editorVariantCount+' 个变体）':''):'')+(copyOriginSku?'　·　复制自 '+copyOriginSku:''),clearanceBatchActions='<div class="batch-fill__actions"><button type="button" class="ui-batch-fill-button" data-batch-cancel>取消</button><button type="button" class="ui-batch-fill-button ui-batch-fill-button--primary" data-batch-confirm>确认</button></div>',clearanceFeeBlock='<div class="clearance-fee-block"><div class="clearance-fee-head"><h3>清关费用</h3></div><div class="clearance-table-wrap"><table class="clearance-table"><thead><tr><th>序号</th><th>国家</th><th>清关 HS CODE<button type="button" class="batch-fill-trigger" data-clearance-batch="hsCode">批量</button><div class="ui-batch-fill-popover" data-clearance-batch-panel="hsCode" hidden><div class="batch-fill"><div class="ui-batch-fill-control"><input data-batch-value inputmode="numeric" maxlength="10" placeholder="请输入 HS CODE"></div>'+clearanceBatchActions+'</div></div></th><th>清关单价<button type="button" class="batch-fill-trigger" data-clearance-batch="unitPrice">批量</button><div class="ui-batch-fill-popover" data-clearance-batch-panel="unitPrice" hidden><div class="batch-fill"><div class="ui-batch-fill-control"><input data-batch-value inputmode="decimal" placeholder="请输入金额"><select data-batch-currency>'+clearanceCurrencies.map(function(item){return '<option value="'+item+'"'+(item==='CNY'?' selected':'')+'>'+item+'</option>';}).join('')+'</select></div>'+clearanceBatchActions+'</div></div></th><th>清关税率<button type="button" class="batch-fill-trigger" data-clearance-batch="taxRate">批量</button><div class="ui-batch-fill-popover" data-clearance-batch-panel="taxRate" hidden><div class="batch-fill"><div class="ui-batch-fill-control"><input data-batch-value inputmode="decimal" placeholder="请输入税率"><span>%</span></div>'+clearanceBatchActions+'</div></div></th><th>备注</th><th>操作</th></tr></thead><tbody data-clearance-rows></tbody></table><div class="clearance-add-row"><button type="button" class="clearance-add-button" data-clearance-add aria-label="添加国家">＋</button><span class="clearance-add-text">添加国家</span></div></div></div>';
    mask.innerHTML='<section class="sku-editor" role="dialog" aria-modal="true" aria-label="SKU 信息">'
      +'<header class="sku-editor-head"><div class="editor-product"><span class="editor-thumb">'+product.icon+'</span><div><h1>SKU信息 <b>'+ (product.sku||'新建 SKU') +'</b></h1><p title="'+escapeHtml(editorSubtitle)+'">'+escapeHtml(editorSubtitle)+'</p></div></div><button class="editor-x" type="button" data-editor-close aria-label="关闭">×</button></header>'
      +'<div class="sku-editor-body"><main class="editor-content">'
      +'<section id="basic" class="editor-section"><h2>基本信息</h2><div class="editor-grid"><label class="required"><i class="required-mark">*</i>SPU<input data-field="relatedSpu" value="'+escapeHtml(product.relatedSpu||'')+'" placeholder="请先选择或新建 SPU" readonly></label><label class="required"><i class="required-mark">*</i>SKU<input data-field="sku" value="'+escapeHtml(product.sku||'')+'" placeholder="保存时按规则自动生成" readonly></label><label class="required"><i class="required-mark">*</i>品名（中文）<input data-field="name" value="'+escapeHtml(product.name)+'"></label><label>品名（英文）<input data-field="englishName" value="'+escapeHtml(product.englishName||'')+'" placeholder="请输入英文品名" inputmode="latin"></label><label class="required"><i class="required-mark">*</i>产品类型<select data-field="productType"><option '+(product.productType==='单品'||!product.productType?'selected':'')+'>单品</option><option '+(product.productType==='组合品'?'selected':'')+'>组合品</option></select></label><label class="required"><i class="required-mark">*</i>配货类型<select data-field="fitType"><option value="">请选择配货类型</option><option value="普货" '+(product.fitType==='普货'?'selected':'')+'>普货</option><option value="配件" '+(product.fitType==='配件'?'selected':'')+'>配件</option><option value="耗材&辅料" '+(product.fitType==='耗材&辅料'?'selected':'')+'>耗材&辅料</option></select></label><label>型号<input data-field="model" value="'+escapeHtml(product.model||'')+'" placeholder="沿用供应商型号或自动生成"></label><label>国家<select data-field="country">'+SKU_COUNTRY_CODES.map(function(c){return '<option value="'+c.code+'"'+(String(product.country||'GL')===c.code?' selected':'')+'>'+c.name+' ('+c.code+')</option>';}).join('')+'</select></label><label>颜色<input data-field="color" value="'+escapeHtml(product.color||'')+'" placeholder="不进编码，仅作属性"></label><label>尺码<input data-field="size" value="'+escapeHtml(product.size||'')+'" placeholder="不进编码，仅作属性"></label><label>识别码<input data-field="identificationCode" value="'+escapeHtml(product.identificationCode||'')+'" placeholder="请输入识别码"></label><label>产品系列<input data-field="productSeries" value="'+escapeHtml(product.productSeries||'')+'" placeholder="请输入产品系列"></label><label class="required"><i class="required-mark">*</i>品牌<input data-field="brand" value="'+escapeHtml(product.brand||'')+'" placeholder="请选择品牌"></label><label>新品/老品<select data-field="newness"><option value="">请选择新品/老品</option><option value="新品" '+(product.newness==='新品'?'selected':'')+'>新品</option><option value="老品" '+(product.newness==='老品'?'selected':'')+'>老品</option><option value="待识别" '+(product.newness==='待识别'?'selected':'')+'>待识别</option></select></label><label>销售状态<select data-field="salesStatus"><option '+(product.salesStatus==='新品'?'selected':'')+'>新品</option><option '+(product.salesStatus==='常规'||!product.salesStatus?'selected':'')+'>常规</option><option '+(product.salesStatus==='在售'?'selected':'')+'>在售</option><option '+(product.salesStatus==='清仓'?'selected':'')+'>清仓</option><option '+(product.salesStatus==='停售'?'selected':'')+'>停售</option><option '+(product.salesStatus==='未上市'?'selected':'')+'>未上市</option></select></label><label class="required"><i class="required-mark">*</i>一级类别<input data-field="category1" value="'+escapeHtml(product.category1||'')+'" placeholder="请输入一级类别"></label><label class="required"><i class="required-mark">*</i>二级类别<input data-field="category2" value="'+escapeHtml(product.category2||'')+'" placeholder="请输入二级类别"></label><label class="required"><i class="required-mark">*</i>单位<input data-field="unit" value="'+escapeHtml(product.unit||'')+'" placeholder="请输入单位"></label><label class="required"><i class="required-mark">*</i>产品负责人<select data-field="owner"><option '+(product.owner==='Admin'||!product.owner?'selected':'')+'>Admin</option><option '+(product.owner==='张三'?'selected':'')+'>张三</option><option '+(product.owner==='李四'?'selected':'')+'>李四</option></select></label><label class="wide editor-note-field"><span class="editor-field-label">备注</span><textarea data-field="remark" placeholder="请输入备注">'+escapeHtml(product.remark||'')+'</textarea></label></div></section>'
      +'<section id="combo" class="editor-section combo-section" data-combo-section '+(product.productType==='组合品'?'':'hidden')+'><div class="combo-panel"><div class="combo-panel-head"><h2>组合 SKU 明细</h2><button type="button" class="button primary combo-add-button" data-combo-add>＋ 新增子 SKU</button></div><div class="combo-table-wrap"><table class="combo-table"><thead><tr><th>序号</th><th>子 SKU / 产品名称</th><th>产品类目</th><th>品牌</th><th>型号</th><th>销售状态</th><th>单位</th><th>子 SKU 数量</th><th>操作</th></tr></thead><tbody data-combo-rows></tbody></table><div class="combo-empty" data-combo-empty hidden>暂无子 SKU，请点击“新增子 SKU”</div></div></div></section>'
      +'<section id="size" class="editor-section"><h2>尺寸重量</h2><div class="editor-grid editor-size-grid">'
      +'<div class="size-field required"><i class="required-mark">*</i><span class="editor-field-label">单品尺寸（长*宽*高）</span><div class="size-triple" data-size-group="single"><input data-field="singleLength" value="'+escapeHtml(product.singleLength!==undefined?product.singleLength:'32')+'" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-field="singleWidth" value="'+escapeHtml(product.singleWidth!==undefined?product.singleWidth:'18')+'" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-field="singleHeight" value="'+escapeHtml(product.singleHeight!==undefined?product.singleHeight:'26')+'" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
      +'<div class="size-field required"><i class="required-mark">*</i><span class="editor-field-label">单品净重</span><div class="size-unit-input" data-size-group="singleWeight"><input data-field="singleWeight" value="'+escapeHtml(product.singleWeight!==undefined?product.singleWeight:'0.85')+'" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
      +'<div class="size-field required"><i class="required-mark">*</i><span class="editor-field-label">包装尺寸（长*宽*高）</span><div class="size-triple" data-size-group="package"><input data-field="packageLength" value="'+escapeHtml(product.packageLength!==undefined?product.packageLength:'35')+'" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-field="packageWidth" value="'+escapeHtml(product.packageWidth!==undefined?product.packageWidth:'21')+'" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-field="packageHeight" value="'+escapeHtml(product.packageHeight!==undefined?product.packageHeight:'29')+'" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
      +'<div class="size-field required"><i class="required-mark">*</i><span class="editor-field-label">包装毛重</span><div class="size-unit-input" data-size-group="packageWeight"><input data-field="packageWeight" value="'+escapeHtml(product.packageWeight!==undefined?product.packageWeight:'0.98')+'" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
      +'<div class="size-field"><span class="editor-field-label">箱规尺寸（长*宽*高）</span><div class="size-triple"><input data-field="cartonLength" value="'+escapeHtml(product.cartonLength!==undefined?product.cartonLength:'35')+'" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-field="cartonWidth" value="'+escapeHtml(product.cartonWidth!==undefined?product.cartonWidth:'21')+'" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-field="cartonHeight" value="'+escapeHtml(product.cartonHeight!==undefined?product.cartonHeight:'29')+'" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
      +'<div class="size-field required"><i class="required-mark">*</i><span class="editor-field-label">箱规数量</span><div class="size-unit-input" data-size-group="cartonQuantity"><input data-field="cartonQuantity" value="'+escapeHtml(product.cartonQuantity!==undefined?product.cartonQuantity:'1')+'" placeholder="请输入" inputmode="numeric"><span class="size-unit">pcs</span></div></div>'
      +'</div></section>'
      +'<section id="logistics" class="editor-section"><h2>物流报关清关</h2><div class="editor-grid"><label>HS code<input data-field="hsCode" value="'+escapeHtml(String(product.hsCode||'85153900').replace(/\\D/g,''))+'" inputmode="numeric" pattern="[0-9]*" maxlength="10"></label><label class="required"><i class="required-mark">*</i>申报价值<input data-field="declarationValue" type="number" min="0" step="0.01" inputmode="decimal" value="'+escapeHtml(product.declarationValue||'')+'" placeholder="请输入申报价值"></label><label>申报中文名<input data-field="declareNameCn" value="'+escapeHtml(product.declareNameCn||product.name||'')+'"></label><label>申报英文名<input data-field="declareNameEn" value="'+escapeHtml(product.declareNameEn||'MIG welding machine')+'"></label><label>物流属性<select data-field="logistics"><option '+(product.logistics==='普货'?'selected':'')+'>普货</option><option '+(product.logistics==='含电'?'selected':'')+'>含电</option><option '+(product.logistics==='纯电'?'selected':'')+'>纯电</option><option '+(product.logistics==='液体'?'selected':'')+'>液体</option><option '+(product.logistics==='粉末'?'selected':'')+'>粉末</option><option '+(product.logistics==='膏体'?'selected':'')+'>膏体</option><option '+(product.logistics==='带磁'?'selected':'')+'>带磁</option><option '+(product.logistics==='纺织品'?'selected':'')+'>纺织品</option><option '+(product.logistics==='木质'?'selected':'')+'>木质</option></select></label></div>'+clearanceFeeBlock+'</section>'
      +'<section id="purchase" class="editor-section"><div class="purchase-info-title"><h2><i class="required-mark">*</i>采购信息</h2><button type="button" class="button primary purchase-add-button" data-purchase-add>＋ 新增采购</button></div><div class="purchase-info-table-wrap"><table class="editor-purchase-table"><thead><tr><th>供应商编码</th><th><i class="required-mark">*</i>供应商名称</th><th>代采供应商<span class="ui-help-icon" tabindex="0" role="img" aria-label="通过代采方（如精密）采购时，实际供货的源头供应商，用于核对与更新产品资料。" data-tooltip="通过代采方（如精密）采购时，实际供货的源头供应商，用于核对与更新产品资料。">?</span></th><th>供应商料号</th><th>采购周期（天数）</th><th>最小起订量</th><th>采购员</th><th>操作</th></tr></thead><tbody data-purchase-rows></tbody></table></div></section>'
      +'<section id="materials" class="editor-section"><h2>关联辅料</h2><div class="material-table-wrap"><table class="editor-material-table"><thead><tr><th>序号</th><th>辅料品名 / 辅料SKU</th><th>单位成本（¥）</th><th>辅料比例 <span class="material-help">i</span></th><th>备注</th><th>操作</th></tr></thead><tbody data-material-rows></tbody><tfoot><tr><td colspan="6"><strong>总计</strong><span>成本（¥）：<b data-material-total>0.0000</b></span></td></tr></tfoot></table></div></section>'
      +'<section id="media" class="editor-section"><h2>图片信息</h2><div data-media-content></div></section>'
      +'</main><aside class="editor-nav" aria-label="信息导航"><button class="active" data-editor-section="basic">基本信息</button><button data-editor-section="size">尺寸重量</button><button data-editor-section="logistics">物流报关清关</button><button data-editor-section="purchase">采购信息</button><button data-editor-section="materials">关联辅料</button><button data-editor-section="media">图片信息</button></aside></div>'
      +'<footer class="sku-editor-foot"><div><button class="button" type="button" data-editor-close>关闭</button><button class="button primary" type="button" data-editor-edit '+(readOnly?'':'hidden')+'>编辑</button><button class="button primary" type="button" data-editor-save '+(readOnly?'hidden':'')+'>保存</button></div></footer></section>';
    document.body.appendChild(mask);
    var skuFieldInput = mask.querySelector('[data-field="sku"]'), spuFieldInput = mask.querySelector('[data-field="relatedSpu"]'), countryFieldInput = mask.querySelector('[data-field="country"]');
    if (spuFieldInput) spuFieldInput.classList.add('editor-readonly-input');
    if (skuFieldInput) {
      skuFieldInput.classList.add('editor-readonly-input');
      skuFieldInput.readOnly = true;
      if (!editing) skuFieldInput.value = buildSkuCode(spuFieldInput && spuFieldInput.value.trim() ? spuFieldInput.value.trim() : 'TMP', countryFieldInput ? countryFieldInput.value : 'GL');
    }
    if (!editing && countryFieldInput) {
      countryFieldInput.addEventListener('change', function () {
        if (!skuFieldInput) return;
        skuFieldInput.value = buildSkuCode(spuFieldInput && spuFieldInput.value.trim() ? spuFieldInput.value.trim() : 'TMP', countryFieldInput.value);
      });
    }
    var identificationInput = mask.querySelector('[data-field="identificationCode"]'), identificationLabel = identificationInput && identificationInput.closest('label');
    if (identificationLabel) { Array.prototype.slice.call(identificationLabel.childNodes).forEach(function (node) { if (node.nodeType === 3 && node.textContent.trim() === '识别码') identificationLabel.removeChild(node); }); var identificationTitle = document.createElement('span'); identificationTitle.className = 'editor-field-label'; identificationTitle.innerHTML = '识别码 <span class="ui-help-icon" tabindex="0" role="img" aria-label="UPC/EAN/ISBN/GTIN/IMEI/SN等" data-tooltip="UPC/EAN/ISBN/GTIN/IMEI/SN等">?</span>'; identificationLabel.insertBefore(identificationTitle, identificationInput); }
    var brandInput = mask.querySelector('[data-field="brand"]');
    if (brandInput) { var brandSelect = document.createElement('select'); brandSelect.dataset.field = 'brand'; brandSelect.dataset.customSelectAddable = 'true'; brandSelect.dataset.customSelectAddLabel = '新增品牌'; brandSelect.dataset.customSelectAddPlaceholder = '请输入品牌名称'; brandSelect.innerHTML = brandOptionsMarkup(product.brand || ''); brandInput.replaceWith(brandSelect); }
    if (window.enhanceCustomSelects) window.enhanceCustomSelects();
    renderComboRows();
    var initialSupplierMeta=findSupplierMeta(product.supplier);
    var purchaseRows=Array.isArray(product.purchaseSuppliers)&&product.purchaseSuppliers.length?product.purchaseSuppliers.filter(function(r){return r.type!=='proxy';}).map(function(row){var meta=findSupplierMeta(row.name);return {code:row.code||(meta?meta.code:''),name:row.name&&row.name!=='—'?row.name:'',proxySupplier:row.proxySupplier&&row.proxySupplier!=='—'?row.proxySupplier:'',partNo:row.partNo||'',cycle:row.cycle||'',moq:row.moq||'',buyer:row.buyer||(meta?meta.buyer:'')};}):(initialSupplierMeta?[
      {code:initialSupplierMeta.code,name:initialSupplierMeta.name,proxySupplier:product.proxySupplier&&product.proxySupplier!=='—'?product.proxySupplier:'',partNo:'GYS2365',cycle:'7',moq:'1',buyer:initialSupplierMeta.buyer}
    ]:[
      {code:'',name:'',proxySupplier:'',partNo:'',cycle:'',moq:'',buyer:''}
    ]);
    if(!purchaseRows.length)purchaseRows=[{code:'',name:'',proxySupplier:'',partNo:'',cycle:'',moq:'',buyer:''}];
    if(product.proxySupplier&&product.proxySupplier!=='—'&&!purchaseRows.some(function(r){return String(r.proxySupplier||'').trim();})){
      purchaseRows[0].proxySupplier=product.proxySupplier;
    }
    function purchaseSupplierOptions(currentName,rowIndex){
      var used={};
      purchaseRows.forEach(function(item,idx){if(idx!==rowIndex&&item.name)used[item.name]=true;});
      var options=supplierCatalog.map(function(item){return item.name;});
      if(currentName&&options.indexOf(currentName)===-1)options.push(currentName);
      return '<option value="">请选择供应商</option>'+options.map(function(name){return '<option value="'+escapeHtml(name)+'"'+(name===currentName?' selected':'')+(used[name]?' disabled':'')+'>'+escapeHtml(name)+'</option>';}).join('');
    }
    function proxySupplierOptions(currentName) {
      return '<option value="">请选择代采供应商</option>' + proxySupplierOptionsList(currentName).map(function (name) { return '<option value="' + escapeHtml(name) + '"' + (name === currentName ? ' selected' : '') + '>' + escapeHtml(name) + '</option>'; }).join('');
    }
    function renderPurchaseRows(){
      var editable=!mask.classList.contains('is-readonly');
      var onlyOne=purchaseRows.length<=1;
      var proxyOwnerIdx=purchaseRows.findIndex(function(item){return Boolean(String(item.proxySupplier||'').trim());});
      mask.querySelector('[data-purchase-rows]').innerHTML=purchaseRows.map(function(row,index){
        var isDefault=index===0;
        var proxyLocked=proxyOwnerIdx>-1&&proxyOwnerIdx!==index;
        var proxyDisabled=!editable||proxyLocked;
        return '<tr data-purchase-index="'+index+'"><td><span class="purchase-reference '+(!row.code?'empty':'')+'">'+escapeHtml(row.code||'—')+'</span></td><td><div class="purchase-supplier-cell"><select class="purchase-supplier-select" data-purchase-field="name" data-custom-select-searchable="true" data-custom-select-search-placeholder="搜索供应商" '+(editable?'':'disabled')+'>'+purchaseSupplierOptions(row.name,index)+'</select>'+(isDefault?'<span class="purchase-default-tag">默认</span>':'')+'</div></td><td'+(proxyLocked?' title="每个 SKU 最多只能配置 1 个代采供应商"':'')+'><select class="purchase-proxy-select" data-purchase-field="proxySupplier" data-purchase-proxy="true" data-custom-select-searchable="true" data-custom-select-search-placeholder="搜索代采供应商" data-custom-select-addable="true" data-custom-select-add-label="新增代采供应商" data-custom-select-add-placeholder="请输入代采供应商名称" '+(proxyDisabled?'disabled':'')+'>'+proxySupplierOptions(row.proxySupplier)+'</select></td><td><input data-purchase-field="partNo" value="'+escapeHtml(row.partNo)+'" placeholder="请输入" '+(editable?'':'disabled')+'></td><td><input data-purchase-field="cycle" value="'+escapeHtml(row.cycle)+'" placeholder="请输入" inputmode="numeric" '+(editable?'':'disabled')+'></td><td><input data-purchase-field="moq" value="'+escapeHtml(row.moq)+'" placeholder="请输入" inputmode="numeric" '+(editable?'':'disabled')+'></td><td><span class="purchase-reference purchase-buyer '+(!row.buyer?'empty':'')+'">'+escapeHtml(row.buyer||'—')+'</span></td><td><div class="purchase-row-actions"><button type="button" class="link purchase-action-button" data-purchase-action="default" data-purchase-index="'+index+'" '+(isDefault||!editable?'disabled':'')+'>设为默认</button><button type="button" class="link purchase-action-button danger-link" data-purchase-action="delete" data-purchase-index="'+index+'" '+(onlyOne||!editable?'disabled':'')+(onlyOne?' title="至少保留 1 个正式供应商"':'')+'>删除</button></div></td></tr>';
      }).join('');
      if (window.enhanceCustomSelects) window.enhanceCustomSelects();
      mask.querySelectorAll('[data-purchase-rows] .custom-select').forEach(function (wrapper) { var source = wrapper.querySelector('select'); if (source) wrapper.classList.toggle('is-disabled', source.disabled); });
    }
    renderPurchaseRows();
    var materialCatalog = [
      { sku: '80001000034', name: 'MIG焊丝中性外包装袋', spec: '21.00 × 13.50 × 190.00', cost: '1.3700', remark: '' },
      { sku: '80001000032', name: '焊接贴纸标签', spec: '8.00 × 8.00 × 0.00', cost: '0.3600', remark: '' },
      { sku: '80001000031', name: '镭射封口袋', spec: '26.00 × 18.00 × 0.00', cost: '0.1720', remark: '产品选择 15 丝' },
      { sku: 'HC-BZ-001', name: '碳钢焊条塑胶盒', spec: '0.00 × 0.00 × 0.00', cost: '2.8000', remark: '' },
      { sku: 'AR-YLK001', name: '引流卡', spec: '0.00 × 0.00 × 0.00', cost: '0.0900', remark: '' },
      { sku: 'AR-HS08001', name: '药芯焊丝 0.8mm 线轴', spec: '0.00 × 0.00 × 1000.00', cost: '17.6200', remark: '' }
    ];
    var materialRows = Array.isArray(product.materials) && product.materials.length ? product.materials.map(function (row) { return Object.assign({ sku: '', name: '', cost: '', ratio: '100', remark: '' }, row); }) : [{ sku: '', name: '', cost: '', ratio: '100', remark: '' }];
    var activeMaterialPicker = null;
    function materialTotal() { return materialRows.reduce(function (total, row) { var cost = Number(row.cost) || 0, ratio = Number(row.ratio) || 0; return total + (cost * ratio / 100); }, 0).toFixed(4); }
    function renderMaterialRows() {
      var pickerRows = materialCatalog.map(function (item) { return '<button type="button" class="material-catalog-row" data-material-select="' + escapeHtml(item.sku) + '"><span class="material-thumb">无图</span><span><b>' + escapeHtml(item.name) + '</b><small>' + escapeHtml(item.sku) + '</small></span><span>' + escapeHtml(item.spec) + '</span></button>'; }).join('');
      var picker = '<div class="material-picker-popover" role="dialog" aria-label="选择关联辅料"><div class="material-catalog-head"><span>辅料图片</span><span>辅料品名 / 辅料SKU</span><span>尺寸(cm) / 重量</span></div><div class="material-catalog-list">' + pickerRows + '</div></div>';
      mask.querySelector('[data-material-rows]').innerHTML = materialRows.map(function (row, index) { var selectedName = row.name ? (row.name + ' / ' + row.sku) : ''; return '<tr data-material-index="' + index + '"><td>' + (index + 1) + '</td><td><div class="material-selector"><input class="material-picker-input" data-material-picker="' + index + '" value="' + escapeHtml(selectedName) + '" placeholder="搜索辅料品名 / 辅料SKU" readonly>' + (activeMaterialPicker === index ? picker : '') + '</div></td><td><input data-material-field="cost" value="' + escapeHtml(row.cost) + '" placeholder="自动带入" readonly></td><td><input data-material-field="ratio" value="' + escapeHtml(row.ratio) + '" placeholder="请输入比例"></td><td><input data-material-field="remark" value="' + escapeHtml(row.remark) + '" placeholder="请输入备注"></td><td><button type="button" class="link danger-link material-remove-button" data-material-remove="' + index + '">删除</button></td></tr>'; }).join('') + '<tr class="material-add-row"><td><button type="button" class="material-add-button" data-material-add aria-label="新增关联辅料">＋</button></td><td colspan="5"><span>新增关联辅料</span></td></tr>';
      mask.querySelector('[data-material-total]').textContent = materialTotal();
    }
    renderMaterialRows();
    var mainMediaItems = Array.isArray(product.mainImages) ? product.mainImages.map(function (item) { return Object.assign({}, item); }) : (Array.isArray(product.images) && product.images.length ? product.images.map(function (item) { return Object.assign({}, item); }) : [{ name: (product.sku || 'SKU') + '.png', icon: product.icon || '◈', isMain: true }]);
    var physicalMediaItems = Array.isArray(product.realImages) ? product.realImages.map(function (item) { return Object.assign({}, item); }) : [];
    var activeMediaTab = 'main', imageUrlPanelOpen = false;
    function activeMediaItems() { return activeMediaTab === 'main' ? mainMediaItems : physicalMediaItems; }
    function activeMediaLabel() { return activeMediaTab === 'main' ? '产品主图' : '实物图'; }
    function renderMedia() {
      var mediaItems = activeMediaItems(), isMainTab = activeMediaTab === 'main';
      var gallery = mediaItems.map(function (item, index) { return '<figure class="media-preview-card"><div class="media-preview-image">' + (item.src ? '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.name) + '">' : '<span>' + escapeHtml(item.icon || '◈') + '</span>') + (isMainTab && index === 0 ? '<b>主图</b>' : '') + '</div><figcaption title="' + escapeHtml(item.name) + '">' + escapeHtml(item.name) + '</figcaption></figure>'; }).join('');
      var tabs = '<div class="ui-tabs media-tabs" role="tablist" aria-label="图片分类"><button type="button" role="tab" aria-selected="' + (isMainTab ? 'true' : 'false') + '" class="' + (isMainTab ? 'is-active' : '') + '" data-media-tab="main">产品主图</button><button type="button" role="tab" aria-selected="' + (!isMainTab ? 'true' : 'false') + '" class="' + (!isMainTab ? 'is-active' : '') + '" data-media-tab="physical">实物图</button></div>';
      var notice = '<div class="image-upload-notice"><ul><li>支持 JPG、PNG、GIF 格式（手动修改文件后缀无效）</li><li>每张图片大小不超过 5M，每个分类不能超过 30 张</li><li>产品主图未指定封面时，默认取第一张作为列表展示图片</li></ul></div>';
      var toolbar = '<div class="image-upload-toolbar"><button type="button" class="button primary" data-image-local>本地选择</button><button type="button" class="button" data-image-url>从URL获取</button><input type="file" data-image-file="' + activeMediaTab + '" accept="image/jpeg,image/png,image/gif" multiple hidden><span class="image-count">' + activeMediaLabel() + '共 ' + mediaItems.length + ' 张图片</span></div>';
      var urlPanel = imageUrlPanelOpen ? '<div class="image-url-panel"><input data-image-url-value placeholder="请输入图片 URL"><button type="button" class="button primary" data-image-url-confirm>添加</button><button type="button" class="button" data-image-url-cancel>取消</button></div>' : '';
      mask.querySelector('[data-media-content]').innerHTML = tabs + '<section class="media-tab-pane" role="tabpanel">' + notice + toolbar + urlPanel + '<div class="media-preview-gallery">' + gallery + '</div></section>';
    }
    function addMediaFiles(files, type) { var mediaItems = type === 'physical' ? physicalMediaItems : mainMediaItems, invalidType = false, invalidSize = false, overLimit = false; Array.prototype.forEach.call(files || [], function (file) { if (!/^image\/(jpeg|png|gif)$/.test(file.type)) { invalidType = true; return; } if (file.size > 5 * 1024 * 1024) { invalidSize = true; return; } if (mediaItems.length >= 30) { overLimit = true; return; } mediaItems.push({ name: file.name, src: URL.createObjectURL(file) }); }); imageUrlPanelOpen = false; renderMedia(); if (invalidType) toast('仅支持 JPG、PNG、GIF 格式的图片'); else if (invalidSize) toast('每张图片大小不能超过 5M'); else if (overLimit) toast(activeMediaLabel() + '最多只能添加 30 张图片'); }
    renderMedia();
    function clearanceCurrencyOptionsMarkup(current) { return clearanceCurrencies.map(function (item) { return '<option value="' + item + '"' + (item === (current || 'CNY') ? 'selected' : '') + '>' + item + '</option>'; }).join(''); }
    function clearanceCountryOptions(current) { return '<option value="">请选择国家</option>' + clearanceCountries.map(function (country) { var used = clearanceRows.some(function (item) { return item.country === country; }) && country !== current; return '<option value="' + country + '"' + (country === current ? ' selected' : '') + (used ? ' disabled' : '') + '>' + country + '</option>'; }).join(''); }
    function renderClearanceRows() {
      var tbody = mask.querySelector('[data-clearance-rows]');
      if (!tbody) return;
      tbody.innerHTML = clearanceRows.map(function (row, index) { return '<tr data-clearance-index="' + index + '"><td>' + (index + 1) + '</td><td><select data-clearance-field="country">' + clearanceCountryOptions(row.country) + '</select></td><td><input data-clearance-field="hsCode" value="' + escapeHtml(row.hsCode) + '" inputmode="numeric" maxlength="10" placeholder="请输入"></td><td><div class="clearance-price"><input data-clearance-field="unitPrice" value="' + escapeHtml(row.unitPrice) + '" inputmode="decimal" placeholder="0.00"><select data-clearance-field="currency">' + clearanceCurrencyOptionsMarkup(row.currency) + '</select></div></td><td><div class="clearance-rate"><input data-clearance-field="taxRate" value="' + escapeHtml(row.taxRate) + '" inputmode="decimal" placeholder="0.0000"><span>%</span></div></td><td><input data-clearance-field="remark" value="' + escapeHtml(row.remark) + '" placeholder="请输入备注"></td><td><button type="button" class="link danger-link clearance-remove" data-clearance-remove="' + index + '">移除</button></td></tr>'; }).join('');
    }
    renderClearanceRows();
    function closeClearanceBatchPanels() { mask.querySelectorAll('[data-clearance-batch-panel]').forEach(function (panel) { panel.hidden = true; }); }
    function openClearanceBatchPanel(field) {
      var panel = mask.querySelector('[data-clearance-batch-panel="' + field + '"]');
      if (!panel) return;
      var willOpen = panel.hidden;
      closeClearanceBatchPanels();
      if (!willOpen) return;
      panel.hidden = false;
      var input = panel.querySelector('[data-batch-value]');
      if (input) { input.value = ''; window.setTimeout(function () { input.focus(); }, 0); }
    }
    function applyClearanceBatch(field, panel) {
      if (!clearanceRows.length) { toast('请先添加国家'); return; }
      var input = panel.querySelector('[data-batch-value]'), value = String(input && input.value || '').trim(), labels = { hsCode: '清关 HS CODE', unitPrice: '清关单价', taxRate: '清关税率' };
      if (!value) { toast('请先填写' + labels[field]); return; }
      if (isNaN(Number(value))) { toast('请输入有效数字'); return; }
      if (field === 'hsCode') value = value.replace(/\D/g, '');
      if (field === 'taxRate' && (Number(value) < 0 || Number(value) > 100)) { toast('清关税率范围为 0-100'); return; }
      if (field === 'unitPrice' && Number(value) < 0) { toast('清关单价不能小于 0'); return; }
      var currency = panel.querySelector('[data-batch-currency]');
      clearanceRows.forEach(function (row) { row[field] = value; if (field === 'unitPrice') row.currency = currency ? currency.value : 'CNY'; });
      closeClearanceBatchPanels(); renderClearanceRows(); toast('已将' + labels[field] + '批量应用到 ' + clearanceRows.length + ' 个国家');
    }
    mask.addEventListener('input', function (event) { var field = event.target.closest('[data-clearance-field]'); if (!field) return; if (field.dataset.clearanceField === 'hsCode') field.value = field.value.replace(/\D/g, ''); var row = field.closest('[data-clearance-index]'); if (row) clearanceRows[Number(row.dataset.clearanceIndex)][field.dataset.clearanceField] = field.value; });
    mask.addEventListener('change', function (event) { var field = event.target.closest('[data-clearance-field]'); if (!field) return; var row = field.closest('[data-clearance-index]'); if (!row) return; clearanceRows[Number(row.dataset.clearanceIndex)][field.dataset.clearanceField] = field.value; if (field.dataset.clearanceField === 'country') renderClearanceRows(); });
    mask.addEventListener('click', function (event) {
      if (!event.target.closest('.clearance-fee-block')) closeClearanceBatchPanels();
      var batchButton = event.target.closest('[data-clearance-batch]');
      if (batchButton) { openClearanceBatchPanel(batchButton.dataset.clearanceBatch); return; }
      var batchPanel = event.target.closest('[data-clearance-batch-panel]');
      if (batchPanel) { if (event.target.closest('[data-batch-cancel]')) closeClearanceBatchPanels(); else if (event.target.closest('[data-batch-confirm]')) applyClearanceBatch(batchPanel.dataset.clearanceBatchPanel, batchPanel); return; }
      var addButton = event.target.closest('[data-clearance-add]');
      if (addButton) { clearanceRows.push({ country: '', hsCode: '', unitPrice: '', currency: 'CNY', taxRate: '', remark: '' }); renderClearanceRows(); return; }
      var removeButton = event.target.closest('[data-clearance-remove]');
      if (removeButton) { clearanceRows.splice(Number(removeButton.dataset.clearanceRemove), 1); renderClearanceRows(); return; }
    });
    mask.addEventListener('keydown',function(event){if(event.key==='Escape')closeClearanceBatchPanels();});
    function setEditorMode(editable){
      mask.classList.toggle('is-readonly',!editable);
      mask.querySelectorAll('input,select,textarea').forEach(function(control){control.disabled=!editable||Boolean(editing&&control.matches('[data-field="sku"]'));});
      mask.querySelectorAll('.custom-select').forEach(function(wrapper){var source=wrapper.querySelector('select');if(source)wrapper.classList.toggle('is-disabled',source.disabled);});
      mask.querySelectorAll('[data-purchase-add],[data-purchase-action],[data-combo-add],[data-combo-remove],[data-material-add],[data-material-remove],[data-image-local],[data-image-url],[data-clearance-add],[data-clearance-remove],[data-clearance-batch]').forEach(function(button){button.disabled=!editable;});
      renderPurchaseRows();
      var editButton = mask.querySelector('[data-editor-edit]'), saveButton = mask.querySelector('[data-editor-save]');
      if (editButton) editButton.hidden = editable;
      if (saveButton) saveButton.hidden = !editable;
    }
    setEditorMode(!readOnly);
    mask.addEventListener('ui-select-option-added', function (event) {
      if (event.target.matches('[data-field="brand"]')) { persistBrand(event.detail.value); toast(event.detail.isNew ? '已新增品牌「' + event.detail.value + '」' : '已选择品牌「' + event.detail.value + '」'); return; }
      if (event.target.matches('[data-purchase-proxy="true"]')) {
        persistProxySupplier(event.detail.value);
        var proxyRow=event.target.closest('[data-purchase-index]');
        if(proxyRow){purchaseRows[Number(proxyRow.dataset.purchaseIndex)].proxySupplier=event.detail.value;renderPurchaseRows();}
        toast(event.detail.isNew?'已新增代采供应商「'+event.detail.value+'」':'已选择代采供应商「'+event.detail.value+'」');
      }
    });
    mask.addEventListener('input',function(event){if(!event.target.matches('[data-field="sku"]'))return;var titleSku=mask.querySelector('.editor-product h1 b');if(titleSku)titleSku.textContent=event.target.value.trim()||'新建 SKU';});
    mask.addEventListener('input',function(event){if(event.target.matches('[data-field="hsCode"]'))event.target.value=event.target.value.replace(/\D/g,'');if(event.target.matches('[data-field="englishName"]'))event.target.value=event.target.value.replace(/[^\x20-\x7E]/g,'');var sizeGroup=event.target.closest('[data-size-group]');if(sizeGroup)sizeGroup.classList.remove('is-invalid');});
    mask.addEventListener('input',function(event){var field=event.target.closest('[data-purchase-field]');if(!field)return;var row=field.closest('[data-purchase-index]');if(row)purchaseRows[Number(row.dataset.purchaseIndex)][field.dataset.purchaseField]=field.value;});
    mask.addEventListener('input',function(event){var field=event.target.closest('[data-material-field]');if(!field)return;var row=field.closest('[data-material-index]');if(row){materialRows[Number(row.dataset.materialIndex)][field.dataset.materialField]=field.value;mask.querySelector('[data-material-total]').textContent=materialTotal();}});
    mask.addEventListener('input',function(event){var field=event.target.closest('[data-combo-field="quantity"]');if(!field)return;var row=field.closest('[data-combo-index]');if(row)comboRows[Number(row.dataset.comboIndex)].quantity=field.value;});
    mask.addEventListener('change',function(event){var field=event.target.closest('[data-purchase-field]');if(!field)return;var row=field.closest('[data-purchase-index]');if(!row)return;var idx=Number(row.dataset.purchaseIndex),key=field.dataset.purchaseField;if(key==='name'){var meta=findSupplierMeta(field.value);purchaseRows[idx].name=meta?meta.name:'';purchaseRows[idx].code=meta?meta.code:'';purchaseRows[idx].buyer=meta?meta.buyer:'';renderPurchaseRows();}else if(key==='proxySupplier'){purchaseRows[idx].proxySupplier=String(field.value||'').trim();renderPurchaseRows();}else{purchaseRows[idx][key]=field.value;}});
    mask.addEventListener('change',function(event){if(event.target.matches('[data-field="productType"]')){var nextType=event.target.value;if(nextType==='单品'&&comboRows.some(function(item){return item.sku;})){if(!window.confirm('切换为单品后将清除组合明细，是否继续？')){event.target.value='组合品';if(window.enhanceCustomSelects)window.enhanceCustomSelects();return;}comboRows=[];}setComboVisibility(nextType==='组合品');renderComboRows();}});
    mask.addEventListener('click',function(event){
      var close=event.target.closest('[data-editor-close]');
      if(close||event.target===mask){mask.remove();return;}
      if(event.target.closest('[data-editor-edit]')){setEditorMode(true);return;}
      var nav=event.target.closest('[data-editor-section]');
      if(nav){mask.querySelectorAll('[data-editor-section]').forEach(function(node){node.classList.remove('active');});nav.classList.add('active');mask.querySelector('#'+nav.dataset.editorSection).scrollIntoView({behavior:'smooth',block:'start'});return;}
      if(event.target.closest('[data-purchase-add]')){purchaseRows.push({code:'',name:'',proxySupplier:'',partNo:'',cycle:'',moq:'',buyer:''});renderPurchaseRows();return;}
      if(event.target.closest('[data-combo-add]')){openComboPicker();return;}
      var comboRemove=event.target.closest('[data-combo-remove]');
      if(comboRemove){comboRows.splice(Number(comboRemove.dataset.comboRemove),1);renderComboRows();return;}
      var purchaseAction=event.target.closest('[data-purchase-action]');
      if(purchaseAction){
        var purchaseIndex=Number(purchaseAction.dataset.purchaseIndex),action=purchaseAction.dataset.purchaseAction,targetRow=purchaseRows[purchaseIndex];
        if(action==='default'&&purchaseIndex>0){
          if(!String(targetRow.name||'').trim()){toast('请先为该行选择供应商后再设为默认');return;}
          purchaseRows.unshift(purchaseRows.splice(purchaseIndex,1)[0]);
          toast('已设置新的默认供应商');
        }else if(action==='delete'&&purchaseRows.length<=1){
          toast('采购信息至少保留 1 个正式供应商');return;
        }else if(action==='delete'&&purchaseIndex===0){
          toast('默认供应商不可删除，请先设置新的默认供应商');return;
        }else if(action==='delete'){
          purchaseRows.splice(purchaseIndex,1);
        }
        renderPurchaseRows();
        return;
      }
      var materialPicker = event.target.closest('[data-material-picker]');
      if (materialPicker) { activeMaterialPicker = Number(materialPicker.dataset.materialPicker); renderMaterialRows(); return; }
      var materialSelect = event.target.closest('[data-material-select]');
      if (materialSelect) { var selectedMaterial = materialCatalog.find(function (item) { return item.sku === materialSelect.dataset.materialSelect; }), selectedIndex = activeMaterialPicker; if (selectedMaterial !== undefined && selectedIndex !== null) { materialRows[selectedIndex] = { sku: selectedMaterial.sku, name: selectedMaterial.name, cost: selectedMaterial.cost, ratio: materialRows[selectedIndex].ratio || '100', remark: selectedMaterial.remark || '' }; } activeMaterialPicker = null; renderMaterialRows(); return; }
      if (event.target.closest('[data-material-add]')) { materialRows.push({ sku: '', name: '', cost: '', ratio: '100', remark: '' }); activeMaterialPicker = materialRows.length - 1; renderMaterialRows(); return; }
      var materialRemove = event.target.closest('[data-material-remove]');
      if (materialRemove) { var materialIndex = Number(materialRemove.dataset.materialRemove); if (materialRows.length > 1) materialRows.splice(materialIndex, 1); else materialRows[0] = { sku: '', name: '', cost: '', ratio: '100', remark: '' }; activeMaterialPicker = null; renderMaterialRows(); return; }
      if (activeMaterialPicker !== null && !event.target.closest('.material-selector')) { activeMaterialPicker = null; renderMaterialRows(); }
      var mediaTab = event.target.closest('[data-media-tab]');
      if (mediaTab) { activeMediaTab = mediaTab.dataset.mediaTab; imageUrlPanelOpen = false; renderMedia(); return; }
      if (event.target.closest('[data-image-local]')) { var imageFileInput = mask.querySelector('[data-image-file]'); if (imageFileInput) imageFileInput.click(); return; }
      if (event.target.closest('[data-image-url]')) { imageUrlPanelOpen = true; renderMedia(); return; }
      if (event.target.closest('[data-image-url-cancel]')) { imageUrlPanelOpen = false; renderMedia(); return; }
      if (event.target.closest('[data-image-url-confirm]')) { var imageUrlValue = mask.querySelector('[data-image-url-value]').value.trim(), urlMediaItems = activeMediaItems(); if (imageUrlValue) { if (urlMediaItems.length >= 30) { toast(activeMediaLabel() + '最多只能添加 30 张图片'); return; } urlMediaItems.push({ name: imageUrlValue.split('/').pop() || '网络图片', src: imageUrlValue }); } imageUrlPanelOpen = false; renderMedia(); return; }
      if (event.target.closest('[data-editor-save]')) {
        var spuFieldEl = mask.querySelector('[data-field="relatedSpu"]'), boundSpuCode = spuFieldEl ? spuFieldEl.value.trim() : '', boundCountry = mask.querySelector('[data-field="country"]') ? mask.querySelector('[data-field="country"]').value : 'GL';
        var typeFieldEl = mask.querySelector('[data-field="productType"]'), isComboNow = typeFieldEl && typeFieldEl.value === '组合品';
        var name = mask.querySelector('[data-field="name"]').value.trim(), englishName = mask.querySelector('[data-field="englishName"]').value.trim();
        if (!isComboNow && (!boundSpuCode || boundSpuCode === '—')) { toast('请先选择或新建 SPU，再在 SPU 下挂 SKU'); return; }
        var sku = mask.querySelector('[data-field="sku"]').value.trim() || buildSkuCode(boundSpuCode, boundCountry);
        if (!editing && mask.querySelector('[data-field="sku"]')) mask.querySelector('[data-field="sku"]').value = sku;
        if (!name) { toast('请填写产品名称'); return; }
        if (products.some(function (item) { return item.sku === sku && item !== editing; })) { toast('SKU 编码「' + sku + '」已存在，请修改后保存'); return; }
        if (/[^\x20-\x7E]/.test(englishName)) { toast('品名（英文）只能填写英文'); return; }
        var hsCode = mask.querySelector('[data-field="hsCode"]').value.replace(/\D/g, ''), declarationValue = mask.querySelector('[data-field="declarationValue"]').value.trim();
        if (!declarationValue) { toast('请填写申报价值'); return; }
        var selectedType = mask.querySelector('[data-field="productType"]').value, fitType = mask.querySelector('[data-field="fitType"]').value;
        if (!selectedType) { toast('请选择产品类型'); return; }
        if (!fitType) { toast('请选择配货类型'); return; }
        var requiredBasicFields = [['brand', '请选择品牌'], ['category1', '请填写一级类别'], ['category2', '请填写二级类别'], ['unit', '请填写单位'], ['owner', '请选择产品负责人']], missingBasicField = requiredBasicFields.find(function (item) { return !mask.querySelector('[data-field="' + item[0] + '"]').value.trim(); });
        if (missingBasicField) { toast(missingBasicField[1]); return; }
        var modelValue = (mask.querySelector('[data-field="model"]').value.trim() || sku);
        var modelConflict = isComboNow ? null : products.find(function (item) { return item !== editing && item.relatedSpu !== boundSpuCode && item.model && String(item.model).trim().toLowerCase() === modelValue.toLowerCase(); });
        var spuModelConflict = isComboNow ? null : spuRegistry.find(function (spu) { return spu.code !== boundSpuCode && spu.model && String(spu.model).trim().toLowerCase() === modelValue.toLowerCase(); });
        if (modelConflict || spuModelConflict) { toast('型号「' + modelValue + '」已被 ' + (modelConflict ? 'SKU ' + modelConflict.sku : 'SPU ' + spuModelConflict.code) + ' 使用（型号在 SPU 内唯一），请修改'); return; }
        mask.querySelectorAll('#size .is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });
        function markInvalidSize(group, msg) { var el = mask.querySelector('[data-size-group="' + group + '"]'); if (el) el.classList.add('is-invalid'); var sec = mask.querySelector('#size'); if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast(msg); }
        var sL = mask.querySelector('[data-field="singleLength"]').value.trim(), sW = mask.querySelector('[data-field="singleWidth"]').value.trim(), sH = mask.querySelector('[data-field="singleHeight"]').value.trim(), sWt = mask.querySelector('[data-field="singleWeight"]').value.trim(), pL = mask.querySelector('[data-field="packageLength"]').value.trim(), pW = mask.querySelector('[data-field="packageWidth"]').value.trim(), pH = mask.querySelector('[data-field="packageHeight"]').value.trim(), pWt = mask.querySelector('[data-field="packageWeight"]').value.trim(), cQty = mask.querySelector('[data-field="cartonQuantity"]').value.trim();
        if (!sL || !sW || !sH) { markInvalidSize('single', '请完整填写单品尺寸（长*宽*高）'); return; }
        if (!sWt) { markInvalidSize('singleWeight', '请填写单品净重'); return; }
        if (!pL || !pW || !pH) { markInvalidSize('package', '请完整填写包装尺寸（长*宽*高）'); return; }
        if (!pWt) { markInvalidSize('packageWeight', '请填写包装毛重'); return; }
        if (!cQty) { markInvalidSize('cartonQuantity', '请填写箱规数量'); return; }
        var clearanceCountryKeys = {}, clearanceCountryMissing = false, clearanceCountryDuplicate = false;
        clearanceRows.forEach(function (item) { var country = String(item.country || '').trim(); if (!country) clearanceCountryMissing = true; if (country && clearanceCountryKeys[country]) clearanceCountryDuplicate = true; clearanceCountryKeys[country] = true; });
        if (clearanceCountryMissing) { toast('请选择国家，或移除未选择国家的行'); return; }
        if (clearanceCountryDuplicate) { toast('清关费用的国家不能重复'); return; }
        var invalidClearance = clearanceRows.find(function (item) { var price = String(item.unitPrice || '').trim(), rate = String(item.taxRate || '').trim(); if (price && (isNaN(Number(price)) || Number(price) < 0)) return true; if (rate && (isNaN(Number(rate)) || Number(rate) < 0 || Number(rate) > 100)) return true; return false; });
        if (invalidClearance) { toast('请检查清关单价的金额和清关税率的范围（0-100）'); return; }
        if (selectedType === '组合品') {
          if (!comboRows.length) { toast('组合 SKU 至少需要配置一个子 SKU'); return; }
          var comboSkus = {}, comboInvalid = false, comboDuplicate = false;
          comboRows.forEach(function (item) { var childSku = String(item.sku || '').trim(), quantity = Number(item.quantity); if (!childSku || !Number.isInteger(quantity) || quantity < 1) comboInvalid = true; if (childSku === sku) comboInvalid = true; if (childSku && (comboSkus[childSku])) comboDuplicate = true; comboSkus[childSku] = true; });
          if (comboInvalid) { toast('请完整填写子 SKU 编码和数量，数量须为大于 0 的整数'); return; }
          if (comboDuplicate) { toast('子 SKU 不能重复添加'); return; }
        }
        mask.querySelectorAll('[data-purchase-rows] .is-invalid').forEach(function(el){el.classList.remove('is-invalid');});
        function markInvalidPurchaseRow(idx){var rowEl=mask.querySelector('[data-purchase-index="'+idx+'"]');var target=rowEl&&(rowEl.querySelector('.purchase-supplier-cell .custom-select')||rowEl.querySelector('select.purchase-supplier-select'));if(target)target.classList.add('is-invalid');var sec=mask.querySelector('#purchase');if(sec)sec.scrollIntoView({behavior:'smooth',block:'center'});}
        var validPurchaseRows=purchaseRows.filter(function(item){return String(item.name||'').trim();});
        if(!validPurchaseRows.length){markInvalidPurchaseRow(0);toast('采购信息至少需要配置 1 个正式供应商');return;}
        var emptyPurchaseIndex=purchaseRows.findIndex(function(item){return !String(item.name||'').trim();});
        if(emptyPurchaseIndex>-1){markInvalidPurchaseRow(emptyPurchaseIndex);toast('存在未选择供应商的采购行，请选择供应商或删除空行');return;}
        var seenSuppliers={},dupPurchaseIndex=-1;
        purchaseRows.forEach(function(item,idx){var n=String(item.name||'').trim();if(seenSuppliers[n]&&dupPurchaseIndex===-1)dupPurchaseIndex=idx;seenSuppliers[n]=true;});
        if(dupPurchaseIndex>-1){markInvalidPurchaseRow(dupPurchaseIndex);toast('供应商不能重复添加');return;}
        var proxyFilledRows=purchaseRows.filter(function(item){return String(item.proxySupplier||'').trim();});
        if(proxyFilledRows.length>1){toast('每个 SKU 最多只能配置 1 个代采供应商');return;}
        var firstPurchase=purchaseRows[0]||{};
        var proxySupplierName=String(firstPurchase.proxySupplier||'').trim()||(proxyFilledRows[0]?String(proxyFilledRows[0].proxySupplier||'').trim():'');
        var savedAt=new Date().toISOString().slice(0,16).replace('T',' '),data={sku:sku,relatedSpu:boundSpuCode,model:modelValue,country:boundCountry,color:mask.querySelector('[data-field="color"]').value.trim(),size:mask.querySelector('[data-field="size"]').value.trim(),identificationCode:mask.querySelector('[data-field="identificationCode"]').value.trim(),productSeries:mask.querySelector('[data-field="productSeries"]').value.trim(),brand:mask.querySelector('[data-field="brand"]').value.trim(),newness:mask.querySelector('[data-field="newness"]').value,fitType:fitType,category1:mask.querySelector('[data-field="category1"]').value.trim(),category2:mask.querySelector('[data-field="category2"]').value.trim(),name:name,englishName:englishName,productType:selectedType,comboItems:selectedType==='组合品'?comboRows.map(function(item){return {sku:item.sku,quantity:Number(item.quantity)};}):[],salesStatus:mask.querySelector('[data-field="salesStatus"]').value,unit:mask.querySelector('[data-field="unit"]').value.trim(),remark:mask.querySelector('[data-field="remark"]').value.trim(),owner:mask.querySelector('[data-field="owner"]').value.trim(),creator:copyMode?'Admin':(product.creator||'Admin'),updater:'Admin',updatedAt:savedAt,hsCode:hsCode,declarationValue:declarationValue,declareNameCn:mask.querySelector('[data-field="declareNameCn"]').value.trim(),declareNameEn:mask.querySelector('[data-field="declareNameEn"]').value.trim(),logistics:mask.querySelector('[data-field="logistics"]').value,singleLength:mask.querySelector('[data-field="singleLength"]').value.trim(),singleWidth:mask.querySelector('[data-field="singleWidth"]').value.trim(),singleHeight:mask.querySelector('[data-field="singleHeight"]').value.trim(),singleWeight:mask.querySelector('[data-field="singleWeight"]').value.trim(),packageLength:mask.querySelector('[data-field="packageLength"]').value.trim(),packageWidth:mask.querySelector('[data-field="packageWidth"]').value.trim(),packageHeight:mask.querySelector('[data-field="packageHeight"]').value.trim(),packageWeight:mask.querySelector('[data-field="packageWeight"]').value.trim(),cartonLength:mask.querySelector('[data-field="cartonLength"]').value.trim(),cartonWidth:mask.querySelector('[data-field="cartonWidth"]').value.trim(),cartonHeight:mask.querySelector('[data-field="cartonHeight"]').value.trim(),cartonQuantity:mask.querySelector('[data-field="cartonQuantity"]').value.trim(),supplier:firstPurchase.name||'—',proxySupplier:proxySupplierName,supplierCount:validPurchaseRows.length||1,purchaseSuppliers:purchaseRows.map(function(row){return Object.assign({},row);}),materials:materialRows.map(function(row){return Object.assign({},row);}),images:mainMediaItems.map(function(item){return Object.assign({},item);}),mainImages:mainMediaItems.map(function(item){return Object.assign({},item);}),realImages:physicalMediaItems.map(function(item){return Object.assign({},item);}),clearanceFees:clearanceRows.map(function(item){return {country:item.country,hsCode:String(item.hsCode||'').trim(),unitPrice:String(item.unitPrice||'').trim(),currency:item.currency||'CNY',taxRate:String(item.taxRate||'').trim(),remark:String(item.remark||'').trim()};})};
        if(copyMode&&row){data.copySourceSku=copySourceSku;data.copySourceId=row.id;data.copiedAt=savedAt;}
        if(editing){
          var changedContent=changeDetails(editing,data,Object.keys(logFieldLabels));
          Object.assign(editing,data);
          addOperationLog(editing,'编辑',changedContent,'Admin',savedAt);
        }else{
          var newProduct=Object.assign({id:Date.now(),barcode:'—',createdAt:savedAt,icon:'◈'},data);
          addOperationLog(newProduct,'新增',(copySourceSku?'复制自 SKU：'+copySourceSku+'；':'')+'在 SPU '+boundSpuCode+' 下创建 SKU：'+detailValue(newProduct.sku)+'；品名（中文）：'+detailValue(newProduct.name)+'；型号：'+detailValue(newProduct.model),'Admin',savedAt);
          products.unshift(newProduct);
        }
        var registrySpu = (boundSpuCode && boundSpuCode !== '—') ? spuRegistry.find(function (spu) { return spu.code === boundSpuCode; }) : null;
        if ((boundSpuCode && boundSpuCode !== '—') && !registrySpu) { registrySpu = { code: boundSpuCode, brand: data.brand, category1: data.category1, category2: data.category2, category3: data.category3 || '', model: data.model, source: '新规则', createdAt: savedAt }; spuRegistry.push(registrySpu); }
        if (registrySpu && !registrySpu.model) registrySpu.model = data.model;
        filtered = products.slice(); mask.remove(); render(); toast('已保存：SKU ' + sku + '（' + (boundSpuCode && boundSpuCode !== '—' ? spuLabel(boundSpuCode) : '组合品') + '）');
      }
    });
    mask.addEventListener('change', function (event) { if (event.target.matches('[data-image-file]')) addMediaFiles(event.target.files, event.target.dataset.imageFile); });
  }
  setupQueryMultis();
  var queryCard = document.querySelector('.product-query-card'), queryRow = queryCard.querySelector('.query-row'), queryActions = queryCard.querySelector('.query-actions'), queryExpandButton = document.querySelector('#queryExpandButton'), queryExpanded = false;
  function setQueryExpandUi() { queryExpandButton.setAttribute('aria-expanded', String(queryExpanded)); queryExpandButton.querySelector('.query-expand-text').textContent = queryExpanded ? '收起' : '展开'; queryCard.classList.toggle('query-collapsed', !queryExpanded); }
  function layoutQuery() {
    queryCard.classList.remove('query-collapsed');
    Array.prototype.forEach.call(queryRow.querySelectorAll('.query-overflow-item'), function (item) { item.classList.remove('query-overflow-item'); });
    var items = Array.prototype.slice.call(queryRow.children).filter(function (item) {
      return item !== queryActions && !item.hidden && getComputedStyle(item).display !== 'none';
    });
    if (!items.length) return;
    queryExpandButton.hidden = false;
    var rowWidth = queryRow.getBoundingClientRect().width, gap = parseFloat(getComputedStyle(queryRow).columnGap) || 10, actionsWidth = queryActions.getBoundingClientRect().width, widths = items.map(function (item) { return item.getBoundingClientRect().width; }), rows = [], current = [], used = 0;
    items.forEach(function (item, index) { var width = widths[index]; if (current.length && used + gap + width > rowWidth + 1) { rows.push(current); current = []; used = 0; } used += (current.length ? gap : 0) + width; current.push(index); });
    if (current.length) rows.push(current);
    var overflow = {};
    if (rows.length > 2) rows.slice(2).forEach(function (line) { line.forEach(function (index) { overflow[index] = true; }); });
    if (rows.length >= 2) {
      var secondUsed = 0; rows[1].forEach(function (index) { var width = widths[index]; if (secondUsed + gap + width + gap + actionsWidth <= rowWidth + 1) secondUsed += gap + width; else overflow[index] = true; });
      var timeIndex = -1, dateIndex = -1;
      items.forEach(function (item, index) { if (item.querySelector('#auditTimeType')) timeIndex = index; if (item.querySelector('#startDate')) dateIndex = index; });
      if (dateIndex > -1 && overflow[dateIndex] && timeIndex > -1) overflow[timeIndex] = true;
    }
    var hasOverflow = false;
    items.forEach(function (item, index) { if (overflow[index]) { item.classList.add('query-overflow-item'); hasOverflow = true; } });
    if (!hasOverflow) queryExpanded = false;
    queryExpandButton.hidden = !hasOverflow;
    setQueryExpandUi();
  }
  queryExpandButton.addEventListener('click', function () { queryExpanded = !queryExpanded; setQueryExpandUi(); });
  var queryLayoutTimer; window.addEventListener('resize', function () { clearTimeout(queryLayoutTimer); queryLayoutTimer = setTimeout(layoutQuery, 80); });
  window.addEventListener('load', layoutQuery);
  layoutQuery();
  var emptyResetBtn = document.querySelector('#emptyResetBtn');
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', function () { var rb = document.querySelector('#resetButton'); if (rb) rb.click(); });
  document.querySelector('#searchButton').addEventListener('click', search); document.querySelector('#keyword').addEventListener('keydown', function (e) { if (e.key === 'Enter') search(); }); document.querySelector('#skuSearchType').addEventListener('change', syncSkuQueryPlaceholder); document.querySelector('#resetButton').addEventListener('click', function () {
    document.querySelector('#keyword').value = '';
    document.querySelector('#productNameQuery').value = '';
    document.querySelector('#remarkQuery').value = '';
    document.querySelector('#skuSearchType').value = 'sku';
    syncSkuQueryPlaceholder();
    cascaderState.l1 = cascaderState.l2 = cascaderState.l3 = '';
    cascaderState.draftL1 = cascaderState.draftL2 = cascaderState.draftL3 = '';
    updateCascaderTrigger();
    ['#brandFilter', '#countryFilter', '#salesPlatformFilter', '#supplierFilter', '#certTypeFilter', '#certStatusFilter', '#colorFilter', '#sizeFilter', '#specialTagFilter', '#productType', '#salesStatus', '#auditStatusFilter', '#owner', '#enabledStatus', '#creator', '#pushedEchang', '#pushedLingxing'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) { el.value = ''; el.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    resetQueryMultis();
    var att = document.querySelector('#auditTimeType');
    if (att) { att.value = 'createdAt'; att.dispatchEvent(new Event('change', { bubbles: true })); }
    var sdEl = document.querySelector('#startDate'), edEl = document.querySelector('#endDate');
    if (sdEl) { sdEl.value = ''; sdEl.dispatchEvent(new Event('change', { bubbles: true })); }
    if (edEl) { edEl.value = ''; edEl.dispatchEvent(new Event('change', { bubbles: true })); }
    updateDateLabel('startDate');
    updateDateLabel('endDate');
    filtered = products.slice();
    selected.clear();
    render();
  });
  function toast(text, type) {
    var msg = String(text || '');
    var kind = type || (/请先|请至少|不可|不能|失败|无匹配|暂无|已存在|须为|必填/.test(msg) ? 'warning' : 'success');
    var iconSvg = kind === 'warning'
      ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 3.2a.75.75 0 0 1 .75.75v3.3a.75.75 0 0 1-1.5 0v-3.3A.75.75 0 0 1 8 4.7Zm0 6.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"/></svg>'
      : (kind === 'error'
        ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm2.6 8.04-1.06 1.06L8 9.06 6.46 10.6 5.4 9.54 6.94 8 5.4 6.46 6.46 5.4 8 6.94 9.54 5.4l1.06 1.06L9.06 8l1.54 1.54Z"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm3.03 5.28-3.6 3.6a.75.75 0 0 1-1.06 0l-1.5-1.5a.75.75 0 1 1 1.06-1.06l.97.97 3.07-3.07a.75.75 0 1 1 1.06 1.06Z"/></svg>');
    document.querySelectorAll('.toast.v2-el-toast').forEach(function (old) { old.remove(); });
    var node = document.createElement('div');
    node.className = 'toast v2-el-toast is-' + kind;
    node.setAttribute('role', 'status');
    node.innerHTML = '<span class="v2-el-toast-icon">' + iconSvg + '</span><span class="v2-el-toast-text">' + escapeHtml(msg) + '</span>';
    document.body.appendChild(node);
    window.setTimeout(function () { node.classList.add('is-leaving'); window.setTimeout(function () { node.remove(); }, 180); }, 2400);
  }
  var activeComboPopover = null;
  function closeComboPopover() {
    if (activeComboPopover) {
      activeComboPopover.remove();
      activeComboPopover = null;
    }
  }
  function openComboSummary(row, anchorEl) {
    if (activeComboPopover && activeComboPopover.dataset.comboSku === row.sku) {
      closeComboPopover();
      return;
    }
    closeComboPopover();
    var items = Array.isArray(row.comboItems) ? row.comboItems : [];
    var totalQty = items.reduce(function (sum, it) { return sum + (Number(it.quantity) || 1); }, 0);
    var pop = document.createElement('div');
    pop.className = 'combo-popover';
    pop.dataset.comboSku = row.sku;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', '组合 SKU 明细');
    pop.innerHTML =
      '<div class="combo-popover-head">'
      + '<div class="combo-popover-title"><strong>组合明细</strong><span class="v2-mono-code">' + escapeHtml(row.sku) + '</span></div>'
      + '<div class="combo-popover-meta"><span>共 <b>' + items.length + '</b> 种 · <b>' + totalQty + '</b> 件</span><button type="button" class="combo-popover-close" data-cp-close aria-label="关闭">×</button></div>'
      + '</div>'
      + '<div class="combo-popover-body"><table class="combo-popover-table">'
      + '<thead><tr><th style="width:48px;text-align:center">图片</th><th style="width:142px">子件 SKU</th><th>品名</th><th style="width:66px;text-align:right">数量</th></tr></thead>'
      + '<tbody>'
      + (items.length ? items.map(function (item) {
          var child = products.find(function (product) { return product.sku === item.sku; });
          return '<tr>'
            + '<td style="text-align:center"><span class="v2-img-cell v2-img-cell--sm">' + THUMB_SVG + '</span></td>'
            + '<td>' + (child ? ('<button type="button" class="link v2-mono-code" data-cp-child-id="' + child.id + '">' + escapeHtml(item.sku) + '</button>') : ('<span class="v2-mono-code">' + escapeHtml(item.sku) + '</span>')) + '</td>'
            + '<td class="combo-popover-name" title="' + escapeHtml(child ? child.name : '—') + '">' + escapeHtml(child ? child.name : '—') + '</td>'
            + '<td class="combo-popover-qty">× ' + escapeHtml(item.quantity || 1) + '</td>'
            + '</tr>';
        }).join('') : '<tr><td colspan="4" class="combo-popover-empty">暂无子件明细</td></tr>')
      + '</tbody></table></div>';
    document.body.appendChild(pop);
    activeComboPopover = pop;

    if (anchorEl) {
      var rect = anchorEl.getBoundingClientRect();
      var popW = pop.offsetWidth || 500;
      var popH = pop.offsetHeight || 220;
      var left = Math.max(12, Math.min(rect.left, window.innerWidth - popW - 12));
      var top = rect.bottom + 8;
      if (top + popH > window.innerHeight - 12 && rect.top - popH - 8 > 12) {
        top = rect.top - popH - 8;
      }
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
    }
    pop.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (ev.target.closest('[data-cp-close]')) { closeComboPopover(); return; }
      var childBtn = ev.target.closest('[data-cp-child-id]');
      if (childBtn) {
        var childRow = products.find(function (p) { return p.id === Number(childBtn.getAttribute('data-cp-child-id')); });
        closeComboPopover();
        if (childRow) openModal(childRow, { readOnly: true });
      }
    });
  }
  document.addEventListener('click', function (e) {
    if (activeComboPopover && !activeComboPopover.contains(e.target) && !e.target.closest('[data-action="combo"]')) {
      closeComboPopover();
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeComboPopover(); });
  var rejectTipEl = null;
  function hideRejectTip() { if (rejectTipEl) { rejectTipEl.remove(); rejectTipEl = null; } }
  document.addEventListener('mouseover', function (e) {
    var tag = e.target.closest('[data-reject-tip]');
    if (!tag) return;
    hideRejectTip();
    rejectTipEl = document.createElement('div');
    rejectTipEl.className = 'v2-reject-tooltip';
    rejectTipEl.textContent = tag.getAttribute('data-reject-tip');
    document.body.appendChild(rejectTipEl);
    var r = tag.getBoundingClientRect(), tw = rejectTipEl.offsetWidth, th = rejectTipEl.offsetHeight;
    var left = Math.max(12, Math.min(r.left + r.width / 2 - tw / 2, window.innerWidth - tw - 12));
    var top = r.top - th - 8;
    if (top < 12) top = r.bottom + 8;
    rejectTipEl.style.left = left + 'px';
    rejectTipEl.style.top = top + 'px';
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('[data-reject-tip]')) hideRejectTip();
  });
  function openSpuLog(spu) {
    var logs = Array.isArray(spu.operationLogs) && spu.operationLogs.length ? spu.operationLogs : [
      { type: '新增', content: '创建 SPU：' + spu.code + '（' + (spu.name || spu.code) + '）', operator: spu.creator || 'Admin', time: spu.createdAt || '—' },
      { type: '编辑', content: '最近更新 SPU 资料（负责人：' + (spu.owner || 'Admin') + '）', operator: spu.updater || spu.creator || 'Admin', time: spu.updatedAt || spu.createdAt || '—' }
    ];
    var mask = document.createElement('div');
    mask.className = 'purchase-log-modal';
    mask.innerHTML = '<div class="purchase-log-dialog" role="dialog" aria-modal="true" aria-label="SPU 操作日志"><header class="purchase-log-header"><div><h2>操作日志</h2><span>SPU：' + escapeHtml(spu.code) + '</span></div><button class="purchase-log-close" type="button" aria-label="关闭操作日志">×</button></header><div class="purchase-log-body"><div class="purchase-log-table-card"><table class="purchase-log-table"><thead><tr><th>操作类型</th><th>日志内容</th><th>操作人</th><th>操作时间</th></tr></thead><tbody>' + logs.map(function (log) { return '<tr><td>' + escapeHtml(log.type) + '</td><td class="purchase-log-content">' + escapeHtml(log.content) + '</td><td>' + escapeHtml(log.operator) + '</td><td>' + escapeHtml(log.time) + '</td></tr>'; }).join('') + '</tbody></table></div></div><footer class="purchase-log-footer"><span>共 ' + logs.length + ' 条</span><div><button class="purchase-log-page" type="button" disabled>‹</button><button class="purchase-log-page active" type="button">1</button><button class="purchase-log-page" type="button" disabled>›</button></div></footer></div>';
    document.body.appendChild(mask);
    mask.addEventListener('click', function (event) { if (event.target === mask || event.target.closest('.purchase-log-close')) mask.remove(); });
  }
  function openLog(row) {
    var logs = Array.isArray(row.operationLogs) && row.operationLogs.length ? row.operationLogs : defaultOperationLogs(row);
    var mask = document.createElement('div');
    mask.className = 'purchase-log-modal';
    mask.innerHTML = '<div class="purchase-log-dialog" role="dialog" aria-modal="true" aria-label="产品操作日志"><header class="purchase-log-header"><div><h2>操作日志</h2><span>产品 SKU：' + escapeHtml(row.sku) + '</span></div><button class="purchase-log-close" type="button" aria-label="关闭操作日志">×</button></header><div class="purchase-log-body"><div class="purchase-log-table-card"><table class="purchase-log-table"><thead><tr><th>操作类型</th><th>日志内容</th><th>操作人</th><th>操作时间</th></tr></thead><tbody>' + logs.map(function (log) { return '<tr><td>' + log.type + '</td><td class="purchase-log-content">' + log.content + '</td><td>' + log.operator + '</td><td>' + log.time + '</td></tr>'; }).join('') + '</tbody></table></div></div><footer class="purchase-log-footer"><span>共 ' + logs.length + ' 条</span><div><button class="purchase-log-page" type="button" disabled>‹</button><button class="purchase-log-page active" type="button">1</button><button class="purchase-log-page" type="button" disabled>›</button></div></footer></div>';
    document.body.appendChild(mask);
    mask.addEventListener('click', function (event) { if (event.target === mask || event.target.closest('.purchase-log-close')) mask.remove(); });
  }
  function openDeleteConfirm(row) {
    var mask = document.createElement('div');
    mask.className = 'ui-dialog-mask product-delete-mask';
    mask.innerHTML = '<section class="ui-dialog ui-dialog--confirm product-delete-dialog" role="dialog" aria-modal="true" aria-label="删除产品确认"><header class="ui-dialog__header"><div><h2>删除产品</h2></div><button class="ui-dialog__close" type="button" data-delete-cancel aria-label="关闭">×</button></header><div class="ui-dialog__body"><p>确定删除产品 <strong>' + escapeHtml(row.sku) + '</strong> 吗？删除后不可恢复。</p></div><footer class="ui-dialog__footer"><button class="ui-button" type="button" data-delete-cancel>取消</button><button class="ui-button ui-button--danger" type="button" data-delete-confirm>删除</button></footer></section>';
    document.body.appendChild(mask);
    mask.addEventListener('click', function (event) { if (event.target === mask || event.target.closest('[data-delete-cancel]')) { mask.remove(); return; } if (event.target.closest('[data-delete-confirm]')) { var index = products.indexOf(row); if (index > -1) products.splice(index, 1); selected.delete(row.id); filtered = filtered.filter(function (item) { return item.id !== row.id; }); mask.remove(); render(); toast('已删除 SKU：' + row.sku); } });
  }
  function submitRowsForAudit(rows, label) {
    var eligible = rows.filter(function (r) { var st = getRowAuditStatus(r); return st === '草稿' || st === '已驳回'; });
    if (!eligible.length) { toast('仅「草稿」或「已驳回」状态的产品可提交审核'); return; }
    var now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    var touchedSpus = {};
    eligible.forEach(function (r) {
      r.auditStatus = '待审核';
      r.auditRejectReason = '';
      r.updater = 'Admin';
      r.updatedAt = now;
      addOperationLog(r, '编辑', '提交新品审核（状态：待审核）', 'Admin', now);
      if (r.relatedSpu && r.relatedSpu !== '—') touchedSpus[r.relatedSpu] = true;
    });
    Object.keys(touchedSpus).forEach(function (code) {
      var spu = spuRegistry.find(function (s) { return s.code === code; });
      if (spu && spu.auditStatus !== '已通过') { spu.auditStatus = '待审核'; spu.updater = 'Admin'; spu.updatedAt = now; }
    });
    selected.clear();
    search();
    toast((label || ('已提交 ' + eligible.length + ' 个 SKU')) + ' 进入待审核');
  }
  function openAuditDialog(targetRows, subtitle) {
    var pendingRows = targetRows.filter(function (r) { return getRowAuditStatus(r) === '待审核'; });
    if (!pendingRows.length) { toast('仅「待审核」状态的产品可进行审核'); return; }
    var mask = document.createElement('div');
    mask.className = 'v2-audit-mask';
    mask.innerHTML = '<section class="v2-audit-dialog" role="dialog" aria-modal="true" aria-label="审核产品">'
      + '<header class="v2-audit-head"><div><h2>审核产品</h2><p>' + escapeHtml(subtitle || ('已选择 ' + pendingRows.length + ' 个待审核 SKU')) + '</p></div><button type="button" class="v2-audit-close" data-audit-close aria-label="关闭">×</button></header>'
      + '<div class="v2-audit-body"><div class="v2-audit-card"><h3 class="v2-audit-card-title">审核意见</h3><div class="v2-audit-textarea-wrap"><textarea class="v2-audit-textarea" data-audit-remark maxlength="300" placeholder="审核通过可留空，驳回时请填写原因"></textarea><span class="v2-audit-counter" data-audit-counter>0/300</span></div><p class="v2-audit-err" data-audit-err></p></div></div>'
      + '<footer class="v2-audit-foot"><button type="button" class="ui-button" data-audit-close>取消</button><button type="button" class="v2-audit-btn-reject" data-audit-reject>驳回</button><button type="button" class="v2-audit-btn-approve" data-audit-approve>通过</button></footer>'
      + '</section>';
    document.body.appendChild(mask);
    var ta = mask.querySelector('[data-audit-remark]');
    var counter = mask.querySelector('[data-audit-counter]');
    var errEl = mask.querySelector('[data-audit-err]');
    ta.addEventListener('input', function () {
      counter.textContent = ta.value.length + '/300';
      if (ta.value.trim()) { ta.classList.remove('is-error'); errEl.textContent = ''; }
    });
    function finishAudit(approved) {
      var reason = ta.value.trim();
      if (!approved && !reason) {
        ta.classList.add('is-error');
        errEl.textContent = '驳回时请填写审核意见';
        ta.focus();
        return;
      }
      var now = new Date().toISOString().slice(0, 16).replace('T', ' ');
      var touchedSpus = {};
      pendingRows.forEach(function (r) {
        r.auditStatus = approved ? '已通过' : '已驳回';
        r.auditRejectReason = approved ? '' : reason;
        r.updater = 'Admin';
        r.updatedAt = now;
        addOperationLog(r, '审核', approved ? ('审核通过' + (reason ? '（意见：' + reason + '）' : '')) : ('审核驳回（原因：' + reason + '）'), 'Admin', now);
        if (r.relatedSpu && r.relatedSpu !== '—') touchedSpus[r.relatedSpu] = true;
      });
      Object.keys(touchedSpus).forEach(function (code) {
        var spu = spuRegistry.find(function (s) { return s.code === code; });
        if (!spu) return;
        var vs = spuVariants(code);
        var info = getSpuAuditInfo(spu, vs);
        spu.auditStatus = info.main;
        spu.updater = 'Admin';
        spu.updatedAt = now;
        if (!Array.isArray(spu.operationLogs)) spu.operationLogs = [];
        spu.operationLogs.unshift({ type: '审核', content: (approved ? '审核通过 ' : '审核驳回 ') + pendingRows.filter(function (x) { return x.relatedSpu === code; }).length + ' 个 SKU' + (reason ? '（' + reason + '）' : ''), operator: 'Admin', time: now });
      });
      mask.remove();
      selected.clear();
      search();
      toast((approved ? '审核通过 ' : '已驳回 ') + pendingRows.length + ' 个 SKU');
    }
    mask.addEventListener('click', function (e) {
      if (e.target === mask || e.target.closest('[data-audit-close]')) { mask.remove(); return; }
      if (e.target.closest('[data-audit-approve]')) { finishAudit(true); return; }
      if (e.target.closest('[data-audit-reject]')) { finishAudit(false); return; }
    });
    mask.addEventListener('keydown', function (e) { if (e.key === 'Escape') mask.remove(); });
  }
  function createSyncTask(mode) {
    var sourceRows = products.filter(function (row) { return selected.has(row.id); });
    if (!sourceRows.length) { toast('请先选择需要推送的产品'); return; }
    var unapproved = sourceRows.filter(function (row) { return getRowAuditStatus(row) !== '已通过'; });
    if (unapproved.length) { toast('仅「已通过」审核的 SKU 允许推送至易仓/领星，请先完成审核'); return; }
    if (!window.GlobalSyncCenter) { toast('同步中心加载失败，请刷新页面后重试'); return; }
    var task = window.GlobalSyncCenter.createTask({ mode: mode, products: sourceRows.map(function (row) { return { sku: row.sku, name: row.name }; }) });
    var target = mode === 'both' ? '易仓、领星' : mode === 'echang' ? '易仓' : '领星', createdAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
    sourceRows.forEach(function (row) { if (mode === 'both' || mode === 'echang') row.pushedEchang = true; if (mode === 'both' || mode === 'lingxing') row.pushedLingxing = true; addOperationLog(row, '同步', '发起产品同步；目标系统：' + target + '；任务编号：' + task.id, 'Admin', createdAt); });
    render();
  }
  function batchSelectOptions(options) { return '<option value="">不修改</option>' + options.map(function (option) { return '<option value="' + escapeHtml(option) + '">' + escapeHtml(option) + '</option>'; }).join(''); }
  function downloadBatchTemplate() { var link = document.createElement('a'); link.href = '../../assets/templates/SKU批量修改模板.xlsx'; link.download = 'SKU批量修改模板.xlsx'; document.body.appendChild(link); link.click(); link.remove(); }
  function openBatch() {
    var prefilled = products.filter(function (row) { return selected.has(row.id); }).map(function (row) { return row.sku; }).join('\n'), selectedText = selected.size ? '已带入 ' + selected.size + ' 个已勾选 SKU，可继续补充或删除。' : '尚未勾选 SKU，请输入需要修改的 SKU 编码。', draft = { skus: prefilled }, importFlow = null, mask = document.createElement('div');
    mask.className = 'ui-dialog-mask product-batch-mask';
    mask.innerHTML = '<section class="ui-dialog ui-dialog--form product-batch-dialog" role="dialog" aria-modal="true" aria-label="批量编辑 SKU">'
      + '<header class="ui-dialog__header"><div><h2>批量编辑 SKU</h2></div><button class="ui-dialog__close" type="button" data-batch-close aria-label="关闭">×</button></header>'
      + '<div class="ui-tabs product-batch-tabs" role="tablist"><button type="button" class="is-active" role="tab" aria-selected="true" data-batch-tab="manual">手工修改</button><button type="button" role="tab" aria-selected="false" data-batch-tab="import">导入修改</button></div>'
      + '<div class="ui-dialog__body product-batch-body" data-batch-body></div><footer class="ui-dialog__footer" data-batch-footer></footer></section>';
    document.body.appendChild(mask);
    var body = mask.querySelector('[data-batch-body]'), footer = mask.querySelector('[data-batch-footer]');
    function close() { mask.remove(); }
    function syncTabs(active) { mask.querySelectorAll('[data-batch-tab]').forEach(function (tab) { var isActive = tab.dataset.batchTab === active; tab.classList.toggle('is-active', isActive); tab.setAttribute('aria-selected', String(isActive)); }); }
    function captureManual() { var textarea = mask.querySelector('#batchSkus'); if (!textarea) return; draft.skus = textarea.value; mask.querySelectorAll('[data-batch-field]').forEach(function (field) { draft[field.dataset.batchField] = field.value; }); }
    function selectOptions(options, field) { return batchSelectOptions(options).replace('value="' + escapeHtml(draft[field] || '') + '"', 'value="' + escapeHtml(draft[field] || '') + '" selected'); }
    function renderManual() {
      syncTabs('manual'); mask.querySelector('.product-batch-dialog').classList.remove('is-import-mode'); body.className = 'ui-dialog__body product-batch-body'; footer.className = 'ui-dialog__footer';
      body.innerHTML = '<div class="ui-form-card product-batch-card"><div class="ui-form-grid product-batch-grid">'
        + '<div class="product-batch-rules"><span>未填写字段则保持原值，不同 SKU 需要设置不同值时请使用“导入修改”，保存修改后无效 SKU 不影响其他有效 SKU 保存</span></div>'
        + '<label class="ui-field ui-field--wide product-batch-skus"><span class="ui-field__label"><i class="ui-field__required">*</i>SKU</span><span><textarea id="batchSkus" placeholder="请输入多个 SKU，支持空格、逗号或换行分隔">' + escapeHtml(draft.skus || '') + '</textarea><small class="product-batch-help">' + selectedText + '</small></span></label>'
        + '<h3 class="product-batch-section">基本信息</h3>'
        + '<label class="ui-field ui-field--wide"><span class="ui-field__label">品名（中文）</span><input data-batch-field="name" placeholder="不修改" value="' + escapeHtml(draft.name || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">关联 SPU</span><input data-batch-field="relatedSpu" placeholder="不修改" value="' + escapeHtml(draft.relatedSpu || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">配货类型</span><select data-batch-field="fitType">' + selectOptions(['普货', '配件', '耗材&辅料'], 'fitType') + '</select></label>'
        + '<label class="ui-field"><span class="ui-field__label">型号</span><input data-batch-field="model" placeholder="不修改" value="' + escapeHtml(draft.model || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">识别码</span><input data-batch-field="identificationCode" placeholder="不修改" value="' + escapeHtml(draft.identificationCode || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">产品系列</span><input data-batch-field="productSeries" placeholder="不修改" value="' + escapeHtml(draft.productSeries || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">品牌</span><select data-batch-field="brand">' + selectOptions(brandOptions(''), 'brand') + '</select></label>'
        + '<label class="ui-field"><span class="ui-field__label">新品/老品</span><select data-batch-field="newness">' + selectOptions(['新品', '老品', '待识别'], 'newness') + '</select></label>'
        + '<label class="ui-field"><span class="ui-field__label">销售状态</span><select data-batch-field="salesStatus">' + selectOptions(['新品', '常规', '在售', '清仓', '停售', '未上市'], 'salesStatus') + '</select></label>'
        + '<label class="ui-field"><span class="ui-field__label">一级类别</span><input data-batch-field="category1" placeholder="不修改" value="' + escapeHtml(draft.category1 || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">二级类别</span><input data-batch-field="category2" placeholder="不修改" value="' + escapeHtml(draft.category2 || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">单位</span><input data-batch-field="unit" placeholder="不修改" value="' + escapeHtml(draft.unit || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">产品负责人</span><select data-batch-field="owner">' + selectOptions(['Admin', '张三', '李四'], 'owner') + '</select></label>'
        + '<h3 class="product-batch-section">物流报关</h3>'
        + '<label class="ui-field"><span class="ui-field__label">物流属性</span><select data-batch-field="logistics">' + selectOptions(['普货', '含电', '纯电', '液体', '粉末', '膏体', '带磁', '纺织品', '木质'], 'logistics') + '</select></label>'
        + '<label class="ui-field"><span class="ui-field__label">HS code</span><input data-batch-field="hsCode" placeholder="不修改" inputmode="numeric" maxlength="10" value="' + escapeHtml(draft.hsCode || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">申报中文名</span><input data-batch-field="declareNameCn" placeholder="不修改" value="' + escapeHtml(draft.declareNameCn || '') + '"></label>'
        + '<label class="ui-field"><span class="ui-field__label">申报英文名</span><input data-batch-field="declareNameEn" placeholder="不修改" value="' + escapeHtml(draft.declareNameEn || '') + '"></label>'
        + '<p class="product-batch-error" data-batch-error></p></div></div>';
      footer.innerHTML = '<button class="ui-button" type="button" data-batch-close>取消</button><button class="ui-button ui-button--primary" type="button" data-batch-save>保存修改</button>';
      if (window.enhanceCustomSelects) window.enhanceCustomSelects();
    }
    function renderImport() {
      captureManual(); syncTabs('import'); mask.querySelector('.product-batch-dialog').classList.add('is-import-mode'); body.className = 'ui-dialog__body ui-import__body product-batch-import-body'; footer.className = 'ui-dialog__footer ui-import__footer';
      if (!importFlow) importFlow = UIKit.createImportFlow({ title: '导入修改 SKU', guideTitle: '第一步：下载 SKU 批量修改模板', guideText: '请勿修改表头，请使用标准模板填写 SKU 编码和需要修改的字段；留空字段不会覆盖原有信息。支持.xlsx文件，单次仅导入一个文件。', accepted:'.xlsx', onDownload: downloadBatchTemplate, onConfirm: function (file, done) { done(); toast('已提交 ' + file.name + '，正在校验 SKU 批量修改数据'); } });
      importFlow.mount(body, footer, { onClose: close });
    }
    renderManual();
    function showResult(message, kind) { var node = mask.querySelector('[data-batch-error]'); node.textContent = message; node.classList.toggle('is-success', kind === 'success'); node.classList.toggle('is-warning', kind === 'warning'); }
    function save() {
      captureManual(); var codes = split(draft.skus || ''), matched = products.filter(function (row) { return codes.indexOf(String(row.sku).toLowerCase()) > -1; }), unknown = codes.filter(function (code) { return !products.some(function (row) { return String(row.sku).toLowerCase() === code; }); }), updates = {};
      if (!codes.length) { showResult('请至少输入一个 SKU', 'error'); return; }
      Object.keys(draft).forEach(function (field) { if (field !== 'skus' && String(draft[field] || '').trim()) updates[field] = String(draft[field]).trim(); });
      if (!Object.keys(updates).length) { showResult('请至少填写一个需要修改的字段', 'error'); return; }
      if (!matched.length) { showResult('未找到 SKU：' + unknown.join('、'), 'error'); return; }
      var savedAt = new Date().toISOString().slice(0, 16).replace('T', ' '); matched.forEach(function (row) { var changedContent = changeDetails(row, updates, Object.keys(updates)); Object.assign(row, updates, { updater: 'Admin', updatedAt: savedAt }); addOperationLog(row, '编辑', changedContent, 'Admin', savedAt); });
      search();
      if (unknown.length) { showResult('已成功修改 ' + matched.length + ' 个 SKU；' + unknown.length + ' 个 SKU 修改失败：未找到 ' + unknown.join('、'), 'warning'); toast('批量修改部分成功'); return; }
      showResult('已成功修改 ' + matched.length + ' 个 SKU', 'success'); toast('已批量更新 ' + matched.length + ' 个 SKU');
    }
    mask.addEventListener('input', function (event) { if (event.target.matches('[data-batch-field="hsCode"]')) event.target.value = event.target.value.replace(/\D/g, ''); });
    mask.addEventListener('click', function (event) { if (event.target === mask || event.target.closest('[data-batch-close]')) { close(); return; } var tab = event.target.closest('[data-batch-tab]'); if (tab) { if (tab.dataset.batchTab === 'import') renderImport(); else renderManual(); return; } if (event.target.closest('[data-batch-save]')) save(); });
    mask.addEventListener('keydown', function (event) { if (event.key === 'Escape') close(); }); mask.querySelector('#batchSkus').focus();
  }
  theadEl.addEventListener('change', function (e) {
    if (!e.target.matches('#selectAll')) return;
    filtered.forEach(function (row) { if (e.target.checked) selected.add(row.id); else selected.delete(row.id); });
    render();
  });
  theadEl.addEventListener('mousedown', function (e) {
    var handle = e.target.closest('[data-col-resize]');
    if (!handle) return;
    e.preventDefault();
    e.stopPropagation();
    var colKey = handle.getAttribute('data-col-resize');
    var th = handle.closest('th');
    if (!th) return;
    var view = currentListView === 'spu' ? 'spu' : 'sku';
    var startX = e.clientX;
    var startWidth = Math.round(th.getBoundingClientRect().width);
    var startTableMinW = parseFloat(tableEl.style.minWidth) || tableEl.offsetWidth;
    var finalWidth = startWidth;
    handle.classList.add('is-dragging');
    document.body.classList.add('v2-col-resizing');
    function onMove(ev) {
      var delta = ev.clientX - startX;
      finalWidth = Math.max(56, Math.min(600, Math.round(startWidth + delta)));
      th.style.width = finalWidth + 'px';
      th.style.minWidth = finalWidth + 'px';
      tableEl.style.minWidth = Math.max(600, Math.round(startTableMinW + (finalWidth - startWidth))) + 'px';
      syncStickyOffsets();
    }
    function onUp() {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      handle.classList.remove('is-dragging');
      document.body.classList.remove('v2-col-resizing');
      if (!customColWidths[view]) customColWidths[view] = {};
      customColWidths[view][colKey] = finalWidth;
      saveColWidths();
    }
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });
  theadEl.addEventListener('dblclick', function (e) {
    var handle = e.target.closest('[data-col-resize]');
    if (!handle) return;
    var colKey = handle.getAttribute('data-col-resize');
    var view = currentListView === 'spu' ? 'spu' : 'sku';
    if (customColWidths[view]) {
      delete customColWidths[view][colKey];
      saveColWidths();
      render();
    }
  });
  theadEl.addEventListener('click', function (e) {
    var thCopyBtn = e.target.closest('[data-copy-col]');
    if (thCopyBtn) {
      e.stopPropagation();
      var colKey = thCopyBtn.getAttribute('data-copy-col');
      var colLabel = thCopyBtn.getAttribute('data-copy-label') || colKey;
      var vals = [];
      if (currentListView === 'spu') {
        getFilteredSpus().forEach(function (entry) {
          var v = colKey === 'code' ? entry.spu.code : entry.spu[colKey];
          if (v && v !== '—') vals.push(String(v).trim());
        });
      } else {
        var sourceRows = selected.size ? filtered.filter(function (r) { return selected.has(r.id); }) : filtered;
        sourceRows.forEach(function (r) {
          var v = colKey === 'barcode' ? (r.identificationCode || r.barcode) : r[colKey];
          if (v && v !== '—') vals.push(String(v).trim());
        });
        if (colKey === 'relatedSpu') {
          vals = vals.filter(function (v, idx, arr) { return arr.indexOf(v) === idx; });
        }
      }
      copyTextToClipboard(vals.join('\n'), '已复制 ' + vals.length + ' 条' + colLabel);
      return;
    }
    if (!e.target.closest('#expandAllSpuBtn')) return;
    var entries = getFilteredSpus();
    var allOpen = entries.length > 0 && entries.every(function (item) { return expandedSpus.has(item.spu.code); });
    if (allOpen) {
      entries.forEach(function (item) { expandedSpus.delete(item.spu.code); });
    } else {
      entries.forEach(function (item) { expandedSpus.add(item.spu.code); });
    }
    render();
  });
  var viewSwitcher = document.querySelector('.view-mode-switcher');
  if (viewSwitcher) {
    viewSwitcher.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-list-view]');
      if (!btn) return;
      var targetView = btn.getAttribute('data-list-view');
      if (targetView === currentListView) return;
      currentListView = targetView;
      var searchTypeEl = document.querySelector('#skuSearchType');
      if (searchTypeEl) {
        if (targetView === 'spu' && searchTypeEl.value === 'sku') {
          searchTypeEl.value = 'relatedSpu';
          searchTypeEl.dispatchEvent(new Event('change', { bubbles: true }));
        } else if (targetView === 'sku' && searchTypeEl.value === 'relatedSpu') {
          searchTypeEl.value = 'sku';
          searchTypeEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
      var tableWrap = document.querySelector('.table-wrap');
      if (tableWrap) tableWrap.scrollLeft = 0;
      search();
    });
  }
  var kindSwitcher = document.querySelector('.product-kind-switcher');
  if (kindSwitcher) {
    kindSwitcher.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-kind-filter]');
      if (!btn) return;
      currentKindFilter = btn.getAttribute('data-kind-filter') || '';
      kindSwitcher.querySelectorAll('[data-kind-filter]').forEach(function (item) {
        var active = (item.getAttribute('data-kind-filter') || '') === currentKindFilter;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      search();
    });
  }
  body.addEventListener('change', function (e) { if (!e.target.matches('.row-check')) return; var id = Number(e.target.dataset.id); if (e.target.checked) selected.add(id); else selected.delete(id); render(); });
  body.addEventListener('click', function (e) {
    var cellCopyBtn = e.target.closest('[data-copy-val]');
    if (cellCopyBtn) {
      e.stopPropagation();
      var cv = cellCopyBtn.getAttribute('data-copy-val');
      copyTextToClipboard(cv, '已复制：' + cv);
      return;
    }
    var subCopyBtn = e.target.closest('[data-copy-spu-variants]');
    if (subCopyBtn) {
      e.stopPropagation();
      var sc = subCopyBtn.getAttribute('data-copy-spu-variants');
      var skus = spuVariants(sc).map(function (v) { return v.sku; }).filter(Boolean);
      copyTextToClipboard(skus.join('\n'), '已复制 ' + sc + ' 下 ' + skus.length + ' 条 SKU');
      return;
    }
    var expandBtn = e.target.closest('[data-spu-expand]');
    if (expandBtn) {
      var expandCode = expandBtn.getAttribute('data-spu-expand');
      if (expandedSpus.has(expandCode)) expandedSpus.delete(expandCode); else expandedSpus.add(expandCode);
      render();
      return;
    }
    var spuAuditBtn = e.target.closest('[data-spu-audit]');
    if (spuAuditBtn) {
      var auditCode = spuAuditBtn.getAttribute('data-spu-audit');
      var pendings = spuVariants(auditCode).filter(function (v) { return getRowAuditStatus(v) === '待审核'; });
      openAuditDialog(pendings, '已选择 SPU ' + auditCode + '（含 ' + pendings.length + ' 个待审核 SKU）');
      return;
    }
    var spuSubmitBtn = e.target.closest('[data-spu-submit-audit]');
    if (spuSubmitBtn) {
      var subCode = spuSubmitBtn.getAttribute('data-spu-submit-audit');
      submitRowsForAudit(spuVariants(subCode), 'SPU ' + subCode + ' 下的未提审 SKU 已提交');
      return;
    }
    var spuDetailBtn = e.target.closest('[data-spu-detail]');
    if (spuDetailBtn) {
      openSpuDetail(spuDetailBtn.getAttribute('data-spu-detail'));
      return;
    }
    var spuLogBtn = e.target.closest('[data-spu-log]');
    if (spuLogBtn) {
      var logSpu = spuRegistry.find(function (item) { return item.code === spuLogBtn.getAttribute('data-spu-log'); });
      if (logSpu) openSpuLog(logSpu);
      return;
    }
    var spuAddVarBtn = e.target.closest('[data-spu-add-variant]');
    if (spuAddVarBtn) {
      if (spuAddVarBtn.disabled) return;
      var targetSpu = spuRegistry.find(function (item) { return item.code === spuAddVarBtn.getAttribute('data-spu-add-variant'); });
      if (targetSpu) openUnifiedCreateModal({ mode: 'existing', spuCode: targetSpu.code, lockSpu: true });
      return;
    }
    var button = e.target.closest('[data-action]');
    if (!button) return;
    var row = products.find(function (item) { return item.id === Number(button.dataset.id); });
    if (!row) return;
    if (button.dataset.action === 'audit') { openAuditDialog([row], '已选择 1 个待审核 SKU（' + row.sku + '）'); return; }
    if (button.dataset.action === 'submit-audit') { submitRowsForAudit([row], 'SKU ' + row.sku + ' 已提交'); return; }
    if (button.dataset.action === 'spu') { openSpuDetail(button.dataset.spu); return; }
    if (button.dataset.action === 'view-source') { var sourceRow = products.find(function (item) { return item.id === Number(button.dataset.sourceId); }); if (sourceRow) openModal(sourceRow, { readOnly: true }); return; }
    if (button.dataset.action === 'view') {
      if (isComboProduct(row)) openComboCreateModal({ mode: 'detail', product: row, readOnly: true });
      else if (row.relatedSpu && row.relatedSpu !== '—') openSpuDetail(row.relatedSpu, { focusSkuId: row.id, readOnly: true });
      else openModal(row, { readOnly: true });
      return;
    }
    if (button.dataset.action === 'edit') {
      if (isComboProduct(row)) openComboCreateModal({ mode: 'detail', product: row, readOnly: false });
      else if (row.relatedSpu && row.relatedSpu !== '—') openSpuDetail(row.relatedSpu, { focusSkuId: row.id, readOnly: false });
      else openModal(row, { readOnly: false });
      return;
    }
    if (button.dataset.action === 'copy') { openModal(row, { copy: true }); }
    if (button.dataset.action === 'combo') { e.stopPropagation(); openComboSummary(row, button); }
    if (button.dataset.action === 'log') openLog(row);
    if (button.dataset.action === 'toggle-enabled') { var previousStatus = row.enabled === false ? '停用' : '启用'; row.enabled = !row.enabled; var savedAt = new Date().toISOString().slice(0, 16).replace('T', ' '), statusText = row.enabled ? '启用' : '停用'; Object.assign(row, { updater: 'Admin', updatedAt: savedAt }); addOperationLog(row, '编辑', '产品状态：' + previousStatus + ' → ' + statusText, 'Admin', savedAt); render(); toast('SKU 已' + statusText); }
    if (button.dataset.action === 'delete') openDeleteConfirm(row);
  });
  var comboSeqCounter = 1;
  var COMBO_BRAND_CODES = [
    { name: 'ARCCAPTAIN', code: 'AR' },
    { name: 'JASIC', code: 'JS' },
    { name: '摩瑞斯', code: 'MR' }
  ];
  var COMBO_COUNTRY_CODES = [
    { name: '全球通用', code: 'GL' },
    { name: '美国', code: 'US' },
    { name: '欧盟', code: 'EU' },
    { name: '英国', code: 'UK' },
    { name: '澳大利亚', code: 'AU' },
    { name: '加拿大', code: 'CA' }
  ];
  function openComboCreateModal(opts) {
    var options = opts || {};
    var isDetail = options.mode === 'detail' && Boolean(options.product);
    var detailProduct = isDetail ? options.product : null;
    var isReadOnly = isDetail ? (options.readOnly !== false) : false;
    var mask = document.createElement('div');
    mask.className = 'combo-create-mask';
    var selectedMap = {};
    if (detailProduct && Array.isArray(detailProduct.comboItems)) {
      detailProduct.comboItems.forEach(function (ci) { if (ci && ci.sku) selectedMap[ci.sku] = Math.max(1, Number(ci.quantity) || 1); });
    }
    var seqText = String(comboSeqCounter).padStart(3, '0');
    var activeAnchor = 'basic';
    var comboAnchorLockUntil = 0;
    var comboMaterialCatalog = [
      { sku: '80001000034', name: 'MIG焊丝中性外包装袋', cost: '1.3700' },
      { sku: '80001000032', name: '焊接贴纸标签', cost: '0.3600' },
      { sku: '80001000031', name: '镭射封口袋', cost: '0.1720' },
      { sku: 'HC-BZ-001', name: '碳钢焊条塑胶盒', cost: '2.8000' },
      { sku: 'AR-YLK001', name: '引流卡', cost: '0.0900' }
    ];
    function findBrandCodeByName(name) {
      var f = COMBO_BRAND_CODES.find(function (b) { return b.name === name; });
      return f ? f.code : '';
    }
    function findCatCodeByName(name) {
      var f = CATEGORY_TREE.find(function (c) { return c.name === name; });
      return f ? f.code : '';
    }
    var form = detailProduct ? {
      brandCode: findBrandCodeByName(detailProduct.brand),
      countryCode: detailProduct.country || '',
      catCode: findCatCodeByName(detailProduct.category1),
      name: detailProduct.name || '',
      englishName: detailProduct.englishName || '',
      unit: detailProduct.unit || '套',
      fitType: detailProduct.fitType || '普货',
      owner: detailProduct.owner || 'Admin',
      newness: detailProduct.newness || '新品',
      salesStatus: detailProduct.salesStatus || '新品',
      identificationCode: detailProduct.identificationCode || (detailProduct.barcode && detailProduct.barcode !== '—' ? detailProduct.barcode : ''),
      lingxingSku: detailProduct.lingxingSku && detailProduct.lingxingSku !== '—' ? detailProduct.lingxingSku : '',
      remark: detailProduct.remark || '',
      salesPlatforms: Array.isArray(detailProduct.salesPlatforms) ? detailProduct.salesPlatforms.slice() : [],
      firstProjectDate: detailProduct.firstProjectDate || '',
      launchDate: detailProduct.launchDate || '',
      singleL: detailProduct.singleLength || '', singleW: detailProduct.singleWidth || '', singleH: detailProduct.singleHeight || '', singleWeight: detailProduct.singleWeight || '',
      pkgL: detailProduct.packageLength || '', pkgW: detailProduct.packageWidth || '', pkgH: detailProduct.packageHeight || '', pkgWeight: detailProduct.packageWeight || '',
      cartonL: detailProduct.cartonLength || '', cartonW: detailProduct.cartonWidth || '', cartonH: detailProduct.cartonHeight || '', cartonQty: detailProduct.cartonQuantity || '',
      hsCode: detailProduct.hsCode || '', declarationValue: detailProduct.declarationValue || '', logistics: detailProduct.logistics || '普货', declareCn: detailProduct.declareNameCn || '', declareEn: detailProduct.declareNameEn || '',
      clearanceRows: Array.isArray(detailProduct.clearanceFees) ? detailProduct.clearanceFees.map(function (r) { return Object.assign({}, r); }) : [],
      purchaseRows: Array.isArray(detailProduct.purchaseSuppliers) && detailProduct.purchaseSuppliers.length
        ? detailProduct.purchaseSuppliers.map(function (r) { return Object.assign({}, r); })
        : [{ code: (findSupplierMeta(detailProduct.supplier) && findSupplierMeta(detailProduct.supplier).code) || 'SUP-001', name: detailProduct.supplier && detailProduct.supplier !== '—' ? detailProduct.supplier : '深圳焊虎机电有限公司', proxySupplier: detailProduct.proxySupplier || '', partNo: '', cycle: '', moq: '', buyer: 'Admin' }],
      materialRows: Array.isArray(detailProduct.materials) ? detailProduct.materials.map(function (r) { return Object.assign({}, r); }) : [],
      mediaTab: 'main',
      mainImages: Array.isArray(detailProduct.mainImages) ? detailProduct.mainImages.slice() : [],
      realImages: Array.isArray(detailProduct.realImages) ? detailProduct.realImages.slice() : [],
      searchKw: ''
    } : {
      brandCode: '', countryCode: '', catCode: '',
      name: '', englishName: '', unit: '套', fitType: '普货', owner: 'Admin',
      newness: '新品', salesStatus: '新品', identificationCode: '', lingxingSku: '', remark: '',
      salesPlatforms: [], firstProjectDate: '', launchDate: '',
      singleL: '', singleW: '', singleH: '', singleWeight: '',
      pkgL: '', pkgW: '', pkgH: '', pkgWeight: '',
      cartonL: '', cartonW: '', cartonH: '', cartonQty: '',
      hsCode: '', declarationValue: '', logistics: '普货', declareCn: '', declareEn: '',
      clearanceRows: [],
      purchaseRows: [{ code: 'SUP-001', name: '深圳焊虎机电有限公司', proxySupplier: '', partNo: '', cycle: '', moq: '', buyer: 'Admin' }],
      materialRows: [],
      mediaTab: 'main',
      mainImages: [],
      realImages: [],
      searchKw: ''
    };
    var snapshotForm = JSON.parse(JSON.stringify(form));
    var snapshotSelected = Object.assign({}, selectedMap);
    var comboPlatformOpen = false;
    var fieldErrors = {};
    var errorMsg = '';

    function isCodeReady() {
      return isDetail ? true : Boolean(form.brandCode && form.countryCode && form.catCode);
    }
    function buildComboCode() {
      if (isDetail && detailProduct) return detailProduct.sku;
      if (!isCodeReady()) return '';
      return 'B' + form.brandCode + form.countryCode + form.catCode + seqText;
    }

    var navTabs = [
      { key: 'basic', label: '基本信息' },
      { key: 'combo', label: '组合明细' },
      { key: 'size', label: '尺寸重量' },
      { key: 'logistics', label: '物流报关清关' },
      { key: 'purchase', label: '采购信息' },
      { key: 'materials', label: '关联辅料' },
      { key: 'media', label: '图片信息' }
    ];

    function renderSourceRowsHtml() {
      var kw = form.searchKw.trim().toLowerCase();
      var singles = products.filter(function (p) {
        if (isComboProduct(p)) return false;
        if (getRowAuditStatus(p) !== '已通过') return false;
        if (!kw) return true;
        return (String(p.sku) + ' ' + String(p.name) + ' ' + String(p.model || '')).toLowerCase().indexOf(kw) > -1;
      });
      if (!singles.length) return '<tr><td colspan="6" class="combo-empty-td">暂无匹配的单品 SKU</td></tr>';
      return singles.map(function (p) {
        var checked = Boolean(selectedMap[p.sku]);
        return '<tr class="' + (checked ? 'is-checked' : '') + '" data-cc-toggle-sku="' + escapeHtml(p.sku) + '">' +
          '<td style="text-align:center"><input type="checkbox" ' + (checked ? 'checked' : '') + ' aria-label="勾选 ' + escapeHtml(p.sku) + '"></td>' +
          '<td class="combo-sku-cell">' + escapeHtml(p.sku) + '</td>' +
          '<td class="combo-name-cell" title="' + escapeHtml(p.name) + '">' + escapeHtml(p.name) + '</td>' +
          '<td>' + escapeHtml(p.brand || '—') + '</td>' +
          '<td>' + escapeHtml(p.country || 'GL') + '</td>' +
          '<td>' + escapeHtml(p.unit || '件') + '</td>' +
        '</tr>';
      }).join('');
    }

    function renderSelectedRowsHtml() {
      var skus = Object.keys(selectedMap);
      if (!skus.length) {
        return '<tr><td colspan="5" class="combo-empty-td"><div class="combo-empty-box"><strong>暂未选择子件</strong><span>从左侧勾选单品即可加入，支持多品组合或同品多件装</span></div></td></tr>';
      }
      return skus.map(function (sku, idx) {
        var p = products.find(function (item) { return item.sku === sku; });
        var qty = selectedMap[sku];
        var childCountry = (p && p.country) || 'GL';
        var countryWarn = Boolean(form.countryCode && form.countryCode !== 'GL' && childCountry !== 'GL' && childCountry !== form.countryCode);
        return '<tr>' +
          '<td>' + (idx + 1) + '</td>' +
          '<td class="combo-sku-cell"><div>' + escapeHtml(sku) + '</div>' + (countryWarn ? '<span class="combo-warn-tag" title="子件国家（' + escapeHtml(childCountry) + '）与组合适用国家（' + escapeHtml(form.countryCode) + '）不一致">国家不一致</span>' : '') + '</td>' +
          '<td class="combo-name-cell" title="' + escapeHtml(p ? p.name : '—') + '">' + escapeHtml(p ? p.name : '—') + '</td>' +
          '<td><div class="combo-stepper"><button type="button" class="combo-step-btn" data-cc-step="-1" data-cc-step-sku="' + escapeHtml(sku) + '"' + (qty <= 1 ? ' disabled' : '') + '>−</button><input type="number" min="1" step="1" class="combo-qty-input" data-cc-qty="' + escapeHtml(sku) + '" value="' + qty + '"><button type="button" class="combo-step-btn" data-cc-step="1" data-cc-step-sku="' + escapeHtml(sku) + '">+</button></div></td>' +
          '<td><button type="button" class="link danger-link" data-cc-remove="' + escapeHtml(sku) + '">移除</button></td>' +
        '</tr>';
      }).join('');
    }

    function updateComboListsDom() {
      var srcBody = mask.querySelector('[data-cc-source-body]');
      if (srcBody) srcBody.innerHTML = renderSourceRowsHtml();
      var selBody = mask.querySelector('[data-cc-selected-body]');
      if (selBody) selBody.innerHTML = renderSelectedRowsHtml();
      var statEl = mask.querySelector('[data-cc-stat]');
      if (statEl) {
        var skus = Object.keys(selectedMap), totalQty = 0;
        skus.forEach(function (s) { totalQty += selectedMap[s]; });
        statEl.innerHTML = '<span class="combo-stat-pill">已选 <b>' + skus.length + '</b> 种单品</span><span class="combo-stat-pill">共 <b>' + totalQty + '</b> 件</span>';
      }
    }

    function renderComboModal(preserveScroll) {
      var prevScroll = preserveScroll && mask.querySelector('[data-combo-scroll]') ? mask.querySelector('[data-combo-scroll]').scrollTop : 0;
      var comboCode = buildComboCode();
      var skus = Object.keys(selectedMap), totalQty = 0;
      skus.forEach(function (s) { totalQty += selectedMap[s]; });

      var basicCard = '<section class="v2-sec-card" data-combo-sec="basic">'
        + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">基本信息</span><span class="v2-sec-card-sub">' + (comboCode ? ('SKU 编码：<strong>' + escapeHtml(comboCode) + '</strong>' + (isDetail ? '' : '<span class="v2-side-new-tag">新增</span>')) : '选齐品牌、国家、一级类目后自动生成 SKU 编码') + '</span></div>'
        + '<div class="v2-create-grid v2-create-grid--3">'
        + '<div class="v2-create-field"><label><i class="req">*</i>品牌</label><select data-cc-f="brandCode" class="' + (fieldErrors.brandCode ? 'is-error' : '') + '"><option value="">请选择品牌</option>'
        + COMBO_BRAND_CODES.map(function (b) { return '<option value="' + b.code + '"' + (b.code === form.brandCode ? ' selected' : '') + '>' + b.name + ' (' + b.code + ')</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>适用国家</label><select data-cc-f="countryCode" class="' + (fieldErrors.countryCode ? 'is-error' : '') + '"><option value="">请选择国家</option>'
        + COMBO_COUNTRY_CODES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === form.countryCode ? ' selected' : '') + '>' + c.name + ' (' + c.code + ')</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>一级类目</label><select data-cc-f="catCode" class="' + (fieldErrors.catCode ? 'is-error' : '') + '"><option value="">请选择一级类目</option>'
        + CATEGORY_TREE.map(function (c) { return '<option value="' + c.code + '"' + (c.code === form.catCode ? ' selected' : '') + '>' + c.name + ' (' + c.code + ')</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>品名（中文）</label><input data-cc-f="name" class="' + (fieldErrors.name ? 'is-error' : '') + '" maxlength="80" placeholder="请输入中文品名" value="' + escapeHtml(form.name) + '"></div>'
        + '<div class="v2-create-field"><label>品名（英文）</label><input data-cc-f="englishName" placeholder="请输入英文品名" inputmode="latin" value="' + escapeHtml(form.englishName) + '"></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>产品负责人</label><select data-cc-f="owner" class="' + (fieldErrors.owner ? 'is-error' : '') + '">'
        + ['Admin', '张三', '李四'].map(function (o) { return '<option value="' + o + '"' + (o === form.owner ? ' selected' : '') + '>' + o + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>单位</label><select data-cc-f="unit">'
        + ['套', '箱', '件', '盒'].map(function (u) { return '<option value="' + u + '"' + (u === form.unit ? ' selected' : '') + '>' + u + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>配货类型</label><select data-cc-f="fitType">'
        + ['普货', '配件', '耗材&辅料'].map(function (f) { return '<option value="' + f + '"' + (f === form.fitType ? ' selected' : '') + '>' + f + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label>新品/老品</label><select data-cc-f="newness">'
        + ['', '新品', '老品', '待识别'].map(function (n) { return '<option value="' + n + '"' + (n === form.newness ? ' selected' : '') + '>' + (n || '请选择') + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label>销售状态</label><select data-cc-f="salesStatus">'
        + ['新品', '常规', '在售', '清仓', '停售', '未上市'].map(function (s) { return '<option value="' + s + '"' + (s === form.salesStatus ? ' selected' : '') + '>' + s + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label>识别码 <span class="ui-help-icon" title="UPC/EAN/ISBN/GTIN/IMEI/SN等">?</span></label><input data-cc-f="identificationCode" placeholder="请输入识别码" value="' + escapeHtml(form.identificationCode) + '"></div>'
        + '<div class="v2-create-field"><label>领星 SKU</label><input data-cc-f="lingxingSku" placeholder="选填，同步后可映射" value="' + escapeHtml(form.lingxingSku) + '"></div>'
        + '<div class="v2-create-field v2-create-field--span2"><label>销售平台</label><div class="v2-var-multi v2-plat-multi' + (comboPlatformOpen && !isReadOnly ? ' is-open' : '') + '">'
        + '<div class="v2-var-trigger" data-cc-plat-trigger tabindex="0">'
        + (form.salesPlatforms.length ? form.salesPlatforms.map(function (pl) { return '<span class="v2-var-chip">' + escapeHtml(pl) + (isReadOnly ? '' : '<button type="button" class="v2-var-chip-x" data-cc-plat-rm="' + escapeHtml(pl) + '" aria-label="移除 ' + escapeHtml(pl) + '">×</button>') + '</span>'; }).join('') : '<span class="v2-var-placeholder">' + (isReadOnly ? '—' : '请选择销售平台（可多选）') + '</span>')
        + '<span class="v2-var-arrow">⌄</span></div>'
        + '<div class="v2-var-panel"' + (comboPlatformOpen && !isReadOnly ? '' : ' hidden') + '>'
        + (SALES_PLATFORMS.length > 6 ? '<div class="v2-multi-search"><input type="text" data-v2-multi-filter placeholder="搜索销售平台..."></div>' : '')
        + SALES_PLATFORMS.map(function (pl) { var chk = form.salesPlatforms.indexOf(pl) > -1; return '<label class="v2-var-opt' + (chk ? ' is-checked' : '') + '" data-v2-multi-opt="' + escapeHtml(pl.toLowerCase()) + '"><input type="checkbox" data-cc-plat-check value="' + escapeHtml(pl) + '"' + (chk ? ' checked' : '') + '><span>' + escapeHtml(pl) + '</span></label>'; }).join('')
        + '<div class="v2-multi-empty" data-v2-multi-empty hidden>无匹配结果</div>'
        + '</div></div></div>'
        + '<div class="v2-create-field"><label>首次立项时间</label>' + renderDateInputHtml('data-cc-f="firstProjectDate"', form.firstProjectDate, '请选择立项时间', isReadOnly) + '</div>'
        + '<div class="v2-create-field"><label>上市时间</label>' + renderDateInputHtml('data-cc-f="launchDate"', form.launchDate, '请选择上市时间', isReadOnly) + '</div>'
        + '<div class="v2-create-field v2-create-field--full"><label>备注</label><textarea data-cc-f="remark" placeholder="请输入备注">' + escapeHtml(form.remark) + '</textarea></div>'
        + '</div></section>';

      var comboCard = '<section class="v2-sec-card" data-combo-sec="combo">'
        + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">组合明细</span></div>'
        + '<div class="combo-split-inline">'
        + '<div class="combo-pane-box">'
        + '<div class="combo-pane-subhead"><span>选择单品 SKU</span></div>'
        + '<div class="combo-picker-bar"><input type="text" data-cc-search placeholder="搜索单品 SKU / 品名 / 型号" value="' + escapeHtml(form.searchKw) + '"></div>'
        + '<div class="combo-table-scroll"><table class="combo-source-table"><thead><tr><th style="width:40px;text-align:center">选</th><th style="width:138px">单品 SKU</th><th>品名</th><th style="width:94px">品牌</th><th style="width:58px">国家</th><th style="width:50px">单位</th></tr></thead><tbody data-cc-source-body>' + renderSourceRowsHtml() + '</tbody></table></div>'
        + '</div>'
        + '<div class="combo-pane-box">'
        + '<div class="combo-pane-subhead"><span>已选子件明细</span></div>'
        + '<div class="combo-table-scroll"><table class="combo-selected-table"><thead><tr><th style="width:46px">序号</th><th style="width:138px">单品 SKU</th><th>品名</th><th style="width:110px">数量</th><th style="width:54px">操作</th></tr></thead><tbody data-cc-selected-body>' + renderSelectedRowsHtml() + '</tbody></table></div>'
        + '</div>'
        + '</div></section>';

      var sizeCard = '<section class="v2-sec-card" data-combo-sec="size" data-anchor-sec="size">'
        + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">尺寸重量</span></div>'
        + '<div class="v2-create-grid">'
        + '<div class="v2-create-field"><label>单品尺寸（长*宽*高）</label><div class="size-triple"><input data-cc-f="singleL" value="' + escapeHtml(form.singleL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="singleW" value="' + escapeHtml(form.singleW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="singleH" value="' + escapeHtml(form.singleH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
        + '<div class="v2-create-field"><label>单品净重</label><div class="size-unit-input"><input data-cc-f="singleWeight" value="' + escapeHtml(form.singleWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
        + '<div class="v2-create-field"><label>包装尺寸（长*宽*高）</label><div class="size-triple"><input data-cc-f="pkgL" value="' + escapeHtml(form.pkgL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="pkgW" value="' + escapeHtml(form.pkgW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="pkgH" value="' + escapeHtml(form.pkgH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
        + '<div class="v2-create-field"><label>包装毛重</label><div class="size-unit-input"><input data-cc-f="pkgWeight" value="' + escapeHtml(form.pkgWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
        + '<div class="v2-create-field"><label>箱规尺寸（长*宽*高）</label><div class="size-triple"><input data-cc-f="cartonL" value="' + escapeHtml(form.cartonL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="cartonW" value="' + escapeHtml(form.cartonW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="cartonH" value="' + escapeHtml(form.cartonH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
        + '<div class="v2-create-field"><label>箱规数量</label><div class="size-unit-input"><input data-cc-f="cartonQty" value="' + escapeHtml(form.cartonQty) + '" placeholder="请输入" inputmode="numeric"><span class="size-unit">pcs</span></div></div>'
        + '</div></section>';

      var clearanceRowsHtml = form.clearanceRows.length
        ? form.clearanceRows.map(function (cr, idx) {
            return '<tr><td>' + (idx + 1) + '</td>'
              + '<td><select data-cc-cr-idx="' + idx + '" data-cc-cr-f="country"><option value="">请选择国家</option>' + clearanceCountries.map(function (c) { return '<option value="' + c + '"' + (c === cr.country ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></td>'
              + '<td><input data-cc-cr-idx="' + idx + '" data-cc-cr-f="hsCode" value="' + escapeHtml(cr.hsCode) + '" maxlength="10" placeholder="请输入"></td>'
              + '<td><div class="clearance-price"><input data-cc-cr-idx="' + idx + '" data-cc-cr-f="unitPrice" value="' + escapeHtml(cr.unitPrice) + '" placeholder="0.00"><select data-cc-cr-idx="' + idx + '" data-cc-cr-f="currency">' + clearanceCurrencies.map(function (cur) { return '<option value="' + cur + '"' + (cur === (cr.currency || 'CNY') ? ' selected' : '') + '>' + cur + '</option>'; }).join('') + '</select></div></td>'
              + '<td><div class="clearance-rate"><input data-cc-cr-idx="' + idx + '" data-cc-cr-f="taxRate" value="' + escapeHtml(cr.taxRate) + '" placeholder="0.0000"><span>%</span></div></td>'
              + '<td><input data-cc-cr-idx="' + idx + '" data-cc-cr-f="remark" value="' + escapeHtml(cr.remark) + '" placeholder="请输入备注"></td>'
              + '<td><button type="button" class="link danger-link" data-cc-cr-remove="' + idx + '">移除</button></td></tr>';
          }).join('')
        : '<tr><td colspan="7" class="v2-subtable-empty">暂无清关费用记录</td></tr>';

      var logisticsCard = '<section class="v2-sec-card" data-combo-sec="logistics">'
        + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">物流报关清关</span></div>'
        + '<div class="v2-create-grid v2-create-grid--3">'
        + '<div class="v2-create-field"><label>HS code</label><input data-cc-f="hsCode" inputmode="numeric" maxlength="10" placeholder="请输入" value="' + escapeHtml(form.hsCode) + '"></div>'
        + '<div class="v2-create-field"><label>申报价值</label><input data-cc-f="declarationValue" type="number" min="0" step="0.01" placeholder="请输入申报价值" value="' + escapeHtml(form.declarationValue) + '"></div>'
        + '<div class="v2-create-field"><label>物流属性</label><select data-cc-f="logistics">'
        + ['普货', '含电', '纯电', '液体', '粉末', '膏体', '带磁', '纺织品', '木质'].map(function (l) { return '<option value="' + l + '"' + (l === form.logistics ? ' selected' : '') + '>' + l + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label>申报中文名</label><input data-cc-f="declareCn" placeholder="请输入申报中文名" value="' + escapeHtml(form.declareCn) + '"></div>'
        + '<div class="v2-create-field v2-create-field--span2"><label>申报英文名</label><input data-cc-f="declareEn" placeholder="请输入申报英文名" value="' + escapeHtml(form.declareEn) + '"></div>'
        + '</div>'
        + '<div class="clearance-fee-block"><div class="clearance-fee-head"><h3>清关费用</h3></div><div class="clearance-table-wrap"><table class="clearance-table"><thead><tr><th>序号</th><th>国家</th><th>清关 HS CODE</th><th>清关单价</th><th>清关税率</th><th>备注</th><th>操作</th></tr></thead><tbody>' + clearanceRowsHtml + '</tbody></table><div class="clearance-add-row"><button type="button" class="clearance-add-button" data-cc-cr-add aria-label="添加国家">＋</button><span class="clearance-add-text">添加国家</span></div></div></div>'
        + '</section>';

      var purchaseRowsHtml = form.purchaseRows.map(function (pr, idx) {
        var isDef = idx === 0, onlyOne = form.purchaseRows.length <= 1;
        return '<tr>'
          + '<td><span class="purchase-reference' + (pr.code ? '' : ' empty') + '">' + escapeHtml(pr.code || '—') + '</span></td>'
          + '<td><div class="purchase-supplier-cell"><select data-cc-pr-idx="' + idx + '" data-cc-pr-f="name"><option value="">请选择供应商</option>' + supplierCatalog.map(function (s) { return '<option value="' + escapeHtml(s.name) + '"' + (s.name === pr.name ? ' selected' : '') + '>' + escapeHtml(s.name) + '</option>'; }).join('') + '</select>' + (isDef ? '<span class="purchase-default-tag">默认</span>' : '') + '</div></td>'
          + '<td><select data-cc-pr-idx="' + idx + '" data-cc-pr-f="proxySupplier"><option value="">请选择代采供应商</option>' + defaultProxySuppliers.map(function (s) { return '<option value="' + escapeHtml(s) + '"' + (s === pr.proxySupplier ? ' selected' : '') + '>' + escapeHtml(s) + '</option>'; }).join('') + '</select></td>'
          + '<td><input data-cc-pr-idx="' + idx + '" data-cc-pr-f="partNo" value="' + escapeHtml(pr.partNo) + '" placeholder="请输入"></td>'
          + '<td><input data-cc-pr-idx="' + idx + '" data-cc-pr-f="cycle" value="' + escapeHtml(pr.cycle) + '" inputmode="numeric" placeholder="请输入"></td>'
          + '<td><input data-cc-pr-idx="' + idx + '" data-cc-pr-f="moq" value="' + escapeHtml(pr.moq) + '" inputmode="numeric" placeholder="请输入"></td>'
          + '<td><span class="purchase-reference' + (pr.buyer ? '' : ' empty') + '">' + escapeHtml(pr.buyer || '—') + '</span></td>'
          + '<td><div class="purchase-row-actions"><button type="button" class="link purchase-action-button" data-cc-pr-default="' + idx + '"' + (isDef ? ' disabled' : '') + '>设为默认</button><button type="button" class="link purchase-action-button danger-link" data-cc-pr-remove="' + idx + '"' + (onlyOne ? ' disabled' : '') + '>删除</button></div></td>'
          + '</tr>';
      }).join('');

      var purchaseCard = '<section class="v2-sec-card" data-combo-sec="purchase">'
        + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">采购信息</span><button type="button" class="button primary purchase-add-button" data-cc-pr-add>＋ 新增采购</button></div>'
        + '<div class="purchase-info-table-wrap"><table class="editor-purchase-table"><thead><tr><th>供应商编码</th><th>供应商名称</th><th>代采供应商</th><th>供应商料号</th><th>采购周期（天数）</th><th>最小起订量</th><th>采购员</th><th>操作</th></tr></thead><tbody>' + purchaseRowsHtml + '</tbody></table></div>'
        + '</section>';

      var matTotal = form.materialRows.reduce(function (s, m) { return s + ((Number(m.cost) || 0) * (Number(m.ratio) || 0) / 100); }, 0).toFixed(4);
      var materialRowsHtml = form.materialRows.map(function (mr, idx) {
        return '<tr><td>' + (idx + 1) + '</td>'
          + '<td><select data-cc-mr-idx="' + idx + '" data-cc-mr-f="sku"><option value="">请选择关联辅料</option>' + comboMaterialCatalog.map(function (m) { return '<option value="' + m.sku + '"' + (m.sku === mr.sku ? ' selected' : '') + '>' + escapeHtml(m.name + ' / ' + m.sku) + '</option>'; }).join('') + '</select></td>'
          + '<td><input value="' + escapeHtml(mr.cost || '') + '" placeholder="自动带入" readonly></td>'
          + '<td><input data-cc-mr-idx="' + idx + '" data-cc-mr-f="ratio" value="' + escapeHtml(mr.ratio) + '" placeholder="100"></td>'
          + '<td><input data-cc-mr-idx="' + idx + '" data-cc-mr-f="remark" value="' + escapeHtml(mr.remark) + '" placeholder="请输入备注"></td>'
          + '<td><button type="button" class="link danger-link" data-cc-mr-remove="' + idx + '">删除</button></td></tr>';
      }).join('');

      var materialsCard = '<section class="v2-sec-card" data-combo-sec="materials">'
        + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">关联辅料</span></div>'
        + '<div class="material-table-wrap"><table class="editor-material-table"><thead><tr><th>序号</th><th>辅料品名 / 辅料SKU</th><th>单位成本（¥）</th><th>辅料比例 <span class="material-help">i</span></th><th>备注</th><th>操作</th></tr></thead><tbody>' + materialRowsHtml + '<tr class="material-add-row"><td><button type="button" class="material-add-button" data-cc-mr-add aria-label="新增关联辅料">＋</button></td><td colspan="5"><span>新增关联辅料</span></td></tr></tbody><tfoot><tr><td colspan="6"><strong>总计</strong><span>成本（¥）：<b>' + matTotal + '</b></span></td></tr></tfoot></table></div>'
        + '</section>';

      var mediaCard = renderPictureWallCard({
        secAttr: 'data-combo-sec="media"',
        prefix: 'cc',
        mediaTab: form.mediaTab,
        mainImages: form.mainImages,
        realImages: form.realImages,
        readOnly: isReadOnly
      });

      var comboTitleHtml = isDetail
        ? ('<h2>' + (isReadOnly ? '组合 SKU 详情' : '编辑组合 SKU') + ' · ' + escapeHtml(detailProduct.sku) + '<span class="v2-detail-mode-tag' + (isReadOnly ? '' : ' is-editing') + '">' + (isReadOnly ? '只读' : '编辑中') + '</span></h2>')
        : '<h2>新建组合 SKU</h2>';
      var comboCanAudit = isDetail && detailProduct && (getRowAuditStatus(detailProduct) === '草稿' || getRowAuditStatus(detailProduct) === '已驳回');
      var comboFootBtnsHtml = isDetail
        ? (isReadOnly
            ? '<button type="button" class="ui-button" data-cc-close>关闭</button><button type="button" class="ui-button ui-button--primary" data-cc-detail-edit>编辑</button>'
            : ('<button type="button" class="ui-button" data-cc-detail-cancel>取消编辑</button>'
              + (comboCanAudit
                ? '<button type="button" class="ui-button" data-cc-submit="草稿">保存草稿</button><button type="button" class="ui-button ui-button--primary" data-cc-submit="待审核">提交审核</button>'
                : '<button type="button" class="ui-button ui-button--primary" data-cc-submit="keep">保存</button>')))
        : '<button type="button" class="ui-button" data-cc-close>取消</button><button type="button" class="ui-button" data-cc-submit="草稿">保存草稿</button><button type="button" class="ui-button ui-button--primary" data-cc-submit="待审核">提交审核</button>';

      mask.innerHTML =
        '<section class="combo-create-dialog' + (isReadOnly ? ' is-readonly' : '') + '" role="dialog" aria-modal="true" aria-label="' + (isDetail ? '组合 SKU 详情' : '新建组合 SKU') + '">' +
          '<header class="combo-create-head">' +
            comboTitleHtml +
            '<button type="button" class="combo-create-close" data-cc-close aria-label="关闭">×</button>' +
          '</header>' +
          '<div class="combo-create-body combo-create-body--split">' +
            '<div class="v2-step2-scroll-pane" data-combo-scroll>' +
              basicCard + comboCard + sizeCard + logisticsCard + purchaseCard + materialsCard + mediaCard +
            '</div>' +
            '<nav class="v2-step2-anchor-rail" aria-label="模块锚点导航">' +
              navTabs.map(function (t) { return '<button type="button" class="v2-anchor-btn' + (t.key === activeAnchor ? ' is-active' : '') + '" data-combo-jump="' + t.key + '">' + t.label + '</button>'; }).join('') +
            '</nav>' +
          '</div>' +
          '<footer class="combo-create-foot">' +
            '<div class="combo-stat-pills" data-cc-stat>' +
              '<span class="combo-stat-pill">已选 <b>' + skus.length + '</b> 种单品</span>' +
              '<span class="combo-stat-pill">共 <b>' + totalQty + '</b> 件</span>' +
            '</div>' +
            '<div class="combo-create-foot-btns">' +
              '<span class="combo-create-error" data-cc-error>' + escapeHtml(errorMsg) + '</span>' +
              comboFootBtnsHtml +
            '</div>' +
          '</footer>' +
        '</section>';

      if (isReadOnly) {
        applyReadOnlyTextView(mask.querySelector('.combo-create-body'));
      } else if (isDetail) {
        ['brandCode', 'countryCode', 'catCode'].forEach(function (k) {
          var el = mask.querySelector('[data-cc-f="' + k + '"]');
          if (el) el.disabled = true;
        });
      }

      var scrollPane = mask.querySelector('[data-combo-scroll]');
      if (scrollPane) {
        if (prevScroll) scrollPane.scrollTop = prevScroll;
        scrollPane.addEventListener('scroll', function () {
          if (Date.now() < comboAnchorLockUntil) return;
          var secs = scrollPane.querySelectorAll('[data-combo-sec]');
          var currentKey = 'basic';
          var paneTop = scrollPane.getBoundingClientRect().top;
          secs.forEach(function (sec) {
            if (sec.getBoundingClientRect().top - paneTop <= 48) currentKey = sec.getAttribute('data-combo-sec');
          });
          if (currentKey !== activeAnchor) {
            activeAnchor = currentKey;
            mask.querySelectorAll('[data-combo-jump]').forEach(function (btn) {
              btn.classList.toggle('is-active', btn.getAttribute('data-combo-jump') === currentKey);
            });
          }
        });
      }
    }

    function close() { mask.remove(); }

    mask.addEventListener('change', function (e) {
      var crIdx = e.target.getAttribute('data-cc-cr-idx');
      if (crIdx !== null) { form.clearanceRows[Number(crIdx)][e.target.getAttribute('data-cc-cr-f')] = e.target.value; return; }
      var prIdx = e.target.getAttribute('data-cc-pr-idx');
      if (prIdx !== null) {
        var prRow = form.purchaseRows[Number(prIdx)];
        var pf = e.target.getAttribute('data-cc-pr-f');
        prRow[pf] = e.target.value;
        if (pf === 'name') {
          var sm = findSupplierMeta(e.target.value);
          prRow.code = sm ? sm.code : '';
          prRow.buyer = sm ? sm.buyer : '';
          renderComboModal(true);
        }
        return;
      }
      var mrIdx = e.target.getAttribute('data-cc-mr-idx');
      if (mrIdx !== null) {
        var mrRow = form.materialRows[Number(mrIdx)];
        var mf = e.target.getAttribute('data-cc-mr-f');
        mrRow[mf] = e.target.value;
        if (mf === 'sku') {
          var foundMat = comboMaterialCatalog.find(function (m) { return m.sku === e.target.value; });
          mrRow.name = foundMat ? foundMat.name : '';
          mrRow.cost = foundMat ? foundMat.cost : '';
          renderComboModal(true);
        }
        return;
      }
      if (e.target.matches('[data-cc-img-file]')) {
        var bucket = form.mediaTab === 'physical' ? form.realImages : form.mainImages;
        Array.prototype.forEach.call(e.target.files || [], function (file) {
          bucket.push({ name: file.name, src: URL.createObjectURL(file) });
        });
        renderComboModal(true);
        return;
      }
      var qtySku = e.target.getAttribute('data-cc-qty');
      if (qtySku) {
        selectedMap[qtySku] = Math.max(1, parseInt(e.target.value, 10) || 1);
        updateComboListsDom();
        return;
      }
      if (e.target.matches('[data-cc-plat-check]')) {
        var pv = e.target.value;
        var pidx = form.salesPlatforms.indexOf(pv);
        if (e.target.checked && pidx === -1) form.salesPlatforms.push(pv);
        if (!e.target.checked && pidx > -1) form.salesPlatforms.splice(pidx, 1);
        renderComboModal(true);
        return;
      }
      var fKey = e.target.getAttribute('data-cc-f');
      if (fKey) {
        form[fKey] = e.target.value;
        if (e.target.value) {
          delete fieldErrors[fKey];
          if (!Object.keys(fieldErrors).length) errorMsg = '';
        }
        if (fKey === 'brandCode' || fKey === 'countryCode' || fKey === 'catCode') {
          renderComboModal(true);
        }
      }
    });

    mask.addEventListener('input', function (e) {
      if (e.target.matches('[data-v2-multi-filter]')) {
        var panel = e.target.closest('.v2-var-panel');
        if (!panel) return;
        var q = String(e.target.value || '').trim().toLowerCase();
        var shown = 0;
        panel.querySelectorAll('[data-v2-multi-opt]').forEach(function (lbl) {
          var ok = !q || String(lbl.getAttribute('data-v2-multi-opt') || '').indexOf(q) > -1;
          lbl.hidden = !ok;
          if (ok) shown += 1;
        });
        var emp = panel.querySelector('[data-v2-multi-empty]');
        if (emp) emp.hidden = shown > 0;
        return;
      }
      if (e.target.matches('[data-cc-search]')) {
        form.searchKw = e.target.value;
        updateComboListsDom();
        return;
      }
      var crIdx = e.target.getAttribute('data-cc-cr-idx');
      if (crIdx !== null) { form.clearanceRows[Number(crIdx)][e.target.getAttribute('data-cc-cr-f')] = e.target.value; return; }
      var prIdx = e.target.getAttribute('data-cc-pr-idx');
      if (prIdx !== null) { form.purchaseRows[Number(prIdx)][e.target.getAttribute('data-cc-pr-f')] = e.target.value; return; }
      var mrIdx = e.target.getAttribute('data-cc-mr-idx');
      if (mrIdx !== null) {
        var mf = e.target.getAttribute('data-cc-mr-f');
        form.materialRows[Number(mrIdx)][mf] = e.target.value;
        if (mf === 'ratio') {
          var tEl = mask.querySelector('[data-combo-sec="materials"] tfoot b');
          if (tEl) tEl.textContent = form.materialRows.reduce(function (s, m) { return s + ((Number(m.cost) || 0) * (Number(m.ratio) || 0) / 100); }, 0).toFixed(4);
        }
        return;
      }
      if (e.target.matches('[data-cc-plat-check]')) {
        var pv = e.target.value;
        var pidx = form.salesPlatforms.indexOf(pv);
        if (e.target.checked && pidx === -1) form.salesPlatforms.push(pv);
        if (!e.target.checked && pidx > -1) form.salesPlatforms.splice(pidx, 1);
        renderComboModal(true);
        return;
      }
      var fKey = e.target.getAttribute('data-cc-f');
      if (fKey) {
        form[fKey] = e.target.value;
        if (String(e.target.value || '').trim() && fieldErrors[fKey]) {
          delete fieldErrors[fKey];
          e.target.classList.remove('is-error');
          if (!Object.keys(fieldErrors).length) {
            errorMsg = '';
            var errEl = mask.querySelector('[data-cc-error]');
            if (errEl) errEl.textContent = '';
          }
        }
      }
    });

    mask.addEventListener('dragover', function (e) {
      var dz = e.target.closest('[data-cc-img-drop]');
      if (!dz) return;
      e.preventDefault();
      dz.classList.add('is-dragover');
    });
    mask.addEventListener('dragleave', function (e) {
      var dz = e.target.closest('[data-cc-img-drop]');
      if (dz) dz.classList.remove('is-dragover');
    });
    mask.addEventListener('drop', function (e) {
      var dz = e.target.closest('[data-cc-img-drop]');
      if (!dz) return;
      e.preventDefault();
      dz.classList.remove('is-dragover');
      var bucket = form.mediaTab === 'physical' ? form.realImages : form.mainImages;
      Array.prototype.forEach.call((e.dataTransfer && e.dataTransfer.files) || [], function (file) {
        if (!/^image\//.test(file.type) || bucket.length >= 30) return;
        bucket.push({ name: file.name, src: URL.createObjectURL(file) });
      });
      renderComboModal(true);
    });
    mask.addEventListener('click', function (e) {
      if (e.target === mask) { if (isReadOnly) close(); return; }
      if (e.target.closest('[data-cc-close]')) { close(); return; }
      if (e.target.closest('[data-cc-detail-edit]')) {
        snapshotForm = JSON.parse(JSON.stringify(form));
        snapshotSelected = Object.assign({}, selectedMap);
        isReadOnly = false;
        errorMsg = '';
        renderComboModal(true);
        return;
      }
      if (e.target.closest('[data-cc-detail-cancel]')) {
        form = JSON.parse(JSON.stringify(snapshotForm));
        selectedMap = Object.assign({}, snapshotSelected);
        fieldErrors = {};
        errorMsg = '';
        isReadOnly = true;
        renderComboModal(true);
        return;
      }
      var ccPlatRm = e.target.closest('[data-cc-plat-rm]');
      if (ccPlatRm) {
        e.stopPropagation();
        if (isReadOnly) return;
        var rmVal = ccPlatRm.getAttribute('data-cc-plat-rm');
        form.salesPlatforms = form.salesPlatforms.filter(function (x) { return x !== rmVal; });
        renderComboModal(true);
        return;
      }
      if (e.target.closest('[data-cc-plat-trigger]')) {
        e.stopPropagation();
        if (isReadOnly) return;
        comboPlatformOpen = !comboPlatformOpen;
        renderComboModal(true);
        return;
      }
      if (comboPlatformOpen && !e.target.closest('.v2-plat-multi')) {
        comboPlatformOpen = false;
        renderComboModal(true);
      }
      var jumpBtn = e.target.closest('[data-combo-jump]');
      if (jumpBtn) {
        var targetKey = jumpBtn.getAttribute('data-combo-jump');
        activeAnchor = targetKey;
        comboAnchorLockUntil = Date.now() + 500;
        mask.querySelectorAll('[data-combo-jump]').forEach(function (btn) {
          btn.classList.toggle('is-active', btn.getAttribute('data-combo-jump') === targetKey);
        });
        var secEl = mask.querySelector('[data-combo-sec="' + targetKey + '"]');
        if (secEl) secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (e.target.closest('[data-cc-cr-add]')) { form.clearanceRows.push({ country: '', hsCode: '', unitPrice: '', currency: 'CNY', taxRate: '', remark: '' }); renderComboModal(true); return; }
      var crRem = e.target.closest('[data-cc-cr-remove]');
      if (crRem) { form.clearanceRows.splice(Number(crRem.getAttribute('data-cc-cr-remove')), 1); renderComboModal(true); return; }
      if (e.target.closest('[data-cc-pr-add]')) { form.purchaseRows.push({ code: '', name: '', proxySupplier: '', partNo: '', cycle: '', moq: '', buyer: '' }); renderComboModal(true); return; }
      var prDef = e.target.closest('[data-cc-pr-default]');
      if (prDef) { var idxP = Number(prDef.getAttribute('data-cc-pr-default')); if (idxP > 0) { var mv = form.purchaseRows.splice(idxP, 1)[0]; form.purchaseRows.unshift(mv); renderComboModal(true); } return; }
      var prRem = e.target.closest('[data-cc-pr-remove]');
      if (prRem) { if (form.purchaseRows.length > 1) { form.purchaseRows.splice(Number(prRem.getAttribute('data-cc-pr-remove')), 1); renderComboModal(true); } return; }
      if (e.target.closest('[data-cc-mr-add]')) { form.materialRows.push({ sku: '', name: '', cost: '', ratio: '100', remark: '' }); renderComboModal(true); return; }
      var mrRem = e.target.closest('[data-cc-mr-remove]');
      if (mrRem) { form.materialRows.splice(Number(mrRem.getAttribute('data-cc-mr-remove')), 1); renderComboModal(true); return; }
      var mTab = e.target.closest('[data-cc-media-tab]');
      if (mTab) { form.mediaTab = mTab.getAttribute('data-cc-media-tab'); renderComboModal(true); return; }
      var ccPrev = e.target.closest('[data-cc-img-preview]');
      if (ccPrev) {
        var bPrev = form.mediaTab === 'physical' ? form.realImages : form.mainImages;
        var imgP = bPrev[Number(ccPrev.getAttribute('data-cc-img-preview'))];
        if (imgP) openImageLightbox(imgP.src, imgP.name);
        return;
      }
      var ccCov = e.target.closest('[data-cc-img-cover]');
      if (ccCov) {
        var idxC = Number(ccCov.getAttribute('data-cc-img-cover'));
        if (idxC > 0 && idxC < form.mainImages.length) {
          var mvImg = form.mainImages.splice(idxC, 1)[0];
          form.mainImages.unshift(mvImg);
          renderComboModal(true);
        }
        return;
      }
      var ccDel = e.target.closest('[data-cc-img-del]');
      if (ccDel) {
        var bDel = form.mediaTab === 'physical' ? form.realImages : form.mainImages;
        bDel.splice(Number(ccDel.getAttribute('data-cc-img-del')), 1);
        renderComboModal(true);
        return;
      }
      if (e.target.closest('[data-cc-img-local]')) { var fi = mask.querySelector('[data-cc-img-file]'); if (fi) fi.click(); return; }
      var stepBtn = e.target.closest('[data-cc-step]');
      if (stepBtn) {
        var sSku = stepBtn.getAttribute('data-cc-step-sku');
        var delta = parseInt(stepBtn.getAttribute('data-cc-step'), 10) || 0;
        if (selectedMap[sSku]) {
          selectedMap[sSku] = Math.max(1, selectedMap[sSku] + delta);
          updateComboListsDom();
        }
        return;
      }
      var rm = e.target.closest('[data-cc-remove]');
      if (rm) {
        delete selectedMap[rm.getAttribute('data-cc-remove')];
        updateComboListsDom();
        return;
      }
      var rowTr = e.target.closest('[data-cc-toggle-sku]');
      if (rowTr) {
        var sku = rowTr.getAttribute('data-cc-toggle-sku');
        if (selectedMap[sku]) delete selectedMap[sku];
        else selectedMap[sku] = 1;
        updateComboListsDom();
        return;
      }
      var comboSubmitBtn = e.target.closest('[data-cc-submit]');
      if (comboSubmitBtn) {
        var comboTargetStatus = comboSubmitBtn.getAttribute('data-cc-submit') || '待审核';
        fieldErrors = {};
        errorMsg = '';
        if (!form.brandCode) fieldErrors.brandCode = true;
        if (!form.countryCode) fieldErrors.countryCode = true;
        if (!form.catCode) fieldErrors.catCode = true;
        if (!String(form.name || '').trim()) fieldErrors.name = true;
        if (!form.owner) fieldErrors.owner = true;
        if (Object.keys(fieldErrors).length) {
          errorMsg = '请先完善标红的必填项';
          activeAnchor = 'basic';
          renderComboModal(false);
          return;
        }
        var skus = Object.keys(selectedMap);
        if (!skus.length) {
          errorMsg = '请在组合明细中至少勾选 1 个单品 SKU';
          activeAnchor = 'combo';
          renderComboModal(true);
          var cSec = mask.querySelector('[data-combo-sec="combo"]');
          if (cSec) cSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (skus.length === 1 && selectedMap[skus[0]] < 2) {
          errorMsg = '仅选 1 个单品时数量须 ≥ 2（同品多件装），或再选其他单品';
          activeAnchor = 'combo';
          renderComboModal(true);
          return;
        }
        var brandObj = COMBO_BRAND_CODES.find(function (b) { return b.code === form.brandCode; }) || COMBO_BRAND_CODES[0];
        var catObj = CATEGORY_TREE.find(function (c) { return c.code === form.catCode; }) || CATEGORY_TREE[0];
        var nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
        if (isDetail && detailProduct) {
          Object.assign(detailProduct, {
            lingxingSku: form.lingxingSku.trim() || '—',
            barcode: form.identificationCode.trim() || '—',
            identificationCode: form.identificationCode.trim(),
            name: form.name.trim(),
            englishName: form.englishName.trim(),
            newness: form.newness,
            fitType: form.fitType || '普货',
            comboItems: skus.map(function (s) { return { sku: s, quantity: selectedMap[s] }; }),
            salesStatus: form.salesStatus || '新品',
            salesPlatforms: form.salesPlatforms.slice(),
            firstProjectDate: form.firstProjectDate || '',
            launchDate: form.launchDate || '',
            unit: form.unit || '套',
            owner: form.owner || 'Admin',
            logistics: form.logistics || '普货',
            hsCode: form.hsCode.trim(),
            declarationValue: form.declarationValue,
            declareNameCn: form.declareCn.trim(),
            declareNameEn: form.declareEn.trim(),
            singleLength: form.singleL, singleWidth: form.singleW, singleHeight: form.singleH, singleWeight: form.singleWeight,
            packageLength: form.pkgL, packageWidth: form.pkgW, packageHeight: form.pkgH, packageWeight: form.pkgWeight,
            cartonLength: form.cartonL, cartonWidth: form.cartonW, cartonHeight: form.cartonH, cartonQuantity: form.cartonQty,
            clearanceFees: form.clearanceRows.slice(),
            purchaseSuppliers: form.purchaseRows.slice(),
            materials: form.materialRows.slice(),
            mainImages: form.mainImages.slice(),
            realImages: form.realImages.slice(),
            supplier: (form.purchaseRows[0] && form.purchaseRows[0].name) || '—',
            proxySupplier: (form.purchaseRows[0] && form.purchaseRows[0].proxySupplier) || '',
            remark: form.remark.trim(),
            updater: 'Admin',
            updatedAt: nowStr
          });
          if (comboTargetStatus === '待审核' && (detailProduct.auditStatus === '草稿' || detailProduct.auditStatus === '已驳回')) {
            detailProduct.auditStatus = '待审核';
            detailProduct.auditRejectReason = '';
            addOperationLog(detailProduct, '编辑', '修改组合 SKU 资料并提交审核', 'Admin', nowStr);
          } else {
            addOperationLog(detailProduct, '编辑', '保存组合 SKU 修改', 'Admin', nowStr);
          }
          snapshotForm = JSON.parse(JSON.stringify(form));
          snapshotSelected = Object.assign({}, selectedMap);
          isReadOnly = true;
          search();
          renderComboModal(true);
          toast('已保存组合 SKU 修改');
          return;
        }
        var newSku = buildComboCode();
        comboSeqCounter += 1;
        var newRow = {
          id: Date.now(),
          sku: newSku,
          lingxingSku: form.lingxingSku.trim() || '—',
          relatedSpu: '—',
          barcode: form.identificationCode.trim() || '—',
          identificationCode: form.identificationCode.trim(),
          name: form.name.trim(),
          englishName: form.englishName.trim(),
          newness: form.newness,
          model: newSku,
          brand: brandObj.name,
          country: form.countryCode,
          color: '',
          size: '',
          specialTag: '',
          fitType: form.fitType || '普货',
          category1: catObj.name,
          category2: '组合套装',
          category3: '',
          productType: '组合品',
          comboItems: skus.map(function (s) { return { sku: s, quantity: selectedMap[s] }; }),
          salesStatus: form.salesStatus || '新品',
          salesPlatforms: form.salesPlatforms.slice(),
          firstProjectDate: form.firstProjectDate || '',
          launchDate: form.launchDate || '',
          unit: form.unit || '套',
          owner: form.owner || 'Admin',
          creator: 'Admin',
          updater: 'Admin',
          logistics: form.logistics || '普货',
          hsCode: form.hsCode.trim(),
          declarationValue: form.declarationValue,
          declareNameCn: form.declareCn.trim(),
          declareNameEn: form.declareEn.trim(),
          singleLength: form.singleL, singleWidth: form.singleW, singleHeight: form.singleH, singleWeight: form.singleWeight,
          packageLength: form.pkgL, packageWidth: form.pkgW, packageHeight: form.pkgH, packageWeight: form.pkgWeight,
          cartonLength: form.cartonL, cartonWidth: form.cartonW, cartonHeight: form.cartonH, cartonQuantity: form.cartonQty,
          clearanceFees: form.clearanceRows.slice(),
          purchaseSuppliers: form.purchaseRows.slice(),
          materials: form.materialRows.slice(),
          mainImages: form.mainImages.slice(),
          realImages: form.realImages.slice(),
          supplier: (form.purchaseRows[0] && form.purchaseRows[0].name) || '—',
          proxySupplier: (form.purchaseRows[0] && form.purchaseRows[0].proxySupplier) || '',
          remark: form.remark.trim(),
          pushedEchang: false,
          pushedLingxing: false,
          enabled: true,
          auditStatus: comboTargetStatus,
          auditRejectReason: '',
          createdAt: nowStr,
          updatedAt: nowStr,
          icon: '◈',
          operationLogs: [{ type: '新增', content: (comboTargetStatus === '草稿' ? '保存组合 SKU 草稿：' : '新建组合 SKU 并提交审核：') + newSku + '（含 ' + skus.length + ' 种单品）', operator: 'Admin', time: nowStr }]
        };
        products.unshift(newRow);
        close();
        search();
        toast(comboTargetStatus === '草稿' ? ('已保存组合 SKU 草稿：' + newSku) : ('已创建组合 SKU 并提交审核：' + newSku));
      }
    });

    mask.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(mask);
    renderComboModal(false);
  }

  /* ===== V2 建品：SPU 新建 / 选择 / 详情 ===== */
  function spuNodeChildren(name) {
    var node = CATEGORY_TREE.find(function (n) { return n.name === name; });
    return node && node.children ? node.children : [];
  }
  function spuChildName(child) { return typeof child === 'string' ? child : child.name; }
  function spuOptionsMarkup(list, current) {
    return '<option value="">请选择</option>' + list.map(function (name) { return '<option value="' + escapeHtml(name) + '"' + (name === current ? ' selected' : '') + '>' + escapeHtml(name) + '</option>'; }).join('');
  }
  function spuModelConflict(model, spuCode) {
    var target = String(model || '').trim().toLowerCase();
    if (!target) return null;
    var productHit = products.find(function (item) { return item.relatedSpu !== spuCode && item.model && String(item.model).trim().toLowerCase() === target; });
    if (productHit) return 'SKU ' + productHit.sku;
    var spuHit = spuRegistry.find(function (spu) { return spu.code !== spuCode && spu.model && String(spu.model).trim().toLowerCase() === target; });
    return spuHit ? 'SPU ' + spuHit.code : null;
  }
  function openSpuCreateModal() {
    var mask = document.createElement('div');
    mask.className = 'ui-dialog-mask spu-dialog-mask';
    mask.innerHTML = '<section class="ui-dialog ui-dialog--form spu-dialog" role="dialog" aria-modal="true" aria-label="新建 SPU">'
      + '<header class="ui-dialog__header"><div><h2>新建 SPU</h2><p class="spu-dialog-sub">SPU = 品牌 + 类目缩写 + 流水码，保存后在其下挂载 SKU（可选国家 + 独立属性自动生成 10 位 SKU 码）</p></div><button class="ui-dialog__close" type="button" data-spu-close aria-label="关闭">×</button></header>'
      + '<div class="ui-dialog__body"><div class="ui-form-grid spu-form-grid">'
      + '<label class="ui-field"><span class="ui-field__label"><i class="ui-field__required">*</i>品牌</span><select data-spu-field="brand">' + brandOptionsMarkup('') + '</select></label>'
      + '<label class="ui-field"><span class="ui-field__label"><i class="ui-field__required">*</i>一级类目</span><select data-spu-field="category1">' + spuOptionsMarkup(CATEGORY_TREE.map(function (n) { return n.name; }), '') + '</select></label>'
      + '<label class="ui-field"><span class="ui-field__label"><i class="ui-field__required">*</i>二级类目</span><select data-spu-field="category2"></select></label>'
      + '<label class="ui-field"><span class="ui-field__label">三级类目</span><select data-spu-field="category3"></select></label>'
      + '<label class="ui-field"><span class="ui-field__label">类目缩写</span><input data-spu-field="abbr" maxlength="6" placeholder="自动带出，可调整"></label>'
      + '<label class="ui-field"><span class="ui-field__label">型号</span><input data-spu-field="model" placeholder="沿用供应商型号，可留空后补"></label>'
      + '<label class="ui-field ui-field--wide"><span class="ui-field__label">SPU 编码</span><input data-spu-field="code" readonly class="editor-readonly-input" placeholder="选择品牌与类目后自动生成"></label>'
      + '<div class="spu-rule-hint" data-spu-rule>品牌码 - 类目缩写 - 3 位流水，如 ARDH001</div>'
      + '</div></div>'
      + '<footer class="ui-dialog__footer"><button class="ui-button" type="button" data-spu-close>取消</button><button class="ui-button ui-button--primary" type="button" data-spu-submit>创建并挂 SKU</button></footer></section>';
    document.body.appendChild(mask);
    var fields = {
      brand: mask.querySelector('[data-spu-field="brand"]'),
      category1: mask.querySelector('[data-spu-field="category1"]'),
      category2: mask.querySelector('[data-spu-field="category2"]'),
      category3: mask.querySelector('[data-spu-field="category3"]'),
      abbr: mask.querySelector('[data-spu-field="abbr"]'),
      model: mask.querySelector('[data-spu-field="model"]'),
      code: mask.querySelector('[data-spu-field="code"]')
    };
    var abbrTouched = false;
    function fillCategory2(current) { fields.category2.innerHTML = spuOptionsMarkup(spuNodeChildren(fields.category1.value).map(spuChildName), current || ''); fillCategory3(''); }
    function fillCategory3(current) { fields.category3.innerHTML = spuOptionsMarkup(spuNodeChildren(fields.category2.value).map(spuChildName), current || ''); }
    function refreshCode() {
      var brand = fields.brand.value, c1 = fields.category1.value, c2 = fields.category2.value;
      var abbr = (fields.abbr.value || '').trim() || spuCategoryCode(c1, c2);
      if (!brand || !c1) { fields.code.value = ''; return; }
      fields.code.value = buildSpuCode(brand, c1, c2, abbr);
    }
    fillCategory2(''); fillCategory3('');
    if (window.enhanceCustomSelects) window.enhanceCustomSelects(mask);
    mask.addEventListener('change', function (event) {
      var field = event.target.getAttribute('data-spu-field');
      if (field === 'category1') { fillCategory2(''); if (!abbrTouched) { fields.abbr.value = ''; } refreshCode(); return; }
      if (field === 'category2') { fillCategory3(''); if (!abbrTouched) { fields.abbr.value = ''; } refreshCode(); return; }
      if (field === 'category3') { refreshCode(); return; }
      if (field === 'brand') { refreshCode(); }
    });
    fields.abbr.addEventListener('input', function () { abbrTouched = true; refreshCode(); });
    mask.addEventListener('click', function (event) {
      if (event.target === mask || event.target.closest('[data-spu-close]')) { mask.remove(); return; }
      if (!event.target.closest('[data-spu-submit]')) return;
      var brand = fields.brand.value, c1 = fields.category1.value, c2 = fields.category2.value;
      if (!brand) { toast('请选择品牌'); return; }
      if (!c1 || !c2) { toast('请选择一级和二级类目'); return; }
      var model = fields.model.value.trim(), conflict = spuModelConflict(model, fields.code.value);
      if (conflict) { toast('型号「' + model + '」已被 ' + conflict + ' 使用（型号在 SPU 内唯一），请修改或留空'); return; }
      var code = fields.code.value.trim();
      if (!code) { refreshCode(); code = fields.code.value.trim(); }
      if (spuRegistry.some(function (spu) { return spu.code === code; })) { toast('SPU 编码「' + code + '」已存在，请调整类目缩写或稍后重试'); return; }
      var spu = { code: code, brand: brand, category1: c1, category2: c2, category3: fields.category3.value || '', model: model, source: '新规则', createdAt: new Date().toISOString().slice(0, 16).replace('T', ' ') };
      spuRegistry.push(spu);
      mask.remove();
      toast('已创建 SPU ' + code + '，请挂载第一个 SKU');
      openModal(null, { spu: spu });
    });
    refreshCode();
  }
  function openSpuPicker() {
    var mask = document.createElement('div');
    mask.className = 'ui-dialog-mask spu-dialog-mask';
    var rows = spuRegistry.slice().sort(function (a, b) { return a.source === b.source ? String(b.createdAt).localeCompare(String(a.createdAt)) : (a.source === '新规则' ? -1 : 1); });
    function rowMarkup(spu) {
      var count = spuVariants(spu.code).length, legacy = spu.source === '存量';
      return '<button type="button" class="spu-picker-row' + (legacy ? ' is-legacy' : '') + '" data-spu-pick="' + escapeHtml(spu.code) + '"' + (legacy ? ' disabled title="存量 SPU 编码冻结，仅可查看"' : '') + '>'
        + '<span class="spu-picker-code">' + escapeHtml(spu.code) + '</span>'
        + '<span>' + escapeHtml(spu.brand || '—') + '</span>'
        + '<span title="' + escapeHtml([spu.category1, spu.category2, spu.category3].filter(Boolean).join(' / ')) + '">' + escapeHtml([spu.category1, spu.category2].filter(Boolean).join(' / ') || '—') + '</span>'
        + '<span>' + escapeHtml(spu.model || '—') + '</span>'
        + '<span>' + count + ' 个 SKU</span>'
        + '<span class="spu-source-tag ' + (legacy ? 'legacy' : '') + '">' + (legacy ? '存量·冻结' : '新规则') + '</span>'
        + '</button>';
    }
    mask.innerHTML = '<section class="ui-dialog ui-dialog--form spu-dialog spu-picker-dialog" role="dialog" aria-modal="true" aria-label="选择 SPU">'
      + '<header class="ui-dialog__header"><div><h2>新增 SKU · 选择 SPU</h2><p class="spu-dialog-sub">先在已建 SPU 下新增变体，或新建一个 SPU</p></div><button class="ui-dialog__close" type="button" data-spu-close aria-label="关闭">×</button></header>'
      + '<div class="ui-dialog__body"><div class="spu-picker-search"><input data-spu-search placeholder="搜索 SPU / 品牌 / 型号"><button type="button" class="ui-button" data-spu-new>＋ 新建 SPU</button></div><div class="spu-picker-head"><span>SPU</span><span>品牌</span><span>类目</span><span>型号</span><span>变体</span><span>来源</span></div><div class="spu-picker-body" data-spu-rows></div><div class="spu-picker-empty" data-spu-empty hidden>暂无匹配的 SPU</div></div>'
      + '<footer class="ui-dialog__footer"><button class="ui-button" type="button" data-spu-close>取消</button></footer></section>';
    document.body.appendChild(mask);
    var listEl = mask.querySelector('[data-spu-rows]'), emptyEl = mask.querySelector('[data-spu-empty]'), keyword = '';
    function renderRows() {
      var kw = keyword.trim().toLowerCase();
      var list = rows.filter(function (spu) { return !kw || [spu.code, spu.brand, spu.model, spu.category1, spu.category2].join(' ').toLowerCase().indexOf(kw) > -1; });
      listEl.innerHTML = list.map(rowMarkup).join('');
      emptyEl.hidden = list.length > 0;
    }
    mask.addEventListener('input', function (event) { if (event.target.matches('[data-spu-search]')) { keyword = event.target.value; renderRows(); } });
    mask.addEventListener('click', function (event) {
      if (event.target === mask || event.target.closest('[data-spu-close]')) { mask.remove(); return; }
      if (event.target.closest('[data-spu-new]')) { mask.remove(); openSpuCreateModal(); return; }
      var pick = event.target.closest('[data-spu-pick]');
      if (!pick || pick.disabled) return;
      var spu = spuRegistry.find(function (item) { return item.code === pick.getAttribute('data-spu-pick'); });
      if (!spu) return;
      mask.remove();
      openModal(null, { spu: spu });
    });
    renderRows();
  }
  function openSpuDetail(code, opts) {
    opts = opts || {};
    var spu = spuRegistry.find(function (item) { return item.code === code; });
    if (!spu) { toast('未找到 SPU：' + code); return; }
    openUnifiedCreateModal({
      mode: 'detail',
      spuCode: spu.code,
      readOnly: opts.readOnly !== false,
      focusSkuId: opts.focusSkuId || null
    });
  }

  /* ===== V2 统一「+ 新增产品」弹窗（全新款式建 SPU+SKU / 已有款式选 SPU 加 SKU） ===== */
  var VARIANT_ATTR_CATALOG = [
    { key: 'color', label: '颜色', options: ['黑色', '白色', '黑红色', '灰黑色', '红黑涂鸦', '铜色', '银色', '灰色', '红色', '蓝色', '碳纤黑', '迷彩'] },
    { key: 'size', label: '尺码', options: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '均码'] },
    { key: 'unitAttr', label: '单位', options: ['台', '件', '套', '盒', '卷', '双', '米', '千克'] },
    { key: 'style', label: '款式', options: ['便携款', '工业款', '数显款', '脉冲款', '标准款'] },
    { key: 'helmetStyle', label: '焊帽款式', options: ['自动变光', '大视窗真彩', '棉质阻燃', '翻盖款'] },
    { key: 'series', label: '系列', options: ['AC系列', 'PRO系列', '工业系列', '全渠道定制'] },
    { key: 'cut', label: 'CUT', options: ['CUT-40', 'CUT-45', 'CUT-50', 'CUT-60'] },
    { key: 'arc', label: 'ARC', options: ['ARC-160', 'ARC-200', 'ARC-250'] },
    { key: 'tig', label: 'TIG', options: ['TIG-200', 'TIG-200P ACDC', 'TIG-250'] },
    { key: 'thickness', label: '厚度', options: ['0.8mm', '1.0mm', '1.2mm', '1.6mm', '2.0mm'] },
    { key: 'accessory', label: '配件', options: ['标准套装', '含导电嘴', '含气管', '含焊枪', '裸件'] },
    { key: 'shoeSize', label: '码数', options: ['39', '40', '41', '42', '43', '44', '45'] },
    { key: 'design', label: '设计', options: ['头戴式', '安全帽卡扣式', '折叠式'] },
    { key: 'hatSize', label: '帽子尺码', options: ['7 1/4', '7 1/2', '均码可调'] },
    { key: 'mig', label: 'MIG', options: ['MIG-130', 'MIG-200', 'MIG-205MP', 'MIG-250P'] },
    { key: 'helmetLook', label: '焊帽外观', options: ['磨砂黑', '火焰纹', '碳纤维纹', '纯棉素色'] },
    { key: 'region', label: '区域', options: ['北美', '欧洲', '亚太', '全球通用'] },
    { key: 'dimension', label: '尺寸', options: ['3m', '4m', '5m', '150mm', '300mm', '标准', '加长', '迷你'] },
    { key: 'plugSpec', label: '插头规（数量）', options: ['美标 110V/220V', '欧标 230V', '英标 230V', '澳标 240V', '双插头'] },
    { key: 'pattern', label: '样式', options: ['直柄样式', '弯柄样式', '加长款样式', '标准款', '加强款'] }
  ];
  function findVariantAttrDef(key) {
    return VARIANT_ATTR_CATALOG.find(function (a) { return a.key === key; }) || null;
  }
  function sortedVariantAttrs(cat1, cat2) {
    var priority = [];
    if (cat2 === '焊帽') priority = ['color', 'helmetStyle', 'hatSize', 'helmetLook', 'design'];
    else if (cat1 === '电弧焊' && ['MIG', 'TIG', 'MMA', 'CUT'].indexOf(cat2) > -1) priority = ['color', 'style', 'plugSpec', 'series', 'region', cat2.toLowerCase()];
    else if (cat1 === '电弧焊') priority = ['color', 'size', 'thickness', 'dimension', 'accessory', 'pattern'];
    else priority = ['color', 'dimension', 'pattern', 'accessory', 'style'];
    return VARIANT_ATTR_CATALOG.slice().sort(function (a, b) {
      var ia = priority.indexOf(a.key), ib = priority.indexOf(b.key);
      if (ia > -1 && ib > -1) return ia - ib;
      if (ia > -1) return -1;
      if (ib > -1) return 1;
      return 0;
    });
  }
  function openUnifiedCreateModal(options) {
    options = options || {};
    var isDetail = options.mode === 'detail';
    var isReadOnly = isDetail && options.readOnly !== false;
    var lockSpu = Boolean(options.lockSpu);
    var mode = isDetail ? 'detail' : (lockSpu ? 'existing' : 'new');
    var step = (lockSpu || isDetail) ? 2 : 1;
    var selectedSpuCode = options.spuCode || '';
    var draftSeq = 1;
    var createMaterialCatalog = [
      { sku: '80001000034', name: 'MIG焊丝中性外包装袋', cost: '1.3700' },
      { sku: '80001000032', name: '焊接贴纸标签', cost: '0.3600' },
      { sku: '80001000031', name: '镭射封口袋', cost: '0.1720' },
      { sku: 'HC-BZ-001', name: '碳钢焊条塑胶盒', cost: '2.8000' },
      { sku: 'AR-YLK001', name: '引流卡', cost: '0.0900' }
    ];
    function createEmptyDraft(owner) {
      return {
        uid: 'd' + (draftSeq++),
        isExisting: false,
        existingId: null,
        existingSku: '',
        country: '',
        name: '',
        englishName: '',
        unit: '台',
        owner: owner || 'Admin',
        newness: '新品',
        salesStatus: '新品',
        fitType: '普货',
        specialTag: '',
        identificationCode: '',
        productSeries: '',
        lingxingSku: '',
        salesPlatforms: [],
        firstProjectDate: '',
        launchDate: '',
        remark: '',
        attrs: {},
        variantRows: [{ attrKey: '', values: [] }],
        ratedPower: '', voltage: '', current: '', frequency: '',
        usageEnv: '', tempRange: '', ipRating: '', firmwareVersion: '',
        corePerfParams: '', featureConfig: '',
        manualFiles: [], activeSpecFile: null,
        techChangeRows: [],
        certRows: [],
        singleL: '', singleW: '', singleH: '', singleWeight: '',
        pkgL: '', pkgW: '', pkgH: '', pkgWeight: '',
        cartonL: '', cartonW: '', cartonH: '', cartonQty: '',
        hsCode: '', declarationValue: '', declareCn: '', declareEn: '', logistics: '普货',
        clearanceRows: [],
        purchaseRows: [{ code: 'SUP-001', name: '深圳焊虎机电有限公司', proxySupplier: '', partNo: '', cycle: '', moq: '', buyer: 'Admin' }],
        materialRows: [],
        mediaTab: 'main',
        mainImages: [],
        realImages: []
      };
    }
    function draftFromProduct(p) {
      return {
        uid: 'd' + (draftSeq++),
        isExisting: true,
        existingId: p.id,
        existingSku: p.sku,
        country: p.country || '',
        name: p.name || '',
        englishName: p.englishName || '',
        unit: p.unit || '台',
        owner: p.owner || 'Admin',
        newness: p.newness || '新品',
        salesStatus: p.salesStatus || '新品',
        fitType: p.fitType || '普货',
        specialTag: p.specialTag || '',
        identificationCode: p.identificationCode || (p.barcode && p.barcode !== '—' ? p.barcode : ''),
        productSeries: p.productSeries || '',
        lingxingSku: p.lingxingSku && p.lingxingSku !== '—' ? p.lingxingSku : '',
        salesPlatforms: Array.isArray(p.salesPlatforms) ? p.salesPlatforms.slice() : [],
        firstProjectDate: p.firstProjectDate || '',
        launchDate: p.launchDate || '',
        remark: p.remark || '',
        attrs: { color: p.color || '', size: p.size || '' },
        variantRows: Array.isArray(p.variantRows) && p.variantRows.length
          ? p.variantRows.map(function (vr) { return { attrKey: vr.attrKey || '', values: Array.isArray(vr.values) ? vr.values.slice() : [] }; })
          : (function () {
              var rows = [];
              if (p.color) rows.push({ attrKey: 'color', values: String(p.color).split(/[,，、/]+/).map(function (x) { return x.trim(); }).filter(Boolean) });
              if (p.size) rows.push({ attrKey: 'size', values: String(p.size).split(/[,，、/]+/).map(function (x) { return x.trim(); }).filter(Boolean) });
              return rows.length ? rows : [{ attrKey: '', values: [] }];
            }()),
        ratedPower: p.ratedPower || '', voltage: p.voltage || '', current: p.current || '', frequency: p.frequency || '',
        usageEnv: p.usageEnv || '', tempRange: p.tempRange || '', ipRating: p.ipRating || '', firmwareVersion: p.firmwareVersion || '',
        corePerfParams: p.corePerfParams || '', featureConfig: p.featureConfig || '',
        manualFiles: Array.isArray(p.manualFiles) ? p.manualFiles.map(function (f) { return Object.assign({}, f); }) : [],
        activeSpecFile: p.activeSpecFile ? Object.assign({}, p.activeSpecFile) : null,
        techChangeRows: Array.isArray(p.techChanges) ? p.techChanges.map(function (r) { return Object.assign({}, r); }) : [],
        certRows: Array.isArray(p.certifications) ? p.certifications.map(function (r) { return Object.assign({}, r); }) : [],
        singleL: p.singleLength || '', singleW: p.singleWidth || '', singleH: p.singleHeight || '', singleWeight: p.singleWeight || '',
        pkgL: p.packageLength || '', pkgW: p.packageWidth || '', pkgH: p.packageHeight || '', pkgWeight: p.packageWeight || '',
        cartonL: p.cartonLength || '', cartonW: p.cartonWidth || '', cartonH: p.cartonHeight || '', cartonQty: p.cartonQuantity || '',
        hsCode: p.hsCode || '', declarationValue: p.declarationValue || '', declareCn: p.declareNameCn || '', declareEn: p.declareNameEn || '', logistics: p.logistics || '普货',
        clearanceRows: Array.isArray(p.clearanceFees) ? p.clearanceFees.map(function (r) { return Object.assign({}, r); }) : [],
        purchaseRows: Array.isArray(p.purchaseSuppliers) && p.purchaseSuppliers.length
          ? p.purchaseSuppliers.map(function (r) { return Object.assign({}, r); })
          : [{ code: (findSupplierMeta(p.supplier) && findSupplierMeta(p.supplier).code) || 'SUP-001', name: p.supplier && p.supplier !== '—' ? p.supplier : '深圳焊虎机电有限公司', proxySupplier: p.proxySupplier && p.proxySupplier !== '—' ? p.proxySupplier : '', partNo: '', cycle: '', moq: '', buyer: 'Admin' }],
        materialRows: Array.isArray(p.materials) ? p.materials.map(function (r) { return Object.assign({}, r); }) : [],
        mediaTab: 'main',
        mainImages: Array.isArray(p.mainImages) ? p.mainImages.slice() : [],
        realImages: Array.isArray(p.realImages) ? p.realImages.slice() : []
      };
    }
    function cloneDraftList(list) {
      return list.map(function (d) {
        return Object.assign({}, d, {
          salesPlatforms: (d.salesPlatforms || []).slice(),
          attrs: Object.assign({}, d.attrs),
          variantRows: (d.variantRows || []).map(function (vr) { return { attrKey: vr.attrKey || '', values: (vr.values || []).slice() }; }),
          manualFiles: (d.manualFiles || []).map(function (f) { return Object.assign({}, f); }),
          activeSpecFile: d.activeSpecFile ? Object.assign({}, d.activeSpecFile) : null,
          techChangeRows: (d.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
          certRows: (d.certRows || []).map(function (r) { return Object.assign({}, r); }),
          clearanceRows: d.clearanceRows.map(function (r) { return Object.assign({}, r); }),
          purchaseRows: d.purchaseRows.map(function (r) { return Object.assign({}, r); }),
          materialRows: d.materialRows.map(function (r) { return Object.assign({}, r); }),
          mainImages: d.mainImages.slice(),
          realImages: d.realImages.slice()
        });
      });
    }
    var detailSpuObj = (isDetail || lockSpu) ? spuRegistry.find(function (s) { return s.code === selectedSpuCode; }) : null;
    var spuForm = isDetail && detailSpuObj ? {
      brand: detailSpuObj.brand || '',
      category1: detailSpuObj.category1 || '',
      category2: detailSpuObj.category2 || '',
      category3: detailSpuObj.category3 || '',
      model: detailSpuObj.model || '',
      name: detailSpuObj.name || '',
      owner: detailSpuObj.owner || 'Admin',
      coverImage: detailSpuObj.coverImage || '',
      remark: detailSpuObj.remark || ''
    } : {
      brand: '',
      category1: '',
      category2: '',
      category3: '',
      model: '',
      name: '',
      owner: 'Admin',
      coverImage: '',
      remark: ''
    };
    var drafts = isDetail && detailSpuObj
      ? (spuVariants(detailSpuObj.code).length ? spuVariants(detailSpuObj.code).map(draftFromProduct) : [createEmptyDraft(detailSpuObj.owner || 'Admin')])
      : [createEmptyDraft(detailSpuObj ? detailSpuObj.owner : 'Admin')];
    var snapshotSpu = Object.assign({}, spuForm);
    var snapshotDrafts = cloneDraftList(drafts);
    var focusedDraft = options.focusSkuId ? drafts.find(function (d) { return d.existingId === options.focusSkuId; }) : null;
    var activeDraftUid = (focusedDraft || drafts[0]).uid;
    var activeSkuTab = 'basic';
    var skuAnchorLockUntil = 0;
    var errorMsg = '';
    var step1Errors = {};
    var step2Errors = {};
    var modalCasOpen = false;
    var modalCasDraft = { l1: '', l2: '', l3: '' };
    var openVariantIdx = -1;
    var skuPlatformOpen = false;

    var mask = document.createElement('div');
    mask.className = 'v2-create-mask';
    document.body.appendChild(mask);

    function currentSpuMeta() {
      if (isDetail && detailSpuObj) {
        return {
          code: detailSpuObj.code,
          brand: spuForm.brand,
          category1: spuForm.category1,
          category2: spuForm.category2,
          category3: spuForm.category3,
          model: spuForm.model,
          name: spuForm.name,
          owner: spuForm.owner,
          source: detailSpuObj.source,
          creator: detailSpuObj.creator,
          createdAt: detailSpuObj.createdAt,
          updater: detailSpuObj.updater,
          updatedAt: detailSpuObj.updatedAt
        };
      }
      if (mode === 'existing') {
        var found = spuRegistry.find(function (s) { return s.code === selectedSpuCode; });
        return found || { code: '', brand: '', category1: '', category2: '', category3: '', model: '', name: '', owner: 'Admin' };
      }
      var previewCode = (spuForm.brand && spuForm.category1 && spuForm.category2)
        ? buildSpuCode(spuForm.brand, spuForm.category1, spuForm.category2)
        : '待选品牌与类目';
      return {
        code: previewCode,
        brand: spuForm.brand,
        category1: spuForm.category1,
        category2: spuForm.category2,
        category3: spuForm.category3,
        model: spuForm.model,
        name: spuForm.name,
        owner: spuForm.owner
      };
    }
    function computeDraftSkuCode(draftIndex, fixedSpuCode) {
      var target = drafts[draftIndex];
      if (target && target.isExisting && target.existingSku) return target.existingSku;
      var spuCode = fixedSpuCode || currentSpuMeta().code;
      if (!spuCode || spuCode.indexOf('待') === 0) return '';
      var country = target && target.country;
      if (!country) return '';
      var baseSeq = nextSkuSeq(spuCode, country);
      var offset = 0;
      for (var i = 0; i < draftIndex; i++) {
        if (!drafts[i].isExisting && drafts[i].country === country) offset++;
      }
      return spuCode + '-' + country + String(baseSeq + offset).padStart(3, '0');
    }
    function activeDraft() {
      return drafts.find(function (d) { return d.uid === activeDraftUid; }) || drafts[0];
    }
    function syncCategoryChildren(changedField) {
      if (changedField === 'category1') {
        spuForm.category2 = '';
        spuForm.category3 = '';
      } else if (changedField === 'category2') {
        spuForm.category3 = '';
      }
    }
    function findSimilarSpus() {
      var kwModel = String(spuForm.model || '').trim().toLowerCase();
      var kwName = String(spuForm.name || '').trim().toLowerCase();
      var hasFilter = Boolean(spuForm.brand || spuForm.category1 || kwModel || kwName);
      if (!hasFilter) return spuRegistry.slice(0, 4);
      return spuRegistry.filter(function (s) {
        var matchBrand = !spuForm.brand || s.brand === spuForm.brand;
        var matchCat1 = !spuForm.category1 || s.category1 === spuForm.category1;
        var matchCat2 = !spuForm.category2 || s.category2 === spuForm.category2;
        var matchModel = !kwModel || String(s.model || '').toLowerCase().indexOf(kwModel) > -1 || String(s.code || '').toLowerCase().indexOf(kwModel) > -1;
        var matchName = !kwName || String(s.name || '').toLowerCase().indexOf(kwName) > -1;
        return matchBrand && matchCat1 && matchCat2 && matchModel && matchName;
      }).slice(0, 6);
    }
    function renderDedupListHtml() {
      var list = findSimilarSpus();
      var hasFilter = Boolean(spuForm.brand || spuForm.category1 || String(spuForm.model || '').trim() || String(spuForm.name || '').trim());
      var badgeHtml = hasFilter
        ? (list.length ? '<span class="v2-spu-dedup-badge">匹配到 ' + list.length + ' 个相似 SPU</span>' : '<span class="v2-spu-dedup-badge is-clean">未发现重复款</span>')
        : '<span class="v2-spu-dedup-badge is-clean">近期已有 SPU</span>';
      var itemsHtml = list.length
        ? list.map(function (s) {
            var isLegacy = s.source === '存量';
            var vCnt = spuVariants(s.code).length;
            return '<div class="v2-spu-dedup-item">'
              + '<div class="v2-spu-dedup-top"><span class="v2-spu-dedup-code">' + escapeHtml(s.code) + '</span>'
              + (isLegacy ? '<span class="v2-spu-dedup-legacy">存量·冻结</span>' : '<button type="button" class="v2-spu-dedup-go" data-switch-existing-spu="' + escapeHtml(s.code) + '">直接在此加 SKU →</button>')
              + '</div>'
              + '<div class="v2-spu-dedup-name" title="' + escapeHtml(s.name || '') + '">' + escapeHtml(s.name || '—') + '</div>'
              + '<div class="v2-spu-dedup-meta">' + escapeHtml([s.brand, formatCategoryPath(s), '型号 ' + (s.model || '—'), '已有 ' + vCnt + ' 个 SKU'].join(' · ')) + '</div>'
              + '</div>';
          }).join('')
        : '<div class="v2-spu-dedup-empty">当前品牌、类目与型号下暂无已有 SPU，可放心新建全新款式</div>';
      return '<div class="v2-spu-dedup-head"><span class="v2-spu-dedup-title">相似 SPU 查重参考</span>' + badgeHtml + '</div><div class="v2-spu-dedup-list">' + itemsHtml + '</div>';
    }
    function draftStatusInfo(d) {
      if (!d || !d.country) return { ready: false, text: '待选国家' };
      if (!String(d.name || '').trim()) return { ready: false, text: '待填品名' };
      if (!d.unit) return { ready: false, text: '待选单位' };
      return { ready: true, text: '必填已完' };
    }
    function isDraftReady(d) { return draftStatusInfo(d).ready; }
    function validateStep1() {
      errorMsg = '';
      step1Errors = {};
      if (!spuForm.brand) step1Errors.brand = true;
      if (!spuForm.category1 || !spuForm.category2) step1Errors.category = true;
      if (!String(spuForm.model || '').trim()) step1Errors.model = true;
      if (!String(spuForm.name || '').trim()) step1Errors.name = true;
      if (!spuForm.owner) step1Errors.owner = true;
      if (Object.keys(step1Errors).length) {
        errorMsg = '请先完善标红的必填项';
        return false;
      }
      return true;
    }
    function renderCreateModal() {
      var prevStep2Scroll = mask.querySelector('[data-step2-scroll]') ? mask.querySelector('[data-step2-scroll]').scrollTop : 0;
      var prevSideScroll = mask.querySelector('.v2-step2-side-list') ? mask.querySelector('.v2-step2-side-list').scrollTop : 0;
      var spuMeta = currentSpuMeta();
      var draft = activeDraft();
      var n1 = CATEGORY_TREE.find(function (n) { return n.name === spuForm.category1; });
      var l2List = n1 ? n1.children : [];
      var n2 = l2List.find(function (c) { return c.name === spuForm.category2; });
      var l3List = n2 ? n2.children : [];
      var readyCount = drafts.filter(isDraftReady).length;

      var bodyHtml = '';
      var footLeftHtml = '';
      var footRightHtml = '';

      if (step === 1) {
        var hasCode = Boolean(spuForm.brand && spuForm.category1 && spuForm.category2);
        var brandCode = spuForm.brand ? spuBrandCode(spuForm.brand) : '--';
        var catCode = (spuForm.category1 && spuForm.category2) ? spuCategoryCode(spuForm.category1, spuForm.category2) : '--';
        var seqStr = hasCode ? spuMeta.code.slice(-3) : '---';
        var spuCatPath = [spuForm.category1, spuForm.category2, spuForm.category3].filter(Boolean).join(' / ');
        var casNode1 = CATEGORY_TREE.find(function (n) { return n.name === modalCasDraft.l1; });
        var casL2 = casNode1 ? casNode1.children : [];
        var casNode2 = casL2.find(function (c) { return c.name === modalCasDraft.l2; });
        var casL3 = casNode2 ? casNode2.children : [];
        var casDraftPath = [modalCasDraft.l1, modalCasDraft.l2, modalCasDraft.l3].filter(Boolean).join(' / ');
        var modalCascaderHtml = '<div class="cat-cascader v2-modal-cascader' + (modalCasOpen ? ' is-open' : '') + '">'
          + '<button type="button" class="cat-cascader-trigger' + (step1Errors.category ? ' is-error' : '') + '" data-mcas-trigger aria-expanded="' + modalCasOpen + '">'
          + '<span class="cat-cascader-text' + (spuCatPath ? '' : ' is-placeholder') + '">' + escapeHtml(spuCatPath || '请选择产品类目') + '</span>'
          + (spuCatPath ? '<span class="cat-cascader-clear" data-mcas-clear title="清空类目">×</span>' : '')
          + '<span class="cat-cascader-arrow" aria-hidden="true">⌄</span>'
          + '</button>'
          + '<div class="cat-cascader-panel"' + (modalCasOpen ? '' : ' hidden') + '>'
          + '<div class="cat-cascader-cols">'
          + '<div class="cat-cascader-col"><div class="cat-cascader-col-head">一级类目</div><div class="cat-cascader-col-body">'
          + CATEGORY_TREE.map(function (c) { return '<button type="button" class="cat-cascader-opt' + (c.name === modalCasDraft.l1 ? ' is-active' : '') + '" data-mcas-l1="' + escapeHtml(c.name) + '"><span>' + escapeHtml(c.name) + '</span><em>›</em></button>'; }).join('')
          + '</div></div>'
          + '<div class="cat-cascader-col"><div class="cat-cascader-col-head">二级类目</div><div class="cat-cascader-col-body">'
          + (casL2.length ? casL2.map(function (c) { return '<button type="button" class="cat-cascader-opt' + (c.name === modalCasDraft.l2 ? ' is-active' : '') + '" data-mcas-l2="' + escapeHtml(c.name) + '"><span>' + escapeHtml(c.name) + '</span><em>›</em></button>'; }).join('') : '<div class="cat-cascader-empty">请先选择一级类目</div>')
          + '</div></div>'
          + '<div class="cat-cascader-col"><div class="cat-cascader-col-head">三级类目（选填）</div><div class="cat-cascader-col-body">'
          + (casL3.length ? casL3.map(function (c) { return '<button type="button" class="cat-cascader-opt' + (c === modalCasDraft.l3 ? ' is-active' : '') + '" data-mcas-l3="' + escapeHtml(c) + '"><span>' + escapeHtml(c) + '</span></button>'; }).join('') : '<div class="cat-cascader-empty">' + (casNode1 ? '请选择二级类目' : '—') + '</div>')
          + '</div></div>'
          + '</div>'
          + '<div class="cat-cascader-foot"><span class="cat-cascader-preview">' + (casDraftPath ? ('已选：<b>' + escapeHtml(casDraftPath) + '</b>') : '至少选择至二级类目') + '</span><div class="cat-cascader-foot-btns"><button type="button" class="ui-query-button" data-mcas-reset>清空</button><button type="button" class="ui-query-button ui-query-button--primary" data-mcas-confirm>确定</button></div></div>'
          + '</div></div>';

        bodyHtml = '<div class="v2-step1-wrap">'
          + '<div class="v2-step1-main">'
          + '<div class="v2-step1-left">'
          + '<div class="v2-step1-form-card"><div class="v2-sec-card-head"><span class="v2-sec-card-title">' + (isDetail ? 'SPU 基本信息' : '新建 SPU（全新款式）') + '</span></div><div class="v2-create-grid">'
          + '<div class="v2-create-field"><label><i class="req">*</i>品牌</label><select data-spu-f="brand" class="' + (step1Errors.brand ? 'is-error' : '') + '">'
          + '<option value="">请选择品牌</option>'
          + defaultBrands.map(function (b) { return '<option value="' + escapeHtml(b) + '"' + (b === spuForm.brand ? ' selected' : '') + '>' + escapeHtml(b) + ' (' + spuBrandCode(b) + ')</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>型号</label><input data-spu-f="model" class="' + (step1Errors.model ? 'is-error' : '') + '" placeholder="如：MIG-260P" value="' + escapeHtml(spuForm.model) + '"></div>'
          + '<div class="v2-create-field v2-create-field--full"><label><i class="req">*</i>产品类目</label>' + modalCascaderHtml + '</div>'
          + '<div class="v2-create-field v2-create-field--full"><label><i class="req">*</i>SPU 名称</label><input data-spu-f="name" class="' + (step1Errors.name ? 'is-error' : '') + '" placeholder="如：ARCCAPTAIN MIG-260P 工业逆变焊机" value="' + escapeHtml(spuForm.name) + '"></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>产品负责人</label><select data-spu-f="owner" class="' + (step1Errors.owner ? 'is-error' : '') + '">'
          + ['Admin', '张三', '李四'].map(function (o) { return '<option value="' + o + '"' + (o === spuForm.owner ? ' selected' : '') + '>' + o + '</option>'; }).join('')
          + '</select></div>'
          + '</div></div>'
          + '<div class="v2-step1-form-card"><div class="v2-sec-card-head"><span class="v2-sec-card-title">款级封面与说明</span></div>'
          + '<div class="v2-spu-extra-grid">'
          + '<div class="v2-create-field"><label>SPU 封面图</label><div class="v2-spu-cover-box" data-spu-cover-pick>'
          + (spuForm.coverImage ? ('<img src="' + escapeHtml(spuForm.coverImage) + '" alt="SPU 封面图"><button type="button" class="v2-spu-cover-clear" data-spu-cover-clear title="移除封面图">×</button>') : (isReadOnly ? '<span>暂无封面图</span>' : '<span class="v2-spu-cover-plus">＋</span><span>上传封面图</span>'))
          + '</div><input type="file" data-spu-cover-file accept="image/jpeg,image/png,image/gif" hidden></div>'
          + '<div class="v2-create-field"><label>产品描述</label><textarea data-spu-f="remark" style="height:108px" placeholder="' + (isReadOnly ? '—' : '请输入产品描述') + '">' + escapeHtml(spuForm.remark) + '</textarea></div>'
          + '</div></div>'
          + '</div>'
          + '<div class="v2-step1-right">'
          + '<aside class="v2-step1-preview-card' + (hasCode || isDetail ? '' : ' is-empty') + '">'
          + '<span class="v2-preview-label">' + (isDetail ? 'SPU 编码' : '自动生成 SPU 编码') + '</span>'
          + '<div class="v2-preview-big-code' + (hasCode || isDetail ? '' : ' is-empty') + '">' + escapeHtml((hasCode || isDetail) ? spuMeta.code : '选择品牌与类目后自动生成') + '</div>'
          + '<div class="v2-preview-parts">'
          + '<span class="v2-preview-part">品牌 <b>' + escapeHtml(brandCode) + '</b></span>'
          + '<span class="v2-preview-part">类目 <b>' + escapeHtml(catCode) + '</b></span>'
          + '<span class="v2-preview-part">流水 <b>' + escapeHtml(seqStr) + '</b></span>'
          + '</div>'
          + (isDetail ? '<p class="v2-preview-tip">编码已生成，编辑时不可修改品牌与类目；其余款级信息与下方关联 SKU 均可维护。</p>' : '<p class="v2-preview-tip">下一步可在此 SPU 下一次新增 1 个或多个 SKU；选定国家后自动生成 SKU 编码，至少需配置 1 个 SKU 才可保存。</p>')
          + '</aside>'
          + (isDetail
            ? '<aside class="v2-spu-dedup-card"><div class="v2-spu-dedup-head"><span class="v2-spu-dedup-title">档案信息</span></div><div class="v2-detail-meta-list">'
              + '<div class="v2-detail-meta-row"><span>关联 SKU 数</span><b>' + drafts.length + ' 个</b></div>'
              + '<div class="v2-detail-meta-row"><span>创建人</span><b>' + escapeHtml(spuMeta.creator || 'Admin') + '</b></div>'
              + '<div class="v2-detail-meta-row"><span>创建时间</span><b>' + escapeHtml(spuMeta.createdAt || '—') + '</b></div>'
              + '<div class="v2-detail-meta-row"><span>更新人</span><b>' + escapeHtml(spuMeta.updater || spuMeta.creator || 'Admin') + '</b></div>'
              + '<div class="v2-detail-meta-row"><span>更新时间</span><b>' + escapeHtml(spuMeta.updatedAt || spuMeta.createdAt || '—') + '</b></div>'
              + '</div></aside>'
            : '<aside class="v2-spu-dedup-card" data-spu-dedup>' + renderDedupListHtml() + '</aside>')
          + '</div></div></div>';
        if (isDetail) {
          var newCnt1 = drafts.filter(function (d) { return !d.isExisting; }).length;
          var hasAuditWork1 = drafts.some(function (d) {
            if (!d.isExisting) return true;
            var er = products.find(function (p) { return p.id === d.existingId; });
            var st = getRowAuditStatus(er);
            return st === '草稿' || st === '已驳回';
          });
          footLeftHtml = 'SPU <b>' + escapeHtml(spuMeta.code) + '</b> · 共 <b>' + drafts.length + '</b> 个 SKU' + (newCnt1 ? ('（含 <b>' + newCnt1 + '</b> 个新增）') : '');
          footRightHtml = (errorMsg ? '<span class="v2-create-err">' + escapeHtml(errorMsg) + '</span>' : '')
            + (isReadOnly
              ? '<button type="button" class="ui-button" data-create-close>关闭</button><button type="button" class="ui-button ui-button--primary" data-detail-edit>编辑</button>'
              : ('<button type="button" class="ui-button" data-detail-cancel>取消编辑</button>'
                + (hasAuditWork1
                  ? '<button type="button" class="ui-button" data-create-save="草稿">保存草稿</button><button type="button" class="ui-button ui-button--primary" data-create-save="待审核">提交审核</button>'
                  : '<button type="button" class="ui-button ui-button--primary" data-create-save="keep">保存</button>')));
        } else {
          footLeftHtml = '第 <b>1</b> / 2 步 · 填写全新 SPU 基本信息';
          footRightHtml = (errorMsg ? '<span class="v2-create-err">' + escapeHtml(errorMsg) + '</span>' : '')
            + '<button type="button" class="ui-button" data-create-close>取消</button>'
            + '<button type="button" class="ui-button ui-button--primary" data-step-next>下一步：配置 SKU →</button>';
        }
      } else {
        var activeIdx = drafts.indexOf(draft);
        var activeSkuCode = computeDraftSkuCode(activeIdx);
        var draftErr = step2Errors[draft.uid] || {};

        var basicCard = '<section class="v2-sec-card" data-anchor-sec="basic">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">基本信息</span><span class="v2-sec-card-sub">' + (activeSkuCode ? ('SKU 编码：<strong>' + escapeHtml(activeSkuCode) + '</strong>' + (draft.isExisting ? '' : '<span class="v2-side-new-tag">新增</span>')) : '选择国家后自动生成 SKU 编码') + '</span></div>'
          + '<div class="v2-create-grid v2-create-grid--3">'
          + '<div class="v2-create-field"><label><i class="req">*</i>国家</label><select data-sku-f="country" class="' + (draftErr.country ? 'is-error' : '') + '">'
          + '<option value="">请选择国家</option>'
          + SKU_COUNTRY_CODES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === draft.country ? ' selected' : '') + '>' + escapeHtml(c.name + ' (' + c.code + ')') + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>品名（中文）</label><input data-sku-f="name" class="' + (draftErr.name ? 'is-error' : '') + '" placeholder="请输入中文品名" value="' + escapeHtml(draft.name) + '"></div>'
          + '<div class="v2-create-field"><label>品名（英文）</label><input data-sku-f="englishName" placeholder="请输入英文品名" inputmode="latin" value="' + escapeHtml(draft.englishName) + '"></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>单位</label><select data-sku-f="unit" class="' + (draftErr.unit ? 'is-error' : '') + '">'
          + ['台', '件', '套', '盒', '卷', '双', '米', '千克'].map(function (u) { return '<option value="' + u + '"' + (u === draft.unit ? ' selected' : '') + '>' + u + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>配货类型</label><select data-sku-f="fitType" class="' + (draftErr.fitType ? 'is-error' : '') + '">'
          + ['普货', '配件', '耗材&辅料'].map(function (f) { return '<option value="' + f + '"' + (f === draft.fitType ? ' selected' : '') + '>' + f + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label>新品/老品</label><select data-sku-f="newness">'
          + ['', '新品', '老品', '待识别'].map(function (n) { return '<option value="' + n + '"' + (n === draft.newness ? ' selected' : '') + '>' + (n || '请选择') + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label>销售状态</label><select data-sku-f="salesStatus">'
          + ['新品', '常规', '在售', '清仓', '停售', '未上市'].map(function (s) { return '<option value="' + s + '"' + (s === draft.salesStatus ? ' selected' : '') + '>' + s + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label>特殊标识</label><select data-sku-f="specialTag">'
          + ['', 'B端产品', '返修件'].map(function (t) { return '<option value="' + t + '"' + (t === draft.specialTag ? ' selected' : '') + '>' + (t || '无') + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label>识别码 <span class="ui-help-icon" title="UPC/EAN/ISBN/GTIN/IMEI/SN等">?</span></label><input data-sku-f="identificationCode" placeholder="请输入识别码" value="' + escapeHtml(draft.identificationCode) + '"></div>'
          + '<div class="v2-create-field"><label>领星 SKU</label><input data-sku-f="lingxingSku" placeholder="选填，同步后可映射" value="' + escapeHtml(draft.lingxingSku) + '"></div>'
          + '<div class="v2-create-field v2-create-field--span2"><label>销售平台</label><div class="v2-var-multi v2-plat-multi' + (skuPlatformOpen && !isReadOnly ? ' is-open' : '') + '">'
          + '<div class="v2-var-trigger" data-plat-trigger tabindex="0">'
          + ((draft.salesPlatforms && draft.salesPlatforms.length)
            ? draft.salesPlatforms.map(function (pl) { return '<span class="v2-var-chip">' + escapeHtml(pl) + (isReadOnly ? '' : '<button type="button" class="v2-var-chip-x" data-plat-rm="' + escapeHtml(pl) + '" aria-label="移除 ' + escapeHtml(pl) + '">×</button>') + '</span>'; }).join('')
            : '<span class="v2-var-placeholder">' + (isReadOnly ? '—' : '请选择销售平台（可多选）') + '</span>')
          + '<span class="v2-var-arrow">⌄</span></div>'
          + '<div class="v2-var-panel"' + (skuPlatformOpen && !isReadOnly ? '' : ' hidden') + '>'
          + (SALES_PLATFORMS.length > 6 ? '<div class="v2-multi-search"><input type="text" data-v2-multi-filter placeholder="搜索销售平台..."></div>' : '')
          + SALES_PLATFORMS.map(function (pl) { var chk = (draft.salesPlatforms || []).indexOf(pl) > -1; return '<label class="v2-var-opt' + (chk ? ' is-checked' : '') + '" data-v2-multi-opt="' + escapeHtml(pl.toLowerCase()) + '"><input type="checkbox" data-plat-check value="' + escapeHtml(pl) + '"' + (chk ? ' checked' : '') + '><span>' + escapeHtml(pl) + '</span></label>'; }).join('')
          + '<div class="v2-multi-empty" data-v2-multi-empty hidden>无匹配结果</div>'
          + '</div></div></div>'
          + '<div class="v2-create-field"><label>首次立项时间</label>' + renderDateInputHtml('data-sku-f="firstProjectDate"', draft.firstProjectDate || '', '请选择立项时间', isReadOnly) + '</div>'
          + '<div class="v2-create-field"><label>上市时间</label>' + renderDateInputHtml('data-sku-f="launchDate"', draft.launchDate || '', '请选择上市时间', isReadOnly) + '</div>'
          + '<div class="v2-create-field v2-create-field--full"><label>备注</label><textarea data-sku-f="remark" placeholder="请输入备注">' + escapeHtml(draft.remark) + '</textarea></div>'
          + '</div></section>';

        if (!Array.isArray(draft.variantRows) || !draft.variantRows.length) draft.variantRows = [{ attrKey: '', values: [] }];
        var usedAttrKeys = draft.variantRows.map(function (vr) { return vr.attrKey; }).filter(Boolean);
        var orderedAttrs = sortedVariantAttrs(spuMeta.category1, spuMeta.category2);
        var variantRowsHtml = draft.variantRows.map(function (vr, vIdx) {
          var attrDef = findVariantAttrDef(vr.attrKey);
          var vals = Array.isArray(vr.values) ? vr.values : [];
          var isOpen = openVariantIdx === vIdx && !isReadOnly && Boolean(attrDef);
          var onlyEmptyRow = draft.variantRows.length === 1 && !vr.attrKey && !vals.length;
          var attrOptsHtml = '<option value="">请选择属性</option>' + orderedAttrs.map(function (a) {
            var taken = usedAttrKeys.indexOf(a.key) > -1 && a.key !== vr.attrKey;
            return '<option value="' + a.key + '"' + (a.key === vr.attrKey ? ' selected' : '') + (taken ? ' disabled' : '') + '>' + escapeHtml(a.label) + '</option>';
          }).join('');
          var chipsHtml = vals.length
            ? vals.map(function (v) { return '<span class="v2-var-chip">' + escapeHtml(v) + (isReadOnly ? '' : '<button type="button" class="v2-var-chip-x" data-var-chip-rm="' + vIdx + '" data-var-val="' + escapeHtml(v) + '" aria-label="移除 ' + escapeHtml(v) + '">×</button>') + '</span>'; }).join('')
            : '<span class="v2-var-placeholder">' + (attrDef ? '请选择属性值（可多选）' : '请先选择属性') + '</span>';
          var panelHtml = attrDef
            ? ('<div class="v2-var-panel"' + (isOpen ? '' : ' hidden') + '>'
              + (attrDef.options.length > 6 ? '<div class="v2-multi-search"><input type="text" data-v2-multi-filter placeholder="搜索' + escapeHtml(attrDef.label) + '..."></div>' : '')
              + attrDef.options.map(function (opt) {
                  var checked = vals.indexOf(opt) > -1;
                  return '<label class="v2-var-opt' + (checked ? ' is-checked' : '') + '" data-v2-multi-opt="' + escapeHtml(String(opt).toLowerCase()) + '"><input type="checkbox" data-var-val-check="' + vIdx + '" value="' + escapeHtml(opt) + '"' + (checked ? ' checked' : '') + '><span>' + escapeHtml(opt) + '</span></label>';
                }).join('')
              + '<div class="v2-multi-empty" data-v2-multi-empty hidden>无匹配结果</div>'
              + '</div>')
            : '';
          return '<div class="v2-variant-row">'
            + '<div class="v2-variant-attr-col"><select data-var-attr-idx="' + vIdx + '">' + attrOptsHtml + '</select></div>'
            + '<div class="v2-variant-val-col"><div class="v2-var-multi' + (isOpen ? ' is-open' : '') + (!attrDef ? ' is-disabled' : '') + '">'
            + '<div class="v2-var-trigger" data-var-trigger="' + vIdx + '" tabindex="0">' + chipsHtml + '<span class="v2-var-arrow">⌄</span></div>'
            + panelHtml
            + '</div></div>'
            + (isReadOnly ? '' : '<div class="v2-variant-op-col"><button type="button" class="v2-var-remove-btn" data-var-remove="' + vIdx + '"' + (onlyEmptyRow ? ' disabled' : '') + '>删除</button></div>')
            + '</div>';
        }).join('');

        var attrsCard = '<section class="v2-sec-card" data-anchor-sec="attrs">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">变体信息</span>'
          + (isReadOnly ? '' : '<button type="button" class="v2-var-add-btn" data-var-add>＋ 新增属性</button>')
          + '</div>'
          + '<div class="v2-variant-list">' + variantRowsHtml + '</div>'
          + '</section>';

        var tcRows = Array.isArray(draft.techChangeRows) ? draft.techChangeRows : [];
        var tcRowsHtml = tcRows.length
          ? tcRows.map(function (tc, idx) {
              return '<tr><td>' + (idx + 1) + '</td>'
                + '<td>' + renderDateInputHtml('data-tc-idx="' + idx + '" data-tc-f="date"', tc.date || '', '选择日期', isReadOnly) + '</td>'
                + '<td><input data-tc-idx="' + idx + '" data-tc-f="version" value="' + escapeHtml(tc.version || '') + '" placeholder="如：V2.3"></td>'
                + '<td><input data-tc-idx="' + idx + '" data-tc-f="content" value="' + escapeHtml(tc.content || '') + '" placeholder="请输入技术变更内容说明"></td>'
                + '<td>' + (isReadOnly ? '<span class="v2-muted">—</span>' : '<button type="button" class="link danger-link" data-tc-remove="' + idx + '">移除</button>') + '</td></tr>';
            }).join('')
          : '<tr><td colspan="5" class="v2-subtable-empty">暂无技术变更记录</td></tr>';

        var manualsList = Array.isArray(draft.manualFiles) ? draft.manualFiles : [];
        var manualsHtml = manualsList.length
          ? manualsList.map(function (mf, idx) {
              return '<div class="v2-pdf-card">'
                + '<span class="v2-pdf-badge">PDF</span>'
                + '<div class="v2-pdf-meta"><div class="v2-pdf-name" title="' + escapeHtml(mf.name) + '">' + escapeHtml(mf.name) + '</div><div class="v2-pdf-sub">' + escapeHtml((mf.sizeText || '—') + ' · ' + (mf.uploadedAt || '—')) + '</div></div>'
                + '<div class="v2-pdf-acts">'
                + '<button type="button" class="v2-pdf-act" data-manual-preview="' + idx + '">预览</button>'
                + (isReadOnly ? '<button type="button" class="v2-pdf-act" data-manual-download="' + idx + '">下载 PDF</button>' : '<button type="button" class="v2-pdf-act is-danger" data-manual-del="' + idx + '">删除</button>')
                + '</div></div>';
            }).join('')
          : (isReadOnly
              ? '<div class="v2-pdf-empty">暂未上传产品说明书</div>'
              : '<button type="button" class="v2-pdf-dropzone" data-manual-pick data-manual-drop><span class="v2-pdf-drop-plus">＋</span><span>点击或拖拽上传 PDF 说明书（支持多份，单文件 ≤ 20MB）</span></button>');

        var specFile = draft.activeSpecFile || null;
        var specHtml = specFile
          ? ('<div class="v2-pdf-card">'
              + '<span class="v2-pdf-badge">PDF</span>'
              + '<div class="v2-pdf-meta"><div class="v2-pdf-name" title="' + escapeHtml(specFile.name) + '">' + escapeHtml(specFile.name) + '</div><div class="v2-pdf-sub">' + escapeHtml((specFile.sizeText || '—') + ' · ' + (specFile.uploadedAt || '—')) + '</div></div>'
              + '<div class="v2-pdf-acts">'
              + '<button type="button" class="v2-pdf-act" data-spec-preview>预览</button>'
              + (isReadOnly ? '<button type="button" class="v2-pdf-act" data-spec-download>下载 PDF</button>' : '<button type="button" class="v2-pdf-act" data-spec-pick>替换</button><button type="button" class="v2-pdf-act is-danger" data-spec-del>删除</button>')
              + '</div></div>')
          : (isReadOnly
              ? '<div class="v2-pdf-empty">暂未上传当前有效规格书</div>'
              : '<button type="button" class="v2-pdf-dropzone" data-spec-pick data-spec-drop><span class="v2-pdf-drop-plus">＋</span><span>点击或拖拽上传当前有效规格书 PDF（≤ 20MB）</span></button>');

        var techCard = '<section class="v2-sec-card" data-anchor-sec="tech">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">技术参数与文档</span></div>'
          + '<div class="v2-sec-subhead">技术参数</div>'
          + '<div class="v2-create-grid v2-create-grid--3">'
          + '<div class="v2-create-field"><label>额定功率</label><input data-sku-f="ratedPower" placeholder="如：5.5 kW" value="' + escapeHtml(draft.ratedPower || '') + '"></div>'
          + '<div class="v2-create-field"><label>电压</label><input data-sku-f="voltage" placeholder="如：110V / 220V" value="' + escapeHtml(draft.voltage || '') + '"></div>'
          + '<div class="v2-create-field"><label>电流</label><input data-sku-f="current" placeholder="如：20-250A" value="' + escapeHtml(draft.current || '') + '"></div>'
          + '<div class="v2-create-field"><label>频率</label><input data-sku-f="frequency" placeholder="如：50/60Hz" value="' + escapeHtml(draft.frequency || '') + '"></div>'
          + '<div class="v2-create-field"><label>使用环境</label><input data-sku-f="usageEnv" placeholder="如：室内 / 户外工业" value="' + escapeHtml(draft.usageEnv || '') + '"></div>'
          + '<div class="v2-create-field"><label>温度范围</label><input data-sku-f="tempRange" placeholder="如：-10℃ ~ 40℃" value="' + escapeHtml(draft.tempRange || '') + '"></div>'
          + '<div class="v2-create-field"><label>防护等级</label><input data-sku-f="ipRating" placeholder="如：IP21S / IP23" value="' + escapeHtml(draft.ipRating || '') + '"></div>'
          + '<div class="v2-create-field"><label>固件/软件版本</label><input data-sku-f="firmwareVersion" placeholder="如：MCU v2.1.4 / APP v1.3" value="' + escapeHtml(draft.firmwareVersion || '') + '"></div>'
          + '<div class="v2-create-field v2-create-field--full"><label>核心性能参数</label><textarea data-sku-f="corePerfParams" placeholder="请输入核心性能参数（如暂载率、适配焊丝规格等）">' + escapeHtml(draft.corePerfParams || '') + '</textarea></div>'
          + '<div class="v2-create-field v2-create-field--full"><label>功能配置</label><textarea data-sku-f="featureConfig" placeholder="请输入主要功能配置（如脉冲、Synergic、防粘条、热引弧等）">' + escapeHtml(draft.featureConfig || '') + '</textarea></div>'
          + '</div>'
          + '<div class="v2-sec-subhead v2-sec-subhead--gap">规格文档与技术变更</div>'
          + '<div class="v2-doc-grid">'
          + '<div class="v2-doc-box"><div class="v2-doc-box-head"><span class="v2-doc-box-title">产品说明书（PDF）<em class="v2-doc-cnt">' + manualsList.length + ' 份</em></span>' + (!isReadOnly && manualsList.length ? '<button type="button" class="v2-doc-upload-btn" data-manual-pick>+ 上传 PDF</button>' : '') + '</div><div class="v2-pdf-list" data-manual-drop>' + manualsHtml + '</div><input type="file" data-manual-file accept=".pdf,application/pdf" multiple hidden></div>'
          + '<div class="v2-doc-box"><div class="v2-doc-box-head"><span class="v2-doc-box-title">当前有效规格书（PDF）</span><span class="v2-doc-tag">唯一有效版</span></div><div class="v2-pdf-list" data-spec-drop>' + specHtml + '</div><input type="file" data-spec-file accept=".pdf,application/pdf" hidden></div>'
          + '</div>'
          + '<div class="clearance-fee-block"><div class="clearance-fee-head"><h3>技术变更记录</h3></div><div class="clearance-table-wrap"><table class="clearance-table v2-tc-table"><thead><tr><th style="width:52px">序号</th><th style="width:146px">变更日期</th><th style="width:116px">版本号</th><th>变更内容说明</th><th style="width:68px">操作</th></tr></thead><tbody>' + tcRowsHtml + '</tbody></table>' + (isReadOnly ? '' : '<div class="clearance-add-row"><button type="button" class="clearance-add-button" data-tc-add aria-label="添加变更记录">＋</button><span class="clearance-add-text">添加变更记录</span></div>') + '</div></div>'
          + '</section>';

        var certList = Array.isArray(draft.certRows) ? draft.certRows : [];
        var certRowsHtml = certList.length
          ? certList.map(function (ct, idx) {
              return '<tr><td>' + (idx + 1) + '</td>'
                + '<td><select data-cert-idx="' + idx + '" data-cert-f="type"><option value="">请选择</option>' + CERT_TYPES.map(function (t) { return '<option value="' + t + '"' + (t === ct.type ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></td>'
                + '<td><input data-cert-idx="' + idx + '" data-cert-f="certNo" value="' + escapeHtml(ct.certNo || '') + '" placeholder="请输入证书编号"></td>'
                + '<td><input data-cert-idx="' + idx + '" data-cert-f="holder" value="' + escapeHtml(ct.holder || '') + '" placeholder="请输入持证主体"></td>'
                + '<td>' + renderDateInputHtml('data-cert-idx="' + idx + '" data-cert-f="applyDate"', ct.applyDate || '', '选择日期', isReadOnly) + '</td>'
                + '<td>' + renderDateInputHtml('data-cert-idx="' + idx + '" data-cert-f="validUntil"', ct.validUntil || '', '选择日期', isReadOnly) + '</td>'
                + '<td>' + renderDateInputHtml('data-cert-idx="' + idx + '" data-cert-f="renewDate"', ct.renewDate || '', '选择日期', isReadOnly) + '</td>'
                + '<td><select data-cert-idx="' + idx + '" data-cert-f="status" class="v2-cert-status-sel is-' + (ct.status === '有效' ? 'valid' : (ct.status === '待更新' ? 'warn' : (ct.status === '失效' ? 'danger' : 'muted'))) + '">' + CERT_STATUSES.map(function (st) { return '<option value="' + st + '"' + (st === (ct.status || '有效') ? ' selected' : '') + '>' + st + '</option>'; }).join('') + '</select></td>'
                + '<td>' + (isReadOnly ? '<span class="v2-muted">—</span>' : '<button type="button" class="link danger-link" data-cert-remove="' + idx + '">移除</button>') + '</td></tr>';
            }).join('')
          : '<tr><td colspan="9" class="v2-subtable-empty">暂无合规认证记录</td></tr>';

        var certCard = '<section class="v2-sec-card" data-anchor-sec="cert">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">合规认证</span><span class="v2-sec-card-sub">按产品出口市场维护对应认证证书与有效期（共 ' + certList.length + ' 项）</span></div>'
          + '<div class="clearance-table-wrap v2-cert-table-wrap"><table class="clearance-table v2-cert-table"><thead><tr><th style="width:46px">序号</th><th style="width:94px">认证类型</th><th style="width:146px">证书编号</th><th style="width:146px">持证主体</th><th style="width:126px">申请日期</th><th style="width:126px">有效期</th><th style="width:126px">续期时间</th><th style="width:94px">认证状态</th><th style="width:58px">操作</th></tr></thead><tbody>' + certRowsHtml + '</tbody></table>' + (isReadOnly ? '' : '<div class="clearance-add-row"><button type="button" class="clearance-add-button" data-cert-add aria-label="添加认证">＋</button><span class="clearance-add-text">添加认证</span></div>') + '</div>'
          + '</section>';

        var sizeCard = '<section class="v2-sec-card" data-anchor-sec="size">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">尺寸重量</span></div>'
          + '<div class="v2-create-grid">'
          + '<div class="v2-create-field"><label>单品尺寸（长*宽*高）</label><div class="size-triple"><input data-sku-f="singleL" value="' + escapeHtml(draft.singleL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="singleW" value="' + escapeHtml(draft.singleW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="singleH" value="' + escapeHtml(draft.singleH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
          + '<div class="v2-create-field"><label>单品净重</label><div class="size-unit-input"><input data-sku-f="singleWeight" value="' + escapeHtml(draft.singleWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
          + '<div class="v2-create-field"><label>包装尺寸（长*宽*高）</label><div class="size-triple"><input data-sku-f="pkgL" value="' + escapeHtml(draft.pkgL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="pkgW" value="' + escapeHtml(draft.pkgW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="pkgH" value="' + escapeHtml(draft.pkgH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
          + '<div class="v2-create-field"><label>包装毛重</label><div class="size-unit-input"><input data-sku-f="pkgWeight" value="' + escapeHtml(draft.pkgWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
          + '<div class="v2-create-field"><label>箱规尺寸（长*宽*高）</label><div class="size-triple"><input data-sku-f="cartonL" value="' + escapeHtml(draft.cartonL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="cartonW" value="' + escapeHtml(draft.cartonW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="cartonH" value="' + escapeHtml(draft.cartonH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
          + '<div class="v2-create-field"><label>箱规数量</label><div class="size-unit-input"><input data-sku-f="cartonQty" value="' + escapeHtml(draft.cartonQty) + '" placeholder="请输入" inputmode="numeric"><span class="size-unit">pcs</span></div></div>'
          + '</div></section>';

        var clearanceRowsHtml = draft.clearanceRows.length
          ? draft.clearanceRows.map(function (cr, idx) {
              return '<tr><td>' + (idx + 1) + '</td>'
                + '<td><select data-cr-idx="' + idx + '" data-cr-f="country"><option value="">请选择国家</option>' + clearanceCountries.map(function (c) { return '<option value="' + c + '"' + (c === cr.country ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></td>'
                + '<td><input data-cr-idx="' + idx + '" data-cr-f="hsCode" value="' + escapeHtml(cr.hsCode) + '" maxlength="10" placeholder="请输入"></td>'
                + '<td><div class="clearance-price"><input data-cr-idx="' + idx + '" data-cr-f="unitPrice" value="' + escapeHtml(cr.unitPrice) + '" placeholder="0.00"><select data-cr-idx="' + idx + '" data-cr-f="currency">' + clearanceCurrencies.map(function (cur) { return '<option value="' + cur + '"' + (cur === (cr.currency || 'CNY') ? ' selected' : '') + '>' + cur + '</option>'; }).join('') + '</select></div></td>'
                + '<td><div class="clearance-rate"><input data-cr-idx="' + idx + '" data-cr-f="taxRate" value="' + escapeHtml(cr.taxRate) + '" placeholder="0.0000"><span>%</span></div></td>'
                + '<td><input data-cr-idx="' + idx + '" data-cr-f="remark" value="' + escapeHtml(cr.remark) + '" placeholder="请输入备注"></td>'
                + '<td><button type="button" class="link danger-link" data-cr-remove="' + idx + '">移除</button></td></tr>';
            }).join('')
          : '<tr><td colspan="7" class="v2-subtable-empty">暂无清关费用记录</td></tr>';

        var logisticsCard = '<section class="v2-sec-card" data-anchor-sec="logistics">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">物流报关清关</span></div>'
          + '<div class="v2-create-grid v2-create-grid--3">'
          + '<div class="v2-create-field"><label>HS code</label><input data-sku-f="hsCode" inputmode="numeric" maxlength="10" placeholder="请输入" value="' + escapeHtml(draft.hsCode) + '"></div>'
          + '<div class="v2-create-field"><label>申报价值</label><input data-sku-f="declarationValue" type="number" min="0" step="0.01" placeholder="请输入申报价值" value="' + escapeHtml(draft.declarationValue) + '"></div>'
          + '<div class="v2-create-field"><label>物流属性</label><select data-sku-f="logistics">'
          + ['普货', '含电', '纯电', '液体', '粉末', '膏体', '带磁', '纺织品', '木质'].map(function (l) { return '<option value="' + l + '"' + (l === draft.logistics ? ' selected' : '') + '>' + l + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label>申报中文名</label><input data-sku-f="declareCn" placeholder="请输入申报中文名" value="' + escapeHtml(draft.declareCn) + '"></div>'
          + '<div class="v2-create-field v2-create-field--span2"><label>申报英文名</label><input data-sku-f="declareEn" placeholder="请输入申报英文名" value="' + escapeHtml(draft.declareEn) + '"></div>'
          + '</div>'
          + '<div class="clearance-fee-block"><div class="clearance-fee-head"><h3>清关费用</h3></div><div class="clearance-table-wrap"><table class="clearance-table"><thead><tr><th>序号</th><th>国家</th><th>清关 HS CODE</th><th>清关单价</th><th>清关税率</th><th>备注</th><th>操作</th></tr></thead><tbody>' + clearanceRowsHtml + '</tbody></table><div class="clearance-add-row"><button type="button" class="clearance-add-button" data-cr-add aria-label="添加国家">＋</button><span class="clearance-add-text">添加国家</span></div></div></div>'
          + '</section>';

        var purchaseRowsHtml = draft.purchaseRows.map(function (pr, idx) {
          var isDef = idx === 0, onlyOne = draft.purchaseRows.length <= 1;
          return '<tr>'
            + '<td><span class="purchase-reference' + (pr.code ? '' : ' empty') + '">' + escapeHtml(pr.code || '—') + '</span></td>'
            + '<td><div class="purchase-supplier-cell"><select data-pr-idx="' + idx + '" data-pr-f="name"><option value="">请选择供应商</option>' + supplierCatalog.map(function (s) { return '<option value="' + escapeHtml(s.name) + '"' + (s.name === pr.name ? ' selected' : '') + '>' + escapeHtml(s.name) + '</option>'; }).join('') + '</select>' + (isDef ? '<span class="purchase-default-tag">默认</span>' : '') + '</div></td>'
            + '<td><select data-pr-idx="' + idx + '" data-pr-f="proxySupplier"><option value="">请选择代采供应商</option>' + defaultProxySuppliers.map(function (s) { return '<option value="' + escapeHtml(s) + '"' + (s === pr.proxySupplier ? ' selected' : '') + '>' + escapeHtml(s) + '</option>'; }).join('') + '</select></td>'
            + '<td><input data-pr-idx="' + idx + '" data-pr-f="partNo" value="' + escapeHtml(pr.partNo) + '" placeholder="请输入"></td>'
            + '<td><input data-pr-idx="' + idx + '" data-pr-f="cycle" value="' + escapeHtml(pr.cycle) + '" inputmode="numeric" placeholder="请输入"></td>'
            + '<td><input data-pr-idx="' + idx + '" data-pr-f="moq" value="' + escapeHtml(pr.moq) + '" inputmode="numeric" placeholder="请输入"></td>'
            + '<td><span class="purchase-reference' + (pr.buyer ? '' : ' empty') + '">' + escapeHtml(pr.buyer || '—') + '</span></td>'
            + '<td><div class="purchase-row-actions"><button type="button" class="link purchase-action-button" data-pr-default="' + idx + '"' + (isDef ? ' disabled' : '') + '>设为默认</button><button type="button" class="link purchase-action-button danger-link" data-pr-remove="' + idx + '"' + (onlyOne ? ' disabled' : '') + '>删除</button></div></td>'
            + '</tr>';
        }).join('');

        var purchaseCard = '<section class="v2-sec-card" data-anchor-sec="purchase">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">采购信息</span><button type="button" class="button primary purchase-add-button" data-pr-add>＋ 新增采购</button></div>'
          + '<div class="purchase-info-table-wrap"><table class="editor-purchase-table"><thead><tr><th>供应商编码</th><th>供应商名称</th><th>代采供应商</th><th>供应商料号</th><th>采购周期（天数）</th><th>最小起订量</th><th>采购员</th><th>操作</th></tr></thead><tbody>' + purchaseRowsHtml + '</tbody></table></div>'
          + '</section>';

        var matTotal = draft.materialRows.reduce(function (s, m) { return s + ((Number(m.cost) || 0) * (Number(m.ratio) || 0) / 100); }, 0).toFixed(4);
        var materialRowsHtml = draft.materialRows.map(function (mr, idx) {
          return '<tr><td>' + (idx + 1) + '</td>'
            + '<td><select data-mr-idx="' + idx + '" data-mr-f="sku"><option value="">请选择关联辅料</option>' + createMaterialCatalog.map(function (m) { return '<option value="' + m.sku + '"' + (m.sku === mr.sku ? ' selected' : '') + '>' + escapeHtml(m.name + ' / ' + m.sku) + '</option>'; }).join('') + '</select></td>'
            + '<td><input value="' + escapeHtml(mr.cost || '') + '" placeholder="自动带入" readonly></td>'
            + '<td><input data-mr-idx="' + idx + '" data-mr-f="ratio" value="' + escapeHtml(mr.ratio) + '" placeholder="100"></td>'
            + '<td><input data-mr-idx="' + idx + '" data-mr-f="remark" value="' + escapeHtml(mr.remark) + '" placeholder="请输入备注"></td>'
            + '<td><button type="button" class="link danger-link" data-mr-remove="' + idx + '">删除</button></td></tr>';
        }).join('');

        var materialsCard = '<section class="v2-sec-card" data-anchor-sec="materials">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">关联辅料</span></div>'
          + '<div class="material-table-wrap"><table class="editor-material-table"><thead><tr><th>序号</th><th>辅料品名 / 辅料SKU</th><th>单位成本（¥）</th><th>辅料比例 <span class="material-help">i</span></th><th>备注</th><th>操作</th></tr></thead><tbody>' + materialRowsHtml + '<tr class="material-add-row"><td><button type="button" class="material-add-button" data-mr-add aria-label="新增关联辅料">＋</button></td><td colspan="5"><span>新增关联辅料</span></td></tr></tbody><tfoot><tr><td colspan="6"><strong>总计</strong><span>成本（¥）：<b>' + matTotal + '</b></span></td></tr></tfoot></table></div>'
          + '</section>';

        var mediaCard = renderPictureWallCard({
          secAttr: 'data-anchor-sec="media"',
          prefix: 'create',
          mediaTab: draft.mediaTab,
          mainImages: draft.mainImages,
          realImages: draft.realImages,
          readOnly: isReadOnly
        });

        var navTabs = [
          { key: 'basic', label: '基本信息' },
          { key: 'attrs', label: '变体信息' },
          { key: 'tech', label: '技术参数与文档' },
          { key: 'cert', label: '合规认证' },
          { key: 'size', label: '尺寸重量' },
          { key: 'logistics', label: '物流报关清关' },
          { key: 'purchase', label: '采购信息' },
          { key: 'materials', label: '关联辅料' },
          { key: 'media', label: '图片信息' }
        ];

        bodyHtml = '<div class="v2-step2-spu-bar">'
          + '<div class="v2-step2-spu-info">'
          + '<span class="v2-step2-kv"><em class="v2-step2-k">SPU 编码：</em><span class="v2-step2-spu-badge">' + escapeHtml(spuMeta.code) + '</span></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv"><em class="v2-step2-k">SPU 名称：</em><b>' + escapeHtml(spuMeta.name || '—') + '</b></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv"><em class="v2-step2-k">品牌：</em><b>' + escapeHtml(spuMeta.brand || '—') + '</b></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv"><em class="v2-step2-k">产品类目：</em><b>' + escapeHtml(formatCategoryPath(spuMeta)) + '</b></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv"><em class="v2-step2-k">型号：</em><b>' + escapeHtml(spuMeta.model || '—') + '</b></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv"><em class="v2-step2-k">产品负责人：</em><b>' + escapeHtml(spuMeta.owner || 'Admin') + '</b></span>'
          + '</div>'
          + '</div>'
          + '<div class="v2-step2-split">'
          + '<aside class="v2-step2-sidebar">'
          + '<div class="v2-step2-side-head"><strong>' + (isDetail ? ('关联 SKU（' + drafts.length + '）') : ('本次新增 SKU（' + drafts.length + '）')) + '</strong>' + ((!isDetail || !isReadOnly) ? '<button type="button" class="v2-sku-add-draft-btn" data-draft-add>+ 新增</button>' : '') + '</div>'
          + '<div class="v2-step2-side-list">'
          + drafts.map(function (d, idx) {
              var c = computeDraftSkuCode(idx);
              var active = d.uid === activeDraftUid;
              var st = draftStatusInfo(d);
              var hasErr = Boolean(step2Errors[d.uid] && Object.keys(step2Errors[d.uid]).length);
              var titleText = String(d.name || '').trim();
              var dotClass = hasErr ? 'is-error' : (st.ready ? 'is-ready' : 'is-pending');
              var canRemove = !isReadOnly && !d.isExisting && drafts.length > 1;
              var canCopy = !isReadOnly;
              return '<div class="v2-side-sku-card' + (active ? ' is-active' : '') + (hasErr ? ' is-error' : '') + '" data-draft-pick="' + d.uid + '">'
                + '<div class="v2-side-sku-top">'
                + '<div class="v2-side-sku-code-wrap"><span class="v2-side-status-dot ' + dotClass + '" data-draft-dot="' + d.uid + '" title="' + (hasErr ? '存在未填写的必填项' : st.text) + '"></span><span class="v2-side-sku-code">' + escapeHtml(c || ('SKU ' + (idx + 1) + '（待选国家）')) + '</span>' + (d.isExisting ? '' : '<span class="v2-side-new-tag">新增</span>') + '</div>'
                + (canRemove ? '<button type="button" class="v2-side-sku-remove" data-draft-remove="' + d.uid + '" title="移除此 SKU">✕</button>' : (!isDetail ? '<button type="button" class="v2-side-sku-remove" data-draft-remove="' + d.uid + '" disabled title="至少保留 1 个 SKU">✕</button>' : ''))
                + '</div>'
                + '<div class="v2-side-sku-name' + (titleText ? '' : ' is-placeholder') + '" data-draft-title="' + d.uid + '">' + escapeHtml(titleText || '未填写品名') + '</div>'
                + (canCopy ? '<div class="v2-side-sku-foot"><button type="button" class="v2-side-sync-link" data-draft-copy="' + d.uid + '">复制</button></div>' : '')
                + '</div>';
            }).join('')
          + '</div></aside>'
          + '<div class="v2-step2-main">'
          + '<div class="v2-step2-scroll-pane" data-step2-scroll>'
          + basicCard + attrsCard + techCard + certCard + sizeCard + logisticsCard + purchaseCard + materialsCard + mediaCard
          + '</div>'
          + '<nav class="v2-step2-anchor-rail" aria-label="模块锚点导航">'
          + navTabs.map(function (t) { return '<button type="button" class="v2-anchor-btn' + (t.key === activeSkuTab ? ' is-active' : '') + '" data-anchor-jump="' + t.key + '">' + t.label + '</button>'; }).join('')
          + '</nav>'
          + '</div></div>';

        if (isDetail) {
          var newCnt2 = drafts.filter(function (d) { return !d.isExisting; }).length;
          var hasAuditWork2 = drafts.some(function (d) {
            if (!d.isExisting) return true;
            var er = products.find(function (p) { return p.id === d.existingId; });
            var st = getRowAuditStatus(er);
            return st === '草稿' || st === '已驳回';
          });
          footLeftHtml = 'SPU <b>' + escapeHtml(spuMeta.code) + '</b> · 共 <b>' + drafts.length + '</b> 个 SKU' + (newCnt2 ? ('（含 <b>' + newCnt2 + '</b> 个新增）') : '');
          footRightHtml = (errorMsg ? '<span class="v2-create-err">' + escapeHtml(errorMsg) + '</span>' : '')
            + (isReadOnly
              ? '<button type="button" class="ui-button" data-create-close>关闭</button><button type="button" class="ui-button ui-button--primary" data-detail-edit>编辑</button>'
              : ('<button type="button" class="ui-button" data-detail-cancel>取消编辑</button>'
                + (hasAuditWork2
                  ? '<button type="button" class="ui-button" data-create-save="草稿">保存草稿</button><button type="button" class="ui-button ui-button--primary" data-create-save="待审核">提交审核</button>'
                  : '<button type="button" class="ui-button ui-button--primary" data-create-save="keep">保存</button>')));
        } else {
          footLeftHtml = (mode === 'new' ? ('创建 <b>1 个 SPU</b> + <b>' + drafts.length + ' 个 SKU</b>') : ('归属 <b>' + escapeHtml(spuMeta.code) + '</b> · 新增 <b>' + drafts.length + ' 个 SKU</b>'))
            + ' · 已就绪 <b data-ready-count>' + readyCount + '/' + drafts.length + '</b>';
          footRightHtml = (errorMsg ? '<span class="v2-create-err">' + escapeHtml(errorMsg) + '</span>' : '')
            + (lockSpu ? '' : '<button type="button" class="ui-button" data-step-prev>← 上一步</button>')
            + '<button type="button" class="ui-button" data-create-close>取消</button>'
            + '<button type="button" class="ui-button" data-create-save="草稿">保存草稿</button>'
            + '<button type="button" class="ui-button ui-button--primary" data-create-save="待审核">提交审核</button>';
        }
      }

      var headerTitleHtml = isDetail
        ? ('<h2>' + (isReadOnly ? 'SPU 详情' : '编辑 SPU') + ' · ' + escapeHtml(spuMeta.code) + '<span class="v2-detail-mode-tag' + (isReadOnly ? '' : ' is-editing') + '">' + (isReadOnly ? '只读' : '编辑中') + '</span></h2>')
        : ('<h2>' + (lockSpu ? ('新增 SKU · ' + escapeHtml(spuMeta.code)) : '新增产品') + '</h2>');
      var headerCenterHtml = isDetail
        ? ('<div class="v2-detail-tabs" role="tablist">'
          + '<button type="button" class="v2-detail-tab' + (step === 1 ? ' is-active' : '') + '" data-detail-tab="1">SPU 信息</button>'
          + '<button type="button" class="v2-detail-tab' + (step === 2 ? ' is-active' : '') + '" data-detail-tab="2">关联 SKU（' + drafts.length + '）</button>'
          + '</div>')
        : (lockSpu ? '' : '<div class="v2-stepper">'
          + '<button type="button" class="v2-step-item ' + (step === 1 ? 'is-active' : 'is-done is-clickable') + '" data-step-goto="1"><span class="v2-step-num">' + (step === 2 ? '✓' : '1') + '</span><span>新建 SPU</span></button>'
          + '<span class="v2-step-line' + (step === 2 ? ' is-done' : '') + '"></span>'
          + '<span class="v2-step-item' + (step === 2 ? ' is-active' : '') + '"><span class="v2-step-num">2</span><span>配置 SKU</span></span>'
          + '</div>');

      mask.innerHTML = '<section class="v2-create-dialog' + (isReadOnly ? ' is-readonly' : '') + '" role="dialog" aria-modal="true" aria-label="' + (isDetail ? 'SPU 详情' : '新增产品') + '">'
        + '<header class="v2-create-head">'
        + headerTitleHtml
        + headerCenterHtml
        + '<button type="button" class="v2-create-close" data-create-close aria-label="关闭">×</button>'
        + '</header>'
        + '<div class="v2-create-body">' + bodyHtml + '</div>'
        + '<footer class="v2-create-foot">'
        + '<div class="v2-create-foot-summary">' + footLeftHtml + '</div>'
        + '<div class="v2-create-foot-actions">' + footRightHtml + '</div>'
        + '</footer></section>';

      if (isReadOnly) {
        applyReadOnlyTextView(mask.querySelector('.v2-create-body'));
      } else if (isDetail) {
        var lockBrand = mask.querySelector('[data-spu-f="brand"]');
        if (lockBrand) lockBrand.disabled = true;
        var lockCas = mask.querySelector('[data-mcas-trigger]');
        if (lockCas) lockCas.disabled = true;
        var curDraft = activeDraft();
        if (curDraft && curDraft.isExisting) {
          var lockCountry = mask.querySelector('[data-sku-f="country"]');
          if (lockCountry) lockCountry.disabled = true;
        }
      }

      var sideList = mask.querySelector('.v2-step2-side-list');
      if (sideList && prevSideScroll) sideList.scrollTop = prevSideScroll;
      var scrollPane = mask.querySelector('[data-step2-scroll]');
      if (scrollPane) {
        if (prevStep2Scroll) scrollPane.scrollTop = prevStep2Scroll;
        scrollPane.addEventListener('scroll', function () {
          if (Date.now() < skuAnchorLockUntil) return;
          var secs = scrollPane.querySelectorAll('[data-anchor-sec]');
          var currentKey = 'basic';
          var paneTop = scrollPane.getBoundingClientRect().top;
          secs.forEach(function (sec) {
            if (sec.getBoundingClientRect().top - paneTop <= 48) {
              currentKey = sec.getAttribute('data-anchor-sec');
            }
          });
          if (currentKey !== activeSkuTab) {
            activeSkuTab = currentKey;
            mask.querySelectorAll('[data-anchor-jump]').forEach(function (btn) {
              btn.classList.toggle('is-active', btn.getAttribute('data-anchor-jump') === currentKey);
            });
          }
        });
      }
    }

    function handleSave(targetAuditStatus) {
      var saveAuditStatus = (targetAuditStatus === '草稿' || targetAuditStatus === '待审核') ? targetAuditStatus : '待审核';
      errorMsg = '';
      var spuMeta = currentSpuMeta();
      if (isDetail) {
        if (!validateStep1()) {
          step = 1;
          renderCreateModal();
          return;
        }
      } else if (mode === 'new') {
        if (!spuForm.brand) { errorMsg = '请选择品牌'; renderCreateModal(); return; }
        if (!spuForm.category1 || !spuForm.category2) { errorMsg = '请选择产品类目'; renderCreateModal(); return; }
        if (!String(spuForm.model || '').trim()) { errorMsg = '请填写 SPU 型号'; renderCreateModal(); return; }
        if (!String(spuForm.name || '').trim()) { errorMsg = '请填写 SPU 名称'; renderCreateModal(); return; }
      } else {
        if (!spuMeta.code) { errorMsg = '请先选择一个已有 SPU'; renderCreateModal(); return; }
      }
      if (!drafts.length) { errorMsg = '至少需要创建 1 个 SKU'; renderCreateModal(); return; }
      step2Errors = {};
      var firstInvalidUid = '';
      drafts.forEach(function (d) {
        var errs = {};
        if (!d.country && !d.isExisting) errs.country = true;
        if (!String(d.name || '').trim()) errs.name = true;
        if (!d.unit) errs.unit = true;
        if (!d.fitType) errs.fitType = true;
        if (Object.keys(errs).length) {
          step2Errors[d.uid] = errs;
          if (!firstInvalidUid) firstInvalidUid = d.uid;
        }
      });
      if (firstInvalidUid) {
        step = 2;
        activeDraftUid = firstInvalidUid;
        activeSkuTab = 'basic';
        errorMsg = '请先完善标红的必填项';
        renderCreateModal();
        var sp = mask.querySelector('[data-step2-scroll]');
        if (sp) sp.scrollTop = 0;
        return;
      }
      var now = new Date().toISOString().slice(0, 16).replace('T', ' ');
      var finalSpuCode = spuMeta.code;
      if (isDetail && detailSpuObj) {
        detailSpuObj.model = spuForm.model.trim();
        detailSpuObj.name = spuForm.name.trim();
        detailSpuObj.owner = spuForm.owner;
        detailSpuObj.coverImage = spuForm.coverImage || '';
        detailSpuObj.remark = String(spuForm.remark || '').trim();
        detailSpuObj.updater = 'Admin';
        detailSpuObj.updatedAt = now;
        drafts.forEach(function (d, idx) {
          if (d.isExisting) {
            var existingRow = products.find(function (p) { return p.id === d.existingId; });
            if (existingRow) {
              Object.assign(existingRow, {
                name: d.name.trim(),
                englishName: d.englishName.trim(),
                unit: d.unit || '台',
                fitType: d.fitType || '普货',
                newness: d.newness,
                salesStatus: d.salesStatus || '新品',
                specialTag: d.specialTag,
                identificationCode: d.identificationCode.trim(),
                barcode: d.identificationCode.trim() || '—',
                lingxingSku: d.lingxingSku.trim(),
                salesPlatforms: (d.salesPlatforms || []).slice(),
                firstProjectDate: d.firstProjectDate || '',
                launchDate: d.launchDate || '',
                ratedPower: String(d.ratedPower || '').trim(),
                voltage: String(d.voltage || '').trim(),
                current: String(d.current || '').trim(),
                frequency: String(d.frequency || '').trim(),
                usageEnv: String(d.usageEnv || '').trim(),
                tempRange: String(d.tempRange || '').trim(),
                ipRating: String(d.ipRating || '').trim(),
                firmwareVersion: String(d.firmwareVersion || '').trim(),
                corePerfParams: String(d.corePerfParams || '').trim(),
                featureConfig: String(d.featureConfig || '').trim(),
                manualFiles: (d.manualFiles || []).map(function (f) { return Object.assign({}, f); }),
                activeSpecFile: d.activeSpecFile ? Object.assign({}, d.activeSpecFile) : null,
                techChanges: (d.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
                certifications: (d.certRows || []).map(function (r) { return Object.assign({}, r); }),
                remark: d.remark.trim(),
                model: detailSpuObj.model,
                owner: detailSpuObj.owner,
                color: (function () { var r = (d.variantRows || []).find(function (x) { return x.attrKey === 'color'; }); return r && r.values.length ? r.values.join(' / ') : (existingRow.color || ''); }()),
                size: (function () { var r = (d.variantRows || []).find(function (x) { return x.attrKey === 'size' || x.attrKey === 'hatSize'; }); return r && r.values.length ? r.values.join(' / ') : (existingRow.size || ''); }()),
                variantRows: (d.variantRows || []).filter(function (x) { return x.attrKey; }).map(function (x) { return { attrKey: x.attrKey, values: x.values.slice() }; }),
                singleLength: d.singleL, singleWidth: d.singleW, singleHeight: d.singleH, singleWeight: d.singleWeight,
                packageLength: d.pkgL, packageWidth: d.pkgW, packageHeight: d.pkgH, packageWeight: d.pkgWeight,
                cartonLength: d.cartonL, cartonWidth: d.cartonW, cartonHeight: d.cartonH, cartonQuantity: d.cartonQty,
                hsCode: d.hsCode.trim(), declarationValue: d.declarationValue, declareNameCn: d.declareCn.trim(), declareNameEn: d.declareEn.trim(), logistics: d.logistics || '普货',
                clearanceFees: d.clearanceRows.slice(), purchaseSuppliers: d.purchaseRows.slice(), materials: d.materialRows.slice(),
                mainImages: d.mainImages.slice(), realImages: d.realImages.slice(),
                supplier: (d.purchaseRows[0] && d.purchaseRows[0].name) || '—',
                proxySupplier: (d.purchaseRows[0] && d.purchaseRows[0].proxySupplier) || '',
                updater: 'Admin', updatedAt: now
              });
              if ((existingRow.auditStatus === '草稿' || existingRow.auditStatus === '已驳回') && targetAuditStatus === '待审核') {
                existingRow.auditStatus = '待审核';
                existingRow.auditRejectReason = '';
                addOperationLog(existingRow, '编辑', '修改资料并重新提交审核', 'Admin', now);
              }
            }
          } else {
            var generatedSku = computeDraftSkuCode(idx);
            var addedRow = {
              id: Date.now() + idx,
              sku: generatedSku,
              relatedSpu: finalSpuCode,
              codeSource: '新规则',
              lingxingSku: d.lingxingSku.trim(),
              barcode: d.identificationCode.trim() || '—',
              identificationCode: d.identificationCode.trim(),
              name: d.name.trim(),
              englishName: d.englishName.trim(),
              productSeries: '',
              newness: d.newness,
              model: detailSpuObj.model,
              brand: detailSpuObj.brand,
              country: d.country,
              color: (function () { var r = (d.variantRows || []).find(function (x) { return x.attrKey === 'color'; }); return r && r.values.length ? r.values.join(' / ') : ''; }()),
              size: (function () { var r = (d.variantRows || []).find(function (x) { return x.attrKey === 'size' || x.attrKey === 'hatSize'; }); return r && r.values.length ? r.values.join(' / ') : ''; }()),
              variantRows: (d.variantRows || []).filter(function (x) { return x.attrKey; }).map(function (x) { return { attrKey: x.attrKey, values: x.values.slice() }; }),
              specialTag: d.specialTag,
              fitType: d.fitType || '普货',
              category1: detailSpuObj.category1,
              category2: detailSpuObj.category2,
              category3: detailSpuObj.category3,
              productType: '单品',
              salesStatus: d.salesStatus || '新品',
              salesPlatforms: (d.salesPlatforms || []).slice(),
              firstProjectDate: d.firstProjectDate || '',
              launchDate: d.launchDate || '',
              ratedPower: String(d.ratedPower || '').trim(),
              voltage: String(d.voltage || '').trim(),
              current: String(d.current || '').trim(),
              frequency: String(d.frequency || '').trim(),
              usageEnv: String(d.usageEnv || '').trim(),
              tempRange: String(d.tempRange || '').trim(),
              ipRating: String(d.ipRating || '').trim(),
              firmwareVersion: String(d.firmwareVersion || '').trim(),
              corePerfParams: String(d.corePerfParams || '').trim(),
              featureConfig: String(d.featureConfig || '').trim(),
              manualFiles: (d.manualFiles || []).map(function (f) { return Object.assign({}, f); }),
              activeSpecFile: d.activeSpecFile ? Object.assign({}, d.activeSpecFile) : null,
              techChanges: (d.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
              certifications: (d.certRows || []).map(function (r) { return Object.assign({}, r); }),
              unit: d.unit || '台',
              owner: detailSpuObj.owner || 'Admin',
              creator: 'Admin',
              updater: 'Admin',
              logistics: d.logistics || '普货',
              hsCode: d.hsCode.trim(), declarationValue: d.declarationValue, declareNameCn: d.declareCn.trim(), declareNameEn: d.declareEn.trim(),
              singleLength: d.singleL, singleWidth: d.singleW, singleHeight: d.singleH, singleWeight: d.singleWeight,
              packageLength: d.pkgL, packageWidth: d.pkgW, packageHeight: d.pkgH, packageWeight: d.pkgWeight,
              cartonLength: d.cartonL, cartonWidth: d.cartonW, cartonHeight: d.cartonH, cartonQuantity: d.cartonQty,
              clearanceFees: d.clearanceRows.slice(), purchaseSuppliers: d.purchaseRows.slice(), materials: d.materialRows.slice(),
              mainImages: d.mainImages.slice(), realImages: d.realImages.slice(),
              supplier: (d.purchaseRows[0] && d.purchaseRows[0].name) || '—',
              proxySupplier: (d.purchaseRows[0] && d.purchaseRows[0].proxySupplier) || '',
              remark: d.remark.trim(),
              pushedEchang: false, pushedLingxing: false, enabled: true,
              auditStatus: saveAuditStatus,
              auditRejectReason: '',
              createdAt: now, updatedAt: now,
              operationLogs: [{ type: '新增', content: (saveAuditStatus === '草稿' ? '保存 SKU 草稿：' : '创建 SKU 并提交审核：') + generatedSku + '（归属 SPU：' + finalSpuCode + '）', operator: 'Admin', time: now }]
            };
            products.unshift(addedRow);
            d.isExisting = true;
            d.existingId = addedRow.id;
            d.existingSku = generatedSku;
          }
        });
        snapshotSpu = Object.assign({}, spuForm);
        snapshotDrafts = cloneDraftList(drafts);
        isReadOnly = true;
        search();
        renderCreateModal();
        toast('已保存 SPU 及 SKU 修改');
        return;
      }
      if (mode === 'new') {
        spuRegistry.unshift({
          code: finalSpuCode,
          name: spuForm.name.trim(),
          brand: spuForm.brand,
          category1: spuForm.category1,
          category2: spuForm.category2,
          category3: spuForm.category3,
          model: spuForm.model.trim(),
          source: '新规则',
          auditStatus: saveAuditStatus,
          owner: spuForm.owner,
          coverImage: spuForm.coverImage || '',
          remark: String(spuForm.remark || '').trim(),
          creator: 'Admin',
          createdAt: now,
          updater: 'Admin',
          updatedAt: now
        });
      } else {
        var existingSpu = spuRegistry.find(function (s) { return s.code === finalSpuCode; });
        if (existingSpu) { existingSpu.updater = 'Admin'; existingSpu.updatedAt = now; }
      }
      var createdCodes = [];
      drafts.forEach(function (d, idx) {
        var generatedSku = computeDraftSkuCode(idx, finalSpuCode);
        createdCodes.push(generatedSku);
        var newRow = {
          id: Date.now() + idx,
          sku: generatedSku,
          relatedSpu: finalSpuCode,
          codeSource: '新规则',
          lingxingSku: d.lingxingSku.trim(),
          barcode: d.identificationCode.trim() || '—',
          identificationCode: d.identificationCode.trim(),
          name: d.name.trim(),
          englishName: d.englishName.trim(),
          productSeries: d.productSeries.trim(),
          newness: d.newness,
          model: spuMeta.model,
          brand: spuMeta.brand,
          country: d.country,
          color: (function () { var r = (d.variantRows || []).find(function (x) { return x.attrKey === 'color'; }); return r && r.values.length ? r.values.join(' / ') : ''; }()),
          size: (function () { var r = (d.variantRows || []).find(function (x) { return x.attrKey === 'size' || x.attrKey === 'hatSize'; }); return r && r.values.length ? r.values.join(' / ') : ''; }()),
          variantRows: (d.variantRows || []).filter(function (x) { return x.attrKey; }).map(function (x) { return { attrKey: x.attrKey, values: x.values.slice() }; }),
          specialTag: d.specialTag,
          fitType: d.fitType || '普货',
          category1: spuMeta.category1,
          category2: spuMeta.category2,
          category3: spuMeta.category3,
          productType: '单品',
          salesStatus: d.salesStatus || '新品',
          salesPlatforms: (d.salesPlatforms || []).slice(),
          firstProjectDate: d.firstProjectDate || '',
          launchDate: d.launchDate || '',
          ratedPower: String(d.ratedPower || '').trim(),
          voltage: String(d.voltage || '').trim(),
          current: String(d.current || '').trim(),
          frequency: String(d.frequency || '').trim(),
          usageEnv: String(d.usageEnv || '').trim(),
          tempRange: String(d.tempRange || '').trim(),
          ipRating: String(d.ipRating || '').trim(),
          firmwareVersion: String(d.firmwareVersion || '').trim(),
          corePerfParams: String(d.corePerfParams || '').trim(),
          featureConfig: String(d.featureConfig || '').trim(),
          manualFiles: (d.manualFiles || []).map(function (f) { return Object.assign({}, f); }),
          activeSpecFile: d.activeSpecFile ? Object.assign({}, d.activeSpecFile) : null,
          techChanges: (d.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
          certifications: (d.certRows || []).map(function (r) { return Object.assign({}, r); }),
          unit: d.unit || '台',
          owner: d.owner || spuMeta.owner || 'Admin',
          creator: 'Admin',
          updater: 'Admin',
          logistics: d.logistics || '普货',
          hsCode: d.hsCode.trim(),
          declarationValue: d.declarationValue,
          declareNameCn: d.declareCn.trim(),
          declareNameEn: d.declareEn.trim(),
          singleLength: d.singleL, singleWidth: d.singleW, singleHeight: d.singleH, singleWeight: d.singleWeight,
          packageLength: d.pkgL, packageWidth: d.pkgW, packageHeight: d.pkgH, packageWeight: d.pkgWeight,
          cartonLength: d.cartonL, cartonWidth: d.cartonW, cartonHeight: d.cartonH, cartonQuantity: d.cartonQty,
          clearanceFees: d.clearanceRows.slice(),
          purchaseSuppliers: d.purchaseRows.slice(),
          materials: d.materialRows.slice(),
          mainImages: d.mainImages.slice(),
          realImages: d.realImages.slice(),
          supplier: (d.purchaseRows[0] && d.purchaseRows[0].name) || '—',
          proxySupplier: (d.purchaseRows[0] && d.purchaseRows[0].proxySupplier) || '',
          remark: d.remark.trim(),
          pushedEchang: false,
          pushedLingxing: false,
          enabled: true,
          auditStatus: saveAuditStatus,
          auditRejectReason: '',
          createdAt: now,
          updatedAt: now,
          operationLogs: [{ type: '新增', content: (saveAuditStatus === '草稿' ? '保存 SKU 草稿：' : '创建 SKU 并提交审核：') + generatedSku + '（归属 SPU：' + finalSpuCode + '）', operator: 'Admin', time: now }]
        };
        products.unshift(newRow);
      });
      expandedSpus.add(finalSpuCode);
      filtered = products.slice();
      mask.remove();
      render();
      toast(saveAuditStatus === '草稿'
        ? (mode === 'new' ? ('已保存草稿：SPU ' + finalSpuCode + ' 及 ' + createdCodes.length + ' 个 SKU') : ('已保存 ' + createdCodes.length + ' 个 SKU 草稿'))
        : (mode === 'new' ? ('已创建 SPU ' + finalSpuCode + ' 及 ' + createdCodes.length + ' 个 SKU 并提交审核') : ('已在 ' + finalSpuCode + ' 下新增 ' + createdCodes.length + ' 个 SKU 并提交审核')));
    }

    mask.addEventListener('change', function (e) {
      var spuField = e.target.getAttribute('data-spu-f');
      if (spuField) {
        spuForm[spuField] = e.target.value;
        delete step1Errors[spuField];
        errorMsg = '';
        if (e.target.tagName === 'SELECT') {
          if (spuField === 'category1' || spuField === 'category2') syncCategoryChildren(spuField);
          renderCreateModal();
        }
        return;
      }
      if (e.target.matches('[data-spu-cover-file]')) {
        var coverFile = e.target.files && e.target.files[0];
        if (coverFile) {
          spuForm.coverImage = URL.createObjectURL(coverFile);
          renderCreateModal();
        }
        return;
      }
      if (e.target.matches('[data-spu-select]')) {
        selectedSpuCode = e.target.value;
        var sp = spuRegistry.find(function (s) { return s.code === selectedSpuCode; });
        if (sp && drafts.length === 1 && !drafts[0].name) {
          drafts[0].name = (sp.name || '') + (drafts[0].country === 'US' ? '（美规）' : '');
          drafts[0].owner = sp.owner || 'Admin';
        }
        errorMsg = '';
        renderCreateModal();
        return;
      }
      if (e.target.matches('[data-plat-check]')) {
        var dPlat = activeDraft();
        if (!Array.isArray(dPlat.salesPlatforms)) dPlat.salesPlatforms = [];
        var pv = e.target.value;
        var posP = dPlat.salesPlatforms.indexOf(pv);
        if (e.target.checked && posP === -1) dPlat.salesPlatforms.push(pv);
        if (!e.target.checked && posP > -1) dPlat.salesPlatforms.splice(posP, 1);
        renderCreateModal();
        return;
      }
      var tcIdx = e.target.getAttribute('data-tc-idx');
      if (tcIdx !== null) {
        activeDraft().techChangeRows[Number(tcIdx)][e.target.getAttribute('data-tc-f')] = e.target.value;
        return;
      }
      var certIdx = e.target.getAttribute('data-cert-idx');
      if (certIdx !== null) {
        var cField = e.target.getAttribute('data-cert-f');
        activeDraft().certRows[Number(certIdx)][cField] = e.target.value;
        if (cField === 'status') renderCreateModal();
        return;
      }
      var crIdx = e.target.getAttribute('data-cr-idx');
      if (crIdx !== null) {
        activeDraft().clearanceRows[Number(crIdx)][e.target.getAttribute('data-cr-f')] = e.target.value;
        return;
      }
      var prIdx = e.target.getAttribute('data-pr-idx');
      if (prIdx !== null) {
        var prRow = activeDraft().purchaseRows[Number(prIdx)];
        var pf = e.target.getAttribute('data-pr-f');
        prRow[pf] = e.target.value;
        if (pf === 'name') {
          var sm = findSupplierMeta(e.target.value);
          prRow.code = sm ? sm.code : '';
          prRow.buyer = sm ? sm.buyer : '';
          renderCreateModal();
        }
        return;
      }
      var mrIdx = e.target.getAttribute('data-mr-idx');
      if (mrIdx !== null) {
        var mrRow = activeDraft().materialRows[Number(mrIdx)];
        var mf = e.target.getAttribute('data-mr-f');
        mrRow[mf] = e.target.value;
        if (mf === 'sku') {
          var foundMat = createMaterialCatalog.find(function (m) { return m.sku === e.target.value; });
          mrRow.name = foundMat ? foundMat.name : '';
          mrRow.cost = foundMat ? foundMat.cost : '';
          renderCreateModal();
        }
        return;
      }
      if (e.target.matches('[data-manual-file]')) {
        var dM = activeDraft();
        if (!Array.isArray(dM.manualFiles)) dM.manualFiles = [];
        var todayM = new Date().toISOString().slice(0, 10);
        var addedM = 0;
        Array.prototype.forEach.call(e.target.files || [], function (file) {
          if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') { toast('仅支持上传 PDF 格式文件', 'warning'); return; }
          if (file.size > 20 * 1024 * 1024) { toast(file.name + ' 超过 20MB 限制', 'warning'); return; }
          dM.manualFiles.push({ name: file.name, sizeText: formatFileSize(file.size), uploadedAt: todayM, url: URL.createObjectURL(file) });
          addedM += 1;
        });
        if (addedM) { renderCreateModal(); toast('已上传 ' + addedM + ' 份产品说明书 PDF'); }
        return;
      }
      if (e.target.matches('[data-spec-file]')) {
        var sf = e.target.files && e.target.files[0];
        if (!sf) return;
        if (!/\.pdf$/i.test(sf.name) && sf.type !== 'application/pdf') { toast('仅支持上传 PDF 格式文件', 'warning'); return; }
        if (sf.size > 20 * 1024 * 1024) { toast(sf.name + ' 超过 20MB 限制', 'warning'); return; }
        activeDraft().activeSpecFile = { name: sf.name, sizeText: formatFileSize(sf.size), uploadedAt: new Date().toISOString().slice(0, 10), url: URL.createObjectURL(sf) };
        renderCreateModal();
        toast('已上传当前有效规格书：' + sf.name);
        return;
      }
      if (e.target.matches('[data-create-img-file]')) {
        var dImg = activeDraft();
        var bucket = dImg.mediaTab === 'physical' ? dImg.realImages : dImg.mainImages;
        Array.prototype.forEach.call(e.target.files || [], function (file) {
          bucket.push({ name: file.name, src: URL.createObjectURL(file) });
        });
        renderCreateModal();
        return;
      }
      var skuField = e.target.getAttribute('data-sku-f');
      if (skuField) {
        var d = activeDraft();
        d[skuField] = e.target.value;
        if (step2Errors[d.uid] && e.target.value) {
          delete step2Errors[d.uid][skuField];
          if (!Object.keys(step2Errors[d.uid]).length) delete step2Errors[d.uid];
          e.target.classList.remove('is-error');
          var csWrap = e.target.nextElementSibling;
          if (csWrap && csWrap.classList.contains('custom-select')) csWrap.classList.remove('is-error');
        }
        errorMsg = '';
        if (skuField === 'country' || skuField === 'unit' || skuField === 'fitType') renderCreateModal();
        return;
      }
      var varAttrIdx = e.target.getAttribute('data-var-attr-idx');
      if (varAttrIdx !== null) {
        var vr = activeDraft().variantRows[Number(varAttrIdx)];
        if (vr) {
          vr.attrKey = e.target.value;
          vr.values = [];
          openVariantIdx = e.target.value ? Number(varAttrIdx) : -1;
          renderCreateModal();
        }
        return;
      }
      var varValIdx = e.target.getAttribute('data-var-val-check');
      if (varValIdx !== null) {
        var vr2 = activeDraft().variantRows[Number(varValIdx)];
        if (vr2) {
          var vStr = e.target.value;
          var pos = vr2.values.indexOf(vStr);
          if (e.target.checked && pos === -1) vr2.values.push(vStr);
          if (!e.target.checked && pos > -1) vr2.values.splice(pos, 1);
          renderCreateModal();
        }
        return;
      }
      var attrKey = e.target.getAttribute('data-sku-attr');
      if (attrKey) {
        activeDraft().attrs[attrKey] = e.target.value;
      }
    });
    mask.addEventListener('input', function (e) {
      if (e.target.matches('[data-v2-multi-filter]')) {
        var panel = e.target.closest('.v2-var-panel');
        if (!panel) return;
        var q = String(e.target.value || '').trim().toLowerCase();
        var shown = 0;
        panel.querySelectorAll('[data-v2-multi-opt]').forEach(function (lbl) {
          var ok = !q || String(lbl.getAttribute('data-v2-multi-opt') || '').indexOf(q) > -1;
          lbl.hidden = !ok;
          if (ok) shown += 1;
        });
        var emp = panel.querySelector('[data-v2-multi-empty]');
        if (emp) emp.hidden = shown > 0;
        return;
      }
      var spuField = e.target.getAttribute('data-spu-f');
      if (spuField) {
        spuForm[spuField] = e.target.value;
        if (String(e.target.value || '').trim()) {
          delete step1Errors[spuField];
          e.target.classList.remove('is-error');
        }
        if (spuField === 'model' || spuField === 'name') {
          var dedupBox = mask.querySelector('[data-spu-dedup]');
          if (dedupBox) dedupBox.innerHTML = renderDedupListHtml();
        }
        return;
      }
      var tcIdxIn = e.target.getAttribute('data-tc-idx');
      if (tcIdxIn !== null) { activeDraft().techChangeRows[Number(tcIdxIn)][e.target.getAttribute('data-tc-f')] = e.target.value; return; }
      var certIdxIn = e.target.getAttribute('data-cert-idx');
      if (certIdxIn !== null) { activeDraft().certRows[Number(certIdxIn)][e.target.getAttribute('data-cert-f')] = e.target.value; return; }
      var crIdx = e.target.getAttribute('data-cr-idx');
      if (crIdx !== null) { activeDraft().clearanceRows[Number(crIdx)][e.target.getAttribute('data-cr-f')] = e.target.value; return; }
      var prIdx = e.target.getAttribute('data-pr-idx');
      if (prIdx !== null) { activeDraft().purchaseRows[Number(prIdx)][e.target.getAttribute('data-pr-f')] = e.target.value; return; }
      var mrIdx = e.target.getAttribute('data-mr-idx');
      if (mrIdx !== null) {
        var mf = e.target.getAttribute('data-mr-f');
        activeDraft().materialRows[Number(mrIdx)][mf] = e.target.value;
        if (mf === 'ratio') {
          var tEl2 = mask.querySelector('[data-anchor-sec="materials"] tfoot b');
          if (tEl2) tEl2.textContent = activeDraft().materialRows.reduce(function (s, m) { return s + ((Number(m.cost) || 0) * (Number(m.ratio) || 0) / 100); }, 0).toFixed(4);
        }
        return;
      }
      var skuField = e.target.getAttribute('data-sku-f');
      if (skuField) {
        var d = activeDraft();
        d[skuField] = e.target.value;
        if (skuField === 'name') {
          var t = String(e.target.value || '').trim();
          if (t && step2Errors[d.uid] && step2Errors[d.uid].name) {
            delete step2Errors[d.uid].name;
            if (!Object.keys(step2Errors[d.uid]).length) delete step2Errors[d.uid];
            e.target.classList.remove('is-error');
          }
          var st = draftStatusInfo(d);
          var hasErr = Boolean(step2Errors[d.uid] && Object.keys(step2Errors[d.uid]).length);
          var cardNode = mask.querySelector('[data-draft-pick="' + d.uid + '"]');
          if (cardNode) cardNode.classList.toggle('is-error', hasErr);
          var titleNode = mask.querySelector('[data-draft-title="' + d.uid + '"]');
          if (titleNode) { titleNode.textContent = t || '未填写品名'; titleNode.classList.toggle('is-placeholder', !t); }
          var dotNode = mask.querySelector('[data-draft-dot="' + d.uid + '"]');
          if (dotNode) { dotNode.className = 'v2-side-status-dot ' + (hasErr ? 'is-error' : (st.ready ? 'is-ready' : 'is-pending')); dotNode.title = hasErr ? '存在未填写的必填项' : st.text; }
          var readyNode = mask.querySelector('[data-ready-count]');
          if (readyNode) { readyNode.textContent = drafts.filter(isDraftReady).length + '/' + drafts.length; }
        }
      }
    });
    mask.addEventListener('dragover', function (e) {
      var dz = e.target.closest('[data-create-img-drop], [data-manual-drop], [data-spec-drop]');
      if (!dz || isReadOnly) return;
      e.preventDefault();
      dz.classList.add('is-dragover');
    });
    mask.addEventListener('dragleave', function (e) {
      var dz = e.target.closest('[data-create-img-drop], [data-manual-drop], [data-spec-drop]');
      if (dz) dz.classList.remove('is-dragover');
    });
    mask.addEventListener('drop', function (e) {
      var mDz = e.target.closest('[data-manual-drop]');
      if (mDz && !isReadOnly) {
        e.preventDefault();
        mDz.classList.remove('is-dragover');
        var dMd = activeDraft();
        if (!Array.isArray(dMd.manualFiles)) dMd.manualFiles = [];
        var todayMd = new Date().toISOString().slice(0, 10);
        var addedMd = 0;
        Array.prototype.forEach.call((e.dataTransfer && e.dataTransfer.files) || [], function (file) {
          if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') return;
          dMd.manualFiles.push({ name: file.name, sizeText: formatFileSize(file.size), uploadedAt: todayMd, url: URL.createObjectURL(file) });
          addedMd += 1;
        });
        if (addedMd) { renderCreateModal(); toast('已上传 ' + addedMd + ' 份产品说明书 PDF'); }
        else toast('请拖入 PDF 格式文件', 'warning');
        return;
      }
      var sDz = e.target.closest('[data-spec-drop]');
      if (sDz && !isReadOnly) {
        e.preventDefault();
        sDz.classList.remove('is-dragover');
        var sfDrop = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (!sfDrop || (!/\.pdf$/i.test(sfDrop.name) && sfDrop.type !== 'application/pdf')) { toast('请拖入 PDF 格式文件', 'warning'); return; }
        activeDraft().activeSpecFile = { name: sfDrop.name, sizeText: formatFileSize(sfDrop.size), uploadedAt: new Date().toISOString().slice(0, 10), url: URL.createObjectURL(sfDrop) };
        renderCreateModal();
        toast('已上传当前有效规格书：' + sfDrop.name);
        return;
      }
      var dz = e.target.closest('[data-create-img-drop]');
      if (!dz || isReadOnly) return;
      e.preventDefault();
      dz.classList.remove('is-dragover');
      var dImg = activeDraft();
      var bucket = dImg.mediaTab === 'physical' ? dImg.realImages : dImg.mainImages;
      Array.prototype.forEach.call((e.dataTransfer && e.dataTransfer.files) || [], function (file) {
        if (!/^image\//.test(file.type) || bucket.length >= 30) return;
        bucket.push({ name: file.name, src: URL.createObjectURL(file) });
      });
      renderCreateModal();
    });
    mask.addEventListener('click', function (e) {
      if (e.target === mask) { if (isReadOnly) mask.remove(); return; }
      if (e.target.closest('[data-create-close]')) { mask.remove(); return; }
      var detailTabBtn = e.target.closest('[data-detail-tab]');
      if (detailTabBtn) {
        step = Number(detailTabBtn.getAttribute('data-detail-tab')) || 1;
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-detail-edit]')) {
        snapshotSpu = Object.assign({}, spuForm);
        snapshotDrafts = cloneDraftList(drafts);
        isReadOnly = false;
        errorMsg = '';
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-detail-cancel]')) {
        spuForm = Object.assign({}, snapshotSpu);
        drafts = cloneDraftList(snapshotDrafts);
        activeDraftUid = drafts[0] ? drafts[0].uid : '';
        step1Errors = {};
        step2Errors = {};
        errorMsg = '';
        isReadOnly = true;
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-mcas-clear]')) {
        e.stopPropagation();
        spuForm.category1 = spuForm.category2 = spuForm.category3 = '';
        modalCasDraft = { l1: '', l2: '', l3: '' };
        modalCasOpen = false;
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-mcas-trigger]')) {
        e.stopPropagation();
        modalCasOpen = !modalCasOpen;
        if (modalCasOpen) modalCasDraft = { l1: spuForm.category1, l2: spuForm.category2, l3: spuForm.category3 };
        renderCreateModal();
        return;
      }
      var mc1 = e.target.closest('[data-mcas-l1]');
      if (mc1) { modalCasDraft = { l1: mc1.getAttribute('data-mcas-l1'), l2: '', l3: '' }; renderCreateModal(); return; }
      var mc2 = e.target.closest('[data-mcas-l2]');
      if (mc2) { modalCasDraft.l2 = mc2.getAttribute('data-mcas-l2'); modalCasDraft.l3 = ''; renderCreateModal(); return; }
      var mc3 = e.target.closest('[data-mcas-l3]');
      if (mc3) {
        spuForm.category1 = modalCasDraft.l1;
        spuForm.category2 = modalCasDraft.l2;
        spuForm.category3 = mc3.getAttribute('data-mcas-l3');
        delete step1Errors.category;
        modalCasOpen = false;
        errorMsg = '';
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-mcas-reset]')) {
        spuForm.category1 = spuForm.category2 = spuForm.category3 = '';
        modalCasDraft = { l1: '', l2: '', l3: '' };
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-mcas-confirm]')) {
        if (!modalCasDraft.l1 || !modalCasDraft.l2) { toast('请至少选择至二级类目'); return; }
        spuForm.category1 = modalCasDraft.l1;
        spuForm.category2 = modalCasDraft.l2;
        spuForm.category3 = modalCasDraft.l3;
        delete step1Errors.category;
        modalCasOpen = false;
        errorMsg = '';
        renderCreateModal();
        return;
      }
      if (modalCasOpen && !e.target.closest('.v2-modal-cascader')) {
        modalCasOpen = false;
        renderCreateModal();
      }
      var clearCoverBtn = e.target.closest('[data-spu-cover-clear]');
      if (clearCoverBtn) {
        e.stopPropagation();
        spuForm.coverImage = '';
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-spu-cover-pick]')) {
        var coverInput = mask.querySelector('[data-spu-cover-file]');
        if (coverInput) coverInput.click();
        return;
      }
      var switchExistingBtn = e.target.closest('[data-switch-existing-spu]');
      if (switchExistingBtn) {
        var targetCode = switchExistingBtn.getAttribute('data-switch-existing-spu');
        var foundSpu = spuRegistry.find(function (s) { return s.code === targetCode; });
        if (foundSpu) {
          mode = 'existing';
          lockSpu = true;
          selectedSpuCode = foundSpu.code;
          drafts.forEach(function (d) { d.owner = foundSpu.owner || 'Admin'; });
          step = 2;
          errorMsg = '';
          renderCreateModal();
          toast('已切换至已有 SPU：' + foundSpu.code + '，直接新增 SKU');
        }
        return;
      }
      if (e.target.closest('[data-step-next]')) {
        if (!validateStep1()) { renderCreateModal(); return; }
        var meta = currentSpuMeta();
        drafts.forEach(function (d) { d.owner = meta.owner || 'Admin'; });
        step = 2;
        errorMsg = '';
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-step-prev]') || e.target.closest('[data-step-goto="1"]')) {
        if (lockSpu) return;
        step = 1;
        errorMsg = '';
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-var-add]')) {
        if (isReadOnly) return;
        activeDraft().variantRows.push({ attrKey: '', values: [] });
        openVariantIdx = -1;
        renderCreateModal();
        return;
      }
      var varRm = e.target.closest('[data-var-remove]');
      if (varRm) {
        if (isReadOnly) return;
        var rmIdx = Number(varRm.getAttribute('data-var-remove'));
        var vList = activeDraft().variantRows;
        if (vList.length <= 1) { vList[0] = { attrKey: '', values: [] }; }
        else { vList.splice(rmIdx, 1); }
        openVariantIdx = -1;
        renderCreateModal();
        return;
      }
      var varChipRm = e.target.closest('[data-var-chip-rm]');
      if (varChipRm) {
        e.stopPropagation();
        if (isReadOnly) return;
        var cIdx = Number(varChipRm.getAttribute('data-var-chip-rm'));
        var cVal = varChipRm.getAttribute('data-var-val');
        var vrTarget = activeDraft().variantRows[cIdx];
        if (vrTarget) {
          vrTarget.values = vrTarget.values.filter(function (x) { return x !== cVal; });
          renderCreateModal();
        }
        return;
      }
      var varTrig = e.target.closest('[data-var-trigger]');
      if (varTrig) {
        e.stopPropagation();
        if (isReadOnly) return;
        var tIdx = Number(varTrig.getAttribute('data-var-trigger'));
        var vrT = activeDraft().variantRows[tIdx];
        if (!vrT || !vrT.attrKey) return;
        openVariantIdx = openVariantIdx === tIdx ? -1 : tIdx;
        renderCreateModal();
        return;
      }
      if (openVariantIdx > -1 && !e.target.closest('.v2-var-multi')) {
        openVariantIdx = -1;
        renderCreateModal();
      }
      var platRm = e.target.closest('[data-plat-rm]');
      if (platRm) {
        e.stopPropagation();
        if (isReadOnly) return;
        var rmPl = platRm.getAttribute('data-plat-rm');
        var dPl = activeDraft();
        dPl.salesPlatforms = (dPl.salesPlatforms || []).filter(function (x) { return x !== rmPl; });
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-plat-trigger]')) {
        e.stopPropagation();
        if (isReadOnly) return;
        skuPlatformOpen = !skuPlatformOpen;
        renderCreateModal();
        return;
      }
      if (skuPlatformOpen && !e.target.closest('.v2-plat-multi')) {
        skuPlatformOpen = false;
        renderCreateModal();
      }
      if (e.target.closest('[data-manual-pick]')) {
        if (isReadOnly) return;
        var mfInp = mask.querySelector('[data-manual-file]');
        if (mfInp) mfInp.click();
        return;
      }
      var mPrev = e.target.closest('[data-manual-preview]');
      if (mPrev) {
        var fP = (activeDraft().manualFiles || [])[Number(mPrev.getAttribute('data-manual-preview'))];
        if (fP) openPdfPreviewModal(fP);
        return;
      }
      var mDl = e.target.closest('[data-manual-download]');
      if (mDl) {
        var fD = (activeDraft().manualFiles || [])[Number(mDl.getAttribute('data-manual-download'))];
        if (fD) {
          if (fD.url) { var a1 = document.createElement('a'); a1.href = fD.url; a1.download = fD.name; a1.click(); }
          toast('已开始下载：' + fD.name);
        }
        return;
      }
      var mDel = e.target.closest('[data-manual-del]');
      if (mDel && !isReadOnly) {
        activeDraft().manualFiles.splice(Number(mDel.getAttribute('data-manual-del')), 1);
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-spec-pick]')) {
        if (isReadOnly) return;
        var sfInp = mask.querySelector('[data-spec-file]');
        if (sfInp) sfInp.click();
        return;
      }
      if (e.target.closest('[data-spec-preview]')) {
        if (activeDraft().activeSpecFile) openPdfPreviewModal(activeDraft().activeSpecFile);
        return;
      }
      if (e.target.closest('[data-spec-download]')) {
        var spD = activeDraft().activeSpecFile;
        if (spD) {
          if (spD.url) { var a2 = document.createElement('a'); a2.href = spD.url; a2.download = spD.name; a2.click(); }
          toast('已开始下载：' + spD.name);
        }
        return;
      }
      if (e.target.closest('[data-spec-del]') && !isReadOnly) {
        activeDraft().activeSpecFile = null;
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-tc-add]')) {
        if (isReadOnly) return;
        var dTc = activeDraft();
        if (!Array.isArray(dTc.techChangeRows)) dTc.techChangeRows = [];
        dTc.techChangeRows.push({ date: new Date().toISOString().slice(0, 10), version: '', content: '' });
        renderCreateModal();
        return;
      }
      var tcRem = e.target.closest('[data-tc-remove]');
      if (tcRem) {
        if (isReadOnly) return;
        activeDraft().techChangeRows.splice(Number(tcRem.getAttribute('data-tc-remove')), 1);
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-cert-add]')) {
        if (isReadOnly) return;
        var dCert = activeDraft();
        if (!Array.isArray(dCert.certRows)) dCert.certRows = [];
        dCert.certRows.push({ type: '', certNo: '', holder: '', applyDate: '', validUntil: '', renewDate: '', status: '有效' });
        renderCreateModal();
        return;
      }
      var certRem = e.target.closest('[data-cert-remove]');
      if (certRem) {
        if (isReadOnly) return;
        activeDraft().certRows.splice(Number(certRem.getAttribute('data-cert-remove')), 1);
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-cr-add]')) { activeDraft().clearanceRows.push({ country: '', hsCode: '', unitPrice: '', currency: 'CNY', taxRate: '', remark: '' }); renderCreateModal(); return; }
      var crRem = e.target.closest('[data-cr-remove]');
      if (crRem) { activeDraft().clearanceRows.splice(Number(crRem.getAttribute('data-cr-remove')), 1); renderCreateModal(); return; }
      if (e.target.closest('[data-pr-add]')) { activeDraft().purchaseRows.push({ code: '', name: '', proxySupplier: '', partNo: '', cycle: '', moq: '', buyer: '' }); renderCreateModal(); return; }
      var prDef = e.target.closest('[data-pr-default]');
      if (prDef) { var idxP = Number(prDef.getAttribute('data-pr-default')); var pArr = activeDraft().purchaseRows; if (idxP > 0) { var mv = pArr.splice(idxP, 1)[0]; pArr.unshift(mv); renderCreateModal(); } return; }
      var prRem = e.target.closest('[data-pr-remove]');
      if (prRem) { var pArr2 = activeDraft().purchaseRows; if (pArr2.length > 1) { pArr2.splice(Number(prRem.getAttribute('data-pr-remove')), 1); renderCreateModal(); } return; }
      if (e.target.closest('[data-mr-add]')) { activeDraft().materialRows.push({ sku: '', name: '', cost: '', ratio: '100', remark: '' }); renderCreateModal(); return; }
      var mrRem = e.target.closest('[data-mr-remove]');
      if (mrRem) { activeDraft().materialRows.splice(Number(mrRem.getAttribute('data-mr-remove')), 1); renderCreateModal(); return; }
      var mTab = e.target.closest('[data-create-media-tab]');
      if (mTab) { activeDraft().mediaTab = mTab.getAttribute('data-create-media-tab'); renderCreateModal(); return; }
      var crPrev = e.target.closest('[data-create-img-preview]');
      if (crPrev) {
        var dP = activeDraft();
        var bP = dP.mediaTab === 'physical' ? dP.realImages : dP.mainImages;
        var imP = bP[Number(crPrev.getAttribute('data-create-img-preview'))];
        if (imP) openImageLightbox(imP.src, imP.name);
        return;
      }
      var crCov = e.target.closest('[data-create-img-cover]');
      if (crCov && !isReadOnly) {
        var dC = activeDraft();
        var idxCv = Number(crCov.getAttribute('data-create-img-cover'));
        if (idxCv > 0 && idxCv < dC.mainImages.length) {
          var mvC = dC.mainImages.splice(idxCv, 1)[0];
          dC.mainImages.unshift(mvC);
          renderCreateModal();
        }
        return;
      }
      var crDel = e.target.closest('[data-create-img-del]');
      if (crDel && !isReadOnly) {
        var dDl = activeDraft();
        var bDl = dDl.mediaTab === 'physical' ? dDl.realImages : dDl.mainImages;
        bDl.splice(Number(crDel.getAttribute('data-create-img-del')), 1);
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-create-img-local]')) { if (isReadOnly) return; var fi = mask.querySelector('[data-create-img-file]'); if (fi) fi.click(); return; }
      var copyBtn = e.target.closest('[data-draft-copy]');
      if (copyBtn) {
        e.stopPropagation();
        var cpUid = copyBtn.getAttribute('data-draft-copy');
        var cpIdx = drafts.findIndex(function (d) { return d.uid === cpUid; });
        var srcD = drafts[cpIdx];
        if (!srcD) return;
        var cloned = Object.assign({}, srcD, {
          uid: 'd' + (draftSeq++),
          isExisting: false,
          existingId: null,
          existingSku: '',
          identificationCode: '',
          lingxingSku: '',
          salesPlatforms: (srcD.salesPlatforms || []).slice(),
          attrs: Object.assign({}, srcD.attrs),
          variantRows: (srcD.variantRows || []).map(function (vr) { return { attrKey: vr.attrKey || '', values: (vr.values || []).slice() }; }),
          manualFiles: (srcD.manualFiles || []).map(function (f) { return Object.assign({}, f); }),
          activeSpecFile: srcD.activeSpecFile ? Object.assign({}, srcD.activeSpecFile) : null,
          techChangeRows: (srcD.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
          certRows: (srcD.certRows || []).map(function (r) { return Object.assign({}, r); }),
          clearanceRows: srcD.clearanceRows.map(function (r) { return Object.assign({}, r); }),
          purchaseRows: srcD.purchaseRows.map(function (r) { return Object.assign({}, r); }),
          materialRows: srcD.materialRows.map(function (r) { return Object.assign({}, r); }),
          mainImages: srcD.mainImages.slice(),
          realImages: srcD.realImages.slice()
        });
        drafts.splice(cpIdx + 1, 0, cloned);
        activeDraftUid = cloned.uid;
        activeSkuTab = 'basic';
        errorMsg = '';
        renderCreateModal();
        toast('已复制为新 SKU 草稿');
        return;
      }
      var remBtn = e.target.closest('[data-draft-remove]');
      if (remBtn) {
        e.stopPropagation();
        if (drafts.length <= 1) return;
        var remUid = remBtn.getAttribute('data-draft-remove');
        drafts = drafts.filter(function (d) { return d.uid !== remUid; });
        if (activeDraftUid === remUid) activeDraftUid = drafts[0].uid;
        errorMsg = '';
        renderCreateModal();
        return;
      }
      var pickPill = e.target.closest('[data-draft-pick]');
      if (pickPill) {
        activeDraftUid = pickPill.getAttribute('data-draft-pick');
        openVariantIdx = -1;
        skuPlatformOpen = false;
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-draft-add]')) {
        var spuMeta = currentSpuMeta();
        var nd = createEmptyDraft(spuMeta.owner);
        drafts.push(nd);
        activeDraftUid = nd.uid;
        activeSkuTab = 'basic';
        errorMsg = '';
        renderCreateModal();
        return;
      }
      var anchorBtn = e.target.closest('[data-anchor-jump]');
      if (anchorBtn) {
        var targetKey = anchorBtn.getAttribute('data-anchor-jump');
        activeSkuTab = targetKey;
        skuAnchorLockUntil = Date.now() + 500;
        mask.querySelectorAll('[data-anchor-jump]').forEach(function (btn) {
          btn.classList.toggle('is-active', btn.getAttribute('data-anchor-jump') === targetKey);
        });
        var secEl = mask.querySelector('[data-anchor-sec="' + targetKey + '"]');
        if (secEl) secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      var saveBtn = e.target.closest('[data-create-save]');
      if (saveBtn) {
        handleSave(saveBtn.getAttribute('data-create-save') || '待审核');
      }
    });
    renderCreateModal();
  }

  var addProductBtn = document.querySelector('#addProductButton');
  if (addProductBtn) addProductBtn.addEventListener('click', function () { openUnifiedCreateModal({ mode: 'new' }); });
  var addComboBtn = document.querySelector('#addComboButton');
  if (addComboBtn) addComboBtn.addEventListener('click', openComboCreateModal);
  var auditToolbarBtn = document.querySelector('#auditButton');
  if (auditToolbarBtn) auditToolbarBtn.addEventListener('click', function () {
    var chosen = products.filter(function (row) { return selected.has(row.id); });
    if (!chosen.length) { toast('请先勾选需要审核的 SKU'); return; }
    var invalid = chosen.filter(function (row) { return getRowAuditStatus(row) !== '待审核'; });
    if (invalid.length) { toast('仅「待审核」状态的 SKU 可进行审核，请取消勾选非待审核项'); return; }
    openAuditDialog(chosen, '已选择 ' + chosen.length + ' 个待审核 SKU');
  });
  var submitAuditToolbarBtn = document.querySelector('#submitAuditButton');
  if (submitAuditToolbarBtn) submitAuditToolbarBtn.addEventListener('click', function () {
    var chosen = products.filter(function (row) { return selected.has(row.id); });
    if (!chosen.length) { toast('请先勾选需要提交审核的 SKU'); return; }
    var invalid = chosen.filter(function (row) { var st = getRowAuditStatus(row); return st !== '草稿' && st !== '已驳回'; });
    if (invalid.length) { toast('仅「草稿」或「已驳回」状态的 SKU 可提交审核'); return; }
    submitRowsForAudit(chosen, '已提交 ' + chosen.length + ' 个 SKU');
  });
  var importProductBtn = document.querySelector('#importProductButton');
  if (importProductBtn) importProductBtn.addEventListener('click', function () {
    if (!window.UIKit || typeof window.UIKit.openImportDialog !== 'function') { toast('导入组件未加载'); return; }
    window.UIKit.openImportDialog({
      title: '批量导入产品',
      templateName: '产品资料批量导入模板.xlsx',
      accepted: '.xlsx',
      intro: '请按模板填写单品/组合品基础信息、类目、品牌、国家与独立属性；支持 .xlsx 文件，单次仅导入一个文件。导入新建的产品将自动进入「待审核」状态。',
      onDownloadTemplate: function () { toast('已下载模板：产品资料批量导入模板.xlsx'); },
      onConfirm: function (file) { toast('已导入 ' + (file && file.name ? file.name : '产品模板.xlsx') + '，新建产品已自动进入「待审核」'); }
    });
  });
  document.querySelector('#batchButton').addEventListener('click', openBatch);
  document.querySelector('#exportButton').addEventListener('click', function () {
    if (!window.GlobalExportWorkbench) { toast('导出组件未加载，请刷新页面重试'); return; }
    window.GlobalExportWorkbench.createTask({ taskType: '产品资料导出', templateName: '产品资料导出', fileType: 'xlsx' });
  });
  (function () {
    var trigger = document.querySelector('#pushButton'), menu = document.querySelector('#pushMenuPanel'), wrap = trigger.closest('.push-menu');
    function closeMenu() { menu.hidden = true; trigger.setAttribute('aria-expanded', 'false'); wrap.classList.remove('is-open'); }
    trigger.addEventListener('click', function (event) { event.stopPropagation(); var shouldOpen = menu.hidden; menu.hidden = !shouldOpen; trigger.setAttribute('aria-expanded', String(shouldOpen)); wrap.classList.toggle('is-open', shouldOpen); });
    menu.addEventListener('click', function (event) { var item = event.target.closest('[data-push-target]'); if (!item) return; closeMenu(); createSyncTask(item.dataset.pushTarget); });
    document.addEventListener('click', function (event) { if (!event.target.closest('.push-menu')) closeMenu(); });
  }());
  var pendingAuditPillBtn = document.querySelector('#pendingAuditPill');
  if (pendingAuditPillBtn) pendingAuditPillBtn.addEventListener('click', function () {
    var filterEl = document.querySelector('#auditStatusFilter');
    if (!filterEl) return;
    filterEl.value = filterEl.value === '待审核' ? '' : '待审核';
    filterEl.dispatchEvent(new Event('change', { bubbles: true }));
    search();
  });
  var colConfigBtn = document.querySelector('#openColumnConfig');
  if (colConfigBtn) colConfigBtn.addEventListener('click', openColumnConfigDrawer);
  setupCategoryCascader(); syncSkuQueryPlaceholder(); updateDateLabel('startDate'); updateDateLabel('endDate'); render();
})();
