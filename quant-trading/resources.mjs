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
    gap: "Still missing: a proof-based sequence with a coherent problem/solution path from rigorous real analysis into probability convergence. UW notes add measure-theoretic foundations, modes of convergence, weak convergence, LLN/CLT and martingales, but do not replace a full real-analysis course or a solved exercise bridge. Create proofs and worked problems connecting almost-sure, in-probability, Lp and weak convergence.",
    items: [
      { title: "MIT 18.100B — Real Analysis", url: "https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/", type: "Primary course", use: "Follow the syllabus and lecture notes for sequences, limits, continuity, compactness, differentiation and integration. Complete proof exercises rather than only watching lectures." },
      { title: "MIT Open Learning — Real Analysis", url: "https://learn.mit.edu/", type: "Supplement", use: "Search the catalogue for Real Analysis; use it as a second explanation for rigorous convergence and continuity. Confirm the currently listed course materials before following." },
      {"title":"UW–Madison — Measure-Theoretic Probability Notes","url":"https://people.math.wisc.edu/~roch/grad-prob/index.html","type":"Rigorous probability bridge (free notes)","use":"After MIT real analysis, study Notes 1–3 for measure-theoretic foundations and modes of convergence; Notes 4–9 for LLN, weak convergence and CLT; Notes 14–20 for martingales and optional sampling. Use this to bridge analysis to probability, not as a substitute for real analysis."}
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
    gap: "Still missing: an integrated comparison of frequentist confidence procedures, likelihood methods and Bayesian inference, extended to multiplicity and false-discovery control. Penn State adds multiple testing/FDR, but is genomics-framed and not a finance-oriented inference sequence. Create a problem set covering confidence intervals, likelihood-ratio/Wald/score tests, Bayesian credible intervals, Bonferroni/BH and interpretation.",
    items: [
      { title: "MIT 18.05 — Introduction to Probability and Statistics", url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/", type: "Primary course", use: "Study confidence intervals, hypothesis tests, Bayesian updating and regression. Focus on assumptions, interpretation and what a p-value or interval does not mean." },
      { title: "MIT 18.650 — Statistics for Applications", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/", type: "Theory supplement", use: "Use the inference and testing lectures for likelihood-based procedures, test construction and asymptotic justification. Add multiple-testing methods separately." },
      {"title":"Penn State STAT 555 — Multiple Testing","url":"https://online.stat.psu.edu/stat555/node/56/","type":"Free lesson","use":"Study Lesson 4 for the multiple-testing problem, Bonferroni correction, false discovery/non-discovery rates and FDR estimation. Translate the genomics examples into simultaneous testing of candidate trading signals; dependent tests require additional treatment."}
    ]
  },
  "multivariate-statistics": {
    status: "partial",
    gap: "Still missing: an exercise-rich treatment of Wishart distributions, covariance-matrix sampling distributions, multivariate normal inference, Hotelling's T-squared, canonical correlation and discriminant analysis. Penn State STAT 555 adds a practical dimension-reduction/clustering supplement, but does not close the Wishart-theory gap. Create derivations and problems, including high-dimensional covariance estimation.",
    items: [
      { title: "Penn State STAT 505 — Applied Multivariate Statistical Analysis", url: "https://online.stat.psu.edu/stat505/", type: "Primary course", use: "Use the lessons on multivariate distributions, covariance matrices, multivariate normality, PCA, factor analysis and discriminant analysis. Work through examples and exercises." },
      { title: "MIT 18.650 — PCA and statistical methods", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/", type: "Supplement", use: "Use the PCA and regression lecture notes for matrix-based statistical modelling. Do not treat this as a replacement for full multivariate inference or Wishart theory." },
      {"title":"Penn State STAT 555 — Multivariate Statistics and Dimension Reduction","url":"https://online.stat.psu.edu/stat555/","type":"Free course supplement","use":"Use Lesson 16 and course material on clustering and dimension reduction as a practical supplement to PCA and high-dimensional analysis. Its bioinformatics setting differs from finance; it does not replace Wishart theory, Hotelling's T-squared or multivariate-normal derivations."}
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
      { title: "Stanford EE364A — Convex Optimization", url: "https://web.stanford.edu/class/ee364a/", type: "Lectures and exercises", use: "Use lecture notes and homework to practise convexity, KKT conditions, duality and numerical formulations. Implement selected problems in CVXPY." },
      {"title":"Stanford — Convex Optimization in Quantitative Finance","url":"https://stanford.edu/~boyd/papers/cvx-finance.html","type":"Free finance-specific slides and code","use":"Study quantitative-finance problems formulated as convex optimisation, then run linked CVXPY code and inspect data. Extend examples with transaction costs, turnover constraints and estimation-error sensitivity."}
    ]
  },
  "mathematical-modelling": {
    status: "partial",
    gap: "Still missing: an end-to-end financial modelling casebook covering problem formulation, assumptions, dimensional consistency, state variables, calibration, sensitivity, out-of-sample validation, model comparison and model-risk reporting. QuantEcon and MIT provide examples, but no single resource teaches and assesses the whole workflow using market data. Build reproducible case studies.",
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
    gap: "Still missing: a quant-focused lab sequence turning available numerical-analysis theory into tested implementations. Fundamentals of Numerical Computation covers floating-point arithmetic, conditioning, linear systems, least squares, nonlinear equations, interpolation and quadrature; SciPy supplies implementation references. Create exercises comparing stable/unstable algorithms, error bounds, convergence, solver tolerances and Monte Carlo error.",
    items: [
      { title: "Fundamentals of Numerical Computation", url: "https://fncbook.com/", type: "Free online textbook", use: "Use the chapters on floating-point arithmetic, conditioning, linear systems, least squares, nonlinear equations, interpolation and numerical integration. Run the code experiments." },
      { title: "SciPy — Scientific computing reference", url: "https://docs.scipy.org/doc/scipy/tutorial/", type: "Implementation reference", use: "Use optimize, integrate, linalg and stats tutorials to connect numerical algorithms to production Python routines. Check convergence and error rather than treating library output as exact." }
    ]
  },
  "stochastic-processes": {
    status: "sufficient",
    gap: "The introductory process theory is covered by MIT 6.041SC, QuantEcon and the added 16-week Free College course. Still missing: deeper martingale convergence/stopping-time proofs and a market-specific transition from generic queueing models to order-book event dynamics; use the UW measure-theoretic notes for the first gap and create the applied bridge for the second.",
    items: [
      { title: "MIT 6.041SC — Probabilistic Systems Analysis", url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/", type: "Primary course", use: "Study random processes, Markov chains, Poisson processes and limit behaviour. Use lecture notes, recitations and problem sets." },
      { title: "QuantEcon — Continuous-Time Markov Chains", url: "https://continuous-time-mcs.quantecon.org/", type: "Applied supplement", use: "Study memoryless distributions, Poisson processes, Markov property, forward/backward equations, stationarity and ergodicity. Implement the examples in Python." },
      {"title":"Free College: Stochastic Processes — Quant Guild","url":"https://github.com/romanmichaelpaolucci/Free-College-Stochastic-Processes","type":"Free 16-week course","use":"Follow the 16 lectures on Markov chains, Poisson/compound Poisson processes, CTMCs, renewal theory, queueing and Brownian motion. Complete derivations, exercises and computational demonstrations; this is a foundation course, not a market-microstructure course."},
      {"title":"NPTEL — Introduction to Queueing Theory","url":"https://nptel.ac.in/courses/117103017","type":"Free university course","use":"Study Kendall notation, Little's Law, PASTA, M/M/1 and M/M/c queues, birth–death models, M/G/1, priority queues and queueing networks. Prioritise order-waiting-time applications; an exchange order book is not identical to a service queue."},
      {"title":"UW–Madison — Measure-Theoretic Probability Notes","url":"https://people.math.wisc.edu/~roch/grad-prob/index.html","type":"Free graduate probability notes","use":"Use Notes 1–3 for measure-theoretic foundations and modes of convergence, Notes 4–9 for LLN/weak convergence/CLT, Notes 14–20 for martingales and optional sampling, and Notes 21–29 for Markov chains and Brownian motion. Focus on the convergence and martingale material beyond the introductory stochastic-process course."}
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
    gap: "Still missing: a unified module on multiple testing, FDR, sequential tests, alpha spending, optional stopping and repeatedly testing trading signals. Penn State STAT 555 Lesson 4 covers Bonferroni/FDR; UW notes include martingales and optional sampling. Neither provides the full applied trading workflow. Create simulations and a strategy-research case study.",
    items: [
      { title: "MIT 18.05 — Introduction to Probability and Statistics", url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/", type: "Primary course", use: "Study tests, p-values, confidence intervals and Bayesian comparisons. Work the exercises and state the null, alternative, test statistic and error rates for each." },
      { title: "MIT 18.650 — Statistics for Applications", url: "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/", type: "Theory supplement", use: "Use parametric testing and goodness-of-fit material for likelihood-ratio tests, power and assumptions. Add multiplicity and sequential-testing methods separately." },
      {"title":"Penn State STAT 555 — Lesson 4: Multiple Testing","url":"https://online.stat.psu.edu/stat555/node/56/","type":"Free lesson","use":"Work through the multiple-testing example, Bonferroni method and FDR estimation. Recreate it with thousands of simulated null trading signals and measure false discoveries."},
      {"title":"UW–Madison — Martingales and Optional Sampling Notes","url":"https://people.math.wisc.edu/~roch/grad-prob/index.html","type":"Free graduate probability notes","use":"Read Notes 14–20, especially optional sampling. Use these as the probability foundation for stopping times and why repeatedly checking a conventional test can invalidate naive error guarantees; supplement with dedicated sequential-testing material."}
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
    gap: "Still missing: a finance-focused, reproducible path connecting identification and causal inference to IV/2SLS, panel data, robust inference, cointegration and financial time series. Introduction to Econometrics with R and MIT 14.32 provide theory; OpenEconometrics adds 80 free Python teaching labs and replication material. Create a financial econometrics casebook using point-in-time data and explicit identification arguments.",
    items: [
      { title: "Introduction to Econometrics with R", url: "https://www.econometrics-with-r.org/", type: "Free online textbook", use: "Use the chapters on linear regression, inference, heteroskedasticity, time series and panel data. Reproduce examples in R or translate them to Python." },
      { title: "MIT 14.32 — Econometrics", url: "https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/pages/syllabus/", type: "Primary course", use: "Follow the syllabus from regression and inference through heteroskedasticity, autocorrelation, instrumental variables, simultaneous equations and policy evaluation. Complete the six problem sets and computer exercises." },
      {"title":"OpenEconometrics — Free Teaching and Replication Labs","url":"https://openeconometrics.com/teaching-labs","type":"Free Python labs","use":"Use the Econometrics and Advanced Econometrics labs for guided regression, inference and applied analysis. Download the student edition, run supplied Python scripts and inspect synthetic datasets; use replication labs where source-paper data and code are available."}
    ]
  },
  "stochastic-modelling": {
    status: "partial",
    gap: "Still missing: market-specific state models, order-arrival intensity estimation, queueing/limit-order-book dynamics, Hawkes order flow, calibration and diagnostics. Free College covers Markov chains, Poisson processes, CTMCs, renewal theory, queues and Brownian motion; NPTEL adds queueing theory. These establish foundations but do not calibrate a market model against exchange event data. Build that applied module.",
    items: [
      { title: "QuantEcon — Continuous-Time Markov Chains", url: "https://continuous-time-mcs.quantecon.org/", type: "Mathematical foundation", use: "Use Poisson arrivals, transition rates, generators, forward/backward equations and stationary distributions as the base for event-arrival models." },
      { title: "Avellaneda & Stoikov — High-Frequency Trading in a Limit Order Book", url: "https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf", type: "Market-model paper", use: "Read the model setup, reservation-price derivation, optimal bid/ask quotes and numerical illustrations. Re-derive assumptions and test how inventory risk and volatility change quotes." },
      {"title":"Free College: Stochastic Processes — Quant Guild","url":"https://github.com/romanmichaelpaolucci/Free-College-Stochastic-Processes","type":"Free 16-week course","use":"Use lectures on Poisson arrivals, nonhomogeneous/compound Poisson processes, CTMCs, renewal theory and queueing. Complete derivations and Python simulations before market-specific calibration."},
      {"title":"NPTEL — Introduction to Queueing Theory","url":"https://nptel.ac.in/courses/117103017","type":"Free university course","use":"Prioritise Kendall notation, Little's Law, M/M/1 and M/M/c, M/G/1, priority queues and queueing networks. Derive waiting-time/occupancy results, then identify which assumptions fail for a limit order book."}
    ]
  },
  "monte-carlo-methods": {
    status: "partial",
    gap: "Still missing: an advanced workbook for variance reduction, importance sampling, stratification/control variates, quasi-Monte Carlo, MCMC diagnostics and uncertainty quantification. CMU covers variance reduction, quasi-Monte Carlo and MCMC; Stan's reference adds R-hat and effective sample size. Create experiments comparing estimator bias, variance, RMSE, convergence and diagnostic failure modes.",
    items: [
      { title: "University of Edinburgh — Monte Carlo Methods", url: "https://www.maths.ed.ac.uk/~dsiska/MonteCarloMethods.pdf", type: "Primary lecture notes", use: "Study sections 1–3 for integration, convergence and random sampling; section 4 for antithetic and control variates. Implement each estimator and compare empirical standard errors." },
      { title: "CMU — Monte Carlo Methods and Applications", url: "https://geometrycollective.github.io/monte-carlo/mcma-fa2023.html", type: "Advanced lecture sequence", use: "Use the sessions on variance reduction, importance sampling, quasi-Monte Carlo, MCMC, SDEs and stochastic calculus. Download the linked slides and notebooks; treat this as the advanced practice route." },
      {"title":"CMU — Monte Carlo Methods and Applications","url":"https://geometrycollective.github.io/monte-carlo/mcma-fa2023.html","type":"Free advanced lecture sequence","use":"Use sessions on control variates, stratified/importance sampling, quasi-Monte Carlo, Metropolis–Hastings/MCMC, SDEs and stochastic calculus. Download linked slides, notebooks and notes; implement estimators and compare empirical RMSE."},
      {"title":"Stan — MCMC Convergence Diagnostics","url":"https://mc-stan.org/rstan/reference/Rhat.html","type":"Free technical reference","use":"Study split R-hat and effective sample size, including bulk and tail ESS. Apply to simulated chains and Bayesian estimates; diagnose poor mixing instead of accepting posterior summaries from unconverged chains."}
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
    gap: "Still missing: a rigorous graduate sequence with solved derivations for filtrations, adapted processes, Brownian motion, Itô integration, martingales, quadratic variation, Itô's formula, SDEs, Girsanov and Feynman–Kac. MIT 18.642 and CMU provide finance-oriented material; UW notes strengthen measure-theoretic prerequisites and cover martingales/Brownian motion. The remaining gap is a carefully checked bridge with full proofs, exercises and solutions, especially Girsanov and Feynman–Kac.",
    items: [
      { title: "MIT 18.642 — Topics in Mathematics with Applications in Finance", url: "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/lecture-notes/", type: "Primary finance-oriented course", use: "Use Lecture 14 for Brownian motion and quadratic variation, Lectures 24–25 for Itô integrals, Itô's formula and SDEs, and the linked slides/simulations. This is the main applied route for the topic." },
      { title: "Carnegie Mellon — Stochastic Calculus for Finance course notes", url: "https://dantes.io/resource/46-944-stochastic-calculus-for-finance", type: "Graduate theory supplement", use: "Use the linked course notes and problem sets for martingales, Brownian motion, Itô integration, Girsanov and risk-neutral measures. Check the linked source files and solve the exercises; retain the measure-theory and proof steps." },
      {"title":"UW–Madison — Measure-Theoretic Probability Notes","url":"https://people.math.wisc.edu/~roch/grad-prob/index.html","type":"Free graduate prerequisite","use":"Use Notes 1–3 for measure-theoretic foundations/convergence, Notes 14–20 for martingales/optional sampling and Notes 26–29 for Brownian motion. This strengthens prerequisites; it does not cover the full Itô integral/Girsanov syllabus."}
    ]
  },
  "market-microstructure": {
    status: "partial",
    gap: "Still missing: a current exchange-specific lab for NSE/BSE covering order types, matching sessions, price-time/queue priority, partial fills, modifications/cancellations, fees/rebates, disclosed quantity, market data and event-level reconstruction. NSE official trading-system/rulebook references and NISM explain matching. These are references, not a quantitative course; verify current circulars and build a parser/replay exercise from licensed event data.",
    items: [
      { title: "SEC — Equity Market Structure", url: "https://www.sec.gov/marketstructure", type: "Regulatory overview", use: "Use the market-structure materials to understand venues, order routing, displayed liquidity and regulatory context. Treat rules as jurisdiction-specific." },
      { title: "Nasdaq Trader — Fact Sheets and Guides", url: "https://www.nasdaqtrader.com/Trader.aspx?id=Support_FactSheets", type: "Venue mechanics", use: "Read the order types, routing strategies, midpoint liquidity, post-only orders, market-maker peg orders and order-entry reference guide. Use these as concrete examples, not universal rules for every exchange." },
      {"title":"NSE India — Equity Market Trading System","url":"https://www.nseindia.com/static/products-services/equity-market-trading-system","type":"Official Indian exchange documentation","use":"Study order books, timestamps, price-time priority, order conditions, passive/active orders and matching rules. Use as the India-specific starting point and verify current rules against latest NSE circulars/rulebooks before implementing."},
      {"title":"NISM — How Orders Are Matched and Converted into Trades","url":"https://www.nism.ac.in/knowledge_base/an-insight-into-various-back-office-operations-activities-in-securities-markets/","type":"Free Indian market-structure explainer","use":"Read section 5 for price-time priority, best-price matching, time priority at equal prices, trade confirmation and modification/cancellation context. This is an introductory explainer; exchange rulebooks remain authoritative."}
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
    gap: "Still missing: an end-to-end course joining quote optimisation, inventory control, adverse selection, queue position, latency, fees/rebates, hedging and PnL attribution under realistic fills. Avellaneda–Stoikov provides the analytical baseline; the MIT-licensed Daru simulator supplies L2/tape replay, queue-aware fills, quoting models, hedging and costed trade ledgers. Create guided experiments, calibrate parameters and document data/licensing limits.",
    items: [
      { title: "Avellaneda & Stoikov — High-Frequency Trading in a Limit Order Book", url: "https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf", type: "Primary academic paper", use: "Derive the reservation price and optimal quote distances. Reproduce the numerical experiment, then vary inventory, volatility and order-arrival intensity." },
      { title: "Nasdaq Trader — Fact Sheets and Guides", url: "https://www.nasdaqtrader.com/Trader.aspx?id=Support_FactSheets", type: "Venue documentation", use: "Use the order-type, routing-strategy and market-maker order guides to map quote behaviour to actual venue instructions. For a chosen venue, then inspect its current rulebook for priority and fee details." },
      {"title":"DaruFinance — Quant Market-Making Simulator","url":"https://github.com/DaruFinance/quant-mm-simulator","type":"Open-source practical simulator (MIT)","use":"Inspect README and run the event-driven simulator on sample L2 snapshots and trade tape. Study queue-aware fills, Avellaneda–Stoikov/Cartea–Jaimungal/GLFT quoting, hedging, costed fills and markout/adverse-selection PnL. Extend with parameter calibration and controlled experiments; check data suitability before treating results as evidence."}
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
    gap: "Still missing: a tested leakage-resistant framework covering point-in-time data, survivorship/look-ahead bias, corporate actions, event-time execution, realistic fills, costs, market impact, capacity, walk-forward validation and selection bias. Backtrader is an implementation reference, Bailey et al. cover overfitting, and Trading.HK adds free lessons on point-in-time universes, costs, walk-forward tests and robustness. Build an auditable framework; the short course does not solve execution realism or capacity.",
    items: [
      { title: "Backtrader — Documentation", url: "https://www.backtrader.com/docu/", type: "Implementation reference", use: "Use data feeds, strategies, order execution, commissions, slippage and analyzers to build a small event-driven backtest. Verify whether its fill assumptions match the market being modelled." },
      { title: "Probability of Backtest Overfitting — Bailey et al.", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2326253", type: "Research paper", use: "Study the motivation and method for estimating backtest overfitting. Extract why repeated strategy selection invalidates naive holdout results; reproduce the core experiment if possible." },
      {"title":"Trading.HK — Backtesting Methodology","url":"https://trading.hk/courses/backtesting-methodology?lang=en","type":"Free self-study reading course","use":"Complete all three lessons: point-in-time data and survivorship-safe universe; transaction costs plus out-of-sample/walk-forward testing; performance reports and robustness checks. Extend to execution assumptions, market impact and capacity, which the short course does not fully cover."}
    ]
  },
  "risk-management": {
    status: "partial",
    gap: "Still missing: a practical desk-level risk system implementing VaR/Expected Shortfall, stress testing, tail/liquidity risk, concentration limits, drawdown controls, model risk, monitoring and kill-switch governance. Copenhagen QRM notes add mathematical VaR/ES treatment; RBI and Basel add governance context. Build a reproducible risk-control lab and distinguish trading-desk controls from bank regulatory capital.",
    items: [
      { title: "RBI — Guidance Note on Market Risk Management (2025)", url: "https://www.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=4788", type: "India-specific regulatory reference", use: "Read policy framework, risk identification, monitoring, model governance, reporting and trading-book risk controls. Use as governance context, not as a substitute for desk-level quantitative methods." },
      { title: "BIS Basel Consolidated Guidelines — Stress Testing", url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/30", type: "Regulatory principles", use: "Study stress-test objectives, governance, methodologies, documentation, implementation and oversight. Build scenarios and explain limitations." },
      { title: "John Hull — Derivatives textbook contents", url: "https://www.pearson.com/en-us/subject-catalog/p/options-futures-and-other-derivatives/P200000005938", type: "Textbook chapter map", use: "Use the chapters on VaR/expected shortfall, volatility and correlation estimation, credit and model risk as a finance-specific supplement. Paid textbook." },
      {"title":"University of Copenhagen — Quantitative Risk Management Notes","url":"https://noter.math.ku.dk/QRMv2.pdf","type":"Free university lecture notes","use":"Study loss distributions, VaR and Expected Shortfall, estimation/computation of risk measures and dependence/tail risk. Derive measures and reproduce calculations; pair this mathematical treatment with RBI/Basel governance material."}
    ]
  }
};
