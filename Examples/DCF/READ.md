# DCF

<!-- Model Studio 1 -->
<!-- Selected blocks -->
<!-- Library val v3 -->
Model: DCF
Purpose: Value a business using discounted cash flows and a bridge to equity.
Agent calculations: Planning only

## Agent instructions

- Do not calculate, recompute or fill numeric results. Prepare the structure, input requests and test plan. Leave numerical checks open.
- For each selected block, specify source cells, formula logic and acceptance criteria. Treat Build and Validate items as a plan.
- Define the decision and sketch the requested results first. Work backward from each output through the supporting calculations to the required inputs. Request missing evidence without adding unselected blocks. CFI Financial Modeling Guidelines, pp. 9–10.
- Keep major calculations in schedules. Group source links at the top, show intermediate calculations in the middle and link totals from the bottom. Use simple formulas with visible precedents.
- Link reported lines to their sources. Keep only transparent subtotals and checks on the statements. Align actuals and forecasts across periods and show units and scale.
- For a new workbook, stack related schedules vertically on the same sheet with dates across contiguous columns. Use one period frequency per section. Preserve the layout of a supplied template.
- Use one authoritative source per input. Distinguish missing data from zero. Record the source, period and evidence for each completed check in its Note line.

## MTime · Timeline & units

Inputs: None
Output: A common time axis, reporting scale and actual-to-forecast boundary.

- [ ] **MTime.1** ★ [Adapt] Set the time axis once
  - Check: Use the simplest frequency that answers the question. Separate historical and forecast periods and derive days from the agreed dates.
  - Note: 

- [ ] **MTime.2** ★ [Build] Align stacked sections
  - Check: Stack schedules vertically with the same period in the same column unless the specified layout requires a different axis. Keep dates contiguous. Freeze labels and headers. Mark currency and scale once per section and label any exceptions.
  - Note: 

- [ ] **MTime.3** ★ [Validate] Test boundaries and aggregation
  - Check: Check the last actual, first forecast and final period. Keep monthly or quarterly intervals contiguous. Use a separate annual summary when required, summing flows and taking ending balances for stocks. Check copied formulas for offset errors.
  - Note: 

## MDrivers · Drivers

Inputs: None
Output: Material, uncertain assumptions with a visible active case.

- [ ] **MDrivers.1** ★ [Ask] Identify what moves the decision
  - Check: Trace the requested result back to the few variables that both materially affect it and plausibly vary. Record source, units, owner and basis for each range.
  - Note: 

- [ ] **MDrivers.2** ★ [Build] Select a case in one place
  - Check: Where scenarios are needed, store supported low, base and high values and feed a single selected row for each driver. If one switch controls several drivers, display the active case wherever results are shown.
  - Note: 

- [ ] **MDrivers.3** ★ [Validate] Trace a driver change
  - Check: Specify one controlled change, its expected direction and the output it should affect. With calculation permission, test the response, restore the baseline and record the comparison.
  - Note: 

- [ ] **R.CFIPERIOD** [Validate] Align actuals and assumptions
  - Trigger: Timeline & units + Drivers
  - Check: Use historical values to calibrate assumptions. Check days per period and formulas at the forecast boundary. Preserve the source units.
  - Note: 

## MInputs · Inputs

Inputs: None
Output: Source-backed actuals, opening balances and other assumptions entered once.

- [ ] **MInputs.1** ★ [Ask] Map source evidence
  - Check: Record the source file, tab or page, date, unit, scale and sign for each required item. Separate reported history from estimates, confirmed zeroes and missing values. Request unresolved inputs.
  - Note: 

- [ ] **MInputs.2** ★ [Build] Maintain one source per value
  - Check: Group editable assumptions together. Enter each value once and link each use directly to the original or its local anchor. Use blue for typed values and black for formulas and links, respecting an existing workbook legend.
  - Note: 

- [ ] **MInputs.3** ★ [Validate] Reconcile the starting point
  - Check: Tie actuals and opening balances to the supplied evidence. Identify any reclassifications and currency conversions. Retain the original file and log every difference with its unit and period.
  - Note: 

- [ ] **R.CFISOURCE** [Validate] Keep one assumption owner
  - Trigger: Drivers + Inputs
  - Check: Reconcile overlapping assumptions to a single editable cell. A driver switch must feed every dependent use from its active value. Other inputs stay fixed during a case change.
  - Note: 

## MRevenue · Revenue

Inputs: MDrivers, MInputs
Output: Revenue by period with a traceable bridge from the operating assumptions.

