# Open-source tooling adoption

**Status:** Base adoption merged in PR [#501](https://github.com/guiltythreee/Limitless/pull/501) and deployed in [run #49533383211](https://github.com/guiltythreee/Limitless/actions/runs/49533383211). The existing Pyodide and JSXGraph standalone labs are live. This PR proposes publishing the JupyterLite notebook and Manim animation inside the Probability export and adding a topic-scoped JSXGraph link to Calculus; those course integrations are not yet merged or deployed. The Lean 4 rank-nullity pilot is already merged in [PR #1176](https://github.com/guiltythreee/Limitless/pull/1176), with its version sources now recorded as repository-relative paths. The machine-readable inventory, authoritative version-pin sources, ownership paths, contract tests, security boundaries, upgrade policies and evidence states are maintained in [`tooling/integrations/registry.json`](../tooling/integrations/registry.json); validate it with `python tooling/integrations/validate_registry.py`.

## Architecture decision

**Decision: Borrow.** Keep the existing Cloudflare Worker/static-asset deployment, Supabase persistence, Content Engine, Studies registrations, course-owned schemas, learning player, Bookkeys IndexedDB model and question-quality framework. The new tools are local adapters, authoring aids, CI validators or optional static/browser pilots. No second content registry, learner datastore, backend, question renderer or production execution service is introduced.

| Group | Pinned tool(s) | Limitless use | Execution boundary |
|---|---|---|---|
| 1. Workflow quality | actionlint 1.7.12; zizmor 1.33.1 | Lint Actions YAML and audit workflow security | GitHub Actions; zizmor findings are retained as SARIF |
| 2. Web quality | axe-core 4.14.1; Lighthouse CI 0.16.1 | Desktop/mobile accessibility smoke checks and performance budgets for isolated pilots | Playwright in CI; Lighthouse warnings are initially advisory |
| 3. Mathematical verification | Math-Verify 0.8.0; SymPy 1.14.0 | Compare mathematical expressions, symbolic equivalents and numeric answers with explicit absolute tolerance | Local Python authoring/CI; never replaces expert review |
| 4. Document ingestion | Docling 2.159.0; MarkItDown 0.1.10 | Convert locally selected PDFs, Word, PowerPoint, Excel and other documents into reviewable Markdown plus source hash | Local Python process; no upload; synthetic HTML/table extraction and real tracked-PDF Tesseract extraction run in heavyweight CI; extracted drafts remain review-required and human accuracy review is outstanding |
| 5. EPUB quality | EPUBCheck 5.4.0; DAISY Ace 1.4.6 | EPUB conformance and accessibility reports for a selected file | Local Node/Java tools; does not scan Bookkeys storage |
| 6. Browser Python | JupyterLite 0.8.8; jupyterlite-pyodide-kernel 0.8.8; Pyodide 314.0.8 | Browser notebook with an explicitly installed Pyodide kernel plus a fixed Monte Carlo lab | Published static Probability course route and local Web Worker; no server-side code execution |
| 7. Interactive maths | JSXGraph 1.14.4 | Interactive secant-to-tangent derivative explorer | Static browser component |
| 8. Math animation | Manim Community 0.22.1 | Reproducible mathematical video source (law of large numbers pilot) | Rendered during the Probability export; MP4 and poster are published course media after build validation |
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

For the real tracked-PDF CI audit, Docling is configured explicitly with `TesseractCliOcrOptions` for layout-region OCR; the scan-labelled past paper also receives a separate forced full-page Tesseract pass. This avoids the pinned CI environment's failing RapidOCR legacy-checkpoint path without changing Docling's default for ordinary local conversions. The audit emits source hashes, extraction hashes and review-required drafts only. A successful conversion or non-empty Markdown does not certify OCR accuracy, mathematical notation, tables, layout or reading order; compare each draft with its source before any authoring use.

MarkItDown is installed with local document-format extras only; cloud/Azure and plugin extras are intentionally excluded. Docling model weights and their associated model licences are separate from the Python package licence and must be reviewed before redistribution.

#The verifier is an answer-expression comparator, not a Python interpreter or general code-execution sandbox. It passes Math-Verify-extracted mathematical expressions to SymPy; raw answer text is not sent directly to Python `eval` or `exec`. A regression test uses a code-like string with a harmless temporary-file sentinel and confirms the parser path does not execute it. Do not add general expression execution or new extraction modes without adversarial-input review.

## EPUB validation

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

The Probability export builds and publishes this distribution at `/probability/jupyterlite/`; the course lesson links directly to the notebook. The build pins the Pyodide kernel explicitly (JupyterLite Core itself does not provide a Python kernel), strips source maps, enables service-worker caching and enforces the bundle budget. The browser acceptance executes the notebook, reloads offline and executes it again. Only the generated distribution is published; the source workspace remains excluded from Cloudflare assets.

### Pyodide and JSXGraph

Serve the repository root locally and open:

- `/tooling/labs/pyodide/index.html` — a bounded Monte Carlo simulation running in a Web Worker; the source code is fixed and the learner can change only the trial count.
- `/tooling/labs/jsxgraph/index.html` — move the contact point and a second point along (f(x)=x^2/2), comparing the secant slope with the tangent derivative; the existing Calculus derivatives topic links to this route.

The Pyodide runtime is loaded only after the learner selects **Run experiment**. The module worker is not created at page load, and the desktop/mobile Playwright test explicitly verifies zero Pyodide runtime requests before that action, then verifies that the experiment completes after the request. Lighthouse measured an initial Pyodide-route transfer of 5,960 bytes after this change, compared with 6,252,724 bytes before lazy loading (about 99.9% less initial transfer). The audit budgets warn below 0.90 performance or above 500,000 total transferred bytes; the current isolated-route reports passed.

The Pyodide route remains a supplementary isolated demonstration, not a course progress activity. The JSXGraph route is linked from the existing Calculus derivatives topic. Neither tool writes learner progress. Do not send Supabase credentials or arbitrary user code to a Worker.

### Manim

Install system dependencies (Cairo, Pango and FFmpeg) and run:

```sh
python -m pip install -r tooling/labs/manim/requirements.txt
manim -ql --fps 15 --format mp4 tooling/labs/manim/scenes/law_of_large_numbers.py LawOfLargeNumbers
```

The Probability static-export workflow renders this scene from pinned Manim requirements and publishes the generated MP4 and WebP poster under `/probability/media/`; the existing Law of Large Numbers lesson links to both. Review the mathematics, labels, pacing and export before treating the video as approved teaching material.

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

The current PR head is `d826d9b65a2ab52626233519b7fe0632056e7454`. Exact-head validation is complete:

- [Open-source tooling validation #49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246): all seven jobs passed — workflow-security, browser-quality, Python verifiers, Docling/Manim heavyweight validation, EPUB quality, OpenHands runtime and JupyterLite build.
- [Content Processing Engine #49527644818](https://github.com/guiltythreee/Limitless/actions/runs/49527644818): passed.
- [Bookkeys TypeScript Migration #49527644216](https://github.com/guiltythreee/Limitless/actions/runs/49527644216): passed.
- [Site navigation #49527644605](https://github.com/guiltythreee/Limitless/actions/runs/49527644605): passed.
- [Engineering backlog intake #49527644225](https://github.com/guiltythreee/Limitless/actions/runs/49527644225): passed.
- Agent PR evidence is skipped because #501 remains Draft. The one-time heavy-tool opt-in marker has been removed after the successful exact-head run.

The browser-quality job ran `npm ci` from the committed lockfile, exercised the Pyodide and JSXGraph interactions, and ran axe-core on both routes at desktop (1365×900) and mobile (390×844) viewports. All four scans reported zero violations. Lighthouse CI completed on both desktop routes and uploaded its reports. Pyodide is loaded only after the learner selects **Run experiment**; the initial route transfer is 5,960 bytes, compared with 6,252,724 bytes before lazy loading (about 99.9% less).

Docling 2.159.0 converted the synthetic HTML fixture to Markdown and retained the expected structured table: 226 Markdown characters and one structured table. This verifies the conversion API and table path, not real textbook/PDF, OCR, equation or citation quality.

Manim Community 0.22.1 rendered the current Law of Large Numbers source. Artifact: `manim-law-of-large-numbers-bdc3596b0a181d54cfc598907870333f327f2566` (122,783 bytes). This is a smoke-tested animation build; mathematical explanation, visual pacing and publication suitability still need a human content review.

The pinned OpenHands Agent Canvas 1.54.0 runtime passed the actual Docker smoke test: `/canvas` served locally; host port was bound only to 127.0.0.1; Linux capabilities were dropped; `no-new-privileges` was set; telemetry was disabled; only the named state volume and isolated `/projects` mount were present; no repository/provider credentials were passed; and UID 10001 could write to the mounted root and disposable snapshot. CI did not configure a model provider or run a paid agent task. The PowerShell preflight remains untested on native Windows.

The JupyterLite notebook build is retained as a 16,372,487-byte artifact. JupyterLite and Manim outputs remain CI artifacts, not Cloudflare production assets or learner routes. No Supabase mutation, Bookkeys storage change, learner-progress operation or production deployment was performed.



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


## Production verification — 15 December 2026

The production release containing the ten-tool adoption is main commit `4556736383817d8738e14c28aab7c5eeb81dde54`. Cloudflare workflow [#49533383211](https://github.com/guiltythreee/Limitless/actions/runs/49533383211) completed successfully. It deployed Worker/static assets; verified Bookkeys shell, legacy redirect and ten static assets; passed the Bookkeys production iframe Playwright test; and verified a 298-document production search index containing all six CP/ICPC lessons.

A first release attempt failed the Probability export-freshness check after a cloud-sync test-only change. The actual generated exports were refreshed through PR #513 (Logical Reasoning) and #514 (Probability). The release gate was not bypassed.

The follow-up hardening work was merged in PR [#517](https://github.com/guiltythreee/Limitless/pull/517). It adds explicit light/dark lab themes and automated production route checks. Human visual/accessibility review remains outstanding; the post-merge Cloudflare production deployment and asset smoke passed in run [#50093685852](https://github.com/guiltythreee/Limitless/actions/runs/50093685852). Neither lab is inserted into global navigation by this adoption. JupyterLite and Manim remain artifacts; local utilities remain local.



## Scheduled integration health evidence

The existing workflow runs lightweight checks weekly at 06:17 UTC each Monday and heavyweight Docling/Manim/OpenHands checks monthly at 06:47 UTC on the first day of each month. Manual dispatch and the owner-authored PR heavy-tools opt-in remain available.

Every workflow run publishes an `integration-health-<run-id>` artifact containing:
- `integration-health.json` — machine-readable per-integration status, mapped job results, exact commit, run ID, event and generation timestamp.
- `integration-health.md` — human-readable summary also written to the GitHub Actions step summary.

Statuses are deliberately conservative:
- **Healthy:** every mapped check completed successfully in that run.
- **Needs attention:** some mapped checks passed but one or more were skipped or unavailable.
- **Degraded:** at least one mapped check failed or was cancelled.
- **Not run:** no mapped check passed, or a human-only acceptance gate remains outstanding.

The report maps each integration to the existing functional checks rather than treating package installation as proof. Document ingestion requires both the lightweight MarkItDown smoke and the monthly Docling smoke; the browser-Python group requires both JupyterLite build and browser interaction evidence. Lean remains **Not run** until independent subject-expert review; CI cannot clear that gate. The registry's `scheduled_pending_first_run` status means the cadence is configured but no scheduled report has yet been produced. Historical adoption/deployment evidence is never promoted to current health.

## Dependency vulnerability monitoring — 17 December 2026

The existing open-source tooling workflow now runs Google's OSV-Scanner reusable workflow, pinned to action commit `32d3cd482bdadfb38b186c0ad1b031902d55d932` (release v2.7.1; Apache-2.0). It recursively scans supported dependency manifests and lockfiles across the repository against OSV.dev. The job runs on the existing weekly/monthly schedule, manual dispatch, dependency-manifest/lockfile pull requests and relevant main pushes.

Results are uploaded as SARIF to GitHub Code Scanning and as the action's short-retention report artifact. The existing per-integration health artifact includes the scanner job result under Workflow quality and security. Its Healthy state means the scanner completed and reported successfully; vulnerability findings themselves remain visible in Code Scanning and are not silently cleared by that status. Findings are non-blocking review signals during the initial baseline period (`fail-on-vuln: false`); a scanner execution failure still fails the job. No guided remediation, dependency writes, update PR automation or auto-merge is enabled.

The scan uses `--no-resolve`: npm package-lock files already contain their full resolved dependency trees, while pinned Python requirements files are checked for their declared direct packages only. It does not claim transitive Python coverage until reproducible Python lockfiles are introduced. It also does not provide a complete container base-image audit, action-pin drift audit, licence certification or proof that every nonstandard requirements filename is parsed. Upstream release/version drift and controlled update automation remain separate follow-ups; reconcile existing dependency-refresh PRs before introducing another update bot.

**Initial vulnerability baseline — 17 December 2026:** Scan run [#50091883827](https://github.com/guiltythreee/Limitless/actions/runs/50091883827), performed before the latest JS toolchain refresh merged, found 13 distinct advisory IDs across 21 package/lockfile occurrences in Probability, Metallurgy, web-quality and Bookkeys test tooling. Affected packages included Next.js 16.4.0/16.4.2, semver 7.8.5, glob 7.2.3 and ws 8.22.0; the highest reported CVSS score was 9.5. SARIF uploaded successfully. The JS toolchain refresh PR [#630](https://github.com/guiltythreee/Limitless/pull/630) has since merged as `300c0ccd1db2dc98dbbb499603aa6c3838ddb684`, updating Next.js and semver across workspaces. The exact-head post-refresh scan [#50092734491](https://github.com/guiltythreee/Limitless/actions/runs/50092734491) now reports 2 remaining advisory IDs across 2 lockfiles: GHSA-c6wh-w8c3-cv3g affects glob 7.2.3 in tooling/web-quality (via @lhci/cli 0.16.1 → chrome-launcher 0.13.4 → rimraf 3.0.2); OSV lists 14.0.6 as fixed, but this crosses the rimraf 3 glob range and must be resolved by a compatibility-reviewed upstream parent upgrade rather than an untested forced override. GHSA-37g9-w4hg-h9qr affects ws 8.22.0 in tools/typing/tests (via jsdom 26.1.0); OSV lists 8.23.0 as fixed and jsdom's declared range already permits it, so a lockfile refresh is the bounded remediation. The scan's SARIF upload and per-integration health report both succeeded. These 2 findings remain open.


## Dependency updates, vulnerability scanning and upstream drift

Dependabot is the repository's single version-update bot, configured in .github/dependabot.yml. It monitors nine npm project directories, four pip project directories and GitHub Actions. npm/pip version updates run monthly; GitHub Actions updates run weekly. Patch/minor updates are grouped within each project; major updates remain separate PRs. Dependabot opens review PRs only—there is no auto-merge or automatic lockfile write to main.

OSV-Scanner v2.8.0 is pinned by immutable reusable-workflow commit SHA in this workflow. It provides:
- Weekly/full source scans on main pushes and scheduled runs, with SARIF uploaded to GitHub Code Scanning.
- Differential PR scans for same-repository pull requests. They fail only when a new vulnerability is introduced; SARIF upload is disabled in PR context.
- Monthly OpenHands Agent Canvas container-image scans, with findings reported but not auto-remediated.
- Explicit parser hints for the nonstandard Docling and MarkItDown requirements filenames, plus --include-git-root so the repository root is not skipped.

The Python scan uses --no-resolve because the current pinned torchvision 0.4.1.post2 caused the upstream resolver to fail. This checks declared direct Python requirement pins; npm package-lock files provide the resolved transitive tree. All nine npm project directories now have committed package-lock.json files after the JS toolchain refresh. Python transitive dependency coverage remains a known limitation until Python lockfiles are adopted.

A read-only weekly release watcher uses the registry's update_monitor ownership field. Dependabot-managed packages are excluded from the release report to avoid duplicate alerts. The watcher checks eight manual pins (actionlint, zizmor, EPUBCheck, DAISY Ace, Pyodide, JSXGraph, OpenRefine and OpenHands Agent Canvas) plus three unmerged Lean pilot pins (Lean 4, Mathlib and lean-action). Newer or uncomparable releases create or update one human-review issue. No version, checksum, CDN URL or container tag is changed automatically.

The initial release comparison on 17 December 2026 identified potential drift in OpenRefine (3.10.0 → 3.10.1) and Lean 4 (4.37.0 → 4.37.1); Mathlib remained at 4.37.0. These are review candidates, not approved upgrades. Lean and Mathlib must be evaluated as a compatible pair, and the independent subject-expert review remains mandatory.

The OpenHands upstream repository is canonicalized to OpenHands/OpenHands. Its GitHub release is only a proxy for the Agent Canvas image; a matching GHCR tag and isolated container smoke are required before any image update.

The deployment warning for cloudflare/wrangler-action is upstream: latest v4.1.3 still declares Node 20. Dependabot will surface the major v4 update separately, but a version bump alone does not remove the warning; validate the Wrangler minimum version and production deploy before accepting it.

See [Dependency security and upstream drift](DEPENDENCY_SECURITY_AND_UPSTREAM_DRIFT.md) for schedules, exact paths, coverage limits and review semantics.


## Production verification — 17 December 2026

Cloudflare deployment [#50093685852](https://github.com/guiltythreee/Limitless/actions/runs/50093685852) completed successfully on main after all five export-only refreshes were merged. The run passed the published-export freshness gate, Bookkeys production build, content registry and route validation, Studies/navigation interoperability, search-index compatibility, Worker/static-asset deployment, Bookkeys route/static-asset smoke, open-source tooling lab asset smoke, production Bookkeys iframe browser test and production search-index publication. This confirms the deployment gate was resolved by regenerating the affected static exports; no export freshness bypass was used. Human visual/accessibility review of the browser labs remains outstanding.


### Real EPUB fixture coverage

The CI fixture downloaded from Project Gutenberg (Moby-Dick, eBook #2701) is identified by EPUBCheck as EPUB 2.0.1, despite the `images.epub` filename; it is not an EPUB 3 fixture. Its EPUBCheck report is clean, while DAISY Ace reports missing accessibility metadata. The EDRLab large-tables fixture is EPUB 3.0 and remains a diagnostic negative fixture with known EPUBCheck and Ace findings. The generated Limitless synthetic EPUB 3.4 is the strict passing baseline. Do not describe the Gutenberg sample as EPUB3 or treat an EPUBCheck pass as an accessibility pass.


## Course-workflow adoption follow-up — 24 December 2026

PR [#1402](https://github.com/guiltythreee/Limitless/pull/1402) connects the previously isolated tools to their existing course and engineering workflows. This section supersedes the earlier CI-only statements for JupyterLite and Manim above; the historical 15 December status remains accurate for that earlier release.

- **JupyterLite + Pyodide:** the existing Bernoulli(0.6) running-mean notebook is published under the Probability course route `/probability/jupyterlite/` and linked from the Law of Large Numbers lesson. Its first 1,000 seeded observations match the Manim animation; it extends the same sequence to 100,000 observations and compares theoretical standard errors across sample sizes and multiple seeds. The build removes source maps and their references, enforces a 25 MiB / 700-file distribution ceiling, configures service-worker runtime caching, and includes a browser acceptance that executes the notebook, reloads offline, and executes it again. The kernel runs in the browser; this is not server-side Python execution.
- **Manim:** the existing Law of Large Numbers scene is rendered during the Probability static export. The MP4 and WebP poster are published under `/probability/media/` and linked from that same lesson. The caption identifies the output as a simulation, not a proof. Human mathematical/visual review remains required.
- **JSXGraph:** the existing secant-to-tangent derivative explorer is linked only from the Calculus derivatives topic. Learners control the tangent point and secant distance, compare both slopes, and see the secant slope approach the derivative. The browser audit checks the course-link label, route, keyboard controls and convergence behaviour.
- **OpenHands:** Windows CI parses the PowerShell launcher and exercises the existing isolated snapshot/patch-export tests. The monthly Anchore SBOM Action (bundling Syft) inventories the pinned Agent Canvas image and uploads a separate unresolved-license review queue. These checks do not replace native Windows/Docker Desktop bind-mount acceptance or an owner-configured model-backed first task.
- **Publication boundary:** JupyterLite and Manim source workspaces remain excluded from deployed static assets; only their generated Probability course assets are published. No new course, navigation section, learner-progress store, hosted execution service, or compiler/CP work is introduced.
- **Export freshness:** the Probability publisher's source-race check and protected Cloudflare freshness gate both include `tooling/labs/jupyterlite/` and `tooling/labs/manim/`; later notebook or scene changes require a fresh generated Probability export without invalidating the other four Next.js export fingerprints.

The exact-head Probability, JupyterLite offline, Calculus resource, OpenHands Windows, SBOM, production-asset and cross-workspace checks are the acceptance gates for this follow-up. Do not describe the work as production-complete until the exact PR-head checks pass and the protected Cloudflare release plus deployed-version smoke verify the published routes. Registry ownership and version evidence are maintained in `tooling/integrations/registry.json`.


## JupyterLite offline acceptance — 24 December 2026

The existing Playwright acceptance at `tools/typing-next-source/scripts/audit-jupyterlite.mjs` now verifies the runtime needed for real notebook use rather than treating any cache entry as sufficient:

- It requires a cached Pyodide runtime before switching the browser offline.
- After an offline reload, it executes every code cell in the existing Monte Carlo notebook, not only the first cell. It also inserts and executes a fresh scratch cell with a unique output marker, proving that a newly started offline Pyodide kernel actually ran code rather than merely displaying outputs saved from the online session.
- It checks the seeded running mean at 1,000 and 100,000 trials, the theoretical standard-error comparison and the multiple-seed experiment output.
- A fresh scratch-cell execution marker is required after the offline reload; persisted notebook output alone cannot satisfy this check. The notebook acceptance expectations track the Bernoulli(0.6) lesson experiment rather than the previous four-coin event example.
- This reuses the existing Probability publisher and browser acceptance runner; no new test framework, runtime, course route or learner state was added.

Implementation: `b811c767dca5c150a33aa1f5a831628e67d26053`. Tracker update: `d13ac6c6ee556a92baf253bbca3cd42f548fd251`. Backup before implementation: `backup/open-source-adoption-before-offline-notebook-acceptance-20261224`.

Exact-head Probability/JupyterLite browser execution remains pending. This code-level improvement is not evidence that offline execution has passed; verify the focused workflow against the current PR head before merge or publication.


## Manim learning-visual refinement — 24 December 2026

The existing Law of Large Numbers scene now plots all 1,000 running means from its deterministic Bernoulli(0.6) sample instead of connecting 13 widely spaced snapshots. This makes early-sample volatility and later stabilization visible. The final sample mean is displayed alongside an explicit note that the scene is one seeded simulation, not a proof. The scene remains in the existing Probability publisher and lesson resource; no separate media workflow or course route was added.

- Scene implementation: `tooling/labs/manim/scenes/law_of_large_numbers.py`.
- The existing publisher still renders the MP4 and derives its WebP poster, then enforces the established duration and size budgets.
- The Manim render and media assertions have not yet passed on the current exact PR head. Do not treat the visual refinement as rendered or published until that job succeeds.


## OpenHands snapshot credential-path guard — 24 December 2026

The existing OpenHands snapshot helper now refuses additional tracked credential-bearing paths before creating the disposable agent workspace: Google Application Default Credentials and service-account JSON; AWS credentials, CLI/SSO caches; Google Cloud credential databases; Docker registry config; Kubernetes config and nested token caches; Azure token/profile caches; `.netrc`; Terraform state/backups and Terraform variable files. Credential/secret filename matching is limited to likely credential formats so ordinary documentation (`secret-management.md`, `secrets.md`) and source files (`secrets.ts`) remain usable.

The Windows preflight's existing `test_workspace.py` now exercises these cases. This remains a conservative filename-based guard, not content-level secret detection; never commit real credentials or private data to the source checkout or agent workspace.

- Backup before the changes: `backup/pr1402-before-openhands-credential-guard-20261224`.
- Backup of the isolated implementation branch: `backup/open-source-adoption-before-openhands-secret-path-guard-20261224`.
- Focused filename-pattern fixtures passed locally; exact Windows workflow acceptance is still required.
