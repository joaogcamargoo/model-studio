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
   window.visited=[];
   const desktop={app:{dock:{async setIcon(){}}},fs:{
    async readdir(path){
     window.visited.push(path);
     if(path==='~/Documents')return [
      {name:'Exports & reports',isDirectory:true},{name:'.hidden',isDirectory:true},
      {name:'Private.xlsx',isDirectory:false},{name:'Finance',isDirectory:true}
     ];
     if(path==='~/Documents/Exports & reports')return [];
     throw Error('EPERM');
    }
   }};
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
  const choose=el('[data-a="chooseOutputFolder"]'),folders=el('#outputBrowser');
  const pick=name=>folders.getByRole('button',{name,exact:true}).click();
  await choose.click();
  assert.deepEqual(await page.evaluate(()=>window.visited),[]);
  await pick('Desktop');
  await folders.getByText(/Cannot open/).waitFor();
  assert(await folders.getByRole('button',{name:'Use this folder'}).isDisabled());
  await pick('Back');
  await pick('Documents');
  await folders.getByText('Finance').waitFor();
  assert.doesNotMatch(await folders.innerText(),/Private|hidden/);
  await page.keyboard.press('Escape');
  assert(!await folders.isVisible());
  assert.equal(await el('#destination').inputValue(),'Previous/Model.xlsx');
  await choose.click();
  await pick('Documents');
  await pick('Exports & reports');
  await folders.getByText('No subfolders').waitFor();
  await pick('Use this folder');
  const target='~/Documents/Exports & reports/Model.xlsx';
  assert.equal(await el('#destination').inputValue(),target);
  assert.equal(await el('#workspace').inputValue(),'');
  assert.deepEqual(await page.evaluate(()=>window.visited),['~/Desktop','~/Documents','~/Documents','~/Documents/Exports & reports']);
  await el('[data-a="saveProfile"]').click();
  await el('#top [data-a="brief"]').click();
  assert((await el('#raw').textContent()).split('\n').includes('Output location: '+target));
  await el('#overlay [data-a="close"]').first().click();
  await el('#sidebar').getByText('Link Projects folder').click();
  assert.equal(await el('#folderPath').inputValue(),'~/Documents/Model Studio');
  assert.deepEqual(failures,[]);
  console.log('Offline desktop host simulation passed. Credit preview, export, output folder browsing and Projects dialog checked.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
