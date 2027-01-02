"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SiteHeader from "../platform/SiteHeader";
import { loadTheme, saveTheme } from "../lib/progress";

type CourseLink = { label: string; href: string; kind?: "internal" | "external" };
type LearningResource = { title: string; provider: string; format: "Video course" | "Individual lecture" | "Course syllabus" | "Lecture notes" | "Problem sets" | "Assessment materials" | "Reference" | "Dataset / software"; href: string; coverage: string; subtopics?: string[]; access?: string; verification?: string };
type StudyUnit = {
  number: string;
  title: string;
  question: string;
  startHref: string;
  startLabel: string;
  startExternal?: boolean;
  coverage: string;
  courses: CourseLink[];
  resources: LearningResource[];
  prerequisites: string;
  lesson: { heading: string; paragraphs: string[]; equations?: string[]; worked?: string; check: string[] };
  deliverable: string;
};

const UNITS: StudyUnit[] = [
  {
    number: "01",
    title: "Atomic structure, crystals and defects",
    question: "Why do materials have the properties they do?",
    startHref: "/mt202/?chapter=ch01",
    startLabel: "Open the first MT202 lesson",
    coverage: "Strong native coverage exists in MT202 chapters 1, 2 and 5–7. Use the lessons first, then test the concepts with the chapter questions.",
    courses: [
      { label: "MT202 · Atomic bonding", href: "/mt202/?chapter=ch01" },
      { label: "MT202 · Crystal structures", href: "/mt202/?chapter=ch02" },
      { label: "MT202 · Crystal defects", href: "/mt202/?chapter=ch05" },
      { label: "MT202 · Plastic deformation", href: "/mt202/?chapter=ch06" },
      { label: "MT202 · Strengthening", href: "/mt202/?chapter=ch07" },
      { label: "NPTEL · Materials Science and Engineering", href: "https://nptel.ac.in/courses/113107078", kind: "external" }
    ],
    resources: [
      { title: "Materials Science and Engineering", provider: "NPTEL · IIT Roorkee", format: "Video course", href: "https://nptel.ac.in/courses/113107078", coverage: "Crystal structures, Miller indices, defects, diffusion, phase diagrams, mechanical properties and strengthening." },
      { title: "Structure of Materials", provider: "NPTEL · IIT Kanpur", format: "Video course", href: "https://nptel.ac.in/courses/113104014", coverage: "45 lectures on crystal geometry, symmetry, lattices, defects, diffusion, phase diagrams and transformations." },
      { title: "Defects in Crystals", provider: "University of Kiel · Prof. Helmut Föll", format: "Reference", href: "https://www.tf.uni-kiel.de/matwis/amat/def_en/overview_main.html", coverage: "Open lecture text on point defects, dislocations, stacking faults, grain boundaries, defect interactions and experimental observation." },
    ],
    prerequisites: "Basic atomic structure, vectors and elementary mechanics.",
    lesson: {
      heading: "From a crystal lattice to engineering strength",
      paragraphs: [
        "A crystal is a periodic arrangement of lattice points with a basis of atoms attached to each point. The unit cell is a compact description of that periodicity; it is not a tiny isolated block physically repeated with empty gaps. BCC, FCC and HCP differ in coordination, packing and available slip systems, so they do not deform in the same way.",
        "Real crystals are not perfect. Vacancies and interstitials are point defects; dislocations are line defects; grain boundaries and phase interfaces are planar defects. These are not merely imperfections to remove. Diffusion requires point defects, plastic deformation is carried by dislocations, and grain boundaries can impede dislocation motion.",
        "Plastic slip occurs when a dislocation moves on a crystallographic plane and direction. A material can therefore deform at stresses far below the theoretical strength of a perfect crystal. Alloying, precipitates, solute atoms, work hardening and grain refinement increase the obstacles encountered by dislocations.",
        "This is the central structure–property idea: processing changes the defect and phase structure; that microstructure controls the measured properties. A useful explanation must name the mechanism, not just state that a treatment makes the material stronger."
      ],
      equations: [
        "Hall–Petch:  σ_y = σ_0 + k_y d^(−1/2)",
        "Resolved shear stress:  τ_R = σ cos φ cos λ"
      ],
      worked: "Suppose a steel's mean grain diameter is reduced from 100 μm to 25 μm. The Hall–Petch increment above σ₀ is proportional to d^(−1/2), so it doubles: √(100/25) = 2. This does not mean the total yield strength doubles; only the grain-size-dependent increment doubles.",
      check: [
        "Why can FCC metals often accommodate more independent slip than HCP metals at room temperature?",
        "Explain why grain refinement can raise yield strength while still improving resistance to cleavage in many alloys.",
        "Distinguish a vacancy, a dislocation and a grain boundary by dimensionality and physical role."
      ]
    },
    deliverable: "Draw BCC, FCC and HCP unit cells; tabulate atoms per cell, coordination number, packing factor and common slip systems. Then explain one strengthening mechanism as a dislocation-obstacle problem."
  },
  {
    number: "02",
    title: "Thermodynamics and phase equilibria",
    question: "Which phases are stable, and what drives a reaction?",
    startHref: "/mt201/?chapter=ch08",
    startLabel: "Practise the related MT201 questions",
    coverage: "MT201 already has a 17-chapter, 379-question bank but does not yet ship native theory lessons. The study notes here establish the core; use the question bank after each topic and NPTEL for full lecture depth. MT252 is in the NITK catalogue but has no separate live course route in Limitless yet.",
    courses: [
      { label: "MT201 · Free energy and potentials", href: "/mt201/?chapter=ch08" },
      { label: "MT201 · Chemical potential and activity", href: "/mt201/?chapter=ch09" },
      { label: "MT201 · Solution thermodynamics", href: "/mt201/?chapter=ch10" },
      { label: "MT201 · Ellingham diagrams", href: "/mt201/?chapter=ch11" },
      { label: "MT201 · Phase equilibria", href: "/mt201/?chapter=ch12" },
      { label: "NPTEL · Phase Diagrams in Materials Science and Engineering", href: "https://nptel.ac.in/courses/113104068", kind: "external" }
    ],
    resources: [
      { title: "Phase Diagrams in Materials Science and Engineering", provider: "NPTEL · IIT Kanpur", format: "Video course", href: "https://nptel.ac.in/courses/113104068", coverage: "Free-energy formalism, chemical potential, phase rule, lever rule, binary and ternary equilibria, solidification and microstructure." },
      { title: "Materials Science and Engineering", provider: "NPTEL · IIT Roorkee", format: "Video course", href: "https://nptel.ac.in/courses/113107078", coverage: "Phase-diagram and heat-treatment lectures, including Gibbs phase rule, lever rule and Fe–C equilibria." },
    ],
    prerequisites: "MT202 atomic bonding and crystal structure; calculus, logarithms and partial derivatives.",
    lesson: {
      heading: "Use Gibbs energy to reason about stability",
      paragraphs: [
        "For a closed system at constant temperature and pressure, the direction of spontaneous change is governed by Gibbs free energy. Enthalpy favours lower-energy bonding arrangements; entropy favours a larger number of accessible microscopic arrangements. Temperature controls their competition.",
        "At fixed T and P, a process is thermodynamically favourable when ΔG is negative. Equilibrium is reached at the minimum Gibbs energy subject to the conserved quantities and constraints. A negative ΔG says a process is allowed by thermodynamics; it does not say that it will proceed quickly. Kinetics supplies the rate.",
        "For a component i in a phase, chemical potential μᵢ is its partial molar Gibbs energy. At equilibrium, each component has equal chemical potential across phases in which it can transfer. This is the thermodynamic statement behind phase coexistence and partitioning.",
        "A phase diagram is a map of equilibrium states, not a picture of the microstructure's transformation path. The lever rule gives phase fractions in a two-phase region after the phases and tie-line endpoints have been identified. It does not give the rate, grain size or morphology."
      ],
      equations: [
        "G = H − TS",
        "dG = V dP − S dT + Σ μᵢ dnᵢ",
        "For a binary α + β field:  f_α = (C_β − C₀)/(C_β − C_α),   f_β = (C₀ − C_α)/(C_β − C_α)",
        "Gibbs phase rule:  F = C − P + 2  (non-reactive system)"
      ],
      worked: "A binary alloy at C₀ = 40 wt% B lies in an α + β field with tie-line endpoints Cα = 20 wt% B and Cβ = 70 wt% B. The lever rule gives fα = (70−40)/(70−20) = 0.60 and fβ = 0.40. These are mass fractions under the stated composition convention.",
      check: [
        "Why does ΔG < 0 not guarantee a fast reaction?",
        "What equality must hold for component chemical potential across two coexisting phases at equilibrium?",
        "In a lever-rule calculation, what do the tie-line endpoints represent, and why are the opposite arm lengths used?"
      ]
    },
    deliverable: "Read one binary phase diagram without notes: identify phases, degrees of freedom, tie-line compositions, phase fractions and the invariant reaction. Then explain how the Fe–Fe₃C diagram guides steel heat treatment."
  },
  {
    number: "03",
    title: "Diffusion, kinetics and phase transformations",
    question: "How fast does a material move towards a new state?",
    startHref: "/mt202/?chapter=ch03",
    startLabel: "Open the MT202 solidification lesson",
    coverage: "MT202 has native lessons on solidification and diffusion. NITK lists MT301 Heat Treatment and MT403 Phase Transformations; those subjects do not yet have dedicated in-app course routes.",
    courses: [
      { label: "MT202 · Solidification", href: "/mt202/?chapter=ch03" },
      { label: "MT202 · Diffusion", href: "/mt202/?chapter=ch08" },
      { label: "MT201 · Metallurgical kinetics", href: "/mt201/?chapter=ch16" },
      { label: "NPTEL · Phase Transformations and Heat Treatment", href: "https://nptel.ac.in/courses/113101003", kind: "external" },
      { label: "GATE MT · Official syllabus", href: "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/MT_GATE2027_Syllabus.pdf", kind: "external" }
    ],
    resources: [
      { title: "Diffusion in Solids", provider: "NPTEL · IIT Hyderabad", format: "Video course", href: "https://nptel.ac.in/courses/113106635", coverage: "Fick’s laws and their solutions, Laplace-transform methods, atomic diffusion mechanisms, temperature and pressure effects, and diffusion-profile modelling with Scilab." },
      { title: "Phase Transformations and Heat Treatment", provider: "NPTEL · IIT Bombay", format: "Video course", href: "https://nptel.ac.in/courses/113101003", coverage: "31 archived lessons on phase transformations and heat-treatment concepts." },
      { title: "Structure of Materials", provider: "NPTEL · IIT Kanpur", format: "Video course", href: "https://nptel.ac.in/courses/113104014", coverage: "Diffusion in solids, phase diagrams and phase-transformation lecture sequence." },
    ],
    prerequisites: "Chemical potential and free-energy driving force; derivatives, exponentials and differential equations.",
    lesson: {
      heading: "Separate the driving force from the rate",
      paragraphs: [
        "Thermodynamics identifies the stable state. Kinetics explains how the system approaches it. A transformation can have a large driving force and still be slow when atomic mobility is low or an interface barrier is large.",
        "Diffusion is transport driven by gradients in chemical potential; in the simplest idealised case it is approximated by Fick's laws. The diffusivity is strongly temperature-dependent, which is why a modest temperature increase can change homogenisation or carburising time substantially.",
        "Nucleation and growth compete. Creating an interface costs energy, so a small embryo may shrink even when the new phase is stable. Once a critical size is exceeded, growth lowers total free energy. Heterogeneous nucleation reduces the interface penalty and is common in practical materials.",
        "For many isothermal transformations, the JMAK/Avrami form is a useful empirical model. Its exponent is not a universal material constant: it depends on nucleation history, growth geometry and assumptions. Fit it only after checking the physical meaning and the data range."
      ],
      equations: [
        "Arrhenius diffusivity:  D = D₀ exp(−Q/RT)",
        "Fick's first law:  J = −D ∂c/∂x",
        "Fick's second law (constant D):  ∂c/∂t = D ∂²c/∂x²",
        "JMAK form:  X(t) = 1 − exp(−k tⁿ)"
      ],
      worked: "If the diffusion length is estimated by x ~ √(Dt), doubling the target diffusion distance requires approximately four times the time at unchanged temperature and diffusivity. This is a scaling estimate, not a substitute for solving the actual boundary-value problem.",
      check: [
        "Give one example where equilibrium predicts a stable phase but kinetics delays its formation.",
        "Why does increasing temperature usually accelerate diffusion so strongly?",
        "What physical mechanisms can change the Avrami exponent n?"
      ]
    },
    deliverable: "Reproduce one published transformation curve, fit an appropriate kinetic model, report parameter uncertainty and test the fit on data not used for parameter estimation."
  },
  {
    number: "04",
    title: "Mechanical behaviour, testing and failure",
    question: "How does a component respond to load and why does it fail?",
    startHref: "/mt200/",
    startLabel: "Open Testing of Materials",
    coverage: "Testing of Materials (MT200) and Mechanics of Materials (WO200) are already available in Limitless. Fatigue/fracture/creep (MT306) and Fracture of Engineering Materials (MT410) are in the NITK catalogue but not separate in-app courses.",
    courses: [
      { label: "MT200 · Testing of Materials", href: "/mt200/" },
      { label: "WO200 · Mechanics of Materials", href: "/wo200/" },
      { label: "MT202 · Plastic deformation", href: "/mt202/?chapter=ch06" },
      { label: "MT202 · Strengthening mechanisms", href: "/mt202/?chapter=ch07" },
      { label: "NPTEL · Mechanical Behaviour of Materials (Part I)", href: "https://nptel.ac.in/courses/113104104", kind: "external" }
    ],
    resources: [
      { title: "Materials Science and Engineering", provider: "NPTEL · IIT Roorkee", format: "Video course", href: "https://nptel.ac.in/courses/113107078", coverage: "Mechanical properties, elastic/plastic deformation, engineering and true stress–strain, strengthening, fracture and fatigue." },
      { title: "Mechanical Behaviour of Materials (Part I)", provider: "NPTEL · IIT Kanpur", format: "Video course", href: "https://nptel.ac.in/courses/113104104", coverage: "45 lectures covering stress and strain tensors, Mohr’s circle, viscoelasticity, tensile testing, yield criteria, plasticity, dislocation theory, strengthening mechanisms, hardness and impact testing, and the mechanical behaviour of composites." },
    ],
    prerequisites: "Stress and strain, crystal defects, dislocation motion and elementary mechanics.",
    lesson: {
      heading: "Read a stress–strain curve as a sequence of mechanisms",
      paragraphs: [
        "Engineering stress is load divided by original cross-sectional area; engineering strain is extension divided by original gauge length. In the initial linear elastic region, the slope is Young's modulus. Yielding marks the onset of significant permanent deformation; the ultimate tensile strength is the maximum engineering stress, not the fracture stress.",
        "After necking begins, engineering stress falls because it continues to use the original area. True stress uses instantaneous area and is therefore needed when interpreting large plastic deformation. Always state which convention a graph uses.",
        "Fracture is controlled by flaws, local stress concentration, constraint, temperature and loading rate as well as nominal strength. Fatigue is damage under cyclic loading, often below the monotonic yield stress. Creep is time-dependent deformation under sustained load, especially important at elevated temperature.",
        "A good failure analysis begins with evidence: fracture surface, microstructure, composition, process history, loading and environment. Do not infer a root cause from a single photograph or one mechanical test."
      ],
      equations: [
        "Engineering stress:  σ_eng = F/A₀",
        "Engineering strain:  ε_eng = (L − L₀)/L₀",
        "Elastic modulus:  E = dσ/dε  (linear elastic region)",
        "True stress:  σ_true = F/Aᵢ"
      ],
      worked: "A specimen of original area 50 mm² carries 10 kN. Its engineering stress is 10,000 N / 50 mm² = 200 N/mm² = 200 MPa. The unit conversion follows because 1 N/mm² = 1 MPa.",
      check: [
        "Why can engineering stress decrease after necking even while the local material continues to work harden?",
        "Distinguish fatigue, creep and monotonic overload by loading history.",
        "List the evidence needed before attributing a fracture to hydrogen embrittlement."
      ]
    },
    deliverable: "Prepare a one-page failure-analysis report from a published case: evidence, candidate mechanisms, discriminating tests, root-cause confidence and prevention."
  },
  {
    number: "05",
    title: "Extractive metallurgy and process engineering",
    question: "How do we obtain metals and manufacture useful shapes?",
    startHref: "https://nptel.ac.in/courses/113105441",
    startLabel: "Open the NPTEL extractive metallurgy course",
    startExternal: true,
    coverage: "The NITK PDF lists the relevant programme courses, but these do not yet have dedicated native course routes in Limitless. Use the official course catalogue and current NPTEL course pages rather than treating the route as already taught here.",
    courses: [
      { label: "NPTEL · Principles of Extractive Metallurgy (IIT Kharagpur)", href: "https://nptel.ac.in/courses/113105441", kind: "external" },
      { label: "NPTEL · Ironmaking and Steelmaking (IIT Kharagpur)", href: "https://nptel.ac.in/courses/113105098", kind: "external" },
      { label: "NPTEL · Transport Phenomena in Materials (IIT Madras archive)", href: "https://nptel.ac.in/courses/112106237", kind: "external" },
      { label: "MT201 · Ellingham diagrams and reduction", href: "/mt201/?chapter=ch11" },
      { label: "MT202 · Solidification", href: "/mt202/?chapter=ch03" }
    ],
    resources: [
      { title: "Principles of Extractive Metallurgy", provider: "NPTEL · IIT Kharagpur", format: "Video course", href: "https://nptel.ac.in/courses/113105441", coverage: "Mineral beneficiation, unit operations and processes, extraction and refining of metals." },
      { title: "Ironmaking and Steelmaking", provider: "NPTEL · IIT Kharagpur", format: "Video course", href: "https://nptel.ac.in/courses/113105098", coverage: "Archived lecture series on ironmaking, steelmaking and process fundamentals." },
      { title: "Transport Phenomena in Materials", provider: "NPTEL · IIT Madras", format: "Video course", href: "https://nptel.ac.in/courses/112106237?semester=jan2027&tab=lessons", coverage: "Materials-focused momentum, heat and mass transfer. The course page lists 33 recordings from an earlier offering, plus slides and transcripts; the current course schedule may differ.", subtopics: ["Momentum transfer: balances, Navier–Stokes and simple flows", "Momentum transfer: pipe flow, porous media and friction factors", "Heat transfer: steady and transient conduction", "Heat transfer: convection and empirical correlations", "Mass transfer: diffusion and solute transfer", "Mass transfer: convective correlations and similarity"], access: "Free to learn; earlier recordings available", verification: "Course page and 33-lesson listing checked; individual video playback not tested." },
      { title: "Transport Phenomena in Materials Engineering — Lecture Notes", provider: "MIT OpenCourseWare · 3.185", format: "Lecture notes", href: "https://ocw.mit.edu/courses/3-185-transport-phenomena-in-materials-engineering-fall-2003/pages/lecture-notes/", coverage: "Lecture-note index explicitly lists steady and unsteady diffusion, multilayer heat conduction, finite differences, phase change, radiation, Newtonian fluids, Navier–Stokes, drag on a sphere, boundary layers, turbulence and coupled heat/mass transfer.", subtopics: ["Momentum transfer: Newtonian flow, Navier–Stokes and sphere drag", "Momentum transfer: boundary layers and turbulent flow", "Heat transfer: multilayer conduction and finite differences", "Heat transfer: phase change and radiation", "Mass transfer: steady and unsteady diffusion", "Mass transfer: coupled fluids, heat and mass transfer"], access: "Open course materials", verification: "Lecture-note contents page checked; course is Fall 2003." },
      { title: "Transport Phenomena in Materials Engineering — Problem Sets", provider: "MIT OpenCourseWare · 3.185", format: "Problem sets", href: "https://ocw.mit.edu/courses/3-185-transport-phenomena-in-materials-engineering-fall-2003/download/", coverage: "Course download index lists problem-set PDFs and some corresponding solution files. Individual questions have not yet been mapped to MT251 subtopics.", subtopics: ["Momentum transfer: transport problem-solving practice", "Heat transfer: conduction and phase-change problem-solving", "Mass transfer: diffusion problem-solving"], access: "Open course materials", verification: "Course download index checked; individual problems and solution coverage not yet indexed." },
      { title: "Transport Phenomena in Materials Engineering — Exams and Solutions", provider: "MIT OpenCourseWare · 3.185", format: "Assessment materials", href: "https://ocw.mit.edu/courses/3-185-transport-phenomena-in-materials-engineering-fall-2003/pages/exams/", coverage: "The exams page lists a mathematics quiz, two tests and a final exam, with solution files. Questions have not yet been individually classified.", subtopics: ["Momentum transfer: integrated transport assessment", "Heat transfer: integrated transport assessment", "Mass transfer: integrated transport assessment"], access: "Open course materials", verification: "Exam and solution listing checked; individual PDFs not yet topic-indexed." },
      { title: "Fundamentals of Particle and Fluid Solid Processing", provider: "NPTEL · IIT Kharagpur", format: "Video course", href: "https://nptel.ac.in/courses/103105161", coverage: "Official syllabus includes packed-bed flow, Ergun and Kozeny–Carman equations, Darcy's law, permeability, minimum fluidization velocity, fluidization regimes and sedimentation.", subtopics: ["Momentum transfer: packed beds, Ergun equation and Darcy flow", "Momentum transfer: fluidization and minimum fluidization velocity", "Momentum transfer: sedimentation and particle-fluid drag"], access: "Archived course materials", verification: "Official syllabus PDF checked; complete lesson and assignment files not individually inspected." },
      { title: "Mass Transfer Operations I", provider: "NPTEL · IIT Guwahati", format: "Video course", href: "https://nptel.ac.in/courses/103103035", coverage: "42-lesson course listing includes Fick's law and steady diffusion, diffusion coefficients, convective mass-transfer correlations, mass-transfer theories, packed-tower design and counter-current multi-stage tray absorption.", subtopics: ["Mass transfer: Fick's law and steady diffusion", "Mass transfer: mass-transfer coefficients and correlations", "Mass transfer: packed-tower design", "Mass transfer: counter-current staged absorption"], access: "Free to audit", verification: "Course page and lesson outline checked; weekly assignments currently shown as unavailable." },
      { title: "Knudsen Diffusion in Porous Solids — Module 2, Lecture 7", provider: "NPTEL · Mass Transfer Operations I", format: "Lecture notes", href: "https://archive.nptel.ac.in/content/storage2/courses/103103035/module2/lec7.pdf#page=2", coverage: "The inspected page derives the Knudsen diffusivity and gives the corresponding flux relation for diffusion in fine pores.", subtopics: ["Mass transfer: Knudsen diffusion in porous solids"], access: "Open archived PDF", verification: "Page 2 text checked; the full seven-page PDF and its exercises have not been reviewed." },
      { title: "Fuel, Furnace and Refractory", provider: "NPTEL · IIT Kanpur", format: "Video course", href: "https://nptel.ac.in/courses/113104058", coverage: "Forty lessons include furnace fluid flow, mechanical energy balance, flow-meter design, burner design, refractory calculations, gas radiation and steady heat flow in furnaces and heat exchangers.", subtopics: ["Momentum transfer: furnace flow, mechanical energy balance and flow meters", "Heat transfer: refractory design and gas radiation", "Heat transfer: steady furnace heat flow and heat exchangers"], access: "Free to audit", verification: "Course page and 40-lesson outline checked; individual video playback not tested." },
      { title: "Refractory and Gas Radiation — Module 3, Lecture 31", provider: "NPTEL · IIT Kanpur", format: "Individual lecture", href: "https://nptel.ac.in/courses/113104058/lesson/157921", coverage: "A dedicated lecture in the Fuel, Furnace and Refractory course on refractory and gas radiation.", subtopics: ["Heat transfer: radiation in furnaces and participating gases"], access: "Free to audit", verification: "Individual lecture page checked; video playback not tested." },
      { title: "Heat Transfer Operations — Radiation Shield", provider: "NPTEL · archived course", format: "Individual lecture", href: "https://archive.nptel.ac.in/content/storage2/courses/103103032/module7/lec32/1.html", coverage: "Lecture 32 derives the added radiative resistance introduced by a low-emissivity shield between two surfaces.", subtopics: ["Heat transfer: radiation resistance and shields"], access: "Open archived lecture page", verification: "Individual lecture text checked." },
      { title: "Heat Transfer Operations — Heat Exchangers", provider: "NPTEL · archived course", format: "Individual lecture", href: "https://archive.nptel.ac.in/content/storage2/courses/103103032/module8/lec33/1.html", coverage: "Lecture 33 introduces heat-exchanger analysis, performance prediction and sizing; related course material includes LMTD, correction factors and NTU methods.", subtopics: ["Heat transfer: heat-exchanger fundamentals and design", "Heat transfer: LMTD and exchanger performance"], access: "Open archived lecture page", verification: "Individual lecture text checked; companion lesson pages not all inspected." },
      { title: "Manufacturing Processes — Casting and Joining", provider: "NPTEL · IIT Kanpur", format: "Video course", href: "https://nptel.ac.in/courses/112104301", coverage: "The course outline explicitly includes solidification of pure metals and alloys and Chvorinov's solidification-time rule.", subtopics: ["Heat transfer: solidification and Chvorinov's rule"], access: "Provider access varies", verification: "Course outline checked; individual video playback and assignments not tested." },
      { title: "Vacuum Technology and Process Applications — Syllabus", provider: "NPTEL", format: "Course syllabus", href: "https://archive.nptel.ac.in/content/syllabus_pdf/127105231.pdf#page=1", coverage: "The syllabus lists rotary, diffusion, Roots, turbomolecular, ion and cryopumps, vacuum gauges, conductance, effective pumping speed and pump-down calculations, including metallurgical furnace applications.", subtopics: ["Momentum transfer: vacuum pumps, conductance and throughput"], access: "Open syllabus PDF", verification: "Syllabus PDF inspected; course lectures and worked calculations not verified." }
    ],
    prerequisites: "Gibbs energy, reaction equilibrium, phase diagrams, heat/mass transfer and basic fluid mechanics.",
    lesson: {
      heading: "Think in process streams, reactions and constraints",
      paragraphs: [
        "Extractive metallurgy converts an ore or concentrate into a metal or alloy. Begin with mineral beneficiation: comminution, classification and physical or physicochemical separation upgrade the feed before extraction. A flowsheet is a sequence of unit operations, not just a list of reactions; each stage must satisfy mass balance, recovery, grade, energy and environmental constraints.",
        "An Ellingham diagram plots the standard Gibbs energy of oxide formation against temperature. It helps compare oxide stability and identify conditions under which one element can reduce another element's oxide. The diagram is a thermodynamic screening tool; actual plant feasibility also depends on activities, gas composition, heat and mass transfer, reaction kinetics and furnace design.",
        "The major extraction families are pyrometallurgy (roasting, calcination, smelting and converting), hydrometallurgy (leaching, solution purification and metal recovery), and electrometallurgy (electrowinning and electrorefining). Route selection depends on ore mineralogy and impurity chemistry as much as the desired metal.",
        "Iron and steel routes include blast-furnace ironmaking followed by basic-oxygen steelmaking, and direct-reduced iron or scrap followed by electric-arc steelmaking. Secondary refining adjusts chemistry, dissolved gases and inclusion populations. Continuous casting then couples heat transfer, fluid flow, solidification and defect formation.",
        "Transport phenomena connect these operations. Fluid flow controls mixing and residence time; heat transfer controls furnace gradients, melt superheat and cooling; mass transfer controls gas–metal reactions, leaching and solute redistribution. MT251 Transport Phenomena is therefore a mathematical core for process metallurgy, not an isolated service subject.",
        "Forming, joining, powder metallurgy and heat treatment control geometry and microstructure. The same alloy composition can deliver very different performance depending on the sequence of thermal and mechanical operations. Process selection must also account for yield, quality variation, energy intensity, emissions, water use and life-cycle constraints."
      ],
      equations: [
        "Reaction Gibbs energy:  ΔG = ΔG° + RT ln Q",
        "Sensible heat:  Q = m c_p ΔT",
        "Fourier heat conduction:  q_x = −k ∂T/∂x",
        "Newton cooling:  qʺ = h(T_s − T_∞)",
        "Mass balance at steady state:  Σṁ_in = Σṁ_out  (with reaction/source terms included where required)"
      ],
      worked: "Before selecting a reducing agent, compare the relevant oxide-formation lines at the operating temperature, then calculate the actual reaction quotient Q using activities/partial pressures. A lower standard formation Gibbs energy suggests a more stable oxide, but standard-state lines alone are not a full plant calculation.",
      check: [
        "What can an Ellingham diagram tell you, and what can it not tell you?",
        "Why does slag chemistry matter during refining?",
        "Name three coupled phenomena that control casting defects.",
        "Which operation belongs to beneficiation, which to pyrometallurgy, and which to hydrometallurgy?",
        "Why do heat and mass transfer rates matter even when thermodynamics predicts the reaction direction?"
      ]
    },
    deliverable: "Choose an ironmaking, steelmaking or non-ferrous extraction route. Draw the flowsheet from feed preparation to refining, close a simplified mass and energy balance, identify its rate-limiting transport steps and quantify its largest energy, quality and environmental constraints."
  },
  {
    number: "06",
    title: "Characterisation, corrosion and advanced materials",
    question: "How do we measure what is present and how it changes?",
    startHref: "/mt202/?chapter=ch02",
    startLabel: "Review crystal structure and XRD foundations",
    coverage: "MT202 covers the structure and diffraction foundations; MT203 has native polymer lessons. MT254, MT255, MT352, MT400, MT453 and MT456 are programme courses in the supplied NITK structure, but do not yet have separate live Limitless course routes.",
    courses: [
      { label: "MT202 · Crystal structures and XRD foundations", href: "/mt202/?chapter=ch02" },
      { label: "MT203 · Polymer science", href: "/mt203/" },
      { label: "NPTEL · Crystal Symmetry, X-Ray Diffraction and Physical Properties", href: "https://nptel.ac.in/courses/113104634", kind: "external" },
      { label: "ImageJ / Fiji learning resources", href: "https://imagej.github.io/learn/", kind: "external" }
    ],
    resources: [
      { title: "Crystal Symmetry, X-Ray Diffraction and Physical Properties", provider: "NPTEL · IIT Kanpur", format: "Video course", href: "https://nptel.ac.in/courses/113104634", coverage: "Crystallographic symmetry, diffraction fundamentals and structure-property interpretation." },
      { title: "Advanced Characterization Techniques", provider: "NPTEL · IIT Kanpur", format: "Course syllabus", href: "https://archive.nptel.ac.in/content/syllabus_pdf/113104004.pdf", coverage: "Syllabus and topic map for advanced diffraction, XPS/AES/SIMS, TEM/EBSD/AFM and spectroscopy." },
      { title: "Corrosion – Part I", provider: "NPTEL · IIT Kanpur", format: "Video course", href: "https://nptel.ac.in/courses/113104082", coverage: "Electrochemical thermodynamics and kinetics, corrosion forms, mixed-potential theory and protection." },
      { title: "Aqueous Corrosion and Its Control", provider: "NPTEL · IIT Bombay", format: "Video course", href: "https://nptel.ac.in/courses/113101098", coverage: "Electrochemical principles, metallurgical factors and industrial corrosion control." },
    ],
    prerequisites: "Crystal geometry, phase equilibria, mechanical behaviour, electrochemistry and statistics.",
    lesson: {
      heading: "Choose a measurement that can answer the question",
      paragraphs: [
        "Optical microscopy reveals etched microstructure at comparatively large length scales. Scanning electron microscopy resolves finer surface and compositional contrast; energy-dispersive X-ray spectroscopy provides local elemental information but does not, by itself, establish crystal structure or oxidation state. Transmission electron microscopy can resolve nanoscale structure but requires careful specimen preparation and interpretation.",
        "X-ray diffraction measures constructive interference from periodic atomic planes. Peak positions constrain lattice spacings and phase identity; peak widths can contain information about crystallite size and microstrain, but instrumental broadening and overlapping peaks must be considered.",
        "Corrosion is an electrochemical process involving coupled anodic and cathodic reactions. The rate depends on potential, electrolyte, transport, surface condition, passivity and geometry. A corrosion measurement must state the environment and test protocol.",
        "Polymers, ceramics and composites extend the same structure–property reasoning beyond metals. For polymers, molecular architecture, molecular-weight distribution, crystallinity, glass-transition temperature and melting temperature govern stiffness, toughness and processing windows. Composite performance depends on reinforcement, matrix, interface, fibre orientation and defects; ceramics trade high-temperature capability and hardness against brittleness and processing constraints.",
        "Corrosion and surface engineering connect the material to its service environment. Passivity, galvanic coupling, localised attack, coatings and surface modification must be evaluated under the intended temperature, chemistry, stress and exposure conditions.",
        "Characterisation is an inference problem: the instrument produces a signal; calibration and a physical model connect that signal to a material claim. Report uncertainty, resolution limits, sampling bias and alternative explanations."
      ],
      equations: [
        "Bragg's law:  nλ = 2d sin θ",
        "Cubic plane spacing:  d_hkl = a / √(h² + k² + l²)",
        "Faraday's law (mass loss):  m = (M I t)/(n F)"
      ],
      worked: "For a known X-ray wavelength, a measured diffraction angle θ gives d through Bragg's law. Check whether the instrument reports θ or 2θ before substituting; confusing the two produces a systematic error in the inferred lattice parameter.",
      check: [
        "Which claim can SEM–EDS support, and which would require diffraction or another method?",
        "What causes a diffraction peak to broaden besides small crystallite size?",
        "Why must a corrosion rate be reported with the test environment and exposure protocol?"
      ]
    },
    deliverable: "Take an open micrograph or diffraction dataset. Document scale/calibration, perform a reproducible measurement, compare against a second method or reference and quantify uncertainty."
  },
  {
    number: "07",
    title: "Computational materials science",
    question: "How can mathematics and computation answer materials questions?",
    startHref: "https://pycalphad.org/docs/latest/",
    startLabel: "Open the pycalphad reference",
    startExternal: true,
    coverage: "NITK lists MT454 Modeling & Simulation in Materials Processes. It is not yet a dedicated in-app course. The mathematics foundations belong to Mathematics; this unit teaches how to apply them to materials, without cloning the Mathematics or Quant Trading curricula.",
    courses: [
      { label: "Mathematics · canonical theory", href: "../../mathematics/" },
      { label: "Quant Trading · separate applied pathway", href: "../../quant-trading/" },
      { label: "pycalphad · CALPHAD calculations", href: "https://pycalphad.org/docs/latest/", kind: "external" },
      { label: "Materials Project API", href: "https://docs.materialsproject.org/downloading-data/using-the-api/getting-started", kind: "external" },
      { label: "Matbench datasets and benchmarks", href: "https://github.com/materialsproject/matbench", kind: "external" },
      { label: "SciPy reference", href: "https://docs.scipy.org/doc/scipy/", kind: "external" }
    ],
    resources: [
      { title: "Introductory Materials Informatics", provider: "NPTEL · IIT Kanpur / IIT Ropar", format: "Video course", href: "https://nptel.ac.in/courses/113104761", coverage: "Materials discovery, data-driven methods, computational materials and materials informatics." },
      { title: "pycalphad documentation", provider: "Open-source pycalphad project", format: "Reference", href: "https://pycalphad.org/docs/latest/", coverage: "Thermodynamic databases, equilibrium calculations and CALPHAD workflows." },
      { title: "Materials Project API", provider: "Materials Project", format: "Dataset / software", href: "https://docs.materialsproject.org/downloading-data/using-the-api/getting-started", coverage: "Reproducible access to computed materials properties and structured materials data." },
      { title: "Matbench benchmarks", provider: "Materials Project", format: "Dataset / software", href: "https://github.com/materialsproject/matbench", coverage: "Benchmark datasets for evaluating machine-learning models on materials-property prediction." },
    ],
    prerequisites: "Calculus, linear algebra, probability/statistics, numerical methods and a working scientific Python environment.",
    lesson: {
      heading: "Treat a computational result as a scientific claim",
      paragraphs: [
        "Start with a physical question, not an algorithm. State the system, assumptions, variables, governing relations, boundary conditions and the observable you intend to predict. A model that cannot explain what its parameters mean is difficult to validate or improve.",
        "Use dimensional analysis before numerical work. It catches unit errors, reveals characteristic scales and helps compare terms in governing equations. Nondimensionalisation can expose the small number of ratios that control a process.",
        "Separate calibration from validation. Fit parameters on one dataset and evaluate the model on independent conditions. For data-driven work, prevent leakage between train and test data, report the baseline, uncertainty and failure cases, and avoid claims beyond the data distribution.",
        "A useful materials-computation ladder is: calculate a physical baseline; compare to data; quantify uncertainty; test sensitivity; then add model complexity only when it earns its place. CALPHAD, finite-element, phase-field and machine-learning methods solve different classes of problems and require different data and assumptions."
      ],
      equations: [
        "Least-squares fit:  θ̂ = arg min_θ ||y − f(x; θ)||²",
        "Diffusion time scale:  t ~ L²/D",
        "Relative error:  e_r = |y_pred − y_ref| / |y_ref|"
      ],
      worked: "For a diffusion-controlled process, doubling the characteristic length L increases the time scale by a factor of four when D is unchanged. This gives an order-of-magnitude design estimate before solving a full numerical model.",
      check: [
        "What is the difference between calibration and validation?",
        "How can random train/test splitting leak information from a materials dataset?",
        "What evidence would justify replacing a physical baseline with a more complex ML model?"
      ]
    },
    deliverable: "Build one reproducible laptop-scale project: a phase-transformation kinetic fit, microstructure image-analysis pipeline or phase-stability/materials-data study. Include data provenance, code, validation, uncertainty, limitations and a technical report."
  }
];


