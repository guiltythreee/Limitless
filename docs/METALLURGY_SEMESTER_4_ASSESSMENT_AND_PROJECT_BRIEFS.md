# Metallurgy Semester 4 — assessment bank and applied project briefs

**Status:** Internal draft for academic review; not a learner-facing question bank or approved laboratory manual.  
**Companions:** `METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md`, authored lesson tranches 1–6, and `METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md` (synthetic starter datasets keyed by project ID).  
**Scope:** Four additional cumulative checkpoint questions per course (to bring each course to ten) and six detailed applied project/laboratory briefs per course. Data are synthetic teaching data unless a project explicitly requires locally approved measurements.

## Assessment design and use

Where a project brief references a starter dataset, use the matching project ID in `METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md`. The pack labels all synthetic values and identifies the remaining reference-data/image gates.

Each course already has six lesson-end checkpoint prompts in the six lesson drafts. The four additional questions below complete the planned ten-question cumulative checkpoint set per course. They should be delivered through the existing Metallurgy assessment/question-quality architecture only after answer validation and academic review. This document does not create a parallel question bank.

The additional checkpoints are cumulative rather than isolated formula recall. They require a learner to select a model, state assumptions, calculate or interpret a result, and explain limitations. Model-answer sketches identify the expected reasoning; they are not a complete grading rubric.

For every project, use the stated synthetic data as a reproducible starting point. A physical laboratory version requires instructor approval, local equipment procedures, risk assessment, calibration and supervision. Never infer that the illustrative values are actual NITK laboratory results.

---

# MT251 — Transport Phenomena

## Additional cumulative checkpoints

### Checkpoint 7 — Select the flow model

A liquid flows through a pipe and then through a packed bed. Explain how you would select a friction-loss model for each section. Identify the dimensionless groups, characteristic dimensions and velocity conventions required.

**Model-answer sketch:** Calculate pipe Reynolds number using mean pipe velocity and diameter; determine laminar/turbulent regime and select a matching Darcy friction-factor relation. For the packed bed, use superficial velocity, particle diameter and void fraction in the Ergun model. Include fittings separately using loss coefficients. Do not use a pipe friction factor as a substitute for the packed-bed correlation.

### Checkpoint 8 — Build a heat-loss network

A furnace wall has refractory conduction, external convection and surface radiation. Draw the energy path and state when the resistances can be treated in series. Explain why radiation is nonlinear in temperature and how emissivity uncertainty affects the estimate.

**Model-answer sketch:** At steady state with a single one-dimensional heat path, conduction and convection can be represented as temperature-dependent resistances; radiation is a nonlinear boundary relation and may need iteration or an equivalent linearised coefficient. Use kelvin in the Stefan–Boltzmann relation. Include contact resistance and temperature-dependent conductivity if material data require them.

### Checkpoint 9 — Identify the rate-controlling mass-transfer step

A solid particle dissolves into a stirred liquid. The observed rate increases with stirring speed at low agitation but becomes nearly independent of stirring at high agitation. Explain a plausible resistance transition and propose measurements to test it.

**Model-answer sketch:** At low agitation, liquid-film mass transfer may dominate; stirring thins the boundary layer and raises the mass-transfer coefficient. At high agitation, surface reaction or diffusion within the solid may become controlling. Compare rates across particle sizes and temperatures, monitor bulk concentration, and check whether further agitation changes the rate.

### Checkpoint 10 — Critique a solidification model

A casting model assumes complete liquid mixing, no solid-state diffusion and local equilibrium at the interface. State the model, explain what it predicts, and identify two process conditions that could invalidate its assumptions.

**Model-answer sketch:** This is the Scheil limiting model. It estimates liquid/solid composition evolution and microsegregation under the stated assumptions. Incomplete liquid mixing, appreciable solid back-diffusion, non-equilibrium interface kinetics, changing partition coefficient or fluid-flow segregation can invalidate the approximation.

## Applied project and laboratory briefs

### MT251-P1 — Pipe-flow pressure-loss experiment

- **Aim:** Compare measured pressure loss with a Darcy–Weisbach prediction.
- **Synthetic dataset:** Water at approximately 20 °C; `ρ=998 kg m⁻³`, `μ=1.00×10⁻³ Pa s`; pipe internal diameter `D=12.0 mm`; straight length between pressure taps `L=2.00 m`; measured mean velocities `0.10, 0.25, 0.50, 1.00 m s⁻¹`. Treat the roughness as negligible for the first comparison.
- **Tasks:** Calculate Reynolds number for each run; classify the regime; predict pressure drop using the laminar relation or a justified turbulent friction factor; compare with supplied or instructor-measured pressure differences; identify entrance and fitting effects.
- **Deliverables:** Calculation sheet, pressure-drop versus velocity plot, regime table, uncertainty estimate and a short model-limitations note.
- **Assessment:** Correct units/model selection (25%), reproducible calculations (25%), data comparison (20%), uncertainty and error diagnosis (20%), clarity (10%).

### MT251-P2 — Packed-bed pressure drop

- **Aim:** Quantify how void fraction, particle size and superficial velocity affect packed-bed resistance.
- **Synthetic dataset:** `ρ=1.20 kg m⁻³`, `μ=1.80×10⁻⁵ Pa s`, bed length `1.50 m`, particle diameter `3.0 mm`, void fractions `0.35, 0.40, 0.45`, superficial velocities `0.10, 0.20, 0.30 m s⁻¹`.
- **Tasks:** Evaluate both Ergun terms; produce a pressure-gradient table; identify when the inertial term dominates; test sensitivity to particle size and void fraction; explain why superficial velocity is used.
- **Deliverables:** Spreadsheet or script, sensitivity plot, operating recommendation and assumptions register.
- **Assessment:** Correct Ergun implementation (30%), sensitivity analysis (20%), physical interpretation (20%), reproducibility (20%), communication (10%).

