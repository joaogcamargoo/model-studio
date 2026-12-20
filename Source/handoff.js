// Project identities belong to saved work, never to a reusable design.
// Revision tracks instructions and requirements. Progress and canvas position may change in a return.
const handoffInstruction='- Keep Project ID, Export revision and all requirements unchanged. Return this READ.md with task status and Note updates. Cite workbook evidence as Sheet!B6 or \'Cash Flow\'!C8:D8. For an exact saved value use Outputs!B4 = 123.45 or Inputs!C5 = 15%. Include the test, period, expected and observed result. Explain every N/A. A reviewer checks the evidence separately.';
function evidenceIssue(t){
 if(t.status===' ')return '';
 const n=(t.note||'').trim();
 if(n.length<3||/^(?:done|complete[dt]?|ok|pass(?:ed)?|yes|true|n\/?a|tbd|todo|none|no evidence|no source available|verified|checked|feito|conclu[ií]do|verificado|sem evidência|[-?.…]+)[.! ]*$/i.test(n))
  return t.status==='-'?modelText('Reason required','Justificativa obrigatória'):modelText('Evidence required','Evidência obrigatória');
 if(/^(BLOCKED|DEVIATION)\b/i.test(n))return modelText('Unresolved exception','Exceção pendente');
 return '';
}
function scopeBody(text){
 const body=[];
 let note=false;
 for(const line of text.replace(/\r\n?/g,'\n').split('\n')){
  if(line==='## Project notes')break;
  if(note&&line.startsWith('    '))continue;
  note=line.startsWith('  - Note:');
  if(note||!line.trim()||/^(?:<!-- (?:Canvas|Selection) |Project ID: |Export revision: )/.test(line))continue;
  body.push(line.trimEnd().replace(/^- \[[ xX-]\] \*\*/,'- [ ] **'));
 }
 return body.join('\n');
}
// Each entry rewrites the current brief into the exact text that an earlier
// version issued for the same settings. A version changes several lines at once,
// so each entry applies all of that version's wording together.
const issuedAs=text=>()=>text;
const retiredReference=text=>text.replace(deliveryCopy.reference,issuedAs(previousReferenceInstruction));
const earlierWordings=[
 // v0.5.1 to v0.7.0: the CFI page reference, and the Maestro line from before the Model and effort field.
 (p,text)=>flat(p.agentModel)?retiredReference(text):retiredReference(text).replace(maestroDelegation(p),issuedAs(retiredDelegation)),
 // v0.5.0: the same reference and the gap instruction from before the reviewer note on gaps.
 (p,text)=>retiredReference(text).replace(guideCopy.gaps,issuedAs(previousGapInstruction)).replace('\n> '+reviewerText.gaps,'')
];
// Progress autosaves share a revision with the issued brief. Keep its original
// instructions in the backing record so the next return still has an exact
// baseline after reload. Previews and new downloads use the current wording.
function savedMarkdown(p,issued=''){
 const text=markdown(p);
 if(!p.projectId||!issued||!p.stages.length)return text;
 if(![previousReferenceInstruction,previousGapInstruction,retiredDelegation].some(line=>issued.includes(line)))return text;
 const header=issued.split('\n## Agent instructions',1)[0].split(/\r?\n/);
 if(!header.includes('Project ID: '+p.projectId)||!header.includes('Export revision: '+p.revision))return text;
 const scope=scopeBody(issued.replace(/^\uFEFF/,''));
 // Keep the substitutions out of user fields, task notes and project notes.
 const start=text.indexOf('\n## Agent instructions\n'),end=text.indexOf('\n## ',start+1);
 for(const older of earlierWordings){
  const candidate=text.slice(0,start)+older(p,text.slice(start,end))+text.slice(end);
  if(scopeBody(candidate)===scope)return candidate;
 }
 return text;
}
// A previous version may have issued different wording for identical settings.
// Only trust it when the saved original and the returned scope match exactly.
function matchesSavedBrief(p,q,issued,returned,current){
 if(!issued||scopeBody(issued.replace(/^\uFEFF/,''))!==returned)return false;
 // v0.5.0 introduced the reviewer handoff. From then on, accept only the exact
 // wording of a released version.
 if(issued.includes(reviewerText.handoff)&&!earlierWordings.some(older=>returned===older(p,current)))return false;
 try{
  const original=parseMarkdown(issued.replace(/^\uFEFF/,''));
  return original.projectId===p.projectId&&original.revision===p.revision&&scopeBody(markdown(q))===current;
 }catch{return false}
}
// An agent cannot waive an integrity check that a reviewer never waives.
// Its N/A reopens the check with the agent's note. The owner can then mark it N/A in the app.
const integrityCheck=t=>t.essential&&essentialChecks.has(t.id);
function returnIssue(from,to){
 const issue=evidenceIssue(to);
 if(issue)return issue;
 return to.status==='-'&&from.status!=='-'&&integrityCheck(from)?modelText('★ check: N/A needs your approval','Verificação ★: N/A exige sua aprovação'):'';
}
function compareReturn(p,text,issued=''){
 const mismatch=reason=>({ok:false,reason});
 let q;
 try{q=parseMarkdown(text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n'))}
 catch(e){return mismatch(e.message)}
 if(!p.projectId||!q.projectId)return mismatch(modelText('Missing project ID. Import this legacy brief as a separate project.','ID ausente. Importe este documento antigo como projeto separado.'));
 if(p.projectId!==q.projectId)return mismatch(modelText('Different project ID','ID de outro projeto')+' · '+q.projectId);
 const before=new Map(),after=new Map();
 for(const [project,map] of [[p,before],[q,after]])for(const stage of project.stages)for(const task of stage.tasks){
  map.set(task.id,{stage:stage.id,task});
 }
 const missing=[],added=[],edited=[],changes=[];
 for(const [key,{stage,task:t}] of before){
  const item=after.get(key);
  if(!item){missing.push(key);continue}
  const u=item.task;
  if(stage!==item.stage||['title','detail','kind','essential'].some(k=>flat(t[k])!==flat(u[k])))edited.push(key);
  if(t.status!==u.status||t.note.trimEnd()!==u.note.trimEnd())changes.push({id:key,from:t,to:u});
 }
 for(const key of after.keys())if(!before.has(key))added.push(key);
 const issues=[];
 if(q.revision!==p.revision)issues.push(modelText('Different revision','Revisão diferente')+' · '+q.revision+' / '+p.revision);
 if(missing.length)issues.push(modelText('Missing','Ausentes')+' · '+missing.join(', '));
 if(added.length)issues.push(modelText('Added','Adicionadas')+' · '+added.join(', '));
 if(edited.length)issues.push(modelText('Changed','Alteradas')+' · '+edited.join(', '));
 if(!issues.length){
  const current=scopeBody(markdown(p)),returned=scopeBody(text.replace(/^\uFEFF/,''));
  if(current!==returned&&!matchesSavedBrief(p,q,issued,returned,current))issues.push(modelText('The instructions, settings or task order changed.','As instruções, configurações ou a ordem das tarefas mudaram.'));
 }
 if(issues.length)return mismatch(issues.join('\n'));
 return {ok:true,changes,context:q.context!==p.context?q.context:''};
}
