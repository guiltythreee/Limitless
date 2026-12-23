# Limitless offline downloads: product and engineering standard

**Purpose:** Add downloads only where an offline artifact delivers a complete learner outcome. Do not add a download button to every section for visual consistency.

## Shipped v1 — production verified (22 December 2026)

- The central `/downloads/` page federates optional public Codeforces problem copies and reports Math Trainer's automatically cached app assets. It supports only adapter-advertised removal and does not own a global package database.
- The `/downloads/` service worker is scoped to its own shell assets; it does not cache course packages, learner data or other sections.
- Standalone HTML downloads are available for Guesstimation, Calculus, Game Theory, Logical Reasoning question sets, selected Probability lessons, selected Linear Algebra lessons and complete Statistics chapters.
- Metallurgy MT200 papers and model solutions are read only inside the in-app practice workspace. No paper or solution download controls are provided.
- Probability and Linear Algebra selected lessons use `shared/offline/lesson-export.ts`. Statistics chapters use the canonical Markdown reader and `shared/offline/standalone-export.js`, preserving native expandable answers.
- Production [run #50993207696](https://github.com/guiltythreee/Limitless/actions/runs/50993207696) deployed Worker `3252adea-d5c4-4e38-8012-a4b458395398` from main `fd26615b6d64397c08cc199e7f7ff509aaea25f0`. The five-export freshness gate, production route/assets, Maths Trainer browser/progress-backup checks and 358-document search-index verification passed.



## Clarified scope — offline feature availability, not content downloads

The current product objective is to make Limitless application functionality usable offline after the learner has visited the relevant feature while online. It is **not** to let learners bulk-download Limitless-owned academic content or entire course sections.

- Cache only the reviewed application shell and the code/runtime assets required to operate the feature (HTML shell, JavaScript modules, CSS, fonts and essential interface assets where they contain no course material).
- Do not create or publish whole-course, chapter, lesson, question-bank, example, answer-key, PDF/EPUB or generated academic-content bundles as part of this work.
- Do not cache API responses, account/authentication state, Supabase data, cloud-sync payloads, private responses or learner records. Keep existing local-first learner storage under its owning feature.
- Keep each feature's service worker and cache scope owned by that feature. Do not introduce a global service worker, second package database or cross-feature cache that absorbs module-owned data.
- If a feature's HTML or JavaScript currently embeds substantial academic content, it is not safe to label that asset as application-only. Split the app shell from the content source first, or leave that feature online-only.
- Existing, separately approved offline capabilities (for example the Codeforces selected-problem library and Math Trainer's current local practice support) are not silently migrated or deleted by this scope change. Do not expand them or claim their content is application code; preserve their existing explicit ownership and labels until separately reviewed.
- The central Downloads experience should describe offline-ready features and their actual capabilities, not offer new Limitless course-content bundles. Offline availability must be verified by a cold reopen with networking disabled.

## Decision rules

1. **Separate application availability from content exports.** For new offline-function work, cache only the reviewed app shell and feature/runtime code; do not add downloads of Limitless-owned lessons, papers, question banks, examples or whole courses. Existing explicitly approved, task-scoped content exports remain separately governed by their owning modules and are not a template for new work.
2. **Separate content from progress.** Static content and learner state have different lifecycles. Do not embed credentials, authentication state, Supabase records or cloud-sync state in a download.
3. **Preserve stable identity.** Structured packs need schema version, stable topic/problem IDs, source/update metadata and explicit prerequisites where relevant.
4. **Make the offline boundary explicit.** Reading, editing, saving drafts and executing code are separate capabilities. A cached statement does not imply an available compiler or online-judge verdict.
5. **Fail closed on incomplete packaging.** Validate every required asset, module dependency and resource URL. Report unavailable assets; never label a partial package complete.
6. **Use existing storage and recovery systems.** Prefer established IndexedDB and storage-health abstractions for structured learner packages. Do not create a second cache/database or silently sync local packages to the cloud.
7. **Test the real offline path.** Visit while online and allow automatic app caching to complete, reopen in a fresh browser context with network disabled, exercise navigation and interactions, and assert there are no failed required-resource requests or page errors.
8. **Prefer open, reusable tooling.** Before implementing a packager or renderer, inspect current repository implementations and compatible open-source alternatives. Record immutable version/commit and licence evidence for adopted components.



### Downloads interface acceptance

The central Downloads page must distinguish application assets from content records. Feature-owned app code should be cached automatically after the first successful online visit and refreshed automatically when its service worker updates; do not require a manual download action. Label optional third-party public problem copies as such. Never describe a Limitless-owned course, chapter, lesson, question bank or answer key as an app shell. If a feature cannot separate code from academic content, do not offer it as an application-only offline capability until the boundary is fixed.

The following matrix records existing, separately approved offline artifacts and their module-owned limits. It is an inventory of shipped behavior, not authorization to add new Limitless content downloads under the app-only scope.

## Current decision matrix

| Area | Best offline artifact | Current state | Decision |
|---|---|---|---|
| Codeforces practice | Selected problem packages with statements, embedded assets, public samples and local drafts; separate local custom tests | Implemented. IndexedDB package library and offline reading work. Custom tests are stored separately in IndexedDB v2. Execution still uses external Judge0 CE and requires internet. | Keep extending the existing workspace. Never claim offline execution or an official verdict from local tests. |
| Maths Trainer | Feature-owned app/runtime assets cached automatically after the first successful online visit | The app shell and exercise engine are cached by the Math Trainer service worker; local progress and backups remain separate. | Keep the app cache limited to reviewed runtime assets. Do not package lessons, question banks, answers or learner records. |
| Guesstimation | Single-file HTML lesson/practice experience | Implemented; offline Chromium acceptance passed. | Good fit for standalone HTML because its lesson page is self-contained and has no cloud-progress dependency. |
| Calculus | Single-file HTML course copy with lessons, formulas, figures and interactive practice | Implemented in PR #1056; disconnected-browser acceptance passed. | Use the shared standalone exporter. External links require internet; downloaded content does not sync progress. |
| Game Theory | Single-file HTML course copy with stages, topics, lessons and answer disclosures | Implemented in PR #1056; three stages, seven topics and 17 lessons passed disconnected-browser acceptance. | Use the shared standalone exporter. The external Evolution of Trust simulation and publisher resources require internet. |
| Probability | One selected lesson as self-contained HTML | Implemented in #1077; shared renderer in #1082; refreshed export #1095 production-published. Includes objective, theory, formulas, worked examples and available quiz questions. Single/multi/numeric grading parity and disconnected Chromium acceptance passed. Prerequisites and learner state are excluded. | Keep browser-managed and lesson-scoped; do not imply a whole pathway or central-library package. |
| Statistics | Complete selected chapter as standalone HTML | Implemented in #1090 and published in #1092. Reuses the canonical Markdown reader and standalone exporter; includes all registry-declared sections and native expandable answers. Chapter 1 has five sections and 165 answer disclosures; Chapter 5 includes only its three available sections. Learner state is excluded. | Keep chapter-scoped and browser-managed; do not package the Next.js application or imply learner progress sync. |
| Linear Algebra | One selected lesson with formulas, worked examples and graded practice | Implemented in #1082 and published in #1093. Uses the shared selected-lesson renderer and module grader; Matrix Lab, chapter tests, Analysis/Coverage, Experiment, prerequisites and learner state are excluded. | Keep lesson-scoped and browser-managed; do not imply Matrix Lab or the whole application is offline. |
| Logical Reasoning | Selected topic/sequence/archive problem-set HTML with answer/explanation separation | Implemented in #1064 with stable question keys and the module's single, multi-select and numeric grading/answer-reveal rules; learner progress is excluded. Exact-head unit/build and disconnected-Chromium acceptance passed. | Keep as a selected problem-set export, not a full-app copy; the artifact remains a browser-managed HTML download. |
| Metallurgy | In-app question-by-question practice with expandable model solutions and a complete marking scheme | MT200 presents all four paper/solution pairs only inside the practice workspace. Learners can reveal the matching solution or open the full marking scheme. No paper or solution downloads are offered. | Keep the existing in-app reader. Do not add paper/solution download controls, a second package store or an offline app. |
| Quant Trading | Course-specific notes and exercises only where distinct from Mathematics | Mathematics owns general probability/statistics/linear algebra content. | Avoid duplicate downloads of shared Mathematics material; package only genuinely Quant Trading-specific material. |

## Implementation standards

### Standalone HTML

Use when the page is self-contained and can preserve its complete task flow without authentication, remote APIs or cloud progress. Reuse `shared/offline/standalone-export.js`. Embed same-origin CSS, scripts, static module dependencies, fonts and images. Preserve third-party notices and licence attribution.

Reject dynamic imports, cycles, bare package imports and unresolved `import.meta` asset paths unless a deliberate bundling strategy handles them. Do not silently omit required assets. Clearly label external links/simulations that still require internet. Do not include credentials or learner progress.

The acceptance test must download the actual file, reopen it with network disabled, exercise navigation/math/practice interactions, and inspect failed requests and page errors. Guesstimation, Calculus, Game Theory, Logical Reasoning, Probability, Linear Algebra and Statistics have passed their respective disconnected-browser acceptance. A selected question-set export may use a small module-owned inline renderer when snapshotting the entire application would retain an unusable framework runtime; it must preserve the module's grading/answer-reveal semantics, include no learner state, and have no external runtime dependencies. Logical Reasoning PR #1064 adds this pattern with exact-head offline acceptance.

### Structured course/problem packs

Use for content that belongs to a larger application or has stable domain identity. Include only the content required for the learner task. Keep drafts, bookmarks, mastery, revision state and cloud sync separate unless the product explicitly defines a portable progress format. Refresh must preserve learner-authored data and the last-known-good package.

For Codeforces, keep problem packages and custom tests separate: custom tests are local learner data in their own IndexedDB store, while the problem package stores the public statement/assets/samples. Running custom tests still requires the configured online execution provider.

### Code execution

Never imply that a problem download includes an execution runtime. Online Judge0 execution sends source and inputs to the configured provider. A local compiler must pass the shared GNU++17 compatibility corpus, memory/time/output limits, security and offline-cache tests before production integration. PBDS and other unsupported GNU extensions must be labelled remote-only. A local sample pass is not a Codeforces verdict.

### Release and ownership

The curriculum module owns content, stable IDs, prerequisites and learning contracts. The root application owns routes and deployment. The shared standalone exporter owns whole-page and Statistics chapter packaging; the shared lesson renderer owns selected Probability and Linear Algebra lesson packaging; Logical Reasoning owns its schema-specific question-set renderer. Existing IndexedDB/storage-health layers own structured offline packages. Keep these boundaries intact.

The five static-export modules remain subject to the exact-source freshness guard. Offline-download work must not bypass that release gate or publish source workspaces, build caches or experimental compiler assets.

## Deferred work

- Expand beyond the shipped Probability/Linear Algebra lesson and Statistics chapter exports only after each additional artifact has stable IDs, asset/licensing evidence, complete resource closure, answer-reveal semantics and explicit progress boundaries. Do not package a Next.js application as a whole.
- Cross-browser, low-memory and offline-first cache recovery tests for any local WASM compiler.
- A self-hosted Judge0 CE backend remains a separate online execution infrastructure decision.


## Cross-section Downloads view and adapter integration

The section-owned package stores and standalone exporters remain canonical. The central `/downloads/` page is shipped and production-verified; it federates existing Codeforces and Maths Trainer adapters without becoming a competing package database or moving section payloads into a global store.

- Current adapters: existing Codeforces offline problem library and Math Trainer offline pack. Removal is available only when the owning adapter explicitly supports it.
- Standalone HTML exports (Guesstimation, Calculus, Game Theory, Logical Reasoning, Probability, Linear Algebra and Statistics) remain user-managed browser downloads; do not claim they can be listed, refreshed or removed centrally unless a real supported import/index flow exists. MT200 papers and model solutions are in-app only and are not offered as downloads.
- Adapter metadata should include stable package/section identity, package schema and content versions, update time, size, integrity status where available, offline capabilities and online-only omissions.
- Updates must stage, validate and preserve the last-known-good package and all learner-authored data. Removal must be scoped to the selected package.
- Keep service workers section-scoped. Do not add a global worker or second database.
- Bookkeys-imported books and Lectern source PDFs/reading records remain local-only and must never enter shared caches, server packages or cloud sync.

See [the cross-section platform handoff](OFFLINE_DOWNLOADS_PLATFORM_HANDOFF_2026-12-22.md) for the adoption register, implementation sequence and cold-offline acceptance criteria.

### Central Downloads adapter extension contract

The existing `shared/offline/downloads-manager.mjs` uses `shared/offline/downloads-adapter-registry.mjs` to federate section-owned metadata and removal operations.

- An adapter declares a stable ID, section label and `list()`; it may expose `remove(item)` only when the owning feature safely supports removal.
- The registry isolates section inspection failures, normalizes package source identity and delegates removal back to the owning adapter.
- New adapters are registered by the central Downloads entry point. They must report actual offline capabilities and online-only omissions, and must never expose learner records as removable app packages.
- The Downloads shell precache must include `shared/offline/downloads-adapter-registry.mjs`; bump the `limitless-downloads-shell-v*` cache version when the registry module or its imported dependencies change, and verify a cold-offline reopen.
- This registry is an inventory/removal extension point, **not** a package downloader, cache, service worker, storage engine or content database. App/runtime caching and structured local data remain in their existing feature-owned implementations.
