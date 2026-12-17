// Read only SpreadsheetML cells and their saved values. No formulas, macros or links run.
function evidenceAddress(text){
 const match=/^\$?([A-Z]{1,3})\$?([1-9][0-9]{0,6})$/i.exec(text);
 if(!match)return null;
 const letters=match[1].toUpperCase(),row=Number(match[2]);
 let col=0;
 for(const letter of letters)col=26*col+letter.charCodeAt(0)-64;
 return col<=16384&&row<=1048576?{col,row,key:letters+row}:null;
}
const evidenceNumber=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
async function readEvidenceWorkbook(file){
 const mb=1024*1024;
 const invalid=()=>{throw Error(modelText('Choose a readable, unencrypted Excel workbook (.xlsx or .xlsm).','Escolha uma pasta de trabalho do Excel legível e sem criptografia (.xlsx ou .xlsm).'))};
 const limit=()=>{throw Error(modelText('Workbook exceeds the local evidence check limits.','A planilha excede os limites da conferência local de evidências.'))};
 if(!file||!/\.xls[xm]$/i.test(file.name)||file.size<22)invalid();
 if(file.size>32*mb)limit();
 let data;
 try{data=new DataView(await file.arrayBuffer())}catch{invalid()}
 if(data.byteLength!==file.size)invalid();
 const u16=i=>data.getUint16(i,true),u32=i=>data.getUint32(i,true);
 const entries=new Map(),decode=bytes=>new TextDecoder('utf-8',{fatal:true}).decode(bytes);
 let end=data.byteLength-22,remaining=64*mb;
 while(end>=Math.max(0,data.byteLength-65557)&&u32(end)!==0x06054b50)end--;
 if(end<0||u32(end)!==0x06054b50||end+22+u16(end+20)!==data.byteLength||u32(end+4)||u16(end+8)!==u16(end+10))invalid();
 const start=u32(end+16);
 if(start+u32(end+12)!==end)invalid();
 if(u16(end+10)>8000)limit();
 let pos=start;
 for(let i=0;i<u16(end+10);i++){
  if(pos+46>end||u32(pos)!==0x02014b50)invalid();
  const len=u16(pos+28),next=pos+46+len+u16(pos+30)+u16(pos+32);
  if(next>end||len>1024)invalid();
  const name=decode(new Uint8Array(data.buffer,pos+46,len));
  if(entries.has(name))invalid();
  entries.set(name,pos);
  pos=next;
 }
 if(pos!==end)invalid();
 // Stream decompression with both declared and actual size limits, even for malformed archives.
 async function xml(name,root){
  const p=entries.get(name);
  if(p===undefined)invalid();
  const at=u32(p+42),method=u16(p+10),size=u32(p+20),expected=u32(p+24);
  if(expected>remaining)limit();
  remaining-=expected;
  if(at+30>start||u32(at)!==0x04034b50||u16(at+8)!==method||(u16(at+6)|u16(p+8))&1)invalid();
  const offset=at+30+u16(at+26)+u16(at+28);
  if(offset+size>start||decode(new Uint8Array(data.buffer,at+30,u16(at+26)))!==name)invalid();
  const packed=new Uint8Array(data.buffer,offset,size);
  let bytes=packed;
  if(method===8){
   if(typeof DecompressionStream==='undefined')invalid();
   const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
   bytes=new Uint8Array(expected);
   let read=0;
   while(true){
    const {value,done}=await stream.read();if(done)break;
    if(read+value.length>expected){await stream.cancel();invalid()}
    bytes.set(value,read);read+=value.length;
   }
   if(read!==expected)invalid();
  }else if(method!==0||size!==expected)invalid();
  const source=decode(bytes);
  if(/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(source))invalid();
  const doc=new DOMParser().parseFromString(source,'application/xml');
  if(doc.documentElement.localName!==root||doc.getElementsByTagNameNS('*','parsererror').length)invalid();
  return doc.documentElement;
 }
 const children=(node,key)=>Array.from(node.children).filter(child=>child.localName===key);
 const richText=node=>Array.from(node.children).map(child=>child.localName==='t'?child.textContent:child.localName==='r'?children(child,'t').map(t=>t.textContent).join(''):'').join('');
 const links=new Map(),sheets=new Map(),names=new Set(),shared=[];
 let sharedPath='',count=0;
 const rels=await xml('xl/_rels/workbook.xml.rels','Relationships');
 for(const rel of children(rels,'Relationship')){
  const type=rel.getAttribute('Type')||'',id=rel.getAttribute('Id');
  if(!/\/(worksheet|sharedStrings)$/.test(type))continue;
  const target=decodeURIComponent(rel.getAttribute('Target')||'');
  if(!id||links.has(id)||rel.getAttribute('TargetMode')==='External'||!target||/(?:^|\/)\.\.(?:\/|$)|[:\\?#]/.test(target))invalid();
  const path=target.startsWith('/')?target.slice(1):'xl/'+target.replace(/^\.\//,'');
  if(!path.startsWith('xl/'))invalid();
  if(type.endsWith('/sharedStrings'))sharedPath=path;
  else links.set(id,path);
 }
 if(sharedPath){
  const table=await xml(sharedPath,'sst');
  for(const entry of children(table,'si')){
   if(shared.length>=500000)limit();
   shared.push(richText(entry));
  }
 }
 function cellValue(cell){
  const type=cell.getAttribute('t')||'n',formula=children(cell,'f').length>0;
  const raw=children(cell,'v')[0]?.textContent??'';
  let value=null;
  if(type==='e')return {value,formula,error:raw||'#ERROR!'};
  if(type==='inlineStr'&&!formula){
   const inline=children(cell,'is')[0];
   if(inline)value=richText(inline);
  }else if(raw.trim()){
   if(type==='s'&&/^\d+$/.test(raw))value=shared[Number(raw)]??null;
   else if(type==='str'||type==='d')value=raw;
   else if(type==='b'&&/^[01]$/.test(raw))value=raw==='1';
   else if(type==='n'&&evidenceNumber.test(raw)&&Number.isFinite(Number(raw)))value=Number(raw);
  }
  return {value,formula};
 }
 const book=await xml('xl/workbook.xml','workbook');
 const list=children(book,'sheets')[0];
 if(!list)invalid();
 const tabs=children(list,'sheet');
 if(tabs.length>100)limit();
 for(const tab of tabs){
  const name=tab.getAttribute('name'),rid=Array.from(tab.attributes).find(a=>a.localName==='id')?.value;
  if(!name||names.has(name.toUpperCase()))invalid();
  names.add(name.toUpperCase());
  const target=links.get(rid);
  if(!target)continue; // Chart sheets have no cells.
  const sheet=await xml(target,'worksheet'),cells=new Map();
  const grid=children(sheet,'sheetData')[0];
  if(!grid)invalid();
  for(const row of children(grid,'row'))for(const cell of children(row,'c')){
   if(++count>500000)limit();
   const address=evidenceAddress(cell.getAttribute('r'));
   if(!address||cells.has(address.key))invalid();
   cells.set(address.key,cellValue(cell));
  }
  sheets.set(name,cells);
 }
 if(!sheets.size)invalid();
 return {name:file.name,sheets};
}

// Explicit sheet-qualified A1 references only. A simple "= 12.5%" after a single
// cell compares with the saved numeric result. Never infer facts from prose.
function checkWorkbookEvidence(note,workbook){
 const text=String(note||'').trim(),refs=[];
 const result=(status,reason)=>({status,reason,refs});
 const unknown=reason=>result('unverified',reason),fail=reason=>result('failed',reason);
 const tooLarge=modelText('Use a shorter note or cite fewer cells.','Use uma anotação menor ou cite menos células.');
 const syntax=modelText("Cite every cell or range with its sheet, for example 'Cash Flow'!B2:B5.","Cite a aba de cada célula ou intervalo, por exemplo 'Fluxo de Caixa'!B2:B5.");
 if(text.length>16384)return unknown(tooLarge);
 const pattern=/(?:'((?:[^'\r\n]|''){1,62})'|([\p{L}\p{M}\p{N}_.]{1,64}))!(\$?[a-z]{1,8}\$?\d{1,10})(?:[ \t]*:[ \t]*(\$?[a-z]{1,8}\$?\d{1,10}))?/giu;
 const matches=Array.from(text.matchAll(pattern));
 if(matches.length>128)return unknown(tooLarge);
 for(const m of matches)refs.push(m[0]);
 if(!matches.length)return unknown(syntax);
 if(!workbook?.sheets)return unknown(modelText('Choose the returned workbook to check these references.','Escolha a planilha devolvida para conferir as referências.'));
 // In prose FY2025 and Q1 2025 are common period labels. Standalone Q1,
 // absolute references, ranges and numeric claims must still name a sheet.
 const rest=text.replace(pattern,' ').replace(/(?<![$!])\b(?:Q[1-4][ \t]+(?:FY[ \t]*)?(?:19|20)\d\d|FY(?:19|20)\d\d(?:[ \t]+Q[1-4])?)\b(?!\s*(?:=|:\s*\$?[a-z]{1,3}\$?\d))/gi,' ');
 if(/![\w$#]|(?:^|[^\p{L}\p{N}_.])\$?[a-z]{1,3}\$?\d+(?![\p{L}\p{N}_])/iu.test(rest))return unknown(syntax);
 const sheets=new Map(Array.from(workbook.sheets,([name,cells])=>[name.toUpperCase(),cells]));
 const numeric=modelText('For a numeric check use one cell and a decimal value, such as Outputs!B4 = 123.45.','Para conferir um número, cite uma célula com valor decimal, como Outputs!B4 = 123.45.');
 let remaining=10000,claims=0,missingCache='';
 for(const m of matches){
  const [ref,quoted,plain,from,to]=m,name=plain||quoted.replace(/''/g,"'");
  const before=text.slice(0,m.index),after=text.slice(m.index+ref.length);
  if(/[\p{L}\p{M}\p{N}_$\]!'\[]$/u.test(before)||/[\[\]:]/.test(name)||/^[\p{L}\p{M}\p{N}_$!#]|^\s*:/u.test(after))return unknown(syntax);
  const a=evidenceAddress(from),b=to?evidenceAddress(to):a;
  if(!a||!b)return fail(ref+' · '+modelText('Address outside the worksheet.','Endereço fora dos limites da aba.'));
  const cells=sheets.get(name.toUpperCase());
  if(!cells)return fail(ref+' · '+modelText('Sheet not found.','Aba não encontrada.'));
  remaining-=(Math.abs(a.col-b.col)+1)*(Math.abs(a.row-b.row)+1);
  if(remaining<0)return unknown(tooLarge);
  let expected;
  if(/^\s*=/.test(after)){
   const claim=/^\s*=\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)([ \t]*%)?(?=$|\s|[.,;)](?=\s|$))/i.exec(after);
   if(to||!claim||/^\s*[+*/^%=<>-]/.test(after.slice(claim[0].length)))return unknown(numeric);
   expected=Number(claim[1])/(claim[2]?100:1);
   if(!Number.isFinite(expected))return unknown(numeric);
   claims++;
  }
  for(let col=Math.min(a.col,b.col);col<=Math.max(a.col,b.col);col++){
   let letters='';
   for(let c=col;c>0;c=Math.floor((c-1)/26))letters=String.fromCharCode(65+(c-1)%26)+letters;
   for(let row=Math.min(a.row,b.row);row<=Math.max(a.row,b.row);row++){
    const key=letters+row,cell=cells.get(key),prefix=name+'!'+key+' · ';
    if(cell?.error)return fail(prefix+modelText('Excel error.','Erro do Excel.'));
    const v=cell?.value;
    if(v==null||typeof v==='string'&&!v.trim()){
     if(cell?.formula){
      missingCache||=prefix+modelText('Formula has no saved result.','A fórmula não tem resultado salvo.');
      continue;
     }
     return fail(prefix+modelText('Cell missing or blank.','Célula ausente ou vazia.'));
    }
    if(expected!==undefined){
     if(typeof v!=='number'||!Number.isFinite(v))return fail(prefix+modelText('Expected a numeric cell.','A célula deve ser numérica.'));
     if(Math.abs(v-expected)>1e-14*Math.max(Math.abs(v),Math.abs(expected)))return fail(prefix+modelText('Saved value differs from the note.','O valor salvo difere da anotação.'));
    }
   }
  }
 }
 if(missingCache)return unknown(missingCache);
 return result('supported',claims?modelText('Cited cells and numeric claims match saved values.','Células citadas e valores informados conferem com os dados salvos.'):modelText('Cited cells contain saved values.','As células citadas contêm valores salvos.'));
}
