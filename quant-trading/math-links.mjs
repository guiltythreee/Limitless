// Which Limitless Mathematics sections support each Quant Trading topic, and why.
// This file holds stable IDs and the quant-specific reason for each link. The generated Studies
// reference projection resolves titles, routes and curriculum readiness from the owning registrations
// and academic taxonomy; this file never copies academic lesson content.
export const MATH_AREAS = {
  probability: {
    catalog: "probability",
    role: "Probability theory and probabilistic reasoning",
    ownerDisciplineId: "probability",
    canonicalContentId: "conditional",
  },
  statistics: {
    catalog: "statistics",
    role: "Statistical inference and data analysis",
    ownerDisciplineId: "statistics",
    canonicalContentId: "statistics-mean",
  },
  calculus: {
    catalog: "calculus",
    role: "Continuous models, rates of change and accumulation",
    ownerDisciplineId: "calculus",
    canonicalContentId: "derivatives",
  },
  "linear-algebra": {
    catalog: "linear-algebra",
    role: "Vectors, matrices and quantitative models",
    ownerDisciplineId: "linear-algebra",
    canonicalContentId: "matrix-algebra",
  },
  "game-theory": {
    catalog: "game-theory",
    role: "Strategic interaction and information",
    ownerDisciplineId: "game-theory",
    canonicalContentId: "game-theory-course",
  },
  "logical-reasoning": {
    catalog: "logical-reasoning",
    role: "Structured reasoning under time pressure",
    ownerDisciplineId: "logical-reasoning",
    canonicalContentId: "reasoning-course",
    purpose: "recommended",
  },
  guesstimation: {
    catalog: "guesstimation",
    role: "Fermi estimation and order-of-magnitude reasoning",
    ownerDisciplineId: "guesstimation",
    canonicalContentId: "guesstimation-course",
    purpose: "recommended",
  },
  optimisation: {
    catalog: null,
    role: "Portfolio and strategy optimisation",
    ownerDisciplineId: "calculus",
    canonicalContentId: "partials",
    purpose: "contextual",
  },
  "stochastic-modelling": {
    catalog: null,
    role: "Stochastic processes and financial models",
    ownerDisciplineId: "probability",
    canonicalContentId: "markov",
    purpose: "contextual",
  },
};

