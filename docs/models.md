# Models and checks

[Home](../README.md) · [First project](how-to-use.md) · [Contribute](../CONTRIBUTING.md)

Each block serves a specific purpose. Decide what the user needs to see, then work back to supporting outputs, calculations and inputs. A preset selects editable blocks. A task describes work within a block. A check can span blocks.

The library has 88 reusable financial blocks. The counts below use the default settings. Each brief contains only the selected blocks and the checks triggered by those blocks and settings.

## FP&A

Choose **New project → Blank canvas → FP&A** and use **FP&A model or project** to start with a preset or leave the canvas blank. In an existing project, open **Models & blocks → FP&A**. Use the arrows on smaller screens to switch between core models and projects.

### Core models

| Model | Purpose | Blocks | Triggered checks | Files |
|---|---|---:|---:|---|
| Three-statement model | Link the statements to project profitability, liquidity and solvency. | 3 | 4 | [READ.md](../Examples/Three-statement%20model/READ.md) · [Template](../Templates/Three-statement%20model.modelstudio.json) |
| Budgeting & Forecasting | Compare monthly and quarterly actuals with the approved budget, explain variances and roll the forecast forward. | 15 | 83 | [READ.md](../Examples/Budgeting%20%26%20Forecasting/READ.md) · [Template](../Templates/Budgeting%20%26%20Forecasting.modelstudio.json) |
| Discounted Cash Flow (DCF) | Trace editable assumptions through the three statements, free cash flow, discounted value and equity value across scenarios. | 25 | 162 | [READ.md](../Examples/DCF/READ.md) · [Template](../Templates/DCF.modelstudio.json) |
| Scenario & Sensitivity Analysis | Compare base, upside and downside operating results and isolate the effect of individual drivers. | 10 | 33 | [READ.md](../Examples/Scenario%20%26%20Sensitivity%20Analysis/READ.md) · [Template](../Templates/Scenario%20%26%20Sensitivity%20Analysis.modelstudio.json) |
| Zero-Based Budgeting (ZBB) | Justify each expense from business needs, rank spending requests and phase only approved funding. | 7 | 15 | [READ.md](../Examples/Zero-Based%20Budgeting%20%28ZBB%29/READ.md) · [Template](../Templates/Zero-Based%20Budgeting%20%28ZBB%29.modelstudio.json) |

### Common FP&A projects

| Model | Purpose | Blocks | Triggered checks | Files |
|---|---|---:|---:|---|
| Annual Operating Plan (AOP) | Roll departmental budgets into a fiscal-year operating plan and reconcile it to company targets. | 11 | 40 | [READ.md](../Examples/Annual%20Operating%20Plan%20%28AOP%29/READ.md) · [Template](../Templates/Annual%20Operating%20Plan%20%28AOP%29.modelstudio.json) |
| Pricing & Margin Optimization | Compare price options using unit economics, cost of goods sold and margin by customer or segment. | 10 | 33 | [READ.md](../Examples/Pricing%20%26%20Margin%20Optimization/READ.md) · [Template](../Templates/Pricing%20%26%20Margin%20Optimization.modelstudio.json) |
| Headcount & Capacity Planning | Connect hiring dates, pay and benefits to the productivity ramp, demand and available capacity. | 7 | 17 | [READ.md](../Examples/Headcount%20%26%20Capacity%20Planning/READ.md) · [Template](../Templates/Headcount%20%26%20Capacity%20Planning.modelstudio.json) |
| Capital Allocation & ROI Analysis | Compare CapEx, launch or expansion proposals using incremental cash flows, payback, IRR and available capital. | 9 | 30 | [READ.md](../Examples/Capital%20Allocation%20%26%20ROI%20Analysis/READ.md) · [Template](../Templates/Capital%20Allocation%20%26%20ROI%20Analysis.modelstudio.json) |
| FP&A Tool Implementation & Automation | Map spreadsheets to EPM or BI, specify refresh controls and reconcile a parallel reporting run before cutover. | 8 | 20 | [READ.md](../Examples/FP%26A%20Tool%20Implementation%20%26%20Automation/READ.md) · [Template](../Templates/FP%26A%20Tool%20Implementation%20%26%20Automation.modelstudio.json) |
| Cash flow & working capital | Track collections, inventory, supplier payments and funding gaps. | 9 | 23 | [READ.md](../Examples/Cash%20flow%20and%20working%20capital/READ.md) · [Template](../Templates/Cash%20flow%20and%20working%20capital.modelstudio.json) |

