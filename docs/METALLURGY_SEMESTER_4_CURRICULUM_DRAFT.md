# Metallurgy Semester 4 — curriculum draft

**Status:** Draft for academic review; not a claim of NITK approval, course completion, or verified teaching coverage.  
**Prepared against:** `main` `36ffb74885a1babde6004d8c1ced0750735bc02a` (26 December 2026).  
**Programme:** B.Tech. Metallurgical and Materials Engineering, NITK Surathkal.  
**Courses:** MT251–MT256; 23 credits; 18 lecture + 5 tutorial/laboratory contact hours per week as represented by the current Semester 4 catalogue.

## 1. Purpose and status

**Authoring and integration status (27 December 2026):** all six courses have six authored lessons each: 36 lessons, 144 teaching sections, 72 worked examples, 216 solved practice items and 36 formative lesson checkpoints. The six generated lesson bundles are integrated into native static course routes through the existing lesson loader, parser and LessonView. Each course also exposes a shared practice workspace using its authored exercises and local drafts. The companion assessment/project brief contains four additional cumulative checkpoints per course and 36 detailed project/lab briefs. All materials remain academic-review drafts, not independently certified instruction.

This draft turns the six Semester 4 course entries into a coherent undergraduate curriculum plan. It uses the published NITK course descriptions as the scope authority and triangulates them with established university teaching material, standard textbooks, professional/discipline references and appropriate scientific tools.

It is a **curriculum blueprint with authored lesson content now integrated into the existing course engine**. The remaining gates are independent subject-matter review, admission-batch-specific syllabus confirmation, authoritative reference verification, structured worked-example quality review, visual-asset licensing/accessibility review and exact-head validation. The 216-item cold-solve exercise is an author self-audit, not independent certification. A topic heading or resource link is not counted as taught content.

The semester list in `metallurgy-source/app/semester-four-courses.ts` remains the canonical Semester 4 outline/presentation source, not a second course-content registry. MT251–MT256 have native static lesson routes and source-owned JSON lesson bundles, registered in the existing Metallurgy Studies registration. They reuse the existing lesson loader, parser, LessonView and shared practice workspace. The 216 existing practice exercises now have a course-specific four-option answer-key layer in `metallurgy-source/app/semester-four-assessments.ts`; the existing workspace grades selections and reveals the authored worked explanation. This is objectively gradable formative practice, not a separate formal examination system or learner-progress store. The registration continues to advertise theory, formulas, examples and practice; lesson checkpoints remain formative prompts. Existing learner progress is untouched.

## 2. Design contract and target depth

Each course is organised as six substantial teaching lessons, progressing from first principles to engineering interpretation. The six lesson bundles are authored and integrated; academic approval remains pending.

| Deliverable per course | Draft target |
| --- | ---: |
| Guided curriculum time | 40–45 h |
| Core lessons | 6 |
| Teaching blocks | 24 (approximately 4 per lesson) |
| Fully worked examples | 12 |
| Solved practice exercises | 36 |
| Applied project / laboratory briefs | 6 |
| Cumulative checkpoint questions | 10 |
| Curated primary and supplementary resources | 1 course library |

Across six courses the current draft contains 36 lessons, 144 teaching sections, 72 worked examples, 216 solved exercises, 36 project/lab briefs and 60 checkpoint prompts (36 lesson checkpoints plus 24 cumulative questions). These are authored draft materials; their presence does not establish independent academic approval or certification.

### Lesson construction standard

Every lesson should:
1. State the physical/engineering question and measurable learning outcomes.
2. Define symbols, units, conventions and assumptions before using them.
3. Build the governing model from physical principles; explain when it applies and where it fails.
4. Include a diagram, data table, micrograph, phase diagram or instrument schematic when it materially helps.
5. Include at least two examples across the course's example bank for the relevant topic, with units and intermediate reasoning shown.
6. End with retrieval questions and a bridge to the next lesson.

Practice should progress through: direct concept checks; routine calculations; interpretation of real diagrams/data; multi-step engineering problems; and one unfamiliar transfer problem. Every exercise needs a checked key and a solution that teaches the method, not merely the final number. Numerical solutions must state units, significant figures and assumptions.

The companion `METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md` now supplies synthetic starter datasets for several projects that previously depended on missing instructor tables, including pipe pressure drops, cooling curves, diffusion profiles, ternary tie-triangle compositions, extraction-route comparisons, XRD/SEM/TEM inputs, spectroscopy data and instrumentation response/calibration tables. It remains explicit about where real phase-diagram references, licensed images or laboratory validation are still required.

### Cold-solve audit status

The 216 lesson-end practice prompts have undergone an author self-audit: prompts were extracted without their supplied solution lines, independently re-derived, and compared with the authored keys. Two phase-diagram prompts were narrowed to specify the diagram/system required by their answers. The detailed answer-check record and remaining project-data gaps are in `METALLURGY_SEMESTER_4_COLD_SOLVE_AUDIT.md`. This is not independent subject-matter certification; external academic review and admission-batch-specific syllabus confirmation remain required.

### Framework application and outcome-to-assessment traceability

The applicable curriculum-design references have been translated into the following decisions rather than treated as a decorative bibliography:

- **UGC LOCF / Curriculum and Credit Framework:** course outcomes use observable engineering verbs (calculate, interpret, select, compare, construct and evaluate). The course plans state prerequisites and distinguish core outcomes from enrichment.
- **Constructive alignment (Carnegie Mellon Eberly Center):** each course outcome is taught in the six-lesson sequence, demonstrated in the worked-example bank, practised in the solved exercise bank, sampled by cumulative checkpoints and applied in project briefs.
- **How People Learn II:** each lesson ends with retrieval; later lessons revisit earlier models in mixed engineering contexts; the six-course project briefs require transfer beyond a single formula.
- **CAST UDL Guidelines 3.0:** equations define symbols and units; quantitative explanations use intermediate steps; diagram- and data-dependent tasks must include readable labels, text alternatives or tabular data when native course content is implemented.
- **ABET Engineering Criteria 2026–2027:** engineering-tool use, design trade-offs, uncertainty and environmental constraints are represented in applied briefs. This is a design benchmark only, not a claim of ABET accreditation or programme compliance.

