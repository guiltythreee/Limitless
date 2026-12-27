import assert from "node:assert/strict";
import test from "node:test";
import { lessons } from "../app/content/index.ts";

const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));

const requirements = {
  conditional: {
    body: "creates a new probability measure",
    formula: "Chain rule",
    example: "Apply the chain rule without assuming independence",
  },
  "conditional-independence": {
    body: "Conditional independence does not imply marginal independence",
    formula: "Conditional independence",
    example: "Conditionally independent sensors can be dependent overall",
  },
  "total-probability": {
    body: "direct consequence of a partition",
    formula: "Discrete partition",
    example: "Weight a mixture correctly",
  },
  bayes: {
    body: "Bayes' formula is a normalization identity",
    formula: "Posterior odds",
    example: "A rare-condition detector",
  },
};

test("Chapter 2 depth additions survive lesson assembly", () => {
  for (const [lessonId, expected] of Object.entries(requirements)) {
    const lesson = byId.get(lessonId);
    assert.ok(lesson, `missing lesson ${lessonId}`);
    assert.ok(lesson.body.some((paragraph) => paragraph.includes(expected.body)),
      `${lessonId}: original/depth body material missing`);
    assert.ok(lesson.formulas.some((formula) => formula.label === expected.formula),
      `${lessonId}: expected formula missing`);
    assert.ok(lesson.examples.some((example) => example.title === expected.example),
      `${lessonId}: worked example missing`);
    assert.ok(lesson.body.length >= 4, `${lessonId}: assembled body unexpectedly short`);
  }
});

test("Chapter 2 depth additions preserve conditional and Bayesian reasoning boundaries", () => {
  const conditional = byId.get("conditional");
  const independence = byId.get("conditional-independence");
  const total = byId.get("total-probability");
  const bayes = byId.get("bayes");

  assert.ok(conditional.body.some((p) => p.includes("not an independence assumption")));
  assert.ok(independence.body.some((p) => p.includes("under each hypothesis being compared")));
  assert.ok(total.body.some((p) => p.includes("unweighted average")));
  assert.ok(bayes.body.some((p) => p.includes("under both hypotheses")));
});


const foundationRequirements = {
  axioms: {
    body: "A probability space is a triple",
    formula: "Countable additivity",
    example: "A countable null set and an uncountable union",
  },
  "events-operations": {
    body: "The symmetric difference",
    formula: "Union bound",
    example: "Covariance of event indicators",
  },
  "random-permutations": {
    body: "factorial-moment formula",
    formula: "Factorial moments",
    example: "Why the fixed-point variance is one",
  },
};

test("foundational depth additions survive lesson assembly", () => {
  for (const [lessonId, expected] of Object.entries(foundationRequirements)) {
    const lesson = byId.get(lessonId);
    assert.ok(lesson, `missing lesson ${lessonId}`);
    assert.ok(lesson.body.some((paragraph) => paragraph.includes(expected.body)),
      `${lessonId}: foundational derivation missing`);
    assert.ok(lesson.formulas.some((formula) => formula.label === expected.formula),
      `${lessonId}: expected formula missing`);
    assert.ok(lesson.examples.some((example) => example.title === expected.example),
      `${lessonId}: worked example missing`);
  }
});

test("foundational additions preserve measure-theoretic and dependence caveats", () => {
  const axioms = byId.get("axioms");
  const events = byId.get("events-operations");
  const permutations = byId.get("random-permutations");

  assert.ok(axioms.body.some((p) => p.includes("uncountable union need not be")));
  assert.ok(axioms.formulas.some((f) => f.label === "Continuity from below"));
  assert.ok(events.body.some((p) => p.includes("No independence assumption is involved")));
  assert.ok(permutations.body.some((p) => p.includes("not (1/n)²")));
  assert.ok(permutations.body.some((p) => p.includes("Poisson(1) law")));
});


const tailBoundRequirements = {
  "concentration-inequalities": {
    body: "Cantelli's inequality is the one-sided variance bound",
    formula: "Cantelli",
    example: "A sharp one-sided variance bound",
  },
  "chernoff-hoeffding": {
    body: "For any t>0 for which the moment-generating function",
    formula: "Chernoff via the MGF",
    example: "Optimising a Poisson Chernoff bound",
  },
};

test("concentration and Chernoff depth additions survive lesson assembly", () => {
  for (const [lessonId, expected] of Object.entries(tailBoundRequirements)) {
    const lesson = byId.get(lessonId);
    assert.ok(lesson, `missing lesson ${lessonId}`);
    assert.ok(lesson.body.some((paragraph) => paragraph.includes(expected.body)),
      `${lessonId}: theorem assumptions or derivation missing`);
    assert.ok(lesson.formulas.some((formula) => formula.label === expected.formula),
      `${lessonId}: expected bound missing`);
    assert.ok(lesson.examples.some((example) => example.title === expected.example),
      `${lessonId}: worked derivation missing`);
  }
});