DCF uses the same blocks in FP&A and Valuation. For a project or portfolio decision, choose **Capital Allocation & ROI Analysis**. For a short-term or 13-week cash forecast, choose **Cash flow & working capital**. The automation project specifies mapping, refresh tests and a parallel reporting run using offline evidence. It does not connect to vendors, deploy workflows or distribute reports.

### Combining forecasts, statements and valuation

With Budgeting & Forecasting and the three statements selected, the income statement takes the approved actuals, operating budget and rolling forecast as separate inputs. The brief asks for one mapping by account, period, version, currency, units and sign. Closed actuals plus open forecast periods form the outlook. The approved budget stays fixed for comparison. The tie-outs cover the variance bridge, net income, cash and the balance sheet.

With a rolling forecast and free cash flow selected, the forecast also feeds the cash flow bridge. For an enterprise DCF, reconcile after-tax operating profit, noncash charges, cash investment and working capital movements to FCFF. Discount the eligible future flows at WACC. Raw operating cash flow cannot substitute for FCFF.

Canvas links describe work for the agent. The workbook still needs source ranges, version choices, formulas and evidence. If you open an older design without saved preset choices, Model Studio treats its existing blocks as individually selected. It preserves custom links and flags missing required connections for review. Reapply the selection to refresh the checklist.

## Valuation

Choose **New project → Blank canvas → Valuation**. Under **Valuation approach or model**, pick an approach and check the methods you want. Each approach starts with **six blocks and 13 triggered checks** covering the timeline, sources, inputs, drivers, scope and dashboard. No method is preselected. You can save the scope first and choose methods later.

| Approach | Optional methods | Files |
|---|---|---|
| Income approach | DCF, dividend discount (DDM), capitalization of earnings or cash flow, relief from royalty, multi-period excess earnings (MPEEM), economic profit (EVA) | [READ.md](../Examples/Income%20approach/READ.md) · [Template](../Templates/Income%20approach.modelstudio.json) |
| Market approach | Comparable companies, precedent transactions | [READ.md](../Examples/Market%20approach/READ.md) · [Template](../Templates/Market%20approach.modelstudio.json) |
| Asset-based approach | Book value and adjusted NAV, replacement or reproduction cost, liquidation value | [READ.md](../Examples/Asset-based%20approach/READ.md) · [Template](../Templates/Asset-based%20approach.modelstudio.json) |
| Deals & options | LBO, contingent claims and real options | [READ.md](../Examples/Deals%20%26%20options/READ.md) · [Template](../Templates/Deals%20%26%20options.modelstudio.json) |

In an existing project, open **Add blocks → Valuation**. Select another approach to combine it with the first, then use **Methods** to change the selection. DCF and LBO reuse their full sets of blocks. Removing an approach leaves independently selected methods in place. Uncheck a method to remove it.

**Football field comparison** is optional. Select it to request a range chart in the brief. The canvas and `READ.md` flag comparisons with fewer than two linked results. A broken input link or a missing step in the DCF or LBO calculation excludes that result from the count. The agent must check that the ranges refer to the same subject, date, units and ownership basis before comparing them.

