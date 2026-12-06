export type PathwayId = "foundations" | "puzzles" | "quant-interview";

export type Pathway = {
  id: PathwayId;
  label: string;
  shortLabel: string;
  description: string;
  outcome: string;
  /** Ordered lesson IDs. A lesson may occur in several pathways; it is never duplicated. */
  lessonIds: string[];
};

/**
 * Intersecting learning routes over a single shared lesson catalogue.
 * Lesson IDs are stable so saved completion records and attempts keep resolving.
 */
export const pathways: Pathway[] = [
  {
    id: "foundations",
    label: "Formal Logic Foundations",
    shortLabel: "Foundations",
    description: "Build the language of logic: statements, equivalence, conditionals, valid arguments, quantifiers and set diagrams.",
    outcome: "Translate everyday claims into symbols, negate them correctly and decide whether an argument is valid.",
    lessonIds: [
      "statements-connectives", "logical-equivalence", "tautologies-simplification", "conditionals", "valid-arguments", "necessary-sufficient",
      "quantifiers", "syllogisms-sets", "quantified-proofs"
    ]
  },
  {
    id: "puzzles",
    label: "Puzzle Solving & Case Analysis",
    shortLabel: "Puzzles",
    description: "Use deduction on puzzles: translate clues, test set relations, solve truth-teller puzzles and split into cases.",
    outcome: "Turn a wordy puzzle into constraints and solve it by systematic elimination.",
    lessonIds: [
      "statements-connectives", "conditionals", "syllogisms-sets", "linear-ordering", "grid-matching", "arrangements-adjacency", "knights-knaves", "case-analysis", "self-reference-consistency", "modular-reasoning", "divisibility-digits", "invariants-extremal", "information-counting", "mixed-problem-sets", "hats-parity"
    ]
  },
  {
    id: "quant-interview",
    label: "Quant Interview Reasoning",
    shortLabel: "Quant Interview",
    description: "Sharpen the reasoning habits interviews test: exact negation, careful quantifiers, spotting fallacies and proof by contradiction.",
    outcome: "State claims precisely, find counterexamples quickly and defend each step of an argument.",
    lessonIds: [
      "logical-equivalence", "tautologies-simplification", "valid-arguments", "necessary-sufficient", "quantifiers", "quantified-proofs",
      "knights-knaves", "case-analysis", "self-reference-consistency",
      "sequences-patterns", "modular-reasoning", "divisibility-digits", "induction", "strong-induction", "invariants-extremal",
      "winning-positions", "strategy-symmetry", "nim-xor", "fermi-estimation", "bounds-sanity", "scaling-rates",
      "information-counting", "mixed-problem-sets", "hats-parity"
    ]
  }
];
