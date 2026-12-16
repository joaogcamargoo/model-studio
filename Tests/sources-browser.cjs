'use strict';
// Exercise typed references offline. No real documents, queries or scripts are opened.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;
const refs={pdf:'Reports/Q2 report.pdf',sheet:'Inputs/Sales.xlsx',sql:'finance.monthly_totals',python:'Scripts/normalize_sales.py',csv:'Inputs/ledger.csv'};
const workspace='./Finance',workbook='Budget.xlsx',destination='New plan.xlsx';
const update='Update existing model',create='Create new model',permission='Calculate and build';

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
  async function saveAndReload(action='saveProfile'){
   await click(action);await closed();
   await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
   await page.reload();
   await el('#page .module').first().waitFor();
  }
  async function liveBrief(){
   const preview=el('#scopeLive .pick-brief pre');
   if(!await preview.isVisible())await el('#scopeLive .pick-brief summary').click();
   await preview.waitFor();
   return preview.textContent();
  }
  async function download(ids=['MData']){
   await click('blocks','#page');
   const draft=await liveBrief();
   await click('close');await closed();
   await click('brief','#top');
   assert.equal(await el('#raw').textContent(),draft,'The picker and agent brief should match');
   const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
   const chunks=[];
   for await(const part of await file.createReadStream())chunks.push(part);
   assert.equal(file.suggestedFilename(),'READ.md');
   assert.equal(Buffer.concat(chunks).toString('utf8'),draft,'The downloaded brief should match the live preview');
   await click('close');await closed();
   assert.deepEqual([...draft.matchAll(/^## ([\w-]+) · /gm)].map(m=>m[1]).sort(),[...ids].sort());
   return draft;
  }
  await page.goto(url);
  await click('blocks','#page');
  await el('#findBlock').fill('MData');
  await el('#blockList [data-block="MData"]').check();
  await click('applyBlocks');await closed();
  await click('sourceSetup','#sidebar');
  assert(await el('#workspace').evaluate(n=>n===document.activeElement));
  // A read-only folder reference must never initiate Projects sync or create files.
  await page.evaluate(()=>{
   window.showDirectoryPicker=async ({mode})=>{
    if(mode!=='read')throw Error('Expected a read-only directory picker');
    return {name:'FP&A workspace'};
   };
  });
  await click('chooseSourceFolder');
  assert.equal(await el('#workspace').inputValue(),'FP&A workspace');
  await click('workspaceRoot');
  assert.equal(await el('#workspace').inputValue(),'.');
  assert((await el('#rulePreview .trigger small').allTextContents()).includes('Workspace folder supplied + Financial data sources'));
  assert.match(await el('#sourcePreview').textContent(),/Workspace folder: \./);
  const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click('attachFiles')]);
  await chooser.setFiles(['SQL/ledger.sql','Process/clean.py','Process/income.ipynb','Q2 report.pdf'].map(file=>({
   name:file.split('/').pop(),mimeType:'application/octet-stream',buffer:Buffer.from('contents must not appear in the index')
  })));
  await el('#inventory summary').waitFor();
  const index=await el('#inventory').textContent();
  for(const f of ['ledger.sql','clean.py','income.ipynb','Q2 report.pdf'])assert(index.includes(f));
  assert(!index.includes('contents must not appear'));
  assert.equal(await el('#workspace').inputValue(),'.');
  await click('clearInventory');
  assert.equal(await el('#workspace').inputValue(),'.');
  assert.equal(await el('#outputAction').inputValue(),'Unspecified');
  for(const [key,ref] of Object.entries(refs)){
   await el('#use-'+key).check();
   await el('#'+key+'Ref').fill(ref);
  }
  await el('#workspace').fill(workspace);
  await el('#outputAction').selectOption(update);
  await el('#model').selectOption('Filled model');
  await el('#modelFile').fill(workbook);
  await el('#calculations').selectOption(permission);
  await el('#destination').fill('Update actuals only');
  assert.match(await el('#sourcePreview').textContent(),/Update scope: Update actuals only/);
  assert.doesNotMatch(await el('#explain-calculations').textContent(),/separate output/);
  await saveAndReload();
  const before=await download();
  for(const value of [workspace,workbook,'Output action: '+update,'Filled model',permission,...Object.values(refs)])assert(before.includes(value),'Missing '+value);
  assert.match(before,/^Financial data sources: PDF, Spreadsheet, SQL, Python, CSV$/m);
  assert.match(before,/^- .*Update only the named starting workbook in place\./m);
  for(const type of ['SQL','Python'])assert.match(before,new RegExp('^- .*\\b'+type+'\\b','m'),'Missing '+type+' instructions');
  await click('profile','#top');
  for(const [key,ref] of Object.entries(refs)){
   assert(await el('#use-'+key).isChecked(),key+' should still be checked');
   assert.equal(await el('#'+key+'Ref').inputValue(),ref);
  }
  await el('#use-sql').uncheck();
  await el('#use-python').uncheck();
  await el('#outputAction').selectOption(create);
  assert.equal(await el('#destination').inputValue(),'');
  await el('#destination').fill(destination);
  await el('#outputAction').selectOption(update);
  assert.equal(await el('#destination').inputValue(),'Update actuals only');
  await el('#outputAction').selectOption(create);
  assert.equal(await el('#destination').inputValue(),destination);
  await saveAndReload();
  const after=await download();
  for(const value of [workspace,destination,'Output action: '+create,permission,refs.pdf,refs.sheet,refs.csv])assert(after.includes(value),'Missing '+value);
  assert.match(after,/^Financial data sources: PDF, Spreadsheet, CSV$/m);
  assert.match(after,/^- .*Create a new model/m);
  for(const value of [update,'Update only the named starting workbook in place',refs.sql,refs.python])assert(!after.includes(value),'Stale '+value);
  assert.doesNotMatch(after,/\b(?:SQL|Python)\b/i,'Removed source instructions should not survive a reload');
  assert.doesNotMatch(after,/Update actuals only/);
  const settings=md=>md.split('## Agent instructions')[0].split('\n').filter(line=>/^(?:Workspace folder|Financial data sources|\w+ reference|Starting workbook|Starting model|Output action|Output location|Agent calculations): /.test(line));
  const checks=md=>[...md.matchAll(/^- \[[ x-]\] \*\*(R\.[\w.-]+)\*\*/gm)].map(m=>m[1]).sort();
  assert(checks(after).includes('R.SETWORKSPACE'),'Workspace and MData should trigger their shared check');
  async function persistDraft(draft,ids){
   assert.deepEqual(settings(draft),settings(after),'Block changes should preserve source and output settings');
   await saveAndReload('applyBlocks');
   assert.equal(await download(ids),draft,'Saved and downloaded brief should match the live draft');
  }
  await click('blocks','#page');
  await el('#blockList [data-block="MIs"]').check();
  const pair=await liveBrief();
  assert(checks(pair).includes('R.CFIDATAIS'));
  assert(checks(pair).includes('R.SRCPDFIS'));
  assert(!checks(pair).includes('R.SRCPDFSHEET'));
  assert(!checks(pair).includes('R.CFIDATASTATEMENTS'));
  await persistDraft(pair,['MData','MIs']);

  const statements=['MIs','MCf','MBs'];
  await click('blocks','#page');
  await el('#pickPresets [data-pack="three"]').click();
  const integrated=await liveBrief();
  for(const id of ['R.CFIDATAIS','R.CFIDATASTATEMENTS','R.SRCPDFSHEET'])assert(checks(integrated).includes(id),'Missing '+id);
  await persistDraft(integrated,['MData',...statements]);

  await click('blocks','#page');
  await click('unpick:MData');
  const reduced=await liveBrief();
  // Block-specific setup checks can change. Keep the filled-model baseline and the statement checks.
  const original=['R.CFIPROFIT','R.CFIEARNINGS','R.CFICASH','R.CFILINK'];
  const nonSetup=md=>checks(md).filter(id=>!id.startsWith('R.SET'));
  assert.deepEqual(nonSetup(reduced),[...nonSetup(after),...original].sort());
  const setup=checks(reduced).filter(id=>id.startsWith('R.SET'));
  assert.deepEqual(setup.filter(id=>!/^R\.SET[X7]/.test(id)),['R.SETBUILDLINK','R.SETCREATELINK','R.SETFILLSTATEMENTS']);
  assert.equal(setup.filter(id=>id==='R.SETXCLONELINK').length,1,'Expected one clone check for the filled three-statement model');
  assert.doesNotMatch(reduced,/MData|R\.CFIDATA|R\.SRC|R\.SETWORKSPACE\b/);
  await persistDraft(reduced,statements);
  assert.deepEqual(errors,[]);
  console.log('Passed mixed data sources, workspace, model actions, statement checks, persistence and READ.md downloads.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
