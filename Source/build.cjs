'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const write=(name,value)=>{
 const filename=path.join(root,name);
 fs.mkdirSync(path.dirname(filename),{recursive:true});
 fs.writeFileSync(filename,value);
};
const core=['workflows','specs','sources','source-checks','setup-checks','setup-interactions','setup-combinations','rules','engine','design-reference','reference-checks','reference-interactions','planning','analysis','combinations','interactions','fpa','valuation','models','blocks','evidence-scope','handoff','maestro','agent-guide','reviewer','delivery'];
const files=[...core,'portable','templates','source-ui','output-folder','project-ui','picker','folder','canvas','workbook-evidence','review','ui'];
const js=files.map(name=>read(name+'.js')).join('\n');
const css=['style0','style1','style2','style3','picker','sources','projects','folder','review'].map(name=>read(name+'.css')).join('\n');
function engine(){
 const engineScript=core.map(name=>read(name+'.js')).join('\n')+'\n'+read('templates.js').split('function templateItems')[0];
 return new Function(engineScript+'\nreturn {modelPacks,fpaSections,valuationApproaches,valuationIssues,presetProject,modelIndex,modelRules,checkRules,blockLibrary,blankProject,setBlocks,markdown,savedMarkdown,parseMarkdown,packDesign,unpackDesign,allTasks,copy,ordered,applyRules,matchesFor,validateRules,catalog,suggestModel,fresh,topological,branch,syncSelection,scopedTask,unscopedTask,scopeDirections,compareReturn,returnIssue,scopeBody,evidenceIssue,agentGuide,agentPrompt,maestroPlan}')();
}
module.exports=engine;
if(require.main===module){
 assert(!js.toLowerCase().includes('</script>'));
 new Function(js);
 const e=engine();
 const templateNames={capital:'Capital budgeting and DCF',liquidity:'Cash flow and working capital',three:'Three-statement model',intro:'Intro to 3-Statement Modeling',trend:'Trend Analysis',retail:'Small Retailer Financial Analysis',cash:'CFI Figure 06 - Cash flow and DCF'};
 for(const pack of e.modelPacks){
  const p=e.presetProject(pack.id);
  p.name=templateNames[pack.id]||pack.title;
  assert.equal(p.stages.length,pack.keys.length);
  assert.equal(e.ordered(p).length,0);
  const md=e.markdown(p);
  assert.equal(e.markdown(e.parseMarkdown(md)),md);
  const file=e.packDesign(p,p.name);
  assert.equal(e.markdown(e.unpackDesign(file)),md);
  write('Templates/'+p.name+'.modelstudio.json',file);
  write('Examples/'+p.name+'/READ.md',md);
  console.log(p.name,p.stages.length,'blocks',e.allTasks(p).length,'tasks',e.matchesFor(p).length,'checks');
 }
 write('Design reference checks.html',require('./reference-catalog.cjs')(e));
 write('ModelStudio.html',read('shell.html').replace('/*__BUNDLE__*/',()=>js).replace('/*__CSS__*/',()=>css));
}
