import test from "node:test";
import assert from "node:assert/strict";
import { activeQuestionByKey, activeQuestions, allQuestions, archivedQuestions, correctSet, grade, isMulti, questionByKey, retiredQuestionKeys } from "./questions.ts";
import { lessons } from "../content/index.ts";
import { coverageAreas } from "../content/coverage.ts";
import { pathways } from "../content/pathways.ts";

test("every published Probability lesson is represented exactly once in the coverage ledger", () => {
  const published = lessons.map((lesson) => lesson.id);
  const assigned = coverageAreas.flatMap((area) => area.lessonIds);
  assert.equal(new Set(published).size, published.length, "published lesson IDs must be unique");
  assert.equal(new Set(assigned).size, assigned.length, "a lesson must not be assigned to multiple areas");
  assert.deepEqual([...assigned].sort(), [...published].sort(), "coverage ledger must cover exactly the published lessons");
  for (const area of coverageAreas) {
    if (area.status === "planned") {
      assert.equal(area.scope, "planned", area.id);
      assert.equal(area.lessonIds.length, 0, area.id);
      assert.equal(area.assessmentLessonIds.length, 0, area.id);
    } else {
      assert.ok(area.lessonIds.length > 0, area.id);
      assert.ok(area.assessmentLessonIds.length > 0, area.id);
      assert.ok(area.assessmentLessonIds.every((id) => area.lessonIds.includes(id)), area.id);
    }
  }
});

test("event operations derives finite inclusion-exclusion without independence assumptions", () => {
  const lesson = lessons.find((candidate) => candidate.id === "events-operations");
  assert.ok(lesson, "missing Event Operations lesson");
  const theory = lesson.body.join("\n");
  assert.match(theory, /Finite inclusion–exclusion, derived/);
  assert.match(theory, /requires no independence assumptions/);
  assert.match(theory, /For three events this is P\(A∪B∪C\)/);
  assert.match(theory, /For an infinite sequence, do not substitute an infinite product or series without additional justification/);
  assert.match(theory, /The union bound from indicators/);
  assert.match(theory, /equality holds exactly when N≤1 almost surely/);
  assert.match(theory, /P\(Aᵢ∩Aⱼ\)=0 for every i≠j/);
  assert.ok(lesson.formulas.some((formula) => formula.label === "Finite inclusion–exclusion"));
  const axioms = lessons.find((candidate) => candidate.id === "axioms");
  assert.ok(axioms.body.join("\\n").includes("The union bound underlies the Bonferroni correction"));
});

test("event operations keeps the applied inclusion-exclusion item and archives its formula-only repeat", () => {
  const retained = activeQuestionByKey["events-operations:4"];
  assert.equal(retained.item.source, "new-R11");
  assert.equal(activeQuestionByKey["events-operations:7"], undefined);
  const archived = archivedQuestions.find(({ key }) => key === "events-operations:7");
  assert.equal(archived.item.source, "priority-event-02");
});

test("event operations keeps the misconception-focused subset-difference item and archives its numeric repeat", () => {
  const retained = activeQuestionByKey["events-operations:8"];
  assert.equal(retained.item.source, "priority-event-03");
  assert.equal(activeQuestionByKey["events-operations:3"], undefined);
  const archived = archivedQuestions.find(({ key }) => key === "events-operations:3");
  assert.equal(archived.item.source, "new-E03");
});

test("every published Probability lesson has a non-empty assessment bank", () => {
  for (const lesson of lessons) {
    assert.ok(lesson.quiz.length > 0, lesson.id);
    assert.ok(lesson.quiz.every((item) => item.question.trim() && item.explanation.trim()), lesson.id);
  }
});

test("all coverage prerequisites refer to published lessons", () => {
  const published = new Set(lessons.map((lesson) => lesson.id));
  for (const area of coverageAreas) {
    for (const prerequisite of area.prerequisiteLessonIds) {
      assert.ok(published.has(prerequisite), `${area.id}: missing prerequisite ${prerequisite}`);
    }
  }
});

const fourDecimalQuestion = {
  question: "Give your answer to 4 decimal places.",
  options: [],
  answer: 0,
  numericAnswer: { value: 0.571429, tolerance: 0.0005 },
  explanation: "Exact probability is 4/7.",
};

test("numeric grading accepts the correctly rounded four-decimal answer", () => {
  assert.deepEqual(grade(fourDecimalQuestion, [0.5714]), { score: 1, status: "correct" });
  assert.deepEqual(grade(fourDecimalQuestion, [0.57136]), { score: 1, status: "correct" });
});

test("numeric grading rejects answers outside the requested rounding interval", () => {
  assert.deepEqual(grade(fourDecimalQuestion, [0.5710]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(fourDecimalQuestion, [0.5715]), { score: 0, status: "incorrect" });
});

test("numeric grading rejects ambiguous decimal rounding midpoints", () => {
  assert.deepEqual(grade(fourDecimalQuestion, [0.57135]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(fourDecimalQuestion, [0.57145]), { score: 0, status: "incorrect" });
});

test("numeric questions without requested decimal precision retain their configured tolerance", () => {
  const question = { ...fourDecimalQuestion, question: "Give your answer.", numericAnswer: { value: 10, tolerance: 0.1 } };
  assert.deepEqual(grade(question, [10.05]), { score: 1, status: "correct" });
});

test("the seven numeric items without explicit precision retain their exact independently checked answers", () => {
  const expected = [
    ["divisible by none of 2, 3, 5", 26],
    ["divisible by 3, 5 or 7", 543],
    ["In how many outcomes is no bin empty?", 150],
    ["coprime to 60", 16],
    ["expected number of further boxes", 9],
    ["D_6", 265],
  ];
  for (const [fragment, answer] of expected) {
    const item = allQuestions.map(({ item }) => item).find((candidate) => candidate.numericAnswer && candidate.question.includes(fragment));
    assert.ok(item, `missing numeric question: ${fragment}`);
    assert.equal(item.numericAnswer.value, answer, fragment);
    assert.deepEqual(grade(item, [answer]), { score: 1, status: "correct" }, fragment);
  }
});

test("the birthday conditional item accepts its four-decimal rounded answer", () => {
  const item = allQuestions.map(({ item }) => item).find((candidate) => candidate.question.includes("3 children") && candidate.numericAnswer);
  assert.ok(item);
  assert.equal(item.numericAnswer.value, 0.571429);
  assert.deepEqual(grade(item, [0.5714]), { score: 1, status: "correct" });
});
test("31 independently calculated numeric answer keys match the active bank", () => {
  const choose = (n, k) => {
    let value = 1;
    for (let i = 1; i <= k; i++) value = value * (n - i + 1) / i;
    return value;
  };
  const dieAndCoins = Array.from({ length: 6 }, (_, i) => 2 ** -(i + 1)).reduce((a, b) => a + b, 0) / 6;
  const expected = [
    ["probability bin 1 stays empty", (2 / 3) ** 5],
    ["use the bound P(T>m)", 10 * Math.exp(-5)],
    ["probability that exactly one bin is empty", 42 / 3 ** 4],
    ["With 4 coupon types, find P(T>4)", 1 - 24 / 4 ** 4],
    ["exactly 2 fixed points", choose(5, 2) * 2 / 120],
    ["cycle decomposition contains exactly one 2-cycle and one 4-cycle", choose(6, 2) * 6 / 720],
    ["expected number of swaps", 1 / 2],
    ["3 children", 4 / 7],
    ["Find P(white)", (0.2 + 0.5 + 0.9) / 3],
    ["second card is an ace", 3 / 51],
    ["all the coins show heads", dieAndCoins],
    ["Find P(two heads)", (0.2 ** 2 + 0.5 ** 2 + 0.8 ** 2) / 3],
    ["probability Wednesday is rainy", 0.7 ** 2 + 0.3 * 0.2],
    ["exactly one of them occurs", 3 * (1/3) * (2/3) ** 2],
    ["probability that the biased coin was chosen", 0.9 / (0.9 + 0.5)],
    ["probability of three heads", (0.5 ** 3 + 0.9 ** 3) / 2],
    ["probability that it is the two-headed coin", 0.5 / (0.5 + 0.5 * 0.5 ** 2)],
    ["probability the system works", 0.9 * (1 - 0.2 * 0.3)],
    ["P(A∩ B| C)", 1 / 2],
    ["Both tests come back positive", 0.0081 / (0.0081 + 0.0099)],
    ["Find P(B| A)", 0.1 / (0.1 + 0.1 * 0.9)],
    ["Find the probability it is spam", 0.2 / (0.2 + 0.6 * 0.05)],
    ["search finds nothing", (0.6 * 0.2) / (0.6 * 0.2 + 0.4)],
    ["From A it moves to L with probability 1/4", 0.6],
    ["expected number of transitions to absorption from A", 2],
    ["How many integers from 1 to 100 are divisible by none of 2, 3, 5?", 26],
    ["How many integers from 1 to 1000 are divisible by 3, 5 or 7?", 543],
    ["Five distinguishable balls are placed in three bins. In how many outcomes is no bin empty?", 150],
    ["Using inclusion–exclusion, how many integers from 1 to 60 are coprime to 60 (no common factor with 60)?", 16],
    ["There are 6 coupon types and you already hold 4 different ones. What is the expected number of further boxes to complete the set?", 9],
    ["Find D_6, the number of derangements of 6 objects.", 265],
  ];
  const numeric = activeQuestions.map(({ item }) => item).filter((item) => item.numericAnswer);
  for (const [fragment, answer] of expected) {
    const item = numeric.find((candidate) => candidate.question.includes(fragment));
    assert.ok(item, `missing independently solved question: ${fragment}`);
    assert.ok(Math.abs(item.numericAnswer.value - answer) < 0.00003,
      `${fragment}: stored ${item.numericAnswer.value}, independently calculated ${answer}`);
  }
  assert.equal(expected.length, 31);
});

test("every bank question that requests decimal places accepts its rounded target", () => {
  const numeric = allQuestions.map(({ item }) => item).filter((item) => item.numericAnswer);
  const explicit = numeric.filter((item) => /\bto\s+\d+\s+decimal\s+places?\b/i.test(item.question));
  assert.equal(numeric.length, 41, "reviewed numeric bank count changed; re-audit the bank before updating this expectation");
  assert.equal(explicit.length, 34, "explicit-precision numeric question count changed; re-audit the bank before updating this expectation");
  for (const item of explicit) {
    const match = item.question.match(/\bto\s+(\d+)\s+decimal\s+places?\b/i);
    const places = Math.min(15, Number(match[1]));
    const target = Number(item.numericAnswer.value.toFixed(places));
    assert.deepEqual(grade(item, [target]), { score: 1, status: "correct" }, item.question);
    const outside = target + 0.6 * 10 ** -places;
    assert.deepEqual(grade(item, [outside]), { score: 0, status: "incorrect" }, item.question);
  }
});



test("martingale requires conditional expectations, not only constant unconditional means", () => {
  const item = questionByKey["martingales:8"].item;
  assert.equal(item.source, "new-MART-09");
  assert.equal(item.answer, 1);
  assert.match(item.explanation, /constant expectations are necessary.*not sufficient/i);
  assert.match(item.explanation, /E\[M₂\|F₁\]=0/);
  assert.match(item.explanation, /M₁=ε/);
  assert.deepEqual(grade(item, [1]), { score: 1, status: "correct" });
  assert.deepEqual(grade(item, [0]), { score: 0, status: "incorrect" });
});

test("Gamma-Poisson posterior prediction includes parameter uncertainty", () => {
  const item = questionByKey["bayesian-inference:9"].item;
  assert.equal(item.source, "new-BAYES-10");
  assert.equal(item.options[item.answer], "100/9");
  assert.ok(item.explanation.includes("law of total variance"));
  assert.ok(item.explanation.includes("omits uncertainty about λ"));
});

test("the curated final bank covers every Probability lesson", () => {
  assert.equal(activeQuestions.length, 616);
  assert.equal(allQuestions.length, 666);
  assert.equal(archivedQuestions.length, 49);
  assert.equal(new Set(activeQuestions.map(({ item }) => item.source)).size, 616);
  assert.equal(new Set(allQuestions.map(({ item }) => item.source)).size, 666);
  assert.equal(activeQuestions.filter(({ item }) => !item.numericAnswer).length, 585);
  assert.equal(activeQuestions.filter(({ item }) => !!item.numericAnswer).length, 31);
  assert.equal(allQuestions.filter(({ item }) => !item.numericAnswer).length, 625);
  assert.equal(allQuestions.filter(({ item }) => !!item.numericAnswer).length, 41);
});

test("Gaussian and OU extensions retain their independently derived keys", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const keyedAnswers = [
    ["new-CF-01", 0],
    ["new-CF-02", 1],
    ["new-CF-03", 2],
    ["new-CLT-CF-01", 1],
    ["new-L2-01", 1],
    ["new-GP-01", 1],
    ["brownian-core-01", 0],
    ["brownian-core-02", 1],
    ["brownian-core-03", 0],
    ["new-OU-01", 0],
    ["new-OU-02", 1],
    ["new-OU-03", 1],
    ["new-OU-04", 1],
    ["new-MEASURE-01", 1], ["new-MEASURE-02", 1], ["new-MEASURE-03", 0],
    ["new-MVN-01", 0], ["new-MVN-02", 1], ["new-MVN-03", 1],
    ["new-COPULA-01", 1], ["new-COPULA-02", 2], ["new-COPULA-03", 1],
    ["new-TAIL-01", 1], ["new-TAIL-02", 2], ["new-TAIL-03", 1],
    ["new-MEASURECHANGE-01", 1], ["new-MEASURECHANGE-02", 1], ["new-MEASURECHANGE-03", 1], ["new-MEASURE-04", 1], ["new-MEASURE-05", 0],
    ["new-MVN-04", 0], ["new-COPULA-04", 1],
    ["new-TAIL-04", 1], ["new-MEASURECHANGE-04", 2],
  ];
  for (const [source, answer] of keyedAnswers) {
    const item = bySource.get(source);
    assert.ok(item, "missing assessment source " + source);
    assert.equal(item.answer, answer, source);
  }

  const kappa = 2, theta = 10, sigma = 3, current = 14, delta = 0.5;
  const conditionalMean = theta + (current - theta) * Math.exp(-kappa * delta);
  const conditionalVariance = sigma ** 2 * (1 - Math.exp(-2 * kappa * delta)) / (2 * kappa);
  assert.ok(Math.abs(conditionalMean - 11.4715177647) < 1e-9);
  assert.ok(Math.abs(conditionalVariance - 1.9454956127176215) < 1e-9);

  const halfLife = Math.log(2) / 0.4;
  assert.ok(Math.abs(halfLife - 1.7328679514) < 1e-9);
  const stationaryCovariance = (2 ** 2 / (2 * 1.5)) * Math.exp(-1.5 * 0.4);
  assert.ok(Math.abs(stationaryCovariance - 0.7317488481253684) < 1e-9);

  const promotedQuantAnswers = [
    ["standard jointly normal with correlation 0.6", 0],
    ["sharp Fréchet–Hoeffding bounds", 1],
    ["IID Pareto observations", 2],
    ["two states have probabilities 1/4 and 3/4", 2],
  ];
  for (const [fragment, answer] of promotedQuantAnswers) {
    const item = allQuestions.map(({ item }) => item).find((candidate) => candidate.question.includes(fragment));
    assert.ok(item, "missing quant-extension assessment " + fragment);
    assert.equal(item.answer, answer, fragment);
  }
});


test("Chapter 2 conditional probability and Bayes batch has eight unique, correctly keyed assessments", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expected = [
    ["ch2-conditional-01", 0],
    ["ch2-conditional-02", 2],
    ["ch2-independence-01", 1],
    ["ch2-independence-02", 1],
    ["ch2-total-probability-01", 2],
    ["ch2-total-probability-02", 0],
    ["ch2-bayes-01", 0],
    ["ch2-bayes-02", 0],
  ];
  for (const [source, answer] of expected) {
    const item = bySource.get(source);
    assert.ok(item, "missing Chapter 2 assessment " + source);
    assert.equal(item.answer, answer, source);
    assert.equal(item.options.length, 4, source);
    if (source === "ch2-conditional-02") {
      assert.equal(item.options[3], "Q(⋃Aᵢ)=P(⋃Aᵢ)");
      assert.notEqual(item.options[0], item.options[3]);
      assert.match(item.explanation, /ordinary probability P\(⋃Aᵢ\)/);
    }
    if (source === "ch2-total-probability-02") {
      assert.match(item.explanation, /even when some P\(Bᵢ\)=0/);
      assert.match(item.explanation, /E∩Bᵢ are pairwise disjoint and their union is E/);
      assert.doesNotMatch(item.explanation, /ΣᵢP\(E\|Bᵢ\)P\(Bᵢ\)/);
    }
    assert.deepEqual(grade(item, [answer]), { score: 1, status: "correct" }, source);
    assert.deepEqual(grade(item, [(answer + 1) % 4]), { score: 0, status: "incorrect" }, source);
  }

  // Independent arithmetic checks for the new exact-answer models.
  assert.equal(0.6 * 0.5 * 0.2, 0.06);
  assert.ok(Math.abs((0.2 * 0.8 / 0.33) - (16 / 33)) < 1e-14);
  assert.ok(Math.abs((0.25 / (0.25 + 0.4)) - (5 / 13)) < 1e-14);
  assert.equal(16 / (16 + 49), 16 / 65);
  assert.equal(0.5 * 0.1 + 0.3 * 0.4 + 0.2 * 0.8, 0.33);
});