- [ ] **MRevenue.1** ★ [Build] Choose the supported sales basis
  - Check: Place demand, pricing or growth inputs above the calculation. For a growth projection use prior revenue × (1 + sales growth). For an operating build use units sold × net price by segment. Use one governing method.
  - Note: 

- [ ] **MRevenue.2** ★ [Build] Roll up the revenue schedule
  - Check: Show intermediate price, volume, mix or growth effects where material. Sum the segments once, net of documented discounts and returns. Place the total at the foot of the schedule.
  - Note: 

- [ ] **MRevenue.3** ★ [Validate] Test the revenue bridge
  - Check: Reconcile the base period to reported sales and explain the change to the first forecast. Check units, capacity constraints, duplicate volume and the treatment of partial periods.
  - Note: 

- [ ] **R.CFIINSAL** [Validate] Reconcile opening revenue
  - Trigger: Inputs + Revenue
  - Check: Tie the starting sales base to source totals by product or customer. Bridge gross amounts to net sales and check the currency scale before applying growth.
  - Note: 

- [ ] **R.CFIDRVSAL** [Validate] Test sales driver selection
  - Trigger: Drivers + Revenue
  - Check: Trace the selected growth or price and volume assumptions into net sales. Check that an inactive method cannot compound the same increase a second time.
  - Note: 

## MCosts · Costs

Inputs: MRevenue, MDrivers, MInputs
Output: Cost of goods sold, gross profit and operating cost totals by period.

- [ ] **MCosts.1** ★ [Build] Separate production costs and overhead
  - Check: Use the agreed cost basis. For a margin forecast derive the magnitude of COGS from sales × (1 − gross margin). For unit economics use quantity × cost per unit. Identify the expense base for each remaining category.
  - Note: 

- [ ] **MCosts.2** ★ [Build] Show cost components and totals
  - Check: Group fixed and variable expenses, document the sign convention and show each calculation before the subtotal. Keep noncash costs distinct from cash operating costs.
  - Note: 

- [ ] **MCosts.3** ★ [Validate] Rebuild gross profit
  - Check: Check that sales less the positive cost of sales equals gross profit. Reconcile the implied margin and explain any change in fixed or variable cost behavior.
  - Note: 

- [ ] **R.CFIGROSS** [Validate] Reconcile the gross profit bridge
  - Trigger: Revenue + Costs
  - Check: Use the same net sales and volume basis. Recompute the margin from revenue and cost of sales and match the selected cost driver. Explain any mix effect.
  - Note: 

- [ ] **R.CFIINCOST** [Validate] Test the source cost mapping
  - Trigger: Inputs + Costs
  - Check: Trace expense accounts to cost of sales or operating expenses. Reconcile mapped plus unmapped totals to the source and identify overlapping allocations.
  - Note: 

- [ ] **R.CFIDRVCOST** [Validate] Test the cost response
  - Trigger: Drivers + Costs
  - Check: Change one volume or cost-rate assumption. Verify the expected variable cost movement and confirm fixed costs stay flat until a documented threshold.
  - Note: 

## MDep · Depreciation

Inputs: MRevenue, MDrivers, MInputs
Output: An auditable charge by period for assets in service.

- [ ] **MDep.1** ★ [Adapt] Select a depreciation method
  - Check: Follow the documented basis. Where the approved basis is a depreciation rate on sales, link the rate and corresponding period sales. For a vintage-based model use opening assets and new investment by in-service date, useful life and residual value. Do not combine the two methods for the same assets.
  - Note: 

- [ ] **MDep.2** ★ [Build] Show the charge by period
  - Check: For a waterfall place investment vintages down rows and reporting periods across columns. Begin each row at its service date, stop at retirement or the depreciable limit and sum each period.
  - Note: 

- [ ] **MDep.3** ★ [Validate] Check the asset life
  - Check: Test the first and last expense periods, reconcile old and new asset charges to the total and flag any charge beyond the depreciable base.
  - Note: 

- [ ] **R.CFISALESDEP** [Validate] Verify the depreciation basis
  - Trigger: Revenue + Depreciation
  - Check: If the charge uses a percentage of sales, reproduce it from the linked sales period and approved rate. For an asset-based charge, confirm that changing sales alone leaves existing asset lives unchanged.
  - Note: 

- [ ] **R.CFIINDEP** [Validate] Verify the depreciation inputs
  - Trigger: Inputs + Depreciation
  - Check: For an asset schedule, trace an in-service date, depreciable amount and remaining life to the register. For a sales-based method, verify the rate against the approved source period.
  - Note: 

