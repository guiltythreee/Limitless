"use client";

import LessonSearch from "../../components/LessonSearch";
import SiteHeader, { METALLURGY_COURSE_LINKS } from "../../platform/SiteHeader";
import { loadTheme, saveTheme } from "../../lib/progress";
import { useEffect, useMemo, useState } from "react";
import MarkdownMath from "../MarkdownMath";
import styles from "../wo200.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const DATA_URL = basePath + "/data/wo200/lessons-and-question-bank.md";
const STORAGE_KEY = "mm-wo200-learn-v1";

type BankOption = { label: string; text: string };
type BankQuestion = { id: string; title: string; prompt: string; options: BankOption[]; answer: string; explanation: string };
type BankModule = { id: string; title: string; lesson: string; questions: BankQuestion[] };
type SavedAnswer = { p: string; c: boolean };
type SavedState = Record<string, SavedAnswer>;

function readSaved(raw: string | null): SavedState {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result: SavedState = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!/^t[1-7]-\d{2}$/.test(key) || !value || typeof value !== "object" || Array.isArray(value)) continue;
      const entry = value as { p?: unknown; c?: unknown };
      if (typeof entry.p === "string" && /^[a-d]$/.test(entry.p) && typeof entry.c === "boolean") {
        result[key] = { p: entry.p, c: entry.c };
      }
    }
    return result;
  } catch {
    return {};
  }
}

