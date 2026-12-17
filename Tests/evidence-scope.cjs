'use strict';
// Switching scope must adapt built-in wording, without replacing task IDs,
// changing permissions or modifying user notes, custom tasks or references.
const assert=require('node:assert/strict');
const {blankProject,setBlocks,presetProject,modelPacks,blockLibrary,checkRules,modelRules,fresh,allTasks,markdown,parseMarkdown,packDesign,unpackDesign,scopeDirections,scopedTask,unscopedTask}=require('../Source/build.cjs')();
const published='Public disclosures',internal='Internal records';
const publicProject={evidenceScope:published},internalProject={evidenceScope:internal};
const sourceTasks=[...blockLibrary().flatMap(row=>row.block.tasks),...modelRules,...checkRules];
const originals=new Map(sourceTasks.map(t=>[t.id,t]));
const counts=new Map();
for(const project of [publicProject,internalProject]){
 const changed=new Set();
 for(const [id,t] of originals){
  const base={title:t.title,detail:t.detail};
  const updated=scopedTask(project,t);
  if(updated.title!==base.title||updated.detail!==base.detail)changed.add(id);
  assert.deepEqual(unscopedTask(project,{...t,...updated}),base,id+' must be reversible');
  assert.deepEqual(scopedTask({},t),base,id+' unspecified scope');
 }
 counts.set(project.evidenceScope,changed.size);
}
assert(counts.get(published)>80&&counts.get(internal)>=3);
assert.deepEqual(scopeDirections({}),[]);
function verify(p){
 const original=markdown(p),tasks=allTasks(p).map(t=>({...t}));
 assert.doesNotMatch(original,/^Evidence scope:/m);
 for(const evidenceScope of [published,internal]){
  p.evidenceScope=evidenceScope;
  const md=markdown(p),loaded=parseMarkdown(md);
  assert.equal(loaded.evidenceScope,evidenceScope);
  assert.equal(loaded.calculations,p.calculations);
  assert.deepEqual(allTasks(p),tasks,p.name+' export mutated project');
  assert.deepEqual(allTasks(loaded),tasks,p.name+' scoped tasks not restored');
  for(const line of scopeDirections(p))assert(md.includes('- '+line));
  assert.equal(markdown(loaded),md);
  loaded.evidenceScope='';
  assert.equal(markdown(loaded),original,p.name+' clear scope after reload');
  assert.equal(unpackDesign(packDesign(p,p.name)).evidenceScope,evidenceScope);
 }
}
for(const model of modelPacks)verify(presetProject(model.id));
for(const wf of ['val','fpa']){
 verify(fresh(wf));
 verify(blankProject(wf));
}
const dcf=presetProject('dcf');
dcf.evidenceScope=published;
const md=markdown(dcf);
assert.match(md,/Reconcile disclosed working capital/);
assert.match(md,/only when material and separately disclosed/);
assert.match(md,/Reconcile the PP&E note/);
assert.match(md,/Reconcile reported capex to investing cash/);
assert.doesNotMatch(md,/trade ledgers|aging and stock reports|dated lender statements|trace an addition and a retirement|bank or treasury records|ownership register|keep missing internal evidence open/i);
assert.throws(()=>parseMarkdown(md.replace('Evidence scope: '+published,'Evidence scope: Other')),/scope/);
assert.throws(()=>parseMarkdown(md.replace('Evidence scope: '+published,'Evidence scope: '+published+'\nEvidence scope: '+internal)),/scope/);
const restored=parseMarkdown(md);
restored.evidenceScope=internal;
const internalMd=markdown(restored);
assert.match(internalMd,/authorized internal records/);
assert.match(internalMd,/Reconcile the trade ledgers/);
assert.match(internalMd,/Trace a capital purchase from invoice to cash/);
assert.doesNotMatch(internalMd,/Use public disclosures only/);
const full=[fresh('fpa'),fresh('val'),setBlocks(blankProject('fpa'),['MData','MStaff','MWC','MPayments','MReceipts','MCashPlan','MRevenue','MActuals'])];
for(const p of full){
 p.evidenceScope=published;
 assert.doesNotMatch(markdown(p),/trial balances|ledger|invoices|aged listings|payroll register|bank statements|dated lender statements/i);
}
const edited=allTasks(dcf).find(t=>t.id==='R.CFIDATAWC');
Object.assign(edited,{title:'User-authored title',detail:'Document this custom check.',status:'x',note:'Report, note 14, p. 22. Model!C15 agrees.'});
const copy=parseMarkdown(markdown(dcf));
copy.evidenceScope=internal;
assert.deepEqual(allTasks(copy).find(t=>t.id===edited.id),edited);
console.log('Evidence scopes passed for all presets and both workflows. Reversible public and internal checks:',counts.get(published),counts.get(internal));
