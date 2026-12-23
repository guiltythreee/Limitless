"use client";

// Timed written-paper simulator for courses with written (not multiple-choice) answers.
//   setup   -> choose a paper and the time allowed (defaults to the paper's own duration)
//   running -> the whole paper, no feedback, countdown; working may be typed or done on paper
//   review  -> model solutions revealed, the learner marks each question themselves
//   saved   -> result recorded by the course (onSave)
// The course supplies the questions and decides how a result is stored; nothing here touches storage.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SELF_GRADES, SELF_GRADE_POINTS, type SelfGrade } from "../platform/self-grade";

export type ExamQuestion = { key: string; label: string; body: ReactNode; solution: ReactNode };
export type ExamPaperOption = { id: string; title: string; minutes: number };
export type ExamHistoryItem = { ts: number; scope: string; total: number; score: number };

export type WrittenExamResult = {
  scope: string;
  ts: number;
  total: number;
  /** Correct = 1, partly right = 0.5. */
  score: number;
  correct: number;
  partial: number;
  /** Questions the learner marked (the only ones recorded in history). */
  answered: number;
  ms: number;
  limitMs: number;
  items: { key: string; grade: SelfGrade | null; working: string }[];
};

const clock = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`;
};
const pct = (score: number, total: number) => (total ? Math.round((score / total) * 100) : 0);
const fmtScore = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

export default function WrittenExam({
  papers,
  loadQuestions,
  history = [],
  onSave,
  tickMs = 1000,
  title = "Exam simulator",
}: {
  papers: readonly ExamPaperOption[];
  loadQuestions: (paperId: string) => Promise<ExamQuestion[]>;
  history?: readonly ExamHistoryItem[];
  onSave: (result: WrittenExamResult) => void;
  /** Countdown tick; only tests change this. */
  tickMs?: number;
  title?: string;
}) {
  const [phase, setPhase] = useState<"setup" | "running" | "review" | "saved">("setup");
  const [paperId, setPaperId] = useState(papers[0]?.id ?? "");
  const [minutes, setMinutes] = useState(papers[0]?.minutes ?? 180);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [working, setWorking] = useState<Record<string, string>>({});
  const [grades, setGrades] = useState<Record<string, SelfGrade>>({});
  const [left, setLeft] = useState(0);
  const [result, setResult] = useState<WrittenExamResult | null>(null);

  const deadline = useRef(0);
  const startedAt = useRef(0);
  const limitMs = useRef(0);
  const endedAt = useRef(0);

  const finish = () => {
    endedAt.current = Date.now();
    setPhase("review");
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // Countdown from a fixed deadline, so a throttled background tab cannot drift.
  useEffect(() => {
    if (phase !== "running") return;
    const id = setInterval(() => {
      const remaining = Math.ceil((deadline.current - Date.now()) / 1000);
      setLeft(Math.max(0, remaining));
      if (remaining <= 0) finishRef.current();
    }, tickMs);
    return () => clearInterval(id);
  }, [phase, tickMs]);

  const choosePaper = (id: string) => {
    setPaperId(id);
    const paper = papers.find((p) => p.id === id);
    if (paper) setMinutes(paper.minutes);
  };

  const start = async () => {
    setLoading(true);
    setError("");
    try {
      const loaded = await loadQuestions(paperId);
      if (!loaded.length) throw new Error("This paper has no questions yet.");
      const mins = Math.min(600, Math.max(1, Math.round(minutes) || 1));
      limitMs.current = mins * 60_000;
      startedAt.current = Date.now();
      deadline.current = startedAt.current + limitMs.current;
      setQuestions(loaded);
      setWorking({});
      setGrades({});
      setResult(null);
      setIndex(0);
      setLeft(mins * 60);
      setPhase("running");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not start the exam.");
    } finally {
      setLoading(false);
    }
  };

  const points = questions.reduce((sum, q) => sum + (grades[q.key] ? SELF_GRADE_POINTS[grades[q.key]] : 0), 0);
  const markedCount = questions.filter((q) => grades[q.key]).length;

  const save = () => {
    const items = questions.map((q) => ({ key: q.key, grade: grades[q.key] ?? null, working: working[q.key] ?? "" }));
    const next: WrittenExamResult = {
      scope: paperId,
      ts: endedAt.current || Date.now(),
      total: questions.length,
      score: points,
      correct: items.filter((i) => i.grade === "correct").length,
      partial: items.filter((i) => i.grade === "partial").length,
      answered: markedCount,
      ms: Math.min(Math.max(0, endedAt.current - startedAt.current), limitMs.current),
      limitMs: limitMs.current,
      items,
    };
    onSave(next);
    setResult(next);
    setPhase("saved");
  };

  const best = history.reduce<ExamHistoryItem | null>(
    (b, h) => (!b || pct(h.score, h.total) >= pct(b.score, b.total) ? h : b), null);

  return (
    <section className="study-utility-panel" aria-label={title}>
      <div className="study-utility-panel__header">
        <div className="study-utility-panel__heading">
          <h2 className="study-utility-panel__title">{title}</h2>
          <div className="sub study-utility-panel__description">
            {phase === "setup" && "A full timed paper. No feedback until you finish; then mark yourself against the model solutions."}
            {phase === "running" && `Paper ${paperId} · ${questions.length} questions · time left ${clock(left)}`}
            {phase === "review" && "Time is up. Compare your working with each model solution and mark it."}
            {phase === "saved" && "Result saved."}
          </div>
        </div>
      </div>

      <div className="study-utility-panel__content">
        {phase === "setup" && (
          <div>
            <div className="study-utility-toolbar">
              <label>
                Paper{" "}
                <select className="field study-utility-control" value={paperId} onChange={(e) => choosePaper(e.target.value)} aria-label="Exam paper">
                  {papers.map((p) => <option key={p.id} value={p.id}>Paper {p.id} · {p.title}</option>)}
                </select>
              </label>
              <label>
                Minutes{" "}
                <input className="field study-utility-control" type="number" min={1} max={600} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} aria-label="Minutes allowed" />
              </label>
              <button className="btn btn-gold" onClick={start} disabled={loading}>{loading ? "Loading…" : "Start exam"}</button>
            </div>
            {error && <p role="alert" className="sub">{error}</p>}
            {history.length === 0 ? (
              <div className="study-utility-empty"><p>No exams taken yet.</p></div>
            ) : (
              <>
                {best && <p className="sub">Best so far: {fmtScore(best.score)}/{best.total} ({pct(best.score, best.total)}%) on Paper {best.scope}</p>}
                <div className="study-utility-list">
                  {[...history].reverse().slice(0, 5).map((h) => (
                    <div className="study-utility-row study-utility-row--item" key={h.ts}>
                      <div className="study-utility-row__copy">
                        <div className="study-utility-row__title">Paper {h.scope} · {fmtScore(h.score)}/{h.total} ({pct(h.score, h.total)}%)</div>
                        <div className="study-utility-row__meta">{new Date(h.ts).toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {phase === "running" && questions[index] && (
          <div>
            <div className="study-utility-toolbar" role="group" aria-label="Questions">
              {questions.map((q, i) => (
                <button key={q.key} className={i === index ? "btn btn-gold" : "btn"} aria-current={i === index ? "step" : undefined} onClick={() => setIndex(i)}>
                  {q.label}{working[q.key]?.trim() ? " ✓" : ""}
                </button>
              ))}
            </div>
            <div className="panel">{questions[index].body}</div>
            <textarea
              className="field"
              style={{ width: "100%", minHeight: "10rem", marginTop: "1rem" }}
              aria-label={`Your working for ${questions[index].label}`}
              placeholder="Type your working here, or work on paper and mark yourself at the end."
              value={working[questions[index].key] ?? ""}
              onChange={(e) => setWorking((w) => ({ ...w, [questions[index].key]: e.target.value }))}
            />
            <div className="mt200-practice-actions">
              <button className="btn" disabled={index === 0} onClick={() => setIndex(index - 1)}>← Previous</button>
              <button className="btn" disabled={index === questions.length - 1} onClick={() => setIndex(index + 1)}>Next →</button>
              <button className="btn btn-gold" onClick={finish}>Finish exam</button>
            </div>
          </div>
        )}

        {phase === "review" && (
          <div>
            <p className="sub">Marked {markedCount} of {questions.length} · score {fmtScore(points)}/{questions.length} ({pct(points, questions.length)}%). Unmarked questions count as zero and are not added to your history.</p>
            <div className="study-utility-list">
              {questions.map((q) => (
                <div className="panel" key={q.key}>
                  <div className="study-utility-row__title">{q.label}</div>
                  {q.body}
                  {working[q.key]?.trim() && (<><div className="eyebrow">Your working</div><pre style={{ whiteSpace: "pre-wrap" }}>{working[q.key]}</pre></>)}
                  <details><summary>Model solution</summary>{q.solution}</details>
                  <div className="mt200-selfgrade" role="group" aria-label={`Mark ${q.label}`}>
                    {SELF_GRADES.map((g) => (
                      <button key={g.id} className={grades[q.key] === g.id ? "btn btn-gold" : "btn"} aria-pressed={grades[q.key] === g.id}
                        onClick={() => setGrades((m) => (m[q.key] === g.id ? Object.fromEntries(Object.entries(m).filter(([k]) => k !== q.key)) : { ...m, [q.key]: g.id }))}>
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt200-practice-actions">
              <button className="btn btn-gold" onClick={save}>Save result</button>
            </div>
          </div>
        )}

        {phase === "saved" && result && (
          <div>
            <p>
              Paper {result.scope}: <strong>{fmtScore(result.score)}/{result.total}</strong> ({pct(result.score, result.total)}%) · {result.correct} right, {result.partial} partly right · {clock(result.ms / 1000)} of {clock(result.limitMs / 1000)} used.
            </p>
            <div className="mt200-practice-actions">
              <button className="btn btn-gold" onClick={() => setPhase("setup")}>Back to exam setup</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
