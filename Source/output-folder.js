// This picker supplies a location to the brief. Only the destination text is saved.
function outputNote(message){
 const note=$('outputFolderNote');
 note.textContent=message;
 note.dataset.forValue=$('destination').value;
 note.hidden=!message;
}
function setOutputFolder(path,nameOnly=false){
 const dest=$('destination');
 if(!dest||isUpdate({outputAction:val('outputAction')}))return;
 if(!path||/[\r\n]/.test(path)){
  outputNote(modelText('This folder has no usable name. Choose another folder.','Não foi possível usar o nome desta pasta. Escolha outra pasta.'));
  return;
 }
 const current=dest.value.trim();
 const file=!current.includes('://')&&/\.(xlsx?|xls[mb]|xlt[xm]|ods|numbers|csv|pdf|docx|pptx|md)$/i.test(current)?current.split(/[\\/]/).pop():'';
 dest.value=path.replace(/\/+$/,'')+'/'+file;
 outputNote(nameOnly?modelText('The browser shared only the folder name. Check that the agent can find it in the workspace.','O navegador informou apenas o nome da pasta. Confira se o agente consegue encontrá-la no espaço de trabalho.'):'');
 closeOutputBrowser();
 dest.focus();
 updateSourceView();
}
async function chooseOutputFolder(){
 const dest=$('destination'),picker=$('outputFolderPicker');
 if(!dest||isUpdate({outputAction:val('outputAction')}))return;
 if(!$('outputBrowser').hidden){closeOutputBrowser(true);return}
 if(window.claude){
  const desktop=desktopApi||await desktopReady;
  if(!dest.isConnected||isUpdate({outputAction:val('outputAction')}))return;
  if(desktop?.fs?.readdir){browseOutputFolders();return}
 }
 if(window.showDirectoryPicker&&!window.claude){
  try{
   const folder=await window.showDirectoryPicker({mode:'read',id:'model-studio-output'});
   const root=workspaceHandles.get($('workspace')),previous=dest.value;
   let parts=null;
   if(root?.resolve){
    try{parts=await root.resolve(folder)}catch{} // Access to the workspace may have expired.
   }
   if(!dest.isConnected||dest.value!==previous)return;
   if(parts&&root===workspaceHandles.get($('workspace')))setOutputFolder(parts.join('/')||'.');
   else setOutputFolder(folder.name,true);
   return;
  }catch(e){
   if(e.name==='AbortError'||!dest.isConnected)return;
   if(!['SecurityError','TypeError'].includes(e.name)){
    outputNote(modelText('Unable to open the folder. Check folder access and try again.','Não foi possível abrir a pasta. Confira a permissão de acesso e tente novamente.'));
    return;
   }
  }
 }
 // Unlike the source inventory, the fallback only needs the directory name.
 if(!('webkitdirectory' in picker)){
  outputNote(modelText('Folder selection is unavailable here. Try a desktop browser or enter a location.','O seletor de pastas não está disponível aqui. Use um navegador de computador ou informe o destino.'));
  return;
 }
 picker.value='';
 picker.onchange=()=>{
  const name=picker.files[0]?.webkitRelativePath?.split('/')[0];
  picker.value='';
  if(name&&dest.isConnected)setOutputFolder(name,true);
 };
 picker.click();
}
function closeOutputBrowser(focus=false){
 const panel=$('outputBrowser'),button=document.querySelector('[data-a="chooseOutputFolder"]');
 panel.hidden=true;
 panel.replaceChildren();
 button.setAttribute('aria-expanded','false');
 if(focus)button.focus();
}
// In an installed Claude app browse one directory at a time. Never open a file,
// scan subtrees or create a project in the selected folder.
function browseOutputFolders(){
 const panel=$('outputBrowser'),trigger=document.querySelector('[data-a="chooseOutputFolder"]');
 const places=[
  [modelText('Documents','Documentos'),'~/Documents'],
  [modelText('Downloads','Downloads'),'~/Downloads'],
  [modelText('Desktop','Mesa'),'~/Desktop'],
  [modelText('Home','Pasta pessoal'),'~'],
  [modelText('Volumes','Volumes'),'/Volumes']
 ];
 if(linkedDirectory?.path)places.unshift([modelText('Linked projects','Projetos vinculados'),linkedDirectory.path]);
 const history=[];
 function control(text,css,action,symbol=''){
  const button=document.createElement('button');
  button.type='button';button.className=css;
  button.innerHTML=icon(symbol)+'<span>'+esc(text)+'</span>';
  button.onclick=action;
  return button;
 }
 async function render(){
  const path=history.at(-1);
  const head=document.createElement('div'),list=document.createElement('div'),foot=document.createElement('div');
  head.className='output-head';list.className='output-list';foot.className='output-actions';
  if(path)head.append(control(modelText('Back','Voltar'),'light',()=>{history.pop();render()}));
  const title=document.createElement('strong');
  title.textContent=path||modelText('Choose a location','Escolha um local');
  head.append(title);
  foot.append(control(modelText('Cancel','Cancelar'),'btn',()=>closeOutputBrowser(true)));
  panel.replaceChildren(head,list,foot);
  const row=(name,next)=>control(name,'output-row',()=>{history.push(next);render()},'folder');
  if(!path){
   for(const [label,location] of places)list.append(row(label,location));
   list.firstChild.focus({preventScroll:true});
  }else{
   const use=control(modelText('Use this folder','Usar esta pasta'),'btn prime',()=>setOutputFolder(path));
   use.disabled=true;foot.append(use);
   head.firstChild.focus({preventScroll:true});
   list.textContent=modelText('Opening folder…','Abrindo pasta…');
   try{
    const folders=[];
    for await(const item of deskDir(path).values()){
     if(item.kind==='directory'&&!item.name.startsWith('.')&&!/[\/\r\n]/.test(item.name))folders.push(item.name);
    }
    if(!list.isConnected)return;
    folders.sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
    list.replaceChildren(...folders.map(name=>row(name,path+'/'+name)));
    if(!folders.length){
     list.setAttribute('role','status');
     list.textContent=modelText('No subfolders','Nenhuma subpasta');
    }
    use.disabled=false;
   }catch{
    list.setAttribute('role','alert');
    list.textContent=modelText('Cannot open this folder. Check file access in the app’s Permissions menu or choose another folder.','Não foi possível abrir a pasta. Confira o acesso aos arquivos no menu Permissões do app ou escolha outra pasta.');
   }
  }
  if(panel.isConnected)panel.scrollIntoView({block:'nearest'});
 }
 panel.hidden=false;
 trigger.setAttribute('aria-expanded','true');
 trigger.setAttribute('aria-controls',panel.id);
 render();
}

