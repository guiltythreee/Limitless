# Network Resilience — implementation handoff (19 December 2026)

## Scope
First implementation milestone under [issue #699](https://github.com/guiltythreee/Limitless/issues/699). This work is separate from storage recovery (#828/#812) and does not change storage ownership or learner-data formats.

## Baseline and preservation
- Base `main`: `7dc05129ff51d02abcafa8b5abec6135bcea3060`.
- Backup branch: `backup/network-resilience-before-metallurgy-retry-20261219`.
- Work branch: `fix/network-resilience-metallurgy-retry-20261219`.
- Prior work: PR #711's retry-hook/shared-panel pattern was inspected, but its branch is stale against current main and was not merged wholesale. Its useful pattern is adapted onto current main. Current main also contains the independent Supabase sync retry/backoff change from commit 7dc0512; this PR complements that account-sync recovery with static course-content recovery.

## Reuse decision
**Borrow.** Extend the existing Metallurgy `loadCourseLessons` loader, `useCourseLessons` hook, shared `ContentPanels`, existing jsdom/React tests, and existing Metallurgy workflow. No TanStack Query, Workbox, new service worker, global cache, or new storage layer is justified by this first failure-path fix.

## Changes
- Indexed lesson/example requests are awaited explicitly. Network errors and invalid content are collected as failures rather than silently mapped to `null`/`[]`.
- The loader retains successfully available topic content in a typed `CourseLessonsLoadError`, including compiled-in fallback lessons.
- The hook preserves partial results, exposes a fresh manual retry, and retries on the browser's `online` event. Cancelled requests cannot update the current view.
- Shared theory/formula/example panels display the failure and retry action while keeping successful partial content visible.
- MT200 question-count fetches reject failed/non-question responses rather than converting them to zero. Weak-area and mastery views show a retryable unavailable state until valid counts load.
- Existing content-panel tests are extended; a new loader + hook integration test is registered in the existing Metallurgy CI workflow.

## Validation
Pending exact-head execution. Required: `npm run test:resilience`, `node --import ./scripts/ts-resolve-hook.mjs scripts/test-lesson-content.mjs`, `node --import ./scripts/ts-resolve-hook.mjs scripts/test-content-panels.mjs`, and the complete Metallurgy workflow/build. Do not treat earlier PR #711 checks as evidence for this new branch.

## Boundaries
No production deployment, generated exports, learner progress, localStorage keys, IndexedDB, Supabase records, Bookkeys/Lectern data, question identities or cache policies are changed. Browser throttling/offline/reconnect acceptance remains outstanding.
