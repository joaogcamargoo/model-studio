'use strict';
const assert=require('node:assert/strict');
const {modelPacks,presetProject,blankProject,agentGuide,agentPrompt,applyRules,allTasks,markdown,parseMarkdown,compareReturn,packDesign}=require('../Source/build.cjs')();

// The dedicated control has been retired. Test the actual handoff embedded in READ.md.
function reviewInstructions(p){
 return markdown(p).split('\n').filter(line=>line.startsWith('> ')).map(line=>line.slice(2)).join('\n');
}
const setup={projectId:'test-review-19',revision:19,calculations:'Calculate and build',platform:'Google Sheets',
 workspace:'./Input',destination:'./Output',outputAction:'Create new model',method:'Bottom-up',orientation:'Horizontal'};
function fixture(changes={}){
 const p=Object.assign(presetProject('dcf'),setup,changes);
 applyRules(p);
 return p;
}
const p=fixture({context:'Confidential notes',inventory:['File · Sensitive.csv'],dataSources:'PDF',pdfRef:'Unshared.pdf'});
const first=allTasks(p)[0];
first.note='Private evidence 7319';
const before=JSON.stringify(p),md=markdown(p),copy=reviewInstructions(p);
assert.equal(JSON.stringify(p),before);
assert(!/Confidential notes|Sensitive.csv|Unshared.pdf|Private evidence|7319/.test(copy));
assert.equal(reviewInstructions(parseMarkdown(md)),copy);
assert.equal(reviewInstructions(blankProject('fpa')),'');
assert(!packDesign(p,'Reusable').includes('Reviewer Prompt.md'));
for(const text of [md,agentGuide(),agentPrompt(p,'READ.md')]){
 assert(text.includes('READ - For Reviewer.md')&&text.includes('Reviewer Prompt.md'));
}
for(const text of [copy,md]){
 for(const phrase of ['independent reviewer','originals','project ID, revision','rendered sheets','material input','live formulas','Independently recompute','observed','isolated copy','restore the baseline','native Google Sheets','Independent Review.md','every task ID exactly once','missing evidence','untested','disputed closures']){
  assert(text.includes(phrase),phrase);
 }
}
for(const phrase of ['test-review-19','Export revision: 19','./Input','./Output','Google Sheets','Horizontal','Bottom-up','PDF'])assert(md.includes(phrase));
assert(!copy.includes('final Excel workbook'));
assert(!reviewInstructions(fixture({outputAction:'Update existing model',modelFile:'Model.xlsx',model:'Filled model',destination:'Private update scope'})).includes('Private update scope'));
const blocked=reviewInstructions(fixture({outputAction:'Update existing model',modelFile:''}));
assert(blocked.includes('target is unresolved')&&!blocked.includes('isolated copy'));
const plan=reviewInstructions(fixture({calculations:'Planning only'}));
assert(plan.includes('Planning only')&&!/Independently recompute|isolated copy|live formulas/.test(plan));
const verify=reviewInstructions(fixture({calculations:'Verify only'}));
assert(verify.includes('Verify only')&&verify.includes('Independently recompute')&&!verify.includes('isolated copy'));
// The rule follows both agents across permissions, without imposing a question quota.
const ask='Ask the user focused questions whenever you are unsure. Never invent financial data.';
const gap=copy.split('\n').find(line=>line.startsWith('- **Ask before guessing.**'));
assert(gap&&gap.includes(ask)&&gap.includes('missing, unclear or contradictory'));
assert.match(gap,/Wait for clarification.*keep affected checks open.*continue unaffected work/);
assert.doesNotMatch(gap,/\b(?:five|5)\b|only if/i);
assert(agentGuide().includes(gap));
for(const q of [p,fixture({calculations:'Planning only'}),fixture({calculations:'Verify only'}),fixture({outputAction:'Update existing model',modelFile:''})]){
 const brief=markdown(q);
 assert.equal(brief.split('\n').filter(l=>l===gap).length,1);
 assert.equal(brief.split('\n').filter(l=>l==='> '+gap).length,1);
 assert(reviewInstructions(q).includes(gap));
 assert(agentPrompt(q,'READ.md').includes(ask));
 assert(!brief.includes('Ask about a missing input only if'));
}
assert(!markdown(blankProject('fpa')).includes(ask));
assert(!agentPrompt(blankProject('fpa'),'READ.md').includes(ask));
assert(!packDesign(p,'Reusable').includes(ask));
// Return progress against a saved v0.5.0 brief without trusting modified instructions.
const previous='- Record missing evidence and continue unaffected work within permission. Ask about a missing input only if no defensible calculation is possible or a prescribed method would have to change. Always respect access and approval requirements.';
// That release also carried the CFI page reference line, which a later release reworded.
const oldReference='- Follow the CFI Financial Modeling Guidelines, pp. 9–15, 30–44, 58–71 and 81–87, and the glossary definitions of inputs, schedule sections and roll-forwards.';
const newReference=md.split('\n').find(l=>l.startsWith('- Apply these modeling principles'));
assert(newReference);
const issued=md.replace(gap,previous).replace('> '+gap+'\n','').replace(newReference,()=>oldReference);
assert.equal(markdown(parseMarkdown(issued)),md);
const updated=issued.replace('Private evidence 7319','Evidence updated');
assert.equal(compareReturn(p,updated,issued).changes.length,1);
assert(!compareReturn(p,updated,md).ok);
assert(!compareReturn(p,updated.replace(previous,'- Guess when unsure.'),issued).ok);
assert(!compareReturn(p,md.replace('> '+gap,''),md).ok);
// The 0.5.0 gap wording beside the newer reference line was never issued.
const mixed=md.replace(gap,previous).replace('> '+gap+'\n','');
assert(!compareReturn(p,mixed.replace('Private evidence 7319','Evidence updated'),mixed).ok);
const internal=reviewInstructions(fixture({platform:'Excel',evidenceScope:'Internal records'}));
assert(internal.includes('final Excel workbook')&&internal.includes('authorized internal records')&&!internal.includes('public disclosure boundary'));
const pub=reviewInstructions(fixture({evidenceScope:'Public disclosures'}));
assert(pub.includes('public disclosure boundary')&&!pub.includes('authorized internal records'));
for(const pack of modelPacks){
 const q=Object.assign(presetProject(pack.id),setup);
 applyRules(q);
 const brief=markdown(q),prompt=reviewInstructions(q);
 assert.equal(markdown(parseMarkdown(brief)),brief);
 assert(brief.includes(allTasks(q).length+' tasks including'));
 assert(prompt.includes('### Independent review instructions'));
 for(const line of prompt.split('### Independent review instructions\n')[1].split('\n').filter(Boolean))assert(brief.includes('> '+line),pack.id);
 const old=brief.replace(/### Independent review handoff[\s\S]*?(?=\n(?:### |## ))/,'');
 assert(!old.includes('Reviewer Prompt.md'));
 const returned=old.replace('  - Note:', '  - Note: Evidence supplied');
 assert.equal(compareReturn(q,returned,old).changes.length,1);
 assert(!compareReturn(q,returned.replace('./Input','./Other'),old).ok);
 assert(!compareReturn(q,returned.replace('Export revision: 19','Export revision: 18'),old).ok);
 assert(!compareReturn(q,brief.replace(/^> - .*Inspect live formulas.*$/m,''),brief).ok);
}
console.log('Passed reviewer and builder handoffs, permissions, privacy, all preset round-trips and previous revision returns.');
