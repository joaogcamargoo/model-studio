'use strict';
// Temporary Chromium storage and an in-memory Projects folder. No user files are opened.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {blankProject,setBlocks,markdown,parseMarkdown,presetProject,allTasks}=require('../Source/build.cjs')();
const url=pathToFileURL(path.join(__dirname,'../ModelStudio.html')).href;
const prefix='ms-workbook-1:',lastKey='studio-last-v1';
function record(id,block,mtime){
 const p=setBlocks(blankProject('fpa','Test model '+id),[block]);
 p.context='Version A';
 return {id,mtime,text:markdown(p)};
}
const alpha=record('alpha','MTime',30),beta=record('beta','MRevenue',20),gamma=record('gamma','MInputs',10);
const fixtures=[alpha,beta,gamma];
const revised={...beta,text:beta.text.replace('Version A','Version B')};
assert.notEqual(revised.text,beta.text);
const title=r=>r.text.split('\n',1)[0].slice(2);

function installFolder(records){
 const files={},operations=[];
 window.testDisk={files,operations};
 const missing=()=>new DOMException('File missing','NotFoundError');
 function reject(path){operations.push({unexpected:path});throw Error('Unexpected access to '+path)}
 const folders=records.map(({id,text,mtime,writable})=>{
  files[id+'/READ.md']=text;
  files[id+'/Inputs.xlsx']='Workbook '+id;
  files[id+'/sources/READ.md']='Source notes '+id;
  return {kind:'directory',name:id,
   async getFileHandle(name,options){
    const path=id+'/'+name;
    if(name!=='READ.md'||options?.create)return reject(path);
    if(!Object.hasOwn(files,path))throw missing();
    return {kind:'file',name,
     async getFile(){
      if(!Object.hasOwn(files,path))throw missing();
      return new File([files[path]],name,{lastModified:mtime*1000});
     },
     async createWritable(){
      if(!writable)return reject(path);
      let next='';
      return {async write(chunk){next+=chunk},async close(){files[path]=next;operations.push({write:path})},async abort(){}};
     }
    };
   },
   async removeEntry(name,options){
    const path=id+'/'+name;
    operations.push({path,recursive:!!options?.recursive});
    if(!Object.hasOwn(files,path))throw missing();
    delete files[path];
   }
  };
 });
 window.showDirectoryPicker=async()=>({
  name:'Projects',kind:'directory',
  async *values(){yield* folders},
  async getDirectoryHandle(name,options){
   const folder=folders.find(f=>f.name===name);
   if(options?.create)return reject(name);
   if(!folder)throw missing();
   return folder;
  },
  async removeEntry(name){return reject(name)}
 });
}