### MT251-P3 — Furnace refractory heat-loss audit

- **Aim:** Estimate heat loss through a multilayer furnace wall.
- **Synthetic dataset:** Hot-face temperature `900 °C`; ambient air `30 °C`; refractory layer 1: `k=1.6 W m⁻¹ K⁻¹`, thickness `0.12 m`; insulation layer: `k=0.12 W m⁻¹ K⁻¹`, thickness `0.08 m`; external convection coefficient `h=12 W m⁻² K⁻¹`; wall area `8.0 m²`. Treat the values as constant for a first estimate.
- **Tasks:** Build a series resistance model; calculate heat rate and interface temperatures; add a radiation boundary estimate if emissivity and view conditions are supplied; assess the effect of changing insulation thickness.
- **Deliverables:** Resistance network, calculation, temperature profile, sensitivity plot and design note.
- **Assessment:** Model construction (25%), numerical solution (25%), radiation/assumption handling (20%), sensitivity and recommendation (20%), presentation (10%).

### MT251-P4 — Casting cooling-curve analysis

- **Aim:** Interpret a cooling curve and distinguish sensible cooling from latent-heat release.
- **Synthetic dataset:** Steel casting mass `2.0 kg`; initial temperature `1550 °C`; effective liquid heat capacity `800 J kg⁻¹ K⁻¹`; solid heat capacity `700 J kg⁻¹ K⁻¹`; latent heat `270 kJ kg⁻¹`; supplied time-temperature observations at 10 s intervals around a solidification arrest.
- **Tasks:** Calculate sensible and latent heat terms; identify the arrest interval; estimate an average cooling rate outside the arrest; explain why a single constant heat capacity is inadequate.
- **Deliverables:** Annotated cooling curve, energy balance, uncertainty statement and a model critique.
- **Assessment:** Correct energy terms (25%), curve interpretation (25%), quantitative work (20%), limitations (20%), communication (10%).

### MT251-P5 — Diffusion-profile fitting

- **Aim:** Estimate an effective diffusion coefficient from a supplied concentration profile.
- **Synthetic dataset:** One-dimensional carbon profile in a steel coupon after a `1.0 h` hold; depth points `0, 0.2, 0.4, 0.6, 0.8, 1.0 mm`; concentrations supplied by the instructor or generated from a stated error-function solution with `D=1.0×10⁻¹¹ m² s⁻¹`.
- **Tasks:** Plot concentration against depth; identify the boundary and initial conditions; fit the stated diffusion model; estimate D and uncertainty; compare the fitted diffusion length with `√(Dt)`.
- **Deliverables:** Fit script/notebook, residual plot, fitted D, units and discussion of temperature/phase dependence.
- **Assessment:** Boundary-condition reasoning (20%), fit and residuals (30%), uncertainty (20%), physical interpretation (20%), reproducibility (10%).

### MT251-P6 — Coupled solidification and segregation model

- **Aim:** Build and critique a first-order heat/solute model for a casting.
- **Synthetic dataset:** Initial solute `C₀=1.0 wt%`; partition coefficient `k_p=0.30`; solid fractions `0.1` to `0.9`; casting length scale `2 mm`; illustrative thermal diffusivity `5×10⁻⁶ m² s⁻¹` and solute diffusivity `1×10⁻⁹ m² s⁻¹`.
- **Tasks:** Calculate Scheil liquid composition versus solid fraction; compare thermal and solute diffusion time scales; identify the assumptions of complete liquid mixing and no solid back-diffusion; propose one measurement to validate each model output.
- **Deliverables:** Reproducible model, composition plot, time-scale comparison and limitations report.
- **Assessment:** Correct equations and units (25%), implementation (20%), assumption critique (25%), validation plan (20%), communication (10%).

---

# MT252 — Phase Diagrams

## Additional cumulative checkpoints

### Checkpoint 7 — Distinguish phases from microconstituents

A hypoeutectic alloy contains primary α and a eutectic microconstituent. Explain why the eutectic microconstituent is not a single phase and how its mass fraction is obtained from the liquid fraction immediately above the eutectic temperature.

**Model-answer sketch:** The eutectic microconstituent contains α and β phases. Just above the eutectic temperature, use the tie line in the α+L field; the liquid fraction is the fraction that transforms to the eutectic microconstituent if the reaction completes. The final α and β phase fractions require a separate phase balance.

### Checkpoint 8 — Predict non-equilibrium departures

A cast alloy shows coring and a metastable phase not expected in a slow-equilibrium path. Explain the roles of diffusion, cooling rate and phase-diagram assumptions.

**Model-answer sketch:** The equilibrium diagram assumes sufficient time for diffusion. A moving interface can trap solute when solid diffusion is too slow, producing coring. Rapid cooling may suppress equilibrium transformations and retain metastable phases. Kinetics and transformation diagrams are needed to describe the time dependence.

### Checkpoint 9 — Read a ternary section

Explain the difference between an isothermal section, a vertical section and a liquidus projection. State which is most directly useful for phase fractions at a fixed temperature in a three-phase field.

**Model-answer sketch:** An isothermal section fixes temperature; a vertical section follows a selected composition path as temperature varies; a liquidus projection maps primary solidification fields and liquidus features. Phase fractions at a fixed temperature are obtained from phase compositions and a tie triangle in an isothermal section.

### Checkpoint 10 — Validate a calculated phase diagram

