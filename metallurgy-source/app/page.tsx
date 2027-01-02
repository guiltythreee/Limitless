"use client";

import SiteHeader from "./platform/SiteHeader";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { loadTheme, saveTheme } from "./lib/progress";
import { HUB_COURSES } from "./courses/hub-courses";
import { METALLURGY_STUDIES_REGISTRATION } from "./studies/registration";
import { SEMESTER_FOUR_COURSES, SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE } from "./semester-four-courses";
import { DEGREE_COURSES, HONORS_REQUIREMENT_NOTE, PROGRAMME_ELECTIVE_POOL, PROGRAMME_SEMESTER_PLAN } from "./degree-planner/catalog";

const COURSES = HUB_COURSES;
const DEGREE_COURSE_BY_CODE = new Map(DEGREE_COURSES.map((course) => [course.code, course]));
const creditsForSemester = (semester: (typeof PROGRAMME_SEMESTER_PLAN)[number]) =>
  semester.courseCodes.reduce((sum, code) => sum + (DEGREE_COURSE_BY_CODE.get(code)?.credits ?? 0), 0);
type CourseId = (typeof COURSES)[number]["id"];

const totalFor = (course: (typeof COURSES)[number]) =>
  course.topics.reduce((sum, topic) => sum + topic.count, 0);

