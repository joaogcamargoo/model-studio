'use strict';
// Run the shipped file offline. Only the temporary browser context holds projects.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const {presetProject,parseMarkdown,markdown,allTasks,ordered,modelRules}=require('../Source/build.cjs')();
const url=pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href;
const approaches={
 market:['MTrading','MPrecedent'],assetBased:['MNav','MReplace','MLiquidate'],deals:['lbo','MOption'],
 income:['dcf','MDdm','MCapIncome','MRoyalty','MExcess','MEva']
};
const ids=p=>p.stages.map(s=>s.id).sort();
const scope=(...keys)=>[...new Set(keys.flatMap(k=>k.startsWith('M')?[k]:ids(presetProject(k))))].sort();

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(8000);
  const el=s=>page.locator(s);
  const click=(a,scope='#overlay')=>el(scope+' [data-a="'+a+'"]:visible').first().click();
  const finish=async a=>{await click(a);await el('#overlay .dialog').waitFor({state:'detached'})};
  const pack=id=>el('#pickPresets [data-collection="val"] [data-pack="'+id+'"]');
  const method=(id,container='#blockList')=>el(container+' [data-method="'+id+'"]');
  const preview=()=>el('#scopeLive .pick-brief pre').textContent();
  async function download(expected,draft){
   await click('brief','#top');
   const text=await el('#raw').textContent();
   if(draft!==undefined)assert(text===draft,'Picker preview differs from the saved brief');
   const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
   const parts=[];
   for await(const chunk of await file.createReadStream())parts.push(chunk);
   assert.equal(file.suggestedFilename(),'READ.md');
   assert(Buffer.concat(parts).toString('utf8')===text,'Downloaded brief differs from the preview');
   await finish('close');
   const p=parseMarkdown(text),tasks=allTasks(p);
   assert.equal(p.wf,'val');
   assert.deepEqual(ids(p),expected);
   assert.deepEqual(await el('#page .module').evaluateAll(ns=>ns.map(n=>n.dataset.id).sort()),expected);
   assert.deepEqual(ordered(p),[]);
   assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length);
   assert.deepEqual(tasks.filter(t=>t.id.startsWith('R.CFI')).map(t=>t.id).sort(),
    modelRules.filter(r=>r.blocks.every(id=>expected.includes(id))).map(r=>r.id).sort());
   assert(markdown(p)===text,'Valuation brief changed on import');
   return p;
  }
  async function apply(...keys){
   const draft=await preview();await finish('applyBlocks');
   return download(scope(...keys),draft);
  }
  await page.goto(url);
  // Starting from the default blank canvas with just methods is still a valuation.
  await click('blocks','#page');await click('blockGroup:methods');
  await method('MTrading').check();await method('MPrecedent').check();await method('MField').check();
  await apply('MTrading','MPrecedent','MField');
  await click('blocks','#page');
  await pack('income').click();await pack('deals').click();
  await method('lbo').check();
  await click('unpick:MInputs');
  assert(!await method('lbo').isChecked());
  await method('dcf').check();
  assert(await method('lbo').isChecked(),'DCF restored the shared inputs required by LBO');
  assert.equal(await pack('lbo').getAttribute('aria-pressed'),'true');
  await method('lbo').uncheck();
  // The row disappears on click, so assert removal instead of reading a detached checkbox.
  await method('MPrecedent').click();
  assert.equal(await method('MPrecedent').count(),0,'An independently held method stayed visible after removal');
  await click('unpick:MTerminal');
  assert.match(await preview(),/Disconnected required input.*MTerminal → Bdcf/);
  assert.match(await preview(),/football field needs at least two/);
  await method('dcf').check();
  assert.doesNotMatch(await preview(),/Disconnected required input|football field needs at least two/);
  await apply('income','deals','dcf','MTrading','MField');
  for(const [id,methods] of Object.entries(approaches)){
   await click('new','#sidebar');await click('choose:val');
   const field=el('#valPreset');
   assert.equal(await field.inputValue(),'');
   if(id==='market'){
    await field.selectOption('income');await method('MDdm','#valMethods').check();
   }
   await field.selectOption(id);
   assert.deepEqual(await el('#valMethods [data-method]').evaluateAll(ns=>ns.map(n=>n.dataset.method).sort()),[...methods,'MField'].sort());
   assert.equal(await el('#valMethods [data-method]:checked').count(),0,id+' preselected a method');
   // Start with a method-free market scope. Other approaches exercise single blocks and bundles.
   const selected=id==='market'?[]:id==='income'?['dcf','MDdm']:methods;
   for(const key of selected)await method(key,'#valMethods').check();
   await el('#name').fill('Valuation '+id);await finish('create');
   const p=await download(scope(id,...selected));
   assert(p.owners.presets.includes(id),id+' lost its ownership');
   await click('blocks','#page');
   assert.equal(await pack(id).getAttribute('aria-pressed'),'true');
   await click('blockGroup:methods');
   for(const key of methods)assert.equal(await method(key).isChecked(),selected.includes(key),key+' on reopen');
   if(id!=='income')await finish('close');
  }

  // Compare methods, then remove the bundle and one method without duplicating shared inputs.
  await pack('market').click();
  await method('MTrading').check();await method('MField').check();
  const both=['income','market','MDdm','MTrading','MField'];
  const mixed=await apply(...both,'dcf');
  const inputs=mixed.stages.find(s=>s.id==='MField').inputs;
  assert(inputs.includes('MDdm')&&inputs.includes('MTrading'));
  await click('blocks','#page');await click('blockGroup:methods');
  await method('dcf').uncheck();
  assert.equal(await pack('dcf').getAttribute('aria-pressed'),'false');
  const reduced=await apply(...both);
  assert.equal(reduced.projectId,mixed.projectId);
  assert(reduced.revision>mixed.revision);
  await click('blocks','#page');await click('blockGroup:methods');
  await method('MDdm').uncheck();
  const single=await apply(...both.filter(k=>k!=='MDdm'));
  assert(!single.stages.find(s=>s.id==='MField').inputs.includes('MDdm'));
  await click('blocks','#page');await click('blockGroup:methods');
  await method('MField').uncheck();
  await apply('income','market','MTrading');
  assert.deepEqual(errors,[]);
  console.log('Passed four valuation approaches, optional methods, shared DCF, football field, removals and READ.md downloads.');
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
