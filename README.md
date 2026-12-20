# Model Studio

Plan a financial model on a visual canvas. Choose the statements, schedules and analyses you need, then export a `READ.md` brief with the tasks, dependencies and checks for that combination.

**[Download ModelStudio.html](https://github.com/joaogcamargoo/model-studio/releases/latest/download/ModelStudio.html)** · [Installation](docs/install.md) · [First project](docs/how-to-use.md) · [Guia em português](docs/pt-BR.md) · [Contribute](CONTRIBUTING.md)

Save the HTML file and open it in a desktop browser. It works offline without a server, account, API key or AI subscription.

![Model Studio showing the income statement, cash flow statement and balance sheet linked on the canvas](docs/images/three-statements.png)

## Try it in two minutes

1. On the blank canvas, select **Three-statement model**.
2. Open **Preview READ.md**. With default settings, the three statements give you nine tasks and four extra checks.
3. Deselect **Balance Sheet**. The cash and equity checks that depend on it disappear. The check linking net income to cash flow stays.
4. Select **Balance Sheet** again. Choose **Apply selection**, then **Agent brief → Download READ.md**.

[Read the finished example](Examples/Three-statement%20model/READ.md) or [browse the models and project templates](docs/models.md).

## What you can do

- Start with a blank canvas, one of eleven FP&A models and projects, or one of four [valuation approaches](docs/models.md#valuation). Choose the methods to include and optionally compare their ranges in a football field chart. Both catalogs share the same DCF.
- Specify the starting workbook, target platform, period axis, forecast method and build sequence.
- [Assign one specialist per block](docs/how-to-use.md#coordinate-specialists-with-maestro) in a compatible agent session. Preview the order in **Agent brief → Maestro waterfall**.
- Identify source documents and datasets, or use a separate project as a design reference.
- See why a check appears, track evidence, and save a reusable template.

Model Studio writes the plan. A person or a separately authorized agent carries out the spreadsheet work. The app itself does not calculate a valuation, run SQL or Python, call an AI service, or produce an Excel workbook.

## What the files are for

| File | Use |
| --- | --- |
| [ModelStudio.html](ModelStudio.html) | Open this single file locally to use the app. |
| [Examples](Examples) | Inspect generated `READ.md` briefs before starting. |
| [Templates](Templates) | Import a reusable model design in JSON format. |
| [Design reference checks.html](Design%20reference%20checks.html) | Download and open this separate, searchable catalog to explore design-reference rules. |
| [CHANGELOG.md](CHANGELOG.md) | See what changed in each release. |
| [Source](Source) and [Tests](Tests) | Build the app or test a proposed change. |

## Privacy and backups

Normal browser use saves projects locally. Back up your work with **Agent brief → Download READ.md** before moving or replacing the app. Folder linking is optional and separate from typing a workspace path. Review exported files for names, paths, notes and other confidential information before sharing them. [See storage and recovery](docs/install.md#storage-and-backups).

## Contribute

**What check would you add?** [Suggest a check](https://github.com/joaogcamargoo/model-studio/issues/new?template=model-check.yml) with the blocks and settings that should trigger it and one change that should make it disappear. No code required.

[Report a bug](https://github.com/joaogcamargoo/model-studio/issues/new?template=bug.yml) · [Suggest an improvement](https://github.com/joaogcamargoo/model-studio/issues/new?template=feature.yml) · [Send a pull request](CONTRIBUTING.md)

## License and acknowledgments

Released under the [MIT License](LICENSE). Model Studio is an independent project. The modeling workflows reference published guidance, including Corporate Finance Institute’s *Financial Modeling Guidelines*. The original course PDFs and workbooks are not distributed with this project. See [sources and scope](docs/models.md#sources-and-scope).
