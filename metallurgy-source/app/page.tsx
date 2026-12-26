"use client";

import SiteHeader from "./platform/SiteHeader";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { loadTheme, saveTheme } from "./lib/progress";
import { HUB_COURSES } from "./courses/hub-courses";
import { METALLURGY_STUDIES_REGISTRATION } from "./studies/registration";
import { SEMESTER_FOUR_COURSES } from "./semester-four-courses";

const COURSES = HUB_COURSES;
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
  const semesters = ["3", "4", "5", "6", "7", "8"];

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
            <div><strong>Metallurgy</strong><small>Programme courses · {COURSES.length} available</small></div>
          </div>
          <div className="semester-sidebar-label">SEMESTER</div>
          <div className="semester-year-list">
            {semesters.map((number) => (
              <button key={number} className={"semester-year " + (semester === number ? "is-active" : "")} aria-pressed={semester === number} onClick={() => { setSemester(number); setCourseOpen(false); }}>
                <span className="semester-year-number">{number}</span>
                <span className="semester-year-copy"><strong>Semester {number}</strong><small>{number === "3" ? `${COURSES.length} courses available` : number === "4" ? `${SEMESTER_FOUR_COURSES.length} courses · 23 credits` : "No courses available"}</small></span>
                <span className="semester-year-arrow">{semester === number ? "−" : "+"}</span>
              </button>
            ))}
          </div>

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
            <strong>6 semesters</strong>
            <small>Select a semester to view its available courses and learning materials.</small>
          </div>
        </aside>

        <main className="semester-main">
          {semester === "4" ? <>
            <div className="semester-main-heading">
              <div className="semester-breadcrumb">LIMITLESS <span>/</span> METALLURGY <span>/</span> SEMESTER 4</div>
              <div className="semester-title-row">
                <div>
                  <div className="semester-eyebrow">YOUR REGISTERED COURSES</div>
                  <h1>Semester 4</h1>
                  <p>Review the six programme course sections, including their registered workload and credits.</p>
                </div>
                <div className="semester-title-symbol">⚗</div>
              </div>
              <div className="semester-summary">
                <div><strong>{SEMESTER_FOUR_COURSES.length}</strong><span>Courses</span></div>
                <div><strong>23</strong><span>Credits</span></div>
                <div><strong>18</strong><span>Lecture periods</span></div>
                <div><strong>5 + 1</strong><span>Tutorial + practical periods</span></div>
              </div>
            </div>
            <section className="semester-course-panel semester-four-panel" aria-label="Semester 4 course sections">
              <div className="semester-panel-heading">
                <div><span className="semester-eyebrow">PROGRAMME CORE</span><h2>Semester 4 · Course sections</h2></div>
                <span className="semester-tag">6 COURSES</span>
              </div>
              <div className="semester-four-grid">
                {SEMESTER_FOUR_COURSES.map((course, index) => (
                  <article className="semester-four-card" key={course.code}>
                    <div className="semester-four-card-top">
                      <span className="semester-course-symbol">{["∿", "◈", "⚒", "⌬", "⌁", "⎈"][index]}</span>
                      <span className="semester-course-index">0{index + 1}</span>
                    </div>
                    <span className="semester-course-card-code">{course.code} · SEMESTER 4</span>
                    <h3>{course.title}</h3>
                    <div className="semester-four-meta">
                      <div><span>Lecture · Tutorial · Practical</span><strong>{course.contactHours}</strong></div>
                      <div><span>Credits</span><strong>{course.credits}</strong></div>
                    </div>
                  </article>
                ))}
              </div>
              <p className="semester-four-note">Course names, contact hours and credits reflect the Semester 4 registration you supplied. Detailed lecture topics and learning materials can be added from the official course syllabi.</p>
            </section>
          </> : semester !== "3" ? <section className="semester-course-panel" aria-live="polite"><div className="semester-panel-heading"><div><span className="semester-eyebrow">SEMESTER {semester}</span><h2>Learning materials</h2></div></div><p className="semester-empty">No courses are available in this semester.</p></section> : semester === "3" && !courseOpen ? <>
            <div className="semester-main-heading">
              <div className="semester-breadcrumb">LIMITLESS <span>/</span> METALLURGY <span>/</span> SEMESTER {semester}</div>
              <div className="semester-title-row">
                <div>
                  <div className="semester-eyebrow">YOUR PROGRAMME</div>
                  <h1>Semester {semester}</h1>
                  <p>Choose a course to view its chapters, questions and learning progress.</p>
                </div>
                <div className="semester-title-symbol">⚗</div>
              </div>
              <div className="semester-summary">
                <div><strong>{COURSES.length}</strong><span>Courses</span></div>
                <div><strong>{COURSES.reduce((sum, course) => sum + course.topics.length, 0)}</strong><span>Chapters</span></div>
                <div><strong>{COURSES.reduce((sum, course) => sum + totalFor(course), 0).toLocaleString("en-IN")}</strong><span>Questions</span></div>
                <div><strong>{COURSES.reduce((sum, course) => sum + courseStats(course).completed, 0)}</strong><span>Completed</span></div>
              </div>
            </div>
            <section className="semester-course-panel" aria-label={`Semester ${semester} courses`}>
              <div className="semester-panel-heading">
                <div><span className="semester-eyebrow">AVAILABLE COURSES</span><h2>Semester {semester} · Courses</h2></div>
                <span className="semester-tag">{COURSES.length} COURSES</span>
              </div>
              <div className="semester-course-grid">
                {COURSES.map((course, index) => {
                  const stats = courseStats(course);
                  const completion = course.topics.length ? Math.round((stats.completed / course.topics.length) * 100) : 0;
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
                      <span className="semester-course-card-meta">{course.id === "mt200" ? "5 modules · 4 practice papers" : course.id === "wo200" ? "7 modules · 126 questions" : `${course.topics.length} chapters · ${totalFor(course).toLocaleString("en-IN")} questions`}</span>
                      {course.id === "mt202" && <span className="semester-course-card-extra">522 chapter-wise MCQs</span>}
                      <span className="semester-course-card-progress"><i style={{ width: `${completion}%` }} /></span>
                      <span className="semester-course-card-footer">{completion}% complete <b>Open course <span aria-hidden="true">→</span></b></span>
                    </button>
                  );
                })}
              </div>
            </section>
          </> : semester === "3" ? <>
          <div className="semester-course-back-row">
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
