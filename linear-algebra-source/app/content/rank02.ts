import type { Lesson } from "./types";

/**
 * Sequence 02 · Theoretician — symmetric matrices, the spectral theorem and positive definiteness.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank02: Lesson[] = [
  {
    id: "spectral-theorem", rank: 2, title: "Symmetric Matrices & the Spectral Theorem", minutes: 18,
    description: "See why symmetric matrices always diagonalise with real eigenvalues and orthogonal eigenvectors.",
    objective: "State the spectral theorem, write S = QΛQᵀ, use the decomposition S = Σ λᵢqᵢqᵢᵀ, and recognise which matrices can be orthogonally diagonalised.",
    body: [
      "A matrix is symmetric when S = Sᵀ. Symmetric matrices are the best-behaved square matrices. Their eigenvalues are always real, and eigenvectors belonging to different eigenvalues are always orthogonal. To see the second fact, take Sv = λv and Sw = μw with λ ≠ μ. Then λ(v · w) = (Sv) · w = v · (Sw) = μ(v · w), which forces v · w = 0.",
      "The spectral theorem says that every real symmetric matrix can be diagonalised by an orthogonal matrix: S = QΛQᵀ, where the columns of Q are orthonormal eigenvectors and Λ is the diagonal matrix of eigenvalues. Because Q⁻¹ = Qᵀ, no inverse needs to be computed. In the language of the previous sequence, symmetric matrices are never defective and the eigenvector basis can be chosen perpendicular.",
      "Writing the product out column by column gives the spectral decomposition S = λ₁q₁q₁ᵀ + λ₂q₂q₂ᵀ + … + λₙqₙqₙᵀ. Each qᵢqᵢᵀ is a rank-one projection matrix onto the direction qᵢ, so S is a weighted sum of projections, with the eigenvalues as weights. This makes powers and inverses easy: Sᵏ = Σ λᵢᵏ qᵢqᵢᵀ, and S⁻¹ = Σ (1/λᵢ) qᵢqᵢᵀ when no eigenvalue is zero.",
      "The converse also holds: a real matrix can be orthogonally diagonalised only if it is symmetric. A non-symmetric matrix such as [[1, 1], [0, 1]] cannot, and in fact it cannot even be diagonalised. Whenever a problem produces a symmetric matrix (covariance matrices, AᵀA, second-derivative matrices), the spectral theorem tells you that a perpendicular system of axes exists.",
      "Common errors: assuming a symmetric matrix has distinct eigenvalues (repeated eigenvalues are fine, and you can still choose orthonormal eigenvectors inside each eigenspace), forgetting to normalise the eigenvectors before putting them in Q, and expecting the theorem to hold for matrices that are merely close to symmetric."
    ],
    formulas: [
      { label: "Symmetric", text: "S = Sᵀ: real eigenvalues, and eigenvectors for different eigenvalues are orthogonal" },
      { label: "Spectral theorem", text: "S = QΛQᵀ with QᵀQ = I and Λ = diag(λ₁, …, λₙ)" },
      { label: "Spectral decomposition", text: "S = λ₁q₁q₁ᵀ + λ₂q₂q₂ᵀ + … + λₙqₙqₙᵀ (a sum of rank-one projections)" },
      { label: "Powers and inverse", text: "Sᵏ = Σ λᵢᵏ qᵢqᵢᵀ;   S⁻¹ = Σ (1/λᵢ) qᵢqᵢᵀ if all λᵢ ≠ 0" },
      { label: "Converse", text: "A real matrix is orthogonally diagonalizable ⇔ it is symmetric" }
    ],
    examples: [
      { title: "Orthogonal diagonalisation", problem: "Write S = [[2, 1], [1, 2]] as QΛQᵀ and as a sum of projections.", steps: [
        "tr S = 4 and det S = 3, so λ² − 4λ + 3 = 0 and λ = 3 or 1.",
        "For λ = 3 the eigenvector is (1, 1), and for λ = 1 it is (1, −1). They are orthogonal, and normalised they are q₁ = (1, 1)/√2 and q₂ = (1, −1)/√2.",
        "So S = QΛQᵀ with Q = (1/√2)[[1, 1], [1, −1]] and Λ = diag(3, 1).",
        "As projections: S = 3·(1/2)[[1, 1], [1, 1]] + 1·(1/2)[[1, −1], [−1, 1]] = [[2, 1], [1, 2]]."
      ] },
      { title: "Checking orthogonality", problem: "Show that the eigenvectors of S = [[3, 4], [4, 9]] are orthogonal.", steps: [
        "tr S = 12 and det S = 27 − 16 = 11, so λ² − 12λ + 11 = 0 and λ = 11 or 1.",
        "For λ = 11: S(1, 2) = (3 + 8, 4 + 18) = (11, 22) = 11(1, 2). For λ = 1: S(2, −1) = (6 − 4, 8 − 9) = (2, −1).",
        "The dot product (1, 2) · (2, −1) = 2 − 2 = 0, so the eigenvectors are orthogonal, exactly as the theorem promises."
      ] },
      { title: "Powers and inverse from the decomposition", problem: "Use S = 3q₁q₁ᵀ + 1·q₂q₂ᵀ from the first example to compute S² and S⁻¹.", steps: [
        "S² = 3²q₁q₁ᵀ + 1²q₂q₂ᵀ = 9·(1/2)[[1, 1], [1, 1]] + (1/2)[[1, −1], [−1, 1]] = [[5, 4], [4, 5]].",
        "Direct multiplication gives S² = [[4 + 1, 2 + 2], [2 + 2, 1 + 4]] = [[5, 4], [4, 5]], which agrees.",
        "S⁻¹ = (1/3)q₁q₁ᵀ + q₂q₂ᵀ = [[1/6 + 1/2, 1/6 − 1/2], [1/6 − 1/2, 1/6 + 1/2]] = [[2/3, −1/3], [−1/3, 2/3]]."
      ] },
      { title: "A zero leading minor does not imply semidefiniteness", problem: "Classify S = [[0, 1], [1, 0]] using its quadratic form and eigenvalues.", steps: [
        "The first leading principal minor is 0, so Sylvester’s strict positive-definite test is inconclusive; this is not a semidefinite certificate.",
        "For x = (1, 1), q(x) = xᵀSx = 2. For x = (1, −1), q(x) = −2. The form takes both signs, so S is indefinite.",
        "The characteristic polynomial is λ² − 1, giving eigenvalues 1 and −1, which independently confirms indefiniteness."
      ] }
    ],
    quiz: [
      { question: "The eigenvalues of a real symmetric matrix are…", options: ["always real", "always positive", "always integers", "always distinct"], answer: 0, difficulty: "easy", explanation: "Real eigenvalues are part of the spectral theorem. They can be negative, zero or repeated." },
      { question: "The spectral theorem says a real symmetric matrix S can be written as…", options: ["QΛQᵀ with Q orthogonal and Λ diagonal", "LU with L lower and U upper triangular", "QR with R upper triangular", "PDP⁻¹ with P any invertible matrix"], answer: 0, difficulty: "easy", explanation: "S = QΛQᵀ: orthonormal eigenvectors in Q and eigenvalues in Λ. Because Q⁻¹ = Qᵀ, it is a special case of PDP⁻¹." },
      { question: "Eigenvectors of a symmetric matrix belonging to different eigenvalues are…", options: ["parallel", "orthogonal", "equal", "linearly dependent"], answer: 1, difficulty: "medium", explanation: "From λ(v · w) = μ(v · w) with λ ≠ μ we get v · w = 0." },
      { question: "What are the eigenvalues of S = [[2, 1], [1, 2]]?", options: ["2 and 1", "3 and 1", "4 and 0", "3 and 2"], answer: 1, difficulty: "medium", explanation: "The trace is 4 and the determinant is 3, so λ² − 4λ + 3 = 0, giving λ = 3 and λ = 1." },
      { question: "In S = Σ λᵢqᵢqᵢᵀ, each matrix qᵢqᵢᵀ is…", options: ["a rank-one projection onto the direction qᵢ", "the identity matrix on the whole space", "the zero matrix, because qᵢ has length one", "a copy of S acting only along the direction qᵢ"], answer: 0, difficulty: "hard", explanation: "For a unit vector qᵢ, the matrix qᵢqᵢᵀ projects onto the line through qᵢ and has rank 1." },
      { question: "Which of these matrices cannot be orthogonally diagonalised?", options: ["[[2, 1], [1, 2]]", "[[1, 0], [0, 5]]", "[[1, 1], [0, 1]]", "[[0, 1], [1, 0]]"], answer: 2, difficulty: "hard", explanation: "Only symmetric matrices can be orthogonally diagonalised, and [[1, 1], [0, 1]] is not symmetric (it is not even diagonalisable)." }
    ]
  },
  {
    id: "quadratic-forms-definiteness", rank: 2, title: "Quadratic Forms & Positive Definiteness", minutes: 18,
    description: "Classify symmetric matrices as positive definite, semidefinite or indefinite with several equivalent tests.",
    objective: "Write a quadratic form xᵀSx, and decide positive definiteness using eigenvalues, pivots, leading minors and the S = AᵀA characterisation.",
    body: [
      "A quadratic form is a function q(x) = xᵀSx with S symmetric. For a 2 × 2 matrix [[a, b], [b, c]] it is ax² + 2bxy + cy². Every quadratic polynomial without linear terms can be written this way, and this is how second-order behaviour (energy, variance, curvature) is packaged as a matrix.",
      "A symmetric matrix S is positive definite if xᵀSx > 0 for every nonzero x. It is positive semidefinite if xᵀSx ≥ 0 for all x, negative definite or semidefinite with the inequalities reversed, and indefinite if xᵀSx takes both positive and negative values. These words describe the whole matrix, not its individual entries: a matrix with all positive entries can still be indefinite.",
      "Because S = QΛQᵀ, the form splits as xᵀSx = λ₁(q₁ · x)² + … + λₙ(qₙ · x)². So S is positive definite exactly when all its eigenvalues are positive, and positive semidefinite exactly when all are nonnegative. Equivalent tests for positive definiteness: all pivots in elimination are positive; all leading principal minors (the determinants of the top-left 1 × 1, 2 × 2, … blocks) are positive; or S = AᵀA for some matrix A with independent columns. For a 2 × 2 matrix the test is a > 0 and ac − b² > 0.",
      "The geometry matches. When S is positive definite, the level set xᵀSx = 1 is an ellipse (an ellipsoid in higher dimensions) with axes along the eigenvectors and half-lengths 1/√λᵢ. If S is indefinite the level set is a hyperbola, and with a zero eigenvalue the ellipse stretches out to infinity along that direction. In optimisation, a positive definite Hessian at a critical point means a local minimum.",
      "Pitfalls: checking only the diagonal entries is not enough, and checking only the leading principal minors is not a valid semidefinite test (all principal minors are needed). A zero leading principal minor makes Sylvester’s positive-definite test inconclusive; it does not establish semidefiniteness. For example, S = [[0, 1], [1, 0]] has first leading principal minor 0 but eigenvalues 1 and −1, so it is indefinite. Always test the quadratic form or inspect all eigenvalues when a strict positive-definite test has a zero result."
    ],
    formulas: [
      { label: "Quadratic form", text: "q(x) = xᵀSx;   for 2 × 2: ax² + 2bxy + cy²" },
      { label: "Definition", text: "positive definite: xᵀSx > 0 for all x ≠ 0;   semidefinite: xᵀSx ≥ 0 for all x" },
      { label: "Eigenvalue form", text: "xᵀSx = λ₁(q₁ · x)² + … + λₙ(qₙ · x)²;   positive definite ⇔ all λᵢ > 0" },
      { label: "Other tests", text: "all pivots > 0;   all leading principal minors > 0;   S = AᵀA with independent columns" },
      { label: "2 × 2 test", text: "[[a, b], [b, c]] is positive definite ⇔ a > 0 and ac − b² > 0" }
    ],
    examples: [
      { title: "A positive definite matrix", problem: "Show that S = [[2, 1], [1, 2]] is positive definite and write xᵀSx.", steps: [
        "xᵀSx = 2x² + 2xy + 2y².",
        "The leading minors are 2 > 0 and 2·2 − 1² = 3 > 0, so S is positive definite. The eigenvalues 3 and 1 are also positive.",
        "Completing the square: 2x² + 2xy + 2y² = 2(x + y/2)² + (3/2)y², which is zero only when x = y = 0."
      ] },
      { title: "An indefinite matrix", problem: "Classify S = [[1, 2], [2, 1]].", steps: [
        "The first minor is 1 > 0, but the determinant is 1 − 4 = −3 < 0, so S is not positive definite.",
        "The eigenvalues are 3 and −1, one of each sign, so S is indefinite.",
        "Check with vectors: xᵀSx = x² + 4xy + y² gives 6 at (1, 1) but −2 at (1, −1)."
      ] },
      { title: "A parameter in the matrix", problem: "For which k is S = [[1, k], [k, 4]] positive definite?", steps: [
        "The first entry 1 is positive. The determinant is 4 − k², which must be positive, so −2 < k < 2.",
        "At k = 2 the determinant is 0 and S = [[1, 2], [2, 4]] is only semidefinite: S(2, −1) = (0, 0), so xᵀSx = 0 for x = (2, −1).",
        "So S is positive definite exactly for |k| < 2."
      ] }
    ],
    quiz: [
      { question: "A symmetric matrix S is positive definite if…", options: ["all entries of S are positive", "det S > 0", "xᵀSx > 0 for every nonzero x", "S has no zero entries"], answer: 2, difficulty: "easy", explanation: "That is the definition. A positive determinant alone is not enough (two negative eigenvalues also give a positive determinant), and positive entries do not guarantee it." },
      { question: "A symmetric positive definite matrix has eigenvalues that are…", options: ["all nonnegative with at least one zero", "of mixed signs", "all equal", "all positive"], answer: 3, difficulty: "easy", explanation: "xᵀSx = Σ λᵢ(qᵢ · x)², which is positive for all x ≠ 0 exactly when every λᵢ > 0." },
      { question: "How is S = [[2, 1], [1, 2]] classified?", options: ["Indefinite", "Negative definite", "Positive definite", "Positive semidefinite but not definite"], answer: 2, difficulty: "medium", explanation: "The leading minors 2 and 3 are positive, and the eigenvalues 3 and 1 are positive." },
      { question: "How is S = [[1, 2], [2, 1]] classified?", options: ["Positive definite", "Indefinite", "Negative definite", "Positive semidefinite"], answer: 1, difficulty: "medium", explanation: "The eigenvalues are 3 and −1, so xᵀSx takes both signs." },
      { question: "For which k is [[1, k], [k, 4]] positive definite?", options: ["k > 0", "|k| ≤ 2", "k < 4", "|k| < 2"], answer: 3, difficulty: "hard", explanation: "We need 1 > 0 and 4 − k² > 0, so |k| < 2. At |k| = 2 the matrix is only semidefinite." },
      { question: "Which matrices are guaranteed to be positive definite?", options: ["AᵀA where A has independent columns", "AᵀA for any matrix A", "A + Aᵀ for any matrix A", "Any symmetric matrix with positive diagonal"], answer: 0, difficulty: "hard", explanation: "xᵀAᵀAx = ‖Ax‖², which is positive for x ≠ 0 exactly when Ax ≠ 0 for all nonzero x, that is, when the columns of A are independent. For dependent columns it is only semidefinite." }
    ]
  },
  {
    id: "covariance-cholesky", rank: 2, title: "Covariance Matrices, Cholesky & the Rayleigh Quotient", minutes: 18,
    description: "Connect positive semidefinite matrices to variance, factor them with Cholesky, and see eigenvalues as extremes of a ratio.",
    objective: "Recognise covariance and Gram matrices as positive semidefinite, compute a Cholesky factorisation, use it to simulate correlated variables, and apply the Rayleigh quotient.",
    body: [
      "For any matrix A, the Gram matrix AᵀA is symmetric and positive semidefinite, because xᵀAᵀAx = ‖Ax‖² ≥ 0. It is positive definite exactly when the columns of A are independent. This explains why covariance matrices behave so well: if X is an n × p matrix of centred observations (each column has mean zero), the sample covariance matrix is Σ = XᵀX/(n − 1). Its diagonal holds the variances and its off-diagonal entries the covariances.",
      "Covariance matrices measure risk. For a portfolio with weight vector w, the variance of the portfolio return is wᵀΣw, a quadratic form, and the volatility is its square root. Positive semidefiniteness is exactly the statement that no portfolio has negative variance. If Σ is only semidefinite, some combination of assets has zero variance, which usually signals redundant assets or fewer observations than assets.",
      "A positive definite matrix has a Cholesky factorisation Σ = LLᵀ with L lower triangular and positive diagonal. It is the symmetric version of LU: it needs no pivoting, costs about half as much as LU, and the entries come from l₁₁ = √s₁₁, then each lᵢⱼ is found from the entries already computed. Solving Σx = b takes one forward and one back substitution with L and Lᵀ.",
      "Cholesky is also the standard way to simulate correlated random variables. If z is a vector of independent standard normals, so Cov(z) = I, then x = Lz has covariance L I Lᵀ = LLᵀ = Σ. This is how correlated asset returns are generated in Monte Carlo simulation.",
      "Finally, the Rayleigh quotient R(x) = xᵀSx / xᵀx of a symmetric matrix always lies between its smallest and largest eigenvalues, λ_min ≤ R(x) ≤ λ_max, with equality at the corresponding eigenvectors. It says that the direction of greatest variance of a covariance matrix is the top eigenvector, the idea behind principal component analysis."
    ],
    formulas: [
      { label: "Gram matrix", text: "AᵀA is symmetric positive semidefinite; xᵀAᵀAx = ‖Ax‖²" },
      { label: "Sample covariance", text: "Σ = XᵀX/(n − 1) for centred data X;  portfolio variance = wᵀΣw" },
      { label: "Cholesky", text: "Σ = LLᵀ with L lower triangular, positive diagonal (needs Σ positive definite)" },
      { label: "Simulation", text: "If Cov(z) = I and x = Lz, then Cov(x) = LLᵀ = Σ" },
      { label: "Rayleigh quotient", text: "R(x) = xᵀSx/xᵀx;   λ_min ≤ R(x) ≤ λ_max, attained at eigenvectors" }
    ],
    examples: [
      { title: "A Cholesky factorisation and correlated variables", problem: "Factor Σ = [[4, 2], [2, 5]] and use L to build two variables with variances 4 and 5 and covariance 2.", steps: [
        "l₁₁ = √4 = 2. Then l₂₁ = 2/2 = 1. Then l₂₂ = √(5 − 1²) = 2, so L = [[2, 0], [1, 2]].",
        "Check: LLᵀ = [[4, 2], [2, 1 + 4]] = [[4, 2], [2, 5]].",
        "Take independent standard normals z₁, z₂ and set x = Lz = (2z₁, z₁ + 2z₂). Then Var(x₁) = 4, Var(x₂) = 1 + 4 = 5, and Cov(x₁, x₂) = 2·1 = 2, as required."
      ] },
      { title: "Portfolio variance", problem: "Two assets have volatilities 20% and 30% and covariance 0.01, so Σ = [[0.04, 0.01], [0.01, 0.09]]. Find the volatility of the portfolio w = (0.6, 0.4).", steps: [
        "wᵀΣw = 0.6²·0.04 + 2·0.6·0.4·0.01 + 0.4²·0.09.",
        "= 0.0144 + 0.0048 + 0.0144 = 0.0336.",
        "The volatility is √0.0336 ≈ 0.1833, or about 18.3%, lower than the weighted average of the two volatilities (24%) because the assets are not perfectly correlated."
      ] },
      { title: "The Rayleigh quotient", problem: "For S = [[2, 1], [1, 2]], compute R(x) at x = (1, 0), (1, 1) and (1, −1).", steps: [
        "At (1, 0): xᵀSx = 2 and xᵀx = 1, so R = 2.",
        "At (1, 1): xᵀSx = 2 + 2 + 2 = 6 and xᵀx = 2, so R = 3, the largest eigenvalue.",
        "At (1, −1): xᵀSx = 2 − 2 + 2 = 2 and xᵀx = 2, so R = 1, the smallest eigenvalue. The value at (1, 0) lies between them, as it must."
      ] },
      { title: "A singular covariance and a zero Cholesky pivot", problem: "Try to factor Σ = [[1, 1], [1, 1]] as LLᵀ and explain why it is not positive definite.", steps: [
        "The first pivot gives l₁₁ = 1 and l₂₁ = 1. The second diagonal term is l₂₂ = √(1 − l₂₁²) = 0.",
        "The semidefinite factor L = [[1, 0], [1, 0]] satisfies LLᵀ = Σ, but its diagonal is not strictly positive. Thus it is not a positive-definite Cholesky factor.",
        "The eigenvalues of Σ are 2 and 0, so Σ is positive semidefinite but singular. A zero-variance portfolio exists, and Σ cannot be inverted for the usual unconstrained minimum-variance formula.",
        "For singular covariance data, use an eigenvalue/SVD-based method or a justified regularisation; do not silently treat the zero pivot as positive."
      ] }
    ],
    quiz: [
      { question: "For any matrix A, the matrix AᵀA is…", options: ["always positive definite, for every A", "always indefinite, with mixed signs", "always equal to the identity matrix", "symmetric and positive semidefinite"], answer: 3, difficulty: "easy", explanation: "AᵀA is symmetric, and xᵀAᵀAx = ‖Ax‖² ≥ 0. It is positive definite only if A has independent columns." },
      { question: "The Cholesky factorisation writes a positive definite matrix as…", options: ["QR with Q orthogonal and R upper triangular", "PDP⁻¹ with P an arbitrary invertible matrix", "LLᵀ with L lower triangular and positive diagonal", "UΣVᵀ with U and V orthogonal"], answer: 2, difficulty: "easy", explanation: "Σ = LLᵀ with a lower triangular L with positive diagonal. It is the symmetric analogue of LU." },
      { question: "What is the Cholesky factor L of [[4, 2], [2, 5]]?", options: ["[[2, 0], [2, 1]]", "[[4, 0], [2, 5]]", "[[2, 0], [1, 2]]", "[[2, 1], [0, 2]]"], answer: 2, difficulty: "medium", explanation: "l₁₁ = 2, l₂₁ = 2/2 = 1, l₂₂ = √(5 − 1) = 2. Then LLᵀ = [[4, 2], [2, 5]]." },
      { question: "A portfolio with weights w has return covariance Σ. Its variance is…", options: ["Σw", "wᵀw", "det Σ", "wᵀΣw"], answer: 3, difficulty: "medium", explanation: "The variance of the weighted sum wᵀr of random returns r is wᵀΣw, a quadratic form." },
      { question: "The maximum of the Rayleigh quotient xᵀSx/xᵀx over x ≠ 0 equals…", options: ["the trace of S", "the largest eigenvalue of S", "the determinant of S", "the largest entry of S"], answer: 1, difficulty: "hard", explanation: "R(x) = Σ λᵢcᵢ²/Σ cᵢ² is a weighted average of eigenvalues, so it is at most λ_max, and equality holds at the top eigenvector." },
      { question: "z has covariance I and Σ = LLᵀ. What is the covariance of x = Lz?", options: ["L", "Σ", "I", "LᵀL"], answer: 1, difficulty: "hard", explanation: "Cov(Lz) = L Cov(z) Lᵀ = L I Lᵀ = LLᵀ = Σ." }
    ]
  }
];
