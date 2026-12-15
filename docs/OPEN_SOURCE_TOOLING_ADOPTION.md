# Open-source tooling adoption

**Status:** adoption PR / isolated pilots. Tools are integrated around the existing Limitless architecture; a package being installed is not proof that its output is academically correct or ready for production.

## Architecture decision

**Decision: Borrow.** Keep the existing Cloudflare Worker/static-asset deployment, Supabase persistence, Content Engine, Studies registrations, course-owned schemas, learning player, Bookkeys IndexedDB model and question-quality framework. The new tools are local adapters, authoring aids, CI validators or optional static/browser pilots. No second content registry, learner datastore, backend, question renderer or production execution service is introduced.

| Group | Pinned tool(s) | Limitless use | Execution boundary |
|---|---|---|---|
| 1. Workflow quality | actionlint 1.7.12; zizmor 1.33.1 | Lint Actions YAML and audit workflow security | GitHub Actions; zizmor findings are retained as SARIF |
| 2. Web quality | axe-core 4.14.1; Lighthouse CI 0.16.1 | Desktop/mobile accessibility smoke checks and performance budgets for isolated pilots | Playwright in CI; Lighthouse warnings are initially advisory |
| 3. Mathematical verification | Math-Verify 0.8.0; SymPy 1.14.0 | Compare mathematical expressions, symbolic equivalents and numeric answers with explicit absolute tolerance | Local Python authoring/CI; never replaces expert review |
| 4. Document ingestion | Docling 2.159.0; MarkItDown 0.1.10 | Convert locally selected PDFs, Word, PowerPoint, Excel and other documents into reviewable Markdown plus source hash | Local Python process; no upload; Docling heavyweight setup is manual |
| 5. EPUB quality | EPUBCheck 5.4.0; DAISY Ace 1.4.6 | EPUB conformance and accessibility reports for a selected file | Local Node/Java tools; does not scan Bookkeys storage |
| 6. Browser Python | JupyterLite 0.8.8; jupyterlite-pyodide-kernel 0.8.8; Pyodide 314.0.8 | Browser notebook with an explicitly installed Pyodide kernel plus a fixed Monte Carlo lab | Static build artifact and local Web Worker; no server-side code execution |
| 7. Interactive maths | JSXGraph 1.14.4 | Interactive function/tangent/derivative explorer | Static browser component |
| 8. Math animation | Manim Community 0.22.1 | Reproducible mathematical video source (law of large numbers pilot) | Manual heavy rendering; output is an artifact, not auto-published |
| 9. Dataset cleaning | OpenRefine 3.10.0 | Reviewed whitespace-normalisation recipe for local CSV/TSV copies | Local loopback only; external API is internal/unversioned, so pin and regression-test |
| 10. Coding agent platform | OpenHands Agent Canvas 1.54.0 + repository microagent | Run an agent against a clean, isolated snapshot and export a reviewable patch | Local Docker container; no source history, remote, GitHub credentials, production secrets, Docker socket or host home mount |

## Commands

### Workflow security

The PR workflow pins every GitHub Action to its verified full commit SHA, sets `persist-credentials: false` for read-only checkouts, installs actionlint and zizmor from pinned Linux release assets, and verifies SHA-256 before execution. It scans all current workflow files. The zizmor SARIF includes a repository-wide baseline; new-workflow findings are reviewed separately from pre-existing workflows. The zizmor SARIF report is uploaded as an artifact with findings retained for human triage; the initial rollout does not make a pre-existing repository-wide finding silently block unrelated development.

### Web accessibility and performance

Install the isolated browser tooling and run a local HTTP server:

```sh
npm install --prefix tooling/web-quality
npx --prefix tooling/web-quality playwright install chromium
python -m http.server 4173
```

In another shell:

```sh
LIMITLESS_AUDIT_BASE_URL=http://127.0.0.1:4173 node tooling/web-quality/audit-labs.mjs
npx --prefix tooling/web-quality lhci autorun --config=tooling/web-quality/lighthouserc.json
```

