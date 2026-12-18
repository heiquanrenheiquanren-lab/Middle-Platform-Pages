(function () {
  'use strict';
  var catalog = ProductData.readCatalog();
  var products = ProductData.readProducts();
  products.forEach(function (row) { ProductData.refreshLabels(row, catalog); });
  products.forEach(function (product, index) {
    if (!product.leadTime) product.leadTime = ['15 天', '15 天', '18 天', '20 天', '20 天', '15 天', '14 天', '7 天', '16 天', '10 天', '12 天', '7 天'][index % 12] || '15 天';
    if (!Array.isArray(product.certFiles) && Array.isArray(product.certifications) && product.certifications.length) {
      product.certFiles = product.certifications.map(function (c, ci) {
        return {
          id: 'cf-' + product.id + '-' + ci,
          certType: c.type || 'UL',
          name: (product.model || product.sku) + '_' + (c.type || 'Cert') + '_' + (c.certNo || ('00' + (ci + 1))) + '.pdf',
          sizeText: (1.1 + ci * 0.6).toFixed(1) + ' MB',
          uploader: product.creator || 'Admin',
          uploadedAt: c.applyDate || '2026-08-01',
          url: ''
        };
      });
    }
    if (product.productType === '组合') product.productType = '组合品';
    if (product.salesStatus === '常规销售' || product.salesStatus === '常规') product.salesStatus = '在售';
    if (product.salesStatus === '海外仓新品' || product.salesStatus === '新品' || product.salesStatus === '待售') product.salesStatus = '在途';
    if (product.salesStatus === '未上市') product.salesStatus = '开发中';
    if (product.salesStatus === '清货') product.salesStatus = '清仓';
    if (product.fitType === '耗材' || product.fitType === '辅料') product.fitType = '耗材&辅料';
    if (!product.fitType) product.fitType = ['普货', '耗材&辅料', '配件', '配件', '耗材&辅料', '配件'][index % 6] || '普货';
    if (!product.codeSource) product.codeSource = '存量';
    if (!product.relatedSpu) product.relatedSpu = product.productType === '组合品' ? '—' : ('SPU-' + String(product.sku).replace(/[^A-Z0-9]/gi, '').slice(0, 10));
    if (!product.updater) product.updater = product.creator || 'Admin';
    if (!product.updatedAt) product.updatedAt = product.createdAt;
  });
  var VARIANT_COLOR_SWATCHES = {
    '黑色': '#1f2329',
    '白色': '#ffffff',
    '黑红色': 'linear-gradient(135deg, #1f2329 50%, #e53935 50%)',
    '灰黑色': 'linear-gradient(135deg, #7b828c 50%, #1f2329 50%)',
    '红黑涂鸦': 'linear-gradient(135deg, #e53935 35%, #1f2329 35%, #1f2329 68%, #f59e0b 68%)',
    '铜色': '#b87333',
    '银色': 'linear-gradient(135deg, #e5e7eb 0%, #9ca3af 100%)',
    '灰色': '#8c939d',
    '红色': '#e53935',
    '蓝色': '#1e88e5',
    '碳纤黑': 'repeating-linear-gradient(45deg, #181a1f 0 2px, #374151 2px 4px)',
    '迷彩': 'linear-gradient(135deg, #4b5d3b 35%, #8d7b56 35%, #8d7b56 68%, #2e3824 68%)'
  };
  function renderColorSwatchHtml(colorName, isMini) {
    var bg = VARIANT_COLOR_SWATCHES[colorName];
    if (!bg) return '';
    return '<span class="v2-color-swatch' + (isMini ? ' is-mini' : '') + '" style="background:' + bg + '" aria-hidden="true"></span>';
  }
  var defaultBrands = catalog.data.brand.map(ProductData.brandName);
  var specialTagOptions = ['B端产品', '返修件'];
  var unitOptions;
  try {
    var savedST = JSON.parse(localStorage.getItem('mp-shared-special-tags-v1') || '[]');
    if (Array.isArray(savedST)) savedST.forEach(function (t) { if (t && specialTagOptions.indexOf(t) === -1) specialTagOptions.push(t); });
  } catch (e) { }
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
  products.forEach(function (product, index) {
    if (!product.leadTime) product.leadTime = ['15 天', '15 天', '18 天', '20 天', '20 天', '15 天', '14 天', '7 天', '16 天', '10 天', '12 天', '7 天'][index % 12] || '15 天';
    if (!Array.isArray(product.certFiles) && Array.isArray(product.certifications) && product.certifications.length) {
      product.certFiles = product.certifications.map(function (c, ci) {
        return {
          id: 'cf-' + product.id + '-' + ci,
          certType: c.type || 'UL',
          name: (product.model || product.sku) + '_' + (c.type || 'Cert') + '_' + (c.certNo || ('00' + (ci + 1))) + '.pdf',
          sizeText: (1.1 + ci * 0.6).toFixed(1) + ' MB',
          uploader: product.creator || 'Admin',
          uploadedAt: c.applyDate || '2026-08-01',
          url: ''
        };
      });
    } if (product.brand === '焊虎机') product.brand = defaultBrands[index] || defaultBrands[0]; });
  var brandStorageKey = 'product-brand-options-v1';
  function customBrands() { try { var saved = JSON.parse(localStorage.getItem(brandStorageKey) || '[]'); return Array.isArray(saved) ? saved.filter(function (item) { return typeof item === 'string' && item.trim(); }) : []; } catch (error) { return []; } }
  function brandOptions(current) { var options = defaultBrands.concat(customBrands()); if (current && options.indexOf(current) === -1) options.push(current); return options.filter(function (item, index, list) { return list.indexOf(item) === index; }); }
  function persistBrand(value) { var name = String(value || '').trim(); if (!name || defaultBrands.indexOf(name) !== -1) return; var saved = customBrands(); if (saved.indexOf(name) !== -1) return; saved.push(name); try { localStorage.setItem(brandStorageKey, JSON.stringify(saved)); } catch (error) { } }
  function brandOptionsMarkup(current) { return '<option value="">请选择品牌</option>' + brandOptions(current).map(function (item) { return '<option value="' + escapeHtml(item) + '"' + (item === current ? ' selected' : '') + '>' + escapeHtml(item) + '</option>'; }).join(''); }

  /* ===== V2 建品：SPU / SKU 编码生成器（规则可在此集中调整） ===== */
  var SPU_BRAND_CODES, SKU_COUNTRY_CODES;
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
    root.querySelectorAll('.v2-model-input-wrap').forEach(function (wrap) {
      var inp = wrap.querySelector('input');
      var val = inp ? String(inp.value || '').trim() : '';
      wrap.replaceWith(makeSpan(val, !val));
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
      var txtEl = wrap.querySelector('.cat-cascader-text');
      var isPh = !txtEl || txtEl.classList.contains('is-placeholder');
      var val = txtEl ? txtEl.textContent.trim() : '';
      wrap.replaceWith(makeSpan(val, isPh || !val));
    });
    root.querySelectorAll('.v2-brand-dropdown').forEach(function (wrap) {
      var txtEl = wrap.querySelector('.v2-brand-trigger-text');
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
  var PRODUCT_DOC_CATEGORIES = ['说明书', '规格书', '产品标签', '包材资料', '合规认证', '其他资料'];
  function extractDocxXmlFromZip(buffer) {
    var view = new DataView(buffer);
    var bytes = new Uint8Array(buffer);
    var eocdOffset = -1;
    for (var i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocdOffset = i; break; }
    }
    if (eocdOffset < 0) return Promise.reject(new Error('Invalid DOCX zip'));
    var cdOffset = view.getUint32(eocdOffset + 16, true);
    var cdCount = view.getUint16(eocdOffset + 10, true);
    var ptr = cdOffset;
    var decoder = new TextDecoder('utf-8');
    for (var c = 0; c < cdCount; c++) {
      if (view.getUint32(ptr, true) !== 0x02014b50) break;
      var compMethod = view.getUint16(ptr + 10, true);
      var compSize = view.getUint32(ptr + 20, true);
      var nameLen = view.getUint16(ptr + 28, true);
      var extraLen = view.getUint16(ptr + 30, true);
      var commentLen = view.getUint16(ptr + 32, true);
      var localHeaderOffset = view.getUint32(ptr + 42, true);
      var entryName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
      if (entryName === 'word/document.xml') {
        var lhNameLen = view.getUint16(localHeaderOffset + 26, true);
        var lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
        var dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
        var compBytes = bytes.subarray(dataStart, dataStart + compSize);
        if (compMethod === 0) return Promise.resolve(decoder.decode(compBytes));
        if (compMethod === 8 && typeof DecompressionStream === 'function') {
          var ds = new DecompressionStream('deflate-raw');
          var stream = new Blob([compBytes]).stream().pipeThrough(ds);
          return new Response(stream).text();
        }
        return Promise.reject(new Error('Unsupported compression'));
      }
      ptr += 46 + nameLen + extraLen + commentLen;
    }
    return Promise.reject(new Error('word/document.xml not found'));
  }
  function parseEcnTextFields(lines, file) {
    var today = new Date().toISOString().slice(0, 10);
    var fullText = lines.join('\n');
    var dateMatch = fullText.match(/日期[：:]\s*(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);
    var dateStr = dateMatch ? (dateMatch[1] + '-' + String(dateMatch[2]).padStart(2, '0') + '-' + String(dateMatch[3]).padStart(2, '0')) : today;
    var deptMatch = fullText.match(/申请部门[：:]\s*([^\s/\n]+)/);
    var deptStr = deptMatch ? deptMatch[1].trim() : '产品部';
    var skusMatch = fullText.match(/产品[：:]\s*([^\n]+)/);
    var parsedSkus = skusMatch
      ? skusMatch[1].split(/[、,，\s;；/]+/).map(function (s) { return s.trim(); }).filter(function (s) { return s && !/^现状|变更/.test(s); })
      : [];
    var beforeMatch = fullText.match(/现状[：:]\s*([^\n]+)/);
    var afterMatch = fullText.match(/变更内容[：:]\s*([^\n]+)/);
    var planIdx = lines.findIndex(function (l) { return /技改方案确认/.test(l); });
    var planConfirm = '';
    if (planIdx > -1) {
      var pRest = lines[planIdx].replace(/.*技改方案确认[：:]?\s*/, '').trim();
      planConfirm = pRest || (lines[planIdx + 1] && !/库存处理|费用核算/.test(lines[planIdx + 1]) ? lines[planIdx + 1].trim() : '');
    }
    var invIdx = lines.findIndex(function (l) { return /库存处理/.test(l); });
    var inventoryHandling = '';
    if (invIdx > -1) {
      var iRest = lines[invIdx].replace(/^.*?库存处理(?:【[^】]*】)?[：:]?\s*/, '').trim();
      inventoryHandling = iRest || (lines[invIdx + 1] && !/费用核算|编制/.test(lines[invIdx + 1]) ? lines[invIdx + 1].trim() : '');
    }
    var costIdx = lines.findIndex(function (l) { return /费用核算/.test(l); });
    var costEval = '';
    if (costIdx > -1) {
      var cRest = lines[costIdx].replace(/^.*?费用核算(?:【[^】]*】)?[：:]?\s*/, '').trim();
      costEval = cRest || (lines[costIdx + 1] && !/编制|审核/.test(lines[costIdx + 1]) ? lines[costIdx + 1].trim() : '');
    }
    var changeType = '待确认';
    if (/[✓✔☑■●]\s*立即变更|立即变更\s*[✓✔☑]/.test(fullText)) changeType = '立即变更';
    else if (/[✓✔☑■●]\s*自然变更|自然变更\s*[✓✔☑]/.test(fullText)) changeType = '自然变更';
    else if (/自然变更/.test(inventoryHandling)) changeType = '自然变更';
    else if (/立即变更|返工|报废|召回/.test(inventoryHandling)) changeType = '立即变更';
    var changerMatch = fullText.match(/编制[：:]\s*([^\s审核：:\n]+)/);
    var changer = (changerMatch && changerMatch[1]) ? changerMatch[1].trim() : 'Admin';
    return {
      id: 'ecn-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      date: dateStr,
      changeType: changeType,
      dept: deptStr,
      beforeContent: beforeMatch ? beforeMatch[1].trim() : '',
      afterContent: (afterMatch ? afterMatch[1].trim() : '') || planConfirm || file.name.replace(/\.[^.]+$/, ''),
      planConfirm: planConfirm,
      inventoryHandling: inventoryHandling,
      costEval: costEval,
      skus: parsedSkus,
      changer: changer,
      fileName: file.name,
      sizeText: formatFileSize(file.size),
      url: URL.createObjectURL(file),
      parsed: true
    };
  }
  function parseEcnFile(file) {
    var today = new Date().toISOString().slice(0, 10);
    if (/\.docx$/i.test(file.name || '')) {
      return file.arrayBuffer().then(extractDocxXmlFromZip).then(function (xmlStr) {
        var doc = new DOMParser().parseFromString(xmlStr, 'application/xml');
        var ps = doc.getElementsByTagNameNS('*', 'p');
        var lines = [];
        for (var i = 0; i < ps.length; i++) {
          var ts = ps[i].getElementsByTagNameNS('*', 't');
          var line = '';
          for (var j = 0; j < ts.length; j++) line += (ts[j].textContent || '');
          line = line.trim();
          if (line) lines.push(line);
        }
        return parseEcnTextFields(lines, file);
      }).catch(function () {
        return {
          id: 'ecn-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          date: today,
          changeType: '待确认',
          dept: '产品部',
          beforeContent: '（未能自动提取现状，可点击编辑补充）',
          afterContent: file.name.replace(/\.docx$/i, ''),
          planConfirm: '',
          inventoryHandling: '',
          costEval: '',
          skus: [],
          changer: 'Admin',
          fileName: file.name,
          sizeText: formatFileSize(file.size),
          url: URL.createObjectURL(file),
          parsed: false
        };
      });
    }
    return Promise.resolve({
      id: 'ecn-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      date: today,
      changeType: '待确认',
      dept: '产品部',
      beforeContent: '（PDF 技改单已归档，可点击编辑补充摘要）',
      afterContent: file.name.replace(/\.pdf$/i, ''),
      planConfirm: '',
      inventoryHandling: '',
      costEval: '',
      skus: [],
      changer: 'Admin',
      fileName: file.name,
      sizeText: formatFileSize(file.size),
      url: URL.createObjectURL(file),
      parsed: true
    });
  }
  function docFileBadgeInfo(name) {
    var m = String(name || '').match(/\.([a-z0-9]+)$/i);
    var ext = m ? m[1].toUpperCase() : 'FILE';
    if (ext === 'PDF') return { ext: 'PDF', cls: 'is-pdf' };
    if (ext === 'DOC' || ext === 'DOCX') return { ext: 'DOC', cls: 'is-doc' };
    if (ext === 'XLS' || ext === 'XLSX' || ext === 'CSV') return { ext: 'XLS', cls: 'is-xls' };
    if (ext === 'JPG' || ext === 'JPEG' || ext === 'PNG' || ext === 'GIF' || ext === 'WEBP') return { ext: 'IMG', cls: 'is-img' };
    if (ext === 'AI' || ext === 'CDR' || ext === 'PSD' || ext === 'SVG') return { ext: ext, cls: 'is-design' };
    if (ext === 'ZIP' || ext === 'RAR' || ext === '7Z') return { ext: 'ZIP', cls: 'is-zip' };
    return { ext: ext.slice(0, 4), cls: 'is-other' };
  }
  function docCategoryCls(cat) {
    if (cat === '说明书') return 'is-manual';
    if (cat === '规格书') return 'is-spec';
    if (cat === '产品标签') return 'is-label';
    if (cat === '合规认证') return 'is-cert';
    if (cat === '包材资料') return 'is-pack';
    return 'is-other';
  }
  function openDocPreviewModal(file) {
    if (!file) return;
    var badge = docFileBadgeInfo(file.name);
    if (file.url && badge.cls === 'is-img') {
      openImageLightbox(file.url, file.name);
      return;
    }
    if (file.url && badge.cls === 'is-pdf') {
      window.open(file.url, '_blank', 'noopener');
      return;
    }
    var lb = document.createElement('div');
    lb.className = 'v2-img-lightbox';
    lb.innerHTML = '<div class="v2-pdf-preview-box">'
      + '<div class="v2-pdf-preview-head"><div class="v2-pdf-preview-title"><span class="v2-pdoc-ext ' + badge.cls + '">' + escapeHtml(badge.ext) + '</span><strong>' + escapeHtml(file.name) + '</strong><span>' + escapeHtml((file.category || '其他资料') + ' · ' + (file.sizeText || '—') + ' · ' + (file.uploadedAt || '—')) + '</span></div><button type="button" class="v2-create-close" data-pdf-lb-close aria-label="关闭">×</button></div>'
      + '<div class="v2-pdf-preview-body"><div class="v2-pdf-mock-sheet"><div class="v2-pdf-mock-badge">' + escapeHtml(badge.ext + ' 附件预览 · ' + (file.category || '其他资料')) + '</div><h4>' + escapeHtml(file.name) + '</h4><p>文件大小：' + escapeHtml(file.sizeText || '—') + '　|　上传人：' + escapeHtml(file.uploader || 'Admin') + '　|　上传日期：' + escapeHtml(file.uploadedAt || '—') + '</p></div></div>'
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
    var urlOpen = Boolean(opts.urlOpen);
    var urlDraft = String(opts.urlDraft || '');
    var tilesHtml = curImgs.map(function (img, idx) {
      var coverTag = (isMainImg && idx === 0) ? '<span class="v2-photo-cover-tag">封面</span>' : '';
      var actions = '<button type="button" class="v2-photo-act" data-' + prefix + '-img-preview="' + idx + '">预览</button>';
      if (!readOnly && isMainImg && idx > 0) actions += '<button type="button" class="v2-photo-act" data-' + prefix + '-img-cover="' + idx + '">设封面</button>';
      if (!readOnly) actions += '<button type="button" class="v2-photo-act is-danger" data-' + prefix + '-img-del="' + idx + '">删除</button>';
      return '<div class="v2-photo-tile">'
        + '<img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.name || '') + '" onerror="this.onerror=null;this.style.opacity=\'0.35\'">'
        + coverTag
        + '<div class="v2-photo-overlay">' + actions + '</div>'
        + '</div>';
    }).join('');
    var uploadTileHtml = (!readOnly && curImgs.length < 30)
      ? '<button type="button" class="v2-photo-upload-tile" data-' + prefix + '-img-local data-' + prefix + '-img-drop>'
        + '<span class="v2-photo-plus">＋</span>'
        + '<span class="v2-photo-upload-txt">本地上传</span>'
        + '<span class="v2-photo-upload-sub">点击或拖拽</span>'
        + '</button><input type="file" data-' + prefix + '-img-file accept="image/jpeg,image/png,image/gif" multiple hidden>'
        + '<button type="button" class="v2-photo-upload-tile v2-photo-url-tile' + (urlOpen ? ' is-active' : '') + '" data-' + prefix + '-img-url-toggle>'
        + '<span class="v2-photo-plus">＋</span>'
        + '<span class="v2-photo-upload-txt">URL 添加</span>'
        + '<span class="v2-photo-upload-sub">粘贴链接</span>'
        + '</button>'
      : '';
    var urlBarHtml = (!readOnly && urlOpen)
      ? '<div class="v2-photo-url-bar">'
        + '<textarea class="v2-photo-url-textarea" rows="3" data-' + prefix + '-img-url-input placeholder="粘贴图片 URL（支持 https://...，一行一个，或用逗号/空格分隔）">' + escapeHtml(urlDraft) + '</textarea>'
        + '<div class="v2-photo-url-foot">'
        + '<span class="v2-photo-url-tip">每行一个链接，支持批量粘贴，最多 30 张</span>'
        + '<div class="v2-photo-url-acts">'
        + '<button type="button" class="ui-query-button" data-' + prefix + '-img-url-cancel>取消</button>'
        + '<button type="button" class="ui-query-button ui-query-button--primary" data-' + prefix + '-img-url-submit>添加图片</button>'
        + '</div></div>'
        + '</div>'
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
      + '<div class="v2-media-head-right">'
      + '<span class="v2-media-hint">支持 JPG/PNG/GIF，单张 ≤ 5M，首张为封面</span>'
      + '</div></div>'
      + urlBarHtml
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
  function spuBrandCode(brand) { return SPU_BRAND_CODES[brand] || ''; }
  function spuCategoryParts(form) {
    var nodes = ProductData.categoryPath(catalog.categories, form.category1, form.category2, form.category3);
    if (nodes.length !== (form.category3 ? 3 : 2)) return '';
    if (nodes.some(function (c) { return ProductData.categoryCodeError(catalog.categories, c.parentId, c.code, c.id); })) return '';
    return [nodes[0].code, nodes[1].code, form.category3 ? nodes[2].code : '0'];
  }
  function spuPrefix(form) {
    var brand = spuBrandCode(form.brand), parts = spuCategoryParts(form);
    if (!ProductData.validBrand(brand) || !parts) return '';
    // 不同路径拼出相同前缀时，共用该前缀的流水号。
    return brand + parts.join('');
  }
  var spuRegistry = [
    { code: 'ARDH001', name: 'ARCCAPTAIN MIG-250P 多功能逆变焊机', brand: 'ARCCAPTAIN', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', remark: 'PRO 系列旗舰双脉冲机型，支持美规/欧规/B端多版本', source: '新规则', creator: '陈思琪', createdAt: '2026-12-10 09:30', updater: '林晓明', updatedAt: '2026-12-11 11:20' },
    { code: 'ARDH002', name: 'ARCCAPTAIN MIG-200 多功能逆变焊机', brand: 'ARCCAPTAIN', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', remark: '入门家用与轻工业主力机型，支持无气自保护', source: '新规则', creator: '陈思琪', createdAt: '2026-12-08 11:20', updater: '陈思琪', updatedAt: '2026-12-09 15:10' },
    { code: 'ARDH003', name: 'ARCCAPTAIN TIG-200P 脉冲氩弧焊机', brand: 'ARCCAPTAIN', category1: '电弧焊', category2: 'TIG', category3: 'PRO系列', remark: '交流/直流脉冲氩弧焊，适配铝材与不锈钢精焊', source: '新规则', creator: '林晓明', createdAt: '2026-12-06 16:05', updater: '林晓明', updatedAt: '2026-12-07 09:40' },
    { code: 'ARDH004', name: 'ARCCAPTAIN CUT-55P 等离子切割机', brand: 'ARCCAPTAIN', category1: '电弧焊', category2: 'CUT', category3: 'PRO系列', remark: '非高频引导弧切割，双电压自动切换', source: '新规则', creator: '张三', createdAt: '2026-12-05 14:12', updater: '张三', updatedAt: '2026-12-05 14:12' },
    { code: 'ARHM001', name: 'ARCCAPTAIN 自动变光焊接面罩 大屏 Pro', brand: 'ARCCAPTAIN', category1: '电弧焊', category2: '焊帽', category3: '大屏', remark: '真彩 1/1/1/1 光学等级，大视野四电弧传感器', source: '新规则', creator: '冯小莹', createdAt: '2026-12-04 10:30', updater: '冯小莹', updatedAt: '2026-12-04 10:30' },
    { code: 'MRDH001', name: '摩瑞斯 Maros MIG-200S 工业焊机', brand: '摩瑞斯', category1: '电弧焊', category2: 'MIG', category3: 'AC系列', remark: 'Maros 工业品线焊机主推款，适配中厚板连续焊接', source: '新规则', creator: '王正', createdAt: '2026-12-10 14:15', updater: '王正', updatedAt: '2026-12-11 09:05' },
    { code: 'MRDH002', name: '摩瑞斯 Maros MIG-250D 工业逆变焊机', brand: '摩瑞斯', category1: '电弧焊', category2: 'MIG', category3: 'PRO系列', remark: '工业级双屏数显气保焊', source: '新规则', creator: '王正', createdAt: '2026-12-03 09:50', updater: '王正', updatedAt: '2026-12-03 09:50' },
    { code: 'JSDH001', name: 'JASIC MIG-250 气体保护焊机', brand: 'JASIC', category1: '电弧焊', category2: 'MIG', category3: '常规系列', remark: '佳士品牌常规气保焊线', source: '新规则', creator: '李四', createdAt: '2026-12-01 13:45', updater: '李四', updatedAt: '2026-12-02 10:15' }
  ];
  products.forEach(function (product) {
    var code = product.relatedSpu;
    if (!code || code === '—') return;
    if (spuRegistry.some(function (spu) { return spu.code === code; })) return;
    spuRegistry.push({
      code: code,
      name: product.spuName || product.name || code,
      codePrefix: product.spuPrefix || '',
      brand: product.brand || '',
      category1: product.category1 || '',
      category2: product.category2 || '',
      category3: product.category3 || '',
      source: product.codeSource || '存量',
      creator: product.creator || 'Admin',
      createdAt: product.createdAt || '',
      updater: product.updater || product.creator || 'Admin',
      updatedAt: product.updatedAt || product.createdAt || ''
    });
  });
  function spuVariants(code) { return products.filter(function (item) { return item.relatedSpu === code; }); }
  function spuLabel(code) { return String(code || '').indexOf('SPU-') === 0 ? String(code) : 'SPU ' + String(code || ''); }
  // SPU 与 SKU 的流水键隔离。保留完整已发 SPU，兼容数字类目与变长品牌码。
  function nextSpuSeq(prefix, stored) {
    var max = Math.max(stored || 0, issuedSequences.get('spu:' + prefix) || 0);
    spuRegistry.forEach(function (spu) {
      if (spu.codePrefix && spu.codePrefix !== prefix) return;
      if (!spu.code.startsWith(prefix)) return;
      var suffix = spu.code.slice(prefix.length);
      if (/^\d{3,}$/.test(suffix)) max = Math.max(max, Number(suffix));
    });
    return max + 1;
  }
  function buildSpuCode(form) {
    var prefix = spuPrefix(form);
    if (!prefix) return '';
    var seq = nextSpuSeq(prefix);
    var code = prefix + String(seq).padStart(3, '0');
    while (issuedSequences.has('used:' + code) && Number.isSafeInteger(seq)) {
      code = prefix + String(++seq).padStart(3, '0');
    }
    return code;
  }
  var issuedSequences = new Map();
  // 初始样例即使从列表删除，其编码仍参与流水上限计算。
  var initialSkus = ProductData.initialSkus;
  function nextSkuSeq(spuCode, countryCode) {
    return nextSequence(spuCode + (countryCode || 'GL'));
  }
  function buildSkuCode(spuCode, countryCode) {
    return spuCode + (countryCode || 'GL') + String(nextSkuSeq(spuCode, countryCode)).padStart(3, '0');
  }

  var filtered = products.slice(), selected = new Set(), editing = null;
  var currentListView = 'sku';
  var expandedSpus = new Set(['ARDH001']);
  var tableEl = document.querySelector('#productTable'), theadEl = document.querySelector('#productTableHead');
  var body = document.querySelector('#productTableBody'), count = document.querySelector('#resultCount'), empty = document.querySelector('#emptyState');
  function escapeHtml(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var logFieldLabels = { relatedSpu: '关联 SPU', model: '型号', identificationCode: '识别码', productSeries: '产品系列', brand: '品牌', newness: '新品/老品', fitType: '配货类型', category1: '一级类别', category2: '二级类别', name: '品名（中文）', englishName: '品名（英文）', productType: '产品类型', salesStatus: '销售状态', unit: '单位', owner: '产品负责人', hsCode: 'HS code', declarationValue: '申报价值（USD）', declareNameCn: '申报中文名', declareNameEn: '申报英文名', logistics: '物流属性', supplier: '默认供应商', proxySupplier: '代采供应商', supplierCount: '供应商数量', remark: '备注' };
  function detailValue(value) { return String(value === undefined || value === null || value === '' ? '未填写' : value); }
  function changeDetails(previous, current, fields) { return fields.filter(function (field) { return String(previous[field] === undefined || previous[field] === null ? '' : previous[field]) !== String(current[field] === undefined || current[field] === null ? '' : current[field]); }).map(function (field) { return logFieldLabels[field] + '：' + detailValue(previous[field]) + ' → ' + detailValue(current[field]); }).join('；'); }
  function addOperationLog(row, type, content, operator, time) { if (!content) return; row.operationLogs = Array.isArray(row.operationLogs) ? row.operationLogs : []; row.operationLogs.unshift({ type: type, content: content, reviewId: row.review && row.review.id, operator: operator || 'Admin', time: time || new Date().toISOString().slice(0, 16).replace('T', ' ') }); }
  function defaultOperationLogs(row) { return [{ type: '编辑', content: '型号：未填写 → ' + detailValue(row.model) + '；物流属性：未填写 → ' + detailValue(row.logistics) + '；默认供应商：未填写 → ' + detailValue(row.supplier) + '；供应商数量：0 → ' + detailValue(row.supplierCount), operator: row.updater || 'Admin', time: row.updatedAt || row.createdAt }, { type: '新增', content: '创建 SKU 产品档案：SKU：' + detailValue(row.sku) + '；品名（中文）：' + detailValue(row.name) + '；产品类型：' + detailValue(row.productType) + '；配货类型：' + detailValue(row.fitType), operator: row.creator || 'Admin', time: row.createdAt }]; }
  products.forEach(function (product) { if (typeof product.enabled !== 'boolean') product.enabled = true; if (typeof product.pushedEchang !== 'boolean') product.pushedEchang = false; if (typeof product.pushedLingxing !== 'boolean') product.pushedLingxing = false; if (!Array.isArray(product.operationLogs)) product.operationLogs = defaultOperationLogs(product); });
  function salesStatusClass(status) { return status === '在售' ? 'sale' : status === '在途' ? 'transit' : status === '清仓' ? 'clear' : status === '停售' ? 'stop' : status === '开发中' ? 'dev' : 'sale'; }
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
  function pruneEmptySpus(affectedCodes) {
    var removed = [];
    var seen = Object.create(null);
    (affectedCodes || []).forEach(function (code) {
      if (!code || code === '—' || seen[code]) return;
      seen[code] = true;
      var hasRemaining = products.some(function (p) { return p.relatedSpu === code; });
      if (hasRemaining) return;
      var idx = spuRegistry.findIndex(function (s) { return s.code === code; });
      if (idx === -1) return;
      var spu = spuRegistry[idx];
      // 保留已发 SPU 编码与流水上限，确保删除后不回收
      issuedSequences.set('used:' + spu.code, 1);
      var prefix = spu.codePrefix || '';
      if (!prefix) {
        var m = String(spu.code || '').match(/^(.*?)(\d{3,})$/);
        if (m) prefix = m[1];
      }
      if (prefix && String(spu.code).startsWith(prefix)) {
        var suffix = String(spu.code).slice(prefix.length);
        if (/^\d{3,}$/.test(suffix)) {
          issuedSequences.set('spu:' + prefix, Math.max(issuedSequences.get('spu:' + prefix) || 0, Number(suffix)));
        }
      }
      spuRegistry.splice(idx, 1);
      if (typeof expandedSpus !== 'undefined' && expandedSpus) expandedSpus.delete(code);
      removed.push(code);
    });
    return removed;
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
  // 仅为原型的初始样例指定审核状态，新增记录必须显式设置自己的状态。
  var currentOperator = 'Admin';
  var reviewSequence = 0;
  var sampleAuditStatuses = {
    ARDH001US001: '已通过', ARDH001EU002: '已通过', ARDH001GL003: '已驳回',
    MRDH001US001: '已通过', MRDH001EU002: '待审核', BARUSDH001: '已通过',
    'MIG-200A': '已通过', 'TIG-ROD-316L': '已通过', 'PLASMA-45': '草稿',
    'WELD-HELMET-01': '已通过', 'CABLE-35MM': '已通过', 'GAS-REGULATOR': '已通过'
  };
  products.forEach(function (p) {
    if (p.review) reviewSequence = Math.max(reviewSequence, p.review.id || 0);
    if (!p.auditStatus) p.auditStatus = sampleAuditStatuses[p.sku];
    if (p.sku === 'MRDH001EU002' && p.auditStatus === '待审核' && !p.review) startReview(p, '王正', p.updatedAt);
    if (p.sku === 'ARDH001GL003' && p.auditStatus === '已驳回' && !p.auditRejectReason) p.auditRejectReason = 'B端定制款需补充产品说明书链接及 UL 认证编号后再提交审核';
    if (!p.auditRejectReason) p.auditRejectReason = '';
  });
  function getRowAuditStatus(row) {
    var status = row && row.auditStatus;
    return ['草稿', '待审核', '已驳回', '已通过'].includes(status) ? status : '状态异常';
  }
  function getSpuAuditInfo(variants) {
    var list = variants || [];
    var counts = { draft: 0, pending: 0, approved: 0, rejected: 0 };
    list.forEach(function (v) {
      var st = getRowAuditStatus(v);
      if (st === '草稿') counts.draft++;
      else if (st === '待审核') counts.pending++;
      else if (st === '已驳回') counts.rejected++;
      else if (st === '已通过') counts.approved++;
    });
    var main = '草稿';
    if (counts.approved > 0) main = '已通过';
    else if (counts.pending > 0) main = '待审核';
    else if (counts.rejected > 0) main = '已驳回';
    else if (list.length && !counts.draft) main = '状态异常';
    return { main: main, counts: counts };
  }
  function renderAuditBadge(status, reason) {
    var st = status || '状态异常';
    if (st === '已通过') return '';
    var cls = st === '草稿' ? 'v2-audit-tag--draft' : (st === '待审核' ? 'v2-audit-tag--pending' : 'v2-audit-tag--rejected');
    if (st === '已驳回') {
      var tip = reason || '暂无驳回原因';
      return '<span class="v2-audit-tag v2-audit-tag--inline ' + cls + '" data-reject-tip="驳回原因：' + escapeHtml(tip) + '" tabindex="0">' + escapeHtml(st) + '</span>';
    }
    return '<span class="v2-audit-tag v2-audit-tag--inline ' + cls + '">' + escapeHtml(st) + '</span>';
  }
  var COL_CONFIG_KEY = 'product-list-v2-col-config-v9';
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
    { key: 'lingxingSku', label: '领星 SKU', width: 146 },
    { key: 'model', label: '型号', width: 124 },
    { key: 'brand', label: '品牌', width: 108 },
    { key: 'country', label: '国家', width: 72 },
    { key: 'category', label: '产品类目', width: 164 },
    { key: 'productType', label: '产品类型', width: 86 },
    { key: 'salesStatus', label: '销售状态', width: 88 },
    { key: 'unit', label: '单位', width: 66 },
    { key: 'owner', label: '产品负责人', width: 96 },
    { key: 'salesPlatforms', label: '销售平台', width: 158 },
    { key: 'purchaseCost', label: '最新采购价', width: 118 },
    { key: 'leadTime', label: '交期', width: 78 },
    { key: 'erpPush', label: 'ERP 推送状态', width: 140 },
    { key: 'barcode', label: '识别码', width: 142, defaultVisible: false },
    { key: 'fitType', label: '配货类型', width: 96, defaultVisible: false },
    { key: 'logistics', label: '物流属性', width: 88, defaultVisible: false },
    { key: 'supplier', label: '供应商', width: 168, defaultVisible: false },
    { key: 'proxySupplier', label: '代采供应商', width: 168, defaultVisible: false },
    { key: 'remark', label: '备注', width: 128, defaultVisible: false },
    { key: 'creator', label: '创建人', width: 84, defaultVisible: false },
    { key: 'createdAt', label: '创建时间', width: 142, defaultVisible: false },
    { key: 'updater', label: '更新人', width: 84, defaultVisible: false },
    { key: 'updatedAt', label: '更新时间', width: 142, defaultVisible: false }
  ];
  var SPU_COLUMNS = [
    { key: 'code', label: 'SPU', width: 176, locked: true },
    { key: 'name', label: 'SPU 名称', width: 224, locked: true },
    { key: 'brand', label: '品牌', width: 108 },
    { key: 'category', label: '产品类目', width: 176 },
    { key: 'remark', label: 'SPU 描述', width: 210 },
    { key: 'variantCount', label: 'SKU 数', width: 82 },
    { key: 'creator', label: '创建人', width: 88 },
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
  function copyTextToClipboard(text, msg, notify = toast, container = document.body) {
    var str = String(text || '');
    if (!str) { notify('无可复制的编码'); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(function () { notify(msg); }).catch(function () { fallbackCopy(str, msg, notify, container); });
    } else {
      fallbackCopy(str, msg, notify, container);
    }
  }
  function fallbackCopy(str, msg, notify, container) {
    var ta = document.createElement('textarea');
    ta.value = str;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    container.appendChild(ta);
    ta.select();
    try { notify(document.execCommand('copy') ? msg : '复制失败，请手动复制'); } catch (e) { notify('复制失败，请手动复制'); }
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
      case 'salesStatus': return '<td><span class="status ' + salesStatusClass(row.salesStatus || '在售') + '"' + (row.salesStatus === '在途' ? ' title="对应领星「待售」"' : '') + '>' + escapeHtml(row.salesStatus || '在售') + '</span></td>';
      case 'auditStatus': return '<td>' + renderAuditBadge(getRowAuditStatus(row), row.auditRejectReason) + '</td>';
      case 'unit': return '<td>' + escapeHtml(row.unit || '—') + '</td>';
      case 'owner': return '<td>' + escapeHtml(row.owner || '—') + '</td>';
      case 'salesPlatforms':
        var plats = Array.isArray(row.salesPlatforms) ? row.salesPlatforms.filter(Boolean) : [];
        var platFull = plats.join('、');
        return '<td>' + (platFull ? '<span class="v2-spu-desc-cell" title="' + escapeHtml(platFull) + '">' + escapeHtml(platFull) + '</span>' : '<span class="v2-muted">—</span>') + '</td>';
      case 'purchaseCost': return '<td>' + (row.price && row.price !== '—'
        ? '<button type="button" class="v2-cost-history-link" data-open-po-history="' + row.id + '" title="点击查看该 SKU 历史采购记录">' + escapeHtml(row.price) + '</button>'
        : '<span class="v2-muted">—</span>') + '</td>';
      case 'leadTime': return '<td>' + escapeHtml(row.leadTime || '—') + '</td>';
      case 'supplier': return '<td><span class="supplier-text" title="' + escapeHtml(row.supplier || '') + '">' + escapeHtml(row.supplier || '—') + '</span></td>';
      case 'proxySupplier': return '<td><span class="supplier-text" title="' + escapeHtml(row.proxySupplier || '') + '">' + escapeHtml(row.proxySupplier || '—') + '</span></td>';
      case 'remark': return '<td><span class="remark-text" title="' + escapeHtml(row.remark || '') + '">' + escapeHtml(row.remark || '—') + '</span></td>';
      case 'erpPush':
        return '<td><div class="v2-erp-push-tags">'
          + erpTag(row, 'Echang', '易仓')
          + erpTag(row, 'Lingxing', '领星')
          + '</div></td>';
      case 'creator': return '<td>' + escapeHtml(row.creator || 'Admin') + '</td>';
      case 'createdAt': return '<td>' + escapeHtml(row.createdAt || '—') + '</td>';
      case 'updater': return '<td>' + escapeHtml(row.updater || row.creator || 'Admin') + '</td>';
      case 'updatedAt': return '<td>' + escapeHtml(row.updatedAt || row.createdAt || '—') + '</td>';
      default: return '<td>—</td>';
    }
  }
  function renderSpuCell(key, spu, variants, countries, catPath) {
    switch (key) {
      case 'code':
        var aiCode = getSpuAuditInfo(variants);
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
      case 'brand': return '<td>' + escapeHtml(spu.brand || '—') + '</td>';
      case 'category': return '<td><span class="category-text" title="' + escapeHtml(catPath) + '">' + escapeHtml(catPath) + '</span></td>';
      case 'remark': return '<td>' + (spu.remark ? '<span class="v2-spu-desc-cell" title="' + escapeHtml(spu.remark) + '">' + escapeHtml(spu.remark) + '</span>' : '<span class="v2-muted">—</span>') + '</td>';
      case 'variantCount': return '<td><button type="button" class="spu-variant-count-btn" data-spu-expand="' + escapeHtml(spu.code) + '" title="点击展开/收起下属 SKU">' + variants.length + ' 个</button></td>';
      case 'auditStatus':
        var ai = getSpuAuditInfo(variants);
        var subBadge = '';
        if (ai.main === '已通过' && ai.counts.pending > 0) subBadge = '<span class="v2-audit-sub-badge">待审 ' + ai.counts.pending + '</span>';
        else if (ai.main === '已通过' && ai.counts.draft > 0) subBadge = '<span class="v2-audit-sub-badge v2-audit-sub-badge--draft">草稿 ' + ai.counts.draft + '</span>';
        var rejReason = (variants.find(function (v) { return v.auditRejectReason; }) || {}).auditRejectReason || '';
        return '<td><div class="v2-audit-cell">' + renderAuditBadge(ai.main, rejReason) + subBadge + '</div></td>';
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
  function renderSkuActionPills(row) {
    return '<div class="v2-pill-actions">'
      + '<button type="button" class="v2-action-pill v2-action-pill--primary" data-action="edit" data-id="' + row.id + '">编辑</button>'
      + (isComboProduct(row) ? '' : '<button type="button" class="v2-action-pill v2-action-pill--success" data-action="copy" data-id="' + row.id + '">复制</button>')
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
    var fixedDataCount = currentListView === 'spu' ? 2 : FIXED_LEFT_DATA_COUNT;
    var stickyLeftCount = Math.min(1 + fixedDataCount, Math.max(0, colCount - 1));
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
  var SKU_TH_TOOLTIPS = {
    lingxingSku: '与领星 ERP 对应的本地 SKU 编码；复制新建的 SKU 保存后将自动等于新 SKU 并回写至「SKU 映射」。',
    purchaseCost: '单品取最近一次有效采购单价，组合品按各子件最新采购价乘以配比后求和。',
    erpPush: '展示该 SKU 推送至易仓、领星的同步状态；仅「已通过」审核的 SKU 允许推送。'
  };
  function renderThHelp(tip) {
    if (!tip) return '';
    return '<span class="ui-help-icon v2-th-help" tabindex="0" role="img" aria-label="' + escapeHtml(tip) + '" data-tooltip="' + escapeHtml(tip) + '">?</span>';
  }
  function renderSkuView() {
    var visibleCols = getVisibleCols('sku');
    var totalWidth = 48 + 196 + visibleCols.reduce(function (sum, c) { return sum + getColWidth('sku', c); }, 0);
    tableEl.className = 'product-table ui-table v2-sku-table';
    tableEl.style.minWidth = totalWidth + 'px';
    theadEl.innerHTML = '<tr>'
      + '<th style="width:48px;min-width:48px"><input id="selectAll" type="checkbox" aria-label="全选"></th>'
      + visibleCols.map(function (c) { var w = getColWidth('sku', c); var thCopy = COPYABLE_CODE_COLS[c.key] ? '<button type="button" class="v2-th-copy-btn" data-copy-col="' + c.key + '" data-copy-label="' + escapeHtml(c.label) + '" title="复制当前列表全部' + escapeHtml(c.label) + '" aria-label="复制' + escapeHtml(c.label) + '">' + V2_COPY_SVG + '</button>' : ''; var thHelp = renderThHelp(SKU_TH_TOOLTIPS[c.key]); return '<th class="v2-resizable-th" data-col-key="' + c.key + '" style="width:' + w + 'px;min-width:' + w + 'px' + (c.key === 'image' ? ';text-align:center' : '') + '"><span class="v2-th-inner"><span>' + escapeHtml(c.label) + '</span>' + thHelp + thCopy + '</span><span class="v2-col-resizer" data-col-resize="' + c.key + '" title="拖动调整列宽（双击恢复默认）"></span></th>'; }).join('')
      + '<th style="width:196px;min-width:196px">操作</th>'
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
    var spuWrap = document.querySelector('.table-wrap');
    if (spuWrap) spuWrap.classList.add('is-spu-card-view');
    tableEl.className = 'product-table ui-table v2-spu-table';
    tableEl.style.minWidth = totalWidth + 'px';
    theadEl.innerHTML = '<tr>'
      + '<th style="width:46px;min-width:46px"><button type="button" class="document-expand expand-all' + (allExpanded ? ' is-expanded' : '') + '" id="expandAllSpuBtn" aria-expanded="' + allExpanded + '" aria-label="' + (allExpanded ? '收起全部 SPU' : '展开全部 SPU') + '" title="' + (allExpanded ? '收起全部 SPU' : '展开全部 SPU') + '"></button></th>'
      + visibleCols.map(function (c) { var w = getColWidth('spu', c); var thCopy = COPYABLE_CODE_COLS[c.key] ? '<button type="button" class="v2-th-copy-btn" data-copy-col="' + c.key + '" data-copy-label="' + escapeHtml(c.label) + '" title="复制当前列表全部' + escapeHtml(c.label) + '" aria-label="复制' + escapeHtml(c.label) + '">' + V2_COPY_SVG + '</button>' : ''; return '<th class="v2-resizable-th" data-col-key="' + c.key + '" style="width:' + w + 'px;min-width:' + w + 'px' + (c.key === 'image' ? ';text-align:center' : '') + '"><span class="v2-th-inner"><span>' + escapeHtml(c.label) + '</span>' + thCopy + '</span><span class="v2-col-resizer" data-col-resize="' + c.key + '" title="拖动调整列宽（双击恢复默认）"></span></th>'; }).join('')
      + '<th style="width:176px;min-width:176px">操作</th>'
      + '</tr>';
    body.innerHTML = spuEntries.map(function (entry, entryIdx) {
      var spu = entry.spu, variants = entry.variants, isOpen = expandedSpus.has(spu.code);
      var countries = [];
      variants.forEach(function (v) { if (v.country && countries.indexOf(v.country) === -1) countries.push(v.country); });
      var catPath = formatCategoryPath(spu);
      var mainRow = '<tr class="spu-card-head' + (isOpen ? ' is-expanded' : ' is-collapsed') + '">'
        + '<td><button type="button" class="document-expand' + (isOpen ? ' is-expanded' : '') + '" data-spu-expand="' + escapeHtml(spu.code) + '" aria-expanded="' + isOpen + '" aria-label="' + (isOpen ? '收起 SKU' : '展开 SKU') + '" title="' + (isOpen ? '收起 SKU' : '展开 SKU') + '"></button></td>'
        + visibleCols.map(function (c) { return renderSpuCell(c.key, spu, variants, countries, catPath); }).join('')
        + '<td><div class="v2-text-actions">'
        + '<button type="button" class="ui-text-action v2-text-btn--primary" data-spu-add-variant="' + escapeHtml(spu.code) + '">新增 SKU</button>'
        + '<button type="button" class="ui-text-action v2-text-btn--muted" data-spu-log="' + escapeHtml(spu.code) + '">日志</button>'
        + '</div></td>'
        + '</tr>';
      var spacerRow = entryIdx < spuEntries.length - 1 ? '<tr class="spu-card-spacer" aria-hidden="true"><td colspan="' + totalCols + '"></td></tr>' : '';
      if (!isOpen) return mainRow + spacerRow;
      var subRows = variants.map(function (v) {
        var vCombo = isComboProduct(v);
        var erpHtml = '<div class="v2-erp-push-tags">'
          + erpTag(v, 'Echang', '易仓')
          + erpTag(v, 'Lingxing', '领星')
          + '</div>';
        return '<tr>'
          + '<td><span class="v2-img-cell v2-img-cell--sm">' + THUMB_SVG + '</span></td>'
          + '<td><div class="sku-cell v2-copy-cell"><button type="button" class="link v2-mono-code" data-action="view" data-id="' + v.id + '">' + escapeHtml(v.sku) + '</button>' + renderCopyBtn(v.sku) + (vCombo ? '<button type="button" class="sku-type-tag combo" data-action="combo" data-id="' + v.id + '">组合</button>' : '') + renderAuditBadge(getRowAuditStatus(v), v.auditRejectReason) + '</div></td>'
          + '<td><span class="v2-name-text" title="' + escapeHtml(v.name) + '">' + escapeHtml(v.name) + '</span></td>'
          + '<td>' + (v.lingxingSku && v.lingxingSku !== '—' ? '<div class="v2-copy-cell"><span class="lingxing-sku v2-mono-code v2-copy-text">' + escapeHtml(v.lingxingSku) + '</span>' + renderCopyBtn(v.lingxingSku) + '</div>' : '<span class="v2-muted">—</span>') + '</td>'
          + '<td>' + (v.model && v.model !== '—' ? '<div class="v2-copy-cell"><span class="v2-copy-text">' + escapeHtml(v.model) + '</span>' + renderCopyBtn(v.model) + '</div>' : '<span class="v2-muted">—</span>') + '</td>'
          + '<td>' + (v.country ? '<span class="v2-country-tag">' + escapeHtml(v.country) + '</span>' : '<span class="v2-muted">—</span>') + '</td>'
          + '<td>' + escapeHtml(v.unit || '—') + '</td>'
          + '<td><span class="status ' + salesStatusClass(v.salesStatus || '在售') + '"' + (v.salesStatus === '在途' ? ' title="对应领星「待售」"' : '') + '>' + escapeHtml(v.salesStatus || '在售') + '</span></td>'
          + '<td>' + escapeHtml(v.owner || '—') + '</td>'
          + '<td>' + erpHtml + '</td>'
          + '<td>' + renderSkuActionPills(v) + '</td>'
          + '</tr>';
      }).join('');
      return mainRow + '<tr class="spu-variants-row"><td colspan="' + totalCols + '"><div class="spu-variants-panel"><div class="spu-variants-card"><table class="spu-variants-subtable"><thead><tr><th style="width:58px">图片</th><th style="width:206px"><span class="v2-th-inner"><span>SKU</span><button type="button" class="v2-th-copy-btn" data-copy-spu-variants="' + escapeHtml(spu.code) + '" title="复制该 SPU 下全部 SKU" aria-label="复制 SKU">' + V2_COPY_SVG + '</button></span></th><th>品名</th><th style="width:146px">领星 SKU</th><th style="width:116px">型号</th><th style="width:68px">国家</th><th style="width:56px">单位</th><th style="width:82px">销售状态</th><th style="width:86px">产品负责人</th><th style="width:140px"><span class="v2-th-inner"><span>ERP 推送状态</span>' + renderThHelp(SKU_TH_TOOLTIPS.erpPush) + '</span></th><th style="width:188px">操作</th></tr></thead><tbody>' + subRows + '</tbody></table></div></div></td></tr>' + spacerRow;
    }).join('');
    syncStickyOffsets();
  }
  function latestChildPrice(product) {
    if (!product || isComboProduct(product)) return null;
    var value = product.price;
    if (Array.isArray(product.purchaseHistory) && product.purchaseHistory.length) {
      var latest = getSkuPurchaseHistory(product).find(function (order) { return order.status !== '已取消'; });
      if (!latest) return null;
      value = latest.isTaxed ? latest.taxedPrice : latest.untaxedPrice;
    }
    if (value == null || String(value).trim() === '') return null;
    var amount = Number(value);
    return Number.isFinite(amount) && amount >= 0 ? amount : null;
  }

  // 每个子件只按配比计价一次，供应商顺序和备选报价不参与计算。
  function comboLatestPrice(items, bySku) {
    if (!items || !items.length) return '—';
    var total = 0;
    for (var item of items) {
      var price = latestChildPrice(bySku.get(item.sku));
      var quantity = Number(item.quantity);
      if (price === null || !Number.isSafeInteger(quantity) || quantity < 1) return '—';
      total += Math.round(price * 100) * quantity;
    }
    return (total / 100).toFixed(2);
  }

  function refreshComboPrices() {
    var bySku = new Map(products.map(function (row) { return [row.sku, row]; }));
    products.forEach(function (row) {
      if (isComboProduct(row)) row.price = comboLatestPrice(row.comboItems, bySku);
    });
  }

  refreshComboPrices();
  var syncProducts = ProductData.trackProducts(products, function () { return catalog; });
  function render() {
    refreshComboPrices();
    syncProducts();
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
      var skuWrap = document.querySelector('.table-wrap');
      if (skuWrap) skuWrap.classList.remove('is-spu-card-view');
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
    var moreMenuEl = document.querySelector('#moreMenu');
    var kindSwitcherEl = document.querySelector('.product-kind-switcher');
    var addComboEl = document.querySelector('#addComboButton');
    var batchEl = document.querySelector('#batchButton');
    var auditToolbarEl = document.querySelector('#auditButton');
    var submitAuditToolbarEl = document.querySelector('#submitAuditButton');
    if (pushMenuEl) pushMenuEl.hidden = isSpu;
    if (pushRecordsEl) pushRecordsEl.hidden = isSpu;
    if (moreMenuEl) moreMenuEl.hidden = isSpu;
    if (kindSwitcherEl) kindSwitcherEl.hidden = isSpu;
    if (addComboEl) addComboEl.hidden = isSpu;
    if (batchEl) batchEl.hidden = isSpu;
    if (auditToolbarEl) auditToolbarEl.hidden = isSpu;
    if (submitAuditToolbarEl) submitAuditToolbarEl.hidden = isSpu;
    document.querySelector('#withdrawAuditButton').hidden = isSpu;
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
    var skuOnlyQueryIds = ['#colorFilter', '#sizeFilter', '#specialTagFilter', '#productType', '#salesPlatformFilter', '#supplierFilter', '#fitTypeMulti', '#salesStatus', '#logisticsMulti', '#remarkQuery', '#enabledStatus', '#pushedEchang', '#pushedLingxing'];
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
  var CATEGORY_TREE, COMBO_BRAND_CODES, COMBO_COUNTRY_CODES, VARIANT_ATTR_CATALOG;

  function loadProductOptions() {
    var data = catalog.data;
    function names(key) { return data[key].map(function (item) { return item.name; }); }
    defaultBrands = data.brand.map(ProductData.brandName);
    SPU_BRAND_CODES = Object.create(null);
    COMBO_BRAND_CODES = data.brand.map(function (item) {
      var name = ProductData.brandName(item);
      SPU_BRAND_CODES[name] = item.code;
      return { name: name, code: item.code };
    });
    SKU_COUNTRY_CODES = COMBO_COUNTRY_CODES = data.country;
    unitOptions = names('unit');
    VARIANT_ATTR_CATALOG = [{ id: 'color', name: '颜色' }, { id: 'size', name: '尺码' }]
      .concat(catalog.specAttrs).map(function (attr) {
        return { key: ProductData.variantKey(attr.id), label: attr.name, options: names(attr.id) };
      });
    function children(parent) {
      return catalog.categories.filter(function (c) { return c.parentId === parent; });
    }
    CATEGORY_TREE = children(null).map(function (first) {
      return { name: first.name, code: first.code, children: children(first.id).map(function (second) {
        return { name: second.name, children: children(second.id).map(function (c) { return c.name; }) };
      }) };
    });
    function syncFilter(id, items, key) {
      var el = document.getElementById(id);
      var old = el.value;
      el.options.length = 1;
      items.forEach(function (item) { el.add(new Option(item.name + ' (' + item.code + ')', item[key])); });
      if (items.some(function (item) { return item[key] === old; })) el.value = old;
    }
    syncFilter('brandFilter', COMBO_BRAND_CODES, 'name');
    syncFilter('countryFilter', SKU_COUNTRY_CODES, 'code');
  }
  function syncSpuFields() {
    spuRegistry.forEach(function (spu) {
      var variant = products.find(function (row) { return row.relatedSpu === spu.code; });
      if (!variant) return;
      ['brand', 'category1', 'category2', 'category3'].forEach(function (key) { spu[key] = variant[key]; });
    });
  }
  loadProductOptions();
  syncSpuFields();
  function storeQuickValue(key, name, code) {
    var list = catalog.data[key];
    var id = key + '-qa-' + Date.now();
    if (!code) {
      var n = list.length + 1;
      do { code = 'U' + n++; } while (list.some(function (item) { return item.code === code; }));
    }
    list.push(ProductData.makeDictItem(id, name, name, code, (list.length + 1) * 10, {
      updatedBy: currentOperator, updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
      remark: '从「产品列表」建品快捷新增'
    }));
    ProductData.saveCatalog(catalog);
    loadProductOptions();
  }
  function persistQuickBrand(name, code) {
    storeQuickValue('brand', name.trim(), code.trim().toUpperCase());
  }
  function quickCategoryParent(level, first, second) {
    if (level === 1) return null;
    return ProductData.categoryPath(catalog.categories, first, second)[level - 2];
  }
  function persistQuickCategory(opts) {
    var parent = quickCategoryParent(opts.level, opts.parentL1, opts.parentL2);
    if (opts.level > 1 && !parent) return '上级类目已变化，请重新选择';
    var code = ProductData.nextCategoryCode(catalog, parent && parent.id);
    var error = ProductData.categoryCodeError(catalog.categories, parent && parent.id, code);
    if (error) return error;
    catalog.categories.push({
      id: 'c-qa-' + Date.now(), parentId: parent && parent.id, name: opts.name.trim(),
      code: code, sort: (catalog.categories.length + 1) * 10,
      updatedBy: currentOperator, updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
      logs: []
    });
    ProductData.saveCatalog(catalog);
    loadProductOptions();
  }
  window.addEventListener('storage', function (event) {
    if (event.key !== ProductData.catalogKey) return;
    catalog = ProductData.readCatalog();
    loadProductOptions();
    products.forEach(function (row) { ProductData.refreshLabels(row, catalog); });
    syncSpuFields();
    render();
  });
  // 其他窗口可能在填表期间移除了选项。只检查将要写入的值，避免无关变更打断建品。
  function removedOption() {
    toast('所选属性已变更，请重新选择后再保存', 'warning');
    return true;
  }
  function staleSkuOptions(spu, drafts) {
    if (spu.brand && !defaultBrands.includes(spu.brand)) return removedOption();
    var first = CATEGORY_TREE.find(function (item) { return item.name === spu.category1; });
    if (spu.category1 && !first) return removedOption();
    var second = first && first.children.find(function (item) { return item.name === spu.category2; });
    if (spu.category2 && !second) return removedOption();
    return drafts.some(function (d) {
      if (d.country && !SKU_COUNTRY_CODES.some(function (item) { return item.code === d.country; })) return removedOption();
      if (d.unit && !unitOptions.includes(d.unit)) return removedOption();
      return d.variantRows.some(function (v) {
        if (!v.attrKey || !v.values.length) return false;
        var def = findVariantAttrDef(v.attrKey);
        return v.values.some(function (value) {
          return (!def || !def.options.includes(value)) && removedOption();
        });
      });
    });
  }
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
    var boundSpu = options && options.spu ? options.spu : null;
    editing = row || null;
    var product = row || { sku: '', barcode: '', name: '', specification: '', status: '可售', logistics: '普货', supplier: '', price: '—', createdAt: '', icon: '◈', productType: '单品', comboItems: [], country: 'GL' };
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
    var copyOriginSku=product.copySourceSku||'',editorSpuCode=String(product.relatedSpu||'').trim(),editorVariantCount=editorSpuCode&&editorSpuCode!=='—'?spuVariants(editorSpuCode).filter(function(item){return !row||item.id!==row.id;}).length:0,editorSubtitle=(product.name||'请完善产品基础信息')+(editorSpuCode&&editorSpuCode!=='—'?'　·　'+spuLabel(editorSpuCode)+(editorVariantCount?'（同 SPU 已有 '+editorVariantCount+' 个变体）':''):'')+(copyOriginSku?'　·　复制自 '+copyOriginSku:''),clearanceBatchActions='<div class="batch-fill__actions"><button type="button" class="ui-batch-fill-button" data-batch-cancel>取消</button><button type="button" class="ui-batch-fill-button ui-batch-fill-button--primary" data-batch-confirm>确认</button></div>',clearanceFeeBlock='<div class="clearance-fee-block"><div class="clearance-fee-head"><h3>清关费用</h3></div><div class="clearance-table-wrap"><table class="clearance-table"><thead><tr><th>序号</th><th>国家</th><th>清关 HS CODE<button type="button" class="batch-fill-trigger" data-clearance-batch="hsCode">批量</button><div class="ui-batch-fill-popover" data-clearance-batch-panel="hsCode" hidden><div class="batch-fill"><div class="ui-batch-fill-control"><input data-batch-value inputmode="numeric" maxlength="10" placeholder="请输入 HS CODE"></div>'+clearanceBatchActions+'</div></div></th><th>清关单价<button type="button" class="batch-fill-trigger" data-clearance-batch="unitPrice">批量</button><div class="ui-batch-fill-popover" data-clearance-batch-panel="unitPrice" hidden><div class="batch-fill"><div class="ui-batch-fill-control"><input data-batch-value inputmode="decimal" placeholder="请输入金额"><select data-batch-currency>'+clearanceCurrencies.map(function(item){return '<option value="'+item+'"'+(item==='CNY'?' selected':'')+'>'+item+'</option>';}).join('')+'</select></div>'+clearanceBatchActions+'</div></div></th><th>清关税率<button type="button" class="batch-fill-trigger" data-clearance-batch="taxRate">批量</button><div class="ui-batch-fill-popover" data-clearance-batch-panel="taxRate" hidden><div class="batch-fill"><div class="ui-batch-fill-control"><input data-batch-value inputmode="decimal" placeholder="请输入税率"><span>%</span></div>'+clearanceBatchActions+'</div></div></th><th>备注</th><th>操作</th></tr></thead><tbody data-clearance-rows></tbody></table><div class="clearance-add-row"><button type="button" class="clearance-add-button" data-clearance-add aria-label="添加国家">＋</button><span class="clearance-add-text">添加国家</span></div></div></div>';
    mask.innerHTML='<section class="sku-editor" role="dialog" aria-modal="true" aria-label="SKU 信息">'
      +'<header class="sku-editor-head"><div class="editor-product"><span class="editor-thumb">'+product.icon+'</span><div><h1>SKU信息 <b>'+ (product.sku||'新建 SKU') +'</b></h1><p title="'+escapeHtml(editorSubtitle)+'">'+escapeHtml(editorSubtitle)+'</p></div></div><button class="editor-x" type="button" data-editor-close aria-label="关闭">×</button></header>'
      +'<div class="sku-editor-body"><main class="editor-content">'
      +'<section id="basic" class="editor-section"><h2>基本信息</h2><div class="editor-grid"><label class="required"><i class="required-mark">*</i>SPU<input data-field="relatedSpu" value="'+escapeHtml(product.relatedSpu||'')+'" placeholder="请先选择或新建 SPU" readonly></label><label class="required"><i class="required-mark">*</i>SKU<input data-field="sku" value="'+escapeHtml(product.sku||'')+'" placeholder="保存时按规则自动生成" readonly></label><label class="required"><i class="required-mark">*</i>品名（中文）<input data-field="name" value="'+escapeHtml(product.name)+'"></label><label>品名（英文）<input data-field="englishName" value="'+escapeHtml(product.englishName||'')+'" placeholder="请输入英文品名" inputmode="latin"></label><label class="required"><i class="required-mark">*</i>产品类型<select data-field="productType"><option '+(product.productType==='单品'||!product.productType?'selected':'')+'>单品</option><option '+(product.productType==='组合品'?'selected':'')+'>组合品</option></select></label><label class="required"><i class="required-mark">*</i>配货类型<select data-field="fitType"><option value="">请选择配货类型</option><option value="普货" '+(product.fitType==='普货'?'selected':'')+'>普货</option><option value="配件" '+(product.fitType==='配件'?'selected':'')+'>配件</option><option value="耗材&辅料" '+(product.fitType==='耗材&辅料'?'selected':'')+'>耗材&辅料</option></select></label><label>型号<input data-field="model" value="'+escapeHtml(product.model||'')+'" placeholder="沿用供应商型号或自动生成"></label><label>国家<select data-field="country">'+SKU_COUNTRY_CODES.map(function(c){return '<option value="'+c.code+'"'+(String(product.country||'GL')===c.code?' selected':'')+'>'+c.name+' ('+c.code+')</option>';}).join('')+'</select></label><label>颜色<input data-field="color" value="'+escapeHtml(product.color||'')+'" placeholder="不进编码，仅作属性"></label><label>尺码<input data-field="size" value="'+escapeHtml(product.size||'')+'" placeholder="不进编码，仅作属性"></label><label>识别码<input data-field="identificationCode" value="'+escapeHtml(product.identificationCode||'')+'" placeholder="请输入识别码"></label><label>产品系列<input data-field="productSeries" value="'+escapeHtml(product.productSeries||'')+'" placeholder="请输入产品系列"></label><label class="required"><i class="required-mark">*</i>品牌<input data-field="brand" value="'+escapeHtml(product.brand||'')+'" placeholder="请选择品牌"></label><label>新品/老品<select data-field="newness"><option value="">请选择新品/老品</option><option value="新品" '+(product.newness==='新品'?'selected':'')+'>新品</option><option value="老品" '+(product.newness==='老品'?'selected':'')+'>老品</option><option value="待识别" '+(product.newness==='待识别'?'selected':'')+'>待识别</option></select></label><label>销售状态<select data-field="salesStatus"><option '+(product.salesStatus==='开发中'||!product.salesStatus?'selected':'')+'>开发中</option><option '+(product.salesStatus==='在途'?'selected':'')+'>在途</option><option '+(product.salesStatus==='在售'?'selected':'')+'>在售</option><option '+(product.salesStatus==='清仓'?'selected':'')+'>清仓</option><option '+(product.salesStatus==='停售'?'selected':'')+'>停售</option></select></label><label class="required"><i class="required-mark">*</i>一级类别<input data-field="category1" value="'+escapeHtml(product.category1||'')+'" placeholder="请输入一级类别"></label><label class="required"><i class="required-mark">*</i>二级类别<input data-field="category2" value="'+escapeHtml(product.category2||'')+'" placeholder="请输入二级类别"></label><label class="required"><i class="required-mark">*</i>单位<input data-field="unit" value="'+escapeHtml(product.unit||'')+'" placeholder="请输入单位"></label><label class="required"><i class="required-mark">*</i>产品负责人<select data-field="owner"><option '+(product.owner==='Admin'||!product.owner?'selected':'')+'>Admin</option><option '+(product.owner==='张三'?'selected':'')+'>张三</option><option '+(product.owner==='李四'?'selected':'')+'>李四</option></select></label><label class="wide editor-note-field"><span class="editor-field-label">备注</span><textarea data-field="remark" placeholder="请输入备注">'+escapeHtml(product.remark||'')+'</textarea></label></div></section>'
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
      +'<section id="materials" class="editor-section"><h2>关联辅料</h2><div class="material-table-wrap"><table class="editor-material-table"><thead><tr><th>序号</th><th>辅料品名 / 辅料SKU</th><th>单位成本</th><th>辅料比例 <span class="material-help">i</span></th><th>备注</th><th>操作</th></tr></thead><tbody data-material-rows></tbody><tfoot><tr><td colspan="6"><strong>总计</strong><span>成本：<b data-material-total>0.0000</b></span></td></tr></tfoot></table></div></section>'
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
      mask.querySelector('[data-material-rows]').innerHTML = materialRows.map(function (row, index) { var selectedName = row.name ? (row.name + ' / ' + row.sku) : ''; return '<tr data-material-index="' + index + '"><td>' + (index + 1) + '</td><td><div class="material-selector"><input class="material-picker-input" data-material-picker="' + index + '" value="' + escapeHtml(selectedName) + '" placeholder="搜索辅料品名 / 辅料SKU" readonly>' + (activeMaterialPicker === index ? picker : '') + '</div></td><td><input class="v2-readonly-input" data-material-field="cost" value="' + escapeHtml(row.cost) + '" placeholder="自动带入" readonly disabled tabindex="-1"></td><td><input data-material-field="ratio" value="' + escapeHtml(row.ratio) + '" placeholder="请输入比例"></td><td><input data-material-field="remark" value="' + escapeHtml(row.remark) + '" placeholder="请输入备注"></td><td><button type="button" class="link danger-link material-remove-button" data-material-remove="' + index + '">删除</button></td></tr>'; }).join('') + '<tr class="material-add-row"><td><button type="button" class="material-add-button" data-material-add aria-label="新增关联辅料">＋</button></td><td colspan="5"><span>新增关联辅料</span></td></tr>';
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
        if(editing){
          var changedContent=changeDetails(editing,data,Object.keys(logFieldLabels));
          Object.assign(editing,data);
          addOperationLog(editing,'编辑',changedContent,'Admin',savedAt);
        }else{
          var newProduct=Object.assign({id:Date.now(),barcode:'—',createdAt:savedAt,icon:'◈'},data,{auditStatus:'草稿',auditRejectReason:'',pushedEchang:false,pushedLingxing:false});
          addOperationLog(newProduct,'新增','在 SPU '+boundSpuCode+' 下创建 SKU：'+detailValue(newProduct.sku)+'；品名（中文）：'+detailValue(newProduct.name)+'；型号：'+detailValue(newProduct.model),'Admin',savedAt);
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
    ['#brandFilter', '#countryFilter', '#salesPlatformFilter', '#supplierFilter', '#colorFilter', '#sizeFilter', '#specialTagFilter', '#productType', '#salesStatus', '#auditStatusFilter', '#owner', '#enabledStatus', '#creator', '#pushedEchang', '#pushedLingxing'].forEach(function (sel) {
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
      { type: '编辑', content: '最近更新 SPU 资料', operator: spu.updater || spu.creator || 'Admin', time: spu.updatedAt || spu.createdAt || '—' }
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
    mask.addEventListener('click', function (event) { if (event.target === mask || event.target.closest('[data-delete-cancel]')) { mask.remove(); return; } if (event.target.closest('[data-delete-confirm]')) { var index = products.indexOf(row); if (index > -1) products.splice(index, 1); selected.delete(row.id); filtered = filtered.filter(function (item) { return item.id !== row.id; }); var pruned = pruneEmptySpus([row.relatedSpu]); mask.remove(); render(); toast('已删除 SKU：' + row.sku + (pruned.length ? '（同步删除空 SPU：' + pruned.join('、') + '）' : '')); } });
  }
  // 每次提审生成独立对象。旧审核弹窗只对当时的申请有效。
  function startReview(row, submitter, time) {
    row.auditStatus = '待审核';
    row.auditRejectReason = '';
    row.review = { id: ++reviewSequence, submitter: submitter, submittedAt: time };
  }
  function registerNewSku(row) {
    if (row.auditStatus === '待审核') {
      startReview(row, currentOperator, row.createdAt);
      row.operationLogs[0].reviewId = row.review.id;
    }
    products.unshift(row);
  }
  function businessDataChanged(before, after) {
    // 切换文档分类、图片页签或搜索子件不构成业务变更。
    function snapshot(form) {
      var fields = Object.assign({}, form);
      ['mediaTab', 'searchKw', 'docTab', 'docUploadCat', 'certUploadType', 'imgUrlOpen', 'imgUrlDraft', 'ecnSyncPrompt'].forEach(function (key) { delete fields[key]; });
      return JSON.stringify(fields);
    }
    return snapshot(before) !== snapshot(after);
  }
  function returnToDraft(row, reason, time) {
    if (row.auditStatus !== '待审核') return false;
    row.auditStatus = '草稿';
    row.updater = currentOperator;
    row.updatedAt = time || new Date().toISOString().slice(0, 16).replace('T', ' ');
    addOperationLog(row, '审核', reason + '，已转为草稿，需重新提交审核', currentOperator, row.updatedAt);
    row.review = null;
    return true;
  }
  function submitEditedSku(row, now) {
    var resubmit = row.auditStatus !== '草稿';
    startReview(row, currentOperator, now);
    addOperationLog(row, '编辑', resubmit ? '修改资料并重新提交审核' : '提交新品审核', currentOperator, now);
  }
  function reviewSnapshotIsCurrent(rows, snapshot) {
    return rows.every(function (row, i) {
      return products.includes(row) && row.auditStatus === '待审核' && row.review && row.review === snapshot[i];
    });
  }
  function withdrawReview() {
    var rows = products.filter(function (r) { return selected.has(r.id); });
    if (!rows.length) { toast('请先勾选需要撤回的 SKU'); return; }
    if (rows.some(function (r) { return r.auditStatus !== '待审核'; })) {
      toast('仅可撤回待审核的 SKU，请调整勾选范围', 'warning');
      return;
    }
    var other = rows.filter(function (r) { return !r.review || r.review.submitter !== currentOperator; });
    if (other.length) {
      toast('只有本次提交人可以撤回。未撤回本批次，请取消勾选 ' + other.map(function (r) { return r.sku; }).join('、'), 'warning');
      return;
    }
    var reviews = rows.map(function (r) { return r.review; });
    UIKit.openConfirmDialog({
      title: '确认撤回审核？',
      message: '所选 ' + rows.length + ' 个 SKU 将恢复为草稿，修改后需重新提交审核。',
      confirmText: '确认撤回',
      onConfirm: function () {
        if (!reviewSnapshotIsCurrent(rows, reviews)) { toast('审核申请已变化，请刷新后重试', 'warning'); return; }
        rows.forEach(function (r) { returnToDraft(r, '提交人撤回审核'); });
        search();
        toast('已撤回 ' + rows.length + ' 个 SKU，已恢复为草稿');
      }
    });
  }
  function submitRowsForAudit(rows, label) {
    var eligible = rows.filter(function (r) { var st = getRowAuditStatus(r); return st === '草稿' || st === '已驳回'; });
    if (!eligible.length) { toast('仅「草稿」或「已驳回」状态的产品可提交审核'); return; }
    var now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    var touchedSpus = {};
    eligible.forEach(function (r) {
      startReview(r, currentOperator, now);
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
    var skipped = targetRows.length - pendingRows.length;
    if (!pendingRows.length) { toast('所选商品中没有待审核的 SKU，已过滤 ' + skipped + ' 个', 'warning'); return; }
    var reviews = pendingRows.map(function (r) { return r.review; });
    var summary = subtitle || ('待审核 ' + pendingRows.length + ' 个 SKU');
    if (skipped) summary = '已选 ' + targetRows.length + ' 个 SKU，已过滤 ' + skipped + ' 个非待审核商品，本次审核 ' + pendingRows.length + ' 个';
    var listHtml = '<div class="review-list" data-review-list hidden><table><thead><tr><th>SKU 编码</th><th>品名</th><th>类型</th><th>提交人</th><th>操作</th></tr></thead><tbody>'
      + pendingRows.map(function (r, i) {
        return '<tr><td>' + escapeHtml(r.sku) + '</td><td title="' + escapeHtml(r.name) + '"><div class="review-name"><span class="v2-img-cell">' + THUMB_SVG + '</span><span>' + escapeHtml(r.name) + '</span></div></td>'
          + '<td>' + (isComboProduct(r) ? '组合品' : '单品') + '</td><td>' + escapeHtml(r.review ? r.review.submitter : '—') + '</td>'
          + '<td><button type="button" class="link" data-review-view="' + i + '">查看</button></td></tr>';
      }).join('') + '</tbody></table></div>';
    var mask = document.createElement('div');
    mask.className = 'v2-audit-mask';
    mask.innerHTML = '<section class="v2-audit-dialog" role="dialog" aria-modal="true" aria-label="审核产品">'
      + '<header class="v2-audit-head"><div><h2>审核产品</h2><p>' + escapeHtml(summary) + '　<button type="button" class="link" data-review-toggle aria-expanded="false">查看清单</button></p></div><button type="button" class="v2-audit-close" data-audit-close aria-label="关闭">×</button></header>'
      + '<div class="v2-audit-body">' + listHtml + '<div class="v2-audit-card"><h3 class="v2-audit-card-title">审核意见</h3><div class="v2-audit-textarea-wrap"><textarea class="v2-audit-textarea" data-audit-remark maxlength="300" placeholder="审核通过可留空，驳回时请填写原因"></textarea><span class="v2-audit-counter" data-audit-counter>0/300</span></div><p class="v2-audit-err" data-audit-err></p></div></div>'
      + '<footer class="v2-audit-foot"><button type="button" class="ui-button" data-audit-close>取消</button><button type="button" class="v2-audit-btn-reject" data-audit-reject>驳回</button><button type="button" class="v2-audit-btn-approve" data-audit-approve>通过</button></footer>'
      + '</section>';
    document.body.appendChild(mask);
    var ta = mask.querySelector('[data-audit-remark]');
    var counter = mask.querySelector('[data-audit-counter]');
    var errEl = mask.querySelector('[data-audit-err]');
    ta.focus();
    ta.addEventListener('input', function () {
      counter.textContent = ta.value.length + '/300';
      if (ta.value.trim()) { ta.classList.remove('is-error'); errEl.textContent = ''; }
    });
    function finishAudit(approved) {
      if (!mask.isConnected) return;
      if (!reviewSnapshotIsCurrent(pendingRows, reviews)) {
        mask.remove();
        search();
        toast('审核申请已变化，本批次未处理，请重新选择', 'warning');
        return;
      }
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
        r.review = null;
        if (r.relatedSpu && r.relatedSpu !== '—') touchedSpus[r.relatedSpu] = true;
      });
      Object.keys(touchedSpus).forEach(function (code) {
        var spu = spuRegistry.find(function (s) { return s.code === code; });
        if (!spu) return;
        var vs = spuVariants(code);
        var info = getSpuAuditInfo(vs);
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
      var toggle = e.target.closest('[data-review-toggle]');
      if (toggle) {
        var list = mask.querySelector('[data-review-list]');
        list.hidden = !list.hidden;
        toggle.textContent = list.hidden ? '查看清单' : '收起清单';
        toggle.setAttribute('aria-expanded', String(!list.hidden));
        return;
      }
      var view = e.target.closest('[data-review-view]');
      if (view) {
        var item = pendingRows[Number(view.dataset.reviewView)];
        if (isComboProduct(item)) openComboCreateModal({ mode: 'detail', product: item, auditPreview: true });
        else openUnifiedCreateModal({ mode: 'detail', spuCode: item.relatedSpu, focusSkuId: item.id, auditPreview: true });
        return;
      }
      if (e.target.closest('[data-audit-approve]')) { finishAudit(true); return; }
      if (e.target.closest('[data-audit-reject]')) { finishAudit(false); return; }
    });
    mask.addEventListener('keydown', function (e) { if (e.key === 'Escape') mask.remove(); });
  }
  function createSyncTask(mode, batchRows, message) {
    var sourceRows = batchRows || products.filter(function (row) { return selected.has(row.id); });
    if (!sourceRows.length) { toast('请先选择需要推送的产品'); return; }
    var unapproved = sourceRows.filter(function (row) { return getRowAuditStatus(row) !== '已通过'; });
    if (unapproved.length) {
      var blocked = unapproved.map(function (row) { return row.sku + '（' + getRowAuditStatus(row) + '）'; });
      toast(blocked.join('、') + '，本批次未推送。请先完成审核。', 'warning');
      return;
    }
    if (!window.GlobalSyncCenter) { toast('同步中心加载失败，请刷新页面后重试'); return; }
    var task = window.GlobalSyncCenter.createTask({ mode: mode, message: message, products: sourceRows.map(function (row) { return { sku: row.sku, name: row.name }; }) });
    var target = mode === 'both' ? '易仓、领星' : mode === 'echang' ? '易仓' : '领星', createdAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
    sourceRows.forEach(function (row) { addOperationLog(row, '同步', '发起产品同步；目标系统：' + target + '；任务编号：' + task.id, 'Admin', createdAt); });
    // 只在对应系统成功接收本次版本后清除待推送标记。
    var versions = sourceRows.map(function (row) { return row.batchVersion; });
    var finished = new Set();
    var check = setInterval(function () {
      var running = false, changed = false;
      task.items.forEach(function (item, i) {
        var row = sourceRows[i];
        item.targets.forEach(function (target) {
          if (target.status === 'processing' || target.status === 'pending') running = true;
          if (target.status !== 'success' || finished.has(target)) return;
          finished.add(target);
          var key = target.system === '易仓' ? 'Echang' : 'Lingxing';
          row['pushed' + key] = true;
          row['pending' + key] = versions[i] !== row.batchVersion;
          changed = true;
        });
      });
      if (changed) render();
      if (!running) clearInterval(check);
    }, 450);
    render();
    return task;
  }
  function canBatchPush() {
    var trigger = document.getElementById('pushButton');
    return !!trigger && !trigger.disabled && !trigger.closest('[hidden]') && trigger.getClientRects().length > 0;
  }
  function openBatch() {
    window.openSkuBatchEditor({
      products, selected, isComboProduct, currentOperator, getRowAuditStatus, renderAuditBadge, canBatchPush, createSyncTask,
      addOperationLog, search, toast, copyTextToClipboard, platforms: SALES_PLATFORMS,
      units: unitOptions, revision: catalog.revision,
      importHint: '未填写字段则保持原值，不同 SKU 需要设置不同值时请使用“导入修改”，保存修改后无效 SKU 不影响其他有效 SKU 保存。',
      templateName: 'SKU批量修改模板.xlsx', accepted:'.xlsx',
      guideText: '请勿修改表头，第 2 行为填写说明，请从第 3 行开始填写 SKU 及需要修改的字段；留空保留原值，选填字段填 #清空# 可清除原值，多选值用顿号分隔。支持 .xlsx 文件，单次仅导入一个文件。'
    });
  }
  function erpTag(row, key, label) {
    var pushed = row['pushed' + key], pending = row['pending' + key];
    var title = pending ? label + '资料已变更，待重新推送' : (pushed ? '已推送至' : '未推送至') + label;
    return '<span class="v2-erp-tag' + (pending ? ' is-pending' : pushed ? ' is-pushed' : '') + '" title="' + title + '">' + label + (pending ? ' ↻' : pushed ? ' ✓' : '') + '</span>';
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
  function getSkuPurchaseHistory(product) {
    if (!product) return [];
    if (Array.isArray(product.purchaseHistory) && product.purchaseHistory.length) {
      return product.purchaseHistory.slice().sort(function (a, b) { return String(b.orderDate).localeCompare(String(a.orderDate)); });
    }
    var basePrice = parseFloat(String(product.price || '').replace(/[^\d.]/g, '')) || 0;
    if (!basePrice) return [];
    var unit = product.unit || '台';
    var mainSup = (product.supplier && product.supplier !== '—') ? product.supplier : '深圳焊虎机电有限公司';
    var altSup = (product.proxySupplier && product.proxySupplier !== '—' && product.proxySupplier !== mainSup) ? product.proxySupplier : '深圳市华焊制造有限公司';
    var buyer = product.owner || 'Admin';
    var seed = Number(product.id) || 101;
    function mkRow(poNo, status, orderDate, supplier, qty, unitPrice, taxRate, warehouse, buyerName) {
      var isTaxed = Number(taxRate) > 0;
      var untaxed = isTaxed ? (unitPrice / (1 + taxRate / 100)) : unitPrice;
      var taxed = isTaxed ? unitPrice : null;
      return {
        poNo: poNo,
        status: status,
        orderDate: orderDate,
        supplier: supplier,
        qty: qty,
        unit: unit,
        isTaxed: isTaxed,
        untaxedPrice: untaxed,
        taxedPrice: taxed,
        taxRate: isTaxed ? (taxRate + '%') : '',
        warehouse: warehouse,
        buyer: buyerName
      };
    }
    if (product.sku === 'ARDH001US001') {
      return [
        mkRow('PO20261205018', '采购中', '2026-12-05', mainSup, 400, basePrice, 13, '深圳坂田总仓', '陈思琪'),
        mkRow('PO20261112009', '部分入库', '2026-11-12', mainSup, 350, basePrice, 13, '深圳坂田总仓', '陈思琪'),
        mkRow('PO20260928014', '已入库', '2026-09-28', altSup, 300, Number((basePrice + 25).toFixed(2)), 13, '东莞虎门中转仓', '林晓明'),
        mkRow('PO20260806003', '已入库', '2026-08-06', mainSup, 500, Number((basePrice - 180).toFixed(2)), 0, '深圳坂田总仓', '陈思琪'),
        mkRow('PO20260619022', '已取消', '2026-06-19', altSup, 200, Number((basePrice + 40).toFixed(2)), 13, '宁波出口集货仓', '林晓明')
      ];
    }
    var seqSuffix = String(100 + (seed % 89)).slice(-2);
    return [
      mkRow('PO202612010' + seqSuffix, '采购中', '2026-12-01', mainSup, 200 + (seed % 3) * 50, basePrice, 13, '深圳坂田总仓', buyer),
      mkRow('PO202610180' + seqSuffix, '已入库', '2026-10-18', mainSup, 300, Number((basePrice * 0.99).toFixed(2)), 13, '深圳坂田总仓', buyer),
      mkRow('PO202608220' + seqSuffix, '已入库', '2026-08-22', altSup, 180, Number((basePrice * 0.88).toFixed(2)), 0, '东莞虎门中转仓', '林晓明')
    ];
  }

  function openSkuPurchaseHistoryModal(product) {
    if (!product) return;
    var allRows = getSkuPurchaseHistory(product);

    var mask = document.createElement('div');
    mask.className = 'v2-po-hist-mask';
    document.body.appendChild(mask);

    function fmtMoney(n) {
      return Number(n || 0).toFixed(2);
    }
    function statusCls(st) {
      if (st === '已入库') return 'is-done';
      if (st === '部分入库') return 'is-partial';
      if (st === '采购中') return 'is-doing';
      return 'is-cancel';
    }
    function renderPoModal() {
      var validRows = allRows.filter(function (r) { return r.status !== '已取消'; });
      var totalOrders = validRows.length;
      var totalQty = validRows.reduce(function (s, r) { return s + (Number(r.qty) || 0); }, 0);
      var latestRow = validRows.length ? validRows[0] : null;
      var latestPriceHtml = latestRow
        ? (escapeHtml(fmtMoney(latestRow.isTaxed ? latestRow.taxedPrice : latestRow.untaxedPrice))
          + '<span class="v2-po-tax-tag ' + (latestRow.isTaxed ? 'is-taxed' : 'is-untaxed') + '">' + (latestRow.isTaxed ? '含税' : '未税') + '</span>')
        : '—';
      var prices = validRows.map(function (r) { return Number(r.isTaxed ? r.taxedPrice : r.untaxedPrice) || 0; }).filter(function (v) { return v > 0; });
      var rangeTxt = prices.length
        ? (Math.min.apply(null, prices) === Math.max.apply(null, prices)
            ? fmtMoney(prices[0])
            : (fmtMoney(Math.min.apply(null, prices)) + ' ~ ' + fmtMoney(Math.max.apply(null, prices))))
        : '—';
      var rowsHtml = allRows.length
        ? allRows.map(function (r) {
            return '<tr>'
              + '<td class="v2-po-no-td"><span class="v2-code-cell"><span class="v2-mono-code">' + escapeHtml(r.poNo) + '</span><button type="button" class="v2-copy-btn" data-po-copy="' + escapeHtml(r.poNo) + '" title="复制采购单号" aria-label="复制 ' + escapeHtml(r.poNo) + '">' + V2_COPY_SVG + '</button></span></td>'
              + '<td class="v2-po-date-td">' + escapeHtml(r.orderDate) + '</td>'
              + '<td class="v2-po-sup-td" title="' + escapeHtml(r.supplier) + '">' + escapeHtml(r.supplier) + '</td>'
              + '<td class="v2-po-num-td">' + escapeHtml(String(r.qty) + ' ' + (r.unit || '台')) + '</td>'
              + '<td class="v2-po-num-td">' + escapeHtml(fmtMoney(r.untaxedPrice)) + '</td>'
              + '<td class="v2-po-num-td' + (r.isTaxed ? ' is-strong' : ' v2-muted') + '">' + (r.isTaxed ? escapeHtml(fmtMoney(r.taxedPrice)) : '—') + '</td>'
              + '<td class="v2-po-center-td">' + (r.isTaxed ? escapeHtml(r.taxRate) : '<span class="v2-po-tax-tag is-untaxed">未税</span>') + '</td>'
              + '<td>' + escapeHtml(r.warehouse) + '</td>'
              + '<td>' + escapeHtml(r.buyer) + '</td>'
              + '</tr>';
          }).join('')
        : '<tr><td colspan="9" class="v2-subtable-empty">暂无采购记录</td></tr>';

      mask.innerHTML = '<div class="v2-po-hist-dialog" role="dialog" aria-modal="true">'
        + '<div class="v2-po-hist-head">'
        + '<div class="v2-po-hist-title-wrap"><h3>历史采购记录<span class="v2-po-sku-badge">' + escapeHtml(product.sku) + '</span></h3><p title="' + escapeHtml(product.name || '') + '">' + escapeHtml(product.name || '—') + '</p></div>'
        + '<button type="button" class="v2-create-close" data-po-close aria-label="关闭">×</button>'
        + '</div>'
        + '<div class="v2-po-hist-body">'
        + '<div class="v2-po-kpi-row">'
        + '<div class="v2-po-kpi-card"><span>累计采购单数（有效）</span><strong>' + totalOrders + '</strong></div>'
        + '<div class="v2-po-kpi-card"><span>累计采购数量</span><strong>' + totalQty + '</strong></div>'
        + '<div class="v2-po-kpi-card"><span>最新采购价</span><strong class="is-primary v2-po-latest-val">' + latestPriceHtml + '</strong></div>'
        + '<div class="v2-po-kpi-card"><span>历史单价区间</span><strong>' + escapeHtml(rangeTxt) + '</strong></div>'
        + '</div>'
        + '<div class="v2-po-table-wrap"><table class="v2-po-table"><thead><tr>'
        + '<th style="width:158px">采购单号</th>'
        + '<th style="width:106px">下单日期</th>'
        + '<th style="width:204px">供应商</th>'
        + '<th style="width:94px;text-align:right">采购数量</th>'
        + '<th style="width:108px;text-align:right">未税单价</th>'
        + '<th style="width:108px;text-align:right">含税单价</th>'
        + '<th style="width:72px;text-align:center">税率</th>'
        + '<th style="width:132px">采购仓库</th>'
        + '<th style="width:78px">采购员</th>'
        + '</tr></thead><tbody>' + rowsHtml + '</tbody></table></div>'
        + '</div>'
        + '<div class="v2-po-hist-foot">'
        + '<span class="v2-po-iso-tip">仅展示当前 SKU 自身的历史采购明细，已自动隔离同采购单下的其他无关商品。</span>'
        + '<button type="button" class="ui-button" data-po-close>关闭</button>'
        + '</div></div>';
    }

    mask.addEventListener('click', function (ev) {
      if (ev.target === mask || ev.target.closest('[data-po-close]')) { mask.remove(); return; }
      var cpBtn = ev.target.closest('[data-po-copy]');
      if (cpBtn) {
        var val = cpBtn.getAttribute('data-po-copy');
        copyTextToClipboard(val, '已复制采购单号：' + val);
      }
    });
    renderPoModal();
  }

  body.addEventListener('click', function (e) {
    var poHistBtn = e.target.closest('[data-open-po-history]');
    if (poHistBtn) {
      e.stopPropagation();
      var pId = Number(poHistBtn.getAttribute('data-open-po-history'));
      var foundP = products.find(function (item) { return item.id === pId; });
      if (foundP) openSkuPurchaseHistoryModal(foundP);
      return;
    }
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
    if (button.dataset.action === 'copy') {
      if (!isComboProduct(row)) openUnifiedCreateModal({ copySource: row });
      return;
    }
    if (button.dataset.action === 'combo') { e.stopPropagation(); openComboSummary(row, button); }
    if (button.dataset.action === 'log') openLog(row);
    if (button.dataset.action === 'toggle-enabled') { var previousStatus = row.enabled === false ? '停用' : '启用'; row.enabled = !row.enabled; var savedAt = new Date().toISOString().slice(0, 16).replace('T', ' '), statusText = row.enabled ? '启用' : '停用'; Object.assign(row, { updater: 'Admin', updatedAt: savedAt }); addOperationLog(row, '编辑', '产品状态：' + previousStatus + ' → ' + statusText, 'Admin', savedAt); render(); toast('SKU 已' + statusText); }
    if (button.dataset.action === 'delete') openDeleteConfirm(row);
  });

  function nextSequence(prefix, stored) {
    var max = Math.max(issuedSequences.get(prefix) || 0, stored || 0);
    function consider(sku) {
      if (typeof sku !== 'string' || !sku.startsWith(prefix)) return;
      var suffix = sku.slice(prefix.length);
      if (/^\d{3,}$/.test(suffix)) max = Math.max(max, Number(suffix));
    }
    initialSkus.forEach(consider);
    products.forEach(function (row) { consider(row.sku); });
    return max + 1;
  }

  // 单品与组合品共用一份流水记录，沿用旧库名以保留已分配的组合编码。
  // 事务内按前缀读取历史最大值，同批多行一起提交。只读查询不占号。
  function skuCodes(prefixes, commit, newSpuPrefix) {
    return new Promise(function (resolve, reject) {
      var open = indexedDB.open('mp-product-list', 1);
      open.onupgradeneeded = function () { open.result.createObjectStore('comboSequences'); };
      open.onerror = function () { reject(open.error); };
      open.onsuccess = function () {
        var db = open.result;
        var tx = db.transaction('comboSequences', commit ? 'readwrite' : 'readonly');
        var store = tx.objectStore('comboSequences');
        var codes = [];
        var maxima = new Map();
        if (!prefixes.length) {
          var cursor = store.openCursor();
          cursor.onsuccess = function () {
            var item = cursor.result;
            if (!item) return;
            maxima.set(item.key, item.value);
            item.continue();
          };
        }
        var assignedSpu = '';
        // 同毫秒两个窗口保存时也必须有独立行 ID，避免勾选或删除误命中。
        var rowIds = [];
        if (commit) {
          var lastId = store.get('row:last');
          lastId.onsuccess = function () {
            var n = Math.max(lastId.result || 0, Date.now());
            prefixes.forEach(function () { rowIds.push(++n); });
            store.put(n, 'row:last');
          };
        }
        function allocateSkus(groups) {
          new Set(groups).forEach(function (prefix) {
            var read = store.get(prefix);
            read.onsuccess = function () {
              var max = nextSequence(prefix, read.result) - 1;
              groups.forEach(function (key, i) {
                if (key === prefix) codes[i] = prefix + String(++max).padStart(3, '0');
              });
              if (!Number.isSafeInteger(max) || max < 1) { tx.abort(); return; }
              if (commit) {
                store.put(max, prefix);
                maxima.set(prefix, max);
              }
            };
          });
        }
        if (newSpuPrefix) {
          // 一个事务内先确定新 SPU，再按实际 SPU 和各行国家分配 SKU。
          var groupKey = 'spu:' + newSpuPrefix;
          var current = store.get(groupKey);
          current.onsuccess = function () {
            function reserve(seq) {
              if (!Number.isSafeInteger(seq) || seq < 1) { tx.abort(); return; }
              var candidate = newSpuPrefix + String(seq).padStart(3, '0');
              var usedKey = 'used:' + candidate;
              var check = store.get(usedKey);
              check.onsuccess = function () {
                if (check.result || spuRegistry.some(function (spu) { return spu.code === candidate; })) {
                  reserve(seq + 1);
                  return;
                }
                assignedSpu = candidate;
                store.put(seq, groupKey);
                store.put(1, usedKey);
                maxima.set(groupKey, seq);
                maxima.set(usedKey, 1);
                allocateSkus(prefixes.map(function (country) { return assignedSpu + country; }));
              };
            }
            reserve(nextSpuSeq(newSpuPrefix, current.result));
          };
        } else allocateSkus(prefixes);
        tx.oncomplete = function () {
          maxima.forEach(function (value, key) {
            issuedSequences.set(key, Math.max(value, issuedSequences.get(key) || 0));
          });
          resolve({ spu: assignedSpu, skus: codes, rowIds: rowIds });
        };
        tx.onabort = function () { reject(tx.error); };
        db.close();
      };
    });
  }
  function getComboCode(prefix, commit) {
    return skuCodes([prefix], commit).then(function (result) { return result.skus[0]; });
  }
  function openComboCreateModal(opts) {
    var options = opts || {};
    var isDetail = options.mode === 'detail' && Boolean(options.product);
    var detailProduct = isDetail ? options.product : null;
    var isReadOnly = isDetail ? (options.readOnly !== false) : false;
    var mask = document.createElement('div');
    mask.className = 'combo-create-mask' + (options.auditPreview ? ' review-preview' : '');
    var selectedMap = {};
    if (detailProduct && Array.isArray(detailProduct.comboItems)) {
      detailProduct.comboItems.forEach(function (ci) { if (ci && ci.sku) selectedMap[ci.sku] = Math.max(1, Number(ci.quantity) || 1); });
    }
    var previewPrefix = '';
    var previewCode = '';
    var previewFailed = false;
    var saving = false;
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
      newness: detailProduct.newness || '',
      salesStatus: detailProduct.salesStatus || '',
      specialTag: detailProduct.specialTag || '',
      identificationCode: detailProduct.identificationCode || (detailProduct.barcode && detailProduct.barcode !== '—' ? detailProduct.barcode : ''),
      remark: detailProduct.remark || '',
      salesPlatforms: Array.isArray(detailProduct.salesPlatforms) ? detailProduct.salesPlatforms.slice() : [],
      firstProjectDate: detailProduct.firstProjectDate || '',
      launchDate: detailProduct.launchDate || '',
      singleL: detailProduct.singleLength !== undefined ? detailProduct.singleLength : '32', singleW: detailProduct.singleWidth !== undefined ? detailProduct.singleWidth : '18', singleH: detailProduct.singleHeight !== undefined ? detailProduct.singleHeight : '26', singleWeight: detailProduct.singleWeight !== undefined ? detailProduct.singleWeight : '0.85',
      pkgL: detailProduct.packageLength !== undefined ? detailProduct.packageLength : '35', pkgW: detailProduct.packageWidth !== undefined ? detailProduct.packageWidth : '21', pkgH: detailProduct.packageHeight !== undefined ? detailProduct.packageHeight : '29', pkgWeight: detailProduct.packageWeight !== undefined ? detailProduct.packageWeight : '0.98',
      cartonL: detailProduct.cartonLength !== undefined ? detailProduct.cartonLength : '38', cartonW: detailProduct.cartonWidth !== undefined ? detailProduct.cartonWidth : '24', cartonH: detailProduct.cartonHeight !== undefined ? detailProduct.cartonHeight : '32', cartonWeight: detailProduct.cartonWeight !== undefined ? detailProduct.cartonWeight : '1.25', cartonQty: detailProduct.cartonQuantity !== undefined ? detailProduct.cartonQuantity : '1',
      hsCode: detailProduct.hsCode || '', declarationValue: (detailProduct.declarationValue !== undefined && detailProduct.declarationValue !== '') ? detailProduct.declarationValue : '120.00', logistics: detailProduct.logistics || '普货', declareCn: (detailProduct.declareNameCn !== undefined && detailProduct.declareNameCn !== '') ? detailProduct.declareNameCn : (detailProduct.name || ''), declareEn: (detailProduct.declareNameEn !== undefined && detailProduct.declareNameEn !== '') ? detailProduct.declareNameEn : (detailProduct.englishName || 'Welding Kit'),
      clearanceRows: Array.isArray(detailProduct.clearanceFees) ? detailProduct.clearanceFees.map(function (r) { return Object.assign({}, r); }) : [],
      purchaseRows: Array.isArray(detailProduct.purchaseSuppliers) && detailProduct.purchaseSuppliers.length
        ? detailProduct.purchaseSuppliers.map(function (r) { return Object.assign({ cost: '' }, r); })
        : [{ code: (findSupplierMeta(detailProduct.supplier) && findSupplierMeta(detailProduct.supplier).code) || 'SUP-001', name: detailProduct.supplier && detailProduct.supplier !== '—' ? detailProduct.supplier : '深圳焊虎机电有限公司', proxySupplier: detailProduct.proxySupplier || '', partNo: '', cost: detailProduct.price ? String(detailProduct.price).replace(/[^\d.]/g, '') : '', cycle: detailProduct.leadTime ? String(detailProduct.leadTime).replace(/[^\d]/g, '') : '', moq: '', buyer: 'Admin' }],
      materialRows: Array.isArray(detailProduct.materials) ? detailProduct.materials.map(function (r) { return Object.assign({}, r); }) : [],
      mediaTab: 'main',
      mainImages: Array.isArray(detailProduct.mainImages) ? detailProduct.mainImages.slice() : [],
      realImages: Array.isArray(detailProduct.realImages) ? detailProduct.realImages.slice() : [],
      searchKw: ''
    } : {
      brandCode: '', countryCode: '', catCode: '',
      name: '', englishName: '', unit: '', fitType: '普货', owner: 'Admin',
      newness: '', salesStatus: '', specialTag: '', identificationCode: '', remark: '',
      salesPlatforms: [], firstProjectDate: '', launchDate: '',
      singleL: '', singleW: '', singleH: '', singleWeight: '',
      pkgL: '', pkgW: '', pkgH: '', pkgWeight: '',
      cartonL: '', cartonW: '', cartonH: '', cartonWeight: '', cartonQty: '',
      hsCode: '', declarationValue: '', logistics: '普货', declareCn: '', declareEn: '',
      clearanceRows: [],
      purchaseRows: [{ code: '', name: '', proxySupplier: '', partNo: '', cost: '', cycle: '', moq: '', buyer: 'Admin', isPlaceholder: true }],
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

    function comboPrefix() {
      return ProductData.validBrand(form.brandCode) && ProductData.validCountry(form.countryCode) &&
        /^[A-Z]+$/.test(form.catCode) && CATEGORY_TREE.filter(function (c) { return c.code === form.catCode; }).length === 1
        ? 'B' + form.brandCode + form.countryCode + form.catCode : '';
    }
    function showComboCode() {
      var el = mask.querySelector('[data-cc-code]');
      if (isDetail) {
        el.innerHTML = 'SKU 编码 <span class="v2-step2-spu-badge">' + escapeHtml(detailProduct.sku) + '</span>';
        return;
      }
      var prefix = comboPrefix();
      if (prefix !== previewPrefix) {
        previewPrefix = prefix;
        previewCode = '';
        previewFailed = false;
        if (prefix) {
          getComboCode(prefix, false).then(function (code) {
            if (prefix !== previewPrefix || !mask.isConnected) return;
            previewCode = code;
            showComboCode();
          }, function () {
            if (prefix !== previewPrefix || !mask.isConnected) return;
            previewFailed = true;
            showComboCode();
          });
        }
      }
      if (previewCode) {
        el.innerHTML = '自动生成编码 <span class="v2-step2-spu-badge">' + escapeHtml(previewCode) + '</span>';
      } else if (previewFailed) {
        el.textContent = '编码将在保存时自动生成';
      } else {
        el.textContent = prefix ? '正在生成编码…' : '选齐品牌、国家、一级类目后自动生成编码';
      }
    }

    var navTabs = [
      { key: 'basic', label: '基本信息' },
      { key: 'combo', label: '组合明细' },
      { key: 'size', label: '尺寸重量' },
      { key: 'purchase', label: '采购信息' },
      { key: 'media', label: '图片信息' },
      { key: 'logistics', label: '物流报关清关' },
      { key: 'materials', label: '关联辅料' }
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

    function selectedItems() {
      return Object.keys(selectedMap).map(function (sku) {
        return { sku: sku, quantity: selectedMap[sku] };
      });
    }
    function selectedPrice() {
      return comboLatestPrice(selectedItems(), new Map(products.map(function (row) { return [row.sku, row]; })));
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

    function buildComboPurchaseRowsHtml() {
      return form.purchaseRows.map(function (pr, idx) {
        var isDef = idx === 0, onlyOne = form.purchaseRows.length <= 1;
        return '<tr>'
          + '<td><span class="purchase-reference' + (pr.code ? '' : ' empty') + '">' + escapeHtml(pr.code || '—') + '</span></td>'
          + '<td><div class="purchase-supplier-cell"><select data-cc-pr-idx="' + idx + '" data-cc-pr-f="name"><option value="">请选择供应商</option>' + supplierCatalog.map(function (s) { return '<option value="' + escapeHtml(s.name) + '"' + (s.name === pr.name ? ' selected' : '') + '>' + escapeHtml(s.name) + '</option>'; }).join('') + '</select>' + (isDef ? '<span class="purchase-default-tag">默认</span>' : '') + '</div></td>'
          + '<td><select data-cc-pr-idx="' + idx + '" data-cc-pr-f="proxySupplier"><option value="">请选择代采供应商</option>' + defaultProxySuppliers.map(function (s) { return '<option value="' + escapeHtml(s) + '"' + (s === pr.proxySupplier ? ' selected' : '') + '>' + escapeHtml(s) + '</option>'; }).join('') + '</select></td>'
          + '<td><input data-cc-pr-idx="' + idx + '" data-cc-pr-f="partNo" value="' + escapeHtml(pr.partNo || '') + '" placeholder="请输入"></td>'
          + '<td><input data-cc-pr-idx="' + idx + '" data-cc-pr-f="cycle" value="' + escapeHtml(pr.cycle || '') + '" inputmode="numeric" placeholder="请输入"></td>'
          + '<td><input data-cc-pr-idx="' + idx + '" data-cc-pr-f="moq" value="' + escapeHtml(pr.moq || '') + '" inputmode="numeric" placeholder="请输入"></td>'
          + '<td><span class="purchase-reference' + (pr.buyer ? '' : ' empty') + '">' + escapeHtml(pr.buyer || '—') + '</span></td>'
          + '<td><div class="purchase-row-actions"><button type="button" class="link purchase-action-button" data-cc-pr-default="' + idx + '"' + (isDef ? ' disabled' : '') + '>设为默认</button><button type="button" class="link purchase-action-button danger-link" data-cc-pr-remove="' + idx + '"' + (onlyOne ? ' disabled' : '') + '>删除</button></div></td>'
          + '</tr>';
      }).join('');
    }

    function syncComboPurchaseFromChildren() {
      var skus = Object.keys(selectedMap);
      var manualRows = form.purchaseRows.filter(function (r) { return !r.autoFromCombo && !r.isPlaceholder; });
      if (!skus.length) {
        form.purchaseRows = manualRows.length ? manualRows : [{ code: '', name: '', proxySupplier: '', partNo: '', cost: '', cycle: '', moq: '', buyer: 'Admin', isPlaceholder: true }];
      } else {
        var supMap = {};
        var supOrder = [];
        skus.forEach(function (sku) {
          var p = products.find(function (item) { return item.sku === sku; });
          if (!p) return;
          var srcRows = (Array.isArray(p.purchaseSuppliers) && p.purchaseSuppliers.length)
            ? p.purchaseSuppliers
            : [{
                code: (findSupplierMeta(p.supplier) && findSupplierMeta(p.supplier).code) || '',
                name: p.supplier && p.supplier !== '—' ? p.supplier : '',
                proxySupplier: p.proxySupplier && p.proxySupplier !== '—' ? p.proxySupplier : '',
                partNo: '',
                cycle: p.leadTime ? String(p.leadTime).replace(/[^\d]/g, '') : '15',
                moq: '50',
                buyer: p.owner || 'Admin'
              }];
          srcRows.forEach(function (sr) {
            var sName = String(sr.name || '').trim();
            if (!sName || sName === '—') return;
            var meta = findSupplierMeta(sName);
            var cyc = parseInt(String(sr.cycle || '').replace(/[^\d]/g, ''), 10) || 0;
            if (!supMap[sName]) {
              supMap[sName] = {
                code: sr.code || (meta && meta.code) || '',
                name: sName,
                proxySupplier: sr.proxySupplier || '',
                partNo: sr.partNo || '',
                _cycleMax: cyc,
                moq: sr.moq || '50',
                buyer: sr.buyer || (meta && meta.buyer) || 'Admin',
                autoFromCombo: true
              };
              supOrder.push(sName);
            } else {
              if (cyc > supMap[sName]._cycleMax) supMap[sName]._cycleMax = cyc;
              if (!supMap[sName].proxySupplier && sr.proxySupplier) supMap[sName].proxySupplier = sr.proxySupplier;
            }
          });
        });
        var autoRows = supOrder.map(function (name) {
          var item = supMap[name];
          return {
            code: item.code,
            name: item.name,
            proxySupplier: item.proxySupplier,
            partNo: item.partNo,
            cycle: item._cycleMax > 0 ? String(item._cycleMax) : '',
            moq: item.moq,
            buyer: item.buyer,
            autoFromCombo: true
          };
        });
        form.purchaseRows = autoRows.filter(function (auto) {
          return !manualRows.some(function (manual) { return manual.name === auto.name; });
        }).concat(manualRows);
        if (!form.purchaseRows.length) {
          form.purchaseRows = [{ code: '', name: '', proxySupplier: '', partNo: '', cost: '', cycle: '', moq: '', buyer: 'Admin', isPlaceholder: true }];
        }
      }
      var prSec = mask.querySelector('[data-combo-sec="purchase"]');
      if (prSec) {
        var tbody = prSec.querySelector('tbody');
        if (tbody) tbody.innerHTML = buildComboPurchaseRowsHtml();
        if (window.CustomSelect && typeof window.CustomSelect.enhance === 'function') window.CustomSelect.enhance(prSec);
      }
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
      var skus = Object.keys(selectedMap), totalQty = 0;
      skus.forEach(function (s) { totalQty += selectedMap[s]; });

      var basicCard = '<section class="v2-sec-card" data-combo-sec="basic">'
        + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">基本信息</span><span class="v2-sec-card-sub" data-cc-code aria-live="polite"></span></div>'
        + '<div class="v2-create-grid v2-create-grid--3">'
        + '<div class="v2-create-field"><label><i class="req">*</i>品牌</label><select data-cc-f="brandCode" class="' + (fieldErrors.brandCode ? 'is-error' : '') + '"><option value="">请选择</option>'
        + COMBO_BRAND_CODES.map(function (b) { return '<option value="' + b.code + '"' + (b.code === form.brandCode ? ' selected' : '') + '>' + escapeHtml(b.name) + ' (' + escapeHtml(b.code) + ')</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>适用国家</label><select data-cc-f="countryCode" class="' + (fieldErrors.countryCode ? 'is-error' : '') + '"><option value="">请选择</option>'
        + COMBO_COUNTRY_CODES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === form.countryCode ? ' selected' : '') + '>' + escapeHtml(c.name) + ' (' + escapeHtml(c.code) + ')</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>一级类目</label><select data-cc-f="catCode" class="' + (fieldErrors.catCode ? 'is-error' : '') + '"><option value="">请选择</option>'
        + CATEGORY_TREE.map(function (c) { return '<option value="' + c.code + '"' + (c.code === form.catCode ? ' selected' : '') + '>' + escapeHtml(c.name) + ' (' + escapeHtml(c.code) + ')</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field v2-create-field--span2"><label><i class="req">*</i>品名（中文）</label><input data-cc-f="name" class="' + (fieldErrors.name ? 'is-error' : '') + '" maxlength="80" placeholder="请输入中文品名" value="' + escapeHtml(form.name) + '"></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>销售状态</label><select data-cc-f="salesStatus" class="' + (fieldErrors.salesStatus ? 'is-error' : '') + '"><option value="">请选择</option>'
        + ['开发中', '在途', '在售', '清仓', '停售'].map(function (s) { return '<option value="' + s + '"' + (s === form.salesStatus ? ' selected' : '') + '>' + s + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field v2-create-field--span2"><label>品名（英文）</label><input data-cc-f="englishName" placeholder="请输入英文品名" inputmode="latin" value="' + escapeHtml(form.englishName) + '"></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>单位</label><select data-cc-f="unit" data-custom-select-addable="true" data-custom-select-add-label="＋ 新增单位" data-custom-select-add-placeholder="请输入单位（如：套、箱）" class="' + (fieldErrors.unit ? 'is-error' : '') + '"><option value="">请选择</option>'
        + unitOptions.map(function (u) { return '<option value="' + escapeHtml(u) + '"' + (u === form.unit ? ' selected' : '') + '>' + escapeHtml(u) + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>产品负责人</label><select data-cc-f="owner" class="' + (fieldErrors.owner ? 'is-error' : '') + '"><option value="">请选择</option>'
        + ['Admin', '张三', '李四'].map(function (o) { return '<option value="' + o + '"' + (o === form.owner ? ' selected' : '') + '>' + o + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>配货类型</label><select data-cc-f="fitType" class="' + (fieldErrors.fitType ? 'is-error' : '') + '"><option value="">请选择</option>'
        + ['普货', '配件', '耗材&辅料'].map(function (f) { return '<option value="' + f + '"' + (f === form.fitType ? ' selected' : '') + '>' + f + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label>特殊标识</label><select data-cc-f="specialTag" data-custom-select-addable="true" data-custom-select-add-label="＋ 新增特殊标识" data-custom-select-add-placeholder="请输入特殊标识"><option value="">请选择</option>'
        + (function () { var list = specialTagOptions.slice(); if (form.specialTag && list.indexOf(form.specialTag) === -1) list.push(form.specialTag); return list; }()).map(function (t) { return '<option value="' + escapeHtml(t) + '"' + (t === form.specialTag ? ' selected' : '') + '>' + escapeHtml(t) + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label>新品/老品</label><select data-cc-f="newness"><option value="">请选择</option>'
        + ['新品', '老品', '待识别'].map(function (n) { return '<option value="' + n + '"' + (n === form.newness ? ' selected' : '') + '>' + n + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label>首次立项时间</label>' + renderDateInputHtml('data-cc-f="firstProjectDate"', form.firstProjectDate, '请选择立项时间', isReadOnly) + '</div>'
        + '<div class="v2-create-field"><label>上市时间</label>' + renderDateInputHtml('data-cc-f="launchDate"', form.launchDate, '请选择上市时间', isReadOnly) + '</div>'
        + '<div class="v2-create-field"><label>识别码 <span class="ui-help-icon" data-tooltip="UPC/EAN/ISBN/GTIN/IMEI/SN等" tabindex="0">?</span></label><input data-cc-f="identificationCode" placeholder="请输入识别码" value="' + escapeHtml(form.identificationCode) + '"></div>'
        + '<div class="v2-create-field v2-create-field--span2"><label>销售平台</label><div class="v2-var-multi v2-plat-multi' + (comboPlatformOpen && !isReadOnly ? ' is-open' : '') + '">'
        + '<div class="v2-var-trigger" data-cc-plat-trigger tabindex="0">'
        + (form.salesPlatforms.length ? form.salesPlatforms.map(function (pl) { return '<span class="v2-var-chip">' + escapeHtml(pl) + (isReadOnly ? '' : '<button type="button" class="v2-var-chip-x" data-cc-plat-rm="' + escapeHtml(pl) + '" aria-label="移除 ' + escapeHtml(pl) + '">×</button>') + '</span>'; }).join('') : '<span class="v2-var-placeholder">' + (isReadOnly ? '—' : '请选择') + '</span>')
        + (!isReadOnly && form.salesPlatforms.length ? '<button type="button" class="v2-var-clear" data-cc-plat-clear title="清空" aria-label="清空销售平台">×</button>' : '')
        + '<span class="v2-var-arrow">⌄</span></div>'
        + '<div class="v2-var-panel"' + (comboPlatformOpen && !isReadOnly ? '' : ' hidden') + '>'
        + (SALES_PLATFORMS.length > 6 ? '<div class="v2-multi-search"><input type="text" data-v2-multi-filter placeholder="搜索销售平台..."></div>' : '')
        + SALES_PLATFORMS.map(function (pl) { var chk = form.salesPlatforms.indexOf(pl) > -1; return '<label class="v2-var-opt' + (chk ? ' is-checked' : '') + '" data-v2-multi-opt="' + escapeHtml(pl.toLowerCase()) + '"><input type="checkbox" data-cc-plat-check value="' + escapeHtml(pl) + '"' + (chk ? ' checked' : '') + '><span>' + escapeHtml(pl) + '</span></label>'; }).join('')
        + '<div class="v2-multi-empty" data-v2-multi-empty hidden>无匹配结果</div>'
        + '</div></div></div>'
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
        + '<div class="v2-create-field"><label><i class="req">*</i>包装尺寸（长*宽*高）</label><div class="size-triple' + (fieldErrors.pkgSize ? ' is-error' : '') + '"><input data-cc-f="pkgL" value="' + escapeHtml(form.pkgL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="pkgW" value="' + escapeHtml(form.pkgW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="pkgH" value="' + escapeHtml(form.pkgH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>包装毛重</label><div class="size-unit-input' + (fieldErrors.pkgWeight ? ' is-error' : '') + '"><input data-cc-f="pkgWeight" value="' + escapeHtml(form.pkgWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>箱规尺寸（长*宽*高）</label><div class="size-triple' + (fieldErrors.cartonSize ? ' is-error' : '') + '"><input data-cc-f="cartonL" value="' + escapeHtml(form.cartonL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="cartonW" value="' + escapeHtml(form.cartonW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-cc-f="cartonH" value="' + escapeHtml(form.cartonH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>箱规重量</label><div class="size-unit-input' + (fieldErrors.cartonWeight ? ' is-error' : '') + '"><input data-cc-f="cartonWeight" value="' + escapeHtml(form.cartonWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>箱规数量</label><div class="size-unit-input' + (fieldErrors.cartonQty ? ' is-error' : '') + '"><input data-cc-f="cartonQty" value="' + escapeHtml(form.cartonQty) + '" placeholder="请输入" inputmode="numeric"><span class="size-unit">pcs</span></div></div>'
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
        + '<div class="v2-create-field"><label><i class="req">*</i>申报价值（USD）</label><input data-cc-f="declarationValue" class="' + (fieldErrors.declarationValue ? 'is-error' : '') + '" type="number" min="0" step="0.01" placeholder="请输入申报价值" value="' + escapeHtml(form.declarationValue) + '"></div>'
        + '<div class="v2-create-field"><label>物流属性</label><select data-cc-f="logistics">'
        + ['普货', '含电', '纯电', '液体', '粉末', '膏体', '带磁', '纺织品', '木质'].map(function (l) { return '<option value="' + l + '"' + (l === form.logistics ? ' selected' : '') + '>' + l + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="v2-create-field"><label><i class="req">*</i>申报中文名</label><input data-cc-f="declareCn" class="' + (fieldErrors.declareCn ? 'is-error' : '') + '" placeholder="请输入申报中文名" value="' + escapeHtml(form.declareCn) + '"></div>'
        + '<div class="v2-create-field v2-create-field--span2"><label><i class="req">*</i>申报英文名</label><input data-cc-f="declareEn" class="' + (fieldErrors.declareEn ? 'is-error' : '') + '" placeholder="请输入申报英文名" value="' + escapeHtml(form.declareEn) + '"></div>'
        + '</div>'
        + '<div class="clearance-fee-block"><div class="clearance-fee-head"><h3>清关费用</h3></div><div class="clearance-table-wrap"><table class="clearance-table"><thead><tr><th>序号</th><th>国家</th><th>清关 HS CODE</th><th>清关单价</th><th>清关税率</th><th>备注</th><th>操作</th></tr></thead><tbody>' + clearanceRowsHtml + '</tbody></table><div class="clearance-add-row"><button type="button" class="clearance-add-button" data-cc-cr-add aria-label="添加国家">＋</button><span class="clearance-add-text">添加国家</span></div></div></div>'
        + '</section>';

      var purchaseRowsHtml = buildComboPurchaseRowsHtml();
      var comboPoCnt = (isDetail && detailProduct) ? getSkuPurchaseHistory(detailProduct).length : 0;
      var purchaseCard = '<section class="v2-sec-card" data-combo-sec="purchase">'
        + '<div class="v2-sec-card-head"><div class="v2-media-head-left"><span class="v2-sec-card-title">采购信息</span></div><div class="v2-pdoc-head-right">' + (isDetail && detailProduct ? '<button type="button" class="v2-doc-upload-btn" data-open-cc-po-history>历史采购记录 (' + comboPoCnt + ')</button>' : '') + '<button type="button" class="button primary purchase-add-button" data-cc-pr-add>＋ 新增采购</button></div></div>'
        + '<div class="purchase-info-table-wrap"><table class="editor-purchase-table"><thead><tr><th>供应商编码</th><th>供应商名称</th><th>代采供应商</th><th>供应商料号</th><th>采购周期（天数）</th><th>最小起订量</th><th>采购员</th><th>操作</th></tr></thead><tbody>' + purchaseRowsHtml + '</tbody></table></div>'
        + '</section>';

      var matTotal = form.materialRows.reduce(function (s, m) { return s + ((Number(m.cost) || 0) * (Number(m.ratio) || 0) / 100); }, 0).toFixed(4);
      var materialRowsHtml = form.materialRows.map(function (mr, idx) {
        return '<tr><td>' + (idx + 1) + '</td>'
          + '<td><select data-cc-mr-idx="' + idx + '" data-cc-mr-f="sku"><option value="">请选择关联辅料</option>' + comboMaterialCatalog.map(function (m) { return '<option value="' + m.sku + '"' + (m.sku === mr.sku ? ' selected' : '') + '>' + escapeHtml(m.name + ' / ' + m.sku) + '</option>'; }).join('') + '</select></td>'
          + '<td><input class="v2-readonly-input" value="' + escapeHtml(mr.cost || '') + '" placeholder="自动带入" readonly disabled tabindex="-1"></td>'
          + '<td><input data-cc-mr-idx="' + idx + '" data-cc-mr-f="ratio" value="' + escapeHtml(mr.ratio) + '" placeholder="100"></td>'
          + '<td><input data-cc-mr-idx="' + idx + '" data-cc-mr-f="remark" value="' + escapeHtml(mr.remark) + '" placeholder="请输入备注"></td>'
          + '<td><button type="button" class="link danger-link" data-cc-mr-remove="' + idx + '">删除</button></td></tr>';
      }).join('');

      var materialsCard = '<section class="v2-sec-card" data-combo-sec="materials">'
        + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">关联辅料</span></div>'
        + '<div class="material-table-wrap"><table class="editor-material-table"><thead><tr><th>序号</th><th>辅料品名 / 辅料SKU</th><th>单位成本</th><th>辅料比例 <span class="material-help">i</span></th><th>备注</th><th>操作</th></tr></thead><tbody>' + materialRowsHtml + '<tr class="material-add-row"><td><button type="button" class="material-add-button" data-cc-mr-add aria-label="新增关联辅料">＋</button></td><td colspan="5"><span>新增关联辅料</span></td></tr></tbody><tfoot><tr><td colspan="6"><strong>总计</strong><span>成本：<b>' + matTotal + '</b></span></td></tr></tfoot></table></div>'
        + '</section>';

      var mediaCard = renderPictureWallCard({
        secAttr: 'data-combo-sec="media"',
        prefix: 'cc',
        mediaTab: form.mediaTab,
        mainImages: form.mainImages,
        realImages: form.realImages,
        readOnly: isReadOnly,
        urlOpen: form.imgUrlOpen,
        urlDraft: form.imgUrlDraft
      });

      var comboTitleHtml = isDetail
        ? ('<h2>' + (isReadOnly ? '组合 SKU 详情' : '编辑组合 SKU') + ' · ' + escapeHtml(detailProduct.sku) + '<span class="v2-detail-mode-tag' + (isReadOnly ? '' : ' is-editing') + '">' + (isReadOnly ? '只读' : '编辑中') + '</span></h2>')
        : '<h2>新建组合 SKU</h2>';
      var comboCanAudit = isDetail && ['草稿', '已驳回'].includes(detailProduct.auditStatus);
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
              basicCard + comboCard + sizeCard + purchaseCard + mediaCard + logisticsCard + materialsCard +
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

      showComboCode();
      if (isReadOnly) {
        applyReadOnlyTextView(mask.querySelector('.combo-create-body'));
        if (options.auditPreview) mask.querySelector('[data-cc-detail-edit]').remove();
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

    mask.addEventListener('ui-select-option-added', function (e) {
      var fld = e.target && e.target.getAttribute('data-cc-f');
      var newVal = e.detail && String(e.detail.value || '').trim();
      if (!newVal) return;
      if (fld === 'specialTag') {
        if (specialTagOptions.indexOf(newVal) === -1) {
          specialTagOptions.push(newVal);
          try { localStorage.setItem('mp-shared-special-tags-v1', JSON.stringify(specialTagOptions)); } catch (err) { }
          toast('已新增特殊标识「' + newVal + '」');
        }
        form.specialTag = newVal;
        renderComboModal(true);
      } else if (fld === 'unit') {
        if (unitOptions.indexOf(newVal) === -1) {
          storeQuickValue('unit', newVal);
          toast('已新增单位「' + newVal + '」并同步至属性管理');
        }
        form.unit = newVal;
        delete fieldErrors.unit;
        renderComboModal(true);
      }
    });
    mask.addEventListener('change', function (e) {
      var crIdx = e.target.getAttribute('data-cc-cr-idx');
      if (crIdx !== null) { form.clearanceRows[Number(crIdx)][e.target.getAttribute('data-cc-cr-f')] = e.target.value; return; }
      var prIdx = e.target.getAttribute('data-cc-pr-idx');
      if (prIdx !== null) {
        var prRow = form.purchaseRows[Number(prIdx)];
        var pf = e.target.getAttribute('data-cc-pr-f');
        prRow[pf] = e.target.value;
        prRow.isPlaceholder = false;
        prRow.autoFromCombo = false;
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
        syncComboPurchaseFromChildren();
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
      if (e.target.matches('[data-create-img-url-input]')) { activeDraft().imgUrlDraft = e.target.value; return; }
      if (e.target.matches('[data-ib-name]')) { inlineBrandAdd.name = e.target.value; inlineBrandAdd.err = ''; return; }
      if (e.target.matches('[data-ib-code]')) {
        e.target.value = e.target.value.toUpperCase();
        inlineBrandAdd.code = e.target.value;
        inlineBrandAdd.err = '';
        return;
      }
      if (e.target.matches('[data-ic-name]')) { inlineCatAdd.name = e.target.value; inlineCatAdd.err = ''; return; }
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
      if (e.target.matches('[data-cc-img-url-input]')) { form.imgUrlDraft = e.target.value; return; }
      if (e.target.matches('[data-cc-search]')) {
        form.searchKw = e.target.value;
        updateComboListsDom();
        return;
      }
      var crIdx = e.target.getAttribute('data-cc-cr-idx');
      if (crIdx !== null) { form.clearanceRows[Number(crIdx)][e.target.getAttribute('data-cc-cr-f')] = e.target.value; return; }
      var prIdx = e.target.getAttribute('data-cc-pr-idx');
      if (prIdx !== null) {
        var prRowIn = form.purchaseRows[Number(prIdx)];
        if (prRowIn) {
          prRowIn[e.target.getAttribute('data-cc-pr-f')] = e.target.value;
          prRowIn.isPlaceholder = false;
        }
        return;
      }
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
          var errWrapCc = e.target.closest('.size-unit-input');
          if (errWrapCc) errWrapCc.classList.remove('is-error');
        }
        if ((fKey === 'singleL' || fKey === 'singleW' || fKey === 'singleH') && fieldErrors.singleSize && String(form.singleL || '').trim() && String(form.singleW || '').trim() && String(form.singleH || '').trim()) {
          delete fieldErrors.singleSize;
          var wS = e.target.closest('.size-triple'); if (wS) wS.classList.remove('is-error');
        }
        if ((fKey === 'pkgL' || fKey === 'pkgW' || fKey === 'pkgH') && fieldErrors.pkgSize && String(form.pkgL || '').trim() && String(form.pkgW || '').trim() && String(form.pkgH || '').trim()) {
          delete fieldErrors.pkgSize;
          var wP = e.target.closest('.size-triple'); if (wP) wP.classList.remove('is-error');
        }
        if ((fKey === 'cartonL' || fKey === 'cartonW' || fKey === 'cartonH') && fieldErrors.cartonSize && String(form.cartonL || '').trim() && String(form.cartonW || '').trim() && String(form.cartonH || '').trim()) {
          delete fieldErrors.cartonSize;
          var wC = e.target.closest('.size-triple'); if (wC) wC.classList.remove('is-error');
        }
        if (!Object.keys(fieldErrors).length) {
          errorMsg = '';
          var errEl = mask.querySelector('[data-cc-error]');
          if (errEl) errEl.textContent = '';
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
    mask.addEventListener('keydown', function (e) {
      if (e.target.matches('[data-ib-name], [data-ib-code]')) {
        if (e.key === 'Enter') { e.preventDefault(); var bSub = mask.querySelector('[data-ib-submit]'); if (bSub) bSub.click(); }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); var bCan = mask.querySelector('[data-ib-cancel]'); if (bCan) bCan.click(); }
        return;
      }
      if (e.target.matches('[data-ic-name], [data-ic-code]')) {
        if (e.key === 'Enter') { e.preventDefault(); var cSub = mask.querySelector('[data-ic-submit]'); if (cSub) cSub.click(); }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); var cCan = mask.querySelector('[data-ic-cancel]'); if (cCan) cCan.click(); }
      }
    });
    mask.addEventListener('click', async function (e) {
      if (saving || !mask.isConnected) return;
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
      if (e.target.closest('[data-cc-plat-clear]')) {
        e.stopPropagation();
        if (isReadOnly) return;
        form.salesPlatforms = [];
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
      if (e.target.closest('[data-open-cc-po-history]')) {
        if (detailProduct) openSkuPurchaseHistoryModal(detailProduct);
        return;
      }
      if (e.target.closest('[data-cc-pr-add]')) { form.purchaseRows.push({ code: '', name: '', proxySupplier: '', partNo: '', cost: '', cycle: '', moq: '', buyer: '' }); renderComboModal(true); return; }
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
      if (e.target.closest('[data-cc-img-url-toggle]') && !isReadOnly) {
        form.imgUrlOpen = !form.imgUrlOpen;
        form.imgUrlDraft = '';
        renderComboModal(true);
        if (form.imgUrlOpen) { var cUrlInp = mask.querySelector('[data-cc-img-url-input]'); if (cUrlInp) cUrlInp.focus(); }
        return;
      }
      if (e.target.closest('[data-cc-img-url-cancel]')) {
        form.imgUrlOpen = false;
        form.imgUrlDraft = '';
        renderComboModal(true);
        return;
      }
      if (e.target.closest('[data-cc-img-url-submit]') && !isReadOnly) {
        var cRawStr = String(form.imgUrlDraft || '').trim();
        var cRawUrls = [];
        cRawStr.split(/\r?\n/).forEach(function (line) {
          var l = line.trim();
          if (!l) return;
          if (/^data:image\//i.test(l)) cRawUrls.push(l);
          else l.split(/[\s,，]+/).forEach(function (part) { if (part.trim()) cRawUrls.push(part.trim()); });
        });
        var cValidUrls = cRawUrls.filter(function (u) { return /^https?:\/\/.+/i.test(u) || /^data:image\//i.test(u); });
        if (!cValidUrls.length) { toast('请输入有效的图片 URL（以 http:// 或 https:// 开头）', 'warning'); return; }
        var cBucket = form.mediaTab === 'physical' ? form.realImages : form.mainImages;
        var cAdded = 0;
        cValidUrls.forEach(function (u) {
          if (cBucket.length >= 30) return;
          var shortName = u.split('/').pop().split('?')[0] || 'URL 图片';
          cBucket.push({ name: shortName, src: u });
          cAdded += 1;
        });
        form.imgUrlOpen = false;
        form.imgUrlDraft = '';
        renderComboModal(true);
        toast('已通过 URL 添加 ' + cAdded + ' 张图片');
        return;
      }
      var stepBtn = e.target.closest('[data-cc-step]');
      if (stepBtn) {
        var sSku = stepBtn.getAttribute('data-cc-step-sku');
        var delta = parseInt(stepBtn.getAttribute('data-cc-step'), 10) || 0;
        if (selectedMap[sSku]) {
          selectedMap[sSku] = Math.max(1, selectedMap[sSku] + delta);
          updateComboListsDom();
          syncComboPurchaseFromChildren();
        }
        return;
      }
      var rm = e.target.closest('[data-cc-remove]');
      if (rm) {
        delete selectedMap[rm.getAttribute('data-cc-remove')];
        updateComboListsDom();
        syncComboPurchaseFromChildren();
        return;
      }
      var rowTr = e.target.closest('[data-cc-toggle-sku]');
      if (rowTr) {
        var sku = rowTr.getAttribute('data-cc-toggle-sku');
        if (selectedMap[sku]) delete selectedMap[sku];
        else selectedMap[sku] = 1;
        updateComboListsDom();
        syncComboPurchaseFromChildren();
        return;
      }
      var comboSubmitBtn = e.target.closest('[data-cc-submit]');
      if (comboSubmitBtn) {
        function staleComboOptions() {
          return (form.brandCode && !COMBO_BRAND_CODES.some(function (item) { return item.code === form.brandCode; })) ||
            (form.countryCode && !COMBO_COUNTRY_CODES.some(function (item) { return item.code === form.countryCode; })) ||
            (form.catCode && !CATEGORY_TREE.some(function (item) { return item.code === form.catCode; })) ||
            (form.unit && !unitOptions.includes(form.unit));
        }
        if (staleComboOptions()) { removedOption(); renderComboModal(true); return; }
        var comboTargetStatus = comboSubmitBtn.getAttribute('data-cc-submit') || '待审核';
        fieldErrors = {};
        errorMsg = '';
        if (!isDetail && form.brandCode && form.countryCode && form.catCode && !comboPrefix()) {
          errorMsg = '品牌码、国家码或一级类目码无效，请先在属性管理中修正';
          renderComboModal(true);
          return;
        }
        if (!form.brandCode) fieldErrors.brandCode = true;
        if (!form.countryCode) fieldErrors.countryCode = true;
        if (!form.catCode) fieldErrors.catCode = true;
        if (!String(form.name || '').trim()) fieldErrors.name = true;
        if (!form.salesStatus) fieldErrors.salesStatus = true;
        if (!form.unit) fieldErrors.unit = true;
        if (!form.owner) fieldErrors.owner = true;
        if (!form.fitType) fieldErrors.fitType = true;
        var hasBasicErr = Object.keys(fieldErrors).length > 0;
        var numericError = '';
        function validateAmount(key, label, group) {
          var text = String(form[key] ?? '').trim();
          var number = Number(text);
          var valid = /^\d+(\.\d{1,2})?$/.test(text) && Number.isFinite(number) && number > 0;
          var message = '须大于 0，最多两位小数';
          if (key === 'cartonQty') {
            valid = /^[1-9]\d*$/.test(text) && Number.isSafeInteger(number);
            message = '须为正整数';
          } else if (key === 'declarationValue') {
            valid = /^\d+(\.\d{1,2})?$/.test(text) && Number.isFinite(number) && number >= 0;
            message = '须大于或等于 0，最多两位小数';
          }
          if (!valid) {
            fieldErrors[group || key] = true;
            if (!numericError) numericError = label + (text ? message : '不能为空');
          }
        }
        ['L', 'W', 'H'].forEach(function (suffix, index) {
          var dimension = ['长', '宽', '高'][index];
          validateAmount('pkg' + suffix, '包装' + dimension, 'pkgSize');
          validateAmount('carton' + suffix, '箱规' + dimension, 'cartonSize');
        });
        validateAmount('pkgWeight', '包装毛重');
        validateAmount('cartonWeight', '箱规重量');
        validateAmount('cartonQty', '箱规数量');
        var hasSizeErr = Boolean(numericError);
        validateAmount('declarationValue', '申报价值');
        if (!String(form.declareCn || '').trim()) fieldErrors.declareCn = true;
        if (!String(form.declareEn || '').trim()) fieldErrors.declareEn = true;
        if (Object.keys(fieldErrors).length) {
          errorMsg = !hasBasicErr && numericError ? numericError : '请先完善标红的必填项';
          activeAnchor = hasBasicErr ? 'basic' : (hasSizeErr ? 'size' : 'logistics');
          renderComboModal(!hasBasicErr);
          if (!hasBasicErr) {
            var targetSec = mask.querySelector('[data-combo-sec="' + activeAnchor + '"]');
            if (targetSec) targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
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
          var comboChanged = businessDataChanged(snapshotForm, form) || businessDataChanged(snapshotSelected, selectedMap);
          if (detailProduct.auditStatus === '待审核' && !comboChanged) {
            toast('资料未修改，保留原审核申请', 'warning');
            return;
          }
          Object.assign(detailProduct, {
            barcode: form.identificationCode.trim() || '—',
            identificationCode: form.identificationCode.trim(),
            specialTag: form.specialTag || '',
            name: form.name.trim(),
            englishName: form.englishName.trim(),
            newness: form.newness,
            fitType: form.fitType || '普货',
            comboItems: selectedItems(),
            salesStatus: form.salesStatus || '开发中',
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
            cartonLength: form.cartonL, cartonWidth: form.cartonW, cartonHeight: form.cartonH, cartonWeight: form.cartonWeight, cartonQuantity: form.cartonQty,
            clearanceFees: form.clearanceRows.slice(),
            purchaseSuppliers: form.purchaseRows.slice(),
            materials: form.materialRows.slice(),
            mainImages: form.mainImages.slice(),
            realImages: form.realImages.slice(),
            supplier: (form.purchaseRows[0] && form.purchaseRows[0].name) || '—',
            proxySupplier: (form.purchaseRows[0] && form.purchaseRows[0].proxySupplier) || '',
            price: selectedPrice(),
            leadTime: (form.purchaseRows[0] && String(form.purchaseRows[0].cycle || '').trim()) ? (String(form.purchaseRows[0].cycle).trim() + ' 天') : (detailProduct.leadTime || '—'),
            remark: form.remark.trim(),
            updater: 'Admin',
            updatedAt: nowStr
          });
          var comboResult = '已保存组合 SKU 修改 ';
          if (comboTargetStatus === '待审核' && ['草稿', '已驳回'].includes(detailProduct.auditStatus)) {
            comboResult = '已提交审核 ';
            submitEditedSku(detailProduct, nowStr);
          } else {
            addOperationLog(detailProduct, '编辑', '保存组合 SKU 修改', 'Admin', nowStr);
          }
          snapshotForm = JSON.parse(JSON.stringify(form));
          snapshotSelected = Object.assign({}, selectedMap);
          isReadOnly = true;
          search();
          renderComboModal(true);
          toast(comboResult + detailProduct.sku);
          return;
        }
        var newRow = {
          id: null,
          codeSource: '新规则',
          lingxingSku: '—',
          relatedSpu: '—',
          barcode: form.identificationCode.trim() || '—',
          identificationCode: form.identificationCode.trim(),
          name: form.name.trim(),
          englishName: form.englishName.trim(),
          newness: form.newness,
          brand: brandObj.name,
          country: form.countryCode,
          color: '',
          size: '',
          specialTag: form.specialTag || '',
          fitType: form.fitType || '普货',
          category1: catObj.name,
          category2: '组合套装',
          category3: '',
          productType: '组合品',
          comboItems: selectedItems(),
          salesStatus: form.salesStatus || '开发中',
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
          cartonLength: form.cartonL, cartonWidth: form.cartonW, cartonHeight: form.cartonH, cartonWeight: form.cartonWeight, cartonQuantity: form.cartonQty,
          clearanceFees: form.clearanceRows.slice(),
          purchaseSuppliers: form.purchaseRows.slice(),
          materials: form.materialRows.slice(),
          mainImages: form.mainImages.slice(),
          realImages: form.realImages.slice(),
          supplier: (form.purchaseRows[0] && form.purchaseRows[0].name) || '—',
          proxySupplier: (form.purchaseRows[0] && form.purchaseRows[0].proxySupplier) || '',
          price: selectedPrice(),
          leadTime: (form.purchaseRows[0] && String(form.purchaseRows[0].cycle || '').trim()) ? (String(form.purchaseRows[0].cycle).trim() + ' 天') : '—',
          remark: form.remark.trim(),
          pushedEchang: false,
          pushedLingxing: false,
          enabled: true,
          auditStatus: comboTargetStatus,
          auditRejectReason: '',
          createdAt: nowStr,
          updatedAt: nowStr,
          icon: '◈'
        };
        var expectedCode = previewCode;
        var newSku;
        saving = true;
        mask.inert = true;
        mask.querySelectorAll('[data-cc-submit]').forEach(function (button) { button.disabled = true; });
        try {
          var assigned = await skuCodes([comboPrefix()], true);
          newSku = assigned.skus[0];
          newRow.id = assigned.rowIds[0];
        } catch (err) {
          saving = false;
          mask.inert = false;
          mask.querySelectorAll('[data-cc-submit]').forEach(function (button) { button.disabled = false; });
          errorMsg = '编码分配失败，已保留填写内容，请重试';
          mask.querySelector('[data-cc-error]').textContent = errorMsg;
          return;
        }
        if (staleComboOptions()) {
          removedOption();
          renderComboModal(true);
          mask.inert = false;
          saving = false;
          return;
        }
        newRow.sku = newSku;
        newRow.model = newSku;
        var result = comboTargetStatus === '草稿' ? '已保存组合 SKU 草稿 ' : '已创建组合 SKU 并提交审核 ';
        newRow.operationLogs = [{ type: '新增', content: result + newSku + '（含 ' + skus.length + ' 种单品）', operator: 'Admin', time: nowStr }];
        registerNewSku(newRow);
        close();
        search();
        var notice = expectedCode && expectedCode !== newSku ? '预览编码 ' + expectedCode + ' 已被占用，' : '';
        toast(notice + result + newSku);
      }
    });

    mask.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(mask);
    renderComboModal(false);
  }

  /* ===== V2 建品：SPU 新建 / 选择 / 详情 ===== */
  function openSpuCreateModal() {
    openUnifiedCreateModal({ mode: 'new' });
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
      openUnifiedCreateModal({ spuCode: spu.code, lockSpu: true });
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
  async function openUnifiedCreateModal(options) {
    options = options || {};
    // 其他标签页也可能已经发号，每次进入建品流程时刷新预览用的流水记录。
    if (!options.auditPreview) {
      try { await skuCodes([], false); }
      catch (err) { toast('暂时无法读取历史流水，保存时会重试', 'warning'); }
    }
    var isDetail = options.mode === 'detail';
    var isReadOnly = isDetail && options.readOnly !== false;
    var copySource = options.copySource;
    var lockSpu = Boolean(options.lockSpu || copySource);
    var mode = isDetail ? 'detail' : (lockSpu ? 'existing' : 'new');
    var step = (lockSpu || isDetail) ? 2 : 1;
    var selectedSpuCode = copySource ? copySource.relatedSpu : (options.spuCode || '');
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
        model: '',
        name: '',
        englishName: '',
        unit: '',
        owner: owner || 'Admin',
        newness: '',
        salesStatus: '',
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
        docTab: '说明书', docUploadCat: '说明书',
        productDocs: [],
        techChangeRows: [],
        certFiles: [], certUploadType: 'UL',
        singleL: '', singleW: '', singleH: '', singleWeight: '',
        pkgL: '', pkgW: '', pkgH: '', pkgWeight: '',
        cartonL: '', cartonW: '', cartonH: '', cartonWeight: '', cartonQty: '',
        hsCode: '', declarationValue: '', declareCn: '', declareEn: '', logistics: '普货',
        clearanceRows: [],
        purchaseRows: [{ code: 'SUP-001', name: '深圳焊虎机电有限公司', proxySupplier: '', partNo: '', cost: '', cycle: '', moq: '', buyer: 'Admin' }],
        materialRows: [],
        mediaTab: 'main', imgUrlOpen: false, imgUrlDraft: '',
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
        copySourceSku: p.copySourceSku,
        copySourceId: p.copySourceId,
        country: p.country || '',
        model: p.model || '',
        name: p.name || '',
        englishName: p.englishName || '',
        unit: p.unit || '台',
        owner: p.owner || 'Admin',
        newness: p.newness || '新品',
        salesStatus: p.salesStatus || '开发中',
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
              if (p.size) rows.push({ attrKey: 'size', values: String(p.size).split(/[,，、]+/).map(function (x) { return x.trim(); }).filter(Boolean) });
              return rows.length ? rows : [{ attrKey: '', values: [] }];
            }()),
        ratedPower: p.ratedPower || '', voltage: p.voltage || '', current: p.current || '', frequency: p.frequency || '',
        usageEnv: p.usageEnv || '', tempRange: p.tempRange || '', ipRating: p.ipRating || '', firmwareVersion: p.firmwareVersion || '',
        corePerfParams: p.corePerfParams || '', featureConfig: p.featureConfig || '',
        docTab: '说明书', docUploadCat: '说明书',
        productDocs: Array.isArray(p.productDocs)
          ? p.productDocs.map(function (f) { return Object.assign({}, f); })
          : [].concat(
              (Array.isArray(p.manualFiles) ? p.manualFiles : []).map(function (f, i) {
                return Object.assign({ id: 'pd-m-' + i + '-' + Date.now(), category: '说明书', uploader: p.creator || 'Admin', isActiveSpec: false }, f);
              }),
              p.activeSpecFile ? [Object.assign({ id: 'pd-s-' + Date.now(), category: '规格书', uploader: p.creator || 'Admin', isActiveSpec: true }, p.activeSpecFile)] : []
            ),
        techChangeRows: Array.isArray(p.techChanges) ? p.techChanges.map(function (r) { return Object.assign({}, r); }) : [],
        certFiles: Array.isArray(p.certFiles) ? p.certFiles.map(function (r) { return Object.assign({}, r); }) : [],
        certUploadType: 'UL',
        singleL: p.singleLength !== undefined ? p.singleLength : '32', singleW: p.singleWidth !== undefined ? p.singleWidth : '18', singleH: p.singleHeight !== undefined ? p.singleHeight : '26', singleWeight: p.singleWeight !== undefined ? p.singleWeight : '0.85',
        pkgL: p.packageLength !== undefined ? p.packageLength : '35', pkgW: p.packageWidth !== undefined ? p.packageWidth : '21', pkgH: p.packageHeight !== undefined ? p.packageHeight : '29', pkgWeight: p.packageWeight !== undefined ? p.packageWeight : '0.98',
        cartonL: p.cartonLength !== undefined ? p.cartonLength : '38', cartonW: p.cartonWidth !== undefined ? p.cartonWidth : '24', cartonH: p.cartonHeight !== undefined ? p.cartonHeight : '32', cartonWeight: p.cartonWeight !== undefined ? p.cartonWeight : '1.25', cartonQty: p.cartonQuantity !== undefined ? p.cartonQuantity : '1',
        hsCode: p.hsCode || '', declarationValue: (p.declarationValue !== undefined && p.declarationValue !== '') ? p.declarationValue : '120.00', declareCn: (p.declareNameCn !== undefined && p.declareNameCn !== '') ? p.declareNameCn : (p.name || ''), declareEn: (p.declareNameEn !== undefined && p.declareNameEn !== '') ? p.declareNameEn : (p.englishName || 'Welding Machine'), logistics: p.logistics || '普货',
        clearanceRows: Array.isArray(p.clearanceFees) ? p.clearanceFees.map(function (r) { return Object.assign({}, r); }) : [],
        purchaseRows: Array.isArray(p.purchaseSuppliers) && p.purchaseSuppliers.length
          ? p.purchaseSuppliers.map(function (r) { return Object.assign({ cost: '' }, r); })
          : [{ code: (findSupplierMeta(p.supplier) && findSupplierMeta(p.supplier).code) || 'SUP-001', name: p.supplier && p.supplier !== '—' ? p.supplier : '深圳焊虎机电有限公司', proxySupplier: p.proxySupplier && p.proxySupplier !== '—' ? p.proxySupplier : '', partNo: '', cost: p.price ? String(p.price).replace(/[^\d.]/g, '') : '', cycle: p.leadTime ? String(p.leadTime).replace(/[^\d]/g, '') : '', moq: '', buyer: 'Admin' }],
        materialRows: Array.isArray(p.materials) ? p.materials.map(function (r) { return Object.assign({}, r); }) : [],
        mediaTab: 'main', imgUrlOpen: false, imgUrlDraft: '',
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
          productDocs: (d.productDocs || []).map(function (f) { return Object.assign({}, f); }),
          techChangeRows: (d.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
          certFiles: (d.certFiles || []).map(function (r) { return Object.assign({}, r); }),
          clearanceRows: d.clearanceRows.map(function (r) { return Object.assign({}, r); }),
          purchaseRows: d.purchaseRows.map(function (r) { return Object.assign({}, r); }),
          materialRows: d.materialRows.map(function (r) { return Object.assign({}, r); }),
          mainImages: d.mainImages.slice(),
          realImages: d.realImages.slice()
        });
      });
    }
    // 列表和弹窗内复制共用草稿逻辑，仅带入产品资料和直接来源。
    function copySkuDraft(source, sourceDisplay) {
      var originSku = source.existingSku || source.copySourceSku || '';
      return Object.assign(cloneDraftList([source])[0], {
        uid: 'd' + (draftSeq++),
        copySourceSku: originSku,
        copySourceId: source.existingId || source.copySourceId,
        copiedFromDisplay: sourceDisplay || originSku,
        isExisting: false,
        existingId: null,
        existingSku: '',
        identificationCode: '',
        lingxingSku: ''
      });
    }
    function recordCopyOrigin(row, draft, now) {
      if (!draft.copySourceSku) return;
      row.copySourceSku = draft.copySourceSku;
      row.copySourceId = draft.copySourceId;
      row.copiedAt = now;
      row.operationLogs[0].content = '复制自 SKU ' + row.copySourceSku + '，' + row.operationLogs[0].content;
    }
    var detailSpuObj = (isDetail || lockSpu) ? spuRegistry.find(function (s) { return s.code === selectedSpuCode; }) : null;
    var spuForm = isDetail && detailSpuObj ? {
      brand: detailSpuObj.brand || '',
      category1: detailSpuObj.category1 || '',
      category2: detailSpuObj.category2 || '',
      category3: detailSpuObj.category3 || '',
      name: detailSpuObj.name || '',
      remark: detailSpuObj.remark || ''
    } : {
      brand: '',
      category1: '',
      category2: '',
      category3: '',
      name: '',
      remark: ''
    };
    var addToExistingSpu = Boolean(!isDetail && lockSpu && !copySource && detailSpuObj);
    var drafts = isDetail && detailSpuObj
      ? (spuVariants(detailSpuObj.code).length ? spuVariants(detailSpuObj.code).map(draftFromProduct) : [createEmptyDraft('Admin')])
      : (addToExistingSpu
        ? [createEmptyDraft('Admin')].concat(spuVariants(detailSpuObj.code).map(draftFromProduct))
        : [copySource ? copySkuDraft(draftFromProduct(copySource)) : createEmptyDraft('Admin')]);
    var snapshotSpu = Object.assign({}, spuForm);
    var snapshotDrafts = cloneDraftList(drafts);
    var focusedDraft = options.focusSkuId
      ? drafts.find(function (d) { return d.existingId === options.focusSkuId; })
      : (addToExistingSpu ? drafts[0] : null);
    var activeDraftUid = (focusedDraft || drafts[0]).uid;
    var activeSkuTab = 'basic';
    var skuAnchorLockUntil = 0;
    var errorMsg = '';
    var step1Errors = {};
    var step2Errors = {};
    var modalCasOpen = false;
    var brandDropOpen = false;
    var inlineBrandAdd = { open: false, name: '', code: '', err: '' };
    var inlineCatAdd = { level: 0, name: '', code: '', err: '' };
    var modalCasDraft = { l1: '', l2: '', l3: '' };
    var openVariantIdx = -1;
    var skuPlatformOpen = false;

    var mask = document.createElement('div');
    mask.className = 'v2-create-mask' + (options.auditPreview ? ' review-preview' : '');
    document.body.appendChild(mask);

    function currentSpuMeta() {
      if (isDetail && detailSpuObj) {
        return {
          code: detailSpuObj.code,
          brand: spuForm.brand,
          category1: spuForm.category1,
          category2: spuForm.category2,
          category3: spuForm.category3,
          name: spuForm.name,
          source: detailSpuObj.source,
          creator: detailSpuObj.creator,
          createdAt: detailSpuObj.createdAt,
          updater: detailSpuObj.updater,
          updatedAt: detailSpuObj.updatedAt
        };
      }
      if (mode === 'existing') {
        var found = spuRegistry.find(function (s) { return s.code === selectedSpuCode; });
        return found || { code: '', brand: '', category1: '', category2: '', category3: '', name: '', creator: 'Admin' };
      }
      var previewCode = (spuForm.brand && spuForm.category1 && spuForm.category2)
        ? buildSpuCode(spuForm)
        : '待选品牌与类目';
      return {
        code: previewCode,
        brand: spuForm.brand,
        category1: spuForm.category1,
        category2: spuForm.category2,
        category3: spuForm.category3,
        name: spuForm.name,
        creator: 'Admin'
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
      return spuCode + country + String(baseSeq + offset).padStart(3, '0');
    }
    function activeAuditStatus() {
      var id = activeDraft().existingId;
      return getRowAuditStatus(products.find(function (row) { return row.id === id; }));
    }
    function detailSaveButtons(newCount) {
      var status = activeAuditStatus();
      if (!newCount && !['草稿', '已驳回'].includes(status)) {
        return '<button type="button" class="ui-button ui-button--primary" data-create-save="keep">保存</button>';
      }
      return '<button type="button" class="ui-button" data-create-save="草稿">保存草稿</button><button type="button" class="ui-button ui-button--primary" data-create-save="待审核">提交审核</button>';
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
    var spuNameSuggestOpen = false;
    function parseSpuNameTokens(raw) {
      return String(raw || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    }
    function highlightSpuText(text, tokens) {
      var str = String(text || '—');
      if (!tokens || !tokens.length) return escapeHtml(str);
      var escapedParts = tokens.slice().sort(function (a, b) { return b.length - a.length; }).map(function (t) {
        return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      });
      if (!escapedParts.length) return escapeHtml(str);
      var re = new RegExp('(' + escapedParts.join('|') + ')', 'gi');
      var out = '', last = 0, m;
      while ((m = re.exec(str)) !== null) {
        if (m.index > last) out += escapeHtml(str.slice(last, m.index));
        out += '<mark class="v2-spu-hl">' + escapeHtml(m[0]) + '</mark>';
        last = m.index + m[0].length;
        if (m[0].length === 0) break;
      }
      if (last < str.length) out += escapeHtml(str.slice(last));
      return out;
    }
    function isSameBrandAndCategory(s) {
      if (spuForm.brand && s.brand !== spuForm.brand) return false;
      if (spuForm.category1 && s.category1 !== spuForm.category1) return false;
      if (spuForm.category2 && s.category2 !== spuForm.category2) return false;
      if (spuForm.category3 && s.category3 && s.category3 !== spuForm.category3) return false;
      return true;
    }
    function findNameMatchedSpus(rawName) {
      if (!spuForm.brand || !spuForm.category1 || !spuForm.category2) return [];
      var tokens = parseSpuNameTokens(rawName);
      if (!tokens.length) return [];
      return spuRegistry.filter(function (s) {
        if (!isSameBrandAndCategory(s)) return false;
        var hay = (String(s.name || '') + ' ' + String(s.code || '')).toLowerCase();
        return tokens.every(function (tk) { return hay.indexOf(tk) > -1; });
      }).slice(0, 6);
    }
    function findExactDuplicateSpu(rawName) {
      var norm = String(rawName || '').replace(/\s+/g, '').toLowerCase();
      if (!norm) return null;
      return spuRegistry.find(function (s) {
        if (isDetail && detailSpuObj && s.code === detailSpuObj.code) return false;
        if (!isSameBrandAndCategory(s)) return false;
        return String(s.name || '').replace(/\s+/g, '').toLowerCase() === norm;
      }) || null;
    }
    function findSimilarSpus() {
      if (!spuForm.brand || !spuForm.category1 || !spuForm.category2) return [];
      var kwRaw = String(spuForm.name || '').trim();
      if (kwRaw) return findNameMatchedSpus(kwRaw);
      return spuRegistry.filter(isSameBrandAndCategory).slice(0, 6);
    }
    function renderNameSuggestHtml() {
      if (isDetail || !spuNameSuggestOpen) return '';
      if (!spuForm.brand || !spuForm.category1 || !spuForm.category2) return '';
      var kwRaw = String(spuForm.name || '').trim();
      if (!kwRaw) return '';
      var list = findNameMatchedSpus(kwRaw);
      if (!list.length) return '';
      var tokens = parseSpuNameTokens(kwRaw);
      return '<div class="v2-spu-suggest-pop" role="listbox">'
        + '<div class="v2-spu-suggest-head"><span>同品牌同类目下找到 <b>' + list.length + '</b> 个已有 SPU</span><button type="button" class="v2-spu-suggest-close" data-spu-suggest-close aria-label="关闭联想">×</button></div>'
        + '<div class="v2-spu-suggest-list">'
        + list.map(function (s) {
            var isLegacy = s.source === '存量';
            var vCnt = spuVariants(s.code).length;
            return '<div class="v2-spu-suggest-item">'
              + '<div class="v2-spu-suggest-info">'
              + '<div class="v2-spu-suggest-top"><span class="v2-spu-dedup-code">' + highlightSpuText(s.code, tokens) + '</span><span class="v2-spu-suggest-name" title="' + escapeHtml(s.name || '') + '">' + highlightSpuText(s.name || '—', tokens) + '</span></div>'
              + '<div class="v2-spu-suggest-meta">' + escapeHtml([s.brand, formatCategoryPath(s), '创建人 ' + (s.creator || 'Admin'), '已有 ' + vCnt + ' 个 SKU'].join(' · ')) + '</div>'
              + '</div>'
              + (isLegacy ? '<span class="v2-spu-dedup-legacy">存量·冻结</span>' : '<button type="button" class="v2-spu-suggest-go" data-switch-existing-spu="' + escapeHtml(s.code) + '">直接加 SKU</button>')
              + '</div>';
          }).join('')
        + '</div></div>';
    }
    function renderDedupListHtml() {
      var readyScope = Boolean(spuForm.brand && spuForm.category1 && spuForm.category2);
      if (!readyScope) {
        return '<div class="v2-spu-dedup-head"><span class="v2-spu-dedup-title">相似 SPU 查重参考</span><span class="v2-spu-dedup-badge is-idle">待选品牌与类目</span></div>'
          + '<div class="v2-spu-dedup-list"><div class="v2-spu-dedup-empty">选择品牌与产品类目后，自动展示同品牌同类目下的已有 SPU 供查重</div></div>';
      }
      var list = findSimilarSpus();
      var kwRaw = String(spuForm.name || '').trim();
      var tokens = parseSpuNameTokens(kwRaw);
      var badgeHtml = kwRaw
        ? (list.length ? '<span class="v2-spu-dedup-badge">名称命中 ' + list.length + ' 个已有 SPU</span>' : '<span class="v2-spu-dedup-badge is-clean">名称未命中重复款</span>')
        : (list.length ? '<span class="v2-spu-dedup-badge">同品牌/类目 ' + list.length + ' 个</span>' : '<span class="v2-spu-dedup-badge is-clean">未发现重复款</span>');
      var itemsHtml = list.length
        ? list.map(function (s) {
            var isLegacy = s.source === '存量';
            var vCnt = spuVariants(s.code).length;
            return '<div class="v2-spu-dedup-item">'
              + '<div class="v2-spu-dedup-top"><span class="v2-spu-dedup-code">' + highlightSpuText(s.code, tokens) + '</span>'
              + (isLegacy ? '<span class="v2-spu-dedup-legacy">存量·冻结</span>' : '<button type="button" class="v2-spu-dedup-go" data-switch-existing-spu="' + escapeHtml(s.code) + '">直接在此加 SKU →</button>')
              + '</div>'
              + '<div class="v2-spu-dedup-name" title="' + escapeHtml(s.name || '') + '">' + highlightSpuText(s.name || '—', tokens) + '</div>'
              + '<div class="v2-spu-dedup-meta">' + escapeHtml([s.brand, formatCategoryPath(s), '创建人 ' + (s.creator || 'Admin'), '已有 ' + vCnt + ' 个 SKU'].join(' · ')) + '</div>'
              + '</div>';
          }).join('')
        : '<div class="v2-spu-dedup-empty">' + (kwRaw ? '同品牌同类目下未找到包含该关键词的已有 SPU，可放心新建全新款式' : '当前品牌与类目下暂无已有 SPU，可放心新建全新款式') + '</div>';
      return '<div class="v2-spu-dedup-head"><span class="v2-spu-dedup-title">相似 SPU 查重参考</span>' + badgeHtml + '</div><div class="v2-spu-dedup-list">' + itemsHtml + '</div>';
    }
    function draftStatusInfo(d) {
      if (!d || !d.country) return { ready: false, text: '待选国家' };
      if (!String(d.model || '').trim()) return { ready: false, text: '待填型号' };
      if (!String(d.name || '').trim()) return { ready: false, text: '待填品名' };
      if (!d.salesStatus) return { ready: false, text: '待选销售状态' };
      if (!d.unit) return { ready: false, text: '待选单位' };
      if (!d.owner) return { ready: false, text: '待选负责人' };
      if (!d.fitType) return { ready: false, text: '待选配货类型' };
      if (!String(d.singleL || '').trim() || !String(d.singleW || '').trim() || !String(d.singleH || '').trim()
        || !String(d.singleWeight || '').trim()
        || !String(d.pkgL || '').trim() || !String(d.pkgW || '').trim() || !String(d.pkgH || '').trim()
        || !String(d.pkgWeight || '').trim()
        || !String(d.cartonL || '').trim() || !String(d.cartonW || '').trim() || !String(d.cartonH || '').trim()
        || !String(d.cartonWeight || '').trim()
        || !String(d.cartonQty || '').trim()) {
        return { ready: false, text: '待填尺寸重量' };
      }
      if (!String(d.declarationValue === undefined || d.declarationValue === null ? '' : d.declarationValue).trim()
        || !String(d.declareCn || '').trim()
        || !String(d.declareEn || '').trim()) {
        return { ready: false, text: '待填报关信息' };
      }
      return { ready: true, text: '必填已完' };
    }
    function isDraftReady(d) { return draftStatusInfo(d).ready; }
    function validateStep1() {
      errorMsg = '';
      step1Errors = {};
      if (!spuForm.brand) step1Errors.brand = true;
      if (!spuForm.category1 || !spuForm.category2) step1Errors.category = true;
      if (!String(spuForm.name || '').trim()) step1Errors.name = true;
      if (Object.keys(step1Errors).length) {
        errorMsg = '请先完善标红的必填项';
        return false;
      }
      if (!isDetail && !spuPrefix(spuForm)) {
        errorMsg = '品牌码或类目码无效，请先在属性管理中修正';
        return false;
      }
      var exactDup = findExactDuplicateSpu(spuForm.name);
      if (exactDup) {
        step1Errors.name = true;
        errorMsg = '已存在同名 SPU（' + exactDup.code + '），请直接在该 SPU 下新增 SKU 或修改名称';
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
      var newDraftsOnly = drafts.filter(function (d) { return !d.isExisting; });
      var readyTargetDrafts = addToExistingSpu ? newDraftsOnly : drafts;
      var readyCount = readyTargetDrafts.filter(isDraftReady).length;

      var bodyHtml = '';
      var footLeftHtml = '';
      var footRightHtml = '';

      if (step === 1) {
        var hasCode = Boolean(spuPrefix(spuForm));
        var brandCode = spuForm.brand ? spuBrandCode(spuForm.brand) : '--';
        var catCode = spuCategoryParts(spuForm) || ['-', '-', '-'];
        var seqStr = hasCode ? spuMeta.code.slice(spuPrefix(spuForm).length) : '---';
        var spuCatPath = [spuForm.category1, spuForm.category2, spuForm.category3].filter(Boolean).join(' / ');
        var casNode1 = CATEGORY_TREE.find(function (n) { return n.name === modalCasDraft.l1; });
        var casL2 = casNode1 ? casNode1.children : [];
        var casNode2 = casL2.find(function (c) { return c.name === modalCasDraft.l2; });
        var casL3 = casNode2 ? casNode2.children : [];
        var casDraftPath = [modalCasDraft.l1, modalCasDraft.l2, modalCasDraft.l3].filter(Boolean).join(' / ');
        var casFootHtml = '';
        if (inlineCatAdd.level) {
          var icLv = inlineCatAdd.level;
          var icLabel = icLv === 1 ? '一级类目' : (icLv === 2 ? '二级类目' : '三级类目');
          var icParent = icLv === 2 ? modalCasDraft.l1 : (icLv === 3 ? (modalCasDraft.l1 + ' / ' + modalCasDraft.l2) : '');
          casFootHtml = '<div class="v2-inline-cat-bar" data-inline-cat-box>'
            + '<div class="v2-inline-cat-head">'
            + '<span class="v2-inline-cat-title">新增' + icLabel + (icParent ? ('<em> · 归属：' + escapeHtml(icParent) + '</em>') : '') + '</span>'
            + '<span class="v2-inline-cat-hint">同一上级下自动顺延，Z 后为 AA，旧码不复用</span>'
            + '</div>'
            + '<div class="v2-inline-cat-row">'
            + '<input class="v2-inline-add-inp" data-ic-name placeholder="请输入' + icLabel + '名称" maxlength="32" value="' + escapeHtml(inlineCatAdd.name) + '">'
            + '<input class="v2-inline-add-code" data-ic-code readonly disabled tabindex="-1" aria-label="自动分配的类目码" value="' + escapeHtml(inlineCatAdd.code) + '">'
            + '<button type="button" class="ui-query-button" data-ic-cancel>取消</button>'
            + '<button type="button" class="ui-query-button ui-query-button--primary" data-ic-submit>保存并选中</button>'
            + '</div>'
            + (inlineCatAdd.err ? '<div class="v2-inline-cat-err">' + escapeHtml(inlineCatAdd.err) + '</div>' : '')
            + '</div>';
        } else {
          casFootHtml = '<div class="cat-cascader-foot"><span class="cat-cascader-preview">' + (casDraftPath ? ('已选：<b>' + escapeHtml(casDraftPath) + '</b>') : '至少选择至二级类目') + '</span><div class="cat-cascader-foot-btns"><button type="button" class="ui-query-button" data-mcas-reset>清空</button><button type="button" class="ui-query-button ui-query-button--primary" data-mcas-confirm>确定</button></div></div>';
        }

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
          + '</div>' + (!isDetail ? '<div class="v2-cas-col-foot"><button type="button" class="v2-cas-add-btn' + (inlineCatAdd.level === 1 ? ' is-active' : '') + '" data-quick-add-cat="1">＋ 新增一级</button></div>' : '') + '</div>'
          + '<div class="cat-cascader-col"><div class="cat-cascader-col-head">二级类目</div><div class="cat-cascader-col-body">'
          + (casL2.length ? casL2.map(function (c) { return '<button type="button" class="cat-cascader-opt' + (c.name === modalCasDraft.l2 ? ' is-active' : '') + '" data-mcas-l2="' + escapeHtml(c.name) + '"><span>' + escapeHtml(c.name) + '</span><em>›</em></button>'; }).join('') : '<div class="cat-cascader-empty">请先选择一级类目</div>')
          + '</div>' + (!isDetail ? '<div class="v2-cas-col-foot"><button type="button" class="v2-cas-add-btn' + (inlineCatAdd.level === 2 ? ' is-active' : '') + '" data-quick-add-cat="2"' + (modalCasDraft.l1 ? '' : ' disabled title="请先选择一级类目"') + '>＋ 新增二级</button></div>' : '') + '</div>'
          + '<div class="cat-cascader-col"><div class="cat-cascader-col-head">三级类目（选填）</div><div class="cat-cascader-col-body">'
          + (casL3.length ? casL3.map(function (c) { return '<button type="button" class="cat-cascader-opt' + (c === modalCasDraft.l3 ? ' is-active' : '') + '" data-mcas-l3="' + escapeHtml(c) + '"><span>' + escapeHtml(c) + '</span></button>'; }).join('') : '<div class="cat-cascader-empty">' + (casNode1 ? '请选择二级类目' : '—') + '</div>')
          + '</div>' + (!isDetail ? '<div class="v2-cas-col-foot"><button type="button" class="v2-cas-add-btn' + (inlineCatAdd.level === 3 ? ' is-active' : '') + '" data-quick-add-cat="3"' + (modalCasDraft.l2 ? '' : ' disabled title="请先选择二级类目"') + '>＋ 新增三级</button></div>' : '') + '</div>'
          + '</div>'
          + casFootHtml
          + '</div></div>';

        var brandDropText = spuForm.brand ? (spuForm.brand + ' (' + spuBrandCode(spuForm.brand) + ')') : '';
        var brandFootHtml = inlineBrandAdd.open
          ? ('<div class="v2-inline-add-box" data-inline-brand-box>'
              + '<div class="v2-inline-add-row">'
              + '<input class="v2-inline-add-inp" data-ib-name placeholder="品牌名称，如 WELDCRAFT" maxlength="32" value="' + escapeHtml(inlineBrandAdd.name) + '">'
              + '<input class="v2-inline-add-code" data-ib-code maxlength="3" placeholder="1～3位大写(推荐2位)" value="' + escapeHtml(inlineBrandAdd.code) + '">'
              + '</div>'
              + '<div class="v2-inline-add-meta">'
              + '<span class="v2-inline-add-tip' + (inlineBrandAdd.err ? ' is-err' : '') + '">' + escapeHtml(inlineBrandAdd.err || '保存后同步至属性管理') + '</span>'
              + '<div class="v2-inline-add-btns"><button type="button" class="ui-query-button" data-ib-cancel>取消</button><button type="button" class="ui-query-button ui-query-button--primary" data-ib-submit>确定</button></div>'
              + '</div></div>')
          : '<div class="v2-drop-quick-foot"><button type="button" class="v2-drop-quick-btn" data-quick-add-brand>＋ 新增品牌</button></div>';
        var brandDropdownHtml = '<div class="v2-brand-dropdown' + (brandDropOpen ? ' is-open' : '') + '">'
          + '<button type="button" class="v2-brand-trigger' + (step1Errors.brand ? ' is-error' : '') + '" data-brand-trigger' + (isDetail ? ' disabled' : '') + ' aria-expanded="' + brandDropOpen + '">'
          + '<span class="v2-brand-trigger-text' + (brandDropText ? '' : ' is-placeholder') + '">' + escapeHtml(brandDropText || '请选择品牌') + '</span>'
          + (brandDropText && !isDetail ? '<span class="cat-cascader-clear" data-brand-clear title="清空品牌">×</span>' : '')
          + '<span class="cat-cascader-arrow" aria-hidden="true">⌄</span>'
          + '</button>'
          + '<div class="v2-brand-panel"' + (brandDropOpen && !isDetail ? '' : ' hidden') + '>'
          + '<div class="v2-brand-list">'
          + defaultBrands.map(function (b) {
              var activeB = b === spuForm.brand;
              return '<button type="button" class="v2-brand-opt' + (activeB ? ' is-active' : '') + '" data-brand-pick="' + escapeHtml(b) + '"><span>' + escapeHtml(b + ' (' + spuBrandCode(b) + ')') + '</span>' + (activeB ? '<em>✓</em>' : '') + '</button>';
            }).join('')
          + '</div>'
          + brandFootHtml
          + '</div></div>';

        bodyHtml = '<div class="v2-step1-wrap">'
          + '<div class="v2-step1-main">'
          + '<div class="v2-step1-left">'
          + '<div class="v2-step1-form-card"><div class="v2-sec-card-head"><span class="v2-sec-card-title">' + (isDetail ? 'SPU 基本信息' : '新建 SPU（全新款式）') + '</span></div><div class="v2-create-grid">'
          + '<div class="v2-create-field"><label><i class="req">*</i>品牌</label>' + brandDropdownHtml + '</div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>产品类目</label>' + modalCascaderHtml + '</div>'
          + '<div class="v2-create-field v2-create-field--full"><label><i class="req">*</i>SPU 名称</label><div class="v2-spu-name-wrap"><input data-spu-f="name" autocomplete="off" class="' + (step1Errors.name ? 'is-error' : '') + '"' + (!isDetail && !hasCode ? ' disabled' : '') + ' placeholder="' + (!isDetail && !hasCode ? '请先选择品牌和产品类目后输入 SPU 名称' : '如：ARCCAPTAIN MIG-260P 工业逆变焊机（支持空格输多个词查同款）') + '" value="' + escapeHtml(spuForm.name) + '"><div class="v2-spu-suggest-slot" data-spu-suggest>' + renderNameSuggestHtml() + '</div></div></div>'
          + '<div class="v2-create-field v2-create-field--full v2-step1-desc-field"><label>SPU 描述</label><div class="v2-spu-desc-wrap"><textarea data-spu-f="remark" maxlength="500" placeholder="' + (isReadOnly ? '—' : '选填，可补充款级共性说明') + '">' + escapeHtml(spuForm.remark) + '</textarea>' + (isReadOnly ? '' : '<span class="v2-spu-desc-cnt" data-spu-desc-cnt>' + String(spuForm.remark || '').length + ' / 500</span>') + '</div></div>'
          + '</div></div>'
          + '</div>'
          + '<div class="v2-step1-right">'
          + '<aside class="v2-step1-preview-card' + (hasCode || isDetail ? '' : ' is-empty') + '">'
          + '<span class="v2-preview-label">' + (isDetail ? 'SPU 编码' : '自动生成 SPU 编码') + '</span>'
          + '<div class="v2-preview-big-code' + (hasCode || isDetail ? '' : ' is-empty') + '">' + escapeHtml((hasCode || isDetail) ? spuMeta.code : '选择品牌与类目后自动生成') + '</div>'
          + (isDetail ? '' : '<div class="v2-preview-parts">'
          + '<span class="v2-preview-part">品牌 <b>' + escapeHtml(brandCode) + '</b></span>'
          + ['一级', '二级', '三级'].map(function (label, i) {
              return '<span class="v2-preview-part">' + label + ' <b>' + escapeHtml(catCode[i]) + '</b></span>';
            }).join('')
          + '<span class="v2-preview-part">流水 <b>' + escapeHtml(seqStr) + '</b></span>'
          + '</div>')
          + (isDetail ? '<p class="v2-preview-tip">编码已生成，编辑时不可修改品牌与类目；其余款级信息与下方关联 SKU 均可维护。</p>' : '')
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
          footLeftHtml = 'SPU <b>' + escapeHtml(spuMeta.code) + '</b> · 共 <b>' + drafts.length + '</b> 个 SKU' + (newCnt1 ? ('（含 <b>' + newCnt1 + '</b> 个新增）') : '');
          footRightHtml = (errorMsg ? '<span class="v2-create-err">' + escapeHtml(errorMsg) + '</span>' : '')
            + (isReadOnly
              ? '<button type="button" class="ui-button" data-create-close>关闭</button><button type="button" class="ui-button ui-button--primary" data-detail-edit>编辑</button>'
              : ('<button type="button" class="ui-button" data-detail-cancel>取消编辑</button>'
                + detailSaveButtons(newCnt1)));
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
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">基本信息</span><span class="v2-sec-card-sub">'
          + (draft.copySourceSku ? '复制来源 <strong>' + escapeHtml(draft.copySourceSku) + '</strong> · ' : '')
          + (activeSkuCode ? ('SKU 编码：<strong>' + escapeHtml(activeSkuCode) + '</strong>' + (draft.isExisting ? '' : '<span class="v2-side-new-tag">新增</span>')) : '选择国家后自动生成 SKU 编码') + '</span></div>'
          + '<div class="v2-create-grid v2-create-grid--3">'
          + '<div class="v2-create-field"><label><i class="req">*</i>国家</label><select data-sku-f="country" data-placeholder="请选择" class="' + (draftErr.country ? 'is-error' : '') + '">'
          + '<option value="">请选择</option>'
          + SKU_COUNTRY_CODES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === draft.country ? ' selected' : '') + '>' + escapeHtml(c.name + ' (' + c.code + ')') + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>型号</label><div class="v2-model-input-wrap' + (draftErr.model ? ' is-error' : '') + '"><input data-sku-f="model" placeholder="输入供应商型号" value="' + escapeHtml(draft.model || '') + '">'
          + (!isReadOnly && spuMeta.code && spuMeta.code.indexOf('待') !== 0
            ? (function () {
                var sameSpu = String(draft.model || '').trim() === spuMeta.code;
                return '<button type="button" class="v2-model-spu-btn' + (sameSpu ? ' is-filled' : '') + '" data-fill-spu-model="' + escapeHtml(spuMeta.code) + '" title="无供应商型号时，一键填入当前 SPU 编码（' + escapeHtml(spuMeta.code) + '）">' + (sameSpu ? '已用 SPU' : '同 SPU') + '</button>';
              }())
            : '')
          + '</div></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>销售状态</label><select data-sku-f="salesStatus" data-placeholder="请选择" class="' + (draftErr.salesStatus ? 'is-error' : '') + '">'
          + '<option value="">请选择</option>'
          + ['开发中', '在途', '在售', '清仓', '停售'].map(function (s) { return '<option value="' + s + '"' + (s === draft.salesStatus ? ' selected' : '') + '>' + s + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field v2-create-field--span2"><label><i class="req">*</i>品名（中文）</label><input data-sku-f="name" class="' + (draftErr.name ? 'is-error' : '') + '" placeholder="请输入中文品名" value="' + escapeHtml(draft.name) + '"></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>单位</label><select data-sku-f="unit" data-custom-select-addable="true" data-custom-select-add-label="新增单位" data-placeholder="请选择" class="' + (draftErr.unit ? 'is-error' : '') + '">'
          + '<option value="">请选择</option>'
          + unitOptions.map(function (u) { return '<option value="' + escapeHtml(u) + '"' + (u === draft.unit ? ' selected' : '') + '>' + escapeHtml(u) + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field v2-create-field--span2"><label>品名（英文）</label><input data-sku-f="englishName" placeholder="请输入英文品名" inputmode="latin" value="' + escapeHtml(draft.englishName) + '"></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>产品负责人</label><select data-sku-f="owner" data-placeholder="请选择" class="' + (draftErr.owner ? 'is-error' : '') + '">'
          + '<option value="">请选择</option>'
          + ['Admin', '张三', '李四'].map(function (o) { return '<option value="' + o + '"' + (o === draft.owner ? ' selected' : '') + '>' + o + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>配货类型</label><select data-sku-f="fitType" data-placeholder="请选择" class="' + (draftErr.fitType ? 'is-error' : '') + '">'
          + '<option value="">请选择</option>'
          + ['普货', '配件', '耗材&辅料'].map(function (f) { return '<option value="' + f + '"' + (f === draft.fitType ? ' selected' : '') + '>' + f + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label>特殊标识</label><select data-sku-f="specialTag" data-custom-select-addable="true" data-custom-select-add-label="新增特殊标识" data-placeholder="请选择">'
          + '<option value="">请选择</option>'
          + specialTagOptions.map(function (t) { return '<option value="' + escapeHtml(t) + '"' + (t === draft.specialTag ? ' selected' : '') + '>' + escapeHtml(t) + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label>识别码 <span class="ui-help-icon" data-tooltip="UPC/EAN/ISBN/GTIN/IMEI/SN等" tabindex="0">?</span></label><input data-sku-f="identificationCode" placeholder="请输入识别码" value="' + escapeHtml(draft.identificationCode) + '"></div>'
          + '<div class="v2-create-field"><label>新品/老品</label><select data-sku-f="newness" data-placeholder="请选择">'
          + ['', '新品', '老品', '待识别'].map(function (n) { return '<option value="' + n + '"' + (n === draft.newness ? ' selected' : '') + '>' + (n || '请选择') + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label>首次立项时间</label>' + renderDateInputHtml('data-sku-f="firstProjectDate"', draft.firstProjectDate || '', '请选择', isReadOnly) + '</div>'
          + '<div class="v2-create-field"><label>上市时间</label>' + renderDateInputHtml('data-sku-f="launchDate"', draft.launchDate || '', '请选择', isReadOnly) + '</div>'
          + '<div class="v2-create-field v2-create-field--full"><label>销售平台</label><div class="v2-var-multi v2-plat-multi' + (skuPlatformOpen && !isReadOnly ? ' is-open' : '') + '">'
          + '<div class="v2-var-trigger" data-plat-trigger tabindex="0">'
          + ((draft.salesPlatforms && draft.salesPlatforms.length)
            ? draft.salesPlatforms.map(function (pl) { return '<span class="v2-var-chip">' + escapeHtml(pl) + (isReadOnly ? '' : '<button type="button" class="v2-var-chip-x" data-plat-rm="' + escapeHtml(pl) + '" aria-label="移除 ' + escapeHtml(pl) + '">×</button>') + '</span>'; }).join('')
            : '<span class="v2-var-placeholder">' + (isReadOnly ? '—' : '请选择') + '</span>')
          + (!isReadOnly && draft.salesPlatforms && draft.salesPlatforms.length ? '<button type="button" class="v2-var-clear" data-plat-clear title="清空" aria-label="清空销售平台">×</button>' : '')
          + '<span class="v2-var-arrow">⌄</span></div>'
          + '<div class="v2-var-panel"' + (skuPlatformOpen && !isReadOnly ? '' : ' hidden') + '>'
          + (SALES_PLATFORMS.length > 6 ? '<div class="v2-multi-search"><input type="text" data-v2-multi-filter placeholder="搜索销售平台..."></div>' : '')
          + SALES_PLATFORMS.map(function (pl) { var chk = (draft.salesPlatforms || []).indexOf(pl) > -1; return '<label class="v2-var-opt' + (chk ? ' is-checked' : '') + '" data-v2-multi-opt="' + escapeHtml(pl.toLowerCase()) + '"><input type="checkbox" data-plat-check value="' + escapeHtml(pl) + '"' + (chk ? ' checked' : '') + '><span>' + escapeHtml(pl) + '</span></label>'; }).join('')
          + '<div class="v2-multi-empty" data-v2-multi-empty hidden>无匹配结果</div>'
          + '</div></div></div>'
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
          var isColorAttr = Boolean(attrDef && attrDef.key === 'color');
          var chipsHtml = vals.length
            ? vals.map(function (v) { return '<span class="v2-var-chip">' + escapeHtml(v) + (isReadOnly ? '' : '<button type="button" class="v2-var-chip-x" data-var-chip-rm="' + vIdx + '" data-var-val="' + escapeHtml(v) + '" aria-label="移除 ' + escapeHtml(v) + '">×</button>') + '</span>'; }).join('')
            : '<span class="v2-var-placeholder">' + (attrDef ? '请选择属性值' : '请先选择属性') + '</span>';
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
            + '<div class="v2-var-trigger" data-var-trigger="' + vIdx + '" tabindex="0">' + chipsHtml + (!isReadOnly && vals.length ? '<button type="button" class="v2-var-clear" data-var-clear="' + vIdx + '" title="清空" aria-label="清空属性值">×</button>' : '') + '<span class="v2-var-arrow">⌄</span></div>'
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
        var ecnSyncPrompt = draft.ecnSyncPrompt || null;
        var ecnSyncBannerHtml = (ecnSyncPrompt && ecnSyncPrompt.matchedSkus && ecnSyncPrompt.matchedSkus.length)
          ? '<div class="v2-ecn-sync-banner">'
            + '<span class="v2-ecn-sync-txt">检测到技改单《' + escapeHtml(ecnSyncPrompt.fileName) + '》还涉及系统内其他 <b>' + ecnSyncPrompt.matchedSkus.length + '</b> 个 SKU（' + escapeHtml(ecnSyncPrompt.matchedSkus.join('、')) + '），是否一键同步写入技改记录？</span>'
            + '<div class="v2-ecn-sync-acts">'
            + '<button type="button" class="ui-query-button ui-query-button--primary" data-ecn-sync-apply>一键同步全部</button>'
            + '<button type="button" class="ui-query-button" data-ecn-sync-dismiss>暂不同步</button>'
            + '</div></div>'
          : '';
        var ecnDropHtml = isReadOnly
          ? ''
          : '<div class="v2-pdoc-dropbar" data-ecn-drop data-ecn-pick>'
            + '<div class="v2-pdoc-drop-left">'
            + '<span class="v2-pdoc-drop-plus">＋</span>'
            + '<div class="v2-pdoc-drop-texts"><strong>点击或拖拽上传技改单</strong><span>支持 DOCX / PDF，单文件 ≤ 20MB，上传后自动解析变更前/后内容、变更日期与关联 SKU</span></div>'
            + '</div></div>';
        var tcRowsHtml = tcRows.length
          ? tcRows.map(function (tc, idx) {
              var isExp = Boolean(tc._expanded);
              var tType = tc.changeType || '待确认';
              var typeCls = tType === '立即变更' ? 'is-immediate' : (tType === '自然变更' ? 'is-natural' : 'is-pending');
              var beforeTxt = tc.beforeContent || '';
              var afterTxt = tc.afterContent || tc.content || '';
              var mainTr = '<tr>'
                + '<td class="v2-ecn-date-td">' + escapeHtml(tc.date || '—') + '</td>'
                + '<td><span class="v2-ecn-type-tag ' + typeCls + '">' + escapeHtml(tType) + '</span></td>'
                + '<td class="v2-ecn-text-td">' + (beforeTxt ? '<span class="v2-ecn-tip-wrap" tabindex="0"><span class="v2-ecn-ellipsis">' + escapeHtml(beforeTxt) + '</span><span class="v2-ecn-tooltip" role="tooltip">' + escapeHtml(beforeTxt) + '</span></span>' : '—') + '</td>'
                + '<td class="v2-ecn-text-td">' + (afterTxt ? '<span class="v2-ecn-tip-wrap" tabindex="0"><span class="v2-ecn-ellipsis">' + escapeHtml(afterTxt) + '</span><span class="v2-ecn-tooltip" role="tooltip">' + escapeHtml(afterTxt) + '</span></span>' : '—') + '</td>'
                + '<td>' + escapeHtml(tc.changer || 'Admin') + '</td>'
                + '<td><div class="v2-ecn-acts">'
                + '<button type="button" class="link" data-ecn-toggle="' + idx + '">' + (isExp ? '收起' : '详情') + '</button>'
                + (tc.fileName ? '<button type="button" class="link" data-ecn-dl="' + idx + '">下载原件</button>' : '')
                + (isReadOnly ? '' : '<button type="button" class="link danger-link" data-tc-remove="' + idx + '">删除</button>')
                + '</div></td></tr>';
              var detailTr = isExp
                ? '<tr class="v2-ecn-detail-row"><td colspan="6"><div class="v2-ecn-detail-grid">'
                  + '<div><span>技改单原件</span><b>' + escapeHtml(tc.fileName || '—') + (tc.sizeText ? '（' + escapeHtml(tc.sizeText) + '）' : '') + '</b></div>'
                  + '<div><span>申请部门</span><b>' + escapeHtml(tc.dept || '产品部') + '</b></div>'
                  + '<div><span>单据关联 SKU</span><b>' + escapeHtml((Array.isArray(tc.skus) && tc.skus.length) ? tc.skus.join('、') : '仅当前 SKU') + '</b></div>'
                  + '<div class="is-full"><span>技改方案确认</span><b>' + escapeHtml(tc.planConfirm || afterTxt || '—') + '</b></div>'
                  + '<div class="is-full"><span>库存处理</span><b>' + escapeHtml(tc.inventoryHandling || '—') + '</b></div>'
                  + '<div class="is-full"><span>费用核算</span><b>' + escapeHtml(tc.costEval || '—') + '</b></div>'
                  + '</div></td></tr>'
                : '';
              return mainTr + detailTr;
            }).join('')
          : '<tr><td colspan="6" class="v2-subtable-empty">暂无技术变更记录，请上传技改单附件（自动解析变更信息）</td></tr>';

        var techCard = '<section class="v2-sec-card" data-anchor-sec="tech">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">技术参数</span></div>'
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
          + '<div class="clearance-fee-block v2-ecn-block">'
          + '<div class="clearance-fee-head v2-ecn-head"><h3>技术变更记录（技改单）</h3><div class="v2-pdoc-head-right"><span class="v2-sec-card-sub">已归档 ' + tcRows.length + ' 份</span>' + (isReadOnly && draft.isExisting ? '<button type="button" class="v2-doc-upload-btn" data-ecn-pick>＋ 补传技改单</button>' : '') + '</div></div>'
          + ecnDropHtml
          + ecnSyncBannerHtml
          + '<div class="clearance-table-wrap v2-ecn-table-wrap"><table class="clearance-table v2-ecn-table"><thead><tr><th style="width:102px">变更日期</th><th style="width:94px">技改类型</th><th style="width:24%">变更前（现状）</th><th>变更后（变更内容）</th><th style="width:76px">变更人</th><th style="width:154px">操作</th></tr></thead><tbody>' + tcRowsHtml + '</tbody></table></div>'
          + '<input type="file" data-ecn-file accept=".docx,.pdf" multiple hidden>'
          + '</div>'
          + '</section>';

        var allDocs = Array.isArray(draft.productDocs) ? draft.productDocs : [];
        var allDocTabs = ['全部'].concat(PRODUCT_DOC_CATEGORIES);
        var curDocTab = (draft.docTab && allDocTabs.indexOf(draft.docTab) > -1) ? draft.docTab : '全部';
        var visibleDocs = curDocTab === '全部' ? allDocs : allDocs.filter(function (doc) { return doc.category === curDocTab; });
        var docTabsHtml = allDocTabs.map(function (cat) {
          var cnt = cat === '全部' ? allDocs.length : allDocs.filter(function (d) { return d.category === cat; }).length;
          return '<button type="button" class="v2-pdoc-tab' + (curDocTab === cat ? ' is-active' : '') + '" data-pdoc-tab="' + escapeHtml(cat) + '"><span>' + escapeHtml(cat) + '</span><em>' + cnt + '</em></button>';
        }).join('');
        var docRowsHtml = visibleDocs.length
          ? visibleDocs.map(function (doc) {
              var badge = docFileBadgeInfo(doc.name);
              var catCls = docCategoryCls(doc.category);
              var canSetActive = !isReadOnly && doc.category === '规格书' && !doc.isActiveSpec;
              return '<div class="v2-pdoc-row">'
                + '<span class="v2-pdoc-ext ' + badge.cls + '">' + escapeHtml(badge.ext) + '</span>'
                + '<div class="v2-pdoc-info">'
                + '<div class="v2-pdoc-name-line"><span class="v2-pdoc-name" title="' + escapeHtml(doc.name) + '">' + escapeHtml(doc.name) + '</span>'
                + '<span class="v2-pdoc-cat-tag ' + catCls + '">' + escapeHtml(doc.category || '其他资料') + '</span>'
                + (doc.category === '规格书' && doc.isActiveSpec ? '<span class="v2-pdoc-active-spec">当前有效</span>' : '')
                + '</div>'
                + '<div class="v2-pdoc-meta">' + escapeHtml((doc.sizeText || '—') + ' · 上传人：' + (doc.uploader || 'Admin') + ' · ' + (doc.uploadedAt || '—')) + '</div>'
                + '</div>'
                + '<div class="v2-pdoc-acts">'
                + '<button type="button" class="v2-pdf-act" data-pdoc-preview="' + escapeHtml(doc.id) + '">预览</button>'
                + '<button type="button" class="v2-pdf-act" data-pdoc-download="' + escapeHtml(doc.id) + '">下载文件</button>'
                + (canSetActive ? '<button type="button" class="v2-pdf-act is-success" data-pdoc-set-active="' + escapeHtml(doc.id) + '">设为有效</button>' : '')
                + (isReadOnly ? '' : '<button type="button" class="v2-pdf-act is-danger" data-pdoc-del="' + escapeHtml(doc.id) + '">删除</button>')
                + '</div></div>';
            }).join('')
          : '<div class="v2-pdoc-empty">' + (curDocTab === '全部' ? '暂未上传产品文档（选填，支持建品后随时补传）' : ('「' + escapeHtml(curDocTab) + '」分类下暂无文档')) + '</div>';

        var docUploadBarHtml = isReadOnly
          ? ''
          : ('<div class="v2-pdoc-dropbar" data-pdoc-drop data-pdoc-pick>'
              + '<div class="v2-pdoc-drop-left">'
              + '<span class="v2-pdoc-drop-plus">＋</span>'
              + '<div class="v2-pdoc-drop-texts"><strong>点击或拖拽上传附件</strong><span>支持 PDF / JPG / JPEG / PNG / DOC / DOCX / XLSX，单文件 ≤ 50MB</span></div>'
              + '</div></div>');

        var docsCard = '<section class="v2-sec-card" data-anchor-sec="docs">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">产品文档</span>'
          + '<div class="v2-pdoc-head-right">'
          + '<span class="v2-pdoc-perm-badge" title="文档存储于公司私有服务器，按角色控制可见与下载权限">受控存储 · 按角色隔离权限</span>'
          + (isReadOnly && draft.isExisting ? '<button type="button" class="v2-doc-upload-btn" data-pdoc-pick>＋ 补传文档</button>' : '')
          + '</div></div>'
          + '<div class="v2-pdoc-tabs" role="tablist">' + docTabsHtml + '</div>'
          + docUploadBarHtml
          + '<div class="v2-pdoc-list">' + docRowsHtml + '</div>'
          + '<input type="file" data-pdoc-file accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xlsx" multiple hidden>'
          + '</section>';

        var sizeCard = '<section class="v2-sec-card" data-anchor-sec="size">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">尺寸重量</span></div>'
          + '<div class="v2-create-grid">'
          + '<div class="v2-create-field"><label><i class="req">*</i>单品尺寸（长*宽*高）</label><div class="size-triple' + (draftErr.singleSize ? ' is-error' : '') + '"><input data-sku-f="singleL" value="' + escapeHtml(draft.singleL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="singleW" value="' + escapeHtml(draft.singleW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="singleH" value="' + escapeHtml(draft.singleH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>单品净重</label><div class="size-unit-input' + (draftErr.singleWeight ? ' is-error' : '') + '"><input data-sku-f="singleWeight" value="' + escapeHtml(draft.singleWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>包装尺寸（长*宽*高）</label><div class="size-triple' + (draftErr.pkgSize ? ' is-error' : '') + '"><input data-sku-f="pkgL" value="' + escapeHtml(draft.pkgL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="pkgW" value="' + escapeHtml(draft.pkgW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="pkgH" value="' + escapeHtml(draft.pkgH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>包装毛重</label><div class="size-unit-input' + (draftErr.pkgWeight ? ' is-error' : '') + '"><input data-sku-f="pkgWeight" value="' + escapeHtml(draft.pkgWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>箱规尺寸（长*宽*高）</label><div class="size-triple' + (draftErr.cartonSize ? ' is-error' : '') + '"><input data-sku-f="cartonL" value="' + escapeHtml(draft.cartonL) + '" placeholder="长" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="cartonW" value="' + escapeHtml(draft.cartonW) + '" placeholder="宽" inputmode="decimal"><span class="size-sep">×</span><input data-sku-f="cartonH" value="' + escapeHtml(draft.cartonH) + '" placeholder="高" inputmode="decimal"><span class="size-unit">cm</span></div></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>箱规重量</label><div class="size-unit-input' + (draftErr.cartonWeight ? ' is-error' : '') + '"><input data-sku-f="cartonWeight" value="' + escapeHtml(draft.cartonWeight) + '" placeholder="请输入" inputmode="decimal"><span class="size-unit">kg</span></div></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>箱规数量</label><div class="size-unit-input' + (draftErr.cartonQty ? ' is-error' : '') + '"><input data-sku-f="cartonQty" value="' + escapeHtml(draft.cartonQty) + '" placeholder="请输入" inputmode="numeric"><span class="size-unit">pcs</span></div></div>'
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
          + '<div class="v2-create-field"><label><i class="req">*</i>申报价值（USD）</label><input data-sku-f="declarationValue" class="' + (draftErr.declarationValue ? 'is-error' : '') + '" type="number" min="0" step="0.01" placeholder="请输入申报价值" value="' + escapeHtml(draft.declarationValue) + '"></div>'
          + '<div class="v2-create-field"><label>物流属性</label><select data-sku-f="logistics">'
          + ['普货', '含电', '纯电', '液体', '粉末', '膏体', '带磁', '纺织品', '木质'].map(function (l) { return '<option value="' + l + '"' + (l === draft.logistics ? ' selected' : '') + '>' + l + '</option>'; }).join('')
          + '</select></div>'
          + '<div class="v2-create-field"><label><i class="req">*</i>申报中文名</label><input data-sku-f="declareCn" class="' + (draftErr.declareCn ? 'is-error' : '') + '" placeholder="请输入申报中文名" value="' + escapeHtml(draft.declareCn) + '"></div>'
          + '<div class="v2-create-field v2-create-field--span2"><label><i class="req">*</i>申报英文名</label><input data-sku-f="declareEn" class="' + (draftErr.declareEn ? 'is-error' : '') + '" placeholder="请输入申报英文名" value="' + escapeHtml(draft.declareEn) + '"></div>'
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
            + '<td><input data-pr-idx="' + idx + '" data-pr-f="cost" value="' + escapeHtml(pr.cost || '') + '" inputmode="decimal" placeholder="0.00"></td>'
            + '<td><input data-pr-idx="' + idx + '" data-pr-f="cycle" value="' + escapeHtml(pr.cycle) + '" inputmode="numeric" placeholder="请输入"></td>'
            + '<td><input data-pr-idx="' + idx + '" data-pr-f="moq" value="' + escapeHtml(pr.moq) + '" inputmode="numeric" placeholder="请输入"></td>'
            + '<td><span class="purchase-reference' + (pr.buyer ? '' : ' empty') + '">' + escapeHtml(pr.buyer || '—') + '</span></td>'
            + '<td><div class="purchase-row-actions"><button type="button" class="link purchase-action-button" data-pr-default="' + idx + '"' + (isDef ? ' disabled' : '') + '>设为默认</button><button type="button" class="link purchase-action-button danger-link" data-pr-remove="' + idx + '"' + (onlyOne ? ' disabled' : '') + '>删除</button></div></td>'
            + '</tr>';
        }).join('');

        var curSkuObjForPo = draft.isExisting ? products.find(function (p) { return p.id === draft.existingId; }) : null;
        var skuPoCnt = curSkuObjForPo ? getSkuPurchaseHistory(curSkuObjForPo).length : 0;
        var purchaseCard = '<section class="v2-sec-card" data-anchor-sec="purchase">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">采购信息</span><div class="v2-pdoc-head-right">' + (curSkuObjForPo ? '<button type="button" class="v2-doc-upload-btn" data-open-sku-po-history>历史采购记录 (' + skuPoCnt + ')</button>' : '') + '<button type="button" class="button primary purchase-add-button" data-pr-add>＋ 新增采购</button></div></div>'
          + '<div class="purchase-info-table-wrap"><table class="editor-purchase-table"><thead><tr><th>供应商编码</th><th>供应商名称</th><th>代采供应商</th><th>供应商料号</th><th>采购成本</th><th>采购周期（天数）</th><th>最小起订量</th><th>采购员</th><th>操作</th></tr></thead><tbody>' + purchaseRowsHtml + '</tbody></table></div>'
          + '</section>';

        var matTotal = draft.materialRows.reduce(function (s, m) { return s + ((Number(m.cost) || 0) * (Number(m.ratio) || 0) / 100); }, 0).toFixed(4);
        var materialRowsHtml = draft.materialRows.map(function (mr, idx) {
          return '<tr><td>' + (idx + 1) + '</td>'
            + '<td><select data-mr-idx="' + idx + '" data-mr-f="sku"><option value="">请选择关联辅料</option>' + createMaterialCatalog.map(function (m) { return '<option value="' + m.sku + '"' + (m.sku === mr.sku ? ' selected' : '') + '>' + escapeHtml(m.name + ' / ' + m.sku) + '</option>'; }).join('') + '</select></td>'
            + '<td><input class="v2-readonly-input" value="' + escapeHtml(mr.cost || '') + '" placeholder="自动带入" readonly disabled tabindex="-1"></td>'
            + '<td><input data-mr-idx="' + idx + '" data-mr-f="ratio" value="' + escapeHtml(mr.ratio) + '" placeholder="100"></td>'
            + '<td><input data-mr-idx="' + idx + '" data-mr-f="remark" value="' + escapeHtml(mr.remark) + '" placeholder="请输入备注"></td>'
            + '<td><button type="button" class="link danger-link" data-mr-remove="' + idx + '">删除</button></td></tr>';
        }).join('');

        var materialsCard = '<section class="v2-sec-card" data-anchor-sec="materials">'
          + '<div class="v2-sec-card-head"><span class="v2-sec-card-title">关联辅料</span></div>'
          + '<div class="material-table-wrap"><table class="editor-material-table"><thead><tr><th>序号</th><th>辅料品名 / 辅料SKU</th><th>单位成本</th><th>辅料比例 <span class="material-help">i</span></th><th>备注</th><th>操作</th></tr></thead><tbody>' + materialRowsHtml + '<tr class="material-add-row"><td><button type="button" class="material-add-button" data-mr-add aria-label="新增关联辅料">＋</button></td><td colspan="5"><span>新增关联辅料</span></td></tr></tbody><tfoot><tr><td colspan="6"><strong>总计</strong><span>成本：<b>' + matTotal + '</b></span></td></tr></tfoot></table></div>'
          + '</section>';

        var mediaCard = renderPictureWallCard({
          secAttr: 'data-anchor-sec="media"',
          prefix: 'create',
          mediaTab: draft.mediaTab,
          mainImages: draft.mainImages,
          realImages: draft.realImages,
          readOnly: isReadOnly,
          urlOpen: draft.imgUrlOpen,
          urlDraft: draft.imgUrlDraft
        });

        var navTabs = [
          { key: 'basic', label: '基本信息' },
          { key: 'attrs', label: '变体信息' },
          { key: 'size', label: '尺寸重量' },
          { key: 'purchase', label: '采购信息' },
          { key: 'media', label: '图片信息' },
          { key: 'logistics', label: '物流报关清关' },
          { key: 'materials', label: '关联辅料' },
          { key: 'docs', label: '产品文档' },
          { key: 'tech', label: '技术参数' }
        ];

        bodyHtml = '<div class="v2-step2-spu-bar">'
          + '<div class="v2-step2-spu-info">'
          + '<span class="v2-step2-kv"><em class="v2-step2-k">SPU 编码：</em><span class="v2-step2-spu-badge">' + escapeHtml(spuMeta.code) + '</span></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv v2-step2-kv--name" title="' + escapeHtml(spuMeta.name || '—') + '"><em class="v2-step2-k">SPU 名称：</em><b class="v2-step2-spu-name-txt">' + escapeHtml(spuMeta.name || '—') + '</b></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv"><em class="v2-step2-k">品牌：</em><b>' + escapeHtml(spuMeta.brand || '—') + '</b></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv"><em class="v2-step2-k">产品类目：</em><b>' + escapeHtml(formatCategoryPath(spuMeta)) + '</b></span>'
          + '<span class="v2-step2-spu-sep">|</span><span class="v2-step2-kv"><em class="v2-step2-k">创建人：</em><b>' + escapeHtml(spuMeta.creator || 'Admin') + '</b></span>'
          + '</div>'
          + '</div>'
          + '<div class="v2-step2-split">'
          + '<aside class="v2-step2-sidebar">'
          + '<div class="v2-step2-side-head"><strong>' + ((isDetail || addToExistingSpu) ? ('关联 SKU（' + drafts.length + '）') : ('本次新增 SKU（' + drafts.length + '）')) + '</strong>' + ((!isDetail || !isReadOnly) ? '<button type="button" class="v2-sku-add-draft-btn" data-draft-add>+ 新增</button>' : '') + '</div>'
          + '<div class="v2-step2-side-list">'
          + drafts.map(function (d, idx) {
              var c = computeDraftSkuCode(idx);
              var active = d.uid === activeDraftUid;
              var st = draftStatusInfo(d);
              var hasErr = Boolean(step2Errors[d.uid] && Object.keys(step2Errors[d.uid]).length);
              var titleText = String(d.name || '').trim();
              var dotClass = hasErr ? 'is-error' : (st.ready ? 'is-ready' : 'is-pending');
              var newDraftCount = drafts.filter(function (x) { return !x.isExisting; }).length;
              var canRemove = !isReadOnly && !d.isExisting && (isDetail ? drafts.length > 1 : newDraftCount > 1);
              var canCopy = !isReadOnly;
                var copyOriginText = d.copiedFromDisplay || d.copySourceSku || '';
                var copyOriginHtml = copyOriginText
                  ? '<span class="v2-side-copy-origin" title="' + escapeHtml('复制自 SKU：' + copyOriginText) + '">复制自 SKU：' + escapeHtml(copyOriginText) + '</span>'
                  : '';
                return '<div class="v2-side-sku-card' + (active ? ' is-active' : '') + (hasErr ? ' is-error' : '') + '" data-draft-pick="' + d.uid + '">'
                  + '<div class="v2-side-sku-top">'
                  + '<div class="v2-side-sku-code-wrap"><span class="v2-side-status-dot ' + dotClass + '" data-draft-dot="' + d.uid + '" title="' + (hasErr ? '存在未填写的必填项' : st.text) + '"></span><span class="v2-side-sku-code">' + escapeHtml(c || ('SKU ' + (idx + 1) + '（待选国家）')) + '</span>' + (d.isExisting ? '' : '<span class="v2-side-new-tag">新增</span>') + '</div>'
                  + (canRemove ? '<button type="button" class="v2-side-sku-remove" data-draft-remove="' + d.uid + '" title="移除此 SKU">✕</button>' : ((!isDetail && !d.isExisting) ? '<button type="button" class="v2-side-sku-remove" data-draft-remove="' + d.uid + '" disabled title="至少保留 1 个新增 SKU">✕</button>' : ''))
                  + '</div>'
                  + '<div class="v2-side-sku-name' + (titleText ? '' : ' is-placeholder') + '" data-draft-title="' + d.uid + '">' + escapeHtml(titleText || '未填写品名') + '</div>'
                  + ((canCopy || copyOriginHtml) ? '<div class="v2-side-sku-foot">' + (canCopy ? '<button type="button" class="v2-side-sync-link" data-draft-copy="' + d.uid + '">复制</button>' : '') + copyOriginHtml + '</div>' : '')
                  + '</div>';
            }).join('')
          + '</div></aside>'
          + '<div class="v2-step2-main">'
          + '<div class="v2-step2-scroll-pane" data-step2-scroll>'
          + basicCard + attrsCard + sizeCard + purchaseCard + mediaCard + logisticsCard + materialsCard + docsCard + techCard
          + '</div>'
          + '<nav class="v2-step2-anchor-rail" aria-label="模块锚点导航">'
          + navTabs.map(function (t) { return '<button type="button" class="v2-anchor-btn' + (t.key === activeSkuTab ? ' is-active' : '') + '" data-anchor-jump="' + t.key + '">' + t.label + '</button>'; }).join('')
          + '</nav>'
          + '</div></div>';

        if (isDetail) {
          var newCnt2 = drafts.filter(function (d) { return !d.isExisting; }).length;
          footLeftHtml = 'SPU <b>' + escapeHtml(spuMeta.code) + '</b> · 共 <b>' + drafts.length + '</b> 个 SKU' + (newCnt2 ? ('（含 <b>' + newCnt2 + '</b> 个新增）') : '');
          footRightHtml = (errorMsg ? '<span class="v2-create-err">' + escapeHtml(errorMsg) + '</span>' : '')
            + (isReadOnly
              ? '<button type="button" class="ui-button" data-create-close>关闭</button><button type="button" class="ui-button ui-button--primary" data-detail-edit>编辑</button>'
              : ('<button type="button" class="ui-button" data-detail-cancel>取消编辑</button>'
                + detailSaveButtons(newCnt2)));
        } else {
          var addCount = readyTargetDrafts.length;
          footLeftHtml = (mode === 'new' ? ('创建 <b>1 个 SPU</b> + <b>' + addCount + ' 个 SKU</b>') : ('归属 <b>' + escapeHtml(spuMeta.code) + '</b> · 新增 <b>' + addCount + ' 个 SKU</b>'))
            + ' · 已就绪 <b data-ready-count>' + readyCount + '/' + addCount + '</b>';
          footRightHtml = (errorMsg ? '<span class="v2-create-err">' + escapeHtml(errorMsg) + '</span>' : '')
            + (lockSpu ? '' : '<button type="button" class="ui-button" data-step-prev>← 上一步</button>')
            + '<button type="button" class="ui-button" data-create-close>取消</button>'
            + '<button type="button" class="ui-button" data-create-save="草稿">保存草稿</button>'
            + '<button type="button" class="ui-button ui-button--primary" data-create-save="待审核">提交审核</button>';
        }
      }

      var headerTitleHtml = isDetail
        ? ('<h2>' + (isReadOnly ? 'SPU 详情' : '编辑 SPU') + ' · ' + escapeHtml(spuMeta.code) + '<span class="v2-detail-mode-tag' + (isReadOnly ? '' : ' is-editing') + '">' + (isReadOnly ? '只读' : '编辑中') + '</span></h2>')
        : ('<h2>' + (copySource ? '复制 SKU' : (lockSpu ? '新增 SKU' : '新增产品')) + (lockSpu ? ' · ' + escapeHtml(spuMeta.code) : '') + '</h2>');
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

      mask.innerHTML = '<section class="v2-create-dialog' + (isReadOnly ? ' is-readonly' : '') + '" role="dialog" aria-modal="true" aria-label="' + (isDetail ? 'SPU 详情' : (copySource ? '复制 SKU' : '新增产品')) + '">'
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
        if (options.auditPreview) mask.querySelectorAll('[data-detail-edit], [data-pdoc-pick], [data-cert-pick], [data-ecn-pick], input[type=file]').forEach(function (el) { el.remove(); });
      } else if (addToExistingSpu && activeDraft() && activeDraft().isExisting) {
        var existingPane = mask.querySelector('.v2-step2-scroll-pane');
        if (existingPane) {
          existingPane.classList.add('is-readonly');
          applyReadOnlyTextView(existingPane);
        }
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

    async function handleSave(targetAuditStatus) {
      if (mask.inert || !mask.isConnected || isReadOnly) return;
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
        if (!String(spuForm.name || '').trim()) { errorMsg = '请填写 SPU 名称'; renderCreateModal(); return; }
      } else {
        if (!spuMeta.code) { errorMsg = '请先选择一个已有 SPU'; renderCreateModal(); return; }
      }
      if (!isDetail && mode === 'new' && !spuPrefix(spuForm)) {
        errorMsg = '品牌码或类目码无效，请先在属性管理中修正';
        renderCreateModal();
        return;
      }
      if (!drafts.length) { errorMsg = '至少需要创建 1 个 SKU'; renderCreateModal(); return; }
      step2Errors = {};
      var firstInvalidUid = '';
      var hasNewRows = drafts.some(function (d) { return !d.isExisting; });
      // 新增时只提交新增行。编辑重提仅作用于当前 SKU，保留同款下其他记录的状态。
      function shouldSubmitExisting(d) {
        return !hasNewRows && d.uid === activeDraftUid && targetAuditStatus === '待审核' && ['草稿', '已驳回'].includes(activeAuditStatus());
      }
      var sharedChanged = isDetail && businessDataChanged(snapshotSpu, spuForm);
      var savingDrafts = drafts.filter(function (d) {
        if (!d.isExisting) return true;
        var original = snapshotDrafts.find(function (item) { return item.uid === d.uid; });
        if (businessDataChanged(original, d)) return true;
        return shouldSubmitExisting(d);
      });
      if (staleSkuOptions(spuMeta, savingDrafts)) { renderCreateModal(); return; }
      if (isDetail && !savingDrafts.length && !sharedChanged && activeAuditStatus() === '待审核') {
        toast('资料未修改，保留原审核申请', 'warning');
        return;
      }
      savingDrafts.forEach(function (d) {
        var errs = {};
        if (!d.isExisting && !ProductData.validCountry(d.country)) errs.country = true;
        if (!String(d.model || '').trim()) errs.model = true;
        if (!String(d.name || '').trim()) errs.name = true;
        if (!d.salesStatus) errs.salesStatus = true;
        if (!d.unit) errs.unit = true;
        if (!d.owner) errs.owner = true;
        if (!d.fitType) errs.fitType = true;
        if (!String(d.singleL || '').trim() || !String(d.singleW || '').trim() || !String(d.singleH || '').trim()) errs.singleSize = true;
        if (!String(d.singleWeight || '').trim()) errs.singleWeight = true;
        if (!String(d.pkgL || '').trim() || !String(d.pkgW || '').trim() || !String(d.pkgH || '').trim()) errs.pkgSize = true;
        if (!String(d.pkgWeight || '').trim()) errs.pkgWeight = true;
        if (!String(d.cartonL || '').trim() || !String(d.cartonW || '').trim() || !String(d.cartonH || '').trim()) errs.cartonSize = true;
        if (!String(d.cartonWeight || '').trim()) errs.cartonWeight = true;
        if (!String(d.cartonQty || '').trim()) errs.cartonQty = true;
        if (!String(d.declarationValue === undefined || d.declarationValue === null ? '' : d.declarationValue).trim()) errs.declarationValue = true;
        if (!String(d.declareCn || '').trim()) errs.declareCn = true;
        if (!String(d.declareEn || '').trim()) errs.declareEn = true;
        if (Object.keys(errs).length) {
          step2Errors[d.uid] = errs;
          if (!firstInvalidUid) firstInvalidUid = d.uid;
        }
      });
      if (firstInvalidUid) {
        step = 2;
        activeDraftUid = firstInvalidUid;
        var fErr = step2Errors[firstInvalidUid] || {};
        var hasBasicInvalid = Boolean(fErr.country || fErr.model || fErr.name || fErr.salesStatus || fErr.unit || fErr.owner || fErr.fitType);
        var hasSizeInvalid = Boolean(fErr.singleSize || fErr.singleWeight || fErr.pkgSize || fErr.pkgWeight || fErr.cartonSize || fErr.cartonWeight || fErr.cartonQty);
        activeSkuTab = hasBasicInvalid ? 'basic' : (hasSizeInvalid ? 'size' : 'logistics');
        errorMsg = '请先完善标红的必填项';
        renderCreateModal();
        var sp = mask.querySelector('[data-step2-scroll]');
        if (hasBasicInvalid) {
          if (sp) sp.scrollTop = 0;
        } else {
          var targetEl = mask.querySelector('[data-anchor-sec="' + activeSkuTab + '"]');
          if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
      var now = new Date().toISOString().slice(0, 16).replace('T', ' ');
      var finalSpuCode = spuMeta.code;
      var draftCodes = [], draftIds = [], previews = [];
      if (hasNewRows) {
        mask.inert = true;
        try {
          var newPrefix = !isDetail && mode === 'new' ? spuPrefix(spuForm) : '';
          var prefixes = drafts.filter(function (d) { return !d.isExisting; }).map(function (d) {
            return newPrefix ? d.country : finalSpuCode + d.country;
          });
          previews = drafts.map(function (d, i) { return computeDraftSkuCode(i, finalSpuCode); });
          var result = await skuCodes(prefixes, true, newPrefix);
          if (result.spu) finalSpuCode = result.spu;
          var codes = result.skus;
          if (staleSkuOptions(spuMeta, savingDrafts)) { renderCreateModal(); return; }
          var next = 0;
          draftCodes = drafts.map(function (d, i) {
            if (d.isExisting) return d.existingSku;
            draftIds[i] = result.rowIds[next];
            return codes[next++];
          });
        } catch (err) {
          errorMsg = '编码分配失败，已保留填写内容，请重试';
          renderCreateModal();
          return;
        } finally {
          mask.inert = false;
        }
      }
      var changedCodes = draftCodes.filter(function (code, i) { return code !== previews[i]; });
      var codeNotice = changedCodes.length ? '预览编码已被占用，实际分配 ' + changedCodes.join('、') + '。' : '';
      if (isDetail && detailSpuObj) {
        var submittedSku = '';
        detailSpuObj.name = spuForm.name.trim();
        spuVariants(detailSpuObj.code).forEach(function (row) { row.spuName = detailSpuObj.name; });
        detailSpuObj.remark = String(spuForm.remark || '').trim();
        detailSpuObj.updater = 'Admin';
        detailSpuObj.updatedAt = now;
        drafts.forEach(function (d, idx) {
          if (!savingDrafts.includes(d)) return;
          if (d.isExisting) {
            var existingRow = products.find(function (p) { return p.id === d.existingId; });
            if (existingRow) {
              Object.assign(existingRow, {
                name: d.name.trim(),
                englishName: d.englishName.trim(),
                unit: d.unit || '台',
                fitType: d.fitType || '普货',
                newness: d.newness,
                salesStatus: d.salesStatus || '开发中',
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
                productDocs: (d.productDocs || []).map(function (f) { return Object.assign({}, f); }),
                techChanges: (d.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
                certFiles: (d.certFiles || []).map(function (r) { return Object.assign({}, r); }),
                remark: d.remark.trim(),
                model: String(d.model || '').trim(),
                owner: d.owner || 'Admin',
                color: (function () { var r = (d.variantRows || []).find(function (x) { return x.attrKey === 'color'; }); return r && r.values.length ? r.values.join(' / ') : ''; }()),
                size: (function () { var r = (d.variantRows || []).find(function (x) { return x.attrKey === 'size' || x.attrKey === 'hatSize'; }); return r && r.values.length ? r.values.join(' / ') : ''; }()),
                variantRows: (d.variantRows || []).filter(function (x) { return x.attrKey; }).map(function (x) { return { attrKey: x.attrKey, values: x.values.slice() }; }),
                singleLength: d.singleL, singleWidth: d.singleW, singleHeight: d.singleH, singleWeight: d.singleWeight,
                packageLength: d.pkgL, packageWidth: d.pkgW, packageHeight: d.pkgH, packageWeight: d.pkgWeight,
                cartonLength: d.cartonL, cartonWidth: d.cartonW, cartonHeight: d.cartonH, cartonWeight: d.cartonWeight, cartonQuantity: d.cartonQty,
                hsCode: d.hsCode.trim(), declarationValue: d.declarationValue, declareNameCn: d.declareCn.trim(), declareNameEn: d.declareEn.trim(), logistics: d.logistics || '普货',
                clearanceFees: d.clearanceRows.slice(), purchaseSuppliers: d.purchaseRows.slice(), materials: d.materialRows.slice(),
                mainImages: d.mainImages.slice(), realImages: d.realImages.slice(),
                supplier: (d.purchaseRows[0] && d.purchaseRows[0].name) || '—',
                proxySupplier: (d.purchaseRows[0] && d.purchaseRows[0].proxySupplier) || '',
                price: (d.purchaseRows[0] && String(d.purchaseRows[0].cost || '').trim()) ? Number(d.purchaseRows[0].cost).toFixed(2) : (existingRow.price || '—'),
                leadTime: (d.purchaseRows[0] && String(d.purchaseRows[0].cycle || '').trim()) ? (String(d.purchaseRows[0].cycle).trim() + ' 天') : (existingRow.leadTime || '—'),
                updater: 'Admin', updatedAt: now
              });
              if (shouldSubmitExisting(d)) {
                submittedSku = existingRow.sku;
                submitEditedSku(existingRow, now);
              } else {
                addOperationLog(existingRow, '编辑', '保存 SKU 资料修改', currentOperator, now);
              }
            }
          } else {
            var generatedSku = draftCodes[idx];
            var addedRow = {
              id: draftIds[idx],
              sku: generatedSku,
              relatedSpu: finalSpuCode,
              spuPrefix: detailSpuObj.codePrefix || '',
              spuName: detailSpuObj.name,
              codeSource: '新规则',
              lingxingSku: d.lingxingSku.trim(),
              barcode: d.identificationCode.trim() || '—',
              identificationCode: d.identificationCode.trim(),
              name: d.name.trim(),
              englishName: d.englishName.trim(),
              productSeries: d.productSeries.trim(),
              newness: d.newness,
              model: String(d.model || '').trim(),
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
              salesStatus: d.salesStatus || '开发中',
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
              productDocs: (d.productDocs || []).map(function (f) { return Object.assign({}, f); }),
              techChanges: (d.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
              certFiles: (d.certFiles || []).map(function (r) { return Object.assign({}, r); }),
              unit: d.unit || '台',
              owner: d.owner || 'Admin',
              creator: 'Admin',
              updater: 'Admin',
              logistics: d.logistics || '普货',
              hsCode: d.hsCode.trim(), declarationValue: d.declarationValue, declareNameCn: d.declareCn.trim(), declareNameEn: d.declareEn.trim(),
              singleLength: d.singleL, singleWidth: d.singleW, singleHeight: d.singleH, singleWeight: d.singleWeight,
              packageLength: d.pkgL, packageWidth: d.pkgW, packageHeight: d.pkgH, packageWeight: d.pkgWeight,
              cartonLength: d.cartonL, cartonWidth: d.cartonW, cartonHeight: d.cartonH, cartonWeight: d.cartonWeight, cartonQuantity: d.cartonQty,
              clearanceFees: d.clearanceRows.slice(), purchaseSuppliers: d.purchaseRows.slice(), materials: d.materialRows.slice(),
              mainImages: d.mainImages.slice(), realImages: d.realImages.slice(),
              supplier: (d.purchaseRows[0] && d.purchaseRows[0].name) || '—',
              proxySupplier: (d.purchaseRows[0] && d.purchaseRows[0].proxySupplier) || '',
              price: (d.purchaseRows[0] && String(d.purchaseRows[0].cost || '').trim()) ? Number(d.purchaseRows[0].cost).toFixed(2) : '—',
              leadTime: (d.purchaseRows[0] && String(d.purchaseRows[0].cycle || '').trim()) ? (String(d.purchaseRows[0].cycle).trim() + ' 天') : '—',
              remark: d.remark.trim(),
              pushedEchang: false, pushedLingxing: false, enabled: true,
              auditStatus: saveAuditStatus,
              auditRejectReason: '',
              createdAt: now, updatedAt: now,
              operationLogs: [{ type: '新增', content: (saveAuditStatus === '草稿' ? '保存 SKU 草稿：' : '创建 SKU 并提交审核：') + generatedSku + '（归属 SPU：' + finalSpuCode + '）', operator: 'Admin', time: now }]
            };
            recordCopyOrigin(addedRow, d, now);
            registerNewSku(addedRow);
            d.isExisting = true;
            d.existingId = addedRow.id;
            d.existingSku = generatedSku;
          }
        });
        if (sharedChanged) {
          snapshotDrafts.forEach(function (old) {
            var row = products.find(function (r) { return r.id === old.existingId; });
            if (row) addOperationLog(row, '编辑', '修改所属 SPU 资料', currentOperator, now);
          });
        }
        snapshotSpu = Object.assign({}, spuForm);
        snapshotDrafts = cloneDraftList(drafts);
        isReadOnly = true;
        search();
        renderCreateModal();
        var feedback = submittedSku ? submittedSku + ' 已提交审核' : '已保存 SPU 及 SKU 修改';
        toast(codeNotice + feedback);
        return;
      }
      if (mode === 'new') {
        spuRegistry.unshift({
          code: finalSpuCode,
          codePrefix: newPrefix,
          name: spuForm.name.trim(),
          brand: spuForm.brand,
          category1: spuForm.category1,
          category2: spuForm.category2,
          category3: spuForm.category3,
          source: '新规则',
          auditStatus: saveAuditStatus,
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
      var createdSkus = [];
      drafts.forEach(function (d, idx) {
        if (d.isExisting) return;
        var generatedSku = draftCodes[idx];
        createdSkus.push(generatedSku);
        var newRow = {
          id: draftIds[idx],
          sku: generatedSku,
          relatedSpu: finalSpuCode,
          spuPrefix: newPrefix || spuMeta.codePrefix || '',
          spuName: spuMeta.name,
          codeSource: '新规则',
          lingxingSku: d.lingxingSku.trim(),
          barcode: d.identificationCode.trim() || '—',
          identificationCode: d.identificationCode.trim(),
          name: d.name.trim(),
          englishName: d.englishName.trim(),
          productSeries: d.productSeries.trim(),
          newness: d.newness,
          model: String(d.model || '').trim(),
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
          salesStatus: d.salesStatus || '开发中',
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
          productDocs: (d.productDocs || []).map(function (f) { return Object.assign({}, f); }),
          techChanges: (d.techChangeRows || []).map(function (r) { return Object.assign({}, r); }),
          certFiles: (d.certFiles || []).map(function (r) { return Object.assign({}, r); }),
          unit: d.unit || '台',
          owner: d.owner || 'Admin',
          creator: 'Admin',
          updater: 'Admin',
          logistics: d.logistics || '普货',
          hsCode: d.hsCode.trim(),
          declarationValue: d.declarationValue,
          declareNameCn: d.declareCn.trim(),
          declareNameEn: d.declareEn.trim(),
          singleLength: d.singleL, singleWidth: d.singleW, singleHeight: d.singleH, singleWeight: d.singleWeight,
          packageLength: d.pkgL, packageWidth: d.pkgW, packageHeight: d.pkgH, packageWeight: d.pkgWeight,
          cartonLength: d.cartonL, cartonWidth: d.cartonW, cartonHeight: d.cartonH, cartonWeight: d.cartonWeight, cartonQuantity: d.cartonQty,
          clearanceFees: d.clearanceRows.slice(),
          purchaseSuppliers: d.purchaseRows.slice(),
          materials: d.materialRows.slice(),
          mainImages: d.mainImages.slice(),
          realImages: d.realImages.slice(),
          supplier: (d.purchaseRows[0] && d.purchaseRows[0].name) || '—',
          proxySupplier: (d.purchaseRows[0] && d.purchaseRows[0].proxySupplier) || '',
          price: (d.purchaseRows[0] && String(d.purchaseRows[0].cost || '').trim()) ? Number(d.purchaseRows[0].cost).toFixed(2) : '—',
          leadTime: (d.purchaseRows[0] && String(d.purchaseRows[0].cycle || '').trim()) ? (String(d.purchaseRows[0].cycle).trim() + ' 天') : '—',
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
        recordCopyOrigin(newRow, d, now);
        registerNewSku(newRow);
      });
      expandedSpus.add(finalSpuCode);
      mask.remove();
      search();
      if (copySource) {
        toast(codeNotice + (saveAuditStatus === '草稿' ? '已保存 SKU 草稿 ' : '已提交审核 ') + createdSkus.join('、'));
        return;
      }
      toast(codeNotice + (saveAuditStatus === '草稿'
        ? (mode === 'new' ? ('已保存草稿：SPU ' + finalSpuCode + ' 及 ' + createdSkus.length + ' 个 SKU') : ('已保存 ' + createdSkus.length + ' 个 SKU 草稿'))
        : (mode === 'new' ? ('已创建 SPU ' + finalSpuCode + ' 及 ' + createdSkus.length + ' 个 SKU 并提交审核') : ('已在 ' + finalSpuCode + ' 下新增 ' + createdSkus.length + ' 个 SKU 并提交审核'))));
    }

    function handleEcnUploadFiles(files) {
      if (!files || !files.length) return;
      var dEcn = activeDraft();
      if (!Array.isArray(dEcn.techChangeRows)) dEcn.techChangeRows = [];
      var validFiles = files.filter(function (f) {
        if (!/\.(docx|pdf)$/i.test(f.name || '')) { toast(f.name + ' 格式不支持，请上传 DOCX 或 PDF 技改单', 'warning'); return false; }
        if (f.size > 20 * 1024 * 1024) { toast(f.name + ' 超过 20MB 限制', 'warning'); return false; }
        return true;
      });
      if (!validFiles.length) return;
      Promise.all(validFiles.map(parseEcnFile)).then(function (records) {
        var curSkuCode = dEcn.existingSku || '';
        records.forEach(function (rec) {
          dEcn.techChangeRows.unshift(rec);
          if (Array.isArray(rec.skus) && rec.skus.length) {
            var matched = rec.skus.filter(function (code) {
              return code !== curSkuCode && products.some(function (p) { return p.sku === code; });
            });
            if (matched.length) {
              dEcn.ecnSyncPrompt = { fileName: rec.fileName, record: rec, matchedSkus: matched };
            }
          }
        });
        if (isReadOnly && dEcn.isExisting) {
          var existE = products.find(function (p) { return p.id === dEcn.existingId; });
          if (existE) {
            existE.techChanges = dEcn.techChangeRows.map(function (r) { return Object.assign({}, r); });
            addOperationLog(existE, '编辑', '补传技改单：' + records.map(function (r) { return r.fileName; }).join('、'), 'Admin');
          }
          snapshotDrafts = cloneDraftList(drafts);
        }
        renderCreateModal();
        if (existE) syncProducts();
        toast('已上传并自动解析 ' + records.length + ' 份技改单');
      });
    }

    mask.addEventListener('ui-select-option-added', function (e) {
      var fld = e.target && e.target.getAttribute('data-sku-f');
      var newVal = e.detail && String(e.detail.value || '').trim();
      if (!newVal) return;
      if (fld === 'specialTag') {
        if (specialTagOptions.indexOf(newVal) === -1) {
          specialTagOptions.push(newVal);
          try { localStorage.setItem('mp-shared-special-tags-v1', JSON.stringify(specialTagOptions)); } catch (err) { }
          toast('已新增特殊标识「' + newVal + '」');
        }
        activeDraft().specialTag = newVal;
        renderCreateModal();
      } else if (fld === 'unit') {
        if (unitOptions.indexOf(newVal) === -1) {
          storeQuickValue('unit', newVal);
          toast('已新增单位「' + newVal + '」并同步至属性管理');
        }
        activeDraft().unit = newVal;
        renderCreateModal();
      }
    });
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
      if (e.target.matches('[data-cert-upload-type]')) {
        activeDraft().certUploadType = e.target.value;
        return;
      }
      if (e.target.matches('[data-ecn-file]')) {
        var ecnFiles = Array.prototype.slice.call(e.target.files || []);
        handleEcnUploadFiles(ecnFiles);
        return;
      }
      if (e.target.matches('[data-cert-file]')) {
        var dCf = activeDraft();
        if (!Array.isArray(dCf.certFiles)) dCf.certFiles = [];
        var cType = dCf.certUploadType || 'UL';
        var todayC = new Date().toISOString().slice(0, 10);
        var addedC = [];
        Array.prototype.forEach.call(e.target.files || [], function (file, fIdx) {
          if (file.size > 50 * 1024 * 1024) { toast(file.name + ' 超过 50MB 限制', 'warning'); return; }
          dCf.certFiles.unshift({
            id: 'cf-' + Date.now() + '-' + fIdx + '-' + Math.random().toString(36).slice(2, 6),
            certType: cType,
            name: file.name,
            sizeText: formatFileSize(file.size),
            uploader: 'Admin',
            uploadedAt: todayC,
            url: URL.createObjectURL(file)
          });
          addedC.push(file.name);
        });
        if (addedC.length) {
          if (isReadOnly && dCf.isExisting) {
            var existPc = products.find(function (p) { return p.id === dCf.existingId; });
            if (existPc) {
              existPc.certFiles = dCf.certFiles.map(function (f) { return Object.assign({}, f); });
              addOperationLog(existPc, '编辑', '补传认证证书（' + cType + '）：' + addedC.join('、'), 'Admin');
            }
            snapshotDrafts = cloneDraftList(drafts);
          }
          renderCreateModal();
          if (existPc) syncProducts();
          toast('已上传 ' + addedC.length + ' 份 ' + cType + ' 认证证书');
        }
        return;
      }
      if (e.target.matches('[data-pdoc-upload-cat]')) {
        activeDraft().docUploadCat = e.target.value;
        return;
      }
      if (e.target.matches('[data-pdoc-file]')) {
        var dDoc = activeDraft();
        if (!Array.isArray(dDoc.productDocs)) dDoc.productDocs = [];
        var targetCat = (dDoc.docTab && dDoc.docTab !== '全部') ? dDoc.docTab : (dDoc.docUploadCat || '说明书');
        var todayD = new Date().toISOString().slice(0, 10);
        var addedNames = [];
        Array.prototype.forEach.call(e.target.files || [], function (file, fIdx) {
          if (!/\.(pdf|jpe?g|png|docx?|xlsx)$/i.test(file.name || '')) { toast(file.name + ' 格式不支持，仅支持 PDF/JPG/JPEG/PNG/DOC/DOCX/XLSX', 'warning'); return; }
          if (file.size > 50 * 1024 * 1024) { toast(file.name + ' 超过 50MB 限制', 'warning'); return; }
          var hasActiveSpec = dDoc.productDocs.some(function (x) { return x.category === '规格书' && x.isActiveSpec; });
          dDoc.productDocs.unshift({
            id: 'pd-' + Date.now() + '-' + fIdx + '-' + Math.random().toString(36).slice(2, 6),
            category: targetCat,
            name: file.name,
            sizeText: formatFileSize(file.size),
            uploader: 'Admin',
            uploadedAt: todayD,
            isActiveSpec: targetCat === '规格书' && !hasActiveSpec,
            url: URL.createObjectURL(file)
          });
          addedNames.push(file.name);
        });
        if (addedNames.length) {
          if (isReadOnly && dDoc.isExisting) {
            var existP = products.find(function (p) { return p.id === dDoc.existingId; });
            if (existP) {
              existP.productDocs = dDoc.productDocs.map(function (f) { return Object.assign({}, f); });
              addOperationLog(existP, '编辑', '补传产品文档（' + targetCat + '）：' + addedNames.join('、'), 'Admin');
            }
            snapshotDrafts = cloneDraftList(drafts);
          }
          renderCreateModal();
          if (existP) syncProducts();
          toast('已上传 ' + addedNames.length + ' 份文档至「' + targetCat + '」');
        }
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
      if (e.target.matches('[data-create-img-url-input]')) { activeDraft().imgUrlDraft = e.target.value; return; }
      if (e.target.matches('[data-ib-name]')) { inlineBrandAdd.name = e.target.value; inlineBrandAdd.err = ''; return; }
      if (e.target.matches('[data-ib-code]')) {
        e.target.value = e.target.value.toUpperCase();
        inlineBrandAdd.code = e.target.value;
        inlineBrandAdd.err = '';
        return;
      }
      if (e.target.matches('[data-ic-name]')) { inlineCatAdd.name = e.target.value; inlineCatAdd.err = ''; return; }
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
        if (spuField === 'remark') {
          var cntEl = mask.querySelector('[data-spu-desc-cnt]');
          if (cntEl) cntEl.textContent = String(e.target.value || '').length + ' / 500';
        }
        if (spuField === 'name') {
          spuNameSuggestOpen = Boolean(String(e.target.value || '').trim());
          var suggestSlot = mask.querySelector('[data-spu-suggest]');
          if (suggestSlot) suggestSlot.innerHTML = renderNameSuggestHtml();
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
        if (skuField === 'model') {
          var mv = String(e.target.value || '').trim();
          if (mv && step2Errors[d.uid] && step2Errors[d.uid].model) {
            delete step2Errors[d.uid].model;
            if (!Object.keys(step2Errors[d.uid]).length) delete step2Errors[d.uid];
            var mw = e.target.closest('.v2-model-input-wrap');
            if (mw) mw.classList.remove('is-error');
          }
          var spuBtnM = mask.querySelector('[data-fill-spu-model]');
          if (spuBtnM) {
            var isSame = mv === spuBtnM.getAttribute('data-fill-spu-model');
            spuBtnM.classList.toggle('is-filled', isSame);
            spuBtnM.textContent = isSame ? '已用 SPU' : '同 SPU';
          }
          var stM = draftStatusInfo(d);
          var hasErrM = Boolean(step2Errors[d.uid] && Object.keys(step2Errors[d.uid]).length);
          var dotM = mask.querySelector('[data-draft-dot="' + d.uid + '"]');
          if (dotM) { dotM.className = 'v2-side-status-dot ' + (hasErrM ? 'is-error' : (stM.ready ? 'is-ready' : 'is-pending')); dotM.title = hasErrM ? '存在未填写的必填项' : stM.text; }
          var readyM = mask.querySelector('[data-ready-count]');
          var readyPoolM = addToExistingSpu ? drafts.filter(function (x) { return !x.isExisting; }) : drafts;
          if (readyM) readyM.textContent = readyPoolM.filter(isDraftReady).length + '/' + readyPoolM.length;
        }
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
          var readyPoolN = addToExistingSpu ? drafts.filter(function (x) { return !x.isExisting; }) : drafts;
          if (readyNode) { readyNode.textContent = readyPoolN.filter(isDraftReady).length + '/' + readyPoolN.length; }
        }
        var sizeFieldMap = { singleL: 'singleSize', singleW: 'singleSize', singleH: 'singleSize', singleWeight: 'singleWeight', pkgL: 'pkgSize', pkgW: 'pkgSize', pkgH: 'pkgSize', pkgWeight: 'pkgWeight', cartonL: 'cartonSize', cartonW: 'cartonSize', cartonH: 'cartonSize', cartonWeight: 'cartonWeight', cartonQty: 'cartonQty' };
        if (sizeFieldMap[skuField]) {
          var errKey = sizeFieldMap[skuField];
          var isFilled = errKey === 'singleSize' ? (String(d.singleL || '').trim() && String(d.singleW || '').trim() && String(d.singleH || '').trim())
            : errKey === 'pkgSize' ? (String(d.pkgL || '').trim() && String(d.pkgW || '').trim() && String(d.pkgH || '').trim())
            : errKey === 'cartonSize' ? (String(d.cartonL || '').trim() && String(d.cartonW || '').trim() && String(d.cartonH || '').trim())
            : Boolean(String(d[skuField] || '').trim());
          if (isFilled && step2Errors[d.uid] && step2Errors[d.uid][errKey]) {
            delete step2Errors[d.uid][errKey];
            if (!Object.keys(step2Errors[d.uid]).length) delete step2Errors[d.uid];
            var szWrap = e.target.closest('.size-triple, .size-unit-input');
            if (szWrap) szWrap.classList.remove('is-error');
          }
          var stSz = draftStatusInfo(d);
          var hasErrSz = Boolean(step2Errors[d.uid] && Object.keys(step2Errors[d.uid]).length);
          var cardSz = mask.querySelector('[data-draft-pick="' + d.uid + '"]');
          if (cardSz) cardSz.classList.toggle('is-error', hasErrSz);
          var dotSz = mask.querySelector('[data-draft-dot="' + d.uid + '"]');
          if (dotSz) { dotSz.className = 'v2-side-status-dot ' + (hasErrSz ? 'is-error' : (stSz.ready ? 'is-ready' : 'is-pending')); dotSz.title = hasErrSz ? '存在未填写的必填项' : stSz.text; }
          var readySz = mask.querySelector('[data-ready-count]');
          var readyPoolS = addToExistingSpu ? drafts.filter(function (x) { return !x.isExisting; }) : drafts;
          if (readySz) readySz.textContent = readyPoolS.filter(isDraftReady).length + '/' + readyPoolS.length;
        }
        if (skuField === 'declarationValue' || skuField === 'declareCn' || skuField === 'declareEn') {
          if (String(e.target.value || '').trim() && step2Errors[d.uid] && step2Errors[d.uid][skuField]) {
            delete step2Errors[d.uid][skuField];
            if (!Object.keys(step2Errors[d.uid]).length) delete step2Errors[d.uid];
            e.target.classList.remove('is-error');
          }
          var stLg = draftStatusInfo(d);
          var hasErrLg = Boolean(step2Errors[d.uid] && Object.keys(step2Errors[d.uid]).length);
          var cardLg = mask.querySelector('[data-draft-pick="' + d.uid + '"]');
          if (cardLg) cardLg.classList.toggle('is-error', hasErrLg);
          var dotLg = mask.querySelector('[data-draft-dot="' + d.uid + '"]');
          if (dotLg) { dotLg.className = 'v2-side-status-dot ' + (hasErrLg ? 'is-error' : (stLg.ready ? 'is-ready' : 'is-pending')); dotLg.title = hasErrLg ? '存在未填写的必填项' : stLg.text; }
          var readyLg = mask.querySelector('[data-ready-count]');
          var readyPoolL = addToExistingSpu ? drafts.filter(function (x) { return !x.isExisting; }) : drafts;
          if (readyLg) readyLg.textContent = readyPoolL.filter(isDraftReady).length + '/' + readyPoolL.length;
        }
      }
    });
    mask.addEventListener('dragover', function (e) {
      var dz = e.target.closest('[data-create-img-drop], [data-pdoc-drop], [data-cert-drop], [data-ecn-drop]');
      if (!dz || isReadOnly) return;
      e.preventDefault();
      dz.classList.add('is-dragover');
    });
    mask.addEventListener('dragleave', function (e) {
      var dz = e.target.closest('[data-create-img-drop], [data-pdoc-drop], [data-cert-drop], [data-ecn-drop]');
      if (dz) dz.classList.remove('is-dragover');
    });
    mask.addEventListener('drop', function (e) {
      var eDz = e.target.closest('[data-ecn-drop]');
      if (eDz && !isReadOnly) {
        e.preventDefault();
        eDz.classList.remove('is-dragover');
        handleEcnUploadFiles(Array.prototype.slice.call((e.dataTransfer && e.dataTransfer.files) || []));
        return;
      }
      var cDz = e.target.closest('[data-cert-drop]');
      if (cDz && !isReadOnly) {
        e.preventDefault();
        cDz.classList.remove('is-dragover');
        var dCd = activeDraft();
        if (!Array.isArray(dCd.certFiles)) dCd.certFiles = [];
        var cTypeD = dCd.certUploadType || 'UL';
        var todayCd = new Date().toISOString().slice(0, 10);
        var addedCd = 0;
        Array.prototype.forEach.call((e.dataTransfer && e.dataTransfer.files) || [], function (file, fIdx) {
          if (file.size > 50 * 1024 * 1024) { toast(file.name + ' 超过 50MB 限制', 'warning'); return; }
          dCd.certFiles.unshift({
            id: 'cf-' + Date.now() + '-' + fIdx + '-' + Math.random().toString(36).slice(2, 6),
            certType: cTypeD,
            name: file.name,
            sizeText: formatFileSize(file.size),
            uploader: 'Admin',
            uploadedAt: todayCd,
            url: URL.createObjectURL(file)
          });
          addedCd += 1;
        });
        if (addedCd) { renderCreateModal(); toast('已上传 ' + addedCd + ' 份 ' + cTypeD + ' 认证证书'); }
        return;
      }
      var pDz = e.target.closest('[data-pdoc-drop]');
      if (pDz && !isReadOnly) {
        e.preventDefault();
        pDz.classList.remove('is-dragover');
        var dPd = activeDraft();
        if (!Array.isArray(dPd.productDocs)) dPd.productDocs = [];
        var dropCat = (dPd.docTab && dPd.docTab !== '全部') ? dPd.docTab : (dPd.docUploadCat || '说明书');
        var todayPd = new Date().toISOString().slice(0, 10);
        var addedPd = 0;
        Array.prototype.forEach.call((e.dataTransfer && e.dataTransfer.files) || [], function (file, fIdx) {
          if (!/\.(pdf|jpe?g|png|docx?|xlsx)$/i.test(file.name || '')) { toast(file.name + ' 格式不支持，仅支持 PDF/JPG/JPEG/PNG/DOC/DOCX/XLSX', 'warning'); return; }
          if (file.size > 50 * 1024 * 1024) { toast(file.name + ' 超过 50MB 限制', 'warning'); return; }
          var hasActiveSpec = dPd.productDocs.some(function (x) { return x.category === '规格书' && x.isActiveSpec; });
          dPd.productDocs.unshift({
            id: 'pd-' + Date.now() + '-' + fIdx + '-' + Math.random().toString(36).slice(2, 6),
            category: dropCat,
            name: file.name,
            sizeText: formatFileSize(file.size),
            uploader: 'Admin',
            uploadedAt: todayPd,
            isActiveSpec: dropCat === '规格书' && !hasActiveSpec,
            url: URL.createObjectURL(file)
          });
          addedPd += 1;
        });
        if (addedPd) { renderCreateModal(); toast('已上传 ' + addedPd + ' 份文档至「' + dropCat + '」'); }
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
    mask.addEventListener('keydown', function (e) {
      if (e.target.matches('[data-ib-name], [data-ib-code]')) {
        if (e.key === 'Enter') { e.preventDefault(); var bSub = mask.querySelector('[data-ib-submit]'); if (bSub) bSub.click(); }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); var bCan = mask.querySelector('[data-ib-cancel]'); if (bCan) bCan.click(); }
        return;
      }
      if (e.target.matches('[data-ic-name], [data-ic-code]')) {
        if (e.key === 'Enter') { e.preventDefault(); var cSub = mask.querySelector('[data-ic-submit]'); if (cSub) cSub.click(); }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); var cCan = mask.querySelector('[data-ic-cancel]'); if (cCan) cCan.click(); }
      }
    });
    mask.addEventListener('focusin', function (e) {
      if (e.target.matches('[data-spu-f="name"]') && !isDetail) {
        if (String(spuForm.name || '').trim()) {
          spuNameSuggestOpen = true;
          var sSlot = mask.querySelector('[data-spu-suggest]');
          if (sSlot) sSlot.innerHTML = renderNameSuggestHtml();
        }
      }
    });
    mask.addEventListener('click', function (e) {
      if (e.target.closest('[data-spu-suggest-close]')) {
        spuNameSuggestOpen = false;
        var sSlotClose = mask.querySelector('[data-spu-suggest]');
        if (sSlotClose) sSlotClose.innerHTML = '';
        return;
      }
      if (spuNameSuggestOpen && !e.target.closest('.v2-spu-name-wrap')) {
        spuNameSuggestOpen = false;
        var sSlotOut = mask.querySelector('[data-spu-suggest]');
        if (sSlotOut) sSlotOut.innerHTML = '';
      }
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
        spuForm.name = '';
        spuNameSuggestOpen = false;
        modalCasDraft = { l1: '', l2: '', l3: '' };
        modalCasOpen = false;
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-brand-clear]')) {
        e.stopPropagation();
        spuForm.brand = '';
        spuForm.name = '';
        spuNameSuggestOpen = false;
        brandDropOpen = false;
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-brand-trigger]')) {
        if (isDetail) return;
        e.stopPropagation();
        brandDropOpen = !brandDropOpen;
        if (brandDropOpen) modalCasOpen = false;
        renderCreateModal();
        return;
      }
      var brandPickBtn = e.target.closest('[data-brand-pick]');
      if (brandPickBtn) {
        var wasReadyB = Boolean(spuForm.brand && spuForm.category1 && spuForm.category2);
        spuForm.brand = brandPickBtn.getAttribute('data-brand-pick') || '';
        delete step1Errors.brand;
        errorMsg = '';
        brandDropOpen = false;
        renderCreateModal();
        if (!wasReadyB && spuForm.brand && spuForm.category1 && spuForm.category2) {
          var nFocusB = mask.querySelector('[data-spu-f="name"]');
          if (nFocusB) nFocusB.focus();
        }
        return;
      }
      if (e.target.closest('[data-quick-add-brand]')) {
        e.stopPropagation();
        inlineBrandAdd = { open: true, name: '', code: '', err: '' };
        renderCreateModal();
        var ibInp = mask.querySelector('[data-ib-name]');
        if (ibInp) ibInp.focus();
        return;
      }
      if (e.target.closest('[data-ib-cancel]')) {
        e.stopPropagation();
        inlineBrandAdd = { open: false, name: '', code: '', err: '' };
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-ib-submit]')) {
        e.stopPropagation();
        var bName = String(inlineBrandAdd.name || '').trim();
        var bCode = String(inlineBrandAdd.code || '').trim().toUpperCase();
        if (!bName) { inlineBrandAdd.err = '请输入品牌名称'; renderCreateModal(); return; }
        if (!ProductData.validBrand(bCode)) { inlineBrandAdd.err = '品牌编码须为 1～3 位大写英文字母（推荐 2 位）'; renderCreateModal(); return; }
        if (defaultBrands.some(function (x) { return x.toLowerCase() === bName.toLowerCase(); })) {
          inlineBrandAdd.err = '品牌「' + bName + '」已存在，请直接选择'; renderCreateModal(); return;
        }
        var dupB = Object.keys(SPU_BRAND_CODES).find(function (k) { return SPU_BRAND_CODES[k] === bCode; });
        if (dupB) { inlineBrandAdd.err = '编码「' + bCode + '」已被「' + dupB + '」占用'; renderCreateModal(); return; }
        persistQuickBrand(bName, bCode);
        spuForm.brand = bName;
        delete step1Errors.brand;
        errorMsg = '';
        inlineBrandAdd = { open: false, name: '', code: '', err: '' };
        brandDropOpen = false;
        renderCreateModal();
        toast('已新增品牌「' + bName + ' (' + bCode + ')」并同步至属性管理');
        return;
      }
      var qaCatBtn = e.target.closest('[data-quick-add-cat]');
      if (qaCatBtn && !qaCatBtn.disabled) {
        e.stopPropagation();
        var qaLv = Number(qaCatBtn.getAttribute('data-quick-add-cat'));
        var qaParent = quickCategoryParent(qaLv, modalCasDraft.l1, modalCasDraft.l2);
        inlineCatAdd = { level: qaLv, name: '', code: ProductData.nextCategoryCode(catalog, qaParent && qaParent.id), err: '' };
        renderCreateModal();
        var icInp = mask.querySelector('[data-ic-name]');
        if (icInp) icInp.focus();
        return;
      }
      if (e.target.closest('[data-ic-cancel]')) {
        e.stopPropagation();
        inlineCatAdd = { level: 0, name: '', code: '', err: '' };
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-ic-submit]')) {
        e.stopPropagation();
        var cLv = inlineCatAdd.level;
        var cName = String(inlineCatAdd.name || '').trim();
        var lvLabel = cLv === 1 ? '一级类目' : (cLv === 2 ? '二级类目' : '三级类目');
        if (!cName) { inlineCatAdd.err = '请输入' + lvLabel + '名称'; renderCreateModal(); return; }
        if (cLv === 1 && CATEGORY_TREE.some(function (n) { return n.name === cName; })) {
          inlineCatAdd.err = '一级类目「' + cName + '」已存在'; renderCreateModal(); return;
        }
        if (cLv === 2) {
          var p1n = CATEGORY_TREE.find(function (n) { return n.name === modalCasDraft.l1; });
          if (p1n && p1n.children.some(function (n) { return n.name === cName; })) {
            inlineCatAdd.err = '该一级类目下已存在「' + cName + '」'; renderCreateModal(); return;
          }
        }
        if (cLv === 3) {
          var p1n3 = CATEGORY_TREE.find(function (n) { return n.name === modalCasDraft.l1; });
          var p2n3 = p1n3 && p1n3.children.find(function (n) { return n.name === modalCasDraft.l2; });
          if (p2n3 && p2n3.children.indexOf(cName) > -1) {
            inlineCatAdd.err = '该二级类目下已存在「' + cName + '」'; renderCreateModal(); return;
          }
        }
        var codeError = persistQuickCategory({ level: cLv, parentL1: modalCasDraft.l1, parentL2: modalCasDraft.l2, name: cName });
        if (codeError) { inlineCatAdd.err = codeError; renderCreateModal(); return; }
        inlineCatAdd = { level: 0, name: '', code: '', err: '' };
        if (cLv === 1) {
          modalCasDraft = { l1: cName, l2: '', l3: '' };
          modalCasOpen = true;
        } else if (cLv === 2) {
          modalCasDraft.l2 = cName;
          modalCasDraft.l3 = '';
          spuForm.category1 = modalCasDraft.l1;
          spuForm.category2 = cName;
          spuForm.category3 = '';
          delete step1Errors.category;
          modalCasOpen = false;
        } else if (cLv === 3) {
          modalCasDraft.l3 = cName;
          spuForm.category1 = modalCasDraft.l1;
          spuForm.category2 = modalCasDraft.l2;
          spuForm.category3 = cName;
          delete step1Errors.category;
          modalCasOpen = false;
        }
        errorMsg = '';
        renderCreateModal();
        toast('已新增' + lvLabel + '「' + cName + '」并同步至属性管理');
        return;
      }
      if (brandDropOpen && !e.target.closest('.v2-brand-dropdown')) {
        brandDropOpen = false;
        inlineBrandAdd = { open: false, name: '', code: '', err: '' };
        renderCreateModal();
      }
      if (e.target.closest('[data-mcas-trigger]')) {
        e.stopPropagation();
        modalCasOpen = !modalCasOpen;
        if (modalCasOpen) {
          brandDropOpen = false;
          inlineBrandAdd = { open: false, name: '', code: '', err: '' };
          inlineCatAdd = { level: 0, name: '', code: '', err: '' };
          modalCasDraft = { l1: spuForm.category1, l2: spuForm.category2, l3: spuForm.category3 };
        }
        renderCreateModal();
        return;
      }
      var mc1 = e.target.closest('[data-mcas-l1]');
      if (mc1) { inlineCatAdd = { level: 0, name: '', code: '', err: '' }; modalCasDraft = { l1: mc1.getAttribute('data-mcas-l1'), l2: '', l3: '' }; renderCreateModal(); return; }
      var mc2 = e.target.closest('[data-mcas-l2]');
      if (mc2) { inlineCatAdd = { level: 0, name: '', code: '', err: '' }; modalCasDraft.l2 = mc2.getAttribute('data-mcas-l2'); modalCasDraft.l3 = ''; renderCreateModal(); return; }
      var mc3 = e.target.closest('[data-mcas-l3]');
      if (mc3) {
        var wasReady3 = Boolean(spuForm.brand && spuForm.category1 && spuForm.category2);
        spuForm.category1 = modalCasDraft.l1;
        spuForm.category2 = modalCasDraft.l2;
        spuForm.category3 = mc3.getAttribute('data-mcas-l3');
        delete step1Errors.category;
        modalCasOpen = false;
        errorMsg = '';
        renderCreateModal();
        if (!wasReady3 && spuForm.brand && spuForm.category1 && spuForm.category2) {
          var nFocus3 = mask.querySelector('[data-spu-f="name"]');
          if (nFocus3) nFocus3.focus();
        }
        return;
      }
      if (e.target.closest('[data-mcas-reset]')) {
        spuForm.category1 = spuForm.category2 = spuForm.category3 = '';
        spuForm.name = '';
        spuNameSuggestOpen = false;
        modalCasDraft = { l1: '', l2: '', l3: '' };
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-mcas-confirm]')) {
        if (!modalCasDraft.l1 || !modalCasDraft.l2) { toast('请至少选择至二级类目'); return; }
        var wasReadyC = Boolean(spuForm.brand && spuForm.category1 && spuForm.category2);
        spuForm.category1 = modalCasDraft.l1;
        spuForm.category2 = modalCasDraft.l2;
        spuForm.category3 = modalCasDraft.l3;
        delete step1Errors.category;
        modalCasOpen = false;
        errorMsg = '';
        renderCreateModal();
        if (!wasReadyC && spuForm.brand && spuForm.category1 && spuForm.category2) {
          var nFocusC = mask.querySelector('[data-spu-f="name"]');
          if (nFocusC) nFocusC.focus();
        }
        return;
      }
      if (modalCasOpen && !e.target.closest('.v2-modal-cascader')) {
        modalCasOpen = false;
        renderCreateModal();
      }
      var switchExistingBtn = e.target.closest('[data-switch-existing-spu]');
      if (switchExistingBtn && !lockSpu) {
        var targetCode = switchExistingBtn.getAttribute('data-switch-existing-spu');
        var foundSpu = spuRegistry.find(function (s) { return s.code === targetCode; });
        if (foundSpu) {
          mode = 'existing';
          lockSpu = true;
          selectedSpuCode = foundSpu.code;
          step = 2;
          errorMsg = '';
          renderCreateModal();
          toast('已切换至已有 SPU：' + foundSpu.code + '，直接新增 SKU');
        }
        return;
      }
      if (e.target.closest('[data-step-next]')) {
        if (!validateStep1()) { renderCreateModal(); return; }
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
      var fillSpuBtn = e.target.closest('[data-fill-spu-model]');
      if (fillSpuBtn && !isReadOnly) {
        var spuVal = fillSpuBtn.getAttribute('data-fill-spu-model') || '';
        if (spuVal) {
          var dFill = activeDraft();
          dFill.model = spuVal;
          if (step2Errors[dFill.uid] && step2Errors[dFill.uid].model) {
            delete step2Errors[dFill.uid].model;
            if (!Object.keys(step2Errors[dFill.uid]).length) delete step2Errors[dFill.uid];
          }
          renderCreateModal();
          var mInpAfter = mask.querySelector('[data-sku-f="model"]');
          if (mInpAfter) mInpAfter.focus();
        }
        return;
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
      if (e.target.closest('[data-plat-clear]')) {
        e.stopPropagation();
        if (isReadOnly) return;
        activeDraft().salesPlatforms = [];
        renderCreateModal();
        return;
      }
      var varClearBtn = e.target.closest('[data-var-clear]');
      if (varClearBtn) {
        e.stopPropagation();
        if (isReadOnly) return;
        var vrCl = activeDraft().variantRows[Number(varClearBtn.getAttribute('data-var-clear'))];
        if (vrCl) vrCl.values = [];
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
      var pdocTabBtn = e.target.closest('[data-pdoc-tab]');
      if (pdocTabBtn) {
        var nextTab = pdocTabBtn.getAttribute('data-pdoc-tab') || '说明书';
        var dTab = activeDraft();
        dTab.docTab = nextTab;
        if (nextTab !== '全部') dTab.docUploadCat = nextTab;
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-pdoc-pick]')) {
        var pdInp = mask.querySelector('[data-pdoc-file]');
        if (pdInp) { pdInp.value = ''; pdInp.click(); }
        return;
      }
      var pdocPrev = e.target.closest('[data-pdoc-preview]');
      if (pdocPrev) {
        var pid = pdocPrev.getAttribute('data-pdoc-preview');
        var fPrev = (activeDraft().productDocs || []).find(function (x) { return x.id === pid; });
        if (fPrev) openDocPreviewModal(fPrev);
        return;
      }
      var pdocDl = e.target.closest('[data-pdoc-download]');
      if (pdocDl) {
        var dlId = pdocDl.getAttribute('data-pdoc-download');
        var fDl = (activeDraft().productDocs || []).find(function (x) { return x.id === dlId; });
        if (fDl) {
          if (fDl.url) { var aDl = document.createElement('a'); aDl.href = fDl.url; aDl.download = fDl.name; aDl.click(); }
          toast('已开始下载：' + fDl.name);
        }
        return;
      }
      var pdocSetAct = e.target.closest('[data-pdoc-set-active]');
      if (pdocSetAct && !isReadOnly) {
        var actId = pdocSetAct.getAttribute('data-pdoc-set-active');
        (activeDraft().productDocs || []).forEach(function (x) {
          if (x.category === '规格书') x.isActiveSpec = (x.id === actId);
        });
        renderCreateModal();
        toast('已设为当前有效规格书');
        return;
      }
      var pdocDel = e.target.closest('[data-pdoc-del]');
      if (pdocDel && !isReadOnly) {
        var delId = pdocDel.getAttribute('data-pdoc-del');
        var dDel = activeDraft();
        dDel.productDocs = (dDel.productDocs || []).filter(function (x) { return x.id !== delId; });
        renderCreateModal();
        toast('已移除文档');
        return;
      }
      if (e.target.closest('[data-ecn-pick]')) {
        var ecnInp = mask.querySelector('[data-ecn-file]');
        if (ecnInp) { ecnInp.value = ''; ecnInp.click(); }
        return;
      }
      var ecnTog = e.target.closest('[data-ecn-toggle]');
      if (ecnTog) {
        var tIdx = Number(ecnTog.getAttribute('data-ecn-toggle'));
        var tRow = (activeDraft().techChangeRows || [])[tIdx];
        if (tRow) { tRow._expanded = !tRow._expanded; renderCreateModal(); }
        return;
      }
      var ecnEd = e.target.closest('[data-ecn-edit]');
      if (ecnEd && !isReadOnly) {
        var eIdx = Number(ecnEd.getAttribute('data-ecn-edit'));
        var eRow = (activeDraft().techChangeRows || [])[eIdx];
        if (eRow) { eRow._editing = true; renderCreateModal(); }
        return;
      }
      var ecnDone = e.target.closest('[data-ecn-edit-done]');
      if (ecnDone && !isReadOnly) {
        var dIdx = Number(ecnDone.getAttribute('data-ecn-edit-done'));
        var dRow = (activeDraft().techChangeRows || [])[dIdx];
        if (dRow) { dRow._editing = false; renderCreateModal(); }
        return;
      }
      var ecnDl = e.target.closest('[data-ecn-dl]');
      if (ecnDl) {
        var dlIdx = Number(ecnDl.getAttribute('data-ecn-dl'));
        var dlRow = (activeDraft().techChangeRows || [])[dlIdx];
        if (dlRow) {
          if (dlRow.url) {
            var aEcn = document.createElement('a');
            aEcn.href = dlRow.url;
            aEcn.download = dlRow.fileName || '技改单.docx';
            aEcn.click();
          }
          toast('开始下载技改单原件：' + (dlRow.fileName || '技改单.docx'));
        }
        return;
      }
      if (e.target.closest('[data-ecn-sync-apply]')) {
        var dSync = activeDraft();
        var prm = dSync.ecnSyncPrompt;
        if (prm && prm.record && prm.matchedSkus && prm.matchedSkus.length) {
          var synced = 0;
          prm.matchedSkus.forEach(function (skuCode) {
            var targetP = products.find(function (p) { return p.sku === skuCode; });
            if (targetP) {
              if (!Array.isArray(targetP.techChanges)) targetP.techChanges = [];
              targetP.techChanges.unshift(Object.assign({}, prm.record, { id: 'ecn-' + Date.now() + '-' + synced }));
              addOperationLog(targetP, '编辑', '同步关联技改单：' + prm.fileName, 'Admin');
              synced += 1;
            }
          });
          dSync.ecnSyncPrompt = null;
          renderCreateModal();
          syncProducts();
          toast('已一键同步技改记录至其他 ' + synced + ' 个 SKU');
        }
        return;
      }
      if (e.target.closest('[data-ecn-sync-dismiss]')) {
        activeDraft().ecnSyncPrompt = null;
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
      if (e.target.closest('[data-cert-pick]')) {
        var cfInp = mask.querySelector('[data-cert-file]');
        if (cfInp) { cfInp.value = ''; cfInp.click(); }
        return;
      }
      var cPrev = e.target.closest('[data-cert-preview]');
      if (cPrev) {
        var cfId = cPrev.getAttribute('data-cert-preview');
        var cfObj = (activeDraft().certFiles || []).find(function (x) { return x.id === cfId; });
        if (cfObj) openDocPreviewModal({ name: cfObj.name, category: (cfObj.certType || '合规认证') + ' 证书', sizeText: cfObj.sizeText, uploader: cfObj.uploader, uploadedAt: cfObj.uploadedAt, url: cfObj.url });
        return;
      }
      var cDl = e.target.closest('[data-cert-download]');
      if (cDl) {
        var cfDlId = cDl.getAttribute('data-cert-download');
        var cfDlObj = (activeDraft().certFiles || []).find(function (x) { return x.id === cfDlId; });
        if (cfDlObj) {
          if (cfDlObj.url) { var aCf = document.createElement('a'); aCf.href = cfDlObj.url; aCf.download = cfDlObj.name; aCf.click(); }
          toast('已开始下载：' + cfDlObj.name);
        }
        return;
      }
      var cDel = e.target.closest('[data-cert-del]');
      if (cDel && !isReadOnly) {
        var cfDelId = cDel.getAttribute('data-cert-del');
        var dCfDel = activeDraft();
        dCfDel.certFiles = (dCfDel.certFiles || []).filter(function (x) { return x.id !== cfDelId; });
        renderCreateModal();
        toast('已移除认证证书');
        return;
      }
      if (e.target.closest('[data-cr-add]')) { activeDraft().clearanceRows.push({ country: '', hsCode: '', unitPrice: '', currency: 'CNY', taxRate: '', remark: '' }); renderCreateModal(); return; }
      var crRem = e.target.closest('[data-cr-remove]');
      if (crRem) { activeDraft().clearanceRows.splice(Number(crRem.getAttribute('data-cr-remove')), 1); renderCreateModal(); return; }
      if (e.target.closest('[data-open-sku-po-history]')) {
        var dPo = activeDraft();
        var pObj = dPo && dPo.isExisting ? products.find(function (p) { return p.id === dPo.existingId; }) : null;
        if (pObj) openSkuPurchaseHistoryModal(pObj);
        return;
      }
      if (e.target.closest('[data-pr-add]')) { activeDraft().purchaseRows.push({ code: '', name: '', proxySupplier: '', partNo: '', cost: '', cycle: '', moq: '', buyer: '' }); renderCreateModal(); return; }
      var prDef = e.target.closest('[data-pr-default]');
      if (prDef) { var idxP = Number(prDef.getAttribute('data-pr-default')); var pArr = activeDraft().purchaseRows; if (idxP > 0) { var mv = pArr.splice(idxP, 1)[0]; pArr.unshift(mv); renderCreateModal(); } return; }
      var prRem = e.target.closest('[data-pr-remove]');
      if (prRem) { var pArr2 = activeDraft().purchaseRows; if (pArr2.length > 1) { pArr2.splice(Number(prRem.getAttribute('data-pr-remove')), 1); renderCreateModal(); } return; }
      if (e.target.closest('[data-mr-add]')) { activeDraft().materialRows.push({ sku: '', name: '', cost: '', ratio: '100', remark: '' }); renderCreateModal(); return; }
      var mrRem = e.target.closest('[data-mr-remove]');
      if (mrRem) { activeDraft().materialRows.splice(Number(mrRem.getAttribute('data-mr-remove')), 1); renderCreateModal(); return; }
      var mTab = e.target.closest('[data-create-media-tab]');
      if (mTab) { activeDraft().mediaTab = mTab.getAttribute('data-create-media-tab'); renderCreateModal(); return; }
      if (e.target.closest('[data-create-img-url-toggle]') && !isReadOnly) {
        var dUrl = activeDraft();
        dUrl.imgUrlOpen = !dUrl.imgUrlOpen;
        dUrl.imgUrlDraft = '';
        renderCreateModal();
        if (dUrl.imgUrlOpen) { var uInp = mask.querySelector('[data-create-img-url-input]'); if (uInp) uInp.focus(); }
        return;
      }
      if (e.target.closest('[data-create-img-url-cancel]')) {
        var dUrlC = activeDraft();
        dUrlC.imgUrlOpen = false;
        dUrlC.imgUrlDraft = '';
        renderCreateModal();
        return;
      }
      if (e.target.closest('[data-create-img-url-submit]') && !isReadOnly) {
        var dUrlS = activeDraft();
        var rawStrU = String(dUrlS.imgUrlDraft || '').trim();
        var rawUrls = [];
        rawStrU.split(/\r?\n/).forEach(function (line) {
          var l = line.trim();
          if (!l) return;
          if (/^data:image\//i.test(l)) rawUrls.push(l);
          else l.split(/[\s,，]+/).forEach(function (part) { if (part.trim()) rawUrls.push(part.trim()); });
        });
        var validUrls = rawUrls.filter(function (u) { return /^https?:\/\/.+/i.test(u) || /^data:image\//i.test(u); });
        if (!validUrls.length) { toast('请输入有效的图片 URL（以 http:// 或 https:// 开头）', 'warning'); return; }
        var bucketU = dUrlS.mediaTab === 'physical' ? dUrlS.realImages : dUrlS.mainImages;
        var addedU = 0;
        validUrls.forEach(function (u) {
          if (bucketU.length >= 30) return;
          var shortName = u.split('/').pop().split('?')[0] || 'URL 图片';
          bucketU.push({ name: shortName, src: u });
          addedU += 1;
        });
        dUrlS.imgUrlOpen = false;
        dUrlS.imgUrlDraft = '';
        renderCreateModal();
        toast('已通过 URL 添加 ' + addedU + ' 张图片');
        return;
      }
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
        var srcCodeLabel = computeDraftSkuCode(cpIdx) || ('SKU ' + (cpIdx + 1));
        var cloned = copySkuDraft(srcD, srcCodeLabel);
        drafts.unshift(cloned);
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
        drafts.unshift(nd);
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
    openAuditDialog(chosen);
  });
  document.querySelector('#withdrawAuditButton').addEventListener('click', withdrawReview);
  var submitAuditToolbarBtn = document.querySelector('#submitAuditButton');
  if (submitAuditToolbarBtn) submitAuditToolbarBtn.addEventListener('click', function () {
    var chosen = products.filter(function (row) { return selected.has(row.id); });
    if (!chosen.length) { toast('请先勾选需要提交审核的 SKU'); return; }
    var invalid = chosen.filter(function (row) { var st = getRowAuditStatus(row); return st !== '草稿' && st !== '已驳回'; });
    if (invalid.length) { toast('仅「草稿」或「已驳回」状态的 SKU 可提交审核'); return; }
    submitRowsForAudit(chosen, '已提交 ' + chosen.length + ' 个 SKU');
  });
  document.querySelector('#batchButton').addEventListener('click', openBatch);
  function exportSkuValue(column, row) {
    switch (column) {
      case 'category': return formatCategoryPath(row);
      case 'productType': return row.productType || '单品';
      case 'salesStatus': return row.salesStatus || '在售';
      case 'salesPlatforms': return (row.salesPlatforms || []).filter(Boolean).join('、');
      case 'purchaseCost': return row.price;
      case 'barcode': return row.identificationCode || row.barcode;
      case 'creator': return row.creator || currentOperator;
      case 'updater': return row.updater || row.creator || currentOperator;
      case 'updatedAt': return row.updatedAt || row.createdAt;
      case 'erpPush':
        return [['易仓', 'Echang'], ['领星', 'Lingxing']].map(function (system) {
          var state = row['pending' + system[1]] ? '待重新推送' : row['pushed' + system[1]] ? '已推送' : '未推送';
          return system[0] + '：' + state;
        }).join('；');
      default: return row[column];
    }
  }

  function exportSpuValue(column, entry) {
    var spu = entry.spu;
    switch (column) {
      case 'name': return spu.name || spu.code;
      case 'category': return formatCategoryPath(spu);
      case 'variantCount': return entry.variants.length;
      case 'creator': return spu.creator || currentOperator;
      case 'updater': return spu.updater || spu.creator || currentOperator;
      case 'updatedAt': return spu.updatedAt || spu.createdAt;
      default: return spu[column];
    }
  }

  document.querySelector('#exportButton').addEventListener('click', function () {
    var workbench = window.GlobalExportWorkbench;
    if (!workbench) { toast('导出组件未加载，请刷新页面重试'); return; }
    var isSpu = currentListView === 'spu';
    var hasSelection = !isSpu && selected.size > 0;
    var entries = isSpu ? getFilteredSpus() : hasSelection ? filtered.filter(function (row) { return selected.has(row.id); }) : filtered;
    if (!entries.length) { toast('当前没有可导出的记录'); return; }
    refreshComboPrices();
    // 产品列表原型使用 Admin。正式接口须按当前账号的行级、字段级权限生成同一列集。
    var columns = getVisibleCols(currentListView).filter(function (column) { return column.key !== 'image'; });
    var sheetName = isSpu ? 'SPU 列表' : 'SKU 列表';
    workbench.createTask({
      taskType: '产品资料导出',
      templateName: sheetName + '导出',
      fileType: 'xlsx',
      exportSheetName: sheetName,
      filterSnapshot: sheetName + ' · ' + (hasSelection ? '已勾选' : '当前筛选') + ' · ' + entries.length + ' 条',
      exportHeaders: columns.map(function (column) { return column.label; }),
      exportRows: entries.map(function (entry) {
        return columns.map(function (column) {
          var value = isSpu ? exportSpuValue(column.key, entry) : exportSkuValue(column.key, entry);
          return value == null || value === '—' ? '' : value;
        });
      })
    });
  });
  (function () {
    var trigger = document.querySelector('#pushButton'), menu = document.querySelector('#pushMenuPanel'), wrap = trigger.closest('.push-menu');
    function closeMenu() { menu.hidden = true; trigger.setAttribute('aria-expanded', 'false'); wrap.classList.remove('is-open'); }
    trigger.addEventListener('click', function (event) { event.stopPropagation(); var shouldOpen = menu.hidden; menu.hidden = !shouldOpen; trigger.setAttribute('aria-expanded', String(shouldOpen)); wrap.classList.toggle('is-open', shouldOpen); });
    menu.addEventListener('click', function (event) { var item = event.target.closest('[data-push-target]'); if (!item) return; closeMenu(); createSyncTask(item.dataset.pushTarget); });
    document.addEventListener('click', function (event) { if (!event.target.closest('.push-menu')) closeMenu(); });
  }());
  (function () {
    var trigger = document.querySelector('#moreButton'), menu = document.querySelector('#moreMenuPanel'), wrap = document.querySelector('#moreMenu');
    if (!trigger || !menu || !wrap) return;
    function closeMenu() { menu.hidden = true; trigger.setAttribute('aria-expanded', 'false'); wrap.classList.remove('is-open'); }
    function openBatchActionConfirm(action, rows) {
      var isDel = action === 'delete';
      var preview = rows.slice(0, 3).map(function (r) { return escapeHtml(r.sku); }).join('、');
      var targetText = rows.length === 1
        ? ('产品 <strong>' + preview + '</strong>')
        : (' <strong>' + rows.length + '</strong> 个 SKU（' + preview + (rows.length > 3 ? ' 等' : '') + '）');
      var mask = document.createElement('div');
      mask.className = 'ui-dialog-mask product-delete-mask';
      mask.innerHTML = '<section class="ui-dialog ui-dialog--confirm product-delete-dialog" role="dialog" aria-modal="true" aria-label="' + (isDel ? '删除产品确认' : '停用产品确认') + '">'
        + '<header class="ui-dialog__header"><div><h2>' + (isDel ? '删除产品' : '停用产品') + '</h2></div><button class="ui-dialog__close" type="button" data-more-cancel aria-label="关闭">×</button></header>'
        + '<div class="ui-dialog__body"><p>确定' + (isDel ? '删除' : '停用') + targetText + ' 吗？' + (isDel ? '删除后不可恢复。' : '停用后将暂停使用并写入操作日志。') + '</p></div>'
        + '<footer class="ui-dialog__footer"><button class="ui-button" type="button" data-more-cancel>取消</button><button class="ui-button ' + (isDel ? 'ui-button--danger' : 'ui-button--primary') + '" type="button" data-more-confirm>' + (isDel ? '删除' : '确认停用') + '</button></footer>'
        + '</section>';
      document.body.appendChild(mask);
      mask.addEventListener('click', function (event) {
        if (event.target === mask || event.target.closest('[data-more-cancel]')) { mask.remove(); return; }
        if (event.target.closest('[data-more-confirm]')) {
          if (isDel) {
            var idSet = new Set(rows.map(function (r) { return r.id; }));
            var affectedSpus = rows.map(function (r) { return r.relatedSpu; });
            for (var i = products.length - 1; i >= 0; i--) { if (idSet.has(products[i].id)) products.splice(i, 1); }
            idSet.forEach(function (id) { selected.delete(id); });
            filtered = filtered.filter(function (item) { return !idSet.has(item.id); });
            var pruned = pruneEmptySpus(affectedSpus);
            mask.remove();
            render();
            var prunedTip = pruned.length ? ('（同步删除空 SPU：' + pruned.join('、') + '）') : '';
            toast((rows.length === 1 ? ('已删除 SKU：' + rows[0].sku) : ('已删除 ' + rows.length + ' 个 SKU')) + prunedTip);
          } else {
            var savedAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
            var updatedCount = 0;
            rows.forEach(function (row) {
              if (row.enabled === false) return;
              row.enabled = false;
              Object.assign(row, { updater: 'Admin', updatedAt: savedAt });
              addOperationLog(row, '编辑', '产品状态：启用 → 停用', 'Admin', savedAt);
              updatedCount += 1;
            });
            rows.forEach(function (r) { selected.delete(r.id); });
            mask.remove();
            render();
            if (!updatedCount) toast('所选 SKU 均已处于停用状态');
            else toast(updatedCount === 1 ? ('已停用 SKU：' + rows[0].sku) : ('已停用 ' + updatedCount + ' 个 SKU'));
          }
        }
      });
    }
    trigger.addEventListener('click', function (event) {
      event.stopPropagation();
      var shouldOpen = menu.hidden;
      menu.hidden = !shouldOpen;
      trigger.setAttribute('aria-expanded', String(shouldOpen));
      wrap.classList.toggle('is-open', shouldOpen);
    });
    menu.addEventListener('click', function (event) {
      var item = event.target.closest('[data-more-action]');
      if (!item) return;
      var action = item.getAttribute('data-more-action');
      closeMenu();
      var chosen = products.filter(function (row) { return selected.has(row.id); });
      if (!chosen.length) {
        toast(action === 'delete' ? '请先勾选需要删除的 SKU' : '请先勾选需要停用的 SKU');
        return;
      }
      if (action === 'disable' && chosen.every(function (r) { return r.enabled === false; })) {
        toast('所选 SKU 均已处于停用状态');
        return;
      }
      openBatchActionConfirm(action, chosen);
    });
    document.addEventListener('click', function (event) { if (!event.target.closest('.more-menu')) closeMenu(); });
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
