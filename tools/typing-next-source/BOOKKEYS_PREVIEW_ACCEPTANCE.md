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

The last completed preview deployment before the current Worker-version UUID
hardening was PR #1392 head
`5af3e4db98b12609629604d11bb8dbe925ac469a`, which passed
[run 51426257397](https://github.com/guiltythreee/Limitless/actions/runs/51426257397).
That workflow built and staged the static export under the preview base path,
deployed the separate Worker, installed Chromium, and completed remote
Playwright acceptance successfully.

The mainline synchronization merge commit
`0273388c7e7f3f8b0bb40aede9c7f9e7419cd744` brings in the latest Bookkeys persistence and source-backup hardening alongside the exact-Worker-version UUID validation already on the PR branch. Subsequent documentation-only commits have refreshed this acceptance record. The latest exact-head Bookkeys migration [run 51431982008](https://github.com/guiltythreee/Limitless/actions/runs/51431982008) and regression [run 51431981921](https://github.com/guiltythreee/Limitless/actions/runs/51431981921) are pending runner execution. The latest preview attempt [run 51431247299](https://github.com/guiltythreee/Limitless/actions/runs/51431247299) is also pending; the previous successful remote acceptance remains evidence only for the earlier head.

The deployed preview is available at
https://limitless-bookkeys-preview.beyondthelimits.workers.dev/tools/typing-next-preview/.

## Automated deployed-preview browser gate

The dedicated preview workflow runs the existing Playwright Bookkeys
regression suite against the deployed preview URL after deployment. It installs
Chromium, sets the preview origin and base path, and runs
`playwright.config.ts` against the remote Worker rather than the local static
server. This exercises the reader workflows covered by the suite, including
import, persistence, settings, backup/restore and responsive layout.

The preview command excludes only the production-host iframe test because that
test targets the production hostname and is covered separately by the migration
workflow's production-path browser regression. The deployed preview run retains
the other Bookkeys browser regression tests.

The current PR head also passed:
- **Bookkeys TypeScript Migration** [run 51423726097](https://github.com/guiltythreee/Limitless/actions/runs/51423726097).
- **Bookkeys Regression Tests** [run 51423725699](https://github.com/guiltythreee/Limitless/actions/runs/51423725699).

## Release gates

- Keep PR #1392 draft until review and applicable repository-wide required checks are complete.
- Keep the React migration isolated; no production cutover or deployment.
- Do not change IndexedDB/localStorage contracts or migrate learner data as part
  of preview verification.
- Keep compiler and CP workspace implementation untouched.
- Treat physical-device, real IME and unusual-file behavior as unverified unless
  separately covered by reproducible automated tests or reported user evidence.
