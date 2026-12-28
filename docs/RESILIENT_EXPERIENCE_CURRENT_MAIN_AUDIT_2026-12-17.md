# Resilient Experience — current-main audit refresh

**Audit date:** 19 December 2026 (IST; refreshed against current main)  
**Exact source baseline:** `main` at `883f1c83c3904e32270182a0d1813dd05de73a46`  
**Tracking issue:** [#699 — Resilient loading and network recovery](https://github.com/guiltythreee/Limitless/issues/699)  
**Prior matrix:** `docs/RESILIENT_EXPERIENCE_AUDIT_MATRIX_2026-12-17.md`, currently carried on the separate, stale PR #711 branch.  
**Purpose:** refresh the earlier source audit against current `main`. This is a source-level assessment; active route implementations are tracked separately in #846 and #863, and no application source or generated export is changed here.

This is a source-level audit. The 19 December refresh inspects the 50-commit delta from the prior `c0e5948` baseline, including the Cloudflare dashboard Worker, shared storage-health adapters, Supabase cloud-sync reconnect/backoff, the merged Metallurgy retry pilot and generated-export publication. It does not claim that real-device throttling, offline/reconnect, or production fault injection has been completed.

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
| Main hub | `index.html` renders a static shell and an initial Learning Pulse loading placeholder. `home-dashboard.js` dynamically imports `home-learning-intelligence.mjs`. | On this exact main baseline, the import rejection is still swallowed and leaves the loading placeholder indefinitely. PR #863 is an in-flight route-owned fix: accessible unavailable state, saved-progress reassurance and a full-page reload retry to reset failed transitive module imports. It is not yet part of this baseline. | Existing localStorage progress readers and Supabase hydration remain the owners. Extend the current hub bootstrap and panel; no global cache or loader framework is needed. |
| Probability — Book 01 | `probability-source/app/book-01/BookOne.tsx` loads question and solution text with `Promise.all`, uses a cancellation flag, and exposes an error state. | Either file failing rejects the pair. The error is visible, but there is no direct retry action while the same chapter remains selected. Add a retry attempt state and failed-then-successful test; retain stale-request cancellation. | Public static chapter files; progress remains under `limitless.probability.book-01.interactive.v2`. Existing local state is sufficient for this bounded fix. |
| Probability — Book 02 | `probability-source/app/book-02/BookTwo.tsx` keeps a compiled-in fallback catalogue if `book.json` fails. Chapter/solution text is fetched on selection with cancellation and an error state. | Catalogue failure is silently degraded to the fallback list; chapter failure is surfaced but does not expose a direct same-selection retry. The fallback is useful and should remain. | Public static content; progress/exercise keys remain module-owned. PR #856's generated Probability export is now merged on main as commit `837163b9`; any later source change must be built and republished through the existing source-SHA freshness gate. |
| Linear Algebra | `linear-algebra-source/app/lib/store.ts` owns `la-progress-v1`; lesson/question content is imported into the static application. | No course-content API retry is needed for the inspected route. Storage writes return a success boolean, while read failures fall back to the module's migration/default state; storage-failure UX needs a focused browser test before claiming it is adequately surfaced. | Keep the existing local store and Supabase allowlist. Do not introduce TanStack Query for bundled course data. |
| Statistics | `statistics-source/app/page.tsx` renders the registered module list from `statisticsModules`; the current page identifies the workspace as scaffolded. | No runtime course-content request was found in this landing route. Its primary current limitation is content/registration completeness, not request retry. Delayed/missing JS chunk behaviour still belongs in route/browser quality tests. | Static registry and module-owned progress if/when modules exist. No server-state library justified by the landing route. |
| Logical Reasoning | `logical-reasoning-source/app/lib/store.ts` owns `lr-progress-v1`; lessons/questions are bundled into the static application. | No course-content API retry is needed for the inspected route. Storage write results are returned by the store, but read failures fall back to defaults; verify the learner-facing persistence warning path with a blocked-storage browser test. | Keep local progress and current Supabase boundaries. No global query cache. |
| Metallurgy | `metallurgy-source/app/platform/course-lessons.ts` fetches indexed lesson/example JSON; `useCourseLessons.ts` owns the route lifecycle. MT200 practice separately fetches paper files. | PR #860 is merged. Failed indexed lesson/example requests and invalid content are now preserved as partial-load failures rather than silently converted to missing/empty content. Successfully loaded and compiled-in content remains available; users can retry manually or on `online`. MT200 fetch failures no longer become false zero counts. Automated loader, hook, panel, regression and build checks passed; real-browser offline/throttling acceptance remains outstanding. | Keep the existing course loader, hook, content panels and React/jsdom workflow as owners. No global query cache, service worker or second Metallurgy implementation is needed. |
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

The route-specific findings above were checked against current `main` at `883f1c83c3904e32270182a0d1813dd05de73a46`. The 50-commit delta from the previous `c0e5948` audit baseline adds several resilience-relevant owners; they must not be mistaken for a site-wide network layer:

- **Supabase account sync:** `supabase/cloud-sync.js` now retains failed uploads in a per-account localStorage outbox, retries retryable hydration/upload failures with exponential backoff (1–30 seconds), and retries immediately on the browser `online` event. It treats `online` as a hint, not proof of reachability; a successful sync clears the retry timer and resets the backoff. HTTP 401/403 are not retried as network failures. `supabase/cloud-sync.test.mjs` exercises failed uploads, rejected transport promises, failed hydration followed by reconnect, and the non-retry of authentication failures. This is account-sync recovery only; it does not recover static lesson/chunk fetches.
- **Private development dashboard Worker:** `worker.js` now serves `/api/internal/dev-dashboard/summary` behind Supabase identity verification and an owner-ID check. The response is `private, no-store`; auth and GitHub API calls use 10-second timeouts; GitHub response bodies are bounded to 3 MB and pagination is bounded. The Worker caches GitHub source responses internally for 180 seconds, while CSES profile HTML remains a separate five-minute public cache. Do not describe the Worker as a CSES-only proxy anymore, and do not infer that its private dashboard response is cached.
- **CSES profile upstream timeout gap:** the same `worker.js` CSES route still calls `fetch("https://cses.fi/user/" + userId, ...)` without an explicit `AbortSignal.timeout`. It checks the response status and rejects an oversized body only after `response.text()` has completed. This is a separate bounded-time/body-read gap from the dashboard's 10-second/3-MB controls; add a route-specific timeout and streaming byte cap with Worker tests before claiming that endpoint is bounded.
- **Metallurgy route-level network recovery:** merged PR #860 now returns typed partial-content load failures from `course-lessons.ts`; `useCourseLessons.ts` retains successful and built-in content, exposes manual retry and retries after the browser `online` event. MT200 paper-count failure is no longer mapped to zero. This remains a route-owned content recovery path, not a global offline or caching layer. The CI/regression coverage passed; real-browser throttling/offline/reconnect acceptance is still outstanding.
- **Storage-health UI:** the shared `shared/storage/health.ts` contract and course-level `StorageHealthBanner` components are now present in Probability, Linear Algebra, Logical Reasoning and Metallurgy. These surface local storage read/write/conflict failures and offer owner-provided retry. They are durability/storage recovery, not a network-status controller; they do not establish offline content caching or cross-route reconnect behavior.
- **Lectern local tracker recovery:** current main now has an explicit local tracker-storage adapter and failure/recovery tests under `tools/lectern/tracker-storage.mjs` and `tools/lectern/tests/test-tracker-storage.mjs`. This improves local persistence recovery; it remains separate from network retries and does not move book/PDF bytes or annotations into cloud or generic caches.
- **Other remaining network gaps:** on this exact main baseline the hub Learning Pulse failure still leaves the initial placeholder; PR #863 proposes the route-owned unavailable/reload-retry fix but is not merged. Probability Book 01/02 still need same-selection retry after a failed chapter/solution request. The CSES Worker upstream fetch still lacks an explicit timeout and streaming response-size cap. The Metallurgy failure-swallowing and MT200 false-zero defects are addressed by merged PR #860. Static asset delivery/version-skew remains a separate deployment concern.

## Reuse-before-build decisions

| Candidate / layer | Decision | Evidence and boundary |
|---|---|---|
| Cloudflare Worker + static assets | **Take** | Existing production delivery and deployment verification already own the route. No hosting migration. |
| Existing module loaders/stores and Playwright | **Take / Borrow** | Extend the route-specific loader and storage owners; extend existing browser and regression workflows rather than adding a parallel test stack. |
| TanStack Query | **Defer — not adopted** | Official documentation confirms query retry/backoff and stale-query refetch on reconnect. The inspected routes mostly load public static files or bundled data; the remaining Probability, homepage and CSES defects can be fixed at their existing owners. A dependency receipt (pinned package/source revision, manifest, license, implementation and test/call-site inspection) has not been completed. Revisit only if a React pilot demonstrates shared server-state complexity that warrants it. |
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
| Metallurgy retry pilot | PR #860 — merged | Complete. The route-owned loader/hook recovery is now on main. The older #711 branch remains historical/stale and should not be wholesale merged or used as a second implementation. Real-browser throttle/offline/reconnect acceptance remains a follow-up. |
| Owner-only development dashboard | PR #846 / issue #721 | The current internal dashboard inventory extends the existing owner-authenticated read-only Worker. It remains open and on manual-review hold because it changes `worker.js` and a CI workflow; the audit does not duplicate those changes. |
| Probability export publication | PR #856 — merged | The generated Probability export has been refreshed and merged at main commit `837163b9`. A subsequent Book 01/02 retry should be a source-owned PR with focused failure-then-recovery tests, followed by a fresh generated export through the existing source-SHA gate. |
| Durability/offline packages | Issue #697 | Owns persistent-storage requests, export/restore, offline downloads and any Workbox/service-worker decision. Preserve the Bookkeys local-only boundary. |
| Homepage Learning Pulse recovery | PR #863 | The current main defect is documented above. #863 adds an unavailable state and reload retry using the current hub bootstrap; exact-head validation and real-browser failure/retry acceptance are still required. |

Recommended sequence:
1. Complete exact-head validation and source review for #863; then exercise a real browser module-fetch failure and reload retry. Do not infer offline/reconnect acceptance from the static contract test.
2. Add same-selection retry and failed-then-successful tests to Probability Book 01/02 in a source-owned PR; #856's export is now merged, so use the existing build/publish gate after the source change.
3. Add a bounded timeout and streaming byte cap to the CSES Worker upstream fetch, with tests for timeout, oversized/chunked responses and cache non-write on failure.
4. Add Playwright network scenarios for slow script/chunk loading, failed public content, offline → reconnect, stale route response and blocked local storage. Reuse the existing Playwright and module workflows.
5. Only after these route pilots, define the smallest shared resilience contract. Reassess TanStack Query against a real React call site then; keep Workbox under #697.

## Validation limits

- This refresh inspected source and project records on `main` at `883f1c83c3904e32270182a0d1813dd05de73a46`, including Supabase sync retry/backoff, the private dashboard Worker, Lectern local tracker recovery, merged Metallurgy retry and the refreshed Probability export.
- It did not change application code, dependencies, runtime cache policy, service-worker registration, hosting, learner data, Supabase rows or deployment configuration.
- No live network-throttling, airplane-mode, reconnect or production fault-injection test was run.
- The earlier matrix on PR #711 remains a useful historical record, but its source baseline predates the 50-commit current-main delta and must not be treated as the current audit by itself.


## Current-main and browser-acceptance refresh — 27 December 2026

**Exact source baseline:** `main` at `31166845825c4c01e9f5b421d795a6c66a8381c0`. This addendum supersedes the older route status and recommended sequence above where they conflict; the 19 December source observations remain historical context.

### Updated route-owned recovery status

| Surface | Current implementation / owner | Current acceptance evidence | Remaining boundary |
|---|---|---|---|
| Main hub / Learning Pulse | PR #863 merged. The existing hub bootstrap now renders an accessible unavailable state and offers full-document reload retry after a failed module import. | Existing Chromium regression aborts the first module request, checks the failure state, reloads and confirms successful module-graph import. | No physical-device airplane-mode run is claimed. |
| Probability Books 01/02 | PR #865 merged. Existing book components own same-selection retry, reconnect retry, abortable requests and stale-selection protection. | PR #1629 exact-head Chromium tests passed Book 01 desktop and mobile, including chapter/solution failure recovery and exact local-progress preservation. | Browser tests cover Book 01; Book 02 remains covered by source-level regression/build checks rather than the same four-journey visual suite. |
| Metallurgy MT201 / MT200 | PR #860 merged. Existing course loader/hook retains successful partial content, exposes manual retry and retries on `online`; MT200 no longer converts failed paper counts to zero. | PR #1629 exact-head Chromium tests passed MT201 Theory desktop and mobile while preserving successfully loaded content. | No physical-device airplane-mode run is claimed. |
| Competition / CSES | PR #990 merged. Worker endpoint has a 10-second upstream timeout, 2 MB streaming response cap/cancellation, and cache-failure isolation. PR #1630 extends `competition/accounts.js` to retry only the failed CSES GET after reconnect, with a 12-second browser deadline and generation/cancellation guards. | PR #1630 run #52098632443 passed a real Chromium flow: first request deliberately aborted, browser offline → online, retry forwarded to the production Worker, HTTP 200, actual public CSES HTML parsed, UI reached `Profile verified`; Codeforces was not repeated and local account settings were unchanged. | The diagnostic is read-only and non-blocking for future public-upstream outages. It does not claim broad physical-device or arbitrary CSES latency coverage. |
| Linear Algebra / Logical Reasoning / Statistics / Quant Trading | Existing content is primarily bundled/static; module-owned stores and the explicit Supabase sync boundary remain owners. | No new dynamic-course-content retry gap was identified in the 19 December route inspection. | Local storage durability remains separate from network resilience; do not add a global query cache. |
| Bookkeys | Existing production reader remains local-first, with IndexedDB/localStorage ownership. | Existing offline/local-first behaviour remains separate from network retry. | Do not move books, annotations or drafts into generic caches or cloud sync. |
| CSES/Codeforces account sync | Public profile reads and authenticated learning-ledger sync remain distinct owners. | CSES reconnect acceptance proves the profile GET retries without repeating Codeforces or ledger sync. | Do not broaden the reconnect event into an unbounded Codeforces/ledger resync. |

### Release smoke reliability

PR #1628 extends the existing production smoke verifier with 15-second request and body-read deadlines, cancels failed response bodies before retry, and excludes verifier-only edits from the release dispatcher. Its exact-head read-only smoke was GET-only; deployment and live-site-marker jobs were skipped. This is release-gate reliability, not a new application network layer.

### Architecture decision after route pilots

**Retain the existing mixed architecture; do not add a global resilience framework, TanStack Query dependency, Workbox service worker, global cache or routing migration.** The route pilots now demonstrate that the remaining recovery behaviours fit their current owners: the static hub bootstrap, Probability book components, Metallurgy loader/hook, and Competition account controller. Their data and failure semantics are not one shared server-state lifecycle. A shared helper should be reconsidered only if a concrete cross-route duplication or correctness defect is found; it must not own learner data or persistence.

### Separate deployment issue

Static asset version skew remains tracked by issue #890. The RSC pre-decode prototype in PR #895 only rejects mismatched Next.js Flight payloads; it does not pin JavaScript, CSS, fonts, images or media and does not prove global `workers.dev` propagation. Exact version overrides through a fetch-based service binding are a documented capability, but only for versions in the active deployment. The two-version deployment limit, rollback removal semantics, finite retention and the need to transfer the stable `workers.dev` hostname to a gateway Worker make this an account-level migration. No implementation or production change is authorized by this audit.

### Current next actions

1. Complete exact-head CI and obtain independent human review for PRs #1628, #1629 and #1630; do not self-approve or bypass the evidence/review gate.
2. Keep issue #699 open until the updated audit/handoff and the route-pilot PRs have been reviewed and integrated. Physical-device testing remains unverified, not silently passed.
3. Keep issue #890 blocked until the Cloudflare account can confirm Worker identity/hostname ownership and a non-production deployment can validate the service-binding/version lifecycle. Do not rename or deploy Workers from repository-only evidence.

**Validation boundary:** this is a source/CI/production-read-only evidence refresh. It did not alter application runtime, generated exports, dependencies, storage contracts, cache policies, Worker configuration, Cloudflare account settings or production state.
