import type { Lesson } from "./types";
import { pad2 } from "./types";
import { rank09 } from "./rank09";
import { rank08 } from "./rank08";
import { rank07 } from "./rank07";
import { rank06 } from "./rank06";
import { rank05 } from "./rank05";
import { rank04 } from "./rank04";
import { rank03 } from "./rank03";
import { rank02 } from "./rank02";
import { rank01 } from "./rank01";
import { rank00 } from "./rank00";

export { pathways } from "./pathways";
export { coverageAreas } from "./coverage";

export * from "./types";
export * from "./backgrounds";

// Teaching order inside each sequence. New lessons must be added here so their position is explicit.
const rank09Order = ["statements-connectives", "logical-equivalence", "tautologies-simplification"];
const rank08Order = ["conditionals", "valid-arguments", "necessary-sufficient"];
const rank07Order = ["quantifiers", "syllogisms-sets", "quantified-proofs"];
const rank06Order = ["knights-knaves", "case-analysis", "self-reference-consistency"];
const rank05Order = ["linear-ordering", "grid-matching", "arrangements-adjacency"];
const rank04Order = ["sequences-patterns", "modular-reasoning", "divisibility-digits"];
const rank03Order = ["induction", "invariants-extremal", "strong-induction"];
const rank02Order = ["winning-positions", "strategy-symmetry", "nim-xor"];
const rank01Order = ["fermi-estimation", "bounds-sanity", "scaling-rates"];
const rank00Order = ["information-counting", "mixed-problem-sets", "hats-parity"];
const orders: Record<number, string[]> = { 9: rank09Order, 8: rank08Order, 7: rank07Order, 6: rank06Order, 5: rank05Order, 4: rank04Order, 3: rank03Order, 2: rank02Order, 1: rank01Order, 0: rank00Order };
const position = (l: Lesson) => {
  const order = orders[l.rank];
  if (!order) return 0;
  const i = order.indexOf(l.id);
  return i === -1 ? order.length : i;
};

// Lessons are listed from sequence 09 down to sequence 00, in teaching order.
export const lessons: Lesson[] = [...rank09, ...rank08, ...rank07, ...rank06, ...rank05, ...rank04, ...rank03, ...rank02, ...rank01, ...rank00]
  .sort((a, b) => b.rank - a.rank || position(a) - position(b));

// Chapter number shown in the interface, e.g. "09.1" is the first lesson of sequence 09.
export const unitOf: Record<string, string> = {};
{
  const seen: Record<number, number> = {};
  for (const l of lessons) {
    seen[l.rank] = (seen[l.rank] ?? 0) + 1;
    unitOf[l.id] = `${pad2(l.rank)}.${seen[l.rank]}`;
  }
}
