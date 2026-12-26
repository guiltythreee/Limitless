"use client";

import { useEffect, useMemo, useState } from "react";
import { mdToHtml } from "../lib/md";

export type CoursePracticeItem = {
  id: string;
  lessonTitle: string;
  prompt: string;
  solution: string;
};

type SavedDrafts = Record<string, string>;

function readDrafts(raw: string | null): SavedDrafts {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter((entry): entry is [string, string] => typeof entry[1] === "string"),
    );
  } catch {
    return {};
  }
}

/** Course code scopes browser-only drafts; no other course state is read or changed. */
export default function CoursePracticeWorkspace({
  courseCode,
  items,
}: {
  courseCode: string;
  items: readonly CoursePracticeItem[];
}) {
  const storageKey = useMemo(
    () => `mm-${courseCode.toLowerCase()}-practice-v1`,
    [courseCode],
  );
  const [drafts, setDrafts] = useState<SavedDrafts>({});
  const [storageReady, setStorageReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [index, setIndex] = useState(0);
  const [solutionVisible, setSolutionVisible] = useState(false);
  const current = items[index];

  useEffect(() => {
    setStorageReady(false);
    try {
      setDrafts(readDrafts(window.localStorage.getItem(storageKey)));
      setStorageAvailable(true);
    } catch {
      setDrafts({});
      setStorageAvailable(false);
    } finally {
      setStorageReady(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(drafts));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }, [drafts, storageKey, storageReady]);

  useEffect(() => {
    setSolutionVisible(false);
  }, [index]);

  const answer = current ? drafts[current.id] ?? "" : "";
  const updateAnswer = (value: string) => {
    if (!current) return;
    setDrafts((previous) => ({ ...previous, [current.id]: value }));
  };

  if (!items.length) {
    return (
      <section className="course-practice-workspace" aria-label={courseCode + " practice"}>
        <p className="semester-empty">Practice questions are not available for this course yet.</p>
      </section>
    );
  }

  return (
    <section className="course-practice-workspace" aria-label={courseCode + " practice workspace"}>
      <header className="course-practice-header">
        <div>
          <span className="semester-eyebrow">{courseCode} · PRACTICE</span>
          <h2>Work through the questions</h2>
          <p>Answer one question at a time. Your written work is saved in this browser. Reveal the model solution when you are ready.</p>
        </div>
        <span className="course-practice-count">Question {index + 1} of {items.length}</span>
      </header>
      <div className="course-practice-context">{current.lessonTitle}</div>
      <article className="course-practice-question">
        <div className="course-practice-prompt" dangerouslySetInnerHTML={{ __html: mdToHtml(current.prompt) }} />
        <label htmlFor={courseCode.toLowerCase() + "-practice-answer"}>Your working</label>
        <textarea
          id={courseCode.toLowerCase() + "-practice-answer"}
          value={answer}
          onChange={(event) => updateAnswer(event.target.value)}
          placeholder="Write your reasoning and calculations here…"
          rows={7}
          spellCheck
        />
        <div className="course-practice-actions">
          <button type="button" className="btn" disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))}>Previous</button>
          <button type="button" className="btn" aria-expanded={solutionVisible} onClick={() => setSolutionVisible((value) => !value)}>
            {solutionVisible ? "Hide model solution" : "Reveal model solution"}
          </button>
          <button type="button" className="btn btn-gold" disabled={index === items.length - 1} onClick={() => setIndex((value) => Math.min(items.length - 1, value + 1))}>Next question →</button>
        </div>
        {solutionVisible ? (
          <section className="course-practice-solution" aria-label="Model solution">
            <h3>Model solution</h3>
            <div dangerouslySetInnerHTML={{ __html: mdToHtml(current.solution) }} />
          </section>
        ) : null}
        <p className="course-practice-storage" role="status">
          {storageAvailable ? "Drafts are stored locally in this browser for this course." : "Browser storage is unavailable; keep a separate copy of your working."}
        </p>
      </article>
    </section>
  );
}
