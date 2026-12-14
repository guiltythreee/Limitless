# Limitless project tracker

**Last updated:** 2026-12-14  
**Repository:** [guiltythreee/Limitless](https://github.com/guiltythreee/Limitless)  
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

> This is the cross-project entry point for every new development session. It is a live register, not a substitute for project-specific handoffs. Every status must be tied to a date, commit, PR or workflow. Revalidate it before acting.

## Highest-priority working rules

1. **Experience-first product delivery:** build the actual user outcome, not a page describing the architecture, curriculum plan, design rationale, or intended capabilities. See [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md). Internal plans remain internal unless the user explicitly requests them.
2. **Ecosystem-first engineering:** inspect existing code, related repositories, upstream open-source projects, UI references, PRs and branches before rebuilding. Salvage valuable unfinished work against current `main`.
3. **Preservation and validation:** protect working checkpoints and user data, coordinate overlapping work, test the real user journey, and verify Cloudflare production where relevant.

Every AI agent must read root `AGENTS.md` and its provider-specific entry point before working. PRs must evidence the delivered user outcome and validation; a documentation or backend-only change must state why direct UI validation does not apply.

## Current operating baseline

- Default branch: `main`.
- **Main baseline observed:** `f1cb9ca814264991c6ba662ccf20caac584b7426` (2026-12-14; used as the base SHA by PRs #361 and #362).
- **Latest main deployment observed:** [Cloudflare deployment run #49288304793](https://github.com/guiltythreee/Limitless/actions/runs/49288304793), completed successfully on that baseline. Its job built the production Bookkeys app, generated/validated the content registry and search index, validated Studies/navigation interoperability, deployed Worker/static assets, and verified Bookkeys routes and the production search index.
- **Latest site navigation validation observed:** [run #49288304914](https://github.com/guiltythreee/Limitless/actions/runs/49288304914), completed successfully. It checked global navigation, the feature-parity matrix and Mathematics' discipline grouping.
- **Open PRs observed:** [#361 — engineering operating system](https://github.com/guiltythreee/Limitless/pull/361) and [#362 — Mathematics directory card](https://github.com/guiltythreee/Limitless/pull/362). Both target `main` at the baseline SHA above.
- Exact-head workflow lookup returned no workflow runs/status records for the PR #361 and #362 head commits at the time of this audit. Check the live PR checks again before merging; do not interpret the absence of returned records as a passing check.
- Root instructions: [`AGENTS.md`](../AGENTS.md).
- Product acceptance criteria: [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md).
- Full process: [Engineering operating system](ENGINEERING_OPERATING_SYSTEM.md).

## Recent mainline integration snapshot

These PRs were found merged on 2026-12-14 and are part of the recent integration history:

| PR | Integrated work | Why it matters for follow-up |
| --- | --- | --- |
| [#338](https://github.com/guiltythreee/Limitless/pull/338) | Codeforces exact-tag replacement behaviour | Recheck old #285/related branches before reimplementing exact-tag logic. |
| [#357](https://github.com/guiltythreee/Limitless/pull/357) | Chapter-level author metadata through shared PDF splitting, Lectern and Bookkeys | Existing chapter-splitting work is already in main; compare the remaining splitter branch family against this integration before adding more. |
| [#358](https://github.com/guiltythreee/Limitless/pull/358) | Source-reviewed MT203 coverage and resource ingestion | Do not restart MT203 ingestion from its older branch; inspect the merged tests, manifests and content first. |
| [#359](https://github.com/guiltythreee/Limitless/pull/359) | Explicit cloud-sync storage registry and guest/account isolation | Reconcile closed #295 and related cloud-sync branches against this mainline implementation. |
| [#360](https://github.com/guiltythreee/Limitless/pull/360) | Mathematics nine-branch architecture | #362 is a follow-up correcting the homepage directory card; do not rebuild the Mathematics hierarchy. |

## Cross-project inventory and immediate reconciliation queue

| Work area | Main source / known location | Existing evidence / branch families found | Next action |
| --- | --- | --- | --- |
| Hub, navigation and deployment | `index.html`, `tools.js`, `worker.js`, `wrangler.jsonc`, `.github/workflows/` | Main deployment #49288304793 and site-nav check #49288304914 succeeded. | Confirm actual live routes when changing the hub; keep Cloudflare as release truth. |
| Bookkeys | `tools/typing/` | Production Bookkeys build and route smoke checks passed in deployment #49288304793. Several historical `fix/bookkeys-*` and `backup/bookkeys-*` branches are present. | Audit current UX against production; identify any remaining issue, then map branch checkpoints to merged PRs before touching them. |
| Lectern and shared chapter splitting | Locate current Lectern source; inspect `tools/lectern/` and shared PDF modules | Branches include `feature/bookkeys-lectern-chapter-splitting-20261213`, `feature/doi-chapter-metadata`, `feature/lectern`, `feature/lectern-reading-room-redesign`, `feature/lectern-visual-assets`, `feature/home-lectern-visuals`, and `feat/bookkeys-chapter-segmentation`. PR [#357](https://github.com/guiltythreee/Limitless/pull/357) already merged shared chapter-author metadata across the PDF splitter, Lectern and Bookkeys. | Salvage-audit all splitter and Lectern branches against the #357 implementation and current main. Evaluate the user's chapter-splitter open-source reference before building equivalent logic. |
| Probability | `probability-source/`; generated `probability/` export | Multiple historical `feature/probability-*` and `fix/probability-*` branches are present. | Group branches by user-facing feature; preserve the current production design and identify unmerged work with real value. |
| Metallurgy | `metallurgy-source/`; generated `metallurgy/` export | PR [#358](https://github.com/guiltythreee/Limitless/pull/358) merged MT203 ingestion. Branches remain for MT201/MT203, WO200, semester navigation and visual work. | Audit current curriculum/export/quality state; salvage each remaining content branch without replacing current main assets. |
| Competitive Programming | `codeforces-red/` | PR [#338](https://github.com/guiltythreee/Limitless/pull/338) merged exact-tag replacement. Issue [#297](https://github.com/guiltythreee/Limitless/issues/297) remains an integration reference. Many `fix/cp-*`, `feat/cp-*`, `feature/cp-*` and backup branches remain. | Build a dependency/overlap map for history, backup, account switching, revision, rewards, reset and mistake tags. Compare all branches against current main; do not merge stale chains wholesale. |
| Mathematics / Studies catalogue | Mathematics landing route, `shared/studies/`, `studies-catalog.js` generator | PR [#360](https://github.com/guiltythreee/Limitless/pull/360) merged the nine-branch Mathematics architecture; PR [#362](https://github.com/guiltythreee/Limitless/pull/362) is open for the parent card. Related calculus, linear algebra, statistics and directory branches remain. | Verify #362 checks; then reconcile the remaining subject/course branches and the Statistics skeleton with the new hierarchy. |
| Quant Trading | `quant-trading/` | PR #317 is recorded merged in the recent PR search; older quant lesson/resource branches remain. | Compare remaining topic branches against the current curriculum and resource registry; reuse existing topics before adding duplicates. |
| Humanities | `humanities/` | [Humanities handoff](HUMANITIES_IMPLEMENTATION_HANDOFF.md) says PR #327 merged on 2026-12-12. | Revalidate its deployment and next-content boundary against current main; don't surface internal curriculum planning to learners. |
| Content discovery and global search | `scripts/content-engine.mjs`, `content-engine.config.json`, generated registries | PRs #309–#314 are merged; issue [#311](https://github.com/guiltythreee/Limitless/issues/311) remains open for later relationship UI/reporting milestones. | Correct stale handoff sections, then continue only from the first genuinely incomplete milestone. |
| Shared Studies UI and design system | `shared/studies/`, `studies-design-system/` | [Studies visual system](STUDIES_VISUAL_SYSTEM.md); many prior visual/design-system branches remain. | Identify the single canonical implementation and map incomplete migrations; do not start a parallel design system. |
| Account sync and data integrity | `supabase/` | PR [#359](https://github.com/guiltythreee/Limitless/pull/359) merged the rebuilt key registry/account isolation work; issue [#290](https://github.com/guiltythreee/Limitless/issues/290) remains open as historical risk/acceptance record. | Verify actual merged tests and sign-in choice on main; then update/close issue only when acceptance criteria are proven. |
| Shared learning/player/reward infrastructure | `shared/` | Multiple historical shared-learning and reward branches exist. | Identify canonical contracts and active dependents before making shared changes. |

## Stale handoff findings

- `docs/CONTENT_ENGINE_HANDOFF.md` is not a reliable current-status source as written. Its "Current pull request" section still calls PR #314 open and earlier sections identify PR #313's feature branch as active, while the PR search shows #313 and #314 merged on 2026-12-09. Its recorded main baseline (`da165bd...`) is also behind the 2026-12-14 main baseline above. Update it before further content-engine changes.
- `docs/HUMANITIES_IMPLEMENTATION_HANDOFF.md` records PR #327 as merged on 2026-12-12, but its validation/deployment statements still need to be rechecked against current main and the actual Cloudflare run.
- Branch names are not status. A branch may be a merged source branch, a preserved checkpoint, superseded work, or unreviewed implementation. Do not delete any branch based only on age/name.

## Branch reconnaissance — partial, not yet exhaustive

A name-based GitHub branch search surfaced dozens of old feature/fix branches and extensive `backup/*` checkpoints. Notable groups include:

- Bookkeys/Lectern chapter splitting and reader work.
- Competitive Programming account/history, backup, revisions, rewards, reset and mistake-tag work.
- Probability archive/design/progress work.
- Mathematics, Calculus, Linear Algebra and Statistics sections.
- Metallurgy MT201/MT203 and WO200 course/visual work.
- Shared learning intelligence, shared Studies UI and theme/design-system migrations.

This is evidence of a large reconciliation backlog, not proof that every branch contains unfinished work. The branch inventory and branch-to-PR mapping remain incomplete. Preserve all branches until they have been classified against merged PRs and current main.

## Required next actions — in priority order

1. Verify PR #362's exact-head checks and merge only after its directory regression test passes.
2. Verify PR #361's exact-head checks and merge the engineering/product-agent standards when valid.
3. Complete the branch-to-PR inventory, separating merged source branches, backup checkpoints, superseded branches and salvageable unmerged work.
4. Audit the Bookkeys/Lectern splitter family, using PR #357 as the current mainline foundation and assessing the user's open-source chapter-splitter reference.
5. Reconcile CP's older branch/PR chain against current main, starting with issue #297's dependency map and the current merged exact-tag logic.
6. Reconcile remaining Probability, Metallurgy, Mathematics/Statistics, Quant and shared-learning branches.
7. Correct stale project handoffs and verify outstanding work against the latest Cloudflare deployment.
8. Turn the recovered work into a prioritised integration queue; avoid starting new parallel projects until the recovery queue is understood.

## Project status template

For each active project, record:

- **Goal / user-facing outcome:**
- **Last verified main SHA and date:**
- **Source paths / canonical implementation:**
- **Active branch(es):**
- **Open PR(s), head/base SHA and dependency links:**
- **Salvageable abandoned work:**
- **Reusable upstream projects / libraries / visual references:**
- **Last known-good commit:**
- **Tests and exact results:**
- **Cloudflare deployment / production verification:**
- **Data and compatibility risks:**
- **Blockers / decisions needed:**
- **Next concrete action:**

## Session closeout checklist

- [ ] Update this tracker with the current verified state and date.
- [ ] Update the target project's detailed handoff and any linked issue.
- [ ] Record commits, branch/PR links, exact test results and deployment evidence.
- [ ] Preserve the last known-good implementation before extending it.
- [ ] Leave one explicit next action so another session can resume immediately.
