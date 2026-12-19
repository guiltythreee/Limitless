"use client";

// MT203 — Polymer Science and Technology archive.
//
// One shell hosts the whole course:
//   • dashboard  — progress, XP/rank/streak, weak topics, module mastery
//   • study      — per-topic lesson reader + learning quiz
//   • practice   — mixed / weak-area / spaced-revision runs
//   • exam       — timed, closed-book simulator with full review
//
// PHASE 4b: the structure (modules, topics, titles, counts), the theory and all
// question content now come from the shared course registry entry
// (app/courses/entries/mt203). Questions are still code-split per topic
// (app/data/qbank/t*.ts) and fetched on demand through the registry adapter,
// so the 11 topic chunks stay separate. Progress is local (mm-mt203-v1) and
// tolerant of missing or malformed saved data.

import SiteHeader, { METALLURGY_COURSE_LINKS } from "../platform/SiteHeader";
import Link from "next/link";
import { createElement, useCallback, useEffect, useMemo, useState } from "react";
import { createStudyUtilityNav } from "../../../shared/studies/StudyUtilityNav";
import { courseUtilityItems } from "../platform/course-features";
import { createStudyModeTabs } from "../../../shared/studies/StudyModeTabs";
import { ALL_QUESTION_IDS, TOPIC_OF } from "../data/qbank/meta";
import { toActivities } from "../platform/learning";
import {
  loadProgress,
  loadTheme,
  markTheoryRead,
  Progress,
  resetProgress,
  saveTheme,
  setGoal,
  toggleBookmark,
  topicAggregate,
} from "../lib/mt203-progress";
import { MT203_ENTRY, MT203_LESSONS } from "../courses/entries/mt203";
import { filterQuestionsBySubtopic } from "../courses/adapters/mt203";
import type { TopicContent } from "../courses/types";
import Dashboard, { DashNav } from "./dashboard";
import Exam from "./exam";
import Player from "./player";
import Practice, { PracticeMode } from "./practice";
import { settleModuleBonuses } from "./rewards";
import BookmarksPanel from "../courses/BookmarksPanel";
import ActivityHistoryPanel from "../courses/ActivityHistoryPanel";
import LessonView from "../courses/LessonView";
import { TheoryPanel, FormulaSheetPanel, ExamplesPanel, ToolsPanel } from "../courses/ContentPanels";
import { loadCourseLessons } from "../platform/course-lessons";
import { useCourseLessons } from "../platform/useCourseLessons";
import { useViewHistory } from "../platform/useViewHistory";

import DailyGoalsPanel from "../courses/DailyGoalsPanel";
import CourseChapterBrowser from "../courses/CourseChapterBrowser";

type View =
  | { kind: "overview" }
  | { kind: "dashboard" }
  | { kind: "study"; topic: string; tab: "lesson" | "quiz"; questionId?: string }
  | { kind: "bookmarks" }
  | { kind: "history" }
  | { kind: "mistakes" }
  | { kind: "goals" }
  | { kind: "theory" }
  | { kind: "formulas" }
  | { kind: "examples" }
  | { kind: "tools" }
  | { kind: "practice"; mode: PracticeMode; scope: string; count: number }
  | { kind: "exam" };

const PRACTICE_COUNT = 20;

const MANIFEST = MT203_ENTRY.manifest;
const UNITS = MANIFEST.units;
const TOPICS = MANIFEST.topics;
const TOPIC_BY_ID: Record<string, (typeof TOPICS)[number]> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);
const countOf = (id: string) => TOPIC_BY_ID[id]?.count ?? 0;

