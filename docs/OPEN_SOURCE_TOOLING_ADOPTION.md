# Open-source tooling adoption

**Status:** adoption PR / isolated pilots. Tools are integrated around the existing Limitless architecture; a package being installed is not proof that its output is academically correct or ready for production.

## Architecture decision

**Decision: Borrow.** Keep the existing Cloudflare Worker/static-asset deployment, Supabase persistence, Content Engine, Studies registrations, course-owned schemas, learning player, Bookkeys IndexedDB model and question-quality framework. The new tools are local adapters, authoring aids, CI validators or optional static/browser pilots. No second content registry, learner datastore, backend, question renderer or production execution service is introduced.

| Group | Pinned tool(s) | Limitless use | Execution boundary |
|---|---|---|---|
| 1. Workflow quality | actionlint 1.7.12; zizmor 1.33.1 | Lint Actions YAML and audit workflow security | GitHub Actions; zizmor findings are retained as SARIF |
| 2. Web quality | axe-core 4.14.1; Lighthouse CI 0.16.1 | Desktop/mobile accessibility smoke checks and performance budgets for isolated pilots | Playwright in CI; Lighthouse warnings are initially advisory |
| 3. Mathematical verification | Math-Verify 0.8.0; SymPy 1.14.0 | Compare mathematical expressions, symbolic equivalents and numeric answers with explicit absolute tolerance | Local Python authoring/CI; never replaces expert review |
| 4. Document ingestion | Docling 2.159.0; MarkItDown 0.1.10 | Convert locally selected PDFs, Word, PowerPoint, Excel and other documents into reviewable Markdown plus source hash | Local Python process; no upload; synthetic HTML/table extraction passes in heavyweight CI; real PDF/OCR review remains |
| 5. EPUB quality | EPUBCheck 5.4.0; DAISY Ace 1.4.6 | EPUB conformance and accessibility reports for a selected file | Local Node/Java tools; does not scan Bookkeys storage |
| 6. Browser Python | JupyterLite 0.8.8; jupyterlite-pyodide-kernel 0.8.8; Pyodide 314.0.8 | Browser notebook with an explicitly installed Pyodide kernel plus a fixed Monte Carlo lab | Static build artifact and local Web Worker; no server-side code execution |
| 7. Interactive maths | JSXGraph 1.14.4 | Interactive function/tangent/derivative explorer | Static browser component |
| 8. Math animation | Manim Community 0.22.1 | Reproducible mathematical video source (law of large numbers pilot) | Exact-head render passes in heavyweight CI; MP4 is an artifact, not auto-published |
| 9. Dataset cleaning | OpenRefine 3.10.0 | Reviewed whitespace-normalisation recipe for local CSV/TSV copies | Local loopback only; external API is internal/unversioned, so pin and regression-test |
| 10. Coding agent platform | OpenHands Agent Canvas 1.54.0 + repository microagent | Run an agent against a clean, isolated snapshot and export a reviewable patch | Local Docker container; no source history, remote, GitHub credentials, production secrets, Docker socket or host home mount |

## Commands

### Workflow security

The PR workflow pins every GitHub Action to its verified full commit SHA, sets `persist-credentials: false` for read-only checkouts, installs actionlint and zizmor from pinned Linux release assets, and verifies SHA-256 before execution. It scans all current workflow files. The zizmor SARIF includes a repository-wide baseline; new-workflow findings are reviewed separately from pre-existing workflows. The zizmor SARIF report is uploaded as an artifact with findings retained for human triage; the initial rollout does not make a pre-existing repository-wide finding silently block unrelated development.

### Web accessibility and performance

Install the isolated browser tooling and run a local HTTP server:

