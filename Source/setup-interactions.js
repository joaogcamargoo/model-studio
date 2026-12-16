// Each row tests an interaction between setup choices. Keep the required blocks
// minimal and place the task on the last one. The two optional lists give the
// fields that must be filled in and the financial source types that must be selected.
function registerSetupInteractions(){
 const group=setupGroup(6,'R.SETX');
 const plan='Planning only',verify='Verify only',build='Calculate and build';
 const create='Create new model',update='Update existing model';
 const none='No model yet',blank='Blank template',partial='Partly filled',filled='Filled model';
 const excel='Excel',sheets='Google Sheets',numbers='Numbers',python='Python';
 const horizontal='Horizontal',vertical='Vertical',hybrid='Hybrid';
 const bottom='Bottom-up',top='Top-down',summary='Top to bottom',detail='Bottom to top';

 // Starting condition, permission and delivery intent.
 group({model:none,outputAction:update},[
  ['NOTARGET','MData','Resolve the missing update target','Identify which listed items are evidence only. Request a named existing target and a corrected starting model selection before any write. A source file cannot serve as an implied update target.'],
  ['NOTARGETINPUT','MInputs','Keep proposed mappings unassigned','Mark input destinations as provisional until the existing workbook and its version are confirmed. Do not treat the first available input sheet as permission to update it.']
 ]);
 group({model:none,calculations:verify},[
  ['EVIDENCEONLY','MData MInputs','Separate evidence checks from model verification','Compare the supplied figures with their recorded source totals. Identify which checks require a workbook result that does not yet exist and leave those comparisons open.']
 ]);
 group({model:none,calculations:plan,outputAction:create},[
  ['FIRSTCLOSE','MTime MInputs','Specify the first valid opening period','Identify the evidence date required for each opening balance and the first period it can support. List gaps between the evidence cutoff and the intended start. Leave values and formulas unpopulated.']
 ]);
 group({model:blank,calculations:verify},[
  ['EMPTYGRID','MDrivers MSensitivity','Identify false passes in an empty grid','Inspect whether the case selector and both grid axes point to defined input slots. Flag repeated zeros or blanks caused by empty cells. Leave the numerical response unverified until supported values exist.'],
  ['EMPTYLINK','MIs MCf MBs','Distinguish a wired balance check from an empty one','Inspect the precedents of each statement reconciliation without entering numbers. Identify checks that pass because both sides are blank, a reference is missing or an error is hidden.']
 ]);
 group({model:blank,calculations:build},[
  ['TEMPLATEBOUNDARY','MTime MInputs','Test the boundary of the template input range','In the authorized build, trace the first supplied period and the final template slot to their dates. Check that unused slots stay empty and cannot move the first projected period or enter an average as zero.']
 ]);
 group({model:blank,outputAction:update},[
  ['MASTER','MFormat','Identify the working instance of the template','Confirm whether the named blank file is a reusable master or the intended working instance. Resolve any ambiguity before writing and identify the template protections that must remain in effect.']
 ]);
 group({model:partial,outputAction:create},[
  ['PARTCOPY','MInputs MForecast','Trace provisional values carried into the new forecast','List inherited estimates by period and owner. Trace where an unresolved input would be copied through later periods and ensure the proposed output preserves its provisional status.']
 ]);
 group({model:partial,calculations:build,outputAction:update},[
  ['PATCH','MInputs','Check that the update fills only approved gaps','Compare the authorized change list with the original pattern of blanks, formulas and manual entries. Verify that confirmed zeros, intentional blanks and approved overrides survived. Report every changed location outside that list.'],
  ['PATCHROLL','MActuals MForecast','Reconcile a partially loaded month after an update','Trace each previously loaded portion of the month and the newly supplied records. Confirm the completed month enters actuals once, displaces only its own forecast and leaves earlier closes unchanged.']
 ]);
 group({model:filled,calculations:verify},[
  ['VERIFYBOOK','MIs MCf MBs','Test whether a balancing entry masks an error','Inspect the supplied reconciliations for a hardcoded difference, an offsetting cash entry or a formula that forces equality. Reconstruct the affected period without that adjustment outside the workbook and report the residual.'],
  ['VERIFYCASE','MDrivers MScenario','Verify the case actually used in the supplied results','Read the stored selector and trace the active driver values without changing it. Compare them with the stated case and identify any result still using a manual override or values from a different case.'],
  ['VERIFYVALUE','Bdcf MValue','Identify a valuation bridge fixed to a prior result','Compare the discounted value flowing into the equity bridge with the supplied valuation output. Independently reconstruct the bridge using that output and report the effect of a pasted or stale enterprise value.']
 ]);
 group({model:filled,outputAction:create,calculations:build},[
  ['CLONELINK','MIs MCf MBs','Test the new statements independently of the original','Using the same opening balances and assumptions, reconcile the new statements to the preserved model before changing the case. In an isolated test, verify that projected links still resolve without access to prior calculated outputs. Explain any differences.'],
  ['CLONECASE','MDrivers MDash','Check inherited dashboard controls in the new file','In the authorized new model, test one local driver and trace the displayed response. Check that the selector, result and chart refer to the new model and that the supplied baseline is unchanged. Restore the original driver.']
 ]);
 group({model:filled,outputAction:update,calculations:verify},[
  ['VERIFYROLL','MActuals MForecast MRevision','Rehearse a forecast revision without updating the file','Outside the supplied model, compare the proposed rollover with its saved outlook on common periods. Separate closed-month replacement, changed assumptions and horizon extension. Report the differences without changing either version.'],
  ['VERIFYSCOPE','MFormat','Review the proposed edit scope against the supplied file','Map the written scope to existing linked ranges and protected cells. Report a proposed change that would affect a result outside that scope and identify the dependent location. Leave the workbook untouched.',['destination']]
 ]);
 group({outputAction:update,calculations:plan},[
  ['PLANROLL','MActuals MForecast','Plan the handoff from forecast to actuals','List which periods would become closed, which would remain forecast and which would be added. Identify the archive point and sign-off needed before the roll. Leave replacements and recalculation pending.']
 ]);
 group({outputAction:create,calculations:verify},[
  ['REVIEWCREATE','MFormat','Separate a compatibility review from file creation','Record the features and controls that would need to survive the proposed transfer. Distinguish what can be verified in the source from what requires a future output. Do not create a test workbook.']
 ]);
 group({outputAction:update,calculations:build},[
  ['REFRESH','MData MActuals','Check a repeat refresh against the preserved close','Using an isolated test of the authorized update, compare a second application of the same extract with the first. Confirm the period totals and record count are stable and previously closed history is unchanged.'],
  ['UPDATEDEBT','MDebt MService MCovenant','Separate amended debt terms from prior tests','Compare the updated debt service and covenant results with the preserved version on each side of the effective date. Check that changed terms start in the intended test window and identify any reopened historical breach.']
 ]);

 // Respect the supplied structure when the chosen platform, axis or method changes.
 group({model:blank,platform:excel},[
  ['EXCELBLANK','MInputs MFormat','Check template names used for input validation','Trace a validation list or named input to its actual Excel range. Check for names scoped to the wrong sheet and list references still pointing at the original template.']
 ]);
 group({model:filled,platform:sheets},[
  ['SHAREDVIEW','MActuals MDash','Check which rows a shared report displays','Compare the supplied dashboard filters with the full closed-period range. Identify any differences caused by a user-specific view or hidden records before treating a shared total as the baseline.']
 ]);
 group({model:partial,orientation:horizontal},[
  ['GAPPEDROW','MTime MForecast','Identify breaks in a partially populated forecast row','Compare the date and reference offsets on both sides of an internal blank. Identify the intended continuation of the series and distinguish a reserved column from a missing projected interval.']
 ]);
 group({model:blank,orientation:vertical},[
  ['VERTTEMPLATE','MTime MFormat','Check the template can hold dated rows','Compare the requested row layout with any fixed period columns, reserved totals and protected regions. Specify a compatible mapping and flag any structural change that needs approval before transposing the template.']
 ]);
 group({model:filled,method:hybrid},[
  ['OLDMETHOD','MDrivers MRevenue','Check the independence of the second estimate','Trace how the supplied model obtained its volume and market share assumptions. Flag an operating estimate back-solved from the same sales target as the market estimate. Identify independent evidence for the comparison.']
 ]);
 group({model:partial,method:bottom},[
  ['PARTIALUNIT','MOperating MRevenue','Find missing detail hidden by a populated total','Compare the segment coverage of quantities and prices with the populated sales total. Identify the residual for unsupported segments separately. A balancing quantity is not evidence of demand.']
 ]);
 group({model:filled,direction:summary},[
  ['OLDHEADLINE','MDash MFormat','Follow the saved summary through hidden sections','Trace one headline through grouped or hidden calculations to the underlying detail. Identify a stale summary that bypasses a newer schedule and document the path a reviewer can follow without changing the original view.']
 ]);
 group({model:blank,direction:detail},[
  ['DETAILSLOT','MInputs MDash','Match planned detail to reserved output slots','Starting at an input slot, identify the intended path to a reserved dashboard output. Flag a missing destination, an ambiguous label or a placeholder requiring a calculation outside the selected scope.']
 ]);

 // Delivery and platform risks that depend on the model boundary.
 group({platform:excel,outputAction:update},[
  ['EXCELUPDATE','MFormat','Check Excel dependencies outside the edited area','Inspect sheet-scoped names, hidden sheets and chart series that point into the intended edit range. Flag any range resize that would redirect an unrelated formula or leave a dependent series on the old endpoint.']
 ]);
 group({platform:sheets,outputAction:create},[
  ['SHEETSCOPY','MInputs MDash','Check what a new spreadsheet would still read from the old one','Trace a displayed total through any cross-file formulas. Identify links that must resolve inside the new spreadsheet and any evidence links that require separate reader access. Do not change sharing settings.']
 ]);
 group({platform:numbers,outputAction:update},[
  ['NUMUPDATE','MTime MFormat','Check the insertion point in each Numbers table','Locate the last dated entry and the first footer in each affected table. Check that the requested extension preserves summary formulas and references from neighboring tables of different sizes.']
 ]);
 group({platform:python,outputAction:update},[
  ['PYWRITE','MInputs MFormat','Check the scope of a programmatic workbook update','Compare the requested cell changes with what the proposed writer would replace. Flag any lost formulas, formats, names or unrelated sheets. Block a write that would replace an entire workbook to update one range.']
 ]);
 group({orientation:horizontal,outputAction:update},[
  ['APPENDCOL','MTime MActuals MForecast','Check an inserted column at the forecast cutoff','Trace the column being replaced and the new column at the far end of the horizon. Compare the moved range with frozen historical columns and identify any trailing total that would omit the added month.']
 ]);
 group({orientation:vertical,outputAction:update},[
  ['UPSERT','MActuals MRevision','Separate row corrections from new forecast vintages','Identify the entity, period and version keys that distinguish a correction from an appended outlook. Check that replacing a corrected row cannot overwrite the comparator or duplicate an actual in the revision bridge.']
 ]);
 group({orientation:hybrid,outputAction:update},[
  ['PIVOTREFRESH','MActuals MDash','Check the report after a correction to an old row','Trace a late correction through the vertical source range, grouping and displayed historical column. Identify a cached result that changes only when a new date is added or a filter is cleared.']
 ]);
 group({method:top,outputAction:update},[
  ['REBASE','MActuals MBudget MForecast','Keep target revisions out of closed months','Compare the newly implied open-period target with the approved annual budget less the frozen actuals. Verify that a revised allocation cannot rewrite historical periods or replace the approved comparator.']
 ]);
 group({method:bottom,outputAction:update},[
  ['NEWCOHORT','MPipeline MRevenue','Prevent converted opportunities from reappearing at refresh','Compare the old pipeline with new wins by opportunity and delivery period. Check that each converted item leaves the weighted pipeline when it enters the committed sales build, including partial conversions.']
 ]);
 group({method:hybrid,outputAction:create},[
  ['DUALBASE','MDrivers MOperating MRevenue','Define independent starting assumptions for both forecasts','Identify the common historical inputs and the separate forward assumptions for the operating and market estimates. Check that copying a baseline does not make one forecast depend on the other’s projected result.']
 ]);
 group({direction:summary,outputAction:update},[
  ['REUSESUMMARY','MDash MRevision','Trace a revised headline to the correct vintage','From the published summary, distinguish current, previous and change columns. Check that changing the current forecast moves only the intended references and leaves the previous vintage available for review.']
 ]);
 group({direction:detail,outputAction:create},[
  ['DETAILCOVERAGE','MInputs MDrivers MDash','Account for each new input in the summary','Follow each material input through the active driver to the requested display. Identify unused inputs and results populated from provisional totals that bypass the new calculations.']
 ]);

 // Recalculation and review procedures specific to the target environment.
 group({platform:excel,orientation:horizontal,calculations:build},[
  ['EXCELROLL','MTime MRevenue','Test the sales formula when the Excel timeline rolls','In an isolated test of the authorized build, extend the timeline by one period across a year boundary. Confirm sales use the new date, the annual total includes that period once and the prior year stays fixed. Restore the planned horizon.']
 ]);
 group({platform:excel,calculations:verify},[
  ['EXCELCACHE','MScenario MSensitivity','Check the saved Excel grid for stale case values','Record the saved case, calculation mode and displayed grid center. Compare the center with the same input pair evaluated independently. Flag a result left over from another case without changing workbook settings.'],
  ['EXCELLOOP','MDebt MSweep MReturns','Inspect the saved interest and sweep solution','Use the supplied repayment order and interest basis to verify one period independently. Compare debt remaining and proceeds available to sponsors with the saved Excel results. Report reliance on an unstable iterative calculation.']
 ]);
 group({platform:sheets,calculations:build},[
  ['SHEETSSPILL','MTime MForecast','Test expansion into the next Sheets period','In an isolated test, extend the forecast and check whether an array result meets a populated or protected cell. Confirm the new date and values expand together and leave the original horizon intact after testing.']
 ]);
 group({platform:numbers,calculations:verify},[
  ['NUMREPORT','MTrend MDash','Check a displayed Numbers result against its table','Trace the final plotted point and headline to the same data row. Independently compare the displayed amount with the intended table excluding header, category and footer totals. Leave the table unchanged.']
 ]);
 group({platform:python,calculations:build},[
  ['PYREPEAT','MDrivers MScenario MSensitivity','Test that scenario order cannot change the grid','Using the authorized calculation, evaluate the same grid in two different case orders. Match results by named case and axis values. Check that a changed assumption cannot mutate the baseline or the next run.'],
  ['PYTIME','MInvestment MProjectReturn','Check the dates used by the return calculation','Test a project with uneven spacing between cash events. Compare the calculated present value with an independent calculation using those dates and the stated time basis. Flag a routine that silently assumes equal intervals.']
 ]);
 group({platform:excel,orientation:vertical},[
  ['EXCELTABLE','MActuals MVariance','Check how the Excel comparison range expands','Trace one appended actual row into its comparison formula. Inspect whether a fixed range omits the row or a subtotal is treated as another observation when the table expands.']
 ]);
 group({platform:excel,orientation:hybrid},[
  ['EXCELPIVOT','MInputs MDash','Reconcile the Excel report to the underlying table','Compare the table boundaries with the source range of the report. Trace one filtered category and one new period to the correct intersections and identify stale cache or slicer exclusions.']
 ]);
 group({platform:sheets,orientation:vertical},[
  ['SHEETSSORT','MTime MDebt','Test date order within each loan in Sheets','Check that a sort or filter keeps each prior balance attached to the right instrument and period. Inspect the first row of a second loan and a date that could sort as text.']
 ]);
 group({platform:sheets,orientation:hybrid},[
  ['SHEETSPIVOT','MTime MActuals','Test period grouping in the spreadsheet time zone','Trace two timestamps on opposite sides of a local month end into the horizontal report. Verify the date conversion precedes grouping and both amounts appear in the correct column.']
 ]);
 group({platform:numbers,orientation:horizontal},[
  ['NUMCOL','MTime MTrend','Check category references across Numbers tables','Compare the final date column of the source table with the final category and series values in the chart. Identify a new period omitted because a different table still supplies the old headers.']
 ]);
 group({platform:python,orientation:vertical},[
  ['PYLAG','MTime MWC','Check the previous balance for each Python series','Inspect the grouping and ordering used to calculate changes in working capital. Check the first row of each entity and a missing interval for accidental carryover from another group or period.']
 ]);
 group({platform:excel,method:top},[
  ['EXCELWEIGHT','MDrivers MBudget','Check Excel allocation weights when copied','Trace two departments to their target and allocation denominator. Check that the department reference changes while the total for the relevant year stays anchored, including after an inserted department.']
 ]);
 group({platform:python,method:bottom},[
  ['PYGROUP','MOperating MRevenue MCosts','Reconcile operating rows before joining rates','Check that every activity record has one applicable price and cost for its segment and date. Compare units before and after joining the rate tables and isolate missing rates or duplicate matches.']
 ]);
 group({platform:excel,direction:summary},[
  ['EXCELNAV','MDash MFormat','Verify summary links after sheet reordering','Trace a summary reference and a navigation link to the same underlying schedule. Identify any totals tied to sheet position whose coverage would change when the dashboard is placed first.']
 ]);
 group({platform:python,direction:detail},[
  ['PYOUTPUT','MInputs MDash','Trace the rendered output to the current run','Follow one input through the calculation tables to the report. Check that the displayed result comes from the same run and configuration as the detail, including when an older output is still present.']
 ]);

 // Keep the period axis, forecasting method and navigation sequence independent.
 group({orientation:horizontal,method:bottom},[
  ['HIREDATE','MStaff MCosts','Check a hire across payroll columns','Follow a start or exit date across the preceding, effective and following payroll columns. Trace paid fractions into expenses and check that a partial month is prorated only once.'],
  ['PIPELAG','MPipeline MRevenue','Trace cohort lags across sales columns','Match the origination column, expected conversion column and delivery column for one cohort. Identify sales shifted by a second application of the lag or lost beyond the visible horizon.']
 ]);
 group({orientation:horizontal,method:top},[
  ['SEASON','MTime MRevenue MBudget','Reconcile time-phased sales targets by fiscal year','Check the seasonal weights under each year of date headers. Verify that each fiscal year draws from its own target and that subtotal columns and partial years cannot absorb a full additional allocation.']
 ]);
 group({orientation:vertical,method:bottom},[
  ['VERTUNIT','MOperating MRevenue','Test the price and quantity calculation at row level','Compare the sum of net sales by product and period with the displayed total. Identify a result based on multiplying aggregated units by an unweighted average price or counting a subtotal row.']
 ]);
 group({orientation:vertical,method:top},[
  ['VERTWEIGHT','MBudget','Check repeated annual targets in department rows','Trace one annual target through department and month rows. Confirm allocation weights reconcile within each target group and the repeated parent amount is never summed as additional spend.']
 ]);
 group({orientation:hybrid,method:hybrid},[
  ['DUALAXIS','MDrivers MRevenue','Keep forecast methods distinct during reshaping','Trace the operating estimate and market comparison for the same segment and period through the row-to-column mapping. Keep method and case as distinct keys and verify the displayed forecast does not sum both estimates.']
 ]);
 group({orientation:hybrid,direction:summary},[
  ['DRILLBACK','MActuals MDash','Recover a displayed amount from its filtered rows','From a displayed period, recover the exact set of entity, account and date rows behind it. Check that the drill-down excludes other cases and agrees with the headline even when filters are active.']
 ]);
 group({orientation:vertical,direction:detail},[
  ['VERTEND','MTime MCashPlan MDash','Follow the correct closing row to the cash summary','Trace the last eligible dated balance for each cash series to the summary. Check that the selected close follows the reporting date even when records arrive out of order.']
 ]);
 group({orientation:horizontal,direction:summary},[
  ['HORIZVIEW','MTime MDash','Trace the selected summary period across sections','Follow the summary date to each supporting column by its actual header. Identify an offset caused by a hidden history column or a year-to-date total between sections.']
 ]);
 group({method:top,direction:summary},[
  ['CASCADE','MBudget MDash','Test the downward allocation and return path','Trace the approved headline to allocated budgets, then back to the displayed consolidated result. Identify a feedback loop in which the result sets the target that drives its own allocation.']
 ]);
 group({method:bottom,direction:detail},[
  ['BUILDUP','MOperating MRevenue MDash','Check that detail reaches the headline once','Trace one operating cohort into the revenue total and displayed result. Identify a summary that adds individual contributions to a total already containing them or omits a new segment.']
 ]);
 group({method:hybrid,direction:summary},[
  ['TOPCASE','MScenario MRevenue MDash','Trace the headline to the governing method by case','Start from the reported case and identify which revenue estimate drives it. Follow the comparison estimate separately and flag a change in method concealed by a change in case.']
 ]);
 group({method:hybrid,direction:detail},[
  ['LOCALGAP','MOperating MRevenue MDash','Preserve opposing differences in the roll-up','Compare market and operating estimates at the lowest common level. Trace positive and negative differences to the headline and flag offsetting segment gaps hidden by a small net difference.']
 ]);
 group({calculations:verify,method:bottom},[
  ['CHECKVOLUME','MRevenue MCosts','Independently check the margin on a unit of activity','Use quantities and net prices from the evidence to reconstruct one segment’s revenue and attributable costs. Compare the implied contribution with the reported segment result and isolate any volume mismatch.']
 ]);
 group({calculations:verify,method:top},[
  ['CHECKMARKET','MDrivers MRevenue','Reverse the supplied sales target into market share','Derive share from reported sales and an independently supported market denominator. Compare it with the selected driver and separate changes in market coverage from a true share change.']
 ]);
 group({calculations:build,method:hybrid},[
  ['SHOCK','MDrivers MRevenue MScenario','Test whether the two forecasts can move independently','In an isolated test, vary a driver unique to one method and compare both estimates. Repeat with a common driver. Flag changes to the wrong method or a switch in the governing case, then restore the baseline.']
 ]);
 group({calculations:verify,direction:summary},[
  ['EXCEPTION','MDash MVariance','Trace the largest displayed variance to the evidence','Starting with the largest displayed exception, reconstruct the underlying difference from the comparison records outside the workbook. Check that the displayed sign and explanation agree at the same level of detail.']
 ]);
 group({calculations:build,direction:detail},[
  ['FLOWTHROUGH','MDrivers MCosts MDash','Test the propagation of one cost driver','In an isolated test, change one cost driver and follow the amount through the detailed cost calculation to the headline. Confirm unrelated measures remain stable and restore the baseline.']
 ]);
 group({calculations:verify,orientation:vertical},[
  ['ROWSTOCK','MCf MBs','Verify the cash reconciliation after reordering rows','Independently match the cash movement with consecutive dated balances for each entity and case. Inspect an interval with a missing row and report whether a positional reference linked the wrong opening balance.']
 ]);
 group({calculations:build,orientation:hybrid},[
  ['PIVOTLINK','MIs MCf MBs','Test a late posting across both layouts','In an isolated test, move one supported transaction between adjacent reporting periods. Check that the dated rows feed the right statement columns, cumulative closing cash still reconciles and no duplicated movement remains. Restore the original dates.']
 ]);

 // The source format and the build environment are independent selections.
 group({platform:python,orientation:hybrid},[
  ['SQLPIVOT','MData MInputs','Reconcile the SQL extract to the Python pivot','Compare the approved query totals by period with the long-form input and the reshaped output. Account for null grouping keys, duplicate observations and missing period columns. Use read-only evidence.',[],['SQL']]
 ]);
 group({platform:python,calculations:verify},[
  ['PYINDEPENDENT','MData MInputs','Check independence from the supplied Python output','Identify which transformations the supplied run already performs. Independently verify one input against its underlying observations without reusing that transformation as the control or executing unreviewed code.',[],['Python']]
 ]);
 group({platform:excel,orientation:horizontal},[
  ['PDFCOL','MData MTime MIs','Match printed periods to Excel columns by date','Trace the first and last printed earnings columns to the matching Excel headers. Check for reverse chronological order, comparative periods and a year-to-date column mistaken for one quarter.',[],['PDF']],
  ['SHEETOFFSET','MData MInputs','Check alignment between the two Excel timelines','Compare a source date and a destination date where the two sheets start in different columns. Flag any copied link based on a fixed column offset that fails at a subtotal or a missing period.',[],['Spreadsheet']]
 ]);
 group({platform:sheets,orientation:vertical},[
  ['CSVTYPES','MData MActuals','Check imported row types against the original export','Compare a leading-zero account, an ambiguous date and a signed decimal with their raw CSV fields. Check whether Sheets type conversion merges distinct keys or places a row in the wrong close.',[],['CSV']]
 ]);
 group({platform:numbers,outputAction:create},[
  ['NUMIMPORT','MData MInputs','Check imported references in the proposed Numbers model','Trace a spreadsheet input with a named range or formula to its intended Numbers table. Identify a formula reduced to a cached value and document the source needed to refresh it.',[],['Spreadsheet']]
 ]);
 group({orientation:vertical,outputAction:update},[
  ['SQLWINDOW','MData MActuals','Check the overlap of incremental extracts','Compare posting keys at the shared boundary of the previous and proposed SQL extracts. Distinguish corrected records from new rows and check that replaying the window cannot duplicate a posting in closed history.',[],['SQL']]
 ]);
 group({model:partial,calculations:verify},[
  ['PDFGAP','MData MInputs','Distinguish blanks from missing PDF evidence','Compare an unfilled input with the original report page. Distinguish a printed dash, an unreadable cell and an omitted line. Record supported discrepancies without filling any gap.',[],['PDF']]
 ]);
 group({outputAction:create},[
  ['PATHLOOP','MData MFormat','Exclude the output from the workspace import pattern','Resolve the destination relative to the workspace. Compare it with the source search pattern and identify a directory or filename that could include the new model in the next source inventory.',['workspace','destination']],
  ['ENVPATH','MData MInputs','Check references after moving the output','Resolve any relative source dependencies in the supplied workbook from its original location and from the proposed destination. Identify evidence links that would silently resolve to a different same-name file.',['modelFile','destination'],['Spreadsheet']]
 ]);
 group({outputAction:update,calculations:build},[
  ['WRITESCOPE','MData MInputs','Verify exact source and destination identities before writing','Resolve the named target and spreadsheet reference from the workspace, including aliases and shared links. Compare the source ranges with the written update scope. If the identities or boundaries cannot be separated, leave the target unchanged and request clarification.',['workspace','modelFile','destination'],['Spreadsheet']]
 ]);

 // Checks tied to a model decision, currency basis or reporting cutoff.
 group({calculations:verify},[
  ['EVIDENCEDATE','MData MActuals','Reconstruct the close using the evidence then available','Compare the supplied close with the source version available on the stated date. Isolate late corrections and quantify any difference between that vintage and the latest extract without replacing the original.',['date']],
  ['VARFX','MActuals MVariance','Separate currency translation from operating variance','Check whether both comparison series use the declared currency and scale. Where translation rates differ, reproduce one variance on a common rate basis and reconcile the remaining translation effect separately.',['currency']],
  ['THRESHOLD','MInvestment MProjectReturn','Verify a borderline investment decision before rounding','Compare the unrounded result at the specified hurdle with the decision shown at display precision. Check the treatment of equality and identify any change of outcome caused solely by rounding.',['decision']],
  ['CREDITDATE','MService MCovenant MCredit','Check the dated credit conclusion against the applicable test','Rebuild the last applicable test through the as-of date using only terms then in effect. Compare it with the stated decision criterion. Distinguish a forecast warning from an observed breach.',['date','decision']],
  ['CLOSEFX','MEntry MFunding','Verify deal funding on a common closing basis','Compare the dated consideration and financing commitments in the stated currency. Isolate rate and scale differences from a genuine unfunded amount and flag any source unavailable at the assumed close.',['date','currency']]
 ]);
 group({outputAction:update},[
  ['DATEVALUE','MDiscount MTerminal Bdcf MValue','Separate valuation-date roll from a change in assumptions','Use a common assumption set to isolate the effect of advancing the valuation date. Identify cash flows that left the projected period and check that the first discount interval, terminal discounting and dated claims move together.',['date']],
  ['CASHDATE','MReceipts MPayments MCashPlan','Check the opening cash cutoff after a date change','Match the opening balance at the new cutoff to transactions already settled. Check that moving the date removes those settlements from future receipts and payments while retaining outstanding items once.',['date']],
  ['BUDGETSIGN','MBudget MRevision','Keep ownership and authorization separate across versions','Compare the owner of the proposed revision with the approval record for the frozen budget. Identify exactly which version may change and flag any attempt to treat ownership as approval of a new target.',['owner']]
 ]);
 group({calculations:build,platform:excel,orientation:horizontal},[
  ['EXITCOL','MExit MReturns','Test a change of exit column against the sponsor cash series','In an isolated test, move the exit to an adjacent date column. Verify the old exit receipt disappears, proceeds enter once on the new date and the annualized return uses the revised holding period. Restore the original exit.'],
  ['DCFGRID','MDiscount MTerminal Bdcf MSensitivity','Verify the dated Excel valuation behind the sensitivity grid','In an isolated test of the grid, compare one off-center result with the underlying forecast columns at those assumptions. Check that the terminal amount uses the final explicit period and that the table follows a shifted date anchor. Restore the original inputs.',['date']]
 ]);
 group({method:top,calculations:verify},[
  ['TERMGROWTH','MRevenue MTerminal Bdcf','Check the market share implied by the continuing value','Compare the final explicit market share with the first continuing year using the supplied sales and market assumptions. Flag any discontinuity and its effect on value. Leave the comparison open if the market projection is unavailable.']
 ]);
 group({outputAction:update,model:filled},[
  ['MERGERBASE','MStandalone MSynergy MCombined MEps','Check whether savings are already in the revised standalone case','Compare the prior and revised standalone cost bases. Identify savings moved into the standalone forecast and trace their removal from incremental synergies through combined earnings and per-share results.'],
  ['EXITDEBT','MDebt MSweep MExit MReturns','Check revised paydown against the preserved exit case','Trace the change in debt repayment through interest, remaining exit debt and distributable proceeds. Identify any repayment reflected both in the revised closing debt and as a separate deduction from sponsor proceeds.']
 ]);
 group({calculations:build,method:bottom},[
  ['FUNDING','MReceipts MPayments MCashPlan MCapitalNeed','Test a settlement delay against the funding decision','In an isolated test, shift a material receipt beyond a scheduled payment. Check the first date the specified funding threshold is crossed, borrowing available on that date and any remaining gap. Restore the expected settlement date.',['decision']]
 ]);

 // Changes in period coverage and reporting basis can distort historical comparisons.
 group({outputAction:update,orientation:horizontal},[
  ['TRENDEXTEND','MGrowth MTrend','Test the newly added growth observation','Trace the new chart point to the current and matching prior-year columns. Check that extending the chart also moves the comparison endpoint and excludes any average or subtotal column.'],
  ['DEPROLL','MDep MAssets','Check the first new depreciation column','For a vintage schedule, compare an asset reaching the end of its life with one entering service in the extension period. Trace each charge into closing assets and flag any copied charge beyond the remaining depreciable base.']
 ]);
 group({model:partial,calculations:verify},[
  ['BLANKTREND','MProfit MTrend','Detect missing profitability points plotted as zero','Compare the plotted margins and average with the observations supported by both earnings and sales. Identify a blank period included as a zero return and quantify its effect on the reported average.'],
  ['PARTUTIL','MUtil MGrowth','Check the earliest comparable period','Find the earliest period with the required opening balances and prior-year observations. Identify any turnover or growth calculation that silently substitutes a zero for missing history and report the affected periods.']
 ]);
 group({calculations:verify,orientation:vertical},[
  ['ASOFROWS','MLeverage MLiquidity MTrend','Align closing balance dates across the two ratio series','Trace one pair of plotted leverage and liquidity ratios to the underlying balance rows by entity and date. Check whether a missing observation shifts one series relative to the other after sorting.']
 ]);
 group({calculations:verify,model:filled},[
  ['RETURNBASE','MCapital MProfit MDupont3 MDupont5','Separate the supplied return denominators','Compare the equity balances in both DuPont calculations with those used for reported return on equity. Independently verify that a link to invested capital has not replaced the equity denominator in either decomposition.'],
  ['EQUITYROLL','MEquity MBs','Check prior-period corrections to opening equity','Reconcile the supplied opening reserves to the preceding reported close and the documented restatements outside the workbook. Flag a correction that appears again in the current-period movement.']
 ]);
 group({outputAction:update,model:filled},[
  ['TAXROLL','MTax MFcf','Separate revised operating taxes from cash settlements','Trace a change in the tax assumptions to operating tax, prior-period settlements and free cash flow. Identify a prior liability deducted twice or a financing-related tax change entering an unlevered projection.'],
  ['REVISEDPPA','MPurchase MCombined MEps','Trace a revised purchase allocation to earnings','Compare the revised allocation with the preserved close. Reconcile changes in incremental depreciation or amortization to combined earnings and the per-share result. Check that old acquisition adjustments were replaced once.']
 ]);
 group({outputAction:create,model:filled},[
  ['COVERDATE','MCover MDash','Separate the new reporting date from the inherited release','Match the intended as-of date to the proposed cover, dashboard and comparison period. Flag a copied publication date, prior approval or stale case label that could identify the output as the old release.',['date']]
 ]);
 group({method:hybrid,calculations:verify},[
  ['FCFCASE','MRevenue MWC MFcf Bdcf','Check that the valuation follows one operating forecast','Trace sales from the governing method through working capital and discounted free cash flow. Independently identify any period where the comparison forecast drives investment while the governing forecast drives earnings.']
 ]);
 group({platform:excel,calculations:build,orientation:horizontal,method:bottom},[
  ['CAPEXSTEP','MRevenue MAssets MDep MFcf','Test the timing of a capacity increase','In an isolated Excel test, shift a documented expansion by one period. Check the linked columns for capacity-dependent sales, cash expenditure, depreciation from the service date and free cash flow. Restore the original schedule.']
 ]);

 // Equivalent risks in the selectable full-workflow and focus blocks.
 group({model:filled,calculations:verify},[
  ['FPALINK','F10','Check whether supplied statements depend on a forced balance','Identify any entry determined solely by the difference between assets and financing. Rebuild the affected period without the unexplained entry outside the workbook and report the discrepancy.'],
  ['VALUEREVIEW','V5 V7 V8','Independently check the supplied value at the forecast boundary','Trace the last forecast and first continuing cash flow into the preserved enterprise-to-equity bridge. Reconstruct the boundary outside the model and report any cash flow counted in both periods.']
 ]);
 group({method:bottom,orientation:horizontal},[
  ['FPACOST','F5 F6','Align demand and paid capacity in the same operating period','Trace peak demand in one column into staffing and paid hours for that period. Check the adjacent column for misplaced hours, carryover costs or a second allocation of capacity.'],
  ['CAPACITY','Bcapacity Bplans','Check plan demand in peak-period columns','Translate active plans into occupied slots in the busiest period. Check that a plan sold earlier consumes capacity on the service date and is excluded after cancellation.']
 ]);
 group({outputAction:update,method:hybrid},[
  ['VALUEMETHOD','V4 V10','Separate a forecast-method switch from a change in price expectations','Compare the old and proposed operating and market estimates on a common horizon. Explain whether a changed gap to the implied operating target comes from updated assumptions or a different governing forecast.']
 ]);
 group({calculations:verify,outputAction:update},[
  ['FPACLOSE','F2 F12','Validate the proposed close before any update','Compare the proposed historical extract with the saved forecast by account and period outside the workbook. Report the exact rows that would replace forecast values and isolate prior-period corrections.'],
  ['FOCUSROLL','Bforecast Bstress','Check the downside comparison on an unchanged forecast vintage','Compare the proposed new close with the prior downside case on common open periods. Separate the effect of replacing forecast months with actuals from a change in stress assumptions. Leave both versions untouched.']
 ]);
}
