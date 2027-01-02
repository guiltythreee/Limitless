"use client";

// Shared sequential player: answer → immediate solution → next. Backs the
// per-topic learning quiz, mixed practice, weak-area training and revision.
// The exam simulator is deliberately separate (timed, no feedback until submit).
//
// XP: the first *correct* answer to a question pays once (see awardAnswer),
// whatever the mode, so nothing here can farm points.
//
// PHASE 4b: questions are canonical (app/courses/types.ts) and come from the
// course registry adapter; progress keys (question ids) and XP rules are
// unchanged.

import { createElement, useEffect, useRef, useState } from "react";
import { useQuestionDraft } from "../platform/useQuestionDraft";
import { mt203Drafts } from "../lib/course-drafts";
import { awardAnswer, Mode, Progress, recordAnswer, saveProgress, toggleBookmark } from "../lib/mt203-progress";
import { MISTAKE_CATEGORIES, type MistakeCategory } from "../../../shared/studies/mistakes";
import { classifyMistake } from "../lib/mt203-progress";
import { OptionList, QuestionBody, QuestionMeta, SolutionPanel } from "./qview";
import type { Question } from "../courses/types";
import {
  createLearningPlayerSession,
  navigatePlayer,
  selectPlayerQuestion,
  setPlayerAnswer,
  submitPlayerAnswer,
  tickPlayer,
} from "../../../shared/learning-player/runtime";
import { createMetallurgyPlayerAdapter, type MetallurgyPlayerAnswer } from "../learning-player/adapter";
import { createLearningPlayerShell } from "../../../shared/learning-player/PlayerShell";
import { playLearningAnswerFeedback } from "../../../shared/learning-player/feedback-sound";
import { handleNextQuestionKey, handleQuestionShortcut } from "../../../shared/learning-player/keyboard";

const LearningPlayerShell = (props: Parameters<typeof createLearningPlayerShell>[1]) =>
  createLearningPlayerShell(createElement, props);

const playerAdapter = createMetallurgyPlayerAdapter("mt203");

