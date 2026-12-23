import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const la00 = read("../linear-algebra-source/app/content/rank00.ts");
const la01 = read("../linear-algebra-source/app/content/rank01.ts");
const la02 = read("../linear-algebra-source/app/content/rank02.ts");
const la03 = read("../linear-algebra-source/app/content/rank03.ts");
const calculus = read("../calculus/depth/limits.mjs");
const kurtosis = read("../statistics-source/content/chapters/chapter-01-theory.md");
const mle = read("../statistics-source/content/chapters/chapter-05-theory.md");
const kurtosisQuiz = read("../statistics-source/content/chapters/chapter-01-mcq-easy.md");

assert.match(la00, /If X has full column rank, XᵀX is invertible/);
assert.match(la00, /κ₂\(XᵀX\) = κ₂\(X\)²/);
assert.match(la00, /Three paired observations of two centred asset returns/);

// Independently recompute the sample covariance used by the worked example.
const observations = [[-1, -1], [0, 0], [1, 1]];
const means = [0, 0];
const covariance = [[0, 0], [0, 0]];
for (const row of observations) {
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) covariance[i][j] += (row[i] - means[i]) * (row[j] - means[j]);
  }
}
for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) covariance[i][j] /= observations.length - 1;
assert.deepEqual(covariance, [[1, 1], [1, 1]]);

assert.match(la01, /a 90° rotation has singular values 1 and 1 but complex eigenvalues/);
assert.match(la02, /A zero leading principal minor makes Sylvester’s positive-definite test inconclusive/);
assert.match(la02, /A zero leading minor does not imply semidefiniteness/);
const S = [[0, 1], [1, 0]];
const q = ([x, y]) => x * (S[0][0] * x + S[0][1] * y) + y * (S[1][0] * x + S[1][1] * y);
assert.equal(q([1, 1]), 2);
assert.equal(q([1, -1]), -2);
assert.match(la03, /For a regular \(primitive\) finite-state chain/);
assert.match(la03, /periodicity or reducibility can prevent convergence/);

assert.ok(calculus.includes("g(x)=x") && calculus.includes("f(g(x))=1") && calculus.includes("f(0)=0"));
const f = (y) => y === 0 ? 0 : 1;
const g = (x) => x;
assert.equal(f(0), 0);
assert.equal(f(g(0.001)), 1);

assert.match(kurtosis, /does \*\*not\*\* by itself guarantee both a sharper central peak and heavier asymptotic tails/);
const values = [[0, 0.9], [Math.sqrt(10), 0.05], [-Math.sqrt(10), 0.05]];
const variance = values.reduce((sum, [x, p]) => sum + p * x * x, 0);
const fourthMoment = values.reduce((sum, [x, p]) => sum + p * x ** 4, 0);
assert.ok(Math.abs(variance - 1) < 1e-12);
assert.ok(Math.abs(fourthMoment / variance ** 2 - 10) < 1e-12);
assert.match(kurtosisQuiz, /standardised fourth central moment exceeds 3/);
assert.match(mle, /Under suitable identifiability, smoothness, interior-parameter and other regularity conditions/);

console.log("Mathematics correction checks passed.");
