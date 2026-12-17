'use strict';
const assert=require('node:assert/strict');
const {blockLibrary,checkRules,modelRules,modelPacks,presetProject,blankProject,setBlocks,applyRules,allTasks,markdown,parseMarkdown,copy,packDesign,unpackDesign,catalog,fresh}=require('../Source/build.cjs')();
const rules=checkRules.filter(r=>r.id.startsWith('R.SET'));
const isV6=r=>r.id.startsWith('R.SETX');
const isV7=r=>r.id.startsWith('R.SET7');
const setupVersion=rows=>rows.some(isV7)?7:rows.some(isV6)?6:5;
const formats=['PDF','Spreadsheet','SQL','Python','CSV'];
const selected=types=>formats.filter(name=>types.includes(name)).join(', ');
const keys=new Map(blockLibrary().map(r=>[r.block.id,r.key]));
const project=ids=>setBlocks(blankProject('fpa'),ids.map(id=>keys.get(id)));
const defaults=blankProject('fpa');
const alternatives={model:'Filled model',calculations:'Verify only',outputAction:'Create new model',platform:'Excel',orientation:'Horizontal',method:'Bottom-up',direction:'Top to bottom'};
const fields={workspace:'./Finance',modelFile:'Starting.xlsx',destination:'Output.xlsx',dataSources:'PDF',date:'2026-01-31'};
const covered=new Set(rules.flatMap(r=>Object.keys(r.when||{})));
for(const key of Object.keys(alternatives))assert(covered.has(key),'Missing setup rules for '+key);
const axes=Object.keys(alternatives),interactions=rules.filter(isV6);
const combinations=rules.filter(isV7);
for(const [i,a] of axes.entries())for(const b of axes.slice(i+1)){
 assert(interactions.some(r=>r.when[a]&&r.when[b]),'Missing interaction for '+a+' and '+b);
 for(const c of axes.slice(axes.indexOf(b)+1)){
  assert(combinations.some(r=>r.when[a]&&r.when[b]&&r.when[c]),'Missing combination for '+[a,b,c].join(', '));
 }
}
assert.equal(new Set(rules.map(r=>r.id)).size,rules.length,'Duplicate setup rule ID');
const signatures=rules.map(r=>JSON.stringify([Object.entries(r.when||{}).sort(),(r.requiredFields||[]).slice().sort(),(r.sources||[]).slice().sort(),r.blocks.slice().sort()]));
assert.equal(new Set(signatures).size,rules.length,'Repeated setup and block combination');
for(const r of rules.filter(r=>isV6(r)||isV7(r))){
 const settings=new Set([...Object.keys(r.when||{}),...(r.requiredFields||[])]);
 if(r.sources?.length){
  assert(r.blocks.includes('MData'),r.id+' requires the data block');
  settings.add('dataSources');
 }
 const minimum=isV7(r)?3:2;
 assert(settings.size>=minimum,r.id+' needs at least '+minimum+' distinct setup fields');
}
for(const id of keys.keys())assert(rules.some(r=>r.blocks.includes(id)),'Missing setup coverage for '+id);
const reference=catalog().split('\n').filter(line=>line.startsWith('| R.SET'));
assert.equal(reference.length,rules.length);
assert(!reference.some(line=>line.includes('undefined')));
for(const [id,block,when] of [
 ['R.SETHORIZTIME','MTime',{orientation:'Horizontal'}],
 ['R.SETBOTTOMREVENUE','MRevenue',{method:'Bottom-up'}]
]){
 const r=rules.find(r=>r.id===id);
 assert(r,'Missing setup rule '+id);
 assert.deepEqual(r.blocks,[block]);
 assert.deepEqual(r.when,when);
}

