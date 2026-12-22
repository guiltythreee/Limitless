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
const rank09Order = ["vectors-linear-combinations", "linear-systems", "row-reduction-solution-sets"];
const rank08Order = ["matrix-algebra", "inverses", "lu-elementary"];
const rank07Order = ["subspaces", "linear-independence", "basis-dimension"];
const rank06Order = ["four-subspaces", "rank-nullity", "linear-maps"];
const rank05Order = ["orthogonality", "projections", "least-squares"];
const rank04Order = ["determinants", "cofactors-cramer", "gram-schmidt-qr"];
const rank03Order = ["eigenvalues-eigenvectors", "diagonalization", "powers-markov"];
const rank02Order = ["spectral-theorem", "quadratic-forms-definiteness", "covariance-cholesky"];
const rank01Order = ["svd", "low-rank-approximation", "pca-pseudoinverse"];
const rank00Order = ["ols-regression", "covariance-portfolios", "absorbing-chains-pagerank"];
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
