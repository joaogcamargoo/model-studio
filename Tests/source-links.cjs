'use strict';
const assert=require('node:assert/strict');
const {blockLibrary,modelRules,checkRules,blankProject,applyRules,setBlocks,allTasks,markdown,parseMarkdown,unpackDesign,packDesign,catalog}=require('../Source/build.cjs')();
const entries=blockLibrary();
const byId=new Map(entries.map(x=>[x.block.id,x]));
const sourceRules=[...modelRules,...checkRules].filter(r=>r.blocks?.includes('MData'));
const project=ids=>setBlocks(blankProject('fpa'),ids.map(id=>byId.get(id).key));
const active=md=>[...md.matchAll(/^- \[.\] \*\*(R\.(?:CFIDATA|SRC)\w+)\*\*/gm)].map(m=>m[1]).sort();
const catalogText=catalog();
assert(!catalogText.split('\n').some(line=>line.startsWith('| R.SRC')&&line.includes('undefined')));
assert.equal(new Set(sourceRules.map(r=>r.id)).size,sourceRules.length);
for(const {block:b} of entries){
 if(b.id==='MData')continue;
 const p=project(['MData',b.id]);
 const ids=active(markdown(p));
 assert.equal(ids.length,1,'Missing or duplicate evidence check for '+b.title);
 const r=sourceRules.find(rule=>rule.id===ids[0]);
 assert(r&&r.to[0]===b.id&&r.blocks.length===2,b.title);
 assert(r.title&&r.detail&&catalogText.includes(r.detail),b.title+' missing in the catalog');
 const md=markdown(p);
 assert(md.includes('  - Trigger: '+p.stages.find(s=>s.id==='MData').title+' + '+b.title+'\n'),b.title);
 assert.equal(markdown(parseMarkdown(md)),md);
 assert.equal(markdown(unpackDesign(packDesign(p,p.name))),md);
 setBlocks(p,[byId.get(b.id).key]);
 assert.deepEqual(active(markdown(p)),[]);
}
// Source checks that depend on additional setup options are covered in setup-checks.cjs.
const qualifiers=sourceRules.filter(r=>r.id.startsWith('R.SRC')&&r.sources?.length);
const types=['PDF','Spreadsheet','SQL','Python','CSV'];
const involved=[...new Set(qualifiers.flatMap(r=>r.blocks))];
const design=project(involved);
for(const outputAction of ['Unspecified','Update existing model','Create new model']){
 for(let mask=0;mask<32;mask++){
  const list=types.filter((_,i)=>mask&(1<<i));
  Object.assign(design,{outputAction,dataSources:list.join(', ')});
  applyRules(design);
  const md=markdown(design);
  const expected=qualifiers.filter(r=>r.sources.every(x=>list.includes(x))&&(!r.when.outputAction||r.when.outputAction===outputAction));
  const actual=active(md).filter(id=>id.startsWith('R.SRC'));
  assert.deepEqual(actual,expected.map(r=>r.id).sort(),outputAction+' '+list);
  for(const r of expected)assert(md.includes('  - Check: '+r.detail+'\n'));
  assert(markdown(parseMarkdown(md))===md,'Round trip changed sources');
 }
}
for(const r of qualifiers){
 const p=project(r.blocks);
 Object.assign(p,r.when,{dataSources:r.sources.join(', ')});
 applyRules(p);
 const task=allTasks(p).find(t=>t.id===r.id);
 assert(task,r.id);
 task.note='evidence for '+r.id;
 for(const drop of r.blocks){
  const q=setBlocks(structuredClone(p),r.blocks.filter(x=>x!==drop).map(id=>byId.get(id).key));
  assert(!markdown(q).includes(r.id),r.id+' survived removal of '+drop);
 }
 p.dataSources='';
 applyRules(p);
 assert(!markdown(p).includes(r.id),r.id+' survived source removal');
}
const full=project([...byId.keys()]);
Object.assign(full,{dataSources:types.join(', '),outputAction:'Update existing model'});
applyRules(full);
const brief=markdown(full);
assert(markdown(unpackDesign(packDesign(full,full.name)))===brief,'Template lost contextual checks');
assert(markdown(parseMarkdown(brief))===brief,'Full brief changed on reload');
console.log(entries.length-1,'partner pairs,',qualifiers.length,'format-specific checks, 96 source/action combinations and full template round-trip passed.');
