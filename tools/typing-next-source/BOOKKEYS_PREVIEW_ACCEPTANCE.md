# Bookkeys isolated preview acceptance

## Deployment boundary

The React/TypeScript Bookkeys migration is served only by the dedicated
`limitless-bookkeys-preview` Cloudflare Worker. Its `workers_dev` endpoint is
`https://limitless-bookkeys-preview.beyondthelimits.workers.dev`, and the
reader is mounted at `/tools/typing-next-preview/`.

The production reader remains the preserved standalone
`tools/typing/bookkeys-legacy.html` implementation. This preview workflow does
not deploy or route production traffic, change the production iframe, or modify
learner data. Compiler and CP workspaces are outside this migration scope.

## Verified deployment checkpoint

On 24 December 2026, preview workflow run
[51420492913](https://github.com/guiltythreee/Limitless/actions/runs/51420492913)
completed successfully for commit
`3ed00335d703712ab73709877c6c683275a78029`.

The workflow log confirms:

- `npm ci --no-audit --no-fund` completed.
- Next.js static production build and TypeScript build checks completed.
- Static output was staged under `tools/typing-next-preview/`.
- Wrangler uploaded the preview assets and deployed the separate Worker.
- Cloudflare reported preview version
  `e33e4e97-a70a-4471-95e8-43b61b333833`.

Deployment success is not, by itself, browser acceptance.

## Automated deployed-preview browser gate

The dedicated preview workflow now runs the existing Playwright Bookkeys
regression suite against the deployed preview URL after deployment. It installs
Chromium, sets the preview origin and base path, and runs
`playwright.config.ts` against the remote Worker rather than the local static
server. This exercises the same reader workflows already covered by the suite,
including import, persistence, settings, backup/restore and responsive layout.

The post-deploy browser gate passed on the current acceptance branch head
`0b7eb735c0b161e710f0170f9ba3eb24ce3d2f4c` in workflow
[51421806859](https://github.com/guiltythreee/Limitless/actions/runs/51421806859).
The workflow built and staged the export under the preview base path, deployed
the separate Worker, installed Chromium, and completed the remote Playwright
acceptance step successfully.

The preview command excludes only the production-host iframe test because that
test targets the production hostname and is covered separately by the migration
workflow's production-path browser regression. The deployed preview run retains
the other Bookkeys browser regression tests.

## Release gates

- Keep PR #1392 draft until its exact-head validation and review are complete.
- Keep the React migration isolated; no production cutover or deployment.
- Do not change IndexedDB/localStorage contracts or migrate learner data as part
  of preview verification.
- Keep compiler and CP workspace implementation untouched.
- Treat physical-device, real IME and unusual-file behavior as unverified unless
  separately covered by reproducible automated tests or reported user evidence.