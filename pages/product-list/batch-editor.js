// 三种录入方式共用字段白名单、差异计算及逐 SKU 校验。
(function () {
  'use strict';
  const str = x => String(x ?? '').trim();
  const split = v => [...new Set(str(v).split(/[,，、;；\n]+/).map(str).filter(Boolean))];
  const show = v => Array.isArray(v) ? v.join('、') : str(v);
  const norm = s => str(s).toUpperCase();
  const empty = v => !show(v);
  const targets = {echang:'易仓',lingxing:'领星',both:'易仓和领星'};
  function schema(ctx) {
    const fields = [];
    let group = '基本信息';
    function add(key,label,type='text',required=false,single=false) {
      const options = Array.isArray(type) ? type : null;
      fields.push({key,label,group,type:options?'select':type,options,required,single});
    }
    add('owner','产品负责人',['Admin','张三','李四'],true);
    add('salesStatus','销售状态',['开发中','在途','在售','清仓','停售'],true);
    add('newness','新品/老品',['新品','老品','待识别']);
    add('fitType','配货类型',['普货','配件','耗材&辅料'],true);
    add('specialTag','特殊标识',['B端产品','返修件']);
    add('salesPlatforms','销售平台','multi');
    fields.at(-1).options=ctx.platforms;
    add('firstProjectDate','首次立项时间','date');
    add('launchDate','上市时间','date');
    add('name','品名（中文）','text',true);
    add('englishName','品名（英文）');
    add('model','型号','text',true,true);
    add('unit','单位',ctx.units,true);
    add('identificationCode','识别码');
    add('remark','产品备注');
    group='尺寸重量';
    for (const [prefix,title] of [['single','单品'],['package','包装'],['carton','箱规']]) {
      for (const [suffix,dim] of [['Length','长'],['Width','宽'],['Height','高'],['Weight',prefix==='single'?'净重':prefix==='package'?'毛重':'重量']]) {
        add(prefix+suffix,title+dim+(suffix==='Weight'?' (kg)':' (cm)'),'number',true,prefix==='single');
      }
    }
    add('cartonQuantity','箱规数量','integer',true);
    group='物流报关';
    add('logistics','物流属性',['普货','含电','纯电','液体','粉末','膏体','带磁','纺织品','木质']);
    add('hsCode','HS Code');
    add('declareNameCn','申报中文名','text',true);
    add('declareNameEn','申报英文名','text',true);
    add('declarationValue','申报价值 (USD)','number',true);
    group='技术参数';
    for(const [k,l] of Object.entries({ratedPower:'额定功率',voltage:'电压',current:'电流',frequency:'频率',usageEnv:'使用环境',tempRange:'温度范围',ipRating:'防护等级',firmwareVersion:'固件版本',corePerfParams:'核心性能参数',featureConfig:'功能配置'})) add(k,l,'text',false,true);
    return fields;
  }
  function read(row,f) {
    if(f.type==='multi') return row[f.key]||[];
    if(f.key==='identificationCode') return str(row.identificationCode || (row.barcode==='—'?'':row.barcode));
    return str(row[f.key]);
  }
  function validate(f,v) {
    if(empty(v)) return f.required?'必填，不可清空':'';
    if(f.options && [v].flat().some(x=>!f.options.includes(x))) return '选项不存在，请重新选择';
    if(f.key==='hsCode' && !/^\d{1,10}$/.test(v)) return '请输入最多 10 位数字';
    if(f.type==='integer' && (!/^[1-9]\d*$/.test(v)||!Number.isSafeInteger(+v))) return '请输入正整数';
    if(f.type==='number' && (!/^\d+(\.\d{1,2})?$/.test(v)||!Number.isFinite(+v)||(+v===0&&f.key!=='declarationValue'))) return f.key==='declarationValue'?'请输入非负金额，最多两位小数':'请输入正数，最多两位小数';
    if(f.type==='date' && (!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)) return '日期格式应为 YYYY-MM-DD';
    return '';
  }
  function needsSync(f) {
    return !['owner','remark','firstProjectDate','launchDate','newness'].includes(f.key) && f.group!=='技术参数';
  }
  function write(row,f,v) {
    row[f.key]=Array.isArray(v)?v.slice():v;
    if(f.key==='identificationCode') row.barcode=v||'—';
  }
  const TEMPLATE_HINTS = {
    SKU: '必填。填写已有 SKU，每个 SKU 仅填一行。从第 3 行开始填写，只填要修改的字段。留空保留原值，选填字段填 #清空# 可清除原值。',
    owner: '填写系统中已有的负责人姓名。',
    salesStatus: '填写一项：开发中、在途、在售、清仓、停售。',
    newness: '填写一项：新品、老品、待识别。',
    fitType: '填写一项：普货、配件、耗材&辅料。',
    specialTag: '填写一项：B端产品、返修件。',
    salesPlatforms: '填写修改后要保留的全部平台，多个用顿号分隔，如 Amazon US、Amazon CA。',
    firstProjectDate: '按 YYYY-MM-DD 填写，如 2026-12-01。日期须早于或等于上市时间。',
    launchDate: '按 YYYY-MM-DD 填写，如 2026-12-18。日期须晚于或等于首次立项时间。',
    name: '填写该 SKU 修改后的完整中文品名。',
    englishName: '填写该 SKU 修改后的完整英文品名。',
    model: '仅单品填写，如 MIG-200。',
    unit: '填写属性管理中已有的单位，如台、件、套。',
    identificationCode: '按文本填写，保留开头的 0。新值须与其他 SKU 的识别码及本次其他行的识别码区分。',
    remark: '填写修改后的完整备注。',
    singleLength: '仅单品填写。填大于 0 的数字，最多两位小数。',
    singleWidth: '仅单品填写。填大于 0 的数字，最多两位小数。',
    singleHeight: '仅单品填写。填大于 0 的数字，最多两位小数。',
    singleWeight: '仅单品填写。填大于 0 的数字，最多两位小数。',
    packageLength: '填大于 0 的数字，最多两位小数。',
    packageWidth: '填大于 0 的数字，最多两位小数。',
    packageHeight: '填大于 0 的数字，最多两位小数。',
    packageWeight: '填含包装的重量，大于 0，最多两位小数。',
    cartonLength: '填外箱长度，大于 0，最多两位小数。',
    cartonWidth: '填外箱宽度，大于 0，最多两位小数。',
    cartonHeight: '填外箱高度，大于 0，最多两位小数。',
    cartonWeight: '填整箱重量，大于 0，最多两位小数。',
    cartonQuantity: '填每箱产品数量，须为正整数，如 12。',
    logistics: '填写一项：普货、含电、纯电、液体、粉末、膏体、带磁、纺织品、木质。',
    hsCode: '按文本填写 1～10 位数字，保留开头的 0。',
    declareNameCn: '填写报关使用的中文品名。',
    declareNameEn: '填写报关使用的英文品名。',
    declarationValue: '按美元填写，允许填 0，最多两位小数，如 35.50。',
    ratedPower: '仅单品填写，带单位，如 5.5 kW。',
    voltage: '仅单品填写，带单位，如 220 V。',
    current: '仅单品填写，带单位，如 20–200 A。',
    frequency: '仅单品填写，带单位，如 50/60 Hz。',
    usageEnv: '仅单品填写，如室内干燥环境。',
    tempRange: '仅单品填写，注明单位，如 -10～40 ℃。',
    ipRating: '仅单品填写，如 IP21S。',
    firmwareVersion: '仅单品填写，如 V1.2.0。',
    corePerfParams: '仅单品填写，写明参数名称、数值及单位。',
    featureConfig: '仅单品填写，写明该型号具备的功能。'
  };
  function download(name,rows) {
    const book=XLSX.utils.book_new(), sheet=XLSX.utils.aoa_to_sheet(rows);
    sheet['!cols']=rows[0].map((h,i)=>({wch:i===0?38:26}));
    sheet['!rows']=[{hpt:24},{hpt:46}];
    XLSX.utils.book_append_sheet(book,sheet,'批量编辑');
    XLSX.writeFile(book,name);
  }
  window.openSkuBatchEditor=function(ctx) {
    const {ref,computed,reactive,nextTick,shallowRef}=Vue;
    const fields=schema(ctx), byKey=new Map(fields.map(f=>[f.key,f]));
    const bySku=new Map(ctx.products.map(row=>[norm(row.sku),row]));
    // 仅在未勾选时带入仍存在的原型样例，避免自动选中用户新增的商品。
    const sampleCodes=['ARDH001US001','MRDH001EU002','MIG-200A','CABLE-35MM'];
    const prefilled=ctx.selected.size
      ? ctx.products.filter(row=>ctx.selected.has(row.id)).map(r=>r.sku).join(' ')
      : sampleCodes.filter(code=>bySku.has(code)).join(' ');
    const mount=document.createElement('div');
    mount.className='ui-dialog-mask product-batch-mask';
    document.body.append(mount);
    const app=Vue.createApp({
      setup(){
        const scope=ref(prefilled), tab=ref('manual'), phase=ref('edit');
        const query=ref(''), picked=ref([]), valuesByField=reactive({}), folded=reactive(new Set());
        const results=shallowRef([]), fileReady=ref(false);
        const importBody=ref(), importFooter=ref(), importData=shallowRef(null), problem=ref('');
        const codes=computed(()=>[...new Set(scope.value.split(/[\s,，、;；]+/).map(norm).filter(Boolean))]);
        const records=computed(()=>codes.value.map(code=>bySku.get(code)).filter(Boolean));
        const singles=computed(()=>records.value.filter(r=>!ctx.isComboProduct(r)).length);
        const combos=computed(()=>records.value.length-singles.value);
        const allowed=(r,f)=>!f.single||!ctx.isComboProduct(r);
        const visible=computed(()=>fields.filter(f=>f.key!=='identificationCode'&&(!f.single||!records.value.length||singles.value)));
        const groups=computed(()=>{
          const groups=new Map();
          visible.value.filter(f=>norm(f.label+f.group).includes(norm(query.value))).forEach(f=>{
            if(!groups.has(f.group)) groups.set(f.group,[]);
            groups.get(f.group).push(f);
          });
          return Array.from(groups);
        });
        const chosen=computed(()=>picked.value.map(k=>byKey.get(k)).filter(f=>visible.value.includes(f)));
        const dirty=()=>picked.value.length||scope.value!==prefilled||fileReady.value;
        function close(){
          app.unmount();mount.remove();document.querySelector('#batchButton').focus();
        }
        function cancel(){
          if(!dirty()) return close();
          UIKit.openConfirmDialog({title:'放弃批量编辑？',message:'已填写的修改内容不会保存。',confirmText:'放弃修改',cancelText:'继续编辑',onConfirm:close});
        }
        function toggle(f){
          if(picked.value.includes(f.key)){
            picked.value=picked.value.filter(k=>k!==f.key);
            delete valuesByField[f.key];
          }else{
            valuesByField[f.key]=f.type==='multi'?[]:'';
            picked.value.push(f.key);
          }
          problem.value='';
        }
        function clear(){
          UIKit.openConfirmDialog({title:'清空已选字段？',message:'已填写的修改内容将一并清空，保留 SKU 范围。',confirmText:'清空',onConfirm:()=>picked.value.slice().forEach(k=>toggle(byKey.get(k)))});
        }
        function template(){
          const headers=['SKU',...fields.map(f=>f.label)];
          const hints=[TEMPLATE_HINTS.SKU,...fields.map(f=>TEMPLATE_HINTS[f.key]||'')];
          download(ctx.templateName,[headers,hints]);
        }
        async function parse(file){
          try{
            const buffer=await file.arrayBuffer();
            if(!/\.xlsx$/i.test(file.name)||new Uint8Array(buffer)[0]!==80)throw Error();
            const book=XLSX.read(buffer,{type:'array',cellDates:true,dateNF:'yyyy-mm-dd'});
            const data=XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]],{header:1,defval:'',blankrows:false,raw:false,dateNF:'yyyy-mm-dd'});
            if(data.length<2)return {issue:'文件中没有数据行'};
            const headers=data.shift().map(str), cols=headers.slice(1).map(h=>fields.find(f=>f.label===h));
            if(headers[0]!=='SKU'||!cols.length||new Set(headers).size!==headers.length||cols.some(f=>!f)){
              return {issue:'表头错误、重复或包含禁改字段，请使用下载的模板'};
            }
            let startLine=2;
            const firstA=str(data[0]?.[0]);
            if(firstA.startsWith('必填。填写已有 SKU')||firstA===TEMPLATE_HINTS.SKU){
              data.shift();
              startLine=3;
            }
            const nonEmpty=data.filter(a=>a.some(cell=>str(cell)!==''));
            if(!nonEmpty.length)return {issue:'文件中没有数据行'};
            const rows=nonEmpty.map((a,i)=>({code:norm(a[0]),line:i+startLine,values:a.slice(1).map(str)}));
            return {rows,cols,total:rows.length};
          }catch(e){return {issue:'文件无法读取，请上传有效的 .xlsx 模板'};}
        }
        let flow;
        async function switchTab(t){
          tab.value=t;problem.value='';
          if(t!=='import'||flow)return;
          await nextTick();
          flow=UIKit.createImportFlow({
            accepted:ctx.accepted,guideText:ctx.guideText,previewTab:true,intro:'',
            onDownload:template,parsePreview:parse,
            onPreviewChange:s=>{fileReady.value=!!s.file;problem.value=s.preview?.issue||'';},
            onRequestPreview:s=>{
              if(s.preview?.issue){problem.value=s.preview.issue;return;}
              importData.value=s.preview;
              preview();
            }
          }).mount(importBody.value,importFooter.value,{onClose:cancel});
        }
        const count=computed(()=>[0,1,2,3].map(i=>results.value.filter(r=>!i||r.state===i).length));
        const failureDialog=ref(null);
        const failures=computed(()=>results.value.filter(r=>r.state===3));
        const failedCodes=computed(()=>[...new Set(failures.value.map(x=>x.row?.sku||x.code).filter(Boolean))]);
        const copyNotice=ref('');
        function copyFailures(){
          const codes=failedCodes.value;
          ctx.copyTextToClipboard(codes.join('\n'),'已复制 '+codes.length+' 个失败 SKU',message=>{
            copyNotice.value=message;
          },failureDialog.value);
        }
        const shown=computed(()=>failures.value.concat(
          phase.value==='preview'?results.value.filter(r=>r.state===1):[]));
        const eligible=x=>x.state===1&&x.audit==='已通过';
        const pushCount=computed(()=>results.value.filter(eligible).length);
        const canPush=computed(()=>phase.value==='preview'&&pushCount.value>0&&ctx.canBatchPush());
        function evaluate(){
          const importing=tab.value==='import';
          const cols=importing?importData.value.cols:chosen.value;
          const inputs=importing?importData.value.rows:codes.value.map(code=>({code}));
          const counts=new Map();
          inputs.forEach(({code})=>counts.set(code,(counts.get(code)||0)+1));
          const list=inputs.map(({code,line,values})=>{
            const row=bySku.get(code), changes=[], errors=[], skipped=[];
            const entry={code,row,line,changes,errors,skipped,erp:[],audit:ctx.getRowAuditStatus(row)};
            if(!row) errors.push(code?'SKU 不存在':'缺少 SKU');
            if(counts.get(code)>1) errors.push('SKU 重复');
            if(errors.length)return entry;
            cols.forEach((f,i)=>{
              if(importing&&!values[i])return;
              if(!allowed(row,f)){skipped.push(f.label);return;}
              const old=read(row,f);
              let v;
              if(importing){
                const raw=values[i]==='#清空#'?'':values[i];
                v=f.type==='multi'?split(raw):raw;
              }else v=valuesByField[f.key];
              if(!Array.isArray(v)) v=str(v);
              if(show(old)===show(v)||(['integer','number'].includes(f.type)&&!empty(v)&&!empty(old)&&+v===+old))return;
              const err=validate(f,v);
              if(err)errors.push(f.label+'：'+err);
              changes.push({f,old:show(old),after:show(v),v});
            });
            const dates=changes.filter(c=>['firstProjectDate','launchDate'].includes(c.f.key));
            if(dates.length){
              const final=k=>dates.find(c=>c.f.key===k)?.after??row[k];
              if(final('firstProjectDate')&&final('launchDate')&&final('launchDate')<final('firstProjectDate')) errors.push('上市时间早于首次立项时间');
            }
            if(changes.some(c=>needsSync(c.f))){
              if(row.pushedEchang)entry.erp.push('易仓');
              if(row.pushedLingxing)entry.erp.push('领星');
            }
            return entry;
          });
          const ids=new Map();
          for(const row of ctx.products){
            const id=norm(read(row,byKey.get('identificationCode')));
            if(id)ids.set(id,row.sku);
          }
          const assigned=new Map();
          for(const item of list){
            const id=norm(item.changes.find(c=>c.f.key==='identificationCode')?.after);
            if(!id)continue;
            if(ids.has(id)&&ids.get(id)!==item.row.sku)item.errors.push('识别码已被其他 SKU 使用');
            if(assigned.has(id)){
              assigned.get(id).errors.push('本批识别码重复');
              item.errors.push('本批识别码重复');
            }
            assigned.set(id,item);
          }
          for(const item of list)item.state=item.errors.length?3:item.changes.length?1:2;
          return list;
        }
        function preview(){
          problem.value='';
          if(tab.value==='manual'){
            if(!codes.value.length){problem.value='请先输入 SKU';return;}
            if(!chosen.value.length){problem.value='请选择需要修改的字段';return;}
            for(const f of chosen.value){
              const v=valuesByField[f.key];
              const error=empty(v)?'请填写修改内容':validate(f,v);
              if(error){problem.value=f.label+'：'+error;return;}
            }
          }
          results.value=evaluate();phase.value='preview';
        }
        function summary(item){
          return item.changes.map(c=>c.f.label+'：'+(c.old||'空')+' → '+(c.after||'清空')).join('；');
        }
        function save(target){
          if(phase.value!=='preview'||!count.value[1])return;
          if(target&&(!Object.hasOwn(targets,target)||!ctx.canBatchPush())){problem.value='当前无法推送，请仅保存修改';return;}
          const fresh=evaluate();
          const signature=list=>JSON.stringify(list.map(({state,audit,changes,erp,errors})=>[state,audit,changes,erp,errors]));
          if(ctx.revision!==ProductData.readCatalog().revision||signature(fresh)!==signature(results.value)){
            problem.value='产品资料或属性字典已变化，请重新打开批量编辑';return;
          }
          const now=new Date(), id='BE'+now.getTime(), time=now.toLocaleString('sv-SE');
          const source=tab.value==='import'?'导入修改':'统一修改';
          for(const item of fresh){
            if(item.state!==1)continue;
            const {row,changes,erp}=item;
            changes.forEach(c=>write(row,c.f,c.v));
            row.updater=ctx.currentOperator;
            row.updatedAt=time;
            if(erp.includes('易仓'))row.pendingEchang=true;
            if(erp.includes('领星'))row.pendingLingxing=true;
            if(changes.some(c=>needsSync(c.f)))row.batchVersion=id;
            ctx.addOperationLog(row,'编辑','批量编辑 '+id+' · '+source+' · '+summary(item),ctx.currentOperator,time);
          }
          ctx.search();
          phase.value='done';
          problem.value='';
          const message='已修改 '+count.value[1]+' 个 SKU';
          if(target){
            const rows=fresh.filter(eligible).map(x=>x.row);
            try{
              const skipped=count.value[1]-rows.length;
              const feedback=message+'，已为 '+rows.length+' 个 SKU 创建'+targets[target]+'推送任务'+(skipped?'，其余 '+skipped+' 个仅保存资料':'');
              if(!ctx.createSyncTask(target,rows,feedback))throw Error('未创建任务');
            }catch(error){
              ctx.toast(message+'，未能确认推送任务，请查看推送记录','warning');
            }
          }else{
            ctx.toast(message);
          }
          if(!count.value[3])close();
        }

        const invalid=computed(()=>codes.value.filter(c=>!bySku.has(c)));
        return {importHint:ctx.importHint,scope,tab,phase,query,picked,valuesByField,folded,problem,codes,records,combos,singles,groups,chosen,
          invalid,fields,toggle,clear,importBody,importFooter,
          switchTab,cancel,close,targets,count,pushCount,canPush,badge:ctx.renderAuditBadge,shown,preview,failures,failureDialog,copyFailures,failedCodes,copyNotice,save,details:ref(false),
          isCombo:ctx.isComboProduct};
      },
      template:`
      <section class="ui-dialog ui-dialog--form product-batch-dialog" role="dialog" aria-modal="true" aria-label="批量编辑 SKU" @keydown.esc="phase==='done'?close():cancel()" @input="problem=''">
        <header class="ui-dialog__header"><h2>{{phase==='edit'?'批量编辑 SKU':phase==='preview'?'批量编辑 SKU · 修改预览':'批量编辑结果'}}</h2>
          <button class="ui-dialog__close" aria-label="关闭" @click="phase==='done'?close():cancel()">×</button></header>
        <div v-show="phase==='edit'" class="ui-tabs product-batch-tabs" role="tablist">
          <button v-for="(t,k) in {manual:'手工修改',import:'导入修改'}" role="tab" :aria-selected="tab===k" :class="{'is-active':tab===k}" :title="k==='import'?importHint:null" :data-batch-tab="k" @click="switchTab(k)">{{t}}</button>
        </div>
        <div v-show="phase==='edit'&&tab==='manual'" class="ui-dialog__body be-body">
          <section class="ui-progress-summary be-scope">
            <div class="be-inline"><strong>修改范围</strong><span>已识别 <b>{{records.length}}</b> 个 SKU　单品 {{singles}}　组合品 {{combos}}</span>
              <button v-if="invalid.length" class="be-danger" @click="details=true">无效 {{invalid.length}}</button>
              <button class="be-link be-end" @click="details=!details" :disabled="!codes.length">{{details?'收起明细':'查看明细'}}</button></div>
            <label class="ui-field be-range"><span class="ui-field__label"><i class="ui-field__required">*</i>SKU</span><textarea id="batchSkus" v-model="scope" placeholder="输入或粘贴 SKU，用空格、逗号或换行分隔，自动去重" rows="2"></textarea></label>
            <div v-if="details" class="be-details"><div v-for="code in invalid" class="be-danger">{{code}}　SKU 不存在</div>
              <div v-for="r in records">{{r.sku}}　{{isCombo(r)?'组合品':'单品'}}　{{r.name}}</div></div>
          </section>
          <div class="be-work">
            <aside>
              <div class="be-head"><strong>选择修改字段</strong><button class="be-link be-end" :disabled="!picked.length" @click="clear">清空选择</button></div>
              <div class="be-find"><el-input placeholder="搜索字段名称" v-model="query" clearable /></div>
              <div class="be-list">
                <div v-for="[g,fs] in groups" :key="g">
                  <button class="be-group" @click="folded.has(g)?folded.delete(g):folded.add(g)">{{folded.has(g)&&!query?'▸':'▾'}}　{{g}} <small>{{fs.length}}</small></button>
                  <template v-if="query||!folded.has(g)">
                    <label v-for="f in fs" :key="f.key" :class="{picked:chosen.includes(f)}">
                      <input type="checkbox" :data-pick="f.key" :checked="chosen.includes(f)" @change="toggle(f)">
                      {{f.label}} <small v-if="f.single&&combos">单品 {{singles}}</small>
                    </label>
                  </template>
                </div>
                <div v-if="!groups.length" class="be-muted">未找到字段</div>
              </div>
            </aside>
            <main class="be-main">
              <div class="be-head"><strong>统一修改</strong><span class="be-end">仅修改已选字段，多选值将覆盖原值</span></div>
              <div v-if="!chosen.length" class="be-empty">
                <svg width="66" height="60" viewBox="0 0 66 60" fill="none"><rect x="7" y="9" width="48" height="45" rx="6" fill="#eaf3ff"/><rect x="13" y="4" width="46" height="43" rx="5" stroke="#9cc4fa" fill="white"/><path d="M31 16h19M31 26h19M31 36h12" stroke="#c7d9f3" stroke-width="3" stroke-linecap="round"/><path d="m19 16 3 3 5-6m-8 13 3 3 5-6" stroke="#409eff" stroke-width="2"/><circle cx="53" cy="43" r="11" fill="#409eff"/><path d="M47 43h12m-6-6v12" stroke="white" stroke-width="2"/></svg>
                <strong>从左侧选择要修改的字段</strong>
                <span>保存前可逐条核对修改前后的内容</span>
                <div class="be-inline"><button class="ui-button" v-for="f in fields.slice(0,3)" @click="toggle(f)">＋ {{f.label}}</button></div>
              </div>
              <div v-else class="be-form">
                <div v-for="g in new Set(chosen.map(f=>f.group))" :key="g">
                  <h3>{{g}}</h3>
                  <div v-for="f in chosen.filter(x=>x.group===g)" :key="f.key" class="ui-form-grid be-rule">
                    <span class="be-label"><i class="ui-field__required">*</i>{{f.label}} <small v-if="f.single&&combos">仅 {{singles}} 个单品</small></span>
                    <div class="be-inline" :data-batch-field="f.key">
                      <be-input :f="f" v-model="valuesByField[f.key]"/>
                    </div>
                    <button class="be-remove" @click="toggle(f)" :aria-label="'移除'+f.label">×</button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div v-show="phase==='edit'&&tab==='import'" class="ui-dialog__body ui-import__body">
          <div ref="importBody"></div>
        </div>
        <div v-if="phase!=='edit'" class="ui-dialog__body be-review">
          <div class="be-scroll">
            <table><thead><tr><th>SKU / 品名</th><th>修改字段</th><th>修改前</th><th>修改后</th></tr></thead>
              <tbody><tr v-for="x in shown">
                <td>{{x.code||'未填写'}} <span v-if="x.row" v-html="badge(x.audit,x.row.auditRejectReason)"></span>
                  <small>{{x.row?.name}} {{x.line?' · 第 '+x.line+' 行':''}}</small></td>
                <td colspan="3" class="be-changes">
                  <div v-if="x.errors.length" class="be-danger">未修改 · {{x.errors.join('；')}}</div>
                  <div v-else v-for="c in x.changes" class="be-change"><span>{{c.f.label}}</span><span>{{c.old||'—'}}</span><b>{{c.after||'清空'}}</b></div>
                  <small v-if="x.skipped.length">{{x.skipped.join('、')}} 不适用</small>
                </td>
              </tr></tbody>
            </table>
            <div v-if="!shown.length" class="be-muted">本次修改内容与原数据一致，无需保存。</div>
          </div>
        </div>
        <div class="be-problem" v-if="problem" role="alert">{{problem}}</div>
        <footer v-show="tab==='import'&&phase==='edit'" ref="importFooter" class="ui-dialog__footer"></footer>
        <footer v-if="phase==='edit'&&tab==='manual'" class="ui-dialog__footer">
          <span class="be-stat">已选 <b>{{records.length}}</b> 个 SKU</span><span class="be-stat">修改 <b>{{chosen.length}}</b> 个字段</span>
          <button class="ui-button be-end" @click="cancel">取消</button><button class="ui-button ui-button--primary" data-next @click="preview">下一步：预览</button>
        </footer>
        <footer v-if="phase!=='edit'" class="ui-dialog__footer">
          <span class="be-stat" v-if="count[1]">{{phase==='done'?'已修改':'修改'}} <b>{{count[1]}}</b> 个 SKU</span>
          <span v-if="canPush" class="be-stat">可推送 <b>{{pushCount}}</b> 个</span>
          <span class="be-stat" v-if="count[2]">无变化 <b>{{count[2]}}</b> 个</span>
          <button class="be-link" v-if="count[3]" aria-haspopup="dialog" @click="copyNotice='';failureDialog.showModal()">查看失败明细（{{count[3]}}）</button>
          <template v-if="phase==='preview'">
            <button class="ui-button be-end" @click="phase='edit';problem=''">上一步</button>
            <button class="ui-button" :class="{'ui-button--primary':!canPush}" data-batch-save :disabled="!count[1]" @click="save()">{{canPush?'仅确认修改':'确认修改'}}</button>
            <el-dropdown v-if="canPush" trigger="click" placement="top-end" @command="save">
              <button class="ui-button ui-button--primary" data-batch-push>确认修改并推送 ▾</button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item v-for="(name,k) in targets" :key="k" :command="k" :data-batch-target="k">
                    <span class="be-target">推送至{{name}}<b>{{pushCount}} 个</b></span>
                  </el-dropdown-item>
                </el-dropdown-menu>
                <div class="be-push-note" v-if="count[1]>pushCount">{{count[1]-pushCount}} 个 SKU 未通过审核，仅修改资料</div>
              </template>
            </el-dropdown>
          </template>
          <button v-else class="ui-button ui-button--primary be-end" @click="close">完成</button>
        </footer>
      </section>
      <dialog ref="failureDialog" class="be-failures" aria-labelledby="be-failure-title">
        <section class="ui-dialog">
          <header class="ui-dialog__header">
            <h2 id="be-failure-title">失败明细（{{failures.length}}）</h2>
            <button class="ui-dialog__close" aria-label="关闭失败明细" @click="failureDialog.close()">×</button>
          </header>
          <div class="ui-dialog__body be-scroll">
            <table>
              <thead><tr><th>SKU / 品名</th><th>失败原因</th></tr></thead>
              <tbody><tr v-for="x in failures">
                <td>{{x.code||'未填写'}}<small v-if="x.row||x.line">{{x.row?.name}} {{x.line?'第 '+x.line+' 行':''}}</small></td>
                <td class="be-danger"><div v-for="err in x.errors">{{err}}</div></td>
              </tr></tbody>
            </table>
          </div>
          <footer class="ui-dialog__footer">
            <span role="status">{{failedCodes.length?copyNotice:'无可复制的 SKU'}}</span>
            <button class="ui-button ui-button--primary be-end" autofocus :disabled="!failedCodes.length" @click="copyFailures">复制失败 SKU</button>
          </footer>
        </section>
      </dialog>`
    });
    app.component('be-input',{
      props:['f','modelValue'],emits:['update:modelValue'],
      template:`<el-select v-if="f.options" :model-value="modelValue" @update:model-value="$emit('update:modelValue',$event)" :multiple="f.type==='multi'" :filterable="f.options.length>6" collapse-tags collapse-tags-tooltip :clearable="!f.required" placeholder="请选择">
        <el-option v-for="v in f.options" :key="v" :value="v" :label="v"/></el-select>
        <el-date-picker v-else-if="f.type==='date'" type="date" value-format="YYYY-MM-DD" :model-value="modelValue" placeholder="请选择日期" @update:model-value="$emit('update:modelValue',$event||'')"/>
        <el-input v-else :model-value="modelValue" @update:model-value="$emit('update:modelValue',$event)" :placeholder="'请输入'+f.label" />`
    });
    app.use(ElementPlus,{locale:UIKit.elLocaleZhCn});
    app.mount(mount);
  };
})();