| Course outcome family | Teaching evidence | Demonstration and practice evidence | Independent/cumulative evidence |
| --- | --- | --- | --- |
| MT251: formulate conservation/transport models; calculate flow, heat and mass transfer; critique coupled models | Lessons 1–6; formula sheets and worked examples in all six tranches | 36 solved lesson exercises; MT251-P1 to P6 | Six lesson checkpoints plus four additional cumulative questions 7–10 |
| MT252: apply phase rule/lever rule; interpret binary/ternary equilibria; predict microstructures and validate diagrams | Lessons 1–6, including invariant reactions, non-equilibrium transformations and ternary tie triangles | 36 solved lesson exercises; MT252-P1 to P6 | Six lesson checkpoints plus four additional cumulative questions 7–10 |
| MT253: balance extraction routes; compare pyro-/hydro-/electrometallurgy; assess recovery and sustainability | Lessons 1–6 from ore characterisation through nickel/process selection | 36 solved lesson exercises; MT253-P1 to P6 | Six lesson checkpoints plus four additional cumulative questions 7–10 |
| MT254: identify phases/structures; interpret XRD, SEM, EPMA and TEM evidence | Lessons 1–6 from crystallography and Bragg geometry through TEM/electron diffraction | 36 solved lesson exercises; MT254-P1 to P6 | Six lesson checkpoints plus four additional cumulative questions 7–10 |
| MT255: select analytical methods; interpret thermal, spectroscopic, elemental and surface measurements; quantify uncertainty | Lessons 1–6 from calibration foundations through integrated method selection | 36 solved lesson exercises; MT255-P1 to P6 | Six lesson checkpoints plus four additional cumulative questions 7–10 |
| MT256: specify sensors; quantify measurement uncertainty; analyse and validate feedback loops | Lessons 1–6 from metrology through integrated process instrumentation | 36 solved lesson exercises; MT256-P1 to P6 | Six lesson checkpoints plus four additional cumulative questions 7–10 |

**Review boundary:** the authored examples and solutions have received arithmetic, unit and internal-consistency checks, and the 216 lesson-end practice prompts have undergone an author cold-solve self-audit. Neither is independent subject-matter certification. Before publication, an independent metallurgical engineering reviewer must test that a learner can solve core problems using only taught or declared prerequisite content, confirm the relevant NITK admission-batch syllabus and review all instrument/laboratory assumptions. Any diagrams, micrographs and experimental datasets used in native lessons must be sourced or created with appropriate rights and clearly labelled; synthetic datasets remain synthetic.

### Scope labels

- **Core:** required for the stated NITK course scope.
- **Applied:** a course-relevant industrial/materials application.
- **Enrichment:** useful extension, explicitly not a hidden prerequisite.
- **Out of scope here:** belongs to another course or a later course; link rather than duplicate it.

## 3. Course map and boundaries

| Course | Main intellectual question | Owns | Links to, but does not duplicate |
| --- | --- | --- | --- |
| MT251 Transport Phenomena | How are momentum, heat and species transported? | Fluid flow, heat transfer, diffusion and coupled transport models. | MT256 owns measurement/control instrumentation; MT253 owns extraction flowsheets and reaction routes. |
| MT252 Phase Diagrams | Which phases are stable at a given composition, temperature and pressure? | Binary/ternary equilibria, phase-rule reasoning and metallurgical diagrams. | MT201 owns general thermodynamics; MT252 applies free-energy/chemical-potential foundations to phase-diagram construction and reading. |
| MT253 Principles of Extractive Metallurgy | How are metals separated from ores and refined economically? | Beneficiation, pyro-, hydro- and electrometallurgical extraction/refining. | MT251 supplies transport balances; MT256 supplies process measurement/control. |
| MT254 X-ray Diffraction & Electron Microscopy | What crystalline phases and microstructural features are present? | XRD, SEM, TEM and electron-diffraction interpretation. | MT255 owns complementary thermal, molecular, elemental and surface-analysis methods. |
| MT255 Instrumental Methods of Analysis | What composition, thermal response and surface chemistry does an instrument measure? | Thermal analysis, IR/UV-visible, AAS and surface probes (XPS/AFM/STM). | MT254 owns XRD and electron microscopy; do not repeat those as MT255 core lessons. |
| MT256 Measurements and Control | How do we measure a process variable and regulate it reliably? | Measurement systems, transducers, uncertainty, process instrumentation and feedback control. | MT251/253 provide process contexts; this course owns the measurement chain and controller. |

### Shared prerequisites

- Mathematics: algebra, logarithms, trigonometry, differentiation, integration, elementary differential equations and graph interpretation.
- Physics: mechanics, heat, electricity and basic wave concepts.
- Chemistry/materials: atomic structure, chemical reactions, basic thermodynamics, phases and material properties.
- Laboratory practice: SI units, significant figures, plotting, uncertainty awareness and safe handling of instruments.

MT201 (Metallurgical Thermodynamics) is the preferred source for free-energy, chemical-potential and reaction-equilibrium refreshers. MT202 supplies crystal structures, solidification, diffusion and microstructure background. These foundations should be linked and briefly refreshed where necessary, not cloned into six new courses.

---

# 4. Course curricula

## MT251 — Transport Phenomena (3–1–0), 4 credits

**Course purpose:** Develop the conservation-law and constitutive-model toolkit needed to analyse fluid flow, heat transfer and mass transfer in metallurgical systems.

**Prerequisite bridge:** Calculus, vectors, elementary differential equations, mechanics and thermodynamics. Review pressure, temperature, density, viscosity and energy balances before differential transport models.

**Learning outcomes:** A learner should be able to formulate a control-volume balance; select and apply a constitutive law; solve standard laminar-flow, conduction and diffusion problems; estimate heat/mass-transfer rates; and interpret dimensionless groups in a process context.

### Six-lesson sequence

