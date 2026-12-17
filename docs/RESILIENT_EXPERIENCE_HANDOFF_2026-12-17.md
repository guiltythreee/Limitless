# Resilient Experience System — handoff (17 December 2026)

## Outcome
Make Limitless understandable and usable during slow, partial, failed or interrupted network activity, while preserving the current Cloudflare + Supabase architecture, route ownership and learner-data boundaries.

Tracking issue: https://github.com/guiltythreee/Limitless/issues/699

## Current baseline
- Main at project resumption: `9a10860d7aee1102910a21494bcccd4863425f14`.
- Feature branch: `fix/metallurgy-resilient-course-loaders`.
- Implementation PR: [#711](https://github.com/guiltythreee/Limitless/pull/711); current PR base at creation: `0011fddaeb46533a8623d0252f96249fe7023723`.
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
