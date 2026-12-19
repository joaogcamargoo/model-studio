// Geometry is in workspace coordinates. Stages keep their own execution order.
const cardWidth=242,cardHeight=148,gapX=56,gapY=72;
let camera=null,gesture=null,canvasTool='arrow',wireFrom='',spaceDown=false,canvasObserver,canvasMembers='';
const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
const positions=()=>[...document.querySelectorAll('#world [data-node]')].map(el=>({
 el,key:el.dataset.node,x:el.offsetLeft,y:el.offsetTop,w:cardWidth,h:cardHeight
}));
function layoutFor(p){
 const used=[],out={},ids=p.stages.map(s=>s.id);
 if(hasFolder(p))ids.unshift('folder');
 if(p.context||(!p.blank&&(p.layout?.memo||ids.length%4!==0)))ids.push('memo');
 const columns=p.blank&&!p.layout?clamp(Math.floor(($('page').clientWidth+gapX-48)/(cardWidth+gapX)),1,4):4;
 for(const k of ids)if(p.layout?.[k]){out[k]=p.layout[k];used.push(out[k])}
 let n=0;
 for(const k of ids){
  if(out[k])continue;
  let x,y;
  do{
   const row=Math.floor(n/columns);
   x=(row%2?columns-1-n%columns:n%columns)*(cardWidth+gapX);y=row*(cardHeight+gapY);n++;
  }while(used.some(([a,b])=>Math.abs(x-a)<cardWidth+8&&Math.abs(y-b)<cardHeight+8));
  out[k]=[x,y];used.push([x,y]);
 }
 return out;
}
function bounds(items){
 const left=Math.min(...items.map(a=>a.x)),top=Math.min(...items.map(a=>a.y));
 return {left,top,w:Math.max(...items.map(a=>a.x+a.w))-left,h:Math.max(...items.map(a=>a.y+a.h))-top};
}
function workspaceIcons(){
 Object.assign(shapes,{
  arrow:'M4 3l15 10-7 1-3 7z',hand:'M6 12V6a1.6 1.6 0 0 1 3.2 0v5-7a1.6 1.6 0 0 1 3.2 0v7-6a1.6 1.6 0 0 1 3.2 0v6-4a1.6 1.6 0 0 1 3.2 0v7c0 10-11 9-13 4l-3-5c-1-2 1-3 3-1l2 2',
  arrange:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',fit:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5M8 8h8v8H8z',minus:'M5 12h14',
  rail:'M3 4h18v16H3zM9 4v16',sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',moon:'M21 14a9 9 0 0 1-11-11A9 9 0 1 0 21 14Z',
  grip:'M9 6h.1M9 12h.1M9 18h.1M15 6h.1M15 12h.1M15 18h.1',
  help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 5 2c-1 1-2 1-2 3m0 3h.01'
 });
}
function emptyBlueprint(){
 const t=pickerText();
 return `<div class="workspace blank-workspace">
 ${title(P.name,modelLabel(P)+'  ·  0 '+t.blocks,P.context?btn('memo',t.notes,'note'):'')}
 <section id="surface" class="empty-surface" aria-labelledby="first-block">
  <div class="canvas-start">
   ${hasFolder(P)?folderCard():`<svg class="empty-diagram" aria-hidden="true" viewBox="0 0 246 124">
    <g data-phase="inputs">
     <path d="M76 30h13c28 0 12 32 41 32h21"/>
     <rect x="10" y="7" width="66" height="46" rx="10"/>
     <path class="diagram-symbol" d="M24 39V29m8 10V20m8 19V26m8 13V22m8 17V31"/>
     <circle cx="76" cy="30" r="3.5"/>
    </g>
    <g data-phase="build">
     <path d="M76 94h13c28 0 12-32 41-32h21l-5-5m5 5-5 5"/>
     <rect x="10" y="71" width="66" height="46" rx="10"/>
     <path class="diagram-symbol" d="m23 91 3 3 5-6m-8 13 3 3 5-6m7-7h23m-23 10h15"/>
     <circle cx="76" cy="94" r="3.5"/>
    </g>
    <g data-phase="review">
     <rect x="157" y="32" width="79" height="60" rx="12" stroke-dasharray="4 5"/>
     <path class="diagram-symbol" d="M186 62h21m-10.5-10.5v21"/>
    </g>
   </svg>`}
   <h2 id="first-block">${t.first}</h2>
   <p><strong>READ.md</strong> ${t.intro}</p>
   <div class="start-actions">${btn('blocks',t.add,'plus','btn prime')+btn('customBlock',t.custom,'edit')}</div>
   <button type="button" data-a="three" class="three-start" aria-label="${t.shortcut}"><span class="tile">${icon('layers')} </span><span class="stretch"><strong>${t.shortcut}</strong><small>${t.shortcutNote}</small></span>${icon('right')} </button>
  </div>
 </section></div>`;
}
function connectionWarning(p,issues=disconnectedInputs(p),edit=false){
 const valuation=valuationIssues(p,issues);
 if(!issues.length&&!valuation.length)return '';
 const choose=edit?btn('blocks',modelText('Choose blocks','Escolher blocos'),'','light'):'';
 if(!issues.length)return `<div class="banner connection-warning" role="alert">${icon('fork')}<span class="stretch">${esc(valuation.join(' '))}</span>${choose}</div>`;
 const {from,to,absent}=issues[0],label=id=>p.stages.find(s=>s.id===id)?.title||modelIndex.get(id).block.title;
 const text=modelText('Disconnected required input','Entrada obrigatória desconectada')+' · '+label(from)+' → '+label(to);
 const action=absent?btn('blocks',modelText('Choose blocks','Escolher blocos'),'','light'):btn('editStage:'+to,modelText('Edit inputs','Editar entradas'),'','light');
 return `<div class="banner connection-warning" role="alert">${icon('fork')}<span class="stretch">${esc(text)}${issues.length>1?' +'+(issues.length-1):''} ${esc(valuation.join(' '))}</span>${edit?action:''}</div>`;
}
function blueprint(){
 if(!P.stages.length)return emptyBlueprint();
 const errors=ordered(P),tasks=allTasks(P),layout=layoutFor(P),gaps=disconnectedInputs(P);
 const unit=P.blank?'block':'stage',add=P.blank?'blocks':'addStage',addLabel=P.blank?'Add blocks':'Add stage';
 const count=(n,noun)=>n+' '+noun+(n===1?'':'s');
 const style=k=>'left:'+layout[k][0]+'px;top:'+layout[k][1]+'px';
 const cards=P.stages.map((s,i)=>{
  const n=stats(s.tasks),next=s.tasks.find(t=>t.status===' '||evidenceIssue(t)),flag=errors.some(x=>x.id===s.id);
  const progress=s.tasks.map(t=>'<i class="'+(t.status==='x'?'filled':t.status==='-'?'na':'')+'"></i>').join('');
  const disconnected=gaps.some(x=>x.to===s.id);
  const meta=disconnected?modelText('Check inputs','Revisar entradas'):flag?'Check order':n.total?n.done+' / '+n.total:s.tasks.length?'N/A':'Empty';
  const label=disconnected?modelText('Disconnected required input','Entrada obrigatória desconectada'):next?scopedTask(P,next).title:s.tasks.length?(n.done?modelText('All tasks documented','Todas as tarefas documentadas'):'No applicable tasks'):'Add a task';
  return `<section data-node="${s.id}" data-id="${s.id}" data-phase="${phase(s)}" class="module ${flag||disconnected?'flag':''}" style="${style(s.id)}">
   <div class="split handle"><span class="module-logo">${icon(stageIcon(s))}</span><span class="sequence">${fNum(i+1)}</span>
   <span class="stretch"></span>${ico('trace:'+s.id,'fork','Inspect connections for '+s.title)}${ico('editStage:'+s.id,'edit','Edit '+s.title)}</div>
   <button data-a="stage:${s.id}" class="module-body" title="${esc(s.title+' — '+s.output)}"><strong>${esc(nameOf(s))}</strong><span class="nexttask">${next||disconnected?'<i></i>':icon(n.done?'check':'plus')}<span class="ellipsis">${esc(label)}</span></span></button>
   <div class="steps"><div class="segments">${progress}</div><small>${meta}</small></div>
   <button class="port" data-a="wire:${s.id}" title="Connect from ${esc(s.title)}" aria-label="Connect from ${esc(s.title)}">${icon('plus')}</button>
  </section>`;
 }).join('');
 const memo=layout.memo?`<section data-node="memo" class="paper" style="${style('memo')}"><div class="split handle"><span class="row">${icon('note')}Project notes</span>${ico('memo','edit','Edit project notes')}</div><button data-a="memo" class="${P.context?'':'placeholder'}">${esc(P.context||'Add a decision, assumption or open question for your agent…')}</button></section>`:'';
 const issue=errors.length?`<div class="banner">${icon('fork')}<span class="stretch">${esc(errors[0].text)}${errors.length>1?' +'+(errors.length-1)+' more':''}</span>${btn('sort','Fix order','','light')}</div>`:'';
 return `<div class="workspace">
 ${title(P.name,modelLabel(P)+'  ·  '+count(P.stages.length,unit)+'  ·  '+count(tasks.length,'task')+'  ·  '+tasks.filter(t=>t.essential).length+' essential',btn('order',P.blank?'Block order':'Stage order','list')+btn(add,addLabel,'plus','btn prime'))}
 ${connectionWarning(P,gaps,true)}${issue}
 <div id="surface" tabindex="0" aria-label="Model canvas. Drag the background to pan, select a ${unit} for its tasks.">
 <div id="world"><svg id="cables" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"></svg>${layout.folder?folderCard(style('folder')):''}${cards}${memo}</div>
 <div id="wiretip" hidden></div>
 <div class="dock"><div class="dockside"><svg id="minimap" role="img" aria-label="Canvas overview" viewBox="0 0 96 48"></svg>${ico('help','help','Canvas shortcuts')}</div>
 <div class="palette">${ico('tool:arrow','arrow','Select and move (V)')+ico('tool:hand','hand','Pan (H)')+ico('tool:link','link','Connect '+unit+'s (C)')}<b></b>${ico(add,'block',addLabel)+ico('memo','note','Project notes')+ico('arrange','arrange','Arrange by '+unit+' order')}</div>
 <div class="zoom palette">${ico('zoom:out','minus','Zoom out')}<button data-a="zoom:reset" id="scale" title="Actual size"></button>${ico('zoom:in','plus','Zoom in')}<b></b>${ico('zoom:fit','fit','Fit canvas (F)')}</div></div>
 </div></div>`;
}
function setCanvasTool(tool,start=''){
 canvasTool=tool;wireFrom=start;
 if(!$('world'))return;
 $('surface').dataset.tool=tool;
 document.querySelectorAll('[data-a^="tool:"]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.a==='tool:'+tool));
 const tip=$('wiretip');tip.hidden=tool!=='link';
 const unit=P.blank?'block':'stage';
 if(!tip.hidden)tip.textContent=start?'Select the '+unit+' that uses this output · Esc to cancel':'Select a source '+unit+', then its destination · Esc to cancel';
 for(const el of document.querySelectorAll('[data-id]'))el.classList.toggle('wiring',el.dataset.id===start);
}
function fitWorkspace(force=false){
 const frame=$('surface');if(!frame||!frame.clientHeight||!$('world'))return;
 const {w,h,top,left}=bounds(positions()),width=frame.clientWidth,height=frame.clientHeight-70;
 const scale=clamp(Math.min((width-70)/w,(height-68)/h),force?.06:width<700?.66:.4,1.24);
 camera={scale,x:(width-w*scale)/2-left*scale,y:(height-h*scale)/2-top*scale+8,fit:true,force};
 if(width<700&&!force){
  if(!P.blank||w*scale>width-48)camera.x=24-left*scale;
  if(!P.blank||h*scale>height-55)camera.y=35-top*scale;
 }
 positionWorld();
}
function positionWorld(){
 if(!$('world')||!camera)return;
 const {x,y,scale}=camera;
 $('world').style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
 $('surface').style.backgroundPosition=x+'px '+y+'px';
 $('surface').style.backgroundSize=20*scale+'px '+20*scale+'px';
 $('scale').textContent=Math.round(scale*100)+'%';
 drawMini();
}
function changeZoom(scale,x=$('surface').clientWidth/2,y=($('surface').clientHeight-70)/2){
 const c=camera,z=clamp(scale,.22,2.2);
 camera={scale:z,x:x-(x-c.x)*z/c.scale,y:y-(y-c.y)*z/c.scale,fit:false};
 positionWorld();
}
let miniView;
function drawMini(){
 const nodes=positions(),frame=$('surface'),{x,y,scale}=camera;
 const view={x:-x/scale,y:-y/scale,w:frame.clientWidth/scale,h:(frame.clientHeight-70)/scale};
 const area=bounds([...nodes,view]),z=Math.min(90/area.w,43/area.h);
 const dx=(96-area.w*z)/2-area.left*z,dy=(48-area.h*z)/2-area.top*z;
 miniView={dx,dy,z};
 function rect(o,cls){return `<rect x="${dx+o.x*z}" y="${dy+o.y*z}" width="${o.w*z}" height="${o.h*z}" rx="1.5" class="${cls}"/>`}
 $('minimap').innerHTML=nodes.map(n=>rect(n,n.key==='memo'?'paper-dot':n.key==='folder'?'folder-dot':'stage-dot')).join('')+rect(view,'viewbox');
}
// Pick horizontal or vertical ports. Route distant connections in the gaps between rows.
function cable(a,b,offset){
 const ax=a.x+a.w/2,ay=a.y+a.h/2,bx=b.x+b.w/2,by=b.y+b.h/2;
 const dx=bx-ax,dy=by-ay,sx=Math.sign(dx),sy=Math.sign(dy);
 if(Math.abs(dy)<cardHeight && Math.abs(dx)<cardWidth*2){
  const l=ax+sx*a.w/2,r=bx-sx*b.w/2;
  const m=Math.max(22,Math.abs(l-r)*.5)*sx;
  return [l,ay,r,by,`M${l} ${ay} C${l+m} ${ay} ${r-m} ${by} ${r} ${by}`,sx,0]
 }
 if(Math.abs(dy)<cardHeight){
  const d=ay<cardHeight?-1:1,t=ay+d*a.h/2,u=by+d*b.h/2;
  const v=(d<0?Math.min(t,u):Math.max(t,u))+d*(30+offset);
  return [ax,t,bx,u,`M${ax} ${t} Q${ax} ${v} ${ax+sx*26} ${v} H${bx-sx*26} Q${bx} ${v} ${bx} ${u}`,0,-d]
 }
 const t=ay+sy*a.h/2,u=by-sy*b.h/2;
 if(Math.abs(dy)>cardHeight*2){
  const out=(dx>=0?1:-1),lane=ax+out*(cardWidth/2+gapX/2);
  const v=t+sy*36,w=u-sy*18,q=Math.sign(bx-lane);
  return [ax,t,bx,u,`M${ax} ${t} Q${ax} ${v} ${ax+out*20} ${v} H${lane-out*18} Q${lane} ${v} ${lane} ${v+sy*18} V${w-sy*18} Q${lane} ${w} ${lane+q*16} ${w} H${bx-q*16} Q${bx} ${w} ${bx} ${u}`,0,sy]
 }
 const v=(t+u)/2+(sx===1?12:sx===-1?-9:0)+offset*.5;
 const d=Math.min(25,Math.abs(dx)*.4)*sx;
 return [ax,t,bx,u,Math.abs(dx)<70?`M${ax} ${t} C${ax} ${v} ${bx} ${v} ${bx} ${u}`:`M${ax} ${t} Q${ax} ${v} ${ax+d} ${v} H${bx-d} Q${bx} ${v} ${bx} ${u}`,0,sy]
}
function drawCables(){
 const map=new Map(positions().map(n=>[n.key,n]));
 let html='';
 for(const b of P.stages)for(const [index,from] of b.inputs.entries()){
  if(!map.has(from)||!map.has(b.id))continue;
  const [x,y,u,v,d,dx,dy]=cable(map.get(from),map.get(b.id),(index%3-1)*8);
  html+=`<g data-from="${from}" data-to="${b.id}" data-phase="${phase(stage(from))}"><path d="${d}" class="route"/><circle cx="${x}" cy="${y}" r="3.5"/><path class="tip" d="M${u-dx*10+dy*4} ${v-dy*10-dx*4} L${u-dx*3} ${v-dy*3} L${u-dx*10-dy*4} ${v-dy*10+dx*4}"/></g>`;
 }
 $('cables').innerHTML=html;
}
function mountCanvas(){
 canvasObserver?.disconnect();
 gesture=null;
 const members=(hasFolder(P)?'folder:':'')+(P.blank?P.stages.map(s=>s.id).sort().join(','):'');
 if(members!==canvasMembers){camera=null;setCanvasTool('arrow')}
 canvasMembers=members;
 if(!P.stages.length){
  camera=null;miniView=null;spaceDown=false;setCanvasTool('arrow');return;
 }
 const frame=$('surface');
 if(!frame)return;
 drawCables();
 if(!camera||camera.fit)fitWorkspace(!!camera?.force);else positionWorld();
 setCanvasTool(canvasTool,stage(wireFrom)?wireFrom:'');
 canvasObserver=new ResizeObserver(()=>{if(frame.isConnected){if(camera?.fit)fitWorkspace(!!camera.force);else positionWorld()}});
 canvasObserver.observe(frame);
 frame.addEventListener('wheel',e=>{
  if(!camera)return;
  e.preventDefault();const rect=frame.getBoundingClientRect();
  if(e.ctrlKey||e.metaKey){changeZoom(camera.scale*Math.exp(-e.deltaY*.008),e.clientX-rect.left,e.clientY-rect.top)}
  else{camera.x-=e.deltaX;camera.y-=e.deltaY;camera.fit=false;positionWorld()}
 },{passive:false});
 $('minimap').addEventListener('click',e=>{
  const rect=$('minimap').getBoundingClientRect(),{z,dx,dy}=miniView;
  camera.x=frame.clientWidth/2-((e.clientX-rect.left)*96/rect.width-dx)/z*camera.scale;
  camera.y=(frame.clientHeight-70)/2-((e.clientY-rect.top)*48/rect.height-dy)/z*camera.scale;
  camera.fit=false;positionWorld()
 });
 frame.addEventListener('pointerdown',startGesture);
 frame.addEventListener('pointermove',moveGesture);
 frame.addEventListener('pointerup',endGesture);
 frame.addEventListener('pointercancel',endGesture);
 frame.querySelectorAll('[data-id]').forEach(node=>{
  node.addEventListener('pointerenter',()=>{if(!gesture)highlight(node.dataset.id)});
  node.addEventListener('pointerleave',()=>highlight(''));
 });
}
function highlight(k){
 for(const el of document.querySelectorAll('#cables g'))el.classList.toggle('active',el.dataset.from===k||el.dataset.to===k);
}
function startGesture(e){
 if(gesture||e.button>1||e.target.closest('.dock,#wiretip,.ico,.port'))return;
 const node=e.target.closest('[data-node]'),pan=canvasTool==='hand'||spaceDown||e.button===1;
 if(canvasTool==='link'&&node&&!pan)return;
 const el=pan?null:node;
 gesture={id:e.pointerId,el,x:e.clientX,y:e.clientY,ox:el?el.offsetLeft:camera.x,oy:el?el.offsetTop:camera.y,moved:false};
}
function moveGesture(e){
 const g=gesture;if(!g||g.id!==e.pointerId)return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(!g.moved&&Math.hypot(dx,dy)<5)return;
 if(!g.moved){g.moved=true;$('surface').setPointerCapture(e.pointerId);$('surface').classList.add('moving');g.el?.classList.add('lift')}
 if(g.el){
  const snap=x=>clamp(Math.round(x/4)*4,-100000,100000)+'px';
  g.el.style.left=snap(g.ox+dx/camera.scale);g.el.style.top=snap(g.oy+dy/camera.scale);
  drawCables();drawMini()
 }else{camera.x=g.ox+dx;camera.y=g.oy+dy;camera.fit=false;positionWorld()}
}
function endGesture(e){
 const g=gesture;if(!g||g.id!==e.pointerId)return;
 gesture=null;const surface=$('surface');
 if(g.moved){
  surface.classList.remove('moving');g.el?.classList.remove('lift');
  if(g.el){
   checkpoint();P.layout=Object.fromEntries(positions().map(o=>[o.key,[o.x,o.y]]));
   camera.fit=false;schedule();topbar();
  }
  const stop=ev=>{ev.preventDefault();ev.stopImmediatePropagation()};
  surface.addEventListener('click',stop,{once:true,capture:true});
  setTimeout(()=>surface.removeEventListener('click',stop,true),0);
 }
}
function wire(id){
 if(!wireFrom){setCanvasTool('link',id);return}
 if(id===wireFrom){setCanvasTool('arrow');return}
 const target=stage(id);
 if(target.inputs.includes(wireFrom)){toast('Already connected. Use the fork icon to edit links.');return}
 const inputs=target.inputs.concat(wireFrom);
 topological({stages:P.stages.map(s=>s===target?{...s,inputs}:s)});
 checkpoint();target.inputs=inputs;setCanvasTool('arrow');commit();toast(P.blank?'Connected blocks. Use Block order to check the sequence.':'Connected stages. Use Stage order to check the sequence.')
}
function shortcuts(){
 const unit=P.blank?'block':'stage',order=P.blank?'Block order':'Stage order';
 modal('help','Working on the canvas','Model Studio',
 `<div class="guide"><p><b>Move</b> Drag any ${unit} or the note. Use ${order} to set the actual sequence.</p>
 <p><b>Inspect</b> Click a ${unit} to see its output and checks. Use its fork icon to inspect or remove dependencies.</p>
 <p><b>Connect</b> Press C, then select the source and destination. Arrows show which ${unit} supplies the input. Press Esc to cancel.</p>
 <p><b>Navigate</b> Drag empty space or use two fingers to pan. Pinch or use ⌘ + scroll to zoom. F fits the entire model. H selects the hand. V returns to selection.</p>
 <p><b>Undo</b> Use ⌘Z after a structural edit or status change. Notes save as you type in a task.</p></div>`,btn('close','Done','','btn prime'));
}
document.addEventListener('keydown',e=>{
 if(popup||!$('surface')||e.target.closest('input,textarea,select')||e.altKey)return;
 const key=e.key.toLowerCase();
 if(e.metaKey||e.ctrlKey){if(key==='z'&&undo){e.preventDefault();action('undo')}return}
 if(!$('world'))return;
 if(key===' '&&!e.target.closest('button')){e.preventDefault();spaceDown=true}
 if(key==='f')fitWorkspace(true);
 if(key==='v'||key==='escape')setCanvasTool('arrow');
 if(key==='c')setCanvasTool('link');
 if(key==='h')setCanvasTool('hand');
 if(key==='?')shortcuts();
});
window.addEventListener('keyup',e=>{if(e.key===' ')spaceDown=false});
window.addEventListener('blur',()=>{spaceDown=false});
