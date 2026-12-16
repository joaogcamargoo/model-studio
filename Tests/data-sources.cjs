'use strict';
const assert=require('node:assert/strict');
const {blankProject,fresh,setBlocks,applyRules,markdown,parseMarkdown,packDesign,unpackDesign}=require('../Source/build.cjs')();

const sources=[
 ['PDF','pdfRef','reports/Q1 close.pdf'],
 ['Spreadsheet','sheetRef','inputs/Operating data.xlsx#Actuals!B4:N33'],
 ['SQL','sqlRef','queries/actuals_by_team.sql'],
 ['Python','pythonRef','scripts/prepare_inputs.py'],
 ['CSV','csvRef','exports/Receipts Q1.csv']
];
const refs=Object.fromEntries(sources.map(([,key,ref])=>[key,ref]));
const workspace='./Finance',target='models/Board target.xlsx',scope='Forecast!G15:R35',output='output/New plan.xlsx';
const create='Create new model',update='Update existing model',build='Calculate and build';
const allowUpdate='Update only the named starting workbook in place.';
const allowCreate='Create a new model';
const readOnly='Do not create or update a model in this mode.';
const noTarget='Do not write until the existing target is identified.';
const conflicts=/separate (copy|output)|Keep the original workbook unchanged|In the new output,|Preserve the original model\.|In a new copy,/i;
const sourceTypes=rows=>rows.map(([label])=>label).join(', ');
const allTypes=sourceTypes(sources);
const dataProject=()=>setBlocks(blankProject('fpa','Source review 765'),['MData','MInputs','MActuals']);

function roundTrip(p){
 applyRules(p);
 const md=markdown(p),loaded=parseMarkdown(md);
 assert(markdown(loaded)===md,'READ.md changed after parsing '+p.name);
 for(const key of ['workspace','outputAction','dataSources','modelFile','destination','calculations']){
  assert.equal(loaded[key],p[key],key+' round trip');
  if(p[key]&&p[key]!=='Unspecified')assert(md.includes(p[key]),key+' missing in READ.md');
 }
 for(const [label,key,ref] of sources){
  const active=p.dataSources.split(', ').includes(label);
  assert.equal(loaded[key],active?p[key]:'',key+' after reload');
  assert.equal(md.includes(ref),active&&p[key]===ref,key+' should only appear for a selected source');
 }
 return md;
}

// A brief created before the source controls existed should load with safe defaults.
const legacy=parseMarkdown('# Old project\n\n<!-- Model Studio 1 -->\n<!-- Selected blocks -->\nWorkflow: FP&A\nAgent calculations: Planning only\n');
for(const p of [legacy,blankProject('val'),fresh('val'),fresh('fpa')]){
 assert.equal(p.outputAction,'Unspecified');
 for(const key of ['workspace','dataSources',...Object.keys(refs)])assert.equal(p[key],'',key+' default');
 assert(!roundTrip(p).includes('## MData · '),'A data block was added to an existing design');
}

// Deliberately leave stale references in memory when toggling sources off.
const draft=dataProject();
const subsets=2**sources.length;
for(let mask=subsets-1;mask>=0;mask--){
 const selected=sources.filter((_,i)=>mask&(1<<i));
 Object.assign(draft,refs,{workspace,dataSources:sourceTypes(selected)});
 const md=roundTrip(draft);
 assert(md.includes('## MData · '),'Missing selected data block');
}

function checkTemplate(p){
 const name='Reusable data design',encoded=packDesign(p,name),saved=unpackDesign(encoded);
 assert.equal(saved.name,name);
 assert.equal(saved.dataSources,p.dataSources);
 assert.equal(saved.outputAction,p.outputAction);
 assert.equal(saved.calculations,'Planning only');
 assert.deepEqual(saved.stages.map(s=>s.id),p.stages.map(s=>s.id));
 assert.deepEqual(saved.inventory,[]);
 for(const key of ['workspace','destination','modelFile','source',...Object.keys(refs)]){
  assert.equal(saved[key],'',key+' should reset');
  if(p[key])assert(!encoded.includes(p[key]),key+' leaked into template JSON');
 }
 for(const value of [p.name,...p.inventory,allowUpdate,allowCreate])assert(!encoded.includes(value),'Template retained '+value);
 assert(!roundTrip(saved).includes(allowUpdate),'Template authorized writing to a previous target');
}

for(const p of [dataProject(),fresh('fpa','Budget source project'),fresh('val','Valuation source project')]){
 Object.assign(p,refs,{workspace,dataSources:p.blank?'PDF, SQL':allTypes,source:'inbox/client-123',inventory:['File · original-123.xlsx'],
  model:'Filled model',modelFile:target,destination:output,calculations:build});
 const unspecified=roundTrip(p);
 assert(/separate (copy|output)/i.test(unspecified)&&!unspecified.includes(allowUpdate),'Default builds need a separate output');
 p.outputAction=create;
 const newModel=roundTrip(p);
 assert(newModel.includes(allowCreate)&&newModel.includes('Do not overwrite')&&!newModel.includes(allowUpdate));
 checkTemplate(p);

 // Switch the same project in place, retaining the existing setup checks.
 Object.assign(p,{outputAction:update,destination:scope});
 const revised=roundTrip(p);
 assert(revised.includes(allowUpdate)&&!revised.includes(allowCreate));
 assert(!conflicts.test(revised),p.wf+' update still directs a separate copy');
 checkTemplate(p);
 p.modelFile='';
 const blocked=roundTrip(p);
 assert(blocked.includes(noTarget)&&!blocked.includes(allowUpdate),'Scope alone cannot identify the update target');
 p.modelFile=target;p.model='No model yet';
 assert(!roundTrip(p).includes(allowUpdate),'A missing starting model cannot be updated');
 p.model='Filled model';
 for(const mode of ['Planning only','Verify only'])for(const action of [update,create]){
  Object.assign(p,{calculations:mode,outputAction:action,destination:action===create?output:scope});
  const md=roundTrip(p);
  assert(md.includes(readOnly)&&!md.includes(allowUpdate)&&!md.includes(allowCreate),mode+' authorized a model write');
 }
}
console.log(subsets,'source subsets, legacy defaults, templates and creation/update permissions passed for selected blocks and both workflows.');
