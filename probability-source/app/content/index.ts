import type { Example, Lesson } from "./types";
import { pad2 } from "./types";
import { rank09 } from "./rank09";
import { rank09Extra } from "./rank09-extra";
import { legacyLessons } from "./legacy";
import { mcqByLesson } from "./rank09-mcq";
import { mcqSources } from "./rank09-meta";
import { theoryAdditions, geometricProbability, borelCantelli } from "./chapter1-theory";
import { problemsA } from "./chapter1-problems-a";
import { problemsB } from "./chapter1-problems-b";
import { problemsC } from "./chapter1-problems-c";
import { pathwayLessons } from "./pathway-lessons";
import { advancedPathwayLessons } from "./pathway-lessons-advanced";
import { quantExtensionLessons } from "./pathway-lessons-quant";
import { probabilityPackLessons } from "./probability-pack";
import { probabilityPackAdditions } from "./probability-pack-additions";
import { chapterPackAdditions } from "./probability-chapters-01-05-additions";
import { sampleSpacePractice } from "./lesson-09-1-practice";
import { chapter1LessonAids, chapter1ProblemAids } from "./chapter1-study";
import { chapter1Worked } from "./chapter1-worked";
import { chapter1Derivations, chapter1Figures, isRepeatedParagraph } from "./chapter1-derivations";
import { finalQuizBank } from "./probability-final-bank";
import { expectedValueBody, expectedValueFormulas, expectedValueProblems, expectedValueWorked } from "./expected-value";
import { probabilityDepthAdditions } from "./probability-depth-additions";
import { probabilityPracticeAdditions } from "./probability-practice-additions";

export { pathways } from "./pathways";
export { coverageAreas } from "./coverage";

export * from "./types";
export * from "./backgrounds";

// Explicit teaching order for sequences whose source files are assembled from multiple chapters.
const rank09Order = [
  "sample-space", "events-operations", "set-theory", "mutually-exclusive", "exhaustive-partitions",
  "counting", "combinations", "multinomials",
  "axioms", "properties", "equally-likely", "probability-counting", "geometric-probability",
  "de-morgan", "continuity",
];
const rank02Order = [
  "limit-theorems", "limit-theorems-deep",
  "concentration-inequalities", "chernoff-hoeffding", "heavy-tails-extremes", "borel-cantelli",
  "likelihood-estimation", "confidence-hypothesis-tests",
];
const rank08Order = ["advanced-counting", "occupancy-coupon", "random-permutations"];
const rank07Order = ["conditional", "conditional-independence", "total-probability"];
const rank06Order = ["bayes", "bayesian-inference"];
const rank05Order = ["random-variables", "distributions", "discrete-distributions", "negative-binomial"];
const rank04Order = ["expectation-variance", "continuous-rv", "normal-distribution", "gamma-beta-distributions"];
const rank03Order = [
  "joint-distributions", "conditional-expectation", "joint-transformations", "multivariate-normal",
  "sums-convolution", "generating-functions", "order-statistics", "copulas-dependence",
];
const rank01Order = [
  "markov", "markov-chain-analysis", "random-walks", "brownian-motion", "branching-processes",
  "poisson-processes", "reliability-hazards",
];
const rank00Order = ["measure-theoretic-foundations", "martingales", "change-of-measure", "renewal-queueing", "monte-carlo", "mcmc", "bayesian-computation"];
const position = (l: Lesson) => {
  const order = l.rank === 9 ? rank09Order : l.rank === 8 ? rank08Order : l.rank === 7 ? rank07Order : l.rank === 6 ? rank06Order : l.rank === 5 ? rank05Order : l.rank === 4 ? rank04Order : l.rank === 3 ? rank03Order : l.rank === 2 ? rank02Order : l.rank === 1 ? rank01Order : l.rank === 0 ? rank00Order : null;
  if (!order) return 0;
  const i = order.indexOf(l.id);
  return i === -1 ? order.length : i;
};

// Chapter 1 problem set (54 problems), keyed by lesson id.
const problems: Record<string, Example[]> = {};
for (const part of [problemsA, problemsB, problemsC]) {
  for (const [id, list] of Object.entries(part)) problems[id] = [...(problems[id] ?? []), ...list];
}

