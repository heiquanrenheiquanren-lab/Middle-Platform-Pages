(function(){
  'use strict';
  var STORAGE_KEY='middle-platform-sync-tasks-v1';
  var state={open:false,view:'list',activeTaskId:'',detailFilter:'all'};
  function uid(){return 'SYNC'+Date.now().toString(36).toUpperCase()+Math.random().toString(36).slice(2,6).toUpperCase();}
  function nowText(){var value=new Date(),pad=function(number){return String(number).padStart(2,'0');};return value.getFullYear()+'-'+pad(value.getMonth()+1)+'-'+pad(value.getDate())+' '+pad(value.getHours())+':'+pad(value.getMinutes())+':'+pad(value.getSeconds());}
  function escapeHtml(value){return String(value==null?'':value).replace(/[&<>"']/g,function(character){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character];});}
  function offsetTimeText(hoursAgo){var value=new Date(Date.now()-hoursAgo*3600*1000),pad=function(number){return String(number).padStart(2,'0');};return value.getFullYear()+'-'+pad(value.getMonth()+1)+'-'+pad(value.getDate())+' '+pad(value.getHours())+':'+pad(value.getMinutes())+':'+pad(value.getSeconds());}
  function makeSeedTasks(){
    function okItem(sku,name,systems,t){return {sku:sku,name:name,targets:systems.map(function(s){return {system:s,status:'success',reason:'',attempts:1,finishedAt:t};})};}
    var t1=offsetTimeText(1),t2=offsetTimeText(3),t3=offsetTimeText(22),t4=offsetTimeText(46),t5=offsetTimeText(94);
    return [
      {
        id:'SYNC-SEED-01',type:'产品资料同步',mode:'both',target:'易仓＋领星',operator:'陈思琪',createdAt:t1,completedAt:t1,
        items:[
          okItem('ARDH001US001','ARCCAPTAIN MIG-250P 多功能逆变焊机（美规）',['易仓','领星'],t1),
          okItem('ARDH001EU002','ARCCAPTAIN MIG-250P 多功能逆变焊机（欧规）',['易仓','领星'],t1),
          okItem('BARUSDH001','ARCCAPTAIN MIG-250P 焊机 + 自动变光面罩美规套装',['易仓','领星'],t1)
        ]
      },
      {
        id:'SYNC-SEED-02',type:'产品资料同步',mode:'both',target:'易仓＋领星',operator:'林晓明',createdAt:t2,completedAt:t2,
        items:[
          okItem('MRDH001US001','摩瑞斯 Maros MIG-200S 工业焊机（美规）',['易仓','领星'],t2),
          okItem('WELD-HELMET-01','自动变光焊接面罩 Pro',['易仓','领星'],t2),
          {sku:'GAS-REGULATOR',name:'氩气减压器带流量计',targets:[{system:'易仓',status:'success',reason:'',attempts:1,finishedAt:t2},{system:'领星',status:'failed',reason:'领星 SKU 已存在，请核对映射关系',attempts:1,finishedAt:t2}]}
        ]
      },
      {
        id:'SYNC-SEED-03',type:'产品资料同步',mode:'echang',target:'易仓',operator:'王正',createdAt:t3,completedAt:t3,
        items:[
          okItem('MIG-200A','MIG-200A 逆变式气体保护焊机',['易仓'],t3),
          okItem('TIG-ROD-316L','TIG 316L 不锈钢氩弧焊丝 1.6mm',['易仓'],t3)
        ]
      },
      {
        id:'SYNC-SEED-04',type:'产品资料同步',mode:'lingxing',target:'领星',operator:'陈思琪',createdAt:t4,completedAt:t4,
        items:[
          {sku:'CABLE-35MM',name:'35mm² 铜芯焊把线 + 氩气减压器套装',targets:[{system:'领星',status:'failed',reason:'组合子件未同步至领星 ERP，请先推送子件',attempts:1,finishedAt:t4}]},
          {sku:'GAS-REGULATOR',name:'氩气减压器带流量计',targets:[{system:'领星',status:'failed',reason:'接口返回：报关英文名格式校验未通过',attempts:1,finishedAt:t4}]}
        ]
      },
      {
        id:'SYNC-SEED-05',type:'产品资料同步',mode:'echang',target:'易仓',operator:'Admin',createdAt:t5,completedAt:t5,
        items:[
          okItem('ARDH001US001','ARCCAPTAIN MIG-250P 多功能逆变焊机（美规）',['易仓'],t5),
          okItem('MRDH001US001','摩瑞斯 Maros MIG-200S 工业焊机（美规）',['易仓'],t5),
          okItem('MIG-200A','MIG-200A 逆变式气体保护焊机',['易仓'],t5),
          okItem('WELD-HELMET-01','自动变光焊接面罩 Pro',['易仓'],t5)
        ]
      }
    ];
  }
  function readTasks(){try{var raw=localStorage.getItem(STORAGE_KEY),stored=raw?JSON.parse(raw):null,cutoff=Date.now()-7*24*60*60*1000,valid=Array.isArray(stored)?stored.filter(function(task){var time=new Date(String(task.createdAt||'').replace(' ','T')).getTime();return Number.isFinite(time)&&time>=cutoff;}):[];if(!valid.length)valid=makeSeedTasks();localStorage.setItem(STORAGE_KEY,JSON.stringify(valid));return valid;}catch(error){return makeSeedTasks();}}
  var tasks=readTasks();
  function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(tasks));}catch(error){}}
  function targets(mode){return mode==='both'?['易仓','领星']:[mode==='echang'?'易仓':'领星'];}
  function targetLabel(mode){return mode==='both'?'易仓＋领星':mode==='echang'?'易仓':'领星';}
  function itemStatus(item){var statuses=item.targets.map(function(target){return target.status;});if(statuses.some(function(status){return status==='processing'||status==='pending';}))return 'processing';return statuses.some(function(status){return status==='failed';})?'failed':'success';}
  function counts(task){return task.items.reduce(function(result,item){result.total+=1;result[itemStatus(item)]+=1;return result;},{total:0,processing:0,success:0,failed:0});}
  function taskStatus(task){var total=counts(task);if(total.processing)return 'processing';if(total.failed&&total.success)return 'partial';if(total.failed)return 'failed';return 'success';}
  function statusLabel(status){return {processing:'处理中',partial:'部分成功',success:'成功',failed:'失败'}[status]||'处理中';}
  function toast(message,withAction){var old=document.querySelector('.sync-toast');if(old)old.remove();var node=document.createElement('div');node.className='sync-toast';node.innerHTML='<span>'+escapeHtml(message)+'</span>'+(withAction?'<button type="button" data-sync-toast-open>查看记录</button>':'');document.body.appendChild(node);requestAnimationFrame(function(){node.classList.add('is-visible');});node.addEventListener('click',function(event){if(event.target.closest('[data-sync-toast-open]')){node.remove();openCenter();}});window.setTimeout(function(){if(node.isConnected){node.classList.remove('is-visible');window.setTimeout(function(){node.remove();},180);}},4200);}
  function createTask(options){var products=(options&&options.products)||[];if(!products.length)return null;var mode=options.mode||'echang',systems=targets(mode),task={id:uid(),type:'产品资料同步',mode:mode,target:targetLabel(mode),operator:'Admin',createdAt:nowText(),completedAt:'—',items:products.map(function(product){return {sku:product.sku,name:product.name,targets:systems.map(function(system){return {system:system,status:'pending',reason:'',attempts:0,finishedAt:'—'};})};})};tasks.unshift(task);save();renderCurrent();toast(options.message||'已创建产品同步任务，共 '+products.length+' 个 SKU，正在后台处理。',true);runTask(task,false);return task;}
  function runTask(task,retryOnly){var queue=[];task.items.forEach(function(item){item.targets.forEach(function(target){if(!retryOnly||target.status==='failed'){target.status='pending';target.reason='';queue.push({item:item,target:target});}});});save();renderCurrent();function next(){var current=queue.shift();if(!current){task.completedAt=nowText();save();renderCurrent();return;}current.target.status='processing';save();renderCurrent();window.setTimeout(function(){current.target.attempts+=1;if(current.item.sku==='PLASMA-45'&&current.target.system==='领星'&&current.target.attempts===1){current.target.status='failed';current.target.reason='领星 SKU 已存在';}else{current.target.status='success';current.target.reason='';}current.target.finishedAt=nowText();save();renderCurrent();next();},360);}next();}
  function dialog(){return document.querySelector('.sync-dialog');}
  function renderList(){var root=dialog(),list=tasks;if(!root)return;root.innerHTML='<header class="gx-dialog-header"><div><h2>推送记录</h2><p>查看产品资料推送至易仓、领星的处理结果，记录只保留 7 天，到期自动清理</p></div><button class="gx-close" type="button" data-sync-close aria-label="关闭">×</button></header><div class="gx-dialog-body"><div class="gx-table-wrap"><table class="gx-table sync-table"><thead><tr><th>推送时间</th><th>目标系统</th><th>SKU 数量</th><th>成功数量</th><th>失败数量</th><th>处理状态</th><th>操作人</th><th>操作</th></tr></thead><tbody>'+(list.length?list.map(function(task){var total=counts(task),status=taskStatus(task);return '<tr><td>'+task.createdAt+'</td><td>'+task.target+'</td><td class="sync-center"><button type="button" class="sync-sku-link" data-sync-detail="'+task.id+'" data-sync-filter="all">'+total.total+'</button></td><td class="sync-center sync-success-count">'+total.success+'</td><td class="sync-center">'+(total.failed?'<button type="button" class="sync-count-link" data-sync-detail="'+task.id+'" data-sync-filter="failed">'+total.failed+'</button>':'0')+'</td><td><span class="sync-status sync-status--'+status+'">'+statusLabel(status)+'</span></td><td>'+task.operator+'</td><td class="sync-center"><button type="button" class="sync-action-link" data-sync-detail="'+task.id+'" data-sync-filter="all">查看明细</button></td></tr>';}).join(''):'<tr><td colspan="8" class="gx-empty">暂无推送记录</td></tr>')+'</tbody></table></div></div><footer class="gx-dialog-footer"><span>共 '+list.length+' 条记录</span><div class="gx-pagination"><button class="gx-page-prev" disabled>‹</button><span class="gx-page-current">1</span><button class="gx-page-next" disabled>›</button></div></footer>';
  }
  function failedRows(task){var rows=[];task.items.forEach(function(item){var failures=item.targets.filter(function(target){return target.status==='failed';});if(!failures.length)return;rows.push({sku:item.sku,name:item.name,system:failures.map(function(target){return target.system;}).join('＋'),reason:failures.length>1?failures.map(function(target){return target.system+'：'+(target.reason||'未知错误');}).join('；'):(failures[0].reason||'未知错误')});});return rows;}
  function detailRows(task,filter){var rows=task.items.map(function(item){var st=itemStatus(item),failures=item.targets.filter(function(t){return t.status==='failed';});return {sku:item.sku,name:item.name,status:st,targets:item.targets,failedSystem:failures.length?failures.map(function(t){return t.system;}).join('＋'):'',reason:failures.length?(failures.length>1?failures.map(function(t){return t.system+'：'+(t.reason||'未知错误');}).join('；'):(failures[0].reason||'未知错误')):''};});if(filter==='failed')return rows.filter(function(r){return r.status==='failed';});if(filter==='success')return rows.filter(function(r){return r.status==='success';});var order={failed:0,processing:1,success:2};return rows.sort(function(a,b){return (order[a.status]||0)-(order[b.status]||0);});}
  function renderTargetTags(targetsList){return '<div class="sync-result-tags">'+targetsList.map(function(t){var cls=t.status==='failed'?'is-failed':(t.status==='success'?'is-success':'is-processing');var icon=t.status==='failed'?' ✕':(t.status==='success'?' ✓':' …');return '<span class="sync-result-tag '+cls+'">'+escapeHtml(t.system)+icon+'</span>';}).join('')+'</div>';}
  function renderDetail(task){var root=dialog(),total=counts(task),filter=state.detailFilter||'all',rows=detailRows(task,filter),hasFailed=total.failed>0,isRunning=total.processing>0;if(!root)return;var tabs=[{key:'all',label:'全部',cnt:total.total},{key:'success',label:'成功',cnt:total.success},{key:'failed',label:'失败',cnt:total.failed}].map(function(tab){return '<button type="button" class="sync-detail-tab'+(filter===tab.key?' is-active':'')+'" data-sync-tab="'+tab.key+'"><span>'+tab.label+'</span><em>'+tab.cnt+'</em></button>';}).join('');root.innerHTML='<header class="gx-dialog-header sync-failure-header"><div><h2>推送明细</h2><p>'+task.createdAt+' · '+task.target+' · 操作人：'+escapeHtml(task.operator||'Admin')+'</p></div><button class="gx-close" type="button" data-sync-close aria-label="关闭">×</button></header><div class="gx-dialog-body sync-detail-body"><div class="sync-detail-tabs" role="tablist">'+tabs+'</div><div class="sync-detail-table-wrap"><table class="ui-table sync-detail-table"><thead><tr><th>SKU</th><th>产品名称</th><th>推送结果</th><th>失败系统</th><th>失败原因</th></tr></thead><tbody>'+(rows.length?rows.map(function(row){return '<tr><td class="sync-mono">'+escapeHtml(row.sku)+'</td><td class="sync-name-td" title="'+escapeHtml(row.name)+'">'+escapeHtml(row.name)+'</td><td>'+renderTargetTags(row.targets)+'</td><td>'+(row.failedSystem?'<span class="sync-failed-sys">'+escapeHtml(row.failedSystem)+'</span>':'<span class="sync-muted">—</span>')+'</td><td class="'+(row.reason?'sync-failure-reason':'sync-muted')+'">'+escapeHtml(row.reason||'—')+'</td></tr>';}).join(''):'<tr><td colspan="5" class="gx-empty">'+(filter==='failed'?'本次推送无失败 SKU':(filter==='success'?'暂无推送成功的 SKU':'暂无推送明细'))+'</td></tr>')+'</tbody></table></div></div><footer class="gx-dialog-footer sync-detail-footer"><button class="gx-btn gx-btn-plain" type="button" data-sync-back>返回</button><div class="sync-failure-actions">'+(hasFailed?'<button class="gx-btn gx-btn-plain" type="button" data-sync-copy>复制失败 SKU</button><button class="gx-btn gx-btn-primary" type="button" data-sync-retry '+(isRunning?'disabled':'')+'>重试失败项</button>':'')+'</div></footer>';
  }
  function renderCurrent(){if(!state.open)return;if(state.view==='detail'){var task=tasks.find(function(item){return item.id===state.activeTaskId;});if(task)renderDetail(task);else{state.view='list';renderList();}}else renderList();}
  function copyFailedSkus(task){var value=failedRows(task).map(function(row){return row.sku;}).filter(function(sku,index,list){return list.indexOf(sku)===index;}).join('\n');if(!value)return;var done=function(){toast('失败 SKU 已复制',false);};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).then(done).catch(function(){fallbackCopy(value,done);});}else fallbackCopy(value,done);}
  function fallbackCopy(value,done){var input=document.createElement('textarea');input.value=value;input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();document.execCommand('copy');input.remove();done();}
  function renderShell(){if(document.querySelector('.sync-mask'))return;var mask=document.createElement('div');mask.className='sync-mask';mask.innerHTML='<aside class="sync-dialog sync-drawer" role="dialog" aria-modal="true" aria-label="推送记录"></aside>';document.body.appendChild(mask);mask.addEventListener('click',function(event){if(event.target===mask||event.target.closest('[data-sync-close]')){closeCenter();return;}var detailBtn=event.target.closest('[data-sync-detail]');if(detailBtn){state.view='detail';state.activeTaskId=detailBtn.dataset.syncDetail;state.detailFilter=detailBtn.dataset.syncFilter||'all';renderCurrent();return;}var tabBtn=event.target.closest('[data-sync-tab]');if(tabBtn){state.detailFilter=tabBtn.dataset.syncTab||'all';renderCurrent();return;}if(event.target.closest('[data-sync-back]')){state.view='list';state.activeTaskId='';renderList();return;}var activeTask=tasks.find(function(task){return task.id===state.activeTaskId;});if(event.target.closest('[data-sync-copy]')&&activeTask){copyFailedSkus(activeTask);return;}if(event.target.closest('[data-sync-retry]')&&activeTask){toast('已重新发起失败项推送，正在处理…',false);runTask(activeTask,true);}});}
  function openCenter(){renderShell();state.open=true;state.view='list';state.activeTaskId='';state.detailFilter='all';document.querySelector('.sync-mask').classList.add('is-visible');renderList();}
  function closeCenter(){var mask=document.querySelector('.sync-mask');if(mask)mask.classList.remove('is-visible');state.open=false;}
  function mountButton(){var button=document.querySelector('#pushRecordsButton');if(button&&!button.dataset.syncBound){button.dataset.syncBound='true';button.addEventListener('click',openCenter);}}
  window.GlobalSyncCenter={open:openCenter,createTask:createTask,getTasks:function(){return tasks.slice();}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountButton);else mountButton();
}());
