'use strict';
const assert=require('node:assert/strict');
const {modelPacks,presetProject,blankProject,setBlocks,applyRules,markdown,parseMarkdown,allTasks,packDesign,fresh}=require('../Source/build.cjs')();
const build={model:'No model yet',platform:'Excel',calculations:'Calculate and build',outputAction:'Create new model',orientation:'Horizontal',method:'Bottom-up',direction:'Top to bottom',destination:'Separate.xlsx'};
function draft(settings={},p=presetProject('dcf')){
 Object.assign(p,build,settings);
 applyRules(p);
 const md=markdown(p);
 assert(markdown(parseMarkdown(md))===md,'Brief should round-trip');
 const n=allTasks(p).length,triggers=(md.match(/^  - Trigger: /gm)||[]).length;
 assert(md.includes(n+' tasks including '+triggers+' triggered check'),'Count should include only exported checks');
 return md;
}
const p=presetProject('dcf');
p.inventory=['annual-report.pdf'];
p.context='Private scope';
p.designReference={name:'Design sample',scopes:['layout','structure','presentation']};
const task=allTasks(p)[0];
task.status='x';task.note='Working papers\nEvidence!B7';
const full=draft({},p);
assert(full.includes('25 blocks'));
function editable(md){
 for(const part of ['Every modeling assumption','visible, unlocked input cell','period or case','valid zero','Clearing the override','same active value','automatically recalculate all dependent','Excel calculation must be set to Automatic','including any data tables','change every assumption one at a time','test log keyed to each input address','restored baseline','untested or failed item open']){
  assert(md.includes(part),part);
 }
 assert(!/10% and 15%|change one editable driver|test the tax input on a disposable copy/i.test(md));
}
editable(full);
for(const pack of modelPacks){
 const project=presetProject(pack.id),md=markdown(project);
 assert.deepEqual([...md.matchAll(/^\| (\w+) \| /gm)].map(m=>m[1]).filter(s=>s!=='Block'),project.stages.map(s=>s.id),pack.id+' calculation trail follows selected stage order');
 editable(draft({},project));
}
for(const str of ['Test every assumption','retained earnings','case selector','Cover → Outputs → Inputs → Model','Income Statement → Cash Flow Statement → Balance Sheet','blue for typed inputs','print preview','BLOCKED','DEVIATION','Opening net PP&E','reinvestment','On each Note line','by vintage','year fractions'])assert(full.includes(str),str);
assert(!/Execution and evidence|Private scope|Working papers|Design sample|On a test copy, change every assumption/.test(packDesign(p,'Portable')));
const oldCheck='- On a disposable copy, change one editable driver, recalculate and record the input address, old and new values, affected formulas and before/after outputs.';
assert(markdown(parseMarkdown(full.replace(/^\- On a test copy, change every assumption.*$/m,oldCheck)))===full,'Refresh retired instructions without losing evidence');
const oldReference='- Follow the CFI Financial Modeling Guidelines, pp. 9–15, 30–44, 58–71 and 81–87, and the glossary definitions of inputs, schedule sections and roll-forwards.';
assert(/^- Apply these modeling principles: .* pp\. 9–15, 30–44, 58–71 and 81–87 /m.test(full),'Name the principles before the page locator');
assert(markdown(parseMarkdown(full.replace(/^- Apply these modeling principles: .*$/m,oldReference)))===full,'Import a brief with the page-only reference line');
const legacy=full.replace(/### Execution and evidence[\s\S]*?(?=## Source inventory)/,'').replace(/^  - Note:$/gm,'  - Note: ');
assert(markdown(parseMarkdown(legacy))===full,'Keep evidence and inventory when upgrading existing READ.md');
assert.throws(()=>parseMarkdown(full.replace('### Calculation trail','### Unrecognized direction')),/not recognized/);
const missing=allTasks(p).find(t=>t.id==='R.11');
assert(missing);
for(const s of p.stages)s.tasks=s.tasks.filter(t=>t!==missing);
const manual=markdown(p);
assert(manual.includes((full.match(/^  - Trigger: /gm).length-1)+' triggered checks'));
assert(!manual.includes('**R.11**'));
assert(markdown(parseMarkdown(manual))===manual);
for(const calculations of ['Planning only','Verify only']){
 const md=draft({calculations});
 assert(md.includes(calculations==='Planning only'?'as a plan':'Verification only'));
 assert(!/On a test copy, change every assumption|Deliver the working model|Switch through each case|Keep a test log/.test(md));
}
for(const settings of [{platform:'Python'},{outputAction:'Update existing model',modelFile:''},{modelFile:build.destination}]){
 const md=draft(settings);
 assert(!/Excel calculation must|Workbook design for the reviewer|Keep a test log/.test(md));
}
for(const platform of ['Google Sheets','Numbers']){
 const md=draft({platform});
 assert(md.includes('automatically recalculate')&&!md.includes('Excel calculation must'));
}
const vertical=draft({orientation:'Vertical'});
assert(vertical.includes('dates in aligned rows')&&!vertical.includes('Keep the same period in the same column'));
const filled=draft({model:'Filled model',modelFile:'Original.xlsx',outputAction:'Update existing model'});
assert(filled.includes('edit boundaries')&&!filled.includes('Cover → Outputs → Inputs → Model'));
const three=draft({},presetProject('three'));
assert(!/forecast tax rate|by vintage|Cover → Outputs|case selector|MDiscount/.test(three));
assert(!markdown(blankProject('val','Empty')).includes('Execution and evidence'));
const single=draft({},setBlocks(blankProject('val','Asset'),['MAssets']));
assert(single.includes('Opening net PP&E')&&!single.includes('MDebt'));
editable(single);
for(const wf of ['val','fpa'])editable(draft({},fresh(wf)));
console.log('Passed calculation trail, evidence, permission boundaries, trigger totals, legacy briefs and portable designs.');
