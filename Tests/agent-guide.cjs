'use strict';
const assert=require('node:assert/strict');
const {presetProject,blankProject,applyRules,agentGuide,agentPrompt,markdown,parseMarkdown,allTasks,packDesign,evidenceIssue,compareReturn}=require('../Source/build.cjs')();
function project(settings={}){
 const p=Object.assign(presetProject('dcf'),{
  projectId:'agent-test',revision:2,calculations:'Calculate and build',platform:'Excel',
  outputAction:'Create new model',destination:'Output.xlsx',evidenceScope:'Public disclosures',
  dataSources:'PDF',pdfRef:'Issuer.pdf'
 },settings);
 applyRules(p);
 return p;
}
function exported(p){
 const brief=markdown(p),q=parseMarkdown(brief);
 assert.equal(markdown(q),brief);
 assert.deepEqual(allTasks(q),allTasks(p));
 return brief;
}
const p=project({designReference:{name:'Style',scopes:['layout']}}),md=exported(p);
for(const text of [md,agentGuide()]){
 const hierarchy=text.split('\n').find(l=>l.startsWith('- For forecast inputs'));
 let pos=-1;
 for(const term of ['explicit user assumptions','verified management guidance','company-specific historical','public industry or market benchmarks','independently justified analyst estimates']){
  const index=hierarchy.indexOf(term);
  assert(index>pos,term);
  pos=index;
 }
 for(const term of ['Never invent history','original field and check open','separate, editable provisional estimate','limitations, impact and sensitivity','strongest available reconciliation','required internal verification open','explicit conventions','Never import unrelated sections','Excel Recent','outside project and output folders','Save and verify the final evidence first','only temporary files created for this run','workbook operational','analysis provisional','every checklist requirement satisfied'])assert(text.includes(term),term);
 for(const prefix of ['BLOCKED EVIDENCE','BLOCKED FAILED','BLOCKED UNTESTED','BLOCKED DECISION','DEVIATION']){
  assert(text.includes(prefix));
  for(const status of ['x','-'])assert(evidenceIssue({status,note:prefix+' pending'}));
 }
}
assert(!agentGuide().includes('Issuer.pdf'));
assert(!packDesign(p,'Example').includes('Analytical autonomy'));
const prompt=agentPrompt(p,'Projects/Example/READ.md');
assert(prompt.startsWith('Read Projects/Example/READ.md and AGENTS.md'));
assert(prompt.length<850);
assert(!markdown(blankProject('fpa')).includes('Analytical autonomy'));
assert.match(agentPrompt(blankProject('fpa'),'READ.md'),/No tasks are assigned/);
for(const calculations of ['Planning only','Verify only']){
 const q=project({calculations}),text=exported(q),copy=agentPrompt(q,'READ.md');
 assert(!text.includes('link dependent forecasts to a separate'));
 assert(!copy.includes('editable directly in Excel'));
 if(calculations==='Planning only'){
  assert(text.includes('Do not assign estimates'));
  assert(!text.includes('reuse the minimum'));
 }else{
  assert(text.includes('Do not fill gaps'));
  assert(copy.includes('Leave the model unchanged'));
 }
}
for(const settings of [{outputAction:'Update existing model',modelFile:''},{modelFile:p.destination}]){
 const q=project(settings);
 assert(exported(q).includes('Stop before writing or testing'));
 assert(agentPrompt(q,'READ.md').includes('Resolve the output target'));
}
const internal=exported(project({evidenceScope:'Internal records',platform:'Python'}));
assert(internal.includes('Never substitute a public benchmark'));
assert(!/Excel Recent|strongest available reconciliation|design and methodology benchmark/.test(internal));
// A saved brief issued before these additions can receive progress only for the same scope.
const issued=md.replace(/### Analytical autonomy and evidence[\s\S]*?(?=### Workbook design)/,'').replace('Leave unsupported facts open. Use only permitted forecast estimates.','Leave unsupported values open.');
const returned=issued.replace('  - Note:','  - Note: BLOCKED EVIDENCE pending');
assert(!compareReturn(p,returned).ok);
assert.equal(compareReturn(p,returned,issued).changes.length,1);
for(const bad of [returned.replace('Issuer.pdf','Other.pdf'),returned.replace('Export revision: 2','Export revision: 3'),returned.replace('  - Trigger: ','  - Trigger: changed ')])assert(!compareReturn(p,bad,issued).ok);
assert(!compareReturn(p,returned,issued.replace('agent-test','other-project')).ok);
assert(!compareReturn(p,md.replace(/^.*Never invent history.*$/m,''),md).ok);
console.log('Passed analyst authority, evidence hierarchy, reporting, safe testing, old handoffs and calculation boundaries.');
