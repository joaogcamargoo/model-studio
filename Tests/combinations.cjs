'use strict';
const assert=require('node:assert/strict');
const {modelIndex,modelRules,blankProject,blockLibrary,setBlocks,copy,markdown,parseMarkdown,packDesign,unpackDesign,validateRules}=require('../Source/build.cjs')();
// Curated checks are written with ★ (see essentialChecks in Source/rules.js).
const essential=new Set([...require('node:fs').readFileSync(require('node:path').join(__dirname,'../Source/rules.js'),'utf8').match(/const essentialChecks=new Set\(\[([^\]]*)\]\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]));

const signature=ids=>[...ids].sort().join(' ');
const pairs=new Set(modelRules.map(r=>signature(r.blocks)));
assert.equal(pairs.size,modelRules.length,'Repeated combination in the model library');
// The minimal-trigger loop below also exercises removal of MData from each pair.
const partners=[...modelIndex.keys()].filter(id=>id!=='MData');
assert(partners.length>=60,'Incomplete model library');
for(const id of partners)assert(pairs.has(signature(['MData',id])),'Missing source check for '+id);
let dependencies=0;
for(const {block} of modelIndex.values()){
 for(const input of block.inputs){
  assert(pairs.has(signature([input,block.id])),'Missing check for '+input+' and '+block.id);
  dependencies++;
 }
}

// Derive the expected checks directly from the catalog, independent of the matching engine.
function verifyExport(p,ids,marked=null,custom=[]){
 const md=markdown(p);
 if(ids.length){
  const version=ids.includes('MData')?4:3;
  assert(md.includes('<!-- Library '+p.wf+' v'+version+' -->'),'Wrong library version for '+ids.join(', '));
 }
 const expected=[...modelRules,...custom].filter(rule=>rule.blocks.every(id=>ids.includes(id)));
 const sections=md.split('\n\n').filter(s=>/^- \[.\] \*\*R\.C/.test(s));
 assert.equal(sections.length,expected.length,'Unexpected checks for '+ids.join(', '));
 const byId=new Map(sections.map(s=>[s.split('**')[1],s.trimEnd()]));
 for(const rule of expected){
  const reason=rule.blocks.map(id=>modelIndex.get(id).block.title).join(' + ');
  const done=marked===rule.id;
  const text=[
   '- ['+(done?'x':' ')+'] **'+rule.id+'** '+(essential.has(rule.id)?'★ ':'')+'[Validate] '+rule.title,
   '  - Trigger: '+reason,
   '  - Check: '+rule.detail,
   '  - Note:'+(done?' proof-'+rule.id+'-end':'')
  ].join('\n');
  assert.equal(byId.get(rule.id),text,rule.id+' in '+ids.join(', '));
 }
 return md;
}

let removed=0,reversed=0;
for(const rule of modelRules){
 assert.match(rule.id,/^R\.CFI[A-Z0-9]+$/);
 const keys=rule.blocks.map(id=>modelIndex.get(id).key);
 const p=setBlocks(blankProject('fpa'),keys);
 const destination=p.stages.find(s=>s.id===rule.to[0]);
 const check=destination?.tasks.find(t=>t.id===rule.id);
 assert(check,rule.id+' missing from '+rule.to[0]);
 check.status='x';
 check.note='proof-'+rule.id+'-end';
 const md=verifyExport(p,rule.blocks,rule.id);
 assert.equal(markdown(parseMarkdown(md)),md,rule.id+' progress round trip');
 for(const key of keys){
  const smaller=setBlocks(copy(p),keys.filter(k=>k!==key));
  const ids=rule.blocks.filter(id=>modelIndex.get(id).key!==key);
  const text=verifyExport(smaller,ids);
  assert(!text.includes('**'+rule.id+'**')&&!text.includes(check.note),rule.id+' persisted without '+key);
  removed++;
 }
 if(keys.length>=3){
  // Drop all prerequisites, then add them one by one around a different block.
  const other=[...modelIndex.keys()].find(id=>!rule.blocks.includes(id));
  const ids=[other];
  setBlocks(p,[modelIndex.get(other).key]);
  for(const id of [...rule.blocks].reverse()){
   ids.push(id);
   setBlocks(p,ids.map(k=>modelIndex.get(k).key));
   const text=verifyExport(p,ids);
   assert.equal(text.includes('**'+rule.id+'**'),ids.length===keys.length+1,rule.id+' must activate only after its last input');
   assert(!text.includes(check.note),rule.id+' restored stale evidence');
  }
  reversed++;
 }
}