1. **Transport foundations and conservation laws — Core.** Continuum hypothesis; intensive/extensive properties; scalar/vector/tensor fields; transport properties; flux and flow rate; system versus control volume; integral conservation of mass, momentum and energy; differential balance; boundary and initial conditions. Outcome: derive a balance and identify accumulation, convection, generation and boundary flux terms.
2. **Momentum transport and Newtonian flow — Core.** Newton's law of viscosity; Newtonian/non-Newtonian behaviour; hydrostatic pressure; shear stress and velocity gradients; laminar pipe/channel flow; continuity and Navier–Stokes meaning; simplified momentum equations; pressure drop and hydraulic diameter. Outcome: select a defensible flow model and calculate velocity/pressure loss for standard geometries.
3. **Engineering flow systems — Core/Applied.** Reynolds number and flow regimes; friction factor and Moody-chart interpretation; dimensional analysis; friction losses and fittings; packed-bed pressure drop and Ergun equation; fluidized-bed onset; pumps, ladles, vacuum systems and gas flow in furnaces. Outcome: estimate pressure drop and recognise when a packed-bed or fluidized-bed model is appropriate.
4. **Heat transport — Core.** Fourier's law; thermal conductivity; steady one-dimensional conduction; plane/cylindrical resistance networks; contact resistance; transient conduction and characteristic time; convection and heat-transfer coefficients; radiation and emissivity; furnace and refractory heat loss. Outcome: build a thermal-resistance model and estimate heat flux or cooling/heating time under stated assumptions.
5. **Mass transport — Core.** Concentration and chemical-potential gradients; Fick's first and second laws; steady diffusion through a film/solid; transient diffusion; binary diffusion concepts; convective mass transfer; boundary layers; mass-transfer coefficients and resistance-in-series. Outcome: calculate diffusion flux and characteristic diffusion time, and distinguish diffusion-controlled from convection-controlled transfer.
6. **Coupled transport in metallurgical processes — Core/Applied.** Boundary-layer reasoning; Reynolds, Prandtl, Nusselt, Schmidt and Sherwood numbers; heat/mass-transfer analogies and their limits; solidification heat extraction; solute redistribution and microsegregation; coupled process balances; model selection and dimensional checks. Outcome: construct and critique a first-order coupled transport model for a casting or furnace process.

**Worked-example bank (12):** pipe-flow pressure drop; non-Newtonian viscosity interpretation; packed-bed Ergun calculation; minimum-fluidisation estimate; pump/head balance; composite-wall heat loss; cylindrical refractory conduction; transient lumped-capacitance check; radiation exchange; steady carbon diffusion; transient diffusion scaling; casting solidification/solute-transport estimate.

**Practice bank (36):** 6 conceptual model-selection; 10 routine momentum/heat/mass calculations; 8 multi-step flow/thermal resistance problems; 6 dimensionless-correlation and regime questions; 6 coupled process interpretation problems. Include at least one problem where the chosen simplifying assumption is invalid and the learner must diagnose why.

**Project/lab briefs (6):**
- Measure/estimate pressure loss through a pipe and compare with a friction-factor model.
- Calculate pressure drop and operating trade-offs for a packed bed.
- Audit heat loss through a furnace/refractory wall and propose a defensible improvement.
- Estimate a casting cooling curve using a stated thermal model and compare against supplied data.
- Fit a diffusion profile and estimate diffusivity with uncertainty.
- Build a coupled solidification/solute-redistribution model and state its limitations.

**Resource library**
- NITK course scope: https://mme.l3.nitk.ac.in/course/transport-phenomena
- IIT Madras / NPTEL, *Transport Phenomena in Materials* (undergraduate archived course and current course materials): https://nptel.ac.in/courses?searchQuery=Transport%20Phenomena%20in%20Materials
- NPTEL transport-phenomena catalogue: https://nptel.ac.in/courses?searchQuery=Transport%20Phenomena
- Bird, Stewart & Lightfoot, *Transport Phenomena* (standard reference); Poirier & Geiger, *Transport Phenomena in Materials Processing* (materials-processing emphasis); Themelis, *Transport and Chemical Rate Phenomena*.
- GNU Octave for reproducible numerical calculations: https://octave.org/ (optional; no paid runtime dependency).

## MT252 — Phase Diagrams (3–1–0), 4 credits

**Course purpose:** Teach equilibrium phase-diagram construction, interpretation and application to alloy constitution and processing.

**Prerequisite bridge:** MT201 free energy, chemical potential, entropy and solution thermodynamics; MT202 crystal structures and solidification; algebra and basic calculus.

**Learning outcomes:** Apply the Gibbs phase rule; interpret binary and ternary diagrams; calculate phase fractions/compositions; explain invariant reactions and non-equilibrium departures; and relate phase fields to metallurgical processing.

### Six-lesson sequence

1. **Thermodynamic basis of phase equilibria — Core.** Components, phases and degrees of freedom; phase and solid-solution definitions; substitutional/interstitial solutions; Hume–Rothery factors; intermediate compounds; Gibbs-energy versus composition curves; common tangents; chemical-potential equality; Gibbs phase rule. Outcome: explain why phases coexist and calculate degrees of freedom.
2. **Binary isomorphous systems — Core.** Liquidus/solidus/solvus; phase fields; tie lines; lever rule; cooling paths; equilibrium solidification; segregation/coring; diffusion and homogenisation. Outcome: determine phase compositions/fractions and explain why a cast alloy may depart from equilibrium.
3. **Binary invariant reactions — Core.** Eutectic, peritectic, monotectic, syntectic and eutectoid reactions; intermediate phases/compounds; invariant points; microconstituents; phase-reaction notation; reading cooling paths. Outcome: identify reaction type, reactants/products and resulting microstructure.
4. **Non-equilibrium and solid-state transformations — Core/Applied.** Hypo-/hyper-eutectic and eutectoid alloys; primary and eutectic/eutectoid constituents; cooling-rate effects; metastability; miscibility gaps; spinodal decomposition; order–disorder; limits of equilibrium diagrams. Outcome: distinguish equilibrium predictions from kinetic microstructure evolution.
5. **Ternary phase diagrams — Core.** Composition triangles and coordinate conventions; isothermal sections; vertical sections/isopleths; liquidus projections; tie triangles; invariant reactions; phase fractions and degrees of freedom in ternary systems. Outcome: read a ternary diagram without confusing composition coordinates or section types.
6. **Engineering alloy systems and diagram use — Core/Applied.** Fe–Fe₃C and steel/cast-iron constitution; Al–Si casting alloys; Cu–Ni; Pb–Sn; selected commercial systems; diagram determination by thermal analysis/microstructure; CALPHAD introduction and validation against experimental data. Outcome: use a diagram to explain alloy selection and a processing path, while stating what the diagram cannot predict.