async function linkedApproval(page){
 const model=Object.assign(presetProject('three'),{projectId:'linked-approval',revision:1});
 const issued=markdown(model),note='Deferred until a later date.';
 const task=(p,id)=>allTasks(p).find(t=>t.id===id);
 Object.assign(task(model,'R.CFILINK'),{status:'-',note});
 Object.assign(task(model,'MIs.1'),{status:'x',note:'Model!B6 = 500. Expected and observed 500.'});
 const returned=markdown(model),disk=()=>page.evaluate(()=>window.testDisk);
 const saved=()=>page.locator('#sync').filter({hasText:'Saved to disk'}).waitFor();
 async function relink(text){
  await page.reload();
  await page.evaluate(installFolder,[{id:'plan',text,mtime:1,writable:true}]);
  await page.locator('#sidebar [data-a="linkWorkspace"]').click();
  await page.locator('#overlay [data-a="openDir"]').click();
  await saved();
  await page.locator('#top [data-a="tab:tasks"]').click();
 }
 const waiver=page.locator('#page [data-a="skip:R.CFILINK"]');
 async function pending(){
  await page.locator('#page [data-check="MIs.1"]:checked').waitFor();
  assert.equal(await waiver.textContent(),'N/A','Agent cannot waive a starred check');
  assert.equal(await page.locator('#page [data-note="R.CFILINK"]').inputValue(),note);
  await saved();
  const {files,operations}=await disk();
  assert.deepEqual(operations,[],'Reading a return must not rewrite the linked file');
  assert.equal(files['plan/READ.md'],returned);
 }
 await relink(issued);
 await page.evaluate(text=>{
  window.testDisk.files['plan/READ.md']=text;
  window.dispatchEvent(new Event('focus'));
 },returned);
 await pending();
 await relink(returned);await pending();
 // The owner can confirm the exclusion locally, even though the file already has N/A.
 await waiver.click();await saved();
 const approved=await disk();
 assert.equal(task(parseMarkdown(approved.files['plan/READ.md']),'R.CFILINK').status,'-');
 await relink(approved.files['plan/READ.md']);
 assert.equal(await waiver.textContent(),'N/A · restore','Owner decision survives relinking');
 await relink(returned.replace('Export revision: 1','Export revision: 2'));
 assert.equal(await waiver.textContent(),'N/A','A new revision requires its own approval');
 await relink(returned.replace('linked-approval','different-project'));
 assert.equal(await waiver.textContent(),'N/A','A new project in the same folder cannot inherit approval');
}

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true,viewport:{width:1366,height:860}});
  const errors=[];
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(e.message));
  const seed=await page.addInitScript(({records,prefix,lastKey})=>{
   if(location.protocol!=='file:')return;
   for(const r of records)localStorage.setItem(prefix+r.id,JSON.stringify(r));
   localStorage.setItem(lastKey,records[0].id);
  },{records:fixtures,prefix,lastKey});
  const stored=()=>page.evaluate(({prefix,lastKey})=>({
   current:localStorage.getItem(lastKey),
   records:Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort().map(k=>JSON.parse(localStorage.getItem(k)))
  }),{prefix,lastKey});
  const el=s=>page.locator(s);
  const projects=el('#sidebar [data-a="projects"]');
  const rows=el('#overlay .project-row');
  const row=r=>rows.filter({hasText:title(r)});
  const layer=el('.confirm-layer');
  const disk=()=>page.evaluate(()=>window.testDisk);
  async function active(r){
   await projects.locator('strong').filter({hasText:title(r)}).waitFor();
   assert.equal(await projects.locator('strong').textContent(),title(r));
   const ids=await el('#page .module').evaluateAll(nodes=>nodes.map(n=>n.dataset.id));
   assert.deepEqual(ids,parseMarkdown(r.text).stages.map(s=>s.id));
  }
  async function listed(records){
   await page.waitForFunction(n=>document.querySelectorAll('#overlay .project-row').length===n,records.length);
   for(const r of records){
    const entry=row(r);
    const open=await entry.locator('[data-a^="open:"]').getAttribute('data-a');
    assert.match(open,/^open:\d+$/);
    assert(await entry.locator('[data-a="deleteProject:'+open.slice(5)+'"]').isVisible(),r.id);
   }
  }
  async function request(r){
   await row(r).locator('[data-a^="deleteProject:"]').click();
   await layer.locator('[role="alertdialog"]').waitFor();
  }
  async function respond(yes){
   await layer.locator('[data-c="'+Number(yes)+'"]').click();
   await layer.waitFor({state:'detached'});
  }
  async function remove(r){
   await request(r);await respond(true);
   await row(r).waitFor({state:'detached'});
  }

  await page.goto(url);
  // Reload only the app's saved state, even if file: session storage is reset.
  await seed.dispose();
  await active(alpha);
  await projects.click();await listed(fixtures);
  await request(beta);await respond(false);
  assert.deepEqual(await stored(),{current:alpha.id,records:fixtures});
  await listed(fixtures);
  // Keep the name, byte count and timestamp unchanged to force a content comparison.
  await request(beta);
  await page.evaluate(({key,r})=>localStorage.setItem(key,JSON.stringify(r)),{key:prefix+beta.id,r:revised});
  await respond(true);
  await el('#problem').filter({hasText:'changed'}).waitFor();
  assert.deepEqual(await stored(),{current:alpha.id,records:[alpha,revised,gamma]});
  await page.reload();
  assert.deepEqual(await stored(),{current:alpha.id,records:[alpha,revised,gamma]},'Reload must not restore the fixtures');
  await active(alpha);
  await projects.click();await listed(fixtures);
  await remove(revised);await listed([alpha,gamma]);await active(alpha);
  assert.deepEqual(await stored(),{current:alpha.id,records:[alpha,gamma]});
  await remove(alpha);await listed([gamma]);await active(gamma);
  assert.deepEqual(await stored(),{current:gamma.id,records:[gamma]});
  await page.reload();
  assert.deepEqual(await stored(),{current:gamma.id,records:[gamma]},'Reload must not restore the fixtures');
  await active(gamma);
  await projects.click();await listed([gamma]);
  await remove(gamma);
  const blank=await stored();
  assert.equal(blank.records.length,1);
  const [replacement]=blank.records;
  assert.equal(blank.current,replacement.id);
  assert(!fixtures.some(r=>r.id===replacement.id));
  const fresh=parseMarkdown(replacement.text);
  assert(fresh.blank&&!fresh.stages.length&&!fresh.context,'Last deletion must leave a saved blank canvas');
  await listed([replacement]);await active(replacement);
  await page.reload();await active(replacement);
  assert.deepEqual(await stored(),blank);

  await page.evaluate(installFolder,[alpha,beta]);
  await el('#sidebar [data-a="linkWorkspace"]').click();
  await el('#overlay [data-a="openDir"]').click();
  await active(alpha);await projects.click();await listed([alpha,beta]);
  const expected=await disk();
  assert.deepEqual(expected.operations,[]);
  await request(beta);
  expected.files['beta/READ.md']=revised.text;
  await page.evaluate(text=>{window.testDisk.files['beta/READ.md']=text},revised.text);
  await respond(true);
  await el('#problem').filter({hasText:'changed'}).waitFor();
  assert.deepEqual(await disk(),expected,'An external edit must prevent deletion');
  if(await rows.count())await page.keyboard.press('Escape');
  await projects.click();await listed([alpha,revised]);
  await remove(alpha);await listed([revised]);await active(revised);
  delete expected.files['alpha/READ.md'];
  expected.operations.push({path:'alpha/READ.md',recursive:false});
  assert.deepEqual(await disk(),expected,'Only the selected READ.md may be removed');
  assert.deepEqual((await stored()).records,blank.records,'Linked deletion changed browser projects');
  await linkedApproval(page);
  assert.deepEqual(errors,[]);
  console.log('Project deletion, linked progress sync and owner approval for starred checks passed.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
