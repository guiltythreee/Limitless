# Limitless offline downloads: product and engineering standard

**Purpose:** Add downloads only where an offline artifact delivers a complete learner outcome. Do not add a download button to every section for visual consistency.

## Shipped v1 — production verified (22 December 2026)

- The central `/downloads/` page lists structured packages from Codeforces and Math Trainer. Its adapters report package metadata and expose safe, section-owned removal; the page does not own a global package database.
- The `/downloads/` service worker is restricted to its own shell and shared adapter assets. It does not cache course packages, learner data or other sections.
- Standalone HTML exports are available for Guesstimation, Calculus, Game Theory, Logical Reasoning, selected Probability lessons and selected Linear Algebra lessons. These are browser/OS-managed files and do not automatically appear in the central Downloads list.
- Metallurgy MT200 provides individual paper/model-solution downloads; the practice workspace downloads the selected pair. It is not a whole-course offline application.
- Probability and Linear Algebra selected-lesson files include the objective, theory, formulas, worked examples and any available quiz questions. The shared renderer preserves each module's single-select, multi-select partial-credit and numeric-tolerance grading. Prerequisites and all saved learner state are excluded; Linear Algebra also excludes Matrix Lab, chapter tests and its Analysis, Coverage and Experiment tabs.
- Production deployment [#50914030895](https://github.com/guiltythreee/Limitless/actions/runs/50914030895) deployed Worker `c6bae783-bf11-463a-bf99-4e72f52bdf75` from main `547d4dcfcbc67273e3d6349656ef3ce33de543a0`. Exact-version production smoke passed for Probability, Linear Algebra, Downloads and the manager's scoped assets; Maths Trainer's seven production browser/progress-backup checks and the 353-document search index also passed.

## Decision rules

1. **Choose the artifact around the learner task.** Download a problem, lesson, paper, practice pack or standalone page—not an entire application by default.
2. **Separate content from progress.** Static content and learner state have different lifecycles. Do not embed credentials, authentication state, Supabase records or cloud-sync state in a download.
3. **Preserve stable identity.** Structured packs need schema version, stable topic/problem IDs, source/update metadata and explicit prerequisites where relevant.
4. **Make the offline boundary explicit.** Reading, editing, saving drafts and executing code are separate capabilities. A cached statement does not imply an available compiler or online-judge verdict.
5. **Fail closed on incomplete packaging.** Validate every required asset, module dependency and resource URL. Report unavailable assets; never label a partial package complete.
6. **Use existing storage and recovery systems.** Prefer established IndexedDB and storage-health abstractions for structured learner packages. Do not create a second cache/database or silently sync local packages to the cloud.
7. **Test the real offline path.** Download while online, reopen in a fresh browser context with network disabled, exercise navigation and interactions, and assert there are no failed required-resource requests or page errors.
8. **Prefer open, reusable tooling.** Before implementing a packager or renderer, inspect current repository implementations and compatible open-source alternatives. Record immutable version/commit and licence evidence for adopted components.

## Current decision matrix

| Area | Best offline artifact | Current state | Decision |
|---|---|---|---|
| Codeforces practice | Selected problem packages with statements, embedded assets, public samples and local drafts; separate local custom tests | Implemented. IndexedDB package library and offline reading work. Custom tests are stored separately in IndexedDB v2. Execution still uses external Judge0 CE and requires internet. | Keep extending the existing workspace. Never claim offline execution or an official verdict from local tests. |
| Maths Trainer | Downloadable practice pack with questions and local-first progress backup/restore | Offline pack and browser round-trip acceptance are merged and production-tested. | Keep the existing pack format and storage boundaries. Extend only when a new exercise type requires it. |
| Guesstimation | Single-file HTML lesson/practice experience | Implemented; offline Chromium acceptance passed. | Good fit for standalone HTML because its lesson page is self-contained and has no cloud-progress dependency. |
| Calculus | Single-file HTML course copy with lessons, formulas, figures and interactive practice | Implemented in PR #1056; disconnected-browser acceptance passed. | Use the shared standalone exporter. External links require internet; downloaded content does not sync progress. |
| Game Theory | Single-file HTML course copy with stages, topics, lessons and answer disclosures | Implemented in PR #1056; three stages, seven topics and 17 lessons passed disconnected-browser acceptance. | Use the shared standalone exporter. The external Evolution of Trust simulation and publisher resources require internet. |
| Probability | One selected lesson as self-contained HTML | Implemented in #1077; shared renderer in #1082; refreshed export #1085 production-published. Includes objective, theory, formulas, worked examples and available quiz questions; single/multi/numeric grading parity is tested. Prerequisites and progress are excluded. | Keep browser-managed and lesson-scoped. Do not imply a whole pathway/course or central-library package. |
| Statistics | Selected chapter or exercise pack with separate answer/solution handling | No offline download action. Static export #1083 was refreshed; chapter/question content includes short-answer and other semantics that need a dedicated audit. | Audit stable IDs, dataset licensing/size, short-answer validation and solution reveal before choosing a complete offline task. |
| Linear Algebra | One selected lesson with formulas, worked examples and graded practice | Implemented in #1082 and production-published in #1087. Uses the shared selected-lesson renderer and the module's single/multi/numeric grader; Matrix Lab, chapter tests, Analysis/Coverage and Experiment tabs, prerequisites and learner state are excluded. | Keep lesson-scoped and browser-managed; do not imply the Matrix Lab or whole application is offline. |
| Logical Reasoning | Selected topic/sequence/archive problem-set HTML with answer/explanation separation | Implemented in #1064; refreshed export #1084 production-published. Stable question keys and single/multi/numeric grading are preserved; learner progress is excluded. | Keep selected question-set exports; do not copy the full app or index browser-managed files centrally. |
| Metallurgy | Individual paper/solution downloads and course-scoped packs | MT200 exposes all four paper/solution pairs; the selected-paper practice workflow downloads the chosen pair. Refreshed export #1086 is production-published. | Prefer paper/solution-scoped files or course packs; do not package the whole app as one HTML file. |
| Quant Trading | Course-specific notes and exercises only where distinct from Mathematics | Mathematics owns general probability/statistics/linear algebra content. | Avoid duplicate downloads of shared Mathematics material; package only genuinely Quant Trading-specific material. |

## Implementation standards

### Standalone HTML

Use when the page is self-contained and can preserve its complete task flow without authentication, remote APIs or cloud progress. Reuse `shared/offline/standalone-export.js` for whole-page standalone exports such as Guesstimation, Calculus and Game Theory. For selected lesson/question-set files where a DOM snapshot would include application runtime or progress UI, use `shared/offline/lesson-export.ts` for the common lesson schema and a module-owned renderer where the question-set schema differs. Probability and Linear Algebra use thin wrappers around the shared renderer; Logical Reasoning retains its module-owned question-set renderer. Embed required CSS/JS/content in the file and preserve third-party notices and licence attribution.

Reject dynamic imports, cycles, bare package imports and unresolved `import.meta` asset paths unless a deliberate bundling strategy handles them. Do not silently omit required assets. Clearly label external links/simulations that still require internet. Do not include credentials or learner progress.

The acceptance test must download the actual file, reopen it with network disabled, exercise navigation/math/practice interactions, and inspect failed requests and page errors. Guesstimation, Calculus, Game Theory, Logical Reasoning, Probability and Linear Algebra have passed their respective disconnected-browser acceptance. Selected lesson/question-set exports use a small self-contained renderer when snapshotting the entire application would retain an unusable framework runtime or progress UI; the shared `shared/offline/lesson-export.ts` implementation is used by Probability and Linear Algebra, while Logical Reasoning retains its module-owned renderer. All preserve grading/answer-reveal semantics, exclude learner state and have no external runtime dependencies.

### Structured course/problem packs

Use for content that belongs to a larger application or has stable domain identity. Include only the content required for the learner task. Keep drafts, bookmarks, mastery, revision state and cloud sync separate unless the product explicitly defines a portable progress format. Refresh must preserve learner-authored data and the last-known-good package.

For Codeforces, keep problem packages and custom tests separate: custom tests are local learner data in their own IndexedDB store, while the problem package stores the public statement/assets/samples. Running custom tests still requires the configured online execution provider.

### Code execution

Never imply that a problem download includes an execution runtime. Online Judge0 execution sends source and inputs to the configured provider. A local compiler must pass the shared GNU++17 compatibility corpus, memory/time/output limits, security and offline-cache tests before production integration. PBDS and other unsupported GNU extensions must be labelled remote-only. A local sample pass is not a Codeforces verdict.

### Release and ownership

The curriculum module owns content, stable IDs, prerequisites and learning contracts. The root application owns routes and deployment. The shared exporter owns whole-page standalone packaging; `shared/offline/lesson-export.ts` owns selected lesson HTML/CSP/quiz packaging; Logical Reasoning owns its schema-specific question-set renderer; existing IndexedDB/storage-health layers own structured offline packages. Keep these boundaries intact.

The five static-export modules remain subject to the exact-source freshness guard. Offline-download work must not bypass that release gate or publish source workspaces, build caches or experimental compiler assets.

## Deferred work

- Additional structured lesson/problem packs for Statistics only after stable manifests, complete resource closure, answer semantics and progress boundaries are demonstrated. Probability and Linear Algebra currently have selected-lesson HTML exports, not structured course packs.
- Cross-browser, low-memory and offline-first cache recovery tests for any local WASM compiler.
- A self-hosted Judge0 CE backend remains a separate online execution infrastructure decision.


## Cross-section Downloads view and adapter integration

The central `/downloads/` page is shipped and production-verified. It federates metadata and safe removal for the existing section-owned Codeforces and Math Trainer structured package stores; it is not a competing package database and does not move section payloads into a new global store.

- Current adapters: existing Codeforces offline problem library and Math Trainer offline pack. The v1 contract lists package metadata and supports removal only when the section adapter explicitly advertises it.
- Standalone HTML exports (Guesstimation, Calculus, Game Theory, Logical Reasoning, Probability and Linear Algebra) and direct Metallurgy paper files remain user-managed browser downloads; do not claim they can be listed, refreshed or removed centrally unless a real supported import/index flow exists.
- Adapter metadata should include stable package/section identity, package schema and content versions, update time, size, integrity status where available, offline capabilities and online-only omissions.
- Updates must stage, validate and preserve the last-known-good package and all learner-authored data. Removal must be scoped to the selected package.
- Keep service workers section-scoped. Do not add a global worker or second database.
- Bookkeys-imported books and Lectern source PDFs/reading records remain local-only and must never enter shared caches, server packages or cloud sync.

See [the cross-section platform handoff](OFFLINE_DOWNLOADS_PLATFORM_HANDOFF_2026-12-22.md) for the adoption register, implementation sequence and cold-offline acceptance criteria.
