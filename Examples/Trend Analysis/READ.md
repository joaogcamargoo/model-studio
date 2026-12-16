# Trend Analysis

<!-- Model Studio 1 -->
<!-- Selected blocks -->
<!-- Library fpa v3 -->
Model: Trend analysis
Purpose: Five ratio families, period averages and trend charts.
Agent calculations: Planning only

## Agent instructions

- Do not calculate, recompute or fill numeric results. Prepare the structure, input requests and test plan. Leave numerical checks open.
- For each selected block, specify source cells, formula logic and acceptance criteria. Treat Build and Validate items as a plan.
- Define the decision and sketch the requested results first. Work backward from each output through the supporting calculations to the required inputs. Request missing evidence without adding unselected blocks. CFI Financial Modeling Guidelines, pp. 9–10.
- For a new workbook, stack related schedules vertically on the same sheet with dates across contiguous columns. Use one period frequency per section. Preserve the layout of a supplied template.
- Use one authoritative source per input. Distinguish missing data from zero. Record the source, period and evidence for each completed check in its Note line.

## MProfit · Profitability & returns

Inputs: None
Output: Return measures and margins on a consistent earnings, capital and period basis.

- [ ] **MProfit.1** ★ [Build] Define each return and margin
  - Check: Link the matching earnings and revenue series for gross, EBITDA, EBIT and net margins. Divide net income by the stated equity base for ROE. Use return on assets, net assets or invested capital only when supported by the brief.
  - Note: 

- [ ] **MProfit.2** ★ [Validate] Check denominators and margin movement
  - Check: Label average versus closing balances and keep the same convention across periods. Reconcile the expense ratios to the margin bridge. Flag an unavailable or zero denominator instead of returning an artificial zero.
  - Note: 

- [ ] **MProfit.trend** [Adapt] Preserve the workbook layout
  - Check: Trend Analysis · Profitability rows 8–21. Separate ROE, gross, EBITDA, EBIT and net margins.
  - Note: 

## MUtil · Asset utilization

Inputs: None
Output: Turnover, days measures and the cash conversion cycle.

- [ ] **MUtil.1** ★ [Build] Match activity to balance exposure
  - Check: Relate sales to assets, cash and receivables. Use the positive cost of goods sold for inventory and payables in these templates. Document period days and whether the denominator uses closing or average balances.
  - Note: 

- [ ] **MUtil.2** ★ [Validate] Reconcile the conversion cycle
  - Check: Check receivable days plus inventory days less payable days. Rebuild one days ratio from its turnover using the same time basis. Report the movement in days.
  - Note: 

- [ ] **MUtil.trend** [Adapt] Preserve the workbook layout
  - Check: Trend Analysis · Utilization rows 8–24. Include cash days and the conversion cycle on row 23.
  - Note: 

## MLeverage · Leverage

Inputs: None
Output: Capital structure and debt coverage measures with explicit definitions.

- [ ] **MLeverage.1** ★ [Build] Define interest-bearing debt
  - Check: Separate interest-bearing principal from total liabilities. Divide debt by equity and by matched-period EBITDA. For net leverage, identify the available cash deducted.
  - Note: 

- [ ] **MLeverage.2** ★ [Validate] Explain unusual multiples
  - Check: Tie the debt perimeter to the source. Flag nil or negative earnings and nonpositive equity where multiples lose meaning. Keep book and market measures separate.
  - Note: 

- [ ] **MLeverage.trend** [Adapt] Preserve the workbook layout
  - Check: Trend Analysis · Leverage rows 8–12. Link the debt-to-equity and debt-to-EBITDA series.
  - Note: 

## MLiquidity · Liquidity

Inputs: None
Output: Current and quick ratios with a clear definition of short-term resources.

- [ ] **MLiquidity.1** ★ [Build] Measure current coverage
  - Check: Compare current assets with current liabilities. Under the simple quick ratio definition, remove inventory from the numerator for the quick ratio. Document other restrictions or exclusions before changing that definition.
  - Note: 

- [ ] **MLiquidity.2** ★ [Validate] Test the numerator and timing
  - Check: Check that the difference between current and quick ratios agrees to excluded assets divided by current liabilities. Flag a zero denominator and inconsistent measurement dates.
  - Note: 

