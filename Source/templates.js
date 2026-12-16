const templateKey='ms-design-v1:';
function cleanDesign(p,name){
 const design=branch(p,flat(name),true);
 design.model=p.model;
 if(design.layout)delete design.layout.memo;
 if(design.blank)syncSelection(design);
 else applyRules(design);
 return design;
}
function packDesign(p,name){
 const design=cleanDesign(p,name);
 const bundle={type:'ModelStudio.template',version:1,design:markdown(design,true),rules:portableRules(design)};
 const raw=JSON.stringify(bundle,null,2);
 if(new Blob([raw]).size>4194304)throw Error('Template exceeds 4 MB.');
 return raw;
}
function unpackDesign(text){
 const data=JSON.parse(text);
 if(data?.type!=='ModelStudio.template'||data.version!==1||typeof data.design!=='string')throw Error('Choose a Model Studio template JSON file.');
 const p=parseMarkdown(data.design);
 p.customRules=userRules(validateRules(data.rules||[],p.wf));
 return cleanDesign(p,p.name);
}
function templateItems(){
 const keys=ephemeral?[...sessionStorageFallback.keys()]:Object.keys(localStorage);
 return keys.filter(k=>k.startsWith(templateKey)).sort().reverse().flatMap(k=>{
  try{return [{id:k.slice(templateKey.length),design:unpackDesign(local(k))}]}
  catch{return []}
 });
}
function storeTemplate(text){
 const p=unpackDesign(text);
 const raw=packDesign(p,p.name);
 if(local(templateKey+unique(),raw)!==raw)throw Error('Browser storage is full. Download the design instead.');
 templates();
 toast(ephemeral?'Saved for this session. Download a copy to keep it.':'Saved to Templates');
}
function designGraphic(p){
 const modules=p.stages.slice(0,12),cols=Math.min(modules.length,4);
 const rects=modules.map((s,i)=>{
  const row=Math.floor(i/cols),col=row%2?cols-1-i%cols:i%cols;
  return `<rect data-phase="${phase(s)}" x="${4+col*15}" y="${4+row*12}" width="12" height="9" rx="2"/>`;
 });
 return `<svg class="template-preview" viewBox="0 0 65 41" aria-hidden="true">${rects.join('')}</svg>`;
}
const examplePacks=modelPacks.filter(p=>p.group==='examples');
function templateRow(id,p,example=false){
 const kind=example?'Example':'Template';
 const label=example?modeName(p.wf):modelLabel(p);
 const note=[label,p.stages.length+modelText(' blocks',' blocos'),allTasks(p).length+modelText(' tasks',' tarefas')].join(' · ');
 return `<div class="template-row"${example?' data-example="'+esc(id)+'"':''}>${designGraphic(p)}
  <div class="stretch"><strong>${esc(p.name)}</strong><small>${esc(note)}</small></div>
  ${btn('use'+kind+':'+id,modelText('Use template','Usar modelo'),'copy')+ico('export'+kind+':'+id,'import',modelText('Download template','Baixar modelo'))}
  ${example?'':ico('deleteTemplate:'+id,'trash',modelText('Delete template','Excluir modelo'))}
 </div>`;
}
function templates(){
 const entries=templateItems();
 const saved=entries.map(({id,design})=>templateRow(id,design)).join('');
 const examples=examplePacks.map(pack=>templateRow(pack.id,presetProject(pack.id),true)).join('');
 modal('templates',modelText('Templates','Modelos'),ephemeral?modelText('Temporary session','Sessão temporária'):'Model Studio',
 `<div class="template-actions">${btn('saveTemplate',modelText('Save as template','Salvar como modelo'),'plus','btn prime')+btn('importTemplate',modelText('Import template','Importar modelo'),'folder')}</div>
 <p class="hint">${modelText('Each template starts a new project with a clean checklist.','Cada modelo inicia um novo projeto com uma lista de tarefas em branco.')}</p>
 ${saved?'<h3 class="template-heading">'+modelText('Your templates','Seus modelos')+'</h3>'+saved:''}
 <h3 class="template-heading">${modelText('CFI examples','Exemplos do CFI')}</h3>${examples}`,
 btn('close',modelText('Done','Concluir')),'wide');
}
function saveTemplate(){
 modal('saveTemplate','Save as template','Reusable design',
 field('templateName','Template name','','e.g. Private company review')+
 `<div class="mini"><strong>${P.stages.length} blocks · ${allTasks(P).length} tasks</strong>
 <p>Keep the block text, connections, layout, model settings and custom rules. Check that your task descriptions are reusable.</p>
 <p>Progress, notes, source files, paths and project details stay behind. Calculation permission resets to Planning only.</p></div>`,
 btn('templates','Cancel')+btn('downloadCurrent','Download','import')+btn('confirmTemplate','Save template','check','btn prime'));
 $('templateName').focus();
}
function downloadTemplate(text){
 const p=unpackDesign(text);
 return saveFile((p.name.replace(/[^\p{L}\p{N}_-]+/gu,'-').slice(0,70)||'Design')+'.modelstudio.json',text,'application/json');
}
async function templateAction(a,key){
 const k=templateKey+key;
 switch(a){
 case 'templates':templates();break;
 case 'saveTemplate':saveTemplate();break;
 case 'confirmTemplate':case 'downloadCurrent':{
  const name=flat(val('templateName'));
  if(!name)throw Error('Enter a template name.');
  const text=packDesign(P,name);
  if(a==='confirmTemplate')storeTemplate(text);else await downloadTemplate(text);
  break;
 }
 case 'useTemplate':case 'useExample':case 'exportExample':{
  const example=a!=='useTemplate';
  if(example&&!examplePacks.some(pack=>pack.id===key))return;
  const design=example?presetProject(key):unpackDesign(local(k));
  if(a==='exportExample'){await downloadTemplate(packDesign(design,design.name));break}
  newProject({wf:design.wf,name:design.name+modelText(' copy',' · cópia'),existing:design,template:true});break
 }
 case 'exportTemplate':await downloadTemplate(local(k));break;
 case 'importTemplate':$('templateFile').value='';$('templateFile').click();break;
 case 'deleteTemplate':{
  if(!await askConfirm('Delete this saved template? Projects created from it will stay intact.','Delete template',true))return;
  if(ephemeral)sessionStorageFallback.delete(k);else localStorage.removeItem(k);
  templates();break
 }
 }
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='templateFile'||!e.target.files[0])return;
 try{
  const f=e.target.files[0];if(f.size>4194304)throw Error('Template exceeds 4 MB.');
  storeTemplate(await f.text());
 }catch(err){error(err)}
});

