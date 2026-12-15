// Which Limitless Mathematics sections support each Quant Trading topic, and why.
// This file holds only the connections and the quant-specific reason. Titles and addresses are read at
// render time from the Studies catalogue (studies-catalog.js), so the Mathematics sections stay the one
// source of truth and nothing from them is copied here. `catalog: null` marks a mathematics area that has
// no Limitless section yet; it is shown as plain text, not a link.
export const MATH_AREAS = {
  probability: { catalog: "probability", role: "Probability theory and probabilistic reasoning" },
  statistics: { catalog: "statistics", role: "Statistical inference and data analysis" },
  calculus: { catalog: "calculus", role: "Continuous models and optimisation" },
  "linear-algebra": { catalog: "linear-algebra", role: "Portfolio mathematics and quantitative models" },
  "game-theory": { catalog: "game-theory", role: "Strategic interaction and information" },
  "logical-reasoning": { catalog: "logical-reasoning", role: "Structured reasoning under time pressure" },
  optimisation: { catalog: null, role: "Portfolio and strategy optimisation" },
  "stochastic-modelling": { catalog: null, role: "Stochastic processes and financial models" }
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
  "quant-interview-prep": [["probability", "The core of most interview problems."], ["logical-reasoning", "Clear step-by-step reasoning under time pressure."]]
};
