# Network resilience — current-main audit and handoff

**Audit date:** 27 December 2026 (IST)  
**Exact source baseline:** `main` at `31166845825c4c01e9f5b421d795a6c66a8381c0`  
**Tracking issue:** [#699 — resilient loading and network recovery](https://github.com/guiltythreee/Limitless/issues/699)  
**Previous source audit:** `docs/RESILIENT_EXPERIENCE_CURRENT_MAIN_AUDIT_2026-12-17.md` (19 December refresh; now superseded for current implementation status)  
**Purpose:** update the route/data-class evidence against current main, distinguish merged runtime recovery from pending PR work, and identify the remaining acceptance gaps. This is an audit/handoff only; it does not change runtime code, caching, storage, dependencies, hosting, learner data, or deployment configuration.

## Executive decision

Keep the mixed static/vanilla/React/Next architecture and current data owners. The route-specific pilots have closed most of the original loading/recovery defects. There is still no evidence that a global query cache, global service worker, new resilience framework, or framework migration is warranted.

- **Take:** Cloudflare Worker/static assets, existing course loaders/hooks, existing Supabase account-sync adapter, module-owned storage, and existing Node/Playwright/axe/Lighthouse workflows.
- **Borrow:** only bounded patterns already implemented at the relevant owner boundary (timeout/cancellation, retry on explicit action or reconnect, partial-content retention, request-generation guards).
- **Build:** only the remaining route-specific acceptance or recovery gaps listed below. A shared state vocabulary can be reconsidered after the current route pilots are accepted; it must not own application data.
- **Defer:** TanStack Query remains unselected; Workbox remains under the deliberate offline-package scope (#697); no site-wide service worker or authenticated-data caching.
- **Hard boundaries:** do not cache or cloud-sync local/private learner data by default. Preserve module-owned localStorage/IndexedDB schemas, Bookkeys' local-first boundary, Supabase account isolation and existing offline-package owners. Lectern is intentionally excluded from this audit and follow-up work.

## Route and data-class findings

| Route / data class | Current-main owner and observed behaviour | Existing recovery / evidence | Remaining gap and decision |
|---|---|---|---|
| Main hub / Learning Pulse | `home-dashboard.js` dynamically imports `home-learning-intelligence.mjs`; failed module graph now renders an accessible unavailable state, reassures that saved progress is unchanged, and offers full-page reload retry. | Merged PR #863; `scripts/test-learning-intelligence-ui-contract.mjs` exercises failed/successful imports and the browser workflow covers failure then reload recovery. | Route-level recovery is implemented. Keep its bootstrap owner; do not add a global loader. |
| Probability Book 01 | `BookOne.tsx` owns public question/solution fetches and preserves progress under `limitless.probability.book-01.interactive.v2`. It has bounded fetch/retry, manual retry and reconnect recovery; failed source requests do not become valid empty content. | Merged PR #865; `probability-source/scripts/test-book-loading-resilience.mjs` covers failed-then-successful source loads and progress-key compatibility. PR #1629 adds Chromium desktop/mobile recovery acceptance and exact local-progress preservation. | Runtime recovery is present. PR #1629 final exact-head browser acceptance passed on `d5c048a870520d90d37eb30234894f297e332348`: Probability Book 01/02 reconnect and Metallurgy MT201 Theory reconnect/stale-response journeys passed on desktop and mobile, with Probability progress preserved. The same head also injects one failed same-origin `home-dashboard.js` request and verifies that a normal reload restores the script and mounts the real homepage profile-menu interaction. The complete site audit covered 22 routes / 132 cases with zero failed cases, zero serious findings and zero critical findings. |
| Probability Book 02 | `BookTwo.tsx` retains a fallback catalogue and owns chapter/solution selection, cancellation and retry/reconnect. | Merged PR #865; same loading-resilience test covers chapter recovery and fallback behaviour. | Keep fallback and local progress owner. PR #1629's Book 02 reconnect journey passed on desktop and mobile on exact head `d5c048a`; it holds the failed chapter request until explicit reconnect, then verifies readable chapter content and unchanged local progress. No new cache layer. |
| Metallurgy | `course-lessons.ts` and `useCourseLessons.ts` preserve successful/built-in content when indexed lesson/example requests fail; errors remain actionable and retryable manually or after `online`. MT200 failed question-count requests are not converted to zero. | Merged PR #860; `metallurgy-source/scripts/test-course-loading-resilience.mjs` covers partial content, retry, reconnect and rejected-promise eviction. PR #1629 adds Chromium desktop/mobile recovery acceptance. | Runtime recovery is present. PR #1629 final exact-head MT201 Theory reconnect and stale-response journeys both passed on desktop and mobile (`d5c048a`); the test releases a delayed stale chapter response only after the newly selected chapter content has rendered. Keep loader/hook as owners. |
| Metallurgy — MT200/WO200 paper practice | MT200 and WO200 practice routes fetch paired public question/solution Markdown files. Before the follow-up, failures were visible but had no same-paper retry or reconnect; requests/body reads had no explicit deadline. MT200 exam loading used a separate unbounded fetch pair. MT200 weak-area/mastery paper totals had manual retry but no deadline/reconnect retry. | PR #1633 adds one bounded public-text loader/hook, a 15-second fetch/body-read deadline, manual + reconnect retry, stale-request cancellation, and uses it for both practice routes, MT200 exam loads and paper totals. Its final exact-head Metallurgy regression, recovery tests, five-export staging, isolated asset tree and browser acceptance all passed. | Runtime fix is on the open #1633 branch, not main. Independent review and merge remain outstanding; the existing source-SHA export freshness gate must publish the Metallurgy export after merge. |
| Competition — Codeforces public API | `competition/codeforces-api.mjs` serializes API requests to respect the documented interval and handles response failures; `competition/accounts.js` isolates Codeforces stats from submission-ledger sync errors. | `competition/codeforces-api.test.mjs` tests serialized calls and retryable request outcomes; Competition acceptance workflow covers account flows. | Preserve endpoint-specific rate limiting. Do not couple reconnect to an automatic full Codeforces refresh or ledger resync. |
| Competition — CSES public profile | Worker route `/api/cses-profile/:id` uses a 10-second upstream timeout, 2 MB bounded streaming read, successful-response cache, non-fatal cache failures and upstream error-body cancellation. Browser account UI preserves the saved numeric ID and public link on failure. | Worker bounds merged in #990. Open PR #1630 adds browser-side timeout/cancellation, generation guard and CSES-only retry on `online`; its live Chromium diagnostic reached the production Worker (HTTP 200), parsed the public CSES HTML, preserved local account settings, and did not repeat Codeforces calls. | **Runtime reconnect change is not yet on main.** PR #1630 exact-head checks passed at `a2b3ea9a4ff09bccae7217b7b07a5ebf9f2ce2e9`; independent review remains outstanding. |
| Codeforces problem statement / image proxy | `worker.js` bounds statement fetches to 12 seconds/1.5 MB and image fetches to 10 seconds/1 MB; validates host/type and treats cache as optional. | Existing Worker route tests and Competition/CP acceptance workflows. | Endpoint-specific public cache only. No authenticated or learner-owned data enters these caches. |
| Authenticated Supabase account sync | `supabase/cloud-sync.js` owns per-account pending outbox, transient retry/backoff, reconnect retry and auth-aware state. | `supabase/cloud-sync.test.mjs` exercises failed uploads, transport rejection, hydration/reconnect and non-retry of 401/403; schema tests enforce local-only exclusions. | This is account-sync recovery, not a generic content loader. Preserve owner scoping and existing storage formats. |
| Local/private learner progress and drafts | Each module retains its own localStorage/IndexedDB owner. Shared storage-health contracts surface read/write/conflict failures; CP and Math Trainer additionally block unsafe writes and expose retry. | `shared/storage/health.ts`, `shared/studies/storage-guard.ts`, CP storage-health tests, Math Trainer storage failure tests, and Virtual Contests Playwright fault injection. | Keep module-owned schemas and recovery. Never convert a failed read into a destructive default write. No global query cache or service-worker caching of these records. |
| Deliberately downloaded public/offline packages | `shared/offline/downloads-manager.mjs` and `downloads-adapter-registry.mjs` coordinate package metadata and owner-delegated removal; feature-owned workers/stores own package payloads. | Registry tests cover duplicate/malformed adapters and section failure isolation; feature-specific offline acceptance exists for Codeforces and Math Trainer. | #697 remains the owner of package lifecycle/durability. Do not broaden this issue into another download engine or a global service worker. |
| Central Downloads inventory | `createDownloadsAdapterRegistry().listAll()` invoked each `adapter.list()` directly inside `Promise.allSettled(entries.map(...))`. A never-settling metadata read could hold the entire Downloads refresh open indefinitely; a synchronous throw during `map()` could reject the whole inventory before `Promise.allSettled` began. | Existing per-adapter error isolation and Math Trainer's 3.5-second MessageChannel timeout did not bound the registry itself. Open PR #1634 adds an 8-second default per-adapter deadline, configurable owner bounds, synchronous-throw isolation and deterministic tests; the existing Downloads workflow already runs the registry tests and Chromium page acceptance. | Bounded metadata discovery only. It does not cancel a timed-out underlying read, change package stores or alter removal. Keep #697 as owner of package lifecycle/durability. |
| Static exports / release asset consistency | Cloudflare serves the static export tree; release workflows build and verify five non-production exports, asset closure and route contracts. | Production smoke and static-export contract workflows; #1628 bounds all verifier fetches and prevents verifier-only changes from dispatching a release. | **Separate unresolved issue #890:** ordinary browser App Router/Flight requests do not have proven deployment-version affinity. Do not claim the smoke verifier's version override solves end-user version skew. Gateway/service-binding design requires a separately approved Cloudflare hostname transition. |

## Cross-cutting cache and failure policy

| Data class | Examples | Policy |
|---|---|---|
| Immutable/versioned public assets | HTML, JS, CSS, static Next exports, bundled lessons | Keep Cloudflare delivery and release freshness gates. Treat mixed-version HTML/chunk/Flight requests as issue #890, not a reason for an unverified global cache. |
| Public dynamic data | Codeforces API, CSES profile, public problem statements/images | Keep endpoint-specific timeouts, response bounds, validation and narrowly scoped caches. Failure must not be cached as success. |
| Authenticated account data | Supabase account progress and sync outbox | Account-scoped persistence only; never put in a public/shared cache. Preserve auth and retry semantics. |
| Local/private learner data | Progress, drafts, annotations, local books/files | Preserve existing module-owned storage and local-first boundaries. No generic service-worker/query cache or automatic cloud transfer. |
| Deliberately selected offline packages | Public lesson/problem/app packages | Use the existing Downloads manager and feature-owned adapters/workers. Package removal must not delete learner progress or unrelated local data. |

## Open work and exact checkpoint

### PR #1628 — production smoke request bounds
- Head: `dd25643bd91594d5149a01a6bbcd1870c4f5694f`.
- All exact-head checks passed, including read-only GET-only production smoke, static-asset policy, route/navigation contracts, guidelines, P6 contracts and open-source tooling validation.
- Deploy and live-site-mark jobs were skipped. No production deployment occurred.
- Awaiting independent human review because the workflow dispatcher is protected release infrastructure.

### PR #1629 — real-browser Probability/Metallurgy and homepage script recovery
- Current PR head: `d5c048a870520d90d37eb30234894f297e332348`.
- Final exact-head Site Visual Quality Acceptance passed: five exact-source export builds with repeat-build determinism, isolated static asset tree, Wrangler dry-run bundle, and 22 routes / 132 theme-and-viewport cases with zero failed cases, zero serious findings and zero critical findings.
- All eight desktop/mobile Probability/Metallurgy network journeys passed: Books 01 and 02 reconnect, MT201 Theory reconnect, and stale-response protection. An additional homepage fault-injection check aborts the first `home-dashboard.js` request, reloads, and verifies the second request succeeds and mounts the actual profile-menu UI. Profile-menu keyboard interaction and light/dark preference persistence through reloads also passed with a test-only signed-out auth stub (no auth operation or remote request).
- Open-source tooling, P6 contracts/builds, Content Processing Engine, homepage loading, site-wide search, navigation, Guideline checks and the latest Agent PR evidence gate all passed. Moderate axe findings remain recorded: heading-order on Probability/Linear Algebra/Logical Reasoning content and missing H1 on Quant Trading; they are non-blocking under the strict serious/critical gate and are not concealed.
- Test-only; awaiting independent review. No runtime deployment or learner-data changes.

### PR #1630 — CSES reconnect retry
- Head: `a2b3ea9a4ff09bccae7217b7b07a5ebf9f2ce2e9`.
- Exact-head Competition Offline App Acceptance, live CSES Chromium diagnostic, Site Visual Quality Acceptance, Open-source tooling validation, P6 contract, guideline checks and Agent evidence gate all passed.
- Live diagnostic deliberately failed the first browser request, reconnected, then received HTTP 200 from the production Worker and parsed the real public profile. Exactly two CSES attempts occurred; Codeforces was not re-requested; local account settings were preserved.
- No production or account data was mutated. Awaiting independent review; not merged.

### PR #1633 — MT200/WO200 public paper recovery
- Current head: `3a97efa162083146619c92bc149b23f7f5d7acb3`.
- Adds a route-owned bounded public-text loader used by MT200/WO200 paired paper sources, MT200 exam paper loading and MT200 paper-total loading.
- Final exact-head Metallurgy regression, recovery tests, five-export staging, isolated asset tree, site visual acceptance, browser-quality, shared-engine, navigation, Python verifiers, workflow security, EPUB quality, JupyterLite, OSV differential scan, integration health, guidelines and Agent evidence all passed.
- No generated export or production deployment is included. The existing source-SHA freshness gate must publish the Metallurgy export after merge.
- Independent review remains outstanding.

### PR #1634 — bounded central Downloads inventory
- Current head: `413de5d1a8d1133fa98888e93bbf4976db7b7ad9`.
- The shared adapter registry now bounds each metadata-only `list()` operation with an 8-second default, validates owner-supplied timeout bounds, and isolates synchronous exceptions as section errors. A stalled section no longer prevents successful sections from being displayed.
- Deterministic tests cover a never-settling adapter with a successful peer, synchronous throw isolation and invalid timeout values. The existing `test-downloads-manager.yml` workflow also runs the central Downloads Chromium acceptance.
- The timeout bounds the registry wait but does not abort the underlying read; cancellation is not claimed. No package payload, storage schema, worker or learner data is changed.
- Final exact-head validation passed: 16 Node adapter/service-worker tests, four Chromium Downloads acceptance tests, all five exact-source exports, isolated asset-tree assembly, and Site Visual Quality Acceptance (22 routes / 132 cases; zero failures, serious findings or critical findings). Shared-engine, navigation, module regression/build, guideline, Project status and final Agent evidence checks passed. Export publication jobs were skipped; no production deployment. Independent review remains outstanding.

### PR #890 — static-export version skew
- Remains a separate architecture/Cloudflare feasibility issue. The current production hostname is owned by the existing app Worker; a service-binding gateway that preserves the hostname requires a coordinated Worker identity/hostname transition and version-retention/rollback design.
- No account-level configuration or production Worker changes were performed. Requires explicit approval and a non-production feasibility gate before implementation.
- Preserved PR #895 was rechecked against current main `31166845825c4c01e9f5b421d795a6c66a8381c0`: 18 commits ahead / 781 behind, diverged from merge base `72acdc20a9258e723b3daf77fbc59d5843fea208`. It changes generated output across all five exports and is unsafe to merge/rebase wholesale. Its local two-Worker RSC pre-decode guard is a possible defense-in-depth component, but it does not pin subsequent JS/CSS/font/media requests or prove `workers.dev` propagation. Preserve as research only; any salvage must be a selective fresh-main extraction with all five exports regenerated.

## Remaining #699 acceptance gaps

1. Retain the final-head #1629 desktop/mobile Probability and Metallurgy recovery evidence; all browser and tooling checks passed.
2. Complete independent review for #1633 before merging; refresh the Metallurgy export through the existing source-SHA gate after merge.
3. Complete independent review for #1634 before merge; exact-head adapter tests, Chromium acceptance, five-export staging, asset-tree, visual, tooling and Agent checks have passed.
4. Merge/release decisions for #1628, #1629 and #1630 still require independent review; this audit does not merge or deploy them.
5. Extend the existing browser acceptance matrix only for still-uncovered cases: delayed/failed CSS and lazy chunks, plus real-browser public-content timeout/oversize behaviour. The homepage same-origin JS failure/reload, MT201 stale-response route change, desktop/mobile reconnect, CSES no-duplicate retry, and module-owned storage-denial protections already have targeted acceptance or regression evidence; keep those tests in their owning workflows. Reuse existing Playwright workflows; do not add a parallel harness.
6. Keep #890 separate. The smoke-test override is CI-only and does not establish browser-wide version affinity.
7. No global resilience framework/dependency is justified until a concrete route pilot demonstrates shared lifecycle complexity that the current owners cannot handle.

## Validation limits and boundaries

- Source audit is against current `main` at `31166845825c4c01e9f5b421d795a6c66a8381c0`; PR evidence is explicitly identified by its PR head and is not represented as mainline.
- This document-only change does not modify application source, generated exports, dependencies, service workers, cache policy, Cloudflare configuration, Supabase records, learner data or deployment.
- No production deployment, account configuration change, learner-data mutation, or live fault injection was performed as part of this audit.
- Lectern is excluded from this audit and all follow-up work unless separately requested.