**Worked-example bank (12):** Gibbs phase-rule cases; common-tangent/chemical-potential interpretation; binary lever-rule calculation; solidification path in isomorphous alloy; coring/homogenisation estimate; eutectic microconstituent fraction; peritectic path; hypo-/hyper-eutectoid steel; miscibility-gap/spinodal interpretation; ternary composition conversion; ternary tie-triangle phase fraction; Fe–Fe₃C processing case.

**Practice bank (36):** 8 diagram-reading and phase-rule questions; 10 lever-rule/composition calculations; 8 invariant-reaction and microstructure predictions; 5 ternary-diagram problems; 5 equilibrium-versus-kinetic reasoning problems.

**Project/lab briefs (6):**
- Construct a binary diagram from supplied thermal-analysis data and identify uncertainty.
- Analyse a Cu–Ni cooling path and predict phase compositions.
- Compare equilibrium and non-equilibrium Al–Si solidification microstructures.
- Use Fe–Fe₃C to explain a steel heat-treatment starting condition (do not turn this into a full heat-treatment course).
- Interpret an assigned ternary isothermal section and calculate phase fractions.
- Compare an experimental binary diagram with a pycalphad equilibrium calculation.

**Resource library**
- NITK course scope: https://mme.l3.nitk.ac.in/course/phase-diagrams
- IIT Kanpur / NPTEL, *Phase Diagrams in Materials Science and Engineering*: https://nptel.ac.in/courses?searchQuery=Phase%20Diagrams%20in%20Materials%20Science
- Rhines, *Phase Diagrams in Metallurgy*; Prince, *Alloy Phase Equilibria*; ASM Handbook, Vol. 3, *Alloy Phase Diagrams*; Avner, *Introduction to Physical Metallurgy*.
- pycalphad (MIT-licensed CALPHAD calculation library; use as an optional computational lab, not as an authority that overrides experimental data): https://pycalphad.org/docs/latest/

## MT253 — Principles of Extractive Metallurgy (3–1–0), 4 credits

**Course purpose:** Explain how valuable metals are liberated, concentrated, extracted, separated and refined from mineral resources.

**Prerequisite bridge:** General chemistry, oxidation/reduction, thermodynamics (MT201), material balances and basic fluid/heat transfer.

**Learning outcomes:** Classify extraction routes; interpret beneficiation operations; perform stoichiometric and mass balances; explain major pyrometallurgical, hydrometallurgical and electrometallurgical routes; and compare process choices using recovery, energy, environmental and economic criteria.

### Six-lesson sequence

1. **Resources, ores and extraction-route selection — Core.** Minerals versus ores; grade, gangue and mineral associations; resource preparation; metal production chain; thermodynamic/kinetic constraints; pyro-, hydro- and electrometallurgy; stoichiometry, yield, recovery and material balances. Outcome: select a plausible route and establish a balanced process calculation.
2. **Mineral processing and beneficiation — Core.** Comminution, liberation, crushing/grinding; screening and classification; particle-size distributions; gravity concentration; magnetic/electrostatic separation; froth flotation and reagent roles; concentrate grade/recovery; tailings. Outcome: design and calculate a simple beneficiation flowsheet.
3. **Pyrometallurgical foundations — Core.** Fuels and combustion; furnace types and heat balance; drying, calcination and roasting; agglomeration/sintering/pelletisation; smelting and slag/metal/matte separation; reduction equilibria; carbon and carbon-monoxide reduction; off-gas and dust capture. Outcome: explain the role of temperature, atmosphere, slag and reaction equilibria in a pyrometallurgical route.
4. **Major non-ferrous extraction routes — Core.** Aluminium: Bayer digestion/precipitation/calcination and Hall–Héroult electrolysis; copper: concentrate smelting, matte converting and fire/electrorefining; zinc/lead process routes; magnesium overview. Outcome: compare unit operations and perform route-specific mass/energy calculations.
5. **Hydrometallurgy and electrorefining — Core.** Leaching chemistry and reagent selection; solution purification; precipitation/cementation; solvent extraction; ion exchange; electrowinning and electrorefining; current efficiency and electrode reactions; solution recycle. Outcome: construct a basic leach–purify–recover flowsheet and calculate metal recovery/current efficiency.
6. **Integrated extraction, refining and sustainability — Core/Applied.** Nickel and selected complex ores; process selection; by-product recovery; recycle and secondary resources; energy/emissions/water/tailings; process economics and life-cycle boundaries; route comparison and uncertainty. Outcome: defend an extraction flowsheet with quantitative recovery and environmental trade-offs.

**Worked-example bank (12):** ore grade/recovery balance; liberation/size distribution; concentration ratio; flotation mass balance; roasting stoichiometry; furnace fuel/heat balance; slag basicity/metal loss; aluminium material balance; copper matte grade/converting; leach extraction percentage; solvent-extraction stage balance; electrowinning current efficiency.

**Practice bank (36):** 8 mass-balance and grade/recovery; 6 comminution/beneficiation; 8 reaction/roasting/smelting; 6 Al/Cu/Zn/lead route calculations; 4 leaching/purification; 4 electrochemical recovery and sustainability cases.

**Project/lab briefs (6):**
- Create a beneficiation flowsheet for an assigned ore and close its mass balance.
- Complete an aluminium extraction material/energy balance from bauxite to metal.
- Compare copper matte-smelting alternatives using grade, recovery and slag losses.
- Design a leach–purify–recover flowsheet for a specified low-grade feed.
- Compare zinc extraction routes and identify the controlling process variables.
- Evaluate a metal-recovery route using recovery, energy, emissions, water and tailings indicators.

