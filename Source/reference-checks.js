// Use the stored outline and the target project's own choices. No file access,
// source inference, or dependency expansion is needed to select these checks.
function sameReferenceLocation(p,other){
 const normalize=value=>{
  const s=flat(value);
  if(!s||/^[a-z]+:\/\//i.test(s))return s;
  const root=flat(p.workspace);
  const full=root&&!/^(?:[~/\\]|[A-Za-z]:)/.test(s)?root+'/'+s:s;
  return full.replace(/\\/g,'/').replace(/(^|\/)(?:\.\/)+/g,'$1').replace(/\/{2,}/g,'/');
 };
 return !!flat(other)&&normalize(p.designReference.location)===normalize(other);
}
function differentDesignSetting(p,k,old){
 return !!old&&!!p[k]&&p[k]!=='Undecided'&&p[k]!==old&&Object.hasOwn(specs[k][1],old);
}
const referenceTests={
 location:['Reference location supplied',r=>!!flat(r.location)],
 notes:['Design notes supplied',r=>!!flat(r.notes)],
 outline:['Saved outline without a location',r=>!!flat(r.name)&&!flat(r.location)],
 order:['Reference order available',r=>!!flat(r.order)],
 axis:['Different period axes',(r,p)=>flat(r.layout).split(' · ').some(v=>differentDesignSetting(p,'orientation',v))],
 platform:['Different build platforms',(r,p)=>flat(r.layout).split(' · ').some(v=>differentDesignSetting(p,'platform',v))],
 direction:['Different build sequences',(r,p)=>differentDesignSetting(p,'direction',r.direction)],
 method:['Different forecast methods',(r,p)=>differentDesignSetting(p,'method',r.method)],
 target:['Reference matches starting workbook',(r,p)=>sameReferenceLocation(p,p.modelFile)],
 destination:['Reference matches output location',(r,p)=>sameReferenceLocation(p,p.destination)],
 evidence:['Reference matches spreadsheet source',(r,p)=>sameReferenceLocation(p,p.sheetRef)]
};
function referenceConditions({scopes,tests}){
 return [scopes.length?'Design reference = '+scopes.map(k=>referenceScopes[k][0]).join(' + '):'Design reference selected',
  ...tests.map(k=>referenceTests[k][0])];
}
function matchReference(rule,p,ids){
 const r=p.designReference;
 if(!r?.scopes?.length||(!flat(r.name)&&!flat(r.location)))return null;
 const {scopes,tests,anchors}=rule.reference;
 if(!scopes.every(k=>r.scopes.includes(k))||!tests.every(k=>referenceTests[k][1](r,p)))return null;
 if(!anchors)return rule;
 // A shared issue appears once, on the first applicable block in priority order.
 const target=rule.to.length?rule.to.find(id=>ids.has(id)):p.stages[0]?.id;
 return target?{...rule,blocks:[target],to:[target]}:null;
}
function referenceGroup(version,prefix){
 // Space-separated blocks are all required. Slash-separated alternatives pick
 // one owner for a shared check. A star requires at least one selected block.
 return function group(aspects,when,rows,...tests){
  const scopes=aspects?aspects.split(' '):[];
  for(const [key,ids,title,detail,requiredFields=[],sources=[]] of rows){
   const id=prefix+key,anchors=ids==='*'||ids.includes('/');
   if(checkIntroduced.has(id))throw Error('Repeated reference rule '+id);
   const blocks=anchors?[]:ids.split(' ');
   const to=ids==='*'?[]:anchors?ids.split('/'):[blocks.at(-1)];
   checkRules.push({id,reference:{scopes,tests,anchors},when,blocks,to,title,detail,requiredFields,sources});
   checkIntroduced.set(id,version);
  }
 };
}
function registerReferenceChecks(){
 const group=referenceGroup(8,'R.REF');
 const plan='Planning only',verify='Verify only',build='Calculate and build';
 const create='Create new model',update='Update existing model';
 const blank='Blank template',partial='Partly filled',filled='Filled model';
 const top='Top-down',bottom='Bottom-up',hybrid='Hybrid';
 const horizontal='Horizontal',vertical='Vertical',summary='Top to bottom',detail='Bottom to top';

 // The same path can have multiple roles. Do not authorize edits or imports
 // by picking a design. Check identities before relying on a copied convention.
 group('',{outputAction:update},[
  ['TARGET','*','Resolve the read-only example and update target','The example appears to be the named update target. Pause edits. Confirm the intended target and preserve a separate read-only design snapshot before any permitted update. Record how to restore the baseline.',['modelFile']]
 ],'target');
 group('',{outputAction:create},[
  ['DESTINATION','*','Choose an output distinct from the design example','The proposed destination appears to be the design file. Flag the collision and request a distinct, unused destination before creating anything.',['destination']]
 ],'destination');
 group('',{},[
  ['DUALUSE','MData','Separate design conventions from approved evidence','The same location is listed for design and as a spreadsheet source. Identify the exact ranges authorized as evidence. Keep demonstration values, chart caches and formatting examples outside that boundary.',['sheetRef'],['Spreadsheet']]
 ],'evidence');
 group('',{},[
  ['WORKSPACE','MData/F2/V2','Resolve the example separately from financial inputs','Resolve the example and the financial input locations against their respective roots. Flag ambiguous relative paths and exclude design-only files from any folder import or refresh.',['workspace']],
  ['BOOK','MFormat/MInputs/F3','Identify the template, example and working file','Record which file supplies the design and which supplies the starting model. Check version identifiers and any shared names before mapping a reference section to an editable region.',['modelFile']],
  ['EXTRA','MData','Classify the additional location','Compare the additional source location with the example. Identify any design-only files in a shared directory and specify which approved evidence the import may read.',['source']]
 ],'location');
 group('',{},[
  ['BRIEF','MCover/F1/V1','Resolve conflicts in the design notes','Compare the design notes with the decision, selected blocks and permitted work. Record the specific instruction that takes priority and ask the project owner about any remaining conflict.',['owner']],
  ['REQUEST','MFormat/MDash/F3/V11','Turn the design notes into acceptance criteria','For each requested visual change, name the affected section and what a reviewer should see. Flag requests that require missing blocks, data or permissions.']
 ],'notes');
 group('structure',{},[
  ['OUTLINE','MFormat/F3/MCover/MTime/MIs/MTrend','Map the saved outline to this project','Mark each reference section as matched, combined or omitted. Check navigation and contents for links to omitted tabs. Keep every required section that is unique to this project.']
 ],'order');
 group('presentation',{},[
  ['NOIMAGE','MDash/MTrend/F12/V11/MCredit/MReturns','Distinguish a chart description from a visual example','List which chart details the saved outline actually establishes. Request a viewable example or explicit styling instructions before claiming a visual match.']
 ],'outline');
 group('structure',{},[
  ['REVERSE','*','Separate reading order from calculation order','The example starts at the opposite end. Sketch the target order using the selected build sequence. Keep the dependency order intact and identify any navigation link whose direction must change.']
 ],'direction');
 group('layout',{},[
  ['TRANSPOSE','*','Translate the example to the selected period axis','Map a dated line, its previous period and a total from the example to their new coordinates. Check date anchors, hidden periods and subtotal ranges after the change of axis.']
 ],'axis');
 group('layout',{},[
  ['PORT','*','Identify features that need a platform equivalent','List the reference features used in this section that the target platform cannot reproduce directly. Specify an equivalent and a visible test for any loss of validation, grouping or formatting.']
 ],'platform');
 group('method',{},[
  ['DIVERGE','MDrivers/MOperating/MRevenue/MForecast/MBudget/MInputs/MIs/MInvestment/MScenario/MDiscount/MService/F4/F5/V4/Bforecast/Bcapacity/K0/K1','Resolve conflicting forecast approaches','Identify the first line where the example and target use different drivers. State which inputs and relationships must change to follow the selected approach. Mark any retained example assumption that would force the old result.']
 ],'method');

 // Workbook state, permissions and delivery.
 group('structure',{model:'No model yet'},[
  ['EMPTY','MInputs/MFormat/F3','Separate proposed sections from existing model content','Map each proposed section to an input request or an approved source. Leave reference-only input areas unpopulated and flag any calculation that depends on an unavailable section.']
 ]);
 group('structure',{model:blank},[
  ['TEMPLATE','MFormat/MInputs/F3/MIs','Reconcile the two workbook structures','Compare the required template tabs, protected ranges and named inputs with the proposed order. Record which moves would break the master template and how to retain its original anchors.']
 ]);
 group('layout',{model:partial},[
  ['PARTIAL','MInputs/MActuals/MTime/F3/MIs','Distinguish missing entries from visual blanks','Identify blanks used as spacing in the example. Compare them with gaps in the partly populated model so a copied fill, dash or hidden row cannot make missing evidence look complete.']
 ]);
 group('structure',{model:filled,outputAction:update},[
  ['INPLACE','MFormat/MInputs/F3','Protect existing dependencies when changing section order','Map each requested move to its current dependents, including names and links from other tabs. Mark each move inside or outside the update scope and specify how to detect a broken link.',['destination']],
  ['CLOSED','MIs MCf MBs','Preserve statement links through a proposed reordering','Identify the baseline sources of closing cash, retained earnings and opening balances by line ID and date. Check that the new arrangement would preserve each link and all closed-period anchors.']
 ]);
 group('layout',{model:filled,outputAction:create},[
  ['FRESH','MFormat/MDash/MInputs/F3/MIs','Distinguish inherited content from copied styling','Identify baseline content approved for the new file. Inspect proposed style and chart ranges for links to the design file or hardcoded reference values that would travel with them.']
 ]);
 group('structure',{calculations:plan},[
  ['PLAN','MFormat/MInputs/F3','Describe the proposed design without building it','Prepare a section map with intended sources, outputs and unresolved design decisions. Leave construction, formula population and numerical comparisons pending.']
 ]);
 group('layout',{calculations:verify},[
  ['VERIFY','MFormat/MInputs/MIs/F3/K5','Report layout differences without editing the model','Record the example convention, current location and proposed fix for each discrepancy. Distinguish cosmetic differences from ones that obscure a formula, unit or sign. Leave both files unchanged.']
 ]);
 group('layout',{calculations:build,outputAction:create},[
  ['CLEAN','MFormat/MInputs/F3/MIs','Inspect the independent output for copied objects','In the authorized new output, inspect styles, names, controls and validation lists for references to the example. Verify they still work with the example closed and that no external refresh is needed.']
 ]);
 group('layout',{calculations:build,outputAction:update},[
  ['PATCH','MFormat/MInputs/MDash/F3/MIs','Check the limits of the formatting change','After target identity, scope and backup are confirmed, compare the authorized revision with the baseline. Check formats, formulas and validation outside the approved ranges for unintended changes.']
 ]);
 group('presentation',{calculations:plan},[
  ['WIREFRAME','MDash/MTrend/F12/V11','Specify the visual without filling it','Describe the intended axes, series, filters and source of each displayed measure. Mark unsupported series as pending and leave all example figures and calculated values out of the mock-up.']
 ]);
 group('presentation',{calculations:verify},[
  ['READONLY','MDash/MTrend/F12/V11','Verify a chart independently of the example','Outside both files, trace a plotted point to the current evidence and compare the displayed period, scale and filter. Record differences without refreshing, relinking or restyling either file.']
 ]);
 group('presentation',{calculations:build,outputAction:update},[
  ['REFRESH','MDash/MTrend/F12','Validate the permitted chart revision','Within the backed-up update scope, confirm that the edited series refer to the current model after reopening. Compare untouched charts, slicer connections and saved selections with the baseline.']
 ]);
 group('method',{calculations:plan},[
  ['METHODPLAN','MDrivers/MForecast/MOperating/V4/F4','Specify the method without importing assumptions','Describe the driver relationships illustrated by the example and identify the evidence needed to use each here. Keep the drivers unpopulated and numerical tests open.']
 ]);
 group('method',{calculations:verify},[
  ['METHODVERIFY','MDrivers/MForecast/MOperating/V4/F4','Challenge the example method on current evidence','Reconstruct one forecast relationship outside the model from approved evidence. Report separately the differences due to the method and the differences due to current inputs.']
 ]);
 group('method',{calculations:build,model:partial},[
  ['METHODGAP','MDrivers/MForecast/MOperating/F4/V4','Check provisional drivers against the selected method','In the authorized output, verify the treatment of one confirmed and one missing driver. A missing input must remain identifiable and must never default to the example’s rate.']
 ]);

 // Financial data selections do not turn an example into evidence.
 group('structure',{},[
  ['PDF','MData','Map report lines independently of the example','Match page, table, line label and reporting period to the current report. Flag rows added, omitted or regrouped since the example before adopting its section boundaries.',[],['PDF']],
  ['SHEET','MData','Replace the example’s workbook map','Match a named input and its period headers to the approved source tab. Flag formulas, ranges or tab names that would resolve to the design workbook.',[],['Spreadsheet']],
  ['SQL','MData','Map database records to the new sections','Trace a source key through the approved view to one target line. Check that display groups from the example do not change the extraction grain, filters or join keys.',[],['SQL']],
  ['PYTHON','MData','Map approved pipeline outputs by field','Compare output field names, units and version with the template positions. Identify missing or reordered fields without executing code or importing example configuration.',[],['Python']],
  ['CSV','MData','Separate the export schema from the visual order','Map column headers and keys from the approved export before arranging the display. Flag a shifted delimiter, changed field order or separator row that would move an amount under the wrong heading.',[],['CSV']]
 ]);
 group('layout',{},[
  ['PDFSTYLE','MData MTime','Decode the report’s visual conventions','Compare the report legend for parentheses, dashes and scale with the example and the chosen units. Identify where display formatting could reverse a sign or hide a missing observation.', ['currency'],['PDF']],
  ['SHEETSTYLE','MData MInputs','Separate source-cell meaning from input styling','Compare a formula, an editable value and a protected cell in the approved workbook with the example legend. Identify any role that would be misclassified by color alone.',[],['Spreadsheet']]
 ]);
 group('presentation',{},[
  ['SOURCECHART','MData MDash','Trace displayed metrics to approved sources','For a reference visual, map each intended series to an approved current input and identify any example-only cached data, external query or unapproved series.',['dataSources']]
 ]);
 group('method',{},[
  ['DRIVERSOURCE','MData MDrivers','Check whether the selected sources support the example method','List the source field, unit and frequency needed for each borrowed driver relationship. Flag unsupported inputs and proxies before treating the example method as feasible.',['dataSources']]
 ]);

 // Platform-specific behavior, timeline boundaries and section navigation.
 for(const [platform,key,target,test] of [
  ['Excel','EXCEL','workbook styles','Check workbook-scoped names, custom number formats and conditional-format ranges for inherited references to example sheets. Inspect a repeated period and a subtotal.'],
  ['Google Sheets','SHEETS','sheet formatting','Check the spreadsheet locale, custom number formats, protected ranges and conditional-format formulas. Flag a rule that depends on the example file’s permissions or locale.'],
  ['Numbers','NUMBERS','table layout','Map the example’s coordinates to named tables and headers. Identify any footer or category subtotal that a translated range would include as a regular observation.'],
  ['Python','PYTHONOUT','generated reports','Map each reference convention to a named output column and renderer setting. Keep display rounding, percentages and missing-value symbols separate from the numeric dataset.'],
  ['Other','OTHER','delivery format','List the rendering features needed to match the example and the receiving application that supports them. Specify a fallback for each unavailable style or control.']
 ])group('layout',{platform},[
  [key,'MFormat/MTime/MInputs/F3/MIs/MTrend','Check the example’s '+target,test]
 ]);
 group('layout',{orientation:horizontal},[
  ['AXIS3','MIs MCf MBs','Align the three statements by date across columns','Map the example’s first and last reporting columns to all three statements. Check that spacer columns, subtotals and the actuals boundary cannot shift net income, closing cash or equity by one period.'],
  ['ROW','MTime','Map a copied column pattern to the target dates','Identify the first actual, first forecast and last reporting column by date. Flag inherited widths, groups or hidden columns that obscure a period or separate it from its heading.'],
  ['ROLL','MTime MForecast','Check the repeatable forecast column','Identify which styles should move as the last actual advances. Check that the forecast boundary and totals will move with the dates rather than remain at the reference’s fixed column.']
 ]);
 group('layout',{orientation:vertical},[
  ['ROWS3','MIs MCf MBs','Match statement rows by reporting key','Map the three statement layouts to date and entity keys. Identify any grouped header, spacer row or duplicate date that would shift cash or equity when matching by row number.'],
  ['RECORD','MTime','Keep presentation rows out of the time series','Map reference headings, total rows and spacers outside the dated records. Check that sorting the current dates would keep period labels and units attached to their measures.'],
  ['PAYROLL','MStaff MCosts','Protect the row key when copying staffing groups','Check how one team’s subtotal and blank separator appear alongside employee and month rows. Keep each summary outside the rows that feed operating cost.']
 ]);
 group('layout',{orientation:hybrid},[
  ['PIVOT3','MIs MCf MBs','Check the statement pivot against the example','Trace one reporting key from the vertical inputs to the same date in all three horizontal statements. Exclude decorative subtotals from the pivot and keep opening and closing balances distinct.'],
  ['PIVOT','MTime MInputs','Protect the boundary between records and reports','Map one row key to its dated display column. Identify any visual total, repeated caption or merged heading from the example that would be mistaken for an input record.']
 ]);
 group('layout',{},[
  ['LEGEND','MInputs/MDrivers/MFormat/F3','Map the visual legend to cell roles','Compare the example’s font, fill and border conventions with the current roles for sourced values, editable assumptions, formulas and exceptions. Identify any conflict that makes a calculated result look editable.'],
  ['SCALE','MTime/MFormat/MCover/F3','Reconcile the reference legend with current units','Match currency, thousands or millions, percentages and per-unit labels to this project. Identify any scale applied both in a formula and by the display format.',['currency']],
  ['PERIOD','MActuals/MTime/MCover/V1/F12','Replace dated labels from the design example','Compare the stated as-of date with the period headers, shaded actuals, forecast boundary and footer. Flag any stale date left in a label or frozen heading.',['date']],
  ['COVER','MCover','Check the example’s attribution and version labels','Compare owner and release fields with this project. Remove any implied review or approval carried over from the cover example.',['owner']],
  ['SALES','MRevenue MCosts MIs','Preserve economic signs under reference formatting','Identify the display convention for revenue, operating expenses and subtotals. Trace the sign expected by the income statement independently of the example’s brackets or color.'],
  ['FIXED','MAssets MDep','Match investment cohorts to depreciation periods','Identify the commissioning and first depreciation period for each displayed cohort. Flag reference shading or blank cells that would hide a partial period or an asset still under construction.'],
  ['TAX','MTax MIs','Separate the tax rate from currency amounts','Map percentage and currency rows to the target tax lines. Check that the example’s rounding, negative styling and labels distinguish a benefit from an expense.'],
  ['CASH','MWC MCf','Distinguish balances from cash movements','Compare the example’s treatment of increases and decreases with the current cash flow signs. Label each balance and movement explicitly where color or parentheses could imply the opposite.'],
  ['TREND','MProfit MUtil MLeverage MLiquidity MGrowth MTrend','Classify the units in the trend panel','Check the format and scale for rates, days, multiples and growth across panels. Flag a copied common axis or legend that makes different units look comparable.'],
  ['DUPONT','MDupont3 MDupont5','Distinguish the two return decompositions','Compare the grouping of margin, turnover and leverage with the split tax and interest effects. Keep the simpler margin subtotal outside the set of five factors.']
 ]);
 group('structure',{direction:summary},[
  ['FIRST','MDash/F1/V11','Check the route from summary to support','For each retained headline, name its supporting section in this project. Identify dead links, reference-only pages and summaries that would have to be entered a second time.'],
  ['CAPFIRST','MInvestment MProjectReturn','Trace the summary to the project timeline','Follow each headline return back to its timing convention and incremental cash flow range. Flag any reference summary that bypasses the current initial outlay or final recovery.']
 ]);
 group('structure',{direction:detail},[
  ['LAST','MInputs/MDrivers/F3/V2','Check the route from detail to summary','Start with a current input and follow its dependent sections to the final selected output. Identify any total the example requires before its supporting schedule exists.'],
  ['LASTSTAT','MIs MCf MBs','Separate statement presentation from build dependencies','Compare the reference order with the sources of earnings, closing cash and closing balances. Mark dependencies that must be completed before each statement can be reviewed.']
 ]);
 group('structure',{},[
  ['BUDGETMAP','MBudget MCosts','Map the operating budget to current cost owners','Match each repeated departmental section to the current cost center and submission owner. Identify charges that would be duplicated in a shared overhead section.'],
  ['ROLLMAP','MActuals MForecast','Map the boundary between closed and open periods','Identify the current section that owns actuals and the point where the projection takes over. Flag duplicated history or a gap where the reference uses a different forecast window.'],
  ['VARMAP','MActuals MVariance','Map the comparison columns to the current versions','Identify the local actual and comparison sections, the order of the bridge and the owner of any residual. Flag a reference column without a matching local version.'],
  ['CASEMAP','MScenario MSensitivity','Separate the selector from the sensitivity grid','Map the case selector, active input and grid outputs to distinct areas. Flag a proposed layout that would let the output of a sensitivity test feed the selected case.'],
  ['OPMAP','MOperating MPipeline','Map pipeline stages to local operating events','Match each stage in the example to a current event or flag it as absent. Identify a conversion counted in both the pipeline and the operating schedule.'],
  ['PROJECTMAP','MInvestment MProjectReturn','Keep the initial outlay inside the project boundary','Locate the initial commitment, dated incremental flows and final recovery in the proposed outline. Flag any example-only corporate cash flows included in the return range.'],
  ['STATEMENTS','MIs MCf MBs','Map the statement links before reusing the outline','Locate the target net income, cash movement and closing balance lines by meaning. Flag a reference subtotal with no local equivalent or a duplicate statement section that creates a second source of truth.'],
  ['EQUITY','MIs MEquity MBs','Map retained earnings to its governing schedule','Distinguish the summary retained earnings line from the supporting roll-forward. Identify the single destination for earnings and distributions when the example groups equity differently.'],
  ['BANK','MReceipts MPayments MCashPlan MCapitalNeed','Map the cash sequence before applying the example','Identify where receipts, payments, opening cash and required funding enter the target timeline. Check that the reference’s ordering cannot treat financing proceeds as operating inflows or hide an earlier deficit.'],
  ['CONTROL','MCapital MProfit','Map the numerator and denominator schedules','Identify the current operating profit and capital sections that feed the displayed return. Flag example-only adjustment rows or mismatched reporting dates.'],
  ['DCF','MFcf MDiscount MTerminal Bdcf MValue','Trace the valuation through the reference sections','Map projected cash flows, the discount basis, terminal amount and equity adjustments to their current owners. Check that moving a summary cannot duplicate the terminal contribution or the equity bridge.'],
  ['BUYOUT','MEntry MFunding MDebt MSweep MExit MReturns','Map the buyout from closing through exit','Mark the sections for entry funding, draws, mandatory payments, sweep, exit debt and sponsor proceeds. Identify copied totals that would repeat a debt reduction or use the original debt at exit.'],
  ['MERGER','MStandalone MPurchase MSynergy MCombined MEps','Separate standalone, adjustment and combined sections','Compare the example’s company columns with the target companies. Assign purchase adjustments and integration effects to one bridge and identify any duplicate carried into per-share results.'],
  ['CREDIT','MDebt MService MCovenant MCredit','Trace the credit conclusion to contract terms','Map each displayed test to its current debt schedule, definition and test date. Flag a reference section that substitutes an accounting ratio for a contractual measure.']
 ]);

 // Forecast assumptions must belong to the target, even when the method matches.
 group('method',{method:top},[
  ['MARKET','MDrivers/MRevenue/V4/F5','Rebase the example’s market definition','Compare the market boundary, addressable segment, time horizon and share definition with this project. Identify what must be re-estimated before applying the reference approach.'],
  ['ENVELOPE','MRevenue MStaff MBudget','Reconcile the target with operating limits','Trace the proposed allocation of the revenue target to staffing and departmental budgets. Identify constraints that the example covered with a different headcount or channel mix.'],
  ['FUNNEL','MPipeline MForecast','Challenge the implied pipeline','Compare the stages and lead times implied by the top-down forecast with the live opportunity definitions. Identify already committed business that the example’s approach would count again.'],
  ['CAP','Bcapacity Bplans','Check that the plan mix can support the target','Map the example’s implied demand by plan to the current resource limits. Identify the peak constraint that an aggregate top-down allocation would miss.']
 ]);
 group('method',{method:bottom},[
  ['UNITS','MOperating/MDrivers/MRevenue/V4/F5/K0','Validate the operating unit behind the example','Identify the local unit of activity, conversion to billable units, price basis and time lag. Document any business-specific driver that cannot be reused with this project’s evidence.'],
  ['COHORT','MPipeline MOperating MRevenue','Match pipeline cohorts to the recognition event','Compare the example’s stage definitions and conversion dates with the local sales process. Identify the event that makes a unit billable and where to exclude repeat conversions.'],
  ['PEOPLE','MStaff MCosts','Adapt the headcount convention','Map the example’s headcount unit to current full-time equivalents, start dates and paid periods. Check for costs included both in a standard rate and a separate expense line.'],
  ['SUBS','K1/Bplans','Translate recurring customer movements','Match the example’s definition of new, active, transferred and lost customers to the target contract cycle. Identify the first billable period and avoid double counting plan migrations.'],
  ['SITE','K3','Rebase the expansion ramp','Compare opening dates, capacity and transfer assumptions by location. Distinguish newly generated activity from demand moved between sites before adopting the ramp pattern.']
 ]);
 group('method',{method:hybrid},[
  ['INDEPENDENT','MDrivers/MOperating/MRevenue/V4/F5','Keep the two approaches independent','Identify which assumptions the example shares across the market and operating views. Flag a driver derived from the target itself and name the independent evidence needed to challenge it.'],
  ['CONTROLTOTAL','MBudget MRevenue','Define the allocation of the forecast gap','Identify the governing total, residual difference and allocation owner. Keep the gap visible where the example embeds it in an unexplained adjustment to a department.'],
  ['DEMAND','MForecast MScenario','Reconcile both forecasts in each case','Map the same horizon and scenario to both approaches. Identify the evidence for choosing the governing forecast when one case changes the relationship between demand and capacity.']
 ]);
 group('method',{},[
  ['VINTAGEWINDOW','MActuals MForecast MRevision','Replace the example’s forecast vintage','Map the last closed period, remaining forecast window and comparison vintage to this project. Identify where the example would overwrite prior assumptions or extend the horizon twice.',['date']],
  ['COLLECT','MWC MReceipts MPayments','Translate payment timing into the local calendar','Compare the reference’s day counts, settlement lags and due-date conventions with current receivables and supplier terms. Flag an opening balance omitted from the proposed timing pattern.'],
  ['DCFEND','MDrivers MTerminal Bdcf','Reassess the reference’s terminal transition','Identify the final explicit driver assumptions and the first stable-period assumptions supported here. Flag any reference growth, reinvestment or discount convention carried across without evidence.'],
  ['STRESS','MScenario MSensitivity','Distinguish a case override from a sensitivity input','Map each borrowed shock to its current driver, baseline and unit. Identify any input moved by both the scenario and the sensitivity grid, and describe the return to the base case.'],
  ['SERVICE','MService MCovenant','Check the coverage definition before adopting the method','Match the example’s numerator, eligible service, averaging period and test date to the current agreement. Document each required replacement of a definition or assumed threshold.'],
  ['DEAL','MEntry MExit MReturns','Separate the entry and exit measurement bases','Compare the example’s multiple basis, holding period and exit-date cash treatment with the current transaction. Identify any assumption that needs independent support before estimating sponsor returns.']
 ]);

 // Visual equivalence requires a traceable metric, date, grain and scenario.
 group('presentation',{},[
  ['PANELS','MDash','Audit the requested panels against the selected outputs','Map each retained tile or series to a current output and its filters. Omit or flag reference-only measures. Check that no visual relies on an unselected schedule or a static image of a result.'],
  ['CHARTUNITS','MDash/MTrend/V11/F12','Match chart scales to the reporting units','Check currency, scale and percentages on the axis, legend, tooltip and data label. Flag a second divisor, a stale currency symbol or a ratio displayed as an amount.',['currency']],
  ['ASOF','MDash/MTrend/V11/F12','Check the visual cutoff against the reporting date','Identify the last actual point and first projected point by date. Check titles, forecast shading and comparison periods for dates left over from the example.',['date']],
  ['DECISION','MDash/V11/F1/MCredit','Tie visual thresholds to this decision','Map every highlighted cutoff and status color to the current decision criterion. Identify any reference threshold with no approved equivalent and label it unresolved.',['decision']],
  ['BUDGET','MBudget MDash','Identify the approved budget on the dashboard','Check that the example’s department grouping maps to the current owners and that a working scenario cannot appear under the approved budget label.'],
  ['VINTAGE','MForecast MRevision MDash','Separate current and prior forecast series','Map the reference legend and line styles to the correct forecast vintages. Verify the last common date and show where a comparison is unavailable beyond the earlier horizon.'],
  ['VAR','MActuals MVariance MDash','Check the variance colors against the comparator','Map actual and comparison versions, subtraction order and favorable direction for income and costs. Flag a copied color rule that would label an adverse cost difference as favorable.'],
  ['LOW','MCashPlan MCapitalNeed MDash','Keep the funding shortfall visible','Identify the lowest cash point and funding threshold the chart must show. Flag reference aggregation, truncated axes or assumed financing that would conceal a short-lived gap.'],
  ['GRID','MScenario MSensitivity MDash','Match the displayed case to the sensitivity axes','Check selector labels, highlighted base cell, axis increments and outcome units. Identify any cell whose position would be highlighted correctly but refer to a different active case.'],
  ['NPV','MInvestment MProjectReturn MDash','Label project returns by measure and period','Map the example’s return tiles to the correct dated project cash flows. Check the distinct units for present value, return rates and payback, including a missing or unavailable result.'],
  ['VALUE','Bdcf MValue MDash','Label the endpoints of the valuation bridge','Distinguish enterprise, equity and any per-share amount shown by the example. Verify the start and end labels and the sign of each selected adjustment against the current bridge.'],
  ['SPONSOR','MExit MReturns MDash','Separate exit value and investor proceeds','Check that the displayed investor multiple and annualized return both use the selected sponsor flows and holding period. Flag a chart presenting gross exit value as cash to the sponsor.'],
  ['EPS','MCombined MEps MDash','Label the accretion comparison correctly','Match the standalone comparator, combined per-share measure and reporting period to the current transaction. Distinguish absolute changes from percentages and flag an unusable denominator.'],
  ['LIMIT','MService MCovenant MCredit MDash','Check covenant status colors and test dates','Match each status to the current contract, limit direction and test date. Distinguish a missing test from a pass and flag a reference color scale that reverses headroom.'],
  ['HISTORY','MTrend','Check that the trend window is comparable','Identify the local series, first comparable period and intended reference line. Flag a copied chart range that includes a total, an unavailable period or a prior company’s benchmark.']
 ]);
 group('presentation',{platform:'Excel'},[
  ['XLCHART','MDash/MTrend','Inspect chart series and cached workbook links','Check the intended series formulas, pivot sources and slicers for links to the example. Identify which current ranges should drive each chart after reopening.']
 ]);
 group('presentation',{platform:'Google Sheets'},[
  ['WEBCHART','MDash/MTrend','Review the Sheets chart filter context','Map the chart source range, aggregation and filter view to the current sheet. Check that the intended audience can see the correct series without access to the example.']
 ]);
 group('presentation',{platform:'Numbers'},[
  ['TABLECHART','MDash/MTrend','Map charts to Numbers table headers','Identify the local table and header used by each series. Check that a table title or footer from the example does not become a category or observation.']
 ]);
 group('presentation',{platform:'Python'},[
  ['PLOT','MDash/MTrend','Specify the rendered chart order','Identify the dataset fields, ordering, series keys and missing-point behavior for the rendered report. Check that category colors stay attached to labels when the input order changes.']
 ]);

 // Relationships between different setup choices and a shared reference.
 group('structure',{method:hybrid,direction:summary},[
  ['TWOPATHS','MDrivers/MRevenue/F5/V4','Preserve the two forecast routes below the summary','Locate the operating build and independent market estimate under the same summary. Check that each route remains visible when the reference combines both into a single section.']
 ]);
 group('layout',{direction:detail,method:bottom},[
  ['ROLLUP','MOperating MRevenue','Distinguish detail, intermediate results and totals','Map the example’s indentation and subtotal styling to the current activity hierarchy. Flag a total placed among editable detail rows or included twice in the upward roll-up.']
 ]);
 group('method',{platform:'Excel',orientation:horizontal,outputAction:update},[
  ['OFFSET','MTime MDrivers','Check the forecast method at the update boundary','Compare the first proposed driver formula with the retained column on its left. Identify any copied offset, locked reference or old workbook name that would change the governing assumption.']
 ]);
 group('method',{platform:'Python',orientation:vertical},[
  ['LAGS','MActuals MForecast','Specify the grouping for lagged forecast inputs','Map the example’s prior-period references to dated records grouped by entity. Define the expected behavior at a missing period and at the first observation of the next entity.']
 ]);
 group('method',{outputAction:create,calculations:build},[
  ['REBUILD','MDrivers/MForecast/V4/F4','Check a new implementation of the reference method','In the authorized new output, trace a supported driver change through one forecast period. Confirm that results depend on current inputs, remain independent of the example file and return to the baseline after the test.']
 ]);
 group('presentation',{model:partial},[
  ['GAPS','MDash/MTrend/F12/V11','Check how missing periods appear','Identify gaps and provisional figures before reusing the example’s line interpolation, blank handling or status colors. Mark an unavailable data point distinctly from a confirmed zero.']
 ]);
 group('presentation',{method:top,direction:summary},[
  ['TARGETLABEL','MRevenue MDash','Distinguish the market target from expected sales','Trace the first sales figure in the summary to its source. Confirm that the legend distinguishes the market opportunity, target share and resulting revenue.']
 ]);

 // Checks that only become necessary when several aspects are reused together.
 group('structure layout',{model:blank,outputAction:create},[
  ['MASTER','MFormat/MInputs/F3','Map the reference design onto the blank master','Compare the proposed tab order and style map with the master’s protected cells and named ranges. Specify a separate destination and an approach that keeps the master unchanged.']
 ]);
 group('structure layout',{platform:'Excel',orientation:horizontal},[
  ['GROUPS','MTime MFormat','Check grouped columns across copied sections','Identify the dates that must stay visible when each proposed outline group is collapsed. Check that the last actual, first forecast and total remain under their correct headings.']
 ]);
 group('structure layout',{},[
  ['STRUCT3','MIs MCf MBs','Keep summary lines distinct from statement detail','Map each visually repeated subtotal to its authoritative statement line. Check that the proposed grouping and indentation cannot make a linked summary appear to be a second input or additive component.'],
  ['MAP','MCover MTime','Check the contents and timeline together','Compare the proposed tab sequence with cover navigation, shared date headings and period labels. Flag a copied link that opens the right section at the wrong reporting window.']
 ]);
 group('structure method',{direction:summary},[
  ['CHALLENGE','MDrivers MRevenue','Separate the first displayed target from the driver calculation','Identify the governing forecast inputs and the displayed target. Check that placing the target first cannot cause it to drive the same forecast that is meant to challenge it.']
 ]);
 group('structure method',{direction:detail},[
  ['BUILDUP','MOperating MRevenue','Map the operating build to its roll-up','Trace one activity group through the example’s section boundaries to the local sales subtotal. Mark any intermediate subtotal that would be counted again when details roll upward.']
 ]);
 group('structure method',{},[
  ['CHAINMETHOD','MDrivers MForecast','Map the forecast sequence to its evidence','Identify the sections that supply the chosen method, the point where actuals end and the first driver-led period. Flag any proposed link from a future result back into its own assumption.']
 ]);
 group('structure presentation',{},[
  ['DRILL','MDash MFormat','Check the route from each visual to its source','For each proposed navigation action, identify a real current section and a route back to the same filtered view. Flag hidden or absent sections inherited from the example.'],
  ['ORDER','MScenario MDash','Keep case names stable across navigation','Map the dashboard’s case order to the current selector keys. Verify that opening a supporting section cannot silently change the case because the example used a different list order.']
 ]);
 group('layout method',{},[
  ['TYPE','MDrivers MInputs','Distinguish editable drivers from calculated results','Map the example’s input styles to the active forecast method. Flag a line styled as an editable assumption that is derived in this project, or a required input that looks locked.'],
  ['LAG','MTime MForecast','Check driver timing against displayed periods','Locate the driver observation, effective period and first affected output on the proposed axis. Identify any reference offset that shifts the first forecast into a closed period.']
 ]);
 for(const [orientation,key,test] of [
  [horizontal,'COLCHART','Check the first and last dated columns against series endpoints. Exclude spacer and total columns from categories when the horizon extends.'],
  [vertical,'ROWCHART','Verify that series use the reporting date key and follow a sort or filter. Identify grouped labels, headers or totals that would become plotted observations.'],
  [hybrid,'PIVOTCHART','Match a vertical record key to the horizontal report cell and its point on the chart. Flag a second aggregation or a chart that still reads the example pivot.']
 ])group('layout presentation',{orientation},[
  [key,'MDash/MTrend','Align the chart range with the period axis',test]
 ]);
 group('method presentation',{},[
  ['LABEL','MDrivers MDash','Match visual labels to the governing forecast','Identify how each retained visual separates observed data, driver projections and targets. Flag a label or legend that still describes the example’s forecasting approach.'],
  ['CASES','MScenario MSensitivity','Label model cases and sensitivity results separately','Map the displayed scenario to its actual driver set and the grid to its single-variable changes. Check that legend order and base-case emphasis reflect the target assumptions.']
 ]);
 group('structure layout method',{},[
  ['BRIDGE','MInputs MDrivers MRevenue','Follow a driver through the proposed design','Trace a representative forecast assumption from its editable location through the dated calculation to the sales output. Check for duplicate input styling, a shifted period or a circular link introduced by rearranging the sections.']
 ]);
 group('structure layout presentation',{},[
  ['VISIBLE','MTime MDash','Check the dashboard with sections collapsed','Identify the section, date label and series feeding a headline visual. Confirm which labels and data should remain visible when the proposed groups or support tabs are hidden.']
 ]);
 group('structure method presentation',{},[
  ['ROUTE','MForecast MRevision MDash','Map a forecast revision to its displayed explanation','Follow an updated driver through the revision section to the dashboard. Keep the prior vintage visible as a comparator and distinguish a method change from a presentation change.']
 ]);
 group('layout method presentation',{},[
  ['UNITSCHART','MOperating MRevenue MDash','Trace the units from activity to displayed sales','Map the local activity unit, conversion and forecast timing to the displayed measure. Flag a chart format or axis that would present operational counts as currency or hide a lag.']
 ]);
 group('structure layout method presentation',{},[
  ['ENDTOEND','MTime MDrivers MDash','Review one complete reporting path','Pick one headline from the proposed dashboard. Trace its period and case back through the selected sections to the governing driver. Record the current source, displayed unit and any departure from the example needed to preserve that path.']
 ]);

 // Classic workflow stages and optional blocks can be selected independently.
 group('structure',{},[
  ['VALUATION','V1 V4 V8 V11','Reconcile the outline with the valuation scope','Map the stated valuation date, business perimeter and claim being valued to the forecast, equity bridge and final decision. Mark any reference section built for a different perimeter.'],
  ['OPERATIONS','F1 F4 F10 F12','Map the planning cycle to the proposed outline','Identify where the decision, assumptions, integrated results and sign-off belong. Check the handoff between the approved budget and subsequent forecasts for a missing control.'],
  ['OFFER','Bdeal','Map the offer components to the current terms','Identify the stake, payment dates and consideration components required here. Flag a total inherited from a different offer structure or a component shown twice.'],
  ['RAISE','K2','Map the funding sequence','Distinguish existing cash, new funds, fees and staged uses in the proposed structure. Identify any source included before its availability date.']
 ]);
 group('layout',{},[
  ['NORM','V2 V3','Preserve the reconciliation in the reference format','Identify which displayed columns or rows hold reported figures, adjustments and normalized results. Check for hidden adjustments or formatting that makes normalized values look reported.'],
  ['INTEGRATED','F10','Check the visual statement boundaries','Mark the first and last line of each statement. Check that the example’s grouping keeps the closing balance, opening balance and statement checks distinguishable.'],
  ['LEASE','Bleases/K4','Separate lease obligations from operating charges','Map the reference captions to the local treatment of rent, interest, principal and liability balances. Flag a grouping that would hide a duplicate obligation.'],
  ['DATES','F7 F9','Separate effective dates from payment dates','Map the visual date conventions to tax changes and financing events. Identify any payment shaded as effective before its governing date.']
 ]);
 group('method',{},[
  ['VALUEMAP','V4 V5 V6 V7','Reconcile the example’s valuation assumptions','Match the forecast horizon, cash flow definition, rate basis and continuing period to this project. Identify any inherited convention requiring a change to the current valuation method.'],
  ['OPSPLAN','F5 F6 F8','Adapt operating lags across schedules','Trace activity to staffing, billing and collection events using this project’s timing. Flag inherited assumptions that make a cash movement precede the underlying sale.'],
  ['ROLLING','Bforecast','Adapt the reference rollover method','Identify the actuals cutoff, period replacement rule and new endpoint. Flag any inherited rollover that would revise prior closed months.'],
  ['CAPACITY','Bcapacity','Map the reference constraint to available capacity','Compare the example’s activity unit and peak interval with the current resource and availability window. Identify any constraint that cannot be represented by an average.']
 ]);
 group('presentation',{},[
  ['PEERS','Bpeers/V9','Label the comparison set','Match each displayed peer to the current selection and metric basis. Flag stale company labels, hidden exclusions and benchmark lines based on the example universe.'],
  ['RISKLABEL','Bstress/F11/V10','Relabel the risk scenarios','Map each legend entry to a current shock and baseline. Flag a reference color or axis direction that would make a worse outcome appear more favorable.'],
  ['REVIEW','K5','Define an independent visual review','Identify a current output a reviewer can trace back to approved evidence. Separate visual resemblance to the example from evidence that the displayed result is correct.']
 ]);
}