- [ ] **R.CFIDRVDEP** [Validate] Test the depreciation assumption
  - Trigger: Drivers + Depreciation
  - Check: Trace the selected useful life or rate into the charge. Verify the effective date and check the effect on remaining depreciable value.
  - Note: 

## MAssets · Assets & capital expenditure

Inputs: MInputs, MDrivers, MRevenue, MDep
Output: Opening PP&E, additions, disposals, depreciation and closing net PP&E.

- [ ] **MAssets.1** ★ [Build] Establish the investment basis
  - Check: Use either a supported capex plan or a target closing asset balance. When turnover is the driver, divide revenue by capital asset turnover for target PP&E and solve for required additions. Flag a missing or zero turnover assumption.
  - Note: 

- [ ] **MAssets.2** ★ [Build] Roll net PP&E forward
  - Check: Carry the prior close into the opening row. Add capitalized expenditure, subtract the book value of disposals and depreciation, then show any other evidenced changes separately.
  - Note: 

- [ ] **MAssets.3** ★ [Validate] Reconcile additions and closing assets
  - Check: Compare the calculated close to the target or source register. Separate noncash additions from cash purchases. Investigate a negative implied investment before treating it as a disposal.
  - Note: 

- [ ] **R.CFIFIXED** [Validate] Tie the asset roll-forward
  - Trigger: Depreciation + Assets & capital expenditure
  - Check: Reconcile each period’s charge to the reduction in carrying value. Verify the next opening equals the previous close.
  - Note: 

- [ ] **R.CFISALESASSETS** [Validate] Test the sales and capacity assumption
  - Trigger: Revenue + Assets & capital expenditure
  - Check: When turnover drives investment, divide the linked sales by the target turnover. Reconcile the implied asset base to the stated average or closing balance convention and explain capacity already available.
  - Note: 

- [ ] **R.CFIINASSET** [Validate] Verify the opening asset base
  - Trigger: Inputs + Assets & capital expenditure
  - Check: Match gross cost and accumulated depreciation to the last close. Reconcile their difference to opening net assets before posting additions or disposals.
  - Note: 

- [ ] **R.CFIDRVASSETS** [Validate] Check the investment method
  - Trigger: Drivers + Assets & capital expenditure
  - Check: Trace the selected investment or turnover assumption into planned additions. Check that committed spending is included once and that a declining requirement does not imply an unsupported disposal.
  - Note: 

## MTax · Income tax

Inputs: MRevenue, MCosts, MDep, MDrivers, MInputs
Output: A bridge from pretax income to expense, payable and cash taxes.

- [ ] **MTax.1** ★ [Build] Establish the tax basis
  - Check: Reference pretax earnings before the tax line, identify applicable adjustments and use the approved rate. Separate current and deferred expense when supported. Document the treatment of losses.
  - Note: 

- [ ] **MTax.2** ★ [Build] Bridge accrual to settlement
  - Check: Roll current tax payable from opening obligation plus current tax accrued less payments, with other movements itemized. Use the supplied payable percentage only when the source model specifies it.
  - Note: 

- [ ] **MTax.3** ★ [Validate] Explain the difference
  - Check: Reconcile the closing liability and identify which portion of the expense is noncash. Do not deduct the same payment and liability movement twice.
  - Note: 

- [ ] **R.CFISALESTAX** [Validate] Verify taxable revenue timing
  - Trigger: Revenue + Income tax
  - Check: Tie the sales included in pretax profit to recognized revenue. Identify any differences in taxable timing and exclude pass-through sales taxes from income.
  - Note: 

- [ ] **R.CFICOSTTAX** [Validate] Trace deductible expenses
  - Trigger: Costs + Income tax
  - Check: Match operating costs in the tax calculation to the expense totals. Identify supported permanent and temporary adjustments separately and flag any expense deducted twice.
  - Note: 

- [ ] **R.CFIDEPTAX** [Validate] Bridge book and tax depreciation
  - Trigger: Depreciation + Income tax
  - Check: Reconcile the book charge added back and the tax deduction allowed for the period. Trace timing differences to their reversal periods and distinguish current from deferred tax.
  - Note: 

- [ ] **R.CFIINTAX** [Validate] Verify the starting tax position
  - Trigger: Inputs + Income tax
  - Check: Reconcile opening taxes due, loss carryforwards and effective dates of tax assumptions to the supporting records. Flag unsupported use of losses.
  - Note: 

- [ ] **R.CFIDRVTAX** [Validate] Test the active tax assumption
  - Trigger: Drivers + Income tax
  - Check: Trace a rate change to the relevant taxable base and effective period. Explain the result for a loss period without assuming an immediate tax refund.
  - Note: 