A CALPHAD calculation predicts a phase boundary that differs from an experimental thermal-analysis result. List a structured set of checks before deciding which result to trust.

**Model-answer sketch:** Verify composition basis, units, pressure, database and phase selection; inspect experimental calibration, sample composition, thermal lag and heating/cooling rate; check whether the calculation is equilibrium or metastable; compare microscopy/diffraction evidence; record uncertainty and database limits. Neither result should be accepted without reconciliation.

## Applied project and laboratory briefs

### MT252-P1 — Construct a binary diagram from thermal data

- **Aim:** Infer liquidus/solidus or invariant features from supplied thermal-analysis data.
- **Synthetic dataset:** Five alloy compositions across a binary system, each with heating/cooling curves, replicate transition temperatures and stated instrument uncertainty.
- **Tasks:** Identify thermal arrests; plot transition temperatures against composition; construct a provisional diagram; distinguish liquidus, solidus and invariant temperatures; quantify uncertainty.
- **Deliverables:** Phase diagram, raw-data plot, transition table, assumptions and comparison with a reference diagram.
- **Assessment:** Data interpretation (25%), diagram construction (25%), uncertainty (20%), phase-rule consistency (20%), presentation (10%).

### MT252-P2 — Cu–Ni isomorphous solidification

- **Aim:** Predict phase compositions and phase amounts along an equilibrium cooling path in the higher-temperature isomorphous solidification range of a real binary system. The project should not imply complete solid solubility at all temperatures; the pinned an Mey (1992) assessment predicts a separate low-temperature FCC miscibility gap.
- **Primary experimental sources:** Use Ananthasivan et al. (2009, DOI 10.1016/j.jallcom.2007.12.075; reported ±2 K temperature uncertainty) and the experimental points in Turchanin et al. (2007, DOI 10.1007/s11106-007-0073-x). Obtain the full numeric table/figure before extracting 20/40/60 wt% Ni boundaries. The Iowa State 35 wt% Ni example is only a worked schematic; DoITPoMS is only a teaching illustration and is explicitly not a primary scientific source.
- **Tasks:** Digitise liquidus/solidus intersections for bulk compositions 20, 40 and 60 wt% Ni at selected temperatures; report graph-reading uncertainty and the composition basis. Draw tie lines; calculate α and liquid compositions and mass fractions; convert compositions to mole fraction before comparison with CALPHAD; construct a cooling-path table; explain coring and homogenisation.
- **Deliverables:** Annotated experimental phase-boundary figure/table, extraction table with source, temperature, composition basis and uncertainty, lever-rule calculations and microstructure prediction. Include the separately labelled ORCHID model values only as a model cross-check, not as experimental reference data.
- **Assessment:** Tie-line interpretation (25%), calculations (25%), microstructure reasoning (25%), source/basis/uncertainty limitations (15%), clarity (10%).

### MT252-P3 — Al–Si casting microstructure

- **Aim:** Compare hypoeutectic, near-eutectic and hypereutectic solidification.
- **Synthetic dataset:** Alloy compositions `8, 12.6, 18 wt% Si`; use the selected course reference diagram and illustrative primary/eutectic micrographs.
- **Tasks:** Identify primary phase; estimate primary/eutectic fractions; distinguish phase fractions from microconstituent fractions; explain how cooling and modification alter morphology.
- **Deliverables:** Annotated micrographs, lever-rule table and short casting interpretation.
- **Assessment:** Phase identification (20%), quantitative work (25%), microstructure interpretation (25%), source use (15%), communication (15%).

### MT252-P4 — Fe–Fe₃C steel constitution

- **Aim:** Use the metastable Fe–Fe₃C diagram to predict slow-cooled steel microconstituents.
- **Synthetic dataset:** Steels at `0.20, 0.40, 0.76, 1.00 wt% C`; use course reference values for eutectoid composition and phase endpoints.
- **Tasks:** Classify hypo-/eutectoid/hypereutectoid compositions; estimate proeutectoid and pearlite fractions; state the diagram's metastable status; compare with supplied micrographs.
- **Deliverables:** Calculation sheet, annotated diagram and microstructure report.
- **Assessment:** Correct classification (20%), lever-rule work (25%), diagram interpretation (20%), micrograph correlation (20%), limitations (15%).

### MT252-P5 — Ternary sections, isopleths and invariant reactions

- **Aim:** Interpret ternary isothermal sections, construct a vertical isopleth and recognise ternary invariant reactions.
- **Synthetic dataset:** Three-phase tie-triangle vertices and bulk compositions on a consistent mole-fraction basis, plus a hypothetical fixed-B:C isopleth with synthetic thermal-arrest observations and an explicitly illustrative ternary eutectic reaction.
- **Tasks:** Plot the tie triangle and solve phase fractions; plot the isopleth from its composition path and transition observations; distinguish isothermal section, vertical section/isopleth and liquidus projection; apply the fixed-pressure ternary phase rule; interpret `L → α+β+γ` as a four-phase invariant reaction.
- **Deliverables:** Ternary composition plot, isopleth, phase-fraction calculation, invariant-reaction annotation and a provenance/limitations note.
- **Assessment:** Composition geometry (15%), phase-balance solution (25%), isopleth construction (20%), phase-rule/reaction interpretation (20%), limitations and reproducibility (20%).

### MT252-P6 — Compare experimental/reference and CALPHAD equilibrium