const RESOURCE_SUBTOPICS: Record<string, Record<string, string[]>> = {
  "01": {
    "Materials Science and Engineering": ["Crystal structures and crystallographic directions", "Crystal defects and diffusion", "Strengthening and structure–property relationships"],
    "Structure of Materials": ["Lattice geometry and crystal symmetry", "Crystal defects", "Diffusion and phase transformations"],
    "Defects in Crystals": ["Point defects", "Dislocations and stacking faults", "Grain boundaries and planar defects"]
  },
  "02": {
    "Phase Diagrams in Materials Science and Engineering": ["Gibbs energy and chemical potential", "Phase rule and lever rule", "Binary and ternary phase diagrams", "Solidification equilibria"],
    "Materials Science and Engineering": ["Fe–C phase equilibria", "Phase rule and lever rule", "Heat-treatment and microstructure"]
  },
  "03": {
    "Diffusion in Solids": ["Fick's laws and diffusion profiles", "Atomic diffusion mechanisms", "Diffusion modelling"],
    "Phase Transformations and Heat Treatment": ["Phase transformation kinetics", "Heat-treatment processes"],
    "Structure of Materials": ["Diffusion in solids", "Phase transformations"]
  },
  "04": {
    "Materials Science and Engineering": ["Stress–strain behaviour", "Strengthening mechanisms", "Fracture and fatigue"],
    "Mechanical Behaviour of Materials (Part I)": ["Stress and strain tensors", "Yielding and plasticity", "Dislocation-based strengthening", "Hardness and impact testing", "Mechanical behaviour of composites"]
  },
  "05": {
    "Principles of Extractive Metallurgy": ["Mineral beneficiation", "Pyrometallurgy", "Hydrometallurgy and refining"],
    "Ironmaking and Steelmaking": ["Ironmaking", "Steelmaking", "Secondary refining and process routes"]
  },
  "06": {
    "Crystal Symmetry, X-Ray Diffraction and Physical Properties": ["Crystal symmetry and diffraction", "X-ray diffraction and phase identification"],
    "Advanced Characterization Techniques": ["Advanced diffraction and microscopy", "Surface analysis and spectroscopy"],
    "Corrosion – Part I": ["Electrochemical thermodynamics and kinetics", "Corrosion mechanisms and protection"],
    "Aqueous Corrosion and Its Control": ["Aqueous corrosion mechanisms", "Industrial corrosion control"]
  },
  "07": {
    "Introductory Materials Informatics": ["Materials data and informatics", "Data-driven materials discovery"],
    "pycalphad documentation": ["CALPHAD equilibrium calculations"],
    "Materials Project API": ["Computed materials properties and datasets"],
    "Matbench benchmarks": ["Materials-property machine-learning benchmarks"]
  }
};