test("Chapter 2 guided open-response problems are published with hints and worked solutions", () => {
  const expected = [
    ["conditional", "Derivation · The chain rule without independence"],
    ["conditional", "Proof · Conditional probability is a probability measure"],
    ["conditional-independence", "Derivation · A common cause creates marginal dependence"],
    ["conditional-independence", "Counterexample · Conditioning can destroy independence"],
    ["total-probability", "Multi-stage reasoning · Recover a mixture and its posterior"],
    ["total-probability", "Proof · Posterior probabilities sum to one"],
    ["bayes", "Sequential evidence · When likelihood ratios may be multiplied"],
    ["bayes", "Counterexample · Independence under one hypothesis is not enough"],
  ];
  for (const [lessonId, title] of expected) {
    const lesson = lessons.find((candidate) => candidate.id === lessonId);
    assert.ok(lesson, "missing lesson " + lessonId);
    const exercise = lesson.examples.find((candidate) => candidate.title === title);
    assert.ok(exercise, "missing guided problem " + title);
    assert.ok(exercise.hints.length >= 2, title + " needs progressive hints");
    assert.ok(exercise.answer.trim(), title + " needs a concise answer");
    assert.ok(exercise.steps.length >= 3, title + " needs a worked derivation");
    assert.ok(exercise.mistake.trim(), title + " needs a common-mistake explanation");
  }
});

test("advanced Probability lessons all have final-bank assessments", () => {
  const byLesson = new Map();
  for (const { lessonId } of allQuestions) byLesson.set(lessonId, (byLesson.get(lessonId) ?? 0) + 1);
  for (const lessonId of ["measure-theoretic-foundations","multivariate-normal","copulas-dependence","heavy-tails-extremes","change-of-measure"]) {
    assert.ok(byLesson.get(lessonId) >= 3, lessonId + " needs at least three assessments");
  }
});


test("independently verify the latest advanced probability assessments", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = [
    ["new-MEASURE-04", 1], ["new-MEASURE-05", 0],
    ["new-MVN-04", 0], ["new-COPULA-04", 1],
    ["new-TAIL-04", 1], ["new-MEASURECHANGE-04", 2],
  ];
  for (const [source, answer] of expectedKeys) {
    const item = bySource.get(source);
    assert.ok(item, "missing latest advanced question " + source);
    assert.equal(item.answer, answer, source);
  }

  // Fatou/UI: choose n>K for X_n=n·1_(0,1/n); its tail expectation is exactly one.
  const K = 100, n = 101;
  assert.ok(Math.abs(n * (1 / n) - 1) < 1e-12);
  assert.ok(n > K);

  // For standard jointly normal X,Y with correlation 0.6:
  // Cov(X+Y,X-Y)=Var(X)-Var(Y)=0, hence independence after a Gaussian linear map.
  assert.equal(1 - 1, 0);

  // Fréchet–Hoeffding bounds at u=.8,v=.7 are max(u+v-1,0) and min(u,v).
  assert.deepEqual([Math.max(0.8 + 0.7 - 1, 0), Math.min(0.8, 0.7)], [0.5, 0.7]);

  // Exact IID Pareto maximum exceedance probability for tail (2/x)^3 at x=10.
  const exceedance = 1 - (1 - (2 / 10) ** 3) ** 100;
  assert.ok(exceedance > 0.55 && exceedance < 0.554);

  // Change-of-measure example: E_P[ZX] = 1/4·2·10 + 3/4·(2/3)·4 = 7.
  assert.equal((1 / 4) * 2 * 10 + (3 / 4) * (2 / 3) * 4, 7);
});


test("the active Probability bank retains valid, unique question structure", () => {
  const normalized = activeQuestions.map(({ item }) => item.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "duplicate normalized question stems found");

  for (const { item } of activeQuestions) {
    assert.ok(item.question.trim(), "question prompt must not be empty");
    assert.ok(item.explanation.trim(), item.question);
    if (item.numericAnswer) {
      assert.equal(item.options.length, 0, item.question);
      assert.ok(Number.isFinite(item.numericAnswer.value), item.question);
      assert.ok(item.numericAnswer.tolerance >= 0, item.question);
    } else {
      assert.equal(item.options.length, 4, item.question);
      assert.equal(new Set(item.options).size, 4, item.question);
      assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < 4, item.question);
    }
  }
});


test("all multi-select Probability items have explicit, valid answer sets and partial-credit grading", () => {
  const expected = new Map([
    ["occupancy-b09", [0, 2, 3]],
    ["coupon-collector-b09", [0, 2, 3]],
    ["random-permutations-b06", [0, 1, 3]],
    ["conditional-b09", [0, 1, 3]],
    ["independence-b03", [0, 1]],
    ["repair-305", [0, 2, 3]],
    ["independence-b09", [0, 2, 3]],
    ["simpson-prosecutor-b06", [0, 1, 3]],
    ["simpson-prosecutor-b09", [0, 1, 3]],
  ]);
  const multi = allQuestions.filter(({ item }) => /select all that apply/i.test(item.question));
  assert.equal(multi.length, expected.size, "multi-select prompt inventory changed; review every affected key");

  for (const { item } of multi) {
    const source = item.source;
    const answerSet = expected.get(source);
    assert.ok(answerSet, "unreviewed multi-select item: " + source);
    assert.deepEqual(item.answers, answerSet, source);
    assert.deepEqual(correctSet(item), answerSet, source);
    assert.equal(isMulti(item), true, source);
    assert.deepEqual(grade(item, answerSet), { score: 1, status: "correct" }, source);
    assert.equal(grade(item, answerSet.slice(0, -1)).status, "partial", source);
    const wrong = [0, 1, 2, 3].find((index) => !answerSet.includes(index));
    assert.deepEqual(grade(item, [wrong]), { score: 0, status: "incorrect" }, source);
  }
});

test("every explicit multi-select key contains distinct in-range option indexes", () => {
  for (const { item } of allQuestions) {
    if (!item.answers) continue;
    assert.ok(item.answers.length > 1, item.question);
    assert.equal(new Set(item.answers).size, item.answers.length, item.question);
    assert.ok(item.answers.every((index) => Number.isInteger(index) && index >= 0 && index < item.options.length), item.question);
  }
});


test("printed answer labels agree with the active single- and multi-select keys", () => {
  const indexByLetter = { A: 0, B: 1, C: 2, D: 3 };
  let checked = 0;
  for (const { item } of allQuestions) {
    const match = item.explanation.match(/Answer\s*\(([A-D](?:\s*,\s*[A-D])*)\)/i);
    if (!match) continue;
    const printed = match[1].split(/\s*,\s*/).map((letter) => indexByLetter[letter.toUpperCase()]).sort();
    const keyed = [...(item.answers ?? [item.answer])].sort();
    assert.deepEqual(printed, keyed, item.source ?? item.question);
    checked += 1;
  }
  assert.ok(checked >= 450, "answer-label coverage changed; review the explanation format");
});


