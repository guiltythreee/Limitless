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
- Simplified the practice toolbar further: removed the separate “What to practise” scope selector and the duplicate Topic dropdown inside the question filters. `Browse chapters` is now the only chapter/topic navigation control; it expands the ordered sequence → chapter → question list. The question list keeps only status/difficulty/sort filters and one Review disclosure. The player queue is the full selected scope, unaffected by display filters.
- Removed duplicate study destinations across Probability, Linear Algebra and Logical Reasoning: the redundant Learn/Practice/Progress header shortcuts, the second Topic map chapter outline, the footer Browse course outline action and the hero Experiments shortcut. The Study mode tabs are now the single top-level destination switch; chapter navigation remains in one responsive chapter navigator (desktop tree / mobile disclosure), and lesson modes remain nested inside the selected chapter.
- Narrowed lesson reading to a 72ch measure with a 1.8 line-height, and constrained display equations to their own horizontally scrollable reading region through the shared learner-experience stylesheet.
- Restored a chapter-organised topic-wise question view in Probability, Linear Algebra and Logical Reasoning. It groups chapters by sequence, shows question/attempt counts and compact progress, and expands each chapter into an ordered list of its actual questions. Chapters with no questions remain visible but non-interactive instead of silently omitted.
- Each question row opens the player at that question with the entire chapter queue available; the chapter list and question rows remain in the same practice flow. A compact Browse chapters action exposes this hierarchy without restoring a peer tab.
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

- **Previously validated baseline:** `0017c6ab8e5dcf9cccd6407859b23be9d55bf10b`. Later navigation and browser-audit follow-ups are committed after that baseline and require fresh exact-head validation on `feat/probability-focused-study-workspace-20261224`.
- **P6 Learning Player Contract Types** [#51478854107](https://github.com/guiltythreee/Limitless/actions/runs/51478854107) passed. Both Probability and Metallurgy player-contract matrices built successfully and passed lifecycle/type checks. The run also passed Shared study utility navigation, Shared study mode tabs (35 assertions), responsive layout (8 assertions), navigation focus (11 assertions), and Probability topic disclosure (7 assertions).
- **Subject builds and browser offline acceptance** passed: Probability [#51478854003](https://github.com/guiltythreee/Limitless/actions/runs/51478854003), Linear Algebra [#51478853978](https://github.com/guiltythreee/Limitless/actions/runs/51478853978), Logical Reasoning [#51478854000](https://github.com/guiltythreee/Limitless/actions/runs/51478854000), and Statistics [#51478854012](https://github.com/guiltythreee/Limitless/actions/runs/51478854012). The Probability, Linear Algebra and Logical Reasoning jobs each passed their disconnected/offline lesson or practice-set browser acceptance. Publication jobs were skipped.
- Shared study engine [#51478854393](https://github.com/guiltythreee/Limitless/actions/runs/51478854393), Content Processing Engine [#51478854270](https://github.com/guiltythreee/Limitless/actions/runs/51478854270), site navigation [#51478853983](https://github.com/guiltythreee/Limitless/actions/runs/51478853983), site-wide search [#51478854083](https://github.com/guiltythreee/Limitless/actions/runs/51478854083), development dashboard contracts [#51478854065](https://github.com/guiltythreee/Limitless/actions/runs/51478854065), Bookkeys regression [#51478854006](https://github.com/guiltythreee/Limitless/actions/runs/51478854006), Bookkeys TypeScript Migration [#51478854331](https://github.com/guiltythreee/Limitless/actions/runs/51478854331), and Metallurgy regression [#51478854035](https://github.com/guiltythreee/Limitless/actions/runs/51478854035) passed.
- The five-module non-production export prototype [#51478853994](https://github.com/guiltythreee/Limitless/actions/runs/51478853994) passed: all five exports built, isolated Cloudflare asset-tree assembly passed, and Wrangler dry-run passed. Staging only; it did not publish or deploy.
- Deploy workflow [#51478853998](https://github.com/guiltythreee/Limitless/actions/runs/51478853998) passed the static-asset policy and **skipped** the deploy job. No course export was published and no Cloudflare Worker was deployed.
- Open-source tooling validation [#51478854629](https://github.com/guiltythreee/Limitless/actions/runs/51478854629) passed verifier, EPUB, JupyterLite, dependency-scan, upstream-drift and workflow-security jobs, but its browser-quality job was cancelled by the workflow runner (not reported as a test failure). A previous complete run [#51460013579](https://github.com/guiltythreee/Limitless/actions/runs/51460013579) passed browser-quality. This broad tooling workflow is separate from study-page visual acceptance.
- Earlier CI caught stale test selectors after navigation cleanup. Those were corrected to use the current sequence/chapter navigator and accessible Practice tab, and to inspect real HTML navigation/anchor markup. The current exact-head structural tests pass.
- Rendered desktop/mobile visual acceptance remains pending. The connected browser session could not be accessed, so no screenshot-based visual pass is claimed.
- Backups include `backup/pr1409-unified-practice-validated-20261224`, `backup/pr1409-before-math-surface-consistency-20261224`, `backup/pr1409-before-final-study-progress-disclosure-20261224`, `backup/pr1409-before-offline-contract-fixes-20261224`, `backup/pr1409-before-header-anchor-contract-fix-20261224`, `backup/pr1409-before-logical-practice-tab-audit-fix-20261224`, `backup/pr1409-before-quant-shared-experience-20261224`, `backup/pr1409-before-quant-intro-compaction-20261224`, and `backup/pr1409-before-logical-reasoning-shared-styles-20261224`.
- No new dependency, hosted service, progress store, storage key or data migration.

## Next action

Confirm the corrected browser-quality run on the current PR head, then perform rendered desktop/mobile review of the compact introductions, reading measure, expanded chapter question lists, Review disclosure, collapsed progress disclosure and filtered-list-to-full-queue navigation. The connected browser remains the only blocker to visual acceptance. The PR stays draft; do not deploy.