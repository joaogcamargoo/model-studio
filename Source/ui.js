
'use strict';
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const shapes={plus:'M12 5v14M5 12h14',close:'M6 6l12 12M18 6L6 18',list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',map:'M3 3h7v6H3zM14 15h7v6h-7zM6.5 9v9H14M10 6h8v9',book:'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',agent:'M6 2h8l5 5v15H5V2zM14 2v6h5M8 12h8M8 16h6',folder:'M2 6V4h7l3 3h10v13H2zM2 10h20',down:'m7 10 5 5 5-5',swap:'m7 9 5-5 5 5m-10 6 5 5 5-5',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',up:'m6 14 6-6 6 6',check:'m4 12 5 5L20 6',verify:'m3 12 6 6L21 6M21 12v8H3v-3M3 8V4h14',edit:'m15 5 4 4M4 20l5-1L21 7a2 2 0 0 0-4-4L5 15z',note:'M4 3h16v12l-5 6H4zM15 21v-6h5M8 8h8M8 12h4',copy:'M8 8h13v13H8zM16 4V3H3v13h2',import:'M4 16v5h16v-5M12 3v12M7 10l5 5 5-5',link:'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 1 0 6 6l2-2',out:'M14 4h6v6M20 4 9 15M10 5H4v15h15v-6',star:'m12 2 3 6.3 7 1-5 4.9 1.3 7-6.3-3.4L7 14 2 9.3l7-1z',target:'M21 12a9 9 0 1 1-9-9M16 12a4 4 0 1 1-4-4M12 12l8-8M16 4v4h4',data:'M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0M3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',bars:'M3 21V3m0 18h18M8 16v-4M13 16V8M18 16V4',trend:'M3 18 10 11l4 4 7-10h-7M21 5v7',money:'M12 2v20M18 7c0-5-12-5-12 0s12 4 12 10c0 5-12 5-12 0',percent:'M5 19 19 5M5 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',balance:'M12 3v17M6 21h12M3 6h18M6 6l-4 9h8zM18 6l-4 9h8z',compare:'M3 5h7v15H3zM14 5h7v15h-7zM6 9h1M17 9h1M6 13h1M17 13h1',fork:'M12 21V10M12 14l-8-8m0 6V6h6m2 8 8-8m-6 0h6v6',sliders:'M4 6h5m4 0h7M4 12h10m4 0h2M4 18h2m4 0h10M9 4h4v4H9zM14 10h4v4h-4zM6 16h4v4H6z',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',undo:'m9 4-6 6 6 6M3 10h12c8 0 7 10 2 10',menu:'M3 6h18M3 12h18M3 18h18',block:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17h7m-3.5-3.5v7',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2'};
const icon=k=>k?`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${shapes[k]||shapes.block}"/></svg>`:'';
const btn=(a,label,ic='',cls='btn',title='')=>`<button type="button" class="${cls}" data-a="${esc(a)}" title="${esc(title||label)}" aria-label="${esc(title||label)}">${icon(ic)}${label?'<span>'+esc(label)+'</span>':''}</button>`;
const ico=(a,k,tip)=>btn(a,'',k,'ico',tip);
const brand=`<svg viewBox="0 0 36 36" style="stroke:none"><rect width="36" height="36" rx="10" fill="#537eea"/><path d="M6 23V12l7-4 6 4-5 3-2-1v12z" fill="#b4dcff"/><path d="M14 27V17l10-6v6l-5 3v4z" fill="#fff"/><path d="M21 28v-7l5-3V9l4 3v11z" fill="#83e2cf"/></svg>`;
const sessionStorageFallback=new Map();let ephemeral=false;
try{localStorage.setItem('modelstudio-check','ok');localStorage.removeItem('modelstudio-check')}catch{ephemeral=true}
const prefix='ms-workbook-1:', lastKey='studio-last-v1';
function local(k,v){if(ephemeral){if(v!==undefined)sessionStorageFallback.set(k,v);return sessionStorageFallback.get(k)}try{if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}}
async function api(op,args={}){
 if(linkedDirectory)return diskOp(op,args);
 if(op==='list'){
  let projects=[];try{projects=(ephemeral?Array.from(sessionStorageFallback.keys()):Object.keys(localStorage)).filter(k=>k.startsWith(prefix)).map(k=>JSON.parse(local(k))).sort((a,b)=>b.mtime-a.mtime)}catch{}
  return {root:'Browser storage',projects}
 }
 if(op==='read')return JSON.parse(local(prefix+args.id)||'null');
 if(op==='delete'){
  const key=prefix+args.record.id;
  assertSameProject(JSON.parse(local(key)||'null'),args.record);
  removeLocal(key);
  return;
 }
 if(op==='save'||op==='create'){
  const key=args.id||unique(),obj={id:key,mtime:Date.now()/1000,text:args.text};
  if(op==='save'&&JSON.parse(local(prefix+key)||'null')?.text!==args.expected)return {conflict:true};
  if(local(prefix+key,JSON.stringify(obj))==null)throw new Error('Browser storage unavailable. Download READ.md to keep your work.');
  return obj;
 }
}
let P,id='',last='',root='',records=[],tab='map',drawer='',popup='',ref='guide',filter={q:'',status:'',kind:'',star:false,compact:false},newInfo=null,editing='',dirty=0,saving=null,conflict=false,checking=false,undo=null,timer,noticeTimer,selected='',drag='',cols=4;
const stage=s=>P.stages.find(x=>x.id===s),task=tid=>allTasks(P).find(x=>x.id===tid);
const shorts={V:['Scope & valuation date','Business data','Normalization','Operating forecast','Free cash flow','Discount rate','Terminal value','Equity bridge','Comparables','Sensitivity & price','Review & decision'],F:['Scope & horizon','Source data','Workbook design','Assumptions','Revenue & capacity','Operating costs','Taxes','Working capital','Capex & financing','Financial statements','Break-even tests','Budget & close']};
const nameOf=s=>BOOK[s.id[0]==='F'?'fpa':'val'].stages[+s.id.slice(1)-1]?.title===s.title?shorts[s.id[0]]?.[+s.id.slice(1)-1]||s.title:s.title;
const stageIcon=s=>modelIndex.get(s.id)?.icon||({Bdcf:'money',Bpeers:'compare',Bdeal:'balance',Bleases:'clock',Bcapacity:'bars',Bplans:'layers',Bforecast:'trend',Bstress:'fork'})[s.id]||(!/^[FV]/.test(s.id)?'block':(s.id[0]==='V'?['target','data','bars','trend','money','percent','layers','balance','compare','fork','verify']:['target','data','layers','sliders','trend','money','percent','clock','balance','fork','verify'])[+s.id.slice(1)-1]);
const phase=s=>modelIndex.has(s.id)?(s.id==='MDash'?'review':({setup:'inputs',schedules:'build',statements:'review',analysis:'test'})[modelIndex.get(s.id).group]):s.id[0]==='B'?(['Bpeers','Bstress','Bdeal'].includes(s.id)?'test':'build'):!(/^[VF]/.test(s.id))?'custom':(+s.id.slice(1)<=3?'inputs':+s.id.slice(1)>=(s.id[0]==='V'?11:12)?'review':+s.id.slice(1)>=(s.id[0]==='V'?9:11)?'test':'build');
const fNum=n=>String(n).padStart(2,'0');
function toast(msg){$('notice').textContent=String(msg);$('notice').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').hidden=true,4400)}
function error(e){
 if(e?.name==='AbortError')return;
 const msg=e?.message||String(e);
 if($('problem')){$('problem').textContent=msg;$('dialogbody').scrollTop=0}else toast(msg)
}
function syncLabel(){
 if(!$('sync'))return;
 $('sync').innerHTML=`<span class="dot ${conflict?'warn':''}"></span>${conflict?'Review changes':dirty||saving?'Saving…':!id?'Unsaved draft':linkedDirectory?'Saved to disk':ephemeral?'Session only':'Saved in browser'}`;
}
function warn(msg){
 conflict=true;syncLabel();$('syncwarn')?.remove();const d=document.createElement('div');d.id='syncwarn';
 d.innerHTML=`<strong>Save paused</strong><p>${esc(msg)}</p><div class="row wrap">${btn('recover','Save as new project','copy')+btn('reload','Reload saved version')+btn('brief','View draft')}</div>`;document.body.append(d);
}
function schedule(){dirty++;syncLabel();clearTimeout(timer);timer=setTimeout(flush,230)}
async function flush(){
 clearTimeout(timer);
 if(saving){await saving;return conflict?false:dirty?flush():true}
 if(conflict)return false;
 if(!dirty||!P)return true;
 const txt=savedMarkdown(P,last),start=dirty;
 saving=(async()=>{
  try{
   const saved=parseMarkdown(txt);
   const r=await api(id?'save':'create',{id,name:P.name,text:txt,expected:last});
   if(r?.conflict){warn('Another editor changed READ.md. Keep your edits in a new project or load the newer file.');return}
   id=r.id;rememberRules(P,id);rememberApprovals(saved,id);last=txt;local(lastKey,id);if(dirty===start)dirty=0;
  }catch(e){warn(e?.message||String(e))}
 })();
 await saving;saving=null;syncLabel();
 if(dirty&&!conflict)return flush();
 return !conflict;
}
window.studioFlush=flush;
async function reloadSources(){
 const list=await api('list');root=list.root;records=list.projects;
}
function adopt(rec,parsed){
 const project=parsed||resumeRules(parseMarkdown(rec.text),rec.id);
 beginVersion(project,rec.id);
 P=project;if(parsed)rememberRules(P,rec.id);camera=null;gesture=null;setCanvasTool('arrow');id=rec.id;last=rec.text;dirty=0;conflict=false;undo=null;selected='';local(lastKey,id);$('syncwarn')?.remove();closeDialog();render();$('page').scrollTop=0;
}
async function syncFromFile(){
 if(checking||dirty||saving||!id||conflict||popup||gesture||document.hidden||['TEXTAREA','INPUT','SELECT'].includes(document.activeElement?.tagName))return;
 const refId=id;checking=true;
 try{
  const rec=await api('read',{id});if(!rec)throw new Error('Project file is missing.');
  if(rec.id!==id||id!==refId||dirty||saving||popup||gesture||conflict||rec.text===last)return;
  const current=resumeRules(parseMarkdown(rec.text),id);
  if(last.includes('\nProject ID: ')&&(P.projectId!==current.projectId||current.revision<P.revision||current.revision===P.revision&&scopeBody(rec.text)!==scopeBody(last))){
   warn(modelText('The linked brief changed identity, revision or requirements. Review it before reloading.','O documento vinculado mudou de ID, revisão ou requisitos. Confira antes de recarregar.'));return;
  }
  beginVersion(current,id);
  if(!current.stages.some(s=>s.id===selected))selected=current.stages[0]?.id||'';if(!current.stages.length&&tab==='trace')tab='map';P=current;last=rec.text;undo=null;render();toast('Updated from READ.md');
 }catch(e){warn(e?.message||String(e))}finally{checking=false}
}
function checkpoint(){undo=copy(P)}
function commit(){revisionText(P,true);schedule();render()}

const appearance={
 en:{label:'Appearance',day:'Light',night:'Dark'},
 pt:{label:'Aparência',day:'Claro',night:'Escuro'}
};
function themePicker(){
 const labels=appearance[document.documentElement.lang.split('-')[0]]||appearance.en;
 return `<div class="theme-picker" role="group" aria-label="${labels.label}">${['day','night'].map(key=>`<button type="button" data-a="theme:${key}" aria-pressed="${document.documentElement.dataset.theme===key}">${icon(key==='day'?'sun':'moon')}${labels[key]}</button>`).join('')}</div>`;
}
function sidebar(){
 const count=stats(allTasks(P)),scroll=$('stageRail')?.scrollTop||0;
 $('sidebar').innerHTML=`<div class="brand">${brand}Model Studio<div class="stretch"></div><div class="mobile">${ico('menu','close','Close sidebar')}</div></div>
 <button class="projectpick" data-a="projects" title="Switch project"><span class="tile">${icon('folder')}</span><span class="stretch"><strong class="ellipsis">${esc(P.name)}</strong><small>${modelLabel(P)} · Projects</small></span>${icon('swap')}</button>
 ${btn('new','New project','plus','sidebar-btn')+btn('pick','Import project','import','sidebar-btn')+btn('templates','Templates','layers','sidebar-btn')+btn('profile','Model setup','sliders','sidebar-btn mobile-setup')}
 <div class="progress-card"><div class="split"><span class="caps">Progress</span><span class="pct">${count.total?count.pct+'%':'—'}</span></div><div class="meter"><i style="width:${count.pct}%"></i></div><small>${count.done} / ${count.total} ${modelText('tasks documented','tarefas documentadas')}${count.skip?' · '+count.skip+' N/A':''}</small></div>
 <div class="split rail-head"><span class="caps">${P.blank?'Blocks':'Stages'} · ${P.stages.length}</span>${P.blank?ico('blocks','plus','Choose blocks'):ico('addStage','plus','Add stage')}</div><div class="stage-nav" id="stageRail">
 ${!P.stages.length?'<p class="blank-hint">Selected blocks will appear here in working order.</p>':''}
 ${P.stages.map((s,i)=>{const q=stats(s.tasks);return `<button class="stepnav ${selected===s.id?'selected':''}" data-a="stage:${s.id}" title="${esc(s.title)}"><span class="num ${q.total&&q.done===q.total?'filled':q.done?'begun':''}">${q.total&&q.done===q.total?icon('check'):i+1}</span><span class="ellipsis">${esc(nameOf(s))}</span></button>`}).join('')}</div>
 <div style="padding-bottom:9px">${btn('sourceSetup',modelText('Data sources','Fontes de dados'),'folder','sidebar-btn')+btn('linkWorkspace',linkedDirectory?'Folder connected':'Link Projects folder','link','sidebar-btn')}</div>
 <div class="foot">${themePicker()}<strong id="sync"></strong><small>${linkedDirectory?'Projects / READ.md':ephemeral?'Download before leaving':'Local to this browser'}</small></div>`;
 $('stageRail').scrollTop=scroll;syncLabel()
}
function topbar(){
 $('top').innerHTML=`<div class="mobile">${ico('menu','menu','Open sidebar')}</div><div class="desktopToggle">${ico('rail','rail','Toggle sidebar')}</div><div class="tabs">${[['map','Canvas','map'],['tasks','Checklist','list'],['ref','Reference','book']].map(([key,label,ic])=>btn('tab:'+key,label,ic,'tab '+(tab===key||tab==='trace'&&key==='map'?'on':''))).join('')}</div><div class="row top-actions">${undo?ico('undo','undo','Undo last change'):''}${btn('profile','Model setup','sliders','btn secondary')+btn('brief','Agent brief','agent','btn dark')}</div>`
}
function title(h,sub,actions){return `<div class="page-title"><div><h1>${esc(h)}</h1><p>${esc(sub)}</p></div><div class="actions">${actions}</div></div>`}
function render(){
 if(!P)return;const old=$('page').scrollTop;sidebar();topbar();
 $('page').innerHTML=tab==='map'?blueprint():tab==='trace'?connections():tab==='tasks'?checklist():reference();
 $('page').scrollTop=old;mountCanvas();
}
function taskCard(t){
 t={...t,...scopedTask(P,t)};
 return `<article class="task ${t.status==='x'?'done':t.status==='-'?'skip':''}" id="task-${t.id}"><input type="checkbox" data-check="${t.id}" id="ck-${t.id}" ${t.status==='x'?'checked':''} aria-label="Complete ${t.id}"><div class="stretch">
 <div class="head"><span class="mono muted">${t.id}</span><span class="tag ${t.kind}">${t.kind}</span>${t.essential?'<span title="Essential" class="star">'+icon('star')+'</span>':''}</div><label for="ck-${t.id}">${esc(t.title)}</label>
 <p class="checkbody">${esc(t.detail)}</p>
 ${t.status===' '&&pendingExclusions.has(t.id)?'<small class="review-error">'+esc(pendingExclusions.get(t.id))+'</small>':''}
 ${evidenceIssue(t)?'<small class="review-error">'+esc(evidenceIssue(t))+'</small>':''}
 <div class="taskbar">${btn('note:'+t.id,t.note?'Note':'Add note','note',t.note?'set':'plain')+btn('skip:'+t.id,t.status==='-'?'N/A · restore':'N/A','',t.status==='-'?'set':'plain')+btn('editTask:'+t.id,'Edit','edit','plain')}</div>
 <textarea rows="2" id="nt-${t.id}" data-note="${t.id}" placeholder="Evidence, decision, owner or reason to skip" ${t.note?'':'hidden'}>${esc(t.note)}</textarea></div></article>`
}
function filtered(t){
 if(filter.q&&P.evidenceScope)t={...t,...scopedTask(P,t)};
 return (!filter.star||t.essential)&&(!filter.kind||t.kind===filter.kind)&&(!filter.status||(filter.status==='notes'?t.note:t.status===filter.status))&&(!filter.q||[t.id,t.title,t.detail,t.note,t.kind].join(' ').toLowerCase().includes(filter.q.toLowerCase()))
}
function options(rows,value){return rows.map(([k,v])=>`<option ${k===value?'selected':''} value="${esc(k)}">${esc(v)}</option>`).join('')}
function groups(){
 return P.stages.map((s,i)=>{
  const list=s.tasks.filter(filtered);
  if(!list.length&&s.tasks.length)return '';
  return `<section class="taskgroup" id="group-${s.id}"><div class="split grouphead"><div><h3><span class="caps">${fNum(i+1)} &nbsp;</span>${esc(s.title)}</h3><small>${esc(s.output)}</small></div>${btn('addTask:'+s.id,'Task','plus')}</div>${list.map(taskCard).join('')}</section>`
 }).join('')||'<div class="empty">No tasks match these filters. '+btn('reset','Clear filters')+'</div>'
}
function checklist(){
 if(!P.stages.length)return title('Checklist',P.name,btn('blocks','Add blocks','plus','btn prime'))+'<div class="empty">Add a block to start your checklist.</div>';
 return title('Checklist',P.name+' · '+stats(allTasks(P)).remaining+' open tasks',btn('compact',filter.compact?'Show details':'Hide details','list')+btn('addTask','Add task','plus','btn prime'))+
 `<div class="panel"><div class="filters"><input type="search" placeholder="Search checks and notes" id="search" value="${esc(filter.q)}" aria-label="Search tasks">
 <select id="status" aria-label="Status">${options([['','All statuses'],[' ','Open'],['x','Complete'],['-','N/A'],['notes','With notes']],filter.status)}</select><select id="kind" aria-label="Task type">${options([['','All types'],...kinds.map(k=>[k,k])],filter.kind)}</select>${btn('star','Essentials','star','btn '+(filter.star?'active':''))+btn('reset','Reset','','light')}</div>
 <div id="groups" class="${filter.compact?'fold':''}">${groups()}</div></div>`
}
function external(i){const [org,title,detail,url]=REF.sources[i];return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(org+' · '+title)} ${icon('out')}</a>`}
function reference(){
 const b=BOOK[P.wf],items=[['guide',modelText('CFI guidelines','Guia do CFI')],['reminders','Do not forget'],['request','Data request'],['changes','Change tests'],['market','Market inputs'],['examples','Examples'],['tools','Tool checks'],['sources','Sources']];
 const boxes=rows=>rows.map(([k,v])=>`<div class="box"><h3>${esc(k)}</h3><p>${esc(v)}</p></div>`).join('');
 let content={
  guide:boxes(modelReference().map(([h,detail,pages])=>[h,detail+' · CFI, Financial Modeling Guidelines, pp. '+pages])),
  reminders:`<ol>${b.reminders.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol>`,
  request:btn('copyRequest','Copy request','copy')+`<p class="prose" id="request">${esc(b.request)}</p>`,
  changes:`<div class="tablewrap"><table><tr><th>What changed</th><th>Update</th><th>Check</th></tr>${b.changes.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')}</table></div>`,
  market:`<div class="mini">Record the value, date, source, units and rationale for each input. Refresh market data for every decision date.</div>`+REF.market.map(([k,v,d,i])=>`<div class="box"><h3>${esc(k)}</h3><p>${esc(v)} · ${external(i)}</p><p>${esc(d)}</p></div>`).join(''),
  examples:boxes(b.examples.map(x=>[x.title,x.text])),
  tools:boxes(REF.tools),
  sources:modelGuides.map(g=>`<div class="box"><a href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">CFI · ${esc(g.title)} ${icon('out')}</a></div>`).join('')+REF.sources.map((r,i)=>`<div class="box">${external(i)}<p>${esc(r[2])}</p></div>`).join('')
 }[ref];
 return title('Reference',modelLabel(P)+' · '+P.name,btn('profile','Add project notes','edit'))+`<div class="panel"><div class="refmenu">${items.map(([k,v])=>btn('ref:'+k,v,'','sub '+(ref===k?'on':''))).join('')}</div><div class="reading">${content}</div></div>`
}


const val=k=>$(k)?.value?.trim()||'';
function field(k,title,value='',ph='',long=false){return `<label class="field">${esc(title)}${long?`<textarea id="${k}" rows="4" placeholder="${esc(ph)}">${esc(value)}</textarea>`:`<input id="${k}" type="text" placeholder="${esc(ph)}" value="${esc(value)}">`}</label>`}
const agentChoices=['Any agent','Claude Code','Codex','Gemini CLI','Cursor'];
// Suggestions only: an empty field keeps the brief vendor-neutral.
const modelChoices=['Claude Opus 5.5, maximum effort'];
function modelField(value=''){return `<label class="field">Model and effort<input id="agentModel" type="text" list="modelChoices" placeholder="Largest model, high effort" value="${esc(value)}"></label><datalist id="modelChoices">${modelChoices.map(x=>'<option value="'+esc(x)+'"></option>').join('')}</datalist>`}
function agentField(value=''){return `<label class="field">Agent<input id="agent" type="text" list="agentChoices" placeholder="Any agent" value="${esc(value)}"></label><datalist id="agentChoices">${agentChoices.map(x=>'<option value="'+esc(x)+'"></option>').join('')}</datalist>`}
const choice=(a,h,sub,on=false)=>`<button class="choice ${on?'on':''}" data-a="${esc(a)}"><strong>${esc(h)}</strong><small>${esc(sub)}</small></button>`;
const box=(k,label,checked=false)=>`<label class="check"><input type="checkbox" id="${k}" ${checked?'checked':''}>${esc(label)}</label>`;
let focusReturn;
function modal(key,h,kicker,body,foot='',cls=''){
 if(!popup)focusReturn=document.activeElement;
 $('layout').inert=true;popup=key;
 $('overlay').innerHTML=`<div class="backdrop ${cls==='drawer'?'panelmode':''}"><section role="dialog" aria-modal="true" aria-label="${esc(h)}" class="dialog ${cls}"><div class="dialog-header split"><div><div class="caps">${esc(kicker)}</div><h2>${esc(h)}</h2></div>${ico('close','close','Close')}</div><div class="dialog-body" id="dialogbody"><div id="problem" class="error" role="alert"></div>${body}</div>${foot?'<div class="dialog-foot">'+foot+'</div>':''}</section></div>`;
 $('overlay').querySelector('button')?.focus({preventScroll:true});
}
function closeDialog(){
 popup='';drawer='';$('overlay').innerHTML='';$('layout').inert=false;
 if(focusReturn?.isConnected)focusReturn.focus({preventScroll:true});focusReturn=null;
}
const finish=(action,label='Save')=>btn('cancel','Cancel')+btn(action,label,'','btn prime');
function stageView(sid,retain=false){
 const s=stage(sid);if(!s){closeDialog();return}
 const y=retain?$('dialogbody')?.scrollTop||0:0;
 selected=sid;drawer=sid;sidebar();
 const i=P.stages.indexOf(s),count=stats(s.tasks);
 const inputs=s.inputs.map(x=>`<button class="pill" data-a="stage:${esc(x)}">${esc(stage(x)?.title||x)} ${icon('right')}</button>`).join('');
 modal('stage',s.title,`Stage ${fNum(i+1)} / ${P.stages.length} · ${count.done} of ${count.total} complete`,
 `<div class="mini"><strong>Deliverable</strong><p>${esc(s.output||'Choose an output in Edit stage.')}</p></div>
 ${inputs?'<small>Required inputs</small><div style="margin:4px 0 14px">'+inputs+'</div>':''}
 <div class="tools">${btn('editStage:'+sid,'Edit stage','edit')+btn('addTask:'+sid,'Add task','plus')+btn('addAfter:'+sid,P.blank?'Add blocks':'Insert after','block')+btn('trace:'+sid,'Connections','fork')}</div>
 ${s.tasks.map(taskCard).join('')||'<div class="empty">Add your first task to this stage.</div>'}`,
 (i?btn('stage:'+P.stages[i-1].id,'Previous','left'):'')+'<div class="stretch"></div>'+btn('close','Close')+(i+1<P.stages.length?btn('stage:'+P.stages[i+1].id,'Next stage','right','btn prime'):''),'drawer');
 $('dialogbody').scrollTop=y;
}
async function projects(){
 if(!await flush())return;
 await reloadSources();
 modal('projects','Projects',linkedDirectory?'Linked Projects folder':ephemeral?'Session only · download to keep your edits':'Browser workspace',
 `<div class="pair project-start">${choice('new','New project','Choose FP&A or Valuation')+choice('pick','From existing project','Folder, workbook or checklist')}</div>
 ${btn('duplicate','Duplicate project','copy','light')+btn('saveTemplate','Save as template','layers','light')}<hr class="sepline">
 ${records.map(projectRow).join('')||'<p>New projects will appear here.</p>'}`,
 btn('linkWorkspace',linkedDirectory?'Manage folder':'Link Projects folder','link')+btn('close','Close'));
}
let attaching=false;
function newProject(info={},sel=''){
 newInfo=info;
 const wf=sel||info.wf||P.wf;
 const has=info.existing?.wf===wf;
 const blank=has?!!info.existing.blank:info.start==='blank'||(!info.source&&!info.existing&&info.start!=='full');
 newInfo={...info,start:has?'existing':blank?'blank':'full'};
 const startMode=!info.existing?`<div class="mode-select">${choiceMode('blank','Blank canvas','block',blank)+choiceMode('full','Full workflow','list',!blank)+btn('templates','Templates','layers','sub')}</div>`:'';
 function choiceMode(k,label,ic,on){return btn('start:'+k,label,ic,'sub '+(on?'on':''))}
 const opts=['val','fpa'].map(k=>{
  const z=has&&k===wf?info.existing:fresh(k,'Blank');
  return choice('choose:'+k,modeName(k),blank&&!has?(k==='val'?modelText('Income, market, assets, deals and options','Renda, mercado, ativos, transações e opções'):modelText('Core models and projects for planning, pricing, staffing and automation','Modelos e projetos de planejamento, preços, equipe e automação')):z.stages.length+' stages · '+allTasks(z).length+' tasks · '+allTasks(z).filter(t=>t.essential).length+' essential',wf===k)
 }).join('');
 const suggestions=(blank?[]:info.suggest||[]).map(i=>box('extra-'+i,REF.extras[i][0],info.chosen?info.chosen.includes(i):true)).join('');
 const supp=info.source?`<div class="mini"><strong>${esc(info.source)}</strong><p>${esc(info.why)}</p><small>${info.inventory.length} source items indexed</small>${suggestions?'<p>Suggested stages from file and tab names</p>'+suggestions:''}</div>`:'';
 const base=has?info.existing:{};
 const keep=info.keep??!!info.restore;
 const savedTeam=info.restore&&!info.template&&base.maestro===true&&base.calculations==='Calculate and build';
 const restoreTeam=savedTeam&&keep;
 const values=info.draft||{...defaults(),...base,calculations:restoreTeam?base.calculations:'Planning only',maestro:!!restoreTeam,destination:info.restore?base.destination||'':'',source:info.restore?base.source||'':info.source||'',modelFile:info.modelFile||'',inventory:info.inventory||[]};
 values.customRules=has?(base.customRules||[]):[];values.wf=wf;values.blank=blank;values.topics=(values.topics||[]).filter(key=>Object.hasOwn(topics[wf],key));
 sourceDraft=[...values.inventory];
 const presetId=wf+'Preset';
 modal('new',info.template?'New project from template':'New project',info.template?info.existing.name:'Choose a workflow',startMode+supp+`<div class="pair project-start">${info.template?'<strong>'+esc(modelLabel(info.existing))+' · '+info.existing.stages.length+' blocks</strong>':opts}</div><input type="hidden" id="wf"  value="${wf}">
 ${field('name','Project name',info.name||'',wf==='val'?'Company · Valuation':'Company · Operating plan')}
 ${blank&&!info.existing?presetField(wf,info[presetId],info.valMethods):''}
 ${info.template?'':has?box('keep',savedTeam?modelText('Carry over progress, evidence, notes and specialist settings','Manter progresso, evidências, anotações e configuração dos especialistas'):'Carry over progress, evidence and project notes',keep):info.existing?'<p class="hint">Switching workflows starts a fresh checklist.</p>':''}
 ${has?'<p class="hint">'+(savedTeam?modelText('Review the saved build permissions. Clear this option to start in planning mode.','Confira as permissões de criação salvas. Desmarque esta opção para iniciar no modo de planejamento.'):'Review permissions for this copy. Calculations start in planning mode.')+'</p>':''}
 ${blank&&!has?'<details class="start-options"><summary>Model setup and sources</summary>'+setupFields(values)+'</details>':setupFields(values)}`,finish('create','Create project'),'wide');
 if(savedTeam)$('keep').onchange=()=>{
  const restore=$('keep').checked;
  $('calculations').value=restore?base.calculations:'Planning only';
  $('maestro').checked=restore;
  $('calculations').dispatchEvent(new Event('change',{bubbles:true}));
 };
 if($(presetId))$(presetId).onchange=()=>{
  newInfo[presetId]=val(presetId);
  $(presetId+'Note').textContent=pickerPack(newInfo[presetId])?.description||pickerText().blankNote;
  if(wf==='val'){
   newInfo.valMethods=[];
   $('valMethods').innerHTML=projectMethods(newInfo.valPreset);
  }
 };
 if($('valMethods'))$('valMethods').onchange=()=>{
  newInfo.valMethods=Array.from($('valMethods').querySelectorAll('[data-method]:checked'),el=>el.dataset.method);
 };
 startReference(values.designReference,false);updateSourceView();$('name').focus({preventScroll:true})
}
function profile(draft=P){
 draft={...draft,wf:P.wf};sourceDraft=[...draft.inventory];
 modal('profile','Model setup',modelLabel(P),field('name','Project name',draft.name)+setupFields(draft,true)+`<hr class="sepline"><div class="pair">${field('date','As of',draft.date,'YYYY-MM-DD')+field('currency','Currency & units',draft.currency,'BRL thousands')}</div><div class="pair">${agentField(draft.agent)+modelField(draft.agentModel)}</div>`+
 field('decision','Decision and threshold',draft.decision,'What would change your recommendation?')+field('owner','Owner',draft.owner)+field('context','Project notes for people and agents',draft.context,'Constraints, assumptions, open questions and evidence',true),finish('saveProfile'),'wide');
 startReference(draft.designReference,true);updateSourceView();
}
function addSuggestions(p){
 for(const index of newInfo.suggest||[]){
  if(!$('extra-'+index)?.checked)continue;
  const [title,out,...checks]=REF.extras[index];
  if(p.stages.some(s=>s.title===title))continue;
  const target=([0,1,4].includes(index)?(p.wf==='val'?'V4':'F5'):(p.wf==='val'?'V10':'F10'));
  const at=p.stages.findIndex(s=>s.id===target);
  if(at<0)continue;
  const dest=p.stages[at],source=p.stages[Math.max(0,at-1)];
  const extra=custom(title,out,at?[source.id]:[],checks);dest.inputs.push(extra.id);p.stages.splice(at,0,extra);
 }
}
function showOrder(){
 const errs=ordered(P);
 const scroll=popup==='order'?$('dialogbody').scrollTop:0;
 modal('order',P.blank?'Block order':'Stage order',modelLabel(P),`<p class="hint">Arrows on the canvas show required inputs. Change the working sequence here. Positions on the canvas are independent.</p>
 ${errs.length?'<div class="mini">'+esc(errs.map(x=>x.text).join(' '))+'</div>':'<div class="mini">Every required input comes before its dependent stage.</div>'}
 ${P.stages.map((s,i)=>`<div class="order"><span class="mono">${fNum(i+1)}</span><div class="stretch"><strong>${esc(s.title)}</strong><br><small>${esc(s.inputs.map(x=>stage(x)?.title||x).join(' · ')||'No required inputs')}</small></div>${ico('up:'+s.id,'up','Move earlier')+ico('down:'+s.id,'down','Move later')+ico('editStage:'+s.id,'edit','Edit inputs')}</div>`).join('')}`,
 (errs.length?btn('sort','Fix order','fork'):'')+btn('close','Done','','btn prime'));
 $('dialogbody').scrollTop=scroll;
}
let insertAt='',stageDraft=null;
function stageLibrary(after=''){
 insertAt=after;if(P.blank){openPicker();return}
 const missing=fresh(P.wf,'Original').stages.filter(s=>!stage(s.id));
 modal('library','Add a stage',after?'After '+stage(after).title:'Design the model',
 choice('custom','Custom stage','Define a deliverable, required inputs and your own checks.')+
 REF.extras.map(([title,desc],i)=>choice('kit:'+i,title,desc)).join('')+
 (missing.length?'<hr class="sepline"><h3>Restore from template</h3>'+missing.map(s=>choice('restore:'+s.id,s.title,s.output)).join(''):''),
 btn('close','Cancel'));
}
function editStage(s,isNew){
 editing=isNew?'':s.id;stageDraft=copy(s);
 const opts= P.stages.filter(a=>a.id!==editing);
 modal('editStage',P.blank?(isNew?'Add block':'Edit block'):isNew?'Add stage':'Edit stage',isNew?'Model design':s.id,
 field('title','Name',s.title,'Customer retention')+field('output','Deliverable',s.output,'What should this stage produce?',true)+
 (isNew?`<label class="field">Insert after<select id="after">${options([['','At the beginning'],...opts.map(a=>[a.id,a.title])],insertAt||opts.at(-1)?.id||'')}</select></label>`:'')+
 `<strong>Required inputs</strong><p class="hint">Choose the stages that supply this one. Cycles are blocked.</p><div class="scrollbox">${opts.map(a=>box('input-'+a.id,a.title,s.inputs.includes(a.id))).join('')}</div>`,
 (!isNew&&(P.blank||P.stages.length>1)?btn('removeStage','Remove','trash','btn danger')+'<div class="stretch"></div>':'')+finish('saveStage',isNew?(P.blank?'Add block':'Insert stage'):'Save changes'));
}
function saveStage(){
 const s=stageDraft;s.title=flat(val('title'));s.output=flat(val('output'));
 if(!s.title)throw new Error('Enter a stage name.');
 s.inputs=P.stages.filter(a=>$('input-'+a.id)?.checked).map(a=>a.id);
 const changed=P.stages.slice();
 if(editing)changed[changed.findIndex(x=>x.id===editing)]=s;
 else changed.splice(P.stages.findIndex(x=>x.id===val('after'))+1,0,s);
 topological({stages:changed.slice()});
 checkpoint();
 if(editing&&(stage(editing).title!==s.title||stage(editing).output!==s.output))keepEditedBlock(P,s);
 P.stages=changed;if(P.blank)syncSelection(P);selected=s.id;if(!editing)camera=null;commit();stageView(s.id);
}
function editTask(t,sid){
 if(t)t={...t,...scopedTask(P,t)};
 editing=t?.id||'';
 modal('editTask',t?'Edit task':'Add task',modelLabel(P),
 `<label class="field">Stage<select id="parent">${options(P.stages.map(s=>[s.id,s.title]),sid||drawer||selected||P.stages[0].id)}</select></label>`+
 field('title','What needs to happen?',t?.title,'Reconcile billing to bank deposits')+
 field('detail','What to check',t?.detail,'Inputs, formula, threshold or evidence',true)+
 `<label class="field">Task type<select id="type">${options(kinds.map(x=>[x,x]),t?.kind||'Build')}</select></label>`+box('essential','Mark as essential',t?.essential),
 (t?btn('removeTask','Remove','trash','btn danger')+'<div class="stretch"></div>':'')+finish('saveTask',t?'Save changes':'Add task'));
}
function saveTask(){
 const s=stage(val('parent')),title=flat(val('title')),detail=flat(val('detail')),kind=val('type'),star=$('essential').checked;
 if(!title)throw new Error('Give this task a name.');
 checkpoint();
 if(editing){
  const t=task(editing),parent=P.stages.find(a=>a.tasks.includes(t));
  if(parent!==s){keepEditedBlock(P,parent);parent.tasks=parent.tasks.filter(x=>x!==t);s.tasks.push(t)}
  const shown=scopedTask(P,t);
  Object.assign(t,{title:title===shown.title?t.title:title,detail:detail===shown.detail?t.detail:detail,kind,essential:star});
 }else addTask(s,title,detail,kind,star);
 keepEditedBlock(P,s);
 commit();
 if(drawer||tab==='map'){stageView(s.id);if(!editing)$('dialogbody').scrollTop=$('dialogbody').scrollHeight}else{closeDialog();toast('Task saved')}
}
function moved(from,to){
 if(from<0||to<0||to>=P.stages.length||from===to)return;
 checkpoint();const s=P.stages.splice(from,1)[0];P.stages.splice(to,0,s);commit();
}
function briefEvidence(p){
 const tasks=allTasks(p);
 if(!tasks.length)return '<p>'+(!p.stages.length?modelText('No blocks selected.','Nenhum bloco selecionado.'):modelText('No checks in the selected blocks.','Nenhuma verificação nos blocos selecionados.'))+'</p>';
 const {remaining,done,skip}=stats(tasks),next=tasks.find(t=>t.status===' ');
 const missing=[],reasons=[],reopen=[];
 const open={
  'BLOCKED EVIDENCE':modelText('Missing evidence','Evidência ausente'),
  'BLOCKED FAILED':modelText('Failed checks','Falhas nos testes'),
  'BLOCKED UNTESTED':modelText('Untested','Sem teste'),
  'BLOCKED DECISION':modelText('Pending decisions','Decisões pendentes'),
  'DEVIATION':modelText('Proposed departures','Alterações propostas'),
  'BLOCKED':modelText('Other blockers','Outros impedimentos')
 };
 const groups=new Map();
 for(const t of tasks){
  const note=t.note.trim();
  if(t.status===' '){
   const key=note.match(/^(BLOCKED(?: EVIDENCE| FAILED| UNTESTED| DECISION)?|DEVIATION)\b/i)?.[1].toUpperCase();
   if(key){
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(t.id);
   }
   continue;
  }
  if(/^(BLOCKED|DEVIATION)\b/i.test(note))reopen.push(t.id);
  else if(evidenceIssue(t))(t.status==='x'?missing:reasons).push(t.id);
 }
 const ids=(label,list)=>list.length?'<p>'+label+' · <span class="mono">'+esc(list.join(', '))+'</span></p>':'';
 const gaps=missing.length+reasons.length;
 return `<div class="brief-evidence">
 <p><strong>${modelText('Open','Em aberto')} ${remaining} · ${modelText('Done','Feitas')} ${done} · N/A ${skip}</strong></p>
 ${next?'<p>'+modelText('Next open task','Próxima tarefa em aberto')+' · '+esc(next.id+' '+scopedTask(p,next).title)+'</p>':''}
 ${groups.size?`<details id="openReasons"><summary>${modelText('Reported reasons for open tasks','Motivos informados para tarefas em aberto')}</summary>
 ${Object.keys(open).map(k=>ids(open[k],groups.get(k)||[])).join('')}</details>`:''}
 ${gaps?`<details><summary>${modelText('Missing notes','Sem anotação')} · ${gaps}</summary>
 ${ids(modelText('[x] Add evidence','[x] Inclua a evidência'),missing)}
 ${ids(modelText('[-] Explain why this does not apply','[-] Explique por que não se aplica'),reasons)}</details>`:''}
 ${reopen.length?`<details><summary>${modelText('Reopen tasks marked BLOCKED or DEVIATION','Reabra as tarefas marcadas como BLOCKED ou DEVIATION')} · ${reopen.length}</summary>
 ${ids(modelText('Task IDs','IDs das tarefas'),reopen)}</details>`:''}
 <p>${modelText('Progress counts documented tasks. Check the supporting evidence before accepting completion.','O progresso conta tarefas documentadas. Confira as evidências antes de aceitar a conclusão.')}</p></div>`;
}
// Reapplying unchanged rules would revive deleted checks and move edited
// tasks back to their original stages on a restore or a simple mode change.
function ruleSignature(p){
 return JSON.stringify(matchesFor(p).map(r=>[r.id,r.target,r.title,r.detail,r.reason]));
}
function updateSetupChecks(p,before){
 if(p.blank)p.topics=blockTopics(p.stages);
 if(before&&before===ruleSignature(p))applyPeriodAxis(p);
 else if(p.blank)syncSelection(p);
 else applyRules(p);
}
function maestroPreview(p){
 if(!maestroEnabled(p))return '';
 const rows=maestroPlan(p);
 if(!rows.length)return '<p class="hint">'+(blockedWorkbook(p)?
  modelText('Maestro is on hold. Resolve the output target first.','Maestro em espera. Confirme o destino do modelo.'):
  modelText('No tasks to assign.','Não há tarefas para distribuir.'))+'</p>';
 const steps=new Map(),titles=new Map(rows.map(r=>[r.id,r.title]));
 for(const {step,id,title,inputs,missing} of rows){
  if(!steps.has(step))steps.set(step,[]);
  const names=missing.length?missing:inputs;
  const caption=missing.length?modelText('Disconnected','Desconectado'):modelText('Wait for','Aguardar');
  const links=names.length?caption+' · '+names.map(k=>titles.get(k)||modelIndex.get(k)?.block.title||k).join(', '):modelText('No prerequisites','Sem pré-requisitos');
  steps.get(step).push(`<div><strong>${esc(title)}</strong> <code>${esc(id)}</code><small>${esc(links)}</small></div>`);
 }
 const groups=[...steps].map(([n,cards])=>`<li class="${n?'':'held'}"><b>${n||modelText('Hold','Pausa')}</b><div>${cards.join('')}</div></li>`);
 return `<details class="maestro-flow"><summary>${modelText('Maestro waterfall','Sequência do Maestro')} · ${rows.length} ${modelText(rows.length===1?'block':'blocks',rows.length===1?'bloco':'blocos')}</summary>
 <p>${modelText('Planned order. Each specialist starts after the Maestro verifies all required outputs. Independent blocks can run together.','Ordem prevista. Cada especialista começa após o Maestro conferir todos os resultados necessários. Blocos independentes podem avançar em paralelo.')}</p>
 <ol>${groups.join('')}</ol></details>`;
}
function showBrief(){
 const extra=activeChecks(P);
 const path=linkedDirectory&&id?(linkedDirectory.path||'Projects')+'/'+id+'/READ.md':'READ.md';
 const text=markdown(P);
 const prompt=agentPrompt(P,path);
 modal('brief','Agent brief','READ.md · '+modelLabel(P),
 `<div class="mini"><div class="path">${esc(path)}</div><p><strong>${briefControls(P)}</strong></p><p>${esc(instructionsFor(P)[1])}</p>
 ${briefEvidence(P)}${ordered(P).length?'<p>Check stage order before handoff.</p>':''}</div>
 ${connectionWarning(P)}${maestroPreview(P)}${reviewPanel(P)}
 <p class="hint">${linkedDirectory?'This artifact and your agent share this Markdown file. External progress changes appear when you return to the main view.':modelText('Send the downloaded brief to the agent. Compare the returned file here to update this project.','Envie o documento baixado ao agente. Compare aqui o arquivo devolvido para atualizar o projeto.')}</p>
 ${extra.length?'<details class="reasons"><summary>Why these extra checks appear</summary>'+rulePreview(P,extra)+'</details>':''}
 <div class="tools">${btn('copyPrompt','Copy agent prompt','copy')+btn('copyText','Copy Markdown','agent')+btn('catalog','WORKFLOWS.md','import')+btn('rules',guideFile(P),'import')}</div>
 <p id="prompt" hidden>${esc(prompt)}</p><pre id="raw">${esc(text)}</pre>`,
 btn('close','Close')+btn('download','Download READ.md','import','btn prime'),'wide');
 displayEvidence();
}
async function copyText(str){
 try{await navigator.clipboard.writeText(str);toast('Copied');return}catch{}
 const temp=document.createElement('textarea');temp.value=str;document.body.append(temp);temp.select();let ok=false;
 try{ok=document.execCommand('copy')}catch{}temp.remove();
 if(ok){toast('Copied');return}
 modal('copy','Copy text','Press ⌘C',`<textarea id="manualCopy" rows="14">${esc(str)}</textarea>`,btn('close','Done'));$('manualCopy').select();
}


async function createRecord(p,issued){
 if(!p.projectId){p.projectId=newProjectId();p.revision=1}
 const text=savedMarkdown(p,issued);parseMarkdown(text);
 const r=await api('create',{name:p.name,text});if(!r?.id||r.conflict)throw Error('Could not create the project. Choose another name and try again.');tab='map';filter={q:'',status:'',kind:'',star:false,compact:false};
 adopt({...r,text},p);
}
function resetFilter(){filter={q:'',status:'',kind:'',star:false,compact:false}}
function redraw(){render();if(drawer)stageView(drawer,true)}
async function action(code){
 if(deletingProject)return;
 const [a,k]=code.split(':'),s=stage(k),idx=P.stages.indexOf(s);
 if(a==='menu'){$('layout').classList.toggle('open');return}
 if(a==='theme'&&(k==='day'||k==='night')){
  document.documentElement.dataset.theme=k;
  local('studioTheme',k);
  document.querySelectorAll('.theme-picker button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a===code)));
  return;
 }
 $('layout').classList.remove('open');
 switch(a){
 case 'rail':$('layout').classList.toggle('collapsed');break;
 case 'tool':setCanvasTool(k);break;
 case 'wire':wire(k);break;
 case 'help':shortcuts();break;
 case 'zoom':if(k==='fit')fitWorkspace(true);else changeZoom(k==='reset'?1:camera.scale*(k==='in'?1.18:1/1.18));break;
 case 'arrange':checkpoint();delete P.layout;camera=null;commit();break;
 case 'memo':modal('memo','Project notes','Shared in READ.md',field('context','Decisions, assumptions and questions',P.context,'Add a note for this project',true),finish('saveMemo'));$('context').focus();break;
 case 'saveMemo':checkpoint();P.context=val('context');closeDialog();commit();break;
 case 'close':closeDialog();break;
 case 'cancel':if(drawer)stageView(drawer);else closeDialog();break;
 case 'tab':setCanvasTool('arrow');tab=k;render();$('page').scrollTop=0;break;
 case 'ref':ref=k;render();$('page').scrollTop=0;break;
 case 'stage':if(tab==='trace'&&selected!==k){selected=k;render()}else stageView(k);break;
 case 'projects':await projects();break;
 case 'deleteProject':await deleteProject(+k);break;
 case 'referenceProject':{
  const record=records[+k];
  if(!record||record.id===id)break;
  profile({...P,designReference:savedSnapshot(record)});
  $('referencePanel').scrollIntoView({block:'start'});$('referenceProject').focus({preventScroll:true});break
 }
 case 'clearReference':$('referenceProject').value='';chooseSnapshot(null);break;
 case 'chooseReference':$('referenceFile').click();break;
 case 'refreshReference':{
  const el=$('referenceProject'),key=el.value;
  if(!el.choices.has(key))break;
  const record=await api('read',{id:key});
  if(!record)throw Error(modelText('Reference unavailable. The saved outline is unchanged.','Referência indisponível. A estrutura salva foi mantida.'));
  if($('referenceProject')===el&&el.value===key){
   const snap=savedSnapshot(record);el.choices.set(key,snap);chooseSnapshot(snap,true);
   toast(modelText('Snapshot refreshed. Save to keep it.','Estrutura atualizada. Salve para manter.'));
  }
  break
 }
 case 'templates':case 'saveTemplate':case 'confirmTemplate':case 'downloadCurrent':case 'useTemplate':case 'importTemplate':case 'exportTemplate':case 'deleteTemplate':await templateAction(a,k);break;
 case 'new':if(await flush())newProject();break;
 case 'duplicate':newProject({name:P.name+' copy',wf:P.wf,existing:copy(P)});break;
 case 'start':newProject({...newInfo,start:k,draft:readDesign(),name:val('name')},val('wf'));break;
 case 'choose':{
  const draft=readDesign();
  if(newInfo.restore&&newInfo.existing?.maestro&&k!==val('wf'))Object.assign(draft,{calculations:'Planning only',maestro:false});
  newProject({...newInfo,draft,keep:!!$('keep')?.checked,name:val('name'),chosen:(newInfo.suggest||[]).filter(i=>$('extra-'+i)?.checked)},k);break
 }
 case 'workspaceRoot':useWorkspaceFolder('.');break;
 case 'workspaceProject':if(linkedDirectory?.path&&id)useWorkspaceFolder(linkedDirectory.path+'/'+id);break;
 case 'chooseSourceFolder':await chooseSourceFolder();break;
 case 'chooseOutputFolder':await chooseOutputFolder();break;
 case 'attachFolder':case 'attachFiles':attaching=true;{const input=$(a==='attachFolder'?'folderUpload':'upload');input.value='';input.click();break}
 case 'clearInventory':refreshForm({inventory:[]});break;
 case 'pick':importView();break;
 case 'pickFolder':case 'pickFile':{attaching=false;const input=$(a==='pickFile'?'upload':'folderUpload');input.value='';input.click();break}
 case 'linkWorkspace':await startLink();break;
 case 'linkPath':await linkDesktopFolder(val('folderPath'));break;
 case 'installApp':case 'openApp':{
  const r=await desktopApi?.install?.[a==='installApp'?'request':'open']?.();
  if(r==='installed'||r==='opened')closeDialog();else if(r==='failed'||r==='unavailable')throw new Error(a==='installApp'?'Could not install the app here. Use Install as app in the artifact menu of the Claude desktop app.':'Could not open the app.');
  break
 }
 case 'unlinkDir':await switchStorage(null);break;
 case 'copyDir':case 'openDir':await switchStorage(pendingFolder,a==='copyDir');break;
 case 'catalog':await downloadText('WORKFLOWS.md',catalog());break;
 case 'rules':await downloadText(guideFile(P),AGENT_RULES);break;
 case 'create':{
  if(!val('name'))throw new Error('Give the project a name.');
  const q=fromPick(newInfo,flat(val('name')),val('wf'),!!$('keep')?.checked);
  const design=readDesign();
  design.designReference=normalizeReference(design.designReference);
  if($('keep')?.checked&&newInfo.existing){
   design.inventory=[...new Set([...q.inventory,...design.inventory])];
   if(newInfo.existing.source&&design.source===newInfo.source)design.source=newInfo.existing.source;
  }
  Object.assign(q,design);
  const preset=pickerPack(val(val('wf')+'Preset'));
  const prior=newInfo.existing;
  const restoring=newInfo.restore&&$('keep')?.checked&&prior?.wf===q.wf;
  if(preset)projectPreset(q,preset,newInfo.valMethods);
  else{
   if(!q.blank)addSuggestions(q);
   updateSetupChecks(q,restoring&&ruleSignature(prior));
  }
  if(restoring&&prior.projectId){
   q.projectId=prior.projectId;q.revision=prior.revision;
   if(scopeBody(markdown(q))!==scopeBody(markdown(prior)))q.revision++;
  }
  if(await flush()){await createRecord(q,restoring?newInfo.issued:'');toast('Created '+P.name)}
  break
 }
 case 'open':if(await flush()){tab='map';resetFilter();adopt(await api('read',{id:records[+k].id}))}break;
 case 'recover':await createRecord(branch(P,P.name+' recovered',false));break;
 case 'reload':if(id&&await askConfirm('Discard local changes and read the saved version?','Discard changes',true))adopt(await api('read',{id}));break;
 case 'profile':profile();break;
 case 'folderView':folderView();break;
 case 'designSetup':profile();$('referencePanel').scrollIntoView({block:'start'});$('referenceLocation').focus({preventScroll:true});break;
 case 'indexCanvasFolder':await action('sourceSetup');await action('attachFolder');break;
 case 'sourceSetup':profile();$('workspace').closest('.source-panel').scrollIntoView({block:'start'});$('workspace').focus({preventScroll:true});break;
 case 'deleteRule':changeRule(k);break;
 case 'addRule':changeRule();break;
 case 'saveProfile':{
  if(val('ruleName')||val('ruleDetail')){changeRule();if(val('ruleName')||val('ruleDetail'))return}
  if(!val('name'))throw new Error('Give your project a name.');
  const reference=normalizeReference(readReference()),before=ruleSignature(P);
  checkpoint();P.designReference=reference;P.maestro=readMaestro();
  P.name=flat(val('name'));for(const key of Object.keys(fields))if(!Object.hasOwn(dataHeaders,key))P[key]=flat(val(key));if(/^any agent$/i.test(P.agent))P.agent='';Object.assign(P,readSources());P.inventory=[...sourceDraft];
  if(P.layout&&!hasFolder(P)){delete P.layout.folder;if(!Object.keys(P.layout).length)delete P.layout}
  P.topics=selectedTopics();P.customRules=copy(draftRules);P.context=val('context');updateSetupChecks(P,before);commit();closeDialog();break
 }
 case 'brief':await flush();showBrief();break;
 case 'reviewReturn':$('returnedBrief').click();break;
 case 'reviewWorkbook':$('reviewWorkbookFile').click();break;
 case 'forgetWorkbook':reviewBook=null;reviewSignoffs.clear();displayEvidence();break;
 case 'applyReturn':applyReturn();break;
 case 'reopenEvidence':changeProgress(task(k),' ');showBrief();break;
 case 'copyText':await copyText(markdown(P));break;
 case 'copyPrompt':await copyText($('prompt').textContent);break;
 case 'copyRequest':await copyText(BOOK[P.wf].request);break;
 case 'download':await saveFile('READ.md',markdown(P));break;
 case 'star':filter.star=!filter.star;render();break;
 case 'compact':filter.compact=!filter.compact;render();break;
 case 'reset':resetFilter();render();break;
 case 'note':{const node=$('nt-'+k);node.hidden=!node.hidden;if(!node.hidden)node.focus();break}
 case 'skip':{const t=task(k);changeProgress(t,t.status==='-'?' ':'-');break}
 case 'addTask':editTask(null,k);break;
 case 'editTask':{const t=task(k);editTask(t,P.stages.find(s=>s.tasks.includes(t)).id);break}
 case 'saveTask':saveTask();break;
 case 'removeTask':{
  if(!await askConfirm('Remove this task and its note from this project?','Remove task',true))break;
  checkpoint();keepEditedBlock(P,P.stages.find(st=>st.tasks.some(t=>t.id===editing)));
  for(const st of P.stages)st.tasks=st.tasks.filter(t=>t.id!==editing);commit();if(drawer)stageView(drawer);else closeDialog();break
 }
 case 'trace':selected=k||(stage(selected)?selected:P.stages.find(x=>x.inputs.length>1)?.id||P.stages[0].id);tab='trace';closeDialog();render();break;
 case 'sequence':tab='map';render();break;
 case 'connect':chooseLink(k);break;
 case 'linkin':case 'linkout':{
  const f=stage(selected);
  if(!possibleLink(s,a==='linkin'?'in':'out'))throw new Error('That link would be circular or duplicate.');
  checkpoint();if(a==='linkin')f.inputs.push(s.id);else s.inputs.push(f.id);
  closeDialog();commit();break
 }
 case 'unlink':{
  const f=stage(selected);checkpoint();f.inputs=f.inputs.filter(x=>x!==s.id);s.inputs=s.inputs.filter(x=>x!==f.id);
  commit();break
 }
 case 'order':showOrder();break;
 case 'up':case 'down':moved(idx,idx+(a==='up'?-1:1));showOrder();break;
 case 'sort':checkpoint();topological(P);commit();if(popup==='order')showOrder();break;
 case 'three':openPicker('three');break;
 case 'blocks':openPicker();break;
 case 'blockGroup':pickerGroup=k;$('findBlock').value='';listBlocks();previewSelection();break;
 case 'unpick':pickBlock(k,false);listBlocks();previewSelection();break;
 case 'keepBlock':
  if(pickedOwners.manual.includes(k))pickedOwners.manual=pickedOwners.manual.filter(key=>key!==k);
  else pickBlock(k,true);
  previewSelection();break;
 case 'applyBlocks':await applySelection();break;
 case 'customBlock':{
  if(popup==='blocks'&&proposed&&markdown(proposed)!==markdown(P)){
   if(!await askConfirm('Apply your block selection before adding the custom block?','Apply selection'))break;
   await applySelection();if(popup==='blocks')break;
  }
  insertAt='';drawer='';tab='map';editStage(custom('',''),true);break
 }
 case 'addStage':case 'addAfter':stageLibrary(k);break;
 case 'editStage':editStage(s,false);break;
 case 'kit':{const [h,d,...tasks]=REF.extras[+k];editStage(custom(h,d,insertAt?[insertAt]:[],tasks),true);break}
 case 'custom':editStage(custom('','',insertAt?[insertAt]:[]),true);break;
 case 'restore':{
  const st=fresh(P.wf,'Source').stages.find(t=>t.id===k);
  st.inputs=st.inputs.filter(x=>stage(x));st.tasks=st.tasks.filter(x=>!task(x.id));editStage(st,true);break
 }
 case 'saveStage':saveStage();break;
 case 'removeStage':{
  if((!P.blank&&P.stages.length===1)||!await askConfirm('Remove this stage, its tasks and incoming references from this project?','Remove stage',true))break;
  checkpoint();if(P.layout)delete P.layout[editing];P.stages=P.stages.filter(s=>s.id!==editing);for(const st of P.stages)st.inputs=st.inputs.filter(x=>x!==editing);if(P.blank){syncSelection(P);camera=null;if(!P.stages.length)tab='map'}else if(P.designReference)applyRules(P);selected='';closeDialog();commit();break
 }
 case 'undo':if(undo){P=undo;undo=null;camera=null;if(!P.stages.length)tab='map';closeDialog();commit()}break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');
 if(!popup&&e.target.closest('#surface [data-id]')&&canvasTool==='link'&&!e.target.closest('.ico')){
  try{wire(e.target.closest('[data-id]').dataset.id)}catch(err){error(err)}return;
 }
 if(!popup&&e.target.closest('#surface [data-node]')&&(canvasTool==='hand'||spaceDown)&&!e.target.closest('.ico'))return;
 if(!b){if(e.target.classList.contains('backdrop')&&['stage','brief','projects','order','library','blocks','folderView'].includes(popup))closeDialog();return}
 if(b.disabled)return;
 if(['create','openDir','copyDir','recover','linkPath'].includes(b.dataset.a))b.disabled=true;
 action(b.dataset.a).catch(error).finally(()=>{if(b.isConnected&&b.disabled)b.disabled=false});
});
document.addEventListener('keydown',e=>{
 if(deletingProject)return;
 if(e.key==='Escape'){if(popup){e.stopImmediatePropagation();closeDialog();}else $('layout').classList.remove('open');return}
 if(e.key==='Enter'&&e.target.classList.contains('node')&&e.target.tagName==='DIV')e.target.click();
 if(e.key==='Enter'&&e.target.id==='templateName')document.querySelector('[data-a="confirmTemplate"]')?.click();
 if(e.key==='Enter'&&e.target.id==='folderPath')document.querySelector('[data-a="linkPath"]')?.click();
 if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type==='text'&&popup==='new')document.querySelector('[data-a="create"]')?.click();
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='s'){e.preventDefault();flush().then(ok=>{if(ok)toast('Saved')})}
});
document.addEventListener('input',e=>{
 const node=e.target;
 if(node.dataset.note){
  const t=task(node.dataset.note);t.note=node.value;reviewSignoffs.delete(t.id);
  if(evidenceIssue(t)){
   t.status=' ';$('ck-'+t.id).checked=false;
   node.closest('.task').classList.remove('done','skip');sidebar();
   toast(modelText('Task reopened. Add evidence before completing it.','Tarefa reaberta. Inclua a evidência antes de concluir.'));
  }
  undo=null;schedule();topbar();
 }
 if(node.id==='search'){filter.q=node.value;$('groups').innerHTML=groups()}
});
document.addEventListener('change',async e=>{
 try{
  const node=e.target;
  if(node.dataset.check)changeProgress(task(node.dataset.check),node.checked?'x':' ');
  if(['status','kind'].includes(node.id)){filter[node.id]=node.value;$('groups').innerHTML=groups()}
  if(node.id==='focusstage'){selected=node.value;render()}
  if(['upload','folderUpload'].includes(node.id)&&node.files[0])await receiveFiles(node.files,node.id==='folderUpload',attaching)
 }catch(x){error(x)}
});
window.addEventListener('focus',()=>{syncFromFile()});
window.addEventListener('pagehide',flush);window.addEventListener('beforeunload',e=>{if((linkedDirectory&&(saving||dirty))||ephemeral||conflict){e.preventDefault();e.returnValue=''}});
async function init(){
 try{
  await reloadSources();
  const current=records.find(x=>x.id===local(lastKey))||records[0];
  if(current)adopt(current);else await createRecord(blankProject('fpa','Untitled model'));
 }catch(e){P=blankProject('fpa','Untitled model');beginVersion(P,'');render();toast(e.message||String(e))}

 setInterval(syncFromFile,3200);
}
function connections(){
 if(!P.stages.length)return emptyBlueprint();
 if(!stage(selected))selected=P.stages[0].id;const s=stage(selected),errors=ordered(P).filter(x=>x.id===s.id);
 const upstream=s.inputs.map(stage).filter(Boolean),downstream=P.stages.filter(t=>t.inputs.includes(s.id)),q=stats(s.tasks);
 const item=(a,way)=>`<div class="linknode"><button data-a="trace:${a.id}" class="linked"><span class="tile">${icon(stageIcon(a))}</span><span class="stretch"><strong>${esc(a.title)}</strong><small>${stats(a.tasks).remaining} open tasks</small></span>${icon('right')}</button>${ico('unlink:'+a.id, 'close',way==='in'?'Remove input':'Remove outgoing link')}</div>`;
 const side=(list,way)=>`<div class="sidechain"><div class="split"><span class="caps">${way==='in'?'Required inputs':'Used by'}</span>${ico('connect:'+way,'plus','Connect another stage')}</div>${list.map(a=>item(a,way)).join('')||'<small>'+ (way==='in'?'No required inputs.':'No dependent stages.')+'</small>'}</div>`;
 const arrows=`<div class="tracearrow"><svg viewBox="0 0 40 20" preserveAspectRatio="none"><path d="M0 10h37m-6-5 6 5-6 5"/></svg></div>`;
 return `<div class="blueprint">${title('Stage connections',P.name+' · Select a linked stage to follow its inputs.',btn('sequence','Canvas','map')+btn('connect:in','Connect input','plus','btn prime'))}
 <div class="trackbar"><select aria-label="Focus stage" id="focusstage">${options(P.stages.map((t,i)=>[t.id,fNum(i+1)+' · '+t.title]),s.id)}</select><span class="small">Links determine the stage order checks.</span></div>
 ${errors.length?'<div class="banner">'+esc(errors[0].text)+btn('sort','Fix order','','light')+'</div>':''}
 <div class="canvas"><div class="traceflow">${side(upstream,'in')}${arrows}
 <div class="focuscard"><div class="row"><span class="tile">${icon(stageIcon(s))}</span><span class="caps">Stage ${fNum(P.stages.indexOf(s)+1)}</span></div><h2>${esc(s.title)}</h2><p>${esc(s.output)}</p><div class="meter"><i style="width:${q.pct}%"></i></div><small>${q.done} / ${q.total} complete</small>
 <div class="row wrap">${btn('stage:'+s.id,'Open tasks','list','btn prime')+ico('editStage:'+s.id,'edit','Edit stage')}</div></div>
 ${arrows}${side(downstream,'out')}</div></div>
 <div class="underbar"><small>Connect the stages that supply the selected output. Removing a link preserves both stages and their tasks.</small></div></div>`;
}
function possibleLink(a,way){
 const focus=stage(selected),target=way==='in'?focus:a,src=way==='in'?a:focus;
 if(a===focus||target.inputs.includes(src.id))return false;
 try{topological({stages:P.stages.map(s=>s===target?{...s,inputs:s.inputs.concat(src.id)}:s)});return true}catch{return false}
}
function chooseLink(way){
 const choices=P.stages.filter(a=>possibleLink(a,way));
 modal('connections',way==='in'?'Connect an input':'Connect an output',stage(selected).title,'<p class="hint">Only valid connections appear here. Circular and duplicate links are excluded.</p>'+choices.map(a=>choice((way==='in'?'linkin:':'linkout:')+a.id,a.title,a.output)).join('')+(choices.length?'':'<p>No more stages can be linked in this direction.</p>'),btn('close','Cancel'));
}


workspaceIcons();
document.documentElement.dataset.theme=local('studioTheme')==='night'?'night':'day';
const ready=init();
