import type { Lesson } from "./types";

/**
 * Sequence 09 · Initiate — vectors, linear systems and row reduction.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank09: Lesson[] = [
  {
    id: "vectors-linear-combinations", rank: 9, title: "Vectors, Linear Combinations & Span", minutes: 14,
    description: "Add and scale vectors, form linear combinations and describe everything they can reach.",
    objective: "Compute with vectors in ℝⁿ, form linear combinations, decide whether a vector lies in a span, and use the dot product to measure length and perpendicularity.",
    body: [
      "A vector in ℝⁿ is an ordered list of n real numbers. In ℝ² or ℝ³ it can be drawn as an arrow from the origin, but algebraically it is just a column of numbers. There are only two basic operations: add two vectors of the same size entry by entry, and multiply a vector by a scalar (a single number) entry by entry. All of linear algebra is built from these two moves.",
      "A linear combination of v₁, …, v_k is any vector c₁v₁ + c₂v₂ + … + c_kv_k, where the weights c₁, …, c_k are scalars. Weights may be zero or negative. The set of all linear combinations is called the span of the vectors. The span of one nonzero vector is a line through the origin; the span of two non-parallel vectors in ℝ² is the whole plane; the span of two parallel vectors is still only a line.",
      "Every span contains the zero vector (take all weights equal to 0) and is closed under addition and scaling, so it never wanders off the origin. A line that misses the origin is therefore never a span. This is the first place beginners go wrong, so check it whenever a problem says a vector is or is not in a span.",
      "Asking whether b lies in span{v₁, …, v_k} is the same as asking whether the equation c₁v₁ + … + c_kv_k = b has a solution for the weights. That reformulation is the bridge to linear systems, which is the next lesson: each component of the vector equation is one linear equation in the unknown weights.",
      "The dot product of two vectors in ℝⁿ is v · w = v₁w₁ + … + vₙwₙ, and the length of v is ‖v‖ = √(v · v). Two vectors are perpendicular exactly when v · w = 0. A vector divided by its own length has length 1 and is called a unit vector. Lengths and perpendicularity return in the lessons on orthogonality and least squares."
    ],
    formulas: [
      { label: "Addition and scaling", text: "(v + w)ᵢ = vᵢ + wᵢ,   (c v)ᵢ = c · vᵢ" },
      { label: "Linear combination", text: "c₁v₁ + c₂v₂ + … + c_kv_k with any scalars c₁, …, c_k" },
      { label: "Span", text: "span{v₁, …, v_k} = the set of all linear combinations of v₁, …, v_k" },
      { label: "Dot product and length", text: "v · w = v₁w₁ + … + vₙwₙ,   ‖v‖ = √(v · v)" },
      { label: "Perpendicular vectors", text: "v ⊥ w exactly when v · w = 0" }
    ],
    examples: [
      { title: "Forming a linear combination", problem: "Let v = (1, 2, −1) and w = (0, −1, 4). Compute 2v − 3w.", steps: [
        "Scale each vector first: 2v = (2, 4, −2) and 3w = (0, −3, 12).",
        "Subtract entry by entry: 2v − 3w = (2 − 0, 4 − (−3), −2 − 12).",
        "So 2v − 3w = (2, 7, −14)."
      ] },
      { title: "Is b in the span?", problem: "Is b = (4, 5) a linear combination of v₁ = (1, 2) and v₂ = (2, 1)?", steps: [
        "Write the vector equation c₁(1, 2) + c₂(2, 1) = (4, 5). The two components give c₁ + 2c₂ = 4 and 2c₁ + c₂ = 5.",
        "From the first equation c₁ = 4 − 2c₂. Substituting into the second gives 8 − 4c₂ + c₂ = 5, so c₂ = 1 and c₁ = 2.",
        "Check: 2(1, 2) + 1(2, 1) = (4, 5). So b is in the span, and since v₁ and v₂ are not parallel their span is all of ℝ², so every b would work."
      ] },
      { title: "A span that is only a line", problem: "Let v = (1, 2) and w = (3, 6). Is (2, 3) in span{v, w}?", steps: [
        "Notice that w = 3v, so w adds nothing new: span{v, w} = span{v}.",
        "Every vector in span{v} has the form t(1, 2) = (t, 2t), so the second entry is twice the first.",
        "For (2, 3) we would need t = 2 and 2t = 3 at the same time, which is impossible. So (2, 3) is not in the span."
      ] }
    ],
    quiz: [
      { question: "What is 3(1, −2) + (4, 0)?", options: ["(7, −2)", "(7, −6)", "(5, −2)", "(−1, −6)"], answer: 1, difficulty: "easy", explanation: "Scale first: 3(1, −2) = (3, −6). Then add (4, 0) entry by entry to get (7, −6)." },
      { question: "The span of a single nonzero vector v in ℝ² is…", options: ["the whole plane", "a line through the origin", "a single point", "a line that need not pass through the origin"], answer: 1, difficulty: "easy", explanation: "The span is the set of all multiples t·v. These all lie on one line, and t = 0 puts the origin on it." },
      { question: "Which vector lies in span{(1, 0, 0), (0, 1, 0)} inside ℝ³?", options: ["(3, −2, 1)", "(0, 0, 1)", "(1, 1, 1)", "(3, −2, 0)"], answer: 3, difficulty: "medium", explanation: "Combinations a(1, 0, 0) + b(0, 1, 0) = (a, b, 0) always have third entry 0. Only (3, −2, 0) has that form." },
      { question: "Compute v · w for v = (2, −1, 3) and w = (1, 4, −2).", options: ["8", "0", "−8", "−4"], answer: 2, difficulty: "medium", explanation: "2·1 + (−1)·4 + 3·(−2) = 2 − 4 − 6 = −8." },
      { question: "For which value of k does b = (5, k) lie in span{(1, 2)}?", options: ["k = 5", "k = 7", "Every k works", "k = 10"], answer: 3, difficulty: "hard", explanation: "Vectors in the span have the form (t, 2t). The first entry 5 forces t = 5, so the second entry must be 10. Only k = 10 works." },
      { question: "If w = 2u − v, what can be said about span{u, v, w}?", options: ["It equals span{u, v}", "It equals span{w}", "It is always strictly larger than span{u, v}", "It contains only the zero vector"], answer: 0, difficulty: "hard", explanation: "Since w is already a linear combination of u and v, any combination using w can be rewritten using only u and v. Adding w does not enlarge the span." }
    ]
  },
  {
    id: "linear-systems", rank: 9, title: "Linear Systems: Row & Column Pictures", minutes: 16,
    description: "Write systems as Ax = b, see them as intersecting lines or as combinations of columns, and solve them by elimination.",
    objective: "Translate a linear system into matrix form, describe it in both the row picture and the column picture, count possible solution outcomes, and solve small systems by elimination.",
    body: [
      "A linear system is a list of linear equations in the same unknowns, for example x + y = 5 and x − y = 1. A solution is a choice of values for the unknowns that satisfies every equation at once. Collecting the coefficients into a matrix A, the unknowns into a vector x and the right-hand sides into a vector b turns the whole system into one equation, Ax = b. The augmented matrix [A | b] records everything we need.",
      "There are two ways to read Ax = b. In the row picture each equation is a line (in ℝ²) or a plane (in ℝ³), and a solution is a point lying on all of them. In the column picture, Ax is the combination x₁a₁ + x₂a₂ + … + xₙaₙ of the columns a₁, …, aₙ of A, so solving Ax = b means finding the weights that build b from the columns. The column picture connects straight back to span.",
      "A linear system has exactly one of three outcomes: no solution, exactly one solution, or infinitely many solutions. It never has exactly two. In ℝ² two lines can cross at one point, be parallel and distinct (no solution), or be the same line (infinitely many solutions). The same trichotomy holds for any number of equations and unknowns.",
      "Elimination solves a system by changing it into an easier one with the same solutions. Three row operations are allowed: swap two rows, multiply a row by a nonzero number, and add a multiple of one row to another. Using the first nonzero entry of a row (its pivot) to clear the entries below it produces a triangular system that can be solved from the bottom up by back-substitution. If a pivot position holds a zero, swap in a lower row that has a nonzero entry there.",
      "Watch for the warning sign of an impossible system: after elimination a row that reads 0 = c with c ≠ 0, written [0 0 … 0 | c] in the augmented matrix. That row says 0 equals a nonzero number, so no solution exists. A row of all zeros, including the right-hand side, is harmless; it only says one equation was redundant."
    ],
    formulas: [
      { label: "Matrix form", text: "Ax = b, where A is the m × n coefficient matrix, x the unknowns and b the right-hand side" },
      { label: "Column picture", text: "Ax = x₁a₁ + x₂a₂ + … + xₙaₙ  (a combination of the columns of A)" },
      { label: "Row operations", text: "swap Rᵢ ↔ Rⱼ;   Rᵢ → c·Rᵢ with c ≠ 0;   Rᵢ → Rᵢ + c·Rⱼ" },
      { label: "Possible outcomes", text: "no solution, exactly one solution, or infinitely many solutions" },
      { label: "Solvability", text: "Ax = b has a solution exactly when b lies in the span of the columns of A" }
    ],
    examples: [
      { title: "Elimination on a 2 × 2 system", problem: "Solve x + y = 5 and x − y = 1.", steps: [
        "The augmented matrix is [[1, 1 | 5], [1, −1 | 1]].",
        "Apply R₂ → R₂ − R₁ to get [[1, 1 | 5], [0, −2 | −4]].",
        "The second row says −2y = −4, so y = 2. Back-substitute into x + y = 5 to get x = 3.",
        "Check in the other equation: 3 − 2 = 1, as required."
      ] },
      { title: "A 3 × 3 system", problem: "Solve x + y + z = 6, 2x + 3y + z = 11 and x + 3y + 2z = 13.", steps: [
        "Eliminate below the first pivot: R₂ → R₂ − 2R₁ gives y − z = −1, and R₃ → R₃ − R₁ gives 2y + z = 7.",
        "Use the new second row as the pivot row: R₃ → R₃ − 2R₂ gives 3z = 9, so z = 3.",
        "Back-substitute: y − 3 = −1 gives y = 2, and then x + 2 + 3 = 6 gives x = 1.",
        "The unique solution is (x, y, z) = (1, 2, 3). Check the third equation: 1 + 6 + 6 = 13."
      ] },
      { title: "When is a system solvable?", problem: "For which values of c does x + y = 2, 2x + 2y = c have a solution?", steps: [
        "Apply R₂ → R₂ − 2R₁. The augmented matrix becomes [[1, 1 | 2], [0, 0 | c − 4]].",
        "If c = 4 the last row is all zeros: one equation is redundant, and the single equation x + y = 2 has infinitely many solutions.",
        "If c ≠ 4 the last row reads 0 = c − 4 ≠ 0, which is impossible, so there is no solution (two distinct parallel lines)."
      ] }
    ],
    quiz: [
      { question: "A system of linear equations can have…", options: ["only 0 or 1 solutions", "0, 1, or 2 solutions", "exactly one solution whenever it is square", "0, 1, or infinitely many solutions"], answer: 3, difficulty: "easy", explanation: "Solution sets of linear systems are empty, a single point, or infinite. Exactly two solutions can never happen, and a square system can still be inconsistent or have infinitely many solutions." },
      { question: "In the column picture, Ax equals…", options: ["the sum of the rows of A, scaled by the entries of x", "a linear combination of the columns of A with weights x₁, …, xₙ", "the product of every entry of A with every entry of x", "the transpose of x multiplied on the left of A"], answer: 1, difficulty: "easy", explanation: "Writing A with columns a₁, …, aₙ gives Ax = x₁a₁ + … + xₙaₙ. The unknowns are the weights." },
      { question: "Solve x + 2y = 7 and 3x − y = 7.", options: ["x = 1, y = 3", "x = 2, y = 3", "x = 3, y = 2", "x = 7, y = 0"], answer: 2, difficulty: "medium", explanation: "From the second equation y = 3x − 7. Then x + 6x − 14 = 7, so x = 3 and y = 2. The other options satisfy only the first equation, not both." },
      { question: "After elimination, an augmented matrix contains the row [0 0 0 | 5]. What does this mean?", options: ["The system has a unique solution", "The system has no solution", "The system has infinitely many solutions", "The solution has x = 5"], answer: 1, difficulty: "medium", explanation: "That row states 0 = 5, which no choice of unknowns can satisfy, so the system is inconsistent." },
      { question: "For which k does x + y = 1, 2x + 2y = k have at least one solution?", options: ["Every k", "Every k except 2", "Only k = 0", "Only k = 2"], answer: 3, difficulty: "hard", explanation: "R₂ − 2R₁ gives 0 = k − 2. The system is consistent exactly when k = 2, and then it has infinitely many solutions." },
      { question: "A system has 3 equations and 2 unknowns. Which outcome is impossible?", options: ["Exactly one solution", "Exactly two solutions", "No solution", "Infinitely many solutions"], answer: 1, difficulty: "hard", explanation: "Linear systems never have exactly two solutions. One solution can occur (three lines through one point), none can occur (inconsistent lines), and infinitely many can occur (all three equations describe the same line)." }
    ]
  },
  {
    id: "row-reduction-solution-sets", rank: 9, title: "Row Reduction, Pivots & Free Variables", minutes: 18,
    description: "Reduce to RREF, read off rank, and write the complete solution set of a linear system.",
    objective: "Row reduce a matrix to reduced row echelon form, identify pivot and free variables, compute rank, and write general solutions in parametric vector form.",
    body: [
      "A matrix is in row echelon form if all zero rows are at the bottom and the leading (first nonzero) entry of each row lies strictly to the right of the leading entry above it. It is in reduced row echelon form (RREF) if, in addition, every leading entry is 1 and is the only nonzero entry in its column. A given matrix has many echelon forms but exactly one RREF, which is why RREF is the standard answer to give.",
      "The columns that contain the leading entries are the pivot columns; the others are free columns. In a system Ax = b, the variables for pivot columns are basic (determined by the equations) and the variables for free columns are free (they may take any value). The number of pivots is the rank of A, so the number of free variables is n − rank when A has n columns.",
      "To describe all solutions, solve each basic variable in terms of the free variables and collect the result as one vector: x = x_p + t₁h₁ + … + t_{n−r}h_{n−r}. Here x_p is one particular solution (set all free variables to 0) and each hⱼ solves the homogeneous system Ax = 0. The solution set is therefore a point shifted by a flat of directions: a line if there is one free variable, a plane if two.",
      "Counting pivots settles the solution type. The system is inconsistent if some row is [0 … 0 | c] with c ≠ 0. If it is consistent, the solution is unique exactly when there are no free variables (rank = n), and there are infinitely many solutions when at least one free variable exists. Since rank ≤ the number of rows, a consistent system with more unknowns than equations always has infinitely many solutions, and a homogeneous system with more unknowns than equations always has a nonzero solution.",
      "A reliable procedure is Gauss–Jordan elimination: work left to right, find a pivot, scale it to 1, clear every other entry in its column, then move to the next row and column. Keep arithmetic exact with fractions, never divide by zero (swap rows instead), and always check the final answer by substituting it back into the original equations."
    ],
    formulas: [
      { label: "RREF", text: "Each pivot is 1 and is the only nonzero entry in its column; the RREF of a matrix is unique" },
      { label: "Rank and free variables", text: "rank = number of pivots;   free variables = n − rank" },
      { label: "General solution", text: "x = x_p + t₁h₁ + … + t_{n−r}h_{n−r}, with Ah_j = 0" },
      { label: "Uniqueness test", text: "Consistent with rank = n ⇒ exactly one solution; consistent with rank < n ⇒ infinitely many" },
      { label: "Homogeneous systems", text: "Ax = 0 always has x = 0; if n > m (more unknowns than equations) it also has a nonzero solution" }
    ],
    examples: [
      { title: "A system with a free variable", problem: "Solve x + 2y + z = 3 and 2x + 4y + 3z = 8.", steps: [
        "Row reduce: R₂ → R₂ − 2R₁ gives [[1, 2, 1 | 3], [0, 0, 1 | 2]]. The pivot columns are x and z; y is free.",
        "The second row gives z = 2. The first row gives x = 3 − 2y − z = 1 − 2y.",
        "Let y = t. Then (x, y, z) = (1, 0, 2) + t(−2, 1, 0).",
        "Check with t = 0: 1 + 0 + 2 = 3 and 2 + 0 + 6 = 8. A particular solution plus any multiple of (−2, 1, 0) also works."
      ] },
      { title: "RREF and rank", problem: "Find the RREF and the rank of A = [[1, 2, 3], [2, 5, 7], [1, 1, 2]].", steps: [
        "Eliminate below the first pivot: R₂ → R₂ − 2R₁ gives [0, 1, 1] and R₃ → R₃ − R₁ gives [0, −1, −1].",
        "R₃ → R₃ + R₂ gives [0, 0, 0]. Then clear above the second pivot with R₁ → R₁ − 2R₂, giving [1, 0, 1].",
        "RREF(A) = [[1, 0, 1], [0, 1, 1], [0, 0, 0]], so rank A = 2.",
        "The third column equals the sum of the first two (3 = 1 + 2, 7 = 2 + 5, 2 = 1 + 1), which is why it has no pivot."
      ] },
      { title: "A homogeneous system", problem: "Solve x₁ + x₂ + 2x₄ = 0 and x₃ − x₄ = 0 for (x₁, x₂, x₃, x₄).", steps: [
        "The matrix [[1, 1, 0, 2], [0, 0, 1, −1]] is already in RREF with pivots in columns 1 and 3. So x₂ and x₄ are free: set x₂ = s and x₄ = t.",
        "Then x₁ = −s − 2t and x₃ = t.",
        "The general solution is s(−1, 1, 0, 0) + t(−2, 0, 1, 1).",
        "Check the second equation: x₃ − x₄ = t − t = 0. Four unknowns minus rank 2 gives two free variables, matching the two parameters."
      ] }
    ],
    quiz: [
      { question: "The rank of a matrix equals…", options: ["the number of rows in the matrix", "the number of pivots in its echelon form", "the number of columns in the matrix", "the number of nonzero entries in the matrix"], answer: 1, difficulty: "easy", explanation: "Rank is defined by the pivots left after row reduction. It does not depend on which echelon form you reach." },
      { question: "A system has 4 unknowns and its RREF has 3 pivots. How many free variables are there?", options: ["1", "3", "4", "0"], answer: 0, difficulty: "easy", explanation: "Free variables = unknowns − pivots = 4 − 3 = 1." },
      { question: "For unknowns x, y, z the augmented RREF is [[1, 0, 2 | 3], [0, 1, −1 | 4]]. What is the general solution?", options: ["(3, 4, 0) + t(−2, 1, 1)", "(3, 4, 0) + t(2, −1, 1)", "(3, 4, 0) + t(2, 1, 1)", "(−3, −4, 0) + t(−2, 1, 1)"], answer: 0, difficulty: "medium", explanation: "z is free (set z = t). Then x = 3 − 2t and y = 4 + t, which is (3, 4, 0) + t(−2, 1, 1)." },
      { question: "A consistent system has 3 equations and 5 unknowns. What must be true?", options: ["It has a unique solution", "It has infinitely many solutions", "It has no solution", "It has exactly five solutions"], answer: 1, difficulty: "medium", explanation: "The rank is at most 3, so there are at least 5 − 3 = 2 free variables. A consistent system with a free variable has infinitely many solutions." },
      { question: "A is a 3 × 3 matrix of rank 2 and b lies in the span of its columns. The solution set of Ax = b is…", options: ["a single point", "a plane", "a line", "empty"], answer: 2, difficulty: "hard", explanation: "There are 3 − 2 = 1 free variable, so the solutions form a particular solution plus all multiples of one direction: a line. It is not empty because b is in the column span." },
      { question: "A is a 3 × 4 matrix. Which statement about Ax = 0 is always true?", options: ["It has a nonzero solution", "It has only the zero solution", "It is inconsistent", "It has exactly one free variable"], answer: 0, difficulty: "hard", explanation: "The rank is at most 3, so there is at least 4 − 3 = 1 free variable, giving nonzero solutions. There might be more than one free variable, so “exactly one” is not guaranteed." }
    ]
  }
];
