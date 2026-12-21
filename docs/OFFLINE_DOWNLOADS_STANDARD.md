# Limitless offline downloads: product and engineering standard

**Purpose:** Add downloads only where an offline artifact delivers a complete learner outcome. Do not add a download button to every section for consistency alone.

## Decision rules

1. **Choose the artifact around the learner task.** Download a problem, lesson, paper, practice pack or standalone page—not an entire application by default.
2. **Separate content from progress.** Static content and learner state have different lifecycles. Do not embed credentials, authentication state, Supabase records or cloud-sync state in a download.
3. **Preserve stable identity.** Include schema version, stable topic/problem IDs, source/update metadata and explicit prerequisites where relevant.
4. **Make the offline boundary explicit.** Reading, editing, saving drafts and executing code are separate capabilities. A cached statement does not imply an available compiler or online-judge verdict.
5. **Fail closed on incomplete packaging.** Validate every required asset, module dependency and resource URL. Report unavailable assets; never label a partial package complete.
6. **Use existing storage and recovery systems.** Prefer the established IndexedDB and storage-health abstractions for structured learner packages. Do not create a second cache/database or silently sync local packages to the cloud.
7. **Test the real offline path.** Download while online, reopen in a fresh browser context with network disabled, exercise navigation and interactions, and assert there are no failed resource requests or page errors.
8. **Prefer open, reusable tooling.** Before implementing a packager or renderer, inspect the current repository and compatible open-source alternatives. Record immutable version/commit evidence for adopted external components.

## Current decision matrix

| Area | Best offline artifact | Current state | Decision |
|---|---|---|---|
| Codeforces practice | Selected problem packages with statement, assets, public samples and local drafts | Implemented; IndexedDB package library and offline reading are available. Compilation still uses external Judge0 CE and requires internet. | Keep extending the existing workspace. Do not claim offline execution. |
| Maths Trainer | Downloadable practice pack with questions and local-first progress backup/restore | Offline pack and browser round-trip acceptance are merged. | Keep the current pack format and storage boundaries; extend only when a new exercise type requires it. |
| Guesstimation | Single-file HTML lesson/practice experience | Implemented in PR #1047; static module dependencies are bundled, KaTeX assets are pinned/embedded, and Chromium offline acceptance passed. | Good fit for standalone HTML because the lesson page is self-contained and has no cloud-progress dependency. |
| Probability | Topic/lesson data pack, not a copy of the Next.js application | Static export exists; full-app offline package not implemented. | Wait for stable lesson manifests and explicit local-progress boundaries. |
| Statistics | Topic/lesson data pack, not a copy of the Next.js application | Static export exists; full-app offline package not implemented. | Same as Probability. Export selected datasets/exercises only when the learner outcome is clear. |
| Linear Algebra | Topic/lesson data pack with formulas, figures and exercises | Static export exists; full-app offline package not implemented. | Same as Probability; preserve renderer and progress contracts rather than cloning the app shell. |
| Logical Reasoning | Problem-set pack with answer/explanation separation | Static export exists; full-app offline package not implemented. | Candidate for selected problem sets once stable IDs and answer-reveal behavior are portable. |
| Metallurgy | Individual paper/solution downloads and course-scoped packs | Static export and MT200 papers/model solutions exist. | Prefer paper/solution-scoped files or course packs; do not package the whole app as one HTML file. |
| Game Theory | Lesson/problem-set pack | No published content target currently identified. | Do not add a download control until there is real, stable content to package. |
| Quant Trading | Course-specific notes and exercises only where distinct from Mathematics | Mathematics owns general probability/statistics/linear algebra content. | Avoid duplicate downloads of shared Mathematics material; package only genuinely Quant Trading-specific material. |

## Implementation notes

### Standalone HTML

Use when the page is self-contained and can preserve its complete task flow without auth, remote APIs or cloud progress. Embed same-origin CSS, classic scripts, static module dependencies, fonts and images. Pin any unavoidable external runtime by immutable version and preserve its license/attribution notices. Reject dynamic imports, cycles, bare package imports and import.meta asset paths unless a deliberate bundling strategy handles them.

### Structured course/problem packs

Use for content that belongs to a larger application or has stable domain identity. Include only the content required for the learner task. Keep drafts, bookmarks, mastery, revision state and cloud sync separate unless the product explicitly defines a portable progress format. Refresh must preserve learner-authored data and the last-known-good package.

### Code execution

Never imply that a problem download includes an execution runtime. If compilation requires Judge0 or another hosted service, say so at the point of use. Offline compilation is a separate product decision requiring an actual local/WebAssembly runtime, bundle-size review, sandboxing and browser acceptance.

### Release and ownership

- The source module owns curriculum and content contracts.
- The shared exporter owns only artifact packaging and validation.
- The root application owns production routes and deployment.
- Generated outputs are rebuilt from one source snapshot and merged only after exact-head checks pass.
- A release is complete only after the production Worker version and post-deploy smoke tests are verified.
