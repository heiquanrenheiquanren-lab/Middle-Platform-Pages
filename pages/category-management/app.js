(function () {
  'use strict';

  var MAX_LEVEL = 3;
  var CURRENT_USER = 'Admin';

  function nowText() {
    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
      pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  var catalog = ProductData.readCatalog();
  var state = {
    categories: catalog.categories,
    filters: { keyword: '', level: '' },
    colFilters: { 1: '', 2: '', 3: '' },
    miller: { l1: 'c-1', l2: 'c-1-1', l3: 'c-1-1-1', focusId: 'c-1-1-1' },
    editingId: null,
    batchNames: [''],
    pendingConfirm: null
  };
  /* ---------- 数据辅助 ---------- */
  function byId(id) {
    return state.categories.find(function (c) { return c.id === id; }) || null;
  }

  function getLevel(item) {
    var lv = 1;
    var cur = item;
    while (cur && cur.parentId) {
      lv += 1;
      cur = byId(cur.parentId);
    }
    return lv;
  }

  function getChildren(parentId) {
    return state.categories
      .filter(function (c) { return c.parentId === parentId; })
      .sort(function (a, b) { return (a.sort - b.sort) || a.name.localeCompare(b.name, 'zh-CN'); });
  }

  function getDescendants(id) {
    var res = [];
    var stack = getChildren(id).slice();
    while (stack.length) {
      var node = stack.shift();
      res.push(node);
      stack = stack.concat(getChildren(node.id));
    }
    return res;
  }

  function getSubtreeDepth(id) {
    var children = getChildren(id);
    if (!children.length) return 1;
    var maxChild = 0;
    children.forEach(function (ch) {
      maxChild = Math.max(maxChild, getSubtreeDepth(ch.id));
    });
    return 1 + maxChild;
  }

  function getPathNodes(id) {
    var path = [];
    var cur = byId(id);
    while (cur) {
      path.unshift(cur);
      cur = cur.parentId ? byId(cur.parentId) : null;
    }
    return path;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightText(text, kw) {
    var safe = escapeHtml(text);
    if (!kw) return safe;
    var escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(new RegExp('(' + escapedKw + ')', 'gi'), '<span class="search-hl">$1</span>');
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2400);
  }

  /* ---------- 筛选计算 ---------- */
  function computeFilterMatch() {
    var kw = state.filters.keyword.trim().toLowerCase();
    var lv = state.filters.level ? Number(state.filters.level) : 0;
    var hasFilter = Boolean(kw || lv);
    var matchedIds = new Set();
    var visibleIds = new Set();

    state.categories.forEach(function (cat) {
      var level = getLevel(cat);
      var okKw = !kw || cat.name.toLowerCase().indexOf(kw) >= 0 || cat.code.toLowerCase().indexOf(kw) >= 0;
      var okLv = !lv || level === lv;
      if (okKw && okLv) {
        matchedIds.add(cat.id);
        getPathNodes(cat.id).forEach(function (n) { visibleIds.add(n.id); });
      }
    });

    return { hasFilter: hasFilter, matchedIds: matchedIds, visibleIds: visibleIds, keyword: state.filters.keyword.trim() };
  }

  function selectCategoryPath(path) {
    state.miller = { l1: path[0].id, l2: path[1]?.id, l3: path[2]?.id, focusId: path[path.length - 1].id };
  }

  /* ---------- 三级分栏渲染（Cascader 级联选择器风格） ---------- */
  function renderMillerColumns() {
    var filterInfo = computeFilterMatch();

    // 仅在查询时定位首条命中路径，之后允许在同名结果的不同上级之间切换。
    if (filterInfo.hasFilter && filterInfo.matchedIds.size && !filterInfo.visibleIds.has(state.miller.focusId)) {
      var firstId = filterInfo.matchedIds.values().next().value;
      selectCategoryPath(getPathNodes(firstId));
    }

    function matchColFilter(item, lv) {
      var q = (state.colFilters[lv] || '').trim().toLowerCase();
      if (!q) return true;
      return item.name.toLowerCase().indexOf(q) >= 0 || item.code.toLowerCase().indexOf(q) >= 0;
    }

    var l1List = getChildren(null).filter(function (c) {
      return (!filterInfo.hasFilter || filterInfo.visibleIds.has(c.id)) && matchColFilter(c, 1);
    });
    if (!l1List.some(function (c) { return c.id === state.miller.l1; })) {
      state.miller.l1 = l1List.length ? l1List[0].id : null;
    }

    var l2List = state.miller.l1
      ? getChildren(state.miller.l1).filter(function (c) {
          return (!filterInfo.hasFilter || filterInfo.visibleIds.has(c.id)) && matchColFilter(c, 2);
        })
      : [];
    if (!l2List.some(function (c) { return c.id === state.miller.l2; })) {
      state.miller.l2 = l2List.length ? l2List[0].id : null;
    }

    var l3List = state.miller.l2
      ? getChildren(state.miller.l2).filter(function (c) {
          return (!filterInfo.hasFilter || filterInfo.visibleIds.has(c.id)) && matchColFilter(c, 3);
        })
      : [];
    if (!l3List.some(function (c) { return c.id === state.miller.l3; })) {
      state.miller.l3 = l3List.length ? l3List[0].id : null;
    }

    var validFocus = [state.miller.l1, state.miller.l2, state.miller.l3].indexOf(state.miller.focusId) >= 0;
    if (!validFocus) {
      state.miller.focusId = state.miller.l3 || state.miller.l2 || state.miller.l1 || null;
    }

    function renderCol(listEl, countEl, items, selectedId, level) {
      countEl.textContent = String(items.length);
      if (!items.length) {
        var emptyMsg = level === 1 ? '暂无一级类目' : (level === 2 ? '该一级下暂无二级类目' : '该二级下暂无三级类目');
        listEl.innerHTML = '<div class="miller-col-empty">' + emptyMsg + '</div>';
        return;
      }
      var colKw = (state.colFilters[level] || '').trim() || filterInfo.keyword;
      listEl.innerHTML = items.map(function (item) {
        var isSel = item.id === selectedId;
        var isMatch = filterInfo.hasFilter && filterInfo.matchedIds.has(item.id);
        var childLen = getChildren(item.id).length;
        var statText = level < 3 ? (childLen + ' 子类') : '';
        return (
          '<div class="miller-item' + (isSel ? ' is-selected' : '') + (isMatch ? ' is-match' : '') + '" data-miller-select="' + item.id + '" data-miller-lv="' + level + '">' +
            '<div class="miller-item-left">' +
              '<span class="miller-item-name" title="' + escapeHtml(item.name) + '">' + highlightText(item.name, colKw) + '</span>' +
            '</div>' +
            '<div class="miller-item-code">' +
              '<span class="miller-code-tag" title="类目码：' + escapeHtml(item.code) + '">' + highlightText(item.code, colKw) + '</span>' +
            '</div>' +
            '<div class="miller-item-right">' +
              (statText ? '<span class="miller-stat">' + statText + '</span>' : '') +
              '<button type="button" class="miller-quick-edit" data-edit-id="' + item.id + '">编辑</button>' +
              (level < 3 ? '<span class="miller-arrow">›</span>' : '') +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    renderCol(document.getElementById('millerList1'), document.getElementById('millerCount1'), l1List, state.miller.l1, 1);
    renderCol(document.getElementById('millerList2'), document.getElementById('millerCount2'), l2List, state.miller.l2, 2);
    renderCol(document.getElementById('millerList3'), document.getElementById('millerCount3'), l3List, state.miller.l3, 3);

    document.getElementById('millerAdd2').disabled = !state.miller.l1;
    document.getElementById('millerAdd3').disabled = !state.miller.l2;

    // 顶部级联面包屑（点击任意层级可把操作焦点切到该层级）
    var pathParts = [];
    [state.miller.l1, state.miller.l2, state.miller.l3].forEach(function (id, idx) {
      var n = id ? byId(id) : null;
      if (!n) return;
      var isFocus = n.id === state.miller.focusId;
      pathParts.push(
        '<button type="button" class="miller-path-node' + (isFocus ? ' is-focus' : '') + '" data-miller-focus="' + n.id + '">' +
          escapeHtml(n.name) + ' <small>' + escapeHtml(n.code) + '</small>' +
        '</button>'
      );
    });
    document.getElementById('millerPath').innerHTML = pathParts.length
      ? pathParts.join('<span class="miller-path-sep">›</span>')
      : '<span style="color:#909399">未选择类目</span>';

    // 右侧当前选中节点的快捷操作条
    var focusNode = state.miller.focusId ? byId(state.miller.focusId) : null;
    var actEl = document.getElementById('millerActiveActions');
    if (focusNode) {
      actEl.innerHTML =
        '<button type="button" class="ui-text-action" data-edit-id="' + focusNode.id + '">编辑</button>' +
        '<button type="button" class="ui-text-action ui-text-action--muted-danger" data-delete-id="' + focusNode.id + '">删除</button>';
    } else {
      actEl.innerHTML = '';
    }
  }

  function renderSummary() {
    var l1 = 0, l2 = 0, l3 = 0;
    state.categories.forEach(function (c) {
      var lv = getLevel(c);
      if (lv === 1) l1 += 1;
      else if (lv === 2) l2 += 1;
      else l3 += 1;
    });
    document.getElementById('categorySummary').textContent =
      '共 ' + state.categories.length + ' 个类目（一级 ' + l1 + ' / 二级 ' + l2 + ' / 三级 ' + l3 + '）';
  }

  function renderAll() {
    renderMillerColumns();
    renderSummary();
    if (typeof updateSubnavCounts === 'function') updateSubnavCounts();
  }

  /* ---------- 类目新增 / 编辑弹窗 ---------- */
  function populateParentOptions(excludeId, maxAllowedParentLevel) {
    var select = document.getElementById('parentSelect');
    var blocked = new Set();
    if (excludeId) {
      blocked.add(excludeId);
      getDescendants(excludeId).forEach(function (d) { blocked.add(d.id); });
    }
    var opts = ['<option value="">无（作为一级类目）</option>'];
    getChildren(null).forEach(function (l1) {
      if (blocked.has(l1.id)) return;
      if (maxAllowedParentLevel >= 1) {
        opts.push('<option value="' + l1.id + '">[一级] ' + escapeHtml(l1.name) + ' (' + escapeHtml(l1.code) + ')</option>');
      }
      if (maxAllowedParentLevel >= 2) {
        getChildren(l1.id).forEach(function (l2) {
          if (blocked.has(l2.id)) return;
          opts.push('<option value="' + l2.id + '">　└ [二级] ' + escapeHtml(l1.name) + ' / ' + escapeHtml(l2.name) + ' (' + escapeHtml(l2.code) + ')</option>');
        });
      }
    });
    select.innerHTML = opts.join('');
  }

  function computeBatchCategoryCodes(parentId, count) {
    return Array.from({ length: count }, function (_, index) {
      return ProductData.nextCategoryCode(catalog, parentId, index);
    });
  }

  function renderCategoryBatchRows(focusIndex) {
    var parentId = document.getElementById('parentSelect').value || null;
    var rowsEl = document.getElementById('categoryBatchRows');
    var countEl = document.getElementById('categoryBatchCountHint');
    var codes = computeBatchCategoryCodes(parentId, state.batchNames.length);
    var canRemove = state.batchNames.length > 1;

    rowsEl.innerHTML = state.batchNames.map(function (name, idx) {
      return '<div class="dict-batch-row" data-cat-batch-row="' + idx + '">' +
        '<span class="dict-batch-idx">' + (idx + 1) + '</span>' +
        '<input type="text" maxlength="40" data-cat-batch-idx="' + idx + '" value="' + escapeHtml(name) + '" placeholder="请输入类目名称（同父级下不可重复）">' +
        '<input type="text" class="code-input" value="' + escapeHtml(codes[idx]) + '" readonly tabindex="-1">' +
        '<button type="button" class="dict-batch-remove-btn" data-cat-batch-remove="' + idx + '" title="删除该行" aria-label="删除第 ' + (idx + 1) + ' 行"' + (canRemove ? '' : ' disabled') + '>×</button>' +
      '</div>';
    }).join('');

    if (countEl) {
      countEl.textContent = '共 ' + state.batchNames.length + ' 条待保存';
    }

    if (typeof focusIndex === 'number') {
      var targetInput = rowsEl.querySelector('[data-cat-batch-idx="' + focusIndex + '"]');
      if (targetInput) {
        targetInput.scrollIntoView({ block: 'nearest' });
        targetInput.focus();
      }
    }
  }

  function categoryCodePreview() {
    var item = byId(state.editingId);
    var parentId = document.getElementById('parentSelect').value || null;
    if (!item) {
      renderCategoryBatchRows();
      return;
    }
    document.getElementById('codeInput').value = item.parentId === parentId
      ? item.code : ProductData.nextCategoryCode(catalog, parentId);
  }

  // 产品引用包含从一级到所选类目的完整路径，移动上级也会影响下级产品。
  function configureCategoryParent(item, parentId, inUse) {
    var parent = document.getElementById('parentSelect');
    var help = document.getElementById('parentHelpText');
    parent.disabled = !item || inUse || parent.options.length === 1;
    parent.value = parentId || '';
    help.hidden = !item || (!inUse && parent.options.length === 1);
    help.textContent = inUse
      ? '该类目或其下级已被产品引用，仅可修改类目名称。'
      : '更换上级后，类目码按新上级的顺序自动分配。';
  }

  function openCategoryModal(level, id) {
    var item = id ? byId(id) : null;
    state.editingId = id || null;
    var name = document.getElementById('nameInput');
    document.getElementById('categoryModalTitle').textContent = item
      ? '编辑类目｜' + item.name : '新增' + '一二三'[level - 1] + '级类目';
    populateParentOptions(id, item ? MAX_LEVEL - getSubtreeDepth(id) : level - 1);
    var parentId = item ? item.parentId : (level === 1 ? null : state.miller['l' + (level - 1)]);
    configureCategoryParent(item, parentId, item && ProductData.inUse('category', item.id));
    document.getElementById('formError').textContent = '';

    var singleWrap = document.getElementById('categorySingleFields');
    var batchWrap = document.getElementById('categoryBatchFields');
    var countEl = document.getElementById('categoryBatchCountHint');

    if (!item) {
      singleWrap.hidden = true;
      batchWrap.hidden = false;
      if (countEl) countEl.hidden = false;
      state.batchNames = [''];
      renderCategoryBatchRows();
      document.getElementById('categoryModalMask').hidden = false;
      setTimeout(function () {
        var first = document.querySelector('#categoryBatchRows [data-cat-batch-idx="0"]');
        if (first) first.focus();
      }, 20);
    } else {
      singleWrap.hidden = false;
      batchWrap.hidden = true;
      if (countEl) countEl.hidden = true;
      name.value = item.name;
      categoryCodePreview();
      document.getElementById('categoryModalMask').hidden = false;
      name.focus();
    }
  }

  function closeCategoryModal() {
    document.getElementById('categoryModalMask').hidden = true;
  }

  function saveCategoryForm() {
    var parentId = document.getElementById('parentSelect').value || null;
    var errEl = document.getElementById('formError');
    errEl.textContent = '';
    var target = byId(state.editingId);
    var ts = nowText();

    if (!target) {
      var rowsEl = document.getElementById('categoryBatchRows');
      rowsEl.querySelectorAll('input.is-error').forEach(function (el) { el.classList.remove('is-error'); });
      var parentLevel = parentId ? getLevel(byId(parentId)) : 0;
      if (parentLevel + 1 > MAX_LEVEL) {
        errEl.textContent = '类目层级超过 3 级上限，请重新选择上级类目';
        return;
      }
      var siblings = getChildren(parentId);
      var codes = computeBatchCategoryCodes(parentId, state.batchNames.length);
      var multi = state.batchNames.length > 1;
      var seenNames = new Set();
      var parsed = [];

      function failCatRow(idx, msg) {
        errEl.textContent = (multi ? '第 ' + (idx + 1) + ' 行：' : '') + msg;
        var bad = rowsEl.querySelector('[data-cat-batch-idx="' + idx + '"]');
        if (bad) {
          bad.classList.add('is-error');
          bad.scrollIntoView({ block: 'nearest' });
          bad.focus();
        }
      }

      for (var i = 0; i < state.batchNames.length; i++) {
        var rowName = String(state.batchNames[i] || '').trim();
        var rowCode = codes[i];
        if (!rowName) { failCatRow(i, '请输入类目名称'); return; }
        if (seenNames.has(rowName)) { failCatRow(i, '类目名称「' + rowName + '」在本次新增中重复'); return; }
        if (siblings.some(function (c) { return c.name === rowName; })) {
          failCatRow(i, '同一上级下已存在相同类目名称「' + rowName + '」');
          return;
        }
        var codeErr = ProductData.categoryCodeError(state.categories, parentId, rowCode, null);
        if (codeErr) { failCatRow(i, codeErr); return; }
        seenNames.add(rowName);
        parsed.push({ name: rowName, code: rowCode });
      }

      var baseTime = Date.now();
      var nextSort = siblings.length ? siblings[siblings.length - 1].sort + 10 : 10;
      var lastNode = null;
      var logLabels = [];
      parsed.forEach(function (entry, idx) {
        var created = {
          id: 'c-new-' + (baseTime + idx),
          parentId: parentId,
          name: entry.name,
          code: entry.code,
          sort: nextSort + idx * 10,
          updatedBy: CURRENT_USER,
          updatedAt: ts,
          logs: []
        };
        state.categories.push(created);
        lastNode = created;
        var pNodes = getPathNodes(created.id);
        logLabels.push('「' + pNodes.map(function (n) { return n.name; }).join(' / ') + '（' + entry.code + '）」');
      });

      var logText = parsed.length === 1
        ? ('新增类目' + logLabels[0])
        : ('批量新增 ' + parsed.length + ' 个类目：' + logLabels.join('、'));
      pushDimensionLog('category', '新增', logText, CURRENT_USER, ts);

      selectCategoryPath(getPathNodes(lastNode.id));
      var res = computeFilterMatch();
      if (!res.visibleIds.has(lastNode.id) || Object.values(state.colFilters).some(Boolean)) {
        clearCategoryFilters();
      }
      renderAll();
      closeCategoryModal();
      var selEl = document.querySelector('[data-miller-select="' + lastNode.id + '"]');
      if (selEl) selEl.scrollIntoView({ block: 'nearest' });
      showToast(parsed.length === 1
        ? ('已新增类目「' + parsed[0].name + '」')
        : ('已新增 ' + parsed.length + ' 个类目'));
      return;
    }

    if (target.parentId !== parentId && ProductData.inUse('category', target.id)) {
      configureCategoryParent(target, target.parentId, true);
      categoryCodePreview();
      errEl.textContent = '无法调整上级类目，已恢复原路径和类目码。';
      return;
    }
    var name = document.getElementById('nameInput').value.trim();
    categoryCodePreview();
    var code = document.getElementById('codeInput').value;
    if (!name) { errEl.textContent = '请输入类目名称'; return; }
    var invalid = ProductData.categoryCodeError(state.categories, parentId, code, state.editingId);
    if (invalid) { errEl.textContent = invalid; return; }
    var editParentLevel = parentId ? getLevel(byId(parentId)) : 0;
    if (editParentLevel + getSubtreeDepth(target.id) > MAX_LEVEL) {
      errEl.textContent = '调整后类目层级超过 3 级上限，请重新选择上级类目';
      return;
    }
    var editSiblings = getChildren(parentId);
    if (editSiblings.some(function (c) { return c.id !== state.editingId && c.name === name; })) {
      errEl.textContent = '同一上级下已存在相同类目名称「' + name + '」';
      return;
    }

    var diffs = [];
    if (target.parentId !== parentId) diffs.push('上级类目：' + (target.parentId ? byId(target.parentId).name : '无') + ' → ' + (parentId ? byId(parentId).name : '无'));
    if (target.name !== name) diffs.push('类目名称：' + target.name + ' → ' + name);
    if (target.code !== code) diffs.push('类目码：' + target.code + ' → ' + code);
    if (!diffs.length) { closeCategoryModal(); return; }

    if (parentId !== target.parentId) {
      target.sort = editSiblings.length ? editSiblings[editSiblings.length - 1].sort + 10 : 10;
    }
    Object.assign(target, { parentId: parentId, name: name, code: code, updatedBy: CURRENT_USER, updatedAt: ts });
    var path = getPathNodes(target.id);
    var label = path.map(function (node) { return node.name; }).join(' / ');
    pushDimensionLog('category', '编辑', '编辑类目「' + label + '（' + code + '）」：' + diffs.join('；'), CURRENT_USER, ts);
    selectCategoryPath(path);
    var result = computeFilterMatch();
    if (!result.visibleIds.has(target.id) || Object.values(state.colFilters).some(Boolean)) {
      clearCategoryFilters();
    }
    renderAll();
    closeCategoryModal();
    var editEl = document.querySelector('[data-miller-select="' + target.id + '"]');
    if (editEl) editEl.scrollIntoView({ block: 'nearest' });
    showToast('已保存类目「' + name + '」');
  }

  /* ---------- 删除二次确认 ---------- */
  function openConfirm(title, message, okText, isDanger, onConfirm) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    var okBtn = document.getElementById('confirmOk');
    okBtn.textContent = okText;
    okBtn.className = 'ui-button ' + (isDanger ? 'ui-button--danger' : 'ui-button--primary');
    state.pendingConfirm = onConfirm;
    document.getElementById('confirmModalMask').hidden = false;
  }

  function closeConfirm() {
    document.getElementById('confirmModalMask').hidden = true;
    state.pendingConfirm = null;
  }

  // 打开确认框和最终删除时均查当前引用，涵盖未审核的已保存草稿。
  function confirmUnused(tab, id, title, message, remove) {
    function blocked() {
      if (!ProductData.inUse(tab, id)) return false;
      showToast(id ? '该属性值已被产品引用，无法删除' : '该属性下存在已被产品引用的属性值，无法删除');
      return true;
    }
    if (blocked()) return;
    openConfirm(title, message, '确认删除', true, function () {
      if (blocked()) return;
      if (ProductData.readCatalog().revision !== catalog.revision) {
        showToast('属性数据已变化，请刷新后重试');
        return;
      }
      remove();
    });
  }

  function handleDelete(id) {
    var node = byId(id);
    if (!node) return;
    var children = getChildren(id);
    if (children.length > 0) {
      showToast('类目「' + node.name + '」下存在 ' + children.length + ' 个子类目，不可删除，请先迁移或删除子类目');
      return;
    }
    confirmUnused('category', id, '删除类目', '确认删除类目「' + node.name + '（' + node.code + '）」吗？删除后不可恢复，类目码不再分配。', function () {
      state.categories = state.categories.filter(function (c) { return c.id !== id; });
      pushDimensionLog('category', '删除', '删除类目「' + node.name + '（' + node.code + '）」', CURRENT_USER, nowText());
      renderAll();
      showToast('已删除类目「' + node.name + '」');
    });
  }

  function clearCategoryFilters() {
    document.getElementById('keywordInput').value = '';
    document.getElementById('levelFilter').value = '';
    ['colFilter1', 'colFilter2', 'colFilter3'].forEach(function (fid, idx) {
      var el = document.getElementById(fid);
      if (el) el.value = '';
      state.colFilters[idx + 1] = '';
    });
    state.filters = { keyword: '', level: '' };
  }

  function bindEvents() {
    document.getElementById('parentSelect').addEventListener('change', categoryCodePreview);
    document.getElementById('categoryModalClose').addEventListener('click', closeCategoryModal);
    document.getElementById('categoryModalCancel').addEventListener('click', closeCategoryModal);
    document.getElementById('categoryModalMask').addEventListener('click', function (event) {
      if (event.target === this) closeCategoryModal();
    });
    document.getElementById('categoryForm').addEventListener('submit', function (event) {
      event.preventDefault();
      saveCategoryForm();
    });
    document.getElementById('categoryBatchAddRowBtn').addEventListener('click', function () {
      state.batchNames.push('');
      renderCategoryBatchRows(state.batchNames.length - 1);
    });
    document.getElementById('categoryBatchRows').addEventListener('input', function (e) {
      var input = e.target.closest('[data-cat-batch-idx]');
      if (!input) return;
      var idx = Number(input.getAttribute('data-cat-batch-idx'));
      state.batchNames[idx] = input.value;
      input.classList.remove('is-error');
    });
    document.getElementById('categoryBatchRows').addEventListener('click', function (e) {
      var rmBtn = e.target.closest('[data-cat-batch-remove]');
      if (!rmBtn || rmBtn.disabled || state.batchNames.length <= 1) return;
      var idx = Number(rmBtn.getAttribute('data-cat-batch-remove'));
      state.batchNames.splice(idx, 1);
      renderCategoryBatchRows(Math.min(idx, state.batchNames.length - 1));
    });
    document.getElementById('dictCodeInput').addEventListener('input', function () {
      this.value = this.value.toUpperCase();
    });
    document.getElementById('searchButton').addEventListener('click', function () {
      state.filters.keyword = document.getElementById('keywordInput').value;
      state.filters.level = document.getElementById('levelFilter').value;
      state.miller.focusId = null;
      renderAll();
    });

    document.getElementById('keywordInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('searchButton').click();
    });

    document.getElementById('resetButton').addEventListener('click', function () {
      clearCategoryFilters();
      renderAll();
    });

    [1, 2, 3].forEach(function (lv) {
      var input = document.getElementById('colFilter' + lv);
      if (!input) return;
      input.addEventListener('input', function () {
        state.colFilters[lv] = input.value;
        renderMillerColumns();
      });
    });

    // 三级分栏事件委托
    document.getElementById('millerColumnsView').addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-edit-id]');
      if (editBtn) { e.stopPropagation(); openCategoryModal(null, editBtn.getAttribute('data-edit-id')); return; }
      var delBtn = e.target.closest('[data-delete-id]');
      if (delBtn) { e.stopPropagation(); handleDelete(delBtn.getAttribute('data-delete-id')); return; }
      var addBtn = e.target.closest('[data-miller-add]');
      if (addBtn) {
        openCategoryModal(Number(addBtn.getAttribute('data-miller-add')));
        return;
      }

      var focusBtn = e.target.closest('[data-miller-focus]');
      if (focusBtn) {
        state.miller.focusId = focusBtn.getAttribute('data-miller-focus');
        renderMillerColumns();
        return;
      }

      var item = e.target.closest('[data-miller-select]');
      if (item) {
        var selId = item.getAttribute('data-miller-select');
        var selLv = Number(item.getAttribute('data-miller-lv'));
        state.miller.focusId = selId;
        if (selLv === 1) { state.miller.l1 = selId; state.miller.l2 = null; state.miller.l3 = null; }
        else if (selLv === 2) { state.miller.l2 = selId; state.miller.l3 = null; }
        else if (selLv === 3) { state.miller.l3 = selId; }
        renderMillerColumns();
      }
    });

    // 确认弹窗按钮
    document.getElementById('confirmClose').addEventListener('click', closeConfirm);
    document.getElementById('confirmCancel').addEventListener('click', closeConfirm);
    document.getElementById('confirmOk').addEventListener('click', function () {
      var fn = state.pendingConfirm;
      closeConfirm();
      if (typeof fn === 'function') fn();
    });

    // 日志弹窗按钮
    document.getElementById('logModalClose').addEventListener('click', function () {
      document.getElementById('logModalMask').hidden = true;
    });
    document.getElementById('logModalMask').addEventListener('click', function (e) {
      if (e.target === this) this.hidden = true;
    });
  }

  /* ================================================================
     属性管理扩展：左侧竖向导航（类目 / 品牌 / 颜色 / 尺码）与字典 CRUD
     ================================================================ */
  var DICT_META = {
    brand: {
      label: '品牌',
      nameLabel: '属性值',
      codeLabel: '品牌编码',
      hasCode: true,
      hasEn: true,
      codeMaxLen: 3,
      codePlaceholder: '1～3 位大写字母（推荐 2 位）',
      searchPlaceholder: '属性值 / 英文名 / 品牌编码',
      addLabel: '+ 新增品牌',
      hint: '参与 SPU 与组合 SKU 编码（1～3 位大写字母，推荐 2 位）'
    },
    color: {
      label: '颜色',
      nameLabel: '属性值',
      hasCode: false,
      hasEn: false,
      searchPlaceholder: '搜索属性值',
      addLabel: '+ 新增属性值',
      hint: ''
    },
    size: {
      label: '尺码',
      nameLabel: '属性值',
      hasCode: false,
      hasEn: false,
      searchPlaceholder: '搜索属性值',
      addLabel: '+ 新增属性值',
      hint: ''
    },
    country: {
      label: '国家',
      nameLabel: '属性值',
      codeLabel: '国家编码',
      hasCode: true,
      hasEn: true,
      codeMaxLen: 2,
      codePlaceholder: '2 位大写字母，如 US',
      searchPlaceholder: '属性值 / 英文名 / 国家编码',
      addLabel: '+ 新增国家',
      hint: '参与单品与组合 SKU 国家位编码（固定 2 位大写字母）'
    },
    unit: {
      label: '单位',
      nameLabel: '属性值',
      hasCode: false,
      hasEn: false,
      searchPlaceholder: '搜索属性值',
      addLabel: '+ 新增属性值',
      hint: ''
    }
  };

  var dictState = {
    activeTab: 'category',
    filters: { keyword: '' },
    modalMode: 'create',
    editingId: null,
    inlineEditingId: null,
    inlineEditingValue: '',
    inlineEditingError: '',
    batchRows: [],
    data: catalog.data,
    specAttrs: catalog.specAttrs,
    builtinSpecCategories: Object.assign({ unit: ['ALL'], color: ['ALL'], size: ['ALL'] }, catalog.builtinSpecCategories || {}),
    specModalMode: 'create',
    editingSpecId: null,
    specCas: { open: false, selected: [], focusL1: null, focusL2: null },
    navKeyword: ''
  };

  function isBuiltinSpec(tabKey) {
    return tabKey === 'unit' || tabKey === 'color' || tabKey === 'size';
  }

  function findSpecAttr(id) {
    return (dictState.specAttrs || []).find(function (s) { return s.id === id; }) || null;
  }

  function getSpecConfig(tabKey) {
    if (isBuiltinSpec(tabKey)) {
      var bm = DICT_META[tabKey];
      var cats = dictState.builtinSpecCategories[tabKey];
      return {
        id: tabKey,
        name: bm ? bm.label : tabKey,
        categories: Array.isArray(cats) && cats.length ? cats : ['ALL'],
        isBuiltin: true
      };
    }
    var spec = findSpecAttr(tabKey);
    if (!spec) return null;
    return {
      id: spec.id,
      name: spec.name,
      categories: Array.isArray(spec.categories) && spec.categories.length ? spec.categories : ['ALL'],
      isBuiltin: false,
      ref: spec
    };
  }

  function getTabMeta(tabKey) {
    if (DICT_META[tabKey]) return DICT_META[tabKey];
    var spec = findSpecAttr(tabKey);
    if (!spec) return null;
    return {
      isSpec: true,
      spec: spec,
      label: spec.name,
      nameLabel: '属性值',
      hasCode: false,
      hasEn: false,
      searchPlaceholder: '搜索属性值',
      addLabel: '+ 新增属性值',
      hint: ''
    };
  }

  function isInlineEditableTab(tabKey, meta) {
    var m = meta || getTabMeta(tabKey);
    return Boolean(m && !m.hasCode && !m.hasEn);
  }

  function clearDictInlineEditState() {
    dictState.inlineEditingId = null;
    dictState.inlineEditingValue = '';
    dictState.inlineEditingError = '';
  }

  function renderSpecNavList() {
    var container = document.getElementById('specAttrNavList');
    if (!container) return;
    var sorted = dictState.specAttrs.slice().sort(function (a, b) { return a.sort - b.sort; });
    container.innerHTML = sorted.map(function (spec) {
      var isAct = dictState.activeTab === spec.id;
      var cnt = (dictState.data[spec.id] || []).length;
      return '<button class="attr-tab' + (isAct ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (isAct ? 'true' : 'false') + '" data-attr-tab="' + escapeHtml(spec.id) + '" data-attr-name="' + escapeHtml(spec.name) + '" title="' + escapeHtml(spec.name) + '">' +
        '<span class="attr-tab-icon" aria-hidden="true">' +
          '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5h10M3 8h7M3 11.5h10"/><circle cx="12" cy="8" r="1.2" fill="currentColor" stroke="none"/></svg>' +
        '</span>' +
        '<span class="attr-tab-label">' + escapeHtml(spec.name) + '</span>' +
        '<span class="attr-tab-count">' + cnt + '</span>' +
      '</button>';
    }).join('');
    applyNavSearchFilter();
  }

  function applyNavSearchFilter() {
    var kw = (dictState.navKeyword || '').trim().toLowerCase();
    var anyVisible = false;
    document.querySelectorAll('.attr-nav-group').forEach(function (groupEl) {
      var groupVisible = false;
      groupEl.querySelectorAll('[data-attr-tab]').forEach(function (btn) {
        var name = (btn.getAttribute('data-attr-name') || btn.textContent || '').toLowerCase();
        var match = !kw || name.indexOf(kw) !== -1;
        btn.hidden = !match;
        if (match) { groupVisible = true; anyVisible = true; }
      });
      groupEl.hidden = !groupVisible;
    });
    var emptyEl = document.getElementById('attrNavEmpty');
    if (emptyEl) emptyEl.hidden = anyVisible;
  }

  function updateSubnavCounts() {
    var map = {
      tabCountCategory: state.categories.length,
      tabCountBrand: dictState.data.brand.length,
      tabCountColor: dictState.data.color.length,
      tabCountSize: dictState.data.size.length,
      tabCountCountry: dictState.data.country.length,
      tabCountUnit: dictState.data.unit.length
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = String(map[id]);
    });
    renderSpecNavList();
  }

  function switchAttrTab(tabKey) {
    dictState.activeTab = tabKey;
    document.querySelectorAll('[data-attr-tab]').forEach(function (btn) {
      var isAct = btn.getAttribute('data-attr-tab') === tabKey;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    var isCat = tabKey === 'category';
    clearDictInlineEditState();
    document.getElementById('categoryPanel').hidden = !isCat;
    document.getElementById('dictPanel').hidden = isCat;

    if (!isCat) {
      dictState.filters = { keyword: '' };
      document.getElementById('dictKeywordInput').value = '';
      var tableWrap = document.querySelector('#dictPanel .table-wrap');
      if (tableWrap) tableWrap.scrollLeft = 0;
      renderDictPanel();
    }
  }

  function getFilteredDictItems(tabKey) {
    var meta = getTabMeta(tabKey) || {};
    var kw = dictState.filters.keyword.trim().toLowerCase();
    return (dictState.data[tabKey] || []).filter(function (item) {
      if (kw) {
        var parts = [item.name || ''];
        if (meta.hasEn && item.enName) parts.push(item.enName);
        if (meta.hasCode && item.code) parts.push(item.code);
        if (parts.join(' ').toLowerCase().indexOf(kw) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      return a.sort - b.sort || (a.code || '').localeCompare(b.code || '');
    });
  }

  function renderDictPanel() {
    var tabKey = dictState.activeTab;
    var meta = getTabMeta(tabKey);
    if (!meta) return;

    var specInline = document.getElementById('specMetaInline');
    if (specInline) {
      var specCfg = getSpecConfig(tabKey);
      if (specCfg) {
        specInline.hidden = false;
        var delSpecBtn = document.getElementById('deleteSpecAttrBtn');
        if (delSpecBtn) delSpecBtn.hidden = Boolean(specCfg.isBuiltin);
        var catsEl = document.getElementById('specMetaCategories');
        var cats = specCfg.categories || [];
        if (cats.indexOf('ALL') !== -1) {
          catsEl.innerHTML = '<span class="spec-cat-pill spec-cat-pill--all">全部类目</span>';
        } else {
          var maxShow = 2;
          var visible = cats.slice(0, maxShow).map(function (c) {
            return '<span class="spec-cat-pill" title="' + escapeHtml(c) + '">' + escapeHtml(c) + '</span>';
          });
          if (cats.length > maxShow) {
            visible.push('<span class="spec-cat-pill spec-cat-pill--more" title="' + escapeHtml(cats.join('、')) + '">+' + (cats.length - maxShow) + '</span>');
          }
          catsEl.innerHTML = visible.join('');
        }
      } else {
        specInline.hidden = true;
      }
    }

    document.getElementById('dictKeywordInput').placeholder = meta.searchPlaceholder;
    document.getElementById('dictAddButton').textContent = meta.addLabel;
    var hintEl = document.getElementById('dictHeaderHint');
    hintEl.textContent = meta.hint || '';
    hintEl.hidden = !meta.hint;

    var thead = document.getElementById('dictTableHead');
    var headCols = ['<th style="width:64px">序号</th>', '<th>' + meta.nameLabel + '</th>'];
    if (meta.hasEn) headCols.push('<th style="width:180px">英文名</th>');
    if (meta.hasCode) headCols.push('<th style="width:120px">' + meta.codeLabel + '</th>');
    headCols.push('<th style="width:190px">更新人 / 更新时间</th>');
    headCols.push('<th style="width:120px">操作</th>');
    thead.innerHTML = '<tr>' + headCols.join('') + '</tr>';

    var list = getFilteredDictItems(tabKey);
    var tbody = document.getElementById('dictTableBody');
    var emptyEl = document.getElementById('dictEmptyState');

    if (!list.length) {
      tbody.innerHTML = '';
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      var inlineMode = isInlineEditableTab(tabKey, meta);
      tbody.innerHTML = list.map(function (item, index) {
        var isRowEditing = inlineMode && dictState.inlineEditingId === item.id;
        var nameCell = isRowEditing
          ? ('<div class="dict-inline-edit">' +
              '<input id="dictInlineEditInput" class="dict-inline-input' + (dictState.inlineEditingError ? ' is-invalid' : '') + '" type="text" maxlength="40" value="' + escapeHtml(dictState.inlineEditingValue) + '" placeholder="请输入属性值" aria-label="编辑属性值">' +
              '<span class="dict-inline-err"' + (dictState.inlineEditingError ? '' : ' hidden') + '>' + escapeHtml(dictState.inlineEditingError) + '</span>' +
            '</div>')
          : ('<span class="dict-name-cell"><span>' + escapeHtml(item.name) + '</span></span>');
        var cells = ['<td>' + (index + 1) + '</td>', '<td>' + nameCell + '</td>'];
        if (meta.hasEn) cells.push('<td>' + (item.enName ? escapeHtml(item.enName) : '<span class="sku-zero">-</span>') + '</td>');
        if (meta.hasCode) cells.push('<td><span class="code-badge">' + escapeHtml(item.code) + '</span></td>');
        cells.push('<td><div class="updated-cell"><b>' + escapeHtml(item.updatedBy) + '</b><small>' + escapeHtml(item.updatedAt) + '</small></div></td>');
        cells.push(isRowEditing
          ? ('<td class="op-cell">' +
              '<button type="button" class="ui-text-action" data-dict-inline-save="' + item.id + '">保存</button>' +
              '<button type="button" class="ui-text-action ui-text-action--muted" data-dict-inline-cancel="1">取消</button>' +
            '</td>')
          : ('<td class="op-cell">' +
              '<button type="button" class="ui-text-action" data-dict-edit="' + item.id + '">编辑</button>' +
              '<button type="button" class="ui-text-action ui-text-action--muted-danger" data-dict-delete="' + item.id + '">删除</button>' +
            '</td>'));
        return '<tr' + (isRowEditing ? ' class="is-inline-editing"' : '') + '>' + cells.join('') + '</tr>';
      }).join('');
    }

    var all = dictState.data[tabKey] || [];
    document.getElementById('dictSummary').textContent =
      '共 ' + all.length + ' 条' + meta.label +
      (list.length !== all.length ? ' · 当前命中 ' + list.length + ' 条' : '');
    updateSubnavCounts();
  }

  function findDictItem(tabKey, id) {
    return (dictState.data[tabKey] || []).find(function (i) { return i.id === id; }) || null;
  }

  function renderDictBatchRows(focusIndex) {
    var tabKey = dictState.activeTab;
    var meta = getTabMeta(tabKey);
    if (!meta) return;
    var isMultiCol = Boolean(meta.hasEn || meta.hasCode);
    var batchWrap = document.getElementById('dictBatchFields');
    var headerEl = document.getElementById('dictBatchHeader');
    var rowsEl = document.getElementById('dictBatchRows');
    var countEl = document.getElementById('dictBatchCountHint');

    batchWrap.classList.toggle('is-multi-col', isMultiCol);
    headerEl.innerHTML = isMultiCol
      ? '<span></span><span><i class="req">*</i>属性值</span><span>英文名（选填）</span><span><i class="req">*</i>' + escapeHtml(meta.codeLabel) + '</span><span></span>'
      : '<span></span><span><i class="req">*</i>属性值</span><span></span>';

    var canRemove = dictState.batchRows.length > 1;
    var maxLen = meta.codeMaxLen || 3;
    var codePh = meta.codePlaceholder || '大写字母';
    var enPh = tabKey === 'brand' ? '如 ARCCAPTAIN' : '如 United States';

    rowsEl.innerHTML = dictState.batchRows.map(function (row, idx) {
      var cols = [
        '<span class="dict-batch-idx">' + (idx + 1) + '</span>',
        '<input type="text" maxlength="40" data-batch-idx="' + idx + '" data-batch-field="name" value="' + escapeHtml(row.name) + '" placeholder="请输入属性值">'
      ];
      if (isMultiCol) {
        cols.push('<input type="text" maxlength="50" data-batch-idx="' + idx + '" data-batch-field="enName" value="' + escapeHtml(row.enName) + '" placeholder="' + enPh + '">');
        cols.push('<input type="text" class="code-input" maxlength="' + maxLen + '" data-batch-idx="' + idx + '" data-batch-field="code" value="' + escapeHtml(row.code) + '" placeholder="' + codePh + '">');
      }
      cols.push('<button type="button" class="dict-batch-remove-btn" data-batch-remove="' + idx + '" title="删除该行" aria-label="删除第 ' + (idx + 1) + ' 行"' + (canRemove ? '' : ' disabled') + '>×</button>');
      return '<div class="dict-batch-row" data-batch-row="' + idx + '">' + cols.join('') + '</div>';
    }).join('');

    if (countEl) {
      countEl.textContent = '共 ' + dictState.batchRows.length + ' 条待保存';
    }

    if (typeof focusIndex === 'number') {
      var targetInput = rowsEl.querySelector('[data-batch-idx="' + focusIndex + '"][data-batch-field="name"]');
      if (targetInput) {
        targetInput.scrollIntoView({ block: 'nearest' });
        targetInput.focus();
      }
    }
  }

  function startDictInlineEdit(id) {
    var tabKey = dictState.activeTab;
    var item = findDictItem(tabKey, id);
    if (!item) return;
    dictState.inlineEditingId = id;
    dictState.inlineEditingValue = item.name;
    dictState.inlineEditingError = '';
    renderDictPanel();
    var input = document.getElementById('dictInlineEditInput');
    if (input) {
      input.focus();
      input.select();
    }
  }

  function cancelDictInlineEdit() {
    if (!dictState.inlineEditingId) return;
    clearDictInlineEditState();
    renderDictPanel();
  }

  function showInlineEditError(msg) {
    dictState.inlineEditingError = msg;
    var input = document.getElementById('dictInlineEditInput');
    if (input) {
      input.classList.add('is-invalid');
      input.focus();
    }
    var errEl = document.querySelector('#dictTableBody .dict-inline-err');
    if (errEl) {
      errEl.textContent = msg;
      errEl.hidden = false;
    }
  }

  function saveDictInlineEdit() {
    var tabKey = dictState.activeTab;
    var meta = getTabMeta(tabKey);
    var id = dictState.inlineEditingId;
    if (!meta || !id) return;
    var item = findDictItem(tabKey, id);
    if (!item) { cancelDictInlineEdit(); return; }

    var input = document.getElementById('dictInlineEditInput');
    var nextName = (input ? input.value : dictState.inlineEditingValue).trim();
    dictState.inlineEditingValue = nextName;

    if (!nextName) { showInlineEditError('请输入属性值'); return; }
    var list = dictState.data[tabKey] || [];
    var dup = list.find(function (i) { return i.id !== id && i.name === nextName; });
    if (dup) { showInlineEditError('属性值「' + nextName + '」已存在'); return; }

    if (nextName === item.name) {
      cancelDictInlineEdit();
      return;
    }

    var oldName = item.name;
    var ts = nowText();
    item.name = nextName;
    item.updatedBy = CURRENT_USER;
    item.updatedAt = ts;
    pushDimensionLog(tabKey, '编辑', '编辑「' + nextName + '」：属性值：' + oldName + ' → ' + nextName, CURRENT_USER, ts);
    clearDictInlineEditState();
    renderDictPanel();
    showToast('已保存' + meta.label + '「' + nextName + '」');
  }

  function openDictModal(mode, id) {
    var tabKey = dictState.activeTab;
    var meta = getTabMeta(tabKey);
    if (!meta) return;
    clearDictInlineEditState();

    dictState.modalMode = mode;
    dictState.editingId = id || null;
    document.getElementById('dictModalTitle').textContent = mode === 'create' ? '新增' + meta.label : '编辑' + meta.label;
    var subEl = document.getElementById('dictModalSubtitle');
    if (subEl) {
      if (mode === 'create') {
        subEl.textContent = meta.hint
          ? (meta.hint + '；可点击“+”一次添加多条')
          : '可点击“+”一次添加多条属性值，保存后实时生效';
      } else {
        subEl.textContent = meta.hint || '保存后实时生效并写入操作日志';
      }
    }
    document.getElementById('dictFormError').textContent = '';

    var dialogEl = document.getElementById('dictModalDialog');
    var singleWrap = document.getElementById('dictSingleFields');
    var batchWrap = document.getElementById('dictBatchFields');
    var countEl = document.getElementById('dictBatchCountHint');

    if (mode === 'create') {
      var isMultiCol = Boolean(meta.hasEn || meta.hasCode);
      dialogEl.classList.toggle('is-batch-wide', isMultiCol);
      singleWrap.hidden = true;
      batchWrap.hidden = false;
      if (countEl) countEl.hidden = false;
      dictState.batchRows = [{ name: '', enName: '', code: '' }];
      renderDictBatchRows();
      document.getElementById('dictModalMask').hidden = false;
      setTimeout(function () {
        var firstInput = document.querySelector('#dictBatchRows [data-batch-idx="0"][data-batch-field="name"]');
        if (firstInput) firstInput.focus();
      }, 20);
    } else {
      var item = findDictItem(tabKey, id);
      if (!item) return;
      dialogEl.classList.remove('is-batch-wide');
      singleWrap.hidden = false;
      batchWrap.hidden = true;
      if (countEl) countEl.hidden = true;

      document.getElementById('dictNameLabel').textContent = meta.nameLabel;
      document.getElementById('dictCodeLabel').textContent = meta.codeLabel || '编码';
      document.getElementById('dictEnRow').hidden = !meta.hasEn;
      var codeRow = document.getElementById('dictCodeRow');
      if (codeRow) codeRow.hidden = !meta.hasCode;

      var nameInput = document.getElementById('dictNameInput');
      var enInput = document.getElementById('dictEnInput');
      var codeInput = document.getElementById('dictCodeInput');
      codeInput.maxLength = meta.codeMaxLen || 3;
      codeInput.placeholder = meta.codePlaceholder || '';

      nameInput.value = item.name;
      enInput.value = item.enName || '';
      codeInput.value = item.code || '';

      document.getElementById('dictModalMask').hidden = false;
      setTimeout(function () { nameInput.focus(); }, 20);
    }
  }

  function closeDictModal() {
    document.getElementById('dictModalMask').hidden = true;
  }

  function validateDictCode(tabKey, code, meta) {
    if (!code) return '请输入' + meta.codeLabel;
    if (tabKey === 'brand' && !ProductData.validBrand(code)) {
      return '品牌编码须为 1～3 位大写英文字母（推荐 2 位）';
    }
    if (tabKey === 'country' && !ProductData.validCountry(code)) {
      return '国家编码须为 2 位大写英文字母';
    }
    return '';
  }

  function saveDictForm() {
    var tabKey = dictState.activeTab;
    var meta = getTabMeta(tabKey);
    var list = dictState.data[tabKey] || [];
    var form = document.getElementById('dictForm');
    var errEl = form.querySelector('.category-form-error');
    errEl.textContent = '';

    var ts = nowText();
    if (dictState.modalMode === 'create') {
      var rowsEl = document.getElementById('dictBatchRows');
      rowsEl.querySelectorAll('input.is-error').forEach(function (el) { el.classList.remove('is-error'); });

      var rows = dictState.batchRows;
      var multi = rows.length > 1;
      var seenNames = new Set();
      var seenCodes = new Set();
      var parsed = [];

      function failRow(idx, field, msg) {
        errEl.textContent = (multi ? '第 ' + (idx + 1) + ' 行：' : '') + msg;
        var bad = rowsEl.querySelector('[data-batch-idx="' + idx + '"][data-batch-field="' + field + '"]');
        if (bad) {
          bad.classList.add('is-error');
          bad.scrollIntoView({ block: 'nearest' });
          bad.focus();
        }
      }

      for (var i = 0; i < rows.length; i++) {
        var name = String(rows[i].name || '').trim();
        var enName = meta.hasEn ? String(rows[i].enName || '').trim() : '';
        var code = meta.hasCode ? String(rows[i].code || '').trim().toUpperCase() : '';

        if (!name) { failRow(i, 'name', '请输入属性值'); return; }
        if (seenNames.has(name)) { failRow(i, 'name', '属性值「' + name + '」在本次新增中重复'); return; }
        var dupName = list.find(function (item) { return item.name === name; });
        if (dupName) { failRow(i, 'name', '属性值「' + name + '」已存在'); return; }
        seenNames.add(name);

        if (meta.hasCode) {
          var codeErr = validateDictCode(tabKey, code, meta);
          if (codeErr) { failRow(i, 'code', codeErr); return; }
          if (seenCodes.has(code)) { failRow(i, 'code', meta.codeLabel + '「' + code + '」在本次新增中重复'); return; }
          var dupCode = list.find(function (item) { return (item.code || '').toUpperCase() === code; });
          if (dupCode) { failRow(i, 'code', meta.codeLabel + '「' + code + '」已被「' + dupCode.name + '」占用'); return; }
          seenCodes.add(code);
        }

        parsed.push({ name: name, enName: enName, code: code });
      }

      var baseTime = Date.now();
      var lastId = null;
      var logTitles = [];
      parsed.forEach(function (entry, idx) {
        var newId = tabKey.slice(0, 2) + '-' + (baseTime + idx);
        lastId = newId;
        var sort = (list.length + 1) * 10;
        var logTitle = entry.code ? ('「' + entry.name + '（' + entry.code + '）」') : ('「' + entry.name + '」');
        logTitles.push(logTitle);
        var created = ProductData.makeDictItem(newId, entry.name, entry.enName, entry.code, sort, {
          updatedBy: CURRENT_USER,
          updatedAt: ts,
          logs: [{ type: '新建', content: '新增' + meta.label + logTitle, operator: CURRENT_USER, time: ts }]
        });
        list.push(created);
      });

      var logContent = parsed.length === 1
        ? ('新增' + meta.label + logTitles[0])
        : ('批量新增 ' + parsed.length + ' 条' + meta.label + '：' + logTitles.join('、'));
      pushDimensionLog(tabKey, '新建', logContent, CURRENT_USER, ts);
      finishDictEdit(lastId);
      showToast(parsed.length === 1
        ? ('已新增' + meta.label + '「' + parsed[0].name + '」')
        : ('已新增 ' + parsed.length + ' 条' + meta.label));
      return;
    }

    function fieldValue(id) {
      return form.elements.namedItem(id).value.trim();
    }
    var editName = fieldValue('dictNameInput');
    var editEnName = meta.hasEn ? fieldValue('dictEnInput') : '';
    var editCode = meta.hasCode ? fieldValue('dictCodeInput').toUpperCase() : '';

    if (!editName) { errEl.textContent = '请输入属性值'; return; }
    if (meta.hasCode) {
      var editCodeErr = validateDictCode(tabKey, editCode, meta);
      if (editCodeErr) { errEl.textContent = editCodeErr; return; }
      var dupEditCode = list.find(function (i) { return i.id !== dictState.editingId && (i.code || '').toUpperCase() === editCode; });
      if (dupEditCode) { errEl.textContent = meta.codeLabel + '「' + editCode + '」已被「' + dupEditCode.name + '」占用'; return; }
    } else {
      editCode = '';
    }

    var dupEditName = list.find(function (i) { return i.id !== dictState.editingId && i.name === editName; });
    if (dupEditName) { errEl.textContent = '属性值「' + editName + '」已存在'; return; }

    var item = findDictItem(tabKey, dictState.editingId);
    if (!item) return;
    var changes = [];
    if (item.name !== editName) changes.push('属性值：' + item.name + ' → ' + editName);
    if (meta.hasCode && item.code !== editCode) changes.push(meta.codeLabel + '：' + item.code + ' → ' + editCode);
    if (meta.hasEn && (item.enName || '') !== editEnName) changes.push('英文名：' + (item.enName || '空') + ' → ' + (editEnName || '空'));

    item.name = editName;
    if (meta.hasEn) item.enName = editEnName;
    if (meta.hasCode) item.code = editCode;
    item.updatedBy = CURRENT_USER;
    item.updatedAt = ts;
    pushDimensionLog(tabKey, '编辑', '编辑「' + editName + '」：' + (changes.length ? changes.join('；') : '更新基础信息'), CURRENT_USER, ts);
    finishDictEdit(item.id);
    showToast('已保存' + meta.label + '「' + editName + '」');
  }

  function finishDictEdit(id) {
    closeDictModal();
    if (dictState.activeTab === 'brand' || dictState.activeTab === 'country') {
      if (!getFilteredDictItems(dictState.activeTab).some(function (item) { return item.id === id; })) {
        dictState.filters.keyword = '';
        document.getElementById('dictKeywordInput').value = '';
      }
      renderDictPanel();
      document.querySelector('[data-dict-edit="' + id + '"]').scrollIntoView({ block: 'nearest' });
    } else {
      renderDictPanel();
    }
  }

  function handleDictDelete(id) {
    var tabKey = dictState.activeTab;
    var meta = getTabMeta(tabKey);
    var item = findDictItem(tabKey, id);
    if (!item) return;

    var itemLabel = (meta.hasCode && item.code) ? (item.name + '（' + item.code + '）') : item.name;
    confirmUnused(tabKey, id, '删除' + meta.label, '确认删除' + meta.label + '「' + itemLabel + '」吗？删除后不可恢复。', function () {
      dictState.data[tabKey] = dictState.data[tabKey].filter(function (i) { return i.id !== id; });
      if (dictState.inlineEditingId === id) clearDictInlineEditState();
      pushDimensionLog(tabKey, '删除', '删除' + meta.label + '「' + itemLabel + '」', CURRENT_USER, nowText());
      renderDictPanel();
      showToast('已删除' + meta.label + '「' + item.name + '」');
    });
  }

  /* ---------- 属性维度级操作日志（统一固定高度 + 分页，严格遵循 UI_SPEC 1.7） ---------- */
  var dimensionLogs = {
    category: [
      { type: '新增', content: '新增三级类目「全渠道定制（C）」至「电弧焊 / MIG」下', operator: '陈志远', time: '2026-12-10 15:20:00' },
      { type: '新增', content: '新增三级类目「PRO系列（B）」至「电弧焊 / MIG」下', operator: '陈志远', time: '2026-12-10 15:18:00' },
      { type: '新增', content: '新增三级类目「AC系列（A）」至「电弧焊 / MIG」下', operator: '陈志远', time: '2026-12-10 15:12:00' },
      { type: '编辑', content: '编辑类目「焊接防护」：类目名称：劳保防护 → 焊接防护', operator: '周明辉', time: '2026-12-09 14:05:00' },
      { type: '新增', content: '新增二级类目「定制焊配（F）」至「电弧焊」下', operator: '赵雪梅', time: '2026-12-08 11:30:00' },
      { type: '新增', content: '新增一级类目「汽修汽配（E）」', operator: '林晓雯', time: '2026-12-06 10:45:00' },
      { type: '新增', content: '新增一级类目「通用物料（D）」', operator: '林晓雯', time: '2026-12-06 10:42:00' },
      { type: '新增', content: '新增一级类目「通用工具（C）」', operator: '林晓雯', time: '2026-12-06 10:40:00' },
      { type: '新增', content: '初始化 72 条标准三级产品类目（一级 5 / 二级 22 / 三级 45）', operator: '系统初始化', time: '2026-12-02 09:00:00' }
    ],
    brand: [
      { type: '编辑', content: '编辑「摩瑞斯 (MROACE)」：品牌编码 MA → MR（对齐中台统一编码口径）', operator: '林晓雯', time: '2026-12-09 09:15:00' },
      { type: '新增', content: '初始化品牌字典：ARCCAPTAIN (AR)、JASIC (JS)、B端 (TB)、摩瑞斯 (MR)', operator: '系统初始化', time: '2026-12-02 09:00:00' }
    ],
    country: [
      { type: '新增', content: '初始化 8 个国家/区域编码（GL / US / EU / UK / AU / CA / JP / CN）', operator: '陈志远', time: '2026-12-09 09:20:00' }
    ],
    unit: [
      { type: '新增', content: '初始化 8 个标准计量单位（台/件/套/盒/卷/双/米/千克）', operator: '周明辉', time: '2026-12-09 09:22:00' }
    ],
    color: [
      { type: '新增', content: '初始化 23 个产品颜色（不参与 SKU 编码）', operator: '赵雪梅', time: '2026-12-06 10:30:00' }
    ],
    size: [
      { type: '新增', content: '初始化 22 个尺码（不参与 SKU 编码）', operator: '许嘉诚', time: '2026-12-06 10:30:00' }
    ]
  };
  if (catalog.logs) dimensionLogs = catalog.logs;
  function persistCatalog() {
    catalog.data = dictState.data;
    catalog.categories = state.categories;
    catalog.specAttrs = dictState.specAttrs;
    catalog.builtinSpecCategories = dictState.builtinSpecCategories;
    catalog.logs = dimensionLogs;
    ProductData.saveCatalog(catalog);
  }
  window.addEventListener('storage', function (event) {
    if (event.key !== ProductData.catalogKey) return;
    if (!document.getElementById('categoryModalMask').hidden || !document.getElementById('dictModalMask').hidden) {
      closeCategoryModal();
      closeDictModal();
      showToast('属性数据已在其他窗口变更，请重新编辑');
    }
    catalog = ProductData.readCatalog();
    state.categories = catalog.categories;
    dictState.data = catalog.data;
    dictState.specAttrs = catalog.specAttrs;
    dictState.builtinSpecCategories = Object.assign({ unit: ['ALL'], color: ['ALL'], size: ['ALL'] }, catalog.builtinSpecCategories || {});
    if (catalog.logs) dimensionLogs = catalog.logs;
    closeConfirm();
    renderSpecNavList();
    renderAll();
    if (dictState.activeTab !== 'category') {
      if (getTabMeta(dictState.activeTab)) renderDictPanel();
      else switchAttrTab('category');
    }
  });
  var activeLogState = { tabKey: 'category', page: 1, pageSize: 8 };

  function normalizeLogType(type) {
    if (type === '新增' || type === '新建' || type === '导入') return '新增';
    if (type === '审核' || type === '同步' || type === '删除') return type;
    return '编辑';
  }

  function ensureDimensionLogs(tabKey) {
    if (!dimensionLogs[tabKey]) {
      var meta = tabKey === 'category' ? { label: '类目' } : getTabMeta(tabKey);
      var lbl = meta ? meta.label : '规格属性';
      var cnt = (dictState.data[tabKey] || []).length;
      dimensionLogs[tabKey] = [
        { type: '新增', content: '初始化「' + lbl + '」属性维度' + (cnt ? '及 ' + cnt + ' 个预设属性值' : ''), operator: '林晓雯', time: '2026-12-11 10:00:00' }
      ];
    }
    return dimensionLogs[tabKey];
  }

  function pushDimensionLog(tabKey, type, content, operator, time) {
    var list = ensureDimensionLogs(tabKey);
    list.unshift({
      type: normalizeLogType(type),
      content: content,
      operator: operator || CURRENT_USER,
      time: time || nowText()
    });
    persistCatalog();
  }

  function renderDimensionLogRows() {
    var list = ensureDimensionLogs(activeLogState.tabKey);
    var total = list.length;
    var pageSize = activeLogState.pageSize;
    var totalPages = Math.max(1, Math.ceil(total / pageSize));
    if (activeLogState.page > totalPages) activeLogState.page = totalPages;
    if (activeLogState.page < 1) activeLogState.page = 1;
    var start = (activeLogState.page - 1) * pageSize;
    var pageItems = list.slice(start, start + pageSize);

    var tbody = document.getElementById('logTableBody');
    if (!pageItems.length) {
      tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:#909399;padding:48px 0">暂无操作记录</td></tr>';
    } else {
      tbody.innerHTML = pageItems.map(function (log) {
        var t = normalizeLogType(log.type);
        var cls = 'log-type-tag';
        if (t === '编辑') cls += ' log-type-tag--edit';
        if (t === '删除') cls += ' log-type-tag--delete';
        return '<tr>' +
          '<td><span class="' + cls + '">' + escapeHtml(t) + '</span></td>' +
          '<td>' + escapeHtml(log.content) + '</td>' +
          '<td>' + escapeHtml(log.operator) + '</td>' +
          '<td>' + escapeHtml(log.time) + '</td>' +
        '</tr>';
      }).join('');
    }

    var totalEl = document.getElementById('logTotalText');
    if (totalEl) totalEl.textContent = '共 ' + total + ' 条';

    var pagerEl = document.getElementById('logPager');
    if (pagerEl) {
      var btns = ['<button type="button" class="log-page-btn" data-log-page="' + (activeLogState.page - 1) + '"' + (activeLogState.page <= 1 ? ' disabled' : '') + '>上一页</button>'];
      for (var p = 1; p <= totalPages; p++) {
        btns.push('<button type="button" class="log-page-btn' + (p === activeLogState.page ? ' is-active' : '') + '" data-log-page="' + p + '">' + p + '</button>');
      }
      btns.push('<button type="button" class="log-page-btn" data-log-page="' + (activeLogState.page + 1) + '"' + (activeLogState.page >= totalPages ? ' disabled' : '') + '>下一页</button>');
      pagerEl.innerHTML = btns.join('');
    }
  }

  function openDimensionLog(tabKey) {
    activeLogState.tabKey = tabKey;
    activeLogState.page = 1;
    var label = tabKey === 'category' ? '类目' : ((getTabMeta(tabKey) || {}).label || '属性');
    document.getElementById('logModalTitle').textContent = '操作日志';
    document.getElementById('logModalSub').textContent = '当前对象：属性管理 / ' + label;
    renderDimensionLogRows();
    document.getElementById('logModalMask').hidden = false;
  }

  /* ---------- 规格属性适用类目三级级联多选下拉 ---------- */
  function specCatChildren(parentId) {
    var target = parentId || null;
    return (state.categories || []).filter(function (c) {
      return (c.parentId || null) === target;
    }).sort(function (a, b) {
      return (a.sort || 0) - (b.sort || 0) || String(a.code || '').localeCompare(String(b.code || ''));
    });
  }

  function specCatPath(node) {
    var names = [];
    var cur = node;
    while (cur) {
      names.unshift(cur.name);
      cur = cur.parentId ? byId(cur.parentId) : null;
    }
    return names.join(' / ');
  }

  function isPathCoveredBy(path, selected) {
    if (!selected || !selected.length || selected.indexOf('ALL') !== -1) return false;
    return selected.some(function (s) {
      return s !== path && path.indexOf(s + ' / ') === 0;
    });
  }

  function hasSelectedDescendant(path, selected) {
    if (!selected || !selected.length || selected.indexOf('ALL') !== -1) return false;
    return selected.some(function (s) {
      return s !== path && s.indexOf(path + ' / ') === 0;
    });
  }

  function setSpecCasOpen(open) {
    dictState.specCas.open = Boolean(open);
    var panel = document.getElementById('specCasPanel');
    var trigger = document.getElementById('specCasTrigger');
    if (panel) panel.hidden = !dictState.specCas.open;
    if (trigger) {
      trigger.classList.toggle('is-open', dictState.specCas.open);
      trigger.setAttribute('aria-expanded', String(dictState.specCas.open));
    }
    if (dictState.specCas.open) renderSpecCasCols();
  }

  function renderSpecCasTags() {
    var cas = dictState.specCas;
    var tagsEl = document.getElementById('specCasTags');
    var clearBtn = document.getElementById('specCasClear');
    var allCb = document.getElementById('specCasAllCheck');
    var countEl = document.getElementById('specCasCount');
    if (!tagsEl) return;

    var isAll = cas.selected.indexOf('ALL') !== -1;
    if (!cas.selected.length) {
      tagsEl.innerHTML = '<span class="spec-cas-placeholder">请选择适用类目（支持一级 / 二级 / 三级多选）</span>';
    } else if (isAll) {
      tagsEl.innerHTML = '<span class="spec-cas-tag spec-cas-tag--all"><span class="spec-cas-tag-text">全部类目（全局通用）</span><button type="button" data-spec-cas-remove="ALL" aria-label="移除全部类目">×</button></span>';
    } else {
      tagsEl.innerHTML = cas.selected.map(function (path) {
        return '<span class="spec-cas-tag" title="' + escapeHtml(path) + '"><span class="spec-cas-tag-text">' + escapeHtml(path) + '</span><button type="button" data-spec-cas-remove="' + escapeHtml(path) + '" aria-label="移除 ' + escapeHtml(path) + '">×</button></span>';
      }).join('');
    }
    if (clearBtn) clearBtn.hidden = cas.selected.length === 0;
    if (allCb) allCb.checked = isAll;
    if (countEl) countEl.textContent = isAll ? '已选全部' : ('已选 ' + cas.selected.length + ' 项');
  }

  function renderSpecCasCols() {
    var cas = dictState.specCas;
    var l1List = specCatChildren(null);
    if (!cas.focusL1 || !l1List.some(function (c) { return c.id === cas.focusL1; })) {
      cas.focusL1 = l1List.length ? l1List[0].id : null;
    }
    var l2List = cas.focusL1 ? specCatChildren(cas.focusL1) : [];
    if (!cas.focusL2 || !l2List.some(function (c) { return c.id === cas.focusL2; })) {
      cas.focusL2 = l2List.length ? l2List[0].id : null;
    }
    var l3List = cas.focusL2 ? specCatChildren(cas.focusL2) : [];

    var isAll = cas.selected.indexOf('ALL') !== -1;

    function buildCol(items, level, activeId) {
      if (!items.length) {
        return '<div class="spec-cas-empty">' + (level === 1 ? '暂无类目' : '暂无下级类目') + '</div>';
      }
      return items.map(function (node) {
        var path = specCatPath(node);
        var checked = !isAll && cas.selected.indexOf(path) !== -1;
        var covered = !checked && isPathCoveredBy(path, cas.selected);
        var hasChildSel = !checked && hasSelectedDescendant(path, cas.selected);
        var hasKids = level < 3 && specCatChildren(node.id).length > 0;
        var cls = 'spec-cas-item' +
          (node.id === activeId && level < 3 ? ' is-active' : '') +
          (covered ? ' is-covered' : '');
        return '<div class="' + cls + '" data-spec-cas-node="' + escapeHtml(node.id) + '" data-spec-cas-level="' + level + '"' +
          (covered ? ' title="已包含在所选上级类目中"' : '') + '>' +
          '<input type="checkbox" data-spec-cas-check="' + escapeHtml(path) + '"' + (checked ? ' checked' : '') + ' aria-label="选择 ' + escapeHtml(node.name) + '">' +
          '<span class="spec-cas-item-label" title="' + escapeHtml(node.name) + '">' + escapeHtml(node.name) + '</span>' +
          (hasChildSel ? '<span class="spec-cas-dot" title="已选部分下级类目"></span>' : '') +
          (hasKids ? '<span class="spec-cas-chevron" aria-hidden="true">›</span>' : '') +
        '</div>';
      }).join('');
    }

    var el1 = document.getElementById('specCasList1');
    var el2 = document.getElementById('specCasList2');
    var el3 = document.getElementById('specCasList3');
    if (el1) el1.innerHTML = buildCol(l1List, 1, cas.focusL1);
    if (el2) el2.innerHTML = buildCol(l2List, 2, cas.focusL2);
    if (el3) el3.innerHTML = buildCol(l3List, 3, null);
  }

  function toggleSpecCasPath(path, checked) {
    var cas = dictState.specCas;
    var next = cas.selected.filter(function (s) { return s !== 'ALL'; });
    if (checked) {
      // 移除与当前路径重叠的上级或下级，避免重复
      next = next.filter(function (s) {
        return s !== path && path.indexOf(s + ' / ') !== 0 && s.indexOf(path + ' / ') !== 0;
      });
      next.push(path);
    } else {
      next = next.filter(function (s) { return s !== path; });
    }
    cas.selected = next;
    renderSpecCasTags();
    renderSpecCasCols();
  }

  /* ---------- 规格属性维度 CRUD ---------- */
  function openSpecAttrModal(mode, specId) {
    dictState.specModalMode = mode;
    dictState.editingSpecId = specId || null;
    document.getElementById('specAttrModalTitle').textContent = mode === 'create' ? '新增规格属性' : '编辑规格属性配置';
    document.getElementById('specAttrFormError').textContent = '';

    var nameInput = document.getElementById('specAttrNameInput');
    var nameHint = document.getElementById('specAttrNameHint');
    var subEl = document.getElementById('specAttrModalSubtitle');
    var l1List = specCatChildren(null);

    if (mode === 'create') {
      nameInput.value = '';
      nameInput.disabled = false;
      if (nameHint) nameHint.hidden = true;
      if (subEl) subEl.textContent = '规格属性不参与 SKU 编码，按适用类目在建品时动态展示';
      dictState.specCas = {
        open: false,
        selected: ['ALL'],
        focusL1: l1List.length ? l1List[0].id : null,
        focusL2: null
      };
    } else {
      var cfg = getSpecConfig(specId);
      if (!cfg) return;
      nameInput.value = cfg.name;
      nameInput.disabled = Boolean(cfg.isBuiltin);
      if (nameHint) nameHint.hidden = !cfg.isBuiltin;
      if (subEl) {
        subEl.textContent = cfg.isBuiltin
          ? '内置规格属性不参与 SKU 编码，可配置适用的类目范围（支持一 / 二 / 三级多选）'
          : '规格属性不参与 SKU 编码，按适用类目在建品时动态展示';
      }
      dictState.specCas = {
        open: false,
        selected: (cfg.categories || ['ALL']).slice(),
        focusL1: l1List.length ? l1List[0].id : null,
        focusL2: null
      };
    }
    setSpecCasOpen(false);
    renderSpecCasTags();
    document.getElementById('specAttrModalMask').hidden = false;
    setTimeout(function () {
      if (!nameInput.disabled) nameInput.focus();
      else {
        var trig = document.getElementById('specCasTrigger');
        if (trig) trig.focus();
      }
    }, 20);
  }

  function closeSpecAttrModal() {
    setSpecCasOpen(false);
    document.getElementById('specAttrModalMask').hidden = true;
  }

  function saveSpecAttrForm() {
    var errEl = document.getElementById('specAttrFormError');
    errEl.textContent = '';
    var isBuiltin = dictState.specModalMode === 'edit' && isBuiltinSpec(dictState.editingSpecId);
    var name = document.getElementById('specAttrNameInput').value.trim();
    var sort = (dictState.specAttrs.length + 1) * 10;
    var cats = dictState.specCas.selected.slice();

    if (!isBuiltin && !name) { errEl.textContent = '请输入属性名称'; return; }
    if (!cats.length) { errEl.textContent = '请至少选择一个适用类目'; return; }

    var catText = cats.indexOf('ALL') !== -1 ? '全部类目' : cats.join('、');

    if (isBuiltin) {
      var tabKey = dictState.editingSpecId;
      var meta = DICT_META[tabKey];
      dictState.builtinSpecCategories[tabKey] = cats;
      persistCatalog();
      pushDimensionLog(tabKey, '编辑', '更新属性配置：适用类目「' + catText + '」', CURRENT_USER, nowText());
      closeSpecAttrModal();
      renderDictPanel();
      showToast('已更新规格属性「' + (meta ? meta.label : tabKey) + '」配置');
      return;
    }

    var builtinNames = ['单位', '颜色', '尺码'];
    if (builtinNames.indexOf(name) !== -1) {
      errEl.textContent = '规格属性「' + name + '」为系统内置属性，请更换名称';
      return;
    }
    var dup = dictState.specAttrs.find(function (s) { return s.id !== dictState.editingSpecId && s.name === name; });
    if (dup) { errEl.textContent = '规格属性「' + name + '」已存在'; return; }

    if (dictState.specModalMode === 'create') {
      var newId = 'spec-' + Date.now();
      dictState.specAttrs.push({ id: newId, name: name, categories: cats, sort: sort });
      dictState.data[newId] = [];
      dimensionLogs[newId] = [{ type: '新建', content: '创建规格属性「' + name + '」，适用类目：' + catText, operator: CURRENT_USER, time: nowText() }];
      persistCatalog();
      closeSpecAttrModal();
      renderSpecNavList();
      switchAttrTab(newId);
      showToast('已新增规格属性「' + name + '」');
    } else {
      var spec = findSpecAttr(dictState.editingSpecId);
      if (!spec) return;
      spec.name = name;
      spec.categories = cats;
      pushDimensionLog(spec.id, '编辑', '更新属性配置：适用类目「' + catText + '」', CURRENT_USER, nowText());
      closeSpecAttrModal();
      renderSpecNavList();
      renderDictPanel();
      showToast('已更新规格属性「' + name + '」配置');
    }
  }

  function bindAttrModuleEvents() {
    // 左侧属性 Tab 切换
    document.getElementById('attrSubnav').addEventListener('click', function (e) {
      var tabBtn = e.target.closest('[data-attr-tab]');
      if (tabBtn) {
        switchAttrTab(tabBtn.getAttribute('data-attr-tab'));
      }
    });

    // 左侧搜索过滤属性维度
    var navSearch = document.getElementById('attrNavSearch');
    if (navSearch) {
      navSearch.addEventListener('input', function () {
        dictState.navKeyword = this.value;
        applyNavSearchFilter();
      });
    }

    // 规格属性维度 新增 / 编辑 / 删除
    document.getElementById('addSpecAttrBtn').addEventListener('click', function () {
      openSpecAttrModal('create');
    });
    document.getElementById('editSpecAttrBtn').addEventListener('click', function () {
      openSpecAttrModal('edit', dictState.activeTab);
    });
    document.getElementById('deleteSpecAttrBtn').addEventListener('click', function () {
      var spec = findSpecAttr(dictState.activeTab);
      if (!spec) return;
      confirmUnused(spec.id, null,
        '删除规格属性',
        '确认删除规格属性「' + spec.name + '」及其下全部属性值吗？删除后不可恢复。',
        function () {
          dictState.specAttrs = dictState.specAttrs.filter(function (s) { return s.id !== spec.id; });
          delete dictState.data[spec.id];
          delete dimensionLogs[spec.id];
          persistCatalog();
          renderSpecNavList();
          switchAttrTab('category');
          showToast('已删除规格属性「' + spec.name + '」');
        }
      );
    });

    // 规格属性弹窗事件 & 适用类目三级级联多选下拉
    document.getElementById('specAttrModalClose').addEventListener('click', closeSpecAttrModal);
    document.getElementById('specAttrModalCancel').addEventListener('click', closeSpecAttrModal);
    document.getElementById('specAttrModalSubmit').addEventListener('click', saveSpecAttrForm);
    document.getElementById('specAttrModalMask').addEventListener('click', function (e) {
      if (e.target === this) closeSpecAttrModal();
    });
    var specCasWrap = document.getElementById('specCatCascader');
    var specCasTrigger = document.getElementById('specCasTrigger');
    if (specCasTrigger) {
      specCasTrigger.addEventListener('click', function (e) {
        var removeBtn = e.target.closest('[data-spec-cas-remove]');
        if (removeBtn) {
          e.stopPropagation();
          var rmPath = removeBtn.getAttribute('data-spec-cas-remove');
          dictState.specCas.selected = dictState.specCas.selected.filter(function (s) { return s !== rmPath; });
          renderSpecCasTags();
          if (dictState.specCas.open) renderSpecCasCols();
          return;
        }
        if (e.target.closest('#specCasClear')) {
          e.stopPropagation();
          dictState.specCas.selected = [];
          renderSpecCasTags();
          if (dictState.specCas.open) renderSpecCasCols();
          return;
        }
        setSpecCasOpen(!dictState.specCas.open);
      });
      specCasTrigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setSpecCasOpen(!dictState.specCas.open);
        }
      });
    }
    var specCasAllCheck = document.getElementById('specCasAllCheck');
    if (specCasAllCheck) {
      specCasAllCheck.addEventListener('change', function () {
        dictState.specCas.selected = this.checked ? ['ALL'] : [];
        renderSpecCasTags();
        renderSpecCasCols();
      });
    }
    var specCasPanel = document.getElementById('specCasPanel');
    if (specCasPanel) {
      specCasPanel.addEventListener('click', function (e) {
        var cb = e.target.closest('[data-spec-cas-check]');
        if (cb) {
          e.stopPropagation();
          toggleSpecCasPath(cb.getAttribute('data-spec-cas-check'), cb.checked);
          return;
        }
        var row = e.target.closest('[data-spec-cas-node]');
        if (row) {
          var nodeId = row.getAttribute('data-spec-cas-node');
          var lv = Number(row.getAttribute('data-spec-cas-level'));
          if (lv === 1) {
            dictState.specCas.focusL1 = nodeId;
            dictState.specCas.focusL2 = null;
            renderSpecCasCols();
          } else if (lv === 2) {
            dictState.specCas.focusL2 = nodeId;
            renderSpecCasCols();
          } else {
            var rowCb = row.querySelector('[data-spec-cas-check]');
            if (rowCb) {
              rowCb.checked = !rowCb.checked;
              toggleSpecCasPath(rowCb.getAttribute('data-spec-cas-check'), rowCb.checked);
            }
          }
        }
      });
    }
    var specCasResetBtn = document.getElementById('specCasResetBtn');
    if (specCasResetBtn) {
      specCasResetBtn.addEventListener('click', function () {
        dictState.specCas.selected = [];
        renderSpecCasTags();
        renderSpecCasCols();
      });
    }
    var specCasDoneBtn = document.getElementById('specCasDoneBtn');
    if (specCasDoneBtn) {
      specCasDoneBtn.addEventListener('click', function () {
        setSpecCasOpen(false);
      });
    }
    document.addEventListener('click', function (e) {
      if (dictState.specCas.open && specCasWrap && !specCasWrap.contains(e.target)) {
        setSpecCasOpen(false);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (dictState.specCas.open) { setSpecCasOpen(false); return; }
        if (!document.getElementById('specAttrModalMask').hidden) closeSpecAttrModal();
        if (!document.getElementById('categoryModalMask').hidden) closeCategoryModal();
        if (!document.getElementById('dictModalMask').hidden) closeDictModal();
      }
    });

    // 字典查询 / 重置
    document.getElementById('dictSearchButton').addEventListener('click', function () {
      clearDictInlineEditState();
      dictState.filters.keyword = document.getElementById('dictKeywordInput').value;
      renderDictPanel();
    });
    document.getElementById('dictKeywordInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('dictSearchButton').click();
    });
    document.getElementById('dictResetButton').addEventListener('click', function () {
      clearDictInlineEditState();
      dictState.filters = { keyword: '' };
      document.getElementById('dictKeywordInput').value = '';
      renderDictPanel();
    });

    // 字典新增 / 操作日志
    document.getElementById('dictAddButton').addEventListener('click', function () {
      if (dictState.inlineEditingId) { clearDictInlineEditState(); renderDictPanel(); }
      openDictModal('create');
    });
    document.getElementById('categoryLogButton').addEventListener('click', function () {
      openDimensionLog('category');
    });
    document.getElementById('dictLogButton').addEventListener('click', function () {
      openDimensionLog(dictState.activeTab);
    });
    document.getElementById('logPager').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-log-page]');
      if (!btn || btn.disabled) return;
      activeLogState.page = parseInt(btn.getAttribute('data-log-page'), 10) || 1;
      renderDimensionLogRows();
    });

    // 字典表格行操作委托
    var dictTableBodyEl = document.getElementById('dictTableBody');
    dictTableBodyEl.addEventListener('click', function (e) {
      var saveBtn = e.target.closest('[data-dict-inline-save]');
      if (saveBtn) { saveDictInlineEdit(); return; }
      var cancelBtn = e.target.closest('[data-dict-inline-cancel]');
      if (cancelBtn) { cancelDictInlineEdit(); return; }
      var editBtn = e.target.closest('[data-dict-edit]');
      if (editBtn) {
        var editId = editBtn.getAttribute('data-dict-edit');
        if (isInlineEditableTab(dictState.activeTab)) startDictInlineEdit(editId);
        else openDictModal('edit', editId);
        return;
      }
      var delBtn = e.target.closest('[data-dict-delete]');
      if (delBtn) { handleDictDelete(delBtn.getAttribute('data-dict-delete')); return; }
    });
    dictTableBodyEl.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'dictInlineEditInput') {
        dictState.inlineEditingValue = e.target.value;
        if (dictState.inlineEditingError) {
          dictState.inlineEditingError = '';
          e.target.classList.remove('is-invalid');
          var errEl = dictTableBodyEl.querySelector('.dict-inline-err');
          if (errEl) { errEl.textContent = ''; errEl.hidden = true; }
        }
      }
    });
    dictTableBodyEl.addEventListener('keydown', function (e) {
      if (e.target && e.target.id === 'dictInlineEditInput') {
        if (e.key === 'Enter') { e.preventDefault(); saveDictInlineEdit(); }
        else if (e.key === 'Escape') { e.preventDefault(); cancelDictInlineEdit(); }
      }
    });

    // 字典弹窗按钮与批量多行录入事件
    document.getElementById('dictModalClose').addEventListener('click', closeDictModal);
    document.getElementById('dictModalCancel').addEventListener('click', closeDictModal);
    document.getElementById('dictForm').addEventListener('submit', function (event) {
      event.preventDefault();
      saveDictForm();
    });
    document.getElementById('dictModalMask').addEventListener('click', function (e) {
      if (e.target === this) closeDictModal();
    });
    document.getElementById('dictBatchAddRowBtn').addEventListener('click', function () {
      dictState.batchRows.push({ name: '', enName: '', code: '' });
      renderDictBatchRows(dictState.batchRows.length - 1);
    });
    document.getElementById('dictBatchRows').addEventListener('input', function (e) {
      var input = e.target.closest('[data-batch-idx][data-batch-field]');
      if (!input) return;
      var idx = Number(input.getAttribute('data-batch-idx'));
      var field = input.getAttribute('data-batch-field');
      if (!dictState.batchRows[idx]) return;
      if (field === 'code') input.value = input.value.toUpperCase();
      dictState.batchRows[idx][field] = input.value;
      input.classList.remove('is-error');
    });
    document.getElementById('dictBatchRows').addEventListener('click', function (e) {
      var rmBtn = e.target.closest('[data-batch-remove]');
      if (!rmBtn || rmBtn.disabled || dictState.batchRows.length <= 1) return;
      var idx = Number(rmBtn.getAttribute('data-batch-remove'));
      dictState.batchRows.splice(idx, 1);
      renderDictBatchRows(Math.min(idx, dictState.batchRows.length - 1));
    });
  }

  bindEvents();
  bindAttrModuleEvents();
  renderAll();
  updateSubnavCounts();
})();
