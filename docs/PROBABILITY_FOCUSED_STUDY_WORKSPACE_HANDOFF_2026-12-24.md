# Current checkpoint — Study Workspace merged and deployed — 24 December 2026

- [PR #1409](https://github.com/guiltythreee/Limitless/pull/1409) is merged as `0825ad23dd340431d7abfa5ff79ae4c456668a1f`; it is no longer Draft or awaiting visual approval.
- The workspace redesign, compact navigation, complete filtered practice queues, Statistics chapters 1–4 interactive player (660 source-authored MCQs), local progress, and existing standalone offline chapter exports are on main.
- Statistics and Probability export PRs #1425 and #1426 merged, followed by the complete five-module refresh #1430–#1434. Probability was refreshed again by [#1440](https://github.com/guiltythreee/Limitless/pull/1440).
- Full production release and browser acceptance [#51596214936](https://github.com/guiltythreee/Limitless/actions/runs/51596214936) succeeded. Deployment, Study routes/navigation, Codeforces assets, Bookkeys, Maths Trainer progress-backup round trip, search index, Open Source tooling assets and excluded source/build assets all passed.
- The previous PR-specific visual approval and merge blocker are resolved. The latest mainline commit is `03e98c5433321e24b44445e9c9fd9bef8f1371f0`; the subsequent dependency-only PR #1435 does not change learner-facing Study Workspace behavior.
- [PR #1442](https://github.com/guiltythreee/Limitless/pull/1442) is a separate Draft proposal for supplementary JupyterLite/Manim resources in the existing Law of Large Numbers lesson. It is not merged or deployed and does not change the current Study Workspace until approved.

Historical implementation and validation evidence below is retained. The old statements that PR #1409 is open, Draft, unmerged, or not deployed are superseded by this checkpoint.

---


# Current checkpoint — PR #1409 exact-head Study workspace and Statistics acceptance — 24 December 2026

**PR:** [#1409](https://github.com/guiltythreee/Limitless/pull/1409)  
**Branch:** `feat/probability-focused-study-workspace-20261224`  
**Latest tested code/test checkpoint:** `de21e45720d3ab93b676d61012207d57b5ca677c`  
**Main base:** `e6df9814f1e89db140b9aae1aac10393636279d1` — compare reports 0 commits behind.  
**State:** open, Draft, mergeable. No production deployment.

## Delivered user-facing work

- Probability, Linear Algebra and Logical Reasoning use the consistent compact Study workspace navigation. The selected chapter's complete practice queue remains intact when entering from filtered/topic-organised lists; filters only affect visible catalogue rows.
- Course introductions and repeated navigation were reduced; secondary actions are progressively disclosed. The shared mobile player answer action remains in document flow below the question, not over the prompt.
- Mathematics mobile global navigation is exposed through one keyboard-operable, collapsed **Site links** disclosure sourced from the existing canonical site-navigation block.
- Statistics chapters 1–4 have an interactive practice route derived directly from the unchanged Markdown banks: 660 authored MCQs (100 Easy + 65 Medium/Hard per chapter) parsed at static build into the shared Learning Player. Chapter 5 has no source MCQs and receives no fabricated player.
- Statistics supports compact task entry, topic-grouped catalogue, Filter & sort, full chapter queue, adapter grading, source-authored correct/distractor explanations, retry, timed drafts, bookmarks, mistakes, attempt history, exact answer restoration and keyboard navigation. Local progress uses the guarded browser-only key `limitless.statistics.practice.v1`.
- Statistics' original Markdown banks and standalone offline chapter exports remain unchanged. The downloads still include all available authored sections and answer disclosures and work without network access.

## Exact-head validation

The latest code/test checkpoint above passed:

- Statistics parser/storage contracts, deterministic build, TypeScript, static export, complete Chromium practice flow and standalone offline chapter acceptance: [Build Statistics #51572785532](https://github.com/guiltythreee/Limitless/actions/runs/51572785532). This includes the compact `Practice` heading, full 165-question Chapter 1 queue, correct/incorrect grading, review/history restoration, bookmarks/reload, keyboard operation, 390px player, 320px filters, light/dark contrast and self-contained offline download.
- Probability [#51572785427](https://github.com/guiltythreee/Limitless/actions/runs/51572785427), Linear Algebra [#51572785480](https://github.com/guiltythreee/Limitless/actions/runs/51572785480), and Logical Reasoning [#51572785423](https://github.com/guiltythreee/Limitless/actions/runs/51572785423) module/browser acceptance.
- Shared study engine [#51572785484](https://github.com/guiltythreee/Limitless/actions/runs/51572785484), P6 contract types [#51572785364](https://github.com/guiltythreee/Limitless/actions/runs/51572785364), Content Processing Engine [#51572785614](https://github.com/guiltythreee/Limitless/actions/runs/51572785614), standalone offline export [#51572785529](https://github.com/guiltythreee/Limitless/actions/runs/51572785529), site navigation [#51572785434](https://github.com/guiltythreee/Limitless/actions/runs/51572785434), site search [#51572785560](https://github.com/guiltythreee/Limitless/actions/runs/51572785560), dashboard security [#51572785498](https://github.com/guiltythreee/Limitless/actions/runs/51572785498), Bookkeys regression [#51572785432](https://github.com/guiltythreee/Limitless/actions/runs/51572785432) and TypeScript migration [#51572785584](https://github.com/guiltythreee/Limitless/actions/runs/51572785584), Metallurgy regression [#51572785502](https://github.com/guiltythreee/Limitless/actions/runs/51572785502), and Guidelines [#51572785407](https://github.com/guiltythreee/Limitless/actions/runs/51572785407).
- All five module exports plus isolated Cloudflare asset-tree and Wrangler dry-run staging passed [#51572785397](https://github.com/guiltythreee/Limitless/actions/runs/51572785397).
- Full open-source tooling validation [#51572785974](https://github.com/guiltythreee/Limitless/actions/runs/51572785974) passed. This included EPUBCheck/Ace for the synthetic EPUB, Gutenberg and EDRLab fixtures; workflow security; Python verifiers; JupyterLite; OSV differential scan; upstream release drift; browser-quality audits for Clang 23/WASI execution, offline compiler download/run/stress, production lab asset routes, Pyodide/JSXGraph and axe-core, Calculus desktop/mobile/keyboard/accessibility, interdisciplinary exploration, Codeforces virtual-contest/practice/submission flows, and Lighthouse.
- The mobile Statistics contrast test now composites translucent hover fills over their actual ancestor surfaces. At the mobile hover state measured by Playwright, option text contrast was 13.15:1 and A–D letter contrast was 4.68:1. The previous failing assertion had mistakenly treated the translucent RGBA hover fill as opaque; no learner-facing color defect was found.

## Visual review and release boundary

- Implementation-side screenshots were inspected for Probability, Linear Algebra, Logical Reasoning and Statistics across desktop/mobile and light/dark themes. The final Statistics artifact is attached to [Build Statistics #51572785532](https://github.com/guiltythreee/Limitless/actions/runs/51572785532), artifact `17762668420`.
- The PR owner must still explicitly approve the visual result. There are no unresolved review threads or submitted PR reviews. Keep the PR Draft until owner sign-off.
- Cloudflare asset-policy validation passed in [#51572785459](https://github.com/guiltythreee/Limitless/actions/runs/51572785459); `deploy` and `live-site-mark` were skipped. Production routes, Worker and static exports were not deployed or modified.
- Do not merge or deploy before owner visual approval. No source curriculum, grading semantics, learner progress, localStorage, IndexedDB or offline export data was reset or migrated.

Recovery point before this handoff/tracker refresh: `backup/pr-1409-before-final-exact-head-evidence-sync-20261224`.

---

## Statistics interactive practice completion — 24 December 2026

Code checkpoint: `875abaaa6be54467254cf1b79e03cfabb4d95efc` on PR #1409. Recovery branches include:

- `backup/pr-1409-before-statistics-mcq-player-20261224`
- `backup/pr-1409-before-statistics-review-session-restore-20261224`
- `backup/pr-1409-before-statistics-keyboard-support-20261224`

### MCQ source and player

Statistics chapters 1–4 now expose a generated interactive MCQ practice route. The parser reads the original Markdown banks as the source of truth and produces typed question data during static generation: 100 Easy and 65 Medium/Hard MCQs per chapter (660 total). Each ID is stable and derived from the existing chapter number and authored code, for example `chapter-01:E001`. No Markdown question, option, answer, explanation or solution file was edited.

The page groups questions by topic, with one closed-by-default Filter & sort panel and a single Review disclosure. The shared Learning Player provides the question queue, grading session and keyboard interaction; Statistics owns only the adapter, Markdown-source parser, display and local persistence. Learners can select A–D, check an answer, see the original correct/distractor rationale, retry, navigate the full chapter palette, and use Arrow keys, 1–4 and Enter.

Review includes Bookmarks, My mistakes and Attempt history. Mistake and historical attempts reopen with the exact submitted answer and explanation, not an empty question. Review destinations clear catalogue-only filters; returning to All questions restores the full chapter list. Timed drafts and attempts/bookmarks persist in the browser under `limitless.statistics.practice.v1`.

### Persistence and offline boundaries

The store uses the existing storage guard and storage-health reporting. Tests cover malformed saved records, transient write retry, preservation of unknown root fields and cross-tab conflicts; a stale tab is blocked from overwriting another tab's newer record. No remote service, cloud sync, new dependency or second question registry is introduced.

The interactive player exists at the app's chapter practice route. The existing standalone offline chapter export remains a self-contained Markdown reader with all authored sections and native answer disclosures (165 on chapter 1), not an interactive attempt-history package. The downloaded file still works with the network disabled. Chapter 5 has no authored MCQ bank and therefore does not receive an invented practice route; its theory, long problems and solutions remain available.

### Visual/accessibility and verification

The mobile Statistics question palette now has a bounded inner horizontal scroller; player actions stay below the question prompt; answer options and the Studies hero have explicit light-theme contrast checks. The Playwright audit exercises full question count/queue, correct and incorrect grading, review restoration, retries, keyboard controls, bookmark/history reload persistence, mobile 390/320 px layouts, light/dark screenshots, and Mathematics mobile site navigation.

The current CI source build, contract and static-export stages have passed. The exact-head full browser run is being re-run after correcting the Review/filter acceptance scenario. Final run IDs/outcomes must be appended before merging. PR #1409 is ready for review and mergeable. Its deploy workflow is not authorized to publish the Worker or export; production remains untouched.

---

## Latest Mathematics mobile navigation refinement — 24 December 2026

Validated code checkpoint: `49d149a4469ee2b05f5c02d168e73a92cf7a6eb0`. Recovery branch: `backup/pr-1409-mathematics-mobile-nav-contract-pass-20261224`.

- Mathematics previously hid its global navigation entirely on mobile. A native, collapsed “Site links” disclosure now exposes those destinations on narrow screens; desktop still shows the same nav row.
- The details disclosure uses the existing canonical `site-nav:start/end` block as its sole source. The standard site-nav generator and test still own all labels, hrefs and active state; no duplicated links were created.
- Added visible focus styling and light/dark menu surfaces.
- Updated the Mathematics directory test to assert the disclosure, single marker block, and the desktop closed-details visibility override.
- Exact-head Site Navigation Contract [#51555619424](https://github.com/guiltythreee/Limitless/actions/runs/51555619424) and Content Processing Engine / Studies interoperability [#51555619379](https://github.com/guiltythreee/Limitless/actions/runs/51555619379) passed. Probability + Node.js 26 [#51555619284](https://github.com/guiltythreee/Limitless/actions/runs/51555619284), Linear Algebra [#51555619336](https://github.com/guiltythreee/Limitless/actions/runs/51555619336), Logical Reasoning [#51555619413](https://github.com/guiltythreee/Limitless/actions/runs/51555619413), Statistics [#51555619239](https://github.com/guiltythreee/Limitless/actions/runs/51555619239), shared engine [#51555619329](https://github.com/guiltythreee/Limitless/actions/runs/51555619329), standalone offline export [#51555619290](https://github.com/guiltythreee/Limitless/actions/runs/51555619290), and five-module staging [#51555619321](https://github.com/guiltythreee/Limitless/actions/runs/51555619321) passed.
- Cloudflare asset-policy validation passed, but deployment and live-site mark were skipped [#51555619261](https://github.com/guiltythreee/Limitless/actions/runs/51555619261). No production deployment.

---

## Latest Statistics workspace refinement — 24 December 2026

The latest validated source checkpoint is `75567ceb1681801c3c2436c623f50b2490ddae44`. Recovery branch: `backup/pr-1409-statistics-studies-hero-build-pass-20261224`.

- Statistics' Studies page now removes the repeated “Studies & Disciplines” eyebrow, keeps a one-sentence learner-facing description, and uses a compact single-destination hero for “Open Statistics workspace”.
- The chapter entry uses a compact heading and one primary “Read theory” action. The other destinations remain closed by default under “Practice and solutions” and “Study offline”.
- Statistics' content architecture is deliberately retained: chapter theory, MCQs, long problems and solutions are the authored Markdown source; the MarkdownReader's native answer disclosures remain in place; the complete section set remains available in the offline chapter pack. No interactive attempt/grading UI or replacement question registry was invented where no structured question IDs or grading/progress contract currently exists.
- No Markdown source, answer or solution content, IDs, offline package, or shared standalone packager changed.
- The expanded Statistics offline contract passed with its new UI assertions, as did the Statistics type-check, static build, deterministic export, Playwright downloaded-chapter acceptance, and screenshot artifact capture: [#51554417367](https://github.com/guiltythreee/Limitless/actions/runs/51554417367). Probability + Node.js 26: [#51554417564](https://github.com/guiltythreee/Limitless/actions/runs/51554417564); Linear Algebra: [#51554417208](https://github.com/guiltythreee/Limitless/actions/runs/51554417208); Logical Reasoning: [#51554417223](https://github.com/guiltythreee/Limitless/actions/runs/51554417223); shared engine: [#51554417363](https://github.com/guiltythreee/Limitless/actions/runs/51554417363); offline export: [#51554417305](https://github.com/guiltythreee/Limitless/actions/runs/51554417305); five-module isolated asset assembly and Wrangler dry-run: [#51554417596](https://github.com/guiltythreee/Limitless/actions/runs/51554417596).
- The new desktop/mobile Statistics Studies captures were inspected. The shorter hero removed the duplicated label and reduced its vertical footprint. The chapter screen still presents one obvious theory action and keeps practice/offline choices secondary.
- Asset-policy validation passed, deploy and live-site mark skipped [#51554417449](https://github.com/guiltythreee/Limitless/actions/runs/51554417449); no production deployment.
- Keep PR #1409 Draft until the full screenshot collection, including all light/dark captures, receives exhaustive reviewer sign-off.

---

# Consistent study workspace — 24 December 2026

## Latest implementation and screenshot review — 24 December 2026

The compact UI source checkpoint is `0cbe7b56572aea40efda55994970f09ff9c17424` on PR #1409. The branch is open, Draft and mergeable; one subsequent mainline commit is unrelated to these Study workspace files.

### Visual changes

- Probability, Linear Algebra and Logical Reasoning course roots use the discipline name as their compact heading, one concise description and the existing Continue learning action. The duplicate large “Study workspace / Study” heading is gone; the chapter/lesson workspace controls remain.
- Their Studies landing pages no longer display the extra “Studies & Disciplines” eyebrow already present in the breadcrumb, nor the internal Active discipline / learning-route / pathway-count badges. The curriculum, existing progress disclosure, Continue learning card, Practice card and resource links are retained.
- Probability's global mobile navigation is a closed-by-default “Site links” disclosure; it is generated from the same canonical global nav entries as desktop, is keyboard-focusable and has visible focus styling.
- Screenshot review uncovered the narrow-screen actionbar wrapping “Check Answer” over three lines. The shared mobile player actionbar now uses a three-column layout with additional width for the main action. Previous / Next remain visible, all labels stay on one line, and Retry uses a short mobile label without changing its accessible name or behavior. Applied to Probability, Linear Algebra and Logical Reasoning.
- All course-intro, navigation, landing-page, and player changes are presentation-only. Existing question IDs/content, queue composition, grading, attempt history, bookmarks, mistakes, test records, progress stores and offline package contracts are unchanged.

### Exact-head CI

Passed at the source checkpoint above:
- Probability + Node.js 26 [#51552132816](https://github.com/guiltythreee/Limitless/actions/runs/51552132816)
- Linear Algebra [#51552132620](https://github.com/guiltythreee/Limitless/actions/runs/51552132620)
- Logical Reasoning [#51552132699](https://github.com/guiltythreee/Limitless/actions/runs/51552132699)
- Statistics [#51552132767](https://github.com/guiltythreee/Limitless/actions/runs/51552132767)
- Shared study engine and structural tests [#51552132591](https://github.com/guiltythreee/Limitless/actions/runs/51552132591)
- Site navigation contract [#51552132627](https://github.com/guiltythreee/Limitless/actions/runs/51552132627)
- Offline export, site-wide search, five-module export/asset assembly, Bookkeys regression and migration, Content Processing Engine, Metallurgy regression, dashboard contracts, P6 contracts and Guideline checks: [#51552132818](https://github.com/guiltythreee/Limitless/actions/runs/51552132818), [#51552132821](https://github.com/guiltythreee/Limitless/actions/runs/51552132821), [#51552132764](https://github.com/guiltythreee/Limitless/actions/runs/51552132764), [#51552132746](https://github.com/guiltythreee/Limitless/actions/runs/51552132746), [#51552132635](https://github.com/guiltythreee/Limitless/actions/runs/51552132635), [#51552132648](https://github.com/guiltythreee/Limitless/actions/runs/51552132648), [#51552132754](https://github.com/guiltythreee/Limitless/actions/runs/51552132754), [#51552132774](https://github.com/guiltythreee/Limitless/actions/runs/51552132774), [#51552132624](https://github.com/guiltythreee/Limitless/actions/runs/51552132624), [#51552132695](https://github.com/guiltythreee/Limitless/actions/runs/51552132695).
- Non-production asset policy and isolated staging passed. The release workflow's deploy job was skipped [#51552132760](https://github.com/guiltythreee/Limitless/actions/runs/51552132760); no production export or Worker deployment occurred.

The screenshot artifacts for the four course areas are attached to their respective build runs. Representative mobile and desktop screenshots were manually inspected after generation; the three-line actionbar regression was corrected and is absent in the new Probability and Logical Reasoning mobile captures. Keep PR #1409 Draft pending final reviewer inspection of the complete screenshot set. Recovery branch: `backup/pr-1409-mobile-actionbar-build-pass-20261224`.

---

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

## Compact-intro cascade correction

A CSS cascade inspection found why the first compact-hero rules had not changed the rendered height: they used :where(...) selectors, which contribute zero selector specificity, while each course stylesheet had more-specific course-inner hero rules setting a 430px minimum and large vertical padding. The shared rules now anchor at both the course hero and inner container, explicitly clear the min-height, reduce padding and heading sizes, and use course-root + Studies-page selectors to win against local course landing styles. This fixes the implementation rather than layering more low-specificity overrides.

Browser acceptance has been extended to measure computed styles at desktop (1280×900) and mobile (390×844) for Probability and Linear Algebra course + Studies introductions, and Logical Reasoning course + Studies introductions. These checks enforce zero decorative minimum height, bounded vertical padding and bounded title size. They are layout-dimension checks, not screenshot-based visual sign-off. A structural test guards the specificity-bearing shared selectors so a future course stylesheet cannot silently restore the old hero dimensions.

- Follow-up to the new layout audit: an initial Logical Reasoning Playwright run failed because the helper invoked Node's `assert` inside the browser page's `evaluate` context, where that Node binding is not available. Moved the heading-presence assertion back to the test process; both Probability/Linear Algebra and Logical Reasoning helpers now only read computed browser styles inside `evaluate`. Structural checks also guard that all three offline acceptance scripts keep the desktop/mobile intro measurements.

- Further reduced the Probability, Linear Algebra and Logical Reasoning course-root introductions to one short sentence (69, 64 and 67 characters respectively); the Continue learning action remains the single primary entry point. A shared structural assertion keeps each description under 100 characters so the Study workspace appears sooner.

## Rendered screenshot evidence

The existing Playwright acceptance runs now optionally save visual-review screenshots from the same static-export routes they already exercise. CI enables this only for the four relevant module builds and publishes separate seven-day artifacts:

- Probability and Linear Algebra: course + Studies screens at desktop/mobile; Studies light/dark; Practice default, Filter & sort, expanded chapter questions and active player states; Filter & sort light/dark at desktop/mobile.
- Logical Reasoning: the same Studies/Practice states, captured from its own static export and question bank.
- Statistics: course/chapter reader and Studies screens at desktop/mobile, with light/dark captures for the course and Studies pages.

The screenshots are opt-in through `STUDY_WORKSPACE_SCREENSHOT_DIR`; normal local test runs do not create image files. The current browser geometry assertions remain in place. Generated screenshots are review evidence, not a claim that human visual review has been completed. Keep PR #1409 Draft until the rendered images are inspected.

## Validation boundary

**Previously validated functional checkpoint:** core workspace `65e75111ef4f333b5075be098c5401db61265abb`; responsive Filter & sort + mobile browser/structural acceptance `6090f5edf73e43b290fffae6e10072ef01a94539`. After that checkpoint, the PR added opt-in desktop/mobile screenshot capture to the four existing Playwright acceptance workflows and merged current `main` (`0e25e018ad4785392e526587d69faf9e9f5d8662`) through merge commits `20598a681ab71cf248b2905f6edf60293abefaf4`, `d90aa78f073654681b032843ef0b2164113fcade` and `3c9f94df8d7eb24a1f18c8ae9910a28bbba9e2ce`. The later merges preserve the verified auto-merge policy and latest live-site status publisher workflow. Fresh exact-head CI on the merged/screenshot-enabled source is pending. Earlier checks below remain evidence for the unchanged implementation, not proof that the new capture path has passed. PR #1409 remains Draft.

Passed:
- **Probability:** production build, shared-header React render regression, type-check, curriculum checks, full downloaded-lesson Playwright acceptance and Node.js 26 compatibility: [#51540455874](https://github.com/guiltythreee/Limitless/actions/runs/51540455874). This includes the full chapter-queue assertions described below.
- **Linear Algebra:** production build, type-check, curriculum checks and full downloaded-lesson Playwright acceptance: [#51540706040](https://github.com/guiltythreee/Limitless/actions/runs/51540706040).
- **Logical Reasoning:** production build, type-check, curriculum checks, full standalone question-set Playwright acceptance and archive key completeness: [#51540706049](https://github.com/guiltythreee/Limitless/actions/runs/51540706049).
- **Statistics:** production build, type-check and offline chapter acceptance: [#51540706192](https://github.com/guiltythreee/Limitless/actions/runs/51540706192).
- **Five-module non-production staging:** all five static export builds, generated routes, repeat-build determinism, asset-tree assembly, content registry/search validation, asset closure and Wrangler dry-run passed: [#51540706129](https://github.com/guiltythreee/Limitless/actions/runs/51540706129). No deployment.
- Shared study engine + structural navigation tests [#51540706100](https://github.com/guiltythreee/Limitless/actions/runs/51540706100), P6 player contracts/builds [#51540706089](https://github.com/guiltythreee/Limitless/actions/runs/51540706089), Bookkeys regression [#51540706172](https://github.com/guiltythreee/Limitless/actions/runs/51540706172), Bookkeys TypeScript migration [#51540706033](https://github.com/guiltythreee/Limitless/actions/runs/51540706033), Metallurgy Regression [#51540706074](https://github.com/guiltythreee/Limitless/actions/runs/51540706074), Site navigation [#51540705989](https://github.com/guiltythreee/Limitless/actions/runs/51540705989), site-wide Search [#51540705999](https://github.com/guiltythreee/Limitless/actions/runs/51540705999), Guideline checks [#51540706261](https://github.com/guiltythreee/Limitless/actions/runs/51540706261), dashboard contracts [#51540706078](https://github.com/guiltythreee/Limitless/actions/runs/51540706078), and Content Processing Engine [#51540705996](https://github.com/guiltythreee/Limitless/actions/runs/51540705996) passed.
- Open-source tooling [#51540706783](https://github.com/guiltythreee/Limitless/actions/runs/51540706783): Python verifiers, upstream release drift, workflow security, JupyterLite build, EPUB quality, OSV differential scan and integration-health report passed. Its browser-quality job was cancelled after unrelated Codeforces browser audits; this is not a study-page visual pass.

### Queue-specific browser evidence

The existing Probability, Linear Algebra and Logical Reasoning Playwright acceptance runners now seed one attempted question in the selected chapter using each course's own progress key. They:
1. Verify the complete chapter question list before filtering.
2. Apply Unattempted, Medium and Last first; verify the active-control count goes from three to two when Difficulty is reset to All.
3. Confirm only the attempted row is removed from the visible list.
4. Open a remaining filtered row and assert the player palette still contains every question in that chapter.
5. Navigate directly to the final question through the player palette.
6. Open a question from the chapter-organised Topic-wise list and repeat the full-queue assertion.

This directly catches the original defect: filters narrow the display but do not truncate the active player queue. All three course browser-acceptance flows passed at the runtime code checkpoint `65e75111ef4f333b5075be098c5401db61265abb`. The later shared structural regression update passed in [#51540706100](https://github.com/guiltythreee/Limitless/actions/runs/51540706100).

### Mobile Practice and popover regression

The same Playwright acceptance runners now exercise the real Practice workspace at a 390 CSS-pixel viewport for Probability, Linear Algebra and Logical Reasoning. They verify that:
1. The mobile chapter list still exposes every question in the selected chapter.
2. Opening a chapter question retains the complete player palette, including the last question.
3. The Filter & sort disclosure keeps all three controls.
4. Its rendered popover bounding box remains inside the viewport.
5. Opening the popover and navigating between list/player states does not create page-wide horizontal overflow.

The first run found a real layout defect: the filter toolbar used a shrink-to-content row, and its popover was anchored to the left edge of a control already positioned at the far right. On narrow screens that could place the panel beyond the viewport. The row now occupies the full available width on mobile, with the count and Filter & sort control separated across that row; the popover is right-anchored and bounded by the viewport. At desktop widths the row switches back to its compact inline layout.

Fresh exact-head acceptance passed:
- Probability and Node.js 26: [#51544063122](https://github.com/guiltythreee/Limitless/actions/runs/51544063122).
- Linear Algebra: [#51544063121](https://github.com/guiltythreee/Limitless/actions/runs/51544063121).
- Logical Reasoning: [#51544063197](https://github.com/guiltythreee/Limitless/actions/runs/51544063197).
- Shared workspace/player structural checks: [#51544063005](https://github.com/guiltythreee/Limitless/actions/runs/51544063005).

These browser checks validate actual layout geometry and interaction at the mobile viewport; they are not screenshot-based human visual approval.

### Current limitations

- Implementation-side rendered screenshot review of the actual Probability, Linear Algebra, Logical Reasoning and Statistics Studies/Practice screens is complete across desktop/mobile and light/dark themes. The outstanding visual gate is explicit owner approval; no owner approval is inferred from this review.
- The duplicate Probability run [#51540706005](https://github.com/guiltythreee/Limitless/actions/runs/51540706005) and standalone offline-export rerun [#51540706018](https://github.com/guiltythreee/Limitless/actions/runs/51540706018) were cancelled during subsequent documentation updates. Their relevant prior acceptance runs passed as cited above.
- Open-source browser-quality runs were cancelled when newer branch heads superseded them; their completed Codeforces, Clang/WASI, Pyodide/JSXGraph, accessibility and Calculus sub-audits had passed in the earlier run before Lighthouse and artifact upload could finish. This workflow is separate from the Study workspace acceptance matrix.

**Deployment:** the PR deploy job was skipped. Isolated five-module staging and Wrangler dry-run passed; no production exports or Cloudflare Worker were deployed.

## Next action

Obtain explicit owner approval of the reviewed screenshots, and finish the exact-head CI run. Keep PR #1409 Draft and do not merge/deploy before those gates.