## MWC · Working capital

Inputs: MRevenue, MCosts, MTax, MDrivers, MInputs
Output: Operating balances and the signed cash effect of each period’s movement.

- [ ] **MWC.1** ★ [Build] Map operating balances to drivers
  - Check: Use days in the period. Apply receivable days to sales and inventory and payable days to positive cost of sales, dividing each product by period days. State whether balances are closing or average.
  - Note: 

- [ ] **MWC.2** ★ [Build] Translate movements into cash
  - Check: An increase in an operating asset consumes cash and an increase in an operating liability releases cash. List each effect separately and sum them below. Keep financing and cash outside operating working capital.
  - Note: 

- [ ] **MWC.3** ★ [Validate] Tie opening and closing movements
  - Check: Reconcile each change to consecutive balances after excluding noncash movements. If income tax payable is included, show it separately and count the cash effect once.
  - Note: 

- [ ] **R.CFITAXPAID** [Validate] Use one tax payable balance
  - Trigger: Income tax + Working capital
  - Check: Tie income tax payable to the same closing obligation. Isolate the cash effect from trade payables and keep deferred tax out of the current liability movement.
  - Note: 

- [ ] **R.CFISALESWC** [Validate] Rebuild trade receivables
  - Trigger: Revenue + Working capital
  - Check: Trace the receivables assumption to credit sales over the same days and currency basis. Explain cash sales, indirect taxes and any use of total sales as a proxy.
  - Note: 

- [ ] **R.CFICOSTWC** [Validate] Verify inventory and payable days
  - Trigger: Costs + Working capital
  - Check: Use cost of sales for inventory days and credit purchases for supplier days when available. Document any proxy, the day count and the balance convention.
  - Note: 

- [ ] **R.CFITRADEBRIDGE** [Validate] Reconcile the trading cycle
  - Trigger: Revenue + Costs + Working capital
  - Check: Bridge goods sold and the inventory movement to purchases, then reconcile sales less purchases to gross profit less the inventory increase. Isolate write-downs, conversions and other non-trade movements.
  - Note: 

- [ ] **R.CFIINWC** [Validate] Reconcile the opening trade balances
  - Trigger: Inputs + Working capital
  - Check: Tie opening receivables and payables to aged listings and inventory to the stock records. Isolate disputed balances and provisions before applying operating days.
  - Note: 

- [ ] **R.CFIDRVWC** [Validate] Test an operating days change
  - Trigger: Drivers + Working capital
  - Check: Hold activity fixed and increase collection or payment days. Check that slower collections absorb cash while a longer supplier term releases it, then restore the base assumption.
  - Note: 

## MIs · Income Statement

Inputs: MRevenue, MCosts, MDep, MTax
Output: Revenue through gross profit, operating profit, pretax income, tax and net income.

- [ ] **MIs.1** ★ [Build] Link revenues and operating expenses
  - Check: Link each reported line directly to its source. Subtract cost of sales from revenue for gross profit. Follow the reporting signs and deduct each applicable operating cost, including depreciation, once to reach EBIT. Keep complex calculations in their source schedules. If a source is outside scope, request its total and evidence.
  - Note: 

- [ ] **MIs.2** ★ [Build] Bridge EBIT to net income
  - Check: Show interest and other nonoperating items separately, subtotal earnings before taxes and deduct the tax expense. If common dividends are shown, keep them below net income.
  - Note: 

- [ ] **MIs.3** ★ [Validate] Reconcile earnings by period
  - Check: Tie the reported base period to its source. Check gross profit, EBIT, pretax profit and net income independently. Record unresolved differences by period.
  - Note: 

- [ ] **R.CFISALES** [Validate] Trace the sales total
  - Trigger: Revenue + Income Statement
  - Check: Link the revenue schedule total to reported revenue for each period. Test that a revised net price flows through once.
  - Note: 

- [ ] **R.CFIEXPENSE** [Validate] Trace the expense totals
  - Trigger: Costs + Income Statement
  - Check: Tie cost of sales and operating expenses to the corresponding statement lines. Confirm that a change of sign occurs once at most.
  - Note: 

- [ ] **R.CFIDACHARGE** [Validate] Reconcile depreciation expense
  - Trigger: Depreciation + Income Statement
  - Check: Link the scheduled charge once to operating profit.
  - Note: 

- [ ] **R.CFITAXEXP** [Validate] Check the tax expense link
  - Trigger: Income tax + Income Statement
  - Check: Use pretax earnings before the tax deduction. Link the resulting expense once. Reconcile any effective rate difference to the approved tax assumptions.
  - Note: 

