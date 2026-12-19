'use strict';
// Exercise the independent handoff without using any real project or workbook data.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const {presetProject,blankProject,applyRules,allTasks,markdown,agentPrompt,agentGuide}=require('../Source/build.cjs')();
const url=pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 const errors=[],copies=[];
 async function open(project){
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  page.setDefaultTimeout(6500);
  page.on('pageerror',e=>errors.push(e.message));
  await page.exposeFunction('copyForTest',s=>copies.push(s));
  const text=markdown(project);
  await page.addInitScript(record=>{
   Object.defineProperty(navigator,'clipboard',{value:{writeText:window.copyForTest}});
   localStorage.setItem('ms-workbook-1:'+record.id,JSON.stringify(record));
   localStorage.setItem('studio-last-v1',record.id);
  },{id:'reviewer',mtime:1,text});
  await page.goto(url);
  await page.locator('#top [data-a="brief"]').click();
  assert.equal(await page.locator('#raw').textContent(),text);
  return page;
 }
 try{
  const p=Object.assign(presetProject('three'),{
   name:'Coastal Plan',projectId:'reviewer-fixture',revision:42,platform:'Google Sheets',
   calculations:'Calculate and build',workspace:'./Input',outputAction:'Create new model',
   destination:'./Output <img id=unsafe-review src=x>',orientation:'Horizontal',method:'Bottom-up',
   context:'Confidential project annotation'
  });
  applyRules(p);
  Object.assign(allTasks(p)[0],{status:'x',note:'Confidential task annotation. Inputs!B7 = 847192.32'});
  const original=markdown(p),builder=agentPrompt(p,'READ.md'),page=await open(p);
  const el=s=>page.locator(s),button=action=>el('#overlay [data-a="'+action+'"]');
  assert.equal(await el('.review-handoff, #reviewerPrompt, [data-a="copyReviewer"], [data-a="downloadReviewer"]').count(),0);
  for(const key of ['reviewReturn','reviewWorkbook','copyPrompt','rules','download'])assert(await button(key).isVisible(),key);
  assert.equal(await el('#unsafe-review').count(),0,'Project values must never render as markup');
  await page.setViewportSize({width:375,height:730});
  assert(await el('.review-panel').evaluate(node=>node.scrollWidth<=node.clientWidth),'Review panel overflows on mobile');
  async function downloadText(key,name){
   const [download]=await Promise.all([page.waitForEvent('download'),button(key).click()]);
   assert.equal(download.suggestedFilename(),name);
   const chunks=[];
   for await(const part of await download.createReadStream())chunks.push(part);
   return Buffer.concat(chunks).toString('utf8');
  }
  const guide=await downloadText('rules','AGENTS.md');
  const brief=await downloadText('download','READ.md');
  assert.equal(brief,original);
  assert.equal(guide,agentGuide());
  assert(brief.includes('> ### Independent review instructions'));
  assert(brief.includes('> - Open the native Google Sheets version.'));
  for(const text of [brief,guide,builder]){
   assert.match(text,/focused questions whenever you are unsure\. Never invent financial data\./);
   assert(text.includes('READ - For Reviewer.md')&&text.includes('Reviewer Prompt.md'));
  }
  for(const text of [guide,builder])assert.doesNotMatch(text,/Confidential (project|task) annotation|847192\.32/);
  await button('copyPrompt').click();
  assert.deepEqual(copies,[builder]);
  assert.equal(await el('#raw').textContent(),original);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('ms-workbook-1:reviewer')).text),original);
  await page.close();

  const blank=await open(Object.assign(blankProject('fpa'),{projectId:'empty-fixture',revision:1}));
  for(const key of ['copyReviewer','downloadReviewer'])assert(!await blank.locator('#overlay [data-a="'+key+'"]').isVisible());
  assert.deepEqual(errors,[]);
  console.log('Passed embedded review in READ.md and AGENTS.md, builder clipboard, removed reviewer controls, privacy, mobile layout and empty canvas.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
