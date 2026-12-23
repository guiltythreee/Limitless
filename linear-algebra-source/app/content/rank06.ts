import type { Lesson } from "./types";

/**
 * Sequence 06 · Diviner — the four fundamental subspaces, rank–nullity and linear maps.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank06: Lesson[] = [
  {
    id: "four-subspaces", rank: 6, title: "The Four Fundamental Subspaces", minutes: 18,
    description: "See every matrix as four subspaces, find a basis for each, and read their dimensions from the rank.",
    objective: "Name the four fundamental subspaces of a matrix, say which space each lives in, compute their dimensions from the rank, and find a basis for each from row reduction.",
    body: [
      "Every m × n matrix A carries four subspaces. Two live on the input side in ℝⁿ: the row space C(Aᵀ), spanned by the rows of A, and the null space N(A), the solutions of Ax = 0. Two live on the output side in ℝᵐ: the column space C(A), spanned by the columns, and the left null space N(Aᵀ), the solutions of Aᵀy = 0. Knowing which space each one sits in prevents most mistakes.",
      "Their dimensions are fixed by one number, the rank r. The column space and the row space both have dimension r (row rank equals column rank, because both count the pivots). The null space has dimension n − r and the left null space has dimension m − r. So the input side splits as r + (n − r) = n and the output side as r + (m − r) = m.",
      "Each subspace has a basis you can read off row reduction. The pivot columns of the original A form a basis for C(A). Row operations do not change the row space, so the nonzero rows of the RREF form a basis for C(Aᵀ). The special solutions, one per free variable, form a basis for N(A). The left null space is the null space of Aᵀ, so you find it by solving Aᵀy = 0; its vectors tell you which combinations of rows of A give the zero row.",
      "The subspaces also fit together at right angles. If x is in N(A), then each row of A dotted with x is 0, so x is perpendicular to every row and hence to the whole row space. In the same way the left null space is perpendicular to the column space. This orthogonal pairing is developed fully in the sequence on orthogonality.",
      "A practical use: b is in the column space exactly when it is perpendicular to every vector in the left null space. So a short list of left null space vectors gives you the complete test for whether Ax = b is solvable. Keep the sizes straight when you answer questions: for a 3 × 5 matrix the null space lives in ℝ⁵, while the left null space lives in ℝ³."
    ],
    formulas: [
      { label: "Where they live", text: "C(A) and N(Aᵀ) are in ℝᵐ;   C(Aᵀ) and N(A) are in ℝⁿ" },
      { label: "Dimensions", text: "dim C(A) = dim C(Aᵀ) = r;   dim N(A) = n − r;   dim N(Aᵀ) = m − r" },
      { label: "Row rank equals column rank", text: "rank A = rank Aᵀ = r, the number of pivots" },
      { label: "Bases", text: "C(A): pivot columns of A;  C(Aᵀ): nonzero rows of RREF(A);  N(A): special solutions;  N(Aᵀ): null space of Aᵀ" },
      { label: "Perpendicular pairs", text: "x ∈ N(A) and y ∈ C(Aᵀ) ⇒ x · y = 0;   y ∈ N(Aᵀ) and b ∈ C(A) ⇒ y · b = 0" }
    ],
    examples: [
      { title: "Dimensions from the rank", problem: "A is a 3 × 5 matrix of rank 2. Give the dimension of each fundamental subspace and the space it lives in.", steps: [
        "Column space: dimension r = 2, inside ℝ³ (the output space).",
        "Row space: dimension r = 2, inside ℝ⁵ (the input space).",
        "Null space: dimension n − r = 5 − 2 = 3, inside ℝ⁵.",
        "Left null space: dimension m − r = 3 − 2 = 1, inside ℝ³."
      ] },
      { title: "All four subspaces of one matrix", problem: "Find a basis for each fundamental subspace of A = [[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, 1, 4]].", steps: [
        "Row reduce: RREF(A) = [[1, 2, 0, 1], [0, 0, 1, 1], [0, 0, 0, 0]]. The pivots are in columns 1 and 3, so r = 2.",
        "Row space: the nonzero rows of the RREF, (1, 2, 0, 1) and (0, 0, 1, 1). Column space: the original columns 1 and 3, (1, 2, 3) and (0, 1, 1).",
        "Null space: free variables x₂ = s and x₄ = t give x₁ = −2s − t and x₃ = −t, so a basis is (−2, 1, 0, 0) and (−1, 0, −1, 1).",
        "Left null space: solve Aᵀy = 0. The equations y₂ + y₃ = 0 and y₁ + 2y₂ + 3y₃ = 0 give y = t(1, 1, −1). Indeed row 1 + row 2 − row 3 = (0, 0, 0, 0).",
        "Check the sizes: 2 + 2 = 4 = n on the input side and 2 + 1 = 3 = m on the output side."
      ] },
      { title: "Testing solvability with the left null space", problem: "For the same A, is Ax = b solvable for b = (1, 2, 3)? For b = (1, 1, 1)?", steps: [
        "A vector is in C(A) exactly when it is perpendicular to the left null space vector y = (1, 1, −1), that is, b₁ + b₂ − b₃ = 0.",
        "For b = (1, 2, 3): 1 + 2 − 3 = 0, so the system is solvable (indeed b is the first column of A).",
        "For b = (1, 1, 1): 1 + 1 − 1 = 1 ≠ 0, so b is not in the column space and the system has no solution."
      ] }
    ],
    quiz: [
      { question: "For an m × n matrix A, the null space N(A) lies in…", options: ["ℝᵐ", "ℝ^(m+n)", "ℝ^(mn)", "ℝⁿ"], answer: 3, difficulty: "easy", explanation: "Vectors x with Ax = 0 must have n entries, so N(A) is a subspace of ℝⁿ." },
      { question: "The dimension of the row space of A equals…", options: ["n − rank A", "the rank of A", "the number of rows m", "the number of free variables"], answer: 1, difficulty: "easy", explanation: "Row rank equals column rank, and both equal the number of pivots, which is the rank." },
      { question: "A is a 4 × 6 matrix of rank 3. What is dim N(Aᵀ)?", options: ["1", "3", "2", "6"], answer: 0, difficulty: "medium", explanation: "The left null space has dimension m − r = 4 − 3 = 1." },
      { question: "Which two fundamental subspaces of an m × n matrix lie in ℝᵐ?", options: ["The row space and the null space", "The column space and the left null space", "The column space and the null space", "The row space and the left null space"], answer: 1, difficulty: "medium", explanation: "Columns have m entries, so the column space and its companion N(Aᵀ) live in ℝᵐ. The row space and null space live in ℝⁿ." },
      { question: "For A = [[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, 1, 4]], for which b is Ax = b solvable?", options: ["b₁ = b₂, the first two entries agree", "b₁ + b₂ + b₃ = 0, the entries sum to zero", "b₁ + b₂ − b₃ = 0", "every b in ℝ³, since A has three rows"], answer: 2, difficulty: "hard", explanation: "Row 3 = row 1 + row 2, so the left null space is spanned by (1, 1, −1). The column space is exactly the set of b perpendicular to it. The first column (1, 2, 3) satisfies b₁ + b₂ − b₃ = 0 but not b₁ + b₂ + b₃ = 0." },
      { question: "x is in N(A) and y is in the row space of A. What can you conclude?", options: ["x · y = 0", "x = y", "x and y are parallel", "x · y = 1"], answer: 0, difficulty: "hard", explanation: "Ax = 0 says every row of A has dot product 0 with x. Any vector in the row space is a combination of rows, so it is also perpendicular to x." }
    ]
  },
  {
    id: "rank-nullity", rank: 6, title: "Rank–Nullity & Solvability", minutes: 18,
    description: "Use rank to count solutions, test solvability, and classify matrices as full-rank or not.",
    objective: "State and use rank + nullity = n, decide solvability with rank [A | b], and classify what full column rank and full row rank mean for Ax = b.",
    body: [
      "The rank–nullity theorem says that for an m × n matrix A, rank A + dim N(A) = n. The reason is a simple count of columns: every column of A is either a pivot column or a free column. There are r pivot columns, and the n − r free columns each contribute one special solution, so the nullity is n − r. Rank measures how much of the input survives, nullity measures how much is lost.",
      "Rank cannot exceed either dimension: rank A ≤ min(m, n), and rank A = rank Aᵀ. Two extreme cases matter. A has full column rank when r = n: the columns are independent, N(A) = {0}, and Ax = b has at most one solution. A has full row rank when r = m: the columns span ℝᵐ, so Ax = b is solvable for every b, and if n > m there are infinitely many solutions.",
      "When r = m = n the matrix is square and full rank, which is exactly the invertible case: every b has one and only one solution. When r is smaller than both m and n, some b have no solution at all, and the ones that do have infinitely many. These four outcomes cover every linear system.",
      "To test one specific system, compare ranks. Ax = b is consistent exactly when rank [A | b] = rank A, because adding b as a column either leaves the rank alone (b was already in the column space) or raises it by one (b was not). If the system is consistent, the solution set has n − r free parameters, and it is a single point precisely when r = n.",
      "Rank also behaves well under multiplication: rank(AB) ≤ min(rank A, rank B), because the columns of AB are combinations of the columns of A and the rows of AB are combinations of the rows of B. Multiplying can only lose information, never create it. Use these counting facts to answer questions without doing any row reduction at all."
    ],
    formulas: [
      { label: "Rank–nullity", text: "rank A + dim N(A) = n, for an m × n matrix A" },
      { label: "Rank bounds", text: "rank A ≤ min(m, n);   rank A = rank Aᵀ" },
      { label: "Solvability test", text: "Ax = b is consistent ⇔ rank [A | b] = rank A" },
      { label: "Counting solutions", text: "If consistent: n − r free parameters; unique solution ⇔ r = n" },
      { label: "Full rank", text: "r = n: N(A) = {0}, at most one solution;   r = m: solvable for every b;   r = m = n: invertible" }
    ],
    examples: [
      { title: "Counting dimensions", problem: "A is 4 × 7 with rank 3. Find dim N(A), dim N(Aᵀ), and the number of free parameters in a consistent system Ax = b.", steps: [
        "By rank–nullity, dim N(A) = n − r = 7 − 3 = 4.",
        "The left null space has dimension m − r = 4 − 3 = 1.",
        "A consistent system has n − r = 4 free parameters, so its solutions form a 4-dimensional flat shifted away from the origin."
      ] },
      { title: "Solvability by comparing ranks", problem: "For A = [[1, 2, 3], [2, 4, 6]], decide whether Ax = b is solvable for b = (1, 3) and for b = (1, 2).", steps: [
        "Row 2 of A is twice row 1, so rank A = 1.",
        "For b = (1, 3): the augmented matrix [[1, 2, 3 | 1], [2, 4, 6 | 3]] reduces (R₂ − 2R₁) to [[1, 2, 3 | 1], [0, 0, 0 | 1]]. Its rank is 2, which exceeds rank A = 1, so there is no solution.",
        "For b = (1, 2): R₂ − 2R₁ gives the zero row (0, 0, 0 | 0). The rank stays 1, so the system is consistent.",
        "It then has n − r = 3 − 1 = 2 free parameters."
      ] },
      { title: "What full rank guarantees", problem: "A is a 3 × 4 matrix with rank 3. Is Ax = b solvable for every b? How many solutions are there? Now repeat for a 5 × 3 matrix with rank 3.", steps: [
        "3 × 4 with rank 3: r = m, so the columns span ℝ³ and Ax = b is solvable for every b. The nullity is 4 − 3 = 1, so every solvable system has infinitely many solutions (a line of them).",
        "5 × 3 with rank 3: r = n, so N(A) = {0} and there is at most one solution for each b.",
        "But the column space is only 3-dimensional inside ℝ⁵, so most b in ℝ⁵ have no solution. Full column rank gives uniqueness, not existence."
      ] }
    ],
    quiz: [
      { question: "For an m × n matrix A, the rank–nullity theorem states…", options: ["rank A + dim N(A) = m", "rank A + dim N(A) = n", "rank A · dim N(A) = n", "rank A = dim N(A)"], answer: 1, difficulty: "easy", explanation: "Pivot columns plus free columns make up all n columns, so rank plus nullity equals the number of columns n." },
      { question: "A is a 3 × 7 matrix. What is the largest possible rank of A?", options: ["3", "7", "4", "10"], answer: 0, difficulty: "easy", explanation: "Rank is at most the smaller of the number of rows and columns, so at most min(3, 7) = 3." },
      { question: "A is 5 × 8 with rank 5. What is dim N(A)?", options: ["5", "8", "0", "3"], answer: 3, difficulty: "medium", explanation: "Nullity = n − r = 8 − 5 = 3." },
      { question: "A is 6 × 4 with rank 4. Which statement is true?", options: ["Ax = b has at most one solution for each b", "Ax = b is solvable for every b", "N(A) has dimension 2", "Ax = 0 has infinitely many solutions"], answer: 0, difficulty: "medium", explanation: "Rank 4 equals the number of columns, so the nullity is 0 and the solution is unique when it exists. Since r = 4 < 6 = m, not every b is reachable." },
      { question: "A is 3 × 4 with rank A = 2, and the augmented matrix [A | b] has rank 3. What does Ax = b have?", options: ["No solution", "A unique solution", "A line of solutions", "A plane of solutions"], answer: 0, difficulty: "hard", explanation: "The rank rises when b is appended, so b is not in the column space and the system is inconsistent." },
      { question: "Ax = b has exactly one solution for every b in ℝᵐ. What must be true of A?", options: ["A has more columns than rows", "A has more rows than columns", "rank A < n", "A is square and invertible"], answer: 3, difficulty: "hard", explanation: "A solution for every b needs r = m, and uniqueness needs r = n. So m = n = r, which means A is square with full rank, hence invertible." }
    ]
  },
  {
    id: "linear-maps", rank: 6, title: "Linear Transformations & Their Matrices", minutes: 18,
    description: "Treat matrices as functions, build the standard matrix of a map, and read kernel and image from it.",
    objective: "Test whether a map is linear, build its standard matrix from the images of e₁, …, eₙ, compose maps by multiplying matrices, and relate kernel, image and rank.",
    body: [
      "A function T from ℝⁿ to ℝᵐ is linear if T(u + v) = T(u) + T(v) and T(cu) = cT(u) for all vectors u, v and scalars c. Equivalently, T respects linear combinations. One immediate consequence is T(0) = 0, which gives a fast test for failure. For any matrix A, the map x ↦ Ax is linear. Translations such as x ↦ x + b with b ≠ 0, squaring entries, and taking lengths are not linear.",
      "Every linear map is a matrix map. If T: ℝⁿ → ℝᵐ is linear then T(x) = Ax for exactly one m × n matrix A, the standard matrix, whose columns are T(e₁), …, T(eₙ). The reason is that x = x₁e₁ + … + xₙeₙ, so linearity forces T(x) = x₁T(e₁) + … + xₙT(eₙ), which is a combination of those columns. To find a matrix, just track where the standard basis vectors go.",
      "Common maps of the plane have simple matrices: rotation by an angle θ counterclockwise is [[cos θ, −sin θ], [sin θ, cos θ]], reflection in the x-axis is [[1, 0], [0, −1]], stretching by a and b is [[a, 0], [0, b]], a horizontal shear is [[1, k], [0, 1]], and projection onto the x-axis is [[1, 0], [0, 0]]. Doing T₁ first and then T₂ corresponds to the product A₂A₁, so the order of matrices is the reverse of the order in which maps act.",
      "The kernel of T is the set of inputs sent to zero, ker T = N(A), and the image is the set of all outputs, im T = C(A). The map is injective (one-to-one) exactly when ker T = {0}, which means rank = n. It is surjective (onto ℝᵐ) exactly when im T = ℝᵐ, which means rank = m. Rank–nullity reads dim ker T + dim im T = n: whatever is not crushed to zero survives as image.",
      "A map that is both injective and surjective is invertible, and its matrix is square and invertible; the inverse map has matrix A⁻¹. Watch two pitfalls. First, a formula like y = 2x + 1 is a straight line but not linear in this sense, because it sends 0 to 1. Second, the matrix of a map depends on the basis chosen for the input and output; the standard matrix uses the standard basis, and other bases give different matrices for the same map."
    ],
    formulas: [
      { label: "Linearity", text: "T(u + v) = T(u) + T(v) and T(cu) = cT(u); in particular T(0) = 0" },
      { label: "Standard matrix", text: "A = [T(e₁) T(e₂) … T(eₙ)], and T(x) = Ax" },
      { label: "Rotation by θ", text: "R_θ = [[cos θ, −sin θ], [sin θ, cos θ]]" },
      { label: "Composition", text: "(T₂ ∘ T₁)(x) = A₂A₁x: the first map acts first and sits on the right" },
      { label: "Kernel and image", text: "ker T = N(A), im T = C(A);   dim ker T + dim im T = n;   injective ⇔ ker T = {0};   surjective ⇔ im T = ℝᵐ" }
    ],
    examples: [
      { title: "Finding the standard matrix", problem: "T(x, y) = (2x − y, x + 3y, y) maps ℝ² to ℝ³. Find its standard matrix and check it on (1, 2).", steps: [
        "T(e₁) = T(1, 0) = (2, 1, 0) and T(e₂) = T(0, 1) = (−1, 3, 1).",
        "These are the columns: A = [[2, −1], [1, 3], [0, 1]], a 3 × 2 matrix.",
        "Check: T(1, 2) = (2 − 2, 1 + 6, 2) = (0, 7, 2), and A(1, 2) = (2 − 2, 1 + 6, 0 + 2) = (0, 7, 2)."
      ] },
      { title: "Order of composition", problem: "Let R be rotation by 90° and F reflection in the x-axis. Compare the map 'rotate, then reflect' with 'reflect, then rotate'.", steps: [
        "R = [[0, −1], [1, 0]] (cos 90° = 0, sin 90° = 1) and F = [[1, 0], [0, −1]].",
        "Rotate then reflect is FR = [[1·0 + 0·1, 1·(−1) + 0·0], [0·0 + (−1)·1, 0·(−1) + (−1)·0]] = [[0, −1], [−1, 0]].",
        "Reflect then rotate is RF = [[0·1 + (−1)·0, 0·0 + (−1)(−1)], [1·1 + 0·0, 1·0 + 0·(−1)]] = [[0, 1], [1, 0]].",
        "They differ. Test with e₁ = (1, 0): rotate then reflect gives (0, 1) → (0, −1), the first column of FR; reflect then rotate gives (1, 0) → (0, 1), the first column of RF."
      ] },
      { title: "Kernel and image", problem: "T(x, y, z) = (x + y, y + z) maps ℝ³ to ℝ². Find a basis for its kernel and decide whether T is injective or surjective.", steps: [
        "The standard matrix is A = [[1, 1, 0], [0, 1, 1]]. It has two pivots, so rank A = 2.",
        "Kernel: x + y = 0 and y + z = 0. With y = t we get x = −t and z = −t, so ker T is spanned by (−1, 1, −1). Check: T(−1, 1, −1) = (0, 0).",
        "The kernel is nonzero, so T is not injective. The rank equals m = 2, so T is surjective onto ℝ².",
        "Rank–nullity check: dim ker T + dim im T = 1 + 2 = 3 = n."
      ] }
    ],
    quiz: [
      { question: "Which of these is a linear map from ℝ² to ℝ²?", options: ["T(x, y) = (x + 1, y)", "T(x, y) = (x², y)", "T(x, y) = (x + y, 2x)", "T(x, y) = (xy, y)"], answer: 2, difficulty: "easy", explanation: "Only the third has every output entry equal to a linear combination of x and y. The first adds a constant, the second squares an input, and the fourth multiplies inputs; each fails linearity." },
      { question: "The columns of the standard matrix of a linear map T: ℝⁿ → ℝᵐ are…", options: ["e₁, …, eₙ", "T(x) for any basis vector x", "T(e₁), …, T(eₙ)", "the rows of T(I)"], answer: 2, difficulty: "easy", explanation: "The standard matrix records where the standard basis vectors go. Column j is the image of eⱼ." },
      { question: "What is the standard matrix of T(x, y) = (3x − y, x + 2y)?", options: ["[[3, 1], [−1, 2]]", "[[3, −1], [1, 2]]", "[[3, −1], [2, 1]]", "[[1, 2], [3, −1]]"], answer: 1, difficulty: "medium", explanation: "T(1, 0) = (3, 1) is column 1 and T(0, 1) = (−1, 2) is column 2. The first option is the transpose: its columns are the rows of the correct matrix." },
      { question: "Rotation by 90° counterclockwise sends (1, 0) to…", options: ["(0, −1)", "(−1, 0)", "(0, 1)", "(1, 0)"], answer: 2, difficulty: "medium", explanation: "The rotation matrix for θ = 90° is [[0, −1], [1, 0]], whose first column (0, 1) is the image of (1, 0)." },
      { question: "T: ℝ⁴ → ℝ³ is linear with dim ker T = 1. What is dim im T?", options: ["4", "1", "3", "2"], answer: 2, difficulty: "hard", explanation: "dim ker T + dim im T = 4, so dim im T = 3. That means T is onto ℝ³." },
      { question: "R is rotation by 90° and F is reflection in the x-axis. Which statement is correct?", options: ["FR ≠ RF, so the order of composition matters", "FR = RF, so the order does not matter", "Both FR and RF equal the identity matrix", "FR is a rotation, since R is a rotation"], answer: 0, difficulty: "hard", explanation: "FR = [[0, −1], [−1, 0]] and RF = [[0, 1], [1, 0]], which are different. FR has determinant −1, so it reverses orientation and is a reflection, not a rotation." }
    ]
  }
];