axe checks WCAG rule sets at 1365px and 390px viewport widths. Lighthouse uses warning thresholds while baselines are established. Automated reports do not replace manual keyboard, screen-reader, zoom, colour/contrast or real-device review.

### Mathematical answer comparison

```sh
python -m pip install -r tooling/math_verification/requirements.txt
python tooling/math_verification/verify_answer.py --gold '\\frac{1}{3}' --candidate '0.333333' --tolerance 0.000001 --json
```

The tool parses expressions using Math-Verify and only passes parser-produced SymPy objects to symbolic/numeric comparison. Tolerance is absolute and must be chosen from the question's units, rounding convention and answer requirements. Do not use a blanket tolerance for dimensioned quantities. The tool validates an answer pair; it does not verify the derivation, assumptions, distractors, units, scientific claims or ambiguity of the original question.

### Document extraction

```sh
python -m pip install -r tooling/document_ingestion/requirements.txt
python tooling/document_ingestion/convert_document.py --input ./source.pdf --output-dir ./converted --engine docling
python tooling/document_ingestion/convert_document.py --input ./slides.pptx --output-dir ./converted --engine markitdown
```

A Markdown file and JSON provenance manifest (original filename, byte count, SHA-256, engine) are emitted. Existing files are not overwritten unless `--overwrite` is explicit. OCR, layout, equations, tables, diagrams and citations still need source-by-source review. Only approved Markdown is copied into the appropriate existing course source folder and then passed through the existing Content Engine.

MarkItDown is installed with local document-format extras only; cloud/Azure and plugin extras are intentionally excluded. Docling model weights and their associated model licences are separate from the Python package licence and must be reviewed before redistribution.

### EPUB validation

```sh
node tools/typing-next-source/scripts/validate-epub.mjs ./book.epub --epubcheck-jar ./epubcheck.jar --reports ./epub-reports
```

The official EPUBCheck 5.4.0 distribution and Ace 1.4.6 CLI are invoked on the exact file path. Both produce reports. DAISY Ace is invoked through its `ace-puppeteer` entry point rather than the default Electron entry point. Its Puppeteer runner explicitly supplies `--no-sandbox` for the headless browser; the local validator does not require Electron or alter Bookkeys reader settings. Keep a copy of the source EPUB and manually review all automated findings; no importer, IndexedDB store, reading position, annotation or account record is changed.

### JupyterLite

```sh
python -m pip install -r tooling/labs/jupyterlite/requirements.txt
python -c "from importlib.metadata import version; assert version('jupyterlite-pyodide-kernel') == '0.8.8'"
jupyter lite build --lite-dir tooling/labs/jupyterlite --contents notebooks --output-dir ./jupyterlite-build
jupyter lite check --lite-dir tooling/labs/jupyterlite --output-dir ./jupyterlite-build
```

CI builds this as an artifact only, and pins the Pyodide kernel explicitly (JupyterLite Core itself does not provide a Python kernel). It is not copied into Cloudflare production assets until its download size, browser compatibility, caching, security headers, offline behaviour and first-use flow are reviewed.

### Pyodide and JSXGraph

Serve the repository root locally and open:

- `/tooling/labs/pyodide/index.html` — a bounded Monte Carlo simulation running in a Web Worker; the source code is fixed and the learner can change only the trial count.
- `/tooling/labs/jsxgraph/index.html` — move the contact point along (f(x)=x^2/2), with a live tangent and slope.

The Pyodide runtime is loaded only after the learner selects **Run experiment**. The module worker is not created at page load, and the desktop/mobile Playwright test explicitly verifies zero Pyodide runtime requests before that action, then verifies that the experiment completes after the request. Lighthouse measured an initial Pyodide-route transfer of 5,960 bytes after this change, compared with 6,252,724 bytes before lazy loading (about 99.9% less initial transfer). The audit budgets warn below 0.90 performance or above 500,000 total transferred bytes; the current isolated-route reports passed.

