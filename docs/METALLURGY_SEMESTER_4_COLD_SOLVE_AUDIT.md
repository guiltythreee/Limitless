### MT251 L3 Jakob tube-bank pressure-drop cold-solve — 27 December 2026

- Data: `D=0.025 m`, `S_n=S_p=0.050 m`, `U_∞=3.0 m s⁻¹`, `ρ=1.177 kg m⁻³`, `μ=1.846×10⁻⁵ Pa s`, `N=5`, `μ_w/μ_b=1.00`.
- The transverse gap (25.0 mm) is smaller than the staggered diagonal gap (30.9 mm), so `U_max=6.00 m s⁻¹`; `Re_max=9.56×10³`, `G_max=7.062 kg m⁻² s⁻¹`.
- Jakob factors: inline `f′=0.03698`, staggered `f′=0.08491`; pressure drops: inline `15.7 Pa`, staggered `36.0 Pa`. The empirical estimate carries about ±25% scatter and excludes headers, bypass, leakage and entrance/exit losses.

# Metallurgy Semester 4 — internal cold-solve and content-readiness audit

**Status:** Author self-audit, not independent subject-matter certification.  
**Reviewed against:** the six authored lesson tranches and the companion project briefs on the clean Semester 4 review branch.  
**Method:** Extracted the 216 solved-practice prompts without their supplied solution lines, independently re-derived the expected answers using the stated equations/assumptions, then compared the results with the authored keys. Conceptual prompts were checked for a defensible, unambiguous answer from the preceding lesson. This checks internal solvability and arithmetic; it does not replace an independent metallurgical engineering reviewer or an admission-batch-specific NITK syllabus check.

## Result

- **216/216 practice prompts independently re-derived.**
- Numerical answers and units were consistent with the authored keys in the reviewed items.
- Two phase-diagram prompts were too generic for their supplied phase-specific answers. Both prompts have now been narrowed to the actual diagram context:
  - MT252 Lesson 4: an A-rich hypoeutectic alloy in a binary eutectic diagram with α on the A-rich side.
  - MT252 Lesson 6: a hypereutectic Al–Si alloy, for which primary silicon forms before the eutectic reaction.
- The initial Lesson 1 tranche's scope note incorrectly said the six-lesson courses were not yet authored. It now correctly identifies that file as tranche 1 of 6.
- No question bank, grading schema or learner progress was changed.

## Independent answer checks

Each row lists the six independently derived answers in lesson exercise order. Qualitative answers are condensed to their decisive point; they are not a replacement for the full teaching explanations in the lesson files.

