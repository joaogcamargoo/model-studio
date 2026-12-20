# Changelog

All notable changes to Model Studio are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/).

## Unreleased

## 0.8.0 - 2026-12-20

### Added

- **Agent** and **Model and effort** fields in Model setup. They appear in the brief header only when set, and the guide download follows the choice (`CLAUDE.md`, `GEMINI.md` or `AGENTS.md`). **Model and effort** suggests Claude Opus 5.5, maximum effort.
- This changelog.
- A release workflow runs the checks for a new version tag and attaches `ModelStudio.html` to the release.
- The project deletion browser test confirms that reloading the page does not bring back deleted projects.

### Changed

- Guide references name the modeling principle first, such as "One source per assumption, entered once", and keep the page or workbook locator after it for readers who have the CFI material.
- **Cash flow & working capital**, the preset with the short-term cash forecast, now appears under Common FP&A projects.
- **Workbook layout & review** now follows the other setup blocks, so layout conventions are agreed before the schedules are built. Saved briefs keep their order.
- Maestro no longer names a vendor model. It pins the model and effort named in Model setup, or the session's own when none is named. Briefs issued with the earlier sentence still import.
- ★ now also marks 14 integrity checks that a reviewer never waives, such as the three-statement proof, the cash tie to the balance sheet and the enterprise-to-equity bridge. Briefs saved earlier keep the stars written in their file.
- An agent can no longer mark one of those 14 checks N/A. Applying the return reopens the check with the agent's note, and you decide whether to mark it N/A.

### Fixed

- Projects opened from v0.5.0 through v0.7.0 keep their issued instructions across progress saves. You can compare successive updates from the same brief after reopening the project.
- Linked folders now follow the same approval rule as **Compare READ.md** for the 14 starred integrity checks. An N/A request leaves the check open with its note until you approve it in **Checklist**.
- Worked examples now use a fictional company.

## 0.7.0 - 2026-12-19

### Added

- Valuation approaches with selectable methods that reuse the DCF and LBO schedules.
- A football field chart to compare supported value ranges, with warnings for incomplete comparisons.
- Optional Maestro mode, which assigns one specialist per block and starts each block only after its inputs are verified.

### Changed

- The independent review handoff is part of the exported instructions instead of separate controls.

## 0.6.0 - 2026-12-19

### Added

- Ten FP&A models and projects, from budgeting and forecasting to zero-based budgeting, pricing, capacity and tool automation.
- Warnings for disconnected inputs, and forecast handoffs on the canvas and in the brief when forecasts feed other blocks.

### Changed

- Changing presets keeps the blocks they share.

## 0.5.1 - 2026-12-18

### Changed

- Checks that depend on missing or conflicting evidence stay open until the user clarifies it. Progress saved in 0.5.0 briefs is kept.

## 0.5.0 - 2026-12-18

### Added

- A separate prompt and checklist for an independent reviewer of model inputs and outputs, with guidance on checking formatting, source figures and formulas.

## 0.4.1 - 2026-12-17

### Fixed

- The output folder uses the same system dialog as the workspace folder, keeps workbook file names and flags destinations that expose only a folder name.

## 0.4.0 - 2026-12-17

### Added

- Forecast estimates are kept separate from missing evidence.
- Unresolved tasks are grouped by reason, and returns from earlier briefs are preserved.

## 0.3.0 - 2026-12-17

### Added

- Project IDs and export revisions for tracked briefs.
- Public disclosure and internal record evidence settings.
- Citation checks for Excel workbook evidence, and an output folder picker.

## 0.2.0 - 2026-12-17

### Added

- A 25-block DCF covering the three statements, PP&E, debt, equity, taxes, scenarios and workbook layout.
- Briefs require every assumption in a visible, editable input and a one-at-a-time test of each assumption on a copy.
- Returned briefs can be imported with their progress, evidence and notes.

## 0.1.2 - 2026-12-16

### Added

- Deselect a model while keeping the blocks it shares with other selections.

### Changed

- Templates list only the designs you saved or imported.

## 0.1.1 - 2026-12-16

### Added

- A guide to running Model Studio as a Claude artifact and installing it as a desktop app.

### Changed

- Models are grouped under FP&A and Valuation, and the three CFI workbook examples moved to Templates.

## 0.1.0 - 2026-12-16

### Added

- A single offline HTML file to plan a financial model on a canvas and export a `READ.md` brief with tasks, dependencies and checks.
- Presets for budgeting, rolling forecasts, DCF, LBO, credit analysis and more.
- Checks that appear and disappear with the selected blocks and settings, plus data sources, design references and reusable templates.
- Installation, first-project and Portuguese guides.
