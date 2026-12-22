import type { Lesson } from "./types";

/**
 * Sequence 07 · Apprentice — vector spaces, independence, basis and dimension.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank07: Lesson[] = [
  {
    id: "subspaces", rank: 7, title: "Vector Spaces & Subspaces", minutes: 16,
    description: "Learn the subspace test and recognise null spaces, column spaces and spans as subspaces.",
    objective: "State what a vector space and a subspace are, apply the three-part subspace test, and identify which familiar sets (spans, null spaces, column spaces, solution sets) are subspaces.",
    body: [
      "A vector space is a collection of objects that can be added and scaled, with the usual rules: addition is commutative and associative, there is a zero vector, every vector has a negative, and scaling distributes over addition. The model is ℝⁿ, but polynomials of degree at most n, m × n matrices and continuous functions also form vector spaces. We work in ℝⁿ here, and everything carries over to the other examples.",
      "A subspace of ℝⁿ is a subset H that is itself a vector space under the same addition and scaling. In practice you check three conditions: H contains the zero vector, H is closed under addition (u, v in H gives u + v in H), and H is closed under scalar multiplication (v in H gives cv in H). Together the last two say that H is closed under linear combinations, so it cannot be escaped by adding and scaling.",
      "In ℝ³ the subspaces are exactly {0}, the lines through the origin, the planes through the origin, and ℝ³ itself. A line or plane that misses the origin fails the zero test. Other familiar sets fail too: the first quadrant is not closed under multiplying by −1, and two lines through the origin taken together are not closed under addition. Containing 0 is necessary but never enough on its own.",
      "Three sources of subspaces appear constantly. The span of any set of vectors is a subspace, the smallest one containing them. The null space N(A) = {x : Ax = 0} is a subspace of ℝⁿ when A has n columns. The column space C(A), the span of the columns of A, is a subspace of ℝᵐ when A has m rows, and it equals the set of all products Ax.",
      "These two subspaces explain solvability. Ax = b has a solution exactly when b lies in C(A). When it does, the solution set is a particular solution plus all of N(A). If b ≠ 0 this set does not contain 0, so it is not a subspace; it is a shifted copy of one. Keep track of which space each subspace lives in: for a 3 × 4 matrix, N(A) lies in ℝ⁴ but C(A) lies in ℝ³."
    ],
    formulas: [
      { label: "Subspace test", text: "H is a subspace if (1) 0 ∈ H, (2) u, v ∈ H ⇒ u + v ∈ H, (3) v ∈ H and c ∈ ℝ ⇒ cv ∈ H" },
      { label: "Span", text: "span{v₁, …, v_k} is the smallest subspace containing v₁, …, v_k" },
      { label: "Null space", text: "N(A) = {x : Ax = 0}, a subspace of ℝⁿ for an m × n matrix A" },
      { label: "Column space", text: "C(A) = span of the columns of A = {Ax : x ∈ ℝⁿ}, a subspace of ℝᵐ" },
      { label: "Solution set", text: "If Ax = b is consistent, its solutions are x_p + N(A); a subspace only when b = 0" }
    ],
    examples: [
      { title: "A plane through the origin", problem: "Is H = {(x, y, z) : x + y + z = 0} a subspace of ℝ³?", steps: [
        "Zero test: (0, 0, 0) has coordinate sum 0, so it is in H.",
        "Addition: if u and v each have coordinate sum 0, then u + v has coordinate sum 0 + 0 = 0, so u + v is in H.",
        "Scaling: if v has sum 0, then cv has sum c · 0 = 0, so cv is in H.",
        "All three conditions hold, so H is a subspace. It is the null space of the 1 × 3 matrix [1 1 1]."
      ] },
      { title: "The first quadrant", problem: "Is H = {(x, y) : x ≥ 0 and y ≥ 0} a subspace of ℝ²?", steps: [
        "It contains (0, 0), and the sum of two vectors with nonnegative entries again has nonnegative entries, so the first two tests pass.",
        "Scaling fails: (1, 1) is in H, but (−1)(1, 1) = (−1, −1) is not.",
        "One failed condition is enough, so H is not a subspace."
      ] },
      { title: "A plane that misses the origin", problem: "Is S = {(x, y, z) : x + y + z = 1} a subspace of ℝ³?", steps: [
        "Test the zero vector: 0 + 0 + 0 = 0, which is not 1, so (0, 0, 0) is not in S.",
        "The zero test fails, so S is not a subspace.",
        "It is a shifted copy of a subspace: S = (1, 0, 0) + N([1 1 1]), a particular solution plus the plane x + y + z = 0."
      ] }
    ],
    quiz: [
      { question: "Which condition is part of the subspace test?", options: ["It is a finite set", "All of its entries are positive", "It contains exactly one nonzero vector", "It contains the zero vector"], answer: 3, difficulty: "easy", explanation: "The test is: contains 0, closed under addition, closed under scalar multiplication. The other statements are not required." },
      { question: "Which of these is a subspace of ℝ²?", options: ["{(x, y) : y = 3x + 1}", "{(x, y) : y = 3x}", "{(x, y) : x ≥ 0}", "{(x, y) : x² + y² = 1}"], answer: 1, difficulty: "easy", explanation: "The line y = 3x passes through the origin and is closed under addition and scaling. The line y = 3x + 1 misses the origin, the half-plane is not closed under negative scaling, and the circle is not closed under either operation." },
      { question: "Is {(x, y, z) : x = 2z} a subspace of ℝ³?", options: ["Yes: it contains 0 and is closed under addition and scaling", "No: it does not contain the zero vector of ℝ³", "No: it is not closed under scalar multiplication", "No: it is not closed under vector addition"], answer: 0, difficulty: "medium", explanation: "The zero vector satisfies 0 = 2·0. If x = 2z for two vectors, it holds for their sum and for any multiple. The set is a plane through the origin." },
      { question: "Which of these sets fails the subspace test in ℝ²?", options: ["The x-axis alone, a line through the origin", "The set containing only the zero vector (0, 0)", "The x-axis together with the y-axis", "The whole plane ℝ² with all of its vectors"], answer: 2, difficulty: "medium", explanation: "(1, 0) is on the x-axis and (0, 1) is on the y-axis, but their sum (1, 1) lies on neither, so the union is not closed under addition." },
      { question: "For b ≠ 0, the solution set of a consistent system Ax = b is…", options: ["a shifted copy of N(A), and not a subspace", "a subspace equal to N(A), since both come from A", "a subspace equal to C(A), the column space", "always empty, because b is not the zero vector"], answer: 0, difficulty: "hard", explanation: "If x_p solves the system, the solutions are x_p + N(A). Since A·0 = 0 ≠ b, the zero vector is not a solution, so the set fails the subspace test." },
      { question: "A is a 3 × 4 matrix. N(A) is a subspace of which space?", options: ["ℝ⁴", "ℝ³", "ℝ¹²", "ℝ⁷"], answer: 0, difficulty: "hard", explanation: "Ax is defined for x with 4 entries, so null-space vectors live in ℝ⁴. The column space C(A) lives in ℝ³ instead." }
    ]
  },
  {
    id: "linear-independence", rank: 7, title: "Linear Independence", minutes: 16,
    description: "Decide when a set of vectors has redundancy, using combinations and pivots.",
    objective: "State the definition of linear independence, test independence with row reduction, and use the quick facts about zero vectors, small sets and sets with more than n vectors in ℝⁿ.",
    body: [
      "Vectors v₁, …, v_k are linearly independent if the only way to combine them to get the zero vector is with all weights zero: c₁v₁ + … + c_kv_k = 0 forces c₁ = … = c_k = 0. If some other choice of weights gives zero, the set is linearly dependent. Dependence means redundancy: some vector can be written as a combination of the others and removed without changing the span.",
      "To test a set, place the vectors as the columns of a matrix A. Then c₁v₁ + … + c_kv_k = 0 is exactly the system Ac = 0. The vectors are independent when this has only the solution c = 0, which happens exactly when every column of A is a pivot column, that is, rank A = k and there are no free variables. If a free variable exists, a nonzero solution gives an explicit dependence relation.",
      "Several quick facts save work. Any set containing the zero vector is dependent. Two vectors are dependent exactly when one is a multiple of the other. A single nonzero vector is independent. More than n vectors in ℝⁿ are always dependent, because a matrix with more columns than rows has a free variable. And n vectors in ℝⁿ are independent exactly when the n × n matrix with those columns is invertible.",
      "Independence concerns the whole set, not pairs. The vectors (1, 0), (0, 1) and (1, 1) are pairwise non-parallel, yet they are dependent because (1, 1) = (1, 0) + (0, 1). Always test the full set together, either by solving Ac = 0 or by checking whether one vector lies in the span of the others.",
      "Independence is the second half of the idea of a basis, which is the next lesson. A spanning set tells you that you have enough vectors. An independent set tells you that none is wasted. A set that does both gives every vector in the space one and only one description, which is what makes coordinates well defined."
    ],
    formulas: [
      { label: "Definition", text: "c₁v₁ + … + c_kv_k = 0 implies c₁ = c₂ = … = c_k = 0" },
      { label: "Matrix test", text: "Columns of A are independent ⇔ N(A) = {0} ⇔ rank A = number of columns" },
      { label: "Size bound", text: "Any k > n vectors in ℝⁿ are linearly dependent" },
      { label: "Square case", text: "n vectors in ℝⁿ are independent ⇔ the n × n matrix with these columns is invertible" },
      { label: "Redundancy", text: "If the set is dependent, some v_j lies in the span of the others, and removing it leaves the span unchanged" }
    ],
    examples: [
      { title: "An independent set", problem: "Are v₁ = (1, 2, 3), v₂ = (0, 1, 4) and v₃ = (0, 0, 5) independent?", steps: [
        "Solve c₁v₁ + c₂v₂ + c₃v₃ = 0 componentwise. The first component gives c₁ = 0.",
        "The second component gives 2c₁ + c₂ = 0, so c₂ = 0.",
        "The third component gives 3c₁ + 4c₂ + 5c₃ = 0, so c₃ = 0.",
        "Only the trivial combination works, so the vectors are independent (the matrix has three pivots)."
      ] },
      { title: "A dependent set", problem: "Are v₁ = (1, 2, 1), v₂ = (2, 1, 0) and v₃ = (4, 5, 2) independent?", steps: [
        "Put them in the columns of A = [[1, 2, 4], [2, 1, 5], [1, 0, 2]] and row reduce.",
        "R₂ → R₂ − 2R₁ gives (0, −3, −3) and R₃ → R₃ − R₁ gives (0, −2, −2). Scale R₂ by −1/3 to get (0, 1, 1), then R₃ → R₃ + 2R₂ gives (0, 0, 0). Finally R₁ → R₁ − 2R₂ gives (1, 0, 2).",
        "The RREF is [[1, 0, 2], [0, 1, 1], [0, 0, 0]]. Column 3 has no pivot, so there is a free variable and the set is dependent.",
        "Set the free variable x₃ = 1: x₁ = −2 and x₂ = −1. So −2v₁ − v₂ + v₃ = 0, i.e. v₃ = 2v₁ + v₂. Check: 2(1, 2, 1) + (2, 1, 0) = (4, 5, 2)."
      ] },
      { title: "A parameter in the vectors", problem: "For which values of k are (1, 2) and (3, k) linearly independent?", steps: [
        "Two vectors are dependent exactly when one is a multiple of the other.",
        "(3, k) = 3(1, 2) = (3, 6) only when k = 6. For k = 6 the vectors are dependent.",
        "So the vectors are independent for every k ≠ 6."
      ] }
    ],
    quiz: [
      { question: "Vectors v₁, …, v_k are linearly independent if…", options: ["none of the vectors is the zero vector", "the vectors are pairwise perpendicular to each other", "the only solution of c₁v₁ + … + c_kv_k = 0 is all cᵢ = 0", "the vectors together span the whole space ℝⁿ"], answer: 2, difficulty: "easy", explanation: "That is the definition. Having no zero vector is necessary but not enough, perpendicular nonzero vectors are independent but independence does not require it, and spanning is a different property." },
      { question: "Any set of 4 vectors in ℝ³ is…", options: ["linearly independent", "a basis of ℝ³", "always contained in a line", "linearly dependent"], answer: 3, difficulty: "easy", explanation: "A 3 × 4 matrix has rank at most 3, so at least one column has no pivot and gives a free variable. Hence the columns are dependent." },
      { question: "Are (1, 2) and (2, 4) linearly independent?", options: ["Yes, because neither is the zero vector", "No, because (2, 4) = 2(1, 2)", "Yes, because they have different entries", "Only if they are perpendicular"], answer: 1, difficulty: "medium", explanation: "One vector is a multiple of the other, so 2(1, 2) − (2, 4) = 0 is a nontrivial relation and the pair is dependent." },
      { question: "Which set is linearly independent?", options: ["{(1, 0, 0), (0, 1, 0), (1, 1, 0)}", "{(1, 2, 3), (2, 4, 6)}", "{(1, 0, 0), (0, 0, 0)}", "{(1, 1, 0), (0, 1, 1), (1, 0, 1)}"], answer: 3, difficulty: "medium", explanation: "For a(1, 1, 0) + b(0, 1, 1) + c(1, 0, 1) = 0 we get a + c = 0, a + b = 0 and b + c = 0, which forces a = b = c = 0. The other sets are dependent: in the first the third vector is the sum of the first two, the second has parallel vectors, and the third contains the zero vector." },
      { question: "The columns of a 5 × 3 matrix A are independent. Which statement is true?", options: ["rank A = 3 and Ax = 0 has only x = 0", "rank A = 5, one pivot for each row", "Ax = b is solvable for every b in ℝ⁵", "A has a free variable in some column"], answer: 0, difficulty: "hard", explanation: "Independent columns means a pivot in each of the 3 columns, so the rank is 3 and there are no free variables. The rank cannot be 5 with only 3 columns, and the columns span only a 3-dimensional subspace of ℝ⁵." },
      { question: "The vectors (1, 1, 1), (1, 2, 3) and (1, 3, k) are dependent exactly when k equals…", options: ["5", "4", "6", "3"], answer: 0, difficulty: "hard", explanation: "Notice 2(1, 2, 3) − (1, 1, 1) = (1, 3, 5). So when k = 5 the third vector is a combination of the first two and the set is dependent. For any other k, (1, 3, k) is not in their span." }
    ]
  },
  {
    id: "basis-dimension", rank: 7, title: "Basis, Dimension & Coordinates", minutes: 18,
    description: "Describe a subspace with a basis, measure it with its dimension, and compute coordinates.",
    objective: "Define a basis, compute coordinates relative to a basis, state and use the dimension theorem, and find bases for the column space and null space of a matrix.",
    body: [
      "A basis of a subspace H is a set of vectors that is linearly independent and spans H. Spanning supplies enough vectors to reach everything in H, and independence makes sure none is redundant. The standard basis e₁, …, eₙ of ℝⁿ (columns of the identity matrix) is the simplest example, but a subspace has infinitely many bases.",
      "The main benefit of a basis is unique description. If b₁, …, b_k is a basis of H, every x in H can be written in exactly one way as x = c₁b₁ + … + c_kb_k. The weights (c₁, …, c_k) are the coordinates of x relative to the basis, written [x]_B. Finding them means solving a linear system, and uniqueness follows from independence.",
      "All bases of a subspace contain the same number of vectors, and that number is its dimension, dim H. So dim ℝⁿ = n, a plane through the origin has dimension 2, a line has dimension 1 and {0} has dimension 0. In a k-dimensional space, any k independent vectors automatically form a basis, any k spanning vectors automatically form a basis, more than k vectors are dependent, and fewer than k cannot span.",
      "Two bases come straight from row reduction. For the column space C(A), take the pivot columns of the original matrix A (not of its RREF); their number is rank A, so dim C(A) = rank A. For the null space N(A), the special solutions, one per free variable, form a basis, so dim N(A) = n − rank A. Adding the two gives rank A + dim N(A) = n, the rank–nullity relation developed in the next sequence.",
      "Common errors: a basis must consist of vectors in the subspace itself; the pivot columns of the RREF generally do not lie in C(A), so go back to the original columns; and the basis is not unique, so two correct answers may look different. A good check is that the number of vectors you found matches the dimension you expect."
    ],
    formulas: [
      { label: "Basis", text: "b₁, …, b_k form a basis of H if they are linearly independent and span H" },
      { label: "Coordinates", text: "x = c₁b₁ + … + c_kb_k, written [x]_B = (c₁, …, c_k); the coordinates are unique" },
      { label: "Dimension", text: "dim H = the number of vectors in any basis of H" },
      { label: "Column and null space", text: "dim C(A) = rank A;   dim N(A) = n − rank A for an m × n matrix A" },
      { label: "Rank–nullity", text: "rank A + dim N(A) = n" }
    ],
    examples: [
      { title: "A basis for a plane", problem: "Find a basis and the dimension of H = {(x, y, z) : x + y + z = 0}.", steps: [
        "Solve for the pivot variable: x = −y − z, with y = s and z = t free.",
        "Then (x, y, z) = s(−1, 1, 0) + t(−1, 0, 1), so these two vectors span H.",
        "They are independent because neither is a multiple of the other.",
        "So {(−1, 1, 0), (−1, 0, 1)} is a basis and dim H = 2."
      ] },
      { title: "Coordinates in a basis", problem: "Let B = {(1, 1), (1, −1)} and x = (5, 1). Find [x]_B.", steps: [
        "Solve c₁(1, 1) + c₂(1, −1) = (5, 1), which gives c₁ + c₂ = 5 and c₁ − c₂ = 1.",
        "Adding the equations gives 2c₁ = 6, so c₁ = 3 and c₂ = 2.",
        "[x]_B = (3, 2). Check: 3(1, 1) + 2(1, −1) = (5, 1)."
      ] },
      { title: "Bases for C(A) and N(A)", problem: "For A = [[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, 1, 4]], find a basis for each of C(A) and N(A).", steps: [
        "Row reduce: R₂ → R₂ − 2R₁ gives (0, 0, 1, 1) and R₃ → R₃ − 3R₁ gives (0, 0, 1, 1); then R₃ → R₃ − R₂ gives a zero row. RREF = [[1, 2, 0, 1], [0, 0, 1, 1], [0, 0, 0, 0]].",
        "The pivot columns are 1 and 3, so the rank is 2. A basis for C(A) is the original columns (1, 2, 3) and (0, 1, 1).",
        "The free variables are x₂ = s and x₄ = t. Then x₁ = −2s − t and x₃ = −t, so the special solutions are (−2, 1, 0, 0) and (−1, 0, −1, 1), a basis for N(A).",
        "Check rank–nullity: rank 2 + nullity 2 = 4 columns. Also A(−1, 0, −1, 1) = (−1 + 1, −2 − 1 + 3, −3 − 1 + 4) = (0, 0, 0)."
      ] }
    ],
    quiz: [
      { question: "A basis of a subspace H is a set of vectors that is…", options: ["linearly independent only", "spanning only", "perpendicular and of length 1", "linearly independent and spans H"], answer: 3, difficulty: "easy", explanation: "A basis needs both properties: enough vectors to span H and no redundancy. Perpendicular unit vectors are a special kind of basis, not the definition." },
      { question: "What is the dimension of a plane through the origin in ℝ³?", options: ["3", "1", "0", "2"], answer: 3, difficulty: "easy", explanation: "Such a plane has a basis of two independent vectors, so its dimension is 2." },
      { question: "With basis B = {(1, 0), (1, 1)} and x = (3, 2), what is [x]_B?", options: ["(3, 2)", "(2, 1)", "(1, 2)", "(2, 2)"], answer: 2, difficulty: "medium", explanation: "Solve c₁(1, 0) + c₂(1, 1) = (3, 2). The second entry gives c₂ = 2, then c₁ + 2 = 3 gives c₁ = 1." },
      { question: "A is 4 × 6 with rank 3. What is dim N(A)?", options: ["2", "4", "6", "3"], answer: 3, difficulty: "medium", explanation: "Nullity = number of columns − rank = 6 − 3 = 3." },
      { question: "To build a basis for C(A) from pivot columns, you should take the pivot columns of…", options: ["the RREF of A", "the original matrix A", "the rows of A", "the special solutions of Ax = 0"], answer: 1, difficulty: "hard", explanation: "Row operations change the column space, so the columns of the RREF generally do not lie in C(A). The pivot positions tell you which original columns to keep." },
      { question: "Which statement about three vectors in ℝ³ is true?", options: ["If they are linearly independent, they form a basis of ℝ³", "They always span ℝ³, whatever the vectors are", "They are always linearly dependent in ℝ³", "They form a basis only if they are mutually perpendicular"], answer: 0, difficulty: "hard", explanation: "ℝ³ has dimension 3, so any 3 independent vectors automatically span it and form a basis. Dependent triples do exist, and perpendicularity is not required." }
    ]
  }
];
