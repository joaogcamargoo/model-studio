'use strict';
// The receiving agent and its model are optional user choices. Unset, every brief stays as issued before.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const e=require('../Source/build.cjs')();
const {presetProject,blankProject,applyRules,markdown,parseMarkdown,packDesign,unpackDesign,agentPrompt,compareReturn}=e;
const root=path.join(__dirname,'..');
const vendor=/claude|opus|sonnet|haiku|gpt|openai|gemini|codex|cursor|anthropic/i;
const roundTrip=p=>{const md=markdown(p);assert.equal(markdown(parseMarkdown(md)),md);return md};
const header=md=>md.split('\n').filter(l=>/^(?:Agent|Model and effort): /.test(l));

// Committed briefs and design files predate the fields. They import unchanged and gain none.
for(const entry of fs.readdirSync(path.join(root,'Examples'),{withFileTypes:true})){
 if(!entry.isDirectory())continue;
 const name=entry.name;
 const md=fs.readFileSync(path.join(root,'Examples',name,'READ.md'),'utf8');
 const p=parseMarkdown(md);
 assert(!p.agent&&!p.agentModel,name);
 assert.equal(markdown(p),md,name);
}
for(const name of fs.readdirSync(path.join(root,'Templates')).filter(f=>f.endsWith('.modelstudio.json'))){
 const raw=fs.readFileSync(path.join(root,'Templates',name),'utf8');
 const p=unpackDesign(raw);
 assert(!p.agent&&!p.agentModel,name);
 assert.equal(packDesign(p,p.name),raw,name);
}

for(const make of [()=>presetProject('three'),()=>blankProject('val','Blank choice'),()=>e.fresh('fpa','Full choice')]){
 const plain=make(),md=roundTrip(plain);
 assert.deepEqual(header(md),[]);
 for(const [agent,agentModel,lines] of [
  ['Codex','',['Agent: Codex']],
  ['','largest model, high effort',['Model and effort: largest model, high effort']],
  ['Example Agent 2','small model, low effort',['Agent: Example Agent 2','Model and effort: small model, low effort']]
 ]){
  const p=Object.assign(make(),{agent,agentModel});
  const out=roundTrip(p);
  assert.deepEqual(header(out),lines);
  const q=parseMarkdown(out);
  assert.equal(q.agent||'',agent);assert.equal(q.agentModel||'',agentModel);
  // Only the new header lines differ from the default brief.
  assert.equal(out.split('\n').filter(l=>!lines.includes(l)).join('\n'),md);
  // Templates keep the choice, like the other setup fields.
  assert.deepEqual(header(markdown(unpackDesign(packDesign(p,p.name)))),lines);
  assert.equal(e.branch(p,'Clean copy',true).agentModel,agentModel);
 }
}

// The guide file and prompt follow the chosen agent.
for(const [agent,file] of [['','AGENTS.md'],['Claude Code','CLAUDE.md'],['claude code','CLAUDE.md'],['Gemini CLI','GEMINI.md'],['Codex','AGENTS.md'],['Cursor','AGENTS.md'],['Example Agent','AGENTS.md']]){
 const p=Object.assign(presetProject('three'),{agent});
 assert(agentPrompt(p,'READ.md').startsWith('Read READ.md and '+file+' if available. '),agent);
}

// Maestro names no vendor or model unless the user typed one.
const build={calculations:'Calculate and build',maestro:true,platform:'Excel',projectId:'agent-choice',revision:2};
const maestro=settings=>{const p=Object.assign(presetProject('three'),build,settings);applyRules(p);return p};
const section=md=>md.slice(md.indexOf('### Maestro waterfall'),md.indexOf('<!-- End Maestro -->'));
const plain=maestro({}),plainMd=roundTrip(plain);
assert.doesNotMatch(section(plainMd),vendor);
assert.doesNotMatch(plainMd,vendor);
assert.match(section(plainMd),/No model or effort is named\. Before each domain specialist starts, pin and verify this session’s own model and effort, and record them\. Never silently substitute a model or lower effort\./);
const pinned=maestro({agent:'Example Agent',agentModel:'largest model, high effort.'}),pinnedMd=roundTrip(pinned);
assert.match(section(pinnedMd),/pin and verify the model and effort named in the header: largest model, high effort\. Never silently substitute a model or lower effort\./);
assert.doesNotMatch(section(pinnedMd),/No model or effort is named/);
assert.throws(()=>parseMarkdown(pinnedMd.replace('Model and effort: largest model, high effort.','Model and effort: small model, low effort')),/Maestro instructions do not match/);

// A brief issued with the retired sentence still imports and is regenerated with the new one.
const retired='- Verify that the session supports delegation. Pin and verify the required model and effort for each domain specialist before it starts. Where the workspace requires '+['Claude','Opus','5.5'].join(' ')+' at maximum effort, enforce both. Never silently substitute a model or lower effort.';
// Briefs that carried it also carried the CFI page reference line of the same release.
const retiredReference='- Follow the CFI Financial Modeling Guidelines, pp. 9–15, 30–44, 58–71 and 81–87, and the glossary definitions of inputs, schedule sections and roll-forwards.';
const lineOf=(md,start)=>md.split('\n').find(l=>l.startsWith(start));
const current=lineOf(plainMd,'- Verify that the session supports delegation.'),reference=lineOf(plainMd,'- Apply these modeling principles');
assert(current&&reference);
const legacy=plainMd.replace(current,()=>retired).replace(reference,()=>retiredReference);
assert.notEqual(legacy,plainMd);
assert.equal(markdown(parseMarkdown(legacy)),plainMd);
const returned=legacy.replace('  - Note:','  - Note: Verified on a test copy');
const result=compareReturn(plain,returned,legacy);
assert(result.ok&&result.changes.length===1,result.reason);
// Only that release's lines together: the retired sentence beside the new reference was never issued.
const mixed=plainMd.replace(current,()=>retired);
assert(!compareReturn(plain,mixed.replace('  - Note:','  - Note: Verified on a test copy'),mixed).ok);
// The retired sentence is no longer accepted alongside a named model, or when edited.
assert.throws(()=>parseMarkdown(pinnedMd.replace(pinnedMd.split('\n').find(l=>l.startsWith('- Verify that the session supports delegation.')),retired)),/Maestro instructions do not match/);
assert.throws(()=>parseMarkdown(legacy.replace('at maximum effort','at any effort')),/Maestro instructions do not match/);
console.log('Agent choice: default briefs and design files unchanged, header round trips, guide names, Maestro wording and retired briefs passed.');