These are isolated demonstration labs. They are not yet embedded in a course or wired to learner progress. Do not send Supabase credentials or arbitrary user code to a Worker.

### Manim

Install system dependencies (Cairo, Pango and FFmpeg) and run:

```sh
python -m pip install -r tooling/labs/manim/requirements.txt
manim -ql --fps 15 --format mp4 tooling/labs/manim/scenes/law_of_large_numbers.py LawOfLargeNumbers
```

The manual workflow installs Docling from `requirements-docling.txt`, renders Manim from its pinned requirements, and preserves the animation as an artifact. Review the math, labels, pacing and export before publishing video.

### OpenRefine

Install and run OpenRefine 3.10.0 locally. Import a copy of the data, inspect `tooling/openrefine/operations.json`, then apply it:

```sh
python tooling/openrefine/apply_operations.py --project-id YOUR_LOCAL_PROJECT_ID
```

The sample only normalises whitespace in a `title` column. It does not merge rows or delete data. The API is documented by OpenRefine as internal and unversioned; revalidate the helper after upgrades. The wrapper blocks non-loopback hosts and obtains the required CSRF token. Never apply it to canonical files without a backup and diff.

### OpenHands Agent Canvas

The launchers disable Agent Canvas telemetry, keep the embedded session-key opt-in paired with a loopback-only host binding, drop all Linux capabilities and set `no-new-privileges`. They mount only the named state volume and the credential-free snapshot root. Agent Canvas requires its UID 10001 to write to the `/projects` mount root and the project snapshot; the Linux launcher grants this using ACLs on only the disposable session root and snapshot. The opt-in is intentionally not safe to pair with a LAN/public bind or proxy. The PowerShell launcher performs an explicit UID-level bind-mount write preflight and fails with guidance rather than silently widening Windows host permissions.

The heavyweight owner-only validation jobs start the pinned Agent Canvas container without any model-provider or repository credentials, verify the `/canvas` route, check the loopback bind and Docker hardening flags, confirm only the state and `/projects` mounts exist, and verify UID 10001 can create a probe in the `/projects` mount root and write inside the disposable snapshot. This validates container startup and the mount boundary, not a complete model-backed coding session.


The optional local runtime is started from a clean checkout:

- Windows PowerShell: `tooling/openhands/start-openhands.ps1`
- macOS/Linux: `bash tooling/openhands/start-openhands.sh`

It starts the official pinned `ghcr.io/openhands/agent-canvas:1.54.0` Docker image on loopback port 8000. Before launch, the snapshot helper checks for a clean source tree, refuses common tracked secret-bearing filenames, exports only the committed HEAD snapshot and creates a fresh one-commit repository with no remote. Only that session's project folder is mounted. The container drops Linux capabilities, has no Docker socket and receives no host home-directory or GitHub/Cloudflare/Supabase credentials. Configure a model provider inside Agent Canvas; its settings persist in a separate named Docker volume.

Ask the agent to commit its changes locally, then export a patch with `tooling/openhands/export_patch.py`. Apply that patch only in a normal host feature branch after inspecting it and running the relevant tests. The sandbox has no push destination or PR permission. The repository microagent at `.openhands/microagents/repo.md` supplies the project-specific engineering and data-protection rules.

The filename screen is conservative but cannot prove that embedded secrets are absent. Do not upload private documents, books, customer data or credentials to Agent Canvas. Network access remains available for model APIs and package downloads, so treat all agent output as untrusted and review the diff.

## Verified integration state — 2026-12-15

