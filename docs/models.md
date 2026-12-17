# Models and checks

[Home](../README.md) · [First project](how-to-use.md) · [Contribute](../CONTRIBUTING.md)

Each block serves a specific purpose. Decide what the user needs to see, then work back to supporting outputs, calculations and inputs. A preset selects editable blocks. A task describes work within a block. A check can span blocks.

The library includes 61 reusable financial blocks across 13 models and three example templates. Counts below use the default settings. Each brief contains the selected work, its output and the checks triggered by the selection. Combining **Budgeting** and **Rolling forecast** adds a comparison against the approved plan. Removing the budget block removes that comparison.

## FP&A

| Model | Purpose | Blocks | Triggered checks | Files |
|---|---|---:|---:|---|
| Three-statement model | Link the statements to project profitability, liquidity and solvency. | 3 | 4 | [READ.md](../Examples/Three-statement%20model/READ.md) · [Template](../Templates/Three-statement%20model.modelstudio.json) |
| Budgeting | Allocate annual or multi-year targets and spending by department. | 9 | 25 | [READ.md](../Examples/Budgeting/READ.md) · [Template](../Templates/Budgeting.modelstudio.json) |
| Rolling forecast | Roll actuals forward with new revenue, staffing and pipeline assumptions. | 11 | 33 | [READ.md](../Examples/Rolling%20forecast/READ.md) · [Template](../Templates/Rolling%20forecast.modelstudio.json) |
| Driver-based model | Trace price, churn, conversion and staffing through to financial outputs. | 9 | 26 | [READ.md](../Examples/Driver-based%20model/READ.md) · [Template](../Templates/Driver-based%20model.modelstudio.json) |
| Cash flow & working capital | Track collections, inventory, supplier payments and funding gaps. | 9 | 23 | [READ.md](../Examples/Cash%20flow%20and%20working%20capital/READ.md) · [Template](../Templates/Cash%20flow%20and%20working%20capital.modelstudio.json) |
| Scenario & sensitivity | Compare base, upside and downside cases and isolate individual assumptions. | 6 | 14 | [READ.md](../Examples/Scenario%20%26%20sensitivity/READ.md) · [Template](../Templates/Scenario%20%26%20sensitivity.modelstudio.json) |
| Variance analysis | Explain actual performance against a locked budget or earlier forecast. | 5 | 7 | [READ.md](../Examples/Variance%20analysis/READ.md) · [Template](../Templates/Variance%20analysis.modelstudio.json) |
| Capital budgeting / DCF | Evaluate a project with payback, NPV, IRR and ROI. | 7 | 16 | [READ.md](../Examples/Capital%20budgeting%20and%20DCF/READ.md) · [Template](../Templates/Capital%20budgeting%20and%20DCF.modelstudio.json) |
| Trend Analysis | Five ratio families, period averages and trend charts. | 6 | 7 | [READ.md](../Examples/Trend%20Analysis/READ.md) · [Template](../Templates/Trend%20Analysis.modelstudio.json) |

## Valuation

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

## Combining presets

Choosing another preset adds its blocks to the selection. For example, adding **Budgeting** to the three statements keeps those statements and adds the budget schedules. Overlapping blocks appear once.

Click a checked preset again to remove it. With **Budgeting** and **Rolling forecast** selected, removing **Budgeting** keeps the blocks shared with **Rolling forecast**. Clicking **Budgeting** again restores its missing blocks.

A preset gets a checkmark whenever all its blocks are present, even if you added them separately. **DCF** includes both **Three-statement model** and **Scenario & sensitivity**. With DCF alone selected, clicking the checked **Three-statement model** removes just the statements. Clicking the now partial **DCF** restores them. Clicking the checked **DCF** removes the whole preset.

![Budgeting combined with the three statements on the same canvas](images/budget.png)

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