| Course / lesson | Independently derived answer sequence |
| --- | --- |
| **MT251 L1 — Transport properties and balances** | 1) 2.0 m s⁻¹; 2) 15.3 kg s⁻¹; 3) temperature intensive, total internal energy extensive, density intensive; 4) +0.5 kg s⁻¹ accumulation; 5) 1000 W m⁻²; 6) 5.0×10⁻⁶ mol s⁻¹. |
| **MT251 L2 — Momentum and laminar pipe flow** | 1) 10 Pa; 2) Re = 2000 (near transition; regime assumption needs care); 3) flow rate increases by 16×; 4) 12.5 Pa wall shear; 5) no-slip supplies the wall-velocity boundary condition; 6) Stokes drag = 9.42×10⁻¹⁰ N and particle Reynolds number = 0.10, consistent with the creeping-flow estimate. |
| **MT251 L3 — Flow systems and packed beds** | 1) five-row Zukauskas correction gives h_inline = 87.8 W m⁻² K⁻¹ and h_staggered = 93.6 W m⁻² K⁻¹; 2) choked throat p* = 264.2 kPa, T* = 416.7 K, ṁ = 0.1808 kg s⁻¹; area ratio 2.00 gives supersonic M_e = 2.197, T_e = 254.4 K, p_e = 46.97 kPa, u_e = 702.5 m s⁻¹; 3) chamber effective speed = 0.01535 m³ s⁻¹ and nominal pump speed = 0.0660 m³ s⁻¹ with finite line conductance; 4) superficial velocity = 0.20 m s⁻¹; 5) Ergun uses empty-column area/superficial velocity convention; 6) minimum-fluidisation pressure gradient = 1.35×10⁴ Pa m⁻¹ from the effective bed-weight force balance. |
| **MT251 L4 — Heat transport** | 1) 10.0 kW; 2) 200 W; 3) α = 5.0×10⁻⁶ m² s⁻¹; 4) WSGG gas emissivity ε_g = 0.3082; gas absorptivity α_g = 0.2862 (source at 800 K); net gas-to-black-wall flux = 29.6 kW m⁻²; 5) explicit finite-difference Fo = 0.25, stable; maximum time step = 10.0 s; 6) hot/cold duties both 62.7 kW; counter-current LMTD = 42.45 K; 1–2 correction F_T = 0.9262; required outside area = 3.19 m²; choose 14 × 4.0 m tubes (3.35 m²); tube-side velocity = 0.442 m s⁻¹, Re = 9.24×10³, estimated tube-side Δp = 1.79 kPa. |
| **MT251 L5 — Mass transport** | 1) |J| = 2.0×10⁻⁷ mol m⁻² s⁻¹; 2) flux is in the negative x direction; 3) steady flux halves; 4) diffusion distance doubles; 5) three ideal stages meet the 10% target; with E_o = 0.70, preliminary physical count = 5 stages; 6) Knudsen diffusivity ≈ 5.8×10⁻⁴ m² s⁻¹ for the stated pore radius, gas and temperature. |
| **MT251 L6 — Coupled transport and solidification** | 1) Re = 1.0×10⁴; 2) Pr = 0.080; 3) Cₛ = Cₗ at the interface; 4) for kₚ<1 the solid takes up less solute and rejects solute into the remaining liquid; 5) Scheil assumes complete liquid mixing, negligible solid diffusion, local interfacial equilibrium and usually constant partition coefficient; 6) ladle teeming: initial Q = 8.52×10⁻³ m³ s⁻¹, ṁ = 59.7 kg s⁻¹; falling-head time from 1.50 m to 0.30 m = 233.5 s (3.89 min), under the stated constant-C_d assumptions. |
| **MT252 L1 — Components, phases and phase rule** | 1) F = 1; 2) F = 1; 3) F = 0; 4) mass fraction and mole fraction differ because component molar masses differ; 5) fα = 0.50; 6) equilibrium diagrams alone do not predict transformation rate or final morphology. |
| **MT252 L2 — Isomorphous systems and lever rule** | 1) fα = 0.50; 2) fL = 0.50; 3) 60 kg α; 4) liquid only; 5) below the solidus the equilibrium alloy is fully solid; 6) coring persists because solid-state diffusion is too slow to homogenise the cast solid. |
| **MT252 L3 — Invariant reactions** | 1) F = 1; 2) γ → α + Fe₃C; 3) fα = 2/3; 4) fβ = 1/3; 5) pearlite is a two-phase α + Fe₃C microconstituent; 6) a product layer can separate reactants and make peritectic completion diffusion-limited. |
| **MT252 L4 — Non-equilibrium transformations** | 1) primary α for the explicitly stated A-rich hypoeutectic diagram; 2) no, eutectic microconstituent contains α and β; 3) rapid cooling limits diffusion and retains composition gradients; 4) spinodal region; 5) quenching can suppress equilibrium transformations and retain metastable phases; 6) binodal marks coexistence, spinodal marks the limit of local stability (negative free-energy curvature inside). |
| **MT252 L5 — Ternary geometry** | 1) 40 mol% C; 2) P = 3 for C = 3 and F = 1 at fixed pressure; 3) zero C on the AB edge; 4) tie triangle gives the compositions of three coexisting phases and supports the component balance; 5) mass and mole fractions cannot be mixed in one balance; 6) a liquidus projection maps primary solidification fields and their boundaries/invariant features. |
| **MT252 L6 — Engineering diagrams and CALPHAD** | 1) Fe–Fe₃C gives equilibrium phase/microconstituent fields for the metastable Fe–Fe₃C system; 2) binary Al–Si omits other alloying elements and their phase interactions; 3) thermal analysis plus XRD and SEM/EDS or EPMA can provide complementary evidence; 4) total Gibbs free energy; 5) a calculation depends on database, phase selection and conditions and is not experimental evidence; 6) primary Si forms first in hypereutectic Al–Si. |
| **MT253 L1 — Ore characterisation and balances** | 1) 3.0 t Zn; 2) 75%; 3) 88 t tailings; 4) 40 wt% Cu; 5) 3.4 t recovered metal; 6) grade measures product concentration while recovery measures the fraction of feed metal captured. |
| **MT253 L2 — Liberation and beneficiation** | 1) CR = 20; 2) ER = 20; 3) 4 wt%; 4) 75% recovery; 5) overgrinding can create slimes that impair separation; 6) liberation is physical mineral separation, while extraction converts/recoveries metal through chemical or electrochemical processing. |
| **MT253 L3 — Pyrometallurgical foundations** | 1) MgCO₃ → MgO + CO₂; 2) 1.0 kmol O₂; 3) 47.62 kmol dry air; 4) 400 kg pure ZnS; 5) SO₂, requiring capture/treatment; 6) a balanced reaction does not account for kinetics, contact, heat/mass transfer, slag/dust losses or incomplete conversion. |
| **MT253 L4 — Aluminium and copper routes** | 1) Bayer process produces purified alumina from bauxite; 2) 3 electrons per Al³⁺; 3) 3.60×10⁶ C; 4) carbon anodes react with oxygen-bearing species and are consumed as CO₂/CO; 5) iron reports mainly to slag and sulfur mainly to SO₂-bearing off-gas; 6) residues and off-gas contain losses and environmental burdens that affect route performance. |
| **MT253 L5 — Hydrometallurgy and electrowinning** | 1) 40 kg metal enters solution; 2) 3.0 g L⁻¹; 3) 85.5% overall recovery; 4) Cu electrorefining: 405.4 kg cathode Cu; anode contains 1.00 kg Ag and 0.500 kg Au; stipulated slime recoveries = 0.950 kg Ag and 0.490 kg Au; 84.6 kg Cu is not represented by cathode product in the stated period and is not all assigned to slime; 5) purification limits impurity contamination and downstream efficiency problems; 6) manage tailings/residues and process effluent/spent electrolyte (plus reagent-bearing streams). |
| **MT253 L6 — Nickel, stoichiometry and process selection** | 1) sulfide and laterite mineralogy/chemistry lead to different viable routes; 2) 3.8485 kmol O₂ is required for 250 kg ZnS; 3) 15% excess O₂; 4) O₂ is limiting and forms 80 kmol ZnO, leaving 20 kmol ZnS; 5) nitrogen must be included because it enters with air and leaves in the off-gas; 6) total mass can close while copper recovery is 92% because copper may report to non-product streams. |
| **MT254 L1 — Crystal geometry** | 1) d₂₀₀ = 0.200 nm; 2) d₁₁₀ = 0.283 nm; 3) (110); 4) d = 0.100 nm; 5) θ = 30°; 6) peak positions alone can overlap across phases and do not use the full reflection/intensity/structure evidence. |
| **MT254 L2 — X-ray generation and Bragg geometry** | 1) 12.3984 keV; 2) θ = 17.46°; 3) 2θ = 34.92°; 4) minimum wavelength decreases as tube voltage increases; 5) fluorescence adds characteristic secondary X-rays to the background; 6) check zero shift and specimen displacement/height before attributing a common peak shift to a phase change. |
| **MT254 L3 — Indexing and lattice parameters** | 1) θ = 30°; 2) d₂₀₀ = a/2; 3) BCC (111) forbidden; 4) FCC (220) allowed; 5) a = 3.00 Å; 6) multiple peaks reveal indexing inconsistencies and reduce sensitivity to individual peak-position errors. |
| **MT254 L4 — Phase identification and broadening** | 1) a single reflection is not a unique phase fingerprint; 2) 1.745×10⁻³ rad; 3) no, coherent-domain size need not equal particle diameter; 4) preferred orientation/texture can suppress or enhance reflections; 5) multiple tilts provide orientation-dependent lattice strain for stress analysis; 6) zero offset and specimen displacement are two non-stress causes of peak shift. |
| **MT254 L5 — SEM and microanalysis** | 1) secondary electrons; 2) backscattered electrons; 3) 5000×; 4) higher voltage increases the interaction volume and can broaden the X-ray generation region; 5) WDS offers higher spectral resolution for overlapping lines; 6) no, magnification does not establish spatial resolution. |
| **MT254 L6 — TEM and electron diffraction** | 1) specimen must be electron-transparent to limit scattering and retain interpretable transmitted signal; 2) often many randomly oriented crystalline grains; 3) practice d = 2.0 Å; worked SAED example: d₁ = 0.2024 nm, d₂ = 0.1434 nm, ratio 1.411 ≈ √2, BCC lattice parameter a ≈ 0.2865 nm; 4) dark-field imaging; 5) ion milling/FIB can cause amorphisation, implantation, redeposition or preferential sputtering; 6) one small field is not statistically representative of bulk material. |
| **MT255 L1 — Calibration and analytical foundations** | 1) signal changes by 2.0 units per mg L⁻¹; 2) C = 2.00 mg L⁻¹; 3) LOD = 0.060 mg L⁻¹; 4) lower standard deviation is more precise; 5) bracketing avoids extrapolation and supports interpolation; 6) dilution factor = 25.0. |
| **MT255 L2 — Thermal analysis** | 1) 15% mass loss; 2) oxidation or gas uptake can increase mass; 3) TGA; 4) 40 J g⁻¹; 5) GC–MS: A=0.250C+0.020, sample diluted concentration 2.00 mg L⁻¹, original 8.00 mg L⁻¹; 6) TGA–MS: theoretical CO₂ loss 8.79 mg, observed loss 43.0%, apparent decomposition 97.8%; m/z=44 supports CO₂ only with reference pattern/blank and calibrated response for absolute gas mass. |
| **MT255 L3 — IR and UV–Vis spectroscopy** | 1) c = 0.0030 mol L⁻¹; 2) absorbance doubles; 3) 25.0 mL stock; 4) scattering adds apparent attenuation and biases absorbance; 5) vibration must change dipole moment; 6) intercept can represent blank/baseline/background offset and should be estimated/tested. |
| **MT255 L4 — AAS** | 1) A = 1.000; 2) c = 20 in the calibration's stated concentration units; 3) dilution factor = 5; 4) dissolved solids can alter nebulisation/atomisation and matrix response; 5) spike recovery tests preparation/matrix recovery and bias; 6) standard addition: A = 0.0800 V_s + 0.210; x-intercept = −2.625 mL; original digest Cu = 2.625 mg L⁻¹. |
| **MT255 L5 — XPS, AFM and STM** | 1) BE = 296 eV; 2) photoelectrons escape only from a shallow near-surface depth; 3) AFM works on insulating surfaces; 4) AFM calibration: C_z = 1.0204; uncorrected Ra = 1.000 nm, Rq = 1.225 nm; corrected Ra = 1.020 nm, Rq = 1.250 nm; 5) sputtering can reduce/alter oxides and preferentially remove species; 6) cleaned O/Al = 0.364; oxidised O/Al = 0.938; ratio rises 2.58×; no Fe 2p is supported; supplied peak positions are not a fitted spectrum and do not establish stoichiometric Al₂O₃. |
| **MT255 L6 — Analytical selection and uncertainty** | 1) TGA measures mass; 2) DSC measures differential heat flow; 3) combined standard uncertainty = 0.50 mg L⁻¹; 4) check standards reveal drift; 5) no, bulk mass-based AAS and shallow surface atomic-fraction XPS are different measurands; 6) sample preparation and dilution are required for traceability and reproducibility. |
| **MT256 L1 — Measurement systems and uncertainty** | 1) 100 °C span; 2) 0.020 V °C⁻¹; 3) 63.2%; 4) nominal acceptance passes at 10.03 mm, but the 10.00–10.06 mm uncertainty interval crosses the 10.05 mm upper limit, so guard-banded conformity is not demonstrated; 5) 60.0 °C; 6) resolution is the smallest distinguishable input/output increment, accuracy is closeness to the reference value. |
| **MT256 L2 — Pressure and flow measurement** | 1) 784.8 Pa; 2) 1.00 m s⁻¹; 3) β = 0.50; 4) abrupt contraction/expansion and separation create greater irreversible loss; 5) float equilibrium and scale depend on fluid density; 6) inadequate straight runs/distorted velocity profile and faulty/blocked/leaking pressure taps are examples. |
| **MT256 L3 — Temperature and strain** | 1) 10.0 mV; 2) 138.5 Ω; 3) uncompensated reference junction causes a temperature-dependent offset; 4) 100 με; 5) Wien correction gives approximately 1431 K from a 1400 K brightness reading at ελ = 0.80 and λ = 1.00 μm (about 31 K higher); 6) Type K at 1000 °C: ΔE = −75.6 μV, ΔT ≈ −1.94 °C and local indicated temperature ≈ 998.1 °C; use the NIST inverse function and applicable ASTM requirements for acceptance. |
| **MT256 L4 — Force and torque** | 1) 15 mV full-scale; 2) 2.50 kN; 3) 25 N m; 4) 12.5 N m; 5) zeroing removes offset/preload before applying the span ratio; 6) poor repeatability makes precise monitoring unreliable despite fine resolution. |
| **MT256 L5 — Feedback and dynamic response** | 1) +10 °C error (setpoint minus measurement); 2) 63.2%; 3) approximately 23.0 s (4.605τ); 4) integral action removes steady-state offset for a constant disturbance; 5) derivative action amplifies high-frequency measurement noise; 6) integral wind-up is accumulated integral action during actuator saturation/limited output. |
| **MT256 L6 — Integrated instrumentation** | 1) sensor, transmitter/signal conditioning, controller and final control element/actuator; 2) process gain = 5 process units per manipulated-variable unit; 3) approximately 75 s (5τ); 4) an alarm relies on operator response, while an interlock automatically takes a defined protective action; 5) low bias can cause actual overheating because the controller underestimates temperature; 6) calibration checks an instrument against a reference, while a loop check verifies the connected signal path and action end-to-end. |