// Compare rendered checklist rows with the catalog, independently of matchesFor().
function verify(p,label,omitted=[]){
 const ids=new Set(p.stages.map(s=>s.id));
 const sources=p.dataSources.split(', ');
 const expected=rules.filter(r=>r.blocks.every(k=>ids.has(k))
  &&Object.entries(r.when||{}).every(([key,value])=>p[key]===value)
  &&(r.sources||[]).every(name=>sources.includes(name))
  &&(r.requiredFields||[]).every(k=>String(p[k]??'').trim()));
 const md=markdown(p);
 const actual=[...md.matchAll(/^- \[.\] \*\*(R\.SET[\w.-]+)\*\*/gm)].map(m=>m[1]).sort();
 assert.deepEqual(actual,expected.map(r=>r.id).filter(id=>!omitted.includes(id)).sort(),label);
 assert.equal(md.includes('<!-- Library '+p.wf+' v7 -->'),expected.some(isV7),label+' incorrect v7 marker');
 if(expected.length){
  const version=setupVersion(expected);
  assert(md.includes('<!-- Library '+p.wf+' v'+version+' -->'),label+' expected v'+version);
 }
 return md;
}
let negatives=0;
for(const r of rules){
 const p=project(r.blocks);
 Object.assign(p,r.when);
 for(const k of r.requiredFields||[])p[k]=fields[k]||'Example '+k;
 if(r.sources?.length)p.dataSources=selected(r.sources);
 applyRules(p);
 const task=p.stages.find(s=>s.id===r.to[0])?.tasks.find(t=>t.id===r.id);
 assert(task,'Missing setup task '+r.id+' on '+r.to[0]);
 const proof='evidence-'+r.id+'-end';
 Object.assign(task,{status:'x',note:proof});
 applyRules(p);
 const md=verify(p,r.id);
 const row=md.split('\n\n').find(s=>s.startsWith('- [x] **'+r.id+'** [Validate] '+r.title+'\n'));
 assert(row&&row.includes('\n  - Check: '+r.detail+'\n  - Note: '+proof),r.id+' lost its check or progress');
 assert.match(row,/^  - Trigger: .+$/m,r.id+' missing trigger');
 if(isV6(r)||isV7(r)){
  const reason=row.split('\n')[1];
  for(const value of Object.values(r.when))assert(reason.includes(' = '+value),r.id+' missing setting '+value);
  for(const source of r.sources)assert(reason.includes('Financial data sources = '+source),r.id+' missing source '+source);
  for(const block of r.blocks)assert(reason.includes(p.stages.find(s=>s.id===block).title),r.id+' missing block '+block);
 }
 assert(markdown(parseMarkdown(md))===md,r.id+' changed on reload');
 if(r.sources?.length){
  const q=copy(p);
  q.dataSources=formats.join(', ');
  applyRules(q);
  assert(verify(q,r.id+' with all formats').includes(proof),r.id+' lost progress with extra formats');
 }

 function removed(q,key){
  const text=verify(q,r.id+' without '+key);
  assert(!text.includes('**'+r.id+'**')&&!text.includes(proof),r.id+' survived removal of '+key);
  negatives++;
 }
 for(const [k,value] of Object.entries(r.when||{})){
  const q=copy(p);
  q[k]=defaults[k]===value?alternatives[k]:defaults[k];
  assert(q[k]!==undefined&&q[k]!==value,'Need another valid value for '+k);
  applyRules(q);
  removed(q,k);
 }
 for(const k of r.requiredFields||[]){
  const q=copy(p);
  q[k]='';
  applyRules(q);
  removed(q,k);
 }
 for(const name of r.sources||[]){
  const q=copy(p);
  q.dataSources=selected(r.sources.filter(k=>k!==name));
  applyRules(q);
  removed(q,name);
  // Other formats may coexist but cannot substitute for a required one.
  q.dataSources=formats.filter(k=>k!==name).join(', ');
  applyRules(q);
  removed(q,name+' among unrelated formats');
 }
 for(const drop of r.blocks){
  const q=setBlocks(copy(p),r.blocks.filter(id=>id!==drop).map(id=>keys.get(id)));
  removed(q,drop);
 }
}

