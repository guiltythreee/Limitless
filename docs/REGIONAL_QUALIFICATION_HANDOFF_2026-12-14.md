# Regional Qualification — human learning flow handoff

**Updated:** 2026-12-14  
**Main baseline:** `2eaaeef22cfb8df79b126f37de1d7adb87452c2f`  
**Source:** `competition/`  
**Production target:** Cloudflare Worker

## Purpose

Make the Regional Qualification workspace easier for a person to study from. The learner should see one main subject focus, a short set of actions, and a clear next step. The full syllabus, secondary review, analytics, resources and assessment history remain available without competing for attention.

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

## Data preservation contract

- Keep `STORAGE_KEY`, the nested `icpcTeam` subrecord, merge-latest behavior on both individual and ICPC writes, and the persisted `selectedDay`, `dayChecks`, mastery, week/resource/revision checks, mocks, and problem-log fields unchanged.
- Daily task text and ordering are unchanged.
- Daily task checkboxes keep their existing `wN-exec2-day-index` keys (and the existing Week 16 extra-session key convention).
- Week order, topic order, topic IDs and `topicKey(wi, ti)` identity are unchanged. The roadmap only changes display order to the existing logical sequence; mastery lookup continues to use the original topic index.
- No localStorage, account, Supabase, rating, submission, backup or Cloud sync data migration is included. The merged ICPC `icpcTeam` subrecord and legacy-backup preservation remain intact.

## Validation

- Static contract assertions are in `competition/today-plan-ui.test.mjs`.
- The P6 workflow runs `competition/today-plan-ui.test.mjs` and `competition/competition-backup.test.mjs`, alongside shared Probability/Metallurgy contracts and builds. The tests cover focus flow, stale-tab ICPC subrecord preservation and legacy ICPC-backup preservation.
- Run content-engine validation and inspect exact-head checks before merge.
- Direct visual acceptance of the first-use path on desktop and mobile, both themes, remains required before claiming production UX completion.
- No Cloudflare deployment is claimed by this handoff.

## Resume

1. Validate the final PR head and inspect the exact diff.
2. Fix any focused test or UI-contract failure; do not change progress keys to simplify the test.
3. Review the screen grouping, focus card, one-subject daily session, optional review and sequential weekly roadmap on desktop/mobile and dark/light themes.
4. After checks pass, merge using the repository's existing PR flow and verify the Cloudflare route `/competition/`.
