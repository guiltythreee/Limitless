# Network Resilience — implementation handoff (19 December 2026)

## Scope
Network-resilience work under [issue #699](https://github.com/guiltythreee/Limitless/issues/699). The Metallurgy pilot has merged. Homepage Learning Pulse, Probability Book 01/02 and CSES Worker request bounds are now separate active pilots. This work is separate from storage recovery (#828/#812) and does not change storage ownership or learner-data formats.

## Baseline and preservation
- Base `main`: `dfefa3e416eb1da1d630337d2a0c36f0cfbe0930`.
- Backup branch: `backup/network-resilience-before-metallurgy-retry-20261219`.
- First implementation branch: `fix/network-resilience-metallurgy-retry-20261219` (PR #860, merged).
- Current homepage branch: `fix/network-resilience-home-pulse-retry-20261219`.
- Current baseline: `dfefa3e416eb1da1d630337d2a0c36f0cfbe0930`.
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
- The existing learning-player contract workflow runs `scripts/test-learning-intelligence-ui-contract.mjs`; it now executes the bootstrap in a VM for failed/successful imports. The Development dashboard Chromium test also intercepts the first module request, verifies the accessible failure state, reloads and confirms successful re-import. On head `c994aea14cef24c5dfe7a80fd31b3613962ea244`, the Chromium contract passed; current P6 and Agent checks are still running. Physical-device offline/reconnect behaviour remains unverified. Metallurgy-specific loader tests are already covered by merged PR #860 and are not repeated as homepage validation.


## Additional active pilots

### Probability Book 01/02 — PR #865
- Extends the existing book component request lifecycles with 15-second aborts, manual same-selection retry, retry on browser `online`, and stale-response cancellation when the selection changes.
- Exact-head Build Probability ran the loading-resilience assertions on Node 22 and Node 26 and passed; the content engine, shared study engine and site navigation checks passed. Remaining Agent/Open-source tooling checks are tracked on the PR.
- The source PR does not publish static export files. After source merge, the generated Probability export must be refreshed through the existing source-SHA gate before deployment.
- Real-browser slow/offline/reconnect acceptance remains outstanding.

### CSES profile request bounds — PR #866
- Reuses the existing Worker `readBoundedText` helper for a 2 MB streaming response cap, adds a 10-second upstream timeout and makes cache read/write failures non-fatal.
- Exact-head Development dashboard Worker/browser tests passed, including timeout, stream overflow, declared Content-Length cancellation, 404 and cache-failure cases; Agent evidence passed.
- This modifies the production Worker and shares `worker.js` with dashboard PR #846. Do not merge it until #846 is resolved, then synchronize and rerun the combined exact-head Worker/security tests. Real upstream throttling/offline acceptance remains outstanding.

## Boundaries
No production deployment, generated exports, learner progress, localStorage keys, IndexedDB, Supabase records, Bookkeys/Lectern data, question identities or cache policies are changed. Browser throttling/offline/reconnect acceptance remains outstanding.


---

## Current continuation checkpoint — 27 December 2026

**Verified main:** `31166845825c4c01e9f5b421d795a6c66a8381c0`.

### Network recovery status

The original route-owned pilots are all merged: #860 (Metallurgy), #863 (homepage Learning Pulse), #865 (Probability Books 01/02), and #990 (CSES Worker timeout/streaming cap/cache isolation).

- **PR #1629** adds real-browser acceptance for Probability Book 01 and Metallurgy MT201 at desktop and mobile sizes. Exact-head Site Visual Quality run #52089147803 passed all four journeys; its report recorded 132 cases, zero failures, zero serious findings and zero critical findings.
- **PR #1630** adds browser reconnect retry for the saved CSES profile GET only. It preserves the profile ID/link, bounds the request to 12 seconds, cancels superseded requests and rejects stale responses. Exact-head Competition acceptance run #52098632443 passed both the deterministic account-preservation test and a live Chromium diagnostic against the production Worker: initial request failure → browser offline/online → real Worker HTTP 200 → parsed public CSES HTML → “Profile verified”. It also verified no repeated Codeforces request and unchanged local account settings.
- **Issue #699** has the live CSES acceptance gap closed. The broader route/data-class audit and project acceptance remain tracked there; no global query cache, service worker or new resilience framework is selected.
- **PR #1628** bounds production smoke requests and response-body reads to 15 seconds, cancels failed retry bodies, and prevents verifier-only changes from dispatching a production release. Exact-head read-only production smoke was GET-only; deploy and live-site-marker jobs were skipped.

### Static-asset rollout / Cloudflare

Issue #890 remains open and blocked. Exact version overrides are supported on fetch-based service bindings, but a selected version must be part of the active deployment; a deployment contains at most two versions, and normal rollback removes the other version. A gateway preserving the current `limitless.beyondthelimits.workers.dev` URL would need to own the Worker name `limitless`, requiring an account-level Worker identity/hostname transition and a second app Worker behind a service binding. This cannot be validated or changed from repository code alone. No Cloudflare account settings, Worker name, hostname, bindings or deployments were changed.

### Current open PRs and gates

| PR | Current head | State |
|---|---|---|
| #1628 | `dd25643bd91594d5149a01a6bbcd1870c4f5694f` | Ready for review; exact-head checks passed. |
| #1629 | `be3a7830c1e014aa5e4579434f4a579336d894fd` | Ready for review; browser and visual acceptance passed. |
| #1630 | `a2b3ea9a4ff09bccae7217b7b07a5ebf9f2ce2e9` | Ready for review; live CSES acceptance passed; remaining exact-head validators were still running at the checkpoint. |

All three PRs require independent human review. No PR has been merged or deployed in this checkpoint. The previously validated #1630 implementation is preserved at `backup/cses-reconnect-before-live-acceptance-20261227`.

### Boundaries and next action

No production deployment, learner/account-data mutation, Supabase operation, Cloudflare account mutation, or Lectern modification occurred. Next: finish #1630 exact-head CI, then obtain independent review for #1628/#1629/#1630. Keep #890 blocked pending account-level feasibility and explicit approval.
