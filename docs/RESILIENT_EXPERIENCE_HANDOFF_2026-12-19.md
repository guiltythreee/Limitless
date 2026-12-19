# Network Resilience — implementation handoff (19 December 2026)

## Scope
First implementation milestone under [issue #699](https://github.com/guiltythreee/Limitless/issues/699). This work is separate from storage recovery (#828/#812) and does not change storage ownership or learner-data formats.

## Baseline and preservation
- First pilot base `main`: `7dc05129ff51d02abcafa8b5abec6135bcea3060` (Metallurgy PR #860).
- Current Probability pilot base `main`: `883f1c83c3904e32270182a0d1813dd05de73a46`.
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

## Milestone 2 — Probability Books (19 December 2026)

- Work branch: `fix/probability-book-retry-20261219`.
- Preservation branch: `backup/probability-book-retry-pre-implementation-20261219`.
- Extend the existing Book 01/Book 02 request effects; do not add a global query/cache or service-worker layer.
- Book 01 loads question and solution sources independently, retains whichever source succeeds, shows the failed source with an actionable Retry, and clears prior chapter content only when changing chapters.
- Book 02 retains its bundled fallback chapter catalogue if the catalogue request fails, but exposes Retry for failed chapter/solution text requests. The same-screen request retries on manual action or browser reconnect.
- Existing cancellation guards remain active. Local progress keys, progress payloads, reward ledgers and cloud-sync ownership are unchanged.
- Added a React/jsdom test that proves Book 01 partial question visibility and solution recovery, and Book 02 online-event recovery. The Probability build workflow runs the test on both Node 22 and Node 26.

## Boundaries
No production deployment, production route verification, generated export, learner progress, localStorage keys, IndexedDB, Supabase records, Bookkeys/Lectern data, question identities or cache policies are changed by this source change. Exact-head Probability CI/build remains the acceptance gate; real-browser network throttling/offline/reconnect acceptance remains outstanding.