function groupResourcesBySubtopic(unit: StudyUnit) {
  const groups = new Map<string, LearningResource[]>();
  for (const resource of unit.resources) {
    const subtopics = resource.subtopics ?? RESOURCE_SUBTOPICS[unit.number]?.[resource.title] ?? [unit.title];
    for (const subtopic of subtopics) {
      const items = groups.get(subtopic) ?? [];
      items.push(resource);
      groups.set(subtopic, items);
    }
  }
  return Array.from(groups, ([subtopic, resources]) => ({ subtopic, resources }));
}



export default function StudyPathPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeIndex, setActiveIndex] = useState(0);
  const [showSequence, setShowSequence] = useState(false);
  const unit = UNITS[activeIndex];

  useEffect(() => {
    setTheme(loadTheme());
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const selectTopic = (index: number) => {
    setActiveIndex(index);
    setShowSequence(false);
  };

  return (
    <div className="semester-hub metallurgy-study-path">
      <SiteHeader
        root="../../"
        theme={theme}
        onToggleTheme={toggleTheme}
        local={[{ label: "Programme", href: "/", current: false }]}
      />
      <div className="semester-layout sp-layout">
        <main className="semester-main sp-main">
          <div className="sp-breadcrumb"><Link href="/">METALLURGY</Link><span>/</span>STUDY PATH</div>

          <section className="sp-intro" aria-labelledby="sp-intro-title">
            <span className="semester-eyebrow">NITK · METALLURGICAL AND MATERIALS ENGINEERING</span>
            <h1 id="sp-intro-title">Study one topic at a time.</h1>
            <p>Start here and follow the sequence. You do not need to choose the rest yet.</p>
          </section>

          <section className="sp-focus" aria-labelledby="sp-focus-title">
            <div className="sp-focus-meta">
              <span>TOPIC {String(activeIndex + 1).padStart(2, "0")} OF {String(UNITS.length).padStart(2, "0")}</span>
              <span>SEQUENCED BY PREREQUISITES</span>
            </div>
            <h2 id="sp-focus-title">{unit.title}</h2>
            <p className="sp-focus-question">{unit.question}</p>

            <div className="sp-primary-action">
              {unit.startExternal ? (
                <a href={unit.startHref} target="_blank" rel="noreferrer">
                  {unit.startLabel} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link href={unit.startHref}>
                  {unit.startLabel} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>

            <article className="sp-lesson">
              <span className="sp-kicker">THE CORE IDEA</span>
              <h3>{unit.lesson.heading}</h3>
              <p>{unit.lesson.paragraphs[0]}</p>

              {unit.lesson.paragraphs.length > 1 && (
                <details className="sp-disclosure">
                  <summary>Read the full explanation</summary>
                  <div className="sp-disclosure-content">
                    {unit.lesson.paragraphs.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {unit.lesson.equations && (
                      <div className="sp-equations">
                        {unit.lesson.equations.map((equation) => <code key={equation}>{equation}</code>)}
                      </div>
                    )}
                  </div>
                </details>
              )}

              {unit.lesson.worked && (
                <details className="sp-disclosure">
                  <summary>See a worked example</summary>
                  <div className="sp-disclosure-content"><p>{unit.lesson.worked}</p></div>
                </details>
              )}

              <details className="sp-disclosure">
                <summary>Check your understanding ({unit.lesson.check.length})</summary>
                <div className="sp-disclosure-content">
                  <ol>{unit.lesson.check.map((question) => <li key={question}>{question}</li>)}</ol>
                </div>
              </details>

              <details className="sp-disclosure">
                <summary>Course material and study task</summary>
                <div className="sp-disclosure-content">
                  <p>{unit.coverage}</p>
                  <p><strong>Before you start:</strong> {unit.prerequisites}</p>
                  <div className="sp-course-links">
                    {unit.courses.map((course) => (
                      course.kind === "external"
                        ? <a key={course.href + course.label} href={course.href} target="_blank" rel="noreferrer">{course.label} ↗</a>
                        : <Link key={course.href + course.label} href={course.href}>{course.label} →</Link>
                    ))}
                  </div>
                  <section className="sp-learning-resources" aria-label={`Supplementary resources for ${unit.title}`}>
                    <h4>Supplementary learning resources by subtopic</h4>
                    <p>External material is optional and supports—not replaces—the explanation above. Each entry is grouped under the concepts it covers. Provider access and archived-course availability can change.</p>
                    {groupResourcesBySubtopic(unit).map((group) => (
                      <div className="sp-resource-subtopic" key={group.subtopic}>
                        <h5>{group.subtopic}</h5>
                        <ul>
                          {group.resources.map((resource) => (
                            <li key={resource.href + resource.title}>
                              <a href={resource.href} target="_blank" rel="noreferrer">{resource.title} ↗</a>
                              <span>{resource.format} · {resource.provider}{resource.access ? ` · ${resource.access}` : ""}</span>
                              <p>{resource.coverage}</p>
                              {resource.verification && <small>{resource.verification}</small>}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </section>
                  <div className="sp-study-task">
                    <strong>Apply it</strong>
                    <p>{unit.deliverable}</p>
                  </div>
                </div>
              </details>
            </article>

            <nav className="sp-topic-navigation" aria-label="Study sequence navigation">
              {activeIndex > 0 && (
                <button type="button" className="sp-secondary-action" onClick={() => selectTopic(activeIndex - 1)}>
                  Previous topic
                </button>
              )}
              {activeIndex < UNITS.length - 1 && (
                <button type="button" className="sp-next-action" onClick={() => selectTopic(activeIndex + 1)}>
                  Next topic <span aria-hidden="true">→</span>
                </button>
              )}
              {activeIndex === UNITS.length - 1 && (
                <span className="sp-sequence-end">End of this sequence. You can revisit any topic.</span>
              )}
            </nav>
          </section>

          <section className="sp-outline-section" aria-label="Study sequence">
            <button
              type="button"
              className="sp-sequence-toggle"
              aria-expanded={showSequence}
              onClick={() => setShowSequence((current) => !current)}
            >
              {showSequence ? "Hide the sequence" : `See all ${UNITS.length} topics`}
              <span aria-hidden="true">{showSequence ? "−" : "+"}</span>
            </button>
            {showSequence && (
              <div className="sp-sequence-panel">
                <p>Choose a topic to switch your current focus.</p>
                <div className="sp-sequence-list">
                  {UNITS.map((item, index) => (
                    <button
                      key={item.number}
                      type="button"
                      className={index === activeIndex ? "sp-topic-choice is-current" : "sp-topic-choice"}
                      aria-current={index === activeIndex ? "step" : undefined}
                      onClick={() => selectTopic(index)}
                    >
                      <span>{item.number}</span>
                      <strong>{item.title}</strong>
                      {index === activeIndex && <small>Current topic</small>}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          <details className="sp-more-support">
            <summary>Mathematics connections and extra resources</summary>
            <div className="sp-support-content">
              <p>Use the Mathematics section for the theory. Apply it to metallurgy through this crosswalk:</p>
              <ul className="sp-crosswalk">
                <li><b>Calculus and ODE/PDE</b> — diffusion, heat transfer, mass transport and transformation kinetics.</li>
                <li><b>Linear algebra and numerical methods</b> — stress transformations, phase-equilibrium calculations and finite-element or phase-field models.</li>
                <li><b>Probability and statistics</b> — experimental scatter, uncertainty, reliability, fatigue data and process control.</li>
                <li><b>Optimization</b> — alloy composition, heat-treatment schedules and energy–yield–quality trade-offs.</li>
                <li><b>Scientific programming</b> — data pipelines, numerical solvers and reproducible microstructure analysis.</li>
              </ul>
              <div className="sp-support-links">
                <Link href="../../mathematics/">Mathematics foundations →</Link>
                <Link href="../../quant-trading/">Quant Trading pathway →</Link>
                <a href="https://nptel.ac.in/courses/113107078" target="_blank" rel="noreferrer">NPTEL · Materials Science and Engineering ↗</a>
                <a href="https://nptel.ac.in/courses/113104068" target="_blank" rel="noreferrer">NPTEL · Phase Diagrams in Materials Science and Engineering ↗</a>
                <a href="https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/MT_GATE2027_Syllabus.pdf" target="_blank" rel="noreferrer">GATE Metallurgical Engineering syllabus ↗</a>
                <a href="https://docs.materialsproject.org/downloading-data/using-the-api/getting-started" target="_blank" rel="noreferrer">Materials Project ↗</a>
                <a href="https://github.com/materialsproject/matbench" target="_blank" rel="noreferrer">Matbench datasets ↗</a>
                <a href="https://imagej.github.io/learn/" target="_blank" rel="noreferrer">ImageJ / Fiji ↗</a>
                <a href="https://pycalphad.org/docs/latest/" target="_blank" rel="noreferrer">pycalphad ↗</a>
              </div>
            </div>
          </details>

          <details className="sp-more-support">
            <summary>Why the topics are in this order</summary>
            <div className="sp-support-content">
              <p>The sequence follows prerequisite dependencies rather than assigned semesters. The supplied NITK programme structure lists courses and credits but does not allocate the listed subjects to Semesters 4–8. Follow your actual registration for academic scheduling.</p>
              <p>Native lessons, practice-only banks and external resources are identified separately inside each topic. MT201 currently provides question practice, not native theory lessons.</p>
            </div>
          </details>
        </main>
      </div>
    </div>
  );
}