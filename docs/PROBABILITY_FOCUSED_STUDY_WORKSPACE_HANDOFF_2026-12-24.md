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

**Exact implementation / test head:** `8c76c93c02ff8462749f4373354e77cfa536799e`. The current branch head adds only handoff / tracker documentation after this source/test snapshot. PR #1409 remains Draft.

Passed on that implementation head:

- Probability production build, downloaded-lesson browser acceptance and Node.js 26 compatibility: [#51538248813](https://github.com/guiltythreee/Limitless/actions/runs/51538248813).
- Linear Algebra production build and downloaded-lesson browser acceptance: [#51538249129](https://github.com/guiltythreee/Limitless/actions/runs/51538249129).
- Logical Reasoning production build and standalone question-set browser acceptance: [#51538249122](https://github.com/guiltythreee/Limitless/actions/runs/51538249122).
- Statistics production build and complete chapter-download offline acceptance: [#51538248940](https://github.com/guiltythreee/Limitless/actions/runs/51538248940).
- Five-module non-production static exports, generated-route validation, deterministic rebuilds, isolated Cloudflare asset-tree assembly and Wrangler dry-run: [#51538248806](https://github.com/guiltythreee/Limitless/actions/runs/51538248806). No deployment.
- Probability / Metallurgy player contract type checks and builds, generated Studies catalogue, Codeforces practice/offline contracts: [#51538249186](https://github.com/guiltythreee/Limitless/actions/runs/51538249186).
- Shared study engine: [#51538249150](https://github.com/guiltythreee/Limitless/actions/runs/51538249150); standalone offline export acceptance: [#51538249019](https://github.com/guiltythreee/Limitless/actions/runs/51538249019).
- Site navigation [#51538248905](https://github.com/guiltythreee/Limitless/actions/runs/51538248905), site-wide search [#51538249014](https://github.com/guiltythreee/Limitless/actions/runs/51538249014), Content Processing Engine [#51538249050](https://github.com/guiltythreee/Limitless/actions/runs/51538249050), dashboard contracts [#51538249098](https://github.com/guiltythreee/Limitless/actions/runs/51538249098), Bookkeys regression [#51538249071](https://github.com/guiltythreee/Limitless/actions/runs/51538249071), Bookkeys TypeScript migration [#51538248881](https://github.com/guiltythreee/Limitless/actions/runs/51538248881), Metallurgy regression [#51538248860](https://github.com/guiltythreee/Limitless/actions/runs/51538248860), and Guideline checks [#51538249168](https://github.com/guiltythreee/Limitless/actions/runs/51538249168) passed.
- Open-source tooling: Python verifiers, workflow security, upstream drift, JupyterLite, EPUB quality and OSV differential scan passed in [#51538249466](https://github.com/guiltythreee/Limitless/actions/runs/51538249466). Its unrelated browser-quality job was cancelled by the runner after Codeforces browser audits; this was not a study-page assertion failure.

Browser-level filter interaction is now included in the normal course offline acceptance paths. The Probability and Linear Algebra audit opens the live Practice tab, verifies Attempt status / Difficulty / Sort start collapsed, opens Filter & sort, applies an Unattempted filter and non-default sort, checks the active-control count and visible question rows, closes the disclosure, and returns to Learn before downloading the lesson. The Logical Reasoning offline acceptance performs the same disclosure interaction before exporting its question set. All three course browser-acceptance workflows passed above.

Still open:

- Rendered desktop/mobile visual review of the actual Studies and Practice pages. The connected browser session is unavailable; no screenshot-based visual pass is claimed.
- Open-source browser-quality remains cancelled by the runner. It primarily audits Codeforces/lab browser flows and is not a substitute for visual acceptance of these course pages.

**Deployment:** non-production staging and Wrangler dry-run passed. Cloudflare production deployment and exports were skipped; no Worker or production export was published.
## Next action

Complete the remaining browser-quality and Bookkeys migration jobs, then perform a rendered desktop/mobile review of the Probability, Linear Algebra, Logical Reasoning and Statistics landing/practice flows. Keep the PR Draft until those checks and the visual review are complete.
