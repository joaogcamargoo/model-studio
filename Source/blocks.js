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
  rows.push({...mappedCheck(rule,stages),target,reason});
 }
 return rows;
}
function syncSelection(p){
 const ids=new Set(p.stages.map(s=>s.id));
 p.topics=blockTopics(p.stages);
 for(const s of p.stages)s.inputs=s.inputs.filter(id=>ids.has(id));
 if(p.layout){
  for(const key of Object.keys(p.layout))if(!ids.has(key)&&key!=='folder'&&!(key==='memo'&&p.context))delete p.layout[key];
  if(!Object.keys(p.layout).length)delete p.layout;
 }
 applyRules(p);
}
function setBlocks(p,keys,maps=[]){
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
 }
 for(const pack of maps)for(const s of next)includeMap(s,pack);
 // Propose links only when at least one endpoint is new. A user-removed
 // connection between retained stages must remain removed.
 const newIDs=new Set(added.map(s=>s.id));
 for(const s of keep){
  s.inputs=s.inputs.filter(id=>requested.has(id)||existing.has(id));
  for(const dep of catalog.get(s.id)?.inputs||[]){
   if(!newIDs.has(dep))continue;
   s.inputs.push(dep);
   try{topological({stages:next.slice()})}catch{s.inputs.pop()}
  }
 }
 p.blank=true;p.stages=next;
 if(added.length)topological(p);
 syncSelection(p);
 return p;
}