- [ ] **R.CFIMARGINPROOF** [Validate] Rebuild the reported gross margin
  - Trigger: Revenue + Costs + Income Statement
  - Check: Subtract cost of sales from net sales using positive cost amounts. Tie the result to reported gross profit and divide by the same net sales for the margin. Flag a zero sales base and any operating expense classified as cost of sales twice.
  - Note: 

- [ ] **R.CFIEBITPROOF** [Validate] Reconcile operating profit before and after depreciation
  - Trigger: Revenue + Costs + Depreciation + Income Statement
  - Check: Rebuild profit from the revenue and expense schedules. Separate depreciation already allocated to production or overhead from any standalone charge. Reconcile operating profit and the amount added back to reach EBITDA.
  - Note: 

## MFcf · Free cash flow

Inputs: MIs, MTax, MWC, MAssets, MDep
Output: A bridge from operating performance to cash available to the chosen capital providers.

- [ ] **MFcf.1** ★ [Adapt] Choose the claim on cash
  - Check: State whether the requested measure belongs to the firm or equity holders. Document the tax basis, financing treatment, units and timing of each flow.
  - Note: 

- [ ] **MFcf.2** ★ [Build] Make reinvestment visible
  - Check: For firm cash flow, begin with after-tax operating profit. Add noncash operating charges and deduct cash investment and the increase in operating working capital. For an equity measure, start with net income, adjust for noncash charges and reinvestment, and include net borrowing.
  - Note: 

- [ ] **MFcf.3** ★ [Validate] Audit the cash bridge
  - Check: Reconcile the source and sign of each adjustment. Identify financing, nonrecurring items and any tax payable already included elsewhere so no movement is counted twice.
  - Note: 

- [ ] **R.CFIFCFEARN** [Validate] Check the earnings starting point
  - Trigger: Income Statement + Free cash flow
  - Check: Trace the starting earnings to the same period and entity. For firm cash flow remove financing effects. For equity cash flow retain the interest expense and reconcile any change from attributable earnings.
  - Note: 

- [ ] **R.CFIFCFTAX** [Validate] Reconcile the tax basis of free cash flow
  - Trigger: Income tax + Free cash flow
  - Check: Bridge modeled cash taxes to the amount deducted. Exclude financing tax benefits from unlevered cash flow and check that tax timing adjustments enter only once.
  - Note: 

- [ ] **R.CFIFCFWC** [Validate] Check the working capital sign
  - Trigger: Working capital + Free cash flow
  - Check: Reconcile the cash adjustment to the negative change in operating working capital after noncash movements. An increase uses cash. Exclude cash itself, financing balances and any tax movement already reflected in cash taxes.
  - Note: 

- [ ] **R.CFIFCFASSETS** [Validate] Tie cash reinvestment to additions
  - Trigger: Assets & capital expenditure + Free cash flow
  - Check: Bridge asset additions to amounts paid. Deduct cash investment once, identify noncash additions and show the treatment of disposal proceeds separately.
  - Note: 

- [ ] **R.CFIFCFDEP** [Validate] Test the depreciation reversal
  - Trigger: Depreciation + Free cash flow
  - Check: Trace depreciation included in the earnings base. Add back only the charge deducted there and verify that a starting measure before depreciation receives no second add-back.
  - Note: 

- [ ] **R.CFIFCFFPROOF** [Validate] Independently reconstruct unlevered free cash flow
  - Trigger: Income Statement + Income tax + Depreciation + Assets & capital expenditure + Working capital + Free cash flow
  - Check: Start with operating profit less operating taxes, add back depreciation deducted there and subtract cash investment and the increase in operating working capital. Reconcile other noncash and timing adjustments exactly once. If the selected flow is levered, identify the financing bridge separately.
  - Note: 

## MDiscount · Discount rate

Inputs: MTime, MInputs, MDrivers
Output: A justified discount rate consistent with the claim, currency and forecast basis.

- [ ] **MDiscount.1** ★ [Build] Select the capital claim
  - Check: Use WACC for unlevered firm flows or cost of equity for equity flows. For WACC show target market-value weights, cost of equity and the supported after-tax cost of debt. Explain any additional capital classes.
  - Note: 

- [ ] **MDiscount.2** ★ [Validate] Check the rate basis
  - Check: Trace rates, risk premiums and weights to dated evidence. Reconcile weights to 100%. Match currency, inflation basis, period length and compounding with the projected cash flows.
  - Note: 

- [ ] **R.CFIRATEFLOW** [Validate] Verify cash flow and rate consistency
  - Trigger: Free cash flow + Discount rate
  - Check: Confirm that firm or equity cash flows match the corresponding cost of capital. Reconcile currency, inflation basis and periodicity. Verify that a financing tax benefit enters only once.
  - Note: 