For background on the comparison, see [CFI’s valuation methods guide](https://corporatefinanceinstitute.com/resources/valuation/valuation-methods/). Method references include [CFA Institute on discounted dividends](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/discounted-dividend-valuation), [IVS 210 on intangible assets](https://ivsc.org/wp-content/uploads/2024/01/IVS-effective-31-January-2025.pdf#page=81) and NYU Stern’s notes on [economic value added](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/eva.html) and [real options](https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/realopt.pdf).

### Standalone models

For a ready-made selection, choose one of the four shortcuts below. On narrow screens, use the arrow above the Valuation presets to reach **Standalone models**.

| Model | Purpose | Blocks | Triggered checks | Files |
|---|---|---:|---:|---|
| DCF | Trace editable assumptions through the three statements, free cash flow, discounted value and equity value across scenarios. | 25 | 162 | [READ.md](../Examples/DCF/READ.md) · [Template](../Templates/DCF.modelstudio.json) |
| LBO | Model buyout funding, debt repayment, exit and sponsor returns. | 17 | 69 | [READ.md](../Examples/LBO/READ.md) · [Template](../Templates/LBO.modelstudio.json) |
| Credit analysis | Review borrower liquidity, leverage, debt service and downside headroom. | 15 | 55 | [READ.md](../Examples/Credit%20analysis/READ.md) · [Template](../Templates/Credit%20analysis.modelstudio.json) |
| M&A | Combine buyer and target and check EPS accretion or dilution. | 11 | 31 | [READ.md](../Examples/M%26A/READ.md) · [Template](../Templates/M%26A.modelstudio.json) |

### Corporate DCF

The default [DCF brief](../Examples/DCF/READ.md) has **231 tasks, including 162 triggered checks**. The 25 blocks include financial data sources, the three statements, PP&E and depreciation, debt and interest, equity, taxes, scenario cases and workbook layout. The **Calculation trail** shows what a reviewer should be able to follow in each block. Settings and source choices can change the totals.

Opening an older DCF keeps its original blocks. To expand it, open **Add blocks → Valuation** and click **DCF** once if it shows a partial count such as **17/25**. Review **Preview READ.md**, then choose **Apply selection**. A checkmark means all 25 blocks are already selected.

## Optional template files

**Your templates** lists only designs you save or import. To use one of the examples below, download its JSON file and choose **Templates → Import template**. Select **Use template** to start a new project.

| Model | Purpose | Blocks | Triggered checks | Files |
|---|---|---:|---:|---|
| Intro workbook | The three statements with drivers, operating and financing schedules, and charts. | 16 | 70 | [READ.md](../Examples/Intro%20to%203-Statement%20Modeling/READ.md) · [Template](../Templates/Intro%20to%203-Statement%20Modeling.modelstudio.json) |
| Cash flow & DCF | The 13 building blocks in Figure 06 of the CFI guide. | 13 | 42 | [READ.md](../Examples/CFI%20Figure%2006%20-%20Cash%20flow%20and%20DCF/READ.md) · [Template](../Templates/CFI%20Figure%2006%20-%20Cash%20flow%20and%20DCF.modelstudio.json) |
| Small retailer | Linked statements, capital returns, operating ratios and two DuPont views. | 12 | 29 | [READ.md](../Examples/Small%20Retailer%20Financial%20Analysis/READ.md) · [Template](../Templates/Small%20Retailer%20Financial%20Analysis.modelstudio.json) |

Each statement has three tasks. Selecting a pair adds its link check for net income, retained earnings or cash. Selecting all three also adds a test of the entire flow. Deselecting a block removes the checks that require it. These checks translate the guide and workbook examples into project instructions. The task counts are Model Studio design choices.

### Earlier FP&A templates

Saved projects keep their blocks, notes and progress. Use the following files to start a new project with an earlier selection. For example, importing the older six-block scenario design keeps its original scope until you select **Scenario & Sensitivity Analysis**.

| Model | Purpose | Blocks | Triggered checks | Files |
|---|---|---:|---:|---|
| Budgeting | Allocate annual or multi-year targets and spending by department. | 9 | 25 | [READ.md](../Examples/Budgeting/READ.md) · [Template](../Templates/Budgeting.modelstudio.json) |
| Rolling forecast | Roll actuals forward with new revenue, staffing and pipeline assumptions. | 11 | 33 | [READ.md](../Examples/Rolling%20forecast/READ.md) · [Template](../Templates/Rolling%20forecast.modelstudio.json) |
| Driver-based model | Trace price, churn, conversion and staffing through to financial outputs. | 9 | 26 | [READ.md](../Examples/Driver-based%20model/READ.md) · [Template](../Templates/Driver-based%20model.modelstudio.json) |
| Scenario & sensitivity | Compare base, upside and downside cases and isolate individual assumptions. | 6 | 14 | [READ.md](../Examples/Scenario%20%26%20sensitivity/READ.md) · [Template](../Templates/Scenario%20%26%20sensitivity.modelstudio.json) |
| Variance analysis | Explain actual performance against a locked budget or earlier forecast. | 5 | 7 | [READ.md](../Examples/Variance%20analysis/READ.md) · [Template](../Templates/Variance%20analysis.modelstudio.json) |
| Capital budgeting / DCF | Evaluate a project with payback, NPV, IRR and ROI. | 7 | 16 | [READ.md](../Examples/Capital%20budgeting%20and%20DCF/READ.md) · [Template](../Templates/Capital%20budgeting%20and%20DCF.modelstudio.json) |
| Trend Analysis | Five ratio families, period averages and trend charts. | 6 | 7 | [READ.md](../Examples/Trend%20Analysis/READ.md) · [Template](../Templates/Trend%20Analysis.modelstudio.json) |

## Combining presets

Choose **Budgeting & Forecasting** and **Annual Operating Plan (AOP)** together. The two share a single operating budget. Click the checked AOP again to remove its consolidation block and checks. The budget and rolling forecast remain. Selecting AOP again restores its missing blocks.

**Included** means all the blocks are present through other selections. For example, after choosing **DCF**, click **Three-statement model** once to keep it independently. It now shows a checkmark. Removing DCF leaves all three statements and their shared checks in place. Use **Keep** to retain an individual block when removing a preset. Clicking a partially selected preset restores its missing blocks.

## Financial sources and delivery

The canvas shows a folder when you set a workspace, add a source or reference location, link a Projects folder or index files. Click the folder to review paths and expand the indexed file tree. **Index folder** adds filenames to the project inventory after you save. The list is a snapshot. Entering a path alone does not read files. On a populated canvas, drag the folder by its header to reposition it.

Open **Data sources** in the sidebar or **Model setup**. Enter a workspace folder or choose **Use workspace root**. Relative paths start from the agent’s workspace root. The browser may report only a folder name, so include parent folders when needed. **Link Projects folder** controls where Model Studio saves project briefs independently.

Select any combination of PDF reports, spreadsheets, SQL databases, Python outputs and CSV or TSV files. Provide a reference for each source, such as pages, sheet ranges, view names or a notebook output. Use connection aliases and keep credentials out of the brief. The HTML records instructions and indexes filenames and supported workbook tabs. The agent needs access to the underlying data.

To add a checklist, select **Financial data sources** under **Setup & dashboard**. Every other built-in block has a corresponding evidence check. Some combinations add further checks, such as matching the three statements to a single reporting package. Format-specific checks use the selected source types and output action. Removing the block removes these checks and retains the source settings.

Set **Output action** to **Create new model** with a new destination or **Update existing model** with a named starting workbook and an update scope. Only **Calculate and build** allows the agent to change a model. Updates require a recoverable baseline. In the absence of an explicit output action, authorized builds use a separate copy.

## Saving and reuse

- Choosing a design reference can add checks to the current blocks. The trigger under each check lists the relevant design choices, settings and blocks. Shared checks appear once. Clearing the reference removes those checks, and templates exclude the project-specific reference.
- To use another model as a guide, open **Projects** and click the link icon next to the example. Choose what to follow and save. **Model setup → Design reference** also accepts a Model Studio brief, a template, an Excel workbook or a path or URL. Excel provides sheet names only. Give the agent an accessible example for precise formatting.
- The current `READ.md` stores the selected design outline and your instructions. Use **Refresh snapshot** to review changes to the example, or **Clear reference** to remove it. The example’s financial inputs, tasks and permissions stay separate. Deleting the example leaves the saved outline intact.
- To delete a project, open **Projects**, click its trash icon and confirm the name. In a linked folder this removes only `Projects/<project>/READ.md`. Other files and the folder stay in place. Browser copies and linked copies are independent.
- **Templates** keeps source types and the output choice, clears project references and file paths, and resets agent calculations to **Planning only**. Keep the project’s own `READ.md` to retain notes and evidence.
- Use **Import project** in the HTML artifact to reopen its enhanced `READ.md` files. Importing a supplied Excel example suggests a preset and records its source. The builder prepares instructions and leaves the source workbook unchanged.

## Sources and scope

Model Studio is an independent open-source project. Its approach to blocks draws on Corporate Finance Institute’s *Financial Modeling Guidelines (Full Document)*, especially pages 9–10 and Figure 06. The workbook examples refer to *Intro to 3-Statement Modeling*, *Trend Analysis* and *Small Retailer Financial Analysis*. The presets, wording and conditional checks here are Model Studio’s implementation. A contributor can propose changes to them through the [check form](https://github.com/joaogcamargoo/model-studio/issues/new?template=model-check.yml).

The original third-party course documents and spreadsheet files remain with their respective owners. They are outside the scope of this repository and its MIT license. You can try the presets using your own inputs or fictional data.
