import { lessons, type Difficulty, type QuizItem } from "../content";

export type Status = "correct" | "incorrect" | "partial" | "unattempted";

export type Q = {
  key: string; // "lessonId:index" - the same key the first release used for saved answers
  lessonId: string;
  index: number;
  rank: number; // the sequence (chapter) this topic belongs to
  item: QuizItem;
  difficulty: Difficulty;
};

/**
 * Retired items remain in the canonical catalogue at their original array
 * positions so historical attempts, bookmarks and test results keep resolving.
 * Only activeQuestions may feed new practice, tests, mastery and progress totals.
 */
export const retiredQuestionKeys: ReadonlySet<string> = new Set([
  "conditional-independence:10", // repeated three-machine posterior; retained as a canonical task in the total-probability/Bayes sequence.
  "conditional-independence:11", // duplicate one-head double-headed-coin Bayes item; retained in Bayes lesson.
  "total-probability:7", // repeated three-machine posterior; retained in Bayes foundations and supplier-posterior sequence.
  "conditional-independence:9", // standalone diagnostic posterior belongs in Bayes; replaced by a conditional-covariance identity.
  "total-probability:2", // repetitive two-source weighted defect-rate average; replaced by a continuous-mixture application.
  "bayes:5", // repeated equal-prior coin likelihood calculation; replaced by posterior-predictive inference for an unknown Bernoulli parameter.
  "total-probability:6", // diagnostic-test posterior is Bayes inference, not a total-probability exercise; replaced by a regime-mixture arrival model.
  "conditional:16", // repeats the ignorant-host Monty Hall protocol already tested at conditional:4; replaced by a distinct informed-host six-door protocol.
  "conditional:15", // repeats the prior-likelihood-normalisation posterior already represented by the three-supplier example in Total Probability.
  "total-probability:9", // repeats the finite three-source defect-rate posterior already covered by the paired supplier example and Bayes foundations.
  "distributions:9", // repeats the applied geometric memorylessness item at distributions:0; replaced by latent-regime predictive survival.
  "gamma-beta-distributions:1", // repeats the Beta variance plug-in at gamma-beta-distributions:2; retain the skewed-parameter example.
  "negative-binomial:3", // repeats the negative-binomial point-mass calculation at negative-binomial:0 with different numbers only.
  "negative-binomial:5", // repeats the same negative-binomial point-mass calculation; retain the general third-success example.
  "random-variables:3", // a second direct finite-support expectation plug-in; retain the more general weighted five-point expectation.
  "bayesian-inference:1", // repeats the routine Beta posterior-mean update; retain the zero-success boundary case and replace this slot with Gamma–Poisson predictive uncertainty.
  "simpson-prosecutor:1", // repeats the rare-positive Bayes calculation represented by the larger-database DNA example.
  "simpson-prosecutor:12", // another parameter-only false-positive/base-rate calculation; retain one canonical rare-event application.
  "simpson-prosecutor:14", // repeats the same prior-times-likelihood-ratio calculation at a different scale.
  "occupancy-coupon:1", // a small-n birthday plug-in duplicates the same collision calculation; retain the canonical 23-person problem.
  "occupancy-coupon:11", // same 5-balls/3-bins no-empty-bin event is counted in advanced-counting:4; retain the exact counting foundation.
  "occupancy-coupon:14", // repeats the coupon-collector P(T>n) inclusion-exclusion template; retain the four-type version.
  "occupancy-coupon:3", // repeats the standard coupon-collector expectation already represented by the six-face die problem.
  "bayes:2", // repeats the factory-source posterior template retained in Total Probability and Conditional Probability.
  "gamblers-ruin:1", // symmetric two-state hitting-probability plug-in duplicates the retained asymmetric two-state system.
  "events-operations:3", // same subset-difference calculation and numerical data as retained events-operations:8; keep the misconception-focused explanation.
  "set-theory:9", // definition-recall item duplicates the σ-algebra axioms in the lesson and concrete closure checks retained elsewhere in this bank.
  "events-operations:6", // direct symmetric-difference substitution duplicates the retained two-step exactly-one calculation in properties:1.
  "events-operations:7", // repeats the three-event inclusion–exclusion substitution already tested in the richer count-based example at events-operations:4.
  "probability-counting:5", // a second two-dice stopping race; retain the distinct 7-versus-11 race.
  "de-morgan:11", // repeats a divisibility-complement count already represented by de-morgan:1.
  "de-morgan:4", // identical-component failure probability is a parameter-only repeat of the heterogeneous sensor complement item.
  "probability-counting:0", // one-step at-least-one-six calculation is subsumed by the comparison and threshold questions.
  "exhaustive-partitions:5", // direct three-group weighted-average substitution repeats the retained partition example.
  "axioms:8", // repeats the Fréchet lower-bound impossibility calculation at axioms:7 with changed numbers.
  "axioms:11", // repeats the nonempty probability-zero event distinction already demonstrated by the infinite null event at axioms:2.
  "random-permutations:7", // repeats the choose-k-fixed-points times derangement calculation at random-permutations:1 with different n and k.
  "generating-functions:2", // another MGF derivative/variance substitution; retain the more general MGF moment-derivative foundation.
  "generating-functions:3", // a geometric PGF coefficient plug-in duplicates the retained binomial coefficient-recovery foundation.
  "generating-functions:4", // finite-support PGF mean is a one-step derivative substitution.
  "generating-functions:5", // Poisson superposition repeats the independent-transform product rule without adding a new reasoning demand.
  "generating-functions:6", // scaling an MGF is a single argument substitution, not a distinct application.
  "generating-functions:7", // Poisson buyer thinning duplicates the retained explicit Poisson-thinning identity.
  "equally-likely:1", // two-person birthday collision is a small-parameter instance of the birthday-collision problem retained in Occupancy and Coupon Collecting.
  "equally-likely:9", // another two-dice prime-sum count repeats the sum-frequency enumeration already exercised by the retained dice-sum and three-dice counting questions.
  "counting:2", // duplicates the exact five-person adjacent-pair block calculation already worked in the counting lesson; retain the general linear-adjacency probability theorem.
  "combinations:0", // same-suit two-card probability is a context/parameter variant of the retained two-category hypergeometric foundation at combinations:1.
  "combinations:2", // restricted committee count repeats the lesson’s worked committee example and the counting lesson’s restricted-committee calculation.
  "multinomials:1", // another direct repeated-letter coefficient calculation; retain the richer four-category MISSISSIPPI arrangement.
  "generating-functions:11", // numeric parity substitution duplicates the retained general parity-extraction identity at generating-functions:8.
  "sample-space:3", // another one-step ordered-dice count; retain the sum-7 enumeration and replace this slot with the general observation-fibre criterion.
]);

