(function (global) {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function closeMask(mask, returnFocus) {
    if (!mask) return;
    mask.remove();
    if (returnFocus && typeof returnFocus.focus === 'function') returnFocus.focus();
  }

  function importConfig(options) {
    return Object.assign({
      title: '导入数据',
      guideTitle: '第一步：使用标准模板整理数据',
      guideText: '请勿修改模板表头。支持 .xlsx 文件，单次仅导入一个文件。',
      idleText: '尚未选择文件',
      subtitle: '',
      intro: '',
      previewHint: '',
      accepted: '.xlsx',
      downloadLabel: '下载模板',
      nextLabel: '下一步：预览',
      previewTab: false,
      parsePreview: null,
      onDownload: function () {},
      onConfirm: function () {},
      onRequestPreview: function () {},
      onPreviewChange: null
    }, options || {});
  }

  /** Shared transfer-order import flow. It can mount inside an existing dialog. */
  function createImportFlow(options) {
    var config = importConfig(options);
    var selectedFile = null;
    var previewData = null;
    var previewError = '';
    var parsing = false;
    var parseToken = 0;

    function mount(body, footer, handlers) {
      var actions = Object.assign({ onClose: function () {} }, handlers || {});

      function previewHtml(hasFile) {
        if (!hasFile || !config.parsePreview) return '';
        if (parsing) return '<div class="ui-import__preview"><span class="ui-import__preview-meta">正在校验文件…</span></div>';
        if (previewError) return '<div class="ui-import__preview"><span class="ui-import__preview-errors">' + escapeHtml(previewError) + '</span></div>';
        if (!previewData) return '';
        var cols = previewData.columns || [];
        var rows = (previewData.rows || []).slice(0, 5);
        var errors = previewData.errors || [];
        return '<div class="ui-import__preview">'
          + '<div class="ui-import__preview-head"><div class="ui-import__card-title"><span class="ui-import__bar"></span>数据预览</div><span class="ui-import__preview-meta">共 ' + previewData.total + ' 行' + (errors.length ? '，' + errors.length + ' 行需修正' : '，校验通过') + '</span></div>'
          + '<div class="ui-import__preview-scroll"><table class="ui-import__preview-table"><thead><tr>' + cols.map(function (col) { return '<th>' + escapeHtml(col) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (row) { return '<tr>' + row.map(function (cell) { return '<td>' + escapeHtml(cell) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'
          + (previewData.total > rows.length ? '<div class="ui-import__preview-more">仅预览前 ' + rows.length + ' 行</div>' : '')
          + (errors.length ? '<div class="ui-import__preview-errors">' + errors.slice(0, 3).map(function (item) { return escapeHtml(item); }).join('；') + (errors.length > 3 ? ' 等' : '') + '</div>' : '')
          + '</div>';
      }

      function canConfirm(hasFile) {
        if (!hasFile || parsing) return false;
        if (!config.parsePreview) return true;
        var hasValidRow = typeof previewData.validCount !== 'number' || previewData.validCount > 0;
        return Boolean(previewData) && !previewError && !(previewData.errors || []).length && hasValidRow;
      }

      function state() {
        return { file: selectedFile, parsing: parsing, preview: previewData, error: previewError, canConfirm: canConfirm(Boolean(selectedFile)) };
      }

      function renderPreview(container) {
        if (!container) return;
        if (!selectedFile) {
          container.innerHTML = '<div class="ui-import__preview"><span class="ui-import__preview-meta">请先在「导入」页签选择文件</span></div>';
          return;
        }
        if (parsing) {
          container.innerHTML = '<div class="ui-import__preview"><span class="ui-import__preview-meta">正在校验文件…</span></div>';
          return;
        }
        if (previewError) {
          container.innerHTML = '<div class="ui-import__preview"><span class="ui-import__preview-errors">' + escapeHtml(previewError) + '</span></div>';
          return;
        }
        if (!previewData) { container.innerHTML = ''; return; }
        var cols = previewData.columns || [];
        var rows = previewData.rows || [];
        var rowErrors = previewData.rowErrors || [];
        var rowStates = previewData.rowStates || [];
        var errors = previewData.errors || [];
        var counts = '共 ' + previewData.total + ' 行';
        if (previewData.duplicateCount) counts += '，重复过滤 ' + previewData.duplicateCount + ' 行';
        if (errors.length) counts += '，需修正 ' + errors.length + ' 行';
        if (typeof previewData.validCount === 'number') counts += '，可导入 ' + previewData.validCount + ' 行';
        container.innerHTML = '<div class="ui-import__preview ui-import__preview--full">'
          + '<div class="ui-import__preview-head"><div class="ui-import__card-title"><span class="ui-import__bar"></span>数据预览</div><span class="ui-import__preview-meta">' + escapeHtml(selectedFile.name) + ' · ' + counts + '</span></div>'
          + (config.previewHint ? '<div class="ui-import__preview-hint">' + escapeHtml(config.previewHint) + '</div>' : '')
          + '<div class="ui-import__preview-scroll"><table class="ui-import__preview-table"><thead><tr>' + cols.map(function (col) { return '<th>' + escapeHtml(col) + '</th>'; }).join('') + '</tr></thead><tbody>'
          + (rows.length ? rows.map(function (row, index) {
            var messages = rowErrors[index] || [];
            var rowState = rowStates[index] || (messages.length ? 'error' : '');
            var tip = rowState === 'error' ? messages.join('；') : (rowState === 'duplicate' ? '重复数据，已过滤，不会覆盖原记录' : '');
            return '<tr' + (rowState === 'error' ? ' class="is-error"' : rowState === 'duplicate' ? ' class="is-duplicate"' : '') + (tip ? ' title="' + escapeHtml(tip) + '"' : '') + '>' + row.map(function (cell) { return '<td>' + escapeHtml(cell) + '</td>'; }).join('') + '</tr>';
          }).join('') : '<tr><td colspan="' + Math.max(cols.length, 1) + '">文件中没有有效数据行</td></tr>')
          + '</tbody></table></div>'
          + (errors.length ? '<div class="ui-import__preview-errors ui-import__preview-errors--list">' + errors.map(function (item) { return '<div>' + escapeHtml(item) + '</div>'; }).join('') + '</div>' : '')
          + '</div>';
      }

      function confirm() {
        if (!canConfirm(Boolean(selectedFile))) return false;
        config.onConfirm(selectedFile, actions.onClose);
        return true;
      }

      function reset() {
        selectedFile = null;
        previewData = null;
        previewError = '';
        parsing = false;
        parseToken += 1;
        render();
      }

      function render() {
      var hasFile = Boolean(selectedFile);
      var canNext = hasFile && !parsing && !previewError && (!config.parsePreview || Boolean(previewData));
      var tipText = config.previewTab ? '选择文件后点击「下一步：预览」，系统将自动校验文件，校验通过后才能确认导入。' : '选择文件后点击「确认导入」，系统将自动校验文件，校验不通过会提示具体原因。';
      body.innerHTML = ''
        + (config.intro ? '<div class="ui-import__intro">' + escapeHtml(config.intro) + '</div>' : '')
        + '<div class="ui-import__steps"><div class="ui-import__step is-active"><span class="ui-import__step-number">1</span><span>下载模板</span></div><i class="ui-import__line"></i><div class="ui-import__step' + (hasFile ? ' is-active' : '') + '"><span class="ui-import__step-number">2</span><span>选择文件</span></div><i class="ui-import__line"></i><div class="ui-import__step' + (canConfirm(hasFile) ? ' is-active' : '') + '"><span class="ui-import__step-number">3</span><span>确认导入</span></div></div>'
        + '<div class="ui-import__guide"><strong>' + escapeHtml(config.guideTitle) + '</strong><p>' + escapeHtml(config.guideText) + '</p><button class="ui-button" data-ui-download type="button">' + escapeHtml(config.downloadLabel) + '</button></div>'
        + '<div class="ui-import__upload" data-ui-drop-zone><input data-ui-file type="file" accept="' + escapeHtml(config.accepted) + '" hidden><span class="ui-import__upload-icon">↥</span><span>将 Excel 文件拖到此处，或 <b class="ui-import__link" data-ui-choose>点击选择文件</b></span></div>'
        + '<p class="ui-import__tip">' + tipText + '</p>'
        + (hasFile && !config.parsePreview ? '<div class="ui-import__preview">已选择文件：' + escapeHtml(selectedFile.name) + '</div>' : '')
        + (config.previewTab ? (previewError ? '<div class="ui-import__preview"><span class="ui-import__preview-errors">' + escapeHtml(previewError) + '</span></div>' : '') : previewHtml(hasFile));
      var stateText = hasFile ? ('当前文件：' + escapeHtml(selectedFile.name) + (previewData && !parsing ? ' · 共 ' + previewData.total + ' 行' : '')) : escapeHtml(config.idleText);
      if (config.previewTab) {
        footer.innerHTML = '<span class="ui-import__summary">' + stateText + '</span><div><button class="ui-button" type="button" data-ui-close>取消</button><button class="ui-button ui-button--primary" type="button" data-ui-next ' + (canNext ? '' : 'disabled') + '>' + escapeHtml(config.nextLabel) + '</button></div>';
      } else {
        footer.innerHTML = '<span class="ui-import__summary">' + stateText + '</span><div><button class="ui-button" type="button" data-ui-close>取消</button><button class="ui-button ui-button--primary" type="button" data-ui-confirm ' + (canConfirm(hasFile) ? '' : 'disabled') + '>确认导入</button></div>';
      }

      var fileInput = body.querySelector('[data-ui-file]');
      var dropZone = body.querySelector('[data-ui-drop-zone]');
      function choose(file) {
        if (!file) return;
        selectedFile = file;
        previewData = null;
        previewError = '';
        parsing = Boolean(config.parsePreview);
        parseToken += 1;
        var token = parseToken;
        render();
        if (!config.parsePreview) return;
        Promise.resolve().then(function () { return config.parsePreview(file); }).then(function (data) {
          if (token !== parseToken) return;
          parsing = false;
          previewData = data || { columns: [], rows: [], total: 0, errors: [] };
          render();
        }).catch(function (error) {
          if (token !== parseToken) return;
          parsing = false;
          previewData = null;
          previewError = (error && error.message) || '文件解析失败';
          render();
        });
      }
      footer.querySelector('[data-ui-close]').addEventListener('click', actions.onClose);
      body.querySelector('[data-ui-download]').addEventListener('click', config.onDownload);
      body.querySelector('[data-ui-choose]').addEventListener('click', function () { fileInput.click(); });
      fileInput.addEventListener('change', function () { choose(fileInput.files && fileInput.files[0]); });
      dropZone.addEventListener('dragover', function (event) { event.preventDefault(); dropZone.classList.add('is-drag-over'); });
      dropZone.addEventListener('dragleave', function () { dropZone.classList.remove('is-drag-over'); });
      dropZone.addEventListener('drop', function (event) { event.preventDefault(); dropZone.classList.remove('is-drag-over'); choose(event.dataTransfer && event.dataTransfer.files[0]); });
      var next = footer.querySelector('[data-ui-next]');
      if (next) next.addEventListener('click', function () { if (canNext) config.onRequestPreview(state()); });
      var confirmButton = footer.querySelector('[data-ui-confirm]');
      if (confirmButton) confirmButton.addEventListener('click', function () { if (canConfirm(Boolean(selectedFile))) config.onConfirm(selectedFile, actions.onClose); });
      if (config.previewTab && typeof config.onPreviewChange === 'function') config.onPreviewChange(state());
      }
      render();
      return { render: render, getFile: function () { return selectedFile; }, getPreview: function () { return previewData; }, renderPreview: renderPreview, confirm: confirm, reset: reset, canConfirm: function () { return canConfirm(Boolean(selectedFile)); } };
    }
    return { config: config, mount: mount };
  }

  /** Reusable standalone three-step import dialog. It is the transfer-order import standard. */
  function openImportDialog(options) {
    var flow = createImportFlow(options);
    var config = flow.config;
    var trigger = document.activeElement;
    var mask = document.createElement('div');
    mask.className = 'ui-dialog-mask';
    mask.innerHTML = '<section class="ui-dialog ui-dialog--import' + (config.parsePreview ? ' ui-dialog--import-preview' : '') + '" role="dialog" aria-modal="true" aria-label="' + escapeHtml(config.title) + '"><header class="ui-dialog__header ui-import__header"><div><h2>' + escapeHtml(config.title) + '</h2>' + (config.subtitle ? '<p class="ui-import__subtitle">' + escapeHtml(config.subtitle) + '</p>' : '') + '</div><button class="ui-dialog__close" type="button" data-ui-close aria-label="关闭">×</button></header><div class="ui-dialog__body ui-import__body" data-ui-import-body></div><footer class="ui-dialog__footer ui-import__footer" data-ui-import-footer></footer></section>';
    function close() { closeMask(mask, trigger); }
    mask.addEventListener('click', function (event) { if (event.target === mask) closeMask(mask, trigger); });
    document.body.appendChild(mask);
    mask.querySelector('[data-ui-close]').addEventListener('click', close);
    flow.mount(mask.querySelector('[data-ui-import-body]'), mask.querySelector('[data-ui-import-footer]'), { onClose: close });
    mask.querySelector('[data-ui-close]').focus();
    return { close: function () { closeMask(mask, trigger); } };
  }

  /** Shared enterprise secondary confirmation dialog (replaces ad-hoc confirm modals across all pages). */
  function openConfirmDialog(options) {
    var cfg = Object.assign({
      title: '确认操作',
      message: '',
      subMessage: '',
      type: 'warning',
      confirmText: '确认',
      cancelText: '取消',
      confirmVariant: '',
      onConfirm: function () {},
      onCancel: function () {}
    }, options || {});
    var variant = cfg.confirmVariant || (cfg.type === 'danger' ? 'danger' : cfg.type === 'success' ? 'success' : 'primary');
    var iconChar = cfg.type === 'danger' || cfg.type === 'warning' ? '!' : '?';
    var trigger = document.activeElement;
    var mask = document.createElement('div');
    mask.className = 'ui-dialog-mask ui-dialog-mask--confirm';
    mask.innerHTML = ''
      + '<section class="ui-dialog ui-dialog--confirm" role="alertdialog" aria-modal="true" aria-label="' + escapeHtml(cfg.title) + '">'
      + '<div class="ui-confirm__main">'
      + '<span class="ui-confirm__icon ui-confirm__icon--' + escapeHtml(cfg.type) + '" aria-hidden="true">' + iconChar + '</span>'
      + '<div class="ui-confirm__content">'
      + '<div class="ui-confirm__head"><h2 class="ui-confirm__title">' + escapeHtml(cfg.title) + '</h2><button class="ui-confirm__close" type="button" data-ui-cancel aria-label="关闭">×</button></div>'
      + (cfg.message ? '<p class="ui-confirm__message">' + escapeHtml(cfg.message) + '</p>' : '')
      + (cfg.subMessage ? '<p class="ui-confirm__sub">' + escapeHtml(cfg.subMessage) + '</p>' : '')
      + '</div></div>'
      + '<footer class="ui-confirm__footer">'
      + '<button class="ui-button" type="button" data-ui-cancel>' + escapeHtml(cfg.cancelText) + '</button>'
      + '<button class="ui-button ui-button--' + escapeHtml(variant) + '" type="button" data-ui-confirm>' + escapeHtml(cfg.confirmText) + '</button>'
      + '</footer></section>';
    function close(fromCancel) {
      document.removeEventListener('keydown', onKeyDown);
      closeMask(mask, trigger);
      if (fromCancel && typeof cfg.onCancel === 'function') cfg.onCancel();
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') { event.stopPropagation(); close(true); }
    }
    mask.addEventListener('click', function (event) { if (event.target === mask) close(true); });
    mask.querySelectorAll('[data-ui-cancel]').forEach(function (btn) { btn.addEventListener('click', function () { close(true); }); });
    mask.querySelector('[data-ui-confirm]').addEventListener('click', function () {
      document.removeEventListener('keydown', onKeyDown);
      closeMask(mask, trigger);
      if (typeof cfg.onConfirm === 'function') cfg.onConfirm();
    });
    document.addEventListener('keydown', onKeyDown);
    document.body.appendChild(mask);
    mask.querySelector('[data-ui-confirm]').focus();
    return { close: function () { close(false); } };
  }

  /** Unified document void confirmation dialog shared by all order types. */
  function openVoidConfirmDialog(options) {
    var cfg = Object.assign({
      docType: '单据',
      count: 1,
      docNo: '',
      subMessage: '作废后单据不可恢复，且不会产生库存或财务变动。',
      onConfirm: function () {}
    }, options || {});
    var target = cfg.count === 1 && cfg.docNo
      ? cfg.docType + ' ' + cfg.docNo
      : '已选择的 ' + cfg.count + ' 张' + cfg.docType;
    return openConfirmDialog({
      title: '作废' + cfg.docType,
      message: '确定作废' + target + '吗？',
      subMessage: cfg.subMessage,
      type: 'danger',
      confirmText: '确认作废',
      cancelText: '取消',
      onConfirm: cfg.onConfirm
    });
  }

  function inspectPage(root) {
    var scope = root || document;
    var issues = [];
    scope.querySelectorAll('.ui-query-card').forEach(function (card) {
      if (!card.querySelector('.ui-query-flow')) issues.push('查询卡片缺少 .ui-query-flow。');
    });
    scope.querySelectorAll('.ui-action-row').forEach(function (row) {
      if (getComputedStyle(row).backgroundColor !== 'rgba(0, 0, 0, 0)') issues.push('操作按钮区不应使用卡片底色。');
    });
    scope.querySelectorAll('.ui-dialog--import').forEach(function (dialog) {
      if (!dialog.querySelector('.ui-import__steps')) issues.push('导入弹窗未使用共享步骤条。');
    });
    return issues;
  }

  var elLocaleZhCn = {
    name: 'zh-cn',
    el: {
      colorpicker: { confirm: '确定', clear: '清空' },
      datepicker: {
        now: '此刻',
        today: '今天',
        cancel: '取消',
        clear: '清空',
        confirm: '确定',
        selectDate: '选择日期',
        selectTime: '选择时间',
        startDate: '开始日期',
        startTime: '开始时间',
        endDate: '结束日期',
        endTime: '结束时间',
        prevYear: '前一年',
        nextYear: '后一年',
        prevMonth: '上个月',
        nextMonth: '下个月',
        year: '年',
        month1: '1 月',
        month2: '2 月',
        month3: '3 月',
        month4: '4 月',
        month5: '5 月',
        month6: '6 月',
        month7: '7 月',
        month8: '8 月',
        month9: '9 月',
        month10: '10 月',
        month11: '11 月',
        month12: '12 月',
        weeks: { sun: '日', mon: '一', tue: '二', wed: '三', thu: '四', fri: '五', sat: '六' },
        months: { jan: '一月', feb: '二月', mar: '三月', apr: '四月', may: '五月', jun: '六月', jul: '七月', aug: '八月', sep: '九月', oct: '十月', nov: '十一月', dec: '十二月' }
      },
      select: { loading: '加载中', noMatch: '无匹配数据', noData: '无数据', placeholder: '请选择' },
      pagination: { goto: '前往', pagesize: '条/页', total: '共 {total} 条', pageClassifier: '页' },
      messagebox: { title: '提示', confirm: '确定', cancel: '取消', error: '输入的数据不合法!' },
      table: { emptyText: '暂无数据', confirmFilter: '筛选', resetFilter: '重置', clearFilter: '全部', sumText: '合计' },
      popconfirm: { confirmButtonText: '确定', cancelButtonText: '取消' }
    }
  };

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function formatYmd(date) {
    var m = String(date.getMonth() + 1).padStart(2, '0');
    var d = String(date.getDate()).padStart(2, '0');
    return date.getFullYear() + '-' + m + '-' + d;
  }

  function parseYmd(value) {
    if (!value || typeof value !== 'string') return null;
    var match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value.trim());
    if (!match) return null;
    var date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return isNaN(date.getTime()) ? null : date;
  }

  function createDateShortcuts() {
    return [
      {
        text: '今天',
        value: function () {
          var today = startOfDay(new Date());
          return [today, new Date(today)];
        }
      },
      {
        text: '昨天',
        value: function () {
          var d = startOfDay(new Date());
          d.setDate(d.getDate() - 1);
          return [d, new Date(d)];
        }
      },
      {
        text: '近 7 天',
        value: function () {
          var end = startOfDay(new Date());
          var start = new Date(end);
          start.setDate(start.getDate() - 6);
          return [start, end];
        }
      },
      {
        text: '近 30 天',
        value: function () {
          var end = startOfDay(new Date());
          var start = new Date(end);
          start.setDate(start.getDate() - 29);
          return [start, end];
        }
      },
      {
        text: '本月',
        value: function () {
          var now = startOfDay(new Date());
          var start = new Date(now.getFullYear(), now.getMonth(), 1);
          return [start, now];
        }
      },
      {
        text: '上月',
        value: function () {
          var now = new Date();
          var start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
          var end = new Date(now.getFullYear(), now.getMonth(), 0);
          return [start, end];
        }
      }
    ];
  }

  var dateRangePopover = null;
  var dateRangeState = null;

  function closeDateRangePicker() {
    if (dateRangePopover) dateRangePopover.hidden = true;
    dateRangeState = null;
  }

  function positionDateRangePopover(anchor) {
    if (!dateRangePopover || !anchor) return;
    var rect = anchor.getBoundingClientRect();
    dateRangePopover.hidden = false;
    var popRect = dateRangePopover.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var left = rect.left;
    if (left + popRect.width > vw - 12) left = Math.max(12, vw - popRect.width - 12);
    var top = rect.bottom + 6;
    if (top + popRect.height > vh - 12 && rect.top - popRect.height - 6 >= 12) {
      top = rect.top - popRect.height - 6;
    }
    dateRangePopover.style.left = Math.round(left) + 'px';
    dateRangePopover.style.top = Math.round(Math.max(12, top)) + 'px';
  }

  function buildMonthPanelHtml(year, month, side, rangeStart, rangeEnd, todayStr) {
    var firstDay = new Date(year, month, 1).getDay();
    var daysInMonth = new Date(year, month + 1, 0).getDate();
    var prevDays = new Date(year, month, 0).getDate();
    var cells = [];
    for (var i = firstDay - 1; i >= 0; i--) {
      var prevDate = new Date(year, month - 1, prevDays - i);
      cells.push({ label: prevDays - i, ymd: formatYmd(prevDate), other: true });
    }
    for (var d = 1; d <= daysInMonth; d++) {
      cells.push({ label: d, ymd: formatYmd(new Date(year, month, d)), other: false });
    }
    var nextDay = 1;
    while (cells.length < 42) {
      var nextDate = new Date(year, month + 1, nextDay);
      cells.push({ label: nextDay, ymd: formatYmd(nextDate), other: true });
      nextDay += 1;
    }
    var leftNav = side === 'left'
      ? '<div class="ui-daterange-nav-group"><button type="button" class="ui-daterange-nav" data-dr-nav="prev-year" aria-label="前一年">«</button><button type="button" class="ui-daterange-nav" data-dr-nav="prev-month" aria-label="上个月">‹</button></div>'
      : '<div class="ui-daterange-nav-group"></div>';
    var rightNav = side === 'right'
      ? '<div class="ui-daterange-nav-group ui-daterange-nav-group--right"><button type="button" class="ui-daterange-nav" data-dr-nav="next-month" aria-label="下个月">›</button><button type="button" class="ui-daterange-nav" data-dr-nav="next-year" aria-label="后一年">»</button></div>'
      : '<div class="ui-daterange-nav-group ui-daterange-nav-group--right"></div>';
    var dayHtml = cells.map(function (cell) {
      var cls = ['ui-daterange-cell'];
      if (cell.other) cls.push('is-other');
      if (cell.ymd === todayStr) cls.push('is-today');
      if (!cell.other && rangeStart && rangeEnd) {
        if (cell.ymd === rangeStart) cls.push('is-start');
        if (cell.ymd === rangeEnd) cls.push('is-end');
        if (cell.ymd > rangeStart && cell.ymd < rangeEnd) cls.push('is-in-range');
      } else if (!cell.other && rangeStart && cell.ymd === rangeStart) {
        cls.push('is-start', 'is-end');
      }
      return '<button type="button" class="' + cls.join(' ') + '" data-dr-date="' + cell.ymd + '"><span>' + cell.label + '</span></button>';
    }).join('');
    return '<div class="ui-daterange-panel">'
      + '<div class="ui-daterange-head">' + leftNav + '<div class="ui-daterange-title">' + year + ' 年 ' + (month + 1) + ' 月</div>' + rightNav + '</div>'
      + '<div class="ui-daterange-week"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>'
      + '<div class="ui-daterange-days">' + dayHtml + '</div>'
      + '</div>';
  }

  function renderDateRangePopover() {
    if (!dateRangePopover || !dateRangeState) return;
    var leftDate = new Date(dateRangeState.viewYear, dateRangeState.viewMonth, 1);
    var rightDate = new Date(dateRangeState.viewYear, dateRangeState.viewMonth + 1, 1);
    var todayStr = formatYmd(startOfDay(new Date()));
    var rangeStart = dateRangeState.pendingStart || dateRangeState.start || '';
    var rangeEnd = dateRangeState.pendingStart ? (dateRangeState.hoverDate || dateRangeState.pendingStart) : (dateRangeState.end || '');
    if (rangeStart && rangeEnd && rangeStart > rangeEnd) {
      var tmp = rangeStart;
      rangeStart = rangeEnd;
      rangeEnd = tmp;
    }
    var shortcutsHtml = createDateShortcuts().map(function (item, idx) {
      return '<button type="button" class="ui-daterange-shortcut" data-dr-shortcut="' + idx + '">' + escapeHtml(item.text) + '</button>';
    }).join('');
    dateRangePopover.innerHTML = '<div class="ui-daterange-sidebar">' + shortcutsHtml + '</div>'
      + '<div class="ui-daterange-panels">'
      + buildMonthPanelHtml(leftDate.getFullYear(), leftDate.getMonth(), 'left', rangeStart, rangeEnd, todayStr)
      + buildMonthPanelHtml(rightDate.getFullYear(), rightDate.getMonth(), 'right', rangeStart, rangeEnd, todayStr)
      + '</div>';
  }

  function ensureDateRangePopover() {
    if (dateRangePopover) return dateRangePopover;
    dateRangePopover = document.createElement('div');
    dateRangePopover.className = 'ui-daterange-popover';
    dateRangePopover.setAttribute('role', 'dialog');
    dateRangePopover.setAttribute('aria-label', '选择日期范围');
    dateRangePopover.hidden = true;
    document.body.appendChild(dateRangePopover);

    dateRangePopover.addEventListener('click', function (event) {
      event.stopPropagation();
      if (!dateRangeState) return;
      var shortcutBtn = event.target.closest('[data-dr-shortcut]');
      if (shortcutBtn) {
        var shortcut = createDateShortcuts()[Number(shortcutBtn.dataset.drShortcut)];
        if (shortcut) {
          var pair = shortcut.value();
          var s = formatYmd(pair[0]);
          var e = formatYmd(pair[1]);
          var cb = dateRangeState.onSelect;
          closeDateRangePicker();
          if (cb) cb(s, e);
        }
        return;
      }
      var navBtn = event.target.closest('[data-dr-nav]');
      if (navBtn) {
        var action = navBtn.dataset.drNav;
        if (action === 'prev-year') dateRangeState.viewYear -= 1;
        if (action === 'next-year') dateRangeState.viewYear += 1;
        if (action === 'prev-month') {
          var prev = new Date(dateRangeState.viewYear, dateRangeState.viewMonth - 1, 1);
          dateRangeState.viewYear = prev.getFullYear();
          dateRangeState.viewMonth = prev.getMonth();
        }
        if (action === 'next-month') {
          var next = new Date(dateRangeState.viewYear, dateRangeState.viewMonth + 1, 1);
          dateRangeState.viewYear = next.getFullYear();
          dateRangeState.viewMonth = next.getMonth();
        }
        renderDateRangePopover();
        return;
      }
      var dayBtn = event.target.closest('[data-dr-date]');
      if (dayBtn) {
        var picked = dayBtn.dataset.drDate;
        if (!dateRangeState.pendingStart) {
          dateRangeState.pendingStart = picked;
          dateRangeState.hoverDate = picked;
          renderDateRangePopover();
        } else {
          var startVal = dateRangeState.pendingStart;
          var endVal = picked;
          if (startVal > endVal) {
            var swap = startVal;
            startVal = endVal;
            endVal = swap;
          }
          var onSelect = dateRangeState.onSelect;
          closeDateRangePicker();
          if (onSelect) onSelect(startVal, endVal);
        }
      }
    });

    dateRangePopover.addEventListener('mouseover', function (event) {
      if (!dateRangeState || !dateRangeState.pendingStart) return;
      var dayBtn = event.target.closest('[data-dr-date]');
      if (dayBtn && dayBtn.dataset.drDate !== dateRangeState.hoverDate) {
        dateRangeState.hoverDate = dayBtn.dataset.drDate;
        renderDateRangePopover();
      }
    });

    document.addEventListener('click', function (event) {
      if (!dateRangePopover || dateRangePopover.hidden) return;
      if (dateRangePopover.contains(event.target)) return;
      if (dateRangeState && dateRangeState.anchor && dateRangeState.anchor.contains(event.target)) return;
      closeDateRangePicker();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && dateRangePopover && !dateRangePopover.hidden) closeDateRangePicker();
    });

    window.addEventListener('resize', function () {
      if (dateRangePopover && !dateRangePopover.hidden && dateRangeState && dateRangeState.anchor) {
        positionDateRangePopover(dateRangeState.anchor);
      }
    });

    return dateRangePopover;
  }

  function openDateRangePicker(options) {
    var cfg = options || {};
    ensureDateRangePopover();
    var baseDate = parseYmd(cfg.start) || startOfDay(new Date());
    dateRangeState = {
      anchor: cfg.anchor,
      start: cfg.start || '',
      end: cfg.end || '',
      pendingStart: '',
      hoverDate: '',
      viewYear: baseDate.getFullYear(),
      viewMonth: baseDate.getMonth(),
      onSelect: cfg.onSelect || function () {}
    };
    renderDateRangePopover();
    positionDateRangePopover(cfg.anchor);
  }

  function dispatchValueChange(input) {
    if (!input) return;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function isInsideModal(node) {
    return Boolean(node && node.closest('.modal, .dialog, .ui-dialog, .ui-dialog-mask, .sku-editor-mask, .el-dialog, [role="dialog"], [aria-modal="true"]'));
  }

  function enhanceDateRangePair(container, startInput, endInput) {
    if (!container || !startInput || !endInput) return;
    if (container.dataset.uiDaterangeEnhanced === 'true') return;
    container.dataset.uiDaterangeEnhanced = 'true';
    container.classList.add('ui-daterange-host');

    [startInput, endInput].forEach(function (input, idx) {
      if (input.type === 'date') {
        var existingVal = input.value || '';
        input.type = 'text';
        input.value = existingVal;
      }
      input.readOnly = true;
      input.autocomplete = 'off';
      if (!input.placeholder) input.placeholder = idx === 0 ? '开始日期' : '结束日期';
      input.classList.add('ui-daterange-input');
    });

    var clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'ui-daterange-clear';
    clearBtn.setAttribute('aria-label', '清除日期');
    clearBtn.textContent = '×';
    container.appendChild(clearBtn);

    function syncHasValue() {
      container.classList.toggle('has-value', Boolean(startInput.value || endInput.value));
    }
    syncHasValue();

    function openForContainer(event) {
      event.preventDefault();
      event.stopPropagation();
      openDateRangePicker({
        anchor: container,
        start: startInput.value,
        end: endInput.value,
        onSelect: function (startVal, endVal) {
          startInput.value = startVal;
          endInput.value = endVal;
          syncHasValue();
          dispatchValueChange(startInput);
          dispatchValueChange(endInput);
        }
      });
    }

    startInput.addEventListener('click', openForContainer);
    endInput.addEventListener('click', openForContainer);
    clearBtn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      startInput.value = '';
      endInput.value = '';
      syncHasValue();
      dispatchValueChange(startInput);
      dispatchValueChange(endInput);
      closeDateRangePicker();
    });

    // Sync clear button visibility when page reset clears values programmatically.
    container.addEventListener('mouseenter', syncHasValue);
    document.addEventListener('click', function () { setTimeout(syncHasValue, 0); });
  }

  function initDateRangePickers(root) {
    var scope = root || document;
    var candidates = scope.querySelectorAll('.date-group, .mapping-date-range, .date-range, .time-query, .query-date-item, .query-item, .query-panel, .query-card, .query-grid, .query-row, .toolbar, .search-bar, .filter-bar');
    candidates.forEach(function (box) {
      if (isInsideModal(box)) return;
      var inputs = Array.prototype.slice.call(box.querySelectorAll('input[type="date"]')).filter(function (el) {
        return !isInsideModal(el) && !el.closest('[data-ui-daterange-enhanced="true"]');
      });
      if (inputs.length === 2) {
        var host = inputs[0].parentElement === inputs[1].parentElement ? inputs[0].parentElement : box;
        enhanceDateRangePair(host, inputs[0], inputs[1]);
      }
    });
  }

  global.UIKit = Object.freeze({
    createImportFlow: createImportFlow,
    openImportDialog: openImportDialog,
    openConfirmDialog: openConfirmDialog,
    openVoidConfirmDialog: openVoidConfirmDialog,
    inspectPage: inspectPage,
    elLocaleZhCn: elLocaleZhCn,
    createDateShortcuts: createDateShortcuts,
    openDateRangePicker: openDateRangePicker,
    closeDateRangePicker: closeDateRangePicker,
    initDateRangePickers: initDateRangePickers,
    tokens: 'ui-kit.css'
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initDateRangePickers(document); });
  } else {
    initDateRangePickers(document);
  }
}(window));
