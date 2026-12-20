# Contributing to Model Studio

You can help by testing a financial model, suggesting a missing check, improving the guides or changing the code. A short example in plain language is enough to start.

## Help without writing code

- [Suggest a modeling check](https://github.com/joaogcamargoo/model-studio/issues/new?template=model-check.yml) with the blocks and settings involved, what to verify and when the check should disappear.
- [Report a bug](https://github.com/joaogcamargoo/model-studio/issues/new?template=bug.yml) with the steps to reproduce it and the result you expected.
- [Suggest an improvement](https://github.com/joaogcamargoo/model-studio/issues/new?template=feature.yml) to a workflow, template, screen or guide.

For example, here’s how to describe the existing `R.CFICASH` check in the [three-statement brief](Examples/Three-statement%20model/READ.md).

| Question | Example |
| --- | --- |
| When should it appear? | Select **Cash Flow Statement** and **Balance Sheet** in either order. |
| What should it check? | Compare closing cash with the same date’s balance sheet and the next period’s opening cash. A difference could indicate a link shifted by one period. |
| When should it disappear? | Deselect either statement. Removing only **Income Statement** should leave this check in place. |

**Use fictional data only.** Check briefs, screenshots, logs and attachments for private records, credentials and personal file paths. Leave out licensed course materials and proprietary workbooks.

## Submit a pull request

1. Fork [Model Studio](https://github.com/joaogcamargoo/model-studio), clone your fork and create a branch for one change.
2. Edit the relevant guide or source files. For code changes, add a regression test and follow the build steps below.
3. Review the changes, including regenerated files. Commit the intended files and push your branch to your fork.
4. Open a pull request targeting `joaogcamargoo/model-studio` on `main`. Explain the change, link any related issue and describe what you tested. For a guide correction, mention the steps or links you verified.

Contributions are welcome under the project’s [MIT license](LICENSE). Only submit material you have the right to share under those terms.

## Build and test

Use Node.js 24 and npm from the repository root. The build and core tests need no additional packages.

```sh
npm run build
npm test
```

The build regenerates `ModelStudio.html`, `Design reference checks.html`, [Templates](Templates/) and [Examples](Examples/). Make changes in [Source](Source/) so they survive the next build.

For the full suite, install the locked development dependencies and Chromium, then run the build, core tests and browser tests together.

```sh
npm ci --ignore-scripts
npx playwright install chromium
npm run check
```

If you already have a compatible Chromium executable, set `CHROME_PATH` to its full path and skip the browser installation command.

GitHub Actions runs the full suite on pull requests and checks that rebuilding leaves the generated files unchanged. If a build changes these files locally, review the results and include the intended updates in your pull request.

## Publish a release

1. Set the new version in `package.json` (`npm version X.Y.Z --no-git-tag-version`) and move the **Unreleased** entries in [CHANGELOG.md](CHANGELOG.md) under a heading for that version.
2. Merge the change to `main`.
3. On GitHub, open **Releases**, choose **Draft a new release**, type the new tag `vX.Y.Z`, and publish. The title and notes can stay empty. Pushing the tag from git works too.

The release workflow then runs the full suite, attaches `ModelStudio.html`, and fills an empty title and empty notes from the changelog. The download links in the guides always point to the latest release, so a release without that file breaks them: if the workflow fails, fix the cause and run it again from the tag in the **Actions** tab.

## Where to change a rule

| Area | Starting point |
| --- | --- |
| Presets and block selection | [models.js](Source/models.js), [blocks.js](Source/blocks.js) |
| Checks across blocks | [combinations.js](Source/combinations.js), [interactions.js](Source/interactions.js) |
| Data sources and model settings | [source-checks.js](Source/source-checks.js), [setup-checks.js](Source/setup-checks.js), [setup-interactions.js](Source/setup-interactions.js), [setup-combinations.js](Source/setup-combinations.js) |
| Design references | [reference-checks.js](Source/reference-checks.js), [reference-interactions.js](Source/reference-interactions.js) |
| Generating and reopening briefs | [engine.js](Source/engine.js) |

Keep existing task IDs stable. In [Tests](Tests/), verify that a new check appears once with all required conditions, disappears when each requirement is removed individually and leaves unrelated checks intact. Reopen a saved brief to confirm that notes and progress survive. For interface changes, compare the live preview with the downloaded `READ.md`.
