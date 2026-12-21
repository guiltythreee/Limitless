# Limitless offline downloads: product and engineering standard

**Purpose:** Add downloads only where an offline artifact delivers a complete learner outcome. Do not add a download button to every section for visual consistency.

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
| Probability | Selected-lesson single-file HTML, not a copy of the Next.js application | Implemented in #1077 and published by #1079. The current lesson exports its objective, theory, formulas, worked examples and quiz; offline single/multi/numeric grading, retries and answer explanations work. Prerequisites and all learner progress/account state are excluded. Exact-head Chromium reopened the actual downloaded file with networking disabled. | Keep the artifact lesson-scoped and browser-managed; audit figures and stable IDs before expanding to sequences or multi-lesson packs. It is not indexed by the central Downloads manager. |
| Statistics | Selected topic/lesson data pack, not a copy of the Next.js application | Static export exists; full-app offline package is not implemented. | Export selected datasets/exercises only when the learner outcome is clear. |
| Linear Algebra | Topic/lesson data pack with formulas, figures and exercises | Static export exists; full-app offline package is not implemented. | Preserve renderer and progress contracts rather than cloning the app shell. |
| Logical Reasoning | Selected topic/sequence/archive problem-set HTML with answer/explanation separation | Implemented in #1064 with stable question keys and the module's single, multi-select and numeric grading/answer-reveal rules; learner progress is excluded. Exact-head unit/build and disconnected-Chromium acceptance passed. | Keep as a selected problem-set export, not a full-app copy; the artifact remains a browser-managed HTML download. |
| Metallurgy | Individual paper/solution downloads and course-scoped packs | MT200 exposes all four paper/model-solution pairs through the overview and selected-paper practice view; exact-head Chromium verified all eight downloads, and the refreshed static export is production-published. | Extend only to other course-scoped resources with explicit rights, size and complete-task value; do not package the whole app. |
| Quant Trading | Course-specific notes and exercises only where distinct from Mathematics | Mathematics owns general probability/statistics/linear algebra content. | Avoid duplicate downloads of shared Mathematics material; package only genuinely Quant Trading-specific material. |

## Implementation standards

### Standalone HTML

Use when the page is self-contained and can preserve its complete task flow without authentication, remote APIs or cloud progress. Reuse `shared/offline/standalone-export.js`. Embed same-origin CSS, scripts, static module dependencies, fonts and images. Preserve third-party notices and licence attribution.

Reject dynamic imports, cycles, bare package imports and unresolved `import.meta` asset paths unless a deliberate bundling strategy handles them. Do not silently omit required assets. Clearly label external links/simulations that still require internet. Do not include credentials or learner progress.

The acceptance test must download the actual file, reopen it with network disabled, exercise navigation/math/practice interactions, and inspect failed requests and page errors. Guesstimation, Calculus and Game Theory currently pass this path. A selected question-set export may use a small module-owned inline renderer when snapshotting the entire application would retain an unusable framework runtime; it must preserve the module's grading/answer-reveal semantics, include no learner state, and have no external runtime dependencies. Logical Reasoning PR #1064 adds this pattern with exact-head offline acceptance.

### Structured course/problem packs

Use for content that belongs to a larger application or has stable domain identity. Include only the content required for the learner task. Keep drafts, bookmarks, mastery, revision state and cloud sync separate unless the product explicitly defines a portable progress format. Refresh must preserve learner-authored data and the last-known-good package.

For Codeforces, keep problem packages and custom tests separate: custom tests are local learner data in their own IndexedDB store, while the problem package stores the public statement/assets/samples. Running custom tests still requires the configured online execution provider.

### Code execution

Never imply that a problem download includes an execution runtime. Online Judge0 execution sends source and inputs to the configured provider. A local compiler must pass the shared GNU++17 compatibility corpus, memory/time/output limits, security and offline-cache tests before production integration. PBDS and other unsupported GNU extensions must be labelled remote-only. A local sample pass is not a Codeforces verdict.

### Release and ownership

The curriculum module owns content, stable IDs, prerequisites and learning contracts. The root application owns routes and deployment. The existing exporter owns standalone packaging; the existing IndexedDB/storage-health layer owns structured offline packages. Keep these boundaries intact.

The five static-export modules remain subject to the exact-source freshness guard. Offline-download work must not bypass that release gate or publish source workspaces, build caches or experimental compiler assets.

## Deferred work

- Expand beyond the Probability selected-lesson HTML pilot only after each module has stable IDs, asset/licensing evidence, answer-reveal semantics and explicit progress boundaries. Statistics and Linear Algebra remain candidates for narrow lesson/data packs; do not package either Next.js app as a whole.
- Cross-browser, low-memory and offline-first cache recovery tests for any local WASM compiler.
- A self-hosted Judge0 CE backend remains a separate online execution infrastructure decision.


## Cross-section Downloads view and adapter integration

The section-owned package stores and the standalone exporter remain the canonical implementations. A future central Downloads page must aggregate adapters; it must not become a competing package database or move section payloads into a new global store.

- First adapters: existing Codeforces offline problem library and Math Trainer offline pack.
- Standalone HTML exports (Guesstimation, Calculus, Game Theory and selected Probability/Logical Reasoning lesson or question-set files) remain user-managed browser downloads; do not claim they can be listed, refreshed or removed centrally unless a real supported import/index flow exists. Direct Metallurgy paper files are likewise browser/OS-managed.
- Adapter metadata should include stable package/section identity, package schema and content versions, update time, size, integrity status where available, offline capabilities and online-only omissions.
- Updates must stage, validate and preserve the last-known-good package and all learner-authored data. Removal must be scoped to the selected package.
- Keep service workers section-scoped. Do not add a global worker or second database.
- Bookkeys-imported books and Lectern source PDFs/reading records remain local-only and must never enter shared caches, server packages or cloud sync.

See [the cross-section platform handoff](OFFLINE_DOWNLOADS_PLATFORM_HANDOFF_2026-12-22.md) for the adoption register, implementation sequence and cold-offline acceptance criteria.
