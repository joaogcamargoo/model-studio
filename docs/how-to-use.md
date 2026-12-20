# Your first financial model brief

[Home](../README.md) · [Install](install.md) · [Models and checks](models.md) · [Português](pt-BR.md)

In five minutes you can create a three-statement plan, test which checks belong in it and download the result. No financial files are needed for this walkthrough.

## 1. Start with a blank canvas

Open `ModelStudio.html`. If you already have a project open, choose **New project → Blank canvas**, select **FP&A**, enter a name such as **FY27 operating plan** and select **Create project**. On a fresh install you can use the existing blank canvas and rename it in **Model setup**.

For a preselected plan, use **FP&A model or project** in **New project**. Choose from five core models and five common FP&A projects. Leave **Blank canvas** selected for this walkthrough.

Choose **Three-statement model**. This shortcut selects three blocks in the picker. You can also choose **Models & blocks** and select blocks individually. Click a checked model again to remove it. Clicking a partially selected model adds its missing blocks. Review the preview before choosing **Apply selection**.

**Included** means another selection already supplies the blocks. Click that preset once to keep it independently. For example, select **Three-statement model** alongside **DCF** if you want the three statements to remain when you remove DCF. Use **Keep** to retain an individual block. You can still remove it directly in the selection pane.

## 2. Watch the checks change

Open **Preview READ.md** in the selection pane. Look at **Additional checks** to see what triggered each one. With the default setup you should see nine tasks for the statements plus four additional checks.

If the canvas flags a **Disconnected required input**, choose **Edit inputs** on the warning and restore the missing connection. If the block itself was removed, choose **Choose blocks** and restore it. The brief lists affected links and asks the agent to keep unresolved results open.

![The picker with the selected statements, extra checks and live Markdown preview](images/picker.png)

| With these blocks selected | The brief asks the reviewer to… |
| --- | --- |
| Income Statement + Cash Flow Statement | Trace the same period’s net income into the indirect cash flow statement. |
| Income Statement + Balance Sheet | Reconcile the change in retained earnings. |
| Cash Flow Statement + Balance Sheet | Match closing cash to the balance sheet and the next period’s opening cash. |
| All three | Test the integrated model as a whole, in addition to the three pair checks. |

Deselect **Balance Sheet**. The preview should now show six statement tasks and one extra check. The net income link still applies. Select **Balance Sheet** again to restore the other three checks, then choose **Apply selection**. Closing the picker without applying leaves your previous plan intact.

Open a block on the canvas to inspect its tasks, or switch to **Checklist** to review the work in order. Use the notes to record evidence when you complete a step.

## 3. Describe the workbook

Open **Model setup**. These choices change the instructions in the brief. They can also trigger extra checks, so your totals may change after this step.

| Setting | Example | Meaning |
| --- | --- | --- |
| Starting model | Blank template | Preserve the template and map the missing inputs and formulas. |
| Build in | Excel | Use an Excel-compatible workbook. |
| Period axis | Horizontal | Put dates across columns. Vertical puts dates down rows. |
| Forecast method | Bottom-up | Start with operating drivers such as units and price. Top-down starts with market totals. |
| Build sequence | Top to bottom | Put the summary before supporting schedules. Bottom to top starts with the detail. |
| Agent calculations | Planning only | Describe the work and leave numerical checks open. |
| Agent | Codex | Optional. Names the agent you plan to use. Leave it empty or choose **Any agent** to keep the brief general. |
| Model and effort | Largest model, high effort | Optional. Maestro asks the receiving session to pin and verify this for each specialist. The field suggests Claude Opus 5.5, maximum effort; type anything else. |

**Verify only** asks a reviewer to recalculate checks and report differences. **Calculate and build** allows a separately authorized agent to populate supported results. These options are instructions in a text file. You control access and permissions in the tool doing the work.

**Ask before guessing** applies to builders and reviewers. They check authorized sources first and ask focused questions whenever doubt remains. For example, if the source shows a one-hour break and the model uses two hours, the agent should cite both cells and ask which schedule to use before relying on it. Unrelated work can continue while the affected checks stay open.

For a new workbook, select **Create new model** under **Model output**. Click **Choose folder** and select the destination in your system’s folder dialog. Model Studio keeps any workbook filename you already entered. Click **Save** to include the destination in `READ.md`. Project sync and downloads keep their own settings.