## Items requiring explicit assumptions or correction

1. **MT252 Lesson 4, exercise 1:** the original prompt named only a hypoeutectic alloy, which does not identify the primary phase without specifying the diagram and which side is hypoeutectic. The prompt is now constrained to an A-rich binary eutectic diagram with α on the A-rich side.
2. **MT252 Lesson 6, exercise 6:** the original prompt named a generic hypereutectic alloy, while the answer relied on the Al–Si system. The prompt now explicitly asks about hypereutectic Al–Si; primary silicon is the expected answer.
3. **MT256 Lesson 4, exercise 4:** torque assumes the stated 30° is the angle between the force vector and the lever arm. Retain that interpretation in the lesson explanation when this item is converted to an interactive question.
4. **MT251 project briefs:** the new project data pack supplies synthetic differential-pressure readings for P1 and a time–temperature cooling curve for P4. P5 also has a reproducible error-function concentration profile. These datasets are synthetic and are not NITK lab measurements.
5. **Several instrument/characterisation projects:** the data pack supplies synthetic XRD peak lists, SEM/EDS text alternatives, TEM/SAED coordinates, TGA/DSC traces, FTIR bands, XPS summary values and AFM roughness values. Actual image-based assignments still require licensed/created micrographs and spectra with accessible text/table alternatives.
6. **Several route-comparison projects:** the data pack now supplies illustrative partition assumptions, impurity assays, alternative-route comparison factors and nickel-feed screening factors. These are deliberately simplified teaching inputs, not plant design data.
7. **MT256-P4 load-cell data:** the initial synthetic output table conflicted with the stated 3 mV V⁻¹ sensitivity at 5 V excitation. It has been corrected to a 15 mV full-scale output at 10 kN; the corrected readings now match the stated rating.

