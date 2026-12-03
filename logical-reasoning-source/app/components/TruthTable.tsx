"use client";

import { useMemo, useState } from "react";

type Formula = { id: string; label: string; evaluate: (p: boolean, q: boolean) => boolean };

const FORMULAS: Formula[] = [
  { id: "and", label: "P ∧ Q", evaluate: (p, q) => p && q },
  { id: "or", label: "P ∨ Q", evaluate: (p, q) => p || q },
  { id: "xor", label: "P ⊕ Q", evaluate: (p, q) => p !== q },
  { id: "imp", label: "P → Q", evaluate: (p, q) => !p || q },
  { id: "notp-or-q", label: "¬P ∨ Q", evaluate: (p, q) => !p || q },
  { id: "converse", label: "Q → P", evaluate: (p, q) => !q || p },
  { id: "inverse", label: "¬P → ¬Q", evaluate: (p, q) => p || !q },
  { id: "contra", label: "¬Q → ¬P", evaluate: (p, q) => q || !p },
  { id: "bicond", label: "P ↔ Q", evaluate: (p, q) => p === q },
  { id: "both-dirs", label: "(P → Q) ∧ (Q → P)", evaluate: (p, q) => (!p || q) && (!q || p) },
  { id: "demorgan-and-l", label: "¬(P ∧ Q)", evaluate: (p, q) => !(p && q) },
  { id: "demorgan-and-r", label: "¬P ∨ ¬Q", evaluate: (p, q) => !p || !q },
  { id: "demorgan-or-l", label: "¬(P ∨ Q)", evaluate: (p, q) => !(p || q) },
  { id: "demorgan-or-r", label: "¬P ∧ ¬Q", evaluate: (p, q) => !p && !q },
  { id: "neg-imp", label: "P ∧ ¬Q", evaluate: (p, q) => p && !q },
  { id: "not-imp", label: "¬(P → Q)", evaluate: (p, q) => !(!p || q) },
];

const ROWS: Array<[boolean, boolean]> = [[true, true], [true, false], [false, true], [false, false]];
const t = (value: boolean) => (value ? "T" : "F");

export default function TruthTable() {
  const [leftId, setLeftId] = useState("imp");
  const [rightId, setRightId] = useState("contra");
  const left = FORMULAS.find((f) => f.id === leftId)!;
  const right = FORMULAS.find((f) => f.id === rightId)!;
  const rows = useMemo(
    () => ROWS.map(([p, q]) => ({ p, q, a: left.evaluate(p, q), b: right.evaluate(p, q) })),
    [left, right],
  );
  const differing = rows.filter((row) => row.a !== row.b);
  const equivalent = differing.length === 0;

  return (
    <div className="logic-truth-table grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <div className="panel p-6 md:p-8">
        <div className="eyebrow mb-3">Experiment 001</div>
        <h3 className="serif text-3xl">The truth-table oracle</h3>
        <p className="mt-3 text-sm leading-6 text-dim">Pick two statements built from P and Q. The table evaluates both in every row and tells you whether they are logically equivalent.</p>
        <label className="mt-7 block text-xs uppercase tracking-[.12em] text-mutedgold" htmlFor="truth-left">Statement A</label>
        <select id="truth-left" value={leftId} onChange={(event) => setLeftId(event.target.value)} className="mt-2 w-full border border-gold/20 bg-ink px-3 py-2 text-sm text-parchment outline-none focus:border-gold/60">
          {FORMULAS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
        </select>
        <label className="mt-5 block text-xs uppercase tracking-[.12em] text-mutedgold" htmlFor="truth-right">Statement B</label>
        <select id="truth-right" value={rightId} onChange={(event) => setRightId(event.target.value)} className="mt-2 w-full border border-gold/20 bg-ink px-3 py-2 text-sm text-parchment outline-none focus:border-gold/60">
          {FORMULAS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
        </select>
        <p className="mt-6 text-xs leading-5 text-faint">Try P → Q against ¬Q → ¬P, then against Q → P. Equivalent statements agree in every row; one differing row is enough to show they are not equivalent.</p>
      </div>
      <div className="panel p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div><div className="eyebrow mb-3">Evaluation</div><h3 className="serif text-2xl">Row by row</h3></div>
          <div role="status" className={`serif text-xl ${equivalent ? "text-gold" : "text-dim"}`}>{equivalent ? "Equivalent ✓" : "Not equivalent"}</div>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-center text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-[.12em] text-mutedgold">
                <th className="border-b border-gold/20 px-3 py-2">P</th>
                <th className="border-b border-gold/20 px-3 py-2">Q</th>
                <th className="border-b border-gold/20 px-3 py-2">{left.label}</th>
                <th className="border-b border-gold/20 px-3 py-2">{right.label}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={`${row.p}-${row.q}`} className={row.a !== row.b ? "bg-gold/10" : undefined}>
                  <td className="border-b border-gold/10 px-3 py-2">{t(row.p)}</td>
                  <td className="border-b border-gold/10 px-3 py-2">{t(row.q)}</td>
                  <td className="border-b border-gold/10 px-3 py-2">{t(row.a)}</td>
                  <td className="border-b border-gold/10 px-3 py-2">{t(row.b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 border-t border-gold/15 pt-5 text-xs leading-5 text-dim">
          {equivalent
            ? "The two statements have the same truth value in all four rows, so each can replace the other in any argument."
            : `The statements differ in ${differing.length} row${differing.length === 1 ? "" : "s"} (highlighted). One differing row is a counterexample to equivalence.`}
        </p>
      </div>
    </div>
  );
}
