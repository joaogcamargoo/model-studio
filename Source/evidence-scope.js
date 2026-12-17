// The evidence scope changes the test a reviewer can perform, independently of
// source format, calculation permission and which blocks are in the project.
const evidenceDirections={
 'Public disclosures':[
  'Use public disclosures only. Cite the issuer, filing or release, publication date, period, page or table, units and model cells. Keep the information cutoff explicit and identify any later restatement or retrospective use.',
  'Reconcile published totals to the statements and notes. Separate reported results, guidance, market observations and analyst assumptions. Identify estimates and limitations. A public reconciliation cannot establish transaction-level completeness or internal controls.',
  'Use only applicable, disclosed balances. Mark an inapplicable test [-] with the reason. Leave missing or insufficient evidence open [ ] with a BLOCKED note. Never treat an undisclosed figure as zero or claim to have inspected private records.'
 ],
 'Internal records':[
  'Use only authorized internal records. Identify the entity, owner, version, cutoff, units, source location and model cells. Confirm access before using extracts. Keep personal data, credentials and confidential record contents out of the brief.',
  'Tie account and transaction detail to the approved close and financial statements. Record control totals, exceptions and the tests actually performed. Public disclosures can corroborate totals but cannot replace a required internal check. Leave unsupported tests open [ ] with a BLOCKED note.'
 ]
};
const scopeInstructionSet=new Set(Object.values(evidenceDirections).flat());
function scopeDirections(p){
 return Object.hasOwn(evidenceDirections,p.evidenceScope)?evidenceDirections[p.evidenceScope]:[];
}

