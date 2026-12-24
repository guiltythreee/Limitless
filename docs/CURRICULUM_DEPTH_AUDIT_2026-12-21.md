# Curriculum depth audit — 21 December 2026

**Updated after the broader [curriculum re-audit](CURRICULUM_REAUDIT_2026-12-21.md).** Use that report for the current composed-source findings and limitations.

## Scope and reading this report

Snapshot: [`6e17cf3a832e`](https://github.com/guiltythreee/Limitless/commit/6e17cf3a832e45c072771b6557f8ffc9a49e12d4). This is an authoring review, not a certification. It covers every authored Linear Algebra and Logical Reasoning lesson, every published Calculus and Combinatorics lesson, and the five Statistics chapters at source level. Other disciplines received a targeted inventory review described below. Their individual questions and derivations have not all been independently solved.

**H** means a high-priority teaching or correctness risk. **M** means a targeted depth review or extension. A suggested example may already be mentioned elsewhere. Check the rendered lesson and its prerequisites before adding duplicate material. A topic's presence or a green structural test alone does not establish depth.

## Confirmed corrections to make first

1. Linear Algebra `svd` in `rank01.ts` says singular values equal absolute eigenvalues only for symmetric matrices. A real orthogonal rotation through 90° is nonsymmetric and has singular values 1, 1 and complex eigenvalues ±i. State the symmetric guarantee and avoid the converse.
2. Linear Algebra `covariance-portfolios` in `rank00.ts` calls a matrix the sample covariance of two assets observed once. Sample covariance with denominator n−1 is undefined at n=1. Three paired observations (−1,−1), (0,0), (1,1) produce the displayed matrix.
3. Linear Algebra `ols-regression` in `rank00.ts` uses the inverse of XᵀX without stating full column rank. Add the condition and show what changes with dependent columns. Distinguish κ₂(XᵀX) = κ₂(X)² from κ₂(X).
4. Linear Algebra `quadratic-forms-definiteness` in `rank02.ts` says a zero test gives at best semidefiniteness. A zero leading minor alone does not classify the matrix. The symmetric matrix [[0,1],[1,0]] is indefinite.
5. Linear Algebra `powers-markov` in `rank03.ts` needs qualifications on dominant directions and rates. Equal-modulus eigenvalues, periodicity, missing initial components and Jordan blocks can change the conclusion.
6. Logical Reasoning `hats-parity` in `rank00.ts` gives the first speaker a 1/2 survival probability. State the random-hat assumptions. The deterministic guarantee for the others does not require that probability model.

## Linear Algebra — all 30 lessons

The ten rank files each contain three lessons. All 30 have exactly three worked examples and six quiz items. `app/components/Sections.tsx` renders the Illustration tab as problem and text steps. The lesson schema has no figure field. Many examples are mathematically useful; the uniform counts do not establish coverage of each outcome. The requests below are specific additions or verification targets.

| Lesson ID | Priority | Existing example | Depth work |
| --- | --- | --- | --- |
| `ols-regression` | H | A regression with R² | Draft PR #1401 states the full-column-rank condition, gives the squared condition-number relation and qualifies rank-deficient alternatives. Still cold-solve collinearity and distinguish training fit from prediction. |
| `covariance-portfolios` | H | A minimum-variance portfolio | Draft PR #1401 replaces the invalid one-observation covariance with a worked three-observation sample covariance. Compare unconstrained weights with a no-short-sale constraint in later practice. |
| `absorbing-chains-pagerank` | M | Gambler's ruin with four states | Work a dangling page and a non-absorbing or periodic chain; show how assumptions change the calculation. |
| `svd` | H | A full SVD by hand | Draft PR #1401 adds a rectangular rank-deficient SVD including its zero singular direction and checks reconstruction. A unit-circle-to-ellipse illustration remains. |
| `low-rank-approximation` | M | A rank-one approximation | Compare spectral and Frobenius error on a concrete matrix and explain a non-decaying spectrum. |
| `pca-pseudoinverse` | H | PCA on a small data set | Draft PR #1401 explains why direct SVD avoids squaring the condition number. Continue to separate PCA centring/scaling from minimum-norm least squares and verify rank-deficient residuals. |
| `spectral-theorem` | M | Orthogonal diagonalisation | Work a repeated-eigenvalue eigenspace and show how to choose orthonormal axes. |
| `quadratic-forms-definiteness` | H | A positive definite matrix | Draft PR #1401 corrects the zero-leading-minor shortcut and adds an indefinite counterexample verified by quadratic-form signs and eigenvalues. Plot level sets for definite, indefinite and semidefinite forms. |
| `covariance-cholesky` | H | A Cholesky factorisation and correlated variables | Draft PR #1401 adds a singular covariance with a zero Cholesky pivot and a semidefinite factor. A correlated-data construction and assumptions remain for later practice. |
| `eigenvalues-eigenvectors` | M | Eigenvalues and eigenvectors of a 2 × 2 matrix | Add a labelled eigenvector transformation and work a repeated eigenvalue with its full eigenspace. |
| `diagonalization` | M | Diagonalising a matrix | Work a nonstandard basis similarity calculation and compare repeated diagonalizable and defective cases. |
| `powers-markov` | H | Solving a difference equation | Draft PR #1401 states the primitive-chain convergence conditions and qualifies the subdominant-eigenvalue rate. Worked periodic two-state and reducible-chain contrasts remain. |
| `determinants` | M | Determinant from the LU pivots | Work oriented area/volume with labelled vectors and justify the row-operation rules geometrically. |
| `cofactors-cramer` | M | Expanding along a row | Work a triangle-area determinant and contrast cofactor expansion with elimination on a sparse matrix. |
| `gram-schmidt-qr` | H | Gram–Schmidt on two vectors | Draft PR #1401 adds a dependent-column breakdown and explains why no second orthonormal direction exists. A near-dependent numerical example and classical-versus-modified comparison remain. |
| `orthogonality` | M | Coordinates from dot products | Show rotation versus reflection and the geometric meaning of orthogonal complements in a labelled diagram. |
| `projections` | H | Projection onto a line | Draw the perpendicular residual and work a plane projection; distinguish an oblique projection from an orthogonal one. |
| `least-squares` | H | Fitting a line | Work a rank-deficient fit and compare solutions with the same fitted vector; interpret a residual plot or outlier. |
| `four-subspaces` | H | Dimensions from the rank | Provide an annotated input/output diagram for a rectangular rank-deficient matrix and construct each space. |
| `rank-nullity` | M | Counting dimensions | Derive the map version from a kernel basis extended to a domain basis; test unequal dimensions. |
| `linear-maps` | H | Finding the standard matrix | Compute one map in nonstandard domain and codomain bases; show the coordinate conversions. |
| `subspaces` | H | A plane through the origin | Test polynomial and function subspaces as well as geometric planes; contrast a shifted affine set. |
| `linear-independence` | M | An independent set | Construct a dependence relation from a null vector and extend a parameter case beyond pairwise tests. |
| `basis-dimension` | H | A basis for a plane | Work a nonstandard change-of-basis matrix in both directions, including a polynomial basis. |
| `matrix-algebra` | H | Products that do not commute | Show composition on a square and transformed basis arrows; work a block product and a dimension trap. |
| `inverses` | M | Inverse by Gauss–Jordan | Demonstrate the invertible-matrix equivalences with a singular counterexample and distinguish one-sided rectangular inverses. |
| `lu-elementary` | H | A 2 × 2 factorization | Work PA = LU with a swap, track the permutation and solve two right-hand sides. |
| `vectors-linear-combinations` | H | Forming a linear combination | Draw head-to-tail sums and span as a line/plane; ask learners to construct weights from a diagram. |
| `linear-systems` | H | Elimination on a 2 × 2 system | Work the same system in row and column pictures, including inconsistent and coincident cases; formulate one word problem. |
| `row-reduction-solution-sets` | M | A system with a free variable | Add a parameter-dependent augmented system with a pivot change and a checked parametric solution. |
 
Source: `linear-algebra-source/app/content/rank00.ts` through `rank09.ts`, `types.ts`, `coverage.ts` and `app/components/Sections.tsx`. The coverage ledger currently labels its areas starter. The [MIT 18.06 syllabus](https://www.ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/) supports the computational core and applications used here. [MIT's independent-study course](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/syllabus/) also names block matrices and similarity. These references guide selection and do not establish a universal scope for proof-based courses.

## Logical Reasoning — all 30 lessons

Each rank file contains three lessons with three examples and six quiz items per lesson. The existing material includes the 100 doors, chessboard colouring, Nim, hats, induction and rope puzzles. Preserve these. The checks below identify specific depth risks and useful additions.

| Lesson ID | Priority | Existing example | Depth work |
| --- | --- | --- | --- |
| `information-counting` | H | Nine coins | The 12-coin unknown-heavy/light case is only a counting bound. Teach a valid three-weighing decision tree or label it enrichment. |
| `mixed-problem-sets` | H | The 100 doors | The 100 doors and burning ropes are present. Add a mixed set that requires choosing a method and justify assumptions. |
| `hats-parity` | H | Two people | Draw the observation order and walk through several assignments; state any fairness assumption behind a 1/2 survival claim. |
| `fermi-estimation` | M | Seconds in a lifetime | Show a full estimate with units, ranges and sensitivity to the largest assumption. |
| `bounds-sanity` | M | Bracket and take the geometric mean | Work upper and lower bounds for a concrete estimate and explain a failed sanity check. |
| `scaling-rates` | M | Scaling a model | Compare linear, quadratic and exponential scaling with a labelled table or graph. |
| `winning-positions` | M | Take 1 to 3 from 21 | Construct a complete state graph for a small impartial game and classify all positions. |
| `strategy-symmetry` | M | Two equal piles | Illustrate a mirror strategy with explicit legal moves and a broken-symmetry counterexample. |
| `nim-xor` | H | Find the winning move | Work normal-play Nim alongside the limits of the rule in misère play, if in scope. |
| `induction` | M | Sum of odd numbers | The false horse-colour proof is mentioned; trace the failing transition and ask for a repaired induction. |
| `invariants-extremal` | H | A sum that never changes | Draw the mutilated chessboard and add an extremal argument worked in full. |
| `strong-induction` | M | Postage stamps | Contrast weak and strong induction on the same recurrence; identify the minimum base cases. |
| `sequences-patterns` | H | Arithmetic pattern | Include two plausible rules for the same finite prefix and require justified assumptions. |
| `modular-reasoning` | M | Last digit of a large power | Work a congruence with no solution and one with multiple solutions; explain gcd conditions. |
| `divisibility-digits` | M | A missing digit | Work a multi-digit constraint puzzle and prove uniqueness of the digit assignment. |
| `linear-ordering` | M | Merge the chains | Use a diagram for a partial order with multiple valid arrangements and a uniqueness check. |
| `grid-matching` | H | Forced moves | Show a complete labelled multi-category grid and a worked contradiction branch. |
| `arrangements-adjacency` | M | Together | Contrast circular rotations and reflections with restricted adjacency and overcounting. |
| `knights-knaves` | M | Different types | Solve a multi-person self-reference puzzle by an explicit truth table and check uniqueness. |
| `case-analysis` | M | A parity argument | Work an exhaustive but overlapping case split and diagnose a missing case. |
| `self-reference-consistency` | H | A consistent set | Distinguish a liar-style contradiction from a consistent fixed-point puzzle with all assignments shown. |
| `quantifiers` | M | Negate a claim | Work nested quantifiers with changing domains and explicitly negate them. |
| `syllogisms-sets` | H | An All–All chain | Draw labelled Venn diagrams for valid and invalid syllogisms, including existential-import assumptions. |
| `quantified-proofs` | H | A witness | Add a constructed proof and counterexample with a rubric for quantifier scope and witness dependence. |
| `conditionals` | M | A vacuous promise | Contrast implication, converse, inverse and contrapositive on the same concrete claim. |
| `valid-arguments` | H | Valid but not sound | Construct countermodels for invalid arguments and write a multi-step derivation with named inference rules. |
| `necessary-sufficient` | M | Translate the wording | Translate if, only if, unless and iff in both directions with counterexamples. |
| `statements-connectives` | M | Is it a statement? | Build a full labelled truth table for a nested expression and translate a natural-language ambiguity. |
| `logical-equivalence` | M | Negate a compound statement | Work equivalent and inequivalent formulas using both a truth table and a countervaluation. |
| `tautologies-simplification` | M | Falsification | Add satisfiable-but-not-tautological cases and a systematic countervaluation exercise. |

Source: `logical-reasoning-source/app/content/rank00.ts` through `rank09.ts`, `coverage.ts`. The 12-coin case is a lower-bound discussion, not a worked construction. The source search did not find river-crossing, bridge-crossing, zebra or Wason examples. Include them only if they fit the declared puzzle scope; document omissions and teach the method before testing it.

## Calculus — corrected review

The earlier source pass missed the imported `calculus/depth/` modules and `calculus/figures*.mjs`. All 13 topics have a Go deeper section, with 143 additional answer-reveal prompts in total. Nine topics have separate SVG figures. Several earlier statements about missing proofs and examples were overstated.

See the [re-audit](CURRICULUM_REAUDIT_2026-12-21.md#calculus) for the corrected topic-by-topic findings and remaining gaps. Draft PR #1401 fixes the composition counterexample, states the logarithmic/implicit differentiation domains and adds a resonant initial-value problem. The core quiz still contains three questions per topic.

## Combinatorics — nine published lessons

The current branch publishes nine learner-facing topics: `counting`, `permutations`, `combinations`, `binomial`, `stars-bars`, `inclusion`, `recurrence`, `pigeonhole` and `generating`. All nine have matching lesson records in `lessons.mjs`, matching entries in `published-topics.mjs`, and figure entries in `figures.mjs`; `registration.ts` exposes topics and lessons only when the matching lesson record exists. The earlier four-topic count is stale and must not be used as the current inventory.

The expanded content includes worked derivations and applications: stars-and-bars with lower/upper bounds, inclusion–exclusion for unions/onto functions/derangements, constant-coefficient recurrences and counting recurrences, pigeonhole arguments, and ordinary generating functions for restricted sums. The three-question core quizzes remain a thin assessment layer relative to the breadth of each lesson. Continue with cold-solved transfer tasks, explicit assumptions and boundary cases. In particular, check repeated-root recurrences at degenerate roots, inclusion–exclusion intersection counts, generating-function coefficient calculations, and the distinction between distinct/labelled boxes and indistinguishable parts.

## Statistics — five recently added chapters

| Chapter | Depth work |
| --- | --- |
| 1 Descriptive statistics | Draft PR #1401 corrects the excess-kurtosis interpretation and adds a bounded-support counterexample. Add labelled histogram, box plot and empirical CDF examples using the same data; show how an outlier changes the summaries. |
| 2 Random variables | A joint probability table and a dependent-but-uncorrelated example are present. Check the conditional calculations and add transfer problems that distinguish independence from zero covariance. |
| 3 Sampling distributions | Add a reproducible sampling-distribution plot for small and large n, with assumptions and a heavy-tail counterexample. Theory discusses the CLT and simulation in text. |
| 4 Point estimation | Plot or tabulate bias, variance and MSE across sample sizes for competing estimators, including a biased estimator that wins on MSE. |
| 5 Maximum likelihood | Draft PR #1401 adds a Uniform(0, θ) boundary MLE and derives its non-normal exponential limit. An interior optimum and a separate identifiability check remain; the supplied archive has long problems and solutions but no chapter 5 MCQ files. |

Source: `statistics-source/content/chapters/`, `app/content/MarkdownReader.tsx`. The five theory files contain tables but no Markdown image references. The reader currently has no figure handling. A plot described in prose needs a rendered figure or an equivalent labelled table when the visual reasoning matters. These are teaching recommendations, not evidence that every listed derivation is absent.

## Game Theory — targeted review

| Topic | Check or extend |
| --- | --- |
| `decisions-and-utility` | Check a worked certainty-equivalent and risk-premium comparison with distinct utility functions. |
| `normal-form-and-nash` | Check best-response tables for multiple equilibria and a dominance-solvable counterexample. |
| `mixed-strategies-and-minimax` | Check a full non-square zero-sum game and degenerate best-response case alongside matching pennies. |
| `extensive-form-and-bargaining` | Check labelled game trees, noncredible threats and subgame-perfect reasoning for off-path actions. |
| `repeated-games` | Check finite versus infinite horizon, discount threshold and deviations for a punishment strategy. |
| `incomplete-information-and-adverse-selection` | Check type/belief tables and a worked Bayesian best response; distinguish adverse selection from moral hazard. |
| `auctions-and-winners-curse` | Check first-price equilibrium assumptions and a common-value example showing the winner's curse. |

`game-theory/curriculum-data.mjs` has teaching, worked material and exercises for seven topics, including auctions and adverse selection. The rows are review targets. Independent solution checking remains open.

## Other owners and remaining review

| Owner | Evidence and next action |
| --- | --- |
| Probability | The index combines legacy lessons with chapter, pathway and question-bank additions. Birthday, coupon collector, Buffon, Monty Hall and gambler’s ruin appear in the inspected source set. Characteristic-function proof of the CLT is marked planned in the coverage ledger and appears in the final bank. Check whether that advanced outcome is taught before testing it. The inspection paradox was not found in the inspected files; decide whether renewal theory promises it. Audit legacy lessons after all additions are composed. |
| Metallurgy | MT201 has lesson files for chapters 1–8 and a 17-chapter manifest. Check chapters 9–17 for theory coverage and link prerequisites to the existing question bank. Audit MT200, WO200, MT202 and MT203 separately. Check figure interpretation, derivations and exam solutions against each course's source papers. WO200 has paper figures and solutions, so preserve those assets. |
| Quant Trading | The topic map and imported course modules have different coverage. Audit each published module's projects, worked data examples and checkpoints. Check out-of-sample interpretation and financial assumptions. Keep general mathematics with its existing owner. Full module-by-module review remains open. |
| Humanities | The inspected curriculum-data file separates mappings from graph content. Review actual subject lessons, source provenance and reading tasks before claiming course completion. A graph or mapped syllabus alone does not establish a taught sequence. |
| Computer Science | Registration describes an academic directory. Assess resource coverage and learner routes against that promise. A directory entry alone does not establish an authored course. |
| Other mathematics and applied topics | Review discipline-owned sources and their actual rendered paths individually. The earlier ecosystem audit is a useful inventory, but its December 17 observations predate subsequent updates. |

## Review limits

The Linear Algebra and Logical Reasoning source passes covered all 60 lesson records. The Calculus and Combinatorics passes examined published lesson content and quiz sizes. The Statistics pass examined chapter headings, tables and the reader. The remaining rows are targeted source checks and follow-up tasks. No independent cold-solve review or complete site-wide syllabus comparison has been performed. Do not represent these findings as proof that every other section is complete.

## Remediation order

1. Correct the confirmed mathematical statements and the undefined sample-covariance example.
2. Add rendered illustrations and varied, independently solvable exercises for the high-priority Linear Algebra and Logical Reasoning outcomes.
3. Review Statistics chapter 5 practice and MT201 theory coverage for chapters 9–17.
4. Apply the strengthened evidence review to remaining published courses, recording exact lesson, example and question locators. Assign scope decisions for optional material.
