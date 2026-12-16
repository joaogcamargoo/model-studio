// Each test needs at least three distinct setup fields. Rows describe the
// additional risk created by those choices together, not a new model stage.
function registerSetupCombinations(){
 const group=setupGroup(7,'R.SET7');
 const plan='Planning only',verify='Verify only',build='Calculate and build';
 const create='Create new model',update='Update existing model';
 const none='No model yet',blank='Blank template',partial='Partly filled',filled='Filled model';
 const excel='Excel',sheets='Google Sheets',numbers='Numbers',python='Python';
 const horizontal='Horizontal',vertical='Vertical',hybrid='Hybrid';
 const bottom='Bottom-up',top='Top-down',summary='Top to bottom',detail='Bottom to top';

 // Different starting states require different evidence for a reversible change.
 group({model:filled,outputAction:update,calculations:verify},[
  ['CLOSE','MIs MCf MBs','Trace the proposed correction across the last close','Using a separate reconciliation, follow one proposed change through earnings, closing cash and equity into the next opening balances. Report any effect on a closed period or a balance outside the intended change. Leave the supplied statements untouched.'],
  ['COLLECTION','MWC MReceipts MCashPlan','Reconcile revised collections with closing receivables','Outside the model, follow a proposed collection delay from the original settlement date to the revised one. Compare the temporary increase in receivables with the reduction in cash. Flag a cash forecast that both delays the receipt and subtracts the same working capital movement.'],
  ['REPRICE','MDiscount MTerminal Bdcf MValue','Distinguish a rate change from an updated equity bridge','Outside the workbook, apply only the proposed rate change to the saved cash flows and terminal calculation. Compare the resulting equity movement with the proposed revision. Identify any amount attributable to revised claims or a different valuation date.'],
  ['HEADROOM','MDebt MService MCovenant','Rehearse an amendment without revising the lender record','Compare the saved and proposed debt terms at the first affected test date outside the workbook. Distinguish a change in scheduled payments from a change in the covenant definition and flag any apparent revision to an earlier test.']
 ]);
 group({model:filled,calculations:plan,outputAction:update},[
  ['MAPONLY','MDrivers MScenario MDash','Plan how to recover the current case','List the saved selector, manual overrides and dashboard results that must be recorded before a future revision. Describe how to restore and compare that case. Do not switch cases or calculate results during planning.']
 ]);
 group({model:blank,calculations:build,outputAction:create},[
  ['FIRSTFILE','MInputs MFormat','Check the working file before populating the template','Confirm that the authorized destination is distinct from the blank master. In the new file, trace one supported input through its validation and formula cells. Check that names resolve locally and the master remains empty.'],
  ['FIRSTLINK','MIs MCf MBs','Test the first populated period against blank placeholders','In the authorized new file, trace the first supported earnings, cash and equity movements through all three statements. Confirm an empty adjacent period still reports missing evidence and cannot make a reconciliation appear complete.']
 ]);
 group({model:blank,calculations:plan,orientation:horizontal},[
  ['SLOTS','MTime MForecast','Reserve the first forecast rollover in the blank layout','Identify the last historical slot, the first open forecast column and the slot required by the next roll. Flag a collision with a preprinted total or protected range. Leave the dates and values unentered.']
 ]);
 group({model:partial,calculations:verify,orientation:vertical},[
  ['INTERNALGAP','MActuals MVariance','Check the comparison at an internal gap','Using the supplied rows outside the model, compare the same account and period on each side of a missing observation. Report an apparent variance caused by a row shift separately from the unsupported comparison.']
 ]);
 group({model:partial,calculations:build,outputAction:create},[
  ['COPYGAPS','MInputs MDrivers','Check the status of inherited assumptions in the new file','Match each carried-forward provisional driver to the original input and date. In the authorized output, verify that replacing a supported estimate updates its uses while unresolved estimates remain visibly provisional and original overrides are preserved.']
 ]);
 group({model:partial,calculations:build,outputAction:update,orientation:horizontal},[
  ['REPAIRROW','MTime MForecast','Test both ends of a repaired projection gap','After the target and backup are confirmed, compare the repaired columns with the dated formulas on either side. Verify that the first later override still takes effect and the repair has not displaced the next forecast period.']
 ]);
 group({model:none,calculations:plan,method:bottom},[
  ['NEWUNIT','MOperating MRevenue MCosts','Define the minimum evidence for the first unit calculation','Specify a common unit, activity interval, realized price and attributable cost for one pilot segment. Identify incompatible units and missing evidence before designing the roll-up. Leave quantities, margins and totals uncalculated.']
 ]);
 group({model:none,calculations:verify,outputAction:update},[
  ['NOMODEL','MData MInputs','Identify which update comparisons cannot be verified','Separate amounts traceable to source records from changes that need a before-and-after workbook comparison. Record the missing baseline and target as blockers. Do not create a replacement or mark any update as verified.']
 ]);
 group({model:filled,calculations:verify,platform:excel},[
  ['SAVEDVALUES','MInputs MIs','Distinguish saved Excel results from current linked values','Compare one saved earnings subtotal with an independent reconstruction using the dated input evidence. Identify whether an unavailable external link or stale cached result explains the difference without refreshing links or saving the workbook.']
 ]);
 group({model:partial,calculations:verify,method:bottom},[
  ['MISSINGCOHORT','MPipeline MRevenue','Identify how much of the sales forecast has cohort support','Separately reconstruct revenue from cohorts with complete conversion, timing and price evidence. Compare it with the populated sales total and flag any residual that depends on missing cohort inputs. Do not allocate the gap.']
 ]);
 group({model:filled,calculations:verify,direction:summary},[
  ['OLDSTATUS','MCover MDash','Check whether the release status reflects the reported exceptions','Start at the supplied cover status and trace it to the dated dashboard warnings. Report an approval or all-clear indicator that survived a later exception or depends on a pasted value. Leave the release status unchanged.']
 ]);

 // Platform-specific risks when reusing a layout or changing the delivery file.
 group({model:blank,platform:excel,orientation:horizontal},[
  ['LOCKEDCOL','MTime MInputs','Check the Excel template at the historical cutover','Compare the final historical and first projected input columns for protection, validation and date references. Flag a slot that still points at the sample year or allows entry over a forecast formula.']
 ]);
 group({model:filled,platform:excel,method:hybrid},[
  ['HIDDENMETHOD','MDrivers MRevenue','Inspect the inherited forecast selector in Excel','Follow the active selector through any named ranges or hidden comparison cells. Check whether changing the displayed method would leave a segment tied to the old estimate or feed that estimate back into the comparison.']
 ]);
 group({model:filled,platform:sheets,direction:summary},[
  ['SHEETVIEW','MDash MFormat','Trace the shared opening view to the intended filter state','Identify the reporting period and case visible to a reviewer opening the summary. Trace their linked ranges to the supporting tabs and flag a saved filter or hidden tab that makes the displayed scope ambiguous.']
 ]);
 group({model:filled,platform:excel,outputAction:create},[
  ['NAMES','MInputs MDrivers MFormat','Distinguish local assumptions from inherited Excel names','Compare sheet-level and workbook-level definitions used by the proposed copy. Flag a local name that masks the model assumption or a definition that would continue to read a calculated result from the original workbook.']
 ]);
 group({model:partial,orientation:vertical,method:top},[
  ['UNASSIGNED','MBudget','Find target amounts left unallocated by missing department rows','Compare the expected department and month keys with the rows present for each approved target. Keep the missing allocation visible and flag a formula that renormalizes the available weights to conceal the gap.']
 ]);
 group({model:blank,orientation:hybrid,direction:summary},[
  ['EMPTYVIEW','MTime MInputs MDash','Map empty summary columns to the intended source keys','Trace a reserved dashboard period backward to the dated input rows and grouping keys it requires. Identify empty intersections that the template would display as confirmed zeros before the source rows exist.']
 ]);
 group({model:partial,orientation:vertical,outputAction:update},[
  ['ROWPATCH','MInputs MActuals','Distinguish missing fields from missing records','Compare the intended update keys with partially populated historical rows. Identify cells eligible for completion within a matched row and genuinely absent records. Flag an append that would duplicate the populated portion of a record.']
 ]);
 group({model:filled,method:top,direction:detail},[
  ['TARGETLOOP','MRevenue MBudget MDash','Detect a target derived from its own allocation','Trace the existing departmental sales amounts upward to the displayed target and back to the allocation weights. Identify a total that sets its own target and would erase the difference between achievable sales and the approved plan.']
 ]);
 group({model:filled,method:bottom,outputAction:update},[
  ['LEGACYCOST','MStaff MCosts MBudget','Check for a retained payroll override in the revised budget','Follow a revised position through payroll and departmental expense. Compare the old budget adjustment with the updated staffing build and flag any salary already included in a retained management override.']
 ]);
 group({model:filled,direction:summary,outputAction:update},[
  ['HISTORYLINK','MForecast MRevision MDash','Preserve the published comparison when the summary is revised','Start at the proposed headline change and trace it to both forecast versions. Check that the reference labelled prior still resolves to the published vintage after a version is renamed or archived.']
 ]);
 group({model:blank,platform:numbers,outputAction:create},[
  ['NUMMASTER','MInputs MFormat','Check the new Numbers document against its blank master','Match reserved input rows to their intended table names in the new document. Identify formulas whose references would change if a copied table is renamed, or whose footer is mistaken for an input row.']
 ]);
 group({model:filled,platform:python,outputAction:update,calculations:build},[
  ['PRESERVE','MInputs MFormat','Test the workbook writer on an isolated round trip','Before an authorized update, test a no-change round trip on an isolated copy with the intended writer. Compare formulas, names, formatting and unsupported objects with the baseline. If unrelated content changes, stop before touching the target.']
 ]);

 // Operating tests where the period axis changes the interpretation of a forecast.
 group({calculations:build,orientation:horizontal,method:bottom},[
  ['PHASE','MTime MRevenue','Test a price change at a period boundary','In an isolated test, move a price change forward one column while holding delivered units fixed. Check the intervening revenue difference against the units affected and the price change. Confirm earlier and later periods are unaffected, then restore the original date.'],
  ['SALESWC','MRevenue MWC MCf','Check a credit sale that settles in the next column','In an isolated test, shift collection of a credit sale into the next period while holding recognized sales fixed. Trace the change in receivables and operating cash across both columns. Check that the effects reverse on collection and restore the original date.'],
  ['PAYROLL','MTime MStaff MCosts','Test a position transfer between departments','Move one existing position between teams at a column boundary in an isolated test. Keep pay and hours unchanged. Confirm the old cost line stops when the new line starts and total payroll is unchanged. Restore the allocation.']
 ]);
 group({calculations:verify,orientation:vertical,method:top},[
  ['DENOM','MActuals MBudget','Check the denominator used to spread a remaining budget','Independently compare the annual ceiling less closed actuals with the open-period allocations. Check that closed rows, prior versions and repeated department totals do not dilute the remaining weights.']
 ]);
 group({calculations:build,orientation:hybrid,method:hybrid},[
  ['TWOAXES','MDrivers MScenario MRevenue','Test a case switch without changing the selected method','In an isolated test, hold the forecast method fixed and switch one case. Compare the horizontal result with the matching source rows by market, method, period and case. Repeat with the method changed and the case fixed. Restore both selectors.']
 ]);
 group({calculations:verify,platform:python,method:bottom},[
  ['RATEJOIN','MOperating MRevenue','Verify a price change using the original dated records','Select transactions immediately before and after a rate change. Reconstruct their sales independently using the effective price for each date and compare with the Python output. Flag a match to the latest rate regardless of transaction date.']
 ]);
 group({calculations:build,platform:sheets,method:top},[
  ['SHEETWEIGHTS','MDrivers MBudget','Test a department change in the allocation range','In an isolated test sheet, insert an eligible department within the allocation range. Verify its weight enters the correct denominator, all eligible branches adjust and the approved total stays fixed. Restore the original rows.']
 ]);
 group({calculations:verify,platform:excel,direction:summary},[
  ['TRACEGRID','MSensitivity MDash','Check the headline at the selected sensitivity point','Follow the displayed Excel result back to the selected row and column labels. Reproduce that input pair outside the workbook. Flag a lookup that selects a neighboring grid cell when the axes run in opposite directions.']
 ]);
 group({calculations:build,platform:python,direction:detail},[
  ['PYBUILD','MInputs MOperating MDash','Test a clean build against an incremental one','Use identical approved inputs for an isolated clean run and a run that reuses previously computed detail. Compare intermediate operating totals with the final report to locate a cached dependency that survived a changed input.']
 ]);
 group({calculations:verify,orientation:hybrid,direction:summary},[
  ['DRILL','MVariance MDash','Reconstruct an exception from detailed variance rows','Start at one displayed variance and independently match the underlying rows on both sides of the comparison. Include categories present on only one side. Check that a missing row was not silently discarded during aggregation.']
 ]);
 group({calculations:build,orientation:vertical,direction:detail},[
  ['FUNDSORT','MReceipts MPayments MCashPlan','Test cash timing when entries share a date','Reorder a same-date receipt and payment in isolated test data. Confirm the reported period close is invariant and any intraday low follows documented settlement order. Flag results that depend on arbitrary row order. Restore the input order.']
 ]);
 group({calculations:verify,method:hybrid,direction:summary},[
  ['FORECASTGAP','MOperating MRevenue MDash','Trace the reported difference between methods','Reproduce the displayed forecast gap outside the model from segments covered by both methods. Isolate unmatched markets and offsets between segments before attributing a difference to operating assumptions.']
 ]);
 group({calculations:build,method:top,direction:detail},[
  ['LIMIT','MStaff MBudget MDash','Test a target below committed payroll','In an isolated test, reduce the budget envelope below committed payroll. Trace the unmet amount from staffing detail to the dashboard. Check that the target remains visible and no negative headcount or unexplained savings close the gap. Restore the target.']
 ]);
 group({calculations:verify,orientation:horizontal,outputAction:update},[
  ['ROLLCOMPARE','MTime MForecast MRevision','Verify a proposed roll on common dates','Compare the two horizons by date outside the workbook. Check that the first shared forecast column is compared with the same month in the prior version, and report the expired and new end columns separately.']
 ]);
 group({calculations:build,method:bottom,outputAction:update},[
  ['OPENORDERS','MPipeline MRevenue MForecast','Test a partially delivered order after a refresh','In an isolated test, advance one order from booked to partially delivered. Verify the delivered portion leaves future revenue, the undelivered balance remains in its scheduled period and a repeat refresh leaves both amounts unchanged. Restore the saved case.']
 ]);
 group({calculations:plan,direction:summary,outputAction:update},[
  ['REVIEWMAP','MCover MDash','Plan how to flag a summary awaiting recalculation','Identify which headline, case label and sign-off status would become stale after the proposed revision. Specify the evidence needed to reinstate the release status. Keep the plan separate from any published approval.']
 ]);
 group({calculations:verify,platform:sheets,outputAction:update},[
  ['SHAREDREV','MActuals MForecast','Check the requested revision against a stable shared version','Record the version and time of the source ranges before reviewing the proposed close. Compare the same controls after the review and flag intervening changes that invalidate the comparison. Do not change the shared file.']
 ]);

 // Layout and build sequence affect how estimates are aggregated or traced.
 group({platform:excel,orientation:horizontal,method:top},[
  ['YEARSPLIT','MTime MBudget','Check mixed Excel references at the allocation year boundary','Compare the last monthly formula of one fiscal year with the first of the next. Confirm that the annual target changes to the new year and the seasonal weight sequence restarts once, even with an annual subtotal between columns.']
 ]);
 group({platform:python,orientation:vertical,method:hybrid},[
  ['METHODMATCH','MOperating MRevenue','Check how the two Python estimates are paired','Inspect the entity, segment, case and date keys on each side before comparing forecasts. Identify one-to-many matches and segments present in only one method. Keep them separate from the matched comparison.']
 ]);
 group({platform:numbers,orientation:horizontal,direction:summary},[
  ['NUMCHART','MTime MTrend MDash','Match the summary selection to its Numbers chart','Follow the selected headline period to the chart category and underlying table column. Flag a reference to a similarly named header in another table or a total column included as the latest observation.']
 ]);
 group({platform:excel,orientation:vertical,outputAction:update},[
  ['APPENDFILTER','MInputs MActuals','Check destination rows under active Excel filters','Match proposed corrections to stable record keys in the full table. Identify hidden rows between apparent matches and verify that the update would neither skip a hidden target nor replace an unrelated row.']
 ]);
 group({platform:sheets,method:bottom,direction:summary},[
  ['SHEETDETAIL','MOperating MRevenue MDash','Check the scope of a filtered Sheets headline','Trace the selected region or product from dashboard to units and realized prices. Identify a numerator that respects the selection while the volume denominator still covers all rows, or vice versa.']
 ]);
 group({platform:python,method:hybrid,outputAction:update},[
  ['METHODCACHE','MDrivers MRevenue MRevision','Verify both forecasts use the same update vintage','Compare the input versions and configuration recorded for both Python estimates. Trace a revised common assumption through both results and identify stale comparisons caused by refreshing only the governing method.']
 ]);
 group({platform:excel,direction:summary,outputAction:create},[
  ['SUMMARYCOPY','MDash MFormat','Check references after copying the summary first','Trace Excel dashboard formulas, chart series and navigation links to the intended new sheets. Identify a reference that still resolves to the source workbook because a supporting sheet was copied later.']
 ]);
 group({orientation:vertical,method:bottom,direction:detail},[
  ['DISTINCT','MStaff MOperating MDash','Check distinct headcount across split activity rows','Trace a person assigned across teams from dated activity through paid fractions to the summary. Confirm the reported headcount counts that person once per date while the hours and cost reflect all assignments. Use aggregate evidence in the notes.']
 ]);
 group({orientation:hybrid,method:top,direction:summary},[
  ['RESERVE','MBudget MDash','Locate the unallocated reserve in the report','Start at the displayed ceiling and trace the allocation to department rows. Check how an unassigned reserve maps to horizontal periods and confirm it is neither dropped by a blank department key nor spread again as operating spend.']
 ]);
 group({orientation:vertical,method:bottom,outputAction:update},[
  ['REKEY','MOperating MRevenue','Check whether a rate update revalues closed activity','Compare the existing and revised effective-date keys for each affected product. Identify rows that would inherit a later price through an unrestricted lookup and distinguish authorized corrections from unintended historical repricing.']
 ]);
 group({orientation:hybrid,direction:detail,outputAction:update},[
  ['RECLASS','MActuals MVariance MDash','Trace a reclassification across both comparison periods','Follow the old and proposed account mapping into the horizontal comparison. Confirm the amount moves once between categories and identify any apparent variance caused by applying different mappings to the two versions.']
 ]);
 group({method:top,direction:summary,outputAction:update},[
  ['LOCKTARGET','MActuals MBudget MDash','Trace a revised target without changing the approved comparator','Follow the new management target from the headline to open departmental allocations and back to the reported gap. Verify the published budget and closed actuals remain distinct from the revised target.']
 ]);

 // Data source types count as one setting even when several formats are selected.
 group({platform:python,orientation:hybrid,outputAction:update},[
  ['SQL','MData MInputs MActuals','Trace an amended SQL row through the refreshed Python report','Compare the old and revised extract by stable posting key. Follow a correction that changes its period through the Python transformation. Verify that it leaves the former column, enters the intended column once and leaves unrelated closed totals intact. Use read-only extracts.',[],['SQL']]
 ]);
 group({calculations:verify,platform:python},[
  ['SQLTRACE','MData MActuals','Verify the Python result against the query snapshot','Use the recorded query version, filters and cutoff to identify the exact source extract. Independently compare a control total before and after the Python exclusions. Distinguish a transformation difference from a later database refresh. Do not execute unreviewed code.',[],['SQL','Python']]
 ]);
 group({model:filled,calculations:verify,orientation:horizontal},[
  ['PUBLISHED','MData MIs MCf MBs','Check whether the supplied workbook uses a restated comparison','Match the published comparative statement headers to the dated workbook columns. Reconcile the original and restated earnings, cash and equity figures separately. Report a mix of reporting versions without changing the source workbook.',[],['PDF','Spreadsheet']]
 ]);
 group({model:partial,calculations:build,outputAction:update},[
  ['REPLACEPDF','MData MInputs','Check the evidence for a replacement in an existing input range','For a proposed fill, compare the PDF line, sign, scale and date with the existing spreadsheet cell and its formula status. If the evidence conflicts or a blank is a formula result, leave the cell unchanged and record the exception.',[],['PDF','Spreadsheet']]
 ]);
 group({platform:excel,orientation:horizontal,outputAction:update},[
  ['REIMPORT','MData MTime MActuals','Check a revised CSV against a frozen Excel close','Trace an exported date that could change month under the workbook locale. Compare the affected historical columns before and after the proposed mapping and flag a correction that would silently reopen another closed period.',[],['CSV']]
 ]);
 group({platform:sheets,orientation:hybrid,calculations:build},[
  ['DST','MData MActuals MForecast','Test the local cutoff from query to forecast','Using approved read-only evidence in an isolated test, follow records just before and after the closing timestamp from SQL into Sheets. Confirm time-zone conversion occurs once and the forecast starts after the last local closed interval.',[],['SQL']]
 ]);
 group({platform:numbers,orientation:vertical,outputAction:create},[
  ['NUMCSV','MData MInputs','Check row identifiers after importing text into Numbers','Compare the proposed table keys with the original CSV text for leading zeros, date-like identifiers and decimal conventions. Flag two distinct source keys that would become the same row after conversion.',[],['CSV']]
 ]);
 group({model:filled,outputAction:create,platform:excel},[
  ['CLONEPATH','MData MInputs MFormat','Distinguish external evidence from links back to the old model','Resolve the source, original workbook and proposed destination from the workspace. Classify surviving Excel links as approved source references or dependencies on prior calculated results. Flag any local name that would resolve to a different file after relocation.',['workspace','modelFile','destination'],['Spreadsheet']]
 ]);
 group({outputAction:update,calculations:verify},[
  ['DUPLICATE','MData MActuals','Resolve competing copies of the proposed close','Compare the dated CSV in the workspace with the extract from the additional source location. Identify duplicate records and differences in cutoff or version. Report which extract supports the proposed update and leave unresolved conflicts open.',['workspace','source'],['CSV']],
  ['REVIEWPATH','MData MInputs','Review the update scope without refreshing source connections','Resolve both the source and the named workbook from the workspace. Compare the documented input ranges with the proposed scope and identify references that would change on refresh. Report overlaps without opening a write session or refreshing any connection.',['workspace','modelFile','destination'],['Spreadsheet']]
 ]);
 group({outputAction:update,model:filled,calculations:build,platform:python},[
  ['OUTPATH','MData MFormat','Prevent the calculation run from replacing its own evidence','Compare the recorded Python input and output locations with the named workbook and requested scope. Check the resolved paths for aliases or patterns that include generated outputs. If a run could overwrite the source dataset or the recovery version, stop before writing.',['workspace','modelFile'],['Python']]
 ]);

 // Model-specific checks depend on the decision, date or selected calculation path.
 group({model:filled,calculations:verify,platform:excel,orientation:horizontal},[
  ['EXCELSTAT','MIs MCf MBs','Review the first forecast column without trusting saved totals','Compare the first forecast formulas with the last actual and next projection in the saved Excel file. Independently trace one link across all three statements. Flag a pasted prior-year result or a reference left on the final historical column even if all statements balance.'],
  ['DUPONT','MProfit MDupont3 MDupont5','Check denominator timing across the first comparable Excel columns','Reconstruct return on equity using the stated balance convention in the first two comparable columns. Inspect both decompositions for a copied reference to year-end equity where an average is required or to an unavailable prior balance.']
 ]);
 group({calculations:verify,orientation:horizontal},[
  ['TREND','MGrowth MTrend','Check the comparison behind the latest growth point','Match the latest displayed growth point to the same elapsed period a year earlier using the stated cutoff. Verify the horizontal series skips full-year and average columns. Flag a comparison between partial and complete periods.',['date']]
 ]);
 group({model:partial,orientation:vertical,calculations:verify},[
  ['RATIOS','MProfit MUtil MTrend','Check whether the chart uses the same observation set','Compare the dated rows supporting profitability and utilization. Independently recompute the selected averages on the shared complete periods and identify the effect of excluding rows with a missing denominator.']
 ]);
 group({calculations:verify,method:top},[
  ['STOCKS','MAssets MCapital MProfit','Test the return implied by a target closing asset balance','Separate the target closing balance from the capital employed during the interval. Verify the reported return against the stated period convention and flag a target reached late in the period that is treated as available for the full interval.',['date']]
 ]);
 group({calculations:build,orientation:horizontal,method:bottom,outputAction:update},[
  ['VINTAGE','MAssets MDep MTax MFcf','Isolate the effect of changing an in-service date','In an isolated revision, delay an asset’s service date by one period while keeping its payment date fixed. Check the expense columns and the documented tax treatment separately. Verify the cash purchase has not moved with book depreciation. Restore the approved dates.']
 ]);
 group({model:filled,outputAction:update,calculations:verify},[
  ['EQUITY','MEquity MCf MBs','Separate a declared distribution from its settlement','Compare the preserved equity movement with the proposed payment timing outside the workbook. At the stated cutoff distinguish the distribution already recognized from the cash still due and identify a duplicated equity reduction on settlement.',['date']],
  ['CREDIT','MLeverage MLiquidity MService MCovenant MCredit','Verify a proposed refinancing against the decision date','Using the original and proposed schedules outside the model, isolate the effect of changed maturities on current debt, liquidity, required service and covenant headroom. Identify the first decision threshold crossed and whether the refinancing was effective by that date.',['date','decision']],
  ['MERGER','MStandalone MPurchase MSynergy MCombined MEps','Review a proposed change to the acquisition date','Outside the supplied model, isolate the effect of moving the close on the months of acquired earnings, new amortization, realized synergies and weighted shares. Reconcile the change in per-share results and flag any pre-close contribution.',['date']]
 ]);
 group({calculations:build,platform:excel,orientation:horizontal,outputAction:update},[
  ['LBO','MDebt MSweep MExit MReturns','Test a revised exit that falls on a repayment date','In an isolated Excel revision, align the exit with a scheduled repayment and follow that column through the cash sweep, residual debt and sponsor proceeds. Apply the documented order of settlement, count principal once and restore the original exit assumptions.'],
  ['DEALFX','MEntry MFunding MReturns','Test changes to the opening sponsor contribution','In an isolated test, revise a closing cost funded by sponsor equity while holding the entry price fixed. Verify the funding residual closes in the stated currency and the return series captures the revised sponsor outflow once on the closing date. Restore the original cost.',['currency','date']]
 ]);
 group({calculations:verify,method:hybrid,direction:summary},[
  ['DCFCASE','MRevenue MFcf MDiscount MTerminal Bdcf MValue','Verify the method behind the reported equity value','Trace the displayed equity result to the governing operating or market forecast. Independently check that explicit cash flows and the continuing base use the same method. Identify the impact of a method switch hidden at the terminal boundary.'],
  ['CREDITCASE','MScenario MCovenant MCredit','Trace a downside credit conclusion to the chosen forecast','Follow the reported downside conclusion to the forecast used in the covenant calculation. Independently compare the alternate estimate on the same case and dates. Flag a pass that depends on silently switching forecasting method.',['decision']]
 ]);
 group({platform:python,calculations:verify,orientation:vertical},[
  ['CASHORDER','MInvestment MProjectReturn','Reproduce project returns from sorted dated rows','Reconcile multiple cash flows on one date without dropping the initial investment. Independently reconstruct present value on the stated date basis and compare with the Python output. Check whether sorting or grouping changed the sign of the decision margin.',['date','decision']]
 ]);
 group({calculations:build,method:bottom,direction:summary},[
  ['BREAKPOINT','MInvestment MProjectReturn MSensitivity MDash','Test the operational assumption at the investment threshold','In an isolated test, trace the dashboard decision back to the activity variable driving incremental cash. Use supported inputs on either side of the implied threshold. Check that the displayed recommendation and sensitivity results agree, then restore the case.',['decision']]
 ]);
 group({outputAction:update,orientation:hybrid,calculations:verify},[
  ['PAYMENT','MReceipts MPayments MCashPlan MCapitalNeed','Check a funding gap hidden by a positive period close','Use the revised dated rows outside the model to identify the first balance below the stated liquidity threshold. Compare the date and amount with the summarized funding need and flag an interim shortfall masked by later collections.',['decision']],
  ['FXBRIDGE','MActuals MVariance MDash','Isolate the effect of restating a reporting currency','Trace the same dated source rows through the original and revised currency mappings. Independently reconcile the displayed change to translation, reclassification and underlying activity. Flag a conversion applied to both detail and aggregate.',['currency']]
 ]);
 group({model:filled,outputAction:update,method:top,direction:summary},[
  ['RELEASE','MBudget MRevision MDash','Check ownership of a revised target at release','Trace the displayed target to the dated approval record and named owner. Identify the prior approved target, the proposed revision and whether the headline gap uses the authorized version. Flag a draft labelled as approved.',['owner','date']]
 ]);
 group({calculations:build,orientation:hybrid,platform:python,method:bottom},[
  ['SCENARIOS','MDrivers MScenario MSensitivity MDash','Test a missing scenario coordinate in the summary','In an isolated Python test, omit one operating driver combination from the long-form results. Confirm the horizontal grid shows that point as unavailable and the dashboard does not reuse a neighboring or previous-case value. Restore the complete run.']
 ]);

 // The full workflows use their own stage IDs. These tests also work on a
 // blank canvas when the corresponding workflow blocks are chosen manually.
 group({model:filled,calculations:verify,outputAction:update},[
  ['REVIEWFPA','F2 F10 F12','Reconcile the proposed close to the last signed-off statements','Outside the supplied model, trace the proposed closing extract into the integrated results and opening balances for the next budget cycle. Identify earlier periods that would change and keep those exceptions separate from the proposed close.'],
  ['REVIEWVAL','V3 V5 V7 V8','Review the effect of removing a prior normalization','Reconstruct the proposed change to normalized earnings outside the workbook. Trace it through explicit cash flows and the continuing base. Flag a second adjustment for the same item in the proposed equity bridge.']
 ]);
 group({method:bottom,orientation:horizontal,calculations:build},[
  ['PEAK','F5 F6 F11','Test a capacity limit at the staffing boundary','In an isolated test, move demand between adjacent periods across a staffing threshold. Check that capacity limits sales in the affected period, any step cost enters once and the reported break-even response follows. Restore the original demand.'],
  ['RENEW','Bplans Bcapacity Bforecast','Test a renewal across the forecast boundary','In an isolated test, move a plan renewal across the first forecast date. Confirm the customer consumes capacity only during the covered intervals and the forecast keeps one active plan at a time. Restore the original renewal date.']
 ]);
 group({calculations:verify,method:top,direction:summary},[
  ['ASK','V4 V10 V11','Check the operating requirement behind the price conclusion','Begin at the recommendation and independently convert the implied sales path into required share by market. Compare the first unsupported period with the assumptions in the stated valuation case. Leave the published price and forecast unchanged.'],
  ['STRESS','Bdeal Bstress','Trace the offer price to the downside constraint','Work backward from the offer to required operating performance. Compare the implied share with the downside demand assumption and identify where the implied operating case becomes infeasible.']
 ]);
}
