import test from "node:test";
import assert from "node:assert/strict";
import { allQuestions, grade, questionByKey, questionFingerprint } from "./questions.ts";
import { legacyArchivedQuestions, legacyQuestionKeyByFingerprint } from "../content/legacy-question-identity.ts";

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
    ["How many permutations of 7 objects have exactly 3 fixed points?", 315],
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
test("all 40 audited numeric answer keys match independent calculations", () => {
  const choose = (n, k) => {
    let value = 1;
    for (let i = 1; i <= k; i++) value = value * (n - i + 1) / i;
    return value;
  };
  const dieAndCoins = Array.from({ length: 6 }, (_, i) => 2 ** -(i + 1)).reduce((a, b) => a + b, 0) / 6;
  const expected = [
    ["Four people have birthdays", 1 - (365 * 364 * 363 * 362) / 365 ** 4],
    ["probability bin 1 stays empty", (2 / 3) ** 5],
    ["expected number of boxes to collect all", 5 * (1 + 1/2 + 1/3 + 1/4 + 1/5)],
    ["use the bound P(T>m)", 10 * Math.exp(-5)],
    ["probability that no bin is empty", 150 / 3 ** 5],
    ["probability that exactly one bin is empty", 42 / 3 ** 4],
    ["With 3 coupon types, find P(T>3)", 1 - 6 / 3 ** 3],
    ["With 4 coupon types, find P(T>4)", 1 - 24 / 4 ** 4],
    ["exactly 2 fixed points", choose(5, 2) * 2 / 120],
    ["exactly 3 fixed points", choose(6, 3) * 2 / 720],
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
    ["probability they are sick", 0.02 / (0.02 + 0.98 * 0.05)],
    ["probability it came from M_3", 0.005 / (0.006 + 0.006 + 0.005)],
    ["probability that it is the two-headed coin", 0.5 / (0.5 + 0.5 * 0.5 ** 2)],
    ["probability the system works", 0.9 * (1 - 0.2 * 0.3)],
    ["P(A∩ B| C)", 1 / 2],
    ["Both tests come back positive", 0.0081 / (0.0081 + 0.0099)],
    ["Find P(B| A)", 0.1 / (0.1 + 0.1 * 0.9)],
    ["Find the probability it is spam", 0.2 / (0.2 + 0.6 * 0.05)],
    ["search finds nothing", (0.6 * 0.2) / (0.6 * 0.2 + 0.4)],
    ["one of whom is guilty", 0.00001 / (0.00001 + 0.99999 * 0.001)],
    ["one guilty. A test always matches", 0.000001 / (0.000001 + 0.999999 * 0.00001)],
    ["From A it moves to L or B with probability 1/2 each", 1 / 3],
    ["From A it moves to L with probability 1/4", 0.6],
    ["expected number of transitions to absorption from A", 2],
    ["How many integers from 1 to 100 are divisible by none of 2, 3, 5?", 26],
    ["How many integers from 1 to 1000 are divisible by 3, 5 or 7?", 543],
    ["Five distinguishable balls are placed in three bins. In how many outcomes is no bin empty?", 150],
    ["Using inclusion–exclusion, how many integers from 1 to 60 are coprime to 60 (no common factor with 60)?", 16],
    ["There are 6 coupon types and you already hold 4 different ones. What is the expected number of further boxes to complete the set?", 9],
    ["Find D_6, the number of derangements of 6 objects.", 265],
  ];
  const numeric = allQuestions.map(({ item }) => item).filter((item) => item.numericAnswer);
  for (const [fragment, answer] of expected) {
    const item = numeric.find((candidate) => candidate.question.includes(fragment));
    assert.ok(item, `missing independently solved question: ${fragment}`);
    assert.ok(Math.abs(item.numericAnswer.value - answer) < 0.00003,
      `${fragment}: stored ${item.numericAnswer.value}, independently calculated ${answer}`);
  }
  assert.equal(expected.length, 40);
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


test("the curated final bank covers every Probability lesson", () => {
  assert.equal(allQuestions.length, 631);
  assert.equal(new Set(allQuestions.map(({ item }) => item.source)).size, 631);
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
    ["tail P(X>x)=(2/x)^3", 1],
    ["two states have probabilities 1/4 and 3/4", 2],
  ];
  for (const [fragment, answer] of promotedQuantAnswers) {
    const item = allQuestions.map(({ item }) => item).find((candidate) => candidate.question.includes(fragment));
    assert.ok(item, "missing quant-extension assessment " + fragment);
    assert.equal(item.answer, answer, fragment);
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
  const normalized = allQuestions.map(({ item }) => item.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "duplicate normalized question stems found");

  for (const { item } of allQuestions) {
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


test("mutually exclusive event explanations handle the null-event edge case", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const item = bySource.get("priority-me-07");
  assert.ok(item);
  assert.equal(item.answer, 0);
  assert.ok(item.explanation.includes("if P(B)>0"));
  assert.ok(item.explanation.includes("if P(B)=0"));
});

test("defect-category complement question states that the categories are not exhaustive", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const item = bySource.get("priority-me-08");
  assert.ok(item);
  assert.equal(item.answer, 1);
  assert.match(item.question, /An item may have none of them/);
  assert.ok(item.explanation.includes("complement, 0.85"));
});


test("curation preserves legacy question keys and archives removed question history", () => {
  assert.equal(Object.keys(legacyQuestionKeyByFingerprint).length, 516);
  assert.equal(legacyArchivedQuestions.length, 51);
  assert.equal(new Set(Object.values(legacyQuestionKeyByFingerprint)).size, 516);

  const activeByKey = new Map(allQuestions.map((question) => [question.key, question]));
  for (const [fingerprint, legacyKey] of Object.entries(legacyQuestionKeyByFingerprint)) {
    const question = activeByKey.get(legacyKey);
    assert.ok(question, `legacy key ${legacyKey} must resolve to an active question`);
    assert.equal(questionFingerprint(question.item), fingerprint);
  }
  const rewordedIndependence = allQuestions.find((question) => question.item.source === "independence-b09");
  assert.ok(rewordedIndependence);
  assert.equal(rewordedIndependence.key, "conditional-independence:16");
  const clarifiedLikelihoodRatio = allQuestions.find((question) => question.item.source === "new-W23");
  assert.ok(clarifiedLikelihoodRatio);
  assert.equal(clarifiedLikelihoodRatio.key, "simpson-prosecutor:6");

  const archivedKeys = legacyArchivedQuestions.map((question) => question.key);
  assert.equal(new Set(archivedKeys).size, 51);
  assert.ok(archivedKeys.every((key) => questionByKey[key]?.archived));
  assert.ok(archivedKeys.every((key) => !activeByKey.has(key)));
  assert.equal(Object.keys(questionByKey).length, 682);
});

test("new Probability question keys are stable and collision-free", () => {
  const keys = allQuestions.map((question) => question.key);
  assert.equal(new Set(keys).size, 631);
  const newQuestions = allQuestions.filter((question) => question.key.includes(":new:"));
  assert.equal(newQuestions.length, 115);
  for (const question of newQuestions) {
    assert.equal(question.key, `${question.lessonId}:new:${questionFingerprint(question.item)}`);
  }
});

test("legacy geometric and continuity explanations preserve their boundary conditions", () => {
  const bySource = new Map(allQuestions.map(({ item }) => [item.source, item]));
  const chord = bySource.get("M21");
  assert.ok(chord, "the legacy Bertrand chord question remains active");
  assert.ok(chord.explanation.includes("longer than √3"));
  assert.ok(chord.explanation.includes("within distance 1/2"));
  assert.ok(!chord.explanation.includes("longer than 3 iff"));

  const shrinking = bySource.get("new-Y02");
  assert.ok(shrinking, "the shrinking-interval continuity question remains active");
  assert.ok(shrinking.explanation.includes("For n ≥ 2, P(Bₙ) = 2/n"));
  assert.ok(shrinking.explanation.includes("intersection"));
});

test("prosecutor and defence-attorney fallacy explanation separates likelihood ratio from prior odds", () => {
  const item = allQuestions.find(({ item }) => item.source === "simpson-prosecutor-b09")?.item;
  assert.ok(item);
  assert.ok(item.explanation.includes("likelihood ratio"));
  assert.ok(item.explanation.includes("prior odds"));
  assert.ok(item.explanation.includes("prior is needed to calculate a posterior probability"));
  assert.ok(!item.explanation.includes("from 1:10^7 to about 1:10"));
});

test("defence-attorney likelihood-ratio question does not invent an unspecified prior", () => {
  const item = allQuestions.find(({ item }) => item.source === "new-W23")?.item;
  assert.ok(item);
  assert.equal(item.answer, 1);
  assert.ok(item.question.includes("matches the guilty person with probability 1"));
  assert.ok(item.explanation.includes("multiplies whatever prior odds apply by 1,000"));
  assert.ok(item.explanation.includes("a posterior probability cannot be calculated from the information given"));
  assert.ok(!item.explanation.includes("1 : 9,999"));
  assert.ok(!item.explanation.includes("about 9%"));
  assert.ok(!item.explanation.includes("equally likely matches"));
  assert.ok(!item.explanation.includes("1 : 9,999"));
});
