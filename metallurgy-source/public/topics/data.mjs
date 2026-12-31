// Metallurgy topics in study order. Outside material comes first; Limitless is the backup.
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
  polymer: nptel("Science and Technology of Polymers (course)", "https://nptel.ac.in/courses/113105028"),
  strength: nptel("Strength of Materials (course)", "https://nptel.ac.in/courses/112107146"),
};

// [title, difficulty 1-5, weight 1-3, outside reading]
const COURSES = [
  ["Semester 4 · MT251 Transport Phenomena", "mt251", "/metallurgy/semester-four/mt251/", [
    ["Fluxes and conservation balances", 3, 3, [T.transport]],
    ["Momentum transport and laminar flow", 4, 3, [T.transport]],
    ["Friction losses and packed beds", 4, 2, [T.transport]],
    ["Heat transport", 3, 3, [T.transport, tlp("thermal_electrical", "Thermal and electrical conductivity")]],
    ["Mass transport and diffusion", 3, 3, [T.transport, tlp("diffusion", "Diffusion")]],
    ["Coupled transport in casting", 4, 2, [tlp("casting", "Casting"), T.transport]],
  ]],
  ["Semester 4 · MT252 Phase Diagrams", "mt252", "/metallurgy/semester-four/mt252/", [
    ["Phase rule and equilibrium", 2, 3, [tlp("phase-diagrams", "Phase diagrams and solidification"), T.phase]],
    ["Isomorphous systems and the lever rule", 2, 3, [tlp("phase-diagrams", "Phase diagrams and solidification"), tlp("solid-solutions", "Solid solutions")]],
    ["Invariant reactions and microstructure", 3, 3, [T.phase, tlp("phase-diagrams", "Phase diagrams and solidification")]],
    ["Non-equilibrium solidification", 4, 3, [tlp("solidification_alloys", "Solidification of alloys")]],
    ["Ternary phase diagrams", 4, 2, [tlp("phase3_diagrams", "Ternary phase diagrams")]],
    ["Engineering alloy systems", 3, 2, [tlp("steel", "Production and recycling of steel"), T.phase]],
  ]],
  ["Semester 4 · MT253 Extractive Metallurgy", "mt253", "/metallurgy/semester-four/mt253/", [
    ["Ores, routes and material balances", 2, 3, [T.extract]],
    ["Size reduction and beneficiation", 2, 2, [T.extract]],
    ["Roasting, calcination and smelting", 3, 3, [T.extract, tlp("ellingham_diagrams", "Ellingham diagrams")]],
    ["Aluminium and copper extraction", 3, 3, [T.nonferrous, T.extract]],
    ["Hydrometallurgy and electrowinning", 3, 3, [tlp("pourbaix", "Nernst equation and Pourbaix diagrams"), T.extract]],
    ["Nickel and sustainable flowsheets", 3, 2, [T.nonferrous, tlp("recycling-metals", "Recycling of metals")]],
  ]],
  ["Semester 4 · MT254 XRD and Electron Microscopy", "mt254", "/metallurgy/semester-four/mt254/", [
    ["Lattice planes and reciprocal space", 3, 3, [tlp("miller_indices", "Lattice planes and Miller indices"), tlp("reciprocal_lattice", "Reciprocal space")]],
    ["X-rays, Bragg law and powder geometry", 3, 3, [tlp("xray-diffraction-2", "X-ray diffraction techniques"), T.character]],
    ["Indexing and lattice parameters", 4, 3, [tlp("xray-diffraction-2", "X-ray diffraction techniques"), T.character]],
    ["Peak broadening, texture and stress", 4, 2, [tlp("crystallographic_texture", "Crystallographic texture"), T.character]],
    ["Scanning electron microscopy", 3, 3, [T.character]],
    ["Transmission electron microscopy", 5, 3, [tlp("tem", "Transmission electron microscopy"), tlp("diffraction-patterns", "Indexing electron diffraction patterns")]],
  ]],
  ["Semester 4 · MT255 Instrumental Analysis", "mt255", "/metallurgy/semester-four/mt255/", [
    ["Calibration and measurement quality", 2, 3, [T.techniques]],
    ["Thermal analysis: TGA, DTA, DSC", 3, 3, [T.techniques]],
    ["IR and UV-visible spectroscopy", 3, 2, [tlp("spectroscopy", "Spectroscopy"), T.techniques]],
    ["Atomic absorption spectroscopy", 2, 2, [T.techniques]],
    ["Surface analysis: XPS, AFM, STM", 3, 2, [tlp("afm", "Atomic force microscopy"), T.techniques]],
    ["Choosing a method and uncertainty", 3, 2, [T.techniques]],
  ]],
  ["Semester 4 · MT256 Measurements and Control", "mt256", "/metallurgy/semester-four/mt256/", [
    ["Measurement chains and uncertainty", 2, 3, [T.mechMeasure]],
    ["Pressure and flow", 3, 2, [T.mechMeasure]],
    ["Temperature and strain", 3, 3, [T.mechMeasure]],
    ["Force, torque and load cells", 3, 2, [T.mechMeasure, T.instrument]],
    ["Feedback control", 4, 3, [T.control]],
    ["Instrumentation and control loops", 4, 2, [T.control, T.instrument]],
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

export const MODULES = COURSES.map(([title, code, href, topics]) => ({
  title,
  topics: topics.map(([name, level, stars, learn], index) => ({
    id: `${code}-${index + 1}`, title: name, level, stars, learn, solve: [],
    backup: [[`${code.toUpperCase()} on Limitless: ${name}`, `${href}#${code}-${index + 1}`, "Limitless"]],
  })),
}));
