// 两个入口共用同一组过账时的批次快照。未知的历史明细不从当前批次反推。
window.InventoryFlowAge = (() => {
  const sample = {
    warehouse:'跨跃猫美西一件代发仓 美西洛杉矶仓',sku:'MIG-200',team:'eBay',category:'在库',
    opType:'销售出库',before:100,after:70,opNo:'XS20261221001',bizNo:'SO20261221001',
    operator:'系统',operatedAt:'2026-12-21 15:30',batchNos:['PC2612210018','PC2612210017'],
    changes:[['PC2612210018','331～360天',11,-11],['PC2612210017','181～210天',28,-19]]
  };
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
    return {...row,changes:row.changes||examples[row.opNo]||[]};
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
            <div class="flow-age-meta-item"><span>团队</span><b>{{row.team}}</b></div>
            <div class="flow-age-meta-item"><span>变动类型</span><b>{{row.opType}}</b></div>
            <div class="flow-age-meta-item"><span>操作单号</span><b>{{row.opNo}}</b></div>
            <div class="flow-age-meta-item"><span>操作时间</span><b>{{row.operatedAt}}</b></div>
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
  return {sample,supports,withChanges,dialog};
})();
