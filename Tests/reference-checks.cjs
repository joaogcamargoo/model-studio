'use strict';
const assert=require('node:assert/strict');
const {blockLibrary,checkRules,blankProject,fresh,setBlocks,applyRules,allTasks,markdown,parseMarkdown,copy,packDesign,unpackDesign,catalog}=require('../Source/build.cjs')();
const rules=checkRules.filter(r=>r.id.startsWith('R.REF'));
const v9=r=>r.id.startsWith('R.REF9');
const interactions=rules.filter(v9);
const keys=new Map(blockLibrary().map(r=>[r.block.id,r.key]));
const scopes={structure:'Block order and structure',layout:'Layout and formatting',method:'Forecast method',presentation:'Dashboard and charts'};
const allScopes=Object.keys(scopes);
const defaults=blankProject('fpa');
const fields={workspace:'./Inputs',modelFile:'Working.xlsx',destination:'New.xlsx',sheetRef:'Data.xlsx',dataSources:'PDF',date:'2026-01-31'};
const path='Design/Example.xlsx',name='Private example name',key='browser/ABC123',notes='Private design instructions';
const project=ids=>setBlocks(blankProject('fpa'),ids.map(id=>keys.get(id)));
const selected=(p,id)=>p.stages.filter(s=>s.tasks.some(t=>t.id===id)).map(s=>s.id);
const rows=md=>[...md.matchAll(/^- \[.\] \*\*(R\.REF\w+)\*\*/gm)].map(m=>m[1]);
const catalogRows=catalog().split('\n').filter(line=>line.startsWith('| R.REF'));
assert(rules.length);
assert.equal(new Set(rules.map(r=>r.id)).size,rules.length);
assert.equal(catalogRows.length,rules.length);
assert.deepEqual(new Set(rules.flatMap(r=>[...r.blocks,...r.to])),new Set(keys.keys()));
assert(!catalogRows.some(line=>line.includes('undefined')||line.includes('null')));
for(const scope of allScopes)assert(rules.some(r=>r.reference.scopes.includes(scope)));
const axes=['model','calculations','outputAction','platform','orientation','method','direction'];
const signatures=new Set();
for(const r of interactions){
 const {scopes,tests}=r.reference;
 assert(scopes.length&&axes.filter(k=>r.when[k]).length>=2,r.id+' missing aspect or settings');
 assert(r.blocks.length||r.to.length,r.id+' requires a named block');
 const signature=JSON.stringify([scopes.slice().sort(),tests.slice().sort(),Object.entries(r.when).sort(),r.requiredFields.slice().sort(),r.sources.slice().sort(),r.blocks.slice().sort(),r.to.slice().sort()]);
 assert(!signatures.has(signature),'Duplicate conditions for '+r.id);signatures.add(signature);
}
for(const scope of allScopes)for(const [i,key] of axes.entries())for(const other of axes.slice(i+1)){
 assert(interactions.some(r=>r.reference.scopes.includes(scope)&&r.when[key]&&r.when[other]),[scope,key,other].join(' + '));
}
assert.deepEqual(new Set(interactions.flatMap(r=>[...r.blocks,...r.to])),new Set(keys.keys()));

