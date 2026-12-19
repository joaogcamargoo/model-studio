'use strict';
// Use only the shipped offline HTML and synthetic projects. Numeric checks below run in Node.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const {parseMarkdown,presetProject,ordered,allTasks}=require('../Source/build.cjs')();
const url=pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href;
const ids=p=>p.stages.map(s=>s.id).sort();
const union=(...keys)=>[...new Set(keys.flatMap(k=>ids(presetProject(k))))].sort();
const stage=(p,id)=>p.stages.find(s=>s.id===id);
const linked=(p,from,to)=>assert(stage(p,to).inputs.includes(from),from+' missing from '+to);
const transferChecks=['FPACTUALIS','FPVERSIONS','FPSTATEMENTS','FPFOREFCF','FPFOREDCF'].map(k=>'R.CFI'+k);
function handoffs(p,expected){
 const checks=allTasks(p).filter(t=>transferChecks.includes(t.id));
 assert.deepEqual(checks.map(t=>t.id).sort(),expected.slice().sort());
 assert(checks.every(t=>t.status===' '&&t.detail.trim()),'A handoff starts with a pending check');
}

// Jan is closed. B1 remains a comparison and only Feb and Mar enter the explicit DCF.
const example=[
 'BRL thousands, Jan 2027 close, B1 locked, F2 latest. Opening cash 40, AR 10, net PP&E 50, equity 100.',
 'No debt, taxes, dividends or other movements. Monthly WACC 1%.',
 'Month,Version,Units,Price,Cash costs,Depreciation,CapEx,End AR,B1 revenue',
 'Jan,Actual,11,10,80,5,8,20,100',
 'Feb,F2,12,10,85,5,9,25,115',
 'Mar,F2,13,10,90,5,11,25,125'
].join('\n');
function checkExample(notes){
 assert.equal(notes,example);
 let cash=40,ar=10,ppe=50,equity=100,outlook=0,budget=0,closed=0,open=0,pv=0;
 const results=notes.split('\n').slice(3).map((row,i)=>{
  const [,version,...values]=row.split(',');
  const [units,price,cost,dep,capex,endAR,target]=values.map(Number);
  const sales=units*price,net=sales-cost-dep,cfo=net+dep-(endAR-ar),fcff=cfo-capex;
  assert.equal(cfo,sales+ar-endAR-cost);
  cash+=fcff;ar=endAR;ppe+=capex-dep;equity+=net;
  assert.equal(cash+ar+ppe,equity);
  outlook+=sales;budget+=target;
  if(version==='Actual')closed+=sales-target;
  else{assert.equal(version,'F2');open+=sales-target;pv+=fcff/1.01**i}
  return [net,cfo,fcff,cash];
 });
 assert.deepEqual(results,[[25,20,12,52],[30,30,21,73],[35,40,29,102]]);
 assert.deepEqual([outlook,budget,closed,open,equity],[360,340,10,10,190]);
 assert.equal(outlook-budget,closed+open);
 assert.equal(Math.round(pv*100),4922,'PV of two open months only, before terminal value');
}