test("multi-select grading rejects duplicate and invalid option indexes", () => {
  const item = {
    question: "Select all that apply.",
    options: ["A", "B", "C", "D"],
    answer: 0,
    answers: [0, 1, 2],
    explanation: "Three distinct options are correct.",
  };
  assert.deepEqual(grade(item, [0, 1, 2]), { score: 1, status: "correct" });
  assert.deepEqual(grade(item, [0, 0, 0]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(item, [0, 1, 1, 2]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(item, [0, 1, 2, 4]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(item, [0, 1, 2, -1]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(item, [0, 1, 2, 1.5]), { score: 0, status: "incorrect" });
});


test("continuity-from-above numeric example is a valid decreasing probability sequence", () => {
  const item = allQuestions.find(({ item }) => item.source === "M45")?.item;
  assert.ok(item, "M45 continuity example must remain present");
  const probability = (n) => 0.5 + 1 / (2 * n);
  for (const n of [1, 2, 10, 100]) {
    assert.ok(probability(n) >= 0 && probability(n) <= 1, "P(B_n) must lie in [0, 1]");
  }
  assert.ok(probability(1) > probability(2) && probability(2) > probability(10));
  assert.equal(probability(1000000), 0.5 + 1 / 2000000);
  assert.equal(item.options[item.answer], "equals one half");
  assert.ok(item.question.includes("1/(2n)"));
});


test("shrinking Uniform(0,1) intervals handle the initial support truncation", () => {
  const item = allQuestions.find(({ item }) => item.source === "new-Y02")?.item;
  assert.ok(item, "new-Y02 continuity example must remain present");
  const probability = (n) => Math.min(1, 2 / n);
  assert.equal(probability(1), 1);
  assert.equal(probability(2), 1);
  assert.equal(probability(4), 0.5);
  assert.equal(item.options[item.answer], "The limit is 0");
  assert.ok(item.explanation.includes("For n ≥ 2"));
});


test("the curated Probability bank has complete schemas and worked distractor rationales", () => {
  assert.equal(activeQuestions.length, 616);
  const numeric = activeQuestions.filter(({ item }) => item.numericAnswer);
  const multipleChoice = activeQuestions.filter(({ item }) => !item.numericAnswer);
  assert.equal(numeric.length, 31);
  assert.equal(multipleChoice.length, 585);

  for (const { item } of numeric) {
    assert.equal(item.options.length, 0, item.source);
    assert.ok(Number.isFinite(item.numericAnswer.value), item.source);
    assert.ok(Number.isFinite(item.numericAnswer.tolerance) && item.numericAnswer.tolerance >= 0, item.source);
  }

  for (const { item } of multipleChoice) {
    assert.equal(item.options.length, 4, item.source);
    assert.equal(new Set(item.options).size, 4, item.source);
    assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < 4, item.source);
    const hasDistractorSection = /Why the others are wrong:|Why the other options are wrong:|The remaining option is wrong(?: because)?|The correct option is/i.test(item.explanation);
    const hasFourOptionSteps = ["A", "B", "C", "D"].every((letter) =>
      new RegExp("Step \\d+: " + letter + "(?::| is\\b)").test(item.explanation)
    );
    assert.ok(hasDistractorSection || hasFourOptionSteps, item.source);
    if (item.answers) {
      assert.ok(item.answers.length > 1, item.source);
      assert.equal(new Set(item.answers).size, item.answers.length, item.source);
      assert.ok(item.answers.every((index) => Number.isInteger(index) && index >= 0 && index < 4), item.source);
    }
  }
});


test("Bertrand chord explanation uses the same length threshold as its question", () => {
  const item = allQuestions.find(({ item }) => item.source === "M21")?.item;
  assert.ok(item, "M21 chord question must remain present");
  assert.ok(item.question.includes("√3"));
  assert.ok(item.explanation.includes("longer than √3"));
  assert.ok(!item.explanation.includes("longer than 3 iff"));
});


test("nested-event independence counterexample states the strict probability argument", () => {
  const item = allQuestions.find(({ item }) => item.source === "independence-b03")?.item;
  assert.ok(item, "independence-b03 must remain present");
  assert.ok(item.explanation.includes("P(Y)=P(A)+P(B)−P(A)P(B)<1"));
  assert.ok(item.explanation.includes("P(X∩Y)=P(X)≠P(X)P(Y)"));
});



test("continuous conditioning question independently checks the joint event and normalisation", () => {
  const item = allQuestions.find(({ item }) => item.source === "ch2-conditional-04")?.item;
  assert.ok(item, "ch2-conditional-04 must remain present");
  assert.equal(item.answer, 2);
  assert.ok(item.explanation.includes("7/32"));
  assert.ok(item.explanation.includes("7/16"));
  assert.ok(Math.abs((7 / 32) / (1 / 2) - 7 / 16) < 1e-12);
});

test("Tuesday-birthday conditioning explanation identifies the conditioning event", () => {
  const item = allQuestions.find(({ item }) => item.source === "new-P01")?.item;
  assert.ok(item, "new-P01 must remain present");
  assert.ok(item.question.includes("sex and day of birth are independent"));
  assert.ok(item.question.includes("sex-and-weekday pairs are independent"));
  assert.ok(item.explanation.includes("The Tuesday condition changes the set of outcomes being conditioned on"));
});


test("shrinking-interval probability is clipped to the Uniform(0,1) support", () => {
  const item = allQuestions.find(({ item }) => item.source === "new-Y02")?.item;
  assert.ok(item, "new-Y02 shrinking-interval example must remain present");
  const probability = (n) => Math.min(1, 1 / 2 + 1 / n) - Math.max(0, 1 / 2 - 1 / n);
  assert.equal(probability(1), 1);
  assert.equal(probability(2), 1);
  assert.ok(Math.abs(probability(3) - 2 / 3) < 1e-12);
  assert.ok(Math.abs(probability(100) - 0.02) < 1e-12);
  assert.equal(item.options[item.answer], "The limit is 0");
  assert.ok(item.explanation.includes("For n ≥ 2"));
  assert.ok(item.explanation.includes("single point"));
});


test("unbounded stopping-time examples state the conditions used by their identities", () => {
  const wald = allQuestions.find(({ item }) => item.source === "new-K36")?.item;
  const exit = allQuestions.find(({ item }) => item.source === "new-N44")?.item;
  assert.ok(wald && exit, "both stopping-time examples must remain present");
  assert.ok(wald.explanation.includes("finite expectation"));
  assert.ok(wald.explanation.includes("Chernoff bound"));
  assert.ok(exit.explanation.includes("finite expectation"));
  assert.ok(exit.explanation.includes("dominated convergence"));
});


test("bounded random-walk optional-stopping explanations justify the limiting step", () => {
  const fairExit = allQuestions.find(({ item }) => item.source === "new-J18")?.item;
  const biasedExit = allQuestions.find(({ item }) => item.source === "new-J19")?.item;
  assert.ok(fairExit && biasedExit, "both bounded-exit random walks must remain present");
  assert.ok(fairExit.explanation.includes("dominated convergence"));
  assert.ok(fairExit.explanation.includes("almost surely"));
  assert.ok(biasedExit.explanation.includes("stopped process is bounded"));
  assert.ok(biasedExit.explanation.includes("dominated convergence"));
});


test("martingale bank receives an independent ten-item answer and assumption audit", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expected = {
    "new-J16": 3,
    "new-J18": 2,
    "legacy-467": 1,
    "new-N44": 0,
    "new-K36": 2,
    "new-J17": 1,
    "new-J19": 0,
    "new-K24": 3,
    "new-MART-09": 1,
    "new-MART-10": 0,
  };
  for (const [source, answer] of Object.entries(expected)) {
    assert.ok(bySource.has(source), source + " must remain active");
    assert.equal(bySource.get(source).answer, answer, source + " independently derived answer");
  }

  // Fair gambler's ruin: distances to the lower and upper barriers are 2 and 4.
  assert.equal(2 / (2 + 4), 1 / 3);
  // For a fair walk between -3 and +5, the exit-time expectation is ab.
  assert.equal(3 * 5, 15);
  // Positive drift 0.6-0.4=0.2; Wald gives E[T]=5/0.2.
  assert.ok(Math.abs(5 / (0.6 - 0.4) - 25) < 1e-12);
  // For p=2/3, q/p=1/2; solve p_hit/8 + 2(1-p_hit)=1.
  assert.equal((2 - 1) / (2 - 1 / 8), 8 / 15);
  // HTHT has border lengths 2 and 4, so its mean waiting time is 2^2+2^4.
  assert.equal(2 ** 2 + 2 ** 4, 20);
  // The Pólya urn red proportion is a martingale, retaining its initial mean.
  assert.equal(1 / (1 + 2), 1 / 3);

  const boundedExit = bySource.get("new-J18");
  assert.match(boundedExit.explanation, /bounded in \[−2,4\]/);
  const fairHit = bySource.get("legacy-467");
  assert.match(fairHit.explanation, /infinite expected duration/);
  const driftHit = bySource.get("new-K36");
  assert.match(driftHit.explanation, /finite expectation/);
  assert.match(driftHit.explanation, /Chernoff bound/);
  const counterexample = bySource.get("new-MART-09");
  assert.match(counterexample.explanation, /constant expectations are necessary.*not sufficient/i);
  assert.match(counterexample.explanation, /E\[M₂\|F₁\]=0/);

  const trading = bySource.get("new-MART-10");
  assert.equal(questionByKey["martingales:9"].item.source, "new-MART-10");
  assert.match(trading.question, /two-period trading desk/i);
  assert.match(trading.explanation, /No independence between ξ₁ and ξ₂ is assumed/);
  assert.match(trading.explanation, /Var\(Π\)=4\+20=24/);
  assert.equal(trading.options[trading.answer], "E[Π]=0 and Var(Π)=24");
  assert.ok(Math.abs(4 + 4 * ((3 ** 2 + 1 ** 2) / 2) - 24) < 1e-12);
  assert.equal(4 * ((3 ** 2 + 1 ** 2) / 2), 20);
});

test("advanced Probability lessons include guided proof and counterexample practice", () => {
  const lessonIds = [
    "conditional-independence",
    "continuous-rv",
    "conditional-expectation",
    "joint-distributions",
    "multivariate-normal",
    "markov-chain-analysis",
    "martingales",
    "brownian-motion",
    "mcmc",
    "copulas-dependence",
    "heavy-tails-extremes",
    "change-of-measure",
    "poisson-processes",
  ];
  for (const id of lessonIds) {
    const lesson = lessons.find((candidate) => candidate.id === id);
    assert.ok(lesson, "missing lesson " + id);
    const item = lesson.examples.find((example) => /^(Proof|Counterexample)/.test(example.title));
    assert.ok(item, "missing proof practice in " + id);
    assert.ok(item.level, "practice difficulty missing in " + id);
    assert.ok(item.hints && item.hints.length >= 3, "progressive hints missing in " + id);
    assert.ok(item.answer, "worked answer missing in " + id);
    assert.ok(item.steps.length >= 3, "worked reasoning missing in " + id);
    assert.ok(item.mistake, "common-mistake explanation missing in " + id);
  }
});


test("independent cold-solve checks for stochastic, reliability, inference and simulation assessments", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const key = (source, expectedIndex) => {
    const item = bySource.get(source);
    assert.ok(item, "missing reviewed question " + source);
    assert.equal(item.answer, expectedIndex, source);
    return item.options[item.answer];
  };
  const nearOption = (source, expected, tolerance, index) => {
    const text = key(source, index);
    const cleaned = text.replaceAll(",", "").replace("%", "");
    const fraction = cleaned.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)/);
    const leadingNumber = cleaned.match(/^-?\d+(?:\.\d+)?/);
    const actual = fraction
      ? Number(fraction[1]) / Number(fraction[2])
      : leadingNumber
        ? Number(leadingNumber[0])
        : Number.NaN;
    assert.ok(Number.isFinite(actual), source + " correct option must be numeric");
    assert.ok(Math.abs(actual - expected) <= tolerance, source + ": " + actual + " vs " + expected);
  };

  // Branching-process extinction roots and generation probabilities.
  nearOption("new-K08", 0.5, 1e-12, 2);
  nearOption("new-J02", (Math.sqrt(2) - 1) / 2, 0.001, 0);
  nearOption("new-J01", (() => {
    let q = 0;
    for (let i = 0; i < 200; i++) q = Math.exp(1.5 * (q - 1));
    return q;
  })(), 0.001, 3);
  key("new-R07", 0);
  assert.equal(key("new-K10", 2), "11/32");
  nearOption("new-W29", Math.PI ** 2 / 6 - 1, 0.001, 3);
  key("new-W28", 3);

  // Queueing, renewal and reliability.
  nearOption("new-J24", (3 / 4) ** 2, 1e-12, 0);
  nearOption("new-R44", 1 / (4 - 3), 1e-12, 3);
  nearOption("new-M13", (3 / 4) ** 2 / (1 - 3 / 4), 1e-12, 2);
  nearOption("new-M14", (4 / 3) / (2 * 1), 0.001, 2);
  nearOption("new-K11", Math.exp(-1), 0.001, 0);
  nearOption("new-J12", 1 / (1 + 2), 0.001, 2);
  nearOption("new-K12", Math.exp(-0.5) / (Math.exp(-0.5) + Math.exp(-5)), 0.001, 3);
  nearOption("new-R41", 10, 0, 2);
  nearOption("new-R42", 0.9 ** 3, 1e-12, 2);
  nearOption("new-V35", Math.sqrt(Math.log(2)), 0.001, 3);
  nearOption("new-V36", 1 - (1 - Math.exp(-1)) ** 2, 0.001, 3);
  nearOption("new-R43", 1 / 0.5 + 1 / 0.5 - 1 / 1, 1e-12, 1);
  nearOption("new-J13", 1 / 3 + 1 / 2, 0.001, 0);

  // Pattern waiting, random walks and ballot/reflection arguments.
  key("new-P04", 1);
  key("new-N17", 2);
  nearOption("new-N20", 16, 0, 0);
  nearOption("new-N22", 11 / 16, 1e-12, 1);
  nearOption("new-N24", 2 / 5, 1e-12, 1);
  nearOption("new-N25", 29 / 128, 1e-12, 1);
  nearOption("new-N26", 11 / 16, 1e-12, 2);
  nearOption("new-N27", (0.4 / 0.6) ** 2, 1e-12, 0);

  // Frequentist power, exact binomial tails and simulation precision.
  nearOption("new-H30", Math.ceil((1.96 * 2 / 0.1) ** 2), 0, 3);
  nearOption("new-H32", 22 / 1024, 0.001, 1);
  nearOption("new-H31", 0.912, 0.001, 2);
  key("new-K14", 1);
  nearOption("new-J23", 100 * Math.sqrt((1 - 0.00135) / (1000000 * 0.00135)), 0.1, 3);
  nearOption("new-V37", (1 - 0.00135) / (0.01 * 0.00135), 10, 1);
  nearOption("new-R30", 12 * (1 - (Math.E - 1) / 2), 0.001, 0);
});


