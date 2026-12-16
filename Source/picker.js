// The picker is a draft. Presets add their members to the same selection as individual blocks.
let pickedMaps=new Set(),pickerEntries=[],picked=new Set(),pickerGroup='statements',proposed=null;
const pickerTabs=['statements','schedules','setup','analysis','selected'];
const pickerMore=['focus','val','fpa','extras'];
const pickerLabels={
 en:{
  title:'Choose models & blocks',statements:'Statements',schedules:'Schedules',setup:'Setup & dashboard',analysis:'Analysis',selected:'Selected',
  focus:'Quick blocks',val:'Valuation',fpa:'FP&A',extras:'Other schedules',more:'More',section:'Block categories',
  search:'Search all blocks, models and checks',scope:'Selected scope',custom:'Custom block',cancel:'Cancel',apply:'Apply selection',
  presets:'Models',previous:'Previous models',next:'Next models',done:'Selected',of:'of',block:'block',blocks:'blocks',task:'task',tasks:'tasks',
  view:'View checks',ref:'Reference',empty:'No matching blocks.',none:'Select a block to see what your agent will receive.',
  deselect:'Deselect',manual:'Custom',checks:'Additional checks',noChecks:'Checks appear here when a combination matches.',
  tip:'Try Discounted cash flow and Peer multiples together.',remove:'Deselected blocks and their notes will leave this project. You can undo the change.',
  confirm:n=>'Remove '+n+' checks with progress or notes? They will also leave READ.md.',removeChecks:'Remove checks',
  shortcut:'Three-statement model',shortcutNote:'Review the income statement, cash flow statement and balance sheet.',
  first:'Choose your first block',intro:'will include only the blocks you select and the extra checks they trigger.',add:'Models & blocks',notes:'Project notes',
  preview:'Preview READ.md',single:'Choose individual blocks or add a model.',unselect:'Click again to remove it.',packs:{trend:'Trend Analysis'}
 },
 pt:{
  title:'Escolher modelos e blocos',statements:'Demonstrações',schedules:'Quadros',setup:'Configuração e painel',analysis:'Análises',selected:'Seleção',
  focus:'Blocos rápidos',val:'Valuation',fpa:'FP&A',extras:'Outros quadros',more:'Mais',section:'Categorias de blocos',
  search:'Buscar blocos, modelos e verificações',scope:'Escopo selecionado',custom:'Bloco personalizado',cancel:'Cancelar',apply:'Aplicar seleção',
  presets:'Modelos',previous:'Modelos anteriores',next:'Próximos modelos',done:'Selecionado',of:'de',block:'bloco',blocks:'blocos',task:'tarefa',tasks:'tarefas',
  view:'Ver verificações',ref:'Referência',empty:'Nenhum bloco encontrado.',none:'Selecione um bloco para ver o que o agente receberá.',
  deselect:'Desmarcar',manual:'Personalizado',checks:'Verificações adicionais',noChecks:'As verificações aparecem aqui quando a combinação se aplica.',
  tip:'Experimente combinar fluxo de caixa descontado e múltiplos de empresas comparáveis.',remove:'Os blocos desmarcados e as anotações deles sairão do projeto. Você pode desfazer a alteração.',
  confirm:n=>'Remover '+n+' verificações com progresso ou anotações? Elas também sairão do READ.md.',removeChecks:'Remover verificações',
  shortcut:'Modelo de três demonstrações',shortcutNote:'Revise a DRE, o fluxo de caixa e o balanço patrimonial.',
  first:'Escolha o primeiro bloco',intro:'incluirá apenas os blocos que você selecionar e as verificações adicionais geradas pela seleção.',add:'Modelos e blocos',notes:'Notas do projeto',
  preview:'Visualizar READ.md',single:'Escolha blocos individuais ou adicione um modelo.',unselect:'Clique novamente para remover.',
  packs:{three:'Modelo de três demonstrações',trend:'Análise de tendências'}
 }
};
const pickerText=()=>pickerLabels[document.documentElement.lang.split('-')[0]]||pickerLabels.en;
const presetIcons={
 three:'layers',budget:'target',forecast:'trend',drivers:'sliders',liquidity:'clock',scenarios:'fork',variance:'compare',capital:'bars',
 dcf:'money',lbo:'balance',credit:'percent',trend:'trend',merger:'fork'
};
const presetGroups=['fpa','val'];
const pickerPacks=modelPacks.filter(p=>presetGroups.includes(p.group));
const packsFor=group=>pickerPacks.filter(p=>p.group===group);
// Narrow windows page within a category. The desktop rail shows both groups.
const modelsPerPage=4;
function addPreset(id){
 const pack=pickerPacks.find(p=>p.id===id);
 if(!pack)return;
 if(modelMaps[id])pickedMaps.add(id);
 for(const key of pack.keys)picked.add(key);
 pickerGroup=id==='three'?'statements':'selected';
}
// A second tap on a fully selected model removes it. Blocks shared with another
// fully selected model stay, unless one model contains the other.
function togglePreset(id){
 const pack=pickerPacks.find(p=>p.id===id);
 if(!pack)return;
 if(!pack.keys.every(k=>picked.has(k))){addPreset(id);return}
 const own=new Set(pack.keys),nested=o=>o.keys.every(k=>own.has(k))||pack.keys.every(k=>o.keys.includes(k));
 const kept=new Set(pickerPacks.filter(o=>o.id!==id&&o.keys.every(k=>picked.has(k))&&!nested(o)).flatMap(o=>o.keys));
 for(const key of pack.keys)if(!kept.has(key))picked.delete(key);
 pickedMaps.delete(id);
}
function renderPresetGroup(group){
 const t=pickerText();
 const buttons=packsFor(group).map(pack=>{
  const name=t.packs[pack.id]||pack.title;
  return `<button class="pick-preset" type="button" data-pack="${esc(pack.id)}" title="${esc(pack.description)}" aria-label="${esc(name)}">
   ${icon(presetIcons[pack.id]||'block')}
   <strong class="stretch">${esc(name)}</strong><small class="preset-status"></small>
   <span class="preset-mark"></span>
  </button>`;
 }).join('');
 return `<section class="preset-group" data-collection="${group}" aria-label="${esc(t[group])}">
 <h3 class="preset-group-title">${esc(t[group])}</h3><div class="preset-grid">${buttons}</div></section>`;
}
function refreshPresets(){
 const t=pickerText();
 $('pickPresets').querySelectorAll('.pick-preset').forEach(button=>{
  const {keys,description}=pickerPacks.find(p=>p.id===button.dataset.pack);
  const n=keys.length,total=keys.filter(k=>picked.has(k)).length,complete=total===n;
  button.classList.toggle('complete',complete);
  const note=(complete?t.done+' · ':total?total+' '+t.of+' ':'')+n+' '+(n===1?t.block:t.blocks);
  button.querySelector('.preset-status').textContent=total&&!complete?total+'/'+n:n;
  button.querySelector('.preset-mark').innerHTML=icon(complete?'check':'plus');
  button.title=note+'. '+(complete?(t.unselect||'')+' ':'')+description;
  button.setAttribute('aria-pressed',String(complete));
  button.setAttribute('aria-description',button.title);
 });
}
function openPicker(packID=''){
 const t=pickerText();
 pickedMaps=new Set();pickerEntries=blockLibrary();
 for(const row of pickerEntries){
  const existing=stage(row.block.id);
  if(existing)row.block=existing;
 }
 picked=new Set(pickerEntries.filter(r=>stage(r.block.id)).map(r=>r.key));
 pickerGroup=pickerEntries.some(row=>row.group==='statements')?'statements':'focus';
 if(packID)addPreset(packID);
 const tabButton=key=>btn('blockGroup:'+key,t[key],'','sub');
 modal('blocks',t.title,P.name,
 `<div class="pick-layout">
 <div class="preset-panel" role="group" aria-label="${t.presets}">
 <div class="split preset-title"><strong>${t.presets} <small>${pickerPacks.length}</small></strong>
 <small class="preset-unit">${t.blocks}</small>
 <div class="preset-groups">${presetGroups.map(g=>`<button type="button" data-model-group="${g}">${esc(t[g])}</button>`).join('')}</div>
 <div class="preset-nav">
 <button type="button" id="prevModels" aria-label="${t.previous}">${icon('left')}</button>
 <small id="modelPage" role="status"></small>
 <button type="button" id="nextModels" aria-label="${t.next}">${icon('right')}</button>
 </div></div>
 <div id="pickPresets">${presetGroups.map(renderPresetGroup).join('')}</div></div>
 <div class="pick-main">
 <input type="search" id="findBlock" placeholder="${t.search}" aria-label="${t.search}">
 <div class="pick-tabs" role="group" aria-label="${t.section}">${pickerTabs.map(tabButton).join('')}
 <details id="pickerMore"><summary class="sub">${t.more}${icon('down')}</summary><div>${pickerMore.map(tabButton).join('')}</div></details>
 </div>
 <div id="blockList"></div></div>
 <section class="pick-side" aria-label="${t.scope}"><div id="scopeLive">
 <div class="scope-head">
 <div class="split"><strong>${t.selected}</strong><span class="scope-total" role="status"></span></div>
 <details class="pick-brief" hidden><summary>${icon('agent')}${t.preview}${icon('down')}</summary>
 <pre tabindex="0" aria-label="${t.preview}"></pre></details></div>
 <div id="pickSummary"></div></div></section></div>`,
 btn('customBlock',t.custom,'edit','light')+'<div class="stretch"></div>'+btn('close',t.cancel)+btn('applyBlocks',t.apply,'check','btn prime'),'picker');
 const brief=$('scopeLive').querySelector('.pick-brief');
 brief.open=window.matchMedia('(min-width: 1050px) and (min-height: 720px)').matches;
 const initial=pickerPacks.find(p=>p.id===packID)||exactModel(P.stages);
 let group=presetGroups.includes(initial?.group)?initial.group:initial?.wf||P.wf||'fpa',page=0;
 const rail=$('pickPresets'),tabs=$('dialogbody').querySelectorAll('[data-model-group]');
 function showModelPage(nextGroup,nextPage=0){
  group=nextGroup;page=nextPage;
  const pages=Math.ceil(packsFor(group).length/modelsPerPage);
  for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.modelGroup===group));
  for(const section of rail.querySelectorAll('.preset-group')){
   section.classList.toggle('off-group',section.dataset.collection!==group);
   section.querySelectorAll('[data-pack]').forEach((button,i)=>button.classList.toggle('off-page',Math.floor(i/modelsPerPage)!==page));
  }
  $('modelPage').textContent=(page+1)+' / '+pages;
  $('prevModels').disabled=page===0;
  $('nextModels').disabled=page>=pages-1;
 }
 showModelPage(group,Math.floor(Math.max(0,packsFor(group).indexOf(initial))/modelsPerPage));
 for(const tab of tabs)tab.onclick=()=>showModelPage(tab.dataset.modelGroup);
 $('prevModels').onclick=()=>showModelPage(group,page-1);
 $('nextModels').onclick=()=>showModelPage(group,page+1);
 $('findBlock').addEventListener('input',()=>{
  const q=searchable(val('findBlock'));
  const match=pickerPacks.find(p=>searchable([p.id,p.title,t.packs[p.id]].join(' ')).includes(q));
  if(match){
   showModelPage(match.group,Math.floor(packsFor(match.group).indexOf(match)/modelsPerPage));
   if(rail.scrollHeight>rail.clientHeight)rail.querySelector('[data-pack="'+match.id+'"]').scrollIntoView({block:'nearest'});
  }
  listBlocks();
 });
 $('pickPresets').addEventListener('click',e=>{
  const button=e.target.closest('[data-pack]');
  if(!button)return;
  togglePreset(button.dataset.pack);
  $('findBlock').value='';listBlocks();previewSelection();
 });
 $('blockList').addEventListener('change',e=>{
  if(!e.target.dataset.block)return;
  const k=e.target.dataset.block;
  if(e.target.checked)picked.add(k);else picked.delete(k);
  if(pickerGroup==='selected'&&!val('findBlock'))listBlocks();
  previewSelection();
 });
 $('dialogbody').addEventListener('click',e=>{
  if(!e.target.closest('#pickerMore'))$('pickerMore').open=false;
 });
 listBlocks();previewSelection();
}
function pickerChecks(row){
 const block=copy(row.block);
 for(const pack of pickedMaps)if(picked.has(row.key))includeMap(block,pack);
 const tasks=block.tasks.filter(t=>!t.id.startsWith('R.'));
 if(row.block.id.startsWith('B'))tasks.push(...checkRules.filter(r=>r.needs?.length===1&&r.needs[0]===row.key));
 return tasks;
}
function searchable(value){
 return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}
