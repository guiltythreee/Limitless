"use client";

import { createElement, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { lessons, pad2, type Difficulty } from "../content";
import { Explanation, Rich } from "../lib/rich";
import { activeQuestionByKey, activeQuestions, allQuestions, archivedQuestions, correctSet, grade, isMulti, questionByKey, type Q, type Status } from "../lib/questions";
import { clearDraft, latestByQuestion, recordAttempt, recordTest, saveDraft, toggleBookmark, useStore, type Attempt, type TestRecord, classifyMistake, markMistakeReviewed } from "../lib/store";
import { MISTAKE_CATEGORIES, buildRevisionList, mistakeCategoryLabel, type MistakeCategory } from "../../../shared/studies/mistakes";
import { analyzeProbabilityLearning } from "../lib/learning-intelligence";
import { fmtTime } from "../lib/stats";
import { summarizePracticeProgress } from "../lib/practice-progress";
import {
  clearPlayerAnswer,
  createLearningPlayerSession,
  selectPlayerQuestion,
  setPlayerAnswer,
  submitPlayerAnswer,
  tickPlayer,
  type LearningPlayerSession,
} from "../../../shared/learning-player/runtime";
import { probabilityPlayerAdapter } from "../learning-player/adapter";
import type { ProbabilityPlayerAnswer } from "../learning-player/adapter-core";
import { createLearningPlayerShell } from "../../../shared/learning-player/PlayerShell";
import TextbookExercises from "./TextbookExercises";
import { bookExerciseTopics } from "../content/book-02-topics";
import { handleNextQuestionKey } from "../../../shared/learning-player/keyboard";

const LearningPlayerShell = (props: Parameters<typeof createLearningPlayerShell>[1]) =>
  createLearningPlayerShell(createElement, props);

type ScopeKind = "topic" | "rank" | "all";
type View = "overview" | "all" | "topics" | "saved" | "mistakes" | "history" | "question";
type Sort = "order" | "last-first" | "first-first";
const MARK: Record<Status, string> = { correct: "✓", incorrect: "×", partial: "◐", unattempted: "" };
const MARKCLS: Record<Status, string> = { correct: "text-emerald-500", incorrect: "text-red-500", partial: "text-amber-500", unattempted: "" };
const lessonTitle = (id: string) => lessons.find((l) => l.id === id)?.title ?? id;
const DIFF_LABEL: Record<Difficulty, string> = { easy: "Easy", medium: "Medium", hard: "Hard" };



export default function Practice({ lessonId, initialView = "overview", initialDifficulty = "all", initialScope, standalone = false }: { lessonId: string; onSelectLesson?: (id: string, keepSection?: boolean) => void; initialView?: Exclude<View, "question">; initialDifficulty?: Difficulty | "all"; initialScope?: ScopeKind; standalone?: boolean }) {
  const store = useStore();
  const lesson = lessons.find((l) => l.id === lessonId)!;
  const [scopeKind, setScopeKind] = useState<ScopeKind>(initialScope ?? (initialView === "overview" ? "topic" : "all"));
  // Practice opens directly into the question list. Chapter-wise browsing is an explicit
  // secondary action, while bookmarks, mistakes and test history stay under Review.
  const [view, setView] = useState<View>(initialView === "overview" ? "all" : initialView);
  const [back, setBack] = useState<View>("all");
  const [session, setSession] = useState<LearningPlayerSession<Q, ProbabilityPlayerAnswer>>(
    () => createLearningPlayerSession<Q, ProbabilityPlayerAnswer>([]),
  );
  const queue = session.questions.map((question) => question.key);
  const qi = session.state.index;

  const latest = useMemo(() => latestByQuestion(store.attempts), [store.attempts]);

  const statusOf = (k: string): Status => latest[k]?.status ?? "unattempted";
  const pool = useMemo(
    () => activeQuestions.filter((q) => (scopeKind === "topic" ? q.lessonId === lessonId : scopeKind === "rank" ? q.rank === lesson.rank : true)),
    [scopeKind, lessonId, lesson.rank],
  );
  const reviewPool = useMemo(
    () => allQuestions.filter((q) => (scopeKind === "topic" ? q.lessonId === lessonId : scopeKind === "rank" ? q.rank === lesson.rank : true)),
    [scopeKind, lessonId, lesson.rank],
  );
  const scopeLabel = scopeKind === "topic" ? lesson.title : scopeKind === "rank" ? `Sequence ${pad2(lesson.rank)}` : "All of probability";
  // Count distinct questions with a saved submitted attempt, not raw retries.
  // This is the learner-visible progress measure for both All Questions and
  // chapter-scoped practice; it deliberately does not mark a lesson complete.
  const practiceProgress = useMemo(
    () => summarizePracticeProgress(pool.map((question) => question.key), store.attempts),
    [pool, store.attempts],
  );
  const practiceProgressPercent = practiceProgress.total
    ? Math.round((practiceProgress.attempted / practiceProgress.total) * 100)
    : 0;

  function open(keys: string[], index: number, from: View) {
    const questions = keys.map((key) => questionByKey[key]).filter((question): question is Q => Boolean(question));
    const nextSession = createLearningPlayerSession<Q, ProbabilityPlayerAnswer>(questions);
    setSession(selectPlayerQuestion(nextSession, index));
    setBack(from);
    setView("question");
  }
  return (
    <div>
      {view !== "question" && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-gold/10 pb-3">
          {view === "topics" && <h3 className="text-sm font-semibold text-body">Questions by chapter</h3>}
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => { if (view === "topics") setView("all"); else { setScopeKind("all"); setView("topics"); } }} className="px-1 text-xs text-mutedgold underline-offset-4 hover:text-gold hover:underline">{view === "topics" ? "All questions" : "Browse chapters"}</button>
            <details className="group relative" data-study-review-menu="true">
            <summary className="cursor-pointer list-none rounded-lg border border-gold/20 px-3 py-2 text-sm text-dim transition hover:border-gold/40 hover:text-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              Review <span className="ml-1 text-gold">⌄</span>
            </summary>
            <div className="absolute right-0 z-20 mt-2 grid min-w-48 gap-1 rounded-xl border border-gold/20 bg-ink p-2 shadow-2xl">
              {view !== "saved" && <button type="button" onClick={(event) => { event.currentTarget.closest("details")?.removeAttribute("open"); if (standalone) setScopeKind("all"); setView("saved"); }} className="rounded-lg px-3 py-2 text-left text-sm text-body hover:bg-gold/10">Bookmarked questions <span className="float-right text-faint">{store.bookmarks.length}</span></button>}
              {view !== "mistakes" && <button type="button" onClick={(event) => { event.currentTarget.closest("details")?.removeAttribute("open"); if (standalone) setScopeKind("all"); setView("mistakes"); }} className="rounded-lg px-3 py-2 text-left text-sm text-body hover:bg-gold/10">My mistakes</button>}
              {view !== "history" && <button type="button" onClick={(event) => { event.currentTarget.closest("details")?.removeAttribute("open"); if (standalone) setScopeKind("all"); setView("history"); }} className="rounded-lg px-3 py-2 text-left text-sm text-body hover:bg-gold/10">Test history <span className="float-right text-faint">{store.tests.length}</span></button>}
            </div>
            </details>
          </div>
        </div>
      )}

      <section
        className="study-utility-panel mb-4"
        aria-label="Practice progress"
        data-probability-practice-progress="true"
      >
        <div className="study-utility-panel__header">
          <div className="study-utility-panel__heading">
            <h2 className="study-utility-panel__title">Practice progress</h2>
            <p className="study-utility-panel__description">
              Submitted questions from All Questions and chapter practice are saved to the same Probability progress record.
            </p>
          </div>
          <strong className="text-sm tabular-nums text-gold">
            {practiceProgress.attempted}/{practiceProgress.total}
          </strong>
        </div>
        <div className="study-utility-panel__content">
          <div
            className="study-utility-progress study-utility-progress--overview mt-2"
            role="progressbar"
            aria-label="Distinct questions attempted"
            aria-valuemin={0}
            aria-valuemax={practiceProgress.total}
            aria-valuenow={practiceProgress.attempted}
          >
            <div className="study-utility-progress__fill" style={{ width: `${practiceProgressPercent}%` }} />
          </div>
          <p className="mt-2 text-[11px] text-dim">
            {practiceProgress.attempted} distinct questions attempted · {practiceProgress.submissions} total submissions · {practiceProgressPercent}%
          </p>
        </div>
      </section>

      <div className="mt-3">
        {view === "all" && <QuestionList pool={pool} title={scopeLabel} initialDifficulty={initialDifficulty} onOpen={(k, i) => open(k, i, "all")} />}
        {view === "saved" && <QuestionList pool={reviewPool.filter((q) => store.bookmarks.includes(q.key))} title="Bookmarked questions" empty="Nothing saved yet. Tap ☆ on a question to keep it here." onOpen={(k, i) => open(k, i, "saved")} />}
        {view === "mistakes" && <><MistakeRevisionPanel attempts={store.attempts} /><QuestionList pool={reviewPool.filter((q) => ["incorrect", "partial"].includes(statusOf(q.key)))} title="My mistakes (latest attempt not fully correct)" empty="No mistakes right now. Keep going." onOpen={(k, i) => open(k, i, "mistakes")} /></>}

        {view === "history" && (
          <>
            <section className="study-utility-panel">
              <header className="study-utility-panel__header"><div className="study-utility-panel__heading"><h2 className="study-utility-panel__title">Test History</h2><p className="study-utility-panel__description">Previous assessments saved in this Probability workspace.</p></div><span className="study-utility-panel__count">{store.tests.length} tests</span></header>
              <div className="study-utility-panel__content">
                {store.tests.length === 0 ? <p className="py-8 text-center text-sm text-dim">No completed tests yet. Your finished assessments will appear here.</p> : [...store.tests].sort((a, b) => b.ts - a.ts).map((test) => (
                  <div key={test.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-gold/10 py-4">
                    <div><strong className="block text-sm text-parchment">{test.label}</strong><span className="mt-1 block text-[11px] text-dim">{new Date(test.ts).toLocaleString()} · {test.answered}/{test.total} answered</span></div>
                    <div className="text-right"><strong className="serif text-xl text-gold">{test.score}/{test.total}</strong><span className="mt-1 block text-[10px] text-dim">{test.correct} fully correct</span></div>
                  </div>
                ))}
              </div>
            </section>
            <QuestionList
              pool={archivedQuestions.filter((question) => store.bookmarks.includes(question.key) || Boolean(store.drafts[question.key]) || store.attempts.some((attempt) => attempt.q === question.key))}
              title="Archived question history"
              empty="No archived questions have saved attempts, drafts, or bookmarks."
              onOpen={(keys, index) => open(keys, index, "history")}
            />
          </>
        )}

        {view === "topics" && (
          <div className="space-y-5" aria-label="Questions by chapter">
            {[...new Set(lessons.map((item) => item.rank))].sort((a, b) => a - b).map((rank) => {
              const chapters = lessons.filter((item) => item.rank === rank);
              const chapterQuestionCount = chapters.reduce((sum, chapter) => sum + activeQuestions.filter((question) => question.lessonId === chapter.id).length, 0);
              return (
                <section key={rank} className="overflow-hidden rounded-xl border border-gold/15 bg-panel/50">
                  <header className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/10 px-4 py-3">
                    <h3 className="text-sm font-semibold text-parchment">Sequence {pad2(rank)}</h3>
                    <span className="text-xs text-dim">{chapterQuestionCount} questions</span>
                  </header>
                  <ol className="divide-y divide-gold/10">
                    {chapters.map((chapter) => {
                      const questions = activeQuestions.filter((question) => question.lessonId === chapter.id);
                      const completedQuestions = questions.filter((question) => statusOf(question.key) !== "unattempted").length;
                      const progress = questions.length ? Math.round((completedQuestions / questions.length) * 100) : 0;
                      return (
                        <li key={chapter.id}>
                          {questions.length ? (
                            <details className="group">
                              <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 transition hover:bg-gold/5">
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm text-body">{chapter.title}</span>
                                  <span className="mt-1 block text-[11px] text-faint">{questions.length} questions · {completedQuestions} attempted{bookExerciseTopics[chapter.id] && ` · ${bookExerciseTopics[chapter.id].length} textbook`}</span>
                                </span>
                                <span className="w-16 shrink-0">
                                  <span className="block h-1 overflow-hidden rounded bg-track"><span className="block h-full bg-gold" style={{ width: `${progress}%` }} /></span>
                                  <span className="mt-1 block text-right text-[10px] text-dim">{progress}%</span>
                                </span>
                                <span aria-hidden="true" className="text-gold transition-transform group-open:rotate-90">›</span>
                              </summary>
                              <ol className="border-t border-gold/10 bg-ink/20">
                                {questions.map((question, index) => {
                                  const questionStatus = statusOf(question.key);
                                  const attempts = store.attempts.filter((attempt) => attempt.q === question.key).length;
                                  return (
                                    <li key={question.key}>
                                      <button type="button" onClick={() => open(questions.map((item) => item.key), index, "topics")} className="flex w-full items-start gap-3 border-b border-gold/5 px-4 py-3 text-left transition last:border-0 hover:bg-gold/5">
                                        <span className="mt-0.5 w-7 shrink-0 text-right text-xs tabular-nums text-faint">{index + 1}</span>
                                        <span className="min-w-0 flex-1">
                                          <span className="block text-sm leading-6 text-body"><Rich text={question.item.question} /></span>
                                          <span className="mt-1 flex flex-wrap gap-x-3 text-[10px] text-faint">
                                            <span>{DIFF_LABEL[question.difficulty]}</span>
                                            {attempts > 0 && <span>{attempts} attempts</span>}
                                            {store.bookmarks.includes(question.key) && <span className="text-gold">★ saved</span>}
                                          </span>
                                        </span>
                                        <span className={`mt-1 text-sm ${MARKCLS[questionStatus]}`} aria-label={questionStatus}>{MARK[questionStatus] || "·"}</span>
                                      </button>
                                    </li>
                                  );
                                })}
                              </ol>
                              <div className="px-4 pb-4"><TextbookExercises lessonId={chapter.id} /></div>
                            </details>
                          ) : (
                            <div className="flex items-center justify-between gap-3 px-4 py-3 opacity-55">
                              <span className="text-sm text-dim">{chapter.title}</span>
                              <span className="text-[11px] text-faint">No questions yet</span>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </section>
              );
            })}
          </div>
        )}

        {scopeKind === "topic" && (view === "overview" || view === "all") && <TextbookExercises lessonId={lessonId} />}

        {view === "question" && queue.length > 0 && (
          <QuestionView
            key={queue[qi]}
            q={session.questions[qi]}
            queue={queue}
            index={qi}
            session={session}
            onSessionChange={setSession}
            onGo={(i) => setSession((current) => selectPlayerQuestion(current, i))}
            onBack={() => setView(back)}
            showTopic={scopeKind !== "topic"}
          />
        )}
      </div>
    </div>
  );
}


function MistakeRevisionPanel({ attempts }: { attempts: Attempt[] }) {
  const queue = buildRevisionList(attempts.map((attempt) => ({
    questionId: attempt.q,
    correct: attempt.status === "correct",
    category: attempt.mistakeCategory,
    occurredAt: attempt.ts,
    reviewedAt: attempt.reviewedAt,
  })));
  const grouped = MISTAKE_CATEGORIES.map((category) => ({
    ...category,
    count: attempts.filter((attempt) => attempt.status !== "correct" && attempt.mistakeCategory === category.id).length,
  }));
  const unclassified = attempts.filter((attempt) => attempt.status !== "correct" && !attempt.mistakeCategory).length;
  const intelligence = useMemo(() => analyzeProbabilityLearning(attempts), [attempts]);
  return (
    <section className="study-utility-panel mb-5">
      <header className="study-utility-panel__header"><div className="study-utility-panel__heading"><h2 className="study-utility-panel__title">Mistake analysis & revision queue</h2><p className="study-utility-panel__description">Recurring classified errors are ranked first. Classify incorrect answers in the question review.</p></div><span className="study-utility-panel__count">{queue.length} revision items</span></header>
      <div className="study-utility-panel__content">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {grouped.map((item) => <div key={item.id} className="study-utility-metric"><span className="study-utility-metric__label">{item.label}</span><strong className="study-utility-metric__value">{item.count}</strong></div>)}
        </div>
        {unclassified > 0 && <p className="mt-3 text-xs text-dim">{unclassified} incorrect attempts still need classification.</p>}
        <div className="mt-4 rounded-lg border border-gold/15 p-3">
          <h3 className="text-sm font-semibold text-parchment">Concept mastery intelligence</h3>
          {intelligence.mastery.length === 0 ? (
            <p className="mt-2 text-xs text-dim">Concept mastery will appear as dated attempts accumulate for each lesson.</p>
          ) : (
            <div className="mt-2 space-y-2">
              {intelligence.mastery.map((item) => (
                <div key={item.key} className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-parchment">{item.label}<span className="ml-2 text-dim">{item.attempts} attempts · {Math.round(item.accuracy * 100)}% weighted accuracy</span></span>
                  <strong className="text-gold">{item.status === "insufficient-data" ? "Building baseline" : item.status === "developing" ? "Developing" : item.status === "secure" ? "Secure" : "Mastered"}</strong>
                </div>
              ))}
            </div>
          )}
          {intelligence.recurringMistakes.length > 0 && (
            <div className="mt-3 border-t border-gold/10 pt-3">
              <div className="text-xs font-semibold text-parchment">Recurring concept-level mistakes</div>
              {intelligence.recurringMistakes.slice(0, 3).map((item) => (
                <div key={item.key} className="mt-2 flex items-center justify-between gap-2 text-xs">
                  <span className="text-dim">{item.conceptLabel} · {MISTAKE_CATEGORIES.find((category) => category.id === (item.category as MistakeCategory))?.label ?? item.category}</span>
                  <strong className="text-gold">{item.occurrences} repeats</strong>
                </div>
              ))}
            </div>
          )}
          {intelligence.weakConcepts.length > 0 && (
            <div className="mt-3 border-t border-gold/10 pt-3">
              <div className="text-xs font-semibold text-parchment">Suggested focus</div>
              {intelligence.weakConcepts.slice(0, 3).map((item) => (
                <div key={item.key} className="mt-2 text-xs text-dim">{item.label} — {item.status === "insufficient-data" ? "collect more attempts" : "prioritise fresh practice"}</div>
              ))}
            </div>
          )}
        </div>
        {queue.length === 0 ? <p className="py-5 text-center text-sm text-dim">No classified mistakes yet. Classify an incorrect answer to start building your revision list.</p> : (
          <div className="mt-4 space-y-2">
            {queue.slice(0, 20).map((item) => {
              const matching = attempts.filter((attempt) => attempt.q === item.questionId && attempt.mistakeCategory === item.category && attempt.status !== "correct");
              return <div key={item.questionId + item.category} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gold/15 p-3">
                <div><strong className="text-sm text-parchment">{item.questionId}</strong><div className="mt-1 text-xs text-dim">{mistakeCategoryLabel(item.category)} · {item.occurrences} occurrence{item.occurrences === 1 ? "" : "s"} · {item.reviewed ? "Reviewed" : "Needs revision"}</div></div>
                <button type="button" className="btn" disabled={item.reviewed} onClick={() => markMistakeReviewed(matching.map((attempt) => attempt.id))}>{item.reviewed ? "Reviewed ✓" : "Mark reviewed"}</button>
              </div>;
            })}
          </div>
        )}
      </div>
    </section>
  );
}

// ---------- list with filters ----------
function QuestionList({ pool, title, empty, onOpen, initialDifficulty = "all" }: { pool: Q[]; title: string; empty?: string; onOpen: (keys: string[], i: number) => void; initialDifficulty?: Difficulty | "all" }) {
  const store = useStore();
  const latest = useMemo(() => latestByQuestion(store.attempts), [store.attempts]);
  const [status, setStatus] = useState<Status | "all">("all");
  const [diff, setDiff] = useState<Difficulty | "all">(initialDifficulty);
  const [sort, setSort] = useState<Sort>("order");

  const filtered = pool.filter((q) => {
    const st = (latest[q.key]?.status ?? "unattempted") as Status;
    return (status === "all" || st === status) && (diff === "all" || q.difficulty === diff);
  });
  const isFiltered = status !== "all" || diff !== "all";
  const activeControlCount = Number(status !== "all") + Number(diff !== "all") + Number(sort !== "order");
  const queuePool = pool;

  const list = sort === "order" ? filtered : [...filtered].sort((a, b) => {
    const ta = latest[a.key]?.ts, tb = latest[b.key]?.ts;
    if (ta === undefined && tb === undefined) return 0;
    if (ta === undefined) return 1;
    if (tb === undefined) return -1;
    return sort === "last-first" ? tb - ta : ta - tb;
  });

  // Filters narrow the visible list, not the player's queue: every question in the
  // selected scope remains reachable after opening any row. Chapter changes use Browse chapters.

  const practiceQueue = sort === "order" ? queuePool : [...queuePool].sort((a, b) => {
    const ta = latest[a.key]?.ts, tb = latest[b.key]?.ts;
    if (ta === undefined && tb === undefined) return 0;
    if (ta === undefined) return 1;
    if (tb === undefined) return -1;
    return sort === "last-first" ? tb - ta : ta - tb;
  });

  return (
    <section className="study-utility-panel">
      <header className="study-utility-panel__header">
        <div className="study-utility-panel__heading">
          <h2 className="study-utility-panel__title">{title}</h2>
          {(title === "Bookmarked questions" || title.startsWith("My mistakes")) && <p className="study-utility-panel__description">{title === "Bookmarked questions" ? "Your saved questions in this learning set." : "Review questions whose latest recorded answer was incorrect or partially correct."}</p>}
        </div>
        <div className="flex w-full min-w-0 items-center justify-between gap-3 sm:w-auto sm:shrink-0 sm:justify-start">
          <span className="study-utility-panel__count">{isFiltered ? `${list.length} of ${pool.length} questions` : `${pool.length} questions`}</span>
          <details className="group relative" data-study-filter-menu="true">
            <summary className="cursor-pointer list-none rounded-lg border border-gold/20 px-3 py-2 text-xs font-medium text-dim transition hover:border-gold/40 hover:text-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              Filter &amp; sort
              {activeControlCount > 0 && <span className="ml-2 rounded-full border border-gold/20 px-1.5 py-0.5 text-[10px] text-gold">{activeControlCount}</span>}
              <span className="ml-1 text-gold" aria-hidden="true">⌄</span>
            </summary>
            <div className="absolute right-0 top-full z-30 mt-2 grid w-72 max-w-[calc(100vw-2rem)] gap-3 rounded-xl border border-gold/20 bg-ink p-4 shadow-2xl">
              <label className="grid gap-1.5 text-xs text-dim">
                <span>Attempt status</span>
                <select value={status} onChange={(e) => setStatus(e.target.value as Status | "all")} className="pill study-utility-control w-full" aria-label="Attempt status">
                  <option value="all">All statuses</option><option value="correct">Correct</option><option value="incorrect">Incorrect</option><option value="partial">Partially correct</option><option value="unattempted">Unattempted</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-xs text-dim">
                <span>Difficulty</span>
                <select value={diff} onChange={(e) => setDiff(e.target.value as Difficulty | "all")} className="pill study-utility-control w-full" aria-label="Difficulty">
                  <option value="all">All difficulties</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-xs text-dim">
                <span>Sort questions</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="pill study-utility-control w-full" aria-label="Sort">
                  <option value="order">Book order</option>
                  <option value="last-first">Last attempted first</option>
                  <option value="first-first">First attempted first</option>
                </select>
              </label>
            </div>
          </details>
        </div>
      </header>
      <div className="study-utility-panel__content">
      <div className="study-utility-list mt-3">
        {list.length === 0 ? (
          <div className="study-utility-empty">{pool.length === 0 ? empty ?? "No questions here yet." : "No question matches these filters."}</div>
        ) : list.map((q, i) => {
          const st: Status = latest[q.key]?.status ?? "unattempted";
          const n = store.attempts.filter((a) => a.q === q.key).length;
          return (
            <button key={q.key} className="rowq study-utility-row study-utility-row--question" onClick={() => onOpen(practiceQueue.map((x) => x.key), Math.max(0, practiceQueue.findIndex((x) => x.key === q.key)))}>
              <span className="rn"><span>{i + 1}</span><span className={`mt-1 text-base leading-none ${MARKCLS[st]}`} title={st}>{MARK[st] || " "}</span></span>
              <span className="min-w-0">
                <span className="clamp2 block text-[15px] leading-6 text-body"><Rich text={q.item.question} /></span>
                <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-faint">
                  <span>{lessonTitle(q.lessonId)}</span>
                  <span className={`dbadge dbadge-${q.difficulty}`}>{DIFF_LABEL[q.difficulty]}</span>
                  {n > 0 && <span>{n} attempt{n > 1 ? "s" : ""}</span>}
                  {store.drafts[q.key] && <span className="text-faint">draft saved</span>}
                  {store.bookmarks.includes(q.key) && <span className="text-gold">★ saved</span>}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      </div>
    </section>
  );
}

// ---------- option cards (shared by practice and tests) ----------
export function Options({ item, picked, onPick, reveal, disabled, numericText, onNumericChange }: {
  item: Q["item"];
  picked: number[];
  onPick: (i: number) => void;
  reveal: boolean;
  disabled: boolean;
  numericText?: string;
  onNumericChange?: (value: string) => void;
}) {
  if (item.numericAnswer) {
    return (
      <div className="learning-player-options">
        <label htmlFor="probability-numeric-answer" className="mb-2 block text-sm text-dim">
          Numerical answer{item.numericAnswer.unit ? ` (${item.numericAnswer.unit})` : ""}
        </label>
        <input
          id="probability-numeric-answer"
          type="number"
          inputMode="decimal"
          step="any"
          value={numericText ?? ""}
          onChange={(event) => onNumericChange?.(event.target.value)}
          disabled={disabled}
          className="pill w-full max-w-sm text-base"
          aria-label="Enter a numerical answer"
        />
        {reveal && (
          <p className="mt-3 text-sm text-ok">
            Expected answer: {item.numericAnswer.value}{item.numericAnswer.unit ? ` ${item.numericAnswer.unit}` : ""}
          </p>
        )}
      </div>
    );
  }
  const right = correctSet(item);
  return (
    <div className="learning-player-options">
      {item.options.map((option, i) => {
        const sel = picked.includes(i);
        const ok = right.includes(i);
        let style = "";
        if (reveal && ok) style = "border-emerald-600/70! bg-emerald-500/15";
        else if (reveal && sel) style = "border-red-600/70! bg-red-500/10";
        else if (sel) style = "border-gold/70! bg-gold/10";
        return (
          <button key={i} onClick={() => onPick(i)} disabled={disabled} className={`optcard learning-player-option text-body disabled:cursor-default ${style}`}>
            <span className="optletter">{String.fromCharCode(65 + i)}</span>
            <span className="learning-player-option__text min-w-0 flex-1"><Rich text={option} /></span>
            {reveal && ok && <span className="text-emerald-500">✓</span>}
            {reveal && sel && !ok && <span className="text-red-500">×</span>}
          </button>
        );
      })}
    </div>
  );
}

// ---------- one question, one stopwatch ----------
function QuestionView({ q, queue, index, session, onSessionChange, onGo, onBack, showTopic }: {
  q: Q;
  queue: string[];
  index: number;
  session: LearningPlayerSession<Q, ProbabilityPlayerAnswer>;
  onSessionChange: Dispatch<SetStateAction<LearningPlayerSession<Q, ProbabilityPlayerAnswer>>>;
  onGo: (i: number) => void;
  onBack: () => void;
  showTopic: boolean;
}) {
  const store = useStore();
  const mine = store.attempts.filter((a) => a.q === q.key);
  const last: Attempt | undefined = mine[mine.length - 1];
  const draft = store.drafts[q.key];
  const multi = isMulti(q.item);
  const numeric = Boolean(q.item.numericAnswer);
  const latest = useMemo(() => latestByQuestion(store.attempts), [store.attempts]);

  const archived = !activeQuestionByKey[q.key];
  const [phase, setPhase] = useState<"answering" | "review">(archived || (last && !draft) ? "review" : "answering");
  const [picked, setPicked] = useState<number[]>(draft?.picked ?? []);
  const [numericText, setNumericText] = useState(draft?.picked[0] !== undefined ? String(draft.picked[0]) : "");
  const [, tick] = useState(0);

  // Stopwatch: acc = time banked so far, t0 = when it last started (null while paused).
  const acc = useRef(draft?.ms ?? 0);
  const t0 = useRef<number | null>(null);
  const phaseRef = useRef(phase);
  const pickedRef = useRef(picked);
  phaseRef.current = phase;
  pickedRef.current = picked;
  const elapsed = () => acc.current + (t0.current !== null ? Date.now() - t0.current : 0);
  const start = () => { if (t0.current === null) t0.current = Date.now(); };
  const pause = () => { if (t0.current !== null) { acc.current += Date.now() - t0.current; t0.current = null; } };
  const flush = () => { if (phaseRef.current === "answering" && (acc.current > 0 || t0.current !== null)) saveDraft(q.key, { ms: Math.round(elapsed()), picked: pickedRef.current }); };

  useEffect(() => {
    const onVis = () => { if (document.hidden) { pause(); flush(); } else if (phaseRef.current === "answering") start(); };
    const onHide = () => flush();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", onHide);
    const iv = setInterval(() => { tick((n) => n + 1); if (phaseRef.current === "answering" && !document.hidden) flush(); }, 1000);
    if (phaseRef.current === "answering" && !document.hidden) start();
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", onHide);
      clearInterval(iv);
      pause(); // leaving the question pauses the clock and keeps the time so far
      flush();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function choose(i: number) {
    if (phase !== "answering") return;
    const next = multi ? (picked.includes(i) ? picked.filter((p) => p !== i) : [...picked, i]) : [i];
    setPicked(next);
    pickedRef.current = next;
    if (next.length > 0) {
      const answer: ProbabilityPlayerAnswer = multi
        ? { kind: "multi-choice", optionIds: next.map(String) }
        : { kind: "single-choice", optionId: String(next[0]) };
      onSessionChange((current) => setPlayerAnswer(current, probabilityPlayerAdapter, answer));
    } else {
      onSessionChange((current) => clearPlayerAnswer(current, probabilityPlayerAdapter));
    }
    flush();
  }
  function chooseNumeric(value: string) {
    if (phase !== "answering") return;
    setNumericText(value);
    const parsed = value.trim() === "" ? Number.NaN : Number(value);
    const next = Number.isFinite(parsed) ? [parsed] : [];
    setPicked(next);
    pickedRef.current = next;
    if (next.length) {
      onSessionChange((current) => setPlayerAnswer(current, probabilityPlayerAdapter, {
        kind: "numeric", value: parsed, unit: q.item.numericAnswer?.unit,
      }));
    } else {
      onSessionChange((current) => clearPlayerAnswer(current, probabilityPlayerAdapter));
    }
    flush();
  }
  function check() {
    if (archived) return;
    pause();
    const answer: ProbabilityPlayerAnswer = numeric
      ? { kind: "numeric", value: picked[0], unit: q.item.numericAnswer?.unit }
      : multi
        ? { kind: "multi-choice", optionIds: picked.map(String) }
        : { kind: "single-choice", optionId: String(picked[0]) };
    const timed = tickPlayer(session, acc.current);
    const answered = setPlayerAnswer(timed, probabilityPlayerAdapter, answer);
    const result = submitPlayerAnswer(answered, probabilityPlayerAdapter, {
      submittedAt: Date.now(),
      mode: "practice",
    });
    if (!result.submission) return;
    onSessionChange(() => result.session);
    phaseRef.current = "review";
    recordAttempt(q.key, picked, acc.current);
    setPhase("review");
  }
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (handleNextQuestionKey(event, () => {
        if (index < queue.length - 1) onGo(index + 1);
      }, () => {
        if (index > 0) onGo(index - 1);
      })) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true'], [role='textbox']")) return;
      if (phaseRef.current !== "answering") return;
      if (/^[1-4]$/.test(event.key) && !numeric) {
        const optionIndex = Number(event.key) - 1;
        if (optionIndex < q.item.options.length) {
          event.preventDefault();
          choose(optionIndex);
        }
      } else if (event.key === "Enter" && pickedRef.current.length > 0) {
        event.preventDefault();
        check();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, queue.length, onGo, numeric, q.item.options.length]);

  function resetTimer() {
    acc.current = 0;
    t0.current = document.hidden ? null : Date.now();
    saveDraft(q.key, { ms: 0, picked: pickedRef.current });
    tick((n) => n + 1);
  }
  function retry() {
    if (archived) return;
    clearDraft(q.key);
    onSessionChange((current) => selectPlayerQuestion(current, index));
    acc.current = 0; t0.current = null;
    setPicked([]); pickedRef.current = []; setNumericText("");
    phaseRef.current = "answering"; setPhase("answering");
    if (!document.hidden) start();
  }

  // When an archived question has an unfinished draft as well as an older attempt, show the draft selection read-only; do not pair it with feedback for the older submitted answer.
  const reviewing = phase === "review" && !!last && !(archived && draft);
  const showSolution = reviewing || archived;
  const st = last?.status;
  const historicalPicked = archived && draft ? draft.picked : last?.picked ?? [];
  const historicalMs = archived && draft ? draft.ms : last?.ms ?? 0;
  const bookmarked = store.bookmarks.includes(q.key);

  return (
    <LearningPlayerShell className="learning-player-frame" paletteClassName="learning-player-palette" contentClassName="learning-player-content" palette={(
                  <>
                  <button onClick={onBack} className="pill shrink-0" aria-label="Back to the list">←</button>
                  <div className="flex gap-1.5">
                    {queue.map((k, i) => {
                      const s: Status = latest[k]?.status ?? "unattempted";
                      return (
                        <button key={k} onClick={() => onGo(i)} className={`qnum qnum-${s} ${i === index ? "qnum-cur" : ""}`} title={s} aria-label={`Question ${i + 1}, ${s}`} aria-current={i === index ? "step" : undefined}>
                          <span className="text-xs">{i + 1}</span><span className="qmark">{MARK[s] || "·"}</span>
                        </button>
                      );
                    })}
                  </div>
                  </>
                )}>
      <div className="learning-player-meta">
        <div>
          <div className="text-sm text-body">Q {index + 1} <span className={`dbadge dbadge-${q.difficulty} ml-1`}>{DIFF_LABEL[q.difficulty]}</span>{archived && <span className="ml-2 text-xs text-dim">Archived · historical only</span>}</div>
          {showTopic && <div className="mt-1 text-xs text-dim">{lessonTitle(q.lessonId)}</div>}
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="timerpill" aria-label={archived && draft ? "Saved draft time" : "Time on this attempt"}>⏱ {fmtTime(phase === "review" ? historicalMs : elapsed()).padStart(5, "0")}</div>
          {phase === "answering" && <button onClick={resetTimer} className="text-[11px] text-faint underline-offset-2 hover:text-gold hover:underline">Reset timer</button>}
        </div>
        <div className="text-right">
          <button onClick={() => toggleBookmark(q.key)} aria-pressed={bookmarked} aria-label="Bookmark this question" className={`pill text-lg leading-none ${bookmarked ? "pill-on" : ""}`}>{bookmarked ? "★" : "☆"}</button>
        </div>
      </div>

      <h4 className="qtext mt-6 text-lg leading-8 text-parchment"><Rich text={q.item.question} /></h4>
      {multi && phase === "answering" && <div className="mt-1 text-xs text-mutedgold">Select all that apply. Partial credit is given.</div>}

      <Options item={q.item} picked={phase === "review" ? historicalPicked : picked} onPick={choose} reveal={showSolution} disabled={phase === "review" || archived} numericText={phase === "review" && historicalPicked[0] !== undefined ? String(historicalPicked[0]) : numericText} onNumericChange={chooseNumeric} />

      {showSolution && (
        <div className="mt-6 space-y-4 learning-player-review">
          {archived && <p className="text-xs text-dim">This question has been retired from active practice. Its historical record is preserved; this view is read-only.</p>}
          {archived && draft && <p className="text-xs text-dim">Saved draft preserved ({fmtTime(draft.ms)} elapsed). Its unfinished selection is shown read-only.</p>}
          {reviewing && last && <>
          <div className={`learning-player-feedback flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border px-4 py-3 text-sm ${st === "correct" ? "border-emerald-700/50 bg-emerald-500/10 text-ok" : st === "partial" ? "border-amber-600/50 bg-amber-500/10 text-body" : "border-red-700/40 bg-red-500/10 text-body"}`}>
            <strong>{st === "correct" ? "Correct" : st === "partial" ? `Partly correct · ${Math.round(last.score * 100)}%` : "Incorrect"}</strong>
            <span className="text-dim">Time taken {fmtTime(last.ms)}</span>
          </div>
          </>}
          <div className="learning-player-solution rounded-xl border border-gold/15 p-4"><Explanation text={q.item.explanation} /></div>
          {reviewing && last && last.status !== "correct" && (
            <section className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4" aria-label="Classify this mistake">
              <div className="text-sm font-semibold text-parchment">What caused this mistake?</div>
              <p className="mt-1 text-xs text-dim">Choose the main reason. You can change it later.</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {MISTAKE_CATEGORIES.map((item) => (
                  <button key={item.id} type="button" onClick={() => classifyMistake(last.id, item.id)} aria-pressed={last.mistakeCategory === item.id} className={`rounded-lg border px-3 py-2 text-left text-xs transition ${last.mistakeCategory === item.id ? "border-gold bg-gold/15 text-parchment" : "border-gold/15 text-dim hover:border-gold/40"}`}>
                    <strong className="block">{item.label}</strong><span className="mt-1 block">{item.detail}</span>
                  </button>
                ))}
              </div>
              {last.mistakeCategory && <p className="mt-2 text-xs text-ok">Saved: {mistakeCategoryLabel(last.mistakeCategory)}</p>}
            </section>
          )}
        </div>
      )}

      {mine.length > 0 && (
        <div className="learning-player-attempts" role="group" aria-label="Recent attempts">
          <span className="learning-player-attempts__label">Attempts</span>
          {mine.slice(-6).map((a, i, arr) => (
            <span key={a.id} className="learning-player-attempts__item">#{mine.length - arr.length + i + 1} <span className={MARKCLS[a.status]}>{MARK[a.status]}</span> <span>{a.ms ? fmtTime(a.ms) : "–"}</span></span>
          ))}
        </div>
      )}

      <div className="learning-player-actions actionbar">
        <button className="btn-side actionbar__side" disabled={index === 0} onClick={() => onGo(index - 1)}>Previous</button>
        {archived
          ? <span className="btn-main actionbar__primary opacity-60" aria-label="Archived question is read only">Archived · review only</span>
          : phase === "answering"
            ? <button className="btn-main actionbar__primary" disabled={picked.length === 0} onClick={check}>Check Answer</button>
            : <button className="btn-main actionbar__primary" onClick={retry} aria-label="Retry question" title="Start a new attempt; timer resets to zero.">Retry</button>}
        <button className="btn-side actionbar__side" disabled={index >= queue.length - 1} onClick={() => onGo(index + 1)}>Next</button>
      </div>
    </LearningPlayerShell>
  );
}
