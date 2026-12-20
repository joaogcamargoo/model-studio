'use strict';
// Exercise the shipped offline artifact. Browser storage and downloads are temporary.
const {chromium}=require('playwright');
const path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const {modelPacks,blockLibrary,modelRules,markdown,parseMarkdown,presetProject,unpackDesign,blankProject,setBlocks}=require('../Source/build.cjs')();
function designOnly(text){
 const p=parseMarkdown(text);
 assert(p.projectId&&p.revision);
 delete p.projectId;delete p.revision;
 return markdown(p);
}
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;
const three=['MIs','MCf','MBs'];
const stageFor=new Map(blockLibrary().map(row=>[row.key,row.block.id]));
const packs=Object.fromEntries(modelPacks.map(p=>[p.id,p.keys]));
const exampleFiles={intro:'Intro to 3-Statement Modeling',cash:'CFI Figure 06 - Cash flow and DCF',retail:'Small Retailer Financial Analysis'};
const examples=Object.keys(exampleFiles);
const groups={
 fpa:['three','budgetForecast','dcf','scenarios','zbb','aop','pricing','capacity','allocation','automation','liquidity'],
 val:['income','market','assetBased','deals','dcf','lbo','credit','merger']
};
const visible=[...new Set([...groups.fpa,...groups.val])];
const removals={
 budgetForecast:'MPlanCycle',scenarios:'MCaseImpact',zbb:'MZeroBase',aop:'MAop',pricing:'MPricing',
 capacity:'MWorkforce',allocation:'MAllocation',automation:'MParallel',
 income:'MIncomeBasis',market:'MMarketBasis',assetBased:'MAssetBasis',deals:'MDealBasis',
 lbo:'MReturns',dcf:'MTerminal',credit:'MCovenant',merger:'MPurchase'
};
const extended=['budgetForecast','lbo','dcf','credit','merger'];
const known={
 three,
 intro:'MCover MTime MDrivers MInputs MRevenue MCosts MWC MDep MAssets MDebt MTax MIs MEquity MCf MBs MDash'.split(' ')
};
const triggers={
 'R.CFIPROFIT':['MIs','MCf'],'R.CFIEARNINGS':['MIs','MBs'],
 'R.CFICASH':['MCf','MBs'],'R.CFILINK':three
};
const custom='Review the signed approval log',evidence='Private reconciliation 0174';
const template='Statement links',project='Reopened statement model';
const sorted=items=>[...items].sort();
const matching=ids=>Object.keys(triggers).filter(id=>triggers[id].every(k=>ids.includes(k)));
const stageIds=keys=>sorted(keys.map(k=>stageFor.get(k)));
function checkDraft(raw,keys){
 const ids=stageIds(keys);
 assert.deepEqual(sorted([...raw.matchAll(/^## ([\w-]+) · /gm)].map(m=>m[1])),ids,'Live preview headings');
 const expected=modelRules.filter(r=>r.blocks.every(id=>ids.includes(id))).map(r=>r.id);
 assert.deepEqual(sorted([...raw.matchAll(/^- \[[ x-]\] \*\*(R\.CFI\w+)\*\*/gm)].map(m=>m[1])),sorted(expected),'Live preview checks');
}

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({viewport:{width:1366,height:860},acceptDownloads:true,offline:true});
  const errors=[],base={};
  let pendingPreview=null;
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,240))});
  const el=s=>page.locator(s);
  const click=(key,scope='#overlay')=>el(scope+' [data-a="'+key+'"]:visible').first().click();
  const pick=id=>el('#blockList [data-block="'+id+'"]');
  const selected=()=>el('#scopeLive [data-a^="unpick:"]').evaluateAll(nodes=>nodes.map(n=>n.dataset.a.slice(7)).sort());
  const preset=key=>el('#overlay [data-collection="'+(groups.val.includes(key)?'val':'fpa')+'"] [data-pack="'+key+'"]');
  const pack=key=>preset(key).click();
  const settled=()=>el('#overlay .dialog').waitFor({state:'detached'});
  const open=()=>click('blocks','#page');
  const statements=async()=>{await open();await click('blockGroup:statements')};
  const close=async()=>{await click('close');await settled()};
  async function checkTemplates(names){
   const dialog=el('#overlay');
   assert.deepEqual(await dialog.locator('.template-heading').allTextContents(),['Your templates']);
   assert.equal(await dialog.locator('.empty').isVisible(),names.length===0);
   assert.deepEqual(sorted(await dialog.locator('.template-row strong').allTextContents()),sorted(names),'Only saved or imported templates');
  }
  async function reload(){
   await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
   await page.reload();await el('#page h1').waitFor();
  }
  async function apply(ids,confirm=false){
   assert.deepEqual(await selected(),sorted(ids),'Picker draft');
   const preview=await el('#scopeLive').innerText();
   pendingPreview=ids.length?await el('#scopeLive .pick-brief pre').textContent():null;
   await click('applyBlocks');
   if(confirm)await el('[role="alertdialog"] [data-c="1"]').click();
   await settled();
   assert.deepEqual(await el('#page .module').evaluateAll(ns=>ns.map(n=>n.dataset.id).sort()),stageIds(ids),'Canvas');
   return preview;
  }
  async function downloadBrief(){
   await click('brief','#top');
   const raw=await el('#raw').textContent();
   if(pendingPreview!==null)assert.equal(pendingPreview,raw,'The draft should match the applied brief');
   pendingPreview=null;
   const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
   const parts=[];
   for await(const chunk of await file.createReadStream())parts.push(chunk);
   assert.equal(file.suggestedFilename(),'READ.md');
   assert.equal(Buffer.concat(parts).toString('utf8'),raw,'Downloaded READ.md differs from preview');
   await close();
   return raw;
  }
  async function brief(ids,preview='',withCustom=false){
   const raw=await downloadBrief();
   const stages=[...raw.matchAll(/^## ([\w-]+) · /gm)].map(m=>m[1]);
   assert.deepEqual(sorted(stages),sorted(ids),'Only selected headings in READ.md');
   const tasks=[...raw.matchAll(/^- \[[ x-]\] \*\*([\w.-]+)\*\* (?:★ )?\[[^\]]+\] (.+)$/gm)];
   assert.equal(tasks.length,(raw.match(/^- \[[ x-]\] /gm)||[]).length,'All task lines parsed');
   const expected=ids.flatMap(k=>base[k]).concat(matching(ids));
   const projectRules=tasks.filter(m=>m[2]===custom);
   assert.equal(projectRules.length,withCustom?1:0,'User rule matches its block conditions');
   if(withCustom)expected.push(projectRules[0][1]);
   else assert(!raw.includes(custom)&&!raw.includes('ProjectRules'),'No dormant rule in Markdown');
   assert.deepEqual(sorted(tasks.map(m=>m[1])),sorted(expected),'Exactly the selected tasks and matching rules');
   assert.equal((raw.match(/^  - Trigger: /gm)||[]).length,matching(ids).length+projectRules.length);
   if(preview){
    assert(preview.includes(expected.length+' tasks'),'Picker count matches the export');
    for(const [,id,title] of tasks)if(id.startsWith('R.'))assert(preview.includes(title),'Missing from picker preview: '+id);
   }
   for(const k of three)if(!ids.includes(k))assert(!raw.includes(k),'Unselected statement remains in Markdown: '+k);
   for(const k of Object.keys(triggers))if(!matching(ids).includes(k))assert(!raw.includes(k),'Inactive check remains in Markdown: '+k);
   return raw;
  }
  await page.goto(url);
  await el('#page [data-a="three"]').waitFor();
  await brief([]);
  await click('three','#page');
  assert.deepEqual(await selected(),sorted(three),'The shortcut preselects exactly three statements');
  const sections=el('#pickPresets .preset-group');
  assert.deepEqual(await sections.evaluateAll(ns=>ns.map(n=>n.dataset.collection)),['fpa','val'],'Model picker sections');
  assert.equal(await el('#pickPresets [data-pack]').count(),groups.fpa.length+groups.val.length);
  for(const group of ['fpa','val']){
   const section=el('#pickPresets [data-collection="'+group+'"]');
   assert(await section.locator('.preset-group-title').isVisible());
   const buttons=await section.locator('[data-pack]:visible').evaluateAll(ns=>ns.map(n=>n.dataset.pack));
   assert.deepEqual(buttons,groups[group],group+' model buttons');
   assert(!buttons.some(key=>examples.includes(key)));
  }
  await pack('dcf');await pack('merger');
  assert.deepEqual(await selected(),sorted(new Set([...three,...packs.dcf,...packs.merger])),'Selections persist across desktop groups');
  await pack('dcf');
  const remaining=sorted(new Set([...three,...packs.merger]));
  assert.deepEqual(await selected(),remaining,'Removing DCF preserves the explicit Three shortcut and M&A');
  assert.equal(await preset('dcf').getAttribute('aria-pressed'),'false');
  assert.equal(await preset('merger').getAttribute('aria-pressed'),'true');
  checkDraft(await el('#scopeLive .pick-brief pre').textContent(),remaining);
  await close();
  await page.setViewportSize({width:960,height:800});
  await open();
  assert.deepEqual(await el('[data-model-group]').evaluateAll(ns=>ns.map(n=>n.dataset.modelGroup)),['fpa','val']);
  const visiblePage=()=>el('#pickPresets [data-pack]:visible').evaluateAll(ns=>ns.map(n=>n.dataset.pack));
  assert.deepEqual(await visiblePage(),groups.fpa.slice(0,5));
  await pack('scenarios');await el('#nextModels').click();
  assert.deepEqual(await visiblePage(),groups.fpa.slice(5));
  await pack('allocation');
  await el('[data-model-group="val"]').click();
  assert.deepEqual(await visiblePage(),groups.val.slice(0,4),'Show approaches before standalone Valuation models');
  await el('#nextModels').click();await pack('credit');await pack('merger');
  assert.deepEqual(await visiblePage(),groups.val.slice(4));
  const mixedKeys=sorted(new Set([...packs.scenarios,...packs.allocation,...packs.credit,...packs.merger]));
  assert.deepEqual(await selected(),mixedKeys,'Selections persist across model groups and pages');
  checkDraft(await el('#scopeLive .pick-brief pre').textContent(),mixedKeys);
  await el('#findBlock').fill('automation');
  assert.deepEqual(await visiblePage(),groups.fpa.slice(5),'Search opens the matching FP&A project page');
  assert(await pick('MParallel').isVisible());
  assert.deepEqual(await selected(),mixedKeys,'Search keeps the pending scope');
  await close();await page.setViewportSize({width:1366,height:860});
  for(const id of extended)assert(packs[id],'Missing '+id+' preset');
  for(const key of visible){
   const keys=packs[key];
   await open();
   assert.deepEqual(await selected(),[],'Cancelled draft leaked into '+key);
   await pack(key);
   const first=await selected();
   assert(first.length>0&&new Set(first).size===first.length,key+' has distinct selected blocks');
   assert.deepEqual(first,sorted(keys),key+' pack membership');
   if(known[key])assert.deepEqual(first,sorted(known[key]),key+' core blocks');
   const preview=el('#scopeLive .pick-brief pre');
   if(!await preview.isVisible())await el('#scopeLive .pick-brief summary').click();
   await preview.waitFor();
   const complete=await preview.textContent();
   checkDraft(complete,keys);
   const count=(complete.match(/^  - Trigger: /gm)||[]).length;
   assert.equal(await el('#pickSummary .pick-rules > p:not(.hint)').count(),count,key+' preview shows every exported trigger');
   if(key==='dcf')assert.equal(await el('#pickSummary .pick-rules strong').textContent(),'Additional checks · '+count);
   assert.equal(await preset(key).getAttribute('aria-pressed'),'true');
   if(removals[key]){
    const drop=removals[key];
    assert(keys.includes(drop),key+' has its own selectable block');
    await click('unpick:'+drop);
    assert(await preview.isVisible(),'Preview remains open after removal');
    const reduced=await preview.textContent();
    checkDraft(reduced,keys.filter(k=>k!==drop));
    assert.equal(await preset(key).getAttribute('aria-pressed'),'false');
    assert(!reduced.includes('**'+stageFor.get(drop)+'.'),'Removed block tasks left the preview');
    await pack(key);
    assert.equal(await preset(key).getAttribute('aria-pressed'),'true');
    assert.equal(await preview.textContent(),complete,'Reapplying '+key+' restores the same draft');
   }
   if(key==='dcf')assert.equal(await preset('scenarios').getAttribute('aria-pressed'),'false','DCF alone does not include the operating scenario model');
   if(key==='dcf'||key==='credit'){
    assert.equal(await preset('three').getAttribute('aria-pressed'),'false','Included blocks do not select another preset');
    await pack('three');
    assert.deepEqual(await selected(),sorted(keys));
    assert.equal(await preset('three').getAttribute('aria-pressed'),'true');
    checkDraft(await preview.textContent(),keys);
    await pack('three');
    assert.equal(await preview.textContent(),complete);
    await pack(key);
    assert.deepEqual(await selected(),[],'Removing the only remaining preset clears its blocks');
    assert.equal(await preview.textContent(),'');
    assert(await preview.isHidden());
   }
   if(!three.every(id=>first.includes(id))){
    await pack('three');
    assert.deepEqual(await selected(),sorted(new Set([...first,...three])),key+' plus three is additive without duplicates');
    checkDraft(await preview.textContent(),await selected());
   }
   await close();
  }

  // Read the literal checklist lengths before any generated checks can appear.
  await statements();
  for(const id of three){
   const n=await el('#blockList .pick-row').filter({has:el('[data-block="'+id+'"]')}).locator('details li').count();
   assert(n>=3,id+' has its own checklist');
   base[id]=Array.from({length:n},(_,i)=>id+'.'+(i+1));
  }
  await el('#findBlock').fill('MIs');
  await pick('MIs').check();
  await el('#findBlock').fill('');
  assert(await pick('MIs').isChecked(),'Search preserves the pending selection');
  const single=['MIs'];
  await brief(single,await apply(single));
  // Each step toggles one checkbox. Cover every nonempty subset of the trio.
  for(const [key,on,ids] of [
   ['MCf',true,['MIs','MCf']],['MIs',false,['MCf']],
   ['MBs',true,['MCf','MBs']],['MCf',false,['MBs']],
   ['MIs',true,['MIs','MBs']],['MCf',true,three]
  ]){
   await statements();
   await pick(key).setChecked(on);
   await brief(ids,await apply(ids));
  }
  await reload();
  await brief(three);
  await click('profile','#top');
  await el('.custom-editor summary').click();
  for(const id of three)await el('#if-topic-'+id).check();
  await el('#ruleStage').selectOption('MIs');
  await el('#ruleName').fill(custom);
  await el('#ruleDetail').fill('Verify the three sign-offs in the project log.');
  await click('addRule');await click('saveProfile');await settled();
  await click('tab:tasks','#top');
  await el('[data-check="R.CFILINK"]').click();
  assert(!await el('[data-check="R.CFILINK"]').isChecked(),'Missing evidence cannot complete a task');
  await el('[data-note="R.CFILINK"]').fill(evidence);
  await el('[data-check="R.CFILINK"]').check();
  await click('tab:map','#top');
  const original=await brief(three,'',true);
  assert(original.includes('[x] **R.CFILINK**')&&original.includes(evidence));

  await click('templates','#sidebar');
  await checkTemplates([]);
  assert(await el('#overlay [data-a="importTemplate"]').isVisible());
  await click('saveTemplate');
  await el('#templateName').fill(template);await click('confirmTemplate');
  await el('#overlay [data-a^="useTemplate:"]').waitFor();
  await close();await reload();
  assert.equal(await brief(three,'',true),original,'Saved project retained its own evidence');

  await page.setViewportSize({width:1180,height:540});
  await click('theme:night','#sidebar');
  await reload();
  assert.equal(await el('html').getAttribute('data-theme'),'night');
  assert.equal(await el('[data-a="theme:night"]').getAttribute('aria-pressed'),'true');
  await statements();
  await pick('MBs').uncheck();
  const pair=['MIs','MCf'];
  const preview=await apply(pair,true);
  assert(!preview.includes(custom),'The inactive rule leaves the picker immediately');
  await reload();
  const reduced=await brief(pair,preview);
  assert(!reduced.includes(evidence)&&!reduced.includes('Previously active checks'),'No orphaned evidence after reload');
  await click('theme:day','#sidebar');
  assert.equal(await el('html').getAttribute('data-theme'),'day');
  await page.setViewportSize({width:1366,height:860});

  await click('templates','#sidebar');
  await checkTemplates([template]);
  await el('#overlay [data-a^="useTemplate:"]').click();
  await el('#name').fill(project);await click('create');await settled();
  const fresh=await brief(three,'',true);
  assert(fresh.startsWith('# '+project+'\n')&&!fresh.includes(evidence)&&!/^-\s\[[x-]\]/m.test(fresh),'Template starts a fresh checklist');
  await statements();await pick('MBs').uncheck();
  await brief(pair,await apply(pair));
  await reload();
  await open();await pack('three');
  await brief(three,await apply(three),true);
  await statements();
  for(const id of three)await pick(id).uncheck();
  await apply([]);await reload();await brief([]);

  // Save a mixed design and verify that deleting its template leaves the project intact.
  await click('new','#sidebar');await el('#name').fill('Combined project');await click('create');await settled();
  await open();
  for(const id of extended)await pack(id);
  const combined=[...new Set(extended.flatMap(id=>packs[id]))];
  await apply(combined);
  const originalMix=await downloadBrief();
  checkDraft(originalMix,combined);
  for(const id of ['MARGINPROOF','BUDGETPROFIT','FULLYEAR','MERGERATTR','RETURNATTR','DCFREPORT']){
   assert(originalMix.includes('**R.CFI'+id+'**'),'Missing combined check '+id+' in READ.md');
  }
  const mixName='Combined models',row=el('#overlay .template-row').filter({hasText:mixName});
  await click('templates','#sidebar');await click('saveTemplate');
  await el('#templateName').fill(mixName);await click('confirmTemplate');
  await row.waitFor();await close();await reload();
  await click('templates','#sidebar');await row.locator('[data-a^="useTemplate:"]').click();
  await el('#name').fill('Combined copy');await click('create');await settled();
  const copied=await downloadBrief();
  assert.notEqual(parseMarkdown(copied).projectId,parseMarkdown(originalMix).projectId);
  assert.equal(designOnly(copied),designOnly(originalMix).replace(/^# Combined project/,'# Combined copy'));
  await click('templates','#sidebar');await row.locator('[data-a^="deleteTemplate:"]').click();
  await el('[role="alertdialog"] [data-c="1"]').click();await row.waitFor({state:'detached'});
  await close();await reload();await click('templates','#sidebar');
  assert.equal(await row.count(),0);
  assert((await el('#overlay').innerText()).includes(template),'Other templates were preserved');
  await close();
  assert.equal(await downloadBrief(),copied,'Deleting the template preserved its project');

  // Repository examples appear only when imported, with the same controls as other user templates.
  for(const key of examples){
   await click('templates','#sidebar');
   const name=exampleFiles[key],expected=presetProject(key),keys=packs[key];
   const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click('importTemplate')]);
   await chooser.setFiles(path.join(__dirname,'../Templates',name+'.modelstudio.json'));
   const imported=el('#overlay .template-row').filter({hasText:name});
   await imported.waitFor();
   await checkTemplates([template,name]);
   const [file]=await Promise.all([page.waitForEvent('download'),imported.locator('[data-a^="exportTemplate:"]').click()]);
   const chunks=[];
   for await(const chunk of await file.createReadStream())chunks.push(chunk);
   assert.match(file.suggestedFilename(),/\.modelstudio\.json$/);
   const exported=unpackDesign(Buffer.concat(chunks).toString('utf8'));
   assert.equal(markdown(exported),markdown({...expected,name}),key+' download preserves its name and workbook mapping');
   await imported.locator('[data-a^="useTemplate:"]').click();
   assert.equal(await el('#wf').inputValue(),expected.wf);
   expected.name='Fresh example '+key;
   await el('#name').fill(expected.name);await click('create');await settled();await reload();
   assert.deepEqual(await el('#page .module').evaluateAll(ns=>ns.map(n=>n.dataset.id).sort()),stageIds(keys));
   const raw=await downloadBrief();
   checkDraft(raw,keys);
   assert.equal(designOnly(raw),markdown(expected),key+' example retains every block and check');
   await page.setViewportSize({width:960,height:800});await open();
   assert.deepEqual(await selected(),sorted(known[key]||keys));
   assert.equal(await el('[data-model-group][aria-pressed="true"]').getAttribute('data-model-group'),expected.wf);
   await el('#findBlock').fill(key);
   assert(await el('#pickPresets [data-pack]:visible').count()>0,'Searching for '+key+' must leave the model picker usable');
   assert.equal(await el('#pickPresets [data-pack="'+key+'"]').count(),0);
   await close();await page.setViewportSize({width:1366,height:860});
   await click('templates','#sidebar');await imported.locator('[data-a^="deleteTemplate:"]').click();
   await el('[role="alertdialog"] [data-c="1"]').click();await imported.waitFor({state:'detached'});
   await checkTemplates([template]);await close();
  }
  // Importing a previous DCF keeps the original scope until the user chooses the expanded preset.
  const oldKeys='MTime MDrivers MInputs MRevenue MCosts MDep MAssets MTax MWC MIs MFcf MDiscount MTerminal dcf MValue MSensitivity MDash'.split(' ');
  const earlier=setBlocks(blankProject('val','Earlier DCF'),oldKeys);
  earlier.inventory=['File · history.xlsx'];
  earlier.stages.find(s=>s.id==='MRevenue').tasks[0].note='Verified revenue source';
  await click('pick','#sidebar');
  const [upload]=await Promise.all([page.waitForEvent('filechooser'),click('pickFile')]);
  await upload.setFiles({name:'READ.md',mimeType:'text/markdown',buffer:Buffer.from(markdown(earlier))});
  await el('#name').fill(earlier.name);await click('create');await settled();await reload();
  await open();
  assert.deepEqual(await selected(),sorted(oldKeys));
  assert.equal(await preset('dcf').getAttribute('aria-pressed'),'false');
  await pack('dcf');await apply(packs.dcf);
  const upgraded=await downloadBrief();
  assert(upgraded.includes('File · history.xlsx')&&!upgraded.includes('File · READ.md'),'The imported brief is not financial evidence');
  checkDraft(upgraded,packs.dcf);
  assert.match(upgraded,/^Model: DCF$/m);
  assert(upgraded.includes('Verified revenue source'),'Completing an old DCF preserves evidence');
  assert.deepEqual(errors,[]);
  console.log('Passed statement combinations,',visible.length,'distinct picker models, live READ.md previews, downloads, template reuse and deletion, removals and short-viewport theme checks.');
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