- **Aim:** Compare the real Cu–Ni reference diagram with a reproducible CALPHAD calculation and distinguish experimental evidence from model output.
- **Database:** `CuNi-92Mey-LB.tdb`, pinned to ORCHID's `v2026.10` source tag and SHA-256 `7e52adda858e302168ae26b5abfe17f4726ccbfaaff0880abcad5b38e3f559e1`; original assessment S. an Mey (1992). The corresponding published ORCHID-Diagrams `v2026.10.1` JSON records pycalphad 0.11.2 and is documented in the project data pack.
- **Experimental benchmark:** Ananthasivan et al. (2009) and the experimental points in Turchanin et al. (2007). DoITPoMS and the Iowa State lecture schematic are teaching resources only. ORCHID temperatures are model predictions, not experimental data.
- **Reproduction protocol:** The pinned ORCHID `v2026.10` generator uses pycalphad `BinaryStrategy`, all parsed TDB phases, `x_Ni = (0, 1, 0.02)`, `T = (300, 2500, 10 K)`, `P = 101325 Pa` and `N = 1`; its companion stable-phase grid uses `x_step = 0.01` and `T_step = 10 K`. The upstream scripts rely on pycalphad default solver settings.
- **Tasks:** Verify the TDB checksum; independently execute the pinned protocol with pycalphad 0.11.2; record exact package versions and any deviations; plot predicted phase fields; compare boundaries with the extracted Ananthasivan/Turchanin experimental data; check phase-fraction and bulk-composition closure; report sensitivity to phase selection and database assumptions; compare the low-temperature FCC miscibility-gap critical point between the pinned an Mey TDB and the Turchanin (2007) assessment, labelling both as model predictions. The precomputed ORCHID JSON may be used to cross-check results, but must not be described as the student's independent calculation.
- **Deliverables:** Reproducible script/environment record, TDB provenance/checksum, calculated phase diagram, comparison table, closure checks and model/reference limitations.
- **Assessment:** Reproducibility (20%), correct setup (25%), comparison (25%), limitations (20%), communication (10%).

---

# MT253 — Principles of Extractive Metallurgy

## Additional cumulative checkpoints

### Checkpoint 7 — Close an extraction mass balance

An ore contains valuable metal, gangue and moisture. Explain how you would track metal through beneficiation, smelting and refining, and how you would identify an unaccounted loss.

**Model-answer sketch:** Define a consistent dry or wet basis; quantify metal in feed and each product/residue; use stage recoveries and product grades; include dust, slag, tailings and recycle; calculate balance closure and investigate sampling, moisture and assay uncertainty if it does not close.

### Checkpoint 8 — Compare pyrometallurgical and hydrometallurgical routes

A low-grade complex ore can be treated by either a high-temperature route or leaching. Identify the data needed to compare the routes fairly.

**Model-answer sketch:** Mineralogy, grade, liberation, impurity deportment, recovery, reagent/fuel/electricity demand, water, emissions, residue stability, product specification, capital/operating costs and by-product credits. Use the same system boundary and include waste/off-gas treatment.

### Checkpoint 9 — Interpret electrochemical recovery

Explain how current, time, electron stoichiometry and current efficiency determine electrowinning mass. State why Faraday's law does not by itself determine energy consumption.

**Model-answer sketch:** Use `m=ηMIt/(zF)`; charge is `It`, electron number is set by ionic charge, and efficiency accounts for side reactions/current losses. Energy also needs cell voltage and electrical losses, so `E=VIt` or a time-integrated voltage/current calculation is required.

### Checkpoint 10 — Diagnose low overall recovery

A leach circuit has high extraction but low final metal recovery. Identify likely loss points and measurements that would isolate the problem.

**Model-answer sketch:** Check solid/liquid separation, entrained solution, purification precipitates, solvent-extraction raffinate, electrowinning electrolyte, cathode quality and residue assays. Close metal balances around each stage and check sampling/assay uncertainty.

## Applied project and laboratory briefs

### MT253-P1 — Beneficiation flowsheet and recovery balance

- **Aim:** Compare a simple concentration route using grade and recovery.
- **Synthetic dataset:** Feed `1000 kg` at `2.0 wt%` Cu; concentrate `100 kg` at `15 wt%` Cu; tailings `900 kg` with assay to be solved by balance.
- **Tasks:** Calculate metal in feed/concentrate/tailings; calculate recovery, tailings grade and concentration ratio; discuss liberation and separation limits.
- **Deliverables:** Flowsheet, mass balance, recovery table and process interpretation.
- **Assessment:** Balance closure (30%), recovery metrics (25%), flowsheet reasoning (20%), limitations (15%), presentation (10%).

### MT253-P2 — Aluminium extraction material and current balance

- **Aim:** Connect bauxite alumina recovery to electrolytic metal production.
- **Synthetic dataset:** Bauxite `1000 kg`, available alumina `50 wt%`, Bayer recovery `90%`; Hall–Héroult cell current `10 kA`, operating time `1 h`, current efficiency `90%`.
- **Tasks:** Calculate alumina product and theoretical Al content; estimate electrolysis Al mass by Faraday's law; identify anode consumption and major gas/residue streams.
- **Deliverables:** Two-stage material balance, current-efficiency calculation and process diagram.
- **Assessment:** Stoichiometry (25%), Faraday calculation (25%), flowsheet and streams (25%), assumptions (15%), clarity (10%).

### MT253-P3 — Copper matte smelting and converting balance

