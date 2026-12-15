"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SiteHeader from "../platform/SiteHeader";
import { loadTheme, saveTheme } from "../lib/progress";
import { METALLURGY_STUDIES_REGISTRATION } from "../studies/registration";

type CourseLink = { label: string; href: string; kind?: "internal" | "external" };
type StudyUnit = {
  number: string;
  title: string;
  question: string;
  role: string;
  coverage: string;
  progressIds?: string[];
  courses: CourseLink[];
  prerequisites: string;
  lesson: { heading: string; paragraphs: string[]; equations?: string[]; worked?: string; check: string[] };
  deliverable: string;
};

const UNITS: StudyUnit[] = [
  {
    number: "01",
    title: "Atomic structure, crystals and defects",
    question: "Why do materials have the properties they do?",
    role: "The language of materials science. Every later explanation should connect composition and bonding to structure, defects and measurable behaviour.",
    coverage: "Strong native coverage exists in MT202 chapters 1, 2 and 5–7. Use the lessons first, then test the concepts with the chapter questions.",
    progressIds: ["mt202:ch01", "mt202:ch02", "mt202:ch05", "mt202:ch06", "mt202:ch07"],
    courses: [
      { label: "MT202 · Atomic bonding", href: "/mt202/?chapter=ch01" },
      { label: "MT202 · Crystal structures", href: "/mt202/?chapter=ch02" },
      { label: "MT202 · Crystal defects", href: "/mt202/?chapter=ch05" },
      { label: "MT202 · Plastic deformation", href: "/mt202/?chapter=ch06" },
      { label: "MT202 · Strengthening", href: "/mt202/?chapter=ch07" },
      { label: "NPTEL · Materials Science and Engineering", href: "https://nptel.ac.in/courses/113107078", kind: "external" }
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
    role: "The mathematical backbone of extraction, alloy design, phase diagrams, corrosion and process selection.",
    coverage: "MT201 already has a 17-chapter, 379-question bank but does not yet ship native theory lessons. The study notes here establish the core; use the question bank after each topic and NPTEL for full lecture depth. MT252 is in the NITK catalogue but has no separate live course route in Limitless yet.",
    progressIds: ["mt201:ch08", "mt201:ch09", "mt201:ch10", "mt201:ch11", "mt201:ch12"],
    courses: [
      { label: "MT201 · Free energy and potentials", href: "/mt201/?chapter=ch08" },
      { label: "MT201 · Chemical potential and activity", href: "/mt201/?chapter=ch09" },
      { label: "MT201 · Solution thermodynamics", href: "/mt201/?chapter=ch10" },
      { label: "MT201 · Ellingham diagrams", href: "/mt201/?chapter=ch11" },
      { label: "MT201 · Phase equilibria", href: "/mt201/?chapter=ch12" },
      { label: "NPTEL · Phase-diagram and metallurgy courses", href: "https://nptel.ac.in/courses?all=1&discipline=113", kind: "external" }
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
    role: "Connects equilibrium to real processing: solidification, homogenisation, precipitation, recrystallisation and heat treatment.",
    coverage: "MT202 has native lessons on solidification and diffusion. NITK lists MT301 Heat Treatment and MT403 Phase Transformations; those subjects do not yet have dedicated in-app course routes.",
    progressIds: ["mt202:ch03", "mt202:ch08", "mt201:ch16"],
    courses: [
      { label: "MT202 · Solidification", href: "/mt202/?chapter=ch03" },
      { label: "MT202 · Diffusion", href: "/mt202/?chapter=ch08" },
      { label: "MT201 · Metallurgical kinetics", href: "/mt201/?chapter=ch16" },
      { label: "NPTEL · Phase Transformations and Heat Treatment", href: "https://nptel.ac.in/courses?all=1&discipline=113", kind: "external" },
      { label: "GATE MT · Official syllabus", href: "https://gate2027.iitm.ac.in/exam_papers_and_syllabus", kind: "external" }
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
    role: "Translates microstructure into design limits, safety margins and reliability.",
    coverage: "Testing of Materials (MT200) and Mechanics of Materials (WO200) are already available in Limitless. Fatigue/fracture/creep (MT306) and Fracture of Engineering Materials (MT410) are in the NITK catalogue but not separate in-app courses.",
    progressIds: ["mt200", "wo200:m1", "wo200:m2", "wo200:m3", "wo200:m4", "wo200:m5", "wo200:m6", "wo200:m7"],
    courses: [
      { label: "MT200 · Testing of Materials", href: "/mt200/" },
      { label: "WO200 · Mechanics of Materials", href: "/wo200/" },
      { label: "MT202 · Plastic deformation", href: "/mt202/?chapter=ch06" },
      { label: "MT202 · Strengthening mechanisms", href: "/mt202/?chapter=ch07" },
      { label: "NPTEL · Metallurgy catalogue", href: "https://nptel.ac.in/courses?all=1&discipline=113", kind: "external" }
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
    role: "The industrial backbone: mineral beneficiation, fluid flow, heat and mass transfer, thermochemistry, reduction, refining, solidification and forming.",
    coverage: "The NITK PDF lists the relevant programme courses, but these do not yet have dedicated native course routes in Limitless. Use the official course catalogue and current NPTEL course pages rather than treating the route as already taught here.",
    progressIds: ["mt201:ch11", "mt202:ch03"],
    courses: [
      { label: "NPTEL · Principles of Extractive Metallurgy (IIT Kharagpur)", href: "https://nptel.ac.in/courses/113105441", kind: "external" },
      { label: "NPTEL · Ironmaking and Steelmaking (IIT Kharagpur)", href: "https://nptel.ac.in/courses/113105098", kind: "external" },
      { label: "NPTEL · Transport Phenomena in Materials (IIT Madras archive)", href: "https://nptel.ac.in/courses/112106237", kind: "external" },
      { label: "MT201 · Ellingham diagrams and reduction", href: "/mt201/?chapter=ch11" },
      { label: "MT202 · Solidification", href: "/mt202/?chapter=ch03" }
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
    role: "Builds experimental literacy across microscopy, diffraction, spectroscopy, degradation and functional materials.",
    coverage: "MT202 covers the structure and diffraction foundations; MT203 has native polymer lessons. MT254, MT255, MT352, MT400, MT453 and MT456 are programme courses in the supplied NITK structure, but do not yet have separate live Limitless course routes.",
    progressIds: ["mt202:ch02", "mt203:t1", "mt203:t2", "mt203:t3", "mt203:t4", "mt203:t5", "mt203:t6", "mt203:t7", "mt203:t8", "mt203:t9", "mt203:t10", "mt203:t11"],
    courses: [
      { label: "MT202 · Crystal structures and XRD foundations", href: "/mt202/?chapter=ch02" },
      { label: "MT203 · Polymer science", href: "/mt203/" },
      { label: "NPTEL · Materials characterisation courses", href: "https://nptel.ac.in/courses?all=1&discipline=113", kind: "external" },
      { label: "ImageJ / Fiji learning resources", href: "https://imagej.github.io/learn/", kind: "external" }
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
    role: "The bridge to quantitative work: build models with physical meaning, numerical control, uncertainty and validation.",
    coverage: "NITK lists MT454 Modeling & Simulation in Materials Processes. It is not yet a dedicated in-app course. The mathematics foundations belong to Mathematics; this unit teaches how to apply them to materials, without cloning the Mathematics or Quant Trading curricula.",
    courses: [
      { label: "Mathematics · canonical theory", href: "../../mathematics/" },
      { label: "Quant Trading · separate applied pathway", href: "../../quant-trading/" },
      { label: "pycalphad · CALPHAD calculations", href: "https://pycalphad.org/docs/latest/", kind: "external" },
      { label: "Materials Project API", href: "https://docs.materialsproject.org/downloading-data/using-the-api/getting-started", kind: "external" },
      { label: "Matbench datasets and benchmarks", href: "https://github.com/materialsproject/matbench", kind: "external" },
      { label: "SciPy reference", href: "https://docs.scipy.org/doc/scipy/", kind: "external" }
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

const STUDY_METHOD = [
  { title: "Learn the mechanism", text: "Write the physical cause in words before memorising an equation. Identify the state variables, assumptions and what changes when temperature, composition or processing changes." },
  { title: "Derive and estimate", text: "Derive the governing relation, check dimensions and solve one numerical example by hand. Use code only after you can estimate the expected scale." },
  { title: "Connect to evidence", text: "Read a phase diagram, stress–strain curve, micrograph, diffraction pattern or process flowsheet. State what the data supports and what it cannot prove." },
  { title: "Test and explain", text: "Attempt the existing chapter questions, review every wrong answer and write a short explanation of the mechanism. A high quiz score without a physical explanation is not mastery." }
];

export default function StudyPathPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [practiceActivity, setPracticeActivity] = useState<string[]>([]);

  useEffect(() => {
    setTheme(loadTheme());
    try {
      const snapshots = METALLURGY_STUDIES_REGISTRATION.readProgress?.() ?? [];
      setPracticeActivity(snapshots.filter((item) => item.status === "in-progress" || item.status === "completed").map((item) => item.contentId));
    } catch {
      setPracticeActivity([]);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <div className="semester-hub metallurgy-study-path">
      <SiteHeader
        root="../../"
        theme={theme}
        onToggleTheme={toggleTheme}
        local={[
          { label: "Programme", href: "/", current: false },
          { label: "Study path", href: "/study-path/", current: true },
          { label: "Degree planner", href: "/degree-planner/", current: false },
          { label: "Career pathways", href: "/career-pathways/", current: false }
        ]}
      />
      <div className="semester-layout">
        <aside className="semester-sidebar" aria-label="Metallurgy study navigation">
          <Link className="semester-back" href="/">← <span>Metallurgy programme</span></Link>
          <div className="semester-brand">
            <span className="semester-brand-mark">⚗</span>
            <div><strong>Study path</strong><small>Materials science · engineering</small></div>
          </div>
          <div className="semester-sidebar-label">LEARNING SEQUENCE</div>
          <nav className="sp-side-sequence" aria-label="Study units">
            {UNITS.map((unit) => <a key={unit.number} href={`#unit-${unit.number}`}><span>{unit.number}</span>{unit.title}</a>)}
          </nav>
          <Link href="/degree-planner/" className="semester-year semester-planner-link">
            <span className="semester-year-number">∑</span>
            <span className="semester-year-copy"><strong>Degree planner</strong><small>CGPA and study allocation</small></span>
            <span className="semester-year-arrow">→</span>
          </Link>
          <Link href="/career-pathways/" className="semester-year semester-planner-link">
            <span className="semester-year-number">↗</span>
            <span className="semester-year-copy"><strong>Career pathways</strong><small>BARC, DRDO, industry, research</small></span>
            <span className="semester-year-arrow">→</span>
          </Link>
          <div className="semester-sidebar-note">
            <span>CURRICULUM RULE</span>
            <strong>Prerequisite order, not semester labels</strong>
            <small>The supplied NITK programme structure lists courses and credits but does not allocate them to semesters. Follow your actual registration for academic scheduling.</small>
          </div>
        </aside>

        <main className="semester-main sp-main">
          <div className="sp-breadcrumb"><Link href="/">METALLURGY</Link> <span>/</span> STUDY PATH</div>
          <section className="sp-hero">
            <div>
              <div className="semester-eyebrow">NITK · METALLURGICAL AND MATERIALS ENGINEERING</div>
              <h1>Understand materials. Engineer their behaviour.</h1>
              <p>A rigorous materials-engineering sequence to study alongside quantitative preparation. Start with physical metallurgy, build thermodynamics and kinetics, then connect processing, properties, measurement and computational modelling.</p>
              <div className="sp-hero-actions">
                <a href="#unit-01">Start with the foundations <span>↓</span></a>
                <Link href="/career-pathways/">See where the discipline can lead <span>→</span></Link>
              </div>
            </div>
            <div className="sp-hero-mark" aria-hidden="true">MSE</div>
          </section>

          <section className="sp-principle" aria-label="Materials science framework">
            <div><span>THE CENTRAL MODEL</span><strong>Composition + processing</strong></div>
            <b aria-hidden="true">→</b>
            <div><span>DETERMINES</span><strong>Structure + defects</strong></div>
            <b aria-hidden="true">→</b>
            <div><span>CONTROLS</span><strong>Properties</strong></div>
            <b aria-hidden="true">→</b>
            <div><span>SETS</span><strong>Performance + failure</strong></div>
          </section>

          <section className="sp-section" aria-labelledby="sp-start-title">
            <div className="sp-section-heading">
              <div><span className="semester-eyebrow">START HERE · FIRST LEARNING LOOP</span><h2 id="sp-start-title">The right order to build the subject</h2></div>
              <span className="sp-note">Do not study these as disconnected exam chapters.</span>
            </div>
            <div className="sp-start-grid">
              <article><span>FIRST</span><strong>MT202 · Physical Metallurgy</strong><p>Study atomic bonding, crystals, defects, deformation, strengthening, solidification and diffusion. This is the strongest current native theory base in Limitless.</p><Link href="/mt202/">Open the course →</Link></article>
              <article><span>IN PARALLEL</span><strong>MT201 · Thermodynamics</strong><p>Use its question bank while building the theory from this path and the linked NPTEL lectures. Its in-app bank is live; native theory lessons are still a content gap.</p><Link href="/mt201/">Open the question bank →</Link></article>
              <article><span>APPLY</span><strong>MT200 + WO200</strong><p>Use testing and mechanics to connect the material's internal structure to stress, strain, strength and measured behaviour.</p><div><Link href="/mt200/">MT200 →</Link><Link href="/wo200/">WO200 →</Link></div></article>
            </div>
          </section>

          <section className="sp-section" aria-labelledby="sp-units-title">
            <div className="sp-section-heading">
              <div><span className="semester-eyebrow">THE CORE CURRICULUM</span><h2 id="sp-units-title">Seven connected study units</h2></div>
              <span className="sp-note">Open a unit to study the mechanism, then use its course links and questions.</span>
            </div>
            <div className="sp-units">
              {UNITS.map((unit, index) => (
                <details className="sp-unit" id={`unit-${unit.number}`} key={unit.number} open={index === 0}>
                  <summary>
                    <span className="sp-unit-number">{unit.number}</span>
                    <span className="sp-unit-title"><strong>{unit.title}</strong><small>{unit.question}</small></span>
                    <span className="sp-unit-chevron" aria-hidden="true">＋</span>
                  </summary>
                  <div className="sp-unit-body">
                    <div className="sp-unit-purpose"><span>WHY THIS MATTERS</span><p>{unit.role}</p></div>
                    <div className="sp-lesson-grid">
                      <article className="sp-lesson">
                        <span className="sp-kicker">CORE LESSON</span>
                        <h3>{unit.lesson.heading}</h3>
                        {unit.lesson.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        {unit.lesson.equations && <div className="sp-equations">{unit.lesson.equations.map((equation) => <code key={equation}>{equation}</code>)}</div>}
                        {unit.lesson.worked && <div className="sp-worked"><strong>Worked reasoning</strong><p>{unit.lesson.worked}</p></div>}
                        <div className="sp-check"><strong>Check your understanding</strong><ol>{unit.lesson.check.map((question) => <li key={question}>{question}</li>)}</ol></div>
                      </article>
                      <aside className="sp-study-panel">
                        <span className="sp-kicker">COURSE CONNECTION</span>
                        <p className="sp-coverage">{unit.coverage}</p>
                        <div className="sp-course-links">
                          {unit.courses.map((course) => (
                            course.kind === "external"
                              ? <a key={course.href + course.label} href={course.href} target="_blank" rel="noreferrer">{course.label} ↗</a>
                              : <Link key={course.href + course.label} href={course.href}>{course.label} →</Link>
                          ))}
                        </div>
                        <div className="sp-prereq"><strong>Prerequisites</strong><p>{unit.prerequisites}</p></div>
                        <div className="sp-output"><strong>Study output</strong><p>{unit.deliverable}</p></div>
                      </aside>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section className="sp-section" aria-labelledby="sp-method-title">
            <div className="sp-section-heading">
              <div><span className="semester-eyebrow">HOW TO STUDY EACH TOPIC</span><h2 id="sp-method-title">A repeatable engineering study loop</h2></div>
            </div>
            <div className="sp-method-grid">
              {STUDY_METHOD.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
            </div>
          </section>

          <section className="sp-section sp-quant-section" aria-labelledby="sp-quant-title">
            <div className="sp-section-heading">
              <div><span className="semester-eyebrow">PARALLEL WITH QUANT PREP</span><h2 id="sp-quant-title">Share tools, not duplicate curricula</h2></div>
            </div>
            <div className="sp-quant-grid">
              <article><strong>Mathematics</strong><p>Study the theory once in the canonical Mathematics section. Apply it to metallurgy through this crosswalk:</p><ul className="sp-crosswalk"><li><b>Calculus and ODE/PDE</b> — diffusion, heat transfer, mass transport and transformation kinetics.</li><li><b>Linear algebra and numerical methods</b> — stress transformations, phase-equilibrium calculations and finite-element or phase-field models.</li><li><b>Probability and statistics</b> — experimental scatter, uncertainty, reliability, fatigue data and process control.</li><li><b>Optimization</b> — alloy composition, heat-treatment schedules and energy–yield–quality trade-offs.</li><li><b>Scientific programming</b> — data pipelines, numerical solvers and reproducible microstructure analysis.</li></ul><a href="../../mathematics/">Open Mathematics ↗</a></article>
              <article><strong>Quant Trading</strong><p>Keep quantitative finance as its own pathway. The overlap is mathematical modelling and scientific computing; the applications, datasets, assumptions and assessment objectives remain different.</p><a href="../../quant-trading/">Open Quant Trading ↗</a></article>
              <article><strong>Materials computation</strong><p>Use Python, data analysis and numerical modelling to answer a materials question. Begin with a physical baseline, validate against data and report uncertainty before adding machine learning.</p><a href="https://pycalphad.org/docs/latest/" target="_blank" rel="noreferrer">pycalphad documentation ↗</a></article>
            </div>
          </section>

          <section className="sp-section" aria-labelledby="sp-resources-title">
            <div className="sp-section-heading">
              <div><span className="semester-eyebrow">OPEN LEARNING RESOURCES</span><h2 id="sp-resources-title">A coherent external lecture spine</h2></div>
              <span className="sp-note">External material is support, not a replacement for your NITK course or lab.</span>
            </div>
            <div className="sp-resource-list">
              <a href="https://nptel.ac.in/courses/113107078" target="_blank" rel="noreferrer"><strong>Materials Science and Engineering · IIT Roorkee</strong><span>Crystallography and defects, phase diagrams and heat treatment, mechanical properties. Free to audit when available.</span><b>Open course ↗</b></a>
              <a href="https://nptel.ac.in/courses?all=1&discipline=113" target="_blank" rel="noreferrer"><strong>NPTEL · Metallurgy and Material Science catalogue</strong><span>Choose focused courses in phase diagrams, physical metallurgy, phase transformations, extractive metallurgy and steelmaking.</span><b>Browse catalogue ↗</b></a>
              <a href="https://gate2027.iitm.ac.in/exam_papers_and_syllabus" target="_blank" rel="noreferrer"><strong>GATE 2027 · Metallurgical Engineering syllabus</strong><span>Use the official syllabus as a coverage cross-check, not as the only learning sequence.</span><b>Open official syllabus ↗</b></a>
              <a href="https://docs.materialsproject.org/downloading-data/using-the-api/getting-started" target="_blank" rel="noreferrer"><strong>Materials Project API</strong><span>Computed materials-property data for carefully scoped computational projects.</span><b>Read API guide ↗</b></a>
              <a href="https://github.com/materialsproject/matbench" target="_blank" rel="noreferrer"><strong>Matbench</strong><span>Benchmark datasets for evaluating materials-property prediction methods.</span><b>Open datasets ↗</b></a>
              <a href="https://imagej.github.io/learn/" target="_blank" rel="noreferrer"><strong>ImageJ / Fiji</strong><span>Open scientific image-analysis tools for microscopy workflows.</span><b>Learn ImageJ ↗</b></a>
            </div>
          </section>

          <section className="sp-section sp-next-steps" aria-labelledby="sp-next-title">
            <div><span className="semester-eyebrow">TURN STUDY INTO EVIDENCE</span><h2 id="sp-next-title">Build one serious materials project</h2><p>Pick a question after the first three units. A strong project has a defined physical hypothesis, traceable data, a model whose assumptions are visible, independent validation and uncertainty analysis.</p></div>
            <div className="sp-project-options">
              <article><strong>Transformation kinetics</strong><p>Fit physically justified JMAK/Avrami or alternative models to published data; compare conditions and test predictions on held-out data.</p></article>
              <article><strong>Microstructure image analysis</strong><p>Build a reproducible segmentation and grain/phase-descriptor pipeline, then validate measurements against a reference.</p></article>
              <article><strong>Phase stability and materials data</strong><p>Compare a thermodynamic baseline with a data-driven model; document dataset provenance and where each method fails.</p></article>
            </div>
            <div className="sp-bottom-links"><Link href="/career-pathways/">Connect this work to BARC, DRDO, PSU and research routes →</Link><Link href="/degree-planner/">Keep the CGPA plan alongside the study path →</Link></div>
          </section>

          <p className="sp-curriculum-note">Course codes and categories are taken from the supplied NITK programme structure. It does not assign the listed courses to Semesters 4–8, so this path is sequenced by prerequisite and learning dependency rather than by invented semester allocation. The path also distinguishes in-app lessons, practice-only banks and NITK subjects that still need native Limitless course material.</p>
        </main>
      </div>
    </div>
  );
}