**Resource library**
- NITK course scope: https://mme.l3.nitk.ac.in/course/principles-extractive-metallurgy
- NPTEL / IIT Kharagpur, *Principles of Extractive Metallurgy*: https://nptel.ac.in/courses?searchQuery=Principles%20of%20Extractive%20Metallurgy
- Rosenqvist, *Principles of Extractive Metallurgy*; Habashi, *Principles of Extractive Metallurgy*; Schlesinger et al., *Extractive Metallurgy of Copper*; standard mineral-processing texts by Wills & Finch.
- Use published plant flowsheets and mass-balance data as case material; clearly label illustrative values and avoid presenting proprietary plant data as verified facts.

## MT254 — X-ray Diffraction & Electron Microscopy (3–1–0), 4 credits

**Course purpose:** Build the crystallographic and electron-optical foundations needed to acquire and interpret XRD, SEM and TEM evidence.

**Prerequisite bridge:** Crystal structures and defects (MT202), elementary waves, geometry, atomic scattering and basic materials chemistry.

**Learning outcomes:** Index common diffraction patterns; calculate lattice parameters; interpret peak positions/intensities/broadening; distinguish SEM signals; explain TEM image/diffraction formation; and choose a suitable characterisation method with preparation and artefact limitations stated.

### Six-lesson sequence

1. **Crystallography for diffraction — Core.** Crystal systems and lattices; unit cells and symmetry; directions/planes and Miller indices; interplanar spacing; reciprocal lattice; stereographic projection; crystal orientation and texture. Outcome: determine plane indices/spacings and explain reciprocal-space geometry.
2. **X-ray generation and diffraction — Core.** X-ray tube and characteristic/continuous spectra; wavelength selection, filters/monochromators; absorption and fluorescence; scattering; Bragg condition; powder versus single-crystal methods; instrument geometry and specimen effects. Outcome: explain the origin of diffraction peaks and relate peak position to lattice spacing.
3. **Powder diffraction and structure — Core.** Structure factor; systematic absences; multiplicity and intensity; indexing; lattice-parameter refinement; phase identification; order/disorder; texture; peak broadening and instrumental contribution. Outcome: index a simple powder pattern and distinguish phase, strain and crystallite-size contributions cautiously.
4. **XRD interpretation and quantitative use — Core/Applied.** Reference-pattern matching; multiphase identification; quantitative phase analysis concepts; residual stress; preferred orientation; crystallite-size estimates and Scherrer limitations; uncertainty, specimen preparation and reporting. Outcome: produce a defensible XRD interpretation rather than overclaiming from one peak.
5. **SEM and electron-sample interactions — Core.** Electron sources and lenses; vacuum and detectors; interaction volume; secondary/backscattered electrons; topographic/compositional contrast; EDS and EPMA principles; accelerating voltage/working distance; charging, coating and specimen preparation. Outcome: choose imaging/detection conditions and interpret contrast without confusing morphology with chemistry.
6. **TEM and advanced electron methods — Core/Applied.** Electron wavelength and optics; thin-foil preparation; image formation and contrast; selected-area electron diffraction; reciprocal-space interpretation; diffraction patterns; bright/dark-field concepts; resolution, artefacts and limitations; brief overview of FIM/STM only where the NITK syllabus requires it. Outcome: connect a TEM image and diffraction pattern to a plausible microstructural interpretation.

**Worked-example bank (12):** Miller indices; interplanar spacing; Bragg angle; cubic lattice parameter; systematic-absence/structure-factor reasoning; powder-pattern indexing; phase identification; Scherrer estimate with caveat; peak shift/residual strain; SEM signal selection; EDS interaction-volume interpretation; TEM diffraction indexing.

**Practice bank (36):** 8 crystallographic calculations; 10 XRD pattern interpretation/indexing; 6 intensity/structure-factor questions; 4 strain/size/texture interpretation; 4 SEM signal and preparation cases; 4 TEM image/diffraction interpretation.

**Project/lab briefs (6):**
- Index a supplied unknown powder XRD pattern and document rejected candidate phases.
- Refine a lattice parameter from several peaks and report uncertainty.
- Identify phases in a multiphase alloy using reference patterns.
- Estimate coherent-domain size from peak broadening and explain why it is not automatically particle size.
- Compare SEM secondary-electron and backscattered-electron images of the same sample.
- Interpret a TEM image plus diffraction pattern and propose a defensible phase/orientation assignment.

**Resource library**
- NITK course scope: https://mme.l3.nitk.ac.in/course/x-ray-diffraction-electron-microscopy
- IIT Madras / NPTEL, *Material Characterization*: https://nptel.ac.in/courses?searchQuery=Material%20Characterization
- International Union of Crystallography teaching pamphlets and X-ray diffraction teaching resources: https://www.iucr.org/education/pamphlets
- Cullity & Stock, *Elements of X-Ray Diffraction*; Williams & Carter, *Transmission Electron Microscopy*; Goldstein et al., *Scanning Electron Microscopy and X-Ray Microanalysis*.
- GSAS-II (open-source diffraction/Rietveld analysis; use only after teaching data quality and model assumptions): https://advancedphotonsource.github.io/GSAS-II-tutorials/
- HyperSpy (GPL-3.0; optional analysis of multidimensional microscopy/spectroscopy datasets; review the licence before any redistribution or bundling): https://hyperspy.org/hyperspy-doc/current/

## MT255 — Instrumental Methods of Analysis (3–0–1), 4 credits

**Course purpose:** Teach how analytical instruments convert material interactions into interpretable thermal, spectroscopic, elemental and surface-chemical measurements.

**Prerequisite bridge:** General chemistry, atomic/molecular energy levels, basic optics, logarithms, calibration graphs, statistics and laboratory safety.

**Learning outcomes:** Select a method for a stated analytical question; prepare/calibrate samples; interpret thermal and spectral outputs; quantify composition from a calibration; distinguish precision, accuracy, sensitivity and detection limits; and report uncertainty and method limitations.