- **Aim:** Track copper, iron and sulfur through a simplified matte process.
- **Synthetic dataset:** Concentrate feed `1000 kg` with `25 wt%` Cu, `25 wt%` Fe, `30 wt%` S and `20 wt%` inert gangue. Use the complete, explicit partition and dry-air/flux assumptions in `METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md` under MT253-P3; no instructor-supplied partition is required.
- **Tasks:** Establish the Cu/Fe/S/gangue inventory; calculate Cu retained in matte and lost to slag; oxidise the specified Fe to FeO and S to SO₂; calculate the stoichiometric silica flux needed to convert FeO to fayalite (`Fe₂SiO₄`); calculate dry-air oxygen and nitrogen streams; close Cu, Fe, S, O and overall mass balances; state why the idealised partition is not an industrial furnace model.
- **Deliverables:** Element balance, reaction stoichiometry, slag/off-gas streams and limitations.
- **Assessment:** Feed inventory (20%), reaction balance (25%), stream accounting (25%), emissions discussion (20%), presentation (10%).

### MT253-P4 — Copper hydrometallurgical route

- **Aim:** Build a leach–purify–electrowin balance.
- **Synthetic dataset:** Ore `1000 kg` at `2 wt%` Cu; leach extraction `85%`; solution volume `10 m³`; downstream recovery `95%`; instructor-supplied impurity concentration.
- **Tasks:** Calculate copper leached and solution concentration; estimate final cathode copper; identify purification stage and impurity rejection; close copper balance.
- **Deliverables:** Block flowsheet, concentration/recovery calculations and residue/effluent register.
- **Assessment:** Leach balance (25%), downstream recovery (20%), purification logic (20%), environmental streams (20%), reproducibility (15%).

### MT253-P5 — Zinc route comparison

- **Aim:** Compare a roast–leach–electrowin route with a roast–reduction route at a conceptual level.
- **Synthetic dataset:** `1000 kg` feed at `90 wt%` ZnS; roasting conversion `95%`; alternative route recovery and energy data supplied as a separate instructor table.
- **Tasks:** Calculate theoretical ZnO and SO₂; apply conversion; compare metal recovery, reagent/energy demand and gas treatment for the two routes.
- **Deliverables:** Reaction balance, route-comparison matrix and recommendation with assumptions.
- **Assessment:** Stoichiometry (25%), comparison fairness (25%), recovery analysis (20%), emissions/reagent discussion (20%), clarity (10%).

### MT253-P6 — Nickel route and sustainability screening

- **Aim:** Select a plausible route for a specified nickel resource.
- **Synthetic dataset:** Two hypothetical feeds: sulfide concentrate and laterite ore, with supplied Ni/Fe/Mg/S/moisture assays; energy, acid, water and recovery factors supplied in a teaching table.
- **Tasks:** Compare beneficiation and extraction options; estimate overall Ni recovery; calculate energy and reagent intensity; identify residue and off-gas risks; state what pilot data are missing.
- **Deliverables:** Route decision matrix, mass balance, sustainability indicators and uncertainty register.
- **Assessment:** Mineralogy-led route choice (20%), balance (20%), indicators (25%), environmental analysis (20%), evidence quality (15%).

---

# MT254 — X-ray Diffraction & Electron Microscopy

## Additional cumulative checkpoints

### Checkpoint 7 — Distinguish peak broadening mechanisms

An XRD peak is broad. Explain how crystallite size, microstrain and instrument resolution contribute, and why a Scherrer estimate may overstate or understate the actual grain size.

**Model-answer sketch:** Observed breadth is a convolution of instrumental and specimen effects. Size and microstrain both broaden peaks. Scherrer attributes corrected breadth to finite coherent domain size; if strain remains, the size is underestimated. A coherent domain can be smaller than a grain or particle.

### Checkpoint 8 — Separate SEM contrast mechanisms

A BSE image shows bright and dark regions, while an SE image shows strong edge contrast. Explain the likely origins and list one alternative cause of contrast in each image.

**Model-answer sketch:** BSE yield often increases with mean atomic number, giving compositional contrast; crystallographic channeling and topography can also affect it. SE signal is near-surface and sensitive to topography/edges; charging and detector geometry can change apparent contrast.

### Checkpoint 9 — Choose XRD, SEM or TEM

A sample may contain a bulk crystalline phase, micrometre-scale inclusions and nanoscale precipitates. Select methods and explain their sampling limits.

**Model-answer sketch:** XRD for bulk-averaged crystalline phases; SEM/EDS or EPMA for inclusion morphology and local composition; TEM/SAED for nanoscale precipitates and local diffraction. Use representative sampling and avoid treating a tiny TEM field as bulk evidence.

### Checkpoint 10 — Validate a TEM diffraction assignment

A measured diffraction spot radius gives a d-spacing inconsistent with the expected phase. List the calibration and specimen-related checks you would perform before rejecting the phase assignment.

**Model-answer sketch:** Check camera constant, accelerating voltage, camera length, pattern centre, lens/diffraction calibration, specimen tilt, selected-area aperture and indexing. Consider double diffraction, multiple grains, bending, strain and phase overlap; compare several spots/rings and a standard.

## Applied project and laboratory briefs

### MT254-P1 — Index an unknown powder XRD pattern

- **Aim:** Identify a candidate crystal structure from measured peak positions.
- **Synthetic dataset:** Cu Kα wavelength `1.5406 Å`; a set of 8–12 peak positions with uncertainties and candidate BCC/FCC reference patterns.
- **Tasks:** Convert 2θ to θ; calculate d-spacings; test hkl sequences and systematic absences; estimate lattice parameter from several peaks; compare with candidate references.
- **Deliverables:** Indexing table, lattice parameter with uncertainty and candidate-selection argument.
- **Assessment:** Bragg calculations (25%), indexing (30%), consistency check (20%), uncertainty (15%), clarity (10%).

### MT254-P2 — Lattice parameter and peak-position uncertainty

