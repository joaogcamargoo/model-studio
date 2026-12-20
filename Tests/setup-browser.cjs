'use strict';
// Cross-check setup changes, live block selection and the downloaded Markdown in an isolated browser.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;
const both=['MTime','MRevenue'];
const defaults={orientation:'Undecided',method:'Undecided',platform:'Undecided',calculations:'Planning only'};
const chosen={...defaults,orientation:'Horizontal',method:'Bottom-up'};
const excel={...chosen,platform:'Excel',calculations:'Calculate and build'};

function checkScope(md,blocks,{orientation,method,platform,calculations}){
 assert.deepEqual([...md.matchAll(/^## ([\w-]+) · /gm)].map(m=>m[1]).sort(),[...blocks].sort());
 for(const [label,value] of [['Layout',orientation],['Forecast method',method],['Build in',platform],['Agent calculations',calculations]]){
  const header=md.split('\n').filter(line=>line.startsWith(label+': '));
  assert.deepEqual(header,value==='Undecided'?[]:[label+': '+value]);
 }
 if(calculations==='Planning only'){
  assert.match(md,/^- Do not calculate, recompute or fill numeric results\./m);
  assert.doesNotMatch(md,/Calculate and build|Calculate supported values/);
 }
 const horizontalBuild=orientation==='Horizontal'&&calculations==='Calculate and build'&&both.every(id=>blocks.includes(id));
 const shared=['Layout = Horizontal','Agent calculations = Calculate and build','Timeline & units','Revenue'];
 for(const [id,active,reason] of [
  ['R.SETHORIZTIME',orientation==='Horizontal'&&blocks.includes('MTime'),'Layout = Horizontal + Timeline & units'],
  ['R.SETBOTTOMREVENUE',method==='Bottom-up'&&blocks.includes('MRevenue'),'Forecast method = Bottom-up + Revenue'],
  ['R.SETXEXCELROLL',horizontalBuild&&platform==='Excel',['Build in = Excel',...shared]],
  ['R.SET7PHASE',horizontalBuild&&method==='Bottom-up',['Forecast method = Bottom-up',...shared]]
 ]){
  if(!active){
   assert(!md.includes(id),'Stale check '+id);
   continue;
  }
  const rows=md.split('\n'),matches=rows.filter(line=>line.includes('**'+id+'**'));
  assert.equal(matches.length,1,'Expected one '+id);
  const trigger=rows[rows.indexOf(matches[0])+1];
  if(Array.isArray(reason)){
   assert.match(trigger,/^  - Trigger: /);
   assert.deepEqual(trigger.slice('  - Trigger: '.length).split(' + ').sort(),reason.sort(),id+' trigger');
  }else assert.equal(trigger,'  - Trigger: '+reason);
 }
}

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,acceptDownloads:true,viewport:{width:1366,height:860}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(5000);
  const el=s=>page.locator(s);
  const click=(key,scope='#overlay')=>el(scope+' [data-a="'+key+'"]:visible').first().click();
  async function dismiss(action){
   await click(action);
   await el('#overlay .dialog').waitFor({state:'detached'});
  }
  async function saveAndReload(action){
   await dismiss(action);
   await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
   await page.reload();
   await el('#page .module').first().waitFor();
  }
  async function preview(blocks,settings){
   const pre=el('#scopeLive .pick-brief pre');
   if(!await pre.isVisible())await el('#scopeLive .pick-brief summary').click();
   await pre.waitFor();
   const md=await pre.textContent();
   checkScope(md,blocks,settings);
   return md;
  }
  async function download(md){
   await click('brief','#top');
   assert.equal(await el('#raw').textContent(),md,'Saved brief differs from the live preview');
   const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
   const chunks=[];
   for await(const part of await file.createReadStream())chunks.push(part);
   assert.equal(file.suggestedFilename(),'READ.md');
   assert.equal(Buffer.concat(chunks).toString('utf8'),md,'Downloaded READ.md differs from the live preview');
   await dismiss('close');
  }
  async function selectBlocks(blocks,settings){
   await click('blocks','#page');
   for(const id of both){
    await el('#findBlock').fill(id);
    await el('#blockList [data-block="'+id+'"]').setChecked(blocks.includes(id));
   }
   const md=await preview(blocks,settings);
   await saveAndReload('applyBlocks');
   await download(md);
  }
  async function changeSettings(previous,next){
   await click('profile','#top');
   for(const key of Object.keys(defaults)){
    const field=el('#'+key);
    assert.equal(await field.inputValue(),previous[key],key+' should survive reload');
    if(previous[key]!==next[key])await field.selectOption(next[key]);
   }
   const liveReasons=await el('#rulePreview .trigger small').allTextContents();
   await saveAndReload('saveProfile');
   await click('blocks','#page');
   const md=await preview(both,next);
   const savedReasons=[...md.matchAll(/^  - Trigger: (.+)$/gm)].map(m=>m[1]);
   assert.deepEqual(liveReasons.sort(),savedReasons.sort(),'Setup triggers should update before saving');
   await dismiss('close');
   await download(md);
  }

  await page.goto(url);
  await selectBlocks(both,defaults);
  await changeSettings(defaults,chosen);
  await changeSettings(chosen,excel);
  // Clearing the platform leaves the Bottom-up check. Clearing the method leaves the Excel check.
  for(const key of ['platform','method','orientation','calculations']){
   const without={...excel,[key]:defaults[key]};
   await changeSettings(excel,without);
   await changeSettings(without,excel);
  }
  for(const id of both){
   await selectBlocks([id],excel);
   await selectBlocks(both,excel);
  }
  await click('templates','#sidebar');await click('saveTemplate');
  await el('#templateName').fill('Excel timeline');await click('confirmTemplate');
  await el('#overlay [data-a^="useTemplate:"]').click();
  assert.equal(await el('#calculations').inputValue(),'Planning only');
  await el('#name').fill('Fresh timeline');await saveAndReload('create');
  const reset={...excel,calculations:'Planning only'};
  await click('blocks','#page');
  const fresh=await preview(both,reset);
  await dismiss('close');
  await download(fresh);
  const alternate={...defaults,orientation:'Vertical',method:'Top-down'};
  await changeSettings(reset,alternate);
  await changeSettings(alternate,defaults);
  await click('profile','#top');
  await el('#date').fill('2026-06-30');
  const reason='As of supplied + Timeline & units';
  assert((await el('#rulePreview .trigger small').allTextContents()).includes(reason));
  await el('#date').fill('   ');
  assert(!(await el('#rulePreview .trigger small').allTextContents()).includes(reason));
  await el('#date').fill('2026-06-30');
  await saveAndReload('saveProfile');
  await click('blocks','#page');
  const dated=await preview(both,defaults);
  assert(dated.includes('  - Trigger: '+reason+'\n'));
  await dismiss('close');
  await download(dated);
  // The receiving agent is optional. Its header lines and guide name follow the choice.
  await click('profile','#top');
  assert.deepEqual(await el('#agentChoices option').evaluateAll(list=>list.map(o=>o.value)),['Any agent','Claude Code','Codex','Gemini CLI','Cursor']);
  assert.equal(await el('#agent').getAttribute('placeholder'),'Any agent');
  await el('#agent').fill('Gemini CLI');
  assert.deepEqual(await el('#modelChoices option').evaluateAll(list=>list.map(o=>o.value)),['Claude Opus 5.5, maximum effort']);
  assert.equal(await el('#agentModel').getAttribute('list'),'modelChoices');
  await el('#agentModel').fill('Largest model, high effort');
  await saveAndReload('saveProfile');
  await click('profile','#top');
  assert.equal(await el('#agent').inputValue(),'Gemini CLI');
  assert.equal(await el('#agentModel').inputValue(),'Largest model, high effort');
  await dismiss('cancel');
  await click('brief','#top');
  const chosenAgent=await el('#raw').textContent();
  assert(chosenAgent.includes('\nAgent: Gemini CLI\nModel and effort: Largest model, high effort\n'));
  // A new agent choice changes the issued instructions, so only the revision differs as well.
  const unrevised=md=>md.replace(/^Export revision: \d+$/m,'');
  assert.equal(unrevised(chosenAgent.replace('Agent: Gemini CLI\nModel and effort: Largest model, high effort\n','')),unrevised(dated));
  const [guide]=await Promise.all([page.waitForEvent('download'),click('rules')]);
  assert.equal(guide.suggestedFilename(),'GEMINI.md');
  assert.match(await el('#prompt').textContent(),/ and GEMINI\.md if available/);
  await dismiss('close');
  await download(chosenAgent);
  await click('profile','#top');
  await el('#agent').fill('Any agent');
  await el('#agentModel').fill('');
  await saveAndReload('saveProfile');
  await click('brief','#top');
  assert.equal(unrevised(await el('#raw').textContent()),unrevised(dated));
  const [general]=await Promise.all([page.waitForEvent('download'),click('rules')]);
  assert.equal(general.suggestedFilename(),'AGENTS.md');
  await dismiss('close');
  assert.deepEqual(errors,[]);
  console.log('Passed setup triggers, independent Excel and Bottom-up conditions, template permission reset, reloads and READ.md downloads.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
