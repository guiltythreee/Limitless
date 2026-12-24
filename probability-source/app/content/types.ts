export type Difficulty = "easy" | "medium" | "hard";

export type QuizItem = {
  question: string;
  options: string[];
  /** Numeric-response items use this target instead of answer-option indexes. */
  numericAnswer?: { value: number; tolerance: number; unit?: string };
  answer: number; // index of the single correct option (unused for numeric-response items)
  explanation: string;
  difficulty?: Difficulty; // missing means "easy"
  // Multi-select questions list every correct option here; they are graded with partial credit.
  answers?: number[];
  source?: string; // id in the question bank, e.g. "E12"
};

export type Example = {
  title: string;
  problem: string;
  steps: string[];
  /** Practice problems only. When hints are present, hints and solution stay closed until opened. */
  level?: "warm-up" | "interview" | "hard";
  hints?: string[];
  answer?: string;
  mistake?: string; // a common wrong answer and why it is wrong
};

export type Formula = { label: string; text: string };

export type LessonResource =
  | {
      id: string;
      kind: "video";
      title: string;
      description: string;
      src: string;
      poster: string;
      caption: string;
    }
  | {
      id: string;
      kind: "interactive";
      title: string;
      description: string;
      href: string;
      actionLabel: string;
    };

export type Lesson = {
  id: string;
  rank: number; // 9 down to 0, as in the product specification
  title: string;
  minutes: number;
  description: string;
  objective: string;
  body: string[];
  formulas: Formula[];
  examples: Example[];
  quiz: QuizItem[];
  resources?: LessonResource[];
  figure?: "two-heads-states";
};

export type Rank = { num: number; name: string; detail: string };

// The archive ranks descend from 09 to 00 (see the specification, section 4).
export const ranks: Rank[] = [
  { num: 9, name: "Initiate", detail: "Events, sample spaces, counting principles and the axioms" },
  { num: 8, name: "Observer", detail: "Inclusion–exclusion, occupancy, matching and coupon collection" },
  { num: 7, name: "Apprentice", detail: "Conditional probability, independence and tree diagrams" },
  { num: 6, name: "Diviner", detail: "Bayes’ theorem and updating beliefs from evidence" },
  { num: 5, name: "Adept", detail: "Discrete random variables, PMFs, CDFs and distribution models" },
  { num: 4, name: "Arithmetician", detail: "Continuous variables, transformations, expectation and variance" },
  { num: 3, name: "Scholar", detail: "Joint distributions, covariance and conditional expectation" },
  { num: 2, name: "Theoretician", detail: "Inequalities, convergence and the limit theorems" },
  { num: 1, name: "Sage", detail: "Markov chains, Poisson processes and stochastic processes" },
  { num: 0, name: "Archon", detail: "Advanced processes, martingales, Monte Carlo and MCMC" },
];

export const pad2 = (n: number) => String(n).padStart(2, "0");