export const allQuestions: Q[] = lessons.flatMap((l) =>
  l.quiz.map((item, index) => ({ key: `${l.id}:${index}`, lessonId: l.id, index, rank: l.rank, item, difficulty: item.difficulty ?? "easy" })),
);

const unknownRetiredKeys = [...retiredQuestionKeys].filter((key) => !allQuestions.some((question) => question.key === key));
if (unknownRetiredKeys.length) {
  throw new Error("Retired Probability question keys are missing from the historical catalogue: " + unknownRetiredKeys.join(", "));
}

export const archivedQuestions: Q[] = allQuestions.filter((question) => retiredQuestionKeys.has(question.key));
export const activeQuestions: Q[] = allQuestions.filter((question) => !retiredQuestionKeys.has(question.key));
export const questionByKey: Record<string, Q> = Object.fromEntries(allQuestions.map((q) => [q.key, q]));
export const activeQuestionByKey: Record<string, Q> = Object.fromEntries(activeQuestions.map((q) => [q.key, q]));

export const correctSet = (item: QuizItem) => item.numericAnswer ? [] : item.answers ?? [item.answer];
export const isMulti = (item: QuizItem) => (item.answers?.length ?? 0) > 1;

/** Marks an answer. A normal question is right or wrong; a multi-select question earns partial credit. */
export function grade(item: QuizItem, picked: number[]): { score: number; status: Exclude<Status, "unattempted"> } {
  if (item.numericAnswer) {
    const valid = picked.length === 1 && Number.isFinite(picked[0]);
    // When a prompt specifies decimal places, do not accept a value outside the
    // rounding interval for that precision, even if the bank's generic tolerance is wider.
    const precision = item.question.match(/\bto\s+(\d+)\s+decimal\s+places?\b/i);
    const places = precision ? Math.min(15, Number(precision[1])) : undefined;
    const target = places === undefined ? item.numericAnswer.value : Number(item.numericAnswer.value.toFixed(places));
    const requestedTolerance = places === undefined ? Number.POSITIVE_INFINITY : 0.5 * 10 ** -places;
    const tolerance = Math.min(item.numericAnswer.tolerance, requestedTolerance);
    const roundingSlack = Number.EPSILON * Math.max(1, Math.abs(target)) * 4;
    const distance = valid ? Math.abs(picked[0] - target) : Number.POSITIVE_INFINITY;
    // Exact rounded targets always pass. Midpoint ties are excluded because
    // the prompt does not specify a tie-breaking convention (half-up/even).
    const correct = valid && (distance === 0 || distance < tolerance - roundingSlack);
    return { score: correct ? 1 : 0, status: correct ? "correct" : "incorrect" };
  }
  const right = correctSet(item);
  if (!isMulti(item)) {
    const ok = picked.length === 1 && picked[0] === item.answer;
    return { score: ok ? 1 : 0, status: ok ? "correct" : "incorrect" };
  }
  // Treat a malformed selection as incorrect. Counting duplicate picks as separate
  // hits would let one correct option be repeated to manufacture full credit.
  const uniquePicks = new Set(picked);
  const malformed = uniquePicks.size !== picked.length
    || picked.some((p) => !Number.isInteger(p) || p < 0 || p >= item.options.length);
  if (malformed) return { score: 0, status: "incorrect" };
  const hits = picked.filter((p) => right.includes(p)).length;
  const wrong = picked.length - hits;
  const score = Math.max(0, (hits - wrong) / right.length);
  return { score, status: score === 1 ? "correct" : score > 0 ? "partial" : "incorrect" };
}
