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

- Code head validated: `d53dbcc066308d11f04e5bf5df79796b14c2bec3` on branch `feat/probability-focused-study-workspace-20261224`.
- Passed exact-head module builds: Probability #51459448489, Linear Algebra #51459448456 and Logical Reasoning #51459448540. Their publication jobs were skipped.
- Passed focused contracts: P6 shared player types #51459448420; shared study engine #51459448373; site navigation #51459448477; standalone offline export acceptance #51459448558; site-wide search #51459448411; Bookkeys regression #51459448427; Content Processing Engine #51459448512; Statistics build #51459448435; Metallurgy regression #51459448444.
- Passed five-module non-production static-export prototype #51459448551: all five exports built, root registry/search index and static asset closure validated, synthetic version-skew checks passed, and Wrangler dry-run bundle succeeded. Staging artifact only; no deployment.
- The later Open-source tooling validation run #51460013579 completed successfully, including its browser-quality job. The exact-head module and integration checks associated with the docs-only branch update also completed successfully: Probability #51460012804, Linear Algebra #51460012804, Logical Reasoning #51460012929, Statistics #51460012918, shared study engine #51460012770, site navigation #51460012668, site-wide search #51460012686, standalone offline export #51460012623, Bookkeys #51460012645, Content Processing Engine #51460012622, Metallurgy #51460012764, and five-module static export prototype #51460012804. No study-workspace failure was reported.
- After the Mathematics surface extension and final disclosure/header cleanup, exact-head CI has been dispatched again on the updated branch head; these jobs were queued/pending at the last read. The earlier successful run #51460013579 validates the preceding code snapshot only.
- Rendered desktop/mobile visual acceptance remains pending. The connected browser session was unavailable during the follow-up, so no visual pass is claimed.
- Backups: `backup/pr1409-unified-practice-validated-20261224` (validated original question-workspace code), `backup/pr1409-before-math-surface-consistency-20261224` (pre-Mathematics extension), and `backup/pr1409-before-course-header-dedup-20261224` (before the final collapsed-progress/header cleanup).
- No production static exports were published and no Cloudflare deployment was requested or performed. After merge, use the existing publishers and source-commit freshness gate before any deployment.
- No new dependency, storage key or data migration.

## Next action

Finish the exact-head checks, then perform rendered desktop/mobile review of the compact introductions, reading measure, expanded chapter question lists, Review disclosure, collapsed progress disclosure, and filtered-list-to-full-queue navigation. Keep the PR draft and do not deploy.