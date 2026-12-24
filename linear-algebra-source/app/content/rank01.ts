import type { Lesson } from "./types";

/**
 * Sequence 01 · Sage — singular value decomposition and low-rank approximation.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank01: Lesson[] = [
  {
    id: "svd", rank: 1, title: "The Singular Value Decomposition", minutes: 20,
    description: "Factor any matrix as rotation, stretch, rotation and read rank, size and conditioning from the singular values.",
    objective: "State A = UΣVᵀ for any matrix, compute singular values and singular vectors from AᵀA, and use them to read rank, norms and condition number.",
    body: [
      "Every matrix, square or rectangular, has a singular value decomposition A = UΣVᵀ. Here U (m × m) and V (n × n) are orthogonal, and Σ is an m × n matrix that is zero except for nonnegative numbers σ₁ ≥ σ₂ ≥ … ≥ 0 on its diagonal, called the singular values. Geometrically, A first rotates or reflects the input space (Vᵀ), then stretches along the coordinate axes by the singular values (Σ), then rotates or reflects into the output space (U).",
      "The SVD comes from the spectral theorem applied to AᵀA, which is symmetric and positive semidefinite. Its orthonormal eigenvectors v₁, …, vₙ are the right singular vectors, and its eigenvalues are σᵢ², so σᵢ = √λᵢ(AᵀA). For each nonzero σᵢ the left singular vector is uᵢ = Avᵢ/σᵢ, and these are orthonormal automatically. Together Avᵢ = σᵢuᵢ, which says A maps each right singular vector to a stretched left singular vector.",
      "Reading information off the singular values: the rank of A is the number of nonzero singular values. The matrix can be written as a sum of rank-one pieces A = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ + …, ordered from most to least important. The largest singular value σ₁ is the largest amount A can stretch any unit vector, so ‖A‖₂ = σ₁. The Frobenius norm satisfies ‖A‖_F² = σ₁² + σ₂² + …, the sum of all squared entries. For a square matrix, |det A| = σ₁σ₂⋯σₙ.",
      "The ratio κ(A) = σ₁/σₙ of the largest to the smallest singular value (of an invertible matrix) is the condition number. It measures how much relative errors in the data can be amplified when solving Ax = b: a huge κ means the matrix is nearly singular and answers are unreliable. This is why SVD-based methods are the most robust way to solve difficult least-squares problems.",
      "Two things to keep straight. Singular values are never negative. For a real symmetric matrix, the singular values are the absolute values of its real eigenvalues; this is a consequence of orthogonal diagonalisation. Do not reverse that implication: a nonsymmetric matrix can also have singular values equal to the absolute values of its eigenvalues, but symmetry is the condition used for this guarantee here. For example, a 90° rotation has singular values 1 and 1 but complex eigenvalues i and −i. The SVD always exists, even for non-square or singular matrices."
    ],
    formulas: [
      { label: "SVD", text: "A = UΣVᵀ with U, V orthogonal and Σ = diag(σ₁ ≥ σ₂ ≥ … ≥ 0)" },
      { label: "Where it comes from", text: "AᵀAvᵢ = σᵢ²vᵢ;   σᵢ = √λᵢ(AᵀA);   uᵢ = Avᵢ/σᵢ" },
      { label: "Sum of rank-one pieces", text: "A = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ + … + σ_ru_rv_rᵀ,   r = rank A" },
      { label: "Norms", text: "‖A‖₂ = σ₁;   ‖A‖_F² = σ₁² + … + σ_r²;   |det A| = σ₁⋯σₙ (square A)" },
      { label: "Condition number", text: "κ(A) = σ₁/σₙ for an invertible n × n matrix" }
    ],
    examples: [
      { title: "A full SVD by hand", problem: "Find the SVD of A = [[3, 0], [4, 5]].", steps: [
        "AᵀA = [[25, 20], [20, 25]], with eigenvalues 45 and 5 and orthonormal eigenvectors v₁ = (1, 1)/√2 and v₂ = (1, −1)/√2.",
        "The singular values are σ₁ = √45 = 3√5 ≈ 6.708 and σ₂ = √5 ≈ 2.236.",
        "u₁ = Av₁/σ₁ = (3, 9)/(√2 · 3√5) = (1, 3)/√10, and u₂ = Av₂/σ₂ = (3, −1)/(√2 · √5) = (3, −1)/√10. Check u₁ · u₂ = (3 − 3)/10 = 0.",
        "So A = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ with these vectors."
      ] },
      { title: "A rank-one matrix", problem: "Find the SVD of A = [[1, 2], [2, 4]].", steps: [
        "AᵀA = [[5, 10], [10, 20]] has eigenvalues 25 and 0, so σ₁ = 5 and σ₂ = 0, and the rank is 1.",
        "The eigenvector for 25 is v₁ = (1, 2)/√5, and u₁ = Av₁/5 = (5, 10)/(5√5) = (1, 2)/√5.",
        "So A = 5u₁v₁ᵀ = 5 · (1/5)[[1, 2], [2, 4]] = A, a single rank-one piece."
      ] },
      { title: "A rectangular rank-deficient SVD", problem: "Find a full SVD of A = [[1, 0, 0], [0, 2, 0]], including its zero singular direction.", steps: [
        "AᵀA = diag(1, 4, 0), so the singular values in descending order are 2, 1 and 0. The rank is 2, although A has three columns.",
        "Choose V = [[0, 1, 0], [1, 0, 0], [0, 0, 1]], whose columns are right singular vectors for 2, 1 and 0. Then AV has columns (0, 2), (1, 0), (0, 0).",
        "The left singular vectors are u₁ = (0, 1) and u₂ = (1, 0), so U = [[0, 1], [1, 0]]. With Σ = [[2, 0, 0], [0, 1, 0]], we have UΣVᵀ = [[1, 0, 0], [0, 2, 0]] = A.",
        "The third right singular vector (0, 0, 1) is in the null space and maps to zero; the rectangular SVD still exists."
      ] },
      { title: "Reading norms and conditioning", problem: "For A = [[3, 0], [4, 5]] with σ₁ = 3√5 and σ₂ = √5, check the Frobenius norm, the determinant and the condition number.", steps: [
        "‖A‖_F² = 9 + 0 + 16 + 25 = 50, and σ₁² + σ₂² = 45 + 5 = 50.",
        "|det A| = |15 − 0| = 15, and σ₁σ₂ = 3√5 · √5 = 15.",
        "κ(A) = σ₁/σ₂ = 3√5/√5 = 3, which is small, so this matrix is well conditioned."
      ] }
    ],
    quiz: [
      { question: "The SVD writes a matrix A as…", options: ["LU with L lower triangular and U upper triangular", "PDP⁻¹ with P any invertible matrix and D diagonal", "UΣVᵀ with U and V orthogonal and Σ diagonal with nonnegative entries", "QR with Q orthogonal and R upper triangular"], answer: 2, difficulty: "easy", explanation: "The SVD A = UΣVᵀ exists for every matrix, with two orthogonal factors and a diagonal matrix of singular values." },
      { question: "The rank of A equals…", options: ["the number of nonzero singular values", "the number of rows", "the largest singular value", "the sum of the singular values"], answer: 0, difficulty: "easy", explanation: "Each nonzero singular value contributes one independent rank-one piece, so the rank is how many there are." },
      { question: "The singular values of A are the square roots of the eigenvalues of…", options: ["AᵀA", "A itself", "A + Aᵀ", "A⁻¹"], answer: 0, difficulty: "medium", explanation: "σᵢ² are the eigenvalues of the symmetric positive semidefinite matrix AᵀA." },
      { question: "A 2 × 2 matrix has singular values 6 and 2. What is |det A|?", options: ["8", "12", "4", "3"], answer: 1, difficulty: "medium", explanation: "|det A| is the product of the singular values: 6 · 2 = 12." },
      { question: "‖A‖_F² (the sum of squared entries) equals…", options: ["the square of the largest singular value", "the determinant squared", "the sum of the squared singular values", "the trace of A"], answer: 2, difficulty: "hard", explanation: "‖A‖_F² = tr(AᵀA) = Σ λᵢ(AᵀA) = Σ σᵢ²." },
      { question: "A has σ₁ = 10 and σₙ = 0.01. What is its condition number?", options: ["0.001", "10", "100", "1000"], answer: 3, difficulty: "hard", explanation: "κ = σ₁/σₙ = 10/0.01 = 1000, so relative errors can be amplified by up to about a thousand." }
    ]
  },
  {
    id: "low-rank-approximation", rank: 1, title: "Low-Rank Approximation & Compression", minutes: 18,
    description: "Keep the largest singular values to get the best possible simple approximation of a matrix.",
    objective: "Build the truncated SVD A_k, state the Eckart–Young error formulas, measure captured energy and storage, and explain why truncation compresses and denoises data.",
    body: [
      "Because A = Σ σᵢuᵢvᵢᵀ with σ₁ ≥ σ₂ ≥ …, the first few terms carry most of the matrix. The truncated SVD keeps the k largest terms: A_k = σ₁u₁v₁ᵀ + … + σ_ku_kv_kᵀ. This matrix has rank k, and the Eckart–Young theorem says it is the best rank-k approximation of A: no other matrix of rank at most k is closer, in either the spectral norm or the Frobenius norm.",
      "The errors are explicit. In the spectral norm ‖A − A_k‖₂ = σ_{k+1}, the first discarded singular value. In the Frobenius norm ‖A − A_k‖_F² = σ_{k+1}² + σ_{k+2}² + …, the sum of the discarded squares. So the singular values tell you in advance exactly how much accuracy each extra term buys, and a quick decay means a matrix is close to low rank.",
      "A common way to choose k is the fraction of total squared size captured, (σ₁² + … + σ_k²)/(σ₁² + … + σ_r²), sometimes called energy or explained variance. A scree plot of σᵢ against i shows where the values fall off. Choose the smallest k that captures an acceptable fraction.",
      "Truncation compresses. A full m × n matrix needs mn numbers, while A_k can be stored as k left vectors, k right vectors and k singular values, which is k(m + n + 1) numbers. When k is much smaller than m and n this is a large saving, which is the idea behind image compression and fast approximate computation.",
      "It also denoises and finds structure. If a data matrix is a low-rank signal plus noise, the signal tends to live in the large singular values and the noise in the small ones, so dropping small terms removes noise. In quantitative finance the same idea is used to clean covariance matrices and to build factor models; in recommender systems it gives latent-factor models. Remember that truncation is only as good as the decay: a flat spectrum means low-rank approximation will lose a lot."
    ],
    formulas: [
      { label: "Truncated SVD", text: "A_k = σ₁u₁v₁ᵀ + … + σ_ku_kv_kᵀ,   rank A_k = k" },
      { label: "Eckart–Young (spectral)", text: "‖A − A_k‖₂ = σ_{k+1} is the smallest possible error over all matrices of rank ≤ k" },
      { label: "Eckart–Young (Frobenius)", text: "‖A − A_k‖_F² = σ_{k+1}² + σ_{k+2}² + …" },
      { label: "Captured energy", text: "(σ₁² + … + σ_k²)/(σ₁² + … + σ_r²)" },
      { label: "Storage", text: "A_k needs k(m + n + 1) numbers versus mn for the full m × n matrix" }
    ],
    examples: [
      { title: "A rank-one approximation", problem: "Find the best rank-1 approximation of A = [[3, 0], [4, 5]] and its error.", steps: [
        "From the previous lesson σ₁ = 3√5, u₁ = (1, 3)/√10 and v₁ = (1, 1)/√2.",
        "A₁ = σ₁u₁v₁ᵀ = 3√5/(√10 · √2) · [[1, 1], [3, 3]] = (3√5/(2√5))[[1, 1], [3, 3]] = (3/2)[[1, 1], [3, 3]] = [[1.5, 1.5], [4.5, 4.5]].",
        "The error is A − A₁ = [[1.5, −1.5], [−0.5, 0.5]], with squared Frobenius size 2.25 + 2.25 + 0.25 + 0.25 = 5, which equals σ₂² as Eckart–Young predicts."
      ] },
      { title: "Choosing the rank", problem: "A matrix has singular values 10, 4 and 2. How much squared size does rank 1 and rank 2 capture?", steps: [
        "The total is 10² + 4² + 2² = 100 + 16 + 4 = 120.",
        "Rank 1 captures 100/120 ≈ 83.3%.",
        "Rank 2 captures 116/120 ≈ 96.7%. If 95% is enough, rank 2 is the smallest choice."
      ] },
      { title: "Storage savings", problem: "A 100 × 50 matrix is approximated at rank 5. Compare the storage.", steps: [
        "The full matrix needs 100 · 50 = 5000 numbers.",
        "A₅ needs 5 left vectors of length 100, 5 right vectors of length 50 and 5 singular values: 5(100 + 50 + 1) = 755 numbers.",
        "That is about 15% of the original storage."
      ] }
    ],
    quiz: [
      { question: "The best rank-k approximation of A (Eckart–Young) keeps…", options: ["the terms with the k largest singular values", "the first k rows of A, in their given order", "the terms with the k smallest singular values", "the k largest entries of A, with the rest set to zero"], answer: 0, difficulty: "easy", explanation: "A_k = Σ_{i ≤ k} σᵢuᵢvᵢᵀ uses the k largest singular values and their singular vectors." },
      { question: "Which formula gives the truncated SVD A_k?", options: ["σ_ku_kv_kᵀ, the k-th term alone", "UVᵀ, with the singular values removed", "σ₁u₁v₁ᵀ + … + σ_ku_kv_kᵀ", "AᵀA, the Gram matrix of A"], answer: 2, difficulty: "easy", explanation: "A_k is the sum of the first k rank-one terms of the SVD, ordered by decreasing singular value." },
      { question: "A has singular values 10, 4, 2. What fraction of the total squared size does rank 1 capture?", options: ["About 62%", "10%", "About 83%", "50%"], answer: 2, difficulty: "medium", explanation: "100/(100 + 16 + 4) = 100/120 ≈ 83%." },
      { question: "How many numbers are needed to store a rank-5 approximation of a 100 × 50 matrix (5 vectors each side plus 5 singular values)?", options: ["250", "500", "5000", "755"], answer: 3, difficulty: "medium", explanation: "k(m + n + 1) = 5 · 151 = 755, compared with 5000 for the full matrix." },
      { question: "In the spectral norm, ‖A − A_k‖₂ equals…", options: ["σ_k", "σ_{k+1}", "σ₁ + … + σ_k", "σ₁"], answer: 1, difficulty: "hard", explanation: "The spectral-norm error is exactly the first discarded singular value." },
      { question: "A has singular values 5, 3 and 1. What is ‖A − A₁‖_F?", options: ["3", "4", "√34", "√10"], answer: 3, difficulty: "hard", explanation: "The discarded values are 3 and 1, so the error is √(3² + 1²) = √10." }
    ]
  },
  {
    id: "pca-pseudoinverse", rank: 1, title: "PCA & the Pseudoinverse", minutes: 20,
    description: "Use the SVD to find principal components and to solve least squares for any matrix.",
    objective: "Compute principal components and explained variance from the SVD of centred data, and use the pseudoinverse A⁺ = VΣ⁺Uᵀ to find minimum-norm least-squares solutions.",
    body: [
      "Principal component analysis (PCA) finds the directions in which data varies most. Start with a data matrix X (n observations by p variables) whose columns have been centred to mean zero. Its SVD X = UΣVᵀ gives everything: the columns of V are the principal directions, the scores (the data in the new coordinates) are XV = UΣ, and the variance along the j-th direction is σⱼ²/(n − 1). These are exactly the eigenvectors and eigenvalues of the covariance matrix XᵀX/(n − 1), but computing the SVD directly avoids explicitly forming XᵀX and therefore avoids squaring the condition number; it is generally more numerically stable.",
      "The explained variance ratio of component j is σⱼ²/(σ₁² + … + σ_r²). Adding the first few ratios gives the cumulative explained variance, which guides how many components to keep. Keeping k components is exactly the best rank-k approximation of the centred data from the previous lesson. In finance, the first component of a set of correlated returns is often a market factor, and for interest rates the first few components are interpreted as level, slope and curvature of the yield curve.",
      "Practical care is needed. Always centre the data first, and standardise the variables if they are measured in different units, or large-scale variables will dominate. Principal directions are only defined up to sign, and a component is a statistical summary, not automatically a meaningful real-world factor.",
      "The pseudoinverse extends the idea of an inverse to any matrix. If A = UΣVᵀ, then A⁺ = VΣ⁺Uᵀ, where Σ⁺ is formed by inverting each nonzero singular value and transposing the shape. For a full-column-rank matrix, A⁺ = (AᵀA)⁻¹Aᵀ, the least-squares formula. In general A⁺b is the least-squares solution of Ax = b that has the smallest length among all least-squares solutions.",
      "That last property matters when the columns of A are dependent: then there are infinitely many least-squares solutions, and A⁺b picks the shortest one, which lies in the row space. The matrix AA⁺ is the projection onto the column space of A. In practice, near-zero singular values are often set to zero before inverting, which stabilises the solution; this is called truncated SVD regularisation."
    ],
    formulas: [
      { label: "PCA via the SVD", text: "X = UΣVᵀ for centred X: directions = columns of V, scores = XV = UΣ" },
      { label: "Variance and ratio", text: "variance of component j = σⱼ²/(n − 1);   explained ratio = σⱼ²/Σσᵢ²" },
      { label: "Pseudoinverse", text: "A⁺ = VΣ⁺Uᵀ, with Σ⁺ inverting each nonzero σᵢ" },
      { label: "Least squares", text: "x̂ = A⁺b is the least-squares solution of smallest norm;   AA⁺ projects onto C(A)" },
      { label: "Full column rank", text: "A⁺ = (AᵀA)⁻¹Aᵀ" }
    ],
    examples: [
      { title: "PCA on a small data set", problem: "Centred data points: (2, 1), (−2, −1), (1, 2), (−1, −2). Find the principal directions and explained variance.", steps: [
        "XᵀX = [[4 + 4 + 1 + 1, 2 + 2 + 2 + 2], [8, 1 + 1 + 4 + 4]] = [[10, 8], [8, 10]], with eigenvalues 18 and 2.",
        "The directions are v₁ = (1, 1)/√2 and v₂ = (1, −1)/√2, and σ₁² = 18, σ₂² = 2.",
        "The variances are 18/3 = 6 and 2/3 (dividing by n − 1 = 3). The first component explains 18/20 = 90%.",
        "The first point's score on component 1 is (2 + 1)/√2 ≈ 2.12."
      ] },
      { title: "The pseudoinverse and the shortest solution", problem: "Solve Ax = b in the least-squares sense for A = [[1, 2], [2, 4]] and b = (5, 10), and find A⁺.", steps: [
        "A has the single singular triple σ = 5, u = v = (1, 2)/√5, so A⁺ = (1/5)vuᵀ = (1/25)[[1, 2], [2, 4]].",
        "x̂ = A⁺b = (1/25)(5 + 20, 10 + 40) = (1, 2).",
        "Every solution of x₁ + 2x₂ = 5 solves the system, for example (5, 0) with length 5. The pseudoinverse picks (1, 2), the shortest of them, with length √5."
      ] },
      { title: "How many components to keep", problem: "Four components have variances 6, 2, 1 and 1. How many are needed to explain at least 85% of the variance?", steps: [
        "The total variance is 10, so the ratios are 60%, 20%, 10% and 10%.",
        "The cumulative sums are 60%, 80%, 90% and 100%.",
        "Two components give only 80%, so three are needed to reach at least 85%."
      ] }
    ],
    quiz: [
      { question: "In PCA, the first principal component is…", options: ["the first column of the data matrix", "the direction of smallest variance in the data", "the direction of greatest variance in the data", "the mean vector of the data"], answer: 2, difficulty: "easy", explanation: "The first principal direction is the top right singular vector of the centred data, the direction along which the data varies most." },
      { question: "Before computing PCA with the SVD you should…", options: ["sort each column in increasing order", "square every entry of the data matrix", "delete the observation with the largest value", "centre the data (subtract each column mean)"], answer: 3, difficulty: "easy", explanation: "The SVD of the uncentred matrix mixes the mean into the first component. Centring makes σⱼ²/(n − 1) the variances." },
      { question: "The singular values squared of centred data are 18 and 2. What fraction does the first component explain?", options: ["90%", "50%", "18%", "10%"], answer: 0, difficulty: "medium", explanation: "σ₁²/(σ₁² + σ₂²) = 18/20 = 90%." },
      { question: "The pseudoinverse of A = UΣVᵀ is…", options: ["UΣ⁻¹Vᵀ for every A", "VΣ⁺Uᵀ", "AᵀA", "Σ⁺"], answer: 1, difficulty: "medium", explanation: "A⁺ = VΣ⁺Uᵀ, where Σ⁺ inverts the nonzero singular values. UΣ⁻¹Vᵀ would not even be defined when some σᵢ = 0." },
      { question: "A has dependent columns, so least squares has infinitely many solutions. What does x̂ = A⁺b give?", options: ["The least-squares solution of largest norm", "No solution, because A is rank deficient", "A solution with all entries equal", "The least-squares solution of smallest norm"], answer: 3, difficulty: "hard", explanation: "A⁺b minimises ‖Ax − b‖ and, among all minimisers, has the smallest length." },
      { question: "Component variances are 6, 2, 1, 1. What is the smallest number of components explaining at least 85% of the variance?", options: ["2", "4", "3", "1"], answer: 2, difficulty: "hard", explanation: "The cumulative shares are 60%, 80%, 90%, 100%. Two give only 80%, so three are needed." }
    ]
  }
];
