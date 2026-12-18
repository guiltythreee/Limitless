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
 * Coverage ledger for original Limitless material. The listed books are scope
 * references only; Limitless does not reproduce their prose or problems.
 * "Starter" means a first authored lesson with graded questions exists, not that
 * the area is exhaustively covered.
 */
export const coverageAreas: CoverageArea[] = [
  { id: "vectors-linear-combinations", lessonIds: ["vectors-linear-combinations"], area: "Vectors, linear combinations and span", scope: "Vectors in ℝⁿ, linear combinations, span, dot product and length", references: "Strang, Introduction to Linear Algebra (ch. 1); Lay, Linear Algebra and Its Applications (ch. 1)", pathways: ["Foundations"], status: "starter", acceptance: "Form linear combinations, decide membership in a span, use dot products for length and perpendicularity." },
  { id: "linear-systems", lessonIds: ["linear-systems"], area: "Linear systems and elimination", scope: "Ax = b, row and column pictures, row operations, solution outcomes", references: "Strang (ch. 2); Lay (ch. 1)", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Solve small systems by elimination and classify them as inconsistent, unique or infinite." },
  { id: "row-reduction-solution-sets", lessonIds: ["row-reduction-solution-sets"], area: "Row reduction, rank and solution sets", scope: "Echelon forms, RREF, pivots, free variables, parametric solutions", references: "Strang (ch. 3); Lay (ch. 1)", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Compute RREF and rank, and write general solutions in parametric vector form." },
  { id: "matrix-algebra", lessonIds: ["matrix-algebra"], area: "Matrix algebra and composition", scope: "Products, shapes, composition, transpose, non-commutativity", references: "Strang (ch. 2); Axler, Linear Algebra Done Right (ch. 3)", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Check dimensions, compute products, apply transpose and zero-divisor facts." },
  { id: "inverses", lessonIds: ["inverses"], area: "Inverses and invertibility", scope: "Inverse definition, Gauss–Jordan, 2 × 2 formula, product rule", references: "Strang (ch. 2); Lay (ch. 2)", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Invert small matrices, test invertibility and apply (AB)⁻¹ = B⁻¹A⁻¹." },
  { id: "lu-elementary", lessonIds: ["lu-elementary"], area: "Elementary matrices and LU factorization", scope: "Row operations as matrices, A = LU, forward and back substitution, pivoting", references: "Strang (ch. 2); Trefethen and Bau, Numerical Linear Algebra (lectures 20–21)", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Build L and U from multipliers and use them to solve systems." },
  { id: "vector-spaces-basis-dimension", lessonIds: ["subspaces", "linear-independence", "basis-dimension"], area: "Vector spaces, independence, basis and dimension", scope: "Subspaces, linear independence, spanning sets, basis and dimension", references: "Strang (ch. 3); Axler (ch. 2)", pathways: ["Foundations"], status: "starter", acceptance: "Test independence, find bases and dimensions of subspaces." },
  { id: "four-fundamental-subspaces-linear-maps", lessonIds: ["four-subspaces", "rank-nullity", "linear-maps"], area: "Four fundamental subspaces and linear maps", scope: "Column space, null space, row space, left null space, rank–nullity, change of basis", references: "Strang (ch. 3); Axler (ch. 3)", pathways: ["Foundations"], status: "starter", acceptance: "Describe all four subspaces of a matrix and apply rank–nullity." },
  { id: "orthogonality-projections-least-squares", lessonIds: ["orthogonality", "projections", "least-squares"], area: "Orthogonality, projections and least squares", scope: "Orthogonal subspaces, projections, normal equations, regression", references: "Strang (ch. 4); Lay (ch. 6)", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Project onto subspaces and solve least-squares problems." },
  { id: "determinants-qr-factorization", lessonIds: ["determinants", "cofactors-cramer", "gram-schmidt-qr"], area: "Determinants and QR factorization", scope: "Determinant properties, cofactors, Gram–Schmidt, QR", references: "Strang (ch. 5 and 4); Trefethen and Bau (lectures 7–10)", pathways: ["Foundations", "Computation"], status: "starter", acceptance: "Compute determinants by elimination and orthogonalise a basis." },
  { id: "eigenvalues-diagonalization", lessonIds: ["eigenvalues-eigenvectors", "diagonalization", "powers-markov"], area: "Eigenvalues and diagonalization", scope: "Characteristic polynomial, eigenvectors, diagonalization, matrix powers", references: "Strang (ch. 6); Axler (ch. 5)", pathways: ["Foundations"], status: "starter", acceptance: "Diagonalise a matrix and use it to compute powers." },
  { id: "symmetric-positive-definite", lessonIds: [], area: "Symmetric matrices and positive definiteness", scope: "Spectral theorem, quadratic forms, positive definite matrices, Cholesky", references: "Strang (ch. 6–7); Horn and Johnson, Matrix Analysis", pathways: ["Foundations", "Computation"], status: "planned", acceptance: "Apply the spectral theorem and test positive definiteness." },
  { id: "svd-low-rank-approximation", lessonIds: [], area: "SVD and low-rank approximation", scope: "Singular value decomposition, pseudoinverse, principal components", references: "Strang (ch. 7); Trefethen and Bau (lectures 4–5)", pathways: ["Computation"], status: "planned", acceptance: "Compute and interpret an SVD and a best low-rank approximation." },
  { id: "quant-finance-data-applications", lessonIds: [], area: "Applications to quant finance and data", scope: "Regression, covariance matrices, Markov chains, portfolio linear algebra", references: "Strang (applications); Zhou, A Practical Guide to Quantitative Finance Interviews", pathways: ["Computation"], status: "planned", acceptance: "Apply linear algebra to regression, covariance and Markov-chain problems." },
];
