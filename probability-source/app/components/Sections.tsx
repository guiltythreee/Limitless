import type { Example, Lesson } from "../content";
import { Display, Para, Rich } from "../lib/rich";

export function Theory({ lesson }: { lesson: Lesson }) {
  return (
    <div className="measure">
      <div className="border-l-2 border-gold/60 bg-gold/4.5 px-4 py-3"><div className="eyebrow text-[9px]!">Learning objective</div><p className="mt-2 text-sm leading-6 text-body"><Rich text={lesson.objective} /></p></div>
      <div className="theory mt-7 space-y-4">{lesson.body.map((p, i) => <Para key={i} text={p} />)}</div>
      {lesson.figure && figures[lesson.figure]()}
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
      {lesson.worked?.map((ex) => (
        <div key={ex.title} className="mt-8 border border-gold/15 bg-inset/50 p-5">
          <h4 className="serif text-lg">{ex.title}</h4>
          <div className="theory mt-3 text-[.97rem] leading-7 text-body"><Para text={ex.problem} /></div>
          <Steps steps={ex.steps} />
        </div>
      ))}
      {lesson.closing && <div className="theory mt-8 space-y-4">{lesson.closing.map((p, i) => <Para key={i} text={p} />)}</div>}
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

function Figure({ label, caption, box, children }: { label: string; caption: string; box: string; children: React.ReactNode }) {
  return (
    <figure className="mt-8 text-body">
      <svg viewBox={box} className="w-full max-w-md" role="img" aria-label={label} fill="none" stroke="currentColor">{children}</svg>
      <figcaption className="mt-2 text-sm text-dim">{caption}</figcaption>
    </figure>
  );
}

const Label = ({ x, y, children }: { x: number; y: number; children: React.ReactNode }) => (
  <text x={x} y={y} textAnchor="middle" fill="currentColor" stroke="none" fontSize="13">{children}</text>
);

const figures: Record<NonNullable<Lesson["figure"]>, () => React.ReactNode> = {
  "two-heads-states": () => <TwoHeadsStates />,
  "three-sets": () => (
    <Figure box="0 0 300 232" label="Three overlapping circles A, B and C. The regions that lie in an odd number of circles are marked with a dot." caption="Dots mark the outcomes in an odd number of the sets: that is A △ B △ C.">
      <circle cx={115} cy={85} r={70} /><circle cx={185} cy={85} r={70} /><circle cx={150} cy={140} r={70} />
      <Label x={48} y={38}>A</Label><Label x={252} y={38}>B</Label><Label x={150} y={227}>C</Label>
      <Label x={80} y={80}>•</Label><Label x={220} y={80}>•</Label><Label x={150} y={180}>•</Label><Label x={150} y={108}>•</Label>
    </Figure>
  ),
  "choice-tree": () => (
    <Figure box="0 0 300 180" label="A tree with 2 first choices, each followed by 3 second choices, giving 6 leaves." caption="2 choices, then 3 after each of them: 2 × 3 = 6 complete outcomes.">
      <path d="M20 90 L110 45 M20 90 L110 135 M110 45 L220 15 M110 45 L220 45 M110 45 L220 75 M110 135 L220 105 M110 135 L220 135 M110 135 L220 165" />
      {["a1", "a2", "a3", "b1", "b2", "b3"].map((t, i) => <Label key={t} x={245} y={19 + 30 * i}>{t}</Label>)}
      <Label x={112} y={36}>a</Label><Label x={112} y={155}>b</Label>
    </Figure>
  ),
  "turn-cycle": () => (
    <Figure box="0 0 360 170" label="Ann, Bo and Cy toss in turn. Tails passes the coin to the next player; heads wins." caption="T passes the coin on. H ends the game for whoever holds it.">
      {[["Ann", 60], ["Bo", 180], ["Cy", 300]].map(([name, x]) => <g key={name}><circle cx={+x} cy={60} r={26} /><Label x={+x} y={65}>{name}</Label><path d={`M${x} 86 v36 m-5 -9 l5 9 l5 -9`} /><Label x={+x} y={140}>H: {name} wins</Label></g>)}
      <path d="M86 60 H154 m-9 -5 l9 5 l-9 5 M206 60 H274 m-9 -5 l9 5 l-9 5 M300 34 C260 0 100 0 62 34 m2 -12 l-2 12 l12 -2" />
      <Label x={120} y={52}>T</Label><Label x={240} y={52}>T</Label><Label x={180} y={22}>T</Label>
    </Figure>
  ),
  "parabola-region": () => (
    <Figure box="0 0 240 230" label="Unit square with the curve y equals x squared over 4; the thin region under the curve is shaded." caption="Real roots of t² + Xt + Y = 0 are the shaded points, under y = x²/4.">
      <rect x={30} y={10} width={180} height={180} />
      <path d="M30 190 Q120 190 210 145 V190 Z" fill="currentColor" fillOpacity={0.25} />
      <Label x={120} y={215}>x from 0 to 1</Label><Label x={16} y={16}>1</Label><Label x={225} y={149}>¼</Label>
    </Figure>
  ),
};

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
