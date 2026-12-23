# Limitless Development Dashboard — implementation handoff

Date: 18 December 2026  
Repository: `guiltythreee/Limitless`  
Issue: [#721](https://github.com/guiltythreee/Limitless/issues/721)  
Original owner-only dashboard PR: [#767](https://github.com/guiltythreee/Limitless/pull/767)  
Product-overview PR: [#791](https://github.com/guiltythreee/Limitless/pull/791)  
Expandable curriculum explorer PR: [#802](https://github.com/guiltythreee/Limitless/pull/802)  
Probability export freshness PR: [#793](https://github.com/guiltythreee/Limitless/pull/793)  
Production deployment: [#50322474974](https://github.com/guiltythreee/Limitless/actions/runs/50322474974)

## User outcome

The owner opens `/internal/dev-dashboard/` and first sees the state of Limitless as a product: course content inventory/readiness, separate learning tracks, planned subjects, integration health and production subsystem evidence. GitHub issues, PRs, exact-head checks, recent merges and deployments remain below as engineering activity.

## Product data sources

- **Registered disciplines:** `shared/studies/registrations.ts` via generated `studies-catalog.js`.
- **Academic placement/readiness:** `shared/studies/academic-taxonomy.json`; this remains the single taxonomy source of truth.
- **Separate learning tracks:** `LIMITLESS_STUDY_PROGRESS_TRACKERS` in the generated Studies catalogue. Competitive Programming Learning Centre currently exposes 30 modules and three checkpoints.
- **Planned subjects:** taxonomy subject nodes marked planned and not yet represented by a registered course owner.
- **Integrations:** `tooling/integrations/registry.json` with component versions, execution modes, integration points, owner paths, contract tests, security boundaries and human acceptance gates.
- **Integration health:** latest main-branch `open-source-tooling.yml` run and its jobs. The Worker mapping is contract-tested against `tooling/integrations/write_health_report.py`; weekly/monthly schedule handling respects skipped versus executed scan jobs.
- **Production systems:** latest deployment workflow job steps for Cloudflare, Bookkeys, Maths Trainer, Studies/content registry, site search and open-source tool routes.
- **Engineering activity:** GitHub issues, PRs, exact-head check summaries, recent merges and deployment runs.

## Progress semantics and limitations

- All 11 registered Studies disciplines are displayed.
- The taxonomy tree renders all currently declared academic branches and subjects. It does not invent lesson/section children absent from a discipline-owned registration; deeper topic/lesson coverage maps remain part of issue #535.
- Only 3/11 currently expose a canonical shared lesson completion denominator. Other course cards show taxonomy readiness and registered course structure, and explicitly say when a comparable lesson denominator is not exposed.
- CP Learning Centre is shown as a separate learning track, not misclassified as an academic discipline.
- Planned taxonomy subjects are shown separately from active registrations.
- Readiness labels are not completion percentages, academic certification or learner mastery.
- Production integration statuses are evidence from the latest CI/deployment runs, not continuous uptime monitoring.
- The next curriculum-data milestone is issue [#535](https://github.com/guiltythreee/Limitless/issues/535): source-owned scope maps, coverage ledgers and evidence for each discipline. Do not create a parallel curriculum registry or manually maintained dashboard database.

## Security and privacy boundary

The static shell is unlisted from learner navigation and noindex, but is not treated as a security boundary. Every summary request uses the existing Supabase bearer session; the Worker validates it through Supabase Auth `/auth/v1/user` and compares the returned immutable user UUID with `DASHBOARD_OWNER_USER_ID`. Missing/invalid sessions return 401; authenticated non-owners return 403.

The browser receives no GitHub token, owner UUID, service-role key or Worker secret. GitHub Actions/issues/PR reads use the existing repository-scoped `GITHUB_READ_TOKEN`. Public repository file contents and public check-runs are fetched anonymously, so no Contents permission was added. The API is same-origin, GET-only and `private, no-store`.

The dashboard does not read learner progress, Supabase user-progress rows, Bookkeys uploads/local files, private account data or secrets. It has no write, merge, branch, issue mutation or deployment controls.

## Implementation

- `worker.js`: owner identity verification, bounded read-only GitHub projection, expandable taxonomy/course-tree projection, integration health, deployment subsystem evidence, partial-source handling and synthetic cache keys.
- `internal/dev-dashboard/`: responsive product-first UI, expandable taxonomy/course tree, global expand/collapse controls, learning-track cards, integration details, platform-system evidence, engineering activity and auth/denial states.
- `scripts/test-dev-dashboard-worker.mjs`: auth, read-only methods, public/privileged GitHub request boundaries, bounded pagination, partial failures, cache isolation, integration schedule semantics and course/platform projections.
- `scripts/test-dev-dashboard-ui-contract.mjs`: credential absence, no learner-data access, read-only behavior, source mapping parity and layout/accessibility contracts.
- `scripts/test-dev-dashboard-browser.mjs`: owner/signed-out/non-owner, empty/partial, course and CP track rendering, integration/platform cards, mobile layout and keyboard interaction.
- Existing site navigation and static-asset production verifiers continue to own route exclusion and anonymous API denial.

## Validation and deployment

- PR #791 merged as `fc4765b015c7398638a7bed0bcdc00ab9418a040`.
- Dashboard exact-head Worker/UI/Playwright run [#50315670543](https://github.com/guiltythreee/Limitless/actions/runs/50315670543): passed.
- Content Processing Engine [#50315670512](https://github.com/guiltythreee/Limitless/actions/runs/50315670512): passed.
- Corrected Agent PR evidence [#50315913862](https://github.com/guiltythreee/Limitless/actions/runs/50315913862): passed.
- Probability source/export build [#50315825805](https://github.com/guiltythreee/Limitless/actions/runs/50315825805): passed; PR #793 refreshed the generated Probability directory and `.source-commit` marker.
- PR #793 merged as `d6bf928163b8209254673e14372fc5625d0cac38`.
- Original product-overview deployment [#50316715961](https://github.com/guiltythreee/Limitless/actions/runs/50316715961): success.
- Expandable curriculum explorer deployment [#50322474974](https://github.com/guiltythreee/Limitless/actions/runs/50322474974): success; deployed Worker version `c653c334-ca47-4f58-9bc8-c97e0fc20e73`.
- Dashboard Worker/UI/Playwright suite [#50322946974](https://github.com/guiltythreee/Limitless/actions/runs/50322946974): passed on the test-only correction branch; PR #803 carries the passing test correction to main.
- All five academic export freshness checks passed. Production smoke checks passed for the dashboard route, anonymous API denial, private/no-store headers, POST rejection, excluded source/build paths, Bookkeys routes and iframe, Maths Trainer persistence/mobile flow, open-source tool routes and production search.

## Backups

- `backup/dev-dashboard-product-overview-20261218` — product-first dashboard merge `fc4765b015c7398638a7bed0bcdc00ab9418a040`.
- `backup/dev-dashboard-expandable-curriculum-20261218` — expandable curriculum explorer deployment `b0770fa782f40310346eaa17b62f2e29f7e1c30b`.
- `backup/probability-static-export-20261218` — fresh Probability export merge `d6bf928163b8209254673e14372fc5625d0cac38`.
- Earlier v1 dashboard reconciliation backup remains `backup/dev-dashboard-pr767-before-reconcile-20261218`.

## Remaining acceptance

The owner previously opened the original dashboard successfully. Refresh the existing bookmark at `/internal/dev-dashboard/` while signed into the intended Limitless account and confirm the product-progress overview is visible. Do not request or share secret values. Live non-owner production 403 remains covered by the Worker/browser tests; no second account is needed for this acceptance step.