To use a relative path, select **Workspace folder** first, then choose an output folder inside it during the same setup session. Model Studio uses the relative path when the picker supports it. If only a folder name appears, check that the agent can find it in the workspace. If the picker cannot identify an empty folder, enter its location in the field.

To request changes to an existing workbook, choose **Update existing model**, identify the starting workbook, specify the permitted changes and keep a recoverable copy.

### Coordinate specialists with Maestro

1. In **Model setup**, choose **Agent calculations → Calculate and build**. Turn on **One specialist per block** and save.
2. Open **Agent brief → Maestro waterfall**. Each step shows the earliest a specialist could start. A block on **Hold** needs a missing input or a resolved dependency. Check the connection warning and the block's inputs.
3. Download `READ.md` and use **Copy agent prompt**. Give both to one authorized session that supports delegation, code execution and workbook recalculation. The optional `AGENTS.md` contains general guidance. With **Agent → Claude Code** it downloads as `CLAUDE.md`, and with **Gemini CLI** as `GEMINI.md`. Opening the HTML or saving a project never starts an agent.

The receiving session acts as Maestro. It verifies specialist settings, launches independent work in parallel as capacity permits and assigns shared blocks once. Before each specialist starts, it pins and verifies the **Model and effort** from Model setup. If you leave that empty, it uses its own model and effort and records them. It never silently switches to another model or lowers the effort. For example, the Income Statement specialist must finish and the Maestro must verify net income before the Cash Flow specialist starts, even if that specialist needs only the cell address. The Balance Sheet specialist waits for both.

Each specialist returns code and evidence. Only the Maestro integrates the workbook and updates the checklist. It tests each correction and all affected results. After two failed specialist corrections, it attempts a repair itself. It asks for help if the issue persists or if a financial decision is needed. If specialist execution is unavailable, it must obtain your permission before working alone.

The setting starts off. Keeping an imported project's progress can restore it. A clean template, **Planning only** or **Verify only** clears it. The diagram shows the plan. Check the returned evidence for work actually performed.

## 4. Point to evidence and design examples

Under **Evidence scope**, choose **Public disclosures** for published reports or **Internal records** when authorized to use company data. The selection changes the relevant task descriptions across models. **Unspecified** keeps the existing requirements.

Open **Data sources**. For a fictional project, enter `./Finance/FY27` as the workspace folder. Select the source types you need and give each a precise reference. A PDF could use `annual-report.pdf, pages 34–36`. A spreadsheet could use `actuals.xlsx, P&L!B5:M24`. For SQL, Python or CSV, identify the approved view, saved output or file. Keep credentials out of the brief.

Choose **Index folder** and save if you want a snapshot of filenames. Open the folder card on the canvas to inspect the inventory. A typed path alone does not read files or grant access. **Link Projects folder** separately controls where project briefs are saved.

![Canvas showing the workspace folder alongside the three statements](images/canvas.png)

To request source checks, open **Add blocks** and select **Setup & dashboard → Financial data sources**. Review the new checks, then apply the selection. The agent will need access to the actual inputs. Model Studio does not run queries, extract figures from reports or populate the workbook.

To borrow another project’s layout, open **Model setup → Design reference**. Choose a saved project, file or location and select which aspects to follow. Save, then review the checks. Use **Refresh snapshot** after the example changes. **Clear reference** removes the reference-specific checks.

## 5. Export and reuse the plan

- **Agent brief → Download READ.md** saves the current project and its instructions. [Compare a complete three-statement example](../Examples/Three-statement%20model/READ.md).
- **Copy Markdown** copies the text. **Copy agent prompt** gives you a starting message for a separate agent. Review it and the project brief before sharing. The optional `WORKFLOWS.md` and `AGENTS.md` downloads provide broader guidance.
- **Import project → Choose financial files** reopens a saved Model Studio `READ.md`. Review **Carry over progress, evidence and project notes** and choose **Create project**. Check the calculation scope before handing off a copy.
- **Templates → Save as template** keeps a reusable design. To try a [supplied template](../Templates), download its JSON file, choose **Templates → Import template**, then **Use template**. Set new paths, design references and agent permissions for each project.

