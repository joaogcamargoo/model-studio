// The HTML describes a run. Only the receiving session can launch workers,
// verify their outputs and advance the waterfall.
const maestroHeader='Agent mode: Maestro';
const maestroHeading='### Maestro waterfall';
const maestroEnd='<!-- End Maestro -->';
const maestroEnabled=p=>p.maestro===true&&p.calculations==='Calculate and build';

const maestroRules=[
 '- You are the Maestro. Confirm the authorized output, access, sources, platform and calculation tools before dispatch. Agree on one code environment, layout, date axis, units, currency, case, version and editable assumption map. Keep sources read-only. Review code before running it in a working copy.',
 '- If specialists are unavailable or their settings cannot be verified, explain the affected work and ask permission to continue as a single agent. Wait for an explicit yes. Otherwise keep it paused. Preserve current verified results and report who actually did each block. Queue ready work when capacity is temporarily full.',
 '- Assign one specialist per distinct selected block, even across presets. Only independent, ready blocks may run in parallel. Start a dependent specialist only after EVERY prerequisite specialist finishes and you verify its required outputs, even for a cell address. Never treat a checkmark, saved value or planned step as proof.',
 '- Send the block section with its task IDs, relevant trigger conditions, approved settings, shared assumptions, evidence and verified input ranges and values. Keep common instructions stable. Include all checks involving that block, wherever filed. Request missing evidence. Do not add unselected schedules.',
 '- Each specialist returns executable code for its section, a map of inputs and outputs, formula locations and concise test evidence by task ID. Keep detailed logs available. Only the Maestro writes the integrated workbook and returned checklist. Review, merge and recalculate each block before releasing its dependents.',
 '- Link formulas to the verified source cells. Match period, scenario, revision, currency, units, sign and scale. Test against an independent expectation. Use the approved policy for circular calculations or ask the user. If a link, input or live test is unavailable, block affected work and continue independent work.',
 '- Own the checks spanning blocks. Run them when all participants are available. If a required value changes, invalidate affected results, recompute and retest every dependent block. Recheck the final workbook after changing and restoring an editable assumption on a test copy. Reopen the saved result and verify the baseline.',
 '- On failure, send the owning specialist the first failing period, cells, formula, expected and observed results. Allow two correction attempts for the same error, resuming that specialist when possible. The original failure is not an attempt. Reintegrate and retest each repair. After two failed corrections, repair it yourself and retest. If still unresolved, ask the user and keep the affected work open.',
 '- Ask immediately when a financial assumption, conflicting evidence or change of method needs judgment. Preserve the original failure, each correction and retest under the same task ID. Keep one checklist with the issued scope, IDs and order. Never mark unverified work complete. Preserve the independent review handoff.'
];
// Name no vendor or model. Print the user's choice from the header, if any.
const maestroDelegation=p=>{
 const named=flat(p.agentModel).replace(/[.\s]+$/,'');
 return '- Verify that the session supports delegation. '+(named?'Before each domain specialist starts, pin and verify the model and effort named in the header: '+named+'.':'No model or effort is named. Before each domain specialist starts, pin and verify this session’s own model and effort, and record them.')+' Never silently substitute a model or lower effort.';
};
// Briefs issued before the Model and effort field carried this exact line.
const retiredDelegation='- Verify that the session supports delegation. Pin and verify the required model and effort for each domain specialist before it starts. Where the workspace requires Claude Opus 5.5 at maximum effort, enforce both. Never silently substitute a model or lower effort.';
function maestroIssued(p,matches,waterfall){
 const current=maestroLines(p,matches).filter(Boolean),issued=waterfall.join('\n');
 return issued===current.join('\n')||!flat(p.agentModel)&&issued===current.map(l=>l===maestroDelegation(p)?retiredDelegation:l).join('\n');
}

// A removed input can disappear from both the canvas and the stage. Recover
// requirements from a selected preset without adding any blocks or owners.
function maestroGaps(p,byId){
 const gaps=disconnectedInputs(p);
 function requireInput(to,from){
  if(byId.has(to)&&!byId.get(to).inputs.includes(from)&&!gaps.some(g=>g.to===to&&g.from===from))gaps.push({from,to});
 }
 const prefix=p.wf==='val'?'V':'F';
 for(const [i,inputs] of sequence[p.wf].entries()){
  for(const n of inputs)if(!p.blank||byId.has(prefix+n))requireInput(prefix+(i+1),prefix+n);
 }
 function requireGroup(ids){
  for(const to of ids)if(byId.has(to)){
   for(const from of modelIndex.get(to)?.block.inputs||[])if(ids.includes(from))requireInput(to,from);
  }
 }
 for(const id of p.owners?.presets||[]){
  const pack=selectionPacks.get(id);
  if(pack)requireGroup(pack.keys.map(k=>k==='dcf'?'Bdcf':k));
 }
 // Legacy projects have no preset metadata. Recognize a calculation chain
 // by its related stages, without assuming that a single block is a preset.
 for(const chain of Object.values(valuationChains)){
  if(chain.filter(id=>byId.has(id)).length>=chain.length-1)requireGroup(chain);
 }
 requireInput('MPlanCycle','MForecast');
 return gaps;
}