## What this audit establishes — and what it does not

- Establishes that the 216 authored practice prompts have a derivation path from the preceding lesson material and that the independently derived answers agree with the supplied keys at the arithmetic/concept level, subject to the explicit assumptions above.
- Does not establish that every lesson covers the full NITK syllabus for every admission batch.
- Does not establish independent metallurgical correctness, instrument-procedure safety, or suitability for physical laboratory execution.
- Does not validate project datasets that have not yet been supplied.
- Does not certify the 60 checkpoints or 36 project briefs as an approved assessment bank.
- A separate reviewer with metallurgical engineering expertise must still inspect the subject-matter claims and the official admission-batch syllabus before native publication.


## Post-remediation cold-solve refresh — 27 December 2026

A source-to-audit comparison found that several MT251 exercise prompts had changed during the transport-phenomena remediation while the original answer-sequence table still described the earlier exercises. Re-derived the current prompts and refreshed the affected entries above:

- MT251 L2, exercise 6: Stokes drag is 9.42×10⁻¹⁰ N; particle Reynolds number is 0.10.
- MT251 L3, exercise 6: minimum-fluidisation pressure gradient is 1.35×10⁴ Pa m⁻¹.
- MT251 L4, exercise 1: heat rate is 10.0 kW (not 100 kW); exercise 6 gives ΔT_lm=72.1 K and Q̇=72.1 kW.
- MT251 L5, exercise 6: Knudsen diffusivity is approximately 5.8×10⁻⁴ m² s⁻¹.

