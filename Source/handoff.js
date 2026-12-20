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
// A previous version may have issued different wording for identical settings.
// Only trust it when the saved original and the returned scope match exactly.
function matchesSavedBrief(p,q,issued,returned,current){
 if(!issued||scopeBody(issued.replace(/^\uFEFF/,''))!==returned)return false;
 // v0.5.0 already included the reviewer handoff. Accept only its exact prior wording,
 // or the Maestro delegation line issued before the Model and effort field.
 if(issued.includes(reviewerText.handoff)){
  const previous=current.replace(guideCopy.gaps,previousGapInstruction).replace('\n> '+reviewerText.gaps,'');
  if(returned!==previous&&(flat(p.agentModel)||returned!==current.replace(maestroDelegation(p),retiredDelegation)))return false;
 }
 try{
  const original=parseMarkdown(issued.replace(/^\uFEFF/,''));
  return original.projectId===p.projectId&&original.revision===p.revision&&scopeBody(markdown(q))===current;
 }catch{return false}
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