export const TOPIC_MATH_SUPPORT = {
  "calculus": [["calculus", "Derivatives, integrals and series are the language of every continuous model used later."]],
  "linear-algebra": [["linear-algebra", "Vectors, matrices and eigenvalues are the tools behind portfolios, regression and PCA."]],
  "real-analysis": [["calculus", "Gives the rigorous meaning of limits, convergence and integrals that the calculus course uses informally."]],
  "probability": [["probability", "Conditioning, expectation and distributions are the base of pricing, risk and interview problems."]],
  "combinatorics": [["probability", "Counting is how discrete probabilities, such as dice, cards and price paths, are computed."]],
  "game-theory": [["game-theory", "Equilibrium and information models explain adverse selection and bidding."]],
  "statistics": [["statistics", "Estimation and testing are how a trader decides whether a pattern in data is real."]],
  "mathematical-statistics": [["statistics", "The theory behind estimators and tests."], ["probability", "Distributions and limit theorems the theory is built on."]],
  "statistical-inference": [["statistics", "Confidence intervals and tests for judging a strategy's evidence."]],
  "multivariate-statistics": [["statistics", "Covariance and joint distributions across many assets."], ["linear-algebra", "Matrix methods such as PCA and covariance decomposition."]],
  "multivariable-calculus": [["calculus", "Gradients and Hessians drive optimisation and the Greeks of multi-factor models."]],
  "differential-equations": [["calculus", "Rates of change in time are the starting point of pricing equations."]],
  "optimization": [["optimisation", "The topic's own content; no separate Limitless section yet."], ["calculus", "Gradients and second-order conditions."], ["linear-algebra", "Quadratic programs and constraints in matrix form."]],
  "mathematical-modelling": [["calculus", "Turning a situation into equations."], ["optimisation", "Choosing parameters that fit or maximise something."]],
  "numerical-methods": [["linear-algebra", "Solving linear systems and eigenproblems on a computer."], ["calculus", "Numerical differentiation, integration and root finding."]],
  "scientific-python": [["linear-algebra", "Array and matrix operations."], ["statistics", "Summaries, distributions and tests in code."]],
  "stochastic-processes": [["probability", "Conditioning and expectation underpin Markov chains and random walks."], ["stochastic-modelling", "The topic's own content; no separate Limitless section yet."]],
  "regression": [["statistics", "Estimation, standard errors and diagnostics."], ["linear-algebra", "Least squares as a projection."]],
  "hypothesis-testing": [["statistics", "Tests, p-values and multiple-testing control for strategy claims."]],
  "time-series": [["statistics", "Autocorrelation, stationarity and forecasting."], ["probability", "Random processes observed over time."]],
  "econometrics": [["statistics", "Inference with economic data."], ["linear-algebra", "Matrix form of the models."]],
  "stochastic-modelling": [["stochastic-modelling", "The topic's own content; no separate Limitless section yet."], ["probability", "Distributions and conditioning."]],
  "monte-carlo-methods": [["probability", "Laws of large numbers justify simulation."], ["statistics", "Error bars on simulated estimates."]],
  "bayesian-statistics": [["probability", "Bayes' rule, priors and updating beliefs."], ["statistics", "Posterior inference and credible intervals."]],
  "statistical-learning": [["statistics", "Bias, variance and validation."], ["linear-algebra", "Features and weights as vectors."], ["optimisation", "Fitting models by minimising a loss."]],
  "stochastic-calculus": [["stochastic-modelling", "The topic's own content; no separate Limitless section yet."], ["calculus", "Ordinary calculus is what Itô calculus modifies."], ["probability", "Random variables and conditioning."]],
  "volatility-modelling": [["statistics", "Estimating variance from returns."], ["stochastic-modelling", "Stochastic volatility models."]],
  "factor-models-alpha": [["linear-algebra", "Exposures and covariance as matrices."], ["statistics", "Testing whether alpha is significant."]],
  "financial-machine-learning": [["statistics", "Overfitting and validation."], ["linear-algebra", "Feature matrices and decompositions."], ["optimisation", "Training as optimisation."]],
  "options-derivatives": [["calculus", "Greeks are derivatives of the price."], ["probability", "Risk-neutral expectation."], ["stochastic-modelling", "Price dynamics behind Black–Scholes."]],
  "fixed-income": [["calculus", "Duration and convexity are first and second derivatives of price in yield."]],
  "market-making": [["probability", "Fair value, Bayes updates and expected edge."], ["game-theory", "Quoting against better-informed traders."]],
  "market-microstructure": [["game-theory", "Adverse selection and information in order flow."], ["probability", "Arrival and fill models."]],
  "execution-transaction-costs": [["optimisation", "Trading schedules that balance impact and risk."], ["calculus", "Trade-off curves and their minima."]],
  "portfolio-optimization": [["linear-algebra", "Covariance matrices and the minimum-variance solution."], ["optimisation", "Constrained mean-variance optimisation."], ["statistics", "Estimation error in the inputs."]],
  "position-sizing-kelly": [["probability", "Growth rate of a repeated bet."], ["calculus", "Maximising expected log wealth."]],
  "backtesting": [["statistics", "Selection bias, multiple testing and the deflated Sharpe ratio."]],
  "risk-management": [["probability", "Tail probabilities and loss distributions."], ["statistics", "Estimating risk measures from data."]],
  "quant-interview-prep": [["probability", "The core of most interview problems."], ["logical-reasoning", "Clear step-by-step reasoning under time pressure."], ["guesstimation", "Practise reasoning to a sensible number and saying how sure you are, the skill behind quick size and rough-value questions."]],
  "autonomous-dealer": [
    ["probability", "Conditional expectation, distributions and Monte Carlo support fair-value, quote and adverse-selection decisions."],
    ["statistics", "Estimation, regression diagnostics, sampling uncertainty and multiple-testing control support strategy research."],
    ["linear-algebra", "Matrix algebra supports multi-product covariance and portfolio-risk representation."],
    ["game-theory", "Competitive RFQ allocation and asymmetric information make quote selection a strategic interaction."],
    ["optimisation", "Inventory-aware quoting and hedging are constrained decisions balancing expected edge and risk."],
    ["stochastic-modelling", "Random price paths, fill events and regime changes require stochastic-process reasoning."]
  ]
};