- [ ] **R.CFITAXRATE** [Validate] Verify the debt tax benefit
  - Trigger: Income tax + Discount rate
  - Check: When using an after-tax cost of debt, tie the tax benefit to the supported marginal rate and deductible portion. Explain any difference from the effective book tax rate.
  - Note: 

- [ ] **R.CFIRATEDATE** [Validate] Match the compounding interval
  - Trigger: Timeline & units + Discount rate
  - Check: Reconcile rate quotation and compounding frequency with the model dates. Verify that the effective equivalent periodic rate compounds back to the quoted annual effective rate.
  - Note: 

- [ ] **R.CFIINRATE** [Validate] Verify rate inputs
  - Trigger: Inputs + Discount rate
  - Check: Trace the observation date, currency and tenor of each market input. Check that percentages and basis points have been converted to a common scale.
  - Note: 

- [ ] **R.CFIDRVRATE** [Validate] Trace the rate assumption
  - Trigger: Drivers + Discount rate
  - Check: Change one eligible risk premium or financing input. Reconcile the rate movement to that input’s weight and check that a fixed rate override cannot also change the calculated rate.
  - Note: 

## MTerminal · Terminal value

Inputs: MDiscount, MFcf
Output: A continuing value at the end of the explicit forecast and a rationale for its assumptions.

- [ ] **MTerminal.1** ★ [Build] Choose a continuing value method
  - Check: For stable growth, divide the first normalized post-forecast cash flow by the discount rate less growth. Support the reinvestment required. For an exit multiple, identify the comparable metric and period.
  - Note: 

- [ ] **MTerminal.2** ★ [Validate] Test the handoff from the forecast
  - Check: Require the discount rate to exceed growth for a perpetuity. Check the valuation date, sustainable margins, reinvestment and implied multiple. Ensure the first continuing flow is absent from the explicit period.
  - Note: 

- [ ] **R.CFITERMRATE** [Validate] Check the continuing discount rate
  - Trigger: Discount rate + Terminal value
  - Check: For perpetual growth, require a sustainable growth rate below the matching discount rate and consistent inflation assumptions. For a multiple, compare any implied growth with the rate on the same basis.
  - Note: 

- [ ] **R.CFITERMFLOW** [Validate] Check the first continuing cash flow
  - Trigger: Free cash flow + Terminal value
  - Check: Bridge the last explicit free cash flow to a sustainable first continuing period. Remove exceptional items, normalize reinvestment and check that growth is applied once. For a multiple, reconcile its earnings basis to sustainable cash generation.
  - Note: 

- [ ] **R.CFITERMCLAIM** [Validate] Rebuild the continuing value independently
  - Trigger: Free cash flow + Discount rate + Terminal value
  - Check: For perpetual growth, divide the normalized first continuing flow by the rate less growth. For an exit multiple, compare the resulting cash yield with the required return. Explain any inconsistent cash flow, timing or capital claim.
  - Note: 

## Bdcf · DCF valuation

Inputs: MFcf, MDiscount, MTerminal
Output: Discounted forecast cash flows, terminal contribution and the value of the selected claim.

- [ ] **Bdcf.1** ★ [Build] Separate forecast and terminal value
  - Check: Place dated cash flows, discount factors and present values on separate rows. Document the terminal method, normalize the first continuing period and bring the terminal value back from the correct date.
  - Note: 

- [ ] **Bdcf.2** ★ [Validate] Reconcile the valuation
  - Check: Tie forecast and terminal present values to the reported result. Confirm that growth stays below the discount rate for a perpetuity. Show assumptions for any conversion between enterprise and equity value.
  - Note: 

- [ ] **R.11** [Validate] Document the DCF calculation route
  - Trigger: DCF valuation
  - Check: Identify the cash flow, matching rate, timing and terminal assumptions. State how cash and financing claims enter the final value.
  - Note: 

- [ ] **R.CFIFCF** [Validate] Match the discounted flow and discount rate
  - Trigger: Free cash flow + DCF valuation
  - Check: Use firm cash flow with the weighted average cost of capital or equity cash flow with the cost of equity. Align nominal or real terms, currency, timing and the value date.
  - Note: 

- [ ] **R.CFIDISCOUNT** [Validate] Verify discount factors
  - Trigger: Discount rate + DCF valuation
  - Check: Rebuild first and last factors using the applicable stub or midyear convention. Reconcile the rate to the capital claim.
  - Note: 

