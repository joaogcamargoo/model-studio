// v9. A reference aspect and at least two explicit model settings must match.
// Optional source types, paths and project fields narrow the selection further.
function registerReferenceInteractions(){
 const group=referenceGroup(9,'R.REF9');
 const plan='Planning only',verify='Verify only',build='Calculate and build';
 const create='Create new model',update='Update existing model';
 const none='No model yet',blank='Blank template',partial='Partly filled',filled='Filled model';
 const excel='Excel',sheets='Google Sheets',numbers='Numbers',python='Python';
 const horizontal='Horizontal',vertical='Vertical',hybrid='Hybrid';
 const top='Top-down',bottom='Bottom-up',summary='Top to bottom',detail='Bottom to top';

 group('structure',{calculations:build,outputAction:create},[
  ['VALSCOPE','MIncomeBasis/MMarketBasis/MAssetBasis/MDealBasis','Rebuild the scope for the selected interest','Map the example’s input, calculation and result sections to the chosen approaches. Omit unselected methods and identify any missing rights, dates or ownership information.'],
  ['VALMARKET','MTrading/MPrecedent','Keep the comparison population independent','Use the reference table structure only. Replace every observation, metric date and inclusion flag. Check that hidden rows and summary ranges exclude the example.'],
  ['VALASSETS','MNav/MReplace/MLiquidate','Reconcile the target asset register','Match the example’s asset classes and priority columns to the target. Flag omitted assets, duplicate IDs, inapplicable lien ranks or a different premise of value.']
 ]);
 group('method',{calculations:build,outputAction:create},[
  ['VALINCOME','MDdm/MCapIncome/MEva','Verify the capitalization convention','Compare the example’s first benefit date, capital claim, compounding and continuing assumptions with the selected calculation. Rebuild the result with target evidence.'],
  ['VALRIGHTS','MRoyalty/MExcess/MOption','Reassess contractual assumptions','Match the target rights, remaining life, uncertainty and exercise terms before borrowing a calculation. Do not import example rates, payoffs or attrition curves.']
 ]);
 group('presentation',{calculations:build,outputAction:create},[
  ['VALFIELD','MField','Replace every reference range','Rebuild chart links, units, labels and scale for the chosen methods. Inspect hidden series and shapes for stale values. Omit unsupported intervals and disclose exclusions.']
 ]);

 group('method',{calculations:build,outputAction:create},[
  ['FPAPERIOD','MPlanCycle/MAop','Reconcile the planning calendar','Map the example’s close boundary and fiscal rollup to the selected plan. Keep the target year, approved versions and actuals independent of example data.'],
  ['FPADRIVER','MCaseImpact/MPricing/MWorkforce','Verify the driver definitions','Match the unit, timing, population and calculation of each borrowed driver to the target. Rebuild one effect using the target inputs and identify any changed denominator.'],
  ['FPALIMIT','MZeroBase/MSpendPlan/MAllocation','Keep decisions separate from the example','Trace how the example handles eligibility, funding and approvals. Retain only the method and reconcile to the actual decisions and limits for this project.'],
  ['FPALOAD','MMapping/MRefresh/MParallel','Separate the example from the reporting process','Map the example reporting logic to the target field definitions. Exclude example connections and schedules. Verify with a frozen offline comparison.']
 ]);

 // A new design, a protected master and a populated baseline have different constraints.
 group('structure',{model:none,calculations:plan,outputAction:create},[
  ['FIRST','MFormat/MInputs/F3','Define the first build independently of the example','For each retained section, distinguish what the new model needs from what the example already had. List any missing source, initialization step and sign-off needed before the section can be built. Leave the file uncreated.']
 ]);
 group('structure',{model:none,outputAction:update},[
  ['ABSENT','MFormat/MInputs/MData/F3/V2','Keep the design file out of an unassigned update','The setup requests an update but identifies no existing model. Mark the target unresolved. Do not treat the example as the missing workbook or write to it. Request the correct target or a revised output action.']
 ],'location');
 group('layout',{model:blank,platform:excel},[
  ['MASTERSTYLE','MFormat/MInputs/F3','Check input styles against actual cell protection','Compare one editable input and one formula in the blank master with the example’s style key. Flag any proposed style that suggests a locked cell can be edited or disguises an unlocked formula.']
 ]);
 group('structure layout',{model:blank,orientation:horizontal},[
  ['SPACERS','MTime MInputs','Map the example to the template’s usable period slots','Match dated inputs to unlocked template columns. Mark merged headers, spacer columns and preprinted totals that look like additional periods in the reference layout. Identify the first unsupported date.']
 ]);
 group('structure',{model:blank,direction:summary},[
  ['FRONT','MCover/MDash/F3','Keep the master’s entry points when adding a front summary','Compare the reference landing page with the master’s instructions and required input sequence. Record how the reviewer reaches unfinished inputs from the proposed first page without repurposing protected sections.']
 ]);
 group('method',{model:blank,method:bottom},[
  ['INPUTS','MDrivers MInputs','Check that the blank master accepts the underlying units','Identify which reference drivers require a unit count, rate and effective date. Locate distinct fields for them in the master and flag any line that accepts only a hardcoded total.']
 ]);
 group('presentation',{model:blank,calculations:verify},[
  ['EMPTY','MDash/MTrend','Detect an example chart that appears populated in an empty model','Inspect the origin of visible points and labels without refreshing the master. Identify any sample series, cached result or fixed text that survives when no verified observations exist. Leave numerical conclusions open.']
 ]);
 group('layout',{model:partial,orientation:vertical},[
  ['MISSINGROW','MActuals/MInputs/F2','Distinguish an absent record from an empty display row','Map a break in the reference’s row grouping to the expected entity and date keys. Flag an observation omitted entirely from the partly filled target even when the visible row spacing matches.']
 ]);
 group('method',{model:partial,method:top},[
  ['RESIDUAL','MBudget MRevenue','Allocate only the portion unsupported by actuals','Determine which parts of the target are already represented by confirmed amounts. Flag a reference allocation basis that would spread the full target over the remaining departments or periods a second time.']
 ]);
 group('structure layout',{model:partial,calculations:build,outputAction:update},[
  ['ISLANDS','MInputs/MActuals/F3','Protect isolated entries inside a redesigned range','After confirming scope and backup, compare the approved gaps with the reference’s continuous input band. Verify that filling the allowed gaps preserves isolated formulas, existing overrides and confirmed zeros inside that band.']
 ]);
 group('structure',{model:filled,platform:excel,outputAction:update},[
  ['SPAN','MFormat/F3','Identify changes to grouped sheet references','Compare the planned reference tab sequence with formulas spanning a range of worksheets. List any sheet that would enter or leave an existing total solely because its position changed.']
 ]);
 group('layout',{model:filled,orientation:hybrid},[
  ['HIDDEN','MTime MActuals','Account for rows hidden by the example’s report design','Map an existing posting in a category the example groups under Other. Check that it reaches one dated report column even when the category is hidden, renamed or missing from the reference.']
 ]);
 group('structure method',{model:filled,method:hybrid},[
  ['LEGACY','MDrivers/MRevenue/V4/F5','Identify the source of the existing forecast before borrowing a second method','Trace which estimate already governs the filled model. Flag an example reconciliation that would feed that estimate into both methods or silently replace an approved override.']
 ]);
 group('structure presentation',{model:filled,direction:detail,outputAction:update},[
  ['PUBLISHED','MDash MRevision','Retain the published result while reorganizing its supporting detail','Map the existing release identifier and underlying schedules to the proposed drill-down path. Check that readers can still reach the original published value separately from any revised detail.']
 ]);

 // Period keys and platform features affect how a design can be carried over.
 group('layout',{platform:excel,orientation:horizontal},[
  ['EXCEL3','MIs MCf MBs','Check copied Excel references at the statement boundaries','Compare the example’s absolute, relative and mixed references at the first forecast column. Check that net income, closing cash and retained earnings point to the intended local rows at both ends of the timeline, including after an inserted spacer.'],
  ['VINTAGES','MAssets MDep','Verify the diagonal of the reference depreciation schedule','Map one asset placed in service partway through the forecast to its first eligible column. Identify where a copied diagonal, fill color or locked column would start a charge before commissioning or extend it past the useful life.']
 ]);
 group('layout presentation',{platform:excel,orientation:vertical},[
  ['TABLE','MTrend/MDash','Review chart ranges when a styled Excel table grows','Compare the reference series with the target table headers, data body and totals row. Check whether a new dated record would expand the series once while leaving the calculated total outside the plot.']
 ]);
 group('layout',{platform:sheets,orientation:vertical},[
  ['SORT','MTime MInputs','Keep input types attached to the record after sorting','Identify any validation or conditional format copied by row position from the example. Check whether sorting a shared sheet by date would apply a rate format or input rule to another measure.']
 ]);
 group('layout presentation',{platform:sheets,orientation:hybrid},[
  ['SHEETPIVOT','MTime MDash','Check a shared chart when the pivot gains a category','Map the example’s chart series to the current pivot labels. Identify how an added or missing category could change a series color, move a total into the chart or swap the order of scenarios.']
 ]);
 group('structure layout',{platform:numbers,orientation:horizontal},[
  ['TABLEHEAD','MTime/MFormat/F3','Translate a continuous heading into table headers','Compare period labels across the separate Numbers tables used for the proposed layout. Identify any table whose own header or footer would cause the same visible column position to represent a different date.']
 ]);
 group('layout presentation',{platform:python,orientation:horizontal},[
  ['RENDER','MDash/MTrend','Preserve the fiscal column order in a generated report','Map the example’s period labels to ordered date keys before rendering. Check the year boundary and a missing month so sorting formatted strings cannot move a point or attach it to the wrong label.']
 ]);
 group('structure layout',{platform:'Other',outputAction:create},[
  ['EXPORT','MFormat/F3','Define an equivalent for each unsupported section control','Identify the reference’s hidden groups, protected areas and navigation controls that the destination cannot retain. Specify visible substitutes in the new deliverable and a way to confirm the example is not required to navigate it.']
 ]);
 group('layout',{platform:excel,outputAction:update},[
  ['LOCALE','MTime MInputs','Reconcile the reference formats with the workbook’s date system','Compare a known date and decimal input in the example with the update target’s stored type, date system and locale. Flag a copied format that would display a plausible but incorrect date or magnitude.']
 ],'platform');
 group('structure',{platform:sheets,outputAction:create},[
  ['LINKS','MCover/MFormat/F3','Rebuild navigation for the new spreadsheet identity','Identify links encoded with the example’s spreadsheet or tab identifiers. Map them to intended local destinations and flag links that would send a recipient back to a private reference file.']
 ]);
 group('structure',{platform:python,direction:summary},[
  ['ORDER','MDash/F3/V11','Separate report order from execution order','Compare the reference’s first displayed result with the sequence that produces it. Specify how the summary will wait for current inputs and validation instead of reading a prior run’s output.']
 ]);
 group('layout',{orientation:vertical,direction:detail},[
  ['FOOTERS','MInputs MCosts','Keep section footers outside the next detail group','Match the reference’s summary-below-detail convention to row keys in the current cost table. Identify repeated headers and subtotal rows that could be interpreted as cost records during a roll-up.']
 ]);
 group('structure presentation',{orientation:horizontal,direction:summary},[
  ['PERIODLINK','MTime MDash','Open the supporting schedule at the requested period','Follow one headline to the proposed dated column, including the first projection after a hidden history group. Flag a reference link that opens the correct section but defaults to the wrong reporting period.']
 ]);
 group('structure layout',{orientation:hybrid,outputAction:update},[
  ['RENAME','MInputs MTime','Keep existing data keys stable when adopting new captions','Map each proposed display caption to the current vertical field and horizontal period. Identify any label that also serves as an import key and would break an existing refresh if renamed in place.']
 ]);
 group('structure',{direction:detail,outputAction:create},[
  ['STANDALONE','MDrivers MInputs','Close the dependency chain in the separate deliverable','Trace a supporting input through the proposed order and identify external named ranges or lookup tables that exist only in the reference. Specify a local, approved source for each missing dependency.']
 ]);
 group('structure',{direction:summary,outputAction:update},[
  ['SCOPE','MCover/MFormat/MDash/F3','Identify summary changes that would move protected sections','Compare the proposed summary-first design with the named update scope. List anchors, navigation targets and downstream addresses that would move outside that scope. Keep unapproved changes pending.',['destination']]
 ]);

 // Forecast mechanics, build direction and permissions.
 group('method',{method:bottom,platform:excel},[
  ['WEIGHTS','MOperating MRevenue','Distinguish relative activity cells from shared unit rates','Compare a copied driver formula across two products and periods. Check that product quantities move with their own lines and that any shared price, conversion or rate refers to the intended local assumption.']
 ]);
 group('method',{method:top,platform:sheets},[
  ['FILTER','MRevenue MBudget','Keep the allocation base stable under report filters','Compare the example’s filtered allocation table with the agreed population of departments. Flag a formula that redistributes the same company target whenever a viewer hides a department.']
 ]);
 group('method',{method:hybrid,platform:python},[
  ['GRAIN','MOperating MRevenue','Check the grain before combining the reference estimates','Map the market series and operating records to a common entity and period. Identify the aggregation needed before joining them so a single market estimate cannot be repeated for every product.']
 ]);
 group('method layout',{method:top,orientation:horizontal},[
  ['SEASON','MTime MRevenue','Map the reference allocation calendar to this fiscal year','Locate the first and last period governed by one annual target. Identify where a copied sequence of monthly weights would restart in the wrong month or treat a partial year as a full one.']
 ]);
 group('method layout',{method:bottom,orientation:vertical},[
  ['COHORT','MPipeline MRevenue','Align conversion lags with cohort keys','Map the reference’s offsets to the event date for each local cohort. Check how a missing period or a second opportunity on the same date affects the first recognized sale.'],
  ['PAY','MStaff MCosts','Separate positions from people in the referenced payroll pattern','Identify the correct unit for a transfer, vacancy or split role. Flag a row layout that counts both the outgoing and incoming assignment as a full paid period.']
 ]);
 group('method layout',{method:hybrid,orientation:hybrid},[
  ['GAP','MDrivers MForecast','Keep the difference between methods visible after reshaping','Map both estimates and the reconciliation difference from source keys to a reporting column. Flag a missing estimate that the reference pivot would convert to zero or suppress from the comparison.']
 ]);
 group('method structure',{method:bottom,direction:summary},[
  ['INVERT','MDrivers MRevenue','Check that the displayed target does not set the operating volume','Follow the first sales headline back to units and price. Identify any reference formula that solves volume from that same headline and would make the bottom-up assessment circular.']
 ]);
 group('method structure',{method:top,direction:detail},[
  ['CASCADE','MRevenue MBudget','Distinguish allocations from the decision input','Trace the top-down target into the detail-first presentation. Mark the one authoritative target and flag any roll-up that would overwrite it rather than expose an allocation difference.']
 ]);
 group('method',{method:bottom,outputAction:update},[
  ['OVERRIDES','MDrivers MOperating','Protect approved driver exceptions when adopting a new build','Compare the reference’s standard driver hierarchy with existing local exceptions. Identify the override key and expiry date and flag any proposed revision that would replace an approved exception with a generic rule.']
 ]);
 group('method',{method:top,outputAction:create},[
  ['BASE','MDrivers MRevenue','Replace the borrowed market baseline in the new model','Identify the reference file’s base year, perimeter and share denominator. Map each to an approved source for the new file and flag any implied market size still derived from the example’s sales.']
 ]);
 group('method',{method:hybrid,calculations:verify},[
  ['RECON','MDrivers MScenario','Test the example’s reconciliation policy independently','Using approved data outside the model, reconstruct the selected case under both methods. Compare the effect of the example’s weighting or override rule with the current governing policy. Leave the selector unchanged.']
 ]);
 group('method',{method:bottom,calculations:plan},[
  ['UNSUPPORTED','MOperating/MPipeline/K0/K1','Define the fallback for an unavailable reference driver','Identify an operating input required by the example that cannot be observed at the local frequency. Specify an evidence request and a test for a proposed proxy without estimating a value.']
 ]);
 group('method presentation',{method:top,calculations:build},[
  ['CEILING','MRevenue MDash','Check what the target marker does when demand changes','In an authorized test, vary a supported market driver while holding the approved target fixed. Verify that the projected series changes independently of the reference-style target line. Restore the original inputs.']
 ]);
 group('structure',{calculations:plan,direction:detail},[
  ['HANDOFF','MInputs MDrivers','Plan the handoff from input owners to the final report','Identify which reference sections can be specified now, which require evidence and where a pending assumption must stop the build. Record the dependency order without entering values.']
 ]);
 group('presentation',{calculations:verify,direction:summary},[
  ['REVIEW','MDash/MTrend/V11/F12','Verify the opening view before drilling into detail','Record the first visible case, period and filter. Reconstruct one headline outside the model from the corresponding detailed evidence. Report any difference caused by the example’s default view without changing the saved selections.']
 ]);
 group('layout',{calculations:verify,orientation:hybrid},[
  ['RECONROW','MActuals MVariance','Check the effect of hidden comparison rows','Outside the workbook, reproduce a displayed variance from the complete vertical records. Isolate differences caused by the example’s grouping, omitted rows or reversed comparator order.']
 ]);
 group('presentation',{calculations:plan,platform:excel},[
  ['MOCK','MScenario MDash','Specify the selector state for the proposed Excel dashboard','List the linked cell, available cases and visible title required by the example’s control. Describe the expected response to a case change without creating the control, switching cases or computing results.']
 ]);
 group('layout',{calculations:verify,platform:sheets},[
  ['SHARED','MInputs/MFormat/F3','Review effective formatting in the shared workbook','Compare an input and an exception under the existing conditional-format order with the example. Record any higher-priority rule that hides an error or changes an editable cue. Leave all rules and sharing settings intact.']
 ]);
 group('layout presentation',{calculations:build,orientation:vertical,outputAction:create},[
  ['APPEND','MActuals MTrend','Test whether the new chart follows the next record','In a test copy of the authorized output, append a supported observation at the next reporting date. Verify the visual gains one point, retains the prior series order and excludes display totals. Discard the test change.']
 ]);

 // Source-specific design risks. A design example never enables a data source.
 group('structure layout',{platform:excel,orientation:horizontal},[
  ['PDF','MData MTime','Check repeated PDF headers against the Excel section map','Map a table that crosses a page boundary to the reference column pattern. Flag repeated labels, changed period order or a unit caption on the second page that could be mistaken for a second set of values.',[],['PDF']]
 ]);
 group('layout',{platform:excel,outputAction:update},[
  ['SHEET','MData MInputs','Check collisions between reference names and approved source names','Compare workbook and sheet scope for one identically named range in the example and the target. Identify the exact authorized spreadsheet range the current input must resolve to after the proposed style or tab change.',[],['Spreadsheet']]
 ],'location');
 group('structure method',{platform:python,method:bottom},[
  ['SQL','MData MOperating','Check whether reference groups duplicate database activity','Map each approved query key to the activity unit used by the reference model. Identify any grouping join in the proposed Python transformation that would attach an event to more than one operating line.',[],['SQL']]
 ]);
 group('layout',{platform:sheets,orientation:vertical},[
  ['CSV','MData MActuals','Protect leading zeros and period keys in the shared import','Compare one exported code and ambiguous date with the example’s display formats. Check that the target key remains distinct after parsing and that a formatted text row cannot be skipped by the date filter.',[],['CSV']]
 ]);
 group('presentation',{platform:python,outputAction:create},[
  ['PYTHON','MData MDash','Tie rendered charts to the approved pipeline run','Map the proposed chart inputs to the approved output dataset, run ID and parameters. Identify copied notebook outputs, embedded images or example-specific paths that could survive a fresh render without using current data.',[],['Python']]
 ]);
 group('structure',{calculations:build,outputAction:create},[
  ['PATH','MData','Prevent the reference and new output from entering the same import','Resolve the example, source search pattern and destination from the named workspace. Confirm that both the design file and the newly generated output are excluded from subsequent financial imports.',['workspace','destination','dataSources']]
 ],'location');
 group('layout',{model:filled,calculations:verify},[
  ['EVIDENCE','MData MIs','Check how display rounding differs from the original evidence','Using the cited PDF and approved spreadsheet outside the model, trace one displayed statement amount to its unrounded source. Separate the example’s presentation scale from a genuine discrepancy.',['currency'],['PDF','Spreadsheet']]
 ]);
 group('structure presentation',{model:filled,outputAction:update},[
  ['REQUEST','MFormat/MDash/F3','Separate requested visual changes from unapproved model changes','Compare each design note with the named update scope. Flag a seemingly visual request that would require a new metric, a change in aggregation or a change outside the authorized sections.',['destination']]
 ],'notes');
 group('presentation',{platform:excel,calculations:verify},[
  ['SNAPSHOT','MDash/MTrend','State what can be verified from the saved outline','Distinguish testable properties of the target Excel chart from visual features absent from the saved outline. Record unavailable reference colors, label placement or axis bounds as unresolved rather than reporting a match.']
 ],'outline');

 // The model determines which comparisons are meaningful.
 group('structure layout',{model:filled,calculations:verify},[
  ['LINK3','MIs MCf MBs','Check the apparent tie between restyled statements','Independently trace reported earnings, cash and equity for a period where the source and example use different subtotal labels. Report any apparent tie caused by linking two display copies of the same number. Keep both workbooks unchanged.'],
  ['DUPONT','MProfit MDupont3 MDupont5','Check which figures the two return decompositions share','Compare the underlying return definition and averaging dates outside the workbook. Identify a discrepancy hidden when the example displays both decompositions with the same rounded headline.'],
  ['EARNINGS','MIs MEquity MBs','Trace adjustments hidden in the reference equity subtotal','Outside the model, reconcile the retained earnings movement to the local earnings, distributions and adjustments. Identify a separately reported movement that disappears under a combined line in the reference.']
 ]);
 group('layout',{orientation:vertical,outputAction:update},[
  ['KEY3','MIs MCf MBs','Keep statement links stable when a reporting row is inserted','Compare the reference row pattern with the target entity, period and version keys. Identify the first later period whose opening cash or earnings link would change if an inserted line shifted a positional reference.'],
  ['TERMS','MDebt MService','Retain the correct term version when extending the debt rows','Match the facility, effective date and amendment version behind each visual group. Flag a copied loan row that would apply the latest rate or repayment terms to a prior payment.']
 ]);
 group('layout method',{model:partial,orientation:horizontal,outputAction:update},[
  ['ROLL','MActuals MForecast MRevision','Protect the partly closed column during a forecast roll','Map the reference’s single actuals boundary to the local close status by line. Identify which cells in the transition column still need estimates and which approved actuals must survive an update.']
 ]);
 group('structure method presentation',{method:hybrid,outputAction:update},[
  ['REVISION','MForecast MRevision MDash','Preserve the reason for a change of forecast method','Map the earlier and proposed results to the same displayed dates. Separate a change in the chosen forecast route from new assumptions or actuals, and keep the prior release accessible from the proposed summary.']
 ]);
 group('presentation',{model:filled,orientation:horizontal,outputAction:create},[
  ['VINTAGE','MForecast MDash','Remove stale horizon labels from the new forecast view','Compare the example’s fixed chart extent and forecast title with the dated columns in the new design. Mark any period that would still display an old vintage after the horizon shifts.']
 ]);
 group('method presentation',{method:top,direction:summary,outputAction:update},[
  ['BUDGET','MBudget MVariance MDash','Keep reallocated targets out of the approved comparison','Map the reference’s first displayed target to the working allocation and its variance comparator to the approved budget. Flag a shared link that would revise both series and conceal the allocation change.']
 ]);
 group('layout presentation',{orientation:hybrid,calculations:verify},[
  ['VAR','MActuals MVariance MDash','Test the sign shown by the grouped variance chart','Outside the report, trace one expense and one revenue record through the pivot to the displayed variance. Check whether reference sign formatting and the chart color rule reverse the favorable direction twice.']
 ]);
 group('method',{method:bottom,model:partial},[
  ['CASH','MWC MReceipts MPayments','Keep the opening settlement pipeline separate from new activity','Map the example’s collection and payment curves to the existing open-item ledger. Identify dates where incomplete balances might be filled with forecast invoices already present in the opening population.']
 ]);
 group('layout presentation',{orientation:horizontal,direction:summary},[
  ['LIQUIDITY','MCashPlan MCapitalNeed MDash','Make the peak financing date visible above grouped cash periods','Trace the proposed funding headline to its dated shortfall column. Flag a reference summary that shows only period-end cash or uses a grouping level that would conceal an earlier borrowing need.']
 ]);
 group('structure layout method',{model:filled,outputAction:update,calculations:build},[
  ['DEBT','MDebt MSweep MCf','Check cash flow classification after replacing the repayment layout','In the authorized revision, reconcile a sweep to cash paid and the reduction in debt. Check whether a mandatory repayment embedded in the example’s sweep subtotal is already shown on a separate local financing line. Compare with the backup.']
 ]);
 group('structure method',{direction:detail,method:bottom},[
  ['FCF','MIs MTax MWC MFcf','Follow local cash adjustments into the valuation build','Map the reference starting profit to the target statement subtotal. List which taxes and working capital effects are already reflected before following the proposed operating build into free cash flow. Identify each adjustment exactly once.']
 ]);
 group('method layout',{orientation:horizontal,method:hybrid},[
  ['DCF','MFcf MDiscount MTerminal Bdcf','Align both forecast routes at the terminal handoff','Locate the final explicit period under each route and the first continuing period on the current timeline. Check that switching methods would not move the terminal date, repeat a cash flow or retain the example’s discount offset.']
 ]);
 group('method',{model:filled,calculations:verify,outputAction:update},[
  ['DCFBASIS','MDiscount MTerminal Bdcf MValue','Separate valuation convention changes from updated assumptions','Outside the workbook, hold the approved flows fixed and compare the current and proposed timing conventions at the stated date. Report the part of the equity difference due to the example’s timing separately from assumption changes.',['date']]
 ]);
 group('layout presentation',{platform:excel,orientation:horizontal},[
  ['GRID','Bdcf MSensitivity MDash','Match the displayed valuation to the intended grid coordinates','Map the example’s row and column variables to the local Excel input cells. Identify whether a transposed grid, reversed rate order or copied highlight would point the dashboard to a different valuation case.'],
  ['EXIT','MEntry MExit MReturns MDash','Check the selected exit column behind the sponsor chart','Map the reference’s holding-period labels to local entry and exit dates. Check that the exit proceeds, elapsed years and highlighted return all move together and that the entry column cannot count as a year held.']
 ]);
 group('structure method',{model:filled,outputAction:create},[
  ['BUYOUT','MEntry MFunding MDebt MSweep MExit MReturns','Separate inherited financing from the new transaction','Identify old debt that is refinanced, retained or repaid at entry. Map the reference waterfall to the facilities that remain and flag any balance that would be funded at closing and then deducted again on exit.'],
  ['MERGER','MStandalone MPurchase MSynergy MCombined MEps','Map the deal perimeter before reusing the consolidation design','Compare the reference closing date and adjustment columns with the proposed transaction. Identify pre-close earnings, embedded synergies or existing purchase adjustments that a fresh combination would include twice.']
 ]);
 group('method presentation',{method:bottom,calculations:verify},[
  ['SYNERGY','MSynergy MCombined MEps','Verify the timing behind displayed accretion','Independently compare the period benefit supported by the current implementation schedule with the reference’s run-rate presentation. Identify any per-share impact from showing a full benefit before it is earned.']
 ]);
 group('structure presentation',{model:filled,outputAction:update},[
  ['CREDIT','MService MCovenant MCredit MDash','Keep prior covenant status visible after an amendment','Map the reference’s single status badge to the applicable agreement version at each test date. Flag a proposed headline that would apply revised limits retroactively or treat an earlier waiver as a current pass.'],
  ['FUNDING','MEntry MFunding MDash','Show revised consideration without losing the closing balance','Identify which headline shows purchase consideration and which reflects total closing uses. Mark each fee and refinancing line the example groups differently so a revised price cannot hide an unfunded use.']
 ]);
 group('method layout presentation',{orientation:vertical,calculations:verify},[
  ['SERVICE','MDebt MService MCovenant','Check a covenant measured over several reporting rows','Reconstruct one test outside the workbook using the applicable observation window and agreement definition. Compare the result with the displayed status and identify a missing or duplicate row hidden by the reference grouping.']
 ]);
 group('method layout',{platform:excel,calculations:build,outputAction:create},[
  ['PROJECT','MInvestment MProjectReturn','Check imported project timing conventions in the new Excel model','In the authorized output, reconcile the initial outlay and first dated receipt to the selected return formulas. Test whether the example’s assumed regular intervals would obscure an irregular first period or discount the initial outlay twice.']
 ]);
 group('method presentation',{method:hybrid,calculations:build},[
  ['CASES','MScenario MSensitivity MDash','Test a case switch that also changes the forecast route','In an authorized test, hold the grid inputs fixed while switching the governing method. Verify that the displayed outcome, headline label and highlighted cell all refer to the same route. Restore the starting selections.']
 ]);
 group('layout presentation',{model:filled,calculations:verify,platform:excel},[
  ['RATIOS','MProfit MUtil MLeverage MLiquidity MGrowth MTrend','Verify trend formatting against the underlying ratio definitions','Outside the workbook, reproduce one rate, one multiple and one days measure. Check the cached Excel series and axis formats against those units. Report any benchmark still pointing to the example’s date span.']
 ]);
 group('structure layout method presentation',{orientation:hybrid,direction:summary,calculations:verify},[
  ['FULLPATH','MTime MDrivers MDash','Audit a headline through the translated reference design','Starting at the first displayed metric, trace the case, column and driver back to the vertical records. Reconstruct the metric independently, identify the first divergence from the displayed value and record whether the cause is selection, aggregation, timing or styling.']
 ]);

 // Older workflow stages and independently selectable analysis blocks.
 group('structure layout',{model:filled,direction:summary,outputAction:update},[
  ['SCOPEVAL','V1 V3 V8','Match the opening valuation summary to the existing perimeter','Compare the proposed headline claim, normalization captions and equity adjustments with the current entities and valuation date. Flag any existing adjustment that a renamed or merged reference row would hide.'],
  ['SCOPEPLAN','F1 F10 F12','Preserve the approved close behind the revised front page','Map the proposed decision summary to the existing sign-off date and integrated statements. Identify any link that would display a working forecast under the approved close heading.']
 ]);
 group('structure method',{calculations:verify,platform:python,orientation:vertical},[
  ['VALCHECK','V4 V5 V6 V7','Reconstruct the final forecast boundary from dated rows','Independently group the approved dated records into the reference’s explicit and continuing sections. Compare the last explicit cash flow, first continuing flow and rate date with the current valuation. Report a duplicated or missing transition row without writing to the model.']
 ]);
 group('structure method',{model:partial,method:bottom,direction:detail},[
  ['PLANBUILD','F5 F6 F8','Map incomplete operating activity into staffing and cash timing','Identify an active unit that has a sales record but incomplete staffing or collection detail. Trace where the reference’s section totals would silently treat the missing supporting lines as zero.'],
  ['COSTCAP','Bcapacity Bplans','Check partial coverage of plan-specific capacity','Map each populated plan to the peak resources it consumes. Identify omitted or provisional plan rows that disappear when the example groups plans into one capacity total.']
 ]);
 group('method presentation',{model:filled,method:hybrid,orientation:horizontal},[
  ['STRESS','F4 F11','Distinguish the selected scenario from the break-even point','Map the supplied case and the independently derived break-even point to the same dated assumptions. Check whether the example labels one approach’s threshold as a result that holds under both.'],
  ['ROLLCASE','Bforecast Bstress','Preserve the stress comparison after rolling the horizon','Map the open months underlying both forecast routes to the reference’s downside series. Flag any projected shock plotted over a closed month or starting from the previous vintage.']
 ]);
 group('layout method',{orientation:vertical,method:bottom,outputAction:update},[
  ['CASHDATES','F7 F9','Align effective dates with the financing calendar','Map the reference’s tax, draw and payment rows to the current event keys. Identify the exact date where an amended assumption changes future cash flows while preserving payments already made.'],
  ['LEASE','Bleases/K4','Keep lease modifications separate from recurring payment rows','Compare the example’s repeated payment pattern with the current contract dates. Flag a change row that would create a second payment or replace the original effective terms for earlier periods.']
 ]);
 group('structure layout',{platform:excel,calculations:verify},[
  ['INSPECT','K5','Test a workbook copy that looks identical to the reference','Independently trace a visible result through hidden Excel groups to a local formula. Report any visually identical pasted value, hidden adjustment or external link that prevents reproduction.'],
  ['MULTIPLE','V9/Bpeers','Verify the peer range after adopting the reference table','Outside the model, reconstruct one displayed benchmark from eligible peers only. Identify hidden rows, filtered peers or an inherited range endpoint that changes the set behind the Excel summary.']
 ]);
 group('layout presentation',{platform:excel,direction:summary,method:bottom},[
  ['RAMP','K3','Check the site ramp shown by the summary chart','Identify the date labels and series behind the proposed first chart. Flag a reference that aligns each site by months since opening while the Excel summary labels the aggregate by calendar month.'],
  ['RETURN','MCapital MProfit MDash','Trace the headline return to its capital basis','Compare the example’s displayed period and percentage format with the operating profit and capital dates used in the detailed build. Flag a chart that would combine a period flow with the wrong capital observation.']
 ]);
 group('method presentation',{platform:excel,method:top,direction:summary},[
  ['PRICE','V10/Bdeal','Separate an offer marker from the reverse valuation output','Identify which price is an independent offer and which outcome changes with the implied market assumption. Check that a copied Excel chart does not move the offer marker when the forecast changes.']
 ]);
 group('structure method',{model:filled,platform:excel,direction:detail},[
  ['RAISE','K2','Map financing tranches to the existing capitalization schedule','Compare the reference funding sequence with the workbook’s committed and conditional tranches. Identify a named subtotal that would include both a commitment and its later draw in available cash.']
 ]);
 group('layout method presentation',{model:partial,calculations:verify,method:bottom},[
  ['INCOMPLETE','MOperating MRevenue MDash','Verify a partially supported operating headline','Reconstruct the supported portion of the visible sales figure outside the workbook. Identify the difference attributable to missing activity, provisional pricing or reference formatting that suppresses incomplete lines.']
 ]);
 group('structure method',{calculations:verify,method:top,orientation:horizontal},[
  ['ALLOC','MTime MBudget','Reconstruct the allocation over the remaining fiscal columns','Independently allocate the outstanding target using only the eligible open dates and current weights. Report differences attributable to the example’s full-year layout, hidden months or a second subtotal.']
 ]);
}
