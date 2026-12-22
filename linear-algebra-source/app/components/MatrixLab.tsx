"use client";

import { useMemo, useState } from "react";

type Cell = "a" | "b" | "c" | "d";
const CELLS: Cell[] = ["a", "b", "c", "d"];
const PRESETS: Array<{ id: string; label: string; values: Record<Cell, string> }> = [
  { id: "shear", label: "Shear", values: { a: "1", b: "1", c: "0", d: "1" } },
  { id: "rotate", label: "Rotation by 90°", values: { a: "0", b: "-1", c: "1", d: "0" } },
  { id: "scale", label: "Stretch", values: { a: "2", b: "0", c: "0", d: "3" } },
  { id: "project", label: "Projection onto x-axis", values: { a: "1", b: "0", c: "0", d: "0" } },
  { id: "singular", label: "Singular (dependent columns)", values: { a: "1", b: "2", c: "2", d: "4" } },
];

const fmt = (x: number) => {
  if (!Number.isFinite(x)) return "undefined";
  const rounded = Math.round(x * 1e6) / 1e6;
  return Object.is(rounded, -0) ? "0" : String(rounded);
};

export default function MatrixLab() {
  const [raw, setRaw] = useState<Record<Cell, string>>({ a: "2", b: "1", c: "1", d: "3" });
  const parsed = useMemo(() => {
    const out = {} as Record<Cell, number>;
    for (const cell of CELLS) {
      const value = Number(raw[cell]);
      if (raw[cell].trim() === "" || !Number.isFinite(value)) return null;
      out[cell] = value;
    }
    return out;
  }, [raw]);

  const analysis = useMemo(() => {
    if (!parsed) return null;
    const { a, b, c, d } = parsed;
    const det = a * d - b * c;
    const trace = a + d;
    const singular = Math.abs(det) < 1e-12;
    const allZero = a === 0 && b === 0 && c === 0 && d === 0;
    const rank = allZero ? 0 : singular ? 1 : 2;
    const disc = trace * trace - 4 * det;
    // Eigenvalues are the roots of λ² − (trace)λ + det = 0.
    const eigen = disc >= 0
      ? [(trace + Math.sqrt(disc)) / 2, (trace - Math.sqrt(disc)) / 2].map(fmt).join(",  ")
      : `${fmt(trace / 2)} ± ${fmt(Math.sqrt(-disc) / 2)}i (complex)`;
    const inverse = singular ? null : [[d / det, -b / det], [-c / det, a / det]];
    return { det, trace, rank, singular, eigen, inverse };
  }, [parsed]);

  return (
    <div className="algebra-experiment-grid grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <div className="panel p-6 md:p-8">
        <div className="eyebrow mb-3">Experiment 001</div>
        <h3 className="serif text-3xl">The 2×2 matrix lab</h3>
        <p className="mt-3 text-sm leading-6 text-dim">Enter a matrix A = [[a, b], [c, d]]. The lab reports its determinant, rank, inverse and eigenvalues, and what A does to the unit vectors e₁ and e₂.</p>
        <div className="mt-6 grid max-w-[260px] grid-cols-2 gap-3">
          {CELLS.map((cell) => (
            <label key={cell} className="block text-[10px] uppercase tracking-[.12em] text-mutedgold" htmlFor={`matrix-${cell}`}>
              Entry {cell}
              <input
                id={`matrix-${cell}`}
                inputMode="decimal"
                value={raw[cell]}
                onChange={(event) => setRaw((current) => ({ ...current, [cell]: event.target.value }))}
                className="mt-2 w-full border border-gold/20 bg-ink px-3 py-2 text-sm normal-case tracking-normal text-parchment outline-none focus:border-gold/60"
              />
            </label>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Example matrices">
          {PRESETS.map((preset) => (
            <button key={preset.id} type="button" onClick={() => setRaw(preset.values)} className="border border-gold/20 px-3 py-1.5 text-[11px] text-dim hover:border-gold/50 hover:text-parchment">{preset.label}</button>
          ))}
        </div>
        <p className="mt-6 text-xs leading-5 text-faint">Try the singular example: its second column is twice its first, so the determinant is 0, the rank drops to 1 and no inverse exists.</p>
      </div>
      <div className="panel p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div><div className="eyebrow mb-3">Evaluation</div><h3 className="serif text-2xl">What the matrix does</h3></div>
          {analysis && <div role="status" className={`serif text-xl ${analysis.singular ? "text-dim" : "text-gold"}`}>{analysis.singular ? "Singular" : "Invertible ✓"}</div>}
        </div>
        {!analysis || !parsed ? (
          <p className="mt-6 text-sm text-dim" role="status">Enter four numbers to see the analysis.</p>
        ) : (
          <>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div><div className="serif text-2xl">{fmt(analysis.det)}</div><div className="mt-1 text-[10px] uppercase tracking-[.12em] text-dim">Determinant ad − bc</div></div>
              <div><div className="serif text-2xl">{fmt(analysis.trace)}</div><div className="mt-1 text-[10px] uppercase tracking-[.12em] text-dim">Trace a + d</div></div>
              <div><div className="serif text-2xl">{analysis.rank}</div><div className="mt-1 text-[10px] uppercase tracking-[.12em] text-dim">Rank</div></div>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-center text-sm">
                <thead>
                  <tr className="text-[10px] uppercase tracking-[.12em] text-mutedgold">
                    <th className="border-b border-gold/20 px-3 py-2">Input</th>
                    <th className="border-b border-gold/20 px-3 py-2">Output</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="border-b border-gold/10 px-3 py-2">e₁ = (1, 0)</td><td className="border-b border-gold/10 px-3 py-2">({fmt(parsed.a)}, {fmt(parsed.c)})</td></tr>
                  <tr><td className="border-b border-gold/10 px-3 py-2">e₂ = (0, 1)</td><td className="border-b border-gold/10 px-3 py-2">({fmt(parsed.b)}, {fmt(parsed.d)})</td></tr>
                </tbody>
              </table>
            </div>
            <dl className="mt-6 space-y-3 border-t border-gold/15 pt-5 text-sm text-dim">
              <div><dt className="inline text-mutedgold">Eigenvalues: </dt><dd className="inline">{analysis.eigen}</dd></div>
              <div>
                <dt className="inline text-mutedgold">Inverse: </dt>
                <dd className="inline">{analysis.inverse ? `[[${fmt(analysis.inverse[0][0])}, ${fmt(analysis.inverse[0][1])}], [${fmt(analysis.inverse[1][0])}, ${fmt(analysis.inverse[1][1])}]]` : "does not exist (determinant is 0)"}</dd>
              </div>
            </dl>
            <p className="mt-5 text-xs leading-5 text-dim">
              {analysis.singular
                ? "The columns are dependent, so the whole plane is flattened onto a line (or a point). Area is lost, and the lost directions cannot be recovered."
                : `The unit square becomes a parallelogram of area ${fmt(Math.abs(analysis.det))}${analysis.det < 0 ? ", and its orientation is reversed because the determinant is negative." : "."}`}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
