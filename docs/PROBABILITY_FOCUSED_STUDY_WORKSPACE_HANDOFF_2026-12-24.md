# Consistent study workspace — 24 December 2026

## Outcome

Reduce navigation density across the Mathematics study areas. A learner should see one obvious route into a chapter, one obvious route into practice, and one route to secondary review functions. Chapter selection, lesson modes, filters and progress must not be repeated in competing places.

## Reuse decision

**Borrow and consolidate.** Reuse the existing Probability, Linear Algebra, Logical Reasoning and Statistics course pages, discipline-owned question banks, existing progress/attempt stores, the shared Studies stylesheet and the existing offline/export pipelines. No replacement question registry, learner store, route system, package or hosted service was introduced.

## Implemented

### Study workspace hierarchy

- Probability, Linear Algebra and Logical Reasoning replace the three equal-weight Lessons / Progress / Experiments tabs with one context-aware primary action: **Study progress** or **Back to lessons**. The remaining secondary destination is placed in one native **More** disclosure.
- Each course uses one responsive chapter navigator. The desktop tree and mobile chapter picker share the same selection state; duplicate Topic map and footer Browse course outline controls were removed.
- Lesson modes remain inside the selected chapter. The removed page-level Learn / Practice / Progress shortcut rows and hero Experiments buttons no longer repeat those destinations.
- The course introduction is shorter and uses the recovered full width after the duplicate hero progress card was removed. Detailed progress remains accessible from the compact workspace action and from the collapsed progress disclosure on the Studies landing pages.

### Practice toolbar and question access
- The three dedicated Question Bank pages no longer repeat the Studies destination in a separate breadcrumb; the course/archive header is the single return route. Statistics' Studies page retains one distinct back-to-Studies link and one Open Statistics workspace action, with no duplicate first-chapter shortcut.
- Filter & sort is collapsed by default on all three Practice pages. Its badge counts each non-default active control (attempt status, difficulty and sort) once; it does not duplicate the controls themselves.

- **Browse chapters** is the only topic/chapter selector in Practice. The separate “What to practise” scope selector and duplicate Topic dropdown were removed.
- Attempt status, Difficulty and Sort are grouped inside a compact **Filter & sort** disclosure with an active-control count. They no longer occupy permanent toolbar rows.
- The redundant **Hide Attempted** toggle was removed because Attempt status already provides **Unattempted**.
- Bookmarks, mistakes and test history remain under one **Review** disclosure. The destination already open is hidden from that menu, preventing self-links.
- The chapter-organised Topic-wise view groups chapters by sequence. Expanding a chapter reveals its actual questions as a numbered list with difficulty, attempt state and bookmark state. Empty chapters remain visible and are marked unavailable rather than silently omitted.
- Selecting a question opens the player at that question with the full selected chapter queue. Display filters narrow the visible list only; they do not remove questions from the active queue. Sorting and the current starting question are retained.
- The Logical Reasoning offline browser audit now enters the full question pool using **Browse chapters → All questions**, not the removed scope dropdown.

### Studies landing pages and other study areas

- Probability, Linear Algebra and Logical Reasoning Studies pages use one **Open question bank** action. Duplicate Topic-wise, Bookmarked, My mistakes, Test history and difficulty-band links were removed from the landing card because those functions already live inside Practice.
- Probability hides the Question bank header shortcut only on its Studies page; the dedicated Question Bank route still exposes its active local navigation item.
- Statistics no longer repeats the first chapter through a hero “Start learning” button above the chapter list. Its chapter list is the only chapter-selection entry point.
- Compact hero and reading-width styles are shared through `shared/studies/learner-experience.css` where compatible. Calculus, Combinatorics, Guesstimation and Game Theory use that shared treatment while retaining their own lesson models and interactions. Logical Reasoning imports the shared stylesheet in its root layout so nested lesson routes also receive the reading-width and focus rules.
- Calculus retains one Previous / Next pair after the lesson content; its duplicate top pair and stale browser-audit selectors were removed.
- Game Theory keeps its searchable Browse topics navigator; its duplicate Previous / Next topic controls were removed.
- Combinatorics and Guesstimation no longer repeat global Study / Lectern routes in their local sidebars.
- Quant Trading keeps its distinct HFT career workflow. Its duplicate sidebar “All studies” route was removed; the generated academic breadcrumb markup remains intact, while CSS hides the repeated Limitless home item already present in the brand header.
- The Mathematics hub keeps its generated academic-breadcrumb contract, but hides the duplicate Home / Study breadcrumb and removes its repeated footer return-to-Studies link.
- Metallurgy remains outside the blanket learner-interface redesign because it owns a distinct course interface.

## Root cause

The main practice-access defect was caused by building the player queue from the filtered display list. Hiding attempted questions or narrowing difficulty therefore made otherwise valid questions unreachable in the active session. The player now builds its queue from the complete selected scope; filters affect display only.

The navigation problem came from repeating the same destination at several levels: global and local header links, hero buttons, study tabs, chapter selectors, question filters and footer controls. The implementation assigns each destination one canonical location and groups secondary functions behind disclosures.

## Preservation

- Existing lesson and question IDs, question content, answer/grading adapters, attempts, bookmarks, mistake classifications, test records and progress stores are unchanged.
- Existing offline packs and course-specific export pipelines remain in place.
- No learner-data migration, storage-key change, data deletion, new dependency or new hosted service.
- Generated route/breadcrumb contracts are preserved where required; redundant items are suppressed at the presentation layer.

