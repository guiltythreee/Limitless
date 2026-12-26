"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import SiteHeader from "../platform/SiteHeader";
import { loadTheme, saveTheme } from "../lib/progress";
import { COURSE_CATEGORIES, DEGREE_COURSES, HONORS_REQUIREMENT_NOTE, PROGRAMME_ELECTIVE_POOL, PROGRAMME_SEMESTER_PLAN } from "./catalog";
import { HUB_COURSES } from "../courses/hub-courses";
import {
  calculateDegreePlanMetrics,
  calculateWeeklyAllocations,
  createPlannedCourse,
  DEFAULT_DEGREE_PLAN,
  DEGREE_PLANNER_STORAGE_KEY,
  sanitiseDegreePlan,
  type DegreePlan,
  type PlannedCourse,
} from "./model";

const SEMESTERS = [4, 5, 6, 7, 8];
const formatNumber = (value: number | null, digits = 2) =>
  value === null || !Number.isFinite(value) ? "—" : value.toFixed(digits);
const parseInput = (value: string) => { if (value.trim() === "") return null; const parsed = Number(value); return Number.isFinite(parsed) ? parsed : null; };

export default function DegreePlannerPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [plan, setPlan] = useState<DegreePlan>({ ...DEFAULT_DEGREE_PLAN, entries: [] });
  const [loaded, setLoaded] = useState(false);
  const [activeSemester, setActiveSemester] = useState(4);
  const [catalogQuery, setCatalogQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState("");
  const [customOpen, setCustomOpen] = useState(false);
  const [customCode, setCustomCode] = useState("");
  const [customTitle, setCustomTitle] = useState("");
  const [customCredits, setCustomCredits] = useState("3");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setTheme(loadTheme());
    try {
      const raw = window.localStorage.getItem(DEGREE_PLANNER_STORAGE_KEY);
      if (raw) setPlan(sanitiseDegreePlan(JSON.parse(raw)));
    } catch {
      setPlan({ ...DEFAULT_DEGREE_PLAN, entries: [] });
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(DEGREE_PLANNER_STORAGE_KEY, JSON.stringify(plan));
    } catch {
      setNotice("Browser storage is unavailable. Keep a separate copy of your plan.");
    }
  }, [loaded, plan]);

  const metrics = useMemo(() => calculateDegreePlanMetrics(plan), [plan]);
  const semesterEntries = useMemo(
    () => plan.entries.filter((entry) => entry.semester === activeSemester),
    [plan.entries, activeSemester],
  );
  const allocations = useMemo(
    () => new Map(calculateWeeklyAllocations(semesterEntries, plan.weeklyStudyHours).map((row) => [row.entryId, row.hours])),
    [semesterEntries, plan.weeklyStudyHours],
  );
  const activeMetrics = metrics.semesters.find((item) => item.semester === activeSemester);
  const usedCodes = useMemo(() => new Set(plan.entries.map((entry) => entry.code.toUpperCase())), [plan.entries]);
  const filteredCourses = useMemo(() => {
    const query = catalogQuery.trim().toLowerCase();
    return DEGREE_COURSES.filter((course) =>
      !usedCodes.has(course.code.toUpperCase()) &&
      (!query || course.code.toLowerCase().includes(query) || course.title.toLowerCase().includes(query)),
    );
  }, [catalogQuery, usedCodes]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const updatePlan = (patch: Partial<DegreePlan>) =>
    setPlan((current) => ({ ...current, ...patch }));

  const updateEntry = (id: string, patch: Partial<PlannedCourse>) =>
    setPlan((current) => ({
      ...current,
      entries: current.entries.map((entry) => entry.id === id ? { ...entry, ...patch } : entry),
    }));

  const addCatalogCourse = () => {
    const course = DEGREE_COURSES.find((item) => item.code === selectedCode);
    if (!course) {
      setNotice("Choose a course from the catalogue first.");
      return;
    }
    if (usedCodes.has(course.code.toUpperCase())) {
      setNotice(`${course.code} is already in your plan. A course is listed once so its credits are not double-counted.`);
      return;
    }
    setPlan((current) => ({ ...current, entries: [...current.entries, createPlannedCourse(course, activeSemester)] }));
    setSelectedCode("");
    setNotice(`${course.code} added to Semester ${activeSemester}.`);
  };

  const addCustomCourse = () => {
    const code = customCode.trim().toUpperCase();
    const title = customTitle.trim();
    const credits = Number(customCredits);
    if (!code || !title || !Number.isFinite(credits) || credits <= 0 || credits > 50) {
      setNotice("Enter a course code, title and a credit value between 0 and 50.");
      return;
    }
    if (usedCodes.has(code)) {
      setNotice(`${code} is already in your plan.`);
      return;
    }
    const course = { code, title, credits, category: "Custom / other" };
    const entry = createPlannedCourse(course, activeSemester, `custom-${code.toLowerCase()}-${activeSemester}`);
    setPlan((current) => ({ ...current, entries: [...current.entries, entry] }));
    setCustomCode("");
    setCustomTitle("");
    setCustomCredits("3");
    setCustomOpen(false);
    setNotice(`${code} added to Semester ${activeSemester}.`);
  };

  const currentCgpaLabel = plan.currentCgpa === null ? "Not entered" : formatNumber(plan.currentCgpa);
  const requiredAverageLabel = metrics.requiredAverage === null
    ? "—"
    : metrics.targetAlreadyMet
      ? "Already met"
      : metrics.targetImpossible
        ? "Above 10.00"
        : formatNumber(metrics.requiredAverage);
  const projectionLabel = metrics.projectedCgpa === null ? "—" : formatNumber(metrics.projectedCgpa);

  return (
    <div className="semester-hub degree-planner-page">
      <SiteHeader
        root="../../"
        theme={theme}
        onToggleTheme={toggleTheme}
        local={[
          { label: "Programme", href: "/", current: false },
          { label: "Study path", href: "/study-path/", current: false },
          { label: "Degree planner", href: "/degree-planner/", current: true },
          { label: "Career pathways", href: "/career-pathways/", current: false },
        ]}
      />

      <div className="semester-layout">
        <aside className="semester-sidebar" aria-label="Degree planner navigation">
          <Link className="semester-back" href="/">← <span>Metallurgy programme</span></Link>
          <div className="semester-brand">
            <span className="semester-brand-mark">∑</span>
            <div><strong>Degree planner</strong><small>CGPA · credits · study load</small></div>
          </div>
          <div className="semester-sidebar-label">PLAN BY SEMESTER</div>
          <div className="semester-year-list">
            {SEMESTERS.map((semester) => {
              const summary = metrics.semesters.find((item) => item.semester === semester);
              return (
                <button
                  key={semester}
                  type="button"
                  className={"semester-year " + (activeSemester === semester ? "is-active" : "")}
                  aria-pressed={activeSemester === semester}
                  onClick={() => { setActiveSemester(semester); setNotice(""); }}
                >
                  <span className="semester-year-number">{semester}</span>
                  <span className="semester-year-copy"><strong>Semester {semester}</strong><small>{summary?.plannedCredits ?? 0} planned credits</small></span>
                  <span className="semester-year-arrow">{activeSemester === semester ? "−" : "+"}</span>
                </button>
              );
            })}
          <Link href="/career-pathways/" className="semester-year semester-planner-link">
            <span className="semester-year-number">↗</span>
            <span className="semester-year-copy"><strong>Career pathways</strong><small>Research, PSU and industry</small></span>
            <span className="semester-year-arrow">→</span>
          </Link>
          </div>
          <div className="semester-sidebar-note">
            <span>YOUR STARTING POINT</span>
            <strong>{currentCgpaLabel} CGPA</strong>
            <small>Enter your latest official CGPA and completed graded credits to calculate a meaningful projection.</small>
          </div>
        </aside>

        <main className="semester-main dp-main">
          <div className="dp-breadcrumb"><Link href="/">METALLURGY</Link> <span>/</span> DEGREE PLANNER</div>
          <section className="dp-hero">
            <div>
              <div className="semester-eyebrow">NITK · METALLURGICAL AND MATERIALS ENGINEERING</div>
              <h1>Take control of your CGPA.</h1>
              <p>Build your Semester 4–8 course plan, test grade scenarios and direct study time towards the courses that need it most.</p>
            </div>
            <div className="dp-hero-mark" aria-hidden="true">∑</div>
          </section>

          <section className="dp-panel dp-programme-map" aria-labelledby="dp-programme-map-title">
            <details>
              <summary id="dp-programme-map-title">
                <span><span className="semester-eyebrow">OFFICIAL SUGGESTED PLAN</span><strong>View the full programme · Semesters 1–8</strong></span>
                <small>Four years · eight actual semesters</small>
              </summary>
              <p className="dp-help">Semester placement follows the NITK 2025 suggested plan. The CGPA planner below remains focused on Semesters 4–8 because its starting CGPA should already include completed semesters. Confirm your actual registration against your admission-batch curriculum.</p>
              <div className="dp-programme-years">
                {[1, 2, 3, 4].map((year) => (
                  <section className="dp-programme-year" key={year} aria-label={"Year " + year}>
                    <h3>{"Year " + year}</h3>
                    <div className="dp-programme-semesters">
                      {PROGRAMME_SEMESTER_PLAN.filter((item) => item.year === year).map((item) => {
                        const courses = item.courseCodes.map((code) => DEGREE_COURSES.find((course) => course.code === code)).filter((course) => course !== undefined);
                        const credits = courses.reduce((sum, course) => sum + course.credits, 0);
                        return (
                          <article className="dp-programme-semester" key={item.semester}>
                            <div className="dp-programme-semester-heading">
                              <strong>{"Semester " + item.semester}</strong>
                              <span>{credits} known credits</span>
                            </div>
                            <ul>
                              {courses.map((course) => {
                                const hasLearningContent = HUB_COURSES.some((manifest) => manifest.code === course.code);
                                return (
                                  <li key={course.code}>
                                    <span><b>{course.code}</b> · {course.title}</span>
                                    <small>{course.credits} cr · {hasLearningContent ? "Live course available" : "Catalogue entry only"}</small>
                                  </li>
                                );
                              })}
                            </ul>
                            {item.focusCourseCodes && <p className="dp-elective-note">Selected introductory subset: {item.focusCourseCodes.join(", ")} · {item.focusCourseCodes.reduce((sum, code) => sum + (DEGREE_COURSES.find((course) => course.code === code)?.credits ?? 0), 0)} credits.</p>}
                            {item.electiveNote && <p className="dp-elective-note">{item.electiveNote}</p>}
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
              <div className="dp-elective-pool">
                <strong>Programme-specific elective pool · not assigned to a semester</strong>
                <p>{PROGRAMME_ELECTIVE_POOL.map((course) => course.code + " · " + course.title).join("  |  ")}</p>
              </div>
              <p className="dp-content-boundary">A course listed here is part of the programme catalogue. “Live course available” is shown only when the course is present in the existing live course hub; catalogue-only entries do not imply lessons, exercises or assessments exist.</p>
            </details>
          </section>

          <section className="dp-metrics" aria-label="CGPA summary">
            <article className="dp-metric"><span>Current CGPA</span><strong>{currentCgpaLabel}</strong><small>From your latest grade card</small></article>
            <article className="dp-metric"><span>Provisional projection</span><strong>{projectionLabel}</strong><small>{metrics.assignedGradeCredits} future graded credits assigned</small></article>
            <article className="dp-metric"><span>Average needed</span><strong>{requiredAverageLabel}</strong><small>Across the GPA-counted credits in this plan</small></article>
            <article className="dp-metric"><span>Planned credits</span><strong>{metrics.plannedCredits}</strong><small>{metrics.gpaCredits} new CGPA credits + {metrics.repeatCredits} repeat credits</small></article>
          </section>

          <section className="dp-panel dp-baseline" aria-labelledby="dp-baseline-title">
            <div className="dp-panel-heading">
              <div><span className="semester-eyebrow">01 · STARTING POINT</span><h2 id="dp-baseline-title">Enter your latest academic record</h2></div>
              <span className="dp-tag">10-point scale</span>
            </div>
            <div className="dp-input-grid">
              <label className="dp-field">
                <span>Current CGPA</span>
                <input
                  type="number" min="0" max="10" step="0.01" inputMode="decimal"
                  value={plan.currentCgpa ?? ""}
                  placeholder="e.g. 6.80"
                  onChange={(event) => updatePlan({ currentCgpa: parseInput(event.target.value) })}
                />
              </label>
              <label className="dp-field">
                <span>Credits included in current CGPA</span>
                <input
                  type="number" min="0" max="500" step="1" inputMode="numeric"
                  value={plan.currentCgpaCredits ?? ""}
                  placeholder="IRIS CGPA denominator"
                  onChange={(event) => updatePlan({ currentCgpaCredits: parseInput(event.target.value) })}
                />
              </label>
              <label className="dp-field">
                <span>Target CGPA</span>
                <input
                  type="number" min="0" max="10" step="0.1" inputMode="decimal"
                  value={plan.targetCgpa}
                  onChange={(event) => updatePlan({ targetCgpa: Math.min(10, Math.max(0, parseInput(event.target.value) ?? 0)) })}
                />
              </label>
            </div>
            <p className="dp-help">Use the CGPA and its credit denominator shown by NITK/IRIS. Do not enter raw marks here: this planner does not assume a marks-to-grade conversion. Include failed-course credits or repeat adjustments exactly as your admission-batch regulations and IRIS calculation do.</p>
          </section>

          <section className="dp-panel" aria-labelledby="dp-plan-title">
            <div className="dp-panel-heading dp-plan-heading">
              <div><span className="semester-eyebrow">02 · COURSE PLAN</span><h2 id="dp-plan-title">Map the semesters ahead</h2><p>Choose the courses actually allotted to you. The uploaded programme structure gives course credits, not semester placement.</p></div>
              <div className="dp-hours-field">
                <label htmlFor="dp-weekly-hours">Study hours / week</label>
                <input id="dp-weekly-hours" type="number" min="0" max="100" step="0.5" value={plan.weeklyStudyHours} onChange={(event) => updatePlan({ weeklyStudyHours: Math.min(100, Math.max(0, parseInput(event.target.value) ?? 0)) })}/>
              </div>
            </div>

            <div className="dp-semester-tabs" role="group" aria-label="Choose semester">
              {SEMESTERS.map((semester) => {
                const summary = metrics.semesters.find((item) => item.semester === semester);
                return <button key={semester} type="button" className={activeSemester === semester ? "is-active" : ""} aria-pressed={activeSemester === semester} onClick={() => { setActiveSemester(semester); setNotice(""); }}>
                  <span>SEM {semester}</span><strong>{summary?.plannedCredits ?? 0} cr</strong>
                </button>;
              })}
            </div>

            <div className="dp-semester-summary">
              <div><span>Semester {activeSemester}</span><strong>{semesterEntries.length} courses</strong></div>
              <div><span>Planned load</span><strong>{activeMetrics?.plannedCredits ?? 0} credits</strong></div>
              <div><span>Estimated SGPA</span><strong>{formatNumber(activeMetrics?.sgpa ?? null)}</strong></div>
              <div><span>Grade points entered</span><strong>{activeMetrics?.gradedCredits ?? 0} / {activeMetrics?.gpaCredits ?? 0} cr</strong></div>
            </div>

            <div className="dp-add-course">
              <div className="dp-add-title"><strong>Add a course</strong><span>Course credits are prefilled from your supplied curriculum.</span></div>
              <div className="dp-add-controls">
                <label className="dp-field dp-course-search"><span>Search course catalogue</span><input type="search" value={catalogQuery} onChange={(event) => setCatalogQuery(event.target.value)} placeholder="Course code or title"/></label>
                <label className="dp-field dp-course-select"><span>Course</span>
                  <select value={selectedCode} onChange={(event) => setSelectedCode(event.target.value)}>
                    <option value="">Select a course…</option>
                    {COURSE_CATEGORIES.map((category) => {
                      const courses = filteredCourses.filter((course) => course.category === category);
                      return courses.length ? <optgroup label={category} key={category}>{courses.map((course) => <option key={course.code} value={course.code}>{course.code} · {course.title} ({course.credits} cr)</option>)}</optgroup> : null;
                    })}
                  </select>
                </label>
                <button className="dp-primary-button" type="button" onClick={addCatalogCourse} disabled={!selectedCode}>Add to Semester {activeSemester}</button>
              </div>
              <button className="dp-text-button" type="button" aria-expanded={customOpen} onClick={() => setCustomOpen((value) => !value)}>{customOpen ? "− Hide custom course" : "+ Add a custom / interdisciplinary course"}</button>
              {customOpen && <div className="dp-custom-fields">
                <label className="dp-field"><span>Course code</span><input value={customCode} onChange={(event) => setCustomCode(event.target.value)} placeholder="e.g. MA4xx"/></label>
                <label className="dp-field"><span>Course title</span><input value={customTitle} onChange={(event) => setCustomTitle(event.target.value)} placeholder="Course name"/></label>
                <label className="dp-field"><span>Credits</span><input type="number" min="0.5" max="50" step="0.5" value={customCredits} onChange={(event) => setCustomCredits(event.target.value)}/></label>
                <button className="dp-secondary-button" type="button" onClick={addCustomCourse}>Add custom course</button>
              </div>}
            </div>

            {notice && <p className="dp-notice" role="status">{notice}</p>}

            <div className="dp-course-list">
              {semesterEntries.length === 0 ? <div className="dp-empty">
                <strong>No courses added to Semester {activeSemester} yet.</strong>
                <span>Add the courses shown in your actual registration. You can change the grade points as estimates now and replace them with final results later.</span>
              </div> : semesterEntries.map((entry) => {
                const allocation = allocations.get(entry.id) ?? 0;
                return <article className="dp-course-row" key={entry.id}>
                  <div className="dp-course-identity">
                    <div className="dp-course-code">{entry.code} <span>{entry.credits} credits</span></div>
                    <strong>{entry.title}</strong>
                    <small>{entry.category}{entry.gpaIncluded === null ? " · GPA treatment needs confirmation" : entry.gpaIncluded ? " · CGPA counted" : " · excluded from CGPA"}</small>
                  </div>
                  <div className="dp-course-controls">
                    <label className="dp-field"><span>Grade point</span>
                      <input type="number" min="0" max="10" step="0.1" inputMode="decimal" placeholder="0–10" value={entry.gradePoint ?? ""} onChange={(event) => updateEntry(entry.id, { gradePoint: parseInput(event.target.value) })}/>
                    </label>
                    <label className="dp-field"><span>Attempt type</span>
                      <select value={entry.repeatOfBaseline ? "repeat" : "new"} onChange={(event) => updateEntry(entry.id, { repeatOfBaseline: event.target.value === "repeat", previousGradePoint: event.target.value === "repeat" ? entry.previousGradePoint : null })}>
                        <option value="new">New course</option>
                        <option value="repeat">Repeat already in CGPA</option>
                      </select>
                    </label>
                    {entry.repeatOfBaseline && <label className="dp-field"><span>Previous grade point</span>
                      <input type="number" min="0" max="10" step="0.1" inputMode="decimal" placeholder="0–10" value={entry.previousGradePoint ?? ""} onChange={(event) => updateEntry(entry.id, { previousGradePoint: parseInput(event.target.value) })}/>
                    </label>}
                    <label className="dp-field"><span>Difficulty</span>
                      <select value={entry.difficulty} onChange={(event) => updateEntry(entry.id, { difficulty: Number(event.target.value) })}>
                        {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value} / 5</option>)}
                      </select>
                    </label>
                    <label className="dp-field"><span>Confidence</span>
                      <select value={entry.confidence} onChange={(event) => updateEntry(entry.id, { confidence: Number(event.target.value) })}>
                        {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value} / 5</option>)}
                      </select>
                    </label>
                    <label className="dp-field"><span>Include in CGPA?</span>
                      <select value={entry.gpaIncluded === null ? "" : entry.gpaIncluded ? "yes" : "no"} onChange={(event) => updateEntry(entry.id, { gpaIncluded: event.target.value === "" ? null : event.target.value === "yes" })}>
                        <option value="">Confirm later</option>
                        <option value="yes">Yes · graded</option>
                        <option value="no">No · S / N / audit</option>
                      </select>
                    </label>
                  </div>
                  <div className="dp-course-footer">
                    <span>Suggested study allocation</span>
                    <strong>{allocation.toFixed(1)} h / week</strong>
                    <button type="button" className="dp-remove-button" onClick={() => setPlan((current) => ({ ...current, entries: current.entries.filter((item) => item.id !== entry.id) }))} aria-label={`Remove ${entry.code} from plan`}>Remove</button>
                  </div>
                </article>;
              })}
            </div>
            <p className="dp-help dp-allocation-note">Study allocation is a planning heuristic: credits × difficulty × (6 − confidence). It gives more time to high-credit courses you find difficult or feel less prepared for. It is not a prediction of grades; adjust it to your timetable and assessment dates.</p>
          </section>

          <section className="dp-panel dp-target-panel" aria-labelledby="dp-target-title">
            <div className="dp-panel-heading"><div><span className="semester-eyebrow">03 · TARGET CHECK</span><h2 id="dp-target-title">What average do you need?</h2></div></div>
            {metrics.requiredAverage === null ? <p className="dp-help">Enter a valid current CGPA and completed graded credits, then add at least one course marked as CGPA-counted.</p> :
              metrics.targetAlreadyMet ? <p className="dp-result dp-result-good">Your current CGPA already meets the target of {formatNumber(plan.targetCgpa)}. The planned courses still affect the final result, so keep assigning realistic grade-point estimates.</p> :
              metrics.targetImpossible ? <p className="dp-result dp-result-warning">A future average of {formatNumber(metrics.requiredAverage)} would be needed across the currently listed GPA-counted credits. That is above the 10-point maximum. Add any remaining graded credits that are not in the plan or revise the target.</p> :
              <p className="dp-result">To finish the currently planned GPA-counted credits at a CGPA of <strong>{formatNumber(plan.targetCgpa)}</strong>, you need an average of <strong>{formatNumber(metrics.requiredAverage)} / 10</strong> across those credits.</p>}
            <div className="dp-target-details">
              <span>{metrics.pendingGradeCourses} course grades not assigned</span>
              <span>{metrics.unconfirmedGpaCourses} course GPA treatments to confirm</span>
              <span>{metrics.assignedGradeCredits} future graded credits currently included in projection</span>
            </div>
          </section>

          <section className="dp-panel dp-notes">
            <div className="dp-panel-heading"><div><span className="semester-eyebrow">IMPORTANT NOTES</span><h2>Keep the calculation accurate</h2></div></div>
            <ul>
              <li>The programme map shows the official suggested placement for Semesters 1–8. Programme-specific electives remain in an unassigned pool because the suggested plan does not place individual elective courses. For CGPA projections, add only courses from your actual registration.</li>
              <li>Mandatory Learning Courses are left unclassified for CGPA until you confirm whether your batch records them as graded or S / N. Check the transcript before selecting the treatment.</li>
              <li>Only one planned row per course code is allowed. For a permitted repeat already included in your starting CGPA, select “Repeat already in CGPA” and enter its previous grade point. The model applies the grade-point difference without adding the credits again; use this only if your batch regulations treat a repeat this way.</li>
              <li>Honors: {HONORS_REQUIREMENT_NOTE}</li>
              <li>Projections are planning estimates. Your official SGPA/CGPA is determined by NITK's applicable academic regulations and published results.</li>
            </ul>
          </section>
          <div className="dp-save-status">{loaded ? "Plan saved in this browser · signed-in sync is supported" : "Loading saved plan…" } <Link href="/">Back to Metallurgy</Link></div>
        </main>
      </div>
    </div>
  );
}
