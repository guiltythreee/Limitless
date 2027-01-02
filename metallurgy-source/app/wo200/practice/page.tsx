"use client";

import styles from "./practice.module.css";
import pageStyles from "../wo200.module.css";
import SiteHeader, { METALLURGY_COURSE_LINKS } from "../../platform/SiteHeader";
import { loadTheme, saveTheme } from "../../lib/progress";
import { useRetryableTextFiles } from "../../platform/useRetryableTextFiles";
import MarkdownMath from "./MarkdownMath";
import { WO200_ANSWER_KEY, WO200_PAPERS, solutionFor, splitQuestions } from "../papers";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const STORAGE_KEY = "mm-wo200-practice-v1";

type Question = { id: string; text: string };
type SavedAnswers = Record<string, string>;

/** Read the saved record defensively: only well-formed "<paper>:<question>" string entries are kept. */
function readSaved(raw: string | null): SavedAnswers {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const clean: SavedAnswers = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (WO200_ANSWER_KEY.test(key) && typeof value === "string") clean[key] = value;
    }
    return clean;
  } catch {
    return {};
  }
}

export default function Wo200Practice() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => setTheme(loadTheme()), []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };
  const [paperId, setPaperId] = useState(WO200_PAPERS[0].id);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [solutionText, setSolutionText] = useState("");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<SavedAnswers>({});
  const [revealed, setRevealed] = useState(false);
  const [paperParseError, setPaperParseError] = useState("");

  const paper = WO200_PAPERS.find((item) => item.id === paperId) ?? WO200_PAPERS[0];
  const paperSources = useRetryableTextFiles(
    [
      `${basePath}/data/wo200/${paper.questions}`,
      `${basePath}/data/wo200/${paper.solutions}`,
    ],
    ["question paper", "model solutions"],
  );
  const loading = paperSources.loading;
  const error = paperSources.error || paperParseError;
  const current = questions[index];
  const answerKey = current ? `${paperId}:${current.id}` : "";
  const currentSolution = useMemo(
    () => current ? solutionFor(solutionText, current.id) : "",
    [current, solutionText],
  );

  useEffect(() => {
    try {
      setAnswers(readSaved(window.localStorage.getItem(STORAGE_KEY)));
    } catch {
      // Storage may be unavailable; the workspace still works without saving.
    }
  }, []);

  useEffect(() => {
    setQuestions([]);
    setIndex(0);
    setRevealed(false);
    setPaperParseError("");
    if (paperSources.loading || paperSources.error) return;
    const [questionSource, nextSolutionSource] = paperSources.texts;
    if (typeof questionSource !== "string" || typeof nextSolutionSource !== "string") return;
    const parsed = splitQuestions(questionSource);
    if (!parsed.length) {
      setPaperParseError("No question headings were found in this paper.");
      return;
    }
    setQuestions(parsed);
    setSolutionText(nextSolutionSource);
  }, [paperId, paperSources.loading, paperSources.error, paperSources.texts[0], paperSources.texts[1]]);

  const saveAnswer = useCallback((value: string) => {
    setAnswers((previous) => {
      const next = { ...previous, [answerKey]: value };
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* storage may be unavailable */ }
      return next;
    });
  }, [answerKey]);

  const completed = questions.filter((q) => (answers[`${paperId}:${q.id}`] ?? "").trim().length > 0).length;
  const go = (n: number) => { setIndex(n); setRevealed(false); };

  return (
    <>
      <SiteHeader root="../../" theme={theme} onToggleTheme={toggleTheme} local={METALLURGY_COURSE_LINKS("wo200")} />
      <main className={`${pageStyles.page} ${styles.root} wo200-page`}>
        <div className="wo200-practice-head">
          <div className="eyebrow">WO200 · Practice workspace</div>
          <h1>Work through the papers</h1>
          <p>Answer one question at a time. Your written work is saved in this browser under a separate WO200 practice key. Reveal the matching model solution only when you are ready.</p>
          {(["past", "practice"] as const).map((group) => (
            <div key={group}>
              <div className="wo200-group-label">{group === "past" ? "Past papers" : "Practice papers"}</div>
              <div className="wo200-paper-select">
                {WO200_PAPERS.filter((item) => item.group === group).map((item) => (
                  <button key={item.id} className={paperId === item.id ? "btn btn-gold" : "btn"} onClick={() => setPaperId(item.id)}>{item.short}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {loading ? <section className="panel wo200-practice-panel">Loading the selected paper…</section> : null}
        {error ? <section className="panel wo200-practice-panel" role="alert"><p>{error}</p>{paperSources.error ? <button className="btn" type="button" onClick={paperSources.retry}>Retry paper sources</button> : null}</section> : null}

        {!loading && !error && current ? (
          <>
            <div className="wo200-practice-status">
              <span>{paper.title} · {paper.duration} · {paper.marks} marks</span>
              <span>{completed} / {questions.length} questions attempted</span>
            </div>
            <div className="wo200-progress-track"><span style={{ width: `${questions.length ? completed / questions.length * 100 : 0}%` }} /></div>
            <section className="panel wo200-practice-panel">
              <div className="wo200-question-head">
                <span className="chip chip-gold">Question {index + 1} of {questions.length}</span>
                <span className="wo200-question-id">{current.id}</span>
              </div>
              <MarkdownMath source={current.text} className="wo200-question-text" />
              <label className="wo200-answer-label" htmlFor="wo200-answer">Your working / answer</label>
              <textarea id="wo200-answer" className="wo200-answer" value={answers[answerKey] ?? ""} onChange={(event) => saveAnswer(event.target.value)} placeholder="Write your assumptions, calculations and final answer here…" rows={9} />
              <div className="wo200-practice-actions">
                <button className="btn" disabled={index === 0} onClick={() => go(index - 1)}>Previous</button>
                <button className="btn btn-gold" onClick={() => setRevealed((value) => !value)}>{revealed ? "Hide model solution" : "Reveal model solution"}</button>
                <button className="btn" disabled={index >= questions.length - 1} onClick={() => go(index + 1)}>Next question</button>
              </div>
              {revealed ? (
                <div className="wo200-solution">
                  <h2>Model solution · {current.id}</h2>
                  {currentSolution ? <MarkdownMath source={currentSolution} className="wo200-solution-content" /> : <p>The solution file does not use a separate heading for this item. Open the complete companion solution to locate it.</p>}
                  <a className="btn" href={`${basePath}/data/wo200/${paper.solutions}`} target="_blank" rel="noreferrer">Open complete solutions</a>
                </div>
              ) : null}
            </section>
            <div className="wo200-question-jump" aria-label="Jump to question">
              {questions.map((q, i) => <button key={q.id} className={i === index ? "active" : (answers[`${paperId}:${q.id}`] ?? "").trim() ? "answered" : ""} onClick={() => go(i)} aria-label={`Go to question ${q.id}`}>{q.id}</button>)}
            </div>
            <p className="wo200-note">Progress is stored locally in this browser only. It is separate from MT200, MT201, MT202 and MT203 progress. Where a figure in a past paper was hard to read, the question text says how it was interpreted; check it against your own copy.</p>
          </>
        ) : null}
      </main>
    </>
  );
}
