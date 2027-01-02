// Videos and reading chosen for one topic each, keyed by the topic's permanent id.
// A topic listed here uses these instead of the whole-course links in data.mjs.
const video = (title, id) => [`Video: ${title}`, `https://www.youtube.com/watch?v=${id}`, "YouTube"];
const read = (title, href, source) => [title, href, source];
const nptel = (title, path) => read(title, `https://archive.nptel.ac.in/content/storage2/courses/${path}`, "NPTEL");
const tlp = (title, slug) => read(title, `https://www.doitpoms.ac.uk/tlplib/${slug}/index.php`, "DoITPoMS, Cambridge");

export const LINKS = {
  "mt251-1": [video("Newton's law of viscosity", "KBa240ehOus"), nptel("Newton's parallel-plate experiment", "112104118/lecture-1/hyperlink/1-9a-newton-parallel-plate.htm")],
  "mt251-2": [video("Shell momentum balance", "WCsvRuG1gPk"), video("Worked example: flow in a pipe", "7iNF4QtwnZ0"),
    read("Shell balance problem with Newton's law", "https://ocw.tudelft.nl/wp-content/uploads/FFHMT_1_01_Shell_balance_problem_with_Newton_s_law.pdf", "TU Delft OpenCourseWare")],
  "mt251-3": [["Video: Flow through packed beds and the Ergun equation", "https://youtube.com/watch?pp=ygUOZXJndW4gZXF1YXRpb24%3D&v=mOSMCJ78TXc", "YouTube"],
    video("Kozeny-Carman, Burke-Plummer and Ergun for fluidization", "t61IUKWYSRI"), nptel("Packed beds notes", "103104043/lecture30/30_4.htm")],
  "mt251-7": [video("Bernoulli's equation", "Eh_XbMBDgy0"), video("Pitot-static tube with an example", "VOMO7zsvHsM"), video("Draining tank problem", "UQvic5hxsWw"),
    read("Bernoulli equation chapter", "https://eng.libretexts.org/Bookshelves/Civil_Engineering/Intermediate_Fluid_Mechanics_(Liburdy)/03:_Bernoulli_Equation", "LibreTexts")],
  "mt251-8": [video("Converging-diverging nozzles", "c9CYBZOC0KY"), video("How vacuum pumps work", "Sw0f_OdBE-E"),
    read("Converging nozzle lecture notes", "https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/CompressibleFlow_ConvergingNozzle_LectureNotes.pdf", "Purdue University")],
  "mt251-4": [video("Critical radius of insulation for cylinder and sphere", "IP_PJHmo1AQ"), nptel("Critical radius of insulation notes", "103103032/module3/lec14/2.html")],
  "mt251-9": [video("Lumped capacitance method", "T6rMS7wTzvA"), video("Semi-infinite solids", "ppoILcmza6M"), video("Explicit finite difference method", "OLDIS_nS9zs"),
    nptel("Transient conduction slides", "112108149/pdf/M5/M5TeacherSlides.pdf")],
  "mt251-10": [video("Convection and heat transfer coefficients", "uvREDOh0X2s"), video("Heat exchangers: LMTD and NTU methods", "u-Vl8f7ouI0"),
    read("Convective heat transfer notes", "https://webstor.srmist.edu.in/web_assets/downloads/2024/module-ii--convective-heat-transfer.pdf", "SRM Institute")],
  "mt251-11": [video("Radiation view factor", "CWDQHYrb4HY"), video("Radiation shields", "UKZ9RW_PP5c"), nptel("View factor notes", "103103032/module7/lec31/1.html")],
  "mt251-6": [video("Solidification and Chvorinov's rule", "QpgFc7Bm3As"), video("Total solidification time", "RGvcm8vWsI0"),
    read("Solidification heat transfer lecture", "https://www.phase-trans.msm.cam.ac.uk/abstracts/L3-5.pdf", "University of Cambridge"),
    read("Chvorinov's rule", "https://en.wikipedia.org/wiki/Chvorinov%27s_rule", "Wikipedia")],
  "mt251-12": [video("The Buckingham Pi theorem", "6kl6Ym3fqn4"), video("Dimensional analysis: eliminating units", "eRzyXg5tWzY"),
    read("Dimensional analysis and similarity", "https://www.me.psu.edu/cimbala/Learning/Fluid/Dim_anal/dim_anal.htm", "Penn State")],
  "mt251-5": [video("Fick's laws of diffusion", "IlfFodRC8qg"), video("Fick's second law and the error function", "MduTffAvQT8"), tlp("Diffusion", "diffusion")],
  "mt251-13": [video("Film, penetration and surface renewal theories", "AGNafh86Yoo"), video("Film theory", "8GOGdChOQpw"), nptel("Theories of mass transfer notes", "103103035/module3/lec5.pdf")],
  "mt252-7": [video("Hume-Rothery rules", "5yW9YnOcEpg"), video("Solid solutions", "WaYrYMoyv_c"), tlp("Solid solutions", "solid-solutions")],
  "mt252-1": [video("Unary phase diagrams and the Gibbs phase rule", "woNUlqu8ReE"), video("Phase rule for a single-component system", "8tVJxMs8fe8"), tlp("Phase diagrams and solidification", "phase-diagrams")],
  "mt252-2": [video("Lens diagrams, tie lines and the lever rule", "7E059UoPzk8"), video("How to use the lever rule", "Ujs0vlQHUTI"), tlp("Phase diagrams and solidification", "phase-diagrams")],
  "mt252-8": [video("Microstructures of eutectic alloys", "F9CqXkBq4EE"), video("Cooling curve of an off-eutectic alloy", "0D6S042QS24"), video("Al-Si alloys and eutectic modification", "5BoD5Toz9RI"), tlp("Phase diagrams and solidification", "phase-diagrams")],
  "mt252-3": [video("Congruent melting, peritectic and monotectic reactions", "WuNWLwla_dI"), video("Eutectoid and peritectoid reactions", "gDX0eyDcjSk"), tlp("Phase diagrams and solidification", "phase-diagrams")],
  "mt252-4": [video("Coring from non-equilibrium cooling", "ZSoEJRyVPOk"), video("Non-equilibrium microstructures", "p-fC5oXNOFA"), tlp("Solidification of alloys", "solidification_alloys")],
  "mt252-5": [video("The Gibbs triangle", "U-cj3pIbQoM"), video("Ternary phase diagrams", "fyJOEGTcHSM"), tlp("Ternary phase diagrams", "phase3_diagrams")],
  "mt252-9": [video("Reading ternary isothermal sections", "cZ3p3-JFhHY"), video("Reading liquidus surface projections", "_NbBcyxK0-A"), tlp("Ternary phase diagrams", "phase3_diagrams")],
  "mt252-10": [video("Ternary four-phase invariant equilibria: eutectic and peritectic reactions", "zBvY5k_mzI0"),
    read("NPTEL Lecture 54: Ternary Four Phase Equilibria – I", "https://nptel.ac.in/courses/113104068/lesson/94570", "NPTEL, IIT Kanpur — video lecture"),
    read("NPTEL course: Phase Diagrams in Materials Science and Engineering (Lecture 55)", "https://nptel.ac.in/courses/113104068?semester=jan2027", "NPTEL, IIT Kanpur — video course"),
    tlp("Ternary phase diagrams", "phase3_diagrams")],
  "mt252-6": [video("Iron-carbon phase diagram (NPTEL)", "5vaYfd0fekI"), video("Iron-carbon phase diagram, continued (NPTEL)", "njJEg60K9y0"), tlp("Production and recycling of steel", "steel")],
};