function listBlocks(){
 const t=pickerText(),q=searchable(val('findBlock'));
 for(const key of [...pickerTabs,...pickerMore]){
  const tab=document.querySelector('[data-a="blockGroup:'+key+'"]'),active=!q&&pickerGroup===key;
  tab.classList.toggle('on',active);tab.setAttribute('aria-pressed',String(active));
 }
 const secondary=!q&&pickerMore.includes(pickerGroup);
 $('pickerMore').open=false;
 const summary=$('pickerMore').querySelector('summary');
 summary.classList.toggle('on',secondary);
 summary.innerHTML=(secondary?t[pickerGroup]:t.more)+icon('down');
 const rows=pickerEntries.filter(row=>{
  if(!q)return pickerGroup==='selected'?picked.has(row.key):row.group===pickerGroup;
  const s=row.block;
  const packs=pickerPacks.filter(p=>p.keys.includes(row.key)).flatMap(p=>[p.id,p.title,t.packs[p.id]]);
  const fields=[s.id,s.title,s.output,row.aliases,row.ref,...packs,...pickerChecks(row).flatMap(x=>[x.title,x.detail])];
  return searchable(fields.join(' ')).includes(q);
 });
 $('blockList').innerHTML=rows.map(row=>{
  const {key,group,wf,block:s}=row;
  const details=pickerChecks(row);
  const count=group==='focus'?modeName(wf):details.length+' '+(details.length===1?t.task:t.tasks);
  const detailRows=details.map(x=>'<li><strong>'+esc(x.title)+'</strong>'+(x.detail?'<p>'+esc(x.detail)+'</p>':'')+'</li>').join('');
  const reference=row.ref?'<p class="check-ref">'+t.ref+' · '+esc(row.ref)+'</p>':'';
  return `<div class="pick-row" data-phase="${phase(s)}">
  <label><input type="checkbox" data-block="${esc(key)}" ${picked.has(key)?'checked':''} aria-label="${esc(s.title)}">
  <span class="module-logo">${icon(row.icon||stageIcon(s))}</span>
  <span class="stretch"><span class="split"><strong>${esc(s.title)}</strong><small>${esc(count)}</small></span><span class="pick-out">${esc(s.output)}</span></span></label>
  ${details.length||reference?`<details><summary>${t.view}</summary>${reference}<ul>${detailRows}</ul></details>`:''}</div>`;
 }).join('')||'<p class="empty">'+(pickerGroup==='selected'&&!q?t.none:t.empty)+'</p>';
 $('blockList').scrollTop=0;
}
function previewSelection(){
 const t=pickerText();
 const p=setBlocks(copy(P),[...picked],pickedMaps);proposed=p;
 refreshPresets();
 const extra=matchesFor(p).filter(r=>r.needs?.length!==1||r.id.startsWith('R.C'));
 const rows=p.stages.map(s=>{
  const entry=pickerEntries.find(e=>e.block.id===s.id);
  return `<div class="picked-item"><span>${esc(s.title)}</span>${entry?ico('unpick:'+entry.key,'close',t.deselect+' '+s.title):'<small>'+t.manual+'</small>'}</div>`;
 });
 const count=allTasks(p).length;
 const scope=$('scopeLive'),brief=scope.querySelector('.pick-brief'),preview=brief.querySelector('pre');
 scope.querySelector('.scope-total').textContent=`${rows.length} ${rows.length===1?t.block:t.blocks} · ${count} ${count===1?t.task:t.tasks}`;
 // Keep the disclosure and its reading position while the draft changes.
 brief.hidden=!rows.length;
 const position=preview.scrollTop;
 preview.textContent=rows.length?markdown(p):'';
 preview.scrollTop=position;
 $('pickSummary').innerHTML=`${rows.length?`<div class="picked-list">${rows.join('')}</div>`:'<p class="hint">'+t.none+'</p>'}
 <div class="pick-rules"><strong>${t.checks}${extra.length?' · '+extra.length:''}</strong>
 ${extra.map(r=>`<p><small>${esc(r.reason)}</small>${esc(r.title)}</p>`).join('')||'<p class="hint">'+t.noChecks+'</p>'}</div>
 ${!count&&pickerGroup==='focus'?'<div class="pair-tip">'+t.tip+'</div>':''}
 ${!count&&pickerGroup==='statements'?'<div class="pair-tip">'+t.single+'</div>':''}
 ${P.stages.some(s=>!p.stages.some(a=>a.id===s.id))?'<p class="hint">'+t.remove+'</p>':''}`;
}
async function applySelection(){
 const ids=new Set(allTasks(proposed).map(t=>t.id));
 const lost=allTasks(P).filter(t=>!ids.has(t.id)&&(t.status!==' '||t.note));
 const t=pickerText();
 if(lost.length&&!await askConfirm(t.confirm(lost.length),t.removeChecks,true))return;
 checkpoint();P=proposed;proposed=null;selected='';tab='map';camera=null;
 resetFilter();setCanvasTool('arrow');closeDialog();commit();
}
// Inactive rule definitions stay out of the agent file. Keep them in the
// user's browser for reactivation when the corresponding blocks return.
function localRuleKey(key){return 'studio-dormant-'+(linkedDirectory?'disk-':'local-')+key}
function rememberRules(p,key){
 if(!p.blank)return;
 const live=new Set(matchesFor(p).map(r=>r.id));
 const dormant=p.customRules.filter(r=>!live.has(r.id));
 local(localRuleKey(key),JSON.stringify(dormant));
}
function resumeRules(p,key){
 if(!p.blank)return p;
 try{
  const dormant=validateRules(JSON.parse(local(localRuleKey(key))||'[]'),p.wf);
  for(const rule of dormant)if(!p.customRules.some(r=>r.id===rule.id))p.customRules.push(rule);
 }catch{}
 return p;
}

