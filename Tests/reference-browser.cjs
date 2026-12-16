'use strict';
// A path is a design example only. Use no real workbook, linked folder or project.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;
const location='Design examples/Board pack.xlsx',blocks=['MIs','MCf','MBs'];
const settings={orientation:'Horizontal',platform:'Excel',method:'Bottom-up',calculations:'Planning only'};

function checkBrief(md,expectedBlocks,hasReference,platform){
 const stages=[...md.matchAll(/^## ([\w-]+) · (.+)$/gm)];
 assert.deepEqual(stages.map(m=>m[1]).sort(),[...expectedBlocks].sort());
 assert.match(md,/^Layout: Horizontal$/m);
 assert.deepEqual(md.match(/^Build in: .+$/gm)||[],platform==='Undecided'?[]:['Build in: '+platform]);
 assert.match(md,/^Agent calculations: Planning only$/m);
 assert.doesNotMatch(md,/^Financial data sources:|^Starting workbook:|^Spreadsheet reference:/m);
 assert.equal(md.includes(location),hasReference);
 assert.equal(md.includes('## Design reference'),hasReference);
 const rows=md.split('\n');
 const active=hasReference&&expectedBlocks.length===3;
 if(!hasReference)assert.doesNotMatch(md,/R\.REF|Library \w+ v[89]/);
 if(md.includes('**R.REF9'))assert.match(md,/^<!-- Library fpa v9 -->$/m);
 else if(md.includes('**R.REF'))assert.match(md,/^<!-- Library fpa v8 -->$/m);
 function trigger(id,enabled,extra=[]){
  const tasks=rows.filter(line=>line.includes('**'+id+'**'));
  assert.equal(tasks.length,Number(enabled),'Unexpected '+id+' count');
  if(!enabled)return;
  assert(tasks[0].startsWith('- [ ] **'+id+'** [Validate] '));
  const i=rows.indexOf(tasks[0]);
  assert.match(rows[i+1],/^  - Trigger: /);
  assert.match(rows[i+2],/^  - Check: .+/);
  const reason=rows[i+1].slice('  - Trigger: '.length);
  for(const label of ['Layout and formatting','Horizontal',...extra,...stages.map(m=>m[2])]){
   assert(reason.includes(label),id+' missing trigger '+label);
  }
  return reason;
 }
 return {
  axis:trigger('R.REFAXIS3',active),
  excel:trigger('R.REF9EXCEL3',active&&platform==='Excel',['Build in = Excel'])
 };
}

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  const errors=[];
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(e.message));
  const el=s=>page.locator(s);
  const click=(key,scope='#overlay')=>el(scope+' [data-a="'+key+'"]:visible').first().click();
  const reasons=()=>el('#rulePreview .trigger small').allTextContents();
  async function dismiss(key){
   await click(key);
   await el('#overlay .dialog').waitFor({state:'detached'});
  }
  async function save(key){
   await dismiss(key);
   await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
   await page.reload();
   await el('#page .module').first().waitFor();
  }
  async function profile(platform=settings.platform){
   await click('profile','#top');
   for(const [key,value] of Object.entries({...settings,platform}))assert.equal(await el('#'+key).inputValue(),value,key+' changed on reload');
   assert.equal(await el('#referenceLocation').inputValue(),location);
   assert.equal(await el('#referenceProject').inputValue(),'');
   assert(await el('#ref-layout').isChecked());
   assert(!await el('#ref-structure').isChecked());
  }
  async function verify(selected,hasReference,apply=false,platform=settings.platform){
   if(!apply)await click('blocks','#page');
   const pre=el('#scopeLive .pick-brief pre');
   if(!await pre.isVisible())await el('#scopeLive .pick-brief summary').click();
   const md=await pre.textContent();
   const triggers=checkBrief(md,selected,hasReference,platform);
   if(apply)await save('applyBlocks');else await dismiss('close');
   await click('brief','#top');
   assert.equal(await el('#raw').textContent(),md,'The live preview differs from the saved brief');
   const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
   const chunks=[];
   for await(const part of await file.createReadStream())chunks.push(part);
   assert.equal(file.suggestedFilename(),'READ.md');
   assert.equal(Buffer.concat(chunks).toString('utf8'),md,'The downloaded READ.md differs from the preview');
   await dismiss('close');
   return triggers;
  }

  await page.goto(url);
  await click('blocks','#page');
  await el('#pickPresets [data-pack="three"]').click();
  await save('applyBlocks');
  await click('profile','#top');
  for(const [key,value] of Object.entries(settings))await el('#'+key).selectOption(value);
  const baseline=await reasons();
  await el('#referenceLocation').fill(location);
  await el('#ref-structure').uncheck();
  const live=await reasons();
  await save('saveProfile');
  const both=await verify(blocks,true);
  for(const reason of Object.values(both))assert(!baseline.includes(reason)&&live.includes(reason),'Setting a reference should update the live triggers');
  async function checkLive(axis,excel){
   const current=await reasons();
   assert.equal(current.includes(both.axis),axis,'Unexpected live R.REFAXIS3 trigger');
   assert.equal(current.includes(both.excel),excel,'Unexpected live R.REF9EXCEL3 trigger');
  }

  await profile();
  // Keep another design aspect selected while isolating layout and orientation.
  await el('#ref-structure').check();
  await el('#ref-layout').uncheck();
  await checkLive(false,false);
  await el('#ref-layout').check();
  await checkLive(true,true);
  await el('#ref-structure').uncheck();
  await el('#orientation').selectOption('Vertical');
  await checkLive(false,false);
  await el('#orientation').selectOption('Horizontal');
  await checkLive(true,true);
  await dismiss('cancel');

  // The period-axis check must survive a change that only disables the Excel-specific check.
  await profile();await el('#platform').selectOption('Undecided');
  await checkLive(true,false);
  await save('saveProfile');
  assert.deepEqual(await verify(blocks,true,false,'Undecided'),{axis:both.axis,excel:undefined});
  await profile('Undecided');await el('#platform').selectOption('Excel');
  await checkLive(true,true);
  await save('saveProfile');
  assert.deepEqual(await verify(blocks,true),both);

  await click('blocks','#page');await click('unpick:MCf');
  await verify(['MIs','MBs'],true,true);
  await click('blocks','#page');await el('#findBlock').fill('MCf');
  await el('#blockList [data-block="MCf"]').check();
  assert.deepEqual(await verify(blocks,true,true),both,'Restoring the missing statement should restore both checks');
  await profile();await click('clearReference');
  assert.deepEqual((await reasons()).sort(),baseline.sort(),'Clearing the reference should restore the original triggers');
  await save('saveProfile');await verify(blocks,false);
  assert.deepEqual(errors,[]);
  console.log('Passed live reference checks, platform and axis changes, statement removal and restoration, reloads and READ.md downloads.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