The ten-tool implementation passed its exact-head automated checks in [Open-source tooling validation run #49495965212](https://github.com/guiltythreee/Limitless/actions/runs/49495965212). actionlint/zizmor, Math-Verify/SymPy, MarkItDown conversion, OpenRefine and OpenHands workspace tests, EPUBCheck/Ace synthetic-fixture checks, JupyterLite build, Pyodide/JSXGraph Playwright interactions, desktop/mobile axe-core scans and Lighthouse CI all passed. axe reported zero violations across both browser pilots and both viewports. The Content Processing Engine, Bookkeys TypeScript Migration and Site navigation contract checks also passed on that implementation head.

The first Pyodide browser run exposed that Pyodide 314.0.8 requires a module Web Worker. The implementation now imports the runtime from the pinned `pyodide.mjs` module in a worker created with `type: "module"`; the subsequent desktop/mobile interaction checks passed.

The Docling import and Manim MP4 render remain deliberate manual `workflow_dispatch` checks; they were not run in the PR validation workflow. The PR remains draft pending that manual check and visual review. The new labs, JupyterLite bundle and Manim output are not published to Cloudflare by this PR.

See [the detailed verification and safety handoff](OPEN_SOURCE_TOOLING_HANDOFF_2026-12-15.md). The PR does not change learner data, Bookkeys storage, Supabase or production progress.

## Transitive licence review

The first web-quality lockfile contained `lighthouse@13.6.0` through `@lhci/cli@0.16.1`. Its dependency chain included `@sentry/node` → `@sentry/bundler-plugins` → `sentry@0.50.0`, whose package metadata declares `FSL-1.1-Apache-2.0`. To avoid adding that separately restricted licence to the toolchain, the existing Lighthouse CI integration now overrides only the Lighthouse minor version to `13.7.0`. The pinned Lighthouse 13.7.0 release is Apache-2.0, requires Node.js 22.19 or newer, and removes the `@sentry/node` dependency. Exact-head run [#49517133343](https://github.com/guiltythreee/Limitless/actions/runs/49517133343) passed the browser-quality job. Its generated lockfile resolves Lighthouse 13.7.0, contains no Sentry packages, and has no declared FSL, SSPL, GPL, AGPL or BUSL package licences. The lock remains an artifact rather than a committed file, so the `zizmor/adhoc-packages` note remains until `npm ci` is adopted.

## Current validation caveat

The web-quality workflow's direct package versions are exact-pinned. zizmor emits one `zizmor/adhoc-packages` note for this workflow because transitive npm dependencies are not yet enforced from a committed `package-lock.json` with `npm ci`; the generated lockfile remains a CI artifact. The SARIF also reports pre-existing findings in other repository workflows. Treat fully reproducible transitive dependency installation as incomplete until the lockfile is committed and `npm ci` passes.

## CI and review model

- PR validation: actionlint, zizmor SARIF, mathematical verifier tests, local MarkItDown conversion smoke, OpenRefine recipe tests, isolated OpenHands workspace/patch-export tests, EPUBCheck/Ace against a synthetic EPUB, desktop/mobile axe checks, Lighthouse warnings and JupyterLite static build.
- Manual heavyweight validation: GitHub `workflow_dispatch`, or the exact PR-body opt-in marker `<!-- limitless-run-heavy-tools: true -->` on an owner-authored, same-repository PR. The marker gates only this read-only Docling import and Manim render job; it does not grant write permissions or alter files.
- Not automated against production: applying OpenRefine recipes to user datasets, importing private books, course answer-key rewrites, installing an OpenHands runner, or deploying the notebook bundle.
- The first adoption PR intentionally stays a draft for human review because it adds workflow infrastructure and new static browser pilots. It does not opt into automatic merge. Use the PR-body marker above plus a normal branch push to opt into the heavyweight CI job when `workflow_dispatch` is unavailable.

## Licences and attribution

Pinned upstream projects declare the following licences in their release metadata/source: actionlint MIT; zizmor MIT; axe-core MPL-2.0; Lighthouse CI Apache-2.0; Math-Verify Apache-2.0; SymPy BSD-3-Clause; Docling MIT; MarkItDown MIT; EPUBCheck BSD-3-Clause; Ace MIT; JupyterLite BSD-3-Clause; Pyodide MPL-2.0; JSXGraph dual MIT/LGPL-3.0-or-later; Manim Community MIT; OpenRefine BSD-3-Clause. Review upstream notices and transitive/model licences when producing a distributable bundle. The OpenHands project guidance is a configuration file, not copied OpenHands implementation code.
