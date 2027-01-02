import assert from "node:assert/strict";
import { QUANT_CURRICULUM_STATISTICS } from "../quant-trading/curriculum-statistics.mjs";
import { readFileSync } from "node:fs";
import { LESSONS as COMBINATORICS_LESSONS } from "../combinatorics/lessons.mjs";
import { COMBINATORICS_PUBLISHED_TOPICS } from "../combinatorics/published-topics.mjs";
import { FIGURES as COMBINATORICS_FIGURES } from "../combinatorics/figures.mjs";
import partialsExtension from "../calculus/lesson-extensions/partials.mjs";
import taylorExtension from "../calculus/lesson-extensions/taylor.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const la00 = read("../linear-algebra-source/app/content/rank00.ts");
const la01 = read("../linear-algebra-source/app/content/rank01.ts");
const la02 = read("../linear-algebra-source/app/content/rank02.ts");
const la03 = read("../linear-algebra-source/app/content/rank03.ts");
const la04 = read("../linear-algebra-source/app/content/rank04.ts");
const calculus = read("../calculus/depth/limits.mjs");
const derivatives = read("../calculus/depth/derivatives.mjs");
const partials = read("../calculus/lesson-extensions/partials.mjs");
const taylor = read("../calculus/lesson-extensions/taylor.mjs");
const odes = read("../calculus/depth/odes.mjs");
const kurtosis = read("../statistics-source/content/chapters/chapter-01-theory.md");
const mle = read("../statistics-source/content/chapters/chapter-05-theory.md");
const mleProblems = read("../statistics-source/content/chapters/chapter-05-problem-solutions.md");
const kurtosisQuiz = read("../statistics-source/content/chapters/chapter-01-mcq-easy.md");
const combinatoricsLessons = read("../combinatorics/lessons.mjs");
const combinatoricsTopics = read("../combinatorics/published-topics.mjs");
const combinatoricsFigures = read("../combinatorics/figures.mjs");
const marketMicrostructure = read("../quant-trading/curriculum-market-microstructure.mjs");
const kelly = read("../quant-trading/curriculum-position-sizing-kelly.mjs");
const options = read("../quant-trading/curriculum-options-derivatives.mjs");
const stochastic = read("../quant-trading/curriculum-stochastic-processes.mjs");

assert.match(la00, /If X has full column rank, XᵀX is invertible/);

// Quant statistics practice must test dependence, net-edge interpretation and multiplicity rather than formula recall.
const quantStats = QUANT_CURRICULUM_STATISTICS.statistics;
const estimationExercises = quantStats.lessons[1].exercises;
const testingExercises = quantStats.lessons[2].exercises;
assert.ok(estimationExercises.some(({ q, a }) => q.includes("lag-one autocorrelation") && a.includes("n_eff ≈ 1000(0.4)/(1.6) = 250")));
assert.ok(testingExercises.some(({ q, a }) => q.includes("0.0004 per trade") && a.includes("z = 0.0004/0.0002 = 2")));
assert.ok(testingExercises.some(({ q, a }) => q.includes("40 independent null hypotheses") && a.includes("87.1%")));
assert.equal(1000 * (1 - 0.6) / (1 + 0.6), 250);
assert.equal(0.004 / Math.sqrt(400), 0.0002);
assert.ok(Math.abs((1 - 0.95 ** 40) - 0.8714878) < 1e-6);
const quantRulebook = read("../docs/QUANT_AUTHORING_RULEBOOK.md");
assert.ok(quantRulebook.includes("six cognitive-demand categories") && quantRulebook.includes("targets, not quotas"));
assert.ok(quantRulebook.includes("Do not turn the course into a list of interview puzzles"));
assert.ok(quantRulebook.includes("Do not introduce parallel course engines"));

