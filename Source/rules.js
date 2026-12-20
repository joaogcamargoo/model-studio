const topics={
 val:{dcf:'Discounted cash flow',peers:'Peer multiples',deal:'Offer price',leases:'Lease obligations'},
 fpa:{capacity:'Capacity limits',plans:'Plan mix',forecast:'Rolling forecast',stress:'Downside case'}
};
// Earlier briefs embedded these defaults in the editable checklist.
const priorOutputChecks={
 'R.02':'In a new copy, map each required input to a source, unit and date. Populate one period first. Check the opening balance, first formula, rollover and final period before filling the rest.',
 'R.04':'Keep the original workbook unchanged. In the new output, bridge original and revised results by assumption, formula correction and date change.'
};
const checkRules=[
 {id:'R.01',when:{calculations:'Verify only',model:'Filled model'},to:['V2','F2'],
  title:'Reconcile the completed model',detail:'Rebuild one material output independently. Log its source, original amount, independent amount, difference and explanation. Leave the source intact.'},
 {id:'R.02',when:{calculations:'Calculate and build',model:'Blank template'},to:['V2','F3'],
  title:'Map the blank template and test its formulas',detail:'In the authorized output, map each required input to a source, unit and date. Populate one period first. Check the opening balance, first formula, rollover and final period before filling the rest.'},
 {id:'R.03',when:{model:'Partly filled'},to:['V2','F2'],
  title:'Separate gaps from confirmed zeros',detail:'Label confirmed inputs, formulas, stale values and missing periods. Identify the owner of each gap. Never assume a blank is zero.'},
 {id:'R.04',when:{calculations:'Calculate and build',model:'Filled model'},to:['V11','F12'],
  title:'Explain changes from the baseline',detail:'Compare the authorized output with a preserved baseline. Bridge original and revised results by assumption, formula correction and date change.'},
 {id:'R.05',when:{calculations:'Verify only',model:'Blank template'},to:['V2','F3'],
  title:'Separate structural checks from numerical checks',detail:'Inspect links, labels and units. Record missing evidence and leave numerical verification open until figures arrive.'},
 {id:'R.06',when:{orientation:'Horizontal',platform:'Excel'},to:['V4','F3'],
  title:'Inspect the Excel timeline',detail:'Identify the first historical column, forecast boundary and last projection column. Flag inconsistent date anchors, formula offsets and locked references.'},
 {id:'R.07',when:{orientation:'Vertical'},to:['V2','F3'],
  title:'Define one row per reporting key',detail:'Specify date, entity, account, scenario and version fields. Define a duplicate-key check and how to handle missing periods.'},
 {id:'R.08',when:{method:'Hybrid'},to:['V4','F5'],
  title:'Reconcile the two forecasts',detail:'Use the same dates, products, tax basis and units in market-share and operating-driver forecasts. Identify which assumptions explain any gap and name the governing case.'},
 {id:'R.11',needs:['dcf'],to:['V7'],
  title:'Document the DCF calculation route',detail:'Identify the cash flow, matching rate, timing and terminal assumptions. State how cash and financing claims enter the final value.'},
 {id:'R.12',needs:['peers'],to:['V9'],
  title:'Create a peer evidence table',detail:'Record each peer’s source date, reporting period, currency, lease policy, exclusions and reason for inclusion.'},
 {id:'R.13',needs:['deal'],to:['V10'],
  title:'Define the offered consideration',detail:'Identify whether the offer refers to assets, enterprise value or a stake. Record debt, cash, seller rollover, contingencies and closing adjustments.'},
 {id:'R.14',needs:['leases'],to:['V3'],
  title:'Set the lease policy',detail:'Document which payments are operating costs and which obligations are financing claims. Identify the matching reinvestment treatment.'},
 {id:'R.15',needs:['dcf','peers'],to:['V9'],
  title:'Reconcile DCF and peer multiples',detail:'Bridge the DCF-implied multiple to the peer range on the same period and accounting basis. Separate growth, margin, risk and reinvestment differences.'},
 {id:'R.16',needs:['dcf','deal'],to:['V10'],
  title:'Reverse the offer into operating assumptions',detail:'Identify the cash flow required by the price and translate it to units, margin and capacity. Define an infeasibility threshold.'},
 {id:'R.17',needs:['peers','leases'],to:['V9'],
  title:'Align peer lease adjustments',detail:'Compare rent, lease liabilities and EBITDA across the company and peers. Flag a lease adjustment that appears twice or has no matching denominator change.'},
 {id:'R.21',needs:['capacity'],to:['F5'],
  title:'Identify the binding resource',detail:'Break capacity into usable slots by resource and time window. Identify the limit that applies during peak demand.'},
 {id:'R.22',needs:['plans'],to:['F5'],
  title:'Specify plan economics',detail:'For each plan, identify frequency, duration, realized price, service commitments and refund terms.'},
 {id:'R.23',needs:['forecast'],to:['F12'],
  title:'Freeze the forecast vintage',detail:'Record the last closed month, prior forecast version, approved budget, new horizon and owner of the release.'},
 {id:'R.24',needs:['stress'],to:['F11'],
  title:'Specify the downside case',detail:'Name the demand and cost shocks, their timing, the liquidity trigger and the action owner.'},
 {id:'R.25',needs:['capacity','plans'],to:['F5'],
  title:'Test the plan mix against capacity',detail:'Trace each bundle once to revenue and to every resource consumed. Test the rounded customer count in peak and off-peak periods.'},
 {id:'R.26',needs:['forecast','stress'],to:['F12'],
  title:'Isolate the downside in the rolling forecast',detail:'Lock closed periods. Compare the remaining forecast months with the downside using the same opening cash and cutoff date. Keep the approved budget unchanged.'}
];
function matchesFor(p){
 if(p.blank)return selectionMatches(p);
 const flags=p.topics||[],labels=topics[p.wf];
 const setup=selectionMatches(p,checkRules.filter(isSetupRule));
 return [...checkRules,...(p.customRules||[])].filter(rule=>
  !isSetupRule(rule)&&!rule.blocks?.length&&Object.entries(rule.when||{}).every(([key,expected])=>p[key]===expected)
  &&(rule.needs||[]).every(key=>Object.hasOwn(labels,key)&&flags.includes(key))
 ).map(rule=>({
  ...rule,reason:[...Object.values(rule.when||{}),...(rule.needs||[]).map(k=>labels[k])].join(' + '),
  target:rule.to.length===1?rule.to[0]:rule.to.find(id=>id.startsWith(p.wf==='val'?'V':'F'))
 })).concat(setup);
}
// The only checks created with ★: integrity tests a reviewer never waives, one per point.
// Statements and balances: three-statement proof, closing cash to the balance sheet (it also
// stands alone when only those two statements are selected), merger opening balance, opening cash to bank.
// Consistency: period and units, working capital sign. Schedules: debt, sweep, interest, tax.
// Valuation: equity bridge, entry funding bridge, terminal growth below the rate, case switch.
// A reopened brief keeps the stars written in its file.
const essentialChecks=new Set(['R.CFILINK','R.CFICASH','R.CFIPPAOPEN','R.CFICASHCUT','R.CFIPERIOD','R.CFIFCFWC','R.CFILIABILITY','R.CFIREPAY','R.CFIINT','R.CFITAXEXP','R.CFICLAIM','R.CFIBUYOUTFUNDS','R.CFITERMRATE','R.CFICASEVIEW']);
function newCheckTask(rule){
 return {id:rule.id,kind:'Validate',essential:essentialChecks.has(rule.id),status:' ',note:'',title:rule.title,detail:rule.detail};
}
function applyRules(p){
 const matches=matchesFor(p),previous=new Map();
 const known=new Set(checkRules.map(r=>r.id));
 for(const s of p.stages)s.tasks=s.tasks.filter(t=>{
  if(!known.has(t.id)&&!t.id.startsWith('R.C'))return true;
  previous.set(t.id,t);return false;
 });
 for(const rule of matches){
  const dest=p.stages.find(s=>s.id===rule.target)||p.stages[p.stages.length-1];
  const old=previous.get(rule.id);
  const task=old||newCheckTask(rule);
  if((rule.baseDetail&&task.detail===rule.baseDetail)||task.detail===priorOutputChecks[rule.id])task.detail=rule.detail;
  const release=dest.tasks.findIndex(t=>['V11.9','F12.11'].includes(t.id));
  dest.tasks.splice(release<0?dest.tasks.length:release,0,task);
  previous.delete(rule.id);
 }
 // A change in scope must never silently discard evidence recorded by an agent.
 const history=[...previous.values()].filter(t=>t.status!==' '||t.note);
 if(history.length&&!p.blank)p.context=[p.context,'### Previously active checks',...history.map(t=>'- '+t.id+' · '+t.title+' ('+({' ':'open','-':'N/A',x:'done'})[t.status]+') '+t.note)].filter(Boolean).join('\n\n');
 applyPeriodAxis(p);
}
// Count only triggers that will actually be printed next to a task in READ.md.
function activeChecks(p,matches=matchesFor(p)){
 const ids=new Set(allTasks(p).map(t=>t.id));
 return matches.filter(r=>ids.has(r.id));
}
function rulePreview(p,rows=matchesFor(p)){
 return rows.length?`<strong>${rows.length} extra ${rows.length===1?'check':'checks'} in READ.md</strong>`+rows.map(r=>`<div class="trigger"><small>${esc(r.reason)}</small><span>${esc(scopedTask(p,r).title)}</span></div>`).join(''):p.blank?'Choose blocks on the canvas or add a rule below.':'Choose a focus to add specific checks. The base workflow stays available.';
}
function ruleInputs(values,editor){
 draftRules=copy(values.customRules||[]);
 const wf=values.wf;
 if(values.blank){
  if(!editor||!values.stages?.length)return '';
  return `<section class="rulepanel"><strong>Checks from your blocks and setup</strong><div id="rulePreview" aria-live="polite">${rulePreview(values)}</div>${customEditor()}</section>`;
 }
 return `<section class="rulepanel"><strong>Extra checks</strong><div class="ruleflags">${Object.entries(topics[wf]).map(([key,label])=>box('topic-'+key,label,values.topics?.includes(key))).join('')}</div><div id="rulePreview" aria-live="polite">${rulePreview(values)}</div>${editor?customEditor():''}</section>`
}
function selectedTopics(){
 const wf=$('wf')?.value||P.wf;
 return Object.keys(topics[wf]).filter(k=>$('topic-'+k)?.checked);
}
const profileFields=['date','currency','decision','owner'];
function refreshRulePreview(design=readDesign()){
 if(!$('rulePreview'))return;
 const wf=$('wf')?.value||P.wf;
 const base=$('wf')?(newInfo.existing?.wf===wf?newInfo.existing:fresh(wf)):P;
 const extra=Object.fromEntries(profileFields.filter(k=>$(k)).map(k=>[k,val(k)]));
 const html=rulePreview({...base,...design,...extra,wf});
 if($('rulePreview').innerHTML!==html)$('rulePreview').innerHTML=html;
}
globalThis.document?.addEventListener('change',e=>{
 if(e.target.id.startsWith('topic-'))refreshRulePreview();
});
globalThis.document?.addEventListener('input',e=>{
 if(profileFields.includes(e.target.id)&&$('rulePreview'))refreshRulePreview();
});

