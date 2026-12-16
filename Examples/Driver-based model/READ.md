# Driver-based model

<!-- Model Studio 1 -->
<!-- Selected blocks -->
<!-- Library fpa v3 -->
Model: Driver-based model
Purpose: Trace price, churn, conversion and staffing through to financial outputs.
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

## MPipeline · Pipeline & conversion

Inputs: MTime, MInputs, MDrivers
Output: Expected wins, bookings and revenue timing by opportunity cohort.

- [ ] **MPipeline.1** ★ [Build] Convert open opportunities into bookings
  - Check: Group qualified opportunities by stage, expected close date and value. Apply evidence-based conversion rates once. Keep committed contracts separate from the open pipeline.
  - Note: 

- [ ] **MPipeline.2** ★ [Validate] Check conversion and timing
  - Check: Bridge opening pipeline, additions, wins, losses and deferrals to the close. Compare expected and observed wins. Separate booking dates from delivery and revenue recognition.
  - Note: 

- [ ] **R.CFITIMEPIPE** [Validate] Align opportunity cohorts
  - Trigger: Timeline & units + Pipeline & conversion
  - Check: Check expected close and service dates against the reporting cutoff. Trace delayed opportunities into the correct future interval without duplicating the original cohort.
  - Note: 

- [ ] **R.CFIINPIPE** [Validate] Verify the opportunity population
  - Trigger: Inputs + Pipeline & conversion
  - Check: Reconcile counts and unweighted amounts by stage to the dated opportunity extract. Flag duplicate identifiers, stale close dates and missing stage assignments.
  - Note: 

- [ ] **R.CFIDRVPIPE** [Validate] Check conversion assumptions
  - Trigger: Drivers + Pipeline & conversion
  - Check: Apply the active stage probabilities to eligible open opportunities. Check that committed wins retain their stated value and that a probability is never applied twice.
  - Note: 

## MOperating · Operating drivers

Inputs: MDrivers, MInputs, MStaff, MPipeline
Output: A traceable relationship between operating activity, revenue and spending.

- [ ] **MOperating.1** ★ [Ask] Choose the operational levers
  - Check: Identify the measurable activity behind each output, its unit, owner, source and lag. Choose only applicable drivers such as price, conversion, churn, productive hours and staffing.
  - Note: 

- [ ] **MOperating.2** ★ [Build] Translate activity into results
  - Check: For a recurring base, roll opening customers plus additions less churn into closing customers. Apply realized price to billable units. For a service business, constrain demand by productive capacity. Show the matching cost per unit or fixed step.
  - Note: 

- [ ] **MOperating.3** ★ [Validate] Trace one change end to end
  - Check: Change one supported driver at a time when authorized. Reconcile volume, timing and unit economics to the affected output. Confirm downstream results update once and restore the original assumption.
  - Note: 

- [ ] **R.CFICAPACITYDRIVER** [Validate] Check staffing capacity
  - Trigger: Headcount & payroll + Operating drivers
  - Check: Reconcile paid time, availability and productivity to the ceiling on service volume. Identify unconstrained demand above capacity.
  - Note: 

- [ ] **R.CFIPIPEOPS** [Validate] Bridge expected wins to operating volume
  - Trigger: Pipeline & conversion + Operating drivers
  - Check: Convert expected wins to units starting on the service date. Reconcile expected demand with deliverable volume and carry any backlog separately.
  - Note: 

- [ ] **R.CFIINOPS** [Validate] Verify the operational starting point
  - Trigger: Inputs + Operating drivers
  - Check: Match opening customers, productive hours or other chosen activity units to the source population. Reconcile exclusions before applying a conversion or retention rate.
  - Note: 

- [ ] **R.CFIDRVOPS** [Validate] Follow an active driver to operating volume
  - Trigger: Drivers + Operating drivers
  - Check: Change a supported assumption and trace the unit conversion and timing through the operating calculation. Verify the response at a capacity limit and restore the original input.
  - Note: 

- [ ] **R.CFIDEMANDSUPPLY** [Validate] Reconcile expected wins with deliverable units
  - Trigger: Pipeline & conversion + Headcount & payroll + Operating drivers
  - Check: Convert expected starts and available staff hours to the same unit by date. Reconcile opening backlog plus demand to delivered units, cancellations and closing backlog. Flag any delivery beyond staffed capacity.
  - Note: 

## MRevenue · Revenue

Inputs: MDrivers, MInputs, MOperating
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

- [ ] **R.CFIOPS** [Validate] Rebuild the sales forecast
  - Trigger: Operating drivers + Revenue
  - Check: Match supported billable units multiplied by realized price to sales and explain any mix or timing difference.
  - Note: 

- [ ] **R.CFIPIPEINCOME** [Validate] Trace bookings to recognized sales
  - Trigger: Pipeline & conversion + Revenue
  - Check: Follow one opportunity cohort from weighted bookings to its recognition dates. Reconcile the amount earned within the period and exclude duplicate contracted revenue and repeated probability weights.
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

Inputs: MRevenue, MDrivers, MInputs, MStaff, MOperating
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

- [ ] **R.CFIUNIT** [Validate] Check cost behavior
  - Trigger: Operating drivers + Costs
  - Check: Reconcile unit activity to variable expense and test the threshold where another fixed cost is required.
  - Note: 

- [ ] **R.CFIINCOST** [Validate] Test the source cost mapping
  - Trigger: Inputs + Costs
  - Check: Trace expense accounts to cost of sales or operating expenses. Reconcile mapped plus unmapped totals to the source and identify overlapping allocations.
  - Note: 

- [ ] **R.CFIDRVCOST** [Validate] Test the cost response
  - Trigger: Drivers + Costs
  - Check: Change one volume or cost-rate assumption. Verify the expected variable cost movement and confirm fixed costs stay flat until a documented threshold.
  - Note: 

- [ ] **R.CFIUNITMARGIN** [Validate] Check contribution per delivered unit
  - Trigger: Operating drivers + Revenue + Costs
  - Check: Multiply delivered units by realized price less variable cost per unit for each segment. Reconcile the sum to sales less variable expense, with fixed costs and mix shown separately.
  - Note: 

- [ ] **R.CFICAPACITYPROFIT** [Validate] Test a volume change at a staffing threshold
  - Trigger: Pipeline & conversion + Headcount & payroll + Operating drivers + Revenue + Costs
  - Check: Follow the same demand increase through conversion, available staff time, billable volume, sales and cost. Reconcile incremental profit to fulfilled units at contribution margin less added staffing costs excluded from that margin. Identify demand deferred or lost.
  - Note: 

## MDash · Dashboard

Inputs: MOperating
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

- [ ] **R.CFIVIEWOPS** [Validate] Trace the operating indicators
  - Trigger: Operating drivers + Dashboard
  - Check: Match displayed volumes, rates and capacity measures to the same operating period. Recompute ratios from the totals and check that units match the labels.
  - Note: 

- [ ] **R.CFIDISPLAYUNIT** [Validate] Verify timing and scale on a displayed driver
  - Trigger: Timeline & units + Drivers + Dashboard
  - Check: Trace an active rate or unit assumption from its effective date to the first affected dashboard period. Check the conversion between period and annual measures, including the first partial period, and confirm the displayed units.
  - Note: 
