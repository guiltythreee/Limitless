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

export type ChapterNumber = { num: number };

// Internal ordering metadata for the ten chapters; learners see ordinary chapter numbers.
export const chapters: ChapterNumber[] = [
  { num: 9 },
  { num: 8 },
  { num: 7 },
  { num: 6 },
  { num: 5 },
  { num: 4 },
  { num: 3 },
  { num: 2 },
  { num: 1 },
  { num: 0 },
];

export const pad2 = (n: number) => String(n).padStart(2, "0");