test("tail-bound additions distinguish assumptions and one-sided events", () => {
  const concentration = byId.get("concentration-inequalities");
  const chernoff = byId.get("chernoff-hoeffding");

  assert.ok(concentration.body.some((p) => p.includes("Cantelli's inequality")));
  assert.ok(concentration.body.some((p) => p.includes("independent variables")));
  assert.ok(chernoff.body.some((p) => p.includes("MGF is infinite")));
  assert.ok(chernoff.body.some((p) => p.includes("For a lower tail, use t<0")));
  assert.ok(chernoff.body.some((p) => p.toLowerCase().includes("without independence")));
});


const jointLawRequirements = {
  "joint-transformations": {
    body: "A many-to-one transformation requires summing contributions",
    formula: "Many-to-one scalar transform",
    example: "A many-to-one square transformation",
  },
  "sums-convolution": {
    body: "Convolution is a consequence of independence",
    formula: "Dependent-sum CDF",
    example: "Why dependence changes the sum law",
  },
};

test("joint transformation and convolution additions survive lesson assembly", () => {
  for (const [lessonId, expected] of Object.entries(jointLawRequirements)) {
    const lesson = byId.get(lessonId);
    assert.ok(lesson, `missing lesson ${lessonId}`);
    assert.ok(lesson.body.some((paragraph) => paragraph.includes(expected.body)),
      `${lessonId}: core derivation missing`);
    assert.ok(lesson.formulas.some((formula) => formula.label === expected.formula),
      `${lessonId}: expected formula missing`);
    assert.ok(lesson.examples.some((example) => example.title === expected.example),
      `${lessonId}: worked example missing`);
  }
});

test("joint-law additions preserve inverse-branch and dependence assumptions", () => {
  const transforms = byId.get("joint-transformations");
  const sums = byId.get("sums-convolution");

  assert.ok(transforms.body.some((p) => p.includes("every inverse branch")));
  assert.ok(transforms.body.some((p) => p.includes("product support")));
  assert.ok(sums.body.some((p) => p.includes("their joint law is needed")));
  assert.ok(sums.body.some((p) => p.includes("wherever the relevant expectations are finite")));
});


const stochasticProcessRequirements = {
  "markov-chain-analysis": {
    body: "For a finite irreducible chain with stationary distribution π, the mean first positive return time",
    formula: "Mean return time",
    example: "Mean return time from stationary mass",
  },
  "poisson-processes": {
    body: "A homogeneous Poisson process has N(0)=0",
    formula: "Conditional arrival times",
    example: "The third arrival time",
  },
  martingales: {
    body: "The full discrete-time definition has three parts",
    formula: "Bounded optional stopping",
    example: "Prove optional stopping for a bounded time",
  },
};

test("Markov, Poisson-process, and martingale depth additions survive lesson assembly", () => {
  for (const [lessonId, expected] of Object.entries(stochasticProcessRequirements)) {
    const lesson = byId.get(lessonId);
    assert.ok(lesson, `missing lesson ${lessonId}`);
    assert.ok(lesson.body.some((paragraph) => paragraph.includes(expected.body)),
      `${lessonId}: core theorem exposition missing`);
    assert.ok(lesson.formulas.some((formula) => formula.label === expected.formula),
      `${lessonId}: expected formula missing`);
    assert.ok(lesson.examples.some((example) => example.title === expected.example),
      `${lessonId}: worked derivation missing`);
  }
});

test("stochastic-process additions preserve theorem assumptions and boundary cases", () => {
  const markov = byId.get("markov-chain-analysis");
  const poisson = byId.get("poisson-processes");
  const martingales = byId.get("martingales");

  assert.ok(markov.body.some((p) => p.includes("periodicity or reducibility")));
  assert.ok(markov.body.some((p) => p.includes("Periodicity does not invalidate this expected-return identity")));
  assert.ok(markov.examples.some((example) => example.steps.some((step) => step.includes("periodic with period 2"))));
  assert.ok(markov.body.some((p) => p.includes("Detailed balance is a useful sufficient condition")));
  assert.ok(poisson.body.some((p) => p.includes("successive inter-arrival times are IID exponential")));
  assert.ok(poisson.body.some((p) => p.includes("second raw moment")));
  assert.ok(martingales.body.some((p) => p.includes("Uniform integrability")));
  assert.ok(martingales.body.some((p) => p.toLowerCase().includes("almost-sure finiteness")));
  assert.ok(martingales.body.some((p) => p.includes("{τ≤n}∈Fₙ")));
  assert.ok(martingales.body.some((p) => p.includes("E[M_T|F_S]=M_S")));
  assert.ok(martingales.body.some((p) => p.includes("upgrades this almost-sure convergence to L¹ convergence")));
  assert.ok(martingales.body.some((p) => p.includes("uniform-integrability condition is on the stopped sequence")));
  assert.ok(martingales.body.some((p) => p.includes("equality of unconditional expectations does not imply the conditional identity")));
  assert.ok(martingales.formulas.some((f) => f.label === "Stopping time"));
  assert.ok(martingales.formulas.some((f) => f.label === "Bounded optional sampling"));
  assert.ok(martingales.formulas.some((f) => f.label === "UI criterion for unbounded stopping"));
  const counterexample = martingales.examples.find((e) => e.title === "Constant means do not imply the martingale property");
  assert.ok(counterexample, "martingale lesson must work through the unconditional-mean counterexample");
  assert.ok(counterexample.steps.some((step) => step.includes("E[M₂|F₁]=0")));
  assert.ok(counterexample.steps.some((step) => step.includes("necessary but not sufficient")));
});