- [ ] **R.CFITERMINAL** [Validate] Discount the continuing value once
  - Trigger: Terminal value + DCF valuation
  - Check: Match the terminal amount, date and factor. Report the share of the total present value attributable to continuing operations.
  - Note: 

- [ ] **R.CFIVALTIME** [Validate] Verify the valuation cutoff
  - Trigger: Timeline & units + DCF valuation
  - Check: Reconcile the valuation date to the start of the first discounted period. Exclude elapsed cash flows and check that any partial period is reflected in both cash amounts and discount timing.
  - Note: 

- [ ] **R.CFIDCFPV** [Validate] Rebuild the explicit forecast present value
  - Trigger: Free cash flow + Discount rate + DCF valuation
  - Check: For each forecast date, independently derive the factor from the matching rate and timing convention. Multiply by that period’s cash flow, sum the discounted amounts and reconcile to the explicit forecast subtotal before terminal value.
  - Note: 

- [ ] **R.CFIDCFDATE** [Validate] Check the boundary between forecast and perpetuity
  - Trigger: Timeline & units + Free cash flow + Terminal value + DCF valuation
  - Check: Mark the last explicit cash date, terminal valuation date and first continuing cash date. Trace a stub period or midyear adjustment across the boundary and verify no cash interval is omitted or valued twice.
  - Note: 

## MValue · Enterprise to equity value

Inputs: Bdcf, MInputs
Output: Equity value and value per diluted share where relevant.

- [ ] **MValue.1** ★ [Build] Reconcile the claim valued
  - Check: From enterprise value add eligible nonoperating assets and excess cash and deduct debt, preferred claims and noncontrolling interests as applicable. Reconcile nonoperating adjustments to the forecast perimeter. For direct equity flows skip the enterprise bridge.
  - Note: 

- [ ] **MValue.2** ★ [Validate] Tie to the reporting date
  - Check: Match all adjustments to the valuation date. Reconcile diluted shares and any option effects on a consistent basis. Show the per-share result only for a supported share count and currency.
  - Note: 

- [ ] **R.CFICLAIM** [Validate] Reconcile the valuation bridge
  - Trigger: DCF valuation + Enterprise to equity value
  - Check: Tie the sum of discounted explicit and continuing flows to the starting value of the bridge. Check that financing claims enter once.
  - Note: 

- [ ] **R.CFIINVALUE** [Validate] Verify diluted ownership
  - Trigger: Inputs + Enterprise to equity value
  - Check: Reconcile share count, option adjustments and other equity claims to the dated capitalization records. Identify dilution already reflected elsewhere in the bridge.
  - Note: 

- [ ] **R.CFIDCFTOTAL** [Validate] Reconcile the full valuation to the selected claim
  - Trigger: Free cash flow + Discount rate + Terminal value + DCF valuation + Enterprise to equity value
  - Check: Independently sum discounted explicit flows and the once-discounted terminal amount. Reconcile the result to the starting claim, then apply only the dated adjustments needed to reach equity. For direct equity flows verify that net debt is not deducted again.
  - Note: 

## MSensitivity · Sensitivity tables

Inputs: MDrivers, MInputs, MValue
Output: Output ranges, break-even points and the assumptions with the greatest influence.

- [ ] **MSensitivity.1** ★ [Build] Isolate the input effects
  - Check: Choose one output and a supported range for each input. Vary one input at a time while holding the rest fixed. Add a two-input grid only for a decision-relevant interaction.
  - Note: 

- [ ] **MSensitivity.2** ★ [Validate] Check the base cell and bounds
  - Check: The baseline intersection must match the original result. Check direction, units, bounds and decision thresholds. Flag infeasible combinations and report the most influential variables.
  - Note: 

- [ ] **R.CFIRATEGRID** [Validate] Stress discount and terminal assumptions
  - Trigger: Discount rate + Terminal value + Sensitivity tables
  - Check: Tie the grid center to the base valuation and exclude invalid growth and rate combinations.
  - Note: 

- [ ] **R.CFIVALGRID** [Validate] Check the DCF sensitivity output
  - Trigger: DCF valuation + Sensitivity tables
  - Check: Tie the unshocked result to the same dated valuation and claim. Rebuild one off-center cell independently, isolate changes in the tested inputs and confirm the original valuation is restored.
  - Note: 

- [ ] **R.CFIVALUEGRID** [Validate] Trace the sensitivity to equity
  - Trigger: Enterprise to equity value + Sensitivity tables
  - Check: Reconcile an off-base result through the equity bridge. Confirm that fixed adjustments and the diluted share count stay fixed unless explicitly varied. Flag any switch between total and per-share value.
  - Note: 

