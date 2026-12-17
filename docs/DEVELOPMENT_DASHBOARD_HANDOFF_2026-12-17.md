# Limitless Development Dashboard — implementation handoff

Date: 17 December 2026  
Repository: guiltythreee/Limitless  
Issue: https://github.com/guiltythreee/Limitless/issues/721  
Implementation branch: feature/internal-dev-dashboard-mainline-20261217 (active PR linked from issue #721)  
Base: current main at branch creation `bca5ee264f5f478c4f6d8b07fe150fa957a6b760`  
Backup branch: backup/dev-dashboard-v4-before-public-checks-20261217

## User outcome

The owner can open /internal/dev-dashboard/ and see open issues, open PRs, exact-head check summaries, recent merges and the latest main-branch Cloudflare deployment. It works without an AI agent, links to authoritative GitHub records, and does not create a second project database.

## Security boundary

The static page shell is not treated as security. It is unlinked from learner navigation and marked noindex, but it may be downloaded. The data endpoint is the security boundary.

Every request to /api/internal/dev-dashboard/summary requires a bearer token from the existing Supabase session. The Worker validates the token through Supabase Auth /auth/v1/user and compares the returned immutable user UUID with the Cloudflare secret DASHBOARD_OWNER_USER_ID. Missing/expired sessions return 401; another signed-in account returns 403. The check is server-side; hiding the route or checking identity only in JavaScript is insufficient.

GitHub is called only by the Worker using GITHUB_READ_TOKEN. The browser never receives this token, the owner UUID, a service-role key or Worker secrets. The token must be fine-grained and limited to this repository with Actions: read, Commit statuses: read, Issues: read and Pull requests: read; Metadata read is automatic. Public check-runs are fetched anonymously; no Checks permission is required. Public check-runs are fetched anonymously, so the token is not sent to that endpoint and no Checks permission is required. No write, administration or deployment permission. Do not reuse LIMITLESS_AUTOMERGE_TOKEN.

The Worker exposes only a GET summary route. It rejects cross-origin requests, non-GET methods and unknown internal routes. Authenticated responses are private/no-store. Only public GitHub source responses are cached briefly under same-origin synthetic cache keys. No Supabase user_progress, learner account data, Bookkeys uploads, local files or secrets are queried.

## Reuse decision

Borrow the existing Supabase browser session and Cloudflare Worker as the trusted API boundary. Extend worker.js; do not add a second server, auth provider, database or dashboard service. Build only the owner-gated read-only projection and static UI. GitHub remains authoritative for issues, PRs, checks and workflow runs. The dashboard derives its view and stores no project state.

The existing profiles table has no trusted admin-role field. Do not add a client-editable is_admin flag or trust browser-supplied user metadata. The Worker secret UUID allowlist avoids a schema change and cannot be self-assigned by another user.

## Implementation

- worker.js: Supabase identity verification, immutable owner allowlist, read-only GitHub REST calls, bounded pagination, exact-head check runs for up to 15 open PRs, latest main Cloudflare deployment, partial-source warnings and short-lived public-source cache.
- internal/dev-dashboard/: responsive dark/light dashboard, session bootstrap, owner denial states, source links, review queue, exact-head check summaries, deployment and merge history.
- scripts/test-dev-dashboard-worker.mjs: focused security/behavior tests including bounded streaming, partial upstream failures and an assertion that public check-runs are fetched without Authorization.
- scripts/test-dev-dashboard-ui-contract.mjs: no embedded credentials, Supabase session use, read-only UI, mobile layout and accessibility-state checks.
- scripts/test-dev-dashboard-browser.mjs: Playwright browser checks for owner, signed-out, non-owner, partial/empty data, narrow mobile layout and keyboard-triggered refresh.
- .github/workflows/test-dev-dashboard.yml: exact PR/push validation for the dashboard files.
- scripts/verify-static-assets-production.mjs: production route and unauthenticated API-denial smoke checks.

## One-time Cloudflare secrets

The owner reports both secrets have now been configured as Worker secrets in the Cloudflare Production environment:

1. DASHBOARD_OWNER_USER_ID — the owner's exact UUID from Supabase Dashboard → Authentication → Users. Do not guess it or substitute an email/GitHub username.
2. GITHUB_READ_TOKEN — a fine-grained token restricted to guiltythreee/Limitless with only Actions: read, Commit statuses: read, Issues: read and Pull requests: read. Public check-runs are fetched anonymously; no Checks permission is required. Never reuse the write-capable auto-merge token.

The Supabase URL and publishable key are public configuration supplied as non-secret Wrangler variables. The Worker does not use a service-role key. Do not paste either secret into chat or commit it.

After merge, deploy the Worker and verify Production verification must confirm the static route, anonymous 401, owner 200 and non-owner 403. Keep this PR out of automatic merge: Worker, UI and authentication paths require manual review under the existing policy.

## Validation

Historical earlier-head evidence: 10 focused Worker tests passed and the UI/security contract passed. The new current-main branch adds an explicit anonymous-check-run authorization regression and must pass its own exact-head CI. The dashboard route is explicitly excluded from learner navigation. On exact head f56781375e216773f9d7d79de62de9b80c610ad5, the dashboard security/contract tests, Site Navigation Contract and Open-source Tooling Validation passed. Content Processing Engine failed at its final Studies/navigation interoperability step; the Agent PR evidence gate failed because required outcome/reuse/validation evidence was incomplete. The deployment workflow's static-asset validation passed and its deploy job was skipped. The branch is now four commits behind main, so reconcile current main and rerun all required checks before merge. Re-run exact-head GitHub Actions, production deployment and owner/non-owner live-session smoke after configuring the Cloudflare secrets. Playwright now automates the core responsive and keyboard interaction checks. No learner records, Supabase rows, Bookkeys files, IndexedDB, localStorage, progress keys or existing production data were changed.

## Limits and next milestone

Exact-head check details are loaded for up to 15 most recently updated open PRs; older PRs remain visible but are marked as not loaded. The review queue is evidence triage, not an automated merge decision. Cloudflare release state is read from the repository's production deployment workflow, not inferred from a PR merge.

Next: run exact-head CI, review the Worker security diff, configure the two Cloudflare secrets, deploy, and verify signed-out/non-owner/owner behavior.

## Current exact-head checkpoint — 17 December 2026

- PR #767 head: `f56781375e216773f9d7d79de62de9b80c610ad5`; branch is four commits behind main and must be reconciled before merge.
- Passed: dashboard security/contract workflow #50125184762, Site Navigation Contract #50125185050, Open-source Tooling Validation #50125185550, Engineering Backlog sync #50125184827, and static-asset policy validation in #50125184830.
- Failed: Content Processing Engine #50125184779 at `Validate Studies and navigation interoperability`; Agent PR evidence gate #50125238249 at `Require outcome, reuse and validation evidence`. Resolve root causes and rerun on the new exact head; do not waive these checks.
- Deployment workflow run #50125184830 had its deploy job skipped. No production deployment occurred from that PR run.
- Owner has configured both Production secrets. Do not request or expose their values. Live anonymous/owner/non-owner authorization checks remain a post-deploy acceptance gate.