// Stable IDs of the exact foundational lessons used by each Quant topic. The owning
// discipline remains responsible for titles, lesson content and route resolution.
export const TOPIC_MATH_CONTENT_IDS = {
  // The full Quant Calculus course maps lesson-by-lesson to published Calculus
  // content. Its financial interpretations and projects remain in Quant.
  calculus: {
    calculus: ["limits", "continuity", "derivatives", "applications", "taylor", "integrals", "int-apps", "sequences"],
  },
  // The six currently published Linear Algebra lessons are referenced directly;
  // uncovered projection/eigen/SVD material remains in the Quant course.
  "linear-algebra": {
    "linear-algebra": [
      "vectors-linear-combinations",
      "linear-systems",
      "row-reduction-solution-sets",
      "matrix-algebra",
      "inverses",
      "lu-elementary",
    ],
  },
  "real-analysis": { calculus: "limits" },
  combinatorics: { probability: "counting" },
  "mathematical-statistics": { probability: "likelihood-estimation" },
  "statistical-inference": { probability: "confidence-hypothesis-tests" },
  "multivariate-statistics": { "linear-algebra": "matrix-algebra" },
  "multivariable-calculus": { calculus: "partials" },
  "differential-equations": { calculus: "odes" },
  optimization: { optimisation: "partials", calculus: "applications", "linear-algebra": "matrix-algebra" },
  "mathematical-modelling": { calculus: "applications", optimisation: "partials" },
  "numerical-methods": { "linear-algebra": "linear-systems", calculus: "integrals" },
  "scientific-python": { "linear-algebra": "matrix-algebra" },
  "stochastic-processes": { probability: "markov", "stochastic-modelling": "poisson-processes" },
  regression: { "linear-algebra": "linear-systems" },
  "time-series": { probability: "markov" },
  econometrics: { "linear-algebra": "matrix-algebra" },
  "stochastic-modelling": { "stochastic-modelling": "poisson-processes", probability: "distributions" },
  "monte-carlo-methods": { probability: "monte-carlo" },
  "bayesian-statistics": { probability: "bayesian-inference" },
  "statistical-learning": { "linear-algebra": "matrix-algebra", optimisation: "partials" },
  "stochastic-calculus": { "stochastic-modelling": "poisson-processes", calculus: "derivatives", probability: "martingales" },
  "volatility-modelling": { "stochastic-modelling": "markov" },
  "factor-models-alpha": { "linear-algebra": "matrix-algebra" },
  "financial-machine-learning": { "linear-algebra": "matrix-algebra", optimisation: "partials" },
  "options-derivatives": { calculus: "derivatives", probability: "expectation-variance", "stochastic-modelling": "markov" },
  "fixed-income": { calculus: "derivatives" },
  "market-making": { probability: "conditional" },
  "market-microstructure": { probability: "conditional" },
  "execution-transaction-costs": { optimisation: "partials", calculus: "derivatives" },
  "portfolio-optimization": { "linear-algebra": "matrix-algebra", optimisation: "partials" },
  "position-sizing-kelly": { probability: "expectation-variance", calculus: "derivatives" },
  backtesting: { probability: "confidence-hypothesis-tests" },
  "risk-management": { probability: "distributions" },
  "quant-interview-prep": { probability: "counting" },
  "autonomous-dealer": {
    probability: ["conditional", "expectation-variance", "monte-carlo", "markov"],
    statistics: ["statistics-chapter-02", "statistics-chapter-03", "statistics-chapter-04", "statistics-chapter-05"],
    "linear-algebra": "matrix-algebra",
    "game-theory": "game-theory-course",
    optimisation: "partials",
    "stochastic-modelling": "poisson-processes"
  },
};

// A route may expose a supporting prerequisite without being the canonical home
// of a topic's full mathematical curriculum.
export const TOPIC_MATH_REFERENCE_PURPOSES = {
  "real-analysis": { calculus: "contextual" },
  "mathematical-statistics": { probability: "contextual" },
  "statistical-inference": { probability: "contextual" },
  "multivariate-statistics": { "linear-algebra": "contextual" },
  optimization: { calculus: "contextual", "linear-algebra": "contextual" },
  "mathematical-modelling": { calculus: "contextual" },
  "numerical-methods": { "linear-algebra": "contextual", calculus: "contextual" },
  "scientific-python": { "linear-algebra": "contextual" },
  "stochastic-processes": { probability: "contextual" },
  regression: { "linear-algebra": "contextual" },
  "time-series": { probability: "contextual" },
  econometrics: { "linear-algebra": "contextual" },
  "stochastic-modelling": { probability: "contextual" },
  "monte-carlo-methods": { statistics: "contextual" },
  "bayesian-statistics": { statistics: "contextual" },
  "statistical-learning": { statistics: "contextual", "linear-algebra": "contextual" },
  "stochastic-calculus": {
    "stochastic-modelling": "contextual",
    calculus: "contextual",
    probability: "contextual",
  },
  "volatility-modelling": { "stochastic-modelling": "contextual" },
  "financial-machine-learning": {
    statistics: "contextual",
    "linear-algebra": "contextual",
  },
  "options-derivatives": { "stochastic-modelling": "contextual" },
  "execution-transaction-costs": { calculus: "contextual" },
  "autonomous-dealer": {
    probability: "contextual",
    statistics: "contextual",
    "linear-algebra": "contextual",
    "game-theory": "contextual",
    optimisation: "contextual",
    "stochastic-modelling": "contextual"
  },
};

