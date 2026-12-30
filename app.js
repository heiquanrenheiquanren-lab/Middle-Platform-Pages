const VER='1.8.12';
const pages={workbench:`./pages/workbench/index.html?v=${VER}`,base:`./pages/workbench/index.html?v=${VER}#basic`,roleManagement:`./pages/role-management/index.html?v=${VER}`,workflowManagement:`./pages/workflow-management/index.html?v=${VER}`,messagePushConfig:`./pages/message-push-config/index.html?v=${VER}`,forecast:`./pages/demand-forecast/index.html?v=${VER}`,stock:`./pages/stock-plan/index.html?v=${VER}`,purchase:`./pages/purchase-plan-2/index.html?v=${VER}`,shipment:`./pages/shipment-plan-v2/index.html?v=${VER}`,shipmentV2:`./pages/shipment-plan-v2/index.html?v=${VER}`,purchaseOrder:`./pages/purchase-orders/index.html?v=${VER}`,purchaseChange:`./pages/purchase-changes/index.html?v=${VER}`,shipmentOrder:`./pages/shipment-orders/index.html?v=${VER}`,fbaShipment:`./pages/fba-shipment/index.html?v=${VER}`,skuFirstLegCost:`./pages/sku-first-leg-cost/index.html?v=${VER}`,historicalPurchasePrice:`./pages/historical-purchase-price/index.html?v=${VER}`,movingWeightedAverageCost:`./pages/moving-weighted-avg-cost/index.html?v=${VER}`,inventoryQuery:`./pages/inventory-query/index.html?v=${VER}`,inventoryFlow:`./pages/inventory-flow/index.html?v=${VER}`,batchInventory:`./pages/team-aging/index.html?v=${VER}#batch`,teamAging:`./pages/team-aging/index.html?v=${VER}`,inventoryAlert:`./pages/inventory-alert/index.html?v=${VER}`,inventoryReport:`./pages/inventory-report/index.html?v=${VER}`,crossTeamReport:`./pages/inventory-report/index.html?v=${VER}`,processingOrder:`./pages/processing-orders/index.html?v=${VER}`,transferOrder:`./pages/transfer-orders/index.html?v=${VER}`,inventoryAdjustment:`./pages/inventory-adjustments/index.html?v=${VER}`,otherStockOrder:`./pages/other-stock-orders/index.html?v=${VER}`,pickupOrder:`./pages/pickup-orders/index.html?v=${VER}`,supplierList:`./pages/supplier-list/index.html?v=${VER}`,warehouseSku:`./pages/workbench/index.html?v=${VER}#warehouseSku`,productList:`./pages/product-list/index.html?v=${VER}`,categoryManagement:`./pages/category-management/index.html?v=${VER}`,overseasSkuMapping:`./pages/overseas-sku-mapping/index.html?v=${VER}`};
const pageNames={workbench:'工作台',base:'基础',roleManagement:'角色管理',workflowManagement:'流程管理',messagePushConfig:'消息与推送配置',forecast:'需求预测',stock:'备货计划',purchase:'采购计划',shipment:'发货计划',shipmentV2:'发货计划',purchaseOrder:'采购单',purchaseChange:'采购变更',shipmentOrder:'发货单',fbaShipment:'FBA 发货',skuFirstLegCost:'头程费用',historicalPurchasePrice:'历史采购价',movingWeightedAverageCost:'移动加权价',inventoryQuery:'库存查询',inventoryFlow:'库存流水',batchInventory:'批次库存',teamAging:'团队库龄',inventoryAlert:'库存预警',inventoryReport:'库存报表',crossTeamReport:'库存报表',processingOrder:'加工单',transferOrder:'调拨单',inventoryAdjustment:'损益单',otherStockOrder:'其它出入库',pickupOrder:'提货单',supplierList:'供应商列表',warehouseSku:'仓库管理',productList:'产品列表',categoryManagement:'属性管理',overseasSkuMapping:'SKU 映射'};
const frame=document.querySelector('#prototypeFrame');

function openPage(key,updateHash=true){
  const page=pages[key]?key:'stock';
  if(location.protocol==='file:'){
    window.location.href=pages[page];
    return;
  }
  frame.src=pages[page];
  frame.title=`${pageNames[page]}查询原型`;
  if(updateHash)history.replaceState(null,'',`#${page}`);
}

window.addEventListener('message',event=>{
  const message=event.data;
  if(message?.type==='prototype:navigate'&&pages[message.page])openPage(message.page);
});
window.addEventListener('hashchange',()=>openPage(location.hash.slice(1),false));
openPage(location.hash.slice(1)||'stock',false);
