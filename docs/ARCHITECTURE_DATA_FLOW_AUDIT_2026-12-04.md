# Limitless architecture and data-flow audit

**Audit date:** 2026-12-04  
**Repository:** `guiltythreee/Limitless`  
**Audited ref:** `main`  
**Audited commit:** `de2019fe17599669a4315e94bcf6b26bc79d59a0`  
**Scope:** source-level architecture, persistence, Supabase integration, Cloudflare Worker, build/deploy orchestration, and regression coverage.

> This is a read-only source audit. No application code, database schema, production data, Cloudflare configuration, or user progress was changed. The live Supabase schema and Cloudflare account settings were not queried. Builds and tests were not executed in this environment; CI definitions and checked-in test code were inspected.

## Executive summary

Limitless already has a workable architecture for its current scale:

- React/TypeScript applications are statically exported and served as Cloudflare assets.
- Cloudflare Workers provide a small edge API surface.
- Supabase provides browser authentication and a PostgreSQL-backed progress mirror.
- Browser storage remains the immediate local-first persistence layer.
- Module-specific build and regression workflows protect Probability, Metallurgy, Bookkeys, Math Trainer, and Competitive Programming.

**Do not migrate to Laravel, introduce another application server, or add an ORM/queue system now.** Hono, Drizzle, Queues, Workflows, and R2 are not prerequisites for fixing the issues found in this audit.

The highest-value work is data integrity and integration consistency—not a framework migration.

### Findings requiring attention

| Priority | Finding | Consequence |
|---|---|---|
| P0 | Cloud sync accepts almost every same-origin localStorage key, rather than an explicit data registry | Future or unrelated keys can be uploaded unintentionally |
| P0 | Account switching clears all keys accepted by that broad filter | Local changes made while signed out can be deleted when another account signs in |
| P1 | Same-key concurrent edits are whole-value, last-write-wins upserts | Two devices can overwrite one another's progress |
| P1 | Metallurgy does not load the Supabase runtime in its Next.js root layout | Metallurgy progress is not currently cloud-synchronized |
| P1 | Production deploy can run directly on a Metallurgy source push before its export workflow finishes | A stale Metallurgy export can be deployed temporarily |
| P1 | The generic progress table enforces account ownership, not semantic validation of progress/reward payloads | Client-generated reward values must not be treated as trusted cross-user state |
| P2 | The CSES Worker endpoint has no dedicated Worker regression suite; its body-size check happens after buffering | Important error and resource-limit paths are not directly guarded |
| P2 | Supabase browser SDK URL floats at major version `@2` | Builds are not pinned to an exact SDK release; PR #186 already tracks this |

P0/P1 labels describe architectural risk, not a claim that data loss or a production incident has been observed.

---

## 1. Current architecture

```text
React / TypeScript / static HTML applications
                  |
                  v
       Cloudflare Workers + Assets
          |                 |
          |                 +-- Static exports:
          |                     /probability/
          |                     /metallurgy/
          |                     /tools/typing/bookkeys-app/
          |
          +-- Worker API:
                  GET /api/cses-profile/:id

Browser application services
          |
          +-- Supabase Auth (browser SDK)
          |
          +-- Supabase PostgreSQL
          |      profiles
          |      user_progress
          |
          +-- Browser persistence
                 localStorage
                 sessionStorage
                 IndexedDB (Bookkeys library)
```

### Confirmed infrastructure

- `wrangler.jsonc` declares `worker.js` as the Worker entry point and the repository root as static assets.
- `run_worker_first` is limited to `/api/*`; other paths are served from static assets.
- Probability and Metallurgy are separate Next.js static-export projects with their own package manifests and lockfiles.
- Bookkeys has a separate Next.js/TypeScript build that is staged under `tools/typing/bookkeys-app/`.
- The root repository does not need a Node application server to serve these exports.

### Architecture decision

Keep React/TypeScript + Cloudflare Workers + Supabase. The current API surface is too small to justify adding Hono purely for routing. Add Hono only if the Worker grows into multiple related API domains with shared middleware. Use Zod selectively when there are meaningful runtime request contracts. Do not add Drizzle while the Supabase client and PostgreSQL functions cover the actual query needs.

---

## 2. Persistence and data-flow inventory

### 2.1 Supabase

The checked-in schema defines:

- `public.profiles`, keyed to `auth.users`.
- `public.user_progress`, keyed by `(user_id, storage_key)`.
- RLS policies restricting profile and progress operations to the authenticated user's UUID.
- User creation and updated-at triggers.
- A value-state constraint requiring deleted rows to have null values and live rows to have non-null values.