// These are link labels only. The content and teaching remain in each owning course.
const MATH_CONTENT_LABELS = {
  conditional: "Conditional probability",
  "statistics-mean": "Statistics · Mean module",
  "statistics-chapter-02": "Statistics · Expectation, variance and covariance",
  "statistics-chapter-03": "Statistics · Sampling distributions and the CLT",
  "statistics-chapter-04": "Statistics · Point estimation",
  "statistics-chapter-05": "Statistics · Maximum likelihood estimation",
  derivatives: "Derivatives",
  "matrix-algebra": "Matrix algebra",
  "game-theory-course": "Game Theory workspace",
  "reasoning-course": "Logical Reasoning archive",
  "guesstimation-course": "Guesstimation (Fermi estimation)",
  partials: "Partial derivatives",
  markov: "Markov chains",
  limits: "Functions and limits",
  counting: "Counting",
  "likelihood-estimation": "Likelihood and estimation",
  "confidence-hypothesis-tests": "Confidence intervals and hypothesis tests",
  applications: "Applications of derivatives",
  odes: "Differential equations",
  "linear-systems": "Linear systems",
  integrals: "Definite and indefinite integrals",
  "poisson-processes": "Poisson processes",
  distributions: "Probability distributions",
  "monte-carlo": "Monte Carlo simulation",
  "bayesian-inference": "Bayesian inference",
  "martingales": "Martingales",
  "expectation-variance": "Expectation and variance",
  continuity: "Continuity",
  taylor: "Power and Taylor series",
  "int-apps": "Applications and improper integrals",
  sequences: "Sequences and series",
  "vectors-linear-combinations": "Vectors and linear combinations",
  "row-reduction-solution-sets": "Row reduction and solution sets",
  inverses: "Matrix inverses",
  "lu-elementary": "LU factorisation",
};


/**
 * Group topic references by their one canonical owner for compact stage-level
 * rendering. Content IDs remain independently addressable; only duplicate
 * presentations are collapsed. Multiple purposes/usage notes are preserved.
 */
export function groupQuantMathReferences(topicIds, referenceMap = {}) {
  const groups = new Map();
  for (const topicId of topicIds) {
    for (const reference of referenceMap[topicId] ?? []) {
      const ownerId = reference.ownerDisciplineId;
      if (!ownerId) continue;
      if (!groups.has(ownerId)) {
        groups.set(ownerId, {
          ownerDisciplineId: ownerId,
          ownerTitle: reference.ownerTitle,
          curriculumReadiness: reference.curriculumReadiness,
          links: [],
          usageNotes: [],
        });
      }
      const group = groups.get(ownerId);
      let link = group.links.find((item) => item.canonicalContentId === reference.canonicalContentId);
      if (!link) {
        link = {
          canonicalContentId: reference.canonicalContentId,
          label: reference.label || reference.canonicalContentId,
          route: reference.route ?? null,
          purposes: [],
        };
        group.links.push(link);
      }
      if (reference.purpose && !link.purposes.includes(reference.purpose)) {
        link.purposes.push(reference.purpose);
      }
      if (reference.usageNote && !group.usageNotes.includes(reference.usageNote)) {
        group.usageNotes.push(reference.usageNote);
      }
    }
  }
  return [...groups.values()];
}

export function referencesForQuantTopic(topicId) {
  return (TOPIC_MATH_SUPPORT[topicId] ?? []).flatMap(([area, usageNote]) => {
    const metadata = MATH_AREAS[area];
    if (!metadata?.ownerDisciplineId) return [];
    const selectedContentIds = TOPIC_MATH_CONTENT_IDS[topicId]?.[area] ?? metadata.canonicalContentId;
    const canonicalContentIds = Array.isArray(selectedContentIds) ? selectedContentIds : [selectedContentIds];
    return canonicalContentIds.filter(Boolean).map((canonicalContentId) => ({
      ownerDisciplineId: metadata.ownerDisciplineId,
      canonicalContentId,
      purpose: TOPIC_MATH_REFERENCE_PURPOSES[topicId]?.[area] ?? metadata.purpose ?? "canonical",
      label: MATH_CONTENT_LABELS[canonicalContentId] ?? metadata.role,
      usageNote,
    }));
  });
}
