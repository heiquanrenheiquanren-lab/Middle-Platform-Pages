(function(){
  const {createApp,ref,reactive,computed,nextTick}=window.Vue;
  const {ElMessage}=window.ElementPlus;
  const pad=n=>String(n).padStart(2,'0');
  const fmt=n=>Number(n||0).toLocaleString('zh-CN');
  const signed=n=>{const v=Number(n||0);return v>0?'+'+fmt(v):fmt(v)};
  const dateStr=daysAgo=>{const d=new Date();d.setDate(d.getDate()-daysAgo);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
  const nowStamp=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
  const defaultYesterday=()=>[dateStr(1),dateStr(1)];
  const splitValues=v=>String(v||'').split(/[,，、;；\s\n]+/).map(s=>s.trim()).filter(Boolean);

  const productMeta={
    'MIG-200':{name:'多功能气保焊机 200A',lingxingSku:'LX-MIG-200',overseasSku:'OVS-MIG-200'},
    'FF123456':{name:'自动变光焊接面罩基础款',lingxingSku:'LX-FF123456',overseasSku:'OVS-FF123456'},
    'U00US160015':{name:'ARC160焊机美规套装',lingxingSku:'LX-U00US160015',overseasSku:'OVS-U00US160015'},
    '140US260008':{name:'CUT55 ProLux 等离子切割机',lingxingSku:'LX-140US260008',overseasSku:'OVS-140US260008'}
  };

  function makeFlow(daysAgo,time,cfg){
    const d=dateStr(daysAgo);
    const delta=Number(cfg.delta);
    const allocType=cfg.allocationType||'cross_team';
    return window.InventoryFlowAge.withChanges({
      warehouse:cfg.warehouse,
      sku:cfg.sku,
      team:cfg.ownerTeam,
      salesTeam:allocType==='cross_team'?(cfg.salesTeam||''):'',
      isCrossTeam:allocType==='cross_team',
      allocationType:allocType,
      opType:cfg.opType||'销售出库',
      before:cfg.before,
      after:cfg.before+delta,
      opNo:cfg.opNo,
      bizNo:cfg.bizNo,
      platform:allocType==='cross_team'?(cfg.platform||''):'',
      shopName:allocType==='cross_team'?(cfg.shopName||''):'',
      operator:'系统',
      operatedAt:`${d} ${time}`,
      date:d,
      changes:cfg.changes||[['PC2612210018','331～360天',cfg.before,delta]],
      allocationDetail:cfg.allocationDetail
    });
  }

  // 构建覆盖 T-0 ~ T-8 的「跨团队借货」与「无归属比例分摊」流水事实底稿
  const rawFlows=[];
  // 1) FF123456 独立站 连续 8 天跨团队超卖（T-8 ~ T-1，红色高亮）
  for(let d=8;d>=1;d--){
    const orderNo=`EC${dateStr(d).replace(/-/g,'')}101`;
    const alloc={
      modeLabel:'跨团队缺口按在库比例分摊',totalQty:-6,
      ruleNote:'独立站当前可用库存为 0，实发 6 件全部作为缺口按其他有效业务团队可用库存比例分摊',
      rows:[{team:'TikTok',availableBefore:180,ratio:'66.7%',qty:-4,note:'—'},{team:'eBay',availableBefore:90,ratio:'33.3%',qty:-2,note:'—'}]
    };
    rawFlows.push(makeFlow(d,'11:05',{warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'FF123456',ownerTeam:'TikTok',salesTeam:'独立站',before:180,delta:-4,opNo:`OP${d}101A`,bizNo:orderNo,platform:'Shopify',shopName:'Shopify-US官网旗舰店',changes:[['PC2612210025','331～360天',11,-4]],allocationDetail:alloc}));
    rawFlows.push(makeFlow(d,'11:05',{warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'FF123456',ownerTeam:'eBay',salesTeam:'独立站',before:90,delta:-2,opNo:`OP${d}101B`,bizNo:orderNo,platform:'Shopify',shopName:'Shopify-US官网旗舰店',changes:[['PC2612210026','181～210天',15,-2]],allocationDetail:alloc}));
  }
  // 2) MIG-200 TikTok 连续 3 天跨团队超卖（T-3 ~ T-1，橙色预警）
  [3,2,1].forEach(d=>{
    const orderNo=`EC${dateStr(d).replace(/-/g,'')}201`;
    const alloc={
      modeLabel:'跨团队缺口按在库比例分摊',totalQty:-6,
      ruleNote:'TikTok 实发 8 件，先扣自有可用 2 件，剩余缺口 6 件按其他有效业务团队可用库存比例分摊',
      rows:[{team:'Amazon',availableBefore:10,ratio:'33.3%',qty:-2,note:'—'},{team:'eBay',availableBefore:20,ratio:'66.7%',qty:-4,note:'—'}]
    };
    if(d!==2){
      rawFlows.push(makeFlow(d,'10:15',{warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',ownerTeam:'Amazon',salesTeam:'TikTok',before:10,delta:-2,opNo:`OP${d}201A`,bizNo:orderNo,platform:'TikTok',shopName:'TikTok-US美区1号店',changes:[['PC2612210032','211～240天',10,-2]],allocationDetail:alloc}));
    }
    rawFlows.push(makeFlow(d,'10:15',{warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',ownerTeam:'eBay',salesTeam:'TikTok',before:20,delta:-4,opNo:`OP${d}201B`,bizNo:orderNo,platform:'TikTok',shopName:'TikTok-US美区1号店',changes:[['PC2612210018','331～360天',14,-4]],allocationDetail:alloc}));
  });
  rawFlows.push(makeFlow(1,'16:40',{
    warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',ownerTeam:'eBay',salesTeam:'TikTok',before:16,delta:-1,opNo:'OP1202A',bizNo:`EC${dateStr(1).replace(/-/g,'')}202`,platform:'TikTok',shopName:'TikTok-US美区2号店',
    changes:[['PC2612210018','331～360天',10,-1]],
    allocationDetail:{modeLabel:'跨团队缺口按在库比例分摊',totalQty:-1,ruleNote:'TikTok 库存为 0，实发 1 件按有效团队可用比例扣减 eBay',rows:[{team:'eBay',availableBefore:16,ratio:'100.0%',qty:-1,note:'—'}]}
  }));
  // 3) U00US160015 eBay 仅 T-1 单日跨团队超卖（无店铺兜底显示 —）
  rawFlows.push(makeFlow(1,'14:20',{
    warehouse:'万邑通 USWC Warehouse',sku:'U00US160015',ownerTeam:'Amazon',salesTeam:'eBay',before:45,delta:-3,opNo:'OP1301A',bizNo:`EC${dateStr(1).replace(/-/g,'')}301`,platform:'',shopName:'',
    changes:[['PC2611150008','31～60天',45,-3]],
    allocationDetail:{modeLabel:'跨团队缺口按在库比例分摊',totalQty:-3,ruleNote:'eBay 可用库存为 0，实发 3 件扣减 Amazon 可用库存',rows:[{team:'Amazon',availableBefore:45,ratio:'100.0%',qty:-3,note:'—'}]}
  }));
  // 4) T-1 海外仓无归属比例分摊：盘亏出库（-6 / -3）+ 其他入库（+8 / +3，含尾差调整 1 件）
  const lossAlloc={
    modeLabel:'无归属按在库比例分摊',totalQty:-10,
    ruleNote:'海外仓盘亏出库单无法匹配中台业务单据，按当时各有效业务团队可用库存比例分摊',
    rows:[{team:'TikTok',availableBefore:60,ratio:'60.0%',qty:-6,note:'—'},{team:'eBay',availableBefore:30,ratio:'30.0%',qty:-3,note:'—'},{team:'Amazon',availableBefore:10,ratio:'10.0%',qty:-1,note:'—'}]
  };
  const lossDoc=`ADJ${dateStr(1).replace(/-/g,'')}001`;
  rawFlows.push(makeFlow(1,'18:10',{allocationType:'ratio',opType:'盘亏出库',warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'FF123456',ownerTeam:'TikTok',before:60,delta:-6,opNo:'PK1001A',bizNo:lossDoc,changes:[['PC2612210025','331～360天',11,-6]],allocationDetail:lossAlloc}));
  rawFlows.push(makeFlow(1,'18:10',{allocationType:'ratio',opType:'盘亏出库',warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'FF123456',ownerTeam:'eBay',before:30,delta:-3,opNo:'PK1001B',bizNo:lossDoc,changes:[['PC2612210026','181～210天',15,-3]],allocationDetail:lossAlloc}));

  const inAlloc={
    modeLabel:'无归属按在库比例分摊',totalQty:12,
    ruleNote:'海外仓其他入库单无法匹配中台业务单据，按当时各有效业务团队可用库存比例向下取整分摊，余数 1 件按固定排序分配给 eBay',
    rows:[{team:'eBay',availableBefore:60,ratio:'60.0%',qty:8,note:'含尾差调整 1 件'},{team:'Amazon',availableBefore:30,ratio:'30.0%',qty:3,note:'—'},{team:'TikTok',availableBefore:10,ratio:'10.0%',qty:1,note:'—'}]
  };
  const inDoc=`OTH${dateStr(1).replace(/-/g,'')}002`;
  rawFlows.push(makeFlow(1,'16:40',{allocationType:'ratio',opType:'其他入库',warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',ownerTeam:'eBay',before:60,delta:8,opNo:'QT1002A',bizNo:inDoc,changes:[['PC2612240001','0～30天',0,8]],allocationDetail:inAlloc}));
  rawFlows.push(makeFlow(1,'16:40',{allocationType:'ratio',opType:'其他入库',warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',ownerTeam:'Amazon',before:30,delta:3,opNo:'QT1002B',bizNo:inDoc,changes:[['PC2612240002','0～30天',0,3]],allocationDetail:inAlloc}));

  // 5) 今天 T-0 实时记录
  rawFlows.push(makeFlow(0,'09:15',{
    warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'140US260008',ownerTeam:'TikTok',salesTeam:'B端团队',before:32,delta:-5,opNo:'OP0401A',bizNo:`EC${dateStr(0).replace(/-/g,'')}401`,platform:'B2B',shopName:'北美B端大客户通道',
    changes:[['PC2612010004','0～30天',32,-5]],
    allocationDetail:{modeLabel:'跨团队缺口按在库比例分摊',totalQty:-5,ruleNote:'B端团队可用库存为 0，实发 5 件按可用比例扣减 TikTok',rows:[{team:'TikTok',availableBefore:32,ratio:'100.0%',qty:-5,note:'—'}]}
  }));

  // 预计算跨团队借货连续超卖天数
  const salesDaySet=new Map();
  rawFlows.filter(f=>f.allocationType==='cross_team').forEach(f=>{
    const key=`${f.warehouse}|${f.sku}|${f.salesTeam}`;
    if(!salesDaySet.has(key))salesDaySet.set(key,new Set());
    salesDaySet.get(key).add(f.date);
  });
  function calcStreakDays(warehouse,sku,salesTeam,dateValue){
    const set=salesDaySet.get(`${warehouse}|${sku}|${salesTeam}`);
    if(!set||!set.has(dateValue))return 0;
    let streak=0;
    const cur=new Date(dateValue+'T00:00:00');
    while(true){
      const s=`${cur.getFullYear()}-${pad(cur.getMonth()+1)}-${pad(cur.getDate())}`;
      if(!set.has(s))break;
      streak++;
      cur.setDate(cur.getDate()-1);
    }
    return streak;
  }

  const appInstance=createApp({
    setup(){
      const reportTable=ref(null),flowAge=ref(null),flowAlloc=ref(null);
      const updatedAt=ref(nowStamp());
      const state=reactive({mergeByPeriod:false});
      const filters=reactive({dateRange:defaultYesterday(),allocationType:'cross_team',opTypes:[],warehouses:[],countries:[],codeType:'SKU',codes:'',productName:'',ownerTeams:[],salesTeams:[],minStreak:''});
      const applied=reactive(JSON.parse(JSON.stringify(filters)));
      const sortState=reactive({prop:'',order:''});
      const page=ref(1),pageSize=ref(20);
      const detailVisible=ref(false),detailRow=ref(null);

      const dateShortcuts=window.WarehouseAttributes.createDateShortcuts();
      const opTypeOptions=['销售出库','盘亏出库','盘盈入库','其他入库','其他出库'];
      const teamOptions=[...new Set(rawFlows.map(f=>f.team).filter(Boolean))];
      const salesTeamOptions=[...new Set(rawFlows.map(f=>f.salesTeam).filter(Boolean))];
      const streakFilterDisabled=computed(()=>state.mergeByPeriod || filters.allocationType==='ratio');

      // —— 列配置（遵循全站通用列配置交互：固定列锁定、搜索、平铺勾选、拖拽调序、恢复默认、持久化与导出同步）——
      const columnStorageKey='inventory_report_columns_v1';
      const defaultColumns=['lingxingSku','overseasSku','productName','ownerTeam','allocationType','opType','salesTeam','netQty','docCount','streakDays','shopsText'];
      const loadSavedColumns=()=>{
        try{
          const raw=JSON.parse(localStorage.getItem(columnStorageKey)||'null');
          if(Array.isArray(raw)){
            const valid=raw.filter(k=>defaultColumns.includes(k));
            if(valid.length)return valid;
          }
        }catch{}
        return [...defaultColumns];
      };
      const visibleColumns=ref(loadSavedColumns());
      const configOpen=ref(false),draft=ref([]),keyword=ref(''),dragKey=ref('');
      const activeFixedLeft=computed(()=>state.mergeByPeriod?['warehouse','sku']:['date','warehouse','sku']);
      const activeFixed=computed(()=>[...activeFixedLeft.value,'action']);
      const activeLabels=computed(()=>({
        date:'统计日期',warehouse:'仓库名称',sku:'SKU',
        lingxingSku:'领星 SKU',overseasSku:'海外仓 SKU',productName:'品名',
        ownerTeam:'库存归属团队',allocationType:'归属/分摊方式',opType:'变动类型',salesTeam:'销售/发货团队',
        netQty:'分摊/扣减数量',docCount:'涉及单据数',
        streakDays:state.mergeByPeriod?'周期内超卖天数':'连续超卖天数',
        shopsText:'涉及店铺',action:'操作'
      }));
      const selectedColumnOrder=computed(()=>[...activeFixedLeft.value,...draft.value,'action']);
      const choices=computed(()=>{
        const q=keyword.value.trim().toLowerCase();
        const all=[...activeFixedLeft.value,...defaultColumns,'action'];
        return all.filter(k=>(activeLabels.value[k]||'').toLowerCase().includes(q));
      });
      function editColumns(){
        draft.value=[...visibleColumns.value];
        keyword.value='';
        configOpen.value=true;
      }
      function restoreColumns(){
        draft.value=[...defaultColumns];
        keyword.value='';
      }
      function toggleColumn(key,checked){
        if(activeFixed.value.includes(key))return;
        if(checked && !draft.value.includes(key))draft.value.push(key);
        if(!checked)draft.value=draft.value.filter(k=>k!==key);
      }
      function dragColumn(event,key){
        if(activeFixed.value.includes(key)){event.preventDefault();return;}
        dragKey.value=key;
        if(event.dataTransfer){event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',key);}
      }
      function dropColumn(event,target){
        const source=dragKey.value||(event.dataTransfer&&event.dataTransfer.getData('text/plain'))||'';
        dragKey.value='';
        if(!source||source===target||activeFixed.value.includes(source)||activeFixed.value.includes(target))return;
        const from=draft.value.indexOf(source),to=draft.value.indexOf(target);
        if(from<0||to<0||from===to)return;
        const next=draft.value.filter(k=>k!==source);
        next.splice(next.indexOf(target),0,source);
        draft.value=next;
      }
      function saveColumns(){
        if(sortState.prop && !activeFixed.value.includes(sortState.prop) && !draft.value.includes(sortState.prop) && !(sortState.prop==='periodDays' && draft.value.includes('streakDays'))){
          reportTable.value?.clearSort?.();
          sortState.prop='';sortState.order='';
        }
        visibleColumns.value=[...draft.value];
        try{localStorage.setItem(columnStorageKey,JSON.stringify(visibleColumns.value));}catch{}
        configOpen.value=false;
        nextTick(()=>reportTable.value?.doLayout?.());
        ElMessage.success('列配置已保存并应用');
      }

      function handleAllocationTypeChange(val){
        if(val==='ratio'){
          filters.salesTeams=[];
          filters.minStreak='';
        }
        if(val==='cross_team'){
          filters.opTypes=[];
        }
      }

      const filteredFlows=computed(()=>rawFlows.filter(f=>{
        const [start,end]=applied.dateRange||[];
        if(start && f.date<start)return false;
        if(end && f.date>end)return false;
        if(applied.allocationType && f.allocationType!==applied.allocationType)return false;
        if(applied.opTypes.length && !applied.opTypes.includes(f.opType))return false;
        if(applied.warehouses.length && !applied.warehouses.includes(f.warehouse))return false;
        if(applied.countries.length){
          const country=window.WarehouseAttributes.countryOf(f.warehouse)||'';
          if(!applied.countries.includes(country))return false;
        }
        const meta=productMeta[f.sku]||{name:'—',lingxingSku:'',overseasSku:''};
        const codes=splitValues(applied.codes);
        if(codes.length){
          const targetCode=applied.codeType==='领星 SKU'?meta.lingxingSku:applied.codeType==='海外仓 SKU'?meta.overseasSku:applied.codeType==='来源单据'?f.bizNo:f.sku;
          if(!codes.some(c=>String(targetCode||'').toUpperCase().includes(c.toUpperCase())))return false;
        }
        if(applied.productName.trim() && !meta.name.toLowerCase().includes(applied.productName.trim().toLowerCase()))return false;
        if(applied.ownerTeams.length && !applied.ownerTeams.includes(f.team))return false;
        if(applied.salesTeams.length && !applied.salesTeams.includes(f.salesTeam))return false;
        return true;
      }));

      const aggregatedRows=computed(()=>{
        const map=new Map();
        filteredFlows.value.forEach(f=>{
          const key=state.mergeByPeriod
            ? `${f.warehouse}|${f.sku}|${f.team}|${f.allocationType}|${f.opType}|${f.salesTeam}`
            : `${f.date}|${f.warehouse}|${f.sku}|${f.team}|${f.allocationType}|${f.opType}|${f.salesTeam}`;
          if(!map.has(key)){
            const meta=productMeta[f.sku]||{name:'—',lingxingSku:'',overseasSku:''};
            map.set(key,{
              rowKey:key,date:f.date,warehouse:f.warehouse,warehouseAttribute:window.WarehouseAttributes.of(f.warehouse),
              warehouseCode:window.WarehouseAttributes.codeOf(f.warehouse),sku:f.sku,lingxingSku:meta.lingxingSku,
              overseasSku:meta.overseasSku,productName:meta.name,ownerTeam:f.team,allocationType:f.allocationType,
              opType:f.opType,salesTeam:f.salesTeam,netQty:0,docSet:new Set(),shopSet:new Set(),daySet:new Set(),orders:[]
            });
          }
          const g=map.get(key);
          g.netQty+=(f.after-f.before);
          g.docSet.add(f.bizNo);
          g.daySet.add(f.date);
          if(f.shopName){
            const hasPrefix=f.platform && f.shopName.toLowerCase().startsWith(f.platform.toLowerCase());
            g.shopSet.add((f.platform && !hasPrefix)?`${f.platform} - ${f.shopName}`:f.shopName);
          }
          g.orders.push(f);
        });
        let list=[...map.values()].map(g=>({
          ...g,
          docCount:g.docSet.size,
          streakDays:(state.mergeByPeriod || g.allocationType!=='cross_team')?0:calcStreakDays(g.warehouse,g.sku,g.salesTeam,g.date),
          periodDays:g.allocationType==='cross_team'?g.daySet.size:0,
          shopsText:[...g.shopSet].join('、')
        }));
        if(!state.mergeByPeriod && applied.minStreak){
          list=list.filter(r=>r.allocationType==='cross_team' && r.streakDays>=Number(applied.minStreak));
        }
        return list;
      });

      const sortedRows=computed(()=>{
        const list=[...aggregatedRows.value];
        const {prop,order}=sortState;
        if(prop && order){
          const dir=order==='ascending'?1:-1;
          list.sort((a,b)=>{
            const va=a[prop],vb=b[prop];
            if(typeof va==='number' && typeof vb==='number')return (va-vb)*dir;
            return String(va||'').localeCompare(String(vb||''))*dir;
          });
          return list;
        }
        return list.sort((a,b)=>{
          if(!state.mergeByPeriod && a.date!==b.date)return b.date.localeCompare(a.date);
          return Math.abs(b.netQty)-Math.abs(a.netQty);
        });
      });

      const pagedRows=computed(()=>sortedRows.value.slice((page.value-1)*pageSize.value,page.value*pageSize.value));

      const globalDistinctDocs=computed(()=>{
        const s=new Set();
        sortedRows.value.forEach(r=>r.orders.forEach(o=>s.add(o.bizNo)));
        return s.size;
      });
      const globalQtyStats=computed(()=>{
        let inQty=0,outQty=0;
        sortedRows.value.forEach(r=>{
          if(r.netQty>0)inQty+=r.netQty;
          else outQty+=r.netQty;
        });
        return {inQty,outQty,netQty:inQty+outQty};
      });

      function getSummaries({columns}){
        return columns.map((col,idx)=>{
          if(idx===0)return '合计';
          if(col.property==='netQty'){
            const {inQty,outQty,netQty}=globalQtyStats.value;
            if(inQty>0 && outQty<0)return `净 ${signed(netQty)}（入 +${fmt(inQty)} / 出 ${signed(outQty)}）`;
            return signed(netQty);
          }
          if(col.property==='docCount')return fmt(globalDistinctDocs.value);
          return '';
        });
      }

      function handleSortChange({prop,order}){
        sortState.prop=order?prop:'';
        sortState.order=order||'';
        page.value=1;
      }

      function handleMergeChange(checked){
        if(checked){filters.minStreak='';applied.minStreak='';}
        page.value=1;
        nextTick(()=>reportTable.value?.doLayout?.());
      }

      function query(){
        Object.assign(applied,{
          dateRange:[...(filters.dateRange||defaultYesterday())],
          allocationType:filters.allocationType||'',
          opTypes:[...(filters.opTypes||[])],
          warehouses:[...(filters.warehouses||[])],
          countries:[...(filters.countries||[])],
          codeType:filters.codeType||'SKU',
          codes:filters.codes||'',
          productName:filters.productName||'',
          ownerTeams:[...(filters.ownerTeams||[])],
          salesTeams:[...(filters.salesTeams||[])],
          minStreak:filters.minStreak||''
        });
        page.value=1;
        updatedAt.value=nowStamp();
        ElMessage.success(`查询完成，共 ${sortedRows.value.length} 条记录`);
      }

      function reset(){
        Object.assign(filters,{dateRange:defaultYesterday(),allocationType:'cross_team',opTypes:[],warehouses:[],countries:[],codeType:'SKU',codes:'',productName:'',ownerTeams:[],salesTeams:[],minStreak:''});
        Object.assign(applied,JSON.parse(JSON.stringify(filters)));
        sortState.prop='';sortState.order='';
        page.value=1;
      }

      function streakClass(days){
        if(days>=7)return 'streak-danger';
        if(days>=3)return 'streak-warn';
        return '';
      }

      function openDetail(row){
        detailRow.value=row;
        detailVisible.value=true;
      }

      function copyCode(val,label){
        if(!val)return;
        if(navigator.clipboard?.writeText)navigator.clipboard.writeText(String(val)).catch(()=>{});
        ElMessage.success(`已复制${label}：${val}`);
      }

      function copyColumn(key,label){
        const vals=[...new Set(sortedRows.value.map(r=>String(r[key]||'').trim()).filter(Boolean))];
        if(!vals.length)return ElMessage.warning(`当前列表无可复制的${label}`);
        if(navigator.clipboard?.writeText)navigator.clipboard.writeText(vals.join('\n')).catch(()=>{});
        ElMessage.success(`已复制 ${vals.length} 条${label}`);
      }

      function handleExport(cmd){
        if(!sortedRows.value.length)return ElMessage.warning('当前筛选条件下暂无可导出的数据');
        if(!window.GlobalExportWorkbench)return ElMessage.warning('导出中心加载中，请稍后重试');
        const allocText=t=>t==='cross_team'?'跨团队借货':'比例分摊';
        if(cmd==='summary'){
          const fixedHeaders=state.mergeByPeriod?['仓库名称','仓库编码','SKU']:['统计日期','仓库名称','仓库编码','SKU'];
          const dynamicHeaders=visibleColumns.value.map(k=>activeLabels.value[k]);
          const headers=[...fixedHeaders,...dynamicHeaders];
          const valOf=(r,k)=>{
            if(k==='lingxingSku')return r.lingxingSku||'—';
            if(k==='overseasSku')return r.overseasSku||'—';
            if(k==='productName')return r.productName;
            if(k==='ownerTeam')return r.ownerTeam;
            if(k==='allocationType')return allocText(r.allocationType);
            if(k==='opType')return r.opType;
            if(k==='salesTeam')return r.salesTeam||'—';
            if(k==='netQty')return r.netQty;
            if(k==='docCount')return r.docCount;
            if(k==='streakDays')return r.allocationType==='cross_team'?(state.mergeByPeriod?r.periodDays:r.streakDays):'—';
            if(k==='shopsText')return r.shopsText||'—';
            return '—';
          };
          const rows=sortedRows.value.map(r=>[
            ...(state.mergeByPeriod?[r.warehouse,r.warehouseCode,r.sku]:[r.date,r.warehouse,r.warehouseCode,r.sku]),
            ...visibleColumns.value.map(k=>valOf(r,k))
          ]);
          window.GlobalExportWorkbench.createTask({sourcePage:'库存报表-跨团队与分摊汇总',fileType:'xlsx',exportSheetName:'跨团队与分摊汇总',exportHeaders:headers,exportRows:rows});
        }else{
          const headers=['统计日期','仓库名称','仓库编码','SKU','领星 SKU','海外仓 SKU','品名','库存归属团队','归属/分摊方式','变动类型','销售/发货团队','来源单据','平台','店铺','操作单号','变动数量','过账时间'];
          const rows=[];
          sortedRows.value.forEach(r=>{
            r.orders.forEach(o=>{
              rows.push([o.date,r.warehouse,r.warehouseCode,r.sku,r.lingxingSku||'—',r.overseasSku||'—',r.productName,r.ownerTeam,allocText(r.allocationType),r.opType,r.salesTeam||'—',o.bizNo,o.platform||'—',o.shopName||'—',o.opNo,o.after-o.before,o.operatedAt]);
            });
          });
          window.GlobalExportWorkbench.createTask({sourcePage:'库存报表-分摊与扣减关联明细',fileType:'xlsx',exportSheetName:'分摊与扣减关联明细',exportHeaders:headers,exportRows:rows});
        }
      }

      return {
        reportTable,flowAge,flowAlloc,updatedAt,state,filters,applied,page,pageSize,
        dateShortcuts,opTypeOptions,teamOptions,salesTeamOptions,streakFilterDisabled,sortedRows,pagedRows,detailVisible,detailRow,
        visibleColumns,configOpen,draft,keyword,dragKey,activeFixed,activeLabels,selectedColumnOrder,choices,
        editColumns,restoreColumns,toggleColumn,dragColumn,dropColumn,saveColumns,
        fmt,signed,getSummaries,handleAllocationTypeChange,handleSortChange,handleMergeChange,query,reset,streakClass,openDetail,copyCode,copyColumn,handleExport
      };
    }
  });
  appInstance.component('FlowAgeDialog',window.InventoryFlowAge.dialog);
  appInstance.component('FlowAllocationDialog',window.InventoryFlowAge.allocationDialog);
  window.WarehouseAttributes.install(appInstance);
  appInstance.use(window.ElementPlus,{locale:window.UIKit&&window.UIKit.elLocaleZhCn}).mount('#app');
})();
