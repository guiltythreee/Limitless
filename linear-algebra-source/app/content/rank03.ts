import type { Lesson } from "./types";

/**
 * Sequence 03 · Scholar — eigenvalues, eigenvectors and diagonalisation.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank03: Lesson[] = [
  {
    id: "eigenvalues-eigenvectors", rank: 3, title: "Eigenvalues & Eigenvectors", minutes: 18,
    description: "Find the special directions a matrix only stretches, using the characteristic polynomial.",
    objective: "Define eigenvalues and eigenvectors, find them from det(A − λI) = 0, use trace and determinant as checks, and recognise complex eigenvalues.",
    body: [
      "A typical matrix turns most vectors in a new direction. An eigenvector is a special nonzero vector v that keeps its direction: Av = λv. The number λ is the eigenvalue, the factor by which v is stretched (|λ| > 1), shrunk (|λ| < 1), flipped (λ < 0) or crushed to zero (λ = 0). Eigenvalues are the most important numbers attached to a square matrix.",
      "To find them, rewrite Av = λv as (A − λI)v = 0. A nonzero solution v exists exactly when A − λI is singular, that is, when det(A − λI) = 0. This is the characteristic equation; its left side is a polynomial of degree n in λ. The roots are the eigenvalues, and over the complex numbers there are n of them counted with multiplicity. For each eigenvalue, solve (A − λI)v = 0 to get its eigenspace E_λ = N(A − λI), which contains at least one nonzero vector.",
      "There are strong shortcuts. For a 2 × 2 matrix the characteristic polynomial is λ² − (tr A)λ + det A. In general the eigenvalues add up to the trace and multiply to the determinant, which gives a quick check on any computation. The eigenvalues of a triangular matrix are its diagonal entries. A is singular exactly when 0 is an eigenvalue. If Av = λv then A²v = λ²v and (A + cI)v = (λ + c)v, with the same eigenvector. If A is invertible (so λ ≠ 0), then A⁻¹v = (1/λ)v.",
      "Eigenvectors belonging to different eigenvalues are always linearly independent, which is the reason diagonalisation works in the next lesson. A real matrix can have complex eigenvalues, and they come in conjugate pairs. A rotation of the plane by 90° has the characteristic equation λ² + 1 = 0, so λ = ±i, and indeed no real vector keeps its direction under a rotation.",
      "Common errors: the zero vector is never an eigenvector (although 0 may be an eigenvalue), eigenvectors can be scaled by any nonzero number, and row reducing A changes the eigenvalues, so never find them by reducing A itself. Always check with the trace and determinant: if your eigenvalues do not add to the trace or multiply to the determinant, something went wrong."
    ],
    formulas: [
      { label: "Definition", text: "A v = λ v with v ≠ 0" },
      { label: "Characteristic equation", text: "det(A − λI) = 0;  for 2 × 2: λ² − (tr A)λ + det A = 0" },
      { label: "Eigenspace", text: "E_λ = N(A − λI), the set of all eigenvectors for λ together with 0" },
      { label: "Trace and determinant", text: "λ₁ + … + λₙ = tr A,   λ₁ · … · λₙ = det A" },
      { label: "Functions of a matrix", text: "A^k v = λ^k v,   (A + cI)v = (λ + c)v; if A is invertible, A⁻¹v = λ⁻¹v" }
    ],
    examples: [
      { title: "Eigenvalues and eigenvectors of a 2 × 2 matrix", problem: "Find the eigenvalues and eigenvectors of A = [[4, 1], [2, 3]].", steps: [
        "tr A = 7 and det A = 10, so the characteristic equation is λ² − 7λ + 10 = 0, giving λ = 5 and λ = 2.",
        "For λ = 5: A − 5I = [[−1, 1], [2, −2]]. Both rows say −x + y = 0, so v = (1, 1).",
        "For λ = 2: A − 2I = [[2, 1], [2, 1]], which says 2x + y = 0, so v = (1, −2).",
        "Check: A(1, 1) = (5, 5) = 5(1, 1) and A(1, −2) = (2, −4) = 2(1, −2)."
      ] },
      { title: "A triangular matrix", problem: "Find the eigenvalues of A = [[2, 1, 0], [0, 3, 5], [0, 0, −1]] and verify them with the trace and determinant.", steps: [
        "A is upper triangular, so its eigenvalues are the diagonal entries 2, 3 and −1.",
        "Their sum is 4, which equals tr A = 2 + 3 − 1.",
        "Their product is −6, which equals det A = 2 · 3 · (−1). The eigenvector for λ = 2 is (1, 0, 0)."
      ] },
      { title: "Complex eigenvalues", problem: "Find the eigenvalues of the rotation R = [[0, −1], [1, 0]].", steps: [
        "tr R = 0 and det R = 1, so the characteristic equation is λ² + 1 = 0.",
        "The roots are λ = i and λ = −i, a complex conjugate pair.",
        "There is no real eigenvector, which makes sense: a rotation by 90° changes the direction of every nonzero real vector."
      ] }
    ],
    quiz: [
      { question: "An eigenvector of a matrix A is…", options: ["any vector in the null space of A", "a nonzero vector v with Av = λv for some number λ", "a vector of length one in any direction", "a vector perpendicular to every row of A"], answer: 1, difficulty: "easy", explanation: "An eigenvector keeps its direction under A and is only scaled by the eigenvalue λ. It must be nonzero." },
      { question: "What are the eigenvalues of [[3, 0], [0, −2]]?", options: ["3 and −2", "3 and 2", "0 and 1", "1 and −1"], answer: 0, difficulty: "easy", explanation: "A diagonal (or triangular) matrix has its diagonal entries as eigenvalues." },
      { question: "What is the characteristic polynomial of A = [[4, 1], [2, 3]]?", options: ["λ² − 7λ + 10", "λ² + 7λ + 10", "λ² − 7λ + 14", "λ² − 10λ + 7"], answer: 0, difficulty: "medium", explanation: "For 2 × 2 it is λ² − (tr A)λ + det A, with tr A = 7 and det A = 12 − 2 = 10." },
      { question: "A 2 × 2 matrix has trace 5 and determinant 6. What are its eigenvalues?", options: ["1 and 6", "−2 and −3", "2 and 3", "5 and 6"], answer: 2, difficulty: "medium", explanation: "They must add to 5 and multiply to 6. Solving λ² − 5λ + 6 = 0 gives λ = 2 and λ = 3." },
      { question: "Av = 3v for a nonzero vector v. What is the eigenvalue of A² + I for the same v?", options: ["4", "7", "10", "9"], answer: 2, difficulty: "hard", explanation: "(A² + I)v = A²v + v = 9v + v = 10v." },
      { question: "A 3 × 3 matrix has eigenvalues 2, 3 and 0. Which statement is true?", options: ["A is invertible with det A = 6", "A is singular with det A = 0 and tr A = 5", "A is singular with det A = 5", "A is invertible with tr A = 5"], answer: 1, difficulty: "hard", explanation: "A zero eigenvalue makes A singular, and the determinant is the product 2·3·0 = 0. The trace is the sum 2 + 3 + 0 = 5." }
    ]
  },
  {
    id: "diagonalization", rank: 3, title: "Diagonalization & Matrix Powers", minutes: 18,
    description: "Write A = PDP⁻¹, decide when it is possible, and compute powers of A with it.",
    objective: "Diagonalise a matrix using its eigenvectors, decide diagonalisability from multiplicities, and compute Aᵏ with A = PDP⁻¹.",
    body: [
      "Suppose A has n independent eigenvectors v₁, …, vₙ with eigenvalues λ₁, …, λₙ. Put the eigenvectors in the columns of P and the eigenvalues on the diagonal of D. Then AP = PD, because column j of both sides is λⱼvⱼ, and since P is invertible, A = PDP⁻¹. In the basis of eigenvectors, A is just a diagonal scaling. A matrix that can be written this way is called diagonalizable.",
      "When does it work? If A has n distinct eigenvalues, the eigenvectors are automatically independent, so A is diagonalizable. With repeated eigenvalues it may fail. For each eigenvalue λ compare the algebraic multiplicity (how many times λ is a root of the characteristic polynomial) with the geometric multiplicity dim E_λ. The geometric multiplicity is never larger, and A is diagonalizable exactly when they are equal for every eigenvalue, because that is when there are n independent eigenvectors in total.",
      "The main payoff is powers: Aᵏ = PDᵏP⁻¹, because the middle factors P⁻¹P cancel. Dᵏ is just the diagonal matrix of λⱼᵏ, so Aᵏ is cheap to compute and easy to understand for every k at once. The same idea gives A⁻¹ = PD⁻¹P⁻¹ when no eigenvalue is zero, and it extends to polynomials and exponentials of A.",
      "Two matrices related by B = P⁻¹AP are called similar. They share eigenvalues, trace, determinant and rank, but not eigenvectors. Diagonalisation is therefore the search for a basis in which the map x ↦ Ax looks as simple as possible, a theme that returns in the spectral theorem and the SVD.",
      "Typical errors: the columns of P must be listed in the same order as the eigenvalues in D; invertible matrices need not be diagonalizable (for example [[1, 1], [0, 1]]); diagonalizable matrices need not be invertible (a zero eigenvalue is fine); and a real matrix with complex eigenvalues is diagonalizable only over the complex numbers."
    ],
    formulas: [
      { label: "Diagonalization", text: "A = PDP⁻¹, with P = [v₁ … vₙ] and D = diag(λ₁, …, λₙ)" },
      { label: "Criterion", text: "A is diagonalizable ⇔ it has n independent eigenvectors ⇔ dim E_λ equals the algebraic multiplicity of every λ" },
      { label: "Distinct eigenvalues", text: "n distinct eigenvalues ⇒ diagonalizable" },
      { label: "Powers", text: "Aᵏ = P Dᵏ P⁻¹,   Dᵏ = diag(λ₁ᵏ, …, λₙᵏ)" },
      { label: "Similarity", text: "B = P⁻¹AP has the same eigenvalues, trace, determinant and rank as A" }
    ],
    examples: [
      { title: "Diagonalising a matrix", problem: "Diagonalise A = [[4, 1], [2, 3]], whose eigenpairs are 5 with (1, 1) and 2 with (1, −2).", steps: [
        "P = [[1, 1], [1, −2]] (columns are the eigenvectors) and D = diag(5, 2).",
        "det P = −3, so P⁻¹ = (1/3)[[2, 1], [1, −1]].",
        "Check: PD = [[5, 2], [5, −4]], and PDP⁻¹ = (1/3)[[10 + 2, 5 − 2], [10 − 4, 5 + 4]] = [[4, 1], [2, 3]] = A."
      ] },
      { title: "A formula for every power", problem: "Use the diagonalisation to find Aᵏ for the same A, and check k = 2.", steps: [
        "Aᵏ = PDᵏP⁻¹ with Dᵏ = diag(5ᵏ, 2ᵏ).",
        "Multiplying out gives Aᵏ = (1/3)[[2·5ᵏ + 2ᵏ, 5ᵏ − 2ᵏ], [2·5ᵏ − 2·2ᵏ, 5ᵏ + 2·2ᵏ]].",
        "For k = 2: (1/3)[[54, 21], [42, 33]] = [[18, 7], [14, 11]].",
        "Direct multiplication confirms A² = [[16 + 2, 4 + 3], [8 + 6, 2 + 9]] = [[18, 7], [14, 11]]."
      ] },
      { title: "A matrix that cannot be diagonalised", problem: "Is A = [[1, 1], [0, 1]] diagonalizable?", steps: [
        "A is triangular with eigenvalue λ = 1 appearing twice, so its algebraic multiplicity is 2.",
        "A − I = [[0, 1], [0, 0]] has null space {(x, 0)}, so dim E₁ = 1 < 2.",
        "There is only one independent eigenvector instead of two, so A is not diagonalizable (it is called defective). By contrast the identity matrix also has λ = 1 twice but E₁ = ℝ², so it is diagonalizable."
      ] }
    ],
    quiz: [
      { question: "If A = PDP⁻¹ with D diagonal, the columns of P are…", options: ["the rows of A", "eigenvectors of A", "the eigenvalues of A", "the null space of A"], answer: 1, difficulty: "easy", explanation: "AP = PD says column j of P satisfies A pⱼ = λⱼ pⱼ, so the columns are eigenvectors, and D holds their eigenvalues." },
      { question: "A 3 × 3 matrix has three distinct eigenvalues. Then A is…", options: ["singular", "symmetric", "not diagonalizable", "diagonalizable"], answer: 3, difficulty: "easy", explanation: "Eigenvectors for distinct eigenvalues are independent, so three distinct eigenvalues give three independent eigenvectors." },
      { question: "A = PDP⁻¹ with D = diag(2, 3). What is A²?", options: ["P diag(4, 6) P⁻¹", "P diag(2, 3) P⁻¹", "diag(4, 9)", "P diag(4, 9) P⁻¹"], answer: 3, difficulty: "medium", explanation: "A² = PDP⁻¹PDP⁻¹ = PD²P⁻¹, and D² squares each diagonal entry." },
      { question: "Which of these matrices is defective, with too few independent eigenvectors?", options: ["[[2, 0], [0, 3]]", "[[1, 0], [0, 1]]", "[[1, 1], [0, 1]]", "[[0, 1], [1, 0]]"], answer: 2, difficulty: "medium", explanation: "[[1, 1], [0, 1]] has the repeated eigenvalue 1 but only one independent eigenvector. The others have n independent eigenvectors (the last has eigenvalues 1 and −1)." },
      { question: "A 3 × 3 matrix has eigenvalue 2 with algebraic multiplicity 3 but dim E₂ = 2. Is it diagonalizable?", options: ["No, because it has only 2 independent eigenvectors", "Yes, because it has three eigenvalues counted with multiplicity", "Yes, because the eigenvalue 2 is a real number", "Only if the matrix is also symmetric"], answer: 0, difficulty: "hard", explanation: "Diagonalisation needs 3 independent eigenvectors in total. Here all eigenvectors lie in a 2-dimensional eigenspace, so there are only 2." },
      { question: "B = P⁻¹AP. Which property generally changes when A is replaced by B?", options: ["The eigenvalues", "The trace", "The eigenvectors", "The determinant"], answer: 2, difficulty: "hard", explanation: "Similar matrices share eigenvalues, trace and determinant, but their eigenvectors differ by the change of basis P." }
    ]
  },
  {
    id: "powers-markov", rank: 3, title: "Powers, Difference Equations & Markov Chains", minutes: 20,
    description: "Use eigenvalues to predict long-run behaviour of repeated matrix multiplication and Markov chains.",
    objective: "Solve uₖ₊₁ = Auₖ with eigenvectors, judge stability from |λ|, derive Fibonacci growth, and find the steady state of a Markov chain.",
    body: [
      "Many systems evolve by repeating one step: uₖ₊₁ = Auₖ, so uₖ = Aᵏu₀. If A is diagonalizable and the start vector is written in an eigenbasis, u₀ = c₁v₁ + … + cₙvₙ, then uₖ = c₁λ₁ᵏv₁ + … + cₙλₙᵏvₙ. Each eigenvector component evolves like λᵏ. If A is defective, a full eigenbasis does not exist; Jordan blocks add polynomial factors in k to the powers, so use Jordan form or a suitable matrix-power argument instead.",
      "Eigenvalues predict stability, but the initial vector and matrix structure matter. Aᵏu₀ tends to zero for every u₀ exactly when every eigenvalue has modulus below 1, including when Jordan blocks are present. An eigenvalue with modulus above 1 causes growth for initial vectors with a component in its unstable generalized eigenspace, but a particular start vector may have no such component. A unique dominant eigenvalue in modulus controls the eventual direction only when the initial vector has a nonzero component in its eigendirection (and the relevant eigenvalue is suitably simple). Equal-modulus eigenvalues can produce persistent competition or oscillation; modulus-one eigenvalues need not stay bounded when a nontrivial Jordan block is present. For a diagonalizable matrix, the subdominant eigenvalue modulus determines the asymptotic convergence factor. A scalar AR(1) model is stable when |φ| < 1.",
      "The Fibonacci numbers satisfy Fₖ₊₂ = Fₖ₊₁ + Fₖ. With uₖ = (Fₖ₊₁, Fₖ) this is uₖ₊₁ = Auₖ for A = [[1, 1], [1, 0]]. The eigenvalues solve λ² = λ + 1, so λ = φ = (1 + √5)/2 ≈ 1.618 and ψ = (1 − √5)/2 ≈ −0.618, and the closed form is Fₖ = (φᵏ − ψᵏ)/√5. Because |ψ| < 1, the ratio Fₖ₊₁/Fₖ tends to the dominant eigenvalue φ.",
      "A Markov chain moves between states with fixed probabilities. Collect them in a transition matrix P whose columns sum to 1 (column j lists where state j goes), and a probability vector pₖ has nonnegative entries summing to 1, with pₖ₊₁ = Ppₖ. Because every column sums to 1, the row vector of ones satisfies 1ᵀP = 1ᵀ, so P always has eigenvalue 1, and all its eigenvalues satisfy |λ| ≤ 1. A steady state is a probability vector π with Pπ = π.",
      "For a regular chain, meaning some power of P has all entries positive, the steady state is unique and pₖ → π from any starting distribution. The subdominant eigenvalue modulus controls the geometric convergence factor when the subdominant part is diagonalizable; Jordan blocks can add polynomial factors without changing the fact that all non-unit eigenvalues have modulus below 1. To find π, solve (P − I)π = 0 together with the condition that the entries sum to 1. Check which convention a problem uses: some texts make rows sum to 1 and write row vectors, which transposes everything."
    ],
    formulas: [
      { label: "Solution by eigenvectors", text: "uₖ = Aᵏu₀ = c₁λ₁ᵏv₁ + … + cₙλₙᵏvₙ, where u₀ = c₁v₁ + … + cₙvₙ" },
      { label: "Stability", text: "uₖ → 0 for every u₀ ⇔ every eigenvalue has |λᵢ| < 1" },
      { label: "Fibonacci", text: "(Fₖ₊₁, Fₖ) = [[1, 1], [1, 0]]ᵏ (1, 0);   λ² = λ + 1;   Fₖ = (φᵏ − ψᵏ)/√5 with φ, ψ = (1 ± √5)/2" },
      { label: "Markov chain", text: "pₖ₊₁ = P pₖ with columns of P summing to 1; eigenvalue 1 always occurs and |λ| ≤ 1" },
      { label: "Steady state", text: "Pπ = π with π₁ + … + πₙ = 1" }
    ],
    examples: [
      { title: "Solving a difference equation", problem: "Solve uₖ₊₁ = Auₖ for A = [[4, 1], [2, 3]] and u₀ = (3, 0).", steps: [
        "The eigenpairs are 5 with (1, 1) and 2 with (1, −2). Write u₀ = c₁(1, 1) + c₂(1, −2): then c₁ + c₂ = 3 and c₁ − 2c₂ = 0, so c₂ = 1 and c₁ = 2.",
        "Therefore uₖ = 2·5ᵏ(1, 1) + 1·2ᵏ(1, −2).",
        "Check k = 1: u₁ = (10 + 2, 10 − 4) = (12, 6), and Au₀ = (12, 6).",
        "The dominant eigenvalue 5 means uₖ grows like 5ᵏ in the direction (1, 1)."
      ] },
      { title: "Fibonacci growth", problem: "Use the eigenvalues of [[1, 1], [1, 0]] to show Fₖ₊₁/Fₖ tends to the golden ratio, and estimate F₁₀.", steps: [
        "The characteristic equation is λ² − λ − 1 = 0, giving φ = (1 + √5)/2 ≈ 1.618 and ψ = (1 − √5)/2 ≈ −0.618.",
        "Since |ψ| < 1, the ψᵏ term vanishes, so Fₖ ≈ φᵏ/√5 and Fₖ₊₁/Fₖ → φ.",
        "For k = 10: φ¹⁰ ≈ 122.992 and ψ¹⁰ ≈ 0.008, so F₁₀ = (122.992 − 0.008)/2.236 ≈ 55, which matches the sequence 1, 1, 2, 3, 5, 8, 13, 21, 34, 55."
      ] },
      { title: "A steady state", problem: "Weather: sunny days stay sunny with probability 0.9, rainy days become sunny with probability 0.5. Use P = [[0.9, 0.5], [0.1, 0.5]] (columns sum to 1) and find the steady state.", steps: [
        "Solve Pπ = π: the first row gives 0.9π₁ + 0.5π₂ = π₁, so 0.5π₂ = 0.1π₁ and π₁ = 5π₂.",
        "With π₁ + π₂ = 1 we get π = (5/6, 1/6), about 83% sunny.",
        "The eigenvalues are 1 and tr P − 1 = 0.4, so the chain approaches π like 0.4ᵏ. Starting from a rainy day (0, 1): p₁ = (0.5, 0.5), p₂ = (0.7, 0.3), and so on toward (0.833, 0.167)."
      ] }
    ],
    quiz: [
      { question: "If u₀ = c₁v₁ + c₂v₂ with Avᵢ = λᵢvᵢ, then Aᵏu₀ equals…", options: ["c₁λ₁v₁ + c₂λ₂v₂", "c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂", "(c₁ + c₂)(λ₁ + λ₂)ᵏ", "c₁v₁ᵏ + c₂v₂ᵏ"], answer: 1, difficulty: "easy", explanation: "Applying A k times multiplies each eigenvector component by its eigenvalue k times." },
      { question: "uₖ = Aᵏu₀ tends to 0 for every starting vector exactly when…", options: ["every eigenvalue is a positive number", "the determinant of A equals zero", "the matrix A is symmetric", "every eigenvalue satisfies |λ| < 1"], answer: 3, difficulty: "easy", explanation: "Each component decays like |λ|ᵏ, so everything vanishes only if all eigenvalues have magnitude below 1." },
      { question: "A has eigenvalues 0.9 and −0.5. What happens to uₖ = Aᵏu₀?", options: ["It blows up, dominated by the 0.9 component", "It oscillates forever at constant size because of −0.5", "It tends to 0, dominated by the 0.9 component", "It stays equal to u₀ since 0.9 is close to 1"], answer: 2, difficulty: "medium", explanation: "Both |0.9| and |−0.5| are below 1, so everything decays. The 0.9 component decays more slowly and dominates the long run." },
      { question: "Which matrix is a valid transition matrix with columns summing to 1?", options: ["[[0.7, 0.3], [0.2, 0.8]]", "[[0.5, 0.5], [0.5, 0.6]]", "[[0.7, 0.2], [0.3, 0.8]]", "[[1, 1], [0, 1]]"], answer: 2, difficulty: "medium", explanation: "The columns of the first sum to 0.7 + 0.3 = 1 and 0.2 + 0.8 = 1. The second has rows (not columns) summing to 1." },
      { question: "For P = [[0.9, 0.5], [0.1, 0.5]], what is the steady state?", options: ["(1/2, 1/2)", "(0.9, 0.1)", "(1/6, 5/6)", "(5/6, 1/6)"], answer: 3, difficulty: "hard", explanation: "Pπ = π gives π₁ = 5π₂, and π₁ + π₂ = 1 gives π = (5/6, 1/6). Check: 0.9·(5/6) + 0.5·(1/6) = 5/6." },
      { question: "The ratio Fₖ₊₁/Fₖ of consecutive Fibonacci numbers tends to…", options: ["1", "2", "(√5 − 1)/2", "(1 + √5)/2"], answer: 3, difficulty: "hard", explanation: "It tends to the dominant eigenvalue φ = (1 + √5)/2 ≈ 1.618 of [[1, 1], [1, 0]]. The value (√5 − 1)/2 is its reciprocal." }
    ]
  }
];
