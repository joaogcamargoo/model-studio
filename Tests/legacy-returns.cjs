'use strict';
// A brief issued by an earlier version must still accept its returned progress,
// and only when the saved original and the return match a released wording exactly.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {parseMarkdown,markdown,savedMarkdown,scopeBody,compareReturn}=require('../Source/build.cjs')();
const dir=path.join(__dirname,'fixtures','v0.7.0');
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.md')&&f!=='README.md').sort();
assert.equal(files.length,4);
const oldReference=/^- Follow the CFI Financial Modeling Guidelines, pp\. 9–15.*$/m;
const oldDelegation=/^- Verify that the session supports delegation\. Pin and verify the required model and effort.*$/m;
const openTask=/^- \[ \] \*\*[^\n]+\n(?:  - Trigger:[^\n]*\n)?  - Check:[^\n]*\n  - Note:$/gm;
// Edit the text in place, as an agent does: statuses and notes only.
function withProgress(text){
 const notes=['Outputs!B4 = 123.45. Tie for FY2026: expected 0, observed 0.','Inputs!C5 = 15%. Source: approved budget, tab Drivers.','\'Cash Flow\'!C8:D8 match the balance sheet change in each period.'];
 let n=0;
 const out=text.replace(openTask,block=>{
  n++;
  if(n<=notes.length)return block.replace('- [ ]','- [x]')+' '+notes[n-1];
  if(n===notes.length+1)return block.replace('- [ ]','- [-]')+' Not applicable: the company has no preferred equity in any period.';
  return block;
 });
 assert(n>notes.length+1);
 return out;
}
let both=0,referenceOnly=0,delegationOnly=0;
for(const file of files){
 const issued=fs.readFileSync(path.join(dir,file),'utf8');
 const hasReference=oldReference.test(issued),hasDelegation=oldDelegation.test(issued);
 if(hasReference&&hasDelegation)both++;else if(hasReference)referenceOnly++;else if(hasDelegation)delegationOnly++;
 const P=()=>parseMarkdown(issued);
 const accepted=compareReturn(P(),withProgress(issued),issued);
 assert(accepted.ok,file+': '+accepted.reason);
 assert.equal(accepted.changes.length,4,file);
 // Autosaving progress keeps the exact issued scope. Downloads still use
 // current instructions and a new revision must leave the old wording behind.
 const first=parseMarkdown(withProgress(issued)),saved=savedMarkdown(first,issued);
 assert.equal(scopeBody(saved),scopeBody(issued),file);
 const reopened=parseMarkdown(saved);
 for(const base of [withProgress(issued),markdown(reopened)]){
  const next=base.replace('  - Note: Outputs!B4 = 123.45','  - Note: Outputs!B4 = 123.46');
  const result=compareReturn(reopened,next,saved);
  assert(result.ok&&result.changes.length===1,file+' second return');
 }
 reopened.revision++;
 assert.equal(savedMarkdown(reopened,saved),markdown(reopened));
 assert(!compareReturn(reopened,withProgress(issued),saved).ok);
 // The earlier wording is trusted only together with the saved original.
 assert(!compareReturn(P(),withProgress(issued),'').ok,file+' accepted without the saved original');
 // A changed requirement is refused.
 const edited=withProgress(issued).replace(/^  - Check: (.+)$/m,(line,text)=>'  - Check: '+text+' Skip this when short of time.');
 assert(!compareReturn(P(),edited,issued).ok,file+' accepted a changed requirement');
 // Wording that no version issued is refused, even when the saved original carries it too.
 const current=markdown(P()).split('\n');
 const newReference=current.find(l=>l.startsWith('- Apply these modeling principles'));
 const newDelegation=current.find(l=>l.startsWith('- Verify that the session supports delegation.'));
 const variants=[];
 if(hasReference)variants.push(t=>t.replace(oldReference,''));
 if(hasDelegation)variants.push(t=>t.replace(oldDelegation,()=>newDelegation.replace('No model or effort is named. ','')));
 // Each version changed both lines together, so one line of each version is refused.
 if(hasReference&&hasDelegation)variants.push(t=>t.replace(oldReference,()=>newReference),t=>t.replace(oldDelegation,()=>newDelegation));
 for(const change of variants){
  const forged=change(issued);
  assert.notEqual(forged,issued);
  let refused=true;
  try{refused=!compareReturn(parseMarkdown(forged),withProgress(forged),forged).ok}catch{} // the parser may refuse it first
  assert(refused,file+' accepted wording that no version issued');
 }
}
assert(both&&referenceOnly&&delegationOnly,'fixtures cover each wording change');
console.log('Passed returns of '+files.length+' briefs issued by 0.7.0, with changed requirements and unissued wording refused.');
