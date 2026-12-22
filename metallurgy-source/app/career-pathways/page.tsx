"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SiteHeader from "../platform/SiteHeader";
import { loadTheme, saveTheme } from "../lib/progress";

const PATHWAYS = [
  {
    id: "dae",
    short: "DAE / BARC",
    title: "Scientific Officer · nuclear materials and engineering",
    fit: "Strongest fit if you want government R&D, advanced materials and a structured technical career.",
    route: "OCES is the one-year training-school route. DGFS is the two-year M.Tech. fellowship route for selected candidates who also secure admission to an approved specialization and institute.",
    selection: "The 2027 notice lists Metallurgical Engineering as an eligible screening discipline. Engineering applicants need 60% aggregate; where the university has no CGPA-conversion ordinance, 6.0/10 is the stated equivalent. Screening can use the BARC CBT and/or an eligible GATE score, followed by interview. The same notice lists a ₹74,000 monthly training stipend, Level 10 basic pay of ₹56,100 on appointment and approximately ₹1,37,000 monthly emoluments for a Mumbai posting at joining (allowances and increments affect the figure); selected trainees also undertake a three-year DAE service bond after training.",
    courses: "MT201 · MT202 · MT252 · MT254 · MT400 · MT409 · MT453 · MT454",
    skills: "Thermodynamics, phase equilibria, physical metallurgy, corrosion, characterization, process modelling and clear technical communication.",
    steps: [
      "Protect your CGPA and verify NITK's official CGPA-to-percentage conversion rule.",
      "Build GATE MT fundamentals alongside the BARC technical syllabus; do not rely on GATE alone because the BARC CBT is a separate screening channel.",
      "Use a project in corrosion, phase transformations, nuclear materials or computational materials to develop interview depth.",
      "Apply only in the cycle whose degree-completion date and qualifying-degree rules you satisfy."
    ],
    links: [
      { label: "BARC recruitment notices", href: "https://barc.gov.in/careers/recruitment.html" },
      { label: "OCES / DGFS application portal", href: "https://www.barcocesexam.in/" }
    ]
  },
  {
    id: "drdo",
    short: "DRDO",
    title: "Scientist B · defence and strategic materials",
    fit: "A direct research-and-development route if you want to work on materials for defence, aerospace and high-performance systems.",
    route: "Recruitment is advertisement-driven, not a guaranteed annual intake. RAC advertisements have included Material Engineering / Materials Science / Metallurgical Engineering posts.",
    selection: "DRDO RAC Advertisement 156 (2025) required a First Class B.E./B.Tech. in Metallurgy for its material/metallurgy post and accepted GATE Metallurgical Engineering (MT) or Engineering Sciences (XE), followed by interview. Treat this as a precedent; the next advertisement controls eligibility, paper codes and vacancies.",
    courses: "MT160 · MT202 · MT254 · MT306 · MT357 · MT407 · MT410 · MT451 · MT453 · MT456",
    skills: "Physical metallurgy, mechanical behaviour, microscopy, failure analysis, composites, coatings, high-temperature materials and evidence-led problem solving.",
    steps: [
      "Keep the academic record safely above the exact First Class threshold in the future advertisement.",
      "Prepare GATE MT as the common technical base; inspect each RAC notice for the accepted paper code and qualifying degree wording.",
      "Develop one defensible materials project with reproducible experiments or computations, uncertainty analysis and a technical report.",
      "Track RAC notices directly; a strong GATE score is a shortlisting input, not an appointment guarantee."
    ],
    links: [
      { label: "DRDO Recruitment and Assessment Centre", href: "https://rac.gov.in/" },
      { label: "RAC Advertisement 156 (2025)", href: "https://rac.gov.in/download/advt_156.pdf" }
    ]
  },
  {
    id: "industry",
    short: "PSU / INDUSTRY",
    title: "Metallurgical engineer · production, process and reliability",
    fit: "The broadest employment route: steel, non-ferrous metals, mining and mineral processing, manufacturing, quality, corrosion and materials reliability.",
    route: "Use GATE MT where a recruitment notice explicitly accepts it; also monitor direct graduate-engineer / management-trainee recruitment, campus hiring and specialist openings. PSU recruitment patterns and degree-name rules vary by employer and year.",
    selection: "GATE qualification does not guarantee a PSU job, and not every PSU recruits Metallurgical Engineering graduates through GATE every year. Read the exact notification for degree title, paper code, marks/CGPA threshold, age, category rules and selection stages.",
    courses: "MT201 · MT251 · MT253 · MT256 · MT300 · MT301 · MT350 · MT400 · MT401 · MT405 · MT406",
    skills: "Process metallurgy, heat and mass transfer, steelmaking/extraction, process control, quality systems, root-cause analysis, safety and plant economics.",
    steps: [
      "Choose one industrial domain to understand deeply: ferrous, non-ferrous, mineral processing, corrosion or manufacturing.",
      "Use laboratory courses and plant-oriented electives to build practical understanding, not just exam notes.",
      "Prepare GATE MT while monitoring SAIL, NALCO, NMDC, MOIL, Hindustan Copper, RINL and other employer career notices.",
      "Build evidence of process improvement, quality analysis, failure investigation or simulation in your project portfolio."
    ],
    links: [
      { label: "GATE 2027 papers and syllabus", href: "https://gate2027.iitm.ac.in/exam_papers_and_syllabus" },
      { label: "GATE opportunities and eligibility", href: "https://gate2027.iitm.ac.in/eligibility_criteria" }
    ]
  },
  {
    id: "research",
    short: "M.TECH / PhD",
    title: "Computational materials science · modelling and research",
    fit: "The best route if you want to use substantial mathematics in metallurgy and build towards research, advanced R&D or academia.",
    route: "Build a strong undergraduate record, a research project and a GATE MT score. Apply to relevant M.Tech./M.S. programmes; use the programme's own eligibility and selection rules. BARC DGFS is a separate, employment-linked M.Tech. route for selected OCES candidates.",
    selection: "The 2027 DGFS list includes Materials Science, Process Engineering, Corrosion Science and Engineering, Metallurgical Engineering and Materials Engineering at IIT Madras. The exact approved programmes and participating institutes can change by cycle.",
    courses: "MA110 · MA111 · CS100 · MT201 · MT202 · MT251 · MT252 · MT303 · MT403 · MT454 · MT455",
    skills: "Linear algebra, calculus, differential equations, probability, statistics, optimization, numerical methods, Python/C++, scientific computing and physical interpretation.",
    steps: [
      "Make physical metallurgy and thermodynamics mathematically strong: derive models and understand assumptions rather than memorising results.",
      "Build Python scientific-computing fluency, then numerical methods and one computational materials toolchain.",
      "Complete a 4–6 month project with a clear research question, reproducible code, validation and uncertainty analysis.",
      "Use the project and academic record to target M.Tech./M.S. research groups; decide on a PhD after testing whether you enjoy research."
    ],
    links: [
      { label: "GATE 2027 MT syllabus", href: "https://gate2027.iitm.ac.in/exam_papers_and_syllabus" },
      { label: "BARC DGFS specializations", href: "https://barc.gov.in/careers/recruitment.html" }
    ]
  }
];