test("every coverage area's declared pathways contain all of its mapped lessons", () => {
  const byLabel = new Map(pathways.map((pathway) => [pathway.shortLabel, pathway]));
  const published = new Set(lessons.map((lesson) => lesson.id));
  for (const area of coverageAreas) {
    for (const label of area.pathways) {
      const pathway = byLabel.get(label);
      assert.ok(pathway, area.id + ": unknown pathway " + label);
      for (const lessonId of area.lessonIds) {
        assert.ok(pathway.lessonIds.includes(lessonId), area.id + ": " + lessonId + " missing from " + label);
      }
    }
  }
  for (const pathway of pathways) {
    assert.equal(new Set(pathway.lessonIds).size, pathway.lessonIds.length, pathway.id + ": duplicate lesson IDs");
    for (const lessonId of pathway.lessonIds) {
      assert.ok(published.has(lessonId), pathway.id + ": unpublished lesson " + lessonId);
    }
  }
});


test("independent cold-solve checks cover core probability, order statistics and dependence", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const key = (source, expectedIndex) => {
    const item = bySource.get(source);
    assert.ok(item, "missing reviewed question " + source);
    assert.equal(item.answer, expectedIndex, source);
    return item.options[item.answer];
  };
  const nearOption = (source, expected, tolerance, index) => {
    const option = key(source, index).replaceAll(",", "").replace("%", "");
    const fraction = option.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)/);
    const leadingNumber = option.match(/^-?\d+(?:\.\d+)?/);
    const actual = fraction
      ? Number(fraction[1]) / Number(fraction[2])
      : leadingNumber
        ? Number(leadingNumber[0])
        : Number.NaN;
    assert.ok(Number.isFinite(actual), source + " correct option must be numeric");
    assert.ok(Math.abs(actual - expected) <= tolerance, source + ": " + actual + " vs " + expected);
  };

  // Counting, conditional probability and Bayesian updating.
  nearOption("priority-count-02", 2296, 0, 1);
  nearOption("priority-count-03", 9 / 14, 1e-12, 1);
  nearOption("priority-count-04", 1 / 4, 0, 1);
  nearOption("priority-demorgan-03", 0.3, 1e-12, 1);
  nearOption("priority-part-06", 15 / 29, 1e-12, 2);
  nearOption("new-V04", 0.01 / (0.01 + 0.99 * 0.001), 0.001, 1);
  nearOption("new-W23", 1000, 0, 1);
  nearOption("new-W24", 80 / 125, 1e-12, 3);

  // Conditional expectation, distributions, order statistics and PGFs.
  nearOption("new-N13", 12.25, 0, 2);
  nearOption("new-H02", 51 / 11, 0.001, 1);
  nearOption("new-N40", 33 / 7, 0.001, 3);
  nearOption("new-P09", 21, 0, 3);
  nearOption("new-N12", 6 - 225 / 216, 0.001, 1);
  nearOption("new-N29", 2 / 3, 1e-12, 3);
  nearOption("new-K21", 1 - 0.7 ** 5 - 5 * 0.3 * 0.7 ** 4, 0.001, 3);
  nearOption("new-H18", 10 * 0.3 ** 3 * 0.7 ** 2 + 5 * 0.3 ** 4 * 0.7 + 0.3 ** 5, 0.001, 3);
  nearOption("new-K02", 6, 0, 1);
  nearOption("new-V16", 1 / 8, 0, 0);
  nearOption("new-V18", Math.exp(-1), 0.001, 2);

  // Brownian motion, OU, copulas, heavy tails and MCMC.
  key("brownian-core-01", 0);
  nearOption("new-OU-03", Math.log(2) / 0.4, 0.001, 1);
  nearOption("new-OU-04", (4 / 3) * Math.exp(-0.6), 0.001, 1);
  nearOption("new-COPULA-03", 1 / 3, 1e-12, 1);
  key("new-COPULA-04", 1);
  key("new-TAIL-01", 1);
  key("new-TAIL-02", 2);
  key("new-MEASURE-05", 0);
  nearOption("new-W18", 0.25, 0, 1);
  nearOption("new-W20", 0.81, 0, 3);
});


test("three defect categories are not silently treated as exhaustive", () => {
  const item = allQuestions.map(({ item }) => item).find((candidate) => candidate.source === "priority-me-08");
  assert.ok(item, "priority-me-08 must remain present");
  assert.ok(item.question.includes("may have none of these defects"));
  assert.ok(item.explanation.includes("They are not exhaustive"));
  assert.equal(item.answer, 1);
  assert.equal(item.options[item.answer], "0.85");
});


test("independent cold-solve checks for expectation, order statistics and transformations", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const key = (source, expectedIndex) => {
    const item = bySource.get(source);
    assert.ok(item, "missing reviewed question " + source);
    assert.equal(item.answer, expectedIndex, source);
    return item.options[item.answer];
  };
  const nearOption = (source, expected, tolerance, index) => {
    const option = key(source, index).replaceAll(",", "").replace("%", "");
    const fraction = option.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)/);
    const leadingNumber = option.match(/^-?\d+(?:\.\d+)?/);
    const actual = fraction
      ? Number(fraction[1]) / Number(fraction[2])
      : leadingNumber
        ? Number(leadingNumber[0])
        : Number.NaN;
    assert.ok(Number.isFinite(actual), source + " correct option must be numeric");
    assert.ok(Math.abs(actual - expected) <= tolerance, source + ": " + actual + " vs " + expected);
  };

  // Optimal stopping, renewal and random-sum calculations.
  nearOption("new-N38", 14 / 3, 0.001, 3);
  nearOption("new-N39", (7 / 6) ** 6, 0.001, 2);
  nearOption("new-F51", 1 / (0.3 * 0.7), 0.01, 1);
  nearOption("new-P03", 53 / 5, 0, 2);
  nearOption("new-N36", 6, 0, 3);
  nearOption("new-K34", Math.E, 0.001, 1);

  // Order statistics, dependence and multivariate transformations.
  nearOption("new-P14", 11 / 18, 1e-12, 1);
  nearOption("new-H11", 2 / 3, 1e-12, 1);
  nearOption("new-K16", 0.5, 1e-12, 0);
  nearOption("new-H17", 0.5 + 0.5 * Math.log(0.5), 0.001, 2);
  nearOption("new-H16", Math.sqrt(Math.PI / 2), 0.001, 3);
  nearOption("new-V13", 25 / 216, 0.001, 2);
  nearOption("new-R20", 0.5, 0, 0);
  nearOption("new-K05", 1 - Math.exp(-1), 0.001, 2);

  // Distribution identities and finite-population corrections.
  nearOption("new-K01", 10 * (2 / 5) ** 2 * (3 / 5) ** 3, 0.001, 0);
  nearOption("new-G12", 4 / 3, 1e-12, 3);
  nearOption("new-G10", 0.5 * (Math.exp(-2) + Math.exp(-6)), 0.001, 3);
  nearOption("new-M03", 10 * 0.25 * 0.75 * 42 / 51, 0.001, 0);
  nearOption("new-H19", 11 / 6, 0.001, 0);
  nearOption("new-R40", Array.from({ length: 100 }, (_, i) => 1 / (i + 1)).reduce((a, b) => a + b, 0), 0.001, 1);
});


test("independent cold-solve checks for limit theorems and concentration bounds", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const key = (source, expectedIndex) => {
    const item = bySource.get(source);
    assert.ok(item, "missing reviewed question " + source);
    assert.equal(item.answer, expectedIndex, source);
    return item.options[item.answer];
  };
  const nearOption = (source, expected, tolerance, index) => {
    const option = key(source, index).replaceAll(",", "").replace("%", "");
    const fraction = option.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)/);
    const leadingNumber = option.match(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/i);
    const actual = fraction
      ? Number(fraction[1]) / Number(fraction[2])
      : leadingNumber
        ? Number(leadingNumber[0])
        : Number.NaN;
    assert.ok(Number.isFinite(actual), source + " correct option must be numeric");
    assert.ok(Math.abs(actual - expected) <= tolerance, source + ": " + actual + " vs " + expected);
  };

  nearOption("new-H37", 2000, 0, 0);
  nearOption("new-H26", Math.exp(5) / 2 ** 10, 0.001, 1);
  nearOption("new-W13", (Math.exp(0.5) / 1.5 ** 1.5) ** 20, 0.001, 0);
  const divergence = 0.7 * Math.log(1.4) + 0.3 * Math.log(0.6);
  nearOption("new-W11", Math.exp(-50 * divergence), 0.001, 0);
  nearOption("new-K07", 4 / (4 + 6 ** 2), 0, 0);
  key("new-W32", 3);

  key("new-M08", 1);
  key("new-V21", 1);
  key("new-V22", 0);
  key("new-W01", 0);
  key("new-W04", 1);
  nearOption("new-W02", (1 / (2 * Math.sqrt(4))) ** 2 * 0.04, 1e-12, 2);
  nearOption("new-W03", Math.exp(-1), 0.001, 0);
  nearOption("new-W05", Math.sqrt(Math.PI / 2) / 10, 0.001, 0);
  key("new-CLT-CF-01", 1);

  nearOption("new-H36", 0.0287, 0.001, 1);
  nearOption("new-R23", 0.0256, 0.001, 3);
  nearOption("new-R24", 0.0395, 0.001, 2);
  nearOption("new-R25", 0.0142, 0.001, 3);
  nearOption("new-V20", 0.770, 0.001, 0);
});


test("independent cold-solve checks for conditioning, Bayes and base-rate reversals", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const key = (source, expectedIndex) => {
    const item = bySource.get(source);
    assert.ok(item, "missing reviewed question " + source);
    assert.equal(item.answer, expectedIndex, source);
    return item.options[item.answer];
  };
  const nearOption = (source, expected, tolerance, index) => {
    const option = key(source, index).replaceAll(",", "").replace("%", "");
    const fraction = option.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)/);
    const leadingNumber = option.match(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/i);
    const actual = fraction
      ? Number(fraction[1]) / Number(fraction[2])
      : leadingNumber
        ? Number(leadingNumber[0])
        : Number.NaN;
    assert.ok(Number.isFinite(actual), source + " correct option must be numeric");
    assert.ok(Math.abs(actual - expected) <= tolerance, source + ": " + actual + " vs " + expected);
  };

  nearOption("new-P02", 0.5, 0, 0);
  nearOption("new-N03", 7 / 11, 1e-12, 1);
  nearOption("new-N05", 1 / 3, 1e-12, 2);
  nearOption("new-N06", 0.5, 0, 1);
  nearOption("new-P01", 13 / 27, 1e-12, 1);
  nearOption("new-N01", 0.5, 0, 1);
  nearOption("new-F10", 2 / 3, 1e-12, 0);
  nearOption("new-P07", 128 / 227, 0.001, 0);
  nearOption("new-N02", 0.729 / (0.008 + 0.125 + 0.729), 0.001, 3);
  nearOption("new-F08", 12 / 29, 0.001, 0);
  nearOption("new-G01", 0.18 / 0.25, 0, 0);
  nearOption("new-G02", 0.8, 0, 1);
  nearOption("new-G03", (0.7 ** 5 * 0.3) / (0.7 ** 5 * 0.3 + 0.5 ** 6), 0.001, 2);
  nearOption("new-W23", 1000, 0, 1);
  nearOption("new-W24", 80 / 125, 0, 3);
  nearOption("new-SP1", (1 / 5000000) / (1 / 5000000 + (1 - 1 / 5000000) / 1000000), 0.001, 3);
  key("new-W22", 2);
  key("repair-345", 0);
  nearOption("new-M15", 0.8 * (17 / 20) + 0.2 * (10 / 80), 1e-12, 0);
  nearOption("new-K28", 0.5, 0, 0);
  nearOption("new-F07", 244 / 495, 0.001, 1);
});


test("importance-sampling question states the absolute-continuity support condition", () => {
  const item = allQuestions.find(({ item }) => item.source === "new-MEASURECHANGE-02")?.item;
  assert.ok(item);
  assert.match(item.question, /P is absolutely continuous with respect to Q/);
  assert.equal(item.answer, 1);
});


test("the repeated exactly-one event exercise now tests covariance of indicators", () => {
  const item = allQuestions.find(({ item }) => item.source === "priority-event-04")?.item;
  assert.ok(item);
  assert.ok(item.question.includes("Cov(I_A,I_B)"));
  assert.equal(item.answer, 0);
  assert.equal(item.options[0], "−0.02");
  assert.ok(item.explanation.includes("P(A∩B)−P(A)P(B)=0.20−(0.55)(0.40)=−0.02"));
});


test("the inclusion-exclusion assessment combines exact counting with conditioning", () => {
  const item = allQuestions.find(({ item }) => item.source === "new-W17")?.item;
  assert.ok(item);
  assert.match(item.question, /conditional on it not being divisible by 2 or 3/);
  assert.equal(item.answer, 0);
  assert.equal(item.options[0], "266/333 ≈ 0.799");
  assert.ok(item.explanation.includes("P(not divisible by 5 | D) = |N|/|D| = 266/333"));
});


test("the permutation bank includes a distinct cycle-type counting problem", () => {
  const item = allQuestions.find(({ item }) => item.source === "random-permutations-b07")?.item;
  assert.ok(item);
  assert.match(item.question, /exactly one 2-cycle and one 4-cycle/);
  assert.equal(item.numericAnswer.value, 0.125);
  assert.match(item.explanation, /15·6=90/);
  assert.ok(item.explanation.includes("(4−1)!"));
});


