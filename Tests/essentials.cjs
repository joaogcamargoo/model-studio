'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {modelPacks,presetProject,checkRules,modelRules,blockLibrary,blankProject,setBlocks,markdown,parseMarkdown,allTasks,matchesFor,applyRules,compareReturn,returnIssue}=require('../Source/build.cjs')();
// The curated ★ list lives in one place in the source.
const source=fs.readFileSync(path.join(__dirname,'../Source/rules.js'),'utf8');
const listed=source.match(/const essentialChecks=new Set\(\[([^\]]*)\]\)/);
assert(listed,'Curated essential checks are declared once in rules.js');
const curated=[...listed[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
assert(curated.length>=5&&curated.length<=15,'A short curated list');
assert.equal(new Set(curated).size,curated.length,'No repeated curated check');
const library=new Set([...checkRules,...modelRules].map(r=>r.id));
for(const id of curated)assert(library.has(id),id+' exists in the rule library');

// Small presets may star the three-statement proof and the cash tie together.
const cap=n=>Math.max(2,Math.ceil(n*0.15));
const reached=new Set();
const checksOf=p=>{const ids=new Set(matchesFor(p).map(r=>r.id));return allTasks(p).filter(t=>ids.has(t.id))};
const counts={};
for(const pack of modelPacks){
 const p=presetProject(pack.id),checks=checksOf(p),starred=checks.filter(t=>t.essential);
 for(const t of checks)assert.equal(t.essential,curated.includes(t.id),pack.id+' · '+t.id+' starred only when curated');
 assert(starred.length<=cap(checks.length),pack.id+' keeps starred checks a small minority ('+starred.length+'/'+checks.length+')');
 for(const t of starred)reached.add(t.id);
 for(const t of allTasks(p))if(t.kind==='Detail')assert(!t.essential,pack.id+' · '+t.id+' Detail tasks are not essential');
 counts[pack.id]=[allTasks(p).filter(t=>t.essential).length-starred.length,starred.length,checks.length];
}
for(const id of curated)assert(reached.has(id),id+' is starred in at least one preset');
assert(counts.dcf[1]>=5&&counts.dcf[1]<=15,'DCF stars between 5 and 15 checks');
assert(counts.three[1]>=1,'The three-statement proof stays essential');

// Canvas blocks: Detail tasks are never essential. The Full workflow library keeps its own flags.
for(const row of blockLibrary())if(!['val','fpa'].includes(row.group))for(const t of row.block.tasks){
 assert(t.kind!=='Detail'||!t.essential,row.key+' · '+t.id+' Detail task unstarred');
}

// A canvas selection stars the curated check as soon as its blocks are present.
const canvas=setBlocks(blankProject('fpa'),['MIs','MCf','MBs']);
const link=allTasks(canvas).find(t=>t.id==='R.CFILINK');
assert(link&&link.essential,'Selecting the three statements stars R.CFILINK');
assert(!allTasks(canvas).find(t=>t.id==='R.CFIEARNINGS').essential,'An overlapping reconciliation stays unstarred');
const cashOnly=setBlocks(blankProject('fpa'),['MCf','MBs']);
assert(allTasks(cashOnly).find(t=>t.id==='R.CFICASH').essential,'The cash tie is starred without the income statement');
assert(!allTasks(cashOnly).some(t=>t.id==='R.CFILINK'),'The three-statement proof needs all three statements');

// Briefs saved before the curated list wrote every check without ★. They still import,
// keep the stars written in the file and round-trip unchanged.
const unstarChecks=md=>md.replace(/^(- \[[ xX-]\] \*\*R\.[A-Za-z0-9.-]+\*\* )★ /gm,'$1');
for(const pack of modelPacks){
 const p=presetProject(pack.id);p.name=pack.id;
 const md=markdown(p),legacy=unstarChecks(md);
 assert.equal(markdown(parseMarkdown(md)),md,pack.id+' current brief round-trips');
 const q=parseMarkdown(legacy);
 assert.equal(markdown(q),legacy,pack.id+' legacy brief round-trips without new stars');
 assert(checksOf(q).every(t=>!t.essential),pack.id+' legacy checks keep the file’s flags');
 const blocks=allTasks(q).filter(t=>!t.id.startsWith('R.'));
 assert.deepEqual(blocks.map(t=>t.essential),allTasks(p).filter(t=>!t.id.startsWith('R.')).map(t=>t.essential),pack.id+' block stars unchanged');
 // Re-applying the rules after a scope change keeps the flags already recorded.
 applyRules(q);
 assert(checksOf(q).every(t=>!t.essential),pack.id+' rule refresh preserves imported flags');
}
// A fixed legacy fragment in the format used before this change.
const legacy=unstarChecks(markdown(Object.assign(presetProject('three'),{name:'Legacy'})));
assert.match(legacy,/^- \[ \] \*\*R\.CFILINK\*\* \[Validate\] Prove the integrated three-statement model$/m);
assert.match(markdown(Object.assign(presetProject('three'),{name:'Current'})),/^- \[ \] \*\*R\.CFILINK\*\* ★ \[Validate\] Prove the integrated three-statement model$/m);
// An agent's N/A on a ★ integrity check reopens it with its note. The owner decides in the app.
{
 const p=Object.assign(presetProject('dcf'),{projectId:'essential-waiver',revision:2});
 const issued=markdown(p),q=parseMarkdown(issued),task=id=>allTasks(q).find(t=>t.id===id);
 const starredBlock=allTasks(q).find(t=>t.essential&&!t.id.startsWith('R.')),plain=allTasks(q).find(t=>t.kind==='Validate'&&!t.essential);
 assert(task('R.CFILINK').essential&&starredBlock&&plain);
 for(const t of [task('R.CFILINK'),task('R.CFICASH'),starredBlock,plain])Object.assign(t,{status:'-',note:'Deferred until a later date.'});
 Object.assign(task('R.CFIPERIOD'),{status:'x',note:'Inputs!C3:H3 = FY2024 to FY2029 on every schedule. Expected and observed: same columns.'});
 const result=compareReturn(parseMarkdown(issued),markdown(q),issued);
 assert(result.ok,result.reason);
 const issues=Object.fromEntries(result.changes.map(c=>[c.id,returnIssue(c.from,c.to)]));
 assert.equal(Object.keys(issues).length,5);
 assert.match(issues['R.CFILINK'],/N\/A needs your approval/);
 assert.match(issues['R.CFICASH'],/N\/A needs your approval/);
 assert.equal(issues['R.CFIPERIOD'],'','evidence on a ★ check is accepted');
 assert.equal(issues[starredBlock.id],'','N/A on a starred block task is not covered by this rule');
 assert.equal(issues[plain.id],'','N/A on an unstarred check');
 // Once the owner has marked it N/A, a return that keeps N/A is accepted.
 const link=result.changes.find(c=>c.id==='R.CFILINK');
 assert.equal(returnIssue({...link.from,status:'-',note:'Owner: no statements in scope.'},link.to),'');
 // Missing evidence still comes first.
 assert.match(returnIssue(link.from,{...link.to,note:'n/a'}),/Reason required/);
}
console.log('Essential checks:',curated.length,'curated ·',Object.entries(counts).map(([id,[b,c,n]])=>id+' '+b+'+'+c+'/'+n).join(' · '));
