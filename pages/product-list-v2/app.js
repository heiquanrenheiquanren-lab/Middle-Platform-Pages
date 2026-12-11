(function () {
  'use strict';
  var products = [
    { id: 1, sku: 'MIG-200A', lingxingSku: 'LX-MIG-200A-001', barcode: '6975421300012', name: 'MIG-200A 逆变式气体保护焊机', model: 'MIG-200A', brand: 'ARCCAPTAIN', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '普货', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', productType: '单品', salesStatus: '常规', unit: '台', owner: 'Admin', creator: 'Admin', updater: 'Admin', logistics: '带磁', supplier: '深圳焊虎机电有限公司', proxySupplier: '深圳市华焊制造有限公司', supplierCount: 2, pushedEchang: true, pushedLingxing: true, price: '¥ 1,280.00', createdAt: '2026-09-18 10:32', updatedAt: '2026-09-20 10:30', icon: '⚡' },
    { id: 2, sku: 'TIG-ROD-316L', lingxingSku: 'LX-TIG-316L-002', barcode: '6975421300067', name: 'TIG 316L 不锈钢氩弧焊丝 1.6mm', model: 'TIG 316L', brand: 'JASIC', country: 'GL', color: '银色', size: '', specialTag: 'B端产品', fitType: '耗材&辅料', category1: '电弧焊', category2: '焊材', category3: 'TIG焊丝', productType: '单品', salesStatus: '常规', unit: '卷', owner: '张三', creator: 'Admin', updater: '张三', logistics: '普货', supplier: '东莞市华诚五金有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: true, price: '¥ 86.50', createdAt: '2026-09-17 14:20', updatedAt: '2026-09-19 15:08', icon: '〰' },
    { id: 3, sku: 'PLASMA-45', lingxingSku: 'LX-CUT-45-003', barcode: '6975421300135', name: 'CUT-45 等离子切割机 45A', model: 'CUT-45', brand: 'ARCCAPTAIN', country: 'EU', color: '黑红色', size: '', specialTag: '', fitType: '配件', category1: '电弧焊', category2: 'CUT', category3: '常规系列', productType: '单品', salesStatus: '新品', unit: '台', owner: '李四', creator: 'Admin', updater: '李四', logistics: '含电', supplier: '宁波锐虎机械有限公司', supplierCount: 3, pushedEchang: false, pushedLingxing: false, price: '¥ 938.00', createdAt: '2026-09-16 09:15', updatedAt: '2026-09-18 09:42', icon: '✦' },
    { id: 4, sku: 'WELD-HELMET-01', lingxingSku: 'LX-HELMET-004', barcode: '6975421300227', name: '自动变光焊接面罩 Pro', model: 'WELD-HELMET-01', brand: 'ARCCAPTAIN', country: 'GL', color: '黑色', size: '7 1/2', specialTag: '', fitType: '配件', category1: '电弧焊', category2: '焊帽', category3: '自动变光', productType: '单品', salesStatus: '常规', unit: '件', owner: 'Admin', creator: 'Admin', updater: 'Admin', logistics: '普货', supplier: '深圳焊虎机电有限公司', supplierCount: 1, pushedEchang: true, pushedLingxing: false, price: '¥ 198.00', createdAt: '2026-09-12 16:40', updatedAt: '2026-09-15 16:40', icon: '◒' },
    { id: 5, sku: 'CABLE-35MM', lingxingSku: 'LX-CABLE-005', barcode: '6975421300289', name: '35mm² 铜芯焊把线 + 氩气减压器套装', model: 'CABLE-35MM', brand: '摩瑞斯', country: 'US', color: '黑色', size: '', specialTag: '', fitType: '耗材&辅料', category1: '电弧焊', category2: '焊配', category3: '焊把线', productType: '组合品', comboItems: [{ sku: 'TIG-ROD-316L', quantity: 1 }, { sku: 'GAS-REGULATOR', quantity: 2 }], salesStatus: '清仓', unit: '套', owner: '张三', creator: 'Admin', updater: '张三', logistics: '普货', supplier: '东莞市华诚五金有限公司', supplierCount: 2, pushedEchang: false, pushedLingxing: false, price: '¥ 152.00', createdAt: '2026-09-10 11:08', updatedAt: '2026-09-13 11:08', icon: '⌇' },
    { id: 6, sku: 'GAS-REGULATOR', lingxingSku: 'LX-AR-25-006', barcode: '6975421300357', name: '氩气减压器带流量计', model: 'AR-25', brand: '摩瑞斯', country: 'GL', color: '铜色', size: '', specialTag: '返修件', fitType: '配件', category1: '电弧焊', category2: '焊配', category3: '气体配件', productType: '单品', salesStatus: '常规', unit: '件', owner: '李四', creator: 'Admin', logistics: '带磁', supplier: '宁波锐虎机电有限公司', supplierCount: 1, pushedEchang: false, pushedLingxing: true, price: '¥ 68.00', createdAt: '2026-09-08 15:25', icon: '◉' }
  ];
  products.forEach(function (product, index) { if (product.productType === '组合') product.productType = '组合品'; if (product.salesStatus === '常规销售') product.salesStatus = '常规'; if (product.salesStatus === '海外仓新品') product.salesStatus = '新品'; if (product.salesStatus === '清货') product.salesStatus = '清仓'; if (product.fitType === '耗材' || product.fitType === '辅料') product.fitType = '耗材&辅料'; if (!product.fitType) product.fitType = ['普货', '耗材&辅料', '配件', '配件', '耗材&辅料', '配件'][index] || ''; if (!product.relatedSpu) product.relatedSpu = product.productType === '组合品' ? '—' : ('SPU-' + String(product.sku).replace(/[^A-Z0-9]/gi, '').slice(0, 10)); if (!product.updater) product.updater = product.creator || 'Admin'; if (!product.updatedAt) product.updatedAt = product.createdAt; });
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
  var SKU_CATEGORY_CODES = {
    '电弧焊': 'DH', '激光焊': 'JG', '通用工具': 'GJ', '通用物料': 'WL', '汽修汽配': 'QX',
    'MIG': 'MIG', 'TIG': 'TIG', 'MMA': 'MMA', 'CUT': 'CUT', '焊配': 'HP', '焊材': 'HC',
    '焊帽': 'HM', '焊接防护': 'FH', '手持激光焊': 'LS', '激光配件': 'LJPJ',
    '电动工具': 'DD', '手动工具': 'SD', '包材辅料': 'BC', '车身修复': 'QXF'
  };
  function spuBrandCode(brand) { return SPU_BRAND_CODES[brand] || String(brand || '').slice(0, 2).toUpperCase() || 'XX'; }
  function spuCategoryCode(category1, category2) { return SKU_CATEGORY_CODES[category2] || SKU_CATEGORY_CODES[category1] || 'OT'; }
  var spuRegistry = [];
  products.forEach(function (product) {
    var code = product.relatedSpu;
    if (!code || code === '—') return;
    if (spuRegistry.some(function (spu) { return spu.code === code; })) return;
    spuRegistry.push({ code: code, brand: product.brand || '', category1: product.category1 || '', category2: product.category2 || '', category3: product.category3 || '', model: product.model || '', source: '存量', createdAt: product.createdAt || '' });
  });
  function spuVariants(code) { return products.filter(function (item) { return item.relatedSpu === code; }); }
  function spuLabel(code) { return String(code || '').indexOf('SPU-') === 0 ? String(code) : 'SPU ' + String(code || ''); }
  /* 原型演示用：按新规则预置一个空 SPU，便于演示「在已有 SPU 下新增变体」 */
  spuRegistry.push({ code: 'ARDH001', brand: 'ARCCAPTAIN', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', model: 'MIG-250P', source: '新规则', createdAt: '2026-12-10 09:30' });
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
    var prefix = spuCode + (countryCode || 'GL'), seq = 0;
    products.forEach(function (item) {
      var sku = String(item.sku || '');
      if (sku.indexOf(prefix) !== 0) return;
      var n = parseInt(sku.slice(prefix.length), 10);
      if (!isNaN(n) && n > seq) seq = n;
    });
    return seq + 1;
  }
  function buildSkuCode(spuCode, countryCode) {
    return spuCode + (countryCode || 'GL') + String(nextSkuSeq(spuCode, countryCode)).padStart(3, '0');
  }

  var filtered = products.slice(), selected = new Set(), editing = null;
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
  function render() {
    if (count) count.textContent = '共 ' + filtered.length + ' 条'; empty.hidden = filtered.length > 0;
    body.innerHTML = filtered.map(function (row) { var combo = isComboProduct(row), typeTag = combo ? '<button type="button" class="sku-type-tag combo" data-action="combo" data-id="' + row.id + '">组合品</button>' : '', statusAction = row.enabled === false ? '启用' : '停用', copySourceRow = row.copySourceSku ? products.find(function (item) { return item.sku === row.copySourceSku; }) : null, copySourceTag = row.copySourceSku ? '<button type="button" class="sku-copy-source' + (copySourceRow ? '' : ' is-missing') + '" ' + (copySourceRow ? 'data-action="view-source" data-id="' + row.id + '" data-source-id="' + copySourceRow.id + '"' : 'disabled') + ' title="复制自 ' + escapeHtml(row.copySourceSku) + '">复制自 ' + escapeHtml(row.copySourceSku) + (copySourceRow ? '' : '（已删除）') + '</button>' : '', spuHint = row.relatedSpu && row.relatedSpu !== '—' ? '<button type="button" class="sku-spu-link" data-action="spu" data-id="' + row.id + '" data-spu="' + escapeHtml(row.relatedSpu) + '">' + escapeHtml(spuLabel(row.relatedSpu)) + '</button>' : '', catPath = formatCategoryPath(row); return '<tr><td><input class="row-check" data-id="' + row.id + '" type="checkbox" ' + (selected.has(row.id) ? 'checked' : '') + '></td><td><div class="product-info"><span class="product-thumb product-placeholder" aria-label="暂无产品图片"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="2"></rect><circle cx="8.5" cy="9" r="1.4"></circle><path d="m5.5 17 4.2-4 2.8 2.4 2.1-2 3.9 3.6"></path></svg></span><span class="product-name"><b title="' + escapeHtml(row.name) + '">' + escapeHtml(row.name) + '</b><small>型号：' + escapeHtml(row.model || '—') + '</small></span></div></td><td><div class="sku-cell-wrap"><div class="sku-cell"><button type="button" class="link sku-code" data-action="view" data-id="' + row.id + '">' + escapeHtml(row.sku) + '</button>' + typeTag + '</div>' + copySourceTag + spuHint + '</div></td><td><span class="lingxing-sku">' + escapeHtml(row.lingxingSku || '—') + '</span></td><td><span class="category-text" title="' + escapeHtml(catPath) + '">' + escapeHtml(catPath) + '</span></td><td><span class="status ' + salesStatusClass(row.salesStatus || '常规') + '">' + escapeHtml(row.salesStatus || '常规') + '</span></td><td>' + escapeHtml(row.unit || '—') + '</td><td>' + escapeHtml(row.owner || '—') + '</td><td><span class="supplier-text" title="' + escapeHtml(row.supplier || '') + '">' + escapeHtml(row.supplier || '—') + '</span></td><td><span class="supplier-text" title="' + escapeHtml(row.proxySupplier || '') + '">' + escapeHtml(row.proxySupplier || '—') + '</span></td><td><span class="remark-text" title="' + escapeHtml(row.remark || '') + '">' + escapeHtml(row.remark || '—') + '</span></td><td class="push-status-cell">' + (row.pushedEchang ? '是' : '否') + '</td><td class="push-status-cell">' + (row.pushedLingxing ? '是' : '否') + '</td><td><span class="created-info"><b>' + escapeHtml(row.creator || 'Admin') + '</b><small>' + escapeHtml(row.createdAt) + '</small></span></td><td><span class="created-info"><b>' + escapeHtml(row.updater || row.creator || 'Admin') + '</b><small>' + escapeHtml(row.updatedAt || row.createdAt) + '</small></span></td><td><div class="product-row-actions"><button class="link" data-action="edit" data-id="' + row.id + '">编辑</button><button class="link success-link" data-action="copy" data-id="' + row.id + '">复制</button><button class="link" data-action="toggle-enabled" data-id="' + row.id + '">' + statusAction + '</button><button class="link danger-link" data-action="delete" data-id="' + row.id + '">删除</button><button class="link log-link" data-action="log" data-id="' + row.id + '">日志</button></div></td></tr>'; }).join('');
    document.querySelector('#selectAll').checked = filtered.length > 0 && filtered.every(function (row) { return selected.has(row.id); });
    document.querySelector('#selectedCount').textContent = '已选 ' + selected.size + ' 项';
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
      textEl.textContent = path || '产品类目（全部）';
      textEl.classList.toggle('is-placeholder', !path);
      textEl.title = path || '产品类目（全部）';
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
  function syncSkuQueryPlaceholder() { var type = document.querySelector('#skuSearchType').value, placeholder = { sku: '请输入 SKU，支持多个，用逗号或空格隔开', lingxingSku: '请输入领星 SKU，支持多个，用逗号或空格隔开', relatedSpu: '请输入关联 SPU，支持多个，用逗号或空格隔开', model: '请输入型号，支持多个，用逗号或空格隔开', identificationCode: '请输入识别码，支持多个，用逗号或空格隔开' }; document.querySelector('#keyword').placeholder = placeholder[type] || placeholder.sku; }
  function setupQueryMultis() { queryMultiControls.fitTypes = window.createUiMultiSelect({ root: '#fitTypeMulti', options: ['普货', '配件', '耗材&辅料'], values: queryMultiState.fitTypes, placeholder: '配货类型（全部）', onChange: function (values) { queryMultiState.fitTypes = values; } }); queryMultiControls.logistics = window.createUiMultiSelect({ root: '#logisticsMulti', options: ['普货', '含电', '纯电', '液体', '粉末', '膏体', '带磁', '纺织品', '木质'], values: queryMultiState.logistics, placeholder: '物流属性（全部）', onChange: function (values) { queryMultiState.logistics = values; } }); }
  function resetQueryMultis() { queryMultiControls.fitTypes.setValues([]); queryMultiControls.logistics.setValues([]); }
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
      colorVal = (document.querySelector('#colorFilter') && document.querySelector('#colorFilter').value) || '',
      sizeVal = (document.querySelector('#sizeFilter') && document.querySelector('#sizeFilter').value) || '',
      specialVal = (document.querySelector('#specialTagFilter') && document.querySelector('#specialTagFilter').value) || '',
      productType = document.querySelector('#productType').value,
      isCombo = document.querySelector('#isCombo').value,
      salesStatus = document.querySelector('#salesStatus').value,
      owner = document.querySelector('#owner').value,
      enabledStatus = document.querySelector('#enabledStatus').value,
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
        && (!colorVal || row.color === colorVal)
        && (!sizeVal || row.size === sizeVal)
        && (!specialVal || row.specialTag === specialVal)
        && (!productType || row.productType === productType)
        && (!isCombo || (isCombo === 'yes' ? combo : !combo))
        && (!fitTypes.length || fitTypes.indexOf(row.fitType) > -1)
        && (!salesStatus || row.salesStatus === salesStatus)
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
    var items = Array.prototype.slice.call(queryRow.children).filter(function (item) { return item !== queryActions; });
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
      items.forEach(function (item, index) { if (item.querySelector('#auditTimeType')) timeIndex = index; if (item.querySelector('#startDateTrigger')) dateIndex = index; });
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
  document.querySelector('#searchButton').addEventListener('click', search); document.querySelector('#keyword').addEventListener('keydown', function (e) { if (e.key === 'Enter') search(); }); document.querySelector('#skuSearchType').addEventListener('change', syncSkuQueryPlaceholder); document.querySelector('#resetButton').addEventListener('click', function () {
    document.querySelector('#keyword').value = '';
    document.querySelector('#productNameQuery').value = '';
    document.querySelector('#remarkQuery').value = '';
    document.querySelector('#skuSearchType').value = 'sku';
    syncSkuQueryPlaceholder();
    cascaderState.l1 = cascaderState.l2 = cascaderState.l3 = '';
    cascaderState.draftL1 = cascaderState.draftL2 = cascaderState.draftL3 = '';
    updateCascaderTrigger();
    ['#brandFilter', '#countryFilter', '#colorFilter', '#sizeFilter', '#specialTagFilter', '#productType', '#isCombo', '#salesStatus', '#owner', '#enabledStatus', '#creator', '#pushedEchang', '#pushedLingxing'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) { el.value = ''; el.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    resetQueryMultis();
    var att = document.querySelector('#auditTimeType');
    if (att) { att.value = 'createdAt'; att.dispatchEvent(new Event('change', { bubbles: true })); }
    document.querySelector('#startDate').value = '';
    document.querySelector('#endDate').value = '';
    updateDateLabel('startDate');
    updateDateLabel('endDate');
    filtered = products.slice();
    selected.clear();
    render();
  });
  function toast(text) { var node = document.createElement('div'); node.className = 'toast'; node.textContent = text; document.body.appendChild(node); window.setTimeout(function () { node.remove(); }, 2200); }
  function openComboSummary(row) {
    var items = Array.isArray(row.comboItems) ? row.comboItems : [], mask = document.createElement('div');
    mask.className = 'combo-summary-mask';
    mask.innerHTML = '<section class="combo-summary-dialog" role="dialog" aria-modal="true" aria-label="组合 SKU 明细"><header><div><h2>组合 SKU 明细</h2><span>' + escapeHtml(row.sku) + ' 的子 SKU 配置</span></div><button type="button" class="combo-summary-close" aria-label="关闭">×</button></header><div class="combo-summary-body"><table><thead><tr><th>SKU</th><th>产品名称</th><th>产品类目</th><th>品牌</th><th>型号</th><th>单位</th><th>数量</th></tr></thead><tbody>' + items.map(function (item) { var child = products.find(function (product) { return product.sku === item.sku; }); return '<tr><td class="combo-summary-sku">' + escapeHtml(item.sku) + '</td><td>' + escapeHtml(child ? child.name : '—') + '</td><td>' + escapeHtml(child ? ((child.category1 || '—') + ' / ' + (child.category2 || '—')) : '—') + '</td><td>' + escapeHtml(child && child.brand || '—') + '</td><td>' + escapeHtml(child && child.model || '—') + '</td><td>' + escapeHtml(child && child.unit || '—') + '</td><td>' + escapeHtml(item.quantity || 1) + '</td></tr>'; }).join('') + (items.length ? '' : '<tr><td colspan="7" class="combo-summary-empty">暂无子 SKU</td></tr>') + '</tbody></table></div></section>';
    document.body.appendChild(mask);
    mask.addEventListener('click', function (event) { if (event.target === mask || event.target.closest('.combo-summary-close')) mask.remove(); });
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
  function createSyncTask(mode) {
    var sourceRows = products.filter(function (row) { return selected.has(row.id); });
    if (!sourceRows.length) { toast('请先选择需要推送的产品'); return; }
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
  document.querySelector('#selectAll').addEventListener('change', function (e) { filtered.forEach(function (row) { if (e.target.checked) selected.add(row.id); else selected.delete(row.id); }); render(); }); body.addEventListener('change', function (e) { if (!e.target.matches('.row-check')) return; var id = Number(e.target.dataset.id); if (e.target.checked) selected.add(id); else selected.delete(id); render(); }); body.addEventListener('click', function (e) { var button = e.target.closest('[data-action]'); if (!button) return; var row = products.find(function (item) { return item.id === Number(button.dataset.id); }); if (!row) return; if (button.dataset.action === 'spu') { openSpuDetail(button.dataset.spu); return; } if (button.dataset.action === 'view-source') { var sourceRow = products.find(function (item) { return item.id === Number(button.dataset.sourceId); }); if (sourceRow) openModal(sourceRow, { readOnly: true }); return; } if (button.dataset.action === 'view') openModal(row, { readOnly: true }); if (button.dataset.action === 'edit') openModal(row, { readOnly: false }); if (button.dataset.action === 'copy') { var copySpu = spuRegistry.find(function (spu) { return spu.code === row.relatedSpu; }); if (!copySpu || copySpu.source === '存量') { toast('存量产品编码已冻结，暂不支持直接复制；请先按新规则新建 SPU 再挂 SKU'); return; } openModal(row, { copy: true }); } if (button.dataset.action === 'combo') openComboSummary(row); if (button.dataset.action === 'log') openLog(row); if (button.dataset.action === 'toggle-enabled') { var previousStatus = row.enabled === false ? '停用' : '启用'; row.enabled = !row.enabled; var savedAt = new Date().toISOString().slice(0, 16).replace('T', ' '), statusText = row.enabled ? '启用' : '停用'; Object.assign(row, { updater: 'Admin', updatedAt: savedAt }); addOperationLog(row, '编辑', '产品状态：' + previousStatus + ' → ' + statusText, 'Admin', savedAt); render(); toast('SKU 已' + statusText); } if (button.dataset.action === 'delete') openDeleteConfirm(row); });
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
  function openComboCreateModal() {
    var mask = document.createElement('div');
    mask.className = 'combo-create-mask';
    var selectedMap = {};
    var seqText = String(comboSeqCounter).padStart(3, '0');
    var stateCombo = { brandCode: 'AR', countryCode: 'US', catCode: 'DH', searchKw: '' };

    function buildComboCode() {
      return 'B' + stateCombo.brandCode + stateCombo.countryCode + stateCombo.catCode + seqText;
    }

    var brandOpts = COMBO_BRAND_CODES.map(function (b) { return '<option value="' + b.code + '">' + b.name + ' (' + b.code + ')</option>'; }).join('');
    var countryOpts = COMBO_COUNTRY_CODES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === 'US' ? ' selected' : '') + '>' + c.name + ' (' + c.code + ')</option>'; }).join('');
    var catOpts = CATEGORY_TREE.map(function (c) { return '<option value="' + c.code + '">' + c.name + ' (' + c.code + ')</option>'; }).join('');

    mask.innerHTML =
      '<section class="combo-create-dialog" role="dialog" aria-modal="true" aria-label="新建组合 SKU">' +
        '<header class="combo-create-head">' +
          '<div><h2>新建组合 SKU</h2><p>独立生成 B 开头组合编码，无需关联 SPU；支持多品组合或同品多件套装</p></div>' +
          '<button type="button" class="combo-create-close" data-cc-close aria-label="关闭">×</button>' +
        '</header>' +
        '<div class="combo-create-body">' +
          '<div class="combo-sku-preview-card">' +
            '<div class="combo-preview-left">' +
              '<span class="combo-preview-label">自动生成组合 SKU：</span>' +
              '<span class="combo-preview-code" data-cc-preview-code></span>' +
            '</div>' +
            '<div class="combo-preview-parts" data-cc-preview-parts></div>' +
          '</div>' +
          '<div class="combo-form-card">' +
            '<h3 class="combo-card-title"><span class="combo-card-title-left">组合基础信息</span></h3>' +
            '<div class="combo-form-grid">' +
              '<div class="combo-field"><label><i>*</i>品牌</label><select data-cc-field="brand">' + brandOpts + '</select></div>' +
              '<div class="combo-field"><label><i>*</i>适用国家</label><select data-cc-field="country">' + countryOpts + '</select></div>' +
              '<div class="combo-field"><label><i>*</i>所属大类</label><select data-cc-field="category">' + catOpts + '</select></div>' +
              '<div class="combo-field"><label>单位</label><select data-cc-field="unit"><option value="套" selected>套</option><option value="箱">箱</option><option value="件">件</option></select></div>' +
              '<div class="combo-field combo-field--wide"><label><i>*</i>组合品名称</label><input data-cc-field="name" type="text" maxlength="80" placeholder="如：MIG-200A 焊机 + 氩弧焊丝 2 卷套装"></div>' +
              '<div class="combo-field"><label>销售状态</label><select data-cc-field="salesStatus"><option value="新品" selected>新品</option><option value="常规">常规</option><option value="在售">在售</option></select></div>' +
              '<div class="combo-field"><label>特殊标识</label><select data-cc-field="specialTag"><option value="">无</option><option value="B端产品">B端产品</option><option value="返修件">返修件</option></select></div>' +
              '<div class="combo-field combo-field--wide"><label>备注</label><input data-cc-field="remark" type="text" maxlength="120" placeholder="选填，如包装规格或套装说明"></div>' +
            '</div>' +
          '</div>' +
          '<div class="combo-form-card">' +
            '<h3 class="combo-card-title">' +
              '<span class="combo-card-title-left">选择存量单品 SKU</span>' +
              '<span class="combo-kind-badge" data-cc-kind-badge hidden></span>' +
            '</h3>' +
            '<div class="combo-picker-bar">' +
              '<input type="text" data-cc-search placeholder="搜索存量单品 SKU / 品名 / 型号...">' +
              '<span class="combo-picker-hint">直接勾选存量单品即可加入下方明细，同品多件装勾选 1 项并调大数量</span>' +
            '</div>' +
            '<div class="combo-source-list">' +
              '<table class="combo-source-table">' +
                '<thead><tr><th style="width:42px;text-align:center">选</th><th style="width:140px">单品 SKU</th><th>产品名称</th><th style="width:110px">品牌</th><th style="width:76px">国家</th><th style="width:60px">单位</th></tr></thead>' +
                '<tbody data-cc-source-body></tbody>' +
              '</table>' +
            '</div>' +
            '<div class="combo-selected-wrap">' +
              '<table class="combo-selected-table">' +
                '<thead><tr><th style="width:52px">序号</th><th style="width:146px">已选子 SKU</th><th>产品名称</th><th style="width:104px">品牌 / 国家</th><th style="width:104px">数量</th><th style="width:68px">操作</th></tr></thead>' +
                '<tbody data-cc-selected-body></tbody>' +
              '</table>' +
            '</div>' +
            '<p class="combo-create-error" data-cc-error></p>' +
          '</div>' +
        '</div>' +
        '<footer class="combo-create-foot">' +
          '<span class="combo-create-stat" data-cc-stat>已选 <b>0</b> 种单品，共 <b>0</b> 件</span>' +
          '<div class="combo-create-foot-btns">' +
            '<button type="button" class="ui-button" data-cc-close>取消</button>' +
            '<button type="button" class="ui-button ui-button--primary" data-cc-submit>确认创建</button>' +
          '</div>' +
        '</footer>' +
      '</section>';
    document.body.appendChild(mask);

    function updatePreview() {
      var code = buildComboCode();
      mask.querySelector('[data-cc-preview-code]').textContent = code;
      mask.querySelector('[data-cc-preview-parts]').innerHTML =
        '<span class="combo-part-pill"><b>B</b>组合前缀</span>' +
        '<span class="combo-part-pill"><b>' + stateCombo.brandCode + '</b>品牌</span>' +
        '<span class="combo-part-pill"><b>' + stateCombo.countryCode + '</b>国家</span>' +
        '<span class="combo-part-pill"><b>' + stateCombo.catCode + '</b>大类</span>' +
        '<span class="combo-part-pill"><b>' + seqText + '</b>流水码</span>';
    }

    function renderSourceList() {
      var kw = stateCombo.searchKw.trim().toLowerCase();
      var singles = products.filter(function (p) {
        if (isComboProduct(p)) return false;
        if (!kw) return true;
        return (String(p.sku) + ' ' + String(p.name) + ' ' + String(p.model || '')).toLowerCase().indexOf(kw) > -1;
      });
      var tbody = mask.querySelector('[data-cc-source-body]');
      if (!singles.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#909399;padding:18px">暂无匹配的存量单品</td></tr>';
        return;
      }
      tbody.innerHTML = singles.map(function (p) {
        var checked = Boolean(selectedMap[p.sku]);
        return '<tr class="' + (checked ? 'is-checked' : '') + '" data-cc-toggle-sku="' + escapeHtml(p.sku) + '">' +
          '<td style="text-align:center"><input type="checkbox" ' + (checked ? 'checked' : '') + ' aria-label="勾选 ' + escapeHtml(p.sku) + '"></td>' +
          '<td style="color:#1677ff;font-weight:500">' + escapeHtml(p.sku) + '</td>' +
          '<td style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="' + escapeHtml(p.name) + '">' + escapeHtml(p.name) + '</td>' +
          '<td>' + escapeHtml(p.brand || '—') + '</td>' +
          '<td>' + escapeHtml(p.country || 'GL') + '</td>' +
          '<td>' + escapeHtml(p.unit || '件') + '</td>' +
        '</tr>';
      }).join('');
    }

    function renderSelectedList() {
      var skus = Object.keys(selectedMap);
      var tbody = mask.querySelector('[data-cc-selected-body]');
      var badge = mask.querySelector('[data-cc-kind-badge]');
      var stat = mask.querySelector('[data-cc-stat]');
      var totalQty = 0;
      skus.forEach(function (s) { totalQty += selectedMap[s]; });

      if (!skus.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#909399;padding:18px">请从上方勾选要组合的单品 SKU</td></tr>';
        badge.hidden = true;
      } else {
        tbody.innerHTML = skus.map(function (sku, idx) {
          var p = products.find(function (item) { return item.sku === sku; });
          var qty = selectedMap[sku];
          return '<tr>' +
            '<td>' + (idx + 1) + '</td>' +
            '<td style="color:#1677ff;font-weight:500">' + escapeHtml(sku) + '</td>' +
            '<td style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + escapeHtml(p ? p.name : '—') + '</td>' +
            '<td>' + escapeHtml((p && p.brand || '—') + ' / ' + (p && p.country || 'GL')) + '</td>' +
            '<td><input type="number" min="1" step="1" class="combo-qty-input" data-cc-qty="' + escapeHtml(sku) + '" value="' + qty + '"></td>' +
            '<td><button type="button" class="link danger-link" data-cc-remove="' + escapeHtml(sku) + '">移除</button></td>' +
          '</tr>';
        }).join('');
        badge.hidden = false;
        if (skus.length === 1 && totalQty >= 2) {
          badge.textContent = '同品多件套装（×' + totalQty + '）';
          badge.className = 'combo-kind-badge combo-kind-badge--multi-same';
        } else if (skus.length >= 2) {
          badge.textContent = '多品组合套装（' + skus.length + ' 种单品）';
          badge.className = 'combo-kind-badge';
        } else {
          badge.textContent = '单品数量为 1，请调大数量或再选其他单品';
          badge.className = 'combo-kind-badge';
        }
      }
      stat.innerHTML = '已选 <b>' + skus.length + '</b> 种单品，共 <b>' + totalQty + '</b> 件';
    }

    function close() { mask.remove(); }

    mask.addEventListener('change', function (e) {
      var field = e.target.getAttribute('data-cc-field');
      if (field === 'brand') { stateCombo.brandCode = e.target.value; updatePreview(); }
      if (field === 'country') { stateCombo.countryCode = e.target.value; updatePreview(); }
      if (field === 'category') { stateCombo.catCode = e.target.value; updatePreview(); }
      var qtySku = e.target.getAttribute('data-cc-qty');
      if (qtySku) {
        var val = Math.max(1, parseInt(e.target.value, 10) || 1);
        selectedMap[qtySku] = val;
        e.target.value = String(val);
        renderSelectedList();
      }
    });

    mask.addEventListener('input', function (e) {
      if (e.target.matches('[data-cc-search]')) {
        stateCombo.searchKw = e.target.value;
        renderSourceList();
      }
    });

    mask.addEventListener('click', function (e) {
      if (e.target === mask || e.target.closest('[data-cc-close]')) { close(); return; }
      var rm = e.target.closest('[data-cc-remove]');
      if (rm) {
        delete selectedMap[rm.getAttribute('data-cc-remove')];
        renderSourceList();
        renderSelectedList();
        return;
      }
      var rowTr = e.target.closest('[data-cc-toggle-sku]');
      if (rowTr) {
        var sku = rowTr.getAttribute('data-cc-toggle-sku');
        if (selectedMap[sku]) delete selectedMap[sku];
        else selectedMap[sku] = 1;
        renderSourceList();
        renderSelectedList();
        return;
      }
      if (e.target.closest('[data-cc-submit]')) {
        var errEl = mask.querySelector('[data-cc-error]');
        errEl.textContent = '';
        var name = mask.querySelector('[data-cc-field="name"]').value.trim();
        var unit = mask.querySelector('[data-cc-field="unit"]').value;
        var salesStatus = mask.querySelector('[data-cc-field="salesStatus"]').value;
        var specialTag = mask.querySelector('[data-cc-field="specialTag"]').value;
        var remark = mask.querySelector('[data-cc-field="remark"]').value.trim();
        var skus = Object.keys(selectedMap);
        if (!name) { errEl.textContent = '请输入组合品名称'; return; }
        if (!skus.length) { errEl.textContent = '请至少勾选 1 个存量单品 SKU'; return; }
        if (skus.length === 1 && selectedMap[skus[0]] < 2) {
          errEl.textContent = '仅勾选 1 个单品时数量须 ≥ 2（构成同品多件套装），否则请再勾选其他单品';
          return;
        }
        var brandObj = COMBO_BRAND_CODES.find(function (b) { return b.code === stateCombo.brandCode; }) || COMBO_BRAND_CODES[0];
        var catObj = CATEGORY_TREE.find(function (c) { return c.code === stateCombo.catCode; }) || CATEGORY_TREE[0];
        var newSku = buildComboCode();
        comboSeqCounter += 1;
        var nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
        var newRow = {
          id: Date.now(),
          sku: newSku,
          lingxingSku: '—',
          relatedSpu: '—',
          name: name,
          model: newSku,
          brand: brandObj.name,
          country: stateCombo.countryCode,
          color: '',
          size: '',
          specialTag: specialTag,
          fitType: '普货',
          category1: catObj.name,
          category2: '组合套装',
          category3: '',
          productType: '组合品',
          comboItems: skus.map(function (s) { return { sku: s, quantity: selectedMap[s] }; }),
          salesStatus: salesStatus,
          unit: unit,
          owner: 'Admin',
          creator: 'Admin',
          updater: 'Admin',
          logistics: '普货',
          supplier: '—',
          proxySupplier: '—',
          remark: remark,
          pushedEchang: false,
          pushedLingxing: false,
          enabled: true,
          createdAt: nowStr,
          updatedAt: nowStr,
          icon: '◈',
          operationLogs: [{ type: '新增', content: '新建组合 SKU：' + newSku + '（含 ' + skus.length + ' 种单品）', operator: 'Admin', time: nowStr }]
        };
        products.unshift(newRow);
        close();
        search();
        toast('已创建组合 SKU：' + newSku);
      }
    });

    mask.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    updatePreview();
    renderSourceList();
    renderSelectedList();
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
  function openSpuDetail(code) {
    var spu = spuRegistry.find(function (item) { return item.code === code; });
    if (!spu) { toast('未找到 SPU：' + code); return; }
    var variants = spuVariants(code), legacy = spu.source === '存量';
    var mask = document.createElement('div');
    mask.className = 'ui-dialog-mask spu-dialog-mask';
    mask.innerHTML = '<section class="ui-dialog ui-dialog--form spu-dialog spu-detail-dialog" role="dialog" aria-modal="true" aria-label="SPU 详情">'
      + '<header class="ui-dialog__header"><div><h2>SPU 详情 · ' + escapeHtml(spu.code) + '</h2><p class="spu-dialog-sub">' + escapeHtml([spu.brand, spu.category1, spu.category2, spu.category3].filter(Boolean).join(' / ')) + (spu.model ? '　·　型号 ' + escapeHtml(spu.model) : '') + '</p></div><button class="ui-dialog__close" type="button" data-spu-close aria-label="关闭">×</button></header>'
      + '<div class="ui-dialog__body">' + (legacy ? '<div class="spu-legacy-banner">存量 SPU：编码按「老码不动」原则冻结，仅可查看；新变体请使用新规则 SPU。</div>' : '')
      + '<div class="spu-detail-meta"><span class="spu-source-tag ' + (legacy ? 'legacy' : '') + '">' + (legacy ? '存量·冻结' : '新规则') + '</span><span>共 ' + variants.length + ' 个 SKU</span></div>'
      + '<table class="spu-variant-table"><thead><tr><th>SKU</th><th>品名</th><th>国家</th><th>颜色 / 尺码</th><th>销售状态</th></tr></thead><tbody>'
      + (variants.length ? variants.map(function (item) { return '<tr><td class="spu-variant-sku">' + escapeHtml(item.sku) + '</td><td>' + escapeHtml(item.name || '—') + '</td><td>' + escapeHtml(item.country || '—') + '</td><td>' + escapeHtml([item.color, item.size].filter(Boolean).join(' / ') || '—') + '</td><td>' + escapeHtml(item.salesStatus || '—') + '</td></tr>'; }).join('') : '<tr><td colspan="5" class="spu-variant-empty">该 SPU 下还没有 SKU</td></tr>')
      + '</tbody></table></div>'
      + '<footer class="ui-dialog__footer"><button class="ui-button" type="button" data-spu-close>关闭</button>' + (legacy ? '' : '<button class="ui-button ui-button--primary" type="button" data-spu-variant>＋ 新增变体 SKU</button>') + '</footer></section>';
    document.body.appendChild(mask);
    mask.addEventListener('click', function (event) {
      if (event.target === mask || event.target.closest('[data-spu-close]')) { mask.remove(); return; }
      if (event.target.closest('[data-spu-variant]')) { mask.remove(); openModal(null, { spu: spu }); }
    });
  }

  document.querySelector('#addButton').addEventListener('click', function () { openSpuPicker(); });
  var addSpuBtn = document.querySelector('#addSpuButton');
  if (addSpuBtn) addSpuBtn.addEventListener('click', function () { openSpuCreateModal(); });
  var addComboBtn = document.querySelector('#addComboButton');
  if (addComboBtn) addComboBtn.addEventListener('click', openComboCreateModal);
  var importProductBtn = document.querySelector('#importProductButton');
  if (importProductBtn) importProductBtn.addEventListener('click', function () {
    if (!window.UIKit || typeof window.UIKit.openImportDialog !== 'function') { toast('导入组件未加载'); return; }
    window.UIKit.openImportDialog({
      title: '批量导入产品',
      templateName: '产品资料批量导入模板.xlsx',
      accepted: '.xlsx',
      intro: '请按模板填写单品/组合品基础信息、类目、品牌、国家与独立属性；支持 .xlsx 文件，单次仅导入一个文件。',
      onDownloadTemplate: function () { toast('已下载模板：产品资料批量导入模板.xlsx'); },
      onConfirm: function (file) { toast('已提交批量导入：' + (file && file.name ? file.name : '产品模板.xlsx')); }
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
  setupCategoryCascader(); syncSkuQueryPlaceholder(); updateDateLabel('startDate'); updateDateLabel('endDate'); render();
})();
