'use strict';
const assert=require('node:assert/strict');
const e=require('../Source/build.cjs')();
const {modelPacks,presetProject,maestroPlan,markdown,parseMarkdown,allTasks,applyRules,agentPrompt}=e;
const build={calculations:'Calculate and build',maestro:true,platform:'Excel',projectId:'maestro-test',revision:4};
function enable(p,settings={}){
 Object.assign(p,build,settings);
 applyRules(p);
 return p;
}
function roundTrip(p){
 const md=markdown(p);
 assert(markdown(parseMarkdown(md))===md,'Maestro changed on import for '+p.name);
 return md;
}
const ids=p=>allTasks(p).map(t=>t.id);
const prompt=p=>agentPrompt(p,'READ.md');
const row=(p,id)=>maestroPlan(p).find(x=>x.id===id);
function verifyScope(p){
 const rows=maestroPlan(p),tasks=ids(p);
 assert.equal(rows.length,p.stages.length);
 assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 const md=roundTrip(p);
 for(const s of p.stages){
  const r=rows.find(x=>x.id===s.id);
  assert.deepEqual(r.inputs,s.inputs);
  assert(r.step,s.id+' unexpectedly blocked');
  assert.equal(r.step,1+Math.max(0,...r.inputs.map(id=>rows.find(x=>x.id===id).step)));
  assert(r.context.every(id=>id!==r.id&&!r.inputs.includes(id)&&rows.some(other=>other.id===id)));
 }
 assert.deepEqual([...md.matchAll(/^- \[[ x-]\] \*\*([\w.-]+)\*\*/gm)].map(m=>m[1]),tasks);
 assert.equal(tasks.length,new Set(tasks).size);
 assert.match(md,/Agent mode: Maestro/);
 assert.match(md,/### Independent review handoff/);
 assert.match(prompt(p),/Act as Maestro/);
 assert(prompt(p).length<850);
 assert(!e.packDesign(p,p.name).includes('Agent mode: Maestro'));
 assert(!e.branch(p,'clean',true).maestro);
 assert(e.branch(p,'with progress',false).maestro);
 const off={...p,maestro:false};
 assert.doesNotMatch(markdown(off)+prompt(off),/Maestro/);
 assert.deepEqual(ids(parseMarkdown(markdown(off))),tasks);
}
for(const m of modelPacks)verifyScope(enable(presetProject(m.id)));
for(const wf of ['val','fpa'])verifyScope(enable(e.fresh(wf,'Full workflow')));
for(const [wf,topics,source,partner] of [
 ['val',['dcf','peers'],'V7','V9'],['val',['dcf','deal'],'V7','V10'],['fpa',['forecast','stress'],'F11','F12']
]){
 const full=enable(e.fresh(wf,'Custom focus'),{topics});
 verifyScope(full);
 assert(row(full,source).context.includes(partner));
 assert(!row(full,source).inputs.includes(partner));
}

const three=enable(presetProject('three'));
const md=markdown(three);
assert.deepEqual(maestroPlan(three).map(r=>[r.id,r.step]),[['MIs',1],['MCf',2],['MBs',3]]);
assert.match(md,/flowchart TD/);
assert.match(md,/n0 --> n1/);
assert.match(md,/n1 & n0 --> n2/);
assert.match(md,/even for a cell address/);
assert.match(md,/two correction attempts/);
assert.match(md,/After two failed corrections, repair it yourself/);
assert.match(md,/Wait for an explicit yes/);
assert.match(md,/No model or effort is named\. Before each domain specialist starts, pin and verify this session’s own model and effort/);
assert.match(md,/invalidate affected results/);
assert.match(e.agentGuide(),/only when the issued READ.md specifies Agent mode: Maestro/);
assert(!e.compareReturn(three,md.replace('Agent mode: Maestro','Agent mode: Agent'),md).ok);
assert(!e.compareReturn(three,md.replace('| 2 | MCf','| 1 | MCf'),md).ok);
assert(!e.compareReturn(three,md.replace('two correction attempts','unlimited correction attempts'),md).ok);
const ret=md.replace('  - Note:','  - Note: BLOCKED FAILED · failed initial check\n    Attempt 1 · failed\n    Attempt 2 · failed\n    Maestro repair · retest required');
const result=e.compareReturn(three,ret,md);
assert(result.ok&&result.changes.length===1);
assert(result.changes[0].to.note.includes('Attempt 2'));
assert.equal(markdown(parseMarkdown(ret)),ret);
const dcf=enable(presetProject('dcf'),{evidenceScope:'Public disclosures',workspace:'./Evidence'});
const valuation=row(dcf,'Bdcf');
assert.deepEqual(valuation.inputs,['MFcf','MDiscount','MTerminal']);
for(const k of ['MData','MTime','MScenario'])assert(valuation.context.includes(k));
assert(row(dcf,'MTerminal').step>row(dcf,'MDiscount').step);
assert(row(dcf,'MTerminal').step>row(dcf,'MFcf').step);
assert(row(dcf,'MValue').step>valuation.step);
assert.equal(row(dcf,'MCosts').step,row(dcf,'MDep').step);
roundTrip(dcf);

// A missing link pauses its whole downstream branch, even if old evidence exists.
const cf=three.stages.find(s=>s.id==='MCf');
cf.inputs=[];
cf.tasks[0].status='x';cf.tasks[0].note='Prior check. Cash!A1 = 20';
assert.deepEqual(row(three,'MCf').missing,['MIs']);
assert.equal(row(three,'MBs').step,null);
assert.equal(row(three,'MIs').step,1);
assert.match(roundTrip(three),/Hold \| MCf .*MIs \(disconnected\)/);
cf.inputs=['MIs'];assert.equal(row(three,'MBs').step,3);
three.stages.reverse(); // Dispatch order is independent of the canvas and checklist order.
assert.deepEqual(maestroPlan(three).map(r=>r.id),['MIs','MCf','MBs']);
roundTrip(three);
for(const [method,remove,affected] of [['dcf','MTerminal','MValue'],['lbo','MDebt','MReturns']]){
 const q=enable(presetProject(method));
 e.setBlocks(q,modelPacks.find(m=>m.id===method).keys.filter(k=>k!==remove));
 assert.equal(row(q,affected).step,null);
 roundTrip(q);
 delete q.owners;
 const legacy=parseMarkdown(roundTrip(q));
 assert.equal(row(legacy,affected).step,null);
 assert(!legacy.owners);
}
const full=enable(e.fresh('val','Broken full workflow'));
full.stages.find(s=>s.id==='V8').inputs=[];
assert.deepEqual(row(full,'V8').missing,['V7']);
roundTrip(full);
const moved=enable(presetProject('three'));
e.setBlocks(moved,['MTime','MIs','MCf','MBs']);
const source=moved.stages.find(s=>s.id==='MCf'),target=moved.stages.find(s=>s.id==='MTime');
target.tasks.push(...source.tasks.splice(source.tasks.findIndex(t=>t.id==='R.CFIPROFIT'),1));
assert(row(moved,'MTime').context.includes('MCf'));
assert(row(moved,'MTime').context.includes('MIs'));
assert.equal(row(moved,'MTime').step,1);
roundTrip(moved);
const custom=enable(presetProject('three'));
custom.stages.push({id:'CExtra',title:'Auxiliary | check',output:'Test',tasks:[],inputs:['MCf']});
assert.equal(row(custom,'CExtra').step,3);
assert.match(roundTrip(custom),/Auxiliary &#124; check/);
custom.stages[0].inputs=['CExtra'];
assert.throws(()=>maestroPlan(custom),/Circular/);
for(const calculations of ['Planning only','Verify only']){
 const q=enable(presetProject('three'),{calculations});
 assert.deepEqual(maestroPlan(q),[]);
 assert.doesNotMatch(roundTrip(q)+prompt(q),/Maestro/);
}
const empty=enable(e.blankProject('val','Empty'));
assert.deepEqual(maestroPlan(empty),[]);
assert.match(prompt(empty),/No tasks/);
assert.match(roundTrip(empty),/Do not launch/);
for(const settings of [{outputAction:'Update existing model',modelFile:''},
 {outputAction:'Create new model',destination:'same.xlsx',modelFile:'same.xlsx'}]){
 const q=enable(presetProject('three'),settings);
 assert.deepEqual(maestroPlan(q),[]);
 assert.match(roundTrip(q),/Hold all assignments/);
 assert.match(prompt(q),/Resolve the output target/);
 assert(!prompt(q).includes('Act as Maestro'));
}
console.log('Maestro waterfall, '+modelPacks.length+' presets, both workflows, exports, task ownership, blocked branches, evidence and permission boundaries passed.');