const COURSE_GROUPS = [
  {
    title: "Common technical foundation",
    courses: "MT201 · MT202 · MT251 · MT252",
    note: "Thermodynamics, kinetics, physical metallurgy, transport and phase equilibria. These support almost every serious metallurgy route."
  },
  {
    title: "DAE / defence / advanced materials",
    courses: "MT254 · MT306 · MT357 · MT400 · MT407 · MT409 · MT410 · MT451 · MT453 · MT456",
    note: "Characterization, fracture, aerospace and nuclear materials, corrosion, composites, coatings and advanced microscopy."
  },
  {
    title: "Plant / process / industrial engineering",
    courses: "MT253 · MT256 · MT300 · MT301 · MT307 · MT350 · MT401 · MT402 · MT404 · MT405 · MT406",
    note: "Extractive metallurgy, process control, iron and steel production, heat treatment, forming, foundry and refining."
  },
  {
    title: "Computational / research direction",
    courses: "MT201 · MT202 · MT252 · MT303 · MT403 · MT454 · MT455 · MT457",
    note: "Phase transformations, electronic and functional materials, modelling and simulation. Pair these with mathematics and programming."
  }
];

const PROJECTS = [
  {
    title: "Phase-transformation kinetics from published data",
    focus: "MT201 · MT202 · MT301 · MT403",
    detail: "Extract a well-defined published dataset, fit JMAK/Avrami or other physically justified kinetic models, compare assumptions, quantify parameter uncertainty and test predictions on held-out conditions. A good fit alone is not a research result: the contribution must be a meaningful comparison, new analysis or improved physical interpretation."
  },
  {
    title: "Microstructure image analysis",
    focus: "MT202 · MT254 · MT304 · MT456",
    detail: "Use openly available micrographs to build a reproducible pipeline for segmentation, grain/phase descriptors and uncertainty-aware measurements. Validate image-derived quantities against known measurements before making property claims."
  },
  {
    title: "Computational phase stability / materials data",
    focus: "MT201 · MT252 · MT303 · MT454",
    detail: "Build a small, well-scoped computational study around phase stability or a materials-property dataset. Compare a physics-based baseline with a data-driven model and report where each fails. Keep the computation laptop-scale and document the provenance and limitations of every dataset."
  }
];