test("Bayesian inference teaches the derivation and dependence in posterior prediction", () => {
  const lesson = byId.get("bayesian-inference");
  assert.ok(lesson, "missing Bayesian inference lesson");
  assert.ok(lesson.body.some((p) => p.includes("multiplying p^(α−1)(1−p)^(β−1)")));
  assert.ok(lesson.body.some((p) => p.includes("Cov(Y₁,Y₂|D)=Var(p|D)")));
  assert.ok(lesson.body.some((p) => p.includes("Var(K|D)=E[Var(K|p,D)|D]")));
  assert.ok(lesson.body.some((p) => p.includes("Drift, changing populations")));
  assert.ok(lesson.formulas.some((f) => f.label === "Posterior predictive covariance"));
  assert.ok(lesson.formulas.some((f) => f.label === "Total-variance decomposition"));
  assert.ok(lesson.examples.some((e) => e.title === "Two future successes: integration versus plug-in"));
  assert.ok(lesson.body.some((p) => p.includes("Gamma–Poisson conjugacy")));
  assert.ok(lesson.body.some((p) => p.includes("negative-binomial predictive mass")));
  assert.ok(lesson.formulas.some((f) => f.label === "Gamma–Poisson posterior"));
  assert.ok(lesson.formulas.some((f) => f.label === "Gamma–Poisson predictive variance"));
  assert.ok(lesson.examples.some((e) => e.title === "Gamma–Poisson posterior prediction"));
});


test("expectation and variance teaches covariance geometry and dependence boundaries", () => {
  const lesson = byId.get("expectation-variance");
  assert.ok(lesson, "missing expectation-variance lesson");
  assert.ok(lesson.body.some((p) => p.includes("positive semidefinite")));
  assert.ok(lesson.body.some((p) => p.includes("zero covariance does not generally imply independence")));
  assert.ok(lesson.body.some((p) => p.includes("Var(ΣᵢIᵢ)")));
  assert.ok(lesson.formulas.some((f) => f.label === "Linear-form variance"));
  assert.ok(lesson.formulas.some((f) => f.label === "Indicator-count variance"));
  assert.ok(lesson.examples.some((e) => e.title === "Variance from a covariance matrix"));
  assert.ok(lesson.examples.some((e) => e.title === "Uncorrelated does not mean independent"));
});


test("generating-functions teaches PGF moments, random-sum composition, thinning, and transform limits", () => {
  const lesson = byId.get("generating-functions");
  assert.ok(lesson, "missing generating-functions lesson");
  assert.ok(lesson.body.some((p) => p.includes("factorial moments rather than ordinary moments")));
  assert.ok(lesson.body.some((p) => p.includes("finite on an open interval containing zero")));
  assert.ok(lesson.body.some((p) => p.includes("marginal transforms alone do not determine the transform of the sum")));
  assert.ok(lesson.body.some((p) => p.includes("Random sums are handled by composition")));
  assert.ok(lesson.body.some((p) => p.includes("Independent thinning is a different substitution")));
  assert.ok(lesson.formulas.some((f) => f.label === "PGF factorial moments"));
  assert.ok(lesson.formulas.some((f) => f.label === "Random-sum PGF"));
  assert.ok(lesson.formulas.some((f) => f.label === "Independent thinning"));
  assert.ok(lesson.formulas.some((f) => f.label === "Compound-Poisson PGF"));
  const compound = lesson.examples.find((e) => e.title === "A compound-Poisson total with random batch sizes");
  assert.ok(compound, "compound-Poisson worked example missing");
  assert.ok(compound.steps.some((step) => step.includes("4.4")));
  assert.ok(compound.steps.some((step) => step.includes("6.8")));
});
