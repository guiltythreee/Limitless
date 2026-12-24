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
- Simplified the practice toolbar further: removed the separate “What to practise” scope selector and the duplicate Topic dropdown inside the question filters. `Browse chapters` is now the only chapter/topic navigation control; it expands the ordered sequence → chapter → question list. The question list puts status, difficulty and sorting inside one compact `Filter & sort` disclosure with an active-control count; these controls no longer occupy permanent toolbar rows. Review remains one separate disclosure. The player queue is the full selected scope, unaffected by display filters. The redundant `Hide Attempted` toggle is removed because Attempt status already has an `Unattempted` option; Review also hides the destination currently open.
- Removed duplicate study destinations across Probability, Linear Algebra and Logical Reasoning: the redundant Learn/Practice/Progress header shortcuts, the second Topic map chapter outline, the footer Browse course outline action and the hero Experiments shortcut. A compact Study progress / Back to lessons action is the primary workspace switch; Experiments or Progress is reached through the More disclosure when it is not the primary action. Chapter navigation remains in one responsive chapter navigator (desktop tree / mobile disclosure), and lesson modes remain nested inside the selected chapter.
- Simplified the Practice card on all three Studies landing pages to one `Open question bank` action. Removed the separate Topic-wise, Bookmarked questions, My mistakes, Test history and difficulty-band links because those functions already live inside the Practice workspace. Probability hides the Question bank header shortcut on the Studies page (the card is the single entry there) while retaining it as the active local item on the Question Bank page. Removed the repeated `Open full archive` footer action.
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


- Fixed the practice queue defect across all three question workspaces: the visible question list can be narrowed by attempt status or difficulty, but opening a question now constructs the player queue from the complete selected chapter/scope, not the already filtered display list. Sorting remains respected.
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

## Latest workspace refinement — 24 December 2026