// Match by stable ID and exact built-in text. An edited task, its note and status
// must survive both an export round trip and a later change of evidence scope.
const evidenceOriginals=new Map([
 ...BOOK.val.stages.flatMap(s=>s.tasks),...BOOK.fpa.stages.flatMap(s=>s.tasks),
 ...modelingRows.flatMap(row=>row.block.tasks),...modelRules,...checkRules
].map(item=>[item.id,item]));
const internalEvidence={
 'MData.1':['Confirm internal access and scope','Confirm the authorized owner, permitted use, entity, cutoff, currency, scale and version of each extract. Identify missing permissions before reading internal records.'],
 'MData.2':['Map the approved records to the model','Map each material figure to the approved report, source field, period and model range. Document filters, joins, exclusions, unit conversions and the reconciliation to the closed totals.'],
 'MData.3':['Reconcile internal control totals','Check counts and totals before and after mapping. Trace a sample to authorized source records, identify duplicates and unmatched items, and record unresolved differences without copying private details.']
};
const publicEvidence={
 // Statements, working capital and the valuation schedules.
 'MData.1':['Confirm the public reporting scope','Identify the issuer, consolidation boundary, fiscal calendar, currency, units and information cutoff. List relevant filings, interim releases and amendments with their publication dates.'],
 'MData.2':['Map disclosures to the model','Cite the public document, page or table, period, source line and model range for each material input. Separate reported figures, guidance, market data and estimates.'],
 'MData.3':['Reconcile published totals','Trace a sample to the cited disclosure. Check the original totals against the mapped values after conversions, eliminations and restatements. Record undisclosed items and unresolved differences.'],
 'MInputs.1':['Map public evidence','Record the filing, note or public data series, observation and release dates, unit, scale and sign. Separate published history from estimates, confirmed zeros and missing values.'],
 'MAssets.3':['Reconcile additions and closing assets','Compare the calculated close with the published PP&E balance. Separate cash purchases from disclosed noncash additions. Explain disposals, other movements and unresolved residuals.'],
 'MWC.1':['Map disclosed operating balances to drivers','Use receivable days on sales and payable days on purchases or a labeled cost proxy. Include inventory days only when material and separately disclosed. Divide each activity and days product by period days. State the balance convention.'],
 'MBs.1':['Link reported period-end assets','Link cash, receivables, net PP&E and other applicable disclosed assets for the same date and units. Show current assets and total assets. Preserve combined captions where the breakdown is unavailable.'],
 'R.CFIINDEP':['Verify depreciation inputs from disclosures','Compare the modeled asset base, useful lives and historical charge with the published policy and PP&E note. Identify estimated dates and allocations. For a sales ratio, verify the source period.'],
 'R.CFIINDEBT':['Verify the opening debt terms','Match opening balances to reported borrowings and trace rates, maturities and reset provisions to the debt note or filed agreements. Flag terms the issuer does not disclose.'],
 'R.CFIINWC':['Reconcile opening operating balances','Match the opening balances to the comparative balance sheet. Identify disclosed allowances, nontrade components and changes in classification before computing days.'],
 'R.CFIWORKEND':['Tie operating balances','Match each applicable closing operating balance to the corresponding statement line or note. Explain differences in scope or presentation.'],
 'R.CFICOSTWC':['Verify working capital days','Check supplier days against disclosed purchases or a labeled cost proxy. Test inventory days only when material and separately disclosed. Document period days and the balance convention.'],
 'R.CFITRADEBRIDGE':['Reconcile purchases and gross profit where disclosed','Where inventory is material and disclosed, bridge cost of sales and the stock movement to purchases. Isolate disclosed write-downs and other adjustments. Otherwise reconcile reported cost of revenue and gross profit and explain the limitation.'],
 'R.CFIDATAREVENUE':['Reconcile disclosed revenue','Sum the published segments or revenue categories and reconcile eliminations and other adjustments to consolidated revenue. Check recognition policies, changes in presentation and the reporting cutoff.'],
 'R.CFIDATACOSTS':['Reconcile published expenses','Tie cost of revenue and operating expenses to published totals and notes. Identify unallocated amounts, reclassifications and double counting. Flag unavailable expense breakdowns.'],
 'R.CFIDATADEP':['Verify reported depreciation','Tie the historical expense to the disclosed depreciation policy, asset classes and cash flow reconciliation. Separate amortization where disclosed. Label any allocation estimate.'],
 'R.CFIDATAASSETS':['Reconcile the PP&E note','Match opening and closing cost, accumulated depreciation and carrying value to the filing where disclosed. Bridge additions to cash purchases, noncash investment and timing differences.'],
 'R.CFIDATADEBT':['Match debt to public borrowing disclosures','Reconcile reported principal, carrying value, rates and maturities to the debt note and filed terms. Distinguish disclosed obligations from estimated financing needs. Flag unavailable terms.'],
 'R.CFIDATATAX':['Reconcile the tax note','Compare current and deferred expense, statutory and effective rates and reported cash taxes across the tax note and supplemental disclosures. Identify unreported components and uncertain estimates.'],
 'R.CFIDATAWC':['Reconcile disclosed working capital','Tie published operating balances, allowances and accruals to the comparative statements and reconcile the signed cash effects. Isolate nontrade amounts and undisclosed components.'],
 'R.CFIDATAIS':['Reconcile published income','Tie revenue, operating profit and net income to the income statement and notes for each period. Explain restatements, reclassifications, units and sign changes.'],
 'R.CFIDATAEQUITY':['Verify reported movements in equity','Tie disclosed share changes, repurchases, distributions and reserve movements to the statement of equity and notes. Reconcile cash settlements to financing flows.'],
 'R.CFIDATACF':['Reconcile the published cash movement','Tie opening and closing cash to the statements. Reconcile restricted cash, currency effects and financing flows. Identify noncash movements and differences in cash definitions.'],
 'R.CFIDATABS':['Check reported balance sheet coverage','Match each published caption once to the model. Reconcile assets, liabilities and equity at each reporting date. Explain offsetting differences and aggregate captions.'],
 'R.CFIDATAGROSS':['Rebuild consolidated gross profit','Subtract published cost of revenue from reported revenue on the same basis. Compare with disclosed gross profit where available. Do not infer segment gross profit from operating profit.'],
 'R.CFIDATAINVESTCASH':['Reconcile reported capex to investing cash','Compare cash purchases with disclosed capital additions and changes in unpaid investment. Identify reported noncash investment and explain timing differences without inventing individual purchase dates.'],
 'R.CFIDATAVALUE':['Reconcile disclosed claims on enterprise value','Source cash, debt and other bridge adjustments from dated disclosures. Match shares and dilution to published share counts and explain any basis or date differences. Check for overlapping claims.'],
 'R.CFIDATACAPITAL':['Verify the invested capital perimeter','Match operating balances to reported captions and footnotes. Document the basis for exclusions, excess cash and tax adjustments. Reconcile opening and closing capital.'],
 // Turnover, liquidity and financing. Do not infer missing disclosure from a balanced model.
 'MUtil.1':['Match activity to reported balances','Use published sales, costs and the corresponding balances. Check turnover only where the numerator and denominator are both available. State period days and the balance convention.'],
 'MUtil.2':['Reconcile the disclosed cash cycle','Check collection days less supplier days plus stock days where applicable and supported. Rebuild one days ratio from turnover. Identify a partial cycle if material data is missing.'],
 'MLiquidity.1':['Measure current coverage','Link current assets and liabilities. Explain which disclosed assets are excluded from quick assets and why. If material exclusions cannot be measured, state the limitation.'],
 'R.CFIISUTIL':['Verify turnover numerators','Use the matching period’s net revenue for asset turnover. Check stock turnover only for a disclosed material balance with matching cost of sales. Explain any annualization.'],
 'R.CFIWCUTIL':['Reconcile operating days to the cash cycle','Use only supported components of operating working capital. Identify timing, seasonality or averaging differences. Explain whether the resulting cycle is complete.'],
 'R.CFIWCLIQ':['Reconcile trade balances to quick assets','Tie eligible receivables and trade payables to reported closing balances. Isolate disclosed restrictions and any nonliquid balances removed from quick assets.'],
 'R.CFIWORKDAYS':['Check the supported conversion cycle','Derive period days for each disclosed material trade balance using matching activity. Explain missing components, the purchase basis and any cost proxy.'],
 'R.CFIWCFUND':['Isolate the trading funding need','Bridge projected funding needs to cash absorbed by the disclosed operating balances. Separate other uses and exclude amounts already in projected cash.'],
 'R.CFICREDLIQ':['Verify short-term repayment resources','Compare current assets, obligations and cash restrictions with published notes. Assess disclosed collection and conversion risks. Flag unavailable maturity detail.'],
 'R.CFIDATALEVERAGE':['Substantiate leverage adjustments','Tie borrowing and eligible cash to the financial statements and notes. Reconcile each earnings adjustment to published support. Flag unreported restrictions.'],
 'R.CFIDATALIQUIDITY':['Verify disclosed short-term resources','Trace reported liquidity, near-term obligations and restrictions to the notes. Identify funds whose availability the filing does not establish.'],
 'R.CFIDATAPROFIT':['Reconcile reported and adjusted earnings','Rebuild a material return from published figures. Compare reported and adjusted earnings, tracing each adjustment and the comparative period to dated disclosures.'],
 'R.CFIDATASERVICE':['Verify scheduled debt payments','Trace principal, interest and fees to public maturity tables and filed agreements. Label estimates of payment timing and flag undisclosed terms.'],
 'R.CFIDATACOVENANT':['Identify published covenant terms','Cite filed terms, amendments and waivers for each disclosed limit, test date and adjustment. Leave compliance unresolved where definitions or thresholds are missing.'],
 'R.CFIDATADSCR':['Recompute coverage from disclosed terms','Rebuild eligible cash and required service using published debt terms for one test date. Distinguish an analyst coverage ratio from the contractual test. Flag omissions.'],
 'R.CFIDATALIQUIDITYGAP':['Check projected borrowing capacity','Use reported unrestricted cash, drawn amounts, committed lines and disclosed restrictions at the reporting date. Show the assumptions needed to project availability at the shortfall date.'],
 'R.CFIDATAFUNDING':['Reconcile disclosed transaction funding','Tie each financing source, use and fee to the filed transaction announcement and published financing terms. Separate assumptions from confirmed net proceeds.'],
 'R.CFIDATASWEEP':['Validate disclosed repayment terms','Cite filed cash reserve, sweep and repayment priority provisions. Compare projected repayment to reported flows where available. Keep undisclosed restrictions unresolved.'],
 'R.CFIDATARETURNS':['Check the investor cash flow basis','Use public deal terms to substantiate the ownership interest, net contributions and distributions. Identify projected cash flows and any missing investor-level detail.'],
 'R.CFIDATABUYOUT':['Trace the modeled sponsor investment','Reconcile entry equity, ownership, financing and exit proceeds to public terms or explicit assumptions. Distinguish projected returns from observed cash proceeds.'],
 'R.CFIDATAPURCHASE':['Check the disclosed purchase allocation','Trace consideration, acquired assets, liabilities and goodwill to the acquisition note. Identify provisional amounts and distinguish estimates from published adjustments.'],
 'R.CFIDATASYNERGY':['Evaluate announced savings','Trace the baseline to published costs or revenue and the target to the deal announcement. Identify estimated timing, execution costs and overlap between initiatives.'],
 'R.CFIDATAMERGER':['Reconcile the public deal version','Match consideration, funding, ownership and dilution to the same dated filing. Reconcile reported earnings bases and separately identify modeled effects on earnings per share.'],
 'R.CFIDATAINVESTMENT':['Check the basis for project cash flows','Cite public capital commitments, spending guidance and reported progress. Label modeled incremental cash flows and recovery assumptions. Exclude sunk spending.'],
 'R.CFIDATAPROJECTRETURN':['Verify the investment comparison','Cite announced timing and capital requirements. Label analyst hurdle rates, projected cash timing and recovery assumptions. Flag unavailable approval or timing details.'],
 // FP&A assumptions are estimates unless a dated public release substantiates them.
 'MStaff.1':['Roll forward the reported workforce','Start from the latest disclosed headcount or FTEs. Model net changes with explicit timing and employment assumptions. Identify differences in workforce definitions across periods.'],
 'MStaff.2':['Estimate workforce costs','Use disclosed compensation or expense categories where available. Identify modeled cost per employee, benefits and allocation assumptions. Check for labor costs already embedded in other lines.'],
 'MStaff.3':['Test workforce timing','Tie opening headcount and any disclosed compensation to the filing. Test one assumed start date and separate projected expense from cash timing. Identify unavailable detail.'],
 'MActuals.1':['Identify the last reported period','Record the fiscal calendar, publication date, release version and line mapping. Separate reported history from preliminary results, estimates and missing periods.'],
 'MBudget.1':['Define the planning boundary','Identify the entity, horizon, published targets and guidance date. State which allocations are analyst estimates and what approvals are unknown.'],
 'MBudget.2':['Phase the operating plan','Use disclosed segment totals and supported seasonal patterns. Label any estimated monthly or departmental split. Reconcile sales, costs, gross profit and operating income to the annual plan.'],
 'MBudget.3':['Freeze the comparison baseline','Compare the phased plan with the annual total and disclosed targets. Preserve the dated baseline for revisions. Never describe an analyst plan as an approved budget.'],
 'MReceipts.1':['Estimate collections','Use reported receivables, revenue and supported collection assumptions. Distinguish cash sales and other receipts. Label modeled settlement dates and identify undisclosed timing.'],
 'MReceipts.2':['Reconcile collection estimates','Bridge opening receivables and sales to closing receivables, adjustments and modeled collections. Keep balances beyond the horizon visible. Check that receipts are counted once.'],
 'MPayments.1':['Estimate payment timing','Use reported payables, expense categories, tax disclosures, investment plans and maturity tables. Separate published obligations from estimated amounts and settlement dates.'],
 'MPayments.2':['Remove duplicate projected payments','Reconcile opening obligations, new commitments and projected payments to remaining balances. Exclude noncash items and identify amounts due beyond the forecast horizon.'],
 'MCashPlan.1':['Set a supported liquidity horizon','Identify the latest reported cash date, currency and restrictions. Choose a forecast interval supported by the disclosures. Label assumptions for reserves and undisclosed timing.'],
 'MPipeline.1':['Estimate future bookings','Use published backlog, remaining obligations, bookings or other disclosed indicators. Keep assumed conversion rates and timing explicit. Distinguish booked and recognized amounts.'],
 'R.CFIINSTAFF':['Verify reported staffing','Tie baseline headcount to the public workforce disclosure. Reconcile changes in employee definitions and identify estimated FTEs.'],
 'R.CFIINBUD':['Tie the plan to published targets','Compare the plan with dated public targets and explain estimated allocations to departments. Distinguish announced guidance from internal approvals.'],
 'R.CFIINREC':['Verify opening collections assumptions','Match starting receivables and allowances to reported balances. Tie timing assumptions to published terms or label them as estimates.'],
 'R.CFIINPAY':['Verify opening payment commitments','Tie opening obligations and published commitments to statement lines and notes. Identify estimated settlement terms.'],
 'R.CFIINPIPE':['Verify reported backlog','Reconcile the opening revenue pipeline to the dated public definition of bookings or backlog. Flag missing coverage or duplicated revenue.'],
 'R.CFICLEARIN':['Check the collection cutoff','Separate collections of opening receivables from receipts on new sales. Tie the opening balance to the latest reporting date and check for duplicated cash.'],
 'R.CFICLEAROUT':['Check the payment cutoff','Compare opening obligations with reported payables and commitments. Check that modeled payments reduce each balance once and any remaining amount rolls forward.'],
 'R.CFILAG':['Reconcile settlement timing','Tie changes in disclosed operating balances to modeled receipts and payments. Distinguish cash timing from accounting recognition. Show any unobservable adjustment separately.'],
 'R.CFISUPPLIERCASH':['Infer supplier payments from disclosed balances','Use disclosed purchases or a labeled cost proxy adjusted for material stock movements where available. Deduct the increase in trade payables. Reconcile other cash adjustments.'],
 'R.CFICASHCUTOFF':['Reconcile the first forecast period','Begin with published unrestricted cash. Match the reporting cutoff and exclude payments or receipts already recognized before it. Label intervening estimates.'],
 'R.CFIPAYROLLBUDGET':['Check for labor costs counted twice','Reconcile total modeled workforce costs to the estimated operating plan. Compare with published expense categories and identify allocations already included in other costs.'],
 'R.CFIDATASTAFF':['Reconcile public workforce disclosures','Match reported employee counts, compensation and measurement dates where disclosed. Explain changes in perimeter and identify modeled hires, exits and allocations.'],
 'R.CFIDATABUDGET':['Identify the planning baseline','Match the period, perimeter and release date of published targets. Explain how the model allocates them and label assumed targets separately.'],
 'R.CFIDATARECEIPTS':['Trace the collection estimate','Reconcile projected receipts to reported receivables, disclosed allowances and revenue. Explain timing assumptions and changes in collection patterns.'],
 'R.CFIDATAPAYMENTS':['Trace the payment estimate','Match projected obligations to reported payables, commitments, expense captions and maturity tables. Isolate overlaps and distinguish disclosed due dates from estimates.'],
 'R.CFIDATACASHPLAN':['Confirm reported cash availability','Reconcile cash and cash equivalents to the latest filing. Identify disclosed restrictions and explain any adjustments to usable opening cash.'],
 'R.CFIDATAPIPELINE':['Verify the disclosed bookings basis','Check definitions, reporting dates and perimeter for reported bookings or remaining obligations. Flag changes in definitions and unsupported conversion rates.'],
 'R.CFIDATACUTOFF':['Check reporting cutoff and comparability','Compare fiscal periods, publication dates and any revised figures. Keep post-cutoff information separate and explain the first period affected.'],
 'R.CFIDATATRADE':['Reconcile opening settlement estimates','Tie modeled collections and payments to opening trade balances and publicly disclosed terms. Account for adjustments and amounts beyond the horizon.'],
 'R.CFIDATAWAGES':['Reconcile workforce cost allocations','Compare compensation estimates to public headcount, pay and cost disclosures. Check that estimated allocations sum to the total without duplication.'],
 'R.CFIDATADEALS':['Trace bookings into forecast revenue','Follow an observed backlog or bookings measure into forecast sales under the stated recognition assumptions. Exclude amounts already recorded as actuals.'],
 'R.CFIDATAPLANERROR':['Rebuild the variance to plan','Compare reported results with the dated public guidance or explicitly labeled analyst baseline. Reconcile differences in definitions, timing and reporting perimeter.'],
 // The full workflows, source formats and setup checks share the same boundary.
 'V2.1':['Collect the published reporting package','Gather annual and interim reports, notes and investor releases available by the cutoff. Cover three to five years where available. Identify restatements, ownership disclosures and missing periods.'],
 'V2.4':['Reconcile published revenue, cash and debt','Match segment and consolidated revenue to reported sales. Reconcile cash and debt at the valuation date to the statements, notes and maturity disclosures. Explain timing differences and unresolved variances.'],
 'V2.5':['Identify disclosed related parties and nonoperating items','Review related-party notes, nonoperating investments, financing and disclosed commitments. Cite the source and valuation treatment of each material item and explain any coverage gap.'],
 'V2.6':['Review published contingencies','Use footnotes and filed exhibits to identify litigation, guarantees, leases, tax obligations and other claims. Flag undisclosed amounts and distinguish recognized balances from contingent exposures.'],
 'V4.5':['Project supported working capital','Use reported operating balances and activity measures. Model inventory only where separately disclosed and material. Isolate customer advances and explain assumptions for seasonal effects.'],
 'F2.1':['Collect published planning inputs','Gather dated financial statements and guidance, with the reporting entity, period, units and available breakdowns. Identify gaps and unavailable periods.'],
 'F2.2':['Collect published operating terms','Review disclosures on pricing, leases, staffing, tax, financing and commitments. Tag each unsupported planning input as an estimate or unresolved item.'],
 'F2.3':['Create a disclosure register','Record the metric, filing or release, page, reporting date, publication date, units and caveats. Map each public figure once to the model.'],
 'F2.4':['Reconcile reported opening balances','Tie published sales, trade balances, cash and borrowings to the same reporting period and notes. Record unexplained differences and limits on the available detail.'],
 'F7.4':['Check whether the tax test is supported','Identify the stated regime, eligibility criteria and periods. If public records do not establish the required amounts or eligibility, leave the conclusion open and document the gap.'],
 'F8.1':['Identify disclosed settlement terms','Check public notes for payment terms, channels, fees and timing. Label any modeled collection or settlement assumptions that lack published support.'],
 'F8.2':['Estimate changes in receivables','Compare opening receivables, sales and reported adjustments with the closing balance. Separate modeled collections, allowances and timing assumptions.'],
 'F8.4':['Estimate payment timing by expense','Apply published payment terms where available, with clearly labeled timing assumptions elsewhere. Include opening obligations and separate accruals from cash settlements.'],
 'F8.8':['Check supported collection and payment periods','Match each reported average operating balance to its activity measure and period days. Document any proxy and explain missing inputs. Test the cash effect of a change in assumed collection days.'],
 'F9.1':['Establish the disclosed investment plan','Gather published capital spending, investment commitments, project milestones and guidance. Label any estimates for timing, useful lives and payment terms.'],
 'F10.3':['Build the balance sheet','Link disclosed assets, liabilities and equity to schedules using a consistent perimeter. Separate estimated breakdowns and carry earnings, distributions and owner contributions through equity.'],
 'F12.1':['Freeze the dated planning baseline','Preserve the original release, forecast assumptions and any analyst allocation. Maintain a separate version for subsequent revisions.'],
 'F12.7':['Reconcile the latest reported period','Tie the newly published period to the statements and notes before refreshing the outlook. Isolate restatements and preserve the previous forecast. Document any gap between reporting dates.'],
 'R.SRCF5':['Tie operating activity to reported sales','Compare disclosed activity, realized prices and reported sales on a common basis. Label unsupported discounts or operating assumptions.'],
 'R.SRCF6':['Reconcile disclosed labor costs','Check published workforce changes against compensation and operating expenses. Flag undisclosed allocations and avoid double counting modeled labor costs.'],
 'R.SRCF8':['Verify estimated settlement timing','Compare payment and collection assumptions with changes in published balances and cash flows. Disclose the limits of reporting frequency and timing data.'],
 'R.SRCF12':['Reconstruct the comparison from dated releases','Compare reported actuals with the forecast or published targets available before release. Separate any analyst baseline, later restatements and changes of scope.'],
 'R.SRCBLEASES':['Verify disclosed lease commitments','Tie the maturity table and lease note to reported balances. Explain amendments, changes in scope and estimated renewals.'],
 'R.SRCK1':['Rebuild reported recurring revenue','Bridge published subscription and recurring revenue indicators using the issuer’s definitions. Identify unsupported movement components and separate one-time amounts.'],
 'R.SRCK4':['Check the disclosed lease classification','Match lease commitments to published accounting policies and maturity disclosures. Flag unreported terms and possible duplication.'],
 'R.SRCSQLREV':['Check revenue joins in public data','Compare sales totals by filing, segment and period before and after the joins. Identify duplicate revisions, unmatched keys and double counting between subtotals and consolidated facts.'],
 'R.SRCSQLSTAFF':['Check public workforce observations','Match the reported entity, measurement date and workforce definition. Check for duplicate filings and overlapping populations before aggregating headcount.'],
 'R.SETBOTTOMWC':['Trace reported balances to activity','Map each disclosed trade balance to its driver and settlement assumption. Separate volume effects from timing changes. Explain when the required split is unavailable.'],
 'R.REF9CASH':['Separate opening obligations from new activity','Map collection and payment curves to disclosed opening balances. Check the forecast boundary for duplicated receipts and payments and label estimated timing.'],
 'MVariance.1':['Select the dated comparison version','Choose dated guidance or an archived analyst forecast from before the results. Align fiscal periods, scope and units. Identify any revisions and missing baseline.'],
 'R.CFIBUDGETACT':['Compare public results with the plan','Compare published actuals and the dated plan on matching periods and definitions. Calculate actual less plan and explain material variances.'],
 'R.CFIBUDGETROLL':['Compare the outlook with the dated plan','Compare the rolling horizon with the same fiscal year in the planning baseline. Show later periods separately and label any estimated period splits.'],
 'R.CFIPLANDASH':['Check the planning summary','Match the displayed targets to the original public guidance or analyst baseline. Show the source, release date and current forecast separately.'],
 'R.CFISCENBUD':['Preserve the baseline across cases','Tie the baseline to its dated snapshot before and after switching cases. Trace any change in the gap to active scenario assumptions.'],
 'R.CFIFULLYEAR':['Explain the full-year gap to plan','Reconcile the prior gap to the implied full-year result using newly disclosed actuals and forecast revisions. Keep the original plan and perimeter fixed.'],
 'R.23':['Freeze the forecast vintage','Record the last reported period, prior forecast version, dated planning assumptions, new horizon and source of each change. Separate published results from projections.'],
 'R.26':['Isolate the downside in the rolling forecast','Freeze reported periods and compare the remaining outlook with the downside case. Keep the same opening balances and planning baseline across cases.'],
 'R.SRCBPLANS':['Verify reported subscription mix','Tie disclosed subscription counts, pricing and mix to a common reporting date. Separate estimates of migration or cancellation where detail is unavailable.'],
 'R.SETVERIFYBUDGET':['Check the planning baseline independently','Recompute one allocation from the dated assumptions. Tie it to published targets and compare the annual total with the reported plan. Label estimates.'],
 'R.SETUPDATEBUDGET':['Keep the dated comparator fixed','Identify the baseline and publication date used for the comparison. Verify that changes affect only the intended forecast version and leave that baseline intact.'],
 'R.SETBUDGETOWNER':['Distinguish the issuer from the model owner','Record who published the targets and who prepared the modeled allocations. Leave unsupported claims of internal approval unresolved.'],
 'R.SETXBUDGETSIGN':['Identify the source of each revision','Separate issuer updates from analyst revisions. Retain the original reporting date, scope and source for the fixed baseline.'],
 'R.REFBUDGET':['Identify the planning baseline on the dashboard','Verify that the example’s grouping matches published categories. Use a separately labeled analyst allocation where needed. Check that case changes preserve the baseline.'],
 'R.REF9BUDGET':['Preserve the dated comparison','Map the example’s revised targets and comparison baseline to distinct locations. Keep original guidance visible and explain modeled reallocations.'],
 'R.CFIPAYSTAFF':['Reconcile modeled compensation payments','Tie estimated workforce costs to public expense information. Explain assumptions for accruals and payment dates. Check opening and closing obligations where available.'],
 'R.CFISTAFFBUDGET':['Reconcile modeled labor allocations','Sum the modeled staffing and cost allocations. Compare with the plan and published compensation where available. Identify any overlaps or unsupported timing.'],
 'R.CFIVARSTAFF':['Explain workforce cost movements','Use public headcount and expense disclosures to explain changes in workforce costs. Label estimated pay, mix, timing and benefits effects.'],
 'R.SETBOTTOMSTAFF':['Reconcile modeled staffing to public totals','Tie baseline workforce counts to the report. Explain modeled hires, exits and period fractions. Check a partial period and identify estimates.'],
 'R.CFIPAYSERVICE':['Check projected debt payment dates','Confirm the timing of principal and interest against filed debt terms and published maturity tables. Flag undisclosed exact dates and identify any estimates.'],
 'R.SETXCASHDATE':['Review opening cash after a cutoff change','Match opening cash to the reporting date selected for the new forecast. Isolate subsequent disclosed movements and any estimate between published dates.'],
 'R.CFIINSAL':['Reconcile opening sales','Tie opening sales to the published revenue categories and consolidation adjustments. Explain changes in reporting basis and check currency and scale before applying growth.'],
 'R.CFIINASSET':['Match opening fixed assets','Tie opening net assets to the comparative PP&E note. Where cost and accumulated depreciation are separately disclosed, reconcile their difference to the carrying amount.'],
 'R.CFIINTAX':['Verify the opening tax position','Compare reported current tax obligations and disclosed loss balances with the tax note. Document effective dates and identify unsupported loss utilization.'],
 'R.CFIINEQ':['Verify the opening equity position','Tie opening share capital and retained earnings to the comparative disclosures. Cite published restatements and separate any opening adjustment from the current-period result.'],
 'R.CFIINVALUE':['Reconcile published share counts','Compare outstanding shares, dilutive instruments and other claims with the dated share disclosures. Explain differences from weighted-average counts and avoid duplicate dilution.'],
 'R.CFIINVOICE':['Test a modeled sale collected after period end','Use a hypothetical credit sale to trace profit, closing receivables and subsequent collection. Hold costs and taxes fixed. Verify there is no immediate cash benefit and no repeat recognition at collection. Label the example as a model test.'],
 'R.CFICASHCUT':['Reconcile opening cash to the reporting cutoff','Start with the reported cash reconciliation and deduct disclosed restrictions. Avoid counting cash movements already in the opening balance. Identify unreported intervening movements.'],
 'R.CFITIMESTAFF':['Test workforce cost proration','Use a modeled midperiod staffing change. Check the days assumed in each period and reconcile the effect on estimated compensation.'],
 'R.CFIDRVBUD':['Trace assumptions to the planning baseline','Compare the dated drivers with the baseline rates and volumes. Verify that switching cases preserves the original target and allocation assumptions.'],
 'R.CFIPIPEACT':['Exclude revenue already reported','Reconcile the model cutoff with published backlog and recognized revenue. Exclude amounts already earned and flag missing detail on cancellations or settlements.'],
 'R.CFIPIPEINCOME':['Trace bookings to reported and projected sales','Use disclosed obligations and recognition timing where available. Reconcile the amount earned within the horizon to the opening baseline and remaining commitments. Label estimated timing.'],
 'R.CFITIMEPIPE':['Align bookings with the cutoff','Compare expected service periods with the reporting date. Check the modeled recognition lag against public information and identify unavailable detail.'],
 'R.CFIDRVPIPE':['Check conversion assumptions','Apply supported recognition rates to eligible backlog. Reconcile the total to public information and identify estimated conversion rates for activity outside reported commitments.'],
 'R.CFIPIPE':['Reconcile changes in projected sales','Explain the change in reported bookings or backlog, then bridge estimated timing and conversion effects to forecast sales. Flag unreported additions and cancellations.'],
};
function changeEvidenceText(p,t,restore){
 const {title,detail}=t;
 const table=p.evidenceScope==='Public disclosures'?publicEvidence:p.evidenceScope==='Internal records'?internalEvidence:null;
 if(!table||!Object.hasOwn(table,t.id))return {title,detail};
 const [heading,check]=table[t.id],original=evidenceOriginals.get(t.id);
 if(!original)return {title,detail};
 const variant={title:heading,detail:check},from=restore?variant:original,to=restore?original:variant;
 // A mapped check can carry a known workbook-specific reference after its text.
 const mapped=Object.values(modelLinks).some(links=>links[t.id.slice(5)]&&detail===from.detail+' '+links[t.id.slice(5)]);
 return {title:title===from.title?to.title:title,
  detail:detail===from.detail||mapped?to.detail+detail.slice(from.detail.length):detail};
}
function scopedTask(p,t){return changeEvidenceText(p,t,false)}
function unscopedTask(p,t){return changeEvidenceText(p,t,true)}