- **Aim:** Quantify uncertainty in a cubic lattice parameter.
- **Synthetic dataset:** Four indexed peaks with 2θ values, wavelength and instrument-position uncertainty.
- **Tasks:** Calculate d and a for each peak; compare estimates; calculate mean/spread; discuss zero shift and specimen displacement; report a defensible lattice parameter.
- **Deliverables:** Calculation table, uncertainty statement and instrument-correction discussion.
- **Assessment:** Correct geometry (25%), multi-peak analysis (25%), uncertainty (25%), interpretation (15%), reproducibility (10%).

### MT254-P3 — Multiphase XRD identification

- **Aim:** Identify crystalline phases in a synthetic multiphase alloy pattern.
- **Synthetic dataset:** Composite pattern generated from two or three reference phases with selected overlapping peaks and background.
- **Tasks:** Identify multiple reflections per candidate; discuss overlap and preferred orientation; distinguish qualitative phase presence from quantitative phase fraction; propose a refinement approach.
- **Deliverables:** Annotated pattern, candidate table and limitations report.
- **Assessment:** Evidence-based identification (30%), overlap handling (20%), method choice (20%), limitations (20%), presentation (10%).

### MT254-P4 — Peak broadening and coherent domain size

- **Aim:** Estimate coherent domain size using corrected peak breadth.
- **Synthetic dataset:** Three peaks with measured FWHM, instrumental standard FWHM, wavelength and 2θ positions.
- **Tasks:** Apply a stated instrumental-broadening correction model; calculate Scherrer size for each peak; compare values; discuss strain and shape-factor assumptions.
- **Deliverables:** Broadening worksheet, size estimates and a statement distinguishing domain size from grain/particle size.
- **Assessment:** Correction method (25%), calculations (25%), interpretation (25%), assumptions (15%), clarity (10%).

### MT254-P5 — SEM image and microanalysis interpretation

- **Aim:** Relate SE/BSE contrast to microstructure and elemental composition.
- **Synthetic dataset:** Instructor-provided SE/BSE images and EDS spectra from a polished alloy with two phases.
- **Tasks:** Identify morphology; compare contrast; assign elemental peaks; note peak overlap and quantification limits; recommend EPMA/WDS if necessary.
- **Deliverables:** Annotated images, spectrum interpretation and detector/method selection note.
- **Assessment:** Image interpretation (25%), elemental reasoning (25%), method limitations (20%), evidence and labels (20%), presentation (10%).

### MT254-P6 — TEM precipitate and diffraction study

- **Aim:** Characterise nanoscale precipitates using TEM imaging and local diffraction.
- **Synthetic dataset:** Supplied bright-/dark-field images and calibrated SAED pattern, plus specimen preparation notes.
- **Tasks:** Identify image contrast; calculate selected d-spacings; propose an indexing; assess specimen thickness/preparation artefacts; compare the local result with bulk XRD evidence.
- **Deliverables:** Annotated micrographs, diffraction table and a sampling/limitations report.
- **Assessment:** Imaging interpretation (20%), diffraction calculations (25%), preparation critique (20%), cross-method synthesis (20%), clarity (15%).

---

# MT255 — Instrumental Methods of Analysis

## Additional cumulative checkpoints

### Checkpoint 7 — Distinguish thermal-analysis signals

A polymer shows a mass-loss event, an endothermic peak and a change in storage modulus during heating. Identify the appropriate methods and explain why one signal cannot replace the others.

**Model-answer sketch:** TGA measures mass change; DSC measures heat flow; DMTA measures mechanical response such as storage modulus and damping. The events can be related but measure different physical properties. Heating rate, atmosphere and sample history affect interpretation.

### Checkpoint 8 — Investigate a UV–Vis calibration failure

A calibration curve is linear for standards but a real sample gives a biased result. Identify likely matrix and sample-preparation causes and propose checks.

**Model-answer sketch:** Turbidity/scattering, pH/speciation changes, solvent mismatch, interfering absorbers, dirty cuvette, blank mismatch, dilution error and incomplete dissolution are plausible. Use matrix-matched standards, standard additions, spike recovery, blanks, filtration where appropriate and replicate preparation.

### Checkpoint 9 — Interpret a surface/bulk discrepancy

AAS reports a bulk alloy composition while XPS reports a different surface atomic fraction. Explain why the results can both be valid.

**Model-answer sketch:** AAS measures a dissolved bulk aliquot; XPS samples only a shallow surface region and is sensitive to oxide, segregation and contamination. The composition basis also differs (mass concentration versus surface atomic fraction). Compare after accounting for depth, units and sample preparation.

### Checkpoint 10 — Construct an uncertainty budget

A concentration result depends on calibration, dilution, repeatability and digestion recovery. Explain how to combine uncertainty contributions and identify which contribution should be improved first.

**Model-answer sketch:** Express contributions as standard uncertainties on the same output basis, account for sensitivity coefficients and correlations, combine independent terms by root-sum-square, and identify the largest contribution. Improve the dominant source rather than reporting more digits.

## Applied project and laboratory briefs

### MT255-P1 — Identify a thermal event using TGA/DSC

- **Aim:** Distinguish mass-loss and heat-flow events in a material.
- **Synthetic dataset:** TGA mass fraction and DSC heat-flow traces over a programmed temperature interval, with sample mass and heating rate.
- **Tasks:** Identify mass-loss intervals; integrate a supplied DSC baseline-corrected peak; compare atmosphere effects if a second trace is supplied; discuss overlapping reactions.
- **Deliverables:** Annotated traces, mass-loss table, enthalpy estimate and interpretation.
- **Assessment:** Signal interpretation (25%), calculations (25%), experimental limitations (20%), evidence (20%), presentation (10%).

### MT255-P2 — UV–Vis concentration calibration

