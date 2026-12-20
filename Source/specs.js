const specs={
 model:['Starting model',{
  'Unconfirmed':'Confirm whether the source contains an existing model before starting.',
  'No model yet':'Design a new workbook from the available financial evidence.',
  'Blank template':'Map required inputs and formulas to the empty template. Preserve its structure.',
  'Partly filled':'Inventory populated, missing and provisional entries. Preserve the original.',
  'Filled model':'Identify the existing assumptions, inputs, formulas and outputs. Preserve the baseline.'
 }],
 calculations:['Agent calculations',{
  'Planning only':'Do not calculate, recompute or fill numeric results. Prepare the structure, input requests and test plan. Leave numerical checks open.',
  'Verify only':'Independently recalculate checks from available evidence and report variances. Do not populate a model.',
  'Calculate and build':'Calculate supported values and document formulas, inputs, dates, units and checks. Work in a separate output. Leave unsupported facts open. Use only permitted forecast estimates.'
 }],
 platform:['Build in',{
  'Undecided':'Confirm the delivery platform before creating a workbook.',
  'Excel':'Use an Excel-compatible workbook and test formulas in the target version.',
  'Google Sheets':'Use Sheets-compatible formulas. Check locale, separators and time zone before delivery.',
  'Numbers':'Check formulas and formatting in Apple Numbers.',
  'Python':'Keep data inputs separate from computations. Provide a reproducible run and output tables.',
  'Other':'Use the platform in the delivery instructions.'
 }],
 orientation:['Layout',{
  'Undecided':'Confirm the period axis and schedule layout.',
  'Horizontal':'Put periods across columns from left to right and line items down rows.',
  'Vertical':'Put periods down rows and measures across columns.',
  'Hybrid':'Use vertical source tables and a horizontal reporting timeline.'
 }],
 method:['Forecast method',{
  'Undecided':'Confirm the forecasting method and available evidence.',
  'Bottom-up':'Start from units, prices, capacity and costs. Aggregate to company totals and check demand.',
  'Top-down':'Start from market size, growth and attainable share. Translate totals into operating requirements.',
  'Hybrid':'Build from operating drivers and reconcile to an independent market estimate.'
 }],
 direction:['Build sequence',{
  'Undecided':'Confirm how to organize the workbook sections.',
  'Top to bottom':'Place the decision summary first and work down through its supporting schedules.',
  'Bottom to top':'Start with detailed schedules and connect their outputs upward into the summary.'
 }],
 outputAction:['Output action',{
  'Unspecified':'',
  'Create new model':'Use the output location for the proposed new model. Keep all financial sources unchanged.',
  'Update existing model':'The starting workbook is the update target. Treat delivery instructions as the scope of the requested changes.'
 }]
};
const instructionsFor=p=>Object.entries(specs).map(([key,[,rules]])=>{
 if(key==='calculations'&&p.calculations==='Calculate and build'&&hasAction(p))return dataDirections.build;
 if(key==='model'&&isUpdate(p)&&p.model==='No model yet')return '';
 if(key==='model'&&isUpdate(p)&&p.model==='Partly filled')return dataDirections.partial;
 return rules[p[key]]??Object.values(rules)[0];
});
const defaults=()=>Object.fromEntries(Object.entries(specs).map(([k,[,rules]])=>[k,Object.keys(rules)[0]]));
const designKeys=[...Object.keys(specs),'destination','modelFile','source'];
function maestroField(values,editor){
 const build=values.calculations==='Calculate and build';
 const count=editor?values.stages.length:0;
 const label=count===1?modelText('1 block','1 bloco'):modelText(count+' blocks',count+' blocos');
 return `<label class="maestro-option"${build?'':' hidden'}>
  <input type="checkbox" id="maestro" aria-labelledby="maestroLabel" aria-describedby="maestroHelp"${build?'':' disabled'}${build&&values.maestro===true?' checked':''}>
  <span><strong id="maestroLabel">${modelText('One specialist per block','Um especialista por bloco')}</strong>${count?'<small>'+label+'</small>':''}</span>
  <small id="maestroHelp">${modelText('The session receiving your prompt acts as Maestro. Each specialist waits for all prerequisite blocks to finish and for the Maestro to verify their outputs.','A sessão que recebe seu prompt atua como Maestro. Cada especialista só começa quando todos os blocos necessários terminam e o Maestro confere os resultados.')}</small>
 </label>`;
}
function readMaestro(){
 return val('calculations')==='Calculate and build'&&!!$('maestro')?.checked;
}
function setupFields(values,editor=false){
 const list=Object.entries(specs).filter(([key])=>key!=='outputAction').map(([key,[label,rules]])=>{
  const v=values[key]||Object.keys(rules)[0];
  const caption=key==='orientation'?modelText('Period axis','Eixo dos períodos'):label;
  return `<label class="field">${caption}<select id="${key}" data-spec="${key}">${options(Object.keys(rules).map(x=>[x,x]),v)}</select><small id="explain-${key}">${esc(rules[v])}</small></label>`;
 });
 return '<div class="specgrid">'+list.slice(0,2).join('')+'</div>'+maestroField(values,editor)+referenceFields(values.designReference)+sourceFields(values,editor)+
  '<div class="specgrid">'+list.slice(2).join('')+'</div>'+ruleInputs(values,editor);
}
function inventoryView(items){
 return items.length?`<details><summary>Source inventory · ${items.length} items</summary><p class="prose">${esc(items.join('\n'))}</p></details>${btn('clearInventory','Clear inventory','','light')}`:'';
}
let sourceDraft=[];
function readDesign(){
 return {...readSources(),maestro:readMaestro(),designReference:readReference(),customRules:copy(draftRules),topics:selectedTopics(),...Object.fromEntries(designKeys.map(k=>[k,flat(val(k))])),inventory:[...sourceDraft]};
}
function briefControls(p){
 const specialists=p.maestro&&p.calculations==='Calculate and build'&&modelText('One specialist per block','Um especialista por bloco');
 return [p.model,p.calculations,specialists,hasAction(p)&&p.outputAction,p.dataSources,p.platform,p.orientation,p.method,p.direction].filter(x=>x&&x!=='Undecided'&&x!=='Unconfirmed').map(esc).join(' · ');
}
function refreshForm(added){
 const offset=$('dialogbody')?.scrollTop||0;
 const draft={...readDesign(),name:val('name'),...added};
 if(popup==='new'){
  const next={...newInfo,chosen:(newInfo.suggest||[]).filter(i=>$('extra-'+i)?.checked),draft,name:draft.name||added.proposedName,keep:!!$('keep')?.checked};
  newProject(next,val('wf'));
 }else if(popup==='profile'){
  for(const k of ['date','currency','decision','owner','context','agent','agentModel'])draft[k]=val(k);
  profile({...P,...draft});
 }
 const details=$('workspace')?.closest('details');
 if(details)details.open=true;
 if($('dialogbody'))$('dialogbody').scrollTop=offset;
}
globalThis.document?.addEventListener('change',e=>{
 const k=e.target.dataset.spec;
 if(k&&k!=='outputAction')$('explain-'+k).textContent=specs[k][1][e.target.value];
 if(k==='calculations'){
  const toggle=$('maestro');
  toggle.disabled=toggle.parentElement.hidden=e.target.value!=='Calculate and build';
  if(toggle.disabled)toggle.checked=false;
 }
});

// Each selected topic contributes a task. Combinations contribute additional tasks.
// IDs belong to the rule, independent of the order or name of the stage.
