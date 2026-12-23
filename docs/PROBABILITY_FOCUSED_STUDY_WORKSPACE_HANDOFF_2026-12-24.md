# Consistent study workspace — 24 December 2026

## User outcome

Across the academic study sections, learners should reach the actual chapter, lesson or question quickly. The introduction should orient without occupying the first screen. Topic-wise practice should be organised by chapter, and opening any question must retain access to the complete selected chapter queue.

## Reuse decision

- **Decision: Borrow.** Extend the existing discipline-owned Probability, Linear Algebra and Logical Reasoning lesson/question stores, their existing Practice components, deep-link state, and shared shared/studies/learner-experience.css.
- Preserve each discipline's question schema, IDs, player adapter, progress/bookmark/mistake/test stores and offline contracts. No parallel question registry, state store, route architecture, package or hosted service.
- Shared styling is applied through the already imported learner-experience stylesheet; no new styling framework or dependency.

## Implemented

- Reduced the vertical footprint and headline scale of the Probability, Linear Algebra and Logical Reasoning course introductions. Applied consistent compact sizing to shared study landing heroes, the Statistics entry surface and Mathematics hub hero. Calculus now loads the same shared stylesheet, including its existing compact study-hero rules.
- Restored a chapter-organised topic-wise question view in Probability, Linear Algebra and Logical Reasoning. It groups chapters by sequence, shows question/attempt counts and compact progress, and expands each chapter into an ordered list of its actual questions. Chapters with no questions remain visible but non-interactive instead of silently omitted.
- Each question row opens the player at that question with the entire chapter queue available; the chapter list and question rows remain in the same practice flow.
- Fixed the practice queue defect across all three question workspaces: the visible question list can be narrowed by attempted status, difficulty or topic, but opening a question now constructs the player queue from the complete selected chapter/scope (or the explicitly selected topic), not the already filtered display list. Sorting remains respected.
- Added scope=topic|rank|all deep-link parsing so chapter rows open the intended question set.
- Existing question IDs, lesson IDs, answer records, attempts, bookmarks, mistake classifications, tests, progress stores and offline data remain unchanged.

## Root cause

QuestionList rendered a filtered list, then passed only that list's keys to the player. That made display filters silently remove questions from the practice session itself. The player queue is now built independently from the selected scope and explicit topic selector; display filters no longer restrict which questions can be reached once a session starts.

The previous topic-wise view was a two-column card grid built from lessons.filter(lesson => lesson.quiz.length). It did not present a chapter hierarchy and omitted chapters without a local quiz. The replacement is an ordered chapter list grouped by sequence, with empty chapters visible and accurately marked.

## Files changed

- probability-source/app/components/Practice.tsx
- probability-source/app/page.tsx
- linear-algebra-source/app/components/Practice.tsx
- linear-algebra-source/app/page.tsx
- logical-reasoning-source/app/components/Practice.tsx
- logical-reasoning-source/app/page.tsx
- shared/studies/learner-experience.css
- Existing tracker and this handoff.

## Validation boundary

- Branch: feat/probability-focused-study-workspace-20261224.
- Exact-head build/CI and rendered desktop/mobile review have not yet been confirmed. Do not claim visual acceptance, successful builds or production deployment until the current PR head has corresponding evidence.
- No production static exports were regenerated and no Cloudflare deployment was requested or performed. After merge, regenerate each affected module's static export using its existing publisher and pass the existing source-commit freshness gate before deployment.
- No new dependency, storage key or data migration.

## Next action

Run the affected Probability, Linear Algebra and Logical Reasoning builds and existing focused app tests on the exact PR head; then review the first-use course landing, chapter list, filtered-question-to-player path and narrow-screen layout.