'use strict';
// Offline picker doubles and the repository's public sample directory.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  const errors=[];
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(e.message));
  const el=s=>page.locator(s);
  const click=(key,scope='#overlay')=>el(scope+' [data-a="'+key+'"]:visible').first().click();
  const closed=()=>el('#overlay .dialog').waitFor({state:'detached'});
  const destination=el('#destination'),action=el('#outputAction'),button=el('[data-a="chooseOutputFolder"]');
  const checkSources=async()=>{
   assert.equal(await el('#workspace').inputValue(),'./Research');
   assert.equal(await el('#modelFile').inputValue(),'Base.xlsx');
   assert(await el('#use-pdf').isChecked());
   assert.equal(await el('#pdfRef').inputValue(),'Report.pdf');
   assert.equal(await el('#inventory').textContent(),'');
  };
  await page.goto(url);
  await click('blocks','#page');
  await el('#findBlock').fill('MData');
  await el('#blockList [data-block="MData"]').check();
  await click('applyBlocks');await closed();
  await click('profile','#top');
  await action.selectOption('Create new model');
  await el('#workspace').fill('./Research');
  await el('#modelFile').fill('Base.xlsx');
  await el('#use-pdf').check();
  await el('#pdfRef').fill('Report.pdf');
  await page.evaluate(()=>{
   window.showDirectoryPicker=async ({mode,id})=>{
    window.pickerOptions={mode,id};
    return {name:'Results & Review'};
   };
  });
  await button.click();
  assert.deepEqual(await page.evaluate(()=>window.pickerOptions),{mode:'read',id:'model-studio-output'});
  assert.equal(await destination.inputValue(),'Results & Review/');
  assert.match(await el('#sourcePreview').textContent(),/^Output location: Results & Review\/$/m);
  await destination.fill('Old folder/Forecast.xlsx');
  await button.click();
  const target='Results & Review/Forecast.xlsx';
  assert.equal(await destination.inputValue(),target);
  await page.evaluate(()=>{window.showDirectoryPicker=async()=>{throw new DOMException('Cancelled','AbortError')}});
  let chooserCount=0;
  page.on('filechooser',()=>chooserCount++);
  await button.click();
  assert.equal(await destination.inputValue(),target);
  assert.equal(chooserCount,0,'Cancelling should not open a second picker');
  await checkSources();

  await action.selectOption('Update existing model');
  assert(!await button.isVisible());
  assert.equal(await destination.inputValue(),'');
  await destination.fill('Update revenue only');
  await action.selectOption('Create new model');
  assert(await button.isVisible());
  assert.equal(await destination.inputValue(),target);
  await click('saveProfile');await closed();
  await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
  await page.reload();
  await click('brief','#top');
  const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
  assert.equal(file.suggestedFilename(),'READ.md');
  const chunks=[];
  for await(const part of await file.createReadStream())chunks.push(part);
  const md=Buffer.concat(chunks).toString('utf8');
  assert(md.split('\n').includes('Output location: '+target));
  assert.doesNotMatch(md,/Old folder|Update revenue only/);
  await click('close');await closed();
  await click('profile','#top');
  assert.equal(await destination.inputValue(),target);
  await checkSources();

  // Directory inputs expose a relative path for each file. Only the root belongs in the brief.
  await page.evaluate(()=>{window.showDirectoryPicker=undefined});
  await destination.fill('');
  const [chooser]=await Promise.all([page.waitForEvent('filechooser'),button.click()]);
  assert.equal(await chooser.element().getAttribute('id'),'outputFolderPicker');
  assert(await chooser.element().evaluate(input=>input.webkitdirectory));
  await chooser.setFiles(path.resolve(__dirname,'../Examples'));
  await page.waitForFunction(()=>document.getElementById('destination').value==='Examples/');
  assert.doesNotMatch(await el('#sourcePreview').textContent(),/Budgeting|DCF|READ\.md/);
  assert.equal(await chooser.element().evaluate(input=>input.files.length),0);
  await checkSources();
  await click('cancel');await closed();
  await click('profile','#top');
  assert.equal(await destination.inputValue(),target,'Cancelling setup should discard the new folder');
  await page.evaluate(()=>{
   window.showDirectoryPicker=async ({id})=>id==='model-studio-source'
    ?{name:'Research',resolve:async item=>['FY2025',item.name]}
    :{name:'Exports'};
  });
  await click('chooseSourceFolder');
  await button.click();
  await page.waitForFunction(()=>document.getElementById('destination').value==='FY2025/Exports/Forecast.xlsx');
  assert(!await el('#outputFolderNote').isVisible());
  await el('#workspace').fill('Another location');
  await button.click();
  assert.equal(await destination.inputValue(),'Exports/Forecast.xlsx');
  assert(await el('#outputFolderNote').isVisible());

  // A host with a directory handle can select an empty folder without listing files.
  await page.evaluate(()=>{
   window.claude={};
   window.showDirectoryPicker=async()=>({name:'Empty reports',path:'/Volumes/Shared Drive/Empty reports'});
  });
  await destination.fill("'Previous folder/Forecast.xlsx'");
  await button.click();
  const absolute='/Volumes/Shared Drive/Empty reports/Forecast.xlsx';
  await page.waitForFunction(value=>document.getElementById('destination').value===value,absolute);
  assert(!await el('#outputFolderNote').isVisible());
  assert((await el('#sourcePreview').textContent()).includes('Output location: '+absolute));

  // Embedded frames can expose the API while disallowing it. Use the system
  // directory input and keep the previous location if no folder is returned.
  await page.evaluate(()=>{window.showDirectoryPicker=async()=>{throw new DOMException('Embedded','SecurityError')}});
  const [fallback]=await Promise.all([page.waitForEvent('filechooser'),button.click()]);
  assert.equal(await fallback.element().getAttribute('id'),'outputFolderPicker');
  await fallback.element().dispatchEvent('change');
  assert.equal(await destination.inputValue(),absolute);
  assert.match(await el('#outputFolderNote').textContent(),/empty folder/);
  await page.evaluate(()=>document.getElementById('outputFolderPicker').addEventListener('change',event=>{
   const f=event.target.files[0];
   Object.defineProperty(f,'path',{value:'/Volumes/Shared Drive/'+f.webkitRelativePath});
  },{capture:true,once:true}));
  await fallback.setFiles(path.resolve(__dirname,'../Examples'));
  await page.waitForFunction(()=>document.getElementById('destination').value==='/Volumes/Shared Drive/Examples/Forecast.xlsx');
  assert(!await el('#outputFolderNote').isVisible());
  assert.doesNotMatch(await el('#sourcePreview').textContent(),/Budgeting|DCF|READ\.md/);
  assert.equal(await el('#inventory').textContent(),'');
  assert.deepEqual(errors,[]);
  console.log('Passed browser output picker, filename retention, cancellation, update scope, directory fallback and READ.md persistence.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