- **Aim:** Determine concentration from a calibration and account for dilution.
- **Synthetic dataset:** Five standards, blank, replicate absorbances and one unknown sample with stated dilution factor.
- **Tasks:** Fit calibration; inspect residuals; estimate unknown concentration; apply dilution; calculate repeatability and identify out-of-range measurements.
- **Deliverables:** Calibration plot, fit equation, concentration result and uncertainty note.
- **Assessment:** Calibration quality (25%), concentration calculation (25%), residual analysis (20%), uncertainty (20%), clarity (10%).

### MT255-P3 — FTIR functional-group interpretation

- **Aim:** Interpret an IR spectrum without relying on a single peak.
- **Synthetic dataset:** One unknown FTIR spectrum and reference spectra for candidate polymer/organic materials.
- **Tasks:** Identify diagnostic bands; compare the fingerprint region; discuss sample contact/thickness/moisture; select a candidate and state confidence.
- **Deliverables:** Annotated spectrum, band table and candidate rationale.
- **Assessment:** Peak assignment (25%), whole-spectrum reasoning (25%), sample effects (20%), confidence/limitations (20%), presentation (10%).

### MT255-P4 — AAS elemental concentration and recovery

- **Aim:** Determine an element concentration in a prepared alloy digest.
- **Synthetic dataset:** Calibration standards, blank, replicate unknown absorbance, sample mass, digest volume, aliquot dilution and spike-recovery data.
- **Tasks:** Fit calibration; determine measured concentration; undo dilution; calculate mg kg⁻¹; calculate spike recovery; discuss matrix effects.
- **Deliverables:** Calibration, concentration calculation, recovery result and uncertainty budget.
- **Assessment:** Calibration (20%), dilution/mass basis (25%), recovery analysis (20%), matrix reasoning (20%), reproducibility (15%).

### MT255-P5 — Surface chemistry and topography comparison

- **Aim:** Compare a cleaned and oxidised metal surface.
- **Synthetic dataset:** Supplied XPS survey/high-resolution spectra and AFM topography maps for two surface conditions.
- **Tasks:** Identify surface elements and chemical-state candidates; apply sensitivity-factor normalisation; compare roughness statistics; discuss contamination and sputtering artefacts.
- **Deliverables:** XPS assignment table, AFM roughness comparison and surface-history report.
- **Assessment:** Surface interpretation (25%), quantitative analysis (20%), artefact reasoning (25%), cross-method synthesis (20%), clarity (10%).

### MT255-P6 — Multi-material reverse-engineering investigation

- **Aim:** Demonstrate analytical method selection and evidence integration across metals, polymers, ceramics, composites and biomedical materials.
- **Synthetic case set:** Five product briefs are supplied in the project data pack: (1) an unknown metallic component, (2) a polymer housing/coating, (3) an oxide ceramic component, (4) a fibre-reinforced composite and (5) a Ti-alloy biomedical component. The supplied cues are synthetic teaching evidence, not certified reference data or real product measurements.
- **Tasks:** For each case, define the measurand and select a defensible combination of methods. Consider AAS for validated bulk elemental quantification after digestion; FTIR for polymer-family evidence; TGA/DSC for thermal response; XRD for crystalline phases; SEM/EDS or EPMA/WDS for morphology and local elemental analysis; XPS for surface composition/chemical state; and AFM/STM where surface topography or electronic structure is the actual question. State sample preparation, calibration/reference requirements, sampling volume, uncertainty, interferences and what the evidence cannot establish.
- **Image evidence boundary:** The current data pack contains numerical/text evidence only; it contains no actual SEM/AFM micrographs or height maps. Image-based assessment must wait for licensed/original assets with meaningful alt text and an accessible text/table alternative.
- **Deliverables:** Five concise material dossiers; a cross-material method-selection matrix; sample-preparation and calibration flowcharts; evidence/limitation tables; and a final reverse-engineering report that separates candidate identification from confirmation.
- **Assessment:** Method fit and measurand definition (20%), preparation/calibration (20%), interpretation across material classes (25%), uncertainty/artefact reasoning (20%), evidence provenance and communication (15%).

---

# MT256 — Measurements and Control

## Additional cumulative checkpoints

### Checkpoint 7 — Select a sensor for a process variable

Choose between a thermocouple, Pt100 RTD and optical pyrometer for a furnace, a calibration bath and a moving hot strip. Justify each selection using range, response, installation and dominant uncertainty.

**Model-answer sketch:** A protected thermocouple is robust for a furnace; an RTD offers good accuracy/stability over a moderate bath range; a pyrometer supports non-contact measurement of a moving hot strip but requires emissivity and optical-path control. Actual selection depends on range and local constraints.

### Checkpoint 8 — Diagnose a pressure/flow measurement error

A Venturi flow indication changes after pressure-tap maintenance even though the process appears unchanged. Identify likely causes and checks.

**Model-answer sketch:** Check tap blockage/leaks, impulse-line filling, transmitter zero/span, density assumptions, orientation/elevation, calibration and signal scaling. Compare with an independent flow method and inspect pressure taps under approved procedures.

### Checkpoint 9 — Explain a sluggish control loop

A furnace temperature loop responds slowly and overshoots after a setpoint change. Explain how sensor time constant, process delay, controller gain and integral wind-up could contribute.

**Model-answer sketch:** A slow sensor and process delay add lag; excessive proportional gain can increase overshoot/oscillation; integral action can accumulate during actuator saturation. Use a controlled step test, inspect actuator limits, estimate dynamics and tune conservatively.

### Checkpoint 10 — Separate control from protection

A high-temperature alarm and a high-high temperature trip are both present. Explain their different functions and why they need separate acceptance tests.

