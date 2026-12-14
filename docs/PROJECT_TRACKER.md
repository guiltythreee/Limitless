# Limitless project tracker

**Last updated:** 2026-12-14 16:13 UTC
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
- **Main baseline observed:** `07744019ab52a31eae2ec9097ea8d17450859ad7` (2026-12-14; includes the merged Lectern homepage-style recovery #400 and Calculus Differential equations publication #401).
- **Latest successful production deployment:** [Cloudflare run #49330767733](https://github.com/guiltythreee/Limitless/actions/runs/49330767733) completed successfully before the latest mainline merges. The current-main deployment after PR #401 is [run #49331499676](https://github.com/guiltythreee/Limitless/actions/runs/49331499676) and was in progress at this tracker snapshot. The workflow builds Bookkeys from `tools/typing-next-source`, stages it at `tools/typing/bookkeys-app/`, then deploys and verifies the production iframe.
- **Recent mainline merges:** PR [#401](https://github.com/guiltythreee/Limitless/pull/401) merged as `07744019ab52a31eae2ec9097ea8d17450859ad7`, publishing Differential equations in Calculus. PR #400 restored the Lectern homepage reading-room styles. PR #397 merged the Mathematics audit/handoff and MT200 release status; stale PR #371 remains closed with its branch preserved.
- PRs #364, #366, #368, #370, #375, #377, #378, #380, #381, #383, #384, #385, #386, #387, #388, #390, #392, #393, #395, #396, #397 and #398 are merged;
- PR #368 merged on 2026-12-14 as `19ed8c2e6320552237a52ac1bd3c4323f8d87c91`; its 10 exact-head checks passed. The latest main deployment and site navigation checks passed, while the current push also reports failures in Probability, Linear Algebra, Logical Reasoning, Statistics and Metallurgy build/regression workflows; triage these independently before their next releases.
- Root instructions: [`AGENTS.md`](../AGENTS.md).
- Product acceptance criteria: [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md).
- Full process: [Engineering operating system](ENGINEERING_OPERATING_SYSTEM.md).

## Agent policy and automatic merge workflow

- **Mandatory reuse skill:** `.agents/skills/reuse-before-build/` vendors Ai-Eastern's MIT-licensed Reuse Before Build Agent Skill, including its external-candidate and checkpoint references. The upstream files are preserved with their license and exact blob provenance in `UPSTREAM.md`.
- Every substantial implementation, architecture, integration, test-expansion or project-resumption task must load the skill and record a `Take`, `Borrow`, `Build`, `Blocked` or `Needs human approval` decision before implementation. Local code/platform/dependencies are searched before external repositories; external search is only required for a material gap. Small bounded edits are exempt.
- The PR template requires a separate `Reuse Decision` evidence record, and the `Agent PR evidence` workflow validates its scope, evidence, explicit decision and Build rationale. This is a structural gate, not proof that the evidence is truthful; reviewers must verify the cited source and actual implementation. It becomes a hard merge gate only when branch protection requires its exact status check.


- Classic branch protection is enabled on `main`; repository auto-merge is enabled. The branch metadata confirms protection is active but required status checks remain empty (`contexts: []`, `checks: []`). The exact workflow check-run name is `Agent PR evidence` (GitHub Actions app). PR #392 extends its validator to require an explicit architecture-reuse decision. The current GitHub integration cannot read/write the branch-protection endpoint (403), so the repository owner must add `Agent PR evidence` to required checks after #392 merges.
- PR #364 established ChatGPT-specific instructions and delegated-agent accountability. PR #375 vendored the MIT-licensed Reuse Before Build skill and expanded the existing evidence workflow; PRs #377/#378 pinned and verified the upstream source. PR #392 ports the stale #382 architecture-reuse enhancement onto current main: the PR template and skill now ask for canonical architecture ownership, contracts/boundaries, extension points, and a reasoned new-build gap; the workflow validates that evidence. Exact-head `Agent PR evidence` checks passed in [run #49317181825](https://github.com/guiltythreee/Limitless/actions/runs/49317181825).
- The evidence workflow checks PR-description structure, not the truth of the research or implementation quality. It is not yet a hard merge gate because branch protection has no required status checks. The `Agent PR evidence` check still needs to be selected in Settings → Branches → main protection → Require status checks to pass. The GitHub integration can inspect branch metadata but cannot access the branch-protection endpoint (403).
- Agents retain repository auto-merge capability; do not require human approvals or create bypass-dependent process assumptions.

## Recent mainline integration snapshot

These PRs were found merged on 2026-12-14 and are part of the recent integration history:

| PR | Integrated work | Why it matters for follow-up |
| --- | --- | --- |
| [#338](https://github.com/guiltythreee/Limitless/pull/338) | Codeforces exact-tag replacement behaviour | Recheck old #285/related branches before reimplementing exact-tag logic. |
| [#351](https://github.com/guiltythreee/Limitless/pull/351) | Shared local PDF chapter splitting for Bookkeys and Lectern | Delivered shared splitting, editable boundaries, bookmark/heading detection and both app integrations. Do not rebuild or cherry-pick its source branch. |
| [#357](https://github.com/guiltythreee/Limitless/pull/357) | Chapter-level author metadata and Crossref/Thoth author-role handling | Adds DOI metadata mapping, chapter-author preservation and an opt-in real-file validation harness. Automated tests passed; one live publisher PDF run remains outstanding. |
| [#358](https://github.com/guiltythreee/Limitless/pull/358) | Source-reviewed MT203 coverage and resource ingestion | Do not restart MT203 ingestion from its older branch; inspect the merged tests, manifests and content first. |
| [#359](https://github.com/guiltythreee/Limitless/pull/359) | Explicit cloud-sync storage registry and guest/account isolation | Reconcile closed #295 and related cloud-sync branches against this mainline implementation. |
| [#360](https://github.com/guiltythreee/Limitless/pull/360) | Mathematics nine-branch architecture | Follow-up #366 placed Game Theory under Applied Mathematics and Quant Trading under Interdisciplinary Paths; #368 adds a validated academic taxonomy map. |
| [#366](https://github.com/guiltythreee/Limitless/pull/366) | Corrected Game Theory and Quant Trading placement in Studies | Preserve the merged academic hierarchy. |
| [#368](https://github.com/guiltythreee/Limitless/pull/368) | Canonical academic taxonomy registry and integrity checks | #369/#371 follow-ups should generate the actual directories and audit curriculum coverage; do not duplicate the taxonomy. |

## Cross-project inventory and immediate reconciliation queue

| Work area | Main source / known location | Existing evidence / branch families found | Next action |
| --- | --- | --- | --- |
| Hub, navigation and deployment | `index.html`, `tools.js`, `worker.js`, `wrangler.jsonc`, `.github/workflows/` | Main deployment #49288304793 and site-nav check #49288304914 succeeded. | Confirm actual live routes when changing the hub; keep Cloudflare as release truth. |
| Bookkeys | `tools/typing/`, `tools/typing-next-source/` | Production is built from `tools/typing-next-source/` and staged by `deploy-cloudflare.yml` at `tools/typing/bookkeys-app/`; the `/tools/typing/` shell loads that app in an iframe. PRs #351/#357 integrate shared PDF chapter splitting and DOI metadata. Bookkeys migration/preservation workflow #49309773487 and production route smoke #49310267022 passed; current Cloudflare main deploy run #49331499676 is in progress after PR #401. Legacy HTML backup remains preserved. | Do not restart or duplicate the reader migration. Preserve IndexedDB v1, localStorage, user files, chapter positions, reading/typing progress, rewards and backup format. Remaining splitter acceptance gap is the optional real DOI-indexed publisher PDF harness. See the corrected source README and chapter-splitting integration handoff. |
| Lectern and shared chapter splitting | `tools/lectern/`, `shared/pdf/` | PR #351 delivered the shared local PDF splitter to Bookkeys and Lectern; PR #357 added Crossref/Thoth DOI mapping and chapter-author preservation. Lectern consumes `shared/pdf/chapter-splitter.mjs` and `shared/pdf/chapter-metadata.mjs` from `tools/lectern/tracker.js`. Historical branches are diverged after squash merges; the stale branch family is not a source to re-merge. | No new splitter build. Run `tools/lectern/tests/test-live-chapter-metadata.mjs` against a real local publisher PDF when one is available; separately reconcile unrelated Lectern visual branches only during a visual task. |
| Probability | `probability-source/`; generated `probability/` export | Multiple historical `feature/probability-*` and `fix/probability-*` branches are present. | Group branches by user-facing feature; preserve the current production design and identify unmerged work with real value. |
| Metallurgy | `metallurgy-source/`; generated `metallurgy/` export | PR #381 merged the in-course MT200 practice workspace. PR #395 fixed protected-main export publication by adapting the existing Linear Algebra publisher. PR #396 merged the generated `metallurgy/**` export and source marker. Source regression/static export [#49321563674](https://github.com/guiltythreee/Limitless/actions/runs/49321563674) passed; generated export PR [#396](https://github.com/guiltythreee/Limitless/pull/396) merged; production deploy [#49322177298](https://github.com/guiltythreee/Limitless/actions/runs/49322177298) passed on `87e45caf`. The subsequent docs-only deploy [#49323623144](https://github.com/guiltythreee/Limitless/actions/runs/49323623144) also passed. Existing paper/solution files and learner records remain unchanged. See [MT200 practice handoff](MT200_PRACTICE_HANDOFF.md). | Deployment is complete. Obtain direct visual confirmation of `/metallurgy/mt200/` and `/metallurgy/mt200/practice/` in a connected browser; do not alter storage if an issue is reported. |
| Competitive Programming | `codeforces-red/` | PR [#338](https://github.com/guiltythreee/Limitless/pull/338) merged exact-tag replacement. Issue [#297](https://github.com/guiltythreee/Limitless/issues/297) remains an integration reference. Many `fix/cp-*`, `feat/cp-*`, `feature/cp-*` and backup branches remain. | Build a dependency/overlap map for history, backup, account switching, revision, rewards, reset and mistake tags. Compare all branches against current main; do not merge stale chains wholesale. |
| Mathematics / Studies catalogue | `shared/studies/academic-taxonomy.json`, `shared/studies/registrations.ts`, Mathematics landing route, `studies-catalog.js` | PRs #368/#369 establish the canonical taxonomy and generated directories; #372 separates route status from curriculum readiness. Current-main read-only audit and handoff are in `docs/MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md` and `docs/ACADEMIC_TAXONOMY_HANDOFF.md`. Probability and Logical Reasoning are published; Calculus and Linear Algebra are partial; Statistics and Game Theory are empty. Calculus PR [#401](https://github.com/guiltythreee/Limitless/pull/401) merged as `07744019ab52a31eae2ec9097ea8d17450859ad7`, publishing Differential equations as a 13th lesson; current-main deployment is running. History check: Game Theory's original commit intentionally left syllabus data empty pending user-provided material; Statistics has only its Mean scaffold with an empty lessons array. The old `audit-math-skill-progression` branch targets retired `tools/math-refactored/` and is 1,625 commits behind main; it is not a course-content source. | Do not invent Game Theory material: wait for user-provided content or explicit authoring direction. Statistics can be developed only as new reviewed content in its existing module registry when authorized. Continue Linear Algebra from sequence 07; Calculus ODE scope is resolved and merged through PR #401. |
| Quant Trading | `quant-trading/` | PR #317 is recorded merged in the recent PR search; older quant lesson/resource branches remain. | Compare remaining topic branches against the current curriculum and resource registry; reuse existing topics before adding duplicates. |
| Humanities | `humanities/` | [Humanities handoff](HUMANITIES_IMPLEMENTATION_HANDOFF.md) says PR #327 merged on 2026-12-12. | Revalidate its deployment and next-content boundary against current main; don't surface internal curriculum planning to learners. |
| Content discovery and global search | `scripts/content-engine.mjs`, `content-engine.config.json`, generated registries | PRs #309–#314 are merged; issue [#311](https://github.com/guiltythreee/Limitless/issues/311) remains open for later relationship UI/reporting milestones. | Correct stale handoff sections, then continue only from the first genuinely incomplete milestone. |
| Shared Studies UI and design system | `shared/studies/`, `studies-design-system/` | [Studies visual system](STUDIES_VISUAL_SYSTEM.md); many prior visual/design-system branches remain. | Identify the single canonical implementation and map incomplete migrations; do not start a parallel design system. |
| Account sync and data integrity | `supabase/` | PR [#359](https://github.com/guiltythreee/Limitless/pull/359) merged the rebuilt key registry/account isolation work; issue [#290](https://github.com/guiltythreee/Limitless/issues/290) remains open as historical risk/acceptance record. | Verify actual merged tests and sign-in choice on main; then update/close issue only when acceptance criteria are proven. |
| Learning Pulse / homepage learning intelligence | `home-learning-intelligence.mjs`, `home-learning-completion.mjs`, `home-dashboard.css`, `index.html` | PRs #363/#367/#370 are merged; #390 borrowed Tabler Core 1.8.2 (MIT) presentation patterns to improve readability without changing Limitless data architecture. P6 and Agent PR evidence passed exact-head checks; latest production deploy [#49322177298](https://github.com/guiltythreee/Limitless/actions/runs/49322177298) passed. No data migration or storage rewrite. See [Learning Pulse handoff](LEARNING_PULSE_HANDOFF.md). | Complete direct desktop/mobile visual acceptance at light/dark themes when a connected browser is available. |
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

## Bookkeys and Lectern chapter splitting — verified 14 December 2026

- **Reuse decision — Borrow the workflow; reject upstream code reuse.** OpenBookPublishers/chapter-splitter is a Python CLI for DOI-indexed publisher PDFs, licensed GPL-3.0 and dependent on PyMuPDF, exiftool and Crossref/Thoth client packages. Do not copy or bundle it into Limitless. Its publisher-metadata workflow informed the feature; the browser implementation is independently implemented.
- **Canonical architecture:** `shared/pdf/chapter-splitter.mjs` owns range validation, page copying, PDF metadata and ZIP output; `shared/pdf/chapter-metadata.mjs` owns optional Crossref/Thoth lookups and page-label mapping. `tools/lectern/tracker.js` and `tools/typing-next-source/src/app/BookkeysApp.tsx` consume the shared modules.
- **User outcomes:** Lectern detects PDF bookmarks/headings, lets users review/edit boundaries, optionally loads publisher DOI metadata and exports chapter PDFs. Bookkeys exports saved/reviewed PDF chapter positions. EPUB keeps its native spine/navigation; TXT stays section-based.
- **Privacy/data:** PDF bytes stay in the browser. Only an optional DOI is sent to Crossref/Thoth. No Bookkeys or Lectern IndexedDB schema, library data, annotations, bookmarks, progress or backups were migrated or rewritten.
- **Merged work:** PR #351 delivered the shared splitter and both app integrations; PR #357 added chapter-author preservation and the live validation harness. Exact commit `7b789e5d8772c2a336b787e25da9d833db5ecefe` passed Bookkeys migration, Bookkeys regression, Lectern, shared study and Cloudflare workflows.
- **Remaining acceptance gap:** `tools/lectern/tests/test-live-chapter-metadata.mjs` has not yet been run with a real local publisher PDF. PR #357 records that the publisher endpoint returned an anti-bot page and the attempted Zenodo file endpoint was inaccessible in that environment. This does not block ordinary bookmark/heading/manual splitting; it leaves real Crossref/Thoth-to-PDF matching unverified.
- **Branch disposition:** `feature/bookkeys-lectern-chapter-splitting-20261213` and `feature/doi-chapter-metadata` are historical/diverged after squash merges and follow-up #357. Do not merge them again. Old Lectern visual branches remain separate work. Preserve all branches; no deletion or bulk cherry-pick.
- **Current source of truth:** production `tools/typing/` loads `bookkeys-app/` in an iframe. `.github/workflows/deploy-cloudflare.yml` builds `tools/typing-next-source` with `/tools/typing/bookkeys-app` as base path, stages generated static output and runs the production iframe browser test. `tools/typing-next-source/README.md` is corrected to reflect this; PR #166 is a closed, unmerged historical migration attempt, not current deployment status.
## Required next actions — in priority order

1. Complete direct desktop/mobile visual acceptance for Learning Pulse in light and dark themes when a connected browser is available.
2. Visually confirm the deployed MT200 learner flow at `/metallurgy/mt200/` and `/metallurgy/mt200/practice/?paper=I`; deployment and static export checks passed, but direct visual inspection remains pending.
3. Do not author Game Theory content until the user supplies curriculum material or explicitly authorizes creation; its only curriculum-data commit intentionally left the syllabus empty.
4. When content work is authorized, establish a substantive Statistics foundation inside `statistics-source/app/content/modules/`; the current Mean module is only an empty scaffold.
5. Audit the Linear Algebra sequence 07–00 backlog without changing its six current lessons. Complete checks and merge Calculus PR #401; it adds ODEs as a 13th lesson without changing the existing 12.
6. Continue the branch-to-PR inventory and Competitive Programming branch-chain audit. Bookkeys/Lectern chapter splitting is already integrated and deployed; do not create a second splitter.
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
