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
 const current=dest.value.trim().replace(/^(['"])(.*)\1$/,'$2');
 const file=!current.includes('://')&&/\.(xlsx?|xls[mb]|xlt[xm]|ods|numbers|csv|pdf|docx|pptx|md)$/i.test(current)?current.split(/[\\/]/).pop():'';
 dest.value=path.replace(/\/+$/,'')+'/'+file;
 outputNote(nameOnly?modelText('Only the folder name is available. Check that the agent can find it in the workspace.','Apenas o nome da pasta está disponível. Confira se o agente consegue encontrá-la no espaço de trabalho.'):'');
 dest.focus();
 updateSourceView();
}
// Some desktop hosts expose the full path on a selected file. Use it only
// when the relative path confirms exactly which directory the user picked.
function selectedOutputPath(file){
 const relative=file?.webkitRelativePath||'';
 const name=relative.split('/')[0];
 const path=file?.path?.replace(/\\/g,'/');
 if(name&&relative.includes('/')&&/^(?:\/|[a-z]:\/)/i.test(path)&&path.endsWith('/'+relative)){
  return {path:path.slice(0,path.length-relative.length+name.length),nameOnly:false};
 }
 return {path:name,nameOnly:true};
}
async function chooseOutputFolder(){
 const dest=$('destination'),picker=$('outputFolderPicker');
 if(!dest||isUpdate({outputAction:val('outputAction')}))return;
 const previous=dest.value,root=workspaceHandles.get($('workspace'));
 const active=()=>dest.isConnected&&dest.value===previous&&!isUpdate({outputAction:val('outputAction')});
 picker.onchange=()=>{
  const {path,nameOnly}=selectedOutputPath(picker.files[0]);
  picker.value='';
  if(!active())return;
  if(path)setOutputFolder(path,nameOnly);
  else outputNote(modelText('The picker did not return a folder name. For an empty folder, enter its location here.','O seletor não informou o nome da pasta. Se estiver vazia, informe o caminho aqui.'));
 };
 let folder;
 try{folder=await pickSetupFolder('model-studio-output',picker)}
 catch(e){
  if(active())outputNote(modelText('Unable to open the folder picker. Check folder access or enter a location.','Não foi possível abrir o seletor. Confira a permissão de acesso ou informe o destino.'));
  return;
 }
 if(!folder||!active())return;
 let parts=null;
 if(root?.resolve){
  try{parts=await root.resolve(folder)}catch{} // Workspace permission may have expired.
 }
 if(!active())return;
 if(parts&&root===workspaceHandles.get($('workspace')))setOutputFolder(parts.join('/')||'.');
 else if(/^(?:\/|[a-z]:[\\/])/i.test(folder.path))setOutputFolder(folder.path.replace(/\\/g,'/'));
 else setOutputFolder(folder.name,true);
}
