# Probability focused study workspace — 24 December 2026

## User outcome

When a learner opens a Probability chapter, the lesson or question should be the visual focus. Secondary review tools remain available without competing with the main study activity.

## Reuse decision

- **Decision: Borrow.** Keep the existing Probability page, chapter/section state, question bank, question list, learning-player session, bookmark/mistake stores and Progress view.
- Reuse evidence: `probability-source/app/page.tsx`, `probability-source/app/components/Practice.tsx`, `probability-source/app/components/Analysis.tsx`, `probability-source/app/components/Dashboard.tsx`, `shared/studies/StudyModeTabs.ts` and `shared/studies/StudyUtilityNav.ts` were inspected on current main.
- No new package, state store, route, question engine, progress contract or hosted service.
- The shared utility navigation was intentionally removed from the Probability practice view because six equally weighted destinations were duplicating the main activity hierarchy. Existing review destinations remain reachable through a compact disclosure.

## Implemented on this branch

- Practice now opens directly to the current question list rather than a large overview dashboard.
- Removed the peer navigation row for Overview, All Questions, Topic-wise, Bookmarked Questions, My Mistakes and Test History.
- Question scope (this topic, current sequence, or all Probability questions) is integrated into the compact Questions toolbar.
- Bookmarks, mistakes and test history remain accessible under a secondary Review disclosure.
- Removed the duplicate floating Analysis action; Progress remains available from the existing Progress destination.
- Removed the repeated Learn / Practice / Progress shortcuts from the Probability header. The chapter's Learn / Examples / Practice / Test modes remain the canonical in-chapter navigation.
- Reduced the chapter mode tabs' height and width while retaining responsive wrapping, focus styling and all four modes.
- Legacy `overview` and `topics` initial view values are normalised to the question list. Existing deep-link query parameters and saved learner data are not migrated or deleted.

## Files changed

- `probability-source/app/components/Practice.tsx`
- `probability-source/app/page.tsx`
- `probability-source/app/globals.css`

## Validation boundary

- Branch was created from current `main` at `73a54c7740e3b679f73cddfad166a913826b5881`; it remains based on that exact mainline snapshot. Commit count is not used as a completion signal.
- No new dependencies or storage keys.
- Exact-head Probability build/CI and rendered browser review are pending. Do not claim visual acceptance or production deployment.
- Because Probability is statically exported, after merge its generated export must be refreshed through the existing Probability publisher and pass the existing source-commit freshness gate before any Cloudflare deployment.
- No production deployment requested or performed.

## Next action

Open a draft PR, inspect exact-head Probability checks, then review the actual chapter reading and practice flow at desktop and narrow widths. Preserve the four lesson modes, question attempt history, bookmarks, mistake classifications and test records.
