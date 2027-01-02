"use client";

import Tex from "../lib/tex";
import { mdInline, mdToHtml } from "../lib/md";
import type { Example, Formula, Lesson } from "./types";

/**
 * One lesson reader for every course: aim, theory sections, formula cards, worked examples, and the
 * "memorise" list. Empty parts are simply not shown, so a lesson with only examples (or only
 * formulas) renders cleanly. Markup and classes are the ones MT202/MT203 already used.
 */
export default function LessonView({ lesson }: { lesson: Lesson }) {
  return (
    <article className="panel prose">
      {lesson.aim ? <p className="aim">{lesson.aim}</p> : null}
      {lesson.sections.map((s) => (
        <section key={s.heading}>
          <h3>{s.heading}</h3>
          <div dangerouslySetInnerHTML={{ __html: mdToHtml(s.body) }} />
        </section>
      ))}

      {lesson.formulas.length > 0 && (
        <>
          <h3>Formula cards</h3>
          <FormulaCards formulas={lesson.formulas} />
        </>
      )}

      {lesson.examples.length > 0 && (
        <>
          <h3>Worked examples</h3>
          <ExampleCards examples={lesson.examples} />
        </>
      )}

      {lesson.exercises && lesson.exercises.length > 0 && (
        <section className="lesson-practice" aria-label="Solved practice">
          <h3>Practice</h3>
          <ol>
            {lesson.exercises.map((exercise, index) => (
              <li key={index}>
                <div dangerouslySetInnerHTML={{ __html: mdToHtml(exercise.prompt) }} />
                <details>
                  <summary>Show solution</summary>
                  <div dangerouslySetInnerHTML={{ __html: mdToHtml(exercise.solution) }} />
                </details>
              </li>
            ))}
          </ol>
        </section>
      )}

      {lesson.checkpoint && (
        <section className="lesson-checkpoint" aria-label="Lesson checkpoint">
          <h3>Checkpoint</h3>
          <div dangerouslySetInnerHTML={{ __html: mdToHtml(lesson.checkpoint) }} />
        </section>
      )}

      {lesson.memorise.length > 0 && (
        <div className="memorise">
          <h4>Memorise cold</h4>
          <ul>
            {lesson.memorise.map((m, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: mdInline(m) }} />
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

/* Some relations are written as sentences, or as `code` parts joined by words. Typesetting those
   as one equation runs the words together, so they are shown as text instead. */
function isWritten(expr: string) {
  if (expr.includes("`") || expr.includes("$")) return true;
  return !expr.includes("\\") && /[A-Za-z]{3,}[\s-]+[A-Za-z]{2,}/.test(expr);
}

/** Formula cards, as shown inside a lesson and on the course-wide formula sheet. */
export function FormulaCards({ formulas }: { formulas: readonly Formula[] }) {
  return (
    <div className="formula-sheet">
      {formulas.map((f) => (
        <div className="fcard" key={f.name}>
          <div className="fname" dangerouslySetInnerHTML={{ __html: mdInline(f.name) }} />
          {isWritten(f.expr)
            ? <div className="fexpr fexpr-text" dangerouslySetInnerHTML={{ __html: mdInline(f.expr) }} />
            : <div className="fexpr"><Tex t={f.expr} display /></div>}
          {f.vars && f.vars.length > 0 && (
            <dl className="fvars">
              {f.vars.map((v) => {
                const [sym, def] = v.split("—").map((s) => s.trim());
                return (
                  <div key={v}>
                    <dt><Tex t={sym} /></dt>
                    <dd dangerouslySetInnerHTML={{ __html: mdInline(def) }} />
                  </div>
                );
              })}
            </dl>
          )}
          {f.note && <div className="fnote" dangerouslySetInnerHTML={{ __html: mdInline(f.note) }} />}
        </div>
      ))}
    </div>
  );
}

/** Worked examples: a problem and its steps. */
export function ExampleCards({ examples }: { examples: readonly Example[] }) {
  return (
    <div className="example-list">
      {examples.map((e, i) => (
        <div className="ecard" key={`${e.title}-${i}`}>
          <div className="fname">{e.title}</div>
          <div dangerouslySetInnerHTML={{ __html: mdToHtml(e.problem) }} />
          <ol className="esteps">
            {e.steps.map((step, n) => (
              <li key={n} dangerouslySetInnerHTML={{ __html: mdInline(step) }} />
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
