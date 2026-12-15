# Open-source tooling handoff — 15 December 2026

**PR:** [#501 — feat(tooling): integrate ten open-source productivity tools](https://github.com/guiltythreee/Limitless/pull/501)  
**Working branch:** \`adopt/open-source-tooling-suite-20261215\`  
**Implementation head with green tool and cross-project checks:** \`173bacbafcbe6112fdc68b46d273c5d057fba460\`  
**Mainline incorporated:** \`8a5319364af24116bf0c340446c8f2e894b03841\`  
**Current branch head:** `aeac6ae207668f96d38e15ff6c4820d025773096` (merge commit with parents current main `59d14e9` and prior PR head `8dc20f5`). **Status:** Draft; branch is now based on current main and GitHub reports it mergeable; exact-head CI is pending. No production deploy or learner-data changes.

## Purpose and architecture

Use the ten selected open-source tool groups as practical extensions to Limitless's existing engineering and learning workflow. The decision is **Borrow**: keep the Worker/static-site deployment, Supabase persistence, Content Engine, Studies registrations, discipline-owned course data, current learning player, Bookkeys IndexedDB model and existing authoring standards. The new components are local authoring utilities, CI gates, optional browser labs or generated artifacts.

No new learner database, content registry, progress contract, production server or second question renderer is introduced.

## Ten tool groups and their real integration

| # | Tool group | Implemented role | Verified use in the PR |
|---:|---|---|---|
| 1 | actionlint + zizmor | Validate GitHub Actions syntax and scan workflow security; preserve SARIF findings | Pinned binaries/checksums installed and full workflow scan passed |
| 2 | axe-core + Lighthouse CI | Automated accessibility and performance coverage for both browser pilots | Desktop/mobile axe audits and Lighthouse runs passed |
| 3 | Math-Verify + SymPy | Compare parsed mathematical answers, exact/symbolic equivalents and optional explicit absolute tolerances | Verifier tests passed; no arbitrary Python execution |
| 4 | Docling + MarkItDown | Convert explicitly selected local documents to Markdown with SHA-256 provenance | MarkItDown conversion smoke passed; full Docling import remains manual |
| 5 | EPUBCheck + DAISY Ace | Validate the exact selected EPUB for conformance and machine-checkable accessibility | Synthetic EPUB passed both tools |
| 6 | JupyterLite + Pyodide kernel | Generate a browser notebook for a Monte Carlo probability activity | Static JupyterLite build passed and artifact was uploaded |
| 7 | Pyodide | Run a fixed, bounded Monte Carlo simulation in a module Web Worker | Playwright ran the calculation successfully at desktop/mobile sizes |
| 8 | JSXGraph | Interactive derivative/tangent explorer for \(f(x)=x^2/2\) | Playwright changed the contact point and verified the slope readout |
| 9 | Manim Community | Reproducible Law of Large Numbers scene, with MP4 rendering kept as an artifact | Scene source is present; full MP4 render remains manual |
| 10 | OpenRefine | Local-only whitespace-normalisation recipe and CSRF-protected API wrapper | Recipe validation and loopback guard tests passed |

OpenHands Agent Canvas is group 10. Its repository microagent is configuration for that platform, not an extra tool group. It is not deployed into Cloudflare.

## Exact-head validation

The implementation checks passed on the PR head before this documentation closeout:

- [Open-source tooling validation #49495965212](https://github.com/guiltythreee/Limitless/actions/runs/49495965212): all automated jobs passed.
  - Workflow quality: actionlint and zizmor installation, full workflow lint and SARIF output.
  - Mathematical QA: Math-Verify/SymPy tests.
  - Local utilities: MarkItDown HTML conversion, document-ingestion contracts, OpenRefine recipe/loopback tests, and OpenHands workspace/patch-export tests.
  - EPUB: EPUBCheck 5.4.0 and DAISY Ace 1.4.6 both passed the synthetic EPUB fixture.
  - JupyterLite: static notebook bundle built and uploaded as an artifact.
  - Browser pilots: Pyodide and JSXGraph interactions executed successfully. axe-core reported **zero violations** on each pilot at both desktop (1365 × 900) and mobile (390 × 844) viewports.
  - Lighthouse CI: both lab routes completed; reports uploaded as an artifact. Assertions remain warning-based while the first baseline is established.
  - Heavy workflow: skipped by design on PR events; Docling and Manim are available through manual workflow dispatch only.
- [Content Processing Engine #49495965164](https://github.com/guiltythreee/Limitless/actions/runs/49495965164): passed.
- [Bookkeys TypeScript Migration #49495965186](https://github.com/guiltythreee/Limitless/actions/runs/49495965186): passed.
- [Site navigation contract #49495965187](https://github.com/guiltythreee/Limitless/actions/runs/49495965187): passed.

The Agent PR evidence workflow is skipped while the pull request is a draft. This is intentional; the tool suite does not opt into automatic merge.

## Pyodide defect found and corrected

The first browser run timed out while the Python runtime was loading. The root cause was use of a classic Web Worker with \`importScripts()\`; Pyodide 314.0.8 uses ES modules and requires a module-type worker. The implementation now starts \`new Worker(..., { type: "module" })\` and imports \`loadPyodide\` from the version-pinned \`pyodide.mjs\` entry point.

The next exact-head browser run passed the Monte Carlo calculation, JSXGraph interaction and four axe route/viewport combinations. This is the verified correction, not a claim based only on static inspection.

## Security, privacy and data boundaries

- Document ingestion reads an explicit local path, creates a reviewable Markdown file and provenance metadata, and does not upload the source file. Equations, tables, diagrams, page locators and citations still need source review.
- The Math-Verify/SymPy tool checks expression equivalence. It does not prove a derivation, assumptions, scientific correctness, question ambiguity or distractor quality. Explicit tolerance must be chosen for the question's units and rounding rule.
- The EPUB validator takes one explicit local EPUB path. It does not access Bookkeys IndexedDB, books, annotations, reading positions or reward state.
- OpenRefine accepts loopback HTTP only, obtains the CSRF token and applies a reviewed recipe to a user-selected local project. Its API is internal/unversioned; retest after OpenRefine upgrades.
- Pyodide runs a fixed Monte Carlo simulation in a browser worker. It does not accept arbitrary code or send learner code/results to a Limitless backend.
- JupyterLite and Manim are CI artifacts. They are not published routes or production downloads in this PR.
- OpenHands first requires a clean checkout, snapshots the committed tree into a new one-commit repository, refuses common tracked secret-like paths, configures no Git remote and mounts only the session workspace. The container drops Linux capabilities, has no Docker socket or host-home mount, and is bound to loopback. The filename screen cannot prove there are no embedded secrets; never pass credentials, private books or user datasets to the agent. Export its work as a patch and review it on the host before any PR.
- No Cloudflare deployment, Supabase mutation, learner-progress migration or Bookkeys user-data operation was performed by this PR.

## Remaining acceptance

1. Run the manual \`workflow_dispatch\` job to validate the Docling installation and render the Manim scene. The connected repository interface in this session did not expose workflow dispatch, so those heavyweight steps remain unverified.
2. Review both browser pilots visually, including real-device layout, keyboard operation and screen-reader behaviour. Automated axe checks are not a substitute for this review.
3. After the above review, decide whether to move PR #501 from draft to ready for review. Do not auto-merge it or deploy its pilots without explicit acceptance.

## Separate production release state

Main advanced to \`8a5319364af24116bf0c340446c8f2e894b03841\`. The latest main Cloudflare workflow [#49495421411](https://github.com/guiltythreee/Limitless/actions/runs/49495421411) failed at the five-export freshness gate because the Probability export is stale; all Worker/build/deploy steps were skipped. The five generated-export PRs are #503 Statistics, #505 Linear Algebra, #506 Logical Reasoning, #507 Probability and #508 Metallurgy. The latest verified successful production deployment remains [#49489613400](https://github.com/guiltythreee/Limitless/actions/runs/49489613400) on \`3fc9efc\`.

This release blocker is separate from the ten-tool PR; #501 does not change the five course sources or generated exports.



## Mainline recovery and review update — 2026-12-15

- Recovered the PR branch against current main without dropping its history. A merge commit `aeac6ae207668f96d38e15ff6c4820d025773096` has first parent `59d14e9636589b3607b3c12935b0f5f5f382b718` and second parent `8dc20f5cbead354d13c00603ccbc390c47eeec71`. Its tree applies the 41-file PR diff over the current-main tree; comparison against main reports 0 commits behind and the same 41 changed paths.
- Backup refs preserve the pre-merge working branch: `backup/pr-501-before-main-merge-20261215` and the earlier pre-tracker checkpoint `backup/pr-501-before-tracker-reconcile-20261215`.
- The previous tooling validation passed on the earlier implementation head; tracker-only changes and the mainline merge did not modify the tooling source, but exact-head CI must still be rerun before promotion.
- Review finding: `tooling/openrefine/apply_operations.py` validates the initial URL as loopback but uses the default urllib redirect handler for GET requests. A redirect can cause an outbound request to a non-loopback host, which weakens the documented loopback-only boundary. Add a no-redirect handler and a regression test before calling that network boundary strict.
- Reproducibility follow-up: commit the reviewed `tooling/web-quality/package-lock.json` and use `npm ci`; the current workflow generates and uploads a lockfile artifact instead of versioning the lockfile.
- Manual validation still outstanding: full Docling import, Manim render, actual OpenHands Docker launch, manual accessibility/keyboard/screen-reader review, and final decision on whether either isolated browser lab should be promoted to production navigation. Keep this PR draft until the relevant decisions and checks are complete.
