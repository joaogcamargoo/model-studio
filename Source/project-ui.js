// A design reference is a snapshot, never a second editable project.
function referenceFields(value){
 const scopes=value?.scopes||defaultScopes;
 return '<section id="referencePanel" class="design-reference">'+
  '<div class="ref-heading">'+icon('layers')+'<strong>'+modelText('Design reference','Referência de design')+'</strong><span class="stretch"></span>'+
   btn('clearReference',modelText('Clear reference','Remover referência'),'close','light')+'</div>'+
  '<p class="ref-help">'+modelText('Use another project as a guide. Its financial data, tasks and permissions stay separate.','Use outro projeto como guia. Os dados financeiros, as tarefas e as permissões ficam separados.')+'</p>'+
  '<div class="ref-picker"><label class="field">'+modelText('Saved project','Projeto salvo')+'<select id="referenceProject"></select></label>'+
   btn('chooseReference',modelText('Choose file','Escolher arquivo'),'folder','btn',modelText('Choose a READ.md, Model Studio template or Excel workbook','Escolha um READ.md, modelo do Model Studio ou arquivo do Excel'))+'</div>'+
  '<input type="file" id="referenceFile" hidden accept=".md,.json,.xlsx,.xlsm">'+
  field('referenceLocation',modelText('Reference file, folder or URL','Arquivo, pasta ou URL de referência'),value?.location,modelText('Optional · paste a path or link','Opcional · cole um caminho ou link'))+
  '<div id="referenceOptions" hidden><div class="ref-snapshot"><span id="referenceSummary"></span>'+
   btn('refreshReference',modelText('Refresh snapshot','Atualizar cópia'),'swap','light')+'</div>'+
  '<p class="ref-help" id="referenceHint">'+modelText('For exact styling, give the agent a path or link to the example. Excel imports include sheet names only.','Para reproduzir o estilo, informe um caminho ou link que o agente possa abrir. Do Excel, apenas os nomes das abas são importados.')+'</p>'+
  '<fieldset><legend>'+modelText('What to follow','O que seguir')+'</legend><div class="ref-choices">'+
   Object.entries(referenceScopes).map(([k,pair])=>box('ref-'+k,modelText(...pair),scopes.includes(k))).join('')+'</div></fieldset>'+
  field('referenceNotes',modelText('Design notes','Orientações de design'),value?.notes,modelText('e.g. Keep the summary first and use the same chart styles.','Ex. Mantenha o resumo no início e use o mesmo estilo de gráficos.'),true)+
  '<details class="source-preview"><summary>'+modelText('Preview reference in READ.md','Ver referência no READ.md')+'</summary><pre id="referencePreview"></pre></details></div>'+
  '<div class="error" role="alert" id="referenceError"></div></section>';
}
function savedSnapshot(record){
 const linked=!!linkedDirectory;
 return referenceSnapshot(parseMarkdown(record.text),(linked?'folder/':'browser/')+record.id,linked?'Projects/'+record.id+'/READ.md':'');
}
function startReference(value,editor){
 const el=$('referenceProject');
 el.snapshot=value?copy(value):null;
 el.choices=new Map();
 const current=editor?id:'',folder=linkedDirectory;
 function fill(records){
  if(el!==$('referenceProject')||folder!==linkedDirectory)return;
  el.choices.clear();
  const rows=[['',modelText('No saved project','Nenhum projeto salvo')]];
  for(const record of records){
   if(record.id===current)continue;
   try{
    const snap=savedSnapshot(record);
    el.choices.set(record.id,snap);
    rows.push([record.id,snap.name+' · '+record.id]);
   }catch{} // A malformed brief must not prevent choosing another one.
  }
  let selected='';
  const snap=el.snapshot;
  if(snap?.name){
   const match=[...el.choices].find(([,v])=>v.key===snap.key);
   if(match)selected=match[0];
   else{
    selected='@snapshot';
    rows.push([selected,snap.name+modelText(' · saved outline',' · estrutura salva')]);
   }
  }
  el.innerHTML=options(rows,selected);
  updateReference();
 }
 fill([]);
 // Collect current names from this workspace only. Ignore late results after closing.
 api('list').then(({projects})=>fill(projects)).catch(err=>{
  if(el===$('referenceProject'))$('referenceError').textContent=err.message;
 });
}
function readReference(){
 const el=$('referenceProject');
 if(!el)return null;
 const location=flat(val('referenceLocation')),notes=flat(val('referenceNotes'));
 if(!el.snapshot?.name&&!location)return null;
 const scopes=Object.keys(referenceScopes).filter(k=>$('ref-'+k).checked);
 const r={...el.snapshot,location,notes,scopes};
 // A reloaded snapshot contains only the previously selected aspects. If the
 // user enables a new aspect, fill it from the saved project when available.
 const latest=el.choices.get(el.value);
 if(latest)for(const [k,scope] of Object.entries({order:'structure',direction:'structure',layout:'layout',method:'method'})){
  if(scopes.includes(scope)&&!el.snapshot?.scopes?.includes(scope)&&!r[k])r[k]=latest[k];
 }
 return r;
}
function updateReference(){
 const el=$('referenceProject'),r=readReference();
 $('referenceOptions').hidden=!r;
 document.querySelector('#referencePanel [data-a="clearReference"]').hidden=!r;
 document.querySelector('#referencePanel [data-a="refreshReference"]').hidden=!el.choices.has(el.value);
 $('referenceError').textContent='';
 $('referencePreview').textContent='';
 refreshRulePreview();
 if(!r)return;
 $('referenceHint').hidden=!r.name||!r.scopes.some(k=>k==='layout'||k==='presentation');
 $('referenceSummary').textContent=r.name?
  modelText('Saved outline · ','Estrutura salva · ')+r.name:
  modelText('The agent needs read access to this location.','O agente precisa de acesso de leitura a este local.');
 try{$('referencePreview').textContent=referenceLines(r).join('\n').trimEnd()}
 catch(e){$('referenceError').textContent=e.message}
}
function chooseSnapshot(snap,refresh=false){
 const el=$('referenceProject');
 el.snapshot=snap?copy(snap):null;
 if(!refresh){
  $('referenceLocation').value=snap?.location||'';
  $('referenceNotes').value='';
  for(const k of Object.keys(referenceScopes))$('ref-'+k).checked=defaultScopes.includes(k);
 }
 if(el.value!=='@snapshot')el.querySelector('option[value="@snapshot"]')?.remove();
 updateReference();
}
async function loadReferenceFile(input){
 const file=input.files?.[0];
 if(!file)return;
 const el=$('referenceProject');
 try{
  let snapshot;
  if(/\.xls[mx]$/i.test(file.name)){
   const tabs=await workbookTabs(file);
   if(!tabs.length)throw Error(modelText('Unable to read the sheet names. Enter the reference location instead.','Não foi possível ler os nomes das abas. Informe o caminho da referência.'));
   snapshot={name:file.name,order:tabs.map(flat).join(' → '),layout:'Excel',location:file.name};
  }else{
   if(file.size>4194304)throw Error(modelText('Choose a reference smaller than 4 MB.','Selecione uma referência menor que 4 MB.'));
   const raw=await file.text();
   const project=/\.json$/i.test(file.name)?unpackDesign(raw):parseMarkdown(raw);
   snapshot=referenceSnapshot(project);
  }
  if(el!==$('referenceProject'))return;
  el.querySelector('option[value="@snapshot"]')?.remove();
  el.add(new Option(snapshot.name+' · '+file.name,'@snapshot'));
  el.value='@snapshot';chooseSnapshot(snapshot);
 }catch(e){
  if(el===$('referenceProject'))$('referenceError').textContent=e.message;
 }finally{input.value=''}
}
document.addEventListener('change',e=>{
 const node=e.target;
 if(node.id==='referenceProject')chooseSnapshot(node.choices.get(node.value));
 if(node.id==='referenceFile')loadReferenceFile(node);
 if(node.closest('#referenceOptions')&&node.type==='checkbox')updateReference();
});
document.addEventListener('input',e=>{
 if(['referenceLocation','referenceNotes'].includes(e.target.id))updateReference();
});