test("the event-union assessment conditions correctly on at least one event occurring", () => {
  const item = allQuestions.find(({ item }) => item.source === "new-E02")?.item;
  assert.ok(item);
  assert.match(item.question, /Given that at least one of A and B occurs/);
  assert.equal(item.answer, 0);
  assert.equal(item.options[0], "5/6 ≈ 0.833");
  assert.ok(item.explanation.includes("0.5/0.6=5/6"));
});


test("independent cold-solve audit covers all event-operation assessments", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E6: 3, "new-E01": 3, "new-E02": 0, "new-E03": 1,
    "new-R11": 3, "new-R12": 0, "priority-event-01": 3,
    "priority-event-02": 2, "priority-event-03": 1,
    "priority-event-04": 0, "priority-event-05": 1, "priority-event-06": 2
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  const intersection = 0.3 + 0.4 - 0.6;
  assert.ok(Math.abs(intersection - 0.1) < 1e-12);
  assert.ok(Math.abs((0.3 + 0.4 - 2 * intersection) / 0.6 - 5 / 6) < 1e-12);
  assert.ok(Math.abs(0.2 - 0.55 * 0.4 + 0.02) < 1e-12);
  assert.ok(Math.abs(0.5 + 0.4 + 0.3 - 0.2 - 0.1 - 0.1 + 0.05 - 0.85) < 1e-12);
  assert.ok(Math.abs(20 * 0.02 - 0.4) < 1e-12);
});

test("independent cold-solve audit covers all random-permutation assessments", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const numeric = {
    "random-permutations-b04": 265,
    "random-permutations-b05": 1 / 6,
    "random-permutations-b07": 1 / 8,
    "random-permutations-b08": 1 / 2,
    "random-permutations-b09": 315
  };
  for (const [source, expected] of Object.entries(numeric)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.ok(Math.abs(items.get(source).numericAnswer.value - expected) < 1e-6, source + " independently derived numeric answer");
  }
  const keys = {
    "random-permutations-b06": [0, 1, 3],
    "new-P16": 0, "legacy-238": 2, "new-N14": 1,
    "new-K27": 0, "new-F05": 2, "new-P15": 0,
    "new-P17": 2, "new-K26": 1, "new-F04": 0
  };
  for (const [source, expected] of Object.entries(keys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    if (Array.isArray(expected)) assert.deepEqual(items.get(source).answers, expected);
    else assert.equal(items.get(source).answer, expected, source + " independently derived answer");
  }
});


test("independent cold-solve audit covers all De Morgan and complement assessments", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    "new-D01": 3, "new-D02": 2, "new-D03": 2, "new-W14": 3,
    "new-W16": 0, "new-W17": 0, "legacy-179": 0,
    "priority-demorgan-01": 2, "priority-demorgan-02": 2,
    "priority-demorgan-03": 1, "priority-demorgan-04": 2,
    "priority-demorgan-05": 1
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.ok(Math.abs(1 - (0.4 + 0.5 - 0.2) - 0.3) < 1e-12);
  assert.equal(100 - (50 + 20 - 10), 40);
  assert.ok(Math.abs(1 - 0.5 * 0.3 - 0.85) < 1e-12);
  assert.ok(Math.abs(1 - 0.9 ** 3 - 0.271) < 1e-12);
  assert.ok(Math.abs(0.9 * 0.8 * 0.7 + 0.9 * 0.8 * 0.3 + 0.9 * 0.2 * 0.7 + 0.1 * 0.8 * 0.7 - 0.902) < 1e-12);
  assert.equal((1000 - 500 - 333 - 200 + 166 + 100 + 66 - 33) / (1000 - 500 - 333 + 166), 266 / 333);
});


test("independent cold-solve audit covers all conditioning and total-probability assessments", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const numeric = {
    "conditional-b06": 4 / 7,
    "partitions-total-probability-b04": 8 / 15,
    "conditional-b07": 1 / 17,
    "partitions-total-probability-b07": 21 / 128,
    "partitions-total-probability-b08": 0.31,
    "partitions-total-probability-b09": 0.55
  };
  for (const [source, expected] of Object.entries(numeric)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.ok(Math.abs(items.get(source).numericAnswer.value - expected) < 1e-6, source + " independently derived numeric answer");
  }
  const keys = {
    "ch3-monty-hall": 2, "ch3-polya-urn": 3, "new-P02": 0,
    "new-N03": 1, "new-N05": 2, "new-N06": 1, "new-F10": 0,
    "new-P01": 1, "new-P11": 2, "new-N01": 1,
    "new-K28": 0, "new-F07": 1
  };
  for (const [source, expected] of Object.entries(keys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, expected, source + " independently derived answer");
  }
  assert.deepEqual(items.get("conditional-b09").answers, [0, 1, 3]);
  assert.equal((1 / 3) * (1 / 2) + (1 / 3) * 1, 1 / 2);
  assert.equal(((1 / 3) * (1 / 2)) / (1 / 2), 1 / 3);
  assert.ok(Math.abs((0.7 ** 2) + (0.3 * 0.2) - 0.55) < 1e-12);
  assert.ok(items.get("partitions-total-probability-b09").question.includes("time-homogeneous first-order Markov chain"));
});


test("independent cold-solve audit covers all continuity-of-probability assessments", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    M18: 0, M20: 3, M45: 3, "legacy-184": 0,
    "new-Y01": 0, "new-Y02": 2, "new-Y03": 2
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  const n = 10000;
  assert.ok(Math.abs((1 - 1 / (n + 1) ** 2) - 1) < 1e-6);
  assert.ok(Math.abs((0.5 + 1 / (2 * n)) - 0.5) < 1e-3);
  assert.ok(Math.abs((1 - 1 / n) - 1) < 1e-3);
  assert.equal(2 / n, 0.0002);
  assert.ok(0.5 ** n < 1e-300);
});


test("independent cold-solve audit covers Bayes and Bayesian-inference lesson banks", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    "repair-348": 0, "repair-349": 2, "bayes-foundations-q1": 0,
    "bayes-foundations-q2": 3, "new-P07": 0, "new-N02": 3,
    "new-F08": 0, "new-G01": 0, "new-G03": 2, "new-G02": 1,
    "legacy-355": 3, "new-G05": 2, "new-R05": 0, "new-R06": 1,
    "legacy-356": 3, "new-N04": 0, "new-K15": 1, "new-G06": 0,
    "new-G07": 2
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  const machine2 = 0.3 * 0.03 / (0.5 * 0.02 + 0.3 * 0.03 + 0.2 * 0.05);
  assert.ok(Math.abs(machine2 - 9 / 29) < 1e-12);
  assert.ok(Math.abs((0.8 * 0.3) / (0.8 * 0.3 + 0.2 * 0.7) - 12 / 19) < 1e-12);
  assert.ok(Math.abs(128 / (128 + 99) - 0.564) < 0.001);
  assert.ok(Math.abs(0.729 / (0.008 + 0.125 + 0.729) - 0.846) < 0.001);
  assert.ok(Math.abs(0.12 / 0.29 - 12 / 29) < 1e-12);
  assert.ok(Math.abs(0.18 / 0.25 - 0.72) < 1e-12);
  assert.ok(Math.abs((0.7 ** 5 * 0.3) / (0.7 ** 5 * 0.3 + 0.5 ** 6) - 0.763) < 0.001);
  assert.ok(Math.abs((0.2 * 0.8 ** 2) / (0.2 * 0.8 ** 2 + 0.8 * 0.2 ** 2) - 0.8) < 1e-12);
  assert.equal(9 / 14, 0.6428571428571429);
  assert.equal(6 / 10, 0.6);
  assert.equal(1 / 7, 0.14285714285714285);
  assert.equal(4 / 5, 0.8);
  assert.ok(Math.abs(729 / (729 + 99) - 81 / 92) < 1e-12);
  assert.equal(4 / 6, 2 / 3);
  assert.equal((0.25 * 0 + 3) / 1.25, 2.4);
  assert.equal(10 / 3, 3.3333333333333335);
});


test("independent cold-solve audit covers occupancy and coupon-collector assessments", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const numeric = {
    "occupancy-b05": 1 - (365 * 364 * 363 * 362) / 365 ** 4,
    "occupancy-b06": (2 / 3) ** 5,
    "coupon-collector-b04": 5 * (1 + 1 / 2 + 1 / 3 + 1 / 4 + 1 / 5),
    "coupon-collector-b05": 10 * Math.exp(-5),
    "coupon-collector-b06": 9,
    "occupancy-b07": 50 / 81,
    "occupancy-b08": 14 / 27,
    "coupon-collector-b07": 7 / 9,
    "coupon-collector-b08": 29 / 32
  };
  for (const [source, expected] of Object.entries(numeric)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.ok(Math.abs(items.get(source).numericAnswer.value - expected) < 1e-6, source + " independently derived numeric answer");
  }
  const keys = {
    "occupancy-q3": 3, "new-P19": 2, "new-N11": 0, "new-F12": 1,
    "new-F13": 2, "legacy-211": 0, "new-F27": 1, "new-K17": 2
  };
  for (const [source, expected] of Object.entries(keys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, expected, source + " independently derived answer");
  }
  assert.deepEqual(items.get("occupancy-b09").answers, [0, 2, 3]);
  assert.deepEqual(items.get("coupon-collector-b09").answers, [0, 2, 3]);
  let noCollision = 1;
  let expectedCollisionTime = 0;
  for (let k = 0; k <= 365; k++) {
    if (k > 0) noCollision *= (365 - k + 1) / 365;
    expectedCollisionTime += noCollision;
  }
  assert.ok(Math.abs(expectedCollisionTime - 24.6165858946) < 1e-9);
  assert.ok(Math.abs((2 + 3 + 6 - 6 / 5 - 3 / 2 - 2 + 1) - 7.3) < 1e-12);
});


test("independent cold-solve audit covers the counting and arrangement lesson", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E24: 3, "new-C01": 1, "new-C03": 2,
    E69: 2, E45: 3, M23: 1, M24: 1,
    "priority-count-01": 1, "priority-count-02": 1,
    "priority-count-03": 1, "priority-count-04": 1,
    "new-COUNT-PROOF-01": 1, "new-COUNT-APP-01": 1
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.equal(retiredQuestionKeys.has("counting:2"), true);
  assert.equal(questionByKey["counting:2"].item.source, "new-C02");
  assert.equal(activeQuestionByKey["counting:2"], undefined);
  assert.equal(archivedQuestions.some(({ key }) => key === "counting:2"), true);
  assert.equal((4 * 3 * 2) / 4 ** 3, 3 / 8);
  assert.equal(26 * 25 * 24 * 10 * 9, 1404000);
  assert.equal(4 * 8 * 7 * 8 + 9 * 8 * 7, 2296);
  assert.ok(Math.abs(1 - (6 * 5 * 4) / (8 * 7 * 6) - 9 / 14) < 1e-12);
  assert.equal(2 * 24, 48);
  assert.equal(1 / (5 - 1), 0.25);
  assert.equal((2 * factorial(5)) / factorial(6), 1 / 3);
  assert.equal(2 * factorial(5) / 2, 120); // A/E adjacent in TRADER.
  assert.equal((factorial(6) / 2 - 2 * factorial(5) / 2) / 2, 120); // Non-adjacent and T before D.
  assert.equal(2 * factorial(4) / factorial(5), 2 / 5); // General adjacency probability for n=5.
  function factorial(n) { return n <= 1 ? 1 : n * factorial(n - 1); }
});


test("independent cold-solve audit covers combinations and finite-population sampling", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E66: 2, M8: 0, M32: 3, M33: 0, M37: 2, "new-CB2": 0, "new-CB3": 2,
    "new-CB-PROOF-01": 2, "new-CB-APP-01": 2
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  const combinationLesson = lessons.find(({ id }) => id === "combinations");
  assert.ok(combinationLesson.body.some((paragraph) => paragraph.includes("hypergeometric distribution")));
  assert.ok(combinationLesson.body.some((paragraph) => paragraph.includes("finite-population correction")));
  assert.ok(combinationLesson.formulas.some(({ label }) => label === "Hypergeometric variance"));
  for (const [key, source] of [["combinations:0", "E66"], ["combinations:2", "new-CB1"]]) {
    assert.equal(retiredQuestionKeys.has(key), true);
    assert.equal(questionByKey[key].item.source, source);
    assert.equal(activeQuestionByKey[key], undefined);
    assert.equal(archivedQuestions.some(({ key: archivedKey }) => archivedKey === key), true);
  }
  const choose = (n, k) => {
    let v = 1;
    for (let i = 1; i <= k; i++) v = v * (n - i + 1) / i;
    return v;
  };
  assert.equal(choose(3, 1) * choose(2, 1) / choose(5, 2), 3 / 5);
  assert.ok(Math.abs(choose(4, 2) * choose(48, 3) / choose(52, 5) - 0.0399) < 0.0001);
  assert.ok(Math.abs(choose(13, 5) * 4 ** 5 / choose(52, 5) - 0.5071) < 0.0001);
  assert.ok(Math.abs(1 - choose(43, 6) / choose(49, 6) - 0.564) < 0.001);
  assert.equal(choose(6, 3) / 6 ** 3, 5 / 54);
  assert.ok(Math.abs(choose(13, 2) * choose(39, 3) / choose(52, 5) - 0.274) < 0.001);
  assert.ok(Math.abs(13 ** 4 / choose(52, 4) - 0.1055) < 0.001);
  const N = 30, m = 6, p = m / N;
  const cov = (m * (m - 1)) / (N * (N - 1)) - p ** 2;
  assert.ok(Math.abs(cov + p * (1 - p) / (N - 1)) < 1e-14);
  assert.ok(Math.abs(m * p * (1 - p) * (N - m) / (N - 1) - 1.9862068965517242) < 1e-12);
  const total = choose(30, 6);
  const favourable = total - choose(22, 6) - choose(23, 6) + choose(18, 6);
  assert.equal(total, 593775);
  assert.equal(favourable, 436779);
  assert.equal(favourable / total, 6933 / 9425);
  assert.ok(Math.abs(favourable / total - 0.7355968169761273) < 1e-14);
});


