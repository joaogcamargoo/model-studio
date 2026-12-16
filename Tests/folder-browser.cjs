'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const engine=require('../Source/build.cjs')();
const url=pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href;
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,viewport:{width:1450,height:900}});
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  const el=s=>page.locator(s);
  const click=(a,root='#overlay')=>el(root+' [data-a="'+a+'"]').first().click();
  const save=async key=>{
   await click(key);
   await page.waitForFunction(()=>!document.querySelector('#overlay .dialog')&&document.querySelector('#sync')?.textContent.includes('Saved in browser'));
  };
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ms-workbook-1:'+localStorage.getItem('studio-last-v1'))).text);
  await page.goto(url);
  await el('.canvas-start').waitFor();
  assert.equal(await el('.canvas-folder').count(),0);
  await click('profile','#top');
  const workspace='./Team & Company/FY26';
  await el('#workspace').fill(workspace);await save('saveProfile');
  await el('.canvas-start .canvas-folder').waitFor();
  assert.equal(await el('#page .module').count(),0);
  assert.equal(await el('.folder-open strong').textContent(),'FY26');
  assert.equal(await el('.folder-path').textContent(),workspace);
  assert.equal(engine.parseMarkdown(await read()).stages.length,0);
  await click('folderView','#page');
  assert.equal(await el('.folder-leaf').count(),0);
  const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click('indexCanvasFolder')]);
  assert.equal((await chooser.element().getAttribute('id')),'folderUpload');
  // Feed a synthetic directory listing. No real filesystem traversal.
  await el('#folderUpload').evaluate(input=>{
   const items=new DataTransfer();
   for(const name of ['FY26/Ledger/January.csv','FY26/Reports/Annual report.pdf','FY26/Reports/Archive/Q1.pdf','FY26/Notes <b>.md','FY26/.secret.csv']){
    const file=new File(['Private amounts are never indexed'],name.split('/').at(-1));
    Object.defineProperty(file,'webkitRelativePath',{value:name});items.items.add(file);
   }
   input.files=items.files;input.dispatchEvent(new Event('change',{bubbles:true}));
  });
  await el('#inventory').filter({hasText:'Annual report.pdf'}).waitFor();
  await el('#referenceLocation').fill('./Examples/Board pack.xlsx');
  await save('saveProfile');
  const brief=await read();
  assert(!brief.includes('Private amounts')&&!brief.includes('.secret.csv'));
  assert.equal(engine.parseMarkdown(brief).inventory.length,4);
  await page.reload();
  await el('.folder-foot').filter({hasText:'4 indexed files'}).waitFor();
  await click('folderView','#page');
  assert.equal(await el('.folder-location').count(),2);
  assert.equal(await el('.folder-leaf').count(),4);
  assert.equal(await el('.folder-leaf b').count(),0);
  await el('.folder-tree summary').filter({hasText:'Archive'}).click();
  await el('.folder-leaf').filter({hasText:'Q1.pdf'}).waitFor();
  await click('designSetup');
  assert.equal(await el('#referenceLocation').inputValue(),'./Examples/Board pack.xlsx');
  await click('cancel');
  assert.equal(await read(),brief,'Viewing files must leave the brief unchanged');
  await click('blocks','#page');await el('[data-pack="three"]').first().click();await save('applyBlocks');
  assert.equal(await el('#world .module').count(),3);
  const card=el('#world [data-node="folder"]');
  await card.waitFor();
  assert.equal(await card.locator('.port').count(),0);
  const current=engine.parseMarkdown(await read());
  const handle=await card.locator('.handle').boundingBox();
  await page.mouse.move(handle.x+45,handle.y+12);
  await page.mouse.down();await page.mouse.move(handle.x+60,handle.y+75,{steps:8});await page.mouse.up();
  await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
  const after=engine.parseMarkdown(await read());
  assert(after.layout.folder[1]>0);
  assert.deepEqual(after.stages,current.stages);
  const template=engine.unpackDesign(engine.packDesign(after,'Clean copy'));
  assert(!template.layout?.folder&&!template.workspace&&!template.designReference);
  await page.reload();await card.waitFor();
  assert.equal(await card.evaluate(s=>s.offsetTop),after.layout.folder[1]);
  await page.setViewportSize({width:375,height:760});await page.reload();await card.waitFor();
  await click('folderView','#page');
  assert(await el('#dialogbody').evaluate(e=>e.scrollWidth<=e.clientWidth));
  await el('.folder-location[data-a="sourceSetup"]').first().click();
  await el('#workspace').fill('');await click('clearReference');await click('clearInventory');
  await save('saveProfile');
  assert.equal(await el('.canvas-folder').count(),0);
  const cleared=await read();assert(!cleared.includes('FY26')&&!cleared.includes('Board pack.xlsx')&&!cleared.includes('"folder"'));
  assert.deepEqual(errors,[]);
  console.log('Folder card, indexed tree, escaping, clearing, mobile, drag persistence and template isolation passed.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
