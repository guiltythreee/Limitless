## MT251 vacuum gas-load remediation — 27 December 2026

- Isolated branch: `work/mt251-vacuum-gas-load-20261227`; untouched-base backup: `backup/mt251-vacuum-before-20261227`; base PR head: `38d809163ad357f6d80ca4cc52926d37968158e2`.
- Lesson 3 now distinguishes pump-down time from continuous gas-load sizing. It adds Q_wall = q_s A_s, total gas-load summation, p_ss = Q_total/S_eff, the isolated rate-of-rise estimate Q ≈ V Δp/Δt, and the constant-load pressure transient.
- Pump-selection material distinguishes roughing pumps, diffusion pumps (backing pump capacity, critical forepressure, cooling and oil-backstreaming control) and sputter-ion pumps (pre-evacuation, gas-dependent pumping speed and noble-gas limitations).
- The new solved exercise uses a stated qualified outgassing rate and process load to calculate Q_total = 5.0×10⁻⁶ Pa m³ s⁻¹, S_eff = 0.050 m³ s⁻¹, and nominal S_p = 0.0667 m³ s⁻¹ with finite line conductance. This supplied surface rate is a teaching input, not a universal constant.
- Canonical parser reproduction generated the six-lesson MT251 bundle from all six source tranches; Lesson 3 has four sections, 22 formulas, two worked examples, six exercises and a checkpoint. Repository generator --check and CI must still verify it.
- Keep this isolated until PR #1597 exact-head CI on `38d809163ad357f6d80ca4cc52926d37968158e2` is terminal. No merge/deploy.

# Metallurgy Semester 4 implementation handoff — 27 December 2026

## Repository state

- Repository: guiltythreee/Limitless.
- Active PR: #1597, draft/open/unmerged/undeployed.
- Working branch: docs/metallurgy-semester-4-clean-20261226.
- Base: main at 31166845825c4c01e9f5b421d795a6c66a8381c0.
- Latest branch tip before this handoff update: 63d8a106f190d788864301eb05c7a00a567d5818.
- Known-good manual parser-parity checkpoints: MT251 L4/L5 and MT256 L1/L3 at 828dcf6bd30ae64b729a96c0db67749889ca56ce; MT251 L3 at 63d8a106f190d788864301eb05c7a00a567d5818.
- PR remains a 353-commit stacked branch at the last explicit comparison; re-fetch PR and compare against current main before any merge decision.

## Completed in this checkpoint

- MT253 L6 formula expression normalized to `n=m/M` in authored source and learner bundle. The previous exact-head failure was an expression mismatch, not a wrong lesson-section index.
- MT251 L4 now contains a five-node explicit finite-difference transient temperature field through 25 s, including the insulated-end update, Fo = 0.25 and Δt_max = 10.0 s. Quantitative radiation practice remains present.
- MT251 L3 now compares Zukauskas inline/staggered tube-bank heat-transfer correlations with the five-row correction (F = 0.93), giving h = 87.8 and 93.6 W m⁻² K⁻¹ respectively. It also calculates a choked convergent-divergent nozzle: for A_e/A* = 2, M_e = 2.197, T_e = 254.4 K, p_e = 46.97 kPa, u_e = 702.5 m s⁻¹ and ṁ = 0.1808 kg s⁻¹. The tube-bank pressure-drop exercise still uses a supplied K coefficient; do not claim a general pressure-drop correlation is complete.
- MT251 L5 includes the McCabe–Thiele equilibrium/operating-line staircase for E = 2.0 and three ideal stages. Coordinates: x = 10.000 → 4.667 → 2.000 → 0.667 kg m⁻³; y = 2.333 → 1.000 → 0.333 → 0.000 kg m⁻³.
- MT256 L1 adds a quantitative guard-band conformity decision; MT256 L3 adds a monochromatic Wien-approximation emissivity correction (1400 K brightness → approximately 1431 K actual at ελ = 0.80 and λ = 1.00 μm).
- MT256 L3 also adds a NIST Monograph 175 Type K reference check at 1000 °C (41.2756 mV; local S = 38.981 μV °C⁻¹); a 41.2000 mV reading gives a local estimate of 998.1 °C. This does not replace the exact NIST inverse function, probe-specific certificate or current ASTM tolerance review.
- MT256-P1 data pack already contains full increasing/decreasing triplicate readings and instructor-only regression/residual/repeatability/hysteresis values; academic review corrected to reflect that evidence.
- Regression assertions added for the MT251 transient/stage construction and MT256 guard-band/pyrometer additions.
- Manual reproduction of the repository parser confirmed exact source/bundle equality for MT251 L4/L5 and MT256 L1/L3 at code checkpoint 828dcf6bd30ae64b729a96c0db67749889ca56ce.

## Backups

- backup/mt253-formula-expression-before-fix-20261227
- backup/mt251-transient-mccabe-before-20261227
- backup/mt256-outcome-gaps-before-20261227
- Earlier course-specific backups remain in the branch history and tracker.

## Validation and release state

- Exact-head CI must be checked against the current PR head after this handoff update. Do not reuse results from older heads.
- A prior Metallurgy Regression run failed at the MT253 mass-to-moles formula assertion; the source/bundle expression was corrected. Confirm the new exact-head Metallurgy Regression and Metallurgy Content Regression runs pass.
- No merge, export publication or production Worker deployment was performed.
- Release gates remain: confirm the applicable admission cohort (the MT251–MT256 / 23-credit set is the 2025 curriculum and must not be presented as the AY 2026–27 Semester IV for newly admitted cohorts); independent Metallurgical Engineering review; licensed/original visual assets and accessible alternatives.
- MATLAB execution in a licensed local runtime and a real LabVIEW VI remain unverified. The authored MATLAB script and LabVIEW task specification are not proof of local practical execution.

## Remaining work

1. Re-fetch current main, PR head, open PRs, checks and repository instructions before continuing.
2. Check exact-head CI and fix only demonstrated failures. Preserve the existing source/bundle parser contract; latest MT251 L3 additions require terminal exact-head regression and build validation.
3. MT251 beyond the just-completed priority still needs deeper tube-bank correlation selection, divergent-nozzle design, vacuum gas-load/outgassing and diffusion/ion-pump selection, participating-gas radiation and heat-exchanger design.
4. MT256 still needs local MATLAB/LabVIEW access and execution evidence, probe-specific high-temperature calibration certificates/traceable checks against current ASTM requirements, and independent review of the synthetic measurement datasets.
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
- Authored source and generated bundle match exactly under the canonical parser for MT251 Lesson 3. Exact-head CI is still required; no merge/deploy.
