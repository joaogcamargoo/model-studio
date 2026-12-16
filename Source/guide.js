const [q,aspect,size,setting,block]=document.querySelectorAll('.tools input,.tools select');
const list=Array.from(document.querySelectorAll('tbody tr'),row=>({row,text:row.innerText.toLowerCase().replace(/\s+/g,' ')}));
const has=(values,v)=>!v||values.split(' ').includes(v);
function update(){
 const terms=q.value.toLowerCase().trim().split(/\s+/);
 let count=0;
 for(const {row,text} of list){
  const d=row.dataset;
  row.hidden=!((aspect.value==='general'?d.n==='0':has(d.scope,aspect.value))&&(!size.value||size.value===d.n)&&has(d.fields,setting.value)&&has(d.block,block.value)&&terms.every(t=>text.includes(t)));
  if(!row.hidden)count++;
 }
 document.querySelector('output').textContent=count+' of '+list.length+' checks';
 document.getElementById('empty').hidden=!!count;
}
document.querySelector('.tools').addEventListener('input',update);
document.querySelector('button').addEventListener('click',()=>{for(const control of [q,aspect,size,setting,block])control.value='';update();q.focus()});
update();
