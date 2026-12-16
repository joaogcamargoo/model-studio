// Reusable blocks shared by FP&A and valuation. A link is optional until both endpoints are selected.
function registerAnalysisBlocks(){
 const block=(id,group,icon,en,pt,output,links,ref,aliases,tasks)=>moduleRow(id,group,icon,modelText(en,pt),output,links,'CFI · '+ref,aliases,tasks);
 block('MPipeline','schedules','fork','Pipeline & conversion','Funil e conversão','Expected wins, bookings and revenue timing by opportunity cohort.','MTime MInputs MDrivers MActuals','Rolling forecast','sales funnel win rate CRM bookings pipeline conversão vendas',[
  ['Build','Convert open opportunities into bookings','Group qualified opportunities by stage, expected close date and value. Apply evidence-based conversion rates once. Keep committed contracts separate from the open pipeline.'],
  ['Validate','Check conversion and timing','Bridge opening pipeline, additions, wins, losses and deferrals to the close. Compare expected and observed wins. Separate booking dates from delivery and revenue recognition.']
 ]);
 block('MOperating','schedules','sliders','Operating drivers','Direcionadores operacionais','A traceable relationship between operating activity, revenue and spending.','MDrivers MInputs MStaff MPipeline','Rolling forecast','driver based levers price volume churn retention conversion staffing unit economics direcionadores',[
  ['Ask','Choose the operational levers','Identify the measurable activity behind each output, its unit, owner, source and lag. Choose only applicable drivers such as price, conversion, churn, productive hours and staffing.'],
  ['Build','Translate activity into results','For a recurring base, roll opening customers plus additions less churn into closing customers. Apply realized price to billable units. For a service business, constrain demand by productive capacity. Show the matching cost per unit or fixed step.'],
  ['Validate','Trace one change end to end','Change one supported driver at a time when authorized. Reconcile volume, timing and unit economics to the affected output. Confirm downstream results update once and restore the original assumption.']
 ]);
 block('MCapitalNeed','analysis','money','Funding requirements','Necessidade de financiamento','A dated financing requirement, available borrowing and residual equity need.','MCashPlan MWC MDebt','Cash budget','debt equity liquidity minimum funding requirement capital de giro necessidade',[
  ['Build','Size the requirement','Measure the maximum cumulative funding gap against the stated minimum cash reserve. Distinguish a mismatch in settlement dates from a persistent deficit. Use committed, drawable funding only.'],
  ['Validate','Compare funding choices','Report available debt after limits and required repayments. Show any residual equity need, timing and approval status. Test slower collections and keep uncommitted amounts out of available liquidity.']
 ]);
 block('MScenario','analysis','fork','Scenario cases','Cenários','Coherent base, upside and downside cases on one reporting basis.','MTime MDrivers MInputs','Managing uncertainty with sensitivity analysis','what if macro cenário base upside downside stress test',[
  ['Build','Construct coherent cases','Define a base case and documented upside and downside assumptions. Specify correlated changes, timing, operational constraints and the rationale for each macroeconomic or operating shock.'],
  ['Validate','Compare cases on one basis','Use a single selector and the same formulas for all cases. Show each requested output and its change from base. Identify the first threshold breach and verify returning to base restores the original values.']
 ]);
 block('MSensitivity','analysis','bars','Sensitivity tables','Tabelas de sensibilidade','Output ranges, break-even points and the assumptions with the greatest influence.','MDrivers MInputs MScenario MReturns MValue MProjectReturn MCovenant','Managing uncertainty with sensitivity analysis','sensitivity tornado break even one way two way sensibilidade ponto de equilíbrio',[
  ['Build','Isolate the input effects','Choose one output and a supported range for each input. Vary one input at a time while holding the rest fixed. Add a two-input grid only for a decision-relevant interaction.'],
  ['Validate','Check the base cell and bounds','The baseline intersection must match the original result. Check direction, units, bounds and decision thresholds. Flag infeasible combinations and report the most influential variables.']
 ]);
 block('MVariance','analysis','compare','Variance bridge','Análise de desvios','A reconciliation of actual results against the selected budget or prior forecast.','MTime MInputs MActuals MBudget MForecast','Operating budget and Rolling forecast','variance analysis actual vs budget price volume mix variação desvios realizado orçado',[
  ['Ask','Select the comparison version','Choose the approved budget or the dated forecast issued before the comparison period. Document calendar, scope, currency, account mapping and materiality. Preserve the selected baseline.'],
  ['Build','Explain the performance gap','Show actual less comparator by account and owner. Label the effect on profit or cash. Show the percent against a meaningful nonzero base. Split sales by price, volume and mix, and costs by rate, usage and timing as applicable.'],
  ['Validate','Reconcile to the reported change','Check that nonoverlapping effects and identified residuals sum to the reported gap. Match periods to year-to-date totals. Assign an owner, action and review date to each material exception.']
 ]);
 block('MInvestment','schedules','money','Incremental project cash flows','Fluxos incrementais do projeto','Cash flows with and without the investment from inception through disposal.','MTime MInputs MDrivers','Capital budgeting best practices','capital budgeting project investment capex opportunity cost orçamento de capital investimento',[
  ['Build','Establish the incremental case','Compare investing against the next-best alternative. Include initial outlay, opportunity costs, cannibalization, incremental operating cash flows, taxes, replacement capital and working capital. Exclude sunk costs.'],
  ['Validate','Check the start and terminal dates','Place the original investment on its actual date and show residual proceeds net of disposal taxes, decommissioning and recovery of releasable working capital. Avoid counting financing twice in project cash flows and the hurdle rate.']
 ]);
 block('MProjectReturn','analysis','percent','NPV, IRR, payback & ROI','VPL, TIR, payback e ROI','Project economics and the decision against the stated hurdle rate.','MInvestment MTime MDrivers','Capital planning metrics','project dcf net present value NPV IRR XNPV XIRR ROI payback period VPL TIR retorno do investimento',[
  ['Build','Measure value and return','Discount incremental flows to the decision date at the supported project hurdle rate. Include the time-zero flow once. Calculate IRR consistently with the dates and use dated methods for irregular intervals.'],
  ['Build','Measure recovery and ROI','Find the first point at which cumulative net cash recovers the outlay. State the interpolation basis or report no payback within the horizon. Define simple ROI as net gain over the stated investment cost and label the period.'],
  ['Validate','Challenge the ranking','Check NPV at a zero rate against total undiscounted net cash. Test NPV at the reported IRR, flag multiple or missing roots and explain differences between value, return and payback rankings.']
 ]);
 block('MDiscount','schedules','percent','Discount rate','Taxa de desconto','A justified discount rate consistent with the claim, currency and forecast basis.','MTime MInputs MDrivers','DCF formula guide','cost of equity cost of debt beta WACC CAPM discount taxa de desconto',[
  ['Build','Select the capital claim','Use WACC for unlevered firm flows or cost of equity for equity flows. For WACC show target market-value weights, cost of equity and the supported after-tax cost of debt. Explain any additional capital classes.'],
  ['Validate','Check the rate basis','Trace rates, risk premiums and weights to dated evidence. Reconcile weights to 100%. Match currency, inflation basis, period length and compounding with the projected cash flows.']
 ]);
 block('MTerminal','schedules','target','Terminal value','Valor terminal','A continuing value at the end of the explicit forecast and a rationale for its assumptions.','MDiscount MFcf','DCF formula guide','perpetuity exit multiple Gordon growth valor terminal perpetuidade',[
  ['Build','Choose a continuing value method','For stable growth, divide the first normalized post-forecast cash flow by the discount rate less growth. Support the reinvestment required. For an exit multiple, identify the comparable metric and period.'],
  ['Validate','Test the handoff from the forecast','Require the discount rate to exceed growth for a perpetuity. Check the valuation date, sustainable margins, reinvestment and implied multiple. Ensure the first continuing flow is absent from the explicit period.']
 ]);
 block('MValue','analysis','balance','Enterprise to equity value','Valor da firma e do patrimônio','Equity value and value per diluted share where relevant.','Bdcf MInputs','DCF formula guide','enterprise EV debt cash claims dilution equity value per share preço por ação',[
  ['Build','Reconcile the claim valued','From enterprise value add eligible nonoperating assets and excess cash and deduct debt, preferred claims and noncontrolling interests as applicable. Reconcile nonoperating adjustments to the forecast perimeter. For direct equity flows skip the enterprise bridge.'],
  ['Validate','Tie to the reporting date','Match all adjustments to the valuation date. Reconcile diluted shares and any option effects on a consistent basis. Show the per-share result only for a supported share count and currency.']
 ]);
 block('MService','schedules','balance','Debt service & coverage','Serviço e cobertura da dívida','Required principal, cash interest and coverage by test period.','MDebt MIs MCf MInputs','Credit analysis ratios','DSCR debt service coverage interest coverage CFADS debt capacity cobertura de juros',[
  ['Build','Define the repayment measure','Identify each facility, required payment dates and contractual definition of available cash. Bridge reported operating performance to eligible cash and distinguish cash from accrued interest.'],
  ['Build','Measure scheduled debt service','Match available cash to mandatory principal plus cash interest and other contractual charges. Show DSCR as defined available cash divided by debt service. Present interest coverage separately with its defined earnings basis.'],
  ['Validate','Test timing and denominators','Identify the weakest payment period and any cash shortfall. Flag zero debt service as not meaningful. Include bullet maturities and separate uncommitted refinancing from available funds.']
 ]);
 block('MCovenant','analysis','list','Covenant headroom','Margem dos covenants','Documented covenant thresholds, actual metrics, headroom and first breach dates.','MService MLeverage MLiquidity MScenario','Credit analysis ratios','debt covenant leverage headroom breach risco limite dívida',[
  ['Ask','Map contractual tests','Record each executed covenant, threshold, required frequency, test date, permitted adjustments, cure terms and supporting clause. Identify missing documentation instead of inventing thresholds.'],
  ['Validate','Reconcile headroom by test date','For a ceiling, subtract the measured metric from the limit. For a floor, subtract the minimum from the measured metric. Flag breaches, missing inputs and the smallest cushion in the correct units.']
 ]);
 block('MCredit','analysis','book','Credit assessment','Análise de crédito','An evidence-based borrower review covering repayment capacity, liquidity and downside exposure.','MInputs MProfit MLeverage MLiquidity MService MCovenant MScenario','Credit analysis ratios','credit analysis credit risk borrower default lender underwriting análise de crédito solvência',[
  ['Ask','Define the borrower and facility','Identify the borrowing entity, purpose, amount, tenor, ranking and repayment sources. Separate standalone from consolidated data. Record security and guarantees only when supported.'],
  ['Build','Assess the payment risk','Compare profitability, leverage, liquidity and coverage over time. Identify concentrations, maturities and reliance on refinancing. Distinguish recurring cash generation from one-off sources.'],
  ['Validate','Document risks and mitigants','Identify the binding constraint and quantify the payment gap under supported stresses. State what evidence would resolve each uncertainty. Keep unsupported ratings and approval decisions open.']
 ]);
}