### Six-lesson sequence

1. **Analytical measurement foundations — Core.** Qualitative versus quantitative analysis; analyte/matrix; sampling and sample preparation; calibration standards and blanks; signal/noise; sensitivity, selectivity, linear range, LOD/LOQ; accuracy/precision; repeatability/reproducibility; Beer–Lambert law as a calibration model. Outcome: choose a method and construct a calibration plan.
2. **Thermal analysis — Core.** TGA mass change; DTA temperature difference; DSC heat flow; heat capacity and transition enthalpy; modulated DSC; DMTA; heating-rate and atmosphere effects; baseline, calibration and sample-mass effects; hyphenated thermal methods. Outcome: interpret thermal events while distinguishing instrument signal from physical interpretation.
3. **Molecular spectroscopy — Core.** Electromagnetic spectrum and molecular transitions; vibrational modes and selection rules; IR/FTIR spectra; sample preparation and background; UV-visible absorption; Beer–Lambert quantification; band assignment and limitations. Outcome: assign plausible spectral features and quantify a solution from a validated calibration.
4. **Elemental analysis — Core.** Atomic absorption spectroscopy; flame atomisation; hollow-cathode source; calibration curve; matrix/interference effects; standard additions; detection limits; introduction to ICP-AES as enrichment/extended comparison where useful. Outcome: determine elemental concentration and diagnose matrix or calibration problems.
5. **Surface and scanning-probe analysis — Core.** Surface sensitivity; XPS photoelectron principle and binding energy; survey/high-resolution spectra; chemical shifts; charging and referencing; AFM topography/force modes; STM tunnelling principle; sample preparation and artefacts. Outcome: distinguish surface composition/chemical-state evidence from bulk composition and microscopy.
6. **Method selection, data quality and integrated analysis — Core/Applied.** Match analytical question to method; sample heterogeneity; blanks/standards/replicates; uncertainty propagation; calibration validity; spectral/thermal interpretation; cross-method consistency; reporting and reproducibility. Outcome: write a concise analytical report with method choice, evidence, uncertainty and limits.

**Scope boundary:** MT255 covers thermal analysis, molecular/elemental spectroscopy and surface probes in the NITK course outline. XRD, SEM and TEM remain MT254-owned. Do not expand MT255 into a duplicate general microscopy course. ICP-AES, XRF, NMR, mass spectrometry and chromatography may appear as a comparative resource extension, not assumed core syllabus unless the official course owner confirms them.

**Worked-example bank (12):** calibration curve; LOD/LOQ interpretation; TGA mass-loss stages; DSC enthalpy integration; DTA versus DSC interpretation; FTIR functional-group assignment; UV-visible concentration; AAS external calibration; standard-addition correction; XPS atomic percentage; AFM roughness/statistics; integrated unknown-sample method selection.

**Practice bank (36):** 6 analytical-method selection; 6 calibration/statistics; 8 thermal-curve interpretation; 8 IR/UV-visible interpretation/calculation; 4 AAS concentration/interference; 4 XPS/AFM/STM surface interpretation.

**Project/lab briefs (6):**
- Identify an unknown alloy/polymer thermal event sequence from TGA/DSC data.
- Determine concentration from UV-visible calibration and quantify uncertainty.
- Assign FTIR bands for a supplied material and state competing interpretations.
- Determine a metal concentration by AAS and compare external calibration with standard addition.
- Interpret an XPS survey/high-resolution spectrum and distinguish surface from bulk claims.
- Produce a multi-instrument characterisation report from a shared sample dataset.

**Resource library**
- NITK course scope: https://mme.l3.nitk.ac.in/course/instrumental-methods-analysis
- NPTEL, *Modern Instrumental Methods of Analysis*: https://nptel.ac.in/courses?searchQuery=Modern%20Instrumental%20Methods%20of%20Analysis
- Skoog, Holler & Crouch, *Principles of Instrumental Analysis*; Menczel & Prime, *Thermal Analysis of Polymers*; Michler, *Electron Microscopy of Polymers* (surface/thermal selections should follow the official course outline).
- Instrument manuals and validated application notes from the instrument manufacturer may be used for operating procedures, but not as the sole authority for underlying theory.

## MT256 — Measurements and Control (3–0–0), 3 credits

**Course purpose:** Establish a rigorous measurement chain from physical variable to calibrated signal, then introduce feedback control in process settings.

**Prerequisite bridge:** Basic mechanics, electricity, calculus, elementary statistics, fluid flow and heat transfer.

**Learning outcomes:** Describe measurement-system elements; evaluate static/dynamic response; estimate measurement error and uncertainty; select pressure/flow/temperature/force sensors; interpret calibration data; and explain basic feedback loops and controller behaviour.

### Six-lesson sequence

1. **Measurement systems, metrology and uncertainty — Core.** Measurand and measurement chain; standards and traceability; SI units; sensors/transducers/signal conditioning/display; static characteristics (range, span, sensitivity, linearity, hysteresis, repeatability); dynamic characteristics (time constant, response, bandwidth); systematic/random/gross errors; bias and precision; uncertainty propagation; repeated measurements; mean/standard deviation; least-squares calibration and uncertainty budgets. Outcome: specify a measurement system and report a measured quantity with defensible uncertainty.
2. **Pressure and flow measurement — Core.** Manometers; pressure transducers; static/differential pressure; Pitot tube; orifice and Venturi meters; rotameters; flow calibration; density/viscosity effects; installation and pressure-loss constraints. Outcome: select and calibrate a pressure/flow method for a process line.
3. **Temperature and strain measurement — Core.** Temperature scales; thermocouples and reference junction; RTDs; thermistors; pyrometers; response time and radiation/emissivity effects; strain gauges and bridge circuits; mounting and thermal compensation. Outcome: compare temperature/strain sensors and identify dominant error sources.
4. **Force, torque and other process measurements — Core.** Load cells; force/torque measurement; accelerometers; density/specific gravity; viscosity; humidity; level; signal conditioning; sensor selection in harsh/high-temperature environments. Outcome: construct a measurement plan for a specified process variable.
5. **Process control fundamentals — Core.** Open/closed loop; setpoint, process variable and manipulated variable; feedback; block diagrams; transfer-function meaning; first-order response; stability intuition; proportional/integral/derivative action; regulators and basic tuning. Outcome: explain the response of a basic feedback controller.
6. **Integrated process instrumentation — Core/Applied.** Process instrumentation diagrams; sensor/transmitter/controller/final-element chains; loop checks; alarm/interlock boundaries; MATLAB/LabVIEW or equivalent simulation; measurement uncertainty and control response in a furnace/flow process. Outcome: trace and evaluate an integrated control loop.

