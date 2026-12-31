"use client";

import { useEffect, useMemo, useState } from "react";
import { mdInline, mdToHtml } from "../lib/md";

export type CoursePracticeItem = {
  id: string;
  lessonTitle: string;
  prompt: string;
  solution: string;
  options: readonly [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
};

type SavedAnswer = { selectedIndex: number; submitted: boolean };
type SavedAnswers = Record<string, SavedAnswer>;

function readAnswers(raw: string | null): SavedAnswers {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).filter((entry): entry is [string, SavedAnswer] => {
        const item = entry[1];
        return Boolean(item && typeof item === "object" &&
          Number.isInteger((item as SavedAnswer).selectedIndex) &&
          (item as SavedAnswer).selectedIndex >= 0 &&
          (item as SavedAnswer).selectedIndex <= 3 &&
          typeof (item as SavedAnswer).submitted === "boolean");
      }),
    );
  } catch {
    return {};
  }
}

/** Course-scoped MCQ answers are stored locally; older written drafts are left untouched. */
export default function CoursePracticeWorkspace({
  courseCode,
  items,
}: {
  courseCode: string;
  items: readonly CoursePracticeItem[];
}) {
  const storageKey = useMemo(
    () => `mm-${courseCode.toLowerCase()}-mcq-practice-v1`,
    [courseCode],
  );
  const [answers, setAnswers] = useState<SavedAnswers>({});
  const [storageReady, setStorageReady] = useState(false);
  const [loadedStorageKey, setLoadedStorageKey] = useState<string | null>(null);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [index, setIndex] = useState(0);
  const current = items[index];
  const saved = current ? answers[current.id] : undefined;
  const selectedIndex = saved?.selectedIndex ?? null;
  const submitted = saved?.submitted ?? false;

  useEffect(() => {
    setStorageReady(false);
    setLoadedStorageKey(null);
    setIndex(0);
    try {
      setAnswers(readAnswers(window.localStorage.getItem(storageKey)));
      setStorageAvailable(true);
    } catch {
      setAnswers({});
      setStorageAvailable(false);
    } finally {
      setLoadedStorageKey(storageKey);
      setStorageReady(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!storageReady || loadedStorageKey !== storageKey) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(answers));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }, [answers, loadedStorageKey, storageKey, storageReady]);

  const answered = items.filter((item) => answers[item.id]?.submitted);
  const correct = answered.filter((item) => answers[item.id]?.selectedIndex === item.correctIndex).length;

  const selectAnswer = (value: number) => {
    if (!current) return;
    setAnswers((previous) => ({
      ...previous,
      [current.id]: { selectedIndex: value, submitted: false },
    }));
  };

  const submitAnswer = () => {
    if (!current || selectedIndex === null) return;
    setAnswers((previous) => ({
      ...previous,
      [current.id]: { selectedIndex, submitted: true },
    }));
  };

  if (!items.length) {
    return (
      <section className="course-practice-workspace" aria-label={courseCode + " practice"}>
        <p className="semester-empty">Practice questions are not available for this course yet.</p>
      </section>
    );
  }

  return (
    <section className="course-practice-workspace" aria-label={courseCode + " multiple-choice practice"}>
      <header className="course-practice-header">
        <div>
          <span className="semester-eyebrow">{courseCode} · PRACTICE</span>
          <h2>Check your understanding</h2>
          <p>Select one answer and check it. Explanations appear after submission.</p>
        </div>
        <div className="course-practice-count" aria-live="polite">
          Question {index + 1} of {items.length}
          <small>{answered.length} answered · {correct} correct</small>
        </div>
      </header>
      <div className="course-practice-context">{current.lessonTitle}</div>
      <article className="course-practice-question">
        <div className="course-practice-prompt" dangerouslySetInnerHTML={{ __html: mdToHtml(current.prompt) }} />
        <fieldset className="course-mcq-options" aria-label={courseCode + " question " + (index + 1) + " answer choices"}>
          <legend>Select one answer</legend>
          {current.options.map((option, optionIndex) => {
            const isSelected = selectedIndex === optionIndex;
            const isCorrect = current.correctIndex === optionIndex;
            const stateClass = submitted && isCorrect
              ? " is-correct"
              : submitted && isSelected
                ? " is-incorrect"
                : "";
            return (
              <label
                className={"course-mcq-option" + (isSelected ? " is-selected" : "") + stateClass}
                key={optionIndex}
              >
                <input
                  type="radio"
                  name={current.id}
                  value={optionIndex}
                  checked={isSelected}
                  onChange={() => selectAnswer(optionIndex)}
                />
                <span className="course-mcq-letter">{String.fromCharCode(65 + optionIndex)}.</span>
                <span dangerouslySetInnerHTML={{ __html: mdToHtml(option) }} />
              </label>
            );
          })}
        </fieldset>
        <div className="course-practice-actions">
          <button type="button" className="btn" disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))}>Previous</button>
          <button type="button" className="btn btn-gold" disabled={selectedIndex === null} onClick={submitAnswer}>
            {submitted ? "Check again" : "Check answer"}
          </button>
          <button type="button" className="btn" disabled={index === items.length - 1} onClick={() => setIndex((value) => Math.min(items.length - 1, value + 1))}>Next question →</button>
        </div>
        {submitted ? (
          <section className={"course-mcq-feedback " + (selectedIndex === current.correctIndex ? "is-correct" : "is-incorrect")} aria-live="polite">
            <h3>{selectedIndex === current.correctIndex ? "Correct" : "Not quite"}</h3>
            {selectedIndex !== current.correctIndex ? (
              <p><strong>Correct answer:</strong> <span dangerouslySetInnerHTML={{ __html: mdInline(current.options[current.correctIndex]) }} /></p>
            ) : null}
            <h4>Explanation</h4>
            <div dangerouslySetInnerHTML={{ __html: mdToHtml(current.solution) }} />
          </section>
        ) : null}
        <p className="course-practice-storage" role="status">
          {storageAvailable ? "Your selections and results are saved locally in this browser." : "Browser storage is unavailable; your results will not persist after leaving this page."}
        </p>
      </article>
    </section>
  );
}
