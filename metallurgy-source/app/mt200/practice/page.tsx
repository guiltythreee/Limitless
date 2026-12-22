"use client";

import SiteHeader, { METALLURGY_COURSE_LINKS } from "../../platform/SiteHeader";
import styles from "./practice.module.css";
import MarkdownMath from "./MarkdownMath";

import Link from "next/link";
import { createElement, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { loadTheme, saveTheme } from "../../lib/progress";
import { createStudyUtilityNav } from "../../../../shared/studies/StudyUtilityNav";
import BookmarksPanel from "../../courses/BookmarksPanel";
import ActivityHistoryPanel from "../../courses/ActivityHistoryPanel";
import DailyGoalsPanel from "../../courses/DailyGoalsPanel";
import RevisionPanel from "../../courses/RevisionPanel";
import WeakAreaPanel from "../../courses/WeakAreaPanel";
import MasteryPanel from "../../courses/MasteryPanel";
import { TheoryPanel, FormulaSheetPanel, ExamplesPanel, ToolsPanel } from "../../courses/ContentPanels";
import { loadCourseLessons } from "../../platform/course-lessons";
import { useCourseLessons } from "../../platform/useCourseLessons";
import { useViewHistory } from "../../platform/useViewHistory";
import WrittenExam, { type ExamQuestion, type WrittenExamResult } from "../../courses/WrittenExam";
import { MT200_PAPERS, basePath, durationMinutes, loadPaper, mt200DownloadHref, solutionFor, splitQuestions, type Mt200Question } from "../../lib/mt200-papers";
import { MT200_MANIFEST } from "../../courses/manifests/mt200";
import { courseUtilityItems, type UtilityId } from "../../platform/course-features";
import type { CourseProgressRoot } from "../../platform/course-progress";
import { MT200_PAPER_IDS, MT200_TOPIC_LINKS, SELF_GRADES, mt200ExamRecord, mt200QuestionKey, mt200TopicId, mt200Progress, mt200TopicOf, type SelfGrade } from "../../lib/mt200-progress";

const STORAGE_KEY = "mm-mt200-practice-v1";

const papers = MT200_PAPERS;
type Question = Mt200Question;
type SavedAnswers = Record<string, string>;

export default function Mt200Practice() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => setTheme(loadTheme()), []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };
  const [paperId, setPaperId] = useState("I");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [solutionText, setSolutionText] = useState("");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<SavedAnswers>({});
  const [revealed, setRevealed] = useState(false);
  const [fullMarkingSchemeOpen, setFullMarkingSchemeOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Shared study features, switched on by the manifest's capability flags.
  const caps = MT200_MANIFEST.capabilities;
  const [view, setView] = useState<"practice" | UtilityId>("practice");
  // Back / Forward walk through these views instead of leaving the page.
  useViewHistory(view, setView, "practice");
  // Course-wide content screens load their lessons the first time one is opened.
  const { items: lessonItems, error: lessonError, retry: retryLessons } = useCourseLessons(
    () => loadCourseLessons({ course: "mt200", topics: MT200_MANIFEST.topics.map((t) => ({ id: t.id, title: t.title })) }),
    view === "theory" || view === "formulas" || view === "examples",
  );
  const [progress, setProgress] = useState<CourseProgressRoot | null>(null);
  useEffect(() => setProgress(mt200Progress.load()), []);
  // Question counts per paper, needed for mastery / weak-area totals. Counted once, on first use.
  const [paperCounts, setPaperCounts] = useState<Record<string, number> | null>(null);
  const [paperCountsError, setPaperCountsError] = useState("");
  const [paperCountsAttempt, setPaperCountsAttempt] = useState(0);
  useEffect(() => {
    if ((view !== "weak" && view !== "mastery") || paperCounts) return;
    let cancelled = false;
    setPaperCountsError("");
    Promise.all(papers.map(async (p) => {
      const response = await fetch(`${basePath}/data/mt200/${p.questions}`);
      if (!response.ok) throw new Error(`Paper ${p.id} could not be loaded (${response.status}).`);
      const source = await response.text();
      const count = splitQuestions(source).length;
      if (!count) throw new Error(`Paper ${p.id} contained no recognizable questions.`);
      return [p.id, count] as const;
    })).then((pairs) => {
      if (!cancelled) setPaperCounts(Object.fromEntries(pairs));
    }).catch((reason: unknown) => {
      if (!cancelled) setPaperCountsError(reason instanceof Error ? reason.message : "Paper totals could not be loaded.");
    });
    return () => { cancelled = true; };
  }, [view, paperCounts, paperCountsAttempt]);
  const paperTopics = MT200_PAPER_IDS.map((id) => ({ id: mt200TopicId(id), title: `Paper ${id}`, count: paperCounts?.[id] ?? 0 }));
  const pendingJump = useRef<string | null>(null);
  const startedAt = useRef(Date.now());

  const paper = papers.find((item) => item.id === paperId) ?? papers[0];
  const current = questions[index];
  const answerKey = current ? `${paperId}:${current.id}` : "";
  const currentSolution = useMemo(
    () => current ? solutionFor(solutionText, current.id) : "",
    [current, solutionText],
  );

  useEffect(() => {
    const requestedPaper = new URLSearchParams(window.location.search).get("paper");
    const matchedPaper = papers.find((item) => item.id === requestedPaper);
    if (matchedPaper) setPaperId(matchedPaper.id);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          setAnswers(parsed as SavedAnswers);
        }
      }
    } catch {
      // A malformed local record is ignored; the course never touches other keys.
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    setQuestions([]);
    setIndex(0);
    setRevealed(false);
    Promise.all([
      fetch(`${basePath}/data/mt200/${paper.questions}`).then((r) => {
        if (!r.ok) throw new Error("Could not load the question paper.");
        return r.text();
      }),
      fetch(`${basePath}/data/mt200/${paper.solutions}`).then((r) => {
        if (!r.ok) throw new Error("Could not load the model solutions.");
        return r.text();
      }),
    ]).then(([questionSource, solutionSource]) => {
      if (cancelled) return;
      const parsed = splitQuestions(questionSource);
      if (!parsed.length) throw new Error("No question headings were found in this paper.");
      setQuestions(parsed);
      const jump = pendingJump.current;
      pendingJump.current = null;
      if (jump) setIndex(Math.max(0, parsed.findIndex((q) => q.id === jump)));
      setSolutionText(solutionSource);
      setLoading(false);
    }).catch((reason: unknown) => {
      if (cancelled) return;
      setError(reason instanceof Error ? reason.message : "Unable to load this paper.");
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [paperId, paper.questions, paper.solutions]);

  const saveAnswer = useCallback((value: string) => {
    setAnswers((previous) => {
      const next = { ...previous, [answerKey]: value };
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* storage may be unavailable */ }
      return next;
    });
  }, [answerKey]);

  // Time on task restarts whenever the question on screen changes.
  useEffect(() => {
    startedAt.current = Date.now();
    setFullMarkingSchemeOpen(false);
  }, [answerKey]);

  const gradingOn = caps.attemptHistory || caps.mistakes || caps.goals;
  const bookmarked = !!answerKey && (progress?.bookmarks ?? []).includes(answerKey);
  const grade = (value: SelfGrade) => {
    if (!progress || !answerKey) return;
    const ms = caps.timers ? Math.min(Date.now() - startedAt.current, 3 * 60 * 60 * 1000) : 0;
    setProgress(mt200Progress.record(progress, { q: answerKey, picked: value, correct: value === "correct", mode: "practice", ms }));
  };
  const toggleBookmarkHere = () => {
    if (progress && answerKey) setProgress(mt200Progress.toggleBookmark(progress, answerKey));
  };
  const openQuestion = (key: string) => {
    const at = key.indexOf(":");
    const targetPaper = key.slice(0, at);
    const targetId = key.slice(at + 1);
    setView("practice");
    setRevealed(false);
    if (targetPaper === paperId) {
      const i = questions.findIndex((q) => q.id === targetId);
      if (i >= 0) setIndex(i);
    } else {
      pendingJump.current = targetId;
      setPaperId(targetPaper);
    }
  };

  // Exam simulator: the whole paper as a timed sitting, scored by the learner against the model solutions.
  const examPapers = MT200_PAPERS.map((p) => ({ id: p.id, title: p.title, minutes: durationMinutes(p.duration) }));
  const loadExamQuestions = async (examPaperId: string): Promise<ExamQuestion[]> => {
    const loaded = await loadPaper(examPaperId);
    return loaded.questions.map((item) => ({
      key: mt200QuestionKey(examPaperId, item.id),
      label: item.id,
      body: <MarkdownMath source={item.text} />,
      solution: <MarkdownMath source={solutionFor(loaded.solutionSource, item.id) || "No model solution is available for this question."} />,
    }));
  };
  const saveExam = (result: WrittenExamResult) => {
    if (!progress) return;
    setProgress(mt200Progress.recordExam(progress, mt200ExamRecord(result)));
  };
  const utilityItems = [
    { id: "practice", label: "Practice", active: view === "practice" },
    ...courseUtilityItems(caps, { active: view, bookmarkCount: progress?.bookmarks?.length ?? 0 }),
  ];

  const completed = questions.filter((q) => (answers[`${paperId}:${q.id}`] ?? "").trim().length > 0).length;

  return (
    <>
      <SiteHeader root="../../../" theme={theme} onToggleTheme={toggleTheme} local={[...METALLURGY_COURSE_LINKS(), { label: "MT200 practice", href: "/mt200/practice/", current: true }]} />
      <main className={`${styles.root} mt200-page`}>
        <div className="mt200-practice-head">
          <div className="eyebrow">MT200 · Practice workspace</div>
          <h1>Work through the papers</h1>
          <p>Answer one question at a time. Your written work is saved in this browser under a separate MT200 practice key. Reveal the matching model solution only when you are ready.</p>
          <div className="mt200-paper-select">
            {papers.map((item) => <button key={item.id} className={paperId === item.id ? "btn btn-gold" : "btn"} onClick={() => setPaperId(item.id)}>Paper {item.id}</button>)}
          </div>
          <div className="mt200-paper-select" aria-label={`Paper ${paperId} downloads`}>
            <a className="btn" href={mt200DownloadHref(paperId, "paper")} download={`MT200-Paper-${paperId}.txt`}>Download paper (.txt)</a>
            <a className="btn" href={mt200DownloadHref(paperId, "solutions")} download={`MT200-Paper-${paperId}-Model-Solutions.txt`}>Download model solutions (.txt)</a>
          </div>
        </div>

        {createStudyUtilityNav(createElement, {
          className: "course-utility-nav",
          label: "MT200 study utilities",
          items: utilityItems,
          onSelect: (id: string) => setView(id as "practice" | UtilityId),
        })}

        {view === "practice" ? (
          <>
        {loading ? <section className="panel mt200-practice-panel">Loading the selected paper…</section> : null}
        {error ? <section className="panel mt200-practice-panel" role="alert">{error}</section> : null}

        {!loading && !error && current ? (
          <>
            <div className="mt200-practice-status">
              <span>{completed} / {questions.length} questions attempted</span>
            </div>
            <div className="mt200-progress-track"><span style={{ width: `${questions.length ? completed / questions.length * 100 : 0}%` }} /></div>
            <section className="panel mt200-practice-panel">
              <div className="mt200-document-heading">
                <div className="mt200-document-kicker">MT200 · TESTING OF MATERIALS</div>
                <h2>{paper.title}</h2>
                <div className="mt200-document-meta">
                  <span>Practice Paper {paper.id}</span>
                  <span>{paper.duration}</span>
                  <span>{paper.marks}</span>
                </div>
              </div>
              <div className="mt200-question-head">
                <span className="chip chip-gold">Question {index + 1} of {questions.length}</span>
                {caps.bookmarks ? <button className="btn" aria-pressed={bookmarked} onClick={toggleBookmarkHere}>{bookmarked ? "★ Bookmarked" : "☆ Bookmark"}</button> : null}
              </div>
              <MarkdownMath source={current.text} className="mt200-question-text" />
              <label className="mt200-answer-label" htmlFor="mt200-answer">Your working / answer</label>
              <textarea id="mt200-answer" className="mt200-answer" value={answers[answerKey] ?? ""} onChange={(event) => saveAnswer(event.target.value)} placeholder="Write your derivation, assumptions, calculations and final answer here…" rows={9} />
              <div className="mt200-practice-actions">
                <button className="btn" disabled={index === 0} onClick={() => { setIndex((n) => n - 1); setRevealed(false); }}>Previous</button>
                <button className="btn btn-gold" onClick={() => setRevealed((value) => !value)}>{revealed ? "Hide model solution" : "Reveal model solution"}</button>
                <button className="btn" disabled={index >= questions.length - 1} onClick={() => { setIndex((n) => n + 1); setRevealed(false); }}>Next question</button>
              </div>
              {revealed ? (
                <div className="mt200-solution">
                  <h2>Model solution · {current.id}</h2>
                  {currentSolution ? <MarkdownMath source={currentSolution} className="mt200-solution-content" /> : <p>The solution file does not use a separate heading for this item. Open the complete companion solution to locate it.</p>}
                  <button type="button" className="btn" aria-expanded={fullMarkingSchemeOpen} aria-controls="mt200-full-marking-scheme" onClick={() => setFullMarkingSchemeOpen((value) => !value)}>{fullMarkingSchemeOpen ? "Hide complete marking scheme" : "View complete marking scheme"}</button>
                  {fullMarkingSchemeOpen ? (
                    <div id="mt200-full-marking-scheme" className="mt200-full-marking-scheme">
                      <h3>Complete marking scheme · Paper {paper.id}</h3>
                      <MarkdownMath source={solutionText} className="mt200-solution-content" />
                    </div>
                  ) : null}
                  {gradingOn ? (
                    <div className="mt200-selfgrade" role="group" aria-label="Mark your answer">
                      <span>How did you do?</span>
                      {SELF_GRADES.map((g) => (
                        <button key={g.id} className={progress?.answered[answerKey]?.choice === g.id ? "btn btn-gold" : "btn"} aria-pressed={progress?.answered[answerKey]?.choice === g.id} onClick={() => grade(g.id)}>{g.label}</button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </section>
            <div className="mt200-question-jump" aria-label="Jump to question">
              {questions.map((q, i) => <button key={q.id} className={i === index ? "active" : (answers[`${paperId}:${q.id}`] ?? "").trim() ? "answered" : ""} onClick={() => { setIndex(i); setRevealed(false); }} aria-label={`Go to question ${q.id}`}>{q.id}</button>)}
            </div>
            <p className="mt200-note">Progress is stored locally in this browser only. It is separate from MT201, MT202 and MT203 progress. Paper IV's stress–strain figures are displayed with each question. Read the axis labels carefully; readings identified as approximate should be treated as estimates.</p>
          </>
        ) : null}
          </>
        ) : null}

        {view === "bookmarks" && progress ? (
          <BookmarksPanel
            bookmarks={progress.bookmarks ?? []}
            topics={MT200_TOPIC_LINKS}
            resolveTopic={mt200TopicOf}
            onOpen={(questionId) => openQuestion(questionId)}
            onRemove={(questionId) => setProgress(mt200Progress.toggleBookmark(progress, questionId))}
          />
        ) : null}
        {view === "history" && progress ? (
          <ActivityHistoryPanel activities={mt200Progress.activityLog.load()} topics={MT200_TOPIC_LINKS} resolveTopic={mt200TopicOf} onOpen={(questionId) => openQuestion(questionId)} />
        ) : null}
        {view === "mistakes" && progress ? (
          <ActivityHistoryPanel activities={mt200Progress.activityLog.load()} topics={MT200_TOPIC_LINKS} resolveTopic={mt200TopicOf} onOpen={(questionId) => openQuestion(questionId)} view="mistakes" />
        ) : null}
        {view === "revision" && progress ? (
          <RevisionPanel activities={mt200Progress.activityLog.load()} topics={MT200_TOPIC_LINKS} resolveTopic={mt200TopicOf} onOpen={(questionId) => openQuestion(questionId)} />
        ) : null}
        {view === "weak" && progress ? (
          paperCounts ? (
            <WeakAreaPanel
              activities={mt200Progress.activityLog.load()}
              topics={paperTopics}
              resolveTopic={mt200TopicOf}
              onOpen={(questionId) => openQuestion(questionId)}
              onOpenTopic={(topicId) => { setPaperId(topicId.replace("paper-", "").toUpperCase()); setView("practice"); setRevealed(false); }}
            />
          ) : (
            <section className="panel mt200-practice-panel" role={paperCountsError ? "alert" : "status"}>
              <p>{paperCountsError || "Loading paper totals…"}</p>
              {paperCountsError ? <button className="btn" type="button" onClick={() => setPaperCountsAttempt((value) => value + 1)}>Retry paper totals</button> : null}
            </section>
          )
        ) : null}
        {view === "mastery" && progress ? (
          paperCounts ? (
            <MasteryPanel activities={mt200Progress.activityLog.load()} topics={paperTopics} resolveTopic={mt200TopicOf} />
          ) : (
            <section className="panel mt200-practice-panel" role={paperCountsError ? "alert" : "status"}>
              <p>{paperCountsError || "Loading paper totals…"}</p>
              {paperCountsError ? <button className="btn" type="button" onClick={() => setPaperCountsAttempt((value) => value + 1)}>Retry paper totals</button> : null}
            </section>
          )
        ) : null}
        {view === "theory" ? <TheoryPanel items={lessonItems} error={lessonError} onRetry={retryLessons} /> : null}
        {view === "formulas" ? <FormulaSheetPanel items={lessonItems} error={lessonError} onRetry={retryLessons} /> : null}
        {view === "examples" ? <ExamplesPanel items={lessonItems} error={lessonError} onRetry={retryLessons} /> : null}
        {view === "tools" ? <ToolsPanel tools={MT200_MANIFEST.tools} /> : null}
        {view === "exam" && progress ? (
          <WrittenExam
            papers={examPapers}
            loadQuestions={loadExamQuestions}
            history={(progress.exams ?? []).map((e) => ({ ts: e.ts, scope: e.scope, total: e.total, score: e.score }))}
            onSave={saveExam}
          />
        ) : null}
        {view === "goals" && progress ? (
          <DailyGoalsPanel
            activities={mt200Progress.activityLog.load()}
            goal={progress.goal}
            goalByDay={progress.goalByDay}
            onSetGoal={(goal) => setProgress(mt200Progress.setDailyGoal(progress, goal))}
          />
        ) : null}
      </main>
    </>
  );
}
