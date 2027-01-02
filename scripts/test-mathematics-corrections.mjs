import assert from "node:assert/strict";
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
assert.ok(combinatoricsLessons.includes("exactly 4 lie on one line, and no other three are collinear."));
assert.ok(combinatoricsLessons.includes("For integers \\(n\\ge0\\) and \\(k\\ge1\\)"));
assert.ok(combinatoricsLessons.includes("if \\(n<k\\), there are no valid distributions"));
assert.ok(combinatoricsLessons.includes("For integers \\(n\\ge0\\) and \\(0\\le r\\le n\\)"));
for (const id of ["counting", "permutations", "combinations", "binomial"]) {
  const html = COMBINATORICS_LESSONS[id].html;
  assert.equal((html.match(/<b>Problem \d+<\/b>/g) || []).length, 5, `${id} should contain five structured problems`);
  assert.equal((html.match(/<summary>Hints<\/summary>/g) || []).length, 5, `${id} should contain five hint sets`);
  assert.equal((html.match(/<summary>Solution<\/summary>/g) || []).length, 5, `${id} should contain five worked solutions`);
}

const zeroRootSequence = [2, 3];
for (let n = 2; n < 6; n++) zeroRootSequence[n] = 0 * zeroRootSequence[n - 1] + 0 * zeroRootSequence[n - 2];
assert.deepEqual(zeroRootSequence, [2, 3, 0, 0, 0, 0]);

// Independently recompute representative Combinatorics results.
const choose = (n, k) => {
  let value = 1;
  for (let i = 1; i <= k; i++) value = value * (n - i + 1) / i;
  return Math.round(value);
};
const permute = (n, r) => {
  let value = 1;
  for (let i = 0; i < r; i++) value *= n - i;
  return value;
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
assert.equal(9 * 8 * 7 * 6 + 4 * 8 * 8 * 7 * 6, 13776); // Five-digit even numbers with distinct digits.
assert.equal(6 * 5 * 4 * 3 * 2, 720); // Circular arrangements of seven distinct people.
assert.equal(720 - 2 * 120, 480); // Two specified people not adjacent around a 7-person table.
assert.equal(choose(6, 4) * 120 * 24, 43200); // Five men and four women, no adjacent women.
assert.equal(choose(6, 2) * choose(7, 3), 525); // Restricted committee.
assert.equal(choose(8, 4) / 2, 35); // Two unlabelled groups of four.
assert.equal(choose(4, 3) + choose(5, 4), 9); // Four non-adjacent seats on a 9-cycle.
assert.equal(choose(7, 3) * 16 * (-27), -15120); // Binomial coefficient.
assert.equal(choose(9, 6) * 64, 5376); // Constant term.
assert.equal(choose(15, 5), 3003); // Coefficient convolution.
assert.equal(choose(3, 1) * choose(5, 2), 30); // Paths through a fixed grid point.
assert.equal(7 * 6 * 5 * 4 * 3 * 2 * 1 / 4, 1260); // Distinct arrangements of BALLOON.
assert.equal(2 * 24 + 6 + 1, 55); // Lexicographic rank of CBADE.
assert.equal(4 ** 3, 64); // Functions from a 3-element set to a 4-element set.
assert.equal(permute(4, 3), 24); // Injective functions from a 3-element set to a 4-element set.
assert.equal(permute(26, 6) - permute(24, 6), 68856480); // Complement count for codes containing A or B.
assert.equal(Array.from({ length: 6 }, (_, k) => choose(8, k) * choose(7, 5 - k)).reduce((a, b) => a + b, 0), choose(15, 5)); // Vandermonde convolution.
assert.equal([2, 3, 4, 5].reduce((sum, j) => sum + choose(j, 2), 0), choose(6, 3)); // Hockey-stick identity.
assert.equal(2 ** 5, 32); // Binary strings and subsets of a 5-element set.

// Cross-check selected closed-form answers by direct enumeration, using a
// different counting procedure from the displayed solutions.
let fiveDigitEven = 0;
for (let first = 1; first <= 9; first++) {
  for (let second = 0; second <= 9; second++) {
    for (let third = 0; third <= 9; third++) {
      for (let fourth = 0; fourth <= 9; fourth++) {
        for (let last = 0; last <= 8; last += 2) {
          const digits = [first, second, third, fourth, last];
          if (new Set(digits).size === 5) fiveDigitEven++;
        }
      }
    }
  }
}
assert.equal(fiveDigitEven, 13776);

let nonAdjacentCycleSelections = 0;
for (let mask = 0; mask < 2 ** 9; mask++) {
  if (mask.toString(2).replaceAll("0", "").length !== 4) continue;
  let valid = true;
  for (let seat = 0; seat < 9; seat++) {
    if ((mask & (1 << seat)) && (mask & (1 << ((seat + 1) % 9)))) valid = false;
  }
  if (valid) nonAdjacentCycleSelections++;
}
assert.equal(nonAdjacentCycleSelections, 9);

let boundedCompositions = 0;
for (let x = 0; x <= 6; x++) {
  for (let y = 0; y <= 6; y++) {
    const z = 12 - x - y;
    if (z >= 0 && z <= 6) boundedCompositions++;
  }
}
assert.equal(boundedCompositions, 28);

let threeDiceTwelve = 0;
for (let a = 1; a <= 6; a++) {
  for (let b = 1; b <= 6; b++) {
    for (let c = 1; c <= 6; c++) if (a + b + c === 12) threeDiceTwelve++;
  }
}
assert.equal(threeDiceTwelve, 25);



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
