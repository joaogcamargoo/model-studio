# Budgeting

<!-- Model Studio 1 -->
<!-- Selected blocks -->
<!-- Library fpa v3 -->
Model: Budgeting
Purpose: Allocate annual or multi-year targets and spending by department.
Agent calculations: Planning only

## Agent instructions

- Do not calculate, recompute or fill numeric results. Prepare the structure, input requests and test plan. Leave numerical checks open.
- For each selected block, specify source cells, formula logic and acceptance criteria. Treat Build and Validate items as a plan.
- Define the decision and sketch the requested results first. Work backward from each output through the supporting calculations to the required inputs. Request missing evidence without adding unselected blocks. CFI Financial Modeling Guidelines, pp. 9–10.
- Keep major calculations in schedules. Group source links at the top, show intermediate calculations in the middle and link totals from the bottom. Use simple formulas with visible precedents.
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

## MStaff · Headcount & payroll

Inputs: MTime, MInputs, MDrivers
Output: Headcount, paid full-time equivalents and payroll expense by team and month.

- [ ] **MStaff.1** ★ [Build] Roll positions forward
  - Check: Begin with staffed positions. Add starts and transfers in, deduct departures and transfers out, and show the ending headcount. Use effective dates and workload fraction to derive paid time.
  - Note: 

- [ ] **MStaff.2** ★ [Build] Cost the staffing plan
  - Check: Apply pay rates to paid time in consistent units. Separate recurring pay, incentives, benefits and employer taxes. Map each cost to its department and expense category.
  - Note: 

- [ ] **MStaff.3** ★ [Validate] Check payroll timing
  - Check: Reconcile opening payroll to the payroll register. Test a partial month, a vacancy and a transfer. Keep salary accruals separate from payment dates.
  - Note: 

- [ ] **R.CFITIMESTAFF** [Validate] Check payroll proration
  - Trigger: Timeline & units + Headcount & payroll
  - Check: Trace a midperiod start or departure to paid days using the stated payroll calendar. Reconcile paid time across the period boundary.
  - Note: 

- [ ] **R.CFIINSTAFF** [Validate] Check opening positions
  - Trigger: Inputs + Headcount & payroll
  - Check: Reconcile active positions and contracted hours to the opening roster. Check for duplicate assignments, vacancies and departures already effective at cutoff.
  - Note: 

- [ ] **R.CFIDRVSTAFF** [Validate] Test hiring and pay assumptions
  - Trigger: Drivers + Headcount & payroll
  - Check: Move a planned start date or pay increase and reconcile the change to paid time and payroll. Verify that prior periods and unaffected teams remain fixed.
  - Note: 

## MCosts · Costs

Inputs: MRevenue, MDrivers, MInputs, MStaff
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

- [ ] **R.CFISTAFFCOST** [Validate] Trace payroll into expenses
  - Trigger: Headcount & payroll + Costs
  - Check: Tie production payroll and overhead payroll separately to the cost totals. Eliminate any duplicate allowance built into unit costs.
  - Note: 

- [ ] **R.CFIINCOST** [Validate] Test the source cost mapping
  - Trigger: Inputs + Costs
  - Check: Trace expense accounts to cost of sales or operating expenses. Reconcile mapped plus unmapped totals to the source and identify overlapping allocations.
  - Note: 

- [ ] **R.CFIDRVCOST** [Validate] Test the cost response
  - Trigger: Drivers + Costs
  - Check: Change one volume or cost-rate assumption. Verify the expected variable cost movement and confirm fixed costs stay flat until a documented threshold.
  - Note: 

## MBudget · Operating budget

Inputs: MTime, MDrivers, MInputs, MRevenue, MStaff, MCosts, MDep
Output: Monthly revenue, gross profit and operating profit with a fixed annual target and approval record.

- [ ] **MBudget.1** ★ [Ask] Define the budget boundary
  - Check: Identify the fiscal year or multi-year horizon, entities, departments, owners and sign-off date. Set spending envelopes by owner and year. Record strategic targets, currency and the approved planning assumptions.
  - Note: 