// Deliberately omit any preset ownership header, as in earlier versions.
const oldDesign=`# Legacy review

<!-- Model Studio 1 -->
<!-- Selected blocks -->
Workflow: FP&A

## MIs · Custom income schedule

Inputs: None
Output: Own income rollup

- [x] **MIs.1** ★ [Build] Keep signed results
  - Check: Tie signed results to the approved close.
  - Note: Close!C8 = 25

## CArchive · Approval archive

Inputs: MIs
Output: Closing evidence

- [ ] **CArchive.1** [Validate] Review sign-off
  - Check: Match each owner to a signed schedule.
  - Note:
`;
function legacy(p,keep){
 assert.deepEqual(ids(p),['CArchive','MIs']);
 linked(p,'MIs','CArchive');
 const s=stage(p,'MIs'),t=s.tasks.find(t=>t.id==='MIs.1');
 assert.equal(s.title,'Custom income schedule');assert.equal(s.output,'Own income rollup');
 assert.equal(t.title,'Keep signed results');assert.equal(t.detail,'Tie signed results to the approved close.');
 assert.equal(t.note,keep?'Close!C8 = 25':'');assert.equal(t.status,keep?'x':' ');
 assert.equal(stage(p,'CArchive').tasks[0].id,'CArchive.1');
}

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1440,height:960}});
  const errors=[];
  page.setDefaultTimeout(6500);
  page.on('pageerror',e=>errors.push(e.message));
  const el=s=>page.locator(s);
  const click=(action,scope='#overlay')=>el(scope+' [data-a="'+action+'"]:visible').first().click();
  const finish=async action=>{await click(action);await el('#overlay .dialog').waitFor({state:'detached'})};
  const preset=(id,group='fpa')=>el('#pickPresets [data-collection="'+group+'"] [data-pack="'+id+'"]');
  const pressed=async(id,on)=>assert.equal(await preset(id).getAttribute('aria-pressed'),String(on),id+' ownership');
  const open=()=>click('blocks','#page');
  const preview=()=>el('#scopeLive .pick-brief pre').textContent();
  async function start(name,id='',build=false){
   await click('new','#sidebar');await click('choose:fpa');
   if(id)await el('#fpaPreset').selectOption(id);
   await el('#name').fill(name);
   if(build){
    await el('.start-options > summary').click();
    await el('#calculations').selectOption('Calculate and build');
    await el('#platform').selectOption('Excel');
    await el('#outputAction').selectOption('Create new model');
   }
   await finish('create');
  }
  async function reload(){
   await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
   await page.reload();await el('#page h1').waitFor();
  }
  async function download(draft){
   await click('brief','#top');
   const text=await el('#raw').textContent();
   if(draft!==undefined)assert(text===draft,'Picker differs from agent brief');
   const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
   const parts=[];
   for await(const chunk of await file.createReadStream())parts.push(chunk);
   assert.equal(file.suggestedFilename(),'READ.md');
   assert(Buffer.concat(parts).toString('utf8')===text,'Download differs from agent brief');
   await finish('close');
   const p=parseMarkdown(text),tasks=allTasks(p);
   assert.deepEqual(await el('#page .module').evaluateAll(ns=>ns.map(n=>n.dataset.id).sort()),ids(p));
   assert.deepEqual(ordered(p),[]);
   assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length);
   return {p,text};
  }
  async function apply(){
   const draft=await preview();await finish('applyBlocks');return download(draft);
  }
  async function cashLink(enabled){
   await click('stage:MCf','#sidebar');await click('editStage:MCf');
   const input=el('#input-MIs');
   assert.equal(await input.isChecked(),!enabled);
   await input.setChecked(enabled);await click('saveStage');await finish('close');
  }
  async function upload(action,name,mimeType,content){
   const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click(action)]);
   await chooser.setFiles({name,mimeType,buffer:Buffer.from(content)});
  }
  await page.goto(url);
  await start('Combined','three',true);
  await click('profile','#top');await el('#context').fill(example);await finish('saveProfile');
  await open();await preset('budgetForecast').click();await preset('dcf').click();
  const combined=await apply(),brief=combined.text.split(/^## Project notes$/m)[0];
  assert.deepEqual(ids(combined.p),union('three','budgetForecast','dcf'));
  for(const id of ['MActuals','MBudget','MForecast'])linked(combined.p,id,'MIs');
  linked(combined.p,'MIs','MCf');linked(combined.p,'MCf','MBs');
  linked(combined.p,'MForecast','MFcf');linked(combined.p,'MFcf','Bdcf');
  handoffs(combined.p,transferChecks);
  assert.match(brief,/FCFF\/WACC/);assert.match(brief,/closed actuals/i);
  assert.match(brief,/Never use raw operating cash flow as free cash flow/i);
  assert.doesNotMatch(brief,/Disconnected required input/i);
  checkExample(combined.p.context);
  await reload();await open();await pressed('three',true);await pressed('dcf',true);
  await preset('dcf').click();await pressed('three',true);
  const reduced=await apply();
  assert.deepEqual(ids(reduced.p),union('three','budgetForecast'));
  linked(reduced.p,'MForecast','MIs');
  handoffs(reduced.p,transferChecks.slice(0,3));
  assert.doesNotMatch(reduced.text,/^## (Bdcf|MFcf) · /m);
  await open();await preset('dcf').click();
  const restored=await apply();
  assert.deepEqual(ids(restored.p),ids(combined.p));linked(restored.p,'MForecast','MFcf');
  handoffs(restored.p,transferChecks);
  assert.equal(restored.p.projectId,combined.p.projectId);
  await cashLink(false);
  const warning=el('#page .connection-warning').first();
  await warning.waitFor();assert.match(await warning.textContent(),/Disconnected required input/i);
  const broken=await download();
  assert(!stage(broken.p,'MCf').inputs.includes('MIs'));
  assert.match(broken.text,/Disconnected required input[^\n]*MIs[^\n]*MCf/i);
  await reload();await open();
  assert.match(await preview(),/Disconnected required input/i);
  await finish('close');await cashLink(true);
  assert(await warning.isHidden());
  assert.doesNotMatch((await download()).text,/Disconnected required input/i);
  await open();await click('unpick:MForecast');
  const partial=await apply();
  assert(!ids(partial.p).includes('MForecast'));
  assert.match(partial.text,/Disconnected required input[^\n]*MForecast → MIs/);
  assert.match(partial.text,/Disconnected required input[^\n]*MForecast → MFcf/);
  assert(await warning.isVisible());
  await open();await preset('budgetForecast').click();
  assert.doesNotMatch((await apply()).text,/Disconnected required input/i);

  await start('Edited preset','dcf');
  await click('stage:MRevenue','#sidebar');await click('editStage:MRevenue');
  await el('#title').fill('Approved regional revenue');await el('#output').fill('Revenue by region and fiscal quarter');
  await click('saveStage');await finish('close');
  await reload();await open();await preset('dcf').click();
  const edited=await apply();
  assert.deepEqual(ids(edited.p),['MRevenue']);
  assert.equal(stage(edited.p,'MRevenue').title,'Approved regional revenue');
  assert.equal(stage(edited.p,'MRevenue').output,'Revenue by region and fiscal quarter');

  // A first click on an implied preset claims it without removing any DCF blocks.
  await start('Implied','dcf');await open();await pressed('three',false);
  await preset('three').click();await pressed('three',true);await pressed('dcf',true);
  assert.deepEqual(ids((await apply()).p),union('dcf'));
  await open();await preset('three').click();await pressed('three',false);await pressed('dcf',true);
  assert.deepEqual(ids((await apply()).p),union('dcf'),'Removing Three must preserve the DCF statements');
  await open();await preset('three').click();await finish('applyBlocks');
  await reload();await open();await pressed('three',true);await preset('dcf').click();
  assert.deepEqual(ids((await apply()).p),union('three'));

  await start('Manual');await open();await el('#findBlock').fill('MIs');
  await el('#blockList [data-block="MIs"]').check();await preset('dcf').click();
  await finish('applyBlocks');await reload();await open();await preset('dcf').click();
  assert.deepEqual(ids((await apply()).p),['MIs']);

  // A pin and a custom required input are distinct from an explicit preset.
  await start('Required by custom block','dcf');await open();await click('customBlock');
  await el('#title').fill('Close approval');await el('#output').fill('Approval record');
  await el('#input-MIs').check();await click('saveStage');await finish('close');
  await open();await click('keepBlock:MDrivers');await finish('applyBlocks');
  await reload();await open();await preset('dcf').click();
  const retained=(await apply()).p;
  const approval=retained.stages.find(s=>s.title==='Close approval');
  assert(approval);linked(retained,'MIs',approval.id);
  assert.deepEqual(ids(retained),[approval.id,'MDrivers','MIs'].sort());

  // A project carries progress, a template carries the design only.
  await click('pick','#sidebar');
  const tracked=oldDesign.replace('<!-- Selected blocks -->','Project ID: legacy-custom\nExport revision: 4\n<!-- Selected blocks -->');
  await upload('pickFile','READ.md','text/markdown',tracked);
  await el('#keep').waitFor();assert(await el('#keep').isChecked());await finish('create');
  const imported=await download();legacy(imported.p,true);assert.equal(imported.p.projectId,'legacy-custom');
  await open();await preset('dcf').click();await finish('applyBlocks');await reload();
  await open();await preset('dcf').click();legacy((await apply()).p,true);
  await click('templates','#sidebar');
  await upload('importTemplate','legacy.modelstudio.json','application/json',JSON.stringify({
   type:'ModelStudio.template',version:1,design:oldDesign,rules:[]
  }));
  await el('.template-row').filter({hasText:'Legacy review'}).locator('[data-a^="useTemplate:"]').click();
  await el('#name').fill('Legacy template copy');await finish('create');
  legacy((await download()).p,false);

  // Valuation-only designs must stay independent of the forecast handoff.
  for(const id of ['dcf','lbo','credit','merger']){
   await start('Valuation '+id);await open();await preset(id,'val').click();
   const {p,text}=await apply();
   assert.deepEqual(ids(p),union(id));
   handoffs(p,[]);
   assert(!p.stages.some(s=>s.inputs.some(dep=>['MForecast','MActuals','MBudget'].includes(dep))));
   assert.doesNotMatch(text,/Disconnected required input/i);
  }
  assert.deepEqual(errors,[]);
  console.log('Passed overlap ownership, forecast handoffs, synthetic reconciliation, connection warnings, imports and Valuation.');
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
