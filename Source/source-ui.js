// The picker records a location for the agent. It never changes the Projects sync directory.
const sourceLabel=pair=>modelText(...pair);
function evidenceField(p){
 const choices=[
  ['',modelText('Unspecified','Não definido')],
  ['Public disclosures',modelText('Public disclosures','Divulgações públicas')],
  ['Internal records',modelText('Internal records','Registros internos')]
 ];
 return '<label class="field">'+modelText('Evidence scope','Escopo das evidências')+
  '<select id="evidenceScope" aria-describedby="evidenceHelp">'+options(choices,p.evidenceScope||'')+'</select>'+
  '<small id="evidenceHelp"></small></label>';
}
function evidenceHelp(scope){
 if(scope==='Public disclosures')return modelText('Check published statements, notes and filings. Flag gaps in public data.','Confira demonstrações, notas e relatórios publicados. Sinalize as lacunas nos dados públicos.');
 if(scope==='Internal records')return modelText('Trace totals to authorized company records. Keep checks open when evidence is missing.','Confira os totais nos registros internos autorizados. Mantenha as verificações em aberto quando faltarem evidências.');
 return modelText('Choose the evidence available for the checks in READ.md.','Escolha as evidências disponíveis para as verificações do READ.md.');
}
const actionChoices=()=>[
 ['Unspecified',modelText('Unspecified · separate output','Não definido · saída separada')],
 ['Create new model',modelText('Create new model','Criar novo modelo')],
 ['Update existing model',modelText('Update existing model','Atualizar modelo existente')]
];
function actionHelp(p){
 if(!hasAction(p))return modelText('By default, authorized builds use a separate copy.','Por padrão, a criação autorizada usa uma cópia separada.');
 if(p.calculations!=='Calculate and build')return modelText('This records the intended action. Only Calculate and build allows changes to a model.','A escolha registra a intenção. Só o modo de cálculo e construção permite alterar o modelo.');
 if(isUpdate(p)){
  if(p.model==='No model yet')return modelText('Select an existing starting model before updating. The brief blocks changes until then.','Escolha um modelo inicial existente. As instruções impedem alterações até a escolha.');
  return canTarget(p)?modelText('The agent will back up and update only the named workbook.','O agente deve criar uma cópia de segurança e atualizar apenas a planilha indicada.'):modelText('Enter the starting workbook. Without a target, READ.md blocks changes.','Indique a planilha inicial. Sem esse destino, o READ.md impede alterações.');
 }
 if(flat(p.destination)&&flat(p.destination)===flat(p.modelFile))return modelText('Choose an output path different from the starting workbook.','Selecione um destino diferente da planilha inicial.');
 return modelText('The agent will create a separate model and leave the original unchanged.','O agente deve criar outro modelo e preservar o original.');
}
function referenceInput(key,title,value,hint,files){
 const list=files.length?'<datalist id="'+key+'-files">'+files.map(name=>'<option value="'+esc(name)+'"></option>').join('')+'</datalist>':'';
 return '<label class="field">'+esc(title)+'<input type="text" id="'+key+'" value="'+esc(value)+'" placeholder="'+esc(hint)+'"'+(list?' list="'+key+'-files"':'')+'></label>'+list;
}
function deliveryLabel(p){
 return isUpdate(p)?modelText('Update scope or delivery instructions','Escopo da atualização ou instruções de entrega'):modelText('Output location or delivery instructions','Destino ou instruções de entrega');
}
function sourceFields(p,editor){
 const files=[...new Set((p.inventory||[]).filter(x=>x.startsWith('File · ')).map(x=>x.slice(7)))];
 const sources=activeData(p);
 const rows=dataKinds.map(k=>{
  const selected=sources.includes(k),label=sourceLabel(k.label),ref=k.key+'Ref';
  const input=referenceInput(ref,label+' · '+modelText('reference','referência'),p[ref],sourceLabel(k.hint),files.filter(f=>k.files.test(f)));
  return '<div class="data-kind">'+box('use-'+k.key,label,selected)+'<div id="ref-'+k.key+'"'+(selected?'':' hidden')+'>'+input+'</div></div>';
 }).join('');
 const output='<div class="source-panel"><strong>'+modelText('Model output','Destino do modelo')+'</strong>'+
  '<div class="specgrid"><label class="field">'+modelText('Output action','Ação de saída')+'<select id="outputAction" data-spec="outputAction">'+options(actionChoices(),p.outputAction||'Unspecified')+'</select></label>'+
  referenceInput('modelFile',modelText('Starting workbook','Planilha inicial'),p.modelFile,modelText('Workbook path or URL','Caminho ou link da planilha'),files.filter(f=>dataKinds.find(k=>k.key==='sheet').files.test(f)))+'</div>'+
  '<div class="delivery" data-purpose="'+(isUpdate(p)?'update':'create')+'"><div class="workspace-path">'+
  field('destination',deliveryLabel(p),p.destination,isUpdate(p)?modelText('Target tabs, ranges and changes','Abas, intervalos e alterações'):modelText('Folder, filename or sheet URL','Pasta, nome do arquivo ou link'))+
  btn('chooseOutputFolder',modelText('Choose folder','Escolher pasta'),'folder','btn',modelText('Choose folder for output','Escolher pasta de destino'))+'</div>'+
  '<input type="file" id="outputFolderPicker" webkitdirectory multiple hidden>'+
  '<p class="source-note" id="outputFolderNote" role="status" hidden></p></div>'+
  '<p class="source-note" id="explain-outputAction" aria-live="polite">'+esc(actionHelp(p))+'</p></div>';
 const linkPath=linkedDirectory?.path&&id&&editor?linkedDirectory.path+'/'+id:'';
 const workspace='<div class="source-panel"><strong>'+modelText('Financial data sources','Fontes de dados financeiros')+'</strong>'+
  evidenceField(p)+
  '<p class="source-note">'+modelText('Select one or more sources for READ.md. Add the Financial data sources block for a mapping and reconciliation checklist.','Escolha as fontes para o READ.md. Para mapear e conciliar os dados, adicione o bloco Fontes de dados financeiros.')+'</p>'+
  '<div class="workspace-path">'+field('workspace',modelText('Workspace folder','Pasta no espaço de trabalho'),p.workspace,modelText('./Finance or an absolute path','./Financeiro ou caminho absoluto'))+
  btn('chooseSourceFolder',modelText('Choose folder','Escolher pasta'),'folder')+'</div>'+
  '<div class="workspace-choices">'+btn('workspaceRoot',modelText('Use workspace root','Usar pasta raiz'),'','light')+
  (linkPath?btn('workspaceProject',modelText('Use linked project folder','Usar pasta do projeto vinculado'),'link','light'):'')+'</div>'+
  '<p class="source-note" id="workspaceNote">'+modelText('Relative paths start in the agent’s workspace. The folder picker supplies a name. Edit it to include parent folders if needed.','Caminhos relativos começam no espaço do agente. O seletor informa o nome da pasta. Inclua as pastas superiores se necessário.')+'</p>'+
  '<div class="source-choices">'+rows+'</div>'+
  '<p class="source-note">'+modelText('Use connection names only. Keep passwords and keys out of READ.md. Files and folders are references for the agent.','Use apenas nomes de conexão. Não inclua senhas ou chaves no READ.md. Os arquivos e as pastas são referências para o agente.')+'</p>'+
  field('source',modelText('Additional source folder or link','Pasta ou link adicional'),p.source,modelText('Optional shared location','Local compartilhado opcional'))+
  '<div class="tools">'+btn('attachFiles',modelText('Add files','Adicionar arquivos'),'import')+btn('attachFolder',modelText('Index folder','Indexar pasta'),'folder')+'</div>'+
  '<div id="inventory">'+inventoryView(p.inventory||[])+'</div>'+
  '<details class="source-preview"><summary>'+modelText('Preview source and output instructions','Prévia das instruções de fontes e destino')+'</summary><pre id="sourcePreview"></pre></details></div>';
 return output+workspace;
}
function readSources(){
 const dataSources=dataKinds.filter(k=>$('use-'+k.key)?.checked).map(k=>k.name).join(', ');
 const data=selectedDataFields({dataSources,...Object.fromEntries(Object.keys(dataHeaders).filter(k=>k!=='dataSources').map(k=>[k,val(k)]))});
 return {...data,evidenceScope:val('evidenceScope')};
}
function updateSourceView(){
 if(!$('sourcePreview'))return;
 const dest=$('destination'),delivery=dest.closest('.delivery');
 const purpose=isUpdate({outputAction:val('outputAction')})?'update':'create';
 if(purpose!==delivery.dataset.purpose){
  delivery.dataset[delivery.dataset.purpose]=dest.value;
  dest.value=delivery.dataset[purpose]||'';
  delivery.dataset.purpose=purpose;
 }
 delivery.querySelector('[data-a="chooseOutputFolder"]').hidden=purpose==='update';
 const note=$('outputFolderNote');
 note.hidden=purpose==='update'||!note.textContent||dest.value!==note.dataset.forValue;
 const p=readDesign();
 $('evidenceHelp').textContent=evidenceHelp(p.evidenceScope);
 refreshRulePreview(p);
 for(const k of dataKinds)$('ref-'+k.key).hidden=!$('use-'+k.key).checked;
 $('explain-outputAction').textContent=actionHelp(p);
 dest.parentElement.firstChild.nodeValue=deliveryLabel(p);
 dest.placeholder=isUpdate(p)?modelText('Target tabs, ranges and changes','Abas, intervalos e alterações'):modelText('Folder, filename or sheet URL','Pasta, nome do arquivo ou link');
 const keys=['calculations','outputAction','modelFile','destination','source','evidenceScope',...Object.keys(dataHeaders)];
 const lines=keys.filter(k=>p[k]&&p[k]!=='Unspecified').map(k=>headerLabel(p,k)+': '+p[k]);
 const directions=instructionsFor(p);
 $('explain-calculations').textContent=directions[1];
 $('explain-model').textContent=directions[0]||actionHelp(p);
 $('sourcePreview').textContent=lines.concat('',[directions[1],directions.at(-1),...scopeDirections(p),...dataInstructions(p)].filter(Boolean).map(x=>'- '+x)).join('\n');
}
const workspaceHandles=new WeakMap();
function useWorkspaceFolder(value,handle=null){
 if(!$('workspace'))return;
 if(handle)workspaceHandles.set($('workspace'),handle);
 else workspaceHandles.delete($('workspace'));
 $('workspace').value=value;
 $('workspaceNote').textContent=handle?modelText('Only the folder name is available. Check its path relative to the agent’s workspace or enter the full path.','Apenas o nome da pasta está disponível. Confira o caminho relativo ao espaço do agente ou informe o caminho completo.'):modelText('The agent will resolve relative file paths from this folder. The Projects sync location stays unchanged.','O agente usará esta pasta para caminhos relativos. A pasta de sincronização dos projetos não muda.');
 $('workspace').focus();updateSourceView();
}
// Open the system picker directly from the button click. A sandboxed host
// may expose the directory API but allow only the native directory input.
async function pickSetupFolder(id,picker){
 if(typeof window.showDirectoryPicker==='function'){
  try{
   return await window.showDirectoryPicker({mode:'read',id});
  }catch(e){
   if(e.name==='AbortError')return;
   if(!['NotAllowedError','SecurityError','NotSupportedError','TypeError'].includes(e.name))throw e;
  }
 }
 if(!picker.isConnected)return;
 if(!('webkitdirectory' in picker))throw Error(modelText('Folder selection is unavailable here. Enter a location or try a desktop browser.','O seletor de pastas não está disponível aqui. Informe o destino ou use um navegador de computador.'));
 picker.value='';
 picker.click();
}
async function chooseSourceFolder(){
 const input=$('workspace');
 const folder=await pickSetupFolder('model-studio-source',$('workspacePicker'));
 if(folder&&input===$('workspace'))useWorkspaceFolder(folder.name,folder);
}
document.addEventListener('change',e=>{
 if(e.target.id==='workspacePicker'){
  const folder=e.target.files[0]?.webkitRelativePath?.split('/')[0];
  if(folder)useWorkspaceFolder(folder,{name:folder});
  e.target.value='';
 }
 if(e.target.closest('.source-panel')||e.target.dataset.spec)updateSourceView();
});
document.addEventListener('input',e=>{
 if(e.target.id==='workspace')workspaceHandles.delete(e.target);
 if(e.target.closest('.source-panel')&&e.target.type==='text')updateSourceView();
});
