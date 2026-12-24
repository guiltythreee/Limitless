import type { Lesson } from "./types";

/**
 * Sequence 04 · Arithmetician — determinants and orthogonal factorisations (QR).
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank04: Lesson[] = [
  {
    id: "determinants", rank: 4, title: "Determinants & Their Properties", minutes: 18,
    description: "Compute determinants by elimination and use their rules to test invertibility and measure volume.",
    objective: "State the defining properties of the determinant, compute it by elimination, use the product and transpose rules, and interpret its size and sign geometrically.",
    body: [
      "The determinant is a single number attached to a square matrix. It tells you whether the matrix is invertible and how much the matrix stretches volume. For a 2 × 2 matrix it is ad − bc. For larger matrices it is defined by three properties: det I = 1; swapping two rows changes the sign of the determinant; and the determinant is linear in each row separately: scaling one row by c scales the determinant by c, and if one row is a sum of two rows, the determinant is the sum of the two determinants.",
      "Several consequences follow directly. Adding a multiple of one row to another leaves the determinant unchanged. A matrix with a zero row, or with two equal rows, has determinant 0. The determinant of a triangular matrix is the product of its diagonal entries. Scaling a whole n × n matrix by c multiplies the determinant by cⁿ, because each of the n rows is scaled.",
      "These rules give the practical way to compute a determinant: run elimination to reach an upper triangular matrix U, keeping track of the number s of row swaps. Then det A = (−1)ˢ times the product of the pivots. This is how software does it, with cost of order n³, and it is far faster than expanding minors. If any pivot is zero and no swap can fix it, the determinant is 0.",
      "The rules that matter most in practice are det(AB) = det A · det B, det Aᵀ = det A and det A⁻¹ = 1/det A. Together they say that A is invertible exactly when det A ≠ 0. Be careful: the determinant is not additive, so det(A + B) is generally not det A + det B.",
      "Geometrically, |det A| is the factor by which the map x ↦ Ax scales areas (in ℝ²) or volumes (in ℝ³). The unit square or cube is sent to a parallelogram or parallelepiped of that size. A negative determinant means the map reverses orientation, like a reflection. A determinant of 0 means space is flattened into a lower dimension, which matches the matrix being singular."
    ],
    formulas: [
      { label: "2 × 2 determinant", text: "det [[a, b], [c, d]] = ad − bc" },
      { label: "Defining properties", text: "det I = 1;  swapping two rows flips the sign;  det is linear in each row" },
      { label: "By elimination", text: "det A = (−1)ˢ · (product of the pivots), where s is the number of row swaps" },
      { label: "Product rules", text: "det(AB) = det A · det B;  det Aᵀ = det A;  det A⁻¹ = 1/det A;  det(cA) = cⁿ det A" },
      { label: "Meaning", text: "A is invertible ⇔ det A ≠ 0;   |det A| = the factor by which A scales volume" }
    ],
    examples: [
      { title: "Determinant from the LU pivots", problem: "Find det A for A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]].", steps: [
        "Eliminate: R₂ → R₂ − 2R₁ and R₃ → R₃ − 4R₁, then R₃ → R₃ − 3R₂. The result is upper triangular with diagonal 2, 1, 2.",
        "No row swaps were needed, so s = 0.",
        "det A = 2 · 1 · 2 = 4."
      ] },
      { title: "Elimination with a row swap", problem: "Find det B for B = [[0, 2, 1], [1, 1, 0], [2, 0, 3]].", steps: [
        "The first pivot position holds 0, so swap rows 1 and 2: [[1, 1, 0], [0, 2, 1], [2, 0, 3]]. That is one swap, s = 1.",
        "R₃ → R₃ − 2R₁ gives (0, −2, 3), then R₃ → R₃ + R₂ gives (0, 0, 4). The pivots are 1, 2, 4.",
        "det B = (−1)¹ · (1 · 2 · 4) = −8."
      ] },
      { title: "Using the rules", problem: "A is a 3 × 3 matrix with det A = 5. Find det(2A), det(A²), det(A⁻¹) and det(AᵀA).", steps: [
        "Scaling all three rows by 2 multiplies the determinant by 2³ = 8, so det(2A) = 40.",
        "det(A²) = det A · det A = 25.",
        "det(A⁻¹) = 1/5, and det(AᵀA) = det Aᵀ · det A = 5 · 5 = 25.",
        "Geometrically, A maps the unit cube to a parallelepiped of volume 5 and preserves orientation because 5 is positive."
      ] }
    ],
    quiz: [
      { question: "What is det [[3, 2], [1, 4]]?", options: ["14", "−10", "10", "2"], answer: 2, difficulty: "easy", explanation: "ad − bc = 3·4 − 2·1 = 12 − 2 = 10." },
      { question: "A square matrix A is invertible exactly when…", options: ["det A = 0", "det A ≠ 0", "det A = 1", "all entries are nonzero"], answer: 1, difficulty: "easy", explanation: "A nonzero determinant means every pivot is nonzero, so A is invertible. A zero determinant means a dependent row or column." },
      { question: "Swapping two rows of a matrix multiplies its determinant by…", options: ["−1", "0", "2", "1"], answer: 0, difficulty: "medium", explanation: "A row swap flips the sign of the determinant. This is one of the defining properties." },
      { question: "A is 3 × 3 with det A = 4. What is det(2A)?", options: ["32", "8", "16", "12"], answer: 0, difficulty: "medium", explanation: "Each of the three rows is multiplied by 2, so the determinant is multiplied by 2³ = 8, giving 32." },
      { question: "Elimination on a 3 × 3 matrix uses one row swap and produces pivots 2, −1, 3. What is det A?", options: ["−6", "4", "6", "−4"], answer: 2, difficulty: "hard", explanation: "The product of the pivots is 2·(−1)·3 = −6, and one swap multiplies by (−1)¹, so det A = 6." },
      { question: "det A = −3 for a 2 × 2 matrix. What does x ↦ Ax do to the unit square?", options: ["Sends it to a parallelogram of area −3", "Sends it to a parallelogram of area 3 with orientation reversed", "Sends it to a parallelogram of area 3 with orientation preserved", "Sends it to a parallelogram of area 1/3"], answer: 1, difficulty: "hard", explanation: "The area scale factor is |det A| = 3. The negative sign means orientation is reversed, as with a reflection." }
    ]
  },
  {
    id: "cofactors-cramer", rank: 4, title: "Cofactors, Cramer's Rule & Volume", minutes: 18,
    description: "Expand determinants along rows or columns, build inverses from cofactors, and solve small systems with Cramer's rule.",
    objective: "Compute cofactors and cofactor expansions, write the inverse using the adjugate, apply Cramer's rule, and use determinants for area and volume.",
    body: [
      "The minor Mᵢⱼ of a square matrix is the determinant of the smaller matrix left after deleting row i and column j. The cofactor is Cᵢⱼ = (−1)^(i+j) Mᵢⱼ, which just attaches a checkerboard of signs: plus in the top-left corner, then alternating along every row and column. Cofactors reduce an n × n determinant to a combination of (n − 1) × (n − 1) determinants.",
      "Cofactor expansion says det A = aᵢ₁Cᵢ₁ + aᵢ₂Cᵢ₂ + … + aᵢₙCᵢₙ for any row i, and the same along any column. Choose the row or column with the most zeros, because every zero entry removes a whole term. Expansion is excellent for small or sparse matrices, but its cost grows like n!, so for large matrices elimination is the right tool.",
      "Cofactors also give an exact formula for the inverse. Let C be the matrix of cofactors. Then A · Cᵀ = (det A) I, so A⁻¹ = (1/det A) Cᵀ. The transpose of the cofactor matrix is called the adjugate. For a 2 × 2 matrix this reproduces the familiar rule of swapping the diagonal entries and negating the off-diagonal ones, then dividing by ad − bc.",
      "Cramer's rule solves Ax = b when det A ≠ 0: the i-th unknown is xᵢ = det(Bᵢ)/det A, where Bᵢ is A with its i-th column replaced by b. It is elegant for 2 × 2 and 3 × 3 systems and useful for proofs and formulas, but computing many determinants is wasteful, so elimination is preferred for anything large.",
      "Determinants measure size. The area of the parallelogram spanned by two vectors in ℝ² is the absolute value of the determinant of the matrix with those vectors as columns, a triangle with a vertex at the origin has half that area, and the volume of the parallelepiped spanned by three vectors in ℝ³ is the absolute value of the 3 × 3 determinant. Common errors: forgetting the checkerboard signs, forgetting to transpose C when building the inverse, and using Cramer's rule when det A = 0."
    ],
    formulas: [
      { label: "Cofactor", text: "Cᵢⱼ = (−1)^(i+j) Mᵢⱼ, where Mᵢⱼ is the determinant with row i and column j deleted" },
      { label: "Cofactor expansion", text: "det A = Σⱼ aᵢⱼCᵢⱼ along any row i, or Σᵢ aᵢⱼCᵢⱼ along any column j" },
      { label: "Inverse by cofactors", text: "A⁻¹ = (1/det A) Cᵀ, where Cᵀ is the adjugate of A" },
      { label: "Cramer's rule", text: "xᵢ = det(Bᵢ)/det A, where Bᵢ is A with column i replaced by b (det A ≠ 0)" },
      { label: "Area and volume", text: "area = |det [a₁ a₂]|,   triangle = ½|det [a₁ a₂]|,   volume = |det [a₁ a₂ a₃]|" }
    ],
    examples: [
      { title: "Expanding along a row", problem: "Find det C for C = [[1, 2, 0], [3, 0, 4], [0, 5, 6]].", steps: [
        "Expand along row 1. The entry in the third position is 0, so that term disappears.",
        "Cofactor C₁₁ = +det [[0, 4], [5, 6]] = 0·6 − 4·5 = −20. Cofactor C₁₂ = −det [[3, 4], [0, 6]] = −(18 − 0) = −18.",
        "det C = 1·(−20) + 2·(−18) + 0 = −56."
      ] },
      { title: "An inverse from cofactors", problem: "Find the inverse of A = [[4, 3], [1, 2]] using cofactors.", steps: [
        "The determinant is 4·2 − 3·1 = 5.",
        "The cofactors are C₁₁ = 2, C₁₂ = −1, C₂₁ = −3, C₂₂ = 4, so C = [[2, −1], [−3, 4]] and Cᵀ = [[2, −3], [−1, 4]].",
        "A⁻¹ = (1/5)[[2, −3], [−1, 4]].",
        "Check: A · [[2, −3], [−1, 4]] = [[8 − 3, −12 + 12], [2 − 2, −3 + 8]] = 5I, so dividing by 5 gives the identity."
      ] },
      { title: "Cramer's rule", problem: "Solve 2x + 3y = 8 and x − y = −1 with Cramer's rule.", steps: [
        "A = [[2, 3], [1, −1]] has det A = −2 − 3 = −5.",
        "Replace column 1 by b = (8, −1): det [[8, 3], [−1, −1]] = −8 + 3 = −5, so x = (−5)/(−5) = 1.",
        "Replace column 2 by b: det [[2, 8], [1, −1]] = −2 − 8 = −10, so y = (−10)/(−5) = 2.",
        "Check: 2 + 6 = 8 and 1 − 2 = −1."
      ] }
    ],
    quiz: [
      { question: "The cofactor Cᵢⱼ equals…", options: ["the minor Mᵢⱼ with no sign", "aᵢⱼ times the determinant", "the determinant of the whole matrix", "(−1)^(i+j) times the minor Mᵢⱼ"], answer: 3, difficulty: "easy", explanation: "A cofactor is the minor with the checkerboard sign (−1)^(i+j) attached." },
      { question: "Cofactor expansion of det A can be done along…", options: ["only the first row", "any row or any column", "only the first column", "only the diagonal"], answer: 1, difficulty: "easy", explanation: "Expanding along any row or any column gives the same determinant. Choosing one with many zeros saves work." },
      { question: "What is det [[1, 2, 0], [3, 0, 4], [0, 5, 6]]?", options: ["56", "−20", "−56", "38"], answer: 2, difficulty: "medium", explanation: "Expand along row 1: 1·(0·6 − 4·5) − 2·(3·6 − 4·0) + 0 = −20 − 36 = −56." },
      { question: "Solve [[1, 2], [3, 4]]x = (5, 6) with Cramer's rule. What is x₁?", options: ["4", "−4", "8", "−2"], answer: 1, difficulty: "medium", explanation: "det A = 4 − 6 = −2. Replacing column 1 by b gives det [[5, 2], [6, 4]] = 20 − 12 = 8, so x₁ = 8/(−2) = −4." },
      { question: "What is the area of the triangle with vertices (0, 0), (4, 1) and (2, 3)?", options: ["10", "5", "12", "7"], answer: 1, difficulty: "hard", explanation: "Area = ½|det [[4, 2], [1, 3]]| = ½|12 − 2| = 5. The full parallelogram would have area 10." },
      { question: "Which is the inverse of A = [[4, 3], [1, 2]] computed with cofactors?", options: ["(1/5)[[2, −3], [−1, 4]]", "(1/5)[[2, −1], [−3, 4]]", "(1/5)[[2, 3], [1, 4]]", "[[2, −3], [−1, 4]]"], answer: 0, difficulty: "hard", explanation: "The inverse is (1/det A) Cᵀ with det A = 5. The first option uses the cofactor matrix without transposing it; the second has incorrect signs, and the last omits division by the determinant." }
    ]
  },
  {
    id: "gram-schmidt-qr", rank: 4, title: "Gram–Schmidt & the QR Factorization", minutes: 20,
    description: "Turn independent vectors into an orthonormal basis and factor A = QR for stable least squares.",
    objective: "Run the Gram–Schmidt process, assemble A = QR with an upper triangular R, and use QR to solve least-squares problems.",
    body: [
      "Gram–Schmidt takes independent vectors a₁, …, a_k and produces orthonormal vectors q₁, …, q_k such that, at every stage, q₁, …, qⱼ span the same space as a₁, …, aⱼ. The idea is to work through the vectors in order and strip from each one whatever already lies along the earlier q's, leaving only the new perpendicular part, then scale that part to length 1.",
      "The algorithm is: q₁ = a₁/‖a₁‖. For each later j, subtract the projections onto the previous directions, vⱼ = aⱼ − (aⱼ · q₁)q₁ − … − (aⱼ · q_{j−1})q_{j−1}, and normalise, qⱼ = vⱼ/‖vⱼ‖. Independence of the a's guarantees that vⱼ is never zero. Each subtraction is exactly the projection idea from the previous sequence: vⱼ is the error after projecting aⱼ onto the span of the earlier vectors.",
      "Writing the process as a matrix equation gives the QR factorization A = QR. Here Q has the orthonormal columns q₁, …, q_k, so QᵀQ = I, and R is upper triangular. The entries are rᵢⱼ = qᵢ · aⱼ for i ≤ j, with positive diagonal rⱼⱼ = ‖vⱼ‖, and in matrix form R = QᵀA. R is triangular because each aⱼ is a combination of q₁, …, qⱼ only, never of later q's.",
      "QR is the standard tool for least squares. Substituting A = QR into the normal equations gives RᵀRx̂ = RᵀQᵀb, which simplifies to Rx̂ = Qᵀb, an upper triangular system solved by back-substitution. This avoids forming AᵀA, which squares the sensitivity of the problem to rounding error, so the answer is more accurate. The projection onto the column space is simply P = QQᵀ.",
      "In practice, textbook Gram–Schmidt can lose orthogonality to rounding error, so numerical libraries use modified Gram–Schmidt or Householder reflections to compute the same factorization. The columns of A must be independent, and by convention R has a positive diagonal so Q and R are unique. Here Q is m × n with the same shape as A, which is the reduced form of QR."
    ],
    formulas: [
      { label: "Gram–Schmidt", text: "vⱼ = aⱼ − (aⱼ · q₁)q₁ − … − (aⱼ · q_{j−1})q_{j−1},   qⱼ = vⱼ / ‖vⱼ‖" },
      { label: "QR factorization", text: "A = QR, with QᵀQ = I and R upper triangular" },
      { label: "Entries of R", text: "rᵢⱼ = qᵢ · aⱼ for i ≤ j,   rⱼⱼ = ‖vⱼ‖ > 0,   R = QᵀA" },
      { label: "Least squares via QR", text: "Rx̂ = Qᵀb (back-substitution)" },
      { label: "Projection", text: "P = QQᵀ projects onto the column space of A" }
    ],
    examples: [
      { title: "Gram–Schmidt on two vectors", problem: "Orthonormalise a₁ = (1, 1, 0) and a₂ = (1, 0, 1).", steps: [
        "q₁ = a₁/‖a₁‖ = (1, 1, 0)/√2.",
        "a₂ · q₁ = 1/√2, so v₂ = a₂ − (1/√2)q₁ = (1, 0, 1) − (1/2)(1, 1, 0) = (1/2, −1/2, 1).",
        "‖v₂‖² = 1/4 + 1/4 + 1 = 3/2, so ‖v₂‖ = √6/2 and q₂ = v₂/‖v₂‖ = (1, −1, 2)/√6.",
        "Check orthogonality: q₁ · q₂ = (1 − 1 + 0)/(√2·√6) = 0."
      ] },
      { title: "Reading off Q and R", problem: "Write A = [a₁ a₂] from the previous example as QR.", steps: [
        "Q has columns q₁ = (1, 1, 0)/√2 and q₂ = (1, −1, 2)/√6.",
        "r₁₁ = ‖a₁‖ = √2, r₁₂ = q₁ · a₂ = 1/√2 and r₂₂ = ‖v₂‖ = √6/2, so R = [[√2, 1/√2], [0, √6/2]].",
        "Check column 2: r₁₂q₁ + r₂₂q₂ = (1/2)(1, 1, 0) + (1/2)(1, −1, 2) = (1, 0, 1) = a₂."
      ] },
      { title: "Least squares with QR", problem: "Use the same A to find the least-squares solution of Ax = b with b = (1, 2, 3).", steps: [
        "Qᵀb = (q₁ · b, q₂ · b) = ((1 + 2)/√2, (1 − 2 + 6)/√6) = (3/√2, 5/√6).",
        "Solve Rx̂ = Qᵀb by back-substitution. The second row gives (√6/2)x₂ = 5/√6, so x₂ = 5/3.",
        "The first row gives √2·x₁ + (1/√2)(5/3) = 3/√2. Multiplying by √2: 2x₁ + 5/3 = 3, so x₁ = 2/3. Hence x̂ = (2/3, 5/3).",
        "Check against the normal equations AᵀAx̂ = Aᵀb: [[2, 1], [1, 2]]x̂ = (3, 4), which (2/3, 5/3) satisfies."
      ] },
      { title: "When Gram–Schmidt breaks down", problem: "Apply Gram–Schmidt to a₁ = (1, 2) and a₂ = (2, 4). What happens at the second step?", steps: [
        "q₁ = (1, 2)/√5. The second input is a₂ = 2a₁, so its projection onto q₁ is (a₂ · q₁)q₁ = 2√5 q₁ = (2, 4).",
        "Subtracting gives v₂ = a₂ − (a₂ · q₁)q₁ = (0, 0). It cannot be normalised, because its length is zero.",
        "This is not a numerical accident: the inputs are linearly dependent, so they do not form a two-dimensional basis. Keep q₁ as a basis for their one-dimensional span and do not invent a second orthonormal vector.",
        "In floating-point work, nearly dependent columns can produce a very small residual instead of exact zero; modified Gram–Schmidt or Householder QR improves stability but cannot create a missing independent direction."
      ] }
    ],
    quiz: [
      { question: "Gram–Schmidt takes independent vectors and produces…", options: ["a single unit vector along the first input", "the inverse of the matrix of input vectors", "orthonormal vectors that span the same space at each stage", "a basis for the null space of the inputs"], answer: 2, difficulty: "easy", explanation: "The output q₁, …, q_k are orthonormal, and the first j of them span the same space as the first j inputs." },
      { question: "In A = QR, the matrix R is…", options: ["lower triangular", "orthogonal", "upper triangular", "diagonal"], answer: 2, difficulty: "easy", explanation: "Each column aⱼ is a combination of only q₁, …, qⱼ, so R has zeros below its diagonal." },
      { question: "What is the first Gram–Schmidt vector q₁ for a₁ = (3, 4)?", options: ["(3, 4)", "(1, 1)", "(4/5, 3/5)", "(3/5, 4/5)"], answer: 3, difficulty: "medium", explanation: "‖a₁‖ = 5, so q₁ = a₁/5 = (3/5, 4/5), a unit vector in the same direction." },
      { question: "With q₁ = (1, 0) and a₂ = (2, 3), what is v₂ = a₂ − (a₂ · q₁)q₁?", options: ["(2, 0)", "(0, 3)", "(2, 3)", "(0, 1)"], answer: 1, difficulty: "medium", explanation: "a₂ · q₁ = 2, so v₂ = (2, 3) − 2(1, 0) = (0, 3). Normalising then gives q₂ = (0, 1)." },
      { question: "In A = QR with columns a₁, a₂, the entry r₁₂ equals…", options: ["a₁ · a₂", "q₁ · a₂", "‖a₂‖", "q₂ · a₁"], answer: 1, difficulty: "hard", explanation: "r₁₂ is the component of a₂ along q₁, namely q₁ · a₂. The entry q₂ · a₁ is 0 because a₁ is a multiple of q₁, which is perpendicular to q₂." },
      { question: "Why is solving Rx̂ = Qᵀb preferred to solving AᵀAx̂ = Aᵀb for least squares?", options: ["AᵀA is always singular, so the normal equations fail", "QR gives a different, better-fitting least-squares answer", "R is always the identity, so no solving is needed", "It avoids forming AᵀA, which squares the sensitivity to rounding error"], answer: 3, difficulty: "hard", explanation: "Both give the same x̂ in exact arithmetic. QR is numerically more accurate and the triangular system is solved by simple back-substitution." }
    ]
  }
];