The browser client uses a publishable key. No service-role key is present in the checked-in browser configuration. The schema is a repository artifact; this audit does not prove that the same schema is currently applied to the live Supabase project.

### 2.2 Cloud-sync adapter

Files:
- `supabase/client.js`
- `supabase/cloud-sync.js`
- `supabase/cloud-sync.test.mjs`
- `supabase/schema.sql`

Existing strengths:

- Local writes remain immediate; cloud writes are debounced.
- Failed writes are retained in a per-account local outbox.
- Pending writes are replayed after reload.
- Tombstones represent deletions.
- In-flight writes check the active account before updating the outbox/status.
- Hydration emits an event so in-memory module stores can refresh.
- Auth tokens, the internal owner key, pending outboxes, and the site-wide theme key are excluded.

The cloud-sync test covers offline outbox recovery, hydration notification, and isolation of an in-flight write across an account switch.

#### P0 — The sync filter is an exclusion list, not a first-party allowlist

`isSyncable(key)` currently accepts every non-empty key up to 512 characters except:

- `limitless.cloud-sync.owner`
- keys beginning `sb-`
- keys beginning `__`
- `limitless.site.theme`

Consequently, `snapshotLocal()` and the storage monkey-patch can mirror any other same-origin localStorage key. This is broader than the documentation's description of syncing first-party module records.

The current application has many legitimate keys, but the implementation does not distinguish progress, preferences, cached snapshots, transient state, and unrelated future keys.

**Required design before implementation:** define a reviewed registry of exact keys and approved dynamic prefixes, with an owner module and a data classification for each entry. Unknown keys should default to local-only. The registry must include legacy compatibility keys only where there is an explicit migration requirement.

#### P0 — Account-switch clearing can discard signed-out local changes

When a different user signs in and `limitless.cloud-sync.owner` still identifies the previous user, `syncUser()` removes every key returned by `snapshotLocal()` before hydrating the new account.

After sign-out, `activeUserId` becomes null and new local writes are not queued for cloud sync. Therefore, a user can make local progress while signed out; when a different account subsequently signs in, that progress is among the keys cleared by the previous-owner path.

This is a code-level data-loss scenario, not a reproduced production incident.

**Required design before implementation:**

1. Define whether signed-out writes belong to the last account, a device-local profile, or a pending import.
2. Preserve a recoverable local snapshot before changing account ownership.
3. Do not clear unknown/local-only keys as part of account hydration.
4. Add a regression that writes progress after sign-out, switches to a second account, and proves the original data remains recoverable.
5. Add tests for first sign-in, same-account re-login, account A → sign-out → account B, and account B → account A.

Do not simply replace the filter with an allowlist and assume this issue is solved; account transition semantics need their own tests.

#### P1 — Whole-key last-write-wins conflicts

The database stores one text value per user and storage key. The adapter upserts the complete value with `onConflict: "user_id,storage_key"`. There is no version check, compare-and-swap, or semantic merge at the database boundary.

The in-tab code protects a newer local write from being removed by an older in-flight batch. That does not resolve two independent devices editing the same key concurrently.

This matters particularly for large aggregate roots such as Probability progress, course progress, and Bookkeys game progress.

**Recommended direction:** keep current formats for now. First add deterministic tests that demonstrate the conflict. Then choose per-key policies: append-only event merge where possible, set/union merge for suitable collections, or revision-based conflict detection with recoverable conflict copies. Do not invent a universal JSON merge algorithm.

### 2.3 Confirmed storage families

The following inventory is derived from current source declarations and references. It is an audit map, not yet an approved cloud-sync allowlist.

