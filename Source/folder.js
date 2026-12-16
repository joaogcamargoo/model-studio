// The canvas shows the project's saved locations and inventory. A path does
// not authorize a directory scan or turn a design into financial evidence.
function canvasLocations(p){
 const locations=[];
 const add=(label,path,action)=>{if(flat(path))locations.push({label,path:flat(path),action})};
 add(modelText('Workspace folder','Pasta de trabalho'),p.workspace,'sourceSetup');
 add(modelText('Additional source','Fonte adicional'),p.source,'sourceSetup');
 add(modelText('Design reference','Referência de design'),p.designReference?.location,'designSetup');
 if(linkedDirectory&&id)add(modelText('Project folder','Pasta do projeto'),(linkedDirectory.path||'Projects')+'/'+id,'linkWorkspace');
 return locations;
}
const hasFolder=p=>!!(p.inventory?.length||canvasLocations(p).length);
const fileList=p=>[...new Set(p.inventory.filter(s=>s.startsWith('File · ')).map(s=>s.slice(7)).filter(Boolean))];
function fileCount(n){
 return n+modelText(n===1?' indexed file':' indexed files',n===1?' arquivo indexado':' arquivos indexados');
}
function folderArt(){
 return '<svg class="folder-art" viewBox="0 0 48 40" aria-hidden="true">'+
  '<path fill="#3874da" d="M2 8a5 5 0 0 1 5-5h10c3 0 5 5 8 5h16a5 5 0 0 1 5 5v20a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z"/>'+
  '<rect x="6" y="10" width="36" height="17" rx="2" fill="#bfdcff"/>'+
  '<rect x="6" y="12" width="36" height="17" rx="2" fill="#fff"/>'+
  '<path d="M1 18q0-3 3-3h40q3 0 3 3l-1 15q0 5-5 5H7q-5 0-5-5Z" fill="#64acff"/>'+
  '<path fill="#5496f4" d="M2 26q26 3 44-5v12q0 5-5 5H7q-5 0-5-5Z"/></svg>';
}
function folderCard(style=''){
 const places=canvasLocations(P),files=fileList(P),first=places[0];
 if(!first&&!P.inventory.length)return '';
 const path=first?.path||'',label=first?.label||modelText('Source inventory','Inventário de fontes');
 const base=path.split(/[\\/]/).filter(Boolean).pop();
 const root=path==='.'||path==='./';
 const name=root?modelText('Workspace root','Raiz do espaço de trabalho'):
  path?base||path:modelText('Indexed files','Arquivos indexados');
 const sub=path||files[0]||P.inventory[0];
 const summary=files.length?fileCount(files.length):
  places.length>1?places.length+modelText(' locations',' locais'):
  first?.action==='linkWorkspace'?'READ.md':modelText('View location','Ver local');
 const open=modelText('View locations and indexed files','Ver locais e arquivos indexados');
 const edit=first?.action==='linkWorkspace'?modelText('Manage folder','Gerenciar pasta'):
  first?.action==='designSetup'?modelText('Edit design reference','Editar referência de design'):modelText('Edit sources','Editar fontes');
 return '<section class="canvas-folder"'+(style?' data-node="folder" style="'+style+'"':'')+'>'+
  '<div class="handle">'+icon('grip')+'<span>'+esc(label)+'</span>'+ico(first?.action||'sourceSetup','edit',edit)+'</div>'+
  '<button type="button" class="folder-open" data-a="folderView" aria-label="'+esc(open+' · '+name)+'" title="'+esc(path||open)+'">'+
   '<span class="folder-top">'+folderArt()+'<span><strong>'+esc(name)+'</strong><span class="folder-path">'+
   esc(path&&name===path?modelText('Relative to workspace','Relativo ao espaço de trabalho'):sub)+'</span></span></span>'+
   '<span class="folder-foot">'+icon(files.length?'list':'link')+'<span>'+esc(summary)+'</span>'+icon('right')+'</span></button></section>';
}
function inventoryTree(files){
 const root={dirs:new Map(),files:[]};
 for(const path of files){
  const parts=path.split(/[\\/]/).filter(Boolean);
  const file=parts.pop();
  if(!file)continue;
  let at=root;
  // Flatten unusually deep paths rather than nesting an unbounded DOM tree.
  const folders=parts.length>12?[...parts.slice(0,11),parts.slice(11).join('/')]:parts;
  for(const name of folders){
   if(!at.dirs.has(name))at.dirs.set(name,{dirs:new Map(),files:[]});
   at=at.dirs.get(name);
  }
  at.files.push({file,path});
 }
 const sort=(a,b)=>a.localeCompare(b,undefined,{numeric:true});
 function renderTree(node,depth=0){
  const folders=[...node.dirs].sort(([a],[b])=>sort(a,b)).map(([name,child])=>
   '<li><details'+(depth<2?' open':'')+'><summary>'+icon('folder')+'<span>'+esc(name)+'</span></summary>'+renderTree(child,depth+1)+'</details></li>');
  const leaves=node.files.sort((a,b)=>sort(a.file,b.file)).map(({file,path})=>{
   const ext=file.match(/\.([a-z0-9]{1,6})$/i)?.[1].toLowerCase()||'';
   return '<li class="folder-leaf" title="'+esc(path)+'"><span data-ext="'+ext+'">'+esc(ext.toUpperCase()||'—')+'</span><span>'+esc(file)+'</span></li>';
  });
  return '<ul>'+folders.join('')+leaves.join('')+'</ul>';
 }
 return renderTree(root);
}
function folderView(){
 const places=canvasLocations(P),files=fileList(P),other=P.inventory.filter(s=>!s.startsWith('File · '));
 const paths=places.map(({label,path,action})=>
  '<button type="button" class="folder-location" data-a="'+action+'">'+icon(action==='designSetup'?'layers':'folder')+
  '<span><strong>'+esc(label)+'</strong><span>'+esc(path)+'</span></span>'+icon('edit')+'</button>').join('');
 const note=files.length?modelText('This list reflects the project’s last file selections. Changes on disk are not synced.','A lista reflete os arquivos selecionados no projeto. Alterações no disco não são sincronizadas.'):
  modelText('No files indexed. Index a folder to see its file tree here.','Nenhum arquivo indexado. Indexe uma pasta para ver sua estrutura aqui.');
 const tree=files.length?'<div class="folder-tree">'+inventoryTree(files)+'</div>':'';
 const extras=other.length?'<details class="folder-extra"><summary>'+modelText('Other inventory entries','Outros itens do inventário')+' ('+other.length+')</summary>'+other.map(s=>'<div>'+esc(s)+'</div>').join('')+'</details>':'';
 modal('folderView',modelText('Project locations','Locais do projeto'),P.name,
  paths+'<div class="folder-index"><strong>'+esc(fileCount(files.length))+'</strong>'+
  btn('indexCanvasFolder',modelText('Index folder','Indexar pasta'),'folder','light')+'</div><p class="folder-note">'+note+'</p>'+tree+extras,
  btn('sourceSetup',modelText('Edit sources','Editar fontes'),'edit')+btn('close',modelText('Close','Fechar')));
}