- [ ] **MBudget.2** ★ [Build] Phase the operating plan
  - Check: Build monthly sales, direct costs and overhead by responsibility center. Apply supported seasonality and contract dates. Show gross profit, EBITDA, depreciation and operating profit. Keep capital purchases outside operating expenses.
  - Note: 

- [ ] **MBudget.3** ★ [Validate] Freeze the approved baseline
  - Check: Reconcile monthly flows to the annual total and department totals to the company after eliminations. Flag any gap to the target. Keep revisions separate from the approved version and identify drafts awaiting sign-off.
  - Note: 

- [ ] **R.CFIBUDGETSALES** [Validate] Reconcile the sales budget
  - Trigger: Revenue + Operating budget
  - Check: Tie the phased revenue plan to product or department totals. Explain volume, price and mix differences from the annual target.
  - Note: 

- [ ] **R.CFIBUDGETCOST** [Validate] Check the cost budget
  - Trigger: Costs + Operating budget
  - Check: Match direct costs and overhead by month. Reconcile variable costs to activity levels and fixed expenses to commitments.
  - Note: 

- [ ] **R.CFIBUDGETDEP** [Validate] Check the EBITDA to EBIT bridge
  - Trigger: Depreciation + Operating budget
  - Check: Match the planned charge to the operating budget in each month. Explain other amortization separately.
  - Note: 

- [ ] **R.CFISTAFFBUDGET** [Validate] Reconcile payroll by budget owner
  - Trigger: Headcount & payroll + Operating budget
  - Check: Match paid time, compensation and employer costs by department to budgeted payroll. Trace a midyear hire and check that allocated costs appear once in the total.
  - Note: 

- [ ] **R.CFIBUDGETTIME** [Validate] Check the budget year
  - Trigger: Timeline & units + Operating budget
  - Check: Match the first and last monthly allocations to the approved fiscal calendar. Confirm that the annual target excludes months from adjacent plan years.
  - Note: 

- [ ] **R.CFIINBUD** [Validate] Tie allocations to approval records
  - Trigger: Inputs + Operating budget
  - Check: Match the spending envelope and owner for each department to the dated authorization. Reconcile allocated and unallocated amounts to the approved total.
  - Note: 

- [ ] **R.CFIDRVBUD** [Validate] Trace assumptions to approved allocations
  - Trigger: Drivers + Operating budget
  - Check: Match the approved driver snapshot to the planned rates and volumes. Flag any editable case switch that silently rewrites approved targets.
  - Note: 

- [ ] **R.CFIPAYROLLBUDGET** [Validate] Find payroll counted twice in the budget
  - Trigger: Headcount & payroll + Costs + Operating budget
  - Check: Reconcile department payroll to labor embedded in unit costs, overhead and separately budgeted staff. Sum the mutually exclusive amounts and compare with the payroll register for the plan. Identify duplicated employees or allocations.
  - Note: 

- [ ] **R.CFIBUDGETPROFIT** [Validate] Rebuild the annual operating target
  - Trigger: Revenue + Costs + Depreciation + Operating budget
  - Check: Sum monthly sales less direct costs, overhead and depreciation, counting embedded charges once. Tie the result to approved annual operating profit. Recompute the annual margin from annual amounts and explain any gap from the monthly average.
  - Note: 

## MDash · Dashboard

Inputs: MBudget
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

- [ ] **R.CFIPLANDASH** [Validate] Check the budget summary
  - Trigger: Operating budget + Dashboard
  - Check: Match annual targets and monthly phasing to the approved operating plan. Identify the approval date and version.
  - Note: 

- [ ] **R.CFIDISPLAYUNIT** [Validate] Verify timing and scale on a displayed driver
  - Trigger: Timeline & units + Drivers + Dashboard
  - Check: Trace an active rate or unit assumption from its effective date to the first affected dashboard period. Check the conversion between period and annual measures, including the first partial period, and confirm the displayed units.
  - Note: 