- [ ] **R.CFIINGRID** [Validate] Validate the tested range
  - Trigger: Inputs + Sensitivity tables
  - Check: Trace the baseline and bounds to the source evidence. Check percentage points versus relative changes and flag unsupported extrapolation outside observed ranges.
  - Note: 

- [ ] **R.CFIDRVGRID** [Validate] Check the sensitivity input links
  - Trigger: Drivers + Sensitivity tables
  - Check: Match each grid axis to the editable driver in its native units. Vary one input at a time, confirm that other drivers stay fixed and restore the active assumptions.
  - Note: 

- [ ] **R.CFIDCFGRID** [Validate] Verify a joint rate and terminal shock
  - Trigger: Discount rate + Terminal value + DCF valuation + Sensitivity tables
  - Check: Rebuild an off-center cell using its row and column assumptions in both the explicit discount factors and the terminal calculation. Reconcile the cell movement to those two contributions and mark invalid combinations as unavailable.
  - Note: 

- [ ] **R.CFIDCFGRIDBRIDGE** [Validate] Reconcile the change in the equity range
  - Trigger: DCF valuation + Enterprise to equity value + Sensitivity tables
  - Check: Compare two valid grid points. Bridge the change in discounted value to the change in equity after variable claims and any dilution. Reconcile the difference per share using the corresponding share counts.
  - Note: 

## MDash · Dashboard

Inputs: MIs, MFcf, Bdcf, MSensitivity, MValue
Output: A decision page of linked results, active assumptions and exceptions.

- [ ] **MDash.1** ★ [Ask] Sketch the decision page first
  - Check: Define the question, key measures, time horizon and comparison before building. Work back from each requested exhibit to its output, calculation and inputs. Request missing evidence without adding unselected modules.
  - Note: 

- [ ] **MDash.2** ★ [Build] Link the selected exhibits
  - Check: Use direct references to final outputs. Show units, dates, the actual-to-forecast boundary and any active case. Keep detailed logic out of charts and make the decision page readable before the supporting detail.
  - Note: 

- [ ] **MDash.3** ★ [Validate] Check the presentation
  - Check: Tie one plotted point per series to its source and check axis units, ranges, scenario labels, warnings and print area. Show gaps where the source is unavailable.
  - Note: 

- [ ] **R.CFICHARTIS** [Validate] Check the earnings exhibits
  - Trigger: Income Statement + Dashboard
  - Check: Link only the requested measures and margins. Tie EBITDA to EBIT plus depreciation and amortization included in EBIT.
  - Note: 

- [ ] **R.CFIDCFVIEW** [Validate] Reconcile the displayed value
  - Trigger: DCF valuation + Dashboard
  - Check: Check that the displayed claim, valuation date, scale and active case match the valuation output. Explain any enterprise-to-equity adjustments.
  - Note: 

- [ ] **R.CFIVIEWFCF** [Validate] Verify the free cash flow exhibit
  - Trigger: Free cash flow + Dashboard
  - Check: Match each displayed cash flow to the selected capital claim and period. Reconcile any cumulative series to the sum of the individual flows.
  - Note: 

- [ ] **R.CFIVIEWGRID** [Validate] Verify the range and key drivers
  - Trigger: Sensitivity tables + Dashboard
  - Check: Trace the displayed low, base and high outcomes to valid grid cells. Tie each endpoint to its actual input assumptions and retain the correct units.
  - Note: 

- [ ] **R.CFIVIEWBRIDGE** [Validate] Verify the equity value display
  - Trigger: Enterprise to equity value + Dashboard
  - Check: Tie headline equity value and any unit price to the same bridge and diluted share count. Confirm that the displayed scale distinguishes total currency from currency per share.
  - Note: 

- [ ] **R.CFIDCFREPORT** [Validate] Reproduce the displayed downside value
  - Trigger: Free cash flow + Discount rate + Terminal value + DCF valuation + Enterprise to equity value + Sensitivity tables + Dashboard
  - Check: Select a displayed stress point and follow the exact rate and terminal inputs through discounted cash flows, the equity bridge and any per-share conversion. Match the reported downside and its percentage change against the same base case. Restore the base inputs.
  - Note: 

- [ ] **R.CFIDISPLAYUNIT** [Validate] Verify timing and scale on a displayed driver
  - Trigger: Timeline & units + Drivers + Dashboard
  - Check: Trace an active rate or unit assumption from its effective date to the first affected dashboard period. Check the conversion between period and annual measures, including the first partial period, and confirm the displayed units.
  - Note: 
