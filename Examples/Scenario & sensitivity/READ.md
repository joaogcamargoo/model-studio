# Scenario & sensitivity

<!-- Model Studio 1 -->
<!-- Selected blocks -->
<!-- Library fpa v3 -->
Model: Scenario & sensitivity
Purpose: Compare base, upside and downside cases and isolate individual assumptions.
Agent calculations: Planning only

## Agent instructions

- Do not calculate, recompute or fill numeric results. Prepare the structure, input requests and test plan. Leave numerical checks open.
- For each selected block, specify source cells, formula logic and acceptance criteria. Treat Build and Validate items as a plan.
- Define the decision and sketch the requested results first. Work backward from each output through the supporting calculations to the required inputs. Request missing evidence without adding unselected blocks. CFI Financial Modeling Guidelines, pp. 9–10.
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

## MScenario · Scenario cases

Inputs: MTime, MDrivers, MInputs
Output: Coherent base, upside and downside cases on one reporting basis.

- [ ] **MScenario.1** ★ [Build] Construct coherent cases
  - Check: Define a base case and documented upside and downside assumptions. Specify correlated changes, timing, operational constraints and the rationale for each macroeconomic or operating shock.
  - Note: 

- [ ] **MScenario.2** ★ [Validate] Compare cases on one basis
  - Check: Use a single selector and the same formulas for all cases. Show each requested output and its change from base. Identify the first threshold breach and verify returning to base restores the original values.
  - Note: 

- [ ] **R.CFITIMECASE** [Validate] Align shock dates
  - Trigger: Timeline & units + Scenario cases
  - Check: Trace the start, duration and recovery of each shock across the same dated intervals. Verify that periods before the shock remain unchanged.
  - Note: 

- [ ] **R.CFIDRVCASE** [Validate] Verify the active case selector
  - Trigger: Drivers + Scenario cases
  - Check: Map each case to a complete set of driver values. Check one changed and one unchanged assumption after switching, then confirm that restoring the base case restores the original values.
  - Note: 

- [ ] **R.CFICASEIN** [Validate] Reconcile the reference case
  - Trigger: Inputs + Scenario cases
  - Check: Tie base values to the dated input sources. Identify authorized scenario overrides and verify that a case change leaves source values intact.
  - Note: 

- [ ] **R.CFISCENARIODATES** [Validate] Rebuild a dated scenario change
  - Trigger: Timeline & units + Inputs + Drivers + Scenario cases
  - Check: Trace one source assumption into the active driver before, during and after a shock. Reconcile any partial-period weighting, verify that the shock is applied once and confirm the stored baseline stays unchanged.
  - Note: 

## MSensitivity · Sensitivity tables

Inputs: MDrivers, MInputs, MScenario
Output: Output ranges, break-even points and the assumptions with the greatest influence.

- [ ] **MSensitivity.1** ★ [Build] Isolate the input effects
  - Check: Choose one output and a supported range for each input. Vary one input at a time while holding the rest fixed. Add a two-input grid only for a decision-relevant interaction.
  - Note: 

- [ ] **MSensitivity.2** ★ [Validate] Check the base cell and bounds
  - Check: The baseline intersection must match the original result. Check direction, units, bounds and decision thresholds. Flag infeasible combinations and report the most influential variables.
  - Note: 

- [ ] **R.CFISTRESSGRID** [Validate] Separate one-input tests from cases
  - Trigger: Scenario cases + Sensitivity tables
  - Check: Match the base values in both views. Explain how a single-input movement differs from the combined effect of the scenario assumptions.
  - Note: 

- [ ] **R.CFIINGRID** [Validate] Validate the tested range
  - Trigger: Inputs + Sensitivity tables
  - Check: Trace the baseline and bounds to the source evidence. Check percentage points versus relative changes and flag unsupported extrapolation outside observed ranges.
  - Note: 

- [ ] **R.CFIDRVGRID** [Validate] Check the sensitivity input links
  - Trigger: Drivers + Sensitivity tables
  - Check: Match each grid axis to the editable driver in its native units. Vary one input at a time, confirm that other drivers stay fixed and restore the active assumptions.
  - Note: 

- [ ] **R.CFICASEINTERACTION** [Validate] Measure the interaction between assumptions
  - Trigger: Drivers + Scenario cases + Sensitivity tables
  - Check: For the same output and baseline, compare the combined case change with the sum of isolated driver changes at the same input levels. Quantify the interaction and trace any remaining gap to changes in timing or other assumptions.
  - Note: 

## MDash · Dashboard

Inputs: MScenario, MSensitivity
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

- [ ] **R.CFICASEVIEW** [Validate] Tie all exhibits to the selected case
  - Trigger: Scenario cases + Dashboard
  - Check: Switch cases and confirm labels, assumptions and reported outputs change together. Verify the displayed baseline after restoring the original selection.
  - Note: 

- [ ] **R.CFIVIEWGRID** [Validate] Verify the range and key drivers
  - Trigger: Sensitivity tables + Dashboard
  - Check: Trace the displayed low, base and high outcomes to valid grid cells. Tie each endpoint to its actual input assumptions and retain the correct units.
  - Note: 

- [ ] **R.CFICASEGRIDVIEW** [Validate] Verify the reported range of outcomes
  - Trigger: Scenario cases + Sensitivity tables + Dashboard
  - Check: Trace the displayed range and selected case to their originating runs. Distinguish a single-input extreme from a joint case and explain any case outside the sensitivity range. Check the displayed result after restoring the base.
  - Note: 

- [ ] **R.CFIDISPLAYUNIT** [Validate] Verify timing and scale on a displayed driver
  - Trigger: Timeline & units + Drivers + Dashboard
  - Check: Trace an active rate or unit assumption from its effective date to the first affected dashboard period. Check the conversion between period and annual measures, including the first partial period, and confirm the displayed units.
  - Note: 
