# Current source/export checkpoint — 28 December 2026

**Main baseline at this checkpoint:** `945e587e5b444cbdd09a656c41865c4f4953b22e` (this follow-up changes status documentation only).
**Current Metallurgy source commit:** `73bb8051ca97bc8a0a7047a4eb8719845d8bc5b6` (PR #1661, merged; exact-head content CI passed 7/7).
**Current Metallurgy export:** `e7bbef755181781d1ed9ab8834d473a420132c9d` (PR #1663, merged; `metallurgy/.source-commit` points to source commit `73bb8051ca97bc8a0a7047a4eb8719845d8bc5b6`; build ID `metallurgy-7c0454b9986e991934f2`).
**Current production Worker:** `8a4bf9d2-1d35-4263-8cd9-b75087a15311`, deployed by Cloudflare run #52263095554 from main commit `19f8a959376808a9d517792eaced6d012e9216fc`.

## Semester 4 MCQ practice correction — PR #1669

- The six Semester 4 course routes were already integrated and deployed; this follow-up fixes the actual Practice workspace, which previously asked learners to type written working that the platform could not grade.
- PR #1669 maps all 216 existing practice exercises (36 in each of MT251–MT256) to four selectable options and one answer key. The existing lesson stems and worked explanations remain the content source; the current workspace provides automatic checking, correctness feedback and explanation display.
- MCQ answers/results use a new browser-local key. Existing written drafts under the former key are preserved and are not migrated or deleted.
- The change adds a 216-question coverage/answer-key/UI regression test plus Chromium acceptance for all 216 questions across six routes, including selection, grading, explanation display, navigation, per-course answer persistence and legacy-draft preservation; the MCQ data and browser-test sources are recorded in the curriculum quality profile.
- PR #1669 is open. Do not treat its code as merged or deployed until exact-head checks and the applicable release gate pass.
- The MCQ answer keys/distractors still need independent Metallurgical Engineering sample review. This does not change the provisional 2025-cohort scope or the exclusion of the 2026–27 cohort.


## MT252 correction and publication state

- PR #1661 corrected MT252 Lessons 2 and 6: Cu–Ni is isomorphous over its higher-temperature solidification range, but the low-temperature FCC miscibility gap must be acknowledged. The pinned an Mey/ORCHID assessment predicts 641.72 K at x_Ni≈0.5992; Turchanin et al. (2007) report 605 K at x_Ni=0.60 from a different thermodynamic assessment. Both are model predictions, not experimental measurements.
- The lesson drafts, source learner JSON and static learner bundle were synchronized; a regression test protects the caveat and both assessment-specific values.
- Generated export PR #1663 merged as `e7bbef755181781d1ed9ab8834d473a420132c9d`; the export freshness gate passed and the new MT252 caveat is included in the deployed static asset tree.
- Cloudflare run #52263095554 passed the five-export freshness check, asset policy, content registry/routes, Studies/navigation interoperability, search compatibility, Worker deployment and post-deploy production smoke checks. The deployed Worker version is `8a4bf9d2-1d35-4263-8cd9-b75087a15311`.
- The smoke verified the published module routes, Metallurgy landing and MT200 practice/paper assets, Open Source tooling assets, Bookkeys, Maths Trainer and production search. PR #1664 merged direct GET checks for MT251–MT256. Read-only production smoke run #52265266000 pinned current Worker `8a4bf9d2-1d35-4263-8cd9-b75087a15311` and successfully verified all six direct routes, including their individual course identity and cohort-scope notices. PR #1666 ensures changes to this tracker trigger the read-only smoke; the resolver reads only the active top checkpoint's `Current production Worker` field and ignores historical Worker IDs. A second read-only production smoke run #52265750448 passed on the documentation PR head and resolved the same current Worker. PR #1667 removed the redundant tracker-parser assertion; mainline Site Navigation Contract and Guideline checks passed on `d939407ced9576e987ad281300a032e2a137c1df`.
- These two documents remain the canonical Semester IV release-evidence owners; source/export/deployment and direct route-smoke results are recorded here rather than in a parallel status registry.
- PR #1662 merged the additional primary-source/CALPHAD academic audit. Experimental 20/40/60 wt% boundary extraction, independent pycalphad reproduction and independent Metallurgical Engineering review remain open.
- The six Semester IV courses remain explicitly provisional for the 2025 admission cohort and must not be represented as the 2026–27 Semester IV curriculum. Deployment is not academic approval.
- No Lectern implementation was changed.

## Production release note

- The first Semester IV release was deployed by run #52261347961 (Worker `473e2997-6b74-4a0f-92a0-6ae94d2a8369`).
- The follow-up MT252 source/export update was deployed by run #52263095554 (Worker `8a4bf9d2-1d35-4263-8cd9-b75087a15311`).
- A duplicate run #52261392175 failed before deployment while fetching the pinned offline C++ compiler asset; it did not roll back or replace either successful Worker. The later #52263095554 run fetched the same pinned assets successfully. No compiler implementation change was made.


---

# Previous production publication — 28 December 2026 (source baseline 22a673)

## Source and static exports

- Source PR #1646 merged as `22a6736424700f7d5d9a7b7450f83f24cbad8661`.
- All five generated exports were refreshed and merged from that exact source commit:
  - Metallurgy PR #1655 — merge `43940d6f7981725fbaf7ed272bf0a84f4e0b9bcc`
  - Logical Reasoning PR #1652 — merge `00bca2b995d60968bdff8beee5721a0f2aaafadd`
  - Statistics PR #1653 — merge `7cfcb41f3a9785d4e48e348be2bf77560dd770bf`
  - Probability PR #1654 — merge `4343368c951b377597e18a1df23a55446decac69`
  - Linear Algebra PR #1656 — merge `dc51a430136e8d582981f14c13b584b81e230fe8`
- All five `.source-commit` markers point to source commit `22a6736424700f7d5d9a7b7450f83f24cbad8661`. The comparison from that source commit to current main shows no later changes in the five export source directories or `shared/`.

## Production deployment

- Cloudflare deployment run [#52261347961](https://github.com/guiltythreee/Limitless/actions/runs/52261347961) completed successfully on this main head.
- Wrangler reported Worker version `473e2997-6b74-4a0f-92a0-6ae94d2a8369`.
- The production freshness gate, static-asset policy, content registry/routes, Studies/navigation interoperability, search-index compatibility and deployment all passed.
- Production smoke checks passed for published study routes and excluded build/source assets, seven Open Source tooling routes/assets, the existing Bookkeys reader, Maths Trainer runtime and progress-backup round trip, and the production search index.
- The smoke output includes the published Metallurgy Semester 4 route set. The generated export contains all six direct course-route HTML files (MT251–MT256); each retains the 2025-cohort and provisional-review notice.
- The `Live site` status was set to success: `Published to the live site`.

## Duplicate dispatch note

A second, redundant workflow dispatch [#52261392175](https://github.com/guiltythreee/Limitless/actions/runs/52261392175) failed during the pre-deployment fetch of pinned offline C++ compiler assets. Its deployment and smoke steps were skipped; it did not alter the successful Worker version above. The successful run #52261347961 is the authoritative production release.

## Academic status and scope

- Learner-facing pages retain the **provisional — awaiting independent academic review** notice.
- Independent Metallurgical Engineering review of technical explanations, numerical keys and worked examples remains outstanding. Automated checks and production deployment do not constitute academic sign-off.
- This track applies to the **2025 admission cohort** and must not be presented as the 2026–27 Semester IV curriculum.
- PR #1597 and duplicate integration PR #1651 are closed as superseded by PR #1646. No Lectern source changes were made.

---

# Historical checkpoint — 28 December 2026 (pre-final export refresh and production deployment)

This checkpoint records an intermediate state. The production publication addendum above is authoritative for the final release state.

**Main at this historical checkpoint:** `4343368c951b377597e18a1df23a55446decac69`. This checkpoint supersedes older Semester 4 handoff statements that PR #1597 remains open or that no integration has occurred.

## Current repository and PR state

- Original PR **#1597 is closed**. Its current-main replacement, **PR #1646**, merged on 28 December at source commit `22a6736424700f7d5d9a7b7450f83f24cbad8661`.
- PR #1651, the duplicate `release/metallurgy-semester-4-2025-20261228` integration snapshot, is closed and unmerged. PR #1646 is the authoritative source integration; do not merge the duplicate branch.
- The 2025 cohort scope remains required. MT251–MT256 must remain labelled provisional pending independent Metallurgical Engineering academic review and must not be presented as the 2026–27 Semester IV curriculum.

## Source and generated export

- Current main contains the Semester 4 source integration at `22a6736424700f7d5d9a7b7450f83f24cbad8661`.
- Generated export commit `43940d6f7981725fbaf7ed272bf0a84f4e0b9bcc` is an ancestor of current main. `metallurgy/.source-commit` points to the exact source commit above.
- All six generated direct course route HTML files exist under `metallurgy/semester-four/mt251/` through `mt256/`. Each contains the 2025 cohort, provisional-review and 2026–27 exclusion notice. The Metallurgy export freshness check confirmed source commit `22a6736424700f7d5d9a7b7450f83f24cbad8661` and deterministic build ID `metallurgy-fdb350e26ff9eb9d885f`.
- The original source branch's reported validation (19 successful, 1 intentionally skipped, 0 failed) is historical evidence. Do not represent it as a fresh full-suite run on merged commit `22a673`; no complete exact-head suite for that merged commit was surfaced in this checkpoint.

## Production release state — historical intermediate checks

- Earlier run [#52260120352](https://github.com/guiltythreee/Limitless/actions/runs/52260120352) correctly withheld deployment while four exports were stale. The five export refresh PRs listed in the production publication addendum above subsequently merged.
- The final exact-main deployment and production smoke checks are recorded in the addendum above. Do not use the earlier pending/skip status as the current release state.

## Reuse decision and next action

- **Decision: Take/Borrow.** The implementation extends the canonical Metallurgy registration, shared lesson loader/parser/LessonView and practice workspace, Degree Planner catalogue and curriculum-quality profile system. No competing architecture or new dependency was introduced.
- Preserve the current learner-facing provisional notice and the existing capability assertions. Do not merge the stale integration branch.
- Next: obtain independent Metallurgical Engineering review of the technical explanations, numerical keys and worked examples. The 2025 cohort scope and provisional label remain mandatory until that review is complete.
---

## MT251 Jakob tube-bank pressure-drop increment — 27 December 2026

- Backup `backup/mt251-vacuum-assertion-before-fix-20261227` preserves the pre-fix head `b09d04ed080b8b480f0ad40324816ebc0b84acbb`.
- Corrected the stale vacuum formula-name test assertion. Added Jakob inline/staggered gas tube-bank pressure-drop theory, maximum-gap-velocity selection and a five-row worked calculation. `Re_max=9.56×10³`; `Δp_inline=15.7 Pa`; `Δp_staggered=36.0 Pa`.
- The new exercise distinguishes the Jakob bank friction factor from pipe Darcy/Fanning factors, identifies the controlling transverse/diagonal gap and records the empirical ±25% uncertainty and omitted equipment losses.
- Source, generated learner bundle, tests, academic review and cold-solve audit updated together. Exact parser parity and exact-head CI pending. No merge or deployment.

## MT251 vacuum gas-load increment — 27 December 2026\n\n- Backup: `backup/mt251-vacuum-gas-load-before-20261227` at `301cdd9897ce0675002ed95632ffb07eabb278af`.\n- Lesson 3 now covers gas-load sources, rate-of-rise measurement, steady and transient chamber pressure, and practical roughing/high-vacuum pump-selection constraints. The former superficial-velocity practice item was replaced by a worked gas-load/conductance sizing problem; superficial velocity remains in the lesson theory and Ergun formula.\n- Worked design: `Q_total=5.0×10⁻⁶ Pa m³ s⁻¹`, `S_eff=0.050 m³ s⁻¹`, `S_p=0.0667 m³ s⁻¹` for the supplied chamber/outgassing/process-load/line data.\n- Source, generated bundle and regression assertions were updated together. Exact parser parity and exact-head CI are pending.\n\n# Metallurgy Semester 4 implementation handoff — 27 December 2026

## Repository state

- Repository: guiltythreee/Limitless.
- Active PR: #1597, draft/open/unmerged/undeployed.
- Working branch: docs/metallurgy-semester-4-clean-20261226.
- Base: main at 31166845825c4c01e9f5b421d795a6c66a8381c0.
- Latest exact-head validated code checkpoint before this handoff refresh: 38d809163ad357f6d80ca4cc52926d37968158e2.
- Known-good manual parser-parity checkpoint: 38d809163ad357f6d80ca4cc52926d37968158e2; exact source/bundle equality independently reproduced for MT251 L3/L4/L5 and MT256 L1/L3.
- PR was 382 commits ahead of main, zero behind, with 44 changed files at the last comparison; re-fetch PR and compare against current main before any merge decision.

## Completed in this checkpoint

- MT253 L6 formula expression normalized to `n=m/M` in authored source and learner bundle. The previous exact-head failure was an expression mismatch, not a wrong lesson-section index.
- MT251 L4 now contains a five-node explicit finite-difference transient temperature field through 25 s, including the insulated-end update, Fo = 0.25 and Δt_max = 10.0 s. Quantitative radiation practice remains present.
- MT251 L3 compares Zukauskas inline/staggered tube-bank heat-transfer correlations with the five-row correction (F = 0.93), giving h = 87.8 and 93.6 W m⁻² K⁻¹. It includes a supplied-coefficient tube-bank pressure-drop relation, ΔP = K_bank(ρU_max²/2), but no validated general arrangement/Reynolds-dependent bank pressure-drop correlation. It also calculates a choked convergent-divergent nozzle (A_e/A* = 2, M_e = 2.197, T_e = 254.4 K, p_e = 46.97 kPa, u_e = 702.5 m s⁻¹, ṁ = 0.1808 kg s⁻¹) and ideal vacuum pump/line sizing (S_eff = 0.01535 m³ s⁻¹, S_p = 0.0660 m³ s⁻¹, C = 0.020 m³ s⁻¹). The 12.0 kPa worked example is Darcy–Weisbach straight-pipe pressure loss, not tube-bank pressure drop. Real gas load/outgassing and diffusion/ion pump selection remain open.
- MT251 L5 includes the McCabe–Thiele equilibrium/operating-line staircase for E = 2.0 and three ideal stages. Coordinates: x = 10.000 → 4.667 → 2.000 → 0.667 kg m⁻³; y = 2.333 → 1.000 → 0.333 → 0.000 kg m⁻³.
- MT256 L1 adds a quantitative guard-band conformity decision; MT256 L3 adds a monochromatic Wien-approximation emissivity correction (1400 K brightness → approximately 1431 K actual at ελ = 0.80 and λ = 1.00 μm).
- MT256 L3 and P1 now include a NIST Monograph 175 Type K reference check at 1000 °C (41.2756 mV; local S = 38.981 μV °C⁻¹); a synthetic 41.2000 mV reading gives a local estimate of 998.1 °C. The P1 extension compares ASTM E230/E230M-23a initial tolerances: ±7.5 °C standard and ±4.0 °C special at 1000 °C. These tolerances apply to new, essentially homogeneous wire, not a used probe; verify the probe certificate, wire construction and recommended upper-temperature limit.
- MT256-P1 data pack already contains full increasing/decreasing triplicate readings and instructor-only regression/residual/repeatability/hysteresis values; academic review corrected to reflect that evidence.
- Regression assertions added for the MT251 transient/stage construction and MT256 guard-band/pyrometer additions.
- Manual reproduction of the repository parser confirmed exact source/bundle equality for MT251 L3/L4/L5 and MT256 L1/L3 at code checkpoint 38d809163ad357f6d80ca4cc52926d37968158e2.

## Backups

- backup/mt253-formula-expression-before-fix-20261227
- backup/mt251-transient-mccabe-before-20261227
- backup/mt256-outcome-gaps-before-20261227
- backup/mt256-nist-typek-before-20261227
- backup/mt256-typek-tolerance-before-20261227
- backup/mt251-duplicate-regression-assertions-before-fix-20261227
- backup/semester4-all-checks-pass-before-handoff-refresh-20261227
- Earlier course-specific backups remain in the branch history and tracker.

## Validation and release state

- Exact-head CI on code checkpoint 38d809163ad357f6d80ca4cc52926d37968158e2 completed: 38 successful checks, 14 skipped, zero failed. Metallurgy Regression Tests, Metallurgy Content Regression Tests, Metallurgy question-quality, five export builds, deterministic Metallurgy rebuild, staged asset-tree/Wrangler dry-run, site-wide route/theme/responsive/axe audit and open-source tooling validation all passed.
- The Semester 4 regression initially exposed a duplicate brittle assertion requiring the transient table and conclusion time label in one paragraph. The duplicate assertions were removed; whole-example checks then passed. Additional assertions now cover finite-conductance vacuum sizing and the distinction between the supplied tube-bank pressure-drop relation and the 12.0 kPa straight-pipe example.
- This documentation refresh creates a new PR head; re-fetch and rerun exact-head CI before any release decision.
- No merge, export publication or production Worker deployment was performed.
- Release gates remain: confirm the applicable admission cohort (the MT251–MT256 / 23-credit set is the 2025 curriculum and must not be presented as the AY 2026–27 Semester IV for newly admitted cohorts); independent Metallurgical Engineering review; licensed/original visual assets and accessible alternatives.
- MATLAB execution in a licensed local runtime and a real LabVIEW VI remain unverified. The authored MATLAB script and LabVIEW task specification are not proof of local practical execution.

## Remaining work

1. Re-fetch current main, PR head, open PRs, checks and repository instructions before continuing.
2. Check exact-head CI and fix only demonstrated failures. Preserve the existing source/bundle parser contract; latest MT251 L3 additions require terminal exact-head regression and build validation.
3. MT251 now includes the Jakob gas-bank pressure-drop correlation for inline and staggered arrangements, with maximum-gap velocity, Reynolds number, row count and an explicit empirical uncertainty band. It still needs independent subject review of correlation assumptions/applicability, real vacuum gas-load/outgassing and diffusion/ion-pump selection, participating-gas radiation and full heat-exchanger design. The current vacuum sizing remains a zero-gas-load constant-speed idealisation.
4. MT256 still needs local MATLAB/LabVIEW access and execution evidence, probe-specific high-temperature calibration certificates and in-situ traceable checks, and independent review of the synthetic measurement datasets. The NIST/ASTM teaching comparison does not certify a used probe.
5. Keep course profiles in needs-review status until admission-batch scope and independent subject review are resolved. Do not merge or deploy merely because CI is green.

## Constraints

- Do not touch Lectern unless explicitly requested.
- Do not add paid/hosted services or new dependencies without approval.
- Preserve the six-lesson/four-section/two-example/six-exercise structure and canonical registrations.
- Uploaded source content remains source of truth; preserve authored wording except for explicitly targeted corrections.
## Latest MT251 L3 design work — 27 December 2026

- Backup: `backup/mt251-correlation-cd-nozzle-before-20261227` from pre-change head `daccb14da1bab442add2f8e33eb7ee78e766feb6`.
- Zukauskas inline/staggered heat-transfer correlation selection uses the stated validity range and five-row correction; calculated h values are 87.8 and 93.6 W m⁻² K⁻¹. Heat-transfer and pressure-drop correlations remain distinct.
- Convergent-divergent nozzle area ratio 2.00 gives supersonic Mach 2.197 and ideal exit state 254.4 K, 46.97 kPa and 702.5 m s⁻¹, with choked mass flow 0.1808 kg s⁻¹.
- Authored source and generated bundle match exactly under the canonical parser for MT251 Lesson 3. Exact-head regression/export/site-quality/open-source checks passed at 38d809163ad357f6d80ca4cc52926d37968158e2; this is still a draft, unmerged and undeployed PR.


## MT251 Jakob tube-bank pressure-drop update — 28 December 2026

- Added arrangement-specific Jakob pressure-drop factors and a worked inline/staggered comparison: 15.7 Pa and 36.0 Pa, respectively, for the stated five-row bank. The empirical treatment carries approximately ±25% scatter.
- Removed the superseded supplied-coefficient-only `K_bank` expression from the learner formula sheet; authored source and generated MT251 bundle are synchronized.
- Exact-head CI, parser/source parity and independent Metallurgical Engineering review remain required. No merge, export publication or production deployment.


## MT251 shell-and-tube heat-exchanger increment — 28 December 2026

- Backup branch `backup/mt251-before-heat-exchanger-design-20261228` preserves pre-design head `474b3141893a4b1582ff288d495e2969b0cecda5`.
- Lesson 4 now teaches energy-balance closure, true counter-current LMTD, the 1–2 shell-and-tube correction factor, outside-area sizing, tube-count rounding, tube-side velocity/Reynolds/Darcy pressure drop and a bounded Kern shell-side preliminary estimate. NPTEL and open-access Kern references are linked in the authored source.
- The new sixth practice item calculates 62.7 kW on both sides, LMTD 42.45 K, R 1.20, P 0.3571, F_T 0.9262, required area 3.19 m², 14 tubes/3.35 m² installed area, tube velocity 0.442 m s⁻¹, Re 9.24×10³ and estimated tube-side Δp 1.79 kPa.
- The exercise explicitly stops short of a complete exchanger design: shell-side pressure drop requires shell/baffle geometry and a matching Kern friction-factor method; vibration, thermal expansion, materials, fouling and code checks are also outstanding.
- MT251 L4 learner bundle regenerated from the canonical source parsing contract; four sections, 22 formulas, two examples, six exercises and checkpoint retained. Source regression and cold-solve key updated. Exact-head generator/CI validation remains pending.
- No merge, production export publication or Worker deployment. Keep Lectern untouched. Independent Metallurgical Engineering review and admission-cohort applicability remain release gates.


## MT251 participating-gas radiation increment — 28 December 2026

- Backup `backup/mt251-before-wsgg-radiation-20261228` preserves pre-WSGG head `cef80ad902d6bbc28fa93566119ea8e09d178193`.
- Lesson 4.3 now introduces WSGG for participating CO₂/H₂O furnace gases, including the clear-gas window, weighting constraints, emissivity weights at gas temperature and absorptivity weights dependent on irradiation-source temperature. Net gas-to-black-wall flux is stated for the simplified uniform-slab case.
- Exercise 4 supplies illustrative coefficients (explicitly not a published fit): ε_g = 0.3082; α_g = 0.2862 for an 800 K wall source; q'' = 29.6 kW m⁻². It explicitly prohibits assuming α_g = ε_g when the source and gas temperatures differ and excludes soot/scattering/nonuniform gas/wall-reflection effects.
- Added ANSYS CFX WSGG and D.N. Trivic (2004) references. Rebuilt MT251 L4 bundle; 4 sections, 25 formulas, 2 examples, 6 exercises and checkpoint retained. Updated regression and cold-solve key.
- A stale test from the pre-Jakob L3 implementation still expected the removed supplied-coefficient `K_bank` formula; it was replaced with a regression that rejects the superseded shortcut. Backup `backup/mt251-jakob-stale-assertion-before-fix-20261228` preserves the failing pre-fix head.
- Exact-head CI and generator check remain pending. No merge, export publication or Worker deployment. Lectern remains out of scope.


## MT251 extraction efficiency and ladle-teeming increment — 28 December 2026

- Backup `backup/mt251-before-ladle-and-stage-efficiency-20261228` preserves pre-increment head `cf8850e49e37eaba3ddb31a38410c8230f1dc392`.
- L5 extraction practice now calculates three ideal stages for the 10% raffinate target and estimates five physical stages at an assumed overall stage efficiency of 0.70. This is explicitly a preliminary count, not a detailed tray or contactor design.
- L6 adds Torricelli discharge and variable-head drain time for a simplified ladle: `Q_i=8.52×10⁻³ m³ s⁻¹`, `ṁ_i=59.7 kg s⁻¹`, and 233.5 s to fall from 1.50 m to 0.30 m. Constant area/density/C_d, open discharge and negligible free-surface velocity are assumed; nozzle wear/blockage, slag, vortexing and geometry changes are excluded.
- Updated authored source, learner JSON L5/L6, content regression assertions and cold-solve key. Both lesson contracts retain 4 sections / 2 examples / 6 exercises / checkpoint. L5 formula count 14; L6 formula count 10.
- MT251's identified content gaps are now substantially covered. Remaining gates: independent specialist review, cohort syllabus confirmation, exact-head generator/CI and visual/browser acceptance. No merge or deployment. Lectern remains out of scope.


## MT253 copper electrorefining remediation — 28 December 2026

- Backup `backup/mt253-before-copper-electrorefining-20261228` preserves pre-change head `3a317c7b27f2dafbe608c517f59f678d047702be`.
- L4 now connects matte converting to blister copper, fire refining and cast electrorefining anodes, completing the conventional route to cathode copper.
- L5 now explains acidified CuSO₄–H₂SO₄ electrorefining, soluble-anode/cathode half-reactions, soluble impurity bleed, noble/insoluble anode slime and by-product recovery. The learner exercise applies Faraday's law and a supplied Ag/Au slime recovery balance: 405.4 kg Cu cathode, 0.950 kg Ag and 0.490 kg Au in slime. It does not assign the full 84.6 kg Cu non-cathode difference to slime.
- MT253 L4/L5 learner bundles, regression assertions and cold-solve key updated. Exact-head CI and generator validation pending; independent review of remaining route/by-product breadth and nine-hour stoichiometry scope remains.
- No merge or production deployment. Lectern remains out of scope.


## MT254 quantitative SAED increment — 28 December 2026

- L6 worked example now calculates relativistic electron wavelength at 200 kV and uses a 1.00 m camera length with ring radii 12.4 and 17.5 mm. Derived d-spacings are 0.2024 and 0.1434 nm; ratio 1.411 is consistent with √2 for candidate BCC (110)/(200); the two lattice-parameter estimates average to 0.2865 nm.
- Added the relativistic wavelength formula, current ISO 25498:2025 reference, electron-diffraction reference and regression checks. The example states that two rings do not prove the phase; more reflections/zone-axis and independent composition/phase evidence are required.
- Rebuilt MT254 L6 learner bundle; 4 sections / 2 examples / 6 exercises retained. Updated cold-solve key. Licensed/original SEM/TEM/SAED visual datasets remain a separate open requirement.
- No merge or deployment pending exact-head CI and academic review.


## MT255-P5 XPS consistency and fitting increment — 28 December 2026

- MT255-P5 survey rows close exactly to 100 at.% each. High-resolution cues Al 2p 74.2 eV, O 1s 531.0 eV and C 1s 284.8 eV match elements present in both surveys; no Fe 2p component is justified.
- Added O/Al ratios: cleaned 0.364; oxidised 0.938; 2.58× increase. This is an oxygen-enrichment trend, not proof of stoichiometric Al₂O₃. Peak-position cues are explicitly not treated as a full spectrum or a fitted chemical-state model.
- Lesson 5 now covers background/line-shape/FWHM/component constraints and conditional C 1s charge referencing. Corrected sensitivity-factor notation, added NIST and Caltech references, replaced exercise 6 with the numerical survey consistency task, regenerated MT255 L5 and updated regression/cold-solve key.
- Main was restored exactly to the pre-change blobs after two writes were accidentally sent to the default branch; the transient state is preserved at `backup/mt255-xps-accidental-main-state-20261228`. The actual feature changes are on `docs/metallurgy-semester-4-clean-20261226`.
- Remaining MT255 tasks: quantitative hyphenated-method/AFM/AAS datasets and independent review. No merge/deployment.


## MT255 AFM quantitative calibration increment — 28 December 2026

- L5 now includes AFM vertical-axis calibration and profile roughness calculations using a synthetic 8-point line profile and 100.0 nm step standard measured as 98.0 nm. `C_z=1.0204`; corrected `Ra=1.020 nm`, `Rq=1.250 nm`.
- Added profile `Ra/Rq` formulae and ISO 21920-2:2021 reference; distinguished these from areal `Sa/Sq` under ISO 25178-2:2021. Retained tip convolution, force-deformation, filtering/evaluation-length and lateral calibration caveats.
- Rebuilt MT255 L5, added regression assertions and updated cold-solve key. Structure remains 4 sections / 2 examples / 6 exercises; 9 formulas.
- Backup `backup/mt255-before-afm-calibration-20261228` preserves head `b591ffa0e870a709d72cbd4ddbcc360eb29db608`. Remaining MT255 quantitative gap is AAS/hyphenated methods and independent review.


## MT255 AAS standard-addition increment — 28 December 2026

- MT255 L4 now includes the standard-addition method and a four-point synthetic Cu calibration for a matrix-rich steel digest. With 10.00 mL sample aliquots, 0–3 mL of 10.0 mg L⁻¹ standard, constant 25.00 mL final volume and absorbances 0.210–0.450, the line is `A=0.0800V_s+0.210`; x-intercept `−2.625 mL`; digest concentration `2.625 mg L⁻¹`.
- Explicitly limits the correction to linear response and effectively constant matrix; it does not remove unresolved chemical/spectral interference or non-linearity.
- Regenerated MT255 L4 learner bundle, added tests and updated cold-solve key. Backup `backup/mt255-before-aas-standard-addition-20261228` preserves head `f278280e6da6fbd740aa94bc788d0a6922e73ab9`.
- MT255 AAS and AFM/XPS quantitative tasks now have concrete numerical coverage; remaining: hyphenated-method datasets, licensed/original visual assets and independent academic review.


## MT255 hyphenated-method quantitative increment — 28 December 2026

- L2 GC–MS exercise uses internal-standard calibration `A_A/A_IS=0.250C_A+0.020`; measured ratio 0.520 and 4× dilution give 2.00 mg L⁻¹ diluted and 8.00 mg L⁻¹ original.
- L2 TGA–MS exercise uses `CaCO₃→CaO+CO₂`: 20.00 mg sample, 8.60 mg observed mass loss, 8.79 mg theoretical CO₂ loss, 43.0% observed loss and 97.8% apparent decomposition. m/z=44 is not treated as calibrated gas mass; reference fragmentation pattern, blank, transfer delay and gas-response calibration are required.
- Added formulae, regression assertions, regenerated MT255 L2 bundle and updated cold-solve key. Backup `backup/mt255-before-hyphenated-datasets-20261228` preserves pre-change head `4196ae32df5464732db0e429d16fcff61a45559d`.
- Quantitative MT255 methods now cover XPS, AFM, AAS, GC–MS and TGA–MS. Remaining: independent subject review and licensed/original microscopy/scanning-probe visual assets.
