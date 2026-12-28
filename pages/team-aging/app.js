(() => {
  const { ref, reactive, computed, createApp } = Vue;
  const teams = ['独立站', '沃尔玛', 'eBay'];
  const bands = Array.from({ length: 12 }, (_, i) => (i ? i * 30 + 1 : 0) + '～' + (i + 1) * 30 + '天').concat('361天以上');
  const percent = value => (100 * value).toFixed(1) + '%';
  const sum = values => values.reduce((a,b) => a + b, 0);

  function quantities(values) {
    const total = sum(values);
    const over150 = sum(values.slice(5));
    const old = sum(values.slice(6));
    const over360 = values[12] || 0;
    const result = { total, over150, old, over360, ratio: total ? old / total : 0 };
    values.forEach((qty,i) => result['age'+i] = qty);
    return result;
  }
  function combine(rows) {
    return quantities(bands.map((_,i) => sum(rows.map(row => row['age'+i]))));
  }

  // 首个 SKU 使用计划部讨论稿中的 300 件算例，其余仅用于演示筛选和分页。
  const example = [
    [58,16,8,8,0,0,7,0,0,0,0,3,0],
    [29,23,12,15,0,0,15,0,0,0,0,6,0],
    [3,21,15,22,0,0,28,0,0,0,0,11,0]
  ];
  const products = [
    ['MIG-200','多功能气保焊机 200A'], ['CUT-50','空气等离子切割机'],
    ['TIG-200P','脉冲氩弧焊机'], ['MMA-160','便携式手工电弧焊机'],
    ['E71T-08','药芯焊丝 0.8mm'], ['WH-900','自动变光焊接面罩']
  ];
  const examples = WarehouseAttributes.catalog.filter(w => w.rawType === '海外仓' && w.status === '启用')
    .flatMap((w,k) => teams.map((team,j) => {
      const [sku,name] = products[k % products.length];
      const values = k === 0 ? example[j] : bands.map((_,i) =>
        i < 3 ? (k*17+j*13+i*23)%80 + 2 : (i+k+j)%4 || k===1 ? 0 : (k*7+i*j)%38);
      return { id:w.code+'-'+j, code:w.code, warehouse:w.shortName, fullName:w.name, warehouseAttribute:WarehouseAttributes.of(w.name)||'海外仓', country:w.country||WarehouseAttributes.countryOf(w.name)||'', sku, lingxingSku:'LX-'+sku, overseasSku:'OVS-'+sku, name, team, ...quantities(values) };
    }));

  const legacy = [
    {id:'13',batchNo:'PC2609150001',warehouse:'耗材仓-东莞2号',team:'TikTok',sku:'FF123456',name:'自动变光焊接面罩基础款',inboundType:'采购入库',bizNo:'CG20260912001',receivedQty:60,remainingAvailableQty:42,inboundAt:'2026-09-15 10:30',storageAge:5},
    {id:'1',batchNo:'PC2608280001',warehouse:'美通物流中转仓',team:'TikTok',sku:'FF123456',name:'自动变光焊接面罩基础款',inboundType:'采购入库',bizNo:'CG20260820001',receivedQty:100,remainingAvailableQty:30,inboundAt:'2026-08-28 10:30',storageAge:23},
    {id:'2',batchNo:'PC2608210001',warehouse:'美通物流中转仓',team:'eBay',sku:'FF123456',name:'自动变光焊接面罩基础款',inboundType:'采购入库',bizNo:'CG20260818006',receivedQty:50,remainingAvailableQty:40,inboundAt:'2026-08-21 10:10',storageAge:30},
    {id:'3',batchNo:'PC2607180001',warehouse:'美通物流中转仓',team:'TikTok',sku:'U00US160015',name:'ARC160焊机美规套装',inboundType:'采购入库',bizNo:'CG20260715008',receivedQty:80,remainingAvailableQty:75,inboundAt:'2026-07-18 10:00',storageAge:64},
    {id:'4',batchNo:'PC2608240001',warehouse:'美通物流中转仓',team:'TikTok',sku:'U00US160015',name:'ARC160焊机美规套装',inboundType:'采购入库',bizNo:'CG20260820003',receivedQty:70,remainingAvailableQty:35,inboundAt:'2026-08-24 10:00',storageAge:27},
    {id:'5',batchNo:'PC2609010001',warehouse:'元速跨境物流中转仓',team:'TikTok',sku:'U00US260010',name:'CUT55 ProLux等离子切割机',inboundType:'调拨入库',bizNo:'DB20260901007',receivedQty:30,remainingAvailableQty:0,inboundAt:'2026-09-01 10:20',storageAge:19}
  ];
  const updatedAt='2026-12-21 16:00';
  const columns=[
    ['lingxingSku','领星 SKU',150],['overseasSku','海外仓 SKU',150],['team','团队',96],['name','品名',220],
    ['band','当前库龄段',128],['initial','批次入库数量',132,true],['balance','批次剩余在库库存',158,true],
    ['type','入库类型',108],['bizNo','来源单据',148],['inheritedBatch','继承批次',176],
    ['inboundAt','入库时间',156],['days','在库库龄（天）',152,true]
  ].map(([key,title,width,numeric])=>({key,title,width,numeric}));
  const fixedLabels={warehouse:'仓库名称',batchNo:'批次号',sku:'SKU'};
  const fieldLabels={...fixedLabels,...Object.fromEntries(columns.map(c=>[c.key,c.title]))};
  const fixedColumns=Object.keys(fixedLabels);
  const defaultColumns=columns.map(c=>c.key);
  const columnKey='team-aging:batch-columns:v4';

  const agingColumns=[
    {key:'lingxingSku',title:'领星 SKU',width:150},
    {key:'overseasSku',title:'海外仓 SKU',width:150},
    {key:'name',title:'品名',width:210},
    {key:'total',title:'在库库存',width:128},
    ...bands.map((band,i)=>({key:'age'+i,title:band,width:132,band,bandIndex:i}))
  ];
  const agingFixedLeft=['warehouse','sku','team'];
  const agingFixedColumns=[...agingFixedLeft,'action'];
  const agingFieldLabels={warehouse:'仓库名称',sku:'SKU',team:'团队',action:'操作',...Object.fromEntries(agingColumns.map(c=>[c.key,c.title]))};
  const defaultAgingColumns=agingColumns.map(c=>c.key);
  const agingColumnKey='team-aging:aging-columns:v3';
  const ageThresholdOptions=[
    {value:'all',label:'全部'},
    {value:'150',label:'超150天'},
    {value:'180',label:'超180天'},
    {value:'360',label:'超360天'}
  ];

  function readSavedColumns(storageKey, defaults){
    try {
      const saved=JSON.parse(localStorage.getItem(storageKey));
      if(Array.isArray(saved))return [...new Set(saved.filter(key=>defaults.includes(key)))];
    } catch {}
    return [...defaults];
  }
  const batches=[];
  const daySeq={};
  const nextBatchNo=yymmdd=>{
    daySeq[yymmdd]=(daySeq[yymmdd]||0)+1;
    return 'PC'+yymmdd+String(daySeq[yymmdd]).padStart(4,'0');
  };
  function addBatch(b) {
    b.id=b.batchNo;
    batches.push(b);
  }
  const dayOffset=(baseYmd,days)=>{
    const d=new Date(baseYmd+'T00:00:00Z');
    d.setUTCDate(d.getUTCDate()-days);
    return d.toISOString().slice(0,10);
  };
  const initBandDays=[15,45,75,105,135,165,195,225,255,285,315,345,380];
  // 期初示例按海外仓真实库龄天数反推入库时间，入库类型记为「期初入库」，来源单据为空。
  const data=examples.map((item,k)=>{
    const {warehouse,fullName,code,warehouseAttribute,country,team,sku,lingxingSku,overseasSku,name,id}=item;
    const base={warehouse,fullName,code,warehouseAttribute,country,team,sku,lingxingSku,overseasSku,name};
    const start=batches.length;
    bands.forEach((band,i)=>{
      const balance=item['age'+i];
      if (!balance) return;
      const fresh=k>=3 && i===0, transfer=k>=3 && i===1;
      const seq=String(batches.length+1).padStart(3,'0');
      const days=fresh?17:transfer?47:initBandDays[i];
      const initDay=dayOffset('2026-12-21',Math.max(0,days-1));
      const inboundAt=fresh?'2026-12-05 09:30':transfer?'2026-12-12 10:00':initDay+' 00:00';
      const batchDay=fresh?'261205':transfer?'261212':'261221';
      const initial=balance+(fresh?6:0);
      const srcNo='PC261105'+String(batches.length+1).padStart(4,'0');
      const inheritedBatch=transfer?(k===3?srcNo+',PC261105'+String(batches.length+2).padStart(4,'0'):srcNo):null;
      addBatch({...base,lingxingSku:'LX-'+sku,overseasSku:'OVS-'+sku,mode:'逻辑库龄',batchNo:nextBatchNo(batchDay),
        band,initialBand:band,initial,balance,available:fresh?Math.max(0,balance-2):null,
        source:fresh?'业务入库':transfer?'调拨继承':'期初分摊',type:fresh?'发货单入库':transfer?'调拨入库':'期初入库',
        bizNo:fresh?'FH261205'+seq:transfer?'DB261212'+seq:null,
        inheritedBatch,parent:inheritedBatch,created:inboundAt,inboundAt,
        origin:fresh?'2026-12-05':transfer?'2026-11-05':initDay,days});
    });
    const values=bands.map(()=>0);
    for (const b of batches.slice(start)) values[bands.indexOf(b.band)]+=b.balance;
    return {...base,id,...quantities(values)};
  });
  legacy.forEach(r=>{
    const isTransfer=r.inboundType==='调拨入库';
    const days=Math.round((Date.parse('2026-12-21')-Date.parse(r.inboundAt.slice(0,10)))/86400000)+1+(isTransfer?25:0);
    addBatch({warehouse:r.warehouse,fullName:r.warehouse,code:WarehouseAttributes.codeOf(r.warehouse),
      warehouseAttribute:WarehouseAttributes.of(r.warehouse)||'自营仓',
      country:WarehouseAttributes.countryOf(r.warehouse)||'中国',
      sku:r.sku,lingxingSku:'LX-'+r.sku,overseasSku:null,team:r.team,name:r.name,batchNo:r.batchNo,mode:'实际库龄',source:isTransfer?'调拨继承':'业务入库',
      initial:r.receivedQty,balance:r.remainingAvailableQty,available:r.remainingAvailableQty,type:r.inboundType,
      bizNo:r.bizNo,inheritedBatch:isTransfer?'PC2608070003':null,origin:r.inboundAt.slice(0,10),inboundAt:r.inboundAt,created:r.inboundAt,days,
      initialBand:bands[0],band:bands[Math.min(12,Math.ceil(days/30)-1)]});
  });
  const inboundTypes=[...new Set(batches.map(b=>b.type).filter(Boolean))];
  const defaults=()=>({warehouses:[],countries:[],teams:[],code:'SKU',sku:'',name:'',band:[],keyType:'批次号',key:'',
    inboundTypes:[],range:[]});
  const newView=()=>({filters:defaults(),applied:defaults(),page:1,size:20,ageThreshold:'all',groupByWarehouseSku:false,hideZero:true,context:null,order:{},x:0,y:0});
  const matches=(list,val)=>!list.length||list.includes(val);
  const signed=n=>n>0?'+'+n:String(n);
  const app=createApp({
    setup(){
      const views=reactive({aging:newView(),batch:newView(),drill:newView()});
      const view=ref(location.hash==='#batch'?'batch':'aging');
      const batch=computed(()=>view.value!=='aging');
      const state=computed(()=>views[view.value]);
      const filters=computed(()=>state.value.filters);
      const dateShortcuts=window.UIKit?window.UIKit.createDateShortcuts():[];
      const table=ref(null),visible=ref(false),current=ref(null);
      const flowAge=ref(null),flowAlloc=ref(null),flowVisible=ref(false),flowTarget=ref(null);
      const ownershipVisible=ref(false),ownershipForm=ref(null);
      const copiedKey=ref('');
      let copyTimer=null;
      const peers=computed(()=>data.filter(r=>r.fullName===current.value?.fullName && r.sku===current.value?.sku));
      const aggregate=computed(()=>combine(peers.value));
      function matchesThreshold(r, threshold){
        if(threshold==='150')return r.over150>0;
        if(threshold==='180')return r.old>0;
        if(threshold==='360')return r.over360>0;
        return true;
      }
      const rows=computed(()=>{
        const {applied:f,ageThreshold,groupByWarehouseSku,hideZero,order}=state.value;
        const skus=f.sku.trim().toUpperCase().split(/[,，、;；\s]+/).filter(Boolean);
        let source=batch.value?batches:data;
        if(!batch.value && groupByWarehouseSku){
          const map=new Map();
          data.forEach(r=>{
            const k=r.fullName+'|'+r.sku;
            if(!map.has(k))map.set(k,[]);
            map.get(k).push(r);
          });
          source=[...map.values()].map(list=>({
            id:list[0].code+'-ALL-'+list[0].sku,
            code:list[0].code,warehouse:list[0].warehouse,fullName:list[0].fullName,
            warehouseAttribute:list[0].warehouseAttribute,
            country:list[0].country,sku:list[0].sku,lingxingSku:list[0].lingxingSku,overseasSku:list[0].overseasSku,name:list[0].name,team:'',aggregated:true,
            ...combine(list)
          }));
        }
        const result=source.filter(r=>{
          const code={
            'SKU':r.sku,
            '领星 SKU':r.lingxingSku||('LX-'+r.sku),
            '海外仓 SKU':batch.value?(r.overseasSku||''):('OVS-'+r.sku)
          }[f.code]||'';
          if(!matches(f.warehouses,r.fullName)||!matches(f.countries,r.country)
              ||((batch.value||!groupByWarehouseSku)&&!matches(f.teams,r.team))
              ||!r.name.includes(f.name.trim())
              ||(skus.length&&!skus.some(s=>s===code || (skus.length===1&&code.includes(s)))))return false;
          if(!batch.value)return true;
          const date=r.inboundAt?r.inboundAt.slice(0,10):null;
          const ids=f.key.toUpperCase().split(/[,，、;；\s]+/).filter(Boolean);
          const keyField=f.keyType==='批次号'?'batchNo':f.keyType==='继承批次'?'inheritedBatch':'bizNo';
          const id=String(r[keyField]||'').toUpperCase();
          return (!hideZero||r.balance!==0)&&matches(f.band,r.band)&&matches(f.inboundTypes,r.type)
            &&(!ids.length||ids.some(value=>id.includes(value)))
            &&(!f.range?.length||(date&&date>=f.range[0]&&date<=f.range[1]));
        });
        if(order.order)result.sort((a,b)=>{
          const key=order.prop;
          if(a[key]==null||b[key]==null)return Number(a[key]==null)-Number(b[key]==null);
          return (order.order==='ascending'?1:-1)*(key==='band'?bands.indexOf(a.band)-bands.indexOf(b.band):a[key]-b[key]);
        });
        return result;
      });
      const paged=computed(()=>{
        const {page,size,groupByWarehouseSku}=state.value;
        const slice=rows.value.slice((page-1)*size,page*size);
        if(batch.value || groupByWarehouseSku)return slice;
        let lastKey='',alt=false;
        return slice.map(r=>{
          const key=r.fullName+'|'+r.sku;
          if(lastKey && key!==lastKey)alt=!alt;
          lastKey=key;
          return {...r,_groupAlt:alt};
        });
      });
      function rowClassName({row}){
        return !batch.value && !state.value.groupByWarehouseSku && row._groupAlt ? 'is-group-alt' : '';
      }
      function bandRiskClass(idx){
        if(idx===12)return 'age-danger-link';
        if(idx>=6)return 'age-warn-link';
        return '';
      }
      function setAgeThreshold(val){
        if(state.value.ageThreshold===val)return;
        state.value.ageThreshold=val;
        restart();
      }
      function handleGroupByChange(){
        if(state.value.groupByWarehouseSku){
          filters.value.teams=[];
          state.value.applied.teams=[];
        }
        restart();
        Vue.nextTick(()=>table.value?.doLayout());
      }
      function copyCode(val, key, label='SKU'){
        if(!val)return;
        if(navigator.clipboard?.writeText)navigator.clipboard.writeText(val).catch(()=>{});
        copiedKey.value=key;
        clearTimeout(copyTimer);
        copyTimer=setTimeout(()=>{copiedKey.value='';},1400);
        ElementPlus.ElMessage.success(`已复制 ${label}：${val}`);
      }
      function copyColumn(key, label){
        const vals=[...new Set(rows.value.map(r=>String(r[key]||'').trim()).filter(Boolean))];
        if(!vals.length)return ElementPlus.ElMessage.warning(`当前列表无可复制的${label}`);
        const text=vals.join('\n');
        if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).catch(()=>{});
        ElementPlus.ElMessage.success(`已复制 ${vals.length} 条${label}`);
      }
      const flowRows=computed(()=>{
        const target=flowTarget.value;
        if(!target)return[];
        const list=[];
        const crossSamples=(window.InventoryFlowAge?.crossTeamSamples||[]).filter(
          s=>target.fullName===s.warehouse && target.sku===s.sku && (target.aggregated || target.team===s.team)
        );
        crossSamples.forEach(s=>list.push({...window.InventoryFlowAge.withChanges(s),direction:'出库'}));
        const ratioSamples=(window.InventoryFlowAge?.ratioAllocationSamples||[]).filter(
          s=>target.fullName===s.warehouse && target.sku===s.sku && (target.aggregated || target.team===s.team)
        );
        ratioSamples.forEach(s=>list.push({...window.InventoryFlowAge.withChanges(s),direction:s.after-s.before>0?'入库':'出库'}));
        const sample=window.InventoryFlowAge?.sample;
        if(sample && target.fullName===sample.warehouse && target.sku===sample.sku && (target.aggregated || target.team===sample.team)){
          list.push({...window.InventoryFlowAge.withChanges(sample),direction:'出库'});
        }
        const matched=batches.filter(b=>b.fullName===target.fullName && b.sku===target.sku && (target.aggregated || b.team===target.team));
        const picked=matched.slice(0,5);
        picked.forEach((b,idx)=>{
          if(b.source!=='期初分摊'){
            const before=Math.max(0,target.total-b.initial);
            list.push({
              warehouse:b.fullName,sku:b.sku,team:b.team,salesTeam:'',isCrossTeam:false,direction:'入库',opType:b.type||'业务入库',
              before,after:before+b.initial,bizNo:b.bizNo,opNo:'RK'+b.batchNo.slice(2),
              operator:'系统',operatedAt:b.inboundAt||b.created,
              changes:[[b.batchNo,b.initialBand,0,b.initial]]
            });
          }
          if(idx===0 && b.balance>=3){
            const qtyOut=Math.min(6,b.balance);
            list.push({
              warehouse:b.fullName,sku:b.sku,team:b.team,salesTeam:b.team,isCrossTeam:false,direction:'出库',opType:'销售出库',
              before:target.total+qtyOut,after:target.total,bizNo:'SO261220'+String(idx+1).padStart(3,'0'),
              opNo:'XS261220'+b.batchNo.slice(-4),operator:'系统',operatedAt:'2026-12-20 14:20',
              changes:[[b.batchNo,b.band,b.balance+qtyOut,-qtyOut]]
            });
          }
        });
        return list;
      });
      function openFlow(row){
        flowTarget.value=row;
        flowVisible.value=true;
      }
      function targetTeams(row){
        return teams.filter(t=>t!==row.team);
      }
      function openOwnership(row){
        if(state.value.groupByWarehouseSku)return;
        ownershipForm.value={
          warehouse:row.fullName,sku:row.sku,name:row.name,team:row.team,
          available:row.total,quantity:'',targetTeam:'',remark:''
        };
        ownershipVisible.value=true;
      }
      function submitOwnership(){
        const item=ownershipForm.value;
        if(!item)return;
        const q=Number(item.quantity);
        if(!Number.isInteger(q)||q<=0||q>item.available){
          ElementPlus.ElMessage.warning(`调拨数量须为 1-${item.available} 的整数`);
          return;
        }
        if(!item.targetTeam){
          ElementPlus.ElMessage.warning('请选择调入团队');
          return;
        }
        const no='TF261221'+String(Date.now()).slice(-4);
        ownershipVisible.value=false;
        ElementPlus.ElMessage.success(`货权调拨单 ${no} 已提交审核`);
      }
      function summary({columns}){
        const totals=batch.value?{}:combine(rows.value);
        if(batch.value){
          const known=rows.value.map(r=>r.balance).filter(v=>v!=null);
          const missing=rows.value.length-known.length;
          totals.balance=missing?(known.length?'已知 '+sum(known):'—')+'（缺 '+missing+' 行）':sum(known);
        }
        return columns.map(({property:p})=>p==='warehouse'?'合计':totals[p]??'');
      }
      function restart(){
        state.value.page=1;
        table.value?.setScrollTop(0);
      }
      function query(){
        if(view.value==='drill'){
          views.batch.filters=JSON.parse(JSON.stringify(filters.value));
          view.value='batch';
        }
        state.value.context=null;
        state.value.applied=JSON.parse(JSON.stringify(filters.value));
        restart();
      }
      function reset(){
        if(view.value==='drill')view.value='batch';
        Object.assign(state.value,newView());
        table.value?.clearSort();
        table.value?.setScrollLeft(0);
        query();
      }
      function sort({prop,order}){
        state.value.order={prop,order};
        restart();
      }
      function switchView(toBatch,drilling=false){
        const next=drilling?'drill':toBatch?'batch':'aging';
        if(next===view.value)return;
        const wrap=table.value?.$el?.querySelector('.el-table__body-wrapper .el-scrollbar__wrap');
        Object.assign(state.value,{x:wrap?.scrollLeft||0,y:wrap?.scrollTop||0});
        view.value=next;
        if(location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search+(toBatch?'#batch':''));
        Vue.nextTick(()=>requestAnimationFrame(()=>{
          table.value?.setScrollLeft(state.value.x);
          table.value?.setScrollTop(state.value.y);
        }));
      }
      function drill(r,field){
        views.drill=newView();
        Object.assign(views.drill.filters,{warehouses:[r.fullName],teams:r.aggregated?[]:[r.team],sku:r.sku,
          band:field==='total'?[]:field==='old'?bands.slice(6):[field]});
        views.drill.hideZero=true;
        views.drill.context=(r.aggregated?'全部团队':r.team)+' · '+r.sku+' · '+(field==='total'?'全部在库':field==='old'?'超 180 天':field);
        views.drill.applied=JSON.parse(JSON.stringify(views.drill.filters));
        switchView(true,true);
      }
      const batchColumns=ref(readSavedColumns(columnKey,defaultColumns));
      const agingSelectedColumns=ref(readSavedColumns(agingColumnKey,defaultAgingColumns));
      const configuredColumns=computed(()=>batchColumns.value.map(key=>columns.find(c=>c.key===key)||{key,title:fieldLabels[key]}));
      const configuredAgingColumns=computed(()=>agingSelectedColumns.value.map(key=>agingColumns.find(c=>c.key===key)).filter(Boolean));
      const configOpen=ref(false),draft=ref([]),keyword=ref(''),dragKey=ref('');
      const activeAgingLeft=computed(()=>state.value.groupByWarehouseSku?agingFixedLeft.filter(k=>k!=='team'):agingFixedLeft);
      const activeFixed=computed(()=>batch.value?fixedColumns:[...activeAgingLeft.value,'action']);
      const activeLabels=computed(()=>batch.value?fieldLabels:agingFieldLabels);
      const activeDefaults=computed(()=>batch.value?defaultColumns:defaultAgingColumns);
      const selectedColumnOrder=computed(()=>batch.value?[...fixedColumns,...draft.value]:[...activeAgingLeft.value,...draft.value,'action']);
      const choices=computed(()=>{
        const q=keyword.value.trim().toLowerCase();
        const all=batch.value?[...fixedColumns,...defaultColumns]:[...activeAgingLeft.value,...defaultAgingColumns,'action'];
        return all.filter(key=>{
          const extra=!batch.value&&key.startsWith('age')?'库龄段':'';
          return (extra+activeLabels.value[key]).toLowerCase().includes(q);
        });
      });
      function editColumns(){
        draft.value=[...(batch.value?batchColumns.value:agingSelectedColumns.value)];
        keyword.value='';
        configOpen.value=true;
      }
      function restoreColumns(){
        draft.value=[...activeDefaults.value];
        keyword.value='';
      }
      function toggleColumn(key,checked){
        if(activeFixed.value.includes(key))return;
        if(checked&&!draft.value.includes(key))draft.value.push(key);
        if(!checked)draft.value=draft.value.filter(field=>field!==key);
      }
      function dragColumn(event,key){
        if(activeFixed.value.includes(key)){event.preventDefault();return;}
        dragKey.value=key;
        if(event.dataTransfer){
          event.dataTransfer.effectAllowed='move';
          event.dataTransfer.setData('text/plain',key);
        }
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
        const targetViews=batch.value?[views.batch,views.drill]:[views.aging];
        for(const list of targetViews){
          if(list.order.prop&&!activeFixed.value.includes(list.order.prop)&&!draft.value.includes(list.order.prop)){
            if(list===state.value)table.value?.clearSort();
            list.order={};
          }
        }
        if(batch.value){
          batchColumns.value=[...draft.value];
          try { localStorage.setItem(columnKey,JSON.stringify(batchColumns.value)); } catch {}
        } else {
          agingSelectedColumns.value=[...draft.value];
          try { localStorage.setItem(agingColumnKey,JSON.stringify(agingSelectedColumns.value)); } catch {}
        }
        configOpen.value=false;
        ElementPlus.ElMessage.success('列配置已应用');
        Vue.nextTick(()=>table.value?.doLayout());
      }
      function exportRows(){
        const name=batch.value?'批次库存':'团队库龄';
        const agg=!batch.value && state.value.groupByWarehouseSku;
        const headers=batch.value
          ? ['仓库名称','仓库编码','批次号','SKU',...configuredColumns.value.map(c=>c.title),'最新更新时间']
          : (agg
            ? ['仓库名称','仓库编码','SKU',...configuredAgingColumns.value.map(c=>c.title),'最新更新时间']
            : ['仓库名称','仓库编码','SKU','团队',...configuredAgingColumns.value.map(c=>c.title),'最新更新时间']);
        const records=rows.value.map(r=>batch.value
          ? [r.fullName,r.code,r.batchNo,r.sku,...configuredColumns.value.map(c=>r[c.key]??'—'),updatedAt]
          : (agg
            ? [r.fullName,r.code,r.sku,...configuredAgingColumns.value.map(c=>r[c.key]),updatedAt]
            : [r.fullName,r.code,r.sku,r.team,...configuredAgingColumns.value.map(c=>r[c.key]),updatedAt]));
        if(!window.GlobalExportWorkbench)return ElementPlus.ElMessage.warning('导出中心加载中，请稍后重试');
        GlobalExportWorkbench.createTask({sourcePage:name,fileType:'xlsx',exportSheetName:name,exportHeaders:headers,exportRows:records});
      }
      return {batch,view,switchView,drill,state,filters,dateShortcuts,ageThresholdOptions,setAgeThreshold,handleGroupByChange,rowClassName,bandRiskClass,copiedKey,copyCode,copyColumn,flowAge,flowAlloc,flowVisible,flowTarget,flowRows,openFlow,signed,ownershipVisible,ownershipForm,targetTeams,openOwnership,submitOwnership,teams:computed(()=>batch.value?[...teams,'TikTok']:teams),
        inboundTypes,configuredColumns,configuredAgingColumns,updatedAt,configOpen,draft,keyword,dragKey,activeFixed,activeLabels,selectedColumnOrder,choices,editColumns,restoreColumns,toggleColumn,dragColumn,dropColumn,saveColumns,bands,query,reset,restart,rows,paged,table,summary,sort,percent,visible,
        current,peers,aggregate,open(row){current.value=row;visible.value=true},exportRows};
    }
  });
  app.use(ElementPlus,{locale:UIKit.elLocaleZhCn}).use(WarehouseAttributes).component('flow-age-dialog',window.InventoryFlowAge.dialog).component('flow-allocation-dialog',window.InventoryFlowAge.allocationDialog).mount('#app');
})();
