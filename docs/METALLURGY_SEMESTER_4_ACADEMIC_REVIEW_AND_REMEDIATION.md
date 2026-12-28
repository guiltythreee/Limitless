### MT251 Jakob tube-bank pressure-drop remediation — 27 December 2026

- Added the Jakob gas-bank pressure-drop method for inline and staggered arrangements, including arrangement-specific empirical factors, maximum-gap-velocity selection and the gas viscosity correction. This is explicitly distinguished from the Zukauskas heat-transfer correlation and from pipe Darcy/Fanning friction factors.
- Replaced the conceptual superficial-velocity practice item with a numerical five-row comparison. For the supplied air/tube geometry, `Re_max=9.56×10³`; calculated `Δp_inline=15.7 Pa` and `Δp_staggered=36.0 Pa`. The worked solution checks the diagonal versus transverse gap and states the approximately ±25% empirical scatter and excluded header/bypass losses.
- The supplied-coefficient expression remains only as a preliminary fallback; it is no longer presented as the only available tube-bank pressure-drop method.
- Exact source/bundle parity and exact-head CI remain required. Independent academic review and the cohort/visual release gates remain open.

## MT251 vacuum gas-load and pump-selection remediation — 27 December 2026\n\n- Added sources of chamber gas load (surface outgassing/desorption, leaks, permeation, virtual leaks and process feed), the rate-of-rise measurement method, steady-state pressure and constant-load transient relations.\n- Replaced the redundant superficial-velocity practice item with a quantitative gas-load sizing exercise while retaining the superficial-velocity definition and its use in the Ergun relation.\n- Example design data: `A_s=5.0 m²`, `q_s=2.0×10⁻⁷ Pa m³ s⁻¹ m⁻²`, `Q_process=4.0×10⁻⁶ Pa m³ s⁻¹`, `p_target=1.0×10⁻⁴ Pa`, `C=0.20 m³ s⁻¹`; calculated `Q_total=5.0×10⁻⁶ Pa m³ s⁻¹`, `S_eff=0.050 m³ s⁻¹`, and `S_p=0.0667 m³ s⁻¹`. The outgassing rate is explicitly a supplied design datum, not a universal material property.\n- Clarified roughing versus high-vacuum pump roles, backing-pump requirements, diffusion-pump oil backstreaming control and ion-pump limitations under large continuous gas loads.\n- Exact source-to-bundle parity and exact-head CI remain required; this checkpoint does not authorise merge or deployment.\n\n# Semester 4 Metallurgy — consolidated academic audit and remediation record

