'use strict';
// Synthetic project folders and files only. No workbook data or real file permissions.
const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const e=require('../Source/build.cjs')();
const url=pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href;
const root='~/Documents/Model Studio/Projects';
const target=root+'/plan/READ.md',example=root+'/example/READ.md';
function desktop({root,files,target}){
 const state=window.mock={files,deleted:[]},folders=[root.slice(0,-9),root,root+'/plan',root+'/example'];
 const fs={
  async exists(p){return folders.includes(p)||p in files},
  async stat(p){return {isDirectory:folders.includes(p),mtimeMs:p===target?300:100,size:new Blob([files[p]||'']).size}},
  async readdir(p){if(p!==root)throw Error(p);return ['plan','example'].map(name=>({name,isDirectory:true}))},
  async readFile(p){return files[p]},
  async writeFile(p,v){if(p!==target)throw Error(p);files[p]=v},
  async unlink(p){state.deleted.push(p);delete files[p]}
 };
 window.claude={use:k=>k==='desktop'?{fs}:null};
}
async function test(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true});
  page.setDefaultTimeout(5000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const design=Object.assign(e.presetProject('three'),{name:'Reference model',context:'Private note',method:'Bottom-up'});
  const files={[target]:e.markdown(e.presetProject('forecast')),[example]:e.markdown(design),[root+'/example/Source.xlsx']:'Protected'};
  await page.addInitScript(desktop,{root,files,target});
  const el=s=>page.locator(s),click=a=>el('#overlay [data-a="'+a+'"]').first().click();
  const preview=()=>el('#referencePreview').textContent();
  await page.goto(url);
  await el('#top [data-a="profile"]').click();
  await el('#referenceLocation').fill('Models/Approved.xlsx');
  await el('#ref-presentation').check();
  await el('#ref-structure').uncheck();await el('#ref-layout').uncheck();
  assert.match(await preview(),/Models\/Approved.xlsx/);assert.match(await preview(),/chart types/);
  assert.doesNotMatch(await preview(),/time axis|section order/);
  await el('#ref-presentation').uncheck();
  await el('#referenceError').filter({hasText:'at least one'}).waitFor();
  await click('clearReference');
  for(const [name,contents,title] of [['READ.md',files[example],design.name],['Template.modelstudio.json',e.packDesign(design,'Financial sample'),'Financial sample']]){
   await el('#referenceFile').setInputFiles({name,mimeType:'text/plain',buffer:Buffer.from(contents)});
   await el('#referenceSummary').filter({hasText:title}).waitFor({state:'visible'});
   assert.match(await preview(),/Reference order/);assert.doesNotMatch(await preview(),/Private note|Bottom-up/);
   await click('clearReference');
  }
  await click('cancel');
  await el('#sidebar [data-a="linkWorkspace"]').click();await click('linkPath');await click('openDir');
  await el('#sync').filter({hasText:'Saved to disk'}).waitFor();
  const projects=el('#sidebar [data-a="projects"]');
  await projects.click();await el('[data-a^="referenceProject:"]').click();
  await el('#referenceProject option[value="example"]').waitFor({state:'attached'});
  assert.match(await preview(),/Projects\/example\/READ.md/);
  design.method='Top-down';design.name='Updated example';
  await page.evaluate(({example,text})=>window.mock.files[example]=text,{example,text:e.markdown(design)});
  await el('#ref-method').check();assert.match(await preview(),/Bottom-up/);
  await click('refreshReference');await el('#referenceSummary').filter({hasText:design.name}).waitFor();
  assert.match(await preview(),/Top-down/);await click('saveProfile');
  await page.waitForFunction(p=>window.mock.files[p].includes('Updated example'),target);
  await projects.click();await el('.project-row').filter({hasText:design.name}).locator('[data-a^="deleteProject:"]').click();
  await el('.confirm-layer [data-c="1"]').click();
  await el('#notice').filter({hasText:'Project deleted'}).waitFor();
  const final=await page.evaluate(()=>window.mock);
  assert.deepEqual(final.deleted,[example]);assert.equal(final.files[example],undefined);
  assert.equal(final.files[root+'/example/Source.xlsx'],'Protected');
  assert.equal(e.parseMarkdown(final.files[target]).designReference.name,design.name);
  assert.deepEqual(errors,[]);
  console.log('Passed reference by path, file imports, dashboard guidance, refresh and simulated desktop deletion.');
 }finally{await browser.close()}
}
test().catch(err=>{console.error(err);process.exitCode=1});