- [ ] **MLiquidity.trend** [Adapt] Preserve the workbook layout
  - Check: Trend Analysis · Liquidity is on Leverage rows 33–42. Use rows 38 and 41 for the two coverage series.
  - Note: 

## MGrowth · Growth

Inputs: None
Output: Comparable period growth in revenue, EBITDA, earnings and assets.

- [ ] **MGrowth.1** ★ [Build] Use like-for-like periods
  - Check: For each supplied measure divide the change by the prior comparable period. Leave the first observation without a prior base open. Identify any change in reporting scope, period length or currency.
  - Note: 

- [ ] **MGrowth.2** ★ [Validate] Review exceptional bases
  - Check: Flag a zero, missing or sign-changing base. Show the absolute movement when percentage growth misleads. Check that each comparison references the intended prior period.
  - Note: 

- [ ] **MGrowth.trend** [Adapt] Preserve the workbook layout
  - Check: Trend Analysis · Growth rows 8–18. Keep the initial year blank and the seven comparable changes in D:J.
  - Note: 

## MTrend · Trend charts

Inputs: MProfit, MUtil, MLeverage, MLiquidity, MGrowth
Output: Period series and average reference lines with comparable chart scales.

- [ ] **MTrend.1** ★ [Build] Build the trend and its benchmark
  - Check: For each chosen series show the observations in chronological order and a labeled arithmetic average of valid periods. Link the repeated benchmark to one cell.
  - Note: 

- [ ] **MTrend.2** ★ [Validate] Audit the chart range
  - Check: Check that the first and last available period are plotted. Keep totals and average columns outside the time series. Exclude missing observations from the average, retain true zeroes and label the units.
  - Note: 

- [ ] **MTrend.trend** [Adapt] Preserve the workbook layout
  - Check: Trend Analysis · Use C:J as the period range and K for the valid-observation average. Tie each repeated line to that average.
  - Note: 

- [ ] **R.CFITRENDPROF** [Validate] Tie the profitability trend
  - Trigger: Profitability & returns + Trend charts
  - Check: Reconcile the series for ROE and gross, EBITDA, EBIT and net margins to the chart inputs. Test the first comparable period, last observation and average reference line.
  - Note: 

- [ ] **R.CFITRENDUTIL** [Validate] Tie the utilization trend
  - Trigger: Asset utilization + Trend charts
  - Check: Reconcile the series for turnover, days and the cash conversion cycle to the chart inputs. Test the first comparable period, last observation and average reference line.
  - Note: 

- [ ] **R.CFITRENDLEV** [Validate] Tie the leverage trend
  - Trigger: Leverage + Trend charts
  - Check: Reconcile the series for debt to equity and debt to EBITDA to the chart inputs. Test the first comparable period, last observation and average reference line.
  - Note: 

- [ ] **R.CFITRENDLIQ** [Validate] Tie the liquidity trend
  - Trigger: Liquidity + Trend charts
  - Check: Reconcile the series for current and quick ratios to the chart inputs. Test the first comparable period, last observation and average reference line.
  - Note: 

- [ ] **R.CFITRENDGROW** [Validate] Tie the growth trend
  - Trigger: Growth + Trend charts
  - Check: Reconcile the series for revenue, EBITDA, earnings and total asset growth to the chart inputs. Test the first comparable period, last observation and average reference line.
  - Note: 

- [ ] **R.CFIDUPONTTREND** [Validate] Check the implied return trend
  - Trigger: Profitability & returns + Asset utilization + Leverage + Trend charts
  - Check: For comparable dates, multiply net margin by asset turnover and the equity multiplier where available. Compare the period products with reported ROE. Reconcile the mean of the products separately from the product of the means.
  - Note: 

- [ ] **R.CFIGROWTHMARGINS** [Validate] Explain divergent sales and earnings trends
  - Trigger: Growth + Profitability & returns + Trend charts
  - Check: For periods with comparable nonzero bases, compound sales growth with the relative change in net margin. Match the implied earnings growth to the trend. Use an absolute bridge where margins change sign or the base is zero.
  - Note: 
