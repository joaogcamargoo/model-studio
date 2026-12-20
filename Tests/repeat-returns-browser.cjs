'use strict';
// Keep using one issued 0.7.0 brief across autosaves, reloads and a fresh export.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;
const original=fs.readFileSync(path.join(__dirname,'fixtures/v0.7.0/three-maestro.md'),'utf8');
function completeNext(text,n){
 const result=text.replace(/^- \[ \] \*\*MIs\.\d+\*\*[^\n]+\n  - Check: [^\n]+\n  - Note:$/m,
  block=>block.replace('- [ ]','- [x]')+' Inputs!B'+n+' = 120. Expected and observed 120.');
 assert.notEqual(result,text);
 return result;
}

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  page.setDefaultTimeout(6000);
  const seed=await page.addInitScript(text=>{
   localStorage.setItem('ms-workbook-1:trial',JSON.stringify({id:'trial',text,mtime:1}));
   localStorage.setItem('studio-last-v1','trial');
  },original);
  await page.goto(url);
  await seed.dispose();
  const el=s=>page.locator(s);
  const click=key=>el('#overlay [data-a="'+key+'"]').first().click();
  async function open(done){
   await el('#top [data-a="brief"]').click();
   const md=await el('#raw').textContent();
   assert.match(md,/^Project ID: fixture-three-maestro\nExport revision: 3$/m);
   for(let n=1;n<=3;n++){
    const task=md.split('**MIs.'+n+'**')[1].split('\n\n')[0];
    assert(md.includes('- ['+(n<=done?'x':' ')+'] **MIs.'+n+'**'));
    assert.equal(task.includes('Note: Inputs!B'+n+' = 120.'),n<=done);
   }
  }
  async function compare(text,done,expectMatch=true){
   await open(done);
   const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click('reviewReturn')]);
   await chooser.setFiles({name:'READ.md',mimeType:'text/markdown',buffer:Buffer.from(text)});
   await el('#returnReview strong').first().waitFor();
   const apply=el('#returnReview [data-a="applyReturn"]');
   assert.equal(await apply.isVisible(),expectMatch,'Updates already applied '+done+' · '+await el('#returnReview').textContent());
   if(expectMatch)await apply.click();
   else assert.match(await el('#returnReview').textContent(),/MIs\.2/);
   await click('close');
   if(expectMatch){
    await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
    await page.reload();
   }
  }
  const first=completeNext(original,1),second=completeNext(first,2);
  await compare(first,0);
  await compare(second.replace('Bridge EBIT to net income','Change the approved scope'),1,false);
  await compare(second,1);
  await open(2);
  const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
  assert.equal(file.suggestedFilename(),'READ.md');
  const current=fs.readFileSync(await file.path(),'utf8');
  assert.equal(current,await el('#raw').textContent());
  await click('close');
  await compare(completeNext(current,3),2);
  await open(3);
  console.log('Repeated legacy returns and fresh exports kept progress across reloads and rejected edited requirements.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