## Files and areas changed

- Probability / Linear Algebra / Logical Reasoning Practice components, course pages, Studies pages and styles.
- Probability SiteHeader and its header regression test.
- `shared/studies/StudyWorkspaceMenu.ts`, `learner-experience.css`, and structural tests in `study-mode-tabs.test.mjs` / `study-utility-nav.test.mjs`.
- Probability, Linear Algebra and Logical Reasoning Studies landing regression tests.
- Statistics Studies page and shared cross-section regression assertions.
- Calculus reader and `tooling/web-quality/audit-calculus.mjs`.
- Game Theory, Combinatorics, Guesstimation, Mathematics hub and Quant Trading navigation markup/styles/tests.
- Logical Reasoning offline browser audit.
- Project tracker and this handoff.

## Validation boundary

**Exact current PR head:** `c6a26c30bd06bccba9658e02591f8abf0fe2d5f7`. PR #1409 remains Draft. Validation workflows below were triggered for this PR update; the source builds and browser audits completed against the pull-request merge ref containing this head.

Passed:
- **Probability:** production build, type-check, curriculum/quality tests, static export, downloaded-lesson browser acceptance including filtered-row → full chapter queue and topic-wise → full chapter queue, plus Node.js 26 compatibility: [#51539789044](https://github.com/guiltythreee/Limitless/actions/runs/51539789044).
- **Linear Algebra:** production build, type-check, curriculum/quality tests, static export, and the same full-queue Playwright acceptance: [#51539789087](https://github.com/guiltythreee/Limitless/actions/runs/51539789087).
- **Logical Reasoning:** production build, type-check, curriculum/quality tests, standalone question-set export/offline acceptance, archive key completeness, and the same full-queue Playwright acceptance: [#51539789488](https://github.com/guiltythreee/Limitless/actions/runs/51539789488).
- **Statistics:** production build, generated-app type-check, deterministic export and full chapter-download offline acceptance: [#51539789056](https://github.com/guiltythreee/Limitless/actions/runs/51539789056).
- **Five-module non-production staging:** all five exports, route checks, repeat-build determinism, isolated asset-tree assembly, root registry/search validation, static asset closure and Wrangler dry-run passed: [#51539789128](https://github.com/guiltythreee/Limitless/actions/runs/51539789128). This did not deploy.
- Shared study engine [#51539789089](https://github.com/guiltythreee/Limitless/actions/runs/51539789089), standalone offline export [#51539789119](https://github.com/guiltythreee/Limitless/actions/runs/51539789119), Site navigation [#51539789351](https://github.com/guiltythreee/Limitless/actions/runs/51539789351), site-wide Search [#51539789265](https://github.com/guiltythreee/Limitless/actions/runs/51539789265), Guideline checks [#51539789324](https://github.com/guiltythreee/Limitless/actions/runs/51539789324), Metallurgy Regression [#51539789240](https://github.com/guiltythreee/Limitless/actions/runs/51539789240), dashboard security/contracts [#51539789135](https://github.com/guiltythreee/Limitless/actions/runs/51539789135), Content Processing Engine [#51539789137](https://github.com/guiltythreee/Limitless/actions/runs/51539789137), and six P6 shared-player type/build/contract jobs [#51539789504](https://github.com/guiltythreee/Limitless/actions/runs/51539789504) passed.

### Queue acceptance details

The existing Playwright acceptance runners now seed one attempted question in the selected chapter using the real course-owned progress key. For Probability, Linear Algebra and Logical Reasoning they:
1. Verify the complete chapter question list is present before filtering.
2. Open Filter & sort, apply Unattempted, Medium and Last first, verify the active filter count reaches 3, then clear Difficulty and verify it falls to 2.
3. Confirm only the attempted row is removed from the visible list.
4. Open the first remaining question and assert that the player palette still has every question in that chapter, with the active index matching the opened question.
5. Navigate to the last question through the player palette and verify it remains reachable.
6. Repeat the full-queue assertion after opening a question from the chapter-organised Topic-wise list.

This directly exercises the original defect: filters change presentation, not the active question queue. Existing stores, question IDs, grading adapters, progress, and offline data are preserved.

### Still open

- Rendered desktop/mobile visual review of the actual Probability, Linear Algebra, Logical Reasoning and Statistics landing/practice screens. No connected local browser was available, and no screenshot-based visual acceptance is claimed.
- Open-source tooling run [#51539789852](https://github.com/guiltythreee/Limitless/actions/runs/51539789852) has passed its Python verifiers, workflow-security, upstream-drift, JupyterLite, EPUB and OSV checks, but its broader browser-quality job is still running through Codeforces audits; it has not established the visual quality of these three study workspaces.
- Bookkeys TypeScript Migration [#51539789321](https://github.com/guiltythreee/Limitless/actions/runs/51539789321) remains in progress. This is an adjacent repository check, not a failure in the study workspace.

**Deployment:** PR deployment was skipped. Non-production staging and Wrangler dry-run passed; no production export or Worker deployment occurred. Keep PR #1409 Draft until the direct desktop/mobile visual review is completed.

## Next action

Complete rendered desktop/mobile review of Probability, Linear Algebra, Logical Reasoning and Statistics, then reconcile the remaining open-source tooling and Bookkeys checks. Keep the PR Draft and do not deploy.
