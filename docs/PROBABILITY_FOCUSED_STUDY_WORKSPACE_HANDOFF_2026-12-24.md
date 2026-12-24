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

**Exact implementation / test head:** `8c76c93c02ff8462749f4373354e77cfa536799e`. PR #1409 remains Draft.

Passed on that head:

- Probability, Linear Algebra, Logical Reasoning and Statistics production builds.
- Probability, Linear Algebra, Logical Reasoning and Statistics module export builds, generated-route validation and deterministic repeat-build comparison; Metallurgy export and route checks also passed.
- Non-production five-module Cloudflare asset-tree assembly, root registry/search validation, asset-closure and synthetic version-skew checks, and Wrangler dry-run bundle assembly. This did not deploy.
- Probability / Metallurgy player contract types and builds, Codeforces practice/offline contracts, shared study engine, site navigation, generated Studies catalogue, Content Processing Engine, site-wide search, static asset policy and guideline checks.
- Logical Reasoning standalone practice-set offline acceptance, Statistics chapter-download offline acceptance, and the standalone offline-export acceptance job.
- Node.js 26 Probability compatibility, Bookkeys regression tests, Metallurgy regression tests, workflow-security, OSV differential scan, Python verifiers, JupyterLite build, EPUB quality and upstream drift report.

Still open:

- The broader browser-quality job is still running through unrelated Codeforces and lab-browser audits. It is not visual acceptance of these study screens.
- Bookkeys TypeScript migration verification remains in progress.
- Rendered desktop/mobile review of the study pages has not been completed in a connected browser session. No screenshot-based visual pass is claimed.

**Deployment:** the Cloudflare workflow's static-asset validation succeeded, but its actual deploy job was skipped. No production export or Worker deployment was performed.

## Next action

Complete the remaining browser-quality and Bookkeys migration jobs, then perform a rendered desktop/mobile review of the Probability, Linear Algebra, Logical Reasoning and Statistics landing/practice flows. Keep the PR Draft until those checks and the visual review are complete.