const fmtElapsed = (ms: number) => {
  const seconds = Math.floor(Math.max(0, ms) / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

export default function Player({
  questions,
  mode,
  label,
  progress,
  onProgress,
  topicTitles,
  onFinished,
  onExit,
  initialQuestionId,
}: {
  questions: Question[];
  mode: Mode;
  label: string;
  progress: Progress;
  onProgress: (p: Progress) => void;
  topicTitles?: Record<string, string>;
  onFinished?: (p: Progress) => void;
  onExit?: () => void;
  initialQuestionId?: string;
}) {
  const [order, setOrder] = useState<number[]>(() => questions.map((_, i) => i));
  const [session, setSession] = useState(() =>
    createLearningPlayerSession<Question, MetallurgyPlayerAnswer>(questions)
  );
  const idx = session.state.index;
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const [gain, setGain] = useState(0);
  const [toast, setToast] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const openedAt = useRef<number | null>(null);
  const elapsedBase = useRef(0);

  const elapsedNow = () =>
    elapsedBase.current + (openedAt.current === null ? 0 : Date.now() - openedAt.current);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset whenever a different question set is supplied.
  useEffect(() => {
    const nextOrder = questions.map((_, i) => i);
    setOrder(nextOrder);
    const target = initialQuestionId
      ? questions.findIndex((question) => question.id === initialQuestionId)
      : 0;
    const nextSession = createLearningPlayerSession<Question, MetallurgyPlayerAnswer>(questions);
    setSession(selectPlayerQuestion(nextSession, target >= 0 ? target : 0));
    const storedAttempt = initialQuestionId
      ? [...progress.attempts].reverse().find((attempt) => attempt.q === initialQuestionId)
      : undefined;
    setPicked(storedAttempt && initialQuestionId ? { [initialQuestionId]: storedAttempt.picked } : {});
    setRevealed(storedAttempt && initialQuestionId ? { [initialQuestionId]: true } : {});
    setDone(false);
    setGain(0);
    setToast(null);
  }, [questions, initialQuestionId]);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const theQ = questions[order[idx]];
  const isRevealed = theQ ? !!revealed[theQ.id] : false;

  useEffect(() => {
    if (!theQ || isRevealed) {
      openedAt.current = null;
      elapsedBase.current = 0;
      setElapsedMs(0);
      return;
    }

    elapsedBase.current = 0;
    openedAt.current = document.hidden ? null : Date.now();
    setElapsedMs(0);

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (openedAt.current !== null) {
          elapsedBase.current += Date.now() - openedAt.current;
          openedAt.current = null;
        }
      } else if (openedAt.current === null) {
        openedAt.current = Date.now();
      }
      setElapsedMs(Math.round(elapsedNow()));
    };

    const timer = window.setInterval(() => setElapsedMs(Math.round(elapsedNow())), 250);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (openedAt.current !== null) {
        elapsedBase.current += Date.now() - openedAt.current;
        openedAt.current = null;
      }
    };
    // The question id and its revealed state define one stopwatch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theQ?.id, isRevealed]);

  const answered = order.filter((i) => revealed[questions[i].id]).length;
  const right = order.filter(
    (i) => revealed[questions[i].id] && picked[questions[i].id] === questions[i].answer,
  ).length;

  const flash = (xp: number) => {
    setToast(xp);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1400);
  };

  const selectedChoice = theQ ? session.answers[theQ.id]?.optionId ?? "" : "";
  const selectOption = (lab: string) => {
    if (!theQ || revealed[theQ.id]) return;
    setSession((current) => setPlayerAnswer(current, playerAdapter, {
      kind: "single-choice",
      optionId: lab,
    }));
  };

  // Drafts: resume an unsent answer and the stopwatch. Must stay AFTER the stopwatch effect above.
  useQuestionDraft<string>({
    store: mt203Drafts,
    key: theQ?.id,
    locked: isRevealed,
    answer: selectedChoice,
    getElapsedMs: elapsedNow,
    restore: ({ answer, ms }) => {
      elapsedBase.current = ms;
      setElapsedMs(ms);
      if (answer && theQ?.options.some((option) => option.label === answer)) {
        setSession((current) => setPlayerAnswer(current, playerAdapter, { kind: "single-choice", optionId: answer }));
      }
    },
  });

  const submitAnswer = () => {
    if (!theQ || revealed[theQ.id] || !selectedChoice) return;
    const ms = Math.max(0, Math.round(elapsedNow()));
    const timed = tickPlayer(session, ms);
    const answeredSession = setPlayerAnswer(timed, playerAdapter, {
      kind: "single-choice",
      optionId: selectedChoice,
    });
    const result = submitPlayerAnswer(answeredSession, playerAdapter, {
      submittedAt: Date.now(),
      mode,
    });
    if (!result.submission) return;
    playLearningAnswerFeedback(result.submission.grade.status);
    openedAt.current = null;
    const ok = result.submission.grade.correct;
    setSession(result.session);
    const initialRewardLedgerLength = progress.rewardLedger?.length ?? 0;
    let p = recordAnswer(progress, theQ.id, selectedChoice, ok, mode, ms, theQ.difficulty, false);
    const res = awardAnswer(p, theQ.id, theQ.difficulty, ok, false);
    p = res.progress;
    saveProgress(p, (p.rewardLedger?.length ?? 0) > initialRewardLedgerLength);
    onProgress(p);
    if (res.xp > 0) {
      setGain((g) => g + res.xp);
      flash(res.xp);
    }
    setPicked((m) => ({ ...m, [theQ.id]: selectedChoice }));
    setRevealed((m) => ({ ...m, [theQ.id]: true }));
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => handleQuestionShortcut(event, {
      optionCount: theQ?.options.length ?? 0,
      hasSelection: Boolean(selectedChoice) && !isRevealed,
      onSelectOption: (index) => {
        const option = theQ.options[index];
        if (option) selectOption(option.label);
      },
      onSubmit: submitAnswer,
    });
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [theQ?.id, selectedChoice, isRevealed, session]);

  const advance = () => {
    if (idx < order.length - 1) setSession((current) => navigatePlayer(current, "next"));
    else {
      setDone(true);
      onFinished?.(progress);
    }
  };

  // Right Arrow follows the same advance/finish behaviour as the Next button.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) =>
      handleNextQuestionKey(event, () => { if (!done) advance(); }, () => {
        if (!done && idx > 0) setSession((current) => navigatePlayer(current, "previous"));
      });
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [done, idx, order.length, progress, onFinished]);


  const retryWrong = () => {
    const wrong = order.filter(
      (i) => revealed[questions[i].id] && picked[questions[i].id] !== questions[i].answer,
    );
    if (wrong.length === 0) return;
    setOrder(wrong);
    setSession(createLearningPlayerSession<Question, MetallurgyPlayerAnswer>(
      wrong.map((questionIndex) => questions[questionIndex])
    ));
    setDone(false);
    setPicked((m) => {
      const n = { ...m };
      for (const i of wrong) delete n[questions[i].id];
      return n;
    });
    setRevealed((m) => {
      const n = { ...m };
      for (const i of wrong) delete n[questions[i].id];
      return n;
    });
  };

  const restart = () => {
    setOrder(questions.map((_, i) => i));
    setSession(createLearningPlayerSession<Question, MetallurgyPlayerAnswer>(questions));
    setPicked({});
    setRevealed({});
    setDone(false);
    setGain(0);
  };

  if (questions.length === 0) {
    return (
      <div className="panel prose">
        <p>No questions available for this set yet.</p>
        {onExit && (
          <button className="btn" onClick={onExit}>
            ← Back
          </button>
        )}
      </div>
    );
  }

  // ------------------------------------------------------------- summary
  if (done) {
    const total = order.length;
    const pct = total ? Math.round((right / total) * 100) : 0;
    const wrong = total - right;
    return (
      <div className="panel quiz-summary">
        <div className="eyebrow">Run complete</div>
        <div className="big-score">
          {right}/{total}
        </div>
        <p style={{ color: "var(--dim)" }}>
          {pct}% on this {label.toLowerCase()} set
          {gain > 0 ? ` · +${gain} XP earned` : " · no new XP (already banked)"}
        </p>
        <div className="qnav" style={{ justifyContent: "center" }}>
          {wrong > 0 && (
            <button className="btn btn-gold" onClick={retryWrong}>
              Retry {wrong} missed
            </button>
          )}
          <button className="btn" onClick={restart}>
            Start again
          </button>
          {onExit && (
            <button className="btn" onClick={onExit}>
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  const chosen = picked[theQ.id];
  const currentAttempt = isRevealed
    ? [...progress.attempts].reverse().find((attempt) => attempt.q === theQ.id)
    : undefined;
  const selectMistakeCategory = (category: MistakeCategory) => {
    if (!currentAttempt || currentAttempt.correct) return;
    onProgress(classifyMistake(progress, theQ.id, currentAttempt.ts, category));
  };
  const lastTimedAttempt = isRevealed
    ? [...progress.attempts].reverse().find((attempt) => attempt.q === theQ.id && attempt.ms > 0)
    : undefined;
  const timeLabel = isRevealed
    ? lastTimedAttempt ? fmtElapsed(lastTimedAttempt.ms) : "—"
    : fmtElapsed(elapsedMs);

  return (
      <LearningPlayerShell className="learning-player-frame" paletteClassName="learning-player-palette" contentClassName="learning-player-content" palette={(
        <div role="tablist" aria-label="Question navigator">
                  {order.map((qi, i) => {
                    const qq = questions[qi];
                    const st = revealed[qq.id];
                    const cls = st ? (picked[qq.id] === qq.answer ? "right" : "wrong") : "";
                    return (
                      <button
                        key={qq.id}
                        className={`dot ${cls} ${i === idx ? "cur" : ""}`}
                        title={`Question ${i + 1}`}
                        aria-label={`Question ${i + 1}`}
                        aria-current={i === idx ? "step" : undefined}
                        onClick={() => setSession((current) => selectPlayerQuestion(current, i))}
                      />
                    );
                  })}
                  </div>
      )}>

        <div className="learning-player-meta learning-player-meta--compact">
          <span className="chip">
            {idx + 1} / {order.length} · {answered} answered · {right} correct
          </span>
          <span className="chip" aria-label="Time on question">⏱ {timeLabel}</span>
          {!isRevealed && (
            <button
              className="btn"
              onClick={() => {
                elapsedBase.current = 0;
                openedAt.current = document.hidden ? null : Date.now();
                setElapsedMs(0);
              }}
            >
              Reset timer
            </button>
          )}
          {topicTitles?.[theQ.topicId] && (
            <span className="chip chip-gold">{topicTitles[theQ.topicId]}</span>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "0.4rem" }}>
          <button
            className="btn"
            aria-pressed={progress.bookmarks.includes(theQ.id)}
            onClick={() => onProgress(toggleBookmark(progress, theQ.id))}
          >
            {progress.bookmarks.includes(theQ.id) ? "★ Bookmarked" : "☆ Bookmark"}
          </button>
        </div>
        <QuestionMeta q={theQ} />
        <QuestionBody q={theQ} />
        <OptionList q={theQ} picked={chosen || selectedChoice} onPick={selectOption} locked={isRevealed} />
        {!isRevealed && <button className="btn btn-gold" disabled={!selectedChoice} onClick={submitAnswer}>Submit Answer ↵</button>}
        {isRevealed && <SolutionPanel q={theQ} picked={chosen} />}
        {isRevealed && currentAttempt && !currentAttempt.correct && (
          <div style={{ marginTop: "0.9rem", padding: "0.8rem", border: "1px solid rgba(212,175,55,.22)", borderRadius: "10px" }}>
            <div className="eyebrow" style={{ marginBottom: "0.55rem" }}>What caused this mistake?</div>
            <div className="qnav" style={{ justifyContent: "flex-start", flexWrap: "wrap" }}>
              {MISTAKE_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className="btn"
                  aria-pressed={currentAttempt.mistakeCategory === category.id}
                  onClick={() => selectMistakeCategory(category.id)}
                >
                  {currentAttempt.mistakeCategory === category.id ? "✓ " : ""}{category.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="learning-player-actions">
          <button className="btn" disabled={idx === 0} onClick={() => setSession((current) => navigatePlayer(current, "previous"))}>
            ← Prev
          </button>
          <button className="btn btn-gold" onClick={advance}>
            {idx < order.length - 1 ? "Next →" : "Finish"}
          </button>
        </div>
      {toast !== null && <div className="xp-toast">+{toast} XP</div>}
      </LearningPlayerShell>
  );
}