// Project-defined rules are data only. The form and the importer use the same validator.
function validateRules(rules,wf){
 const fail=()=>{throw new Error('Invalid project rule. Check its ID, inputs and destination.')};
 // Portable templates embed matching built-ins alongside up to 150 user rules.
 if(!Array.isArray(rules)||rules.length>150+modelRules.length||!topics[wf])fail();
 const ids=new Set();
 for(const r of rules){
  if(!r||!/^R\.C[A-Z0-9]+$/.test(r.id)||ids.has(r.id)||typeof r.title!=='string'||!r.title.trim()||typeof r.detail!=='string'||/[\r\n]/.test(r.title+r.detail))fail();
  if(!Array.isArray(r.to)||r.to.length!==1||typeof r.to[0]!=='string'||!/^[A-Z][\w-]+$/.test(r.to[0]))fail();
  if(!r.when||typeof r.when!=='object'||Array.isArray(r.when)||!Array.isArray(r.needs)||(!r.needs.length&&!Object.keys(r.when).length&&!r.blocks?.length))fail();
  if(r.blocks&&(!Array.isArray(r.blocks)||!r.blocks.every(k=>typeof k==='string'&&/^[A-Z][\w-]+$/.test(k))))fail();
  if(!r.needs.every(k=>typeof k==='string'&&Object.hasOwn(topics[wf],k)))fail();
  for(const [key,v] of Object.entries(r.when))if(!Object.hasOwn(specs,key)||typeof v!=='string'||!Object.hasOwn(specs[key][1],v))fail();
  ids.add(r.id);
 }
 if(rules.length>150&&userRules(rules).length>150)fail();
 return rules;
}
let draftRules=[];
function customList(){
 return draftRules.map(r=>{
  const clause=[...(r.blocks||[]).map(id=>stage(id)?.title||id),...r.needs.map(k=>topics[P.wf][k]),...Object.entries(r.when).map(([k,v])=>specs[k][0]+' = '+v)].join(' + ');
  return `<div class="order"><div class="stretch"><strong>${esc(r.title)}</strong><br><small>${esc(clause)} → ${esc(stage(r.to[0])?.title||'Final stage')}</small></div>${ico('deleteRule:'+r.id,'trash','Remove '+r.title)}</div>`
 }).join('');
}
function customEditor(){
 const conditions=P.blank?P.stages.map(s=>[s.id,s.title]):Object.entries(topics[P.wf]);
 const settings=Object.entries(specs).map(([k,[label,rules]])=>`<label class="field">${label}<select id="if-${k}">${options([['','Any'],...Object.keys(rules).map(x=>[x,x])],'')}</select></label>`).join('');
 return `<details class="custom-editor"><summary>Custom rules (${draftRules.length})</summary><div id="myRules">${customList()}</div>
 <p class="hint">Include a check when all the chosen conditions match. Leave irrelevant fields on Any.</p>
 <div class="ruleflags">${conditions.map(([k,v])=>box('if-topic-'+k,v)).join('')}</div>
 <div class="specgrid">${settings}</div>
 <label class="field">Add to stage<select id="ruleStage">${options(P.stages.map(s=>[s.id,s.title]),selected||P.stages[0].id)}</select></label>
 ${field('ruleName','Check title','','Reconcile the implied unit price')+field('ruleDetail','What to verify','','Describe the evidence or threshold',true)}
 <div id="ruleProblem" class="error" role="alert"></div>${btn('addRule','Add rule','plus')}</details>`;
}
function changeRule(removeID){
 const title=flat(val('ruleName')),detail=flat(val('ruleDetail'));
 if(removeID)draftRules=draftRules.filter(r=>r.id!==removeID);
 else{
  const needs=P.blank?[]:Object.keys(topics[P.wf]).filter(k=>$('if-topic-'+k).checked);
  const blocks=P.blank?P.stages.map(s=>s.id).filter(k=>$('if-topic-'+k).checked):[];
  const when=Object.fromEntries(Object.keys(specs).filter(k=>val('if-'+k)).map(k=>[k,val('if-'+k)]));
  if(!needs.length&&!blocks.length&&!Object.keys(when).length){$('ruleProblem').textContent='Select at least one condition.';return}
  if(!title||!detail){$('ruleProblem').textContent='Enter a title and a check.';return}
  draftRules=validateRules([...draftRules,{id:'R.'+unique(),to:[val('ruleStage')],title,detail,when,needs,...(blocks.length?{blocks}:{})}],P.wf);
  for(const k of Object.keys(specs))$('if-'+k).value='';
  for(const k of [...needs,...blocks])$('if-topic-'+k).checked=false;
  $('ruleName').value='';$('ruleDetail').value='';
 }
 $('ruleProblem').textContent='';
 $('myRules').innerHTML=customList();
 document.querySelector('.custom-editor summary').textContent='Custom rules ('+draftRules.length+')';
 refreshRulePreview();
 $('myRules').scrollIntoView({block:'center'});
}