// Built-ins serialized for compatibility must leave room for a project-defined rule.
const local={id:'R.CLOCALAPPROVAL',to:['MCf'],blocks:['MIs','MCf'],needs:[],when:{},
 title:'Check the approval log',detail:'Identify the reviewer and the approval date.'};
const limit=Array.from({length:150},(_,n)=>({...local,id:local.id+n}));
assert.doesNotThrow(()=>validateRules([...modelRules,...limit],'fpa'));
assert.throws(()=>validateRules([...limit,local],'fpa'),/Invalid project rule/);
assert.throws(()=>validateRules([...limit,{...modelRules[0],title:'Altered'}],'fpa'),/Invalid project rule/);

// Only newly introduced checks should be added when upgrading a pre-v2 project.
const old=setBlocks(blankProject('fpa'),['MWC','MCf','MFcf']);
const legacyTask=old.stages.find(s=>s.id==='MCf').tasks.find(t=>t.id==='R.CFIWORKCASH');
Object.assign(legacyTask,{title:'Edited review',note:'Working capital reconciled',status:'x'});
const flow=old.stages.find(s=>s.id==='MFcf');
flow.tasks=flow.tasks.filter(t=>!t.id.startsWith('R.'));
const edited=markdown(old);
assert.equal(markdown(parseMarkdown(edited)),edited,'Keep explicit removals in current briefs');
assert.match(edited,/<!-- Library fpa v3 -->/);
const upgraded=parseMarkdown(edited.replace(' v3 -->',' -->'));
const tasks=upgraded.stages.flatMap(s=>s.tasks);
assert.deepEqual(tasks.find(t=>t.id===legacyTask.id),legacyTask);
for(const id of ['R.CFIFCFWC','R.CFIFCFCASH','R.CFIFCFWCCASH']){
 const checks=tasks.filter(t=>t.id===id);
 assert.equal(checks.length,1,id);
 assert.equal(checks[0].status,' ');
 assert.equal(checks[0].note,'');
}
assert.equal(markdown(parseMarkdown(markdown(upgraded))),markdown(upgraded));

// Simulate an older brief that never had these checks and has one deliberate deletion.
const newChecks={
 'R.CFIMARGINPROOF':['MIs','MRevenue','MCosts'],
 'R.CFIASSETCASH':['MIs','MDep','MAssets','MCf']
};
const prior=setBlocks(blankProject('val'),[...new Set(Object.values(newChecks).flat())]);
const priorTasks=prior.stages.flatMap(s=>s.tasks);
const removedV2='R.CFISALESDEP';
assert(priorTasks.some(t=>t.id===removedV2));
Object.assign(priorTasks.find(t=>t.id==='R.CFISALESASSETS'),{
 title:'Edited v2 check',detail:'Keep the original scope.',status:'x',note:'Reviewed in v2'
});
for(const s of prior.stages)s.tasks=s.tasks.filter(t=>t.id!==removedV2&&!Object.hasOwn(newChecks,t.id));
const current=markdown(prior);
assert.match(current,/<!-- Library val v3 -->/);
assert.equal(markdown(parseMarkdown(current)),current,'Do not restore deliberate v3 removals');
const migrated=parseMarkdown(current.replace(' v3 -->',' v2 -->'));
for(const [id,inputs] of Object.entries(newChecks)){
 const rule=modelRules.find(r=>r.id===id);
 assert(rule,'Missing v3 check '+id);
 assert.equal(signature(rule.blocks),signature(inputs));
 const matches=migrated.stages.flatMap(s=>s.tasks).filter(t=>t.id===id);
 assert.equal(matches.length,1,id+' must be added exactly once');
 assert.deepEqual(matches[0],priorTasks.find(t=>t.id===id),id+' must start fresh');
 assert(migrated.stages.find(s=>s.id===rule.to[0]).tasks.includes(matches[0]));
}
for(const s of migrated.stages){
 const kept=s.tasks.filter(t=>!Object.hasOwn(newChecks,t.id));
 assert.deepEqual(kept,prior.stages.find(row=>row.id===s.id).tasks,'Upgrade changed pre-existing tasks on '+s.id);
}
const saved=markdown(migrated);
assert.match(saved,/<!-- Library val v3 -->/);
assert(!saved.includes(removedV2),'Upgrade resurrected a deleted v2 check');
assert.equal(markdown(parseMarkdown(saved)),saved,'Repeated migration changed the v3 brief');

