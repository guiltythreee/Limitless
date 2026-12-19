# Network Resilience — implementation handoff (19 December 2026)

## Scope
Network-resilience work under [issue #699](https://github.com/guiltythreee/Limitless/issues/699). The first Metallurgy implementation has merged; the homepage Learning Pulse retry is the next bounded pilot. This work is separate from storage recovery (#828/#812) and does not change storage ownership or learner-data formats.

## Baseline and preservation
- Base `main`: `7dc05129ff51d02abcafa8b5abec6135bcea3060`.
- Backup branch: `backup/network-resilience-before-metallurgy-retry-20261219`.
- First implementation branch: `fix/network-resilience-metallurgy-retry-20261219` (PR #860, merged).
- Current homepage branch: `fix/network-resilience-home-pulse-retry-20261219`.
- Current baseline: `d4b065fcd8f4d6e7fcc7aec8afd88c16c80d8268`.
- Current backup: `backup/home-pulse-network-recovery-pre-change-20261219` (pre-change main) and `backup/home-pulse-resilience-before-main-sync-20261219` (pre-sync branch head).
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

## Validation — Metallurgy pilot
- PR #860 merged as `f4f3272f5806234b11a3281d8cc88ba4fa8810b7`.
- Exact-head checks passed: Metallurgy regression/content/question-quality, shared question-quality/engine/core, site navigation, dashboard contract, browser quality, workflow security, Python verifiers, JupyterLite, EPUB, OSV differential scan, upstream drift and Agent PR evidence.
- Browser throttling/offline/reconnect acceptance remains outstanding.

## Current next pilot — homepage Learning Pulse (PR #863)
- The static hub shell renders a permanent loading placeholder if `home-learning-intelligence.mjs` or one of its static dependencies fails to import. `home-dashboard.js` swallowed the rejection and returned `null`.
- The current branch replaces that silent failure with an accessible unavailable state and a reload-to-retry control. A full document reload resets the browser module map, including failed transitive imports.
- The existing learning-player contract workflow already runs `scripts/test-learning-intelligence-ui-contract.mjs`; that test now asserts the failure state and retry contract. Exact-head CI is pending. Required: the P6 Learning Player Contract Types workflow, site-wide search validation, development dashboard contract tests, and Agent PR evidence. Metallurgy-specific loader tests are already covered by merged PR #860 and are not repeated as homepage validation.

## Boundaries
No production deployment, generated exports, learner progress, localStorage keys, IndexedDB, Supabase records, Bookkeys/Lectern data, question identities or cache policies are changed. Browser throttling/offline/reconnect acceptance remains outstanding.
