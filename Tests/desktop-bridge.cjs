'use strict';
// Exercise Claude's documented host surface in isolation. No account, network or disk permissions.
const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({viewport:{width:1366,height:860},offline:true});
  const failures=[],saves=[];
  page.setDefaultTimeout(5500);
  page.on('pageerror',err=>failures.push(err.message));
  await page.exposeFunction('hostSave',file=>saves.push(file));
  await page.addInitScript(()=>{
   window.showDirectoryPicker=undefined;
   window.visited=[];
   const fs=new Proxy({},{get:(_,method)=>async path=>{
    window.visited.push([method,path]);
    throw Error('Unexpected desktop file access');
   }});
   const desktop={app:{dock:{async setIcon(){}}},fs};
   window.claude={use:name=>name==='desktop'?desktop:name==='downloads'?{save:window.hostSave}:null};
  });
  const el=s=>page.locator(s);
  await page.goto(pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href);
  await el('#page [data-a="blocks"]').click();
  await el('#pickPresets [data-pack=credit]').click();
  const preview=el('.pick-brief pre');
  await preview.waitFor();
  const credit=await preview.textContent();
  assert.match(credit,/Model: Credit analysis/);
  assert.match(credit,/covenant/i);
  assert.doesNotMatch(credit,/MReturns|MExit|LBO return/);
  if(process.argv[2])await page.screenshot({path:path.join(process.argv[2],'picker.png')});
  await el('[data-a="unpick:MCovenant"]').click();
  const updated=await preview.textContent();
  assert.doesNotMatch(updated,/R.CFICREDITLIMIT|MCovenant/);
  await el('[data-a="applyBlocks"]').click();
  await el('#top [data-a="brief"]').click();
  assert.equal(await el('#raw').textContent(),updated);
  await el('#overlay [data-a="download"]').click();
  await el('#notice').filter({hasText:'Saved READ.md'}).waitFor();
  assert.deepEqual(saves,[{filename:'READ.md',data:updated}]);
  await el('#overlay [data-a="close"]').first().click();
  await el('#top [data-a="profile"]').click();
  await el('#outputAction').selectOption('Create new model');
  await el('#destination').fill('Previous/Model.xlsx');
  const choose=async()=>{
   const [picker]=await Promise.all([page.waitForEvent('filechooser'),el('[data-a="chooseOutputFolder"]').click()]);
   assert.equal(await picker.element().getAttribute('id'),'outputFolderPicker');
   assert(await picker.element().evaluate(input=>input.webkitdirectory));
   assert(!await el('#outputBrowser').isVisible());
   return picker;
  };
  const cancelled=await choose();
  await cancelled.element().dispatchEvent('cancel');
  assert.equal(await el('#destination').inputValue(),'Previous/Model.xlsx');
  const picker=await choose(),target='Examples/Model.xlsx';
  await picker.setFiles(path.resolve(__dirname,'../Examples'));
  await page.waitForFunction(value=>document.getElementById('destination').value===value,target);
  assert.equal(await picker.element().evaluate(input=>input.files.length),0);
  assert.equal(await el('#workspace').inputValue(),'');
  assert.equal(await el('#inventory').textContent(),'');
  assert.deepEqual(await page.evaluate(()=>window.visited),[]);
  await el('[data-a="saveProfile"]').click();
  await el('#top [data-a="brief"]').click();
  const brief=await el('#raw').textContent();
  assert(brief.split('\n').includes('Output location: '+target));
  assert.doesNotMatch(brief,/Previous\/Model\.xlsx|Examples\/.+\/READ\.md/);
  await el('#overlay [data-a="close"]').first().click();
  await el('#sidebar').getByText('Link Projects folder').click();
  assert.equal(await el('#folderPath').inputValue(),'~/Documents/Model Studio');
  assert.deepEqual(failures,[]);
  console.log('Offline desktop host simulation passed. Credit preview, export, native output folder picker and Projects dialog checked.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
