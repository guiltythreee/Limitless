import type { Lesson } from "./types";

/**
 * Sequence 05 · Adept — orthogonality, projections and least squares.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank05: Lesson[] = [
  {
    id: "orthogonality", rank: 5, title: "Orthogonality & Orthonormal Bases", minutes: 16,
    description: "Use perpendicular vectors, orthonormal bases and orthogonal matrices to make coordinates easy.",
    objective: "Recognise orthogonal and orthonormal sets, compute coordinates with dot products, use QᵀQ = I, and describe orthogonal complements.",
    body: [
      "Two vectors are orthogonal when v · w = 0. A set of vectors is orthogonal if every pair in it is orthogonal, and orthonormal if in addition each vector has length 1. Nonzero orthogonal vectors are automatically linearly independent: if c₁v₁ + … + c_kv_k = 0, taking the dot product with vⱼ kills every term except cⱼ(vⱼ · vⱼ), forcing cⱼ = 0.",
      "Orthonormal bases are the nicest bases because finding coordinates needs no equation solving. If q₁, …, q_k is an orthonormal basis of a subspace and x lies in that subspace, then x = (x · q₁)q₁ + … + (x · q_k)q_k. The coordinate along each qⱼ is simply the dot product x · qⱼ, because every other term vanishes when you dot with qⱼ.",
      "Collect orthonormal vectors as the columns of a matrix Q. The (i, j) entry of QᵀQ is qᵢ · qⱼ, so QᵀQ = I. When Q is square it is called an orthogonal matrix, and then Qᵀ = Q⁻¹. Multiplying by an orthogonal matrix preserves dot products and lengths: ‖Qx‖ = ‖x‖. Rotations, reflections and permutation matrices are all orthogonal.",
      "The orthogonal complement of a subspace W of ℝⁿ is W⊥ = {x : x · w = 0 for every w in W}. It is itself a subspace, dim W + dim W⊥ = n, and (W⊥)⊥ = W. This is the language behind the four fundamental subspaces: N(A) = C(Aᵀ)⊥ and N(Aᵀ) = C(A)⊥. Every vector of ℝⁿ splits uniquely as a part in W plus a part in W⊥.",
      "Watch for two traps. A matrix with merely orthogonal columns is not orthogonal unless the columns also have length 1, so [[1, 1], [1, −1]] is not orthogonal. And QQᵀ = I holds only for square Q; a tall Q with orthonormal columns has QᵀQ = I but QQᵀ is a projection matrix, as the next lesson shows."
    ],
    formulas: [
      { label: "Orthonormal set", text: "qᵢ · qⱼ = 0 for i ≠ j, and qᵢ · qᵢ = 1" },
      { label: "Coordinates by dot products", text: "x = (x · q₁)q₁ + (x · q₂)q₂ + … + (x · q_k)q_k for x in the span of orthonormal q₁, …, q_k" },
      { label: "Orthonormal columns", text: "QᵀQ = I;   if Q is square, Q⁻¹ = Qᵀ and ‖Qx‖ = ‖x‖" },
      { label: "Orthogonal complement", text: "W⊥ = {x : x · w = 0 for all w ∈ W};   dim W + dim W⊥ = n" },
      { label: "Four subspaces", text: "N(A) = C(Aᵀ)⊥ and N(Aᵀ) = C(A)⊥" }
    ],
    examples: [
      { title: "Coordinates from dot products", problem: "Check that q₁ = (3/5, 4/5) and q₂ = (−4/5, 3/5) are orthonormal, then write x = (2, 1) in terms of them.", steps: [
        "q₁ · q₂ = −12/25 + 12/25 = 0, and ‖q₁‖² = 9/25 + 16/25 = 1, ‖q₂‖² = 16/25 + 9/25 = 1. So they are orthonormal.",
        "The coordinates are x · q₁ = 6/5 + 4/5 = 2 and x · q₂ = −8/5 + 3/5 = −1.",
        "So x = 2q₁ − q₂. Check: (6/5 + 4/5, 8/5 − 3/5) = (2, 1)."
      ] },
      { title: "An orthogonal matrix keeps lengths", problem: "Show that Q = (1/√2)[[1, −1], [1, 1]] is orthogonal and that it preserves the length of x = (3, 1).", steps: [
        "QᵀQ = (1/2)[[1, 1], [−1, 1]] · [[1, −1], [1, 1]] = (1/2)[[2, 0], [0, 2]] = I, so Q is orthogonal. (It is rotation by 45°.)",
        "Qx = (1/√2)(3 − 1, 3 + 1) = (√2, 2√2), so ‖Qx‖² = 2 + 8 = 10.",
        "Also ‖x‖² = 9 + 1 = 10, so the length is unchanged."
      ] },
      { title: "An orthogonal complement", problem: "Find W⊥ for W = span{(1, 1, 1)} in ℝ³.", steps: [
        "x is in W⊥ exactly when x · (1, 1, 1) = 0, that is x₁ + x₂ + x₃ = 0. This is a plane through the origin, the null space of the matrix [1 1 1].",
        "A basis is (1, −1, 0) and (0, 1, −1). Check: both have dot product 0 with (1, 1, 1).",
        "Dimensions: dim W + dim W⊥ = 1 + 2 = 3 = n."
      ] }
    ],
    quiz: [
      { question: "Vectors v and w are orthogonal when…", options: ["v · w = 0", "v = w", "‖v‖ = ‖w‖", "v + w = 0"], answer: 0, difficulty: "easy", explanation: "Orthogonal means perpendicular, which is exactly the condition that the dot product is zero." },
      { question: "A set of vectors is orthonormal if it is orthogonal and…", options: ["every vector has all entries positive", "the vectors sum to zero", "there are exactly two vectors", "every vector has length 1"], answer: 3, difficulty: "easy", explanation: "Orthonormal means orthogonal plus unit length: qᵢ · qⱼ = 0 for i ≠ j and qᵢ · qᵢ = 1." },
      { question: "If Q has orthonormal columns, then QᵀQ equals…", options: ["the matrix Q itself, unchanged", "the zero matrix, since columns are orthogonal", "the identity matrix", "the transpose Qᵀ, by symmetry"], answer: 2, difficulty: "medium", explanation: "The (i, j) entry of QᵀQ is the dot product of column i with column j, which is 1 on the diagonal and 0 elsewhere." },
      { question: "With q₁ = (3/5, 4/5) and q₂ = (−4/5, 3/5), what are the coordinates of x = (1, 3) relative to {q₁, q₂}?", options: ["(1, 3)", "(3, −1)", "(3, 1)", "(5, 0)"], answer: 2, difficulty: "medium", explanation: "x · q₁ = 3/5 + 12/5 = 3 and x · q₂ = −4/5 + 9/5 = 1. Check: 3q₁ + q₂ = (9/5 − 4/5, 12/5 + 3/5) = (1, 3)." },
      { question: "W is a 2-dimensional subspace of ℝ⁵. What is dim W⊥?", options: ["2", "3", "5", "7"], answer: 1, difficulty: "hard", explanation: "dim W + dim W⊥ = 5, so dim W⊥ = 5 − 2 = 3." },
      { question: "Which of these matrices is orthogonal?", options: ["[[1, 1], [1, −1]]", "[[1, 2], [2, 1]]", "[[3/5, −4/5], [4/5, 3/5]]", "[[1, 0], [1, 1]]"], answer: 2, difficulty: "hard", explanation: "The first has orthogonal columns, but each has length √2, so QᵀQ = 2I rather than I. The second and fourth have non-orthogonal columns. The third has orthonormal columns, so QᵀQ = I." }
    ]
  },
  {
    id: "projections", rank: 5, title: "Projections & Closest Points", minutes: 18,
    description: "Find the closest point in a subspace and build projection matrices.",
    objective: "Project a vector onto a line or a column space, derive the normal equations from the perpendicular-error condition, and use the properties of projection matrices.",
    body: [
      "Given a vector b and a subspace S, the closest point of S to b is the orthogonal projection p. It is characterised by one condition: the error e = b − p is perpendicular to S. This gives the unique decomposition b = p + e with p in S and e in S⊥, and the distance from b to S is ‖e‖.",
      "For a line through a nonzero vector a, write p = x̂a and require a · (b − x̂a) = 0. Solving gives x̂ = (a · b)/(a · a), so p = ((a · b)/(a · a))a. As a matrix, P = aaᵀ/(aᵀa), a rank-one matrix. If a is a unit vector this is simply P = aaᵀ.",
      "For a subspace given as the column space of A (independent columns), write p = Ax̂ and require the error to be perpendicular to every column: Aᵀ(b − Ax̂) = 0. This gives the normal equations AᵀAx̂ = Aᵀb. The matrix AᵀA is invertible exactly when the columns of A are independent, so x̂ = (AᵀA)⁻¹Aᵀb and the projection matrix is P = A(AᵀA)⁻¹Aᵀ. If the columns are orthonormal (A = Q) this collapses to P = QQᵀ.",
      "Projection matrices have recognisable properties. Pᵀ = P (symmetric) and P² = P (projecting twice is the same as once). Pb = b for b already in S, and Pb = 0 for b in S⊥. The matrix I − P projects onto S⊥, and rank P = dim S. Because the two parts are perpendicular, the Pythagorean identity holds: ‖b‖² = ‖p‖² + ‖e‖².",
      "Common errors: the formula with (AᵀA)⁻¹ needs independent columns, so check that first; the projection of b is a vector in S, not a number; and p is not generally b scaled, only when b already lies in S. A quick sanity check on any answer is that the error really is perpendicular to the subspace, meaning Aᵀe = 0."
    ],
    formulas: [
      { label: "Projection onto a line", text: "p = ((a · b)/(a · a)) a,   P = aaᵀ/(aᵀa)" },
      { label: "Normal equations", text: "AᵀA x̂ = Aᵀb,   p = Ax̂,   e = b − p, with Aᵀe = 0" },
      { label: "Projection matrix", text: "P = A(AᵀA)⁻¹Aᵀ for independent columns;   P = QQᵀ for orthonormal columns Q" },
      { label: "Properties", text: "P² = P and Pᵀ = P;   I − P projects onto S⊥;   rank P = dim S" },
      { label: "Pythagoras", text: "‖b‖² = ‖p‖² + ‖b − p‖²" }
    ],
    examples: [
      { title: "Projection onto a line", problem: "Project b = (3, 4) onto the line through a = (1, 2) and find the distance from b to the line.", steps: [
        "a · b = 3 + 8 = 11 and a · a = 1 + 4 = 5, so p = (11/5)(1, 2) = (11/5, 22/5).",
        "The error is e = b − p = (4/5, −2/5). Check: a · e = 4/5 − 4/5 = 0.",
        "The distance is ‖e‖ = √(16/25 + 4/25) = 2/√5 ≈ 0.894."
      ] },
      { title: "Projection onto a plane", problem: "Project b = (1, 2, 3) onto the column space of A = [[1, 0], [1, 1], [0, 1]].", steps: [
        "AᵀA = [[2, 1], [1, 2]] and Aᵀb = (1 + 2, 2 + 3) = (3, 5).",
        "Solve [[2, 1], [1, 2]]x̂ = (3, 5). The inverse of AᵀA is (1/3)[[2, −1], [−1, 2]], so x̂ = (1/3)(6 − 5, −3 + 10) = (1/3, 7/3).",
        "p = Ax̂ = (1/3)(1, 1, 0) + (7/3)(0, 1, 1) = (1/3, 8/3, 7/3), and e = b − p = (2/3, −2/3, 2/3).",
        "Check that e is perpendicular to both columns: (1, 1, 0) · e = 2/3 − 2/3 = 0 and (0, 1, 1) · e = −2/3 + 2/3 = 0."
      ] },
      { title: "A projection matrix at work", problem: "Build P for the line through a = (1, 1), apply it to b = (2, 0), and check P² = P.", steps: [
        "P = aaᵀ/(aᵀa) = (1/2)[[1, 1], [1, 1]] = [[1/2, 1/2], [1/2, 1/2]].",
        "P² has entries 1/4 + 1/4 = 1/2 everywhere, so P² = P. Also Pb = (1, 1).",
        "The complementary projection I − P = [[1/2, −1/2], [−1/2, 1/2]] gives (I − P)b = (1, −1), which is perpendicular to (1, 1). The two parts add to (2, 0) = b."
      ] }
    ],
    quiz: [
      { question: "The orthogonal projection p of b onto a subspace S is the vector in S that is…", options: ["farthest from b", "closest to b", "parallel to b", "equal in length to b"], answer: 1, difficulty: "easy", explanation: "The projection is the nearest point of S to b, and the error b − p is perpendicular to S." },
      { question: "Which property holds for every projection matrix P?", options: ["P² = 0", "P² = P", "P² = I", "P = −P"], answer: 1, difficulty: "easy", explanation: "Projecting a vector that is already in the subspace changes nothing, so applying P twice gives the same result as applying it once: P² = P." },
      { question: "What is the projection of b = (1, 3) onto the line through a = (1, 1)?", options: ["(2, 2)", "(1, 3)", "(4, 4)", "(1, 1)"], answer: 0, difficulty: "medium", explanation: "a · b = 4 and a · a = 2, so p = 2(1, 1) = (2, 2). The error (−1, 1) is perpendicular to (1, 1)." },
      { question: "The normal equations for projecting b onto the column space of A are…", options: ["AAᵀx̂ = b", "Ax̂ = b", "AᵀAx̂ = b", "AᵀAx̂ = Aᵀb"], answer: 3, difficulty: "medium", explanation: "Requiring the error b − Ax̂ to be perpendicular to every column of A means Aᵀ(b − Ax̂) = 0, which rearranges to AᵀAx̂ = Aᵀb." },
      { question: "P projects onto a 3-dimensional subspace of ℝ⁵. What are rank P and rank(I − P)?", options: ["3 and 2", "3 and 3", "2 and 3", "5 and 0"], answer: 0, difficulty: "hard", explanation: "rank P = dim S = 3, and I − P projects onto S⊥, which has dimension 5 − 3 = 2." },
      { question: "‖b‖ = 5 and its projection onto a subspace has length 3. How far is b from the subspace?", options: ["2", "8", "√34", "4"], answer: 3, difficulty: "hard", explanation: "By Pythagoras, ‖e‖² = ‖b‖² − ‖p‖² = 25 − 9 = 16, so the distance is 4." }
    ]
  },
  {
    id: "least-squares", rank: 5, title: "Least Squares & Regression", minutes: 18,
    description: "Fit the best line or model to inconsistent data using the normal equations.",
    objective: "Set up and solve least-squares problems with the normal equations, fit lines and constants to data, and connect the geometry to linear regression.",
    body: [
      "A system Ax = b with more equations than unknowns usually has no solution, because b is not in the column space of A. Least squares picks the x̂ that makes the error as small as possible by minimising ‖b − Ax‖², the sum of squared residuals. Geometrically, Ax̂ is the projection of b onto the column space of A, so the problem is the projection problem of the previous lesson.",
      "The minimiser satisfies the normal equations AᵀAx̂ = Aᵀb. When the columns of A are independent, AᵀA is invertible and x̂ = (AᵀA)⁻¹Aᵀb is the unique answer. When the columns are dependent, AᵀA is singular and there are infinitely many least-squares solutions; they all produce the same fitted vector Ax̂, only the weights differ. The residual e = b − Ax̂ always satisfies Aᵀe = 0.",
      "To fit a line y = c + dt to points (t₁, y₁), …, (tₙ, yₙ), the unknowns are c and d and the matrix A has rows (1, tᵢ). The normal equations become nc + (Σt)d = Σy and (Σt)c + (Σt²)d = Σty. This is simple linear regression. Because the first column of A is all ones and the residual is perpendicular to it, the residuals of a fit with an intercept always sum to zero.",
      "In quantitative work the same formula appears as ordinary least squares: with a design matrix X of factors and a vector y of returns, β̂ = (XᵀX)⁻¹Xᵀy and the fitted values are ŷ = X(XᵀX)⁻¹Xᵀy, a projection of y onto the span of the factors. If two factors are nearly dependent (multicollinearity), XᵀX is nearly singular and the estimates become unstable. In practice software solves least squares with a QR or SVD factorisation instead of forming (XᵀX)⁻¹.",
      "Keep in mind what least squares does and does not do. It minimises squared vertical errors, which weights large deviations heavily, so outliers can pull the fit strongly; it does not minimise absolute error. Always check the result by confirming that the residual is perpendicular to every column of A, and remember that a perfect fit exists exactly when b is already in the column space."
    ],
    formulas: [
      { label: "Least-squares problem", text: "minimise ‖b − Ax‖² over all x" },
      { label: "Normal equations", text: "AᵀA x̂ = Aᵀb;   x̂ = (AᵀA)⁻¹Aᵀb when the columns of A are independent" },
      { label: "Fit and residual", text: "p = Ax̂ (projection of b),   e = b − Ax̂,   Aᵀe = 0" },
      { label: "Line fit y = c + dt", text: "n·c + (Σt)·d = Σy   and   (Σt)·c + (Σt²)·d = Σty" },
      { label: "Regression", text: "β̂ = (XᵀX)⁻¹Xᵀy,   ŷ = X(XᵀX)⁻¹Xᵀy" }
    ],
    examples: [
      { title: "Fitting a line", problem: "Find the least-squares line y = c + dt through (1, 1), (2, 2) and (3, 2).", steps: [
        "n = 3, Σt = 6, Σt² = 14, Σy = 5 and Σty = 1 + 4 + 6 = 11.",
        "The normal equations are 3c + 6d = 5 and 6c + 14d = 11. Doubling the first gives 6c + 12d = 10; subtracting gives 2d = 1, so d = 1/2 and c = (5 − 3)/3 = 2/3.",
        "The line is y = 2/3 + t/2. Its fitted values at t = 1, 2, 3 are 7/6, 5/3, 13/6, so the residuals are −1/6, 1/3, −1/6.",
        "The residuals sum to 0, as they must with an intercept, and the sum of squared residuals is 1/36 + 4/36 + 1/36 = 1/6."
      ] },
      { title: "Regression through the origin", problem: "Fit y = βx to the points (1, 2), (2, 3), (3, 5).", steps: [
        "With one unknown, A is the single column a = (1, 2, 3) and b = (2, 3, 5). This is a projection onto a line.",
        "β̂ = (a · b)/(a · a) = (2 + 6 + 15)/(1 + 4 + 9) = 23/14 ≈ 1.643.",
        "The residual vector is e = b − β̂a = (5/14, −4/14, 1/14). Check: a · e = 5/14 − 8/14 + 3/14 = 0."
      ] },
      { title: "The mean is a least-squares fit", problem: "Find the constant x̂ that best fits the data b = (1, 2, 3).", steps: [
        "The model is a constant, so A is the single column (1, 1, 1) and AᵀA = 3, Aᵀb = 6.",
        "x̂ = 6/3 = 2, the mean of the data.",
        "The residual is (−1, 0, 1), which sums to 0 and is perpendicular to (1, 1, 1). If the matrix had two identical columns, AᵀA would be singular and the weights would not be unique, but the fitted vector (2, 2, 2) would be the same."
      ] }
    ],
    quiz: [
      { question: "Least squares chooses x to minimise…", options: ["‖b − Ax‖²", "‖x‖²", "‖Ax‖", "the number of violated equations"], answer: 0, difficulty: "easy", explanation: "It minimises the sum of squared residuals, the squared length of the error vector b − Ax." },
      { question: "The normal equations are…", options: ["Ax̂ = b", "AAᵀx̂ = Ab", "AᵀAx̂ = Aᵀb", "AᵀAx̂ = b"], answer: 2, difficulty: "easy", explanation: "Setting the error perpendicular to the columns of A gives Aᵀ(b − Ax̂) = 0, which is AᵀAx̂ = Aᵀb." },
      { question: "To fit y = c + dt to the times t = 1, 2, 3, what is the matrix A (unknowns c and d)?", options: ["[[1, 1], [1, 2], [1, 3]]", "[[1, 1, 1], [1, 2, 3]]", "[[1, 1], [2, 2], [3, 3]]", "[[1, 0], [1, 1], [1, 2]]"], answer: 0, difficulty: "medium", explanation: "Each data point gives one row (1, tᵢ), so the columns are the all-ones vector for c and the vector of times for d." },
      { question: "What constant best fits the data (2, 4, 9) in the least-squares sense?", options: ["4", "5", "9", "15"], answer: 1, difficulty: "medium", explanation: "For a constant model A = (1, 1, 1)ᵀ, so x̂ = (Σb)/3 = 15/3 = 5, the mean. The median 4 minimises absolute error, not squared error." },
      { question: "A has independent columns and x̂ is the least-squares solution. What does the residual e = b − Ax̂ satisfy?", options: ["Ae = 0", "e lies in the column space of A", "e = b", "Aᵀe = 0"], answer: 3, difficulty: "hard", explanation: "The residual is perpendicular to every column of A, which is the statement Aᵀe = 0. It lies in the left null space, not the column space." },
      { question: "In a least-squares fit that includes an intercept column of ones, the residuals sum to…", options: ["1", "n, the number of data points", "‖y‖", "0"], answer: 3, difficulty: "hard", explanation: "The residual vector is perpendicular to the all-ones column, and that dot product is exactly the sum of the residuals." }
    ]
  }
];
