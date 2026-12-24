"use client";

import { createElement, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import {
  clearPlayerAnswer,
  createLearningPlayerSession,
  selectPlayerQuestion,
  setPlayerAnswer,
  submitPlayerAnswer,
  tickPlayer,
  type LearningPlayerSession,
} from "../../../shared/learning-player/runtime";
import { createLearningPlayerShell } from "../../../shared/learning-player/PlayerShell";
import { handleNextQuestionKey, handleQuestionShortcut } from "../../../shared/learning-player/keyboard";
import MarkdownReader from "../content/MarkdownReader";
import type { StatisticsMcq, StatisticsMcqDifficulty } from "../content/question-bank";
import { statisticsPlayerAdapter, type StatisticsPlayerAnswer } from "./adapter";
import {
  clearStatisticsPracticeDraft,
  recordStatisticsPracticeAttempt,
  retryStatisticsPracticeSave,
  saveStatisticsPracticeDraft,
  toggleStatisticsPracticeBookmark,
  useStatisticsPracticeProgress,
} from "./store";

const LearningPlayerShell = (props: Parameters<typeof createLearningPlayerShell>[1]) =>
  createLearningPlayerShell(createElement, props);

type ListView = "all" | "bookmarks" | "mistakes" | "history";
type View = ListView | "question";
type StatusFilter = "all" | "unattempted" | "correct" | "incorrect";
type SortMode = "source" | "recent";

const DIFFICULTY_LABEL: Record<StatisticsMcqDifficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

function formatTime(milliseconds: number): string {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  return String(Math.floor(seconds / 60)).padStart(2, "0") + ":" +
    String(seconds % 60).padStart(2, "0");
}

function latestAttempts(attempts: ReturnType<typeof useStatisticsPracticeProgress>["attempts"]) {
  const result = new Map<string, (typeof attempts)[number]>();
  for (const attempt of attempts) {
    const current = result.get(attempt.questionId);
    if (!current || attempt.submittedAt >= current.submittedAt) result.set(attempt.questionId, attempt);
  }
  return result;
}

export default function StatisticsPractice({
  chapterTitle,
  questions,
}: {
  chapterTitle: string;
  questions: StatisticsMcq[];
}) {
  const progress = useStatisticsPracticeProgress();
  const latest = useMemo(() => latestAttempts(progress.attempts), [progress.attempts]);
  const [view, setView] = useState<View>("all");
  const [returnView, setReturnView] = useState<ListView>("all");
  const [difficulty, setDifficulty] = useState<StatisticsMcqDifficulty | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [topic, setTopic] = useState("all");
  const [sort, setSort] = useState<SortMode>("source");
  const [search, setSearch] = useState("");
  const [session, setSession] = useState<LearningPlayerSession<StatisticsMcq, StatisticsPlayerAnswer>>(
    () => createLearningPlayerSession<StatisticsMcq, StatisticsPlayerAnswer>(questions),
  );
  const [elapsedMs, setElapsedMs] = useState(0);
  const [timerSeed, setTimerSeed] = useState(0);
  const sessionRef = useRef(session);
  sessionRef.current = session;
  const keyboardActionsRef = useRef({
    chooseOption: (_optionId: string) => {},
    checkAnswer: () => {},
    goTo: (_index: number) => {},
  });

  const questionById = useMemo(() => new Map(questions.map(question => [question.id, question])), [questions]);
  const currentQuestion = session.questions[session.state.index];
  const currentOption = currentQuestion ? session.answers[currentQuestion.id]?.optionId : undefined;
  const currentSubmission = currentQuestion
    ? [...session.submissions].reverse().find(item => item.question.questionId === currentQuestion.id)
    : undefined;
  const reviewing = session.state.phase === "review" && Boolean(currentSubmission);
  const currentIndex = session.state.index;
  const queueLength = session.questions.length;
  const activeFilters = Number(difficulty !== "all") + Number(status !== "all") +
    Number(topic !== "all") + Number(sort !== "source") + Number(search.trim().length > 0);

  const visibleQuestions = useMemo(() => {
    // Review destinations are authoritative lists. A previous All-questions
    // filter must not hide bookmarks or mistakes after switching destinations.
    if (view === "bookmarks") return questions.filter(question => progress.bookmarks.includes(question.id));
    if (view === "mistakes") return questions.filter(question => latest.get(question.id)?.correct === false);
    if (view !== "all") return questions;

    let list = questions;
    if (difficulty !== "all") list = list.filter(question => question.difficulty === difficulty);
    if (status !== "all") {
      list = list.filter(question => {
        const attempt = latest.get(question.id);
        if (status === "unattempted") return !attempt;
        return status === "correct" ? attempt?.correct === true : attempt?.correct === false;
      });
    }
    if (topic !== "all") list = list.filter(question => question.topic === topic);
    const needle = search.trim().toLocaleLowerCase();
    if (needle) {
      list = list.filter(question =>
        question.code.toLocaleLowerCase().includes(needle) ||
        question.topic.toLocaleLowerCase().includes(needle) ||
        question.promptMarkdown.toLocaleLowerCase().includes(needle) ||
        question.theoryReference.toLocaleLowerCase().includes(needle),
      );
    }
    if (sort === "recent") {
      list = [...list].sort((a, b) =>
        (latest.get(b.id)?.submittedAt ?? 0) - (latest.get(a.id)?.submittedAt ?? 0) ||
        questions.indexOf(a) - questions.indexOf(b),
      );
    }
    return list;
  }, [questions, progress.bookmarks, latest, view, difficulty, status, topic, search, sort]);

  const topicGroups = useMemo(() => {
    const groups: Array<{ topic: string; questions: StatisticsMcq[] }> = [];
    const byTopic = new Map<string, { topic: string; questions: StatisticsMcq[] }>();
    for (const question of visibleQuestions) {
      let group = byTopic.get(question.topic);
      if (!group) {
        group = { topic: question.topic, questions: [] };
        byTopic.set(question.topic, group);
        groups.push(group);
      }
      group.questions.push(question);
    }
    return groups;
  }, [visibleQuestions]);

  const chapterAttempts = progress.attempts.filter(attempt => questionById.has(attempt.questionId));
  const completedCount = questions.filter(question => latest.has(question.id)).length;
  const correctCount = questions.filter(question => latest.get(question.id)?.correct === true).length;
  const bookmarkedCount = progress.bookmarks.filter(id => questionById.has(id)).length;
  const mistakeCount = questions.filter(question => latest.get(question.id)?.correct === false).length;

  function saveCurrentDraft() {
    const current = sessionRef.current;
    const activeQuestion = current.questions[current.state.index];
    if (!activeQuestion || current.state.phase !== "answering") return;
    saveStatisticsPracticeDraft(activeQuestion.id, {
      optionId: current.answers[activeQuestion.id]?.optionId,
      elapsedMs: Math.max(elapsedMs, current.state.elapsedMs),
    });
  }

  function leaveQuestion() {
    saveCurrentDraft();
    setView(returnView);
  }

  function selectReviewView(next: ListView, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.closest("details")?.removeAttribute("open");
    // List filters belong to the All questions catalogue. Carrying them into
    // Review can hide the very attempts the learner selected (for example,
    // "Unattempted" makes My mistakes appear empty).
    setDifficulty("all");
    setStatus("all");
    setTopic("all");
    setSort("source");
    setSearch("");
    setView(next);
  }

  function openQuestion(
    question: StatisticsMcq,
    from: ListView,
    attemptToRestore?: (typeof progress.attempts)[number],
  ) {
    const index = questions.findIndex(item => item.id === question.id);
    if (index < 0) return;
    let next = selectPlayerQuestion(
      createLearningPlayerSession<StatisticsMcq, StatisticsPlayerAnswer>(questions),
      index,
    );
    if (attemptToRestore) {
      const answer: StatisticsPlayerAnswer = { kind: "single-choice", optionId: attemptToRestore.optionId };
      next = setPlayerAnswer(next, statisticsPlayerAdapter, answer);
      next = {
        ...next,
        state: { ...next.state, phase: "review", elapsedMs: attemptToRestore.elapsedMs },
        submissions: [{
          question: { courseId: "statistics", questionId: question.id },
          answer,
          grade: statisticsPlayerAdapter.grade(question, answer),
          elapsedMs: attemptToRestore.elapsedMs,
          submittedAt: attemptToRestore.submittedAt,
          mode: "practice",
        }],
      };
      setElapsedMs(attemptToRestore.elapsedMs);
    } else {
      const draft = progress.drafts[question.id];
      if (draft?.optionId) {
        next = setPlayerAnswer(next, statisticsPlayerAdapter, {
          kind: "single-choice",
          optionId: draft.optionId,
        });
      }
      setElapsedMs(draft?.elapsedMs ?? 0);
    }
    setSession(next);
    setReturnView(from);
    setTimerSeed(value => value + 1);
    setView("question");
  }

  function goTo(index: number) {
    if (view !== "question" || !currentQuestion) return;
    if (session.state.phase === "answering") saveCurrentDraft();
    let next = selectPlayerQuestion(session, index);
    const target = next.questions[next.state.index];
    if (!target) return;
    const oldSubmission = [...next.submissions].reverse().find(item => item.question.questionId === target.id);
    if (oldSubmission) {
      next = { ...next, state: { ...next.state, phase: "review", elapsedMs: oldSubmission.elapsedMs } };
      setElapsedMs(oldSubmission.elapsedMs);
    } else {
      const targetDraft = progress.drafts[target.id];
      const existingAnswer = next.answers[target.id]?.optionId ?? targetDraft?.optionId;
      if (existingAnswer) {
        next = setPlayerAnswer(next, statisticsPlayerAdapter, {
          kind: "single-choice",
          optionId: existingAnswer,
        });
      }
      const nextElapsed = targetDraft?.elapsedMs ?? 0;
      next = tickPlayer(next, nextElapsed);
      setElapsedMs(nextElapsed);
    }
    setSession(next);
    setTimerSeed(value => value + 1);
  }

  function chooseOption(optionId: string) {
    if (!currentQuestion || session.state.phase !== "answering") return;
    const next = optionId === currentOption
      ? clearPlayerAnswer(session, statisticsPlayerAdapter)
      : setPlayerAnswer(session, statisticsPlayerAdapter, { kind: "single-choice", optionId });
    setSession(next);
    const selected = next.answers[currentQuestion.id]?.optionId;
    saveStatisticsPracticeDraft(currentQuestion.id, { optionId: selected, elapsedMs });
  }

  function checkAnswer() {
    if (!currentQuestion || !currentOption || session.state.phase !== "answering") return;
    const timed = tickPlayer(session, elapsedMs);
    const result = submitPlayerAnswer(timed, statisticsPlayerAdapter, {
      submittedAt: Date.now(),
      mode: "practice",
    });
    if (!result.submission) return;
    setSession(result.session);
    recordStatisticsPracticeAttempt({
      id: typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : currentQuestion.id + "-" + Date.now().toString(36),
      questionId: currentQuestion.id,
      optionId: currentOption,
      correct: result.submission.grade.correct,
      elapsedMs,
      submittedAt: result.submission.submittedAt,
    });
  }

  function retryQuestion() {
    if (!currentQuestion) return;
    const selected = selectPlayerQuestion(session, currentIndex);
    const next = clearPlayerAnswer(selected, statisticsPlayerAdapter);
    setSession(next);
    setElapsedMs(0);
    setTimerSeed(value => value + 1);
    clearStatisticsPracticeDraft(currentQuestion.id);
  }

  useEffect(() => {
    if (view !== "question" || !currentQuestion || session.state.phase !== "answering") return;
    const questionId = currentQuestion.id;
    const startingElapsed = elapsedMs;
    const startedAt = Date.now();
    let lastSavedElapsed = startingElapsed;
    const saveBeforeLeaving = () => {
      const active = sessionRef.current;
      const activeQuestion = active.questions[active.state.index];
      if (!activeQuestion || active.state.phase !== "answering") return;
      saveStatisticsPracticeDraft(activeQuestion.id, {
        optionId: active.answers[activeQuestion.id]?.optionId,
        elapsedMs: active.state.elapsedMs,
      });
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") saveBeforeLeaving();
    };
    window.addEventListener("pagehide", saveBeforeLeaving);
    document.addEventListener("visibilitychange", onVisibilityChange);
    const timer = window.setInterval(() => {
      const nextElapsed = startingElapsed + Date.now() - startedAt;
      setElapsedMs(nextElapsed);
      setSession(current => current.questions[current.state.index]?.id === questionId
        ? tickPlayer(current, nextElapsed)
        : current);
      if (nextElapsed - lastSavedElapsed >= 5000) {
        lastSavedElapsed = nextElapsed;
        const optionId = sessionRef.current.answers[questionId]?.optionId;
        saveStatisticsPracticeDraft(questionId, { optionId, elapsedMs: nextElapsed });
      }
    }, 1000);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", saveBeforeLeaving);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [view, currentQuestion?.id, session.state.phase, timerSeed]);

  keyboardActionsRef.current = { chooseOption, checkAnswer, goTo };

  useEffect(() => {
    if (view !== "question" || !currentQuestion) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (handleNextQuestionKey(
        event,
        () => {
          if (currentIndex < queueLength - 1) keyboardActionsRef.current.goTo(currentIndex + 1);
        },
        () => {
          if (currentIndex > 0) keyboardActionsRef.current.goTo(currentIndex - 1);
        },
      )) return;
      if (sessionRef.current.state.phase !== "answering") return;
      handleQuestionShortcut(event, {
        optionCount: currentQuestion.options.length,
        onSelectOption: index => {
          const option = currentQuestion.options[index];
          if (option) keyboardActionsRef.current.chooseOption(option.id);
        },
        onSubmit: () => keyboardActionsRef.current.checkAnswer(),
        hasSelection: Boolean(sessionRef.current.answers[currentQuestion.id]?.optionId),
      });
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view, currentQuestion?.id, currentIndex, queueLength, currentOption, session.state.phase]);

  const reviewRows = view === "history"
    ? [...chapterAttempts].sort((a, b) => b.submittedAt - a.submittedAt)
    : [];

  return (
    <div className="statistics-practice" data-statistics-practice>
      {view !== "question" ? (
        <>
          <div className="statistics-practice-toolbar">
            <div>
              <h2>{view === "bookmarks" ? "Bookmarked questions" : view === "mistakes" ? "My mistakes" : view === "history" ? "Attempt history" : "Questions"}</h2>
              <p>{chapterTitle} · {view === "history" ? chapterAttempts.length + " attempts" : visibleQuestions.length + " questions"}</p>
            </div>
            <div className="statistics-practice-toolbar__actions">
              <details className="statistics-practice-review">
                <summary>Review <span>⌄</span></summary>
                <div className="statistics-practice-review__menu">
                  <button type="button" aria-current={view === "bookmarks" ? "page" : undefined} onClick={event => selectReviewView("bookmarks", event)}>Bookmarked questions <span>{bookmarkedCount}</span></button>
                  <button type="button" aria-current={view === "mistakes" ? "page" : undefined} onClick={event => selectReviewView("mistakes", event)}>My mistakes <span>{mistakeCount}</span></button>
                  <button type="button" aria-current={view === "history" ? "page" : undefined} onClick={event => selectReviewView("history", event)}>Attempt history <span>{chapterAttempts.length}</span></button>
                  <button type="button" onClick={event => selectReviewView("all", event)}>All questions</button>
                </div>
              </details>
              {view === "all" && <details className="statistics-practice-filters" data-statistics-filters>
                <summary>Filter &amp; sort <span>{activeFilters > 0 ? activeFilters : ""}</span></summary>
                <div className="statistics-practice-filters__panel">
                  <label>Difficulty
                    <select value={difficulty} onChange={event => setDifficulty(event.target.value as StatisticsMcqDifficulty | "all")}>
                      <option value="all">All levels</option>
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </label>
                  <label>Attempt status
                    <select value={status} onChange={event => setStatus(event.target.value as StatusFilter)}>
                      <option value="all">All questions</option>
                      <option value="unattempted">Unattempted</option>
                      <option value="correct">Correct</option>
                      <option value="incorrect">Incorrect</option>
                    </select>
                  </label>
                  <label>Topic
                    <select value={topic} onChange={event => setTopic(event.target.value)}>
                      <option value="all">All topics</option>
                      {[...new Set(questions.map(question => question.topic))].map(value =>
                        <option key={value} value={value}>{value}</option>,
                      )}
                    </select>
                  </label>
                  <label>Sort
                    <select value={sort} onChange={event => setSort(event.target.value as SortMode)}>
                      <option value="source">Course order</option>
                      <option value="recent">Recently attempted</option>
                    </select>
                  </label>
                  <label className="statistics-practice-filters__search">Search
                    <input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Question ID, topic or text" />
                  </label>
                  {activeFilters > 0 && <button type="button" className="statistics-practice-clear" onClick={() => {
                    setDifficulty("all"); setStatus("all"); setTopic("all"); setSort("source"); setSearch("");
                  }}>Clear filters</button>}
                </div>
              </details>}
            </div>
          </div>

          {view === "history" ? (
            <div className="statistics-practice-history" aria-label="Attempt history">
              {reviewRows.length === 0 ? <p className="statistics-practice-empty">No attempts yet. Open a question and check your answer to start a history.</p> :
                reviewRows.map((attempt, index) => {
                  const question = questionById.get(attempt.questionId);
                  if (!question) return null;
                  return (
                    <button key={attempt.id} type="button" className="statistics-practice-row" onClick={() => openQuestion(question, "history", attempt)}>
                      <span className={attempt.correct ? "statistics-practice-status is-correct" : "statistics-practice-status is-incorrect"}>{attempt.correct ? "✓" : "×"}</span>
                      <span className="statistics-practice-row__main"><strong>{question.code} · {question.topic}</strong><small>Attempt {reviewRows.length - index} · {formatTime(attempt.elapsedMs)}</small></span>
                      <time dateTime={new Date(attempt.submittedAt).toISOString()}>{new Date(attempt.submittedAt).toLocaleDateString()}</time>
                    </button>
                  );
                })}
            </div>
          ) : (
            <div className="statistics-practice-topics" aria-label="Questions by topic">
              {topicGroups.length === 0 ? (
                <p className="statistics-practice-empty">
                  {view === "bookmarks" ? "No saved questions yet. Use the star while practising to keep a question here." :
                    view === "mistakes" ? "No mistakes to review. Incorrect answers will appear here." :
                    "No questions match these filters. Clear a filter to restore the chapter list."}
                </p>
              ) : topicGroups.map((group, groupIndex) => (
                <details className="statistics-practice-topic" key={group.topic} open={groupIndex === 0}>
                  <summary><span>{group.topic}</span><span>{group.questions.length}</span></summary>
                  <ol>
                    {group.questions.map(question => {
                      const attempt = latest.get(question.id);
                      return (
                        <li key={question.id}>
                          <button type="button" className="statistics-practice-row" data-statistics-question={question.id}
                            onClick={() => openQuestion(question, view, view === "mistakes" ? latest.get(question.id) : undefined)}>
                            <span className={attempt ? attempt.correct ? "statistics-practice-status is-correct" : "statistics-practice-status is-incorrect" : "statistics-practice-status"}>
                              {attempt ? attempt.correct ? "✓" : "×" : "·"}
                            </span>
                            <span className="statistics-practice-row__main">
                              <strong>{question.code} <span>· {question.topic}</span></strong>
                              <small>Level {question.level} · {question.theoryReference} · {DIFFICULTY_LABEL[question.difficulty]}</small>
                            </span>
                            {progress.bookmarks.includes(question.id) && <span className="statistics-practice-bookmark-mark" aria-label="Bookmarked">★</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </details>
              ))}
            </div>
          )}

          <div className="statistics-practice-summary" aria-label="Chapter practice summary">
            <span>{completedCount} attempted</span>
            <span>{correctCount} correct</span>
            <span>{questions.length} in this chapter</span>
          </div>
        </>
      ) : currentQuestion ? (
        <LearningPlayerShell
          className="learning-player-frame statistics-practice-player"
          paletteClassName="learning-player-palette statistics-practice-palette"
          contentClassName="learning-player-content statistics-practice-player__content"
          palette={(
            <>
              <button type="button" className="statistics-practice-back" onClick={leaveQuestion}>← Questions</button>
              <div className="statistics-practice-palette__items">
                {questions.map((question, index) => {
                  const attempt = latest.get(question.id);
                  return (
                    <button type="button" key={question.id} onClick={() => goTo(index)}
                      className={`statistics-practice-palette__item ${attempt ? attempt.correct ? "is-correct" : "is-incorrect" : ""}`}
                      aria-label={`Question ${index + 1}, ${attempt ? attempt.correct ? "correct" : "incorrect" : "unattempted"}`}
                      aria-current={index === currentIndex ? "step" : undefined}
                      title={question.code}>
                      {index + 1}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        >
          <div className="statistics-practice-meta">
            <div>
              <strong>Question {currentIndex + 1} of {queueLength}</strong>
              <span>{currentQuestion.code} · Level {currentQuestion.level} · {DIFFICULTY_LABEL[currentQuestion.difficulty]}</span>
              <span>{currentQuestion.topic} · {currentQuestion.theoryReference}</span>
            </div>
            <div className="statistics-practice-meta__actions">
              <span className="statistics-practice-timer" aria-label="Time on this attempt">⏱ {formatTime(reviewing ? currentSubmission?.elapsedMs ?? elapsedMs : elapsedMs)}</span>
              <button type="button" className="statistics-practice-star"
                aria-label={progress.bookmarks.includes(currentQuestion.id) ? "Remove bookmark" : "Bookmark question"}
                aria-pressed={progress.bookmarks.includes(currentQuestion.id)}
                onClick={() => toggleStatisticsPracticeBookmark(currentQuestion.id)}>
                {progress.bookmarks.includes(currentQuestion.id) ? "★" : "☆"}
              </button>
            </div>
          </div>

          <div className="statistics-practice-prompt">
            <MarkdownReader source={currentQuestion.promptMarkdown} revealAnswers={false} />
          </div>

          <div className="statistics-practice-options" role="group" aria-label="Answer options">
            {currentQuestion.options.map(option => {
              const selected = currentOption === option.id;
              const correct = reviewing && option.id === currentQuestion.correctOptionId;
              const incorrect = reviewing && selected && !correct;
              return (
                <button type="button" key={option.id}
                  className={`statistics-practice-option ${selected ? "is-selected" : ""} ${correct ? "is-correct" : ""} ${incorrect ? "is-incorrect" : ""}`}
                  disabled={reviewing}
                  aria-pressed={selected}
                  onClick={() => chooseOption(option.id)}>
                  <span className="statistics-practice-option__letter">{option.id}</span>
                  <div className="statistics-practice-option__text"><MarkdownReader source={option.text} revealAnswers={false} /></div>
                </button>
              );
            })}
          </div>

          {reviewing && currentSubmission && (
            <section className={`statistics-practice-feedback ${currentSubmission.grade.correct ? "is-correct" : "is-incorrect"}`} aria-live="polite">
              <strong>{currentSubmission.grade.correct ? "Correct" : "Incorrect"}</strong>
              <span>Time taken {formatTime(currentSubmission.elapsedMs)}</span>
              <div className="statistics-practice-explanation">
                <MarkdownReader source={currentQuestion.explanationMarkdown} revealAnswers={false} />
              </div>
            </section>
          )}

          <div className="learning-player-actions actionbar statistics-practice-actions">
            <button type="button" className="statistics-practice-action is-secondary" disabled={currentIndex === 0}
              onClick={() => goTo(currentIndex - 1)}>Previous</button>
            {reviewing
              ? <button type="button" className="statistics-practice-action is-primary" onClick={retryQuestion}>Retry question</button>
              : <button type="button" className="statistics-practice-action is-primary" disabled={!currentOption}
                  onClick={checkAnswer}>Check Answer</button>}
            <button type="button" className="statistics-practice-action is-secondary" disabled={currentIndex >= queueLength - 1}
              onClick={() => goTo(currentIndex + 1)}>Next</button>
          </div>
        </LearningPlayerShell>
      ) : null}

      {view !== "question" && chapterAttempts.length > 0 && (
        <p className="statistics-practice-storage-note">
          Progress, bookmarks and attempt history are saved in this browser only.
          <button type="button" onClick={retryStatisticsPracticeSave}>Retry save</button>
        </p>
      )}
    </div>
  );
}
