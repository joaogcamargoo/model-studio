'use strict';
// Synthetic OOXML, injected in a clean offline page. No user workbooks or servers.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{deflateRawSync,crc32}=require('node:zlib');

function zip(parts){
 const files=[],index=[];
 let offset=0;
 for(const [name,text] of Object.entries(parts)){
  const body=Buffer.from(text),file=Buffer.from(name),method=files.length?8:0;
  const bytes=method?deflateRawSync(body):body;
  const local=Buffer.alloc(30),entry=Buffer.alloc(46);
  local.writeUInt32LE(0x04034b50);local.writeUInt16LE(20,4);local.writeUInt16LE(method,8);
  local.writeUInt32LE(crc32(body),14);local.writeUInt32LE(bytes.length,18);
  local.writeUInt32LE(body.length,22);local.writeUInt16LE(file.length,26);
  entry.writeUInt32LE(0x02014b50);entry.writeUInt16LE(20,4);local.copy(entry,6,4,30);
  entry.writeUInt32LE(offset,42);index.push(entry,file);files.push(local,file,bytes);
  offset+=local.length+file.length+bytes.length;
 }
 const directory=Buffer.concat(index),end=Buffer.alloc(22);
 end.writeUInt32LE(0x06054b50);end.writeUInt16LE(index.length/2,8);end.writeUInt16LE(index.length/2,10);
 end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);
 return Buffer.concat([...files,directory,end]);
}
const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const parts={
 'xl/workbook.xml':`<workbook xmlns="${ns}" xmlns:r="${rel}"><sheets>
  <sheet name="Cash Flow" sheetId="1" r:id="rId7"/><sheet name="Inputs" sheetId="2" r:id="rId2"/>
  <sheet name="D'Água" sheetId="3" r:id="rId4"/>
 </sheets></workbook>`,
 'xl/_rels/workbook.xml.rels':`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId7" Type="${rel}/worksheet" Target="/xl/worksheets/sheet5.xml"/>
  <Relationship Id="rId4" Type="${rel}/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId2" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId8" Type="${rel}/sharedStrings" Target="sharedStrings.xml"/>
  <Relationship Id="rId9" Type="${rel}/externalLink" TargetMode="External" Target="https://example.invalid/"/>
 </Relationships>`,
 'xl/sharedStrings.xml':`<sst xmlns="${ns}"><si><r><t>Actual</t></r><r><t>s</t></r></si><si><t> </t></si></sst>`,
 'xl/worksheets/sheet1.xml':`<worksheet xmlns="${ns}"><sheetData>
  <row r="1"><c r="A1"><v>0</v></c><c r="B1" t="b"><v>0</v></c><c r="C1" t="e"><f>1/0</f><v>#DIV/0!</v></c></row>
  <row r="2"><c r="A2" t="s"><v>0</v></c><c r="B2"><f>3*5%</f><v>0.15</v></c><c r="C2"><f>1+2</f></c></row>
  <row r="3"><c r="A3" t="s"><v>1</v></c><c r="B3" t="inlineStr"><is><t>Budget</t></is></c><c r="C3"/></row>
  <row r="1048576"><c r="XFD1048576"><v>5</v></c></row>
 </sheetData></worksheet>`,
 'xl/worksheets/sheet5.xml':`<worksheet xmlns="${ns}"><sheetData><row r="1"><c r="B1"><v>-123.45</v></c></row></sheetData></worksheet>`,
 'xl/worksheets/sheet3.xml':`<worksheet xmlns="${ns}"><sheetData><row r="3"><c r="B3"><v>50</v></c></row></sheetData></worksheet>`
};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const page=await browser.newPage({offline:true});
  const requests=[];
  page.on('request',req=>requests.push(req.url()));
  await page.evaluate(()=>{window.modelText=(en,pt)=>window.portuguese?pt:en});
  await page.addScriptTag({path:path.resolve(__dirname,'../Source/workbook-evidence.js')});
  const open=(bytes,name='Example.xlsx')=>page.evaluate(async({bytes,name})=>{
   const file=new File([Uint8Array.from(bytes)],name);
   const book=await readEvidenceWorkbook(file);
   window.testBook=book;
   return [book.name,...book.sheets.keys(),book.sheets.get('Inputs').get('A2').value,book.sheets.get('Inputs').get('B3').value];
  },{bytes:Array.from(bytes),name});
  assert.deepEqual(await open(zip(parts)),['Example.xlsx','Cash Flow','Inputs',"D'Água",'Actuals','Budget']);
  const cases={
   supported:["Checked 'Cash Flow'!$B$1 = -123.45 and inputs!B2 = 15%.","'D''Água'!B3 = 5E1",'Inputs!$A$1:$B$2','Inputs!A1 = 0; Inputs!B1','Inputs!XFD1048576 = 5','Inputs!B3',
    'FY2025: Inputs!B2 = 15%', 'Q1 2025 results at Inputs!B2','Inputs!A2 for Q3 FY2025'],
   failed:['Missing!A1','Inputs!$XFE$1','Inputs!A1048577','Inputs!A0','Inputs!C1','Inputs!A3','Inputs!C3','Inputs!B2 = 0','Inputs!A2 = 1','Inputs!B2:D2','Inputs!A1:B3','Inputs!A1 = 0 and Missing!A1','Inputs!B2 = 15'],
   unverified:['','Signed off','B2','Inputs!B2 and C3','Inputs!C2','Inputs!A1 and Inputs!C2','Inputs!A1:XFD1048576','[Other.xlsx]Inputs!A1','Inputs!A1 and Inputs!B:B','Inputs!A1:B','Inputs!A1 = 1+1','Inputs!A1 = 0,42','Inputs!A1 = text','Inputs!A1:B2 = 0','Inputs!A1#','Inputs!A1 '.repeat(150),
    'D71:D87','Inputs!B2 and D71:D87','Inputs!B2 and Q1','Inputs!B2 and FY2025 = 1','Inputs!B2 and $FY2025','Inputs!B2 and FY2025:FY2026']
  };
  for(const [status,notes] of Object.entries(cases)){
   const results=await page.evaluate(notes=>notes.map(note=>checkWorkbookEvidence(note,window.testBook)),notes);
   results.forEach((r,i)=>{assert.equal(r.status,status,notes[i]+' · '+r.reason);assert(r.reason&&Array.isArray(r.refs))});
  }
  const missing=await page.evaluate(()=>checkWorkbookEvidence("Inputs!B2, 'Cash Flow'!$B$1",null));
  assert.match(await page.evaluate(()=>checkWorkbookEvidence('D71:D87',window.testBook).reason),/sheet.*'Cash Flow'!B2:B5/);
  assert.equal(missing.status,'unverified');assert.deepEqual(missing.refs,['Inputs!B2',"'Cash Flow'!$B$1"]);
  await page.evaluate(()=>{window.portuguese=true});
  assert.match(await page.evaluate(()=>checkWorkbookEvidence('Inputs!A3',window.testBook).reason),/vazia/);
  assert.equal((await open(zip(parts),'Test.xlsm'))[0],'Test.xlsm');
  await assert.rejects(open(zip(parts),'Test.xls'));
  await assert.rejects(open(Buffer.from('not a workbook')));
  await assert.rejects(open(zip({...parts,'xl/workbook.xml':'<!DOCTYPE workbook><workbook/>'})));
  await assert.rejects(open(zip({...parts,'xl/worksheets/sheet1.xml':'<worksheet>'})));
  const oversized=zip(parts);
  oversized.writeUInt32LE(65*1024*1024,oversized.readUInt32LE(oversized.length-6)+24);
  await assert.rejects(open(oversized));
  assert.deepEqual(requests,[]);
  // Exercise the same checks through the shipped offline app, including scope changes.
  page.setDefaultTimeout(7000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(require('node:url').pathToFileURL(path.resolve(__dirname,'../ModelStudio.html')).href);
  const el=s=>page.locator(s),click=a=>el('[data-a="'+a+'"]:visible').first().click();
  await click('blocks');
  await el('#pickPresets [data-collection=val] [data-pack=dcf]').click();
  await click('applyBlocks');
  await click('profile');
  await el('#evidenceScope').selectOption('Public disclosures');
  assert.match(await el('#sourcePreview').textContent(),/Evidence scope: Public disclosures/);
  await click('saveProfile');
  await page.waitForFunction(()=>document.querySelector('#sync')?.textContent.includes('Saved in browser'));
  await page.reload();await click('brief');
  const raw=await el('#raw').textContent();
  assert.match(raw,/Reconcile reported capex to investing cash/);
  assert.doesNotMatch(raw,/Follow an invoice through capitalization/);
  const notes=['Inputs!B2 = 15%','Inputs!B2 = 20%','Missing!A1','Inputs!C2','Inputs!C1','Issuer filing, note 14, page 55.',''];
  let j=0;
  const returned=raw.replace(/^- \[ \] \*\*[^\n]+\n(?:  - Trigger:[^\n]*\n)?  - Check:[^\n]*\n  - Note:$/gm,
   block=>j<notes.length?block.replace('- [ ]','- [x]')+' '+notes[j++]:block);
  assert.equal(j,notes.length);
  // An agent cannot mark a ★ integrity check N/A.
  const waived=returned.replace(/^- \[ \] (\*\*R\.CFILINK\*\*[^\n]*\n(?:  - Trigger:[^\n]*\n)?  - Check:[^\n]*\n  - Note:)$/m,'- [-] $1 Deferred until a later date.');
  assert.notEqual(waived,returned);
  await el('#returnedBrief').setInputFiles({name:'READ.md',mimeType:'text/markdown',buffer:Buffer.from(waived)});
  await el('#returnReview').getByText('★ check: N/A needs your approval').waitFor({state:'attached'});
  assert.match(await el('#returnReview .review-error:visible').first().textContent(),/^2 tasks will reopen .*N\/A on a ★ check\.$/);
  await el('[data-a="applyReturn"]').click();
  const applied=await el('#raw').textContent();
  assert.equal(applied.match(/^- \[x\]/gm).length,6,'Missing note reopens');
  assert.match(applied,/^- \[ \] \*\*R\.CFILINK\*\*[^\n]*\n(?:  - Trigger:[^\n]*\n)?  - Check:[^\n]*\n  - Note: Deferred until a later date\.$/m,'N/A on a ★ check reopens with its note');
  await el('#reviewWorkbookFile').setInputFiles({name:'Trial.xlsx',mimeType:'application/octet-stream',buffer:zip(parts)});
  await el('.review-file').waitFor();
  assert.equal(await el('.review-group.supported li').count(),1);
  assert.equal(await el('.review-group.failed li').count(),3);
  assert.equal(await el('.review-group.unverified li').count(),1);
  assert.equal(await el('.review-group.failed input').count(),0);
  assert.equal(await el('#verifiedCount').textContent(),'0 / 6');
  await el('.review-group.supported summary').click();
  await el('.review-group.supported input').check();
  assert.equal(await el('#verifiedCount').textContent(),'1 / 6');
  if(process.argv[2])await el('.review-panel').screenshot({path:path.resolve(process.argv[2],'review.png')});
  await click('close');await click('profile');
  assert.equal(await el('#evidenceScope').inputValue(),'Public disclosures');
  await el('#evidenceScope').selectOption('Internal records');
  await click('saveProfile');await click('brief');
  assert.match(await el('#raw').textContent(),/Follow an invoice through capitalization/);
  assert.equal(await el('.review-file').count(),0);
  assert.equal(await el('#verifiedCount').textContent(),'0 / 6');
  assert.deepEqual(errors,[]);
  console.log('Passed offline Excel evidence checks for saved values, ranges, claims, errors, unsupported citations and malformed workbooks.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