// Check partners provide context, not additional scheduling edges. For
// example, reconciling closing cash must not make Cash Flow wait for the BS.
function maestroPlan(p,matches=matchesFor(p)){
 if(!maestroEnabled(p)||blockedWorkbook(p)||!allTasks(p).length)return [];
 const graph={stages:p.stages.slice()};
 topological(graph);
 const byId=new Map(p.stages.map(s=>[s.id,s]));
 const partners=new Map(p.stages.map(s=>[s.id,new Set()]));
 const rules=new Map(matches.map(r=>[r.id,r]));
 for(const stage of p.stages)for(const task of stage.tasks){
  const rule=rules.get(task.id);
  if(!rule)continue;
  // Full workflows use topic names, whereas the picker resolves IDs
  // directly. Only include aliases present in this project's stages.
  const triggers=rule.triggerIds||[...(rule.blocks||[]),...(rule.needs||[]).flatMap(key=>topicAliases[key]||[])];
  const participants=new Set([stage.id,...triggers]);
  for(const id of participants)for(const other of participants){
   if(id!==other&&partners.has(other))partners.get(id)?.add(other);
  }
 }
 const gaps=maestroGaps(p,byId);
 const chartBlocked=partners.has('MField')&&valuationIssues(p,gaps).includes(valuationMessages.field);
 const rows=new Map();
 for(const s of graph.stages){
  const missing=gaps.filter(g=>g.to===s.id).map(g=>g.from);
  const parents=s.inputs.map(id=>rows.get(id));
  const hold=missing.length||parents.some(r=>!r.step)||(s.id==='MField'&&chartBlocked);
  const step=hold?null:1+Math.max(0,...parents.map(r=>r.step));
  const context=[...partners.get(s.id)].filter(id=>!s.inputs.includes(id)&&!missing.includes(id));
  rows.set(s.id,{id:s.id,title:s.title,inputs:s.inputs,step,missing,context});
 }
 return [...rows.values()].sort((a,b)=>(a.step||rows.size+1)-(b.step||rows.size+1));
}

function maestroLines(p,matches){
 const rows=maestroPlan(p,matches);
 if(!rows.length)return [maestroHeading,'',blockedWorkbook(p)?
  'Hold all assignments. Resolve the output target with the user before any dispatch, build or test.':
  'No tasks are assigned. Do not launch specialists.',maestroEnd];
 const join=ids=>ids.join(', ')||'—';
 const lines=[maestroHeading,'',
  'Use each block ID to find its Output and task list below. Step is the earliest possible start. Wait only for your own verified prerequisites. Hold applies to missing links and their dependents. Check partners share context and do not create a reverse dependency.','',
  '| Step | Specialist and block | Wait for verified outputs | Other check partners |',
  '| --- | --- | --- | --- |'];
 for(const row of rows){
  const label=flat(row.title).replace(/\|/g,'&#124;');
  const required=[...row.inputs,...row.missing.map(id=>id+' (disconnected)')];
  lines.push('| '+(row.step||'Hold')+' | '+row.id+' · '+label+' | '+join(required)+' | '+join(row.context)+' |');
 }
 // Use internal node keys and validated IDs only, keeping editable labels
 // out of diagram syntax. The table works in plain Markdown readers too.
 const nodes=new Map(rows.map((r,i)=>[r.id,'n'+i]));
 if(rows.some(r=>r.inputs.length)){
  lines.push('','```mermaid','flowchart TD');
  for(const r of rows)lines.push('  '+nodes.get(r.id)+'["'+r.id+(r.step?'':' · Hold')+'"]');
  for(const r of rows)if(r.inputs.length)lines.push('  '+r.inputs.map(id=>nodes.get(id)).join(' & ')+' --> '+nodes.get(r.id));
  lines.push('```');
 }
 return [...lines,'',maestroRules[0],maestroDelegation(p),...maestroRules.slice(1),maestroEnd];
}
