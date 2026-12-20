// Identity is separate from the folder name and browser record key.
const newProjectId=()=>globalThis.crypto?.randomUUID?.()||unique()+'-'+unique();
let currentVersion=null,reviewBook=null,reviewSignoffs=new Map(),pendingReturn=null;
// A shared file can be edited while the app is closed. Only local decisions
// count as approval. Keep IDs, never the linked workbook or evidence notes.
const approvalKey=key=>'ms-approved-na:'+localRuleKey(key);
const pendingExclusions=new Map();
function reviewLinkedChecks(p,key,pending){
 if(!linkedDirectory||!key)return p;
 let saved;
 try{saved=JSON.parse(local(approvalKey(key))||'null')}catch{}
 const approved=saved&&saved.projectId===p.projectId&&saved.revision===p.revision&&Array.isArray(saved.ids)?saved.ids:[];
 for(const t of allTasks(p)){
  if(t.status!=='-'||!integrityCheck(t)||approved.includes(t.id))continue;
  const issue=returnIssue({...t,status:' '},t);
  if(issue){t.status=' ';pending?.set(t.id,issue)}
 }
 return p;
}
function rememberApprovals(p,key){
 if(!linkedDirectory||!key)return;
 const ids=allTasks(p).filter(t=>t.status==='-'&&integrityCheck(t)).map(t=>t.id);
 const slot=approvalKey(key);
 if(ids.length){
  const value=JSON.stringify({projectId:p.projectId,revision:p.revision,ids});
  if(local(slot)!==value&&local(slot,value)!==value)toast(modelText('Approval could not be saved locally. Review this exclusion when reconnecting.','Não foi possível salvar a aprovação localmente. Confira a exclusão ao reconectar.'));
 }else if(local(slot))removeLocal(slot);
}
function clearReview(){
 reviewBook=null;reviewSignoffs.clear();pendingReturn=null;
}
function beginVersion(p,key){
 if(!p.projectId){
  // Give legacy records a consistent ID without rewriting a user's linked file on open.
  const slot='ms-legacy-id:'+localRuleKey(key);
  p.projectId=(key&&local(slot))||newProjectId();p.revision=1;
  if(key)local(slot,p.projectId);
 }
 pendingExclusions.clear();
 reviewLinkedChecks(p,key,pendingExclusions);
 // Forget approvals as soon as the linked task is reopened or removed.
 rememberApprovals(p,key);
 currentVersion={id:p.projectId,revision:p.revision,body:scopeBody(markdown(p)),context:p.context};
 clearReview();
}
function revisionText(p,commitVersion=false){
 const text=markdown(p);
 if(!currentVersion||currentVersion.id!==p.projectId)return text;
 const body=scopeBody(text),changed=body!==currentVersion.body||p.context!==currentVersion.context;
 const next=currentVersion.revision+(changed?1:0);
 if(commitVersion){
  if(changed)clearReview();
  currentVersion={id:p.projectId,revision:next,body,context:p.context};
  p.revision=next;
 }
 return text.replace(/^Export revision: \d+$/m,'Export revision: '+next);
}
function reviewPanel(p){
 const pending=allTasks(p).filter(t=>t.status===' '&&pendingExclusions.has(t.id)).map(t=>t.id);
 return '<section class="review-panel"><div class="review-top"><strong>'+modelText('Return review','Revisão da entrega')+'</strong><span>'+modelText('Revision ','Revisão ')+p.revision+'</span></div>'+
  (pending.length?'<p class="review-error">'+modelText('Linked N/A requests remain open. Review the notes in Checklist.','Os pedidos de N/A da pasta vinculada continuam em aberto. Confira as notas na lista de tarefas.')+' '+esc(pending.join(', '))+'</p>':'')+
  '<p class="review-id">'+modelText('Project ID','ID do projeto')+' · '+esc(p.projectId)+'</p>'+
  '<div class="review-tools">'+btn('reviewReturn',modelText('Compare READ.md','Comparar READ.md'),'import')+
  btn('reviewWorkbook',modelText('Check workbook','Conferir planilha'),'verify')+'</div>'+
  '<input hidden type="file" id="returnedBrief" accept=".md,text/markdown,text/plain"><input hidden type="file" id="reviewWorkbookFile" accept=".xlsx,.xlsm">'+
  '<div id="returnReview" hidden role="status"></div><div id="evidenceChecks"></div></section>';
}
function returnPanel(text){
 const root=$('returnReview');
 const result=compareReturn(P,text,last);
 pendingReturn=null;
 root.hidden=false;
 if(!result.ok){
  root.innerHTML='<strong class="review-error">'+modelText('Cannot apply this return','Não é possível aplicar esta entrega')+'</strong><p>'+esc(result.reason)+'</p>';
  return;
 }
 const updates=result.changes;
 pendingReturn=result;
 const invalid=updates.filter(c=>returnIssue(c.from,c.to));
 const detail=updates.map(({from,to})=>'<li><strong>'+esc(to.id)+'</strong> <span class="mono">['+from.status+'] → ['+to.status+']</span> '+esc(scopedTask(P,from).title)+
  (from.note?'<del>'+esc(from.note)+'</del>':'')+'<p>'+esc(to.note)+'</p><span class="review-error">'+esc(returnIssue(from,to))+'</span></li>').join('');
 root.innerHTML='<strong>'+modelText('Matches this project and revision','Projeto e revisão conferem')+'</strong>'+
  (updates.length?'<details><summary>'+updates.length+modelText(' task changes',' alterações de tarefas')+'</summary><ul>'+detail+'</ul></details>':'<p>'+modelText('No progress changes.','Nenhuma alteração no progresso.')+'</p>')+
  (result.context?'<details><summary>'+modelText('Returned project notes · preview only','Notas do projeto devolvido · apenas visualização')+'</summary><p>'+esc(result.context)+'</p></details>':'')+
  (invalid.length?'<p class="review-error">'+invalid.length+modelText(' tasks will reopen for missing evidence, unresolved exceptions or N/A on a ★ check.',' tarefas serão reabertas por falta de evidência, exceções pendentes ou N/A em uma verificação ★.')+'</p>':'')+
  (updates.length?'<p>'+modelText('Apply the listed statuses and notes only. This replaces local progress for those tasks.','Aplicar apenas os status e as anotações listados. Isso substitui o progresso local dessas tarefas.')+'</p>'+btn('applyReturn',modelText('Apply progress','Aplicar progresso'),'','btn prime'):'');
}
function applyReturn(){
 if(!pendingReturn?.ok||!pendingReturn.changes.length)return;
 checkpoint();
 for(const {from,to} of pendingReturn.changes){
  const reopen=returnIssue(from,to);
  from.note=to.note;
  from.status=reopen?' ':to.status;
  reviewSignoffs.delete(from.id);
 }
 pendingReturn=null;
 schedule();render();showBrief();
 toast(modelText('Progress applied. Review the evidence below.','Progresso aplicado. Confira as evidências abaixo.'));
}
function checkStatus(t){
 const issue=evidenceIssue(t);
 if(issue)return {status:'failed',reason:issue};
 if(t.status==='-')return {status:'manual',reason:modelText('Confirm the exclusion.','Confirme a exclusão.')};
 if(!/!\$?[a-z]+\$?\d/i.test(t.note)){
  if(/!\$?[a-z]+:|(?:^|[\s(])\$?[a-z]{1,3}\$?\d+\s*[:=]/i.test(t.note))return checkWorkbookEvidence(t.note,null);
  return {status:'manual',reason:modelText('Review the cited source directly.','Confira a fonte citada diretamente.')};
 }
 if(!reviewBook)return {status:'unverified',reason:modelText('Select the workbook to check the cited cells.','Selecione a planilha para conferir as células citadas.')};
 return checkWorkbookEvidence(t.note,reviewBook);
}
function displayEvidence(){
 const target=$('evidenceChecks');
 if(!target)return;
 const closed=allTasks(P).filter(t=>t.status!==' ');
 const rows=closed.map(t=>({t,...checkStatus(t)}));
 const groups=[
  ['failed',modelText('Needs correction','Exige correção')],
  ['unverified',modelText('Unchecked references','Referências pendentes')],
  ['manual',modelText('Source or exclusion review','Revisão da fonte ou exclusão')],
  ['supported',modelText('Workbook references matched','Referências conferidas')]
 ];
 const small=reviewBook?'<div class="review-file">'+icon('book')+'<span>'+esc(reviewBook.name)+'</span>'+ico('forgetWorkbook','close',modelText('Remove workbook','Remover planilha'))+'</div>':'';
 const verified=rows.filter(r=>reviewSignoffs.get(r.t.id)===r.t.note).length;
 target.innerHTML=small+'<p>'+modelText('Compare a returned brief, then check its citations against saved Excel values. Use ','Compare as instruções devolvidas e confira as citações nos valores salvos do Excel. Use ')+
  '<code>Outputs!B4 = 123.45</code>'+modelText(' for an exact value. Formulas are not recalculated.',' para conferir um valor exato. As fórmulas não são recalculadas.')+'</p>'+
  (closed.length?'<div class="review-count">'+modelText('Verified by you this session','Verificadas por você nesta sessão')+' <strong id="verifiedCount">'+verified+' / '+closed.length+'</strong></div>'+
  '<p>'+modelText('Confirm each conclusion only after independently checking its source, method and result. A matching cell alone cannot verify a task.','Confirme cada conclusão só após conferir a fonte, o método e o resultado de forma independente. Uma célula correspondente não valida a tarefa por si só.')+'</p>':'')+
  groups.map(([status,title])=>{
   const matches=rows.filter(r=>r.status===status);
   if(!matches.length)return '';
   return '<details class="review-group '+status+'"><summary>'+title+' · '+matches.length+'</summary><ul>'+matches.map(({t,reason})=>
    '<li><strong>'+esc(t.id)+'</strong> '+esc(scopedTask(P,t).title)+'<p>'+esc(t.note)+'</p><small>'+esc(reason)+'</small>'+
    (status==='supported'||status==='manual'?'<label><input type="checkbox" data-verify="'+esc(t.id)+'" '+(reviewSignoffs.get(t.id)===t.note?'checked':'')+'>'+modelText('I independently verified this task','Verifiquei esta tarefa de forma independente')+'</label>':
     btn('reopenEvidence:'+t.id,modelText('Reopen task','Reabrir tarefa'),'','light'))+'</li>').join('')+'</ul></details>';
  }).join('');
}
function changeProgress(t,status){
 const issue=evidenceIssue({...t,status});
 if(issue){
  const note=$('nt-'+t.id);
  $('ck-'+t.id).checked=t.status==='x';
  note.hidden=false;note.focus();
  toast(issue+' · '+t.id);
  return;
 }
 checkpoint();t.status=status;pendingExclusions.delete(t.id);reviewSignoffs.delete(t.id);schedule();redraw();
}
async function loadReviewFile(input){
 const file=input.files[0];input.value='';
 if(!file)return;
 const root=$('returnReview');
 pendingReturn=null;
 root.hidden=false;
 root.textContent=modelText('Checking file…','Conferindo arquivo…');
 const request={};
 root.request=request;
 try{
  if(input.id==='returnedBrief'){
   if(file.size>4194304)throw Error(modelText('Choose a brief under 4 MB.','Escolha um documento com menos de 4 MB.'));
   const text=await file.text();
   if(input.isConnected&&root.request===request)returnPanel(text);
  }else{
   reviewBook=null;reviewSignoffs.clear();displayEvidence();
   const book=await readEvidenceWorkbook(file);
   if(!input.isConnected||root.request!==request)return;
   const expected=flat(isUpdate(P)?P.modelFile:P.destination).split(/[\\/]/).pop();
   if(/\.xls[xm]$/i.test(expected)&&expected.toLowerCase()!==file.name.toLowerCase()){
    const ok=await askConfirm(modelText('The brief names “'+expected+'”. Check “'+file.name+'” as a copy of this workbook?','O documento indica “'+expected+'”. Conferir “'+file.name+'” como cópia desta planilha?'),modelText('Check copy','Conferir cópia'));
    if(!input.isConnected||root.request!==request)return;
    if(!ok){root.hidden=true;return}
   }
   reviewBook=book;root.hidden=true;
   displayEvidence();
  }
 }catch(e){if(input.isConnected&&root.request===request)root.textContent=e.message}
}
document.addEventListener('change',e=>{
 const input=e.target;
 if(input.id==='returnedBrief'||input.id==='reviewWorkbookFile')loadReviewFile(input);
 if(input.dataset.verify){
  const t=task(input.dataset.verify);
  if(input.checked)reviewSignoffs.set(t.id,t.note);
  else reviewSignoffs.delete(t.id);
  $('verifiedCount').textContent=reviewSignoffs.size+' / '+allTasks(P).filter(t=>t.status!==' ').length;
 }
});