export default function CareerPathwaysPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedPath, setSelectedPath] = useState("dae");

  useEffect(() => {
    setTheme(loadTheme());
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const active = PATHWAYS.find((path) => path.id === selectedPath) ?? PATHWAYS[0];

  return (
    <div className="semester-hub career-pathways-page">
      <SiteHeader
        root="../../"
        theme={theme}
        onToggleTheme={toggleTheme}
        local={[
          { label: "Programme", href: "/", current: false },
          { label: "Study path", href: "/study-path/", current: false },
          { label: "Degree planner", href: "/degree-planner/", current: false },
          { label: "Career pathways", href: "/career-pathways/", current: true }
        ]}
      />

      <div className="semester-layout">
        <aside className="semester-sidebar" aria-label="Metallurgy career navigation">
          <Link className="semester-back" href="/">← <span>Metallurgy programme</span></Link>
          <div className="semester-brand">
            <span className="semester-brand-mark">↗</span>
            <div><strong>Career pathways</strong><small>Research · industry · public service</small></div>
          </div>
          <div className="semester-sidebar-label">PLAN YOUR NEXT STEP</div>
          <div className="career-sidebar-links">
            <a href="#pathways">Compare pathways</a>
            <a href="#course-map">Course foundations</a>
            <a href="#project-work">Research project</a>
            <a href="#semester-plan">Semester 4 onward</a>
            <a href="#exam-reality">Exam eligibility</a>
          </div>
          <Link href="/study-path/" className="semester-year semester-planner-link">
            <span className="semester-year-number">M</span>
            <span className="semester-year-copy"><strong>Study path</strong><small>Study the materials engineering core</small></span>
            <span className="semester-year-arrow">→</span>
          </Link>
          <Link href="/degree-planner/" className="semester-year semester-planner-link">
            <span className="semester-year-number">∑</span>
            <span className="semester-year-copy"><strong>Degree planner</strong><small>CGPA and study allocation</small></span>
            <span className="semester-year-arrow">→</span>
          </Link>
          <div className="semester-sidebar-note">
            <span>YOUR PROGRAMME</span>
            <strong>NITK · B.Tech.</strong>
            <small>Use your actual registration and grade card. The course catalogue does not assign courses to semesters.</small>
          </div>
        </aside>

        <main className="semester-main career-main">
          <div className="career-breadcrumb"><Link href="/">METALLURGY</Link> <span>/</span> CAREER PATHWAYS</div>

          <section className="career-hero">
            <div>
              <div className="semester-eyebrow">NITK · METALLURGICAL AND MATERIALS ENGINEERING</div>
              <h1>Build a career around materials.</h1>
              <p>Connect your metallurgy degree to scientific research, strategic engineering, industrial leadership or advanced materials modelling. Keep the mathematics and computational route open alongside core metallurgy.</p>
            </div>
            <div className="career-hero-mark" aria-hidden="true">⚗</div>
          </section>

          <section className="career-opening-grid" aria-label="Career strategy">
            <article className="career-opening-card">
              <span className="career-card-kicker">GOVERNMENT R&D</span>
              <strong>BARC / DAE · DRDO</strong>
              <p>GATE or screening exam, interview and strong subject fundamentals. The exact eligibility is advertisement-specific.</p>
            </article>
            <article className="career-opening-card">
              <span className="career-card-kicker">INDUSTRY</span>
              <strong>PSU · core engineering</strong>
              <p>Production, process metallurgy, quality, reliability, extraction, corrosion and materials engineering.</p>
            </article>
            <article className="career-opening-card">
              <span className="career-card-kicker">RESEARCH</span>
              <strong>M.Tech. · M.S. · PhD</strong>
              <p>Physical metallurgy plus applied mathematics, computation and a research-quality project.</p>
            </article>
          </section>

          <section className="career-panel" id="pathways" aria-labelledby="career-pathways-title">
            <div className="career-panel-heading">
              <div><span className="semester-eyebrow">01 · CHOOSE A DIRECTION</span><h2 id="career-pathways-title">Compare the routes</h2></div>
              <span className="career-panel-note">Select a route to see its entry requirements and preparation.</span>
            </div>
            <div className="career-path-tabs" role="group" aria-label="Select a career pathway">
              {PATHWAYS.map((path) => (
                <button
                  type="button"
                  key={path.id}
                  className={selectedPath === path.id ? "is-active" : ""}
                  aria-pressed={selectedPath === path.id}
                  onClick={() => setSelectedPath(path.id)}
                >
                  {path.short}
                </button>
              ))}
            </div>
            <div className="career-path-detail" aria-live="polite">
              <div className="career-path-title-row">
                <div><span className="career-card-kicker">{active.short}</span><h3>{active.title}</h3></div>
                <span className="career-fit-tag">PATHWAY</span>
              </div>
              <p className="career-path-fit">{active.fit}</p>
              <div className="career-detail-grid">
                <article><span>ENTRY ROUTE</span><p>{active.route}</p></article>
                <article><span>SELECTION REALITY</span><p>{active.selection}</p></article>
                <article><span>RELEVANT NITK COURSES</span><p>{active.courses}</p></article>
                <article><span>SKILLS TO BUILD</span><p>{active.skills}</p></article>
              </div>
              <div className="career-steps">
                <h4>Preparation sequence</h4>
                <ol>{active.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              </div>
              <div className="career-resource-links">
                {active.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
              </div>
            </div>
          </section>

          <section className="career-panel" id="course-map" aria-labelledby="career-course-map-title">
            <div className="career-panel-heading">
              <div><span className="semester-eyebrow">02 · USE YOUR DEGREE WELL</span><h2 id="career-course-map-title">Course foundations by direction</h2></div>
              <span className="career-panel-note">Course codes are from your supplied NITK catalogue.</span>
            </div>
            <div className="career-course-grid">
              {COURSE_GROUPS.map((group) => (
                <article className="career-course-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <strong>{group.courses}</strong>
                  <p>{group.note}</p>
                </article>
              ))}
            </div>
            <p className="career-catalogue-note">This is a subject-to-career map, not a semester timetable. Your supplied curriculum lists courses and credits but does not assign each course to a semester. Add only the courses you are actually allotted in the <Link href="/degree-planner/">degree planner</Link>.</p>
          </section>

          <section className="career-panel" id="project-work" aria-labelledby="career-project-title">
            <div className="career-panel-heading">
              <div><span className="semester-eyebrow">03 · BUILD RESEARCH EVIDENCE</span><h2 id="career-project-title">Laptop-scale project directions</h2></div>
              <span className="career-panel-note">A focused 4–6 month project is more useful than several shallow certificates.</span>
            </div>
            <div className="career-project-grid">
              {PROJECTS.map((project, index) => (
                <article className="career-project-card" key={project.title}>
                  <span className="career-project-index">0{index + 1}</span>
                  <h3>{project.title}</h3>
                  <span className="career-project-focus">{project.focus}</span>
                  <p>{project.detail}</p>
                </article>
              ))}
            </div>
            <div className="career-project-output">
              <strong>What a serious project should produce</strong>
              <p>A precise research question, literature map, clean dataset, reproducible code, physically justified model, validation against independent evidence, uncertainty/sensitivity analysis and a technical report. A publication is a possible outcome, not something any project can guarantee.</p>
            </div>

            <div className="career-toolbox">
              <h3>Open tools and data to start with</h3>
              <div className="career-tool-links">
                <a href="https://pycalphad.readthedocs.io/en/latest/" target="_blank" rel="noreferrer"><strong>pycalphad</strong><span>Open-source CALPHAD calculations and phase diagrams</span></a>
                <a href="https://docs.materialsproject.org/downloading-data/using-the-api/getting-started" target="_blank" rel="noreferrer"><strong>Materials Project API</strong><span>Open computed materials-property data; check whether each dataset fits your alloy question</span></a>
                <a href="https://github.com/materialsproject/matbench" target="_blank" rel="noreferrer"><strong>Matbench</strong><span>Curated benchmarks for materials-property machine learning</span></a>
                <a href="https://imagej.github.io/learn/" target="_blank" rel="noreferrer"><strong>ImageJ / Fiji</strong><span>Scientific image processing, segmentation and measurement</span></a>
                <a href="https://docs.scipy.org/doc/scipy/" target="_blank" rel="noreferrer"><strong>SciPy</strong><span>Numerical optimization, statistics and model fitting</span></a>
              </div>
              <p className="career-tool-note">CALPHAD calculations require a suitable thermodynamic database; software alone does not supply validated alloy parameters. Materials Project and Matbench are useful computational-materials resources, but neither should be presented as a substitute for a domain-specific steel or alloy dataset.</p>
            </div>
          </section>

          <section className="career-panel" id="semester-plan" aria-labelledby="career-semester-plan-title">
            <div className="career-panel-heading">
              <div><span className="semester-eyebrow">04 · EXECUTION</span><h2 id="career-semester-plan-title">Semester 4 onward</h2></div>
              <span className="career-panel-note">Milestones only; follow the courses actually registered in each semester.</span>
            </div>
            <div className="career-timeline">
              <article><span>NOW · SEMESTER 4</span><h3>Secure the academic base</h3><p>Enter your official CGPA and completed graded credits in the degree planner. Confirm the NITK conversion rule, protect eligibility thresholds and build calculus, linear algebra, probability and Python foundations.</p></article>
              <article><span>NEXT · SEMESTERS 5–6</span><h3>Choose a technical direction</h3><p>Deepen thermodynamics, physical metallurgy, kinetics, phase diagrams and transport as they appear in your registration. Start GATE MT preparation when eligible and select one project question with a faculty mentor or research group.</p></article>
              <article><span>PROJECT · 4–6 MONTHS</span><h3>Produce verifiable work</h3><p>Complete one reproducible computational or data-analysis project. Keep the code, assumptions, validation, uncertainty and technical writing strong enough for an internship or research interview.</p></article>
              <article><span>FINAL YEAR</span><h3>Apply across the routes you still want</h3><p>Use your final CGPA, GATE score, project and actual eligibility to apply to BARC/DAE, DRDO, PSU/core roles and relevant M.Tech./M.S. programmes. Do not rely on a single recruitment cycle.</p></article>
            </div>
          </section>

          <section className="career-panel" id="exam-reality" aria-labelledby="career-exam-reality-title">
            <div className="career-panel-heading">
              <div><span className="semester-eyebrow">05 · READ THE RULES CORRECTLY</span><h2 id="career-exam-reality-title">Current exam and eligibility facts</h2></div>
            </div>
            <div className="career-reality-grid">
              <article>
                <span className="career-card-kicker">BARC OCES / DGFS 2027</span>
                <h3>Good target role, wrong graduating cohort if you are in Semester 4.</h3>
                <p>The 2027 notice explicitly includes Metallurgical and Materials Engineering, but requires the qualifying degree's academic requirements to be completed before 31 July 2027. Applications close 12 January 2027. If you are currently in Semester 4, treat this cycle as a reference for the next eligible intake rather than an application target.</p>
                <p>For engineering disciplines the notice states 60% aggregate; 6.0/10 is the fallback only when the university has no CGPA conversion ordinance. Check NITK's rule before translating your CGPA.</p>
                <a href="https://barc.gov.in/careers/recruitment.html" target="_blank" rel="noreferrer">BARC official recruitment page ↗</a>
              </article>
              <article>
                <span className="career-card-kicker">GATE 2027</span>
                <h3>Use the revised MT syllabus as a study map.</h3>
                <p>GATE 2027 permits B.Tech. students currently in the third year or higher. If you are in Semester 4, you do not meet that year's year-of-study condition; your first likely attempt is the next cycle after entering third year. Re-check the official rules for that cycle.</p>
                <a href="https://gate2027.iitm.ac.in/exam_papers_and_syllabus" target="_blank" rel="noreferrer">Official GATE MT syllabus ↗</a>
                <a href="https://gate2027.iitm.ac.in/eligibility_criteria" target="_blank" rel="noreferrer">GATE eligibility ↗</a>
              </article>
              <article>
                <span className="career-card-kicker">DRDO RAC</span>
                <h3>Vacancy-driven, not a guaranteed annual exam.</h3>
                <p>The 2025 RAC advertisement included a metallurgy/materials post accepting GATE MT or XE and requiring a First Class metallurgy degree. The exact degree wording, marks threshold, accepted GATE paper and vacancy count must be checked again in the next advertisement.</p>
                <a href="https://rac.gov.in/" target="_blank" rel="noreferrer">DRDO RAC official portal ↗</a>
              </article>
              <article>
                <span className="career-card-kicker">UPSC ENGINEERING SERVICES</span>
                <h3>There is no Metallurgical Engineering paper.</h3>
                <p>The 2027 examination lists Civil, Mechanical, Electrical and Electronics &amp; Telecommunication categories. Its general educational minimum is an engineering degree, but this is not a metallurgy-specific route; check the chosen category and every service's degree rules before investing in it.</p>
                <a href="https://www.upsc.gov.in/active-examinations/engineering-services-preliminary-examination-2027/" target="_blank" rel="noreferrer">UPSC ESE 2027 notice ↗</a>
              </article>
            </div>
          </section>

          <section className="career-panel career-math-panel" aria-labelledby="career-math-title">
            <div className="career-panel-heading">
              <div><span className="semester-eyebrow">THE TECHNICAL ADVANTAGE</span><h2 id="career-math-title">Use mathematics as a multiplier</h2></div>
            </div>
            <p>Do not create a second mathematics curriculum inside Metallurgy. Keep mathematical theory in the canonical Mathematics section and apply it here: thermodynamics and optimization, kinetics and differential equations, transport and PDEs, characterization and statistics, materials modelling and numerical methods. Python first; C++ when performance or simulation architecture justifies it.</p>
            <div className="career-math-links" aria-label="Related learning pathways">
              <a href="../../mathematics/"><strong>Mathematics</strong><span>Canonical home for mathematical theory and foundations ↗</span></a>
              <a href="../../quant-trading/"><strong>Quant Trading</strong><span>Separate applied pathway for quantitative finance and markets ↗</span></a>
            </div>
            <p className="career-math-ownership">These foundations transfer between quantitative finance and computational materials, but keep their curricula and progress in their respective sections. Metallurgy applies the methods to materials problems; it does not duplicate either track.</p>
            <div className="career-math-tags"><span>Linear algebra</span><span>Calculus</span><span>ODE / PDE</span><span>Probability &amp; statistics</span><span>Optimization</span><span>Numerical methods</span><span>Python / C++</span></div>
          </section>

          <div className="career-footer">
            <span>Recruitment rules change by cycle. Verify the current official advertisement before applying.</span>
            <Link href="/degree-planner/">Open your degree planner →</Link>
          </div>
        </main>
      </div>
    </div>
  );
}
