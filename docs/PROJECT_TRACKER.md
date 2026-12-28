## Latest MT251 Jakob tube-bank checkpoint — 27 December 2026

- Backup branch `backup/mt251-vacuum-assertion-before-fix-20261227` preserves the pre-fix head `b09d04ed080b8b480f0ad40324816ebc0b84acbb`.
- Corrected the stale gas-load formula-label assertion; the authored formula and generated bundle retain the canonical label `Steady chamber pressure under constant gas load`.
- Added Jakob inline/staggered gas tube-bank pressure-drop correlations, maximum-gap-velocity selection and a five-row worked comparison. Calculated `Re_max=9.56×10³`, `Δp_inline=15.7 Pa`, `Δp_staggered=36.0 Pa` for the stated geometry and properties. The empirical ±25% scatter and omitted header/bypass losses are explicit.
- Updated lesson source, learner JSON, regression assertions, academic review and cold-solve audit. Exact generator parity and exact-head CI are pending. No merge or production deployment.

## Latest MT251 vacuum gas-load checkpoint — 27 December 2026\n\n- Backup branch `backup/mt251-vacuum-gas-load-before-20261227` preserves pre-change head `301cdd9897ce0675002ed95632ffb07eabb278af`.\n- Added chamber gas-load sources, rate-of-rise estimation, steady/transient pressure equations, and roughing/high-vacuum pump-selection constraints to MT251 Lesson 3.\n- Replaced the redundant superficial-velocity practice item with gas-load and conductance sizing: `Q_total=5.0×10⁻⁶ Pa m³ s⁻¹`, `S_eff=0.050 m³ s⁻¹`, `S_p=0.0667 m³ s⁻¹`.\n- Source and JSON bundle were updated together; exact generator parity, targeted regression and exact-head CI are pending. No merge or production deployment.\n\n# Current checkpoint — 27 December 2026 (MT251 tube-bank and convergent-divergent nozzle design)

- Backed up the exact pre-change PR head `daccb14da1bab442add2f8e33eb7ee78e766feb6` as `backup/mt251-correlation-cd-nozzle-before-20261227`.
- Replaced the supplied-coefficient-only tube-bank practice with a Zukauskas heat-transfer correlation selection for inline and staggered banks. The worked practice uses a five-row correction factor F = 0.93, Re_D = 10⁴ and Pr = Pr_s = 0.70; calculated coefficients are 87.8 W m⁻² K⁻¹ (inline) and 93.6 W m⁻² K⁻¹ (staggered). The lesson explicitly distinguishes heat-transfer correlation from pressure-drop correlation; a general tube-bank pressure-drop correlation remains open.
- Extended the choked convergent-nozzle practice to a convergent-divergent nozzle. For A_e/A* = 2.00, the supersonic branch gives M_e = 2.197, T_e = 254.4 K, p_e = 46.97 kPa and u_e = 702.5 m s⁻¹; choked mass flow is 0.1808 kg s⁻¹. The example is ideal-gas, isentropic and ideally expanded; it excludes real nozzle losses, shocks/separation and real-gas effects.
- Updated the canonical source tranche, generated MT251 bundle, exact assertions, cold-solve audit and consolidated academic review. Reproduced the actual parser in `build-semester-four-content.mjs`; MT251 Lesson 3 matches its learner bundle exactly across all four sections, 18 formulas, two worked examples, six exercises and checkpoint.
- CI has not yet been validated for the final head. Do not treat this increment as complete until the exact-head Metallurgy Content Regression, Metallurgy Regression and relevant build/quality workflows are terminal.
- Remaining MT251 depth: a general tube-bank pressure-drop correlation, detailed heat-exchanger sizing, vacuum gas load/outgassing and diffusion/ion pump selection, participating-gas radiation, real-stage efficiency and ladle-flow application. Prior transient finite-difference and ideal graphical McCabe–Thiele work remains in place.
- No merge, export publication or production deployment.

# Current checkpoint — 27 December 2026 (MT251 engineering-flow design calculations)

- Backed up the pre-MT251-edit head `ebe5c9c801154a5992bb2bb7ad7cbf52f91f69dc` as `backup/mt253-mass-balance-closure-wording-before-fix-20261227` before changing lesson content.
- Expanded MT251 Lesson 3 with the correct maximum-gap-velocity convention and limitations for tube-bank correlations, isentropic choking criteria for a convergent nozzle, and vacuum chamber evacuation plus pump/line conductance relations.
- Replaced three low-level pipe-loss practice items with design calculations: supplied-coefficient tube-bank pressure drop (12.0 Pa), choked nozzle critical state (264.2 kPa, 416.7 K), and vacuum pump sizing. Rechecked the last arithmetic: required effective speed is 0.01535 m³ s⁻¹; with 0.020 m³ s⁻¹ line conductance, nominal pump speed is **0.0660 m³ s⁻¹ (3.96 m³ min⁻¹)**. An initial draft value was too low and was corrected in both authored source and learner bundle before validation.
- Added the five corresponding design relations to the formula sheet. Lesson structure remains four sections, two worked examples and six exercises; generated bundle updated alongside canonical authored source.
- The prior exact-head workflow exposed a separate MT253 regression assertion: the learner-facing lesson omitted the literal phrase “mass-balance closure” even though it taught the equation. This was corrected in the authored lesson and bundle. Exact-head validation of these latest changes is pending; do not treat this increment as validated until CI is terminal.
- Remaining MT251 depth: tube-bank correlation selection across arrangements, nozzle mass-flow/divergent expansion, real vacuum-system gas load/outgassing and diffusion/ion pump selection, full finite-difference and heat-exchanger design, participating-gas radiation, and quantitative counter-current stage count. PR #1597 remains draft; no merge/deployment.

# Current checkpoint — 27 December 2026 (MT255-P5 audit reconciliation)

- Follow-up scan found two stale MT255-P5 blocker references in the consolidated audit after the data-pack correction. Updated both so the audit now records the Fe 2p/survey contradiction as resolved and retains only XPS fitting/charge-reference validation as a remaining technical check.
- Latest audit correction commit: `ad1eebe79aefe6fa26256319a8b2be4411a5fe1f`. The preceding three commits corrected the data pack, consolidated audit and tracker. No learner-facing bundle or application code changed.
- Workflow runs have not yet appeared for the documentation commits; do not claim exact-head CI for this correction until a terminal run is available. Backup branch `backup/mt255-p5-xps-consistency-before-fix-20261227` preserves the pre-change state.

# Current checkpoint — 27 December 2026 (MT255-P5 XPS consistency correction)

- Backed up the pre-change branch head `ba5414b7cbbb402c86ad01a5f6a318324f585293` as `backup/mt255-p5-xps-consistency-before-fix-20261227`.
- Corrected the synthetic MT255-P5 high-resolution XPS cue: replaced Fe 2p at 710.8 eV, which contradicted the survey composition, with C 1s at 284.8 eV, consistent with the listed adventitious carbon. The data pack now states that survey and high-resolution cues refer to the same analysed surface regions and retains charge-referencing/background/fitting caveats.
- Updated the consolidated academic audit and release backlog. No learner lesson, generated bundle, course ID, project count or learner record changed.
- This is a synthetic teaching-data consistency correction, not a measured spectrum or reference-standard assignment. Exact-head documentation/content validation is required; PR #1597 remains draft and undeployed.

# Current checkpoint — 27 December 2026 (MT254 stereographic practice and assessment)

- Added a solved learner exercise that calculates the [101] and [111] stereographic pole coordinates using the convention established in the worked example. Kept the six-exercise contract intact by replacing the less computational texture prompt; texture remains taught and calculated in the worked example.
- Updated the canonical MT254 source, generated JSON and regression assertion. Backup branch `backup/mt254-stereographic-practice-before-update-20261227` preserves the pre-practice head.
- Full exact-head CI must validate the latest code-bearing commit; no merge or deployment.

# Current checkpoint — 27 December 2026 (MT253 numerical-audit precision)

- Rechecked the apparent MT253 Lesson 4 Hall–Héroult discrepancy against the authored inputs: 3,017 g = 3.017 kg, which rounds correctly to 3.02 kg at three significant figures. The earlier audit called this a small discrepancy; that was a false positive. Corrected the consolidated audit and left the valid lesson calculation unchanged.
- This is an audit correction only; no learner bundle change was necessary.


# Current checkpoint — 27 December 2026 (MT254 stereographic worked example)

- Backed up the previously validated PR head `cb2daf08bd6fd5c335d801af4cbd4103f499d660` at `backup/mt254-projection-example-before-update-20261227` before editing.
- Replaced the MT254 Lesson 4 two-reflection-only texture example with a worked stereographic construction for cubic directions [101] and [111], retaining the texture-coefficient calculation as a second part. Explicitly states upper-hemisphere convention, [001] projection axis, [100] azimuth reference and [010] positive azimuth.
- Calculated unit-circle coordinates: [101] → (0.4142, 0); [111] → (0.3660, 0.3660). Updated the canonical lesson source and generated MT254 JSON bundle; added regression checks for the example and values.
- Exact-head generator parity and CI must pass before treating this increment as validated. PR #1597 remains draft; no merge or deployment.

# Current checkpoint — 27 December 2026 (Semester 4 remediation and exact-head validation)

- PR [#1597](https://github.com/guiltythreee/Limitless/pull/1597) is open and remains draft at exact head `235bb7a881862e43b461cc87014785e80c89275a`. Latest exact-head workflow summary: 19 successful runs, 2 intentionally skipped Agent PR evidence gates, 1 cancelled workflow run, 0 failures. The cancelled Open-source tooling validation run's `build` job passed; its publish-export job was skipped. This is not a failed content/build check.
- `Metallurgy Regression Tests` passed, including Semester 4 course sections and registration, production static-export build, MT200 Chromium acceptance, and validated export-artifact upload. The separate `Publish Metallurgy export` job was skipped. No production deployment occurred.
- `Site Visual Quality Acceptance` passed: all five non-production exports were built, the exact-commit asset tree was verified, and the site-wide route/theme/responsive/accessibility (axe) audit passed; screenshots and the machine-readable accessibility report were uploaded.
- `Content Processing Engine`, `P6 Learning Player Contract Types`, the Visual Guidelines Gate, site navigation, shared-study engine, Metallurgy content/question-quality checks, and the relevant discipline builds passed.
- Manual source-to-bundle parity was checked for all 36 lessons across MT251–MT256: lesson titles, section headings and bodies, formula entries, two worked examples and six exercises per lesson match the canonical tranche sources. The repository's Semester 4 course regression also passed.
- **MT251:** Ergun arithmetic and generated bundle corrected; expanded transport coverage includes viscous/inertial packed-bed flow, flow regimes, boundary layers, fluidisation, porous media, tube bundles, vacuum throughput, heat transfer, radiation, solidification, Knudsen/Bosanquet diffusion and counter-current cascades. Deeper design/finite-difference/radiation-gas/stage-count exercises and independent review remain.
- **MT252:** Hume–Rothery/intermediate phases, binary/ternary diagrams, invariant reactions, commercial alloy examples and experimental phase-diagram determination expanded. Ternary tie-triangle instructor fractions are separately recorded. Status remains **needs further verification**, including provenance/reference checks.
- **MT253:** P3 copper-matte balance closes at 2,618.31 kg; fayalite stoichiometry corrected; zinc/lead/magnesium/titanium/cadmium/nickel process coverage expanded. Remaining stoichiometry, modern-route and quantitative project gaps mean it is not ready for academic release.
- **MT254:** Stereographic projection/pole figures, particle-size methods and D50, non-cubic indexing, Laue/rotating-crystal methods, electron optics, FIM, STM, solvus/order–disorder and TEM image/back-focal-plane/diffraction-contrast coverage expanded. Projection convention and indexing notation corrected. Actual licensed/original SEM/TEM/SAED images and deeper worked examples remain outstanding.
- **MT255:** Hyphenated thermal methods, IR/electronic selection rules, AAS interferences, AFM/STM metrology, microscopy comparison and cross-material reverse engineering expanded. P6 now has synthetic numerical AAS/XRD/FTIR/DSC/TGA/EDS/XPS/AFM evidence across five material families. The pack is text/numerical only; no actual SEM/AFM micrographs or height maps are supplied.
- **MT256:** Standard dynamic inputs, second-order response, pyrometric indicators, quantity meters, gauge alloys, accelerometers, humidity, servomechanisms, P&ID fault diagnosis and project datasets expanded. Synthetic P3 flow data were reconciled: Venturi 7.949 L s⁻¹, orifice 7.952 L s⁻¹, ideal Pitot velocity 1.000 m s⁻¹ (7.854 L s⁻¹ over the stated pipe). P1 calibration and P5/P6 numerical checks are separated into instructor validation. The named MATLAB/LabVIEW outcome still needs approved access and a demonstrated workflow; GNU Octave alone is not treated as equivalent.
- Consolidated audit and project briefs/data packs are saved in `docs/METALLURGY_SEMESTER_4_ACADEMIC_REVIEW_AND_REMEDIATION.md`, `docs/METALLURGY_SEMESTER_4_ASSESSMENT_AND_PROJECT_BRIEFS.md` and `docs/METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md`. Author cold-solves and synthetic datasets are not independent academic certification or plant/experimental data.
- Human release gates remain: admission-batch applicability confirmation, independent Metallurgical Engineering academic review, visual-asset licensing and accessibility review, and resolution of the named software outcome. Keep PR #1597 draft. **Do not merge or deploy** until those gates and the release process are explicitly cleared.

# Current checkpoint — 27 December 2026 (Semester 4 academic audit persisted; MT251 correction started)

- Full consolidated academic audit saved at docs/METALLURGY_SEMESTER_4_ACADEMIC_REVIEW_AND_REMEDIATION.md. It records the MT251–MT255 syllabus/lesson comparisons, detailed numerical and project-data checks, MT256 preliminary gaps, cohort applicability, evidence limitations and ordered remediation backlog.
- MT251 Lesson 3 Ergun worked-example arithmetic corrected in the authored Markdown and generated learner-facing JSON: viscous contribution 67.5 Pa m⁻¹, total gradient 198.8 Pa m⁻¹ and 2.0 m bed drop 397.5 Pa. The tranche numerical-audit line is corrected as well.
- The calculation correction has not yet been validated by the documented bundle generator or exact-head CI. Run the Semester Four content generator/check and course regressions before treating it as complete.
- PR #1597 remains draft; no merge or production deployment. The independent subject review, admission-batch confirmation, visual-asset and remaining syllabus gates remain open.

# Current checkpoint — 27 December 2026 (Semester 4 curriculum-quality evidence)

- PR [#1597](https://github.com/guiltythreee/Limitless/pull/1597) now extends the existing Metallurgy curriculum-quality profile system; no parallel ledger, registry, assessment engine, question bank or learner-progress store was introduced.
- Six draft profiles cover MT251–MT256. Seventeen course outcome families from the internal curriculum draft are mapped to the 36 registered lesson nodes; 36 topic-evidence records map four theory-section locators, both worked-example locators, six solved-exercise locators and each formative checkpoint per lesson.
- The profile classifies authored topics as proposed core scope so the existing quality auditor evaluates their evidence. Scope approval, prerequisites, reference provenance, accessibility and independent review remain pending. The 17 outcome statements are internal draft outcomes, not verified admission-batch NITK outcomes.
- Source-owned worked-example locators are mapped, but structured worked-example quality records remain empty until a subject reviewer checks and records method selection, setup, reasoning, interpretation and result-check evidence. The quality audit must retain this gap.
- Generated Studies catalogue, capability parity matrix and curriculum-evidence catalogue are refreshed. The branch was reconciled with current `main` after confirming no overlapping changed paths; it is zero commits behind and has 40 changed files against current `main`. The exact head and check results are maintained on PR #1597.
- Exact-head CI is running. No merge or production deployment has occurred. Keep PR #1597 draft until exact-head checks pass and independent Metallurgical Engineering review plus admission-batch syllabus/reference confirmation are complete.

# Current checkpoint — 26 December 2026 (Semester 4 Metallurgy native course experience)

## Visual consistency follow-up — 27 December 2026

- Semester 3 and Semester 4 course cards now share the same `semester-course-card` markup, shared typography/surface/accent/hover/focus treatment and `semester-course-grid` layout.
- Both grids use three columns on desktop, two on tablet and one on mobile. Semester 3's real progress indicator and Semester 4's contact-hours/lesson/practice metadata remain specific to their courses.
- The dedicated Semester 4 card CSS was removed rather than maintained as a second visual system. No course data, lesson content, learner progress, routes or storage formats changed.
- Added regression assertions that Semester 4 uses the shared card class and that Semesters 3 and 4 use the same grid.
- Final visual implementation commit: `570efd864f0b28bf49775768b430739d8b2663a4` on PR #1597 (includes the narrower-desktop breakpoint correction). Exact-head validation is still running; visual guidelines check is in progress and general Metallurgy regression is running. Do not treat the head as fully validated yet.
- Draft PR only; no merge or production deployment.

- The Semester 4 curriculum draft covers MT251–MT256: 36 lessons, 144 teaching sections, 72 worked examples, 216 solved practice items and 36 lesson checkpoints. The separate assessment/project brief and synthetic project data pack remain draft material pending academic review.
- Added a native course route for each Semester 4 course, using the existing lesson loader, parser, LessonView, course metadata and canonical Metallurgy Studies registration. No parallel question bank or learner-progress store was introduced.
- Lesson schema now supports optional solved exercises and a retrieval checkpoint; solutions are collapsed by default. Six generated course bundles are reproducible from the authored Markdown tranches.
- The programme map reuses the existing Degree Planner's canonical 2025 NITK semester plan and 78-course catalogue; no duplicate semester/course registry remains. First-year courses are Semesters 1–2, Semester 3 contains six courses including ME200 Workshop (18 credits), and Semester 4 contains MT251–MT256 (23 credits). The 2025 plan leaves PSE options unassigned to specific slots in Semesters 6–8.
- The 2025 official curriculum classifies MT493 Cornerstone/Capstone Project under PSE; the supplied pasted list places it under Programme Core. The current 2025 official catalogue classification is retained pending confirmation of the user's admission-batch curriculum.
- The lesson-bundle generator now ends each theory section at the formula sheet, preventing worked examples, practice keys and checkpoints from being duplicated inside the final teaching section.
- Practice is available across the 11 content-backed Semester 3–4 courses: Semester 3 reuses the five existing course-native practice systems (MT200, WO200, MT201, MT202, MT203), while ME200 remains a catalogue-only Workshop entry until course materials exist. Semester 4 now has one question-at-a-time workspace for each of MT251–MT256, aggregating its 36 authored exercises with course-isolated browser drafts and learner-revealed model solutions; no parallel question bank or progress store was added.
- Validation remains pending on the updated branch. Previous exact-head CI identified two integration issues: the route's shared-header contract and the generated Studies catalogue. Both have been addressed in the current draft; new CI must confirm them.
- Status: draft only. No merge or production deployment. Academic review, syllabus-batch confirmation and licensed/created visual assets remain publication gates.

---

# Current checkpoint — 26 December 2026 (Semester 4 curriculum draft isolated)

**Verified main at branch creation:** `ade8e5c5fb467b253e9bc4eec74635ff3ea8bcd6`.
**Clean review branch:** `docs/metallurgy-semester-4-clean-20261226`.
**Purpose:** preserve the Semester 4 Metallurgy curriculum draft as a clean, documentation-only change set. The earlier PR #1586 contains unrelated changes in its branch diff; this branch intentionally carries only the eight curriculum documents and this tracker entry.

## Semester 4 Metallurgy authoring

- Author cold-solve audit added at `docs/METALLURGY_SEMESTER_4_COLD_SOLVE_AUDIT.md`: all 216 lesson-end practice prompts independently re-derived against their authored keys; two under-specified phase-diagram prompts corrected. This remains an author self-audit, not independent academic review.
- `docs/METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md` now supplies synthetic starter data for several previously incomplete projects. Actual licensed/created micrographs, admission-batch phase-diagram references and independent lab validation remain outstanding.

- Six courses MT251–MT256 have six original lessons each: 36 lessons, 72 worked examples, 216 solved practice items and 36 lesson-end checkpoints.
- The companion assessment/project brief adds 24 cumulative checkpoint questions and 36 detailed applied project/laboratory briefs. Total checkpoint questions: 60.
- The curriculum blueprint records NITK course-source alignment, prerequisites, observable outcomes, a 16-week sequence, cross-course boundaries and framework-to-assessment traceability.
- All numerical datasets in the project briefs are illustrative. They are not NITK laboratory measurements or approved laboratory procedures.
- The documents are internal academic-review drafts. No Semester 4 lessons, assessments, routes or manifests have been published in the learner experience.
- The existing Metallurgy course architecture is the canonical extension point: `app/courses/types.ts`, `registry.ts`, per-course manifests/entries, `app/platform/lesson-content.ts`, `course-lessons.ts`, and generated `content-index.ts`. Do not create a parallel course registry, question bank or progress store.
- The current Semester 4 presentation list is already present in `metallurgy-source/app/semester-four-courses.ts`; it is explicitly a presentation list, not a content registry. The six courses have no native course entries or question banks yet.
- Before learner publication: finish source-to-outcome coverage mapping against the relevant NITK admission-batch syllabus; independently review metallurgical correctness; cold-solve core exercises without reading their solutions; validate any diagrams/datasets; then integrate lesson content into the existing course engine and run source, content-index, question-quality and browser checks.
- No learner progress, attempts, XP, storage keys, production exports or deployment changed in this documentation branch.


---

# Current verified checkpoint — 26 December 2026 (Probability progress and export merged; visual remediation in progress)

**Verified main before this checkpoint:** `7a1920d9fbaeb110b0ff241bbbfe12a398228c15`. This section supersedes the earlier checkpoint below, which recorded the visual and open-source audits while they were still running.

## Merged mainline

- Mathematics Content Standard PR #1556 is merged.
- Logical Reasoning export PR #1559 is merged.
- Project tracker checkpoint PR #1564 is merged.
- Probability curriculum and learner progress PR #1581 is merged as `36ffb74885a1babde6004d8c1ced0750735bc02a`; exact-head checks completed with 32 successes, 15 skips and no failures.
- Probability static export refresh PR #1587 is merged as `7a1920d9fbaeb110b0ff241bbbfe12a398228c15`; deployment [#51942724127](https://github.com/guiltythreee/Limitless/actions/runs/51942724127) succeeded with Worker version `c9ab899b-decc-4974-8772-70133d6fe1a5`. Production verification passed Bookkeys 2/2, Maths Trainer 10/10, and a 379-document search index with six CP/ICPC lessons.
- Codeforces Problem Explorer deep-link PR #1585 is merged as `1e1bf92a39bee7cbe5b302f1e8f6f5dfb26bcbad`; its production deployment succeeded with Worker version `f96980fa-aa0d-45a4-9004-cb18f0a126cd` ([run #51941422691](https://github.com/guiltythreee/Limitless/actions/runs/51941422691)).
- The release workflows for #1556 and #1559 passed static freshness validation. The actual Worker deployment and production smoke steps were skipped, and the live-site marker succeeded. No new Worker deployment/version was created for those merges.
- #1564 changed only this tracker. No production release was triggered.

## Cross-section light-theme/background remediation — current-main branch

- Implementation branch: `fix/light-theme-background-visibility-rebased-20261226`, reconciled with current main `7a1920d9fbaeb110b0ff241bbbfe12a398228c15`; Probability curriculum/progress and export changes plus Codeforces explorer-link behavior are preserved. The branch's mainline reconciliation is the first parent; the preserved visual implementation remains the second parent.
- Root causes found by rendered inspection: opaque page backgrounds and stacked pseudo-element veils hid existing artwork; Humanities, Downloads, Lectern and Game Theory lacked the shared artwork layer; Downloads did not use the global theme runtime; Codeforces' ICPC launch tile retained white text on a light surface; and Lectern hint text fell below 4.5:1 contrast because of inherited opacity.
- The implementation covers Home, Humanities, Downloads, Lectern, Competition, Codeforces home/workspace and Game Theory. It reuses the shared theme assets/tokens and Lectern's existing offline asset manifest. Dark gradients and the manually curated Metallurgy design are preserved.
- The first rendered audit found five unique serious-contrast nodes across Downloads, Codeforces and Lectern. The desktop screenshots were inspected and exposed the Codeforces artwork and Game Theory mixed-mode defects; these are corrected in the current branch.
- The exact-head Site Visual Quality audit covers 23 routes × 2 themes × 3 viewport classes = 138 cases. The first run had zero serious/critical axe findings. Its initial background assertions were corrected to accept the existing legacy (`themes/light`, `themes/dark`, `cathedral-hd.webp`) and shared asset paths; dark Competition artwork opacity was raised from 0.1 to 0.62. The same run exposed a real Codeforces workspace mobile overflow: document/body width 508 px at a 390 px viewport in both themes. The diagnostics traced it to `#cf-offline-status` (496 px scroll width inside a 366 px main container). The offline-status element now has a 100% width constraint, normal whitespace and anywhere wrapping; the exact-head rerun must confirm the fix.
- No production deployment is requested or performed.

## Probability curation — all structural/browser checks pass; deliberately blocked

- [PR #1558](https://github.com/guiltythreee/Limitless/pull/1558) targets main, is Draft and carries the `blocked` label. Head: `8c3f025464b327110e9e6a2538001cb004920130`; base: `1624e7d8f588e90e46b36d6380750e48cccde808`; 30 Probability-owned/supporting files.
- Final bank: 631 questions across 63 published lesson IDs. Curation accounting: 96 new reasoning items, 3 promoted items, 16 replacements and 35 removals. Unique-stem comparison: 115 new stems and 51 old stems removed/replaced (net +64).
- Exact-head Probability build passed, including all 15 question/grading tests (15/15), TypeScript and static export build. Content Processing Engine, generated Studies catalogue, shared-study tests, navigation contract, backlog synchronization and Guideline checks also passed. The first attempt at the two explanation regression tests failed because regex assertions were over-escaped; literal substring assertions replaced them and both new tests now pass.
- Site visual-quality acceptance passed all 126 cases across 21 routes, light/dark themes, desktop/mobile and 200% reflow on the prior UI-identical head. There were zero failed cases, zero serious findings and zero critical findings. Probability desktop, dark-mobile, practice and 200% reflow screenshots were inspected; no material visual regression was found. The latest content/test-only head is undergoing a repeat asset-tree/route audit.
- Open-source tooling validation passed on the prior content head: Python verifiers, browser-quality, OSV differential scan, workflow security, EPUB quality, JupyterLite build and integration health. On the latest head, all subjobs except browser-quality have passed; that final browser-quality rerun is still in progress. The Agent PR evidence gate passed on the previous ready-for-review head; the PR was then returned to Draft/blocked so structural checks cannot auto-merge it.
- All 115 new question stems and answer indices were independently cold-checked across event algebra/counting, Bayes, Markov chains, PGFs, Poisson laws, order statistics, CLT/delta method, martingales, Brownian motion, measure theory, Gaussian models, copulas, Pareto tails and measure change. Two semantic defects were corrected: a defect-category exhaustiveness ambiguity and an explanation that incorrectly ruled out independence when the second event could be null. Regression tests now guard both. Markov hitting-time finiteness assumptions and antithetic-correlation terminology were also clarified.
- All 40 audited numeric-answer fixtures and seven numeric items without explicit precision passed. The optional deterministic 30,000-path Poisson simulation demo passed locally.
- Seven upstream repositories were screened. Two MIT-licensed sources are selected as references with full licence notices retained; two AGPL and three unlicensed repositories remain research-only. No expressive upstream text, exercises, notebooks, figures or code were copied.
- **Merge blocker:** the complete 631-question bank has not received an independent semantic and cold-solvability audit. Keep #1558 Draft/blocked until that work is complete. The current evidence does not certify every question or lesson.
- No learner progress, attempts, XP, rewards, storage keys, course IDs or user data were migrated. No production deployment is requested for #1558.

## Broad Mathematics curation branch — held

- [PR #1542](https://github.com/guiltythreee/Limitless/pull/1542) remains open and must not be merged wholesale. Head: `7f7dd5d7369d27b01339939a8c5faf7df9c056d1`; compared with current main it is 169 commits ahead and 48 behind, with a 78-file diff.
- Probability is isolated in #1558. The Quant Authoring Rulebook overlap was reconciled in #1556. Game Theory, Linear Algebra, Logical Reasoning, Calculus and Quant Trading changes remain outside #1558.
- Preserve #1542 for remaining subject-owned extractions and evidence; its curation record does not certify all mathematical answers or core cold-solvability.

---

# Current verified checkpoint — 26 December 2026 (Mathematics policy and Logical Reasoning export merged; Probability audit ongoing)

**Verified main:** `df13945209e6f2978e936fdc743176837e44cc2e`. This checkpoint supersedes the preceding section below.

## Mainline changes and release status

- Mathematics Content Standard PR #1556 is merged. Its exact-head Guideline, Content Processing Engine, shared-study, Probability build, dashboard security/contract, backlog, open-source tooling and Agent PR evidence checks passed.
- Logical Reasoning export PR #1559 is merged on top of #1556. The release workflow passed static freshness validation; actual Worker deployment and production smoke steps were skipped, and the live-site marker succeeded. No new Worker deployment/version was created for either merge.

## Probability curation — draft and blocked pending full review

- [PR #1558](https://github.com/guiltythreee/Limitless/pull/1558) targets main and remains Draft/blocked intentionally. Current head: `732fb42bc96f98b4123a59f5e717065e2e1e2c68`; 26 Probability-owned/supporting files.
- The final bank contains 631 questions across 63 published lesson IDs. The curation accounting is 96 new reasoning items, 3 promoted items, 16 replacements and 35 removals; the unique-stem comparison records 115 new stems and 51 old stems removed/replaced (net +64).
- Exact-head Probability build, Content Processing Engine, P6 generated Studies catalogue, shared-study tests, navigation contract, visual/accessibility acceptance and Agent PR evidence gate passed. Open-source tooling browser-quality validation remained in progress at checkpoint time.
- Regression fixes include the ambiguous Pareto selector, duplicate Brownian/Gaussian coverage ownership, generated catalogue refresh, the non-exhaustive defect-category wording, precise antithetic-correlation terminology and finite-expectation assumptions for Markov hitting times.
- All 115 new question stems and answer indices plus all 20 new lesson-deepening blocks were independently reviewed across event algebra/counting, Bayes, Markov chains, PGFs, Poisson, order statistics, CLT/delta method, martingales, Brownian motion, measure theory, Gaussian models, copulas, Pareto tails and measure change. Two semantic defects were corrected: the defect-category exhaustiveness ambiguity and an explanation that incorrectly ruled out independence when the second event could be null; regression tests now guard both. All 40 audited numeric-answer fixtures and seven numeric items without explicit precision passed.
- Data compatibility: the old `lessonId:index` keys are preserved for all 516 retained questions (515 exact matches plus one semantically equivalent option rewording). The 51 removed/replaced questions remain archived under their original keys. The 115 new questions use deterministic fingerprint keys. Of the retained questions, 133 moved within lessons and five moved across lesson IDs without losing their old keys. The active bank remains 631; `questionByKey` resolves 631 active plus 51 archived records (682 total). Saved/mistake views expose archived entries as disabled history; new attempts/drafts are blocked for archived questions. No localStorage record is rewritten or reset.
- The optional deterministic 30,000-path Poisson simulation demo passed locally, including count mean/variance, first-arrival mean, thinning, superposition and conditional order-statistic checks.
- Seven upstream repositories were screened: two MIT-licensed sources are selected as references with complete licence notices retained; two AGPL and three unlicensed sources remain research-only. No expressive upstream content or code was copied.
- **Not certified:** the full 631-question bank has not received a complete independent semantic/cold-solvability audit. #1558 must remain blocked until that review is complete. No learner progress or user data was migrated. No production deployment is requested for #1558.

## Broad Mathematics curation branch — held

- [PR #1542](https://github.com/guiltythreee/Limitless/pull/1542) remains open and must not be merged wholesale. Its head is `7f7dd5d7369d27b01339939a8c5faf7df9c056d1`; compared with current main it is 169 commits ahead and 44 behind, with a 78-file diff.
- Probability is separated into #1558. The Quant Authoring Rulebook overlap was reconciled in #1556. Game Theory, Linear Algebra, Logical Reasoning, Calculus and Quant Trading changes remain outside #1558.
- Preserve #1542 for remaining subject-owned extractions and evidence; its curation record does not certify all mathematical answers or core cold-solvability.

---

# Current verified checkpoint — 26 December 2026 (Mathematics policy merged; Probability tranche under review)

**Verified main:** `84f6da8f2d628b0eddc49e748f2712ec39c7ed02`. This checkpoint supersedes the prior section below, which was written before the Mathematics policy PR merged.

## Mathematics authoring standard — merged

- [PR #1556](https://github.com/guiltythreee/Limitless/pull/1556) merged as `84f6da8f2d628b0eddc49e748f2712ec39c7ed02`, adding the Mathematics Content Standard, Guidelines/Question Authoring integration, Quant Authoring Rulebook scope clarification, and global curriculum-quality dependency tracking.
- Exact-head Guideline checks, Content Processing Engine, shared-study tests, Probability build, dashboard security/contract tests, backlog sync, open-source tooling validation and the Agent PR evidence gate passed.
- Main push release dispatcher and Cloudflare workflow passed. Static exports were already fresh; the actual Worker deployment and production smoke steps were skipped, and the live-site marker succeeded. No new Worker deployment/version was created.

## Probability curation — isolated, not merged

- [PR #1558](https://github.com/guiltythreee/Limitless/pull/1558) is ready for review against current main. It isolates 26 Probability-owned/supporting files from the broad #1542 branch; current head is `a114405547d37a62e9b4f0e9805972e086daafd3`.
- The active final bank contains 631 questions across 63 published lesson IDs. Compared with current main, the tranche contains 115 new question stems and removes/replaces 51 old stems (net +64). The curation record's accounting is 96 additions, 3 promoted items, 16 replacements, and 35 removals.
- Exact-head Probability build, Content Processing Engine, P6 generated Studies catalogue, shared study engine, site navigation and backlog synchronization passed. The Agent PR evidence gate passed. Open-source tooling validation and the 126-case route/theme/responsive/accessibility audit were still running at checkpoint time.
- CI found and the tranche corrected three integration defects: an ambiguous Pareto regression selector, duplicate Brownian/Gaussian coverage ownership, and stale generated Studies catalogue output. A further semantic ambiguity in a defect-category question was corrected. The final-bank header now explicitly states that full independent mathematical verification remains incomplete.
- All 40 audited numeric-answer keys and the seven numeric items without explicit precision passed their calculation/tolerance tests. A broad targeted sample of new MCQs was independently cold-checked across event algebra/counting, Bayes, Markov chains, PGFs, Poisson, order statistics, CLT/delta method, martingales, Brownian motion, measure theory, Gaussian models, copulas, Pareto tails and measure change.
- Seven upstream repositories were screened. Two MIT-licensed repositories are selected as references with complete licence notices retained; two AGPL-licensed and three unlicensed repositories remain research-only. No expressive upstream text, exercises, notebooks, figures or code were copied.
- **Not certified:** the complete 631-question bank has not received a full independent semantic/cold-solvability audit. PR #1558 must not be merged on structural tests or a sample review alone. The optional NumPy Poisson lab demo also remains to be executed.
- No learner progress, attempts, XP, rewards, storage keys, course IDs or user data were migrated or reset. No production deployment was requested for #1558.

This remains the single canonical project checkpoint; the historical tracker content below is preserved in place, with no parallel tracker or migration.

## Broad Mathematics curation branch — held

- [PR #1542](https://github.com/guiltythreee/Limitless/pull/1542) remains open and must not be merged wholesale. Its current head is `7f7dd5d7369d27b01339939a8c5faf7df9c056d1`; compared with current main it is 169 commits ahead and 43 behind, with a 78-file diff.
- The Probability tranche is now separated into #1558. The Quant Authoring Rulebook overlap was excluded and reconciled in #1556. Game Theory, Linear Algebra, Logical Reasoning, Calculus and Quant Trading changes remain outside #1558.
- Preserve the original branch for remaining curation evidence and future subject-owned extractions. Its curation record explicitly does not certify all mathematical answers or core cold-solvability.

---

# Current verified checkpoint — 26 December 2026 (accessibility merged and production verified)

**Verified main:** `ce590c1472c5295515717d8d9c1e2593bba42d70` (merge commit for PR #1554). This supersedes the older checkpoint below, which recorded main as `bcda0f1bd80f59c8a764787a511b65b8ca492f41`.

## Recently merged

- [PR #1550](https://github.com/guiltythreee/Limitless/pull/1550) — JupyterLite embedded source-map fix, merge commit `a72c6428b0ba2379d14d5cd6c011e3c92bbf91c0`.
- [PR #1545](https://github.com/guiltythreee/Limitless/pull/1545) — quantitative-finance mathematics repository audit, merge commit `c99f9c8ce0f507e89f32b6bbd7784e1b6a5224a9`.
- [PR #1552](https://github.com/guiltythreee/Limitless/pull/1552) — project-tracker checkpoint, merge commit `bcda0f1bd80f59c8a764787a511b65b8ca492f41`.
- [PR #1554](https://github.com/guiltythreee/Limitless/pull/1554) — consolidated six-file accessibility/theme remediation and 21-route audit, merged as `ce590c1472c5295515717d8d9c1e2593bba42d70`. Its predecessor [#1553](https://github.com/guiltythreee/Limitless/pull/1553) was closed unmerged and preserved for provenance.

## Accessibility validation

- Exact PR head: `44bd130e2359f02a4674a923576c5289fc03ef0f`.
- Site Visual Quality Acceptance [run #51843184669](https://github.com/guiltythreee/Limitless/actions/runs/51843184669): 126 cases across 21 routes, light/dark themes and desktop/reflow/mobile; zero failed cases, zero serious axe findings and zero critical findings.
- Open-source tooling validation [run #51843185135](https://github.com/guiltythreee/Limitless/actions/runs/51843185135) and the exact-head evidence gate passed. All five academic exports and isolated asset-tree assembly passed. The 24 screenshots for the four changed routes were reviewed.
- The PR's Cloudflare validation job passed its static-asset policy check; PR deployment was skipped. The later main-branch release is recorded below.

## Production release

- Main push dispatched the freshness-gated Cloudflare release: dispatcher [run #51904410589](https://github.com/guiltythreee/Limitless/actions/runs/51904410589) succeeded.
- Cloudflare deployment and live-site marker [run #51904425856](https://github.com/guiltythreee/Limitless/actions/runs/51904425856) completed successfully for main `ce590c1472c5295515717d8d9c1e2593bba42d70`.
- Deployed Worker version: `7d933734-c7c1-4739-bf8f-0e31a115b568`.
- The release freshness check, static routes/assets, content registry, Studies/navigation, search index, seven open-source tooling routes/assets, Bookkeys production smoke, Maths Trainer production acceptance (10 browser tests), and production search verification passed. Search reported 377 documents, including six CP/ICPC lessons.
- Main-commit Open-source tooling validation [run #51904410879](https://github.com/guiltythreee/Limitless/actions/runs/51904410879) was still running its browser-quality job at the time of this checkpoint; do not treat its remaining browser audits as complete.

## Mathematics content standard and curation — split, not merged

- [PR #1542](https://github.com/guiltythreee/Limitless/pull/1542) remains open as Draft. Its head is `370bc994711df29011c2d7dc7c83e67b304ddde1`; compared with current main it is diverged, 167 commits ahead and 31 behind, and changes 78 files.
- The branch contains a useful proposed Mathematics Content Standard and a broad first curation tranche. The curation record explicitly says the work is not a full semantic review or certification. It reports 631 Probability questions across 63 lesson keys, but the later additions have not all received a fresh full build, independent mathematical answer verification or cold-solvability review.
- Do not merge #1542 wholesale. Preserve its branch and separate policy adoption from subject-bank changes. Structural checks and counts are not mathematical correctness evidence.
- The proposed standard is isolated in [PR #1556](https://github.com/guiltythreee/Limitless/pull/1556), aligned with the existing Curriculum Design Standard, Question Authoring Standard, Quant Authoring Rulebook and Guidelines. Game Theory remains in its own subject owner; the standard applies to its mathematical material without changing the academic taxonomy. No course content or question bank is changed by that policy-only PR. Exact-head Guideline checks, dashboard security/contract tests and backlog synchronization passed; the reuse-evidence gate is being rerun after correcting the PR's canonical Reuse Decision heading and local-only declaration.

## Release and data boundary

No learner data, progress stores, course IDs, routes or schemas were migrated by PR #1554. The production deployment above is the verified release for this main commit.

---

# Current verified checkpoint — 26 December 2026 (visual validation complete)

**Verified main:** `bcda0f1bd80f59c8a764787a511b65b8ca492f41`. The generated academic export reconciliation remains closed and deployed. The JupyterLite source-map fix, quantitative-finance mathematics repository audit and documentation checkpoint have merged.

## Recently merged and verified

- [PR #1550](https://github.com/guiltythreee/Limitless/pull/1550) merged as `a72c6428b0ba2379d14d5cd6c011e3c92bbf91c0`: preserves embedded JupyterLite source-map text.
- [PR #1545](https://github.com/guiltythreee/Limitless/pull/1545) merged as `c99f9c8ce0f507e89f32b6bbd7784e1b6a5224a9`: dated quantitative-finance mathematics GitHub repository audit.
- [PR #1552](https://github.com/guiltythreee/Limitless/pull/1552) merged as `bcda0f1bd80f59c8a764787a511b65b8ca492f41`: records the validated visual work and current Mathematics curation hold. Its post-merge Guideline checks and dashboard security/contract tests passed (runs [#51841830210](https://github.com/guiltythreee/Limitless/actions/runs/51841830210), [#51841830356](https://github.com/guiltythreee/Limitless/actions/runs/51841830356)). The dispatcher ignores `docs/**`; no production deployment was triggered.

## Visual accessibility and route audit — validated on current main; release approval pending

- [PR #1554](https://github.com/guiltythreee/Limitless/pull/1554) is the consolidated six-file implementation for Combinatorics, Guesstimation, Humanities and Computer Science accessibility/theme fixes plus the 21-route site audit. Exact head: `70304a15a2175e2f1e8df6407dc3f21c511d4ab6`, based directly on main `bcda0f1bd80f59c8a764787a511b65b8ca492f41`; six commits ahead, zero behind.
- Exact-head Site Visual Quality Acceptance [run #51841972995](https://github.com/guiltythreee/Limitless/actions/runs/51841972995) passed 126 route/theme/viewport cases across 21 routes: **zero failed cases, zero serious axe findings and zero critical findings**. Screenshot/report artifact: [#17870262197](https://github.com/guiltythreee/Limitless/actions/runs/51841972995).
- Exact-head Open-source tooling validation [run #51841973428](https://github.com/guiltythreee/Limitless/actions/runs/51841973428), all five academic export builds, isolated asset-tree assembly, Content Processing Engine, Standalone Offline Export Acceptance, P6 learning-player contracts, navigation, search, Visual Guidelines Gate, Guideline checks and Cloudflare static-asset policy checks passed.
- Reviewed the four changed routes in light/dark desktop, 200% reflow and mobile screenshots. No clipping, horizontal overflow, broken hierarchy or theme regression observed.
- Cloudflare PR validation's `validate-static-asset-policy` passed; its production `deploy` job was skipped for the pull-request event. **Do not merge #1554 until the repository owner approves the main-branch merge/release boundary**, because a main push may invoke the trusted freshness-gated release dispatcher.
- Earlier overlapping PRs [#1543](https://github.com/guiltythreee/Limitless/pull/1543), [#1549](https://github.com/guiltythreee/Limitless/pull/1549), [#1551](https://github.com/guiltythreee/Limitless/pull/1551) and the previously validated but stale-base [#1553](https://github.com/guiltythreee/Limitless/pull/1553) are closed as superseded. Their branches remain preserved for provenance and recovery.

## Dependency upgrade hold

- [PR #692](https://github.com/guiltythreee/Limitless/pull/692), TypeScript 5.9.3 to 7.0.2 for `metallurgy-source`, is Draft on current main after Dependabot rebased it to head `b76333de33583b4acd871533544d7e88a0d97e58`.
- Three exact-head jobs fail with the same root cause: the installed TypeScript package does not expose `transpileModule` (Metallurgy regression, Metallurgy question-quality and shared study-engine tests). Keep the upgrade blocked until all consumers are migrated to a supported transpilation boundary or the version is held. No dependency change was merged.

## Mathematics content standard and curation — held for review

- [PR #1542](https://github.com/guiltythreee/Limitless/pull/1542) proposes the permanent Mathematics Content Standard and a broad first curation tranche. It changes 78 files and is non-mergeable against its stale base.
- Its own `docs/MATHEMATICS_CONTENT_CURATION_2026-12-25.md` labels the work a first pass, not a semantic certification. Independent verification of retained/new mathematical answers, full curriculum coverage and thin/empty assessment banks remains incomplete.
- Do not merge the branch wholesale or treat structural validators as proof of mathematical correctness. Preserve its work and reconcile it separately before accepting affected question-bank changes.

## Release boundary

The latest production deployment remains the previously verified five-export release recorded below. PR #1554 has passed non-production validation only; no new production deployment was performed or requested.

---

# Current verified checkpoint — 25 December 2026 (evening)

**Verified main:** `dca5f2dfc11fff0473f5be21cf7e45085b3484c5` (Probability export merge commit). The five generated academic exports are merged and deployed to Cloudflare.

## Generated academic export reconciliation — closed

- **Merged and published:** [PR #1537](https://github.com/guiltythreee/Limitless/pull/1537) Metallurgy, [PR #1533](https://github.com/guiltythreee/Limitless/pull/1533) Linear Algebra, [PR #1534](https://github.com/guiltythreee/Limitless/pull/1534) Logical Reasoning, [PR #1532](https://github.com/guiltythreee/Limitless/pull/1532) Statistics, and [PR #1535](https://github.com/guiltythreee/Limitless/pull/1535) Probability.
- Probability was regenerated from source commit `e1118583d7547b7227de002da9ea2c312a3f283b`. Its exact-head validation passed before merge. The repository owner approved the merge and its automatic production release on 25 December 2026.
- **Root cause fixed:** the visual-guidelines checker treated compiled/minified CSS under generated static-export directories as authored component CSS. [PR #1539](https://github.com/guiltythreee/Limitless/pull/1539) merged as `8af80d99da4929ebd7d135b06b8fee3d1fd3ad12`. The checker excludes only the five generated output roots; root, shared and `*-source/` styles remain checked. Regression tests cover all five generated roots and a source CSS violation.

## Production release verification

- Cloudflare deployment [run #2906](https://github.com/guiltythreee/Limitless/actions/runs/51824732660) completed successfully for main commit `dca5f2dfc11fff0473f5be21cf7e45085b3484c5`.
- Deployed Worker version: `c53ccf10-e5dd-4cd2-b056-e25a0c0dbf50`.
- The release freshness gate confirmed that all five exports match their source inputs, including Probability's source commit and deterministic build ID `probability-fbdc36e365fba8bd3e2d`.
- Production checks passed: static-asset verification (root homepage, five homepage scripts, 19 routes, anonymous dashboard denial and 14 excluded paths); seven open-source tooling routes/assets; Bookkeys production smoke plus two browser tests; Maths Trainer production acceptance (10 tests); and production search-index verification.
- The release job and its live-site status marker both completed successfully. No production deployment failure remains for this export reconciliation.
- **Residual test observation:** the Maths Trainer browser run logged failed requests for optional Supabase config/client/cloud-sync/auth scripts while its offline runtime initialized, the primary action remained enabled, no page errors occurred, and all 10 tests passed. This is not a release blocker, but should remain visible for a separate online-auth/cloud-sync investigation if those scripts are expected to load in that test environment.

## Backups and provenance

- Pre-reconciliation main backup: `backup/main-before-generated-export-reconciliation-20261225`.
- Intermediate post-merge backup: `backup/main-after-three-export-merges-20261225`.
- The latest verified main is `dca5f2dfc11fff0473f5be21cf7e45085b3484c5`; do not treat the earlier backup as containing the final Probability merge.


# Current PR reconciliation checkpoint — 25 December 2026

**Verified main:** `e1118583d7547b7227de002da9ea2c312a3f283b`, which includes merged visual foundation PR #1526 and merged Statistics/Quant Trading adoption PR #1528. The follow-up passed the strict 96-case learner-state audit.

## Visual development — 25 December 2026

- **Foundation merged:** [PR #1526](https://github.com/guiltythreee/Limitless/pull/1526), merge commit `aca41e1b3785390a7395a700d1c52dd67c1ee43c`. It reuses the existing global theme runtime, Studies components, Playwright + axe tooling and discipline-owned layouts; includes semantic visual tokens, route adapters, offline cache updates, changed-line policy and strict 72-case browser QA.
- Exact-head foundation checks passed: 0 functional/layout failures, 0 serious axe findings and 0 critical findings. Theme persistence checks passed. Lectern EPUB/PDF browser acceptance and all five static export builds passed. Wrangler staging was non-production; the deployment job was skipped.
- **Statistics + Quant Trading follow-up merged:** [PR #1528](https://github.com/guiltythreee/Limitless/pull/1528), merge commit `e1118583d7547b7227de002da9ea2c312a3f283b`. Statistics adopts shared Studies hero/cards without changing chapter content or URLs; Quant Trading adopts shared theme roles while retaining gold/blue identity.
- Follow-up [PR #1528](https://github.com/guiltythreee/Limitless/pull/1528) is rebased directly onto current main. Exact-head CI passed: all five academic exports, deterministic rebuilds, type checks, offline/content tests, shared-engine tests and the strict 96-case browser audit. Workflow [#51808916416](https://github.com/guiltythreee/Limitless/actions/runs/51808916416) reports 0 failed cases, 0 serious findings and 0 critical findings; theme persistence passed after reload. Statistics, Quant Trading and Practice screenshots were reviewed in both themes at desktop, 683 px reflow and mobile widths. Production deployment was not performed.
- Preserve the original #1505 branch for provenance. Do not blanket-reskin Metallurgy or alter learner data/content.


## Completed during reconciliation

- [PR #1444](https://github.com/guiltythreee/Limitless/pull/1444) is merged as `4aa6bd162bb79d8551ddec4e92ef0979e5feb716`. It correctly reconciles the Bookkeys IndexedDB late-success fix to the already-merged runtime fix in #1396. No duplicate runtime change or database migration is needed.
- Independent failure analysis has been recorded directly on #1442, #1495, #1371 and #1281 so their owners have exact evidence and next actions.

## Open PR decisions

- **#1442 — Open-source course labs:** keep Draft. Current head `100e0ed1f5c7b2cf44f1caf98d2bdd44f0dd9629` built the JupyterLite distribution, Manim video, static Probability export and offline lesson checks successfully. It fails only at notebook browser startup: `Unexpected token ')'`, failed load of JupyterLite chunk `8068.e565cfb.js`, then `RangeError: Maximum call stack size exceeded`. The associated run used an old merge base (`a50f62d7...`), while current main is `7415663e2da2918cdca30126f124fc9fa65b43c0`; reconcile before final exact-head validation. Owner visual review of notebook/video and manual accessibility review remain mandatory.
- **#1495 — Site-wide visual QA:** keep Draft. Five exact-source static exports and isolated asset-tree assembly passed. The 72-case browser matrix failed 24 cases (57 serious axe findings, zero critical). Probability, Linear Algebra and Logical Reasoning show React hydration error #418 in all theme/viewport combinations, which also causes saved-theme assertions to fail; Metallurgy shows the same hydration error and missing `data-theme`. This is a shared hydration/theme initialization issue, not 24 independent layout defects. Do not weaken the audit. Artifact: [run #51648641626](https://github.com/guiltythreee/Limitless/actions/runs/51648641626), artifact ID `17793393542`.
- **#1499 — Shared visual foundation:** current base is exactly `7415663e2da2918cdca30126f124fc9fa65b43c0`; checks were still running at this checkpoint. Keep Draft until exact-head checks and visual review pass. It preserves the current Lectern offline/theme implementation and avoids blanket Metallurgy reskinning.
- **#1493 / #1494 — Linear Algebra / Probability generated exports:** based on current main, but publisher/staging checks were still queued. Do not merge until exact-source publication validation completes. They are not authorization to deploy.
- **#1500 — Autonomous Dealer study course:** keep Draft. Curriculum quality, subject-matter review, blind-solvability and accessibility evidence remain incomplete; no claim of human review or mastery certification.
- **#1502 — Probability Chapter 1 content:** keep open for exact-head checks and independent subject-matter review. The PR explicitly states that published-source comparison and blind-solve review have not been done.
- **#1371 — Lectern EPUB corpus:** keep open. Its failing test is isolated to the Gutenberg Sherlock Holmes NCX selected-chapter target assertion; preceding PDF importer tests pass. Verify the actual NCX target against navigation/spine references before changing importer or expectation. Base is stale.
- **#1281 — Cross-device CAS:** preserve branch, do not merge. The local rollback regression fails because prior account progress is not restored after outbox persistence failure (`null` vs expected prior progress). Its base is stale and GitHub reports it non-mergeable. Browser acceptance passing does not override this data-restoration defect.
- **#1448 — Chess trainer:** preserve Draft pending current-main reconciliation, implementation review, reusable-component/license evidence and functional validation.
- **#1180, #1200, #1385, #775 and older curriculum/visual branches:** preserve pending exact diff review and current-main reconciliation. Do not bulk-merge stale branches based on historical checks.

## Release decision

**No production deployment initiated.** The visual integration, Probability lab runtime and export freshness are not yet cleared. Once the shared build-ID/lab work is accepted, refresh all five academic exports from the exact same main SHA, pass the protected freshness and production-acceptance gates, and only then consider deployment. Human visual and subject-matter approvals remain human-review gates, not actions to automate.

---

# Current verified release checkpoint — 24 December 2026

**Current main:** `fa08104632351cd4e5f5529cb80a61d2a430c3d6` (includes the Guesstimation/Game Theory corrections from PR #1436).  
**Runtime source baseline:** `03e98c5433321e24b44445e9c9fd9bef8f1371f0` (the source deployed by the latest successful release).  
**Production acceptance:** [Cloudflare deployment and live-site verification #51596214936](https://github.com/guiltythreee/Limitless/actions/runs/51596214936) — successful.  
**Release scope:** Study Workspace #1409, Bookkeys production fix #1427, Bookkeys IndexedDB late-success fix #1396, all five academic exports, and the Bookkeys tooling dependency security fix #1435.

- [PR #1396](https://github.com/guiltythreee/Limitless/pull/1396) merged as `d4bb7eb8fd5d6ef557ec3448e88ffdcd4f404ff7`, fixing the late-success IndexedDB connection leak after a blocked Bookkeys database open. Its regression test is already on main.
- [PR #1409](https://github.com/guiltythreee/Limitless/pull/1409) merged as `0825ad23dd340431d7abfa5ff79ae4c456668a1f`. The Study Workspace redesign and Statistics interactive practice are in main.
- Statistics and Probability export updates merged through [#1425](https://github.com/guiltythreee/Limitless/pull/1425) and [#1426](https://github.com/guiltythreee/Limitless/pull/1426); the five-module refresh completed through [#1430](https://github.com/guiltythreee/Limitless/pull/1430), [#1431](https://github.com/guiltythreee/Limitless/pull/1431), [#1432](https://github.com/guiltythreee/Limitless/pull/1432), [#1433](https://github.com/guiltythreee/Limitless/pull/1433) and [#1434](https://github.com/guiltythreee/Limitless/pull/1434). The subsequent Probability refresh [#1440](https://github.com/guiltythreee/Limitless/pull/1440) merged as `03e98c5433321e24b44445e9c9fd9bef8f1371f0`.
- [PR #1427](https://github.com/guiltythreee/Limitless/pull/1427) merged as `02c59b26e46bebf675ba1252ab690b21e3ffb744`. The Bookkeys account-control row, same-origin theme-image CSP and canonical legacy URL acceptance are fixed.
- [PR #1435](https://github.com/guiltythreee/Limitless/pull/1435) merged as `ceb6d890cb391bafa2b19cf42b257aed84ac274f`, upgrading `@types/jsdom` and moving the vulnerable parse5 dependency to 8.x. Its exact-head checks completed with 19 successes, 11 expected skips and no failures.
- Production acceptance [#51596214936](https://github.com/guiltythreee/Limitless/actions/runs/51596214936) passed deployment, content/search registry, pinned compiler assets, study routes/navigation, excluded source/build assets, Open Source tooling lab assets, Bookkeys reader, Maths Trainer progress-backup round trip, production search and live-site marker.

## Current follow-up queue

- [PR #1442](https://github.com/guiltythreee/Limitless/pull/1442) is a Draft successor to stale open-source tooling PR #1402. It connects the existing JupyterLite and Manim labs to the Probability Law of Large Numbers lesson and adds a topic-scoped JSXGraph link to Calculus. Automated checks are running; manual notebook/video/accessibility review is still required. Its build-ID change will invalidate all five academic exports, so all five must be refreshed before any subsequent deployment.
- The attempted duplicate Bookkeys PR #1443 was closed after confirming both files are byte-for-byte identical to main; the actual fix is already merged in #1396.
- Older visual-foundation, visual-QA, chess, cross-device CAS, Lectern corpus and curriculum PRs still require current-main reconciliation and actual diff/check review. Do not bulk-merge stale branches.
- The full Limitless product remains an ongoing project. This checkpoint records the completed release, not overall product completion.

Historical checkpoints below are retained for traceability; their statuses are not current unless explicitly reverified. Production runtime verification remains tied to run #51596214936 and source baseline `03e98c5433321e24b44445e9c9fd9bef8f1371f0`.

---



# Quant authoring rulebook trial: expected value — 24 December 2026

Branch `claude/probability-ch1-rulebook`. Rewrote the expected value half of lesson `expectation-variance` under `docs/QUANT_AUTHORING_RULEBOOK.md`: 3 worked examples, 14 problems (3 warm-up, 8 interview, 3 hard) with hidden hints and solutions, one state diagram. Answers checked by simulation or exact calculation and blind-solved by a separate agent. Not reviewed by a person; reference books not read, so the topic is partial. Variance not covered. Next: owner reads it, then apply the rulebook to Chapter 1 (the 15 sequence 09 lessons), starting with `sample-space`.
# Current checkpoint — PR #1409 Study workspace and Statistics practice — 24 December 2026

PR [#1409](https://github.com/guiltythreee/Limitless/pull/1409), branch `feat/probability-focused-study-workspace-20261224`. Latest tested code/test checkpoint: `de21e45720d3ab93b676d61012207d57b5ca677c`; main base `e6df9814f1e89db140b9aae1aac10393636279d1` (0 behind). Open, Draft and mergeable; no production deployment.

- Standardized compact Study workspace navigation across Probability, Linear Algebra, Logical Reasoning, Statistics and compatible Mathematics sections. Complete topic/chapter queues remain available when entering practice from filtered lists.
- Reduced oversized introductions and repeated navigation; secondary actions use progressive disclosure. Shared mobile answer controls remain below the question prompt. Mathematics mobile navigation is restored via a native collapsed Site links disclosure.
- Statistics chapters 1–4 now provide interactive practice for 660 original authored Markdown MCQs. The static build parses the original banks; no parallel editable bank or content rewrite was introduced. Chapter 5 has no MCQ player because no MCQ bank exists.
- Statistics reuses the shared Learning Player and supports full chapter queue, topic catalogue, filters, grading/explanations, retries, timed drafts, bookmarks, mistakes, history and exact answer restoration. Progress is browser-local under `limitless.statistics.practice.v1` with the existing storage guard. Offline MarkdownReader chapter downloads remain complete, script-free and network-independent.
- **Latest exact-head results:** Statistics [#51572785532](https://github.com/guiltythreee/Limitless/actions/runs/51572785532); Probability [#51572785427](https://github.com/guiltythreee/Limitless/actions/runs/51572785427); Linear Algebra [#51572785480](https://github.com/guiltythreee/Limitless/actions/runs/51572785480); Logical Reasoning [#51572785423](https://github.com/guiltythreee/Limitless/actions/runs/51572785423); shared engine [#51572785484](https://github.com/guiltythreee/Limitless/actions/runs/51572785484); P6 types [#51572785364](https://github.com/guiltythreee/Limitless/actions/runs/51572785364); content engine [#51572785614](https://github.com/guiltythreee/Limitless/actions/runs/51572785614); standalone offline export [#51572785529](https://github.com/guiltythreee/Limitless/actions/runs/51572785529); five-module staging [#51572785397](https://github.com/guiltythreee/Limitless/actions/runs/51572785397); and Open-source tooling [#51572785974](https://github.com/guiltythreee/Limitless/actions/runs/51572785974) all passed.
- Open-source browser-quality completed Clang/WASI browser execution, learner offline compiler download/run/stress, lab asset routes, Pyodide/JSXGraph/axe, Calculus, interdisciplinary graph, Codeforces and Lighthouse checks. EPUBCheck/Ace, Python verifiers, workflow security, JupyterLite, OSV differential scan and upstream release drift also passed.
- Statistics mobile theme contrast acceptance initially failed because the audit treated an alpha-composited hover fill as opaque. The test now composites actual ancestor surfaces and asserts both option text and A–D letter foregrounds; measured mobile light-theme ratios were 13.15:1 and 4.68:1. The full Statistics Playwright and offline export acceptance passed.
- Probability, LA, LR and Statistics desktop/mobile, dark/light screenshots were inspected. Final Statistics screenshots are in the [Build Statistics #51572785532](https://github.com/guiltythreee/Limitless/actions/runs/51572785532) artifact `17762668420`. Owner visual approval remains pending, so keep PR Draft.
- Cloudflare static asset policy passed, while `deploy` and `live-site-mark` were skipped in [#51572785459](https://github.com/guiltythreee/Limitless/actions/runs/51572785459). No production deployment or export publication occurred.

**Next:** owner visual sign-off only. Do not merge or deploy before approval. No curriculum source, progress, localStorage, IndexedDB or offline export data was reset or migrated.

Recovery branch: `backup/pr-1409-before-final-exact-head-evidence-sync-20261224`.

---

# Bookkeys production acceptance — 24 December 2026

- Current-main source confirms that `/tools/typing/` embeds the preserved standalone `bookkeys-legacy.html` reader and the old `bookkeys.html` URL redirects to that reader.
- PR #1392 is the current-main replacement with current main at `fb3454ccd9b2c87b3cb7bfd3a7a4afa921f56a0a`. Its acceptance harness checks the actual legacy reader, reader controls, sample reading, Library, Settings, importer cancellation and the compatibility URL.
- The smoke requires the deployed Cloudflare Worker version UUID and sends the version-override header, preventing an unpinned check against an arbitrary deployment.
- The React/TypeScript migration remains isolated. No production reader cutover, IndexedDB/localStorage contract change, book-file mutation, learner-data migration or deployment is included. Production checks run only after an independently approved deployment.

---

# Guideline index and checks — 24 December 2026

Branch `claude/guidelines-index`, [PR #1405](https://github.com/guiltythreee/Limitless/pull/1405), base `d4bb7eb8f`, known-good `97c04b0ef`. Added `docs/GUIDELINES.md` and `scripts/check-guidelines.mjs` with its own workflow; no documents moved. Tests: `node --test scripts/test-check-guidelines.mjs` 5/5; PR checks passed. Nothing to deploy. Merged to `main` as `764f28cf`. Next: optionally make "Guideline checks" a required check.

# Current checkpoint — Lectern real-PDF detector and static exports deployed and verified — 23 December 2026

## Mainline state

**Initial detector/export release source:** `fcf97f3cee3c0af0f0f3c7804bff2b3ff0d25cab` (deployment run [#51323022874](https://github.com/guiltythreee/Limitless/actions/runs/51323022874), Worker `e7e86874-2c1e-43ec-b2ca-072bc72924f4`). PR #1353 then merged as `1bb60cdb1da48f296ace8c9b9267cd740e62a8cb`; its merge-triggered deployment [#51323614513](https://github.com/guiltythreee/Limitless/actions/runs/51323614513) deployed Worker `9398d7ab-c95b-4ec7-915e-47bca547e51a`. The subsequent mainline deployment [#51323999852](https://github.com/guiltythreee/Limitless/actions/runs/51323999852), from source `9c5c20a4d9eb5a1b705a183db2af295107570a19`, deployed Worker `487168a8-d98d-4c2b-a32e-d0f70f0dcbe3` and verified the EPUB/PDF chapter modules plus Downloads registry in production. Documentation-only PRs #1355, #1358 and #1359 then merged as `8b68af5a0250702416a765b956719ded5af64c00`, `627647b4f52758fabc742f2a018eb3fc98feb151` and `fa0369f1f03dd148e7100270e796115cb11e7cb9`; they did not change the runtime. **Latest verified production Worker:** `487168a8-d98d-4c2b-a32e-d0f70f0dcbe3`.

- [PR #1349](https://github.com/guiltythreee/Limitless/pull/1349) merged as `a3ff9121ccc8c0e536bc2a16f3145bd2d7eb9c79`: real WO200 lecture-notes and past-paper PDF importer coverage.
- [PR #1351](https://github.com/guiltythreee/Limitless/pull/1351) merged as `cd3222209f497e564e0ade53a4e452bcfa30d5c3`: expanded real-PDF corpus diagnostics.
- [PR #1354](https://github.com/guiltythreee/Limitless/pull/1354) merged as `5d70c9c6f08fe2f2efd3f13877e461a754369c9d`: corrected Part-heading detection using real PDF.js geometry and regression coverage.
- The five generated static-export PRs are merged: [Statistics #1336](https://github.com/guiltythreee/Limitless/pull/1336), [Probability #1337](https://github.com/guiltythreee/Limitless/pull/1337), [Linear Algebra #1338](https://github.com/guiltythreee/Limitless/pull/1338), [Metallurgy #1341](https://github.com/guiltythreee/Limitless/pull/1341), and [Logical Reasoning #1350](https://github.com/guiltythreee/Limitless/pull/1350).
- [PR #1353](https://github.com/guiltythreee/Limitless/pull/1353) merged as `1bb60cdb1da48f296ace8c9b9267cd740e62a8cb`: mobile EPUB chapter-export acceptance. Its exact-head test and Agent evidence passed; its PR-level deploy job was skipped because it is acceptance-only.
- The merge-triggered deployment [#51323614513](https://github.com/guiltythreee/Limitless/actions/runs/51323614513) passed and deployed Worker `9398d7ab-c95b-4ec7-915e-47bca547e51a`; the subsequent mainline deployment [#51323999852](https://github.com/guiltythreee/Limitless/actions/runs/51323999852) deployed the latest Worker `487168a8-d98d-4c2b-a32e-d0f70f0dcbe3` and verified `/shared/epub/chapter-splitter.mjs`, shared PDF chapter modules, the Lectern offline manifest and Downloads adapter registry.
- All five `.source-commit` markers point to `5d70c9c6f08fe2f2efd3f13877e461a754369c9d`. The export PRs changed generated output and markers only; no source curriculum or learner data was rewritten.

## Real-PDF corpus and detector result

| Fixture | Pages | Final importer result |
| --- | ---: | --- |
| WO200 lecture notes | 45 | 12 chapter starts. |
| WO200 past-paper scan | 6 | Generic `Beginning` fallback; text-extractable exam collection with no embedded outline, not a chaptered-book accuracy fixture. |
| WO200 Test 1 bottom-up guide | 12 | Five starts on physical pages 1, 3, 6, 11 and 12. |
| WO200 Test 1 model answers | 3 | Generic `Beginning` fallback; no meaningful chapter hierarchy established. |

### Confirmed root cause and fix

PDF.js geometry showed:
- Page 1: actual Part 0 heading at 57.2% page height, 16 pt; overview prose mentioning Parts 0/1/2 at 82.5–84.4%, 9 pt.
- Page 3: actual Part 1 heading at 83.7%, 16 pt.
- Page 6: actual Part 2 heading at 34.5%, 16 pt.

The previous detector searched only the upper 40% of a page and had no minimum typography threshold for chapter candidates. It accepted the 9 pt Part 1 overview line first, advancing the sequence counter and suppressing the real Part 1 on page 3; it also missed Part 0 and Part 2 outside the top region.

PR #1354 now scans chapter/part candidates across page lines with a 1.1× median-font threshold, rejects same-size Part/Book overview prose unless it has heading-like form, permits an initial Part 0, and preserves Part/Book/Chapter labels. Appendix and numbered-subheading scans retain their prior top-region behavior. The real importer asserts zero-based starts `[0, 2, 5, 10, 11]` and the titles Part 0 through Part 4.

The existing architecture is unchanged: `pdf-importer.ts` owns PDF.js extraction and outline adaptation; `pdf-domain.ts` owns line geometry normalization; `shared/pdf/chapter-detection.mjs` owns detection; `shared/pdf/chapter-splitter.mjs` owns reviewed page ranges and export. No second parser, detector or splitter was introduced.

## Validation

- PR #1354 exact-head Lectern Tests [#51320238686](https://github.com/guiltythreee/Limitless/actions/runs/51320238686) passed, including 13 shared detector tests, the legacy `test-detect.mjs` regression, the real importer chapter-map assertion, chapter acceptance, splitting, EPUB and offline coverage.
- Bookkeys TypeScript Migration, Bookkeys regression, Metallurgy regression, shared study engine, Node.js 26 compatibility, all five static-export builds, isolated asset-tree staging [#51320238791](https://github.com/guiltythreee/Limitless/actions/runs/51320238791), and Agent PR evidence [#51321169503](https://github.com/guiltythreee/Limitless/actions/runs/51321169503) passed.
- Mainline Lectern Tests [#51321427356](https://github.com/guiltythreee/Limitless/actions/runs/51321427356) and Bookkeys TypeScript Migration [#51321427368](https://github.com/guiltythreee/Limitless/actions/runs/51321427368) passed after the detector merge.
- The five refreshed export PRs each passed their module builds, content-engine checks, worker/UI contracts, Agent evidence and isolated Cloudflare asset-tree validation before merge.
- Mobile EPUB chapter-export acceptance PR #1353 passed its exact-head test, worker/UI contracts and Agent evidence.

## Production deployment and smoke verification

**Deployment:** [run #51323022874](https://github.com/guiltythreee/Limitless/actions/runs/51323022874) completed successfully.  
**Worker version:** `e7e86874-2c1e-43ec-b2ca-072bc72924f4`.  
**Production origin:** https://limitless.beyondthelimits.workers.dev

The freshness gate passed after all five exports were merged. Worker/static assets deployed successfully, and every production smoke step passed:

- Root homepage, five homepage scripts, 19 published routes, anonymous dashboard denial and 14 excluded paths.
- Downloads-manager production route and worker contract.
- MT200 Papers I–IV: 22, 22, 22 and 21 questions respectively, each with matching model solutions.
- Existing Open Source tooling smoke: seven routes/assets verified; no new labs were added.
- Maths Trainer production experience and progress-backup round trip.
- Production search index: 366 documents, including six searchable CP/ICPC lessons; production search route and shared checklist controller reachable.

No production deployment was attempted before validation. No PDF bytes, learner data, annotations, reading positions or storage schemas were changed by the detector fix or export refresh. Physical Android/iOS acceptance remains unverified.

**Next action:** extend chapter-detection accuracy coverage to representative publisher PDFs (front matter, appendices, unusual numbering, repeated headers/footers, scanned/low-text pages and inconsistent typography). Do not rebuild the splitter or change storage contracts.

---


**Production deployment:** [Deploy run #51280790454](https://github.com/guiltythreee/Limitless/actions/runs/51277954069)  
**Deployed Worker version:** `58a9e24f-b62b-43a6-acd9-690050fd98e7`  
**Deployed main commit:** `3a0c0bee20a067fd0d77dcd2395cb085f64a1e59`

## Codeforces offline compiler connected — 23 December 2026

- Branch `claude/codeforces-local-compiler` (builds on PR #1251). The workspace now offers a one-time compiler download (about 42 MB), then compiles, runs and stress-tests C++17 on the device, including offline.
- Fixed: `bits/stdc++.h` failed to compile because `<csignal>` needs `_WASI_EMULATED_SIGNAL`.
- Verified in Chromium: 35 compiler checks, plus download, offline reload, run, compile error, crash, stress mismatch and removal.
- Not verified: real phones or low-memory devices, Firefox and Safari. PBDS is not supported.

## Lectern mainline changes

- PDF chapter detection and browser-storage durability: [PR #1265](https://github.com/guiltythreee/Limitless/pull/1265), merged as `9b7b6b5a8ecf0c52fba7b2aeb9bc97ca8e5f097b`. Extends printed-contents matching and adds best-effort persistent-storage requests, quota estimates and explicit storage-write failure handling.
- Offline reader application shell: [PR #1274](https://github.com/guiltythreee/Limitless/pull/1274), merged as `cc968982887455e665072dc3a43297b28e4d9d48`. The Lectern-scoped worker caches reviewed application assets only.
- EPUB reader and format-aware persistence: [PR #1275](https://github.com/guiltythreee/Limitless/pull/1275), merged as `b34232878985bebf58596da82872581f47c15e52`. Reuses Bookkeys' parser and local EPUB.js/JSZip bundles; adds CFI reading positions, EPUB annotations, version-4 backups and offline app-shell coverage.
- The five protected static exports were rebuilt from the EPUB merge source and merged through their generated-output PRs: [#1267 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/1267), [#1268 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/1268), [#1269 Metallurgy](https://github.com/guiltythreee/Limitless/pull/1269), [#1270 Probability](https://github.com/guiltythreee/Limitless/pull/1270), and [#1272 Statistics](https://github.com/guiltythreee/Limitless/pull/1272). All five `.source-commit` markers point to `b34232878985bebf58596da82872581f47c15e52`.

## Production verification

- The freshness gate passed for all five static exports. Static asset exclusion, content registry, published routes, Studies/navigation interoperability and search-index compatibility passed.
- The local pinned `pdf-lib@1.17.1` browser asset and licence were built and included.
- The exact-version production smoke verified the Lectern route, PDF viewer assets, all 12 EPUB/offline reader assets, study routes, Codeforces/provider assets, excluded build/source assets and Open Source tooling assets.
- Maths Trainer production experience and progress-backup round-trip passed; the production search index contains 366 documents, including six CP/ICPC lessons.
- The production release smoke in [run #51280790454](https://github.com/guiltythreee/Limitless/actions/runs/51280790454) passed against deployed Worker `58a9e24f-b62b-43a6-acd9-690050fd98e7` and verified all 12 EPUB runtime, parser, vendor licence/version and offline-shell assets. [PR #1277](https://github.com/guiltythreee/Limitless/pull/1277) preserves these checks as regression coverage.

## Offline and data boundary

- Lectern automatically caches its reviewed reader application shell after a successful online visit. The service worker is scoped to `/tools/lectern/`.
- PDFs, EPUBs, annotations, attachments, reading progress, course content, account state and API responses are not copied into Cache Storage. User documents and progress remain in Lectern's existing local stores.
- Authentication, Supabase sync and other network-dependent services remain online-only. This is offline application availability, not bulk content download or cloud-sync availability.
- Existing PDF reading, annotated-PDF export, EPUB CFI annotations and version-1 through version-4 backup compatibility remain covered by the Lectern test workflow.
- Real Android/iOS Appium execution remains unverified. The optional Appium harness now covers EPUB chapter export in browser automation; physical-device execution and OS file-picker validation remain outstanding.

---

## Combinatorics: five further lessons (2026-12-23)

Base `446dff71`, branch `claude/combinatorics-five-lessons`. Published Stars and bars, Inclusion–exclusion, Recurrence relations, The pigeonhole principle and Generating functions (9 of 9 outlined topics), each with a figure, practice with hints and solutions, and a 3-question check. Passed locally: learner-facing boundary, reference registrations, parity, academic directories, site-nav and search-index checks; phone-width render of all five. Pending: subject-owner review of the mathematics, framework mapping, production check.

## Delivered

- Annotated PDF export: [PR #1243](https://github.com/guiltythreee/Limitless/pull/1243), merge commit `32ba633ab53967072765e7e907c6ec8055fd06a2`.
- Safe additive Notes/Highlights import: [PR #1240](https://github.com/guiltythreee/Limitless/pull/1240), merge commit `326263662dcb740a4070d348914abf383e82ded8`.
- Metallurgy static export: [PR #1252](https://github.com/guiltythreee/Limitless/pull/1252), merge commit `0716367871004ad4a0f9662b25cbfd98af73d77c`.
- Logical Reasoning static export: [PR #1253](https://github.com/guiltythreee/Limitless/pull/1253), merge commit `31b323f7730d38298cdd22b83af756a909fad9c0`.
- Linear Algebra static export: [PR #1254](https://github.com/guiltythreee/Limitless/pull/1254), merge commit `d1a3e8b4bfbebd66acd5002c3f397e96330665fd`.
- Statistics static export: [PR #1255](https://github.com/guiltythreee/Limitless/pull/1255), merge commit `b57b8e7b85d884fc23042401f05975ab4aeec4b4`.
- Probability static export: [PR #1256](https://github.com/guiltythreee/Limitless/pull/1256), merge commit `57c374618d6ff7e7156abcfaf1936868b7e3bed0`.
- Production smoke readiness and dynamic-import contract corrections: [PR #1260](https://github.com/guiltythreee/Limitless/pull/1260) and [PR #1261](https://github.com/guiltythreee/Limitless/pull/1261).

## Data integrity and release safety

- The five generated exports changed only their published static module outputs and source-commit markers. No source curriculum, learner progress, IndexedDB schema, Supabase records or user-generated data was rewritten.
- The generated module source inputs had not changed since the export source commit `32ba633ab53967072765e7e907c6ec8055fd06a2`; the intervening mainline work was Lectern and documentation/CI work. The existing deterministic build-ID contracts and clean rebuild checks passed.
- Existing exports remain recoverable through Git history. No production freshness gate was bypassed.
- Lectern uses the existing annotation stores, shared PDF loader and local pinned `pdf-lib@1.17.1` browser bundle with its MIT licence. No runtime CDN dependency or new hosted storage service was added.
- Notes/Highlights import remains additive and transactional. The original PDF, reading progress, problem ticks and book lists are not overwritten.

## Final production verification

All jobs in [release run #51165572522](https://github.com/guiltythreee/Limitless/actions/runs/51165572522) passed:

- Exact source/export freshness and static asset exclusion policy.
- Content registry, published routes, Studies/navigation interoperability and search-index compatibility.
- Local pdf-lib packaging and licence retention.
- Cloudflare Worker deployment and exact deployed-version capture.
- Five study module routes, Metallurgy MT200 routes, Codeforces execution-provider/stress/offline assets, and excluded source/build assets.
- Open-source tooling production assets.
- Maths Trainer production browser acceptance: **9/9 tests passed**, including export/import of retention metadata without replacing existing progress, keyboard/mobile first-use, adaptive practice, inconclusive confirmation history, offline pack reload and progressive hints.
- Production search index: **366 documents**, including six searchable CP/ICPC lessons.

The deployed Worker version was `6a3d814a-8f0f-4324-9451-965ad913de5e`. Static exports have no known release blocker. Lectern PRs #1265 and #1274 are merged after this deployed source commit; they still require a post-merge production deployment and exact-version smoke test.

---

# Historical checkpoint — Lectern annotation export/import merged; pre-release state — 23 December 2026

**Annotated PDF export:** [PR #1243](https://github.com/guiltythreee/Limitless/pull/1243), merge commit `32ba633ab53967072765e7e907c6ec8055fd06a2`.

**Safe Notes/Highlights import:** [PR #1240](https://github.com/guiltythreee/Limitless/pull/1240), merge commit `326263662dcb740a4070d348914abf383e82ded8`.

- Lectern exports a separate annotated PDF copy. Saved highlights and notes are placed using PDF.js viewport transforms, including rotated pages and non-zero crop-box origins; the source PDF remains unchanged.
- A pinned `pdf-lib@1.17.1` browser bundle is built locally, preloaded from the same origin and shipped with its MIT licence. There is no runtime CDN dependency.
- Existing shared PDF chapter splitting uses the same local library. Offline Chromium acceptance covers annotated-PDF export and chapter splitting.
- Notes and Highlights JSON imports are additive. They validate format/version, known book IDs, annotation IDs and kinds; only newer matching records replace existing ones. Note attachments are restored only for accepted notes and declared attachment IDs.
- Annotation and attachment writes use one IndexedDB transaction. Failed imports cannot leave partially imported annotations or attachments; reading progress, problem ticks, book lists and source PDFs are not overwritten.
- No new database schema, remote storage service or competing annotation store was introduced. Existing Lectern tracker, sanitizer, IndexedDB stores, shared PDF loader and Chromium harness remain the owners.

## Exact-head validation

- PR #1243 Lectern Tests: [#51156462131](https://github.com/guiltythreee/Limitless/actions/runs/51156462131); non-production static stage: [#51156461386](https://github.com/guiltythreee/Limitless/actions/runs/51156461386); Agent PR evidence: [#51157657064](https://github.com/guiltythreee/Limitless/actions/runs/51157657064).
- PR #1240 Lectern Tests, including annotation import and offline Chromium acceptance: [#51158567518](https://github.com/guiltythreee/Limitless/actions/runs/51158567518); Bookkeys TypeScript migration: [#51158567398](https://github.com/guiltythreee/Limitless/actions/runs/51158567398); open-source tooling validation: [#51158568165](https://github.com/guiltythreee/Limitless/actions/runs/51158568165); five-module static staging and isolated asset-tree verification: [#51158567363](https://github.com/guiltythreee/Limitless/actions/runs/51158567363); Agent PR evidence: [#51160065531](https://github.com/guiltythreee/Limitless/actions/runs/51160065531).
- Mainline Lectern Tests after both merges passed: [#51160195482](https://github.com/guiltythreee/Limitless/actions/runs/51160195482).
- The non-production stage built and staged the local Lectern PDF library, verified all five module exports and the isolated asset tree, and completed a Wrangler dry run. It did not deploy.

## Production release gate at this historical checkpoint (superseded by the current release above)

At the time of this checkpoint, no production deployment of these two changes had occurred. Automatic deployment [run #51160375566](https://github.com/guiltythreee/Limitless/actions/runs/51160375566) correctly stopped at the generated-export freshness gate. The five published static exports are stale relative to current source inputs:

- Metallurgy — [PR #1252](https://github.com/guiltythreee/Limitless/pull/1252)
- Logical Reasoning — [PR #1253](https://github.com/guiltythreee/Limitless/pull/1253)
- Linear Algebra — [PR #1254](https://github.com/guiltythreee/Limitless/pull/1254)
- Statistics — [PR #1255](https://github.com/guiltythreee/Limitless/pull/1255)
- Probability — [PR #1256](https://github.com/guiltythreee/Limitless/pull/1256)

These generated-export PRs must be validated and merged before the normal freshness-gated release can deploy. Do not bypass the gate. After deployment, run read-only production smoke with `LIMITLESS_EXPECT_LECTERN_PDF_LIB=1` against the exact deployed Worker version.

---

# Current checkpoint — Lectern complete backups bounded and deployed — 22 December 2026

**Merged PR:** [#1218](https://github.com/guiltythreee/Limitless/pull/1218)  
**Merge commit:** `60dc8bd609b63016a747c3da865e0702842beff7`  
**Production deployment:** [run #51072316308](https://github.com/guiltythreee/Limitless/actions/runs/51072316308)  
**Deployed Worker version:** `2305e8ac-39a0-40af-a69b-9bca8a6841ec`

- Lectern now supports complete library backups containing problem progress, original PDFs, notes and selected attachments.
- Import/export bounds: 25 MiB per PDF or attachment, 50 MiB combined binary payload, and an approximately 69 MiB JSON import ceiling. Export checks stored binary sizes before base64 encoding; import checks file size before reading and validates decoded payload sizes before allocating or writing.
- IndexedDB files, annotations and attachments are replaced in one transaction. The previous localStorage progress snapshot is restored if the transaction fails; a failed or oversized import does not partially replace the library.
- Exact-current-head PR validation passed: Lectern unit + offline Chromium acceptance [#51071298830](https://github.com/guiltythreee/Limitless/actions/runs/51071298830), Bookkeys TypeScript migration [#51071298893](https://github.com/guiltythreee/Limitless/actions/runs/51071298893), non-production five-module static staging [#51071298850](https://github.com/guiltythreee/Limitless/actions/runs/51071298850), Agent PR evidence [#51071586597](https://github.com/guiltythreee/Limitless/actions/runs/51071586597), and backlog sync [#51071586659](https://github.com/guiltythreee/Limitless/actions/runs/51071586659).
- The merge triggered the repository's freshness-gated Cloudflare release. Production verification passed for the root homepage, five homepage scripts, 19 routes, anonymous dashboard denial, 12 excluded paths, Downloads Manager, all MT200 datasets, seven Open Source tooling assets, Maths Trainer production browser/progress-backup acceptance, and the production search index (364 documents).
- No new dependency, hosted storage service, compiler runtime, or separate backup architecture was introduced.
- Compatibility follow-up [PR #1228](https://github.com/guiltythreee/Limitless/pull/1228) merged as `8f0f1026ac9db8da8f69116017c7ae38c399819e`. It preserves local PDFs during legacy v1/v2 restore for retained books, rejects corrupt v3 payloads before storage mutation, and keeps ordinary local PDF imports unrestricted by backup-only limits. Exact-head Lectern, Bookkeys, Agent evidence and non-production staging passed.

---

## Compiler and stress workspace checkpoint — 22 December 2026

[PR #1250](https://github.com/guiltythreee/Limitless/pull/1250) contains durable candidate drafts and recovery. [PR #1247](https://github.com/guiltythreee/Limitless/pull/1247) builds on that work with the stress panel in the standalone coding workspace. Merge #1250 first and revalidate #1247 against the resulting main revision.

The workbench restores reference code and settings on this device. Actual browser compilation remains a separate prototype and repeated Judge0 execution remains disabled. Exact-head checks are required before either merge.

## Codeforces workspace and offline navigation

Separate virtual contests and coding workspace pages, problem-ID entry, and direct offline options for Codeforces and Math Trainer are proposed in this change. See [the handoff](./CP_WORKSPACE_NAVIGATION_HANDOFF.md) for validation and remaining limits.

## Codeforces submission history — PR #1241 (merged; 22 December 2026)

[PR #1241](https://github.com/guiltythreee/Limitless/pull/1241) merged as `bb0ea93d00107ed33762c17363948deaf859d1e9`. It adds up to five recent official verdicts, timestamps and languages per attempted problem from the latest 1,000 synced submissions, using the existing linked-account snapshot.

- Reuses the existing submission-state module and catalogue; no second history store was added.
- Detailed rows are preserved when storage permits; summary fallback remains available when detail storage fails. Older snapshots remain readable and pending verdicts remain distinct.
- Automated submission-state and browser fixture tests passed. Live account synchronization and manual accessibility review remain unverified.
- No production deployment was made.

## Codeforces verdict-aware learning analytics — PR #1245 (merged; 22 December 2026)

[PR #1245](https://github.com/guiltythreee/Limitless/pull/1245) merged as `a344a053b0110335e65989b5f11d17f7c2c19f5a`.

- Adds distinct-problem attempted/solved counts, rating-bracket and topic acceptance, recent verdict distribution and retry counts from official Codeforces history.
- Adds optional per-problem mistake categories and self-reported assistance attribution. Missing attribution remains unknown, not independent.
- Reuses `competition/learning-intelligence.mjs` and `shared/studies/intelligence.mjs`; no second mastery engine or storage layer.
- Weakness labels require at least five distinct problems and failures on at least two distinct problems. Recommendations appear only after complete official history and preserve Core → Popular → Recent → Niche catalogue order.
- Local/remote practice-test results are excluded; solve duration is not inferred from submission timestamps.
- Automated unit and browser fixture tests passed. Live linked-account synchronization and manual accessibility review remain unverified. No production deployment was made.

## Codeforces durable drafts — PR #1238 (ready for review; exact-head revalidation pending)

[PR #1238](https://github.com/guiltythreee/Limitless/pull/1238) extends the existing offline IndexedDB database to v3 for durable per-problem C++17 drafts, versions, recovery and conflict records. localStorage remains a compatibility/recovery mirror; no second database or cloud-sync key is introduced.

- The previous browser conflict test did not reliably hold the first tab's 450 ms autosave debounce; it could save the local edit before the second tab wrote. The audit now captures and cancels the pending debounce before the remote write so the test exercises a genuine stale-write race.
- A later run showed the offline workspace was not active when the test attempted the local edit. The offline-open handler now awaits the asynchronous workspace load and surfaces a blocked-draft failure instead of silently returning. The browser test asserts that the expected problem is active and emits workspace/status diagnostics if it is not.
- The branch has been synchronized with current main after the #1241 and #1245 merges. Exact-head P6/browser validation must pass before #1191 is considered complete. No merge or production deployment has occurred.

## Codeforces differential stress workbench — PR #1247 (draft; current-main checks passed)

[PR #1247](https://github.com/guiltythreee/Limitless/pull/1247) implements the learner-facing #1192 workbench slice on top of merged #1197 engine and #1210 persistence. Closed #1242 and #1246 are superseded; their branches are retained as backups.

- Adds a collapsed candidate/reference workbench, guided array/matrix/string/tree/graph generators, bounded seed/iteration/time/execution controls, comparison mode, progress/cancellation, first-mismatch diagnostics and saved-counterexample replay.
- Reuses #1197's deterministic stress engine/generators, #1135's provider registry and #1210's existing custom-test store. No second engine, provider registry, database or test store.
- Repeated stress execution is local-only. The UI requires `requiresNetwork: false` plus dedicated-worker, abort-termination, output-limit and memory-limit capabilities. Judge0 is excluded from stress loops.
- The Chromium audit uses a deterministic test-only provider; this validates the UI and local-only boundary, not actual C++ compilation. The production run control remains disabled until the #1057 local compiler provider is integrated and validated.
- Automatic shrinking, durable reference/generator configuration and remote stress orchestration are not included.
- Current-main P6, Codeforces browser, static-asset, read-only production-smoke, site navigation, dashboard security/contracts, virtual-contest browser and Content Processing Engine checks passed. The Agent PR evidence gate is skipped while draft and must pass after ready-for-review. No production deployment was made.
- Hold merge until #1238 passes its durable-draft acceptance gate and merges, preserving #1191 → #1192 sequencing.

## Codeforces submission-state and Unsubmitted queue — 22 December 2026 (merged and validated)

[PR #1230](https://github.com/guiltythreee/Limitless/pull/1230) merged as `91e7029926ccbaa72ed6eebfa1e940b16d85b236`; [issue #1190](https://github.com/guiltythreee/Limitless/issues/1190) is closed. The implementation extends the existing Codeforces explorer and does not create a second catalogue or learner-progress store.

- Root causes in the prior explorer: the linked-account query stopped at 10,000 submissions; `TESTING` and null verdicts were ignored and could be mislabelled as no submission; unavailable/signed-out account state could make every problem appear Unsolved; and Attempted included already-solved problems.
- Linked-account history uses the existing `fetchAllCodeforcesSubmissions` client (1,000-item pages, stable-overlap verification, existing request throttling, 100-page safety cap and bounded abort). Only a completed full-history snapshot may establish Unsubmitted.
- Snapshot v2 persists `submittedKeys`. Legacy v1 snapshots are partial: known positive Attempted/Solved evidence remains available with a stale label, but Unsubmitted stays disabled. Without a linked account or usable history, status is Unknown; no problem is falsely marked Unsubmitted.
- State meanings: Unsubmitted = no submission in a complete history; Attempted = at least one submission but no current official Accepted verdict (including pending/TESTING); Solved = Codeforces `OK`; Revisit = explicit learner flag; Bookmarked = existing saved-problem flag. Fresh full sync recalculates current verdicts, so rejudges are reflected. Local compiler/test results never affect these states.
- Revisit is stored alongside bookmarks in the existing cloud-synced `limitless.competition.codeforces-problemset.v2` record. Existing rating, topic, difficulty, catalogue-tier, practice-session, draft, custom-test and note flows remain intact.
- Online reconnect and linked-account changes trigger a fresh history sync. Browser acceptance covers desktop/mobile tabs, keyboard activation, ARIA state, pending submissions, multiple attempts, rejudges, signed-out state, legacy partial snapshots, stale complete snapshots and reconnect refresh.
- **Exact-head validation passed** on PR head `d1a6fb16a6aaed5d87a43b2be69e1e11b7128b51`: P6 contracts/builds, Codeforces Core rating integrity, Open-source tooling/browser acceptance (including the submission-status audit), static export asset assembly, read-only production smoke, Agent PR evidence, site navigation, dashboard security/contracts, virtual-contest browser acceptance and Content Processing Engine.
- The production deployment job was skipped; no production deployment was made. The read-only production smoke passed against the existing Worker. After a separately approved deployment, the manual smoke workflow can verify the new module using `include_codeforces_submission_state_asset` and the exact deployed Worker version.
- **Remote Judge0 status:** production-origin POST CORS remains blocked in [PR #1066](https://github.com/guiltythreee/Limitless/pull/1066). No further diagnostic POSTs were sent. Do not claim remote execution works from the deployed browser until the provider response CORS policy is fixed. Browser-local compiler implementation is delegated separately and was not changed in this work.
- **Next workspace phase:** durable coding drafts and recovery, issue #1191. Keep compiler integration at Phase 6 of the delivery roadmap.

# Historical compiler research checkpoint — 22 December 2026

**Current Limitless main at the submission-state merge:** `91e7029926ccbaa72ed6eebfa1e940b16d85b236`  

> **Compiler-workstream boundary:** compiler implementation is delegated separately. Candidate comparisons below are retained as historical research, not current implementation instructions. Do not reopen broad candidate research or pull compiler work forward; follow Phase 6 of `docs/CODEFORCES_WORKSPACE_DELIVERY_ROADMAP.md` and the current compiler-agent handoff.

**Compiler evaluation:** [issue #1057](https://github.com/guiltythreee/Limitless/issues/1057)  
**Existing CPPBolt prototype:** [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059), still draft and not suitable for wholesale synchronization.  
**Prior compiler-audit PR:** [#1215](https://github.com/guiltythreee/Limitless/pull/1215) was based on an older main and is superseded by this current-main documentation update.

## Memory-limit refinement — guest cap proven; compiler cap needs reduction

A follow-up inspection of the archived [YoWASP/clang build recipe](https://github.com/YoWASP/clang/blob/develop/build.sh) found that its Clang/LLVM WebAssembly tools are linked with `-Wl,--max-memory=4294967296` (4 GiB). Correct the earlier shorthand that no compiler memory ceiling exists: the upstream recipe appears to set a hard 4 GiB linear-memory maximum, but that is not a practical per-run browser budget, and the exact pinned `@yowasp/clang@21.1.4-3` binaries' memory sections have not yet been inspected. A lower-cap rebuild is a possible experiment, subject to real compiler workload measurements.

Guest programs have a direct link-time cap path: append `-Wl,--max-memory=<bytes>` to the guest link. I tested the mechanism with the installed Clang 17/wasm-ld toolchain: a freestanding module linked with a 1 MiB maximum grew from 128 KiB to exactly 1 MiB; the next page-growth request returned `-1` and memory remained at 1 MiB. This validates generic wasm-ld behavior, not the exact Clang 21/WASI binary. The cpp·forge worker does not currently pass a per-run guest memory limit, so it still does not satisfy Limitless' provider contract.
Implementation ownership remains at the existing Codeforces execution-provider owner/boundary: adapt the cpp·forge Worker/WASI runtime behind that provider contract, pass the merged stress engine's memory budget through the existing execution context, and keep the current editor and `customTests` store unchanged.

**Updated resource disposition:** guest memory enforcement appears straightforward to prototype and test; compiler memory is currently capped at a generous 4 GiB by the upstream build recipe, pending verification of the exact pinned binaries and a lower-cap rebuild experiment. The independent compile/download timeout and unbounded pre-cap diagnostic buffer remain blockers. Output must be bounded before every append/decode/postMessage, not only at the final emit function.

## New candidate: cpp·forge / Clang-in-browser

- Re-audited [nothing12-glitch/cpp-forge](https://github.com/nothing12-glitch/cpp-forge) at source commit `d06d569694fec9360d97eef6f95c1f57b0f27023`. The MIT-licensed project vendors the MIT-licensed `devtoolry/clang-in-browser` worker and `devtoolry/tiny-wasi-host` runtime. It runs both Clang compilation and guest execution in one dedicated browser Worker. Unlike WASM-OJ's browser host, it does not require site-wide COOP/COEP headers.
- This is a better integration starting point than CPPBolt: compile is already off the UI thread and the guest has a minimal WASI host with no filesystem or network access. It is not a production-ready provider and its safety claims are incomplete.
- **Timeout gap:** the demo's 15-second timer is armed only after the Worker reports `ready`, so normal runs have no automatic compile/download deadline. The Stop control terminates the Worker, but user interaction is not a hard provider guarantee. The multi-case challenge path arms a timer earlier, but that does not fix the ordinary run path. Limitless must enforce an outer deadline from before Worker creation/postMessage through compile and execution, and terminate the Worker on expiry/abort.
- **Output gap:** the worker has a nominal 200,000-character `emit()` cap, but compiler output is first accumulated by `lineBuffered()` in a `pending` string until a newline arrives. A very long unterminated diagnostic can therefore grow without bound before the cap is applied. A hard byte budget must be enforced before every append, decode, buffer, and postMessage; stdout/stderr need one shared budget.
- **Memory gap:** the worker does not currently pass a per-run guest memory cap. Guest memory can be limited through `-Wl,--max-memory=<bytes>`; this was validated with local Clang 17/wasm-ld at 1 MiB (growth beyond the declared maximum returned `-1`). The archived YoWASP build recipe links the compiler tools with a 4 GiB maximum, but the exact pinned 21.1.4-3 binaries still need inspection and a lower-cap build must be benchmarked. Worker isolation alone is not a memory ceiling.
- **Toolchain/offline gap:** it downloads approximately 23 MB compressed from jsDelivr on first use, pinned to `@yowasp/clang@21.1.4-3`. The browser uses ordinary HTTP cache; no content-digest verification or Limitless service-worker/offline-library integration was found. The precompiled-header manifest checks compiler version consistency but not SHA-256. Limitless must pin and verify every compiler/runtime asset and cache it through its existing offline package/service-worker architecture.
- **Compatibility gap:** the project selects `-std=c++20`, not GNU++17. Its generated `bits/stdc++.h` shim covers a useful set of standard headers, but it is Clang/libc++ targeting WASI rather than GCC/libstdc++; GNU PBDS and other GCC-specific behavior remain unsupported until proven. The candidate has no dedicated automated test script/test suite in its package manifest. Run the exact Limitless GNU++17 corpus against native GCC and classify unsupported constructs explicitly.
- **License:** cpp·forge and its vendored worker/WASI host are MIT according to its repository notices. Its notices identify the downloaded YoWASP Clang package as ISC and LLVM/Clang/LLD as Apache-2.0 with LLVM exception, with libc++/WASI sysroot carrying additional licenses. npm currently presents conflicting license metadata: the package README says Apache-2.0 while the package sidebar says ISC; the upstream YoWASP repository is archived. Treat the package-level rights and bundled component notices as a release gate; do not redistribute the toolchain until the exact package contents and licenses are reconciled. This remains distinct from the MIT license on the wrapper project.
- **Disposition:** highest-priority isolated prototype candidate so far. Borrow the Worker/WASI integration pattern, not its editor, UI, task model, or storage. A Limitless spike must implement complete-operation timeout, hard output limits, enforceable compiler/guest memory ceilings, content-digest verification, existing offline-cache integration, and GNU++17 compatibility evidence before registering the provider.

## Existing alternatives — disposition unchanged

- **CPPBolt** at upstream `41257b1ca152d5f78ba386adf21389610e4b1540`: compile runs synchronously on the caller thread; output accumulation and memory ceilings are not safe; standard-library and GNU PBDS gaps remain. Not production-ready.
- **WASM-OJ / forge** at source tree `64c9665037e001f36e3ead976a658ea4adda8dc7`: strongest explicit deterministic resource-metering architecture, but browser deployment requires COOP `same-origin`, COEP `require-corp` and CORP `same-origin`; current Limitless worker/wrangler configuration does not supply them. Its package Node engine and Clang/libc++ WASI profile also require compatibility work. Borrow selectively; do not adopt its full SDK or storage model.
- **YoWASP** licensing discrepancy remains unresolved as described above. No paid or hosted compiler infrastructure is approved or provisioned.

## Product and architecture constraints

- Keep the agreed hybrid direction: browser-local WASM for offline practice, optional Judge0-compatible remote execution for online use.
- Reuse the existing `codeforces-execution.js` provider boundary, existing editor and `customTests` IndexedDB store, existing service-worker/offline-package architecture, and merged stress engine. Do not add a second editor, progress store, custom-test store, provider registry, or hosted service.
- The merged stress engine requires dedicated-worker isolation, termination on abort, hard output limits and hard memory limits. Capability declarations are a gate, not proof.
- No compiler runtime, production route, dependency, learner-facing UI, or new infrastructure was added by this evaluation. Judge0 POST CORS blocker [#1066](https://github.com/guiltythreee/Limitless/pull/1066) remains independent and unresolved; do not send more diagnostic submissions while it is open.

## Next acceptance gate

Build a disposable, non-production provider spike from the cpp·forge worker/WASI approach. First implement an outer deadline covering download, compilation and execution; bounded streaming output; and a defensible compiler/guest memory limit. Then pin/checksum all assets, integrate with existing offline caching, and run the full GNU++17/native-GCC differential corpus in supported browsers. If memory cannot be enforced in the browser, fail closed or use the approved optional remote provider for those runs; never claim the provider satisfies the stress contract.

---

# Current checkpoint — Codeforces statement math deployed — 22 December 2026

- [PR #1173](https://github.com/guiltythreee/Limitless/pull/1173) merged as `cbd99c2aa9034c263920a06535029370a7220e44`: Codeforces statement math now uses the existing KaTeX 0.16.9 renderer for online and saved offline statements.
- [PR #1195](https://github.com/guiltythreee/Limitless/pull/1195) merged as `beba9369e5dc7f568f8bc641f27d96d2e0db326c`: the Codeforces service worker now caches the KaTeX renderer, auto-render extension, stylesheet and every font referenced by the stylesheet. Cold offline Chromium acceptance verifies math remains formatted after reopening a saved problem.
- Exact-head #1195 validation passed: Codeforces P6 [#51054771989](https://github.com/guiltythreee/Limitless/actions/runs/51054771989), Open Source tooling/browser audit [#51054772464](https://github.com/guiltythreee/Limitless/actions/runs/51054772464), Agent evidence [#51054772104](https://github.com/guiltythreee/Limitless/actions/runs/51054772104), site navigation [#51054771929](https://github.com/guiltythreee/Limitless/actions/runs/51054771929), Content Processing Engine [#51054771978](https://github.com/guiltythreee/Limitless/actions/runs/51054771978), Virtual Contests browser acceptance [#51054771851](https://github.com/guiltythreee/Limitless/actions/runs/51054771851), and static staging [#51054771910](https://github.com/guiltythreee/Limitless/actions/runs/51054771910).
- Production deployment succeeded from #1195 merge: Worker version `70756ce2-ebb5-4a70-8461-242edc7c2782`, deployment workflow [#51056088625](https://github.com/guiltythreee/Limitless/actions/runs/51056088625). Production static-asset verification included the Codeforces practice, execution-provider and offline-service-worker assets; the provider-asset flag was enabled. The 19-route static smoke, Open Source tooling smoke and production search verification passed.
- No Codeforces catalogue, problem ratings, offline package schema, drafts, custom tests, execution provider semantics or learner progress were changed by the math-rendering work.

---

# Current checkpoint — Codeforces stress counterexample persistence — current main — 22 December 2026

**Implementation branch:** `reconcile/codeforces-stress-counterexamples-mainline-safety-20261222`
**Merged PR:** [#1210](https://github.com/guiltythreee/Limitless/pull/1210)
**Merge commit:** `f4b30e7368281b6953be8cecd25d7707ed7ead93`
**Base:** `6a920a717e14282870c54841b5d81e3e0aa805c4`
**Preserved source branch:** `reconcile/codeforces-stress-counterexamples-current-main-20261222`
**Known-good backup:** `backup/codeforces-stress-persistence-pre-20261222`

- Reconciled the counterexample-persistence implementation onto current `main`, including the new stress-engine safety contract. The engine now requires dedicated-worker isolation, termination on abort, hard output limits and hard memory limits before any local provider can run differential stress.
- Reuses the existing `customTests` IndexedDB store and custom-test replay flow. Confirmed mismatches save the exact input, reference output, seed/iteration label and comparison mode; invalid/non-mismatch receipts and iterations outside 0–999 are rejected.
- Editing an explicit empty-output counterexample preserves that comparison until the learner changes the expected-output field.
- Adds static practice contracts and Chromium acceptance for persistence, problem scoping, explicit empty expected output, edit preservation, invalid receipt/iteration rejection, cleanup and exact-mode replay.
- No compiler runtime, stress UI, new datastore/schema, network execution or paid service is introduced. Mainline deployment [#51066198814](https://github.com/guiltythreee/Limitless/actions/runs/51066198814) succeeded and published the persistence API as dormant code; deployed Worker version `65318364-f8ab-4c2d-8483-6219ed7ade9d` passed the Codeforces route/provider asset checks. No learner-facing stress controls or local compiler were enabled.
- **Merged and validated:** P6 Codeforces practice contracts passed (run `51065396390`); Chromium practice/offline-library and open-source tooling passed (run `51065397196`); all five non-production static exports and Cloudflare asset-tree assembly passed (run `51065396428`); dashboard security/contract tests passed (run `51065396499`); Agent PR evidence gate passed (run `51065438038`).

---

# Current checkpoint — Codeforces differential stress engine merged — 22 December 2026

**Merged PR:** [#1197](https://github.com/guiltythreee/Limitless/pull/1197)  
**Merge commit:** `5632f03ae6237cd152cabede47efdc700b3ac045`  
**Exact tested PR head:** `c874ac0b3174477a09c3a3545ee443b6824b79b3`  
**Scope:** dormant provider-neutral differential stress engine, structured generators and hard-resource provider contract; no learner UI or compiler runtime integration.

- Merged the seeded candidate/reference stress orchestrator and bounded array, matrix, string, tree and graph generator templates. The engine uses the existing provider contract, runs both programs through the same provider, rejects network providers before sending source/input, and returns a replayable first mismatch.
- The capability declaration is a gate, not proof: the future local provider must independently test actual worker termination, output truncation and memory-ceiling enforcement before advertising these guarantees.
- [PR #1206](https://github.com/guiltythreee/Limitless/pull/1206) merged the hard-resource contract: a local stress provider must declare dedicated-worker isolation, termination on abort, output-cap enforcement and memory-cap enforcement. The engine now passes each reference/candidate run its time, output and memory budgets (256 MiB default memory; 512 MiB hard ceiling). The first exact-head P6 run exposed a cross-realm array assertion in the test harness; after normalizing with `Array.from`, the exact-head P6, Agent PR evidence and repository-wide browser-quality, workflow-security, OSV and integration-health checks passed.
- **Test evidence:** documentation-only change; exact two-file diff and readback were verified. No application tests are applicable because no runtime or source behavior changed.
- Exact-head P6 contract tests passed, including stress-engine and generator tests. Repository-wide browser-quality, workflow-security, OSV, Python verifier and integration-health checks passed on the PR head.
- The Agent PR evidence gate did not pass for #1197. The original draft run skipped; post-merge run [#51061080342](https://github.com/guiltythreee/Limitless/actions/runs/51061080342) failed on missing evidence sections, and run [#51061384069](https://github.com/guiltythreee/Limitless/actions/runs/51061384069) later failed because the Validation section lacked substantive test/inspection prose. The PR description was amended after merge, but the merged PR cannot retroactively earn a passing gate. Treat this as a process-gate miss.
- Mainline deployment [run #51061137520](https://github.com/guiltythreee/Limitless/actions/runs/51061137520) completed successfully, including static export freshness, asset exclusion, deployed Codeforces provider/routes, Maths Trainer production experience and production search-index checks. This deployment publishes the merged mainline revision; it does not enable stress testing in the learner workspace.
- The feature is not yet usable by learners: no candidate/reference editor controls, generator builder UI, saved stress-session history, counterexample persistence/shrinking, or browser acceptance for the complete flow.
- The production workspace still has Judge0 CE as its only registered provider. Its actual browser-origin POST is blocked by a missing CORS response header ([#1066](https://github.com/guiltythreee/Limitless/pull/1066)); do not use remote Judge0 for bulk stress loops. The browser-local compiler prototype [#1059](https://github.com/guiltythreee/Limitless/pull/1059) remains draft due unresolved package redistribution/licensing scope and real-device storage/eviction validation.
- Next integration must use a local provider that can guarantee worker termination on cancellation/timeouts and enforce output/memory limits, add the learner-facing workflow to the existing editor, and persist failing inputs through the existing `customTests` IndexedDB store. No parallel storage, public remote stress loop, paid service, or new hosted infrastructure is authorized.

Related product work: [#1192](https://github.com/guiltythreee/Limitless/issues/1192), integrated roadmap [#1194](https://github.com/guiltythreee/Limitless/issues/1194), compiler/provider boundary [#1057](https://github.com/guiltythreee/Limitless/issues/1057), draft durability [#1191](https://github.com/guiltythreee/Limitless/issues/1191).

---


# Current checkpoint — Lectern annotation exports merged — 22 December 2026

- [PR #1182](https://github.com/guiltythreee/Limitless/pull/1182) merged as `61e91e9acb354e45c69cb2b23a1736aa2a1c2bdd`. Notes/Highlights workspaces now distinguish failed annotation reads from genuine empty lists, and exact-head Chromium acceptance verifies keyboard activation and 390px workspace overflow.
- [PR #1183](https://github.com/guiltythreee/Limitless/pull/1183) merged as `e7f5f7c978a90cdfbb9923fbe9695fd62c2a2271`. Lectern now exports Notes and Highlights separately as JSON; Notes can include attachments, Highlights preserve page-relative geometry, and markers are excluded. Full-library backup/import remains a separate format.
- Exact-head #1183 validation passed: Lectern Tests [#51051622311](https://github.com/guiltythreee/Limitless/actions/runs/51051622311), Bookkeys TypeScript migration [#51051622097](https://github.com/guiltythreee/Limitless/actions/runs/51051622097), non-production static export staging [#51051622112](https://github.com/guiltythreee/Limitless/actions/runs/51051622112), Open Source tooling [#51051622782](https://github.com/guiltythreee/Limitless/actions/runs/51051622782), and Agent evidence [#51051766676](https://github.com/guiltythreee/Limitless/actions/runs/51051766676).
- PR #1174 also merged as `41296e70ab885a1495f634d0969b11c0a84b03af`, keeping annotation-save failure warnings persistent. All three Lectern improvements preserve device-local PDFs, annotations, attachments and progress.
- Production deployment remains freshness-gated. The automatic release dispatch after #1182 did not publish while Logical Reasoning and Linear Algebra generated exports were stale; later merge-time deployment checks must be read before claiming these source changes are live.
- PR #1166 remains draft: full-PDF backup/restore still needs bounded preflight, malformed/oversized payload validation, rollback-safe restore and quota-failure acceptance.

---

# Current checkpoint — Lectern workspace failure-state correction — 22 December 2026

## Merged reliability and reader work

- [PR #1165](https://github.com/guiltythreee/Limitless/pull/1165) merged as `b6e3e77eb14a959fba524854a2e304207f4bb060`: annotation-list read failures no longer block PDF reading or silently masquerade as an empty list.
- [PR #1167](https://github.com/guiltythreee/Limitless/pull/1167) merged as `029437a4c8c944e45c5066ee5f2d7a0193e317eb`: attachment read and delete failures are reported without discarding note references.
- [PR #1171](https://github.com/guiltythreee/Limitless/pull/1171) merged as `f3e66038672c75993bcc20198febc89d232f4d8f`: Read, Highlights and Notes workspaces, original-page navigation, and mode-specific tools.
- [PR #1174](https://github.com/guiltythreee/Limitless/pull/1174) merged as `41296e70ab885a1495f634d0969b11c0a84b03af`: local annotation save failures now retain a persistent warning that the latest edits may be lost.
- [PR #1182](https://github.com/guiltythreee/Limitless/pull/1182) merged as `61e91e9acb354e45c69cb2b23a1736aa2a1c2bdd`. It corrects the workspace helper call, tests failed-read versus true-empty and partial-session states, and verifies saved-note navigation, keyboard activation and mobile workspace overflow. Exact-head Lectern Tests [#51051056577](https://github.com/guiltythreee/Limitless/actions/runs/51051056577), Agent evidence [#51051056575](https://github.com/guiltythreee/Limitless/actions/runs/51051056575), static staging [#51051056674](https://github.com/guiltythreee/Limitless/actions/runs/51051056674), and Bookkeys migration [#51051056568](https://github.com/guiltythreee/Limitless/actions/runs/51051056568) all passed. PRs #1177 and #1181 were closed unmerged as superseded; their tested work is preserved.
- These are source/CI changes. The last documented production Worker remains `dee0e06d-67a5-4f6d-a5af-da861869cdc9`; no deployment of the later reader workspace changes is claimed.
- [PR #1166](https://github.com/guiltythreee/Limitless/pull/1166) remains draft because complete-PDF backup/restore still needs bounded preflight, malformed/oversized payload validation, rollback-safe restore and quota-failure acceptance.


## Compiler tooling migrations — TypeScript 7.0.2

- [PR #1169](https://github.com/guiltythreee/Limitless/pull/1169) merged as `e97299ac5c2ee578c0c076b8cdf63d6726d4e11c`, migrating Linear Algebra development tooling from TypeScript 5.9.2 to 7.0.2.
- [PR #1168](https://github.com/guiltythreee/Limitless/pull/1168) merged as `dca596901dfed986dd8c76bb6f6a1e0ce007b7e6`, applying the same migration to Logical Reasoning.
- Both packages use the TypeScript 7 CLI for isolated CommonJS emit in store regression tests and curriculum validators. `--noCheck` is limited to the emit step; normal module builds type-check and integration tests still execute the real stores.
- Exact-head package builds, Open Source tooling/security/browser validation, isolated static staging and Agent evidence passed for both PRs. These are compiler/test-tooling changes only; no production deployment or learner-data migration occurred.

## Current checkpoint — Calculus Limits depth revision — PR #1180

- [PR #1180](https://github.com/guiltythreee/Limitless/pull/1180) is open on current-main-reconciled branch `feat/calculus-accessible-limits-figures-mainline-20261222`. It preserves the newer Calculus objective panel and lesson-navigation module while adding ten ordered Limits sections, 20 practice problems (18 core and 2 optional enrichment), 12 annotated figures and responsive/accessibility tests.
- The composition counterexample is corrected; the geometric sine squeeze states (0<|x|<\pi/2) and radian measure; curriculum tests pin the 20/18/2 counts, hints and 12-figure set.
- Reference baseline: OpenStax *Calculus Volume 1* §§2.2, 2.3, 2.5 and 4.6; MIT 18.01 *Single Variable Calculus* (Fall 2005). Exact links and section mapping are recorded in `docs/CURRICULUM_REAUDIT_2026-12-21.md`.
- Desktop/mobile, light/dark screenshots were generated and visually inspected from artifact [#17544395537](https://github.com/guiltythreee/Limitless/actions/runs/51050344532). The UI rendering is sound; the browser-quality run then exposed a test-navigation issue because the current-main lesson disclosure auto-closes after topic selection. The audit now reopens it before each topic, and exact-head validation is pending.
- The model cold-solved all 20 problems and independently recomputed displayed numerical examples. This is not independent human subject approval; a qualified human reviewer remains a merge blocker.
- Original PR #1097 was closed unmerged after its `calculus/index.html` overlap was reconciled; its branch is preserved. No production deployment is authorized by PR #1180.


---

# Current checkpoint — Codeforces Core live-rating integrity gate merged — 22 December 2026

**Core gate merge commit:** `4f81a9b66a396b4e25f7d0a1ec5e025495c33a4b`.
**Merged implementation:** [PR #1159](https://github.com/guiltythreee/Limitless/pull/1159), commit `4f81a9b66a396b4e25f7d0a1ec5e025495c33a4b`.
**Known-good pre-change backup:** `backup/codeforces-core-rating-gate-pre-20261222`.
**Superseded original PR:** [#1155](https://github.com/guiltythreee/Limitless/pull/1155) closed unmerged after its work was reconciled onto current main; the original branch remains preserved.

- The current Core seed and deterministic fixture contain **189 unique problem identities**.
- `scripts/audit-codeforces-core-live.mjs` verifies seed/fixture identity parity, duplicates, live problem presence, exact fixture-vs-official-API ratings, and Core-tier retention using the existing production `curateProblemset` selector.
- `.github/workflows/codeforces-core-rating-integrity.yml` runs deterministic selector contracts and the live audit for relevant PRs, weekly, and on manual dispatch. API failures fail closed after bounded retries.
- Exact-head validation passed: live rating integrity [#51040755173](https://github.com/guiltythreee/Limitless/actions/runs/51040755173) (all 189 pins); dashboard contracts [#51040755132](https://github.com/guiltythreee/Limitless/actions/runs/51040755132); Agent PR evidence [#51041219290](https://github.com/guiltythreee/Limitless/actions/runs/51041219290); static export staging [#51040755098](https://github.com/guiltythreee/Limitless/actions/runs/51040755098); and Open Source tooling/browser validation [#51040755597](https://github.com/guiltythreee/Limitless/actions/runs/51040755597).
- This is a CI-only integrity gate: it does not change runtime ranking, catalogue output, learner data, production routes or deployed assets. No production deployment was required.

---

# Current checkpoint — Codeforces Core live-rating integrity gate in progress — 22 December 2026

**Verified main base:** `7355fd02a7eafb163f58462627f150bd8d387f07`.
**Known-good backup branch:** `backup/codeforces-core-rating-gate-pre-20261222`.
**Implementation branch:** `feat/codeforces-core-rating-integrity-mainline-20261222`.

- PR #1150 is merged; the current Core seed and deterministic fixture contain 189 unique problem identities.
- The audit reads the existing Core seed and `auditedCore` fixture, fetches the official Codeforces problemset, compares every fixture rating with the live rating, and invokes the production selector against the same live payload to confirm each pin remains in the Core tier.
- A dedicated GitHub Actions workflow runs the deterministic selector test and live API audit for relevant PR changes, weekly, and on manual dispatch. API retrieval failures fail closed after bounded retries.
- This is a CI integrity gate only: no runtime selector, catalogue data, learner state, production route or deployment change.
- The first exact-head live audit passed on the prior feature branch: [run #51039768533](https://github.com/guiltythreee/Limitless/actions/runs/51039768533), confirming all 189 pins matched official ratings and remained in the production Core tier. This is prior-head evidence; the new mainline PR must pass exact-head checks independently.
- **Current PR:** to be opened from `feat/codeforces-core-rating-integrity-mainline-20261222` after the two documentation records and verifier files are reconciled on current main.

---

# Current checkpoint — catalogue, offline platform, exploration, Codeforces provider and Lectern resume release complete — 22 December 2026

**Production source commit:** `44f148b743cdc9cfc344f42071c8420351ac33e8`.
**Production:** Cloudflare Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9`, deployed by [run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699). The exact-version deployment smoke verified the Codeforces execution-provider asset and the Lectern viewer assets.

## Production release acceptance

- All five generated academic exports are current and deployed: Probability, Statistics, Linear Algebra, Logical Reasoning and Metallurgy.
- Production verified 19 routes, including `/explore/`, `/codeforces-red/`, `/downloads/`, `/metallurgy/mt200/` and `/metallurgy/mt200/practice/`.
- Interdisciplinary Exploration verified its page shell plus seven assets: theme CSS, site theme JS, Humanities CSS/JS, shared learner-experience CSS, graph data and graph traversal module.
- Codeforces catalogue, practice, execution-provider, offline-library, service-worker and CSS assets returned successfully; the latest release explicitly verified `/codeforces-red/codeforces-execution.js` against the newly deployed Worker version.
- PR [#1144](https://github.com/guiltythreee/Limitless/pull/1144) added per-book Lectern reading-position persistence, resume navigation and backup round-trip support; its exact-head browser tests passed and the release verified the published Lectern viewer assets.
- MT200 production data verified 87 questions with matching model solutions across four papers: 22, 22, 22 and 21 questions.
- Maths Trainer production browser/progress-backup acceptance passed 7/7. Production search index verified 364 documents, including six CP/ICPC lessons.
- Exact release: [#51032525082](https://github.com/guiltythreee/Limitless/actions/runs/51032525082).

## Merged product and infrastructure work

- [PR #1126](https://github.com/guiltythreee/Limitless/pull/1126) — Interdisciplinary Exploration hub, academic taxonomy projection and Humanities graph adapter.
- [PR #1130](https://github.com/guiltythreee/Limitless/pull/1130) — MT200 in-app practice papers and model-solution viewer; Chromium acceptance passed before export publication.
- [PR #1137](https://github.com/guiltythreee/Limitless/pull/1137) and refreshed export PRs [#1139](https://github.com/guiltythreee/Limitless/pull/1139), [#1140](https://github.com/guiltythreee/Limitless/pull/1140), [#1141](https://github.com/guiltythreee/Limitless/pull/1141), [#1142](https://github.com/guiltythreee/Limitless/pull/1142), [#1143](https://github.com/guiltythreee/Limitless/pull/1143) — all five static exports validated and merged through the shared protected-main publisher.
- [PR #1138](https://github.com/guiltythreee/Limitless/pull/1138) — Codeforces Core catalogue audit and expansion; exact-head P6, Open Source tooling and Agent evidence all passed before merge.
- [PR #1144](https://github.com/guiltythreee/Limitless/pull/1144) — per-book Lectern reading-position persistence, Continue reading navigation and backup round-trip; exact-head Chromium tests passed, and the release verified the published Lectern viewer assets.
- [PR #1149](https://github.com/guiltythreee/Limitless/pull/1149) — production smoke now explicitly verifies the Interdisciplinary Exploration route and graph assets.
- PRs [#1145](https://github.com/guiltythreee/Limitless/pull/1145)–[#1148](https://github.com/guiltythreee/Limitless/pull/1148) — Codeforces custom-test browser-audit race correction, isolated Judge0 audit submissions, production execution-provider verification and handoff documentation.

## Codeforces catalogue acceptance — PRs #1138 and #1150

- The live catalogue has **189 unique pinned Core keys** after PR #1150. The deterministic fixture contains the same 189 unique identities with explicit rating rows; the live API remains authoritative for ratings and tags.
- Tier order remains **Core → Popular → Recent → Niche**. Core entries sort by live solve count; Popular and Recent remain dynamic and freshness-aware.
- Rating bands remain 100 points below 1200, 200 points from 1200–1999, and 100 points from 2000 onward.
- PR #1150 expanded the curated Core set to 189 unique pins and closed the 900–999 coverage gap. Core coverage is now at least five standards in every exact 100-point band from 900 through 3500. The 900 band includes 1850-D and 1883-B; the 2900 band has six; every 3000–3500 band has at least five. The 200-point bands from 1200–1999 therefore contain at least ten Core entries apiece.
- The high-rating seed audit covers 2900–3500, including the currently popular 3300–3500 standards: 2122-G, 576-E, 700-E, 2135-E1, 1063-F; 1491-H, 843-D, 1827-E, 1630-F, 1119-F; and 2159-E, 1305-G, 1264-F, 2129-F1, 1707-E.
- Existing Popular quota (40), Recent quota (30), 250-per-rating cap, rolling freshness and topic-balanced Niche selection remain intact. Runtime ratings/tags still come from the live Codeforces problemset; solve count is a popularity proxy, not a substitute for editorial judgement.
- PR #1150 merged as `401e694280e50c1b953f564634d4ccac7b618437`; its current-main-synced P6/live audit passed [#51034577113](https://github.com/guiltythreee/Limitless/actions/runs/51034577113), Open Source tooling/browser validation passed [#51034577762](https://github.com/guiltythreee/Limitless/actions/runs/51034577762), and Agent PR evidence passed [#51034577092](https://github.com/guiltythreee/Limitless/actions/runs/51034577092). The exact live audit verified all 189 pins and five Core entries in every 900–3599 band. Production assets were included in release [#51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699).

## Remaining integration work

- [PR #1121](https://github.com/guiltythreee/Limitless/pull/1121) — Maths Trainer assessment consistency was merged as `764ed090cdeaf5b67e678ea6fb24016a0a6abd5a` on 22 December 2026. The prior stale-branch/non-mergeable warning is superseded.
- Bookkeys remains deliberately deferred while the HTML-to-Node migration is bypassed. Do not reintroduce a Bookkeys migration or new dependency as part of unrelated work.

---

# Current checkpoint — cross-section offline recovery acceptance complete — 22 December 2026

**Main:** `699f6fa908e5da356db4653e6268f223e34e5608`.
**Production:** Worker `927d54b7-ad8e-46db-a3d2-26c0d758eaa8`, version `4c8dde6b-60e7-40c6-a392-0127e9912615`, deployed and smoke-verified by [run #51014444007](https://github.com/guiltythreee/Limitless/actions/runs/51014444007).

## Previous Codeforces catalogue checkpoint — superseded by PR #1138 — 22 December 2026

> Historical snapshot only. Its 80-key Core count and stated 2000–3500 Core coverage gap were resolved by PR #1138; use the current checkpoint above.

**Current main:** `1afc5ec42fa743b9e137686a3b66980cd7079988`.
**Production Worker version:** `aefe5d20-f7dd-4795-aa10-a64c7a74955e`, deployed and smoke-verified by [run #51020352750](https://github.com/guiltythreee/Limitless/actions/runs/51020352750).

- [PR #1109](https://github.com/guiltythreee/Limitless/pull/1109) merged the live Core → Popular → Recent → Niche curation, rolling freshness, and the requested 100/200/100 rating brackets. The Core set now contains 80 unique `contestId-index` keys, including the 40 highest-solved 800-rated classics identified from Codeforces' rating-ascending problemset. Live problem ratings/tags still determine each pin's current bracket.
- [PR #1114](https://github.com/guiltythreee/Limitless/pull/1114) and [PR #1123](https://github.com/guiltythreee/Limitless/pull/1123) corrected statistics attribution: keyed `contestId-index` joins are authoritative, and positional fallback is rejected whenever an available identity component contradicts.
- [PR #1131](https://github.com/guiltythreee/Limitless/pull/1131) corrected four rating annotations in the deterministic Core fixture to match official Codeforces pages: 313-B and 456-A → 1100; 1056-D → 1600; 13-E → 2700. This was test-only; no live selector code changed.
- **Exact-head PR #1131 validation:** P6 [run #51019589796](https://github.com/guiltythreee/Limitless/actions/runs/51019589796), Agent PR evidence [run #51019589530](https://github.com/guiltythreee/Limitless/actions/runs/51019589530), and Open-source tooling/browser validation [run #51019590183](https://github.com/guiltythreee/Limitless/actions/runs/51019590183) all passed on head `403a663448490b6974e221cae6d3f912b41bcec3`. The P6 Codeforces contract job executed `catalogue-selection.test.mjs` and the integrated practice UI contract.
- **Production:** deployment [run #51020352750](https://github.com/guiltythreee/Limitless/actions/runs/51020352750) completed successfully for main `1afc5ec42fa743b9e137686a3b66980cd7079988`. Worker version `aefe5d20-f7dd-4795-aa10-a64c7a74955e` smoke-verified `/codeforces-red/` and the catalogue, practice, offline, service-worker and CSS assets; static-route checks and 7/7 Maths Trainer browser acceptance also passed.
- **Editorial boundary (historical):** this gap was closed by PR #1138, which added deterministic Core coverage in every 2000–3500 100-point band and expanded the unique Core set to 187 keys. The live selector still uses current ratings and solve counts; solve count remains a popularity proxy rather than a substitute for expert pedagogical judgement.

**Preservation:** `backup/codeforces-rating-fixture-audit-deployed-20261222` preserves the pre-documentation main `1afc5ec42fa743b9e137686a3b66980cd7079988`.

---

## Final Codeforces refresh recovery acceptance

- [PR #1125](https://github.com/guiltythreee/Limitless/pull/1125) merged as `699f6fa908e5da356db4653e6268f223e34e5608`.
- Extended the existing `tooling/web-quality/audit-codeforces-practice.mjs` browser test; no new test framework, workflow or runtime dependency.
- After simulated HTTP 503 refresh failure, the test reads the stored package, verifies its timestamp, statement and embedded image metadata remain intact, then opens the old statement and checks that the learner's local draft and custom tests remain available.
- It separately injects a one-shot `QuotaExceededError` into the Codeforces `problems` IndexedDB store during refresh, verifies the old package is unchanged, and clicks the actual storage-health **Retry save** action. The retry commits the staged replacement without changing the separate draft/custom-test stores.
- Exact-head Open Source tooling workflow passed [run #51012924267](https://github.com/guiltythreee/Limitless/actions/runs/51012924267); Agent PR evidence gate passed [run #51013641985](https://github.com/guiltythreee/Limitless/actions/runs/51013641985).
- Known-good backup: `backup/codeforces-refresh-quota-rollback-current-main-green-20261222` at `603a654d17f241950e7a1b8f57187965c842c71a`.

## Production verification

- Deployment [run #51014444007](https://github.com/guiltythreee/Limitless/actions/runs/51014444007) passed.
- Production Math Trainer offline acceptance passed 7/7; diagnostics reported `rewards: object`, no page errors and successful first-use practice offline. Only intentionally excluded Supabase config/client/cloud-sync/auth resources failed while disconnected.
- Search index: 358 documents; six CP/ICPC lessons searchable. Published routes, static asset exclusions, Open Source tooling assets and shared checklist controller passed.

## Cross-section recovery status

- **Math Trainer:** interrupted staging, quota exhaustion, last-known-good preservation, retry and cold offline first-use practice.
- **Central Downloads:** failed service-worker update rollback, unrelated-cache isolation and persistent-profile browser restart.
- **Codeforces:** package download/refresh failure, quota during initial save and refresh, Retry save, preservation of old package, separate draft/custom tests and fresh offline-tab reopen.
- **Lectern:** disconnected export/import round-trip, attachment handling and corrupt-progress fail-closed behavior.
- **Standalone chapter exports:** existing shared exporter and module adapters with offline-reading acceptance.

**Decision:** the shared offline platform and the identified recovery acceptance gates are complete for these existing download types. Do not add another generic download engine, global storage layer or chapter-specific download implementation. Add offline capability to another section only when it supports a complete learner task and its assets, licensing, size limits and learner-state boundaries are verified.

---

## Codeforces live catalogue statistics integrity — 22 December 2026

**Current main:** `a9d25683561e7f701246337e58d1f84c982b3acf`.
**Production Worker version:** `4a76e8aa-c5a9-4ce5-b298-152e4922b1e2`, deployed and smoke-verified by [run #51012596658](https://github.com/guiltythreee/Limitless/actions/runs/51012596658).

- [PR #1109](https://github.com/guiltythreee/Limitless/pull/1109) supplies the live catalogue's Core → Popular → Recent → Niche ranking, rolling freshness and 100/200/100 rating-bracket progression.
- [PR #1114](https://github.com/guiltythreee/Limitless/pull/1114) prevents a complete, mismatched `contestId-index` statistics row from lending its solve count to another problem.
- [PR #1123](https://github.com/guiltythreee/Limitless/pull/1123) closes the partial-identity case: a positional statistics row whose `index` conflicts with the problem is rejected even when optional `contestId` is absent. A differing contest ID is also rejected whenever both sides provide it. The keyed `contestId-index` join remains authoritative; positional compatibility remains where no identity component contradicts.
- **Exact-head checks for #1123:** P6 [run #51011922282](https://github.com/guiltythreee/Limitless/actions/runs/51011922282), Open-source tooling/browser acceptance [run #51011922969](https://github.com/guiltythreee/Limitless/actions/runs/51011922969), and Agent PR evidence [run #51011922394](https://github.com/guiltythreee/Limitless/actions/runs/51011922394) all passed on head `f575cc67768c0ed60e6841f359b503deb377295b`.
- **Production:** [deployment #51012596658](https://github.com/guiltythreee/Limitless/actions/runs/51012596658) deployed main `a9d25683561e7f701246337e58d1f84c982b3acf` as Worker version `4a76e8aa-c5a9-4ce5-b298-152e4922b1e2`. The exact-Worker smoke verified `/codeforces-red/`, `codeforces-problems.js`, practice/offline assets, service worker and CSS, along with the full production route, offline Maths Trainer and search-index checks.
- **Editorial audit boundary:** no manual item-by-item review of the current live Codeforces feed or every rating bracket was completed. The deterministic fixtures prove the selector contract, not editorial completeness. The Core pins are a seed, and lifetime solved count is only a popularity proxy.

**Preservation:** `backup/codeforces-partial-id-deployed-pre-docs-20261222` preserves the pre-documentation main `a9d25683561e7f701246337e58d1f84c982b3acf`.

---

# Current checkpoint — offline recovery: Downloads worker rollback and cold browser restart verified — 22 December 2026

**Main:** `92d4efb306986c613a782c15d550829d0b4f9ef4`.
**Production:** Cloudflare Worker `4f700b5c-798b-4b08-b927-60b088bbf3a6`, version `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7`, deployed and smoke-verified by [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452). The main branch subsequently received documentation-only PR #1117; production code and deployment remain unchanged.

## Central Downloads recovery delivered

- [PR #1115](https://github.com/guiltythreee/Limitless/pull/1115) is merged as `98b76c4b93856a5411772aa64cc774ebb3ac99cd`.
- The Downloads service worker now stages this release in `limitless-downloads-shell-v2`. A failed install discards only the incomplete replacement cache; the previous shell remains available. Successful activation removes older Downloads shell versions only after the new worker installs.
- The worker still intercepts only same-origin GET requests for its exact `/downloads/` shell paths. Cache cleanup does not touch Codeforces, Math Trainer or other section caches.
- The exact-head Node lifecycle contract passed 4/4 cases and Chromium acceptance passed 3/3 cases in [run #51009413762](https://github.com/guiltythreee/Limitless/actions/runs/51009413762). The browser test closed and reopened the same persistent Chromium profile with networking disabled and recovered the manager plus a saved Codeforces package.
- Known-good tested backup: `backup/downloads-manager-worker-update-rollback-green-20261222` at `ab5e364b59d3ac700bbb00cd8319c2bcf8ec7c43`.

## Production verification

- Deployment [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452) passed all steps after PR #1115 merged.
- The production Math Trainer offline browser acceptance passed 7/7 tests. Runtime diagnostics reported `rewards: object`, no page errors, and successful first-use practice offline. The only failed requests were the intentionally excluded Supabase config/client/cloud-sync/auth scripts.
- Production search index: 358 documents; six CP/ICPC lessons searchable. Published routes, shared checklist controller and static-asset exclusions passed.

## Remaining cross-section recovery work

- Math Trainer: interrupted staging, quota exhaustion, previous-pack preservation, retry, cold-worker discovery and explicit removal are covered by its existing regression suite.
- Downloads manager: interrupted worker update, last-known-good shell, unrelated-cache isolation, removal isolation and browser-process cold reopen are now covered.
- Lectern: disconnected export/import round-trip, attachment handling and corrupt-progress fail-closed behavior are covered by PR #1098.
- **Codeforces refresh/recovery is already covered; no duplicate test is needed.** `tooling/web-quality/audit-codeforces-practice.mjs`, run by `.github/workflows/open-source-tooling.yml`, seeds and opens real IndexedDB packages, simulates a `QuotaExceededError` during `put`, exercises the storage-health Retry save action, forces an HTTP 503 refresh failure and verifies the prior package timestamp is unchanged, retries a successful refresh, then opens the saved statement, draft and custom tests in a new offline tab. The paired `audit-codeforces-storage.mjs` covers blocked reads and retry-save recovery for Virtual Contests. Exact current-main browser-quality run [#51010215542](https://github.com/guiltythreee/Limitless/actions/runs/51010215542) passed both audits.
- **Cross-section recovery acceptance is now covered** for Math Trainer (interrupted staging/quota/rollback/cold worker), central Downloads (failed worker update and persistent-profile cold reopen), Lectern (offline backup/restore), and Codeforces (refresh failure/quota/retry/cold offline tab). Do not add another recovery layer or package store without a newly demonstrated gap.
- Keep the existing Codeforces IndexedDB stores, storage-health retry path and offline library UI. Future offline artifacts should be added only for a complete learner task with closed resource dependencies, rights evidence and explicit learner-state boundaries.

---

## Codeforces catalogue ranking and statistics integrity — 22 December 2026

**Latest verified production main:** `98b76c4b93856a5411772aa64cc774ebb3ac99cd`; Worker `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7`, deployed by [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452).

- [PR #1109](https://github.com/guiltythreee/Limitless/pull/1109) introduced the live Codeforces catalogue's Core → Popular → Recent → Niche ranking, rolling freshness and 100/200/100 rating-bracket progression. It remains API-driven; the static virtual-contest snapshot is not a second live catalogue.
- [PR #1114](https://github.com/guiltythreee/Limitless/pull/1114) closed a statistics-identity edge case. The authoritative popularity join is `contestId-index`; an aligned positional fallback remains only for rows without a complete identity or with a matching identity. A position containing an explicit different problem identity is ignored instead of lending that problem's solve count to the current row.
- **Exact-head validation:** P6 Learning Player Contract Types [run #51009360056](https://github.com/guiltythreee/Limitless/actions/runs/51009360056) passed the catalogue selector test in both workspace matrix jobs and the Codeforces UI/Worker contracts. Open-source tooling validation [run #51009360593](https://github.com/guiltythreee/Limitless/actions/runs/51009360593) passed the real Chromium Codeforces practice/offline-library and Virtual Contests recovery audits, plus the remaining jobs. Agent PR evidence [run #51009777872](https://github.com/guiltythreee/Limitless/actions/runs/51009777872) passed.
- **Production:** deployment [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452) verified the published `/codeforces-red/` route and the catalogue, practice, offline, service-worker and CSS assets against Worker `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7`. The deployment also completed the normal published-route, offline/Maths Trainer and search-index checks.
- **Editorial audit boundary:** the current Codeforces API feed could not be retrieved for a manual item-by-item per-rating review in this environment. The deterministic fixtures prove the selector contract, not that every current bracket has been manually reviewed. Core pins are a canonical seed; dynamic Popular ordering uses lifetime solved counts as a popularity proxy, not as a measure of intrinsic difficulty or solve probability.

**Preservation:** `backup/codeforces-stats-guard-docs-prechange-20261222` preserves pre-documentation main `98b76c4b93856a5411772aa64cc774ebb3ac99cd`.

---

## Learner navigation and course outlines — 2026-12-22

Course outlines link to published lessons in Probability, Linear Algebra and Logical Reasoning. Browser checks cover selecting lessons from another stage. See [the handoff](LEARNER_EXPERIENCE_HANDOFF.md) for scope and verification.

**Last updated:** 2026-12-22 IST; main `d866f5533b836698db2d60510d779cc4367af814`; production Cloudflare Worker `efea733b-1b55-42d2-b16c-9ed7d11e8d75`, deployed and verified by [run #50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525).

## Current checkpoint — selective offline downloads deployed across academic sections — 22 December 2026

### Production release

- **Latest release completed:** [Cloudflare deployment #50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525) deployed main `d866f5533b836698db2d60510d779cc4367af814` as Worker `efea733b-1b55-42d2-b16c-9ed7d11e8d75`. The previous offline-platform release is recorded in the preceding checkpoint.
- All five academic static exports matched their current source inputs and deterministic build IDs before deployment.
- Exact-Worker smoke passed 18 published routes and excluded-source/build checks, seven Open Source tooling route/assets, Maths Trainer browser/progress-backup acceptance, and the 358-document production search index (including six CP/ICPC lessons).
- The release dispatcher correctly waited while generated exports were stale. After all five export-only PRs merged, the freshness gate passed and production deployment completed.

### Offline downloads now shipped

- Central `/downloads/` manager: [PR #1065](https://github.com/guiltythreee/Limitless/pull/1065), federating existing Codeforces and Maths Trainer structured packages without migrating their data.
- Metallurgy MT200 paper and model-solution downloads: [PR #1067](https://github.com/guiltythreee/Limitless/pull/1067).
- Logical Reasoning selected question-set HTML: [PR #1064](https://github.com/guiltythreee/Limitless/pull/1064).
- Probability selected-lesson HTML: [PR #1077](https://github.com/guiltythreee/Limitless/pull/1077).
- Shared Probability/Linear Algebra selected-lesson renderer: [PR #1082](https://github.com/guiltythreee/Limitless/pull/1082). It centralizes self-contained HTML/CSP/escaping and stateless single/multi/numeric grading; module wrappers retain content ownership and explicit exclusions.
- Statistics complete-chapter offline HTML: [PR #1090](https://github.com/guiltythreee/Limitless/pull/1090). It reuses the canonical Markdown reader and shared standalone exporter. Chapter 1 includes five sections and 165 expandable answers; Chapter 5 contains only its three published sections because MCQ practice is disabled.
- Five refreshed exports merged: [#1091 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/1091), [#1092 Statistics](https://github.com/guiltythreee/Limitless/pull/1092), [#1093 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/1093), [#1094 Metallurgy](https://github.com/guiltythreee/Limitless/pull/1094) and [#1095 Probability](https://github.com/guiltythreee/Limitless/pull/1095).

### Platform boundaries

- Central Downloads lists structured packages from Codeforces and Maths Trainer only. Standalone HTML and direct Metallurgy paper files remain browser/OS-managed downloads.
- Probability and Linear Algebra downloads are lesson-scoped; Statistics downloads are chapter-scoped. All exclude learner progress/account state.
- Codeforces execution remains online via Judge0 CE. A downloaded statement or sample set does not imply offline compilation or an official verdict.
- Bookkeys original books and Lectern source PDFs/reading records remain device-local. No global package database, global service worker, paid service, hosted compiler, learner-data migration or cloud progress copy was introduced.

### Data durability recovery acceptance added

- [PR #1098](https://github.com/guiltythreee/Limitless/pull/1098) fixes Lectern's backup object-URL lifetime and adds a real disconnected-Chromium export/import test for problem lists, ticks, notes, fingerprints and selected note attachments. The test proves original PDF bytes and filenames are not exported, and corrupt saved progress remains fail-closed. Backup: `backup/lectern-backup-browser-acceptance-green-20261222`.
- [PR #1099](https://github.com/guiltythreee/Limitless/pull/1099) adds a Math Trainer offline-pack quota-failure contract. A simulated Cache Storage `QuotaExceededError` must discard the incomplete stage, preserve the previous complete pack and allow a later retry. Backup: `backup/math-offline-quota-recovery-green-20261222`.
- Both PRs are merged and production-verified in [run #50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525). No Bookkeys or Lectern source files were uploaded; no Supabase migration or learner-data migration occurred.
- Cross-device CAS remains a separate high-risk gate. [PR #920](https://github.com/guiltythreee/Limitless/pull/920) is draft and non-mergeable: its branch is 137 commits behind current main. Preserve its code as source material and rebase/transplant only after a fresh current-main review. Its SQL migration has not been applied or verified; do not activate the client CAS path.
- Bookkeys recovery remains deferred while its HTML-to-Node migration is bypassed. Preserve the local-only original-book privacy boundary.

### Next engineering priorities

1. Complete the remaining cross-section recovery acceptance for interrupted downloads, quota exhaustion, retry, update rollback, removal isolation, cold reopen and fresh browser contexts; Lectern offline backup/restore and Math Trainer quota rollback are now covered.
2. Add further offline artifacts only where they deliver a complete task with stable IDs, closed resource dependencies, licensing evidence and explicit progress boundaries.
3. Keep the central Downloads manager limited to formats existing section adapters can safely discover/remove.
4. Reconcile the cross-device CAS work onto current main, complete exact-head tests and independent semantic review, then require the explicit Supabase migration/security and disposable two-browser gates before any production activation.
5. Keep browser-local compiler evaluation isolated from production until GNU++17 compatibility, sandbox, resource-limit, weak-device and offline-cache tests pass.

## Reuse decision

**Decision: Borrow.** Reuse `shared/offline/standalone-export.js`, `shared/offline/lesson-export.ts`, the Logical Reasoning module-owned question-set renderer, and existing Codeforces/Maths Trainer stores. Keep each section the owner of its own content and learner data; do not create a competing package database or global service worker.

**Validation evidence:** Production [run #50993207696](https://github.com/guiltythreee/Limitless/actions/runs/50993207696); shared lesson source checks [#50911862698](https://github.com/guiltythreee/Limitless/actions/runs/50911862698) and [#50911862701](https://github.com/guiltythreee/Limitless/actions/runs/50911862701); Statistics offline chapter [PR #1090](https://github.com/guiltythreee/Limitless/pull/1090).


---

**Last updated:** 2026-12-22 IST; latest verified production release built from main `d5f85611f7fdfd2e85d973e525a6119d72e02303`; production Cloudflare Worker `53648400-2f55-4aaf-ae5e-448704ea6845`, deployed and verified by [run #50907055842](https://github.com/guiltythreee/Limitless/actions/runs/50907055842).

## Previous checkpoint — offline downloads across learning surfaces; production release verified — 2026-12-22

### Production release

- **Latest release completed:** [Cloudflare deployment #50907055842](https://github.com/guiltythreee/Limitless/actions/runs/50907055842) deployed main commit `d5f85611f7fdfd2e85d973e525a6119d72e02303` as Worker `53648400-2f55-4aaf-ae5e-448704ea6845`. The five-export freshness gate, static asset policy, all route/asset checks, Open Source tooling verification, Maths Trainer browser/progress-backup checks and 353-document production search verification all passed.
- **Published routes:** the exact-Worker-version smoke verified 18 routes, including Probability, Logical Reasoning, Statistics, Linear Algebra, Metallurgy/MT200, Codeforces, Guesstimation, Calculus, Game Theory, Lectern, the internal dashboard and the new `/downloads/` route.
- **Central Downloads assets:** production smoke verified HTTP 200, expected content types and non-empty bodies for `/downloads/downloads.css`, `/downloads/downloads.mjs`, `/downloads/downloads-sw.js` and `/shared/offline/downloads-manager.mjs`. It also inspected the published worker and confirmed its `/downloads/` scope, shell-path restriction and same-origin guard. The manager shell and its runtime assets are now live.
- **Other release gates:** the static asset policy passed with eight exclusions and eight published roots; all deployed Open Source tooling assets passed; the Maths Trainer production browser and progress backup/restore checks passed; the production search index contains 353 documents, including six searchable CP/ICPC lessons. Every step in the deployment job completed successfully.
- The automated release immediately before the Metallurgy export merge had correctly skipped the deployment because that export was stale. After PR #1070 merged, the freshness gate passed and the subsequent release completed. Do not treat a successful dispatch-only run as a production deployment.

### Offline downloads merged and deployed

- [PR #1056](https://github.com/guiltythreee/Limitless/pull/1056) added standalone HTML downloads for Calculus and Game Theory, reusing the existing Guesstimation exporter. Calculus covers 13 published topics/lessons; Game Theory covers seven topics and 17 lessons. Chromium reopened the generated files with networking disabled and tested navigation and learning interactions.
- [PR #1064](https://github.com/guiltythreee/Limitless/pull/1064) added a self-contained Logical Reasoning practice download for a selected topic, a sequence or the full question archive. The offline artifact preserves stable question identity, single-select, multi-select and numeric grading, retry behavior and answer explanations; learner progress is not copied into the artifact. Exact-head disconnected-Chromium acceptance passed.
- [PR #1065](https://github.com/guiltythreee/Limitless/pull/1065) added the central Downloads manager. It reuses the existing Codeforces and Maths Trainer structured package stores and provides search, package listing, refresh, removal and browser-storage controls. Its service worker is restricted to the `/downloads/` shell and its shared adapter; it does not take ownership of course payloads, progress or other sections' service workers.
- [PR #1067](https://github.com/guiltythreee/Limitless/pull/1067) added MT200 paper and model-solution `.txt` downloads for all four papers, available from the MT200 overview and selected-paper practice view. The exact-head Chromium test verified all eight downloads and the practice-page selected-paper handoff.
- [PR #1074](https://github.com/guiltythreee/Limitless/pull/1074) fixed the central Downloads refresh handler: it captures the clicked button before awaiting storage refresh, so the async `finally` block no longer dereferences a null `event.currentTarget`.
- The existing download policy remains in force: use standalone HTML for self-contained learning experiences (Guesstimation, Calculus and Game Theory); structured packages for Codeforces and Maths Trainer; question packs for Logical Reasoning; and paper/solution files for Metallurgy. The central manager indexes supported structured packages; browser-managed standalone HTML and paper files are not automatically indexed there. See `docs/OFFLINE_DOWNLOADS_STANDARD.md`.

### Generated course exports published

The generated static exports are now current and deployed. Each publication changes generated assets only; source curriculum and learner progress remain owned by their modules.

- [PR #1068](https://github.com/guiltythreee/Limitless/pull/1068): Statistics export.
- [PR #1069](https://github.com/guiltythreee/Limitless/pull/1069): Linear Algebra export.
- [PR #1071](https://github.com/guiltythreee/Limitless/pull/1071): Probability export.
- [PR #1072](https://github.com/guiltythreee/Limitless/pull/1072): Logical Reasoning export.
- [PR #1070](https://github.com/guiltythreee/Limitless/pull/1070): Metallurgy export, including the MT200 paper/solution download surface.
- [PR #1073](https://github.com/guiltythreee/Limitless/pull/1073): version-pinned production smoke coverage for the central Downloads route and its scoped assets. The release run above exercised these checks against the newly deployed Worker.

### Codeforces execution provider boundary and release

**Documentation ownership:** This tracker is the cross-project release/status source of truth; `docs/CODEFORCES_PRACTICE_WORKSPACE_OFFLINE_HANDOFF.md` is the Codeforces module's implementation and operational handoff. Keep release status here and provider-level design details in the module handoff.

- **Provider architecture:** [PR #1135](https://github.com/guiltythreee/Limitless/pull/1135) merged as `bfc0ee6d2a929401853aa365ecde3db6d1046555`. The existing Codeforces practice controller now delegates execution through `codeforces-red/codeforces-execution.js`. The provider contract is language-neutral (`cpp17`); the Judge0 CE adapter owns endpoint resolution, language-ID mapping, submission creation and token polling. Sample and custom tests use the same provider selection path. Provider registration supports a future browser-local adapter, offline capability declaration, cancellation and stale-generation guards.
- **Production compiler status:** Judge0 CE remains the only registered production provider. No browser-local WASM compiler is integrated. Offline statements, sample data, drafts and custom tests remain distinct from offline compilation/execution. Unsupported local syntax may later fall back to Judge0, but a local runtime failure must not silently execute remotely.
- **Production release:** [Deployment run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699) succeeded and deployed Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9`. The deployment pinned its production asset smoke to that exact Worker version and explicitly reported `Published Codeforces asset verified: /codeforces-red/codeforces-execution.js`. The same run verified the published Lectern viewer assets and completed the Maths Trainer/search production checks. This closes the provider-asset publication check; it does not establish that the external Judge0 POST CORS issue is fixed.
- **Exact-head validation:** PR #1135's P6 contract, browser-quality audit (including local-provider/offline selection and Judge0 fallback), Open Source tooling validation, static export assembly/Wrangler dry-run, site navigation, Virtual Contests acceptance and read-only production smoke all passed on its head before merge. The post-merge browser-quality run initially failed one custom-test assertion; rerunning the same job passed. [PR #1146](https://github.com/guiltythreee/Limitless/pull/1146) then made the audit fixture deterministic by issuing a unique mock Judge0 token per POST and resolving each poll against that token's submission. It merged as `5228dffa7b94d2247aa769afb30027d797b37734`; its exact-head Codeforces browser audit, full Open Source tooling validation and Agent PR evidence gate passed.
- [PR #1066](https://github.com/guiltythreee/Limitless/pull/1066) remains open and test-only. Its real Chromium test still documents the deployed Judge0 browser-origin CORS failure: the actual POST response omitted `Access-Control-Allow-Origin`, so Chromium could not read the response or receive a submission token. This is an upstream CORS failure, not a local compiler defect or a failure of the provider abstraction.
- The public endpoint's read-only `/config_info` reports `enable_wait_result: false`; a synchronous `wait=true` submission is not an available fallback. The [Judge0 CE API documentation](https://ce.judge0.com/docs) describes asynchronous submission creation with a token followed by a separate result request.
- Do not retry live submissions merely to probe the same CORS failure: the upstream may process a request even when Chromium cannot read its response. Do not add an unauthenticated, unbounded Worker proxy. A same-origin relay would need explicit authentication and abuse controls. Do not provision paid or hosted compiler infrastructure without explicit approval.
- [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059) remains a draft Clang/WASI prototype. It is not linked from the production workspace. Keep it out of production until package-license clarification, bundle size, GNU++17 compatibility, offline behavior, real-device storage/eviction and corpus-parity gates are satisfied.

### Next engineering priorities

1. Close the Judge0 browser-origin CORS gap through an operator-side correction or an approved CORS-capable provider. Consider an authenticated same-origin relay only after its identity, per-user abuse controls and operational ownership are reviewed; never add an open proxy.
2. Continue the isolated Clang/WASI evaluation only after PR #1059's package-license, compatibility, bundle-size, offline and real-device storage/eviction gates are complete. Keep it outside production until those checks pass.
3. Preserve the provider-independent interface; do not couple the workspace back to Judge0 IDs or add another execution path beside the registry.

---

## Previous checkpoint — Codeforces workspace and offline package hardening merged — 2026-12-22

- [PR #1011](https://github.com/guiltythreee/Limitless/pull/1011) merged the integrated Codeforces practice workspace and selected-problem offline library at `0c01bee82e198bbbae4d01ab69990a1f75a7317d`. It extends the existing Codeforces catalogue, uses C++17 sample execution through the external Judge0 CE endpoint, keeps drafts/packages browser-local, and provides manual Codeforces submission handoff.
- [PR #1040](https://github.com/guiltythreee/Limitless/pull/1040) merged offline-package hardening at `f9b427c0f1fc7b82315905fa3af2856e66ad93f5`. IndexedDB list/get now wait for transaction completion; package v1 records are structurally validated; corrupt records remain visible and removable; online per-problem refresh preserves the previous copy on failed fetch/write and is disabled offline.
- [PR #1042](https://github.com/guiltythreee/Limitless/pull/1042) merged user-initiated browser storage protection at `8691ec9afe96e098f8d9358d21367723d5c20c05`. The Codeforces offline library reuses the existing storage-health UI to request persistent storage and show a quota estimate; grant/denial is explicit and the status banner is not presented as an alert when there is no active storage failure.
- Exact-head validation passed on PR #1011 head `ccfc1f3` and PR #1040 head `35e94be`: Codeforces UI/storage contracts, P6, Playwright cold-offline acceptance, aborted IndexedDB reads, corrupt-record recovery, refresh failure/success, existing draft/sample/image restoration, all five static exports, Cloudflare asset-tree assembly, open-source tooling, security scan, and integration health report. Agent PR evidence gate passed for both merged implementations.
- [PR #1029](https://github.com/guiltythreee/Limitless/pull/1029) also merged the shared Studies/registry consistency fixes used to clear unrelated CI blockers.
- [PR #972](https://github.com/guiltythreee/Limitless/pull/972) is closed unmerged as superseded; its branch is preserved. Do not merge both workspace implementations.
- **Execution boundary:** no compiler is bundled or self-hosted. Online C++17 execution uses hosted Judge0 CE and requires internet. Offline problem reading/editing/drafts work; offline compilation/execution does not. Hidden Codeforces tests are not available in downloaded packages.
- **Release boundary:** no production deployment or Codeforces submission was performed. Judge0 deployed-origin CORS, availability, rate limits and privacy/retention remain post-deployment acceptance checks. The latest known production Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f`.
- **Remaining offline-library work:** schema migration policy and learner-authored custom tests. Persistent storage is now user-requestable, but browser eviction remains best-effort and cannot be prevented after manual site-data clearing, profile loss or device failure. Keep these separate from any local/WebAssembly compiler decision.

---


**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Current checkpoint — all five generated exports merged; automatic release gate in review

- PR #994 merged Guesstimation source and six lesson-backed topics to Mathematics. It is included in Content Processing Engine, search and navigation validation; it does not need a separate static-module export.
- All five pending generated exports are now merged: #995 Logical Reasoning (`ad1b5f5`), #996 Statistics (`3a98c14`), #997 Metallurgy (`7c9c3ef`), #998 Linear Algebra (`73e3df1`) and #999 Probability (`4c29831`). Their exact-head module builds, content-engine checks, isolated five-module Cloudflare asset-tree assembly and latest Agent PR evidence gates passed.
- PR #1001 adds a main-push trigger to the existing deployment workflow. It preserves the existing five-export source/build-ID freshness checks, exact Worker-version production smoke, Maths Trainer browser verification and search verification. If an export is missing or stale on an automatic push, deployment is skipped with a summary; manual dispatch remains available and stale exports still fail closed.
- The five export PRs did not themselves deploy under the old manual-only trigger. PR #1001 has not merged yet, so no production deployment is claimed. PR #980's conflicting manual-only event predicate was closed as superseded; the existing trusted-ref policy still restricts deployment to main. No new production Worker version is claimed. Latest known deployed Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f` pending the guarded automation merge and a successful deployment/smoke run.

---

## Current checkpoint — production smoke verified; release remains manual-only

- **Current main:** `5d7df48e82bf33aef74a545f872acab8440a1e49`. PR #946 merged as this commit, adding a GitHub Actions read-only production smoke workflow that reuses `scripts/verify-static-assets-production.mjs` with `LIMITLESS_READ_ONLY=1`. The workflow is GET-only, has no deployment step or secrets, and does not mutate production.
- **Production verification:** [Read-only Production Smoke #50636121163](https://github.com/guiltythreee/Limitless/actions/runs/50636121163) passed against the existing Worker `e31fea6e-f3c8-4ad8-803e-7fdec205605f`. It verified all 13 published module/dashboard HTML routes; all five homepage scripts and JavaScript responses; all 17 Lectern viewer assets; 87 unique MT200 questions with matching model solutions; anonymous dashboard API denial (`401`) with private/no-store headers; and exclusion of 12 build-only/source paths. The job logs confirm no non-GET requests were sent. This clears the previous false failure from the homepage script URL resolver.
- **Scope of production proof:** this is a point-in-time verification of the currently deployed Worker and listed routes/assets. It is not a load, fault-injection, failover, edge-propagation, restore or disaster-recovery test. It also does not resolve the separate browser-specific pending-script symptom; an affected-browser HAR/trace is still needed.
- **Release boundary:** PR #929 remains the merged production release-boundary change. The Cloudflare deployment workflow has no `push` trigger; production release remains manual via `workflow_dispatch` from `main`. PR #946's policy validation passed with the deploy job skipped. No deployment, rollback, Cloudflare configuration change, database write or learner-data mutation was performed.
- **PR #940:** closed unmerged. Its event-name guard was defense in depth; it did not change `main` and does not satisfy the independent-review gap on merged PR #929. Do not describe #940 as merged.
- **Calculus depth:** PR #944 added depth lessons and graded practice to the remaining five topics; PR #945 enforces exact coverage for all 13 published topics through the existing Content Processing Engine workflow. Structural coverage is now guarded. Rendered desktop/mobile, keyboard/screen-reader, KaTeX and cold-solvability acceptance remain outstanding, as recorded in those PRs.
- **PR #947:** merged the one-line correction to the official Codeforces EDU resource URL in the existing Quant Trading resource registry.
- **Cross-device sync:** PR #920 remains draft at `a1798a0125e917a8ecd139639632b860a19cfdf1`, based on `8fb15124fc296b8d058f9ab735759f8117a34dc8`, not current main. Its earlier CAS test results are historical for its current head. Reconcile and rerun exact-head validation before merge; Supabase migration/security, disposable two-browser acceptance and deployed synthetic-write gates remain mandatory. No database mutation or production data test is authorized or claimed.
- **RSC deployment-affinity prototype:** PR #895 remains open on an old base (`72acdc20a9258e723b3daf77fbc59d5843fea208`). Its local two-Worker forward/rollback tests do not establish real `workers.dev` propagation or production rollback safety. Keep it non-production pending reconciliation and independent production evidence.

### Next actions

1. Reconcile the cross-device CAS work in PR #920 against current main, preserve its original branch/backups, then run exact-head CI and complete migration/security/two-browser gates before merge.
2. Investigate the separate browser-specific pending-script symptom with an affected-browser HAR/trace; do not infer its cause from the passing production smoke.
3. Complete rendered Calculus desktop/mobile, keyboard/screen-reader, KaTeX and cold-solvability acceptance for the new depth sections.
4. Design and validate controlled failure/recovery tests for network degradation, edge propagation, backup restoration and concurrent progress writes. Do not claim resilience until those failure modes are exercised.

---


## Current checkpoint — Calculus depth batches merged; production release remains held

- **Current main:** `e7d37635e1544aedbb9e8f1a3fb6651baec6a745`. PR #942 merged as this commit, extending the existing Calculus reader with depth content for integrals, integration techniques, integral applications/improper integrals, and sequences/series. Together with PR #887 (`90bf5b4`), eight of thirteen Calculus topics now have depth sections. The existing core lessons remain the primary route; depth content is additive.
- **PR #942 exact-head checks:** Content Processing Engine, Site-wide Search Validation, backlog sync, Site Navigation Contract, and Agent PR evidence gate all passed on PR head `25022a538b9875e5fbf778bfe33d1596a33c4737` ([evidence gate #50632261162](https://github.com/guiltythreee/Limitless/actions/runs/50632261162)). The module test `node calculus/calculus-depth.test.mjs` checks published topic IDs, minimum lesson length, section count, practice count, answer presence, TeX delimiter balance and renderer wiring. A later main push ran Site Navigation Contract successfully ([#50632664530](https://github.com/guiltythreee/Limitless/actions/runs/50632664530)).
- **Calculus acceptance gap:** PR #887 and #942 descriptions leave direct task/result testing and responsive/accessibility checks unchecked; #942 also leaves exact-head checks and rendered-page verification unchecked in its own PR description despite the successful CI runs listed above. The merged work has not been independently cold-read against `docs/CURRICULUM_DESIGN_STANDARD.md`, its applicable framework/coverage evidence, or verified in a rendered desktop/mobile browser session. Do not equate passing structural/content CI or question counts with full pedagogical, accessibility, or rendered UX acceptance. Record this as a follow-up audit, not as a reason to discard the merged content.
- **PR #940 — production event guard:** remains open. Exact-head checks include the corrected Agent PR evidence gate [#50631765822](https://github.com/guiltythreee/Limitless/actions/runs/50631765822), workflow-security, site navigation, dashboard contracts, integration-health, and five-module non-production staging/asset-tree assembly; the earlier evidence-gate failure [#50631348599](https://github.com/guiltythreee/Limitless/actions/runs/50631348599) was superseded by the passing corrected run. The PR's Cloudflare validation passed and its production deploy job was skipped. GitHub shows no independent human review or review thread. Keep it open; do not merge or dispatch a release until independent review is recorded. The guard is defense in depth: current main already has only `workflow_dispatch` as the production-release trigger.
- **Release boundary:** current `.github/workflows/deploy-cloudflare.yml` has no `push` trigger. Production release remains manual via `workflow_dispatch` from `main`; PR validation is separate. No manual dispatch, rollback or Worker configuration change has been initiated. The latest main commit created no Cloudflare production deployment run.
- **Production verification blocker:** the corrected `homepageScriptPaths` resolver in `scripts/homepage-script-references.mjs` resolves relative and root-absolute script URLs against the homepage URL. The production verifier requires the exact Worker-version override header. A direct read-only request to the production Worker could not be completed from this session: the connected browser context was unavailable and the execution environment could not resolve the Worker hostname. Therefore the existing Worker `e31fea6e-f3c8-4ad8-803e-7fdec205605f` remains unverified against the corrected smoke test; the earlier `/hub-theme.js` assertion failure is not cleared.
- **Original homepage symptom:** the user's browser-specific pending-script symptom remains a separate unresolved issue. The CI browser audit did not reproduce it; obtain an affected-browser HAR/trace before attributing cause.

### Next actions

1. Run the read-only production verifier from a network-capable connected environment, pinned to the existing Worker version; do not dispatch a deployment merely to test the verifier.
2. Obtain and record independent human review for the production workflow change (#929 post-merge gap and #940 open follow-up); keep production release held.
3. Cold-read the Calculus depth route against the curriculum design standard and verify rendered KaTeX/layout, responsive behaviour, keyboard/screen-reader navigation, and core-problem solvability. Preserve the existing additive content while correcting gaps.
4. Continue the original homepage pending-script investigation using an affected-browser HAR/trace.

---

## Historical checkpoint — five static-export refreshes merged; production release held
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Historical checkpoint — five static-export refreshes merged; production release held

- **PRs #934–#938 merged** as `1535d2a` (Linear Algebra), `c9f1563` (Statistics), `705c8fb` (Logical Reasoning), `f53341a` (Probability), and `2f863bb` (Metallurgy). These are generated static-export publications only; no source curriculum, learner progress, Bookkeys/Lectern data, Supabase records, or Cloudflare configuration was changed.
- **Export scope:** Statistics PR #935 refreshed its generated route/manifest files (18 files including `statistics/.source-commit`). PRs #934, #936, #937 and #938 updated only their respective `.source-commit` freshness markers because the remaining generated outputs were already identical.
- **Non-production validation:** five-module build-and-stage runs [#50630930154](https://github.com/guiltythreee/Limitless/actions/runs/50630930154), [#50630945407](https://github.com/guiltythreee/Limitless/actions/runs/50630945407), [#50630949170](https://github.com/guiltythreee/Limitless/actions/runs/50630949170), [#50630952543](https://github.com/guiltythreee/Limitless/actions/runs/50630952543), and [#50630994920](https://github.com/guiltythreee/Limitless/actions/runs/50630994920) completed successfully, including isolated asset-tree assembly and Wrangler dry-run. These are not production deployments.
- **Release boundary:** current `.github/workflows/deploy-cloudflare.yml` has no `push` trigger; production release remains `workflow_dispatch` only, restricted to `main`. No push-triggered deployment run was created for the latest main commit. No manual dispatch, rollback or Worker configuration change was initiated.
- **Production state:** latest known Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f`. The prior production smoke failure at the homepage script-reference assertion has not yet been rechecked against the existing Worker with the corrected URL resolver. A direct read-only production verification was not completed in this session; do not claim production smoke is green.
- **PR #940:** defense-in-depth guard now requires both `github.event_name == 'workflow_dispatch'` and `github.ref == 'refs/heads/main'`. Its corrected Agent PR evidence gate [#50631765822](https://github.com/guiltythreee/Limitless/actions/runs/50631765822) passed; workflow-security and remaining non-production staging/integration jobs were not all complete at this checkpoint. GitHub shows no independent human review. Keep #940 open; do not merge it or dispatch a release until the required independent review and exact-head checks are complete.
- **PR #929 governance gap:** it remains true that #929 merged without an independent human review. The #940 follow-up does not retroactively satisfy that review requirement.
- **Original homepage symptom:** the earlier browser-specific pending-script symptom remains unresolved. CI's read-only browser audit did not reproduce it; a HAR/trace from the affected browser is still the most useful missing evidence.

### Next actions

1. Complete read-only GET verification against the existing production Worker using the corrected script-reference resolver; do not dispatch a deployment to test it.
2. Obtain and record independent human review of the merged release-workflow change and PR #940; keep production release held.
3. Investigate the original browser pending-script symptom separately using an affected-browser HAR/trace.

---

## Historical checkpoint — manual release boundary integrated; production smoke repair merged

- **PR #929** merged as `766fdab2639b0481808f0e86b11739241f038fe8`. It removes the automatic `push: main` deployment trigger, leaves `workflow_dispatch` as the only production-release trigger, and retains the deploy-job restriction to `refs/heads/main`. The additional event-name predicate in PR #932 was redundant because the workflow has no push trigger and manual dispatch is the only production entry point.
- **PR #929 exact-head validation:** the Cloudflare policy check [#50629968412](https://github.com/guiltythreee/Limitless/actions/runs/50629968412) passed; its static-asset validation job succeeded and its production deploy job was skipped. The PR description records successful exact-head site navigation, Metallurgy, Probability, Linear Algebra, Logical Reasoning, dashboard, non-production static export, tooling/security, and evidence-gate checks.
- **Review-process exception:** GitHub shows no submitted review or inline review thread on PR #929. The planned independent human review did not occur before merge. Treat this as a post-merge governance gap; do not interpret the merge as evidence that the review requirement was satisfied.
- **PR #932** is closed unmerged as superseded by #929. Its event-name predicate was defense-in-depth, not a necessary additional release boundary. Its earlier evidence-gate failures and tooling-security failure are not blockers for the merged #929 head; they were checks on the superseded #932 attempt.
- **Current release policy:** merges to `main` no longer trigger Cloudflare production deployment. A release requires an explicit `workflow_dispatch` from `main`. No manual dispatch, rollback, or further production release is authorized here.
- **Production state:** the latest known deployed Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f`. Its post-deploy smoke failed after all 13 published module/dashboard routes passed, at the homepage script-reference assertion for `/hub-theme.js`. The verifier fix is merged, but no live production smoke has been run against the existing Worker after the correction. Do not claim production verification is now green.
- **Next action:** perform read-only verification against the existing production Worker using the corrected script-reference verifier, without dispatching a deployment. Separately obtain and record an independent human review of the merged production workflow change as a post-merge audit.

---

**Last updated:** 2026-12-20 (IST; current main `3be89192bccc2131077b67cfa6e6a96369798293`; production Worker version `02f8058e-0db4-4865-a2a9-620acdea5c37`, deployed by [workflow #50628044862](https://github.com/guiltythreee/Limitless/actions/runs/50628044862), post-deploy smoke failed).
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Current checkpoint — homepage loading and release-boundary incident

- **PR #924** merged as `3be89192bccc2131077b67cfa6e6a96369798293`. Exact-head CI passed, including the homepage loading contract, production/preview performance audit, Agent PR evidence, five-module builds and non-production staging.
- **Production deployment was unintentionally triggered** by the main push. The workflow still had a `push: branches: [main]` trigger despite the intended manual-release policy. The deployment completed and published Worker version `02f8058e-0db4-4865-a2a9-620acdea5c37`.
- **Post-deploy smoke failure:** `scripts/verify-static-assets-production.mjs` expected absolute `/hub-theme.js` references, but the valid homepage uses relative `hub-theme.js` script URLs. The browser and performance audits had already shown these assets loading; this is a verifier URL-normalization defect, not proof that the homepage scripts are missing.
- **Recovery branch:** `fix/homepage-production-smoke-and-manual-release-20261220`; preserved main checkpoint: `backup/post-pr924-deploy-smoke-failure-20261220`.
- **Immediate corrective work:** resolve homepage script src values against the root URL before comparison; add a regression case for relative and root-absolute script paths; remove automatic main-push deployment and retain manual `workflow_dispatch` restricted to `main`. No further deployment should occur from a merge.
- **Known unknown:** post-deploy follow-on smoke checks were skipped after the first verifier failure. Re-run read-only production checks against Worker version `02f8058e-0db4-4865-a2a9-620acdea5c37` after correcting the verifier; do not deploy again merely to test the verifier.

---

**Last updated:** 2026-12-20 (IST; current main `8fb15124fc296b8d058f9ab735759f8117a34dc8`; latest successful production deployment [run #50624171044](https://github.com/guiltythreee/Limitless/actions/runs/50624171044), deployed Worker version `7fd72d7f-c72b-44ec-b65f-eb0659db15a6`).
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Authoritative current-main checkpoint — 20 December 2026

**Current main:** `8fb15124fc296b8d058f9ab735759f8117a34dc8`. **Latest successful production deployment:** [run #50624171044](https://github.com/guiltythreee/Limitless/actions/runs/50624171044), deployed Worker version `7fd72d7f-c72b-44ec-b65f-eb0659db15a6`. Deployment preflight, static route/asset verification, tooling asset smoke, production search validation, and Maths Trainer production browser checks all passed.

- **PR #922 — Maths Trainer experience-first menu:** merged as `8fb15124fc296b8d058f9ab735759f8117a34dc8`. The learner-facing path now starts with adaptive practice. The starting-point assessment is optional and secondary; coach skill tables and tier analysis, learning insights, profile transfer, and session configuration are progressively disclosed; retention review appears only when a real check is due. Existing planner, assessment, coach, session, storage, question generation and mastery contracts were preserved.
- **PR #922 validation:** exact-head Maths Trainer regression and browser suite [#50623944299](https://github.com/guiltythreee/Limitless/actions/runs/50623944299) passed; all 5 Playwright tests passed, including mobile first-use, adaptive practice, optional coach diagnostics and profile controls. Agent PR evidence [#50623944353](https://github.com/guiltythreee/Limitless/actions/runs/50623944353), Site Navigation [#50623944450](https://github.com/guiltythreee/Limitless/actions/runs/50623944450), Content Processing Engine [#50623944337](https://github.com/guiltythreee/Limitless/actions/runs/50623944337), non-production five-module staging/dry-run [#50623944379](https://github.com/guiltythreee/Limitless/actions/runs/50623944379), and backlog sync [#50623944302](https://github.com/guiltythreee/Limitless/actions/runs/50623944302) all passed. The post-merge Maths Trainer workflow [#50624171061](https://github.com/guiltythreee/Limitless/actions/runs/50624171061) also passed.
- **Production verification:** deployment [#50624171044](https://github.com/guiltythreee/Limitless/actions/runs/50624171044) succeeded. It passed the production freshness gate, 13-route/static asset verification, 12-path exclusion checks, 7 tooling routes/assets, production search-index verification and all 5 Maths Trainer browser tests against the deployed Worker version `7fd72d7f-c72b-44ec-b65f-eb0659db15a6`.
- **PR #921 — adaptive practice panel:** merged before #922; its learner-first primary action and optional skill breakdown are now part of the same production experience. Its production deployment [#50622737189](https://github.com/guiltythreee/Limitless/actions/runs/50622737189) succeeded, then was superseded by #922's deployment.
- **Preservation:** `backup/math-trainer-menu-experience-prechange-20261220` preserves the pre-menu-change mainline; `backup/math-trainer-menu-experience-ci-green-20261220` preserves the validated #922 implementation. No learner progress, attempt IDs, XP, preferences, assessment records or production settings were changed by these UI updates.
- **Next Maths Trainer work:** audit the actual assessment-results and confirmation journey, then validate the learner-facing mode-selection path. Keep assessment optional; do not turn the check-in into the default first action. Preserve evidence thresholds and avoid diagnosing a skill from one unusual response.
- **Other active workstreams:** revalidate current heads and blockers before acting. Open PRs at this checkpoint include #920 (cross-device CAS reconciliation, draft), #895 (RSC pre-decode prototype), #898 (Chess, draft), #892 (Metallurgy MT203), #886/#846 (dashboard evidence inventory), #873 (Probability partial-content preservation), and older backlog PRs. Historical sections below are context, not authoritative current status.

### Next actions

1. Continue the Maths Trainer experience audit with assessment results/confirmation and mode selection; do not force an assessment before practice.
2. Revalidate #920's CAS implementation and its Supabase/two-browser gates before any merge.
3. Keep #895 blocked until issue #890's real-host Cloudflare propagation/version-affinity/forward-and-rollback proof and independent review are complete.
4. Keep #898 draft until manual screen-reader acceptance is recorded.
5. Reconcile other open PRs against current main before merging; do not rely on stale branch heads or historical check runs.

---

## Historical checkpoints (superseded by the authoritative current-main checkpoint above)

# Verified integration correction — 20 December 2026 (IST)

This checkpoint supersedes stale mainline and PR-head values in the historical sections below. It was rechecked against GitHub after the merge of PR #910.

- **Current main:** `9288e169a90e93a517de396d5e7c204f285780d8` (PR #910 merge commit).
- **Current-main source checks:** Metallurgy Regression Tests [#50610401358](https://github.com/guiltythreee/Limitless/actions/runs/50610401358), shared study engine [#50610401365](https://github.com/guiltythreee/Limitless/actions/runs/50610401365), and site navigation [#50610401368](https://github.com/guiltythreee/Limitless/actions/runs/50610401368) completed successfully. This is not evidence of a new production deployment.
- **PR #895 — RSC pre-decode guard:** head `e16da193568ce3b0940229c04e885019e23606a8`, **16 ahead / 0 behind**. Exact-head run set completed successfully, including five-module non-production stage [#50615573301](https://github.com/guiltythreee/Limitless/actions/runs/50615573301), all five module builds, Metallurgy regression, shared engine, Content Processing Engine, P6 types, dashboard contracts, navigation, Bookkeys migration and open-source tooling. The latest Agent PR evidence reruns [#50615642458](https://github.com/guiltythreee/Limitless/actions/runs/50615642458) and [#50615676248](https://github.com/guiltythreee/Limitless/actions/runs/50615676248) also passed. **Still blocked:** independent review and issue #890's real Cloudflare propagation/forward/rollback gate. This prototype's local two-Worker success does not prove global edge convergence. No production authorization.
- **PR #897 — Metallurgy static export:** head `7ece9648fe1b51ffc70ce497fc316fb1d30429eb`, **1 ahead / 0 behind**. `metallurgy/.source-commit` matches current main. Source regression/build/publisher [#50610401358](https://github.com/guiltythreee/Limitless/actions/runs/50610401358), five-module stage [#50610942463](https://github.com/guiltythreee/Limitless/actions/runs/50610942463), and latest Agent PR evidence [#50611750919](https://github.com/guiltythreee/Limitless/actions/runs/50611750919) passed. **Release hold remains:** merging this generated export triggers Cloudflare production deployment. Do not merge until explicit production-release authorization and post-deploy verification are provided.
- **PR #898 — Chess:** draft head `c177f688941e5c3c01ba94df32db25a0fde61f41`, **17 ahead / 0 behind**. Five-module stage [#50610738831](https://github.com/guiltythreee/Limitless/actions/runs/50610738831), open-source tooling/Chess acceptance [#50610739340](https://github.com/guiltythreee/Limitless/actions/runs/50610739340), and P6 contract types [#50610739075](https://github.com/guiltythreee/Limitless/actions/runs/50610739075) passed; the deployment job in the PR workflow was **skipped**, not deployed. Keep draft until the required independent review and manual screen-reader acceptance are recorded.
- **PR #864 — cross-device progress CAS:** head `34d345f1a6b3212e5d45b2a3814670df2fadfc09` is **25 ahead / 40 behind** current main; merge base remains `b550f495365584b5a92cd3e5679b8fbfaf4f9a75`. Do not merge or run a broad conflict-resolution merge. Preserve the branch, inspect its 11-file diff against current main, then reconcile narrowly and rerun exact-head checks. Supabase migration/RPC permissions and disposable two-browser acceptance remain external gates; no live data changes.
- **Merged since the stale tracker checkpoint:** #907 Bookkeys deployment hold, #909 Bookkeys restoration, #911 Logical Reasoning export, #912 Probability export, #913 Statistics export, #914 Linear Algebra export, #896 capability parity, and #910 MT202 theory expansion. PR #910's automated checks merged, but its visual-review checkbox was not recorded as complete; do not claim visual acceptance.
- **Production state:** the latest deployment record already documented in the historical tracker is run [#50510440846](https://github.com/guiltythreee/Limitless/actions/runs/50510440846). The later failed freshness-gate attempt [#50601186451](https://github.com/guiltythreee/Limitless/actions/runs/50601186451) did not deploy. No deployment is evidenced by the current-main push checks above or by the PR #898 run (its deploy job was skipped). Recheck the Cloudflare deployment workflow before making any newer production claim.

## Immediate next actions

1. Keep #897 blocked pending explicit production-release authorization; do not merge/deploy it as part of routine continuation.
2. Keep #895 blocked pending independent review and issue #890's actual edge propagation/rollback evidence.
3. Keep #898 draft pending independent review and manual screen-reader acceptance.
4. Reconcile #864's 40-commit divergence only after preserving its current head and reviewing the changed files; retain the Supabase and two-browser gates.
5. Complete the outstanding visual review for merged #910 and record the result in its handoff/PR evidence.

---

**Last updated:** 2026-12-20 (IST; current main `9288e169a90e93a517de396d5e7c204f285780d8`). The latest successful production deployment recorded in this tracker remains run [#50510440846](https://github.com/guiltythreee/Limitless/actions/runs/50510440846) on deployed commit `3c58e3137c0bf26ed99c07bf33f9f775ec856f60`, Worker version `a901d121-f2ff-47ec-8d93-524926b506bd`; newer production deployment state was not independently verified in this checkpoint. Main deployment attempt [#50601186451](https://github.com/guiltythreee/Limitless/actions/runs/50601186451) failed at the stale Metallurgy export freshness gate before deployment.
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)


## Cloudflare/static-export release checkpoint — 20 December 2026

**Current main:** `875ac62b119fae54bc01ad95f39b3f3a04ea8267`. No production deployment or Cloudflare account-setting change has occurred during this checkpoint.

- **RSC pre-decode guard:** [PR #895](https://github.com/guiltythreee/Limitless/pull/895), head `671124fc59ca8a5c6a2af626b073366fe6ebfe37`, 7 ahead / 0 behind. Main #906's MT200 solution-extraction correction was integrated without overlapping the 15 RSC prototype paths. Previous head `18f8c29` is preserved at `backup/pr-895-before-main-906-sync-20261220`; its 15 exact-head workflows passed. Fresh checks on `671124f` are running/queued. This is local two-Worker mismatch recovery only, not a production version-affinity or global-propagation solution.
- **Metallurgy export:** [PR #897](https://github.com/guiltythreee/Limitless/pull/897), current head `f64d01f3560b8da965378e73853b96c824116ba1`, 1 ahead / 0 behind. Its `metallurgy/.source-commit` marker now equals `875ac62`. Current-main source build/publisher [#50605808737](https://github.com/guiltythreee/Limitless/actions/runs/50605808737) passed; exact-head five-module stage [#50606050810](https://github.com/guiltythreee/Limitless/actions/runs/50606050810) and current evidence checks remain pending. Merging it triggers production deployment.
- **Bookkeys deployment hold:** [PR #907](https://github.com/guiltythreee/Limitless/pull/907), current head `22a26cc1a7891bb6621f2c41b1f57f79200c4099`, 6 ahead / 0 behind. It removes the unfinished Bookkeys production build/copy and Bookkeys-specific production smoke steps while retaining Maths Trainer's dependency installation and browser checks. Existing `tools/typing/bookkeys-app/` output is preserved. Exact-head checks are pending. Its own workflow-only merge is excluded from the production deploy trigger.
- **Cloudflare rollout:** [issue #890](https://github.com/guiltythreee/Limitless/issues/890) remains open. Version URLs use production resources and expire when their Worker version is deleted under retention; Cloudflare's version routing can still send separate HTML and asset requests to different versions during propagation. The read-only account settings check (`subdomain.enabled`, `subdomain.previews_enabled`, `subdomain.preview_url_suffix`) has not yet been performed. Do not enable Version URLs or change production configuration as part of the prototype.
- **Release order:** complete PR #907 checks first; then complete PR #897 exact-head staging and independent review before any authorized production deployment. Keep PR #895 separate: it changes Worker behavior and also requires independent review plus the issue #890 production rollout gate.

### Next actions

1. Finish exact-head CI for PRs #895 and #907; do not count historical-head results as current validation.
2. Merge PR #907 only after its deterministic checks pass; it must not trigger production deployment.
3. Finish PR #897 exact-head staging and review; only deploy after explicit release authorization and post-deploy route verification.
4. Complete the read-only Cloudflare account settings check for issue #890; keep production Version URL settings unchanged until the design is accepted.

## Studies capability declaration parity — recovery checkpoint (19 December 2026)

- **Recovery PR:** [#896](https://github.com/guiltythreee/Limitless/pull/896), branch `fix/declaration-only-capability-parity-20261219`, head `859dc423d80a4e50ad93947c58b74ea9fcb9ef06`, based on main `568fad057340d0eb5979f26fd39d48363133f047`.
- Recovered the still-valid declaration-only correction from stale PR #867 without importing its divergent registry/test changes. The generator no longer infers runtime availability from a Metallurgy-only shared-engine allowlist; undeclared capabilities are marked unassessed.
- The existing Content Processing Engine workflow now syntax-checks the generator and runs `node scripts/generate-parity-matrix.mjs --check`. The generated parity report is refreshed from the recovered generator.
- **Reuse decision:** Borrow the existing canonical registration → generated catalogue → parity pipeline. No new registry, dependency, test runner or workflow.
- **Important contract distinction:** current `descriptor.capabilities` is required and validated as an array. Per-content-item `capabilities` remains optional metadata; the stale #867 negative fixture removed that item-level property and therefore did not test the descriptor-level contract. No registry validator change was transplanted.
- **Validation:** exact-head workflows are queued, not yet passed. No independent review is recorded. Do not merge until exact-head CI passes and independent verification is recorded. No production deployment is involved.

> This is the cross-project entry point for every new development session. It is a live register, not a substitute for project-specific handoffs. Every status must be tied to a date, commit, PR or workflow. Revalidate it before acting.

## Static export release safety — current checkpoint (19 December 2026)

**Current main:** `1bf9c574782f48b4eb9f0731a8d1100702b43a63`. **Latest production deployment:** run [#50510440846](https://github.com/guiltythreee/Limitless/actions/runs/50510440846) deployed commit `3c58e3137c0bf26ed99c07bf33f9f775ec856f60`; Worker version `a901d121-f2ff-47ec-8d93-524926b506bd`. The later #888 merge adds regression tests only; it was not a production deployment.

- **Core static-export safety merged:** PR [#869](https://github.com/guiltythreee/Limitless/pull/869) adds deterministic build IDs, exact publisher/deploy freshness checks, static asset closure, symlink rejection, repeat-build reproducibility, isolated five-module staging and a Wrangler dry-run. PR [#872](https://github.com/guiltythreee/Limitless/pull/872) adds retention of previous hashed assets. PR [#881](https://github.com/guiltythreee/Limitless/pull/881) separates per-PR validation concurrency from the serialized production deployment queue.
- **Recovery and export work:** PR [#861](https://github.com/guiltythreee/Limitless/pull/861) restored Lectern storage recovery. PR [#871](https://github.com/guiltythreee/Limitless/pull/871) restored five missing Probability legacy assets; its production deployment checks passed. The five generated exports were refreshed by [#875 Statistics](https://github.com/guiltythreee/Limitless/pull/875), [#876 Probability](https://github.com/guiltythreee/Limitless/pull/876), [#877 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/877), [#878 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/878), and [#879 Metallurgy](https://github.com/guiltythreee/Limitless/pull/879).
- **Two-phase regression coverage merged:** PR [#888](https://github.com/guiltythreee/Limitless/pull/888) merged as `1bf9c574782f48b4eb9f0731a8d1100702b43a63`. Its asset-closure suite now has 14 passing tests, including previous → bridge → next compatibility, rollback to bridge, and rejection of rollback past the bridge. This is synthetic/local compatibility coverage, not an implementation or proof of global Cloudflare propagation.
- **Latest isolated stage evidence:** PR [#889](https://github.com/guiltythreee/Limitless/pull/889) passed on synchronized exact head `0253a2d44d9d44d6eb5f24ea21be5a8dd7debc60`: all five module builds, homepage checks, isolated staging, Open Source tooling, Site Navigation and PR-only Cloudflare validation. Stage run [#50513172394](https://github.com/guiltythreee/Limitless/actions/runs/50513172394) verified 10 routes, 62 HTML pages, 386 asset references, 21 root assets and 8 excluded roots; one optional asset reference remains explicitly allowlisted. Its Wrangler `4.175.0` dry-run completed without deployment. Homepage guard fixtures passed 5/5; publisher contract tests passed 18/18; asset-closure tests passed 14/14. Agent PR evidence [#50513546837](https://github.com/guiltythreee/Limitless/actions/runs/50513546837) passed.
- **PR #889 boundary:** #889 adds rendered-homepage 404 rejection across the five module exporters, isolated stage and production smoke, plus exact-branch/base publisher PR-race recovery and fail-closed behavior. It remains open and mergeable. No independent human review is recorded; because it changes production publisher/deployment workflows, it remains held for human review. Its PR-only Cloudflare validation passed with the production deployment job skipped. No deployment was initiated by #889.
- **Two-phase production rollout remains unresolved:** the local comparator/test proves asset-tree compatibility only. Cloudflare version selection is per request; separate HTML and asset requests can reach different versions during propagation. On `workers.dev`, the documented Transform Rule mechanism for Version Affinity/Overrides is not available. Issue [#890](https://github.com/guiltythreee/Limitless/issues/890) tracks verification of Version URLs, a Worker/service-binding proxy, browser CORS/chunk behavior, version retention and actual rollout/rollback semantics. Do not use a fixed sleep or one-location probe as proof of global convergence.
- **Preservation:** broad PR [#784](https://github.com/guiltythreee/Limitless/pull/784) remains open and was not merged wholesale; #889 is the narrow publisher/homepage extraction. No broad generated-output or unrelated changes were pulled into #889.

### Next work

1. Complete independent human review of [PR #889](https://github.com/guiltythreee/Limitless/pull/889); merge only after approval and exact-head checks remain green.
2. Investigate and validate the actual `workers.dev` version-pinning/bridge design under [issue #890](https://github.com/guiltythreee/Limitless/issues/890). Keep production phase two blocked until browser-level forward/rollback compatibility is demonstrated.
3. Reconcile the remaining optional asset allowlist entry and the historical PDF.js asset audit with current production output; do not broaden the allowlist.

## Data durability and offline sections — project to-do (17 December 2026)

**Tracking issue:** [#697 — Data durability, safe major updates, and downloadable offline sections](https://github.com/guiltythreee/Limitless/issues/697).  
**Audit began:** `031577c4c8c6ec0c1399a364416e80a8ab606668`. **Current integration base:** `4605de4d359b6a78956ac14ae0efb1033ae254fa` (17 December 2026). **Status:** Phase 0 remains open; PRs #713, #740, #747 and #749 have merged. The Math Trainer dependency-closure audit is in progress; full section inventory and offline package lifecycle remain outstanding.

### Goal
Protect every existing user-data surface through major application/course updates and let users explicitly download selected sections for reliable offline use, with truthful per-feature capability labels.

### Existing architecture to preserve
- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` owns the allowlist of localStorage keys mirrored by `supabase/cloud-sync.js`; unknown keys remain local-only.
- Supabase sync is local-first, account-scoped and has a per-account outbox/tombstone model. It does not cover IndexedDB-only data.
- Bookkeys source files/artwork remain in its `bookkeys-lib` IndexedDB database and are not synced across devices; preserve its current backup/import contract.
- Math Trainer PR #658 added serialization/import contract tests; PR #740 now surfaces storage failures and passed its exact-head browser suite. PR #753 adds a static runtime dependency-closure test; exact-head CI is pending. Actual offline first-load and browser export/import round-trips remain separate acceptance items.
- Full recursive current-main inspection covers 1,601 tracked files and finds no service-worker, Workbox, Cache Storage or web-manifest implementation; no navigator.serviceWorker/caches.open registration exists. Math Trainer has the first documented dependency closure; no offline package is available yet.

### Phase 0 audit findings — 17 December 2026

- **Confirmed privacy-boundary violation:** `supabase/cloud-sync.js` explicitly synced the Bookkeys `bookkeys:*` namespace (including book positions, chapter maps, drafts, shelves, game state and settings), `bookkeys-lsr1-*` reward fingerprints, and Lectern `limitless.bookTracker.*` / `limitless.lectern.*` records. This contradicted the owner requirement for Bookkeys to remain local and Lectern's own documented no-Supabase boundary.
- **Remediation merged:** PR [#713](https://github.com/guiltythreee/Limitless/pull/713) removes those keys and prefixes from the sync allowlist, rejects future Bookkeys/Lectern namespace writes, leaves all existing Supabase rows untouched, and adds a server-side trigger to block older clients from re-uploading them. No Supabase cleanup or deletion is required. Production application of the SQL trigger is not verified; applying `supabase/schema.sql` is still needed to activate this future-write safeguard.
- **Legacy preservation:** previous releases may have placed Bookkeys/Lectern records in local guest snapshots or sync outboxes. The adapter restores those guest records to local storage, preserves them in the local guest snapshot, and filters them out of cloud outboxes. It does not delete local Bookkeys/Lectern state or legacy Supabase rows.
- **Book file boundary:** original PDF/EPUB blobs and artwork remain in Bookkeys IndexedDB `bookkeys-lib` (`meta`/`files`). The existing user-controlled Bookkeys JSON backup excludes those IndexedDB blobs; it is a local download, not a server upload. Do not add these blobs to generic cloud backup or offline caches.
- **Offline architecture search:** the recursive current-main tree contains 1,601 paths and no service-worker, Workbox, Cache Storage or web-manifest implementation path. Math Trainer is the first pilot candidate: all local scripts, transitive modules, styles and theme images have been inventoried; the only remote script is the optional Supabase SDK. The static dependency-closure test and deferred SDK change are pending exact-head CI; there is still no offline download package or airplane-mode reload test.
- **CI coverage verified:** `supabase/cloud-sync.test.mjs` is already invoked by `logical-reasoning-source`'s `npm run test:rewards`; the existing Build Logical Reasoning workflow includes `supabase/**` in its PR path filter. Reuse that workflow rather than introducing a duplicate CI job.
- **Browser-storage durability gap:** no `navigator.storage.persist()`, `navigator.storage.estimate()` or explicit quota-handling call was found. Bookkeys and Lectern are local-only, but browser-managed storage can still be evicted or removed by the user. Phase 1 must request persistent storage where supported, surface denial/quota failures, and preserve a local export/recovery path; this cannot protect against deliberate site-data clearing or device loss.
- **Math Trainer silent-save failure — fixed:** PR [#740](https://github.com/guiltythreee/Limitless/pull/740) adds an accessible persistent warning, retryable in-memory writes and write-blocking after failed reads; exact-head Node regression and 2/2 Playwright browser tests passed.
- **Book file recovery boundary:** Bookkeys' JSON backup covers localStorage records but not original PDF/EPUB Blob files in IndexedDB; Lectern's backup covers outlines/annotations/fingerprints and optional annotation attachments, not its source PDF. This is intentional: uploaded books remain on the user's device and are never uploaded to Limitless. Users must retain the original files for re-import after browser data loss.
- **CP local recovery — fixed:** PR [#747](https://github.com/guiltythreee/Limitless/pull/747) extends the existing Competition backup v4 to include CP Learning Centre (`limitless.cp.learning-centre.v1`) and Road to Red (`limitless.codeforces-red.training.v1`). Validation, rollback, legacy-import preservation and reset isolation passed. Both records remain local-only and are not added to cloud sync.
- **Documentation drift corrected:** the Supabase integration plan, Supabase README, Bookkeys migration README/status and shared Bookkeys/Lectern handoff now state the local-only boundary instead of describing Bookkeys progress sync.
- **Still open:** complete the storage-owner/migration inventory; inspect every IndexedDB/localStorage quota and transaction failure path; request persistent storage and estimate quota where supported; map every section's runtime dependency closure; implement and test the first offline package lifecycle; and apply/verify the Supabase write-prevention trigger. Phase 0 is not complete.

- **Math Trainer dependency closure (audit, not offline-ready):** PR [#753](https://github.com/guiltythreee/Limitless/pull/753) records the local page/scripts/styles/transitive modules/theme images and adds a static dependency-closure test. Supabase sign-in and cloud sync remain online-only; static caches must exclude local progress, rewards, auth state and user uploads. The remote SDK is deferred so it cannot block core HTML parsing. Exact-head CI is pending.
- **Statistics release gate:** PR #749 made Next.js build IDs deterministic from source/shared/build-contract tree hashes. The exact-head build ran twice and produced byte-identical output. The validated publisher created [PR #754](https://github.com/guiltythreee/Limitless/pull/754), with the source marker matching `4605de4`; its exact-head Content Engine check is still running. Keep closed PR #748 closed.


### Storage write-failure audit — first pass

- **Fixed:** Math Trainer storage read/write failures now produce an accessible warning and retry path (PR #740 merged).
- **Confirmed gaps:** Probability, Linear Algebra and Logical Reasoning store modules catch localStorage failures and return false from persist(); mutation commits return the result, but startup/migration/hydration writes ignore it and UI handling of failed commits still needs tracing.
- **Confirmed gaps:** Metallurgy course-progress stores, CP Learning Centre, Road to Red, Codeforces problem/contest state and several note/snapshot writes swallow localStorage failures.
- **Better existing pattern:** Competition verifies the persisted JSON by reading it back and displays a save failure in its storage note; its load path attempts a local recovery copy.
- **IndexedDB owners:** Lectern's request/transaction wrappers and Bookkeys' typed database wrapper reject request and transaction errors; the UI caller paths still need verification.
- **Next shared safeguard:** use the native StorageManager APIs for best-effort persistence requests and quota estimates, plus a common failure-reporting contract wired into each owning module. Do not add a second data store or assume quota estimates guarantee a later write.

### Phases
1. [ ] **Phase 0 — inventory and threat/data-loss model:** enumerate every storage owner, schema/version, migration path, backup/import path, account boundary, offline queue, section asset graph and existing test. Record Take/Borrow/Build and release risks.
2. [ ] **Phase 1 — preservation contract:** additive/idempotent versioned migrations, pre-migration recovery snapshots, integrity checks, atomic commit where possible, no-downgrade/unknown-key preservation, and CI release gate.
3. [ ] **Phase 2 — full backup/restore:** user-controlled export and validated restore for supported local and cloud-backed data, checksums/metadata/omissions, actual browser download/upload round-trip and rollback.
4. [ ] **Phase 3 — offline foundation:** section manifests, explicit downloads, progress/pause/cancel/remove/update, integrity, atomic replacement, quota/eviction handling and strict exclusion of auth/private/user-upload data.
5. [ ] **Phase 4 — one offline pilot:** airplane-mode first use, supported lessons/exercises, local progress, reconnect sync, interruption recovery and update rollback.
6. [ ] **Phase 5 — measured rollout:** expand only after per-section capability, size, accessibility, mobile/browser and production acceptance.

### Non-negotiable boundaries
- Preserve existing localStorage/IndexedDB keys, Bookkeys file bytes, annotations, reading positions, attempts, progress, rewards, account state, Supabase records, outbox/tombstones and stable IDs.
- Do not replace Supabase, module-owned stores, Bookkeys IndexedDB or course progress engines.
- Do not upload private books/files or cache auth/private responses in shared offline caches.
- Do not silently reset, downgrade or partially migrate data. Keep a recoverable old state until a new state is verified.
- Do not promise that external embeds, remote APIs or AI features work offline unless all dependencies are bundled and tested.
- No new datastore, migration framework or PWA framework until Phase 0 reuse research proves it necessary.

**Reuse decision (initial): Borrow existing storage registry, Supabase outbox semantics, Bookkeys backup/IndexedDB, Math Trainer import contract and current CI/browser runners; pending full Phase 0 verification.**  
**Next action:** finish exact-head CI for PR #753 and the Statistics export PR #754; then complete the remaining owner/dependency inventory and implement the shared storage-health/recovery contract. No user data was changed by this work.


## Current baseline — 17 December 2026

- **Main:** `4605de4d359b6a78956ac14ae0efb1033ae254fa` (17 December 2026).
- **Curriculum quality contract:** PR [#570](https://github.com/guiltythreee/Limitless/pull/570) merged as `6bcfa0bc3e2c7b7db9f894a66ddfa65d6915d6c0`; deterministic profile/catalog validation is in the Content Engine CI path. Five profiles remain drafts; the final report recorded 5 profiles, 0 hard errors, 73 review findings, 4 needs-review profiles, 1 not-ready workspace, 0 certified profiles and 6 unprofiled registrations.
- **Probability evidence pilot:** PR [#580](https://github.com/guiltythreee/Limitless/pull/580) merged as `4313b69cd1f01080754e1a60c229293c60820096`. Its exact-head Probability validator/evidence fixtures, TypeScript, production build/static export, Content Engine, shared engine, navigation, tooling/security and Agent evidence checks passed. Independent subject review, Core cold-solving, answer-key verification and accessibility review remain outstanding.
- **Logical Reasoning source README:** PR [#558](https://github.com/guiltythreee/Limitless/pull/558) merged as `5957ba1170f780864dbdcef1ec311db50764b793`; this was a one-file source-documentation correction, with Logical Reasoning build and latest Agent evidence passing.
- **Production publication:** Cloudflare deployment [#50087092848](https://github.com/guiltythreee/Limitless/actions/runs/50087092848) succeeded on main `6fee5b572d492a3ff1836b52866f171c3b227e3a`. Phase 5 deployment [#50089949073](https://github.com/guiltythreee/Limitless/actions/runs/50089949073) succeeded on `0c36a15a1dab60ab53b6761babd6429eb216c392`. After the dependency/toolchain refresh, deployment [#50092894202](https://github.com/guiltythreee/Limitless/actions/runs/50092894202) correctly stopped at the stale-export guard. The five publishers regenerated Probability, Linear Algebra, Statistics, Logical Reasoning and Metallurgy through PRs [#662](https://github.com/guiltythreee/Limitless/pull/662)–[#666](https://github.com/guiltythreee/Limitless/pull/666); all five `.source-commit` markers now point to source commit `300c0ccd1db2dc98dbbb499603aa6c3838ddb684`. Cloudflare deployment [#50093685852](https://github.com/guiltythreee/Limitless/actions/runs/50093685852) then succeeded on main `1b9981849ea91b94620ddea85bc1d048ab300339`; the export freshness gate and all 20 deployment steps passed, including Worker/static assets, Bookkeys iframe and production search. The dedicated HTTP GET/learner browser check for Maths Trainer remains Phase 6.
- **Open work:** 11 issues and 8 PRs remain. Other active PRs include #574 adaptive Maths Trainer evidence foundation, #553 Content Engine PR-delta report, #551 shared sound feedback and #549 Lean/Mathlib rank-nullity pilot. Keep them separate; do not imply they are part of the curriculum pilot.

## Highest-priority working rules

1. **Experience-first product delivery:** build the actual user outcome, not a page describing the architecture, curriculum plan, design rationale, or intended capabilities. See [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md). Internal plans remain internal unless the user explicitly requests them.
2. **Ecosystem-first engineering:** inspect existing code, related repositories, upstream open-source projects, UI references, PRs and branches before rebuilding. Salvage valuable unfinished work against current `main`.
3. **Preservation and validation:** protect working checkpoints and user data, coordinate overlapping work, test the real user journey, and verify Cloudflare production where relevant.
4. **Curriculum completeness:** apply [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md) to all course, lesson, illustration, example, question-bank and assessment work. PRs must demonstrate the use of applicable frameworks and canonical references through traceable teaching/practice/mastery evidence, deterministic checks and independent subject-matter/cold-solvability review. Standard material must be covered within the declared scope, and the intended core skill path must be independently solvable.

Every AI agent must read root `AGENTS.md` and its provider-specific entry point before working. PRs must evidence the delivered user outcome and validation; a documentation or backend-only change must state why direct UI validation does not apply.

## Current operating baseline

- Default branch: `main`.
- **Hard service constraint:** the repository owner has no GitHub Copilot subscription/access. Copilot CLI, Copilot Actions inference, Copilot tokens/secrets and `copilot-requests` permissions must never be introduced as dependencies. Deterministic exact-head validation remains automated; subjective decisions remain eligible for human review. Any other paid-service dependency requires owner approval.
- **Open PRs observed (2026-12-17, refreshed during PR automation work):** 31. The current queue includes PR #725 (automatic PR queue policy); use the live [open PR list](https://github.com/guiltythreee/Limitless/pulls) for exact titles and status. [#567](https://github.com/guiltythreee/Limitless/pull/567) Probability evidence gate; [#568](https://github.com/guiltythreee/Limitless/pull/568) Node 24 action maintenance; [#550](https://github.com/guiltythreee/Limitless/pull/550) curriculum quality parameters/audit; [#553](https://github.com/guiltythreee/Limitless/pull/553) Content Engine PR delta reporting; [#558](https://github.com/guiltythreee/Limitless/pull/558) Logical Reasoning README correction; [#551](https://github.com/guiltythreee/Limitless/pull/551) answer/typing sound feedback; and [#549](https://github.com/guiltythreee/Limitless/pull/549) Lean 4 rank-nullity pilot. Recheck exact head/base and CI before any merge. #567 is one commit behind current main; the other branches are also based on older main snapshots.
- **Merged PRs:** the earlier merges listed here remain merged; subsequent completed work includes [#547](https://github.com/guiltythreee/Limitless/pull/547) (`3b0c33c03001fbb759c0878cc8f3d746cca109c1`), [#556](https://github.com/guiltythreee/Limitless/pull/556) (`42760480cc11e6f785573370f5d59abb78b68353`), [#564](https://github.com/guiltythreee/Limitless/pull/564) (`ef51cdd7f0d24a19743abdc00b1fda85baddceb4`), [#566](https://github.com/guiltythreee/Limitless/pull/566) (`f675c55aa1aa676e7551cc992675f262677dd002`), [#552](https://github.com/guiltythreee/Limitless/pull/552) (`711bc1e5f262ed00c78d9a0b537423a86d3a65dc`), [#554](https://github.com/guiltythreee/Limitless/pull/554) (`b67ac6887c7a61a856d1b4f1307b7cfa23cbe926`), [#555](https://github.com/guiltythreee/Limitless/pull/555) (`ce84efc56c1a99e99ef0f98025be815c4e72609e`) and [#560](https://github.com/guiltythreee/Limitless/pull/560) (`3e9d2e3c5d6a9474176c253ff4430eecf12b9cbe`).
- **Main baseline observed:** `275a86e9abd1703a9ada4e52358bc222161a1436` (2026-12-17; PR #560 was automatically merged after its exact-head Maths Trainer regression and Agent evidence checks passed).
- **Cloudflare production status:** latest completed production verification [#50041289606](https://github.com/guiltythreee/Limitless/actions/runs/50041289606) succeeded on application commit `f675c55aa1aa676e7551cc992675f262677dd002`. The Worker/static assets and production verification passed. Main subsequently advanced through #552 (branch-inventory JSON) and #560 (Maths Trainer test-only file); neither changes deployed application/runtime assets. The later #564 dispatcher change is workflow-only.

- **PR automation state:** The trusted-main controller `.github/workflows/verified-pr-auto-merge.yml` remains the only merge authority; `LIMITLESS_AUTOMERGE_TOKEN` is configured. PR #564 remains the low-privilege event dispatcher. PR #725 updates the policy so low-risk owner-authored PRs no longer need a per-PR opt-in marker; scoped Dependabot updates use the existing dependency-only validator plus OSV and Open-source Tooling checks; all open PRs targeting `main` receive an explicit status/reason in the controller job summary. Drafts, forks, non-Dependabot third parties, manual hold labels, high-risk paths, protected documents and unmapped paths remain fail-closed. UI/visual changes report `VALIDATION_MISSING` until a verified exact-head browser regression validator is mapped. PR #543 and PRs #566/#560 remain historical end-to-end proof for the prior stricter policy; the new default policy's runtime behaviour is not yet proven until PR #725 merges and a main-branch controller run completes.
- **Export/deployment blocker:** Resolved. The five publishers ran successfully on source commit `5f9142b30bade06c986fafdf9d6cf846f21515a9`; generated-export PRs [#493](https://github.com/guiltythreee/Limitless/pull/493) (Statistics), [#494](https://github.com/guiltythreee/Limitless/pull/494) (Logical Reasoning), [#495](https://github.com/guiltythreee/Limitless/pull/495) (Probability), [#496](https://github.com/guiltythreee/Limitless/pull/496) (Linear Algebra) and [#497](https://github.com/guiltythreee/Limitless/pull/497) (Metallurgy) all merged. Cloudflare run #49489613400 passed the five-export freshness gate and completed production deployment/verification.
- **Metallurgy PR status:** source PR [#469](https://github.com/guiltythreee/Limitless/pull/469), generated-export PR [#473](https://github.com/guiltythreee/Limitless/pull/473), documentation handoff PR [#476](https://github.com/guiltythreee/Limitless/pull/476), and refreshed export PR [#497](https://github.com/guiltythreee/Limitless/pull/497) are merged. Duplicate generated bot PR #472 is closed unmerged. The refreshed Metallurgy export, including Study Path, was redeployed and included in Cloudflare run #49489613400.
- **Static export pipeline:** publication through #473 and the refreshed five-export set (#493–#497) is complete. All five `*.source-commit` markers point to `5f9142b30bade06c986fafdf9d6cf846f21515a9`. Cloudflare run #49489613400 passed export freshness, deployment, Bookkeys iframe and production search checks. Quant Trading/Mathematics contextual links are included in the deployed mainline; direct user-facing visual click-through remains unverified.
- PRs #364, #366, #368, #370, #375, #377, #378, #380, #381, #383, #384, #385, #386, #387, #388, #390, #392, #393, #395, #396, #397, #398, #400, #401, #404, #406, #407, #408, #410, #411, #412, #425, #426, #435, #436, #444, #445, #446, #447, #448, #449, #451, #452, #454, #455, #456, #457, #458, #459, #460, #461, #462, #463, #464, #465, #466, #467, #468, #469, #470, #473, #474, #475, #476, #478, #479, #484, #485, #487, #489, #490, #491, #493, #494, #495, #496, #497 and #498 are merged. PRs #477, #482 and #486 are closed unmerged; #482 was superseded by #490 and #486 by #499. PR #499 has since merged.
- PR #411 exact-head checks passed: Agent PR evidence, Build Probability cloud-sync regression, Build Logical Reasoning and backlog intake. Cloudflare run #49342719067 attempt 2 passed on its merge commit.
- Root instructions: [`AGENTS.md`](../AGENTS.md).
- Product acceptance criteria: [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md).
- Full process: [Engineering operating system](ENGINEERING_OPERATING_SYSTEM.md).

## Verified PR auto-merge — 2026-12-15

- **Canonical controller:** `.github/workflows/verified-pr-auto-merge.yml`; policy and operator instructions: `docs/PR_AUTOMATION.md`; pure classifier/tests: `.github/scripts/pr-automerge-policy.cjs` and `.github/scripts/pr-automerge-policy.test.cjs`.
- The controller evaluates open PRs on completed check suites and every 10 minutes. It considers same-repository, non-draft owner-authored PRs under the mapped source/test policy and Dependabot PRs under the scoped dependency-only policy. It requires current base, no latest change-requested review, no conflicts, successful exact-head checks (including `Agent PR evidence`), successful legacy statuses and a final exact-head SHA guard. Stale eligible branches are refreshed through GitHub's non-force update and rechecked. Every open PR targeting `main` is reported with an explicit status and reason.
- **Automatic merge is default for validated low-risk changes.** No per-PR opt-in marker is required. Owner-authored changes must be documentation-only (excluding protected operating documents) or have an exact mapped validator. Dependabot must pass the existing dependency-only scope validator and exact-head Open-source Tooling/OSV checks plus any applicable module build. UI/visual changes report `VALIDATION_MISSING` until a verified exact-head browser regression validator is mapped. Generated HTML exports, `.github/**`, `shared/**`, infrastructure, auth/security, database/migrations, learner-state/storage/progress, protected policy documents and unmapped source paths remain fail-closed. All latest checks must pass; deliberate skips alone are allowed.
- **Token configuration:** repository secret `LIMITLESS_AUTOMERGE_TOKEN` is configured. Fine-grained PAT permissions are Contents read/write, Pull requests read/write and Commit statuses read; no PAT Checks permission is needed because the controller reads checks using the built-in Actions token with `checks: read`. PR #491 also scopes the PR-head policy-test job to `pull_request` events and `contents: read`; only the main-only merge job has write permissions.
- **Runtime evidence:** PR #485 was token-backed auto-merged at its exact checked head by run [#49484065070](https://github.com/guiltythreee/Limitless/actions/runs/49484065070), before the stricter path classifier was added. The first main run after the classifier exposed a shell-quoting defect and failed closed without merging anything; PR #489 corrected it. The current post-hardening main run [#49486124524](https://github.com/guiltythreee/Limitless/actions/runs/49486124524) completed successfully: trusted policy tests passed, the merge controller ran without errors, and it correctly left #490 and #486 untouched because neither had the opt-in marker. A positive auto-merge under the stricter opt-in/path-mapped policy has not yet been observed.
- PR #484 fixed the PAT permission mismatch by routing only check-rollup reads through the built-in Actions token. PR #487 added the path-risk policy and eight Node tests; PR #489 corrected shell quoting; PR #491 applied read-only permissions to PR-head policy testing. Policy tests passed 8/8 on exact PR heads and on the main controller run.
- The connected GitHub integration cannot read/write branch protection (403). This automation does not claim branch protection was configured; issue [#413](https://github.com/guiltythreee/Limitless/issues/413) remains open for administrator setup/verification.
- **Historical manual queue at this checkpoint:** PRs [#499](https://github.com/guiltythreee/Limitless/pull/499), [#501](https://github.com/guiltythreee/Limitless/pull/501) and [#509](https://github.com/guiltythreee/Limitless/pull/509) were then open. #501 and #499 have since merged; #509 closed unmerged after its Quant work was consolidated into #516. Use the current queue above for live state.
- **Production state:** the latest successful Cloudflare production deployment is [run #49537557032](https://github.com/guiltythreee/Limitless/actions/runs/49537557032) on application commit `1ff644c483bd86325b69056b01a65549e404d407`. Current main `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2` includes documentation-only tracker PR #524. PR #501 merged but did not request a production deployment; none of the current open PRs is represented as deployed.


## Agent policy and automatic merge workflow

- **Mandatory reuse skill:** `.agents/skills/reuse-before-build/` vendors the MIT-licensed Reuse Before Build Agent Skill, including its external-candidate and checkpoint references. The upstream files are preserved with their license and exact blob provenance in `UPSTREAM.md`.
- Every substantial implementation, architecture, integration, test-expansion or project-resumption task must load the skill and record a `Take`, `Borrow`, `Build`, `Blocked` or `Needs human approval` decision before implementation. Local code/platform/dependencies are searched before external repositories; external search is only required for a material gap. Small bounded edits are exempt.
- The PR template and Agent PR evidence workflow require an explicit reuse/architecture decision and evidence. PR #411 passed the exact check [run #49342076262](https://github.com/guiltythreee/Limitless/actions/runs/49342076262); this proves the workflow executes and the PR evidence passed.
- PR #470 introduced the exact-head controller; #474 connected the scoped token; #484/#487/#489/#491 hardened checks, path classification, opt-in, shell quoting and permissions. The positive strict-policy runtime proof is now [PR #543](https://github.com/guiltythreee/Limitless/pull/543): controller [#50001613530](https://github.com/guiltythreee/Limitless/actions/runs/50001613530) passed 8/8 classifier tests and merged the exact checked documentation-only head after [Agent PR evidence run #50001590741](https://github.com/guiltythreee/Limitless/actions/runs/50001590741) passed.
- **Main branch protection:** the owner confirmed in GitHub Settings on 2026-12-17 that pull requests are required and the exact **Agent PR evidence** check is required on `main` (with branches required to be up to date). Issue [#413](https://github.com/guiltythreee/Limitless/issues/413) was closed on that owner confirmation. The connected API still returns 403 for independent protection readback, so record the configuration as owner-confirmed rather than API-verified.
- The evidence workflow validates PR-description structure, not the truth of research or implementation quality; reviewers must still verify the cited code and actual user outcome.
- Agents retain repository auto-merge capability; do not require human approvals or create bypass-dependent process assumptions.

## 2026-12-15 active architecture work

- [PR #454](https://github.com/guiltythreee/Limitless/pull/454) merged as `405d365faf6b423980dee32bbb9110491b110e40`, completing issue #415. The canonical academic taxonomy now owns academic descriptions and search categories; its generated projection contains stable node IDs, parent/child relationships, route ancestry and breadcrumb metadata; the existing content engine consumes taxonomy-derived academic category rules.
- The five shared-taxonomy-triggered exports #493–#497 were refreshed from main `5f9142b` and merged. Their consolidated release passed in Cloudflare run #49489613400 on `3fc9efc`. The Metallurgy Study Path source/export (#469/#473) remains deployed; details and native course/progress boundaries are in `docs/METALLURGY_STUDY_PATH_HANDOFF_2026-12-15.md`.
- Quant Trading contextual Mathematics links merged in [PR #475](https://github.com/guiltythreee/Limitless/pull/475) as `9602c6d` and are now included in deployed mainline `3fc9efc`; the site/navigation and production search checks passed in Cloudflare run #49489613400. Direct browser click-through of those contextual links remains unverified.
- The first-base PR #450 is superseded and closed unmerged. No second taxonomy or navigation registry was introduced.
- Historical audit context: issue #415 is closed Done; the cross-section curriculum integrity audit [#417](https://github.com/guiltythreee/Limitless/issues/417) closed Completed via PR #490. Issue [#416](https://github.com/guiltythreee/Limitless/issues/416) subsequently established the stable cross-discipline content-reference contract, now exercised by PR #516. Treat the original #490 report's `not-established` result as historical, not current.
- PR #490 added `shared/studies/curriculum-integrity.mjs` and fixture tests to the existing registration/content-engine pipeline. Its historical report covered 10 sections, 294 registry/search documents, 48 Quant Trading topics and 168 curated resource links; result: zero hard errors, 37 advisories and zero exact duplicate candidates. It distinguished readiness states and used static source/synthetic fixtures only. The stable cross-discipline content-reference contract was established later by #416 and is now being applied by #516. No learner progress or user records were read or changed.
- The export automation blocker is resolved: publisher runs on main `5f9142b` created and validated five generated-export PRs (#493–#497); all five source markers match that build, and Cloudflare run #49489613400 passed the final freshness/deployment gate.
- No course content, progress schema, browser storage, Supabase rows or learner records were changed by #454 or the export refreshes. See [Academic taxonomy handoff](ACADEMIC_TAXONOMY_HANDOFF.md).
## Current mainline and next actions — 2026-12-16

- Current `main` is `672651d432343b3cb4d468446cdcb728c54b4b35` (merged tracker/deployment reconciliation PR #532 after the successful application deployment on `9cba58f5`). The owner visually reviewed the four feature previews and reported no UX issues; sign-off is recorded in the PR discussions for #516, #517, #522 and #523. This clears visual review only. Keyboard-only, 200% zoom, contrast and screen-reader behaviour remain separate checks; #516 also requires authenticated guest/account transition and sync review.
- **Production restored:** Cloudflare deployment [#49796850899](https://github.com/guiltythreee/Limitless/actions/runs/49796850899) passed on the current main commit. The five-export freshness gate, Bookkeys build, content registry and route validation, Studies/navigation interoperability, search compatibility, Wrangler deploy, production Bookkeys route/assets check, Bookkeys iframe smoke and production search-index verification all succeeded. This deployment supersedes the earlier freshness failures #49792203516 (Logical Reasoning export) and #49795094776 (Probability export after source merge). No remaining export freshness blocker is known at this checkpoint.
- **Probability publication:** Probability source lesson PR #523 and generated static-export PR #530 are both merged. The export marker points to the merged source commit `7636efad`; the Cloudflare deployment above verified all five published exports as fresh. Do not rerun the publisher or edit generated output unless a later source change makes the export stale.
- **Outstanding feature work:** #516 and #517 remain Draft. Against current main they are respectively 6 ahead / 14 behind and 14 ahead / 14 behind from merge base `cc76b25a`. #516 overlaps the P6 contract workflow and shared Studies/content registrations changed by mainline merges; #517 overlaps the Cloudflare deploy and Open-source tooling workflows. Preserve their validated code and backup branches, inspect/reconcile each overlap deliberately, and rerun full exact-head checks before marking either ready for review. Do not merge until the remaining manual accessibility checks are completed. #516 additionally needs authenticated account-transition/sync acceptance. #517's eight axe scans reported zero violations, but that does not replace manual keyboard, zoom, contrast and screen-reader review; its seven-asset production smoke should be confirmed after that PR itself is merged and deployed.
- PR #520's workflow-security hardening is merged. Mainline now includes 89 SHA-pinned action references, 38 checkout steps with `persist-credentials: false`, and the recorded repository-wide zero-finding zizmor/actionlint validation.
- PR #522 (Game Theory information and auctions) and #523 (six Probability lessons) are merged. Their preview visual acceptance is recorded. No duplicate lesson registry, new renderer or progress store was introduced.
- PR #531 merged the tracker reconciliation. This entry records the subsequent #530 merge and successful production deployment so the canonical status is current.
- Preserve existing Quant topic IDs, course content and learner progress. No account-state changes or Supabase learner-data operations were performed in this review checkpoint.

### Curriculum follow-on work queued — not included in PR #533

These are separate implementation workstreams. PR #533 establishes the standard and the evidence gate; it does not claim that validators, formal verification or retroactive course audits are already implemented.

1. **TODO — [#535 Operationalise curriculum quality across existing courses](https://github.com/guiltythreee/Limitless/issues/535) — Project #1 status: Todo.** Extend each discipline's current coverage ledger and validators, plus the existing shared curriculum-integrity pipeline where appropriate, so machine-checkable evidence is verified in CI: reference and outcome traceability, valid lesson/problem/solution IDs, prerequisite links, core-solution metadata and assessment mapping. Add tests to the existing owning systems. Pair these checks with independent subject-matter review and cold-solving of Core problems; automate only objective structural facts. Then audit existing curricula progressively, record gaps, and update readiness accurately. Start with one published Mathematics course as the pilot before broad rollout. Do not create another global curriculum registry or change learner-progress contracts.

2. **TODO — [#536 Pilot Lean 4 + Mathlib for formal mathematics verification](https://github.com/guiltythreee/Limitless/issues/536) — Project #1 status: Todo.** Choose one small, self-contained Mathematics unit and formalise a bounded set of definitions/theorems/proofs that are already taught in that unit. Pin the Lean toolchain and Mathlib dependency; use the [official Lean reference](https://lean-lang.org/doc/reference/latest/), [Mathlib 4 library](https://github.com/leanprover-community/mathlib4) and [leanprover/lean-action](https://github.com/leanprover/lean-action) for builds/tests and an axiom audit that rejects unfinished proofs and unapproved axioms. Link each formal result back to its owning lesson and relevant exercises. Keep Lean optional for learners and do not require it for routine exercises or non-formal subjects: kernel-checked proof validity does not establish that an explanation is clear or that a problem is pedagogically fair. Pilot first, measure maintenance/build cost, then decide whether to expand.

### Ten-tool adoption and OpenHands runtime — post-merge record, 2026-12-15

- PR [#501](https://github.com/guiltythreee/Limitless/pull/501) merged to main as 197c244a2545fe830a12e7b264cb3441700a68d7.
- The corrected Docker inspect assertion is present on current main; it accepts both the observed bare no-new-privileges value and the suffixed form. The earlier backup branch backup/pr-501-before-docker-inspect-normalization-20261215 contains the overly strict suffixed-only assertion.
- The actual OpenHands runtime job passed in [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246), job 152483439844. The current-main script and adjacent OpenHands launch/workspace/patch files are byte-identical to the validated code head, so the successful container result applies to the merged source. The post-merge main push run [#49532793340](https://github.com/guiltythreee/Limitless/actions/runs/49532793340) passed all regular jobs but skipped the heavy runtime job by design; no second post-merge dispatch is claimed.
- CI proved the pinned container starts, serves /canvas, binds only to loopback, drops Linux capabilities, disables telemetry, receives only the two intended mounts and no repository/provider credentials, and can write to the disposable mount root and snapshot. It does not prove native Windows/Docker Desktop compatibility or a model-backed paid agent session.
- No production route, Cloudflare asset, Supabase row, learner progress, Bookkeys storage or account state was changed by the tool adoption.

- Targeted rerun confirmation: GitHub reran OpenHands runtime job 152524708819 within run [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246); it completed successfully. The final log confirms the pinned Agent Canvas image and the smoke-pass assertion for loopback-only publishing, dropped capabilities, no-new-privileges, telemetry disabled, the exact two mounts and writable isolated snapshot. This rerun exercised the exact validated source commit; it is not represented as a new workflow_dispatch or a different code revision.

## Recent mainline integration snapshot

These PRs were found merged on 2026-12-14 and are part of the recent integration history:

| PR | Integrated work | Why it matters for follow-up |
| --- | --- | --- |
| [#490](https://github.com/guiltythreee/Limitless/pull/490) | Adds deterministic cross-section curriculum integrity audit to existing registration/content-engine validation. | Merged as `5f9142b`; exact-head Content Processing Engine passed; report covered 10 sections/294 documents/48 Quant topics/168 resource links with zero hard errors and 37 advisories. Stable cross-discipline canonical references remain a #416 contract gap. |
| [#493](https://github.com/guiltythreee/Limitless/pull/493) | Publishes the regenerated Statistics static export. | Merged; `.source-commit` matches `5f9142b`; exact-head PR checks passed and Cloudflare freshness gate passed in #49489613400. |
| [#494](https://github.com/guiltythreee/Limitless/pull/494) | Publishes the regenerated Logical Reasoning static export. | Merged; `.source-commit` matches `5f9142b`; exact-head PR checks passed and Cloudflare freshness gate passed in #49489613400. |
| [#495](https://github.com/guiltythreee/Limitless/pull/495) | Publishes the regenerated Probability static export, resolving the stale Probability blocker. | Merged; `.source-commit` matches `5f9142b`; exact-head PR checks passed and Cloudflare freshness gate passed in #49489613400. |
| [#496](https://github.com/guiltythreee/Limitless/pull/496) | Publishes the regenerated Linear Algebra static export. | Merged; `.source-commit` matches `5f9142b`; evidence-gate description was corrected and exact-head checks passed before merge; Cloudflare run #49489613400 passed. |
| [#497](https://github.com/guiltythreee/Limitless/pull/497) | Publishes the regenerated Metallurgy static export. | Merged; `.source-commit` matches `5f9142b`; evidence-gate description was corrected and exact-head checks passed before merge; Cloudflare run #49489613400 passed. |
| [#475](https://github.com/guiltythreee/Limitless/pull/475) | Adds contextual Mathematics links to 41 mapped Quant Trading topics and each stage, using the existing Studies catalogue. | Merged as `9602c6d`; deployed with current main in #49489613400; direct browser rendering/click-through remains unverified. |
| [#476](https://github.com/guiltythreee/Limitless/pull/476) | Records the seven-unit Metallurgy Study Path curriculum, course ownership, read-only progress signal, content gaps and production evidence. | Merged; Study Path source/export #469/#473 and deployment #49478700914 are verified. |
| [#474](https://github.com/guiltythreee/Limitless/pull/474) | Connects five generated-export publishers to the verified automation token and adds manual-hold labels. | Merged as `8f19f19`; original publisher attempts failed before the token was configured. The secret is now present, but publisher reruns and freshness-verified deployment remain outstanding. |
| [#473](https://github.com/guiltythreee/Limitless/pull/473) | Publishes generated Metallurgy Study Path route and programme navigation from source PR #469. | Merged as `356b6d9`; full Cloudflare run #49478700914 passed, including production route/content, static assets, Bookkeys iframe and search. |
| [#470](https://github.com/guiltythreee/Limitless/pull/470) | Adds exact-head verified PR auto-merge and operating policy. | Merged; controller was subsequently made operational by token setup and hardened through #484/#487/#489/#491. Main evaluation run #49486124524 passed. |
| [#469](https://github.com/guiltythreee/Limitless/pull/469) | Adds seven-unit substantive Metallurgy Study Path inside the canonical Metallurgy app. | Merged; source and export checks passed, generated export #473 and production deployment #49478700914 succeeded. |
| [#338](https://github.com/guiltythreee/Limitless/pull/338) | Codeforces exact-tag replacement behaviour | Recheck old #285/related branches before reimplementing exact-tag logic. |
| [#357](https://github.com/guiltythreee/Limitless/pull/357) | Chapter-level author metadata through shared PDF splitting, Lectern and Bookkeys | Existing chapter-splitting work is already in main; compare the remaining splitter branch family against this integration before adding more. |
| [#358](https://github.com/guiltythreee/Limitless/pull/358) | Source-reviewed MT203 coverage and resource ingestion | Do not restart MT203 ingestion from its older branch; inspect the merged tests, manifests and content first. |
| [#359](https://github.com/guiltythreee/Limitless/pull/359) | Explicit cloud-sync storage registry and guest/account isolation | Reconcile closed #295 and related cloud-sync branches against this mainline implementation. |
| [#360](https://github.com/guiltythreee/Limitless/pull/360) | Mathematics nine-branch architecture | Follow-up #366 placed Game Theory under Applied Mathematics and Quant Trading under Interdisciplinary Paths; #368 adds a validated academic taxonomy map. |
| [#366](https://github.com/guiltythreee/Limitless/pull/366) | Corrected Game Theory and Quant Trading placement in Studies | Preserve the merged academic hierarchy. |
| [#368](https://github.com/guiltythreee/Limitless/pull/368) | Canonical academic taxonomy registry and integrity checks | #369/#371 follow-ups should generate the actual directories and audit curriculum coverage; do not duplicate the taxonomy. |
| [#407](https://github.com/guiltythreee/Limitless/pull/407) | Automatic issue/PR intake into Engineering Backlog Project #1 | New and reopened work is added automatically; this workflow intentionally does not backfill existing items. |
| [#410](https://github.com/guiltythreee/Limitless/pull/410) | Corrected Bookkeys production-source and shared PDF handoff | `tools/typing-next-source/` is the production source; do not resume the old preview as if it were the live reader. |
| [#411](https://github.com/guiltythreee/Limitless/pull/411) | Added archived per-handle Codeforces history to cloud-sync allowlist | The separate `limitless.competition.codeforces-learning-accounts.v1` record now uploads/hydrates with the account, not just on the original device. |
| [#412](https://github.com/guiltythreee/Limitless/pull/412) | Updated Quant Trading cross-links to the existing Probability and Game Theory sections | Reuses the current Limitless routes; no new course content was authored by this queue.

## Current active work — Computer Science and Competitive Programming

- PRs [#435](https://github.com/guiltythreee/Limitless/pull/435), [#444](https://github.com/guiltythreee/Limitless/pull/444), [#445](https://github.com/guiltythreee/Limitless/pull/445) and [#448](https://github.com/guiltythreee/Limitless/pull/448) delivered the Computer Science route, ICPC workspace/persistence repair, six methodology/team lessons and focus-first Regional Qualification interface. PRs [#460](https://github.com/guiltythreee/Limitless/pull/460) and [#463](https://github.com/guiltythreee/Limitless/pull/463) added the production CP/ICPC route, controller and search assertions plus the canonical content-source lookup.
- **Production verified:** Cloudflare run [#49473570679](https://github.com/guiltythreee/Limitless/actions/runs/49473570679) passed with 295 search documents, all six CP/ICPC lessons searchable, `/codeforces-red/` reachable, ICPC stage/lesson/progress hosts present and the controller confirmed to use `limitless.competition.regional-qualification.v1` / `icpcTeam`. The complete subsequent deployment #49474619133 also passed after the Career Pathways export update.
- **Issue #424 is closed as completed.** The six lesson gaps, existing Competition-record persistence and production CP/search-index smoke are complete. No new ICPC progress key or data migration was introduced. Road to Red, Learning Centre, ratings, submissions and account history remain unchanged.
- Computer Science remains a curated resource route, not a claim that Limitless-authored CS courses are published. ICPC uses the existing problem/virtual-contest tools; team readiness simulations remain a team-run workflow.
## Cross-project inventory and immediate reconciliation queue

| Work area | Main source / known location | Existing evidence / branch families found | Next action |
| --- | --- | --- | --- |
| Hub, navigation and deployment | `index.html`, `tools.js`, `worker.js`, `wrangler.jsonc`, `.github/workflows/` | Cloudflare deployment [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) succeeded on main `5b4a28e5`, including the five-export freshness gate, Worker/static assets, Bookkeys iframe, CP/ICPC production smoke and Metallurgy Career Pathways cross-link assertions. | Keep Cloudflare as release truth; verify affected routes after each deploy. |
| Bookkeys | `tools/typing-next-source/` (canonical source), `tools/typing/` (production iframe shell), `tools/typing/bookkeys-app/` (generated output) | Latest production deploy [#49342719067](https://github.com/guiltythreee/Limitless/actions/runs/49342719067) attempt 2 passed on main `5240e784`, including Bookkeys build/staging, route/asset verification, real production iframe Playwright smoke and search-index verification. Attempt 1 had three chunk 404s in the iframe; the retry passed without a source/storage change. E2E coverage verifies EPUB import/progress/rewards/reload/backup, populated IndexedDB v1 records/file bytes/artwork without schema upgrade, chapter edits/reload, PDF/TXT import and short viewport layout. | Do not restart or duplicate the migration. Existing source and test suites cover local persistence/reload and backup of localStorage records. Original PDF/EPUB bytes and artwork remain in the browser's `bookkeys-lib` IndexedDB. All Bookkeys metadata, positions, chapter maps, drafts, annotations, typing progress and reward fingerprints are device-local and explicitly excluded from Supabase; preserve the local IndexedDB/localStorage schemas and user-controlled backup/import contracts. Do not imply cross-device Bookkeys portability. See [`tools/typing-next-source/README.md`](../tools/typing-next-source/README.md) and the [shared PDF handoff](BOOKKEYS_LECTERN_SHARED_PDF_HANDOFF_2026-12-14.md). |
| Lectern and shared chapter splitting | `shared/pdf/chapter-detection.mjs`, `shared/pdf/chapter-splitter.mjs`, `shared/pdf/chapter-metadata.mjs`; app adapters in `tools/lectern/` and `tools/typing-next-source/` | PRs #351/#357/#406 delivered local PDF page-range splitting, Crossref/Thoth DOI chapter metadata/author attribution and shared bookmark/heading detection. Existing `test-lectern.yml` and Bookkeys migration workflow exercise the shared tests and adapters. No second splitter or GPL code from OpenBookPublishers was imported (GPL-3.0 was rejected for the browser-local architecture). Historical feature branches are diverged and overlap integrated code; only visual branches are potential references. | Do not rebuild the splitter. Remaining acceptance is a representative real publisher PDF plus scanned/irregular/manual-boundary fixtures when such files are available. Keep problem detection separate from chapter detection; preserve all Lectern IndexedDB records, annotations and backups. Classify Lectern visual branches in issue #414 before selective visual salvage. See [Bookkeys/Lectern shared PDF handoff](BOOKKEYS_LECTERN_SHARED_PDF_HANDOFF_2026-12-14.md). |
| Probability | `probability-source/`; generated `probability/` export | Multiple historical `feature/probability-*` and `fix/probability-*` branches are present. | Group branches by user-facing feature; preserve the current production design and identify unmerged work with real value. |
| Metallurgy | `metallurgy-source/`; generated `metallurgy/` export | PR [#447](https://github.com/guiltythreee/Limitless/pull/447) adds the NITK Degree Planner; [#461](https://github.com/guiltythreee/Limitless/pull/461) adds four career routes; [#466](https://github.com/guiltythreee/Limitless/pull/466)/[#467](https://github.com/guiltythreee/Limitless/pull/467) add/publish Mathematics and Quant Trading links. PR [#469](https://github.com/guiltythreee/Limitless/pull/469) adds the seven-unit Study Path, published in [#473](https://github.com/guiltythreee/Limitless/pull/473); Study Path handoff #476 is merged. Cloudflare [#49478700914 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) deployed Career Pathways and Study Path. Career Pathways route/content/Math links passed production smoke; Study Path passed source/static export and was included in deployed assets, but the current smoke does not make a direct route GET assertion. See [Degree Planner](METALLURGY_DEGREE_PLANNER_HANDOFF_2026-12-15.md), [Career Pathways](METALLURGY_CAREER_PATHWAYS_HANDOFF_2026-12-15.md), [Study Path](METALLURGY_STUDY_PATH_HANDOFF_2026-12-15.md) and [MT200 practice](MT200_PRACTICE_HANDOFF.md). | Metallurgy regressions, Career Pathways and Study Path tests, static builds/exports and Cloudflare release checks passed. No learner-state changes. Remaining: add direct Study Path production route smoke; manual desktop/mobile and light/dark inspection of Career Pathways and Study Path; confirm Degree Planner cross-account sync separately. Further export/redeployment is blocked until `LIMITLESS_AUTOMERGE_TOKEN` is configured and five fresh exports merge. |
| Competitive Programming | `competition/`, `codeforces-red/` | PRs #435/#444/#445/#448 plus production-smoke PRs #460/#463 are merged. Production smoke in [#49473570679](https://github.com/guiltythreee/Limitless/actions/runs/49473570679) verified the route, six searchable lessons, ICPC workspace/controller and shared Competition persistence contract; full deployment [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) passed. Issue #424 is closed. | Preserve Codeforces account history, ratings, submissions, mistake tags, Road to Red and Learning Centre progress. Keep ICPC checks in Competition's `icpcTeam` subrecord. Issue #290 remains open for authenticated production account transitions; issue #414 tracks historical branch-family review. See [CP reconciliation handoff](CP_PR_RECONCILIATION_HANDOFF_2026-12-04.md) and [CS/CP coverage audit](COMPUTER_SCIENCE_CP_COVERAGE_AUDIT_2026-12-14.md). |
| Regional Qualification learning experience | `competition/` | PR #437 established the one-main-focus daily session flow; PR #448 merged the full 16-week roadmap, analytics, filters and course shelf behind one optional disclosure. No curriculum content, week/topic IDs or progress state was removed. Owner manually verified the updated visuals on 2026-12-15. Production deployment and the complete CP/ICPC and Metallurgy post-deploy suite passed in [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) on `5b4a28e5`. | Preserve `limitless.competition.regional-qualification.v1`, nested `icpcTeam`, cross-tab merge behavior, `selectedDay`, daily task keys, `topicKey(wi, ti)`, mastery, problem log, revision and mock data. Keep the existing 16-week curriculum and progress identities stable unless a separate content audit justifies changes. Issue [#434](https://github.com/guiltythreee/Limitless/issues/434) is now narrowed to subject-filter route persistence: shared roadmap URLs use `#roadmap?subject=<id>`, while legacy `#roadmap` remains the all-subject view. Fix and runtime-level navigation regression coverage are on [PR #515](https://github.com/guiltythreee/Limitless/pull/515), branch `fix/regional-subject-roadmap-deep-links-20261215`. Exact-head checks passed on `86c24bd5`: P6 [#49536433085](https://github.com/guiltythreee/Limitless/actions/runs/49536433085), Site navigation [#49536433030](https://github.com/guiltythreee/Limitless/actions/runs/49536433030), Content Processing Engine [#49536433437](https://github.com/guiltythreee/Limitless/actions/runs/49536433437), and Agent PR evidence [#49536433069](https://github.com/guiltythreee/Limitless/actions/runs/49536433069). PR #515 merged as `2db52600e05a3ca499ef24c871f05435afb3e807`; exact-head P6, Site Navigation, Content Processing Engine and Agent PR evidence checks passed on the PR head. The first Cloudflare attempt correctly blocked on a stale Metallurgy generated export; that independent export was refreshed through PR #518 (merge `1ff644c483bd86325b69056b01a65549e404d407`). Cloudflare deployment [#49537557032](https://github.com/guiltythreee/Limitless/actions/runs/49537557032) then passed all export-freshness checks, Worker/static-asset deployment, Bookkeys production iframe verification and search-index verification. Issue #434 is closed. |
| Mathematics / Studies catalogue | `shared/studies/academic-taxonomy.json`, `shared/studies/registrations.ts`, Mathematics landing route, `studies-catalog.js` | PRs #368/#369 establish the canonical taxonomy and generated directories; #372 separates route status from curriculum readiness. PR #454 merged the academic taxonomy consumer convergence for #415. The latest Cloudflare search/navigation interoperability and production search-index checks passed in [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133). Current-main read-only audit and handoff are in `docs/MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md` and `docs/ACADEMIC_TAXONOMY_HANDOFF.md`. Probability, Logical Reasoning and Calculus are published; Linear Algebra is partial; Statistics is empty; Game Theory is partial (5 authored topics / 11 lessons on main). Open PR [#523](https://github.com/guiltythreee/Limitless/pull/523) adds six Quant-focused Probability lessons (57 → 63 after merge); open PR [#522](https://github.com/guiltythreee/Limitless/pull/522) adds two Game Theory topics/six lessons (17 total after merge). Calculus has 13 lessons after PR [#401](https://github.com/guiltythreee/Limitless/pull/401). Content placement remains governed by [#425](https://github.com/guiltythreee/Limitless/pull/425) and `docs/CONTENT_PLACEMENT.md`; do not duplicate theory or move Quant Trading application lessons before substantive destination coverage exists. | Continue Linear Algebra from sequence 07; review #522/#523 lesson output directly and publish only after the source changes are accepted and their existing export pipelines pass. |
| Quant Trading | `quant-trading/` | The existing 48-topic curriculum remains owned by `quant-trading/`. Draft PR [#516](https://github.com/guiltythreee/Limitless/pull/516) adds the HFT Quantitative Trader first-use path, six career stages, four native courses, optional diagnostic and stable Mathematics references for 83 items across 39 topics. Its exact-head Content Engine, Quant, sync, academic-build and adjacent-project checks passed after current-main integration; it is not merged or deployed. PR [#412](https://github.com/guiltythreee/Limitless/pull/412) retains the existing Probability/Game Theory section links, and #425 governs placement. No Quant theory or learner progress has been migrated. | Use `docs/CONTENT_PLACEMENT.md` for the canonical Mathematics/Quant boundary. Keep Quant material intact while Mathematics destinations are empty, partial or planned; complete direct UX review of #516 before merge. |
| Humanities | `humanities/` | [Humanities handoff](HUMANITIES_IMPLEMENTATION_HANDOFF.md) says PR #327 merged on 2026-12-12. | Revalidate its deployment and next-content boundary against current main; don't surface internal curriculum planning to learners. |
| Content discovery and global search | `scripts/content-engine.mjs`, `content-engine.config.json`, generated registries | PRs #309–#314 are merged; issue [#311](https://github.com/guiltythreee/Limitless/issues/311) remains open for later relationship UI/reporting milestones. | Correct stale handoff sections, then continue only from the first genuinely incomplete milestone. |
| Shared Studies UI and design system | `shared/studies/`, `studies-design-system/` | [Studies visual system](STUDIES_VISUAL_SYSTEM.md); many prior visual/design-system branches remain. | Identify the single canonical implementation and map incomplete migrations; do not start a parallel design system. |
| Account sync and data integrity | `supabase/cloud-sync.js`, `docs/CLOUD_SYNC_STORAGE_REGISTRY.md`, `competition/codeforces-sync.mjs` | PR #359 merged the explicit storage allowlist, guest/account isolation, durable outbox and fail-closed quota handling; PR #296 enabled the same sync runtime on Metallurgy; PR #298 merged CP per-handle history; PR #411 added the previously omitted archived-account history key and upload/second-device hydration test. Build Probability cloud-sync tests and Agent PR evidence passed on #411; Cloudflare #49342719067 attempt 2 deployed successfully. | The local/test harness proves the registered archive uploads and hydrates, but no authenticated real-user account switch or guest import was performed in production. Keep #290 open until that acceptance is independently completed. Original Bookkeys IndexedDB book files/artwork remain local-only, while registered Bookkeys progress/settings records sync. Do not reset/mutate any user records. |
| Learning Pulse / homepage learning intelligence | `home-learning-intelligence.mjs`, `home-learning-completion.mjs`, `home-dashboard.css`, `index.html` | Existing completion/practice model and #390 Tabler-derived styles retained. User-reported homepage footprint/cognitive-load issue addressed and deployed: compact always-visible snapshot; all detailed analytics collapsed behind “View learning details”. No data or progress semantics changed. PR #504 merged; five refreshed generated academic exports merged to satisfy the freshness guard. Cloudflare deployment run #49501424649 passed, including export freshness, content build/validation, route checks, Bookkeys production iframe browser verification and production search-index verification. Manual desktop/mobile light/dark visual acceptance remains outstanding. See [Learning Pulse handoff](LEARNING_PULSE_HANDOFF.md). | Complete direct desktop/mobile light/dark visual acceptance; production deployment and automated smoke checks are complete. |
| Shared learning/player/reward infrastructure | `shared/` | Multiple historical shared-learning and reward branches exist. | Identify canonical contracts and active dependents before making shared changes. |

## Stale handoff findings

- `docs/CONTENT_ENGINE_HANDOFF.md` is not a reliable current-status source as written. Its "Current pull request" section still calls PR #314 open and earlier sections identify PR #313's feature branch as active, while the PR search shows #313 and #314 merged on 2026-12-09. Its recorded main baseline (`da165bd...`) is also behind the 2026-12-14 main baseline above. Update it before further content-engine changes.
- `docs/HUMANITIES_IMPLEMENTATION_HANDOFF.md` records PR #327 as merged on 2026-12-12, but its validation/deployment statements still need to be rechecked against current main and the actual Cloudflare run.
- Branch names are not status. A branch may be a merged source branch, a preserved checkpoint, superseded work, or unreviewed implementation. Do not delete any branch based only on age/name.

## Branch reconnaissance — census complete; semantic classification in progress

- GitHub branch enumeration completed on 2026-12-14: 700 branch refs were returned across pages 1–7; page 8 was empty. No branch was deleted, force-updated, or rewritten.
- The census contains large `backup/*` recovery families for Bookkeys, CP, Mathematics, Metallurgy, themes and prior UI changes. Keep these immutable.
- **Bookkeys/Lectern splitter family:** `feature/bookkeys-lectern-chapter-splitting-20261213` (24 commits ahead / 109 behind at comparison) and `feature/doi-chapter-metadata` (22 ahead / 101 behind) overlap source now merged in #351/#357/#406. Classify them as integrated/superseded; do not merge.
- **Lectern visual salvage candidates:** `feature/lectern-reading-room-redesign` (2 unique commits; 2 CSS/tracker paths), `feature/lectern-visual-assets` (7 unique commits; CSS plus SVG assets), and `feature/home-lectern-visuals` (3 unique commits; homepage-only assets/CSS/markup). Preserve as design/asset references. They are not yet approved for application to the live interface; compare actual user experience and existing shared tokens first.
- **CP overlap family:** `feat/cp-preserve-per-account-learning-history`, `fix/cp-account-switch-atomic-validation`, `fix/cp-backup-export-fail-closed`, `fix/cp-preserve-codeforces-attempt-history`, `fix/cp-reset-all-codeforces-account-histories` and `fix/cp-reward-ledger-reject-corrupt-records` all overlap the merged #298 code paths. Preserve as historical source/checkpoints; do not re-merge.
- **Separate CP UI candidates:** `feature/cp-problem-mistake-tags` / `fix/cp-mistake-tag-actions-main` and `feat/cp-problem-log-datetime-attempt-count-20261118` touch separate UI/log behavior and need current-main behavioral review before salvage. Do not port content-like changes from old branches without user direction.
- PR #407 now places newly opened/reopened issues and PRs into Engineering Backlog Project #1, but does not backfill existing branch work. Issue [#414](https://github.com/guiltythreee/Limitless/issues/414) tracks complete branch-to-PR classification and any focused salvage PRs.
- A 700-branch census is not the same as 700 semantic audits. Branch family classification remains incomplete; branch names/age alone are not reasons to delete.

## Immediate next actions — current main

1. **Define the shared curriculum/content contract:** issue [#416](https://github.com/guiltythreee/Limitless/issues/416) is now unblocked by the completed audit in #490. Define stable cross-discipline content IDs, canonical ownership, contextual references, alias compatibility and route resolution in the existing shared contracts. Keep [#422](https://github.com/guiltythreee/Limitless/issues/422) behind this schema; do not invent lesson IDs or migrate progress early.
2. **Finish Metallurgy Study Path acceptance:** PR [#486](https://github.com/guiltythreee/Limitless/pull/486) remains open under `needs-visual-review`. Refresh its branch against current `main`, rerun exact-head checks, and inspect desktop/mobile at light/dark themes before merge.

## Required next actions — selected development scope

1. **#2 Architecture enforcement:** repository owner must add the exact `Agent PR evidence` check to main's required status checks in Settings → Branches. Main is protected against direct pushes, but the latest recorded required-check list is empty; current API access to read/write protection returns 403. Track in [#413](https://github.com/guiltythreee/Limitless/issues/413).
2. **#4 Bookkeys/Lectern:** current production Bookkeys deployment and iframe smoke passed on #49342719067 attempt 2. Keep the React source, IndexedDB v1 and browser-local original file blobs intact. Shared splitting/detection/DOI integration is already merged (#351/#357/#406). Remaining technical validation is a real publisher PDF plus scanned/irregular/manual-boundary fixtures when available; do not create a competing splitter.
3. **#5 Data integrity:** PR #411 fixes the missing cloud registry key for inactive CP handle archives and is deployed. Keep issue [#290](https://github.com/guiltythreee/Limitless/issues/290) open until authenticated production account switching, guest import/keep and cross-device CP history are accepted. No user account data was read, reset or rewritten.
4. **#5 release path:** completed. Issue [#420](https://github.com/guiltythreee/Limitless/issues/420) is closed. The five per-discipline protected-main publishers are in use; PRs #455–#459 and follow-up export PRs #464/#467 published the current static output. Run #49474619133 passed the five-export freshness gate and full production deployment.
5. **#6 Ecosystem salvage:** continue exact branch-to-PR and feature-family classification under [#414](https://github.com/guiltythreee/Limitless/issues/414). Do not delete, force-update or wholesale-merge historical branches. Lectern visual and CP mistake-tag/problem-log branches remain selective salvage candidates.
6. **#2 closeout:** read back main's required checks after the owner configures the gate; the exact status check must be visible as required, not merely present on the PR.

## Project status template

For each active project, record:

- **Goal / user-facing outcome:**
- **Last verified main SHA and date:**
- **Source paths / canonical implementation:**
- **Active branch(es):**
- **Open PR(s), head/base SHA and dependency links:**
- **Salvageable abandoned work:**
- **Reusable upstream projects / libraries / visual references:**
- **Last known-good commit:**
- **Tests and exact results:**
- **Cloudflare deployment / production verification:**
- **Data and compatibility risks:**
- **Blockers / decisions needed:**
- **Next concrete action:**

## Session closeout checklist

- [x] Update this tracker with the current verified state and date.
- [x] Update the target project's detailed handoff and any linked issue.
- [ ] Record commits, branch/PR links, exact test results and deployment evidence.
- [ ] Preserve the last known-good implementation before extending it.
- [ ] Leave one explicit next action so another session can resume immediately.


## Bookkeys production recovery — 14 December 2026

- Current main baseline: `01d829b1fed85e199c7061e837f749b09221de69` (after the generated Linear Algebra export refresh in PR #386).
- Exact pre-edit backup: `backup/bookkeys-pre-production-iframe-recovery-main-20261214` → `de1e593475878bd03f48748baf956b0e8ccaf596`. The earlier checkpoint `backup/bookkeys-pre-production-iframe-recovery-20261214` is also retained.
- Recovery PR [#385](https://github.com/guiltythreee/Limitless/pull/385) merged as `a6d3cb7f19f97b3d12dc9eac3633f5bdc2bc8471`. Stale PR #376 was closed after its useful changes were selectively reapplied.
- The generated Linear Algebra export PR [#384](https://github.com/guiltythreee/Limitless/pull/384) merged as `8b96938c7158ad9cca6700645a864ba03e621034`; deployment #49309856625 passed.
- Exact-head Bookkeys migration run [#49309773487](https://github.com/guiltythreee/Limitless/actions/runs/49309773487) passed all stages: legacy preservation, persistence, chapter splitter/DOI tests, typecheck, static build, full browser suite, production-path build, asset path validation and local iframe smoke.
- Production Cloudflare run [#49310267022](https://github.com/guiltythreee/Limitless/actions/runs/49310267022) passed. It rebuilt and staged the React app, deployed the Worker/static assets, passed Bookkeys route/static asset verification, and passed a Playwright test against the actual production `/tools/typing/` host iframe. The test verified the app shell, hero, demo, Settings control and shelf tabs; no uncaught browser exceptions or failed Next assets were observed.
- Earlier Cloudflare run #49303702355 was a green no-op because a stale Linear Algebra export caused all deploy steps to be skipped. The generated export PR plus fresh deployment resolved that release blocker. The previous screenshot's exact original runtime fault was not captured; the current production state is now verified working by the real-browser smoke.
- No Bookkeys UI, IndexedDB schema, localStorage key, book files, annotations, reading progress, reward state, Supabase records, or legacy backup data was modified. No browser storage was cleared and no user library data was copied.
- **User verification:** hard-refresh `https://limitless.beyondthelimits.workers.dev/tools/typing/`. Confirm existing library entries remain present in the same browser. If the screen is still blank, capture console and failed network requests before any storage action.


## Queue 2, 4, 5 and 6 — verified update, 2026-12-14

- Main `5240e78493c2896626fe6a86ffae1dcf8c207405` includes merged PR #411. Its cloud-sync allowlist, registry documentation and regression fixture now include `limitless.competition.codeforces-learning-accounts.v1`; this was the missing cloud record for inactive Codeforces handles.
- Bookkeys deployment [#49342719067, attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49342719067) passed the production iframe check and production search-index check. The failed first attempt was retried with no code or data changes; the second attempt succeeded.
- The first failed deploy attempt revealed a transient three-chunk 404 during iframe boot. The successful retry is the current production verification. If this recurs, capture network responses before changing app code or browser storage.
- The first deployment attempt revealed protected-main release failures in Probability and Logical Reasoning. This was resolved on 2026-12-15: issue #420 is closed, all five per-discipline publishers refreshed their generated exports, and the full five-export freshness gate passed in deployment #49474619133.
- PR #412 merged on main after that deployment and changes the navigation links to point at existing sections. It does not change the Bookkeys or PDF code path.
- Backup branches `backup/cp-account-history-cloud-sync-before-fix-20261214` and `backup/queue-2-4-5-6-handoffs-before-refresh-20261214` preserve exact pre-edit code/docs checkpoints. The working branch for these documentation updates remains separate from `main`.


## Learning Pulse homepage footprint correction — 2026-12-15

- Root cause: full completion, course, checklist, practice, recommendation and mistake analytics were all rendered inline on the homepage.
- Branch: `fix/home-learning-pulse-compact-homepage-20261215`; pre-edit checkpoint: `backup/home-learning-pulse-pre-compact-20261215`; base `beef63d461046269907acf2984d5e44afa5c3fdb`.
- Default homepage now presents a compact syllabus snapshot. Detailed course progress, CP checklist, next-practice suggestions, activity and recurring mistakes remain available in a collapsed disclosure.
- Updated `scripts/test-learning-intelligence-ui-contract.mjs` to assert the default-collapsed disclosure and compact summary.
- No storage, progress, grading, route, or curriculum changes.
- Passed on implementation snapshot: P6 UI contract (run #49495519996), Content Processing Engine (#49495519880), Site navigation (#49495519937), Site-wide Search (#49495520043), Agent PR evidence (#49495745141). Direct desktop/mobile light/dark visual acceptance, merge and Cloudflare production verification remain pending.


## Open-source tooling adoption — historical pre-merge review snapshots, 2026-12-15

The dated bullets below preserve state recorded before PR #501 merged. For the current merged state and successful targeted OpenHands rerun, see the post-merge record in the Current mainline and next actions section above.

- Draft PR [#501](https://github.com/guiltythreee/Limitless/pull/501) integrates all ten selected tool groups around existing Limitless owners. Current PR head: `f13d436b33327e27d94ec37262ca79ac1c424a4b`; it contains current main `59d14e9` (zero commits behind; 125 commits ahead) and 44 intended changed paths. The validated code head remains `d826d9b65a2ab52626233519b7fe0632056e7454`; `f13d436` is documentation-only.
- Exact-head Open-source tooling validation [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246) passed all seven jobs, including Docling 2.159.0 HTML/table extraction, Manim 0.22.1 render, and actual OpenHands Agent Canvas 1.54.0 runtime smoke. Browser-quality/axe, Lighthouse, Math-Verify/SymPy, MarkItDown, OpenRefine no-redirect regression, EPUBCheck/Ace, workflow-security and JupyterLite build passed.
- Cross-project exact-head checks passed: Content Processing Engine [#49527644818](https://github.com/guiltythreee/Limitless/actions/runs/49527644818), Bookkeys TypeScript Migration [#49527644216](https://github.com/guiltythreee/Limitless/actions/runs/49527644216), Site navigation [#49527644605](https://github.com/guiltythreee/Limitless/actions/runs/49527644605) and backlog intake [#49527644225](https://github.com/guiltythreee/Limitless/actions/runs/49527644225). Agent evidence is skipped because the PR remains Draft.
- Browser pilots passed four axe scans (two routes × desktop/mobile) with zero violations; Lighthouse CI passed. Pyodide lazy-load reduces initial route transfer from 6,252,724 to 5,960 bytes. The new tooling workflow produced zero zizmor findings and now enforces this result.
- Docling synthetic fixture retained one structured table; Manim current-head MP4 artifact is 122,783 bytes; OpenHands runtime passed loopback-only bind, restricted mounts, dropped capabilities, no-new-privileges and no credentials. JupyterLite artifact is 16,372,487 bytes. None of these artifacts is published to production navigation/assets.
- Acceptance update: owner deferred the representative PDF review until attachments are available. JupyterLite artifact inspection is complete: 16.37 MB compressed / 70.42 MB expanded; service worker precache is empty and caching is opt-in, so it remains CI-only and is not approved for production. Remaining human gates are desktop/mobile light/dark review plus keyboard/200% zoom/screen-reader checks on a working preview, and native Windows/Docker Desktop OpenHands preflight plus an owner-controlled model-backed first-use test. At this historical checkpoint, #501 was still Draft/manual. It subsequently merged as recorded above. The tooling adoption did not mutate Supabase data, learner progress or Bookkeys storage.



### Acceptance review update — 2026-12-15

- Owner explicitly deferred representative PDF/textbook extraction review because the attachment limit was reached. Do not treat the synthetic HTML/table smoke test as PDF/OCR/equation/diagram validation.
- Current branch head `f13d436b33327e27d94ec37262ca79ac1c424a4b` is 125 commits ahead / 0 behind main `59d14e9636589b3607b3c12935b0f5f5f382b718`. Current-head tooling run [#49528839741](https://github.com/guiltythreee/Limitless/actions/runs/49528839741) passed five applicable jobs; OpenHands runtime and manual-heavy tools were intentionally skipped because their full runtime/render checks had already passed on validated code head `d826d9b65a2ab52626233519b7fe0632056e7454`. Current-head cross-project checks #49528839632, #49528840105, #49528839669 and #49528839530 all passed.
- JupyterLite artifact inspection: 16,372,487-byte ZIP; 70,420,595-byte expanded payload; 808 files. The generated service worker precaches nothing and runtime caching is opt-in via `?enableCache=true`. Keep the 16.4 MB artifact out of production; reconsider only after trimming build output/source maps and validating a deliberate cache/offline strategy.
- Lab code inspection confirms labelled range controls, visible focus styling, live status/readout regions and graph alternative text. Existing four axe scans and Lighthouse checks pass; manual keyboard, 200% zoom, screen-reader and light/dark checks remain outstanding because the preview URL is unavailable.
- OpenHands PowerShell launcher was reviewed for Docker readiness, clean snapshot isolation, pinned image, UID-level bind-mount write preflight, loopback-only exposure, dropped capabilities and no-new-privileges. Native Windows execution and a model-backed local run still require the owner's environment.
- At this historical checkpoint PR #501 remained Draft/manual. It subsequently merged; no production deployment or learner/Supabase/Bookkeys data mutation was performed by the tooling adoption.


### Keyboard-operability test extension — 2026-12-15

- Added keyboard `ArrowRight` checks to both lab controls in `tooling/web-quality/audit-labs.mjs` (commit `ad4a8ee7e6c66d386679422bca6b5a3894c58597`). Existing pointer/simulation tests remain intact.
- Exact-head runs #49530142691 (tooling), #49530142690 (Bookkeys), #49530142698 (navigation) and #49530142714 (Content Engine) were pending/in progress at this checkpoint. Await final conclusions; do not infer success from earlier heads.
- Manual screen-reader/zoom/contrast/visual acceptance remained open at this checkpoint; PR #501 was still Draft then and subsequently merged after owner-approved review.


### Final open-source tooling checkpoint — 2026-12-15

- Latest branch head `a569b91bda4e0ef4dc78eb31ccf0b707fd47cbe1` incorporates current main `7afd746fd5b47427fb60168cbde21c346d94ebbf`; branch is 138 commits ahead / 0 behind. The mainline cloud-sync account-switch/tombstone/legacy test additions are retained.
- Exact-head tooling run [#49531427476](https://github.com/guiltythreee/Limitless/actions/runs/49531427476) passed all five applicable jobs, including keyboard-operable lab controls, visible readout updates, Pyodide/JSXGraph interaction, four axe scans and Lighthouse. Bookkeys [#49531427461](https://github.com/guiltythreee/Limitless/actions/runs/49531427461), Content Engine [#49531427478](https://github.com/guiltythreee/Limitless/actions/runs/49531427478), Site navigation [#49531427587](https://github.com/guiltythreee/Limitless/actions/runs/49531427587) and backlog [#49531427503](https://github.com/guiltythreee/Limitless/actions/runs/49531427503) also passed.
- Root cause of the lab styling regression was the wrong relative stylesheet path; both pages now use `../lab.css` and the corrected browser audit passes.
- Cloudflare deployed a PR preview for a569b91 (not production): [Preview](https://02ee91eb-limitless.beyondthelimits.workers.dev). Direct web-reader inspection was inaccessible; owner should perform visual/accessibility review on the preview.
- PDF extraction review is deferred due attachment limit. JupyterLite remains CI-only due its 16.37 MB compressed / 70.42 MB expanded artifact and empty default precache. Remaining human gates: preview visual/accessibility review, 200% zoom/screen reader, native Windows/Docker Desktop OpenHands preflight, and owner-controlled model-backed first-use. At this historical checkpoint PR #501 was ready for review but not yet merged; it subsequently merged as recorded above. Production deployment remained a separate release action. No learner/Supabase/Bookkeys data changes.


- PR #501 evidence-gate text now includes product acceptance, ecosystem/reuse review, concrete scope/evidence, and explicit module owner/data contract/ownership boundary language. Prior gate failures reflect earlier body snapshots; a new PR synchronization commit triggers fresh evaluation.

## GitHub Actions security hardening — PR #520 (open, Draft/manual) — 2026-12-15

- Issue [#510](https://github.com/guiltythreee/Limitless/issues/510) records the original 83 zizmor findings on main. PR [#520](https://github.com/guiltythreee/Limitless/pull/520) carries the remediation; do not mark main remediated until review, merge and post-merge validation complete.
- Pre-sync branch head `ced4cd29ba4d2cad589fa540d8a1c949f0d7a58a` is preserved at `backup/pr-520-before-main-doc-reconcile-20261215`. The new integration uses current main `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2` as first parent and retains all 24 workflow changes from the PR branch. The validated implementation checkpoint is `c3fae91c30a09d69e89876121cd442830dd01b90`; subsequent PR-branch edits are documentation-only.
- Static audit across 24 workflow files: all 89 `uses:` references pin full commit SHAs; all 38 checkout steps set `persist-credentials: false`; five static-export publishers have read-only build/test jobs and a separate trusted-main publisher job. Publish scope is limited to generated output via an automation branch and PR; no publisher directly pushes to `main`.
- The five publishers are Linear Algebra, Logical Reasoning, Probability, Statistics and Metallurgy. They use same-run validated artifacts, source-SHA/freshness checks and scoped write permissions only in trusted main publisher jobs. Both Cloudflare deployment workflows disable setup-node package-manager cache writes. Production deployment is restricted to `refs/heads/main`; manual Bookkeys preview dispatch is restricted to main while its three existing push-preview branches remain unchanged. A workflow-security assertion verifies both job-level ref guards.
- Exact integrated-code validation [#49542620658](https://github.com/guiltythreee/Limitless/actions/runs/49542620658) passed actionlint and zizmor with zero findings across all repository workflows; browser quality, EPUBCheck/Ace, Python verifiers and JupyterLite jobs also passed. Cross-project checks for Bookkeys migration/regression, four discipline builds, Metallurgy, P6/shared studies, Lectern, Maths Trainer, navigation/search, question-quality engine, auto-merge policy and backlog passed; the full run list is retained in PR #520.
- OpenHands runtime and Docling/Manim jobs were skipped by explicit opt-in gates on the integrated-code validation run; OpenHands runtime passed separately on unchanged code in job 152524708819 of [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246). Agent PR evidence is skipped while #520 remains Draft.
- **Human security review remains mandatory:** inspect the least-privilege publisher split, token scope, artifact provenance, source-freshness checks, untrusted artifact/input boundaries, per-command Git authentication and deployment cache behavior. Keep #520 Draft/manual until reviewed. No production deployment, secret rotation, Supabase mutation or learner-data access occurred.

## Current PR review checkpoint — 15 December 2026

- Current main baseline: `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2`. Latest Cloudflare production remains run #49537557032 on application commit `1ff644c483bd86325b69056b01a65549e404d407`; the mainline commits since deployment are documentation-only.
- #516 implementation code head `df0fd726` was checked through all relevant Quant, Content Engine, P6/cloud-sync, shared Studies, Metallurgy, four discipline builds, Bookkeys, navigation, search and backlog validators. Its current head `99cc2d29` only adds its review handoff. The direct 12-item diagnostic-answer audit and non-destructive progress-state review passed. Human first-use, visual, account-transition and sync acceptance remain open.
- #517 saved-theme implementation `a5a07377` and current handoff head `6cd68887` passed Open-source tooling, Content Engine and backlog validation. The first post-fix browser run identified a stale CSS marker in the smoke helper (not an application failure); the helper now expects `:root[data-theme="dark"]` and verifies `/site-theme.js`. The corrected 7-asset production contract, eight axe scans (zero violations), opposing-OS saved-theme tests, Pyodide/JSXGraph interactions and Lighthouse checks all passed. Human visual/accessibility acceptance remains open.
- #516 and #517 each remain one tracker-only commit behind main; #522 and #523 also each have one tracker-only commit behind main. Their changed implementation paths do not overlap that mainline tracker commit. #520 is zero behind main; its security implementation remains unapproved pending human review.
- The current PRs remain open and unmerged. No production deployment, Supabase mutation, learner-state change, Bookkeys data change or database migration was performed.


## Mathematics curriculum expansion — PR #534

- PR [#534](https://github.com/guiltythreee/Limitless/pull/534) merged at `d3308ee` on 2026-12-16. It adds four authored Combinatorics lesson modules and 15 Linear Algebra lessons (21 total), updates shared Mathematics taxonomy/navigation/search and preserves the existing course/progress engines. The five generated static-export PRs [#537](https://github.com/guiltythreee/Limitless/pull/537), [#538](https://github.com/guiltythreee/Limitless/pull/538), [#539](https://github.com/guiltythreee/Limitless/pull/539), [#540](https://github.com/guiltythreee/Limitless/pull/540) and [#541](https://github.com/guiltythreee/Limitless/pull/541) are merged. Cloudflare production deployment [#49846455822](https://github.com/guiltythreee/Limitless/actions/runs/49846455822) passed. ODE content and the existing Linear Algebra scaffold were not duplicated. Complete human review of all new Linear Algebra derivations and first-use keyboard/visual behaviour remains open; see the [release handoff](MATHEMATICS_CURRICULUM_EXPANSION_HANDOFF_2026-12-16.md).

## Strict-policy automatic merge verification — 2026-12-17

- **Result:** successful. The first real automatic merge after the stricter #487 path-classification/opt-in policy was [PR #543](https://github.com/guiltythreee/Limitless/pull/543), merged at 2026-12-17 07:33:03 UTC.
- **Change:** one documentation-only addition to `docs/CI_WORKFLOW_POLICY.md`, describing the existing controller's automatic-merge boundary. The PR body carried `<!-- limitless-automerge: true -->`; its author was the repository owner; it targeted `main`; no hold label or manual-review path applied.
- **Validation:** exact PR-head [Agent PR evidence run #50001590741](https://github.com/guiltythreee/Limitless/actions/runs/50001590741) passed. Main controller [run #50001613530](https://github.com/guiltythreee/Limitless/actions/runs/50001613530) passed all eight existing classifier tests (8 passed, 0 failed), classified the path as `documentation`, confirmed checks and mergeability, and merged exact head `ba28394b5769456ce28d414b617a64e33a47be78`.
- **Merge result:** squash commit `8072fa89864f038aa712da79b9ea973c00faa668` is on `main`. PR #543 is closed/merged; GitHub reported zero open PRs at the post-merge audit.
- **Branch protection:** the owner confirmed that `Agent PR evidence` is a required status check on `main` and that PRs are required. Issue #413 is closed. The API readback limitation remains documented; it does not negate the owner's successful settings confirmation.
- **Production/data:** this PR changed CI documentation only. No application source, generated export, user data, learner state, Supabase record or database schema was changed. The application remains at the successful Cloudflare release recorded above; the two later mainline PRs (#542 and #543) were documentation-only.
- **Remaining scope:** this proves the strict automatic path for a documentation-only PR. It does not expand the allowlist for UI, shared contracts, security, storage, generated exports or unvalidated source paths; those still require their existing manual review and validation.

## Open-issue work snapshot — 2026-12-17

**Main:** `3b0c33c03001fbb759c0878cc8f3d746cca109c1`. **Production:** Cloudflare [run #50016105163](https://github.com/guiltythreee/Limitless/actions/runs/50016105163) succeeded on this exact main SHA. The ten open issues are still open; the PRs below are implementation/audit evidence and are not represented as merged or deployed.

| Issue | Current work / evidence | Remaining acceptance |
| --- | --- | --- |
| [#536](https://github.com/guiltythreee/Limitless/issues/536) Lean formal verification | [PR #549](https://github.com/guiltythreee/Limitless/pull/549) formalises the existing Linear Algebra rank-nullity lesson. Exact-head Lean build, axiom audit and negative fixtures passed in [run #50018759780](https://github.com/guiltythreee/Limitless/actions/runs/50018759780); Linear Algebra build and Agent PR evidence passed. Duplicate Probability pilot #548 was closed unmerged; its branch is preserved. | Independent subject-expert review of the theorem's formal-to-lesson mapping and assumptions. |
| [#535](https://github.com/guiltythreee/Limitless/issues/535) Curriculum quality operationalisation | [PR #550](https://github.com/guiltythreee/Limitless/pull/550) documents repository-wide discipline ownership and quality parameters. The canonical Probability evidence implementation is [PR #567](https://github.com/guiltythreee/Limitless/pull/567), based on `711bc1e`; its exact-head structural validator, evidence fixtures, TypeScript/build/export, Content Engine, shared-study, tooling/security, navigation and Agent PR evidence checks passed. | PR #567 must be refreshed against current main before merge. Independent Mathematics review, Core cold-solving, answer/solution review and accessibility review remain outstanding; do not certify all curricula from the pilot. |
| [#433](https://github.com/guiltythreee/Limitless/issues/433) Sound feedback | [PR #551](https://github.com/guiltythreee/Limitless/pull/551) reuses Bookkeys audio and the shared learning-player shell for answer/typing sound preferences. Exact-head P6, subject builds, Bookkeys browser/TS, Metallurgy, shared-engine, navigation and tooling-security checks passed. | Learner visual/audio acceptance and production verification after merge/deploy. Preferences remain device-local; no grading/progress schema changes. |
| [#428](https://github.com/guiltythreee/Limitless/issues/428) Roadmap index | Updated by issue comment on 2026-12-17 with canonical child issue states and current PR links. | Coordination/index issue remains open while active child work continues; do not duplicate implementation tickets. |
| [#421](https://github.com/guiltythreee/Limitless/issues/421) Architecture programme | The shared learning adoption audit [#554](https://github.com/guiltythreee/Limitless/pull/554) and workflow dependency baseline [#555](https://github.com/guiltythreee/Limitless/pull/555) are merged. Remaining implementation/review work is tracked in [#551](https://github.com/guiltythreee/Limitless/pull/551), [#553](https://github.com/guiltythreee/Limitless/pull/553) and issue-specific human acceptance gates. | Manual learner-experience acceptance for #418 and safe CI optimization only after the Content Engine PR is reviewed/merged. |
| [#419](https://github.com/guiltythreee/Limitless/issues/419) CI/deployment optimisation | [PR #555](https://github.com/guiltythreee/Limitless/pull/555) documents a 500-run/497-completed workflow sample and dependency matrix; Agent PR evidence passed. | Safe next optimisation is npm ci + setup-node caching in Content Engine, after #553 merges. Selective builds remain blocked pending dependency/failure-injection coverage. No checks were removed. |
| [#418](https://github.com/guiltythreee/Limitless/issues/418) Shared learning experience | [PR #554](https://github.com/guiltythreee/Limitless/pull/554) documents the adoption matrix across 11 Studies registrations and specialist exceptions; Agent PR evidence passed. | Desktop/mobile, short-viewport, light/dark, keyboard-only, focus and long-content/equation acceptance remain manual. |
| [#414](https://github.com/guiltythreee/Limitless/issues/414) Branch reconciliation | [PR #552](https://github.com/guiltythreee/Limitless/pull/552) contains the complete first-pass inventory: 853 branches, 531 PRs; 352 backup/checkpoint, 320 merged-PR-associated, 98 closed-unmerged, 78 unlinked, 5 open-PR branches. No refs were deleted or rewritten; Agent PR evidence passed. | Changed-file/behaviour review of 98 closed-unmerged and 78 unlinked branches before salvage/retirement recommendations. |
| [#394](https://github.com/guiltythreee/Limitless/issues/394) Bookkeys defect | Issue still lacks a description or reproduction; a comment requests exact route, repro steps, expected/actual, browser/device and evidence. | Blocked pending a reproducible report. No speculative reader changes made. |
| [#311](https://github.com/guiltythreee/Limitless/issues/311) Content engine roadmap | M4 static CP syllabus adapter is complete in merged [PR #314](https://github.com/guiltythreee/Limitless/pull/314). M6 is implemented in [PR #553](https://github.com/guiltythreee/Limitless/pull/553): exact-head Content Engine base-worktree scan/report passed in [run #50020268983](https://github.com/guiltythreee/Limitless/actions/runs/50020268983); Agent PR evidence now passes in [run #50021674343](https://github.com/guiltythreee/Limitless/actions/runs/50021674343). | Merge/review M6; relationship UI M5 remains deferred until relevance quality is manually reviewed. |

### Preservation and merge boundary

- All eight open PRs above are based on the recorded `main` SHA. Do not merge stale-base PRs without rechecking exact-head CI and current mergeability.
- No PR in this snapshot has been merged by this session. The existing strict auto-merge policy does not authorise these shared/UI/source/CI changes for automatic merge.
- No application changes from these PRs are deployed. The Cloudflare run above is the pre-PR current-main baseline.
- Keep #394 blocked on user reproduction; keep #414/#418/#419/#421/#428/#535/#536/#311 open until their remaining explicit acceptance conditions are met.

## Automatic PR merge expansion — PR #547 — 2026-12-17

- **Main merge:** PR [#547](https://github.com/guiltythreee/Limitless/pull/547) merged as `3b0c33c03001fbb759c0878cc8f3d746cca109c1`. It changed only the trusted auto-merge classifier and its unit tests; no application code or learner data changed.
- **Exact-head policy validation:** [Verified PR auto-merge run #50015780747](https://github.com/guiltythreee/Limitless/actions/runs/50015780747) passed the expanded 14-test policy suite. The refreshed [Agent PR evidence run #50016047269](https://github.com/guiltythreee/Limitless/actions/runs/50016047269) passed. Cloudflare Workers Builds passed for the PR, and post-merge [Cloudflare deployment #50016105163](https://github.com/guiltythreee/Limitless/actions/runs/50016105163) completed successfully on the merge commit with production route, assets, Bookkeys iframe and search-index verification.
- **New explicit allowlist:** isolated Maths Trainer tests, selected Bookkeys tests, four Lectern tests, selected P6 learning-player/CP tests, and two discipline tests that also require P6. Probability learning-intelligence changes require both Build Probability and P6; Metallurgy MT203 learning-intelligence changes require both Metallurgy Regression Tests and P6.
- **Fail-closed exclusions remain:** UI/visual changes, shared application architecture, workflows/infrastructure, authentication/security, storage/progress/rewards, backups/sync, generated exports, helper files and unmapped test/source paths remain manual.
- **Positive test-only proof:** expanded-path auto-merging was subsequently demonstrated by automatically merged PRs [#566](https://github.com/guiltythreee/Limitless/pull/566) and [#560](https://github.com/guiltythreee/Limitless/pull/560); exact validator/controller evidence is recorded in the latest reconciliation below.

## Earlier main and automatic test-only merge proof — 2026-12-17 (historical snapshot; superseded by the post-merge reconciliation below)

**Baseline at that snapshot:** `main` was `3e9d2e3c5d6a9474176c253ff4430eecf12b9cbe`. There were **10 open issues and 7 open PRs**. The open PR queue is #567 (Probability evidence gate), #568 (Node 24 auto-merge action maintenance), #550 (curriculum quality system), #553 (Content Engine PR delta report), #558 (Logical Reasoning README correction), #551 (shared answer/typing sounds), and #549 (Lean rank-nullity pilot). Older Probability candidates #546, #559 and #565 were closed unmerged and consolidated into #567; their refs were preserved. #562 was closed unmerged because merged PR #564 provides the safer separate-dispatcher architecture.

**Latest production verification:** Cloudflare deployment [#50041289606](https://github.com/guiltythreee/Limitless/actions/runs/50041289606) completed successfully on application commit `f675c55aa1aa676e7551cc992675f262677dd002`. Later current-main commits #552 and #560 change only an internal branch-inventory JSON and a Maths Trainer regression test; #564 changes workflow orchestration. Those changes do not alter deployed application/runtime assets.

**New verified automatic merge proof:** PR [#566](https://github.com/guiltythreee/Limitless/pull/566) added two whitespace-trimming cases to the existing Maths Trainer input-validation test file. Its exact-head Maths Trainer Regression Tests [#50041179909](https://github.com/guiltythreee/Limitless/actions/runs/50041179909) and Agent PR evidence [#50041179910](https://github.com/guiltythreee/Limitless/actions/runs/50041179910) passed. Trusted controller [#50041199926](https://github.com/guiltythreee/Limitless/actions/runs/50041199926) passed all 14 policy tests and explicitly logged that it merged validated head `18339168dbc8ae3d575d78443e62b1940333c52e`. Merge commit: `f675c55aa1aa676e7551cc992675f262677dd002`.

A second independent test-only PR [#560](https://github.com/guiltythreee/Limitless/pull/560) changed only `tools/math/tests/test-math-answer-validation.cjs`. Exact-head Maths Trainer Regression Tests [#50042110667](https://github.com/guiltythreee/Limitless/actions/runs/50042110667) and Agent PR evidence [#50042110783](https://github.com/guiltythreee/Limitless/actions/runs/50042110783) passed. Trusted controller [#50042098268](https://github.com/guiltythreee/Limitless/actions/runs/50042098268) approved the routine policy path and explicitly logged merging validated head `4a6641f9c6a81b6924662dfe09b9fa9f2040ce1b`. Merge commit on main: `3e9d2e3c5d6a9474176c253ff4430eecf12b9cbe`.

Together, #566 and #560 prove the expanded Maths Trainer test-only auto-merge path works end to end. They do not prove every newly mapped Bookkeys, Lectern, P6, Probability or Metallurgy path; each requires its exact path, exact-head required validator(s), Agent PR evidence and trusted-controller eligibility. All manual/high-risk exclusions remain unchanged.

**Probability follow-up:** [PR #567](https://github.com/guiltythreee/Limitless/pull/567) passed its corrected exact head `1abaebf52c6ea94125cab726eeb6bebe83aced5c`: Build Probability [#50042182431](https://github.com/guiltythreee/Limitless/actions/runs/50042182431), Content Engine [#50042182387](https://github.com/guiltythreee/Limitless/actions/runs/50042182387), shared study engine [#50042182465](https://github.com/guiltythreee/Limitless/actions/runs/50042182465), tooling/security [#50042182413](https://github.com/guiltythreee/Limitless/actions/runs/50042182413), navigation [#50042182476](https://github.com/guiltythreee/Limitless/actions/runs/50042182476) and Agent PR evidence [#50042198777](https://github.com/guiltythreee/Limitless/actions/runs/50042198777) passed. The branch was created from `711bc1e` and is **one commit behind current main** after #560, so update it and rerun affected checks before merge. Independent Probability subject review, Core cold-solving, theorem/solution/answer-key review and accessibility/first-use review remain incomplete. Keep #567 open and manual until those human gates are completed.

**Recovery policy:** Closed/superseded branches remain intact. No historical branch was deleted or force-updated by this reconciliation.


## Curriculum quality contract implementation and interim export reconciliation — 17 December 2026 (superseded by final publication below)

- **Current main:** `e4e0b24e4ab0a8cea46787dcc407b02d83011c80`. PR #570 merged as `6bcfa0bc3e2c7b7db9f894a66ddfa65d6915d6c0` (merged by the repository owner); PR #573 subsequently merged the Node 24 workflow maintenance.
- **Implementation:** [PR #570](https://github.com/guiltythreee/Limitless/pull/570) delivered the 17-parameter catalog mapped to nine profile groups, TypeScript profile contract, deterministic catalog/profile validation, source-only validation mode, regression fixtures and integration into the existing Content Engine report/workflow.
- **Five draft profiles:** Logical Reasoning (course), Quant Trading (applied programme), MT202 (applied module), Computer Science (resource directory) and Statistics (empty workspace). The final report records **5 profiles, 0 hard errors, 73 review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles, 0 certified profiles and 6 unprofiled registrations**. The 73 findings are deliberate human-review/evidence gaps, not CI failures. The Statistics scope-classification warning was corrected before the final report.
- **Exact-head validation:** 21 checks passed, 9 conditional checks were skipped, and 0 failed or remained pending. Content Engine unit fixtures, source-owned profile audit, integrated curriculum audit, generated Studies catalogue, content/search compatibility, affected discipline builds/type-checks, shared Studies engine, browser quality, workflow security and Agent PR evidence passed. Artifact: `curriculum-integrity-report.json` from Content Engine run #50046292227.
- **Duplicate-work reconciliation:** [PR #569](https://github.com/guiltythreee/Limitless/pull/569) and [PR #550](https://github.com/guiltythreee/Limitless/pull/550) were closed unmerged as superseded; their branches remain intact. The unique search-exclusion guard and workflow path coverage from #569 were ported into #570.
- **Production publication is not complete:** Cloudflare deploy runs [#50046730219](https://github.com/guiltythreee/Limitless/actions/runs/50046730219) and [#50046851898](https://github.com/guiltythreee/Limitless/actions/runs/50046851898) stopped at the export-freshness gate because the Probability `.source-commit` marker was stale. No production deployment occurred.
- **Generated export PRs awaiting manual review:** [#575 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/575), [#576 Statistics](https://github.com/guiltythreee/Limitless/pull/576), [#577 Probability](https://github.com/guiltythreee/Limitless/pull/577), [#578 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/578) and [#579 Metallurgy](https://github.com/guiltythreee/Limitless/pull/579). All five source publishers completed successfully; each export PR's Content Engine checks and latest Agent PR evidence passed.
- **Auto-merge boundary:** the trusted controller deliberately skips these generated-export PRs. Their output directories have no exact-path validator mapping in `.github/scripts/pr-automerge-policy.cjs`; adding the body opt-in marker alone would not make them eligible. Keep them manual unless the owner explicitly approves a policy change or manual merge.
- **Next publication step:** review and merge the five export-only PRs. Their merges will refresh all five source markers; then verify a new Cloudflare deployment and production routes/assets. Do not edit `.source-commit` markers by hand.
- **Remaining human curriculum work:** keep issue #535 open. The five profiles remain drafts; subject-owner review, authoritative references, accessibility, outcome-to-teaching/practice/assessment evidence and Core cold-solvability are not certified by deterministic CI.
- **Other open PRs remain separate:** #574 adaptive Maths Trainer evidence, #580 Probability source-backed evidence, #567 Probability evidence gate, #553 Content Engine PR delta report, #558 Logical Reasoning README correction, #551 shared sound feedback and #549 Lean rank-nullity pilot; #581 post-merge tracker reconciliation.


## Final curriculum-quality publication and Cloudflare deployment — 17 December 2026

- **Current main:** `f3ecc484a260b915ae580deba3c8766a168b6d2c`.
- **Merged implementation:** PR #570 merged as `6bcfa0bc3e2c7b7db9f894a66ddfa65d6915d6c0`. PRs #575 Linear Algebra, #576 Statistics, #577 Probability, #578 Logical Reasoning and #579 Metallurgy refreshed all five generated static exports. PRs #558, #580 and #581 also merged. Duplicate implementation PRs #550 and #569 remain closed unmerged with their branches preserved.
- **Curriculum quality report:** 5 profiles, 0 hard errors, 73 review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles, 0 certified profiles and 6 unprofiled registrations. Exact-head validation recorded 21 passed checks, 9 conditional skips and 0 failures. Findings remain human review evidence; they are not automatic certification.
- **Production deployment:** [Cloudflare run #50049246080](https://github.com/guiltythreee/Limitless/actions/runs/50049246080) succeeded on the current main commit. All five export freshness checks passed; Bookkeys production build, content registry/routes, Studies/navigation, search compatibility, Worker/static assets, Bookkeys production iframe and production search index checks passed. This is the verified production deployment after the curriculum contract merge.
- **Auto-merge boundary:** generated export directories remain outside the trusted auto-merge validator allowlist and were merged manually after their exact-head checks passed. Do not weaken the policy or add export-path mappings without a separate review.
- **Issue #535 remains open:** the metadata contract pilot is implemented, but subject-owner scope/reference approval, independent review, accessibility and Core cold-solvability remain human gates. The five profiles stay drafts.
- **Next curriculum layer:** [PR #582](https://github.com/guiltythreee/Limitless/pull/582) adds topic/concept, visual, worked-example, practice-progression and option-specific question evidence. Its Agent PR evidence passed, but its Content Engine check was cancelled after main advanced to `f3ecc`; update it to current main and rerun the exact-head workflow before merge.
- **Other open PRs:** #583 Maths Trainer adaptive evidence foundation, #582 topic/visual/question evidence, #553 Content Engine PR delta report, #551 shared sound feedback and #549 Lean rank-nullity pilot; #585 final curriculum-quality production reconciliation. There are 6 open PRs and 11 open issues.


## Post-PR #582 mainline status — 17 December 2026

- **Current main:** `f196daf07f5b73028de0eb6e86f885eca18cd75a`; PR #582 merged as `f196daf07f5b73028de0eb6e86f885eca18cd75a`.
- **Topic/concept and question-evidence layer:** exact-head PR #582 CI passed on `53a9a1f77b7d9cdd10f8a13f5b0ea9af887c8169`. The Content Engine artifact records 5 profiles, 0 hard errors, 76 profile review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles and 0 certified profiles. Topic-evidence gaps remain visible for Logical Reasoning, MT202 and Quant Trading; six registrations remain unprofiled.
- **Human-review boundary:** topic/source references, actual asset-file existence, visual accuracy, worked-solution correctness, practice suitability and independent Core cold-solvability remain separate gates. No profile is certified.
- **Next validation layer:** [PR #587](https://github.com/guiltythreee/Limitless/pull/587) is a draft dependency graph/invalidation implementation. Its exact-head CI and generated report review are not yet complete.
- **Production status:** the latest successful Cloudflare deployment is still [run #50049246080](https://github.com/guiltythreee/Limitless/actions/runs/50049246080) on commit `f3ecc484a260b915ae580deba3c8766a168b6d2c`, before PR #582. All five export refresh PRs #588–#592 were generated from the post-#582 source builds and are awaiting owner review/merge; no post-#582 production deployment is claimed.
- **Open work:** 11 issues and 10 PRs at this snapshot, including #587 (draft dependency/invalidation), #583 (Maths Trainer), #553 (Content Engine delta report), #551 (sound feedback) and #549 (Lean pilot). Five generated export PRs #588–#592 remain outside the trusted auto-merge allowlist pending owner review.


## Maths Trainer adaptive learning — issue #572 — 17 December 2026

- **Phase 1 — evidence foundation:** [PR #600](https://github.com/guiltythreee/Limitless/pull/600) merged. It adds versioned skill/family taxonomy, displayed-prompt identity and additive attempt metadata to the existing Maths Trainer.
- **Phase 2 — calibrated learner evidence:** [PR #640](https://github.com/guiltythreee/Limitless/pull/640) merged. The pure `tools/math/learner-model.js` API uses a Beta(2,2) prior, reports posterior uncertainty and partitions evidence by exact skill and difficulty band.
- **Phase 3 — first-use screening:** [PR #622](https://github.com/guiltythreee/Limitless/pull/622) merged. It adds an untimed 18-skill screen, pause/resume, skips, transparent observations and three-question confirmation. Screening misses alone do not diagnose weakness.
- **Phase 4 — adaptive exercise planner:** [PR #648](https://github.com/guiltythreee/Limitless/pull/648) merged to `main` as `08956d5ca579dd1673d47603a63ffe73e78662a1`. It adds a 12-question adaptive plan, per-strategy rationale and evidence-change explanations, exact taxonomy-targeted generation, unseen-family transfer safeguards, mixed-tier execution, and additive strategy metadata on existing attempts/runs. The planner balances remediation, transfer, maintenance, adjacent-tier progression and neutral evidence gathering.
- **Phase 4 exact-head validation:** final PR head `a89cee646adde72241a6d82db31626c44cc2b2ff` passed Maths Trainer Regression Tests [#50079294846](https://github.com/guiltythreee/Limitless/actions/runs/50079294846), Content Engine [#50079294915](https://github.com/guiltythreee/Limitless/actions/runs/50079294915), Site Navigation [#50079294777](https://github.com/guiltythreee/Limitless/actions/runs/50079294777), Agent evidence [#50079294880](https://github.com/guiltythreee/Limitless/actions/runs/50079294880) and Project status sync [#50079294860](https://github.com/guiltythreee/Limitless/actions/runs/50079294860). The later docs-only commits also passed Agent evidence and backlog sync. No unresolved review threads were present at merge.
- **Phase 5 — longitudinal progression and retention:** [PR #652](https://github.com/guiltythreee/Limitless/pull/652) merged as `0c36a15a1dab60ab53b6761babd6429eb216c392`. It adds a pure delayed-review scheduler and a Spaced retention check panel. Only exact-skill/exact-tier demonstrated competence with at least five distinct independent scored prompts and two available question families is eligible. Initial spacing defaults are 1, 7 and 30 days; each review has three fresh prompts, with the middle question requiring an unseen family. The interval advances only after three distinct independent scored answers across at least two families; incomplete/assisted/skipped/timed-out/repeated/fallback responses do not consume it. Completed-review metadata is additive to existing attempt/run history and survives the bounded run-summary window; no new storage key, database, dependency or generator was added.
- **Phase 5 exact-head validation:** head `9a544b3cf21f0d07083499f74473016b7dff891f` passed Maths Trainer Regression Tests [#50089444525](https://github.com/guiltythreee/Limitless/actions/runs/50089444525) (all 28 test files), Content Engine [#50089444443](https://github.com/guiltythreee/Limitless/actions/runs/50089444443), Site Navigation [#50089444554](https://github.com/guiltythreee/Limitless/actions/runs/50089444554), Agent evidence [#50089444420](https://github.com/guiltythreee/Limitless/actions/runs/50089444420) and Project status sync [#50089444502](https://github.com/guiltythreee/Limitless/actions/runs/50089444502). All passed. Direct desktop/mobile/keyboard/screen-reader review remains outstanding for Phase 6.
- **Phase 5 assessment/retention correctness follow-up:** [PR #659](https://github.com/guiltythreee/Limitless/pull/659) merged as `5ac89f7c17378a36e866b3d6dadc8661aca30c94`. Screening and confirmation responses now carry an explicit assessment-session identity; session counts and first/last practice timestamps exclude baseline assessment sessions. Delayed-retention eligibility uses a practice-only learner model and defensively excludes assessment rows, while first-use assessment evidence remains available to adaptive diagnosis/planning. Exact-head Maths Trainer Regression Tests [#50092674418](https://github.com/guiltythreee/Limitless/actions/runs/50092674418) passed all 28 test files; Agent evidence [#50092674438](https://github.com/guiltythreee/Limitless/actions/runs/50092674438) and backlog sync [#50092674437](https://github.com/guiltythreee/Limitless/actions/runs/50092674437) passed.
- **Diagnostic safeguards:** a provisional concern still requires at least five distinct displayed prompts, two independent incorrect prompts, two known question families and posterior probability of accuracy below 0.65 of at least 0.90. Repeated prompts count once; assisted/hinted answers, skips, timeouts and unknown outcomes are excluded. Slow accurate work is separate from conceptual correctness. No sibling/parent inference occurs.
- **Transfer safeguard:** recent-family coverage is built only from independent correct/incorrect observations. Assisted responses, hints, skips, timeouts and repeated prompt identities cannot consume an unseen-family slot. If the generator cannot produce a new prompt/family, the run marks the question as evidence gathering rather than claiming a transfer check.
- **Simulation evidence:** Phase 2 deterministic tests simulated 1,000 learners per cohort with 12 varied prompts: true accuracy 0.90 produced a 0.000 false-concern rate; true accuracy 0.45 produced a 0.527 concern-detection rate. These are synthetic policy checks, not real-cohort calibration.
- **Production:** Cloudflare deployment [#50087092848](https://github.com/guiltythreee/Limitless/actions/runs/50087092848) succeeded on main `6fee5b572d492a3ff1836b52866f171c3b227e3a`. Post-Phase-5 Cloudflare deployment [#50089949073](https://github.com/guiltythreee/Limitless/actions/runs/50089949073) succeeded on merge commit `0c36a15a1dab60ab53b6761babd6429eb216c392`; all deployment steps passed and the Math Trainer HTML plus retention-review.js were uploaded. Dedicated HTTP GET and learner-facing browser checks remain Phase 6.
- **Phase 6 automated data contract:** [PR #658](https://github.com/guiltythreee/Limitless/pull/658) merged as `55967e214616bfb184fd4a989e32c912c78e6f1e`. It verifies completed review summaries and attempt-level markers survive the existing MathStorage adapter, JSON serialization/deserialization and the additive import path; legacy progress files remain valid and the 500-run/5,000-attempt bounds are unchanged. Exact-head Maths Trainer Regression Tests [#50091388256](https://github.com/guiltythreee/Limitless/actions/runs/50091388256), Agent evidence [#50091388156](https://github.com/guiltythreee/Limitless/actions/runs/50091388156) and project sync [#50091388007](https://github.com/guiltythreee/Limitless/actions/runs/50091388007) passed. This verifies the serialization contract, not an actual browser download/upload round-trip.
- **Phase 6 documentation reconciliation:** this tracker/handoff update is submitted in [PR #661](https://github.com/guiltythreee/Limitless/pull/661); runtime code is unchanged.
- **Remaining:** Phase 6 direct browser/mobile/keyboard/screen-reader acceptance, actual browser export/download and import/upload round-trip, final learner-data preservation acceptance, and a dedicated production HTTP GET/smoke check for the Maths Trainer route. Manual UX review has not been performed; static regression tests are not a substitute.
- **Preservation:** no existing attempt history, localStorage/IndexedDB keys, import/export formats, XP/rewards, account state, Supabase records, routes or progress are deleted, rewritten or migrated. No new persistence key or cloud store is introduced. Existing generator IDs remain unchanged.
- **Handoff:** `docs/MATH_TRAINER_ADAPTIVE_LEARNING_HANDOFF_2026-12-17.md`.

## Open-source integrations and Lean — reliability audit and project to-do (17 December 2026)

**Audit baseline:** current-main pointer recorded in the tracker header: `4b37f15ba6ed80b5e5107040f455a3180a647f23`. The latest Cloudflare deployment attempt recorded there, [#50052493101](https://github.com/guiltythreee/Limitless/actions/runs/50052493101), failed safely at the Statistics export-freshness gate; this is a publication blocker, not evidence that the tooling integrations themselves failed. Do not bypass the export gate.

### Findings — verified repository state

- **Ten-tool adoption is real and merged.** PR [#501](https://github.com/guiltythreee/Limitless/pull/501) merged as `197c244a2545fe8300a12e7b264cb3441700a68d7`; the adoption release was deployed by Cloudflare run [#49533383211](https://github.com/guiltythreee/Limitless/actions/runs/49533383211). The ten groups and their intended boundaries are documented in `docs/OPEN_SOURCE_TOOLING_ADOPTION.md`: workflow security (actionlint/zizmor), web quality (axe/Lighthouse), maths answer comparison (Math-Verify/SymPy), document extraction (Docling/MarkItDown), EPUB validation (EPUBCheck/Ace), browser Python (JupyterLite/Pyodide), interactive maths (JSXGraph), animation (Manim), dataset cleaning (OpenRefine), and isolated coding agent (OpenHands).
- **The tools do not all run in production.** Pyodide and JSXGraph are static browser labs; JupyterLite and Manim are build/CI artifacts; Docling/MarkItDown, OpenRefine and OpenHands are local/authoring tools; actionlint/zizmor, axe/Lighthouse and the maths verifier are CI/authoring checks. This separation is intentional. The tools are not a second learner runtime, datastore, curriculum registry or question engine.
- **The follow-up hardening PR is merged.** PR [#517](https://github.com/guiltythreee/Limitless/pull/517) is closed as merged. It adds saved Light/Dark preference handling, keyboard-visible readouts and a production asset smoke contract for the two browser labs. Its PR description still leaves human visual review (including 200% zoom, contrast and screen-reader interaction) outstanding. The inspected adoption handoff still contains historical wording that calls this follow-up unmerged; treat that wording as stale. A post-merge Cloudflare run proving the new asset smoke against the current production deployment was not established by this audit.
- **Automated coverage now has a scheduled cadence.** The existing `.github/workflows/open-source-tooling.yml` runs lightweight checks weekly and heavyweight Docling/Manim/OpenHands checks monthly, with manual dispatch and explicit PR opt-in retained. Each run publishes a dated JSON/Markdown health artifact keyed to its exact commit and run ID; skipped checks are not reported as healthy.
- **The machine-readable integration inventory is now merged.** `tooling/integrations/registry.json` records ten adopted tool groups and the separate Lean pilot, with authoritative pin sources, ownership, contract tests, security boundaries, upgrade/fallback policy and evidence state. The standard-library validator runs in the existing tooling workflow.
- **No Dependabot configuration was found at the conventional `.github/dependabot.yml` path.** This is a path-specific finding, not a claim that no dependency-update automation or open update PRs exist: the live PR queue includes framework/Wrangler, Docling and other toolchain update work. Establish one canonical update mechanism after checking for any alternate configuration.
- **Math verification is deliberately bounded.** Math-Verify/SymPy compare parsed answer expressions and numeric values; they do not prove a derivation, validate all assumptions, establish question quality or replace expert review. The current tests are answer-comparison regressions, not a broad discipline benchmark with calibrated false-accept/false-reject rates.
- **Lean remains a separate author/reviewer pilot.** Issue [#536](https://github.com/guiltythreee/Limitless/issues/536) is open; PR [#549](https://github.com/guiltythreee/Limitless/pull/549) is open and not merged. It pins Lean 4.37.0 and Mathlib, maps the rank-nullity proof to the existing Linear Algebra lesson, and has exact-head build/axiom-audit evidence recorded in the PR. Its remaining acceptance gate is independent subject-expert review of the formal statement and assumptions. Lean is not a learner runtime dependency and must remain optional.
- **Known validation gaps remain explicit:** real PDF/OCR extraction review; native Windows/Docker Desktop OpenHands preflight and a model-backed first-use run; manual accessibility review of the browser labs; OpenRefine's internal/unversioned API compatibility on upgrades; JupyterLite's size/offline/cache/browser suitability before any production promotion; and review of generated Manim output before publication. These are not implied complete by the synthetic/CI tests.
- **No learner-data migration is required for this reliability work.** Keep the existing course-owned schemas, Cloudflare/Supabase boundaries, Bookkeys IndexedDB, local learner progress and current question IDs unchanged. Do not execute OpenRefine recipes against canonical data or expose private files/credentials to OpenHands.

### Project To-Do — integration reliability

1. [x] **Create one machine-readable integration registry.** Record each tool/group, exact direct and transitive version source, upstream project/revision, licence and model-licence caveats, execution boundary (CI/local/browser/production), owning path, consumer/call site, functional and contract tests, upgrade policy, security boundary, fallback/removal path, human acceptance gates, and last verified commit/run. Generate or validate the human-readable adoption summary from this source rather than duplicating version facts. Do not create a second curriculum or learner-data registry.
2. [ ] **Map every integration to a real contract test.** For each group, identify the user/developer outcome and a test that fails for a plausible broken implementation—not merely package installation. Cover input/output contracts, error handling, version mismatch, security boundaries and deterministic fixtures. Reuse the current runners and tests; do not add another test framework.
3. [x] **Add scheduled health checks.** Extend the existing open-source tooling workflow with a weekly scheduled run for all feasible lightweight checks and a separately gated cadence for heavyweight Docling/Manim/OpenHands jobs. Publish a dated health artifact/summary with per-integration Healthy / Needs attention / Degraded / Not run states, exact commit and run ID. A skipped or unrun tool must never be labelled healthy.
4. [ ] **Add vulnerability and upstream-drift monitoring.** Use the repository's existing dependency/security tooling where possible; inspect alternate update configuration before introducing another bot. Add OSV or equivalent dependency scanning for Python/npm and relevant container/action inputs, plus upstream release/version drift reporting. Alerts should create review work, not silently upgrade or auto-merge major versions.
5. [ ] **Define controlled update policy.** Keep direct dependencies and lockfiles reproducible; group low-risk patch/minor updates where safe, review major updates separately, and run the owning tool's functional + Limitless contract checks before merging. Keep Lean/Mathlib toolchain and dependency revisions compatible as a unit. Do not automatically merge mathematical verifier, document parser, container or security-boundary changes without their dedicated review.
6. [ ] **Close production and accessibility evidence gaps.** Confirm the #517 production asset smoke on a successful post-merge Cloudflare deployment; complete human keyboard, screen-reader, contrast, zoom and mobile review for the two browser labs. Keep JupyterLite and Manim non-production until their size, caching, offline, accessibility and first-use criteria are approved.
7. [ ] **Build a curated maths-verification benchmark.** Extend the current verifier fixtures across algebra, calculus, linear algebra, probability, number theory, complex numbers, inequalities and units. Include equivalent forms, domain/assumption-sensitive expressions, multiple valid answers, rounding/tolerance boundaries and near-miss incorrect answers. Track false acceptance and false rejection separately; require subject review of expected outcomes. Do not infer conceptual weakness from one failed or unusual question.
8. [ ] **Complete the Lean pilot's human gate.** Obtain independent review of the encoded theorem, lesson assumptions, Mathlib theorem use and trust/axiom boundary; record proof coverage and maintenance cost in issue #536. Only then decide whether to formalise another bounded unit.
9. [ ] **Keep the adoption record and project handoff current.** After each scheduled run or dependency update, record the exact commit, tool versions, passed/failed/skipped checks, outstanding human gates and next action in the registry and this tracker. Reconcile stale wording in `docs/OPEN_SOURCE_TOOLING_ADOPTION.md` so merged PR #517 is not described as pending.

**Recommended execution order:** registry and source-of-truth reconciliation → test/contract coverage map → scheduled health artifact → vulnerability/upstream monitoring → controlled updates → production/accessibility acceptance → maths benchmark and Lean expert review. Do not broaden the tool set until these maintenance controls exist.

**Registry delivery:** Merged in PR [#649](https://github.com/guiltythreee/Limitless/pull/649) as `6fee5b572d492a3ff1836b52866f171c3b227e3a`. It records ten adopted groups plus Lean as a separate unmerged pilot; the standard-library validator checks version-source paths/pins and regression tests cover invalid registry states. No runtime, data store, curriculum registry or test framework was added.

**Scheduled health implementation:** Weekly lightweight checks run at 06:17 UTC each Monday; monthly heavyweight Docling/Manim/OpenHands checks run at 06:47 UTC on the first day of each month. `integration-health-report` maps workflow results to Healthy / Needs attention / Degraded / Not run and uploads JSON/Markdown with the exact commit and run ID. A partial or skipped check cannot be Healthy; Lean remains Not run pending expert review. The registry records `scheduled_pending_first_run` until the first scheduled report exists.

**Reuse decision:** **Borrow.** Extend the existing adoption document, `.github/workflows/open-source-tooling.yml`, current tool-specific tests/lockfiles and Cloudflare post-deploy verification. No new runtime, data store, curriculum registry or test framework is justified. The registry is internal maintenance metadata only.


## Maths Trainer first-use assessment — Phase 2 — 17 December 2026

- **Status: merged and deployed.** PR [#622](https://github.com/guiltythreee/Limitless/pull/622) merged to `main` as `0a9e8d2f60f79abf930ab7ebdb36602c379e58bb`. The merge is included in the current mainline deployment source.
- **Implementation:** an untimed 18-skill first-use screening, pause/resume, explicit targeted confirmation, and separate additive local-storage/export-import records. A screening miss is only an observation. Provisional concerns require three distinct prompts, at least two question families, and at least two misses. Confirmation excludes previously seen prompt fingerprints across rounds.
- **Preservation:** uses the existing Math Trainer engine, skill taxonomy, game/navigation and storage adapter. No second learner model or datastore; no existing attempt, XP, rank, streak, reward, account or Supabase record is overwritten.
- **Exact PR-head validation:** all seven associated PR workflow runs completed successfully on head `00e96ecbdf158f6799f7626cead83d4b64c7c825`: Maths Trainer Regression Tests, Agent PR evidence gate (both runs), Site navigation contract, Content Processing Engine and Engineering Backlog sync (both runs).
- **Deployment recovery:** the first Cloudflare run after merge, [#50069509074](https://github.com/guiltythreee/Limitless/actions/runs/50069509074), correctly stopped at the export-freshness guard because the Probability export was stale. No guard was bypassed. The normal Probability publisher subsequently merged PR #608, refreshing the export. Cloudflare deployment [#50071275926](https://github.com/guiltythreee/Limitless/actions/runs/50071275926) then succeeded on main `f4d36c07ce3a8bde10fb2d6fa4e81b55aeba7327`.
- **Production evidence:** the successful deployment completed export freshness, Bookkeys build/staging, content registry and route validation, Studies/navigation, search compatibility, Worker/static asset deployment, Bookkeys route/static asset checks, Open Source tooling asset checks, Bookkeys production iframe browser test and production search-index verification. Wrangler serves repository-root static assets through the Worker; `tools/math/index.html` and `assessment.js` are present in the deployed asset tree.
- **Manual UX checks:** owner explicitly waived manual browser interaction, responsive-layout and accessibility review for this delivery. These checks were not performed and are not represented as CI evidence.
- **Handoff:** `docs/MATH_TRAINER_FIRST_USE_ASSESSMENT_HANDOFF_2026-12-17.md`.

## JavaScript framework, browser and runtime refresh — 17 December 2026

- **PR #630** consolidates the existing framework/runtime refresh onto current main. Source PRs #616/#617 are not treated as current-head validation.
- **Scope:** six Next.js workspaces (Linear Algebra, Logical Reasoning, Metallurgy, Probability, Statistics and Bookkeys) use Next.js `^16.5.2` (lockfiles resolve 16.5.3) and React/React DOM 19.3.1. Bookkeys and `tooling/web-quality` use Playwright 1.66.0. Statistics and Bookkeys gain committed lockfiles and lockfile-enforced `npm ci` installs.
- **Runtime boundary:** Probability's Node.js 26 compatibility job is non-publishing; Node.js 22 remains the publishing runtime. Wrangler action/CLI upgrades and TypeScript 7 remain excluded pending separate compatibility gates.
- **Reconciliation:** current `main` `0c36a15a1dab60ab53b6761babd6429eb216c392` is the first parent of the integration commit; the prior validated PR head is its second parent. The latest Maths Trainer retention work and integration registry/workflow were retained. The dependency refresh overlays only its reviewed paths, plus the synchronized Playwright registry pin.
- **Final code/config validation:** head `986731244a9302cc93f74a709b17ecc2ced17258` passed all applicable exact-head workflows: Linear Algebra #50090795483; Logical Reasoning #50090795364; Metallurgy regression #50090795263 and question-quality #50090795257; Probability (Node.js 22 and Node.js 26) #50090795265; Statistics #50090795376; Bookkeys #50090795355; shared study engine #50090795303; shared question-quality #50090795223; Content Processing Engine #50090795269; Open-source tooling #50090795226; Agent PR evidence #50090963691; Site navigation #50090392813. The integration-health report also passed. Bookkeys legacy preservation, persistence, PDF chapter tests, type-check, standard/production-path builds, asset-path checks, browser regressions and production-path iframe regression passed.
- **Resolved validation defect:** the newly merged mainline integration registry still pinned Playwright 1.56.1 after the web-quality package moved to 1.66.0. Updated the registry's version and source pins to 1.66.0; Python verifiers, registry tests and the full open-source tooling workflow then passed.
- **Expected skips:** publisher jobs were skipped on the pull-request event; heavyweight manual tools and OpenHands runtime remain behind explicit opt-in. No production deployment occurred.
- **Preservation:** no learner-facing content, generated exports, Supabase records, accounts, localStorage/IndexedDB data or progress records are modified. No production deployment or data migration is intended by the dependency refresh.
- **Post-merge:** verify normal CI and Cloudflare release workflow independently. Do not represent a skipped PR publisher as a production deployment.


## Static export architecture review — project to-do (17 December 2026)

**Status: inventory and architecture comparison complete; PR #707 merged as `f5f06cb`; export refreshes #716, #718, #719 and #720 merged; post-merge Cloudflare deployment #50113428828 succeeded after the Logical Reasoning export refresh merged.** Handoff: `docs/STATIC_EXPORT_ARCHITECTURE_REVIEW_HANDOFF_2026-12-17.md`.

Determine whether independently generated module exports are required, whether their build/publication pipeline can be simplified, or whether a different delivery model would be safer. Stale-export deployment blocks expose source/export drift as an operational cost, but do not prove that exports are architecturally wrong.

- [x] Map all five module source workspaces to their generated export, freshness marker, publisher workflow, production consumer and Cloudflare route/asset.
- [x] Establish why each export exists: all five generated route trees are required by the current Cloudflare asset contract; committing those generated files is not proven to be a technical requirement.
- [x] Compare keeping separate exports, simplifying shared orchestration, and replacing exports with unified source-build delivery.
- [x] Evaluate reliability, CI/build cost, tracked artifact size, cache/version skew, rollback, module ownership and developer maintenance using repository and Cloudflare documentation evidence.
- [x] Recommend option B (reusable publisher) as the first reversible migration; retain option C as a non-production prototype until measured and approved.
- [x] Preserve the existing production routes/assets and learner-data boundaries; this review made no application, data or production configuration changes.
- [x] Keep freshness checks fail-closed; the post-merge deployment #50113428828 succeeded after the Logical Reasoning refresh; the guard remains fail-closed.
- [ ] Add tests proving source changes reach the exact assets served by Cloudflare; verify production after each migration step.

**Boundary:** internal architecture work, not curriculum work. Do not expand courses, hand-edit generated exports, bypass freshness checks, or change hosting incidentally. Keep current release behavior until a tested replacement is approved.

**Comparison complete:** the linked handoff records the source/build/export/consumer path, current 38.0 MB tracked footprint, observed build workflow durations, the A/B/C trade-offs, the `Borrow` decision and a reversible sequence. PR #707 is merged; export refreshes #718/#719/#720 are merged. Deployment #50113060696 correctly detected the Logical Reasoning dependency update from PostCSS 8.5.34 to 8.5.35, which had not yet been exported. PR #716 subsequently merged the refreshed Logical Reasoning output as `275a86e`; Cloudflare deployment #50113428828 then succeeded.


## Static export architecture review — inventory checkpoint (17 December 2026)

**Status: inventory and comparison complete; PR #707 merged; refresh PRs #718/#719/#720 merged; deployment #50113428828 succeeded after PR #716 refreshed Logical Reasoning.** Handoff: `docs/STATIC_EXPORT_ARCHITECTURE_REVIEW_HANDOFF_2026-12-17.md`. PR #670 established this project and is merged as `99f4a3233639e99b34279d71b9ffc724384405a0`.

Initial inspection maps five source workspaces to five generated root asset directories. All five apps use Next.js static export; Cloudflare Workers Static Assets serves the repository root, and the Worker delegates ordinary requests to `ASSETS.fetch`. The root Studies catalogue is separately generated from source-owned registrations and links into these module routes.

At the original inventory checkpoint all five markers pointed to `300c0ccd`. Current markers after the latest export refreshes are Probability `eda4b622`, Logical Reasoning `5484223e`, Statistics `300c0ccd`, Linear Algebra `f5eb4d56`, and Metallurgy `af306e41`. Deployment #50113060696 detected the stale Logical Reasoning marker because the PostCSS patch changed its package manifest/lockfile. PR #716 refreshed that export and merged as `275a86e`; deployment #50113428828 then passed. Current generated output totals 38,025,415 bytes across 447 tracked files; Probability accounts for 29,768,254 bytes.

**Early distinction:** static build output is required by the current Cloudflare asset-serving contract, but it is not yet proven that those generated files must be committed to Git. The five publishers repeat similar artifact/branch/PR mechanics, which is a candidate for reuse. No architecture choice or production behavior change has been made.

**Next:** finish exact-version verification in PR #707; then reconcile module workflow input filters and compare CI build-and-stage with reusable publisher extraction. Keep the existing freshness guard fail-closed until a replacement is proven.


### Immediate asset-packaging remediation (17 December 2026)

The first Cloudflare asset-manifest audit found build-only workspace files and Bookkeys Next.js cache/output paths in the upload list. PR #704 merged missing source-workspace, nested .next-cache and .source-commit exclusions. Deployment #50105110940 subsequently passed all ten module routes and all twelve excluded source/cache/marker paths, confirming the earlier unpinned HTTP 200 was transient propagation/version skew. Deployment #50106649629 then passed all 20 deployment steps. Generated module exports remain intact.


## Maths Trainer Phase 6 — production acceptance closeout — 17 December 2026

- **PR #696 merged:** `cb61f80087729b4fe6ea01598baeace78fb3dc1b`. The browser acceptance suite now exercises the real progress export/download, import/upload, duplicate-import idempotency, and post-reload persistence path, including retention metadata and preservation of existing destination records.
- **Root cause:** Supabase's initial signed-out session callback was incorrectly treated as an explicit account sign-out. That path moved unowned local-first progress into a guest queue and cleared the active localStorage records. The corrected initial signed-out path leaves unowned records active; explicit sign-out still isolates account-owned records, and subsequent sign-in retains the existing guest-import confirmation flow.
- **Exact-head validation:** Maths Trainer Regression Tests [#50104306999](https://github.com/guiltythreee/Limitless/actions/runs/50104306999), Bookkeys TypeScript Migration [#50104306867](https://github.com/guiltythreee/Limitless/actions/runs/50104306867), and Open-source tooling validation [#50104307494](https://github.com/guiltythreee/Limitless/actions/runs/50104307494) passed.
- **Deployment:** Cloudflare attempt [#50104306989](https://github.com/guiltythreee/Limitless/actions/runs/50104306989) stopped at the fail-closed stale Probability export guard. After generated exports were refreshed, deployment [#50106649629](https://github.com/guiltythreee/Limitless/actions/runs/50106649629) passed all 20 deployment steps. Its production Playwright suite passed both the browser backup round-trip/reload persistence test and mobile keyboard assessment test against the deployed Worker.
- **Follow-up PR #714:** adds diagnostics to the existing browser test while keeping the persistence assertion strict. Exact-head Maths Trainer tests passed [#50105998683](https://github.com/guiltythreee/Limitless/actions/runs/50105998683); its Agent PR evidence gate initially failed due to incomplete description evidence. The description has been updated; the new gate result is pending. This test-only diagnostic PR is not required for the merged runtime correction and remains unmerged.
- **Remaining human acceptance:** screen-reader and full manual accessibility review remain outstanding.


### Exact-version production verification (PR #707)

PR #707 captures the deployed Worker version and pins all post-deploy HTTP verifiers, production search checks and Playwright contexts to that version. The prior Maths Trainer backup/restore failure was a separate local-first persistence bug in the initial signed-out Supabase callback; the corrected mainline behavior is documented in the Maths Trainer Phase 6 closeout above, and deployment #50106649629 passed the browser backup/restore and mobile keyboard tests. PR #707 does not change learner-data code; it makes deployment verification version-consistent.

The deploy workflow previously ignored changes to its own workflow file. PR #707 removes that self-ignore so merging a deployment-workflow change triggers the production release path and exercises the new version-pinned checks.


## Static export build-and-stage prototype — execution checkpoint — 17 December 2026

- PR #729 merged; the reusable Statistics publisher is now on main. PR #737 corrected its immutable reusable-workflow reference.
- PR #736 owns the isolated build-and-stage experiment. Its branch is rebased onto main commit 0b89118b7ebf6f71a48fd7e9ea429cf6a2a08b91; current prototype head is ce7f255700dca4d250bdc5e64deb1562cd56b204.
- The prototype builds all five module workspaces in parallel with their existing module-specific regression suites, then assembles a temporary asset tree from the root site, Bookkeys, regenerated Studies catalogue, freshly built module outputs, and a content/search index generated against those fresh outputs. It validates root assets, module routes, shared runtime references, source/cache exclusions, and performs a Wrangler dry-run only. No Cloudflare deployment action, production credential, production config edit, generated export replacement, or marker change is included.
- First run #50117896618 exposed two harness defects, not application defects: route checks ran from the repository root instead of the module workspace, and Statistics type-check ran before its existing Next.js build bootstrap. Both were corrected. The current exact-head run is https://github.com/guiltythreee/Limitless/actions/runs/50119306240; matrix jobs are queued at this checkpoint.
- Current freshness state: Probability and Logical Reasoning markers are stale against Supabase source changes; Statistics marker is stale against its build-workflow change; Linear Algebra and Metallurgy markers match their guarded inputs. Refresh PRs #744 and #746 are open. Statistics refresh PR #748 is held because repeated builds change the Next.js build ID/HTML despite unchanged module source inputs; do not merge that generated snapshot until reproducibility is resolved. The production freshness guard remains fail-closed.
- Next gate: finish the prototype run, inspect the staged artifact and Wrangler dry-run output, record file count/bytes/build durations, and test repeat-build reproducibility. Then assess version skew and rollback separately before recommending any production migration.


## Static export prototype — latest validation — 17 December 2026

- PR #749 merged the Statistics deterministic build-ID contract. It derives LIMITLESS_BUILD_ID from the Statistics source tree, shared tree, Statistics build workflow, reusable publisher workflow and publisher contract test. The main-branch Statistics run #50120967169 passed its clean repeat-build determinism check, type-check, static route verification and export upload; its publisher job also succeeded.
- The prototype independently reproduced the original nondeterminism before the fix, then passed its strict byte-for-byte clean rebuild comparison after using the merged build-ID contract. The first and second Statistics manifests are identical.
- Prototype run #50121579559: Probability, Logical Reasoning, Linear Algebra, Metallurgy and Statistics build/test jobs all passed. Statistics repeat-build check passed. The final root-asset assembly job is queued; Wrangler dry-run and stage metrics are not yet confirmed.
- The stage job's previous attempt exposed that Studies registration/catalogue generation imports the source workspaces. The prototype now generates the catalogue while source workspaces are present, assembles the fresh static outputs, builds content/search indexes from the staged tree, then validates those indexes against source registrations from the workspace.
- PR #754 is the new deterministic Statistics export refresh, with marker updated to main source commit 4605de4d359b6a78956ac14ae0efb1033ae254fa and build ID statistics-c173f41a155097327d4f. It is awaiting PR checks. Old nondeterministic PR #748 and duplicate implementation PR #751 were closed without merging.
- Freshness: Probability, Logical Reasoning, Linear Algebra and Metallurgy markers match their guarded inputs. Statistics becomes current when PR #754 merges. Production deployment remains on the normal fail-closed path; the prototype never deploys.

## Current PR backlog and deployment checkpoint — 17 December 2026

**Baseline before this reconciliation:** `c4e4f68b0abb2333449e981582a9205151622fba`. This section supersedes older open-PR/export counts above; earlier entries remain historical records.

- **Merged since the earlier checkpoint:** PR #713 (Bookkeys/Lectern local-only cloud-sync guard), #737 (Statistics publisher pin correction), #740 (Math Trainer storage-failure warning/retry), #747 (CP local progress backup), #749 (deterministic Statistics Next.js build ID), #744 and #746 (fresh Logical Reasoning and Probability exports), and #754 (fresh Statistics export). PR #754's source marker is `4605de4d359b6a78956ac14ae0efb1033ae254fa`; source run #50120967169 passed two clean builds with byte-identical exports.
- **Production deployment:** Cloudflare deployment run #50122391969 is queued after PR #754. PR #713's client-side local-only guard is not production-verified until this deployment passes. Its PostgreSQL trigger in `supabase/schema.sql` is not automatically applied by Cloudflare and still requires a live Supabase migration; until then, older clients are not fully blocked server-side.
- **Generated export hold resolved:** PR #748 was closed because the Statistics export changed only its Next.js build ID/HTML while module source inputs were unchanged. PR #749 made the build ID deterministic and added a repeat-build comparison; the new Statistics export was then published and merged as #754.
- **PR automation corrections in flight:** the next current-main policy PR corrects literal newline output in the queue summary, stops treating all `.ts` metadata as UI, maps the Math Trainer Playwright diagnostic spec to its existing exact browser workflow, and separates per-PR policy-test concurrency from the trusted-main queue. This should re-evaluate Probability PR #611 and Math Trainer test PR #714 with their owning validators; it does not weaken high-risk holds.
- **Dependency blockers:** TypeScript 7.0.2 updates in #681, #683 and #692 fail because the test loader/reward tests depend on compiler API symbols no longer exposed by that package. #680 is intentionally held to avoid a split TypeScript major baseline. Node typings, jsdom and pdfjs updates are being rebased/revalidated after main moved.
- **Research verification:** #738 adds pinned-source provenance checks, but it does not prove semantic correctness or run a second AI verifier. Its independent semantic review remains a separate acceptance gate; do not claim hands-free semantic verification.
- **Other intentional holds:** #735 and #702 remain drafts; #736 is an isolated static-export staging prototype awaiting full five-module builds, artifact inspection and Wrangler dry-run; #711, #551 and #549 require their respective browser/accessibility/formal-methods review; broad CI/toolchain and curriculum-source changes remain fail-closed until exact-head validation and their specific review gates pass.

**Engineering Backlog Project #1:** issue #733 owns the historical backfill. The reconciliation workflow adds only missing open issue/same-repository PR node IDs, leaves existing card fields untouched, runs once on the merge push, and then runs daily. This is an idempotent view refresh; GitHub Issues/PRs remain the source of truth.

## Engineering Backlog Project #1 — verified historical backfill — 17 December 2026

- PR #757 merged as `bca5ee264f5f478c4f6d8b07fe150fa957a6b760`.
- Trusted-main run [#50123823935](https://github.com/guiltythreee/Limitless/actions/runs/50123823935) completed successfully: 16 eligible open issues + 30 eligible same-repository open PRs = 46 eligible items; 32 were already present and 14 missing cards were added. Existing card fields/statuses were preserved.
- Project #1 therefore contained 46 eligible active work items at this reconciliation checkpoint. The script completed all pagination and insertion steps successfully.
- Remaining #733 acceptance item: independently read back Status values for #535, #418, #414, #394 and #311. Do not mark #733 complete until those values are checked and the next scheduled run is confirmed healthy.



- **Independent-review runtime:** Existing OpenHands Agent Canvas is local-only and receives no GitHub credentials; its CI job is a container smoke test, not a model-backed review. No hosted reviewer endpoint/credential is configured. Full unattended semantic verification remains blocked pending an approved runtime/credential; see issue #715 and the AI-agent research verification handoff.

## Internal Development Dashboard — issue #721 (18 December 2026)

**Status:** product-first dashboard merged and deployed. The original owner-only engineering dashboard shipped in PR [#767](https://github.com/guiltythreee/Limitless/pull/767). The corrected product-progress experience shipped in PR [#791](https://github.com/guiltythreee/Limitless/pull/791). The Probability export freshness blocker was resolved through [PR #793](https://github.com/guiltythreee/Limitless/pull/793).

**Dashboard entry:** `/internal/dev-dashboard/` on the production Limitless origin. The route remains unlisted from learner navigation; bookmark it for direct access. API authorization, not route secrecy, is the security boundary.

### Product overview

- **Courses:** all 11 registered Studies disciplines from `shared/studies/registrations.ts` and `studies-catalog.js`, with taxonomy readiness, course units, capabilities and canonical lesson denominators where available.
- **Expandable curriculum explorer:** the canonical taxonomy currently exposes 2 directories, 5 top-level disciplines, 14 branches, 49 subjects and one learning tool. All 11 registered disciplines match a taxonomy node; each node and registered course unit is independently expandable, with global Expand all / Collapse all controls.
- **Separate learning tracks:** Competitive Programming Learning Centre from `LIMITLESS_STUDY_PROGRESS_TRACKERS` (30 modules, three checkpoints).
- **Roadmap:** planned academic subjects from `shared/studies/academic-taxonomy.json` that do not yet have registered course owners.
- **Integrations:** the existing `tooling/integrations/registry.json`, component/version metadata, contract-test references, owner paths, security boundaries and human acceptance gates. Health is projected from the latest main-branch Open-source Tooling Validation jobs. A contract test keeps the dashboard's job mapping aligned with `tooling/integrations/write_health_report.py`, including weekly/monthly conditional scans.
- **Platform systems:** latest production deployment evidence for Cloudflare Worker/static assets, Bookkeys, Maths Trainer, Studies/content registry, site search and open-source tool routes.
- **Engineering activity:** issues, PRs, exact-head checks, recent merges and deployment history remain available below the product overview.

### Progress semantics and known gaps

The dashboard does not invent completion percentages. Only **3 of 11** registered Studies disciplines currently expose a shared lesson completion denominator in the generated catalogue. The tree renders every declared taxonomy node and registration-backed course unit; it does not fabricate lesson/section children where the discipline-owned registration has not declared them. Issue #535 remains the owner for the topic/lesson evidence maps needed to expose deeper source-backed sections. The other courses show their taxonomy readiness and registered structure, with the missing denominator explicitly labelled. Some programmes are multi-course or non-lesson directories and need their own source-owned coverage ledger. Taxonomy values such as `published` or `partial` are readiness labels, not academic certification or learner mastery.

Use issue [#535](https://github.com/guiltythreee/Limitless/issues/535) for the repository-wide curriculum scope/coverage audit and future discipline-owned evidence ledgers. Do not create a second curriculum registry or manually maintained dashboard database.

### Access, security and privacy

- Existing Supabase browser session is validated server-side through Supabase Auth; the returned immutable user UUID must match `DASHBOARD_OWNER_USER_ID`. Missing/invalid sessions return 401; authenticated non-owners return 403.
- GitHub reads remain server-side with the existing repository-scoped `GITHUB_READ_TOKEN` (Actions, Commit statuses, Issues and Pull requests: read). Public repository contents and public check-runs are fetched anonymously; no Contents permission was added.
- The browser receives no GitHub token, owner UUID, service-role key or Worker secret. API is same-origin, GET-only and `private, no-store`.
- No learner progress, Supabase user-progress rows, Bookkeys uploads/local files, private account data or write operations are accessed.

### Validation and production deployment

- Product dashboard PR [#791](https://github.com/guiltythreee/Limitless/pull/791) merged as `fc4765b015c7398638a7bed0bcdc00ab9418a040`.
- Expandable curriculum explorer PR [#802](https://github.com/guiltythreee/Limitless/pull/802) merged as `b0770fa782f40310346eaa17b62f2e29f7e1c30b`.
- Cloudflare deployment [#50322474974](https://github.com/guiltythreee/Limitless/actions/runs/50322474974) succeeded with Worker version `c653c334-ca47-4f58-9bc8-c97e0fc20e73`. Production subsystem smoke checks passed.
- Dashboard Worker/UI/Playwright exact-head run [#50322946974](https://github.com/guiltythreee/Limitless/actions/runs/50322946974) passed on the test-correction branch; PR [#803](https://github.com/guiltythreee/Limitless/pull/803) is the test-only correction carrying that exact passing test run into `main`.
- Probability export refresh PR [#793](https://github.com/guiltythreee/Limitless/pull/793) merged as `d6bf928163b8209254673e14372fc5625d0cac38`. It updated the stale Probability export marker to source commit `c358e09d1a9ae9a7bf010227e367c66442cb1c86`.
- Exact-head dashboard Worker/UI/Playwright suite [#50315670543](https://github.com/guiltythreee/Limitless/actions/runs/50315670543) passed; Content Processing Engine [#50315670512](https://github.com/guiltythreee/Limitless/actions/runs/50315670512) passed; corrected Agent PR evidence [#50315913862](https://github.com/guiltythreee/Limitless/actions/runs/50315913862) passed.
- Probability export source build [#50315825805](https://github.com/guiltythreee/Limitless/actions/runs/50315825805) passed; export PR checks and Agent evidence passed.
- Production deployment [#50316715961](https://github.com/guiltythreee/Limitless/actions/runs/50316715961) succeeded. Deployed Worker version: `81b76151-d21a-4374-b968-ed021ffa6004`.
- All five academic export freshness checks passed. Production verification passed for 11 module/dashboard routes, anonymous dashboard denial, private/no-store headers, POST rejection, excluded source/build paths, Bookkeys routes and iframe, Maths Trainer persistence/mobile flow, open-source tool routes and the 301-document production search index.

**Remaining owner acceptance:** the owner previously opened the original dashboard successfully. Refresh the existing bookmark while signed into the intended Limitless account and confirm the new course/integration overview is visible. Do not share secret values.

**Reuse decision: Borrow.** Reuse the canonical Studies catalogue/taxonomy, generated CP progress tracker, integration registry and existing health-report job contract, Cloudflare deployment smoke checks, Supabase session and current Worker. No new framework, database, auth provider, external dependency or learner-data path was added.

## Historical: Copilot-based semantic-review proposal (18 December 2026; retired 19 December)

> Historical record only. The Copilot-dependent reviewer described below was removed by PR #849. No semantic-review workflow, CLI, entitlement, token, secret or Copilot-specific permission is active or required on current main. This section is retained as an audit trail, not an operating instruction.

- PR #799 originally introduced a trusted-main workflow named `Independent semantic review`, using the Copilot CLI and a dedicated exact-head check. The original design used API-only PR evidence and did not execute PR-controlled code.
- The reviewer was intended as a secondary semantic signal; it was not proof and could not replace human review for security, privacy, data-loss, licensing, architecture or irreversible decisions.
- The reviewer could not run successfully in this personal repository without a Copilot entitlement. No paid entitlement or token was configured.
- PR #849 retired the unavailable reviewer and removed its workflow, implementation and tests. Deterministic Agent PR evidence, exact-head module/browser/security validators, reuse evidence and explicit human-review holds remain the active approach.

## Copilot dependency retirement — completed 19 December 2026

- **Completed by:** PR #849, merged on 19 December 2026. The Copilot semantic-review workflow and implementation/tests are removed; no Copilot token, secret, paid entitlement or permission is required.
- **Superseded work:** PRs #847 and #848 were closed unmerged. PR #850's alternative approval-gate proposal was also closed unmerged as superseded. PR #788 remains only as a historical proposal, not an active dependency.
- **Remaining cleanup:** PR #862 removes the stale dispatcher event, obsolete Open-source tooling path filters and actionlint permission-scope suppression, and labels historical notes accurately. It remains a separate high-risk workflow PR requiring human review.
- **Compatibility:** `.github/workflows/verified-pr-auto-merge.yml` retains an exclusion for the legacy `Independent semantic review` check name so historical failed results on older PR heads cannot block current deterministic validation. This is not an active check or dependency.
- **Security boundary:** PR #823 changes trusted auto-merge policy mappings and remains manual-review-only. High-risk workflow, infrastructure, persistence and policy changes are not made auto-merge eligible to compensate for the removed reviewer.
- **Current verification:** exact-head Agent PR evidence and deterministic validators remain active. No model-generated semantic PASS is claimed.

## Network resilience — active implementation (19 December 2026)

**Tracking issue:** [#699 — Build a resilient loading and network-recovery experience across Limitless](https://github.com/guiltythreee/Limitless/issues/699).  
**Implementation:** [PR #860 — Metallurgy partial-content recovery and retry](https://github.com/guiltythreee/Limitless/pull/860).  
**Base:** `7dc05129ff51d02abcafa8b5abec6135bcea3060`. **Backup:** `backup/network-resilience-before-metallurgy-retry-20261219`.

### Current milestone

- Reuses Metallurgy's existing course content index, loader, shared React hook, content panels, React/jsdom test stack and CI workflow. No new dependency, global query cache, service worker, cache policy or storage contract.
- Indexed lesson/example fetch failures and invalid content are no longer silently converted to `null`/`[]`. Successfully loaded and compiled-in topic content is retained; failed topics are reported with actionable retry.
- The shared hook exposes manual retry and retries when the browser emits `online`; cancelled attempts cannot update the current view.
- MT200 paper-count failures are no longer represented as zero. Weak-area/mastery views show an explicit unavailable state and retry rather than producing false totals.
- Added loader partial-failure/recovery and hook retry tests; extended the existing content-panel retry test; wired the resilience test into Metallurgy CI.
- No learner data, storage keys, question IDs, Supabase records, Bookkeys/Lectern data, generated exports or production configuration are changed.

### Validation still required

Run the new resilience test, existing lesson-content/content-panel tests, Metallurgy regression suite, TypeScript/build checks and exact-head CI. Browser throttling/offline and reconnect acceptance remain unverified until a real browser run. This milestone is route-owned recovery, not a global network layer.


## Calculus depth acceptance checkpoint — 20 December 2026

**Current code baseline:** `fcd09fe95506dc5a78255f2c9aaa07555cb6c8fc` (PR [#944](https://github.com/guiltythreee/Limitless/pull/944), merged). **Backup before follow-up:** `backup/calculus-13-topic-acceptance-20261220`.

- PR #944 completed the additive depth pass: all 13 published Calculus topics now have a `Go deeper` section and at least 10 hidden-answer practice problems. Its five PR-head checks (Content Processing Engine, Site-wide Search Validation, Site navigation contract, Agent PR evidence gate and backlog sync) passed. The subsequent main-push Site navigation contract also passed.
- Read the five new depth modules (`taylor.mjs`, `partials.mjs`, `multiple.mjs`, `vector.mjs`, `odes.mjs`) and the renderer. Sampled numerical derivations and formulae were internally consistent; this is a focused verifier pass, not a full subject-matter certification.
- The existing `calculus/calculus-depth.test.mjs` checked minimum length, section count, practice count, answer presence, balanced TeX delimiters and renderer wiring. It did **not** assert that every published topic has a depth entry, and the Content Processing Engine workflow did not execute this test. The follow-up branch `fix/calculus-depth-coverage-ci-20261220` adds the missing exact-set assertion and wires the test into the existing `.github/workflows/test-content-engine.yml` path. It also corrects the stale learner-facing hero copy, which described only limits, continuity and derivatives despite the now-expanded 13-topic course.
- Remaining curriculum acceptance: no Calculus-specific canonical coverage ledger/evidence packet was found in the current `calculus/` tree; PR #944 did not attach a framework-to-outcome/lesson/example/practice map or an independent core-problem solvability review. The Curriculum Design Standard requires those for a material curriculum extension. Do not infer pedagogical completeness from content volume or structural CI.
- Remaining user-experience acceptance: rendered KaTeX output, mobile layout, keyboard/screen-reader navigation and direct first-use completion have not been verified in a real browser. The connected browser context was unavailable during this audit. Production route verification is also not current evidence: the latest known Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f`, and no live GET smoke or production release was performed.
- Next action after the coverage-CI PR: obtain a real browser run for the Calculus first-use path and review the canonical topic scope against applicable university/textbook references. Keep the core lesson as the primary path and retain deeper material as optional progressive disclosure.

## Production release authorization — 20 December 2026

- Current main `.github/workflows/deploy-cloudflare.yml` has `workflow_dispatch` as its only production-release trigger and the deploy job is restricted to `refs/heads/main`.
- PR [#940](https://github.com/guiltythreee/Limitless/pull/940) adds the additional event-level guard (`workflow_dispatch` plus `main`) and aligns existing security/route contract assertions. Its exact-head automated checks passed, but the PR has no independent human review submissions and remains open. Do not merge it until that review exists.
- No production dispatch, rollback or Cloudflare Worker configuration change is authorized or has been performed. Production smoke verification remains unconfirmed.


### Calculus coverage PR evidence-gate correction — 20 December 2026

- PR #945's implementation checks passed on head `929d1d3686f7d6bfe4e8fccc97a635d424885e0f`, including the Content Processing Engine run of `node calculus/calculus-depth.test.mjs` and the site-navigation, worker/UI, browser-quality, EPUB, JupyterLite, workflow-security, Python-verifier, OSV differential and integration-health checks.
- The Agent PR evidence gate failed because the PR body did not use the parser's required plain `Scope:`, `Evidence:`, `Architecture reuse:`, and `Decision:` fields, and lacked a prose validation-evidence paragraph after the checklist. The body has been corrected. Re-running the old job re-used its original event payload, so it repeated the old failure; a new synchronize event is required to validate the corrected body.
- Backup branch `backup/calculus-coverage-ci-tested-20261220` preserves the successfully validated implementation head before this documentation-only trigger commit. No implementation code is changed by this checkpoint.


## Cross-section offline downloads platform — 22 December 2026

**Tracking issue:** [#697](https://github.com/guiltythreee/Limitless/issues/697).  
**Current handoff:** [OFFLINE_DOWNLOADS_PLATFORM_HANDOFF_2026-12-22.md](OFFLINE_DOWNLOADS_PLATFORM_HANDOFF_2026-12-22.md).  
**Baseline:** `ace4741ce9ccc04d63059f5fce180740140f5478`.

The existing offline work has expanded since the original 17 December tracker entry. Preserve and integrate, do not replace:
- Codeforces offline problem library — merged PR [#1011](https://github.com/guiltythreee/Limitless/pull/1011).
- Math Trainer offline pack — merged PR [#1032](https://github.com/guiltythreee/Limitless/pull/1032).
- Guesstimation standalone export — merged PR [#1047](https://github.com/guiltythreee/Limitless/pull/1047).
- Calculus and Game Theory standalone exports — merged PR [#1056](https://github.com/guiltythreee/Limitless/pull/1056).
- Shared standalone HTML exporter — `shared/offline/standalone-export.js`.

**Reuse decision:** Borrow the existing module-owned package stores/workers and shared standalone exporter. The remaining platform gap is a federated Downloads UI and adapter contract; do not create a second package database, global service worker or generic cache that absorbs module-owned data. Codeforces and Math Trainer are the first adapters. Standalone HTML exports remain browser-managed files unless a deliberate import/index experience is separately implemented.

**Next action:** implement the shared Downloads view and adapter contract against Codeforces and Math Trainer, without changing their package formats or learner-data stores. Then audit the academic modules for stable portable content IDs and dependency closure before selecting topic-level packs. Follow the section adoption register and exact offline acceptance gates in the handoff.

**Privacy/release constraints:** Bookkeys original books and Lectern source PDFs/reading records remain device-local; never put them in shared Cache Storage, server packages, telemetry or cloud sync. Keep auth/private responses, cloud-sync state and learner progress out of static package caches. Codeforces Judge0 execution remains online-only. No new paid service, hosted compiler, production deployment, destructive migration or learner-data migration is authorized by this checkpoint.

## Interdisciplinary Exploration and academic classification — 2026-12-22

- Implementation branch: `feat/interdisciplinary-exploration-current-main-20261222`, reconciled with current `main`.
- The existing `shared/studies/academic-taxonomy.json` remains the single placement source. Published academic disciplines now carry explicit Limitless disciplinary-family metadata and ISCED-F 2013 broad/narrow mappings where supported.
- The homepage's former Interdisciplinary Paths section is now **Interdisciplinary Exploration**. Quantitative Finance & Trading remains the active pathway; its route, registration and source content are unchanged.
- Humanities is moved out of academic disciplines into the interdisciplinary domain layer. It is not forced into one academic field. Its route, registration and graph model remain intact, and its directory card remains hidden. The new `/explore/` hub reuses its graph infrastructure and publishes one forest question with four connected ideas, three source records and evidence-backed relationships; other records remain draft.
- Mathematics' nine branches and Coming Soon cards are integrated into this branch, preserving the earlier PR #1112 intent without overlapping PRs.
- No lesson IDs, registration IDs, routes, progress records, local storage, IndexedDB, Supabase data or learner records are migrated or reset.
- Policy and implementation evidence: `docs/ACADEMIC_CLASSIFICATION_POLICY.md` and `docs/INTERDISCIPLINARY_EXPLORATION_HANDOFF.md`.
- Validation and production deployment remain pending until exact-head CI, independent review, direct learner-page review, merge and Cloudflare verification complete.

---



## Compiler prototype — current-main integration and filesystem diagnosis — 23 December 2026

- Reconciled the isolated Clang 23 prototype with current `main` after the Codeforces workspace and stress-workbench merges. The prototype remains excluded from production exports and is not registered as a learner execution provider.
- The previous exact-head browser audit passed the portable GNU++17 corpus, 256 MiB guest-memory limit, output cap, runtime-trap handling, and compiler asset integrity/offline-cache checks. It failed at the first guest filesystem write: `std::ofstream("large.bin")` could not open the file. The failure is being traced at the WASI `path_open` boundary; no relaxation of `/work` write confinement or size/entry caps is permitted.
- This diagnostic commit records the WASI `path_open` inputs and result only for the `large.bin` and `cwd-relative` fixtures. Use the exact-head Chromium run to identify whether the failure is caused by cwd descriptor mapping, path resolution, preopen registration, or file creation. Remove the diagnostic hook after the cause is fixed and retain a regression test for relative `openat(AT_FDCWD, ...)` and `std::ofstream`.
- Remaining acceptance gates: compiler-module memory ceiling is still 4 GiB and needs low-memory device measurement / lower-cap evaluation; filesystem caps and read-only sysroot must pass; worker timeout/cancellation and cache repair/quota tests must pass; then provider adapter integration can begin. No production deployment, provider registration, paid service, or remote execution change is authorized.


## Compiler prototype — WASI open-path follow-up — 23 December 2026

- Latest browser audit still passes the portable compiler cases, memory/output limits, runtime traps, and cache integrity/recovery setup, but fails the file-write-cap fixture because std::ofstream("large.bin") cannot open its output file.
- The previous trace confirms /work preopen discovery succeeds (fd_prestat_get and fd_prestat_dir_name), but it did not record a path_open result. This does not yet establish whether libc reaches path_open, which dirfd it supplies, or whether the failure happens earlier. Added entry-level path_open and non-stdio fd_write tracing to distinguish these cases. This is diagnostic-only; write confinement and caps are unchanged.
- Do not claim the filesystem issue is fixed until the exact-head Chromium corpus passes both relative AT_FDCWD open and the 8 MiB/16 MiB write-cap cases. Remove diagnostics after identifying the root cause.


## Compiler prototype — establish real WASI process cwd — 23 December 2026

- Root cause of the relative-file failure is in pinned wasi-libc 33: `PWD=/work` is only an environment variable. wasi-libc starts with cwd `/`; relative paths are expanded against its internal cwd and then matched against registered preopen prefixes. A `/work` preopen alone does not make `large.bin` resolve under `/work`.
- Added a Limitless-owned, minimal WASI startup object. Its priority-101 constructor calls `chdir("/work")` before user constructors and `main()`. This uses wasi-libc's own cwd/preopen implementation; it does not bypass the WASI ABI or expand the writable filesystem.
- The object is compiled for each WASI target and linked alongside the existing exception/debug shim. Failure to establish cwd emits a specific diagnostic and traps rather than silently running with an unsafe or incorrect working directory.
- Added the shim source to the prototype service-worker shell cache so first-time and offline compiler runs have the same startup behavior.
- The existing WASI host remains responsible for confining writes to `/work`, enforcing the 8 MiB per-file / 16 MiB aggregate caps and the 256-entry cap, and keeping the sysroot read-only.
- Implementation is committed to the isolated draft PR. Defer the full browser/security/offline validation suite until the compiler implementation is complete, per the project owner's instruction. No provider registration, production deployment, paid service or production execution change is authorized.


## Compiler prototype — memory telemetry and offline cwd-shim recovery — 23 December 2026

- Added `cwd_shim.cpp` to the prototype service-worker shell cache. The compiler worker fetches this source to build the process-cwd startup object; without the shell entry, a fresh offline restart could fail even after the main compiler assets were cached.
- Added per-run WASM linear-memory high-water telemetry for the Clang compiler, wasm-ld and guest program. The metrics are forwarded through the outer worker and collected by the browser harness for the deferred final benchmark. They distinguish compiler-module memory from guest-program memory; they are measurements, not a new memory ceiling.
- Removed temporary WASI syscall tracing after identifying the libc cwd issue. The relative `AT_FDCWD` and `std::ofstream` regression fixtures remain the final verification gate. No browser tests have been run as part of this continuation; full validation remains deferred until implementation is complete.
## Compiler prototype — bounded compiler memory and compilation resources — 23 December 2026

PR #1251 remains an isolated draft; no production provider registration or deployment is included.

- The `/work` cwd shim is linked before user constructors, and the shim source is included in the prototype's offline shell cache.
- Existing guest filesystem controls remain in force: `/work`-only writes, 8 MiB per file, 16 MiB aggregate writes, 256 created entries, and read-only sysroot.
- Compiler and linker WASM binaries are clamped to a 1 GiB linear-memory maximum before `WebAssembly.compile`; incompatible or unexpected memory layouts fail closed. Per-module high-water telemetry remains available to refine this defensive ceiling after final browser measurements.
- Project inputs are bounded before runtime loading: 32 files, 16 C/C++ translation units, 256 KiB per file, 1 MiB total UTF-8 source, safe relative paths (16 levels / 128 directories), 1 MiB stdin, and 64 KiB arguments.
- The adapter enforces a 120-second compilation watchdog and 10-second guest-execution watchdog by terminating the inner runtime Worker.
- Existing stdout/stderr, diagnostics, guest-memory, and filesystem ceilings remain unchanged.
- Full browser/security/offline validation is intentionally deferred until implementation is complete, as requested. No tests were run during this implementation pass.
## Compiler prototype — multi-file project integrity — 23 December 2026

- Replaced flattened source-path object naming with stable 64-bit path-derived object names; explicit collision detection prevents silent object overwrite during multi-file linking.
- Project validation rejects file/directory prefix conflicts in addition to duplicate, absolute, traversal, backslash and NUL paths.
- The generated `bits/stdc++.h` compatibility shim is marked virtual and excluded from the learner's 32-file / 1 MiB source budget.
- Added browser acceptance cases for `a/b.cpp` versus `a_b.cpp` object-name collisions and file/directory conflicts. Validation remains deferred until the implementation pass is complete.
## Compiler prototype — compiler-process filesystem containment — 23 December 2026

- Clang and LLD WASI instances now receive an explicit write allow-list: `/work`, `/tmp`, and the private `/opt` shim directory. The compiler sysroot remains read-only.
- Compiler and linker writes share one cumulative per-build budget across all tool invocations: 64 MiB per file, 128 MiB total, and 512 created filesystem entries. This closes the gap where each compiler process previously had a fresh write counter.
- The guest program retains its stricter `/work`-only limits: 8 MiB per file, 16 MiB aggregate, 256 entries.
- The WASI host now supports explicit writable roots and shared write-budget counters; the pinned runtime remains isolated and no host filesystem/network access is exposed.
## Compiler prototype — bounded compiler-process filesystem and stale-worker isolation — 23 December 2026

- Clang/LLD writes are now confined to `/work`, `/tmp`, and the private `/opt` shim directory. The compiler sysroot is read-only.
- One shared write budget spans all Clang/LLD WASI processes in a build: 64 MiB per file, 128 MiB aggregate, 512 created entries. Guest writes retain the stricter `/work`-only 8 MiB / 16 MiB / 256-entry limits.
- The WASI host supports explicit writable roots and shared counters. Project file arrays are rejected above 32 entries before being copied by the adapter.
- The adapter ignores queued messages/errors from cancelled, timed-out, or superseded runtime workers so a stale run cannot overwrite the state of a newer run.
- Added acceptance cases for compiler multi-file path collisions, file/directory conflicts, and the project file-count cap. Full validation remains deferred.
## Compiler prototype — complete WASI write-budget accounting — 23 December 2026

- Centralized filesystem quota charging so `fd_write`, `fd_pwrite`, `fd_filestat_set_size` (truncate/extend), file creation, and directory creation all consume the same configured counters.
- Compiler/linker processes share the cumulative per-build counters across all tool instances; guest programs use their own stricter counters.
- Added a browser acceptance fixture that fills the guest write budget through `ftruncate` plus `pwrite`, then requires the next positioned write to fail with `ENOSPC`. This closes a syscall path that ordinary stream-write fixtures did not exercise.
- Full acceptance execution remains deferred until the implementation pass is complete.
## Compiler prototype — WASI directory creation semantics — 23 December 2026

- `path_create_directory` now requires the parent directory to exist and creates exactly one child, returning `ENOENT` rather than implicitly creating missing parents. This matches WASI semantics instead of exposing the host-side `MemFS.mkdirp` convenience behavior to guest programs.
- Directory creation now charges one entry per actual directory creation rather than conservatively charging the full absolute path depth.
- Added an acceptance case for successful single-level creation and `ENOENT` on a missing parent.
## Compiler prototype — current implementation checkpoint — 23 December 2026

- Branch: `prototype/codeforces-wasm-simfeo-preopen-fix-20261222`.
- PR: [#1251](https://github.com/guiltythreee/Limitless/pull/1251), still draft and isolated from production.
- Re-fetch the live PR head immediately before final validation; this tracker is updated in the same branch and therefore should not pin a stale SHA.
- Backups created during this continuation: `backup/compiler-resource-guardrails-prechange-20261223`, `backup/compiler-multi-file-object-paths-prechange-20261223`, `backup/compiler-worker-cancel-race-prechange-20261223`, `backup/compiler-tool-filesystem-budget-prechange-20261223`, `backup/compiler-shared-budget-syscalls-prechange-20261223`, and `backup/compiler-wasi-mkdir-semantics-prechange-20261223`.
- No browser, native, or CI tests were run in this continuation. The acceptance suite has been expanded and remains the final validation gate, as requested.
- Next action: run the complete compiler acceptance workflow against the exact final PR head only after implementation is declared complete. No production integration, merge, or deployment is authorized.
## Codeforces workspace integration — accessibility and Judge0 availability (23 December 2026)

- The useful accessibility changes from PR #1263 and the origin-scoped Judge0 CORS guard from PR #1266 have been carried into PR #1271 so the shared practice controller and both HTML entry points remain one coherent integration.
- The editor and custom-test controls are associated with their existing explanations; the editor panel and results region have accessible names. Markup tests cover both embedded and standalone pages.
- The existing Judge0 adapter now refuses selection on the confirmed CORS-blocked production origin. The UI reports the exact reason, and its disclosure remains provider-aware when a local provider is selected.
- Original branches and PRs #1263/#1266 remain preserved pending final integrated validation; do not merge the overlapping PRs independently.

## Codeforces workspace recovery — online execution interruption checkpoint (23 December 2026)

**Implementation branch:** feat/codeforces-stress-run-history-current-main-20261223; PR #1271.  
**Known-good backup before this extension:** backup/codeforces-stress-history-before-phase5-recovery-20261223.

- Sample/custom execution now aborts an active **network-dependent** provider request when the browser emits offline. An active local provider is allowed to continue; the in-progress remote result card is changed from a misleading “Running” state to an explicit cancellation state, and late provider completions are ignored through the existing execution-generation guard.
- The learner receives an actionable connection-loss status and must reconnect/re-run. No cancelled execution is presented as an accepted result or official verdict.
- Saved counterexample replay is also aborted on disconnect, while local differential stress execution remains local and is not needlessly cancelled by a network transition.
- Reconnect refreshes provider availability in both workspace entry points through the shared practice/workbench scripts.
- Reuse decision: Borrow. Extend the existing execution controller/generation guard, existing offline/online events, and existing stress replay controller. No new connectivity manager, provider, storage, or cache is introduced.
- Tests were added to the existing stress-settings/workspace test suite but deliberately remain unrun until the implementation batch is complete.
- Remaining Phase 5 acceptance still includes real-browser offline/reconnect, storage-quota failure and recovery, accessibility/keyboard review, stale problem-switch and navigation acceptance, and exact-head CI. No merge or deployment is authorized by this checkpoint.


## Compiler and stress workspace checkpoint — 22 December 2026

[PR #1250](https://github.com/guiltythreee/Limitless/pull/1250) contains durable candidate drafts and recovery. [PR #1247](https://github.com/guiltythreee/Limitless/pull/1247) builds on that work with the stress panel in the standalone coding workspace. Merge #1250 first and revalidate #1247 against the resulting main revision.

The workbench restores reference code and settings on this device. Actual browser compilation remains a separate prototype and repeated Judge0 execution remains disabled. Exact-head checks are required before either merge.

## Codeforces workspace and offline navigation

Separate virtual contests and coding workspace pages, problem-ID entry, and direct offline options for Codeforces and Math Trainer are proposed in this change. See [the handoff](./CP_WORKSPACE_NAVIGATION_HANDOFF.md) for validation and remaining limits.

## Codeforces submission history — PR #1241 (merged; 22 December 2026)

[PR #1241](https://github.com/guiltythreee/Limitless/pull/1241) merged as `bb0ea93d00107ed33762c17363948deaf859d1e9`. It adds up to five recent official verdicts, timestamps and languages per attempted problem from the latest 1,000 synced submissions, using the existing linked-account snapshot.

- Reuses the existing submission-state module and catalogue; no second history store was added.
- Detailed rows are preserved when storage permits; summary fallback remains available when detail storage fails. Older snapshots remain readable and pending verdicts remain distinct.
- Automated submission-state and browser fixture tests passed. Live account synchronization and manual accessibility review remain unverified.
- No production deployment was made.

## Codeforces verdict-aware learning analytics — PR #1245 (merged; 22 December 2026)

[PR #1245](https://github.com/guiltythreee/Limitless/pull/1245) merged as `a344a053b0110335e65989b5f11d17f7c2c19f5a`.

- Adds distinct-problem attempted/solved counts, rating-bracket and topic acceptance, recent verdict distribution and retry counts from official Codeforces history.
- Adds optional per-problem mistake categories and self-reported assistance attribution. Missing attribution remains unknown, not independent.
- Reuses `competition/learning-intelligence.mjs` and `shared/studies/intelligence.mjs`; no second mastery engine or storage layer.
- Weakness labels require at least five distinct problems and failures on at least two distinct problems. Recommendations appear only after complete official history and preserve Core → Popular → Recent → Niche catalogue order.
- Local/remote practice-test results are excluded; solve duration is not inferred from submission timestamps.
- Automated unit and browser fixture tests passed. Live linked-account synchronization and manual accessibility review remain unverified. No production deployment was made.

## Codeforces durable drafts — PR #1238 (ready for review; exact-head revalidation pending)

[PR #1238](https://github.com/guiltythreee/Limitless/pull/1238) extends the existing offline IndexedDB database to v3 for durable per-problem C++17 drafts, versions, recovery and conflict records. localStorage remains a compatibility/recovery mirror; no second database or cloud-sync key is introduced.

- The previous browser conflict test did not reliably hold the first tab's 450 ms autosave debounce; it could save the local edit before the second tab wrote. The audit now captures and cancels the pending debounce before the remote write so the test exercises a genuine stale-write race.
- A later run showed the offline workspace was not active when the test attempted the local edit. The offline-open handler now awaits the asynchronous workspace load and surfaces a blocked-draft failure instead of silently returning. The browser test asserts that the expected problem is active and emits workspace/status diagnostics if it is not.
- The branch has been synchronized with current main after the #1241 and #1245 merges. Exact-head P6/browser validation must pass before #1191 is considered complete. No merge or production deployment has occurred.

## Codeforces differential stress workbench — PR #1247 (draft; current-main checks passed)

[PR #1247](https://github.com/guiltythreee/Limitless/pull/1247) implements the learner-facing #1192 workbench slice on top of merged #1197 engine and #1210 persistence. Closed #1242 and #1246 are superseded; their branches are retained as backups.

- Adds a collapsed candidate/reference workbench, guided array/matrix/string/tree/graph generators, bounded seed/iteration/time/execution controls, comparison mode, progress/cancellation, first-mismatch diagnostics and saved-counterexample replay.
- Reuses #1197's deterministic stress engine/generators, #1135's provider registry and #1210's existing custom-test store. No second engine, provider registry, database or test store.
- Repeated stress execution is local-only. The UI requires `requiresNetwork: false` plus dedicated-worker, abort-termination, output-limit and memory-limit capabilities. Judge0 is excluded from stress loops.
- The Chromium audit uses a deterministic test-only provider; this validates the UI and local-only boundary, not actual C++ compilation. The production run control remains disabled until the #1057 local compiler provider is integrated and validated.
- Automatic shrinking, durable reference/generator configuration and remote stress orchestration are not included.
- Current-main P6, Codeforces browser, static-asset, read-only production-smoke, site navigation, dashboard security/contracts, virtual-contest browser and Content Processing Engine checks passed. The Agent PR evidence gate is skipped while draft and must pass after ready-for-review. No production deployment was made.
- Hold merge until #1238 passes its durable-draft acceptance gate and merges, preserving #1191 → #1192 sequencing.

## Codeforces submission-state and Unsubmitted queue — 22 December 2026 (merged and validated)

[PR #1230](https://github.com/guiltythreee/Limitless/pull/1230) merged as `91e7029926ccbaa72ed6eebfa1e940b16d85b236`; [issue #1190](https://github.com/guiltythreee/Limitless/issues/1190) is closed. The implementation extends the existing Codeforces explorer and does not create a second catalogue or learner-progress store.

- Root causes in the prior explorer: the linked-account query stopped at 10,000 submissions; `TESTING` and null verdicts were ignored and could be mislabelled as no submission; unavailable/signed-out account state could make every problem appear Unsolved; and Attempted included already-solved problems.
- Linked-account history uses the existing `fetchAllCodeforcesSubmissions` client (1,000-item pages, stable-overlap verification, existing request throttling, 100-page safety cap and bounded abort). Only a completed full-history snapshot may establish Unsubmitted.
- Snapshot v2 persists `submittedKeys`. Legacy v1 snapshots are partial: known positive Attempted/Solved evidence remains available with a stale label, but Unsubmitted stays disabled. Without a linked account or usable history, status is Unknown; no problem is falsely marked Unsubmitted.
- State meanings: Unsubmitted = no submission in a complete history; Attempted = at least one submission but no current official Accepted verdict (including pending/TESTING); Solved = Codeforces `OK`; Revisit = explicit learner flag; Bookmarked = existing saved-problem flag. Fresh full sync recalculates current verdicts, so rejudges are reflected. Local compiler/test results never affect these states.
- Revisit is stored alongside bookmarks in the existing cloud-synced `limitless.competition.codeforces-problemset.v2` record. Existing rating, topic, difficulty, catalogue-tier, practice-session, draft, custom-test and note flows remain intact.
- Online reconnect and linked-account changes trigger a fresh history sync. Browser acceptance covers desktop/mobile tabs, keyboard activation, ARIA state, pending submissions, multiple attempts, rejudges, signed-out state, legacy partial snapshots, stale complete snapshots and reconnect refresh.
- **Exact-head validation passed** on PR head `d1a6fb16a6aaed5d87a43b2be69e1e11b7128b51`: P6 contracts/builds, Codeforces Core rating integrity, Open-source tooling/browser acceptance (including the submission-status audit), static export asset assembly, read-only production smoke, Agent PR evidence, site navigation, dashboard security/contracts, virtual-contest browser acceptance and Content Processing Engine.
- The production deployment job was skipped; no production deployment was made. The read-only production smoke passed against the existing Worker. After a separately approved deployment, the manual smoke workflow can verify the new module using `include_codeforces_submission_state_asset` and the exact deployed Worker version.
- **Remote Judge0 status:** production-origin POST CORS remains blocked in [PR #1066](https://github.com/guiltythreee/Limitless/pull/1066). No further diagnostic POSTs were sent. Do not claim remote execution works from the deployed browser until the provider response CORS policy is fixed. Browser-local compiler implementation is delegated separately and was not changed in this work.
- **Next workspace phase:** durable coding drafts and recovery, issue #1191. Keep compiler integration at Phase 6 of the delivery roadmap.

# Historical compiler research checkpoint — 22 December 2026

**Current Limitless main at the submission-state merge:** `91e7029926ccbaa72ed6eebfa1e940b16d85b236`  

> **Compiler-workstream boundary:** compiler implementation is delegated separately. Candidate comparisons below are retained as historical research, not current implementation instructions. Do not reopen broad candidate research or pull compiler work forward; follow Phase 6 of `docs/CODEFORCES_WORKSPACE_DELIVERY_ROADMAP.md` and the current compiler-agent handoff.

**Compiler evaluation:** [issue #1057](https://github.com/guiltythreee/Limitless/issues/1057)  
**Existing CPPBolt prototype:** [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059), still draft and not suitable for wholesale synchronization.  
**Prior compiler-audit PR:** [#1215](https://github.com/guiltythreee/Limitless/pull/1215) was based on an older main and is superseded by this current-main documentation update.

## Memory-limit refinement — guest cap proven; compiler cap needs reduction

A follow-up inspection of the archived [YoWASP/clang build recipe](https://github.com/YoWASP/clang/blob/develop/build.sh) found that its Clang/LLVM WebAssembly tools are linked with `-Wl,--max-memory=4294967296` (4 GiB). Correct the earlier shorthand that no compiler memory ceiling exists: the upstream recipe appears to set a hard 4 GiB linear-memory maximum, but that is not a practical per-run browser budget, and the exact pinned `@yowasp/clang@21.1.4-3` binaries' memory sections have not yet been inspected. A lower-cap rebuild is a possible experiment, subject to real compiler workload measurements.

Guest programs have a direct link-time cap path: append `-Wl,--max-memory=<bytes>` to the guest link. I tested the mechanism with the installed Clang 17/wasm-ld toolchain: a freestanding module linked with a 1 MiB maximum grew from 128 KiB to exactly 1 MiB; the next page-growth request returned `-1` and memory remained at 1 MiB. This validates generic wasm-ld behavior, not the exact Clang 21/WASI binary. The cpp·forge worker does not currently pass a per-run guest memory limit, so it still does not satisfy Limitless' provider contract.
Implementation ownership remains at the existing Codeforces execution-provider owner/boundary: adapt the cpp·forge Worker/WASI runtime behind that provider contract, pass the merged stress engine's memory budget through the existing execution context, and keep the current editor and `customTests` store unchanged.

**Updated resource disposition:** guest memory enforcement appears straightforward to prototype and test; compiler memory is currently capped at a generous 4 GiB by the upstream build recipe, pending verification of the exact pinned binaries and a lower-cap rebuild experiment. The independent compile/download timeout and unbounded pre-cap diagnostic buffer remain blockers. Output must be bounded before every append/decode/postMessage, not only at the final emit function.

## New candidate: cpp·forge / Clang-in-browser

- Re-audited [nothing12-glitch/cpp-forge](https://github.com/nothing12-glitch/cpp-forge) at source commit `d06d569694fec9360d97eef6f95c1f57b0f27023`. The MIT-licensed project vendors the MIT-licensed `devtoolry/clang-in-browser` worker and `devtoolry/tiny-wasi-host` runtime. It runs both Clang compilation and guest execution in one dedicated browser Worker. Unlike WASM-OJ's browser host, it does not require site-wide COOP/COEP headers.
- This is a better integration starting point than CPPBolt: compile is already off the UI thread and the guest has a minimal WASI host with no filesystem or network access. It is not a production-ready provider and its safety claims are incomplete.
- **Timeout gap:** the demo's 15-second timer is armed only after the Worker reports `ready`, so normal runs have no automatic compile/download deadline. The Stop control terminates the Worker, but user interaction is not a hard provider guarantee. The multi-case challenge path arms a timer earlier, but that does not fix the ordinary run path. Limitless must enforce an outer deadline from before Worker creation/postMessage through compile and execution, and terminate the Worker on expiry/abort.
- **Output gap:** the worker has a nominal 200,000-character `emit()` cap, but compiler output is first accumulated by `lineBuffered()` in a `pending` string until a newline arrives. A very long unterminated diagnostic can therefore grow without bound before the cap is applied. A hard byte budget must be enforced before every append, decode, buffer, and postMessage; stdout/stderr need one shared budget.
- **Memory gap:** the worker does not currently pass a per-run guest memory cap. Guest memory can be limited through `-Wl,--max-memory=<bytes>`; this was validated with local Clang 17/wasm-ld at 1 MiB (growth beyond the declared maximum returned `-1`). The archived YoWASP build recipe links the compiler tools with a 4 GiB maximum, but the exact pinned 21.1.4-3 binaries still need inspection and a lower-cap build must be benchmarked. Worker isolation alone is not a memory ceiling.
- **Toolchain/offline gap:** it downloads approximately 23 MB compressed from jsDelivr on first use, pinned to `@yowasp/clang@21.1.4-3`. The browser uses ordinary HTTP cache; no content-digest verification or Limitless service-worker/offline-library integration was found. The precompiled-header manifest checks compiler version consistency but not SHA-256. Limitless must pin and verify every compiler/runtime asset and cache it through its existing offline package/service-worker architecture.
- **Compatibility gap:** the project selects `-std=c++20`, not GNU++17. Its generated `bits/stdc++.h` shim covers a useful set of standard headers, but it is Clang/libc++ targeting WASI rather than GCC/libstdc++; GNU PBDS and other GCC-specific behavior remain unsupported until proven. The candidate has no dedicated automated test script/test suite in its package manifest. Run the exact Limitless GNU++17 corpus against native GCC and classify unsupported constructs explicitly.
- **License:** cpp·forge and its vendored worker/WASI host are MIT according to its repository notices. Its notices identify the downloaded YoWASP Clang package as ISC and LLVM/Clang/LLD as Apache-2.0 with LLVM exception, with libc++/WASI sysroot carrying additional licenses. npm currently presents conflicting license metadata: the package README says Apache-2.0 while the package sidebar says ISC; the upstream YoWASP repository is archived. Treat the package-level rights and bundled component notices as a release gate; do not redistribute the toolchain until the exact package contents and licenses are reconciled. This remains distinct from the MIT license on the wrapper project.
- **Disposition:** highest-priority isolated prototype candidate so far. Borrow the Worker/WASI integration pattern, not its editor, UI, task model, or storage. A Limitless spike must implement complete-operation timeout, hard output limits, enforceable compiler/guest memory ceilings, content-digest verification, existing offline-cache integration, and GNU++17 compatibility evidence before registering the provider.

## Existing alternatives — disposition unchanged

- **CPPBolt** at upstream `41257b1ca152d5f78ba386adf21389610e4b1540`: compile runs synchronously on the caller thread; output accumulation and memory ceilings are not safe; standard-library and GNU PBDS gaps remain. Not production-ready.
- **WASM-OJ / forge** at source tree `64c9665037e001f36e3ead976a658ea4adda8dc7`: strongest explicit deterministic resource-metering architecture, but browser deployment requires COOP `same-origin`, COEP `require-corp` and CORP `same-origin`; current Limitless worker/wrangler configuration does not supply them. Its package Node engine and Clang/libc++ WASI profile also require compatibility work. Borrow selectively; do not adopt its full SDK or storage model.
- **YoWASP** licensing discrepancy remains unresolved as described above. No paid or hosted compiler infrastructure is approved or provisioned.

## Product and architecture constraints

- Keep the agreed hybrid direction: browser-local WASM for offline practice, optional Judge0-compatible remote execution for online use.
- Reuse the existing `codeforces-execution.js` provider boundary, existing editor and `customTests` IndexedDB store, existing service-worker/offline-package architecture, and merged stress engine. Do not add a second editor, progress store, custom-test store, provider registry, or hosted service.
- The merged stress engine requires dedicated-worker isolation, termination on abort, hard output limits and hard memory limits. Capability declarations are a gate, not proof.
- No compiler runtime, production route, dependency, learner-facing UI, or new infrastructure was added by this evaluation. Judge0 POST CORS blocker [#1066](https://github.com/guiltythreee/Limitless/pull/1066) remains independent and unresolved; do not send more diagnostic submissions while it is open.

## Next acceptance gate

Build a disposable, non-production provider spike from the cpp·forge worker/WASI approach. First implement an outer deadline covering download, compilation and execution; bounded streaming output; and a defensible compiler/guest memory limit. Then pin/checksum all assets, integrate with existing offline caching, and run the full GNU++17/native-GCC differential corpus in supported browsers. If memory cannot be enforced in the browser, fail closed or use the approved optional remote provider for those runs; never claim the provider satisfies the stress contract.

---

# Current checkpoint — Codeforces statement math deployed — 22 December 2026

- [PR #1173](https://github.com/guiltythreee/Limitless/pull/1173) merged as `cbd99c2aa9034c263920a06535029370a7220e44`: Codeforces statement math now uses the existing KaTeX 0.16.9 renderer for online and saved offline statements.
- [PR #1195](https://github.com/guiltythreee/Limitless/pull/1195) merged as `beba9369e5dc7f568f8bc641f27d96d2e0db326c`: the Codeforces service worker now caches the KaTeX renderer, auto-render extension, stylesheet and every font referenced by the stylesheet. Cold offline Chromium acceptance verifies math remains formatted after reopening a saved problem.
- Exact-head #1195 validation passed: Codeforces P6 [#51054771989](https://github.com/guiltythreee/Limitless/actions/runs/51054771989), Open Source tooling/browser audit [#51054772464](https://github.com/guiltythreee/Limitless/actions/runs/51054772464), Agent evidence [#51054772104](https://github.com/guiltythreee/Limitless/actions/runs/51054772104), site navigation [#51054771929](https://github.com/guiltythreee/Limitless/actions/runs/51054771929), Content Processing Engine [#51054771978](https://github.com/guiltythreee/Limitless/actions/runs/51054771978), Virtual Contests browser acceptance [#51054771851](https://github.com/guiltythreee/Limitless/actions/runs/51054771851), and static staging [#51054771910](https://github.com/guiltythreee/Limitless/actions/runs/51054771910).
- Production deployment succeeded from #1195 merge: Worker version `70756ce2-ebb5-4a70-8461-242edc7c2782`, deployment workflow [#51056088625](https://github.com/guiltythreee/Limitless/actions/runs/51056088625). Production static-asset verification included the Codeforces practice, execution-provider and offline-service-worker assets; the provider-asset flag was enabled. The 19-route static smoke, Open Source tooling smoke and production search verification passed.
- No Codeforces catalogue, problem ratings, offline package schema, drafts, custom tests, execution provider semantics or learner progress were changed by the math-rendering work.

---

# Current checkpoint — Codeforces stress counterexample persistence — current main — 22 December 2026

**Implementation branch:** `reconcile/codeforces-stress-counterexamples-mainline-safety-20261222`
**Merged PR:** [#1210](https://github.com/guiltythreee/Limitless/pull/1210)
**Merge commit:** `f4b30e7368281b6953be8cecd25d7707ed7ead93`
**Base:** `6a920a717e14282870c54841b5d81e3e0aa805c4`
**Preserved source branch:** `reconcile/codeforces-stress-counterexamples-current-main-20261222`
**Known-good backup:** `backup/codeforces-stress-persistence-pre-20261222`

- Reconciled the counterexample-persistence implementation onto current `main`, including the new stress-engine safety contract. The engine now requires dedicated-worker isolation, termination on abort, hard output limits and hard memory limits before any local provider can run differential stress.
- Reuses the existing `customTests` IndexedDB store and custom-test replay flow. Confirmed mismatches save the exact input, reference output, seed/iteration label and comparison mode; invalid/non-mismatch receipts and iterations outside 0–999 are rejected.
- Editing an explicit empty-output counterexample preserves that comparison until the learner changes the expected-output field.
- Adds static practice contracts and Chromium acceptance for persistence, problem scoping, explicit empty expected output, edit preservation, invalid receipt/iteration rejection, cleanup and exact-mode replay.
- No compiler runtime, stress UI, new datastore/schema, network execution or paid service is introduced. Mainline deployment [#51066198814](https://github.com/guiltythreee/Limitless/actions/runs/51066198814) succeeded and published the persistence API as dormant code; deployed Worker version `65318364-f8ab-4c2d-8483-6219ed7ade9d` passed the Codeforces route/provider asset checks. No learner-facing stress controls or local compiler were enabled.
- **Merged and validated:** P6 Codeforces practice contracts passed (run `51065396390`); Chromium practice/offline-library and open-source tooling passed (run `51065397196`); all five non-production static exports and Cloudflare asset-tree assembly passed (run `51065396428`); dashboard security/contract tests passed (run `51065396499`); Agent PR evidence gate passed (run `51065438038`).

---

# Current checkpoint — Codeforces differential stress engine merged — 22 December 2026

**Merged PR:** [#1197](https://github.com/guiltythreee/Limitless/pull/1197)  
**Merge commit:** `5632f03ae6237cd152cabede47efdc700b3ac045`  
**Exact tested PR head:** `c874ac0b3174477a09c3a3545ee443b6824b79b3`  
**Scope:** dormant provider-neutral differential stress engine, structured generators and hard-resource provider contract; no learner UI or compiler runtime integration.

- Merged the seeded candidate/reference stress orchestrator and bounded array, matrix, string, tree and graph generator templates. The engine uses the existing provider contract, runs both programs through the same provider, rejects network providers before sending source/input, and returns a replayable first mismatch.
- The capability declaration is a gate, not proof: the future local provider must independently test actual worker termination, output truncation and memory-ceiling enforcement before advertising these guarantees.
- [PR #1206](https://github.com/guiltythreee/Limitless/pull/1206) merged the hard-resource contract: a local stress provider must declare dedicated-worker isolation, termination on abort, output-cap enforcement and memory-cap enforcement. The engine now passes each reference/candidate run its time, output and memory budgets (256 MiB default memory; 512 MiB hard ceiling). The first exact-head P6 run exposed a cross-realm array assertion in the test harness; after normalizing with `Array.from`, the exact-head P6, Agent PR evidence and repository-wide browser-quality, workflow-security, OSV and integration-health checks passed.
- **Test evidence:** documentation-only change; exact two-file diff and readback were verified. No application tests are applicable because no runtime or source behavior changed.
- Exact-head P6 contract tests passed, including stress-engine and generator tests. Repository-wide browser-quality, workflow-security, OSV, Python verifier and integration-health checks passed on the PR head.
- The Agent PR evidence gate did not pass for #1197. The original draft run skipped; post-merge run [#51061080342](https://github.com/guiltythreee/Limitless/actions/runs/51061080342) failed on missing evidence sections, and run [#51061384069](https://github.com/guiltythreee/Limitless/actions/runs/51061384069) later failed because the Validation section lacked substantive test/inspection prose. The PR description was amended after merge, but the merged PR cannot retroactively earn a passing gate. Treat this as a process-gate miss.
- Mainline deployment [run #51061137520](https://github.com/guiltythreee/Limitless/actions/runs/51061137520) completed successfully, including static export freshness, asset exclusion, deployed Codeforces provider/routes, Maths Trainer production experience and production search-index checks. This deployment publishes the merged mainline revision; it does not enable stress testing in the learner workspace.
- The feature is not yet usable by learners: no candidate/reference editor controls, generator builder UI, saved stress-session history, counterexample persistence/shrinking, or browser acceptance for the complete flow.
- The production workspace still has Judge0 CE as its only registered provider. Its actual browser-origin POST is blocked by a missing CORS response header ([#1066](https://github.com/guiltythreee/Limitless/pull/1066)); do not use remote Judge0 for bulk stress loops. The browser-local compiler prototype [#1059](https://github.com/guiltythreee/Limitless/pull/1059) remains draft due unresolved package redistribution/licensing scope and real-device storage/eviction validation.
- Next integration must use a local provider that can guarantee worker termination on cancellation/timeouts and enforce output/memory limits, add the learner-facing workflow to the existing editor, and persist failing inputs through the existing `customTests` IndexedDB store. No parallel storage, public remote stress loop, paid service, or new hosted infrastructure is authorized.

Related product work: [#1192](https://github.com/guiltythreee/Limitless/issues/1192), integrated roadmap [#1194](https://github.com/guiltythreee/Limitless/issues/1194), compiler/provider boundary [#1057](https://github.com/guiltythreee/Limitless/issues/1057), draft durability [#1191](https://github.com/guiltythreee/Limitless/issues/1191).

---


# Current checkpoint — Lectern annotation exports merged — 22 December 2026

- [PR #1182](https://github.com/guiltythreee/Limitless/pull/1182) merged as `61e91e9acb354e45c69cb2b23a1736aa2a1c2bdd`. Notes/Highlights workspaces now distinguish failed annotation reads from genuine empty lists, and exact-head Chromium acceptance verifies keyboard activation and 390px workspace overflow.
- [PR #1183](https://github.com/guiltythreee/Limitless/pull/1183) merged as `e7f5f7c978a90cdfbb9923fbe9695fd62c2a2271`. Lectern now exports Notes and Highlights separately as JSON; Notes can include attachments, Highlights preserve page-relative geometry, and markers are excluded. Full-library backup/import remains a separate format.
- Exact-head #1183 validation passed: Lectern Tests [#51051622311](https://github.com/guiltythreee/Limitless/actions/runs/51051622311), Bookkeys TypeScript migration [#51051622097](https://github.com/guiltythreee/Limitless/actions/runs/51051622097), non-production static export staging [#51051622112](https://github.com/guiltythreee/Limitless/actions/runs/51051622112), Open Source tooling [#51051622782](https://github.com/guiltythreee/Limitless/actions/runs/51051622782), and Agent evidence [#51051766676](https://github.com/guiltythreee/Limitless/actions/runs/51051766676).
- PR #1174 also merged as `41296e70ab885a1495f634d0969b11c0a84b03af`, keeping annotation-save failure warnings persistent. All three Lectern improvements preserve device-local PDFs, annotations, attachments and progress.
- Production deployment remains freshness-gated. The automatic release dispatch after #1182 did not publish while Logical Reasoning and Linear Algebra generated exports were stale; later merge-time deployment checks must be read before claiming these source changes are live.
- PR #1166 remains draft: full-PDF backup/restore still needs bounded preflight, malformed/oversized payload validation, rollback-safe restore and quota-failure acceptance.

---

# Current checkpoint — Lectern workspace failure-state correction — 22 December 2026

## Merged reliability and reader work

- [PR #1165](https://github.com/guiltythreee/Limitless/pull/1165) merged as `b6e3e77eb14a959fba524854a2e304207f4bb060`: annotation-list read failures no longer block PDF reading or silently masquerade as an empty list.
- [PR #1167](https://github.com/guiltythreee/Limitless/pull/1167) merged as `029437a4c8c944e45c5066ee5f2d7a0193e317eb`: attachment read and delete failures are reported without discarding note references.
- [PR #1171](https://github.com/guiltythreee/Limitless/pull/1171) merged as `f3e66038672c75993bcc20198febc89d232f4d8f`: Read, Highlights and Notes workspaces, original-page navigation, and mode-specific tools.
- [PR #1174](https://github.com/guiltythreee/Limitless/pull/1174) merged as `41296e70ab885a1495f634d0969b11c0a84b03af`: local annotation save failures now retain a persistent warning that the latest edits may be lost.
- [PR #1182](https://github.com/guiltythreee/Limitless/pull/1182) merged as `61e91e9acb354e45c69cb2b23a1736aa2a1c2bdd`. It corrects the workspace helper call, tests failed-read versus true-empty and partial-session states, and verifies saved-note navigation, keyboard activation and mobile workspace overflow. Exact-head Lectern Tests [#51051056577](https://github.com/guiltythreee/Limitless/actions/runs/51051056577), Agent evidence [#51051056575](https://github.com/guiltythreee/Limitless/actions/runs/51051056575), static staging [#51051056674](https://github.com/guiltythreee/Limitless/actions/runs/51051056674), and Bookkeys migration [#51051056568](https://github.com/guiltythreee/Limitless/actions/runs/51051056568) all passed. PRs #1177 and #1181 were closed unmerged as superseded; their tested work is preserved.
- These are source/CI changes. The last documented production Worker remains `dee0e06d-67a5-4f6d-a5af-da861869cdc9`; no deployment of the later reader workspace changes is claimed.
- [PR #1166](https://github.com/guiltythreee/Limitless/pull/1166) remains draft because complete-PDF backup/restore still needs bounded preflight, malformed/oversized payload validation, rollback-safe restore and quota-failure acceptance.


## Compiler tooling migrations — TypeScript 7.0.2

- [PR #1169](https://github.com/guiltythreee/Limitless/pull/1169) merged as `e97299ac5c2ee578c0c076b8cdf63d6726d4e11c`, migrating Linear Algebra development tooling from TypeScript 5.9.2 to 7.0.2.
- [PR #1168](https://github.com/guiltythreee/Limitless/pull/1168) merged as `dca596901dfed986dd8c76bb6f6a1e0ce007b7e6`, applying the same migration to Logical Reasoning.
- Both packages use the TypeScript 7 CLI for isolated CommonJS emit in store regression tests and curriculum validators. `--noCheck` is limited to the emit step; normal module builds type-check and integration tests still execute the real stores.
- Exact-head package builds, Open Source tooling/security/browser validation, isolated static staging and Agent evidence passed for both PRs. These are compiler/test-tooling changes only; no production deployment or learner-data migration occurred.

## Current checkpoint — Calculus Limits depth revision — PR #1180

- [PR #1180](https://github.com/guiltythreee/Limitless/pull/1180) is open on current-main-reconciled branch `feat/calculus-accessible-limits-figures-mainline-20261222`. It preserves the newer Calculus objective panel and lesson-navigation module while adding ten ordered Limits sections, 20 practice problems (18 core and 2 optional enrichment), 12 annotated figures and responsive/accessibility tests.
- The composition counterexample is corrected; the geometric sine squeeze states (0<|x|<\pi/2) and radian measure; curriculum tests pin the 20/18/2 counts, hints and 12-figure set.
- Reference baseline: OpenStax *Calculus Volume 1* §§2.2, 2.3, 2.5 and 4.6; MIT 18.01 *Single Variable Calculus* (Fall 2005). Exact links and section mapping are recorded in `docs/CURRICULUM_REAUDIT_2026-12-21.md`.
- Desktop/mobile, light/dark screenshots were generated and visually inspected from artifact [#17544395537](https://github.com/guiltythreee/Limitless/actions/runs/51050344532). The UI rendering is sound; the browser-quality run then exposed a test-navigation issue because the current-main lesson disclosure auto-closes after topic selection. The audit now reopens it before each topic, and exact-head validation is pending.
- The model cold-solved all 20 problems and independently recomputed displayed numerical examples. This is not independent human subject approval; a qualified human reviewer remains a merge blocker.
- Original PR #1097 was closed unmerged after its `calculus/index.html` overlap was reconciled; its branch is preserved. No production deployment is authorized by PR #1180.


---

# Current checkpoint — Codeforces Core live-rating integrity gate merged — 22 December 2026

**Core gate merge commit:** `4f81a9b66a396b4e25f7d0a1ec5e025495c33a4b`.
**Merged implementation:** [PR #1159](https://github.com/guiltythreee/Limitless/pull/1159), commit `4f81a9b66a396b4e25f7d0a1ec5e025495c33a4b`.
**Known-good pre-change backup:** `backup/codeforces-core-rating-gate-pre-20261222`.
**Superseded original PR:** [#1155](https://github.com/guiltythreee/Limitless/pull/1155) closed unmerged after its work was reconciled onto current main; the original branch remains preserved.

- The current Core seed and deterministic fixture contain **189 unique problem identities**.
- `scripts/audit-codeforces-core-live.mjs` verifies seed/fixture identity parity, duplicates, live problem presence, exact fixture-vs-official-API ratings, and Core-tier retention using the existing production `curateProblemset` selector.
- `.github/workflows/codeforces-core-rating-integrity.yml` runs deterministic selector contracts and the live audit for relevant PRs, weekly, and on manual dispatch. API failures fail closed after bounded retries.
- Exact-head validation passed: live rating integrity [#51040755173](https://github.com/guiltythreee/Limitless/actions/runs/51040755173) (all 189 pins); dashboard contracts [#51040755132](https://github.com/guiltythreee/Limitless/actions/runs/51040755132); Agent PR evidence [#51041219290](https://github.com/guiltythreee/Limitless/actions/runs/51041219290); static export staging [#51040755098](https://github.com/guiltythreee/Limitless/actions/runs/51040755098); and Open Source tooling/browser validation [#51040755597](https://github.com/guiltythreee/Limitless/actions/runs/51040755597).
- This is a CI-only integrity gate: it does not change runtime ranking, catalogue output, learner data, production routes or deployed assets. No production deployment was required.

---

# Current checkpoint — Codeforces Core live-rating integrity gate in progress — 22 December 2026

**Verified main base:** `7355fd02a7eafb163f58462627f150bd8d387f07`.
**Known-good backup branch:** `backup/codeforces-core-rating-gate-pre-20261222`.
**Implementation branch:** `feat/codeforces-core-rating-integrity-mainline-20261222`.

- PR #1150 is merged; the current Core seed and deterministic fixture contain 189 unique problem identities.
- The audit reads the existing Core seed and `auditedCore` fixture, fetches the official Codeforces problemset, compares every fixture rating with the live rating, and invokes the production selector against the same live payload to confirm each pin remains in the Core tier.
- A dedicated GitHub Actions workflow runs the deterministic selector test and live API audit for relevant PR changes, weekly, and on manual dispatch. API retrieval failures fail closed after bounded retries.
- This is a CI integrity gate only: no runtime selector, catalogue data, learner state, production route or deployment change.
- The first exact-head live audit passed on the prior feature branch: [run #51039768533](https://github.com/guiltythreee/Limitless/actions/runs/51039768533), confirming all 189 pins matched official ratings and remained in the production Core tier. This is prior-head evidence; the new mainline PR must pass exact-head checks independently.
- **Current PR:** to be opened from `feat/codeforces-core-rating-integrity-mainline-20261222` after the two documentation records and verifier files are reconciled on current main.

---

# Current checkpoint — catalogue, offline platform, exploration, Codeforces provider and Lectern resume release complete — 22 December 2026

**Production source commit:** `44f148b743cdc9cfc344f42071c8420351ac33e8`.
**Production:** Cloudflare Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9`, deployed by [run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699). The exact-version deployment smoke verified the Codeforces execution-provider asset and the Lectern viewer assets.

## Production release acceptance

- All five generated academic exports are current and deployed: Probability, Statistics, Linear Algebra, Logical Reasoning and Metallurgy.
- Production verified 19 routes, including `/explore/`, `/codeforces-red/`, `/downloads/`, `/metallurgy/mt200/` and `/metallurgy/mt200/practice/`.
- Interdisciplinary Exploration verified its page shell plus seven assets: theme CSS, site theme JS, Humanities CSS/JS, shared learner-experience CSS, graph data and graph traversal module.
- Codeforces catalogue, practice, execution-provider, offline-library, service-worker and CSS assets returned successfully; the latest release explicitly verified `/codeforces-red/codeforces-execution.js` against the newly deployed Worker version.
- PR [#1144](https://github.com/guiltythreee/Limitless/pull/1144) added per-book Lectern reading-position persistence, resume navigation and backup round-trip support; its exact-head browser tests passed and the release verified the published Lectern viewer assets.
- MT200 production data verified 87 questions with matching model solutions across four papers: 22, 22, 22 and 21 questions.
- Maths Trainer production browser/progress-backup acceptance passed 7/7. Production search index verified 364 documents, including six CP/ICPC lessons.
- Exact release: [#51032525082](https://github.com/guiltythreee/Limitless/actions/runs/51032525082).

## Merged product and infrastructure work

- [PR #1126](https://github.com/guiltythreee/Limitless/pull/1126) — Interdisciplinary Exploration hub, academic taxonomy projection and Humanities graph adapter.
- [PR #1130](https://github.com/guiltythreee/Limitless/pull/1130) — MT200 in-app practice papers and model-solution viewer; Chromium acceptance passed before export publication.
- [PR #1137](https://github.com/guiltythreee/Limitless/pull/1137) and refreshed export PRs [#1139](https://github.com/guiltythreee/Limitless/pull/1139), [#1140](https://github.com/guiltythreee/Limitless/pull/1140), [#1141](https://github.com/guiltythreee/Limitless/pull/1141), [#1142](https://github.com/guiltythreee/Limitless/pull/1142), [#1143](https://github.com/guiltythreee/Limitless/pull/1143) — all five static exports validated and merged through the shared protected-main publisher.
- [PR #1138](https://github.com/guiltythreee/Limitless/pull/1138) — Codeforces Core catalogue audit and expansion; exact-head P6, Open Source tooling and Agent evidence all passed before merge.
- [PR #1144](https://github.com/guiltythreee/Limitless/pull/1144) — per-book Lectern reading-position persistence, Continue reading navigation and backup round-trip; exact-head Chromium tests passed, and the release verified the published Lectern viewer assets.
- [PR #1149](https://github.com/guiltythreee/Limitless/pull/1149) — production smoke now explicitly verifies the Interdisciplinary Exploration route and graph assets.
- PRs [#1145](https://github.com/guiltythreee/Limitless/pull/1145)–[#1148](https://github.com/guiltythreee/Limitless/pull/1148) — Codeforces custom-test browser-audit race correction, isolated Judge0 audit submissions, production execution-provider verification and handoff documentation.

## Codeforces catalogue acceptance — PRs #1138 and #1150

- The live catalogue has **189 unique pinned Core keys** after PR #1150. The deterministic fixture contains the same 189 unique identities with explicit rating rows; the live API remains authoritative for ratings and tags.
- Tier order remains **Core → Popular → Recent → Niche**. Core entries sort by live solve count; Popular and Recent remain dynamic and freshness-aware.
- Rating bands remain 100 points below 1200, 200 points from 1200–1999, and 100 points from 2000 onward.
- PR #1150 expanded the curated Core set to 189 unique pins and closed the 900–999 coverage gap. Core coverage is now at least five standards in every exact 100-point band from 900 through 3500. The 900 band includes 1850-D and 1883-B; the 2900 band has six; every 3000–3500 band has at least five. The 200-point bands from 1200–1999 therefore contain at least ten Core entries apiece.
- The high-rating seed audit covers 2900–3500, including the currently popular 3300–3500 standards: 2122-G, 576-E, 700-E, 2135-E1, 1063-F; 1491-H, 843-D, 1827-E, 1630-F, 1119-F; and 2159-E, 1305-G, 1264-F, 2129-F1, 1707-E.
- Existing Popular quota (40), Recent quota (30), 250-per-rating cap, rolling freshness and topic-balanced Niche selection remain intact. Runtime ratings/tags still come from the live Codeforces problemset; solve count is a popularity proxy, not a substitute for editorial judgement.
- PR #1150 merged as `401e694280e50c1b953f564634d4ccac7b618437`; its current-main-synced P6/live audit passed [#51034577113](https://github.com/guiltythreee/Limitless/actions/runs/51034577113), Open Source tooling/browser validation passed [#51034577762](https://github.com/guiltythreee/Limitless/actions/runs/51034577762), and Agent PR evidence passed [#51034577092](https://github.com/guiltythreee/Limitless/actions/runs/51034577092). The exact live audit verified all 189 pins and five Core entries in every 900–3599 band. Production assets were included in release [#51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699).

## Remaining integration work

- [PR #1121](https://github.com/guiltythreee/Limitless/pull/1121) — Maths Trainer assessment consistency was merged as `764ed090cdeaf5b67e678ea6fb24016a0a6abd5a` on 22 December 2026. The prior stale-branch/non-mergeable warning is superseded.
- Bookkeys remains deliberately deferred while the HTML-to-Node migration is bypassed. Do not reintroduce a Bookkeys migration or new dependency as part of unrelated work.

---

# Current checkpoint — cross-section offline recovery acceptance complete — 22 December 2026

**Main:** `699f6fa908e5da356db4653e6268f223e34e5608`.
**Production:** Worker `927d54b7-ad8e-46db-a3d2-26c0d758eaa8`, version `4c8dde6b-60e7-40c6-a392-0127e9912615`, deployed and smoke-verified by [run #51014444007](https://github.com/guiltythreee/Limitless/actions/runs/51014444007).

## Previous Codeforces catalogue checkpoint — superseded by PR #1138 — 22 December 2026

> Historical snapshot only. Its 80-key Core count and stated 2000–3500 Core coverage gap were resolved by PR #1138; use the current checkpoint above.

**Current main:** `1afc5ec42fa743b9e137686a3b66980cd7079988`.
**Production Worker version:** `aefe5d20-f7dd-4795-aa10-a64c7a74955e`, deployed and smoke-verified by [run #51020352750](https://github.com/guiltythreee/Limitless/actions/runs/51020352750).

- [PR #1109](https://github.com/guiltythreee/Limitless/pull/1109) merged the live Core → Popular → Recent → Niche curation, rolling freshness, and the requested 100/200/100 rating brackets. The Core set now contains 80 unique `contestId-index` keys, including the 40 highest-solved 800-rated classics identified from Codeforces' rating-ascending problemset. Live problem ratings/tags still determine each pin's current bracket.
- [PR #1114](https://github.com/guiltythreee/Limitless/pull/1114) and [PR #1123](https://github.com/guiltythreee/Limitless/pull/1123) corrected statistics attribution: keyed `contestId-index` joins are authoritative, and positional fallback is rejected whenever an available identity component contradicts.
- [PR #1131](https://github.com/guiltythreee/Limitless/pull/1131) corrected four rating annotations in the deterministic Core fixture to match official Codeforces pages: 313-B and 456-A → 1100; 1056-D → 1600; 13-E → 2700. This was test-only; no live selector code changed.
- **Exact-head PR #1131 validation:** P6 [run #51019589796](https://github.com/guiltythreee/Limitless/actions/runs/51019589796), Agent PR evidence [run #51019589530](https://github.com/guiltythreee/Limitless/actions/runs/51019589530), and Open-source tooling/browser validation [run #51019590183](https://github.com/guiltythreee/Limitless/actions/runs/51019590183) all passed on head `403a663448490b6974e221cae6d3f912b41bcec3`. The P6 Codeforces contract job executed `catalogue-selection.test.mjs` and the integrated practice UI contract.
- **Production:** deployment [run #51020352750](https://github.com/guiltythreee/Limitless/actions/runs/51020352750) completed successfully for main `1afc5ec42fa743b9e137686a3b66980cd7079988`. Worker version `aefe5d20-f7dd-4795-aa10-a64c7a74955e` smoke-verified `/codeforces-red/` and the catalogue, practice, offline, service-worker and CSS assets; static-route checks and 7/7 Maths Trainer browser acceptance also passed.
- **Editorial boundary (historical):** this gap was closed by PR #1138, which added deterministic Core coverage in every 2000–3500 100-point band and expanded the unique Core set to 187 keys. The live selector still uses current ratings and solve counts; solve count remains a popularity proxy rather than a substitute for expert pedagogical judgement.

**Preservation:** `backup/codeforces-rating-fixture-audit-deployed-20261222` preserves the pre-documentation main `1afc5ec42fa743b9e137686a3b66980cd7079988`.

---

## Final Codeforces refresh recovery acceptance

- [PR #1125](https://github.com/guiltythreee/Limitless/pull/1125) merged as `699f6fa908e5da356db4653e6268f223e34e5608`.
- Extended the existing `tooling/web-quality/audit-codeforces-practice.mjs` browser test; no new test framework, workflow or runtime dependency.
- After simulated HTTP 503 refresh failure, the test reads the stored package, verifies its timestamp, statement and embedded image metadata remain intact, then opens the old statement and checks that the learner's local draft and custom tests remain available.
- It separately injects a one-shot `QuotaExceededError` into the Codeforces `problems` IndexedDB store during refresh, verifies the old package is unchanged, and clicks the actual storage-health **Retry save** action. The retry commits the staged replacement without changing the separate draft/custom-test stores.
- Exact-head Open Source tooling workflow passed [run #51012924267](https://github.com/guiltythreee/Limitless/actions/runs/51012924267); Agent PR evidence gate passed [run #51013641985](https://github.com/guiltythreee/Limitless/actions/runs/51013641985).
- Known-good backup: `backup/codeforces-refresh-quota-rollback-current-main-green-20261222` at `603a654d17f241950e7a1b8f57187965c842c71a`.

## Production verification

- Deployment [run #51014444007](https://github.com/guiltythreee/Limitless/actions/runs/51014444007) passed.
- Production Math Trainer offline acceptance passed 7/7; diagnostics reported `rewards: object`, no page errors and successful first-use practice offline. Only intentionally excluded Supabase config/client/cloud-sync/auth resources failed while disconnected.
- Search index: 358 documents; six CP/ICPC lessons searchable. Published routes, static asset exclusions, Open Source tooling assets and shared checklist controller passed.

## Cross-section recovery status

- **Math Trainer:** interrupted staging, quota exhaustion, last-known-good preservation, retry and cold offline first-use practice.
- **Central Downloads:** failed service-worker update rollback, unrelated-cache isolation and persistent-profile browser restart.
- **Codeforces:** package download/refresh failure, quota during initial save and refresh, Retry save, preservation of old package, separate draft/custom tests and fresh offline-tab reopen.
- **Lectern:** disconnected export/import round-trip, attachment handling and corrupt-progress fail-closed behavior.
- **Standalone chapter exports:** existing shared exporter and module adapters with offline-reading acceptance.

**Decision:** the shared offline platform and the identified recovery acceptance gates are complete for these existing download types. Do not add another generic download engine, global storage layer or chapter-specific download implementation. Add offline capability to another section only when it supports a complete learner task and its assets, licensing, size limits and learner-state boundaries are verified.

---

## Codeforces live catalogue statistics integrity — 22 December 2026

**Current main:** `a9d25683561e7f701246337e58d1f84c982b3acf`.
**Production Worker version:** `4a76e8aa-c5a9-4ce5-b298-152e4922b1e2`, deployed and smoke-verified by [run #51012596658](https://github.com/guiltythreee/Limitless/actions/runs/51012596658).

- [PR #1109](https://github.com/guiltythreee/Limitless/pull/1109) supplies the live catalogue's Core → Popular → Recent → Niche ranking, rolling freshness and 100/200/100 rating-bracket progression.
- [PR #1114](https://github.com/guiltythreee/Limitless/pull/1114) prevents a complete, mismatched `contestId-index` statistics row from lending its solve count to another problem.
- [PR #1123](https://github.com/guiltythreee/Limitless/pull/1123) closes the partial-identity case: a positional statistics row whose `index` conflicts with the problem is rejected even when optional `contestId` is absent. A differing contest ID is also rejected whenever both sides provide it. The keyed `contestId-index` join remains authoritative; positional compatibility remains where no identity component contradicts.
- **Exact-head checks for #1123:** P6 [run #51011922282](https://github.com/guiltythreee/Limitless/actions/runs/51011922282), Open-source tooling/browser acceptance [run #51011922969](https://github.com/guiltythreee/Limitless/actions/runs/51011922969), and Agent PR evidence [run #51011922394](https://github.com/guiltythreee/Limitless/actions/runs/51011922394) all passed on head `f575cc67768c0ed60e6841f359b503deb377295b`.
- **Production:** [deployment #51012596658](https://github.com/guiltythreee/Limitless/actions/runs/51012596658) deployed main `a9d25683561e7f701246337e58d1f84c982b3acf` as Worker version `4a76e8aa-c5a9-4ce5-b298-152e4922b1e2`. The exact-Worker smoke verified `/codeforces-red/`, `codeforces-problems.js`, practice/offline assets, service worker and CSS, along with the full production route, offline Maths Trainer and search-index checks.
- **Editorial audit boundary:** no manual item-by-item review of the current live Codeforces feed or every rating bracket was completed. The deterministic fixtures prove the selector contract, not editorial completeness. The Core pins are a seed, and lifetime solved count is only a popularity proxy.

**Preservation:** `backup/codeforces-partial-id-deployed-pre-docs-20261222` preserves the pre-documentation main `a9d25683561e7f701246337e58d1f84c982b3acf`.

---

# Current checkpoint — offline recovery: Downloads worker rollback and cold browser restart verified — 22 December 2026

**Main:** `92d4efb306986c613a782c15d550829d0b4f9ef4`.
**Production:** Cloudflare Worker `4f700b5c-798b-4b08-b927-60b088bbf3a6`, version `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7`, deployed and smoke-verified by [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452). The main branch subsequently received documentation-only PR #1117; production code and deployment remain unchanged.

## Central Downloads recovery delivered

- [PR #1115](https://github.com/guiltythreee/Limitless/pull/1115) is merged as `98b76c4b93856a5411772aa64cc774ebb3ac99cd`.
- The Downloads service worker now stages this release in `limitless-downloads-shell-v2`. A failed install discards only the incomplete replacement cache; the previous shell remains available. Successful activation removes older Downloads shell versions only after the new worker installs.
- The worker still intercepts only same-origin GET requests for its exact `/downloads/` shell paths. Cache cleanup does not touch Codeforces, Math Trainer or other section caches.
- The exact-head Node lifecycle contract passed 4/4 cases and Chromium acceptance passed 3/3 cases in [run #51009413762](https://github.com/guiltythreee/Limitless/actions/runs/51009413762). The browser test closed and reopened the same persistent Chromium profile with networking disabled and recovered the manager plus a saved Codeforces package.
- Known-good tested backup: `backup/downloads-manager-worker-update-rollback-green-20261222` at `ab5e364b59d3ac700bbb00cd8319c2bcf8ec7c43`.

## Production verification

- Deployment [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452) passed all steps after PR #1115 merged.
- The production Math Trainer offline browser acceptance passed 7/7 tests. Runtime diagnostics reported `rewards: object`, no page errors, and successful first-use practice offline. The only failed requests were the intentionally excluded Supabase config/client/cloud-sync/auth scripts.
- Production search index: 358 documents; six CP/ICPC lessons searchable. Published routes, shared checklist controller and static-asset exclusions passed.

## Remaining cross-section recovery work

- Math Trainer: interrupted staging, quota exhaustion, previous-pack preservation, retry, cold-worker discovery and explicit removal are covered by its existing regression suite.
- Downloads manager: interrupted worker update, last-known-good shell, unrelated-cache isolation, removal isolation and browser-process cold reopen are now covered.
- Lectern: disconnected export/import round-trip, attachment handling and corrupt-progress fail-closed behavior are covered by PR #1098.
- **Codeforces refresh/recovery is already covered; no duplicate test is needed.** `tooling/web-quality/audit-codeforces-practice.mjs`, run by `.github/workflows/open-source-tooling.yml`, seeds and opens real IndexedDB packages, simulates a `QuotaExceededError` during `put`, exercises the storage-health Retry save action, forces an HTTP 503 refresh failure and verifies the prior package timestamp is unchanged, retries a successful refresh, then opens the saved statement, draft and custom tests in a new offline tab. The paired `audit-codeforces-storage.mjs` covers blocked reads and retry-save recovery for Virtual Contests. Exact current-main browser-quality run [#51010215542](https://github.com/guiltythreee/Limitless/actions/runs/51010215542) passed both audits.
- **Cross-section recovery acceptance is now covered** for Math Trainer (interrupted staging/quota/rollback/cold worker), central Downloads (failed worker update and persistent-profile cold reopen), Lectern (offline backup/restore), and Codeforces (refresh failure/quota/retry/cold offline tab). Do not add another recovery layer or package store without a newly demonstrated gap.
- Keep the existing Codeforces IndexedDB stores, storage-health retry path and offline library UI. Future offline artifacts should be added only for a complete learner task with closed resource dependencies, rights evidence and explicit learner-state boundaries.

---

## Codeforces catalogue ranking and statistics integrity — 22 December 2026

**Latest verified production main:** `98b76c4b93856a5411772aa64cc774ebb3ac99cd`; Worker `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7`, deployed by [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452).

- [PR #1109](https://github.com/guiltythreee/Limitless/pull/1109) introduced the live Codeforces catalogue's Core → Popular → Recent → Niche ranking, rolling freshness and 100/200/100 rating-bracket progression. It remains API-driven; the static virtual-contest snapshot is not a second live catalogue.
- [PR #1114](https://github.com/guiltythreee/Limitless/pull/1114) closed a statistics-identity edge case. The authoritative popularity join is `contestId-index`; an aligned positional fallback remains only for rows without a complete identity or with a matching identity. A position containing an explicit different problem identity is ignored instead of lending that problem's solve count to the current row.
- **Exact-head validation:** P6 Learning Player Contract Types [run #51009360056](https://github.com/guiltythreee/Limitless/actions/runs/51009360056) passed the catalogue selector test in both workspace matrix jobs and the Codeforces UI/Worker contracts. Open-source tooling validation [run #51009360593](https://github.com/guiltythreee/Limitless/actions/runs/51009360593) passed the real Chromium Codeforces practice/offline-library and Virtual Contests recovery audits, plus the remaining jobs. Agent PR evidence [run #51009777872](https://github.com/guiltythreee/Limitless/actions/runs/51009777872) passed.
- **Production:** deployment [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452) verified the published `/codeforces-red/` route and the catalogue, practice, offline, service-worker and CSS assets against Worker `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7`. The deployment also completed the normal published-route, offline/Maths Trainer and search-index checks.
- **Editorial audit boundary:** the current Codeforces API feed could not be retrieved for a manual item-by-item per-rating review in this environment. The deterministic fixtures prove the selector contract, not that every current bracket has been manually reviewed. Core pins are a canonical seed; dynamic Popular ordering uses lifetime solved counts as a popularity proxy, not as a measure of intrinsic difficulty or solve probability.

**Preservation:** `backup/codeforces-stats-guard-docs-prechange-20261222` preserves pre-documentation main `98b76c4b93856a5411772aa64cc774ebb3ac99cd`.

---

## Learner navigation and course outlines — 2026-12-22

Course outlines link to published lessons in Probability, Linear Algebra and Logical Reasoning. Browser checks cover selecting lessons from another stage. See [the handoff](LEARNER_EXPERIENCE_HANDOFF.md) for scope and verification.

**Last updated:** 2026-12-22 IST; main `d866f5533b836698db2d60510d779cc4367af814`; production Cloudflare Worker `efea733b-1b55-42d2-b16c-9ed7d11e8d75`, deployed and verified by [run #50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525).

## Current checkpoint — selective offline downloads deployed across academic sections — 22 December 2026

### Production release

- **Latest release completed:** [Cloudflare deployment #50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525) deployed main `d866f5533b836698db2d60510d779cc4367af814` as Worker `efea733b-1b55-42d2-b16c-9ed7d11e8d75`. The previous offline-platform release is recorded in the preceding checkpoint.
- All five academic static exports matched their current source inputs and deterministic build IDs before deployment.
- Exact-Worker smoke passed 18 published routes and excluded-source/build checks, seven Open Source tooling route/assets, Maths Trainer browser/progress-backup acceptance, and the 358-document production search index (including six CP/ICPC lessons).
- The release dispatcher correctly waited while generated exports were stale. After all five export-only PRs merged, the freshness gate passed and production deployment completed.

### Offline downloads now shipped

- Central `/downloads/` manager: [PR #1065](https://github.com/guiltythreee/Limitless/pull/1065), federating existing Codeforces and Maths Trainer structured packages without migrating their data.
- Metallurgy MT200 paper and model-solution downloads: [PR #1067](https://github.com/guiltythreee/Limitless/pull/1067).
- Logical Reasoning selected question-set HTML: [PR #1064](https://github.com/guiltythreee/Limitless/pull/1064).
- Probability selected-lesson HTML: [PR #1077](https://github.com/guiltythreee/Limitless/pull/1077).
- Shared Probability/Linear Algebra selected-lesson renderer: [PR #1082](https://github.com/guiltythreee/Limitless/pull/1082). It centralizes self-contained HTML/CSP/escaping and stateless single/multi/numeric grading; module wrappers retain content ownership and explicit exclusions.
- Statistics complete-chapter offline HTML: [PR #1090](https://github.com/guiltythreee/Limitless/pull/1090). It reuses the canonical Markdown reader and shared standalone exporter. Chapter 1 includes five sections and 165 expandable answers; Chapter 5 contains only its three published sections because MCQ practice is disabled.
- Five refreshed exports merged: [#1091 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/1091), [#1092 Statistics](https://github.com/guiltythreee/Limitless/pull/1092), [#1093 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/1093), [#1094 Metallurgy](https://github.com/guiltythreee/Limitless/pull/1094) and [#1095 Probability](https://github.com/guiltythreee/Limitless/pull/1095).

### Platform boundaries

- Central Downloads lists structured packages from Codeforces and Maths Trainer only. Standalone HTML and direct Metallurgy paper files remain browser/OS-managed downloads.
- Probability and Linear Algebra downloads are lesson-scoped; Statistics downloads are chapter-scoped. All exclude learner progress/account state.
- Codeforces execution remains online via Judge0 CE. A downloaded statement or sample set does not imply offline compilation or an official verdict.
- Bookkeys original books and Lectern source PDFs/reading records remain device-local. No global package database, global service worker, paid service, hosted compiler, learner-data migration or cloud progress copy was introduced.

### Data durability recovery acceptance added

- [PR #1098](https://github.com/guiltythreee/Limitless/pull/1098) fixes Lectern's backup object-URL lifetime and adds a real disconnected-Chromium export/import test for problem lists, ticks, notes, fingerprints and selected note attachments. The test proves original PDF bytes and filenames are not exported, and corrupt saved progress remains fail-closed. Backup: `backup/lectern-backup-browser-acceptance-green-20261222`.
- [PR #1099](https://github.com/guiltythreee/Limitless/pull/1099) adds a Math Trainer offline-pack quota-failure contract. A simulated Cache Storage `QuotaExceededError` must discard the incomplete stage, preserve the previous complete pack and allow a later retry. Backup: `backup/math-offline-quota-recovery-green-20261222`.
- Both PRs are merged and production-verified in [run #50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525). No Bookkeys or Lectern source files were uploaded; no Supabase migration or learner-data migration occurred.
- Cross-device CAS remains a separate high-risk gate. [PR #920](https://github.com/guiltythreee/Limitless/pull/920) is draft and non-mergeable: its branch is 137 commits behind current main. Preserve its code as source material and rebase/transplant only after a fresh current-main review. Its SQL migration has not been applied or verified; do not activate the client CAS path.
- Bookkeys recovery remains deferred while its HTML-to-Node migration is bypassed. Preserve the local-only original-book privacy boundary.

### Next engineering priorities

1. Complete the remaining cross-section recovery acceptance for interrupted downloads, quota exhaustion, retry, update rollback, removal isolation, cold reopen and fresh browser contexts; Lectern offline backup/restore and Math Trainer quota rollback are now covered.
2. Add further offline artifacts only where they deliver a complete task with stable IDs, closed resource dependencies, licensing evidence and explicit progress boundaries.
3. Keep the central Downloads manager limited to formats existing section adapters can safely discover/remove.
4. Reconcile the cross-device CAS work onto current main, complete exact-head tests and independent semantic review, then require the explicit Supabase migration/security and disposable two-browser gates before any production activation.
5. Keep browser-local compiler evaluation isolated from production until GNU++17 compatibility, sandbox, resource-limit, weak-device and offline-cache tests pass.

## Reuse decision

**Decision: Borrow.** Reuse `shared/offline/standalone-export.js`, `shared/offline/lesson-export.ts`, the Logical Reasoning module-owned question-set renderer, and existing Codeforces/Maths Trainer stores. Keep each section the owner of its own content and learner data; do not create a competing package database or global service worker.

**Validation evidence:** Production [run #50993207696](https://github.com/guiltythreee/Limitless/actions/runs/50993207696); shared lesson source checks [#50911862698](https://github.com/guiltythreee/Limitless/actions/runs/50911862698) and [#50911862701](https://github.com/guiltythreee/Limitless/actions/runs/50911862701); Statistics offline chapter [PR #1090](https://github.com/guiltythreee/Limitless/pull/1090).


---

**Last updated:** 2026-12-22 IST; latest verified production release built from main `d5f85611f7fdfd2e85d973e525a6119d72e02303`; production Cloudflare Worker `53648400-2f55-4aaf-ae5e-448704ea6845`, deployed and verified by [run #50907055842](https://github.com/guiltythreee/Limitless/actions/runs/50907055842).

## Previous checkpoint — offline downloads across learning surfaces; production release verified — 2026-12-22

### Production release

- **Latest release completed:** [Cloudflare deployment #50907055842](https://github.com/guiltythreee/Limitless/actions/runs/50907055842) deployed main commit `d5f85611f7fdfd2e85d973e525a6119d72e02303` as Worker `53648400-2f55-4aaf-ae5e-448704ea6845`. The five-export freshness gate, static asset policy, all route/asset checks, Open Source tooling verification, Maths Trainer browser/progress-backup checks and 353-document production search verification all passed.
- **Published routes:** the exact-Worker-version smoke verified 18 routes, including Probability, Logical Reasoning, Statistics, Linear Algebra, Metallurgy/MT200, Codeforces, Guesstimation, Calculus, Game Theory, Lectern, the internal dashboard and the new `/downloads/` route.
- **Central Downloads assets:** production smoke verified HTTP 200, expected content types and non-empty bodies for `/downloads/downloads.css`, `/downloads/downloads.mjs`, `/downloads/downloads-sw.js` and `/shared/offline/downloads-manager.mjs`. It also inspected the published worker and confirmed its `/downloads/` scope, shell-path restriction and same-origin guard. The manager shell and its runtime assets are now live.
- **Other release gates:** the static asset policy passed with eight exclusions and eight published roots; all deployed Open Source tooling assets passed; the Maths Trainer production browser and progress backup/restore checks passed; the production search index contains 353 documents, including six searchable CP/ICPC lessons. Every step in the deployment job completed successfully.
- The automated release immediately before the Metallurgy export merge had correctly skipped the deployment because that export was stale. After PR #1070 merged, the freshness gate passed and the subsequent release completed. Do not treat a successful dispatch-only run as a production deployment.

### Offline downloads merged and deployed

- [PR #1056](https://github.com/guiltythreee/Limitless/pull/1056) added standalone HTML downloads for Calculus and Game Theory, reusing the existing Guesstimation exporter. Calculus covers 13 published topics/lessons; Game Theory covers seven topics and 17 lessons. Chromium reopened the generated files with networking disabled and tested navigation and learning interactions.
- [PR #1064](https://github.com/guiltythreee/Limitless/pull/1064) added a self-contained Logical Reasoning practice download for a selected topic, a sequence or the full question archive. The offline artifact preserves stable question identity, single-select, multi-select and numeric grading, retry behavior and answer explanations; learner progress is not copied into the artifact. Exact-head disconnected-Chromium acceptance passed.
- [PR #1065](https://github.com/guiltythreee/Limitless/pull/1065) added the central Downloads manager. It reuses the existing Codeforces and Maths Trainer structured package stores and provides search, package listing, refresh, removal and browser-storage controls. Its service worker is restricted to the `/downloads/` shell and its shared adapter; it does not take ownership of course payloads, progress or other sections' service workers.
- [PR #1067](https://github.com/guiltythreee/Limitless/pull/1067) added MT200 paper and model-solution `.txt` downloads for all four papers, available from the MT200 overview and selected-paper practice view. The exact-head Chromium test verified all eight downloads and the practice-page selected-paper handoff.
- [PR #1074](https://github.com/guiltythreee/Limitless/pull/1074) fixed the central Downloads refresh handler: it captures the clicked button before awaiting storage refresh, so the async `finally` block no longer dereferences a null `event.currentTarget`.
- The existing download policy remains in force: use standalone HTML for self-contained learning experiences (Guesstimation, Calculus and Game Theory); structured packages for Codeforces and Maths Trainer; question packs for Logical Reasoning; and paper/solution files for Metallurgy. The central manager indexes supported structured packages; browser-managed standalone HTML and paper files are not automatically indexed there. See `docs/OFFLINE_DOWNLOADS_STANDARD.md`.

### Generated course exports published

The generated static exports are now current and deployed. Each publication changes generated assets only; source curriculum and learner progress remain owned by their modules.

- [PR #1068](https://github.com/guiltythreee/Limitless/pull/1068): Statistics export.
- [PR #1069](https://github.com/guiltythreee/Limitless/pull/1069): Linear Algebra export.
- [PR #1071](https://github.com/guiltythreee/Limitless/pull/1071): Probability export.
- [PR #1072](https://github.com/guiltythreee/Limitless/pull/1072): Logical Reasoning export.
- [PR #1070](https://github.com/guiltythreee/Limitless/pull/1070): Metallurgy export, including the MT200 paper/solution download surface.
- [PR #1073](https://github.com/guiltythreee/Limitless/pull/1073): version-pinned production smoke coverage for the central Downloads route and its scoped assets. The release run above exercised these checks against the newly deployed Worker.

### Codeforces execution provider boundary and release

**Documentation ownership:** This tracker is the cross-project release/status source of truth; `docs/CODEFORCES_PRACTICE_WORKSPACE_OFFLINE_HANDOFF.md` is the Codeforces module's implementation and operational handoff. Keep release status here and provider-level design details in the module handoff.

- **Provider architecture:** [PR #1135](https://github.com/guiltythreee/Limitless/pull/1135) merged as `bfc0ee6d2a929401853aa365ecde3db6d1046555`. The existing Codeforces practice controller now delegates execution through `codeforces-red/codeforces-execution.js`. The provider contract is language-neutral (`cpp17`); the Judge0 CE adapter owns endpoint resolution, language-ID mapping, submission creation and token polling. Sample and custom tests use the same provider selection path. Provider registration supports a future browser-local adapter, offline capability declaration, cancellation and stale-generation guards.
- **Production compiler status:** Judge0 CE remains the only registered production provider. No browser-local WASM compiler is integrated. Offline statements, sample data, drafts and custom tests remain distinct from offline compilation/execution. Unsupported local syntax may later fall back to Judge0, but a local runtime failure must not silently execute remotely.
- **Production release:** [Deployment run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699) succeeded and deployed Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9`. The deployment pinned its production asset smoke to that exact Worker version and explicitly reported `Published Codeforces asset verified: /codeforces-red/codeforces-execution.js`. The same run verified the published Lectern viewer assets and completed the Maths Trainer/search production checks. This closes the provider-asset publication check; it does not establish that the external Judge0 POST CORS issue is fixed.
- **Exact-head validation:** PR #1135's P6 contract, browser-quality audit (including local-provider/offline selection and Judge0 fallback), Open Source tooling validation, static export assembly/Wrangler dry-run, site navigation, Virtual Contests acceptance and read-only production smoke all passed on its head before merge. The post-merge browser-quality run initially failed one custom-test assertion; rerunning the same job passed. [PR #1146](https://github.com/guiltythreee/Limitless/pull/1146) then made the audit fixture deterministic by issuing a unique mock Judge0 token per POST and resolving each poll against that token's submission. It merged as `5228dffa7b94d2247aa769afb30027d797b37734`; its exact-head Codeforces browser audit, full Open Source tooling validation and Agent PR evidence gate passed.
- [PR #1066](https://github.com/guiltythreee/Limitless/pull/1066) remains open and test-only. Its real Chromium test still documents the deployed Judge0 browser-origin CORS failure: the actual POST response omitted `Access-Control-Allow-Origin`, so Chromium could not read the response or receive a submission token. This is an upstream CORS failure, not a local compiler defect or a failure of the provider abstraction.
- The public endpoint's read-only `/config_info` reports `enable_wait_result: false`; a synchronous `wait=true` submission is not an available fallback. The [Judge0 CE API documentation](https://ce.judge0.com/docs) describes asynchronous submission creation with a token followed by a separate result request.
- Do not retry live submissions merely to probe the same CORS failure: the upstream may process a request even when Chromium cannot read its response. Do not add an unauthenticated, unbounded Worker proxy. A same-origin relay would need explicit authentication and abuse controls. Do not provision paid or hosted compiler infrastructure without explicit approval.
- [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059) remains a draft Clang/WASI prototype. It is not linked from the production workspace. Keep it out of production until package-license clarification, bundle size, GNU++17 compatibility, offline behavior, real-device storage/eviction and corpus-parity gates are satisfied.

### Next engineering priorities

1. Close the Judge0 browser-origin CORS gap through an operator-side correction or an approved CORS-capable provider. Consider an authenticated same-origin relay only after its identity, per-user abuse controls and operational ownership are reviewed; never add an open proxy.
2. Continue the isolated Clang/WASI evaluation only after PR #1059's package-license, compatibility, bundle-size, offline and real-device storage/eviction gates are complete. Keep it outside production until those checks pass.
3. Preserve the provider-independent interface; do not couple the workspace back to Judge0 IDs or add another execution path beside the registry.

---

## Previous checkpoint — Codeforces workspace and offline package hardening merged — 2026-12-22

- [PR #1011](https://github.com/guiltythreee/Limitless/pull/1011) merged the integrated Codeforces practice workspace and selected-problem offline library at `0c01bee82e198bbbae4d01ab69990a1f75a7317d`. It extends the existing Codeforces catalogue, uses C++17 sample execution through the external Judge0 CE endpoint, keeps drafts/packages browser-local, and provides manual Codeforces submission handoff.
- [PR #1040](https://github.com/guiltythreee/Limitless/pull/1040) merged offline-package hardening at `f9b427c0f1fc7b82315905fa3af2856e66ad93f5`. IndexedDB list/get now wait for transaction completion; package v1 records are structurally validated; corrupt records remain visible and removable; online per-problem refresh preserves the previous copy on failed fetch/write and is disabled offline.
- [PR #1042](https://github.com/guiltythreee/Limitless/pull/1042) merged user-initiated browser storage protection at `8691ec9afe96e098f8d9358d21367723d5c20c05`. The Codeforces offline library reuses the existing storage-health UI to request persistent storage and show a quota estimate; grant/denial is explicit and the status banner is not presented as an alert when there is no active storage failure.
- Exact-head validation passed on PR #1011 head `ccfc1f3` and PR #1040 head `35e94be`: Codeforces UI/storage contracts, P6, Playwright cold-offline acceptance, aborted IndexedDB reads, corrupt-record recovery, refresh failure/success, existing draft/sample/image restoration, all five static exports, Cloudflare asset-tree assembly, open-source tooling, security scan, and integration health report. Agent PR evidence gate passed for both merged implementations.
- [PR #1029](https://github.com/guiltythreee/Limitless/pull/1029) also merged the shared Studies/registry consistency fixes used to clear unrelated CI blockers.
- [PR #972](https://github.com/guiltythreee/Limitless/pull/972) is closed unmerged as superseded; its branch is preserved. Do not merge both workspace implementations.
- **Execution boundary:** no compiler is bundled or self-hosted. Online C++17 execution uses hosted Judge0 CE and requires internet. Offline problem reading/editing/drafts work; offline compilation/execution does not. Hidden Codeforces tests are not available in downloaded packages.
- **Release boundary:** no production deployment or Codeforces submission was performed. Judge0 deployed-origin CORS, availability, rate limits and privacy/retention remain post-deployment acceptance checks. The latest known production Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f`.
- **Remaining offline-library work:** schema migration policy and learner-authored custom tests. Persistent storage is now user-requestable, but browser eviction remains best-effort and cannot be prevented after manual site-data clearing, profile loss or device failure. Keep these separate from any local/WebAssembly compiler decision.

---


**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Current checkpoint — all five generated exports merged; automatic release gate in review

- PR #994 merged Guesstimation source and six lesson-backed topics to Mathematics. It is included in Content Processing Engine, search and navigation validation; it does not need a separate static-module export.
- All five pending generated exports are now merged: #995 Logical Reasoning (`ad1b5f5`), #996 Statistics (`3a98c14`), #997 Metallurgy (`7c9c3ef`), #998 Linear Algebra (`73e3df1`) and #999 Probability (`4c29831`). Their exact-head module builds, content-engine checks, isolated five-module Cloudflare asset-tree assembly and latest Agent PR evidence gates passed.
- PR #1001 adds a main-push trigger to the existing deployment workflow. It preserves the existing five-export source/build-ID freshness checks, exact Worker-version production smoke, Maths Trainer browser verification and search verification. If an export is missing or stale on an automatic push, deployment is skipped with a summary; manual dispatch remains available and stale exports still fail closed.
- The five export PRs did not themselves deploy under the old manual-only trigger. PR #1001 has not merged yet, so no production deployment is claimed. PR #980's conflicting manual-only event predicate was closed as superseded; the existing trusted-ref policy still restricts deployment to main. No new production Worker version is claimed. Latest known deployed Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f` pending the guarded automation merge and a successful deployment/smoke run.

---

## Current checkpoint — production smoke verified; release remains manual-only

- **Current main:** `5d7df48e82bf33aef74a545f872acab8440a1e49`. PR #946 merged as this commit, adding a GitHub Actions read-only production smoke workflow that reuses `scripts/verify-static-assets-production.mjs` with `LIMITLESS_READ_ONLY=1`. The workflow is GET-only, has no deployment step or secrets, and does not mutate production.
- **Production verification:** [Read-only Production Smoke #50636121163](https://github.com/guiltythreee/Limitless/actions/runs/50636121163) passed against the existing Worker `e31fea6e-f3c8-4ad8-803e-7fdec205605f`. It verified all 13 published module/dashboard HTML routes; all five homepage scripts and JavaScript responses; all 17 Lectern viewer assets; 87 unique MT200 questions with matching model solutions; anonymous dashboard API denial (`401`) with private/no-store headers; and exclusion of 12 build-only/source paths. The job logs confirm no non-GET requests were sent. This clears the previous false failure from the homepage script URL resolver.
- **Scope of production proof:** this is a point-in-time verification of the currently deployed Worker and listed routes/assets. It is not a load, fault-injection, failover, edge-propagation, restore or disaster-recovery test. It also does not resolve the separate browser-specific pending-script symptom; an affected-browser HAR/trace is still needed.
- **Release boundary:** PR #929 remains the merged production release-boundary change. The Cloudflare deployment workflow has no `push` trigger; production release remains manual via `workflow_dispatch` from `main`. PR #946's policy validation passed with the deploy job skipped. No deployment, rollback, Cloudflare configuration change, database write or learner-data mutation was performed.
- **PR #940:** closed unmerged. Its event-name guard was defense in depth; it did not change `main` and does not satisfy the independent-review gap on merged PR #929. Do not describe #940 as merged.
- **Calculus depth:** PR #944 added depth lessons and graded practice to the remaining five topics; PR #945 enforces exact coverage for all 13 published topics through the existing Content Processing Engine workflow. Structural coverage is now guarded. Rendered desktop/mobile, keyboard/screen-reader, KaTeX and cold-solvability acceptance remain outstanding, as recorded in those PRs.
- **PR #947:** merged the one-line correction to the official Codeforces EDU resource URL in the existing Quant Trading resource registry.
- **Cross-device sync:** PR #920 remains draft at `a1798a0125e917a8ecd139639632b860a19cfdf1`, based on `8fb15124fc296b8d058f9ab735759f8117a34dc8`, not current main. Its earlier CAS test results are historical for its current head. Reconcile and rerun exact-head validation before merge; Supabase migration/security, disposable two-browser acceptance and deployed synthetic-write gates remain mandatory. No database mutation or production data test is authorized or claimed.
- **RSC deployment-affinity prototype:** PR #895 remains open on an old base (`72acdc20a9258e723b3daf77fbc59d5843fea208`). Its local two-Worker forward/rollback tests do not establish real `workers.dev` propagation or production rollback safety. Keep it non-production pending reconciliation and independent production evidence.

### Next actions

1. Reconcile the cross-device CAS work in PR #920 against current main, preserve its original branch/backups, then run exact-head CI and complete migration/security/two-browser gates before merge.
2. Investigate the separate browser-specific pending-script symptom with an affected-browser HAR/trace; do not infer its cause from the passing production smoke.
3. Complete rendered Calculus desktop/mobile, keyboard/screen-reader, KaTeX and cold-solvability acceptance for the new depth sections.
4. Design and validate controlled failure/recovery tests for network degradation, edge propagation, backup restoration and concurrent progress writes. Do not claim resilience until those failure modes are exercised.

---


## Current checkpoint — Calculus depth batches merged; production release remains held

- **Current main:** `e7d37635e1544aedbb9e8f1a3fb6651baec6a745`. PR #942 merged as this commit, extending the existing Calculus reader with depth content for integrals, integration techniques, integral applications/improper integrals, and sequences/series. Together with PR #887 (`90bf5b4`), eight of thirteen Calculus topics now have depth sections. The existing core lessons remain the primary route; depth content is additive.
- **PR #942 exact-head checks:** Content Processing Engine, Site-wide Search Validation, backlog sync, Site Navigation Contract, and Agent PR evidence gate all passed on PR head `25022a538b9875e5fbf778bfe33d1596a33c4737` ([evidence gate #50632261162](https://github.com/guiltythreee/Limitless/actions/runs/50632261162)). The module test `node calculus/calculus-depth.test.mjs` checks published topic IDs, minimum lesson length, section count, practice count, answer presence, TeX delimiter balance and renderer wiring. A later main push ran Site Navigation Contract successfully ([#50632664530](https://github.com/guiltythreee/Limitless/actions/runs/50632664530)).
- **Calculus acceptance gap:** PR #887 and #942 descriptions leave direct task/result testing and responsive/accessibility checks unchecked; #942 also leaves exact-head checks and rendered-page verification unchecked in its own PR description despite the successful CI runs listed above. The merged work has not been independently cold-read against `docs/CURRICULUM_DESIGN_STANDARD.md`, its applicable framework/coverage evidence, or verified in a rendered desktop/mobile browser session. Do not equate passing structural/content CI or question counts with full pedagogical, accessibility, or rendered UX acceptance. Record this as a follow-up audit, not as a reason to discard the merged content.
- **PR #940 — production event guard:** remains open. Exact-head checks include the corrected Agent PR evidence gate [#50631765822](https://github.com/guiltythreee/Limitless/actions/runs/50631765822), workflow-security, site navigation, dashboard contracts, integration-health, and five-module non-production staging/asset-tree assembly; the earlier evidence-gate failure [#50631348599](https://github.com/guiltythreee/Limitless/actions/runs/50631348599) was superseded by the passing corrected run. The PR's Cloudflare validation passed and its production deploy job was skipped. GitHub shows no independent human review or review thread. Keep it open; do not merge or dispatch a release until independent review is recorded. The guard is defense in depth: current main already has only `workflow_dispatch` as the production-release trigger.
- **Release boundary:** current `.github/workflows/deploy-cloudflare.yml` has no `push` trigger. Production release remains manual via `workflow_dispatch` from `main`; PR validation is separate. No manual dispatch, rollback or Worker configuration change has been initiated. The latest main commit created no Cloudflare production deployment run.
- **Production verification blocker:** the corrected `homepageScriptPaths` resolver in `scripts/homepage-script-references.mjs` resolves relative and root-absolute script URLs against the homepage URL. The production verifier requires the exact Worker-version override header. A direct read-only request to the production Worker could not be completed from this session: the connected browser context was unavailable and the execution environment could not resolve the Worker hostname. Therefore the existing Worker `e31fea6e-f3c8-4ad8-803e-7fdec205605f` remains unverified against the corrected smoke test; the earlier `/hub-theme.js` assertion failure is not cleared.
- **Original homepage symptom:** the user's browser-specific pending-script symptom remains a separate unresolved issue. The CI browser audit did not reproduce it; obtain an affected-browser HAR/trace before attributing cause.

### Next actions

1. Run the read-only production verifier from a network-capable connected environment, pinned to the existing Worker version; do not dispatch a deployment merely to test the verifier.
2. Obtain and record independent human review for the production workflow change (#929 post-merge gap and #940 open follow-up); keep production release held.
3. Cold-read the Calculus depth route against the curriculum design standard and verify rendered KaTeX/layout, responsive behaviour, keyboard/screen-reader navigation, and core-problem solvability. Preserve the existing additive content while correcting gaps.
4. Continue the original homepage pending-script investigation using an affected-browser HAR/trace.

---

## Historical checkpoint — five static-export refreshes merged; production release held
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Historical checkpoint — five static-export refreshes merged; production release held

- **PRs #934–#938 merged** as `1535d2a` (Linear Algebra), `c9f1563` (Statistics), `705c8fb` (Logical Reasoning), `f53341a` (Probability), and `2f863bb` (Metallurgy). These are generated static-export publications only; no source curriculum, learner progress, Bookkeys/Lectern data, Supabase records, or Cloudflare configuration was changed.
- **Export scope:** Statistics PR #935 refreshed its generated route/manifest files (18 files including `statistics/.source-commit`). PRs #934, #936, #937 and #938 updated only their respective `.source-commit` freshness markers because the remaining generated outputs were already identical.
- **Non-production validation:** five-module build-and-stage runs [#50630930154](https://github.com/guiltythreee/Limitless/actions/runs/50630930154), [#50630945407](https://github.com/guiltythreee/Limitless/actions/runs/50630945407), [#50630949170](https://github.com/guiltythreee/Limitless/actions/runs/50630949170), [#50630952543](https://github.com/guiltythreee/Limitless/actions/runs/50630952543), and [#50630994920](https://github.com/guiltythreee/Limitless/actions/runs/50630994920) completed successfully, including isolated asset-tree assembly and Wrangler dry-run. These are not production deployments.
- **Release boundary:** current `.github/workflows/deploy-cloudflare.yml` has no `push` trigger; production release remains `workflow_dispatch` only, restricted to `main`. No push-triggered deployment run was created for the latest main commit. No manual dispatch, rollback or Worker configuration change was initiated.
- **Production state:** latest known Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f`. The prior production smoke failure at the homepage script-reference assertion has not yet been rechecked against the existing Worker with the corrected URL resolver. A direct read-only production verification was not completed in this session; do not claim production smoke is green.
- **PR #940:** defense-in-depth guard now requires both `github.event_name == 'workflow_dispatch'` and `github.ref == 'refs/heads/main'`. Its corrected Agent PR evidence gate [#50631765822](https://github.com/guiltythreee/Limitless/actions/runs/50631765822) passed; workflow-security and remaining non-production staging/integration jobs were not all complete at this checkpoint. GitHub shows no independent human review. Keep #940 open; do not merge it or dispatch a release until the required independent review and exact-head checks are complete.
- **PR #929 governance gap:** it remains true that #929 merged without an independent human review. The #940 follow-up does not retroactively satisfy that review requirement.
- **Original homepage symptom:** the earlier browser-specific pending-script symptom remains unresolved. CI's read-only browser audit did not reproduce it; a HAR/trace from the affected browser is still the most useful missing evidence.

### Next actions

1. Complete read-only GET verification against the existing production Worker using the corrected script-reference resolver; do not dispatch a deployment to test it.
2. Obtain and record independent human review of the merged release-workflow change and PR #940; keep production release held.
3. Investigate the original browser pending-script symptom separately using an affected-browser HAR/trace.

---

## Historical checkpoint — manual release boundary integrated; production smoke repair merged

- **PR #929** merged as `766fdab2639b0481808f0e86b11739241f038fe8`. It removes the automatic `push: main` deployment trigger, leaves `workflow_dispatch` as the only production-release trigger, and retains the deploy-job restriction to `refs/heads/main`. The additional event-name predicate in PR #932 was redundant because the workflow has no push trigger and manual dispatch is the only production entry point.
- **PR #929 exact-head validation:** the Cloudflare policy check [#50629968412](https://github.com/guiltythreee/Limitless/actions/runs/50629968412) passed; its static-asset validation job succeeded and its production deploy job was skipped. The PR description records successful exact-head site navigation, Metallurgy, Probability, Linear Algebra, Logical Reasoning, dashboard, non-production static export, tooling/security, and evidence-gate checks.
- **Review-process exception:** GitHub shows no submitted review or inline review thread on PR #929. The planned independent human review did not occur before merge. Treat this as a post-merge governance gap; do not interpret the merge as evidence that the review requirement was satisfied.
- **PR #932** is closed unmerged as superseded by #929. Its event-name predicate was defense-in-depth, not a necessary additional release boundary. Its earlier evidence-gate failures and tooling-security failure are not blockers for the merged #929 head; they were checks on the superseded #932 attempt.
- **Current release policy:** merges to `main` no longer trigger Cloudflare production deployment. A release requires an explicit `workflow_dispatch` from `main`. No manual dispatch, rollback, or further production release is authorized here.
- **Production state:** the latest known deployed Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f`. Its post-deploy smoke failed after all 13 published module/dashboard routes passed, at the homepage script-reference assertion for `/hub-theme.js`. The verifier fix is merged, but no live production smoke has been run against the existing Worker after the correction. Do not claim production verification is now green.
- **Next action:** perform read-only verification against the existing production Worker using the corrected script-reference verifier, without dispatching a deployment. Separately obtain and record an independent human review of the merged production workflow change as a post-merge audit.

---

**Last updated:** 2026-12-20 (IST; current main `3be89192bccc2131077b67cfa6e6a96369798293`; production Worker version `02f8058e-0db4-4865-a2a9-620acdea5c37`, deployed by [workflow #50628044862](https://github.com/guiltythreee/Limitless/actions/runs/50628044862), post-deploy smoke failed).
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Current checkpoint — homepage loading and release-boundary incident

- **PR #924** merged as `3be89192bccc2131077b67cfa6e6a96369798293`. Exact-head CI passed, including the homepage loading contract, production/preview performance audit, Agent PR evidence, five-module builds and non-production staging.
- **Production deployment was unintentionally triggered** by the main push. The workflow still had a `push: branches: [main]` trigger despite the intended manual-release policy. The deployment completed and published Worker version `02f8058e-0db4-4865-a2a9-620acdea5c37`.
- **Post-deploy smoke failure:** `scripts/verify-static-assets-production.mjs` expected absolute `/hub-theme.js` references, but the valid homepage uses relative `hub-theme.js` script URLs. The browser and performance audits had already shown these assets loading; this is a verifier URL-normalization defect, not proof that the homepage scripts are missing.
- **Recovery branch:** `fix/homepage-production-smoke-and-manual-release-20261220`; preserved main checkpoint: `backup/post-pr924-deploy-smoke-failure-20261220`.
- **Immediate corrective work:** resolve homepage script src values against the root URL before comparison; add a regression case for relative and root-absolute script paths; remove automatic main-push deployment and retain manual `workflow_dispatch` restricted to `main`. No further deployment should occur from a merge.
- **Known unknown:** post-deploy follow-on smoke checks were skipped after the first verifier failure. Re-run read-only production checks against Worker version `02f8058e-0db4-4865-a2a9-620acdea5c37` after correcting the verifier; do not deploy again merely to test the verifier.

---

**Last updated:** 2026-12-20 (IST; current main `8fb15124fc296b8d058f9ab735759f8117a34dc8`; latest successful production deployment [run #50624171044](https://github.com/guiltythreee/Limitless/actions/runs/50624171044), deployed Worker version `7fd72d7f-c72b-44ec-b65f-eb0659db15a6`).
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Authoritative current-main checkpoint — 20 December 2026

**Current main:** `8fb15124fc296b8d058f9ab735759f8117a34dc8`. **Latest successful production deployment:** [run #50624171044](https://github.com/guiltythreee/Limitless/actions/runs/50624171044), deployed Worker version `7fd72d7f-c72b-44ec-b65f-eb0659db15a6`. Deployment preflight, static route/asset verification, tooling asset smoke, production search validation, and Maths Trainer production browser checks all passed.

- **PR #922 — Maths Trainer experience-first menu:** merged as `8fb15124fc296b8d058f9ab735759f8117a34dc8`. The learner-facing path now starts with adaptive practice. The starting-point assessment is optional and secondary; coach skill tables and tier analysis, learning insights, profile transfer, and session configuration are progressively disclosed; retention review appears only when a real check is due. Existing planner, assessment, coach, session, storage, question generation and mastery contracts were preserved.
- **PR #922 validation:** exact-head Maths Trainer regression and browser suite [#50623944299](https://github.com/guiltythreee/Limitless/actions/runs/50623944299) passed; all 5 Playwright tests passed, including mobile first-use, adaptive practice, optional coach diagnostics and profile controls. Agent PR evidence [#50623944353](https://github.com/guiltythreee/Limitless/actions/runs/50623944353), Site Navigation [#50623944450](https://github.com/guiltythreee/Limitless/actions/runs/50623944450), Content Processing Engine [#50623944337](https://github.com/guiltythreee/Limitless/actions/runs/50623944337), non-production five-module staging/dry-run [#50623944379](https://github.com/guiltythreee/Limitless/actions/runs/50623944379), and backlog sync [#50623944302](https://github.com/guiltythreee/Limitless/actions/runs/50623944302) all passed. The post-merge Maths Trainer workflow [#50624171061](https://github.com/guiltythreee/Limitless/actions/runs/50624171061) also passed.
- **Production verification:** deployment [#50624171044](https://github.com/guiltythreee/Limitless/actions/runs/50624171044) succeeded. It passed the production freshness gate, 13-route/static asset verification, 12-path exclusion checks, 7 tooling routes/assets, production search-index verification and all 5 Maths Trainer browser tests against the deployed Worker version `7fd72d7f-c72b-44ec-b65f-eb0659db15a6`.
- **PR #921 — adaptive practice panel:** merged before #922; its learner-first primary action and optional skill breakdown are now part of the same production experience. Its production deployment [#50622737189](https://github.com/guiltythreee/Limitless/actions/runs/50622737189) succeeded, then was superseded by #922's deployment.
- **Preservation:** `backup/math-trainer-menu-experience-prechange-20261220` preserves the pre-menu-change mainline; `backup/math-trainer-menu-experience-ci-green-20261220` preserves the validated #922 implementation. No learner progress, attempt IDs, XP, preferences, assessment records or production settings were changed by these UI updates.
- **Next Maths Trainer work:** audit the actual assessment-results and confirmation journey, then validate the learner-facing mode-selection path. Keep assessment optional; do not turn the check-in into the default first action. Preserve evidence thresholds and avoid diagnosing a skill from one unusual response.
- **Other active workstreams:** revalidate current heads and blockers before acting. Open PRs at this checkpoint include #920 (cross-device CAS reconciliation, draft), #895 (RSC pre-decode prototype), #898 (Chess, draft), #892 (Metallurgy MT203), #886/#846 (dashboard evidence inventory), #873 (Probability partial-content preservation), and older backlog PRs. Historical sections below are context, not authoritative current status.

### Next actions

1. Continue the Maths Trainer experience audit with assessment results/confirmation and mode selection; do not force an assessment before practice.
2. Revalidate #920's CAS implementation and its Supabase/two-browser gates before any merge.
3. Keep #895 blocked until issue #890's real-host Cloudflare propagation/version-affinity/forward-and-rollback proof and independent review are complete.
4. Keep #898 draft until manual screen-reader acceptance is recorded.
5. Reconcile other open PRs against current main before merging; do not rely on stale branch heads or historical check runs.

---

## Historical checkpoints (superseded by the authoritative current-main checkpoint above)

# Verified integration correction — 20 December 2026 (IST)

This checkpoint supersedes stale mainline and PR-head values in the historical sections below. It was rechecked against GitHub after the merge of PR #910.

- **Current main:** `9288e169a90e93a517de396d5e7c204f285780d8` (PR #910 merge commit).
- **Current-main source checks:** Metallurgy Regression Tests [#50610401358](https://github.com/guiltythreee/Limitless/actions/runs/50610401358), shared study engine [#50610401365](https://github.com/guiltythreee/Limitless/actions/runs/50610401365), and site navigation [#50610401368](https://github.com/guiltythreee/Limitless/actions/runs/50610401368) completed successfully. This is not evidence of a new production deployment.
- **PR #895 — RSC pre-decode guard:** head `e16da193568ce3b0940229c04e885019e23606a8`, **16 ahead / 0 behind**. Exact-head run set completed successfully, including five-module non-production stage [#50615573301](https://github.com/guiltythreee/Limitless/actions/runs/50615573301), all five module builds, Metallurgy regression, shared engine, Content Processing Engine, P6 types, dashboard contracts, navigation, Bookkeys migration and open-source tooling. The latest Agent PR evidence reruns [#50615642458](https://github.com/guiltythreee/Limitless/actions/runs/50615642458) and [#50615676248](https://github.com/guiltythreee/Limitless/actions/runs/50615676248) also passed. **Still blocked:** independent review and issue #890's real Cloudflare propagation/forward/rollback gate. This prototype's local two-Worker success does not prove global edge convergence. No production authorization.
- **PR #897 — Metallurgy static export:** head `7ece9648fe1b51ffc70ce497fc316fb1d30429eb`, **1 ahead / 0 behind**. `metallurgy/.source-commit` matches current main. Source regression/build/publisher [#50610401358](https://github.com/guiltythreee/Limitless/actions/runs/50610401358), five-module stage [#50610942463](https://github.com/guiltythreee/Limitless/actions/runs/50610942463), and latest Agent PR evidence [#50611750919](https://github.com/guiltythreee/Limitless/actions/runs/50611750919) passed. **Release hold remains:** merging this generated export triggers Cloudflare production deployment. Do not merge until explicit production-release authorization and post-deploy verification are provided.
- **PR #898 — Chess:** draft head `c177f688941e5c3c01ba94df32db25a0fde61f41`, **17 ahead / 0 behind**. Five-module stage [#50610738831](https://github.com/guiltythreee/Limitless/actions/runs/50610738831), open-source tooling/Chess acceptance [#50610739340](https://github.com/guiltythreee/Limitless/actions/runs/50610739340), and P6 contract types [#50610739075](https://github.com/guiltythreee/Limitless/actions/runs/50610739075) passed; the deployment job in the PR workflow was **skipped**, not deployed. Keep draft until the required independent review and manual screen-reader acceptance are recorded.
- **PR #864 — cross-device progress CAS:** head `34d345f1a6b3212e5d45b2a3814670df2fadfc09` is **25 ahead / 40 behind** current main; merge base remains `b550f495365584b5a92cd3e5679b8fbfaf4f9a75`. Do not merge or run a broad conflict-resolution merge. Preserve the branch, inspect its 11-file diff against current main, then reconcile narrowly and rerun exact-head checks. Supabase migration/RPC permissions and disposable two-browser acceptance remain external gates; no live data changes.
- **Merged since the stale tracker checkpoint:** #907 Bookkeys deployment hold, #909 Bookkeys restoration, #911 Logical Reasoning export, #912 Probability export, #913 Statistics export, #914 Linear Algebra export, #896 capability parity, and #910 MT202 theory expansion. PR #910's automated checks merged, but its visual-review checkbox was not recorded as complete; do not claim visual acceptance.
- **Production state:** the latest deployment record already documented in the historical tracker is run [#50510440846](https://github.com/guiltythreee/Limitless/actions/runs/50510440846). The later failed freshness-gate attempt [#50601186451](https://github.com/guiltythreee/Limitless/actions/runs/50601186451) did not deploy. No deployment is evidenced by the current-main push checks above or by the PR #898 run (its deploy job was skipped). Recheck the Cloudflare deployment workflow before making any newer production claim.

## Immediate next actions

1. Keep #897 blocked pending explicit production-release authorization; do not merge/deploy it as part of routine continuation.
2. Keep #895 blocked pending independent review and issue #890's actual edge propagation/rollback evidence.
3. Keep #898 draft pending independent review and manual screen-reader acceptance.
4. Reconcile #864's 40-commit divergence only after preserving its current head and reviewing the changed files; retain the Supabase and two-browser gates.
5. Complete the outstanding visual review for merged #910 and record the result in its handoff/PR evidence.

---

**Last updated:** 2026-12-20 (IST; current main `9288e169a90e93a517de396d5e7c204f285780d8`). The latest successful production deployment recorded in this tracker remains run [#50510440846](https://github.com/guiltythreee/Limitless/actions/runs/50510440846) on deployed commit `3c58e3137c0bf26ed99c07bf33f9f775ec856f60`, Worker version `a901d121-f2ff-47ec-8d93-524926b506bd`; newer production deployment state was not independently verified in this checkpoint. Main deployment attempt [#50601186451](https://github.com/guiltythreee/Limitless/actions/runs/50601186451) failed at the stale Metallurgy export freshness gate before deployment.
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)


## Cloudflare/static-export release checkpoint — 20 December 2026

**Current main:** `875ac62b119fae54bc01ad95f39b3f3a04ea8267`. No production deployment or Cloudflare account-setting change has occurred during this checkpoint.

- **RSC pre-decode guard:** [PR #895](https://github.com/guiltythreee/Limitless/pull/895), head `671124fc59ca8a5c6a2af626b073366fe6ebfe37`, 7 ahead / 0 behind. Main #906's MT200 solution-extraction correction was integrated without overlapping the 15 RSC prototype paths. Previous head `18f8c29` is preserved at `backup/pr-895-before-main-906-sync-20261220`; its 15 exact-head workflows passed. Fresh checks on `671124f` are running/queued. This is local two-Worker mismatch recovery only, not a production version-affinity or global-propagation solution.
- **Metallurgy export:** [PR #897](https://github.com/guiltythreee/Limitless/pull/897), current head `f64d01f3560b8da965378e73853b96c824116ba1`, 1 ahead / 0 behind. Its `metallurgy/.source-commit` marker now equals `875ac62`. Current-main source build/publisher [#50605808737](https://github.com/guiltythreee/Limitless/actions/runs/50605808737) passed; exact-head five-module stage [#50606050810](https://github.com/guiltythreee/Limitless/actions/runs/50606050810) and current evidence checks remain pending. Merging it triggers production deployment.
- **Bookkeys deployment hold:** [PR #907](https://github.com/guiltythreee/Limitless/pull/907), current head `22a26cc1a7891bb6621f2c41b1f57f79200c4099`, 6 ahead / 0 behind. It removes the unfinished Bookkeys production build/copy and Bookkeys-specific production smoke steps while retaining Maths Trainer's dependency installation and browser checks. Existing `tools/typing/bookkeys-app/` output is preserved. Exact-head checks are pending. Its own workflow-only merge is excluded from the production deploy trigger.
- **Cloudflare rollout:** [issue #890](https://github.com/guiltythreee/Limitless/issues/890) remains open. Version URLs use production resources and expire when their Worker version is deleted under retention; Cloudflare's version routing can still send separate HTML and asset requests to different versions during propagation. The read-only account settings check (`subdomain.enabled`, `subdomain.previews_enabled`, `subdomain.preview_url_suffix`) has not yet been performed. Do not enable Version URLs or change production configuration as part of the prototype.
- **Release order:** complete PR #907 checks first; then complete PR #897 exact-head staging and independent review before any authorized production deployment. Keep PR #895 separate: it changes Worker behavior and also requires independent review plus the issue #890 production rollout gate.

### Next actions

1. Finish exact-head CI for PRs #895 and #907; do not count historical-head results as current validation.
2. Merge PR #907 only after its deterministic checks pass; it must not trigger production deployment.
3. Finish PR #897 exact-head staging and review; only deploy after explicit release authorization and post-deploy route verification.
4. Complete the read-only Cloudflare account settings check for issue #890; keep production Version URL settings unchanged until the design is accepted.

## Studies capability declaration parity — recovery checkpoint (19 December 2026)

- **Recovery PR:** [#896](https://github.com/guiltythreee/Limitless/pull/896), branch `fix/declaration-only-capability-parity-20261219`, head `859dc423d80a4e50ad93947c58b74ea9fcb9ef06`, based on main `568fad057340d0eb5979f26fd39d48363133f047`.
- Recovered the still-valid declaration-only correction from stale PR #867 without importing its divergent registry/test changes. The generator no longer infers runtime availability from a Metallurgy-only shared-engine allowlist; undeclared capabilities are marked unassessed.
- The existing Content Processing Engine workflow now syntax-checks the generator and runs `node scripts/generate-parity-matrix.mjs --check`. The generated parity report is refreshed from the recovered generator.
- **Reuse decision:** Borrow the existing canonical registration → generated catalogue → parity pipeline. No new registry, dependency, test runner or workflow.
- **Important contract distinction:** current `descriptor.capabilities` is required and validated as an array. Per-content-item `capabilities` remains optional metadata; the stale #867 negative fixture removed that item-level property and therefore did not test the descriptor-level contract. No registry validator change was transplanted.
- **Validation:** exact-head workflows are queued, not yet passed. No independent review is recorded. Do not merge until exact-head CI passes and independent verification is recorded. No production deployment is involved.

> This is the cross-project entry point for every new development session. It is a live register, not a substitute for project-specific handoffs. Every status must be tied to a date, commit, PR or workflow. Revalidate it before acting.

## Static export release safety — current checkpoint (19 December 2026)

**Current main:** `1bf9c574782f48b4eb9f0731a8d1100702b43a63`. **Latest production deployment:** run [#50510440846](https://github.com/guiltythreee/Limitless/actions/runs/50510440846) deployed commit `3c58e3137c0bf26ed99c07bf33f9f775ec856f60`; Worker version `a901d121-f2ff-47ec-8d93-524926b506bd`. The later #888 merge adds regression tests only; it was not a production deployment.

- **Core static-export safety merged:** PR [#869](https://github.com/guiltythreee/Limitless/pull/869) adds deterministic build IDs, exact publisher/deploy freshness checks, static asset closure, symlink rejection, repeat-build reproducibility, isolated five-module staging and a Wrangler dry-run. PR [#872](https://github.com/guiltythreee/Limitless/pull/872) adds retention of previous hashed assets. PR [#881](https://github.com/guiltythreee/Limitless/pull/881) separates per-PR validation concurrency from the serialized production deployment queue.
- **Recovery and export work:** PR [#861](https://github.com/guiltythreee/Limitless/pull/861) restored Lectern storage recovery. PR [#871](https://github.com/guiltythreee/Limitless/pull/871) restored five missing Probability legacy assets; its production deployment checks passed. The five generated exports were refreshed by [#875 Statistics](https://github.com/guiltythreee/Limitless/pull/875), [#876 Probability](https://github.com/guiltythreee/Limitless/pull/876), [#877 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/877), [#878 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/878), and [#879 Metallurgy](https://github.com/guiltythreee/Limitless/pull/879).
- **Two-phase regression coverage merged:** PR [#888](https://github.com/guiltythreee/Limitless/pull/888) merged as `1bf9c574782f48b4eb9f0731a8d1100702b43a63`. Its asset-closure suite now has 14 passing tests, including previous → bridge → next compatibility, rollback to bridge, and rejection of rollback past the bridge. This is synthetic/local compatibility coverage, not an implementation or proof of global Cloudflare propagation.
- **Latest isolated stage evidence:** PR [#889](https://github.com/guiltythreee/Limitless/pull/889) passed on synchronized exact head `0253a2d44d9d44d6eb5f24ea21be5a8dd7debc60`: all five module builds, homepage checks, isolated staging, Open Source tooling, Site Navigation and PR-only Cloudflare validation. Stage run [#50513172394](https://github.com/guiltythreee/Limitless/actions/runs/50513172394) verified 10 routes, 62 HTML pages, 386 asset references, 21 root assets and 8 excluded roots; one optional asset reference remains explicitly allowlisted. Its Wrangler `4.175.0` dry-run completed without deployment. Homepage guard fixtures passed 5/5; publisher contract tests passed 18/18; asset-closure tests passed 14/14. Agent PR evidence [#50513546837](https://github.com/guiltythreee/Limitless/actions/runs/50513546837) passed.
- **PR #889 boundary:** #889 adds rendered-homepage 404 rejection across the five module exporters, isolated stage and production smoke, plus exact-branch/base publisher PR-race recovery and fail-closed behavior. It remains open and mergeable. No independent human review is recorded; because it changes production publisher/deployment workflows, it remains held for human review. Its PR-only Cloudflare validation passed with the production deployment job skipped. No deployment was initiated by #889.
- **Two-phase production rollout remains unresolved:** the local comparator/test proves asset-tree compatibility only. Cloudflare version selection is per request; separate HTML and asset requests can reach different versions during propagation. On `workers.dev`, the documented Transform Rule mechanism for Version Affinity/Overrides is not available. Issue [#890](https://github.com/guiltythreee/Limitless/issues/890) tracks verification of Version URLs, a Worker/service-binding proxy, browser CORS/chunk behavior, version retention and actual rollout/rollback semantics. Do not use a fixed sleep or one-location probe as proof of global convergence.
- **Preservation:** broad PR [#784](https://github.com/guiltythreee/Limitless/pull/784) remains open and was not merged wholesale; #889 is the narrow publisher/homepage extraction. No broad generated-output or unrelated changes were pulled into #889.

### Next work

1. Complete independent human review of [PR #889](https://github.com/guiltythreee/Limitless/pull/889); merge only after approval and exact-head checks remain green.
2. Investigate and validate the actual `workers.dev` version-pinning/bridge design under [issue #890](https://github.com/guiltythreee/Limitless/issues/890). Keep production phase two blocked until browser-level forward/rollback compatibility is demonstrated.
3. Reconcile the remaining optional asset allowlist entry and the historical PDF.js asset audit with current production output; do not broaden the allowlist.

## Data durability and offline sections — project to-do (17 December 2026)

**Tracking issue:** [#697 — Data durability, safe major updates, and downloadable offline sections](https://github.com/guiltythreee/Limitless/issues/697).  
**Audit began:** `031577c4c8c6ec0c1399a364416e80a8ab606668`. **Current integration base:** `4605de4d359b6a78956ac14ae0efb1033ae254fa` (17 December 2026). **Status:** Phase 0 remains open; PRs #713, #740, #747 and #749 have merged. The Math Trainer dependency-closure audit is in progress; full section inventory and offline package lifecycle remain outstanding.

### Goal
Protect every existing user-data surface through major application/course updates and let users explicitly download selected sections for reliable offline use, with truthful per-feature capability labels.

### Existing architecture to preserve
- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` owns the allowlist of localStorage keys mirrored by `supabase/cloud-sync.js`; unknown keys remain local-only.
- Supabase sync is local-first, account-scoped and has a per-account outbox/tombstone model. It does not cover IndexedDB-only data.
- Bookkeys source files/artwork remain in its `bookkeys-lib` IndexedDB database and are not synced across devices; preserve its current backup/import contract.
- Math Trainer PR #658 added serialization/import contract tests; PR #740 now surfaces storage failures and passed its exact-head browser suite. PR #753 adds a static runtime dependency-closure test; exact-head CI is pending. Actual offline first-load and browser export/import round-trips remain separate acceptance items.
- Full recursive current-main inspection covers 1,601 tracked files and finds no service-worker, Workbox, Cache Storage or web-manifest implementation; no navigator.serviceWorker/caches.open registration exists. Math Trainer has the first documented dependency closure; no offline package is available yet.

### Phase 0 audit findings — 17 December 2026

- **Confirmed privacy-boundary violation:** `supabase/cloud-sync.js` explicitly synced the Bookkeys `bookkeys:*` namespace (including book positions, chapter maps, drafts, shelves, game state and settings), `bookkeys-lsr1-*` reward fingerprints, and Lectern `limitless.bookTracker.*` / `limitless.lectern.*` records. This contradicted the owner requirement for Bookkeys to remain local and Lectern's own documented no-Supabase boundary.
- **Remediation merged:** PR [#713](https://github.com/guiltythreee/Limitless/pull/713) removes those keys and prefixes from the sync allowlist, rejects future Bookkeys/Lectern namespace writes, leaves all existing Supabase rows untouched, and adds a server-side trigger to block older clients from re-uploading them. No Supabase cleanup or deletion is required. Production application of the SQL trigger is not verified; applying `supabase/schema.sql` is still needed to activate this future-write safeguard.
- **Legacy preservation:** previous releases may have placed Bookkeys/Lectern records in local guest snapshots or sync outboxes. The adapter restores those guest records to local storage, preserves them in the local guest snapshot, and filters them out of cloud outboxes. It does not delete local Bookkeys/Lectern state or legacy Supabase rows.
- **Book file boundary:** original PDF/EPUB blobs and artwork remain in Bookkeys IndexedDB `bookkeys-lib` (`meta`/`files`). The existing user-controlled Bookkeys JSON backup excludes those IndexedDB blobs; it is a local download, not a server upload. Do not add these blobs to generic cloud backup or offline caches.
- **Offline architecture search:** the recursive current-main tree contains 1,601 paths and no service-worker, Workbox, Cache Storage or web-manifest implementation path. Math Trainer is the first pilot candidate: all local scripts, transitive modules, styles and theme images have been inventoried; the only remote script is the optional Supabase SDK. The static dependency-closure test and deferred SDK change are pending exact-head CI; there is still no offline download package or airplane-mode reload test.
- **CI coverage verified:** `supabase/cloud-sync.test.mjs` is already invoked by `logical-reasoning-source`'s `npm run test:rewards`; the existing Build Logical Reasoning workflow includes `supabase/**` in its PR path filter. Reuse that workflow rather than introducing a duplicate CI job.
- **Browser-storage durability gap:** no `navigator.storage.persist()`, `navigator.storage.estimate()` or explicit quota-handling call was found. Bookkeys and Lectern are local-only, but browser-managed storage can still be evicted or removed by the user. Phase 1 must request persistent storage where supported, surface denial/quota failures, and preserve a local export/recovery path; this cannot protect against deliberate site-data clearing or device loss.
- **Math Trainer silent-save failure — fixed:** PR [#740](https://github.com/guiltythreee/Limitless/pull/740) adds an accessible persistent warning, retryable in-memory writes and write-blocking after failed reads; exact-head Node regression and 2/2 Playwright browser tests passed.
- **Book file recovery boundary:** Bookkeys' JSON backup covers localStorage records but not original PDF/EPUB Blob files in IndexedDB; Lectern's backup covers outlines/annotations/fingerprints and optional annotation attachments, not its source PDF. This is intentional: uploaded books remain on the user's device and are never uploaded to Limitless. Users must retain the original files for re-import after browser data loss.
- **CP local recovery — fixed:** PR [#747](https://github.com/guiltythreee/Limitless/pull/747) extends the existing Competition backup v4 to include CP Learning Centre (`limitless.cp.learning-centre.v1`) and Road to Red (`limitless.codeforces-red.training.v1`). Validation, rollback, legacy-import preservation and reset isolation passed. Both records remain local-only and are not added to cloud sync.
- **Documentation drift corrected:** the Supabase integration plan, Supabase README, Bookkeys migration README/status and shared Bookkeys/Lectern handoff now state the local-only boundary instead of describing Bookkeys progress sync.
- **Still open:** complete the storage-owner/migration inventory; inspect every IndexedDB/localStorage quota and transaction failure path; request persistent storage and estimate quota where supported; map every section's runtime dependency closure; implement and test the first offline package lifecycle; and apply/verify the Supabase write-prevention trigger. Phase 0 is not complete.

- **Math Trainer dependency closure (audit, not offline-ready):** PR [#753](https://github.com/guiltythreee/Limitless/pull/753) records the local page/scripts/styles/transitive modules/theme images and adds a static dependency-closure test. Supabase sign-in and cloud sync remain online-only; static caches must exclude local progress, rewards, auth state and user uploads. The remote SDK is deferred so it cannot block core HTML parsing. Exact-head CI is pending.
- **Statistics release gate:** PR #749 made Next.js build IDs deterministic from source/shared/build-contract tree hashes. The exact-head build ran twice and produced byte-identical output. The validated publisher created [PR #754](https://github.com/guiltythreee/Limitless/pull/754), with the source marker matching `4605de4`; its exact-head Content Engine check is still running. Keep closed PR #748 closed.


### Storage write-failure audit — first pass

- **Fixed:** Math Trainer storage read/write failures now produce an accessible warning and retry path (PR #740 merged).
- **Confirmed gaps:** Probability, Linear Algebra and Logical Reasoning store modules catch localStorage failures and return false from persist(); mutation commits return the result, but startup/migration/hydration writes ignore it and UI handling of failed commits still needs tracing.
- **Confirmed gaps:** Metallurgy course-progress stores, CP Learning Centre, Road to Red, Codeforces problem/contest state and several note/snapshot writes swallow localStorage failures.
- **Better existing pattern:** Competition verifies the persisted JSON by reading it back and displays a save failure in its storage note; its load path attempts a local recovery copy.
- **IndexedDB owners:** Lectern's request/transaction wrappers and Bookkeys' typed database wrapper reject request and transaction errors; the UI caller paths still need verification.
- **Next shared safeguard:** use the native StorageManager APIs for best-effort persistence requests and quota estimates, plus a common failure-reporting contract wired into each owning module. Do not add a second data store or assume quota estimates guarantee a later write.

### Phases
1. [ ] **Phase 0 — inventory and threat/data-loss model:** enumerate every storage owner, schema/version, migration path, backup/import path, account boundary, offline queue, section asset graph and existing test. Record Take/Borrow/Build and release risks.
2. [ ] **Phase 1 — preservation contract:** additive/idempotent versioned migrations, pre-migration recovery snapshots, integrity checks, atomic commit where possible, no-downgrade/unknown-key preservation, and CI release gate.
3. [ ] **Phase 2 — full backup/restore:** user-controlled export and validated restore for supported local and cloud-backed data, checksums/metadata/omissions, actual browser download/upload round-trip and rollback.
4. [ ] **Phase 3 — offline foundation:** section manifests, explicit downloads, progress/pause/cancel/remove/update, integrity, atomic replacement, quota/eviction handling and strict exclusion of auth/private/user-upload data.
5. [ ] **Phase 4 — one offline pilot:** airplane-mode first use, supported lessons/exercises, local progress, reconnect sync, interruption recovery and update rollback.
6. [ ] **Phase 5 — measured rollout:** expand only after per-section capability, size, accessibility, mobile/browser and production acceptance.

### Non-negotiable boundaries
- Preserve existing localStorage/IndexedDB keys, Bookkeys file bytes, annotations, reading positions, attempts, progress, rewards, account state, Supabase records, outbox/tombstones and stable IDs.
- Do not replace Supabase, module-owned stores, Bookkeys IndexedDB or course progress engines.
- Do not upload private books/files or cache auth/private responses in shared offline caches.
- Do not silently reset, downgrade or partially migrate data. Keep a recoverable old state until a new state is verified.
- Do not promise that external embeds, remote APIs or AI features work offline unless all dependencies are bundled and tested.
- No new datastore, migration framework or PWA framework until Phase 0 reuse research proves it necessary.

**Reuse decision (initial): Borrow existing storage registry, Supabase outbox semantics, Bookkeys backup/IndexedDB, Math Trainer import contract and current CI/browser runners; pending full Phase 0 verification.**  
**Next action:** finish exact-head CI for PR #753 and the Statistics export PR #754; then complete the remaining owner/dependency inventory and implement the shared storage-health/recovery contract. No user data was changed by this work.


## Current baseline — 17 December 2026

- **Main:** `4605de4d359b6a78956ac14ae0efb1033ae254fa` (17 December 2026).
- **Curriculum quality contract:** PR [#570](https://github.com/guiltythreee/Limitless/pull/570) merged as `6bcfa0bc3e2c7b7db9f894a66ddfa65d6915d6c0`; deterministic profile/catalog validation is in the Content Engine CI path. Five profiles remain drafts; the final report recorded 5 profiles, 0 hard errors, 73 review findings, 4 needs-review profiles, 1 not-ready workspace, 0 certified profiles and 6 unprofiled registrations.
- **Probability evidence pilot:** PR [#580](https://github.com/guiltythreee/Limitless/pull/580) merged as `4313b69cd1f01080754e1a60c229293c60820096`. Its exact-head Probability validator/evidence fixtures, TypeScript, production build/static export, Content Engine, shared engine, navigation, tooling/security and Agent evidence checks passed. Independent subject review, Core cold-solving, answer-key verification and accessibility review remain outstanding.
- **Logical Reasoning source README:** PR [#558](https://github.com/guiltythreee/Limitless/pull/558) merged as `5957ba1170f780864dbdcef1ec311db50764b793`; this was a one-file source-documentation correction, with Logical Reasoning build and latest Agent evidence passing.
- **Production publication:** Cloudflare deployment [#50087092848](https://github.com/guiltythreee/Limitless/actions/runs/50087092848) succeeded on main `6fee5b572d492a3ff1836b52866f171c3b227e3a`. Phase 5 deployment [#50089949073](https://github.com/guiltythreee/Limitless/actions/runs/50089949073) succeeded on `0c36a15a1dab60ab53b6761babd6429eb216c392`. After the dependency/toolchain refresh, deployment [#50092894202](https://github.com/guiltythreee/Limitless/actions/runs/50092894202) correctly stopped at the stale-export guard. The five publishers regenerated Probability, Linear Algebra, Statistics, Logical Reasoning and Metallurgy through PRs [#662](https://github.com/guiltythreee/Limitless/pull/662)–[#666](https://github.com/guiltythreee/Limitless/pull/666); all five `.source-commit` markers now point to source commit `300c0ccd1db2dc98dbbb499603aa6c3838ddb684`. Cloudflare deployment [#50093685852](https://github.com/guiltythreee/Limitless/actions/runs/50093685852) then succeeded on main `1b9981849ea91b94620ddea85bc1d048ab300339`; the export freshness gate and all 20 deployment steps passed, including Worker/static assets, Bookkeys iframe and production search. The dedicated HTTP GET/learner browser check for Maths Trainer remains Phase 6.
- **Open work:** 11 issues and 8 PRs remain. Other active PRs include #574 adaptive Maths Trainer evidence foundation, #553 Content Engine PR-delta report, #551 shared sound feedback and #549 Lean/Mathlib rank-nullity pilot. Keep them separate; do not imply they are part of the curriculum pilot.

## Highest-priority working rules

1. **Experience-first product delivery:** build the actual user outcome, not a page describing the architecture, curriculum plan, design rationale, or intended capabilities. See [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md). Internal plans remain internal unless the user explicitly requests them.
2. **Ecosystem-first engineering:** inspect existing code, related repositories, upstream open-source projects, UI references, PRs and branches before rebuilding. Salvage valuable unfinished work against current `main`.
3. **Preservation and validation:** protect working checkpoints and user data, coordinate overlapping work, test the real user journey, and verify Cloudflare production where relevant.
4. **Curriculum completeness:** apply [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md) to all course, lesson, illustration, example, question-bank and assessment work. PRs must demonstrate the use of applicable frameworks and canonical references through traceable teaching/practice/mastery evidence, deterministic checks and independent subject-matter/cold-solvability review. Standard material must be covered within the declared scope, and the intended core skill path must be independently solvable.

Every AI agent must read root `AGENTS.md` and its provider-specific entry point before working. PRs must evidence the delivered user outcome and validation; a documentation or backend-only change must state why direct UI validation does not apply.

## Current operating baseline

- Default branch: `main`.
- **Hard service constraint:** the repository owner has no GitHub Copilot subscription/access. Copilot CLI, Copilot Actions inference, Copilot tokens/secrets and `copilot-requests` permissions must never be introduced as dependencies. Deterministic exact-head validation remains automated; subjective decisions remain eligible for human review. Any other paid-service dependency requires owner approval.
- **Open PRs observed (2026-12-17, refreshed during PR automation work):** 31. The current queue includes PR #725 (automatic PR queue policy); use the live [open PR list](https://github.com/guiltythreee/Limitless/pulls) for exact titles and status. [#567](https://github.com/guiltythreee/Limitless/pull/567) Probability evidence gate; [#568](https://github.com/guiltythreee/Limitless/pull/568) Node 24 action maintenance; [#550](https://github.com/guiltythreee/Limitless/pull/550) curriculum quality parameters/audit; [#553](https://github.com/guiltythreee/Limitless/pull/553) Content Engine PR delta reporting; [#558](https://github.com/guiltythreee/Limitless/pull/558) Logical Reasoning README correction; [#551](https://github.com/guiltythreee/Limitless/pull/551) answer/typing sound feedback; and [#549](https://github.com/guiltythreee/Limitless/pull/549) Lean 4 rank-nullity pilot. Recheck exact head/base and CI before any merge. #567 is one commit behind current main; the other branches are also based on older main snapshots.
- **Merged PRs:** the earlier merges listed here remain merged; subsequent completed work includes [#547](https://github.com/guiltythreee/Limitless/pull/547) (`3b0c33c03001fbb759c0878cc8f3d746cca109c1`), [#556](https://github.com/guiltythreee/Limitless/pull/556) (`42760480cc11e6f785573370f5d59abb78b68353`), [#564](https://github.com/guiltythreee/Limitless/pull/564) (`ef51cdd7f0d24a19743abdc00b1fda85baddceb4`), [#566](https://github.com/guiltythreee/Limitless/pull/566) (`f675c55aa1aa676e7551cc992675f262677dd002`), [#552](https://github.com/guiltythreee/Limitless/pull/552) (`711bc1e5f262ed00c78d9a0b537423a86d3a65dc`), [#554](https://github.com/guiltythreee/Limitless/pull/554) (`b67ac6887c7a61a856d1b4f1307b7cfa23cbe926`), [#555](https://github.com/guiltythreee/Limitless/pull/555) (`ce84efc56c1a99e99ef0f98025be815c4e72609e`) and [#560](https://github.com/guiltythreee/Limitless/pull/560) (`3e9d2e3c5d6a9474176c253ff4430eecf12b9cbe`).
- **Main baseline observed:** `275a86e9abd1703a9ada4e52358bc222161a1436` (2026-12-17; PR #560 was automatically merged after its exact-head Maths Trainer regression and Agent evidence checks passed).
- **Cloudflare production status:** latest completed production verification [#50041289606](https://github.com/guiltythreee/Limitless/actions/runs/50041289606) succeeded on application commit `f675c55aa1aa676e7551cc992675f262677dd002`. The Worker/static assets and production verification passed. Main subsequently advanced through #552 (branch-inventory JSON) and #560 (Maths Trainer test-only file); neither changes deployed application/runtime assets. The later #564 dispatcher change is workflow-only.

- **PR automation state:** The trusted-main controller `.github/workflows/verified-pr-auto-merge.yml` remains the only merge authority; `LIMITLESS_AUTOMERGE_TOKEN` is configured. PR #564 remains the low-privilege event dispatcher. PR #725 updates the policy so low-risk owner-authored PRs no longer need a per-PR opt-in marker; scoped Dependabot updates use the existing dependency-only validator plus OSV and Open-source Tooling checks; all open PRs targeting `main` receive an explicit status/reason in the controller job summary. Drafts, forks, non-Dependabot third parties, manual hold labels, high-risk paths, protected documents and unmapped paths remain fail-closed. UI/visual changes report `VALIDATION_MISSING` until a verified exact-head browser regression validator is mapped. PR #543 and PRs #566/#560 remain historical end-to-end proof for the prior stricter policy; the new default policy's runtime behaviour is not yet proven until PR #725 merges and a main-branch controller run completes.
- **Export/deployment blocker:** Resolved. The five publishers ran successfully on source commit `5f9142b30bade06c986fafdf9d6cf846f21515a9`; generated-export PRs [#493](https://github.com/guiltythreee/Limitless/pull/493) (Statistics), [#494](https://github.com/guiltythreee/Limitless/pull/494) (Logical Reasoning), [#495](https://github.com/guiltythreee/Limitless/pull/495) (Probability), [#496](https://github.com/guiltythreee/Limitless/pull/496) (Linear Algebra) and [#497](https://github.com/guiltythreee/Limitless/pull/497) (Metallurgy) all merged. Cloudflare run #49489613400 passed the five-export freshness gate and completed production deployment/verification.
- **Metallurgy PR status:** source PR [#469](https://github.com/guiltythreee/Limitless/pull/469), generated-export PR [#473](https://github.com/guiltythreee/Limitless/pull/473), documentation handoff PR [#476](https://github.com/guiltythreee/Limitless/pull/476), and refreshed export PR [#497](https://github.com/guiltythreee/Limitless/pull/497) are merged. Duplicate generated bot PR #472 is closed unmerged. The refreshed Metallurgy export, including Study Path, was redeployed and included in Cloudflare run #49489613400.
- **Static export pipeline:** publication through #473 and the refreshed five-export set (#493–#497) is complete. All five `*.source-commit` markers point to `5f9142b30bade06c986fafdf9d6cf846f21515a9`. Cloudflare run #49489613400 passed export freshness, deployment, Bookkeys iframe and production search checks. Quant Trading/Mathematics contextual links are included in the deployed mainline; direct user-facing visual click-through remains unverified.
- PRs #364, #366, #368, #370, #375, #377, #378, #380, #381, #383, #384, #385, #386, #387, #388, #390, #392, #393, #395, #396, #397, #398, #400, #401, #404, #406, #407, #408, #410, #411, #412, #425, #426, #435, #436, #444, #445, #446, #447, #448, #449, #451, #452, #454, #455, #456, #457, #458, #459, #460, #461, #462, #463, #464, #465, #466, #467, #468, #469, #470, #473, #474, #475, #476, #478, #479, #484, #485, #487, #489, #490, #491, #493, #494, #495, #496, #497 and #498 are merged. PRs #477, #482 and #486 are closed unmerged; #482 was superseded by #490 and #486 by #499. PR #499 has since merged.
- PR #411 exact-head checks passed: Agent PR evidence, Build Probability cloud-sync regression, Build Logical Reasoning and backlog intake. Cloudflare run #49342719067 attempt 2 passed on its merge commit.
- Root instructions: [`AGENTS.md`](../AGENTS.md).
- Product acceptance criteria: [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md).
- Full process: [Engineering operating system](ENGINEERING_OPERATING_SYSTEM.md).

## Verified PR auto-merge — 2026-12-15

- **Canonical controller:** `.github/workflows/verified-pr-auto-merge.yml`; policy and operator instructions: `docs/PR_AUTOMATION.md`; pure classifier/tests: `.github/scripts/pr-automerge-policy.cjs` and `.github/scripts/pr-automerge-policy.test.cjs`.
- The controller evaluates open PRs on completed check suites and every 10 minutes. It considers same-repository, non-draft owner-authored PRs under the mapped source/test policy and Dependabot PRs under the scoped dependency-only policy. It requires current base, no latest change-requested review, no conflicts, successful exact-head checks (including `Agent PR evidence`), successful legacy statuses and a final exact-head SHA guard. Stale eligible branches are refreshed through GitHub's non-force update and rechecked. Every open PR targeting `main` is reported with an explicit status and reason.
- **Automatic merge is default for validated low-risk changes.** No per-PR opt-in marker is required. Owner-authored changes must be documentation-only (excluding protected operating documents) or have an exact mapped validator. Dependabot must pass the existing dependency-only scope validator and exact-head Open-source Tooling/OSV checks plus any applicable module build. UI/visual changes report `VALIDATION_MISSING` until a verified exact-head browser regression validator is mapped. Generated HTML exports, `.github/**`, `shared/**`, infrastructure, auth/security, database/migrations, learner-state/storage/progress, protected policy documents and unmapped source paths remain fail-closed. All latest checks must pass; deliberate skips alone are allowed.
- **Token configuration:** repository secret `LIMITLESS_AUTOMERGE_TOKEN` is configured. Fine-grained PAT permissions are Contents read/write, Pull requests read/write and Commit statuses read; no PAT Checks permission is needed because the controller reads checks using the built-in Actions token with `checks: read`. PR #491 also scopes the PR-head policy-test job to `pull_request` events and `contents: read`; only the main-only merge job has write permissions.
- **Runtime evidence:** PR #485 was token-backed auto-merged at its exact checked head by run [#49484065070](https://github.com/guiltythreee/Limitless/actions/runs/49484065070), before the stricter path classifier was added. The first main run after the classifier exposed a shell-quoting defect and failed closed without merging anything; PR #489 corrected it. The current post-hardening main run [#49486124524](https://github.com/guiltythreee/Limitless/actions/runs/49486124524) completed successfully: trusted policy tests passed, the merge controller ran without errors, and it correctly left #490 and #486 untouched because neither had the opt-in marker. A positive auto-merge under the stricter opt-in/path-mapped policy has not yet been observed.
- PR #484 fixed the PAT permission mismatch by routing only check-rollup reads through the built-in Actions token. PR #487 added the path-risk policy and eight Node tests; PR #489 corrected shell quoting; PR #491 applied read-only permissions to PR-head policy testing. Policy tests passed 8/8 on exact PR heads and on the main controller run.
- The connected GitHub integration cannot read/write branch protection (403). This automation does not claim branch protection was configured; issue [#413](https://github.com/guiltythreee/Limitless/issues/413) remains open for administrator setup/verification.
- **Historical manual queue at this checkpoint:** PRs [#499](https://github.com/guiltythreee/Limitless/pull/499), [#501](https://github.com/guiltythreee/Limitless/pull/501) and [#509](https://github.com/guiltythreee/Limitless/pull/509) were then open. #501 and #499 have since merged; #509 closed unmerged after its Quant work was consolidated into #516. Use the current queue above for live state.
- **Production state:** the latest successful Cloudflare production deployment is [run #49537557032](https://github.com/guiltythreee/Limitless/actions/runs/49537557032) on application commit `1ff644c483bd86325b69056b01a65549e404d407`. Current main `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2` includes documentation-only tracker PR #524. PR #501 merged but did not request a production deployment; none of the current open PRs is represented as deployed.


## Agent policy and automatic merge workflow

- **Mandatory reuse skill:** `.agents/skills/reuse-before-build/` vendors the MIT-licensed Reuse Before Build Agent Skill, including its external-candidate and checkpoint references. The upstream files are preserved with their license and exact blob provenance in `UPSTREAM.md`.
- Every substantial implementation, architecture, integration, test-expansion or project-resumption task must load the skill and record a `Take`, `Borrow`, `Build`, `Blocked` or `Needs human approval` decision before implementation. Local code/platform/dependencies are searched before external repositories; external search is only required for a material gap. Small bounded edits are exempt.
- The PR template and Agent PR evidence workflow require an explicit reuse/architecture decision and evidence. PR #411 passed the exact check [run #49342076262](https://github.com/guiltythreee/Limitless/actions/runs/49342076262); this proves the workflow executes and the PR evidence passed.
- PR #470 introduced the exact-head controller; #474 connected the scoped token; #484/#487/#489/#491 hardened checks, path classification, opt-in, shell quoting and permissions. The positive strict-policy runtime proof is now [PR #543](https://github.com/guiltythreee/Limitless/pull/543): controller [#50001613530](https://github.com/guiltythreee/Limitless/actions/runs/50001613530) passed 8/8 classifier tests and merged the exact checked documentation-only head after [Agent PR evidence run #50001590741](https://github.com/guiltythreee/Limitless/actions/runs/50001590741) passed.
- **Main branch protection:** the owner confirmed in GitHub Settings on 2026-12-17 that pull requests are required and the exact **Agent PR evidence** check is required on `main` (with branches required to be up to date). Issue [#413](https://github.com/guiltythreee/Limitless/issues/413) was closed on that owner confirmation. The connected API still returns 403 for independent protection readback, so record the configuration as owner-confirmed rather than API-verified.
- The evidence workflow validates PR-description structure, not the truth of research or implementation quality; reviewers must still verify the cited code and actual user outcome.
- Agents retain repository auto-merge capability; do not require human approvals or create bypass-dependent process assumptions.

## 2026-12-15 active architecture work

- [PR #454](https://github.com/guiltythreee/Limitless/pull/454) merged as `405d365faf6b423980dee32bbb9110491b110e40`, completing issue #415. The canonical academic taxonomy now owns academic descriptions and search categories; its generated projection contains stable node IDs, parent/child relationships, route ancestry and breadcrumb metadata; the existing content engine consumes taxonomy-derived academic category rules.
- The five shared-taxonomy-triggered exports #493–#497 were refreshed from main `5f9142b` and merged. Their consolidated release passed in Cloudflare run #49489613400 on `3fc9efc`. The Metallurgy Study Path source/export (#469/#473) remains deployed; details and native course/progress boundaries are in `docs/METALLURGY_STUDY_PATH_HANDOFF_2026-12-15.md`.
- Quant Trading contextual Mathematics links merged in [PR #475](https://github.com/guiltythreee/Limitless/pull/475) as `9602c6d` and are now included in deployed mainline `3fc9efc`; the site/navigation and production search checks passed in Cloudflare run #49489613400. Direct browser click-through of those contextual links remains unverified.
- The first-base PR #450 is superseded and closed unmerged. No second taxonomy or navigation registry was introduced.
- Historical audit context: issue #415 is closed Done; the cross-section curriculum integrity audit [#417](https://github.com/guiltythreee/Limitless/issues/417) closed Completed via PR #490. Issue [#416](https://github.com/guiltythreee/Limitless/issues/416) subsequently established the stable cross-discipline content-reference contract, now exercised by PR #516. Treat the original #490 report's `not-established` result as historical, not current.
- PR #490 added `shared/studies/curriculum-integrity.mjs` and fixture tests to the existing registration/content-engine pipeline. Its historical report covered 10 sections, 294 registry/search documents, 48 Quant Trading topics and 168 curated resource links; result: zero hard errors, 37 advisories and zero exact duplicate candidates. It distinguished readiness states and used static source/synthetic fixtures only. The stable cross-discipline content-reference contract was established later by #416 and is now being applied by #516. No learner progress or user records were read or changed.
- The export automation blocker is resolved: publisher runs on main `5f9142b` created and validated five generated-export PRs (#493–#497); all five source markers match that build, and Cloudflare run #49489613400 passed the final freshness/deployment gate.
- No course content, progress schema, browser storage, Supabase rows or learner records were changed by #454 or the export refreshes. See [Academic taxonomy handoff](ACADEMIC_TAXONOMY_HANDOFF.md).
## Current mainline and next actions — 2026-12-16

- Current `main` is `672651d432343b3cb4d468446cdcb728c54b4b35` (merged tracker/deployment reconciliation PR #532 after the successful application deployment on `9cba58f5`). The owner visually reviewed the four feature previews and reported no UX issues; sign-off is recorded in the PR discussions for #516, #517, #522 and #523. This clears visual review only. Keyboard-only, 200% zoom, contrast and screen-reader behaviour remain separate checks; #516 also requires authenticated guest/account transition and sync review.
- **Production restored:** Cloudflare deployment [#49796850899](https://github.com/guiltythreee/Limitless/actions/runs/49796850899) passed on the current main commit. The five-export freshness gate, Bookkeys build, content registry and route validation, Studies/navigation interoperability, search compatibility, Wrangler deploy, production Bookkeys route/assets check, Bookkeys iframe smoke and production search-index verification all succeeded. This deployment supersedes the earlier freshness failures #49792203516 (Logical Reasoning export) and #49795094776 (Probability export after source merge). No remaining export freshness blocker is known at this checkpoint.
- **Probability publication:** Probability source lesson PR #523 and generated static-export PR #530 are both merged. The export marker points to the merged source commit `7636efad`; the Cloudflare deployment above verified all five published exports as fresh. Do not rerun the publisher or edit generated output unless a later source change makes the export stale.
- **Outstanding feature work:** #516 and #517 remain Draft. Against current main they are respectively 6 ahead / 14 behind and 14 ahead / 14 behind from merge base `cc76b25a`. #516 overlaps the P6 contract workflow and shared Studies/content registrations changed by mainline merges; #517 overlaps the Cloudflare deploy and Open-source tooling workflows. Preserve their validated code and backup branches, inspect/reconcile each overlap deliberately, and rerun full exact-head checks before marking either ready for review. Do not merge until the remaining manual accessibility checks are completed. #516 additionally needs authenticated account-transition/sync acceptance. #517's eight axe scans reported zero violations, but that does not replace manual keyboard, zoom, contrast and screen-reader review; its seven-asset production smoke should be confirmed after that PR itself is merged and deployed.
- PR #520's workflow-security hardening is merged. Mainline now includes 89 SHA-pinned action references, 38 checkout steps with `persist-credentials: false`, and the recorded repository-wide zero-finding zizmor/actionlint validation.
- PR #522 (Game Theory information and auctions) and #523 (six Probability lessons) are merged. Their preview visual acceptance is recorded. No duplicate lesson registry, new renderer or progress store was introduced.
- PR #531 merged the tracker reconciliation. This entry records the subsequent #530 merge and successful production deployment so the canonical status is current.
- Preserve existing Quant topic IDs, course content and learner progress. No account-state changes or Supabase learner-data operations were performed in this review checkpoint.

### Curriculum follow-on work queued — not included in PR #533

These are separate implementation workstreams. PR #533 establishes the standard and the evidence gate; it does not claim that validators, formal verification or retroactive course audits are already implemented.

1. **TODO — [#535 Operationalise curriculum quality across existing courses](https://github.com/guiltythreee/Limitless/issues/535) — Project #1 status: Todo.** Extend each discipline's current coverage ledger and validators, plus the existing shared curriculum-integrity pipeline where appropriate, so machine-checkable evidence is verified in CI: reference and outcome traceability, valid lesson/problem/solution IDs, prerequisite links, core-solution metadata and assessment mapping. Add tests to the existing owning systems. Pair these checks with independent subject-matter review and cold-solving of Core problems; automate only objective structural facts. Then audit existing curricula progressively, record gaps, and update readiness accurately. Start with one published Mathematics course as the pilot before broad rollout. Do not create another global curriculum registry or change learner-progress contracts.

2. **TODO — [#536 Pilot Lean 4 + Mathlib for formal mathematics verification](https://github.com/guiltythreee/Limitless/issues/536) — Project #1 status: Todo.** Choose one small, self-contained Mathematics unit and formalise a bounded set of definitions/theorems/proofs that are already taught in that unit. Pin the Lean toolchain and Mathlib dependency; use the [official Lean reference](https://lean-lang.org/doc/reference/latest/), [Mathlib 4 library](https://github.com/leanprover-community/mathlib4) and [leanprover/lean-action](https://github.com/leanprover/lean-action) for builds/tests and an axiom audit that rejects unfinished proofs and unapproved axioms. Link each formal result back to its owning lesson and relevant exercises. Keep Lean optional for learners and do not require it for routine exercises or non-formal subjects: kernel-checked proof validity does not establish that an explanation is clear or that a problem is pedagogically fair. Pilot first, measure maintenance/build cost, then decide whether to expand.

### Ten-tool adoption and OpenHands runtime — post-merge record, 2026-12-15

- PR [#501](https://github.com/guiltythreee/Limitless/pull/501) merged to main as 197c244a2545fe830a12e7b264cb3441700a68d7.
- The corrected Docker inspect assertion is present on current main; it accepts both the observed bare no-new-privileges value and the suffixed form. The earlier backup branch backup/pr-501-before-docker-inspect-normalization-20261215 contains the overly strict suffixed-only assertion.
- The actual OpenHands runtime job passed in [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246), job 152483439844. The current-main script and adjacent OpenHands launch/workspace/patch files are byte-identical to the validated code head, so the successful container result applies to the merged source. The post-merge main push run [#49532793340](https://github.com/guiltythreee/Limitless/actions/runs/49532793340) passed all regular jobs but skipped the heavy runtime job by design; no second post-merge dispatch is claimed.
- CI proved the pinned container starts, serves /canvas, binds only to loopback, drops Linux capabilities, disables telemetry, receives only the two intended mounts and no repository/provider credentials, and can write to the disposable mount root and snapshot. It does not prove native Windows/Docker Desktop compatibility or a model-backed paid agent session.
- No production route, Cloudflare asset, Supabase row, learner progress, Bookkeys storage or account state was changed by the tool adoption.

- Targeted rerun confirmation: GitHub reran OpenHands runtime job 152524708819 within run [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246); it completed successfully. The final log confirms the pinned Agent Canvas image and the smoke-pass assertion for loopback-only publishing, dropped capabilities, no-new-privileges, telemetry disabled, the exact two mounts and writable isolated snapshot. This rerun exercised the exact validated source commit; it is not represented as a new workflow_dispatch or a different code revision.

## Recent mainline integration snapshot

These PRs were found merged on 2026-12-14 and are part of the recent integration history:

| PR | Integrated work | Why it matters for follow-up |
| --- | --- | --- |
| [#490](https://github.com/guiltythreee/Limitless/pull/490) | Adds deterministic cross-section curriculum integrity audit to existing registration/content-engine validation. | Merged as `5f9142b`; exact-head Content Processing Engine passed; report covered 10 sections/294 documents/48 Quant topics/168 resource links with zero hard errors and 37 advisories. Stable cross-discipline canonical references remain a #416 contract gap. |
| [#493](https://github.com/guiltythreee/Limitless/pull/493) | Publishes the regenerated Statistics static export. | Merged; `.source-commit` matches `5f9142b`; exact-head PR checks passed and Cloudflare freshness gate passed in #49489613400. |
| [#494](https://github.com/guiltythreee/Limitless/pull/494) | Publishes the regenerated Logical Reasoning static export. | Merged; `.source-commit` matches `5f9142b`; exact-head PR checks passed and Cloudflare freshness gate passed in #49489613400. |
| [#495](https://github.com/guiltythreee/Limitless/pull/495) | Publishes the regenerated Probability static export, resolving the stale Probability blocker. | Merged; `.source-commit` matches `5f9142b`; exact-head PR checks passed and Cloudflare freshness gate passed in #49489613400. |
| [#496](https://github.com/guiltythreee/Limitless/pull/496) | Publishes the regenerated Linear Algebra static export. | Merged; `.source-commit` matches `5f9142b`; evidence-gate description was corrected and exact-head checks passed before merge; Cloudflare run #49489613400 passed. |
| [#497](https://github.com/guiltythreee/Limitless/pull/497) | Publishes the regenerated Metallurgy static export. | Merged; `.source-commit` matches `5f9142b`; evidence-gate description was corrected and exact-head checks passed before merge; Cloudflare run #49489613400 passed. |
| [#475](https://github.com/guiltythreee/Limitless/pull/475) | Adds contextual Mathematics links to 41 mapped Quant Trading topics and each stage, using the existing Studies catalogue. | Merged as `9602c6d`; deployed with current main in #49489613400; direct browser rendering/click-through remains unverified. |
| [#476](https://github.com/guiltythreee/Limitless/pull/476) | Records the seven-unit Metallurgy Study Path curriculum, course ownership, read-only progress signal, content gaps and production evidence. | Merged; Study Path source/export #469/#473 and deployment #49478700914 are verified. |
| [#474](https://github.com/guiltythreee/Limitless/pull/474) | Connects five generated-export publishers to the verified automation token and adds manual-hold labels. | Merged as `8f19f19`; original publisher attempts failed before the token was configured. The secret is now present, but publisher reruns and freshness-verified deployment remain outstanding. |
| [#473](https://github.com/guiltythreee/Limitless/pull/473) | Publishes generated Metallurgy Study Path route and programme navigation from source PR #469. | Merged as `356b6d9`; full Cloudflare run #49478700914 passed, including production route/content, static assets, Bookkeys iframe and search. |
| [#470](https://github.com/guiltythreee/Limitless/pull/470) | Adds exact-head verified PR auto-merge and operating policy. | Merged; controller was subsequently made operational by token setup and hardened through #484/#487/#489/#491. Main evaluation run #49486124524 passed. |
| [#469](https://github.com/guiltythreee/Limitless/pull/469) | Adds seven-unit substantive Metallurgy Study Path inside the canonical Metallurgy app. | Merged; source and export checks passed, generated export #473 and production deployment #49478700914 succeeded. |
| [#338](https://github.com/guiltythreee/Limitless/pull/338) | Codeforces exact-tag replacement behaviour | Recheck old #285/related branches before reimplementing exact-tag logic. |
| [#357](https://github.com/guiltythreee/Limitless/pull/357) | Chapter-level author metadata through shared PDF splitting, Lectern and Bookkeys | Existing chapter-splitting work is already in main; compare the remaining splitter branch family against this integration before adding more. |
| [#358](https://github.com/guiltythreee/Limitless/pull/358) | Source-reviewed MT203 coverage and resource ingestion | Do not restart MT203 ingestion from its older branch; inspect the merged tests, manifests and content first. |
| [#359](https://github.com/guiltythreee/Limitless/pull/359) | Explicit cloud-sync storage registry and guest/account isolation | Reconcile closed #295 and related cloud-sync branches against this mainline implementation. |
| [#360](https://github.com/guiltythreee/Limitless/pull/360) | Mathematics nine-branch architecture | Follow-up #366 placed Game Theory under Applied Mathematics and Quant Trading under Interdisciplinary Paths; #368 adds a validated academic taxonomy map. |
| [#366](https://github.com/guiltythreee/Limitless/pull/366) | Corrected Game Theory and Quant Trading placement in Studies | Preserve the merged academic hierarchy. |
| [#368](https://github.com/guiltythreee/Limitless/pull/368) | Canonical academic taxonomy registry and integrity checks | #369/#371 follow-ups should generate the actual directories and audit curriculum coverage; do not duplicate the taxonomy. |
| [#407](https://github.com/guiltythreee/Limitless/pull/407) | Automatic issue/PR intake into Engineering Backlog Project #1 | New and reopened work is added automatically; this workflow intentionally does not backfill existing items. |
| [#410](https://github.com/guiltythreee/Limitless/pull/410) | Corrected Bookkeys production-source and shared PDF handoff | `tools/typing-next-source/` is the production source; do not resume the old preview as if it were the live reader. |
| [#411](https://github.com/guiltythreee/Limitless/pull/411) | Added archived per-handle Codeforces history to cloud-sync allowlist | The separate `limitless.competition.codeforces-learning-accounts.v1` record now uploads/hydrates with the account, not just on the original device. |
| [#412](https://github.com/guiltythreee/Limitless/pull/412) | Updated Quant Trading cross-links to the existing Probability and Game Theory sections | Reuses the current Limitless routes; no new course content was authored by this queue.

## Current active work — Computer Science and Competitive Programming

- PRs [#435](https://github.com/guiltythreee/Limitless/pull/435), [#444](https://github.com/guiltythreee/Limitless/pull/444), [#445](https://github.com/guiltythreee/Limitless/pull/445) and [#448](https://github.com/guiltythreee/Limitless/pull/448) delivered the Computer Science route, ICPC workspace/persistence repair, six methodology/team lessons and focus-first Regional Qualification interface. PRs [#460](https://github.com/guiltythreee/Limitless/pull/460) and [#463](https://github.com/guiltythreee/Limitless/pull/463) added the production CP/ICPC route, controller and search assertions plus the canonical content-source lookup.
- **Production verified:** Cloudflare run [#49473570679](https://github.com/guiltythreee/Limitless/actions/runs/49473570679) passed with 295 search documents, all six CP/ICPC lessons searchable, `/codeforces-red/` reachable, ICPC stage/lesson/progress hosts present and the controller confirmed to use `limitless.competition.regional-qualification.v1` / `icpcTeam`. The complete subsequent deployment #49474619133 also passed after the Career Pathways export update.
- **Issue #424 is closed as completed.** The six lesson gaps, existing Competition-record persistence and production CP/search-index smoke are complete. No new ICPC progress key or data migration was introduced. Road to Red, Learning Centre, ratings, submissions and account history remain unchanged.
- Computer Science remains a curated resource route, not a claim that Limitless-authored CS courses are published. ICPC uses the existing problem/virtual-contest tools; team readiness simulations remain a team-run workflow.
## Cross-project inventory and immediate reconciliation queue

| Work area | Main source / known location | Existing evidence / branch families found | Next action |
| --- | --- | --- | --- |
| Hub, navigation and deployment | `index.html`, `tools.js`, `worker.js`, `wrangler.jsonc`, `.github/workflows/` | Cloudflare deployment [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) succeeded on main `5b4a28e5`, including the five-export freshness gate, Worker/static assets, Bookkeys iframe, CP/ICPC production smoke and Metallurgy Career Pathways cross-link assertions. | Keep Cloudflare as release truth; verify affected routes after each deploy. |
| Bookkeys | `tools/typing-next-source/` (canonical source), `tools/typing/` (production iframe shell), `tools/typing/bookkeys-app/` (generated output) | Latest production deploy [#49342719067](https://github.com/guiltythreee/Limitless/actions/runs/49342719067) attempt 2 passed on main `5240e784`, including Bookkeys build/staging, route/asset verification, real production iframe Playwright smoke and search-index verification. Attempt 1 had three chunk 404s in the iframe; the retry passed without a source/storage change. E2E coverage verifies EPUB import/progress/rewards/reload/backup, populated IndexedDB v1 records/file bytes/artwork without schema upgrade, chapter edits/reload, PDF/TXT import and short viewport layout. | Do not restart or duplicate the migration. Existing source and test suites cover local persistence/reload and backup of localStorage records. Original PDF/EPUB bytes and artwork remain in the browser's `bookkeys-lib` IndexedDB. All Bookkeys metadata, positions, chapter maps, drafts, annotations, typing progress and reward fingerprints are device-local and explicitly excluded from Supabase; preserve the local IndexedDB/localStorage schemas and user-controlled backup/import contracts. Do not imply cross-device Bookkeys portability. See [`tools/typing-next-source/README.md`](../tools/typing-next-source/README.md) and the [shared PDF handoff](BOOKKEYS_LECTERN_SHARED_PDF_HANDOFF_2026-12-14.md). |
| Lectern and shared chapter splitting | `shared/pdf/chapter-detection.mjs`, `shared/pdf/chapter-splitter.mjs`, `shared/pdf/chapter-metadata.mjs`; app adapters in `tools/lectern/` and `tools/typing-next-source/` | PRs #351/#357/#406 delivered local PDF page-range splitting, Crossref/Thoth DOI chapter metadata/author attribution and shared bookmark/heading detection. Existing `test-lectern.yml` and Bookkeys migration workflow exercise the shared tests and adapters. No second splitter or GPL code from OpenBookPublishers was imported (GPL-3.0 was rejected for the browser-local architecture). Historical feature branches are diverged and overlap integrated code; only visual branches are potential references. | Do not rebuild the splitter. Remaining acceptance is a representative real publisher PDF plus scanned/irregular/manual-boundary fixtures when such files are available. Keep problem detection separate from chapter detection; preserve all Lectern IndexedDB records, annotations and backups. Classify Lectern visual branches in issue #414 before selective visual salvage. See [Bookkeys/Lectern shared PDF handoff](BOOKKEYS_LECTERN_SHARED_PDF_HANDOFF_2026-12-14.md). |
| Probability | `probability-source/`; generated `probability/` export | Multiple historical `feature/probability-*` and `fix/probability-*` branches are present. | Group branches by user-facing feature; preserve the current production design and identify unmerged work with real value. |
| Metallurgy | `metallurgy-source/`; generated `metallurgy/` export | PR [#447](https://github.com/guiltythreee/Limitless/pull/447) adds the NITK Degree Planner; [#461](https://github.com/guiltythreee/Limitless/pull/461) adds four career routes; [#466](https://github.com/guiltythreee/Limitless/pull/466)/[#467](https://github.com/guiltythreee/Limitless/pull/467) add/publish Mathematics and Quant Trading links. PR [#469](https://github.com/guiltythreee/Limitless/pull/469) adds the seven-unit Study Path, published in [#473](https://github.com/guiltythreee/Limitless/pull/473); Study Path handoff #476 is merged. Cloudflare [#49478700914 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) deployed Career Pathways and Study Path. Career Pathways route/content/Math links passed production smoke; Study Path passed source/static export and was included in deployed assets, but the current smoke does not make a direct route GET assertion. See [Degree Planner](METALLURGY_DEGREE_PLANNER_HANDOFF_2026-12-15.md), [Career Pathways](METALLURGY_CAREER_PATHWAYS_HANDOFF_2026-12-15.md), [Study Path](METALLURGY_STUDY_PATH_HANDOFF_2026-12-15.md) and [MT200 practice](MT200_PRACTICE_HANDOFF.md). | Metallurgy regressions, Career Pathways and Study Path tests, static builds/exports and Cloudflare release checks passed. No learner-state changes. Remaining: add direct Study Path production route smoke; manual desktop/mobile and light/dark inspection of Career Pathways and Study Path; confirm Degree Planner cross-account sync separately. Further export/redeployment is blocked until `LIMITLESS_AUTOMERGE_TOKEN` is configured and five fresh exports merge. |
| Competitive Programming | `competition/`, `codeforces-red/` | PRs #435/#444/#445/#448 plus production-smoke PRs #460/#463 are merged. Production smoke in [#49473570679](https://github.com/guiltythreee/Limitless/actions/runs/49473570679) verified the route, six searchable lessons, ICPC workspace/controller and shared Competition persistence contract; full deployment [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) passed. Issue #424 is closed. | Preserve Codeforces account history, ratings, submissions, mistake tags, Road to Red and Learning Centre progress. Keep ICPC checks in Competition's `icpcTeam` subrecord. Issue #290 remains open for authenticated production account transitions; issue #414 tracks historical branch-family review. See [CP reconciliation handoff](CP_PR_RECONCILIATION_HANDOFF_2026-12-04.md) and [CS/CP coverage audit](COMPUTER_SCIENCE_CP_COVERAGE_AUDIT_2026-12-14.md). |
| Regional Qualification learning experience | `competition/` | PR #437 established the one-main-focus daily session flow; PR #448 merged the full 16-week roadmap, analytics, filters and course shelf behind one optional disclosure. No curriculum content, week/topic IDs or progress state was removed. Owner manually verified the updated visuals on 2026-12-15. Production deployment and the complete CP/ICPC and Metallurgy post-deploy suite passed in [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) on `5b4a28e5`. | Preserve `limitless.competition.regional-qualification.v1`, nested `icpcTeam`, cross-tab merge behavior, `selectedDay`, daily task keys, `topicKey(wi, ti)`, mastery, problem log, revision and mock data. Keep the existing 16-week curriculum and progress identities stable unless a separate content audit justifies changes. Issue [#434](https://github.com/guiltythreee/Limitless/issues/434) is now narrowed to subject-filter route persistence: shared roadmap URLs use `#roadmap?subject=<id>`, while legacy `#roadmap` remains the all-subject view. Fix and runtime-level navigation regression coverage are on [PR #515](https://github.com/guiltythreee/Limitless/pull/515), branch `fix/regional-subject-roadmap-deep-links-20261215`. Exact-head checks passed on `86c24bd5`: P6 [#49536433085](https://github.com/guiltythreee/Limitless/actions/runs/49536433085), Site navigation [#49536433030](https://github.com/guiltythreee/Limitless/actions/runs/49536433030), Content Processing Engine [#49536433437](https://github.com/guiltythreee/Limitless/actions/runs/49536433437), and Agent PR evidence [#49536433069](https://github.com/guiltythreee/Limitless/actions/runs/49536433069). PR #515 merged as `2db52600e05a3ca499ef24c871f05435afb3e807`; exact-head P6, Site Navigation, Content Processing Engine and Agent PR evidence checks passed on the PR head. The first Cloudflare attempt correctly blocked on a stale Metallurgy generated export; that independent export was refreshed through PR #518 (merge `1ff644c483bd86325b69056b01a65549e404d407`). Cloudflare deployment [#49537557032](https://github.com/guiltythreee/Limitless/actions/runs/49537557032) then passed all export-freshness checks, Worker/static-asset deployment, Bookkeys production iframe verification and search-index verification. Issue #434 is closed. |
| Mathematics / Studies catalogue | `shared/studies/academic-taxonomy.json`, `shared/studies/registrations.ts`, Mathematics landing route, `studies-catalog.js` | PRs #368/#369 establish the canonical taxonomy and generated directories; #372 separates route status from curriculum readiness. PR #454 merged the academic taxonomy consumer convergence for #415. The latest Cloudflare search/navigation interoperability and production search-index checks passed in [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133). Current-main read-only audit and handoff are in `docs/MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md` and `docs/ACADEMIC_TAXONOMY_HANDOFF.md`. Probability, Logical Reasoning and Calculus are published; Linear Algebra is partial; Statistics is empty; Game Theory is partial (5 authored topics / 11 lessons on main). Open PR [#523](https://github.com/guiltythreee/Limitless/pull/523) adds six Quant-focused Probability lessons (57 → 63 after merge); open PR [#522](https://github.com/guiltythreee/Limitless/pull/522) adds two Game Theory topics/six lessons (17 total after merge). Calculus has 13 lessons after PR [#401](https://github.com/guiltythreee/Limitless/pull/401). Content placement remains governed by [#425](https://github.com/guiltythreee/Limitless/pull/425) and `docs/CONTENT_PLACEMENT.md`; do not duplicate theory or move Quant Trading application lessons before substantive destination coverage exists. | Continue Linear Algebra from sequence 07; review #522/#523 lesson output directly and publish only after the source changes are accepted and their existing export pipelines pass. |
| Quant Trading | `quant-trading/` | The existing 48-topic curriculum remains owned by `quant-trading/`. Draft PR [#516](https://github.com/guiltythreee/Limitless/pull/516) adds the HFT Quantitative Trader first-use path, six career stages, four native courses, optional diagnostic and stable Mathematics references for 83 items across 39 topics. Its exact-head Content Engine, Quant, sync, academic-build and adjacent-project checks passed after current-main integration; it is not merged or deployed. PR [#412](https://github.com/guiltythreee/Limitless/pull/412) retains the existing Probability/Game Theory section links, and #425 governs placement. No Quant theory or learner progress has been migrated. | Use `docs/CONTENT_PLACEMENT.md` for the canonical Mathematics/Quant boundary. Keep Quant material intact while Mathematics destinations are empty, partial or planned; complete direct UX review of #516 before merge. |
| Humanities | `humanities/` | [Humanities handoff](HUMANITIES_IMPLEMENTATION_HANDOFF.md) says PR #327 merged on 2026-12-12. | Revalidate its deployment and next-content boundary against current main; don't surface internal curriculum planning to learners. |
| Content discovery and global search | `scripts/content-engine.mjs`, `content-engine.config.json`, generated registries | PRs #309–#314 are merged; issue [#311](https://github.com/guiltythreee/Limitless/issues/311) remains open for later relationship UI/reporting milestones. | Correct stale handoff sections, then continue only from the first genuinely incomplete milestone. |
| Shared Studies UI and design system | `shared/studies/`, `studies-design-system/` | [Studies visual system](STUDIES_VISUAL_SYSTEM.md); many prior visual/design-system branches remain. | Identify the single canonical implementation and map incomplete migrations; do not start a parallel design system. |
| Account sync and data integrity | `supabase/cloud-sync.js`, `docs/CLOUD_SYNC_STORAGE_REGISTRY.md`, `competition/codeforces-sync.mjs` | PR #359 merged the explicit storage allowlist, guest/account isolation, durable outbox and fail-closed quota handling; PR #296 enabled the same sync runtime on Metallurgy; PR #298 merged CP per-handle history; PR #411 added the previously omitted archived-account history key and upload/second-device hydration test. Build Probability cloud-sync tests and Agent PR evidence passed on #411; Cloudflare #49342719067 attempt 2 deployed successfully. | The local/test harness proves the registered archive uploads and hydrates, but no authenticated real-user account switch or guest import was performed in production. Keep #290 open until that acceptance is independently completed. Original Bookkeys IndexedDB book files/artwork remain local-only, while registered Bookkeys progress/settings records sync. Do not reset/mutate any user records. |
| Learning Pulse / homepage learning intelligence | `home-learning-intelligence.mjs`, `home-learning-completion.mjs`, `home-dashboard.css`, `index.html` | Existing completion/practice model and #390 Tabler-derived styles retained. User-reported homepage footprint/cognitive-load issue addressed and deployed: compact always-visible snapshot; all detailed analytics collapsed behind “View learning details”. No data or progress semantics changed. PR #504 merged; five refreshed generated academic exports merged to satisfy the freshness guard. Cloudflare deployment run #49501424649 passed, including export freshness, content build/validation, route checks, Bookkeys production iframe browser verification and production search-index verification. Manual desktop/mobile light/dark visual acceptance remains outstanding. See [Learning Pulse handoff](LEARNING_PULSE_HANDOFF.md). | Complete direct desktop/mobile light/dark visual acceptance; production deployment and automated smoke checks are complete. |
| Shared learning/player/reward infrastructure | `shared/` | Multiple historical shared-learning and reward branches exist. | Identify canonical contracts and active dependents before making shared changes. |

## Stale handoff findings

- `docs/CONTENT_ENGINE_HANDOFF.md` is not a reliable current-status source as written. Its "Current pull request" section still calls PR #314 open and earlier sections identify PR #313's feature branch as active, while the PR search shows #313 and #314 merged on 2026-12-09. Its recorded main baseline (`da165bd...`) is also behind the 2026-12-14 main baseline above. Update it before further content-engine changes.
- `docs/HUMANITIES_IMPLEMENTATION_HANDOFF.md` records PR #327 as merged on 2026-12-12, but its validation/deployment statements still need to be rechecked against current main and the actual Cloudflare run.
- Branch names are not status. A branch may be a merged source branch, a preserved checkpoint, superseded work, or unreviewed implementation. Do not delete any branch based only on age/name.

## Branch reconnaissance — census complete; semantic classification in progress

- GitHub branch enumeration completed on 2026-12-14: 700 branch refs were returned across pages 1–7; page 8 was empty. No branch was deleted, force-updated, or rewritten.
- The census contains large `backup/*` recovery families for Bookkeys, CP, Mathematics, Metallurgy, themes and prior UI changes. Keep these immutable.
- **Bookkeys/Lectern splitter family:** `feature/bookkeys-lectern-chapter-splitting-20261213` (24 commits ahead / 109 behind at comparison) and `feature/doi-chapter-metadata` (22 ahead / 101 behind) overlap source now merged in #351/#357/#406. Classify them as integrated/superseded; do not merge.
- **Lectern visual salvage candidates:** `feature/lectern-reading-room-redesign` (2 unique commits; 2 CSS/tracker paths), `feature/lectern-visual-assets` (7 unique commits; CSS plus SVG assets), and `feature/home-lectern-visuals` (3 unique commits; homepage-only assets/CSS/markup). Preserve as design/asset references. They are not yet approved for application to the live interface; compare actual user experience and existing shared tokens first.
- **CP overlap family:** `feat/cp-preserve-per-account-learning-history`, `fix/cp-account-switch-atomic-validation`, `fix/cp-backup-export-fail-closed`, `fix/cp-preserve-codeforces-attempt-history`, `fix/cp-reset-all-codeforces-account-histories` and `fix/cp-reward-ledger-reject-corrupt-records` all overlap the merged #298 code paths. Preserve as historical source/checkpoints; do not re-merge.
- **Separate CP UI candidates:** `feature/cp-problem-mistake-tags` / `fix/cp-mistake-tag-actions-main` and `feat/cp-problem-log-datetime-attempt-count-20261118` touch separate UI/log behavior and need current-main behavioral review before salvage. Do not port content-like changes from old branches without user direction.
- PR #407 now places newly opened/reopened issues and PRs into Engineering Backlog Project #1, but does not backfill existing branch work. Issue [#414](https://github.com/guiltythreee/Limitless/issues/414) tracks complete branch-to-PR classification and any focused salvage PRs.
- A 700-branch census is not the same as 700 semantic audits. Branch family classification remains incomplete; branch names/age alone are not reasons to delete.

## Immediate next actions — current main

1. **Define the shared curriculum/content contract:** issue [#416](https://github.com/guiltythreee/Limitless/issues/416) is now unblocked by the completed audit in #490. Define stable cross-discipline content IDs, canonical ownership, contextual references, alias compatibility and route resolution in the existing shared contracts. Keep [#422](https://github.com/guiltythreee/Limitless/issues/422) behind this schema; do not invent lesson IDs or migrate progress early.
2. **Finish Metallurgy Study Path acceptance:** PR [#486](https://github.com/guiltythreee/Limitless/pull/486) remains open under `needs-visual-review`. Refresh its branch against current `main`, rerun exact-head checks, and inspect desktop/mobile at light/dark themes before merge.

## Required next actions — selected development scope

1. **#2 Architecture enforcement:** repository owner must add the exact `Agent PR evidence` check to main's required status checks in Settings → Branches. Main is protected against direct pushes, but the latest recorded required-check list is empty; current API access to read/write protection returns 403. Track in [#413](https://github.com/guiltythreee/Limitless/issues/413).
2. **#4 Bookkeys/Lectern:** current production Bookkeys deployment and iframe smoke passed on #49342719067 attempt 2. Keep the React source, IndexedDB v1 and browser-local original file blobs intact. Shared splitting/detection/DOI integration is already merged (#351/#357/#406). Remaining technical validation is a real publisher PDF plus scanned/irregular/manual-boundary fixtures when available; do not create a competing splitter.
3. **#5 Data integrity:** PR #411 fixes the missing cloud registry key for inactive CP handle archives and is deployed. Keep issue [#290](https://github.com/guiltythreee/Limitless/issues/290) open until authenticated production account switching, guest import/keep and cross-device CP history are accepted. No user account data was read, reset or rewritten.
4. **#5 release path:** completed. Issue [#420](https://github.com/guiltythreee/Limitless/issues/420) is closed. The five per-discipline protected-main publishers are in use; PRs #455–#459 and follow-up export PRs #464/#467 published the current static output. Run #49474619133 passed the five-export freshness gate and full production deployment.
5. **#6 Ecosystem salvage:** continue exact branch-to-PR and feature-family classification under [#414](https://github.com/guiltythreee/Limitless/issues/414). Do not delete, force-update or wholesale-merge historical branches. Lectern visual and CP mistake-tag/problem-log branches remain selective salvage candidates.
6. **#2 closeout:** read back main's required checks after the owner configures the gate; the exact status check must be visible as required, not merely present on the PR.

## Project status template

For each active project, record:

- **Goal / user-facing outcome:**
- **Last verified main SHA and date:**
- **Source paths / canonical implementation:**
- **Active branch(es):**
- **Open PR(s), head/base SHA and dependency links:**
- **Salvageable abandoned work:**
- **Reusable upstream projects / libraries / visual references:**
- **Last known-good commit:**
- **Tests and exact results:**
- **Cloudflare deployment / production verification:**
- **Data and compatibility risks:**
- **Blockers / decisions needed:**
- **Next concrete action:**

## Session closeout checklist

- [x] Update this tracker with the current verified state and date.
- [x] Update the target project's detailed handoff and any linked issue.
- [ ] Record commits, branch/PR links, exact test results and deployment evidence.
- [ ] Preserve the last known-good implementation before extending it.
- [ ] Leave one explicit next action so another session can resume immediately.


## Bookkeys production recovery — 14 December 2026

- Current main baseline: `01d829b1fed85e199c7061e837f749b09221de69` (after the generated Linear Algebra export refresh in PR #386).
- Exact pre-edit backup: `backup/bookkeys-pre-production-iframe-recovery-main-20261214` → `de1e593475878bd03f48748baf956b0e8ccaf596`. The earlier checkpoint `backup/bookkeys-pre-production-iframe-recovery-20261214` is also retained.
- Recovery PR [#385](https://github.com/guiltythreee/Limitless/pull/385) merged as `a6d3cb7f19f97b3d12dc9eac3633f5bdc2bc8471`. Stale PR #376 was closed after its useful changes were selectively reapplied.
- The generated Linear Algebra export PR [#384](https://github.com/guiltythreee/Limitless/pull/384) merged as `8b96938c7158ad9cca6700645a864ba03e621034`; deployment #49309856625 passed.
- Exact-head Bookkeys migration run [#49309773487](https://github.com/guiltythreee/Limitless/actions/runs/49309773487) passed all stages: legacy preservation, persistence, chapter splitter/DOI tests, typecheck, static build, full browser suite, production-path build, asset path validation and local iframe smoke.
- Production Cloudflare run [#49310267022](https://github.com/guiltythreee/Limitless/actions/runs/49310267022) passed. It rebuilt and staged the React app, deployed the Worker/static assets, passed Bookkeys route/static asset verification, and passed a Playwright test against the actual production `/tools/typing/` host iframe. The test verified the app shell, hero, demo, Settings control and shelf tabs; no uncaught browser exceptions or failed Next assets were observed.
- Earlier Cloudflare run #49303702355 was a green no-op because a stale Linear Algebra export caused all deploy steps to be skipped. The generated export PR plus fresh deployment resolved that release blocker. The previous screenshot's exact original runtime fault was not captured; the current production state is now verified working by the real-browser smoke.
- No Bookkeys UI, IndexedDB schema, localStorage key, book files, annotations, reading progress, reward state, Supabase records, or legacy backup data was modified. No browser storage was cleared and no user library data was copied.
- **User verification:** hard-refresh `https://limitless.beyondthelimits.workers.dev/tools/typing/`. Confirm existing library entries remain present in the same browser. If the screen is still blank, capture console and failed network requests before any storage action.


## Queue 2, 4, 5 and 6 — verified update, 2026-12-14

- Main `5240e78493c2896626fe6a86ffae1dcf8c207405` includes merged PR #411. Its cloud-sync allowlist, registry documentation and regression fixture now include `limitless.competition.codeforces-learning-accounts.v1`; this was the missing cloud record for inactive Codeforces handles.
- Bookkeys deployment [#49342719067, attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49342719067) passed the production iframe check and production search-index check. The failed first attempt was retried with no code or data changes; the second attempt succeeded.
- The first failed deploy attempt revealed a transient three-chunk 404 during iframe boot. The successful retry is the current production verification. If this recurs, capture network responses before changing app code or browser storage.
- The first deployment attempt revealed protected-main release failures in Probability and Logical Reasoning. This was resolved on 2026-12-15: issue #420 is closed, all five per-discipline publishers refreshed their generated exports, and the full five-export freshness gate passed in deployment #49474619133.
- PR #412 merged on main after that deployment and changes the navigation links to point at existing sections. It does not change the Bookkeys or PDF code path.
- Backup branches `backup/cp-account-history-cloud-sync-before-fix-20261214` and `backup/queue-2-4-5-6-handoffs-before-refresh-20261214` preserve exact pre-edit code/docs checkpoints. The working branch for these documentation updates remains separate from `main`.


## Learning Pulse homepage footprint correction — 2026-12-15

- Root cause: full completion, course, checklist, practice, recommendation and mistake analytics were all rendered inline on the homepage.
- Branch: `fix/home-learning-pulse-compact-homepage-20261215`; pre-edit checkpoint: `backup/home-learning-pulse-pre-compact-20261215`; base `beef63d461046269907acf2984d5e44afa5c3fdb`.
- Default homepage now presents a compact syllabus snapshot. Detailed course progress, CP checklist, next-practice suggestions, activity and recurring mistakes remain available in a collapsed disclosure.
- Updated `scripts/test-learning-intelligence-ui-contract.mjs` to assert the default-collapsed disclosure and compact summary.
- No storage, progress, grading, route, or curriculum changes.
- Passed on implementation snapshot: P6 UI contract (run #49495519996), Content Processing Engine (#49495519880), Site navigation (#49495519937), Site-wide Search (#49495520043), Agent PR evidence (#49495745141). Direct desktop/mobile light/dark visual acceptance, merge and Cloudflare production verification remain pending.


## Open-source tooling adoption — historical pre-merge review snapshots, 2026-12-15

The dated bullets below preserve state recorded before PR #501 merged. For the current merged state and successful targeted OpenHands rerun, see the post-merge record in the Current mainline and next actions section above.

- Draft PR [#501](https://github.com/guiltythreee/Limitless/pull/501) integrates all ten selected tool groups around existing Limitless owners. Current PR head: `f13d436b33327e27d94ec37262ca79ac1c424a4b`; it contains current main `59d14e9` (zero commits behind; 125 commits ahead) and 44 intended changed paths. The validated code head remains `d826d9b65a2ab52626233519b7fe0632056e7454`; `f13d436` is documentation-only.
- Exact-head Open-source tooling validation [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246) passed all seven jobs, including Docling 2.159.0 HTML/table extraction, Manim 0.22.1 render, and actual OpenHands Agent Canvas 1.54.0 runtime smoke. Browser-quality/axe, Lighthouse, Math-Verify/SymPy, MarkItDown, OpenRefine no-redirect regression, EPUBCheck/Ace, workflow-security and JupyterLite build passed.
- Cross-project exact-head checks passed: Content Processing Engine [#49527644818](https://github.com/guiltythreee/Limitless/actions/runs/49527644818), Bookkeys TypeScript Migration [#49527644216](https://github.com/guiltythreee/Limitless/actions/runs/49527644216), Site navigation [#49527644605](https://github.com/guiltythreee/Limitless/actions/runs/49527644605) and backlog intake [#49527644225](https://github.com/guiltythreee/Limitless/actions/runs/49527644225). Agent evidence is skipped because the PR remains Draft.
- Browser pilots passed four axe scans (two routes × desktop/mobile) with zero violations; Lighthouse CI passed. Pyodide lazy-load reduces initial route transfer from 6,252,724 to 5,960 bytes. The new tooling workflow produced zero zizmor findings and now enforces this result.
- Docling synthetic fixture retained one structured table; Manim current-head MP4 artifact is 122,783 bytes; OpenHands runtime passed loopback-only bind, restricted mounts, dropped capabilities, no-new-privileges and no credentials. JupyterLite artifact is 16,372,487 bytes. None of these artifacts is published to production navigation/assets.
- Acceptance update: owner deferred the representative PDF review until attachments are available. JupyterLite artifact inspection is complete: 16.37 MB compressed / 70.42 MB expanded; service worker precache is empty and caching is opt-in, so it remains CI-only and is not approved for production. Remaining human gates are desktop/mobile light/dark review plus keyboard/200% zoom/screen-reader checks on a working preview, and native Windows/Docker Desktop OpenHands preflight plus an owner-controlled model-backed first-use test. At this historical checkpoint, #501 was still Draft/manual. It subsequently merged as recorded above. The tooling adoption did not mutate Supabase data, learner progress or Bookkeys storage.



### Acceptance review update — 2026-12-15

- Owner explicitly deferred representative PDF/textbook extraction review because the attachment limit was reached. Do not treat the synthetic HTML/table smoke test as PDF/OCR/equation/diagram validation.
- Current branch head `f13d436b33327e27d94ec37262ca79ac1c424a4b` is 125 commits ahead / 0 behind main `59d14e9636589b3607b3c12935b0f5f5f382b718`. Current-head tooling run [#49528839741](https://github.com/guiltythreee/Limitless/actions/runs/49528839741) passed five applicable jobs; OpenHands runtime and manual-heavy tools were intentionally skipped because their full runtime/render checks had already passed on validated code head `d826d9b65a2ab52626233519b7fe0632056e7454`. Current-head cross-project checks #49528839632, #49528840105, #49528839669 and #49528839530 all passed.
- JupyterLite artifact inspection: 16,372,487-byte ZIP; 70,420,595-byte expanded payload; 808 files. The generated service worker precaches nothing and runtime caching is opt-in via `?enableCache=true`. Keep the 16.4 MB artifact out of production; reconsider only after trimming build output/source maps and validating a deliberate cache/offline strategy.
- Lab code inspection confirms labelled range controls, visible focus styling, live status/readout regions and graph alternative text. Existing four axe scans and Lighthouse checks pass; manual keyboard, 200% zoom, screen-reader and light/dark checks remain outstanding because the preview URL is unavailable.
- OpenHands PowerShell launcher was reviewed for Docker readiness, clean snapshot isolation, pinned image, UID-level bind-mount write preflight, loopback-only exposure, dropped capabilities and no-new-privileges. Native Windows execution and a model-backed local run still require the owner's environment.
- At this historical checkpoint PR #501 remained Draft/manual. It subsequently merged; no production deployment or learner/Supabase/Bookkeys data mutation was performed by the tooling adoption.


### Keyboard-operability test extension — 2026-12-15

- Added keyboard `ArrowRight` checks to both lab controls in `tooling/web-quality/audit-labs.mjs` (commit `ad4a8ee7e6c66d386679422bca6b5a3894c58597`). Existing pointer/simulation tests remain intact.
- Exact-head runs #49530142691 (tooling), #49530142690 (Bookkeys), #49530142698 (navigation) and #49530142714 (Content Engine) were pending/in progress at this checkpoint. Await final conclusions; do not infer success from earlier heads.
- Manual screen-reader/zoom/contrast/visual acceptance remained open at this checkpoint; PR #501 was still Draft then and subsequently merged after owner-approved review.


### Final open-source tooling checkpoint — 2026-12-15

- Latest branch head `a569b91bda4e0ef4dc78eb31ccf0b707fd47cbe1` incorporates current main `7afd746fd5b47427fb60168cbde21c346d94ebbf`; branch is 138 commits ahead / 0 behind. The mainline cloud-sync account-switch/tombstone/legacy test additions are retained.
- Exact-head tooling run [#49531427476](https://github.com/guiltythreee/Limitless/actions/runs/49531427476) passed all five applicable jobs, including keyboard-operable lab controls, visible readout updates, Pyodide/JSXGraph interaction, four axe scans and Lighthouse. Bookkeys [#49531427461](https://github.com/guiltythreee/Limitless/actions/runs/49531427461), Content Engine [#49531427478](https://github.com/guiltythreee/Limitless/actions/runs/49531427478), Site navigation [#49531427587](https://github.com/guiltythreee/Limitless/actions/runs/49531427587) and backlog [#49531427503](https://github.com/guiltythreee/Limitless/actions/runs/49531427503) also passed.
- Root cause of the lab styling regression was the wrong relative stylesheet path; both pages now use `../lab.css` and the corrected browser audit passes.
- Cloudflare deployed a PR preview for a569b91 (not production): [Preview](https://02ee91eb-limitless.beyondthelimits.workers.dev). Direct web-reader inspection was inaccessible; owner should perform visual/accessibility review on the preview.
- PDF extraction review is deferred due attachment limit. JupyterLite remains CI-only due its 16.37 MB compressed / 70.42 MB expanded artifact and empty default precache. Remaining human gates: preview visual/accessibility review, 200% zoom/screen reader, native Windows/Docker Desktop OpenHands preflight, and owner-controlled model-backed first-use. At this historical checkpoint PR #501 was ready for review but not yet merged; it subsequently merged as recorded above. Production deployment remained a separate release action. No learner/Supabase/Bookkeys data changes.


- PR #501 evidence-gate text now includes product acceptance, ecosystem/reuse review, concrete scope/evidence, and explicit module owner/data contract/ownership boundary language. Prior gate failures reflect earlier body snapshots; a new PR synchronization commit triggers fresh evaluation.

## GitHub Actions security hardening — PR #520 (open, Draft/manual) — 2026-12-15

- Issue [#510](https://github.com/guiltythreee/Limitless/issues/510) records the original 83 zizmor findings on main. PR [#520](https://github.com/guiltythreee/Limitless/pull/520) carries the remediation; do not mark main remediated until review, merge and post-merge validation complete.
- Pre-sync branch head `ced4cd29ba4d2cad589fa540d8a1c949f0d7a58a` is preserved at `backup/pr-520-before-main-doc-reconcile-20261215`. The new integration uses current main `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2` as first parent and retains all 24 workflow changes from the PR branch. The validated implementation checkpoint is `c3fae91c30a09d69e89876121cd442830dd01b90`; subsequent PR-branch edits are documentation-only.
- Static audit across 24 workflow files: all 89 `uses:` references pin full commit SHAs; all 38 checkout steps set `persist-credentials: false`; five static-export publishers have read-only build/test jobs and a separate trusted-main publisher job. Publish scope is limited to generated output via an automation branch and PR; no publisher directly pushes to `main`.
- The five publishers are Linear Algebra, Logical Reasoning, Probability, Statistics and Metallurgy. They use same-run validated artifacts, source-SHA/freshness checks and scoped write permissions only in trusted main publisher jobs. Both Cloudflare deployment workflows disable setup-node package-manager cache writes. Production deployment is restricted to `refs/heads/main`; manual Bookkeys preview dispatch is restricted to main while its three existing push-preview branches remain unchanged. A workflow-security assertion verifies both job-level ref guards.
- Exact integrated-code validation [#49542620658](https://github.com/guiltythreee/Limitless/actions/runs/49542620658) passed actionlint and zizmor with zero findings across all repository workflows; browser quality, EPUBCheck/Ace, Python verifiers and JupyterLite jobs also passed. Cross-project checks for Bookkeys migration/regression, four discipline builds, Metallurgy, P6/shared studies, Lectern, Maths Trainer, navigation/search, question-quality engine, auto-merge policy and backlog passed; the full run list is retained in PR #520.
- OpenHands runtime and Docling/Manim jobs were skipped by explicit opt-in gates on the integrated-code validation run; OpenHands runtime passed separately on unchanged code in job 152524708819 of [#49527644246](https://github.com/guiltythreee/Limitless/actions/runs/49527644246). Agent PR evidence is skipped while #520 remains Draft.
- **Human security review remains mandatory:** inspect the least-privilege publisher split, token scope, artifact provenance, source-freshness checks, untrusted artifact/input boundaries, per-command Git authentication and deployment cache behavior. Keep #520 Draft/manual until reviewed. No production deployment, secret rotation, Supabase mutation or learner-data access occurred.

## Current PR review checkpoint — 15 December 2026

- Current main baseline: `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2`. Latest Cloudflare production remains run #49537557032 on application commit `1ff644c483bd86325b69056b01a65549e404d407`; the mainline commits since deployment are documentation-only.
- #516 implementation code head `df0fd726` was checked through all relevant Quant, Content Engine, P6/cloud-sync, shared Studies, Metallurgy, four discipline builds, Bookkeys, navigation, search and backlog validators. Its current head `99cc2d29` only adds its review handoff. The direct 12-item diagnostic-answer audit and non-destructive progress-state review passed. Human first-use, visual, account-transition and sync acceptance remain open.
- #517 saved-theme implementation `a5a07377` and current handoff head `6cd68887` passed Open-source tooling, Content Engine and backlog validation. The first post-fix browser run identified a stale CSS marker in the smoke helper (not an application failure); the helper now expects `:root[data-theme="dark"]` and verifies `/site-theme.js`. The corrected 7-asset production contract, eight axe scans (zero violations), opposing-OS saved-theme tests, Pyodide/JSXGraph interactions and Lighthouse checks all passed. Human visual/accessibility acceptance remains open.
- #516 and #517 each remain one tracker-only commit behind main; #522 and #523 also each have one tracker-only commit behind main. Their changed implementation paths do not overlap that mainline tracker commit. #520 is zero behind main; its security implementation remains unapproved pending human review.
- The current PRs remain open and unmerged. No production deployment, Supabase mutation, learner-state change, Bookkeys data change or database migration was performed.


## Mathematics curriculum expansion — PR #534

- PR [#534](https://github.com/guiltythreee/Limitless/pull/534) merged at `d3308ee` on 2026-12-16. It adds four authored Combinatorics lesson modules and 15 Linear Algebra lessons (21 total), updates shared Mathematics taxonomy/navigation/search and preserves the existing course/progress engines. The five generated static-export PRs [#537](https://github.com/guiltythreee/Limitless/pull/537), [#538](https://github.com/guiltythreee/Limitless/pull/538), [#539](https://github.com/guiltythreee/Limitless/pull/539), [#540](https://github.com/guiltythreee/Limitless/pull/540) and [#541](https://github.com/guiltythreee/Limitless/pull/541) are merged. Cloudflare production deployment [#49846455822](https://github.com/guiltythreee/Limitless/actions/runs/49846455822) passed. ODE content and the existing Linear Algebra scaffold were not duplicated. Complete human review of all new Linear Algebra derivations and first-use keyboard/visual behaviour remains open; see the [release handoff](MATHEMATICS_CURRICULUM_EXPANSION_HANDOFF_2026-12-16.md).

## Strict-policy automatic merge verification — 2026-12-17

- **Result:** successful. The first real automatic merge after the stricter #487 path-classification/opt-in policy was [PR #543](https://github.com/guiltythreee/Limitless/pull/543), merged at 2026-12-17 07:33:03 UTC.
- **Change:** one documentation-only addition to `docs/CI_WORKFLOW_POLICY.md`, describing the existing controller's automatic-merge boundary. The PR body carried `<!-- limitless-automerge: true -->`; its author was the repository owner; it targeted `main`; no hold label or manual-review path applied.
- **Validation:** exact PR-head [Agent PR evidence run #50001590741](https://github.com/guiltythreee/Limitless/actions/runs/50001590741) passed. Main controller [run #50001613530](https://github.com/guiltythreee/Limitless/actions/runs/50001613530) passed all eight existing classifier tests (8 passed, 0 failed), classified the path as `documentation`, confirmed checks and mergeability, and merged exact head `ba28394b5769456ce28d414b617a64e33a47be78`.
- **Merge result:** squash commit `8072fa89864f038aa712da79b9ea973c00faa668` is on `main`. PR #543 is closed/merged; GitHub reported zero open PRs at the post-merge audit.
- **Branch protection:** the owner confirmed that `Agent PR evidence` is a required status check on `main` and that PRs are required. Issue #413 is closed. The API readback limitation remains documented; it does not negate the owner's successful settings confirmation.
- **Production/data:** this PR changed CI documentation only. No application source, generated export, user data, learner state, Supabase record or database schema was changed. The application remains at the successful Cloudflare release recorded above; the two later mainline PRs (#542 and #543) were documentation-only.
- **Remaining scope:** this proves the strict automatic path for a documentation-only PR. It does not expand the allowlist for UI, shared contracts, security, storage, generated exports or unvalidated source paths; those still require their existing manual review and validation.

## Open-issue work snapshot — 2026-12-17

**Main:** `3b0c33c03001fbb759c0878cc8f3d746cca109c1`. **Production:** Cloudflare [run #50016105163](https://github.com/guiltythreee/Limitless/actions/runs/50016105163) succeeded on this exact main SHA. The ten open issues are still open; the PRs below are implementation/audit evidence and are not represented as merged or deployed.

| Issue | Current work / evidence | Remaining acceptance |
| --- | --- | --- |
| [#536](https://github.com/guiltythreee/Limitless/issues/536) Lean formal verification | [PR #549](https://github.com/guiltythreee/Limitless/pull/549) formalises the existing Linear Algebra rank-nullity lesson. Exact-head Lean build, axiom audit and negative fixtures passed in [run #50018759780](https://github.com/guiltythreee/Limitless/actions/runs/50018759780); Linear Algebra build and Agent PR evidence passed. Duplicate Probability pilot #548 was closed unmerged; its branch is preserved. | Independent subject-expert review of the theorem's formal-to-lesson mapping and assumptions. |
| [#535](https://github.com/guiltythreee/Limitless/issues/535) Curriculum quality operationalisation | [PR #550](https://github.com/guiltythreee/Limitless/pull/550) documents repository-wide discipline ownership and quality parameters. The canonical Probability evidence implementation is [PR #567](https://github.com/guiltythreee/Limitless/pull/567), based on `711bc1e`; its exact-head structural validator, evidence fixtures, TypeScript/build/export, Content Engine, shared-study, tooling/security, navigation and Agent PR evidence checks passed. | PR #567 must be refreshed against current main before merge. Independent Mathematics review, Core cold-solving, answer/solution review and accessibility review remain outstanding; do not certify all curricula from the pilot. |
| [#433](https://github.com/guiltythreee/Limitless/issues/433) Sound feedback | [PR #551](https://github.com/guiltythreee/Limitless/pull/551) reuses Bookkeys audio and the shared learning-player shell for answer/typing sound preferences. Exact-head P6, subject builds, Bookkeys browser/TS, Metallurgy, shared-engine, navigation and tooling-security checks passed. | Learner visual/audio acceptance and production verification after merge/deploy. Preferences remain device-local; no grading/progress schema changes. |
| [#428](https://github.com/guiltythreee/Limitless/issues/428) Roadmap index | Updated by issue comment on 2026-12-17 with canonical child issue states and current PR links. | Coordination/index issue remains open while active child work continues; do not duplicate implementation tickets. |
| [#421](https://github.com/guiltythreee/Limitless/issues/421) Architecture programme | The shared learning adoption audit [#554](https://github.com/guiltythreee/Limitless/pull/554) and workflow dependency baseline [#555](https://github.com/guiltythreee/Limitless/pull/555) are merged. Remaining implementation/review work is tracked in [#551](https://github.com/guiltythreee/Limitless/pull/551), [#553](https://github.com/guiltythreee/Limitless/pull/553) and issue-specific human acceptance gates. | Manual learner-experience acceptance for #418 and safe CI optimization only after the Content Engine PR is reviewed/merged. |
| [#419](https://github.com/guiltythreee/Limitless/issues/419) CI/deployment optimisation | [PR #555](https://github.com/guiltythreee/Limitless/pull/555) documents a 500-run/497-completed workflow sample and dependency matrix; Agent PR evidence passed. | Safe next optimisation is npm ci + setup-node caching in Content Engine, after #553 merges. Selective builds remain blocked pending dependency/failure-injection coverage. No checks were removed. |
| [#418](https://github.com/guiltythreee/Limitless/issues/418) Shared learning experience | [PR #554](https://github.com/guiltythreee/Limitless/pull/554) documents the adoption matrix across 11 Studies registrations and specialist exceptions; Agent PR evidence passed. | Desktop/mobile, short-viewport, light/dark, keyboard-only, focus and long-content/equation acceptance remain manual. |
| [#414](https://github.com/guiltythreee/Limitless/issues/414) Branch reconciliation | [PR #552](https://github.com/guiltythreee/Limitless/pull/552) contains the complete first-pass inventory: 853 branches, 531 PRs; 352 backup/checkpoint, 320 merged-PR-associated, 98 closed-unmerged, 78 unlinked, 5 open-PR branches. No refs were deleted or rewritten; Agent PR evidence passed. | Changed-file/behaviour review of 98 closed-unmerged and 78 unlinked branches before salvage/retirement recommendations. |
| [#394](https://github.com/guiltythreee/Limitless/issues/394) Bookkeys defect | Issue still lacks a description or reproduction; a comment requests exact route, repro steps, expected/actual, browser/device and evidence. | Blocked pending a reproducible report. No speculative reader changes made. |
| [#311](https://github.com/guiltythreee/Limitless/issues/311) Content engine roadmap | M4 static CP syllabus adapter is complete in merged [PR #314](https://github.com/guiltythreee/Limitless/pull/314). M6 is implemented in [PR #553](https://github.com/guiltythreee/Limitless/pull/553): exact-head Content Engine base-worktree scan/report passed in [run #50020268983](https://github.com/guiltythreee/Limitless/actions/runs/50020268983); Agent PR evidence now passes in [run #50021674343](https://github.com/guiltythreee/Limitless/actions/runs/50021674343). | Merge/review M6; relationship UI M5 remains deferred until relevance quality is manually reviewed. |

### Preservation and merge boundary

- All eight open PRs above are based on the recorded `main` SHA. Do not merge stale-base PRs without rechecking exact-head CI and current mergeability.
- No PR in this snapshot has been merged by this session. The existing strict auto-merge policy does not authorise these shared/UI/source/CI changes for automatic merge.
- No application changes from these PRs are deployed. The Cloudflare run above is the pre-PR current-main baseline.
- Keep #394 blocked on user reproduction; keep #414/#418/#419/#421/#428/#535/#536/#311 open until their remaining explicit acceptance conditions are met.

## Automatic PR merge expansion — PR #547 — 2026-12-17

- **Main merge:** PR [#547](https://github.com/guiltythreee/Limitless/pull/547) merged as `3b0c33c03001fbb759c0878cc8f3d746cca109c1`. It changed only the trusted auto-merge classifier and its unit tests; no application code or learner data changed.
- **Exact-head policy validation:** [Verified PR auto-merge run #50015780747](https://github.com/guiltythreee/Limitless/actions/runs/50015780747) passed the expanded 14-test policy suite. The refreshed [Agent PR evidence run #50016047269](https://github.com/guiltythreee/Limitless/actions/runs/50016047269) passed. Cloudflare Workers Builds passed for the PR, and post-merge [Cloudflare deployment #50016105163](https://github.com/guiltythreee/Limitless/actions/runs/50016105163) completed successfully on the merge commit with production route, assets, Bookkeys iframe and search-index verification.
- **New explicit allowlist:** isolated Maths Trainer tests, selected Bookkeys tests, four Lectern tests, selected P6 learning-player/CP tests, and two discipline tests that also require P6. Probability learning-intelligence changes require both Build Probability and P6; Metallurgy MT203 learning-intelligence changes require both Metallurgy Regression Tests and P6.
- **Fail-closed exclusions remain:** UI/visual changes, shared application architecture, workflows/infrastructure, authentication/security, storage/progress/rewards, backups/sync, generated exports, helper files and unmapped test/source paths remain manual.
- **Positive test-only proof:** expanded-path auto-merging was subsequently demonstrated by automatically merged PRs [#566](https://github.com/guiltythreee/Limitless/pull/566) and [#560](https://github.com/guiltythreee/Limitless/pull/560); exact validator/controller evidence is recorded in the latest reconciliation below.

## Earlier main and automatic test-only merge proof — 2026-12-17 (historical snapshot; superseded by the post-merge reconciliation below)

**Baseline at that snapshot:** `main` was `3e9d2e3c5d6a9474176c253ff4430eecf12b9cbe`. There were **10 open issues and 7 open PRs**. The open PR queue is #567 (Probability evidence gate), #568 (Node 24 auto-merge action maintenance), #550 (curriculum quality system), #553 (Content Engine PR delta report), #558 (Logical Reasoning README correction), #551 (shared answer/typing sounds), and #549 (Lean rank-nullity pilot). Older Probability candidates #546, #559 and #565 were closed unmerged and consolidated into #567; their refs were preserved. #562 was closed unmerged because merged PR #564 provides the safer separate-dispatcher architecture.

**Latest production verification:** Cloudflare deployment [#50041289606](https://github.com/guiltythreee/Limitless/actions/runs/50041289606) completed successfully on application commit `f675c55aa1aa676e7551cc992675f262677dd002`. Later current-main commits #552 and #560 change only an internal branch-inventory JSON and a Maths Trainer regression test; #564 changes workflow orchestration. Those changes do not alter deployed application/runtime assets.

**New verified automatic merge proof:** PR [#566](https://github.com/guiltythreee/Limitless/pull/566) added two whitespace-trimming cases to the existing Maths Trainer input-validation test file. Its exact-head Maths Trainer Regression Tests [#50041179909](https://github.com/guiltythreee/Limitless/actions/runs/50041179909) and Agent PR evidence [#50041179910](https://github.com/guiltythreee/Limitless/actions/runs/50041179910) passed. Trusted controller [#50041199926](https://github.com/guiltythreee/Limitless/actions/runs/50041199926) passed all 14 policy tests and explicitly logged that it merged validated head `18339168dbc8ae3d575d78443e62b1940333c52e`. Merge commit: `f675c55aa1aa676e7551cc992675f262677dd002`.

A second independent test-only PR [#560](https://github.com/guiltythreee/Limitless/pull/560) changed only `tools/math/tests/test-math-answer-validation.cjs`. Exact-head Maths Trainer Regression Tests [#50042110667](https://github.com/guiltythreee/Limitless/actions/runs/50042110667) and Agent PR evidence [#50042110783](https://github.com/guiltythreee/Limitless/actions/runs/50042110783) passed. Trusted controller [#50042098268](https://github.com/guiltythreee/Limitless/actions/runs/50042098268) approved the routine policy path and explicitly logged merging validated head `4a6641f9c6a81b6924662dfe09b9fa9f2040ce1b`. Merge commit on main: `3e9d2e3c5d6a9474176c253ff4430eecf12b9cbe`.

Together, #566 and #560 prove the expanded Maths Trainer test-only auto-merge path works end to end. They do not prove every newly mapped Bookkeys, Lectern, P6, Probability or Metallurgy path; each requires its exact path, exact-head required validator(s), Agent PR evidence and trusted-controller eligibility. All manual/high-risk exclusions remain unchanged.

**Probability follow-up:** [PR #567](https://github.com/guiltythreee/Limitless/pull/567) passed its corrected exact head `1abaebf52c6ea94125cab726eeb6bebe83aced5c`: Build Probability [#50042182431](https://github.com/guiltythreee/Limitless/actions/runs/50042182431), Content Engine [#50042182387](https://github.com/guiltythreee/Limitless/actions/runs/50042182387), shared study engine [#50042182465](https://github.com/guiltythreee/Limitless/actions/runs/50042182465), tooling/security [#50042182413](https://github.com/guiltythreee/Limitless/actions/runs/50042182413), navigation [#50042182476](https://github.com/guiltythreee/Limitless/actions/runs/50042182476) and Agent PR evidence [#50042198777](https://github.com/guiltythreee/Limitless/actions/runs/50042198777) passed. The branch was created from `711bc1e` and is **one commit behind current main** after #560, so update it and rerun affected checks before merge. Independent Probability subject review, Core cold-solving, theorem/solution/answer-key review and accessibility/first-use review remain incomplete. Keep #567 open and manual until those human gates are completed.

**Recovery policy:** Closed/superseded branches remain intact. No historical branch was deleted or force-updated by this reconciliation.


## Curriculum quality contract implementation and interim export reconciliation — 17 December 2026 (superseded by final publication below)

- **Current main:** `e4e0b24e4ab0a8cea46787dcc407b02d83011c80`. PR #570 merged as `6bcfa0bc3e2c7b7db9f894a66ddfa65d6915d6c0` (merged by the repository owner); PR #573 subsequently merged the Node 24 workflow maintenance.
- **Implementation:** [PR #570](https://github.com/guiltythreee/Limitless/pull/570) delivered the 17-parameter catalog mapped to nine profile groups, TypeScript profile contract, deterministic catalog/profile validation, source-only validation mode, regression fixtures and integration into the existing Content Engine report/workflow.
- **Five draft profiles:** Logical Reasoning (course), Quant Trading (applied programme), MT202 (applied module), Computer Science (resource directory) and Statistics (empty workspace). The final report records **5 profiles, 0 hard errors, 73 review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles, 0 certified profiles and 6 unprofiled registrations**. The 73 findings are deliberate human-review/evidence gaps, not CI failures. The Statistics scope-classification warning was corrected before the final report.
- **Exact-head validation:** 21 checks passed, 9 conditional checks were skipped, and 0 failed or remained pending. Content Engine unit fixtures, source-owned profile audit, integrated curriculum audit, generated Studies catalogue, content/search compatibility, affected discipline builds/type-checks, shared Studies engine, browser quality, workflow security and Agent PR evidence passed. Artifact: `curriculum-integrity-report.json` from Content Engine run #50046292227.
- **Duplicate-work reconciliation:** [PR #569](https://github.com/guiltythreee/Limitless/pull/569) and [PR #550](https://github.com/guiltythreee/Limitless/pull/550) were closed unmerged as superseded; their branches remain intact. The unique search-exclusion guard and workflow path coverage from #569 were ported into #570.
- **Production publication is not complete:** Cloudflare deploy runs [#50046730219](https://github.com/guiltythreee/Limitless/actions/runs/50046730219) and [#50046851898](https://github.com/guiltythreee/Limitless/actions/runs/50046851898) stopped at the export-freshness gate because the Probability `.source-commit` marker was stale. No production deployment occurred.
- **Generated export PRs awaiting manual review:** [#575 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/575), [#576 Statistics](https://github.com/guiltythreee/Limitless/pull/576), [#577 Probability](https://github.com/guiltythreee/Limitless/pull/577), [#578 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/578) and [#579 Metallurgy](https://github.com/guiltythreee/Limitless/pull/579). All five source publishers completed successfully; each export PR's Content Engine checks and latest Agent PR evidence passed.
- **Auto-merge boundary:** the trusted controller deliberately skips these generated-export PRs. Their output directories have no exact-path validator mapping in `.github/scripts/pr-automerge-policy.cjs`; adding the body opt-in marker alone would not make them eligible. Keep them manual unless the owner explicitly approves a policy change or manual merge.
- **Next publication step:** review and merge the five export-only PRs. Their merges will refresh all five source markers; then verify a new Cloudflare deployment and production routes/assets. Do not edit `.source-commit` markers by hand.
- **Remaining human curriculum work:** keep issue #535 open. The five profiles remain drafts; subject-owner review, authoritative references, accessibility, outcome-to-teaching/practice/assessment evidence and Core cold-solvability are not certified by deterministic CI.
- **Other open PRs remain separate:** #574 adaptive Maths Trainer evidence, #580 Probability source-backed evidence, #567 Probability evidence gate, #553 Content Engine PR delta report, #558 Logical Reasoning README correction, #551 shared sound feedback and #549 Lean rank-nullity pilot; #581 post-merge tracker reconciliation.


## Final curriculum-quality publication and Cloudflare deployment — 17 December 2026

- **Current main:** `f3ecc484a260b915ae580deba3c8766a168b6d2c`.
- **Merged implementation:** PR #570 merged as `6bcfa0bc3e2c7b7db9f894a66ddfa65d6915d6c0`. PRs #575 Linear Algebra, #576 Statistics, #577 Probability, #578 Logical Reasoning and #579 Metallurgy refreshed all five generated static exports. PRs #558, #580 and #581 also merged. Duplicate implementation PRs #550 and #569 remain closed unmerged with their branches preserved.
- **Curriculum quality report:** 5 profiles, 0 hard errors, 73 review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles, 0 certified profiles and 6 unprofiled registrations. Exact-head validation recorded 21 passed checks, 9 conditional skips and 0 failures. Findings remain human review evidence; they are not automatic certification.
- **Production deployment:** [Cloudflare run #50049246080](https://github.com/guiltythreee/Limitless/actions/runs/50049246080) succeeded on the current main commit. All five export freshness checks passed; Bookkeys production build, content registry/routes, Studies/navigation, search compatibility, Worker/static assets, Bookkeys production iframe and production search index checks passed. This is the verified production deployment after the curriculum contract merge.
- **Auto-merge boundary:** generated export directories remain outside the trusted auto-merge validator allowlist and were merged manually after their exact-head checks passed. Do not weaken the policy or add export-path mappings without a separate review.
- **Issue #535 remains open:** the metadata contract pilot is implemented, but subject-owner scope/reference approval, independent review, accessibility and Core cold-solvability remain human gates. The five profiles stay drafts.
- **Next curriculum layer:** [PR #582](https://github.com/guiltythreee/Limitless/pull/582) adds topic/concept, visual, worked-example, practice-progression and option-specific question evidence. Its Agent PR evidence passed, but its Content Engine check was cancelled after main advanced to `f3ecc`; update it to current main and rerun the exact-head workflow before merge.
- **Other open PRs:** #583 Maths Trainer adaptive evidence foundation, #582 topic/visual/question evidence, #553 Content Engine PR delta report, #551 shared sound feedback and #549 Lean rank-nullity pilot; #585 final curriculum-quality production reconciliation. There are 6 open PRs and 11 open issues.


## Post-PR #582 mainline status — 17 December 2026

- **Current main:** `f196daf07f5b73028de0eb6e86f885eca18cd75a`; PR #582 merged as `f196daf07f5b73028de0eb6e86f885eca18cd75a`.
- **Topic/concept and question-evidence layer:** exact-head PR #582 CI passed on `53a9a1f77b7d9cdd10f8a13f5b0ea9af887c8169`. The Content Engine artifact records 5 profiles, 0 hard errors, 76 profile review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles and 0 certified profiles. Topic-evidence gaps remain visible for Logical Reasoning, MT202 and Quant Trading; six registrations remain unprofiled.
- **Human-review boundary:** topic/source references, actual asset-file existence, visual accuracy, worked-solution correctness, practice suitability and independent Core cold-solvability remain separate gates. No profile is certified.
- **Next validation layer:** [PR #587](https://github.com/guiltythreee/Limitless/pull/587) is a draft dependency graph/invalidation implementation. Its exact-head CI and generated report review are not yet complete.
- **Production status:** the latest successful Cloudflare deployment is still [run #50049246080](https://github.com/guiltythreee/Limitless/actions/runs/50049246080) on commit `f3ecc484a260b915ae580deba3c8766a168b6d2c`, before PR #582. All five export refresh PRs #588–#592 were generated from the post-#582 source builds and are awaiting owner review/merge; no post-#582 production deployment is claimed.
- **Open work:** 11 issues and 10 PRs at this snapshot, including #587 (draft dependency/invalidation), #583 (Maths Trainer), #553 (Content Engine delta report), #551 (sound feedback) and #549 (Lean pilot). Five generated export PRs #588–#592 remain outside the trusted auto-merge allowlist pending owner review.


## Maths Trainer adaptive learning — issue #572 — 17 December 2026

- **Phase 1 — evidence foundation:** [PR #600](https://github.com/guiltythreee/Limitless/pull/600) merged. It adds versioned skill/family taxonomy, displayed-prompt identity and additive attempt metadata to the existing Maths Trainer.
- **Phase 2 — calibrated learner evidence:** [PR #640](https://github.com/guiltythreee/Limitless/pull/640) merged. The pure `tools/math/learner-model.js` API uses a Beta(2,2) prior, reports posterior uncertainty and partitions evidence by exact skill and difficulty band.
- **Phase 3 — first-use screening:** [PR #622](https://github.com/guiltythreee/Limitless/pull/622) merged. It adds an untimed 18-skill screen, pause/resume, skips, transparent observations and three-question confirmation. Screening misses alone do not diagnose weakness.
- **Phase 4 — adaptive exercise planner:** [PR #648](https://github.com/guiltythreee/Limitless/pull/648) merged to `main` as `08956d5ca579dd1673d47603a63ffe73e78662a1`. It adds a 12-question adaptive plan, per-strategy rationale and evidence-change explanations, exact taxonomy-targeted generation, unseen-family transfer safeguards, mixed-tier execution, and additive strategy metadata on existing attempts/runs. The planner balances remediation, transfer, maintenance, adjacent-tier progression and neutral evidence gathering.
- **Phase 4 exact-head validation:** final PR head `a89cee646adde72241a6d82db31626c44cc2b2ff` passed Maths Trainer Regression Tests [#50079294846](https://github.com/guiltythreee/Limitless/actions/runs/50079294846), Content Engine [#50079294915](https://github.com/guiltythreee/Limitless/actions/runs/50079294915), Site Navigation [#50079294777](https://github.com/guiltythreee/Limitless/actions/runs/50079294777), Agent evidence [#50079294880](https://github.com/guiltythreee/Limitless/actions/runs/50079294880) and Project status sync [#50079294860](https://github.com/guiltythreee/Limitless/actions/runs/50079294860). The later docs-only commits also passed Agent evidence and backlog sync. No unresolved review threads were present at merge.
- **Phase 5 — longitudinal progression and retention:** [PR #652](https://github.com/guiltythreee/Limitless/pull/652) merged as `0c36a15a1dab60ab53b6761babd6429eb216c392`. It adds a pure delayed-review scheduler and a Spaced retention check panel. Only exact-skill/exact-tier demonstrated competence with at least five distinct independent scored prompts and two available question families is eligible. Initial spacing defaults are 1, 7 and 30 days; each review has three fresh prompts, with the middle question requiring an unseen family. The interval advances only after three distinct independent scored answers across at least two families; incomplete/assisted/skipped/timed-out/repeated/fallback responses do not consume it. Completed-review metadata is additive to existing attempt/run history and survives the bounded run-summary window; no new storage key, database, dependency or generator was added.
- **Phase 5 exact-head validation:** head `9a544b3cf21f0d07083499f74473016b7dff891f` passed Maths Trainer Regression Tests [#50089444525](https://github.com/guiltythreee/Limitless/actions/runs/50089444525) (all 28 test files), Content Engine [#50089444443](https://github.com/guiltythreee/Limitless/actions/runs/50089444443), Site Navigation [#50089444554](https://github.com/guiltythreee/Limitless/actions/runs/50089444554), Agent evidence [#50089444420](https://github.com/guiltythreee/Limitless/actions/runs/50089444420) and Project status sync [#50089444502](https://github.com/guiltythreee/Limitless/actions/runs/50089444502). All passed. Direct desktop/mobile/keyboard/screen-reader review remains outstanding for Phase 6.
- **Phase 5 assessment/retention correctness follow-up:** [PR #659](https://github.com/guiltythreee/Limitless/pull/659) merged as `5ac89f7c17378a36e866b3d6dadc8661aca30c94`. Screening and confirmation responses now carry an explicit assessment-session identity; session counts and first/last practice timestamps exclude baseline assessment sessions. Delayed-retention eligibility uses a practice-only learner model and defensively excludes assessment rows, while first-use assessment evidence remains available to adaptive diagnosis/planning. Exact-head Maths Trainer Regression Tests [#50092674418](https://github.com/guiltythreee/Limitless/actions/runs/50092674418) passed all 28 test files; Agent evidence [#50092674438](https://github.com/guiltythreee/Limitless/actions/runs/50092674438) and backlog sync [#50092674437](https://github.com/guiltythreee/Limitless/actions/runs/50092674437) passed.
- **Diagnostic safeguards:** a provisional concern still requires at least five distinct displayed prompts, two independent incorrect prompts, two known question families and posterior probability of accuracy below 0.65 of at least 0.90. Repeated prompts count once; assisted/hinted answers, skips, timeouts and unknown outcomes are excluded. Slow accurate work is separate from conceptual correctness. No sibling/parent inference occurs.
- **Transfer safeguard:** recent-family coverage is built only from independent correct/incorrect observations. Assisted responses, hints, skips, timeouts and repeated prompt identities cannot consume an unseen-family slot. If the generator cannot produce a new prompt/family, the run marks the question as evidence gathering rather than claiming a transfer check.
- **Simulation evidence:** Phase 2 deterministic tests simulated 1,000 learners per cohort with 12 varied prompts: true accuracy 0.90 produced a 0.000 false-concern rate; true accuracy 0.45 produced a 0.527 concern-detection rate. These are synthetic policy checks, not real-cohort calibration.
- **Production:** Cloudflare deployment [#50087092848](https://github.com/guiltythreee/Limitless/actions/runs/50087092848) succeeded on main `6fee5b572d492a3ff1836b52866f171c3b227e3a`. Post-Phase-5 Cloudflare deployment [#50089949073](https://github.com/guiltythreee/Limitless/actions/runs/50089949073) succeeded on merge commit `0c36a15a1dab60ab53b6761babd6429eb216c392`; all deployment steps passed and the Math Trainer HTML plus retention-review.js were uploaded. Dedicated HTTP GET and learner-facing browser checks remain Phase 6.
- **Phase 6 automated data contract:** [PR #658](https://github.com/guiltythreee/Limitless/pull/658) merged as `55967e214616bfb184fd4a989e32c912c78e6f1e`. It verifies completed review summaries and attempt-level markers survive the existing MathStorage adapter, JSON serialization/deserialization and the additive import path; legacy progress files remain valid and the 500-run/5,000-attempt bounds are unchanged. Exact-head Maths Trainer Regression Tests [#50091388256](https://github.com/guiltythreee/Limitless/actions/runs/50091388256), Agent evidence [#50091388156](https://github.com/guiltythreee/Limitless/actions/runs/50091388156) and project sync [#50091388007](https://github.com/guiltythreee/Limitless/actions/runs/50091388007) passed. This verifies the serialization contract, not an actual browser download/upload round-trip.
- **Phase 6 documentation reconciliation:** this tracker/handoff update is submitted in [PR #661](https://github.com/guiltythreee/Limitless/pull/661); runtime code is unchanged.
- **Remaining:** Phase 6 direct browser/mobile/keyboard/screen-reader acceptance, actual browser export/download and import/upload round-trip, final learner-data preservation acceptance, and a dedicated production HTTP GET/smoke check for the Maths Trainer route. Manual UX review has not been performed; static regression tests are not a substitute.
- **Preservation:** no existing attempt history, localStorage/IndexedDB keys, import/export formats, XP/rewards, account state, Supabase records, routes or progress are deleted, rewritten or migrated. No new persistence key or cloud store is introduced. Existing generator IDs remain unchanged.
- **Handoff:** `docs/MATH_TRAINER_ADAPTIVE_LEARNING_HANDOFF_2026-12-17.md`.

## Open-source integrations and Lean — reliability audit and project to-do (17 December 2026)

**Audit baseline:** current-main pointer recorded in the tracker header: `4b37f15ba6ed80b5e5107040f455a3180a647f23`. The latest Cloudflare deployment attempt recorded there, [#50052493101](https://github.com/guiltythreee/Limitless/actions/runs/50052493101), failed safely at the Statistics export-freshness gate; this is a publication blocker, not evidence that the tooling integrations themselves failed. Do not bypass the export gate.

### Findings — verified repository state

- **Ten-tool adoption is real and merged.** PR [#501](https://github.com/guiltythreee/Limitless/pull/501) merged as `197c244a2545fe8300a12e7b264cb3441700a68d7`; the adoption release was deployed by Cloudflare run [#49533383211](https://github.com/guiltythreee/Limitless/actions/runs/49533383211). The ten groups and their intended boundaries are documented in `docs/OPEN_SOURCE_TOOLING_ADOPTION.md`: workflow security (actionlint/zizmor), web quality (axe/Lighthouse), maths answer comparison (Math-Verify/SymPy), document extraction (Docling/MarkItDown), EPUB validation (EPUBCheck/Ace), browser Python (JupyterLite/Pyodide), interactive maths (JSXGraph), animation (Manim), dataset cleaning (OpenRefine), and isolated coding agent (OpenHands).
- **The tools do not all run in production.** Pyodide and JSXGraph are static browser labs; JupyterLite and Manim are build/CI artifacts; Docling/MarkItDown, OpenRefine and OpenHands are local/authoring tools; actionlint/zizmor, axe/Lighthouse and the maths verifier are CI/authoring checks. This separation is intentional. The tools are not a second learner runtime, datastore, curriculum registry or question engine.
- **The follow-up hardening PR is merged.** PR [#517](https://github.com/guiltythreee/Limitless/pull/517) is closed as merged. It adds saved Light/Dark preference handling, keyboard-visible readouts and a production asset smoke contract for the two browser labs. Its PR description still leaves human visual review (including 200% zoom, contrast and screen-reader interaction) outstanding. The inspected adoption handoff still contains historical wording that calls this follow-up unmerged; treat that wording as stale. A post-merge Cloudflare run proving the new asset smoke against the current production deployment was not established by this audit.
- **Automated coverage now has a scheduled cadence.** The existing `.github/workflows/open-source-tooling.yml` runs lightweight checks weekly and heavyweight Docling/Manim/OpenHands checks monthly, with manual dispatch and explicit PR opt-in retained. Each run publishes a dated JSON/Markdown health artifact keyed to its exact commit and run ID; skipped checks are not reported as healthy.
- **The machine-readable integration inventory is now merged.** `tooling/integrations/registry.json` records ten adopted tool groups and the separate Lean pilot, with authoritative pin sources, ownership, contract tests, security boundaries, upgrade/fallback policy and evidence state. The standard-library validator runs in the existing tooling workflow.
- **No Dependabot configuration was found at the conventional `.github/dependabot.yml` path.** This is a path-specific finding, not a claim that no dependency-update automation or open update PRs exist: the live PR queue includes framework/Wrangler, Docling and other toolchain update work. Establish one canonical update mechanism after checking for any alternate configuration.
- **Math verification is deliberately bounded.** Math-Verify/SymPy compare parsed answer expressions and numeric values; they do not prove a derivation, validate all assumptions, establish question quality or replace expert review. The current tests are answer-comparison regressions, not a broad discipline benchmark with calibrated false-accept/false-reject rates.
- **Lean remains a separate author/reviewer pilot.** Issue [#536](https://github.com/guiltythreee/Limitless/issues/536) is open; PR [#549](https://github.com/guiltythreee/Limitless/pull/549) is open and not merged. It pins Lean 4.37.0 and Mathlib, maps the rank-nullity proof to the existing Linear Algebra lesson, and has exact-head build/axiom-audit evidence recorded in the PR. Its remaining acceptance gate is independent subject-expert review of the formal statement and assumptions. Lean is not a learner runtime dependency and must remain optional.
- **Known validation gaps remain explicit:** real PDF/OCR extraction review; native Windows/Docker Desktop OpenHands preflight and a model-backed first-use run; manual accessibility review of the browser labs; OpenRefine's internal/unversioned API compatibility on upgrades; JupyterLite's size/offline/cache/browser suitability before any production promotion; and review of generated Manim output before publication. These are not implied complete by the synthetic/CI tests.
- **No learner-data migration is required for this reliability work.** Keep the existing course-owned schemas, Cloudflare/Supabase boundaries, Bookkeys IndexedDB, local learner progress and current question IDs unchanged. Do not execute OpenRefine recipes against canonical data or expose private files/credentials to OpenHands.

### Project To-Do — integration reliability

1. [x] **Create one machine-readable integration registry.** Record each tool/group, exact direct and transitive version source, upstream project/revision, licence and model-licence caveats, execution boundary (CI/local/browser/production), owning path, consumer/call site, functional and contract tests, upgrade policy, security boundary, fallback/removal path, human acceptance gates, and last verified commit/run. Generate or validate the human-readable adoption summary from this source rather than duplicating version facts. Do not create a second curriculum or learner-data registry.
2. [ ] **Map every integration to a real contract test.** For each group, identify the user/developer outcome and a test that fails for a plausible broken implementation—not merely package installation. Cover input/output contracts, error handling, version mismatch, security boundaries and deterministic fixtures. Reuse the current runners and tests; do not add another test framework.
3. [x] **Add scheduled health checks.** Extend the existing open-source tooling workflow with a weekly scheduled run for all feasible lightweight checks and a separately gated cadence for heavyweight Docling/Manim/OpenHands jobs. Publish a dated health artifact/summary with per-integration Healthy / Needs attention / Degraded / Not run states, exact commit and run ID. A skipped or unrun tool must never be labelled healthy.
4. [ ] **Add vulnerability and upstream-drift monitoring.** Use the repository's existing dependency/security tooling where possible; inspect alternate update configuration before introducing another bot. Add OSV or equivalent dependency scanning for Python/npm and relevant container/action inputs, plus upstream release/version drift reporting. Alerts should create review work, not silently upgrade or auto-merge major versions.
5. [ ] **Define controlled update policy.** Keep direct dependencies and lockfiles reproducible; group low-risk patch/minor updates where safe, review major updates separately, and run the owning tool's functional + Limitless contract checks before merging. Keep Lean/Mathlib toolchain and dependency revisions compatible as a unit. Do not automatically merge mathematical verifier, document parser, container or security-boundary changes without their dedicated review.
6. [ ] **Close production and accessibility evidence gaps.** Confirm the #517 production asset smoke on a successful post-merge Cloudflare deployment; complete human keyboard, screen-reader, contrast, zoom and mobile review for the two browser labs. Keep JupyterLite and Manim non-production until their size, caching, offline, accessibility and first-use criteria are approved.
7. [ ] **Build a curated maths-verification benchmark.** Extend the current verifier fixtures across algebra, calculus, linear algebra, probability, number theory, complex numbers, inequalities and units. Include equivalent forms, domain/assumption-sensitive expressions, multiple valid answers, rounding/tolerance boundaries and near-miss incorrect answers. Track false acceptance and false rejection separately; require subject review of expected outcomes. Do not infer conceptual weakness from one failed or unusual question.
8. [ ] **Complete the Lean pilot's human gate.** Obtain independent review of the encoded theorem, lesson assumptions, Mathlib theorem use and trust/axiom boundary; record proof coverage and maintenance cost in issue #536. Only then decide whether to formalise another bounded unit.
9. [ ] **Keep the adoption record and project handoff current.** After each scheduled run or dependency update, record the exact commit, tool versions, passed/failed/skipped checks, outstanding human gates and next action in the registry and this tracker. Reconcile stale wording in `docs/OPEN_SOURCE_TOOLING_ADOPTION.md` so merged PR #517 is not described as pending.

**Recommended execution order:** registry and source-of-truth reconciliation → test/contract coverage map → scheduled health artifact → vulnerability/upstream monitoring → controlled updates → production/accessibility acceptance → maths benchmark and Lean expert review. Do not broaden the tool set until these maintenance controls exist.

**Registry delivery:** Merged in PR [#649](https://github.com/guiltythreee/Limitless/pull/649) as `6fee5b572d492a3ff1836b52866f171c3b227e3a`. It records ten adopted groups plus Lean as a separate unmerged pilot; the standard-library validator checks version-source paths/pins and regression tests cover invalid registry states. No runtime, data store, curriculum registry or test framework was added.

**Scheduled health implementation:** Weekly lightweight checks run at 06:17 UTC each Monday; monthly heavyweight Docling/Manim/OpenHands checks run at 06:47 UTC on the first day of each month. `integration-health-report` maps workflow results to Healthy / Needs attention / Degraded / Not run and uploads JSON/Markdown with the exact commit and run ID. A partial or skipped check cannot be Healthy; Lean remains Not run pending expert review. The registry records `scheduled_pending_first_run` until the first scheduled report exists.

**Reuse decision:** **Borrow.** Extend the existing adoption document, `.github/workflows/open-source-tooling.yml`, current tool-specific tests/lockfiles and Cloudflare post-deploy verification. No new runtime, data store, curriculum registry or test framework is justified. The registry is internal maintenance metadata only.


## Maths Trainer first-use assessment — Phase 2 — 17 December 2026

- **Status: merged and deployed.** PR [#622](https://github.com/guiltythreee/Limitless/pull/622) merged to `main` as `0a9e8d2f60f79abf930ab7ebdb36602c379e58bb`. The merge is included in the current mainline deployment source.
- **Implementation:** an untimed 18-skill first-use screening, pause/resume, explicit targeted confirmation, and separate additive local-storage/export-import records. A screening miss is only an observation. Provisional concerns require three distinct prompts, at least two question families, and at least two misses. Confirmation excludes previously seen prompt fingerprints across rounds.
- **Preservation:** uses the existing Math Trainer engine, skill taxonomy, game/navigation and storage adapter. No second learner model or datastore; no existing attempt, XP, rank, streak, reward, account or Supabase record is overwritten.
- **Exact PR-head validation:** all seven associated PR workflow runs completed successfully on head `00e96ecbdf158f6799f7626cead83d4b64c7c825`: Maths Trainer Regression Tests, Agent PR evidence gate (both runs), Site navigation contract, Content Processing Engine and Engineering Backlog sync (both runs).
- **Deployment recovery:** the first Cloudflare run after merge, [#50069509074](https://github.com/guiltythreee/Limitless/actions/runs/50069509074), correctly stopped at the export-freshness guard because the Probability export was stale. No guard was bypassed. The normal Probability publisher subsequently merged PR #608, refreshing the export. Cloudflare deployment [#50071275926](https://github.com/guiltythreee/Limitless/actions/runs/50071275926) then succeeded on main `f4d36c07ce3a8bde10fb2d6fa4e81b55aeba7327`.
- **Production evidence:** the successful deployment completed export freshness, Bookkeys build/staging, content registry and route validation, Studies/navigation, search compatibility, Worker/static asset deployment, Bookkeys route/static asset checks, Open Source tooling asset checks, Bookkeys production iframe browser test and production search-index verification. Wrangler serves repository-root static assets through the Worker; `tools/math/index.html` and `assessment.js` are present in the deployed asset tree.
- **Manual UX checks:** owner explicitly waived manual browser interaction, responsive-layout and accessibility review for this delivery. These checks were not performed and are not represented as CI evidence.
- **Handoff:** `docs/MATH_TRAINER_FIRST_USE_ASSESSMENT_HANDOFF_2026-12-17.md`.

## JavaScript framework, browser and runtime refresh — 17 December 2026

- **PR #630** consolidates the existing framework/runtime refresh onto current main. Source PRs #616/#617 are not treated as current-head validation.
- **Scope:** six Next.js workspaces (Linear Algebra, Logical Reasoning, Metallurgy, Probability, Statistics and Bookkeys) use Next.js `^16.5.2` (lockfiles resolve 16.5.3) and React/React DOM 19.3.1. Bookkeys and `tooling/web-quality` use Playwright 1.66.0. Statistics and Bookkeys gain committed lockfiles and lockfile-enforced `npm ci` installs.
- **Runtime boundary:** Probability's Node.js 26 compatibility job is non-publishing; Node.js 22 remains the publishing runtime. Wrangler action/CLI upgrades and TypeScript 7 remain excluded pending separate compatibility gates.
- **Reconciliation:** current `main` `0c36a15a1dab60ab53b6761babd6429eb216c392` is the first parent of the integration commit; the prior validated PR head is its second parent. The latest Maths Trainer retention work and integration registry/workflow were retained. The dependency refresh overlays only its reviewed paths, plus the synchronized Playwright registry pin.
- **Final code/config validation:** head `986731244a9302cc93f74a709b17ecc2ced17258` passed all applicable exact-head workflows: Linear Algebra #50090795483; Logical Reasoning #50090795364; Metallurgy regression #50090795263 and question-quality #50090795257; Probability (Node.js 22 and Node.js 26) #50090795265; Statistics #50090795376; Bookkeys #50090795355; shared study engine #50090795303; shared question-quality #50090795223; Content Processing Engine #50090795269; Open-source tooling #50090795226; Agent PR evidence #50090963691; Site navigation #50090392813. The integration-health report also passed. Bookkeys legacy preservation, persistence, PDF chapter tests, type-check, standard/production-path builds, asset-path checks, browser regressions and production-path iframe regression passed.
- **Resolved validation defect:** the newly merged mainline integration registry still pinned Playwright 1.56.1 after the web-quality package moved to 1.66.0. Updated the registry's version and source pins to 1.66.0; Python verifiers, registry tests and the full open-source tooling workflow then passed.
- **Expected skips:** publisher jobs were skipped on the pull-request event; heavyweight manual tools and OpenHands runtime remain behind explicit opt-in. No production deployment occurred.
- **Preservation:** no learner-facing content, generated exports, Supabase records, accounts, localStorage/IndexedDB data or progress records are modified. No production deployment or data migration is intended by the dependency refresh.
- **Post-merge:** verify normal CI and Cloudflare release workflow independently. Do not represent a skipped PR publisher as a production deployment.


## Static export architecture review — project to-do (17 December 2026)

**Status: inventory and architecture comparison complete; PR #707 merged as `f5f06cb`; export refreshes #716, #718, #719 and #720 merged; post-merge Cloudflare deployment #50113428828 succeeded after the Logical Reasoning export refresh merged.** Handoff: `docs/STATIC_EXPORT_ARCHITECTURE_REVIEW_HANDOFF_2026-12-17.md`.

Determine whether independently generated module exports are required, whether their build/publication pipeline can be simplified, or whether a different delivery model would be safer. Stale-export deployment blocks expose source/export drift as an operational cost, but do not prove that exports are architecturally wrong.

- [x] Map all five module source workspaces to their generated export, freshness marker, publisher workflow, production consumer and Cloudflare route/asset.
- [x] Establish why each export exists: all five generated route trees are required by the current Cloudflare asset contract; committing those generated files is not proven to be a technical requirement.
- [x] Compare keeping separate exports, simplifying shared orchestration, and replacing exports with unified source-build delivery.
- [x] Evaluate reliability, CI/build cost, tracked artifact size, cache/version skew, rollback, module ownership and developer maintenance using repository and Cloudflare documentation evidence.
- [x] Recommend option B (reusable publisher) as the first reversible migration; retain option C as a non-production prototype until measured and approved.
- [x] Preserve the existing production routes/assets and learner-data boundaries; this review made no application, data or production configuration changes.
- [x] Keep freshness checks fail-closed; the post-merge deployment #50113428828 succeeded after the Logical Reasoning refresh; the guard remains fail-closed.
- [ ] Add tests proving source changes reach the exact assets served by Cloudflare; verify production after each migration step.

**Boundary:** internal architecture work, not curriculum work. Do not expand courses, hand-edit generated exports, bypass freshness checks, or change hosting incidentally. Keep current release behavior until a tested replacement is approved.

**Comparison complete:** the linked handoff records the source/build/export/consumer path, current 38.0 MB tracked footprint, observed build workflow durations, the A/B/C trade-offs, the `Borrow` decision and a reversible sequence. PR #707 is merged; export refreshes #718/#719/#720 are merged. Deployment #50113060696 correctly detected the Logical Reasoning dependency update from PostCSS 8.5.34 to 8.5.35, which had not yet been exported. PR #716 subsequently merged the refreshed Logical Reasoning output as `275a86e`; Cloudflare deployment #50113428828 then succeeded.


## Static export architecture review — inventory checkpoint (17 December 2026)

**Status: inventory and comparison complete; PR #707 merged; refresh PRs #718/#719/#720 merged; deployment #50113428828 succeeded after PR #716 refreshed Logical Reasoning.** Handoff: `docs/STATIC_EXPORT_ARCHITECTURE_REVIEW_HANDOFF_2026-12-17.md`. PR #670 established this project and is merged as `99f4a3233639e99b34279d71b9ffc724384405a0`.

Initial inspection maps five source workspaces to five generated root asset directories. All five apps use Next.js static export; Cloudflare Workers Static Assets serves the repository root, and the Worker delegates ordinary requests to `ASSETS.fetch`. The root Studies catalogue is separately generated from source-owned registrations and links into these module routes.

At the original inventory checkpoint all five markers pointed to `300c0ccd`. Current markers after the latest export refreshes are Probability `eda4b622`, Logical Reasoning `5484223e`, Statistics `300c0ccd`, Linear Algebra `f5eb4d56`, and Metallurgy `af306e41`. Deployment #50113060696 detected the stale Logical Reasoning marker because the PostCSS patch changed its package manifest/lockfile. PR #716 refreshed that export and merged as `275a86e`; deployment #50113428828 then passed. Current generated output totals 38,025,415 bytes across 447 tracked files; Probability accounts for 29,768,254 bytes.

**Early distinction:** static build output is required by the current Cloudflare asset-serving contract, but it is not yet proven that those generated files must be committed to Git. The five publishers repeat similar artifact/branch/PR mechanics, which is a candidate for reuse. No architecture choice or production behavior change has been made.

**Next:** finish exact-version verification in PR #707; then reconcile module workflow input filters and compare CI build-and-stage with reusable publisher extraction. Keep the existing freshness guard fail-closed until a replacement is proven.


### Immediate asset-packaging remediation (17 December 2026)

The first Cloudflare asset-manifest audit found build-only workspace files and Bookkeys Next.js cache/output paths in the upload list. PR #704 merged missing source-workspace, nested .next-cache and .source-commit exclusions. Deployment #50105110940 subsequently passed all ten module routes and all twelve excluded source/cache/marker paths, confirming the earlier unpinned HTTP 200 was transient propagation/version skew. Deployment #50106649629 then passed all 20 deployment steps. Generated module exports remain intact.


## Maths Trainer Phase 6 — production acceptance closeout — 17 December 2026

- **PR #696 merged:** `cb61f80087729b4fe6ea01598baeace78fb3dc1b`. The browser acceptance suite now exercises the real progress export/download, import/upload, duplicate-import idempotency, and post-reload persistence path, including retention metadata and preservation of existing destination records.
- **Root cause:** Supabase's initial signed-out session callback was incorrectly treated as an explicit account sign-out. That path moved unowned local-first progress into a guest queue and cleared the active localStorage records. The corrected initial signed-out path leaves unowned records active; explicit sign-out still isolates account-owned records, and subsequent sign-in retains the existing guest-import confirmation flow.
- **Exact-head validation:** Maths Trainer Regression Tests [#50104306999](https://github.com/guiltythreee/Limitless/actions/runs/50104306999), Bookkeys TypeScript Migration [#50104306867](https://github.com/guiltythreee/Limitless/actions/runs/50104306867), and Open-source tooling validation [#50104307494](https://github.com/guiltythreee/Limitless/actions/runs/50104307494) passed.
- **Deployment:** Cloudflare attempt [#50104306989](https://github.com/guiltythreee/Limitless/actions/runs/50104306989) stopped at the fail-closed stale Probability export guard. After generated exports were refreshed, deployment [#50106649629](https://github.com/guiltythreee/Limitless/actions/runs/50106649629) passed all 20 deployment steps. Its production Playwright suite passed both the browser backup round-trip/reload persistence test and mobile keyboard assessment test against the deployed Worker.
- **Follow-up PR #714:** adds diagnostics to the existing browser test while keeping the persistence assertion strict. Exact-head Maths Trainer tests passed [#50105998683](https://github.com/guiltythreee/Limitless/actions/runs/50105998683); its Agent PR evidence gate initially failed due to incomplete description evidence. The description has been updated; the new gate result is pending. This test-only diagnostic PR is not required for the merged runtime correction and remains unmerged.
- **Remaining human acceptance:** screen-reader and full manual accessibility review remain outstanding.


### Exact-version production verification (PR #707)

PR #707 captures the deployed Worker version and pins all post-deploy HTTP verifiers, production search checks and Playwright contexts to that version. The prior Maths Trainer backup/restore failure was a separate local-first persistence bug in the initial signed-out Supabase callback; the corrected mainline behavior is documented in the Maths Trainer Phase 6 closeout above, and deployment #50106649629 passed the browser backup/restore and mobile keyboard tests. PR #707 does not change learner-data code; it makes deployment verification version-consistent.

The deploy workflow previously ignored changes to its own workflow file. PR #707 removes that self-ignore so merging a deployment-workflow change triggers the production release path and exercises the new version-pinned checks.


## Static export build-and-stage prototype — execution checkpoint — 17 December 2026

- PR #729 merged; the reusable Statistics publisher is now on main. PR #737 corrected its immutable reusable-workflow reference.
- PR #736 owns the isolated build-and-stage experiment. Its branch is rebased onto main commit 0b89118b7ebf6f71a48fd7e9ea429cf6a2a08b91; current prototype head is ce7f255700dca4d250bdc5e64deb1562cd56b204.
- The prototype builds all five module workspaces in parallel with their existing module-specific regression suites, then assembles a temporary asset tree from the root site, Bookkeys, regenerated Studies catalogue, freshly built module outputs, and a content/search index generated against those fresh outputs. It validates root assets, module routes, shared runtime references, source/cache exclusions, and performs a Wrangler dry-run only. No Cloudflare deployment action, production credential, production config edit, generated export replacement, or marker change is included.
- First run #50117896618 exposed two harness defects, not application defects: route checks ran from the repository root instead of the module workspace, and Statistics type-check ran before its existing Next.js build bootstrap. Both were corrected. The current exact-head run is https://github.com/guiltythreee/Limitless/actions/runs/50119306240; matrix jobs are queued at this checkpoint.
- Current freshness state: Probability and Logical Reasoning markers are stale against Supabase source changes; Statistics marker is stale against its build-workflow change; Linear Algebra and Metallurgy markers match their guarded inputs. Refresh PRs #744 and #746 are open. Statistics refresh PR #748 is held because repeated builds change the Next.js build ID/HTML despite unchanged module source inputs; do not merge that generated snapshot until reproducibility is resolved. The production freshness guard remains fail-closed.
- Next gate: finish the prototype run, inspect the staged artifact and Wrangler dry-run output, record file count/bytes/build durations, and test repeat-build reproducibility. Then assess version skew and rollback separately before recommending any production migration.


## Static export prototype — latest validation — 17 December 2026

- PR #749 merged the Statistics deterministic build-ID contract. It derives LIMITLESS_BUILD_ID from the Statistics source tree, shared tree, Statistics build workflow, reusable publisher workflow and publisher contract test. The main-branch Statistics run #50120967169 passed its clean repeat-build determinism check, type-check, static route verification and export upload; its publisher job also succeeded.
- The prototype independently reproduced the original nondeterminism before the fix, then passed its strict byte-for-byte clean rebuild comparison after using the merged build-ID contract. The first and second Statistics manifests are identical.
- Prototype run #50121579559: Probability, Logical Reasoning, Linear Algebra, Metallurgy and Statistics build/test jobs all passed. Statistics repeat-build check passed. The final root-asset assembly job is queued; Wrangler dry-run and stage metrics are not yet confirmed.
- The stage job's previous attempt exposed that Studies registration/catalogue generation imports the source workspaces. The prototype now generates the catalogue while source workspaces are present, assembles the fresh static outputs, builds content/search indexes from the staged tree, then validates those indexes against source registrations from the workspace.
- PR #754 is the new deterministic Statistics export refresh, with marker updated to main source commit 4605de4d359b6a78956ac14ae0efb1033ae254fa and build ID statistics-c173f41a155097327d4f. It is awaiting PR checks. Old nondeterministic PR #748 and duplicate implementation PR #751 were closed without merging.
- Freshness: Probability, Logical Reasoning, Linear Algebra and Metallurgy markers match their guarded inputs. Statistics becomes current when PR #754 merges. Production deployment remains on the normal fail-closed path; the prototype never deploys.

## Current PR backlog and deployment checkpoint — 17 December 2026

**Baseline before this reconciliation:** `c4e4f68b0abb2333449e981582a9205151622fba`. This section supersedes older open-PR/export counts above; earlier entries remain historical records.

- **Merged since the earlier checkpoint:** PR #713 (Bookkeys/Lectern local-only cloud-sync guard), #737 (Statistics publisher pin correction), #740 (Math Trainer storage-failure warning/retry), #747 (CP local progress backup), #749 (deterministic Statistics Next.js build ID), #744 and #746 (fresh Logical Reasoning and Probability exports), and #754 (fresh Statistics export). PR #754's source marker is `4605de4d359b6a78956ac14ae0efb1033ae254fa`; source run #50120967169 passed two clean builds with byte-identical exports.
- **Production deployment:** Cloudflare deployment run #50122391969 is queued after PR #754. PR #713's client-side local-only guard is not production-verified until this deployment passes. Its PostgreSQL trigger in `supabase/schema.sql` is not automatically applied by Cloudflare and still requires a live Supabase migration; until then, older clients are not fully blocked server-side.
- **Generated export hold resolved:** PR #748 was closed because the Statistics export changed only its Next.js build ID/HTML while module source inputs were unchanged. PR #749 made the build ID deterministic and added a repeat-build comparison; the new Statistics export was then published and merged as #754.
- **PR automation corrections in flight:** the next current-main policy PR corrects literal newline output in the queue summary, stops treating all `.ts` metadata as UI, maps the Math Trainer Playwright diagnostic spec to its existing exact browser workflow, and separates per-PR policy-test concurrency from the trusted-main queue. This should re-evaluate Probability PR #611 and Math Trainer test PR #714 with their owning validators; it does not weaken high-risk holds.
- **Dependency blockers:** TypeScript 7.0.2 updates in #681, #683 and #692 fail because the test loader/reward tests depend on compiler API symbols no longer exposed by that package. #680 is intentionally held to avoid a split TypeScript major baseline. Node typings, jsdom and pdfjs updates are being rebased/revalidated after main moved.
- **Research verification:** #738 adds pinned-source provenance checks, but it does not prove semantic correctness or run a second AI verifier. Its independent semantic review remains a separate acceptance gate; do not claim hands-free semantic verification.
- **Other intentional holds:** #735 and #702 remain drafts; #736 is an isolated static-export staging prototype awaiting full five-module builds, artifact inspection and Wrangler dry-run; #711, #551 and #549 require their respective browser/accessibility/formal-methods review; broad CI/toolchain and curriculum-source changes remain fail-closed until exact-head validation and their specific review gates pass.

**Engineering Backlog Project #1:** issue #733 owns the historical backfill. The reconciliation workflow adds only missing open issue/same-repository PR node IDs, leaves existing card fields untouched, runs once on the merge push, and then runs daily. This is an idempotent view refresh; GitHub Issues/PRs remain the source of truth.

## Engineering Backlog Project #1 — verified historical backfill — 17 December 2026

- PR #757 merged as `bca5ee264f5f478c4f6d8b07fe150fa957a6b760`.
- Trusted-main run [#50123823935](https://github.com/guiltythreee/Limitless/actions/runs/50123823935) completed successfully: 16 eligible open issues + 30 eligible same-repository open PRs = 46 eligible items; 32 were already present and 14 missing cards were added. Existing card fields/statuses were preserved.
- Project #1 therefore contained 46 eligible active work items at this reconciliation checkpoint. The script completed all pagination and insertion steps successfully.
- Remaining #733 acceptance item: independently read back Status values for #535, #418, #414, #394 and #311. Do not mark #733 complete until those values are checked and the next scheduled run is confirmed healthy.



- **Independent-review runtime:** Existing OpenHands Agent Canvas is local-only and receives no GitHub credentials; its CI job is a container smoke test, not a model-backed review. No hosted reviewer endpoint/credential is configured. Full unattended semantic verification remains blocked pending an approved runtime/credential; see issue #715 and the AI-agent research verification handoff.

## Internal Development Dashboard — issue #721 (18 December 2026)

**Status:** product-first dashboard merged and deployed. The original owner-only engineering dashboard shipped in PR [#767](https://github.com/guiltythreee/Limitless/pull/767). The corrected product-progress experience shipped in PR [#791](https://github.com/guiltythreee/Limitless/pull/791). The Probability export freshness blocker was resolved through [PR #793](https://github.com/guiltythreee/Limitless/pull/793).

**Dashboard entry:** `/internal/dev-dashboard/` on the production Limitless origin. The route remains unlisted from learner navigation; bookmark it for direct access. API authorization, not route secrecy, is the security boundary.

### Product overview

- **Courses:** all 11 registered Studies disciplines from `shared/studies/registrations.ts` and `studies-catalog.js`, with taxonomy readiness, course units, capabilities and canonical lesson denominators where available.
- **Expandable curriculum explorer:** the canonical taxonomy currently exposes 2 directories, 5 top-level disciplines, 14 branches, 49 subjects and one learning tool. All 11 registered disciplines match a taxonomy node; each node and registered course unit is independently expandable, with global Expand all / Collapse all controls.
- **Separate learning tracks:** Competitive Programming Learning Centre from `LIMITLESS_STUDY_PROGRESS_TRACKERS` (30 modules, three checkpoints).
- **Roadmap:** planned academic subjects from `shared/studies/academic-taxonomy.json` that do not yet have registered course owners.
- **Integrations:** the existing `tooling/integrations/registry.json`, component/version metadata, contract-test references, owner paths, security boundaries and human acceptance gates. Health is projected from the latest main-branch Open-source Tooling Validation jobs. A contract test keeps the dashboard's job mapping aligned with `tooling/integrations/write_health_report.py`, including weekly/monthly conditional scans.
- **Platform systems:** latest production deployment evidence for Cloudflare Worker/static assets, Bookkeys, Maths Trainer, Studies/content registry, site search and open-source tool routes.
- **Engineering activity:** issues, PRs, exact-head checks, recent merges and deployment history remain available below the product overview.

### Progress semantics and known gaps

The dashboard does not invent completion percentages. Only **3 of 11** registered Studies disciplines currently expose a shared lesson completion denominator in the generated catalogue. The tree renders every declared taxonomy node and registration-backed course unit; it does not fabricate lesson/section children where the discipline-owned registration has not declared them. Issue #535 remains the owner for the topic/lesson evidence maps needed to expose deeper source-backed sections. The other courses show their taxonomy readiness and registered structure, with the missing denominator explicitly labelled. Some programmes are multi-course or non-lesson directories and need their own source-owned coverage ledger. Taxonomy values such as `published` or `partial` are readiness labels, not academic certification or learner mastery.

Use issue [#535](https://github.com/guiltythreee/Limitless/issues/535) for the repository-wide curriculum scope/coverage audit and future discipline-owned evidence ledgers. Do not create a second curriculum registry or manually maintained dashboard database.

### Access, security and privacy

- Existing Supabase browser session is validated server-side through Supabase Auth; the returned immutable user UUID must match `DASHBOARD_OWNER_USER_ID`. Missing/invalid sessions return 401; authenticated non-owners return 403.
- GitHub reads remain server-side with the existing repository-scoped `GITHUB_READ_TOKEN` (Actions, Commit statuses, Issues and Pull requests: read). Public repository contents and public check-runs are fetched anonymously; no Contents permission was added.
- The browser receives no GitHub token, owner UUID, service-role key or Worker secret. API is same-origin, GET-only and `private, no-store`.
- No learner progress, Supabase user-progress rows, Bookkeys uploads/local files, private account data or write operations are accessed.

### Validation and production deployment

- Product dashboard PR [#791](https://github.com/guiltythreee/Limitless/pull/791) merged as `fc4765b015c7398638a7bed0bcdc00ab9418a040`.
- Expandable curriculum explorer PR [#802](https://github.com/guiltythreee/Limitless/pull/802) merged as `b0770fa782f40310346eaa17b62f2e29f7e1c30b`.
- Cloudflare deployment [#50322474974](https://github.com/guiltythreee/Limitless/actions/runs/50322474974) succeeded with Worker version `c653c334-ca47-4f58-9bc8-c97e0fc20e73`. Production subsystem smoke checks passed.
- Dashboard Worker/UI/Playwright exact-head run [#50322946974](https://github.com/guiltythreee/Limitless/actions/runs/50322946974) passed on the test-correction branch; PR [#803](https://github.com/guiltythreee/Limitless/pull/803) is the test-only correction carrying that exact passing test run into `main`.
- Probability export refresh PR [#793](https://github.com/guiltythreee/Limitless/pull/793) merged as `d6bf928163b8209254673e14372fc5625d0cac38`. It updated the stale Probability export marker to source commit `c358e09d1a9ae9a7bf010227e367c66442cb1c86`.
- Exact-head dashboard Worker/UI/Playwright suite [#50315670543](https://github.com/guiltythreee/Limitless/actions/runs/50315670543) passed; Content Processing Engine [#50315670512](https://github.com/guiltythreee/Limitless/actions/runs/50315670512) passed; corrected Agent PR evidence [#50315913862](https://github.com/guiltythreee/Limitless/actions/runs/50315913862) passed.
- Probability export source build [#50315825805](https://github.com/guiltythreee/Limitless/actions/runs/50315825805) passed; export PR checks and Agent evidence passed.
- Production deployment [#50316715961](https://github.com/guiltythreee/Limitless/actions/runs/50316715961) succeeded. Deployed Worker version: `81b76151-d21a-4374-b968-ed021ffa6004`.
- All five academic export freshness checks passed. Production verification passed for 11 module/dashboard routes, anonymous dashboard denial, private/no-store headers, POST rejection, excluded source/build paths, Bookkeys routes and iframe, Maths Trainer persistence/mobile flow, open-source tool routes and the 301-document production search index.

**Remaining owner acceptance:** the owner previously opened the original dashboard successfully. Refresh the existing bookmark while signed into the intended Limitless account and confirm the new course/integration overview is visible. Do not share secret values.

**Reuse decision: Borrow.** Reuse the canonical Studies catalogue/taxonomy, generated CP progress tracker, integration registry and existing health-report job contract, Cloudflare deployment smoke checks, Supabase session and current Worker. No new framework, database, auth provider, external dependency or learner-data path was added.

## Historical: Copilot-based semantic-review proposal (18 December 2026; retired 19 December)

> Historical record only. The Copilot-dependent reviewer described below was removed by PR #849. No semantic-review workflow, CLI, entitlement, token, secret or Copilot-specific permission is active or required on current main. This section is retained as an audit trail, not an operating instruction.

- PR #799 originally introduced a trusted-main workflow named `Independent semantic review`, using the Copilot CLI and a dedicated exact-head check. The original design used API-only PR evidence and did not execute PR-controlled code.
- The reviewer was intended as a secondary semantic signal; it was not proof and could not replace human review for security, privacy, data-loss, licensing, architecture or irreversible decisions.
- The reviewer could not run successfully in this personal repository without a Copilot entitlement. No paid entitlement or token was configured.
- PR #849 retired the unavailable reviewer and removed its workflow, implementation and tests. Deterministic Agent PR evidence, exact-head module/browser/security validators, reuse evidence and explicit human-review holds remain the active approach.

## Copilot dependency retirement — completed 19 December 2026

- **Completed by:** PR #849, merged on 19 December 2026. The Copilot semantic-review workflow and implementation/tests are removed; no Copilot token, secret, paid entitlement or permission is required.
- **Superseded work:** PRs #847 and #848 were closed unmerged. PR #850's alternative approval-gate proposal was also closed unmerged as superseded. PR #788 remains only as a historical proposal, not an active dependency.
- **Remaining cleanup:** PR #862 removes the stale dispatcher event, obsolete Open-source tooling path filters and actionlint permission-scope suppression, and labels historical notes accurately. It remains a separate high-risk workflow PR requiring human review.
- **Compatibility:** `.github/workflows/verified-pr-auto-merge.yml` retains an exclusion for the legacy `Independent semantic review` check name so historical failed results on older PR heads cannot block current deterministic validation. This is not an active check or dependency.
- **Security boundary:** PR #823 changes trusted auto-merge policy mappings and remains manual-review-only. High-risk workflow, infrastructure, persistence and policy changes are not made auto-merge eligible to compensate for the removed reviewer.
- **Current verification:** exact-head Agent PR evidence and deterministic validators remain active. No model-generated semantic PASS is claimed.

## Network resilience — active implementation (19 December 2026)

**Tracking issue:** [#699 — Build a resilient loading and network-recovery experience across Limitless](https://github.com/guiltythreee/Limitless/issues/699).  
**Implementation:** [PR #860 — Metallurgy partial-content recovery and retry](https://github.com/guiltythreee/Limitless/pull/860).  
**Base:** `7dc05129ff51d02abcafa8b5abec6135bcea3060`. **Backup:** `backup/network-resilience-before-metallurgy-retry-20261219`.

### Current milestone

- Reuses Metallurgy's existing course content index, loader, shared React hook, content panels, React/jsdom test stack and CI workflow. No new dependency, global query cache, service worker, cache policy or storage contract.
- Indexed lesson/example fetch failures and invalid content are no longer silently converted to `null`/`[]`. Successfully loaded and compiled-in topic content is retained; failed topics are reported with actionable retry.
- The shared hook exposes manual retry and retries when the browser emits `online`; cancelled attempts cannot update the current view.
- MT200 paper-count failures are no longer represented as zero. Weak-area/mastery views show an explicit unavailable state and retry rather than producing false totals.
- Added loader partial-failure/recovery and hook retry tests; extended the existing content-panel retry test; wired the resilience test into Metallurgy CI.
- No learner data, storage keys, question IDs, Supabase records, Bookkeys/Lectern data, generated exports or production configuration are changed.

### Validation still required

Run the new resilience test, existing lesson-content/content-panel tests, Metallurgy regression suite, TypeScript/build checks and exact-head CI. Browser throttling/offline and reconnect acceptance remain unverified until a real browser run. This milestone is route-owned recovery, not a global network layer.


## Calculus depth acceptance checkpoint — 20 December 2026

**Current code baseline:** `fcd09fe95506dc5a78255f2c9aaa07555cb6c8fc` (PR [#944](https://github.com/guiltythreee/Limitless/pull/944), merged). **Backup before follow-up:** `backup/calculus-13-topic-acceptance-20261220`.

- PR #944 completed the additive depth pass: all 13 published Calculus topics now have a `Go deeper` section and at least 10 hidden-answer practice problems. Its five PR-head checks (Content Processing Engine, Site-wide Search Validation, Site navigation contract, Agent PR evidence gate and backlog sync) passed. The subsequent main-push Site navigation contract also passed.
- Read the five new depth modules (`taylor.mjs`, `partials.mjs`, `multiple.mjs`, `vector.mjs`, `odes.mjs`) and the renderer. Sampled numerical derivations and formulae were internally consistent; this is a focused verifier pass, not a full subject-matter certification.
- The existing `calculus/calculus-depth.test.mjs` checked minimum length, section count, practice count, answer presence, balanced TeX delimiters and renderer wiring. It did **not** assert that every published topic has a depth entry, and the Content Processing Engine workflow did not execute this test. The follow-up branch `fix/calculus-depth-coverage-ci-20261220` adds the missing exact-set assertion and wires the test into the existing `.github/workflows/test-content-engine.yml` path. It also corrects the stale learner-facing hero copy, which described only limits, continuity and derivatives despite the now-expanded 13-topic course.
- Remaining curriculum acceptance: no Calculus-specific canonical coverage ledger/evidence packet was found in the current `calculus/` tree; PR #944 did not attach a framework-to-outcome/lesson/example/practice map or an independent core-problem solvability review. The Curriculum Design Standard requires those for a material curriculum extension. Do not infer pedagogical completeness from content volume or structural CI.
- Remaining user-experience acceptance: rendered KaTeX output, mobile layout, keyboard/screen-reader navigation and direct first-use completion have not been verified in a real browser. The connected browser context was unavailable during this audit. Production route verification is also not current evidence: the latest known Worker remains `e31fea6e-f3c8-4ad8-803e-7fdec205605f`, and no live GET smoke or production release was performed.
- Next action after the coverage-CI PR: obtain a real browser run for the Calculus first-use path and review the canonical topic scope against applicable university/textbook references. Keep the core lesson as the primary path and retain deeper material as optional progressive disclosure.

## Production release authorization — 20 December 2026

- Current main `.github/workflows/deploy-cloudflare.yml` has `workflow_dispatch` as its only production-release trigger and the deploy job is restricted to `refs/heads/main`.
- PR [#940](https://github.com/guiltythreee/Limitless/pull/940) adds the additional event-level guard (`workflow_dispatch` plus `main`) and aligns existing security/route contract assertions. Its exact-head automated checks passed, but the PR has no independent human review submissions and remains open. Do not merge it until that review exists.
- No production dispatch, rollback or Cloudflare Worker configuration change is authorized or has been performed. Production smoke verification remains unconfirmed.


### Calculus coverage PR evidence-gate correction — 20 December 2026

- PR #945's implementation checks passed on head `929d1d3686f7d6bfe4e8fccc97a635d424885e0f`, including the Content Processing Engine run of `node calculus/calculus-depth.test.mjs` and the site-navigation, worker/UI, browser-quality, EPUB, JupyterLite, workflow-security, Python-verifier, OSV differential and integration-health checks.
- The Agent PR evidence gate failed because the PR body did not use the parser's required plain `Scope:`, `Evidence:`, `Architecture reuse:`, and `Decision:` fields, and lacked a prose validation-evidence paragraph after the checklist. The body has been corrected. Re-running the old job re-used its original event payload, so it repeated the old failure; a new synchronize event is required to validate the corrected body.
- Backup branch `backup/calculus-coverage-ci-tested-20261220` preserves the successfully validated implementation head before this documentation-only trigger commit. No implementation code is changed by this checkpoint.


## Cross-section offline downloads platform — 22 December 2026

**Tracking issue:** [#697](https://github.com/guiltythreee/Limitless/issues/697).  
**Current handoff:** [OFFLINE_DOWNLOADS_PLATFORM_HANDOFF_2026-12-22.md](OFFLINE_DOWNLOADS_PLATFORM_HANDOFF_2026-12-22.md).  
**Baseline:** `ace4741ce9ccc04d63059f5fce180740140f5478`.

The existing offline work has expanded since the original 17 December tracker entry. Preserve and integrate, do not replace:
- Codeforces offline problem library — merged PR [#1011](https://github.com/guiltythreee/Limitless/pull/1011).
- Math Trainer offline pack — merged PR [#1032](https://github.com/guiltythreee/Limitless/pull/1032).
- Guesstimation standalone export — merged PR [#1047](https://github.com/guiltythreee/Limitless/pull/1047).
- Calculus and Game Theory standalone exports — merged PR [#1056](https://github.com/guiltythreee/Limitless/pull/1056).
- Shared standalone HTML exporter — `shared/offline/standalone-export.js`.

**Reuse decision:** Borrow the existing module-owned package stores/workers and shared standalone exporter. The remaining platform gap is a federated Downloads UI and adapter contract; do not create a second package database, global service worker or generic cache that absorbs module-owned data. Codeforces and Math Trainer are the first adapters. Standalone HTML exports remain browser-managed files unless a deliberate import/index experience is separately implemented.

**Next action:** implement the shared Downloads view and adapter contract against Codeforces and Math Trainer, without changing their package formats or learner-data stores. Then audit the academic modules for stable portable content IDs and dependency closure before selecting topic-level packs. Follow the section adoption register and exact offline acceptance gates in the handoff.

**Privacy/release constraints:** Bookkeys original books and Lectern source PDFs/reading records remain device-local; never put them in shared Cache Storage, server packages, telemetry or cloud sync. Keep auth/private responses, cloud-sync state and learner progress out of static package caches. Codeforces Judge0 execution remains online-only. No new paid service, hosted compiler, production deployment, destructive migration or learner-data migration is authorized by this checkpoint.

## Interdisciplinary Exploration and academic classification — 2026-12-22

- Implementation branch: `feat/interdisciplinary-exploration-current-main-20261222`, reconciled with current `main`.
- The existing `shared/studies/academic-taxonomy.json` remains the single placement source. Published academic disciplines now carry explicit Limitless disciplinary-family metadata and ISCED-F 2013 broad/narrow mappings where supported.
- The homepage's former Interdisciplinary Paths section is now **Interdisciplinary Exploration**. Quantitative Finance & Trading remains the active pathway; its route, registration and source content are unchanged.
- Humanities is moved out of academic disciplines into the interdisciplinary domain layer. It is not forced into one academic field. Its route, registration and graph model remain intact, and its directory card remains hidden. The new `/explore/` hub reuses its graph infrastructure and publishes one forest question with four connected ideas, three source records and evidence-backed relationships; other records remain draft.
- Mathematics' nine branches and Coming Soon cards are integrated into this branch, preserving the earlier PR #1112 intent without overlapping PRs.
- No lesson IDs, registration IDs, routes, progress records, local storage, IndexedDB, Supabase data or learner records are migrated or reset.
- Policy and implementation evidence: `docs/ACADEMIC_CLASSIFICATION_POLICY.md` and `docs/INTERDISCIPLINARY_EXPLORATION_HANDOFF.md`.
- Validation and production deployment remain pending until exact-head CI, independent review, direct learner-page review, merge and Cloudflare verification complete.

## Codeforces workspace integration — accessibility and Judge0 availability (23 December 2026)

- The useful accessibility changes from PR #1263 and the origin-scoped Judge0 CORS guard from PR #1266 have been carried into PR #1271 so the shared practice controller and both HTML entry points remain one coherent integration.
- The editor and custom-test controls are associated with their existing explanations; the editor panel and results region have accessible names. Markup tests cover both embedded and standalone pages.
- The existing Judge0 adapter now refuses selection on the confirmed CORS-blocked production origin. The UI reports the exact reason, and its disclosure remains provider-aware when a local provider is selected.
- Original branches and PRs #1263/#1266 remain preserved pending final integrated validation; do not merge the overlapping PRs independently.

## Codeforces workspace recovery — online execution interruption checkpoint (23 December 2026)

**Implementation branch:** feat/codeforces-stress-run-history-current-main-20261223; PR #1271.  
**Known-good backup before this extension:** backup/codeforces-stress-history-before-phase5-recovery-20261223.

- Sample/custom execution now aborts an active **network-dependent** provider request when the browser emits offline. An active local provider is allowed to continue; the in-progress remote result card is changed from a misleading “Running” state to an explicit cancellation state, and late provider completions are ignored through the existing execution-generation guard.
- The learner receives an actionable connection-loss status and must reconnect/re-run. No cancelled execution is presented as an accepted result or official verdict.
- Saved counterexample replay is also aborted on disconnect, while local differential stress execution remains local and is not needlessly cancelled by a network transition.
- Reconnect refreshes provider availability in both workspace entry points through the shared practice/workbench scripts.
- Reuse decision: Borrow. Extend the existing execution controller/generation guard, existing offline/online events, and existing stress replay controller. No new connectivity manager, provider, storage, or cache is introduced.
- Tests were added to the existing stress-settings/workspace test suite but deliberately remain unrun until the implementation batch is complete.
- Remaining Phase 5 acceptance still includes real-browser offline/reconnect, storage-quota failure and recovery, accessibility/keyboard review, stale problem-switch and navigation acceptance, and exact-head CI. No merge or deployment is authorized by this checkpoint.

# Current checkpoint — Lectern annotations and five static exports deployed; production verification passed — 23 December 2026

**Production release:** [Deploy run #51165572522](https://github.com/guiltythreee/Limitless/actions/runs/51165572522)  
**Deployed Worker version:** `6a3d814a-8f0f-4324-9451-965ad913de5e`  
**Main commit:** `bc482c1c065341adc71a4201df892acc1b748e28`

## Delivered

- Annotated PDF export: [PR #1243](https://github.com/guiltythreee/Limitless/pull/1243), merge commit `32ba633ab53967072765e7e907c6ec8055fd06a2`.
- Safe additive Notes/Highlights import: [PR #1240](https://github.com/guiltythreee/Limitless/pull/1240), merge commit `326263662dcb740a4070d348914abf383e82ded8`.
- Metallurgy static export: [PR #1252](https://github.com/guiltythreee/Limitless/pull/1252), merge commit `0716367871004ad4a0f9662b25cbfd98af73d77c`.
- Logical Reasoning static export: [PR #1253](https://github.com/guiltythreee/Limitless/pull/1253), merge commit `31b323f7730d38298cdd22b83af756a909fad9c0`.
- Linear Algebra static export: [PR #1254](https://github.com/guiltythreee/Limitless/pull/1254), merge commit `d1a3e8b4bfbebd66acd5002c3f397e96330665fd`.
- Statistics static export: [PR #1255](https://github.com/guiltythreee/Limitless/pull/1255), merge commit `b57b8e7b85d884fc23042401f05975ab4aeec4b4`.
- Probability static export: [PR #1256](https://github.com/guiltythreee/Limitless/pull/1256), merge commit `57c374618d6ff7e7156abcfaf1936868b7e3bed0`.
- Production smoke readiness and dynamic-import contract corrections: [PR #1260](https://github.com/guiltythreee/Limitless/pull/1260) and [PR #1261](https://github.com/guiltythreee/Limitless/pull/1261).

## Data integrity and release safety

- The five generated exports changed only their published static module outputs and source-commit markers. No source curriculum, learner progress, IndexedDB schema, Supabase records or user-generated data was rewritten.
- The generated module source inputs had not changed since the export source commit `32ba633ab53967072765e7e907c6ec8055fd06a2`; the intervening mainline work was Lectern and documentation/CI work. The existing deterministic build-ID contracts and clean rebuild checks passed.
- Existing exports remain recoverable through Git history. No production freshness gate was bypassed.
- Lectern uses the existing annotation stores, shared PDF loader and local pinned `pdf-lib@1.17.1` browser bundle with its MIT licence. No runtime CDN dependency or new hosted storage service was added.
- Notes/Highlights import remains additive and transactional. The original PDF, reading progress, problem ticks and book lists are not overwritten.

## Final production verification

All jobs in [release run #51165572522](https://github.com/guiltythreee/Limitless/actions/runs/51165572522) passed:

- Exact source/export freshness and static asset exclusion policy.
- Content registry, published routes, Studies/navigation interoperability and search-index compatibility.
- Local pdf-lib packaging and licence retention.
- Cloudflare Worker deployment and exact deployed-version capture.
- Five study module routes, Metallurgy MT200 routes, Codeforces execution-provider/stress/offline assets, and excluded source/build assets.
- Open-source tooling production assets.
- Maths Trainer production browser acceptance: **9/9 tests passed**, including export/import of retention metadata without replacing existing progress, keyboard/mobile first-use, adaptive practice, inconclusive confirmation history, offline pack reload and progressive hints.
- Production search index: **366 documents**, including six searchable CP/ICPC lessons.

The deployed Worker version was `6a3d814a-8f0f-4324-9451-965ad913de5e`. No remaining Lectern/static-export release blocker is known.

---

# Historical checkpoint — Lectern annotation export/import merged; pre-release state — 23 December 2026

**Annotated PDF export:** [PR #1243](https://github.com/guiltythreee/Limitless/pull/1243), merge commit `32ba633ab53967072765e7e907c6ec8055fd06a2`.

**Safe Notes/Highlights import:** [PR #1240](https://github.com/guiltythreee/Limitless/pull/1240), merge commit `326263662dcb740a4070d348914abf383e82ded8`.

- Lectern exports a separate annotated PDF copy. Saved highlights and notes are placed using PDF.js viewport transforms, including rotated pages and non-zero crop-box origins; the source PDF remains unchanged.
- A pinned `pdf-lib@1.17.1` browser bundle is built locally, preloaded from the same origin and shipped with its MIT licence. There is no runtime CDN dependency.
- Existing shared PDF chapter splitting uses the same local library. Offline Chromium acceptance covers annotated-PDF export and chapter splitting.
- Notes and Highlights JSON imports are additive. They validate format/version, known book IDs, annotation IDs and kinds; only newer matching records replace existing ones. Note attachments are restored only for accepted notes and declared attachment IDs.
- Annotation and attachment writes use one IndexedDB transaction. Failed imports cannot leave partially imported annotations or attachments; reading progress, problem ticks, book lists and source PDFs are not overwritten.
- No new database schema, remote storage service or competing annotation store was introduced. Existing Lectern tracker, sanitizer, IndexedDB stores, shared PDF loader and Chromium harness remain the owners.

## Exact-head validation

- PR #1243 Lectern Tests: [#51156462131](https://github.com/guiltythreee/Limitless/actions/runs/51156462131); non-production static stage: [#51156461386](https://github.com/guiltythreee/Limitless/actions/runs/51156461386); Agent PR evidence: [#51157657064](https://github.com/guiltythreee/Limitless/actions/runs/51157657064).
- PR #1240 Lectern Tests, including annotation import and offline Chromium acceptance: [#51158567518](https://github.com/guiltythreee/Limitless/actions/runs/51158567518); Bookkeys TypeScript migration: [#51158567398](https://github.com/guiltythreee/Limitless/actions/runs/51158567398); open-source tooling validation: [#51158568165](https://github.com/guiltythreee/Limitless/actions/runs/51158568165); five-module static staging and isolated asset-tree verification: [#51158567363](https://github.com/guiltythreee/Limitless/actions/runs/51158567363); Agent PR evidence: [#51160065531](https://github.com/guiltythreee/Limitless/actions/runs/51160065531).
- Mainline Lectern Tests after both merges passed: [#51160195482](https://github.com/guiltythreee/Limitless/actions/runs/51160195482).
- The non-production stage built and staged the local Lectern PDF library, verified all five module exports and the isolated asset tree, and completed a Wrangler dry run. It did not deploy.

## Production release gate at this historical checkpoint (superseded by the current release above)

At the time of this checkpoint, no production deployment of these two changes had occurred. Automatic deployment [run #51160375566](https://github.com/guiltythreee/Limitless/actions/runs/51160375566) correctly stopped at the generated-export freshness gate. The five published static exports are stale relative to current source inputs:

- Metallurgy — [PR #1252](https://github.com/guiltythreee/Limitless/pull/1252)
- Logical Reasoning — [PR #1253](https://github.com/guiltythreee/Limitless/pull/1253)
- Linear Algebra — [PR #1254](https://github.com/guiltythreee/Limitless/pull/1254)
- Statistics — [PR #1255](https://github.com/guiltythreee/Limitless/pull/1255)
- Probability — [PR #1256](https://github.com/guiltythreee/Limitless/pull/1256)

These generated-export PRs must be validated and merged before the normal freshness-gated release can deploy. Do not bypass the gate. After deployment, run read-only production smoke with `LIMITLESS_EXPECT_LECTERN_PDF_LIB=1` against the exact deployed Worker version.

---

# Current checkpoint — Lectern complete backups bounded and deployed — 22 December 2026

**Merged PR:** [#1218](https://github.com/guiltythreee/Limitless/pull/1218)  
**Merge commit:** `60dc8bd609b63016a747c3da865e0702842beff7`  
**Production deployment:** [run #51072316308](https://github.com/guiltythreee/Limitless/actions/runs/51072316308)  
**Deployed Worker version:** `2305e8ac-39a0-40af-a69b-9bca8a6841ec`

- Lectern now supports complete library backups containing problem progress, original PDFs, notes and selected attachments.
- Import/export bounds: 25 MiB per PDF or attachment, 50 MiB combined binary payload, and an approximately 69 MiB JSON import ceiling. Export checks stored binary sizes before base64 encoding; import checks file size before reading and validates decoded payload sizes before allocating or writing.
- IndexedDB files, annotations and attachments are replaced in one transaction. The previous localStorage progress snapshot is restored if the transaction fails; a failed or oversized import does not partially replace the library.
- Exact-current-head PR validation passed: Lectern unit + offline Chromium acceptance [#51071298830](https://github.com/guiltythreee/Limitless/actions/runs/51071298830), Bookkeys TypeScript migration [#51071298893](https://github.com/guiltythreee/Limitless/actions/runs/51071298893), non-production five-module static staging [#51071298850](https://github.com/guiltythreee/Limitless/actions/runs/51071298850), Agent PR evidence [#51071586597](https://github.com/guiltythreee/Limitless/actions/runs/51071586597), and backlog sync [#51071586659](https://github.com/guiltythreee/Limitless/actions/runs/51071586659).
- The merge triggered the repository's freshness-gated Cloudflare release. Production verification passed for the root homepage, five homepage scripts, 19 routes, anonymous dashboard denial, 12 excluded paths, Downloads Manager, all MT200 datasets, seven Open Source tooling assets, Maths Trainer production browser/progress-backup acceptance, and the production search index (364 documents).
- No new dependency, hosted storage service, compiler runtime, or separate backup architecture was introduced.
- Compatibility follow-up [PR #1228](https://github.com/guiltythreee/Limitless/pull/1228) merged as `8f0f1026ac9db8da8f69116017c7ae38c399819e`. It preserves local PDFs during legacy v1/v2 restore for retained books, rejects corrupt v3 payloads before storage mutation, and keeps ordinary local PDF imports unrestricted by backup-only limits. Exact-head Lectern, Bookkeys, Agent evidence and non-production staging passed.

---

## Compiler and stress workspace checkpoint — 22 December 2026

[PR #1250](https://github.com/guiltythreee/Limitless/pull/1250) contains durable candidate drafts and recovery. [PR #1247](https://github.com/guiltythreee/Limitless/pull/1247) builds on that work with the stress panel in the standalone coding workspace. Merge #1250 first and revalidate #1247 against the resulting main revision.

The workbench restores reference code and settings on this device. Actual browser compilation remains a separate prototype and repeated Judge0 execution remains disabled. Exact-head checks are required before either merge.

## Codeforces differential stress run history — 23 December 2026

- Draft PR [#1271](https://github.com/guiltythreee/Limitless/pull/1271) extends the existing per-problem stress-workspace localStorage record with a bounded 20-run history.
- Both Codeforces practice entry points show run status, seed, compared cases, comparison mode, provider and timestamp. A learner can restore generator settings and budgets, then review the current candidate/reference before rerunning. Restore is blocked during active stress execution and persistence failures are reported distinctly.
- History snapshots deliberately exclude candidate/reference source. Existing settings storage, editor drafts and `customTests` IndexedDB ownership remain unchanged; no new store or cloud-sync path.
- Reuses the existing workbench/localStorage contract and stress comparison engine (**Borrow**). Normal sample/custom-test results and stress mismatches now highlight the first differing character, including Unicode characters and end-of-output differences.
- Normal sample/custom-test results and saved counterexample replays now show provider exit code, time (s) and memory (KB) when available. Replay mismatches reuse shared Unicode-safe highlighting. The Judge0 adapter passes through the response exit code.
- Added coverage for the bounded history, preservation, malformed/future records, failure statuses, shared Unicode difference segmentation and diagnostic metadata in `scripts/test-codeforces-stress-settings.cjs`; validation is deferred until the implementation batch is complete.
- No compiler/provider integration, remote stress execution or production deployment.
- **Next:** complete the remaining integrated workspace implementation, then run the exact-head storage, stress-engine, accessibility, offline/reconnect and browser acceptance suite before release. Compiler integration remains Phase 6 / last.


### Codeforces Phase 5 — storage recovery follow-up (23 December 2026)

- Draft persistence continues to use the existing IndexedDB `drafts` store plus the timestamped localStorage recovery mirror; no parallel storage system was introduced.
- Quota-specific failure messages cover editor drafts, named checkpoints, conflict recovery and custom-test saves. They distinguish a preserved recovery copy from code that exists only in the active tab, state that existing tests/durable revisions remain unchanged, and warn against clearing Limitless site data while a draft is unsaved.
- Late async failures from draft conflict resolution, revision restore, named checkpoints, and cross-tab reconciliation are generation/problem guarded.
- Added deferred assertions in `scripts/test-codeforces-stress-settings.cjs`. Tests remain unrun until the implementation batch is complete.


### Codeforces Phase 5 — browser recovery acceptance expansion (23 December 2026)

- Extended the existing Playwright practice audit for in-flight local execution surviving disconnects and remote execution cancellation on disconnect.
- Added browser-level quota-failure coverage for named checkpoints and custom-test writes, checking that existing durable versions, custom tests and editor drafts remain unchanged.
- Existing audit coverage already includes interrupted IndexedDB draft transactions, draft quota recovery, cold offline reload/restart, stale execution after problem switching and cross-tab conflict recovery.
- No new test runner or storage architecture. Browser and static contract checks remain unrun pending completion of the implementation batch.
- Backup: `backup/codeforces-phase5-before-browser-recovery-acceptance-20261223`.


### Codeforces Phase 5 — same-problem stale-operation guards (23 December 2026)

- Added generation checks to draft-history/custom-test rendering and all remaining asynchronous draft/custom-test operations where close/reopen of the same problem could pass an object-identity check.
- Saved-version restoration now checks after both flush and version lookup; conflict cleanup and cross-tab reconciliation check after each IndexedDB await.
- Custom-test list, save, edit, remove and suite execution now reject results from a prior workspace/execution generation.
- Added static regression assertions; tests remain unrun until the implementation batch is complete.
- Backup: `backup/codeforces-phase5-before-same-problem-generation-guards-20261223`.


### Codeforces Phase 5 — same-problem stale-read regression (23 December 2026)

- Existing workspace-session generation guards were confirmed in draft/custom-test hydration and actions; no duplicate implementation was added.
- The Playwright audit now delays custom-test and draft-history IndexedDB reads, reopens the same problem in a new session, and verifies late failures cannot overwrite the new session.
- Added a static assertion in the existing Codeforces practice UI contract test. Validation remains deferred until the implementation batch is complete.


### Codeforces Phase 5 — accessibility acceptance expansion (23 December 2026)

- Extended the existing embedded/standalone accessibility contract for polite live announcements on save, execution and custom-test status, assertive draft-conflict announcements, and accessible names for close/run controls.
- The Playwright audit exercises Enter-key close activation in both embedded and standalone offline workspaces.
- Manual screen-reader review remains pending; no claim of screen-reader acceptance is made.


### Codeforces Phase 5 — current-main reconciliation (23 December 2026)

- Integrated main's PR #1276 Competition offline-workspace commit with a two-parent merge commit, retaining the full current-main tree and all Codeforces Phase 5 changes.
- Verified the Competition offline app wiring and service worker remain present on the Phase 5 branch.
- Branch comparison after reconciliation: 107 ahead / 0 behind. Tests remain deferred.
- Backup: `backup/codeforces-phase5-before-main-1276-integration-20261223`.


### Codeforces Phase 5 — closed-session async completions (23 December 2026)

- Cross-tab draft hydration now rejects a delayed IndexedDB result when its originating workspace has closed, including close/reopen of the same problem object.
- Codeforces clipboard handoff status is scoped to the problem and draft generation that initiated it, preventing a delayed clipboard promise from overwriting a later workspace's status.
- Existing Playwright audit now covers delayed cross-tab reads and clipboard writes across close/reopen; static assertions added.
- Reuse decision: Borrow the existing draft-generation counter, BroadcastChannel, IndexedDB adapter and Playwright audit. No parallel coordination or storage layer.
- Tests remain unrun pending completion of the implementation batch.
- Backup: `backup/codeforces-phase5-before-clipboard-cross-tab-stale-guards-20261223`.


### Codeforces Phase 5 — dedicated browser CI (23 December 2026)

- Added a path-filtered GitHub Actions workflow for the existing Playwright Codeforces practice audit.
- Reuses the current Playwright package installation and static server; no new browser harness or runtime dependency was introduced.
- The workflow runs static contracts plus the browser scenarios for storage recovery, offline/reconnect cancellation, same-problem stale reads, cold offline reopen and keyboard navigation.
- Awaiting exact-head workflow results; no merge or deployment.


### Codeforces Phase 5 — stress-workbench session lifecycle (23 December 2026)

- Problem close now invalidates the stress workbench generation and aborts active differential stress/replay work.
- Reopening the same problem object starts a fresh generation without discarding in-memory reference/settings. Pending counterexample reads are rejected after the close/reopen.
- Stress progress callbacks are generation-guarded; final cleanup is scoped to the controller instance that owns the run.
- Added Node regression scenarios for a delayed same-problem counterexample read and an active stress run across close/reopen.
- Reuse: existing workspaceGeneration, AbortControllers, IndexedDB custom-test store and scripts/test-codeforces-stress-settings.cjs.
- Tests remain unrun until the implementation batch is complete.
- Backup: backup/codeforces-phase5-before-stress-session-lifecycle-guards-20261223-current.


### Codeforces Phase 5 — stress-workbench session invalidation (23 December 2026)

- Current branch includes close/reopen generation invalidation for stress runs, counterexample replay, and saved-counterexample reads.
- Browser audit now holds a fake local stress execution across close/reopen of the same problem and verifies no stale result is added to history or status.
- The fake provider is test-only; production stress execution remains gated on the validated worker-backed provider.


- The existing Playwright audit now holds a test-only local stress provider across problem close/reopen and verifies the late completion does not update the paused status or append stress history. This fixture does not enable production stress execution.


- Embedded practice now restores keyboard focus to the opening catalogue/offline control after close, with a visible catalogue fallback if the opener was removed. Standalone workspace keeps focus on its problem-ID field. Playwright audit and static UI contract cover both.


- Offline library list rendering is generation-guarded so a delayed IndexedDB response cannot replace a newer render. Saved-problem opening is similarly guarded by request generation, button connection and saved ID; removing a saved problem invalidates pending opens.
- Static UI regression assertions cover the offline render/open guards. No storage schema or package persistence semantics changed.
- Backup: `backup/codeforces-phase5-before-offline-open-render-guards-20261223`.


### Codeforces Phase 5 — offline library navigation and mutation ordering (23 December 2026)

- Offline-library open reads are invalidated by online navigation, external offline opens, close events, removal and newer open requests. The library's own offline-open event is source-tagged so it does not invalidate itself.
- Offline library rendering rejects stale/detached reads.
- Per-problem downloads, refreshes and removals are serialized. A remove queued during refresh runs after refresh and leaves the package deleted; retry writes use the same per-problem queue.
- Added Playwright scenarios for stale offline opens and remove-during-refresh, plus static contracts. Tests remain deferred.
- Reuse: existing IndexedDB adapter and workspace navigation event; queue is in-memory and per-problem.


## Offline-library navigation and mutation guards — 23 December 2026

- Implemented the previously documented offline-library guards in `codeforces-offline.js`: list renders reject stale/detached IndexedDB completions; saved-problem opens are invalidated by newer requests, removal, online navigation and workspace close; library-origin opens are source-tagged so they do not invalidate themselves.
- Downloads, refreshes, storage-retry saves and removals now share a per-problem promise chain. A removal queued while refresh is fetching a replacement executes after that refresh and leaves the package deleted instead of allowing a late save to resurrect it.
- Reused the existing IndexedDB package adapter and workspace navigation events. No schema change, second store, or new dependency.
- Static contracts and the existing Playwright remove-during-refresh fixture were already present and now match the implementation. Runtime tests remain deferred until the implementation batch is complete.
- Backup before these changes: `backup/codeforces-phase5-before-offline-list-guards-20261223`.
- Current branch head: `25d2776c894936bd44bbc1b56113d25a932ebfb6`; current `main` base: `1d3bef537c35c519f591a44a824495e3b4b4875e`; comparison: 171 ahead / 0 behind.


### Codeforces Phase 5 — standalone navigation and offline mutation integrity (23 December 2026)

- Standalone browser back now invokes the draft-preserving practice close path. Failed flushes restore the problem URL and keep the editor open.
- Saved-offline-list rendering and offline open status are generation-guarded. Other navigation/close events invalidate a pending offline-library read; the library source-tags its own open request.
- Per-problem offline downloads, refreshes, and removals are serialized through the existing IndexedDB adapter's in-memory mutation chain. A removal during refresh executes after refresh and leaves the item deleted.
- Multi-problem offline saves stop starting new downloads after navigation changes and cannot hide a newer workspace during cleanup.
- Added browser acceptance for browser-back close, stale saved-package open, and remove-during-refresh; static contracts cover the same boundaries. Tests remain deferred.
- Reuse: existing workspace generation, practice close/flush controller, IndexedDB store and Playwright audit. No router, state manager or new persistence layer.
- Backup: backup/codeforces-phase5-before-standalone-navigation-races-20261223.


## Offline-library guard implementation follow-through — 23 December 2026

- The implementation is committed in `codeforces-offline.js` at source commit `25d2776c894936bd44bbc1b56113d25a932ebfb6`; the subsequent handoff/tracker commits preserve that implementation.
- The current-main base at integration is `1d3bef537c35c519f591a44a824495e3b4b4875e`. The implementation branch remains 0 commits behind main.
- Runtime tests remain intentionally deferred until the implementation batch is complete. No merge or deployment.


## Bulk offline-save UI ownership guard — 23 December 2026

- Fixed a stale cleanup race in the standalone workspace's multi-problem offline-save flow. A completed older save can no longer hide, unlock or re-enable controls owned by a newer save/workspace.
- The active bulk-save operation now owns a small in-memory UI-lock token. Navigation can invalidate its result while its own finalizer still releases its lock; a newer save's lock is left untouched.
- Added static regression contracts in the existing Codeforces practice UI test. Runtime tests remain deferred.
- Backup before this change: `backup/codeforces-phase5-before-bulk-save-finally-guard-20261223`.



## Codeforces Phase 5 — offline execution guidance validation correction (23 December 2026)

- The integrated browser audit reached the cold-offline workspace and caught a missing execution-availability message. The network-only Judge0 provider remains selectable by capability while offline, so the UI must separately check `providerCanRun()` before deciding what can execute.
- The live status now explicitly states that offline execution requires a compatible local C++ runtime and that none is available; the editor help gives the same explanation and the Judge0 reconnect path.
- The existing provider registry, Judge0 adapter, IndexedDB stores and offline content boundary are unchanged. No compiler or new execution provider was added.
- Backup: `backup/codeforces-phase5-before-offline-provider-capability-guard-20261223`.
- Exact implementation commit: `b7472c2cfc9186097d369d2763d18fc872b3edd7`; module handoff records the full correction. Prior exact-head run passed 17/17 Node stress/workspace regression tests and the accessibility/provider contracts, but failed the browser assertion for this missing offline guidance. Validation on the corrected head remains pending.


## Codeforces Phase 5 — cold-offline status initialization (23 December 2026)

- The browser acceptance opens a new tab after the context is already offline. Such a page may not receive a later `offline` event after its listeners register.
- The saved-package load path now evaluates provider runnability after restoring the statement and leaves the explicit offline runtime limitation in the live status region. Editor help is updated by the same availability check.
- Backup: `backup/codeforces-phase5-before-offline-load-status-guard-20261223`.
- Implementation commit: `0b64a4cee3f61b904a6cf9b0dec6fdcd1f3988ed`. Validation on the exact current head is pending.


## Codeforces Phase 5 — saved offline-read race test seam (23 December 2026)

- The delayed offline-read browser test now intercepts the same public `LimitlessCodeforcesOffline.get()` method used by the library click handler. The earlier test hook was ineffective because the handler called the private closure directly.
- The handler now uses the existing public API; generation checks and navigation behavior are unchanged. This makes the existing race test exercise the actual delayed IndexedDB-backed read.
- Backup: `backup/codeforces-phase5-before-offline-read-test-seam-20261223`.
- Implementation commit: `f6ac09ced8760b5b7c5aca71dbbd8e79f6092ae1`. Exact-head browser validation remains pending.


## Codeforces Phase 5 — merged to main (23 December 2026)

- PR [#1271](https://github.com/guiltythreee/Limitless/pull/1271) was squash-merged into `main`.
- Merge commit: `199a4c1023409e7342ed885af325b9a6fb5b3c25`; merged source head: `23dd086dff5636557c0c9c8275e1bf2bd63d1997`.
- Exact-head Codeforces Practice Browser Acceptance, P6 Learning Player Contract Types, and the pre-merge repository-wide validation passed. Post-merge push workflows also completed successfully, including Codeforces Practice Browser Acceptance, site navigation, Virtual Contests browser acceptance, dashboard security/contract tests, and open-source tooling validation.
- The historical entries above that say tests are deferred or the PR remains draft describe intermediate checkpoints, not current status.
- Manual screen-reader review remains an explicit follow-up. Automated keyboard and accessibility contracts passed; do not describe them as a completed screen-reader audit.
- The merge freshness gate automatically dispatched the existing Cloudflare production release workflow. Deployment run [#1851](https://github.com/guiltythreee/Limitless/actions/runs/51288992648) completed successfully. Deployed Worker version: `a7589a95-1c16-4bfa-9261-a10794d3693d`. The workflow verified published Codeforces assets, study routes, production search, Maths Trainer and open-source tooling assets.


## Lectern — prose-only PDF import (23 December 2026)

- PR [#1283](https://github.com/guiltythreee/Limitless/pull/1283) merged as `79459001d2fc8cf0fecabd2a5d67a70816a89f42`.
- Prose-only PDFs now become readable chapter checklists when existing PDF bookmarks or shared contents/heading detection supplies reliable boundaries. Problem-oriented PDF outlines remain unchanged; PDFs with no reliable boundaries retain manual outline entry.
- Reuses the shared PDF detector and existing Lectern outline/progress contract; no new dependency, store, schema migration, remote processing or source-file mutation.
- Exact PR-head Lectern Tests passed (run [#51289862722](https://github.com/guiltythreee/Limitless/actions/runs/51289862722)); corrected Agent PR evidence gate passed (run [#51290009075](https://github.com/guiltythreee/Limitless/actions/runs/51290009075)).
- Post-merge Lectern Tests passed [#51290416753](https://github.com/guiltythreee/Limitless/actions/runs/51290416753); freshness-gated release dispatch passed [#51290416823](https://github.com/guiltythreee/Limitless/actions/runs/51290416823). Subsequent Cloudflare deployment [#51290795589](https://github.com/guiltythreee/Limitless/actions/runs/51290795589) passed against Worker `86542ddc-cb02-41b6-b2d2-a809610df18a`, including published Lectern assets and production route checks.
- Android/iOS physical-device acceptance remains unverified.


## Lectern PDF chapter splitting browser acceptance — 23 December 2026

- PR [#1285](https://github.com/guiltythreee/Limitless/pull/1285) merged as `a38c54bf68812276415ea72af116ad4d6144e6e7`.
- Adds a browser acceptance test using a generated four-page PDF and the actual Lectern import/review/export flow. It verifies two detected prose chapters, editable title and start page, ZIP output, valid PDFs with exact 3-page/1-page ranges, original PDF byte preservation, unchanged reading outline, no uncaught browser errors and no external requests.
- Reuses the existing Lectern browser app, PDF.js, shared chapter detector/splitter, pinned pdf-lib/JSZip and Playwright. No production reader logic, dependency, storage format or user data changes.
- Exact-head checks passed: Lectern Tests [#51293824725](https://github.com/guiltythreee/Limitless/actions/runs/51293824725), Bookkeys TypeScript Migration [#51293824796](https://github.com/guiltythreee/Limitless/actions/runs/51293824796), static-export staging [#51293824847](https://github.com/guiltythreee/Limitless/actions/runs/51293824847), Open-source tooling validation [#51293825317](https://github.com/guiltythreee/Limitless/actions/runs/51293825317), and Agent PR evidence [#51293954877](https://github.com/guiltythreee/Limitless/actions/runs/51293954877).
- This proves end-to-end processing of a real PDF file through the browser workflow, but the file is generated for deterministic acceptance. It is **not** a representative publisher-PDF accuracy benchmark. Clean/irregular publisher layouts, front matter, appendices, repeated headers/footers, scanned/low-text PDFs and inconsistent typography still require a separately licensed or user-supplied corpus.
- No physical Android/iOS acceptance is claimed.

- Post-merge mainline verification for the PR #1285 merge commit: Lectern Tests [#51295149112](https://github.com/guiltythreee/Limitless/actions/runs/51295149112), Bookkeys TypeScript Migration [#51295149001](https://github.com/guiltythreee/Limitless/actions/runs/51295149001), and Open-source tooling validation [#51295149696](https://github.com/guiltythreee/Limitless/actions/runs/51295149696) passed. The subsequent Cloudflare deployment [#51295313536](https://github.com/guiltythreee/Limitless/actions/runs/51295313536) passed and captured Worker `17429b13-e11e-4955-9ca4-487a41ceeb8a`; production smoke verified the Lectern route, PDF viewer assets, local pdf-lib bundle/licence, EPUB runtime and offline-shell assets.


## Lectern PDF appendix detection — 23 December 2026

- PR [#1294](https://github.com/guiltythreee/Limitless/pull/1294) merged as `0e7cce145469323188d2c20af2886421b4290677`.
- Extended the shared PDF chapter detector to recognise lettered/numeric/Roman appendix headings and match appendix entries from printed contents pages, preserving existing bookmark precedence, zero-based page indexes and manual correction/export behaviour.
- The first exact-head run caught an over-strict typography threshold; only the appendix threshold was reduced to 1.1× median font size. The corrected exact-head Lectern Tests passed ([#51297300281](https://github.com/guiltythreee/Limitless/actions/runs/51297300281)); Agent PR evidence passed ([#51297300138](https://github.com/guiltythreee/Limitless/actions/runs/51297300138)).
- Scanned PDFs without extractable text still require manual boundaries. Physical-device validation and representative publisher-PDF accuracy calibration remain outstanding. No production deployment is claimed.


## Central Downloads adapter registry — current-main reconciliation — 23 December 2026

- The original [PR #1293](https://github.com/guiltythreee/Limitless/pull/1293) and intermediate reconciliations #1300, #1302, #1303 and #1304 were closed without merging. [PR #1305](https://github.com/guiltythreee/Limitless/pull/1305) is the active current-main replacement, based on `615ae5880a82cb3f2b15d94404ef95d1bab22bf0`.
- The registry reuses the existing Downloads manager and the Codeforces/Math Trainer feature-owned stores. It does not create a new package store, download engine or feature worker.
- The existing `/downloads/` shell worker was updated to cache `downloads-adapter-registry.mjs` and bump the shell cache from v4 to v5. Browser fixtures now explicitly refresh after their IndexedDB seed transaction completes; contract tests assert the new shell asset and cache version.
- The first corrected browser run failed on an invalid regex in the worker contract test; the current-main replacement corrects that assertion, adds failure diagnostics, asserts that the registry module is inside the service worker precache list, and prevents an older asynchronous refresh from overwriting a newer inventory. Exact-head Downloads workflow run [#51299880924](https://github.com/guiltythreee/Limitless/actions/runs/51299880924) passed all 13 Node tests and four Chromium browser tests, including offline reopening and delayed/out-of-order adapter status. Broader repository checks remain pending; no deployment or new feature offline capability is claimed.

## Lectern EPUB chapter splitting — 23 December 2026

- PR [#1312](https://github.com/guiltythreee/Limitless/pull/1312) merged at `198321e897d4844f9055738645c39da179fcc66b`; final code head was `bc01432fb8841c4adaa70205197d39e5eca604df`. It is based on current main after PR #1296 merged.
- Adds local EPUB chapter review/export in Lectern. Native TOC entries map to linear spine positions; users can rename, move, add/remove boundaries and export one EPUB package per contiguous spine range.
- Reuses the existing shared EPUB parser and locally vendored JSZip runtime. A dependency-closure pass keeps selected XHTML and recursively referenced local content, stylesheets, images, fonts, media and auxiliary linked pages; unreferenced chapter documents/assets are removed. Unsupported XML base paths or scripted resource imports fall back to retaining the full source package.
- The splitter is included in the Lectern offline manifest and the app-shell cache is bumped to v3.
- Acceptance covers EPUB3 navigation and EPUB2 NCX filtering, a non-linear cover, chapter-specific metadata/identifiers, chapter-specific images plus shared CSS/font dependencies, linked footnotes, EPUB reopening, and byte-for-byte source EPUB plus CFI annotation/attachment preservation.
- Exact-head Lectern run [#51304941191](https://github.com/guiltythreee/Limitless/actions/runs/51304941191) initially failed only after the export/package/preservation assertions, at the post-export reader button selector. The existing UI correctly changes `Read` to `Continue reading` after reading progress exists.
- Follow-up PR [#1320](https://github.com/guiltythreee/Limitless/pull/1320) corrected that acceptance selector and merged at `b5ac32055f0d0ace19ffd06717b7f76261aff0a1`. Exact-head Lectern Tests [#51305419328](https://github.com/guiltythreee/Limitless/actions/runs/51305419328) passed the full Lectern suite, including EPUB chapter export/reopen, source/annotation/attachment preservation, offline resume, PDF chapter splitting and backup/restore. Agent PR evidence gate [#51305737226](https://github.com/guiltythreee/Limitless/actions/runs/51305737226) also passed.
- Duplicate follow-up PR [#1322](https://github.com/guiltythreee/Limitless/pull/1322) was closed without merging because #1320 had already merged the same test correction.
- Automatic Cloudflare release dispatch [#51305142517](https://github.com/guiltythreee/Limitless/actions/runs/51305142517) ran the export-freshness guard and skipped deployment because all five generated static exports were stale. No Worker deployment occurred.
- Merge-gate finding: PR #1312 auto-merged before its Lectern Tests workflow completed. The Lectern Tests workflow was therefore not an enforced required status check at that point. The repository rulesets API returned no rulesets; the classic branch-protection endpoint was inaccessible to the integration. No branch-protection settings were changed. Add Lectern Tests to the main branch's required status checks before relying on auto-merge for future Lectern changes.
- Known limitation: multiple TOC headings inside one XHTML spine document remain grouped as one export unit because splitting within a document requires content/anchor rewriting.

## Offline compiler G++ parity and submission — 23 December 2026 (PR #1346)

- Added to the offline compiler: `__gcd`, `__lg`, `ONLINE_JUDGE`, a 64 MiB trapping-on-overflow stack, and clear messages for GCC-only libraries and deep recursion.
- Still different from Codeforces G++: PBDS, rope, `bits/extc++.h` and `bitset::_Find_first` do not compile; recursion depth is capped by the browser call stack.
- Submission copies the code, then opens the Codeforces form; the learner picks the compiler and presses Submit. Problem preselection on the live Codeforces form is unverified.
- The offline-compiler audit now stubs KaTeX. The earlier CI failure (service worker never ready) was not reproduced locally; a CDN fetch failing during install is the suspected cause.

## Lectern mobile EPUB chapter export acceptance — 23 December 2026

- Extended the existing optional Appium smoke harness to exercise the EPUB chapter workflow on Android Chrome and iOS Safari: local synthetic EPUB import, native TOC detection, chapter review, ZIP export, output package/navigation validation, reopening each EPUB, linked resource retention, and mobile viewport overflow.
- The generated fixture uses a unique title and is removed from the local Lectern library before the Appium session ends. Existing library entries are not cleared or rewritten; the test compares the fixture's original bytes before cleanup.
- The browser File API injects the synthetic fixture, so this automation does not test the operating-system file picker. Manual device acceptance still covers importing through Files and opening the generated EPUBs in a reader.
- No new dependency, paid device cloud, production runtime change or app storage migration. Syntax validation is covered by the existing Lectern workflow.
- Physical Android/iOS execution remains pending; do not claim real-device acceptance until a device run succeeds.


## Docling real-corpus validation follow-up — 23 December 2026

- PR #1374 was closed by the repository owner without merging. Its branch and CI evidence were retained; no production deployment occurred.
- Follow-up branch: `fix/docling-tesseract-real-corpus-20261223`, based directly on current main `60149039cfb0d26d60f8df1886419341ef903c71`. Current branch head at checkpoint: `e512d31cdeb6404ad0f1ad215c2f28ef160b5146`.
- Reused the closed PR's existing Docling converter extension, real WO200 corpus audit, EPUBCheck/Ace wrapper, EDRLab fixture, Project Gutenberg fixture and OpenHands licence evidence; no competing converter, OCR service, runner or datastore was introduced.
- Confirmed Docling 2.159.1's default OCR selection uses RapidOCR when its dependencies are installed; the pinned CI environment then fails loading its legacy checkpoint with PyTorch's `weights_only=True`. The follow-up explicitly selects Docling's supported `TesseractCliOcrOptions` for layout-region OCR and retains full-page Tesseract for the scan-labelled paper.
- CodeFormulaV2 model revision is pinned to the commit actually resolved in the previous CI run: `ecedbe111d15c2dc60bfd4a823cbe80127b58af4`.
- Project Gutenberg Moby-Dick fixture is pinned to 722,877 bytes and SHA-256 `cd9dfb3a89ff5c3734626bcb596a20f4ac46a15651a939a92aac419b7b4374b6`. The current EPUBCheck report identifies it as EPUB 2.0.1 (not EPUB3): EPUBCheck passed with zero errors/warnings; DAISY Ace reported missing accessibility metadata, so it is not an accessibility pass. EDRLab remains the EPUB 3.0 real-world fixture and intentionally reports conformance/accessibility failures.
- Added a converter unit test asserting that the Tesseract layout engine is selected explicitly. Real-PDF extraction, formula enrichment, full-page OCR and EPUB validation still require fresh exact-head CI.
- Exclusions remain: no learner-facing content publication, no Bookkeys migration, no compiler/CP development, no additional tool adoption and no production deployment.
- Next action: create a focused replacement PR for this branch, inspect exact-head workflow results, then update this checkpoint with actual outcomes. Human inspection of OCR drafts and EPUB accessibility reports remains required.

- Exact-head run #51350502278 completed the Docling real-PDF audit successfully. Artifact `docling-real-pdf-corpus-81377413345d995302ae640c3623a6c05e5af41b` contains all three source-derived drafts, metadata and audit JSON. The notes produced 76,921 characters; the technical guide produced 29,380 characters plus formula-enriched output with three paired math expressions (the previous diagnostic counted six opening/closing delimiter tokens as six markers); the scan-labelled paper produced 5,913 layout-OCR and 5,776 full-page-OCR characters. All outputs remain `review_required=true` and `review_status=not-reviewed`; these metrics do not establish OCR or formula accuracy.
- Exact-head EPUB reports: synthetic EPUB 3.4 passed EPUBCheck and Ace; Gutenberg EPUB 2.0.1 passed EPUBCheck but failed Ace accessibility metadata checks; EDRLab EPUB 3.0 had five EPUBCheck errors and Ace accessibility findings. These are report-only fixtures, not product content.
- Draft-only quality spot-check (not source-PDF verification): the lecture-note draft has readable headings/tables but flattened/garbled mathematical notation in its summary and no paired math expressions; the audit now separately counts 136 undecoded-formula placeholders and 70 image placeholders; the scanned past-paper draft contains visibly corrupted OCR text in portions; the technical guide is substantially more coherent, but its six formula markers still require equation-by-equation verification. No extracted document is approved for publication. Original-PDF side-by-side review remains outstanding.

# Book 02 exercises mapped to topics — 24 December 2026

Branch `claude/book-exercise-topics`. All 506 Book 02 end-of-chapter exercises are mapped to Probability topics in `probability-source/app/content/book-02-topics.ts` and shown under each topic in the question bank and lesson practice. Assigned by an AI, spot-checked on 25, not reviewed by a person. Book 01 exercises are not mapped yet.

# Published-source check and lesson 09.1 practice — 24 December 2026

Expected value trial: the interview and hard answers agree with published sources (MIT 18.310 quicksort notes; arXiv 1910.02515 boarding pass; cut-the-knot first ace and runs; futilitycloset red card; mathwithbaddrawings even rolls; Nagy dice collection; quantinterview ant on a cube; UNK coin patterns). Sources confirm answers, not difficulty labels. Lesson 09.1 gained 8 practice problems (3 warm-up, 4 interview, 1 hard), and every textbook "Problem" solution in the Probability lessons is now hidden until opened. The other lessons are not yet rewritten to the rulebook.

# Probability Chapter 1 study aids — 25 December 2026

Branch `claude/probability-chapter-1`. All 15 sequence 09 lessons gained an opening problem (solved at the end) and a failure case; all 50 textbook problems gained a level (11 warm-up, 34 interview, 5 hard), three hints and a common mistake. Numeric answers rechecked by code. Not compared with published sources, not blind-solved, not reviewed by a person. Open: some problems use ideas from later lessons (1.6, 1.19, 1.26, 1.27, 1.34, 1.36; flagged in hint 1); Buffon and Bertrand are explained twice.
---

# Mathematics correctness merge checkpoint — 24 December 2026

- Current main: `32d8176a7faa35a085c19863909db13c17425bfb`.
- PR #1401 merged the overlapping Linear Algebra, Probability and Statistics corrections.
- PR #1436 merged the remaining Guesstimation and Game Theory corrections at `fa08104632351cd4e5f5529cb80a61d2a430c3d6`.
- Exact-head validation for #1436 passed: Guesstimation/Game Theory source regressions, standalone offline export/disconnected-use acceptance, Content Processing Engine, open-source tooling browser validation (including Codeforces, Clang/WASI, Pyodide/JSXGraph, Calculus and Lighthouse), and non-production static-export staging.
- PR #1447 subsequently fixed the static math-test server root route. It does not change the mathematical corrections.
- PR #1394 is superseded and remains Draft only as historical source. Its unique Guesstimation/Game Theory work is in #1436; do not merge the stale branch. The correctness handoff is preserved in `docs/MATHEMATICS_CORRECTNESS_HANDOFF_2026-12-24.md`.
- Passing CI is not independent academic certification. A separate subject-matter review/cold-solving pass remains outstanding.
- Remaining Mathematics work: Logical Reasoning and Combinatorics coverage gaps, plus Guesstimation method-evidence gaps. Keep these separate from the completed scoring/Jensen corrections.


## MT254 characterization coverage remediation — 27 December 2026

- Added learner-facing coverage for Laue and rotating-crystal single-crystal diffraction, tetragonal/hexagonal indexing, solvus boundaries, order–disorder and superlattice reflections, plus explicit distinctions between coherent-domain size and particle-size measurements.
- Prior remediation already added stereographic projections/pole figures, SEM electron optics and field-ion microscopy; TEM lesson now covers objective-lens image/back-focal planes, apertures and diffraction contrast.
- Regenerated `metallurgy-source/public/data/semester-four/mt254.json`; extended `test-semester-four-content.mjs` to assert the syllabus-critical material in source and bundle.
- Backup branch `backup/mt254-partial-remediation-20261227` preserves the immediately preceding branch head `67776f1f5fb7831903f6c93055d5ec699f4d18a1`.
- Exact-head generator check, content regression and full PR CI are pending. No merge or production deployment.


## MT255 syllabus-outcome remediation — 27 December 2026

- Expanded Lesson 2 with TGA–MS, TGA–FTIR and GC–MS coupling, transfer-line/retention-time considerations, calibration and signal-interpretation limits.
- Expanded Lesson 3 with IR vibrational selection rules and UV–Vis spin/Laporte selection rules.
- Expanded Lesson 4 with AAS deuterium/Zeeman background correction, spectral overlap, matrix-matched blanks and approximate LOD/LOQ.
- Expanded Lesson 5 with AFM tip convolution, axis calibration, roughness statistics, STM constant-current/constant-height operation and electron-versus-scanning-probe method selection.
- Expanded Lesson 6 and replaced MT255-P6 with a multi-material reverse-engineering investigation across metal, polymer, oxide ceramic, fibre-reinforced composite and biomedical Ti-alloy examples. Added five clearly synthetic evidence cards to the project data pack.
- Regenerated `metallurgy-source/public/data/semester-four/mt255.json` from the six authored lesson tranches and added source/bundle/project regression assertions.
- Backup branch `backup/mt255-before-remediation-20261227` preserves the pre-MT255-remediation head `9e0bc5bcaa9b3439895e5c757759e02bb2dc5963`.
- Exact-head generator/content tests and full PR CI remain pending. The P5 Fe 2p versus survey-table inconsistency and independent subject review remain open. No merge or production deployment.


## MT252 Phase Diagrams remediation — 27 December 2026

- Checked the course against the official NITK MT252 outline: 48 hours split 18 h binary/solid-solution/invariant topics, 24 h ternary/isopleth/reaction/experimental-determination topics and 6 h Fe–Fe3C/commercial systems.
- Extended Lesson 1 with Hume–Rothery criteria and limits, intermetallic/interstitial/electron compounds, line compounds and homogeneity ranges.
- Extended Lesson 2 with congruent/incongruent melting of intermediate compounds and miscibility-gap context; Lesson 3 with multiple binary invariant points.
- Extended Lesson 5 with ternary isopleths and four-phase invariant reactions; Lesson 6 with Cu–Zn and Al–Cu examples and experimental phase-diagram determination methods.
- Expanded MT252-P5 and its synthetic data pack with a fixed-B:C isopleth dataset and an explicitly hypothetical ternary eutectic. These data are pedagogical surrogates, not real alloy assessments.
- Regenerated `metallurgy-source/public/data/semester-four/mt252.json` from all six authored lesson tranches and added source/bundle/project regression assertions.
- Backup branch `backup/mt252-before-remediation-20261227` preserves pre-MT252-remediation head `068ef31197f4cb44ac238c9d3449afaa37dcb65c`.
- Remaining gates: source/version a real Cu–Ni reference or approved open thermodynamic database; independent review of the synthetic ternary exercise and phase-rule examples; exact-head generator/content regression and full PR CI. No merge or deployment.


## MT256 Measurements and Control remediation — 27 December 2026

- Completed the six-lesson syllabus/outcome pass against the official 42-hour MT256 outline.
- Lesson 1 now covers zero/first/second-order models, standard step/ramp/impulse/sinusoidal test inputs, damping/overshoot/settling, tolerance versus uncertainty and a worked least-squares fit with residuals.
- Lesson 2 now covers positive-displacement/turbine quantity meters and totalisation.
- Lesson 3 now covers temperature scales, liquid-in-glass/bimetallic/filled-system thermometers, pyrometric cones/crayons/paints/pellets, bonded/unbonded gauges and Constantan/Karma-type alloy selection.
- Lesson 4 now teaches liquid level, density/specific gravity, viscosity, acceleration and humidity methods. Lesson 5 now covers manual/automatic regulator modes and servomechanisms. Lesson 6 now includes P&ID tag interpretation, fault isolation, a MATLAB second-order script and a LabVIEW VI assignment specification.
- Added P1 calibration/repeatability/hysteresis readings, P3 quantity-meter totaliser data and P6 second-order response/sensor-selection/P&ID fault data. All are explicitly synthetic.
- Regenerated `metallurgy-source/public/data/semester-four/mt256.json` from all six source tranches and added source/bundle/project regression assertions.
- Backup branch `backup/mt256-before-remediation-20261227` preserves pre-MT256-remediation head `5cf1579dcf2e0c58ff534ee4ca3da45f7b9ff1fe`.
- Remaining gates: institutional MATLAB/LabVIEW access and actual VI execution, independent subject review, exact-head generator/content regression and full PR CI. No merge or deployment.


## Latest validation checkpoint — 27 December 2026

- Exact PR head: `a1565d2af28610e42184be567d7580ddceb757c7`.
- The first Metallurgy Regression run exposed duplicate MT255 test declarations; the redundant prelude was removed. The rerun is progressing.
- All regression steps through production static-export verification have passed, including the Semester 4 course-sections/registration check. Chromium installation, browser acceptance and validated export upload remain pending.
- Metallurgy Content Regression Tests completed successfully. Current check summary: 14 success, 8 skipped, 15 in progress, 6 queued, 0 failures.
- Manual source-to-generated-bundle parity check passed for all six courses; each course retains six lessons, four teaching sections per lesson, two worked examples and six solved exercises per lesson.
- Do not mark the PR validated or merge until all exact-head checks are terminal and release gates are satisfied. No deployment.


## MT251 Transport Phenomena remediation — 27 December 2026

- Preserved the corrected Ergun worked example: viscous term 67.5 Pa m⁻¹, inertial term 131.3 Pa m⁻¹, total 198.8 Pa m⁻¹ and 2.0 m bed drop 397.5 Pa.
- Extended Lesson 2 with Navier–Stokes (simplified incompressible Newtonian form), Couette/plane-Poiseuille/inclined-film flow, Stokes drag and laminar flat-plate boundary-layer relations.
- Extended Lesson 3 with minimum-fluidisation force balance, Darcy porous-media law, tube-bank correlation limits, Bernoulli/pump head and power, Venturi/orifice/Pitot principles, compressible/nozzle behaviour and vacuum throughput/conductance.
- Extended Lesson 4 with critical insulation radius, semi-infinite transient conduction/error-function solutions, finite-difference stability, Dittus–Boelter/natural-convection correlation selection, LMTD, Chvorinov and radiation shields.
- Extended Lesson 5 with bulk-flow contribution, logarithmic mean concentration difference, Knudsen/Bosanquet diffusion and staged counter-current operation.
- Replaced selected practice items with Stokes-drag, minimum-fluidisation, LMTD and Knudsen-diffusion calculations. Regenerated `metallurgy-source/public/data/semester-four/mt251.json`; six lessons, four sections, two worked examples and six exercises per lesson remain.
- Backup branch `backup/mt251-before-remediation-20261227` preserves the pre-MT251-remediation head `5cf1579dcf2e0c58ff534ee4ca3da45f7b9ff1fe`.
- Remaining depth: tube-bundle/vacuum-pump design, isentropic nozzle calculations, full finite-difference/heat-exchanger design, radiation in participating gases, quantitative counter-current stage count and ladle-flow application. Exact-head CI and independent subject review remain release gates.


## MT251 cold-solve audit synchronization — 27 December 2026

- Compared the current MT251 L1–L6 solved-practice prompts against the retained 216-question cold-solve audit after the latest transport-phenomena remediation.
- Found and corrected four stale answer-sequence entries: L2 Stokes drag/Reynolds number; L3 minimum-fluidisation pressure gradient; L4 plane-wall heat rate and LMTD heat duty; L5 Knudsen diffusivity.
- Corrected the old L4 exercise-1 audit value from 100 kW to 10.0 kW. Re-derived the current answer from the authored problem data; no learner-facing content changed.
- Updated the consolidated academic review and cold-solve audit. This remains author-side verification, not independent subject review.


## Formula-sheet rendering correction and validation — 27 December 2026

- Fixed the Semester 4 generator's formula-expression normalization: it now removes backticks only when a whole formula expression is enclosed by a matching pair, preserving embedded balanced inline-code spans.
- Regenerated all six learner bundles' formula arrays and added an all-course regression for balanced formula delimiters. Corrected MT254's D50 formula wording. Manual check: 251 formula entries, zero unbalanced expressions; all six lesson/example/exercise contracts remain intact.
- Exact head `6eca5b875cfe6b2af3f31114980ad4ca3dabb12b` passed all 22 workflow runs to terminal state: 20 success, 2 skipped, 0 failure. Metallurgy regression/content regression, five non-production exports and repeat builds, Cloudflare asset-tree/Wrangler dry-run, site-wide route/theme/responsive/axe audit and open-source tooling validation passed.
- Backup branch `backup/mt254-formula-parser-passing-20261227` preserves the validated source/bundle/test state. No production deployment. Independent academic review, cohort confirmation and licensed/original visual assets remain release gates.

## MT253 stoichiometry remediation — 27 December 2026

- Lesson 6.4 now teaches a structured mass-to-moles, balanced-reaction, limiting-reactant, excess-reagent, theoretical-yield and mass-closure workflow.
- Added a multi-component ZnS/FeS₂ roasting worked example with 20% excess dry air and explicit ZnO, Fe₂O₃, SO₂, excess O₂ and N₂ streams. The unrounded input/output balance closes at 100.00%; the displayed 0.01 kg difference is rounding.
- Replaced four MT253 L6 practice prompts with quantitative stoichiometry checks; synchronized the 216-item cold-solve audit and extended the existing source/bundle regression.
- Regenerated MT253 from the six authored lesson tranches with the existing parser. The six-lesson/four-section/two-example/six-exercise contract is preserved.
- Backup branch `backup/mt253-stoichiometry-before-20261227` preserves pre-change head `ba5414b7cbbb402c86ad01a5f6a318324f585293`.
- Reproduced the repository generator's parsing/serialization rules in a read-only comparison: all six authored source tranches match their generated learner bundles byte-for-byte. All 257 formula entries across MT251–MT256 have balanced inline-code delimiters. Exact-head GitHub CI is still pending. This is a bounded content remediation, not independent academic approval or a claim that the full nine-hour stoichiometry scope is complete.

## MT251 heat-transfer quantitative extension — 27 December 2026

- Lesson 4 cylindrical refractory worked example now includes a critical insulation-radius calculation: `r_c=5.33 mm` versus a `200 mm` bare radius, so additional insulation reduces heat loss under the stated convection model.
- Replaced the fifth solved-practice item with an explicit finite-difference stability check: `Fo=0.25`, with a maximum stable time step of `10.0 s` for the stated grid and diffusivity.
- Regenerated the MT251 learner bundle from the six canonical lesson tranches; retained six lessons, four teaching sections per lesson, two worked examples and six exercises per lesson.
- Added regression guards and updated the cold-solve answer row. Backup branch `backup/mt251-heat-numerics-before-20261227` preserves the pre-extension branch state.
- Full transient temperature-field and heat-exchanger design problems remain open. Exact-head CI is pending.

## MT251 counter-current extraction stage-count extension — 27 December 2026

- Lesson 5 now includes the Kremser relation for ideal counter-current extraction with linear equilibrium and explicit constant-flow/dilute-solute assumptions.
- The second worked example calculates minimum ideal stages for `E=2.0` and a 10% raffinate target: two stages leave 14.29%; three leave 6.67%, so three ideal stages are required.
- Replaced one qualitative practice prompt with a quantitative stage-count check and updated regression/cold-solve evidence.
- Physical stage count still depends on stage efficiency; graphical McCabe–Thiele construction and plant-specific design remain open.
- The source preserves the six-lesson/four-section/two-example/six-exercise structure.


## MT251 choked-nozzle mass-flow extension — 27 December 2026

- Extended the existing Lesson 3 choked convergent-nozzle exercise with throat area and air gas constant, so it now calculates ideal mass flow as well as the critical throat state.
- Results: critical pressure 264.2 kPa, critical temperature 416.7 K, ideal choked mass flow 0.1808 kg s⁻¹. Discharge coefficient, boundary-layer and real-gas effects are explicitly excluded.
- Added the mass-flow relation to the formula sheet, regenerated the MT251 learner bundle and added regression assertions. Existing six-lesson/four-section/two-example/six-exercise contracts are unchanged.
- A preceding exact-head regression exposed a case-sensitive assertion defect: the solution correctly began “Three”, while the test searched for lowercase “three”. The assertion now normalises case. Backup branch backup/mt251-kremser-assertion-before-fix-20261227 preserves the pre-fix head.
- The cold-solve audit was also reconciled to the current Lesson 3 exercise order. Exact-head CI for the corrected assertion, nozzle extension and audit update is pending. No merge or production deployment.

- Refreshed the MT251 Lesson 3 row in the cold-solve audit to match the current six exercises, including the 12.0 Pa tube-bank estimate, choked-nozzle throat state and 0.1808 kg s⁻¹ ideal mass flow, and vacuum effective/nominal pump speeds. The previous row contained answers for superseded exercise prompts.


## MT251 transient heat-transfer and graphical extraction construction — 27 December 2026

- Added a complete explicit finite-difference temperature-field example to Lesson 4: five nodes, 0.010 m spacing, fixed 300 °C left boundary, insulated right boundary, initially 800 °C interior, α = 5.0×10⁻⁶ m² s⁻¹ and Δt = 5.0 s. The calculation reports all node temperatures through 25 s; Fo = 0.25 and Δt_max = 10.0 s.
- Preserved quantitative radiation practice after replacing the former radiation worked example with the transient field.
- Added the McCabe–Thiele staircase to Lesson 5 alongside the Kremser calculation. For m = 0.50 and E = 2.0, the three ideal stages are represented by x: 10.000 → 4.667 → 2.000 → 0.667 kg m⁻³ and y: 2.333 → 1.000 → 0.333 → 0.000 kg m⁻³. Added the operating-line formula and learner plotting coordinates.
- Added regression assertions for the transient node field, insulated-boundary update, radiation calculation, operating line and three-stage staircase. Backup branch backup/mt251-transient-mccabe-before-20261227 preserves the pre-remediation state.
- Exact-head CI for the current implementation is running; do not treat this checkpoint as validated until all runs on the final head are terminal. No merge or production deployment.


## MT256 quantitative outcome remediation — 27 December 2026

- Lesson 1 now defines a guard-banded acceptance rule and includes a worked practice decision: a 10.03 mm result passes a 9.95–10.05 mm nominal tolerance but its 10.00–10.06 mm expanded-uncertainty interval crosses the upper limit; conformity is not demonstrated under the stated rule. The cold-solve key is synchronized.
- Lesson 3 now includes the monochromatic Wien-approximation correction for optical pyrometry. At λ = 1.00 μm and spectral emissivity 0.80, a 1400 K brightness reading corresponds to approximately 1431 K actual surface temperature under the stated greybody approximation. The solution explicitly retains reflected-radiation and wavelength-dependent-emissivity limitations.
- The MT256-P1 synthetic data pack already contains all increasing/decreasing triplicate readings and instructor-only regression, residual, repeatability and hysteresis results. Corrected the academic review's stale note that the table was absent.
- Added source/bundle regression assertions and refreshed the MT256 cold-solve rows. Manual reproduction of the canonical generator parser confirms exact source/bundle parity for MT251 L4/L5 and MT256 L1/L3 at code checkpoint 828dcf6bd30ae64b729a96c0db67749889ca56ce.
- Backup branch backup/mt256-outcome-gaps-before-20261227 preserves the pre-guard-band/pyrometer state. Exact-head CI remains required; MATLAB runtime and a real LabVIEW VI remain unverified because local licensed software/institutional apparatus are not available in repository CI. Do not claim those practical outcomes are complete.


- MT256 Lesson 3 now adds a NIST Monograph 175 Type K high-temperature reference check: at 1000 °C, E = 41.2756 mV and local S = 38.981 μV °C⁻¹; a 41.2000 mV reading gives a local estimate of 998.1 °C. This is a local linearisation, not a full inverse-table conversion or a probe acceptance decision. The lesson directs users to the NIST inverse function, the probe's certificate and current ASTM E230/E230M requirements.
- Backup branch backup/mt256-nist-typek-before-20261227 preserves the pre-Type-K checkpoint. Exact-head CI and independent academic review remain mandatory.


## MT256 Type K tolerance comparison and exact-head validation — 27 December 2026

- Extended MT256-P1 with a high-temperature Type K reference check: NIST Monograph 175 gives 41.2756 mV and local S = 38.981 μV °C⁻¹ at 1000 °C; the synthetic 41.2000 mV reading gives a local estimate of 998.1 °C.
- Added the ASTM E230/E230M-23a initial tolerance comparison at 1000 °C: standard grade ±7.5 °C (greater of ±2.2 °C or 0.75%); special grade ±4.0 °C (greater of ±1.1 °C or 0.4%). These are initial tolerances for new, essentially homogeneous wire—not a guarantee for an aged/used probe. The project brief now requires students to state this limitation and check wire construction, recommended upper-temperature limit and the individual calibration certificate.
- Exact-head validation on code checkpoint 38d809163ad357f6d80ca4cc52926d37968158e2 completed with 38 successful checks, 14 skipped, zero failures. Metallurgy Regression Tests, Metallurgy Content Regression Tests, Metallurgy question-quality, all five export builds, deterministic Metallurgy rebuild, staged asset-tree/Wrangler dry-run, site-wide route/theme/responsive/axe audit and open-source tooling validation passed.
- The duplicate transient-field assertion was removed; the joined whole-example assertions passed. Source/bundle parity was independently reproduced for MT251 L3/L4/L5 and MT256 L1/L3. No production deployment or merge.
- Backup branch backup/semester4-all-checks-pass-before-handoff-refresh-20261227 preserves this validated code checkpoint. The documentation refresh itself creates a new PR head; recheck exact-head CI before release decisions.


## Final Semester 4 validation checkpoint — 27 December 2026

- Validated code checkpoint: 38d809163ad357f6d80ca4cc52926d37968158e2. The atomic documentation refresh is commit c6b59b96067c0d5e3073ccdabadaebb4606a47ad; this follow-up tracker commit records the final state.
- Exact-head validation at the code checkpoint: 38 successful checks, 14 skipped, zero failures. Metallurgy Regression Tests and the Semester 4 source/bundle checks passed; all five exact-source exports, clean Metallurgy rebuild, staged Cloudflare asset-tree/Wrangler dry-run, site-wide route/theme/responsive/axe audit and open-source tooling validation passed.
- No merge, production Worker deployment or export publication. PR #1597 remains draft and must be rechecked against current main and current head before any release decision.
- Remaining academic/practical gates: confirm the admission cohort and approved curriculum; obtain independent Metallurgical Engineering review; validate MATLAB in a licensed runtime and a real LabVIEW VI; obtain probe-specific high-temperature calibration evidence. MT251 still needs general tube-bank pressure-drop correlation, vacuum gas-load/pump selection, participating-gas radiation and heat-exchanger design.


## MT251 Lesson 3 vacuum and tube-bank scope clarification — 27 December 2026

- Added and checked vacuum chamber evacuation/pump sizing with finite line conductance: S_eff = 0.01535 m³ s⁻¹, nominal S_p = 0.0660 m³ s⁻¹, C = 0.020 m³ s⁻¹, for the stated 2.0 m³, 1000→100 Pa, 300 s, zero-gas-load idealisation.
- Added the supplied-coefficient tube-bank pressure-drop relation ΔP = K_bank(ρU_max²/2), with explicit instruction that K_bank and its reference velocity must match the geometry. A general arrangement/Reynolds-dependent tube-bank pressure-drop correlation is still outstanding.
- Clarification: the 12.0 kPa numerical worked example is Darcy–Weisbach pressure loss in a turbulent straight pipe using a supplied Darcy factor; it is not a tube-bank pressure-drop result. Added regression assertions to prevent this distinction from being lost.
- Remaining MT251 flow gaps: measured/real vacuum gas load and outgassing, diffusion/ion pump selection, validated tube-bank pressure-drop correlations, participating-gas radiation and heat-exchanger design.


- Final flow-scope regression checkpoint: source/bundle tests now assert the finite-line-conductance vacuum sizing values (S_eff = 0.01535 m³ s⁻¹, S_p = 0.0660 m³ s⁻¹), the supplied-coefficient tube-bank pressure-drop relation, and that the 12.0 kPa example is straight-pipe Darcy–Weisbach loss. Backup branch backup/mt251-flow-scope-checkpoint-before-trigger-20261227 preserves the pre-trigger state. Exact-head CI on the resulting commit is required.


## MT251 Jakob tube-bank pressure-drop correction — 28 December 2026

- Added arrangement-specific Jakob gas-bank friction factors for inline and staggered tube banks, using maximum-flow-area velocity, Reynolds number and number of rows. The example gives 15.7 Pa inline and 36.0 Pa staggered; the source notes approximately ±25% empirical scatter.
- Removed the superseded supplied-coefficient-only `K_bank` shortcut from the authored lesson and generated MT251 formula sheet. Heat-transfer and pressure-drop correlations remain explicitly distinct.
- Updated the academic review and handoff to replace the stale statement that a general tube-bank pressure-drop correlation was still outstanding.
- Exact-head CI, generated-source parity and independent subject review remain release gates. No merge, export publication or production deployment.


### MT251 Lesson 4 shell-and-tube preliminary design — 28 December 2026

- Added 1–2 shell-and-tube LMTD correction, energy-balance closure, outside-area sizing, tube-count rounding, tube-side Darcy–Weisbach pressure-drop screening and a bounded Kern shell-side method overview to MT251 L4.
- Worked design closes both stream duties at 62.7 kW; LMTD 42.45 K; F_T 0.9262; required area 3.19 m²; 14 tubes × 4.0 m give 3.35 m²; tube-side velocity 0.442 m s⁻¹; Re 9.24×10³; estimated tube-side Δp 1.79 kPa.
- The lesson explicitly does not claim shell-side Δp or complete mechanical design. Baffle geometry, clearances, shell-side friction-factor data, vibration/expansion and code checks remain required for real equipment.
- Updated the generated MT251 L4 bundle and source regression; synchronized the L4 cold-solve answer. Backup: `backup/mt251-before-heat-exchanger-design-20261228` at `474b3141893a4b1582ff288d495e2969b0cecda5`.
- Exact-head CI is pending; keep PR #1597 draft/unmerged/undeployed. Independent academic review and cohort applicability remain release gates.


### MT251 Lesson 4 participating-gas radiation — 28 December 2026

- Added WSGG theory for participating CO₂/H₂O gas, clear spectral window, sum-to-one weights, gas emissivity, source-temperature-dependent absorptivity and net gas-to-black-wall flux.
- Replaced the grey-surface practice item with a bounded calculation using explicitly illustrative, non-literature-fit coefficients: ε_g = 0.3082; α_g = 0.2862 at an 800 K irradiation source; net flux = 29.6 kW m⁻².
- Added ANSYS CFX and Trivic (2004) references; the exercise does not claim a full furnace radiative-transfer solution or real fitted coefficients.
- MT251 L4 now has 25 formulas and retains 2 examples / 6 exercises. Bundle and regression updated; cold-solve key synchronized. Backup `backup/mt251-before-wsgg-radiation-20261228` preserves head `cef80ad902d6bbc28fa93566119ea8e09d178193`.
- Exact-head CI/generator validation pending. Keep PR #1597 draft, unmerged and undeployed.


### MT251 extraction efficiency and ladle teeming — 28 December 2026

- L5 now calculates a preliminary physical-stage count from the ideal-stage result and a supplied overall stage efficiency: 3 ideal stages / 0.70 → 5 physical stages. Clearly marked as a screening estimate; equipment-specific efficiency/hydraulic design remains required.
- L6 now includes Torricelli ladle discharge and constant-area falling-head integration. Initial flow = 8.52×10⁻³ m³ s⁻¹, mass flow = 59.7 kg s⁻¹, drain interval = 233.5 s (3.89 min) for the stated synthetic case. Explicitly excludes changing C_d, nozzle wear/blockage, slag/vortexing and nonuniform geometry.
- MT251 L5/L6 bundles, regression assertions and cold-solve key updated; backup `backup/mt251-before-ladle-and-stage-efficiency-20261228` at `cf8850e49e37eaba3ddb31a38410c8230f1dc392`.
- Content work for the listed MT251 gaps is now present; independent technical review, syllabus confirmation and exact-head validation remain. Do not merge/deploy until release gates pass.


### MT253 copper electrorefining route and anode-slime balance — 28 December 2026

- Completed the conventional copper path in L4: matte converting → blister copper → fire refining/oxygen adjustment → cast impure anodes → electrorefined cathode. Added source references.
- Expanded L5 copper electrorefining: soluble impure anode, acidified CuSO₄–H₂SO₄ electrolyte, cathode deposition, soluble impurity bleed/purification and noble/insoluble anode-slime recovery. Explicitly distinguishes electrorefining from electrowinning.
- New Faraday/material-balance practice: 500 kg anode at 98.0 wt% Cu / 0.20 wt% Ag / 0.10 wt% Au, 15.0 kA for 24 h, 95% Cu current efficiency. Results: 405.4 kg Cu cathode; 1.00 kg Ag and 0.500 kg Au in anode; stipulated slime recoveries 0.950 kg Ag and 0.490 kg Au. The 84.6 kg Cu not represented by cathode product is not mislabelled as slime.
- Regenerated MT253 L4/L5 bundle, added regression coverage and synchronized cold-solve key. Backup `backup/mt253-before-copper-electrorefining-20261228` preserves head `3a317c7b27f2dafbe608c517f59f678d047702be`.
- Independent review of wider process/by-product scope and nine-hour stoichiometry syllabus remains; exact-head CI/generator validation pending.


### MT254 relativistic SAED calibration and BCC indexing — 28 December 2026

- Deepened TEM/SAED worked example with relativistic electron wavelength at 200 kV, 1.00 m camera length and two measured ring radii. Calculated d₁ = 0.2024 nm and d₂ = 0.1434 nm; ratio 1.411 is consistent with √2 for candidate BCC (110)/(200); lattice parameter estimates 0.2862 and 0.2868 nm, mean 0.2865 nm.
- Added relativistic wavelength relation and references to current ISO 25498:2025, a relativistic electron-diffraction review and the camera-constant derivation. Added regression checks for inputs, d-spacings, indexing ratio, lattice parameter and corroboration boundary.
- Regenerated MT254 L6 learner bundle; retained 4 sections / 2 examples / 6 exercises. Updated cold-solve key. Backup remains the earlier MT253/MT254-safe point `backup/mt253-before-copper-electrorefining-20261228` at `3a317c7b27f2dafbe608c517f59f678d047702be`.
- Visual microscopy datasets still require licensed/original assets and accessible alternatives. Exact-head CI pending.


### MT255-P5 XPS consistency and fitting remediation — 28 December 2026

- Confirmed both synthetic survey rows close to 100 at.%: cleaned 66 Al + 24 O + 10 C; oxidised 48 Al + 45 O + 7 C. All supplied high-resolution cues (Al 2p, O 1s, C 1s) correspond to survey-detected elements; no Fe 2p component is supported.
- Added O/Al trend calculation: cleaned 0.364; oxidised 0.938; 2.58-fold increase. The lesson explicitly avoids claiming stoichiometric Al₂O₃ from the survey ratio and distinguishes peak-position cues from raw high-resolution spectra/fitted components.
- Corrected the XPS sensitivity-factor notation and added guidance on backgrounds, line shapes, FWHM, physically constrained components, survey consistency and conditional C 1s 284.8 eV charge referencing/differential charging.
- Added NIST XPS Database and Caltech practical XPS fitting/charge-reference sources. Regenerated MT255 L5 bundle; retained 4 sections / 2 examples / 6 exercises; updated regression and cold-solve key.
- Backup `backup/mt255-xps-audit-before-20261228` preserves pre-change head `aa1719e9ada26e2c27f9fe42d86d744fedab8156`. The two intended content edits were briefly written to the default branch because a branch argument was omitted; I immediately backed up that transient state and restored both main files to the exact pre-change blob SHAs. All intended edits are now on the PR branch only. No lasting main content difference.
- Remaining MT255 work: quantitative hyphenated-method/AFM/AAS dataset validation and independent specialist review. Exact-head CI pending.


### MT255 AFM calibration and roughness increment — 28 December 2026

- Added AFM vertical-axis correction `C_z=h_std/h_meas`, profile `Ra` and `Rq` equations, and an 8-point leveled height profile tied to a 100.0 nm step standard measured as 98.0 nm.
- Results: `C_z=1.0204`; uncorrected `Ra=1.000 nm`, `Rq=1.225 nm`; corrected `Ra=1.020 nm`, `Rq=1.250 nm`. The lesson distinguishes profile `Ra/Rq` (ISO 21920-2) from areal `Sa/Sq` (ISO 25178-2) and retains tip convolution, force deformation, filtering and lateral-calibration caveats.
- Added ISO references and regression checks; regenerated MT255 L5 bundle. It retains 4 sections / 2 examples / 6 exercises, with 9 formula entries. Backup `backup/mt255-before-afm-calibration-20261228` preserves pre-AFM head `b591ffa0e870a709d72cbd4ddbcc360eb29db608`.
- Remaining MT255 quantitative gap is AAS/hyphenated methods plus independent specialist review and visual-asset provenance.


### MT255 AAS standard-addition calculation — 28 December 2026

- Added standard-addition theory and a four-point synthetic Cu dataset to MT255 L4. Four 10.00 mL aliquots were brought to 25.00 mL with 0–3 mL of 10.0 mg L⁻¹ standard; absorbances 0.210, 0.290, 0.370, 0.450.
- Linear response: `A=0.0800V_s+0.210`; x-intercept `−2.625 mL`; original digest concentration `C_x=2.625 mg L⁻¹`. Assumptions/limits (linear response, constant final volume and matrix, unresolved chemical/spectral interference) are explicit.
- Regenerated MT255 L4 bundle, added regression assertions and updated cold-solve key. Backup `backup/mt255-before-aas-standard-addition-20261228` preserves pre-change head `f278280e6da6fbd740aa94bc788d0a6922e73ab9`.
- Remaining MT255 work is quantitative hyphenated-method validation, independent review and visual-asset provenance.


### MT255 quantitative hyphenated-method datasets — 28 December 2026

- MT255 L2 now includes a GC–MS internal-standard calibration exercise: `A_A/A_IS=0.250C_A+0.020`, ratio 0.520, 4× dilution → 2.00 mg L⁻¹ in diluted sample and 8.00 mg L⁻¹ original.
- Added TGA–MS CaCO₃ decomposition mass-balance exercise: 20.00 mg sample, observed 8.60 mg loss, theoretical CO₂ loss 8.79 mg, 43.0% mass loss and 97.8% apparent decomposition. Explicitly distinguishes m/z=44 species evidence from absolute gas quantification, which requires calibrated transfer/detector response.
- Added formulae and regression assertions; regenerated MT255 L2 bundle; cold-solve key synchronized. Backup `backup/mt255-before-hyphenated-datasets-20261228` preserves head `4196ae32df5464732db0e429d16fcff61a45559d`.
- MT255 quantitative coverage now includes XPS survey/fitting, AFM calibration/roughness, AAS standard addition, GC–MS internal standard and TGA–MS mass balance. Remaining academic gates are independent subject review and licensed/original microscopy/scanning-probe visual assets.