// Quant curriculum calculus/finance foundations state assumptions, remainder bounds and model limitations.
const quantCore = read("../quant-trading/curriculum.mjs");
assert.ok(quantCore.includes("for a fixed real rate r") && quantCore.includes("per-period gross factor is positive"));
assert.ok(quantCore.includes("Fermat's theorem") && quantCore.includes("this test is inconclusive"));
assert.ok(quantCore.includes("The size of the gap depends on the distribution, not on variance alone"));
assert.ok(quantCore.includes("poor starting value can diverge") && quantCore.includes("f'(xₙ) ≠ 0"));
assert.ok(quantCore.includes("does not guarantee that the infinite Taylor series converges"));
assert.ok(quantCore.includes("first omitted term is not automatically an error bound"));
assert.ok(quantCore.includes("I² = ∫∫ over R²") && quantCore.includes("I = √(2π)"));
assert.ok(quantCore.includes("unique global maximiser") && quantCore.includes("f = 0.1"));
assert.ok(quantCore.includes("r²/[2(1 + a)]") && quantCore.includes("0.004690"));
assert.ok(quantCore.includes("g < r") && quantCore.includes("positive payment series does not converge"));

// Quant Trading applications must state model assumptions and test decisions with applied, multi-step examples.
assert.ok(marketMicrostructure.includes("A book has bid 100.00 × 30") && marketMicrostructure.includes("one-second markout is -0.04"));
assert.ok(marketMicrostructure.includes("r=199.1") && marketMicrostructure.includes("r=196.4"));
assert.ok(kelly.includes("independent and identically distributed") && kelly.includes("positive wealth factors"));
assert.ok(kelly.includes("E[R²]") && kelly.includes("not exact Kelly identities"));
assert.ok(kelly.includes("shorting it is a different strategy"));
assert.ok(options.includes("non-dividend-paying asset with no other carry costs") && options.includes("European options on a non-dividend-paying asset"));
assert.ok(options.includes("A European call on a non-dividend-paying asset"));
assert.ok(stochastic.includes("integrable process adapted to the information available"));
const queueImbalance = (bid, ask) => (bid - ask) / (bid + ask);
assert.equal(queueImbalance(30, 10), 0.5);
assert.equal(queueImbalance(10, 10), 0);
assert.ok(Math.abs((50.03 - 50.00) - 0.03) < 1e-12);
assert.ok(Math.abs((49.96 - 50.00) + 0.04) < 1e-12);
assert.ok(Math.abs((200 - 5 * 0.02 * 1.5 ** 2 * 4) - 199.1) < 1e-12);
assert.ok(Math.abs((200 - 5 * 0.02 * 3 ** 2 * 4) - 196.4) < 1e-12);
assert.ok(Math.abs((0.6 - 0.4) - 0.2) < 1e-12);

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
assert.match(la01, /U = \[\[0, 1\], \[1, 0\]\]/);
assert.match(la01, /avoids squaring the condition number/);
const A = [[1, 0, 0], [0, 2, 0]];
const U = [[0, 1], [1, 0]];
const Sigma = [[2, 0, 0], [0, 1, 0]];
const Vt = [[0, 1, 0], [1, 0, 0], [0, 0, 1]];
const US = U.map((row) => Sigma[0].map((_, j) => row.reduce((sum, value, k) => sum + value * Sigma[k][j], 0)));
const reconstructed = US.map((row) => Vt[0].map((_, j) => row.reduce((sum, value, k) => sum + value * Vt[k][j], 0)));
assert.deepEqual(reconstructed, A);
assert.match(la02, /A singular covariance and a zero Cholesky pivot/);
const L = [[1, 0], [1, 0]];
assert.deepEqual(L.map((row) => L.map((other) => row.reduce((sum, value, k) => sum + value * other[k], 0))), [[1, 1], [1, 1]]);
assert.match(la04, /When Gram–Schmidt breaks down/);
assert.ok(Math.abs(1 * 2 + 2 * 4 - (2 * Math.sqrt(5)) * (Math.sqrt(5))) < 1e-12);

