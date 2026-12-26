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
  { num: 9, name: "Initiate", detail: "Vectors, linear systems, elimination and row reduction" },
  { num: 8, name: "Observer", detail: "Matrix algebra, inverses and LU factorisation" },
  { num: 7, name: "Apprentice", detail: "Vector spaces, independence, basis and dimension" },
  { num: 6, name: "Diviner", detail: "The four fundamental subspaces, rank–nullity and linear maps" },
  { num: 5, name: "Adept", detail: "Orthogonality, projections and least squares" },
  { num: 4, name: "Arithmetician", detail: "Determinants and orthogonal factorisations (QR)" },
  { num: 3, name: "Scholar", detail: "Eigenvalues, eigenvectors and diagonalisation" },
  { num: 2, name: "Theoretician", detail: "Symmetric matrices, the spectral theorem and positive definiteness" },
  { num: 1, name: "Sage", detail: "Singular value decomposition and low-rank approximation" },
  { num: 0, name: "Archon", detail: "Applications: regression, covariance matrices and Markov chains" },
];

export const pad2 = (n: number) => String(n).padStart(2, "0");
