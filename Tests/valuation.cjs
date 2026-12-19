'use strict';
const assert=require('node:assert/strict');
const {modelPacks,valuationApproaches,valuationIssues,blankProject,setBlocks,markdown,parseMarkdown,packDesign,unpackDesign,allTasks,ordered}=require('../Source/build.cjs')();
const choices={
 income:['dcf','MDdm','MCapIncome','MRoyalty','MExcess','MEva'],
 market:['MTrading','MPrecedent'],assetBased:['MNav','MReplace','MLiquidate'],deals:['lbo','MOption']
};
assert.deepEqual(valuationApproaches,choices);
const packs=new Map(modelPacks.map(p=>[p.id,p]));
const result=id=>({dcf:'MValue',lbo:'MReturns'}[id]||id);
const methods=Object.values(choices).flat();
function project(names){
 const presets=names.filter(k=>packs.has(k)),keys=names.flatMap(k=>packs.get(k)?.keys||[k]);
 return setBlocks(blankProject('fpa','Synthetic'),keys,presets);
}
let runs=0;
for(const [approach,options] of Object.entries(choices)){
 for(let mask=0;mask<2**options.length;mask++){
  const selected=options.filter((_,i)=>mask&(1<<i));
  for(const chart of [false,true]){
   const p=project([approach,...selected,...(chart?['MField']:[])]);
   const md=markdown(p);
   assert.equal(p.wf,'val');
   assert.deepEqual(ordered(p),[]);
   assert.equal(valuationIssues(p).length,Number(!mask)+Number(chart&&selected.length<2));
   for(const issue of valuationIssues(p))assert(md.includes(issue));
   for(const key of methods){
    const id=result(key),active=selected.includes(key);
    assert.equal(md.includes('## '+id+' · '),active);
    assert.equal(md.includes('| '+id+' | '),active);
    if(active)assert(p.stages.find(s=>s.id===id).inputs.includes(packs.get(approach).basis));
   }
   if(chart){
    const links=p.stages.find(s=>s.id==='MField').inputs;
    assert.deepEqual(links.filter(id=>methods.map(result).includes(id)).sort(),selected.map(result).sort());
   }
   assert.equal(markdown(parseMarkdown(md)),md);
   assert.equal(markdown(unpackDesign(packDesign(p,p.name))),md);
   runs++;
  }
 }
}
const mix=project([...Object.keys(choices),...methods,'MField']);
const ids=allTasks(mix).map(t=>t.id);
assert.equal(ids.length,new Set(ids).size);
assert.deepEqual(ordered(mix),[]);
for(const rule of ['BID','PRICE','PAYOUT','STABLE','EVA','IP','CONTROL','COST','SALE','FLEX','TRIANGULATE','IMPLIED','TERMS','COVERAGE','ASSETCLAIM','FUNDING']){
 assert(ids.includes('R.CFIVAL'+rule),rule);
}
const pair=project(['income','MDdm','market','MTrading','MField']);
assert.match(markdown(pair),/^Purpose: Selected valuation methods · Dividend discount model .* · Comparable companies/m);
assert.deepEqual(valuationIssues(pair),[]);
const chart=pair.stages.find(s=>s.id==='MField');
chart.inputs=chart.inputs.filter(k=>k!=='MDdm');
const gap=markdown(pair);
assert.match(gap,/Disconnected required input\*\* · MDdm → MField/);
assert.match(gap,/football field needs at least two/);
assert.equal(markdown(parseMarkdown(gap)),gap);
for(const [scope,method,required] of [
 ['income','dcf',['MFcf','MDiscount','MTerminal','Bdcf','MValue']],
 ['deals','lbo',['MEntry','MDebt','MFunding','MSweep','MExit','MReturns']]
]){
 for(const remove of required){
  const p=project([scope,method,'market','MTrading','MField']);
  const keys=p.stages.map(s=>s.id==='Bdcf'?'dcf':s.id);
  setBlocks(p,keys.filter(k=>k!==(remove==='Bdcf'?'dcf':remove)));
  const md=markdown(p);
  assert(valuationIssues(p).some(t=>t.includes(method.toUpperCase())),remove);
  assert(valuationIssues(p).some(t=>t.includes('football field')),remove);
  assert(md.includes('Disconnected required input** · '+remove+' → '),remove);
  assert.doesNotMatch(md,/^Model: .*Scenario & sensitivity/m);
  assert.equal(markdown(parseMarkdown(md)),md);
  setBlocks(p,keys);
  assert.deepEqual(valuationIssues(p),[]);
  assert(!markdown(p).includes('Disconnected required input'));
 }
 const p=project([scope,method,'market','MTrading','MField']);
 // Breaking a prerequisite far upstream must affect its range even with all blocks present.
 const [from,to]=method==='dcf'?['MDiscount','MTerminal']:['MDebt','MSweep'];
 const stage=p.stages.find(s=>s.id===to);
 stage.inputs=stage.inputs.filter(k=>k!==from);
 assert.match(markdown(p),/football field needs at least two/);
 setBlocks(p,[...p.stages.map(s=>s.id==='Bdcf'?'dcf':s.id),'MPrecedent']);
 const partial=markdown(p);
 assert(partial.includes('Disconnected required input** · '+from+' → '+to));
 assert.doesNotMatch(partial,/football field needs at least two/,'Other two methods are still connected');
}
assert.equal(project(['MDdm']).wf,'val');
const manual=markdown(project(['MTrading','MPrecedent','MField']));
assert.equal(markdown(parseMarkdown(manual)),manual);
// Replacing a method in one edit must drop the old chart edge before linking new inputs.
const swapped=parseMarkdown(manual),target=project(['income','dcf','MTrading','MField']);
setBlocks(swapped,target.stages.map(s=>s.id==='Bdcf'?'dcf':s.id),['income','dcf']);
assert.deepEqual(valuationIssues(swapped),[]);
assert.deepEqual(swapped.stages.find(s=>s.id==='MTrading').inputs,target.stages.find(s=>s.id==='MTrading').inputs);
assert(!markdown(swapped).includes('Disconnected required input'));
assert.equal(project(['dcf','MTrading','MField']).wf,'val');
assert(project(['MCapital','MEva']).stages.find(s=>s.id==='MEva').inputs.includes('MCapital'));
console.log(runs+' approach and chart combinations, full selection, missing inputs and cross-method comparisons passed.');
