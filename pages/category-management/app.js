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

  /* 清洗后的 5 大正式一级类目 + 二级 + 三级初始数据（已剔除测试/脏类目） */
  var INITIAL_CATEGORIES = [
    // 1. 电弧焊
    { id: 'c-1', parentId: null, name: '电弧焊', code: 'ARCW', sort: 10, status: 'enabled', directSkuCount: 0, remark: '电弧焊整机、焊配、焊材、焊帽及防护主类目', updatedBy: '孟磊', updatedAt: '2026-12-01 10:15:00' },
    { id: 'c-1-1', parentId: 'c-1', name: 'MIG', code: 'MIG', sort: 10, status: 'enabled', directSkuCount: 0, remark: 'MIG 气体保护焊机', updatedBy: '孟磊', updatedAt: '2026-12-01 10:18:00' },
    { id: 'c-1-1-1', parentId: 'c-1-1', name: 'AC系列', code: 'MIG-AC', sort: 10, status: 'enabled', directSkuCount: 28, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:20:00' },
    { id: 'c-1-1-2', parentId: 'c-1-1', name: 'PRO系列', code: 'MIG-PRO', sort: 20, status: 'enabled', directSkuCount: 19, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:20:00' },
    { id: 'c-1-1-3', parentId: 'c-1-1', name: '全渠道定制', code: 'MIG-OMNI', sort: 30, status: 'enabled', directSkuCount: 33, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:20:00' },

    { id: 'c-1-2', parentId: 'c-1', name: 'TIG', code: 'TIG', sort: 20, status: 'enabled', directSkuCount: 0, remark: 'TIG 氩弧焊机', updatedBy: '孟磊', updatedAt: '2026-12-01 10:22:00' },
    { id: 'c-1-2-1', parentId: 'c-1-2', name: 'AC系列', code: 'TIG-AC', sort: 10, status: 'enabled', directSkuCount: 7, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:22:00' },
    { id: 'c-1-2-2', parentId: 'c-1-2', name: 'PRO系列', code: 'TIG-PRO', sort: 20, status: 'enabled', directSkuCount: 9, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:22:00' },

    { id: 'c-1-3', parentId: 'c-1', name: 'MMA', code: 'MMA', sort: 30, status: 'enabled', directSkuCount: 0, remark: '手工电弧焊机（ARC）', updatedBy: '孟磊', updatedAt: '2026-12-01 10:25:00' },
    { id: 'c-1-3-1', parentId: 'c-1-3', name: 'AC系列', code: 'MMA-AC', sort: 10, status: 'enabled', directSkuCount: 18, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:25:00' },
    { id: 'c-1-3-2', parentId: 'c-1-3', name: 'PRO系列', code: 'MMA-PRO', sort: 20, status: 'enabled', directSkuCount: 10, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:25:00' },
    { id: 'c-1-3-3', parentId: 'c-1-3', name: '全渠道定制', code: 'MMA-OMNI', sort: 30, status: 'enabled', directSkuCount: 25, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:25:00' },

    { id: 'c-1-4', parentId: 'c-1', name: 'CUT', code: 'CUT', sort: 40, status: 'enabled', directSkuCount: 0, remark: '等离子切割机', updatedBy: '孟磊', updatedAt: '2026-12-01 10:28:00' },
    { id: 'c-1-4-1', parentId: 'c-1-4', name: 'AC系列', code: 'CUT-AC', sort: 10, status: 'enabled', directSkuCount: 24, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:28:00' },
    { id: 'c-1-4-2', parentId: 'c-1-4', name: 'PRO系列', code: 'CUT-PRO', sort: 20, status: 'enabled', directSkuCount: 17, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:28:00' },

    { id: 'c-1-5', parentId: 'c-1', name: '焊配', code: 'WACC', sort: 50, status: 'enabled', directSkuCount: 0, remark: '各工艺焊枪及枪配件、钨针、气表等', updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },
    { id: 'c-1-5-1', parentId: 'c-1-5', name: 'MIG焊配', code: 'WACC-MIG', sort: 10, status: 'enabled', directSkuCount: 78, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },
    { id: 'c-1-5-2', parentId: 'c-1-5', name: 'TIG焊配', code: 'WACC-TIG', sort: 20, status: 'enabled', directSkuCount: 105, remark: '含 TIG 枪、配件、钨针、脚踏开关', updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },
    { id: 'c-1-5-3', parentId: 'c-1-5', name: 'ARC焊配', code: 'WACC-ARC', sort: 30, status: 'enabled', directSkuCount: 14, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },
    { id: 'c-1-5-4', parentId: 'c-1-5', name: 'CUT焊配', code: 'WACC-CUT', sort: 40, status: 'enabled', directSkuCount: 21, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:30:00' },

    { id: 'c-1-6', parentId: 'c-1', name: '定制焊配', code: 'CWACC', sort: 60, status: 'enabled', directSkuCount: 0, remark: '定制渠道焊配', updatedBy: '孟磊', updatedAt: '2026-12-01 10:32:00' },
    { id: 'c-1-6-1', parentId: 'c-1-6', name: '定制枪配件', code: 'CWACC-GUN', sort: 10, status: 'enabled', directSkuCount: 22, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:32:00' },

    { id: 'c-1-7', parentId: 'c-1', name: '焊材', code: 'WMAT', sort: 70, status: 'enabled', directSkuCount: 0, remark: '实芯/药芯焊丝、铝焊丝及电焊条', updatedBy: '程小成', updatedAt: '2026-12-01 10:35:00' },
    { id: 'c-1-7-1', parentId: 'c-1-7', name: 'MIG焊材', code: 'WMAT-MIG', sort: 10, status: 'enabled', directSkuCount: 75, remark: '', updatedBy: '程小成', updatedAt: '2026-12-01 10:35:00' },
    { id: 'c-1-7-2', parentId: 'c-1-7', name: 'TIG焊材', code: 'WMAT-TIG', sort: 20, status: 'enabled', directSkuCount: 25, remark: '', updatedBy: '程小成', updatedAt: '2026-12-01 10:35:00' },
    { id: 'c-1-7-3', parentId: 'c-1-7', name: 'MMA焊材', code: 'WMAT-MMA', sort: 30, status: 'enabled', directSkuCount: 34, remark: '', updatedBy: '程小成', updatedAt: '2026-12-01 10:35:00' },

    { id: 'c-1-8', parentId: 'c-1', name: '焊帽', code: 'WHM', sort: 80, status: 'enabled', directSkuCount: 0, remark: '自动变光焊帽及配件', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-1', parentId: 'c-1-8', name: '大屏', code: 'WHM-L', sort: 10, status: 'enabled', directSkuCount: 100, remark: '', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-2', parentId: 'c-1-8', name: '小屏', code: 'WHM-S', sort: 20, status: 'enabled', directSkuCount: 49, remark: '', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-3', parentId: 'c-1-8', name: '侧窗', code: 'WHM-X', sort: 30, status: 'enabled', directSkuCount: 40, remark: '', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-4', parentId: 'c-1-8', name: '面罩/翻盖', code: 'WHM-MF', sort: 40, status: 'enabled', directSkuCount: 12, remark: '', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },
    { id: 'c-1-8-5', parentId: 'c-1-8', name: '焊帽配件', code: 'WHM-ACC', sort: 50, status: 'enabled', directSkuCount: 27, remark: '保护片、头箍等', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:40:00' },

    { id: 'c-1-9', parentId: 'c-1', name: '焊接防护', code: 'WPRO', sort: 90, status: 'enabled', directSkuCount: 0, remark: '已合并原重复的「防护类」', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },
    { id: 'c-1-9-1', parentId: 'c-1-9', name: '帽子', code: 'WPRO-HAT', sort: 10, status: 'enabled', directSkuCount: 222, remark: '焊接帽、海盗帽、巴拉克拉法帽', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },
    { id: 'c-1-9-2', parentId: 'c-1-9', name: '服饰', code: 'WPRO-APP', sort: 20, status: 'enabled', directSkuCount: 115, remark: '夹克、衬衫、围裙等', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },
    { id: 'c-1-9-3', parentId: 'c-1-9', name: '手套', code: 'WPRO-GLV', sort: 30, status: 'enabled', directSkuCount: 38, remark: '', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },
    { id: 'c-1-9-4', parentId: 'c-1-9', name: '防护屏/防火毯', code: 'WPRO-SCR', sort: 40, status: 'enabled', directSkuCount: 17, remark: '', updatedBy: '冯小莹', updatedAt: '2026-12-01 10:45:00' },

    { id: 'c-1-10', parentId: 'c-1', name: '焊接工具', code: 'WTL', sort: 100, status: 'enabled', directSkuCount: 0, remark: '已合并原重复的「工具相关」', updatedBy: '孟磊', updatedAt: '2026-12-01 10:48:00' },
    { id: 'c-1-10-1', parentId: 'c-1-10', name: '钳子/锤子', code: 'WTL-PLR', sort: 10, status: 'enabled', directSkuCount: 24, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:48:00' },
    { id: 'c-1-10-2', parentId: 'c-1-10', name: '定位/测量', code: 'WTL-LOC', sort: 20, status: 'enabled', directSkuCount: 15, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:48:00' },
    { id: 'c-1-10-3', parentId: 'c-1-10', name: '线缆', code: 'WTL-CBL', sort: 30, status: 'enabled', directSkuCount: 8, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 10:48:00' },

    // 2. 激光焊
    { id: 'c-2', parentId: null, name: '激光焊', code: 'LASW', sort: 20, status: 'enabled', directSkuCount: 0, remark: '激光焊机及配套焊帽、焊配、防护', updatedBy: '孟磊', updatedAt: '2026-12-01 11:00:00' },
    { id: 'c-2-1', parentId: 'c-2', name: '激光焊机', code: 'LAS', sort: 10, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:00:00' },
    { id: 'c-2-1-1', parentId: 'c-2-1', name: '手持激光焊机', code: 'LAS-HH', sort: 10, status: 'enabled', directSkuCount: 2, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:00:00' },
    { id: 'c-2-2', parentId: 'c-2', name: '激光焊帽', code: 'LWH', sort: 20, status: 'enabled', directSkuCount: 0, remark: '独立激光焊帽类目', updatedBy: '孟磊', updatedAt: '2026-12-01 11:02:00' },
    { id: 'c-2-2-1', parentId: 'c-2-2', name: '激光全盔/半盔', code: 'LWH-HLM', sort: 10, status: 'enabled', directSkuCount: 4, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:02:00' },
    { id: 'c-2-2-2', parentId: 'c-2-2', name: '激光防护眼镜', code: 'LWH-GLS', sort: 20, status: 'enabled', directSkuCount: 2, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:02:00' },
    { id: 'c-2-3', parentId: 'c-2', name: '激光焊配', code: 'LACC', sort: 30, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:04:00' },
    { id: 'c-2-3-1', parentId: 'c-2-3', name: '激光焊枪', code: 'LACC-GUN', sort: 10, status: 'enabled', directSkuCount: 6, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:04:00' },
    { id: 'c-2-3-2', parentId: 'c-2-3', name: '激光镜片', code: 'LACC-LENS', sort: 20, status: 'enabled', directSkuCount: 12, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:04:00' },
    { id: 'c-2-4', parentId: 'c-2', name: '激光防护', code: 'LPRO', sort: 40, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:06:00' },
    { id: 'c-2-4-1', parentId: 'c-2-4', name: '激光防护屏', code: 'LPRO-SCR', sort: 10, status: 'enabled', directSkuCount: 4, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:06:00' },

    // 3. 通用工具
    { id: 'c-3', parentId: null, name: '通用工具', code: 'GTOOL', sort: 30, status: 'enabled', directSkuCount: 0, remark: '手动、电动、综合及火焰切割工具', updatedBy: '孟磊', updatedAt: '2026-12-01 11:10:00' },
    { id: 'c-3-1', parentId: 'c-3', name: '手动工具', code: 'HTOOL', sort: 10, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:10:00' },
    { id: 'c-3-1-1', parentId: 'c-3-1', name: '常规手动工具', code: 'HTOOL-STD', sort: 10, status: 'enabled', directSkuCount: 6, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:10:00' },
    { id: 'c-3-2', parentId: 'c-3', name: '电动工具', code: 'PTOOL', sort: 20, status: 'enabled', directSkuCount: 0, remark: '摩锐斯及锂电工具线', updatedBy: '孟磊', updatedAt: '2026-12-01 11:12:00' },
    { id: 'c-3-2-1', parentId: 'c-3-2', name: '锂电角磨机', code: 'PTOOL-GRD', sort: 10, status: 'enabled', directSkuCount: 3, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:12:00' },
    { id: 'c-3-2-2', parentId: 'c-3-2', name: '锂电冲击扳手', code: 'PTOOL-WRN', sort: 20, status: 'enabled', directSkuCount: 2, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:12:00' },
    { id: 'c-3-2-3', parentId: 'c-3-2', name: '电链锯/吹叶机', code: 'PTOOL-SAW', sort: 30, status: 'enabled', directSkuCount: 2, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:12:00' },
    { id: 'c-3-3', parentId: 'c-3', name: '综合工具', code: 'CTOOL', sort: 30, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:14:00' },
    { id: 'c-3-3-1', parentId: 'c-3-3', name: '其他工具', code: 'CTOOL-OTH', sort: 10, status: 'enabled', directSkuCount: 34, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:14:00' },
    { id: 'c-3-4', parentId: 'c-3', name: '火焰切割', code: 'FLAME', sort: 40, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:16:00' },
    { id: 'c-3-4-1', parentId: 'c-3-4', name: '乙炔相关', code: 'FLAME-ACE', sort: 10, status: 'enabled', directSkuCount: 11, remark: '', updatedBy: '孟磊', updatedAt: '2026-12-01 11:16:00' },

    // 4. 通用物料
    { id: 'c-4', parentId: null, name: '通用物料', code: 'GMAT', sort: 40, status: 'enabled', directSkuCount: 0, remark: '包材、说明书及品牌周边物料', updatedBy: 'Admin', updatedAt: '2026-12-01 11:20:00' },
    { id: 'c-4-1', parentId: 'c-4', name: '包材资料', code: 'PKG', sort: 10, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: 'Admin', updatedAt: '2026-12-01 11:20:00' },
    { id: 'c-4-1-1', parentId: 'c-4-1', name: '外箱/内盒/说明书', code: 'PKG-BOX', sort: 10, status: 'enabled', directSkuCount: 15, remark: '', updatedBy: 'Admin', updatedAt: '2026-12-01 11:20:00' },
    { id: 'c-4-2', parentId: 'c-4', name: '品牌物料', code: 'BRND', sort: 20, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: 'Admin', updatedAt: '2026-12-01 11:22:00' },
    { id: 'c-4-2-1', parentId: 'c-4-2', name: '品牌贴纸/周边', code: 'BRND-MERCH', sort: 10, status: 'enabled', directSkuCount: 6, remark: '', updatedBy: 'Admin', updatedAt: '2026-12-01 11:22:00' },

    // 5. 汽修汽配
    { id: 'c-5', parentId: null, name: '汽修汽配', code: 'AUTO', sort: 50, status: 'enabled', directSkuCount: 0, remark: '汽修工具及车载电子', updatedBy: 'Admin', updatedAt: '2026-12-01 11:30:00' },
    { id: 'c-5-1', parentId: 'c-5', name: '汽修工具', code: 'ATOL', sort: 10, status: 'enabled', directSkuCount: 0, remark: '待扩展三级子类', updatedBy: 'Admin', updatedAt: '2026-12-01 11:30:00' },
    { id: 'c-5-2', parentId: 'c-5', name: '车载电子', code: 'AELE', sort: 20, status: 'enabled', directSkuCount: 0, remark: '', updatedBy: 'Admin', updatedAt: '2026-12-01 11:30:00' },
    { id: 'c-5-2-1', parentId: 'c-5-2', name: '车载电源/诊断', code: 'AELE-PWR', sort: 10, status: 'enabled', directSkuCount: 2, remark: '', updatedBy: 'Admin', updatedAt: '2026-12-01 11:30:00' }
  ];

  var state = {
    categories: INITIAL_CATEGORIES.map(function (c) {
      return Object.assign({}, c, {
        logs: [
          {
            type: '新增',
            content: '初始化标准类目（分类名称：' + c.name + '；分类编码：' + c.code + '；状态：' + (c.status === 'enabled' ? '启用' : '停用') + '）',
            operator: c.updatedBy,
            time: c.updatedAt
          }
        ]
      });
    }),
    viewMode: 'columns', // 默认三级分栏（级联选择器风格）: 'columns' | 'tree'
    expandedIds: new Set(['c-1', 'c-2', 'c-3', 'c-4', 'c-5']),
    filters: { keyword: '', level: '', status: '' },
    colFilters: { 1: '', 2: '', 3: '' },
    miller: { l1: 'c-1', l2: 'c-1-1', l3: 'c-1-1-1', focusId: 'c-1-1-1' },
    modalMode: 'create', // 'create' | 'edit'
    editingId: null,
    pendingConfirm: null,
    nextSeq: 100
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

  function getTotalSkuCount(id) {
    var node = byId(id);
    if (!node) return 0;
    var sum = Number(node.directSkuCount || 0);
    getDescendants(id).forEach(function (d) { sum += Number(d.directSkuCount || 0); });
    return sum;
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
    var st = state.filters.status;
    var hasFilter = Boolean(kw || lv || st);
    var matchedIds = new Set();
    var visibleIds = new Set();

    state.categories.forEach(function (cat) {
      var level = getLevel(cat);
      var okKw = !kw || cat.name.toLowerCase().indexOf(kw) >= 0 || cat.code.toLowerCase().indexOf(kw) >= 0;
      var okLv = !lv || level === lv;
      var okSt = !st || cat.status === st;
      if (okKw && okLv && okSt) {
        matchedIds.add(cat.id);
        getPathNodes(cat.id).forEach(function (n) { visibleIds.add(n.id); });
      }
    });

    return { hasFilter: hasFilter, matchedIds: matchedIds, visibleIds: visibleIds, keyword: state.filters.keyword.trim() };
  }

  /* ---------- 树形表格渲染 ---------- */
  function renderTreeTable() {
    var tbody = document.getElementById('treeTableBody');
    var emptyEl = document.getElementById('treeEmptyState');
    var filterInfo = computeFilterMatch();
    var rows = [];

    function walk(parentId) {
      getChildren(parentId).forEach(function (node) {
        if (filterInfo.hasFilter && !filterInfo.visibleIds.has(node.id)) return;
        var level = getLevel(node);
        var children = getChildren(node.id).filter(function (ch) {
          return !filterInfo.hasFilter || filterInfo.visibleIds.has(ch.id);
        });
        var hasChildren = children.length > 0;
        var isExpanded = filterInfo.hasFilter ? true : state.expandedIds.has(node.id);
        var skuTotal = getTotalSkuCount(node.id);
        var indent = (level - 1) * 24;
        var isMatch = filterInfo.hasFilter && filterInfo.matchedIds.has(node.id);

        var toggleHtml = hasChildren
          ? '<button type="button" class="tree-toggle" data-toggle-id="' + node.id + '" aria-label="' + (isExpanded ? '收起' : '展开') + '">' + (isExpanded ? '−' : '+') + '</button>'
          : '<span class="tree-toggle-placeholder">•</span>';

        var levelLabel = level === 1 ? '一级' : (level === 2 ? '二级' : '三级');
        var statusHtml = node.status === 'enabled'
          ? '<span class="status-pill status-pill--enabled">启用</span>'
          : '<span class="status-pill status-pill--disabled">停用</span>';
        var skuHtml = skuTotal > 0
          ? '<button type="button" class="sku-link" data-jump-sku="' + node.id + '" title="点击查看该分类下产品">' + skuTotal + '</button>'
          : '<span class="sku-zero">0</span>';

        var ops = [];
        if (level < MAX_LEVEL) {
          ops.push('<button type="button" class="ui-text-action" data-add-child="' + node.id + '">新增子分类</button>');
        }
        ops.push('<button type="button" class="ui-text-action" data-edit-id="' + node.id + '">编辑</button>');
        ops.push('<button type="button" class="ui-text-action" data-toggle-status="' + node.id + '">' + (node.status === 'enabled' ? '停用' : '启用') + '</button>');
        ops.push('<button type="button" class="ui-text-action ui-text-action--danger" data-delete-id="' + node.id + '">删除</button>');
        ops.push('<button type="button" class="ui-text-action" data-log-id="' + node.id + '">日志</button>');

        rows.push(
          '<tr class="is-level-' + level + (isMatch ? ' is-match' : '') + (node.status === 'disabled' ? ' is-disabled' : '') + '" data-row-id="' + node.id + '">' +
            '<td><div class="tree-name-cell" style="padding-left:' + indent + 'px">' +
              toggleHtml +
              '<span class="tree-name-text" title="' + escapeHtml(node.name) + '">' + highlightText(node.name, filterInfo.keyword) + '</span>' +
              (hasChildren ? '<span class="tree-child-count">(' + children.length + ')</span>' : '') +
            '</div></td>' +
            '<td><span class="code-badge">' + highlightText(node.code, filterInfo.keyword) + '</span></td>' +
            '<td><span class="level-tag level-tag--' + level + '">' + levelLabel + '</span></td>' +
            '<td>' + skuHtml + '</td>' +
            '<td>' + node.sort + '</td>' +
            '<td>' + statusHtml + '</td>' +
            '<td><div class="updated-cell"><b>' + escapeHtml(node.updatedBy) + '</b><small>' + escapeHtml(node.updatedAt) + '</small></div></td>' +
            '<td class="op-cell">' + ops.join('') + '</td>' +
          '</tr>'
        );

        if (hasChildren && isExpanded) walk(node.id);
      });
    }

    walk(null);
    tbody.innerHTML = rows.join('');
    emptyEl.hidden = rows.length > 0;
  }

  /* ---------- 三级分栏渲染（Cascader 级联选择器风格） ---------- */
  function renderMillerColumns() {
    var filterInfo = computeFilterMatch();

    // 当顶部关键词/条件筛选命中具体节点时，自动定位到首个命中节点的完整三级链路
    if (filterInfo.hasFilter && filterInfo.matchedIds.size > 0) {
      var curFocusMatched = state.miller.focusId && filterInfo.matchedIds.has(state.miller.focusId);
      if (!curFocusMatched) {
        var firstId = Array.from(filterInfo.matchedIds)[0];
        var pNodes = getPathNodes(firstId);
        state.miller.l1 = pNodes[0] ? pNodes[0].id : null;
        state.miller.l2 = pNodes[1] ? pNodes[1].id : null;
        state.miller.l3 = pNodes[2] ? pNodes[2].id : null;
        state.miller.focusId = firstId;
      }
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
        var emptyMsg = level === 1 ? '暂无一级分类' : (level === 2 ? '该一级下暂无二级分类' : '该二级下暂无三级分类');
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
          '<div class="miller-item' + (isSel ? ' is-selected' : '') + (isMatch ? ' is-match' : '') + (item.status === 'disabled' ? ' is-disabled' : '') + '" data-miller-select="' + item.id + '" data-miller-lv="' + level + '">' +
            '<div class="miller-item-left">' +
              '<span class="status-dot' + (item.status === 'disabled' ? ' status-dot--disabled' : '') + '" title="' + (item.status === 'enabled' ? '启用' : '停用') + '"></span>' +
              '<span class="miller-item-name" title="' + escapeHtml(item.name) + '">' + highlightText(item.name, colKw) + '</span>' +
              '<span class="miller-code-tag">' + highlightText(item.code, colKw) + '</span>' +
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
      : '<span style="color:#909399">未选择分类</span>';

    // 右侧当前选中节点的快捷操作条
    var focusNode = state.miller.focusId ? byId(state.miller.focusId) : null;
    var actEl = document.getElementById('millerActiveActions');
    if (focusNode) {
      actEl.innerHTML =
        '<span class="miller-active-meta">状态：<b>' + (focusNode.status === 'enabled' ? '启用' : '停用') + '</b></span>' +
        '<button type="button" class="ui-text-action" data-edit-id="' + focusNode.id + '">编辑</button>' +
        '<button type="button" class="ui-text-action" data-toggle-status="' + focusNode.id + '">' + (focusNode.status === 'enabled' ? '停用' : '启用') + '</button>' +
        '<button type="button" class="ui-text-action ui-text-action--danger" data-delete-id="' + focusNode.id + '">删除</button>' +
        '<button type="button" class="ui-text-action" data-log-id="' + focusNode.id + '">日志</button>';
    } else {
      actEl.innerHTML = '';
    }
  }

  function renderSummary() {
    var l1 = 0, l2 = 0, l3 = 0, disabled = 0;
    state.categories.forEach(function (c) {
      var lv = getLevel(c);
      if (lv === 1) l1 += 1;
      else if (lv === 2) l2 += 1;
      else l3 += 1;
      if (c.status === 'disabled') disabled += 1;
    });
    document.getElementById('categorySummary').textContent =
      '共 ' + state.categories.length + ' 个分类（一级 ' + l1 + ' / 二级 ' + l2 + ' / 三级 ' + l3 + (disabled ? ' · 已停用 ' + disabled : '') + '）';
  }

  function renderAll() {
    renderMillerColumns();
    renderSummary();
    if (typeof updateSubnavCounts === 'function') updateSubnavCounts();
  }

  /* ---------- 新增 / 编辑弹窗 ---------- */
  function populateParentOptions(excludeId, maxAllowedParentLevel) {
    var select = document.getElementById('parentSelect');
    var blocked = new Set();
    if (excludeId) {
      blocked.add(excludeId);
      getDescendants(excludeId).forEach(function (d) { blocked.add(d.id); });
    }
    var opts = ['<option value="">无（作为一级分类）</option>'];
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

  function openCategoryModal(mode, options) {
    options = options || {};
    state.modalMode = mode;
    state.editingId = mode === 'edit' ? options.id : null;

    var titleEl = document.getElementById('categoryModalTitle');
    var parentSelect = document.getElementById('parentSelect');
    var nameInput = document.getElementById('nameInput');
    var codeInput = document.getElementById('codeInput');
    var sortInput = document.getElementById('sortInput');
    var statusInput = document.getElementById('statusInput');
    var remarkInput = document.getElementById('remarkInput');
    var continueWrap = document.getElementById('continueWrap');
    var formError = document.getElementById('formError');

    formError.textContent = '';

    if (mode === 'create') {
      titleEl.textContent = options.parentId ? '新增子分类' : '新增一级分类';
      populateParentOptions(null, 2);
      parentSelect.value = options.parentId || '';
      parentSelect.disabled = Boolean(options.lockParent);
      var siblings = getChildren(options.parentId || null);
      var nextSort = siblings.length ? Math.max.apply(null, siblings.map(function (s) { return s.sort; })) + 10 : 10;
      nameInput.value = '';
      codeInput.value = '';
      sortInput.value = String(nextSort);
      statusInput.value = 'enabled';
      remarkInput.value = '';
      continueWrap.hidden = false;
      document.getElementById('continueCheckbox').checked = false;
    } else {
      var item = byId(options.id);
      if (!item) return;
      var subDepth = getSubtreeDepth(item.id);
      var maxParentLv = MAX_LEVEL - subDepth;
      titleEl.textContent = '编辑分类｜' + item.name;
      populateParentOptions(item.id, maxParentLv);
      parentSelect.value = item.parentId || '';
      parentSelect.disabled = false;
      nameInput.value = item.name;
      codeInput.value = item.code;
      sortInput.value = String(item.sort);
      statusInput.value = item.status;
      remarkInput.value = item.remark || '';
      continueWrap.hidden = true;
    }

    document.getElementById('categoryModalMask').hidden = false;
    setTimeout(function () { nameInput.focus(); }, 20);
  }

  function closeCategoryModal() {
    document.getElementById('categoryModalMask').hidden = true;
  }

  function saveCategoryForm() {
    var parentId = document.getElementById('parentSelect').value || null;
    var name = document.getElementById('nameInput').value.trim();
    var code = document.getElementById('codeInput').value.trim().toUpperCase();
    var sortVal = parseInt(document.getElementById('sortInput').value, 10);
    var sort = isNaN(sortVal) || sortVal < 1 ? 10 : sortVal;
    var status = document.getElementById('statusInput').value;
    var remark = document.getElementById('remarkInput').value.trim();
    var errEl = document.getElementById('formError');

    if (!name) { errEl.textContent = '请输入分类名称'; return; }
    if (!code) { errEl.textContent = '请输入分类编码（必填）'; return; }
    if (!/^[A-Z0-9_-]{1,20}$/.test(code)) {
      errEl.textContent = '分类编码仅支持大写字母、数字、短横线（-）和下划线（_），最长 20 位';
      return;
    }

    // 层级深度校验
    var targetParentLevel = parentId ? getLevel(byId(parentId)) : 0;
    var subDepth = state.modalMode === 'edit' ? getSubtreeDepth(state.editingId) : 1;
    if (targetParentLevel + subDepth > MAX_LEVEL) {
      errEl.textContent = '调整后分类层级超过 3 级上限，请重新选择上级分类';
      return;
    }

    // 同父级名称唯一
    var dupName = state.categories.some(function (c) {
      return c.id !== state.editingId && c.parentId === parentId && c.name === name;
    });
    if (dupName) { errEl.textContent = '同一上级下已存在相同分类名称「' + name + '」'; return; }

    // 全局编码唯一
    var dupCode = state.categories.some(function (c) {
      return c.id !== state.editingId && c.code.toUpperCase() === code;
    });
    if (dupCode) { errEl.textContent = '分类编码「' + code + '」已存在，请更换唯一编码'; return; }

    var ts = nowText();

    if (state.modalMode === 'create') {
      var newId = 'c-new-' + (++state.nextSeq);
      var newCat = {
        id: newId,
        parentId: parentId,
        name: name,
        code: code,
        sort: sort,
        status: status,
        directSkuCount: 0,
        remark: remark,
        updatedBy: CURRENT_USER,
        updatedAt: ts,
        logs: [{
          type: '新增',
          content: '新建分类（分类名称：' + name + '；分类编码：' + code + '；上级分类：' + (parentId ? byId(parentId).name : '无') + '；状态：' + (status === 'enabled' ? '启用' : '停用') + '）',
          operator: CURRENT_USER,
          time: ts
        }]
      };
      state.categories.push(newCat);
      if (parentId) {
        getPathNodes(parentId).forEach(function (n) { state.expandedIds.add(n.id); });
      }
      var newLv = getLevel(newCat);
      if (newLv === 1) { state.miller.l1 = newId; state.miller.l2 = null; state.miller.l3 = null; state.miller.focusId = newId; }
      else if (newLv === 2) { state.miller.l1 = parentId; state.miller.l2 = newId; state.miller.l3 = null; state.miller.focusId = newId; }
      else if (newLv === 3) { state.miller.l2 = parentId; state.miller.l3 = newId; state.miller.focusId = newId; }

      renderAll();
      showToast('已新增分类「' + name + '」');

      if (document.getElementById('continueCheckbox').checked) {
        document.getElementById('nameInput').value = '';
        document.getElementById('codeInput').value = '';
        document.getElementById('sortInput').value = String(sort + 10);
        document.getElementById('remarkInput').value = '';
        errEl.textContent = '';
        document.getElementById('nameInput').focus();
      } else {
        closeCategoryModal();
      }
    } else {
      var target = byId(state.editingId);
      if (!target) return;
      var diffs = [];
      var fmt = function (v) { return v ? v : '空'; };
      if (target.parentId !== parentId) {
        diffs.push('上级分类：' + (target.parentId ? byId(target.parentId).name : '无') + ' → ' + (parentId ? byId(parentId).name : '无'));
      }
      if (target.name !== name) diffs.push('分类名称：' + target.name + ' → ' + name);
      if (target.code !== code) diffs.push('分类编码：' + target.code + ' → ' + code);
      if (target.sort !== sort) diffs.push('排序号：' + target.sort + ' → ' + sort);
      if (target.status !== status) diffs.push('状态：' + (target.status === 'enabled' ? '启用' : '停用') + ' → ' + (status === 'enabled' ? '启用' : '停用'));
      if ((target.remark || '') !== remark) diffs.push('备注：' + fmt(target.remark) + ' → ' + fmt(remark));

      target.parentId = parentId;
      target.name = name;
      target.code = code;
      target.sort = sort;
      target.status = status;
      target.remark = remark;
      target.updatedBy = CURRENT_USER;
      target.updatedAt = ts;
      if (diffs.length) {
        target.logs.unshift({ type: '编辑', content: diffs.join('；'), operator: CURRENT_USER, time: ts });
      }
      closeCategoryModal();
      renderAll();
      showToast('已保存分类「' + name + '」');
    }
  }

  /* ---------- 停用/启用 & 删除二次确认 ---------- */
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

  function handleToggleStatus(id) {
    var node = byId(id);
    if (!node) return;
    var nextStatus = node.status === 'enabled' ? 'disabled' : 'enabled';
    var descendants = getDescendants(id);

    if (nextStatus === 'disabled') {
      var enabledDesc = descendants.filter(function (d) { return d.status === 'enabled'; });
      var msg = enabledDesc.length
        ? '确认停用分类「' + node.name + '」吗？将同步停用其下 ' + enabledDesc.length + ' 个启用的子分类。停用后历史商品仍保留展示，新建商品时不再可选。'
        : '确认停用分类「' + node.name + '」吗？停用后历史商品仍保留展示，新建商品时不再可选。';
      openConfirm('停用分类', msg, '确认停用', true, function () {
        var ts = nowText();
        [node].concat(enabledDesc).forEach(function (item) {
          item.status = 'disabled';
          item.updatedBy = CURRENT_USER;
          item.updatedAt = ts;
          item.logs.unshift({ type: '编辑', content: '状态：启用 → 停用', operator: CURRENT_USER, time: ts });
        });
        renderAll();
        showToast('已停用分类「' + node.name + '」');
      });
    } else {
      openConfirm('启用分类', '确认重新启用分类「' + node.name + '」吗？', '确认启用', false, function () {
        var ts = nowText();
        node.status = 'enabled';
        node.updatedBy = CURRENT_USER;
        node.updatedAt = ts;
        node.logs.unshift({ type: '编辑', content: '状态：停用 → 启用', operator: CURRENT_USER, time: ts });
        renderAll();
        showToast('已启用分类「' + node.name + '」');
      });
    }
  }

  function handleDelete(id) {
    var node = byId(id);
    if (!node) return;
    var children = getChildren(id);
    if (children.length > 0) {
      showToast('分类「' + node.name + '」下存在 ' + children.length + ' 个子分类，不可删除，请先迁移或删除子分类');
      return;
    }
    openConfirm('删除分类', '确认删除分类「' + node.name + '（' + node.code + '）」吗？删除后不可恢复。', '确认删除', true, function () {
      state.categories = state.categories.filter(function (c) { return c.id !== id; });
      renderAll();
      showToast('已删除分类「' + node.name + '」');
    });
  }

  /* ---------- 操作日志弹窗 ---------- */
  function openLogModal(id) {
    var node = byId(id);
    if (!node) return;
    var pathStr = getPathNodes(id).map(function (n) { return n.name; }).join(' / ');
    document.getElementById('logModalTitle').textContent = '操作日志｜' + node.name;
    document.getElementById('logModalSub').textContent = '分类编码：' + node.code + ' · 路径：' + pathStr;
    var tbody = document.getElementById('logTableBody');
    tbody.innerHTML = node.logs.map(function (log) {
      var cls = log.type === '编辑' ? 'log-type-tag log-type-tag--edit' : 'log-type-tag';
      return '<tr>' +
        '<td><span class="' + cls + '">' + escapeHtml(log.type) + '</span></td>' +
        '<td>' + escapeHtml(log.content) + '</td>' +
        '<td>' + escapeHtml(log.operator) + '</td>' +
        '<td>' + escapeHtml(log.time) + '</td>' +
      '</tr>';
    }).join('');
    document.getElementById('logModalMask').hidden = false;
  }

  /* ---------- 导入 / 导出 ---------- */
  function openImport() {
    if (!window.UIKit || typeof window.UIKit.openImportDialog !== 'function') {
      showToast('导入组件加载中，请稍后重试');
      return;
    }
    window.UIKit.openImportDialog({
      title: '导入分类',
      templateName: '产品分类导入模板.xlsx',
      accepted: '.xlsx',
      intro: '请按模板填写一级/二级/三级分类名称及必填分类编码；最多支持 3 级，编码全局唯一。支持 .xlsx 文件，单次仅导入一个文件。',
      onDownloadTemplate: function () {
        showToast('已下载模板：产品分类导入模板.xlsx');
      },
      onConfirm: function () {
        showToast('导入成功，分类树已同步更新');
      }
    });
  }

  function handleExport() {
    if (window.GlobalExportCenter && typeof window.GlobalExportCenter.createTask === 'function') {
      window.GlobalExportCenter.createTask({
        pageName: '属性管理',
        fileName: '产品分类清单_' + new Date().toISOString().slice(0, 10) + '.xlsx',
        rowCount: state.categories.length
      });
      return;
    }
    showToast('已提交导出任务：产品分类清单.xlsx（共 ' + state.categories.length + ' 条）');
  }

  /* ---------- 事件绑定 ---------- */
  function bindEvents() {
    document.getElementById('searchButton').addEventListener('click', function () {
      state.filters.keyword = document.getElementById('keywordInput').value;
      state.filters.level = document.getElementById('levelFilter').value;
      state.filters.status = document.getElementById('statusFilter').value;
      renderAll();
    });

    document.getElementById('keywordInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('searchButton').click();
    });

    document.getElementById('resetButton').addEventListener('click', function () {
      document.getElementById('keywordInput').value = '';
      document.getElementById('levelFilter').value = '';
      document.getElementById('statusFilter').value = '';
      ['colFilter1', 'colFilter2', 'colFilter3'].forEach(function (fid, idx) {
        var el = document.getElementById(fid);
        if (el) el.value = '';
        state.colFilters[idx + 1] = '';
      });
      state.filters = { keyword: '', level: '', status: '' };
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

    document.getElementById('addRootButton').addEventListener('click', function () {
      openCategoryModal('create', { parentId: null, lockParent: false });
    });

    document.getElementById('importButton').addEventListener('click', openImport);
    document.getElementById('exportButton').addEventListener('click', handleExport);

    // 三级分栏事件委托
    document.getElementById('millerColumnsView').addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-edit-id]');
      if (editBtn) { e.stopPropagation(); openCategoryModal('edit', { id: editBtn.getAttribute('data-edit-id') }); return; }
      var stBtn = e.target.closest('[data-toggle-status]');
      if (stBtn) { e.stopPropagation(); handleToggleStatus(stBtn.getAttribute('data-toggle-status')); return; }
      var delBtn = e.target.closest('[data-delete-id]');
      if (delBtn) { e.stopPropagation(); handleDelete(delBtn.getAttribute('data-delete-id')); return; }
      var logBtn = e.target.closest('[data-log-id]');
      if (logBtn) { e.stopPropagation(); openLogModal(logBtn.getAttribute('data-log-id')); return; }

      var addBtn = e.target.closest('[data-miller-add]');
      if (addBtn) {
        var lv = Number(addBtn.getAttribute('data-miller-add'));
        var pId = lv === 1 ? null : (lv === 2 ? state.miller.l1 : state.miller.l2);
        openCategoryModal('create', { parentId: pId, lockParent: lv > 1 });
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

    // 表单弹窗按钮
    document.getElementById('categoryModalClose').addEventListener('click', closeCategoryModal);
    document.getElementById('categoryModalCancel').addEventListener('click', closeCategoryModal);
    document.getElementById('categoryModalSubmit').addEventListener('click', saveCategoryForm);
    document.getElementById('categoryModalMask').addEventListener('click', function (e) {
      if (e.target === this) closeCategoryModal();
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
      nameLabel: '品牌名称',
      codeLabel: '品牌编码',
      hasCode: true,
      searchPlaceholder: '品牌名称 / 英文名 / 品牌编码',
      addLabel: '+ 新增品牌',
      hint: '参与 SPU 与组合 SKU 编码生成（AR / JS / MR 等），全局唯一',
      templateName: '产品品牌导入模板.xlsx',
      exportPrefix: '产品品牌清单_'
    },
    color: {
      label: '颜色',
      nameLabel: '颜色名称',
      codeLabel: '颜色编码',
      hasCode: false,
      searchPlaceholder: '颜色名称 / 英文名',
      addLabel: '+ 新增颜色',
      hint: '仅作为系统独立属性用于建品选择与多标签筛选，不拼入 SKU 编码',
      templateName: '产品颜色导入模板.xlsx',
      exportPrefix: '产品颜色清单_'
    },
    size: {
      label: '尺码',
      nameLabel: '尺码名称',
      codeLabel: '尺码编码',
      hasCode: false,
      searchPlaceholder: '尺码名称 / 所属分组',
      addLabel: '+ 新增尺码',
      hint: '仅作为系统独立属性按分组维护（帽围码 / 成人服装码 / 童装码），不拼入 SKU 编码',
      templateName: '产品尺码导入模板.xlsx',
      exportPrefix: '产品尺码清单_'
    },
    country: {
      label: '国家',
      nameLabel: '国家 / 区域名称',
      codeLabel: '国家编码',
      hasCode: true,
      searchPlaceholder: '国家名称 / 英文名 / 国家编码',
      addLabel: '+ 新增国家',
      hint: '直接参与单品与组合 SKU 国家位编码生成（如 US / EU / GL 全球通用）',
      templateName: '产品国家导入模板.xlsx',
      exportPrefix: '产品国家清单_'
    },
    unit: {
      label: '单位',
      nameLabel: '单位名称',
      codeLabel: '单位编码',
      hasCode: true,
      searchPlaceholder: '单位名称 / 英文名 / 单位编码',
      addLabel: '+ 新增单位',
      hint: '用于产品基础资料、采购与仓储单据的统一计量单位',
      templateName: '产品单位导入模板.xlsx',
      exportPrefix: '产品单位清单_'
    }
  };

  var SEED_OPERATORS = ['林晓雯', '陈志远', '周明辉', '赵雪梅', '许嘉诚'];
  var seedOpIdx = 0;

  function makeDictItem(id, name, enName, code, skuCount, sort, extra) {
    var operator = SEED_OPERATORS[seedOpIdx % SEED_OPERATORS.length];
    seedOpIdx += 1;
    var item = Object.assign({
      id: id,
      name: name,
      enName: enName || '',
      code: code,
      sort: sort || 10,
      status: 'enabled',
      remark: '',
      updatedBy: operator,
      updatedAt: '2026-12-06 10:30:00',
      logs: [{ type: '新建', content: '初始化属性「' + name + '（' + code + '）」', operator: '系统初始化', time: '2026-12-02 09:00:00' }]
    }, extra || {});
    return item;
  }

  var dictState = {
    activeTab: 'category',
    subnavCollapsed: false,
    filters: { keyword: '', group: '', status: '' },
    modalMode: 'create',
    editingId: null,
    data: {
      brand: [
        makeDictItem('br-1', 'ARCCAPTAIN', 'ARCCAPTAIN', 'AR', 1097, 10, { remark: '核心自有品牌（跨境主品牌）' }),
        makeDictItem('br-2', 'JASIC', 'JASIC', 'JS', 132, 20, { remark: '佳士自有品牌线' }),
        makeDictItem('br-3', 'B端', 'ToB', 'TB', 78, 30, { remark: '品名带 B 端的工程/大客户专属线' }),
        makeDictItem('br-4', '摩瑞斯 (MROACE)', 'MROACE', 'MR', 20, 40, { remark: '摩瑞斯工具与工业品品牌，编码统一为 MR' })
      ],
      color: [
        makeDictItem('co-1', '黑色', 'Black', '1', 318, 10, { hex: '#1f2329' }),
        makeDictItem('co-2', '白色', 'White', '2', 24, 20, { hex: '#ffffff' }),
        makeDictItem('co-3', '铜色', 'Copper', '3', 42, 30, { hex: '#b87333' }),
        makeDictItem('co-4', '银色', 'Silver', '4', 18, 40, { hex: '#c0c4cc' }),
        makeDictItem('co-5', '灰色', 'Gray', '5', 56, 50, { hex: '#8c939d' }),
        makeDictItem('co-6', '红色', 'Red', '6', 64, 60, { hex: '#e53935' }),
        makeDictItem('co-7', '蓝色', 'Blue', '7', 45, 70, { hex: '#1e88e5' }),
        makeDictItem('co-8', '黑灰色', 'Black Gray', '8', 22, 80, { hex: '#2c2f33', hex2: '#7b828c' }),
        makeDictItem('co-9', '黑白色', 'Black White', '9', 15, 90, { hex: '#1f2329', hex2: '#f5f7fa' }),
        makeDictItem('co-10', '金色', 'Gold', 'A', 12, 100, { hex: '#d4af37' }),
        makeDictItem('co-11', '绿色', 'Green', 'B', 31, 110, { hex: '#43a047' }),
        makeDictItem('co-12', '紫色', 'Purple', 'C', 8, 120, { hex: '#8e24aa' }),
        makeDictItem('co-13', '棕色', 'Brown', 'D', 29, 130, { hex: '#8d5524' }),
        makeDictItem('co-14', '橙色', 'Orange', 'E', 6, 140, { hex: '#fb8c00' }),
        makeDictItem('co-15', '深咖色', 'Dark Coffee', 'F', 18, 150, { hex: '#4e342e' }),
        makeDictItem('co-16', '卡其色', 'Khaki', 'G', 48, 160, { hex: '#c3b091' }),
        makeDictItem('co-17', '藏蓝色', 'Dark Navy', 'H', 26, 170, { hex: '#1a237e' }),
        makeDictItem('co-18', '黑红色', 'Black Red', 'I', 28, 180, { hex: '#1f2329', hex2: '#d32f2f' }),
        makeDictItem('co-19', '橄榄绿', 'Olive Green', 'J', 19, 190, { hex: '#556b2f' }),
        makeDictItem('co-20', '深蓝色', 'Deep Blue', 'L', 17, 200, { hex: '#0d47a1' }),
        makeDictItem('co-21', '宝蓝色', 'Royal Blue', 'M', 10, 210, { hex: '#2962ff' }),
        makeDictItem('co-22', '海军蓝', 'Navy Blue', 'N', 23, 220, { hex: '#1b365d' })
      ],
      size: [
        makeDictItem('sz-1', '6 7/8', '', '1', 21, 10, { group: '帽围码' }),
        makeDictItem('sz-2', '7', '', '2', 22, 20, { group: '帽围码' }),
        makeDictItem('sz-3', '7 1/2', '', '3', 23, 30, { group: '帽围码' }),
        makeDictItem('sz-4', '7 1/4', '', '4', 23, 40, { group: '帽围码' }),
        makeDictItem('sz-5', '7 1/8', '', '5', 22, 50, { group: '帽围码' }),
        makeDictItem('sz-6', '7 3/4', '', '6', 23, 60, { group: '帽围码' }),
        makeDictItem('sz-7', '7 3/8', '', '7', 22, 70, { group: '帽围码' }),
        makeDictItem('sz-8', '7 5/8', '', '8', 22, 80, { group: '帽围码' }),
        makeDictItem('sz-9', '7 7/8', '', '9', 22, 90, { group: '帽围码' }),
        makeDictItem('sz-10', '8', '', 'A', 23, 100, { group: '帽围码' }),
        makeDictItem('sz-11', 'S', '', 'E', 18, 110, { group: '成人服装码' }),
        makeDictItem('sz-12', 'M', '', 'B', 24, 120, { group: '成人服装码' }),
        makeDictItem('sz-13', 'L', '', 'C', 28, 130, { group: '成人服装码' }),
        makeDictItem('sz-14', 'XL', '', 'D', 26, 140, { group: '成人服装码' }),
        makeDictItem('sz-15', 'XXL / 2XL', '', 'F', 18, 150, { group: '成人服装码' }),
        makeDictItem('sz-16', '3XL', '', 'G', 16, 160, { group: '成人服装码' }),
        makeDictItem('sz-17', '4XL', '', 'H', 10, 170, { group: '成人服装码' }),
        makeDictItem('sz-18', '5XL', '', 'I', 2, 180, { group: '成人服装码' }),
        makeDictItem('sz-19', '6码 (5-6岁)', '', 'J', 1, 190, { group: '童装码' }),
        makeDictItem('sz-20', '8码 (7-8岁)', '', 'K', 1, 200, { group: '童装码' }),
        makeDictItem('sz-21', '10码 (9-10岁)', '', 'L', 1, 210, { group: '童装码' }),
        makeDictItem('sz-22', '12码 (11-12岁)', '', 'M', 1, 220, { group: '童装码' })
      ],
      country: [
        makeDictItem('ct-1', '全球通用', 'Global', 'GL', 0, 10, { remark: '适配全球销售的通用产品' }),
        makeDictItem('ct-2', '美国', 'United States', 'US', 0, 20, { remark: '美规电压/认证专属产品' }),
        makeDictItem('ct-3', '欧盟', 'European Union', 'EU', 0, 30, { remark: '欧规插头/CE 认证专属产品' }),
        makeDictItem('ct-4', '英国', 'United Kingdom', 'UK', 0, 40, { remark: '英规插头/UKCA 认证专属产品' }),
        makeDictItem('ct-5', '澳大利亚', 'Australia', 'AU', 0, 50, { remark: '澳规插头专属产品' }),
        makeDictItem('ct-6', '加拿大', 'Canada', 'CA', 0, 60, { remark: '加拿大市场专属产品' }),
        makeDictItem('ct-7', '日本', 'Japan', 'JP', 0, 70, { remark: '日规电压/PSE 认证专属产品' }),
        makeDictItem('ct-8', '中国', 'China', 'CN', 0, 80, { remark: '国内及国标产品' })
      ],
      unit: [
        makeDictItem('un-1', '台', 'Set', 'SET', 0, 10, { remark: '焊机、切割机等整机设备' }),
        makeDictItem('un-2', '件', 'Piece', 'PCS', 0, 20, { remark: '常规单品与零配件' }),
        makeDictItem('un-3', '套', 'Kit', 'KIT', 0, 30, { remark: '组合套装与工具套组' }),
        makeDictItem('un-4', '盒', 'Box', 'BOX', 0, 40, { remark: '盒装耗材、导电嘴等' }),
        makeDictItem('un-5', '卷', 'Roll', 'ROLL', 0, 50, { remark: '卷装焊丝、线缆等' }),
        makeDictItem('un-6', '双', 'Pair', 'PAIR', 0, 60, { remark: '焊接手套、防护鞋等' }),
        makeDictItem('un-7', '米', 'Meter', 'M', 0, 70, { remark: '按长度计量的气管/线材' }),
        makeDictItem('un-8', '千克', 'Kilogram', 'KG', 0, 80, { remark: '按重量计量的焊条/焊丝' })
      ]
    }
  };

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
  }

  function renderSwatch(item) {
    if (!item.hex) return '';
    var bg = item.hex2
      ? 'linear-gradient(135deg, ' + item.hex + ' 50%, ' + item.hex2 + ' 50%)'
      : item.hex;
    return '<span class="color-swatch" style="background:' + bg + '"></span>';
  }

  function renderSizeGroupTag(group) {
    var cls = group === '帽围码' ? 'size-group-tag--hat' : (group === '童装码' ? 'size-group-tag--kids' : 'size-group-tag--adult');
    return '<span class="size-group-tag ' + cls + '">' + escapeHtml(group || '成人服装码') + '</span>';
  }

  function switchAttrTab(tabKey) {
    dictState.activeTab = tabKey;
    document.querySelectorAll('[data-attr-tab]').forEach(function (btn) {
      var isAct = btn.getAttribute('data-attr-tab') === tabKey;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    var isCat = tabKey === 'category';
    document.getElementById('categoryPanel').hidden = !isCat;
    document.getElementById('dictPanel').hidden = isCat;

    if (!isCat) {
      dictState.filters = { keyword: '', group: '', status: '' };
      document.getElementById('dictKeywordInput').value = '';
      document.getElementById('dictGroupFilter').value = '';
      document.getElementById('dictStatusFilter').value = '';
      var tableWrap = document.querySelector('#dictPanel .table-wrap');
      if (tableWrap) tableWrap.scrollLeft = 0;
      renderDictPanel();
    }
  }

  function getFilteredDictItems(tabKey) {
    var kw = dictState.filters.keyword.trim().toLowerCase();
    var grp = dictState.filters.group;
    var st = dictState.filters.status;
    return (dictState.data[tabKey] || []).filter(function (item) {
      if (st && item.status !== st) return false;
      if (tabKey === 'size' && grp && item.group !== grp) return false;
      if (kw) {
        var hay = (item.name + ' ' + (item.enName || '') + ' ' + item.code + ' ' + (item.group || '')).toLowerCase();
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      return a.sort - b.sort || a.code.localeCompare(b.code);
    });
  }

  function renderDictPanel() {
    var tabKey = dictState.activeTab;
    var meta = DICT_META[tabKey];
    if (!meta) return;

    document.getElementById('dictKeywordInput').placeholder = meta.searchPlaceholder;
    document.getElementById('dictAddButton').textContent = meta.addLabel;
    document.getElementById('dictHeaderHint').textContent = meta.hint;
    var groupWrap = document.getElementById('dictGroupFilterWrap');
    if (groupWrap) groupWrap.hidden = tabKey !== 'size';

    var thead = document.getElementById('dictTableHead');
    if (tabKey === 'size') {
      thead.innerHTML = '<tr>' +
        '<th style="width:60px">序号</th>' +
        '<th>尺码名称</th>' +
        '<th style="width:150px">所属分组</th>' +
        '<th style="width:84px">排序</th>' +
        '<th style="width:96px">状态</th>' +
        '<th style="width:184px">更新人 / 更新时间</th>' +
        '<th style="width:196px">操作</th>' +
      '</tr>';
    } else if (!meta.hasCode) {
      thead.innerHTML = '<tr>' +
        '<th style="width:60px">序号</th>' +
        '<th>' + meta.nameLabel + '</th>' +
        '<th style="width:180px">英文名</th>' +
        '<th style="width:84px">排序</th>' +
        '<th style="width:96px">状态</th>' +
        '<th style="width:184px">更新人 / 更新时间</th>' +
        '<th style="width:196px">操作</th>' +
      '</tr>';
    } else {
      thead.innerHTML = '<tr>' +
        '<th style="width:60px">序号</th>' +
        '<th>' + meta.nameLabel + '</th>' +
        '<th style="width:160px">英文名</th>' +
        '<th style="width:104px">' + meta.codeLabel + '</th>' +
        '<th style="width:76px">排序</th>' +
        '<th style="width:90px">状态</th>' +
        '<th style="width:176px">更新人 / 更新时间</th>' +
        '<th style="width:190px">操作</th>' +
      '</tr>';
    }

    var list = getFilteredDictItems(tabKey);
    var tbody = document.getElementById('dictTableBody');
    var emptyEl = document.getElementById('dictEmptyState');

    if (!list.length) {
      tbody.innerHTML = '';
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      tbody.innerHTML = list.map(function (item, index) {
        var rowCls = item.status === 'disabled' ? ' class="is-disabled"' : '';
        var nameCell = tabKey === 'color'
          ? '<span class="dict-name-cell">' + renderSwatch(item) + '<span>' + escapeHtml(item.name) + '</span></span>'
          : '<span class="dict-name-cell"><span>' + escapeHtml(item.name) + '</span></span>';
        var col3 = tabKey === 'size'
          ? renderSizeGroupTag(item.group)
          : (item.enName ? escapeHtml(item.enName) : '<span class="sku-zero">-</span>');
        var statusHtml = item.status === 'enabled'
          ? '<span class="status-pill status-pill--enabled">启用</span>'
          : '<span class="status-pill status-pill--disabled">停用</span>';
        var toggleLabel = item.status === 'enabled' ? '停用' : '启用';
        return '<tr' + rowCls + '>' +
          '<td>' + (index + 1) + '</td>' +
          '<td>' + nameCell + '</td>' +
          '<td>' + col3 + '</td>' +
          (meta.hasCode ? '<td><span class="code-badge">' + escapeHtml(item.code) + '</span></td>' : '') +
          '<td>' + item.sort + '</td>' +
          '<td>' + statusHtml + '</td>' +
          '<td><div class="updated-cell"><b>' + escapeHtml(item.updatedBy) + '</b><small>' + escapeHtml(item.updatedAt) + '</small></div></td>' +
          '<td class="op-cell">' +
            '<button type="button" class="ui-text-action" data-dict-edit="' + item.id + '">编辑</button>' +
            '<button type="button" class="ui-text-action" data-dict-toggle="' + item.id + '">' + toggleLabel + '</button>' +
            '<button type="button" class="ui-text-action ui-text-action--danger" data-dict-delete="' + item.id + '">删除</button>' +
            '<button type="button" class="ui-text-action" data-dict-log="' + item.id + '">日志</button>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    var all = dictState.data[tabKey] || [];
    var enabledCount = all.filter(function (i) { return i.status === 'enabled'; }).length;
    var disabledCount = all.length - enabledCount;
    document.getElementById('dictSummary').textContent =
      '共 ' + all.length + ' 条' + meta.label + '（启用 ' + enabledCount + ' · 停用 ' + disabledCount + '）' +
      (list.length !== all.length ? ' · 当前命中 ' + list.length + ' 条' : '');
    updateSubnavCounts();
  }

  function findDictItem(tabKey, id) {
    return (dictState.data[tabKey] || []).find(function (i) { return i.id === id; }) || null;
  }

  function openDictModal(mode, id) {
    var tabKey = dictState.activeTab;
    var meta = DICT_META[tabKey];
    if (!meta) return;

    dictState.modalMode = mode;
    dictState.editingId = id || null;

    document.getElementById('dictModalTitle').textContent = mode === 'create' ? '新增' + meta.label : '编辑' + meta.label;
    document.getElementById('dictNameLabel').textContent = meta.nameLabel;
    document.getElementById('dictCodeLabel').textContent = meta.codeLabel;
    document.getElementById('dictEnRow').hidden = tabKey === 'size';
    document.getElementById('dictHexRow').hidden = tabKey !== 'color';
    document.getElementById('dictGroupRow').hidden = tabKey !== 'size';
    var codeRow = document.getElementById('dictCodeRow');
    if (codeRow) codeRow.hidden = !meta.hasCode;
    document.getElementById('dictFormError').textContent = '';

    var nameInput = document.getElementById('dictNameInput');
    var enInput = document.getElementById('dictEnInput');
    var hexInput = document.getElementById('dictHexInput');
    var colorPicker = document.getElementById('dictColorPicker');
    var groupInput = document.getElementById('dictGroupInput');
    var codeInput = document.getElementById('dictCodeInput');
    var sortInput = document.getElementById('dictSortInput');
    var statusInput = document.getElementById('dictStatusInput');
    var remarkInput = document.getElementById('dictRemarkInput');

    if (mode === 'create') {
      var list = dictState.data[tabKey] || [];
      var nextSort = list.length ? Math.max.apply(null, list.map(function (i) { return i.sort; })) + 10 : 10;
      nameInput.value = '';
      enInput.value = '';
      hexInput.value = '#1F2329';
      colorPicker.value = '#1f2329';
      groupInput.value = '成人服装码';
      codeInput.value = '';
      sortInput.value = String(nextSort);
      statusInput.value = 'enabled';
      remarkInput.value = '';
    } else {
      var item = findDictItem(tabKey, id);
      if (!item) return;
      nameInput.value = item.name;
      enInput.value = item.enName || '';
      hexInput.value = (item.hex || '#1F2329').toUpperCase();
      colorPicker.value = item.hex || '#1f2329';
      groupInput.value = item.group || '成人服装码';
      codeInput.value = item.code;
      sortInput.value = String(item.sort);
      statusInput.value = item.status;
      remarkInput.value = item.remark || '';
    }

    document.getElementById('dictModalMask').hidden = false;
    setTimeout(function () { nameInput.focus(); }, 20);
  }

  function closeDictModal() {
    document.getElementById('dictModalMask').hidden = true;
  }

  function saveDictForm() {
    var tabKey = dictState.activeTab;
    var meta = DICT_META[tabKey];
    var list = dictState.data[tabKey] || [];
    var errEl = document.getElementById('dictFormError');
    errEl.textContent = '';

    var name = document.getElementById('dictNameInput').value.trim();
    var enName = document.getElementById('dictEnInput').value.trim();
    var hex = document.getElementById('dictHexInput').value.trim() || '#1F2329';
    var group = document.getElementById('dictGroupInput').value;
    var code = document.getElementById('dictCodeInput').value.trim().toUpperCase();
    var sort = parseInt(document.getElementById('dictSortInput').value, 10) || 10;
    var status = document.getElementById('dictStatusInput').value;
    var remark = document.getElementById('dictRemarkInput').value.trim();

    if (!name) { errEl.textContent = '请输入' + meta.nameLabel; return; }
    if (meta.hasCode) {
      if (!code) { errEl.textContent = '请输入' + meta.codeLabel; return; }
      if (!/^[A-Z0-9_-]{1,16}$/.test(code)) {
        errEl.textContent = meta.codeLabel + '仅支持大写字母、数字、短横线或下划线（最多 16 位）';
        return;
      }
      var dupCode = list.find(function (i) { return i.id !== dictState.editingId && i.code.toUpperCase() === code; });
      if (dupCode) { errEl.textContent = meta.codeLabel + '「' + code + '」已被「' + dupCode.name + '」占用'; return; }
    } else {
      code = '';
    }

    var dupName = list.find(function (i) { return i.id !== dictState.editingId && i.name === name; });
    if (dupName) { errEl.textContent = meta.nameLabel + '「' + name + '」已存在'; return; }

    var ts = nowText();
    if (dictState.modalMode === 'create') {
      var newId = tabKey.slice(0, 2) + '-' + Date.now();
      var extra = {};
      if (tabKey === 'color') extra.hex = hex;
      if (tabKey === 'size') extra.group = group;
      var logTitle = code ? ('「' + name + '（' + code + '）」') : ('「' + name + '」');
      var created = makeDictItem(newId, name, enName, code, 0, sort, Object.assign(extra, {
        status: status,
        remark: remark,
        updatedBy: CURRENT_USER,
        updatedAt: ts,
        logs: [{ type: '新建', content: '新增' + meta.label + logTitle, operator: CURRENT_USER, time: ts }]
      }));
      list.push(created);
      closeDictModal();
      renderDictPanel();
      showToast('已新增' + meta.label + '「' + name + '」');
    } else {
      var item = findDictItem(tabKey, dictState.editingId);
      if (!item) return;
      var changes = [];
      if (item.name !== name) changes.push(meta.nameLabel + '：' + item.name + ' → ' + name);
      if (item.code !== code) changes.push(meta.codeLabel + '：' + item.code + ' → ' + code);
      if (tabKey !== 'size' && (item.enName || '') !== enName) changes.push('英文名：' + (item.enName || '空') + ' → ' + (enName || '空'));
      if (tabKey === 'size' && item.group !== group) changes.push('分组：' + item.group + ' → ' + group);
      if (item.sort !== sort) changes.push('排序：' + item.sort + ' → ' + sort);
      if (item.status !== status) changes.push('状态：' + (item.status === 'enabled' ? '启用' : '停用') + ' → ' + (status === 'enabled' ? '启用' : '停用'));

      item.name = name;
      item.enName = enName;
      if (tabKey === 'color') { item.hex = hex; delete item.hex2; }
      if (tabKey === 'size') item.group = group;
      item.code = code;
      item.sort = sort;
      item.status = status;
      item.remark = remark;
      item.updatedBy = CURRENT_USER;
      item.updatedAt = ts;
      item.logs.unshift({
        type: '编辑',
        content: changes.length ? changes.join('；') : '更新基础信息',
        operator: CURRENT_USER,
        time: ts
      });
      closeDictModal();
      renderDictPanel();
      showToast('已保存' + meta.label + '「' + name + '」');
    }
  }

  function handleDictToggle(id) {
    var tabKey = dictState.activeTab;
    var meta = DICT_META[tabKey];
    var item = findDictItem(tabKey, id);
    if (!item) return;

    var toDisable = item.status === 'enabled';
    openConfirm(
      (toDisable ? '停用' : '启用') + meta.label,
      toDisable
        ? '确认停用' + meta.label + '「' + item.name + '（' + item.code + '）」吗？停用后新建产品时将不可再选择该项，存量 SKU 不受影响。'
        : '确认重新启用' + meta.label + '「' + item.name + '（' + item.code + '）」吗？',
      toDisable ? '确认停用' : '确认启用',
      toDisable,
      function () {
        var ts = nowText();
        item.status = toDisable ? 'disabled' : 'enabled';
        item.updatedBy = CURRENT_USER;
        item.updatedAt = ts;
        item.logs.unshift({
          type: '编辑',
          content: '状态：' + (toDisable ? '启用 → 停用' : '停用 → 启用'),
          operator: CURRENT_USER,
          time: ts
        });
        renderDictPanel();
        showToast('已' + (toDisable ? '停用' : '启用') + meta.label + '「' + item.name + '」');
      }
    );
  }

  function handleDictDelete(id) {
    var tabKey = dictState.activeTab;
    var meta = DICT_META[tabKey];
    var item = findDictItem(tabKey, id);
    if (!item) return;

    openConfirm('删除' + meta.label, '确认删除' + meta.label + '「' + item.name + '（' + item.code + '）」吗？删除后不可恢复。', '确认删除', true, function () {
      dictState.data[tabKey] = dictState.data[tabKey].filter(function (i) { return i.id !== id; });
      renderDictPanel();
      showToast('已删除' + meta.label + '「' + item.name + '」');
    });
  }

  function openDictLog(id) {
    var tabKey = dictState.activeTab;
    var meta = DICT_META[tabKey];
    var item = findDictItem(tabKey, id);
    if (!item) return;

    document.getElementById('logModalTitle').textContent = '操作日志｜' + item.name;
    document.getElementById('logModalSub').textContent = meta.label + '编码：' + item.code + (item.group ? ' · 分组：' + item.group : '');
    var tbody = document.getElementById('logTableBody');
    tbody.innerHTML = item.logs.map(function (log) {
      var cls = log.type === '编辑' ? 'log-type-tag log-type-tag--edit' : 'log-type-tag';
      return '<tr>' +
        '<td><span class="' + cls + '">' + escapeHtml(log.type) + '</span></td>' +
        '<td>' + escapeHtml(log.content) + '</td>' +
        '<td>' + escapeHtml(log.operator) + '</td>' +
        '<td>' + escapeHtml(log.time) + '</td>' +
      '</tr>';
    }).join('');
    document.getElementById('logModalMask').hidden = false;
  }

  function bindAttrModuleEvents() {
    // 左侧属性 Tab 切换
    document.getElementById('attrSubnav').addEventListener('click', function (e) {
      var tabBtn = e.target.closest('[data-attr-tab]');
      if (tabBtn) {
        switchAttrTab(tabBtn.getAttribute('data-attr-tab'));
      }
    });

    // 左侧属性导航收起/展开
    document.getElementById('toggleSubnavBtn').addEventListener('click', function () {
      dictState.subnavCollapsed = !dictState.subnavCollapsed;
      document.getElementById('attrSubnav').classList.toggle('is-collapsed', dictState.subnavCollapsed);
    });

    // 字典查询 / 重置
    document.getElementById('dictSearchButton').addEventListener('click', function () {
      dictState.filters.keyword = document.getElementById('dictKeywordInput').value;
      dictState.filters.group = document.getElementById('dictGroupFilter').value;
      dictState.filters.status = document.getElementById('dictStatusFilter').value;
      renderDictPanel();
    });
    document.getElementById('dictKeywordInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('dictSearchButton').click();
    });
    document.getElementById('dictResetButton').addEventListener('click', function () {
      dictState.filters = { keyword: '', group: '', status: '' };
      document.getElementById('dictKeywordInput').value = '';
      document.getElementById('dictGroupFilter').value = '';
      document.getElementById('dictStatusFilter').value = '';
      renderDictPanel();
    });

    // 字典新增 / 导入 / 导出
    document.getElementById('dictAddButton').addEventListener('click', function () {
      openDictModal('create');
    });
    document.getElementById('dictImportButton').addEventListener('click', function () {
      var meta = DICT_META[dictState.activeTab];
      if (!meta || !window.UIKit || typeof window.UIKit.openImportDialog !== 'function') return;
      window.UIKit.openImportDialog({
        title: '导入' + meta.label,
        templateName: meta.templateName,
        accepted: '.xlsx',
        intro: '请按模板填写' + meta.nameLabel + '及' + meta.codeLabel + '（同属性下编码唯一）。支持 .xlsx 文件，单次仅导入一个文件。',
        onDownloadTemplate: function () { showToast('已下载模板：' + meta.templateName); },
        onConfirm: function () { showToast('导入成功，' + meta.label + '列表已同步更新'); }
      });
    });
    document.getElementById('dictExportButton').addEventListener('click', function () {
      var tabKey = dictState.activeTab;
      var meta = DICT_META[tabKey];
      var count = (dictState.data[tabKey] || []).length;
      if (window.GlobalExportCenter && typeof window.GlobalExportCenter.createTask === 'function') {
        window.GlobalExportCenter.createTask({
          pageName: '属性管理 - ' + meta.label,
          fileName: meta.exportPrefix + new Date().toISOString().slice(0, 10) + '.xlsx',
          rowCount: count
        });
        return;
      }
      showToast('已提交导出任务：' + meta.exportPrefix + '.xlsx（共 ' + count + ' 条）');
    });

    // 字典表格行操作委托
    document.getElementById('dictTableBody').addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-dict-edit]');
      if (editBtn) { openDictModal('edit', editBtn.getAttribute('data-dict-edit')); return; }
      var toggleBtn = e.target.closest('[data-dict-toggle]');
      if (toggleBtn) { handleDictToggle(toggleBtn.getAttribute('data-dict-toggle')); return; }
      var delBtn = e.target.closest('[data-dict-delete]');
      if (delBtn) { handleDictDelete(delBtn.getAttribute('data-dict-delete')); return; }
      var logBtn = e.target.closest('[data-dict-log]');
      if (logBtn) { openDictLog(logBtn.getAttribute('data-dict-log')); return; }
    });

    // 字典弹窗按钮与色值联动
    document.getElementById('dictModalClose').addEventListener('click', closeDictModal);
    document.getElementById('dictModalCancel').addEventListener('click', closeDictModal);
    document.getElementById('dictModalSubmit').addEventListener('click', saveDictForm);
    document.getElementById('dictModalMask').addEventListener('click', function (e) {
      if (e.target === this) closeDictModal();
    });
    document.getElementById('dictColorPicker').addEventListener('input', function () {
      document.getElementById('dictHexInput').value = this.value.toUpperCase();
    });
    document.getElementById('dictHexInput').addEventListener('input', function () {
      var v = this.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(v)) document.getElementById('dictColorPicker').value = v;
    });
  }

  bindEvents();
  bindAttrModuleEvents();
  renderAll();
  updateSubnavCounts();
})();
