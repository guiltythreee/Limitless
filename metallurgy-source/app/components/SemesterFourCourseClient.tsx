"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SiteHeader from "../platform/SiteHeader";
import LessonSearch from "./LessonSearch";
import LessonView from "../courses/LessonView";
import CoursePracticeWorkspace, { type CoursePracticeItem } from "./CoursePracticeWorkspace";
import type { CourseContentIndex } from "../courses/content-index";
import { loadCourseLessons } from "../platform/course-lessons";
import { useCourseLessons } from "../platform/useCourseLessons";
import { loadTheme, saveTheme } from "../lib/progress";
import { SEMESTER_FOUR_COURSES, SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE } from "../semester-four-courses";
import { getSemesterFourMCQ } from "../semester-four-assessments";

export default function SemesterFourCourseClient({ courseCode }: { courseCode: string }) {
  const course = SEMESTER_FOUR_COURSES.find((item) => item.code === courseCode);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeTopic, setActiveTopic] = useState("l1");
  const [mode, setMode] = useState<"lessons" | "practice">("lessons");
  const bundleRef = useRef<{ code: string; promise: Promise<Record<string, unknown>> } | null>(null);

  useEffect(() => {
    setTheme(loadTheme());
    // search results link to a lesson as ?lesson=l2
    const wanted = new URLSearchParams(window.location.search).get("lesson");
    if (wanted && /^l\d+$/.test(wanted)) setActiveTopic(wanted);
  }, []);

  const index = useMemo<CourseContentIndex>(() => ({
    lessons: Object.fromEntries((course?.topics ?? []).map((topic) => [
      topic.id,
      { sections: 4, formulas: 1, examples: 2, memorise: 0 },
    ])),
    examples: {},
  }), [course]);

  const fetchLesson = useCallback(async (url: string) => {
    if (!course) throw new Error("Unknown Semester 4 course");
    if (!bundleRef.current || bundleRef.current.code !== course.code) {
      const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      const promise = fetch(`${base}/data/semester-four/${course.code.toLowerCase()}.json`)
        .then(async (response) => {
          if (!response.ok) throw new Error(`Lesson bundle unavailable (${response.status})`);
          return response.json() as Promise<Record<string, unknown>>;
        });
      bundleRef.current = { code: course.code, promise };
    }
    const topicId = url.split("/").pop()?.replace(/\.json$/, "") ?? "";
    const bundle = await bundleRef.current.promise;
    if (!bundle[topicId]) throw new Error(`Lesson ${topicId} is missing from the course bundle`);
    return bundle[topicId];
  }, [course]);

  const load = useCallback(() => {
    if (!course) return Promise.resolve([]);
    return loadCourseLessons({
      course: course.code.toLowerCase(),
      topics: course.topics,
      index,
      fetchJson: fetchLesson,
    });
  }, [course, index, fetchLesson]);

  const { items, error, retry } = useCourseLessons(load, Boolean(course));
  const practiceItems = useMemo<CoursePracticeItem[]>(() => (items ?? []).flatMap((item) =>
    (item.lesson.exercises ?? []).flatMap((exercise, index) => {
      const id = `${course?.code.toLowerCase()}-${item.topicId}-${index + 1}`;
      const mcq = getSemesterFourMCQ(id);
      return mcq ? [{
        id,
        lessonTitle: item.lesson.title,
        prompt: exercise.prompt,
        solution: exercise.solution,
        options: mcq.options,
        correctIndex: mcq.correctIndex,
      }] : [];
    }),
  ), [course, items]);
  const current = items?.find((item) => item.topicId === activeTopic) ?? items?.[0];
  const currentIndex = course?.topics.findIndex((topic) => topic.id === (current?.topicId ?? activeTopic)) ?? 0;

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  if (!course) return <main className="semester-course-missing"><h1>Course not found</h1><Link href="/">Return to programme</Link></main>;

  return (
    <div className="semester-hub semester-course-hub">
      <SiteHeader root="../../" theme={theme} onToggleTheme={toggleTheme} />
      <div className="semester-layout">
        <aside className="semester-sidebar" aria-label={course.code + " lessons"}>
          <Link className="semester-back" href="/">← <span>Programme overview</span></Link>
          <div className="semester-brand">
            <span className="semester-brand-mark">⚗</span>
            <div><strong>{course.code}</strong><small>Semester 4 · {course.credits} credits</small></div>
          </div>
          {course.code === "MT252" && <LessonSearch courseCode={course.code} />}
          <div className="semester-sidebar-label">LESSONS</div>
          <nav className="semester-course-list">
            {course.topics.map((topic, index) => (
              <button
                key={topic.id}
                type="button"
                className={"semester-course " + ((current?.topicId ?? activeTopic) === topic.id ? "is-active" : "")}
                aria-current={(current?.topicId ?? activeTopic) === topic.id ? "step" : undefined}
                onClick={() => { setMode("lessons"); setActiveTopic(topic.id); }}
              >
                <span className="semester-course-symbol">{String(index + 1).padStart(2, "0")}</span>
                <span className="semester-course-copy"><strong>{topic.title}</strong><small>Lesson {index + 1}</small></span>
              </button>
            ))}
          </nav>
          <div className="semester-sidebar-note">
            <span>COURSE</span>
            <strong>{course.title}</strong>
            <small>Six lessons · Worked examples · MCQ practice · Checkpoints</small>
          </div>
        </aside>
        <main className="semester-main">
          <div className="semester-main-heading">
            <div className="semester-breadcrumb">LIMITLESS <span>/</span> METALLURGY <span>/</span> SEMESTER 4 <span>/</span> {course.code}</div>
            <div className="semester-title-row">
              <div>
                <div className="semester-eyebrow">{course.code} · PROGRAMME CORE</div>
                <h1>{course.title}</h1>
                <p>Follow the lessons in sequence or open a topic directly.</p>
                <p className="semester-four-scope-note" role="note">{SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE}</p>
              </div>
              <div className="semester-title-symbol">⚗</div>
            </div>
            <div className="semester-summary">
              <div><strong>6</strong><span>Lessons</span></div>
              <div><strong>12</strong><span>Worked examples</span></div>
              <div><strong>36</strong><span>Practice items</span></div>
              <div><strong>{course.credits}</strong><span>Credits</span></div>
            </div>
          </div>
          <nav className="semester-course-modes" aria-label="Course activities">
            <button type="button" className={mode === "lessons" ? "is-active" : ""} aria-pressed={mode === "lessons"} onClick={() => setMode("lessons")}>Lessons</button>
            <button type="button" className={mode === "practice" ? "is-active" : ""} aria-pressed={mode === "practice"} disabled={items === null || practiceItems.length === 0} onClick={() => setMode("practice")}>Practice <span>{practiceItems.length}</span></button>
          </nav>
          {items === null ? <section className="semester-course-panel"><p className="semester-empty">Loading lesson content…</p></section> : null}
          {error ? (
            <section className="semester-course-panel" role="alert">
              <p className="semester-empty">{error}</p>
              <button className="btn" type="button" onClick={retry}>Retry loading lessons</button>
            </section>
          ) : null}
          {mode === "practice" && items !== null && !error ? (
            <CoursePracticeWorkspace courseCode={course.code} items={practiceItems} />
          ) : current && mode === "lessons" ? (
            <>
              <div className="semester-lesson-heading">
                <div><span className="semester-eyebrow">LESSON {currentIndex + 1} OF 6</span><h2>{current.lesson.title}</h2></div>
                <span className="semester-lesson-position">{currentIndex + 1}/6</span>
              </div>
              <LessonView lesson={current.lesson} />
              <div className="semester-lesson-navigation">
                <button type="button" className="btn" disabled={currentIndex === 0} onClick={() => setActiveTopic(course.topics[currentIndex - 1].id)}>Previous lesson</button>
                <span>{currentIndex + 1} of {course.topics.length}</span>
                <button type="button" className="btn btn-gold" disabled={currentIndex === course.topics.length - 1} onClick={() => setActiveTopic(course.topics[currentIndex + 1].id)}>Next lesson →</button>
              </div>
            </>
          ) : mode === "lessons" && items !== null && !error ? <section className="semester-course-panel"><p className="semester-empty">No lesson content is available for this course yet.</p></section> : null}
        </main>
      </div>
    </div>
  );
}
