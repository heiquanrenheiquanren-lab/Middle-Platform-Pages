// 两个入口共用同一组过账时的批次快照。未知的历史明细不从当前批次反推。
window.InventoryFlowAge = (() => {
  const sample = {
    warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',team:'eBay',salesTeam:'eBay',isCrossTeam:false,category:'在库',
    opType:'销售出库',before:100,after:70,opNo:'XS20261221001',bizNo:'SO20261221001',
    operator:'系统',operatedAt:'2026-12-21 15:30',batchNos:['PC2612210018','PC2612210017'],
    changes:[['PC2612210018','331～360天',11,-11],['PC2612210017','181～210天',28,-19]]
  };
  const crossTeamSamples = [
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',team:'TikTok',salesTeam:'TikTok',isCrossTeam:false,category:'在库',
      opType:'销售出库',before:2,after:0,opNo:'OP2612250001',bizNo:'EC20261225001',
      operator:'系统',operatedAt:'2026-12-25 10:15',batchNos:['PC2612210031'],
      changes:[['PC2612210031','181～210天',2,-2]]
    },
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',team:'Amazon',salesTeam:'TikTok',isCrossTeam:true,allocationType:'cross_team',category:'在库',
      opType:'销售出库',before:10,after:8,opNo:'OP2612250002',bizNo:'EC20261225001',
      operator:'系统',operatedAt:'2026-12-25 10:15',batchNos:['PC2612210032'],
      changes:[['PC2612210032','211～240天',10,-2]],
      allocationDetail:{
        modeLabel:'跨团队缺口按在库比例分摊',
        totalQty:-6,
        ruleNote:'TikTok 实发 8 件，先扣自有可用 2 件，剩余缺口 6 件按其他有效业务团队可用库存比例分摊',
        rows:[
          {team:'Amazon',availableBefore:10,ratio:'33.3%',qty:-2,note:'—'},
          {team:'eBay',availableBefore:20,ratio:'66.7%',qty:-4,note:'—'}
        ]
      }
    },
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',team:'eBay',salesTeam:'TikTok',isCrossTeam:true,allocationType:'cross_team',category:'在库',
      opType:'销售出库',before:20,after:16,opNo:'OP2612250003',bizNo:'EC20261225001',
      operator:'系统',operatedAt:'2026-12-25 10:15',batchNos:['PC2612210018'],
      changes:[['PC2612210018','331～360天',4,-4]],
      allocationDetail:{
        modeLabel:'跨团队缺口按在库比例分摊',
        totalQty:-6,
        ruleNote:'TikTok 实发 8 件，先扣自有可用 2 件，剩余缺口 6 件按其他有效业务团队可用库存比例分摊',
        rows:[
          {team:'Amazon',availableBefore:10,ratio:'33.3%',qty:-2,note:'—'},
          {team:'eBay',availableBefore:20,ratio:'66.7%',qty:-4,note:'—'}
        ]
      }
    },
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'FF123456',team:'TikTok',salesTeam:'独立站',isCrossTeam:true,allocationType:'cross_team',category:'在库',
      opType:'销售出库',before:180,after:176,opNo:'OP2612250004',bizNo:'EC20261225002',
      operator:'系统',operatedAt:'2026-12-25 11:05',batchNos:['PC2612210025'],
      changes:[['PC2612210025','331～360天',11,-4]],
      allocationDetail:{
        modeLabel:'跨团队缺口按在库比例分摊',
        totalQty:-6,
        ruleNote:'独立站当前可用库存为 0，实发 6 件全部作为缺口按其他有效业务团队可用库存比例分摊',
        rows:[
          {team:'TikTok',availableBefore:180,ratio:'66.7%',qty:-4,note:'—'},
          {team:'eBay',availableBefore:90,ratio:'33.3%',qty:-2,note:'—'}
        ]
      }
    },
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'FF123456',team:'eBay',salesTeam:'独立站',isCrossTeam:true,allocationType:'cross_team',category:'在库',
      opType:'销售出库',before:90,after:88,opNo:'OP2612250005',bizNo:'EC20261225002',
      operator:'系统',operatedAt:'2026-12-25 11:05',batchNos:['PC2612210026'],
      changes:[['PC2612210026','181～210天',15,-2]],
      allocationDetail:{
        modeLabel:'跨团队缺口按在库比例分摊',
        totalQty:-6,
        ruleNote:'独立站当前可用库存为 0，实发 6 件全部作为缺口按其他有效业务团队可用库存比例分摊',
        rows:[
          {team:'TikTok',availableBefore:180,ratio:'66.7%',qty:-4,note:'—'},
          {team:'eBay',availableBefore:90,ratio:'33.3%',qty:-2,note:'—'}
        ]
      }
    }
  ];
  const ratioAllocationSamples = [
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'FF123456',team:'TikTok',salesTeam:'',isCrossTeam:false,allocationType:'ratio',category:'在库',
      opType:'盘亏出库',before:60,after:54,opNo:'PK2612240001',bizNo:'ADJ20261224001',
      operator:'系统',operatedAt:'2026-12-24 18:10',batchNos:['PC2612210025'],
      changes:[['PC2612210025','331～360天',11,-6]],
      allocationDetail:{
        modeLabel:'无归属按在库比例分摊',
        totalQty:-10,
        ruleNote:'海外仓盘亏出库单无法匹配中台业务单据，按当时各有效业务团队可用库存比例分摊',
        rows:[
          {team:'TikTok',availableBefore:60,ratio:'60.0%',qty:-6,note:'—'},
          {team:'eBay',availableBefore:30,ratio:'30.0%',qty:-3,note:'—'},
          {team:'Amazon',availableBefore:10,ratio:'10.0%',qty:-1,note:'—'}
        ]
      }
    },
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'FF123456',team:'eBay',salesTeam:'',isCrossTeam:false,allocationType:'ratio',category:'在库',
      opType:'盘亏出库',before:30,after:27,opNo:'PK2612240002',bizNo:'ADJ20261224001',
      operator:'系统',operatedAt:'2026-12-24 18:10',batchNos:['PC2612210026'],
      changes:[['PC2612210026','181～210天',15,-3]],
      allocationDetail:{
        modeLabel:'无归属按在库比例分摊',
        totalQty:-10,
        ruleNote:'海外仓盘亏出库单无法匹配中台业务单据，按当时各有效业务团队可用库存比例分摊',
        rows:[
          {team:'TikTok',availableBefore:60,ratio:'60.0%',qty:-6,note:'—'},
          {team:'eBay',availableBefore:30,ratio:'30.0%',qty:-3,note:'—'},
          {team:'Amazon',availableBefore:10,ratio:'10.0%',qty:-1,note:'—'}
        ]
      }
    },
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',team:'eBay',salesTeam:'',isCrossTeam:false,allocationType:'ratio',category:'在库',
      opType:'其他入库',before:60,after:68,opNo:'QT2612240001',bizNo:'OTH20261224002',
      operator:'系统',operatedAt:'2026-12-24 16:40',batchNos:['PC2612240001'],
      changes:[['PC2612240001','0～30天',0,8]],
      allocationDetail:{
        modeLabel:'无归属按在库比例分摊',
        totalQty:12,
        ruleNote:'海外仓其他入库单无法匹配中台业务单据，按当时各有效业务团队可用库存比例向下取整分摊，余数 1 件按固定排序分配给 eBay',
        rows:[
          {team:'eBay',availableBefore:60,ratio:'60.0%',qty:8,note:'含尾差调整 1 件'},
          {team:'Amazon',availableBefore:30,ratio:'30.0%',qty:3,note:'—'},
          {team:'TikTok',availableBefore:10,ratio:'10.0%',qty:1,note:'—'}
        ]
      }
    },
    {
      warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',team:'Amazon',salesTeam:'',isCrossTeam:false,allocationType:'ratio',category:'在库',
      opType:'其他入库',before:30,after:33,opNo:'QT2612240002',bizNo:'OTH20261224002',
      operator:'系统',operatedAt:'2026-12-24 16:40',batchNos:['PC2612240002'],
      changes:[['PC2612240002','0～30天',0,3]],
      allocationDetail:{
        modeLabel:'无归属按在库比例分摊',
        totalQty:12,
        ruleNote:'海外仓其他入库单无法匹配中台业务单据，按当时各有效业务团队可用库存比例向下取整分摊，余数 1 件按固定排序分配给 eBay',
        rows:[
          {team:'eBay',availableBefore:60,ratio:'60.0%',qty:8,note:'含尾差调整 1 件'},
          {team:'Amazon',availableBefore:30,ratio:'30.0%',qty:3,note:'—'},
          {team:'TikTok',availableBefore:10,ratio:'10.0%',qty:1,note:'—'}
        ]
      }
    }
  ];
  const examples = {
    XS20261130019:[['PC2612210025','331～360天',11,-11],['PC2612210024','181～210天',28,-19]],
    RK20261130003:[['PC2611300003','0～30天',0,200]],
    RK20260918005:[['PC2609180005','31～60天',0,60]],
    RK20260918006:[['PC2609180006','31～60天',0,30]],
    HQ20261129002:[['PC2609150015','61～90天',40,-20]],
    HQ20261129003:[['PC2611290003','61～90天',0,20]],
    PK20261120001:[['PC2611150001','0～30天',65,-5]],
    RK20261115001:[['PC2611150001','0～30天',0,65]]
  };
  const supports = row=>['海外仓','自营仓','物流中转仓'].includes(WarehouseAttributes.of(row.warehouse));
  function withChanges(row) {
    const isOverseasSale = row.opType === '销售出库' && WarehouseAttributes.of(row.warehouse) === '海外仓';
    const salesTeam = row.salesTeam !== undefined ? row.salesTeam : (isOverseasSale ? row.team : '');
    const isCrossTeam = row.isCrossTeam !== undefined ? Boolean(row.isCrossTeam) : Boolean(row.opType === '销售出库' && salesTeam && salesTeam !== row.team);
    const allocationType = row.allocationType || (isCrossTeam ? 'cross_team' : 'normal');
    return {...row,salesTeam,isCrossTeam,allocationType,allocationDetail:row.allocationDetail||null,changes:row.changes||examples[row.opNo]||[]};
  }
  const dialog = {
    setup(){
      const row=Vue.ref(null),visible=Vue.ref(false);
      const signed=n=>n>0?'+'+n:String(n);
      const totals=Vue.computed(()=>row.value.changes.reduce((a,[,,before,delta])=>
        [a[0]+before,a[1]+delta,a[2]+before+delta],[0,0,0]));
      const valid=Vue.computed(()=>totals.value[1]===row.value.after-row.value.before);
      return {row,visible,signed,totals,valid,open(record){row.value=record;visible.value=true;}};
    },
    template:`
      <el-dialog v-model="visible" append-to-body align-center destroy-on-close title="库龄变动明细"
        width="min(820px,94vw)" class="flow-age-dialog">
        <template v-if="row">
          <div class="flow-age-meta">
            <div class="flow-age-meta-item"><span>仓库名称</span><b :title="row.warehouse">{{row.warehouse}}</b></div>
            <div class="flow-age-meta-item"><span>SKU</span><b>{{row.sku}}</b></div>
            <div class="flow-age-meta-item"><span>库存归属团队</span><b>{{row.team}}</b></div>
            <div class="flow-age-meta-item"><span>变动类型</span><b>{{row.opType}}</b></div>
            <div class="flow-age-meta-item"><span>操作单号</span><b>{{row.opNo}}</b></div>
            <div class="flow-age-meta-item"><span>操作时间</span><b>{{row.operatedAt}}</b></div>
            <div v-if="row.isCrossTeam" class="flow-age-meta-item flow-age-meta-cross"><span>销售/发货团队</span><b>{{row.salesTeam}}</b><el-tag size="small" type="warning" effect="light" class="cross-team-tag">跨团队</el-tag></div>
          </div>
          <el-alert v-if="!row.changes.length" type="info" :closable="false" title="该笔流水暂无可追溯的库龄明细"></el-alert>
          <template v-else>
            <el-alert v-if="!valid" type="warning" :closable="false" title="批次变动合计与流水不符，请核对"></el-alert>
            <table>
              <thead><tr><th>批次号</th><th>变动时库龄段</th><th>变动前在库</th><th>本次变动</th><th>变动后在库</th></tr></thead>
              <tbody><tr v-for="([no,band,before,delta],i) in row.changes" :key="i">
                <td>{{no}}</td><td>{{band}}</td><td>{{before}}</td><td :class="delta>0?'positive':'negative'">{{signed(delta)}}</td><td>{{before+delta}}</td>
              </tr></tbody>
              <tfoot><tr><th colspan="2">涉及批次小计</th><th>{{totals[0]}}</th><th>{{signed(totals[1])}}</th><th>{{totals[2]}}</th></tr></tfoot>
            </table>
          </template>
        </template>
        <template #footer><div v-if="row" class="flow-age-foot">
          <el-button @click="visible=false">关闭</el-button>
        </div></template>
      </el-dialog>`
  };
  const allocationDialog = {
    setup(){
      const row=Vue.ref(null),visible=Vue.ref(false);
      const signed=n=>Number(n)>0?'+'+Number(n):String(n);
      const detail=Vue.computed(()=>row.value?.allocationDetail||null);
      const totalAvailable=Vue.computed(()=>(detail.value?.rows||[]).reduce((s,r)=>s+Number(r.availableBefore||0),0));
      const totalQty=Vue.computed(()=>(detail.value?.rows||[]).reduce((s,r)=>s+Number(r.qty||0),0));
      return {row,visible,signed,detail,totalAvailable,totalQty,open(record){if(!record?.allocationDetail)return;row.value=record;visible.value=true;}};
    },
    template:`
      <el-dialog v-model="visible" append-to-body align-center destroy-on-close title="分摊明细"
        width="min(820px,94vw)" class="flow-age-dialog flow-alloc-dialog">
        <template v-if="row && detail">
          <div class="flow-age-meta">
            <div class="flow-age-meta-item"><span>仓库名称</span><b :title="row.warehouse">{{row.warehouse}}</b></div>
            <div class="flow-age-meta-item"><span>SKU</span><b>{{row.sku}}</b></div>
            <div class="flow-age-meta-item"><span>变动类型</span><b>{{row.opType}}</b></div>
            <div class="flow-age-meta-item"><span>分摊方式</span><b>{{detail.modeLabel}}</b></div>
            <div class="flow-age-meta-item"><span>来源单据</span><b>{{row.bizNo}}</b></div>
            <div class="flow-age-meta-item"><span>待分摊总量</span><b :class="detail.totalQty>0?'positive':'negative'">{{signed(detail.totalQty)}}</b></div>
            <div v-if="row.isCrossTeam" class="flow-age-meta-item flow-age-meta-cross"><span>销售/发货团队</span><b>{{row.salesTeam}}</b><el-tag size="small" type="warning" effect="light" class="cross-team-tag">跨团队</el-tag></div>
          </div>
          <div class="flow-alloc-note">{{detail.ruleNote}}</div>
          <table>
            <thead><tr><th>参与分摊团队</th><th>分摊前可用库存</th><th>可用占比</th><th>本次分摊数量</th><th>备注</th></tr></thead>
            <tbody>
              <tr v-for="(item,i) in detail.rows" :key="i" :class="{'alloc-current-row': item.team===row.team}">
                <td>{{item.team}}<el-tag v-if="item.team===row.team" size="small" type="primary" effect="plain" class="alloc-self-tag">当前行</el-tag></td>
                <td>{{item.availableBefore}}</td>
                <td>{{item.ratio}}</td>
                <td :class="item.qty>0?'positive':'negative'">{{signed(item.qty)}}</td>
                <td class="alloc-note-col">{{item.note}}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr><th>合计</th><th>{{totalAvailable}}</th><th>100.0%</th><th :class="totalQty>0?'positive':'negative'">{{signed(totalQty)}}</th><th class="alloc-note-col">与待分摊总量一致</th></tr>
            </tfoot>
          </table>
        </template>
        <template #footer><div v-if="row" class="flow-age-foot">
          <el-button @click="visible=false">关闭</el-button>
        </div></template>
      </el-dialog>`
  };
  return {sample,crossTeamSamples,ratioAllocationSamples,supports,withChanges,dialog,allocationDialog};
})();
