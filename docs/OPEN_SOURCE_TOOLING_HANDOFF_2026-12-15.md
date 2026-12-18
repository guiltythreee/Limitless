# Open-source tooling handoff — 15 December 2026

**Merged PR:** [#501 — feat(tooling): integrate ten open-source productivity tools](https://github.com/guiltythreee/Limitless/pull/501), merged as `197c244a2545fe830a12e7b264cb3441700a68d7`  
**Working branch:** none — PR #501 is merged; historical backups remain under `backup/pr-501-*`.  
**Validated OpenHands runtime code head:** `d826d9b65a2ab52626233519b7fe0632056e7454`  
**Current main:** `cc76b25a77dbb385825dc46a365e5c7a2f2a244d`  
**Current production application:** Cloudflare run [#49537557032](https://github.com/guiltythreee/Limitless/actions/runs/49537557032), deployed app commit `1ff644c483bd86325b69056b01a65549e404d407`.
**Status:** PR #501 merged to main as 197c244a2545fe830a12e7b264cb3441700a68d7. The corrected OpenHands Docker runtime smoke passed on validated code head d826d9b; current main contains the same OpenHands runtime and support-file blobs. The post-merge main push run passed all five standard jobs and intentionally skipped the heavyweight runtime job. The ten-tool adoption has since been deployed to Cloudflare; no Supabase or learner-data mutation was performed.

## Scope and architecture decision

**Decision: Borrow.** Keep Limitless's Cloudflare Worker/static-site deployment, Supabase persistence, Content Engine, discipline-owned content schemas, Studies registrations, learning player, Bookkeys IndexedDB model and Metallurgy question-quality framework. The new tools are adapters, local authoring aids, CI validators, isolated browser labs or build artifacts. They do not introduce a competing backend, content registry, progress system, question renderer or production execution service.

The ten tool groups are integrated as follows:

| # | Tool group | Implemented use | Verified evidence |
|---:|---|---|---|
| 1 | actionlint + zizmor | GitHub Actions syntax and security validation; retained SARIF | Current workflow-security job passed; the new workflow has no zizmor findings. Existing workflow findings are tracked separately in Issue #510. |
| 2 | axe-core + Lighthouse CI | Accessibility and performance checks for the two browser pilots | Eight axe audits (two routes × desktop/mobile × light/dark) reported zero violations on the current #517 integrated head; Lighthouse CI passed for both desktop lab routes. |
| 3 | Math-Verify + SymPy | Parsed mathematical answer equivalence and optional explicit absolute tolerance | Python verifier tests passed; untrusted strings are not evaluated as Python. |
| 4 | Docling + MarkItDown | Local document-to-Markdown extraction with SHA-256 provenance | MarkItDown conversion smoke and Docling structured HTML/table extraction passed. Real PDF/OCR extraction still needs source review. |
| 5 | EPUBCheck + DAISY Ace | Selected-file EPUB conformance/accessibility reports | Both validators passed the synthetic EPUB fixture. |
| 6 | JupyterLite + Pyodide | Static notebook bundle and bounded browser Monte Carlo activity | JupyterLite build passed (16,372,488-byte artifact); Pyodide interaction passed in Playwright. |
| 7 | JSXGraph | Interactive derivative/tangent explorer for (f(x)=x^2/2) | Playwright slider interaction and desktop/mobile axe checks passed. |
| 8 | Manim Community | Reproducible Law of Large Numbers MP4 scene | Native dependency install, render and artifact upload passed in the heavyweight job. |
| 9 | OpenRefine | Reviewed whitespace-cleaning recipe for a selected local project | Loopback restriction, CSRF handling and no-redirect regression passed. |
| 10 | OpenHands Agent Canvas | Isolated agent workbench using a clean one-commit snapshot and reviewable patch export | Actual pinned Docker runtime smoke passed; no model provider or paid coding task was configured. |

## Exact-head verification

All validation below is against the current PR head `d826d9b65a2ab52626233519b7fe0632056e7454`.

- [Open-source tooling validation #49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246): passed all seven jobs:
  - `workflow-security`
  - `browser-quality`
  - `python-verifiers`
  - `manual-heavy-tools` (Docling and Manim)
  - `epub-quality`
  - `openhands-runtime`
  - `jupyterlite-build`
- [Content Processing Engine #49527644818](https://github.com/guiltythreee/Limitless/actions/runs/49527644818): passed.
- [Bookkeys TypeScript Migration #49527644216](https://github.com/guiltythreee/Limitless/actions/runs/49527644216): passed.
- [Site navigation contract #49527644605](https://github.com/guiltythreee/Limitless/actions/runs/49527644605): passed.
- [Engineering backlog intake #49527644225](https://github.com/guiltythreee/Limitless/actions/runs/49527644225): passed.
- Agent PR evidence [#49527644350](https://github.com/guiltythreee/Limitless/actions/runs/49527644350) is skipped intentionally while #501 remains Draft. It is not an implementation failure and no auto-merge is enabled.

The heavy-tool opt-in marker was removed from the PR body only after the current-head heavyweight job passed.

### Browser pilots

The web-quality workflow installs from the committed `tooling/web-quality/package-lock.json` using `npm ci`. axe-core ran on both `/tooling/labs/pyodide/index.html` and `/tooling/labs/jsxgraph/index.html` at 1365×900 and 390×844. All four scans returned zero violations. Lighthouse CI passed on its desktop preset and retained the reports artifact.

Pyodide is lazy-loaded only after the learner selects **Run experiment**. Playwright verifies that no Pyodide runtime request occurs before the action and that the bounded simulation completes afterwards. The initial Pyodide route transfer measured 5,960 bytes after lazy loading, compared with 6,252,724 bytes before (about 99.9% less initial transfer).

### Document and animation checks

Docling 2.159.0 converted a synthetic HTML source to Markdown and retained the structured table and its expected cell values. This is a meaningful API/structure smoke test, not validation of complex textbooks, scanned PDFs, equation extraction, diagram OCR or citations.

Manim 0.22.1 installed its native TeX/Cairo/Pango/FFmpeg dependencies, rendered the Law of Large Numbers scene and uploaded the MP4. Current-head artifact: `manim-law-of-large-numbers-bdc3596b0a181d54cfc598907870333f327f2566` (122,783 bytes), uploaded by run #49527644246. The scene source and render command remain pinned in the repository.

### OpenHands runtime boundary

The pinned `ghcr.io/openhands/agent-canvas:1.54.0` runtime passed its actual container smoke test. CI verified the `/canvas` route, loopback-only host binding, dropped Linux capabilities, `no-new-privileges`, telemetry disabled, only the expected state and `/projects` mounts, no repository/provider credentials in the container, and UID 10001 write access to both the mounted `/projects` root and disposable project snapshot.

The root cause of the first failure was that Agent Canvas probes the mount root as well as the project directory. The Linux launcher now grants the required ACL only to the disposable session root and snapshot; cleanup handles container-owned files. The PowerShell launcher performs a UID-level bind-mount write preflight and fails with Docker Desktop/WSL2 guidance instead of widening host ACLs. The native Windows preflight has not yet been exercised on a Windows host. No model provider or paid agent task was configured in CI.

## Dependency and security review

The web-quality lockfile is committed (lockfile v3, 282 package entries), and the exact-head `npm ci` step passed in #49527644246. The same run enforces a zero-finding zizmor result for `.github/workflows/open-source-tooling.yml`; the log reports `zizmor findings in the new tooling workflow: 0`. The locked Lighthouse version is 13.7.0 (Apache-2.0), with no Sentry packages and no declared FSL, SSPL, GPL, AGPL or BUSL package licences. This avoids the earlier Lighthouse 13.6.0 → `@sentry/node` → `sentry@0.50.0` FSL-1.1-Apache-2.0 dependency path. Lighthouse 13.7.0 requires Node.js 22.19 or newer; CI uses a compatible Node runtime.

The current zizmor scan identifies 83 findings in pre-existing workflows: 53 unpinned action references, 24 checkout credential-persistence warnings, 4 excessive-permission findings and 2 deployment cache-poisoning findings. The new tooling workflow is clean. Remediation is tracked separately in [Issue #510](https://github.com/guiltythreee/Limitless/issues/510); deployment cache findings should be fixed in an isolated change set with deployment regression tests.

## Data, security and deployment boundaries

- Document conversion and EPUB validation take one explicit local file path. They do not upload source books or inspect Bookkeys storage.
- Extracted Markdown is a review draft, not approved lesson content. Equations, tables, diagrams, citations and source references require human validation before publication through the existing Content Engine.
- Math-Verify/SymPy compare answers; they do not prove a derivation, model assumptions, physical correctness, question ambiguity or distractor quality. Numeric tolerances must match the question's units and rounding rule.
- OpenRefine's sample operation only normalises title whitespace; it does not delete rows or merge records. The wrapper is loopback-only, uses a CSRF token and refuses redirects. Its API is internal/unversioned and should be retested after upgrades.
- Pyodide runs a fixed, bounded Monte Carlo activity in a module Web Worker; it does not accept arbitrary learner code or send learner results to a server.
- JupyterLite and Manim outputs are CI artifacts. Neither is published in Cloudflare assets or learner navigation. The JupyterLite artifact is about 16.4 MB compressed (70.4 MB expanded); its service worker has an empty precache list and caching is disabled unless `?enableCache=true` is supplied. Artifact inspection is complete; keep it CI-only until bundle trimming and an explicit offline/cache strategy are designed and tested.
- OpenHands snapshots a clean committed tree, creates a new one-commit repository with no remote and mounts only the disposable session workspace. It receives no Docker socket, host home directory, GitHub token, Cloudflare credentials, Supabase secrets or model key from Limitless. Agent output remains untrusted and must be reviewed as a patch.
- Bookkeys IndexedDB, annotations, reading positions, localStorage, Supabase records, learner progress, account state and database migrations were not changed.
- Cloudflare recorded a successful PR preview deployment for the validated branch head, but its preview URL was reported unavailable. This is not a production deployment. The deployed production baseline remains Cloudflare run [#49501424649](https://github.com/guiltythreee/Limitless/actions/runs/49501424649) on application commit `2d33a8892e3a4bec283786c5150b9b7fc822adea`.

## Remaining acceptance before promotion

The automated and heavyweight CI gates are complete. The following human acceptance gates remain:

1. Perform direct desktop/mobile visual review of both browser labs in light and dark themes; complete keyboard-only, zoom, contrast and screen-reader checks. Automated axe/Lighthouse results are not a substitute.
2. Test Docling against representative textbooks and research papers, especially complex equations, multi-page tables, scanned pages, diagrams and citations. Compare extraction with the original source before using it in course content. The current test validates a synthetic HTML page and one structured table only.
3. Exercise the OpenHands model-backed first-use flow locally with an explicitly configured provider, and run the PowerShell preflight on a native Windows/Docker Desktop host. CI validated the real container boundary but did not configure a model provider or run a paid agent task.
4. **Completed for now:** inspect the JupyterLite build artifact. It is 16.37 MB compressed / 70.42 MB expanded; source maps account for a large share of expanded output. The generated service worker precaches no files (`cacheAll()` calls `addAll([])`) and runtime caching is opt-in via `?enableCache=true`. This is not an offline-ready deployment. Keep JupyterLite as a CI artifact; do not publish it as a production route. A later optimisation pass can strip source maps from distribution artifacts and test a deliberate cache strategy.
5. Keep #501 Draft/manual until these experience and compatibility checks are reviewed. Do not deploy the isolated pilots or auto-merge this PR.



## Mainline recovery and checkpoints

- Current main was incorporated through merge commit `aeac6ae207668f96d38e15ff6c4820d025773096`; its first parent is main `59d14e9636589b3607b3c12935b0f5f5f382b718`.
- The latest fully validated head is `d826d9b65a2ab52626233519b7fe0632056e7454`. It contains the committed npm lockfile, OpenRefine redirect hardening, lazy-loaded Pyodide, responsive/audited browser pilots, Manim scene refinements, the OpenHands permission/runtime fixes and the zero-zizmor-finding gate for the new tooling workflow.
- A known-good checkpoint is preserved at `backup/pr-501-full-validation-d826d9-20261215`. Additional pre-fix checkpoints are retained at `backup/pr-501-before-pyodide-lazy-load-20261215`, `backup/pr-501-before-npm-lock-commit-20261215`, `backup/pr-501-before-openhands-workspace-root-fix-20261215` and `backup/pr-501-before-final-heavy-rerun-20261215`.
- Main and production have not been modified by this work. PR #501 remains Draft and requires human experience review before promotion.


## Acceptance review update — 15 December 2026

The owner asked to defer the representative PDF upload/review because the conversation attachment limit has been reached. This is intentionally postponed; no sample or source document was substituted. The synthetic HTML/table smoke test remains the only Docling extraction evidence and is not evidence of PDF, OCR, equation, diagram or citation fidelity.

### Work completed without the PDF

- Rechecked the current branch and exact-head CI. The current branch head is `f13d436b33327e27d94ec37262ca79ac1c424a4b`; it is 125 commits ahead and zero behind current main `59d14e9636589b3607b3c12935b0f5f5f382b718`. The current PR-head workflow run [#49528839741](https://github.com/guiltythreee/Limitless/actions/runs/49528839741) passed all five applicable jobs: Python verifiers, EPUB quality, browser quality, workflow security and JupyterLite build. OpenHands runtime and manual-heavy-tools were skipped because the one-time heavy-tools opt-in was removed after their successful run on validated code head `d826d9b65a2ab52626233519b7fe0632056e7454`; those skips are intentional, not failures.
- The current PR-head cross-project runs also passed: backlog intake [#49528839632](https://github.com/guiltythreee/Limitless/actions/runs/49528839632), Site navigation [#49528840105](https://github.com/guiltythreee/Limitless/actions/runs/49528840105), Content Processing Engine [#49528839669](https://github.com/guiltythreee/Limitless/actions/runs/49528839669) and Bookkeys TypeScript Migration [#49528839530](https://github.com/guiltythreee/Limitless/actions/runs/49528839530).
- Downloaded and inspected the JupyterLite artifact from the current PR-head run. ZIP size is 16,372,487 bytes; expanded payload is 70,420,595 bytes across 808 files. Generated JavaScript source maps are a material part of the expanded output. The bundled service worker's precache list is empty and its cache path is disabled unless the URL includes `?enableCache=true`. Therefore offline readiness is not demonstrated. Decision: retain as CI-only; no Cloudflare route, navigation entry or production asset is approved.
- Re-read both lab pages and the Playwright audit. The controls have visible focus styling, labelled range inputs, live status/readout regions and descriptive graph alternative text. Four axe scans and desktop Lighthouse checks remain green. However, axe/Lighthouse are not a substitute for manual keyboard-only, 200% zoom, screen-reader, and light/dark visual acceptance.
- Re-inspected the Windows OpenHands launcher. It performs a Docker daemon check, creates a clean source snapshot, pulls the pinned image, verifies UID-level write access to both mounted session root and project snapshot, then starts Agent Canvas on loopback with dropped capabilities and no-new-privileges. The native Windows/Docker Desktop execution remains unverified because it requires a Windows host. A model-backed first-use run also remains unverified; CI deliberately supplies no model key/provider or paid agent task.

### Remaining gates

1. PDF/textbook extraction fidelity review — **deferred at owner request** until attachments are available.
2. Direct browser acceptance of both lab routes (keyboard-only, 200% zoom, screen reader, light/dark visual review) — still requires a working preview URL and human interaction.
3. Native Windows/Docker Desktop OpenHands preflight and an owner-controlled model-backed first-use run — requires the owner's local environment/provider configuration; do not request or store API keys in chat or CI.
4. JupyterLite production suitability — decision made: **not approved for production** at current size/cache state; only reconsider after source-map/artifact trimming, caching strategy and first-use/offline tests.

The PR remains Draft/manual. No production deployment, Supabase mutation, learner-progress change, Bookkeys storage change or migration was performed during this review.


### Keyboard-operability regression added — 15 December 2026

- Extended `tooling/web-quality/audit-labs.mjs` to focus each browser lab's native range control and send `ArrowRight`, then assert that its value changes. The existing JSXGraph tangent/readout and Pyodide simulation checks still run after this keyboard operation.
- Commit: `ad4a8ee7e6c66d386679422bca6b5a3894c58597`. A backup is preserved at `backup/pr-501-before-keyboard-audit-extension-20261215`.
- Exact-head Open-source tooling validation [#49530142691](https://github.com/guiltythreee/Limitless/actions/runs/49530142691), Bookkeys migration [#49530142690](https://github.com/guiltythreee/Limitless/actions/runs/49530142690), Site navigation [#49530142698](https://github.com/guiltythreee/Limitless/actions/runs/49530142698) and Content Processing Engine [#49530142714](https://github.com/guiltythreee/Limitless/actions/runs/49530142714) were still pending/in progress at this checkpoint. Do not record them as passing until completed.
- This is automated native-control keyboard coverage only. It does not replace manual screen-reader, zoom, contrast or visual review.


## Final review checkpoint — 15 December 2026

### Latest branch and validation

- Current branch head: `a569b91bda4e0ef4dc78eb31ccf0b707fd47cbe1`. It merges current main `7afd746fd5b47427fb60168cbde21c346d94ebbf`; compare reports 138 commits ahead and zero behind. Main's new `supabase/cloud-sync.test.mjs` account round-trip, tombstone and legacy migration matrix is preserved in the merge.
- The latest exact-head Open-source tooling validation [#49531427476](https://github.com/guiltythreee/Limitless/actions/runs/49531427476) passed all five applicable jobs: browser quality, JupyterLite build, workflow security, Python verifiers and EPUB quality. Browser quality includes keyboard ArrowRight checks and visible readout updates for both lab controls, Pyodide simulation execution, JSXGraph tangent interaction, four axe scans and Lighthouse CI. OpenHands runtime and manual-heavy-tools were intentionally skipped; their full runtime/render validation passed earlier on code head `d826d9b65a2ab52626233519b7fe0632056e7454`.
- Cross-project checks passed on the latest merge ref: Bookkeys TypeScript Migration [#49531427461](https://github.com/guiltythreee/Limitless/actions/runs/49531427461), Content Processing Engine [#49531427478](https://github.com/guiltythreee/Limitless/actions/runs/49531427478), Site navigation [#49531427587](https://github.com/guiltythreee/Limitless/actions/runs/49531427587), and backlog intake [#49531427503](https://github.com/guiltythreee/Limitless/actions/runs/49531427503).
- The lab CSS regression was fixed: both pages now load the shared stylesheet from `../lab.css`, rather than the incorrect child-directory path. The corrected browser workflow passed.

### Cloudflare preview

Cloudflare reports the latest merge commit deployed as a PR preview (not production): [https://02ee91eb-limitless.beyondthelimits.workers.dev](https://02ee91eb-limitless.beyondthelimits.workers.dev). Preview routes: [Probability lab](https://02ee91eb-limitless.beyondthelimits.workers.dev/tooling/labs/pyodide/index.html) and [Calculus lab](https://02ee91eb-limitless.beyondthelimits.workers.dev/tooling/labs/jsxgraph/index.html). A direct page fetch through the available web reader was not accessible, so visual/keyboard/screen-reader acceptance remains a human review item. No production deployment was performed.

### Remaining acceptance

1. Representative PDF/textbook extraction review remains deferred at the owner's request because the attachment limit was reached. Synthetic HTML/table extraction is not evidence of PDF/OCR/equation/diagram/citation fidelity.
2. Human review of the deployed preview remains open: desktop/mobile, light/dark, keyboard-only beyond native slider checks, 200% zoom, contrast and screen-reader behaviour.
3. Native Windows/Docker Desktop OpenHands preflight and an owner-controlled model-backed first-use run remain local-environment checks.
4. JupyterLite remains CI-only and is not approved for production: artifact is 16,372,487 bytes compressed / 70,420,595 bytes expanded; service-worker precache is empty and runtime caching is opt-in via `?enableCache=true`.

Historical checkpoint: PR #501 was marked ready for review at this point in the original rollout. It has since merged and deployed; the outstanding browser-lab accessibility review is tracked separately from the deployment. No Supabase mutation, learner-progress change, Bookkeys storage change or migration was performed by this tooling work.


### PR evidence-gate clarification — 2026-12-15

The PR description now includes explicit User outcome and experience, Product experience acceptance, Ecosystem and reuse review, Reuse Decision, and Validation sections. The architecture statement identifies the existing module owner, data contract and ownership boundary, and explains that new `tooling/` modules are adapters within those extension points. Prior evidence-gate failures refer to older PR-body snapshots; a fresh run is triggered by this synchronization commit.


## Post-merge OpenHands runtime verification — 15 December 2026

PR [#501](https://github.com/guiltythreee/Limitless/pull/501) merged to main as 197c244a2545fe830a12e7b264cb3441700a68d7 at 2026-12-15 11:47:18Z.

The Docker inspect mismatch is resolved in tooling/openhands/smoke-runtime.sh. The previous assertion required exactly no-new-privileges:true; the corrected assertion accepts either Docker representation:

```python
assert any(
    item in {"no-new-privileges", "no-new-privileges:true"}
    for item in container["HostConfig"]["SecurityOpt"]
), container["HostConfig"]["SecurityOpt"]
```

The pre-fix version is preserved in backup/pr-501-before-docker-inspect-normalization-20261215. The corrected current-main script has the same blob SHA as the validated code head d826d9b65a2ab52626233519b7fe0632056e7454 (49e5b1517a1d74f2695a6913b37718b46588a20d). The OpenHands Linux/PowerShell launchers, workspace preparation, patch exporter and workspace tests are also byte-identical to that validated head.

**Actual runtime evidence:** Open-source tooling validation [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246) completed successfully. Its openhands-runtime job 152483439844 ran bash tooling/openhands/smoke-runtime.sh with the pinned ghcr.io/openhands/agent-canvas:1.54.0 image and ended with the smoke-pass message. The job checked loopback-only publishing, dropped capabilities, the security option, telemetry disablement, the exact two mounts, absence of repository/provider credentials, and UID 10001 write access to the mounted root and disposable project snapshot.

The post-merge main push validation [#49532793340](https://github.com/guiltythreee/Limitless/actions/runs/49532793340) passed all five standard jobs. A targeted rerun of the actual OpenHands runtime job (job 152524708819 in run [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246)) was then accepted and completed successfully at 2026-12-15 12:26:52Z. Its log ends with the smoke-pass message for the pinned image, loopback-only port, dropped capabilities, no-new-privileges, disabled telemetry, exact mounts and writable isolated snapshot. Its openhands-runtime and manual-heavy-tools jobs were skipped because the workflow only runs those jobs on workflow_dispatch or an owner-authored same-repository PR with the explicit heavy-tool opt-in marker. Therefore, the successful exact-code runtime job is the validation evidence; this handoff does not claim a second post-merge dispatch.

**Remaining local checks:** run tooling/openhands/start-openhands.ps1 on native Windows/Docker Desktop and complete an owner-configured, model-backed first-use task. CI intentionally supplies no model provider credentials and does not run a paid agent task. Continue to treat agent output as untrusted and review exported patches on the host.

The adoption remains additive. It did not change Cloudflare production assets/routes, Supabase records, Bookkeys IndexedDB, localStorage, learner progress, account state or database migrations. JupyterLite and Manim remain CI artifacts; PDF/textbook extraction fidelity review remains deferred at the owner's request.

## Post-merge production and follow-up state — 15 December 2026

- PR #501 was merged as `197c244a2545fe8300a12e7b264cb3441700a68d7`. Its ten-tool implementation, workflow, docs, isolated static labs and authoring utilities are on main.
- The latest successful production release is Cloudflare run [#49537557032](https://github.com/guiltythreee/Limitless/actions/runs/49537557032) on application commit `1ff644c483bd86325b69056b01a65549e404d407`. It passed export freshness, Worker/static-asset deployment, Bookkeys production iframe verification and production search-index verification.
- The deployment's export-freshness gate first failed because Probability's published export was stale after the mainline-only cloud-sync test change. It was resolved by refreshing the generated Logical Reasoning and Probability exports through PRs #513 and #514. No freshness check was skipped or weakened.
- PR [#517](https://github.com/guiltythreee/Limitless/pull/517), branch `fix/tooling-labs-dark-mode-and-production-smoke-20261215`, adds dark theme support to both existing browser labs, improves the visible trial-count output, runs the Playwright/audit matrix in light and dark modes, fixes OpenHands subprocess-pipe cleanup, and adds a six-asset smoke check in local CI and the post-deploy Cloudflare workflow. It is synchronized with current main at commit `3ad464d2a73d42bd90dcbebb0f1ed123e8348cc1` (five commits ahead, zero behind). Exact-head Open-source tooling validation [#49546316892](https://github.com/guiltythreee/Limitless/actions/runs/49546316892), Content Processing Engine [#49546316964](https://github.com/guiltythreee/Limitless/actions/runs/49546316964), Site navigation [#49546306727](https://github.com/guiltythreee/Limitless/actions/runs/49546306727) and backlog intake [#49546316999](https://github.com/guiltythreee/Limitless/actions/runs/49546316999) passed. The workflow's OpenHands/manual-heavy jobs and Agent PR evidence gate were skipped by their explicit owner opt-in / Draft conditions. PR #517 remains Draft and unmerged; it has not been verified in a new production deployment.
- The production route smoke verifies both lab HTML routes, the Pyodide app and worker, the JSXGraph app, and the shared stylesheet/dark-mode token. It is part of the existing Cloudflare deploy pipeline; production verification for this PR awaits an approved merge and deployment.
- Data boundary remains unchanged: no learner progress, Bookkeys data, Supabase records, account data or migrations were modified.

## Remaining human acceptance

1. Inspect both deployed lab routes on desktop/mobile in light and dark themes. Check keyboard navigation, 200% zoom, contrast and screen-reader behavior; automated axe/Lighthouse checks do not replace this.
2. Representative PDF/textbook extraction review remains deferred at owner request because attachments were unavailable; synthetic HTML/table conversion is not evidence of PDF/OCR/equation/diagram/citation fidelity.
3. Run OpenHands on a native Windows/Docker Desktop environment and complete an owner-controlled model-backed local first-use flow. Do not put provider keys into CI or chat.
4. Keep JupyterLite CI-only; its compressed artifact remains approximately 16.4 MB and its default service-worker precache is empty.

## Saved site-theme compatibility — 15 December 2026

The original dark-mode implementation followed only `prefers-color-scheme`, while Limitless uses the persisted `limitless.site.theme` setting as its canonical preference. That mismatch meant a learner who selected Light mode elsewhere in Limitless could still see these two labs in Dark mode when their operating system preferred dark (and vice versa).

The current PR branch corrects this in the existing shared architecture:
- Both lab pages bootstrap `data-theme` from `localStorage["limitless.site.theme"]` before first paint, then load the existing root `site-theme.js` module.
- The shared `tooling/labs/lab.css` applies its dark tokens only under `:root[data-theme="dark"]`; it no longer lets the OS media query override the saved site preference. Light mode retains the existing light tokens.
- The existing Playwright/axe harness sets the saved preference for the normal 8 route/viewport/theme checks, and adds opposite-OS checks on both lab routes to prove saved Light overrides system Dark and saved Dark overrides system Light.
- The change reuses the canonical site-theme module; it adds no preference key, theme toggle, dependency, backend, or learner state.

**Review checkpoint:** the code is committed through `14c0a06f31063ebcccf0a182efae94ebafa69293`. Backup branches preserve the #517 head before the saved-theme fix and the #516 integration head before the current-main tracker-only advance. The exact-head Open-source tooling run #49573698998 and Content Processing Engine run #49573698995 were still in progress when this note was written; backlog #49573699038 passed. Agent PR evidence is skipped because this PR remains Draft. Do not label the new override checks as passed until the new browser-quality job completes successfully.

Main is now `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2`. Its one commit since the prior integration is tracker-only (`docs/PROJECT_TRACKER.md)); no application files changed. The branch remains one commit behind pending an available safe branch-update operation; the exact validated code checkpoint and backups are preserved. The deployment workflow still has not run for this PR. Its six-asset post-deploy smoke remains wired but unexecuted until an approved merge and Cloudflare deployment.

No production deployment, learner state, Bookkeys IndexedDB/books/annotations, account data, Supabase row or migration was modified.

## Corrected theme preference smoke and exact-head rerun — 15 December 2026

The first run after switching the labs from OS-only theming to the saved site theme exposed a stale assertion in `scripts/verify-open-source-tooling-production.mjs`: it still required the removed `@media (prefers-color-scheme: dark)` marker. The lab rendering and test harness had not failed; the smoke contract was checking the old implementation detail.

Commit `a5a07377fb8939fbe2d19a34c878f8165713e264` corrected the assertion to require `:root[data-theme="dark"]` and expanded the production contract from six to seven assets by explicitly checking the shared root `/site-theme.js` script that both lab pages now load.

**Successful exact-head verification:**
- [Open-source tooling validation #49574628944](https://github.com/guiltythreee/Limitless/actions/runs/49574628944): all five standard jobs passed — browser quality, workflow security, EPUB quality, Python verifiers and JupyterLite build. The opt-in OpenHands runtime and manual-heavy-tools jobs were skipped under their owner-only gate.
- The browser-quality log confirms all seven assets returned their expected MIME type and content markers, including `/site-theme.js`; the production-asset contract passed.
- Playwright verified both labs at desktop (1365×900) and mobile (390×844), with light and dark saved preferences: eight axe scans returned zero violations. Separate opposite-system-preference visits also passed for both routes, proving saved Light overrides OS Dark and saved Dark overrides OS Light. The log reports `themePreferenceOverrides: passed`.
- The existing Probability simulation and JSXGraph derivative/tangent checks completed; Lighthouse CI passed for both desktop routes.
- [Content Processing Engine #49574629458](https://github.com/guiltythreee/Limitless/actions/runs/49574629458) and [backlog intake #49574630651](https://github.com/guiltythreee/Limitless/actions/runs/49574630651) passed.
- [Workflow security] passed: actionlint passed across the repository workflows and zizmor reported zero findings in the open-source-tooling workflow.
- Agent PR evidence, OpenHands runtime and manual-heavy-tools remain skipped because the PR is Draft / owner-opt-in. Their skips are not counted as passes.

The latest main commit remains `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2`; it changes only `docs/PROJECT_TRACKER.md`. This branch remains one documentation commit behind main. No source conflict was introduced; the implementation and prior PR heads are preserved in the named backup branches.

Human visual/accessibility acceptance is still open: inspect the current preview in both themes and screen sizes, including 200% zoom, contrast, keyboard-only navigation and screen-reader use. The Cloudflare post-deploy smoke has not run because this PR is still Draft and not deployed. Production remains at the existing baseline above; no learner data, Supabase rows, Bookkeys state or migrations were modified.

## Current-main reconciliation and exact-head validation — 16 December 2026

- Reconciled this feature branch onto current `main` `672651d432343b3cb4d468446cdcb728c54b4b35` using a two-parent integration commit with current main as the first parent and the preserved pre-reconcile feature head `6cd688876b63bd6545cdfa6e4e7f1fb58b9afe0e` as the second parent. The integrated feature tree contains exactly the 11 intended PR paths and is zero commits behind main.
- Original pre-reconcile branch is preserved at `backup/pr-517-pre-reconcile-main-672651d-20261216`. Integrated head: `19ea358e258667aae0dda10ee1b258eacad36d29`.
- Workflow reconciliation began with current main's security-hardened `.github/workflows/deploy-cloudflare.yml` and `.github/workflows/open-source-tooling.yml`. Only the PR's static and post-deploy lab-asset verifier was applied: the local static-export route contract is checked by the tooling workflow, and the same seven-asset contract runs after a successful trusted-main Cloudflare deployment. Current main's pinned action SHAs, least-privilege permissions, credential handling, publisher separation and deployment ref guards are preserved.
- Exact-head checks passed: Open-source tooling validation [#49834485293](https://github.com/guiltythreee/Limitless/actions/runs/49834485293), Content Processing Engine [#49834485256](https://github.com/guiltythreee/Limitless/actions/runs/49834485256), backlog intake [#49834485162](https://github.com/guiltythreee/Limitless/actions/runs/49834485162), and site navigation [#49834468731](https://github.com/guiltythreee/Limitless/actions/runs/49834468731). The tooling run passed workflow-security (actionlint/zizmor), browser-quality (Playwright interactions and axe), EPUBCheck/Ace, Python verifiers and JupyterLite build. Owner-opt-in OpenHands runtime/manual-heavy-tools and the Agent PR evidence gate were skipped, not counted as passes.
- Cloudflare created an integrated-head preview at https://b5af4c98-limitless.beyondthelimits.workers.dev. The earlier visual sign-off was for prior preview commit `6cd6888`; it is not recorded as visual acceptance of this new integrated preview. Keyboard-only use, 200% zoom, contrast and screen-reader acceptance remain open.
- The seven-asset **production** smoke is wired but has not run against production: this PR is still Draft and no production deployment has been performed. Its local-export contract was exercised in the exact-head tooling run. Keep this PR Draft until manual accessibility acceptance and owner review of the integrated preview are recorded.
- No production deployment, learner progress, Supabase row, Bookkeys IndexedDB content, account data or database migration was changed.


---

## Continuation checkpoint — 18 December 2026

**Current main:** `30b2fae5fe4d714e14b86f3ab118573afe545b37`.

**Document ingestion — merged:** PR #789 merged at `0f56bd7deb1d6cf9f44d7237248021826bb2db23`. Exact-head Open-source Tooling Validation #784 passed all standard jobs and the opted-in heavy-tools job, including the Docling HTML/PDF conversion step, local-PDF provenance verification and Manim render. Agent PR evidence passed. The converter snapshots local sources, hashes the exact bytes passed to the converter, rejects source mutation and output symlinks/collisions, and stages the Markdown plus metadata. No uploads, Bookkeys access, Supabase, learner data or production changes were involved. The registry records the exact-head CI evidence while keeping scheduled health marked pending until a recurring report exists.

**Probability Math-Verify integration — merged:** PR #792 merged at `fc4765b015c7398638a7bed0bcdc00ab9418a040`. The active Probability final bank contains 567 questions across 57 lessons; 416 have numeric/fractional keyed options and stable `source` IDs. A separate discipline-owned sidecar records 22 expressions by lesson ID and source ID. The adapter reads the active bank, derives each gold value from the current keyed option and compares it using the existing Math-Verify/SymPy manifest validator. The sidecar is not imported by the learner app; no app types, questions, answer keys, grading, UI or progress were changed. Exact-head Python verification passed all 22/22 cases; Probability build, shared-engine tests, registry validation, workflow security, browser quality, EPUB, JupyterLite and OSV differential scan passed. Agent PR evidence passed. Optional heavy jobs not relevant to this PR were skipped under their owner opt-in conditions.

**Academic boundary:** these checks establish only expression-to-key arithmetic consistency. They do not certify question wording, assumptions, derivations, units or academic correctness. The existing subject-review requirement remains in force. Do not expand the sidecar or alter canonical answers without independent academic review.

**Engineering workflow boundary:** PR #788 adds a Copilot semantic review gate and is a high-risk `pull_request_target`/CI-security change. Its own evidence requires a manual hold until exact-head validation and first eligible post-merge runtime smoke; do not auto-merge it as routine work.

**Next action:** calibrate Math-Verify's false-accept/false-reject behaviour with reviewed adversarial cases before expanding beyond the 22-case Probability sample. Keep Bookkeys local-only, avoid learner-facing labs, and keep all course-source changes behind the existing discipline-owned review process.

---

## Docling patch update — 18 December 2026

**PR #795 is merged** at `91082b56aab18ce3a9f185895f86a920783b0f30`. The two direct Docling requirements pins and the integration registry now consistently record version 2.159.1. Exact-head Open-source Tooling Validation [#50317003366](https://github.com/guiltythreee/Limitless/actions/runs/50317003366) passed: the opted-in heavyweight job completed the Docling structured-HTML conversion, the local PDF extraction/provenance contract and original Manim scene render. Browser-quality, Python verifiers, workflow-security, JupyterLite, EPUB, OSV differential scan and OpenHands runtime also passed. The upstream release-drift report passed.

The registry records this as historical exact-head evidence; `scheduled_pending_first_run` remains unchanged until a scheduled recurring health report exists. Stale PR #620 was closed as superseded. No production deployment or learner-data change was made.

## Current continuation checkpoint — 18 December 2026

**Current main:** `30a497a524dbcb5947b22799506ee0164b63a5df`.

**Math-Verify adversarial calibration:** the implementation has been reapplied on current main in PR #824. The earlier exact-head run reproduced a false accept where combined extraction accepted a scalar fragment from a multi-equality chain; the new guard rejects multi-equality chains/systems before parsing. Unit-bearing answer pairs also fail closed because this adapter has no dimensional-analysis layer. The earlier branch passed its Python verifier, including the 22-case active Probability adapter suite, and standard tooling checks; PR #824 combines the adversarial verifier guard and registry/handoff reconciliation; it requires fresh exact-head validation before merge.

**Auto-merge policy mapping:** PR #823 reapplies the narrow validator mappings for `tooling/math_verification/` and `tooling/integrations/` on current main. It has no auto-merge opt-in and requires manual review because it modifies the trusted-main merge-control policy. Unknown tooling paths remain fail-closed. Until #823 is approved and merged, #824 and the integration-registry health reconciliation remain held by the controller.

**Dashboard:** expandable curriculum explorer PR #802 and documentation closeout PR #807 are merged. PR #814 corrected Quant Trading's imported curriculum-export reference, regenerated the shared Studies catalogue/index and added generated course/lesson catalogue contract coverage. The dashboard now exposes the taxonomy hierarchy and registered course/lesson catalogue; this is structural inventory, not proof of academic completeness. Issue #535 remains responsible for discipline-owned topic/lesson evidence maps and course-quality evidence.

**Other preserved work:** PR #788 remains on manual security hold because it adds a trusted-main `pull_request_target` workflow with `copilot-requests: write`; it needs current-main revalidation and a live eligible owner-PR runtime smoke. PR #611 (Probability draft quality profile) and #549 (Lean 4 rank-nullity pilot) remain preserved; neither old branch should be merged wholesale. #611 needs a narrow current-main port with draft review statuses preserved. #549 additionally requires independent subject-expert review of the formal statement and lesson assumptions.

**Safety boundaries:** Keep Bookkeys originals local-only. Do not add learner-facing labs. Keep answer-key changes under discipline ownership and subject review. No production deploy, Supabase migration or learner-progress mutation is authorized by these authoring/CI tasks.
