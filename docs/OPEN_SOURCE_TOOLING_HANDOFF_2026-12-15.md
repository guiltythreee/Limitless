# Open-source tooling handoff — 15 December 2026

**PR:** [#501 — feat(tooling): integrate ten open-source productivity tools](https://github.com/guiltythreee/Limitless/pull/501)  
**Working branch:** `adopt/open-source-tooling-suite-20261215`  
**Latest code validation checkpoint:** `1c552caa9cde08d0f1dfd5a287dbf2c69b854883` (Lighthouse transitive-licence override included; subsequent handoff/tracker commits are documentation-only).  
**Mainline incorporated:** `59d14e9636589b3607b3c12935b0f5f5f382b718` through merge commit `aeac6ae207668f96d38e15ff6c4820d025773096`.  
**Status:** Draft, mergeable, not deployed. The compare against current main `59d14e9636589b3607b3c12935b0f5f5f382b718` is 70 commits ahead and zero behind; the source diff is 41 intended paths. No application or learner-data changes were deployed.

## Purpose and architecture

Use the ten selected open-source tool groups as practical extensions to Limitless's existing engineering and learning workflow. The decision is **Borrow**: keep the Worker/static-site deployment, Supabase persistence, Content Engine, Studies registrations, discipline-owned course data, current learning player, Bookkeys IndexedDB model and existing authoring standards. The new components are local authoring utilities, CI validators, optional browser labs or generated artifacts.

No new learner database, content registry, progress contract, production server or second question renderer is introduced.

## Ten tool groups and their real integration

| # | Tool group | Implemented role | Verified use |
|---:|---|---|---|
| 1 | actionlint + zizmor | Validate GitHub Actions syntax and scan workflow security; preserve SARIF findings | Pinned binaries/checksums installed; repository workflow lint and scan completed |
| 2 | axe-core + Lighthouse CI | Accessibility and performance audits for both browser pilots | Desktop/mobile axe audits and Lighthouse runs passed |
| 3 | Math-Verify + SymPy | Compare parsed mathematical answers, exact/symbolic equivalents and explicit absolute tolerances | Verifier tests passed; no arbitrary Python execution |
| 4 | Docling + MarkItDown | Convert explicitly selected local documents to Markdown with SHA-256 provenance | MarkItDown local HTML conversion smoke passed; full Docling import remains manual |
| 5 | EPUBCheck + DAISY Ace | Validate a selected EPUB for conformance and machine-checkable accessibility | Synthetic EPUB passed both tools |
| 6 | JupyterLite + Pyodide | Browser notebook and fixed Monte Carlo activity in a module Web Worker | Static JupyterLite build and Playwright calculation passed |
| 7 | JSXGraph | Interactive derivative/tangent explorer for (f(x)=x^2/2) | Playwright changed the contact point and verified the slope readout |
| 8 | Manim Community | Reproducible Law of Large Numbers scene, with MP4 output kept as an artifact | Scene source is present; full MP4 render remains manual |
| 9 | OpenRefine | Local-only whitespace-normalisation recipe and CSRF-protected API wrapper | Recipe, loopback and no-redirect regression tests passed |
| 10 | OpenHands Agent Canvas | Constrained Docker coding-agent workspace, repository microagent and reviewable patch export | Workspace snapshot and patch-export tests passed; actual Docker runtime launch remains manual |

The repository microagent is configuration for group 10, not an eleventh tool. OpenHands is not deployed into Cloudflare.

## Exact-head validation

The validated source checkpoint is `bbed5f0a9f9d4d929eb79c0cf701a74d7e494b27`.

- [Open-source tooling validation #49504027714](https://github.com/guiltythreee/Limitless/actions/runs/49504027714): passed.
  - `browser-quality`: Pyodide and JSXGraph interactions, four axe route/viewport combinations, and Lighthouse CI passed.
  - `epub-quality`: EPUBCheck 5.4.0 and DAISY Ace 1.4.6 passed the synthetic EPUB fixture.
  - `python-verifiers`: Math-Verify/SymPy, MarkItDown conversion, document-ingestion contracts, OpenRefine tests and OpenHands workspace/patch-export tests passed.
  - `workflow-security`: actionlint passed; zizmor completed and uploaded SARIF.
  - `jupyterlite-build`: static notebook bundle built and uploaded.
  - `manual-heavy-tools`: skipped by design on pull-request events; it requires workflow dispatch.
- [Content Processing Engine #49504027790](https://github.com/guiltythreee/Limitless/actions/runs/49504027790): passed.
- [Bookkeys TypeScript Migration #49504027595](https://github.com/guiltythreee/Limitless/actions/runs/49504027595): passed.
- [Site navigation contract #49504027610](https://github.com/guiltythreee/Limitless/actions/runs/49504027610): passed.
- [Backlog intake #49504027642](https://github.com/guiltythreee/Limitless/actions/runs/49504027642): passed.
- Agent PR evidence is skipped while this PR remains a draft. It is intentionally not opted into automatic merge.

## Pyodide defect found and corrected

The first browser run timed out while the Python runtime was loading. The root cause was use of a classic Web Worker with `importScripts()`; Pyodide 314.0.8 uses ES modules and requires a module-type worker. The implementation now starts `new Worker(..., { type: "module" })` and imports `loadPyodide` from the version-pinned `pyodide.mjs` entry point. The subsequent Playwright calculation, JSXGraph interaction and four axe route/viewport combinations passed.

## Security, privacy and data boundaries

- Document ingestion reads an explicit local path, creates a reviewable Markdown file and provenance metadata, and does not upload the source file. Equations, tables, diagrams, page locators and citations still need source review.
- Math-Verify/SymPy checks expression equivalence. It does not prove a derivation, assumptions, scientific correctness, question ambiguity or distractor quality. Explicit tolerance must match the question's units and rounding rule.
- The EPUB validator takes one explicit local EPUB path. It does not access Bookkeys IndexedDB, books, annotations, reading positions or reward state.
- OpenRefine validates the initial URL as loopback and now disables HTTP redirects. The regression test starts two local HTTP servers and proves that a redirect destination receives no request. Its API is internal/unversioned; retest after OpenRefine upgrades.
- Pyodide runs a fixed Monte Carlo simulation in a browser worker. It does not accept arbitrary code or send learner code/results to a Limitless backend.
- JupyterLite and Manim are CI artifacts. They are not published routes or production downloads in this PR.
- OpenHands snapshots a clean committed tree into a new one-commit repository, screens common tracked secret-like paths, configures no Git remote and mounts only the session workspace. The Docker configuration drops Linux capabilities, has no Docker socket or host-home mount, and publishes only on loopback. The filename screen cannot prove there are no embedded secrets; never pass credentials, private books or user datasets to the agent. Export its work as a patch and review it on the host.
- No Cloudflare deployment, Supabase mutation, learner-progress migration or Bookkeys user-data operation was performed.

## Reproducibility

The browser-quality job produced artifact `web-quality-npm-lock-1b9ecb3361a0dd94e2781e2787257b47b31a5fda`. Inspection confirms lockfile version 3, 343 package entries, exact direct dependencies (`@lhci/cli 0.16.1`, `axe-core 4.14.1`, `playwright 1.56.1`) and registry.npmjs.org-only package tarballs. The lockfile is not committed yet. Commit the reviewed lockfile as `tooling/web-quality/package-lock.json` and switch the workflow from `npm install` to `npm ci` before promotion.

## Remaining acceptance

1. Run the manual `workflow_dispatch` job to validate the Docling installation and render the Manim scene. The connected repository interface used for this review did not expose workflow dispatch, so those heavyweight steps remain unverified.
2. Launch the actual OpenHands Docker runtime and verify the documented loopback binding, isolated workspace mount and absence of host credentials.
3. Review both browser pilots visually, including real-device layout, keyboard operation and screen-reader behaviour. Automated axe checks are not a substitute for this review.
4. Commit the reviewed npm lockfile and use `npm ci`.
5. After the above review, decide whether to move PR #501 from draft to ready for review. Do not auto-merge it or deploy its pilots without explicit acceptance.

## Mainline recovery

- Merge commit `aeac6ae207668f96d38e15ff6c4820d025773096` has first parent current main `59d14e9636589b3607b3c12935b0f5f5f382b718` and second parent the prior tooling branch head `8dc20f5cbead354d13c00603ccbc390c47eeec71`.
- The merge tree applies the 41-file PR diff over current main; comparison reports zero commits behind and GitHub reports the PR mergeable.
- Backups preserve the pre-merge and pre-security-fix states: `backup/pr-501-before-main-merge-20261215`, `backup/pr-501-before-tracker-reconcile-20261215`, and `backup/pr-501-before-openrefine-redirect-fix-20261215`.
- Latest successful production deployment remains Cloudflare [#49501424649](https://github.com/guiltythreee/Limitless/actions/runs/49501424649) on application commit `2d33a8892e3a4bec283786c5150b9b7fc822adea`. Main's later `59d14e9` commit is documentation-only. This PR does not request a production deployment.


## Revalidation — latest code checkpoint, 15 December 2026

The latest code checkpoint is `1c552caa9cde08d0f1dfd5a287dbf2c69b854883`. Its exact-head results are:

- [Open-source tooling validation #49517133343](https://github.com/guiltythreee/Limitless/actions/runs/49517133343): passed. `workflow-security`, `python-verifiers`, `epub-quality`, `browser-quality` and `jupyterlite-build` all passed; `manual-heavy-tools` was skipped by the workflow's explicit `workflow_dispatch` condition.
- [Content Processing Engine #49517133363](https://github.com/guiltythreee/Limitless/actions/runs/49517133363): passed.
- [Bookkeys TypeScript Migration #49517133342](https://github.com/guiltythreee/Limitless/actions/runs/49517133342): passed.
- [Site navigation contract #49517133668](https://github.com/guiltythreee/Limitless/actions/runs/49517133668): passed.
- [Engineering Backlog intake #49517133335](https://github.com/guiltythreee/Limitless/actions/runs/49517133335): passed.
- Agent PR evidence was skipped because the PR remains a draft.

### Transitive dependency licence finding

The generated web-quality lockfile for this exact run contains 282 package entries. It resolves `lighthouse@13.7.0` under the explicit override, contains no Sentry packages, and its declared package licences contain no FSL, SSPL, GPL, AGPL or BUSL entries. This addresses the prior `lighthouse@13.6.0` → `@sentry/node` → `sentry@0.50.0` FSL-1.1-Apache-2.0 dependency concern. Both desktop Lighthouse reports returned 1.0 scores for performance, accessibility, best practices, SEO and agentic browsing on the two isolated lab routes.

The lockfile is still a generated CI artifact, not a committed `tooling/web-quality/package-lock.json`; the workflow still uses `npm install`, not `npm ci`. The zizmor SARIF contains one adoption-workflow note (`zizmor/adhoc-packages`) for this missing committed lockfile. Its other findings are baseline findings in pre-existing workflows. Do not describe npm dependency installation as fully reproducible until the lockfile is committed and CI switches to `npm ci`.

### Remaining acceptance gates

1. Run the manual heavyweight job to import Docling and render the Manim MP4. It was skipped on the pull-request event; the connected GitHub action surface used in this session exposes workflow reads and reruns but not `workflow_dispatch`.
2. Commit the reviewed web-quality lockfile and switch to `npm ci`.
3. Launch the pinned OpenHands Agent Canvas container in a suitable Docker environment and verify the actual first-use path and local-only binding. The helper's snapshot/patch-export tests are not a substitute for starting the real container.
4. Complete manual visual, keyboard, zoom and screen-reader review of both isolated labs.
5. Keep the PR in draft until these checks have been reviewed. No production deployment, Supabase mutation, Bookkeys storage change or learner-progress operation has been performed.