The corrections align the audit with the current authored source. They are an author-side arithmetic and prompt-alignment check, not independent subject-matter certification. The six-course total remains 216 exercises; no learner-facing question or answer was changed in this audit refresh.


The MT251 L4 heat-exchanger practice key was updated with the multipass shell-and-tube thermal sizing and tube-side hydraulic screen. The duty closes on both streams at 62.7 kW; F_T = 0.9262; A_o = 3.19 m²; 14 tubes provide 3.35 m²; estimated tube-side Δp = 1.79 kPa. The result is explicitly preliminary and does not include a shell-side pressure-drop or mechanical design. These remain author-side checks pending exact-head CI and independent subject review.


MT251 L4 exercise 4 now uses a bounded WSGG gas-radiation calculation. The illustrative supplied weights produce ε_g = 0.3082 and α_g = 0.2862 because the irradiation source is at 800 K; the resulting idealised flux to a black wall is 29.6 kW m⁻². The coefficients are explicitly teaching data, not a literature correlation. The source/bundle generator check and exact-head CI remain required.


MT251 L5 exercise 5 now distinguishes three ideal equilibrium stages from a preliminary five-stage physical contactor estimate using an assumed overall stage efficiency of 0.70. The efficiency relation is explicitly a screening estimate; equipment-specific efficiency and hydraulic design are still required.


