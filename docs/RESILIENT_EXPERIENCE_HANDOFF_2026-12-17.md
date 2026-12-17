# Resilient Experience System — handoff (17 December 2026)

## Outcome
Make Limitless understandable and usable during slow, partial, failed or interrupted network activity, while preserving the current Cloudflare + Supabase architecture, route ownership and learner-data boundaries.

Tracking issue: https://github.com/guiltythreee/Limitless/issues/699

## Current baseline
- Main at project resumption: `9a10860d7aee1102910a21494bcccd4863425f14`.
- Feature branch: `fix/metallurgy-resilient-course-loaders`.
- Implementation PR: [#711](https://github.com/guiltythreee/Limitless/pull/711); current PR head after audit documentation: `01ee768c0399cd210cbab47b25a2771089a06257`.
- Current main observed after audit: `a9fa4e58779aba620b48dc309e0ca5ff56fdf854`; the PR branch is six commits behind and has not been synchronized. No workflow runs were returned for the latest docs-synchronized PR head, so earlier passes are historical, not exact-head validation.
- Initial exact-head Metallurgy regression run #50104954691 passed, including `npm run test:resilience`, content-panel tests, full source regression suite and static export. This run tested commit `3bd159cec26f54e6309c17e5d3da16173a22f61f`; rerun is required if the PR head changes.
- This branch contains a narrow Metallurgy pilot and this handoff/tracker update.
- No dependency, hosting, global cache, service-worker, storage schema or learner-data changes.

## Reuse decision
**Borrow.** Extend the existing course-owned loader and content-panel interfaces. Keep React hooks and current fetch/cache ownership. No new framework or query library. Preserve existing course IDs, progress keys, static-export flow and UI design.

## Confirmed defects and implementation
1. `metallurgy-source/app/platform/useCourseLessons.ts`: previously latched `started.current` before the first request and offered no retry after rejection. It now retries via an attempt state and returns `retry()`; request cleanup still prevents a stale completion from updating state after unmount/disable.
2. `metallurgy-source/app/courses/ContentPanels.tsx`: Theory, Formula Sheet and Worked Examples now render a retry action for a real load error. Empty-content states remain distinct from request failures.
3. `metallurgy-source/app/mt201/types.ts` and `app/mt202/types.ts`: rejected chapter-fetch promises are evicted from their module cache, allowing a later request to retry. Successful promises remain cached.
4. `metallurgy-source/app/mt203/types.ts`: rejected code-split topic-import promises are evicted from the topic cache for the same recovery property.
5. MT200 practice, MT201, MT202 and MT203 pass the retry callback to the shared content panels.
6. Added `scripts/test-course-loading-resilience.mjs`, registered as `npm run test:resilience`, and added it to `.github/workflows/test-metallurgy.yml`. Extended the content-panel render test to assert the retry callback is exposed.

## Validation status
- Regression tests authored for failed-then-successful lesson loading and failed-then-successful MT201/MT202 chapter fetches.
- Content-panel real-React-render test extended for retry interaction.
- Exact-head Metallurgy regression run #50104954691: passed on `3bd159cec26f54e6309c17e5d3da16173a22f61f`, including the new failed-then-successful tests and the production static-export build. Other cross-repository checks also passed on that head. The Agent PR evidence gate initially failed because the validation evidence appeared only in a checked list item; its parser strips checked items before evaluating prose. The PR body now includes a standalone validation-evidence paragraph, and the gate must be rerun on the synchronized head.
- Production deployment: not attempted; no export/runtime deployment expected until merge and the standard publisher workflow.

## Important scope distinction
The route/data/failure matrix is not complete. This pilot does not establish site-wide offline behaviour or justify a global cache/service worker. Existing issue #697 remains owner of storage durability, migrations and downloadable offline packages.

## Next actions
1. Validate the new regression test and complete Metallurgy CI on the exact PR head; fix any failures.
2. Review the full diff and merge only when checks are green.
3. Finish route-by-route inventory for hub, Probability, Linear Algebra, Statistics, Logical Reasoning, Metallurgy, Competition, Bookkeys, Maths Trainer and Quant Trading.
4. Classify data ownership and cache safety before proposing shared resilience contracts.
5. Add deterministic slow/failure/offline/reconnect/stale-response browser tests using existing Playwright tooling.


## Route audit update — 17 December 2026

The source-level route/data-class matrix is now published at `docs/RESILIENT_EXPERIENCE_AUDIT_MATRIX_2026-12-17.md`. It covers all ten requested surfaces: main hub, Probability, Linear Algebra, Statistics, Logical Reasoning, Metallurgy, Competition, Bookkeys, Maths Trainer and Quant Trading. Audit source baseline was main `d2cf37d18edbd9efc81e14b56a892437093d2f61`.

### Findings that change the next step

- **Metallurgy retry gap remains:** `course-lessons.ts` catches individual lesson fetch errors as `null` and example fetch errors as `[]`. A failed request can therefore resolve as partial/empty content, so `useCourseLessons` may never receive an error and its new retry UI may not appear. The current PR #711 hook test does not prove recovery through this real loader path. Add a failed-file then successful-file integration test before considering the pilot complete.
- MT200 paper question/solution fetch shows an error but does not expose a retry action. Its weak/mastery paper-count fetch maps failures to zero.
- Probability Book 01/02 show chapter errors without a direct retry action; Book 01 loads question and solution files as one all-or-nothing pair.
- Main hub's optional Learning Pulse import failure is swallowed without clearing the initial loading placeholder.
- Competition already has useful endpoint timeouts, partial failure and retry guidance; preserve these patterns.
- Bookkeys is deliberately local-first and remains useful offline after its app assets are loaded. Do not add a global service worker or broad cache policy to solve a different problem.
- Linear Algebra and Logical Reasoning course content are bundled in the static build; Statistics is a static module registry. Their first risks are delayed/failed app scripts/chunks and local-storage persistence visibility, not course API retry.
- Maths Trainer core exercises are local and use explicit export/import. Its storage adapter suppresses browser-storage errors, which can conceal a failure to persist. Quant Trading bundles its content and surfaces career-progress sync states, but has no common offline/reconnect controller.

### Scope and evidence limits

- This was a source inspection, not a browser throttling/offline test. No app code, hosting config, cache policy, learner data or production deployment was changed by the audit.
- PR #711 remains separate implementation work and was three commits behind the inspected main baseline. Synchronize and rerun exact-head CI before merge.
- No evidence currently justifies a global query cache, service worker, framework migration or whole-site template.

### Next actions

1. Reproduce the real Metallurgy individual-file failure through `loadCourseLessons`; define whether a failed optional example file should preserve valid lesson content while surfacing a partial warning, and whether a required lesson file failure should trigger retry.
2. Add direct retry + failed-then-successful tests to Probability Book 01/02 and MT200 paper loading.
3. Ensure Learning Pulse's optional import failure replaces its stuck loading placeholder with an actionable error/retry state.
4. Add browser failure scenarios using existing Playwright infrastructure before proposing a shared state contract.


## Planned Development Dashboard

The project tracker now includes **Limitless Development Dashboard — project to-do**. This is a separate internal development-operations project: read-only GitHub-backed status, no duplicate source of truth, no required AI agent for routine use, no write/merge/deploy controls in the first release. The dashboard is intended to reduce the owner's manual status-check and review load; it is not part of the resilience runtime architecture.
