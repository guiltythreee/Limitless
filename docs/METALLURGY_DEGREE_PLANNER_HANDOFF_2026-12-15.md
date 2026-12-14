# Metallurgy Degree Planner — NITK CGPA handoff

**Updated:** 2026-12-15  
**Main source commit:** `bfecd7e7e13f7888152b6227aa7444eb38988082`  
**Static export commit:** `89bc83f2a03619d9900d00d5b07db7babfe75b09`  
**Production publication merge:** `575b0e0f84fac016177a77910b17afc9044a8706`  
**Cloudflare deployment:** [Run #49372983204](https://github.com/guiltythreee/Limitless/actions/runs/49372983204) — successful on main `07a6ab46cd2d0e70703055ec709c0271557ba934`  
**Source PR:** [#447](https://github.com/guiltythreee/Limitless/pull/447)  
**Export PR:** [#449](https://github.com/guiltythreee/Limitless/pull/449)  
**Production route:** `/metallurgy/degree-planner/`  
**Production target:** Cloudflare Worker

## User outcome

A learner can plan the remaining NITK Metallurgical and Materials Engineering degree from Semester 4 onwards, estimate SGPA/CGPA outcomes, see the grade-point average required for a chosen target, and allocate a fixed weekly study budget across current courses.

First-use path: Metallurgy → Degree planner → enter current CGPA and its credit denominator from IRIS → choose the courses actually registered for Semester 4 → enter expected numeric grade points and course difficulty/confidence → review the required average, provisional CGPA and suggested weekly study allocation. Repeat for Semesters 5–8 as the actual course registrations become known.

## Learner acceptance checklist

- Open the planner from the Degree planner link on the Metallurgy programme sidebar, then reload the direct route `/metallurgy/degree-planner/`.
- Check the programme sidebar, course selector, grade-point inputs, semester tabs and summary metrics at desktop and phone widths.
- Toggle dark/light themes and confirm all controls remain readable.
- Enter a small test plan, reload, and confirm the planner state persists; do not clear or modify the existing MT200–MT203 learning records.
- For real-account acceptance, sign in to account A, create a plan, wait for sync completion, sign out, sign in to account B on another device, and confirm the new key is isolated to the correct account. Use test data only and do not reset existing learner records.

The section is part of the existing Metallurgy application, not an independent Studies discipline. It is linked from the semester landing-page sidebar and the Metallurgy local navigation.

## Source ownership and files

- `metallurgy-source/app/degree-planner/catalog.ts`: canonical programme course catalogue transcribed from the supplied one-page NITK curriculum PDF.
- `metallurgy-source/app/degree-planner/model.ts`: input sanitisation, credit-weighted SGPA/CGPA projection, required-average and repeat-credit calculations, plus weekly allocation.
- `metallurgy-source/app/degree-planner/page.tsx`: learner-facing degree planner.
- `metallurgy-source/app/degree-planner/degree-planner.css`: page presentation using the existing Metallurgy blue engineering theme.
- `metallurgy-source/app/page.tsx`: adds the Degree planner entry to the existing semester sidebar.
- `metallurgy-source/app/layout.tsx`: loads the route stylesheet.
- `metallurgy-source/scripts/test-degree-planner.mjs`: catalogue, calculation, data and sync-contract tests.
- `supabase/cloud-sync.js`: adds the explicit `mm-degree-planner-v1` allowlist key.
- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md`: documents ownership and payload semantics.

The generated Cloudflare export lives in `metallurgy/`; do not edit generated HTML or chunks directly. Rebuild through `.github/workflows/test-metallurgy.yml`.

## Curriculum transcription

The catalogue contains **78 entries** in the categories and counts below. Credit values are the final values printed in the curriculum's course-credit notation.

| Category | Course rows |
| --- | ---: |
| Basic Science Core | 6 |
| Engineering Science Core | 9 |
| Humanities and Social Science Core | 3 |
| Programme Core | 25 |
| Programme Specific Elective | 21 |
| Project (Major Project / MP) | 2 |
| Mandatory Learning Course | 6 |
| Minor Course | 6 |
| **Total** | **78** |

MT493 (Cornerstone/Capstone Project) is listed in the PDF under Programme Specific Electives and is retained in that catalogue category. MT442 and MT492 are the two rows under Project (MP). Honors requirements are recorded as a note: at least 15 additional credits across at least five postgraduate courses, with courses offered as decided by DUGC.

## Calculation model

Let (C_0) be the user's current CGPA credit denominator, (G_0) the current CGPA, and (P_0=C_0G_0) the starting grade-point total.

- Semester SGPA is the credit-weighted average of numeric grade points assigned to GPA-counted courses in that semester.
- Provisional CGPA includes only future courses with assigned numeric grade points: ((P_0 + sum c_i g_i + Delta P_{repeat})/(C_0+sum c_i)).
- Required future average for target (T) is ((T(C_0+C_{new})-P_0-Delta P_{repeat})/C_{new}), where (C_{new}) includes planned new GPA-counted credits, not repeat credits already in (C_0).
- For an explicitly marked repeated course, the optional repeat adjustment is (c(g_{new}-g_{old})). The repeated course's credits are not added again to the denominator.
- Weekly allocation weights each course by (credits 	imes difficulty 	imes (6-confidence)), then splits the chosen weekly hours proportionally and rounds allocations to 0.1 h.

## Academic assumptions and safeguards

- The supplied PDF lists course names and credits, but does not assign them to Semesters 4–8. The planner deliberately requires the learner to add only courses present in their actual semester registration; it must not invent semester placement.
- Grade points are entered as numeric values from 0 to 10. No letter-grade mapping or raw-marks conversion is assumed.
- The current CGPA and denominator must be copied from the learner's IRIS/official record.
- Mandatory Learning Courses start with GPA inclusion unconfirmed. The learner must check their transcript and applicable admission-batch regulations before counting them.
- The repeat-course option models a replacement-style grade-point delta only when the learner explicitly confirms the course is already in the starting CGPA denominator and enters its prior grade point. This is a planning option, not a statement of NITK repeat policy; verify the applicable batch regulation.
- Only one planned row per course code is permitted across Semesters 4–8 to prevent accidental duplicate credit counting.
- The default study budget is 24 h/week and is editable. The allocation formula is a prioritisation heuristic based on credits, perceived difficulty and confidence, not a grade predictor.
- The CGPA plan is stored separately from Metallurgy learning attempts. Existing course progress, answers, bookmarks, drafts, exams and reward records are untouched.

## Persistence

New key: `mm-degree-planner-v1`.

- Browser-local first; the key is included in the existing account-scoped Supabase cloud-sync allowlist.
- No schema migration or changes to existing Metallurgy course keys.
- Automated coverage verifies the allowlist and registry entry. A real authenticated account A → sign-out → account B / second-device acceptance flow has not been performed for this new key; do not claim that live-account acceptance has been completed.

## Validation and publication status

- [x] Degree-planner tests cover all 78 catalogue rows/category counts, grade-point range and fractional input, weighted SGPA, projected CGPA, required-average math, zero-point grades, repeat delta, MLC inclusion, sanitisation, weekly allocation and sync registration.
- [x] Exact-head source regression, TypeScript and production static-export build passed in [run #49371311448](https://github.com/guiltythreee/Limitless/actions/runs/49371311448).
- [x] Source PR #447 merged as `bfecd7e7e13f7888152b6227aa7444eb38988082`.
- [x] Export PR #449 merged as `575b0e0f84fac016177a77910b17afc9044a8706`; the generated route and home-page link were inspected in the export branch before merge.
- [x] Probability export PR #451 and Logical Reasoning export PR #452 merged to refresh other generated assets that initially blocked the global deployment gate.
- [x] Cloudflare deployment [run #49372983204](https://github.com/guiltythreee/Limitless/actions/runs/49372983204) completed successfully. The five-export freshness gate, Bookkeys production build/staging, content registry and route validation, Studies/navigation checks, search compatibility, Worker/static-asset deployment, deployed asset checks, Bookkeys iframe smoke and production search-index verification all passed.
- [ ] Direct visual acceptance of the Degree Planner route on desktop/mobile and dark/light themes remains outstanding.
- [ ] Complete authenticated real-account sync acceptance for the new planner key.

Earlier deployment attempts [#49371311455](https://github.com/guiltythreee/Limitless/actions/runs/49371311455) and [#49372051247](https://github.com/guiltythreee/Limitless/actions/runs/49372051247) stopped before deployment because the Probability export was stale. This was resolved by merging generated-export PRs #451 and #452. The successful production deployment is [run #49372983204](https://github.com/guiltythreee/Limitless/actions/runs/49372983204) on main `07a6ab46cd2d0e70703055ec709c0271557ba934`.

## Resume checklist

1. Read this handoff and verify current `main` and `metallurgy/.source-commit`.
2. The five-export freshness gate and Cloudflare deployment have passed in run #49372983204. Rerun only if source or generated assets change.
3. Complete direct visual acceptance at `https://limitless.beyondthelimits.workers.dev/metallurgy/degree-planner/` on desktop/mobile and dark/light themes, including the landing-page sidebar link.
4. Verify plan persistence across reload, then perform authenticated account A → sign out → account B / second-device sync for `mm-degree-planner-v1` without resetting existing learner data.
5. Preserve the 78-course catalogue and the distinction between programme-specific elective MT493 and the separate MP courses.
