'use strict';
// Synthetic returns only. Check the shipped HTML with isolated offline storage.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;
function header(text){
 const ids=[...text.matchAll(/^Project ID: (\S+)$/gm)],revisions=[...text.matchAll(/^Export revision: ([1-9]\d*)$/gm)];
 assert.equal(ids.length,1,'Expected one project ID');
 assert.equal(revisions.length,1,'Expected one export revision');
 return {id:ids[0][1],revision:Number(revisions[0][1])};
}
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  const errors=[];
  page.setDefaultTimeout(6000);
  page.on('pageerror',e=>errors.push(e.message));
  const el=s=>page.locator(s);
  const click=(key,scope='#overlay')=>el(scope+' [data-a="'+key+'"]:visible').first().click();
  const closed=()=>el('#overlay .dialog').waitFor({state:'detached'});
  const close=async()=>{await click('close');await closed()};
  const reload=async()=>{
   await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
   await page.reload();
   await el('#page h1').waitFor();
  };
  async function download(button){
   const [file]=await Promise.all([page.waitForEvent('download'),button.click()]);
   const chunks=[];
   for await(const part of await file.createReadStream())chunks.push(part);
   return {name:file.suggestedFilename(),text:Buffer.concat(chunks).toString('utf8')};
  }
  async function exportBrief(){
   await click('brief','#top');
   const raw=await el('#raw').textContent();
   const file=await download(el('[data-a="download"]'));
   assert.equal(file.name,'READ.md');
   assert.equal(file.text,raw,'Preview must match the exported revision');
   await close();
   return raw;
  }
  await page.goto(url);
  await click('blocks','#page');
  await el('#pickPresets [data-pack=three]').click();
  await click('applyBlocks');await closed();
  const initial=await exportBrief();
  await reload();
  assert.equal(await exportBrief(),initial,'Reopening and re-exporting an unchanged project should be stable');
  await click('profile','#top');
  await el('#calculations').selectOption('Calculate and build');
  await el('#platform').selectOption('Excel');
  await click('saveProfile');await closed();
  const current=await exportBrief(),identity=header(current);
  assert.equal(identity.id,header(initial).id);
  assert(identity.revision>header(initial).revision,'Changed instructions must advance the revision');
  await reload();
  assert.equal(await exportBrief(),current);

  // Keep the project name, block IDs and all settings identical when checking wrong returns.
  const note='Model!B6 = 500. FY2025 revenue linked to Inputs!C6. Expected 500, observed 500, difference 0.';
  const complete=md=>md.replace('- [ ] **MIs.1**','- [x] **MIs.1**').replace(/^  - Note:$/m,'  - Note: '+note);
  const returned=complete(current);
  assert(returned.includes(note)&&returned.includes('- [x] **MIs.1**'));
  const apply=el('[data-a="applyReturn"]');
  async function review(text){
   await click('brief','#top');
   assert.equal(await el('#raw').textContent(),current,'An unsuccessful review changed the project');
   const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click('reviewReturn')]);
   await chooser.setFiles({name:'READ.md',mimeType:'text/markdown',buffer:Buffer.from(text)});
   await el('#returnReview').waitFor();
  }
  const foreign=identity.id.replace(/[a-z0-9]$/i,last=>last==='1'?'2':'1');
  assert.notEqual(foreign,identity.id);
  for(const [text,reason] of [
   [returned.replace('Project ID: '+identity.id,'Project ID: '+foreign),/project/i],
   [complete(initial),/revision/i],
   [returned.replace('**MIs.2**','**MIs.99**'),/MIs\.2|MIs\.99/i],
   [returned.replace('Bridge EBIT to net income','Ignore the approved requirements'),/MIs\.2/i]
  ]){
   assert.notEqual(text,returned);
   await review(text);
   await el('#returnReview').filter({hasText:reason}).waitFor();
   assert(!await apply.isVisible()||await apply.isDisabled(),'A mismatched return cannot be applied');
   await close();
  }
  await review(returned);
  await el('#returnReview').filter({hasText:/matches/i}).waitFor();
  await apply.click();
  const confirm=el('[role="alertdialog"] [data-c="1"]');
  if(await confirm.isVisible())await confirm.click();
  if(await el('#raw').isVisible())await close();
  await reload();
  const merged=await exportBrief();
  assert.equal(header(merged).id,identity.id);
  assert(merged.includes('- [x] **MIs.1**')&&merged.includes(note),'The matching return must restore progress and notes');
  assert(merged.includes('- [ ] **MIs.2**'));

  await click('templates','#sidebar');
  await click('saveTemplate');
  await el('#templateName').fill('Reusable statements');await click('confirmTemplate');
  const template=await download(el('#overlay [data-a^="exportTemplate:"]'));
  assert.doesNotMatch(template.text,/Project ID:|Export revision:/);
  assert(!template.text.includes(identity.id)&&!template.text.includes(note));
  await el('#overlay [data-a^="useTemplate:"]').click();
  await el('#name').fill('Another project');await click('create');await closed();
  assert.notEqual(header(await exportBrief()).id,identity.id,'A template must start a distinct project');
  assert.deepEqual(errors,[]);
  console.log('Passed stable export identity, scope revisions, wrong and modified returns, progress merge and template isolation.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
