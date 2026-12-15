// Quant Trading curriculum index shared by the browser workspace and Studies registry.
export const QUANT_TRADING_TOPICS = [
  {
    "id": "calculus",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "compare-overlap",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "calculus",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "∫",
    "title": "Single-variable Calculus",
    "summary": "Analyse continuous change, accumulation and the behaviour of single-variable functions.",
    "objective": "Use limits, derivatives and integrals to analyse rates of change, accumulation, approximation and optimisation in single-variable models.",
    "concepts": [
      "Limits, continuity and differentiability",
      "Differentiation rules, implicit differentiation and related rates",
      "Taylor series and local approximation",
      "Definite and indefinite integration; fundamental theorem of calculus",
      "Improper integrals, sequences and series"
    ],
    "focus": "Rates of change, integration, approximation, convergence and one-dimensional optimisation.",
    "prerequisites": "Algebra and trigonometry"
  },
  {
    "id": "linear-algebra",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "compare-overlap",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "linear-algebra",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "▦",
    "title": "Linear Algebra",
    "summary": "Work with vectors, matrices, transformations and high-dimensional data.",
    "objective": "Use matrix methods to understand linear models, covariance, dimensionality reduction and numerical optimisation.",
    "concepts": [
      "Vector spaces, bases and linear transformations",
      "Matrix factorisations: QR, LU and SVD",
      "Eigenvalues, eigenvectors and diagonalisation",
      "Inner products, projections and least squares",
      "Positive-definite matrices and covariance"
    ],
    "focus": "Matrix decompositions, projections, eigenstructure and numerical conditioning.",
    "prerequisites": "Algebra and calculus"
  },
  {
    "id": "real-analysis",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "real-analysis",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "ℝ",
    "title": "Real Analysis",
    "summary": "Build rigorous foundations for limits, continuity, convergence and integration.",
    "objective": "Understand the mathematical conditions behind convergence, approximation and optimisation results used in probability and quantitative research.",
    "concepts": [
      "Sequences, series and modes of convergence",
      "Continuity, compactness and uniform continuity",
      "Differentiation and Riemann integration",
      "Metric spaces and normed vector spaces",
      "Function sequences, uniform convergence and rigorous optimisation foundations"
    ],
    "focus": "Convergence, approximation guarantees and the assumptions behind advanced probability and optimisation.",
    "prerequisites": "Single-variable calculus and proof-based mathematics"
  },
  {
    "id": "probability",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "compare-overlap",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "probability",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "∿",
    "title": "Probability",
    "summary": "Model uncertainty and reason quantitatively about random outcomes.",
    "objective": "Translate uncertain situations into probability models, calculate expectations and conditional probabilities, and reason about distributions.",
    "concepts": [
      "Conditional probability, Bayes' theorem and independence",
      "Random variables, expectation, variance and covariance",
      "Discrete and continuous distributions",
      "Joint distributions, transformations and order statistics",
      "Concentration inequalities and limit theorems"
    ],
    "focus": "Expected value, conditional reasoning, distributions, tail events and probability puzzles.",
    "prerequisites": "Basic algebra and calculus"
  },
  {
    "id": "combinatorics",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "combinatorics",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "#",
    "title": "Combinatorics",
    "summary": "Count configurations and derive exact probabilities in finite spaces.",
    "objective": "Count structured outcomes without overcounting and recognise when symmetry or bijections simplify a problem.",
    "concepts": [
      "Permutations and combinations",
      "Inclusion–exclusion and pigeonhole principle",
      "Recurrences and generating functions",
      "Combinatorial probability and occupancy problems",
      "Graph counting and extremal arguments"
    ],
    "focus": "Counting arguments, bijections, inclusion–exclusion and discrete probability.",
    "prerequisites": "Algebra and elementary probability"
  },
  {
    "id": "game-theory",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "game-theory",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "♟",
    "title": "Game Theory & Decision-Making",
    "summary": "Reason about strategic interaction, incentives and decisions under uncertainty.",
    "objective": "Model a strategic situation as a game, find equilibria and optimal mixed strategies, and explain adverse selection and information asymmetry in market settings.",
    "concepts": [
      "Expected value, utility and risk aversion",
      "Zero-sum games, minimax and mixed strategies",
      "Nash equilibrium and best responses",
      "Auctions, information asymmetry and adverse selection (Akerlof, Glosten–Milgrom)",
      "Sequential games and backward induction"
    ],
    "focus": "Quoting against informed traders, auction and betting games, and the reasoning style used in trading interviews.",
    "prerequisites": "Probability and basic optimisation"
  },
  {
    "id": "statistics",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistics-subject",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "σ",
    "title": "Statistics",
    "summary": "Summarise data, quantify variability and understand estimators.",
    "objective": "Describe samples, estimate unknown quantities and understand the uncertainty attached to estimates.",
    "concepts": [
      "Descriptive statistics and exploratory data analysis",
      "Sampling distributions and standard errors",
      "Point estimation and estimator properties",
      "Bias–variance trade-off",
      "Resampling, bootstrap and robust statistics"
    ],
    "focus": "Sampling variability, estimation, robust summaries and uncertainty.",
    "prerequisites": "Probability and basic calculus"
  },
  {
    "id": "mathematical-statistics",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "mathematical-statistics",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "𝔼",
    "title": "Mathematical Statistics",
    "summary": "Develop the theory of estimators, sampling distributions and statistical decision-making.",
    "objective": "Derive and evaluate estimators using probability distributions, likelihoods and asymptotic theory; understand when statistical procedures are reliable.",
    "concepts": [
      "Sufficiency, completeness and exponential families",
      "Likelihood theory, score functions and Fisher information",
      "Method of moments and maximum likelihood",
      "Consistency, bias, efficiency and asymptotic normality",
      "Neyman–Pearson testing and likelihood-ratio tests"
    ],
    "focus": "Estimator derivations, finite-sample properties, asymptotic approximations and statistical efficiency.",
    "prerequisites": "Probability, calculus and linear algebra"
  },
  {
    "id": "statistical-inference",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistical-inference",
          "role": "canonical-home"
        },
        {
          "type": "academic-node",
          "id": "probability",
          "role": "supporting-foundation"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "∴",
    "title": "Statistical Inference",
    "summary": "Draw defensible conclusions about populations from finite samples.",
    "objective": "Construct confidence intervals, compare hypotheses and understand the assumptions behind statistical conclusions.",
    "concepts": [
      "Likelihood and maximum likelihood estimation",
      "Sufficiency and Fisher information",
      "Confidence intervals and coverage",
      "Bayesian inference and posterior distributions",
      "Multiple comparisons and false discovery"
    ],
    "focus": "Likelihood, uncertainty quantification, Bayesian reasoning and inference assumptions.",
    "prerequisites": "Probability and statistics"
  },
  {
    "id": "multivariate-statistics",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistics-subject",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "Σ",
    "title": "Multivariate Statistics",
    "summary": "Analyse joint variation and dependence across many variables.",
    "objective": "Model multivariate observations, estimate covariance structure and use dimension-reduction and dependence methods appropriately.",
    "concepts": [
      "Multivariate normal and elliptical distributions",
      "Covariance and correlation matrices; conditional distributions",
      "Wishart distribution and covariance estimation",
      "Principal component analysis and factor analysis",
      "Canonical correlation, discriminant analysis and dependence"
    ],
    "focus": "Cross-sectional dependence, factor structure, covariance estimation and dimensionality reduction.",
    "prerequisites": "Probability, mathematical statistics and linear algebra"
  },
  {
    "id": "multivariable-calculus",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "compare-overlap",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "calculus",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "∇",
    "title": "Multivariable Calculus",
    "summary": "Study functions of several variables and the geometry of high-dimensional change.",
    "objective": "Use partial derivatives, Jacobians, Hessians and multiple integrals to analyse multivariate models and constrained systems.",
    "concepts": [
      "Functions of several variables, level sets and limits",
      "Partial derivatives, gradients and directional derivatives",
      "Jacobian matrices, chain rule and coordinate transformations",
      "Hessian matrices, Taylor expansions and local curvature",
      "Multiple integrals, change of variables and Lagrange multipliers"
    ],
    "focus": "Gradient-based estimation, sensitivity analysis, covariance transformations and constrained optimisation.",
    "prerequisites": "Single-variable calculus and linear algebra"
  },
  {
    "id": "differential-equations",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "compare-overlap",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "calculus",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "ⅆ",
    "title": "Differential Equations",
    "summary": "Model the evolution of deterministic systems in continuous time.",
    "objective": "Solve and interpret ordinary differential equations and understand the role of differential equations in dynamic models.",
    "concepts": [
      "First- and higher-order ordinary differential equations",
      "Linear systems of ODEs and matrix exponentials",
      "Equilibria, stability and phase-plane analysis",
      "Boundary-value problems and numerical solution",
      "Partial differential equation foundations and diffusion equations"
    ],
    "focus": "Dynamic systems, continuous-time models and the deterministic equations underlying pricing and diffusion models.",
    "prerequisites": "Calculus, linear algebra and multivariable calculus"
  },
  {
    "id": "number-theory",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "number-theory",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "ℤ",
    "title": "Number Theory",
    "summary": "Build discrete mathematical fluency for algorithmic and interview problems.",
    "objective": "Recognise divisibility, modular structure and integer constraints in mathematical problems.",
    "concepts": [
      "Divisibility, gcd and Euclidean algorithm",
      "Modular arithmetic and congruences",
      "Prime numbers and factorisation",
      "Diophantine equations",
      "Modular inverses and elementary combinatorial number theory"
    ],
    "focus": "Modular arithmetic, gcd, integer reasoning and contest-style problems.",
    "prerequisites": "Algebra"
  },
  {
    "id": "optimization",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "optimization",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "⌁",
    "title": "Optimization",
    "summary": "Find the best feasible decision under objectives and constraints.",
    "objective": "Formulate optimisation problems, identify convex structure and choose appropriate numerical methods.",
    "concepts": [
      "Convex sets and convex functions",
      "Gradient descent and Newton methods",
      "Lagrange multipliers and KKT conditions",
      "Linear and quadratic programming",
      "Regularisation, constraints and duality"
    ],
    "focus": "Convexity, gradients, constraints, numerical solvers and model diagnostics.",
    "prerequisites": "Linear algebra and multivariable calculus"
  },
  {
    "id": "mathematical-modelling",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "mathematical-modelling",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Mathematical foundations",
    "symbol": "◇",
    "title": "Mathematical Modelling",
    "summary": "Turn a real-world question into explicit assumptions, equations and testable predictions.",
    "objective": "Build simplified mathematical representations, analyse their implications and validate them against observations.",
    "concepts": [
      "Model assumptions and dimensional analysis",
      "Deterministic and stochastic models",
      "Calibration and parameter estimation",
      "Sensitivity and scenario analysis",
      "Validation, overfitting and model risk"
    ],
    "focus": "Assumptions, model construction, calibration, validation and communicating limitations.",
    "prerequisites": "Calculus, probability and linear algebra"
  },
  {
    "id": "python",
    "placement": {
      "canonicalOwner": "undecided",
      "classification": "computing-foundation",
      "retention": "owner-undecided",
      "targetRefs": []
    },
    "group": "Computational foundations",
    "symbol": "Py",
    "title": "Python",
    "summary": "Use Python for research workflows, simulation and data analysis.",
    "objective": "Write reproducible scripts and research code that transforms data, runs experiments and communicates results.",
    "concepts": [
      "Core language, functions and data structures",
      "Iterators, generators and comprehensions",
      "Virtual environments, packaging and testing",
      "Profiling and vectorised computation",
      "Reproducible notebooks and experiment scripts"
    ],
    "focus": "Readable research code, testing, reproducibility and performance-aware workflows.",
    "prerequisites": "Programming fundamentals"
  },
  {
    "id": "scientific-python",
    "placement": {
      "canonicalOwner": "undecided",
      "classification": "computing-foundation",
      "retention": "owner-undecided",
      "targetRefs": []
    },
    "group": "Computational foundations",
    "symbol": "π",
    "title": "NumPy, Pandas & SciPy",
    "summary": "Build practical numerical and data-analysis workflows in Python.",
    "objective": "Load, clean, transform and analyse datasets while using vectorised numerical routines correctly.",
    "concepts": [
      "NumPy arrays, broadcasting and vectorisation",
      "Pandas indexing, joins, grouping and time data",
      "SciPy optimisation, statistics and distributions",
      "Missing data, data validation and efficient pipelines",
      "Plotting, diagnostics and reproducible analysis"
    ],
    "focus": "Array operations, data cleaning, numerical routines and robust research pipelines.",
    "prerequisites": "Python and basic statistics"
  },
  {
    "id": "cpp",
    "placement": {
      "canonicalOwner": "undecided",
      "classification": "computing-foundation",
      "retention": "owner-undecided",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "cs-cpp",
          "role": "proposed-home"
        }
      ]
    },
    "group": "Computational foundations",
    "symbol": "C+",
    "title": "C++",
    "summary": "Write efficient, correct code for performance-sensitive quantitative systems.",
    "objective": "Implement algorithms safely and understand the runtime costs of memory, allocation and abstraction.",
    "concepts": [
      "Modern C++ fundamentals and STL",
      "Value categories, RAII and resource ownership",
      "Templates, generics and standard algorithms",
      "Memory layout, cache locality and profiling",
      "Concurrency, atomics and performance measurement"
    ],
    "focus": "Modern C++, correctness, memory, profiling and performance engineering.",
    "prerequisites": "Programming fundamentals"
  },
  {
    "id": "data-structures-algorithms",
    "placement": {
      "canonicalOwner": "undecided",
      "classification": "computing-foundation",
      "retention": "owner-undecided",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "cs-algorithms-data-structures",
          "role": "proposed-home"
        }
      ]
    },
    "group": "Computational foundations",
    "symbol": "⌘",
    "title": "Data Structures & Algorithms",
    "summary": "Choose computational structures and algorithms with predictable complexity.",
    "objective": "Analyse time and space complexity and implement standard algorithmic techniques reliably.",
    "concepts": [
      "Arrays, hash tables, heaps and balanced trees",
      "Sorting, searching and binary search",
      "Graphs, shortest paths and spanning trees",
      "Dynamic programming and greedy algorithms",
      "Amortised analysis and complexity"
    ],
    "focus": "Algorithm design, complexity analysis, graph algorithms and dynamic programming.",
    "prerequisites": "C++ fundamentals"
  },
  {
    "id": "competitive-programming",
    "placement": {
      "canonicalOwner": "competitive-programming",
      "classification": "existing-pathway",
      "retention": "link-existing-pathway",
      "targetRefs": [
        {
          "type": "site-route",
          "id": "codeforces-red",
          "role": "existing-pathway",
          "route": "/codeforces-red/"
        }
      ]
    },
    "group": "Computational foundations",
    "symbol": "♜",
    "title": "Competitive Programming",
    "summary": "Develop speed and precision on unfamiliar algorithmic problems.",
    "objective": "Convert problem statements into formal models, derive efficient solutions and implement them under time constraints.",
    "concepts": [
      "Problem decomposition and invariant design",
      "Greedy proofs and constructive algorithms",
      "Dynamic programming and graph problem patterns",
      "Implementation discipline and edge-case testing",
      "Contest strategy and post-contest upsolving"
    ],
    "focus": "Consistent Div. 2 problem solving, editorial reconstruction and implementation quality.",
    "prerequisites": "C++ and data structures & algorithms"
  },
  {
    "id": "trading-systems-engineering",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Computational foundations",
    "symbol": "⚙",
    "title": "Trading Systems & Engineering",
    "summary": "Learn the engineering tools and architecture behind research and trading infrastructure.",
    "objective": "Work fluently in Linux and Git, move time-series data through SQL pipelines, and describe how a trading stack handles market data, signals, orders and risk with low latency.",
    "concepts": [
      "Linux shell, Git and reproducible environments",
      "SQL and time-series data pipelines",
      "TCP/UDP, market-data feeds and the FIX protocol",
      "Low-latency C++: cache effects, lock-free queues and profiling",
      "Trading-stack architecture, testing, logging and monitoring"
    ],
    "focus": "Quant developer and trader-developer roles, and any research code that must run reliably on real data.",
    "prerequisites": "Python or C++ fundamentals"
  },
  {
    "id": "numerical-methods",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "numerical-analysis",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Computational foundations",
    "symbol": "≈",
    "title": "Numerical Methods",
    "summary": "Approximate mathematical solutions while controlling numerical error.",
    "objective": "Understand stability, convergence and conditioning when computations use finite precision.",
    "concepts": [
      "Floating-point representation and rounding error",
      "Root finding and numerical optimisation",
      "Numerical integration and differentiation",
      "Linear-system solvers and iterative methods",
      "Monte Carlo estimation and variance reduction"
    ],
    "focus": "Numerical stability, error analysis, convergence and simulation.",
    "prerequisites": "Calculus, linear algebra and Python"
  },
  {
    "id": "stochastic-processes",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "stochastic-processes",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "↝",
    "title": "Stochastic Processes",
    "summary": "Model random systems evolving through time.",
    "objective": "Describe temporal dependence and transitions using stochastic-process models.",
    "concepts": [
      "Random walks and Markov chains",
      "Poisson processes and counting processes",
      "Martingales and stopping times",
      "Brownian motion and diffusion intuition",
      "Stationarity, autocorrelation and ergodicity"
    ],
    "focus": "Markov models, random walks, martingales and temporal dependence.",
    "prerequisites": "Probability, calculus and linear algebra"
  },
  {
    "id": "regression",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistics-subject",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "↗",
    "title": "Regression",
    "summary": "Estimate relationships and build interpretable predictive models.",
    "objective": "Fit and diagnose regression models while understanding assumptions and uncertainty.",
    "concepts": [
      "Simple and multiple linear regression",
      "Least squares and matrix formulation",
      "Regularisation: ridge and lasso",
      "Residual diagnostics and heteroskedasticity",
      "Logistic regression and generalised linear models"
    ],
    "focus": "Estimation, diagnostics, regularisation, leakage and out-of-sample performance.",
    "prerequisites": "Statistics and linear algebra"
  },
  {
    "id": "hypothesis-testing",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistical-inference",
          "role": "canonical-home"
        },
        {
          "type": "academic-node",
          "id": "probability",
          "role": "supporting-foundation"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "?",
    "title": "Hypothesis Testing",
    "summary": "Evaluate evidence without confusing noise for a real effect.",
    "objective": "Design statistical tests, quantify error rates and interpret results in the context of repeated experimentation.",
    "concepts": [
      "Null and alternative hypotheses",
      "Type I and Type II errors, power and sample size",
      "z, t, chi-square and non-parametric tests",
      "Multiple testing and false-discovery control",
      "Sequential testing and optional stopping"
    ],
    "focus": "Power, p-values, multiple testing, sequential decisions and practical significance.",
    "prerequisites": "Probability and statistical inference"
  },
  {
    "id": "time-series",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistics-subject",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "⌁",
    "title": "Time-Series Analysis",
    "summary": "Analyse sequential data with dependence, trends and changing regimes.",
    "objective": "Identify temporal structure and build forecasts or diagnostics without leaking future information.",
    "concepts": [
      "Autocorrelation and partial autocorrelation",
      "Stationarity, differencing and transformations",
      "AR, MA and ARIMA models",
      "Volatility models and regime changes",
      "Walk-forward validation and forecast evaluation"
    ],
    "focus": "Temporal dependence, stationarity, volatility and leakage-safe validation.",
    "prerequisites": "Statistics, regression and stochastic processes"
  },
  {
    "id": "econometrics",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistics-subject",
          "role": "supporting-foundation"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "ε",
    "title": "Econometrics",
    "summary": "Estimate economic and financial relationships from observational and time-dependent data.",
    "objective": "Choose appropriate econometric models, test their assumptions and distinguish predictive association from causal claims.",
    "concepts": [
      "Linear model assumptions and Gauss–Markov theory",
      "Endogeneity, instrumental variables and identification",
      "Heteroskedasticity, autocorrelation and robust standard errors",
      "Panel data, fixed effects and random effects",
      "Cointegration, error-correction models and volatility econometrics"
    ],
    "focus": "Return predictors, factor relationships, market data, volatility and robust inference under dependence.",
    "prerequisites": "Statistics, mathematical statistics, regression and time-series analysis"
  },
  {
    "id": "stochastic-modelling",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "stochastic-processes",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "𝒮",
    "title": "Stochastic Modelling",
    "summary": "Construct, calibrate and validate probabilistic models of evolving market phenomena.",
    "objective": "Translate a market or execution question into a stochastic model, estimate its parameters and assess its limitations against data.",
    "concepts": [
      "Model specification, state variables and transition dynamics",
      "Discrete-time stochastic models and regime-switching models",
      "Poisson and compound Poisson models for event arrivals",
      "Queueing models and order-flow intensity models",
      "Parameter calibration, diagnostics and model risk"
    ],
    "focus": "Price and volatility dynamics, order arrivals, execution uncertainty, regime changes and model calibration.",
    "prerequisites": "Probability, statistics and stochastic processes"
  },
  {
    "id": "monte-carlo-methods",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "compare-overlap",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "probability",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "⋯",
    "title": "Monte Carlo Methods & Simulation",
    "summary": "Use controlled random simulation to estimate quantities that are difficult to calculate analytically.",
    "objective": "Design reproducible simulations, quantify Monte Carlo error and reduce estimator variance efficiently.",
    "concepts": [
      "Pseudo-random number generation and sampling distributions",
      "Monte Carlo estimators, standard errors and convergence rates",
      "Variance reduction: antithetic variables, control variates and importance sampling",
      "Bootstrap, permutation and resampling simulations",
      "Quasi-Monte Carlo, Markov chain Monte Carlo and diagnostics"
    ],
    "focus": "Pricing, risk estimation, scenario generation, strategy simulation and uncertainty quantification.",
    "prerequisites": "Probability, statistics, numerical methods and Python"
  },
  {
    "id": "bayesian-statistics",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "compare-overlap",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "probability",
          "role": "canonical-home"
        },
        {
          "type": "academic-node",
          "id": "statistics-subject",
          "role": "supporting-foundation"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "⊕",
    "title": "Bayesian Statistics",
    "summary": "Update uncertain beliefs as new data arrive and quantify posterior uncertainty.",
    "objective": "Construct Bayesian models, select priors thoughtfully and evaluate posterior estimates and predictive distributions.",
    "concepts": [
      "Bayes' rule, prior and posterior distributions",
      "Conjugate models and posterior predictive checks",
      "Hierarchical models and partial pooling",
      "Bayesian computation: MCMC and approximation",
      "Model comparison, sensitivity and decision theory"
    ],
    "focus": "Sequential learning, parameter uncertainty, regime inference and principled model comparison.",
    "prerequisites": "Probability, mathematical statistics and Monte Carlo methods"
  },
  {
    "id": "statistical-learning",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistics-subject",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "◎",
    "title": "Statistical Learning & Machine Learning",
    "summary": "Learn predictive structure while controlling generalisation error.",
    "objective": "Train, validate and interpret statistical learning models using sound experimental methodology.",
    "concepts": [
      "Bias–variance and generalisation",
      "Cross-validation and time-aware splits",
      "Tree ensembles and kernel methods",
      "Feature engineering and regularisation",
      "Model calibration, drift and interpretability"
    ],
    "focus": "Validation design, leakage prevention, overfitting and stability across regimes.",
    "prerequisites": "Statistics, regression, linear algebra and Python"
  },
  {
    "id": "stochastic-calculus",
    "placement": {
      "canonicalOwner": "mathematics",
      "classification": "shared-foundation",
      "retention": "retain-until-ready",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "stochastic-processes",
          "role": "canonical-home"
        }
      ]
    },
    "group": "Quantitative research",
    "symbol": "∫",
    "title": "Stochastic Calculus",
    "summary": "Develop the continuous-time mathematics used in diffusion models and derivative pricing.",
    "objective": "Work with Brownian motion, stochastic integrals and stochastic differential equations, and understand the assumptions behind continuous-time financial models.",
    "concepts": [
      "Brownian motion, filtrations and adapted processes",
      "Itô integral, quadratic variation and Itô's lemma",
      "Stochastic differential equations and solution behaviour",
      "Change of measure, Girsanov theorem and risk-neutral measure",
      "Feynman–Kac connection and pricing PDE intuition"
    ],
    "focus": "Diffusion models, continuous-time hedging, derivative pricing and the limits of idealised assumptions.",
    "prerequisites": "Probability, stochastic processes, multivariable calculus and differential equations"
  },
  {
    "id": "volatility-modelling",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Quantitative research",
    "symbol": "≈",
    "title": "Volatility Modelling",
    "summary": "Measure, model and forecast volatility from price data and option markets.",
    "objective": "Estimate realised volatility, fit and evaluate GARCH-type forecasts, and interpret the implied-volatility surface and the variance risk premium.",
    "concepts": [
      "Realised-variance and range-based estimators (Parkinson, Garman–Klass)",
      "ARCH, GARCH, GJR and EGARCH models",
      "Forecast evaluation: Mincer–Zarnowitz, QLIKE and Diebold–Mariano",
      "Implied volatility, the smile and the surface",
      "Local and stochastic volatility, variance swaps, VIX and the variance risk premium"
    ],
    "focus": "Options trading, risk sizing, volatility targeting and any strategy whose edge depends on forecasting dispersion.",
    "prerequisites": "Time-series analysis and options basics"
  },
  {
    "id": "factor-models-alpha",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Quantitative research",
    "symbol": "α",
    "title": "Factor Models & Alpha Research",
    "summary": "Build, test and combine return signals while separating alpha from factor exposure.",
    "objective": "Construct a cross-sectional signal, evaluate it with information coefficients and quantile portfolios, and test whether it adds return beyond known factors.",
    "concepts": [
      "CAPM, APT and the Fama–French factor models",
      "Fama–MacBeth cross-sectional regressions",
      "Signal construction: momentum, value, carry, quality and mean reversion",
      "Information coefficient, quantile analysis, decay and turnover",
      "Neutralisation, signal combination and the factor zoo"
    ],
    "focus": "Systematic equity and futures research, where the question is always whether a signal survives costs and known factors.",
    "prerequisites": "Regression, econometrics and statistical inference"
  },
  {
    "id": "financial-machine-learning",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Quantitative research",
    "symbol": "◈",
    "title": "Financial Machine Learning",
    "summary": "Apply machine learning to financial data without leaking the future into the past.",
    "objective": "Label financial data, validate models with purged and embargoed splits, and judge a signal with overfitting-aware statistics.",
    "concepts": [
      "Labelling: fixed-horizon, triple-barrier and meta-labelling",
      "Overlapping labels, sample weights and information leakage",
      "Purged and embargoed cross-validation",
      "Feature importance and gradient-boosting baselines",
      "Deflated Sharpe ratio and probability of backtest overfitting"
    ],
    "focus": "Return and volatility prediction where noise is high, samples are few and leakage is the main way to fool yourself.",
    "prerequisites": "Statistical learning and time-series analysis"
  },
  {
    "id": "financial-markets",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Financial applications",
    "symbol": "$",
    "title": "Financial Markets & Instruments",
    "summary": "Understand what is traded, who trades it, and how trades are cleared and settled.",
    "objective": "Describe the main asset classes, participants and instruments, and compute returns, margin and leveraged profit and loss correctly.",
    "concepts": [
      "Asset classes, participants and the role of exchanges",
      "Equities, ETFs and indices",
      "Futures, forwards and options at a contract level",
      "Clearing, settlement, margin, leverage and short selling",
      "Market data: OHLC, volume, adjusted prices, simple and log returns"
    ],
    "focus": "The vocabulary and mechanics every later finance topic assumes.",
    "prerequisites": "None beyond arithmetic and basic probability"
  },
  {
    "id": "indian-markets-regulation",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Financial applications",
    "symbol": "₹",
    "title": "Indian Markets & Regulation",
    "summary": "Learn how NSE and BSE markets are structured and regulated by SEBI.",
    "objective": "Explain trading sessions, F&O contract mechanics, margining, charges and SEBI's current algorithmic-trading rules, and know where to check what is current.",
    "concepts": [
      "NSE and BSE structure, trading sessions and circuit filters",
      "F&O contract specifications: lot sizes, expiries and settlement",
      "SEBI's role and its algorithmic-trading framework",
      "Margining (SPAN and exposure), STT, taxes and charges",
      "Participants: FPIs, DIIs, brokers, prop firms and broker APIs"
    ],
    "focus": "Any India-based trading or internship: rules change often, so this topic teaches where to read the current circulars.",
    "prerequisites": "Financial markets and instruments"
  },
  {
    "id": "market-microstructure",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Financial applications",
    "symbol": "⇄",
    "title": "Market Microstructure",
    "summary": "Understand how exchanges, orders, liquidity and transaction costs shape prices.",
    "objective": "Interpret order books and execution mechanics and quantify the costs of trading.",
    "concepts": [
      "Limit order books and matching engines",
      "Bid–ask spreads and price impact",
      "Liquidity, adverse selection and queue position",
      "Order types, fees and exchange mechanics",
      "Market data and event-time analysis"
    ],
    "focus": "Order-book dynamics, execution costs, adverse selection and exchange rules.",
    "prerequisites": "Probability, statistics and programming"
  },
  {
    "id": "options-derivatives",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Financial applications",
    "symbol": "Δ",
    "title": "Options & Derivatives",
    "summary": "Understand contingent claims, payoff structures and hedging.",
    "objective": "Analyse derivative payoffs and explain the role of pricing, volatility and hedging assumptions.",
    "concepts": [
      "Forwards, futures, swaps and options",
      "Payoff diagrams and put–call parity",
      "No-arbitrage pricing and replication",
      "Implied volatility and Greeks",
      "Binomial trees and Black–Scholes foundations"
    ],
    "focus": "Payoffs, no-arbitrage, volatility, Greeks and hedging intuition.",
    "prerequisites": "Probability, calculus and linear algebra"
  },
  {
    "id": "fixed-income",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Financial applications",
    "symbol": "%",
    "title": "Fixed Income & Interest Rates",
    "summary": "Price bonds and rate products and measure their sensitivity to interest rates.",
    "objective": "Price a bond from a yield curve, compute duration and convexity, bootstrap forward rates and explain swaps and rate futures.",
    "concepts": [
      "Bond pricing, yield to maturity and rate of return",
      "Duration, convexity and immunisation",
      "Yield-curve construction, bootstrapping and forward rates",
      "Repo, floating-rate notes and interest-rate swaps",
      "Rate futures and an introduction to short-rate models"
    ],
    "focus": "Rates desks, funding and carry, and the discounting logic behind every derivative price.",
    "prerequisites": "Options and derivatives basics; calculus"
  },
  {
    "id": "market-making",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Financial applications",
    "symbol": "↔",
    "title": "Market Making",
    "summary": "Quote prices while balancing spread capture, inventory and adverse selection.",
    "objective": "Explain how a market maker manages inventory and quote placement under uncertainty.",
    "concepts": [
      "Two-sided quoting and spread economics",
      "Inventory risk and reservation prices",
      "Adverse selection and informed flow",
      "Execution probability and queue dynamics",
      "PnL attribution and risk limits"
    ],
    "focus": "Inventory control, spread setting, execution probability and adverse selection.",
    "prerequisites": "Probability, optimisation and market microstructure"
  },
  {
    "id": "execution-transaction-costs",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Financial applications",
    "symbol": "⇉",
    "title": "Execution & Transaction Costs",
    "summary": "Estimate what it costs to trade and schedule orders to reduce that cost.",
    "objective": "Decompose trading cost into spread, impact and timing risk, and solve a simple optimal-execution schedule under a stated impact model.",
    "concepts": [
      "Explicit and implicit costs, slippage and implementation shortfall",
      "Temporary and permanent market impact; the square-root law",
      "Almgren–Chriss optimal execution and the risk–cost frontier",
      "TWAP, VWAP and participation-rate schedules",
      "Transaction cost analysis and order routing basics"
    ],
    "focus": "Turning a paper signal into a real strategy: capacity and net returns are decided by execution cost.",
    "prerequisites": "Market microstructure and optimisation"
  },
  {
    "id": "portfolio-optimization",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "optimization",
          "role": "supporting-foundation"
        }
      ]
    },
    "group": "Financial applications",
    "symbol": "▤",
    "title": "Portfolio Optimization",
    "summary": "Allocate capital across assets under risk and practical constraints.",
    "objective": "Formulate portfolio allocation problems and understand how estimation error affects optimal weights.",
    "concepts": [
      "Returns, covariance and diversification",
      "Mean–variance optimisation",
      "Constraints, turnover and transaction costs",
      "Factor models and risk decomposition",
      "Robust optimisation and shrinkage"
    ],
    "focus": "Covariance estimation, constraints, turnover and robust allocations.",
    "prerequisites": "Linear algebra, statistics and optimisation"
  },
  {
    "id": "position-sizing-kelly",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "probability",
          "role": "supporting-foundation"
        },
        {
          "type": "academic-node",
          "id": "optimization",
          "role": "supporting-foundation"
        }
      ]
    },
    "group": "Financial applications",
    "symbol": "⚖",
    "title": "Position Sizing & Kelly Criterion",
    "summary": "Decide how much to bet or hold given an edge, uncertainty and a survival constraint.",
    "objective": "Derive the Kelly fraction, explain why fractional Kelly is used under estimation error, and size positions with volatility targets and risk budgets.",
    "concepts": [
      "Kelly criterion for discrete bets and the log-growth rate",
      "Fractional Kelly and estimation error",
      "Volatility targeting and risk budgeting",
      "Sharpe, Sortino, Calmar and drawdown, with their sampling error",
      "Allocating capital across several strategies"
    ],
    "focus": "Converting a forecast into a position, and avoiding ruin when the edge is smaller than believed.",
    "prerequisites": "Probability and portfolio optimisation"
  },
  {
    "id": "backtesting",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "statistical-inference",
          "role": "supporting-foundation"
        }
      ]
    },
    "group": "Financial applications",
    "symbol": "⏱",
    "title": "Backtesting",
    "summary": "Evaluate trading hypotheses without overstating historical performance.",
    "objective": "Build realistic historical simulations that account for costs, data timing and selection bias.",
    "concepts": [
      "Event-driven and vectorised backtests",
      "Point-in-time data and survivorship bias",
      "Transaction costs, slippage and market impact",
      "Out-of-sample and walk-forward testing",
      "Parameter sensitivity and backtest overfitting"
    ],
    "focus": "Data integrity, execution realism, leakage, costs and reproducibility.",
    "prerequisites": "Python, statistics and market microstructure"
  },
  {
    "id": "risk-management",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "financial-application",
      "retention": "keep-finance-specific",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "probability",
          "role": "supporting-foundation"
        },
        {
          "type": "academic-node",
          "id": "statistics-subject",
          "role": "supporting-foundation"
        }
      ]
    },
    "group": "Financial applications",
    "symbol": "◇",
    "title": "Risk Management",
    "summary": "Measure, constrain and communicate financial and model risk.",
    "objective": "Quantify exposures and tail risks and design controls that prevent a strategy from exceeding its risk budget.",
    "concepts": [
      "Volatility, drawdown and exposure limits",
      "Value at Risk and expected shortfall",
      "Stress testing and scenario analysis",
      "Counterparty, liquidity and operational risk",
      "Model risk, monitoring and kill switches"
    ],
    "focus": "Tail risk, stress testing, exposure control and operational safeguards.",
    "prerequisites": "Probability, statistics and derivatives"
  },
  {
    "id": "quant-interview-prep",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "interview-integration",
      "retention": "keep-finance-specific",
      "targetRefs": [
        {
          "type": "academic-node",
          "id": "logical-reasoning",
          "role": "supporting-foundation"
        },
        {
          "type": "academic-node",
          "id": "probability",
          "role": "supporting-foundation"
        },
        {
          "type": "site-route",
          "id": "codeforces-red",
          "role": "existing-pathway",
          "route": "/codeforces-red/"
        }
      ]
    },
    "group": "Career readiness",
    "symbol": "?",
    "title": "Quant Interview Preparation",
    "summary": "Practise the problem types used in quant trading and research interviews.",
    "objective": "Solve probability, expected-value, estimation, market-making and coding problems quickly and explain your reasoning aloud.",
    "concepts": [
      "Probability and expected-value puzzles",
      "Mental arithmetic and Fermi estimation",
      "Market-making and betting games",
      "Coding and algorithm rounds",
      "Statistics, regression and research-discussion questions"
    ],
    "focus": "The specific skills screened by trading firms: speed, calibration, and clear thinking under uncertainty.",
    "prerequisites": "Probability, statistics and data structures & algorithms"
  },
  {
    "id": "quant-careers-applications",
    "placement": {
      "canonicalOwner": "quant-trading",
      "classification": "career-readiness",
      "retention": "keep-finance-specific",
      "targetRefs": []
    },
    "group": "Career readiness",
    "symbol": "➚",
    "title": "Quant Careers & Applications",
    "summary": "Understand quant roles, firm types and how to build a credible application.",
    "objective": "Choose target roles and firms, assemble a credible profile, and run a dated application plan for off-campus internships.",
    "concepts": [
      "Roles: quant trader, quant researcher and quant developer",
      "Firm types: market makers, HFT, prop, hedge funds and banks",
      "Application channels and timelines for off-campus candidates",
      "Credibility builders: contests, Codeforces, research projects and open source",
      "Preparing a CV, a project portfolio and a referral strategy"
    ],
    "focus": "Turning six months of preparation into concrete, checkable evidence for an application.",
    "prerequisites": "None"
  }
];

export const QUANT_TRADING_GROUPS = [
  {
    "id": "mathematical-foundations",
    "title": "Mathematical foundations",
    "note": "Reason about uncertainty, structure and optimisation."
  },
  {
    "id": "computational-foundations",
    "title": "Computational foundations",
    "note": "Turn ideas into efficient, reproducible implementations."
  },
  {
    "id": "quantitative-research",
    "title": "Quantitative research",
    "note": "Estimate, test and model noisy time-dependent data."
  },
  {
    "id": "financial-applications",
    "title": "Financial applications",
    "note": "Apply quantitative methods to markets, trading and risk."
  },
  {
    "id": "career-readiness",
    "title": "Career readiness",
    "note": "Prepare for interviews and applications with evidence of skill."
  }
];
