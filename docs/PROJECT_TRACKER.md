# Limitless project tracker

**Last updated:** 2026-12-14 14:00 UTC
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
- **Main baseline observed:** `de1e593475878bd03f48748baf956b0e8ccaf596` (2026-12-14; after PR #383).
- **Last verified deployment evidence:** [Cloudflare run #49300300153](https://github.com/guiltythreee/Limitless/actions/runs/49300300153) and [site-nav run #49300298883](https://github.com/guiltythreee/Limitless/actions/runs/49300298883) completed successfully on earlier main SHA `ee815874`. These are historical relative to the current baseline; no post-PR #378 Cloudflare deployment result was confirmed in this reconciliation.
- **Open PRs observed:** [#371 — Mathematics curriculum gap audit](https://github.com/guiltythreee/Limitless/pull/371) and [#376 — Bookkeys production iframe browser smoke](https://github.com/guiltythreee/Limitless/pull/376). Both need branch/base reconciliation before merge; GitHub currently reports them as not mergeable.
- PRs #364, #366, #368, #370, #375, #377 and #378 are merged; #373 and #374 were closed as superseded after their useful work was recovered.
- PR #368 merged on 2026-12-14 as `19ed8c2e6320552237a52ac1bd3c4323f8d87c91`; its 10 exact-head checks passed. The latest main deployment and site navigation checks passed, while the current push also reports failures in Probability, Linear Algebra, Logical Reasoning, Statistics and Metallurgy build/regression workflows; triage these independently before their next releases.
- Root instructions: [`AGENTS.md`](../AGENTS.md).
- Product acceptance criteria: [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md).
- Full process: [Engineering operating system](ENGINEERING_OPERATING_SYSTEM.md).

## Agent policy and automatic merge workflow

- **Mandatory reuse skill:** `.agents/skills/reuse-before-build/` vendors Ai-Eastern's MIT-licensed Reuse Before Build Agent Skill, including its external-candidate and checkpoint references. The upstream files are preserved with their license and exact blob provenance in `UPSTREAM.md`.
- Every substantial implementation, architecture, integration, test-expansion or project-resumption task must load the skill and record a `Take`, `Borrow`, `Build`, `Blocked` or `Needs human approval` decision before implementation. Local code/platform/dependencies are searched before external repositories; external search is only required for a material gap. Small bounded edits are exempt.
- The PR template requires a separate `Reuse Decision` evidence record, and the `Agent PR evidence` workflow validates its scope, evidence, explicit decision and Build rationale. This is a structural gate, not proof that the evidence is truthful; reviewers must verify the cited source and actual implementation. It becomes a hard merge gate only when branch protection requires its exact status check.


- Classic branch protection is enabled on `main`; repository auto-merge is enabled. The branch-protection metadata currently reports no required status checks (`contexts: []`, `checks: []`).
- PR #364 established ChatGPT-specific instructions and delegated-agent accountability. PR #375 then vendored the reuse skill, added the mandatory decision gate and expanded the PR evidence workflow; its `Agent PR evidence` run passed on the exact PR head. PR #377 documented the immutable upstream pin and agent-host limits; PR #378 corrected the vendored files to match the upstream commit byte-for-byte. The exact-head evidence runs passed for all three PRs.
- The evidence workflow checks PR-description structure, not the truth of the research or implementation quality. It is not configured as a required branch-protection status check; do not claim CI is a hard merge gate until the owner selects the exact check name in classic protection.
- Agents retain repository auto-merge capability; do not require human approvals or create bypass-dependent process assumptions.

## Recent mainline integration snapshot

These PRs were found merged on 2026-12-14 and are part of the recent integration history:

| PR | Integrated work | Why it matters for follow-up |
| --- | --- | --- |
| [#338](https://github.com/guiltythreee/Limitless/pull/338) | Codeforces exact-tag replacement behaviour | Recheck old #285/related branches before reimplementing exact-tag logic. |
| [#357](https://github.com/guiltythreee/Limitless/pull/357) | Chapter-level author metadata through shared PDF splitting, Lectern and Bookkeys | Existing chapter-splitting work is already in main; compare the remaining splitter branch family against this integration before adding more. |
| [#358](https://github.com/guiltythreee/Limitless/pull/358) | Source-reviewed MT203 coverage and resource ingestion | Do not restart MT203 ingestion from its older branch; inspect the merged tests, manifests and content first. |
| [#359](https://github.com/guiltythreee/Limitless/pull/359) | Explicit cloud-sync storage registry and guest/account isolation | Reconcile closed #295 and related cloud-sync branches against this mainline implementation. |
| [#360](https://github.com/guiltythreee/Limitless/pull/360) | Mathematics nine-branch architecture | Follow-up #366 placed Game Theory under Applied Mathematics and Quant Trading under Interdisciplinary Paths; #368 adds a validated academic taxonomy map. |
| [#366](https://github.com/guiltythreee/Limitless/pull/366) | Corrected Game Theory and Quant Trading placement in Studies | Preserve the merged academic hierarchy. |
| [#368](https://github.com/guiltythreee/Limitless/pull/368) | Canonical academic taxonomy registry and integrity checks | #369/#371 follow-ups should generate the actual directories and audit curriculum coverage; do not duplicate the taxonomy. |

## Cross-project inventory and immediate reconciliation queue

| Work area | Main source / known location | Existing evidence / branch families found | Next action |
| --- | --- | --- | --- |
| Hub, navigation and deployment | `index.html`, `tools.js`, `worker.js`, `wrangler.jsonc`, `.github/workflows/` | Main deployment #49288304793 and site-nav check #49288304914 succeeded. | Confirm actual live routes when changing the hub; keep Cloudflare as release truth. |
| Bookkeys | `tools/typing/`, `tools/typing-next-source/` | React/TypeScript reader source and legacy backup remain intact. PR #376 has useful iframe smoke coverage but is 6 commits ahead / 5 behind the then-current main; its migration workflow passed. Cloudflare run #49303702355 was green overall but skipped every deployment step because the Linear Algebra export was stale. PR #383 has since changed export publication to a protected-main PR flow. | Selectively transplant #376 onto current main; add production iframe browser verification; make stale-export blocks fail visibly; merge the generated Linear Algebra export PR before the next production deploy. See Bookkeys migration handoff. |
| Lectern and shared chapter splitting | Locate current Lectern source; inspect `tools/lectern/` and shared PDF modules | Branches include `feature/bookkeys-lectern-chapter-splitting-20261213`, `feature/doi-chapter-metadata`, `feature/lectern`, `feature/lectern-reading-room-redesign`, `feature/lectern-visual-assets`, `feature/home-lectern-visuals`, and `feat/bookkeys-chapter-segmentation`. PR [#357](https://github.com/guiltythreee/Limitless/pull/357) already merged shared chapter-author metadata across the PDF splitter, Lectern and Bookkeys. | Salvage-audit all splitter and Lectern branches against the #357 implementation and current main. Evaluate the user's chapter-splitter open-source reference before building equivalent logic. |
| Probability | `probability-source/`; generated `probability/` export | Multiple historical `feature/probability-*` and `fix/probability-*` branches are present. | Group branches by user-facing feature; preserve the current production design and identify unmerged work with real value. |
| Metallurgy | `metallurgy-source/`; generated `metallurgy/` export | PR [#358](https://github.com/guiltythreee/Limitless/pull/358) merged MT203 ingestion. Branches remain for MT201/MT203, WO200, semester navigation and visual work. | Audit current curriculum/export/quality state; salvage each remaining content branch without replacing current main assets. |
| Competitive Programming | `codeforces-red/` | PR [#338](https://github.com/guiltythreee/Limitless/pull/338) merged exact-tag replacement. Issue [#297](https://github.com/guiltythreee/Limitless/issues/297) remains an integration reference. Many `fix/cp-*`, `feat/cp-*`, `feature/cp-*` and backup branches remain. | Build a dependency/overlap map for history, backup, account switching, revision, rewards, reset and mistake tags. Compare all branches against current main; do not merge stale chains wholesale. |
| Mathematics / Studies catalogue | `shared/studies/academic-taxonomy.json`, `shared/studies/registrations.ts`, Mathematics landing route, `studies-catalog.js` | PR #366 corrected placement; PR #368 merged the canonical hierarchy and CI integrity checks. Follow-up branch `feat/registry-driven-study-directories-20261214` generates homepage and Mathematics directory markup from that registry. | Validate generated HTML against existing content and routes; then deploy-smoke-test both directories. |
| Quant Trading | `quant-trading/` | PR #317 is recorded merged in the recent PR search; older quant lesson/resource branches remain. | Compare remaining topic branches against the current curriculum and resource registry; reuse existing topics before adding duplicates. |
| Humanities | `humanities/` | [Humanities handoff](HUMANITIES_IMPLEMENTATION_HANDOFF.md) says PR #327 merged on 2026-12-12. | Revalidate its deployment and next-content boundary against current main; don't surface internal curriculum planning to learners. |
| Content discovery and global search | `scripts/content-engine.mjs`, `content-engine.config.json`, generated registries | PRs #309–#314 are merged; issue [#311](https://github.com/guiltythreee/Limitless/issues/311) remains open for later relationship UI/reporting milestones. | Correct stale handoff sections, then continue only from the first genuinely incomplete milestone. |
| Shared Studies UI and design system | `shared/studies/`, `studies-design-system/` | [Studies visual system](STUDIES_VISUAL_SYSTEM.md); many prior visual/design-system branches remain. | Identify the single canonical implementation and map incomplete migrations; do not start a parallel design system. |
| Account sync and data integrity | `supabase/` | PR [#359](https://github.com/guiltythreee/Limitless/pull/359) merged the rebuilt key registry/account isolation work; issue [#290](https://github.com/guiltythreee/Limitless/issues/290) remains open as historical risk/acceptance record. | Verify actual merged tests and sign-in choice on main; then update/close issue only when acceptance criteria are proven. |
| Learning Pulse / homepage learning intelligence | `home-learning-intelligence.mjs`, `home-learning-completion.mjs`, `home-dashboard.css`, `index.html` | PR [#363](https://github.com/guiltythreee/Limitless/pull/363) delivered the side-by-side redesign; PR [#367](https://github.com/guiltythreee/Limitless/pull/367) corrected completion semantics. PR [#370](https://github.com/guiltythreee/Limitless/pull/370) refines the aggregate completion summary, tracked-course list, untracked-area disclosure and responsive layout. | Complete exact-head CI; merge only if green; verify the Cloudflare deployment and inspect desktop/mobile output. See [Learning Pulse handoff](LEARNING_PULSE_HANDOFF.md). |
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

1. Finish PR #364 from the reconciled ChatGPT/agent-instructions diff; verify exact-head evidence and Cloudflare preview checks.
2. Review PR #370's Learning Pulse experience against the actual learner workflow and its exact-head tests.
3. Review PR #371's Mathematics curriculum gap audit; distinguish findings from user-facing implementation.
4. Complete the branch-to-PR inventory, separating merged source branches, backup checkpoints, superseded branches and salvageable unmerged work.
5. Audit the Bookkeys/Lectern splitter family, using PR #357 as the current mainline foundation and assessing the user's chapter-splitter open-source reference.
6. Reconcile Competitive Programming's older branch/PR chain against current main, starting with issue #297's dependency map and merged exact-tag logic.
7. Triage current Probability, Linear Algebra, Logical Reasoning, Statistics and Metallurgy workflow failures; separate known baseline issues from regressions.
8. Reconcile remaining Probability, Metallurgy, Mathematics/Statistics, Quant and shared-learning branches; correct stale handoffs and update Cloudflare verification.
9. Convert the recovered work into a prioritised integration queue; avoid starting parallel replacements until the salvage audit is understood.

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


## Bookkeys incident update — 14 December 2026

- Current main baseline: `de1e593475878bd03f48748baf956b0e8ccaf596`.
- Exact pre-edit state preserved at `backup/bookkeys-pre-production-iframe-recovery-main-20261214`.
- Active recovery branch: `fix/bookkeys-production-iframe-recovery-main-20261214`.
- PR #376 was not merged wholesale because it diverged from main (6 ahead / 5 behind); its relevant production-path Playwright work is being reapplied selectively.
- Cloudflare run #49303702355 was a successful no-op: Linear Algebra freshness check blocked all build/stage/deploy/verification steps. PR #383 subsequently changed the Linear Algebra export publication flow to a generated PR and enabled deployment on changes under `linear-algebra/**`.
- Recovery acceptance: exact-head migration checks pass; the production-path browser test renders the actual host iframe; the generated Linear Algebra export PR is merged; Cloudflare deployment completes; deployed iframe browser verification passes.
- No browser storage, IndexedDB, books, annotations, progress, reward state, Supabase records, or legacy backup data is modified.
