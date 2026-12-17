'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const {presetProject,allTasks,markdown}=require('../Source/build.cjs')();

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,viewport:{width:1366,height:860}});
  page.setDefaultTimeout(5000);
  const errors=[],copied=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.exposeFunction('copyForTest',value=>copied.push(value));
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:window.copyForTest}}));
  const el=s=>page.locator(s),evidence=el('.brief-evidence');
  const project=presetProject('three'),tasks=allTasks(project);
  Object.assign(project,{projectId:'test-evidence',revision:1});
  async function show(){
   const text=markdown(project);
   await page.evaluate(record=>{
    localStorage.setItem('ms-workbook-1:'+record.id,JSON.stringify(record));
    localStorage.setItem('studio-last-v1',record.id);
   },{id:'fixture',mtime:1,text});
   await page.reload();
   await el('#top [data-a="brief"]').click();
   assert.equal(await el('#raw').textContent(),text,'Evidence review must not change the brief');
  }
  await page.goto(pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href);
  await el('#page h1').waitFor();
  const fixture=[['x',''],['-',''],['x','  blocked: waiting on source'],['-','DEVIATION — workbook changed'],
   ['x','Sheet!A2 checked against filing'],['-','Outside the forecast period'],[' ','BLOCKED: needs source']];
  fixture.forEach(([status,note],i)=>Object.assign(tasks[i],{status,note}));
  tasks[6].title='<img src=x> Unresolved';
  await show();
  assert.equal(await evidence.locator('strong').textContent(),'Open '+(tasks.length-2)+' · Done 1 · N/A 1');
  assert((await evidence.innerText()).includes(tasks[6].id+' <img src=x> Unresolved'));
  assert.equal(await evidence.locator('img').count(),0);
  assert.match(await evidence.innerText(),/Independent review is tracked separately/);
  const gaps=evidence.locator('details').filter({hasText:'Missing notes'});
  const conflicts=evidence.locator('details').filter({hasText:'Reopen tasks'});
  assert.match(await gaps.locator('summary').innerText(),/· 2$/);
  assert.match(await conflicts.locator('summary').innerText(),/· 2$/);
  await gaps.locator('summary').click();await conflicts.locator('summary').click();
  assert.deepEqual(await gaps.locator('.mono').allTextContents(),[tasks[0].id,tasks[1].id]);
  assert.equal(await conflicts.locator('.mono').innerText(),tasks[2].id+', '+tasks[3].id);
  await el('#overlay [data-a="copyPrompt"]').click();
  assert.match(copied[0],/Do not calculate, recompute or fill numeric results/);
  assert.doesNotMatch(copied[0],/Test each input independently/);
  assert.match(copied[0],/every task ID.*Note.*BLOCKED or DEVIATION.*Do not claim completion/);
  await page.setViewportSize({width:375,height:730});
  assert(await evidence.evaluate(node=>node.scrollWidth<=node.clientWidth));

  // Even a fully ticked checklist can have unresolved work.
  for(const t of tasks)Object.assign(t,{status:'x',note:'Sheet!A4 tied to source'});
  tasks[0].note='DEVIATION: missing schedule';
  await show();
  assert.equal(await evidence.locator('strong').textContent(),'Open 1 · Done '+(tasks.length-1)+' · N/A 0');
  assert.equal(await gaps.count(),0);
  assert.equal(await conflicts.locator('.mono').textContent(),tasks[0].id);
  assert.doesNotMatch(await el('#overlay .mini').innerText(),/all applicable tasks complete/i);
  tasks[0].note='Sheet!A5 tied to source';
  await show();
  assert.equal(await evidence.locator('details').count(),0);
  assert.match(await el('#evidenceChecks').innerText(),/Unchecked references · 13/);
  assert.equal(await el('#verifiedCount').textContent(),'0 / 13');
  Object.assign(project,{platform:'Excel',calculations:'Calculate and build'});
  await show();
  assert.match(await el('#raw').textContent(),/change every assumption one at a time/);
  await el('#overlay [data-a="copyPrompt"]').click();
  assert.match(copied.at(-1),/every modeling assumption editable directly in Excel.*automatic recalculation/);
  assert.deepEqual(errors,[]);
  console.log('Passed task status counts, missing notes, inconsistent closures, safe rendering and agent handoff.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
