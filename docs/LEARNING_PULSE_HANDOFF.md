# Learning Pulse — implementation handoff

**Last updated:** 2026-12-15 13:55 IST  
**Status:** Compact homepage footprint refinement is merged and deployed to Cloudflare in commit `0bb7b096c6259f4bdb4828204a9f3b49d1f9ed03`. The final production deployment, route/assets checks, Bookkeys iframe browser check and production search-index verification passed in run [#49501424649](https://github.com/guiltythreee/Limitless/actions/runs/49501424649). Manual side-by-side visual acceptance at desktop/mobile widths in light/dark themes remains outstanding.  
**Repository:** `guiltythreee/Limitless`  
**Production target:** Cloudflare Worker — https://limitless.beyondthelimits.workers.dev  
**Implementation PR:** [#370 — Make Learning Pulse progress clearer and easier to scan](https://github.com/guiltythreee/Limitless/pull/370) — merged as `2070d30ab7afdc0d3599b5b0921d68dea6cfb0f4`.  
**Deployment pipeline PR:** [#383](https://github.com/guiltythreee/Limitless/pull/383) — merged as `de1e593475878bd03f48748baf956b0e8ccaf596`.  
**Generated Linear Algebra export PR:** [#384](https://github.com/guiltythreee/Limitless/pull/384) — merged as `8b96938c7158ad9cca6700645a864ba03e621034`.  
**Fail-closed deployment and production smoke hardening:** [#385](https://github.com/guiltythreee/Limitless/pull/385) — merged; main code commit `a6d3cb7f19f97b3d12dc9eac3633f5bdc2bc8471`.  
**Current main:** `8e3f19c52f4d60bdf396e19f15ebdc05f40ee55f` after documentation-only PR #388.  
**Latest fully successful production deployment:** [Cloudflare run #49310267022](https://github.com/guiltythreee/Limitless/actions/runs/49310267022), on main `a6d3cb7f`.  
**Linear Algebra source marker:** `de1e593475878bd03f48748baf956b0e8ccaf596`.  
**Original feature branch:** `feature/home-learning-pulse-clarity-20261214`  
**Backup branch:** `backup/home-learning-pulse-before-clarity-20261214`

## Product outcome

A learner should understand, at a glance, how much of the explicitly tracked syllabus is complete, the exact lesson count behind the percentage, what remains, and which practice topics need attention. Course completion must never be conflated with practice activity, concept mastery, or checklist ticks.

## Existing work retained

- [#363](https://github.com/guiltythreee/Limitless/pull/363) supplied the side-by-side homepage redesign.
- [#367](https://github.com/guiltythreee/Limitless/pull/367) corrected the underlying completion semantics and separated explicit lesson completion from practice, mastery, and CP checklist activity.
- The current work reuses the generated Studies catalogue, `buildCompletionOverview()`, existing localStorage records, Codeforces archive-aware reader, CP checklist, practice-history adapters, homepage panel and theme system. No new tracker backend or third-party charting library is introduced.

## Current completion coverage

Only curricula with explicit canonical lesson-completion lists contribute to the aggregate completion percentage:

| Curriculum | Canonical lesson count | Progress source |
| --- | ---: | --- |
| Probability | 57 | `hc3-progress-v3.completed` |
| Linear Algebra | 6 | `la-progress-v1.completed` |
| Logical Reasoning | 30 | `lr-progress-v1.completed` |

The Learning Centre checklist is shown separately because its measure is checked learning steps, not a curriculum's canonical lesson count. Metallurgy currently records practice activity but not confirmed lesson completion. Statistics, Calculus, Quant Trading, Game Theory, Humanities and other untracked study areas must not be assigned estimated or zero-percent course completion. Keep them grouped under “Other study areas” until their own canonical completion sources are available.

The overall percentage is a lesson-count-weighted percentage across tracked curricula whose saved records are readable. The UI must state the included tracked scope. Unreadable records are excluded and disclosed. When no readable tracked course exists, show no percentage and no fictitious remaining-lesson count.

## PR #370 changes

- A prominent overall syllabus-completion figure with an accessible progress bar and explicit completed/total lesson count.
- Compact, scan-friendly progress rows for tracked courses.
- A collapsed “Other study areas” section for curricula with no explicit completion record.
- A clearly separate CP Learning Centre checklist marked “CHECKLIST · NOT SYLLABUS”.
- Separate practice activity/mastery, next-practice recommendations and repeated-mistake patterns.
- Responsive two-column desktop composition, stacking for narrower screens; light/dark theme handling.
- Consolidated the duplicate Learning Pulse CSS into one canonical style section.
- Preserved storage keys, local progress data, grading, routes and module-owned state. This is a read-only presentation change.

## Validation and release

**Release status: merged and deployed.**

- PR [#370](https://github.com/guiltythreee/Limitless/pull/370) merged the Learning Pulse experience on 2026-12-14. It preserves the canonical completion sources and separates syllabus completion from practice activity, mastery and checklist progress.
- PR [#383](https://github.com/guiltythreee/Limitless/pull/383) changed the Linear Algebra export publisher to respect protected `main`; PR [#384](https://github.com/guiltythreee/Limitless/pull/384) merged the regenerated static export. The source marker in that export matches the source build commit.
- PR [#385](https://github.com/guiltythreee/Limitless/pull/385) changed stale Linear Algebra exports from silent deployment skips into explicit failures and added production Bookkeys iframe browser verification.
- Build Linear Algebra run [#49309377277](https://github.com/guiltythreee/Limitless/actions/runs/49309377277) passed reward tests, learning adapter/intelligence tests, curriculum validation, TypeScript, the Next.js production build and static-export verification. It pushed the generated output to `automation/linear-algebra-export`, but GitHub rejected the workflow's attempt to create a PR because the repository setting does not allow GitHub Actions to create pull requests. PR #384 was then created through the GitHub integration and merged after validation. **Future export refreshes still require either enabling “Allow GitHub Actions to create and approve pull requests” or manually opening the PR from that automation branch.**
- The export PR passed Content Processing Engine [run #49309586632](https://github.com/guiltythreee/Limitless/actions/runs/49309586632) and Agent PR evidence gate [run #49309696586](https://github.com/guiltythreee/Limitless/actions/runs/49309696586).
- Cloudflare run [#49309856625](https://github.com/guiltythreee/Limitless/actions/runs/49309856625) deployed the regenerated Linear Algebra export and passed the route and production search-index checks.
- Latest fully successful production run [#49310267022](https://github.com/guiltythreee/Limitless/actions/runs/49310267022) on `a6d3cb7f` passed the Linear Algebra freshness guard, Cloudflare Worker/static-assets deployment, deployed route checks, production Bookkeys iframe browser test and production search-index verification.
- The subsequent documentation-only PR #387 advanced main to `251bf863` without changing homepage code or static assets. Its redundant deployment run [#49310894233](https://github.com/guiltythreee/Limitless/actions/runs/49310894233) successfully deployed the Worker and passed route/static-asset checks, but the Bookkeys iframe browser smoke failed on that later run; this is a Bookkeys-only check, not a Learning Pulse code change.
- Current `index.html` contains the revised Learning Pulse subtitle and the `learning-intelligence` homepage panel. Existing localStorage keys, saved progress, grading, routes and module-owned data were not migrated or rewritten.

**Remaining visual acceptance:** automated UI-contract and production deployment checks passed, but a direct desktop/mobile visual inspection of the Learning Pulse panel was not possible in this session because no connected browser was available and the production URL could not be fetched from the tool environment. Do not claim pixel-level visual sign-off until that inspection is done.

## MIT dashboard-pattern adoption — PR #390

A separate, scoped readability refinement now borrows Tabler Core 1.8.2 (MIT) card, metric and progress presentation patterns. The existing Limitless rendering, completion calculations, activity adapters, theme system and localStorage contracts remain the owners.

- Upstream: `tabler/tabler`, release `v1.8.2` / `@tabler/core@1.8.2`, pinned to its signed release commit `b040224aced2f74246ad65f7e0217a9fa22c7a9e`.
- Decision: **Borrow** its composable card/progress hierarchy and accessible bar treatment; adapt into scoped Limitless CSS. No package, JavaScript runtime, Bootstrap layer or chart framework is added.
- Inspected behavior: `shared/ui/Progress.astro`, `Card.astro`, `CardBody.astro`, `ProjectProgress.astro`, the progress/card SCSS and `preview/pages/progress.astro`. The upstream root MIT license is preserved in `third-party-licenses/TABLER-MIT.txt`.
- Alternatives: the screened activity heatmap and Cal-Heatmap were not adopted; the former had an incomplete license receipt and the latter was unnecessary/heavier. Limitless already owns activity-day aggregation in `shared/studies/activity.mjs`.
- Actual change: Learning Pulse text sizes and spacing increased; key typography minimums are enforced in `scripts/test-learning-intelligence-ui-contract.mjs`.
- Branch: `feat/learning-pulse-mit-ui-adoption-current-main-20261214`; pre-edit backup remains `backup/learning-pulse-pre-mit-adoption-20261214`.
- Validation: P6 Learning Player Contract Types run [#49313671114](https://github.com/guiltythreee/Limitless/actions/runs/49313671114) passed all five jobs on the application/test snapshot at commit `fbc056f367856d040f1ae14a9a435c58cf6d19be`, including the Learning Pulse UI contract with the new typography guard. Agent PR evidence [#49313671196](https://github.com/guiltythreee/Limitless/actions/runs/49313671196) also passed on that snapshot. The subsequent handoff/tracker-only commits do not change application or test files. Cloudflare deployment and desktop/mobile dark/light visual acceptance remain pending. Progress model, storage keys and user records are unchanged.

The broader repository-wide OSS adoption audit remains a separate ongoing activity; this PR is the first concrete UI adoption rather than another policy change.

## Deferred

The broader repository-wide enforcement of open-source reuse audits is now in place as agent policy; the remaining work is to apply it to more product areas.


## Homepage footprint correction — 2026-12-15

**User-reported issue:** Learning Pulse was visually oversized on the homepage and exposed too many simultaneous metrics, creating unnecessary cognitive load.

**Root cause:** The homepage rendered the full analytics surface inline: aggregate completion, per-course cards, CP checklist, up to three practice recommendations, per-discipline practice activity, and recurring-mistake analysis. The previous two-column dashboard and large summary were all visible by default.

**Reuse decision: Borrow.** Keep the existing completion projection, activity adapters, course cards, practice recommendations, mistake analysis, theme tokens and storage contracts. Do not add another dashboard, state store, library or dependency. Recompose the existing read-only output into one compact headline snapshot and native collapsed disclosure for the detailed breakdown.

**Experience change:**
- Homepage default view shows one compact syllabus-completion figure, explicit completed/total lesson count, a small progress bar, remaining tracked lessons and practice-attempt count.
- Course-by-course progress, CP checklist, recommendations, activity/mastery and repeated mistakes remain available under “View learning details”, collapsed by default.
- Simplified the panel description and reduced outer spacing/visual weight at desktop and mobile widths.
- Existing detail content remains intact; no progress is hidden from its owning discipline pages.

**Preservation:** No localStorage keys, IndexedDB, Supabase records, progress calculations, completion semantics, grading, routes or source curriculum content changed. Rendering remains read-only.

**Branch:** `fix/home-learning-pulse-compact-homepage-20261215`; pre-edit checkpoint: `backup/home-learning-pulse-pre-compact-20261215`; base: `beef63d461046269907acf2984d5e44afa5c3fdb`.

**Validation:** P6 run [#49495519996](https://github.com/guiltythreee/Limitless/actions/runs/49495519996) passed, including `scripts/test-learning-intelligence-ui-contract.mjs` (all assertions passed); Content Processing Engine [#49495519880](https://github.com/guiltythreee/Limitless/actions/runs/49495519880), Site navigation [#49495519937](https://github.com/guiltythreee/Limitless/actions/runs/49495519937), Site-wide Search [#49495520043](https://github.com/guiltythreee/Limitless/actions/runs/49495520043), and Agent PR evidence [#49495745141](https://github.com/guiltythreee/Limitless/actions/runs/49495745141) passed. Direct desktop/mobile light/dark visual acceptance and Cloudflare production verification remain pending; do not claim visual sign-off before those checks.


## Production release — 2026-12-15

- Learning Pulse implementation merged in PR [#504](https://github.com/guiltythreee/Limitless/pull/504), merge commit `0bb7b096c6259f4bdb4828204a9f3b49d1f9ed03`.
- The Cloudflare export-freshness guard correctly detected that shared academic architecture changes had invalidated the five generated exports. Refreshed and merged export PRs [#503](https://github.com/guiltythreee/Limitless/pull/503), [#505](https://github.com/guiltythreee/Limitless/pull/505), [#506](https://github.com/guiltythreee/Limitless/pull/506), [#507](https://github.com/guiltythreee/Limitless/pull/507) and [#508](https://github.com/guiltythreee/Limitless/pull/508); the guard was not bypassed.
- Final main commit: `2d33a8892e3a4bec283786c5150b9b7fc822adea`.
- Cloudflare deployment run [#49501424649](https://github.com/guiltythreee/Limitless/actions/runs/49501424649) completed successfully: all five source/export freshness checks, Bookkeys install/build, content registry build/validation, route validation, Studies/navigation interoperability, search-index compatibility, Cloudflare deploy, production Bookkeys route/assets verification, Bookkeys iframe browser verification and production search-index verification passed.
- Production URL: https://limitless.beyondthelimits.workers.dev
- Limitation: the connected local browser was unavailable for a separate manual visual review at desktop/mobile widths and light/dark themes. Automated UI contract and production checks passed; do not claim manual visual sign-off.