[Storage and recovery](install.md#storage-and-backups) explains where the app saves your work. [The model catalog](models.md) covers current presets, earlier templates and project deletion.

## Choose valuation methods

Choose **New project → Blank canvas → Valuation**. Select an [approach](models.md#valuation) and check the methods you want. For example, choose **Market approach** and select **Comparable companies (trading comps)**. Leave **Precedent transactions** unchecked to omit its tasks.

To add a second method later, open **Add blocks → Methods** and select it. Choose **Football field comparison** if you want the brief to request a chart of comparable ranges. Check **Preview READ.md** and choose **Apply selection**.

## Ask a second agent to review a model

1. Save the original `READ.md` before the build. Ask the builder to deliver the final model, verification logs, `READ - For Reviewer.md` and `Reviewer Prompt.md` in the authorized output folder or as attachments. The first Markdown file records what the builder claims to have checked. The second tells another agent how to verify the work.
2. Start a fresh conversation with an agent that can open the original inputs and inspect the final model in its native application. Paste the builder’s `Reviewer Prompt.md`. The original `READ.md` includes the quoted review instructions. Preview the paths first and identify the exact model and logs to review.
3. Provide the issued brief, the returned checklist, authorized source files, approved design reference, model and logs. A path does not give an agent access. Remove sensitive information that the reviewer does not need.
4. Read the separate `Independent Review.md`. Look for evidence by task ID, independent calculations, differences, visual checks and missing access. An agent that can read saved numbers alone cannot verify live formulas or recalculation. Keep the original files unchanged.

**Compare READ.md** accepts `READ - For Reviewer.md` as the builder’s returned checklist. **Check workbook** compares saved Excel values locally. Neither control runs a second agent or approves its findings.

### Continue a review across updates

Keep the original brief. After you apply progress, you can compare further updates from the same issued revision, even after reopening the project. A fresh download uses current instructions. When you change the requirements, send the agent the new revision.

For a linked project, a proposed N/A on a starred integrity check stays open. Read the note in **Checklist** and choose **N/A** only if you approve. Model Studio keeps approved check IDs locally for that project and revision. A different browser or cleared storage may require approval again. Reading a linked update leaves the file untouched.

## Review a DCF workbook and its evidence

For a new company valuation, choose **Models & blocks → Valuation → DCF**. To [expand an older DCF](models.md#corporate-dcf), click the partial preset in **Add blocks**. Review the selection and apply it. In **Model setup**, choose **Excel** and **Calculate and build** if the agent may create the workbook. Model Studio generates the instructions. Give the agent the brief, source files and any approved design reference.

1. Ask for the saved workbook and the updated `READ.md`. Every assumption must be editable in a visible, unlocked cell on **Inputs**. Check its units, period, source and default value. Where an override applies, show how to enter it and restore the default. Changing an input must automatically recalculate the dependent formulas on **Model** and results on **Outputs**. Approved templates may use different tab names.
2. The agent must test each assumption individually on a copy. For each test, record the cell address, original and trial values, affected formulas and results before and after the change. Explain any unexpected result. Restore the original value and confirm the baseline and historical figures before the next test.
3. In **Agent brief → Compare READ.md**, choose the returned brief. Review changed tasks before applying their status and notes. A different project ID, an older revision, or edited requirements prevent a merge. You can still import an older untracked brief as a separate project. A brief exported by an earlier version since 0.5.0 still merges. An agent cannot mark a ★ integrity check N/A: applying the return reopens it with the agent's note. If you agree, mark it N/A yourself.
4. Choose **Check workbook** and select the saved `.xlsx` or `.xlsm`. Cite ranges as `'Cash Flow'!C8:D8`. Use `Inputs!C5 = 15%` to compare an exact value. The app checks saved cells locally and flags missing references, blanks, errors and conflicting values. Use Excel to recalculate formulas and verify the method. Your confirmations apply to the current session and file. Reopen tasks with unresolved evidence.

## Suggest a missing check

If you spot a gap, [suggest a check on GitHub](https://github.com/joaogcamargoo/model-studio/issues/new?template=model-check.yml). Name the blocks and settings, what someone should verify and one change that should remove the check. A fictional example is enough.
