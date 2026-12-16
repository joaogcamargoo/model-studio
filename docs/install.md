# Install Model Studio

[Home](../README.md) · [How to use](how-to-use.md) · [Português](pt-BR.md)

## Download one file

1. Open the [latest release](https://github.com/joaogcamargoo/model-studio/releases/latest). Under **Assets**, download [ModelStudio.html](https://github.com/joaogcamargoo/model-studio/releases/latest/download/ModelStudio.html).
2. Move the file to a folder where you plan to keep it. For example, create a Model Studio folder in Documents.
3. Double-click the file, or right-click and choose **Open With** and a desktop browser. The browser should show **Model Studio** with a blank canvas or your last saved project.
4. Select **Three-statement model**. If the picker shows the income statement, cash flow statement and balance sheet, the app is ready. Follow the [first-project walkthrough](how-to-use.md).

The app runs locally. You can disconnect from the internet after downloading it. The optional links to external reading material require internet access. You do not need Node.js, Excel, Claude or a browser extension to create briefs.

## Download everything

On the [repository page](https://github.com/joaogcamargoo/model-studio), choose **Code → Download ZIP**. Extract the ZIP, open the extracted folder and double-click `ModelStudio.html`. The folder also contains the [templates](../Templates), [example briefs](../Examples) and the searchable design check catalog. You can use the app without building it.

For development, see [build and test instructions](../CONTRIBUTING.md#build-and-test).

## Install as a Claude artifact

You can also run Model Studio inside Claude and install it as a desktop app. The installed app saves projects straight to a folder on your computer, with no browser folder picker. You need a Claude account and the Claude desktop app.

1. Download [ModelStudio.html](https://github.com/joaogcamargoo/model-studio/releases/latest/download/ModelStudio.html) from the latest release.
2. In a Claude chat, attach `ModelStudio.html` and ask: *Publish this file as an artifact without changing it, and declare the desktop and downloads capabilities.* Claude replies with a link to the artifact. A new artifact is private to you until you share it.
3. Open the artifact in the Claude desktop app. In the artifact’s menu, choose **Install as app** and confirm. Model Studio opens in its own window with its own icon. Inside the artifact, **Link Projects folder** also shows **Install as app** when this computer can install it, or **Open app** once it is installed.
4. In the installed app, choose **Link Projects folder**. The folder field suggests `~/Documents/Model Studio`. Keep it or type another path, then choose **Link folder**. Model Studio offers to create the folder and a `Projects` subfolder if they are missing.
5. Claude asks whether to give the app full access. Model Studio uses it to read and write the linked folder. The dialog warns that full access lets the app run programs and change files on your computer, so review it before you choose **Allow**.

The desktop capability installs the app, and the downloads capability lets exports such as **Download READ.md** work inside Claude. The installed app runs the same HTML. It still does not call an AI service.

### Storage in the Claude app

- **Installed app:** each project is saved to `Projects/<project-id>/READ.md` inside the linked folder, as with **Saved to disk**. Link the folder again each time you reopen the app.
- **Artifact page in a browser or chat:** projects save inside the page, and folder linking is unavailable. Use **Agent brief → Download READ.md** to keep a copy.
- **New versions:** to update, ask Claude to publish the newer `ModelStudio.html` to the same artifact and include its link. Back up first, as described in [Update or move to another computer](#update-or-move-to-another-computer). Claude asks for full access again after a new version loads.

## Storage and backups

- **Saved in browser** means the project is in the current browser’s storage. Opening another copy, moving the HTML file, changing browser profiles or clearing browser data can make previous projects unavailable.
- **Session only** means local storage is unavailable. Download your brief before leaving the page.
- **Saved to disk** means you have explicitly linked a supported folder. Changes are saved to `Projects/<project-id>/READ.md`. Reconnect the folder after reopening the app.
- **Workspace folder** under **Data sources** tells a future agent where to look for inputs. This setting does not enable disk saving.

To back up a project, use **Agent brief → Download READ.md**. Save each project’s brief in a separate folder. Keep original inputs separately. Export any reusable templates you want to keep as well.

## Update or move to another computer

1. Back up the current project and templates. Keep the old HTML file until you have verified the new copy.
2. Download and open the newer HTML file. If you see your prior project, inspect its checklist and notes.
3. If the project is absent, select **Import project → Choose financial files**, choose the saved `READ.md`, review the project name and keep the option to carry over progress and evidence. Choose **Create project**.
4. Review the agent permissions, output action and file locations before handing the brief to anyone. Copies start in **Planning only**. Newer versions may add checks that match the project.

## Troubleshooting

| Symptom | What to try |
| --- | --- |
| GitHub shows source code | Download the HTML under release **Assets**. Open the downloaded file locally. |
| A text editor opens | Confirm that the filename ends in `.html`, then use **Open With** and choose a browser. |
| A folder picker is unavailable | Try an up-to-date desktop Chromium browser. You can also keep using Markdown downloads and imports. |
| Files do not appear after entering a path | A path is a reference. Choose **Index folder** and save if you want a snapshot of filenames. |
| No **Install as app** in the artifact menu | Open the artifact in the Claude desktop app, not a browser or the mobile app. Ask Claude to declare the desktop capability on the artifact. Your organization may have turned off desktop apps. |
| **Link Projects folder** shows **Local Markdown** | You are on the artifact page, not in the installed app. Choose **Install as app** or **Open app**, then link the folder there. |
| Full access shows a notice with no **Allow** | Claude only grants full access to an artifact written within your own organization. Publish your own copy of the HTML and install that one. |
| Claude asks for full access again | A newer version of the artifact was published. Review the permission and allow it again. |
| A project seems empty | Check the original HTML file and browser profile, or reimport the downloaded project brief. |

Still stuck? [Report a bug](https://github.com/joaogcamargoo/model-studio/issues/new?template=bug.yml) with a fictional example.

[GitHub’s guide to downloading source archives](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives) covers the ZIP option.
