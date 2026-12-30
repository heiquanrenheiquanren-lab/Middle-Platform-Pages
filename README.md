# 供应链中台原型与需求文档库

这里维护焊捷供应链中台的交互原型、产品需求和业务规则，供产品评审、研发对接和验收使用。原型使用模拟数据，部分跨页交互通过浏览器本地存储演示。页面可操作不代表生产接口已接通或功能已上线。

截至 2026-12-30，仓库含 31 个页面入口（按 `pages/*/index.html` 计，含兼容入口）和 46 份 `PRD/` 下的 Markdown 文档。近期改动集中在需求预测（销售预测偏差体系）V1.0、待办中心与飞书多场景推送、跨团队超卖库存流水双向溯源与库存报表、团队库龄和产品管理 V3。

## 快速预览

- [GitHub Pages 预览](https://heiquanrenheiquanren-lab.github.io/Middle-Platform-Pages/) · [GitHub 仓库](https://github.com/heiquanrenheiquanren-lab/Middle-Platform-Pages)
- 在仓库根目录启动本地服务，浏览器打开 [默认入口](http://127.0.0.1:8000/)、[产品列表](http://127.0.0.1:8000/#productList) 或 [库存查询](http://127.0.0.1:8000/#inventoryQuery)。

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

HTTP 环境下，根目录 `index.html` 加载 `app.js`，通过 URL 中的 `#路由键` 和 iframe 切换页面，默认打开备货计划。使用 `file://` 直接打开时会跳到子页。多页面评审建议使用 HTTP 服务。

## 业务地图

产品资料和 SKU 映射为计划、采购、仓储和物流提供统一商品标识。运营按周期填报销量预测并跟踪偏差。备货计划衔接采购与发货安排，新版预测与备货计划的自动建单关系待确认。采购单记录采购在途，提货签收和发货收货改变库存。财务根据采购价格、仓库入库记录和头程费用追踪成本。

| 业务域 | 主要对象与业务边界 | 先读这些文档 |
|---|---|---|
| 产品 | 属性字典、SPU、单品与组合 SKU、新品审核、产品文档、外部编码映射 | [产品管理 V3](<PRD/产品管理 V3（属性管理&产品列表）-PRD.md>) · [SKU 映射](PRD/SKU映射页面PRD.md) |
| 计划与采购 | 需求预测、备货、采购计划拆单、采购变更、收货与回写 | [需求预测 V1.0](PRD/需求预测（销售预测偏差体系）V1.0-PRD.md) · [采购计划与采购单](PRD/采购计划&采购单改造PRD.md) · [采购变更](PRD/采购变更全流程管理PRD.md) |
| 物流履约 | 发货计划、FBA 货件、提货单、发货单。区分领星同步与中台自建两条路径 | [V2 发货全链路](PRD/V2发货单全链路协同管理PRD.md) |
| 库存中心 | 按 SKU、仓库、团队记账，支持仓库与 SKU 汇总、批次、流水双向溯源与跨团队分摊报表 | [库存中心 2.0](PRD/库存中心2.0-库存查询批次库存库存流水PRD.md) · [2.1 查询与汇总](PRD/库存中心2.1-三页查询与汇总视图优化PRD.md) · [团队库龄 V1.0](<PRD/团队库龄 V1.0-PRD.md>) · [跨团队流水与库存报表](PRD/跨团队超卖库存流水双向溯源与库存报表-PRD.md) |
| 仓储作业 | 调拨处理移仓与货权，加工处理组合品，损益处理盘差，其它出入库承接非标准收发 | [调拨](PRD/调拨单全流程管理-PRD.md) · [加工](<PRD/加工单全流程管理 PRD.md>) · [损益](PRD/损益单全流程管理PRD.md) · [其它出入库](PRD/其它出入库-PRD.md) |
| 财务 | 按采购单审核通过时间追踪历史价，按发货单与 SKU 分摊头程，按 SKU 与仓库核算移动加权价 | [历史采购价](PRD/历史采购价管理PRD.md) · [头程费用](<PRD/头程费用迭代 V1.1PRD.md>) · [移动加权平均价](PRD/移动加权平均价PRD.md) |
| 基础 | 供应商、仓库、角色、审批流程、消息与推送配置和敏感字段权限 | [仓库管理 V2.1](<PRD/仓库管理优化 V2.1-PRD.md>) · [供应商列表](PRD/供应商列表-PRD.md) · [待办中心与飞书推送](PRD/待办中心升级与飞书多场景推送PRD.md) · [业务知识库](docs/BUSINESS_LOGIC.md) |

[下阶段候选项目](docs/中台下阶段重点项目规划.md)记录规划建议。经营决策看板、订单归集与预算对比等方向需结合评审结论确认范围和排期。

## 原型入口索引

顶部导航包含基础、财务、供应链、运营和产品。运营目前为预留入口。下表按业务域列出各独立入口，括号内是根路由键。仓库管理复用基础页面。

| 分组 | 页面与路由 |
|---|---|
| 基础 | [基础配置](pages/workbench/index.html#basic)（`base`） · [仓库管理](pages/workbench/index.html#warehouseSku)（`warehouseSku`） · [角色管理](pages/role-management/index.html)（`roleManagement`） · [流程管理](pages/workflow-management/index.html)（`workflowManagement`） · [消息与推送配置](pages/message-push-config/index.html)（`messagePushConfig`） · [供应商列表](pages/supplier-list/index.html)（`supplierList`） |
| 产品 | [产品列表](pages/product-list/index.html)（`productList`） · [属性管理](pages/category-management/index.html)（`categoryManagement`） · [SKU 映射](pages/overseas-sku-mapping/index.html)（`overseasSkuMapping`） |
| 计划 | [需求预测](pages/demand-forecast/index.html)（`forecast`） · [备货计划](pages/stock-plan/index.html)（`stock`） · [采购计划](pages/purchase-plan-2/index.html)（`purchase`） · [发货计划](pages/shipment-plan-v2/index.html)（`shipment`，兼容 `shipmentV2`） |
| 采购与履约 | [采购单](pages/purchase-orders/index.html)（`purchaseOrder`） · [采购变更](pages/purchase-changes/index.html)（`purchaseChange`） · [FBA 货件](pages/fba-shipment/index.html)（`fbaShipment`） · [提货单](pages/pickup-orders/index.html)（`pickupOrder`） · [发货单](pages/shipment-orders/index.html)（`shipmentOrder`） |
| 库存 | [库存查询](pages/inventory-query/index.html)（`inventoryQuery`） · [库存流水](pages/inventory-flow/index.html)（`inventoryFlow`） · [团队库龄](pages/team-aging/index.html)（`teamAging`） · [批次库存 Tab](pages/team-aging/index.html#batch)（兼容 `batchInventory`） · [库存预警](pages/inventory-alert/index.html)（`inventoryAlert`） · [库存报表](pages/inventory-report/index.html)（`inventoryReport`，兼容 `crossTeamReport`） |
| 仓储作业 | [加工单](pages/processing-orders/index.html)（`processingOrder`） · [调拨单](pages/transfer-orders/index.html)（`transferOrder`） · [损益单](pages/inventory-adjustments/index.html)（`inventoryAdjustment`） · [其它出入库](pages/other-stock-orders/index.html)（`otherStockOrder`） |
| 财务 | [移动加权价](pages/moving-weighted-avg-cost/index.html)（`movingWeightedAverageCost`） · [头程费用](pages/sku-first-leg-cost/index.html)（`skuFirstLegCost`） · [历史采购价](pages/historical-purchase-price/index.html)（`historicalPurchasePrice`） |

### 评审前注意

- **FBA 发货单**按最新 PRD 从领星同步。[发货计划原型](pages/shipment-plan-v2/app.js)仍保留旧的齐套自动生单逻辑，评审时请以全链路 PRD 第 4、13 章为准。第 12 章 Q12～Q14 仍待确认。

## 文档分工

| 需要了解的内容 | 位置与维护原则 |
|---|---|
| 项目约定、需求工作流 | [AGENTS.md](AGENTS.md) · 本地工作流位于 `.agents/skills/pm-requirement-workflow/` 和 `.agents/skills/ui-page-change/`，由本机维护，Git 不跟踪该目录。 |
| 长期业务规则 | [BUSINESS_LOGIC.md](docs/BUSINESS_LOGIC.md) 记录跨模块状态、计算、库存、回写、权限和异常。涉及新规则或口径变化，先与需求方确认再写入。 |
| 页面需求与验收 | [PRD/](PRD/) 记录字段、弹窗、文案、交互及验收标准。使用 PM 工作流的 `references/prd-template.md`，一级标题下直接写正文，流程图用 Mermaid。 |
| 公共设计 | [UI_SPEC.md](docs/UI_SPEC.md) 记录共用组件与交互规范，三块布局以采购计划为基准。 |
| 历史与依据 | [CHANGELOG.md](docs/CHANGELOG.md) 按日期记录变更。[会议纪要](docs/meeting-notes/)和[专业知识](<Professional knowledge/>)提供背景，待确认内容和推测需明确标注。 |

不同版本有冲突时，先核对对应 PRD 的评审后改动和确认记录，再与原型、提交记录比对。原型实现差异、待确认问题和规划建议要分开记录。

## 原型开发与验证

- 纯静态 HTML、CSS、JavaScript，部分页面使用 `vendor/` 中的 Vue 3 和 Element Plus。页面资源放在 `pages/<目录>/`，现有页面以其 `index.html` 实际引用的文件为准。
- 根 `app.js` 维护 `pages` 和 `pageNames`，`navigation.js` 维护独立子页路由和导航。新增入口时同步检查两处映射、菜单的 `data-page-nav` 及事件绑定，保留已有 URL。
- 复用 `ui-kit.*`、`navigation.*`、`document-list.css`、`custom-select.*`、`warehouse-attributes.*`、`global-export.*` 与 `global-sync.*`。修改页面资源后按页面规范更新对应缓存参数。
- 修改原型后启动本地 HTTP 服务，运行下面的检查。三块布局脚本示例以库存查询为目标页，实际使用时换成改动页。

```bash
node scripts/validate-ui.mjs
python3 scripts/check-three-blocks.py --base http://127.0.0.1:8000 inventory-query --ref purchase-plan-2
```

校验环境使用 Node.js 24 和本机 Chrome。单独执行静态检查用 `npm run check:ui`，执行库存布局检查用 `npm run check:layout`。三块布局检查需先安装 Python 依赖（`python3 -m pip install playwright==1.60.0`），并启动上文的 HTTP 服务。Mermaid 校验先执行 `npm ci`，再运行 `npm run check:mermaid -- docs/BUSINESS_LOGIC.md`。

使用本机 Chrome 和 Playwright 无头模式实测相关点击流程，包括全选与行勾选、弹窗确认、保存及状态流转，检查 `pageerror` 与非预期报错。涉及表格时同时核对 1440px 和 1920px 视口的列对齐与展开宽度。语法检查不能替代交互验证。

## 版本隔离与发布

1. 本仓库与同级独立项目 `2.0 MP` 分开维护，禁止跨项目修改或推送。文档中的业务版本号不代表仓库切换。
2. 日常改动不自动递增根 `app.js` 的发布版本 `VER`，不自动提交或推送。页面资源缓存参数与根发布版本分开维护。
3. 明确要求推送 GitHub 时，先按实际改动更新 [CHANGELOG.md](docs/CHANGELOG.md)，再按授权范围提交、推送。未经明确授权不得执行 `git push`。
4. 明确要求上传 GitHub Pages 时，递增 `VER`，核对根脚本及子页缓存引用，同步 CHANGELOG、BUSINESS_LOGIC、UI_SPEC 和 README，验证完成后统一提交并推送。跨模块业务规则仍需先确认。
