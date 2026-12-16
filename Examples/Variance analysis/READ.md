# Variance analysis

<!-- Model Studio 1 -->
<!-- Selected blocks -->
<!-- Library fpa v3 -->
Model: Variance analysis
Purpose: Explain actual performance against a locked budget or earlier forecast.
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

## MActuals · Actuals & cutoff

Inputs: MTime, MInputs
Output: A dated, reconciled history and a clear boundary between closed and open periods.

- [ ] **MActuals.1** ★ [Build] Identify the last closed period
  - Check: Record the reporting calendar, source version, account mapping and close status. Separate booked actuals, provisional entries and estimates. Flag gaps and duplicates.
  - Note: 

- [ ] **MActuals.2** ★ [Validate] Tie the closed base to its source
  - Check: Match control totals by entity and period. Identify unusual items and record any normalization separately. Keep closed periods fixed when assumptions change.
  - Note: 

- [ ] **R.CFICUTOFF** [Validate] Verify the last closed period
  - Trigger: Timeline & units + Actuals & cutoff
  - Check: Match the close date to the common calendar. Check the last actual and first open period for overlaps, partial months, gaps and changes of fiscal year.
  - Note: 

- [ ] **R.CFIHISTORY** [Validate] Tie imported history to its source
  - Trigger: Inputs + Actuals & cutoff
  - Check: Reconcile closed-period totals to the dated source in the reporting units. Identify duplicate loads, sign conversions and any restated opening balance.
  - Note: 

## MVariance · Variance bridge

Inputs: MTime, MInputs, MActuals
Output: A reconciliation of actual results against the selected budget or prior forecast.

- [ ] **MVariance.1** ★ [Ask] Select the comparison version
  - Check: Choose the approved budget or the dated forecast issued before the comparison period. Document calendar, scope, currency, account mapping and materiality. Preserve the selected baseline.
  - Note: 

- [ ] **MVariance.2** ★ [Build] Explain the performance gap
  - Check: Show actual less comparator by account and owner. Label the effect on profit or cash. Show the percent against a meaningful nonzero base. Split sales by price, volume and mix, and costs by rate, usage and timing as applicable.
  - Note: 

- [ ] **MVariance.3** ★ [Validate] Reconcile to the reported change
  - Check: Check that nonoverlapping effects and identified residuals sum to the reported gap. Match periods to year-to-date totals. Assign an owner, action and review date to each material exception.
  - Note: 

- [ ] **R.CFIVARBASE** [Validate] Check the reported side
  - Trigger: Actuals & cutoff + Variance bridge
  - Check: Reconcile the actual side of the comparison to closed history only. Flag incomplete periods and hold exchange rates and perimeter differences apart.
  - Note: 

- [ ] **R.CFIVARTIME** [Validate] Align comparison windows
  - Trigger: Timeline & units + Variance bridge
  - Check: Match fiscal periods, days elapsed and currency scale on both sides of the variance. Compare like-for-like year-to-date windows and isolate any calendar effect.
  - Note: 

- [ ] **R.CFIVARINPUT** [Validate] Lock the comparison source
  - Trigger: Inputs + Variance bridge
  - Check: Record the dated baseline and reported extract. Tie a source subtotal on each side to the bridge before attributing the variance to business drivers.
  - Note: 

- [ ] **R.CFICLOSEDVAR** [Validate] Prove the year-to-date variance
  - Trigger: Timeline & units + Actuals & cutoff + Variance bridge
  - Check: Aggregate actuals and the selected comparator through the same last closed date. Match their difference to the sum of closed-period variances. Recompute the percentage from totals, flag a zero base and exclude partial periods unless aligned.
  - Note: 

## MDash · Dashboard

Inputs: MVariance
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

- [ ] **R.CFIVARVIEW** [Validate] Tie performance commentary to the bridge
  - Trigger: Variance bridge + Dashboard
  - Check: Check the sign, period and comparator for the largest movements and preserve unexplained residuals.
  - Note: 
