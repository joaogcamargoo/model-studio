'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {modelPacks,fpaSections,presetProject,modelIndex,modelRules,blockLibrary,blankProject,setBlocks,markdown,parseMarkdown,packDesign,unpackDesign,allTasks,ordered,matchesFor,applyRules,catalog,suggestModel,fresh}=require('../Source/build.cjs')();
const library=blockLibrary(),keys=[...modelIndex].map(([,row])=>row.key);
const count=xs=>new Set(xs).size;
const stageFor=new Map(library.map(row=>[row.key,row.block.id]));
const packIds=modelPacks.map(p=>p.id);
const groups={
 fpa:['three','liquidity','budgetForecast','scenarios','zbb','aop','pricing','capacity','allocation','automation'],
 legacy:['budget','forecast','drivers','scenarioLegacy','variance','capital','trend'],
 val:['income','market','assetBased','deals','dcf','lbo','credit','merger'],
 examples:['intro','cash','retail']
};
assert.equal(packIds.length,count(packIds));
assert.deepEqual([...packIds].sort(),Object.values(groups).flat().sort(),'All models and examples accounted for');
for(const [group,ids] of Object.entries(groups)){
 assert.deepEqual(modelPacks.filter(p=>p.group===group).map(p=>p.id),ids,'Ordered '+group+' group');
}
assert.deepEqual(fpaSections.core,['three','budgetForecast','dcf','scenarios','zbb']);
assert.deepEqual(fpaSections.projects,['aop','pricing','capacity','allocation','automation','liquidity']);
for(const id of Object.values(fpaSections).flat()){
 const pack=modelPacks.find(candidate=>candidate.id===id);
 assert.equal(suggestModel(pack.title+'.xlsx',[]),id,'Workbook recognition for '+id);
}
assert.equal(presetProject('trend').wf,'fpa');
assert.equal(presetProject('merger').wf,'val');
for(const pack of modelPacks.filter(m=>m.keys.includes('MFormat'))){
 const order=presetProject(pack.id).stages.map(s=>s.id),at=order.indexOf('MFormat');
 assert(order.slice(0,at).every(id=>modelIndex.get(id).group==='setup')&&modelIndex.get(order[at+1]).group!=='setup',pack.id+' sets layout conventions after the other setup blocks');
}
assert.equal(library.length,count(library.map(x=>x.key)));
assert.equal(library.length,count(library.map(x=>x.block.id)));
for(const row of library)if(/\d/.test(row.ref||''))assert(/^[A-Z][a-z]+ [^·]*[a-z][^·]* · /.test(row.ref)&&!/^(CFI|Trend|Retailer|Small Retailer|Intro Model) /.test(row.ref),row.key+' reference names its principle before the locator');
assert.equal(count(modelRules.map(r=>r.id)),modelRules.length);
let runs=0;
function verifySelection(p,expectedKeys){
 const ids=p.stages.map(s=>s.id),tasks=allTasks(p);
 if(expectedKeys)assert.deepEqual([...ids].sort(),[...new Set(expectedKeys)].map(k=>stageFor.get(k)).sort());
 const activated=modelRules.filter(r=>r.blocks.every(b=>ids.includes(b))).map(r=>r.id).sort();
 assert.deepEqual(tasks.map(t=>t.id).filter(k=>k.startsWith('R.CFI')).sort(),activated);
 assert.equal(tasks.length,count(tasks.map(t=>t.id)));
 assert.equal(ordered(p).length,0);
 return ids;
}
function verify(p,expectedKeys){
 const ids=verifySelection(p,expectedKeys),md=markdown(p);
 assert.equal(markdown(parseMarkdown(md)),md);
 assert.equal(markdown(unpackDesign(packDesign(p,p.name))),md);
 for(const row of modelIndex.values())if(!ids.includes(row.block.id)){
  assert(!md.includes('## '+row.block.id+' · '));
  assert(!md.includes('**'+row.block.id+'.'));
 }
 runs++;
}
for(const a of keys){
 verify(setBlocks(blankProject('val'),[a]));
 for(const b of keys){
  const p=setBlocks(blankProject('fpa'),[a]);
  verify(setBlocks(p,[a,b]));
 }
}
for(const pack of modelPacks){
 const p=presetProject(pack.id);
 assert(pack.keys.length>0&&pack.keys.length===count(pack.keys),pack.id+' has distinct blocks');
 verify(p,pack.keys);
 assert(markdown(p).includes('Model: '+pack.title+'\n'),pack.id+' brief identifies the model');
 for(const key of pack.keys){
  const q=presetProject(pack.id);
  for(const t of allTasks(q))t.note='proof-'+t.id+'-here';
  const remaining=pack.keys.filter(k=>k!==key);
  setBlocks(q,remaining);
  verifySelection(q,remaining);
  const text=markdown(q);
  const live=new Set(allTasks(q).map(t=>t.id));
  for(const t of allTasks(p))assert.equal(text.includes('proof-'+t.id+'-here'),live.has(t.id));
 }
 for(const other of modelPacks){
  const union=[...pack.keys,...other.keys];
  verify(setBlocks(presetProject(pack.id),union,[other.id]),union);
 }
}
// A preset adds reusable blocks. Clearing a second preset must also retire its triggers and outputs.
assert.equal(stageFor.get('dcf'),'Bdcf','The dcf block key resolves to its stage ID');
const required={
 budget:['MBudget'],forecast:['MForecast'],drivers:['MOperating'],liquidity:['MCashPlan'],scenarios:['MScenario','MSensitivity'],
 variance:['MVariance'],capital:['MInvestment','MProjectReturn'],dcf:['Bdcf','MDiscount','MTerminal','MValue'],
 credit:['MCredit','MService','MCovenant'],lbo:['MEntry','MExit','MReturns'],merger:['MCombined','MEps']
};
for(const [id,blocks] of Object.entries(required)){
 const p=presetProject(id);
 for(const block of blocks)assert(p.stages.some(s=>s.id===block),id+' requires '+block);
}
const keysFor=id=>modelPacks.find(p=>p.id===id).keys;
const originalDcf='MTime MDrivers MInputs MRevenue MCosts MDep MAssets MTax MWC MIs MFcf MDiscount MTerminal dcf MValue MSensitivity MDash'.split(' ');
const additions=['MCover','MData','MDebt','MEquity','MCf','MBs','MScenario','MFormat'];
assert.deepEqual([...keysFor('dcf')].sort(),[...originalDcf,...additions].sort());
for(const scope of [originalDcf,[...originalDcf,'MData','MScenario'],[...keysFor('dcf'),'MActuals']]){
 const p=setBlocks(blankProject('val','Custom scope'),scope);
 const md=markdown(p);
 assert.match(md,/^Model: DCF$/m);
 verifySelection(parseMarkdown(md),scope);
 verifySelection(unpackDesign(packDesign(p,p.name)),scope);
}
const dcfWithMerger=setBlocks(presetProject('dcf'),[...keysFor('dcf'),...keysFor('merger')]);
assert.match(markdown(dcfWithMerger),/^Model: DCF \+ M&A$/m);
for(const [keep,drop] of [['capital','dcf'],['dcf','capital'],['credit','lbo'],['lbo','credit']]){
 const p=setBlocks(presetProject(keep),[...keysFor(keep),...keysFor(drop)]);
 for(const id of required[drop])assert(p.stages.some(s=>s.id===id),'Missing combined block '+id);
 setBlocks(p,keysFor(keep));
 verifySelection(p,keysFor(keep));
 const md=markdown(p);
 const taskIds=project=>allTasks(project).map(t=>t.id).sort();
 assert.deepEqual(taskIds(p),taskIds(presetProject(keep)),keep+' retains no checks from '+drop);
 for(const id of required[drop]){
  assert(!md.includes('## '+id+' · ')&&!md.includes('**'+id+'.')&&!md.includes(modelIndex.get(id).block.output),keep+' retained '+id);
 }
}
assert.equal(allTasks(presetProject('three')).length,13);
assert.equal(matchesFor(presetProject('three')).length,4);
assert.equal(markdown(presetProject('cash')).match(/\n## [A-Z]\w* · /g).length,13);
assert.doesNotMatch(markdown(presetProject('three')),/Intro|Retailer|DuPont|DCF|Working capital|MRevenue/i);
assert.doesNotMatch(markdown(presetProject('cash')),/Intro|Retailer|DuPont|Trend Analysis/i);
assert.match(markdown(presetProject('intro')),/D5:F5/);
assert.match(markdown(presetProject('three')),/Model: Three-statement model/);
assert.doesNotMatch(markdown(presetProject('three')),/Workflow: FP&A/);
for(const [pack,links] of [
 ['intro',[['MIs','row 93 to row 49'],['MCf','row 60 to row 114'],['MEquity','row 79 to row 183']]],
 ['retail',[['MIs','row 41 to row 30'],['MCf','row 76 to row 65']]]
]){
 for(const [block,link] of links){
  const p=presetProject(pack);
  assert(markdown(p).includes(link));
  setBlocks(p,p.stages.filter(s=>s.id!==block).map(s=>s.id));
  assert(!markdown(p).includes(link));
 }
}
const expanded=setBlocks(presetProject('three'),modelPacks.find(p=>p.id==='intro').keys,['intro']);
assert(markdown(expanded).includes('row 93 to row 49'));
assert.match(markdown(presetProject('retail')),/row 211/);
assert.match(markdown(presetProject('trend')),/C:J/);
assert.equal(suggestModel('Intro to 3-Statement Modeling Model (Template).xlsx',[]),'intro');
assert.equal(suggestModel('Trend Analysis.xlsx',[]),'trend');
assert.equal(suggestModel('Small Retailer Financial Analysis - Blank.xlsx',[]),'retail');
assert.equal(suggestModel('Commercial.xlsx',['Model','Cover']),'');
for(const id of ['val','fpa']){
 const p=fresh(id,'Legacy');
 assert.equal(allTasks(p).length,id==='val'?86:108);
 assert.equal(markdown(parseMarkdown(markdown(p))),markdown(p));
}
for(const permission of ['Calculate and build','Verify only','Planning only']){
 const p=presetProject('three');
 p.calculations=permission;
 applyRules(p);
 assert(markdown(p).includes('Agent calculations: '+permission));
 assert.equal(unpackDesign(packDesign(p,p.name)).calculations,'Planning only');
}
const all=setBlocks(blankProject('fpa'),library.map(row=>row.key));
verify(all);
assert.equal(matchesFor(all).filter(t=>t.id.startsWith('R.CFI')).length,modelRules.length);
assert(catalog().includes('R.11'));
console.log(runs,'block and template round-trips,',modelRules.length,'CFI rules,',modelPacks.length,'presets, permission resets, removal and legacy checks passed.');
// An optional, locally supplied version of the original artifact can check template interoperability.
if(process.argv[2]){
 const s=fs.readFileSync(process.argv[2],'utf8');
 const core=s.slice(s.indexOf('<script>')+8,s.indexOf('const AGENT_RULES='))+s.slice(s.indexOf('const templateKey='),s.indexOf('function templateItems()'));
 const native=new Function(core+';return {unpackDesign,parseMarkdown,markdown,syncSelection}')();
 const folder=path.join(__dirname,'../Templates');
 const parsed=new Set();
 for(const name of fs.readdirSync(folder).filter(x=>x.endsWith('.modelstudio.json'))){
  const p=native.unpackDesign(fs.readFileSync(path.join(folder,name),'utf8'));
  const ids=verifySelection(p);
  const pack=modelPacks.find(m=>m.keys.length===ids.length&&m.keys.every(k=>ids.includes(stageFor.get(k))));
  if(pack)parsed.add(pack.id);
  const text=native.markdown(p);
  assert.equal(native.markdown(native.parseMarkdown(text)),text);
  for(const id of ids){
   const q=native.parseMarkdown(text);
   q.stages=q.stages.filter(s=>s.id!==id);
   native.syncSelection(q);
   verifySelection(q);
   assert(!native.markdown(q).includes('## '+id+' · '));
  }
  p.stages=p.stages.filter(s=>s.id!=='MBs');
  native.syncSelection(p);
  assert.doesNotMatch(native.markdown(p),/R.CFILINK|R.CFIEARNINGS|R.CFICASH\*/);
 }
 assert.deepEqual([...parsed].sort(),packIds.sort(),'Missing template for a model preset');
 console.log('Original Claude export parsed all',parsed.size,'templates and removed inactive checks.');
}