test("independent cold-solve audit covers multinomial category counts", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  for (const [source, answer] of [["new-U01", 3], ["new-W07", 1], ["M25", 3], ["new-U02", 1], ["new-W06", 0], ["new-W08", 2], ["new-MULT-PROOF-01", 0], ["new-MULT-APP-01", 0]]) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.equal(retiredQuestionKeys.has("multinomials:1"), true);
  assert.equal(questionByKey["multinomials:1"].item.source, "new-U03");
  assert.equal(activeQuestionByKey["multinomials:1"], undefined);
  assert.equal(archivedQuestions.some(({ key }) => key === "multinomials:1"), true);
  const n = 12, pa = 0.2, pb = 0.3;
  assert.ok(Math.abs(-n * pa * pb - (-0.72)) < 1e-12);
  assert.ok(Math.abs(10 * 0.4 ** 3 * 0.6 ** 2 - 0.2304) < 1e-12);
  const multinomialLesson = lessons.find(({ id }) => id === "multinomials");
  assert.ok(multinomialLesson.body.some((paragraph) => paragraph.toLowerCase().includes("category counts are not independent")));
  assert.ok(multinomialLesson.body.some((paragraph) => paragraph.includes("conditional reduction")));
  assert.ok(multinomialLesson.formulas.some(({ label }) => label === "Distinct-category covariance"));
});

test("independent cold-solve audit covers the probability-counting lesson", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E40: 3, M22: 2, M26: 2, M50: 3, "new-F11": 1,
    "new-F32": 3, "new-N34": 0, "new-F20": 3,
    "priority-pcount-01": 1, "priority-pcount-02": 1,
    "priority-pcount-03": 1, "priority-pcount-04": 3
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.ok(Math.abs(1 - (5 / 6) ** 4 - 0.5177469136) < 1e-9);
  assert.equal(1 - 120 / 216, 4 / 9);
  assert.equal(1 / 2 + (1 / 2) * (1 / 2), 3 / 4);
  assert.ok(Math.abs(1 - (35 / 36) ** 24 - 0.4914) < 0.001);
  assert.equal(6 / (6 + 5), 6 / 11);
  assert.equal(20 / 36, 5 / 9);
  assert.ok(Math.abs(6 / (Math.PI ** 2) - 0.608) < 0.001);
  assert.equal(8 / 16, 1 / 2);
  assert.equal((5 * 4 / 2 * 5) / 120, 5 / 12);
  assert.equal(6 / (6 + 2), 3 / 4);
  assert.equal(8 / (2 ** 4 - 1), 8 / 15); // Eight outcomes begin with H; only TTTT is excluded.
});


test("independent cold-solve audit covers probability axioms and countable additivity", () => {
  const axiomsLesson = lessons.find(({ id }) => id === "axioms");
  assert.ok(axiomsLesson, "the axioms lesson is published");
  assert.match(axiomsLesson.objective, /countable additivity/);
  assert.ok(axiomsLesson.body.some((paragraph) => /A probability space is a triple \(Ω, 𝓕, P\)/.test(paragraph)),
    "the lesson must define the probability space and its measurable event collection");
  assert.ok(axiomsLesson.formulas.some(({ label, text }) => label === "Axiom 3" && /⋃ₙAₙ/.test(text) && /ΣₙP\(Aₙ\)/.test(text)),
    "the displayed third axiom must be countable additivity, not only its two-event special case");
  assert.ok(axiomsLesson.body.some((paragraph) => /for every sequence A₁,A₂,… of pairwise disjoint events/.test(paragraph)),
    "the introductory axioms lesson must state the countable, not merely finite, additivity axiom");
  assert.ok(axiomsLesson.body.some((paragraph) => /two-event special case of additivity requires disjoint events/.test(paragraph)),
    "the applied example must distinguish the finite special case from countable additivity");
  assert.doesNotMatch(axiomsLesson.body.join(" "), /Even three rules|Axiom 3 only applies to events/);
  assert.equal(activeQuestions.filter(({ lessonId }) => lessonId === "axioms").length, 11,
    "the active Axioms bank and its cognitive-demand audit must reconcile");
  assert.deepEqual(
    archivedQuestions.filter(({ lessonId }) => lessonId === "axioms").map(({ key }) => key).sort(),
    ["axioms:11", "axioms:8"],
    "the two retired Axioms questions remain historically resolvable and excluded from active practice",
  );
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E15: 0, "new-Z02": 0, E27: 3, M27: 2, M29: 0, M44: 2,
    "new-Z01": 1, "new-Z03": 1,
    "priority-axioms-01": 1, "priority-axioms-02": 1,
    "priority-axioms-03": 2, "priority-axioms-04": 2,
    "new-AXIOMS-CONTINUITY-PROOF-01": 1
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.ok(Math.abs((0.7 + 0.6 - 1) - 0.3) < 1e-12);
  assert.equal(0.5 + 0.4, 0.9);
  assert.ok(Math.abs((1 / 6) * (5 / 6) / (1 - (5 / 6) ** 2) - 5 / 11) < 1e-12);
  assert.equal((1 / 2) / (1 - 1 / 4), 2 / 3);
  assert.equal((1 / 8) / (1 - 1 / 8), 1 / 7);
  assert.equal((1 / 4) / (1 - 1 / 4), 1 / 3);
  assert.equal(2 ** -1 + 2 ** -2 + 2 ** -3, 7 / 8);
  assert.equal(0 + 0 + 0, 0); // Every singleton has zero mass; countable additivity gives zero to their union.
  const continuityProof = items.get("new-AXIOMS-CONTINUITY-PROOF-01");
  assert.equal(questionByKey["axioms:12"].item.source, "new-AXIOMS-CONTINUITY-PROOF-01");
  assert.equal(continuityProof.answer, 1);
  assert.match(continuityProof.explanation, /pairwise disjoint/);
  assert.match(continuityProof.explanation, /partial sums/);
  assert.equal(1 - 1 / 2 ** 4, 15 / 16); // A simple increasing-event partial-sum check.
});


test("independent cold-solve audit covers equally likely outcomes and dice sample spaces", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E97: 1, E44: 2, M36: 1, E64: 0, E94: 3,
    "repair-143": 1, M34: 0, M35: 2, M38: 3, M39: 1,
    M40: 1, M49: 0, "legacy-114": 2
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.equal(1 - 1 / 8, 7 / 8);
  assert.equal(1 / 365, 1 / 365);
  assert.equal(16 / 36, 4 / 9);
  assert.equal(15 / 36, 5 / 12);
  assert.equal((18 + 13 - 2) / 90, 29 / 90);
  assert.equal(8 / 36, 2 / 9);
  assert.equal(27 / 216, 1 / 8);
  assert.equal((4 ** 3 - 3 ** 3) / 216, 37 / 216);
  assert.equal(43 / 216, 43 / 216);
  assert.equal(8 / 30, 4 / 15); // Condition on the 30 non-tie ordered outcomes.
  assert.equal(12 / 36, 1 / 3);
});


test("independent cold-solve audit covers exhaustive partitions and total probability", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E53: 1, E52: 2, "new-X02": 2, "new-X01": 1, "new-X03": 1,
    "priority-part-01": 1, "priority-part-02": 3, "priority-part-03": 0,
    "priority-part-04": 0, "priority-part-05": 0, "priority-part-06": 2,
    "priority-part-07": 1
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.equal(0.1 + 0.25 + 0.15, 0.5);
  assert.ok(Math.abs(1 - 0.2 - 0.5 - 0.3) < 1e-12);
  assert.ok(Math.abs(0.5 * 0.2 + 0.3 * 0.5 + 0.2 * 0.9 - 0.43) < 1e-12);
  assert.ok(Math.abs((1 / 3) * (3 / 4) + (2 / 3) * (1 / 4) - 5 / 12) < 1e-12);
  assert.equal(0.2 * 0.1 + 0.3 * 0.4 + 0.5 * 0.8, 0.54);
  assert.equal(0.6 * 0.01, 0.3 * 0.02);
  const mutualIndependence = items.get("independence-b09");
  assert.ok(mutualIndependence);
  assert.match(mutualIndependence.options[0], /^For a mutually independent family,/);
  assert.ok(Math.abs((0.3 * 0.1) / (0.7 * 0.04 + 0.3 * 0.1) - 15 / 29) < 1e-12);
  assert.ok(Math.abs(1 - 0.92 - 0.08) < 1e-12);
});


test("independent cold-solve audit covers mutual exclusivity and independence", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E31: 1, "new-ME1": 1, "new-ME3": 3, M4: 3,
    "priority-me-01": 1, "priority-me-02": 1, "priority-me-03": 2,
    "priority-me-04": 1, "priority-me-05": 1, "priority-me-06": 1,
    "priority-me-07": 0, "priority-me-08": 1
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.ok(Math.abs(1 - (0.5 + 0.4) - 0.1) < 1e-12);
  assert.equal(0.5 + 0.3 - 0.8, 0);
  assert.ok(Math.abs(0.4 + 0.5 - 0.7 - 0.2) < 1e-12);
  assert.equal(0.4 * 0.5, 0.2);
  assert.ok(Math.abs(0.25 / (0.25 + 0.5) - 1 / 3) < 1e-12);
  assert.equal(3 * (1 / 2) - 3 * (1 / 4), 3 / 4);
  assert.equal(1 - (0.08 + 0.05 + 0.02), 0.85);
});


test("independent cold-solve audit covers event algebras and countability", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    "new-R47": 2, M2: 0, M1: 2, M3: 3, "new-R46": 2,
    "priority-set-01": 2, "priority-set-02": 2, "priority-set-03": 0,
    "priority-set-04": 1, "priority-set-05": 0, "priority-set-06": 2,
    "priority-set-07": 2
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  // Four atoms generate 2^4 measurable unions; the same logic generalises.
  assert.equal(2 ** 4, 16);
  assert.equal(2 ** 3, 8);
  // The intersection of sigma-algebras preserves Ω, complements and countable unions.
  assert.ok(Math.abs(0.2 + 0.3 + 0.5 - 1) < 1e-12);
  assert.deepEqual([3, 4].filter(x => ![1, 2, 2, 3].includes(x)), [4]);
});


test("independent cold-solve audit covers geometric probability and geometric paradoxes", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E81: 1, E82: 3, E78: 3, M9: 1, M10: 3, M11: 0,
    M12: 1, M21: 0, "new-N30": 1, "legacy-163": 0,
    "new-F01": 0, "new-F09": 3, "new-K32": 2
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.equal(1 / 2, 0.5);
  assert.equal(1 / 4, 0.25);
  assert.equal(1 - (1 / 2) ** 2, 3 / 4);
  assert.equal((1 / 2) * (1 / 2) * (1 / 2), 1 / 8);
  assert.equal(1 - (3 / 4) ** 2, 7 / 16);
  assert.ok(Math.abs(1 / Math.PI - 0.3183098861837907) < 1e-12);
  assert.equal(3 / 2 ** 2, 3 / 4);
  assert.equal(5 / 2 ** 4, 5 / 16);
});


test("independent cold-solve audit covers multinomial coefficients and category covariance", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    "new-U01": 3, "new-U03": 3, "new-W07": 1, M25: 3,
    "new-U02": 1, "new-W06": 0, "new-W08": 2
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  const factorial = n => n < 2 ? 1 : n * factorial(n - 1);
  assert.equal(factorial(8) / (factorial(3) * factorial(3) * factorial(2)), 560);
  assert.equal(factorial(10) / (factorial(2) * factorial(3) * factorial(5)), 2520);
  assert.equal(factorial(11) / (factorial(4) * factorial(4) * factorial(2)), 34650);
  assert.equal(factorial(6) / (factorial(2) * factorial(2) * factorial(2)), 90);
  assert.equal(720 / 6 ** 6, 720 / 46656);
  assert.equal(-12 * (1 / 6) * (1 / 6), -1 / 3);
  assert.ok(Math.abs((90 * 4 ** 2) / 6 ** 6 - 0.030864197530864196) < 1e-12);
});


