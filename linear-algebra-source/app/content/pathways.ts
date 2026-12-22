export type PathwayId = "foundations" | "computation";

export type Pathway = {
  id: PathwayId;
  label: string;
  shortLabel: string;
  description: string;
  outcome: string;
  /** Ordered lesson IDs. A lesson may occur in several pathways; it is never duplicated. */
  lessonIds: string[];
};

/**
 * Intersecting learning routes over a single shared lesson catalogue.
 * Lesson IDs are stable so saved completion records and attempts keep resolving.
 */
export const pathways: Pathway[] = [
  {
    id: "foundations",
    label: "Linear Algebra Foundations",
    shortLabel: "Foundations",
    description: "Build the core vocabulary: vectors and span, linear systems, row reduction, matrix algebra, inverses and factorisation.",
    outcome: "Translate a problem into Ax = b, decide whether and how it can be solved, and describe the full solution set.",
    lessonIds: [
      "vectors-linear-combinations", "linear-systems", "row-reduction-solution-sets", "matrix-algebra", "inverses", "lu-elementary",
      "subspaces", "linear-independence", "basis-dimension",
      "four-subspaces", "rank-nullity", "linear-maps",
      "orthogonality", "projections", "least-squares",
      "determinants", "cofactors-cramer", "gram-schmidt-qr",
      "eigenvalues-eigenvectors", "diagonalization", "powers-markov",
      "spectral-theorem", "quadratic-forms-definiteness", "covariance-cholesky",
      "svd", "low-rank-approximation", "pca-pseudoinverse",
      "ols-regression", "covariance-portfolios", "absorbing-chains-pagerank"
    ]
  },
  {
    id: "computation",
    label: "Computation for Quant & Data Science",
    shortLabel: "Computation",
    description: "Focus on solving and fitting: elimination, rank, inverses, the LU factorization that numerical software relies on, least squares for regression, the QR factorization, and eigenvalue methods for dynamics and Markov chains.",
    outcome: "Solve systems the way numerical libraries do, reuse a factorization across many right-hand sides, and recognise singular or nearly singular matrices.",
    lessonIds: [
      "linear-systems", "row-reduction-solution-sets", "matrix-algebra", "inverses", "lu-elementary", "rank-nullity", "projections", "least-squares", "gram-schmidt-qr",
      "eigenvalues-eigenvectors", "diagonalization", "powers-markov",
      "quadratic-forms-definiteness", "covariance-cholesky",
      "svd", "low-rank-approximation", "pca-pseudoinverse",
      "ols-regression", "covariance-portfolios", "absorbing-chains-pagerank"
    ]
  }
];