// Earlier exports retained the setup choices but had no setup task rows.
function removeSetup(p,drop=t=>t.id.startsWith('R.SET')){
 for(const s of p.stages)s.tasks=s.tasks.filter(t=>!drop(t));
}
for(const version of [3,4]){
 const p=project(['MTime','MRevenue',...(version===4?['MData']:[])]);
 Object.assign(p,{orientation:'Horizontal',method:'Bottom-up'});
 applyRules(p);
 const edited=allTasks(p).find(t=>!t.id.startsWith('R.'));
 Object.assign(edited,{title:'Edited before upgrade',status:'x',note:'Existing evidence'});
 const before=copy(p);
 removeSetup(before);
 const current=setupVersion(allTasks(p));
 const legacy=markdown(before).replace(' v'+current+' -->',' v'+version+' -->');
 assert(legacy.includes('<!-- Library fpa v'+version+' -->'));
 const upgraded=parseMarkdown(legacy);
 const saved=verify(upgraded,'Upgrade from v'+version);
 assert(saved.includes('<!-- Library fpa v'+current+' -->'));
 for(const id of ['R.SETHORIZTIME','R.SETBOTTOMREVENUE'])assert(saved.includes('**'+id+'**'),id);
 assert.deepEqual(allTasks(upgraded).find(t=>t.id===edited.id),edited);
 assert.equal(markdown(parseMarkdown(saved)),saved,'Repeated upgrade from v'+version);
 removeSetup(upgraded);
 const deleted=markdown(upgraded);
 assert(deleted.includes('<!-- Library fpa v'+current+' -->'));
 assert.equal(markdown(parseMarkdown(deleted)),deleted,'Restored deleted setup checks');
}

// Backfill only checks introduced after the saved version, preserving prior edits and omissions.
for(const [id,blocks,setup] of [
 ['R.SETXVERIFYBOOK',['MIs','MCf','MBs'],{model:'Filled model',calculations:'Verify only'}],
 ['R.SETXSQLPIVOT',['MData','MInputs'],{platform:'Python',orientation:'Hybrid',dataSources:'SQL'}],
 ['R.SET7CLOSE',['MIs','MCf','MBs'],{model:'Filled model',outputAction:'Update existing model',calculations:'Verify only'}],
 ['R.SET7SQL',['MData','MInputs','MActuals'],{platform:'Python',orientation:'Hybrid',outputAction:'Update existing model',dataSources:'SQL'}]
]){
 const rule=rules.find(r=>r.id===id);
 assert(rule,'Missing '+id);
 const {dataSources='',...when}=setup;
 assert.deepEqual(rule.when,when,id);
 assert.deepEqual(rule.blocks.slice().sort(),blocks.slice().sort(),id);
 assert.equal(selected(rule.sources||[]),dataSources,id);
 const p=Object.assign(project(blocks),setup);
 applyRules(p);
 const prior=isV7(rule)?6:5;
 const current=setupVersion(allTasks(p));
 const introduced=t=>isV7(t)||(prior===5&&isV6(t));
 const additions=allTasks(p).filter(introduced);
 assert(additions.some(t=>t.id===id),'Missing '+id);
 removeSetup(p,introduced);
 const earlier=allTasks(p).filter(t=>t.id.startsWith('R.SET'));
 const first=prior===6?earlier.find(isV6):earlier[0];
 const second=earlier.find(t=>t!==first);
 assert(first&&second,'Expected existing v'+prior+' tasks for '+id);
 // Even when only one v6 check matches, exercise both its edited and deleted states.
 for(const [edit,omitted] of [[first,second],[second,first]]){
  const before=copy(p);
  const edited=allTasks(before).find(t=>t.id===edit.id);
  Object.assign(edited,{title:'Edited in v'+prior,detail:'Retain this scope.',status:'x',note:'Saved evidence'});
  for(const s of before.stages)s.tasks=s.tasks.filter(t=>t.id!==omitted.id);
  const legacy=markdown(before).replace(' v'+current+' -->',' v'+prior+' -->');
  assert(legacy.includes('<!-- Library fpa v'+prior+' -->'),id);
  const upgraded=parseMarkdown(legacy);
  assert.deepEqual(allTasks(upgraded).filter(t=>!introduced(t)),allTasks(before),id+' changed existing tasks');
  assert.deepEqual(allTasks(upgraded).filter(introduced),additions,id+' incorrect additions');
  const saved=verify(upgraded,id+' v'+prior+' upgrade',[omitted.id]);
  assert.equal(markdown(parseMarkdown(saved)),saved,'Repeated upgrade for '+id);
  removeSetup(upgraded,introduced);
  const deleted=verify(upgraded,id+' after deletion',[omitted.id,...additions.map(t=>t.id)]);
  assert.equal(markdown(parseMarkdown(deleted)),deleted,'Restored deleted checks for '+id);
 }
}

