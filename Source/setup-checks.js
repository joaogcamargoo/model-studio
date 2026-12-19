// A setup choice qualifies a check. It never selects a block or grants a permission.
// Keep IDs independent of labels, positions, and project-specific paths.
const isSetupRule=rule=>rule.id.startsWith('R.SET')||rule.id.startsWith('R.REF');
function setupConditions(rule){
 return [...(rule.reference?referenceConditions(rule.reference):[]),
  ...Object.entries(rule.when).map(([k,v])=>specs[k][0]+' = '+v),
  ...rule.requiredFields.map(k=>headerLabel(rule.when,k)+' supplied')];
}
function sourceConditions(rule){
 return (rule.sources||[]).map(name=>isSetupRule(rule)?fields.dataSources+' = '+name:name);
}
function setupGroup(version,prefix){
 return (when,rows)=>{
  for(const [key,ids,title,detail,requiredFields=[],sources=[]] of rows){
   const blocks=ids.split(' '),id=prefix+key;
   checkRules.push({id,blocks,when,requiredFields,sources,to:[blocks.at(-1)],title,detail});
   checkIntroduced.set(id,version);
  }
 };
}
// Adapt only verbatim built-in descriptions. Edited tasks and workbook-specific
// mapping notes must survive a switch of axis in either direction.
const axisDetails=new Map();
function applyPeriodAxis(p){
 if(!p.blank)return;
 for(const s of p.stages)for(const t of s.tasks){
  const variants=axisDetails.get(t.id);
  if(variants&&variants.includes(t.detail))t.detail=variants[p.orientation==='Vertical'?1:0];
 }
}
function registerSetupChecks(){
 const adapt=(id,from,to)=>{
  const original=id.startsWith('R.')?modelRules.find(r=>r.id===id).detail:
   modelIndex.get(id.split('.')[0]).block.tasks.find(t=>t.id===id).detail;
  axisDetails.set(id,[original,original.replace(from,to)]);
 };
 adapt('MFormat.1','Stack related schedules in one sheet and align period columns.','Align the dated rows of related schedules and keep measure headings visible.');
 adapt('MFormat.3','horizontal formula consistency','formula consistency down each measure column');
 adapt('MTrend.2','totals and average columns','totals and average rows');
 adapt('MDep.2','investment vintages down rows and reporting periods across columns. Begin each row','reporting periods down rows and investment vintages across columns. Begin each vintage');
 adapt('R.CFILINK','stack Income Statement → Cash Flow Statement → Balance Sheet in aligned period columns','link Income Statement → Cash Flow Statement → Balance Sheet using matching period rows');
 const group=setupGroup(5,'R.SET');
 const plan='Planning only',verify='Verify only',build='Calculate and build';
 const create='Create new model',update='Update existing model';
 const blank='Blank template',partial='Partly filled',filled='Filled model';

 group({calculations:build},[
  ['VALINCOME','MIncomeBasis','Test the income cutoff','Move the cutoff across one receipt in a test copy. Reconcile realized and remaining benefits without counting the receipt twice. Restore the date.'],
  ['VALMARKET','MMarketBasis','Verify sample controls','Toggle a rejected observation in a test copy. Confirm the sample count, eligibility and statistics change consistently and restore the approved selection.'],
  ['VALASSETS','MAssetBasis','Test ownership filters','Trace a partially owned asset through gross and attributable amounts. Confirm consolidation and ownership adjustments apply once.'],
  ['VALDEAL','MDealBasis','Test an unavailable decision','Model an expired right or binding constraint. Verify the model prevents or flags an infeasible outcome and restore the baseline.'],
  ['VALDDM','MDdm','Test the Gordon boundary','In a copy set perpetual growth equal to the cost of equity. Require a visible invalid-case flag and no numerical result, then restore the original rate.'],
  ['VALCAP','MCapIncome','Test the rate denominator','Use a valid cap rate and independently recover the normalized benefit from the indicated value. Verify a zero rate blocks division.'],
  ['VALROYALTY','MRoyalty','Test the royalty base','Set the royalty rate to zero in a copy and verify avoided payments vanish while independent expenses remain visible.'],
  ['VALEXCESS','MExcess','Trace one contributory charge','Change one required return and verify the residual moves by the corresponding charge with the opposite sign. Restore the original rate.'],
  ['VALEVA','MEva','Test a zero spread','Set the operating return equal to the matched cost of capital for one period in a copy. Check that economic profit for that period is zero.'],
  ['VALTRADING','MTrading','Test the peer selection','Exclude one eligible peer and recalculate the sample and summary statistics independently. Ensure rejected peers remain excluded after restoring the baseline.'],
  ['VALDEALS','MPrecedent','Test transaction adjustments','Trace one contingent payment through the price, multiple and target value. Verify a change affects only the intended transaction before recomputing the range.'],
  ['VALNAV','MNav','Test the book-value baseline','Remove revaluations and unrecorded items temporarily. Confirm the result returns to book equity on the same ownership basis.'],
  ['VALREPLACE','MReplace','Rebuild a replacement estimate','Change the unit quantity in a copy. Check variable installation costs, independent fixed charges and obsolescence separately.'],
  ['VALSALE','MLiquidate','Test a shortfall','Reduce proceeds below a senior claim. Verify the shortfall is explicit and no lower-priority recovery uses the same cash.'],
  ['VALOPTION','MOption','Test the exercise boundary','Rebuild the expiry payoff just below and above the exercise threshold. Check that an expired right contributes no subsequent exercise value.'],
  ['VALFIELD','MField','Test the chart links','Move one supported endpoint in a copy. Verify the correct bar moves, then remove the endpoint and confirm the missing range cannot display as zero. Restore the baseline.']
 ]);

 group({calculations:build},[
  ['FPACLOSE','MPlanCycle','Test a close in a disposable copy','Close a partial quarter, rerun and restore. Confirm the frozen budget stays fixed and quarterly actuals advance only once.'],
  ['FPACASE','MCaseImpact','Change the case without overwriting the baseline','Exercise each supported case with one selector. After restoration compare the driver cells and all result deltas to the original base.'],
  ['FPAPACKAGE','MZeroBase','Test a funding request','On a copy change the minimum service requirement. Only the relevant package cost should move. The approval must remain independent.'],
  ['FPASPLIT','MSpendPlan','Test a partial approval','Phase a supported partial award. Compare the funded and deferred totals to the request and restore the prior approval.'],
  ['FPACONSOL','MAop','Test a department replacement','Replace a draft submission in a copy. Require the original to drop out of the rollup and unrelated departments to remain fixed.'],
  ['FPAPRICE','MPricing','Test a single price adjustment','Change a segment discount in a copy. Recompute net unit price and group contribution, then restore the base discount.'],
  ['FPAHIRE','MWorkforce','Test a postponed hire','Delay a start to the next period and restore it. Verify paid and productive hours separately through the end of the ramp.'],
  ['FPAPORT','MAllocation','Test the capital limit','On a copy vary the capital ceiling across a documented commitment. Verify the shortfall and keep approvals unchanged.'],
  ['FPAMAP','MMapping','Test an unmapped key offline','On a disposable extract isolate one unmatched code. Preserve its original amount in the exception total and restore the mapping.'],
  ['FPALOAD','MRefresh','Simulate a refresh failure offline','On a copy interrupt one input. Preserve the last good dataset and verify that rerunning the same batch cannot duplicate it.'],
  ['FPAREPORT','MParallel','Simulate an out-of-tolerance report','Test an offsetting pair on an offline copy. Both exceptions must remain visible despite a zero total difference. Restore the original inputs.']
 ]);

 // Starting point. Map evidence and formulas before relying on existing results.
 group({model:'No model yet'},[
  ['NEWINPUT','MInputs','Establish the opening input list','Distinguish opening balances supported by records from new assumptions. For each missing opening value, identify the evidence needed before the first projected period can run.'],
  ['NEWFORMAT','MFormat','Define the conventions for a first release','Specify how to identify the first version, editable inputs, calculation areas and unresolved checks. Test whether a reviewer can locate each without an earlier workbook.'],
  ['NEWOPEN','MIs MCf MBs','Establish the first linked period','Identify the opening balance sheet and beginning cash required by the first cash bridge. Flag any missing opening balance before treating a difference as current-period activity.']
 ]);
 group({model:blank},[
  ['BLANKINPUT','MInputs','Distinguish empty input cells from formula slots','Map one required value to its intended editable location. Flag missing labels, validation restrictions, protected cells and empty cells reserved for formulas.'],
  ['BLANKFORMAT','MFormat','Preserve the template structure','Identify fixed labels, names, protected ranges, styles and print boundaries. Check whether the requested periods fit without displacing a reserved subtotal or signature area.'],
  ['BLANKTIME','MTime','Match template slots to reporting dates','Count available historical and forecast slots separately. Identify unused placeholders and where an extra period would collide with a total or a fixed heading.'],
  ['BLANKSTATEMENTS','MIs MCf MBs','Map statement links before figures arrive','Trace the intended source and destination cells for net income, retained earnings and closing cash. Flag placeholder zeros that would make a missing link look balanced.']
 ]);
 group({model:partial},[
  ['PARTINPUT','MInputs','Check the edge of each populated range','Compare the last supported entry with the next blank and the first later entry. Flag holes inside the series and distinguish provisional overrides from inherited formulas.'],
  ['PARTACTUAL','MActuals','Identify incomplete close periods','Check completeness by entity and account before accepting the latest populated month as closed. Record partial loads and the last fully reconciled date.'],
  ['PARTFORE','MForecast','Locate interrupted forecast formulas','Identify missing links inside the projection and partial periods at its edge. Trace where a copied formula would replace an approved override.'],
  ['PARTSTATEMENTS','MIs MCf MBs','Find the last complete statement set','Compare the last populated period on each statement. Trace the first incomplete cross-statement link and flag any apparently balanced period that depends on a blank.']
 ]);
 group({model:filled},[
  ['FILLINPUT','MInputs','Trace existing overrides','Compare a populated input with its source and the formulas using it. Flag stale links, duplicated inputs and hardcoded results that bypass the current assumption.'],
  ['FILLDRIVERS','MDrivers','Record the baseline driver state','Identify the active switches, overrides and effective periods behind the supplied results. Flag any displayed assumption that differs from the value the model uses.'],
  ['FILLFORE','MForecast MRevision','Separate the supplied forecast from the revision','Record the supplied vintage, horizon and assumption set before comparing changes. Distinguish a changed forecast from a restated baseline or an added period.'],
  ['FILLSTATEMENTS','MIs MCf MBs','Capture existing statement exceptions','Record any cash, equity or balance discrepancies already present in the supplied statements by period. Distinguish inherited differences from those caused by proposed changes.']
 ]);

 // Scope. The planning default alone adds no tasks to an unconfigured project.
 group({model:blank,calculations:plan},[
  ['PLANBLANK','MInputs','Specify the first input test without populating it','List the source, target cell, expected unit and pass criterion for one example input. Leave the example value and all dependent results open.']
 ]);
 group({model:partial,calculations:verify},[
  ['VERIFYPART','MInputs MActuals','Limit verification to supported history','Reconcile the intersection of populated inputs and complete closed periods. Report excluded accounts and dates separately and leave unsupported differences unquantified.']
 ]);
 group({calculations:verify},[
  ['VERIFYINPUT','MInputs','Independently check a material input','Reproduce one conversion from the original evidence outside the model. Report the observed value, independent value and difference without editing the input.'],
  ['VERIFYSTATEMENTS','MIs MCf MBs','Verify a closed period independently','Using source amounts outside the workbook, reconstruct the movement in cash and retained earnings. Compare each with its reported change and locate the first unexplained difference.'],
  ['VERIFYBUDGET','MBudget','Check the approved budget independently','Sum one department across months from the approved detail. Compare it with both the annual target and the reported department total. Isolate rounding from missing allocations.'],
  ['VERIFYFORE','MActuals MForecast','Verify the forecast rollover independently','Reconstruct a full-year figure from the frozen actuals and remaining outlook. Compare it with the published total and identify any omitted or double-counted month.'],
  ['VERIFYVAR','MVariance','Reproduce the variance independently','Start from the two original observations and reconstruct their signed difference outside the bridge. Compare the attributed effects with that difference and report the residual.'],
  ['VERIFYCASH','MCashPlan','Reconstruct the lowest cash point','Use dated movements to reproduce the minimum available balance and its date independently. Compare with the reported low point and identify the first timing discrepancy.'],
  ['VERIFYGRID','MSensitivity','Check an off-center result without changing inputs','Use the recorded axis values to reproduce one non-base outcome outside the source. Compare with the published cell and identify any stale assumption.'],
  ['VERIFYDCF','Bdcf','Reproduce a discounted value independently','Derive the timing factors from dates and the stated rate outside the model. Compare the explicit and continuing portions separately with the reported present value.'],
  ['VERIFYPROJECT','MProjectReturn','Cross-check project economics outside the model','Reproduce the dated net present value from the original cash series including the initial investment. Compare the result and the decision at the stated hurdle.'],
  ['VERIFYLBO','MFunding MSweep MReturns','Independently trace sponsor proceeds','Start with equity funded at close. Trace dated distributions and debt still outstanding at exit to the recorded sponsor proceeds. Reproduce the reported multiple without changing the supplied case.'],
  ['VERIFYCREDIT','MService MCovenant','Verify the lender test from its definition','Use the documented test window and permitted adjustments to reproduce the coverage result separately. Compare the reported headroom and breach flag at the stated threshold.'],
  ['VERIFYMERGER','MStandalone MCombined MEps','Rebuild the per-share comparison','Use the original diluted share counts and attributable earnings to reconstruct standalone and combined earnings per share. Report any gap in the stated accretion or dilution.']
 ]);
 group({calculations:build},[
  ['BUILDINPUT','MInputs','Test the authorized input path','For one supported input compare the authorized result with its source after conversion. Check that every dependent use resolves to that input and that unavailable values remain visibly open.'],
  ['BUILDLINK','MIs MCf MBs','Test recalculation across all three statements','In an isolated test of the authorized model, trace a timing change in a collection through receivables and cash while holding recorded sales constant. Confirm the balance check still passes and restore the baseline.'],
  ['BUILDFORE','MActuals MForecast MRevision','Test a repeat of the forecast roll','Using the same closed extract and forecast version twice in a test, check that the horizon advances only once, history stays frozen and the revision bridge is unchanged on the repeat.'],
  ['BUILDLOOP','MDebt MSweep','Test the interest and repayment sequence','Trace available cash, interest and principal in order. Check a constrained period for circular dependence and verify that repeated recalculation produces the same residual cash and debt.'],
  ['BUILDGRID','MScenario MSensitivity','Restore the selected case after calculation','Record the active case and one reference result before evaluating the grid. Restore the original selections and compare the recalculated output with that reference.'],
  ['BUILDCASH','MReceipts MPayments MCashPlan','Test settlement timing in the authorized forecast','Move one receipt and one payment across a period boundary in an isolated test. Check the interim cash effect and unchanged cumulative movement after both settle, then restore the baseline.'],
  ['BUILDCREDIT','MService MCovenant MCredit','Test the credit warning at the boundary','In an isolated test, compare outcomes just inside, at and outside the documented covenant limit. Verify the warning date and assessment follow the agreed treatment of equality. Restore the base case.']
 ]);

 // The three statements can also be selected without supporting schedules.
 group({method:'Bottom-up'},[
  ['BOTTOMLINK','MIs MCf MBs','Trace a delivered unit through the statements','Follow the sale and cost of one delivered unit through profit, collections and the remaining balances. Reconcile the timing difference between earnings and cash without introducing a second sales estimate.']
 ]);
 group({method:'Top-down'},[
  ['TOPLINK','MIs MCf MBs','Check what the earnings target requires','Trace the implied sales and margin through operating assets, cash generation and required financing. Identify the first period in which the target relies on unsupported funding.']
 ]);
 group({method:'Hybrid'},[
  ['HYBFORELINK','MIs MCf MBs','Use one governing forecast throughout the statements','Check that earnings, cash movements and closing balances reflect the same chosen forecast. Trace one difference between the market and operating estimates to the resulting liquidity effect.']
 ]);
 group({platform:'Excel'},[
  ['EXCELLINK','MIs MCf MBs','Check references between Excel statements','Inspect the formula precedents for a linked earnings figure and closing cash. Verify that both resolve to the intended sheet, workbook and period after any approved sheet copy or rename.']
 ]);
 group({platform:'Google Sheets'},[
  ['SHEETSLINK','MIs MCf MBs','Test the statement links in Sheets','Trace one linked range through the three statements. Check that a blank, blocked or loading reference stays visible as an exception instead of producing a false zero difference.']
 ]);
 group({platform:'Numbers'},[
  ['NUMLINK','MIs MCf MBs','Inspect references across Numbers statement tables','Trace earnings and cash by sheet, table and label. Check that identical row labels in different tables cannot select the wrong balance when a period is added.']
 ]);
 group({outputAction:create},[
  ['CREATELINK','MIs MCf MBs','Check independence of the new statements','Identify which historical balances depend on the supplied evidence. Verify that projected earnings, cash and equity link within the proposed model and do not rely on results in a prior file.']
 ]);
 group({outputAction:update},[
  ['UPDATELINK','MIs MCf MBs','Identify the boundary of the statement update','List the affected lines and periods on each statement. Trace any change crossing the requested boundary to its dependent formulas and flag an unintended change to closed history.']
 ]);

 // The output action describes intent, even in read-only modes.
 group({outputAction:create},[
  ['CREATEINPUT','MInputs','Separate evidence from the new model','Identify which inputs are dated snapshots and which require a refreshable link. Check that each input can be traced without using the proposed output as its own source.'],
  ['CREATEDATA','MData','Prevent a new output from re-entering the source set','Compare the intended output with the source register, including folder-based imports. Flag any path or filename pattern that could include the generated model in a later refresh.'],
  ['CREATEFORMAT','MFormat','Check the proposed delivery as a stand-alone model','Check the proposed file name, version and delivery format. Identify missing supporting files, references to temporary locations and any dependency on the author’s local settings.']
 ]);
 group({outputAction:update},[
  ['UPDATEINPUT','MInputs','Bound the input changes','List the intended editable inputs and the linked or protected values outside scope. Compare proposed changes with any existing overrides and flag an ambiguous destination.'],
  ['UPDATEDATA','MData','Separate update targets from evidence','Resolve the intended target and each source to an identifiable version. Flag any import whose evidence would change as a side effect of the proposed update.'],
  ['UPDATEFORMAT','MFormat','Check that unrelated workbook features survive','Record the existing named ranges, validation rules, protections and external links at risk. Specify a before-and-after comparison for items outside the authorized scope.'],
  ['UPDATETIME','MTime','Review the effect of extending the timeline','Locate formulas, charts and totals tied to fixed endpoints. Identify exactly which endpoints would move and which historical dates must remain fixed.'],
  ['UPDATEROLL','MActuals MForecast','Protect closed periods during a roll','Compare the proposed replacement window with the last closed date. Identify restatements separately, preserve the prior outlook and check for gaps at both ends of the rolling horizon.'],
  ['UPDATEBUDGET','MBudget MVariance','Keep the approved comparator fixed','Identify the approved budget version used in the bridge. Check that proposed changes affect only the intended comparison series and retain the original target for each line.'],
  ['UPDATEVALUE','Bdcf MValue','Isolate the effect of a valuation update','Distinguish a new valuation date from changes in forecast assumptions, discounting and claims. Test whether any prior-date cash or debt remains in the revised equity bridge.'],
  ['UPDATEDASH','MDash','Check the scope of downstream changes','List the displayed metrics expected to change and one unaffected control. Trace hidden filters, stale cached results and fixed chart ranges that could conceal an update.']
 ]);
 group({outputAction:update,calculations:plan},[
  ['PLANUPDATE','MFormat','Specify a reversible change plan','Describe the proposed ranges, rollback point, review steps and acceptance criteria. Leave the workbook untouched and all execution tests open.']
 ]);
 group({outputAction:update,calculations:verify},[
  ['VERIFYUPDATE','MInputs','Report proposed corrections without applying them','Record the current reference, evidence, expected value and affected dependent outputs in the review notes. Keep the target and its inputs unchanged.']
 ]);
 group({outputAction:update,calculations:build},[
  ['BUILDUPDATE','MFormat','Verify the authorized revision after saving','Only after target and backup checks pass, compare the saved revision with the preserved version. Report unexpected changes outside the approved ranges and confirm recovery remains possible.'],
  ['BUILDUPDATELINK','MIs MCf MBs','Compare linked statements with the preserved version','For a permitted update, reconcile changes in earnings, cash and equity to the authorized edits. Confirm that all unaffected periods still match the preserved version.']
 ]);
 group({outputAction:create,model:filled},[
  ['CLONE','MInputs MFormat','Check the baseline before any redesign','Define a control case with the supplied inputs and results. Identify any changes caused solely by moving the model, including references that still resolve to the old file.']
 ]);

 // Target environment. These depend on Build in, never the source format.
 group({platform:'Excel'},[
  ['EXCELTIME','MTime','Check Excel date anchors','Inspect the first date, a year boundary and the last projected date as underlying dates. Check that period labels follow the calendar when the initial anchor changes.'],
  ['EXCELFORMAT','MFormat','Inspect workbook calculation and links','Record the calculation mode, external links and workbook versus sheet name scope. Flag a result that relies on a cached value or an unavailable linked workbook.'],
  ['EXCELGRID','MSensitivity','Verify Excel sensitivity references','Trace the result cell and the input associated with each axis. Check a corner independently and flag a stale table if its results do not reflect the active assumptions.'],
  ['EXCELDEBT','MDebt MCf','Review interest and cash circular references','Trace the interest basis through cash flow and any financing draw. Identify reliance on iteration, its documented convergence test and the result if iteration is unavailable.'],
  ['EXCELRET','MInvestment MProjectReturn','Inspect Excel cash-flow date ranges','Check the cash and date ranges have identical endpoints. Trace how the initial outflow is treated in the chosen periodic or dated formula and ensure it enters once.']
 ]);
 group({platform:'Google Sheets'},[
  ['SHEETSTIME','MTime','Check dates in the target sheet locale','Test an ambiguous calendar date and a timestamp near period end in the intended spreadsheet locale and time zone. Flag any change of reporting month.'],
  ['SHEETSINPUT','MInputs','Check access to linked sheet inputs','For any cross-file reference, identify the supplying file, range and expected viewer access. Flag loading errors, mismatched ranges and hidden error substitutions without expanding sharing.'],
  ['SHEETSGRID','MSensitivity','Check each Sheets sensitivity calculation','Trace two different grid positions to their row and column drivers. Check that simultaneous results use their own coordinates and do not depend on a shared mutable case.'],
  ['SHEETSFORMAT','MFormat','Inspect collaborative edit boundaries','Compare protected ranges and intended editable inputs with the proposed reviewer roles. Check that a reviewer can inspect the formulas without requesting edit access.']
 ]);
 group({platform:'Numbers'},[
  ['NUMINPUT','MInputs','Resolve Numbers table references','Trace one reference across named tables. Check that repeated column labels resolve to the intended sheet, table and row and exclude header and footer cells.'],
  ['NUMTIME','MTime','Check dates across Numbers tables','Compare the period headers of adjacent tables and the first projected date. Check that adding a period preserves date order and excludes summary rows.'],
  ['NUMFORMAT','MFormat','Review the Numbers canvas and export','Check table placement, visible labels and print boundaries. If delivery requires conversion, compare representative formulas and one control total before and after export.'],
  ['NUMTREND','MTrend','Verify chart data by table name','Trace the chart categories and a plotted series to the intended table. Check that period labels stay aligned when a row or column is appended.']
 ]);
 group({platform:'Python'},[
  ['PYINPUT','MInputs','Check the Python input schema','Define the expected types, unique keys and permitted nulls. Check that identifiers retain leading zeros, dates parse consistently and missing values stay distinct from zero.'],
  ['PYDATA','MData','Check that the run can be reproduced','Identify the approved input versions, configuration and package versions. Define how a repeat run on the same inputs is compared without modifying the original datasets.'],
  ['PYROLL','MActuals MForecast','Test the Python cutoff join','Check index uniqueness and date normalization before joining actuals to projections. Inspect unmatched periods and verify the first forecast follows the final closed observation exactly once.'],
  ['PYCASE','MScenario','Test for shared state between cases','Compare a case evaluated alone with the same case evaluated after a different scenario. Check for in-place input mutations and record any random seed needed for comparison.'],
  ['PYLINK','MIs MCf MBs','Check statement indexes before arithmetic','Compare entity, period and scenario keys before combining statement tables. Detect dropped or duplicated rows and reject a reconciliation that passes only because missing values were filled with zero.'],
  ['PYFORMAT','MFormat','Separate calculation logic from report rendering','Trace one exported result to its calculation table and inputs. Check that formatting or rounding in the reporting step cannot feed back into the underlying calculation.']
 ]);
 group({platform:'Other'},[
  ['OTHERFORMAT','MFormat','Confirm the delivery environment','Identify the target application and version from the delivery instructions. Test one representative formula, a period reference and an exception indicator for compatibility.']
 ]);
 group({platform:'Excel',orientation:'Horizontal'},[
  ['EXCELHORIZ','MDrivers MRevenue','Trace mixed references across the sales row','Compare the first two projected sales formulas. Verify that the period reference advances one column while the intended driver row and any global assumption remain anchored.']
 ]);
 group({platform:'Python',orientation:'Hybrid'},[
  ['PYPIVOT','MInputs MTime','Reconcile the reporting pivot','Check duplicate index keys before reshaping. Trace a source row into its period column and compare control totals before and after pivoting, including missing periods.']
 ]);

 // Period axis, forecast basis and build order are three independent choices.
 group({orientation:'Horizontal'},[
  ['HORIZTIME','MTime','Test the timeline across columns','Compare adjacent date headers at a fiscal year boundary. Verify that moving one column advances one reporting interval and skips no period after a subtotal.'],
  ['HORIZROLL','MActuals MForecast','Test the first rolling forecast column','Trace the first forecast formula to the adjacent final actual and the last projection to its own drivers. Check that rolling right one period leaves historical columns fixed.'],
  ['HORIZLINK','MIs MCf MBs','Verify statement column alignment','Compare the period headers above linked earnings, cash and closing balances in the first and last projection columns. Flag any reference displaced by a column or an inserted total.'],
  ['HORIZDEP','MDep MAssets','Check the diagonal of the investment schedule','For two investment vintages, trace the first eligible charge to the correct date column. Verify that copied references advance the reporting date without moving the service date for that vintage.'],
  ['HORIZCASH','MCashPlan','Carry cash across the period columns','Compare the closing balance in one column with the opening balance in the next. Check the link across a month end and confirm any subtotal column is bypassed.'],
  ['HORIZTREND','MTrend','Check chart expansion to the right','Compare the endpoints of the label row and each value row. Confirm the newest period is included once and a trailing average is excluded.']
 ]);
 group({orientation:'Vertical'},[
  ['VERTTIME','MTime','Test chronological order within each series','Sort a test series by date within its reporting key. Check that rollover uses the preceding period of the same series and restarts correctly at an entity or scenario change.'],
  ['VERTINPUT','MInputs','Check the row grain of imported values','Compare the number of rows per reporting key with the expected grain. Reconcile split records before linking a measure and flag a many-to-many match.'],
  ['VERTROLL','MActuals MForecast','Test the row where history becomes forecast','For each entity and case, locate the last actual and the next dated projection. Check for overlapping dates, missing intervals and forecast rows that reuse a closed-period label.'],
  ['VERTLINK','MIs MCf MBs','Join statements by period down the rows','Use a row per period and link by entity, date and case. Compare an earnings, cash and equity link after reordering rows to detect reliance on physical row positions.'],
  ['VERTBUDGET','MBudget','Check vertical budget subtotals','Group detail rows by department and fiscal year. Verify that subtotal and annual target rows are excluded from the sum of monthly budget records.'],
  ['VERTDEBT','MDebt','Restart the debt balance for each instrument','Trace the first row of each instrument to its own opening balance. Check the next row by instrument and date to detect balances carried over from a different facility.'],
  ['VERTDEP','MDep','Orient the depreciation waterfall by date','For a vintage schedule with dates down rows, track vintages in separate columns or by a vintage key. Test the first and last eligible rows for each asset group.'],
  ['VERTFORMAT','MFormat','Review the model down the period axis','Inspect formula consistency down each measure column. Confirm date labels, filter ranges and repeated report headers still identify the correct row at a page break.'],
  ['VERTTREND','MTrend','Check chart ordering after filtering rows','Trace dates and measures through a filter or sort. Verify that each displayed value remains paired with its own date and that a filtered gap is visible.']
 ]);
 group({orientation:'Hybrid'},[
  ['HYBTIME','MTime','Match source dates to report columns','Map a period-end source row and the next opening row to their report columns. Check that each date falls in one interval and that missing dates remain visible.'],
  ['HYBINPUT','MData MInputs','Trace long-form evidence into the report','Follow one source key through the row-to-column transformation. Reconcile its grouped amount with the report intersection and identify duplicate keys or silently discarded records.'],
  ['HYBROLL','MActuals MForecast','Check the pivot at the forecast boundary','Reconcile the last historical column to closed rows only. Verify the first forecast column uses the selected vintage and no source row feeds both sides of the cutoff.'],
  ['HYBLINK','MIs MCf MBs','Test stock and flow aggregation across layouts','Compare period movements from the dated rows with the income and cash flow columns. Trace closing cash and balances to the matching end date and flag sums of successive snapshots.'],
  ['HYBDASH','MDash','Reconcile the horizontal view to its rows','Trace a displayed value back to the underlying dated records using the same filters and active case. Check that a new period adds one column and leaves historical values intact.']
 ]);
 group({method:'Bottom-up'},[
  ['BOTTOMDRIVERS','MDrivers','Check the units of each operating assumption','Follow one activity unit through frequency, utilization and realized price or cost. Flag mismatched time bases and any adjustment already embedded in another driver.'],
  ['BOTTOMREVENUE','MRevenue','Test the sales build by segment','Reconstruct one segment from delivered units and realized net price. Reconcile segment totals to sales and check that returns, discounts and constrained volume are reflected once.'],
  ['BOTTOMCOST','MCosts','Test cost behavior at different volumes','Trace usage per unit and purchase cost to variable expense. Check a low-volume period for fixed commitments and a higher-volume period for step costs.'],
  ['BOTTOMSTAFF','MStaff','Reconcile payroll to active positions','Bridge opening roles through starts, exits and paid fractions to funded positions. Check one mid-period hire for proration and avoid counting an open role twice.'],
  ['BOTTOMPIPE','MPipeline MRevenue','Translate pipeline cohorts into recognized sales','Trace one cohort from eligible opportunities through conversion and delivery to recognized revenue. Check the lag and ensure an already booked win leaves the open pipeline.'],
  ['BOTTOMOPER','MOperating MRevenue MCosts','Check the same unit through both schedules','Trace a change in one operating unit through net sales and incremental costs. Explain any different volume basis, yield loss or inventory timing between the two.'],
  ['BOTTOMBUDGET','MBudget','Test the department roll-up','Reconcile local activity plans with the consolidated budget after interdepartmental eliminations. Separate unallocated corporate items and flag duplicate cost ownership.'],
  ['BOTTOMCASH','MReceipts MPayments MCashPlan','Tie dated obligations to the cash outlook','Trace outstanding items to settlement dates, including partial payments. Verify that existing obligations and projected new items do not overlap in the first forecast interval.'],
  ['BOTTOMASSETS','MAssets','Trace capacity additions to investment','Match the required operating capacity to existing capacity and dated additions. Check lead times and identify any spending counted in both maintenance and expansion.'],
  ['BOTTOMSYN','MSynergy','Trace initiatives to the synergy total','Check the start date, owner and ramp for each initiative. Reconcile the total after removing duplicate savings attributed to more than one team.']
 ]);
 group({method:'Top-down'},[
  ['TOPDRIVERS','MDrivers','Check the market assumption hierarchy','Separate market growth, addressable share and company penetration. Check the denominator and effective date of each percentage and flag a growth factor applied twice.'],
  ['TOPREVENUE','MRevenue','Translate the sales target into implied share','Compare projected net sales with the addressable market on the same product, geography, period and currency basis. Explain any share gain and test the units needed at the assumed price.'],
  ['TOPCOST','MCosts','Check the cost envelope implied by margin','Translate the target margin into an allowable cost base. Compare it with unavoidable commitments and identify the savings or productivity change needed to close a gap.'],
  ['TOPSTAFF','MStaff','Check the staffing implied by the payroll envelope','Translate the target spend into affordable paid roles on a consistent cost basis. Compare with minimum coverage and committed hires before assuming a reduction.'],
  ['TOPPIPE','MPipeline MRevenue','Test pipeline coverage of the sales target','Work back from the revenue target through delivery lags, deal size and win rate to required eligible pipeline. Compare with actual coverage by cohort and flag a shortfall.'],
  ['TOPBUDGET','MBudget','Reconcile allocations to the approved ceiling','Trace annual targets to departments and periods using documented weights. Check that weights exhaust the allocable amount and that reserves and rounding are accounted for once.'],
  ['TOPFORE','MActuals MForecast','Check the remaining run rate','Deduct closed results from the full-period target. Compare the required remaining pace with seasonality and the open horizon, leaving reported history fixed.'],
  ['TOPCASH','MCashPlan','Check the timing behind an aggregate cash target','Trace the aggregate target to dated inflows and outflows. Flag an interim funding gap that an end-of-period target could conceal.'],
  ['TOPSYNERGY','MSynergy','Check the savings target against the eligible base','Compare the target percentage with the costs that can actually be addressed. Exclude protected or overlapping items and identify the realization implied by the deadline.']
 ]);
 group({method:'Hybrid'},[
  ['HYBREVENUE','MRevenue','Bridge market sales to operating sales','Compare the two estimates by segment. Attribute the difference to market size, penetration, volume and net price. Identify the controlling series and keep the other as a challenge.'],
  ['HYBCOST','MCosts','Bridge the cost envelope to resource needs','Compare allowed costs at the target margin with costs implied by activity and fixed commitments. Split the gap into rate, productivity and volume effects.'],
  ['HYBBUDGET','MBudget','Reconcile central targets and local plans','Compare each departmental request with its allocated target. Record agreed changes and any unallocated gap separately so the same adjustment is not applied at two levels.'],
  ['HYBFORE','MForecast MRevision','Separate a method change from a forecast revision','Hold the prior assumptions and horizon fixed while comparing the two methods. Identify how much of the revision reflects a change in the governing method.'],
  ['HYBOPER','MOperating MPipeline MRevenue','Test independence of the revenue challenge','Trace the conversion and operating build back to observed evidence. Flag a circular comparison if volume or conversion was inferred from the very sales target used to validate it.'],
  ['HYBCASE','MDrivers MScenario','Check both forecasts under the same case','Compare the market and operating estimates under each scenario with consistent case definitions. Flag a case that silently switches the governing estimate or blends them twice.']
 ]);

 group({direction:'Top to bottom'},[
  ['FIRSTDASH','MDash','Trace the decision page down to its support','Start with a displayed result and its stated decision. Trace every supporting reference down to an assumption or source and flag a result entered directly into the summary.'],
  ['FIRSTFORMAT','MFormat','Check summary-first navigation','Follow a reviewer from the first reported result to its detailed calculation and back. Check that section labels, navigation links and the print order preserve this path.'],
  ['FIRSTLINK','MIs MCf MBs','Trace a reported balance back to its causes','Start at closing cash, follow the net movement to the cash flow statement and trace its earnings contribution to the income statement. Identify the first unsupported reference.'],
  ['FIRSTDCF','Bdcf MValue','Work back from the reported equity value','Trace the reported claim back through cash, debt and other adjustments to the discounted cash flows. Check that the headline value is a linked output and never a valuation input.'],
  ['FIRSTDRIVER','MDrivers MInputs','Check that visible drivers have supporting inputs','For each decision-critical driver shown first, locate its supporting value or documented assumption below. Flag conflicting editable copies and any output used as its own precedent.']
 ]);
 group({direction:'Bottom to top'},[
  ['LASTDASH','MDash','Follow detail up to the decision page','Select a detail total and trace each aggregation up to its displayed result. Check for omitted categories, duplicated subtotals and an exception hidden by aggregation.'],
  ['LASTFORMAT','MFormat','Check detail-to-summary navigation','Start at a detailed calculation and locate its linked result above. Verify the upward references survive grouping and that the summary does not feed back into its source.'],
  ['LASTLINK','MIs MCf MBs','Follow earnings through the linked statements','Trace a detail amount through net income, operating cash and closing balances to the reported statement totals. Flag a subtotal taken from an intermediate row or counted twice.'],
  ['LASTDCF','MFcf Bdcf MValue','Trace free cash flow up to equity value','Follow one forecast cash flow through its discount factor, aggregate value and equity bridge. Confirm it appears once and uses the same claim and valuation date throughout.'],
  ['LASTDRIVER','MDrivers MInputs','Follow detailed inputs into the active driver','Trace one raw assumption through its conversion and case selection to the active driver. Confirm the summary refers to that result and cannot overwrite its input.']
 ]);
 group({direction:'Top to bottom',method:'Bottom-up'},[
  ['FIRSTBOTTOM','MRevenue MDash','Keep the displayed target separate from the operating build','Trace summary revenue down to its unit and price calculation. Confirm that a displayed target is a comparator and cannot force a balancing volume or price.']
 ]);
 group({direction:'Bottom to top',method:'Top-down'},[
  ['LASTTOP','MBudget MDash','Preserve the target while aggregating the plan','Follow the allocated amounts up to the displayed budget. Check the variance against the original target before rounding and ensure that the roll-up cannot reset the target.']
 ]);

 // Free-text settings trigger on presence alone. Never echo private paths in checks.
 group({},[
  ['WORKSPACE','MData','Resolve source references from the workspace','Resolve a sample relative reference from the stated workspace root. Flag missing parent folders, unexpected destinations and same-name files from different folders. Confirm the intended file version before use.',['workspace']],
  ['SOURCE','MData','Check the additional source location','Identify which evidence comes from the additional location. Compare names, versions and periods with the source register to detect a second copy or a conflicting version.',['source']],
  ['BOOK','MInputs','Check the starting workbook identity','Match the named workbook or URL to the entity, reporting period and expected input locations. Flag an obsolete version or a similarly named file before relying on it.',['modelFile']],
  ['DATE','MTime','Check the as-of boundary','Locate the as-of date within the reporting calendar. Identify partial periods and distinguish the last completed interval from the date of the model.',['date']],
  ['DATEACT','MActuals','Check information available at the cutoff','Compare posting and release dates with the stated as-of date. Identify late entries and restatements unavailable on that date before accepting them as actuals.',['date']],
  ['DATEDCF','Bdcf','Anchor the first discount interval','Compare the first expected payment date with the stated as-of date. Check any stub period and exclude cash flows already realized at the valuation date.',['date']],
  ['DATECLAIMS','MValue','Align claims with the valuation date','Compare the dates of debt, cash and shares with the as-of date. Explain material changes between the latest reported balances and that date.',['date']],
  ['DATECREDIT','MCovenant','Distinguish observation and covenant test dates','Locate the most recent applicable test and the next contractual date relative to the as-of date. Separate observed compliance from forecast headroom.',['date']],
  ['UNITINPUT','MInputs','Apply the stated reporting units once','Trace one input in original units to the declared currency and scale. Identify the conversion rate and date where needed, and keep ratios and counts outside monetary scaling.',['currency']],
  ['UNITLINK','MIs MCf MBs','Check units across statement links','Trace earnings and closing cash across all three statements in the declared scale. Check for a second conversion at the destination and distinguish display rounding from a true discrepancy.',['currency']],
  ['UNITDASH','MDash','Match displayed units to the brief','Check the displayed currency and magnitude against the stated reporting basis. Verify that percentages, per-share amounts and absolute figures have separate labels.',['currency']],
  ['UNITRATE','MDiscount Bdcf','Match currency to the discount basis','Compare the specified currency with the cash flows and the currency basis of the discount rate. Flag a mixed basis or a scale conversion embedded in a percentage.',['currency']],
  ['DECISION','MDash','Test the stated decision threshold','Locate the metric, direction of comparison and threshold on the decision page. Check how equality and an unavailable result are represented and identify the case behind the conclusion.',['decision']],
  ['DECISIONGRID','MSensitivity','Check whether the range covers the decision','Compare the stated decision threshold with the tested output range. Identify adjacent cases on either side or report that the threshold is outside the supported range.',['decision']],
  ['DECISIONPROJECT','MProjectReturn','Match the investment test to the requested decision','Identify which return measure and hurdle govern the stated decision. Flag conflicting signals across measures and show whether the conclusion changes at the boundary.',['decision']],
  ['DECISIONCREDIT','MCredit','Tie the credit conclusion to the stated test','Identify the borrower metric and downside condition that determine the requested decision. Separate internal thresholds from contractual limits and flag missing evidence.',['decision']],
  ['COVEROWNER','MCover','Verify the owner of the release','Compare the named owner with the preparer and reviewer shown on the cover. Flag outstanding approvals and avoid treating an owner name as evidence of sign-off.',['owner']],
  ['BUDGETOWNER','MBudget','Distinguish budget ownership from approval','Match the named owner to the budget version and unresolved allocations. Identify the evidence of approval separately and flag a target without an accountable owner.',['owner']]
 ]);
 group({outputAction:update},[
  ['SCOPED','MFormat','Match proposed edits to the written scope','Map each requested change to its named tab, range or section. Flag missing targets and any dependent changes that would extend beyond the stated scope.',['destination']]
 ]);
 group({outputAction:create},[
  ['PATH','MFormat','Check the resolved input and output locations','Compare the resolved starting workbook and proposed destination, including aliases and relative paths. Flag an existing target or two references to the same file.',['modelFile','destination']]
 ]);

 // Dated schedule tests and independent checks of reported metrics.
 group({},[
  ['TAXDATE','MTax','Check the tax basis at the as-of date','Compare the effective dates of the supplied tax assumptions with the reporting cutoff. Keep future changes out of prior periods and distinguish accrual dates from payment dates.',['date']],
  ['DEALDATE','MEntry MFunding','Separate the valuation date from closing','Compare the as-of date with the closing date in the funding plan. Account for intervening cash, debt and price adjustments once and identify any items still awaiting settlement.',['date']],
  ['PURCHASEDATE','MPurchase','Check the date of the purchase allocation','Compare the acquisition date with the as-of date and the dates of the supplied valuations. Flag stale measurements and charges attributed to periods before control began.',['date']],
  ['LIQDATE','MLiquidity','Check availability on the stated date','Match current obligations and accessible balances to the same as-of date. Exclude subsequent collections or facility changes from the observed position.',['date']],
  ['GROWDATE','MGrowth','Check comparable elapsed periods','Match the current observation through the as-of date to an equivalent prior interval. Flag a partial period compared with a complete one and any calendar mismatch.',['date']],
  ['FUNDLIMIT','MCapitalNeed','Check the funding trigger against the decision','Compare the stated funding or liquidity threshold with the projected shortfall and available facilities at that date. Identify the first decision point and the unresolved funding amount.',['decision']],
  ['LEVTRIGGER','MLeverage','Match leverage to the decision definition','Compare the debt perimeter, cash deductions and earnings period behind the displayed ratio with the definition in the decision. Flag a threshold applied to a different measure.',['decision']]
 ]);
 group({method:'Bottom-up'},[
  ['BOTTOMWC','MWC','Trace working capital to operating activity','Check one period of receivables, inventories and payables against their own underlying activity and settlement assumptions. Separate volume effects from changes in timing.']
 ]);
 group({method:'Top-down'},[
  ['TOPWC','MWC','Test the implied cash conversion assumptions','Translate a target operating balance into implied days on the corresponding activity base. Compare with payment terms and explain the operational changes needed.'],
  ['TOPTERMINAL','MRevenue MTerminal','Check mature sales against the addressable market','Extend the implied market share through the transition to the first continuing year. Identify any change in share or market definition embedded in the terminal growth assumption.']
 ]);
 group({model:filled},[
  ['EQUITYBASE','MEquity','Check inherited equity movements','Trace the opening reserves and share capital to the supplied close. Identify unexplained prior adjustments before attributing a movement to current earnings or financing.']
 ]);
 group({calculations:verify},[
  ['VERIFYCAPITAL','MCapital','Reconcile invested capital independently','Rebuild operating capital from assets less operating liabilities outside the model. Compare with the financing view and report each classification difference.'],
  ['VERIFYPROFIT','MProfit','Verify the numerator and capital base','Reproduce a reported return using the underlying profit and dated capital balances. Compare with the displayed ratio and isolate any change caused by using closing instead of average balances.'],
  ['VERIFYUTIL','MUtil','Reproduce one days measure','Use the underlying balance, matching activity and actual interval length to check a reported days measure. Trace the effect of a different day count separately.'],
  ['VERIFYDUPONT','MDupont3 MDupont5','Verify both decompositions against direct return','Calculate the return directly from earnings and the applicable equity balance outside the decompositions. Compare both products with that independent result and identify the first inconsistent factor.'],
  ['VERIFYEXIT','MExit MReturns','Reconstruct the sponsor share at exit','Independently bridge the stated exit price to net proceeds after outstanding claims and costs. Apply the agreed ownership terms and compare the result with the final sponsor cash flow.']
 ]);

 // The same setup choices apply when these optional blocks are picked individually.
 group({},[
  ['SCOPEVAL','V1','Check the valuation mandate against the stated decision','Compare the ownership interest, basis of value and intended use with the decision in the brief. Resolve a mismatch before choosing the valuation approach.',['decision']],
  ['DATEVAL','V2','Check the evidence cutoff for valuation','Compare the availability date of each material report with the valuation cutoff. Identify information published later and keep it distinct from the evidence then available.',['date']],
  ['RATEVAL','V6','Check the currency of discount inputs','Compare the stated currency with the rate inputs and projected flows. Identify any benchmark or inflation assumption using a different currency basis.',['currency']],
  ['BRIDGEVAL','V8','Reconcile the equity bridge in the stated scale','Compare the currency and scale of operating value and each claim before translating to a per-share amount. Flag an amount scaled twice.',['currency']],
  ['PEERVAL','V9','Align market observations to the as-of date','Match each peer price to the reporting cutoff and the financial data available at that time. Identify stale observations or financial results published after the cutoff.',['date']],
  ['THRESHOLDVAL','V10','Locate the assumptions that reverse the decision','Trace the stated threshold to the implied price and operating assumptions. Identify which case crosses it and which assumptions must change together.',['decision']],
  ['OWNERPLAN','F1','Confirm who owns the planning decision','Compare the stated owner with the decision maker and reviewer named in the scope. Flag any target or deadline without an accountable person.',['owner']],
  ['WORKPLAN','F2','Check that the historical extract is reproducible','Resolve the named extract from the workspace and identify its version and reporting window. Check that an older file with a similar name cannot replace the intended close.',['workspace']],
  ['TAXPLAN','F7','Check the transition between tax periods','Compare supplied effective dates with the as-of date. Flag a period that spans a change and specify how the applicable amounts are separated.',['date']],
  ['RESERVEPLAN','F8','Check the liquidity decision trigger','Match the requested cash threshold to the available balance definition. Identify the first affected date and any action required before then.',['decision']],
  ['LIMITPLAN','F11','Check the operating threshold on either side','Identify a case on each side of the stated decision threshold. Check the classification at equality and flag a threshold outside the modeled range.',['decision']],
  ['STRESS','Bstress','Link the downside to the decision','Compare the downside outcome with the stated threshold using the same period and units. Identify the earliest point at which the planned action changes.',['decision']],
  ['RAISE','K2','Separate closed funding from proposed funding','Compare the as-of date with the payment and issuance dates. Verify that proceeds and ownership changes awaiting closing remain separate from completed financing.',['date']]
 ]);
 group({model:filled},[
  ['NORMVAL','V3','Trace existing normalizations','Identify adjustments already embedded in reported model results. Reconcile them with the proposed normalization list to prevent a second adjustment to the same item.'],
  ['LEASEPOLICY','K4','Identify inherited lease adjustments','Trace rent and financing adjustments already embedded in the supplied model. Check that the proposed treatment does not capitalize or deduct the same payment twice.']
 ]);
 group({calculations:build},[
  ['CASEPLAN','F4','Check the scenario switch after recalculation','In an isolated authorized test, change the active case and verify the linked outputs move as expected. Restore the initial case and confirm the original results return.']
 ]);
 group({outputAction:update},[
  ['FUNDPLAN','F9','Protect executed transactions during a revision','Compare the proposed revision with settled purchases, draws and repayments. Flag any change to an executed amount or date outside the requested update window.']
 ]);
 group({method:'Bottom-up'},[
  ['CAPACITY','Bcapacity','Compare peak demand with usable slots','Allocate expected volume to peak time windows. Compare the busiest interval with usable capacity after downtime and identify unmet demand.'],
  ['PLANS','Bplans','Test unit economics by plan','Trace active customers, use frequency and realized revenue per plan into the total. Check that a customer moving plans is counted once.'],
  ['KCAP','K0','Check activity per available slot','Trace available hours through booked and delivered units. Verify that cancellations do not create both earned revenue and a second occupied slot.'],
  ['KREC','K1','Roll recurring units by cohort','Trace opening users, new users, churn and plan changes to closing users. Check realized price and the first billable period for one cohort.'],
  ['KEXP','K3','Test the site ramp','Follow each opening date through capacity and adoption to local revenue. Check for transfers from existing sites before adding incremental volume.'],
  ['FSALES','F5','Trace local sales volume to capacity','Compare sold units by resource and time slot with usable capacity. Reconcile delivered units at realized prices to forecast sales.'],
  ['FCOST','F6','Check staffing against the operating plan','Trace activity through time required, paid hours and staffing costs. Flag peak coverage gaps masked by a monthly average.'],
  ['VFORE','V4','Trace operating volume into the mature forecast','Follow unit volumes, realized prices and capacity from the first projection into the final year. Flag growth that exceeds the documented resources.']
 ]);
 group({method:'Top-down'},[
  ['TCAP','Bcapacity','Check capacity required by implied volume','Translate target sales into required peak units at the assumed net price. Compare with usable slots and identify the first constraint.'],
  ['TFSALES','F5','Check the operating feasibility of target sales','Translate market share into required billings and peak throughput. Compare with deliverable volume and identify the pricing or capacity shortfall.'],
  ['TVFORE','V4','Challenge the implied mature market share','Compare forecast sales with the addressable market in the first, transition and mature years. Explain changes in share and identify unsupported growth.']
 ]);
 group({calculations:verify},[
  ['PEERS','Bpeers','Reproduce a peer multiple','Rebuild one peer valuation ratio from dated market data and the underlying financial metric. Compare the numerator and denominator separately with the supplied multiple.'],
  ['OFFER','Bdeal','Verify the implied purchase price','Independently reconstruct the consideration for the stated stake and compare it with the quoted price after documented adjustments.'],
  ['LEASE','Bleases','Verify a contractual payment','Compare one scheduled payment with the signed terms and the corresponding cash amount. Identify any component included twice.'],
  ['VFREE','V5','Reproduce one projected cash flow','Start from the documented operating result and independently trace cash taxes and reinvestment to the reported free cash flow. Record the first unexplained difference.'],
  ['VTERM','V7','Test the continuing value independently','Reconstruct the first continuing cash flow and the terminal amount from the documented assumptions. Compare the result at the same date before discounting.'],
  ['FINTEGRATE','F10','Independently test statement integration','Rebuild the closing cash and retained earnings balances for a complete period outside the workbook. Compare each difference with the balance sheet discrepancy.'],
  ['KREVIEW','K5','Document an independent reproduction','Record the evidence version, reconstruction and discrepancy for one material result before consulting the supplied formula. Preserve the model exactly as reviewed.']
 ]);
 group({outputAction:update},[
  ['ROLL','Bforecast','Check the forecast replacement window','Identify the closed dates that must stay fixed and the first date eligible for replacement. Confirm that a prior vintage remains available for comparison.'],
  ['FCLOSE','F12','Separate the close from the next planning cycle','Compare the planned update window with the signed-off budget and last closed month. Flag changes to either baseline outside the requested scope.']
 ]);
 group({orientation:'Vertical'},[
  ['FROWS','F3','Check row-based controls','Trace a row through sorting, filtering and aggregation. Confirm that validations and control totals follow the reporting key when record order changes.']
 ]);
 group({direction:'Top to bottom'},[
  ['VREVIEW','V11','Trace the recommendation back to the model','Start at the stated conclusion and trace its controlling assumption to the original evidence. Identify any displayed sensitivity that cannot be reproduced from that assumption.']
 ]);
}