export default function Landing() {
  const router = useRouter();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedId, setSelectedId] = useState<CourseId>("mt201");
  const [courseOpen, setCourseOpen] = useState(false);
  const [snapshots, setSnapshots] = useState<ReturnType<NonNullable<typeof METALLURGY_STUDIES_REGISTRATION.readProgress>>>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("number");
  const [semester, setSemester] = useState("4");
  const semesters = PROGRAMME_SEMESTER_PLAN.map((item) => String(item.semester));
  const selectedSemester = PROGRAMME_SEMESTER_PLAN.find((item) => String(item.semester) === semester);
  const selectedCourses = selectedSemester?.courseCodes.flatMap((code) => {
    const course = DEGREE_COURSE_BY_CODE.get(code);
    return course ? [course] : [];
  }) ?? [];

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as { __limitlessMetallurgyCourse?: CourseId } | null;
      if (state?.__limitlessMetallurgyCourse && COURSES.some((course) => course.id === state.__limitlessMetallurgyCourse)) {
        setSelectedId(state.__limitlessMetallurgyCourse);
        setCourseOpen(true);
      } else {
        setCourseOpen(false);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    setTheme(loadTheme());
    try {
      setSnapshots(METALLURGY_STUDIES_REGISTRATION.readProgress?.() ?? []);
    } catch {
      setSnapshots([]);
    }
  }, []);

  const selected = COURSES.find((course) => course.id === selectedId) ?? COURSES[0];
  const snapshotById = useMemo(
    () => new Map(snapshots.map((snapshot) => [snapshot.contentId, snapshot])),
    [snapshots],
  );

  const rows = useMemo(() => {
    let result = selected.topics.filter((topic) => {
      const textMatch = !query.trim() ||
        topic.title.toLowerCase().includes(query.trim().toLowerCase()) ||
        topic.id.toLowerCase().includes(query.trim().toLowerCase());
      const snapshot = snapshotById.get(`${selected.id}:${topic.id}`);
      const currentStatus = snapshot?.status ?? "not-started";
      const statusMatch = status === "all" || status === currentStatus;
      return textMatch && statusMatch;
    });
    if (sort === "name") result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "questions") result = [...result].sort((a, b) => b.count - a.count);
    if (sort === "progress") {
      const rank = (id: string) => {
        const value = snapshotById.get(`${selected.id}:${id}`)?.status;
        return value === "completed" ? 2 : value === "in-progress" ? 1 : 0;
      };
      result = [...result].sort((a, b) => rank(a.id) - rank(b.id));
    }
    return result;
  }, [selected, query, status, sort, snapshotById]);

  const courseStats = (course: (typeof COURSES)[number]) => {
    const states = course.topics.map((topic) =>
      snapshotById.get(`${course.id}:${topic.id}`)?.status ?? "not-started"
    );
    return {
      completed: states.filter((value) => value === "completed").length,
      inProgress: states.filter((value) => value === "in-progress").length,
      notStarted: states.filter((value) => value === "not-started").length,
    };
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <div className="semester-hub">
      <SiteHeader root="../" theme={theme} onToggleTheme={toggleTheme} />

      <div className="semester-layout">
        <aside className="semester-sidebar" aria-label="Metallurgy courses">
          <a className="semester-back" href="../">← <span>Home</span></a>
          <div className="semester-brand">
            <span className="semester-brand-mark">⚗</span>
            <div><strong>Metallurgy</strong><small>{COURSES.length} courses available in the practice archive</small></div>
          </div>
          <div className="semester-sidebar-label">YEAR · SEMESTER</div>
          <div className="semester-year-list">
            {semesters.map((number) => (
              <button key={number} className={"semester-year " + (semester === number ? "is-active" : "")} aria-pressed={semester === number} onClick={() => { setSemester(number); setCourseOpen(false); }}>
                <span className="semester-year-number">{number}</span>
                <span className="semester-year-copy"><strong>Year {PROGRAMME_SEMESTER_PLAN.find((item) => String(item.semester) === number)?.year} · Semester {number}</strong><small>{(() => { const item = PROGRAMME_SEMESTER_PLAN.find((entry) => String(entry.semester) === number); return item ? `${item.courseCodes.length} courses · ${creditsForSemester(item)} credits` : "Catalogue" })()}</small></span>
                <span className="semester-year-arrow">{semester === number ? "−" : "+"}</span>
              </button>
            ))}
          </div>

          {/* a plain static page, so a normal anchor */}
          <a href="/metallurgy/topics/index.html" className="semester-year semester-planner-link">
            <span className="semester-year-number">★</span>
            <span className="semester-year-copy"><strong>Topic list</strong><small>One topic at a time, best links first</small></span>
            <span className="semester-year-arrow">→</span>
          </a>

          <Link href="/study-path/" className="semester-year semester-planner-link">
            <span className="semester-year-number">M</span>
            <span className="semester-year-copy"><strong>Study path</strong><small>Core materials engineering sequence</small></span>
            <span className="semester-year-arrow">→</span>
          </Link>

          <Link href="/degree-planner/" className="semester-year semester-planner-link">
            <span className="semester-year-number">∑</span>
            <span className="semester-year-copy"><strong>Degree planner</strong><small>CGPA and study allocation</small></span>
            <span className="semester-year-arrow">→</span>
          </Link>

          <Link href="/career-pathways/" className="semester-year semester-planner-link">
            <span className="semester-year-number">↗</span>
            <span className="semester-year-copy"><strong>Career pathways</strong><small>Research, PSU and industry</small></span>
            <span className="semester-year-arrow">→</span>
          </Link>

          <div className="semester-sidebar-note">
            <span>YOUR PROGRAMME</span>
            <strong>4 years · 8 semesters</strong>
            <small>Select a semester to view its available courses and learning materials.</small>
          </div>
        </aside>

        <main className="semester-main">
          {semester === "4" ? <>
            <div className="semester-main-heading">
              <div className="semester-breadcrumb">LIMITLESS <span>/</span> METALLURGY <span>/</span> YEAR 2 <span>/</span> SEMESTER 4</div>
              <div className="semester-title-row">
                <div>
                  <div className="semester-eyebrow">PROGRAMME CORE</div>
                  <h1>Semester 4</h1>
                  <p>Six Metallurgical and Materials Engineering courses, with the complete lesson sequence available in each course.</p>
                  <p className="semester-four-scope-note" role="note">{SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE}</p>
                </div>
                <div className="semester-title-symbol">⚗</div>
              </div>
              <div className="semester-summary">
                <div><strong>{SEMESTER_FOUR_COURSES.length}</strong><span>Courses</span></div>
                <div><strong>{creditsForSemester(PROGRAMME_SEMESTER_PLAN[3])}</strong><span>Credits</span></div>
                <div><strong>18</strong><span>Lecture periods</span></div>
                <div><strong>4 + 1</strong><span>Tutorial + practical periods</span></div>
              </div>
            </div>
            <section className="semester-course-panel semester-four-panel" aria-label="Semester 4 course sections">
              <div className="semester-panel-heading">
                <div><span className="semester-eyebrow">PROGRAMME CORE</span><h2>Semester 4 · Courses</h2></div>
                <span className="semester-tag">6 COURSES</span>
              </div>
              <div className="semester-course-grid">
                {SEMESTER_FOUR_COURSES.map((course, index) => (
                  <div className="semester-course-cell" key={course.code}>
                    <Link className="semester-course-card" href={course.code === "MT251" ? "/metallurgy/topics/#mt251" : `/semester-four/${course.code.toLowerCase()}/`}>
                      <span className="semester-course-card-top">
                        <span className="semester-course-symbol">{["∿", "◈", "⚒", "⌬", "⌁", "⎈"][index]}</span>
                        <span className="semester-course-index">0{index + 1}</span>
                      </span>
                      <span className="semester-course-card-code">{course.code} · SEMESTER 4</span>
                      <strong>{course.title}</strong>
                      <span className="semester-course-card-subtitle">Lecture · Tutorial · Practical: {course.contactHours}</span>
                      <span className="semester-course-card-meta">{course.credits} credits · {course.code === "MT251" ? "13 topics" : "6 lessons"} · 36 practice items</span>
                      <span className="semester-course-card-footer"><span>Topic-by-topic course map</span><b>{course.code === "MT251" ? "Open topics" : "Open lessons"} <span aria-hidden="true">→</span></b></span>
                    </Link>
                    {course.code === "MT251" ? (
                      <a className="semester-course-topics" href="/semester-four/mt251/" aria-label="Open the six MT251 lessons">6-lesson course view <span aria-hidden="true">→</span></a>
                    ) : (
                      <a className="semester-course-topics" href={`/metallurgy/topics/#${course.code.toLowerCase()}`} aria-label={`Videos, reading & past papers for ${course.code}`}>Videos, reading &amp; past papers <span aria-hidden="true">→</span></a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </> : semester !== "3" ? <section className="semester-course-panel" aria-live="polite">
            <div className="semester-panel-heading">
              <div><span className="semester-eyebrow">YEAR {selectedSemester?.year} · PROGRAMME PLAN</span><h2>Semester {semester} · Course catalogue</h2></div>
              <span className="semester-tag">{selectedCourses.length} COURSES</span>
            </div>
            <div className="semester-summary">
              <div><strong>{selectedCourses.length}</strong><span>Courses</span></div>
              <div><strong>{selectedSemester ? creditsForSemester(selectedSemester) : "—"}</strong><span>Credits</span></div>
              <div><strong>{selectedSemester?.electiveSlots ?? 0}</strong><span>Elective slots</span></div>
              <div><strong>{selectedSemester?.year ?? "—"}</strong><span>Year</span></div>
            </div>
            {selectedSemester?.focusCourseCodes?.length ? <p className="semester-four-note">First-year Chemistry and Metallurgy focus: {selectedSemester.focusCourseCodes.join(", ")}.</p> : null}
            <div className="semester-course-grid">
              {selectedCourses.map((course) => (
                <article className="semester-course-card" key={course.code}>
                  <span className="semester-course-card-code">{course.code} · {course.category}</span>
                  <strong>{course.title}</strong>
                  <span className="semester-course-card-subtitle">{course.credits} credits</span>
                  <span className="semester-course-card-meta">Programme catalogue entry</span>
                </article>
              ))}
            </div>
            {selectedSemester?.electiveNote ? <p className="semester-four-note">{selectedSemester.electiveNote}</p> : null}
            {selectedSemester?.electiveSlots ? <details className="semester-elective-details">
              <summary>Programme Specific Elective pool · {selectedSemester.electiveSlots} slots</summary>
              <div className="semester-elective-grid">
                {PROGRAMME_ELECTIVE_POOL.map((course) => <div key={course.code}><strong>{course.code}</strong><span>{course.title}</span><small>{course.credits} credits</small></div>)}
              </div>
            </details> : null}
            {semester === "8" ? <details className="semester-elective-details">
              <summary>Honours and Minor pathways</summary>
              <p>{HONORS_REQUIREMENT_NOTE}</p>
              <div className="semester-elective-grid">
                {DEGREE_COURSES.filter((course) => course.category === "Minor Course").map((course) => <div key={course.code}><strong>{course.code}</strong><span>{course.title}</span><small>{course.credits} credits</small></div>)}
              </div>
            </details> : null}
          </section> : semester === "3" && !courseOpen ? <>
            <div className="semester-main-heading">
              <div className="semester-breadcrumb">LIMITLESS <span>/</span> METALLURGY <span>/</span> YEAR 2 <span>/</span> SEMESTER 3</div>
              <div className="semester-title-row">
                <div>
                  <div className="semester-eyebrow">YOUR PROGRAMME</div>
                  <h1>Semester 3</h1>
                  <p>Five course learning spaces and the registered Workshop course.</p>
                </div>
                <div className="semester-title-symbol">⚗</div>
              </div>
              <div className="semester-summary">
                <div><strong>{PROGRAMME_SEMESTER_PLAN[2].courseCodes.length}</strong><span>Courses</span></div>
                <div><strong>{creditsForSemester(PROGRAMME_SEMESTER_PLAN[2])}</strong><span>Credits</span></div>
                <div><strong>{COURSES.reduce((sum, course) => sum + course.topics.length, 0)}</strong><span>Chapters</span></div>
                <div><strong>{COURSES.reduce((sum, course) => sum + totalFor(course), 0).toLocaleString("en-IN")}</strong><span>Questions</span></div>
              </div>
            </div>
            <section className="semester-course-panel" aria-label={`Semester ${semester} courses`}>
              <div className="semester-panel-heading">
                <div><span className="semester-eyebrow">AVAILABLE COURSES</span><h2>Semester 3 · Courses</h2></div>
                <span className="semester-tag">6 COURSES · 18 CREDITS</span>
              </div>
              <div className="semester-course-grid">
                {COURSES.map((course, index) => {
                  const stats = courseStats(course);
                  const completion = course.topics.length ? Math.round((stats.completed / course.topics.length) * 100) : 0;
                  const registration = DEGREE_COURSE_BY_CODE.get(course.code.toUpperCase());
                  return (
                    <button
                      type="button"
                      key={course.id}
                      className="semester-course-card"
                      onClick={() => { if (course.id === "mt200") { router.push("/mt200/"); return; } if (course.id === "wo200") { router.push("/wo200/"); return; } window.history.pushState({ ...(window.history.state ?? {}), __limitlessMetallurgyCourse: course.id }, "", window.location.href); setSelectedId(course.id); setCourseOpen(true); setQuery(""); setStatus("all"); setSort("number"); }}
                    >
                      <span className="semester-course-card-top">
                        <span className="semester-course-symbol">{course.symbol}</span>
                        <span className="semester-course-index">0{index + 1}</span>
                      </span>
                      <span className="semester-course-card-code">{course.code} · SEMESTER {semester}</span>
                      <strong>{course.title}</strong>
                      <span className="semester-course-card-subtitle">{course.subtitle}</span>
                      <span className="semester-course-card-meta">{registration?.credits} credits · {course.id === "mt200" ? "5 modules · 4 practice papers" : course.id === "wo200" ? "7 modules · 126 questions" : `${course.topics.length} chapters · ${totalFor(course).toLocaleString("en-IN")} questions`}</span>
                      {course.id === "mt202" && <span className="semester-course-card-extra">522 chapter-wise MCQs</span>}
                      <span className="semester-course-card-progress"><i style={{ width: `${completion}%` }} /></span>
                      <span className="semester-course-card-footer">{completion}% complete <b>Open course <span aria-hidden="true">→</span></b></span>
                    </button>
                  );
                })}
                <article className="semester-course-card semester-catalogue-only">
                  <span className="semester-course-card-code">ME200 · SEMESTER 3</span>
                  <strong>Workshop</strong>
                  <span className="semester-course-card-subtitle">0–0–2 · 1 credit</span>
                  <span className="semester-course-card-meta">Programme catalogue entry</span>
                </article>
              </div>
            </section>
          </> : semester === "3" ? <>          <div className="semester-course-back-row">
            <button type="button" className="semester-course-back" onClick={() => { if ((window.history.state as { __limitlessMetallurgyCourse?: CourseId } | null)?.__limitlessMetallurgyCourse) window.history.back(); else setCourseOpen(false); }}>← <span>Back to Semester {semester} courses</span></button>
          </div>
          <div className="semester-main-heading">
            <div>
              <div className="semester-breadcrumb">LIMITLESS <span>/</span> METALLURGY <span>/</span> SEMESTER {semester}</div>
              <div className="semester-title-row">
                <div>
                  <div className="semester-eyebrow">{selected.code} · SEMESTER {semester}</div>
                  <h1>{selected.title}</h1>
                  <p>{selected.subtitle}</p>
                </div>
                <div className="semester-title-symbol">{selected.symbol}</div>
              </div>
            </div>
            <div className="semester-summary">
              <div><strong>{totalFor(selected).toLocaleString("en-IN")}</strong><span>Questions</span></div>
              <div><strong>{selected.topics.length}</strong><span>Chapters</span></div>
              <div><strong>{courseStats(selected).completed}</strong><span>Completed</span></div>
              <div><strong>{courseStats(selected).inProgress}</strong><span>In progress</span></div>
            </div>
          </div>

          <section className="semester-chapter-panel" aria-label="Chapter browser">
            <div className="semester-panel-heading">
              <div><span className="semester-eyebrow">START LEARNING</span><h2>{selected.code} Chapters</h2></div>
              <span className="semester-tag">SEMESTER 3</span>
            </div>

            <div className="semester-toolbar">
              <label className="semester-search">
                <span aria-hidden="true">⌕</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search chapters…" />
              </label>
              <div className="semester-filters">
                <select aria-label="Semester" value={semester} onChange={(event) => { setSemester(event.target.value); setCourseOpen(false); }}>
                  {semesters.map((number) => <option key={number} value={number}>Semester {number}</option>)}
                </select>
                <select aria-label="Filter chapter progress" value={status} onChange={(event) => setStatus(event.target.value)}>
                  <option value="all">All Chapters</option>
                  <option value="not-started">Not Started</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <select aria-label="Sort chapters" value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="number">Chapter Order</option>
                  <option value="name">Name</option>
                  <option value="progress">Progress</option>
                  <option value="questions">Question Count</option>
                </select>
              </div>
            </div>

            <div className="semester-list-head">
              <span>Showing {rows.length} of {selected.topics.length} chapters</span>
              <span>Questions <i>·</i> Progress <i>·</i> Status</span>
            </div>

            <div className="semester-chapters">
              {rows.map((topic, index) => {
                const currentStatus = snapshotById.get(`${selected.id}:${topic.id}`)?.status ?? "not-started";
                const statusLabel = currentStatus === "completed" ? "Completed" : currentStatus === "in-progress" ? "In progress" : "Not started";
                return (
                  <Link className="semester-chapter" key={topic.id} href={`/${selected.route}/?chapter=${encodeURIComponent(topic.id)}`}>
                    <span className="semester-chapter-number">{String(topic.num || index + 1).padStart(2, "0")}</span>
                    <span className="semester-chapter-name"><strong>{topic.title}</strong><small>{selected.code} · Chapter {topic.num || index + 1}</small></span>
                    <span className="semester-chapter-count">{topic.count.toLocaleString("en-IN")} <small>Qs</small></span>
                    <span className={`semester-chapter-status status-${currentStatus}`}>{statusLabel}</span>
                    <span className="semester-chapter-arrow">→</span>
                  </Link>
                );
              })}
              {rows.length === 0 && <div className="semester-empty">No chapters match these filters.</div>}
            </div>
            <div className="semester-panel-footer">
              <span>Progress is read from your existing course records.</span>
              <span>{totalFor(selected).toLocaleString("en-IN")} questions in this course</span>
            </div>
          </section>
          </> : <section className="semester-empty-panel">
            <div className="semester-empty-icon">＋</div>
            <span className="semester-eyebrow">SEMESTER {semester}</span>
            <h1>Semester {semester}</h1>
            <p>No courses are available in this semester.</p>
          </section>}
        </main>
      </div>
    </div>
  );
}
