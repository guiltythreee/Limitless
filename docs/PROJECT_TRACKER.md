# Limitless project tracker

**Last updated:** 2026-12-14 17:50 UTC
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
- **Main baseline observed:** `9159757a5e0cac5325fe6942cfa35736ca7bbf18` (2026-12-14; includes the Computer Science/CP content-ownership policy from PR #425 and the CS/CP coverage audit from PR #426).
- **Latest successful Cloudflare production deployment:** [Run #49342719067, attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49342719067) on `5240e784`. Attempt 1 deployed Worker/static assets and passed route checks but its final Bookkeys iframe smoke saw three transient chunk 404s. Attempt 2 succeeded, including the iframe smoke and production search-index verification. PR #412 is a small navigation-link change merged after the deployment; it has not changed the Bookkeys source.
- **Open PRs observed:** #435 — Computer Science taxonomy and ICPC Regional Qualification pathway (implementation/validation in progress). PRs #407, #410, #411, #412, #425 and #426 are merged.
- **Static export pipeline blocker:** Build Probability [run #49342719143](https://github.com/guiltythreee/Limitless/actions/runs/49342719143) and Build Logical Reasoning [run #49342719044](https://github.com/guiltythreee/Limitless/actions/runs/49342719044) passed their curriculum validation, TypeScript, Next.js build and export checks, then failed only when attempting to push generated exports directly to protected `main` (GitHub GH006: changes must be made through a pull request). Issue [#420](https://github.com/guiltythreee/Limitless/issues/420) tracks conversion to the existing protected-main export-PR pattern. The generated exports from those runs were not published by those failed jobs.
- PRs #364, #366, #368, #370, #375, #377, #378, #380, #381, #383, #384, #385, #386, #387, #388, #390, #392, #393, #395, #396, #397, #398, #400, #401, #404, #406, #407, #408, #410, #411, #412, #425 and #426 are merged.
- PR #411 exact-head checks passed: Agent PR evidence, Build Probability cloud-sync regression, Build Logical Reasoning and backlog intake. Cloudflare run #49342719067 attempt 2 passed on its merge commit.
- Root instructions: [`AGENTS.md`](../AGENTS.md).
- Product acceptance criteria: [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md).
- Full process: [Engineering operating system](ENGINEERING_OPERATING_SYSTEM.md).

## Agent policy and automatic merge workflow

- **Mandatory reuse skill:** `.agents/skills/reuse-before-build/` vendors the MIT-licensed Reuse Before Build Agent Skill, including its external-candidate and checkpoint references. The upstream files are preserved with their license and exact blob provenance in `UPSTREAM.md`.
- Every substantial implementation, architecture, integration, test-expansion or project-resumption task must load the skill and record a `Take`, `Borrow`, `Build`, `Blocked` or `Needs human approval` decision before implementation. Local code/platform/dependencies are searched before external repositories; external search is only required for a material gap. Small bounded edits are exempt.
- The PR template and Agent PR evidence workflow require an explicit reuse/architecture decision and evidence. PR #411 passed the exact check [run #49342076262](https://github.com/guiltythreee/Limitless/actions/runs/49342076262); this proves the workflow executes and the PR evidence passed.
- **Main is protected and requires PRs.** The Probability and Logical Reasoning export runs were rejected with GH006 when they attempted direct pushes. The latest recorded branch-protection read in this repository tracker showed required status checks empty (`contexts: []`, `checks: []`). A fresh read of the protection endpoint is now denied (403) to the connected GitHub integration, so do not claim the exact required-check list has been revalidated. Issue [#413](https://github.com/guiltythreee/Limitless/issues/413) tracks adding the exact check-run name `Agent PR evidence` as a required status check and reading the setting back.
- The evidence workflow validates PR-description structure, not the truth of research or implementation quality; reviewers must still verify the cited code and actual user outcome.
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
| [#407](https://github.com/guiltythreee/Limitless/pull/407) | Automatic issue/PR intake into Engineering Backlog Project #1 | New and reopened work is added automatically; this workflow intentionally does not backfill existing items. |
| [#410](https://github.com/guiltythreee/Limitless/pull/410) | Corrected Bookkeys production-source and shared PDF handoff | `tools/typing-next-source/` is the production source; do not resume the old preview as if it were the live reader. |
| [#411](https://github.com/guiltythreee/Limitless/pull/411) | Added archived per-handle Codeforces history to cloud-sync allowlist | The separate `limitless.competition.codeforces-learning-accounts.v1` record now uploads/hydrates with the account, not just on the original device. |
| [#412](https://github.com/guiltythreee/Limitless/pull/412) | Updated Quant Trading cross-links to the existing Probability and Game Theory sections | Reuses the current Limitless routes; no new course content was authored by this queue.

## Current active work — Computer Science and Competitive Programming

- Issue [#424](https://github.com/guiltythreee/Limitless/issues/424): PR [#435](https://github.com/guiltythreee/Limitless/pull/435) adds Computer Science to the canonical academic taxonomy with a curated resource route, and an ICPC Regional Qualification team checklist inside the existing CP workspace. Exact-head CI passed on `c0cf07dc73af56587e4efa39883f6da1719abf41`; Cloudflare production verification awaits merge.
- Reuse decision: **Borrow** existing taxonomy/registration/generator/test contracts and existing CP view navigation; add only a distinct ICPC progress key (`limitless.cp.icpc-regional.v1`). No Mathematics, Road to Red, Learning Centre, account, submission or contest-history state is migrated or reset.
- Computer Science course branches remain explicitly planned; the route is a curated resource entry point, not a claim that Limitless-authored CS courses are published. ICPC uses the existing problem/virtual-contest tools; timed readiness simulations remain a team-run workflow rather than a new contest engine.

## Cross-project inventory and immediate reconciliation queue

| Work area | Main source / known location | Existing evidence / branch families found | Next action |
| --- | --- | --- | --- |
| Hub, navigation and deployment | `index.html`, `tools.js`, `worker.js`, `wrangler.jsonc`, `.github/workflows/` | Main deployment #49288304793 and site-nav check #49288304914 succeeded. | Confirm actual live routes when changing the hub; keep Cloudflare as release truth. |
| Bookkeys | `tools/typing-next-source/` (canonical source), `tools/typing/` (production iframe shell), `tools/typing/bookkeys-app/` (generated output) | Latest production deploy [#49342719067](https://github.com/guiltythreee/Limitless/actions/runs/49342719067) attempt 2 passed on main `5240e784`, including Bookkeys build/staging, route/asset verification, real production iframe Playwright smoke and search-index verification. Attempt 1 had three chunk 404s in the iframe; the retry passed without a source/storage change. E2E coverage verifies EPUB import/progress/rewards/reload/backup, populated IndexedDB v1 records/file bytes/artwork without schema upgrade, chapter edits/reload, PDF/TXT import and short viewport layout. | Do not restart or duplicate the migration. Existing source and test suites cover local persistence/reload and backup of localStorage records. Original PDF/EPUB bytes and artwork remain in the browser's `bookkeys-lib` IndexedDB and do not sync to another device; do not imply cross-device book-file portability. Preserve IndexedDB v1, localStorage, library file bytes/artwork, metadata, reading positions, chapter settings, typing progress, rewards, backups and Supabase sync contracts. See [`tools/typing-next-source/README.md`](../tools/typing-next-source/README.md) and the [shared PDF handoff](BOOKKEYS_LECTERN_SHARED_PDF_HANDOFF_2026-12-14.md). |
| Lectern and shared chapter splitting | `shared/pdf/chapter-detection.mjs`, `shared/pdf/chapter-splitter.mjs`, `shared/pdf/chapter-metadata.mjs`; app adapters in `tools/lectern/` and `tools/typing-next-source/` | PRs #351/#357/#406 delivered local PDF page-range splitting, Crossref/Thoth DOI chapter metadata/author attribution and shared bookmark/heading detection. Existing `test-lectern.yml` and Bookkeys migration workflow exercise the shared tests and adapters. No second splitter or GPL code from OpenBookPublishers was imported (GPL-3.0 was rejected for the browser-local architecture). Historical feature branches are diverged and overlap integrated code; only visual branches are potential references. | Do not rebuild the splitter. Remaining acceptance is a representative real publisher PDF plus scanned/irregular/manual-boundary fixtures when such files are available. Keep problem detection separate from chapter detection; preserve all Lectern IndexedDB records, annotations and backups. Classify Lectern visual branches in issue #414 before selective visual salvage. See [Bookkeys/Lectern shared PDF handoff](BOOKKEYS_LECTERN_SHARED_PDF_HANDOFF_2026-12-14.md). |
| Probability | `probability-source/`; generated `probability/` export | Multiple historical `feature/probability-*` and `fix/probability-*` branches are present. | Group branches by user-facing feature; preserve the current production design and identify unmerged work with real value. |
| Metallurgy | `metallurgy-source/`; generated `metallurgy/` export | PR #381 merged the in-course MT200 practice workspace. PR #395 fixed protected-main export publication by adapting the existing Linear Algebra publisher. PR #396 merged the generated `metallurgy/**` export and source marker. Source regression/static export [#49321563674](https://github.com/guiltythreee/Limitless/actions/runs/49321563674) passed; generated export PR [#396](https://github.com/guiltythreee/Limitless/pull/396) merged; production deploy [#49322177298](https://github.com/guiltythreee/Limitless/actions/runs/49322177298) passed on `87e45caf`. The subsequent docs-only deploy [#49323623144](https://github.com/guiltythreee/Limitless/actions/runs/49323623144) also passed. Existing paper/solution files and learner records remain unchanged. See [MT200 practice handoff](MT200_PRACTICE_HANDOFF.md). | Deployment is complete. Obtain direct visual confirmation of `/metallurgy/mt200/` and `/metallurgy/mt200/practice/` in a connected browser; do not alter storage if an issue is reported. |
| Competitive Programming | `competition/`, `codeforces-red/` | PR #298 completed the consolidated per-handle attempt archive, account switching, durable revisions, incremental sync, fail-closed backups/restores, reward archive and reset integration. PR #411 fixed the cloud-sync registration for `limitless.competition.codeforces-learning-accounts.v1`. PR [#435](https://github.com/guiltythreee/Limitless/pull/435) added the ICPC Regional Qualification goal inside the existing CP workspace. PR [#444](https://github.com/guiltythreee/Limitless/pull/444) repaired checklist persistence and added runtime stale-tab/parent-record preservation tests. PR [#445](https://github.com/guiltythreee/Limitless/pull/445) adds the six confirmed methodology/team lessons inside existing CP/ICPC surfaces; exact-head validation is pending. | Preserve Codeforces account history, ratings, submissions, mistake tags, Road to Red progress and Learning Centre completion. ICPC checks remain in the `icpcTeam` subrecord of Competition's existing regional-qualification record; do not add a second key. Issue #424 is the curriculum/lesson closeout; issue #290 remains open until authenticated production account transitions are accepted; issue #414 tracks historical branch-family review. See [CP PR reconciliation handoff](CP_PR_RECONCILIATION_HANDOFF_2026-12-04.md) and [CS/CP coverage audit](COMPUTER_SCIENCE_CP_COVERAGE_AUDIT_2026-12-14.md). |
| Mathematics / Studies catalogue | `shared/studies/academic-taxonomy.json`, `shared/studies/registrations.ts`, Mathematics landing route, `studies-catalog.js` | PRs #368/#369 establish the canonical taxonomy and generated directories; #372 separates route status from curriculum readiness. Current-main read-only audit and handoff are in `docs/MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md` and `docs/ACADEMIC_TAXONOMY_HANDOFF.md`. Probability, Logical Reasoning and Calculus are published; Linear Algebra is partial; Statistics and Game Theory are empty. Calculus has 13 lessons after PR [#401](https://github.com/guiltythreee/Limitless/pull/401), which adds Differential equations through the existing lesson registry. Cross-disciplinary content ownership: PR [#425](https://github.com/guiltythreee/Limitless/pull/425) adds the internal [Mathematics/Quant Trading content-placement policy](CONTENT_PLACEMENT.md), mapping all 48 Quant Trading topics to their canonical owner and defining transfer evidence; no course lessons are moved by that documentation PR. History check: Game Theory's original commit intentionally left syllabus data empty pending user-provided material; Statistics has only its Mean scaffold with an empty lessons array. The old `audit-math-skill-progression` branch targets retired `tools/math-refactored/` and is 1,625 commits behind main; it is not a course-content source. | Before moving any foundational theory out of Quant Trading, apply `docs/CONTENT_PLACEMENT.md`; keep its current Quant lesson available until the Mathematics destination is substantive and verified. Do not invent Game Theory material: wait for user-provided content or explicit authoring direction. Statistics can be developed only as new reviewed content in its existing module registry when authorized. Continue Linear Algebra from sequence 07; Differential equations is now published in Calculus. |
| Quant Trading | `quant-trading/` | The 48-topic curriculum remains owned by `quant-trading/`. PR [#412](https://github.com/guiltythreee/Limitless/pull/412) links Probability and Game Theory to their existing Limitless sections. PR [#425](https://github.com/guiltythreee/Limitless/pull/425) adds the content-placement policy; no Quant lessons have been moved. | Use `docs/CONTENT_PLACEMENT.md` for the canonical Mathematics/Quant boundary. Compare source lessons against actual destination coverage before any transfer; preserve Quant teaching while a Mathematics destination is empty, partial or planned. |
| Humanities | `humanities/` | [Humanities handoff](HUMANITIES_IMPLEMENTATION_HANDOFF.md) says PR #327 merged on 2026-12-12. | Revalidate its deployment and next-content boundary against current main; don't surface internal curriculum planning to learners. |
| Content discovery and global search | `scripts/content-engine.mjs`, `content-engine.config.json`, generated registries | PRs #309–#314 are merged; issue [#311](https://github.com/guiltythreee/Limitless/issues/311) remains open for later relationship UI/reporting milestones. | Correct stale handoff sections, then continue only from the first genuinely incomplete milestone. |
| Shared Studies UI and design system | `shared/studies/`, `studies-design-system/` | [Studies visual system](STUDIES_VISUAL_SYSTEM.md); many prior visual/design-system branches remain. | Identify the single canonical implementation and map incomplete migrations; do not start a parallel design system. |
| Account sync and data integrity | `supabase/cloud-sync.js`, `docs/CLOUD_SYNC_STORAGE_REGISTRY.md`, `competition/codeforces-sync.mjs` | PR #359 merged the explicit storage allowlist, guest/account isolation, durable outbox and fail-closed quota handling; PR #296 enabled the same sync runtime on Metallurgy; PR #298 merged CP per-handle history; PR #411 added the previously omitted archived-account history key and upload/second-device hydration test. Build Probability cloud-sync tests and Agent PR evidence passed on #411; Cloudflare #49342719067 attempt 2 deployed successfully. | The local/test harness proves the registered archive uploads and hydrates, but no authenticated real-user account switch or guest import was performed in production. Keep #290 open until that acceptance is independently completed. Original Bookkeys IndexedDB book files/artwork remain local-only, while registered Bookkeys progress/settings records sync. Do not reset/mutate any user records. |
| Learning Pulse / homepage learning intelligence | `home-learning-intelligence.mjs`, `home-learning-completion.mjs`, `home-dashboard.css`, `index.html` | PRs #363/#367/#370 are merged; #390 borrowed Tabler Core 1.8.2 (MIT) presentation patterns to improve readability without changing Limitless data architecture. P6 and Agent PR evidence passed exact-head checks; latest production deploy [#49322177298](https://github.com/guiltythreee/Limitless/actions/runs/49322177298) passed. No data migration or storage rewrite. See [Learning Pulse handoff](LEARNING_PULSE_HANDOFF.md). | Complete direct desktop/mobile visual acceptance at light/dark themes when a connected browser is available. |
| Shared learning/player/reward infrastructure | `shared/` | Multiple historical shared-learning and reward branches exist. | Identify canonical contracts and active dependents before making shared changes. |

## Stale handoff findings

- `docs/CONTENT_ENGINE_HANDOFF.md` is not a reliable current-status source as written. Its "Current pull request" section still calls PR #314 open and earlier sections identify PR #313's feature branch as active, while the PR search shows #313 and #314 merged on 2026-12-09. Its recorded main baseline (`da165bd...`) is also behind the 2026-12-14 main baseline above. Update it before further content-engine changes.
- `docs/HUMANITIES_IMPLEMENTATION_HANDOFF.md` records PR #327 as merged on 2026-12-12, but its validation/deployment statements still need to be rechecked against current main and the actual Cloudflare run.
- Branch names are not status. A branch may be a merged source branch, a preserved checkpoint, superseded work, or unreviewed implementation. Do not delete any branch based only on age/name.

## Branch reconnaissance — census complete; semantic classification in progress

- GitHub branch enumeration completed on 2026-12-14: 700 branch refs were returned across pages 1–7; page 8 was empty. No branch was deleted, force-updated, or rewritten.
- The census contains large `backup/*` recovery families for Bookkeys, CP, Mathematics, Metallurgy, themes and prior UI changes. Keep these immutable.
- **Bookkeys/Lectern splitter family:** `feature/bookkeys-lectern-chapter-splitting-20261213` (24 commits ahead / 109 behind at comparison) and `feature/doi-chapter-metadata` (22 ahead / 101 behind) overlap source now merged in #351/#357/#406. Classify them as integrated/superseded; do not merge.
- **Lectern visual salvage candidates:** `feature/lectern-reading-room-redesign` (2 unique commits; 2 CSS/tracker paths), `feature/lectern-visual-assets` (7 unique commits; CSS plus SVG assets), and `feature/home-lectern-visuals` (3 unique commits; homepage-only assets/CSS/markup). Preserve as design/asset references. They are not yet approved for application to the live interface; compare actual user experience and existing shared tokens first.
- **CP overlap family:** `feat/cp-preserve-per-account-learning-history`, `fix/cp-account-switch-atomic-validation`, `fix/cp-backup-export-fail-closed`, `fix/cp-preserve-codeforces-attempt-history`, `fix/cp-reset-all-codeforces-account-histories` and `fix/cp-reward-ledger-reject-corrupt-records` all overlap the merged #298 code paths. Preserve as historical source/checkpoints; do not re-merge.
- **Separate CP UI candidates:** `feature/cp-problem-mistake-tags` / `fix/cp-mistake-tag-actions-main` and `feat/cp-problem-log-datetime-attempt-count-20261118` touch separate UI/log behavior and need current-main behavioral review before salvage. Do not port content-like changes from old branches without user direction.
- PR #407 now places newly opened/reopened issues and PRs into Engineering Backlog Project #1, but does not backfill existing branch work. Issue [#414](https://github.com/guiltythreee/Limitless/issues/414) tracks complete branch-to-PR classification and any focused salvage PRs.
- A 700-branch census is not the same as 700 semantic audits. Branch family classification remains incomplete; branch names/age alone are not reasons to delete.

## Required next actions — selected development scope

1. **#2 Architecture enforcement:** repository owner must add the exact `Agent PR evidence` check to main's required status checks in Settings → Branches. Main is protected against direct pushes, but the latest recorded required-check list is empty; current API access to read/write protection returns 403. Track in [#413](https://github.com/guiltythreee/Limitless/issues/413).
2. **#4 Bookkeys/Lectern:** current production Bookkeys deployment and iframe smoke passed on #49342719067 attempt 2. Keep the React source, IndexedDB v1 and browser-local original file blobs intact. Shared splitting/detection/DOI integration is already merged (#351/#357/#406). Remaining technical validation is a real publisher PDF plus scanned/irregular/manual-boundary fixtures when available; do not create a competing splitter.
3. **#5 Data integrity:** PR #411 fixes the missing cloud registry key for inactive CP handle archives and is deployed. Keep issue [#290](https://github.com/guiltythreee/Limitless/issues/290) open until authenticated production account switching, guest import/keep and cross-device CP history are accepted. No user account data was read, reset or rewritten.
4. **#5 release path:** Probability and Logical Reasoning builds pass but their generated-site publishing steps fail by pushing directly to protected main. Convert those workflows to the existing protected-main PR publisher pattern under [#420](https://github.com/guiltythreee/Limitless/issues/420); no generated export was merged by the failed runs.
5. **#6 Ecosystem salvage:** continue exact branch-to-PR and feature-family classification under [#414](https://github.com/guiltythreee/Limitless/issues/414). Do not delete, force-update or wholesale-merge historical branches. Lectern visual and CP mistake-tag/problem-log branches remain selective salvage candidates.
6. **#2 closeout:** read back main's required checks after the owner configures the gate; the exact status check must be visible as required, not merely present on the PR.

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


## Bookkeys production recovery — 14 December 2026

- Current main baseline: `01d829b1fed85e199c7061e837f749b09221de69` (after the generated Linear Algebra export refresh in PR #386).
- Exact pre-edit backup: `backup/bookkeys-pre-production-iframe-recovery-main-20261214` → `de1e593475878bd03f48748baf956b0e8ccaf596`. The earlier checkpoint `backup/bookkeys-pre-production-iframe-recovery-20261214` is also retained.
- Recovery PR [#385](https://github.com/guiltythreee/Limitless/pull/385) merged as `a6d3cb7f19f97b3d12dc9eac3633f5bdc2bc8471`. Stale PR #376 was closed after its useful changes were selectively reapplied.
- The generated Linear Algebra export PR [#384](https://github.com/guiltythreee/Limitless/pull/384) merged as `8b96938c7158ad9cca6700645a864ba03e621034`; deployment #49309856625 passed.
- Exact-head Bookkeys migration run [#49309773487](https://github.com/guiltythreee/Limitless/actions/runs/49309773487) passed all stages: legacy preservation, persistence, chapter splitter/DOI tests, typecheck, static build, full browser suite, production-path build, asset path validation and local iframe smoke.
- Production Cloudflare run [#49310267022](https://github.com/guiltythreee/Limitless/actions/runs/49310267022) passed. It rebuilt and staged the React app, deployed the Worker/static assets, passed Bookkeys route/static asset verification, and passed a Playwright test against the actual production `/tools/typing/` host iframe. The test verified the app shell, hero, demo, Settings control and shelf tabs; no uncaught browser exceptions or failed Next assets were observed.
- Earlier Cloudflare run #49303702355 was a green no-op because a stale Linear Algebra export caused all deploy steps to be skipped. The generated export PR plus fresh deployment resolved that release blocker. The previous screenshot's exact original runtime fault was not captured; the current production state is now verified working by the real-browser smoke.
- No Bookkeys UI, IndexedDB schema, localStorage key, book files, annotations, reading progress, reward state, Supabase records, or legacy backup data was modified. No browser storage was cleared and no user library data was copied.
- **User verification:** hard-refresh `https://limitless.beyondthelimits.workers.dev/tools/typing/`. Confirm existing library entries remain present in the same browser. If the screen is still blank, capture console and failed network requests before any storage action.


## Queue 2, 4, 5 and 6 — verified update, 2026-12-14

- Main `5240e78493c2896626fe6a86ffae1dcf8c207405` includes merged PR #411. Its cloud-sync allowlist, registry documentation and regression fixture now include `limitless.competition.codeforces-learning-accounts.v1`; this was the missing cloud record for inactive Codeforces handles.
- Bookkeys deployment [#49342719067, attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49342719067) passed the production iframe check and production search-index check. The failed first attempt was retried with no code or data changes; the second attempt succeeded.
- The first failed deploy attempt revealed a transient three-chunk 404 during iframe boot. The successful retry is the current production verification. If this recurs, capture network responses before changing app code or browser storage.
- The first attempt also revealed protected-main release failures in the Probability and Logical Reasoning publishers. Issue #420 tracks the required workflow changes.
- PR #412 merged on main after that deployment and changes the navigation links to point at existing sections. It does not change the Bookkeys or PDF code path.
- Backup branches `backup/cp-account-history-cloud-sync-before-fix-20261214` and `backup/queue-2-4-5-6-handoffs-before-refresh-20261214` preserve exact pre-edit code/docs checkpoints. The working branch for these documentation updates remains separate from `main`.
