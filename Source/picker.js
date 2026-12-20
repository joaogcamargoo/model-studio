// The picker is a draft. Presets add their members to the same selection as individual blocks.
let pickedMaps=new Set(),pickerEntries=[],picked=new Set(),pickerGroup='statements',proposed=null;
let pickedOwners,ownerProject;
const pickerTabs=['statements','schedules','setup','analysis','methods','selected'];
const pickerMore=['focus','val','fpa','extras'];
const pickerLabels={
 en:{
  title:'Choose models & blocks',statements:'Statements',schedules:'Schedules',setup:'Setup & dashboard',analysis:'Analysis',selected:'Selected',
  focus:'Quick blocks',val:'Valuation',fpa:'FP&A',extras:'Other schedules',more:'More',section:'Block categories',
  search:'Search all blocks, models and checks',scope:'Selected scope',custom:'Custom block',cancel:'Cancel',apply:'Apply selection',
  presets:'Models & projects',previous:'Previous models',next:'Next models',done:'Selected',of:'of',block:'block',blocks:'blocks',task:'task',tasks:'tasks',
  core:'Core models',projects:'Common FP&A projects',fpaDcf:'Discounted Cash Flow (DCF) Model',
  approaches:'Valuation approaches',standalone:'Standalone models',methods:'Methods',comparison:'Compare methods',
  valStart:'Valuation approach or model',optional:'Optional methods',chooseMethods:'Select the methods to include in READ.md. You can add or remove them later.',
  start:'FP&A model or project',blank:'Blank canvas',blankNote:'Select individual blocks or a preset on the canvas.',
  view:'View checks',ref:'Reference',empty:'No matching blocks.',none:'Select a block to see what your agent will receive.',
  deselect:'Deselect',manual:'Custom',checks:'Additional checks',noChecks:'Checks appear here when a combination matches.',
  tip:'Try Discounted cash flow and Peer multiples together.',remove:'Deselected blocks and their notes will leave this project. You can undo the change.',
  confirm:n=>'Remove '+n+' checks with progress or notes? They will also leave READ.md.',removeChecks:'Remove checks',
  shortcut:'Three-statement model',shortcutNote:'Review the income statement, cash flow statement and balance sheet.',
  first:'Choose your first block',intro:'will include only the blocks you select and the extra checks they trigger.',add:'Models & blocks',notes:'Project notes',
  preview:'Preview READ.md',single:'Choose individual blocks or add a model.',unselect:'Click again to remove it.'
 },
 pt:{
  title:'Escolher modelos e blocos',statements:'Demonstrações',schedules:'Quadros',setup:'Configuração e painel',analysis:'Análises',selected:'Seleção',
  focus:'Blocos rápidos',val:'Valuation',fpa:'FP&A',extras:'Outros quadros',more:'Mais',section:'Categorias de blocos',
  search:'Buscar blocos, modelos e verificações',scope:'Escopo selecionado',custom:'Bloco personalizado',cancel:'Cancelar',apply:'Aplicar seleção',
  presets:'Modelos e projetos',previous:'Modelos anteriores',next:'Próximos modelos',done:'Selecionado',of:'de',block:'bloco',blocks:'blocos',task:'tarefa',tasks:'tarefas',
  core:'Modelos principais',projects:'Projetos comuns de FP&A',fpaDcf:'Fluxo de caixa descontado (FCD)',
  approaches:'Abordagens de valuation',standalone:'Modelos independentes',methods:'Métodos',comparison:'Comparar métodos',
  valStart:'Abordagem ou modelo de valuation',optional:'Métodos opcionais',chooseMethods:'Escolha os métodos para o READ.md. Você pode adicioná-los ou removê-los depois.',
  start:'Modelo ou projeto de FP&A',blank:'Tela em branco',blankNote:'Escolha blocos individuais ou um modelo na tela.',
  view:'Ver verificações',ref:'Referência',empty:'Nenhum bloco encontrado.',none:'Selecione um bloco para ver o que o agente receberá.',
  deselect:'Desmarcar',manual:'Personalizado',checks:'Verificações adicionais',noChecks:'As verificações aparecem aqui quando a combinação se aplica.',
  tip:'Experimente combinar fluxo de caixa descontado e múltiplos de empresas comparáveis.',remove:'Os blocos desmarcados e as anotações deles sairão do projeto. Você pode desfazer a alteração.',
  confirm:n=>'Remover '+n+' verificações com progresso ou anotações? Elas também sairão do READ.md.',removeChecks:'Remover verificações',
  shortcut:'Modelo de três demonstrações',shortcutNote:'Revise a DRE, o fluxo de caixa e o balanço patrimonial.',
  first:'Escolha o primeiro bloco',intro:'incluirá apenas os blocos que você selecionar e as verificações adicionais geradas pela seleção.',add:'Modelos e blocos',notes:'Notas do projeto',
  preview:'Visualizar READ.md',single:'Escolha blocos individuais ou adicione um modelo.',unselect:'Clique novamente para remover.'
 }
};
const pickerText=()=>pickerLabels[document.documentElement.lang.split('-')[0]]||pickerLabels.en;
const presetIcons={
 three:'layers',budgetForecast:'trend',scenarios:'fork',zbb:'sliders',
 aop:'target',pricing:'percent',capacity:'clock',allocation:'bars',automation:'data',liquidity:'money',
 income:'money',market:'compare',assetBased:'layers',deals:'fork',
 dcf:'money',lbo:'balance',credit:'percent',merger:'fork'
};
// Each section is one page on narrow screens. Both DCF buttons use the same pack.
const pickerSections={fpa:fpaSections,val:{approaches:Object.keys(valuationApproaches),standalone:['dcf','lbo','credit','merger']}};
const presetGroups=Object.keys(pickerSections);
const pickerPacks=modelPacks.filter(p=>presetGroups.includes(p.group));
const pickerPack=id=>pickerPacks.find(p=>p.id===id);
const presetName=(id,group)=>id==='dcf'&&group==='fpa'?pickerText().fpaDcf:pickerPack(id).title;
function presetField(group,value,methods){
 const t=pickerText();
 const field=group+'Preset';
 const groups=Object.entries(pickerSections[group]).map(([key,ids])=>
  `<optgroup label="${esc(t[key])}">${options(ids.map(id=>[id,presetName(id,group)]),value)}</optgroup>`
 ).join('');
 return `<label class="field" for="${field}">${esc(group==='val'?t.valStart:t.start)}
 <select id="${field}" aria-describedby="${field}Note">${options([['',t.blank]],value)}${groups}</select>
 <small id="${field}Note">${esc(pickerPack(value)?.description||t.blankNote)}</small></label>
 ${group==='val'?'<div id="valMethods">'+projectMethods(value,methods)+'</div>':''}`;
}
// Keep the chooser concise. The full deliverable and checks stay in the block.
const methodDescriptions={
 dcf:modelText('Discount projected free cash flows and terminal value.','Desconte os fluxos de caixa livres projetados e o valor terminal.'),
 MDdm:modelText('Use Gordon growth or discount dividends in stages.','Use o modelo de Gordon ou desconte os dividendos em etapas.'),
 MCapIncome:modelText('Apply a capitalization rate to normalized earnings or cash flow.','Aplique uma taxa de capitalização ao lucro ou fluxo de caixa normalizado.'),
 MRoyalty:modelText('Measure the royalties saved by owning the asset.','Calcule os royalties economizados por deter o ativo.'),
 MExcess:modelText('Isolate earnings after charges for supporting assets.','Isole os ganhos após os encargos dos ativos de apoio.'),
 MEva:modelText('Measure profit after the cost of invested capital.','Meça o lucro após o custo do capital investido.'),
 MTrading:modelText('Compare trading multiples from public peers.','Compare os múltiplos de empresas similares listadas em bolsa.'),
 MPrecedent:modelText('Compare prices paid in similar acquisitions.','Compare preços pagos em aquisições semelhantes.'),
 MNav:modelText('Reconcile carrying amounts to adjusted net assets.','Concilie os saldos contábeis com o patrimônio líquido ajustado.'),
 MReplace:modelText('Estimate the current cost to replace or reproduce assets.','Estime o custo atual de substituir ou reproduzir os ativos.'),
 MLiquidate:modelText('Estimate net proceeds under a wind-down scenario.','Estime os recursos líquidos em um cenário de liquidação.'),
 lbo:modelText('Test sponsor returns and the purchase price supported by financing.','Teste o retorno do investidor e o preço de aquisição viável com o financiamento.'),
 MOption:modelText('Assess contingent rights or staged investment choices.','Avalie direitos contingentes ou decisões de investimento em etapas.'),
 MField:modelText('Compare at least two compatible value ranges on a football field chart.','Compare pelo menos duas faixas de valor compatíveis no gráfico football field.')
};
// DCF and LBO reuse their complete schedules. Other methods are individual blocks.
function methodChoice(id,checked){
 const pack=pickerPack(id),block=modelIndex.get(id)?.block;
 const title=pack?.title||block.title,n=pack?.keys.length;
 return `<label class="method-choice">
 <input type="checkbox" data-method="${esc(id)}" ${checked?'checked':''} aria-label="${esc(title)}">
 <span class="stretch"><strong>${esc(title)}</strong>${n?' <small>· '+n+' '+pickerText().blocks+'</small>':''}
 <small class="method-description">${esc(methodDescriptions[id]||pack?.description||block.output)}</small></span></label>`;
}
function projectMethods(id,methods=[]){
 if(!valuationApproaches[id])return '';
 const t=pickerText();
 return `<fieldset class="project-methods"><legend>${t.optional}</legend><p class="hint">${t.chooseMethods}</p>
 <div>${[...valuationApproaches[id],'MField'].map(key=>methodChoice(key,methods.includes(key))).join('')}</div></fieldset>`;
}
function projectPreset(q,preset,selected=[]){
 const allowed=valuationApproaches[preset.id];
 const methods=allowed?selected.filter(id=>id==='MField'||allowed.includes(id)):[];
 const packs=[preset,...methods.map(pickerPack).filter(Boolean)];
 const keys=new Set([...packs.flatMap(p=>p.keys),...methods.filter(k=>!pickerPack(k))]);
 setBlocks(q,[...keys],packs.map(p=>p.id));
}
function pickedApproaches(){
 return pickedOwners.presets.filter(id=>valuationApproaches[id]).reverse();
}
function methodSelected(id){
 const pack=pickerPack(id);
 return pack?pickedOwners.presets.includes(id)&&pack.keys.every(k=>picked.has(k)):picked.has(id);
}
function listMethods(){
 const t=pickerText(),approaches=pickedApproaches();
 const choice=id=>methodChoice(id,methodSelected(id));
 const sections=approaches.length?approaches:pickerSections.val.approaches;
 const independent=pickerSections.val.approaches.filter(id=>!sections.includes(id)).flatMap(id=>valuationApproaches[id]).filter(methodSelected);
 return '<p class="hint">'+t.chooseMethods+'</p>'+sections.map(id=>
  '<h4 class="method-heading">'+esc(pickerPack(id).title)+'</h4>'+valuationApproaches[id].map(choice).join('')
 ).join('')+(independent.length?'<h4 class="method-heading">'+modelText('Other selected methods','Outros métodos selecionados')+'</h4>'+independent.map(choice).join(''):'')+
 '<h4 class="method-heading">'+t.comparison+'</h4>'+choice('MField');
}
function initPicked(p){
 ownerProject=p;
 pickedMaps=new Set();
 pickedOwners=selectionOwners(p);
 picked=new Set(p.stages.map(s=>selectionKey(s.id)));
}
function pickBlock(k,on){
 if(on){
  picked.add(k);
  if(!pickedOwners.manual.includes(k))pickedOwners.manual.push(k);
 }else{
  picked.delete(k);
  pickedOwners.manual=pickedOwners.manual.filter(x=>x!==k);
  pickedOwners.presets=pickedOwners.presets.filter(id=>pickerPack(id).keys.some(key=>picked.has(key)));
 }
}
function addPreset(id){
 const pack=pickerPack(id);
 if(!pack)return;
 if(!pickedOwners.presets.includes(id))pickedOwners.presets.push(id);
 if(modelMaps[id])pickedMaps.add(id);
 for(const key of pack.keys)picked.add(key);
 pickerGroup=valuationApproaches[id]?'methods':id==='three'?'statements':'selected';
}
// Preserve user-supplied links, including custom blocks that depend on other
// custom blocks. Catalog links between optional schedules exist only in scope.
function keepOwnedBlocks(){
 const keep=new Set([...pickedOwners.manual,...pickedOwners.presets.flatMap(id=>pickerPack(id).keys)]);
 const stages=new Map(ownerProject.stages.map(s=>[selectionKey(s.id),s]));
 for(const [key,s] of stages)if(!modelIndex.has(s.id)&&!pickerEntries.some(r=>r.key===key))keep.add(key);
 for(const key of keep){
  const s=stages.get(key);
  if(!s||!picked.has(key))continue;
  const defaults=modelIndex.get(s.id)?.block.inputs||[];
  for(const input of s.inputs)if(!defaults.includes(input))keep.add(selectionKey(input));
 }
 picked=new Set([...picked].filter(k=>keep.has(k)));
}
function togglePreset(id){
 const pack=pickerPack(id);
 if(!pack)return;
 if(!pickedOwners.presets.includes(id)||!pack.keys.every(k=>picked.has(k))){addPreset(id);return}
 pickedOwners.presets=pickedOwners.presets.filter(x=>x!==id);
 keepOwnedBlocks();
 pickedMaps.delete(id);
 if(!picked.size)pickerGroup='statements';
}
function renderPresetGroup(group){
 const t=pickerText();
 function button(id){
  const name=presetName(id,group);
  return `<button class="pick-preset" type="button" data-pack="${esc(id)}" aria-label="${esc(name)}">
   ${icon(presetIcons[id]||'block')}
   <strong class="stretch">${esc(name)}</strong><small class="preset-status"></small>
   <span class="preset-mark"></span>
  </button>`;
 }
 const sections=Object.entries(pickerSections[group]).map(([key,ids])=>`
  <div class="preset-section" data-section="${key}">
   ${key===group?'':'<h4 class="preset-subtitle">'+esc(t[key])+'</h4>'}
   <div class="preset-grid">${ids.map(button).join('')}</div>
  </div>`).join('');
 return `<section class="preset-group" data-collection="${group}" aria-label="${esc(t[group])}">
 <h3 class="preset-group-title">${esc(t[group])}</h3>${sections}</section>`;
}
function refreshPresets(){
 const t=pickerText();
 $('pickPresets').querySelectorAll('.pick-preset').forEach(button=>{
  const {keys,description}=pickerPack(button.dataset.pack);
  const n=keys.length,total=keys.filter(k=>picked.has(k)).length;
  const complete=total===n&&pickedOwners.presets.includes(button.dataset.pack),covered=total===n&&!complete;
  button.classList.toggle('complete',complete);
  const note=covered?modelText('Blocks already included. Click to keep this preset independently.','Blocos já incluídos. Clique para manter este modelo de forma independente.'):(complete?t.done+' · ':total?total+' '+t.of+' ':'')+n+' '+(n===1?t.block:t.blocks);
  button.querySelector('.preset-status').textContent=covered?modelText('Included','Incluído'):total&&!complete?total+'/'+n:n;
  button.querySelector('.preset-mark').innerHTML=icon(complete?'check':'plus');
  button.title=note+'. '+(complete?(t.unselect||'')+' ':'')+description;
  button.setAttribute('aria-pressed',String(complete));
  button.setAttribute('aria-description',button.title);
 });
}
function openPicker(packID=''){
 const t=pickerText();
 initPicked(P);pickerEntries=blockLibrary();
 for(const row of pickerEntries){
  const existing=stage(row.block.id);
  if(existing)row.block=existing;
 }
 pickerGroup=pickedApproaches().length?'methods':'statements';
 if(packID)addPreset(packID);
 const tabButton=key=>btn('blockGroup:'+key,t[key],'','sub');
 modal('blocks',t.title,P.name,
 `<div class="pick-layout">
 <div class="preset-panel" role="group" aria-label="${t.presets}">
 <div class="split preset-title">
 <div class="preset-groups">${presetGroups.map(g=>`<button type="button" data-model-group="${g}">${esc(t[g])}</button>`).join('')}</div>
 <small class="preset-unit">${t.blocks}</small>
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
 const initial=pickerPack(packID||pickedApproaches()[0])||exactModel(P.stages);
 let group=presetGroups.includes(initial?.group)?initial.group:initial?.wf||P.wf||'fpa',page=0;
 const rail=$('pickPresets'),tabs=$('dialogbody').querySelectorAll('[data-model-group]');
 const pageFor=(g,id)=>Object.values(pickerSections[g]).findIndex(ids=>ids.includes(id));
 const activeRail=()=>rail.querySelector('[data-collection="'+group+'"]');
 function revealModel(id){
  if(rail.scrollHeight<=rail.clientHeight)return;
  const section=activeRail(),button=id&&section.querySelector('[data-pack="'+id+'"]');
  if(button)button.scrollIntoView({block:'nearest'});
  else rail.scrollTop+=section.getBoundingClientRect().top-rail.getBoundingClientRect().top;
 }
 function showModelPage(nextGroup,nextPage=0){
  group=nextGroup;page=nextPage;
  const pages=Object.keys(pickerSections[group]).length;
  for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.modelGroup===group));
  for(const section of rail.querySelectorAll('.preset-group')){
   section.classList.toggle('off-group',section.dataset.collection!==group);
   section.querySelectorAll('.preset-section').forEach((part,i)=>part.classList.toggle('off-page',i!==page));
  }
  $('modelPage').textContent=(page+1)+' / '+pages;
  $('prevModels').disabled=page===0;
  $('nextModels').disabled=page>=pages-1;
 }
 showModelPage(group,Math.max(0,pageFor(group,initial?.id)));
 for(const tab of tabs)tab.onclick=event=>{
  showModelPage(tab.dataset.modelGroup);
  revealModel();
  if(!event.detail)activeRail().querySelector('[data-pack]').focus({preventScroll:true});
 };
 $('prevModels').onclick=()=>showModelPage(group,page-1);
 $('nextModels').onclick=()=>showModelPage(group,page+1);
 $('findBlock').addEventListener('input',()=>{
  const q=searchable(val('findBlock'));
  const match=q&&pickerPacks.find(p=>searchable([p.id,p.title,presetName(p.id,'fpa')].join(' ')).includes(q));
  if(match){
   const g=pageFor(group,match.id)!==-1?group:match.group;
   showModelPage(g,pageFor(g,match.id));
   revealModel(match.id);
  }
  listBlocks();
 });
 function followPreset(button){
  const g=button.closest('[data-collection]').dataset.collection;
  showModelPage(g,pageFor(g,button.dataset.pack));
 }
 rail.addEventListener('focusin',e=>{
  if(e.target.dataset.pack)followPreset(e.target);
 });
 rail.addEventListener('click',e=>{
  const button=e.target.closest('[data-pack]');
  if(!button)return;
  followPreset(button);
  togglePreset(button.dataset.pack);
  $('findBlock').value='';listBlocks();previewSelection();
 });
 $('blockList').addEventListener('change',e=>{
  const method=e.target.dataset.method;
  if(method){
   if(pickerPack(method)){
    if(e.target.checked!==methodSelected(method))togglePreset(method);
   }
   else pickBlock(method,e.target.checked);
   pickerGroup='methods';
   // A shared input restored by this choice can complete another method.
   // Keep the same focused checkbox unless its independent row is retired.
   const scopes=pickedApproaches();
   if(!e.target.checked&&method!=='MField'&&scopes.length&&!scopes.some(id=>valuationApproaches[id].includes(method)))listBlocks();
   previewSelection();
   return;
  }
  if(!e.target.dataset.block)return;
  const k=e.target.dataset.block;
  pickBlock(k,e.target.checked);
  if(pickerGroup==='selected'&&!val('findBlock'))listBlocks();
  previewSelection();
 });
 $('dialogbody').addEventListener('click',e=>{
  if(!e.target.closest('#pickerMore'))$('pickerMore').open=false;
 });
 listBlocks();previewSelection();revealModel(initial?.id);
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
 if(!q&&pickerGroup==='methods'){
  $('blockList').innerHTML=listMethods();
  $('blockList').scrollTop=0;
  return;
 }
 const rows=pickerEntries.filter(row=>{
  if(!q)return pickerGroup==='selected'?picked.has(row.key):row.group===pickerGroup;
  const s=row.block;
  const packs=pickerPacks.filter(p=>p.keys.includes(row.key)).flatMap(p=>[p.id,p.title,presetName(p.id,'fpa')]);
  for(const [id,methods] of Object.entries(valuationApproaches))if(methods.includes(row.key))packs.push(pickerPack(id).title);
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
 const p=setBlocks(copy(P),[...picked],pickedMaps,pickedOwners);proposed=p;
 refreshPresets();
 for(const input of $('blockList').querySelectorAll('[data-method]'))input.checked=methodSelected(input.dataset.method);
 const extra=activeChecks(p);
 const rows=p.stages.map(s=>{
  const entry=pickerEntries.find(e=>e.block.id===s.id);
  const shared=entry&&pickedOwners.presets.some(id=>pickerPack(id).keys.includes(entry.key));
  const keep=shared&&pickedOwners.manual.includes(entry.key);
  const pin=shared?btn('keepBlock:'+entry.key,keep?modelText('Kept','Mantido'):modelText('Keep','Manter'),'','light',keep?modelText('Keep only while a preset uses this block','Manter apenas enquanto um modelo usar este bloco'):modelText('Keep this block when removing presets','Manter este bloco ao remover modelos')):'';
  return `<div class="picked-item"><span class="stretch">${esc(s.title)}</span>${pin}${entry?ico('unpick:'+entry.key,'close',t.deselect+' '+s.title):'<small>'+t.manual+'</small>'}</div>`;
 });
 const count=allTasks(p).length;
 const scope=$('scopeLive'),brief=scope.querySelector('.pick-brief'),preview=brief.querySelector('pre');
 scope.querySelector('.scope-total').textContent=`${rows.length} ${rows.length===1?t.block:t.blocks} · ${count} ${count===1?t.task:t.tasks}`;
 // Keep the disclosure and its reading position while the draft changes.
 brief.hidden=!rows.length;
 const position=preview.scrollTop;
 preview.textContent=rows.length?revisionText(p):'';
 preview.scrollTop=position;
 $('pickSummary').innerHTML=`${connectionWarning(p)}${rows.length?`<div class="picked-list">${rows.join('')}</div>`:'<p class="hint">'+t.none+'</p>'}
 <div class="pick-rules"><strong>${t.checks}${extra.length?' · '+extra.length:''}</strong>
 ${extra.map(r=>`<p><small>${esc(r.reason)}</small>${esc(scopedTask(p,r).title)}</p>`).join('')||'<p class="hint">'+t.noChecks+'</p>'}</div>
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