| Module / owner | Confirmed keys or key families | Notes |
|---|---|---|
| Site theme | `limitless.site.theme` | Explicitly excluded from cloud sync |
| Cloud-sync internals | `limitless.cloud-sync.owner`, `__limitless.cloud-sync.pending.<userId>` | Internal ownership/outbox state; excluded |
| Supabase Auth | `sb-*` | Excluded by prefix |
| Meta / profile | `limitless.profile-equipment.v1`, `limitless-lsr1-project-registry-v1`, `limitless.global-level-notifications.v1`, `limitless.global-activity-goal.v1` | User preferences, projects, notices and activity target |
| Competition | `limitless.competition.regional-qualification.v1`, `limitless.competition.linked-accounts.v1`, `limitless.competition.codeforces-learning.v1`, `limitless-competitive-programming-lsr1-v1` | Learning state, linked handles and reward ledger |
| Competitive Programming | `limitless.competition.codeforces-problemset.v2`, `limitless.competition.codeforces-mistake-tags.v1`, `limitless.competition.codeforces-note.v1.*`, `limitless.competition.codeforces-notes.v1`, `limitless.competition.codeforces-shelf-snapshot.v1`, `limitless.competition.codeforces-replacement-snapshot.v1`, `limitless.codeforces.virtual-contests.v1` | Includes per-problem notes and cached snapshots; legacy notes key is migrated then removed |
| Math Trainer | `limitless.math.v1.runs`, `limitless.math.v1.attempts`, `limitless.math.v1.prefs`, `limitless.math.v1.meta`, `limitless.math.v1.profile`, `limitless-math-lsr1-v1` | `limitless.math.v1.topic` is sessionStorage, not localStorage |
| Probability | `hc3-progress-v3`, `limitless.reward.probability-activated-at.v1` | `hc3-progress-v1` and `hc3-progress-v2` are legacy migration inputs |
| Metallurgy | `mm-mt200-v1`, `mm-mt200-practice-v1`, `mm-mt201-v1`, `mm-mt202-v1`, `mm-mt203-v1`, `mm-mt201-drafts-v1`, `mm-mt202-drafts-v1`, `mm-mt203-drafts-v1`, `mm-theme-v1`, `limitless.study.mistake-classifications.v1` | Course progress, drafts, course theme and mistake classifications |
| Bookkeys | `bookkeys:settings`, `bookkeys:size`, `bookkeys:game`, `bookkeys:shelves`, `bookkeys:<book-key>`, `bookkeys:lib:<library-id>`, `bookkeys:chap:<book-key>`, `bookkeys:chap:lib:<library-id>`, `bookkeys:draft:<book-key>:<page-index>`, `bookkeys:bgdef1`, `bookkeys:bgdef2`, `bookkeys-lsr1-v1` | LocalStorage records; exact values and merge policies remain owned by Bookkeys |
| Bookkeys IndexedDB | Database `bookkeys-lib`, version 1; stores `meta` and `files` | Library metadata, original file blobs and artwork are not mirrored by the generic localStorage adapter |

**Important Bookkeys boundary:** localStorage keys are eligible for the current generic sync adapter when the shell is active. The Bookkeys library's IndexedDB metadata, source files and artwork are not included. Do not upload original user book files by default.

### 2.4 Supabase runtime coverage

The current script/layout inspection found:

| Surface | Supabase client + cloud-sync runtime |
|---|---|
| Main hub | Loaded |
| Meta Progression | Loaded |
| Competition | Loaded |
| Math Trainer | Loaded |
| Probability Next.js root layout | Loaded |
| Bookkeys shell | Loaded; same-origin storage events bridge iframe writes |
| Metallurgy Next.js root layout | **Not loaded** |

The checked-in `supabase/README.md` lists Metallurgy as covered, but `metallurgy-source/app/layout.tsx` only initializes the site theme and renders the app. It does not load the Supabase SDK, client, cloud-sync adapter, or auth UI.

**P1 correction:** either integrate the runtime deliberately into Metallurgy or correct the documentation to state that Metallurgy remains local-only. Given the stated cross-device goal, integration is likely desired, but it must be done with RLS and data-preservation tests—not by adding script tags without verifying initialization order and hydration.

### 2.5 RLS versus trusted business logic

RLS correctly provides per-user row ownership. It does not validate the meaning of `value_text` or prove that an EXP event was legitimately earned. The reward adapters currently run in browser code and persist into localStorage roots.

That is acceptable for personal, non-authoritative progress. If Limitless later uses EXP for cross-user rankings, prizes, paid entitlements, or other trusted outcomes, reward events must be validated by a trusted database function or server-side Worker boundary. Do not treat browser-generated reward totals as authoritative.

---

## 3. Cloudflare Worker and static deployment

### Worker API

`worker.js` currently implements one route:

- `GET /api/cses-profile/:numericId`
- Fetches a public CSES profile.
- Uses the default Cloudflare cache with a five-minute response cache.
- Rejects non-GET or non-matching API paths.
- Converts upstream failures into 404/502 responses.
- Rejects empty responses and responses over 2 MB.

The response-size check occurs after `await upstream.text()`, so the full body is buffered before the 2 MB check. There is no Worker-specific regression test in the current source tree.

**P2 hardening:** add Worker unit tests for route matching, methods, invalid IDs, upstream 404/5xx, network failure, cache hits, empty body, and oversized response. If upstream response size is a meaningful risk, enforce the cap while streaming rather than after full buffering. Add rate limiting only if traffic or abuse signals justify it.

