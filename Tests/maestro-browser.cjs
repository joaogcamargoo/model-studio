'use strict';
// Exercise the shipped HTML offline. The receiving session runs agents outside this app.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const {parseMarkdown,markdown,allTasks,presetProject}=require('../Source/build.cjs')();
const url=pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href;
const ids=p=>p.stages.map(s=>s.id).sort();
const build='Calculate and build';

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const errors=[],copies=[];
  let page,toggle,mode;
  const el=s=>page.locator(s);
  const click=(action,scope='#overlay')=>el(scope+' [data-a="'+action+'"]:visible').first().click();
  const finish=async action=>{await click(action);await el('#overlay .dialog').waitFor({state:'detached'})};
  const preview=()=>el('#scopeLive .pick-brief pre').textContent();
  async function freshBrowser(){
   page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
   page.on('pageerror',e=>errors.push(e.message));
   page.setDefaultTimeout(7000);
   await page.exposeFunction('copyForTest',text=>copies.push(text));
   await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:window.copyForTest}}));
   await page.goto(url);
   toggle=el('#maestro');mode=el('#calculations');
  }
  async function importBrief(text){
   await click('pick','#sidebar');
   const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click('pickFile')]);
   await chooser.setFiles({name:'READ.md',mimeType:'text/markdown',buffer:Buffer.from(text)});
  }
  async function reload(){
   await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
   await page.reload();await el('#page h1').waitFor();
  }
  async function download(key,name){
   const [file]=await Promise.all([page.waitForEvent('download'),click(key)]);
   assert.equal(file.suggestedFilename(),name);
   const chunks=[];
   for await(const chunk of await file.createReadStream())chunks.push(chunk);
   return Buffer.concat(chunks).toString('utf8');
  }
  async function brief(active,draft){
   await click('brief','#top');
   const text=await el('#raw').textContent();
   if(draft!==undefined)assert(text===draft,'Picker preview differs from saved brief');
   assert(await download('download','READ.md')===text,'Downloaded READ.md differs from preview');
   const p=parseMarkdown(text),tasks=allTasks(p);
   assert.equal(!!p.maestro,active);
   assert.equal(/^Agent mode: Maestro\b/m.test(text),active);
   assert.equal(/^### Maestro/m.test(text),active);
   assert.equal(await el('.maestro-flow').count(),Number(active));
   assert(markdown(p)===text,'Brief changed after parsing');
   assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length);
   const count=copies.length;
   await click('copyPrompt');assert.equal(copies.length,count+1);
   assert.equal(copies[count].includes('Maestro'),active);
   assert.match(copies[count],/READ\.md/);
   await finish('close');
   return {p,text};
  }
  await freshBrowser();
  await click('new','#sidebar');await click('choose:fpa');
  await el('#name').fill('Synthetic statements');
  await el('#fpaPreset').selectOption('three');
  await el('.start-options > summary').click();
  assert.equal(await mode.inputValue(),'Planning only');assert(await toggle.isHidden());
  await mode.selectOption(build);
  assert(await toggle.isVisible());assert(!await toggle.isChecked());
  await toggle.check();await el('#platform').selectOption('Excel');
  await el('#outputAction').selectOption('Create new model');await el('#destination').fill('Synthetic-output.xlsx');
  await finish('create');await reload();
  const initial=await brief(true);
  assert.deepEqual(ids(initial.p),['MBs','MCf','MIs']);
  assert.match(initial.text,/^\| 2 \| MCf · [^|]+\| MIs \|/m);
  assert.match(initial.text,/^\| 3 \| MBs · [^|]+\| MCf, MIs \|/m);
  await click('brief','#top');
  await el('.maestro-flow summary').click();
  assert.deepEqual(await el('.maestro-flow li code').allTextContents(),['MIs','MCf','MBs']);
  assert.match(await el('.maestro-flow li').nth(2).textContent(),/Cash Flow Statement, Income Statement/);
  await page.setViewportSize({width:375,height:730});
  assert(await el('.maestro-flow').evaluate(n=>n.scrollWidth<=n.clientWidth));
  await page.setViewportSize({width:1366,height:860});
  const guide=await download('rules','AGENTS.md');
  assert.match(guide,/Maestro/);assert.match(guide,/Independent review handoff/);
  assert.doesNotMatch(guide,/Synthetic statements|Synthetic-output\.xlsx/);
  await finish('close');

  // Changing permissions must discard the previous opt-in, even before saving.
  await click('profile','#top');assert(await toggle.isChecked());
  for(const restricted of ['Verify only','Planning only']){
   await mode.selectOption(restricted);assert(await toggle.isHidden());
   await mode.selectOption(build);assert(!await toggle.isChecked());
   await toggle.check();
  }
  await mode.selectOption('Verify only');await finish('saveProfile');await reload();
  const verify=await brief(false);
  assert.equal(verify.p.calculations,'Verify only');
  await click('profile','#top');await mode.selectOption(build);
  assert(!await toggle.isChecked());await finish('saveProfile');
  const ordinary=await brief(false);
  await click('profile','#top');await toggle.check();await finish('saveProfile');
  const enabled=await brief(true);
  assert.equal(enabled.p.projectId,initial.p.projectId);
  assert(enabled.p.revision>ordinary.p.revision,'Changing agent mode should revise the project');
  assert.deepEqual(allTasks(enabled.p).map(t=>t.id),allTasks(ordinary.p).map(t=>t.id));

  // A shared Income Statement must remain a single block after adding DCF.
  await click('blocks','#page');
  await el('#pickPresets [data-collection="fpa"] [data-pack="dcf"]').click();
  const draft=await preview();await finish('applyBlocks');await reload();
  const combined=await brief(true,draft);
  assert.deepEqual(ids(combined.p),ids(presetProject('dcf')));
  assert.equal(combined.p.stages.filter(s=>s.id==='MIs').length,1);
  assert(combined.p.owners.presets.includes('three')&&combined.p.owners.presets.includes('dcf'));

  // A known ID compares a return. A clean workspace restores the same file as a project.
  await importBrief(combined.text);
  await el('#returnReview').waitFor();assert.match(await el('#returnReview').textContent(),/Matches this project and revision/);
  await page.close();await freshBrowser();
  await importBrief(combined.text);
  await el('#keep').waitFor();assert(await el('#keep').isChecked());
  assert.equal(await mode.inputValue(),build);assert(await toggle.isChecked());
  await el('#keep').uncheck();assert.equal(await mode.inputValue(),'Planning only');assert(await toggle.isHidden());
  await el('#keep').check();assert.equal(await mode.inputValue(),build);assert(await toggle.isChecked());
  await finish('create');
  const restored=await brief(true);
  assert.equal(restored.p.projectId,combined.p.projectId);
  assert.deepEqual(ids(restored.p),ids(combined.p));

  await click('templates','#sidebar');await click('saveTemplate');
  await el('#templateName').fill('Shared design');await click('confirmTemplate');
  await el('#overlay [data-a^="useTemplate:"]').click();
  assert.equal(await mode.inputValue(),'Planning only');assert(await toggle.isHidden());
  await mode.selectOption(build);assert(!await toggle.isChecked());
  await mode.selectOption('Planning only');await el('#name').fill('Fresh design');await finish('create');
  const fresh=await brief(false);assert.notEqual(fresh.p.projectId,combined.p.projectId);
  // A launch setting alone must not re-create a removed check during
  // import, nor reset custom ownership when switching the option off.
  await page.close();await freshBrowser();
  const custom=initial.p;
  const sheet=custom.stages.find(s=>s.id==='MBs');
  sheet.tasks=sheet.tasks.filter(t=>t.id!=='R.CFILINK');
  const flow=custom.stages.find(s=>s.id==='MCf');
  const [moved]=flow.tasks.splice(flow.tasks.findIndex(t=>t.id==='R.CFIPROFIT'),1);
  sheet.tasks.push(moved);
  const taskMap=p=>p.stages.map(s=>[s.id,s.tasks.map(t=>t.id)]);
  await importBrief(markdown(custom));await el('#keep').waitFor();await finish('create');
  const restoredCustom=await brief(true);
  assert.equal(restoredCustom.p.revision,custom.revision);
  assert.deepEqual(taskMap(restoredCustom.p),taskMap(custom));
  await click('profile','#top');await toggle.uncheck();await finish('saveProfile');
  assert.deepEqual(taskMap((await brief(false)).p),taskMap(custom));
  assert.deepEqual(errors,[]);
  console.log('Passed Maestro setup, restricted modes, shared DCF, preview, downloads, clipboard, reload, imports and template reset.');
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
