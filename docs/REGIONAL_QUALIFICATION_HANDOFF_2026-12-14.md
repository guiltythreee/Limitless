# Regional Qualification — human learning flow handoff

**Updated:** 2026-12-15  
**Main baseline:** `4556736383817d8738e14c28aab7c5eeb81dde54`  
**Active fix:** [PR #515](https://github.com/guiltythreee/Limitless/pull/515) · `fix/regional-subject-roadmap-deep-links-20261215`  
**Source:** `competition/`  
**Production target:** Cloudflare Worker

## Purpose

Make the Regional Qualification workspace easier for a person to study from. The learner should see one main subject focus, a short set of actions, and a clear next step. The full syllabus, secondary review, analytics, resources and assessment history remain available without competing for attention. The default Learning path should not expose the entire 16-week topic map as another parallel task list; the full map is opened only when the learner chooses to plan ahead.

## Existing architecture retained

- `competition/competition.js` remains the owner of the 16-week topic curriculum, daily task strings, mastery state, problem log, revision state, mock history and readiness calculations.
- `competition/competition-ui.js` remains the owner of screen grouping and presentation adjustments.
- `competition/index.html` remains the page shell and navigation.
- `competition/competition-dashboard.css` remains the existing dashboard skin.
- `competition/readiness-baseline.mjs` remains the source of the task-coverage/mastery/mock calculation. No new scoring model or progress store was introduced.

Merged PR [#435](https://github.com/guiltythreee/Limitless/pull/435) added a separate ICPC Regional Qualification team workspace under `codeforces-red/`. It is distinct from this five-subject individual preparation experience in `competition/`. The two intentionally share the existing `limitless.competition.regional-qualification.v1` root record: ICPC team checks live in the nested `icpcTeam` subrecord. Main-branch Competition defaults and hydration normalize that subrecord, the individual Competition page rereads and merges the latest `icpcTeam` subrecord before persisting its own changes, and backup restoration preserves it when importing older backups that predate ICPC. Merged PR [#444](https://github.com/guiltythreee/Limitless/pull/444) also makes ICPC-side edits merge into the latest root record so a stale ICPC tab cannot replace the individual plan. This redesign retains those protections; it does not introduce another progress key or alter Road to Red, the Learning Centre or account/contest records.

## Learner-facing changes

1. Sidebar reduced to Start, Learning path, Practice & review, Resources and Settings.
2. Overview now leads with the selected next session. Subject mastery and progress definitions are progressively disclosed.
3. Daily sessions have one explicit main subject. Secondary subject tasks and their resource links remain available under Optional review.
4. The daily navigator jumps by week and moves between sessions; the 120-session state is still retained.
5. The weekly topic map is presented in a fixed Monday–Saturday sequence: Logical Reasoning, Combinatorics, Probability, Graph Theory, Dynamic Programming, then implementation support. Week/topic positions are unchanged.
6. Practice log, revision and mock-test screens are grouped under one navigation destination.
7. Existing direct URLs continue to resolve to the new parent screens.
8. The full weekly roadmap, phase analytics, course library and mastery filters sit behind one collapsed **Explore the full 16-week plan** disclosure. The default path presents the current session first; the roadmap remains available on demand. Direct #roadmap and subject-specific roadmap links automatically open the disclosure. This is merged in [PR #448](https://github.com/guiltythreee/Limitless/pull/448), merge commit `06d95d45115d5483a85d6392aa373643065a4541`.

## Data preservation contract

- Keep `STORAGE_KEY`, the nested `icpcTeam` subrecord, merge-latest behavior on both individual and ICPC writes, and the persisted `selectedDay`, `dayChecks`, mastery, week/resource/revision checks, mocks, and problem-log fields unchanged.
- Daily task text and ordering are unchanged.
- Daily task checkboxes keep their existing `wN-exec2-day-index` keys (and the existing Week 16 extra-session key convention).
- Week order, topic order, topic IDs and `topicKey(wi, ti)` identity are unchanged. The roadmap only changes display order to the existing logical sequence; mastery lookup continues to use the original topic index.
- No localStorage, account, Supabase, rating, submission, backup or Cloud sync data migration is included. The merged ICPC `icpcTeam` subrecord and legacy-backup preservation remain intact.


## Subject-specific roadmap navigation (#434)

The five subject cards intentionally share one 16-week Regional Qualification roadmap. They select subject filters within that roadmap; they are not separate pages and do not redirect to Competitive Programming.

- Subject URLs use `#roadmap?subject=<id>` with the existing filter IDs: `logic`, `combinatorics`, `probability`, `graphs`, and `dp`.
- Direct navigation and refresh restore the filter and open the shared roadmap disclosure.
- Changing the filter creates browser-history entries. Back/Forward and hash navigation restore the selected subject. The Learning path sidebar link preserves the filtered or all-subject roadmap URL while its disclosure is open.
- Returning to the ordinary Learning path resets the filter to all subjects and restores the collapsed roadmap default.
- Legacy `#roadmap` continues to show the unfiltered syllabus. Unknown or missing IDs show a selection message rather than silently choosing a subject.
- The filter status is announced accessibly. No curriculum content, topic IDs, localStorage keys, progress fields, or CP/ICPC routes changed.

Implementation and executable navigation regression coverage are in [PR #515](https://github.com/guiltythreee/Limitless/pull/515), branch `fix/regional-subject-roadmap-deep-links-20261215`. Exact-head checks on code revision `86c24bd5` passed: P6 [#49536433085](https://github.com/guiltythreee/Limitless/actions/runs/49536433085), Site navigation [#49536433030](https://github.com/guiltythreee/Limitless/actions/runs/49536433030), Content Processing Engine [#49536433437](https://github.com/guiltythreee/Limitless/actions/runs/49536433437), and Agent PR evidence [#49536433069](https://github.com/guiltythreee/Limitless/actions/runs/49536433069). PR #515 merged as `2db52600e05a3ca499ef24c871f05435afb3e807`. The initial Cloudflare run was blocked by a stale Metallurgy export; the separate generated-export PR #518 was refreshed and merged as `1ff644c483bd86325b69056b01a65549e404d407`. Cloudflare deployment [#49537557032](https://github.com/guiltythreee/Limitless/actions/runs/49537557032) then passed: five-export freshness, Bookkeys build/staging, content registry/routes, Studies/navigation interoperability, search-index compatibility, Worker/static-asset deployment, deployed Bookkeys route checks, production iframe rendering, and production search-index verification. Issue #434 is closed. The deployment workflow does not separately exercise the Competition subject-card click path; its route-state behavior is covered by the P6 runtime regression tests.


## Validation

- PR [#437](https://github.com/guiltythreee/Limitless/pull/437) merged on 2026-12-14 as `a8611cc5eaf81ef9cd50199031b54e77932fca24`. Its Cloudflare production deployment completed successfully in run [#49366138737](https://github.com/guiltythreee/Limitless/actions/runs/49366138737).
- Follow-up [PR #448](https://github.com/guiltythreee/Limitless/pull/448) keeps the weekly map behind an optional disclosure and adds UI contract assertions for the collapsed default, retained map content and legacy deep links.
- Static contract assertions are maintained in `competition/today-plan-ui.test.mjs`. The follow-up focus-first change extends them to assert that the 16-week roadmap is inside one closed-by-default disclosure and that legacy direct links still open it.
- The P6 workflow runs `competition/today-plan-ui.test.mjs` and `competition/competition-backup.test.mjs`, alongside shared Probability/Metallurgy contracts and builds. Exact-head PR #515 run [#49535758301](https://github.com/guiltythreee/Limitless/actions/runs/49535758301) passed; it exercised the subject route runtime tests as well as the existing focus-flow, stale-tab ICPC preservation and legacy ICPC-backup checks.
- The owner manually verified the updated Regional Qualification visuals on 2026-12-15. Treat visual acceptance as complete; no additional visual change is queued from this pass.
- The final Cloudflare deployment after PR #448 and the five generated-export refreshes passed in [run #49471276142, attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49471276142) on `fd9c12f8`. The five-export freshness gate, Bookkeys build/staging, content registry/routes, Studies/navigation interoperability, search compatibility, Worker/static-asset deployment, deployed asset verification, production Bookkeys iframe smoke and production search-index verification all passed. Attempt 1 had a transient Bookkeys iframe `.bk-shell` timeout; retrying only the failed deploy job succeeded without application-source or learner-data changes.

## Resume

1. The focus-first UI change is merged and its focused UI/progress contract, P6, Content Processing Engine, Agent evidence and site-navigation checks passed on the exact PR head.
2. The owner manually accepted the visuals on 2026-12-15; the final Cloudflare production deployment and full release verification passed in run [#49471276142](https://github.com/guiltythreee/Limitless/actions/runs/49471276142), attempt 2.
3. No further presentation work is required from this pass. Keep the existing 16-week topic curriculum and its stable IDs/progress contract intact. Any deeper prerequisite-based re-sequencing should be a separate content audit and implementation.