**Model-answer sketch:** The alarm prompts operator awareness/action; the trip is an independent protective function that moves the process to a defined safe state. The trip needs separate hazard-based design, proof testing and validation; it must not depend solely on ordinary control logic.

## Applied project and laboratory briefs

### MT256-P1 — Temperature sensor calibration

- **Aim:** Calibrate a temperature sensor against a reference over a defined range.
- **Synthetic dataset:** Reference temperatures `50, 100, 150, 200 °C`; sensor indications with a stated repeatability spread and one hysteresis cycle.
- **Tasks:** Fit calibration relation; calculate residuals, bias and repeatability; assess hysteresis; estimate uncertainty; state range limitations; complete the high-temperature Type K reference check using the NIST/ASTM extension data and explain why initial-wire tolerances do not certify a used probe.
- **Deliverables:** Calibration curve, residual table, uncertainty statement, Type K high-temperature comparison and limitations note, and maintenance recommendation.
- **Assessment:** Calibration method (25%), calculations (25%), uncertainty (20%), interpretation (20%), documentation (10%).

### MT256-P2 — Pressure measurement arrangement

- **Aim:** Specify a pressure measurement system for a process line.
- **Synthetic dataset:** Process pressure range, temperature, fluid density, expected pulsation, tap locations and transmitter range supplied in a design brief.
- **Tasks:** Select gauge/absolute/differential measurement; choose a transducer range; identify installation and impulse-line concerns; define calibration and failure checks.
- **Deliverables:** Instrument specification, schematic, calibration plan and risk/uncertainty note.
- **Assessment:** Measurand/range (20%), sensor selection (20%), installation (25%), calibration (20%), clarity (15%).

### MT256-P3 — Compare flow-measurement methods

- **Aim:** Compare rate and quantity measurement using Venturi, orifice, Pitot and a totalising meter.
- **Synthetic dataset:** Fluid density, pipe diameter, differential pressures, discharge coefficients, instrument uncertainty and a pulse-output totaliser factor/count/time are supplied.
- **Tasks:** Calculate flow estimates; convert totaliser pulses to volume and average flow; compare pressure loss and uncertainty; discuss installation and turndown; recommend a method.
- **Deliverables:** Calculation sheet, comparison table and selection rationale.
- **Assessment:** Correct equations (25%), numerical work (25%), uncertainty (20%), engineering trade-offs (20%), presentation (10%).

### MT256-P4 — Strain-gauge/load-cell calibration

- **Aim:** Calibrate a load cell and assess hysteresis/repeatability.
- **Synthetic dataset:** Applied loads on increasing and decreasing cycles, bridge outputs, rated capacity and excitation voltage.
- **Tasks:** Fit output-to-load relation; calculate sensitivity, nonlinearity and hysteresis; compare repeat cycles; identify temperature and mounting effects.
- **Deliverables:** Calibration plot, error metrics, uncertainty statement and mounting checklist.
- **Assessment:** Calibration (25%), metrics (25%), uncertainty (20%), physical interpretation (20%), documentation (10%).

### MT256-P5 — Furnace-temperature feedback loop

- **Aim:** Evaluate a basic furnace temperature controller from supplied process data.
- **Synthetic dataset:** Setpoint step, measured temperature history, manipulated heater output, sensor time constant and actuator limits.
- **Tasks:** Estimate process gain/time constant; identify overshoot and settling time; explain controller action; propose conservative tuning changes and anti-windup checks.
- **Deliverables:** Response plots, parameter estimates, control-loop diagram and tuning rationale.
- **Assessment:** Dynamic analysis (25%), loop interpretation (25%), tuning rationale (20%), safety boundary (20%), clarity (10%).

### MT256-P6 — Instrumentation, software and fault-isolation laboratory

- **Aim:** Demonstrate dynamic-instrument analysis, software-based measurement, process-loop evaluation and systematic fault isolation.
- **Synthetic dataset:** An underdamped second-order sensor response (`ζ=0.50`, `ω_n=10 rad s⁻¹`); a first-order furnace process (`K=4 °C per percentage point`, `τ=30 s`); acceleration and humidity sensor-selection cases; and a P&ID fault scenario with a local temperature indication, transmitter current and control-room mismatch.
- **Tasks:** Analyse step/ramp/impulse/sinusoidal test inputs; estimate overshoot and settling; implement and plot the second-order response in MATLAB; build a LabVIEW VI for simulated or approved DAQ acquisition, calibration scaling, display, logging and alarm indication; compare acceleration and humidity measurement technologies; trace the P&ID signal chain and isolate the measurement/control fault. GNU Octave is not automatically equivalent to MATLAB, and a text-only script is not a LabVIEW VI; any substitute requires explicit academic approval.
- **Deliverables:** MATLAB source and plots; LabVIEW VI/block diagram and front-panel evidence; calibration and verification table; sensor-selection matrix; P&ID fault tree and corrective-action report.
- **Assessment:** Dynamic-response analysis (20%), MATLAB implementation (15%), LabVIEW VI and measurement chain (20%), sensor selection/calibration (15%), fault isolation/P&ID reasoning (20%), safety and documentation (10%).

---

## Completion accounting

- Six authored lesson checkpoints per course plus four additional cumulative questions per course = ten checkpoint questions per course, sixty total.
- Six project/laboratory briefs per course = thirty-six total.
- All numerical project data are explicitly illustrative. Physical lab execution requires local instructor approval, current laboratory SOPs, equipment-specific risk assessment and supervision.
- Before native publication, register the validated questions and lesson/project content through the existing Metallurgy course schema, question-quality checks and canonical Studies registration. Preserve existing course IDs and progress contracts; do not create a parallel registry or progress store.
