# Consistent study workspace — 24 December 2026

## User outcome

Across the academic study sections, learners should reach the actual chapter, lesson or question quickly. The introduction should orient without occupying the first screen. Topic-wise practice should be organised by chapter, and opening any question must retain access to the complete selected chapter queue.

## Reuse decision

- **Decision: Borrow.** Extend the existing discipline-owned Probability, Linear Algebra and Logical Reasoning lesson/question stores, their existing Practice components, deep-link state, and shared shared/studies/learner-experience.css.
- Preserve each discipline's question schema, IDs, player adapter, progress/bookmark/mistake/test stores and offline contracts. No parallel question registry, state store, route architecture, package or hosted service.
- Shared styling is applied through the already imported learner-experience stylesheet; no new styling framework or dependency.

## Implemented

- Removed two more duplicate Practice controls across Probability, Linear Algebra and Logical Reasoning: the “Hide Attempted” toggle duplicated the “Unattempted” value in Attempt status, so the toggle is gone; the current Review destination is also hidden from its own Review disclosure (for example, Bookmarked questions does not link to itself).

- Reduced the vertical footprint and headline scale of the Probability, Linear Algebra and Logical Reasoning course introductions. Applied consistent compact sizing to shared study landing heroes, the Statistics entry surface and Mathematics hub hero. Calculus now loads the same shared stylesheet, including its existing compact study-hero rules.
- Unified all three question workspaces on one compact toolbar: Browse chapters is a low-emphasis action; bookmarks, mistakes and test history live under Review; the old six-item peer navigation, Practice overview dashboard and floating Analysis action are removed. Progress remains in its existing study section. Logical Reasoning retains its compact offline question-set action and accessible control labels.
- Simplified the practice toolbar further: removed the separate “What to practise” scope selector and the duplicate Topic dropdown inside the question filters. `Browse chapters` is now the only chapter/topic navigation control; it expands the ordered sequence → chapter → question list. The question list keeps only status/difficulty/sort filters and one Review disclosure. The player queue is the full selected scope, unaffected by display filters. The redundant `Hide Attempted` toggle is removed because Attempt status already has an `Unattempted` option; Review also hides the destination currently open.
- Removed duplicate study destinations across Probability, Linear Algebra and Logical Reasoning: the redundant Learn/Practice/Progress header shortcuts, the second Topic map chapter outline, the footer Browse course outline action and the hero Experiments shortcut. The Study mode tabs are now the single top-level destination switch; chapter navigation remains in one responsive chapter navigator (desktop tree / mobile disclosure), and lesson modes remain nested inside the selected chapter.
- Narrowed lesson reading to a 72ch measure with a 1.8 line-height, and constrained display equations to their own horizontally scrollable reading region through the shared learner-experience stylesheet.
- Restored a chapter-organised topic-wise question view in Probability, Linear Algebra and Logical Reasoning. It groups chapters by sequence, shows question/attempt counts and compact progress, and expands each chapter into an ordered list of its actual questions. Chapters with no questions remain visible but non-interactive instead of silently omitted.
- Each question row opens the player at that question with the entire chapter queue available; the chapter list and question rows remain in the same practice flow. A compact Browse chapters action exposes this hierarchy without restoring a peer tab.

## Progressive workspace navigation

The former top-level tabs made Lessons, Progress and Experiments look equally important and occupied a full navigation row. A new shared `shared/studies/StudyWorkspaceMenu.ts` replaces them across Probability, Linear Algebra and Logical Reasoning.

- Lessons remains the default workspace.
- One compact `Study progress` action opens progress; when a secondary view is open, the primary action becomes `Back to lessons`.
- `More` exposes the one remaining secondary destination (Experiments or Study progress), and selecting it closes the disclosure.
- The same short `Study workspace / Study` heading and tighter bottom spacing are used across the three subjects.
- The shared CSS keeps the controls small, keyboard-focusable and consistent with the existing learner-experience theme. It does not add routes, state stores or dependencies.

The structural test exercises all three menu states, selection callbacks, disclosure closing, the compact CSS contract and adoption by all three subject pages. P6 runs on the preceding code snapshot verified the menu implementation with 35 study-mode assertions; the most recent heading-only assertions are part of the newer exact-head run set.


- Fixed the practice queue defect across all three question workspaces: the visible question list can be narrowed by attempted status, difficulty or topic, but opening a question now constructs the player queue from the complete selected chapter/scope (or the explicitly selected topic), not the already filtered display list. Sorting remains respected.
- Added scope=topic|rank|all deep-link parsing so chapter rows open the intended question set.
- Existing question IDs, lesson IDs, answer records, attempts, bookmarks, mistake classifications, tests, progress stores and offline data remain unchanged.

## Root cause

QuestionList rendered a filtered list, then passed only that list's keys to the player. That made display filters silently remove questions from the practice session itself. The player queue is now built from the full selected scope; status and difficulty filters narrow only the visible list and never remove questions from the active practice session. Chapter changes are handled by the single Browse chapters navigator.

