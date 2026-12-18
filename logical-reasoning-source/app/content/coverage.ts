export type CoverageStatus = "expanded" | "starter" | "planned";
export type CoverageArea = {
  /** Stable source-owned ID used by Studies and curriculum evidence. */
  id: string;
  area: string;
  lessonIds: string[];
  /** What the area is meant to cover (scope), in Limitless's own words. */
  scope: string;
  /** Suggested reading used only to guide topic selection and sequencing. */
  references: string;
  pathways: string[];
  status: CoverageStatus;
  acceptance: string;
};

/**
 * Coverage ledger for original Limitless material. The listed books are scope
 * references only; Limitless does not reproduce their prose or problems.
 * "Starter" means a first authored lesson with graded questions exists, not that
 * the area is exhaustively covered.
 */
export const coverageAreas: CoverageArea[] = [
  { id: "statements-connectives-truth-tables", area: "Statements, connectives and truth tables", lessonIds: ["statements-connectives"], scope: "Propositions, ¬ ∧ ∨ ⊕, translation from English, tautology and contradiction", references: "Rosen, Discrete Mathematics and Its Applications (logic chapter)", pathways: ["Foundations", "Puzzles"], status: "starter", acceptance: "Classify statements, build truth tables, translate “neither … nor” and “unless”." },
  { id: "logical-equivalence-de-morgan", area: "Logical equivalence and De Morgan", lessonIds: ["logical-equivalence", "tautologies-simplification"], scope: "Equivalence laws, negation of compound statements, simplification", references: "Rosen; Velleman, How to Prove It", pathways: ["Foundations", "Quant Interview"], status: "starter", acceptance: "Negate compound statements, apply distributive and absorption laws, refute false equivalences." },
  { id: "conditionals-contrapositive", area: "Conditionals and contrapositive", lessonIds: ["conditionals", "necessary-sufficient"], scope: "Implication, vacuous truth, converse, inverse, contrapositive, biconditional", references: "Velleman; Rosen", pathways: ["Foundations", "Puzzles"], status: "starter", acceptance: "Evaluate conditionals, form related statements, translate “only if” and “necessary/sufficient”." },
  { id: "valid-arguments-inference", area: "Valid arguments and rules of inference", lessonIds: ["valid-arguments"], scope: "Validity versus truth, standard inference rules, common fallacies", references: "Rosen; Epp, Discrete Mathematics with Applications", pathways: ["Foundations", "Quant Interview"], status: "starter", acceptance: "Test validity with critical rows, name valid rules and the converse and inverse fallacies." },
  { id: "quantifiers", area: "Quantifiers", lessonIds: ["quantifiers", "quantified-proofs"], scope: "∀ and ∃, negation, nested quantifiers, translation of All and Some", references: "Velleman; Epp", pathways: ["Foundations", "Quant Interview"], status: "starter", acceptance: "Negate quantified statements, handle quantifier order, avoid the ∧ and → translation errors." },
  { id: "categorical-syllogisms-set-diagrams", area: "Categorical syllogisms and set diagrams", lessonIds: ["syllogisms-sets"], scope: "All, No, Some statements as set relations and Venn-diagram testing", references: "Epp; Copi, Introduction to Logic", pathways: ["Foundations", "Puzzles"], status: "starter", acceptance: "Decide which conclusions are forced by two premises, build separating diagrams." },
  { id: "truth-teller-liar-puzzles", area: "Truth-teller and liar puzzles", lessonIds: ["knights-knaves", "self-reference-consistency"], scope: "Knights-and-knaves puzzles solved by variables and case analysis", references: "Smullyan, What Is the Name of This Book?", pathways: ["Puzzles", "Quant Interview"], status: "starter", acceptance: "Translate speaker statements into biconditionals and solve up to three speakers." },
  { id: "case-analysis-contradiction", area: "Case analysis and proof by contradiction", lessonIds: ["case-analysis"], scope: "Exhaustive cases, contradiction, contrapositive proofs, counterexamples", references: "Velleman; Zeitz, The Art and Craft of Problem Solving", pathways: ["Puzzles", "Quant Interview"], status: "starter", acceptance: "Prove short parity statements, choose valid counterexamples, justify exhaustive cases." },
  { id: "ordering-seating-grid-puzzles", area: "Ordering, seating and grid puzzles", lessonIds: ["linear-ordering", "grid-matching", "arrangements-adjacency"], scope: "Comparison clues, chained inequalities, matching grids and elimination", references: "Zeitz; Gardner, Aha! Gotcha", pathways: ["Puzzles"], status: "starter", acceptance: "Merge comparison clues, count valid orders, set up a grid, apply clues in a sound order, detect inconsistent clue sets." },
  { id: "sequences-patterns-modular-reasoning", area: "Sequences, patterns and modular reasoning", lessonIds: ["sequences-patterns", "modular-reasoning", "divisibility-digits"], scope: "Number patterns, parity, remainders and invariants in sequences", references: "Zeitz; Engel, Problem-Solving Strategies", pathways: ["Puzzles", "Quant Interview"], status: "starter", acceptance: "Justify a pattern rule, use remainders to rule out cases." },
  { id: "induction-invariants-extremal", area: "Induction, invariants and extremal arguments", lessonIds: ["induction", "invariants-extremal", "strong-induction"], scope: "Induction proofs, quantities that never change, smallest and largest cases", references: "Engel; Zeitz", pathways: ["Quant Interview"], status: "starter", acceptance: "Write a complete induction proof, find an invariant that settles an impossibility claim." },
  { id: "games-strategy-backward-induction", area: "Games, strategy and backward induction", lessonIds: ["winning-positions", "strategy-symmetry", "nim-xor"], scope: "Winning and losing positions, symmetry strategies, backward reasoning", references: "Engel; Winkler, Mathematical Puzzles", pathways: ["Quant Interview"], status: "starter", acceptance: "Classify positions of small games and justify a winning strategy." },
  { id: "estimation-fermi-reasoning", area: "Estimation and Fermi reasoning", lessonIds: ["fermi-estimation", "bounds-sanity", "scaling-rates"], scope: "Order-of-magnitude estimates and sanity checks", references: "Weinstein and Adam, Guesstimation", pathways: ["Quant Interview"], status: "starter", acceptance: "Break an estimate into factors, bound it above and below, check units." },
  { id: "interview-brain-teasers", area: "Interview-style brain teasers", lessonIds: ["information-counting", "mixed-problem-sets", "hats-parity"], scope: "Mixed puzzles under time pressure that combine the earlier techniques", references: "Winkler; Zhou, A Practical Guide to Quantitative Finance Interviews", pathways: ["Quant Interview"], status: "starter", acceptance: "Solve a mixed set and explain each step aloud." },
];