```sh
npm ci --prefix tooling/web-quality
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

The opt-in heavyweight CI job installs Docling from `requirements-docling.txt`, verifies a structured HTML/table conversion, renders Manim from its pinned requirements, and preserves the MP4 as an artifact. The exact PR-head job passed on 15 December 2026. Review the mathematics, labels, pacing and export before publishing video.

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

The full heavyweight implementation validation is [Open-source tooling validation run #49525372202](https://github.com/guiltythreee/Limitless/actions/runs/49525372202) on source checkpoint `d78ef8dc4453b59c513f6a95f40d54c4fb0e703b`; all seven jobs passed, including Docling, Manim and OpenHands. The later source checkpoint `d0e1dd019effd00f91014ce4110650216c56c42c` also passed standard tooling run [#49526676690](https://github.com/guiltythreee/Limitless/actions/runs/49526676690), Content Engine [#49526676566](https://github.com/guiltythreee/Limitless/actions/runs/49526676566), Site navigation [#49526676525](https://github.com/guiltythreee/Limitless/actions/runs/49526676525) and backlog intake [#49526676569](https://github.com/guiltythreee/Limitless/actions/runs/49526676569). That later source checkpoint changed Manim label sizing/placement, the JSXGraph board class, Pyodide route-navigation styling and browser audit assertions. Its browser, Python, workflow-security, EPUB and JupyterLite jobs passed; only heavyweight jobs were skipped after the one-time opt-in marker had been removed. The Manim output therefore needs a current-source render check before promotion. Bookkeys TypeScript Migration passed on the earlier `d78ef8d` checkpoint (#49525372265); no Bookkeys source changed.

Cross-project checks also passed on the same PR head: [Content Processing Engine #49525372207](https://github.com/guiltythreee/Limitless/actions/runs/49525372207), [Bookkeys TypeScript Migration #49525372265](https://github.com/guiltythreee/Limitless/actions/runs/49525372265), [Site navigation #49525372171](https://github.com/guiltythreee/Limitless/actions/runs/49525372171) and [backlog intake #49525372242](https://github.com/guiltythreee/Limitless/actions/runs/49525372242). Agent PR evidence is deliberately skipped while the PR remains Draft.

The passing browser-quality job ran `npm ci` from the committed lockfile, exercised the Pyodide and JSXGraph interactions, and ran axe-core on both routes at desktop (1365×900) and mobile (390×844) viewports. All four scans reported zero violations. Lighthouse CI ran against both isolated routes on its desktop preset and its reports were retained as an artifact. The Pyodide runtime is lazy-loaded only after the learner selects Run experiment; the initial route transfer measured 5,960 bytes, down from 6,252,724 bytes before lazy loading (about 99.9% less initial transfer).

The heavyweight job passed the Docling 2.159.0 HTML-to-Markdown/table extraction smoke test, installed the Manim native dependencies, rendered the original Law of Large Numbers MP4, and uploaded the result. Artifact: `manim-law-of-large-numbers-ba9941cb51786d8f363e4f5d1714abdecf99f3de` (151,891 bytes). This verifies the synthetic HTML fixture and one animation render; it does not establish accurate extraction from real textbooks, scanned PDFs, equations, diagrams or OCR.

The same exact-head run started the pinned OpenHands Agent Canvas 1.54.0 container and passed its loopback-only bind, mount, UID 10001 write-access, dropped-capability, no-new-privileges, telemetry-disabled and credential-exclusion checks. No model provider or paid agent task was configured. The PowerShell preflight is implemented but has not been exercised on a native Windows host.

The JupyterLite probability notebook was built and retained as a 16,372,488-byte CI artifact. Neither JupyterLite nor the Manim MP4 is published in Cloudflare assets or learner navigation. No Supabase mutation, Bookkeys storage change, progress operation or production deployment was performed.

## Transitive licence review

The original `@lhci/cli@0.16.1` dependency chain resolved Lighthouse 13.6.0 and brought in `@sentry/node` → `sentry@0.50.0`, whose package metadata declares `FSL-1.1-Apache-2.0`. The project overrides Lighthouse to 13.7.0, an Apache-2.0 release without the Sentry dependency. The reviewed lockfile is committed at `tooling/web-quality/package-lock.json` (lockfile v3, 282 package entries); it contains `lighthouse@13.7.0`, no Sentry packages and no declared FSL, SSPL, GPL, AGPL or BUSL package licences. Exact-head `npm ci` passed in run #49525372202. Lighthouse 13.7.0 requires Node.js 22.19 or newer; the CI Node setup satisfies the engine requirement.

## Security scan follow-up

The current zizmor scan reports 83 findings in workflows that predate this adoption: 53 unpinned action references, 24 checkout credential-persistence warnings, 4 excessive-permission findings and 2 deployment cache-poisoning findings. The new `.github/workflows/open-source-tooling.yml` is clean after adopting SHA-pinned actions, read-only checkout credentials and the committed npm lockfile with `npm ci`. The existing-workflow remediation is tracked independently in [Issue #510](https://github.com/guiltythreee/Limitless/issues/510); its deployment findings must be fixed without changing Cloudflare deployment behaviour.

## CI and review model

- PR validation: actionlint, zizmor SARIF, mathematical verifier tests, local MarkItDown conversion smoke, OpenRefine recipe tests, isolated OpenHands workspace/patch-export tests, EPUBCheck/Ace against a synthetic EPUB, desktop/mobile axe checks, Lighthouse warnings and JupyterLite static build.
- Heavyweight validation: GitHub `workflow_dispatch`, or the exact PR-body opt-in marker `<!-- limitless-run-heavy-tools: true -->` on an owner-authored, same-repository PR. The marker gates Docling structured extraction, Manim rendering and the OpenHands runtime smoke job; it does not grant repository write permissions or expose provider credentials.
- Not automated against production: applying OpenRefine recipes to user datasets, importing private books, course answer-key rewrites, installing an OpenHands runner, or deploying the notebook bundle.
- The adoption PR intentionally stays a draft for human review because it adds workflow infrastructure and new static browser pilots. It does not opt into automatic merge. The opt-in marker has been removed after the successful exact-head heavyweight run.

## Licences and attribution

Pinned upstream projects declare the following licences in their release metadata/source: actionlint MIT; zizmor MIT; axe-core MPL-2.0; Lighthouse CI Apache-2.0; Math-Verify Apache-2.0; SymPy BSD-3-Clause; Docling MIT; MarkItDown MIT; EPUBCheck BSD-3-Clause; Ace MIT; JupyterLite BSD-3-Clause; Pyodide MPL-2.0; JSXGraph dual MIT/LGPL-3.0-or-later; Manim Community MIT; OpenRefine BSD-3-Clause. Review upstream notices and transitive/model licences when producing a distributable bundle. The OpenHands project guidance is a configuration file, not copied OpenHands implementation code.