- Replaced the three equal-weight Lessons / Progress / Experiments tabs on Probability, Linear Algebra and Logical Reasoning with one compact context-aware primary action (Study progress or Back to lessons) and a native More disclosure for the remaining secondary destination.
- Moved Attempt status, Difficulty and Sort from always-visible toolbar rows into one compact `Filter & sort` disclosure. A small count appears only when a filter or non-default sort is active. The question list now begins immediately after its heading; controls remain available without taking permanent vertical space.
- Filter disclosure labels remain explicit for assistive technology, the disclosure width is constrained on narrow viewports, and the native details element preserves keyboard and touch behavior. Both the primary workspace action and secondary menu actions close an already-open More disclosure.
- Extended structural regression checks across all three question-bank subjects for a single filter action, no permanent toolbar rows, accessible filter names, full-scope question queues, active-state counting and disclosure closure.
- Fixed a separate Probability header regression test: its multi-link selector now uses the shared array-returning `$` helper rather than treating a single-element `# Consistent study workspace — 24 December 2026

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
- Simplified the practice toolbar further: removed the separate “What to practise” scope selector and the duplicate Topic dropdown inside the question filters. `Browse chapters` is now the only chapter/topic navigation control; it expands the ordered sequence → chapter → question list. The question list puts status, difficulty and sorting inside one compact `Filter & sort` disclosure with an active-control count; these controls no longer occupy permanent toolbar rows. Review remains one separate disclosure. The player queue is the full selected scope, unaffected by display filters. The redundant `Hide Attempted` toggle is removed because Attempt status already has an `Unattempted` option; Review also hides the destination currently open.
- Removed duplicate study destinations across Probability, Linear Algebra and Logical Reasoning: the redundant Learn/Practice/Progress header shortcuts, the second Topic map chapter outline, the footer Browse course outline action and the hero Experiments shortcut. A compact Study progress / Back to lessons action is the primary workspace switch; Experiments or Progress is reached through the More disclosure when it is not the primary action. Chapter navigation remains in one responsive chapter navigator (desktop tree / mobile disclosure), and lesson modes remain nested inside the selected chapter.
- Simplified the Practice card on all three Studies landing pages to one `Open question bank` action. Removed the separate Topic-wise, Bookmarked questions, My mistakes, Test history and difficulty-band links because those functions already live inside the Practice workspace. Probability hides the Question bank header shortcut on the Studies page (the card is the single entry there) while retaining it as the active local item on the Question Bank page. Removed the repeated `Open full archive` footer action.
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


- Fixed the practice queue defect across all three question workspaces: the visible question list can be narrowed by attempt status or difficulty, but opening a question now constructs the player queue from the complete selected chapter/scope, not the already filtered display list. Sorting remains respected.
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

 query as a NodeList.
- No learner data, content, IDs, question schemas, player adapters, offline exports, storage keys or dependencies changed.
- Quant Trading now relies on the global Study navigation for return-to-studies/home; its sidebar no longer repeats an `All studies` link and its breadcrumb no longer repeats the Limitless brand destination.

## Validation boundary

- **Current PR head:** `74c289b84d2f3bb33c7434fcb0d63aba3db7dbd4`. The implementation source and tests are unchanged since code head `4c0aa61d6491cb6d6d4b9aaf7f78e52f5b5a84c7`; subsequent commits update the handoff and tracker only. The current PR-head workflows have restarted for those documentation updates.
- **Probability:** production build, static export, Node.js 26 compatibility and downloaded-lesson offline browser acceptance passed in run [#51533461679](https://github.com/guiltythreee/Limitless/actions/runs/51533461679).
- **Linear Algebra:** production build, static export and downloaded-lesson offline browser acceptance passed in run [#51533461705](https://github.com/guiltythreee/Limitless/actions/runs/51533461705).
- **Logical Reasoning:** production build, export verification and the corrected standalone practice-set offline acceptance passed in run [#51533461806](https://github.com/guiltythreee/Limitless/actions/runs/51533461806). The audit now selects the full archive through Browse chapters → All questions.
- **Statistics:** production build and complete chapter-download offline acceptance passed in run [#51533461676](https://github.com/guiltythreee/Limitless/actions/runs/51533461676).
- **Five-module non-production exports:** Probability, Linear Algebra, Logical Reasoning, Statistics and Metallurgy each passed export build, generated-route validation and deterministic repeat-build comparison in run [#51533461709](https://github.com/guiltythreee/Limitless/actions/runs/51533461709).
- **Contracts/navigation:** Probability and Metallurgy player-contract builds/type checks, Codeforces offline contracts and generated Studies catalogue passed in [#51533461695](https://github.com/guiltythreee/Limitless/actions/runs/51533461695); shared study engine [#51533461795](https://github.com/guiltythreee/Limitless/actions/runs/51533461795), site navigation [#51533461691](https://github.com/guiltythreee/Limitless/actions/runs/51533461691), site-wide search [#51533461723](https://github.com/guiltythreee/Limitless/actions/runs/51533461723), Node.js 26 Probability compatibility, worker/UI contracts, Codeforces, content engine, Bookkeys regression, static-asset policy, Python verifiers, workflow security, JupyterLite and EPUB quality also passed.
- **Browser-quality:** run [#51533462235](https://github.com/guiltythreee/Limitless/actions/runs/51533462235) was cancelled by the runner after preflight and unrelated Codeforces browser audits; no study-workspace assertion failure was reported. A prior complete shared browser-quality run passed, but neither result is rendered visual acceptance of these specific course pages.
- **Non-production staging:** all five module export builds passed, but the subsequent isolated asset-tree assembly step was cancelled during a documentation-only PR update. A fresh uninterrupted exact-head staging run remains pending.
- **Visual acceptance:** rendered desktop/mobile review remains open because the connected browser session is unavailable. No screenshot-based visual pass is claimed.
- **Deployment:** the Cloudflare deploy job was skipped. No production exports were published and no Worker deployment occurred.
- **Mainline:** main has advanced one commit beyond the PR base with guideline-index change #1405. GitHub currently reports the PR mergeable; no code conflict has been observed. Do not merge until current-head checks and visual acceptance are complete.
- **Preservation:** no new dependencies, hosted services, learner-data stores, storage keys, content migrations or changes to existing question/lesson IDs.


## Next action

Run the final P6/structural checks and a Logical Reasoning-specific offline browser acceptance on the new exact head. Then complete rendered desktop/mobile review of the compact introductions, progressive workspace menu, reading measure, expanded chapter question lists, Review disclosure, collapsed progress disclosure and filtered-list-to-full-queue navigation. Keep the PR draft and do not deploy.