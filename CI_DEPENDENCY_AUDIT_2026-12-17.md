# CI and deployment dependency audit

**Audit date:** 2026-12-17  
**Main baseline at initial audit:** 3b0c33c03001fbb759c0878cc8f3d746cca109c1  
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

The reviewed dependency work from PR #616 and the Probability Node.js 26 migration from PR #617 have been carried onto main baseline `0a9e8d2f60f79abf930ab7ebdb36602c379e58bb` in branch `deps/toolchain-refresh-current-main-20261217`. The integration updates six Next.js workspaces with `^16.5.2` manifest ranges (the committed lockfiles resolve Next.js 16.5.3) and React/React DOM 19.3.1, refreshes Playwright to 1.66.0 in Bookkeys and web-quality tooling, adds the missing Statistics/Bookkeys lockfiles, and changes Statistics/Bookkeys CI and deployment installs to `npm ci`. Wrangler action/CLI upgrades remain deferred; their current versions are preserved. The Metallurgy package manifest retains the current-main format-evidence test registration.

The original PR #616/#617 CI results passed on their former heads but are historical after rebasing; exact-head CI on the current-main branch is required before merge. Node.js 26 is validated in the Probability non-publishing job only. Node.js 22 remains the production deployment runtime pending wider app/deploy validation. TypeScript 7.0.2 remains a test-only compatibility evaluation in PR #619; Docling 2.159.1 remains isolated in PR #620. No Cloudflare production deployment is part of this refresh.


## Mainline reconciliation — 17 December 2026

The original validation evidence above applies to PR head `11d13d541e85ccf39d801540f8cb58f6e1d8f420`. Main subsequently advanced to `0c36a15a1dab60ab53b6761babd6429eb216c392` with Maths Trainer longitudinal progression/retention work and integration-registry updates. The refresh was reconciled by retaining the latest main tree and overlaying only this PR's 21 reviewed paths; the shared project tracker was merged additively so newer Maths Trainer and integration records remain intact. The reconciled commit has both main and the validated PR head as parents. Previous CI evidence is historical for that new commit; rerun exact-head workflows before merge. The latest mainline open-source tooling workflow and integration registry are retained unchanged. Wrangler and TypeScript 7 remain excluded.
