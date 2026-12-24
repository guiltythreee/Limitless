# Consistent study workspace — 24 December 2026

## User outcome

Across the academic study sections, learners should reach the actual chapter, lesson or question quickly. The introduction should orient without occupying the first screen. Topic-wise practice should be organised by chapter, and opening any question must retain access to the complete selected chapter queue.

## Reuse decision

- **Decision: Borrow.** Extend the existing discipline-owned Probability, Linear Algebra and Logical Reasoning lesson/question stores, their existing Practice components, deep-link state, and shared shared/studies/learner-experience.css.
- Preserve each discipline's question schema, IDs, player adapter, progress/bookmark/mistake/test stores and offline contracts. No parallel question registry, state store, route architecture, package or hosted service.
- Shared styling is applied through the already imported learner-experience stylesheet; no new styling framework or dependency.

## Implemented

- Reduced the vertical footprint and headline scale of the Probability, Linear Algebra and Logical Reasoning course introductions. Applied consistent compact sizing to shared study landing heroes, the Statistics entry surface and Mathematics hub hero. Calculus now loads the same shared stylesheet, including its existing compact study-hero rules.
- Unified all three question workspaces on one compact toolbar: Browse chapters is a low-emphasis action; bookmarks, mistakes and test history live under Review; the old six-item peer navigation, Practice overview dashboard and floating Analysis action are removed. Progress remains in its existing study section. Logical Reasoning retains its compact offline question-set action and accessible control labels.
- Removed duplicate study destinations across Probability, Linear Algebra and Logical Reasoning: the redundant Learn/Practice/Progress header shortcuts, the second Topic map chapter outline, the footer Browse course outline action and the hero Experiments shortcut. The Study mode tabs are now the single top-level destination switch; chapter navigation remains in one responsive chapter navigator (desktop tree / mobile disclosure), and lesson modes remain nested inside the selected chapter.
- Narrowed lesson reading to a 72ch measure with a 1.8 line-height, and constrained display equations to their own horizontally scrollable reading region through the shared learner-experience stylesheet.
- Restored a chapter-organised topic-wise question view in Probability, Linear Algebra and Logical Reasoning. It groups chapters by sequence, shows question/attempt counts and compact progress, and expands each chapter into an ordered list of its actual questions. Chapters with no questions remain visible but non-interactive instead of silently omitted.
- Each question row opens the player at that question with the entire chapter queue available; the chapter list and question rows remain in the same practice flow. A compact Browse chapters action exposes this hierarchy without restoring a peer tab.
- Fixed the practice queue defect across all three question workspaces: the visible question list can be narrowed by attempted status, difficulty or topic, but opening a question now constructs the player queue from the complete selected chapter/scope (or the explicitly selected topic), not the already filtered display list. Sorting remains respected.
- Added scope=topic|rank|all deep-link parsing so chapter rows open the intended question set.
- Existing question IDs, lesson IDs, answer records, attempts, bookmarks, mistake classifications, tests, progress stores and offline data remain unchanged.

## Root cause

QuestionList rendered a filtered list, then passed only that list's keys to the player. That made display filters silently remove questions from the practice session itself. The player queue is now built independently from the selected scope and explicit topic selector; display filters no longer restrict which questions can be reached once a session starts.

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
- docs/PROJECT_TRACKER.md and this handoff.

- Removed duplicate global Study/back links from standalone Calculus, Game Theory, Combinatorics and Guesstimation sidebars/breadcrumbs. The global site navigation is the canonical route back to Studies; course-specific sidebars now contain only their actual lesson/topic navigation and distinct tools.

## Wider Mathematics workspace consistency — 24 December 2026

**Reuse decision: Borrow.** The existing `shared/studies/learner-experience.css` is the shared visual contract; each subject retains its existing content model and learning controls.

- Combinatorics and Guesstimation now load the shared learner stylesheet, use the compact hero/readable prose treatment, and no longer repeat global Studies/Lectern destinations in a second sidebar group. Their local `Browse lessons` disclosure and existing lesson/quiz/practice workflows remain.
- Game Theory loads the shared stylesheet and uses the compact hero and 72ch introduction measure. Its searchable `Browse topics` navigator remains the topic-selection control; redundant global Study/back destinations and the second Previous/Next topic control pair are removed.
- Calculus keeps its existing single Previous/Next lesson pair after the lesson content; the duplicate pair above the lesson was removed. Its lesson data, quiz, depth sections and offline copy remain.
- Statistics keeps the chapter list as its one chapter entry point; the duplicate `Start with chapter 1` link was removed.
- Linear Algebra, Probability and Logical Reasoning now present the detailed Study progress panel as a collapsed disclosure, matching the same first-screen density. The summaries read the existing discipline progress records; no progress store or data is changed. Duplicate `Course` and `Limitless` links to the same destination were removed from the Linear Algebra and Logical Reasoning archive headers.
- Metallurgy remains deliberately outside this blanket styling/navigation pass because it owns a distinct course interface.