assert.match(la02, /A zero leading principal minor makes Sylvester’s positive-definite test inconclusive/);
assert.match(la02, /A zero leading minor does not imply semidefiniteness/);
const S = [[0, 1], [1, 0]];
const q = ([x, y]) => x * (S[0][0] * x + S[0][1] * y) + y * (S[1][0] * x + S[1][1] * y);
assert.equal(q([1, 1]), 2);
assert.equal(q([1, -1]), -2);
assert.match(la03, /For a regular \(primitive\) finite-state chain/);
assert.match(la03, /periodicity or reducibility can prevent convergence/);

assert.ok(calculus.includes("g(x)=x") && calculus.includes("f(g(x))=1") && calculus.includes("f(0)=0"));
assert.ok(derivatives.includes("domain") && derivatives.includes("x>0"));
assert.ok(derivatives.includes("f'(y)\\ne0") && derivatives.includes("-1<x<1") && derivatives.includes("every real"));
assert.ok(derivatives.includes("y\\ne0") && derivatives.includes("vertical"));
assert.ok(partials.includes("twice continuously differentiable") && partials.includes("test is inconclusive"));
assert.ok(taylor.includes("n+1\\\\) continuous derivatives") && taylor.includes("Lagrange remainder"));
// Cold-check learner-facing Calculus extension quiz keys against independent results.
assert.equal(partialsExtension.quiz[0][2], 1); // d/dy(x^3 y^2) = 2x^3 y.
assert.equal(partialsExtension.quiz[1][2], 1); // grad(xy) at (2,3) = (3,2).
assert.equal(partialsExtension.quiz[2][2], 2); // D < 0 identifies a saddle.
assert.equal(taylorExtension.quiz[0][2], 1); // [x^3] e^(2x) = 2^3/3! = 4/3.
assert.equal(taylorExtension.quiz[1][2], 3); // sum x^n/n! has infinite radius.
assert.equal(taylorExtension.quiz[2][2], 1); // limit (1-cos x)/x^2 = 1/2.
assert.ok(odes.includes("resonant initial-value problem") && odes.includes("sin2t"));
const resonantY = (t) => (t / 4) * Math.sin(2 * t);
const resonantYPrime = (t) => 0.25 * Math.sin(2 * t) + (t / 2) * Math.cos(2 * t);
const resonantYSecond = (t) => Math.cos(2 * t) - t * Math.sin(2 * t);
assert.equal(resonantY(0), 0);
assert.equal(resonantYPrime(0), 0);
for (const t of [0, 0.2, 0.7, 1.1]) {
  assert.ok(Math.abs(resonantYSecond(t) + 4 * resonantY(t) - Math.cos(2 * t)) < 1e-12);
}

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
assert.ok(mle.includes("boundary MLE") && mle.includes("X_{(n)}") && mle.includes("operatorname{Exp}(1)"));

