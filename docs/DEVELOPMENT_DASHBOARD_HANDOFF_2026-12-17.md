# Limitless Development Dashboard — implementation handoff

Date: 18 December 2026
Repository: guiltythreee/Limitless
Issue: https://github.com/guiltythreee/Limitless/issues/721
Merged PR: https://github.com/guiltythreee/Limitless/pull/767
Merge commit: 5229744421eec24f1ebd6118f4b5692bb5948c8f
Implementation branch: feature/internal-dev-dashboard-mainline-20261217
Integration base: 9850e35e308b34f90841432c988119f81d48a059
Validated implementation commit: b8af00399793862aa2fcf1797b63369edf9f1d14
Preserved pre-reconciliation head: b38f6af0f20194910c6351c8754e2e7767968bc5 at backup/dev-dashboard-pr767-before-reconcile-20261218
Production Worker version: cfbf10af-eac9-4b61-ac4c-47a70810f8e4

## User outcome

The owner can open /internal/dev-dashboard/ and see active issues and PRs, exact-head check summaries, recent merges and the latest main-branch Cloudflare deployment. The dashboard links to authoritative GitHub records, works without an AI agent, and stores no project state.

## Security boundary

The static page shell is unlinked from learner navigation and noindex, but is not a security boundary. Every summary request must carry the existing Supabase bearer session. The Worker validates it through Supabase Auth /auth/v1/user and compares the returned immutable user UUID with DASHBOARD_OWNER_USER_ID. Missing/invalid sessions return 401; another signed-in user receives 403.

GitHub is called only server-side with GITHUB_READ_TOKEN, fine-grained and restricted to guiltythreee/Limitless with Actions: read, Commit statuses: read, Issues: read and Pull requests: read. Public check-runs are fetched anonymously. No Checks permission is required. The browser never receives the token, owner UUID, service-role key or Worker secrets. The API is same-origin, GET-only and private/no-store. No learner progress, Supabase user_progress, Bookkeys uploads, local files or secrets are queried.

The owner reports both Cloudflare Production secrets are configured. Do not request, print or commit their values.

## Reuse decision

**Borrow.** Extend the existing Cloudflare Worker and Supabase session; reuse GitHub REST as source of truth, the existing Playwright dependency, site-navigation registry and static-asset verifier. No new server, auth provider, datastore, project database, framework or runtime dependency. Local platform/repository fit was sufficient; no external candidate was needed.

## Implementation

- worker.js: owner identity verification, bounded read-only GitHub projection, exact-head checks, recent merges/deployment and partial-source handling.
- internal/dev-dashboard/: responsive dashboard UI, auth/denial states, refresh, source links and evidence-ranked review queue.
- scripts/test-dev-dashboard-worker.mjs: security, bounded pagination, partial failures and anonymous public check-run request coverage.
- scripts/test-dev-dashboard-ui-contract.mjs: credential absence, Supabase session use, read-only behavior, layout/accessibility contracts.
- scripts/test-dev-dashboard-browser.mjs: Playwright owner/signed-out/non-owner, empty/partial, mobile and keyboard interaction coverage.
- .github/workflows/test-dev-dashboard.yml: focused PR/push validation.
- scripts/verify-static-assets-production.mjs and scripts/sync-site-nav.mjs: production asset/API denial and navigation integration.

## Reconciliation and preservation

The prior PR head b38f6af0f20194910c6351c8754e2e7767968bc5 was 18 commits behind current main 9850e35e308b34f90841432c988119f81d48a059 and had diverged. Its full prior head was preserved as backup/dev-dashboard-pr767-before-reconcile-20261218.

The implementation files were transplanted onto current main without replacing unrelated main changes. docs/PROJECT_TRACKER.md was updated from the current-main version, preserving newer entries and adding the dashboard status. PR #767 merged at 5229744421eec24f1ebd6118f4b5692bb5948c8f.

## Exact-head validation

PR-head checks passed: dashboard security/contract, Content Processing Engine, Site Navigation Contract, Agent PR evidence, Engineering Backlog sync and static-asset policy validation. Open-source Tooling Validation was still running its Lighthouse step at merge and was not a required merge gate.

Post-merge dashboard security/contract workflow #50308102966 passed. Post-merge Site Navigation Contract #50308102693 passed.

## Production deployment and smoke tests

Cloudflare deployment workflow #50308102762 succeeded. Deployed Worker version: cfbf10af-eac9-4b61-ac4c-47a70810f8e4.

The exact-version production smoke test passed for:
- dashboard static route published;
- anonymous dashboard API request returns 401;
- response uses private/no-store cache headers;
- no permissive Access-Control-Allow-Origin header is present;
- POST request is rejected with 405.

Existing deployment smoke checks for study routes, excluded assets, Bookkeys, Maths Trainer persistence and production search also passed.

Not yet verified live:
- owner Supabase session receives HTTP 200 and dashboard data;
- a different signed-in Supabase user receives HTTP 403 in Production.

The Worker tests cover authenticated non-owner rejection before any GitHub request. The owner must now open https://limitless.beyondthelimits.workers.dev/internal/dev-dashboard/ while signed in to the intended Limitless account. If access fails, verify that DASHBOARD_OWNER_USER_ID matches that account's Supabase Auth UUID; never paste secret values into chat.

## Current status and next action

Implementation, merge, deployment and anonymous/read-only production checks are complete. The only owner-dependent acceptance step is confirming the signed-in owner view loads successfully. The post-merge Open-source Tooling Validation run #50308103245 was still executing Lighthouse at this checkpoint and does not block the completed dashboard deployment.