The updated structural tests cover shared stylesheet adoption for Calculus, Statistics, the Mathematics hub, Combinatorics, Guesstimation and Game Theory; duplicate sidebar/header destinations; the single Statistics chapter entry point; the standalone reader navigation; and the collapsed progress disclosure across all three question-bank subjects. This is presentation/navigation only: no new question registry, progress schema, package or service.

## Validation boundary

- **Exact code/test head:** `55c16aba38d6829ddb777c9f25e3d69a8412c2d0` on `feat/probability-focused-study-workspace-20261224`.
- **P6 Learning Player Contract Types:** passed [#51476665520](https://github.com/guiltythreee/Limitless/actions/runs/51476665520). Both Probability and Metallurgy matrix jobs passed their pure player lifecycle, type-contract and application build checks. The shared study utility and mode-tab structural assertions passed.
- **Subject builds and real browser acceptance:** Probability [#51476665234](https://github.com/guiltythreee/Limitless/actions/runs/51476665234), Linear Algebra [#51476665383](https://github.com/guiltythreee/Limitless/actions/runs/51476665383), Logical Reasoning [#51476665199](https://github.com/guiltythreee/Limitless/actions/runs/51476665199), and Statistics [#51476665286](https://github.com/guiltythreee/Limitless/actions/runs/51476665286) all passed. The Probability, Linear Algebra and Logical Reasoning jobs each ran their disconnected/offline lesson or question-set browser acceptance successfully. All four publication jobs were skipped.
- Shared study engine [#51476665237](https://github.com/guiltythreee/Limitless/actions/runs/51476665237), Content Processing Engine [#51476665202](https://github.com/guiltythreee/Limitless/actions/runs/51476665202), site navigation [#51476665171](https://github.com/guiltythreee/Limitless/actions/runs/51476665171), site-wide search [#51476665189](https://github.com/guiltythreee/Limitless/actions/runs/51476665189), development dashboard contracts [#51476665186](https://github.com/guiltythreee/Limitless/actions/runs/51476665186), Bookkeys TypeScript Migration [#51476665229](https://github.com/guiltythreee/Limitless/actions/runs/51476665229), and Metallurgy regression [#51476665521](https://github.com/guiltythreee/Limitless/actions/runs/51476665521) passed.
- Five-module non-production export prototype [#51476665194](https://github.com/guiltythreee/Limitless/actions/runs/51476665194) passed: Probability, Linear Algebra, Logical Reasoning, Statistics and Metallurgy exports built; isolated Cloudflare asset-tree assembly and Wrangler dry-run passed. This is staging evidence only.
- Deploy workflow [#51476665267](https://github.com/guiltythreee/Limitless/actions/runs/51476665267) passed the static-asset policy and **skipped** the deploy job. No generated course export was published and no Cloudflare Worker was deployed.
- The Open-source tooling validation run [#51476665923](https://github.com/guiltythreee/Limitless/actions/runs/51476665923) has passed its verifier, EPUB, JupyterLite, dependency-scan and workflow-security jobs; its browser-quality job was still running at the last status read. This check is broader repository validation, not visual acceptance of the study pages.
- Earlier exact-head CI exposed stale tests—not application build failures—which were corrected: the sidebar assertion now inspects HTML class attributes rather than CSS tokens; the Lectern assertion now checks its canonical global-navigation link; the header test counts anchors with attributes; offline audits now use the current sequence/chapter navigator and accessible Practice tab. The passing runs above include these corrections.
- Rendered desktop/mobile visual acceptance remains pending. The connected browser session could not be accessed, so no screenshot-based visual pass is claimed.
- Backups include `backup/pr1409-unified-practice-validated-20261224`, `backup/pr1409-before-math-surface-consistency-20261224`, `backup/pr1409-before-final-study-progress-disclosure-20261224`, `backup/pr1409-before-offline-contract-fixes-20261224`, `backup/pr1409-before-header-anchor-contract-fix-20261224`, and `backup/pr1409-before-logical-practice-tab-audit-fix-20261224`.
- No new dependency, hosted service, progress store, storage key or data migration.

## Next action

Finish the open-source tooling browser-quality job, then perform rendered desktop/mobile review of the compact introductions, reading measure, expanded chapter question lists, Review disclosure, collapsed progress disclosure and filtered-list-to-full-queue navigation. The PR stays draft; do not deploy.