// Minimal pairs for outline fields, actual mismatches and path collisions.
const variants={
 location:(p,r,on)=>r.location=on?path:'',
 notes:(p,r,on)=>r.notes=on?notes:'',
 order:(p,r,on)=>r.order=on?'Planning → Results':'',
 outline:(p,r,on)=>r.location=on?'':path,
 axis:(p,r,on)=>{p.orientation='Horizontal';r.layout=on?'Excel · Vertical':'Excel · Horizontal'},
 platform:(p,r,on)=>{p.platform='Excel';r.layout=on?'Numbers · Horizontal':'Excel · Horizontal'},
 direction:(p,r,on)=>{p.direction='Bottom to top';r.direction=on?'Top to bottom':p.direction},
 method:(p,r,on)=>{p.method='Top-down';r.method=on?'Bottom-up':p.method}
};
for(const [test,field] of Object.entries({target:'modelFile',destination:'destination',evidence:'sheetRef'})){
 variants[test]=(p,r,on)=>{p[field]=path;r.location=on?'./'+path:'Other/Example.xlsx'};
}
function configure(p,r){
 Object.assign(p,r.when);
 for(const k of r.requiredFields)p[k]=fields[k]||'Example '+k;
 if(r.sources.length)p.dataSources=r.sources.join(', ');
 p.designReference={name,key,scopes:r.reference.scopes.length?r.reference.scopes.slice():['structure']};
 for(const predicate of r.reference.tests)variants[predicate](p,p.designReference,true);
 applyRules(p);
 return p;
}
let negatives=0,alternatives=0;
for(const r of rules){
 const {id,reference}=r;
 const ids=reference.anchors?[r.to[0]||'MTime']:r.blocks;
 const target=ids.at(-1);
 const p=configure(project(ids),r);
 const md=markdown(p);
 assert.deepEqual(selected(p,id),[target],id+' missing or in wrong section');
 assert.equal(rows(md).filter(k=>k===id).length,1,id);
 const version=rows(md).some(k=>k.startsWith('R.REF9'))?9:8;
 assert(md.includes('<!-- Library '+p.wf+' v'+version+' -->'),id);
 const row=md.split('\n\n').find(line=>line.startsWith('- [ ] **'+id+'** [Validate] '+r.title+'\n'));
 assert(row&&row.includes('\n  - Check: '+r.detail+'\n'),id+' missing check text');
 const reason=row.split('\n')[1];
 assert.match(reason,/^  - Trigger: Design reference/);
 const definition=catalogRows.find(l=>l.startsWith('| '+id+' | '));
 assert(definition&&definition.includes(r.detail),id+' not in catalog');
 for(const part of [...reference.scopes.map(k=>scopes[k]),...Object.values(r.when),...r.sources,...p.stages.map(s=>s.title)]){
  assert(reason.includes(part),id+' missing trigger '+part);
  if(r.to.length)assert(definition.includes(part),id+' missing catalog condition '+part);
 }
 for(const value of [path,key,name,notes])assert(!reason.includes(value)&&!definition.includes(value),id+' private trigger data');
 assert.equal(markdown(parseMarkdown(md)),md,id+' unstable brief');
 const edited=allTasks(p).find(t=>t.id===id),proof='proof-'+id;
 Object.assign(edited,{title:'Reviewed '+id,detail:'Edited check '+id,status:'x',note:proof});
 applyRules(p);
 const saved=markdown(p),restored=parseMarkdown(saved);
 assert.deepEqual(allTasks(restored).find(t=>t.id===id),edited,id+' lost edits');
 assert.equal(markdown(restored),saved,id+' unstable progress');
 const portable=packDesign(p,'Portable');
 for(const value of ['R.REF','## Design reference',path,key,name,notes,proof])assert(!portable.includes(value),id+' leaked '+value);
 assert(!unpackDesign(portable).designReference,id+' retained example');

 function absent(label,modify){
  const q=copy(p);
  modify(q,q.designReference);
  applyRules(q);
  const text=markdown(q);
  assert(!rows(text).includes(id)&&!text.includes(proof),id+' survived removal of '+label);
  assert.equal(markdown(parseMarkdown(text)),text,id+' unstable after removing '+label);
  negatives++;
  return text;
 }
 const cleared=absent('reference',q=>delete q.designReference);
 assert.doesNotMatch(cleared,/## Design reference|R\.REF|Library \w+ v[89]/);
 for(const k of reference.scopes)absent(k,(q,d)=>{d.scopes=allScopes.filter(x=>x!==k)});
 for(const k of reference.tests)absent(k,(q,d)=>variants[k](q,d,false));
 for(const [k,value] of Object.entries(r.when))absent(k,q=>{q[k]=defaults[k]===value?'Verify only':defaults[k]});
 for(const k of r.requiredFields)absent(k,q=>{q[k]=''});
 for(const k of r.sources)absent(k,q=>{q.dataSources=['PDF','Spreadsheet','SQL','Python','CSV'].filter(x=>x!==k).join(', ')});
 for(const k of ids)absent(k,q=>setBlocks(q,ids.filter(x=>x!==k).map(x=>keys.get(x))));
 if(reference.anchors&&r.to.length){
  const q=configure(project(r.to),r);
  for(const k of r.to){
   assert.deepEqual(selected(q,id),[k],id+' should appear once at '+k);
   setBlocks(q,q.stages.filter(s=>s.id!==k).map(s=>keys.get(s.id)));
   alternatives++;
  }
  assert(!rows(markdown(q)).includes(id));
 }
}

// Full workflows also select checks by stage. No reference may add a stage.
for(const wf of ['fpa','val']){
 const p=fresh(wf),before=p.stages.map(s=>s.id);
 Object.assign(p,{orientation:'Vertical',direction:'Top to bottom',platform:'Excel',method:'Hybrid',
  designReference:{key,name,notes,order:'Plan → Summary',scopes:allScopes,layout:'Numbers · Horizontal',direction:'Bottom to top',method:'Bottom-up'}});
 applyRules(p);
 const md=markdown(p),active=rows(md);
 assert(active.length&&active.length===new Set(active).size);
 assert.deepEqual(p.stages.map(s=>s.id),before);
 assert.equal(markdown(parseMarkdown(md)),md);
 assert(!packDesign(p,'Standalone').includes('R.REF'));
 delete p.designReference;applyRules(p);
 assert.doesNotMatch(markdown(p),/R\.REF|## Design reference|Library \w+ v[89]/);
}
console.log(rules.length,'design checks,',negatives,'condition removals,',alternatives,'alternative targets, templates and full workflows passed.');
