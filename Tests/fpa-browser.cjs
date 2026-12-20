'use strict';
// Exercise both FP&A entry points on the shipped HTML, with isolated offline storage.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {presetProject,markdown,parseMarkdown,applyRules,allTasks,ordered}=require('../Source/build.cjs')();
const url=pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href;
const core=['three','budgetForecast','dcf','scenarios','zbb'];
const projects=['aop','pricing','capacity','allocation','automation','liquidity'];
const required={
 three:['MIs','MCf','MBs'],budgetForecast:['MActuals','MBudget','MVariance','MForecast','MPlanCycle'],
 dcf:['MFcf','MDiscount','MTerminal','Bdcf','MValue'],scenarios:['MScenario','MCaseImpact','MSensitivity'],
 zbb:['MZeroBase','MSpendPlan'],aop:['MBudget','MAop'],pricing:['MRevenue','MCosts','MPricing'],capacity:['MStaff','MWorkforce'],
 allocation:['MInvestment','MProjectReturn','MAllocation'],automation:['MMapping','MRefresh','MParallel'],liquidity:['MReceipts','MPayments','MCashPlan']
};
const validation={
 three:'LINK',budgetForecast:'FPCLOSE',dcf:'DCFREPORT',scenarios:'FPCASES',zbb:'FPZEROBASETOSPENDPLAN',
 aop:'FPBUDGETTOAOP',pricing:'FPPRICE',capacity:'FPSTAFFTOWORKFORCE',allocation:'FPCAPITAL',automation:'FPAUTO',liquidity:'CASHLOW'
};
const ids=p=>p.stages.map(s=>s.id).sort();
const setup={calculations:'Calculate and build',platform:'Excel',outputAction:'Create new model'};

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  const errors=[];
  page.setDefaultTimeout(6500);
  page.on('pageerror',e=>errors.push(e.message));
  const el=s=>page.locator(s);
  const click=(a,scope='#overlay')=>el(scope+' [data-a="'+a+'"]:visible').first().click();
  const finish=async a=>{await click(a);await el('#overlay .dialog').waitFor({state:'detached'})};
  const pack=(id,group='fpa')=>el('#pickPresets [data-collection="'+group+'"] [data-pack="'+id+'"]');
  const start=async()=>{
   await click('new','#sidebar');await click('choose:fpa');
   assert.equal(await el('#fpaPreset').inputValue(),'','New projects default to a blank canvas');
  };
  const canvas=()=>el('#page .module').evaluateAll(ns=>ns.map(n=>n.dataset.id).sort());
  const preview=()=>el('#scopeLive .pick-brief pre').textContent();
  async function download(){
   await click('brief','#top');
   const raw=await el('#raw').textContent();
   const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
   assert.equal(file.suggestedFilename(),'READ.md');
   const parts=[];
   for await(const chunk of await file.createReadStream())parts.push(chunk);
   assert.equal(Buffer.concat(parts).toString('utf8'),raw);
   await finish('close');
   return raw;
  }
  await page.goto(url);
  await start();
  const choices=await el('#fpaPreset optgroup').evaluateAll(groups=>groups.map(group=>[group.label,[...group.children].map(o=>o.value)]));
  assert.deepEqual(choices,[['Core models',core],['Common FP&A projects',projects]]);
  await click('start:full');assert(await el('#fpaPreset').isHidden());
  await click('start:blank');assert.equal(await el('#fpaPreset').inputValue(),'');
  await el('#name').fill('Clean slate');await finish('create');
  assert.deepEqual(await canvas(),[]);

  // Removing a model must keep the shared inputs and remove only its additional checks.
  await click('blocks','#page');
  for(const [section,expected] of [['core',core],['projects',projects]]){
   const group=el('#pickPresets [data-section="'+section+'"]');
   assert.deepEqual(await group.locator('[data-pack]').evaluateAll(ns=>ns.map(n=>n.dataset.pack)),expected);
  }
  await pack('budgetForecast').click();
  const budget=await preview();
  assert.match(budget,/\*\*R\.CFIVARBUDGET\*\*/);
  await pack('pricing').click();
  const combined=parseMarkdown(await preview());
  assert.deepEqual(ids(combined),[...new Set(['budgetForecast','pricing'].flatMap(id=>ids(presetProject(id))))].sort());
  assert.equal(ordered(combined).length,0);
  await pack('pricing').click();
  assert.equal(await preview(),budget,'Removing pricing changed the budget');
  await click('unpick:MVariance');
  const reduced=await preview();
  assert.doesNotMatch(reduced,/^## MVariance · |\*\*R\.CFIVARBUDGET\*\*/m);
  assert.equal(ordered(parseMarkdown(reduced)).length,0);
  await pack('budgetForecast').click();
  assert.equal(await preview(),budget);
  await finish('applyBlocks');
  assert.equal(await download(),budget);

  for(const id of [...core,...projects]){
   const name='New plan '+id;
   await start();
   await el('#fpaPreset').selectOption(id);
   await el('#name').fill(name);
   await el('.start-options > summary').click();
   for(const [key,value] of Object.entries(setup))await el('#'+key).selectOption(value);
   await finish('create');
   const raw=await download(),p=parseMarkdown(raw);
   const expected=Object.assign(presetProject(id),setup,{name,projectId:p.projectId,revision:p.revision});
   applyRules(expected);
   assert(p.projectId&&p.revision,id+' missing project identity');
   assert.deepEqual(await canvas(),ids(expected),id+' canvas');
   assert.equal(ordered(p).length,0,id+' has a missing or misordered input');
   assert.equal(raw,markdown(expected),id+' brief differs from the selected design and permissions');
   assert.match(raw,/^Model: .+\nPurpose: .+/m);
   assert.match(raw,/Never invent financial data/);
   for(const key of required[id]){
    const block=p.stages.find(s=>s.id===key);
    assert(block?.output&&block.tasks.length,id+' lacks an actionable '+key);
   }
   const tasks=allTasks(p);
   assert(tasks.some(t=>t.kind==='Validate'&&t.id==='R.CFI'+validation[id]),id+' lacks its cross-block validation');
   assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length,id+' duplicate tasks');
   await click('blocks','#page');
   assert.equal(await pack(id).getAttribute('aria-pressed'),'true',id+' selection on reopen');
   assert.equal(await preview(),raw,id+' differs between New project and Models & blocks');
   if(id==='dcf'){
    assert.equal(await pack('dcf','val').getAttribute('aria-pressed'),'true');
    await pack('dcf').click();
    assert.equal(await pack('dcf','val').getAttribute('aria-pressed'),'false');
    assert.equal(await preview(),'');
    await pack('dcf','val').click();
    assert.equal(await preview(),raw,'Both DCF buttons must produce the same brief');
   }
   await finish('close');
  }

  // An older six-block scenario project stays small until its owner explicitly expands it.
  const old=fs.readFileSync(path.resolve(__dirname,'../Examples/Scenario & sensitivity/READ.md'),'utf8');
  const note='Cases!B4 = 0. Pricing assumptions reviewed.';
  const tracked=old.replace('<!-- Selected blocks -->','Project ID: legacy-scenarios\nExport revision: 8\n<!-- Selected blocks -->')
    .replace('- [ ] **MScenario.1**','- [x] **MScenario.1**').replace(/(\*\*MScenario\.1\*\*[^\n]+\n[^\n]+\n  - Note:)/,'$1 '+note);
  const legacy=parseMarkdown(tracked);
  assert.equal(legacy.stages.length,6);
  await click('pick','#sidebar');
  const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click('pickFile')]);
  await chooser.setFiles({name:'READ.md',mimeType:'text/markdown',buffer:Buffer.from(tracked)});
  await el('#keep').waitFor();assert(await el('#keep').isChecked());
  await finish('create');
  const imported=parseMarkdown(await download());
  assert.equal(imported.projectId,legacy.projectId);
  assert.deepEqual(ids(imported),ids(legacy));
  assert.deepEqual(allTasks(imported),allTasks(legacy));
  await click('blocks','#page');
  assert.equal(await pack('scenarios').getAttribute('aria-pressed'),'false');
  await pack('scenarios').click();await finish('applyBlocks');
  const expanded=parseMarkdown(await download());
  assert.deepEqual(ids(expanded),ids(presetProject('scenarios')));
  assert.equal(expanded.projectId,legacy.projectId);
  assert(expanded.revision>imported.revision);
  const retained=allTasks(expanded).find(t=>t.id==='MScenario.1');
  assert.equal(retained.status,'x');assert.equal(retained.note,note);
  assert.deepEqual(errors,[]);
  console.log('Passed both FP&A entry points, eleven build brief downloads, shared selections, DCF parity and legacy scenario import.');
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
