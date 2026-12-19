# Resilient Experience — current-main audit refresh

**Audit date:** 19 December 2026 (IST; refreshed against current main)  
**Exact source baseline:** `main` at `d4b065fcd8f4d6e7fcc7aec8afd88c16c80d8268`  
**Tracking issue:** [#699 — Resilient loading and network recovery](https://github.com/guiltythreee/Limitless/issues/699)  
**Prior matrix:** `docs/RESILIENT_EXPERIENCE_AUDIT_MATRIX_2026-12-17.md`, currently carried on the separate, stale PR #711 branch.  
**Purpose:** refresh the earlier source audit against current `main` without editing files owned by active PRs #711, #767, #769 or #765.

This is a source-level audit. The 19 December refresh also inspected the 42-commit delta from the prior `c0e5948` baseline, including the Cloudflare dashboard Worker, shared storage-health adapters and Supabase cloud-sync reconnect/backoff. It does not claim that real-device throttling, offline/reconnect, or production fault injection has been completed.

## Executive decision

**Keep the existing architecture; do not add a global resilience framework or dependency yet.**

- Cloudflare Worker/static assets remain the delivery foundation; Supabase remains the authenticated persistence boundary.
- Extend the existing route/module owners and test workflows. The applications are not one uniform React application: the hub and Maths Trainer are static/vanilla surfaces, some study modules are React/Next static exports, and Bookkeys has a deliberate local-first storage boundary.
- Use TanStack Query only if a bounded React pilot demonstrates a server-state lifecycle that is materially better than the existing loader plus a small retry adapter. Current evidence does not justify making it a site-wide dependency.
- Defer Workbox to the explicitly scoped offline-package work in [#697](https://github.com/guiltythreee/Limitless/issues/697). Do not introduce a global service worker or broad runtime cache as part of #699.
- Reuse route-level error/loading mechanisms already supported by each app. Do not migrate to React Router or replace the routing architecture.
- Do not move learner progress, account data, Bookkeys files, annotations, or local drafts into a shared query cache.

## Current-main route matrix

| Surface | Current implementation observed on the exact baseline | Degraded-network finding | Data/cache owner and decision |
|---|---|---|---|
| Main hub | `index.html` renders a static shell and an initial Learning Pulse loading placeholder. `home-dashboard.js` dynamically imports `home-learning-intelligence.mjs`; its catch resolves to `null`. | The import failure is swallowed without replacing the initial placeholder with an actionable unavailable/retry state. Other hub modules remain independently usable. This remains a real user-visible gap. | Existing localStorage progress readers and Supabase hydration remain the owners. Fix the optional module's state locally; no global cache needed. |
| Probability — Book 01 | `probability-source/app/book-01/BookOne.tsx` loads question and solution text with `Promise.all`, uses a cancellation flag, and exposes an error state. | Either file failing rejects the pair. The error is visible, but there is no direct retry action while the same chapter remains selected. Add a retry attempt state and failed-then-successful test; retain stale-request cancellation. | Public static chapter files; progress remains under `limitless.probability.book-01.interactive.v2`. Existing local state is sufficient for this bounded fix. |
| Probability — Book 02 | `probability-source/app/book-02/BookTwo.tsx` keeps a compiled-in fallback catalogue if `book.json` fails. Chapter/solution text is fetched on selection with cancellation and an error state. | Catalogue failure is silently degraded to the fallback list; chapter failure is surfaced but does not expose a direct same-selection retry. The fallback is useful and should remain. | Public static content; progress/exercise keys remain module-owned. PR #769 is generated-export publication only, but keep source changes coordinated with its source-SHA freshness gate. |
| Linear Algebra | `linear-algebra-source/app/lib/store.ts` owns `la-progress-v1`; lesson/question content is imported into the static application. | No course-content API retry is needed for the inspected route. Storage writes return a success boolean, while read failures fall back to the module's migration/default state; storage-failure UX needs a focused browser test before claiming it is adequately surfaced. | Keep the existing local store and Supabase allowlist. Do not introduce TanStack Query for bundled course data. |
| Statistics | `statistics-source/app/page.tsx` renders the registered module list from `statisticsModules`; the current page identifies the workspace as scaffolded. | No runtime course-content request was found in this landing route. Its primary current limitation is content/registration completeness, not request retry. Delayed/missing JS chunk behaviour still belongs in route/browser quality tests. | Static registry and module-owned progress if/when modules exist. No server-state library justified by the landing route. |
| Logical Reasoning | `logical-reasoning-source/app/lib/store.ts` owns `lr-progress-v1`; lessons/questions are bundled into the static application. | No course-content API retry is needed for the inspected route. Storage write results are returned by the store, but read failures fall back to defaults; verify the learner-facing persistence warning path with a blocked-storage browser test. | Keep local progress and current Supabase boundaries. No global query cache. |
| Metallurgy | `metallurgy-source/app/platform/course-lessons.ts` fetches indexed lesson/example JSON. MT200 practice separately fetches paper files. | **Confirmed defect remains on current main:** individual lesson failures are caught as `null`, and example failures as `[]`; this can convert a network failure into apparently missing/empty content before the retry hook sees it. MT200 weak/mastery paper-count failures are converted to zero. PR #711 adds retry UI/cache recovery but does not yet test this real loader path. | Course-owned loaders, module caches and existing React/jsdom workflow remain the owners. Complete the pilot in #711; do not create a second Metallurgy implementation PR. |
| Competition / Codeforces | `competition/accounts.js` loads public Codeforces stats sequentially, isolates submission-ledger sync failure, and gives a retry instruction when ledger sync fails. Other flows use request timeouts/cancellation; CSES is separate. | Existing partial usability and endpoint-specific recovery are valuable. There is no common cross-site online/offline controller or standard stale-state vocabulary. | Preserve endpoint-specific owners, existing localStorage/Supabase sync and bounded public CSES cache. Do not replace working Codeforces recovery. |
| Bookkeys | Production Bookkeys remains the original local-first reader. The migration documentation and current data-durability issue identify IndexedDB `bookkeys-lib` as the owner of original PDF/EPUB bytes/artwork; localStorage owns reader settings/progress. The newer React workspace is a separate migration/preview track, not authority to change production storage. | After assets and a book are loaded, reading/typing is local. Initial shell/assets still require delivery. Browser storage failure and device/site-data loss remain distinct from network failure. | **Hard boundary:** books and source files stay on the user's device. Do not add them to Workbox caches, cloud sync, query caches or generic backups. Coordinate storage durability/export work only through #697 and the Bookkeys owner. |
| Maths Trainer | `tools/math/storage.js` exposes storage status, holds failed writes in memory and blocks writes after failed reads; `tools/math/game.js` renders a persistent warning and a retry action. | The silent-save failure identified by the earlier audit was addressed by merged PR #740. Browser storage eviction/device loss is still possible and is not solved by retrying a write. | Keep the existing storage adapter and explicit export/import. Do not add a server-state library for local question generation. |
| Quant Trading | `quant-trading/quant-trading.js` loads bundled ES modules, reads `limitless.quant.career-track.v1`, and distinguishes local-only/checking/synced/error account-sync states. | Main module-graph failure can prevent topic UI initialization; career-progress storage errors are explicitly surfaced and unsafe controls are locked. No general reconnect controller was found. | Preserve the local career record and existing Supabase sync contract. Static content does not justify TanStack Query. |

## Cross-cutting data classes and cache rules

| Class | Examples | Required policy |
|---|---|---|
| Immutable/versioned public assets | Static HTML/JS/CSS, Next exports, bundled lesson content | Use deployment-versioned asset URLs and the existing Cloudflare delivery path. Avoid serving mixed-version HTML/chunks across releases. |
| Public dynamic data | Codeforces API, public CSES profile proxy | Keep endpoint-specific timeouts, bounded caching, and explicit stale/unavailable states. |
| Authenticated account data | Supabase account progress and sync state | Never put in a public/shared cache. Preserve account isolation, auth boundaries, outbox and tombstone semantics. The current sync adapter now has a per-account durable outbox, bounded retry/backoff for transient hydration/upload errors, and immediate retry on `online`; auth failures are not treated as transient. |
| Local/private learner data | Bookkeys IndexedDB/localStorage, course progress, Maths Trainer records, drafts and annotations | Keep each module's current owner and schema. Do not place in a global query cache or service-worker cache by default. |

## Current-main delta checked — 19 December 2026

The route-specific findings above were checked against current `main` at `d4b065fcd8f4d6e7fcc7aec8afd88c16c80d8268`. The delta from the previous `c0e5948` audit baseline adds several resilience-relevant owners; they must not be mistaken for a site-wide network layer:

- **Supabase account sync:** `supabase/cloud-sync.js` now retains failed uploads in a per-account localStorage outbox, retries retryable hydration/upload failures with exponential backoff (1–30 seconds), and retries immediately on the browser `online` event. It treats `online` as a hint, not proof of reachability; a successful sync clears the retry timer and resets the backoff. HTTP 401/403 are not retried as network failures. `supabase/cloud-sync.test.mjs` exercises failed uploads, rejected transport promises, failed hydration followed by reconnect, and the non-retry of authentication failures. This is account-sync recovery only; it does not recover static lesson/chunk fetches.
- **Private development dashboard Worker:** `worker.js` now serves `/api/internal/dev-dashboard/summary` behind Supabase identity verification and an owner-ID check. The response is `private, no-store`; auth and GitHub API calls use 10-second timeouts; GitHub response bodies are bounded to 3 MB and pagination is bounded. The Worker caches GitHub source responses internally for 180 seconds, while CSES profile HTML remains a separate five-minute public cache. Do not describe the Worker as a CSES-only proxy anymore, and do not infer that its private dashboard response is cached.
- **CSES profile upstream timeout gap:** the same `worker.js` CSES route still calls `fetch("https://cses.fi/user/" + userId, ...)` without an explicit `AbortSignal.timeout`. It checks the response status and rejects an oversized body only after `response.text()` has completed. This is a separate bounded-time/body-read gap from the dashboard's 10-second/3-MB controls; add a route-specific timeout and streaming byte cap with Worker tests before claiming that endpoint is bounded.
- **Storage-health UI:** the shared `shared/storage/health.ts` contract and course-level `StorageHealthBanner` components are now present in Probability, Linear Algebra, Logical Reasoning and Metallurgy. These surface local storage read/write/conflict failures and offer owner-provided retry. They are durability/storage recovery, not a network-status controller; they do not establish offline content caching or cross-route reconnect behavior.
- **Lectern local tracker recovery:** current main now has an explicit local tracker-storage adapter and failure/recovery tests under `tools/lectern/tracker-storage.mjs` and `tools/lectern/tests/test-tracker-storage.mjs`. This improves local persistence recovery; it remains separate from network retries and does not move book/PDF bytes or annotations into cloud or generic caches.
- **Unchanged network gaps:** the hub Learning Pulse import catch still resolves to `null` without replacing the loading placeholder; Probability Book 01/02 still need direct retry for same-selection content failures; Metallurgy's indexed-file failure swallowing and MT200 zero-count issue remain on main and are addressed separately by PR #860. The main static asset delivery/version-skew problem remains distinct from request retry and is tracked by the static-export/deployment work.

## Reuse-before-build decisions

| Candidate / layer | Decision | Evidence and boundary |
|---|---|---|
| Cloudflare Worker + static assets | **Take** | Existing production delivery and deployment verification already own the route. No hosting migration. |
| Existing module loaders/stores and Playwright | **Take / Borrow** | Extend the route-specific loader and storage owners; extend existing browser and regression workflows rather than adding a parallel test stack. |
| TanStack Query | **Defer — not adopted** | Official documentation confirms query retry/backoff and stale-query refetch on reconnect. The inspected routes, however, mostly load public static files or bundled data; the concrete Probability/Metallurgy defects can be fixed at their existing owners. A dependency receipt (pinned package/source revision, manifest, license, implementation and test/call-site inspection) has not been completed. Revisit only if a React pilot demonstrates shared server-state complexity that warrants it. |
| Workbox | **Defer to #697 — not adopted** | Workbox is specifically a service-worker routing/caching toolkit. The requirement belongs to deliberate offline packages and versioned public assets, not general retry UI. The existing data-durability project owns package selection, lifecycle, storage and migration safety. No service worker or Cache Storage policy is authorized here. |
| React Router | **Reuse only where already present** | The site is mixed static/vanilla/React/Next architecture. No routing migration is justified to obtain loaders or error boundaries. |
| Limitless shared resilience contract | **Build only after pilots** | A thin vocabulary/adapter may be warranted after the route-specific pilots establish common semantics: loading, partial, refreshing, stale, offline, failed, retrying and recovered. It must not own application data or replace route loaders/stores. |

External references inspected:
- TanStack Query official [retry documentation](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries) and [important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults).
- Workbox official [routing documentation](https://developer.chrome.com/docs/workbox/modules/workbox-routing), [strategy documentation](https://developer.chrome.com/docs/workbox/modules/workbox-strategies), and [repository/license](https://github.com/GoogleChrome/workbox).
- These references establish candidate capabilities, not an adoption approval. No upstream source was copied or installed.

## Active-work coordination and next actions

| Work | Current owner | Coordination rule |
|---|---|---|
| Metallurgy retry pilot | PR #711 | Keep its source changes with that PR. It is based on an old merge base and is 45 commits behind current main in this audit; do not wholesale merge it. Reconcile the narrow source changes against current main, add the real `loadCourseLessons` failed-file → recovery integration test, then rerun exact-head CI. |
| Owner-only development dashboard | PR #767 / issue #721 | Independent internal Worker/UI/auth work. This audit changes no Worker, auth, dashboard, navigation or tracker files. |
| Probability export publication | PR #769 | Generated-output-only publication. Do not change Probability source until its source-SHA freshness gate is resolved; then add the Book 01/02 retry work as a separate source PR and publish a fresh export. |
| Durability/offline packages | Issue #697 | Owns persistent-storage requests, export/restore, offline downloads and any Workbox/service-worker decision. Preserve the Bookkeys local-only boundary. |
| Tracker/deployment documentation | PR #765 | This refresh does not edit `docs/PROJECT_TRACKER.md` or shared deployment handoffs. |

Recommended sequence:
1. Finish and validate the existing Metallurgy pilot through PR #711; the individual-file failure swallowing is the merge blocker.
2. After #769's source/export freshness cycle is complete, add direct retry and failed-then-successful tests to Probability Book 01/02.
3. Fix the hub's Learning Pulse import failure so the loading placeholder becomes a clear unavailable state with a retry path.
4. Add Playwright network scenarios for slow script/chunk loading, one failed public content file, offline → reconnect, stale route response and blocked local storage. Reuse existing Playwright and module workflows.
5. Only after these pilots, define the smallest shared resilience contract. Reassess TanStack Query against a real React call site then; keep Workbox under #697.

## Validation limits

- This refresh inspected source and project records on `main` at `d4b065fcd8f4d6e7fcc7aec8afd88c16c80d8268`, including the current Supabase sync retry/backoff, private dashboard Worker and Lectern local tracker recovery. The findings above distinguish those bounded resilience mechanisms from missing static-content and hub recovery.
- It did not change application code, dependencies, runtime cache policy, service-worker registration, hosting, learner data, Supabase rows or deployment configuration.
- No live network-throttling, airplane-mode, reconnect or production fault-injection test was run.
- The earlier matrix on PR #711 remains a useful historical record, but its source baseline predates 45 commits of current-main changes and must not be treated as the current audit by itself.