export default function Mt203() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [progress, setProgress] = useState<Progress | null>(null);
  const [view, setView] = useState<View>({ kind: "overview" });
  // Back / Forward walk through these views instead of leaving the page.
  useViewHistory(view, setView, { kind: "overview" });

  // Course-wide content screens load their lessons the first time one is opened.
  const contentView = view.kind === "theory" || view.kind === "formulas" || view.kind === "examples";
  const { items: lessonItems, error: lessonError, retry: retryLessons } = useCourseLessons(
    () => loadCourseLessons({ course: "mt203", topics: TOPICS, builtIn: (id: string) => MT203_LESSONS[id] }),
    contentView,
  );
  const [topic, setTopic] = useState<TopicContent | null>(null);
  const [selectedSubtopicId, setSelectedSubtopicId] = useState("");
  const [error, setError] = useState("");
  const currentStudyTopic = view.kind === "study" ? view.topic : "";
  const mappedSubtopics = useMemo(() => (topic?.subtopics ?? []).map((subtopic) => ({
    ...subtopic,
    questionCount: topic.questions.filter((question) => question.subtopicId === subtopic.id).length,
  })).filter((subtopic) => subtopic.questionCount > 0), [topic]);
  const activeSubtopicId = mappedSubtopics.some((subtopic) => subtopic.id === selectedSubtopicId) ? selectedSubtopicId : "";
  const mappedQuestionCount = mappedSubtopics.reduce((sum, subtopic) => sum + subtopic.questionCount, 0);
  const quizQuestions = useMemo(() => topic ? filterQuestionsBySubtopic(topic.questions, activeSubtopicId || undefined) : [], [topic, activeSubtopicId]);

  useEffect(() => setSelectedSubtopicId(""), [currentStudyTopic]);

  useEffect(() => {
    setTheme(loadTheme());
    setProgress(loadProgress());
    const requestedChapter = new URLSearchParams(window.location.search).get("chapter");
    if (requestedChapter && TOPICS.some((topic) => topic.id === requestedChapter)) {
      setView({ kind: "study", topic: requestedChapter, tab: "lesson" });
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  // load the topic's questions on demand through the registry adapter (the
  // dynamic imports and their caches live in app/mt203/types.ts, unchanged)
  useEffect(() => {
    if (view.kind !== "study") return;
    let live = true;
    setTopic(null);
    setError("");
    MT203_ENTRY.adapter
      .loadTopic(view.topic)
      .then((t) => live && setTopic(t))
      .catch(() => live && setError("This topic's question chunk could not be loaded."));
    return () => {
      live = false;
    };
  }, [view]);

  // mark theory as read when a lesson is opened
  useEffect(() => {
    if (view.kind !== "study" || view.tab !== "lesson" || !progress) return;
    if (!progress.theoryRead.includes(view.topic)) {
      setProgress(markTheoryRead(progress, view.topic));
    }
  }, [view, progress]);

  const onAnswer = useCallback((p: Progress) => setProgress(p), []);

  /** Settle module clear/mastery bonuses after a run; returns the latest state. */
  const settle = useCallback(
    (p: Progress) => {
      const r = settleModuleBonuses(p);
      if (r.xp > 0) setProgress(r.progress);
      return r.progress;
    },
    [],
  );

  const byTopic = useMemo(
    () => (progress ? topicAggregate(progress, TOPIC_OF, ALL_QUESTION_IDS) : {}),
    [progress],
  );

  // most recently attempted topic — drives "continue studying"
  const lastTopic = useMemo(() => {
    if (!progress) return null;
    for (let i = progress.attempts.length - 1; i >= 0; i--) {
      const t = TOPIC_OF[progress.attempts[i].q];
      if (t) return t;
    }
    return null;
  }, [progress]);

  const nav: DashNav = {
    study: (id) => setView({ kind: "study", topic: id, tab: "lesson" }),
    practice: (mode, scope) => setView({ kind: "practice", mode, scope, count: PRACTICE_COUNT }),
    exam: () => setView({ kind: "exam" }),
  };

  const activeTopic = view.kind === "study" ? view.topic : null;
  const lesson = activeTopic ? MT203_LESSONS[activeTopic] : null;

  const title = (() => {
    if (view.kind === "overview") return "Course overview";
    if (view.kind === "dashboard") return "Dashboard";
    if (view.kind === "exam") return "Exam Simulator";
    if (view.kind === "bookmarks") return "Bookmarked questions";
    if (view.kind === "history") return "Attempt History";
    if (view.kind === "mistakes") return "Latest Mistakes";
    if (view.kind === "goals") return "Daily goal & streak";
    if (view.kind === "formulas") return "Formula sheet";
    if (view.kind === "examples") return "Worked examples";
    if (view.kind === "theory") return "Theory notes";
    if (view.kind === "tools") return "Subject tools";
    if (view.kind === "practice")
      return view.mode === "mixed" ? "Mixed Practice" : view.mode === "weak" ? "Weak-area Training" : "Spaced Revision";
    return lesson?.title ?? view.topic;
  })();

  return (
    <>
      <SiteHeader root="../../" theme={theme} onToggleTheme={toggleTheme} local={METALLURGY_COURSE_LINKS("mt203")} />

      <div className="archive">
        {/* ---------------- sidebar ---------------- */}
        <aside className="panel side" aria-label="MT203 course navigation">
          <div className="side-head">
            <div className="t1">MT203 · Polymers</div>
            <div className="t2">{topics()}</div>
          </div>

          <button
            aria-current={view.kind === "overview" ? "location" : undefined}
            className={`ch-item ${view.kind === "overview" ? "active" : ""}`}
            onClick={() => setView({ kind: "overview" })}
          >
            <span className="ch-num">⌂</span>
            <span className="ch-title">Course overview</span>
          </button>

          <button
            aria-current={view.kind === "dashboard" ? "location" : undefined}
            className={`ch-item ${view.kind === "dashboard" ? "active" : ""}`}
            onClick={() => setView({ kind: "dashboard" })}
          >
            <span className="ch-num">◧</span>
            <span className="ch-title">Dashboard · progress &amp; mastery</span>
          </button>

          {createStudyUtilityNav(createElement, {
            className: "course-utility-nav",
            items: courseUtilityItems(MANIFEST.capabilities, { active: view.kind, bookmarkCount: progress?.bookmarks.length ?? 0, exclude: ["revision", "weak", "mastery", "exam", "theory", "tools"] }),
            onSelect: (id) => setView({ kind: id as "bookmarks" | "history" | "mistakes" | "goals" }),
          })}

          <div className="ch-list" style={{ marginTop: "0.5rem" }}>
            {view.kind !== "overview" && UNITS.map((u) => (
              <div key={u.id}>
                <div className="side-group">
                  Module {u.num} · {u.title}
                </div>
                {u.topicIds.map((tid) => {
                  const t = TOPIC_BY_ID[tid];
                  if (!t) return null;
                  const a = byTopic[t.id];
                  const pct = a?.pct ?? 0;
                  return (
                    <button
                      key={t.id}
                      aria-current={activeTopic === t.id ? "location" : undefined}
                      className={`ch-item ${activeTopic === t.id ? "active" : ""}`}
                      onClick={() =>
                        setView({
                          kind: "study",
                          topic: t.id,
                          tab: view.kind === "study" ? view.tab : "lesson",
                        })
                      }
                    >
                      <span className="ch-num">{t.id.replace("t", "T")}</span>
                      <span>
                        <span className="ch-title">{t.title}</span>
                        <span className="ch-meta">
                          <span className="ch-bar"><i style={{ width: `${pct}%` }} /></span>
                          <span className="ch-pct">{pct}%</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="ch-list" style={{ marginTop: "0.7rem", borderTop: "1px solid var(--panel-line)", paddingTop: "0.7rem" }}>
            <button
              aria-current={view.kind === "practice" && view.mode === "mixed" ? "location" : undefined}
              className={`ch-item ${view.kind === "practice" && view.mode === "mixed" ? "active" : ""}`}
              onClick={() => setView({ kind: "practice", mode: "mixed", scope: "all", count: PRACTICE_COUNT })}
            >
              <span className="ch-num">🎲</span>
              <span className="ch-title">Mixed practice</span>
            </button>
            <button
              aria-current={view.kind === "practice" && view.mode === "weak" ? "location" : undefined}
              className={`ch-item ${view.kind === "practice" && view.mode === "weak" ? "active" : ""}`}
              onClick={() => setView({ kind: "practice", mode: "weak", scope: "all", count: PRACTICE_COUNT })}
            >
              <span className="ch-num">🎯</span>
              <span className="ch-title">Weak-area training</span>
            </button>
            <button
              aria-current={view.kind === "practice" && view.mode === "revision" ? "location" : undefined}
              className={`ch-item ${view.kind === "practice" && view.mode === "revision" ? "active" : ""}`}
              onClick={() => setView({ kind: "practice", mode: "revision", scope: "all", count: PRACTICE_COUNT })}
            >
              <span className="ch-num">🗓</span>
              <span className="ch-title">Spaced revision</span>
            </button>
            <button
              aria-current={view.kind === "exam" ? "location" : undefined}
              className={`ch-item exam ${view.kind === "exam" ? "active" : ""}`}
              onClick={() => setView({ kind: "exam" })}
            >
              <span className="ch-num">OX</span>
              <span>
                <span className="ch-title">Exam Simulator</span>
                <span className="ch-meta"><span className="ch-pct">timed · no peeking</span></span>
              </span>
            </button>
          </div>

          {progress && (
            <div style={{ padding: "0.9rem 0.5rem 0", borderTop: "1px solid var(--panel-line)", marginTop: "0.8rem" }}>
              <button
                className="btn"
                style={{ width: "100%", fontSize: "0.78rem" }}
                onClick={() => {
                  if (confirm("Erase MT203 legacy XP, attempts, and exams? Lifetime Meta EXP is kept.")) {
                    resetProgress();
                    setProgress(loadProgress());
                    setView({ kind: "dashboard" });
                  }
                }}
              >
                Reset progress
              </button>
            </div>
          )}
        </aside>

        {/* ---------------- main ---------------- */}
        <main className="main mt203">
          {view.kind === "overview" && <CourseChapterBrowser code={MANIFEST.code} title={MANIFEST.title} description={MANIFEST.description} topics={TOPICS} units={UNITS} totalQuestions={TOPICS.reduce((sum, t) => sum + t.count, 0)} statsFor={(id) => { const a = byTopic[id]; return a ? { done: a.done, right: a.right, total: a.total } : { done: 0, right: 0, total: countOf(id) }; }} onSelect={(id) => setView({ kind: "study", topic: id, tab: "lesson" })} />}
          {progress && (view.kind === "history" || view.kind === "mistakes") && (
            <ActivityHistoryPanel
              activities={toActivities(progress.attempts, { courseId: "mt203", topicOf: (questionId) => TOPIC_OF[questionId] })}
              topics={TOPICS}
              resolveTopic={(questionId) => TOPIC_OF[questionId]}
              onOpen={(questionId, topicId) => setView({ kind: "study", topic: topicId, tab: "quiz", questionId })}
              view={view.kind}
            />
          )}

          {progress && view.kind === "goals" && (
            <DailyGoalsPanel
              activities={toActivities(progress.attempts, { courseId: "mt203", topicOf: (questionId) => TOPIC_OF[questionId] })}
              goal={progress.goal}
              onSetGoal={(goal) => setProgress(setGoal(progress, goal))}
            />
          )}

          {view.kind === "theory" && <TheoryPanel items={lessonItems} error={lessonError} onRetry={retryLessons} />}
          {view.kind === "formulas" && <FormulaSheetPanel items={lessonItems} error={lessonError} onRetry={retryLessons} />}
          {view.kind === "examples" && <ExamplesPanel items={lessonItems} error={lessonError} onRetry={retryLessons} />}
          {view.kind === "tools" && <ToolsPanel tools={MANIFEST.tools} />}

          {progress && view.kind === "bookmarks" && (
            <BookmarksPanel
              bookmarks={progress.bookmarks}
              topics={TOPICS}
              resolveTopic={(questionId) => TOPIC_OF[questionId]}
              onOpen={(questionId, topicId) => setView({ kind: "study", topic: topicId, tab: "quiz", questionId })}
              onRemove={(questionId) => setProgress(toggleBookmark(progress, questionId))}
            />
          )}

          {progress && view.kind === "dashboard" && (
            <Dashboard progress={progress} onProgress={setProgress} nav={nav} lastTopic={lastTopic} />
          )}

          {progress && view.kind === "practice" && (
            <>
              <div className="panel topbar">
                <div>
                  <h2>{title}</h2>
                  <div className="sub">
                    {view.mode === "mixed"
                      ? view.scope === "all" ? "Random draw from the whole course" : `Random draw · M${view.scope.replace("m", "")}`
                      : view.mode === "weak" ? "Targeted at the topics you are getting wrong"
                      : "Spaced repetition — overdue and just-missed questions first"}
                  </div>
                </div>
              </div>
              <Practice
                mode={view.mode}
                scope={view.scope}
                count={view.count}
                progress={progress}
                onProgress={onAnswer}
                onFinished={settle}
                onExit={() => setView({ kind: "dashboard" })}
              />
            </>
          )}

          {progress && view.kind === "exam" && (
            <>
              <div className="panel topbar">
                <div>
                  <h2>Exam Simulator</h2>
                  <div className="sub">Closed-book · timed · full solutions on submission</div>
                </div>
                <div className="stats">
                  <span className="chip chip-gold">no peeking</span>
                </div>
              </div>
              <Exam progress={progress} onProgress={onAnswer} />
            </>
          )}

          {progress && view.kind === "study" && (
            <>
              <div className="panel topbar">
                <div style={{ minWidth: 0 }}>
                  <h2>{lesson?.title ?? view.topic}</h2>
                  <div className="sub">
                    {(lesson?.subtitle ?? "")}
                    {lesson ? ` · ${topic?.questions.length ?? (countOf(view.topic) || "…") } questions` : ""}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.7rem", alignItems: "center", flexWrap: "wrap" }}>
                  {progress.theoryRead.includes(view.topic) && <span className="chip">theory ✓</span>}
                  {createStudyModeTabs(createElement, {
                    items: [{ id: "lesson", label: "Lesson" }, { id: "quiz", label: "Quiz" }],
                    activeId: view.tab,
                    onSelect: (tab) => setView({ ...view, tab: tab as "lesson" | "quiz" }),
                  })}
                </div>
              </div>

              {view.tab === "lesson" && lesson && (
                <LessonView lesson={lesson} />
              )}

              {view.tab === "quiz" && topic && (
                <>
                  {topic.subtopics?.length ? (
                    <div className="panel" style={{ padding: "0.8rem 1rem", marginBottom: "0.8rem" }}>
                      {mappedSubtopics.length > 0 ? (
                        <>
                          <label htmlFor="mt203-subtopic-filter" style={{ display: "block", marginBottom: "0.4rem", fontWeight: 600 }}>
                            Practice by subtopic
                          </label>
                          <select
                            id="mt203-subtopic-filter"
                            aria-label="Filter questions by subtopic"
                            value={activeSubtopicId}
                            onChange={(event) => setSelectedSubtopicId(event.target.value)}
                            style={{ width: "100%", maxWidth: "34rem", padding: "0.65rem", borderRadius: "0.5rem", border: "1px solid var(--panel-line)", background: "var(--panel)", color: "var(--text)" }}
                          >
                            <option value="">All questions ({topic.questions.length})</option>
                            {mappedSubtopics.map((subtopic) => (
                              <option key={subtopic.id} value={subtopic.id}>
                                {subtopic.title} ({subtopic.questionCount})
                              </option>
                            ))}
                          </select>
                          <p className="sub" style={{ margin: "0.45rem 0 0" }}>
                            Subtopic tags currently cover {mappedQuestionCount} of {topic.questions.length} questions in this topic. Unmapped questions remain in All questions.
                          </p>
                        </>
                      ) : (
                        <p className="sub" style={{ margin: 0 }}>
                          No questions in this topic have verified subtopic mappings yet. All questions remain available.
                        </p>
                      )}
                    </div>
                  ) : null}
                  <Player
                    questions={quizQuestions}
                    mode="learn"
                    label={mappedSubtopics.find((subtopic) => subtopic.id === activeSubtopicId)?.title ?? TOPIC_BY_ID[view.topic]?.title ?? view.topic}
                    progress={progress}
                    onProgress={onAnswer}
                    initialQuestionId={activeSubtopicId ? undefined : view.questionId}
                    onFinished={settle}
                    onExit={() => setView({ kind: "dashboard" })}
                  />
                </>
              )}

              {view.tab === "quiz" && !topic && !error && (
                <div className="panel prose"><p>Opening the topic…</p></div>
              )}

              {error && (
                <div className="panel prose">
                  <p style={{ color: "var(--bad)" }}>{error}</p>
                </div>
              )}
            </>
          )}

          {!progress && <div className="panel prose"><p>Loading MT203…</p></div>}
        </main>
      </div>

      <footer className="site-footer">✧ &nbsp; MT203 · POLYMER SCIENCE &amp; TECHNOLOGY &nbsp;✧</footer>
    </>
  );
}

function topics(): string {
  const n = TOPICS.reduce((k, t) => k + t.count, 0);
  return `${n} questions · ${TOPICS.length} topics`;
}