The previous topic-wise view was a two-column card grid built from lessons.filter(lesson => lesson.quiz.length). It did not present a chapter hierarchy and omitted chapters without a local quiz. The replacement is an ordered chapter list grouped by sequence, with empty chapters visible and accurately marked.

## Files changed

- combinatorics/index.html and guesstimation/index.html (shared learner styling and sidebar cleanup)
- game-theory/index.html (shared styling and navigator cleanup)
- shared/studies/learner-experience.css (compact standalone Mathematics hero/prose rules)
- shared/studies/study-utility-nav.test.mjs and study-mode-tabs.test.mjs (cross-section structure and disclosure contracts)
- Linear Algebra/Logical Reasoning/Probability Studies landing pages (collapsed progress and duplicate destination cleanup)
- statistics-source/app/page.tsx (single chapter entry point)
- calculus/index.html (one end-of-content lesson navigator)
- probability-source/app/components/Practice.tsx, app/page.tsx, app/practice/page.tsx, app/globals.css
- linear-algebra-source/app/components/Practice.tsx, app/page.tsx, app/globals.css
- logical-reasoning-source/app/components/Practice.tsx, app/page.tsx, app/globals.css
- shared/studies/learner-experience.css
- shared/studies/study-mode-tabs.test.mjs
- calculus/index.html (loads the shared learner-experience stylesheet)
- mathematics/index.html (removes duplicate Home/Study breadcrumb and footer routes)
- tooling/web-quality/audit-calculus.mjs (uses the single surviving lesson-navigation controls)
- docs/PROJECT_TRACKER.md and this handoff.

- Removed duplicate global Study/back links from standalone Calculus, Game Theory, Combinatorics and Guesstimation sidebars/breadcrumbs. The global site navigation is the canonical route back to Studies; course-specific sidebars now contain only their actual lesson/topic navigation and distinct tools.

## Wider Mathematics workspace consistency — 24 December 2026

**Reuse decision: Borrow.** The existing `shared/studies/learner-experience.css` is the shared visual contract; each subject retains its existing content model and learning controls.

- Combinatorics and Guesstimation now load the shared learner stylesheet, use the compact hero/readable prose treatment, and no longer repeat global Studies/Lectern destinations in a second sidebar group. Their local `Browse lessons` disclosure and existing lesson/quiz/practice workflows remain.
- Game Theory loads the shared stylesheet and uses the compact hero and 72ch introduction measure. Its searchable `Browse topics` navigator remains the topic-selection control; redundant global Study/back destinations and the second Previous/Next topic control pair are removed.
- Quant Trading now loads the same framework-neutral learner stylesheet for disclosure and keyboard-focus treatment. Its HFT career introduction and next-action card are slightly shorter, while its diagnostic, recommended career sequence, full topic library and specialist career workflow remain intact; it is not converted into a generic lesson/player tab interface.
- Logical Reasoning's root layout now imports `learner-experience.css` as well. This closes a coverage gap where the Studies landing page had received local compact styles but nested LR lesson routes had missed the shared typography, reading-width, equation-overflow and focus rules.
- Calculus keeps its existing single Previous/Next lesson pair after the lesson content; the duplicate pair above the lesson was removed. Its lesson data, quiz, depth sections and offline copy remain.
- Statistics keeps the chapter list as its one chapter entry point; the duplicate `Start with chapter 1` link was removed.
- Linear Algebra, Probability and Logical Reasoning now present the detailed Study progress panel as a collapsed disclosure, matching the same first-screen density. The summaries read the existing discipline progress records; no progress store or data is changed. Duplicate `Course` and `Limitless` links to the same destination were removed from the Linear Algebra and Logical Reasoning archive headers.
- Metallurgy remains deliberately outside this blanket styling/navigation pass because it owns a distinct course interface.

The updated structural tests cover shared stylesheet adoption for Calculus, Statistics, the Mathematics hub, Combinatorics, Guesstimation, Game Theory, Quant Trading, Humanities, Computer Science and the three question-bank app roots; compact Quant career sizing; duplicate sidebar/header destinations; the single Statistics chapter entry point; the standalone reader navigation; and collapsed progress disclosure across all three question-bank subjects. This is presentation/navigation only: no new question registry, progress schema, package or service.

- The Mathematics hub no longer repeats the global Home/Study destinations in a breadcrumb or footer; the global header remains the single route to Studies.

- A later browser-quality run exposed one stale test selector after removing the duplicate Calculus Previous/Next row: the audit still queried `#calculus-next` / `#calculus-previous`, although the rendered page correctly retained only the bottom pair. Updated `tooling/web-quality/audit-calculus.mjs` to use `#calculus-next-bottom` / `#calculus-previous-bottom`, and added regression assertions tying the page and audit selectors together. The selector correction is committed; a fresh exact-head browser-quality result is still pending. Do not treat the older browser-quality failure as resolved until that job passes.

- A fresh exact-head Logical Reasoning offline acceptance run then found one stale selector in `tools/typing-next-source/scripts/audit-logical-reasoning-offline.mjs`: it still attempted to choose “All questions” through the removed `What to practise` dropdown. Updated it to open Browse chapters and then select All questions. A structural assertion now keeps the browser audit aligned with the single chapter navigator.

