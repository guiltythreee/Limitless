// Curated, topic-specific learning resources. "use" tells learners exactly what to extract.
export const QUANT_TOPIC_RESOURCES = {
  calculus: {
    status: "sufficient",
    gap: "No dedicated gap for the listed scope. Add a short quant-focused problem set later.",
    items: [
      { title: "MIT 18.01SC — Single Variable Calculus", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", type: "Primary course", use: "Work through limits, continuity, derivatives, Taylor approximation, integration and improper integrals. Prioritise lecture notes, worked examples, problem sets and exams; skip applications unrelated to modelling." },
      { title: "Paul's Online Math Notes — Calculus I & II", url: "https://tutorial.math.lamar.edu/", type: "Practice and reference", use: "Use the Calculus I sections on limits and derivatives, then Calculus II sections on integration, sequences and series. Solve the practice problems after each MIT unit." }
    ]
  },
  "linear-algebra": {
    status: "sufficient",
    gap: "SVD and numerical conditioning need a dedicated applied exercise; core theory is covered.",
    items: [
      { title: "MIT 18.06 — Linear Algebra", url: "https://web.mit.edu/18.06/www/", type: "Primary course", use: "Study lectures 1–10 for spaces, rank and basis; 14–17 for orthogonality, projections and least squares; 21–24 for eigenvalues and diagonalisation. Use the course problem sets." },
      { title: "MIT 18.06 — Topic-indexed video lectures", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/", type: "Video reference", use: "Use lectures 4, 15–17 and 21–22 for LU, projections, least squares and eigenstructure. Add SVD and conditioning from the course notes/text references." }
    ]
  },
  "real-analysis": {
    status: "partial",
    gap: "A complete proof-based real-analysis sequence with problem solutions and an explicit bridge to probability convergence is not assembled here. This is a candidate for an authored bridge module.",
    items: [
      { title: "MIT 18.100B — Real Analysis", url: "https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/", type: "Primary course", use: "Follow the syllabus and lecture notes for sequences, limits, continuity, compactness, differentiation and integration. Complete proof exercises rather than only watching lectures." },
      { title: "MIT Open Learning — Real Analysis", url: "https://learn.mit.edu/", type: "Supplement", use: "Search the catalogue for Real Analysis; use it as a second explanation for rigorous convergence and continuity. Confirm the currently listed course materials before following." }
    ]
  },
  probability: {
    status: "sufficient",
    gap: "No major gap in the listed introductory probability scope; add more interview-style probability problems after the course.",
    items: [
      { title: "Harvard Statistics 110 — Probability", url: "https://stat110.hsites.harvard.edu/", type: "Primary course and free textbook", use: "Follow the lecture sequence and the free Introduction to Probability text. Cover conditioning, Bayes, independence, random variables, expectation, common distributions, joint distributions, transformations, LLN and CLT." },
      { title: "Harvard Stat 110 — Lecture playlist and topic list", url: "https://stat110.hsites.harvard.edu/youtube", type: "Lectures and practice guidance", use: "Use the lecture index to pair each textbook section with a worked lecture. Attempt problems before watching the solutions." }
    ]
  },
  combinatorics: {
    status: "sufficient",
    gap: "Generating functions and advanced occupancy problems need additional problem sets beyond the core course.",
    items: [
      { title: "MIT 6.042J — Mathematics for Computer Science", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/", type: "Primary notes", use: "Read chapters 9–12 for sums, asymptotics, recurrences, counting and generating functions; chapters 14–20 for discrete probability. Work the corresponding recitations." },
      { title: "MIT 6.042J — Interactive course", url: "https://openlearninglibrary.mit.edu/courses/course-v1:OCW+6.042J+2T2019/about", type: "Guided practice", use: "Use the discrete structures and counting units to practise proofs, bijections, inclusion–exclusion, recurrences and modular arithmetic." }
    ]
  },
  statistics: {
    status: "sufficient",
    gap: "Robust statistics and bootstrap need a focused applied notebook; the course provides the statistical foundation.",
    items: [
      { title: "MIT 18.05 — Introduction to Probability and Statistics", url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/", type: "Primary course", use: "Use the units on data, distributions, estimation, confidence intervals, hypothesis tests and regression. Complete problem sets and exams." },
      { title: "OpenIntro Statistics", url: "https://www.openintro.org/book/os/", type: "Free textbook and exercises", use: "Read the descriptive statistics, sampling distributions, confidence intervals and inference chapters. Use exercises for estimation and interpretation practice." }
    ]
  },
  "mathematical-statistics": {
    status: "sufficient",
    gap: "Theoretical derivations are covered; a quant-specific estimator comparison case study should be authored.",
    items: [
      { title: "MIT 18.650 — Statistics for Applications", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/", type: "Primary course", use: "Prioritise parametric inference, maximum likelihood, method of moments, hypothesis testing, regression, PCA and GLMs. Read lecture notes and solve problem sets." },
      { title: "MIT 18.650 — Syllabus and topic map", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/pages/syllabus/", type: "Study checklist", use: "Use the syllabus to verify coverage of likelihood, Fisher information, asymptotic theory and testing; supplement with the lecture notes for derivations." }
    ]
  },
  "statistical-inference": {
    status: "partial",
    gap: "A single coherent sequence combining frequentist confidence procedures, Bayesian inference, multiplicity and false-discovery control is missing. Create a comparison lesson and problem set.",
    items: [
      { title: "MIT 18.05 — Introduction to Probability and Statistics", url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/", type: "Primary course", use: "Study confidence intervals, hypothesis tests, Bayesian updating and regression. Focus on assumptions, interpretation and what a p-value or interval does not mean." },
      { title: "MIT 18.650 — Statistics for Applications", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/", type: "Theory supplement", use: "Use the inference and testing lectures for likelihood-based procedures, test construction and asymptotic justification. Add multiple-testing methods separately." }
    ]
  },
  "multivariate-statistics": {
    status: "partial",
    gap: "A complete free, exercise-rich path for Wishart theory, multivariate normal inference, canonical correlation and discriminant analysis is not identified. This needs an authored resource pack or a verified course selection.",
    items: [
      { title: "Penn State STAT 505 — Applied Multivariate Statistical Analysis", url: "https://online.stat.psu.edu/stat505/", type: "Primary course", use: "Use the lessons on multivariate distributions, covariance matrices, multivariate normality, PCA, factor analysis and discriminant analysis. Work through examples and exercises." },
      { title: "MIT 18.650 — PCA and statistical methods", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/", type: "Supplement", use: "Use the PCA and regression lecture notes for matrix-based statistical modelling. Do not treat this as a replacement for full multivariate inference or Wishart theory." }
    ]
  },
  "multivariable-calculus": {
    status: "sufficient",
    gap: "No major gap; connect Hessians and Jacobians to optimisation and covariance transformations in exercises.",
    items: [
      { title: "MIT 18.02SC — Multivariable Calculus", url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/", type: "Primary course", use: "Follow vectors and matrices, partial derivatives, chain rule, gradients, Hessians, Lagrange multipliers, multiple integrals and change of variables. Use recitations and solved exams." },
      { title: "MIT 18.02SC — Course map", url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/", type: "Topic index", use: "Use the four course blocks to locate the exact lessons for gradients, constrained optimisation, Jacobians and multiple integrals." }
    ]
  },
  "differential-equations": {
    status: "sufficient",
    gap: "The deterministic ODE sequence is well covered; stochastic differential equations belong in the later stochastic-calculus topic.",
    items: [
      { title: "MIT 18.03SC — Differential Equations", url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/", type: "Primary course", use: "Study first- and second-order ODEs, linear systems, matrix exponentials, stability and numerical solutions. Use problem sets and exams." },
      { title: "MIT 18.03SC — Course materials", url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/", type: "Topic index", use: "Use the syllabus and lecture sequence to select material on systems, eigenvalues, phase portraits and differential-equation applications." }
    ]
  },
  "number-theory": {
    status: "sufficient",
    gap: "Elementary number theory is covered; modular arithmetic should be practised through implementation problems.",
    items: [
      { title: "MIT 6.042J — Number Theory and Discrete Mathematics", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/", type: "Primary notes", use: "Read chapter 4 for divisibility, gcd, Euclidean algorithm, primes and modular arithmetic. Use chapters 9–12 for recurrence and counting links." },
      { title: "CP-Algorithms — Algebra and Number Theory", url: "https://cp-algorithms.com/algebra/", type: "Implementation reference", use: "Use the Euclidean algorithm, modular arithmetic, modular inverse and linear Diophantine equation articles. Implement each algorithm and test boundary cases." }
    ]
  },
  optimization: {
    status: "sufficient",
    gap: "Core convex optimisation is covered; add a practical solver lab for constrained portfolio and execution problems.",
    items: [
      { title: "Convex Optimization — Boyd and Vandenberghe", url: "https://web.stanford.edu/~boyd/cvxbook/", type: "Primary textbook (free online)", use: "Read chapters 2–5 for convex sets/functions, convex problems, duality and optimality; use chapters 9–11 for unconstrained, constrained and interior-point methods." },
      { title: "Stanford EE364A — Convex Optimization", url: "https://web.stanford.edu/class/ee364a/", type: "Lectures and exercises", use: "Use lecture notes and homework to practise convexity, KKT conditions, duality and numerical formulations. Implement selected problems in CVXPY." }
    ]
  },
  "mathematical-modelling": {
    status: "partial",
    gap: "No single resource teaches the full modelling workflow—assumptions, dimensional checks, calibration, sensitivity, validation and model-risk reporting—using market examples. Author a model-building casebook.",
    items: [
      { title: "QuantEcon — Lectures", url: "https://quantecon.org/lectures/", type: "Applied modelling library", use: "Select introductory and intermediate quantitative economics lectures. Reconstruct assumptions, state variables, equations, calibration and comparative statics in each model." },
      { title: "MIT OpenCourseWare — Mathematics and modelling catalogue", url: "https://ocw.mit.edu/search/?q=mathematical%20modeling", type: "Supplement", use: "Choose applied modelling materials relevant to the model being built. Treat this as a source catalogue, not a fixed course sequence." }
    ]
  },
  python: {
    status: "sufficient",
    gap: "No major gap; use finance-oriented exercises rather than generic beginner projects.",
    items: [
      { title: "Python Official Tutorial", url: "https://docs.python.org/3/tutorial/", type: "Primary language reference", use: "Study control flow, data structures, functions, modules, files, exceptions, classes, iterators and generators. Complete the tutorial examples yourself." },
      { title: "QuantEcon — Python Programming for Economics and Finance", url: "https://python-programming.quantecon.org/intro.html", type: "Applied course", use: "Use chapters 1–8 for Python essentials and object-oriented programming; later use the code-quality, debugging and longer-program sections for research workflow." }
    ]
  },
  "scientific-python": {
    status: "sufficient",
    gap: "The library documentation is strong; a reproducible end-to-end market-data notebook should be authored as an integration exercise.",
    items: [
      { title: "QuantEcon — Scientific Python, NumPy, SciPy and Pandas", url: "https://python-programming.quantecon.org/intro.html", type: "Applied course", use: "Study chapters 9–12 for scientific computing, NumPy, Matplotlib and SciPy; chapter 17 for Pandas. Practise arrays, broadcasting, joins, time indexes and optimisation." },
      { title: "Scientific Python Lectures", url: "https://lectures.scientific-python.org/", type: "Reference and exercises", use: "Use the NumPy, SciPy, Matplotlib and pandas sections as targeted reference. Reproduce examples and compare vectorised operations with loops." }
    ]
  },
  cpp: {
    status: "sufficient",
    gap: "Core modern C++ is covered; low-latency concurrency and profiling require a specialised systems lab later.",
    items: [
      { title: "LearnCpp", url: "https://www.learncpp.com/", type: "Primary course", use: "Follow the sequence through fundamentals, functions, classes, templates, standard library, move semantics, smart pointers and exceptions. Write and compile every example." },
      { title: "cppreference — C++ Standard Library", url: "https://en.cppreference.com/w/", type: "Language/library reference", use: "Use as a reference for containers, algorithms, iterators, memory, atomics and threads. Do not read it linearly; consult it while implementing." }
    ]
  },
  "data-structures-algorithms": {
    status: "sufficient",
    gap: "The standard interview/contest algorithms are well covered; add complexity and cache-behaviour profiling in the numerical-methods/systems work.",
    items: [
      { title: "MIT 6.006 — Introduction to Algorithms", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", type: "Primary course", use: "Study asymptotic analysis, sorting, hashing, heaps, trees, graph algorithms and dynamic programming. Complete problem sets rather than only watching lectures." },
      { title: "CP-Algorithms", url: "https://cp-algorithms.com/", type: "Implementation reference", use: "Use the data structures, graph, string and dynamic programming sections as a reference after deriving each algorithm. Implement and test independently." }
    ]
  },
  "competitive-programming": {
    status: "sufficient",
    gap: "A curated rating/tag ladder and a quant-interview problem set should be maintained internally; external platforms supply the practice engine.",
    items: [
      { title: "CSES Problem Set", url: "https://cses.fi/problemset/", type: "Structured problem bank", use: "Complete Introductory Problems first, then Sorting and Searching, Dynamic Programming, Graph Algorithms, Range Queries and Mathematics. Record failed approaches and proofs." },
      { title: "Codeforces EDU", url: "https://codeforces.com/edu/courses", type: "Guided problem courses", use: "Use the binary search, two pointers, segment tree and graph courses after the corresponding fundamentals. Solve before opening editorials." }
    ]
  },
  "numerical-methods": {
    status: "partial",
    gap: "A coherent free sequence covering floating-point error, conditioning, stable linear algebra, root-finding, quadrature and Monte Carlo error is not yet identified. Author a numerical-analysis lab sequence.",
    items: [
      { title: "Fundamentals of Numerical Computation", url: "https://fncbook.com/", type: "Free online textbook", use: "Use the chapters on floating-point arithmetic, conditioning, linear systems, least squares, nonlinear equations, interpolation and numerical integration. Run the code experiments." },
      { title: "SciPy — Scientific computing reference", url: "https://docs.scipy.org/doc/scipy/tutorial/", type: "Implementation reference", use: "Use optimize, integrate, linalg and stats tutorials to connect numerical algorithms to production Python routines. Check convergence and error rather than treating library output as exact." }
    ]
  },
  "stochastic-processes": {
    status: "sufficient",
    gap: "The introductory process theory is covered; deeper martingale convergence and stopping-time proofs may need a graduate probability text.",
    items: [
      { title: "MIT 6.041SC — Probabilistic Systems Analysis", url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/", type: "Primary course", use: "Study random processes, Markov chains, Poisson processes and limit behaviour. Use lecture notes, recitations and problem sets." },
      { title: "QuantEcon — Continuous-Time Markov Chains", url: "https://continuous-time-mcs.quantecon.org/", type: "Applied supplement", use: "Study memoryless distributions, Poisson processes, Markov property, forward/backward equations, stationarity and ergodicity. Implement the examples in Python." }
    ]
  },
  regression: {
    status: "sufficient",
    gap: "The core regression material is covered; add a financial return-prediction exercise with strict time-ordered validation.",
    items: [
      { title: "An Introduction to Statistical Learning (ISLR)", url: "https://www.statlearning.com/", type: "Free textbook and labs", use: "Read the regression chapter for least squares, diagnostics and qualitative predictors; then regularisation and classification chapters for ridge, lasso and logistic regression. Complete labs." },
      { title: "MIT 18.650 — Statistics for Applications", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/", type: "Theory supplement", use: "Use the regression lecture notes and problem sets for matrix derivations, inference and model assumptions." }
    ]
  },
  "hypothesis-testing": {
    status: "partial",
    gap: "Multiple testing, false-discovery control, sequential testing and optional stopping need a dedicated unified module with simulation exercises.",
    items: [
      { title: "MIT 18.05 — Introduction to Probability and Statistics", url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/", type: "Primary course", use: "Study tests, p-values, confidence intervals and Bayesian comparisons. Work the exercises and state the null, alternative, test statistic and error rates for each." },
      { title: "MIT 18.650 — Statistics for Applications", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/", type: "Theory supplement", use: "Use parametric testing and goodness-of-fit material for likelihood-ratio tests, power and assumptions. Add multiplicity and sequential-testing methods separately." }
    ]
  },
  "time-series": {
    status: "sufficient",
    gap: "Core forecasting and ARIMA are covered; volatility clustering and regime changes need an applied financial-data extension.",
    items: [
      { title: "Forecasting: Principles and Practice (3rd ed.)", url: "https://otexts.com/fpp3/", type: "Free online textbook", use: "Read chapters 2–5 for graphics, decomposition and diagnostics; 7–9 for regression, smoothing and ARIMA; use forecast evaluation and practical issues chapters for validation. Do not random-shuffle time series." },
      { title: "statsmodels — Time Series Analysis", url: "https://www.statsmodels.org/stable/tsa.html", type: "Implementation reference", use: "Use AR, ARIMA, state-space and diagnostic documentation to fit models after understanding the assumptions. Compare residuals and out-of-sample forecasts." }
    ]
  },
  econometrics: {
    status: "partial",
    gap: "A complete accessible course covering identification, IV, panel data, robust inference, cointegration and financial econometrics is not assembled. Author a financial econometrics casebook with reproducible data.",
    items: [
      { title: "Introduction to Econometrics with R", url: "https://www.econometrics-with-r.org/", type: "Free online textbook", use: "Use the chapters on linear regression, inference, heteroskedasticity, time series and panel data. Reproduce examples in R or translate them to Python." },
      { title: "MIT 14.32 — Econometrics", url: "https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/pages/syllabus/", type: "Primary course", use: "Follow the syllabus from regression and inference through heteroskedasticity, autocorrelation, instrumental variables, simultaneous equations and policy evaluation. Complete the six problem sets and computer exercises." }
    ]
  },
  "stochastic-modelling": {
    status: "partial",
    gap: "Market-specific state models, order-arrival intensities, queueing models and calibration diagnostics are not covered by one accessible end-to-end course. This is a high-priority authored module.",
    items: [
      { title: "QuantEcon — Continuous-Time Markov Chains", url: "https://continuous-time-mcs.quantecon.org/", type: "Mathematical foundation", use: "Use Poisson arrivals, transition rates, generators, forward/backward equations and stationary distributions as the base for event-arrival models." },
      { title: "Avellaneda & Stoikov — High-Frequency Trading in a Limit Order Book", url: "https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf", type: "Market-model paper", use: "Read the model setup, reservation-price derivation, optimal bid/ask quotes and numerical illustrations. Re-derive assumptions and test how inventory risk and volatility change quotes." }
    ]
  },
  "monte-carlo-methods": {
    status: "partial",
    gap: "Variance reduction, quasi-Monte Carlo and MCMC diagnostics need a coherent advanced sequence with exercises. Author a simulation workbook after the basics.",
    items: [
      { title: "University of Edinburgh — Monte Carlo Methods", url: "https://www.maths.ed.ac.uk/~dsiska/MonteCarloMethods.pdf", type: "Primary lecture notes", use: "Study sections 1–3 for integration, convergence and random sampling; section 4 for antithetic and control variates. Implement each estimator and compare empirical standard errors." },
      { title: "CMU — Monte Carlo Methods and Applications", url: "https://geometrycollective.github.io/monte-carlo/mcma-fa2023.html", type: "Advanced lecture sequence", use: "Use the sessions on variance reduction, importance sampling, quasi-Monte Carlo, MCMC, SDEs and stochastic calculus. Download the linked slides and notebooks; treat this as the advanced practice route." }
    ]
  },
  "bayesian-statistics": {
    status: "sufficient",
    gap: "Core Bayesian inference is covered; add a trading-focused sequential parameter update and prior-sensitivity exercise.",
    items: [
      { title: "Think Bayes 2", url: "https://allendowney.github.io/ThinkBayes2/", type: "Free textbook with code", use: "Read the chapters on Bayesian updating, probability distributions, prediction and hierarchical models. Run the notebooks and modify priors." },
      { title: "PyMC — Bayesian modelling documentation", url: "https://www.pymc.io/projects/docs/en/stable/learn.html", type: "Practical modelling", use: "Use the introductory examples for model specification, posterior sampling, posterior predictive checks and diagnostics. Do not rely on default sampler output without checking convergence." }
    ]
  },
  "statistical-learning": {
    status: "sufficient",
    gap: "The general ML curriculum is covered; a dedicated financial leakage, purged validation and regime-stability module should be authored.",
    items: [
      { title: "An Introduction to Statistical Learning (ISLR)", url: "https://www.statlearning.com/", type: "Free textbook and labs", use: "Study resampling, regularisation, tree methods, support-vector machines and unsupervised learning. Complete labs and compare test error, not training fit." },
      { title: "scikit-learn — Model selection and evaluation", url: "https://scikit-learn.org/stable/model_selection.html", type: "Implementation reference", use: "Use cross-validation, scoring, calibration and learning-curve documentation. For time series, use chronological splits and guard against leakage." }
    ]
  },
  "stochastic-calculus": {
    status: "partial",
    gap: "This topic needs a rigorous graduate-level sequence for Brownian motion, filtrations, Itô integration, martingales, Girsanov and Feynman–Kac. Public materials exist but are fragmented; author a carefully checked bridge course with solved derivations.",
    items: [
      { title: "MIT 18.642 — Topics in Mathematics with Applications in Finance", url: "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/lecture-notes/", type: "Primary finance-oriented course", use: "Use Lecture 14 for Brownian motion and quadratic variation, Lectures 24–25 for Itô integrals, Itô's formula and SDEs, and the linked slides/simulations. This is the main applied route for the topic." },
      { title: "Carnegie Mellon — Stochastic Calculus for Finance course notes", url: "https://dantes.io/resource/46-944-stochastic-calculus-for-finance", type: "Graduate theory supplement", use: "Use the linked course notes and problem sets for martingales, Brownian motion, Itô integration, Girsanov and risk-neutral measures. Check the linked source files and solve the exercises; retain the measure-theory and proof steps." }
    ]
  },
  "market-microstructure": {
    status: "partial",
    gap: "The core academic model is available, but exchange-specific matching rules, queue priority, fees, hidden orders and event-data handling must be taught from current venue documentation. Author an exchange-mechanics lab.",
    items: [
      { title: "SEC — Equity Market Structure", url: "https://www.sec.gov/marketstructure", type: "Regulatory overview", use: "Use the market-structure materials to understand venues, order routing, displayed liquidity and regulatory context. Treat rules as jurisdiction-specific." },
      { title: "Nasdaq Trader — Fact Sheets and Guides", url: "https://www.nasdaqtrader.com/Trader.aspx?id=Support_FactSheets", type: "Venue mechanics", use: "Read the order types, routing strategies, midpoint liquidity, post-only orders, market-maker peg orders and order-entry reference guide. Use these as concrete examples, not universal rules for every exchange." }
    ]
  },
  "options-derivatives": {
    status: "sufficient",
    gap: "The foundational pricing sequence is covered; advanced volatility surfaces and calibration need a later computational lab.",
    items: [
      { title: "John Hull — Options, Futures and Other Derivatives (publisher contents)", url: "https://www.pearson.com/en-us/subject-catalog/p/options-futures-and-other-derivatives/P200000005938", type: "Textbook chapter map", use: "Use chapters on futures, hedging, options mechanics, payoffs, binomial trees, Itô's lemma, Black–Scholes, Greeks and volatility smiles. This is a paid textbook; the link is a contents guide, not a free copy." },
      { title: "MIT OpenCourseWare — Derivatives and financial engineering catalogue", url: "https://ocw.mit.edu/search/?q=financial%20derivatives", type: "Free course materials", use: "Select lecture notes and problem sets on no-arbitrage, replication, binomial pricing and Black–Scholes. Use the syllabus to confirm coverage." }
    ]
  },
  "market-making": {
    status: "partial",
    gap: "No complete free course joins quote optimisation, inventory control, queue position, adverse selection, fees and live PnL attribution. Author a market-making simulator and accompanying derivations.",
    items: [
      { title: "Avellaneda & Stoikov — High-Frequency Trading in a Limit Order Book", url: "https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf", type: "Primary academic paper", use: "Derive the reservation price and optimal quote distances. Reproduce the numerical experiment, then vary inventory, volatility and order-arrival intensity." },
      { title: "Nasdaq Trader — Fact Sheets and Guides", url: "https://www.nasdaqtrader.com/Trader.aspx?id=Support_FactSheets", type: "Venue documentation", use: "Use the order-type, routing-strategy and market-maker order guides to map quote behaviour to actual venue instructions. For a chosen venue, then inspect its current rulebook for priority and fee details." }
    ]
  },
  "portfolio-optimization": {
    status: "sufficient",
    gap: "The optimisation mathematics is covered; practical estimation error, turnover and transaction-cost constraints need a full empirical lab.",
    items: [
      { title: "Convex Optimization — Boyd and Vandenberghe", url: "https://web.stanford.edu/~boyd/cvxbook/", type: "Mathematical foundation", use: "Use chapters 4–5 and 9–11 for convex formulations, duality and numerical optimisation. Translate mean–variance allocation and constrained variants into CVXPY." },
      { title: "PyPortfolioOpt documentation", url: "https://pyportfolioopt.readthedocs.io/en/latest/", type: "Implementation reference", use: "Use expected-return, risk-model and efficient-frontier sections to compare covariance estimators, constraints and portfolio construction. Inspect assumptions before accepting weights." }
    ]
  },
  backtesting: {
    status: "partial",
    gap: "A robust backtesting curriculum must explicitly cover event-time execution, point-in-time data, survivorship/look-ahead bias, market impact, capacity and multiple-testing bias. Existing online resources are fragmented; author a leakage-safe backtesting framework and audit checklist.",
    items: [
      { title: "Backtrader — Documentation", url: "https://www.backtrader.com/docu/", type: "Implementation reference", use: "Use data feeds, strategies, order execution, commissions, slippage and analyzers to build a small event-driven backtest. Verify whether its fill assumptions match the market being modelled." },
      { title: "Probability of Backtest Overfitting — Bailey et al.", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2326253", type: "Research paper", use: "Study the motivation and method for estimating backtest overfitting. Extract why repeated strategy selection invalidates naive holdout results; reproduce the core experiment if possible." }
    ]
  },
  "risk-management": {
    status: "partial",
    gap: "Risk measures are available, but a practical quant curriculum needs a unified implementation of VaR, expected shortfall, stress scenarios, liquidity risk, limits and kill-switch governance. Author a risk-control lab and distinguish trading-desk risk from bank regulatory capital.",
    items: [
      { title: "RBI — Guidance Note on Market Risk Management (2025)", url: "https://www.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=4788", type: "India-specific regulatory reference", use: "Read policy framework, risk identification, monitoring, model governance, reporting and trading-book risk controls. Use as governance context, not as a substitute for desk-level quantitative methods." },
      { title: "BIS Basel Consolidated Guidelines — Stress Testing", url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/30", type: "Regulatory principles", use: "Study stress-test objectives, governance, methodologies, documentation, implementation and oversight. Build scenarios and explain limitations." },
      { title: "John Hull — Derivatives textbook contents", url: "https://www.pearson.com/en-us/subject-catalog/p/options-futures-and-other-derivatives/P200000005938", type: "Textbook chapter map", use: "Use the chapters on VaR/expected shortfall, volatility and correlation estimation, credit and model risk as a finance-specific supplement. Paid textbook." }
    ]
  }
};