// Project rows keep destructive actions independent of the open button.
function projectRow(record,i){
 try{
  const x=reviewLinkedChecks(parseMarkdown(record.text),record.id),s=stats(allTasks(x)),active=record.id===id;
  const status=modelLabel(x)+' · '+s.done+'/'+s.total+modelText(' complete',' concluídas')+' · '+record.id;
  return '<div class="project-row">'+choice('open:'+i,x.name,status,active)+
   (active?'':ico('referenceProject:'+i,'link',modelText('Use as design reference','Usar como referência de design')+' · '+x.name))+
   ico('deleteProject:'+i,'trash',modelText('Delete project','Excluir projeto')+' · '+x.name)+'</div>';
 }catch(e){return '<p class="error">'+esc(record.id+' · '+e.message)+'</p>'}
}
function assertSameProject(current,record){
 if(!current||current.id!==record.id||current.text!==record.text||current.mtime!==record.mtime){
  throw Error(modelText('This project changed or was removed. Reopen Projects to review the latest version.','Este projeto mudou ou foi removido. Reabra Projetos para conferir a versão atual.'));
 }
}
function removeLocal(key){
 if(ephemeral)sessionStorageFallback.delete(key);else localStorage.removeItem(key);
}
let deletingProject=false;
async function deleteProject(index){
 const record=records[index];
 if(!record||popup!=='projects'||deletingProject)return;
 const name=flat(parseMarkdown(record.text).name);
 const target=linkedDirectory?'Projects/'+record.id+'/READ.md':record.id;
 const message=linkedDirectory?
  modelText('Delete “'+name+'”? Only '+target+' will be deleted. The folder and all other files will stay in place. This cannot be undone.',
   'Excluir “'+name+'”? Apenas '+target+' será excluído. A pasta e todos os outros arquivos serão mantidos. Esta ação é irreversível.'):
  modelText('Delete “'+name+'” ('+target+') from this workspace? Its saved progress and notes will be lost. Templates and exported files will stay intact. This cannot be undone.',
   'Excluir “'+name+'” ('+target+') deste espaço de trabalho? O progresso e as anotações serão perdidos. Modelos e arquivos exportados serão mantidos. Esta ação é irreversível.');
 if(!await askConfirm(message,modelText('Delete project','Excluir projeto'),true))return;
 if(popup!=='projects'||records[index]!==record)return;
 deletingProject=true;
 const panel=$('overlay');
 panel.inert=true;
 try{
  const active=record.id===id;
  if(active&&record.text!==last)throw Error(modelText('The open project has changed. Reload it before deleting.','O projeto aberto mudou. Recarregue antes de excluir.'));
  await api('delete',{record});
  try{removeLocal(localRuleKey(record.id));removeLocal('ms-legacy-id:'+localRuleKey(record.id));removeLocal(approvalKey(record.id))}catch{}
  records=records.filter(r=>r.id!==record.id);
  if(active){
   clearTimeout(timer);resetFilter();tab='map';
   id='';last='';dirty=0;undo=null;
   try{removeLocal(lastKey)}catch{}
   // Never reopen a deleted draft if another file is invalid or unavailable.
   const blank=blankProject('fpa',modelText('Untitled model','Modelo sem título'));
   adopt({id:'',text:''},blank);
   await reloadSources();
   const next=records.find(r=>{try{parseMarkdown(r.text);return true}catch{return false}});
   if(next)adopt(next);
   else if(!linkedDirectory)await createRecord(blank);
  }
  await projects();
  toast(modelText('Project deleted','Projeto excluído'));
 }finally{
  panel.inert=false;deletingProject=false;
  if(popup==='projects')panel.querySelector('[data-a="close"]')?.focus({preventScroll:true});
 }
}
