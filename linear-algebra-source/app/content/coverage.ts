export type CoverageStatus = "expanded" | "starter" | "planned";
export type CoverageArea = {
  /** Stable source-owned ID used by Studies and curriculum evidence. */
  id: string;
  /** Canonical navigation parent for each lesson; a lesson appears in exactly one area. */
  lessonIds: string[];
  area: string;
  /** What the area is meant to cover (scope), in Limitless's own words. */
  scope: string;
  /** Suggested reading used only to guide topic selection and sequencing. */
  references: string;
  pathways: string[];
  status: CoverageStatus;
  acceptance: string;
};

/**
 * Coverage ledger for original Limitless material. Reference titles only guide scope; their editions and
 * sections have not been inspected or verified here, so no chapter or lecture numbers are claimed.
 * The listed books are scope
 * references only; Limitless does not reproduce their prose or problems.
 * "Starter" means a first authored lesson with graded questions exists, not that
 * the area is exhaustively covered.
 */
export const coverageAreas: CoverageArea[] = [
  { id: "vectors-linear-combinations", lessonIds: ["vectors-linear-combinations"], area: "Vectors, linear combinations and span", scope: "Vectors in ℝⁿ, linear combinations, span, dot product and length", references: "Strang, Introduction to Linear Algebra; Lay, Linear Algebra and Its Applications", pathways: ["Foundations"], status: "starter", acceptance: "Form linear combinations, decide membership in a span, use dot products for length and perpendicularity." },
  { id: "linear-systems", lessonIds: ["linear-systems"], area: "Linear systems and elimination", scope: "Ax = b, row and column pictures, row operations, solution outcomes", references: "Strang; Lay", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Solve small systems by elimination and classify them as inconsistent, unique or infinite." },
  { id: "row-reduction-solution-sets", lessonIds: ["row-reduction-solution-sets"], area: "Row reduction, rank and solution sets", scope: "Echelon forms, RREF, pivots, free variables, parametric solutions", references: "Strang; Lay", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Compute RREF and rank, and write general solutions in parametric vector form." },
  { id: "matrix-algebra", lessonIds: ["matrix-algebra"], area: "Matrix algebra and composition", scope: "Products, shapes, composition, transpose, non-commutativity", references: "Strang; Axler, Linear Algebra Done Right", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Check dimensions, compute products, apply transpose and zero-divisor facts." },
  { id: "inverses", lessonIds: ["inverses"], area: "Inverses and invertibility", scope: "Inverse definition, Gauss–Jordan, 2 × 2 formula, product rule", references: "Strang; Lay", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Invert small matrices, test invertibility and apply (AB)⁻¹ = B⁻¹A⁻¹." },
  { id: "lu-elementary", lessonIds: ["lu-elementary"], area: "Elementary matrices, LU factorization and numerical stability", scope: "Row operations as matrices, A = LU and PA = LU, forward/back substitution, partial pivoting, condition numbers, backward stability, residual versus forward error, and structure-aware solver choice", references: "Strang; Trefethen and Bau, Numerical Linear Algebra; The Quant Prep, 03-Linear-Algebra-and-Optimization/06-Numerical-Linear-Algebra.md (MIT, commit 2df12ba64e4a280e75793216a9dc883a783a9355; selected topic cross-check)", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Build and reuse L/U factors, explain why pivoting is needed, distinguish conditioning from algorithmic stability, interpret a small residual on an ill-conditioned system, and choose a factorization appropriate to the system structure." },
  { id: "vector-spaces-basis-dimension", lessonIds: ["subspaces", "linear-independence", "basis-dimension"], area: "Vector spaces, independence, basis and dimension", scope: "Subspaces, linear independence, spanning sets, basis and dimension", references: "Strang; Axler", pathways: ["Foundations"], status: "starter", acceptance: "Test independence, find bases and dimensions of subspaces." },
  { id: "four-fundamental-subspaces-linear-maps", lessonIds: ["four-subspaces", "rank-nullity", "linear-maps"], area: "Four fundamental subspaces and linear maps", scope: "Column space, null space, row space, left null space, rank–nullity, change of basis", references: "Strang; Axler", pathways: ["Foundations"], status: "starter", acceptance: "Describe all four subspaces of a matrix and apply rank–nullity." },
  { id: "orthogonality-projections-least-squares", lessonIds: ["orthogonality", "projections", "least-squares"], area: "Orthogonality, projections and least squares", scope: "Orthogonal subspaces, projections, normal equations, regression", references: "Strang; Lay", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Project onto subspaces and solve least-squares problems." },
  { id: "determinants-qr-factorization", lessonIds: ["determinants", "cofactors-cramer", "gram-schmidt-qr"], area: "Determinants and QR factorization", scope: "Determinant properties, cofactors, Gram–Schmidt, QR", references: "Strang; Trefethen and Bau", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Compute determinants by elimination and orthogonalise a basis." },
  { id: "eigenvalues-diagonalization", lessonIds: ["eigenvalues-eigenvectors", "diagonalization", "powers-markov"], area: "Eigenvalues and diagonalization", scope: "Characteristic polynomial, eigenvectors, diagonalization, matrix powers", references: "Strang; Axler", pathways: ["Foundations"], status: "starter", acceptance: "Diagonalise a matrix and use it to compute powers." },
  { id: "symmetric-positive-definite", lessonIds: ["spectral-theorem", "quadratic-forms-definiteness", "covariance-cholesky"], area: "Symmetric matrices and positive definiteness", scope: "Spectral theorem, quadratic forms, positive definite matrices, Cholesky", references: "Strang; Horn and Johnson, Matrix Analysis", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Apply the spectral theorem and test positive definiteness." },
  { id: "svd-low-rank-approximation", lessonIds: ["svd", "low-rank-approximation", "pca-pseudoinverse"], area: "SVD and low-rank approximation", scope: "Singular value decomposition, pseudoinverse, principal components", references: "Strang; Trefethen and Bau", pathways: ["Computation"], status: "starter", acceptance: "Compute and interpret an SVD and a best low-rank approximation." },
  { id: "quant-finance-data-applications", lessonIds: ["ols-regression", "covariance-portfolios", "absorbing-chains-pagerank"], area: "Applications to quant finance and data", scope: "Regression, covariance matrices, Markov chains, portfolio linear algebra", references: "Strang", pathways: ["Computation"], status: "starter", acceptance: "Apply linear algebra to regression, covariance and Markov-chain problems." },
];
