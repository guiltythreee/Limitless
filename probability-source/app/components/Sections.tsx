import type { Example, Lesson } from "../content";
import { Display, Para, Rich } from "../lib/rich";

export function Theory({ lesson }: { lesson: Lesson }) {
  return (
    <div className="measure">
      <div className="border-l-2 border-gold/60 bg-gold/4.5 px-4 py-3"><div className="eyebrow text-[9px]!">Learning objective</div><p className="mt-2 text-sm leading-6 text-body"><Rich text={lesson.objective} /></p></div>
      <div className="theory mt-7 space-y-4">{lesson.body.map((p, i) => <Para key={i} text={p} />)}</div>
      {lesson.figure === "two-heads-states" && <TwoHeadsStates />}
      {lesson.formulas.length > 0 && (
        <div className="subtle-grid mt-8 border border-gold/20 bg-inset/70 px-5 py-6">
          <div className="eyebrow mb-4 text-center text-[9px]!">{lesson.formulas.length > 1 ? "The governing relations" : "The governing relation"}</div>
          <div className="space-y-5">
            {lesson.formulas.map((f, i) => (
              <div key={f.label} className={i > 0 ? "border-t border-gold/10 pt-5 text-center" : "text-center"}>
                <div className="text-[10px] uppercase tracking-[.14em] text-mutedgold">{lesson.formulas.length > 1 ? f.label : ""}</div>
                <div className="mt-2 text-xl text-gold md:text-2xl"><Display text={f.text} /></div>
              </div>
            ))}
          </div>
        </div>
      )}
      {lesson.resources && lesson.resources.length > 0 && (
        <section className="mt-8 space-y-4" aria-label="Supplementary learning tools">
          <h3 className="eyebrow text-[9px]!">Try it</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {lesson.resources.map((resource) => resource.kind === "video" ? (
              <figure key={resource.id} data-lesson-resource={resource.id} className="border border-gold/15 bg-inset/50 p-4">
                <div className="eyebrow text-[9px]!">Visual simulation</div>
                <h4 className="serif mt-2 text-lg text-gold">{resource.title}</h4>
                <p className="mt-2 text-sm leading-6 text-dim">{resource.description}</p>
                <video
                  className="mt-3 w-full rounded-xl border border-gold/15 bg-black"
                  aria-label={resource.title}
                  controls
                  preload="none"
                  playsInline
                  poster={resource.poster}
                >
                  <source src={resource.src} type="video/mp4" />
                  Your browser does not support HTML video.
                </video>
                <figcaption className="mt-2 text-xs leading-5 text-dim">{resource.caption}</figcaption>
              </figure>
            ) : (
              <article key={resource.id} data-lesson-resource={resource.id} className="flex flex-col border border-gold/15 bg-inset/50 p-4">
                <div className="eyebrow text-[9px]!">Interactive notebook</div>
                <h3 className="serif mt-2 text-lg text-gold">{resource.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-dim">{resource.description}</p>
                <a
                  data-resource-action
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center justify-center border border-gold/35 px-4 text-xs font-semibold uppercase tracking-[.12em] text-gold transition hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {resource.actionLabel}
                </a>
              </article>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}

function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className="theory mt-4 space-y-3 border-l border-gold/25 pl-4 text-[.97rem] leading-7 text-dim">
      {steps.map((step, j) => <li key={j}><span className="mr-2 text-[10px] uppercase tracking-widest text-mutedgold">Step {j + 1}</span><Para text={step} /></li>)}
    </ol>
  );
}

/** A problem to attempt: hints open one at a time, the solution stays closed until asked for. */
function Practice({ ex }: { ex: Example }) {
  return (
    <div className="mt-4 space-y-2 text-[.97rem] leading-7 text-dim">
      {ex.hints?.map((hint, j) => (
        <details key={j} className="border border-gold/15 px-3 py-2"><summary className="cursor-pointer text-xs uppercase tracking-widest text-mutedgold">Hint {j + 1}</summary><Para text={hint} /></details>
      ))}
      <details className="border border-gold/30 px-3 py-2">
        <summary className="cursor-pointer text-xs uppercase tracking-widest text-gold">Answer and solution</summary>
        {ex.answer && <p className="mt-2 text-body"><strong>Answer:</strong> <Rich text={ex.answer} /></p>}
        <Steps steps={ex.steps} />
        {ex.mistake && <div className="mt-3"><Para text={"Common mistake: " + ex.mistake} /></div>}
      </details>
    </div>
  );
}

/** States of "toss until two heads in a row", with the toss that moves between them. */
function TwoHeadsStates() {
  const state = (x: number, label: string) => (
    <g>
      <circle cx={x} cy={80} r={28} fill="none" stroke="currentColor" />
      <text x={x} y={85} textAnchor="middle" fill="currentColor" fontSize="14">{label}</text>
    </g>
  );
  return (
    <figure className="mt-8 text-body">
      <svg viewBox="0 0 420 170" className="w-full max-w-md" role="img" aria-label="Three states: start, one head, done. From start, heads moves to one head and tails stays. From one head, heads finishes and tails returns to start.">
        {state(60, "start")}{state(210, "H")}{state(360, "HH")}
        <g fill="none" stroke="currentColor">
          <path d="M88 72 H180 m-9 -5 l9 5 l-9 5" />
          <path d="M238 72 H330 m-9 -5 l9 5 l-9 5" />
          <path d="M45 56 C30 10 90 10 76 56 m-10 -7 l10 7 l3 -12" />
          <path d="M195 105 C170 145 100 145 76 105 m1 12 l-1 -12 l11 5" />
        </g>
        <g fill="currentColor" fontSize="13" textAnchor="middle">
          <text x={134} y={64}>H</text><text x={284} y={64}>H</text><text x={60} y={14}>T</text><text x={135} y={152}>T</text>
        </g>
      </svg>
      <figcaption className="mt-2 text-sm text-dim">Notice that a tail after one head sends you all the way back to the start.</figcaption>
    </figure>
  );
}

export function Illustration({ lesson }: { lesson: Lesson }) {
  if (lesson.examples.length === 0) return <div className="border border-dashed border-gold/25 p-8 text-center text-sm text-dim">No worked illustrations for this topic yet.</div>;
  return (
    <div className="measure space-y-4">
      {lesson.examples.map((ex, i) => (
        <div key={ex.title + i} className="border border-gold/15 bg-inset/50 p-5">
          <div className="flex items-baseline gap-3"><span className="serif text-gold">{i + 1}.</span><h4 className="serif text-lg">{ex.title}</h4>{ex.level && <span className="text-[10px] uppercase tracking-widest text-mutedgold">{ex.level}</span>}</div>
          <div className="theory mt-3 text-[.97rem] leading-7 text-body"><Para text={ex.problem} /></div>
          {ex.hints || ex.title.startsWith("Problem") ? <Practice ex={ex} /> : <Steps steps={ex.steps} />}
        </div>
      ))}
    </div>
  );
}
