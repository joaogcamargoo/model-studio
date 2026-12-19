// A blank design contains exactly the chosen stages. Library dependencies are
// intersected with that set. No dependency ever pulls in another stage.
const allTopics={...topics.val,...topics.fpa};
const topicAliases={dcf:['V7'],peers:['V9'],deal:['V10'],leases:['K4'],capacity:['F5','K0'],plans:['F5','K1'],forecast:['F12'],stress:['F11']};
const shortOutputs={
 dcf:'A discounted value with a documented cash flow, discount rate and terminal assumption.',
 peers:'A peer table with comparable dates, accounting treatment and multiples.',
 deal:'An offer breakdown showing the interest acquired and any adjustments.',
 leases:'A consistent treatment of rent, financing obligations and reinvestment.',
 capacity:'A schedule of usable resources, peak demand and operating constraints.',
 plans:'An inventory of plan economics and service commitments.',
 forecast:'A dated forecast baseline, horizon and owner.',
 stress:'A defined downside scenario with a liquidity trigger and an action owner.'
};
function blankProject(wf,name){
 const p=fresh(wf,name||'Untitled model');
 p.stages=[];p.blank=true;
 return p;
}
// Picker keys differ from stage IDs for quick blocks (notably dcf / Bdcf).
const selectionPacks=new Map(modelPacks.filter(m=>['fpa','val'].includes(m.group)).map(m=>[m.id,m]));
function selectionKey(id){
 return modelIndex.get(id)?.key||(id.startsWith('B')&&Object.hasOwn(allTopics,id.slice(1))?id.slice(1):id);
}
function selectionOwners(p,owners=p.owners){
 const keys=new Set(p.stages.map(s=>selectionKey(s.id)));
 const presets=[...selectionPacks.keys()].filter(id=>owners?.presets.includes(id)&&selectionPacks.get(id).keys.some(k=>keys.has(k)));
 // Old briefs have no record of the user's intent. Never infer a removable
 // preset from a coincidental collection of blocks.
 const manual=[...keys].filter(k=>owners?owners.manual.includes(k):true).sort();
 return {presets,manual};
}
function keepEditedBlock(p,s){
 if(!p.blank||!p.owners||!s)return;
 const key=selectionKey(s.id);
 if(!p.owners.manual.includes(key))p.owners.manual.push(key);
}
function readOwners(raw){
 const value=JSON.parse(raw);
 const valid=list=>Array.isArray(list)&&list.every(x=>typeof x==='string'&&/^[a-zA-Z][\w-]*$/.test(x))&&new Set(list).size===list.length;
 if(!valid(value?.presets)||!valid(value.manual)||!value.presets.every(id=>selectionPacks.has(id)))throw Error(modelText('Invalid preset selection.','Seleção de modelos inválida.'));
 return {presets:value.presets,manual:value.manual};
}
// Order validation only sees existing edges. Compare the actual diagram with
// the catalog separately so a deliberate unlink is preserved and made visible.
function disconnectedInputs(p){
 if(!p.blank)return [];
 const ids=new Set(p.stages.map(s=>s.id)),issues=[];
 for(const s of p.stages){
  for(const input of modelIndex.get(s.id)?.block.inputs||[]){
   if(ids.has(input)&&!s.inputs.includes(input))issues.push({from:input,to:s.id});
  }
 }
 // A partial preset can still depend on a removed block. A standalone
 // statement or a custom scope never implicitly selects the rest of a pack.
 const selected=id=>p.owners?.presets.includes(id);
 function missing(from,to){
  if(!ids.has(from)&&ids.has(to)&&!issues.some(g=>g.from===from&&g.to===to))issues.push({from,to,absent:true});
 }
 if(selected('three')||selected('dcf')){
  missing('MIs','MCf');missing('MIs','MBs');missing('MCf','MBs');
 }
 if(selected('budgetForecast')){
  missing('MActuals','MForecast');missing('MForecast','MIs');missing('MBudget','MIs');
  missing('MForecast','MFcf');missing('MForecast','MPlanCycle');
 }
 if(selected('dcf')||ids.has('MForecast')){
  missing('MFcf','Bdcf');missing('MDiscount','Bdcf');
 }
 if(hasValuationBlocks(p.stages)){
  for(const [key,chain] of Object.entries(valuationChains)){
   if(!selectedValuationMethod(p,ids,key))continue;
   const pack=valuationPacks.find(pack=>valuationApproaches[pack.id].includes(key));
   if(!selected(key)&&!ids.has(pack.basis)&&!ids.has('MField'))continue;
   for(const to of chain){
    for(const from of modelIndex.get(to).block.inputs)if(chain.includes(from))missing(from,to);
   }
   missing(valuationResult(key),'MField');
  }
 }
 return issues;
}
function blockLibrary(){
 const catalog=copy(modelingRows);
 for(const [wf,labels] of Object.entries(topics)){
  for(const [key,title] of Object.entries(labels)){
   if(key==='dcf')continue;
   catalog.push({key,group:'focus',wf,block:{id:'B'+key,title,output:shortOutputs[key],inputs:[],tasks:[]}});
  }
 }
 for(const wf of ['val','fpa']){
  for(const block of fresh(wf,'Template').stages)catalog.push({key:block.id,group:wf,wf,block});
 }
 REF.extras.forEach(([title,output,...tasks],i)=>{
  const block=custom(title,output,[],tasks);
  block.id='K'+i;block.tasks.forEach((t,j)=>t.id=block.id+'.'+(j+1));
  catalog.push({key:block.id,group:'extras',block});
 });
 return catalog;
}
function blockTopics(stages){
 return stages.map(s=>s.id.startsWith('B')?s.id.slice(1):'').filter(key=>Object.hasOwn(allTopics,key));
}
function selectionMatches(p,subset){
 const stages=p.stages||[];
 if(!stages.length)return [];
 const ids=new Set(stages.map(s=>s.id));
 const formats=new Set(dataChoice(p));
 const selected=key=>ids.has('B'+key)?'B'+key:topicAliases[key]?.find(n=>ids.has(n));
 const rows=[];
 const customRules=p.customRules||[];
 const included=new Set(customRules.map(r=>r.id));
 for(const entry of subset||[...checkRules,...modelRules.filter(r=>!included.has(r.id)),...customRules]){
  const rule=entry.id.startsWith('R.REF')?matchReference(entry,p,ids):entry;
  if(!rule)continue;
  const needs=rule.needs||[],conditions=Object.entries(rule.when||{}),custom=rule.id.startsWith('R.C');
  if(!conditions.every(([k,v])=>p[k]===v))continue;
  if(rule.requiredFields?.some(k=>!flat(p[k])))continue;
  if(custom&&!ids.has(rule.to[0]))continue;
  if(rule.blocks?.some(k=>!ids.has(k))||rule.sources?.some(k=>!formats.has(k)))continue;
  const sources=needs.map(selected);
  if(sources.some(id=>!id))continue;
  // A full stage already has its own checklist. Trigger its cross-block checks
  // only when it has a distinct partner, never on a single implicit alias.
  if(!custom&&needs.length===1&&!ids.has('B'+needs[0]))continue;
  if(!custom&&needs.length>1&&new Set(sources).size!==needs.length)continue;
  const triggers=[...sources,...(rule.blocks||[])];
  const partners=stages.filter(s=>triggers.includes(s.id));
  const target=(custom||rule.blocks?.length)?rule.to[0]:partners.at(-1)?.id||rule.to.find(k=>ids.has(k))||stages[0].id;
  const settings=isSetupRule(rule)?setupConditions(rule):conditions.map(([,v])=>v);
  const reason=[...settings,...sourceConditions(rule),...triggers.map(id=>flat(stages.find(s=>s.id===id).title))].join(' + ');
  rows.push({...mappedCheck(rule,stages),target,reason,triggerIds:triggers});
 }
 return rows;
}
function syncSelection(p){
 const ids=new Set(p.stages.map(s=>s.id));
 p.topics=blockTopics(p.stages);
 if(p.owners)p.owners=selectionOwners(p);
 for(const s of p.stages)s.inputs=s.inputs.filter(id=>ids.has(id));
 if(p.layout){
  for(const key of Object.keys(p.layout))if(!ids.has(key)&&key!=='folder'&&!(key==='memo'&&p.context))delete p.layout[key];
  if(!Object.keys(p.layout).length)delete p.layout;
 }
 applyRules(p);
}
function setBlocks(p,keys,maps=[],owners=null){
 if(!owners){
  owners=selectionOwners(p);
  for(const id of maps)if(selectionPacks.has(id)&&!owners.presets.includes(id))owners.presets.push(id);
  const covered=new Set(owners.presets.flatMap(id=>selectionPacks.get(id).keys));
  for(const k of keys)if(!covered.has(k)&&!owners.manual.includes(k))owners.manual.push(k);
 }
 const entries=blockLibrary(),catalog=new Map(entries.map(r=>[r.key,r.block]));
 const known=new Set(entries.map(r=>r.block.id));
 const requested=new Set(keys.map(k=>{
  if(!catalog.has(k)&&!p.stages.some(s=>s.id===k))throw Error('Unknown block '+k);
  return catalog.get(k)?.id||k;
 }));
 const keep=p.stages.filter(s=>requested.has(s.id)||!known.has(s.id));
 const existing=new Set(keep.map(s=>s.id)),retainedTasks=new Set(keep.flatMap(s=>s.tasks.map(t=>t.id)));
 const added=entries.filter(r=>requested.has(r.block.id)&&!existing.has(r.block.id)).map(r=>r.block);
 for(const s of added){
  s.tasks=s.tasks.filter(t=>!retainedTasks.has(t.id));
  s.inputs=s.inputs.filter(id=>requested.has(id));
 }
 const next=[...keep,...added];
 // The first model on an empty canvas sets the reference library. Existing projects keep theirs.
 if(!p.stages.length&&!p.customRules.length){
  const preset=exactModel(next);
  if(preset)p.wf=preset.wf||(preset.group==='val'?'val':'fpa');
  else if(hasValuationBlocks(next)&&owners.presets.every(id=>selectionPacks.get(id)?.group==='val'))p.wf='val';
 }
 for(const pack of maps)for(const s of next)includeMap(s,pack);
 // Propose links only when at least one endpoint is new. A user-removed
 // connection between retained stages must remain removed.
 const newIDs=new Set(added.map(s=>s.id));
 // Remove every obsolete edge before testing new ones. A stale dependency
 // on a later stage would otherwise make every earlier link fail the sort.
 for(const s of keep)s.inputs=s.inputs.filter(id=>requested.has(id)||existing.has(id));
 for(const s of keep){
  for(const dep of catalog.get(selectionKey(s.id))?.inputs||[]){
   if(!newIDs.has(dep))continue;
   s.inputs.push(dep);
   try{topological({stages:next.slice()})}catch{s.inputs.pop()}
  }
 }
 p.blank=true;p.stages=next;p.owners=selectionOwners(p,owners);
 if(added.length)topological(p);
 syncSelection(p);
 return p;
}