**Worked-example bank (12):** sensitivity/range calculation; calibration-line fit; uncertainty propagation; thermocouple conversion/compensation; RTD resistance-temperature conversion; manometer pressure; orifice/Venturi flow comparison; Pitot velocity; strain-gauge bridge; load-cell calibration; first-order sensor response; proportional/integral control response.

**Practice bank (36):** 8 measurement terminology/specification; 8 error/uncertainty/calibration; 8 pressure/flow; 6 temperature/strain; 3 force/other sensors; 3 control-loop response and diagnosis.

**Project/lab briefs (6):**
- Calibrate a temperature sensor against a reference and produce an uncertainty statement.
- Design a pressure measurement arrangement for a furnace/pipe process.
- Compare two flow-measurement methods for a stated fluid and operating range.
- Calibrate a strain gauge/load cell and investigate hysteresis/repeatability.
- Draw and tune a basic furnace-temperature feedback loop using supplied plant data.
- Build a virtual measurement-and-control experiment in Octave or another approved local tool; LabVIEW is optional, not required.

**Resource library**
- NITK course scope: https://mme.l3.nitk.ac.in/course/measurements-and-control
- NPTEL, *Measurement and Instrumentation*: https://nptel.ac.in/courses?searchQuery=Measurement%20and%20Instrumentation
- NPTEL, *Transducers for Instrumentation*: https://nptel.ac.in/courses?searchQuery=Transducers%20for%20Instrumentation
- Doebelin & Manik, *Measurement Systems: Application and Design*; Bentley, *Principles of Measurement Systems*; standard process-control texts by Seborg et al.
- GNU Octave: https://octave.org/ (open-source simulation option). LabVIEW is a commercial optional tool, not a course dependency.

---

## 5. Integrated 16-week semester sequence

This is a teaching/revision sequence across the six courses, not a replacement for the official timetable or a claim about NITK's actual weekly lecture order. Actual course registration, faculty sequencing and lab slots take precedence.

| Weeks | Main emphasis | Cross-course integration |
| --- | --- | --- |
| 1–2 | Foundations: measurement, transport properties, phase equilibrium, crystallography, ore/mineral basics, analytical calibration | Establish common units, assumptions, uncertainty and material-balance conventions. |
| 3–4 | Binary equilibria, laminar flow, beneficiation, X-ray generation/diffraction, sensor characteristics | Connect composition/phase state to processing and measurable signals. |
| 5–6 | Heat transfer, pyrometallurgical reactions, powder diffraction, thermal analysis | Furnace heat/reaction balances; identify phases and thermal events in products. |
| 7–8 | Diffusion/mass transfer, ternary diagrams, hydrometallurgy, SEM/TEM | Link diffusion/reaction transport to phase/microstructure evidence. |
| 9–10 | Coupled transport, electro-extraction/refining, spectroscopy, pressure/flow instrumentation | Quantify process and product quality with complementary measurements. |
| 11–12 | Integrated phase/solidification cases, surface analysis, temperature/strain measurement, feedback control | Connect process settings to measured response and material outcomes. |
| 13–14 | Six course projects and laboratory-data interpretation | Produce reproducible calculations, diagrams, plots and uncertainty statements. |
| 15–16 | Interleaved revision, cumulative checkpoints, exam-style multi-step problems and project defence | Require transfer across courses without merging their assessment ownership. |

## 6. Capstone integration case

**Case:** An aluminium–silicon alloy is produced from mineral feed, cast, heat-treated and characterised.

- MT253: outline the extraction/refining context and close the relevant mass/recovery balance.
- MT251: estimate melt/ladle heat loss, fluid flow and solidification/solute transport.
- MT252: use the Al–Si equilibrium diagram to interpret phase fields and expected constituents.
- MT256: specify temperature/flow measurements and a basic furnace or casting feedback loop.
- MT254: use XRD and SEM/TEM evidence to identify phases and microstructure, with preparation/artefact caveats.
- MT255: use thermal analysis and spectroscopy/surface analysis where those methods answer a distinct question.

The capstone should provide a single common dataset and require each course to make a distinct, evidence-based contribution. It must not imply that one measurement technique can establish every material property.

## 7. Assessment architecture

Recommended per-course evidence mix (adapt to official NITK assessment regulations and instructor requirements):

- **Concept and derivation:** short explanations, assumptions, governing-law derivations and diagram reading.
- **Quantitative problem solving:** unit-consistent numerical problems, multi-step balances and model selection.
- **Data/instrument interpretation:** real or carefully labelled synthetic plots, spectra, micrographs, phase diagrams and calibration records.
- **Laboratory/project work:** method, data, uncertainty, result, limitations and reproducibility.
- **Cumulative checkpoint:** 10 mixed questions that sample the full course, not ten near-identical recall items.

Do not convert the 36 exercise target into 36 MCQs by default. Use the format that assesses the capability: derivations, numerical response, diagram annotation, short answer, data interpretation, structured lab report or MCQ. Any MCQ must have a uniquely defensible answer and meaningful distractor explanations.

## 8. Authoring and verification plan

### Phase A — source lock and scope review
- Confirm the current official NITK syllabus/teaching-hour breakdown and recommended texts with the course owner. The official web pages below are the initial source baseline; if a current syllabus PDF or department notice supersedes them, record the newer source and date.
- Check the course code/title/credits against the current Semester 4 list.
- Record prerequisite assumptions and exclusions; ensure MT201/MT202 foundational material is linked, not duplicated.
- Check existing Metallurgy course branches and resource-ingestion candidates before creating new material.

