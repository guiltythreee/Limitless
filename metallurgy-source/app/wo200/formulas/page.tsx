"use client";

import SiteHeader, { METALLURGY_COURSE_LINKS } from "../../platform/SiteHeader";
import { loadTheme, saveTheme } from "../../lib/progress";
import Link from "next/link";
import { useEffect, useState } from "react";
import MarkdownMath from "../MarkdownMath";
import styles from "../wo200.module.css";

const DATA_URL = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/data/wo200/lessons-and-question-bank.md";

function extractFormulaSections(source: string) {
  const headings = [...source.matchAll(/^# Module (\d+)\. ([^\n]+)$/gm)];
  return headings.map((heading, index) => {
    const start = (heading.index ?? 0) + heading[0].length;
    const end = headings[index + 1]?.index ?? source.length;
    const section = source.slice(start, end);
    const marker = section.search(/^## Formula cards\s*$/m);
    if (marker < 0) return null;
    const bodyStart = section.indexOf("\\n", marker) + 1;
    const remainder = section.slice(bodyStart);
    const nextHeading = remainder.search(/^## /m);
    const content = remainder.slice(0, nextHeading < 0 ? remainder.length : nextHeading).trim();
    return content ? { id: heading[1], title: heading[2].trim(), content } : null;
  }).filter((item): item is { id: string; title: string; content: string } => !!item && !!item.content);
}

export default function WO200Formulas() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [sections, setSections] = useState<{ id: string; title: string; content: string }[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setTheme(loadTheme());
    let cancelled = false;
    fetch(DATA_URL)
      .then((response) => { if (!response.ok) throw new Error("Formula content is unavailable."); return response.text(); })
      .then((source) => {
        if (!cancelled) {
          const result = extractFormulaSections(source);
          if (result.length !== 7) throw new Error("The formula reference is incomplete.");
          setSections(result);
        }
      })
      .catch((reason: unknown) => { if (!cancelled) setError(reason instanceof Error ? reason.message : "Unable to load formulas."); });
    return () => { cancelled = true; };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <>
      <SiteHeader root="../../" theme={theme} onToggleTheme={toggleTheme} local={METALLURGY_COURSE_LINKS("wo200")} />
      <main className={styles.page}>
        <div className={styles.pageTop}>
          <div><div className={styles.eyebrow}>WO200 · Reference</div><h1>Formula sheet</h1><p>Module-wise equations and quick checks collected from the course lessons.</p></div>
          <Link className="btn" href="/wo200/learn">Back to lessons</Link>
        </div>
        {error ? <section className={styles.panel} role="alert">{error}</section> : null}
        {!error && !sections.length ? <section className={styles.panel}>Loading formula reference…</section> : null}
        {sections.map((section) => (
          <section className={styles.contentPanel + " " + styles.formulaSection} key={section.id}>
            <h2>{section.title}</h2>
            <MarkdownMath source={section.content} className={styles.markdown} />
          </section>
        ))}
      </main>
    </>
  );
}