MT251 L6 exercise 6 now applies Torricelli/orifice discharge to a simplified ladle-teeming case. With the stated constant-area bath and discharge coefficient, initial flow is 8.52×10⁻³ m³ s⁻¹ (59.7 kg s⁻¹) and the level falls from 1.50 m to 0.30 m in 233.5 s. This is a screening estimate, not a teeming schedule; nozzle condition, slag/vortexing, changing discharge coefficient and nonuniform geometry are excluded.


MT253 L5 exercise 4 now checks copper electrorefining using Faraday's law and a bounded anode-slime balance. For the stated 500 kg anode and 15.0 kA / 24 h / 95% current-efficiency case, cathode deposition is 405.4 kg Cu; the anode contains 1.00 kg Ag and 0.500 kg Au, of which 0.950 kg Ag and 0.490 kg Au report to slime under the supplied assumptions. The 84.6 kg Cu not represented by cathode product is not automatically anode slime; the individual anode-butt/electrolyte/bleed streams are not closed by the supplied data.


MT254 L6 worked example 1 now uses the relativistic 200 kV electron wavelength and calibrated camera length to calculate two SAED spacings, test the BCC (110)/(200) ratio and cross-check the lattice parameter. Results: 0.2024 nm, 0.1434 nm, ratio 1.411 and mean a ≈ 0.2865 nm. Indexing remains a candidate pending additional reflections/zone-axis geometry and independent phase evidence.


MT255 L5 exercise 6 now checks the synthetic P5 XPS survey/high-resolution consistency. Survey O/Al changes from 0.364 to 0.938 (2.58×); the result indicates oxygen enrichment but does not establish stoichiometric Al₂O₃. Al 2p/O 1s/C 1s cues match survey-detected elements; Fe 2p is unsupported. The supplied peak positions are not full spectra and cannot produce fitted chemical-state fractions.


MT255 L5 exercise 4 now uses a traceable vertical step standard and a leveled AFM profile. C_z = 100.0/98.0 = 1.0204; uncorrected Ra = 1.000 nm and Rq = 1.225 nm; corrected Ra = 1.020 nm and Rq = 1.250 nm. The exercise retains tip-convolution, force-deformation, filtering and profile-versus-areal parameter caveats.


MT255 L4 exercise 6 now uses a four-point standard-addition series for a matrix-rich Cu digest. The fitted response is A = 0.0800 V_s + 0.210; x-intercept = −2.625 mL; with a 10.00 mL sample aliquot and 10.0 mg L⁻¹ standard, C_x = 2.625 mg L⁻¹. The model assumes linear response, constant final volume and effectively constant matrix; it does not remove non-linear or unresolved chemical/spectral interference.


MT255 L2 exercises 5–6 now provide quantitative hyphenated-method checks. GC–MS internal-standard calibration gives 2.00 mg L⁻¹ in the diluted sample and 8.00 mg L⁻¹ in the original. TGA–MS for CaCO₃ decomposition gives 8.79 mg theoretical CO₂ loss, 43.0% observed mass loss and 97.8% apparent decomposition; the m/z=44 ion current is not treated as an absolute gas mass without a calibrated gas response.
