(function () {
  'use strict';

  var STORAGE_KEY = 'middle-platform-message-push-config-v1';
  var LOG_KEY = 'middle-platform-message-push-logs-v1';

  var WAREHOUSE_OPTIONS = [
    '美国西部仓（跨跃猫）',
    '美国东部仓（万邑通）',
    '波兰华沙仓（千象盒子）',
    '英国伯明翰仓（九方通逊）',
    '德国汉堡仓（海晨）',
    '澳大利亚悉尼仓（运去哪）'
  ];

  var ROLE_OPTIONS = [
    '对应团队运营负责人',
    '计划部负责人',
    '库存管理员'
  ];

  var STAFF_OPTIONS = [
    '毛粤风（计划部）',
    '林小雨（采购部）',
    '张敏（运营-亚马逊）',
    '李晨（运营-TikTok）',
    '王倩（仓储管理）',
    '陈默（运营-eBay）',
    '周杭（物流部）'
  ];

  var DEFAULT_SCENES = [
    { id: 'SC_STOCK_PLAN', category: '审核', name: '备货计划待确认', module: '计划管理 · 备货计划', route: 'stock', triggerType: '短窗口聚合', windowMinutes: 5, enabled: true, recipientMode: '流程当前节点审批人（动态匹配）' },
    { id: 'SC_PURCHASE_PLAN', category: '审核', name: '采购计划待审核', module: '计划管理 · 采购计划', route: 'purchase', triggerType: '短窗口聚合', windowMinutes: 5, enabled: true, recipientMode: '流程当前节点审批人（动态匹配）' },
    { id: 'SC_PURCHASE_ORDER', category: '审核', name: '采购单待审核', module: '供应链协同 · 采购单', route: 'purchaseOrder', triggerType: '短窗口聚合', windowMinutes: 5, enabled: true, recipientMode: '流程当前节点审批人（动态匹配）' },
    { id: 'SC_PURCHASE_CHANGE', category: '审核', name: '采购变更单待审核', module: '供应链协同 · 采购变更', route: 'purchaseChange', triggerType: '短窗口聚合', windowMinutes: 5, enabled: true, recipientMode: '流程当前节点审批人（动态匹配）' },
    { id: 'SC_SHIPMENT_PLAN', category: '审核', name: '发货计划待复核', module: '计划管理 · 发货计划', route: 'shipment', triggerType: '短窗口聚合', windowMinutes: 5, enabled: true, recipientMode: '流程当前节点审批人（动态匹配）' },
    { id: 'SC_TRANSFER_ORDER', category: '审核', name: '调拨单待审核', module: '仓储管理 · 调拨单', route: 'transferOrder', triggerType: '短窗口聚合', windowMinutes: 5, enabled: true, recipientMode: '流程当前节点审批人（动态匹配）' },
    { id: 'SC_INV_ADJUST', category: '审核', name: '损益单待审核', module: '仓储管理 · 损益单', route: 'inventoryAdjustment', triggerType: '短窗口聚合', windowMinutes: 5, enabled: true, recipientMode: '流程当前节点审批人（动态匹配）' },
    { id: 'SC_PRODUCT_NEW', category: '审核', name: '新品建档待审核', module: '产品管理 · 产品列表', route: 'productList', triggerType: '短窗口聚合', windowMinutes: 5, enabled: true, recipientMode: '流程当前节点审批人（动态匹配）' },
    { id: 'SC_ALERT_LOW_STOCK', category: '库存预警', name: '低库存/归零预警', module: '库存中心 · 库存查询', route: 'inventoryQuery', triggerType: '每日定时', pushTime: '09:30', enabled: true, warehouses: ['全部启用海外仓'], thresholdQty: 10, roles: ['对应团队运营负责人'], staffs: ['毛粤风（计划部）'] },
    { id: 'SC_ALERT_OVERSELL', category: '库存预警', name: '连续跨团队超卖预警', module: '库存中心 · 库存报表', route: 'inventoryReport', triggerType: '每日定时', pushTime: '09:30', enabled: true, consecutiveDays: 2, roles: ['对应团队运营负责人', '计划部负责人'], staffs: ['毛粤风（计划部）', '李晨（运营-TikTok）'] },
    { id: 'SC_REPORT_CROSS_TEAM', category: '报表', name: '跨团队与分摊汇总日报', module: '库存中心 · 库存报表', route: 'inventoryReport', triggerType: '每日定时', pushTime: '09:00', enabled: true, roles: ['计划部负责人'], staffs: ['毛粤风（计划部）', '张敏（运营-亚马逊）', '李晨（运营-TikTok）'] }
  ];

  var DEFAULT_LOGS = [
    { type: '编辑', content: '【低库存/归零预警】安全库存阈值：5 件 → 10 件；每日推送时间：10:00 → 09:30', operator: 'Admin', time: '2026-12-29 09:12:08' },
    { type: '编辑', content: '【跨团队与分摊汇总日报】启用状态：已停用 → 已启用', operator: 'Admin', time: '2026-12-28 18:25:41' }
  ];

  var state = {
    scenes: loadJson(STORAGE_KEY, DEFAULT_SCENES),
    logs: loadJson(LOG_KEY, DEFAULT_LOGS),
    filters: { category: '', keyword: '', triggerType: '', status: '' },
    page: 1,
    pageSize: 15,
    logPage: 1,
    logPageSize: 8,
    editingId: ''
  };

  function loadJson(key, fallback) {
    try {
      var parsed = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(parsed) && parsed.length) return parsed;
    } catch (e) { /* fallback */ }
    return JSON.parse(JSON.stringify(fallback));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.scenes));
      localStorage.setItem(LOG_KEY, JSON.stringify(state.logs));
    } catch (e) { /* prototype fallback */ }
  }

  function esc(val) {
    return String(val == null ? '' : val).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function nowText() {
    var d = new Date();
    function pad(n) { return n < 10 ? '0' + n : String(n); }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
      pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(function () { el.classList.remove('is-visible'); }, 2400);
  }

  function addLog(content) {
    state.logs.unshift({ type: '编辑', content: content, operator: 'Admin', time: nowText() });
    saveState();
  }

  function getFilteredScenes() {
    return state.scenes.filter(function (s) {
      if (state.filters.category && s.category !== state.filters.category) return false;
      if (state.filters.triggerType && s.triggerType !== state.filters.triggerType) return false;
      if (state.filters.status === 'enabled' && !s.enabled) return false;
      if (state.filters.status === 'disabled' && s.enabled) return false;
      if (state.filters.keyword) {
        var kw = state.filters.keyword.toLowerCase();
        if ((s.name + ' ' + s.module).toLowerCase().indexOf(kw) < 0) return false;
      }
      return true;
    });
  }

  function formatTrigger(scene) {
    if (scene.triggerType === '短窗口聚合') {
      return '短窗口聚合（延迟 ' + scene.windowMinutes + ' 分钟）';
    }
    return '每日定时（' + scene.pushTime + '）';
  }

  function formatRuleSummary(scene) {
    if (scene.category === '审核') return '合并当前节点全部待审单据';
    if (scene.id === 'SC_ALERT_LOW_STOCK') {
      var whText = (!scene.warehouses || !scene.warehouses.length || scene.warehouses.indexOf('全部启用海外仓') >= 0)
        ? '全部海外仓' : scene.warehouses.length + ' 个指定海外仓';
      return whText + ' · 可用库存 ≤ ' + scene.thresholdQty + ' 件（含归零）';
    }
    if (scene.id === 'SC_ALERT_OVERSELL') {
      return '连续跨团队超卖 ≥ ' + scene.consecutiveDays + ' 天';
    }
    return '昨日（T-1）跨团队与分摊汇总';
  }

  function formatRecipients(scene) {
    if (scene.category === '审核') return scene.recipientMode;
    var list = (scene.roles || []).concat(scene.staffs || []);
    if (!list.length) return '未配置';
    if (list.length <= 2) return list.join('、');
    return list.slice(0, 2).join('、') + ' 等 ' + list.length + ' 项';
  }

  function renderTable() {
    var list = getFilteredScenes();
    var total = list.length;
    var totalPages = Math.max(1, Math.ceil(total / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    var start = (state.page - 1) * state.pageSize;
    var rows = list.slice(start, start + state.pageSize);

    var tbody = document.getElementById('tableBody');
    var empty = document.getElementById('emptyState');
    empty.hidden = rows.length > 0;

    tbody.innerHTML = rows.map(function (s) {
      var catCls = s.category === '审核' ? 'is-approval' : s.category === '库存预警' ? 'is-alert' : 'is-report';
      return '<tr>' +
        '<td><span class="mpc-cat-tag ' + catCls + '">' + esc(s.category) + '</span></td>' +
        '<td><div class="mpc-scene-title">' + esc(s.name) + '</div><div class="mpc-scene-sub">' + esc(s.module) + '</div></td>' +
        '<td>' + esc(formatTrigger(s)) + '</td>' +
        '<td>' + esc(formatRuleSummary(s)) + '</td>' +
        '<td>' + esc(formatRecipients(s)) + '</td>' +
        '<td>站内待办 + 飞书私聊</td>' +
        '<td class="mpc-switch-cell"><button type="button" class="mpc-switch' + (s.enabled ? ' is-on' : '') + '" data-action="toggle" data-id="' + esc(s.id) + '" aria-label="切换启用状态" aria-pressed="' + (s.enabled ? 'true' : 'false') + '"><i></i></button></td>' +
        '<td><div class="mpc-ops">' +
          '<button type="button" class="ui-text-action" data-action="config" data-id="' + esc(s.id) + '">配置</button>' +
          '<button type="button" class="ui-text-action" data-action="preview" data-id="' + esc(s.id) + '">卡片预览</button>' +
        '</div></td>' +
      '</tr>';
    }).join('');

    var enabledCount = state.scenes.filter(function (x) { return x.enabled; }).length;
    document.getElementById('sceneStats').textContent = '共 ' + state.scenes.length + ' 个内置场景（已启用 ' + enabledCount + '）';
    document.getElementById('totalCount').textContent = '共 ' + total + ' 条';
    renderPager(document.getElementById('pager'), state.page, totalPages, function (p) {
      state.page = p;
      renderTable();
    });
  }

  function renderPager(container, current, totalPages, onPage) {
    container.innerHTML = '';
    var prev = document.createElement('button');
    prev.type = 'button'; prev.textContent = '‹'; prev.disabled = current <= 1;
    prev.addEventListener('click', function () { onPage(current - 1); });
    container.appendChild(prev);
    for (var i = 1; i <= totalPages; i += 1) {
      (function (pageNum) {
        var btn = document.createElement('button');
        btn.type = 'button'; btn.textContent = String(pageNum);
        if (pageNum === current) btn.className = 'active';
        btn.addEventListener('click', function () { onPage(pageNum); });
        container.appendChild(btn);
      })(i);
    }
    var next = document.createElement('button');
    next.type = 'button'; next.textContent = '›'; next.disabled = current >= totalPages;
    next.addEventListener('click', function () { onPage(current + 1); });
    container.appendChild(next);
  }

  function handleToggle(id) {
    var scene = state.scenes.find(function (x) { return x.id === id; });
    if (!scene) return;
    if (!scene.enabled) {
      scene.enabled = true;
      addLog('【' + scene.name + '】启用状态：已停用 → 已启用');
      renderTable();
      showToast('已启用「' + scene.name + '」推送');
      return;
    }
    var desc = scene.category === '审核'
      ? '停用后将不再向飞书推送该类审核卡片，站内待办中心仍保留待审提醒，确认停用？'
      : '停用后将暂停「' + scene.name + '」的飞书个人私聊与站内推送，确认停用？';
    if (window.UIKit && typeof window.UIKit.openConfirmDialog === 'function') {
      window.UIKit.openConfirmDialog({
        title: '停用推送确认',
        message: desc,
        confirmText: '确认停用',
        cancelText: '取消',
        danger: true,
        onConfirm: function () {
          scene.enabled = false;
          addLog('【' + scene.name + '】启用状态：已启用 → 已停用');
          renderTable();
          showToast('已停用「' + scene.name + '」推送');
        }
      });
    } else {
      scene.enabled = false;
      addLog('【' + scene.name + '】启用状态：已启用 → 已停用');
      renderTable();
      showToast('已停用「' + scene.name + '」推送');
    }
  }

  function openConfigDialog(id) {
    var scene = state.scenes.find(function (x) { return x.id === id; });
    if (!scene) return;
    state.editingId = id;
    document.getElementById('configDialogTitle').textContent = '编辑推送配置 · ' + scene.name;

    var html = '';
    html += '<div class="mpc-form-row"><span class="mpc-form-label">场景分类</span><div class="mpc-form-control"><div class="mpc-readonly-box">' + esc(scene.category) + '（' + esc(scene.module) + '）</div></div></div>';
    html += '<div class="mpc-form-row"><span class="mpc-form-label">推送渠道</span><div class="mpc-form-control"><div class="mpc-readonly-box">站内待办中心 + 飞书个人私聊（合并 1 张汇总卡片，不可退订）</div></div></div>';

    if (scene.category === '审核') {
      html += '<div class="mpc-form-row is-top"><span class="mpc-form-label"><em>*</em>聚合窗口</span><div class="mpc-form-control"><div class="mpc-inline-input"><span>提交后延迟</span><input id="cfgWindowMinutes" type="number" min="5" max="10" class="mpc-input is-short" value="' + esc(scene.windowMinutes) + '"><span>分钟合并推送（支持 5～10 分钟）</span></div><p class="mpc-hint">窗口期内同一审批人新增的待审单将合并为 1 张飞书汇总卡片；已提前审批或撤回的单据自动剔除。</p></div></div>';
      html += '<div class="mpc-form-row"><span class="mpc-form-label">接收人规则</span><div class="mpc-form-control"><div class="mpc-readonly-box">由「流程管理」审批节点动态匹配当前待审人</div></div></div>';
    } else {
      html += '<div class="mpc-form-row"><span class="mpc-form-label"><em>*</em>每日推送时间</span><div class="mpc-form-control"><input id="cfgPushTime" type="time" class="mpc-input is-short" value="' + esc(scene.pushTime) + '"></div></div>';

      if (scene.id === 'SC_ALERT_LOW_STOCK') {
        var allSelected = !scene.warehouses || scene.warehouses.indexOf('全部启用海外仓') >= 0;
        html += '<div class="mpc-form-row is-top"><span class="mpc-form-label"><em>*</em>适用海外仓</span><div class="mpc-form-control"><div class="mpc-check-group">' +
          '<label class="mpc-check-item"><input type="checkbox" name="cfgWh" value="全部启用海外仓"' + (allSelected ? ' checked' : '') + '> 全部启用海外仓</label>' +
          WAREHOUSE_OPTIONS.map(function (w) {
            var checked = !allSelected && (scene.warehouses || []).indexOf(w) >= 0;
            return '<label class="mpc-check-item"><input type="checkbox" name="cfgWh" value="' + esc(w) + '"' + (checked ? ' checked' : '') + '> ' + esc(w) + '</label>';
          }).join('') +
        '</div></div></div>';
        html += '<div class="mpc-form-row is-top"><span class="mpc-form-label"><em>*</em>安全库存阈值</span><div class="mpc-form-control"><div class="mpc-inline-input"><span>可用库存 ≤</span><input id="cfgThresholdQty" type="number" min="0" max="99999" class="mpc-input is-short" value="' + esc(scene.thresholdQty) + '"><span>件（含归零）即触发预警</span></div><p class="mpc-hint">按「海外仓 + SKU + 团队」实时可用库存扫描；0 命中时不推送。</p></div></div>';
      }

      if (scene.id === 'SC_ALERT_OVERSELL') {
        html += '<div class="mpc-form-row is-top"><span class="mpc-form-label"><em>*</em>连续超卖天数</span><div class="mpc-form-control"><div class="mpc-inline-input"><span>连续超卖 ≥</span><input id="cfgConsecutiveDays" type="number" min="1" max="30" class="mpc-input is-short" value="' + esc(scene.consecutiveDays) + '"><span>天触发预警（1～30 天）</span></div><p class="mpc-hint">与【库存报表 → 跨团队与分摊汇总】连续超卖天数同源口径。</p></div></div>';
      }

      html += '<div class="mpc-form-row is-top"><span class="mpc-form-label"><em>*</em>动态接收角色</span><div class="mpc-form-control"><div class="mpc-check-group">' +
        ROLE_OPTIONS.map(function (r) {
          var checked = (scene.roles || []).indexOf(r) >= 0;
          return '<label class="mpc-check-item"><input type="checkbox" name="cfgRole" value="' + esc(r) + '"' + (checked ? ' checked' : '') + '> ' + esc(r) + '</label>';
        }).join('') +
      '</div></div></div>';

      html += '<div class="mpc-form-row is-top"><span class="mpc-form-label">指定接收员工</span><div class="mpc-form-control"><div class="mpc-check-group">' +
        STAFF_OPTIONS.map(function (st) {
          var checked = (scene.staffs || []).indexOf(st) >= 0;
          return '<label class="mpc-check-item"><input type="checkbox" name="cfgStaff" value="' + esc(st) + '"' + (checked ? ' checked' : '') + '> ' + esc(st) + '</label>';
        }).join('') +
      '</div><p class="mpc-hint">动态角色与指定员工取并集去重，均通过飞书应用机器人推个人私聊。</p></div></div>';
    }

    html += '<p id="cfgFormError" class="mpc-form-error"></p>';
    document.getElementById('configDialogBody').innerHTML = html;

    // 互斥联动：勾选“全部启用海外仓”时取消具体仓库；勾选具体仓库时取消“全部”
    var whInputs = document.querySelectorAll('input[name="cfgWh"]');
    whInputs.forEach(function (box) {
      box.addEventListener('change', function () {
        if (box.value === '全部启用海外仓' && box.checked) {
          whInputs.forEach(function (other) { if (other !== box) other.checked = false; });
        } else if (box.value !== '全部启用海外仓' && box.checked) {
          whInputs.forEach(function (other) { if (other.value === '全部启用海外仓') other.checked = false; });
        }
      });
    });

    document.getElementById('configMask').hidden = false;
  }

  function closeConfigDialog() {
    document.getElementById('configMask').hidden = true;
    state.editingId = '';
  }

  function saveConfig() {
    var scene = state.scenes.find(function (x) { return x.id === state.editingId; });
    if (!scene) return;
    var errEl = document.getElementById('cfgFormError');
    errEl.textContent = '';
    var changes = [];

    if (scene.category === '审核') {
      var win = Number(document.getElementById('cfgWindowMinutes').value);
      if (!Number.isInteger(win) || win < 5 || win > 10) {
        errEl.textContent = '聚合窗口时长须为 5～10 之间的整数分钟';
        return;
      }
      if (win !== scene.windowMinutes) {
        changes.push('聚合窗口：' + scene.windowMinutes + ' 分钟 → ' + win + ' 分钟');
        scene.windowMinutes = win;
      }
    } else {
      var pushTime = document.getElementById('cfgPushTime').value;
      if (!pushTime) {
        errEl.textContent = '请设置每日推送时间';
        return;
      }
      var roles = Array.prototype.slice.call(document.querySelectorAll('input[name="cfgRole"]:checked')).map(function (el) { return el.value; });
      var staffs = Array.prototype.slice.call(document.querySelectorAll('input[name="cfgStaff"]:checked')).map(function (el) { return el.value; });
      if (!roles.length && !staffs.length) {
        errEl.textContent = '请至少配置 1 项接收人规则（动态角色或指定员工）';
        return;
      }

      if (scene.id === 'SC_ALERT_LOW_STOCK') {
        var whs = Array.prototype.slice.call(document.querySelectorAll('input[name="cfgWh"]:checked')).map(function (el) { return el.value; });
        if (!whs.length) {
          errEl.textContent = '请至少选择 1 个适用海外仓范围';
          return;
        }
        var qty = Number(document.getElementById('cfgThresholdQty').value);
        if (!Number.isInteger(qty) || qty < 0) {
          errEl.textContent = '安全库存阈值须为大于等于 0 的整数';
          return;
        }
        if (qty !== scene.thresholdQty) {
          changes.push('安全库存阈值：' + scene.thresholdQty + ' 件 → ' + qty + ' 件');
          scene.thresholdQty = qty;
        }
        if (whs.join(',') !== (scene.warehouses || []).join(',')) {
          changes.push('适用海外仓：' + (scene.warehouses || []).join('、') + ' → ' + whs.join('、'));
          scene.warehouses = whs;
        }
      }

      if (scene.id === 'SC_ALERT_OVERSELL') {
        var days = Number(document.getElementById('cfgConsecutiveDays').value);
        if (!Number.isInteger(days) || days < 1 || days > 30) {
          errEl.textContent = '连续超卖天数须为 1～30 之间的整数';
          return;
        }
        if (days !== scene.consecutiveDays) {
          changes.push('连续超卖天数：' + scene.consecutiveDays + ' 天 → ' + days + ' 天');
          scene.consecutiveDays = days;
        }
      }

      if (pushTime !== scene.pushTime) {
        changes.push('每日推送时间：' + scene.pushTime + ' → ' + pushTime);
        scene.pushTime = pushTime;
      }
      var oldRec = (scene.roles || []).concat(scene.staffs || []).join('、') || '未填写';
      var newRec = roles.concat(staffs).join('、') || '未填写';
      if (oldRec !== newRec) {
        changes.push('接收人：' + oldRec + ' → ' + newRec);
        scene.roles = roles;
        scene.staffs = staffs;
      }
    }

    if (changes.length) {
      addLog('【' + scene.name + '】' + changes.join('；'));
    } else {
      saveState();
    }
    closeConfigDialog();
    renderTable();
    showToast('配置已保存，将对后续触发的消息生效');
  }

  function openPreviewDialog(id) {
    var scene = state.scenes.find(function (x) { return x.id === id; });
    if (!scene) return;
    document.getElementById('previewDialogTitle').textContent = '飞书私聊卡片预览 · ' + scene.name;

    var headCls = scene.category === '审核' ? 'is-approval' : scene.category === '库存预警' ? 'is-alert' : 'is-report';
    var cardTitle = '';
    var kpis = [];
    var rows = [];
    var btnText = '前往中台处理';
    var footNote = '';

    if (scene.category === '审核') {
      cardTitle = '您有 4 笔待审核单据待处理';
      kpis = [
        { label: '本次汇总单据', value: '4 笔' },
        { label: '当前场景', value: scene.name.replace('待审核', '').replace('待确认', '').replace('待复核', '') },
        { label: '聚合窗口', value: scene.windowMinutes + ' 分钟' }
      ];
      rows = [
        '• [' + scene.name.replace('待审核', '').replace('待确认', '').replace('待复核', '') + '] PO20261229001 · 发起人：林小雨 · 10:15',
        '• [' + scene.name.replace('待审核', '').replace('待确认', '').replace('待复核', '') + '] PO20261229002 · 发起人：林小雨 · 10:12',
        '• [损益单] SY20261229008 · 发起人：王倩 · 09:50',
        '• [调拨单] TR20261229012 · 发起人：陈默 · 09:42'
      ];
      btnText = '前往中台审核';
      footNote = '仅摘要展示，请前往中台完成审批';
    } else if (scene.id === 'SC_ALERT_LOW_STOCK') {
      cardTitle = '海外仓低库存/归零预警（共 12 个 SKU）';
      kpis = [
        { label: '已归零 SKU', value: '5 个' },
        { label: '低库存（≤' + scene.thresholdQty + '件）', value: '7 个' },
        { label: '涉及海外仓', value: '3 个' }
      ];
      rows = [
        '• 美国西部仓 · FF123456 · TikTok 团队 · 可用 0 件（已归零）',
        '• 波兰华沙仓 · U00US160015 · eBay 团队 · 可用 0 件（已归零）',
        '• 美国东部仓 · U00US260010 · 独立站团队 · 可用 3 件',
        '• 英国伯明翰仓 · 140US260008 · 亚马逊团队 · 可用 6 件'
      ];
      btnText = '前往库存查询';
      footNote = '每日 ' + scene.pushTime + ' 定时汇总推送 · 请及时清零或下架';
    } else if (scene.id === 'SC_ALERT_OVERSELL') {
      cardTitle = '连续跨团队超卖预警（共 3 个 SKU）';
      kpis = [
        { label: '连续 ≥' + scene.consecutiveDays + ' 天 SKU', value: '3 个' },
        { label: '累计跨团队借货', value: '42 件' },
        { label: '最长连续超卖', value: '5 天' }
      ];
      rows = [
        '• 美国西部仓 · FF123456 · TikTok 团队 · 连续超卖 5 天（昨日 -18 件）',
        '• 英国伯明翰仓 · U00US260010 · eBay 团队 · 连续超卖 3 天（昨日 -9 件）',
        '• 波兰华沙仓 · U00US160015 · 独立站团队 · 连续超卖 ' + scene.consecutiveDays + ' 天（昨日 -6 件）'
      ];
      btnText = '前往库存报表';
      footNote = '每日 ' + scene.pushTime + ' 定时推送 · 连续超卖请立即核查店铺链接';
    } else {
      cardTitle = '跨团队与分摊汇总日报（2026-12-28）';
      kpis = [
        { label: '昨日跨团队借货', value: '86 件' },
        { label: '涉及 SKU / 单据', value: '9 / 14' },
        { label: '比例分摊总量', value: '+12 件' }
      ];
      rows = [
        '• 美西仓 · FF123456 · TikTok → 亚马逊团队 · 扣减 -18 件',
        '• 英国仓 · U00US260010 · eBay → 独立站团队 · 扣减 -14 件',
        '• 波兰仓 · 140US260008 · 比例分摊（盘盈入库） · +12 件'
      ];
      btnText = '查看完整日报';
      footNote = '每日 ' + scene.pushTime + ' 推送昨日 T-1 数据 · 0 命中自动静默';
    }

    document.getElementById('previewDialogBody').innerHTML =
      '<div class="feishu-chat-meta"><span class="feishu-bot-avatar">中</span><div><strong>供应链中台助手（飞书应用机器人）</strong> · 个人私聊消息</div></div>' +
      '<div class="feishu-card">' +
        '<div class="feishu-card-head ' + headCls + '"><span>' + esc(cardTitle) + '</span><small>汇总卡片</small></div>' +
        '<div class="feishu-card-body">' +
          '<div class="feishu-kpi-row">' + kpis.map(function (k) {
            return '<div class="feishu-kpi"><span>' + esc(k.label) + '</span><strong>' + esc(k.value) + '</strong></div>';
          }).join('') + '</div>' +
          '<div class="feishu-list-block"><h4>摘要明细（最多展示前 5 条）</h4><ul>' +
            rows.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') +
          '</ul></div>' +
        '</div>' +
        '<div class="feishu-card-foot"><span>' + esc(footNote) + '</span><button type="button" class="feishu-action-btn" data-preview-jump="' + esc(scene.route) + '">' + esc(btnText) + '</button></div>' +
      '</div>';

    document.getElementById('previewMask').hidden = false;
  }

  function closePreviewDialog() {
    document.getElementById('previewMask').hidden = true;
  }

  function openLogDialog() {
    state.logPage = 1;
    renderLogs();
    document.getElementById('logMask').hidden = false;
  }

  function closeLogDialog() {
    document.getElementById('logMask').hidden = true;
  }

  function renderLogs() {
    var total = state.logs.length;
    var totalPages = Math.max(1, Math.ceil(total / state.logPageSize));
    if (state.logPage > totalPages) state.logPage = totalPages;
    var start = (state.logPage - 1) * state.logPageSize;
    var rows = state.logs.slice(start, start + state.logPageSize);

    document.getElementById('logTableBody').innerHTML = rows.length ? rows.map(function (l) {
      return '<tr><td>' + esc(l.type) + '</td><td>' + esc(l.content) + '</td><td>' + esc(l.operator) + '</td><td>' + esc(l.time) + '</td></tr>';
    }).join('') : '<tr><td colspan="4" style="text-align:center;color:#909399;padding:32px;">暂无操作日志</td></tr>';

    document.getElementById('logTotalText').textContent = '共 ' + total + ' 条';
    renderPager(document.getElementById('logPager'), state.logPage, totalPages, function (p) {
      state.logPage = p;
      renderLogs();
    });
  }

  function bindEvents() {
    document.getElementById('searchBtn').addEventListener('click', function () {
      state.filters.category = document.getElementById('categoryFilter').value;
      state.filters.keyword = document.getElementById('keywordFilter').value.trim();
      state.filters.triggerType = document.getElementById('triggerFilter').value;
      state.filters.status = document.getElementById('statusFilter').value;
      state.page = 1;
      renderTable();
    });

    document.getElementById('resetBtn').addEventListener('click', function () {
      state.filters = { category: '', keyword: '', triggerType: '', status: '' };
      document.getElementById('categoryFilter').value = '';
      document.getElementById('keywordFilter').value = '';
      document.getElementById('triggerFilter').value = '';
      document.getElementById('statusFilter').value = '';
      state.page = 1;
      renderTable();
    });

    document.getElementById('keywordFilter').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('searchBtn').click();
    });

    document.getElementById('openLogBtn').addEventListener('click', openLogDialog);
    document.getElementById('saveConfigBtn').addEventListener('click', saveConfig);

    document.getElementById('tableBody').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;
      var action = btn.dataset.action;
      var id = btn.dataset.id;
      if (action === 'toggle') handleToggle(id);
      if (action === 'config') openConfigDialog(id);
      if (action === 'preview') openPreviewDialog(id);
    });

    document.querySelectorAll('[data-close-config]').forEach(function (btn) {
      btn.addEventListener('click', closeConfigDialog);
    });
    document.querySelectorAll('[data-close-preview]').forEach(function (btn) {
      btn.addEventListener('click', closePreviewDialog);
    });
    document.querySelectorAll('[data-close-log]').forEach(function (btn) {
      btn.addEventListener('click', closeLogDialog);
    });

    document.getElementById('previewDialogBody').addEventListener('click', function (e) {
      var jumpBtn = e.target.closest('[data-preview-jump]');
      if (!jumpBtn) return;
      var route = jumpBtn.dataset.previewJump;
      closePreviewDialog();
      if (window.parent !== window) {
        window.parent.postMessage({ type: 'prototype:navigate', page: route }, '*');
      } else {
        showToast('预览跳转演示：目标页面路由「' + route + '」');
      }
    });

    ['configMask', 'previewMask', 'logMask'].forEach(function (maskId) {
      document.getElementById(maskId).addEventListener('click', function (e) {
        if (e.target.id === maskId) e.target.hidden = true;
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!document.getElementById('configMask').hidden) closeConfigDialog();
      if (!document.getElementById('previewMask').hidden) closePreviewDialog();
      if (!document.getElementById('logMask').hidden) closeLogDialog();
    });
  }

  bindEvents();
  renderTable();
})();