Hono is not necessary for this one-route Worker.

### Static builds and production deployment

- Probability's workflow installs with `npm ci`, runs reward/header/curriculum checks, type-checks, builds the export, and syncs generated output into `probability/`.
- Metallurgy's regression workflow installs with `npm ci`, runs course/content/learning tests, builds the static export, and syncs generated output into `metallurgy/`.
- The Cloudflare deployment workflow builds the Bookkeys Next.js app, stages it under `tools/typing/bookkeys-app/`, then deploys the root Worker/assets.
- The checked-in Next.js configs use static export and module base paths; no always-on Next.js server is required.

#### P1 — Metallurgy source pushes can trigger an early deployment

`.github/workflows/deploy-cloudflare.yml` has a push trigger with path ignores for Probability and several shared inputs, but it does not ignore `metallurgy-source/**`.

At the same time, `.github/workflows/test-metallurgy.yml` builds the new Metallurgy export and commits it into `metallurgy/` only after its test/build steps complete. The deploy workflow also listens for the successful `Metallurgy Regression Tests` workflow run.

Therefore a push changing `metallurgy-source/**` can start a direct deployment before the generated `metallurgy/` directory has been refreshed; a second deployment occurs after the regression/build workflow succeeds. This creates a window in which the deployed site can contain the previous Metallurgy export.

**Recommended fix:** add `metallurgy-source/**` to the production deploy workflow's push `paths-ignore`, so the successful Metallurgy workflow-run event is the deployment trigger for those changes. Validate the workflow event ordering before merging.

#### Reproducibility note

The production deploy workflow uses `npm install` for the Bookkeys build, while the project has a lockfile and its validation workflow also uses `npm install`. Prefer `npm ci` in CI/deploy for lockfile-enforced installation, after confirming the lockfile is current. This is a reproducibility improvement, not an immediate production blocker.

---

## 4. Test and CI coverage

Existing coverage is substantial and module-specific:

- Supabase cloud-sync tests are included in Probability's `test:rewards` script.
- Probability has curriculum validation, reward tests, header tests, type-check and static build.
- Metallurgy has course-specific regression, content validation, learning-core, draft, question-quality and static-build checks.
- Bookkeys has a TypeScript migration workflow with persistence tests, type-check, static build and Playwright E2E on relevant pull requests; a separate legacy Bookkeys regression workflow remains.
- Math Trainer has Node regression checks.
- Competitive Programming and shared learning-player code have multiple contract and behavior suites.

Gaps:

1. No dedicated Worker test suite.
2. No cloud-sync regression for signed-out local writes followed by an account switch.
3. No same-key concurrent-device conflict test.
4. No live cross-account RLS test in CI is evident from the inspected workflows.
5. Metallurgy's current root layout is not covered by a cloud-sync integration test because it does not load that runtime.

Do not replace the existing module tests with one large generic suite. Add focused tests at the persistence and deployment boundaries.

---

## 5. Recommended target architecture and decisions

| Area | Decision |
|---|---|
| Frontend | Keep React + TypeScript + existing static HTML modules |
| Hosting | Keep Cloudflare Workers + static assets |
| Database | Keep Supabase PostgreSQL |
| Authentication | Keep Supabase Auth |
| Local-first persistence | Keep as immediate source of truth for offline interaction |
| Cloud progress mirror | Keep, but constrain through an explicit key registry and safe account-transition model |
| API routing | Keep native Worker router for now; evaluate Hono only when routes/middleware justify it |
| Validation | Introduce Zod selectively at new external/API boundaries |
| ORM | Do not add Drizzle yet |
| Background jobs | Do not add Queues/Workflows until a measured long-running or retryable workload exists |
| Object storage | Keep static datasets/assets in the current static asset pipeline; evaluate R2 only for large or frequently updated datasets |
| Bookkeys library files | Keep local in IndexedDB by default; no automatic upload |
| Trusted rewards | Keep personal progress client-side; move validation server-side only if rewards become authoritative across users or products |

---

## 6. Implementation sequence

### Phase 1 — Persistence safety (first)

1. Add tests reproducing signed-out local writes followed by account switching.
2. Add tests for same-key writes racing across simulated devices.
3. Complete and review the key registry, including dynamic prefixes and legacy keys.
4. Define per-key account-switch and conflict policies.
5. Only then change `cloud-sync.js`.
6. Preserve current schema and local formats; no destructive data migration.