### Phase B — native lesson authoring
- Add six native lesson files per course through the existing Metallurgy content pipeline only after course route/manifest ownership is approved.
- Use the current JSON lesson shape and existing lesson renderer; do not introduce another schema or renderer.
- Author the lesson before its exercises. Each exercise must be solvable from prior instruction or be labelled enrichment with a worked solution.
- Preserve stable IDs once published. Do not re-key existing MT200–MT203 records or modify their progress keys.

### Phase C — practice and worked solutions
- Author and cold-solve all worked examples and exercises independently.
- Check every numerical answer with a second calculation or executable fixture; verify dimensions, units, signs, limiting cases and stated assumptions.
- Validate spectra/phase diagrams/micrographs against the source data and identify whether figures are original, openly licensed or used under a valid permission.
- Avoid copying proprietary textbook problem statements, solutions, lecture notes, diagrams or NPTEL transcript text. Use references to learn and author original explanations/problems.

### Phase D — quality and release
- Extend the existing Metallurgy curriculum coverage/quality evidence and canonical course registration, not a second registry.
- Run focused lesson/parser/course tests, question-quality checks, the Metallurgy test suite, TypeScript and production static build.
- Inspect desktop/mobile and light/dark first-use paths, keyboard access, equation rendering, long tables and offline behaviour.
- Regenerate the Metallurgy static export through its publisher workflow; do not edit generated `metallurgy/` assets manually.
- Do not deploy to production without the normal release/freshness gate and explicit release approval.

## 9. Open decisions before calling this a final curriculum

1. Confirm that the six official NITK pages still represent the syllabus for the user's admission batch; course content can change between batches.
2. Confirm the intended depth and lab apparatus/data available for MT255 and MT256, especially the actual practical component and control-system laboratory.
3. Confirm whether the instructor expects specific ternary systems, industrial extraction routes or microscopy methods beyond those in the published descriptions.
4. Confirm which course hours are lecture/tutorial/lab and whether the 40–45 h guided Limitless target should be increased for any course. It is a supplementary guided-learning target, not a replacement for the university's contact hours.
5. Confirm whether the first native delivery should prioritise all six courses with a coherent minimum viable theory/practice layer, or complete one course to full depth before moving to the next. The intended final quality target remains the same.

## 10. Source register

### NITK course pages — primary scope authority
- MT251 Transport Phenomena: https://mme.l3.nitk.ac.in/course/transport-phenomena
- MT252 Phase Diagrams: https://mme.l3.nitk.ac.in/course/phase-diagrams
- MT253 Principles of Extractive Metallurgy: https://mme.l3.nitk.ac.in/course/principles-extractive-metallurgy
- MT254 X-ray Diffraction & Electron Microscopy: https://mme.l3.nitk.ac.in/course/x-ray-diffraction-electron-microscopy
- MT255 Instrumental Methods of Analysis: https://mme.l3.nitk.ac.in/course/instrumental-methods-analysis
- MT256 Measurements and Control: https://mme.l3.nitk.ac.in/course/measurements-and-control
- NITK MT201 Metallurgical Thermodynamics and Kinetics (prerequisite reference): https://mme.l3.nitk.ac.in/course/metallurgical-thermodynamics-and-kinetics
- NITK Materials Laboratory (practical-design reference): https://mme.l3.nitk.ac.in/course/materials-laboratory

### University / open-course references
- NPTEL Metallurgical and Materials Engineering course catalogue: https://nptel.ac.in/courses?all=1&discipline=113
- IIT Madras, *Transport Phenomena in Materials* (NPTEL course search): https://nptel.ac.in/courses?searchQuery=Transport%20Phenomena%20in%20Materials
- IIT Kanpur, *Phase Diagrams in Materials Science and Engineering* (NPTEL course search): https://nptel.ac.in/courses?searchQuery=Phase%20Diagrams%20in%20Materials%20Science
- IIT Kharagpur, *Principles of Extractive Metallurgy* (NPTEL course search): https://nptel.ac.in/courses?searchQuery=Principles%20of%20Extractive%20Metallurgy
- IIT Madras, *Material Characterization* (NPTEL course search): https://nptel.ac.in/courses?searchQuery=Material%20Characterization
- *Modern Instrumental Methods of Analysis* (NPTEL course search): https://nptel.ac.in/courses?searchQuery=Modern%20Instrumental%20Methods%20of%20Analysis
- *Measurement and Instrumentation* / *Transducers for Instrumentation* (NPTEL course search): https://nptel.ac.in/courses?searchQuery=Measurement%20and%20Instrumentation

### Discipline and software references
- International Union of Crystallography education/pamphlets: https://www.iucr.org/education/pamphlets
- pycalphad documentation: https://pycalphad.org/docs/latest/
- GSAS-II tutorials: https://advancedphotonsource.github.io/GSAS-II-tutorials/
- HyperSpy documentation: https://hyperspy.org/hyperspy-doc/current/
- GNU Octave: https://octave.org/

### Textbook baseline
The course-specific reference lists above are initial selections, not a claim that every edition is currently available for free. Use library copies or legitimately accessible editions. Do not link pirated PDFs or reproduce copyrighted chapters/problem banks.

## 11. Review record

- **Scope provenance:** six NITK course pages listed above; exact course outcomes/lecture hours require instructor confirmation.
- **External material:** NPTEL/IIT course resources, IUCr education material, recognised textbooks and open scientific software.
- **Reuse decision:** reuse existing Limitless Metallurgy lesson JSON parser, course engine, course registry, question-quality adapters, shared Studies registration and static-export workflow. No new runtime dependency is proposed.
- **Known gap:** MT251–MT256 are currently Semester 4 catalogue cards only; their native manifests, course routes, lesson files, practice banks and coverage profiles remain to be authored and validated.
- **Review status:** draft; no independent subject-matter verification has yet certified the proposed sequence, examples, exercises or assessments.