**Status:** working audit; not academic approval.  
**Scope:** MT251–MT256, six authored lessons per course, project briefs and synthetic project data.  
**PR:** [#1597](https://github.com/guiltythreee/Limitless/pull/1597).  
**Review date:** 27 December 2026.

## 1. Executive decision

The six-course set is a substantial authored draft, not a syllabus-complete or independently approved Semester 4 curriculum. The authored material comprises 36 lessons, 144 teaching sections, 72 worked examples, 216 solved practice items, 36 lesson checkpoints, 24 cumulative checkpoint questions and 36 project/laboratory briefs. Counts describe the draft; they do not establish technical correctness, complete outcome coverage or independent review.

| Course | Review decision | Principal release blockers |
|---|---|---|
| MT251 — Transport Phenomena | Core coverage and selected quantitative applications expanded; arithmetic checks passed | Full shell-side/mechanical exchanger design, equipment-specific vacuum-pump selection, model applicability and independent subject review remain |
| MT252 — Phase Diagrams | Reference and database provenance integrated; calculation and independent review pending | The Cu–Ni TDB is pinned, checksum-verified and attribution-cleared; the reproducible pycalphad run, phase/composition closure, sensitivity checks, 20/40/60 wt% Ni tie-line digitisation with uncertainty, and independent subject review remain |
| MT253 — Principles of Extractive Metallurgy | Not ready for academic release | Copper matte balance and electrorefining calculations are now specified and arithmetically checked; deeper lead/ISP, magnesium/halide and cadmium process treatment plus independent subject review remain |
| MT254 — X-ray Diffraction & Electron Microscopy | Not ready for academic release | SAED numerical example is arithmetically checked; licensed/original SEM/TEM/SAED assets, further quantitative depth and independent subject review remain |
| MT255 — Instrumental Methods of Analysis | Not ready for academic release | GC–MS, TGA–MS, AAS, AFM and XPS numerical examples are arithmetically checked; real instrument datasets, XPS fitting/charge-reference validation and independent subject review remain |
| MT256 — Measurements and Control | Core text coverage expanded; practical/software validation pending | Local MATLAB/LabVIEW access and execution evidence plus independent subject review remain; 2025 curriculum applicability and exact-head CI have been confirmed |

**Evidence limitation:** the 216 practice items were cold-solved by the author. This is an author self-audit, not independent subject review or independent cold-solvability certification. These findings do not claim external Metallurgical Engineering approval.

## 2. MT251 — Transport Phenomena

The departmental outline allocates 56 teaching hours: 26 momentum transfer, 20 heat transfer and 10 mass transfer. The original six lessons were materially incomplete. The 27 December remediation adds the major missing transport relations and methods while preserving the six-lesson structure; several specialist applications still need deeper worked problems and independent review.

### 2.1 Momentum transfer — Lessons 1–3

| Syllabus item | Authored coverage | Finding |
|---|---|---|
| Fluid properties; Newtonian/non-Newtonian fluids | Lesson 2 | Covered |
| Flow along inclined planes; parallel-plate flow | Lesson 2: inclined film, Couette and plane Poiseuille flow | Introductory coverage added |
| Circular-pipe flow; continuity | Lessons 1–2 | Covered |
| Navier–Stokes equation | Lesson 2 simplified incompressible Newtonian vector form and assumptions | Introductory coverage added |
| Creeping flow around a sphere; Stokes' law | Lesson 2 Stokes drag with particle-Reynolds-number condition and solved practice | Covered at introductory level |
| Turbulent/complex flow; friction factor | Lesson 3, Darcy–Weisbach and friction factors | Partial |
| Flow over flat plates and submerged bodies | Lesson 2 laminar flat-plate boundary layer and average skin-friction coefficient | Introductory correlation added; turbulent/body-specific cases remain |
| Packed beds; Ergun equation | Lesson 3 | Covered; worked example had an arithmetic error, corrected in this branch |
| Darcy's law for porous media; Tube Bundle Theory | Lesson 3 Darcy permeability relation; Zukauskas inline/staggered heat-transfer correlation selection and five-row correction calculation | Darcy law and heat-transfer calculation covered; tube-bank pressure-drop correlation and detailed shell-side design remain partial |
| Fluidised beds | Lesson 3 minimum-fluidisation force balance and Ergun linkage | Introductory calculation added; full operating-window design remains |
| Bernoulli equation and friction losses | Lesson 3 mechanical-energy balance with pump head and losses | Covered at introductory level |
| Ladle flow, Pitot tubes and head meters | Lesson 3 Venturi/orifice/Pitot principles; no ladle-specific worked flow field | Flow-meter principles covered; ladle application remains partial |
| Pumps and compressible flow | Lesson 3 pump head/power, choked mass flow and convergent-divergent area–Mach/exit-state calculation | Quantitative ideal nozzle design covered; real nozzle losses and vacuum pump selection remain |
| Isentropic flow; convergent-divergent nozzles | Critical throat state, ideal choked mass flow, supersonic area–Mach solution and exit thermodynamic/velocity state | Quantitative ideal-gas isentropic design example covered; viscous, shock/separation and real-gas effects remain outside the model |
| Vacuum pumps, conductance, throughput, diffusion and ion pumps | Lesson 3 throughput, conductance and effective pumping-speed relations | Partial; diffusion/ion-pump mechanisms need separate depth |

Darcy–Weisbach and Darcy porous-media flow are distinguished explicitly. Pump head and hydraulic power are included. Lesson 3 now compares Zukauskas inline and staggered tube-bank heat-transfer correlations, applies the five-row correction factor and calculates mean heat-transfer coefficients; the separate pressure-drop exercise still uses a supplied geometry-specific coefficient and does not claim a general friction-factor correlation. The nozzle exercise calculates the critical throat state and mass flow, then solves the supersonic area–Mach branch and exit state for a convergent-divergent nozzle. A vacuum exercise sizes effective chamber speed and nominal pump speed with finite line conductance under a zero-gas-load, constant-speed approximation. Diffusion/ion-pump selection, outgassing and process gas load remain open.

### 2.2 Heat transfer — Lesson 4

Lesson 4 adds critical insulation radius for cylinders/spheres; semi-infinite transient conduction with an error-function solution; finite-body charts and finite-difference stability; Dittus–Boelter forced-convection selection and natural-convection correlation selection; heat-exchanger LMTD; Chvorinov's rule; and radiation shields/resistance-network limitations. The cylindrical refractory worked example now also calculates `r_c=5.33 mm` and compares it with a `200 mm` bare radius, correctly concluding that added insulation reduces heat loss under the stated convection model. Solved practice now calculates an explicit finite-difference Fourier number `Fo=0.25` and maximum stable time step `10.0 s`. Black-body radiation is the `ε=1` limit of the Stefan–Boltzmann relation. Remaining depth: a full transient temperature-field solution, heat-exchanger design, radiation in participating furnace gases and a full multi-surface radiation network.

### 2.3 Mass transfer — Lesson 5

| Syllabus item | Authored coverage | Finding |
|---|---|---|
| Steady diffusion; Fick's first law | Explicit | Covered |
| Molar diffusivity and concentration basis | Explained | Partial |
| Bulk flow | Lesson 5 total molar flux decomposition and stagnant-film distinction | Introductory coverage added |
| Logarithmic mean concentration difference | Lesson 5 logarithmic mean concentration difference | Relation added; worked design problem remains |
| Ordinary diffusion | Fickian diffusion and applications | Covered |
| Knudsen diffusion | Lesson 5 pore-scale diffusivity and Bosanquet approximation | Relation and solved practice added |
| Unsteady diffusion; Fick's second law | Included with diffusion length | Covered |
| Homogenisation heat treatment | Application discussion | Partial |
| Mass-transfer coefficients; Sherwood/Schmidt numbers | Included | Covered |
| Staged operations and counter-current cascade | Lesson 5 counter-current extraction with a linear equilibrium relation and Kremser stage relation | Quantitative ideal-stage example added; real-stage efficiency and plant design remain |
| Determining number of stages | Lesson 5 Kremser example compares two stages (14.29% raffinate ratio) with three stages (6.67%) for a 10% target | Minimum of three ideal stages calculated; full McCabe–Thiele graphical construction and stage-efficiency conversion remain |

The lesson now includes one quantitative Kremser stage-count example under explicit dilute, linear-equilibrium, constant-flow and ideal-stage assumptions. A graphical McCabe–Thiele construction and conversion from ideal to actual stage count remain.

### 2.4 Confirmed numerical defect and correction

Lesson 3's Ergun example uses gas density 1.0 kg m⁻³, dynamic viscosity 1.0×10⁻⁵ Pa s, void fraction 0.40, particle diameter 0.005 m and superficial velocity 0.20 m s⁻¹.

| Quantity | Previously authored | Recalculated |
|---|---:|---:|
| Viscous contribution | 16.9 Pa m⁻¹ | **67.5 Pa m⁻¹** |
| Inertial contribution | 131.3 Pa m⁻¹ | 131.3 Pa m⁻¹ |
| Total pressure gradient | 148.2 Pa m⁻¹ | **198.8 Pa m⁻¹** |
| Pressure drop over 2.0 m | 296 Pa | **397.5 Pa** |

The viscous contribution was understated by a factor of four; the inertial term was correct. The source lesson, generated MT251 learner bundle and tranche numerical-audit summary have all been corrected. The learner bundle was regenerated from authored source and manually checked for exact source/bundle parity. The latest completed Metallurgy Regression run passed all 44 steps, including Semester 4 registration, static export and browser acceptance; remaining repository-wide checks are still running.

### 2.5 Remediation completed and remaining depth

- Lesson 2 now includes the simplified Navier–Stokes form, Couette/plane-Poiseuille/inclined-film flow, Stokes drag and laminar flat-plate boundary-layer relations.
- Lesson 3 now includes minimum-fluidisation force balance, Darcy porous-media flow, tube-bank correlation limits, Bernoulli/pump head and power, Venturi/orifice/Pitot principles, compressible/nozzle behaviour and vacuum throughput/conductance.
- Lesson 4 now includes critical insulation radius, semi-infinite transient conduction/error-function solutions, finite-difference stability, convection-correlation selection, LMTD, Chvorinov and radiation shields.
- Lesson 5 now includes bulk-flow contribution, logarithmic mean concentration difference, Knudsen/Bosanquet diffusion and a quantitative Kremser minimum-ideal-stage calculation for counter-current extraction; graphical McCabe–Thiele construction and real-stage efficiency remain.
- Replaced selected practice questions with Stokes-drag, minimum-fluidisation, LMTD and Knudsen-diffusion calculations. The original lesson/example/exercise counts remain unchanged.

Remaining depth: tube-bank pressure-drop correlation and full heat-exchanger design; specialist vacuum-pump selection, outgassing and process gas load; participating-gas radiation; real-stage efficiency and a ladle-flow application. The transient finite-difference field and ideal graphical McCabe–Thiele construction are now present, but their model assumptions and the distinction between ideal and real equipment must remain explicit. Respect the published 26/20/10-hour split; six lessons must not be assumed to represent six equal units.

## 3. MT252 — Phase Diagrams

The official [NITK MT252 departmental outline](https://mme.nitk.ac.in/course/phase-diagrams) specifies 48 teaching hours, 4 credits and three modules: 18 h on solid solutions/binary systems/invariant reactions, 24 h on ternary diagrams/isothermal sections/isopleths/ternary reactions/experimental determination, and 6 h on Fe–Fe₃C and commercially important binary systems. Its outcomes require learners to predict alloy microstructure under given conditions, correlate microstructure with properties and apply phase-diagram concepts to heat treatment and transformations.

The original lessons covered phase rule, binary diagrams, invariant reactions, ternary tie triangles, Fe–Fe₃C and alloy examples. The 27 December remediation now adds:

- Hume–Rothery substitutional-solubility criteria and their empirical limitations; intermetallic, interstitial and electron compounds; line compounds and homogeneity ranges.
- Congruent/incongruent melting of intermediate compounds, subsidiary binary systems, miscibility gaps and multiple invariant points.
- Ternary isopleths and ternary invariant reactions, including the four-phase ternary eutectic relation `L→α+β+γ`.
- Cu–Zn and Al–Cu as additional commercially important binary examples, plus a broader description of experimental phase-diagram determination using thermal analysis, equilibration/quenching, microscopy, diffraction and microanalysis.
- A synthetic fixed-B:C isopleth dataset and an explicitly hypothetical ternary eutectic example in MT252-P5.

**Remaining verification gates:** the Cu–Ni reference diagram and permitted, version-pinned TDB are now recorded with provenance, checksum and attribution; the actual pycalphad calculation, phase/composition closure, phase-selection sensitivity and comparison against the independent reference remain outstanding. MT252-P2 includes a source-derived 35 wt% Ni tie-line cold-solve, while the 20/40/60 wt% Ni tie-line intersections still need digitisation with temperature, composition basis and graph-reading uncertainty. The ternary isopleth/reaction data remain explicitly synthetic teaching surrogates, not real alloy assessments. Quantitative examples for Hume–Rothery screening, intermediate-compound equilibria and ternary reactions still need independent subject review. The target cohort is confirmed as 2025-admitted students; cohort applicability is no longer an open gate.

## 4. MT253 — Principles of Extractive Metallurgy

The official departmental outline specifies 52 teaching hours, 4 credits and nine modules:

**Reference cross-check (27 December 2026):** The [NITK departmental MT253 outline](https://mme.l4.nitk.ac.in/course/principles-extractive-metallurgy) is the syllabus authority used for the module map. The [NPTEL IIT Kharagpur Principles of Extractive Metallurgy course](https://nptel.ac.in/courses/113105441) was used as a secondary teaching-coverage cross-check for lead extraction, zinc/ISP, silicothermic magnesium, halide metallurgy, nickel conversion and refining. The new explanations are original Limitless prose; the course is not copied or represented as a substitute for the NITK syllabus.

| Official module | Hours | Authored coverage | Finding |
|---|---:|---|---|
| Sources of metals; unit processes; pyro-, hydro- and electrometallurgy | 6 | Broad extraction routes and process selection | Partial |
| Role of carbon and halides | 2 | Carbon chemistry plus TiCl₄/Kroll halide route introduced in L4 | Partial; needs subject review |
| Refining; electrowinning; recovery from leach solutions | 5 | Electrowinning, electrorefining distinction, solution purification | Partial |
| Aluminium and magnesium extraction | 10 | Bayer/Hall–Héroult plus Pidgeon silicothermy and MgCl₂ electrolysis introductions | Partial; quantitative route balances remain |
| Copper sources, sulfide extraction, refining, newer processes, hydrometallurgy | 7 | Matte/converting and hydrometallurgical route introduced | Partial |
| Zinc pyro/hydro, cadmium recovery and Imperial Smelting Process | 5 | Roast–leach–electrowin, ISP, and cadmium cementation introductions | Partial; ISP/Cd balances remain |
| Lead sources, extraction, blast furnace, refining and modern smelting | 5 | Blast-furnace reduction, flux/slag and bullion-refining overview | Partial; modern route depth remains |
| Nickel sulfide/oxide ores and refining | 3 | Sulfide/laterite route selection plus carbonyl and electrolytic refining mechanisms | Partial; oxide-route and process-data depth remain |
| Stoichiometric calculations | 9 | Basic balances, reaction stoichiometry and Faraday calculations | Insufficient depth |

### 4.1 Specific omissions and depth gaps

- Halide metallurgy now has an introductory TiCl₄ purification/Kroll reduction route; detailed halide purification and reduction conditions still need subject review.
- Magnesium now has Pidgeon silicothermy, vacuum magnesium-vapour condensation and anhydrous MgCl₂ electrolysis introductions; quantitative feed, recovery and energy balances remain missing.
- Zinc now has ISP and cadmium cementation introductions; a complete ISP material balance and cadmium by-product balance remain missing.
- Lead now has a simplified lead blast-furnace reduction, flux/slag and bullion-refining overview; modern smelting developments and detailed refining sequences remain underdeveloped.
- Nickel carbonyl formation/decomposition and electrolytic refining are now explained; oxide-ore extraction depth and quantitative process data remain open.
- Sources/distribution of metals and country-wise resource coverage need greater depth.
- Copper refining and newer copper extraction processes need greater depth.
- Leaching, solution purification, metal recovery and refining need to be distinguished through quantitative process examples.
- Stoichiometry needs a progression through multi-component feeds, excess reactants, conversion, yield, gas balances, slag/flux balances, recycle and process losses.

### 4.2 Numerical audit

| Check | Recalculated result | Finding |
|---|---:|---|
| L1: 500 t ore at 2 wt% Cu | 10.0 t Cu | Correct |
| L1 concentrate recovery | 90.0% | Correct |
| L1 tailings grade | 0.208 wt% Cu | Correct |
| L2: 100 t feed at 1.5 wt% Cu; 3 t concentrate at 30 wt% Cu | 60.0% recovery; 0.619 wt% tailings Cu | Correct |
| L3: 900 kg pure ZnS, complete roast | 751.7 kg ZnO; 443.3 kg O₂ | Correct |
| L3: 100 kg carbon, stoichiometric air | 39.68 kmol dry air; approximately 1,150 kg | Correct |
| L4: 450 kg recovered alumina | 238.15 kg theoretical Al content | Correct |
| L4 Hall–Héroult example | 3.017 kg Al, reported as 3.02 kg to 3 significant figures | Consistent; apparent difference is rounding only |
| L5 copper leaching | 17.0 kg Cu; 1.70 g L⁻¹ | Correct |
| L5 copper electrowinning | Approximately 2.25 kg Cu | Correct |
| L6 sequential nickel recoveries 90%, 92%, 98% | 81.144% overall | Correct |

### 4.3 Project-data audit

- **P1 Beneficiation:** 20 kg Cu enters in the feed; 15 kg reports to concentrate. Tailings grade is 0.556 wt% Cu and recovery is 75%. The supplied data close.
- **P2 Aluminium:** Bayer and electrolysis inputs are consistent with lesson calculations. Distinguish alumina recovery from subsequent electrolysis yield. A more complete cell balance should include anode consumption and energy.
- **P3 Copper matte:** the earlier draft was incomplete because the 5% Cu remainder, silica flux and air carrier gas were unspecified. The project data pack now fixes those assumptions: 95% Cu to matte and 5% Cu-equivalent entrained loss to slag; 90% Fe oxidised to FeO; 95% S oxidised to SO₂; all FeO converted to fayalite using stoichiometric SiO₂; inert gangue to slag; dry-air N₂/O₂ = 3.76 mol/mol. The resulting synthetic balance gives 237.50 kg Cu to matte, 12.50 kg Cu-equivalent slag loss, 289.46 kg FeO, 569.40 kg SO₂, 121.04 kg SiO₂ flux and 348.86 kg O₂. Including 1,148.41 kg N₂, inputs and outputs both total 2,618.31 kg. These are instructor validation values under an intentionally simplified elemental model, not plant data; exact-head validation remains pending.
- **P4 Copper hydrometallurgy:** 17 kg Cu enters solution; 95% downstream recovery gives 16.15 kg cathode Cu. Consistent. Quantitative purification and impurity-rejection balances are still needed.
- **P5 Zinc:** 95% roasting conversion of 900 kg ZnS gives approximately 714.1 kg ZnO and 562.2 kg SO₂ before downstream losses. These are conversion-based theoretical products, not final recovered metal. The lesson now introduces ISP and cadmium cementation, but project-specific ISP/Cd partition and recovery data remain to be authored.
- **P6 Nickel:** the lesson now explains nickel carbonyl and electrolytic refining. Route screening still needs process-specific mass/energy data, impurity deportment and a deeper oxide-ore route treatment.

Synthetic datasets are labelled illustrative and must not be presented as NITK laboratory or plant measurements.

### 4.4 Recommended integration

1. L1: resource distribution, sources, unit processes and carbon/halide route context.
2. L2: quantitative liberation/separation and connection to downstream extraction balances.
3. L3: carbon chemistry, halide metallurgy, lead blast-furnace route, ISP and zinc pyrometallurgy.
4. L4: magnesium thermal/electrolytic routes, copper refining, newer copper processes and by-product streams.
5. L5: cadmium recovery, solution purification, electrorefining and leach-residue balances.
6. L6: nickel sulfide/oxide routes, carbonyl/electrolytic refining, integrated stoichiometry and process selection.

The nine-hour stoichiometry allocation needs a staged problem sequence, not only a formula sheet.

## 5. MT254 — X-ray Diffraction & Electron Microscopy

The published outline contains 13 modules and 50 teaching hours. The original six lessons provided an introduction to powder XRD, indexing, SEM, TEM and basic microanalysis. The 27 December remediation has extended coverage into single-crystal diffraction, non-cubic indexing, texture/orientation analysis, solvus/order–disorder and additional microscopy methods. Academic completeness and image-based evidence remain subject to review.

### 5.1 Syllabus-to-lesson mapping

| Official module | Authored coverage | Finding |
|---|---|---|
| Introduction | Lesson 1 | Covered |
| Basics of crystallography | Lattice, basis, Miller indices, reciprocal lattice, stereographic projection and pole figures | Substantially covered; advanced orientation practice still needed |
| X-ray generation, absorption and filtering | Lesson 2 | Covered |
| Diffraction, non-ideal conditions and methods | Powder geometry plus Laue and rotating-crystal methods | Covered at introductory level; quantitative single-crystal practice needed |
| Intensity of diffracted beams | Structure factor and intensity factors in Lesson 3 | Partial |
| Powder method and specimen preparation | Lesson 2 | Covered |
| Crystal structure and solvus lines | Cubic, tetragonal and hexagonal indexing; solvus equilibrium boundary | Introductory coverage added; worked phase-boundary example still needed |
| Order–disorder, chemical analysis, particle-size analysis | Superlattice reflections, EDS/EPMA, Scherrer domains distinguished from sieving/laser-diffraction/image-analysis particle sizes | Introductory coverage added; quantitative ordering and particle-distribution exercises needed |
| Stereographic projections and texture | Stereographic construction, pole figures, texture coefficient and orientation conventions | Introductory coverage added; multi-pole interpretation remains to be assessed |
| Electron microscopy principles and electron optics | SEM interaction, electron lenses/apertures/aberrations; TEM objective-lens image and diffraction planes | Introductory coverage added; resolution/optical calculation practice needed |
| TEM image formation, reciprocal lattice and preparation | Bright-/dark-field formation, objective/back-focal planes, apertures, diffraction contrast and SAED | Substantially covered at introductory level |
| SEM signals, operating modes, preparation and EDAX | Lesson 5 | Covered |
| EPMA, FIM and STM | EPMA/WDS, FIM principle, and explicit STM method-selection link to MT255 | Introductory coverage added; detailed FIM instrumentation remains optional/depth-dependent |

### 5.2 Major gaps

**Crystallography/X-ray methods**
These items are now introduced in learner-facing lessons: stereographic construction and pole figures; Laue and rotating-crystal diffraction; tetragonal/hexagonal spacing relations; solvus boundaries; and order–disorder/superlattice diffraction. Remaining depth work is quantitative practice, additional non-cubic systems and more detailed radiation/background-correction examples.

**Microscopy**
Electron-optics fundamentals, TEM objective-lens image/back-focal planes, aperture selection and diffraction contrast are now introduced. FIM's sharp-tip/high-field imaging principle is taught; STM is linked explicitly to the fuller MT255 surface-characterisation lesson. Remaining work is advanced electron-optical resolution analysis and any additional FIM depth required by the applicable instructor.

**Particle size**
Scherrer coherent-domain size is explicitly distinguished from particle/grain size. Sieving, laser diffraction and image analysis are introduced with distribution basis, dispersion and D50 reporting. A quantitative particle-size distribution exercise and method-specific uncertainty treatment remain desirable.

### 5.3 Numerical/technical checks

All checked MT254 numerical examples were consistent:

- Five synthetic FCC Al-like peaks give lattice parameter 4.050 Å across (111), (200), (220), (311) and (222).
- Lesson 4 Scherrer example: 42.3 nm.
- Project P4 Scherrer sizes: 48.578, 39.372 and 34.275 nm, reported as 48.6, 39.4 and 34.3 nm.
- TEM camera-constant example: d = 2.0 Å.
- Gaussian instrumental-breadth subtraction in P4 is explicitly stated as an assumption. Teach that correction depends on line-profile shape.
- Lesson 3 contains malformed inline notation, d) and hkl) rather than d and (hkl); this is a presentation defect, not a calculation error.

### 5.4 Project/visual evidence

- **P1–P4 XRD:** synthetic powder patterns, multiphase peak lists, lattice-parameter data and peak-broadening data support numerical exercises. The pack correctly warns against inferring phase purity from one pattern.
- **P5 SEM/EDS:** text descriptions of SE/BSE images and synthetic EDS compositions are supplied, but actual licensed or created micrographs must be attached before image-based assignments. Text descriptions are not a substitute for image interpretation.
- **P6 TEM/SAED:** calibrated diffraction values are internally consistent, but actual bright-field/dark-field micrographs and a diffraction pattern are absent. The described image is not sufficient for image interpretation.

### 5.5 Recommended integration

1. Deepen orientation and stereographic work with measured pole-figure interpretation and specimen-coordinate transformations.
2. Add worked Laue/rotating-crystal pattern interpretation and radiation/background-correction examples.
3. Add a non-cubic indexing exercise and a sourced solvus/order–disorder dataset with identifiable superlattice peaks.
4. Add a quantitative particle-size distribution exercise with sampling, dispersion and uncertainty.
5. Attach licensed/original SEM/EDS/EPMA and FIM reference imagery where required; retain the electron-optics and method-selection instruction.
6. Attach licensed/original TEM bright-field/dark-field and SAED imagery, then assess diffraction contrast and sampling representativeness.

### 5.6 MT254 bounded remediation — 27 December 2026

A first syllabus-alignment remediation has now been authored in the canonical MT254 lesson tranches and mirrored into the generated learner bundle:

- Lesson 4 adds stereographic projection construction, the half-angle radial relation, pole figures, orientation conventions, and a distinction between coherent-domain size and particle-size methods (sieving, laser diffraction and image analysis, including the stated distribution basis and D50).
- Lesson 5 adds electron-optics fundamentals (gun, condenser/objective lenses, apertures, aberrations and operating trade-offs) and field-ion microscopy (FIM), including its sharp-tip/high-field principle and boundary from EPMA/atom-probe analysis.
- Lesson 6 adds scanning tunnelling microscopy (STM) at method-selection depth and explicitly relates it to AFM without duplicating MT255's fuller surface-probe treatment. It now also explains the TEM objective-lens image plane/back focal plane, aperture roles, and the orientation-sensitive origin and limitations of diffraction contrast. The SEM/TEM/XRD/EPMA/FIM/STM selection matrix is clarified.
- The authored source and learner bundle receive regression assertions for these named topics. The original six-lesson structure and existing example/practice counts are retained.

This closes the previously identified text-level gaps for single-crystal diffraction, non-cubic indexing, solvus/order–disorder, stereographic projection, electron optics/FIM and distinct particle-size methods at an introductory level. It does not establish academic completeness. Actual licensed/original SEM/TEM micrographs and a SAED image remain necessary for image-interpretation tasks; quantitative exercises, independent subject review and exact-head CI/generator parity remain open.

## 6. MT255 — Instrumental Methods of Analysis

The departmental outline specifies 52 teaching hours, 4 credits and outcomes covering instrumentation principles, sample preparation/calibration, interpretation and reverse engineering across metals, polymers, ceramics, composites and biomedical materials. Its modules allocate 17 h to thermal analysis, 18 h to surface characterisation and 17 h to spectroanalytical methods.

### 6.1 Coverage

- Thermal analysis: TGA, DTA, DSC, temperature-modulated DSC and introductory DMTA are taught. Lesson 2 now explains TGA–MS/TGA–FTIR/GC–MS coupling, transfer-line constraints, calibration and signal interpretation.
- Surface characterisation: XPS, AFM and STM are taught in Lesson 5; AFM tip convolution/calibration/roughness reporting and STM operating modes are now explicit. Electron versus scanning-probe microscopy is compared.
- Spectroanalytical methods: Beer–Lambert, IR, UV–Vis and AAS are covered. IR vibrational/electronic selection rules and AAS background correction/detection limits have been added.
- Lesson 6 and project P6 now cover reverse engineering across metals, polymers, ceramics, fibre-reinforced composites and biomedical metallic components, with synthetic evidence cues.

### 6.2 Gaps

- Thermal interpretation still needs a quantitative overlapping-event/heating-rate/thermal-lag/kinetics exercise; the theory now explains why these effects matter.
- The hyphenated-method material needs a supplied TGA–MS or GC–MS dataset with calibration and transfer-response interpretation.
- AFM/STM metrology is now taught conceptually; quantitative calibration and roughness-statistics exercises should be added when validated reference traces are available.
- AAS background correction, spectral overlap, matrix-matched blanks and approximate LOD/LOQ are now taught; an interference dataset would strengthen assessment.
- P6 now spans metal, polymer, oxide ceramic, fibre-reinforced composite and biomedical Ti-alloy case studies. The evidence cues are explicitly synthetic and do not claim exact grade or clinical suitability.

### 6.3 Numerical audit

No substantive arithmetic error was found in the checked examples:

- L1 calibration concentration: 0.500 mg L⁻¹; Beer–Lambert concentration: 2.00×10⁻⁵ mol L⁻¹.
- L2 TGA mass loss: 12%; DSC enthalpy: 120 J g⁻¹.
- L3 Beer–Lambert: 4.00×10⁻³ mol L⁻¹; UV–Vis dilution original concentration: 100 mg L⁻¹.
- L4 AAS calibration: 25.0 mg L⁻¹; alloy digest/dilution: 4,000 mg kg⁻¹.
- L5 XPS binding energy: 282.1 eV; sensitivity-corrected composition: 42.9 at.% A and 57.1 at.% B.
- L6 replicate mean: 10.0 mg L⁻¹; sample standard deviation: 0.158 mg L⁻¹; combined uncertainty: 0.164 mg L⁻¹.

### 6.4 Project checks

- **P1 TGA/DSC:** 0.60 J / 10 mg = 60 J g⁻¹; main mass-loss interval approximately 250–350 °C; final mass 89.3%.
- **P3 FTIR:** supplied data support a nylon-family candidate, not unique identification of nylon 6,6. The caveat is scientifically appropriate; full reference spectra are needed.
- **P5 XPS/AFM:** survey compositions sum to 100 at.% (cleaned Al 66/O 24/C 10; oxidised Al 48/O 45/C 7). AFM RMS roughness changes from 4 nm to 18 nm. The original Fe 2p cue at 710.8 eV was inconsistent with Fe being absent from the survey table. Replaced it with a synthetic C 1s cue at 284.8 eV, consistent with the listed adventitious-carbon signal; survey and high-resolution cues now refer to the same analysed surface regions. Charge referencing and chemical-state fitting remain required.
- **P6:** replaced the single unknown-alloy task with five synthetic case studies spanning metal, polymer, oxide ceramic, fibre-reinforced composite and a Ti-alloy biomedical component. The data pack now supplies numerical AAS calibration/dilution, XRD peaks, FTIR bands, DSC/TGA traces, EDS regional compositions, XPS survey/chemical-state cues and AFM roughness summaries. It explicitly states that no actual SEM/AFM micrographs or height maps are included, so image-based marking remains blocked.

Synthetic datasets are teaching inputs, not experimental measurements.

### 6.5 Bounded cross-material remediation — 27 December 2026

Lesson 6 now introduces comparative measurement plans across the five material families. The new P6 brief and data pack supply five synthetic evidence cards with numerical AAS, XRD, FTIR, DSC/TGA, EDS, XPS and AFM cues. Learners must produce five material dossiers, a cross-material method-selection matrix, sample-preparation/calibration plans, uncertainty and limitations, and a report that separates screening evidence from confirmation. The pack is text/numerical only; actual image-based interpretation remains blocked until licensed/original assets and accessible alternatives are supplied. The generated MT255 learner bundle has been regenerated and source/bundle regression assertions added. A complete independent subject review remains outstanding.

### 6.6 MT255 syllabus-outcome remediation — 27 December 2026

- Lesson 2 explains TGA–MS, TGA–FTIR and GC–MS interfaces, transfer-line temperature/delay, fragmentation/co-elution, standards and calibration.
- Lesson 3 teaches harmonic vibrational selection (`Δv=±1`), the IR dipole-moment condition, spin conservation (`ΔS=0`) and the Laporte parity rule with the limitations of forbidden transitions.
- Lesson 4 covers deuterium and Zeeman background correction, spectral overlap, matrix-matched blank considerations and approximate LOD/LOQ calculations.
- Lesson 5 covers AFM tip convolution, lateral/vertical calibration, scan/feedback/processing effects, `Ra`/`Rq`, STM constant-current/constant-height modes and electron-versus-scanning-probe method selection.
- Remaining release gates are actual validated quantitative datasets for hyphenated methods/AFM/AAS, verification of the revised P5 C 1s/survey consistency and XPS fitting assumptions, exact-head CI and independent subject review.

## 7. MT256 — Measurements and Control

The official NITK departmental course page lists MT256 as a fourth-semester, 3-credit course. It specifies four modules totalling 42 teaching hours and four outcomes. The outcomes require measurement-system fundamentals and calibration/uncertainty/tolerance; fault identification and instrumentation-drawing interpretation; measurement of strain, acceleration, temperature, pressure, flow velocity, torque and humidity; and practical use of LABVIEW and MATLAB for measurement and system/process design. Source: [NITK MT256 course outline](https://mme.l3.nitk.ac.in/course/measurements-and-control).

### 7.1 Official module-to-lesson review

| Official module | Hours | Authored coverage | Finding |
|---|---:|---|---|
| Measurement/instrument characteristics; standards/units; static/dynamic terms; standard test inputs; zero-, first- and second-order instruments and responses | 10 | L1 covers measurand, traceability, zero/first/second-order models, step/ramp/impulse/sinusoidal inputs, damping, natural frequency, overshoot, settling, uncertainty, tolerance and least-squares calibration | Core text coverage present; independent validation and additional measurement-data analysis remain |
| Errors/statistics; least-squares curve fitting; instrument selection; pressure/flow; variable-head meters, Pitot, variable-area and quantity meters | 10 | L1 has numerical least-squares fitting/residuals; L2 covers manometer, Venturi, Pitot, rotameter, positive-displacement/turbine quantity meters and totalisation | Core text and numerical examples present; instrument-specific standards and broader uncertainty/statistics practice remain |
| Temperature scales and devices; thermocouples, RTDs, thermistors, pyrometers, pyrometric cones/crayons/paints/pellets; strain gauges, alloys/materials, bonded/unbonded gauges | 12 | L3 covers Celsius/Kelvin/Fahrenheit, liquid-in-glass/bimetallic/filled-system thermometers, thermocouples, RTDs, thermistors, pyrometers, pyrometric indicators, bonded/unbonded gauges and Constantan/Karma-type alloys; adds a quantitative Wien emissivity correction | Core text coverage plus quantitative Wien pyrometry, NIST Type K reference-table check and ASTM initial-tolerance comparison present; probe-specific certificates, manufacturer/model limits and in-situ traceable high-temperature calibration remain |
| Force/torque; density/specific gravity; liquid level; viscosity; control systems, servomechanisms, process control/regulators, manual/automatic control | 10 | L4 force/torque, density/specific gravity, level, viscosity, acceleration and humidity; L5 PID, manual/automatic transfer, regulators and servomechanisms; L6 P&ID reading, signal tracing and fault isolation | Core text coverage present; independent practical/software assessment remains |

### 7.2 Outcome-level gaps

- **CO1 — measurement systems/calibration/uncertainty/tolerance:** lessons distinguish tolerance from measurement uncertainty and cover traceability, calibration, uncertainty propagation, zero/first/second-order response and standard test inputs. Least-squares fitting includes residuals. Added a quantitative guard-band decision: a 10.03 mm result passes a 9.95–10.05 mm nominal tolerance but its 10.00–10.06 mm uncertainty interval crosses the upper limit, so conformity is not demonstrated under the stated guard-band rule.
- **CO2 — malfunctions and instrumentation drawings:** Lesson 6 now teaches a structured fault-isolation sequence, P&ID tag/function-letter interpretation (TT, TIC, TAH), signal-line tracing and a transmitter-to-control-room scaling fault case. Safety trips remain distinct from normal control.
- **CO3 — strain, acceleration, temperature, pressure, flow velocity, torque and humidity:** all named measurands now have explicit instructional coverage. The lessons distinguish piezoelectric vibration accelerometers from capacitive MEMS devices and process humidity sensors from reference psychrometer/chilled-mirror methods. Added a quantitative Wien-approximation pyrometer correction: a 1400 K brightness reading at 1.00 μm and spectral emissivity 0.80 corresponds to approximately 1431 K under the stated greybody assumptions. Added a Type K high-temperature reference check using NIST Monograph 175: at 1000 °C the reference emf is 41.2756 mV and local Seebeck coefficient 38.981 μV °C⁻¹; a 41.2000 mV reading corresponds to a local estimate of 998.1 °C. This does not replace probe-specific calibration or tolerance review. MT256-P1 now compares the 1000 °C result with ASTM E230/E230M-23a initial tolerances (±7.5 °C standard, ±4.0 °C special) and explicitly states that these tolerances apply to new, essentially homogeneous wire, not used probes.
- **CO4 — MATLAB and LABVIEW:** Lesson 6 now includes a base-MATLAB second-order response script and a LabVIEW virtual-instrument assignment specification for calibrated acquisition, display, logging and out-of-range indication. The P6 brief requires both deliverables. This does not prove local licensed access or a completed working VI. GNU Octave is not automatically equivalent to MATLAB, and a text script is not equivalent to a LabVIEW VI; any alternative requires explicit academic approval.

### 7.3 Specific content additions

These content additions are now implemented in Lessons 1–6. P1 includes repeated increasing/decreasing calibration readings; P3 includes quantity-meter totalisation; P6 includes a second-order response dataset, acceleration/humidity selection cases, a P&ID fault-isolation scenario and MATLAB/LabVIEW deliverables. The original six-lesson/section/example/exercise structure is unchanged.

### 7.4 Numerical and project-data checks

The checked authored lesson examples are arithmetically consistent:

- L1 linear temperature calibration: 0.0200 V °C⁻¹ sensitivity; 1.70 V maps to 60.0 °C.
- L1 pressure difference: 70.0 kPa; independent combined standard uncertainty √(1²+1²) = 1.41 kPa.
- L2 simple manometer: 2.45 kPa; Venturi flow example: 8.89×10⁻³ m³ s⁻¹ under its stated assumptions.
- L3 Pt100 first-order estimate at 150 °C: 157.75 Ω; strain-gauge example: 400 με; Wien pyrometer correction at 1.00 μm and ελ = 0.80: 1400 K brightness temperature corresponds to approximately 1431 K actual temperature under the stated greybody approximation. Type K reference check at 1000 °C: 41.2756 mV and 38.981 μV °C⁻¹; a 41.2000 mV reading gives approximately 998.1 °C locally; ASTM initial tolerance at 1000 °C is ±7.5 °C standard or ±4.0 °C special for new wire only.
- L4 load cell: 2 mV V⁻¹ at 10 V gives 20 mV full-scale; 12 mV after zero correction gives 3.0 kN on a 5.0 kN cell. Lever-arm example: 20 N m.
- L5 first-order sensor: 63.2% of a 100 °C step after one 20 s time constant; proportional output change: 10 percentage points.
- L6 process gain: 4.0 °C per percentage point; 4τ settling estimate for τ = 30 s: 120 s.
- L1 second-order response: ζ=0.50, ω_n=10 rad s⁻¹ gives 16.3% theoretical overshoot and approximately 0.80 s 2% settling time; supplied synthetic response peaks near 1.163 at 0.363 s.
- L1 least-squares exercise: m=0.101, b=0.090; residuals +0.010, −0.020, +0.010.
- P1 calibration dataset: increasing-run means 50.733, 100.833, 151.133 and 201.433 °C; least-squares fit T_indicated≈1.0048T_reference+0.4333 °C; residuals +0.06, −0.08, −0.02, +0.04 °C; hysteresis differences 0.2, 0.2, 0.3 and 0.3 °C; within-run sample standard deviation approximately 0.058 °C.
- P3 quantity meter: 125,000 pulses at 100 pulses L⁻¹ = 1,250 L in 60 s; average flow 20.8 L s⁻¹ (2.08×10⁻² m³ s⁻¹).
- P6 P&ID scaling case: 18.96 mA on a 4–20 mA, 0–800 °C range corresponds to 748 °C; the control-room display reads 704 °C, directing initial fault isolation to downstream scaling.

Project-data recalculations:

- **P3 Venturi:** using ρ = 1000 kg m⁻³, throat diameter 0.050 m, β = 0.50, C_d = 0.98 and ΔP = 12.0 kPa gives Q ≈ 9.736×10⁻³ m³ s⁻¹.
- **P3 orifice:** with β = 0.50, C_d = 0.62 and ΔP = 20.0 kPa gives Q ≈ 7.952×10⁻³ m³ s⁻¹. This uses the same simplified incompressible differential-pressure relation and requires the stated coefficient/tap/installation assumptions.
- **P3 Pitot-static:** ΔP = 500 Pa and ρ = 1000 kg m⁻³ gives ideal local velocity 1.00 m s⁻¹. Multiplying by the full pipe area would only be justified for a uniform velocity profile; a single Pitot point is not automatically the cross-sectional mean.
- **P4 load cell:** 10 kN capacity, 5 V excitation and 3 mV V⁻¹ give 15 mV nominal full-scale. The supplied increasing/decreasing data are close to a 1.50 mV kN⁻¹ slope with approximately 0.01 mV zero offset. Maximum paired hysteresis difference in the table is 0.01 mV; the brief correctly asks for zero correction and separate error metrics.
- **P5 temperature response:** the table matches a first-order response from 25 °C toward 100 °C with τ = 30 s to rounding (e.g. 46.26 °C at 10 s, 72.41 °C at 30 s and 98.63 °C at 120 s). The data pack correctly warns that this table alone does not support a full controller-tuning claim.
- **P2 pressure arrangement:** 0–600 kPa transmitter range exceeds the stated 0–500 kPa process range; this may be workable but sacrifices some span/resolution. Tap locations 10D downstream of a bend and 5D upstream of a valve require installation-standard review; no safety rating should be inferred without process hazard data.
- **P1 calibration:** the data pack contains the full synthetic increasing/decreasing triplicate indication table at 50, 100, 150 and 200 °C, plus the instructor-only least-squares, residual, repeatability and hysteresis calculations. The table can be recalculated; its values remain synthetic and do not establish traceable instrument performance.


- The Type K reference check uses NIST Monograph 175, Table 7.3.3 (ITS-90, 0 °C reference junction); the 1000 °C reference emf and local Seebeck coefficient are not a substitute for the individual probe certificate. Apply the current ASTM E230/E230M tolerance and upper-temperature-limit requirements to the actual wire construction and application.

### 7.5 Technical/presentation defects

- The previously identified microstrain and torque notation defects have been corrected in the authored source.
- The P6 MATLAB script is base-MATLAB syntax; its execution has not been tested in a licensed MATLAB runtime. The LabVIEW task is a specification, not a supplied compiled VI.
- First-order response examples are supplemented by second-order instrument theory and a synthetic response dataset.

**Decision:** the major text-level MT256 syllabus and outcome omissions have now been addressed in the authored curriculum. MT256 remains not ready for academic release until local MATLAB/LabVIEW access and execution evidence, independent subject review, cohort applicability and exact-head CI are confirmed.

## 8. Cross-course release gates and remediation order

### 8.1 Cohort applicability

The six-course MT251–MT256 set is the 2025 curriculum structure (23 credits). NITK's 2026 UG curriculum states that the revised curriculum applies to students admitted from Academic Year 2026–27. Its Semester IV uses MT250N–MT254N (15 credits) with a different course set. This old course set must not be presented as the current Semester IV for students admitted from AY 2026–27 onward. Confirm admission-batch regulations before declaring the applicable cohort.

The official 2025 institute PDF and department course pages also differ on MT255's contact-hour split: the institute PDF lists (3-0-1), while the departmental page lists (3-1-0), both 4 credits. Resolve this against the applicable batch document.

### 8.2 Technical, evidence and visual gates

- Independently verify equations, worked examples, solution keys, units, significant figures, assumptions and boundary conditions.
- Keep synthetic project data visibly labelled; do not imply they are NITK laboratory/plant data.
- Complete missing syllabus coverage or explicitly classify it as out of scope with academic approval.
- Map every essential outcome to actual instruction, examples, practice and assessment evidence in the existing curriculum-quality system. Empty structured worked-example quality records remain a real gap until a subject reviewer verifies method, setup, reasoning, interpretation and result checks.
- Attach licensed/original SEM/TEM/SAED and other required visual assets with accessible alternatives.
- Obtain independent Metallurgical Engineering review. CI and author self-checks are not substitutes.
- Preserve existing course IDs, lesson IDs, practice records and learner data. Edit authored sources, then regenerate generated bundles using the documented build workflow.

### 8.3 Ordered remediation backlog

1. **MT251 verification:** Ergun correction, tube-bank heat-transfer correlation selection, convergent-divergent nozzle calculation, transient finite-difference field and ideal graphical extraction stage count are now in source and learner bundle. Validate exact source/bundle parity; remaining depth is tube-bank pressure drop, specialist vacuum systems, heat-exchanger design, participating-gas radiation, real-stage efficiency and ladle flow.
2. **MT253 process completeness:** P3 has an explicit Cu partition, Fe/S oxidation, stoichiometric silica flux, dry-air carrier-gas balance and a closed synthetic mass balance. Lessons 4–6 teach Bayer/Hall–Héroult, copper matte converting and the blister → fire-refined anode → electrorefined cathode route, zinc/lead ISP and blast-furnace routes, Pidgeon/MgCl₂ and Kroll/halide routes, cadmium cementation, and nickel carbonyl/electrolytic refining. Lesson 5 now includes a quantitative copper electrorefining/anode-slime exercise: 405.4 kg Cu cathode deposit, 0.950 kg Ag and 0.490 kg Au to slime under stipulated recovery assumptions, while keeping the 84.6 kg copper not represented by cathode product out of the slime balance. Lesson 6 includes a staged stoichiometry workflow and a closed multi-component ZnS/FeS₂ roasting balance with limiting-reactant, excess-air, calcine, off-gas and nitrogen accounting. Remaining work is deeper process-specific coverage, more quantitative route/by-product balances beyond this Cu example, selected newer processes, and independent verification that the nine-hour stoichiometry scope is sufficiently taught.
3. **MT254 characterization completeness:** stereographic projections, Laue/rotating-crystal diffraction, non-cubic indexing, solvus/order–disorder and distinct particle-size methods are taught in the learner-facing lessons. Electron optics and FIM were also added. Lesson 6 now includes relativistic electron wavelength, calibrated SAED camera geometry, two-ring BCC indexing and lattice-parameter cross-checks. Remaining gates are independent technical review and licensed/original SEM/TEM/SAED visual datasets with accessible alternatives; the quantitative example does not replace instrument-specific calibration or a complete diffraction analysis.
4. **MT255 outcome completeness:** core theory and multi-material reverse-engineering coverage are added. MT255-P5 XPS consistency is checked: both survey rows close to 100 at.%, Al/O/C high-resolution cues match detected survey elements, no Fe 2p fit is supported, and O/Al increases 0.364→0.938 (2.58×) without proving stoichiometric Al₂O₃. Lesson 5 covers conditional C 1s referencing and defensible fitting requirements. AFM has a calibrated profile-roughness exercise: a 100.0 nm step measured as 98.0 nm gives `C_z=1.0204`, corrected `Ra=1.020 nm` and `Rq=1.250 nm`, with tip-convolution/deformation and profile-versus-areal parameter limits. AAS now includes a quantitative standard-addition dataset: slope 0.0800 absorbance mL⁻¹, x-intercept −2.625 mL and original digest concentration 2.625 mg L⁻¹, with the constant-matrix/linear-response limits stated. Quantitative hyphenated-method coverage is now present: GC–MS internal-standard calibration/dilution and TGA–MS stoichiometric gas-loss closure with an explicit ion-current calibration boundary. Remaining work is independent subject review and licensed/original AFM/STM plus broader SEM/TEM visual-asset provenance.
5. **MT252 verification/deepening:** Hume–Rothery/intermediate-phase and ternary isopleth/reaction coverage is now added; close the Cu–Ni real-reference/database gate, verify the synthetic ternary exercises and obtain independent subject review.
6. **MT256 verification:** major text-level gaps and project data are now addressed; confirm local MATLAB/LabVIEW access and VI execution, validate the synthetic datasets, obtain independent subject review and pass exact-head CI.
7. **Independent academic review and cohort confirmation:** keep profiles in draft/needs-review until human gates are satisfied.

## 9. Implementation record

- First bounded correction started: MT251 Lesson 3 Ergun viscous term corrected from 16.9 to 67.5 Pa m⁻¹; total gradient corrected from approximately 148 to 198.8 Pa m⁻¹; 2.0 m pressure drop corrected from 296 to 397.5 Pa.
- Updated authored source: docs/METALLURGY_SEMESTER_4_LESSON_DRAFTS_03.md.
- Updated learner bundle: metallurgy-source/public/data/semester-four/mt251.json.
- Updated the numerical audit in tranche 3.
- Extended MT251 Lessons 2–5 with Navier–Stokes, Couette/plane-Poiseuille/inclined-film flow, Stokes drag, flat-plate boundary layers, minimum fluidisation, Darcy porous-media flow, pump/Bernoulli/vacuum relations, transient heat conduction/error-function and finite-difference stability, critical insulation radius, Dittus–Boelter/LMTD/Chvorinov/radiation shields, bulk-flow mass transfer, Knudsen/Bosanquet diffusion and staged counter-current operation. Added Stokes-drag, minimum-fluidisation, LMTD and Knudsen solved exercises; regenerated MT251 learner bundle and retained the corrected Ergun example.
- Extended MT252 Lessons 1–6 with Hume–Rothery rules, intermediate-phase classifications and compound melting behaviour, miscibility gaps, multiple binary invariant points, ternary isopleths and four-phase ternary invariant reactions, Cu–Zn/Al–Cu examples, and phase-diagram experimental determination methods. MT252-P5 and its data pack now include a clearly hypothetical fixed-B:C isopleth dataset and a schematic ternary eutectic reaction. Existing six-lesson structure and exercise/example counts are preserved; exact-head generator validation remains pending.
- Extended MT254 learner-facing Lessons 2–6: Laue and rotating-crystal X-ray methods; tetragonal and hexagonal indexing relations; solvus and order–disorder/superlattice diffraction; stereographic projections and pole figures; distinct particle-size methods; SEM electron optics and field-ion microscopy; and TEM image-plane/back-focal-plane formation with diffraction-contrast interpretation. Existing lesson IDs, four-section structure, two worked examples and six solved exercises per lesson remain unchanged.
- Regenerated the MT254 learner JSON bundle and expanded the content regression to require the new syllabus topics in both authored sources and the learner-facing bundle. Exact-head generator consistency and CI are pending.
- MT253-P3 is now fully specified across the project brief and synthetic data pack.
- Extended MT253 Lessons 4–6 with original learner-facing explanations for zinc roasting/ISP, lead blast-furnace reduction and bullion refining, Pidgeon magnesium and MgCl₂ electrolysis, TiCl₄/Kroll halide metallurgy, cadmium cementation, and nickel carbonyl/electrolytic refining. Added the corresponding reaction relations to the existing formula sheets; course/lesson IDs, section count, example count and exercise count remain unchanged.
- Extended `metallurgy-source/scripts/test-semester-four-content.mjs` to assert that these syllabus-critical routes are present in the actual MT253 learner bundles and that the P3 instructor key remains separated from student data. Exact-head CI is not yet available for the latest API-created commits. The data pack includes a clearly separated instructor-only reference balance, Cu/Fe/S partition assumptions, stoichiometric fayalite flux, dry-air nitrogen and an overall mass-closure check.
- Aligned MT253 Lesson 4.3 and its formula sheet with the same fayalite reaction (`2FeO+SiO₂→Fe₂SiO₄`), replacing the inconsistent FeSiO₃ illustration. Regenerated the MT253 learner JSON bundle and independently compared the generated Lesson 4 section/formula fields with the authored Markdown; both matched exactly.
- Independent calculation reproduced the rounded results and closed the total mass balance to less than 0.01 kg rounding difference. The project remains a synthetic teaching model; mineral speciation, dust/recycle, minor elements and furnace kinetics are excluded.
- A backup branch preserves the pre-remediation PR head: `backup/mt253-p3-before-balance-20261227` at `9da958f56843ceda7f75634a28124a25354ae344`.
- Commits are on the existing draft PR branch. Exact-head documentation and content validation are pending.
- MT255 Lessons 2–6 now cover hyphenated thermal/mass-spectrometric methods, IR/UV–Vis selection rules, AAS background correction and LOD/LOQ, AFM/STM metrology, electron/scanning-probe comparison and multi-material reverse engineering. MT255-P6 and its five-case synthetic data pack cover metals, polymers, ceramics, composites and biomedical components.
- MT256 Lessons 1–6 now cover standard dynamic test inputs and second-order response, least-squares calibration, quantity meters, temperature scales/pyrometric indicators/strain-gauge types, acceleration/humidity, servomechanisms/manual/automatic control, P&ID fault isolation and MATLAB/LabVIEW assignments. P1, P3 and P6 now have matching synthetic calibration, totaliser and response/fault datasets.
- Regenerated MT252, MT255 and MT256 learner bundles after their source changes; all six course bundles were then parsed and compared with the authored source using the repository generator's parsing rules. All six retain 6 lessons, 4 teaching sections per lesson, 2 worked examples and 6 solved exercises per lesson; source/bundle equality passed in this manual parity check.
- Added course-specific regression assertions for MT251, MT252, MT254, MT255 and MT256 source/bundle/project coverage. The first latest-head run exposed duplicate MT255 test declarations; the redundant block was removed. The subsequent Metallurgy Regression run passed all 44 steps, including the new Semester 4 checks and browser acceptance.
- Backup branches preserve the pre-remediation checkpoints: `backup/mt255-before-remediation-20261227`, `backup/mt252-before-remediation-20261227`, `backup/mt256-before-remediation-20261227` and `backup/mt251-before-remediation-20261227`.
- No merge or production deployment is implied by this audit record.

- MT254 Lesson 4 now includes a fully worked upper-hemisphere stereographic projection for cubic directions [101] and [111], with the projection axis, azimuth convention and unit-circle coordinates stated explicitly. Results: [101] → (x/R,y/R)=(0.4142,0); [111] → (0.3660,0.3660). The worked example also retains the two-reflection texture-coefficient calculation and warns that it is only an illustrative normalisation, not a full orientation-distribution analysis.
- Regenerated the MT254 Lesson 4 learner-bundle example from the canonical source and added regression assertions for both direction vectors and the calculated coordinates. Exact-head generator parity and CI are pending.

## MT251 cold-solve audit synchronization — 27 December 2026

A post-remediation comparison of the authored MT251 exercise prompts against `docs/METALLURGY_SEMESTER_4_COLD_SOLVE_AUDIT.md` found four stale answer-sequence entries caused by replacing selected practice questions. Updated the cold-solve audit for the current Lesson 2 Stokes-drag calculation, Lesson 3 minimum-fluidisation gradient, Lesson 4 plane-wall heat rate/LMTD duty, and Lesson 5 Knudsen diffusivity. One stale value was materially wrong: Lesson 4 exercise 1 is 10.0 kW, not 100 kW. The refreshed values were independently recalculated from the stated data. No learner-facing content or generated bundle changed in this documentation-only correction. The cold-solve audit remains an author self-check, not independent academic certification.


- MT253 numerical-audit clarification: the Lesson 4 Hall–Héroult result `3017 g` is `3.017 kg`, which correctly rounds to `3.02 kg` at three significant figures. The earlier audit label “small discrepancy” was incorrect; no calculation correction is required.
- MT254 Lesson 4's solved practice now includes a stereographic-coordinate calculation for [101] and [111], using the same explicit projection convention as the worked example. The former texture-identification prompt remains supported by the lesson's worked texture-coefficient calculation and explanatory section. The course still has six solved exercises; no lesson/question count or IDs changed.

## Formula-sheet rendering and exact-head validation — 27 December 2026

- Found a generator defect in formula-expression normalization: it removed a leading or trailing backtick independently, even when the complete expression was not wrapped by a single pair. This left malformed inline-code delimiters in 31 of 251 generated formula entries across MT251–MT256.
- Corrected the generator to strip delimiters only when the entire expression begins and ends with the matching backtick pair. Regenerated the formula arrays for all six course bundles from their canonical authored lesson tranches.
- Changed the MT254 particle-size median formula wording to avoid a dangling delimiter in the source. Added a regression that checks balanced inline-code delimiters across every formula in all six generated bundles.
- Manual bundle validation: 251 formula entries; zero unbalanced expressions. All six bundles retain six lessons, four sections, two worked examples and six solved exercises per lesson. The MT254 stereographic projection worked example and practice coordinates are also guarded by source/bundle assertions.
- Exact PR head `6eca5b875cfe6b2af3f31114980ad4ca3dabb12b`: all 22 workflow runs are terminal — 20 successful, 2 skipped, 0 failed, 0 pending/in progress. Metallurgy Regression Tests and Metallurgy Content Regression Tests passed; all five non-production exports and repeat-build checks passed; isolated Cloudflare asset-tree assembly and Wrangler dry-run passed; site-wide route/theme/responsive/axe acceptance passed; open-source tooling validation passed.
- Backup branch `backup/mt254-formula-parser-passing-20261227` preserves this validated head. No production Worker was published. This validation does not replace independent academic review, cohort applicability confirmation or licensed/original visual-asset approval.


## MT253 stoichiometry remediation — 27 December 2026

- Expanded Lesson 6.4 with a repeatable calculation sequence: choose a dry/as-received basis, convert assay masses to kmol, balance reactions, identify limiting reactants, calculate theoretical reagent/product quantities, apply excess reagent and stage recovery at the correct boundary, and close total/component balances.
- Replaced the energy-intensity-only second worked example with a multi-component ZnS/FeS₂ roast. The worked solution calculates 14.6076 kmol (467.44 kg) theoretical O₂, 20% excess dry air, ZnO/Fe₂O₃ calcine, SO₂, residual O₂ and N₂, and a 100.00% unrounded total-mass closure. The example explicitly states the simplifying assumptions and identifies the displayed 0.01 kg difference as rounding.
- Replaced four qualitative/route-selection practice prompts with limiting-reactant, oxygen-demand and excess-air calculations while preserving the six-exercise contract.
- Regenerated the MT253 learner bundle from all six canonical lesson tranches using the existing generator parsing rules. The course retains six lessons, four sections per lesson, two worked examples and six exercises per lesson.
- Synchronized the MT253 L6 cold-solve answer row and extended the existing content regression to guard the calculation workflow, formulas, worked-example results and practice.
- This closes a specific absence of a multi-component stoichiometric worked example; it does not by itself establish that the full nine-hour syllabus allocation is academically complete. Independent subject review remains required.


### Six-course bundle parity check — 27 December 2026

- Reproduced the existing `build-semester-four-content.mjs` parsing and serialization rules against all six authored source tranches and compared the exact serialized output with each learner JSON bundle.
- All six course bundles match their authored sources byte-for-byte: 36 lessons, 144 theory sections, 72 worked examples and 216 solved exercises.
- Across the six bundles, all 257 formula entries have balanced inline-code delimiters.
- This is a deterministic source/bundle integrity check. It does not establish that the equations, explanations or solutions have been independently certified by a subject specialist.


### MT251 heat-transfer quantitative extension — 27 December 2026

- Extended Lesson 4 Worked Example 1 with a critical-radius calculation: `k_ins=0.080 W m⁻¹ K⁻¹`, `h=15 W m⁻² K⁻¹`, `r_c=5.33 mm`. The existing refractory radius is `200 mm`, so the stated convection-only model predicts that adding insulation reduces heat loss.
- Replaced the conceptual fifth practice item with an explicit finite-difference stability calculation: `α_t=5.0×10⁻⁶ m² s⁻¹`, `Δx=0.010 m`, `Δt=5.0 s`, giving `Fo=0.25`; the maximum stable step under `Fo≤1/2` is `10.0 s`.
- Regenerated the MT251 learner bundle from the six authored source tranches and added regression assertions for the critical-radius and finite-difference results. Updated the cold-solve audit.
- This improves two specific numerical outcomes without expanding the two-example/six-exercise lesson contract. A full transient temperature-field solution and heat-exchanger design remain open.


### MT251 counter-current extraction stage-count extension — 27 December 2026

- Added the Kremser relation for ideal counter-current extraction with linear equilibrium, constant carrier/solvent flow rates, dilute solute, negligible mutual solubility and no reaction.
- Replaced the diffusion-distance scaling worked example with a stage-count design example. For extraction factor `E=2.0` and a target raffinate ratio of 0.10, two ideal stages leave 14.29% and fail; three leave 6.67% and meet the target.
- Replaced one qualitative practice item with a minimum-stage calculation, added regression guards, and updated the cold-solve audit.
- The result is an ideal equilibrium-stage count, not a direct physical vessel count. Stage efficiency, non-linear equilibrium, changing flow rates and real-feed effects require additional design work.


### MT251 choked-nozzle mass-flow extension — 27 December 2026

- Extended the existing Lesson 3 convergent-nozzle practice beyond the critical throat state to a quantitative ideal choked mass-flow calculation. The exercise now supplies throat area and air specific gas constant, and uses the one-dimensional isentropic mass-flux relation.
- For air with γ=1.40, R=287 J kg⁻¹ K⁻¹, p₀=500 kPa, T₀=500 K, and throat area 2.00 cm², the calculated critical state remains p*=264.2 kPa, T*=416.7 K; ideal choked mass flow is 0.1808 kg s⁻¹.
- The result explicitly excludes discharge coefficient, boundary-layer loss and real-gas effects. It is a first design calculation, not a validated nozzle performance map.
- Updated the authored Lesson 3 source, generated MT251 bundle and content regression to assert both the relation and numerical result. The existing lesson/example/exercise counts are preserved.
- Backup branch backup/mt251-kremser-assertion-before-fix-20261227 preserves the pre-fix head. Exact-head CI for the test correction and nozzle extension is pending.


### MT251 transient heat-field and graphical extraction-stage construction — 27 December 2026

- Replaced the qualitative radiation worked example with a fully specified one-dimensional explicit finite-difference transient calculation for a finite refractory slab; retained radiation as a quantitative solved-practice item.
- The slab uses five nodes at 0.010 m spacing, an initially uniform 800 °C interior, a left surface held at 300 °C and an insulated right face. With α = 5.0×10⁻⁶ m² s⁻¹ and Δt = 5.0 s, Fo = 0.25; the simple explicit stability limit gives Δt_max = 10.0 s.
- Reported the full node-temperature field at 0, 5, 10, 15, 20 and 25 s, including the insulated-end ghost-node update. The calculation is explicitly limited to constant properties, one-dimensional conduction, no generation and a sudden prescribed surface temperature; it is not a convective-boundary or phase-change model.
- Extended the existing MT251 counter-current extraction example with the graphical McCabe–Thiele staircase. For m = 0.50, E = 2.0 and L/V = 0.25, the three-stage construction uses x₀ = 10.0, x₁ = 4.667, x₂ = 2.000 and x₃ = 0.667 kg m⁻³, with extract coordinates y₁ = 2.333, y₂ = 1.000, y₃ = 0.333 and fresh-solvent boundary y₄ = 0.000 kg m⁻³. The operating and equilibrium lines are stated and the tabulated coordinates permit the learner to plot the three horizontal/vertical steps.
- Added the explicit interior-node and insulated-boundary equations, the extraction operating-line relation, and regression checks for the numerical field and staircase. Lesson structure remains six lessons, four theory sections, two worked examples and six exercises.
- The authored-source/bundle parity check and exact-head regression must pass before this remediation is treated as validated. This remains author-side engineering verification; independent Metallurgical Engineering review is still required.

### MT251 tube-bank correlation selection and divergent-nozzle design — 27 December 2026

- Added Zukauskas heat-transfer correlation selection for inline and staggered tube banks in the stated 10³≤Re_D≤2×10⁵, 0.7≤Pr≤500 range. The five-row correction factor is applied explicitly (F=0.93 for both arrangements at the selected Reynolds number); the example calculates h_inline=87.8 W m⁻² K⁻¹ and h_staggered=93.6 W m⁻² K⁻¹.
- Kept tube-bank heat-transfer and pressure-drop models distinct. Added the Jakob gas-bank pressure-drop correlation with separate inline and staggered friction-factor relations, maximum-gap velocity, row count and the stated viscosity-ratio correction. The worked example obtains 15.7 Pa inline and 36.0 Pa staggered; the cited empirical treatment carries about ±25% scatter. The earlier supplied-coefficient shortcut is removed from the learner formula sheet.
- Extended the ideal choked-nozzle example to a convergent-divergent design. For A_e/A*=2.00, the supersonic root is M_e=2.197, with T_e=254.4 K, p_e=46.97 kPa and u_e=702.5 m s⁻¹; the choked mass flow remains 0.1808 kg s⁻¹. The example states the ideal expansion condition and excludes viscous, shock/separation and real-gas losses.
- Updated canonical source, learner bundle, regression assertions and cold-solve key. These are idealized teaching calculations, not measured plant data or validated equipment performance.
- Source/bundle parity and exact-head CI remain required before validation. Backup branch backup/mt251-correlation-cd-nozzle-before-20261227 preserves the pre-change head.


- MT256-P1 now includes a published-reference/synthetic-reading high-temperature Type K extension and an explicit standards-limitation exercise. NIST Monograph 175 supplies the reference emf/local Seebeck coefficient; ASTM E230/E230M-23a supplies initial wire tolerances. A passing initial-wire tolerance comparison is not evidence that an aged or installed probe remains within tolerance.


### MT251 L3 vacuum and tube-bank scope clarification — 27 December 2026

- Added an ideal constant-speed vacuum chamber sizing example with finite line conductance. For V = 2.0 m³, p₀/p₁ = 10, t = 300 s and C = 0.020 m³ s⁻¹, S_eff = 0.01535 m³ s⁻¹ and nominal S_p = 0.0660 m³ s⁻¹. The worked solution explicitly neglects gas load and assumes constant speed; it is not a pump-selection exercise for a real outgassing system.
- Replaced the provisional supplied-coefficient form with the Jakob gas-bank pressure-drop correlation. The lesson calculates maximum-gap velocity, Reynolds number, arrangement-specific f' for inline and staggered layouts, and row-count pressure drop; it distinguishes this empirical tube-bank factor from Darcy/Fanning pipe friction factors.
- The 12.0 kPa numerical worked example is Darcy–Weisbach straight-pipe pressure loss with a supplied Darcy friction factor. It must not be described as tube-bank pressure drop.
- Remaining MT251 work includes independent subject review of the Jakob correlation's assumptions and applicability, real vacuum gas-load/outgassing and diffusion/ion pump selection, participating-gas radiation and full heat-exchanger design.


## MT251 heat-exchanger preliminary design remediation — 28 December 2026

- Expanded Lesson 4.4 from a single LMTD relation to a preliminary shell-and-tube thermal/hydraulic workflow: independent hot/cold energy balances, counter-current terminal differences, the 1-shell-pass/2-tube-pass LMTD correction factor, outside-area sizing, tube-count rounding, tube-side Darcy–Weisbach screening and a bounded Kern shell-side estimate.
- Added a numerical design exercise. Hot/cold duties independently close at 62.7 kW; counter-current LMTD = 42.45 K; R = 1.20; P = 0.3571; F_T = 0.9262; required outside area = 3.19 m². Four-metre tubes at 19.05 mm OD require 14 tubes (3.35 m² installed area; seven parallel tubes per pass).
- Tube-side check: 0.442 m s⁻¹, Re = 9.24×10³, Darcy factor = 0.0323 and estimated pressure drop = 1.79 kPa using the stipulated ΣK = 2.0. No shell-side pressure drop is claimed: shell diameter, baffle cut/spacing, clearances and matching Kern friction-factor data are still required. Tube vibration, thermal expansion, material/fouling selection and code checks remain outside this preliminary exercise.
- Added explicit source references to NPTEL's shell-and-tube design example and multipass LMTD treatment, plus an open-access Kern-method design chapter. The simplified Kern relation is presented only within its stated Reynolds-number range and with leakage/bypass limitations.
- Rebuilt only MT251 L4 in the learner JSON bundle using the existing generator's parsing contract; the lesson retains four sections, 22 formula entries, two worked examples, six solved exercises and its checkpoint. Added regression assertions for formula coverage, duty closure, F_T, area/tube count, tube-side hydraulics and the incomplete-design boundary. The generator's `--check` and full exact-head CI remain pending.
- Backup branch `backup/mt251-before-heat-exchanger-design-20261228` preserves the pre-design head `474b3141893a4b1582ff288d495e2969b0cecda5`. No merge or production deployment.


## MT251 participating-gas radiation remediation — 28 December 2026

- Extended Lesson 4.3 from a grey-surface radiation statement to the weighted-sum-of-grey-gases (WSGG) approximation for participating `CO₂/H₂O` furnace gases. The lesson defines the clear-gas window, the sum-to-one weighting constraint, partial-pressure/path-length dependence, emissivity weights evaluated at gas temperature and absorptivity weights that also depend on irradiation-source temperature.
- Added the simplified net flux relation for a uniform gas slab exchanging with a black wall, `q''=ε_gσT_g⁴−α_gσT_w⁴`, and explicit limits: the teaching relation is not a full radiative-transfer/furnace solution and does not model soot/scattering, nonuniform fields, wall reflection or view-factor networks.
- Replaced the previous single grey-surface radiation practice item with a WSGG numerical exercise. The supplied illustrative (not literature-fitted) coefficients give `ε_g=0.3082`, `α_g=0.2862` for wall irradiation at 800 K, and `q''=29.6 kW m⁻²` to the black wall. The distinct absorptivity weights prevent the incorrect assumption `α_g=ε_g` when source and gas temperatures differ.
- Added links to the ANSYS CFX WSGG theory section and D.N. Trivic (2004), Eqs. (19) and (22), for separate emissivity and irradiation-temperature-dependent absorptivity weighting. No fabricated literature coefficients are presented as measured or fitted data.
- Regenerated MT251 L4 from the authored source using the existing parser. The lesson retains four theory sections, 25 formula entries, two worked examples, six solved exercises and its checkpoint. Replaced the obsolete grey-surface test assertion with WSGG formula/numerical/limitation assertions; synchronized the cold-solve answer key.
- The earlier MT251 regression failure on head `33a3972` was caused by an obsolete assertion that still demanded the removed `K_bank` shortcut after the Jakob correlations had replaced it. Backup `backup/mt251-jakob-stale-assertion-before-fix-20261228` preserves that pre-fix head; the assertion was corrected in commit `474b3141893a4b1582ff288d495e2969b0cecda5`.
- Backup `backup/mt251-before-wsgg-radiation-20261228` preserves the pre-WSGG head `cef80ad902d6bbc28fa93566119ea8e09d178193`. Exact-head generator checks and CI for the WSGG update remain pending; do not mark it validated until terminal checks pass. No merge or production deployment.


## MT251 extraction efficiency and ladle-teeming increment — 28 December 2026

- MT251 L5 now distinguishes ideal equilibrium stages from preliminary physical contactor count. For the existing extraction case, three ideal stages meet the 10% raffinate target; with a stipulated overall stage efficiency of 0.70, the screening estimate is five physical stages. The lesson explicitly warns that this is not a detailed tray/contactor design and requires equipment-specific efficiency and hydraulic checks.
- MT251 L6 now applies the Torricelli/orifice relation to ladle teeming and integrates the variable-head drain equation for a constant-area bath. With the supplied steel density, 50 mm nozzle and `C_d=0.80`, initial flow is 8.52×10⁻³ m³ s⁻¹ (59.7 kg s⁻¹), and the head falls from 1.50 m to 0.30 m in 233.5 s (3.89 min). The model is explicitly limited: no changing discharge coefficient, nozzle erosion/clogging, slag entrainment, vortexing or nonuniform geometry.
- Added an NPTEL orifice-flow reference. Regenerated MT251 L5 and L6 bundles; L5 has 14 formulas, L6 has 10, and both retain four theory sections, two worked examples, six exercises and a checkpoint. Regression and cold-solve keys updated.
- Backup `backup/mt251-before-ladle-and-stage-efficiency-20261228` preserves the pre-increment head `cf8850e49e37eaba3ddb31a38410c8230f1dc392`. Exact-head generator and CI remain pending.


## Secondary numerical verification — 28 December 2026

The following calculations were independently recomputed from the learner-facing inputs and equations in the current PR source. This is an arithmetic, dimensional and assumption-consistency pass; it is **not** independent Metallurgical Engineering subject-matter approval or certification of the teaching scope.

### MT251 — Transport Phenomena

- **L4 WSGG radiation:** using the stated illustrative coefficients and (p_gL=0.20\;\mathrm{bar\,m}), recomputation gives \(\varepsilon_g=0.3082449\), \(\alpha_g=0.2861551\) and \(q''=29.5956\;\mathrm{kW\,m^{-2}}\). The rounded learner values (0.3082, 0.2862 and 29.6 kW m⁻²) are consistent. The absorptivity weights are correctly evaluated at the stated 800 K irradiation-source temperature.
- **L4 shell-and-tube screen:** both stream duties independently give 62.7 kW; counter-current LMTD is 42.4509 K; the stated 1–2 correction equation gives \(F_T=0.926243\); outside area is 3.18923 m²; 14 tubes provide 3.35145 m². Seven parallel tubes per pass give 0.44216 m s⁻¹ and \(Re=9.239\times10^3\); the stated Blasius/Darcy calculation gives 1.78891 kPa. These match the learner key after rounding. The shell-side and mechanical-design exclusions remain material and are correctly disclosed.
- **L5 extraction:** for the stated Kremser factor \(E=2\), residual fractions are 1/7 after two ideal stages and 1/15 after three. Three ideal stages meet the 0.10 target; \(\lceil3/0.70\rceil=5\) is arithmetically correct as a preliminary physical-stage estimate only.
- **L6 ladle teeming:** the stated 50 mm nozzle and \(C_d=0.80\) give initial flow 8.5215×10⁻³ m³ s⁻¹ and mass flow 59.65 kg s⁻¹. The reported 233.5 s drain time is consistent with the stated constant-area model and its 1.20 m² ladle area. It remains a screening model, not a plant teeming schedule.

### MT253 — Extractive Metallurgy

- **P3 copper matte balance:** independently recomputed from 225 kg Fe oxidised and 285 kg S oxidised: FeO 289.4601 kg; stoichiometric SiO₂ 121.0375 kg; O₂ 348.8646 kg; N₂ 1,148.4102 kg; SO₂ 569.4045 kg. Unrounded input and output totals are 2,618.3123 kg and 2,618.3147 kg respectively, a 0.0024 kg difference from the rounded stream reporting. The stated closure is consistent within the declared <0.01 kg tolerance. The imposed 5% Cu-equivalent loss is a model assumption, not a predicted plant partition.
- **L5 copper electrorefining:** Faraday's law with 15.0 kA, 24.0 h, 95% current efficiency and Cu molar mass 63.546 g mol⁻¹ gives 405.440 kg cathode Cu. The stated anode inventories and slime recoveries (1.00 kg Ag, 0.500 kg Au; 0.950 kg Ag and 0.490 kg Au in slime) are arithmetically consistent. The remaining 84.6 kg Cu is correctly not assigned wholly to slime because the other stream inventories are unspecified.

### MT254 — Characterisation

- **L6 relativistic SAED example:** using the supplied relativistic wavelength 2.51 pm and 1.00 m camera length gives spacings 0.202419 nm and 0.143429 nm. Their ratio is 1.41129; the two BCC lattice-parameter estimates are 0.286264 nm and 0.286857 nm, with mean 0.28656 nm. The learner values are consistent within input rounding. The text correctly treats the indexing as a candidate requiring further reflections and corroboration.

### MT255 — Instrumental Methods

- **L2 GC–MS:** \((0.520-0.020)/0.250=2.00\;\mathrm{mg\,L^{-1}}\) in the diluted sample; applying the stated dilution factor gives 8.00 mg L⁻¹ in the original.
- **L2 TGA–MS:** the theoretical CO₂ loss from 20.00 mg CaCO₃ is 8.7941 mg; the observed mass-loss fraction is 43.0%; the apparent decomposition fraction is 97.793%. These round to 8.79 mg, 43.0% and 97.8%. The text correctly avoids treating m/z=44 intensity as an absolute gas-mass measurement without calibrated response.
- **L4 AAS standard addition:** the supplied four points give \(A=0.0800V_s+0.210\), x-intercept −2.625 mL and original digest concentration 2.625 mg L⁻¹ under the stated fixed-volume, linear-response assumptions.
- **L5 AFM:** the eight-point profile gives \(R_a=1.000\) nm and \(R_q=1.224745\) nm before correction. The step-height factor is 100/98=1.020408; corrected values are 1.0204 nm and 1.2497 nm, consistent with the rounded 1.020 nm and 1.250 nm.
- **L5 XPS:** cleaned and oxidised O/Al ratios are 0.363636 and 0.9375; the increase is 2.5781×. The conclusion is appropriately limited to oxygen enrichment and does not infer stoichiometric Al₂O₃ or an unsupported Fe 2p component.

### MT256 — Measurements and Control

- **L3 pyrometry:** the supplied Wien-approximation inputs give an actual temperature of approximately 1,431 K, consistent with the learner key.
- **L3 Type K thermocouple:** the local linearised deviation is −75.6/38.981 = −1.939 °C, giving approximately 998.1 °C. The lesson correctly requires the NIST inverse reference function and probe-specific certificate/tolerance checks before acceptance.

### Validation and remaining approval

- Exact PR head checked: `9ebef0ef333eab494db32bdf600dc7c66197ffed`.
- Its 29 associated pull-request workflow runs are terminal: 24 successful, 2 failed, 1 cancelled and 2 skipped. The two failures are earlier Agent PR evidence-gate attempts; the later evidence-gate run succeeded. Metallurgy regression, content regression, question-quality, Visual Guidelines Gate, Site Visual Quality Acceptance and Open-source tooling validation succeeded on this head.
- The numerical recomputations above do not close the separate subject-review gate. The provisional outcomes, official course-scope/reference mapping, worked-example quality metadata, practical MATLAB/LabVIEW execution, and original/licensed microscopy and scanning-probe assets still require the review evidence described in this audit.
- No merge, static-export publication or production Worker deployment is implied by this verification.


## MT252 Cu–Ni reference discovery — 28 December 2026

A reproducible open CALPHAD source has now been identified; the previous statement that no versioned Cu–Ni database had been found is superseded.

- **ORCHID Cu–Ni system record, release 2026.10:** https://data.orchid-project.org/systems/CU-NI.html
- **Candidate TDB:** `CuNi-92Mey-LB.tdb`, assessed by S. an Mey, “Thermodynamic re-evaluation of the Cu–Ni system,” *CALPHAD* 16 (1992), 255–260.
- **SHA-256:** `7e52adda858e302168ae26b5abfe17f4726ccbfaaff0880abcad5b38e3f559e1`.
- **Calculation provenance:** ORCHID reports binary phase diagrams calculated with pycalphad 0.11.2 from the SGTE binary collection (B. Hallstedt, *CALPHAD* 89 (2025), 102833; CC BY 4.0). ORCHID classifies these diagrams as **model** evidence, not experimental measurements. The phase registry lists LIQUID, FCC_A1, BCC_A2 and HCP_A3; the four published calculated diagrams report FCC_A1 and LIQUID as the stable phases over their stated ranges.
- **Experimental/teaching cross-check:** the University of Cambridge DoITPoMS interactive Cu–Ni diagram (https://www.doitpoms.ac.uk/miclib/phase_diagrams.php?id=11) provides a real-system phase-diagram reference. Iowa State University MAT E 2150 lecture notes also show the Cu–Ni liquidus/solidus and illustrative tie-line compositions for a 35 wt% Ni cooling path (https://faculty.sites.iastate.edu/tec/files/inline-files/L16%20-%20Phase%20Equilibria%202.pdf, pp. 65–69). Those lecture-note readings are approximate teaching values, not a substitute for a traceable experimental evaluation.

**What this closes:**

- The TDB is pinned in both the project data pack and the MT252-P6 brief, with the original assessment, ORCHID release, source URL, checksum and redistribution attribution.
- The exact file was fetched from the ORCHID repository tag `v2026.10`. Its SHA-256 was recomputed from the retrieved file and matched `7e52adda858e302168ae26b5abfe17f4726ccbfaaff0880abcad5b38e3f559e1`.
- The ORCHID repository's `data/NOTICE.md` and `data/LICENSES.md` identify the SGTE binary collection as CC BY 4.0 and state that its TDB files are redistributed unchanged.
- The MT252-P2 data pack now contains the two source-derived approximate 35 wt% Ni tie-line examples. Applying the lever rule to wt% compositions gives **mass fractions**: state c \(f_{\alpha,m}=0.2143\), state d \(f_{\alpha,m}=0.5789\). After converting each phase composition to mole fraction and converting phase mass to moles, the molar phase fractions are 0.2162/0.7838 and 0.5827/0.4173 respectively. Both mass-basis balances reconstruct 35.0 wt% Ni; bulk 20/35/40/60 wt% Ni convert to x_Ni = 0.2130/0.3683/0.4192/0.6189.

**What remains:** the actual pycalphad calculation has not been executed in this environment. The project must run it with the selected components/phases, pressure, temperature/composition grid and software version recorded; check phase-fraction and bulk-composition closure and sensitivity to phase selection; and compare the calculated diagram against the separately identified DoITPoMS/reference diagram. For MT252-P2, the 20/40/60 wt% Ni tie-line intersections still need to be digitised and archived with temperature, composition basis and graph-reading uncertainty. Do not describe the ORCHID calculated diagram as experimental data.

The dated sections below preserve the state of work at their respective checkpoints. Where their earlier “pending” statements conflict with the 28 December validation addenda, the latest addendum and exact-head evidence take precedence. The overall academic-release decision remains **not approved** until independent subject review and the remaining course-specific evidence gates are completed.
