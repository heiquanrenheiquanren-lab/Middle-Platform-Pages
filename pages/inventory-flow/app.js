(function(){
  const {createApp,ref,reactive,computed}=window.Vue;
  const {ElMessage}=window.ElementPlus;
  const clone=value=>JSON.parse(JSON.stringify(value));
  const fmt=value=>Number(value||0).toLocaleString('zh-CN');
  const signed=value=>{const n=Number(value||0);return n>0?'+'+fmt(n):fmt(n)};
  const pad=value=>String(value).padStart(2,'0');
  const formatDate=date=>`${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
  const daysAgoAt=(days,time='10:30')=>{const d=new Date();d.setDate(d.getDate()-days);return `${formatDate(d)} ${time}`};
  const lastMonthAt=(day=18,time='14:15')=>{const now=new Date();const d=new Date(now.getFullYear(),now.getMonth()-1,day);return `${formatDate(d)} ${time}`};
  const defaultDateRange=()=>[];

  // 库存流水示例数据：覆盖常用出入库类型、跨团队超卖借货及海外仓无归属比例分摊算例
  const sourceFlows=[...InventoryFlowAge.crossTeamSamples,...InventoryFlowAge.ratioAllocationSamples,InventoryFlowAge.sample,
    {sku:'FF123456',warehouse:'跨跃猫物流仓',team:'TikTok',opType:'采购入库',before:0,after:200,opNo:'RK20261130003',bizNo:'TH20261130001',batchNos:['PC2611300003'],operator:'系统',operatedAt:daysAgoAt(0,'10:45')},
    {sku:'FF123456',warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',team:'TikTok',opType:'销售出库',before:210,after:180,opNo:'XS20261130019',bizNo:'SO20261130088',batchNos:[],operator:'系统',operatedAt:daysAgoAt(0,'09:20')},
    {sku:'FF123456',warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',team:'TikTok',opType:'调拨入库',before:150,after:210,opNo:'RK20261129005',bizNo:'DN20261110002',batchNos:[],operator:'系统',operatedAt:daysAgoAt(1,'16:20')},
    {sku:'U00US160015',warehouse:'万邑通 USWC Warehouse',team:'TikTok',opType:'货权转移出库',before:160,after:140,opNo:'HQ20261129002',bizNo:'TF2611290002',batchNos:[],operator:'张敏',operatedAt:daysAgoAt(1,'11:10')},
    {sku:'U00US160015',warehouse:'万邑通 USWC Warehouse',team:'独立站',opType:'货权转移入库',before:40,after:60,opNo:'HQ20261129003',bizNo:'TF2611290002',batchNos:[],operator:'张敏',operatedAt:daysAgoAt(1,'11:10')},
    {sku:'FF123456',warehouse:'跨越美国洛杉矶仓',team:'TikTok',opType:'调拨入库',before:80,after:120,opNo:'RK20261126008',bizNo:'DN20261105009',batchNos:[],operator:'系统',operatedAt:daysAgoAt(4,'14:10')},
    {sku:'U00US160015',warehouse:'坪山自营仓',team:'TikTok',opType:'加工入库',before:60,after:90,opNo:'JG20261125004',bizNo:'PT2611250004',batchNos:['PC2611250002'],operator:'郑豪阳',operatedAt:daysAgoAt(5,'15:20')},
    {sku:'FF123456',warehouse:'耗材仓-东莞2号',team:'TikTok',opType:'盘亏出库',before:65,after:60,opNo:'PK20261120001',bizNo:'SY2611200001',batchNos:['PC2611150001'],operator:'王磊',operatedAt:daysAgoAt(10,'17:05')},
    {sku:'FF123456',warehouse:'耗材仓-东莞2号',team:'TikTok',opType:'采购入库',before:0,after:65,opNo:'RK20261115001',bizNo:'PO20261110002',batchNos:['PC2611150001'],operator:'系统',operatedAt:daysAgoAt(15,'10:30')},
    {sku:'U00US160015',warehouse:'顺丰华南物流商仓',team:'TikTok',opType:'调拨入库',before:0,after:45,opNo:'RK20261111006',bizNo:'DB20261110004',batchNos:['PC2611110006'],operator:'系统',operatedAt:daysAgoAt(19,'11:00')},
    {sku:'140US260008',warehouse:'JASIC 精密供应商仓',team:'TikTok',opType:'采购入库',before:0,after:80,opNo:'JS-RK20261022001',bizNo:'PO20261018005',batchNos:['JS-RK20261022001'],operator:'系统',operatedAt:lastMonthAt(22,'14:20')},
    {sku:'FF123456',warehouse:'美通物流中转仓',team:'TikTok',opType:'采购入库',before:0,after:100,opNo:'RK20261015016',bizNo:'PO20261010001',batchNos:['PC2610150001'],operator:'系统',operatedAt:lastMonthAt(15,'10:30')},
    {sku:'FF123456',warehouse:'美通物流中转仓',team:'TikTok',opType:'销售出库',before:100,after:70,opNo:'XS20261018012',bizNo:'XS20261018012',batchNos:['PC2610150001'],operator:'刘敏',operatedAt:lastMonthAt(18,'09:15')},
    {sku:'FF123456',warehouse:'美通物流中转仓',team:'TikTok',opType:'调拨出库',before:70,after:50,opNo:'DB20261025002',bizNo:'DB20261025002',batchNos:['PC2610150001','PC2608210001'],operator:'系统',operatedAt:lastMonthAt(25,'11:05')},
    {sku:'U00US160015',warehouse:'美通物流中转仓',team:'TikTok',opType:'采购入库',before:0,after:80,opNo:'RK20260718021',bizNo:'CG20260715008',batchNos:['PC2607180001'],operator:'系统',operatedAt:'2026-07-18 10:00'},
    {sku:'U00US160015',warehouse:'美通物流中转仓',team:'TikTok',opType:'采购入库',before:80,after:150,opNo:'RK20260824011',bizNo:'CG20260820003',batchNos:['PC2608240001'],operator:'系统',operatedAt:'2026-08-24 10:00'},
    {sku:'U00US260010',warehouse:'元速跨境物流中转仓',team:'TikTok',opType:'采购入库',before:0,after:30,opNo:'RK20260901007',bizNo:'DB20260901007',batchNos:['PC2609010001'],operator:'系统',operatedAt:'2026-09-01 10:20'},
    {sku:'140US260008',warehouse:'深圳市华英科技有限公司',team:'eBay',opType:'采购入库',before:0,after:12,opNo:'RK20260812031',bizNo:'CG20260810005',batchNos:['PC2608120001'],operator:'系统',operatedAt:'2026-08-12 10:00'},
    {sku:'140US260008',warehouse:'深圳市华英科技有限公司',team:'B端团队',opType:'采购入库',before:12,after:33,opNo:'RK20260822018',bizNo:'CG20260820006',batchNos:['PC2608220001'],operator:'系统',operatedAt:'2026-08-22 10:00'},
    {sku:'34001001110',warehouse:'梧州供应商仓',team:'供应商团队',opType:'采购入库',before:0,after:26,opNo:'WZ-RK20260808012',bizNo:'CG20260806002',batchNos:['PC2608080001'],operator:'系统',operatedAt:'2026-08-08 10:00'},
    {sku:'34001001110',warehouse:'梧州供应商仓',team:'供应商团队',opType:'采购入库',before:26,after:56,opNo:'WZ-RK20260819007',bizNo:'CG20260818004',batchNos:['PC2608190001'],operator:'系统',operatedAt:'2026-08-19 10:00'},
    {sku:'U00US160015',warehouse:'台州华熙灯饰有限公司',team:'采购团队',opType:'采购入库',before:0,after:50,opNo:'TZ-RK20260903006',bizNo:'CG20260901003',batchNos:['PC2609030001'],operator:'系统',operatedAt:'2026-09-03 10:00'}
  ];
  const productNames={'MIG-200':'多功能气保焊机 200A',FF123456:'自动变光焊接面罩基础款',U00US160015:'ARC160焊机美规套装',U00US260010:'CUT55 ProLux等离子切割机','130US160003':'ARC160（AC-美规）','140US260008':'CUT55 ProLux','34001001110':'焊接帽子迷彩2-6 7/8'};
  const supportedFlows=sourceFlows.filter(row=>window.WarehouseAttributes.of(row.warehouse)!=='平台仓');

  const appInstance=createApp({
    setup(){
      const flows=ref(clone(supportedFlows).map(InventoryFlowAge.withChanges).map(row=>({...row,name:productNames[row.sku]||'—',warehouseCode:window.WarehouseAttributes.codeOf(row.warehouse),direction:row.after-row.before>0?'入库':row.after-row.before<0?'出库':'-',lingxingSku:'LX-'+row.sku,overseasSku:'OVS-'+row.sku,fnsku:'-'})));
      const filters=reactive({skuType:'sku',sku:'',productName:'',warehouses:[],teams:[],salesTeams:[],opTypes:[],allocationType:'',docType:'bizNo',no:'',dateRange:defaultDateRange()});
      const applied=reactive(clone(filters));
      const page=ref(1),pageSize=ref(20);

      const teams=[...new Set(flows.value.map(row=>row.team).filter(Boolean))];
      const salesTeamOptions=[...new Set(flows.value.map(row=>row.salesTeam).filter(Boolean))];
      const dateShortcuts=window.WarehouseAttributes.createDateShortcuts();
      const docPlaceholder=computed(()=>filters.docType==='opNo'?'请输入操作单号，支持多个，以逗号、空格或换行隔开':'请输入来源单据，支持多个，以逗号、空格或换行隔开');

      const splitValues=value=>String(value||'').split(/[,，、;；\s\n]+/).map(item=>item.trim()).filter(Boolean);

      const filteredRows=computed(()=>flows.value.filter(row=>{
        const skuField={sku:'sku',lingxingSku:'lingxingSku',overseasSku:'overseasSku',fnsku:'fnsku'}[applied.skuType]||'sku';
        const skus=splitValues(applied.sku);
        if(skus.length && !skus.some(k=>String(row[skuField]||'').toUpperCase().includes(k.toUpperCase())))return false;
        const productName=applied.productName.trim().toLowerCase();
        if(productName&&!row.name.toLowerCase().includes(productName))return false;
        if(applied.warehouses.length && !applied.warehouses.includes(row.warehouse))return false;
        if(applied.teams.length && !applied.teams.includes(row.team))return false;
        if(applied.salesTeams.length && !applied.salesTeams.includes(row.salesTeam))return false;
        if(applied.allocationType && row.allocationType!==applied.allocationType)return false;
        if(!window.WarehouseAttributes.matchesFlowTypes(applied.opTypes,row))return false;
        const nos=splitValues(applied.no);
        const docField=applied.docType==='opNo'?'opNo':'bizNo';
        if(nos.length && !nos.some(k=>String(row[docField]||'').toUpperCase().includes(k.toUpperCase())))return false;
        const start=applied.dateRange?.[0],end=applied.dateRange?.[1];
        if(start||end){
          const day=row.operatedAt.slice(0,10);
          if(start&&day<start)return false;
          if(end&&day>end)return false;
        }
        return true;
      }));
      const pagedRows=computed(()=>filteredRows.value.slice((page.value-1)*pageSize.value,page.value*pageSize.value));

      const handleAllocationTypeChange=val=>{if(val==='ratio')filters.salesTeams=[]};
      const query=()=>{Object.assign(applied,{...clone(filters),allocationType:filters.allocationType||''});page.value=1;ElMessage.success(`查询完成，共 ${filteredRows.value.length} 条流水记录`)};
      const resetFilters=()=>{Object.assign(filters,{skuType:'sku',sku:'',productName:'',warehouses:[],teams:[],salesTeams:[],opTypes:[],allocationType:'',docType:'bizNo',no:'',dateRange:defaultDateRange()});Object.assign(applied,clone(filters));page.value=1};
      const allocLabel=t=>t==='cross_team'?'跨团队借货':t==='ratio'?'比例分摊':'常规归属';
      const exportFlows=()=>{
        if(!filteredRows.value.length)return ElMessage.warning('当前筛选条件下暂无可导出的数据');
        if(!window.GlobalExportWorkbench)return ElMessage.warning('导出中心加载中，请稍后重试');
        const headers=['SKU','仓库名称','仓库编码','库存归属团队','销售/发货团队','出库/入库','变动类型','归属/分摊方式','操作前在库','操作数量','操作后在库','来源单据','操作单号','操作人','操作时间'];
        const rows=filteredRows.value.map(r=>[
          r.sku,r.warehouse,r.warehouseCode||'—',r.team,r.salesTeam||'—',r.direction,r.opType,
          allocLabel(r.allocationType),r.before,r.after-r.before,r.after,r.bizNo,r.opNo,r.operator,r.operatedAt
        ]);
        window.GlobalExportWorkbench.createTask({sourcePage:'库存流水',fileType:'xlsx',exportSheetName:'库存流水',exportHeaders:headers,exportRows:rows});
      };

      return{flowAge:ref(null),flowAlloc:ref(null),supportsAge:InventoryFlowAge.supports,filters,teams,salesTeamOptions,dateShortcuts,docPlaceholder,page,pageSize,filteredRows,pagedRows,fmt,signed,handleAllocationTypeChange,query,resetFilters,exportFlows};
    }
  });
  appInstance.component('FlowAgeDialog',InventoryFlowAge.dialog);
  appInstance.component('FlowAllocationDialog',InventoryFlowAge.allocationDialog);
  window.WarehouseAttributes.install(appInstance);
  appInstance.use(window.ElementPlus,{locale:window.UIKit&&window.UIKit.elLocaleZhCn}).mount('#app');
})();
