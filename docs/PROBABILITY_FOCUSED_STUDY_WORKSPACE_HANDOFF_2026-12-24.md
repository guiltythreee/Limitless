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

**Current PR head:** `bd126d2dad58f2a9c05859ac9dce5d38a16fbc55`. The current runtime implementation was last changed at `65e75111ef4f333b5075be098c5401db61265abb`; the next commit adds only the shared structural regression assertion in `shared/studies/study-mode-tabs.test.mjs`. That assertion passed in the current-head shared study engine workflow. PR #1409 remains Draft.

Passed:
- **Probability:** production build, shared-header regression (including removal of the Studies-page local navigation row), type-check, curriculum/quality checks, downloaded-lesson Playwright acceptance with the complete chapter queue, and Node.js 26 compatibility: [#51540455874](https://github.com/guiltythreee/Limitless/actions/runs/51540455874).
- **Linear Algebra:** production build, type-check, curriculum/quality checks and downloaded-lesson Playwright acceptance with the complete chapter queue: [#51540455787](https://github.com/guiltythreee/Limitless/actions/runs/51540455787).
- **Logical Reasoning:** production build, type-check, curriculum/quality checks and standalone question-set Playwright acceptance with the complete chapter queue and full archive: [#51540455985](https://github.com/guiltythreee/Limitless/actions/runs/51540455985).
- **Statistics:** production build, type-check and offline chapter acceptance: [#51540456131](https://github.com/guiltythreee/Limitless/actions/runs/51540456131).
- Shared study engine, TypeScript and structural tests: [#51540706100](https://github.com/guiltythreee/Limitless/actions/runs/51540706100).
- P6 shared-player contracts and builds: [#51540706089](https://github.com/guiltythreee/Limitless/actions/runs/51540706089); dashboard security/contracts [#51540706078](https://github.com/guiltythreee/Limitless/actions/runs/51540706078); Bookkeys regression [#51540706172](https://github.com/guiltythreee/Limitless/actions/runs/51540706172); Site navigation [#51540705989](https://github.com/guiltythreee/Limitless/actions/runs/51540705989); site-wide Search [#51540705999](https://github.com/guiltythreee/Limitless/actions/runs/51540705999); Content Processing Engine [#51540705996](https://github.com/guiltythreee/Limitless/actions/runs/51540705996).
- The five-module current-head staging run [#51540706129](https://github.com/guiltythreee/Limitless/actions/runs/51540706129) has completed all five independent static export builds successfully; isolated asset-tree assembly and Wrangler dry-run remain in progress.
- Latest exact-head Probability build [#51540706005](https://github.com/guiltythreee/Limitless/actions/runs/51540706005) has passed type, curriculum and shared-header tests, plus Node.js 26 compatibility. Its repeated Chromium/offline acceptance step is still pending; the preceding full Probability Playwright acceptance passed in [#51540455874](https://github.com/guiltythreee/Limitless/actions/runs/51540455874). Latest Linear Algebra [#51540706040](https://github.com/guiltythreee/Limitless/actions/runs/51540706040) and Logical Reasoning [#51540706049](https://github.com/guiltythreee/Limitless/actions/runs/51540706049) reruns passed their builds and queue browser audits.
- Open-source tooling [#51540706783](https://github.com/guiltythreee/Limitless/actions/runs/51540706783) remains in progress; Bookkeys TypeScript Migration [#51540706033](https://github.com/guiltythreee/Limitless/actions/runs/51540706033) remains in progress. Neither has reported a study-workspace failure.

### Queue-specific browser evidence

The existing offline acceptance runners now seed one attempted question in the active chapter using each discipline's own progress key. For Probability, Linear Algebra and Logical Reasoning they:
1. Assert the complete chapter question list is present.
2. Apply Unattempted, Medium and Last first; verify the active-control count changes from three to two when Difficulty is reset to All.
3. Confirm the attempted row is hidden while the other chapter questions remain visible.
4. Open a filtered question and assert the player palette still contains every question in the chapter.
5. Navigate to the final question through the player palette and verify it remains reachable.
6. Open a question from the chapter-organised Topic-wise list and repeat the complete-queue check.

The test would fail if a display filter truncated the active player queue or if selecting a Topic-wise question dropped its siblings. All three course Playwright acceptance runs passed at runtime source/test head `65e75111ef4f333b5075be098c5401db61265abb`. The subsequent `bd126d2` change only adds the shared structural navigation assertion; its current-head shared test passed.

### Still open

- Rendered desktop/mobile visual review of the actual Probability, Linear Algebra, Logical Reasoning and Statistics Studies/Practice screens. No connected local browser was available, and no screenshot-based visual acceptance is claimed.
- The current Probability CI rerun's redundant Chromium/offline step and current staging asset-tree assembly are still running.
- The broader Open-source browser-quality audit is not a substitute for this visual review; it is running unrelated course/tool browser flows.

**Deployment:** the PR deployment job is skipped. Prior isolated non-production staging and Wrangler dry-run passed; current staging is still running. No production export or Cloudflare Worker was deployed.

## Next action

Finish the pending Probability browser rerun and staging assembly, then complete rendered desktop/mobile review. Keep PR #1409 Draft and do not deploy.