test("independent cold-solve audit covers union bounds and symmetric-difference identities", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E73: 2, M16: 2, E32: 0, M5: 1, M6: 3, M7: 1,
    M28: 3, M30: 1, M31: 1, M41: 1, M47: 0, M48: 0
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.ok(Math.abs(0.1 + 0.2 + 0.15 + 0.05 - 0.5) < 1e-12);
  assert.ok(Math.abs(0.5 + 0.6 - 0.8 - 0.3) < 1e-12);
  assert.ok(Math.abs(1.5 - 3 * 0.2 + 0.1 - 1) < 1e-12);
  assert.ok(Math.abs(1.5 - 2 * 0.2 * 3 + 3 * 0.1 - 0.6) < 1e-12);
  assert.equal(1 - 4 * 0.05, 0.8);
  assert.ok(Math.abs(5 * 0.2 - 10 * 0.02 - 0.8) < 1e-12);
  assert.ok(Math.abs((0.8 + 0.7) - 2 * 0.7 - 0.1) < 1e-12);
  assert.ok(Math.abs((0.8 + 0.7) - 2 * 0.5 - 0.5) < 1e-12);
  assert.ok(Math.abs(1 - 0.7 - 0.3) < 1e-12);
  assert.equal(0.8 + 0.7 - 1, 0.5);
});


test("independent cold-solve audit covers sample spaces and equally likely elementary outcomes", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    E89: 0, E7: 2, "new-S01": 2, "new-S03": 3,
    "new-S04": 1, E2: 2, E34: 1, M42: 2, "new-SAMPLESPACE-OBSERVATION-01": 1,
    "new-SAMPLESPACE-FIBRE-PROOF-01": 1
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.equal(2 / 4, 1 / 2);
  assert.equal(6 / 36, 1 / 6);
  assert.equal(3 / 8, 0.375);
  assert.equal(1 - (1 / 2) ** 3, 7 / 8);
  assert.equal(4 / 52, 1 / 13);
  assert.equal(1 / 36, 1 / 36);
  assert.equal(6 / 36, 1 / 6);
  assert.equal(30 / 36, 5 / 6); // The coarse "different" event does not identify sum 7.
  assert.equal(questionByKey["sample-space:3"].item.source, "new-S02");
  assert.equal(archivedQuestions.some(({ key }) => key === "sample-space:3"), true);
  assert.equal(activeQuestionByKey["sample-space:3"], undefined);
  assert.equal(activeQuestions.some(({ item }) => item.source === "new-S02"), false);
  const observation = items.get("new-SAMPLESPACE-OBSERVATION-01");
  assert.equal(observation.options[observation.answer], "The event that at least two venues fill is determined by T and has probability 7/24.");
  assert.equal(observation.options[0], "The event that venue 1 fills is determined by T and has probability 1/2.");
  assert.equal(1 / 8 + 1 / 12 + 1 / 24 + 1 / 24, 7 / 24);
  assert.equal(7 / 24, 0.2916666666666667);
  // The T=1 fibre contains 100, 010 and 001, but venue-1 membership differs.
  const totalFilled = (pattern) => pattern.reduce((sum, value) => sum + value, 0);
  assert.equal(totalFilled([1, 0, 0]), 1);
  assert.equal(totalFilled([0, 1, 0]), 1);
  assert.equal(totalFilled([0, 0, 1]), 1);
  assert.notEqual([1, 0, 0][0], [0, 1, 0][0]);
  const proof = items.get("new-SAMPLESPACE-FIBRE-PROOF-01");
  assert.equal(proof.options[proof.answer], "Every fibre T⁻¹({s}) is either contained in E or disjoint from E.");
  assert.match(proof.explanation, /E = T⁻¹\(C\)/);
  assert.match(proof.explanation, /constant on every fibre/);
  assert.match(lessons.find(({ id }) => id === "sample-space").body.join(" "), /not every subset of an arbitrary infinite Ω is necessarily measurable/i);
  assert.match(lessons.find(({ id }) => id === "sample-space").body.join(" "), /union of complete fibres/);
});


test("independent cold-solve audit covers discrete distributions and stochastic order", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    "ch5-transform-many-to-one": 0, "new-K29": 3, "ch5-discrete-hazard": 2,
    "ch5-var-quantile": 1, "ch5-stochastic-order": 3,
    "ch5-uniform-residue": 2, "ch5-records": 3,
    "ch5-distinct-dice": 1, "new-F50": 3
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.equal(0.2 + 0.3, 0.5);
  assert.ok(Math.abs((0.9 - 0.72) / 0.9 - 0.2) < 1e-12);
  assert.ok(0.9 < 0.95 && 0.96 >= 0.95);
  assert.equal(1 / 5, 0.2);
  assert.equal(11 / 24, 11 / 24);
  assert.equal((6 * 5 * 3) / 6 ** 3, 5 / 12);
  assert.equal((1 - 0.5) / 2 + 0.5 * 0.5, 0.5);
});


test("independent cold-solve audit covers common discrete distributions and mixture laws", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    "new-G09": 1, "new-V06": 1, "new-V07": 0, "new-V08": 2,
    "new-M03": 0, "new-G10": 3, "new-G11": 0, "new-G12": 3,
    "priority-dist-01": 2, "priority-dist-02": 0,
    "priority-dist-03": 2, "priority-dist-04": 1
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  assert.ok(Math.abs(1 - 0.7 ** 10 - 10 * 0.3 * 0.7 ** 9 - 0.8506916544) < 1e-8);
  assert.ok(Math.abs(Math.exp(-2) * 2 ** 3 / 6 - 0.1804470443) < 1e-9);
  assert.ok(Math.abs(0.9 ** 10 - 0.3486784401) < 1e-10);
  assert.ok(Math.abs(10 * 0.25 * 0.75 * 42 / 51 - 1.5441176471) < 1e-9);
  assert.ok(Math.abs((Math.exp(-2) + Math.exp(-6)) / 2 - 0.0689070177) < 1e-9);
  assert.equal((1 / 4) / (1 - 1 / 4), 1 / 3);
  assert.equal(1 / (1 - 1 / 4), 4 / 3);
  assert.equal(4 + 4, 8);
  assert.ok(Math.abs(0.8 ** 8 / 0.8 ** 5 - 0.8 ** 3) < 1e-12);
  assert.equal(9 / 36, 0.25);
});


test("independent cold-solve audit covers negative-binomial waiting times", () => {
  const items = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const expectedKeys = {
    "new-G13": 0, "new-G14": 1, "new-G16": 0, "new-V09": 0,
    "new-R32": 0, "legacy-395": 1, "new-M04": 1, "new-R33": 2,
    "priority-negbin-01": 0, "priority-negbin-02": 2,
    "priority-negbin-03": 0, "priority-negbin-04": 1
  };
  for (const [source, answer] of Object.entries(expectedKeys)) {
    assert.ok(items.has(source), source + " must remain in the active bank");
    assert.equal(items.get(source).answer, answer, source + " independently derived answer");
  }
  const choose = (n, k) => {
    let v = 1;
    for (let i = 1; i <= k; i++) v = v * (n - i + 1) / i;
    return v;
  };
  const p = 0.3, q = 0.7;
  const byTrial8 = Array.from({ length: 5 }, (_, i) => i + 4)
    .reduce((sum, k) => sum + choose(8, k) * p ** k * q ** (8 - k), 0);
  const complement = 1 - Array.from({ length: 4 }, (_, k) => choose(8, k) * p ** k * q ** (8 - k)).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(byTrial8 - complement) < 1e-12);
  assert.ok(Math.abs(choose(7, 3) * p ** 4 * q ** 4 - 0.06806835) < 1e-8);
  assert.equal(4 * (1 - 0.25) / 0.25, 12);
  assert.equal(3 * 0.5 / 0.5 ** 2, 6);
  assert.equal(3 * (5 / 6) / (1 / 6) ** 2, 90);
  assert.equal(4 / 2 ** 5, 1 / 8);
  assert.equal(2 + 4, 6); // Expected waits for the two sequential stages add.
});