function parseBank(source: string): BankModule[] {
  const headings = [...source.matchAll(/^# Module (\d+)\. ([^\n]+)$/gm)];
  return headings.map((heading, index) => {
    const number = Number(heading[1]);
    const title = heading[2].trim();
    const start = (heading.index ?? 0) + heading[0].length;
    const end = headings[index + 1]?.index ?? source.length;
    const section = source.slice(start, end).trim();
    const questionMarker = section.search(/^## Questions \(\d+\)/m);
    const lesson = (questionMarker < 0 ? section : section.slice(0, questionMarker)).trim();
    const questionText = questionMarker < 0 ? "" : section.slice(questionMarker);
    const questionHeads = [...questionText.matchAll(/^### Q\d+ \((t[1-7]-\d{2})\) · ([^\n]+)$/gm)];
    const questions = questionHeads.map((qHead, qIndex) => {
      const qStart = (qHead.index ?? 0) + qHead[0].length;
      const qEnd = questionHeads[qIndex + 1]?.index ?? questionText.length;
      const lines = questionText.slice(qStart, qEnd).trim().split("\n");
      const optionStart = lines.findIndex((line) => /^- \([a-d]\)\s+/i.test(line));
      const whyStart = lines.findIndex((line) => line.startsWith("**Why:**"));
      const optionEnd = whyStart >= 0 ? whyStart : lines.length;
      const promptEnd = optionStart >= 0 ? optionStart : optionEnd;
      const prompt = lines.slice(0, promptEnd).join("\n").trim();
      const optionLines = lines.slice(optionStart >= 0 ? optionStart : optionEnd, optionEnd);
      const options = optionLines.map((line) => {
        const match = line.match(/^- \(([a-d])\)\s+(.*)$/i);
        return match ? {
          label: match[1].toLowerCase(),
          text: match[2].replace(/\s*←\s*\*\*correct\*\*\s*$/, "").trim(),
        } : null;
      }).filter((item): item is BankOption => item !== null);
      const correctLine = optionLines.find((line) => line.includes("← **correct**"));
      const answer = correctLine?.match(/^- \(([a-d])\)/i)?.[1]?.toLowerCase() ?? "";
      const explanation = whyStart >= 0 ? lines.slice(whyStart).join("\n").trim() : "";
      return { id: qHead[1], title: qHead[2].trim(), prompt, options, answer, explanation };
    });
    return { id: "m" + number, title, lesson, questions };
  });
}

export default function WO200Learn() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mode, setMode] = useState<"lesson" | "practice">("lesson");
  const [moduleId, setModuleId] = useState("m1");
  const [modules, setModules] = useState<BankModule[]>([]);
  const [saved, setSaved] = useState<SavedState>({});
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setTheme(loadTheme());
    try { setSaved(readSaved(window.localStorage.getItem(STORAGE_KEY))); } catch { setSaved({}); }
    const params = new URLSearchParams(window.location.search);
    const requestedModule = params.get("m");
    if (requestedModule && /^m[1-7]$/.test(requestedModule)) setModuleId(requestedModule);
    if (params.get("mode") === "practice") setMode("practice");
    let cancelled = false;
    fetch(DATA_URL)
      .then((response) => {
        if (!response.ok) throw new Error("The WO200 lesson and question-bank file is unavailable.");
        return response.text();
      })
      .then((source) => {
        const parsed = parseBank(source);
        const count = parsed.reduce((sum, item) => sum + item.questions.length, 0);
        if (parsed.length !== 7 || count !== 126 || parsed.some((item) =>
          item.questions.some((q) => q.options.length !== 4 || !q.answer || !q.explanation)
        )) throw new Error("The WO200 content did not pass its structure check.");
        if (!cancelled) { setModules(parsed); setLoading(false); }
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          setError(reason instanceof Error ? reason.message : "Unable to load the course content.");
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const current = modules.find((item) => item.id === moduleId) ?? modules[0];
  const question = current?.questions[index];
  const currentAnswer = question ? saved[question.id] : undefined;
  const moduleStats = useMemo(() => modules.map((item) => {
    const done = item.questions.filter((q) => !!saved[q.id]).length;
    const correct = item.questions.filter((q) => saved[q.id]?.c).length;
    return { id: item.id, title: item.title, total: item.questions.length, done, correct };
  }), [modules, saved]);

  const pick = (label: string) => {
    if (!question || currentAnswer) return;
    const next = { ...saved, [question.id]: { p: label, c: label === question.answer } };
    setSaved(next);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Browser storage may be unavailable. */ }
  };

  const resetModule = () => {
    if (!current) return;
    const next = { ...saved };
    current.questions.forEach((item) => { delete next[item.id]; });
    setSaved(next);
    setIndex(0);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Browser storage may be unavailable. */ }
  };

  const selectModule = (id: string) => { setModuleId(id); setIndex(0); };

  return (
    <>
      <SiteHeader root="../../" theme={theme} onToggleTheme={toggleTheme} local={METALLURGY_COURSE_LINKS("wo200")} />
      <main className={styles.page}>
        <div className={styles.pageTop}>
          <div>
            <div className={styles.eyebrow}>WO200 · Mechanics of Materials</div>
            <h1>Lessons and practice</h1>
            <p>Study the concepts and formula cards, then work through the module questions. Correct answers include explanations for each alternative.</p>
          </div>
          <div className={styles.actions}>
            <button className={mode === "lesson" ? "btn btn-gold" : "btn"} onClick={() => setMode("lesson")}>Lessons</button>
            <button className={mode === "practice" ? "btn btn-gold" : "btn"} onClick={() => setMode("practice")}>Practice</button>
          </div>
        </div>

        {loading ? <section className={styles.panel}>Loading WO200 content…</section> : null}
        {error ? <section className={styles.panel} role="alert">{error}</section> : null}

        {!loading && !error && current ? (
          <div className={styles.workspace}>
            <aside className={styles.moduleNav} aria-label="WO200 modules">
              <LessonSearch courseCode="WO200" />
              <div className={styles.moduleNavTitle}>MODULES</div>
              {moduleStats.map((item, i) => (
                <button key={item.id} className={[styles.moduleButton, item.id === moduleId ? styles.active : ""].join(" ")} onClick={() => selectModule(item.id)} aria-pressed={item.id === moduleId}>
                  <span className={styles.moduleNumber}>0{i + 1}</span>
                  <span className={styles.moduleButtonCopy}>
                    <strong>{item.title}</strong>
                    <small>{item.done}/{item.total} attempted · {item.correct} correct</small>
                  </span>
                </button>
              ))}
            </aside>

            <section className={styles.contentPanel}>
              <div className={styles.contentHeading}>
                <div><div className={styles.eyebrow}>{current.title}</div><h2>{mode === "lesson" ? "Study the concepts" : "Module practice"}</h2></div>
              </div>
              {mode === "lesson" ? (
                <>
                  <MarkdownMath source={current.lesson} className={styles.markdown} />
                  <div className={styles.actions}><button className="btn btn-gold" onClick={() => setMode("practice")}>Practise this module</button></div>
                </>
              ) : question ? (
                <div className={styles.question}>
                  <div className={styles.questionMeta}>
                    <span>Question {index + 1} of {current.questions.length}</span>
                    <span>{question.title}</span>
                  </div>
                  <MarkdownMath source={question.prompt} className={styles.markdown} />
                  <div className={styles.optionList}>
                    {question.options.map((option) => {
                      const stateClass = currentAnswer
                        ? option.label === question.answer ? styles.optionCorrect : currentAnswer.p === option.label ? styles.optionWrong : ""
                        : "";
                      return (
                        <button key={option.label} disabled={!!currentAnswer} className={[styles.option, stateClass].join(" ")} onClick={() => pick(option.label)}>
                          <span className={styles.optionLabel}>{option.label.toUpperCase()}</span>
                          <span><MarkdownMath source={option.text} /></span>
                        </button>
                      );
                    })}
                  </div>
                  {currentAnswer ? (
                    <div className={currentAnswer.c ? styles.feedbackCorrect : styles.feedbackWrong}>
                      <strong>{currentAnswer.c ? "Correct" : "Not quite"}</strong>
                      <MarkdownMath source={question.explanation} className={styles.markdown} />
                    </div>
                  ) : null}
                  <div className={styles.actions}>
                    <button className="btn" disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))}>Previous</button>
                    <button className="btn btn-gold" disabled={index >= current.questions.length - 1} onClick={() => setIndex((value) => Math.min(current.questions.length - 1, value + 1))}>Next question</button>
                    <button className="btn" onClick={resetModule}>Reset module</button>
                  </div>
                  <div className={styles.questionJump} aria-label="Jump to question">
                    {current.questions.map((item, i) => (
                      <button key={item.id} className={i === index ? styles.questionActive : saved[item.id] ? (saved[item.id].c ? styles.questionCorrect : styles.questionIncorrect) : ""} onClick={() => setIndex(i)} aria-label={"Go to question " + (i + 1)}>{i + 1}</button>
                    ))}
                  </div>
                </div>
              ) : <p>No questions are available in this module.</p>}
            </section>
          </div>
        ) : null}
      </main>
    </>
  );
}
