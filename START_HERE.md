# SunPocket • Run the fixed demo

Extract the entire ZIP into a short local folder such as C:\SunPocket. Keep the folders together, including .aws-sam. Double-click Start-SunPocket.cmd on Windows. If the browser does not open, visit http://127.0.0.1:8787/ while the terminal is running. Press Ctrl+C to stop it.

- **Python 3.12 or newer** runs the SAM-built package and prints AWS Lambda Powertools metrics in the terminal. No pip install, credentials, Docker or cloud account is needed for this packaged demo. The equivalent terminal command from this folder is `python -I scripts/demo.py`. If the port is busy, add `--port 8890`.
- **Node 22 or newer** is the fallback when Python is missing. To select it explicitly run `node scripts/browser-demo.mjs`. The Python planner runs inside the browser using Pyodide. This mode has no server metrics. Opening index.html directly will not load the worker.
- The launcher only serves local files on this computer. It does not push to GitHub, upload data or provision AWS resources.

## Try the fix

1. Use Reset demo. The nearest bench has 0 clear minutes. Neem gives 30, from 09:02 to 09:32.
2. Click Close Neem bench path. The route, time slider and map move to Library at 09:08. Click Reopen to reverse it.
3. Close Gate walk under Change the courtyard. No route remains. Undo changes or reset.
4. On a phone, use Edit visit. End sitting by excludes the return walk.

See docs/demo-script.md for a recording plan, docs/submission.md for the draft writeup and docs/validation.md for test evidence. Verify individual credits and eligibility before submission.

## Keep the team's Git history

This folder is a source snapshot with local build outputs. It has no Git history. The included fixes.patch is for the original, unmodified repository at 538346e only. The ZIP already has all changes applied. Do not apply both the earlier cleanup patch and this patch.

To transfer changes, use a clean checkout of the original repository, create a working branch and run the commands below from that checkout. Replace the patch path with its actual location. Stop if the check fails. Review the changes before committing with your own account.

```
git switch -c sunpocket-fixes
git apply --check "C:\SunPocket\fixes.patch"
git apply "C:\SunPocket\fixes.patch"
git status --short
```

A source checkout requires rebuilding. With Python 3.14, AWS SAM CLI, Node 22+ and the development requirements installed, run these from the repository root.

```
python -m pip install -r requirements-dev.txt
sam validate --lint -t infra/template.yaml
sam build -t infra/template.yaml
npm --prefix frontend ci
npm --prefix frontend run build
python scripts/build_browser.py
```

The browser build goes to frontend/dist-browser. Only that folder is intended for static hosting. Keep the rest of this archive out of the site's public assets. The original GitHub Pages link stays on its previous version until an authorized maintainer publishes a new build.
