'use strict';
// Verify the two downloads and the clipboard prompt from the same offline project.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const {presetProject,applyRules,allTasks,markdown,parseMarkdown}=require('../Source/build.cjs')();

(async()=>{
 const project=Object.assign(presetProject('dcf'),{
  projectId:'guide-fixture',revision:7,platform:'Excel',calculations:'Calculate and build',
  outputAction:'Create new model',destination:'Review-sample.xlsx',evidenceScope:'Public disclosures'
 });
 applyRules(project);
 const tasks=allTasks(project),markers=['BLOCKED EVIDENCE','BLOCKED FAILED','BLOCKED UNTESTED','BLOCKED DECISION','DEVIATION'];
 markers.forEach((marker,i)=>tasks[i].note=marker+' · Private review item '+i);
 const expected=markdown(project);
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  page.setDefaultTimeout(6500);
  const errors=[],copies=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.exposeFunction('copyForTest',s=>copies.push(s));
  await page.addInitScript(record=>{
   Object.defineProperty(navigator,'clipboard',{value:{writeText:window.copyForTest}});
   localStorage.setItem('ms-workbook-1:'+record.id,JSON.stringify(record));
   localStorage.setItem('studio-last-v1',record.id);
  },{id:'guide',mtime:1,text:expected});
  const click=a=>page.locator('#overlay [data-a="'+a+'"]').click();
  async function download(action,name){
   const [file]=await Promise.all([page.waitForEvent('download'),click(action)]);
   assert.equal(file.suggestedFilename(),name);
   const parts=[];
   for await(const part of await file.createReadStream())parts.push(part);
   return Buffer.concat(parts).toString('utf8');
  }
  await page.goto(pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href);
  await page.locator('#top [data-a="brief"]').click();
  const group=page.locator('#openReasons');
  await group.waitFor({state:'attached'});
  const reasons=await group.textContent();
  markers.forEach((marker,i)=>assert(reasons.includes(tasks[i].id),'Missing open task for '+marker));
  assert.equal(await page.locator('#raw').textContent(),expected);
  const brief=await download('download','READ.md'),guide=await download('rules','AGENTS.md');
  assert.equal(brief,expected,'Downloaded instructions must match the visible brief');
  const parsed=parseMarkdown(brief);
  assert.equal(parsed.projectId,project.projectId);
  assert.equal(parsed.revision,project.revision);
  assert.equal(parsed.stages.length,25);
  assert.deepEqual(allTasks(parsed).map(t=>[t.id,t.status,t.note]),tasks.map(t=>[t.id,t.status,t.note]));
  for(const [name,text] of [['AGENTS.md',guide],['READ.md',brief]]){
   for(const rule of [/analyst (?:estimat|assumption)/i,/management guidance/i,/provisional/i,/temporar|test cop/i,/clean[ -]?up|delet|remov/i,/operational|operable|functional|works as intended/i]){
    assert(rule.test(text),name+' missing '+rule);
   }
  }
  assert.doesNotMatch(guide,/guide-fixture|Private review item|Review-sample\.xlsx/);
  await click('copyPrompt');
  assert.equal(copies.length,1);
  assert(copies[0].length<850,'The prompt should delegate detail to the project and guide');
  for(const pattern of [/READ\.md/i,/AGENTS\.md/i,/estimat|judg[e]?ment/i,/evidence/i])assert.match(copies[0],pattern);
  assert.deepEqual(errors,[]);
  console.log('Passed DCF agent guide, visible and downloaded brief, open reasons, task stability and copied prompt.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