## Validation boundary

- **Latest branch head:** `1af9c12b5e25128f592374653e20eb96f36fa715`. Its parent code/test head is `4c0aa61d6491cb6d6d4b9aaf7f78e52f5b5a84c7`; the latest commit changes only this handoff. The code changes were tested on the immediately preceding exact head.
- **P6 / shared UI tests:** P6 run [#51532555440](https://github.com/guiltythreee/Limitless/actions/runs/51532555440) passed the shared study mode tests, including the new progressive-menu behavior; the output recorded 35 study-mode assertions. The later run [#51533237820](https://github.com/guiltythreee/Limitless/actions/runs/51533237820) was cancelled while another docs-only commit updated the handoff. The newer compact-heading assertions are on the current head and await an uninterrupted exact-head P6 run.
- **Probability:** build, TypeScript, static export verification and downloaded-lesson offline browser acceptance passed [#51533237746](https://github.com/guiltythreee/Limitless/actions/runs/51533237746).
- **Linear Algebra:** build, type-check, static export verification and downloaded-lesson offline browser acceptance passed [#51533237766](https://github.com/guiltythreee/Limitless/actions/runs/51533237766).
- **Logical Reasoning:** type-check, static build and export verification steps passed in [#51533237879](https://github.com/guiltythreee/Limitless/actions/runs/51533237879). That run was cancelled during Playwright installation before its per-app offline browser step. The standalone disconnected-use acceptance workflow passed [#51533237881](https://github.com/guiltythreee/Limitless/actions/runs/51533237881); a fresh Logical Reasoning-specific offline browser run is still required.
- **Shared engine and broad contracts:** shared study engine and cross-time-zone Probability parity passed [#51533238034](https://github.com/guiltythreee/Limitless/actions/runs/51533238034). The generated Studies catalogue, Probability P6 type-check and the current app builds passed in [#51532555440](https://github.com/guiltythreee/Limitless/actions/runs/51532555440). The guideline checks introduced on current main passed [#51533237930](https://github.com/guiltythreee/Limitless/actions/runs/51533237930).
- **Practice queue TypeScript root cause:** earlier exact-head type checks found missing `queuePool` and `isFiltered` declarations in the Linear Algebra / Logical Reasoning list component, causing callback parameters to lose inference. The definitions are now explicit in all three subject components. Probability and Linear Algebra type-check/build; Logical Reasoning's current type-check and static build steps passed.
- **Deployment gate:** static-asset policy passed and Cloudflare deploy was skipped [#51533237907](https://github.com/guiltythreee/Limitless/actions/runs/51533237907). No export publication or Worker deployment occurred.
- **Non-production staging:** the previous five-module export staging and Wrangler dry-run passed [#51478853994](https://github.com/guiltythreee/Limitless/actions/runs/51478853994). The newest staging run [#51533238044](https://github.com/guiltythreee/Limitless/actions/runs/51533238044) was cancelled during a later PR update; no production publication occurred.
- **Open-source tooling:** prior complete browser-quality run [#51460013579](https://github.com/guiltythreee/Limitless/actions/runs/51460013579) passed. Subsequent runs were cancelled by the runner during browser-quality, not reported as browser test failures. This workflow does not replace visual review of these study pages.
- **Visual acceptance:** rendered desktop/mobile review remains pending because the connected browser session is unavailable. No screenshot-based visual pass is claimed.
- **Mainline:** the branch is one commit behind current `main` due the guideline-index merge (#1405). The new Guideline checks passed on the PR merge ref. No code conflict has been observed; keep the PR draft until final exact-head checks and visual acceptance are complete.
- **Backups:** `backup/pr1409-unified-practice-validated-20261224`, `backup/pr1409-before-math-surface-consistency-20261224`, `backup/pr1409-before-final-study-progress-disclosure-20261224`, `backup/pr1409-before-offline-contract-fixes-20261224`, `backup/pr1409-before-header-anchor-contract-fix-20261224`, `backup/pr1409-before-logical-practice-tab-audit-fix-20261224`, `backup/pr1409-before-quant-shared-experience-20261224`, `backup/pr1409-before-quant-intro-compaction-20261224`, `backup/pr1409-before-logical-reasoning-shared-styles-20261224`, `backup/pr1409-before-study-section-hierarchy-20261224`, `backup/pr1409-before-progressive-workspace-test-correction-20261224`, and `backup/pr1409-before-final-study-workspace-density-20261224`.
- No new dependencies, hosted services, learner-data stores, storage keys, content migrations or changes to existing question/lesson IDs.

## Next action

Run the final P6/structural checks and a Logical Reasoning-specific offline browser acceptance on the new exact head. Then complete rendered desktop/mobile review of the compact introductions, progressive workspace menu, reading measure, expanded chapter question lists, Review disclosure, collapsed progress disclosure and filtered-list-to-full-queue navigation. Keep the PR draft and do not deploy.