// Simulate a v3 source brief using the four original checks, independent of migration metadata.
const originalData=new Set(['R.CFIDATAINPUT','R.CFIDATAACTUAL','R.CFIDATATIME','R.CFIDATAHISTORY']);
const dataRules=modelRules.filter(r=>r.blocks.includes('MData'));
for(const id of originalData)assert(dataRules.some(r=>r.id===id),'Missing original source check '+id);
const newData=new Set(dataRules.filter(r=>!originalData.has(r.id)).map(r=>r.id));
const data=setBlocks(blankProject('fpa'),['MData','MInputs','MRevenue','MCosts','MIs']);
const dataTasks=data.stages.flatMap(s=>s.tasks);
const removedV3='R.CFIDATAINPUT';
assert(dataTasks.some(t=>t.id===removedV3));
Object.assign(dataTasks.find(t=>t.id==='R.CFIMARGINPROOF'),{
 title:'Edited v3 check',detail:'Keep this scope.',status:'x',note:'Reviewed in v3'
});
for(const [id,inputs] of Object.entries({
 'R.CFIDATAREVENUE':['MData','MRevenue'],
 'R.CFIDATAGROSS':['MData','MRevenue','MCosts','MIs']
})){
 assert(dataTasks.some(t=>t.id===id)&&newData.has(id),'Missing v4 check '+id);
 assert.equal(signature(dataRules.find(r=>r.id===id).blocks),signature(inputs));
}
for(const s of data.stages)s.tasks=s.tasks.filter(t=>t.id!==removedV3);
const v3Brief=copy(data);
for(const s of v3Brief.stages)s.tasks=s.tasks.filter(t=>!newData.has(t.id));
const v4Text=markdown(v3Brief);
assert.match(v4Text,/<!-- Library fpa v4 -->/);
assert.equal(markdown(parseMarkdown(v4Text)),v4Text,'Do not restore deliberate v4 removals');
const v4=parseMarkdown(v4Text.replace(' v4 -->',' v3 -->'));
for(const stage of data.stages){
 const actual=v4.stages.find(s=>s.id===stage.id).tasks;
 const retained=actual.filter(t=>!newData.has(t.id));
 assert.deepEqual(retained,v3Brief.stages.find(s=>s.id===stage.id).tasks,'Changed v3 edits on '+stage.id);
 assert.deepEqual(actual.filter(t=>newData.has(t.id)),stage.tasks.filter(t=>newData.has(t.id)),'Incorrect v4 additions on '+stage.id);
}
const savedV4=markdown(v4);
assert.match(savedV4,/<!-- Library fpa v4 -->/);
assert(!savedV4.includes(removedV3),'Upgrade resurrected a deleted v3 check');
assert.equal(markdown(parseMarkdown(savedV4)),savedV4,'Repeated migration changed the v4 brief');

const full=blankProject('fpa','Full block library');
full.customRules=[local];
setBlocks(full,blockLibrary().map(row=>row.key));
const baseline=verifyExport(full,[...modelIndex.keys()],null,[local]);
const restored=[parseMarkdown(baseline),unpackDesign(packDesign(full,full.name))];
for(const p of restored){
 assert.deepEqual(p.customRules,[local],'Built-in rules must stay separate from the custom rule');
 assert.equal(markdown(p),baseline,'Full catalog and custom check round trip');
 setBlocks(p,['MCf']);
 const text=verifyExport(p,['MCf']);
 assert(!text.includes(local.id)&&!text.includes(local.title),'Inactive custom rule leaked into READ.md');
}
console.log(dependencies,'direct links,',modelRules.length,'minimal triggers,',removed,'single-block removals,',reversed,'reverse-order restorations and full-catalog round trips passed.');