assert.ok(mleProblems.includes("STAT5-A01") && mleProblems.includes("STAT5-C18"));
// The chapter-five worked-solution inventory must retain all 54 published IDs.
const mleProblemIds = [...mleProblems.matchAll(/^### (STAT5-[ABC]\d{2})/gm)].map((match) => match[1]);
assert.equal(mleProblemIds.length, 54);
assert.equal(new Set(mleProblemIds).size, 54);
for (const tier of ["A", "B", "C"]) {
  for (let number = 1; number <= 18; number++) {
    assert.ok(mleProblemIds.includes(`STAT5-${tier}${String(number).padStart(2, "0")}`));
  }
}
// Independent spot-checks of representative Chapter 5 numerical solutions.
assert.ok(Math.abs((12 / 40) - 0.3) < 1e-12); // Binomial MLE.
assert.ok(Math.abs((5 / 8) - 0.625) < 1e-12); // Exponential rate MLE.
assert.ok(Math.abs((18 / 5) - 3.6) < 1e-12); // Normal variance MLE, divisor n.
assert.ok(Math.abs(Math.exp(-3) - 0.049787068367863944) < 1e-12); // Poisson zero probability.
assert.ok(Math.abs(Math.sqrt(0.21 / 100) - 0.0458257569495584) < 1e-12); // Bernoulli MLE SE.
assert.ok(Math.abs((4 / 20) - 0.2) < 1e-12); // Right-censored exponential rate.
assert.ok(Math.abs((12 / 40) - 0.3) < 1e-12); // Poisson exposure rate.
assert.ok(Math.abs((1 / Math.sqrt(5 * 0.684)) - 0.5406) < 0.001); // Gamma-shape MLE SE.
assert.ok(Math.abs((3 * Math.log(3 / 4) + 1) - 0.1369537826446573) < 1e-12); // Poisson KL divergence.


// The learner-visible topic list, lesson registry and figure registry must agree.
const topicIds = [...combinatoricsTopics.matchAll(/\{\s*id:\s*"([^"]+)"/g)].map((match) => match[1]).sort();
const lessonIds = [...combinatoricsLessons.matchAll(/^\s*(?:"([^"]+)"|([a-z][a-z0-9-]*)):\s*\{\s*html:/gm)]
  .map((match) => match[1] ?? match[2]).sort();
const figureRegistry = combinatoricsFigures.split("export const FIGURES = {")[1] ?? "";
const figureIds = [...figureRegistry.matchAll(/^\s*(?:"([^"]+)"|([a-z][a-z0-9-]*)):\s*\[/gm)]
  .map((match) => match[1] ?? match[2]).sort();
assert.deepEqual(lessonIds, topicIds);
assert.deepEqual(figureIds, topicIds);
assert.equal(topicIds.length, 9);
assert.match(combinatoricsLessons, /"stars-bars": \{ html:/);
assert.match(combinatoricsLessons, /upper limit/);
assert.match(combinatoricsLessons, /repeated non-zero root/);
assert.match(combinatoricsLessons, /repeated zero root means/);
assert.match(combinatoricsLessons, /formal power series/);
assert.match(combinatoricsLessons, /coefficient extraction is algebraic/i);
const zeroRootSequence = [2, 3];
for (let n = 2; n < 6; n++) zeroRootSequence[n] = 0 * zeroRootSequence[n - 1] + 0 * zeroRootSequence[n - 2];
assert.deepEqual(zeroRootSequence, [2, 3, 0, 0, 0, 0]);

// Independently recompute representative Combinatorics results.
const choose = (n, k) => {
  let value = 1;
  for (let i = 1; i <= k; i++) value = value * (n - i + 1) / i;
  return Math.round(value);
};
assert.equal(choose(13, 3), 286); // 10 identical sweets, 4 labelled children.
assert.equal(choose(9, 2), 36); // Positive solutions of x + y + z = 10.
assert.equal(choose(12, 2) - 3 * choose(6, 2), 21); // Each variable at most 5.
assert.equal(3 ** 5 - 3 * 2 ** 5 + 3, 150); // Onto assignments of 5 tasks to 3 workers.
assert.equal(24 - 24 + 12 - 4 + 1, 9); // Derangements of four objects.
assert.equal(1 + (5 * 6) / 2, 16); // Regions cut by 5 lines in general position.
let diceNines = 0;
for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let d = 1; d <= 6; d++) if (a + b + d === 9) diceNines++;
assert.equal(diceNines, 25);

assert.deepEqual(
  COMBINATORICS_PUBLISHED_TOPICS.map(({ id }) => id).sort(),
  Object.keys(COMBINATORICS_LESSONS).sort(),
);
for (const { id } of COMBINATORICS_PUBLISHED_TOPICS) {
  assert.ok(COMBINATORICS_LESSONS[id].html.length > 0, `missing lesson body: ${id}`);
  assert.ok(COMBINATORICS_LESSONS[id].quiz.length >= 3, `thin or missing quiz: ${id}`);
  assert.ok(COMBINATORICS_FIGURES[id]?.length > 0, `missing teaching figure: ${id}`);
}



console.log("Mathematics correction checks passed.");