// Changing the period axis must preserve notes and user-written descriptions.
const multi=project(['MTime','MDep','MFormat','MTrend','MInputs','MIs','MCf','MBs','MData','MDash']);
const byId=id=>allTasks(multi).find(t=>t.id===id);
const axisIds=['MFormat.1','MFormat.3','MTrend.2','MDep.2','R.CFILINK'];
const original=axisIds.map(id=>byId(id).detail);
Object.assign(multi,{...alternatives,...fields,orientation:'Vertical',method:'Hybrid',currency:'Test scale',decision:'Test decision',owner:'Test owner'});
applyRules(multi);
verify(multi,'Mixed setup with vertical timeline');
for(const [i,id] of axisIds.entries())assert.notEqual(byId(id).detail,original[i]);
assert(byId('R.CFILINK').detail.includes('period rows'));
byId('MFormat.3').detail='Manual layout checks';
byId('R.CFILINK').note='Vertical evidence';
multi.orientation='Horizontal';
applyRules(multi);
for(const [i,id] of axisIds.entries())assert.equal(byId(id).detail,id==='MFormat.3'?'Manual layout checks':original[i]);
assert.equal(byId('R.CFILINK').note,'Vertical evidence');
const savedTemplate=unpackDesign(packDesign(multi,'Setup design'));
assert.equal(savedTemplate.calculations,'Planning only');
for(const k of ['date','currency','workspace','destination','modelFile','decision','owner'])assert.equal(savedTemplate[k],'');
for(const k of ['orientation','method','platform','direction','model','outputAction'])assert.equal(savedTemplate[k],multi[k]);
verify(savedTemplate,'Template did not reset checks');
for(const wf of ['val','fpa']){
 const full=Object.assign(fresh(wf),alternatives,fields,{decision:'Decision',currency:'BRL',owner:'Owner'});
 applyRules(full);
 const md=verify(full,'Full '+wf);
 assert(md.includes('R.SET'));
 assert.equal(markdown(parseMarkdown(md)),md);
 removeSetup(full);
 const v1=markdown(full).replace(/<!-- Library .*? v[567] -->\n/,'');
 const upgraded=parseMarkdown(v1);
 verify(upgraded,'Upgrade full '+wf);
 assert.equal(markdown(parseMarkdown(markdown(upgraded))),markdown(upgraded));
}
for(const pack of modelPacks){
 const p=presetProject(pack.id),md=markdown(p);
 const ids=new Set(p.stages.map(s=>s.id));
 assert(interactions.some(r=>r.blocks.every(id=>ids.has(id))),'No multi-setting checks available for '+pack.id);
 assert(combinations.some(r=>r.blocks.every(id=>ids.has(id))),'No three-setting checks available for '+pack.id);
 const expected=modelRules.filter(r=>r.blocks.every(id=>ids.has(id))).map(r=>r.id).sort();
 // Topic checks such as DCF's R.11 are independent of model setup.
 const actual=[...md.matchAll(/^- \[.\] \*\*(R\.(?:CFI|SET)[\w.-]+)\*\*/gm)].map(m=>m[1]).sort();
 assert.deepEqual(actual,expected,'Unexpected default checks on '+pack.id);
 assert(md.includes('<!-- Library '+p.wf+' v'+(ids.has('MData')?4:3)+' -->'),pack.id);
 assert(markdown(parseMarkdown(md))===md,pack.id+' changed on reload');
}
console.log(rules.length,'setup checks,',negatives,'condition removals, v3/v4/v5/v6 migrations and',modelPacks.length,'unchanged default presets passed.');
