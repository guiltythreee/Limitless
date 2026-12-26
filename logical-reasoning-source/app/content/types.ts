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
};

export type Formula = { label: string; text: string };

export type Lesson = {
  id: string;
  rank: number; // legacy internal chapter order: 9 is first, 0 is tenth
  title: string;
  minutes: number;
  description: string;
  objective: string;
  body: string[];
  formulas: Formula[];
  examples: Example[];
  quiz: QuizItem[];
};

export type Rank = { num: number; name: string; detail: string };

// Internal ordering metadata for the ten chapters; learners see ordinary chapter numbers.
export const ranks: Rank[] = [
  { num: 9, name: "Initiate", detail: "Statements, connectives, truth tables and logical equivalence" },
  { num: 8, name: "Observer", detail: "Conditionals, contrapositives and valid arguments" },
  { num: 7, name: "Apprentice", detail: "Quantifiers, negation and categorical syllogisms" },
  { num: 6, name: "Diviner", detail: "Truth-teller puzzles, case analysis and proof by contradiction" },
  { num: 5, name: "Adept", detail: "Ordering, seating and grid puzzles as constraint problems" },
  { num: 4, name: "Arithmetician", detail: "Number sequences, patterns and modular reasoning" },
  { num: 3, name: "Scholar", detail: "Induction, invariants and extremal arguments" },
  { num: 2, name: "Theoretician", detail: "Games, strategy and backward induction" },
  { num: 1, name: "Sage", detail: "Estimation, Fermi reasoning and sanity checks" },
  { num: 0, name: "Archon", detail: "Interview-style brain teasers and mixed problem sets" },
];

export const pad2 = (n: number) => String(n).padStart(2, "0");
