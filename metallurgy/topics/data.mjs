// Metallurgy topics in study order. Outside material comes first; Limitless is the backup.
import { LINKS } from "./links.mjs";
import { EXTRA, PAPERS, paperLink } from "./papers.mjs";

const tlp = (slug, title) => [title, `https://www.doitpoms.ac.uk/tlplib/${slug}/index.php`, "DoITPoMS, Cambridge"];
const nptel = (title, href) => [title, href, "NPTEL"];
const course = (title, href, source) => [title, href, source];

const T = {
  transport: nptel("Transport Phenomena in Materials (course)", "https://onlinecourses.nptel.ac.in/noc24_mm02/preview"),
  phase: nptel("Phase Diagrams in Materials Science and Engineering (course)", "https://onlinecourses.nptel.ac.in/noc25_mm25/preview"),
  extract: nptel("Principles of Extractive Metallurgy (course)", "https://nptel.ac.in/courses/113105441"),
  nonferrous: nptel("Non-ferrous Extractive Metallurgy (course outline)", "https://archive.nptel.ac.in/content/syllabus_pdf/113105021.pdf"),
  character: nptel("Material Characterization (course)", "https://nptel.ac.in/courses/113106034"),
  techniques: nptel("Techniques of Materials Characterization (course)", "https://onlinecourses.nptel.ac.in/noc22_mm37/preview"),
  mechMeasure: nptel("Mechanical Measurement Systems (course)", "https://onlinecourses.nptel.ac.in/noc26_me80/preview"),
  control: nptel("Process Control and Instrumentation (course outline)", "https://archive.nptel.ac.in/content/syllabus_pdf/103105064.pdf"),
  instrument: nptel("Measurement and Instrumentation (course)", "https://nptel.ac.in/courses/108103862"),
  thermo: course("Thermodynamics of Materials (lecture notes)", "https://ocw.mit.edu/courses/3-020-thermodynamics-of-materials-spring-2021/lists/lecture-notes/", "MIT OpenCourseWare"),
  kinetics: nptel("Thermodynamics and Kinetics of Materials (course)", "https://onlinecourses.nptel.ac.in/noc23_mm48/preview"),
  physmet: nptel("Principles of Physical Metallurgy (course outline)", "https://archive.nptel.ac.in/content/syllabus_pdf/113105023.pdf"),
  nonferrousCourse: nptel("Non-ferrous Extractive Metallurgy (course)", "https://nptel.ac.in/courses/113105021"),
  polymer: nptel("Science and Technology of Polymers (course)", "https://nptel.ac.in/courses/113105028"),
  strength: nptel("Strength of Materials (course)", "https://nptel.ac.in/courses/112107146"),
};

