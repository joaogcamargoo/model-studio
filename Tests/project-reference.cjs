'use strict';
// Use two browser-local projects. The optional link is a string, never an input file.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;
const source='Statement design',target='Independent timeline';
const original={platform:'Excel',orientation:'Horizontal',method:'Top-down',calculations:'Calculate and build'};
const current={platform:'Google Sheets',orientation:'Vertical',method:'Bottom-up',calculations:'Planning only'};
const privateData=['Internal forecast 89754321','Evidence kept in source','./ConfidentialInputs','PrivateBaseline.xlsx',original.calculations];
const location='https://example.invalid/design/guide',notes='Keep the forecast order from this example.';
const heading='## Design reference';
const stages=md=>[...md.matchAll(/^## ([\w-]+) · (.+)$/gm)].map(m=>[m[1],m[2]]);
const section=md=>md.split(/\n(?=## )/).find(block=>block.startsWith(heading+'\n'))?.trim()||'';

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  const errors=[];
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(e.message));
  const el=s=>page.locator(s);
  const click=(key,scope='#overlay')=>el(scope+' [data-a="'+key+'"]:visible').first().click();
  async function dismiss(key='close'){
   await click(key);await el('#overlay .dialog').waitFor({state:'detached'});
  }
  async function reload(){
   await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
   await page.reload();await el('#sidebar .projectpick').waitFor();
  }
  async function setup(){
   await click('profile','#top');
   await showReference();
   assert.equal(await el('#referenceProject option:enabled').filter({hasText:target}).count(),0,'A project cannot reference itself');
   for(const [key,value] of Object.entries(current))assert.equal(await el('#'+key).inputValue(),value,'Changed '+key);
  }
  async function showReference(){
   const select=el('#referenceProject');
   await select.waitFor({state:'attached'});
   const closed=select.locator('xpath=ancestor::details[not(@open)]/summary');
   while(await closed.count())await closed.first().click();
   await select.waitFor();
  }
  async function brief(){
   await click('brief','#top');
   const raw=await el('#raw').textContent();
   const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
   const parts=[];
   for await(const chunk of await file.createReadStream())parts.push(chunk);
   assert.equal(file.suggestedFilename(),'READ.md');
   assert.equal(Buffer.concat(parts).toString('utf8'),raw,'The download should match the saved brief');
   await dismiss();
   return raw;
  }
  async function targetBrief(expected){
   await click('blocks','#page');
   const pre=el('#scopeLive .pick-brief pre');
   if(!await pre.isVisible())await el('#scopeLive .pick-brief summary').click();
   await pre.waitFor();
   const draft=await pre.textContent();
   await dismiss();
   assert.equal(await brief(),draft,'The live preview should match the saved and downloaded brief');
   assert(draft.startsWith('# '+target+'\n'));
   assert.deepEqual(stages(draft).map(([id])=>id),['MTime']);
   assert.equal((draft.match(/^## Design reference$/gm)||[]).length,expected?1:0);
   assert.equal(section(draft),expected,'The saved section should match the setup preview');
   for(const item of privateData)assert(!draft.includes(item),'Source-only data leaked into the target');
   assert.doesNotMatch(draft,/89754321|R\.CFILINK|^- \[x\]/m);
   return draft;
  }

  await page.goto(url);
  await click('blocks','#page');
  await el('#pickPresets [data-pack="three"]').click();await dismiss('applyBlocks');
  await click('profile','#top');await el('#name').fill(source);
  for(const [key,value] of Object.entries(original))await el('#'+key).selectOption(value);
  await el('#context').fill(privateData[0]);await el('#workspace').fill(privateData[2]);
  await el('#modelFile').fill(privateData[3]);await dismiss('saveProfile');
  await click('tab:tasks','#top');
  await click('note:R.CFILINK','#page');await el('[data-note="R.CFILINK"]').fill(privateData[1]);
  await el('[data-check="R.CFILINK"]').check();
  await click('tab:map','#top');await reload();
  const saved=await brief();
  for(const item of privateData)assert(saved.includes(item),'Missing source fixture '+item);
  const titles=stages(saved).map(([,title])=>title);
  assert.equal(titles.length,3);
  const tasks=[...saved.matchAll(/^- \[[ x-]\] \*\*[\w.-]+\*\* (?:★ )?\[[^\]]+\] (.+)$/gm)].map(m=>m[1]);
  assert(tasks.length);
  async function snapshot(structure,layout,method){
   for(const [key,checked] of Object.entries({structure,layout,method}))assert.equal(await el('#ref-'+key).isChecked(),checked,key);
   const preview=(await el('#referencePreview').textContent()).trim();
   assert(preview.startsWith(heading)&&preview.includes(source),'Missing source name in live preview');
   let last=-1;
   for(const title of titles){
    const index=preview.indexOf(title);
    assert(structure?index>last:index===-1,'Unexpected stage order or scope for '+title);
    last=index;
   }
   for(const value of [original.platform,original.orientation])assert.equal(preview.includes(value),layout,value);
   assert.equal(preview.includes(original.method),method);
   for(const value of [...tasks,...privateData])assert(!preview.includes(value),'Only the selected design should be visible');
   return preview;
  }

  await click('new','#sidebar');await el('#name').fill(target);
  await el('details.start-options > summary').click();await showReference();
  for(const [key,value] of Object.entries(current))await el('#'+key).selectOption(value);
  const option=el('#referenceProject option').filter({hasText:source});
  const sourceId=await option.getAttribute('value');
  assert(sourceId);
  await el('#referenceProject').selectOption(sourceId);
  const initial=await snapshot(true,true,false);
  await dismiss('create');await reload();
  assert.equal(await el('#page .module').count(),0,'A reference must leave a blank canvas empty');
  await click('blocks','#page');await el('#findBlock').fill('MTime');
  await el('#blockList [data-block="MTime"]').check();await dismiss('applyBlocks');await reload();
  await targetBrief(initial);

  await setup();
  assert.equal(await el('#referenceProject').inputValue(),sourceId);
  await click('clearReference');
  assert.equal(await el('#referenceProject').inputValue(),'');
  await el('#referenceProject').selectOption(sourceId);
  await el('#referenceLocation').fill(location);await el('#referenceNotes').fill(notes);
  await el('#ref-method').check();await el('#ref-structure').uncheck();await el('#ref-layout').uncheck();
  const edited=await snapshot(false,false,true);
  assert(edited.includes(location)&&edited.includes(notes));
  await dismiss('saveProfile');await reload();await targetBrief(edited);

  await setup();
  assert.equal(await el('#referenceLocation').inputValue(),location);
  assert.equal(await el('#referenceNotes').inputValue(),notes);
  assert.equal(await snapshot(false,false,true),edited);
  await el('#ref-structure').check();await el('#ref-layout').check();
  const full=await snapshot(true,true,true);
  await dismiss('saveProfile');await reload();
  const before=await targetBrief(full);

  await click('projects','#sidebar');
  const row=el('.project-row').filter({hasText:source});
  await row.locator('[data-a^="deleteProject:"]').click();
  await el('.confirm-layer [data-c="1"]').click();
  await row.waitFor({state:'detached'});
  await reload();
  await click('projects','#sidebar');await el('.project-row').filter({hasText:target}).waitFor();
  assert.equal(await row.count(),0);await dismiss();
  assert.equal(await targetBrief(full),before,'Deleting the source must preserve the snapshot');
  await setup();
  assert.equal(await snapshot(true,true,true),full);
  await click('clearReference');
  assert.equal(await el('#referenceProject').inputValue(),'');
  await dismiss('saveProfile');await reload();
  const cleared=await targetBrief('');
  for(const value of [source,location,notes])assert(!cleared.includes(value),'Stale design reference');
  await setup();
  for(const key of ['referenceProject','referenceLocation','referenceNotes'])assert.equal(await el('#'+key).inputValue(),'');
  await dismiss();
  assert.deepEqual(errors,[]);
  console.log('Passed design reference scope, privacy, persistence, source deletion, removal and READ.md downloads.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