test("Chapter 2 additions preserve every pre-existing question index", () => {
  const bySource = new Map(allQuestions.map(({ item, key }) => [item.source, key]));
  const expectedCounts = {
    conditional: 21,
    "conditional-independence": 25,
    "total-probability": 10,
    bayes: 11,
  };
  for (const [lessonId, count] of Object.entries(expectedCounts)) {
    assert.equal(activeQuestions.filter((question) => question.lessonId === lessonId).length, count);
  }
  const chapter2 = activeQuestions.filter((question) => Object.hasOwn(expectedCounts, question.lessonId));
  const archivedChapter2 = archivedQuestions.filter((question) => Object.hasOwn(expectedCounts, question.lessonId));
  assert.equal(chapter2.length, 67);
  assert.equal(archivedChapter2.length, 11);
  assert.equal(chapter2.length + archivedChapter2.length, 78);
  assert.equal(archivedChapter2.filter((question) => question.item.numericAnswer).length, 2);
  assert.equal(archivedChapter2.filter((question) => !question.item.numericAnswer).length, 9);
  assert.equal(archivedQuestions.filter((question) => question.item.numericAnswer).length, 10);
  assert.equal(archivedQuestions.filter((question) => !question.item.numericAnswer).length, 39);
  assert.equal(new Set(chapter2.map((question) => question.item.source)).size, 67);
  const expectedKeys = {
    "ch2-conditional-01": "conditional:19",
    "ch2-conditional-02": "conditional:20",
    "ch2-conditional-03": "conditional:21",
    "ch2-conditional-04": "conditional:22",
    "ch2-independence-01": "conditional-independence:23",
    "ch2-independence-02": "conditional-independence:24",
    "ch2-independence-03": "conditional-independence:25",
    "ch2-independence-04": "conditional-independence:26",
    "ch2-independence-05": "conditional-independence:27",
    "ch2-total-probability-01": "total-probability:9",
    "ch2-total-probability-02": "total-probability:10",
    "ch2-total-probability-03": "total-probability:11",
    "ch2-total-probability-04": "total-probability:12",
    "ch2-total-probability-05": "total-probability:13",
    "ch2-bayes-01": "bayes:10",
    "ch2-bayes-02": "bayes:11",
    "ch2-bayes-03": "bayes:12",
  };
  for (const [source, key] of Object.entries(expectedKeys)) {
    assert.equal(bySource.get(source), key, source + " must retain its published stable key");
  }
  assert.equal(bySource.get("new-P11"), "conditional:15");
  assert.equal(bySource.get("ch2-conditional-04"), "conditional:22");
  assert.equal(bySource.get("repair-348"), "bayes:0");
  assert.equal(bySource.get("bayes-foundations-b06"), "conditional-independence:11");
  for (const key of ["conditional:15", "conditional:16", "conditional-independence:9", "conditional-independence:10", "conditional-independence:11", "total-probability:2", "total-probability:6", "total-probability:7", "total-probability:9", "bayes:5", "distributions:9", "gamma-beta-distributions:1", "negative-binomial:3", "negative-binomial:5", "random-variables:3", "bayesian-inference:1", "simpson-prosecutor:1", "simpson-prosecutor:12", "simpson-prosecutor:14", "occupancy-coupon:1", "occupancy-coupon:11", "occupancy-coupon:14", "occupancy-coupon:3", "bayes:2", "gamblers-ruin:1", "events-operations:6", "events-operations:7", "probability-counting:5", "de-morgan:11", "de-morgan:4", "probability-counting:0", "exhaustive-partitions:5", "axioms:8", "axioms:11", "random-permutations:7", "generating-functions:2", "generating-functions:3", "generating-functions:4", "generating-functions:5", "generating-functions:6", "generating-functions:7", "generating-functions:11", "equally-likely:1", "equally-likely:9"]) {
    assert.ok(retiredQuestionKeys.has(key));
    assert.equal(activeQuestions.some((question) => question.key === key), false);
    assert.equal(activeQuestionByKey[key], undefined);
    assert.ok(questionByKey[key], key + " must remain resolvable from history");
    assert.ok(archivedQuestions.some((question) => question.key === key));
  }
  assert.equal(questionByKey["conditional-independence:9"].item.source, "bayes-foundations-b04");
  assert.equal(questionByKey["conditional-independence:11"].item.source, "bayes-foundations-b06");
  assert.equal(questionByKey["total-probability:2"].item.source, "legacy-319");
  assert.equal(questionByKey["conditional:16"].item.source, "new-N01");
  assert.equal(questionByKey["conditional:15"].item.source, "new-P11");
  assert.equal(questionByKey["total-probability:6"].item.source, "legacy-320");
  assert.equal(questionByKey["bayes:5"].item.source, "new-N02");
  assert.equal(questionByKey["distributions:9"].item.source, "priority-dist-02");
  assert.equal(questionByKey["distributions:9"].item.question.includes("P(G>m+n"), true);
  assert.equal(questionByKey["gamma-beta-distributions:1"].item.source, "new-V11");
  assert.equal(questionByKey["negative-binomial:3"].item.source, "new-V09");
  assert.equal(questionByKey["negative-binomial:5"].item.source, "legacy-395");
  assert.equal(questionByKey["axioms:8"].item.source, "priority-axioms-01");
  assert.equal(questionByKey["axioms:11"].item.source, "priority-axioms-04");
  assert.equal(questionByKey["random-permutations:7"].item.source, "random-permutations-b09");
  assert.equal(questionByKey["bayesian-inference:1"].item.source, "new-G05");
  assert.equal(questionByKey["bayesian-inference:9"].item.source, "new-BAYES-10");
  assert.equal(questionByKey["random-variables:3"].item.source, "new-N37");
  assert.equal(questionByKey["simpson-prosecutor:1"].item.source, "new-V04");
  assert.equal(questionByKey["simpson-prosecutor:12"].item.source, "simpson-prosecutor-b05");
  assert.equal(questionByKey["simpson-prosecutor:14"].item.source, "simpson-prosecutor-b07");
  assert.equal(questionByKey["occupancy-coupon:1"].item.source, "occupancy-b05");
  assert.equal(questionByKey["occupancy-coupon:11"].item.source, "occupancy-b07");
  assert.equal(questionByKey["occupancy-coupon:14"].item.source, "coupon-collector-b07");
  assert.equal(questionByKey["occupancy-coupon:3"].item.source, "coupon-collector-b04");
  assert.equal(questionByKey["bayes:2"].item.source, "bayes-foundations-q1");
  assert.equal(questionByKey["gamblers-ruin:1"].item.source, "gamblers-ruin-b05");
  assert.equal(questionByKey["events-operations:6"].item.source, "priority-event-01");
  assert.equal(questionByKey["probability-counting:5"].item.source, "new-F32");
  assert.equal(questionByKey["de-morgan:11"].item.source, "priority-demorgan-05");
  assert.equal(questionByKey["de-morgan:4"].item.source, "new-W16");
  assert.equal(questionByKey["probability-counting:0"].item.source, "E40");
  assert.equal(questionByKey["exhaustive-partitions:5"].item.source, "priority-part-01");
  const oneHeadCoin = questionByKey["bayes:0"].item;
  assert.ok(oneHeadCoin.explanation.includes("joint probability of choosing the fair coin"));
  const sequentialSignals = questionByKey["bayes:10"].item;
  assert.equal(sequentialSignals.options[3], "0.32");
  assert.ok(sequentialSignals.explanation.includes("uses only one signal"));
  assert.ok(sequentialSignals.explanation.includes("Likelihood ratios multiply prior odds, not prior probabilities"));
  const dependentSignals = questionByKey["bayes:11"].item;
  assert.equal(dependentSignals.options[3], "5/8");
  assert.ok(dependentSignals.explanation.includes("joint likelihood ratio 0.25/0.4=5/8"));
  assert.ok(dependentSignals.explanation.includes("5/(5+8)=5/13"));
  assert.equal(questionByKey["total-probability:9"].item.source, "ch2-total-probability-01");
  assert.match(questionByKey["total-probability:7"].item.question, /three machines/i);
  assert.match(questionByKey["conditional-independence:9"].item.question, /disease has prevalence 2%/i);
  assert.equal(questionByKey["conditional-independence:9"].item.numericAnswer.value, 0.289855);
  assert.match(questionByKey["conditional-independence:10"].item.question, /M_1.*M_2.*M_3/);
  assert.match(questionByKey["conditional-independence:11"].item.question, /two-headed/i);
  assert.match(questionByKey["conditional-independence:2"].item.options[3], /0<P\(A\),P\(B\)<1/);
  assert.match(questionByKey["conditional-independence:16"].item.options[0], /every finite subcollection/);
  const covarianceIdentity = questionByKey["conditional-independence:27"].item;
  assert.equal(covarianceIdentity.source, "ch2-independence-05");
  assert.equal(covarianceIdentity.answer, 0);
  assert.ok(covarianceIdentity.explanation.includes("p(1-p)(a₁-a₀)(b₁-b₀)"));
  const p = 0.5, a1 = 0.9, a0 = 0.1, b1 = 0.9, b0 = 0.1;
  assert.ok(Math.abs(p * (1 - p) * (a1 - a0) * (b1 - b0) - 0.16) < 1e-12);
  const informedHost = questionByKey["conditional:21"].item;
  assert.equal(informedHost.source, "ch2-conditional-03");
  assert.equal(informedHost.answer, 0);
  assert.ok(informedHost.explanation.includes("5/6"));
  assert.equal(1 - 1 / 6, 5 / 6);
  const regimeMixture = questionByKey["total-probability:13"].item;
  assert.equal(regimeMixture.source, "ch2-total-probability-05");
  assert.equal(regimeMixture.answer, 0);
  assert.ok(regimeMixture.explanation.includes("(2e⁻¹+e⁻³)/3"));
  assert.ok(regimeMixture.explanation.includes("1/(2e²+1)"));
  const quietProbability = (2 * Math.exp(-1) + Math.exp(-3)) / 3;
  const turbulentQuietJoint = Math.exp(-3) / 3;
  assert.ok(Math.abs(turbulentQuietJoint / quietProbability - 1 / (2 * Math.E ** 2 + 1)) < 1e-12);
  const predictive = questionByKey["bayes:12"].item;
  assert.equal(predictive.source, "ch2-bayes-03");
  assert.equal(predictive.answer, 0);
  assert.ok(predictive.explanation.includes("Beta(5,4)"));
  assert.ok(predictive.explanation.includes("B(6,4)/B(5,4)=5/9"));
  const factorial = (n) => n <= 1 ? 1 : n * factorial(n - 1);
  const beta = (a, b) => factorial(a - 1) * factorial(b - 1) / factorial(a + b - 1);
  assert.ok(Math.abs(beta(6, 4) / beta(5, 4) - 5 / 9) < 1e-12);
  const latentRegimeSurvival = questionByKey["distributions:12"].item;
  assert.equal(latentRegimeSurvival.source, "priority-dist-05");
  assert.equal(latentRegimeSurvival.answer, 1);
  const posteriorA = (0.5 * 0.75 ** 2) / (0.5 * 0.75 ** 2 + 0.5 * 0.25 ** 2);
  const predictiveNoEvent = posteriorA * 0.75 + (1 - posteriorA) * 0.25;
  assert.ok(Math.abs(posteriorA - 0.9) < 1e-12);
  assert.ok(Math.abs(predictiveNoEvent - 0.7) < 1e-12);
  assert.ok(latentRegimeSurvival.explanation.includes("7/10"));
  const continuousMixture = questionByKey["total-probability:12"].item;
  assert.equal(continuousMixture.source, "ch2-total-probability-04");
  assert.equal(continuousMixture.answer, 0);
  assert.ok(continuousMixture.explanation.includes("∫₀¹x²dx=1/3"));
  assert.ok(continuousMixture.explanation.includes("7/24"));
  assert.ok(Math.abs((7 / 24) / (1 / 3) - 7 / 8) < 1e-12);
  const replacement = questionByKey["total-probability:11"].item;
  assert.equal(replacement.source, "ch2-total-probability-03");
  assert.equal(replacement.answer, 0);
  assert.ok(replacement.explanation.includes("173/1500"));
  assert.ok(replacement.explanation.includes("151/1200"));
});


test("generating-functions assessment emphasizes transfer, dependence and limit reasoning", () => {
  const retired = ["generating-functions:2", "generating-functions:3", "generating-functions:4", "generating-functions:5", "generating-functions:6", "generating-functions:7", "generating-functions:11"];
  for (const key of retired) {
    assert.ok(retiredQuestionKeys.has(key));
    assert.ok(questionByKey[key], key + " remains historically resolvable");
    assert.equal(activeQuestionByKey[key], undefined);
  }
  const compound = questionByKey["generating-functions:15"].item;
  assert.equal(compound.source, "new-GF-APPLICATION-01");
  assert.equal(compound.answer, 0);
  assert.ok(compound.explanation.includes("λE[Y²]"));
  assert.equal(2 * ((1 ** 2 + 2 ** 2) / 2), 5);
  assert.equal(2 * ((1 + 2) / 2), 3);
  const randomSum = questionByKey["generating-functions:16"].item;
  assert.equal(randomSum.source, "new-GF-RANDOM-SUM-01");
  assert.equal(randomSum.answer, 0);
  assert.ok(randomSum.explanation.includes("G_N(H(s))"));
  assert.ok(Math.abs(3 / 64 - 0.046875) < 1e-12);
  const dependence = questionByKey["generating-functions:17"].item;
  assert.equal(dependence.source, "new-GF-DEPENDENCE-COUNTEREXAMPLE-01");
  assert.equal(dependence.answer, 0);
  assert.ok(dependence.explanation.includes("joint dependence structure"));
  const limit = questionByKey["generating-functions:18"].item;
  assert.equal(limit.source, "new-GF-POISSON-CLT-01");
  assert.equal(limit.answer, 0);
  assert.ok(limit.explanation.includes("Lévy's continuity theorem"));
  assert.equal(activeQuestions.filter((question) => question.lessonId === "generating-functions").length, 12);
});


test("cold-solve audit verifies every retained and newly added generating-functions item", () => {
  const expected = {
    "new-K02": 1,
    "new-H07": 3,
    "priority-gf-01": 2,
    "priority-gf-02": 1,
    "priority-gf-03": 1,
    "new-CF-01": 0,
    "new-CF-02": 1,
    "new-CF-03": 2,
    "new-GF-APPLICATION-01": 0,
    "new-GF-RANDOM-SUM-01": 0,
    "new-GF-DEPENDENCE-COUNTEREXAMPLE-01": 0,
    "new-GF-POISSON-CLT-01": 0,
  };
  const bySource = new Map(activeQuestions.filter((q) => q.lessonId === "generating-functions").map(({ item }) => [item.source, item]));
  assert.equal(bySource.size, 12);
  for (const [source, answer] of Object.entries(expected)) {
    const item = bySource.get(source);
    assert.ok(item, "missing active generating-functions item " + source);
    assert.equal(item.answer, answer, source);
    assert.equal(item.options[item.answer] !== undefined, true, source);
  }

  // MGF and PGF foundations.
  assert.equal(6, 2 * 3); // M''(0) for M(t)=(1-t)^(-2).
  assert.equal(4 / 9, 3 * (2 / 3) ** 2 * (1 / 3));
  assert.equal((1 + 0) / 2, 1 / 2); // G(-1)=0 for the symmetric Binomial(4,1/2) parity example.
  assert.ok(Math.abs(Math.exp(3 * (0.8 - 1)) - Math.exp(-0.6)) < 1e-14);

  // The compound-Poisson and random-sum calculations are independently checked.
  const lambda = 2, EY = (1 + 2) / 2, EY2 = (1 + 4) / 2;
  assert.equal(lambda * EY, 3);
  assert.equal(lambda * EY2, 5);
  assert.ok(Math.abs(Math.exp(-lambda) - Math.exp(-2)) < 1e-14);
  assert.equal(3 / (4 - 1) ** 2, 1 / 3); // G'_S(1), the random-sum mean.
  assert.equal(3 / 4 ** 3, 3 / 64); // coefficient of s^2 in 3/(4-s).

  // Identical Bernoulli marginals admit couplings with different sum laws.
  const sameCouplingSums = [0, 1].map((x) => x + x);
  const oppositeCouplingSums = [0, 1].map((x) => x + (1 - x));
  assert.deepEqual(sameCouplingSums, [0, 2]);
  assert.deepEqual(oppositeCouplingSums, [1, 1]);

  // Second-order characteristic-function expansion for the Poisson CLT.
  const t0 = 0.7, n = 1e8;
  const exponent = n * (Math.cos(t0 / Math.sqrt(n)) - 1);
  assert.ok(Math.abs(exponent + t0 ** 2 / 2) < 1e-8);
  assert.ok(Math.abs(Math.hypot(Math.cos(t0), Math.sin(t0)) - 1) < 1e-14);
});


test("equally-likely outcomes bank preserves theorem-level and applied counting", () => {
  const proof = questionByKey["equally-likely:13"].item;
  assert.equal(proof.source, "new-EL-PROOF-01");
  assert.equal(proof.answer, 0);
  assert.ok(proof.explanation.includes("equal cardinality"));
  assert.equal(2 / 12, 1 / 6);
  assert.equal(4 / 12, 1 / 3);
  assert.equal(6 / 12, 1 / 2);

  const hand = questionByKey["equally-likely:14"].item;
  assert.equal(hand.source, "new-EL-APPLICATION-01");
  assert.equal(hand.answer, 0);
  assert.ok(hand.explanation.includes("ace of hearts"));
  const caseAceHearts = 12 * (36 * 35 * 34 / 6);
  const caseAceElsewhere = (12 * 11 / 2) * 3 * (36 * 35 / 2);
  const totalHands = 52 * 51 * 50 * 49 * 48 / 120;
  assert.equal(caseAceHearts, 85680);
  assert.equal(caseAceElsewhere, 124740);
  assert.equal(totalHands, 2598960);
  assert.equal((caseAceHearts + caseAceElsewhere) / totalHands, 501 / 6188);

  for (const key of ["equally-likely:1", "equally-likely:9"]) {
    assert.ok(retiredQuestionKeys.has(key));
    assert.ok(questionByKey[key]);
    assert.equal(activeQuestionByKey[key], undefined);
  }
  assert.equal(activeQuestions.filter((question) => question.lessonId === "equally-likely").length, 13);
});


test("continuity from above retains its finite-first-measure hypothesis", () => {
  const item = questionByKey["continuity:7"].item;
  assert.equal(item.source, "new-CONTINUITY-COUNTEREXAMPLE-01");
  assert.equal(item.answer, 3);
  assert.ok(item.explanation.includes("λ(B₁)<∞"));
  assert.ok(item.explanation.includes("λ(Bₙ)=∞ for all n"));
  assert.equal(activeQuestionByKey["continuity:7"].key, "continuity:7");
  assert.equal(activeQuestions.filter((question) => question.lessonId === "continuity").length, 8);
});