// [title, difficulty 1-5, weight 1-3, outside reading, id number]
// Semester 4 follows the department's course plans and the 2024 and 2025 question papers:
// weight 3 = must do (asked in two or more years, or a large part of an end-semester paper).
// An id number is permanent because ticks are saved against it; new topics take the next one.
const COURSES = [
  ["Semester 4 · MT251 Transport Phenomena", "mt251", "/metallurgy/semester-four/mt251/", [
    ["Fluids, Newton's law of viscosity and fluxes", 3, 3, [T.transport], 1],
    ["Laminar flow: films, pipes and spheres", 4, 3, [T.transport], 2],
    ["Friction factor, packed beds and fluidized beds", 4, 3, [T.transport], 3],
    ["Bernoulli's equation: Pitot tubes, ladles and pumps", 3, 3, [T.transport], 7],
    ["Compressible flow, nozzles and vacuum pumps", 4, 3, [T.transport], 8],
    ["Steady heat conduction and critical insulation thickness", 3, 3, [T.transport, tlp("thermal_electrical", "Thermal and electrical conductivity")], 4],
    ["Unsteady conduction: lumped, semi-infinite and finite difference", 4, 3, [T.transport], 9],
    ["Convection and heat exchangers", 4, 3, [T.transport], 10],
    ["Radiation, view factors and shields", 4, 3, [T.transport], 11],
    ["Solidification heat transfer and Chvorinov's rule", 4, 3, [tlp("casting", "Casting"), T.transport], 6],
    ["Dimensionless numbers and similarity criteria", 3, 3, [T.transport], 12],
    ["Diffusion: steady and unsteady (Fick's laws)", 3, 3, [T.transport, tlp("diffusion", "Diffusion")], 5],
    ["Mass transfer coefficients and their models", 4, 3, [T.transport], 13],
  ]],
  ["Semester 4 · MT252 Phase Diagrams", "mt252", "/metallurgy/semester-four/mt252/", [
    ["Solid solutions, Hume-Rothery rules and ordering", 2, 3, [tlp("solid-solutions", "Solid solutions"), T.phase], 7],
    ["Phase rule, equilibrium and one-component diagrams", 2, 3, [tlp("phase-diagrams", "Phase diagrams and solidification"), T.phase], 1],
    ["Isomorphous systems, lever rule and cooling curves", 2, 3, [tlp("phase-diagrams", "Phase diagrams and solidification"), tlp("solid-solutions", "Solid solutions")], 2],
    ["Eutectic systems: freezing, microstructure and modification", 3, 3, [tlp("phase-diagrams", "Phase diagrams and solidification"), T.phase], 8],
    ["Peritectic, monotectic and eutectoid reactions", 3, 3, [T.phase, tlp("phase-diagrams", "Phase diagrams and solidification")], 3],
    ["Non-equilibrium solidification and coring", 4, 3, [tlp("solidification_alloys", "Solidification of alloys")], 4],
    ["Ternary diagrams: Gibbs triangle, tie triangles and freezing", 4, 3, [tlp("phase3_diagrams", "Ternary phase diagrams")], 5],
    ["Ternary isothermal sections and liquidus projections", 4, 3, [tlp("phase3_diagrams", "Ternary phase diagrams")], 9],
    ["Ternary four-phase (invariant) reactions", 5, 3, [tlp("phase3_diagrams", "Ternary phase diagrams")], 10],
    ["Iron-carbon and other engineering alloys", 3, 2, [tlp("steel", "Production and recycling of steel"), T.phase], 6],
  ]],
  ["Semester 4 · MT253 Extractive Metallurgy", "mt253", "/metallurgy/semester-four/mt253/", [
    ["Ores, routes and charge calculations", 2, 3, [T.extract], 1],
    ["Size reduction and beneficiation", 2, 3, [T.extract], 2],
    ["Roasting, smelting, converting and predominance diagrams", 3, 3, [T.extract, tlp("ellingham_diagrams", "Ellingham diagrams")], 3],
    ["Leaching, electrowinning and molten salt electrolysis", 3, 3, [tlp("pourbaix", "Nernst equation and Pourbaix diagrams"), T.extract], 5],
    ["Aluminium and copper extraction", 3, 3, [T.nonferrousCourse, T.extract], 4],
    ["Magnesium extraction", 3, 3, [T.nonferrousCourse, T.nonferrous], 7],
    ["Lead and zinc extraction, including the ISP furnace", 3, 3, [T.nonferrousCourse, T.nonferrous], 8],
    ["Refining of crude metals", 3, 3, [T.nonferrousCourse, T.extract], 9],
    ["Nickel, energy use and sustainable flowsheets", 3, 3, [T.nonferrous, tlp("recycling-metals", "Recycling of metals")], 6],
  ]],
  ["Semester 4 · MT254 XRD and Electron Microscopy", "mt254", "/metallurgy/semester-four/mt254/", [
    ["X-ray production, spectra, absorption and filters", 3, 3, [tlp("xray-diffraction-2", "X-ray diffraction techniques"), T.character], 7],
    ["Lattice planes, d-spacing and reciprocal space", 3, 3, [tlp("miller_indices", "Lattice planes and Miller indices"), tlp("reciprocal_lattice", "Reciprocal space")], 1],
    ["Bragg's law and powder diffraction", 3, 3, [tlp("xray-diffraction-2", "X-ray diffraction techniques"), T.character], 2],
    ["Structure factor and peak intensity", 4, 3, [tlp("xray-diffraction-2", "X-ray diffraction techniques"), T.character], 8],
    ["Indexing patterns and lattice parameters", 4, 3, [tlp("xray-diffraction-2", "X-ray diffraction techniques"), T.character], 3],
    ["Peak broadening, grain size, texture and stress", 4, 3, [tlp("crystallographic_texture", "Crystallographic texture"), T.character], 4],
    ["Identifying phases and measuring how much of each", 3, 3, [T.character], 9],
    ["Scanning electron microscopy", 3, 3, [T.character], 5],
    ["Transmission electron microscopy", 5, 3, [tlp("tem", "Transmission electron microscopy"), tlp("diffraction-patterns", "Indexing electron diffraction patterns")], 6],
  ]],
  ["Semester 4 · MT255 Instrumental Analysis", "mt255", "/metallurgy/semester-four/mt255/", [
    ["Thermal analysis: TGA and DSC", 3, 3, [T.techniques], 2],
    ["FTIR and UV-visible spectroscopy", 3, 3, [tlp("spectroscopy", "Spectroscopy"), T.techniques], 3],
    ["Dynamic mechanical analysis (DMA)", 3, 3, [course("Dynamic mechanical analysis", "https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Physical_Methods_in_Chemistry_and_Nano_Science_(Barron)/02%3A_Physical_and_Thermal_Analysis/2.10%3A_Dynamic_Mechanical_Analysis", "LibreTexts"), course("Basics of DMA", "https://wiki.anton-paar.com/en/basics-of-dynamic-mechanical-analysis-dma/", "Anton Paar")], 7],
    ["Surface analysis: AFM, STM and XPS", 3, 3, [tlp("afm", "Atomic force microscopy"), T.techniques], 5],
    ["Polymer blends and proteins: combining TGA, DSC and FTIR", 4, 3, [T.techniques, T.polymer], 8],
    ["Calibration and measurement quality", 2, 1, [T.techniques], 1],
    ["Atomic absorption spectroscopy", 2, 1, [T.techniques], 4],
    ["Choosing a method and uncertainty", 3, 1, [T.techniques], 6],
  ]],
  ["Semester 4 · MT256 Measurements and Control", "mt256", "/metallurgy/semester-four/mt256/", [
    ["Accuracy, precision, calibration and statistics", 2, 3, [T.mechMeasure], 1],
    ["Time response of instruments and time constant", 3, 3, [T.mechMeasure, T.instrument], 7],
    ["Pressure gauges (Bourdon, McLeod) and flow", 3, 3, [T.mechMeasure], 2],
    ["Temperature (thermocouple, pyrometer) and strain", 3, 3, [T.mechMeasure], 3],
    ["Force, torque and load cells", 3, 2, [T.mechMeasure, T.instrument], 4],
    ["Feedback control: open loop, closed loop, ON-OFF and proportional", 4, 3, [T.control], 5],
    ["Instrumentation and control loops", 4, 1, [T.control, T.instrument], 6],
    ["Mechanical and electrical analogies", 3, 2, [T.control, T.instrument], 8],
  ]],
  ["Semester 3 · MT201 Thermodynamics", "mt201", "/metallurgy/mt201/", [
    ["Systems, temperature and the first law", 2, 3, [T.thermo]],
    ["Enthalpy, heat capacity and thermochemistry", 2, 3, [T.thermo]],
    ["Entropy: second and third laws", 3, 3, [T.thermo]],
    ["Free energy and chemical potential", 4, 3, [T.thermo]],
    ["Solutions and phase equilibria", 4, 3, [T.thermo, tlp("solid-solutions", "Solid solutions")]],
    ["Ellingham diagrams and gases in metals", 3, 3, [tlp("ellingham_diagrams", "Ellingham diagrams")]],
    ["Electrochemical thermodynamics and kinetics", 3, 2, [tlp("pourbaix", "Nernst equation and Pourbaix diagrams"), T.kinetics]],
  ]],
  ["Semester 3 · MT202 Physical Metallurgy", "mt202", "/metallurgy/mt202/", [
    ["Bonding and structure of metals", 2, 3, [tlp("atomic-scale-structure", "Atomic scale structure of materials"), tlp("crystallography3", "Crystallography")]],
    ["Solidification and alloys", 3, 3, [tlp("solidification_alloys", "Solidification of alloys"), T.physmet]],
    ["Crystal defects", 3, 3, [tlp("dislocations", "Introduction to dislocations")]],
    ["Plastic deformation and strengthening", 4, 3, [tlp("slip", "Slip in single crystals"), tlp("work_harden", "Mechanisms of plasticity")]],
    ["Diffusion", 3, 3, [tlp("diffusion", "Diffusion")]],
  ]],
  ["Semester 3 · MT203 Polymers", "mt203", "/metallurgy/mt203/", [
    ["Basics, classification and architecture", 1, 3, [tlp("polymerbasics", "Polymer basics"), T.polymer]],
    ["Polymerisation and molecular weight", 3, 3, [T.polymer]],
    ["Crystallinity and thermal transitions", 3, 3, [tlp("polymers", "Crystallinity in polymers"), tlp("glass-transition", "The glass transition in polymers")]],
    ["Industrial polymers and processing", 2, 2, [T.polymer]],
    ["Mechanical and viscoelastic properties", 3, 2, [tlp("stiffness-of-rubber", "The stiffness of rubber"), T.polymer]],
  ]],
  ["Semester 3 · MT200 Testing of Materials", "mt200", "/metallurgy/mt200/", [
    ["Tensile and hardness testing", 2, 3, [tlp("mechanical_testing_metals", "Mechanical testing of metals")]],
    ["Fracture and toughness", 3, 3, [tlp("brittle_fracture", "Brittle fracture"), tlp("toughen", "Toughening of materials")]],
    ["Creep", 3, 2, [tlp("creep", "Creep deformation of metals")]],
  ]],
  ["Semester 3 · WO200 Mechanics of Materials", "wo200", "/metallurgy/wo200/", [
    ["Beam statics and diagrams", 2, 3, [tlp("beam_bending", "Bending and torsion of beams"), T.strength]],
    ["Bending and shear stress", 3, 3, [tlp("beam_bending", "Bending and torsion of beams"), T.strength]],
    ["Deflection of beams", 4, 3, [T.strength]],
    ["Torsion of shafts", 3, 2, [tlp("beam_bending", "Bending and torsion of beams"), T.strength]],
    ["Stress transformation and Mohr's circle", 4, 3, [tlp("metal-forming-1", "Stress analysis and Mohr's circle")]],
  ]],
];

// Topics with a matching lesson on the Limitless course page (#code-number).
const LESSONS = { mt251: 6, mt252: 6, mt253: 6, mt254: 6, mt255: 6, mt256: 6 };

export const MODULES = COURSES.map(([title, code, href, topics]) => ({
  title,
  papers: [...(PAPERS[code] ?? []).map(([, label, , id]) => [label, paperLink(id)]), ...(EXTRA[code] ?? []).map(([label, id]) => [label, paperLink(id)])],
  topics: topics.map(([name, level, stars, learn, number], index) => {
    const n = number ?? index + 1;
    return {
      id: `${code}-${n}`, title: name, level, stars, learn: LINKS[`${code}-${n}`] ?? learn, solve: [],
      must: code in LESSONS && stars === 3,
      asked: (PAPERS[code] ?? []).filter((paper) => paper[4].includes(n)).map(([, label, , id]) => [label, paperLink(id)]),
      backup: n <= (LESSONS[code] ?? Infinity) ? [[`${code.toUpperCase()} on Limitless: ${name}`, `${href}#${code}-${n}`, "Limitless"]] : undefined,
    };
  }),
}));
