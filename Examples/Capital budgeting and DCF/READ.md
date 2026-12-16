# Capital budgeting and DCF

<!-- Model Studio 1 -->
<!-- Selected blocks -->
<!-- Library fpa v3 -->
Model: Capital budgeting / DCF
Purpose: Evaluate a project with payback, NPV, IRR and ROI.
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

## MInvestment · Incremental project cash flows

Inputs: MTime, MInputs, MDrivers
Output: Cash flows with and without the investment from inception through disposal.

- [ ] **MInvestment.1** ★ [Build] Establish the incremental case
  - Check: Compare investing against the next-best alternative. Include initial outlay, opportunity costs, cannibalization, incremental operating cash flows, taxes, replacement capital and working capital. Exclude sunk costs.
  - Note: 

- [ ] **MInvestment.2** ★ [Validate] Check the start and terminal dates
  - Check: Place the original investment on its actual date and show residual proceeds net of disposal taxes, decommissioning and recovery of releasable working capital. Avoid counting financing twice in project cash flows and the hurdle rate.
  - Note: 

- [ ] **R.CFIPROJTIME** [Validate] Check project start and end dates
  - Trigger: Timeline & units + Incremental project cash flows
  - Check: Tie initial outlays, first operating receipts, disposal and recovery of capital to dated periods. Include each boundary cash flow once and isolate any partial period.
  - Note: 

- [ ] **R.CFIINPROJ** [Validate] Trace project commitments
  - Trigger: Inputs + Incremental project cash flows
  - Check: Match proposed spending and recovery amounts to dated supporting estimates. Separate sunk amounts from future avoidable costs and identify unsupported residual values.
  - Note: 

- [ ] **R.CFIDRVPROJ** [Validate] Check the project counterfactual
  - Trigger: Drivers + Incremental project cash flows
  - Check: Verify that shared assumptions affect both the with-project and without-project forecasts. Change one project-specific input and trace only the incremental effect.
  - Note: 

## MProjectReturn · NPV, IRR, payback & ROI

Inputs: MInvestment, MTime, MDrivers
Output: Project economics and the decision against the stated hurdle rate.

- [ ] **MProjectReturn.1** ★ [Build] Measure value and return
  - Check: Discount incremental flows to the decision date at the supported project hurdle rate. Include the time-zero flow once. Calculate IRR consistently with the dates and use dated methods for irregular intervals.
  - Note: 

- [ ] **MProjectReturn.2** ★ [Build] Measure recovery and ROI
  - Check: Find the first point at which cumulative net cash recovers the outlay. State the interpolation basis or report no payback within the horizon. Define simple ROI as net gain over the stated investment cost and label the period.
  - Note: 

- [ ] **MProjectReturn.3** ★ [Validate] Challenge the ranking
  - Check: Check NPV at a zero rate against total undiscounted net cash. Test NPV at the reported IRR, flag multiple or missing roots and explain differences between value, return and payback rankings.
  - Note: 

- [ ] **R.CFIRETURNBASE** [Validate] Use one project cash flow series
  - Trigger: Incremental project cash flows + NPV, IRR, payback & ROI
  - Check: Trace every NPV, IRR and payback date to the incremental cash schedule. Reconcile the investment base and any noncash differences in the stated ROI definition.
  - Note: 

- [ ] **R.CFITIMEPROJ** [Validate] Verify the return calendar
  - Trigger: Timeline & units + NPV, IRR, payback & ROI
  - Check: Match the decision date, initial outlay and payback date to elapsed time. Check that irregular periods use dated returns or a documented equivalent.
  - Note: 

- [ ] **R.CFIDRVRETURN** [Validate] Test the decision threshold
  - Trigger: Drivers + NPV, IRR, payback & ROI
  - Check: Change only the hurdle rate at fixed project cash flows. Verify the NPV response, confirm that the project IRR is unchanged and restore the approved threshold.
  - Note: 

- [ ] **R.CFIPROJECTDATE** [Validate] Reconcile payback with the dated investment path
  - Trigger: Timeline & units + Incremental project cash flows + NPV, IRR, payback & ROI
  - Check: Accumulate incremental flows from the original outlay and identify the first recovery date. Compare with reported payback on the same discounted or undiscounted basis. Flag a subsequent reversal or a recovery outside the horizon.
  - Note: 

## MSensitivity · Sensitivity tables

Inputs: MDrivers, MInputs, MProjectReturn
Output: Output ranges, break-even points and the assumptions with the greatest influence.

- [ ] **MSensitivity.1** ★ [Build] Isolate the input effects
  - Check: Choose one output and a supported range for each input. Vary one input at a time while holding the rest fixed. Add a two-input grid only for a decision-relevant interaction.
  - Note: 

- [ ] **MSensitivity.2** ★ [Validate] Check the base cell and bounds
  - Check: The baseline intersection must match the original result. Check direction, units, bounds and decision thresholds. Flag infeasible combinations and report the most influential variables.
  - Note: 

- [ ] **R.CFIRETURNSTRESS** [Validate] Find the investment threshold
  - Trigger: NPV, IRR, payback & ROI + Sensitivity tables
  - Check: Identify the supported driver value at which NPV reaches zero and check the sign on each side.
  - Note: 

- [ ] **R.CFIINGRID** [Validate] Validate the tested range
  - Trigger: Inputs + Sensitivity tables
  - Check: Trace the baseline and bounds to the source evidence. Check percentage points versus relative changes and flag unsupported extrapolation outside observed ranges.
  - Note: 

- [ ] **R.CFIDRVGRID** [Validate] Check the sensitivity input links
  - Trigger: Drivers + Sensitivity tables
  - Check: Match each grid axis to the editable driver in its native units. Vary one input at a time, confirm that other drivers stay fixed and restore the active assumptions.
  - Note: 

- [ ] **R.CFIPROJECTGRID** [Validate] Verify project break-even from the underlying cash flows
  - Trigger: Incremental project cash flows + NPV, IRR, payback & ROI + Sensitivity tables
  - Check: At the stated break-even input, rebuild the incremental series and check that its NPV is within tolerance of zero. Test the nearest feasible values on each side. If the result jumps across zero, report the interval instead of an exact point.
  - Note: 

## MDash · Dashboard

Inputs: MSensitivity, MProjectReturn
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

- [ ] **R.CFIPROJECTVIEW** [Validate] Check the investment summary
  - Trigger: NPV, IRR, payback & ROI + Dashboard
  - Check: Reconcile NPV, IRR, payback and ROI to one project horizon, investment basis and decision date.
  - Note: 

- [ ] **R.CFIVIEWGRID** [Validate] Verify the range and key drivers
  - Trigger: Sensitivity tables + Dashboard
  - Check: Trace the displayed low, base and high outcomes to valid grid cells. Tie each endpoint to its actual input assumptions and retain the correct units.
  - Note: 

- [ ] **R.CFIDISPLAYUNIT** [Validate] Verify timing and scale on a displayed driver
  - Trigger: Timeline & units + Drivers + Dashboard
  - Check: Trace an active rate or unit assumption from its effective date to the first affected dashboard period. Check the conversion between period and annual measures, including the first partial period, and confirm the displayed units.
  - Note: 