**Acceptance:** existing offline outbox tests pass; new account-switch and conflict tests pass; unknown keys are not uploaded; local-only data remains recoverable.

### Phase 2 — Integration parity

1. Decide and document Metallurgy's cloud-sync scope.
2. If approved, load the Supabase runtime in the Metallurgy static app in a tested order.
3. Test MT200/MT201/MT202/MT203 progress, drafts, classifications and theme behavior across two sessions.
4. Keep Bookkeys IndexedDB out of generic cloud sync.

**Acceptance:** cross-device Metallurgy progress hydrates without resetting existing browser-local data; RLS ownership tests pass.

### Phase 3 — Deployment reliability

1. Prevent direct deploys on `metallurgy-source/**` changes.
2. Keep deployment tied to successful generated-export workflows.
3. Switch Bookkeys CI/deploy installs to `npm ci` after lockfile validation.
4. Add a deployment workflow test or static contract that protects the path-ignore and workflow-run relationship.

**Acceptance:** source changes cannot publish a stale export; failed builds do not deploy.

### Phase 4 — Worker reliability

1. Add a Worker test harness.
2. Test route and upstream failure cases.
3. Enforce response size while streaming if appropriate.
4. Add rate limiting only if observed traffic warrants it.

### Phase 5 — Observability and future scale

1. Add sync status/error telemetry without collecting user content.
2. Track queue depth/retry counts only if Queues are introduced.
3. Add database performance/index work only from query evidence.
4. Re-evaluate Hono, Drizzle, Queues, Workflows and R2 against actual needs.

---

## 7. Explicit non-goals

This audit does not authorize:

- A Laravel or PHP runtime.
- A new hosting provider or server.
- A second database or authentication system.
- Replacing localStorage/IndexedDB progress formats.
- Uploading Bookkeys source files to cloud storage.
- A wholesale ORM migration.
- A microservices split by module.
- Direct edits to generated `probability/` or `metallurgy/` exports.
- Any destructive account-switch or progress migration without recovery tests.

## 8. Verification status and next gate

**Source inspection completed for this report:** repository tree, Worker and Wrangler config, Supabase client/schema/sync adapter/test, application layouts/script inclusion, module storage declarations, relevant package manifests, and deployment/regression workflows.

**Not verified in this environment:** live Supabase policies, live Cloudflare configuration, runtime cross-device behavior, CI execution, production browser behavior, or user-specific stored data.

**Next implementation gate:** Phase 1 persistence safety. Do not implement an allowlist or alter account-switch behavior until the new regression cases define the expected behavior for signed-out local changes and account switching.


---

## 7. Phase 1 implementation gate (2026-12-04 follow-up)

The audit remains anchored to `main` at `de2019fe17599669a4315e94bcf6b26bc79d59a0`. A subsequent CI run on `7e00e5857d78b661dd786b2833681520ac68ab81` passed the Probability, Metallurgy Regression Tests, and Cloudflare deployment workflows; that is an observed CI baseline, not the audited source snapshot. This document is a documentation-only handoff, not permission to change cloud-sync runtime behavior without transition tests.

### Confirmed CI baseline

The existing Probability workflow runs `node ../supabase/cloud-sync.test.mjs` as part of `npm run test:rewards`. The latest main-branch Probability build observed during this follow-up completed successfully on commit `7e00e5857d78b661dd786b2833681520ac68ab81`. Metallurgy Regression Tests and the Cloudflare deployment workflow also completed successfully on that commit. This establishes a green baseline, not coverage of the newly identified signed-out transition.

### Tracking issue

Implementation is tracked in [#290](https://github.com/guiltythreee/Limitless/issues/290).

### Safe implementation order

1. Approve signed-out semantics: device-local guest edits must not be silently assigned to the next authenticated account.
2. Build an explicit, reviewed key registry. Unknown keys must be local-only; dynamic prefixes must be narrowly scoped and module-owned.
3. Add the transition and isolation tests listed in #290.
4. Implement account-scoped recovery and hydration against those tests, preserving module payload formats.
5. Run the existing Probability workflow and all affected module regressions on a feature branch.
6. Only then review whether a schema change is necessary. The current P0 fix should not require one.

### Why runtime changes are deliberately deferred

A naive fix (for example, keeping all local keys, uploading guest edits on the next sign-in, or simply widening/narrowing the current filter) can either expose one account's data to another account or silently discard signed-out work. The correct implementation needs a deliberate guest-data policy and tests for both A→guest→A and A→guest→B transitions. Until then, the safest action is to keep production code unchanged.