function registerAnalysisChecks(){
 const rows=[
  ['PIPE','MPipeline MForecast','Reconcile pipeline changes','Explain additions, slippage and conversion changes since the last update. Tie revenue from converted opportunities to the same reporting dates and exclude duplicate contracted sales.'],
  ['PEOPLE','MStaff MForecast','Reconcile staffing changes','Bridge new hires, departures and timing changes to the revised payroll expense and available capacity.'],
  ['OPS','MOperating MRevenue','Rebuild the sales forecast','Match supported billable units multiplied by realized price to sales and explain any mix or timing difference.'],
  ['UNIT','MOperating MCosts','Check cost behavior','Reconcile unit activity to variable expense and test the threshold where another fixed cost is required.'],
  ['CAPACITYDRIVER','MStaff MOperating','Check staffing capacity','Reconcile paid time, availability and productivity to the ceiling on service volume. Identify unconstrained demand above capacity.'],
  ['LAG','MWC MCashPlan','Reconcile settlement timing','Reconcile receivables, inventory and payable roll-forwards with cash receipts and payments over matching dates. Distinguish cash timing from accounting recognition.'],
  ['GAP','MCashPlan MCapitalNeed','Reconcile the funding gap','Tie the size and date of the first shortfall to the minimum reserve and confirm that previously committed funding is counted once.'],
  ['STRESSGRID','MScenario MSensitivity','Separate one-input tests from cases','Match the base values in both views. Explain how a single-input movement differs from the combined effect of the scenario assumptions.'],
  ['VARBASE','MActuals MVariance','Check the reported side','Reconcile the actual side of the comparison to closed history only. Flag incomplete periods and hold exchange rates and perimeter differences apart.'],
  ['VARBUDGET','MBudget MVariance','Verify the budget comparator','When budget is the chosen basis, tie each variance baseline to the approved version for the corresponding period.'],
  ['VARFORECAST','MForecast MVariance','Verify the forecast comparator','Use the forecast snapshot available before actuals were known. Confirm that the current refresh has not overwritten the comparison version.'],
  ['RETURNBASE','MInvestment MProjectReturn','Use one project cash flow series','Trace every NPV, IRR and payback date to the incremental cash schedule. Reconcile the investment base and any noncash differences in the stated ROI definition.'],
  ['RETURNSTRESS','MProjectReturn MSensitivity','Find the investment threshold','Identify the supported driver value at which NPV reaches zero and check the sign on each side.'],
  ['DISCOUNT','MDiscount Bdcf','Verify discount factors','Rebuild first and last factors using the applicable stub or midyear convention. Reconcile the rate to the capital claim.'],
  ['TERMINAL','MTerminal Bdcf','Discount the continuing value once','Match the terminal amount, date and factor. Report the share of the total present value attributable to continuing operations.'],
  ['CLAIM','Bdcf MValue','Reconcile the valuation bridge','Tie the sum of discounted explicit and continuing flows to the starting value of the bridge. Check that financing claims enter once.'],
  ['RATEGRID','MDiscount MTerminal MSensitivity','Stress discount and terminal assumptions','Tie the grid center to the base valuation and exclude invalid growth and rate combinations.'],
  ['SERVICE','MDebt MService','Trace debt service to facilities','Sum scheduled mandatory principal and cash interest by due date, reconcile required amounts to the facility schedules and show optional prepayments separately.'],
  ['DSCR','MService MCovenant','Check contractual coverage','Tie the numerator, debt service and test dates to the documented covenant basis. Explain differences from management coverage measures.'],
  ['CREDITSTRESS','MScenario MCredit','Trace downside risk to repayment','Report the effect of each supported stress on the weakest period, cash resources and any financing need. Identify when the borrower would first run short.'],
  ['CREDITLIMIT','MCovenant MCredit','Surface the binding credit constraint','Tie each reported breach or tightest cushion to the facility, test, date and underlying clause. Keep missing thresholds unresolved.'],
  ['CREDITSUM','MCredit MDash','Check the credit summary','Tie borrower, facility, maturity, weakest coverage, headroom and downside gap to the selected case and flag missing evidence.'],
  ['VARVIEW','MVariance MDash','Tie performance commentary to the bridge','Check the sign, period and comparator for the largest movements and preserve unexplained residuals.'],
  ['PROJECTVIEW','MProjectReturn MDash','Check the investment summary','Reconcile NPV, IRR, payback and ROI to one project horizon, investment basis and decision date.'],
  ['CASEVIEW','MScenario MDash','Tie all exhibits to the selected case','Switch cases and confirm labels, assumptions and reported outputs change together. Verify the displayed baseline after restoring the original selection.']
 ];
 for(const row of rows)whenTogether(...row);
}