// Adds the textbook theory, the worked problems and the practice questions to each rank 09 lesson.
const enrich = (l: Lesson): Lesson => {
  const depth = probabilityDepthAdditions[l.id];
  const source: Lesson = depth ? {
    ...l,
    body: [...l.body, ...(depth.body ?? [])],
    formulas: [...l.formulas, ...(depth.formulas ?? [])],
    examples: [...l.examples, ...(depth.examples ?? [])],
    quiz: [...l.quiz, ...(depth.quiz ?? [])],
  } : l;
  const base: Lesson = source.rank === 9 ? (() => {
    const add = theoryAdditions[source.id];
    return {
      ...source,
      body: [...source.body, ...(add?.body ?? [])],
      formulas: [...source.formulas, ...(add?.formulas ?? [])],
      examples: [...source.examples, ...(add?.examples ?? []), ...(problems[source.id] ?? [])],
      quiz: [
        ...source.quiz.map((q) => ({ ...q, difficulty: q.difficulty ?? ("easy" as const) })),
        ...(mcqByLesson[source.id] ?? []).map((q, i) => {
          const sourceId = mcqSources[source.id]?.[i];
          return { ...q, source: sourceId, difficulty: sourceId?.startsWith("M") ? ("medium" as const) : ("easy" as const) };
        }),
      ],
    };
  })() : source;
  const packParts = [probabilityPackAdditions[base.id], chapterPackAdditions[base.id]].filter(Boolean);
  if (packParts.length === 0) return base;
  return {
    ...base,
    body: [...base.body, ...packParts.flatMap((part) => part?.body ?? [])],
    formulas: [...base.formulas, ...packParts.flatMap((part) => part?.formulas ?? [])],
    examples: [...base.examples, ...packParts.flatMap((part) => part?.examples ?? [])],
    quiz: [...base.quiz, ...packParts.flatMap((part) => part?.quiz ?? [])],
  };
};

// The reviewed quant-prep bank (MCQ-QS) replaces every earlier quiz source for the lessons it covers.
const withFinalQuiz = (l: Lesson): Lesson => (finalQuizBank[l.id] ? { ...l, quiz: finalQuizBank[l.id] } : l);

const withSampleSpacePractice = (l: Lesson): Lesson => (l.id === "sample-space" ? { ...l, examples: [...l.examples, ...sampleSpacePractice] } : l);

const withChapter1Aids = (l: Lesson): Lesson => {
  const aid = chapter1LessonAids[l.id];
  if (!aid) return l;
  // Basics first: the opening problem goes after the plain introduction, before the first formal statement.
  const theory = [...l.body.filter((t) => !isRepeatedParagraph(t)), ...(chapter1Derivations[l.id] ?? [])];
  const formal = theory.findIndex((t) => /^(Definition|Theorem)|§/.test(t));
  const cut = formal > 0 ? formal : theory.length;
  return {
    ...l,
    figure: chapter1Figures[l.id],
    body: [...theory.slice(0, cut), "Opening problem. " + aid.opening, ...theory.slice(cut)],
    // Shown after the worked examples, so the order is: examples, failure case, opening solution.
    closing: ["Where it goes wrong. " + aid.trap, "Solving the opening problem. " + aid.openingSolution],
    worked: chapter1Worked[l.id],
    examples: l.examples.map((e) => {
      const number = e.title.match(/^Problem (\d+\.\d+)/)?.[1];
      return number && chapter1ProblemAids[number] ? { ...e, ...chapter1ProblemAids[number] } : e;
    }),
  };
};

const withExpectedValue = (l: Lesson): Lesson => (l.id === "expectation-variance" ? {
  ...l,
  figure: "two-heads-states",
  body: [...expectedValueBody, ...l.body],
  formulas: [...l.formulas, ...expectedValueFormulas],
  examples: [...expectedValueWorked, ...l.examples, ...expectedValueProblems],
} : l);

const withProbabilityPractice = (l: Lesson): Lesson => {
  const additions = probabilityPracticeAdditions[l.id] ?? [];
  return additions.length ? { ...l, examples: [...l.examples, ...additions] } : l;
};

// Lessons are listed from rank 09 down to rank 00, in teaching order.
export const lessons: Lesson[] = [...rank09, ...rank09Extra, geometricProbability, borelCantelli, ...legacyLessons, ...pathwayLessons, ...advancedPathwayLessons, ...quantExtensionLessons, ...probabilityPackLessons]
  .map(enrich)
  .map(withProbabilityPractice)
  .map(withFinalQuiz)
  .map(withExpectedValue)
  .map(withChapter1Aids)
  .map(withSampleSpacePractice)
  .sort((a, b) => b.rank - a.rank || position(a) - position(b));

// Chapter number shown in the interface, e.g. "09.1" is the first lesson of rank 09.
export const unitOf: Record<string, string> = {};
{
  const seen: Record<number, number> = {};
  for (const l of lessons) {
    seen[l.rank] = (seen[l.rank] ?? 0) + 1;
    unitOf[l.id] = `${pad2(l.rank)}.${seen[l.rank]}`;
  }
}
