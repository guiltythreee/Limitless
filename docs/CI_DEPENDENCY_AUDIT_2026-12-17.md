# CI and deployment dependency audit

**Audit date:** 2026-12-17  
**Main baseline:** 3b0c33c03001fbb759c0878cc8f3d746cca109c1  
**Issue:** #419 — optimize CI and deployment around the validated architecture

## Measured workflow baseline

A read-only sample of the latest 500 GitHub Actions run records (five API pages) contained 497 completed runs spanning 2026-12-16 15:33:31 UTC through 2026-12-17 09:25:24 UTC. Durations below are approximate elapsed time from each run's start timestamp to its completion/update timestamp; this is observed operational history, not a controlled benchmark.

| Workflow | Completed samples | Median | Mean | Non-success conclusions |
| --- | ---: | ---: | ---: | ---: |
| Content Processing Engine | 32 | 68 s | 64 s | 7 |
| Open-source tooling validation | 31 | 94 s | 100 s | 9 |
| Build Linear Algebra | 19 | 43 s | 44 s | 2 |
| Build Probability | 18 | 39 s | 45 s | 5 |
| Build Logical Reasoning | 13 | 35 s | 41 s | 1 |
| Metallurgy Regression Tests | 12 | 57 s | 59 s | 1 |
| P6 Learning Player Contract Types | 10 | 42 s | 46 s | 3 |
| Bookkeys Regression Tests | 13 | 25 s | 26 s | 0 |
| Site navigation contract | 33 | 13 s | 14 s | 2 |
| Site-wide Search Validation | 8 | 14 s | 15 s | 0 |
| Test shared study engine | 19 | 49 s | 47 s | 1 |

Non-success counts include intermediate failed/cancelled runs during the sample and should not be read as final-mainline defect rates. Several are implementation runs that were corrected and rerun.

Successful examples include Content Processing Engine run #50003754057, Open-source tooling validation run #50018759741, P6 run #50018648463 and Cloudflare deployment #50016105163.

## Current dependency and trigger matrix

| Change family | Current workflow coverage | Dependency reason |
| --- | --- | --- |
| Academic taxonomy, registrations, directories and routes | Site navigation, Content Processing Engine, shared Studies tests, relevant discipline builds | Navigation, breadcrumbs, search categories, registration projections and published route targets share the taxonomy/registration boundary. |
| Lesson/topic source changes | Owning discipline build/validator; Content Engine; site search for indexed source paths | The discipline build validates its own source/rendering; Content Engine validates the integrated registry/search graph and routes. |
| Shared question-player, Studies or learner-state contracts | P6, shared-engine, affected course builds, Metallurgy learning/regression and sync tests where relevant | Multiple discipline apps consume shared contracts but retain independent grading and persistence. |
| Metallurgy course/content changes | Metallurgy regression/content/learning suites; Content Engine for indexed sources; Cloudflare freshness/deploy after merged exports | Course manifests, question banks, source exports and generated bundles must remain aligned. |
| Workflow/security/tooling changes | Open-source tooling validation plus targeted checks | The security job deliberately runs actionlint/zizmor against the repository workflow set; its trigger includes all workflow files. |
| Static exports and publishers | Publisher build/PR workflow, then serialized Cloudflare freshness gate | All five source-commit markers are checked against their full source inputs before deployment. |
| Content-engine config/adapter changes | Content Engine, registry/route validation, Studies interoperability and search compatibility | Registry, relationship graph, registration map and search index are coupled generated outputs. |

## Observed overlap and interpretation

- Content Engine stages Statistics and Linear Algebra builds before validating the all-section registry/routes. It also runs navigation and search compatibility checks. Some PRs therefore run related module builds or navigation/search checks in more than one workflow.
- This overlap is not automatically waste: standalone module workflows validate their own source/exports; Content Engine validates the integrated generated registry and route graph. Removing either without an equivalent artifact handoff would create a gap.
- Open-source tooling intentionally triggers for any workflow-file change and audits all workflows. Do not narrow it to the changed workflow: action pinning, permissions and deployment trust boundaries are repository-wide.
- Cloudflare deployment is serialized, checks all five source-commit markers, rebuilds Bookkeys, validates the registry/routes and performs Worker/static asset, iframe and search smoke checks. Preserve this full release gate.

## Safe next steps

1. **Reproducible dependency install and caching:** Content Engine currently uses npm install for the Statistics route build and does not configure setup-node caching for the Statistics/Linear Algebra lockfiles. After the concurrent Content Engine report change in PR #553 is settled, switch this step to npm ci and configure setup-node caching against both package-lock files. Keep the same builds and route checks.
2. **Measure before selective builds:** evaluate a changed-path dependency resolver for whether Statistics and Linear Algebra need rebuilding inside Content Engine. Skip only when the complete source/shared dependency set is unchanged and a checked-in export is present. Keep registry/route validation and test a deliberately stale or missing route.
3. **Keep the current full gates:** retain P6/shared contract tests, module-owned validators, export freshness, the full pre-deploy integration check, serialized deployment and production smoke.

## Decision and status

This audit establishes the dependency map and measured baseline; it does not remove checks or narrow triggers. The first safe optimization is the Content Engine deterministic install/cache path, sequenced after PR #553 because both touch the same workflow. The more consequential selective-build proposal remains blocked on explicit dependency tests and a stale-export failure fixture.

No application behaviour, generated export, learner data, local storage, Supabase record or deployment configuration is changed by this audit document.

## Version refresh implementation — 17 December 2026

The reviewed dependency work from PR #616 and the Probability Node.js 26 migration from PR #617 have been carried onto current main baseline `eedd39036e19fbfe188d647980c0514e4d997bd1` in branch `deps/toolchain-refresh-current-main-20261217`. The integration updates six Next.js workspaces to the 16.5.x patched line, React to 19.3.1, Playwright to 1.66.0, adds the missing Statistics/Bookkeys lockfiles, changes their installs to npm ci, and pins Wrangler Action v4.1.3 plus CLI 4.175.0. The Metallurgy package manifest retains the current-main format-evidence test registration.

The original PR #616/#617 CI results passed on their former heads but are historical after rebasing; exact-head CI on the current-main branch is required before merge. Node.js 26 is validated in the Probability non-publishing job only. Node.js 22 remains the production deployment runtime pending wider app/deploy validation. TypeScript 7.0.2 remains a test-only compatibility evaluation in PR #619; Docling 2.159.1 remains isolated in PR #620. No Cloudflare production deployment is part of this refresh.

## Mathematical verification package follow-up — 17 December 2026

PyPI identifies math-verify 0.9.0 as the latest release, while the repository was pinned to 0.8.0. A separate PR updates only the existing math-verify[antlr4_13_2] pin to 0.9.0 and retains SymPy 1.14.0; the existing Python verifier suite is the compatibility gate. JupyterLite 0.9.0 remains held because the stable jupyterlite-pyodide-kernel 0.8.* compatibility table requires jupyterlite-core <0.9, JupyterLab <4.7 and Notebook <7.7. Manim 0.22.1 remains current; MarkItDown remains pinned at 0.1.10 pending reliable confirmation of a newer release.
