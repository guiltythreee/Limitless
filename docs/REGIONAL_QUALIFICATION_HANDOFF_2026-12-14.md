# Regional Qualification — human learning flow handoff

**Updated:** 2026-12-14  
**Main baseline:** `9159757a5e0cac5325fe6942cfa35736ca7bbf18`  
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

The separate open ICPC pathway in `codeforces-red/` (PR #435 at the time of this handoff) is a different workspace. This change touches only `competition/` and does not change Road to Red, the Learning Centre or the separate ICPC progress key.

## Learner-facing changes

1. Sidebar reduced to Start, Learning path, Practice & review, Resources and Settings.
2. Overview now leads with the selected next session. Subject mastery and progress definitions are progressively disclosed.
3. Daily sessions have one explicit main subject. Secondary subject tasks and their resource links remain available under Optional review.
4. The daily navigator jumps by week and moves between sessions; the 120-session state is still retained.
5. The weekly topic map is presented in a fixed Monday–Saturday sequence: Logical Reasoning, Combinatorics, Probability, Graph Theory, Dynamic Programming, then implementation support. Week/topic positions are unchanged.
6. Practice log, revision and mock-test screens are grouped under one navigation destination.
7. Existing direct URLs continue to resolve to the new parent screens.

## Data preservation contract

- Keep `STORAGE_KEY` and the persisted `selectedDay`, `dayChecks`, mastery, week/resource/revision checks, mocks, and problem-log fields unchanged.
- Daily task text and ordering are unchanged.
- Daily task checkboxes keep their existing `wN-exec2-day-index` keys (and the existing Week 16 extra-session key convention).
- Week order, topic order, topic IDs and `topicKey(wi, ti)` identity are unchanged. The roadmap only changes display order to the existing logical sequence; mastery lookup continues to use the original topic index.
- No localStorage, account, Supabase, rating, submission, backup or Cloud sync data migration is included.

## Validation

- Static contract assertions are in `competition/today-plan-ui.test.mjs`.
- The P6 workflow should run because `competition/index.html`, `competition/competition.js`, the dashboard stylesheet and the test are in its path filters. It also runs shared Probability/Metallurgy contracts and builds, so unrelated existing failures must be distinguished from this change.
- Run content-engine validation and inspect exact-head checks before merge.
- Direct visual acceptance of the first-use path on desktop and mobile, both themes, remains required before claiming production UX completion.
- No Cloudflare deployment is claimed by this handoff.

## Resume

1. Validate the final PR head and inspect the exact diff.
2. Fix any focused test or UI-contract failure; do not change progress keys to simplify the test.
3. Review the screen grouping, focus card, one-subject daily session, optional review and sequential weekly roadmap on desktop/mobile and dark/light themes.
4. After checks pass, merge using the repository's existing PR flow and verify the Cloudflare route `/competition/`.
