import type { Lesson } from "./types";

/**
 * Sequence 08 · Observer — matrix algebra, inverses and LU factorisation.
 * Original Limitless lessons. Numerical conditioning/stability and solver-selection concepts were cross-checked
 * against The Quant Prep, 03-Linear-Algebra-and-Optimization/06-Numerical-Linear-Algebra.md,
 * pinned at 2df12ba64e4a280e75793216a9dc883a783a9355 (MIT). The worked example and exposition here
 * are independently authored and derived; see docs/QUANT_MATH_SOURCE_INTEGRATION_LEDGER_2026-12-27.md.
 */
export const rank08: Lesson[] = [
  {
    id: "matrix-algebra", rank: 8, title: "Matrix Multiplication, Transpose & Composition", minutes: 16,
    description: "Multiply matrices, understand products as composition, and use transposes correctly.",
    objective: "Check when a matrix product is defined, compute entries and products, use the row, column and composition views, and apply the rules for transposes and for non-commuting products.",
    body: [
      "An m × n matrix is a rectangular array with m rows and n columns; the entry in row i and column j is aᵢⱼ. Matrices of the same shape are added and scaled entry by entry. A matrix also acts on vectors: A takes a vector x in ℝⁿ to the vector Ax in ℝᵐ, so A describes a function from ℝⁿ to ℝᵐ that respects addition and scaling.",
      "The product AB is defined only when the number of columns of A equals the number of rows of B. For an (m × n) matrix times an (n × p) matrix the result is m × p. Its (i, j) entry is the dot product of row i of A with column j of B. Equivalent views: each column of AB is A times the matching column of B, and each row of AB is the matching row of A times B.",
      "The deepest way to read a product is as composition: (AB)x = A(Bx). The matrix B acts first, then A. This is why the order matters. Even when both AB and BA are defined they are usually different, and one of them may not be defined at all. Matrix multiplication is associative, (AB)C = A(BC), and distributive over addition, but it is not commutative.",
      "Two familiar cancellation rules fail. AB = 0 does not force A = 0 or B = 0, and AB = AC does not force B = C. The identity matrix I (ones on the diagonal, zeros elsewhere) satisfies AI = IA = A. Powers Aᵏ make sense only for square matrices.",
      "The transpose Aᵀ swaps rows and columns: (Aᵀ)ᵢⱼ = aⱼᵢ. Two rules are worth memorising: (Aᵀ)ᵀ = A, and (AB)ᵀ = BᵀAᵀ with the order reversed. A matrix with A = Aᵀ is symmetric. Because of non-commutativity, (A + B)² = A² + AB + BA + B²; it simplifies to A² + 2AB + B² only when AB = BA."
    ],
    formulas: [
      { label: "Shape rule", text: "(m × n)(n × p) = (m × p); the inner sizes must match" },
      { label: "Entry formula", text: "(AB)ᵢⱼ = aᵢ₁b₁ⱼ + aᵢ₂b₂ⱼ + … + aᵢₙbₙⱼ" },
      { label: "Composition", text: "(AB)x = A(Bx): apply B first, then A" },
      { label: "Transpose of a product", text: "(AB)ᵀ = BᵀAᵀ" },
      { label: "Square of a sum", text: "(A + B)² = A² + AB + BA + B²" }
    ],
    examples: [
      { title: "Products that do not commute", problem: "Let A = [[1, 2], [3, 4]] and B = [[0, 1], [1, 0]]. Compute AB and BA.", steps: [
        "AB: first row (1·0 + 2·1, 1·1 + 2·0) = (2, 1); second row (3·0 + 4·1, 3·1 + 4·0) = (4, 3). So AB = [[2, 1], [4, 3]], which is A with its columns swapped.",
        "BA: first row (0·1 + 1·3, 0·2 + 1·4) = (3, 4); second row (1·1 + 0·3, 1·2 + 0·4) = (1, 2). So BA = [[3, 4], [1, 2]], which is A with its rows swapped.",
        "AB ≠ BA. Multiplying on the right acts on columns, multiplying on the left acts on rows."
      ] },
      { title: "Shapes and one entry", problem: "A is 2 × 3 and B is 3 × 4. Is AB defined, is BA defined, and what is the entry (AB)₂₃ when row 2 of A is (−1, 0, 3) and column 3 of B is (2, 1, 0)?", steps: [
        "AB is (2 × 3)(3 × 4): the inner sizes match, so it is defined and is 2 × 4.",
        "BA is (3 × 4)(2 × 3): the inner sizes 4 and 2 differ, so BA is not defined.",
        "(AB)₂₃ = row 2 of A dotted with column 3 of B = (−1)(2) + (0)(1) + (3)(0) = −2."
      ] },
      { title: "Transposing a product", problem: "Let A = [[1, 2], [0, 1]] and B = [[1, 0], [3, 1]]. Verify that (AB)ᵀ = BᵀAᵀ and that AᵀBᵀ is different.", steps: [
        "AB = [[1·1 + 2·3, 1·0 + 2·1], [0·1 + 1·3, 0·0 + 1·1]] = [[7, 2], [3, 1]], so (AB)ᵀ = [[7, 3], [2, 1]].",
        "Bᵀ = [[1, 3], [0, 1]] and Aᵀ = [[1, 0], [2, 1]]. Then BᵀAᵀ = [[1 + 6, 0 + 3], [0 + 2, 0 + 1]] = [[7, 3], [2, 1]], which matches.",
        "In the other order AᵀBᵀ = [[1, 3], [2, 7]], which is different. The transpose reverses the order of the factors."
      ] }
    ],
    quiz: [
      { question: "A is 2 × 3 and B is 3 × 5. What is the size of AB?", options: ["3 × 3", "5 × 2", "AB is not defined", "2 × 5"], answer: 3, difficulty: "easy", explanation: "The inner sizes (3 and 3) match. The product has the outer sizes: 2 rows from A and 5 columns from B." },
      { question: "Which statement is true for all square matrices A, B, C of the same size?", options: ["(AB)C = A(BC)", "AB = BA", "(AB)ᵀ = AᵀBᵀ", "AB = 0 implies A = 0 or B = 0"], answer: 0, difficulty: "easy", explanation: "Matrix multiplication is associative. The other statements fail in general: products need not commute, transposes reverse order, and nonzero matrices can multiply to zero." },
      { question: "Compute [[1, 2], [3, 4]] times the column vector (1, −1).", options: ["(3, 7)", "(−1, 1)", "(1, 1)", "(−1, −1)"], answer: 3, difficulty: "medium", explanation: "Each entry is a row dotted with (1, −1): 1 − 2 = −1 and 3 − 4 = −1." },
      { question: "A is 3 × 2 and B is 2 × 3. Which products are defined?", options: ["Only AB, which is 3 × 3", "Only BA, which is 2 × 2", "Both AB (3 × 3) and BA (2 × 2)", "Neither, because A and B have different shapes"], answer: 2, difficulty: "medium", explanation: "AB is (3 × 2)(2 × 3), which is defined and 3 × 3. BA is (2 × 3)(3 × 2), which is defined and 2 × 2. They have different sizes, so they cannot be equal." },
      { question: "Let A = [[1, 1], [1, 1]] and B = [[1, −1], [−1, 1]]. What is AB?", options: ["The matrix [[1, −1], [−1, 1]], the same as B", "The matrix [[2, −2], [2, −2]], from adding rows", "The zero matrix, although neither factor is zero", "The identity matrix, since B undoes A"], answer: 2, difficulty: "hard", explanation: "Each entry of AB is 1·1 + 1·(−1) = 0 or 1·(−1) + 1·1 = 0, so AB = 0. This shows a product can vanish with nonzero factors, so you cannot cancel." },
      { question: "A is 2 × 3 and B is 3 × 4. Which expression equals (AB)ᵀ?", options: ["AᵀBᵀ", "BᵀAᵀ", "AB", "BA"], answer: 1, difficulty: "hard", explanation: "The transpose of a product reverses the order, so (AB)ᵀ = BᵀAᵀ, which is (4 × 3)(3 × 2) = 4 × 2. The product AᵀBᵀ would be (3 × 2)(4 × 3), which is not even defined." }
    ]
  },
  {
    id: "inverses", rank: 8, title: "Inverses & Invertibility", minutes: 18,
    description: "Decide when a square matrix has an inverse and compute it by Gauss–Jordan elimination or the 2 × 2 formula.",
    objective: "Define the inverse, test invertibility with pivots, compute inverses by Gauss–Jordan elimination and the 2 × 2 formula, and apply the product rule for inverses.",
    body: [
      "A square matrix A is invertible if there is a matrix A⁻¹ with AA⁻¹ = A⁻¹A = I. If an inverse exists it is unique. When A is invertible, Ax = b has exactly one solution for every b, namely x = A⁻¹b. In numerical work one almost never forms A⁻¹ just to solve a system, because elimination is faster and more accurate, but the inverse is an essential concept.",
      "Several conditions on an n × n matrix A are equivalent. A is invertible exactly when it has n pivots, when its RREF is I, when Ax = 0 has only the zero solution, when its columns are independent, and when Ax = b is solvable for every b. A matrix that fails these tests is called singular. A square matrix with a zero row after elimination, or with one column equal to a combination of the others, is singular.",
      "To compute an inverse, row reduce the augmented matrix [A | I]. If A reduces to I, the right-hand half has become A⁻¹. If a zero row appears on the left, A is singular and there is no inverse. For a 2 × 2 matrix there is a shortcut: with det = ad − bc ≠ 0, the inverse of [[a, b], [c, d]] is (1/det)[[d, −b], [−c, a]]. The quantity ad − bc is the determinant, which a later lesson explains fully.",
      "Useful rules: (A⁻¹)⁻¹ = A, (Aᵀ)⁻¹ = (A⁻¹)ᵀ, and (AB)⁻¹ = B⁻¹A⁻¹, again with the order reversed (undo the last step first, like taking off shoes before socks). A product of square matrices is invertible exactly when every factor is.",
      "Be careful: only square matrices can have a two-sided inverse, and (A + B)⁻¹ is not A⁻¹ + B⁻¹. In applications such as covariance matrices in quantitative finance, a matrix may be invertible on paper but so close to singular that the computed inverse is dominated by rounding error; this is one reason practitioners avoid inverting blindly."
    ],
    formulas: [
      { label: "Definition", text: "AA⁻¹ = A⁻¹A = I (A must be square)" },
      { label: "2 × 2 inverse", text: "[[a, b], [c, d]]⁻¹ = (1/(ad − bc)) · [[d, −b], [−c, a]], valid when ad − bc ≠ 0" },
      { label: "Inverse of a product", text: "(AB)⁻¹ = B⁻¹A⁻¹" },
      { label: "Gauss–Jordan", text: "Row reduce [A | I] to [I | A⁻¹]; a zero row on the left means A is singular" },
      { label: "Solving", text: "If A is invertible, Ax = b has the unique solution x = A⁻¹b" }
    ],
    examples: [
      { title: "Inverse by Gauss–Jordan", problem: "Find the inverse of A = [[1, 2], [3, 7]].", steps: [
        "Write [A | I] = [[1, 2 | 1, 0], [3, 7 | 0, 1]].",
        "R₂ → R₂ − 3R₁ gives [[1, 2 | 1, 0], [0, 1 | −3, 1]].",
        "R₁ → R₁ − 2R₂ gives [[1, 0 | 7, −2], [0, 1 | −3, 1]]. So A⁻¹ = [[7, −2], [−3, 1]].",
        "Check with the 2 × 2 formula: ad − bc = 7 − 6 = 1, so the inverse is [[7, −2], [−3, 1]]. Also AA⁻¹ = [[7 − 6, −2 + 2], [21 − 21, −6 + 7]] = I."
      ] },
      { title: "Recognising a singular matrix", problem: "Is A = [[1, 2], [2, 4]] invertible?", steps: [
        "The determinant is ad − bc = 1·4 − 2·2 = 0, so the 2 × 2 formula breaks down.",
        "Row reduce: R₂ → R₂ − 2R₁ gives [[1, 2], [0, 0]]. There is only one pivot, not two.",
        "Equivalently, column 2 is twice column 1 and A(2, −1) = 0 with a nonzero input. So A is singular and has no inverse."
      ] },
      { title: "Solving with the inverse", problem: "Using A = [[1, 2], [3, 7]] from above, solve Ax = (1, 2).", steps: [
        "Since A⁻¹ = [[7, −2], [−3, 1]], we have x = A⁻¹b = (7·1 − 2·2, −3·1 + 1·2).",
        "So x = (3, −1).",
        "Check: A x = (1·3 + 2·(−1), 3·3 + 7·(−1)) = (1, 2), as required."
      ] }
    ],
    quiz: [
      { question: "A square matrix A is invertible if…", options: ["all of its entries are nonzero", "there is a matrix B with AB = BA = I", "it has more rows than columns", "its determinant is 0"], answer: 1, difficulty: "easy", explanation: "That is the definition of the inverse. A matrix can have zero entries and still be invertible (the identity does), and a zero determinant signals the opposite." },
      { question: "What is the inverse of [[2, 0], [0, 5]]?", options: ["[[−2, 0], [0, −5]]", "[[5, 0], [0, 2]]", "[[1/2, 0], [0, 1/5]]", "[[2, 0], [0, 5]]"], answer: 2, difficulty: "easy", explanation: "For a diagonal matrix you invert each diagonal entry. Multiplying [[2, 0], [0, 5]] by [[1/2, 0], [0, 1/5]] gives the identity." },
      { question: "Which of these matrices is singular?", options: ["[[1, 2], [3, 4]]", "[[0, 1], [1, 0]]", "[[3, 1], [6, 2]]", "[[2, 0], [0, 3]]"], answer: 2, difficulty: "medium", explanation: "For [[3, 1], [6, 2]] the determinant is 3·2 − 1·6 = 0, and its second row is twice its first. The others have determinants −2, −1 and 6." },
      { question: "What is the inverse of [[4, 3], [1, 1]]?", options: ["[[1, −3], [−1, 4]]", "[[1, 3], [1, 4]]", "[[4, −3], [−1, 1]]", "[[−1, 3], [1, −4]]"], answer: 0, difficulty: "medium", explanation: "The determinant is 4 − 3 = 1, so the inverse is [[d, −b], [−c, a]] = [[1, −3], [−1, 4]]. Multiplying back gives the identity." },
      { question: "If A and B are invertible n × n matrices, (AB)⁻¹ equals…", options: ["A⁻¹B⁻¹", "A⁻¹ + B⁻¹", "A⁻¹B", "B⁻¹A⁻¹"], answer: 3, difficulty: "hard", explanation: "Check: (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AA⁻¹ = I. The inverses must be applied in reverse order." },
      { question: "A is a 3 × 3 matrix and Ax = 0 has a nonzero solution. What follows?", options: ["A is invertible", "A is not invertible", "Ax = b has a unique solution for every b", "A has three pivots"], answer: 1, difficulty: "hard", explanation: "If A were invertible, Ax = 0 would force x = A⁻¹0 = 0. A nonzero solution means a column is a combination of the others, so A has fewer than three pivots and is singular." }
    ]
  },
  {
    id: "lu-elementary", rank: 8, title: "Elementary Matrices & LU Factorization", minutes: 18,
    description: "Record elimination as matrix multiplication and use the LU factorization to solve systems efficiently.",
    objective: "Express row operations as elementary matrices, build A = LU from the elimination multipliers, solve Ax = b by forward and back substitution, and recognise when a row swap is needed.",
    body: [
      "Every row operation is multiplication on the left by an elementary matrix: apply the operation to the identity matrix and the result E does the same thing to any matrix EA. For R₂ → R₂ − 4R₁ the elementary matrix is I with −4 in position (2, 1). Elementary matrices are invertible, and the inverse simply undoes the operation: the inverse of that matrix has +4 in position (2, 1).",
      "Forward elimination without row swaps turns A into an upper triangular matrix U with E_k⋯E₂E₁A = U. Solving for A gives A = E₁⁻¹E₂⁻¹⋯E_k⁻¹U = LU. The matrix L is lower triangular with ones on its diagonal, and its entry ℓᵢⱼ below the diagonal is exactly the multiplier used to clear position (i, j). The multipliers drop into L with no further arithmetic.",
      "The factorization pays off when solving Ax = b: write LUx = b, solve Ly = b by forward substitution, then solve Ux = y by back substitution. Factoring A costs roughly n³/3 multiplications for an n × n matrix, but each additional right-hand side costs only about n². With many right-hand sides (repeated risk scenarios, simulation, time-stepping), factoring once and reusing it is far cheaper than eliminating from scratch.",
      "If a zero appears in a pivot position, rows must be swapped, and the factorization becomes PA = LU for a permutation matrix P. Even when no pivot is zero, software swaps rows to put the largest available entry in the pivot position (partial pivoting) because tiny pivots magnify rounding errors. Pure A = LU is the clean case; PA = LU is the general one.",
      "Keep the conventions straight. L has ones on the diagonal and stores the multiplier ℓ when the operation was Rᵢ → Rᵢ − ℓRⱼ. The order is A = LU, with L on the left. The diagonal of U holds the pivots, and without swaps the product of the pivots is the determinant of A, a fact that a later lesson will justify.",
      "Conditioning is a property of the mathematical problem; stability is a property of the numerical algorithm. In the 2-norm, an invertible matrix has condition number κ₂(A) = σ_max(A)/σ_min(A). A large value means small relative changes in the input can produce much larger relative changes in the solution. A backward-stable algorithm returns the exact solution of a nearby system, but even a tiny residual ‖b − A x̂‖ does not guarantee that x̂ is close to the solution of the intended system when A is ill-conditioned. This distinction explains why partial pivoting matters and why a solver should be selected to match the matrix structure.",
      "For a general dense square system, LU with partial pivoting is the standard direct method; for a symmetric positive-definite system, Cholesky uses the extra structure; for least squares, Householder QR avoids squaring the condition number as the normal equations do; and for rank-deficient or severely ill-conditioned problems, an SVD-based method exposes the small or zero singular directions. To solve Ax = b, factor A and perform triangular solves rather than forming A⁻¹b. The inverse is a mathematical object, but explicitly constructing it is usually unnecessary and can add work and numerical error."
    ],
    formulas: [
      { label: "Elementary matrix", text: "E = the identity with one row operation applied; EA performs that operation on A, and E⁻¹ undoes it" },
      { label: "Elimination as factorization", text: "E_k⋯E₁A = U  ⇒  A = LU" },
      { label: "Multipliers in L", text: "For Rᵢ → Rᵢ − ℓᵢⱼRⱼ, L has 1 on the diagonal and ℓᵢⱼ in position (i, j)" },
      { label: "Solving with LU", text: "Ly = b by forward substitution, then Ux = y by back substitution" },
      { label: "With row swaps", text: "PA = LU for a permutation matrix P" }
    ],
    examples: [
      { title: "A 2 × 2 factorization", problem: "Find the LU factorization of A = [[2, 1], [6, 8]].", steps: [
        "The multiplier is ℓ₂₁ = 6/2 = 3. Apply R₂ → R₂ − 3R₁: the second row becomes (0, 8 − 3) = (0, 5).",
        "So U = [[2, 1], [0, 5]] and L = [[1, 0], [3, 1]].",
        "Check: LU = [[2, 1], [3·2, 3·1 + 5]] = [[2, 1], [6, 8]] = A."
      ] },
      { title: "A 3 × 3 factorization", problem: "Find L and U for A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]].", steps: [
        "Clear column 1: ℓ₂₁ = 4/2 = 2 and ℓ₃₁ = 8/2 = 4. Then R₂ → R₂ − 2R₁ gives (0, 1, 1) and R₃ → R₃ − 4R₁ gives (0, 3, 5).",
        "Clear column 2: ℓ₃₂ = 3/1 = 3. Then R₃ → R₃ − 3R₂ gives (0, 0, 2).",
        "So U = [[2, 1, 1], [0, 1, 1], [0, 0, 2]] and L = [[1, 0, 0], [2, 1, 0], [4, 3, 1]].",
        "Check the last row of LU: 4·(2, 1, 1) + 3·(0, 1, 1) + 1·(0, 0, 2) = (8, 7, 9), which matches A."
      ] },
      { title: "Solving with the factors", problem: "Use A = LU from the first example to solve Ax = (3, 14).", steps: [
        "Forward substitution on Ly = b: y₁ = 3, then 3y₁ + y₂ = 14 gives y₂ = 5.",
        "Back substitution on Ux = y: 5x₂ = 5 gives x₂ = 1, and 2x₁ + x₂ = 3 gives x₁ = 1.",
        "Check: A(1, 1) = (2 + 1, 6 + 8) = (3, 14). The same L and U can now be reused for any other right-hand side."
      ] },
      { title: "Conditioning versus residual size", problem: "Let A = diag(1, 10⁻⁸), b = (1, 10⁻⁸) and x = (1, 1), so Ax = b. A perturbed right-hand side is b̃ = (1, 2 × 10⁻⁸), and a solver returns x̃ = (1, 2). Explain why the zero residual for the perturbed system does not show that the computed answer is accurate for the original system.", steps: [
        "The singular values of A are 1 and 10⁻⁸, so κ₂(A) = 10⁸. The system is highly sensitive in the second coordinate.",
        "The perturbation is δb = (0, 10⁻⁸), with relative size ‖δb‖₂/‖b‖₂ = 10⁻⁸/√(1 + 10⁻¹⁶), approximately 10⁻⁸.",
        "For the perturbed system, A x̃ = (1, 2 × 10⁻⁸) = b̃, so its residual is exactly zero. But relative to the original solution, ‖x̃ − x‖₂/‖x‖₂ = 1/√2, which is large.",
        "The example demonstrates sensitivity of the problem, not a failure of the solver: a small residual certifies that x̃ solves the supplied perturbed system, not that the input data were exact. A large condition number explains how a tiny input perturbation can cause a large solution change."
      ] },
    ],
    quiz: [
      { question: "In the factorization A = LU, the matrix L is…", options: ["upper triangular with the pivots on the diagonal", "lower triangular with ones on the diagonal", "diagonal, holding the elimination multipliers", "symmetric, with the pivots on its diagonal"], answer: 1, difficulty: "easy", explanation: "L records the elimination multipliers below the diagonal and has ones on the diagonal. U is the upper triangular matrix with the pivots." },
      { question: "What does multiplying a matrix on the left by an elementary matrix do?", options: ["Performs a column operation on it", "Transposes it", "Performs one row operation on it", "Inverts it"], answer: 2, difficulty: "easy", explanation: "An elementary matrix is the identity with one row operation applied. Left multiplication applies that same row operation to any matrix." },
      { question: "If elimination uses R₂ → R₂ − 4R₁, what appears in L?", options: ["ℓ₁₂ = 4", "ℓ₂₁ = −4", "ℓ₁₂ = −4", "ℓ₂₁ = 4"], answer: 3, difficulty: "medium", explanation: "The elimination matrix has −4 in position (2, 1), but L is built from the inverses, so it stores +4 in position (2, 1)." },
      { question: "What is U for A = [[1, 2], [3, 4]]?", options: ["[[1, 2], [0, 10]]", "[[1, 2], [0, 2]]", "[[1, 0], [3, −2]]", "[[1, 2], [0, −2]]"], answer: 3, difficulty: "medium", explanation: "The multiplier is 3. R₂ → R₂ − 3R₁ gives (0, 4 − 6) = (0, −2), so U = [[1, 2], [0, −2]] and L = [[1, 0], [3, 1]]." },
      { question: "You must solve Ax = b for many different b with the same large n × n matrix A. Why is LU efficient?", options: ["Each b needs a full elimination of order n³ every time", "One factorization of order n³ is reused, then each b costs about n² work", "No factorization is needed, and each b costs only order n", "The factors cannot be reused once b changes"], answer: 1, difficulty: "hard", explanation: "The expensive elimination depends only on A. After L and U are stored, each new right-hand side needs only a forward and a back substitution, each of order n²." },
      { question: "What prevents A = [[0, 1], [1, 0]] from being factored as LU without a row swap?", options: ["Its first pivot is 0, so elimination cannot begin without a row swap", "It is singular, so no LU factorization of any kind exists", "Its determinant is negative, which rules out an LU factorization", "Its second row is a multiple of its first, so the pivot vanishes"], answer: 0, difficulty: "hard", explanation: "A is invertible, but its (1, 1) entry is 0, so no multiple of row 1 can clear the entry below it. Swapping the rows (PA = LU with P = A) fixes this." }
    ]
  }
];
