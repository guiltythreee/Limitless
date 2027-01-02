"use client";

// Course-wide content screens, shared by every course: theory notes, formula sheet, worked examples,
// subject tools. They show whatever content exists; the menu entry only appears when it does.

import { Suspense, lazy, useMemo, useState } from "react";
import LessonView, { ExampleCards, FormulaCards } from "./LessonView";
import type { ToolDescriptor } from "./types";
import type { TopicLesson } from "../platform/course-lessons";

type Items = TopicLesson[] | null;

function Shell({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="study-utility-panel" aria-label={title}>
      <div className="study-utility-panel__header">
        <div className="study-utility-panel__heading">
          <h2 className="study-utility-panel__title">{title}</h2>
          <div className="sub study-utility-panel__description">{description}</div>
        </div>
      </div>
      <div className="study-utility-panel__content">{children}</div>
    </section>
  );
}

const Loading = () => <div className="study-utility-empty"><p>Loading…</p></div>;
const Empty = ({ text }: { text: string }) => <div className="study-utility-empty"><p>{text}</p></div>;
const LoadError = ({ text, onRetry }: { text: string; onRetry?: () => void }) => (
  <div className="study-utility-empty" role="alert">
    <p>{text}</p>
    {onRetry && <button className="btn" type="button" onClick={onRetry}>Retry</button>}
  </div>
);

/** Theory notes: pick a topic, read its lesson. */
export function TheoryPanel({ items, error, onRetry, initialTopic = null }: { items: Items; error?: string; onRetry?: () => void; initialTopic?: string | null }) {
  const withTheory = (items ?? []).filter((i) => i.lesson.sections.length > 0);
  const [picked, setPicked] = useState<string | null>(initialTopic);
  const current = withTheory.find((i) => i.topicId === picked) ?? withTheory[0];
  return (
    <Shell title="Theory notes" description={withTheory.length ? `${withTheory.length} topic${withTheory.length === 1 ? "" : "s"} with notes` : "Lessons for each topic"}>
      {items === null ? <Loading /> : (
        <>
          {error ? <LoadError text={error} onRetry={onRetry} /> : null}
          {!current ? <Empty text="No theory notes yet." /> : (
            <>
              <div className="study-utility-toolbar" role="group" aria-label="Topics">
                {withTheory.map((i) => (
                  <button key={i.topicId} className={i.topicId === current.topicId ? "btn btn-gold" : "btn"} aria-pressed={i.topicId === current.topicId} onClick={() => setPicked(i.topicId)}>
                    {i.title}
                  </button>
                ))}
              </div>
              <h3 className="content-topic-head">{current.lesson.title}</h3>
              <LessonView lesson={current.lesson} />
            </>
          )}
        </>
      )}
    </Shell>
  );
}

/** Formula sheet: every formula in the course, by topic, with a filter. */
export function FormulaSheetPanel({ items, error, onRetry }: { items: Items; error?: string; onRetry?: () => void }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const groups = (items ?? [])
    .map((i) => ({
      ...i,
      formulas: i.lesson.formulas.filter((f) => !q || f.name.toLowerCase().includes(q) || f.expr.toLowerCase().includes(q) || (f.note ?? "").toLowerCase().includes(q)),
    }))
    .filter((g) => g.formulas.length > 0);
  const total = (items ?? []).reduce((n, i) => n + i.lesson.formulas.length, 0);
  return (
    <Shell title="Formula sheet" description={total ? `${total} formulas across the course` : "Every formula in one place"}>
      {items === null ? <Loading /> : (
        <>
          {error ? <LoadError text={error} onRetry={onRetry} /> : null}
          {total === 0 ? <Empty text="No formulas yet." /> : (
            <>
              <div className="study-utility-toolbar">
                <input className="field study-utility-control" type="search" placeholder="Filter formulas" aria-label="Filter formulas" value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
              {groups.length === 0 ? <Empty text="No formula matches that filter." /> : groups.map((g) => (
                <div key={g.topicId}>
                  <h3 className="content-topic-head">{g.title}</h3>
                  <FormulaCards formulas={g.formulas} />
                </div>
              ))}
            </>
          )}
        </>
      )}
    </Shell>
  );
}

/** Worked examples: every example in the course, by topic. */
export function ExamplesPanel({ items, error, onRetry }: { items: Items; error?: string; onRetry?: () => void }) {
  const groups = (items ?? []).filter((i) => i.lesson.examples.length > 0);
  const total = groups.reduce((n, g) => n + g.lesson.examples.length, 0);
  return (
    <Shell title="Worked examples" description={total ? `${total} worked example${total === 1 ? "" : "s"}` : "Problems solved step by step"}>
      {items === null ? <Loading /> : (
        <>
          {error ? <LoadError text={error} onRetry={onRetry} /> : null}
          {total === 0 ? <Empty text="No worked examples yet." /> : groups.map((g) => (
            <div key={g.topicId}>
              <h3 className="content-topic-head">{g.title}</h3>
              <ExampleCards examples={g.lesson.examples} />
            </div>
          ))}
        </>
      )}
    </Shell>
  );
}

/** Subject tools: calculators and helpers a course declares in its manifest. */
export function ToolsPanel({ tools }: { tools: readonly ToolDescriptor[] }) {
  const [id, setId] = useState<string | null>(null);
  const current = tools.find((t) => t.id === id) ?? tools[0];
  const Tool = useMemo(() => (current ? lazy(current.load) : null), [current]);
  return (
    <Shell title="Subject tools" description={tools.length ? `${tools.length} tool${tools.length === 1 ? "" : "s"}` : "Calculators and helpers"}>
      {!current || !Tool ? <Empty text="No subject tools yet." /> : (
        <>
          <div className="study-utility-toolbar" role="group" aria-label="Tools">
            {tools.map((t) => (
              <button key={t.id} className={t.id === current.id ? "btn btn-gold" : "btn"} aria-pressed={t.id === current.id} onClick={() => setId(t.id)}>{t.title}</button>
            ))}
          </div>
          {current.description && <p className="sub">{current.description}</p>}
          <Suspense fallback={<Loading />}><Tool /></Suspense>
        </>
      )}
    </Shell>
  );
}
