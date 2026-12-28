export interface SemesterCourseTopic {
  id: string;
  title: string;
}
export interface SemesterCourseSection {
  code: string;
  title: string;
  contactHours: string;
  credits: number;
  topics: readonly SemesterCourseTopic[];
}

/**
 * Semester 4 course outline and display metadata.
 * The detailed course content is loaded from the generated lesson bundles.
 */
/** Cohort applicability for this authored course set; keep visible on both index and direct course routes. */
export const SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE =
  "Provisional 2025 NITK curriculum track — awaiting independent academic review. Use only if your admission-batch regulations follow the 2025 curriculum; this is not the Semester 4 plan for students admitted from AY 2026–27.";

export const SEMESTER_FOUR_COURSES = [
  {
    code: "MT251", title: "Transport Phenomena", contactHours: "3–1–0", credits: 4,
    topics: [
      { id: "l1", title: "Transport properties, fluxes and conservation balances" },
      { id: "l2", title: "Momentum transport and laminar Newtonian flow" },
      { id: "l3", title: "Engineering flow systems, friction losses and packed beds" },
      { id: "l4", title: "Heat transport — conduction, convection and radiation" },
      { id: "l5", title: "Mass transport — diffusion, convection and interfacial transfer" },
      { id: "l6", title: "Coupled transport in casting and metallurgical processes" },
    ],
  },
  {
    code: "MT252", title: "Phase Diagrams", contactHours: "3–1–0", credits: 4,
    topics: [
      { id: "l1", title: "Components, phases, Gibbs phase rule and equilibrium" },
      { id: "l2", title: "Binary isomorphous systems and the lever rule" },
      { id: "l3", title: "Binary invariant reactions and microstructure formation" },
      { id: "l4", title: "Non-equilibrium solidification and solid-state transformations" },
      { id: "l5", title: "Ternary phase diagrams and composition geometry" },
      { id: "l6", title: "Engineering alloy systems and phase-diagram determination" },
    ],
  },
  {
    code: "MT253", title: "Principles of Extractive Metallurgy", contactHours: "3–1–0", credits: 4,
    topics: [
      { id: "l1", title: "Ore characterisation, extraction routes and material balances" },
      { id: "l2", title: "Liberation, size reduction and physical beneficiation" },
      { id: "l3", title: "Pyrometallurgical foundations — combustion, roasting, calcination and smelting" },
      { id: "l4", title: "Major non-ferrous extraction routes — aluminium and copper" },
      { id: "l5", title: "Hydrometallurgy, solution purification and electrowinning" },
      { id: "l6", title: "Nickel extraction, process selection and sustainable flowsheets" },
    ],
  },
  {
    code: "MT254", title: "X-ray Diffraction & Electron Microscopy", contactHours: "3–1–0", credits: 4,
    topics: [
      { id: "l1", title: "Crystal geometry, lattice planes and reciprocal-space foundations" },
      { id: "l2", title: "X-ray production, Bragg diffraction and powder geometry" },
      { id: "l3", title: "Powder diffraction, indexing and lattice parameters" },
      { id: "l4", title: "Phase identification, peak broadening, texture and residual stress" },
      { id: "l5", title: "Scanning electron microscopy and microanalysis" },
      { id: "l6", title: "Transmission electron microscopy and electron diffraction" },
    ],
  },
  {
    code: "MT255", title: "Instrumental Methods of Analysis", contactHours: "3–0–1", credits: 4,
    topics: [
      { id: "l1", title: "Analytical questions, calibration and measurement quality" },
      { id: "l2", title: "Thermal analysis — TGA, DTA and DSC" },
      { id: "l3", title: "Molecular spectroscopy — infrared and ultraviolet-visible methods" },
      { id: "l4", title: "Atomic absorption spectroscopy and elemental concentration" },
      { id: "l5", title: "Surface analysis — XPS, AFM and STM" },
      { id: "l6", title: "Analytical method selection, calibration and uncertainty" },
    ],
  },
  {
    code: "MT256", title: "Measurements and Control", contactHours: "3–0–0", credits: 3,
    topics: [
      { id: "l1", title: "Measurement chains, calibration and uncertainty" },
      { id: "l2", title: "Pressure and flow measurement" },
      { id: "l3", title: "Temperature and strain measurement in metallurgical systems" },
      { id: "l4", title: "Force, torque, load cells and process-variable measurement" },
      { id: "l5", title: "Feedback control — dynamic response and controller action" },
      { id: "l6", title: "Integrated process instrumentation and control-loop evaluation" },
    ],
  },
] as const satisfies readonly SemesterCourseSection[];
