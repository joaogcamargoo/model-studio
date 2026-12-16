'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
module.exports=function referenceCatalog(engine){
const rules=engine.checkRules.filter(r=>r.reference);
const names=new Map(engine.blockLibrary().map(({block})=>[block.id,block.title]));
const sections={structure:'Block order and structure',layout:'Layout and formatting',method:'Forecast method',presentation:'Dashboard and charts'};
const headings={model:'Starting model',calculations:'Agent calculations',platform:'Build in',orientation:'Layout',method:'Forecast method',direction:'Build sequence',outputAction:'Output action'};
const cat=engine.catalog().split('\n').filter(line=>line.startsWith('| R.REF'));
const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const rows=rules.map(r=>{
 const {scopes,anchors}=r.reference;
 const triggers=cat.find(s=>s.startsWith('| '+r.id+' | ')).split(' | ')[1];
 const labels=scopes.map(s=>sections[s]);
 const prefix=scopes.length?'Design reference = '+labels.join(' + '):'Design reference selected';
 const ids=anchors?r.to:r.blocks;
 const blocks=ids.map(k=>names.get(k));
 const end=anchors?(ids.length?'One of ('+blocks.join(' / ')+')':'Any selected block'):blocks.join(' + ');
 assert(triggers.startsWith(prefix)&&triggers.endsWith(end));
 const settings=triggers.slice(prefix.length,-end.length).split(' + ').filter(Boolean);
 const pick=Object.keys(r.when);
 if(pick.length>=2)pick.push('multi');
 if(pick.length>=3)pick.push('triple');
 if(r.id.startsWith('R.REF9'))pick.push('v9');
 if(r.sources.length||r.requiredFields.includes('dataSources'))pick.push('sources');
 if(r.requiredFields.some(k=>k!=='dataSources'))pick.push('fields');
 if(r.reference.tests.length)pick.push('outline');
 const values=arr=>arr.map(v=>'<div>'+escape(v)+'</div>').join('');
 const kinds=labels.length?labels:['Any selected aspect'];
 const blockText=blocks.length?(anchors?'First available':'All required'):'Any selected block';
 return '<tr id="'+r.id+'" data-scope="'+scopes.join(' ')+'" data-n="'+scopes.length+'" data-fields="'+pick.join(' ')+'" data-block="'+ids.join(' ')+'">'+
 '<td><a href="#'+r.id+'">'+r.id+'</a>'+values(kinds)+'</td>'+
 '<td>'+(settings.length?values(settings):'<span class="muted">No other setting required</span>')+'</td>'+
 '<td><small>'+blockText+'</small>'+values(blocks)+'</td>'+
 '<td><strong>'+escape(r.title)+'</strong>'+escape(r.detail)+'</td></tr>';
});
assert.equal(rows.length,rules.length);
const options=o=>Object.entries(o).map(([key,title])=>'<option value="'+escape(key)+'">'+escape(title)+'</option>').join('');
const blocks=Object.fromEntries([...names].sort((a,b)=>a[1].localeCompare(b[1],'en')));
const settings={v9:'New in v9',multi:'2+ setup selectors',triple:'3+ setup selectors',...headings,sources:'Financial data sources',fields:'Other project fields',outline:'Example details or conflicts'};
const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Design reference checks · Model Studio</title><style>'+
 fs.readFileSync(__dirname+'/guide.css','utf8')+'</style><main><header><b>Model Studio &nbsp; / &nbsp; READ.md</b><h1>Design reference checks</h1><p>Each row shows the conditions for one extra task. A project must have a design reference and at least one block. All listed aspects and settings must match. You can select additional aspects.</p><p>For <b>All required</b>, the task appears on the last listed block. For <b>First available</b>, it appears once on the first listed block you selected. General checks go to the first block on the canvas.</p></header>'+
 '<div class="tools"><label>Search<input id="q" type="search" placeholder="Rule ID, check or keyword"></label>'+
 '<label>Required aspect<select id="aspect"><option value="">All aspects</option>'+options(sections)+'<option value="general">Any selected aspect</option></select></label>'+
 '<label>Aspects required<select id="size"><option value="">All combinations</option>'+options({0:'Any aspect',1:'One aspect',2:'Two aspects',3:'Three aspects',4:'All four aspects'})+'</select></label>'+
 '<label>Setup condition<select id="setting"><option value="">All settings</option>'+options(settings)+'</select></label>'+
 '<label>Named block<select id="block"><option value="">All blocks</option>'+options(blocks)+'</select></label></div>'+
 '<div class="count"><output aria-live="polite">' + rows.length + ' of ' + rows.length + ' checks</output><button type="button">Clear filters</button></div>'+
 '<table><thead><tr><th>Rule and design aspects</th><th>Additional conditions</th><th>Blocks</th><th>Check added to READ.md</th></tr></thead><tbody>'+rows.join('\n')+'</tbody></table><p id="empty" hidden>No checks match these filters.</p></main><script>'+
 fs.readFileSync(__dirname+'/guide.js','utf8')+'</script></html>';
return html;
};

