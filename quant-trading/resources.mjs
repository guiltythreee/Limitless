// Curated, topic-specific learning resources. "use" tells learners exactly what to extract.
export const QUANT_TOPIC_RESOURCES = {
  "calculus": {
    "status": "sufficient",
    "gap": "No dedicated gap for the listed scope. Add a short quant-focused problem set later.",
    "items": [
      {
        "title": "MIT 18.01SC — Single Variable Calculus",
        "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
        "type": "Primary course",
        "use": "Work through limits, continuity, derivatives, Taylor approximation, integration and improper integrals. Prioritise lecture notes, worked examples, problem sets and exams; skip applications unrelated to modelling."
      },
      {
        "title": "Paul's Online Math Notes — Calculus I & II",
        "url": "https://tutorial.math.lamar.edu/",
        "type": "Practice and reference",
        "use": "Use the Calculus I sections on limits and derivatives, then Calculus II sections on integration, sequences and series. Solve the practice problems after each MIT unit."
      }
    ]
  },
  "linear-algebra": {
    "status": "sufficient",
    "gap": "SVD and numerical conditioning need a dedicated applied exercise; core theory is covered.",
    "items": [
      {
        "title": "MIT 18.06 — Linear Algebra",
        "url": "https://web.mit.edu/18.06/www/",
        "type": "Primary course",
        "use": "Study lectures 1–10 for spaces, rank and basis; 14–17 for orthogonality, projections and least squares; 21–24 for eigenvalues and diagonalisation. Use the course problem sets."
      },
      {
        "title": "MIT 18.06 — Topic-indexed video lectures",
        "url": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/",
        "type": "Video reference",
        "use": "Use lectures 4, 15–17 and 21–22 for LU, projections, least squares and eigenstructure. Add SVD and conditioning from the course notes/text references."
      }
    ]
  },
  "real-analysis": {
    "status": "partial",
    "gap": "No free, solved exercise set was verified that walks through a.s./in-probability/Lp/weak convergence implications with full solutions; 18.175 problem sets lack published solutions.",
    "items": [
      {
        "title": "MIT 18.100B — Real Analysis",
        "url": "https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/",
        "type": "Primary course",
        "use": "Follow the syllabus and lecture notes for sequences, limits, continuity, compactness, differentiation and integration. Complete proof exercises rather than only watching lectures."
      },
      {
        "title": "UW–Madison — Measure-Theoretic Probability Notes",
        "url": "https://people.math.wisc.edu/~roch/grad-prob/index.html",
        "type": "Rigorous probability bridge (free notes)",
        "use": "After MIT real analysis, study Notes 1–3 for measure-theoretic foundations and modes of convergence; Notes 4–9 for LLN, weak convergence and CLT; Notes 14–20 for martingales and optional sampling. Use this to bridge analysis to probability, not as a substitute for real analysis."
      },
      {
        "title": "MIT 18.175 — Theory of Probability (Spring 2014) lecture notes",
        "url": "https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/resources/lecture-notes/",
        "type": "Course materials",
        "use": "After 18.100B, work the lecture slides and problem sets on measure-theoretic probability (convergence of random variables, laws of large numbers, CLT). Only some slides and problem sets (e.g. PS4, PS5, PS8) are listed, so there are no solutions."
      },
      {
        "title": "CMU 36-705 Intermediate Statistics (Wasserman) — lectures and homework",
        "url": "https://www.stat.cmu.edu/~larry/=stat705",
        "type": "Lecture notes + problem sets",
        "use": "Use the early lectures on inequalities and convergence (in probability, in distribution, a.s., Lp) plus Homework 1-3 as short proof/problem practice linking analysis to probability convergence. Skip the later estimation/Bayes lectures here."
      }
    ]
  },
  "probability": {
    "status": "sufficient",
    "gap": "Probability is taught in full in the Probability section on Limitless; the items below are the outside course and lectures that go with it. Add more interview-style probability problems after the course.",
    "items": [
      {
        "title": "Limitless Probability section",
        "url": "https://limitless.beyondthelimits.workers.dev/probability/",
        "type": "Limitless course (in this site)",
        "use": "Do the full probability course here first: conditioning, Bayes, random variables, expectation and distributions. Return to the Quant Trading labs and the interview notes for trading-style problems."
      },
      {
        "title": "Harvard Statistics 110 — Probability",
        "url": "https://stat110.hsites.harvard.edu/",
        "type": "Primary course and free textbook",
        "use": "Follow the lecture sequence and the free Introduction to Probability text. Cover conditioning, Bayes, independence, random variables, expectation, common distributions, joint distributions, transformations, LLN and CLT."
      },
      {
        "title": "Harvard Stat 110 — Lecture playlist and topic list",
        "url": "https://stat110.hsites.harvard.edu/youtube",
        "type": "Lectures and practice guidance",
        "use": "Use the lecture index to pair each textbook section with a worked lecture. Attempt problems before watching the solutions."
      }
    ]
  },
  "combinatorics": {
    "status": "sufficient",
    "gap": "Generating functions and advanced occupancy problems need additional problem sets beyond the core course.",
    "items": [
      {
        "title": "MIT 6.042J — Mathematics for Computer Science",
        "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/",
        "type": "Primary notes",
        "use": "Read chapters 9–12 for sums, asymptotics, recurrences, counting and generating functions; chapters 14–20 for discrete probability. Work the corresponding recitations."
      },
      {
        "title": "MIT 6.042J — Interactive course",
        "url": "https://openlearninglibrary.mit.edu/courses/course-v1:OCW+6.042J+2T2019/about",
        "type": "Guided practice",
        "use": "Use the discrete structures and counting units to practise proofs, bijections, inclusion–exclusion, recurrences and modular arithmetic."
      }
    ]
  },
  "game-theory": {
    "status": "partial",
    "gap": "The Game Theory section on Limitless teaches utility, Nash equilibrium, mixed strategies, zero-sum games, backward induction, bargaining, repeated games, adverse selection, Glosten–Milgrom spreads and auctions; the outside courses below go further. No verified free auction-theory notes or poker and market-game problem set were found; the Labs section adds trading-style games.",
    "items": [
      {
        "title": "Limitless Game Theory section",
        "url": "https://limitless.beyondthelimits.workers.dev/game-theory/",
        "type": "Limitless course (in this site)",
        "use": "Study the lessons here first, especially adverse selection, Glosten–Milgrom spreads, auctions and the winner's curse. Then use the outside lectures below to go further, and the Labs section for the trading games."
      },
      {
        "title": "Open Yale Courses ECON 159 - Game Theory (Polak)",
        "url": "https://oyc.yale.edu/node/668",
        "type": "Free university course (video + notes)",
        "use": "Work lectures 1-10 (best response, Nash, mixed strategies), 13-20 (backward induction, subgame perfection) and 23-24 (asymmetric information, signalling, auctions). CC BY-NC-SA 3.0; skip evolutionary-stability lectures on a first pass."
      },
      {
        "title": "MIT 14.12 — lecture notes (Fall 2025; includes notes used in 2012)",
        "url": "https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2025/lists/lecture-notes/",
        "type": "Free university lecture notes",
        "use": "Read chapters 2 (decision theory/expected utility), 6 (Nash), 9 (backward induction) and 14-16 (incomplete information, the basis for adverse selection and informed-trader models). No auctions chapter."
      },
      {
        "title": "MIT 14.12 — problem sets, exams and course materials (Fall 2025)",
        "url": "https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2025/download/",
        "type": "Problem sets and exams",
        "use": "Use the Fall 2025 problem sets, exams and accompanying materials as current practice after each unit. This is the newer course offering, not an archive of the Fall 2012 problem-set collection; attempt each problem before opening solutions."
      },
      {
        "title": "Glosten-Milgrom (1985) study notes (R. Liu, 2024)",
        "url": "https://ronming1303.github.io/documents/Glosten_Milgrom_1985_.pdf",
        "type": "Third-party notes (unofficial)",
        "use": "Work through the market-maker zero-profit pricing and the binary-value case that gives closed-form bid/ask and spread, to see how adverse selection creates the spread. These are student notes, not the original paper; check against the JFE 1985 article."
      }
    ]
  },
  "statistics": {
    "status": "sufficient",
    "gap": "Robust statistics and bootstrap need a focused applied notebook; the course provides the statistical foundation.",
    "items": [
      {
        "title": "MIT 18.05 — Introduction to Probability and Statistics",
        "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
        "type": "Primary course",
        "use": "Use the units on data, distributions, estimation, confidence intervals, hypothesis tests and regression. Complete problem sets and exams."
      },
      {
        "title": "OpenIntro Statistics",
        "url": "https://www.openintro.org/book/os/",
        "type": "Free textbook and exercises",
        "use": "Read the descriptive statistics, sampling distributions, confidence intervals and inference chapters. Use exercises for estimation and interpretation practice."
      }
    ]
  },
  "mathematical-statistics": {
    "status": "sufficient",
    "gap": "Theoretical derivations are covered; a quant-specific estimator comparison case study should be authored.",
    "items": [
      {
        "title": "MIT 18.650 — Statistics for Applications",
        "url": "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/",
        "type": "Primary course",
        "use": "Prioritise parametric inference, maximum likelihood, method of moments, hypothesis testing, regression, PCA and GLMs. Read lecture notes and solve problem sets."
      },
      {
        "title": "MIT 18.650 — Syllabus and topic map",
        "url": "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/pages/syllabus/",
        "type": "Study checklist",
        "use": "Use the syllabus to verify coverage of likelihood, Fisher information, asymptotic theory and testing; supplement with the lecture notes for derivations."
      }
    ]
  },
  "statistical-inference": {
    "status": "partial",
    "gap": "No verified free source puts frequentist CIs, LR/Wald/score tests and Bayesian credible intervals side by side with worked problems; that comparison problem set still needs to be written.",
    "items": [
      {
        "title": "MIT 18.05 — Introduction to Probability and Statistics",
        "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
        "type": "Primary course",
        "use": "Study confidence intervals, hypothesis tests, Bayesian updating and regression. Focus on assumptions, interpretation and what a p-value or interval does not mean."
      },
      {
        "title": "MIT 18.650 — Statistics for Applications",
        "url": "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/",
        "type": "Theory supplement",
        "use": "Use the inference and testing lectures for likelihood-based procedures, test construction and asymptotic justification. Add multiple-testing methods separately."
      },
      {
        "title": "Penn State STAT 555 — Multiple Testing",
        "url": "https://online.stat.psu.edu/stat555/node/56/",
        "type": "Free lesson",
        "use": "Study Lesson 4 for the multiple-testing problem, Bonferroni correction, false discovery/non-discovery rates and FDR estimation. Translate the genomics examples into simultaneous testing of candidate trading signals; dependent tests require additional treatment."
      },
      {
        "title": "CMU 36-705 Intermediate Statistics (Wasserman) — lectures and homework",
        "url": "https://www.stat.cmu.edu/~larry/=stat705",
        "type": "Lecture notes + problem sets",
        "use": "Do the lectures and Homework 1-13 on confidence intervals, likelihood and testing for the theory problem set (27 numbered lectures); work the proofs, not just reading."
      },
      {
        "title": "Stanford STATS 300C (Candès) — Theory of Statistics III notes",
        "url": "https://web.stanford.edu/~lindrew/stats300C.pdf",
        "type": "Lecture notes (free PDF)",
        "use": "Read the global testing, FWER (Bonferroni, Holm) and FDR (Benjamini-Hochberg, Storey) sections for a finance-neutral treatment of multiplicity; skip knockoffs/causality on first pass."
      }
    ]
  },
  "multivariate-statistics": {
    "status": "partial",
    "gap": "Exercise-rich derivations for Wishart sampling theory, Hotelling's T-squared, canonical correlation and high-dimensional covariance estimation are still to be written; the Stanford notes supply the theory. See Labs.",
    "items": [
      {
        "title": "Penn State STAT 505 — Applied Multivariate Statistical Analysis",
        "url": "https://online.stat.psu.edu/stat505/",
        "type": "Primary course",
        "use": "Use the lessons on multivariate distributions, covariance matrices, multivariate normality, PCA, factor analysis and discriminant analysis. Work through examples and exercises."
      },
      {
        "title": "MIT 18.650 — PCA and statistical methods",
        "url": "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/",
        "type": "Supplement",
        "use": "Use the PCA and regression lecture notes for matrix-based statistical modelling. Do not treat this as a replacement for full multivariate inference or Wishart theory."
      },
      {
        "title": "Penn State STAT 555 — Multivariate Statistics and Dimension Reduction",
        "url": "https://online.stat.psu.edu/stat555/",
        "type": "Free course supplement",
        "use": "Use Lesson 16 and course material on clustering and dimension reduction as a practical supplement to PCA and high-dimensional analysis. Its bioinformatics setting differs from finance; it does not replace Wishart theory, Hotelling's T-squared or multivariate-normal derivations."
      },
      {
        "title": "Stanford STATS 305C — Multivariate Normal Theory",
        "url": "https://web.stanford.edu/class/stats305c/slides/Normal_Theory.html",
        "type": "Free lecture slides",
        "use": "Covers the multivariate normal, the Wishart distribution and Hotelling's T-squared. Work through the Wishart and T-squared sections to close the sampling-theory gap; skip the non-central material on a first pass."
      }
    ]
  },
  "multivariable-calculus": {
    "status": "sufficient",
    "gap": "No major gap; connect Hessians and Jacobians to optimisation and covariance transformations in exercises.",
    "items": [
      {
        "title": "MIT 18.02SC — Multivariable Calculus",
        "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
        "type": "Primary course",
        "use": "Follow vectors and matrices, partial derivatives, chain rule, gradients, Hessians, Lagrange multipliers, multiple integrals and change of variables. Use recitations and solved exams."
      },
      {
        "title": "MIT 18.02SC — Course map",
        "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/",
        "type": "Topic index",
        "use": "Use the four course blocks to locate the exact lessons for gradients, constrained optimisation, Jacobians and multiple integrals."
      }
    ]
  },
  "differential-equations": {
    "status": "sufficient",
    "gap": "The deterministic ODE sequence is well covered; stochastic differential equations belong in the later stochastic-calculus topic.",
    "items": [
      {
        "title": "MIT 18.03SC — Differential Equations",
        "url": "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/",
        "type": "Primary course",
        "use": "Study first- and second-order ODEs, linear systems, matrix exponentials, stability and numerical solutions. Use problem sets and exams."
      },
      {
        "title": "MIT 18.03SC — Course materials",
        "url": "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/",
        "type": "Topic index",
        "use": "Use the syllabus and lecture sequence to select material on systems, eigenvalues, phase portraits and differential-equation applications."
      }
    ]
  },
  "number-theory": {
    "status": "sufficient",
    "gap": "Elementary number theory is covered; modular arithmetic should be practised through implementation problems.",
    "items": [
      {
        "title": "MIT 6.042J — Number Theory and Discrete Mathematics",
        "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/",
        "type": "Primary notes",
        "use": "Read chapter 4 for divisibility, gcd, Euclidean algorithm, primes and modular arithmetic. Use chapters 9–12 for recurrence and counting links."
      },
      {
        "title": "CP-Algorithms — Integer factorization",
        "url": "https://cp-algorithms.com/algebra/factorization.html",
        "type": "Implementation reference",
        "use": "Use the Euclidean algorithm, modular arithmetic, modular inverse and linear Diophantine equation articles. Implement each algorithm and test boundary cases."
      }
    ]
  },
  "optimization": {
    "status": "sufficient",
    "gap": "Core convex optimisation is covered; add a practical solver lab for constrained portfolio and execution problems.",
    "items": [
      {
        "title": "Convex Optimization — Boyd and Vandenberghe",
        "url": "https://web.stanford.edu/~boyd/cvxbook/",
        "type": "Primary textbook (free online)",
        "use": "Read chapters 2–5 for convex sets/functions, convex problems, duality and optimality; use chapters 9–11 for unconstrained, constrained and interior-point methods."
      },
      {
        "title": "Stanford EE364A — Convex Optimization",
        "url": "https://web.stanford.edu/class/ee364a/",
        "type": "Lectures and exercises",
        "use": "Use lecture notes and homework to practise convexity, KKT conditions, duality and numerical formulations. Implement selected problems in CVXPY."
      },
      {
        "title": "Stanford — Convex Optimization in Quantitative Finance",
        "url": "https://stanford.edu/~boyd/papers/cvx-finance.html",
        "type": "Free finance-specific slides and code",
        "use": "Study quantitative-finance problems formulated as convex optimisation, then run linked CVXPY code and inspect data. Extend examples with transaction costs, turnover constraints and estimation-error sensitivity."
      }
    ]
  },
  "mathematical-modelling": {
    "status": "partial",
    "gap": "No single free resource teaches and assesses the whole modelling workflow on market data. The Labs section provides a modelling casebook outline with checks.",
    "items": [
      {
        "title": "QuantEcon — Lectures",
        "url": "https://quantecon.org/lectures/",
        "type": "Applied modelling library",
        "use": "Select introductory and intermediate quantitative economics lectures. Reconstruct assumptions, state variables, equations, calibration and comparative statics in each model."
      },
      {
        "title": "Federal Reserve SR 26-2 — Revised Guidance on Model Risk Management (17 Apr 2026)",
        "url": "https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm",
        "type": "Regulatory guidance",
        "use": "Read for how model purpose, validation, ongoing monitoring and governance are framed. It replaces SR 11-7 (2011); the older letter is still widely cited in industry material."
      }
    ]
  },
  "python": {
    "status": "sufficient",
    "gap": "No major gap; use finance-oriented exercises rather than generic beginner projects.",
    "items": [
      {
        "title": "Python Official Tutorial",
        "url": "https://docs.python.org/3/tutorial/",
        "type": "Primary language reference",
        "use": "Study control flow, data structures, functions, modules, files, exceptions, classes, iterators and generators. Complete the tutorial examples yourself."
      },
      {
        "title": "QuantEcon — Python Programming for Economics and Finance",
        "url": "https://python-programming.quantecon.org/intro.html",
        "type": "Applied course",
        "use": "Use chapters 1–8 for Python essentials and object-oriented programming; later use the code-quality, debugging and longer-program sections for research workflow."
      }
    ]
  },
  "scientific-python": {
    "status": "sufficient",
    "gap": "The library documentation is strong; a reproducible end-to-end market-data notebook should be authored as an integration exercise.",
    "items": [
      {
        "title": "QuantEcon — Scientific Python, NumPy, SciPy and Pandas",
        "url": "https://python-programming.quantecon.org/intro.html",
        "type": "Applied course",
        "use": "Study chapters 9–12 for scientific computing, NumPy, Matplotlib and SciPy; chapter 17 for Pandas. Practise arrays, broadcasting, joins, time indexes and optimisation."
      },
      {
        "title": "Scientific Python Lectures",
        "url": "https://lectures.scientific-python.org/",
        "type": "Reference and exercises",
        "use": "Use the NumPy, SciPy, Matplotlib and pandas sections as targeted reference. Reproduce examples and compare vectorised operations with loops."
      }
    ]
  },
  "cpp": {
    "status": "sufficient",
    "gap": "Core modern C++ is covered; low-latency concurrency and profiling require a specialised systems lab later.",
    "items": [
      {
        "title": "LearnCpp",
        "url": "https://www.learncpp.com/",
        "type": "Primary course",
        "use": "Follow the sequence through fundamentals, functions, classes, templates, standard library, move semantics, smart pointers and exceptions. Write and compile every example."
      },
      {
        "title": "cppreference — C++ Standard Library",
        "url": "https://en.cppreference.com/w/",
        "type": "Language/library reference",
        "use": "Use as a reference for containers, algorithms, iterators, memory, atomics and threads. Do not read it linearly; consult it while implementing."
      }
    ]
  },
  "data-structures-algorithms": {
    "status": "sufficient",
    "gap": "The standard interview/contest algorithms are well covered; add complexity and cache-behaviour profiling in the numerical-methods/systems work.",
    "items": [
      {
        "title": "MIT 6.006 — Introduction to Algorithms",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
        "type": "Primary course",
        "use": "Study asymptotic analysis, sorting, hashing, heaps, trees, graph algorithms and dynamic programming. Complete problem sets rather than only watching lectures."
      },
      {
        "title": "CP-Algorithms",
        "url": "https://cp-algorithms.com/",
        "type": "Implementation reference",
        "use": "Use the data structures, graph, string and dynamic programming sections as a reference after deriving each algorithm. Implement and test independently."
      }
    ]
  },
  "competitive-programming": {
    "status": "sufficient",
    "gap": "A curated rating/tag ladder and a quant-interview problem set should be maintained internally; external platforms supply the practice engine.",
    "items": [
      {
        "title": "CSES Problem Set",
        "url": "https://cses.fi/problemset/",
        "type": "Structured problem bank",
        "use": "Complete Introductory Problems first, then Sorting and Searching, Dynamic Programming, Graph Algorithms, Range Queries and Mathematics. Record failed approaches and proofs."
      },
      {
        "title": "Codeforces EDU",
        "url": "https://codeforces.com/edu/courses/",
        "type": "Guided problem courses",
        "use": "Use the binary search, two pointers, segment tree and graph courses after the corresponding fundamentals. Solve before opening editorials."
      }
    ]
  },
  "trading-systems-engineering": {
    "status": "partial",
    "gap": "No free end-to-end course on the market-data to order-management stack; the Labs section builds a replay and latency-measurement exercise.",
    "items": [
      {
        "title": "MIT — The Missing Semester of Your CS Education",
        "url": "https://missing.csail.mit.edu/",
        "type": "Primary course (free)",
        "use": "Do the shell, command-line environment, development tools, debugging and profiling, and Git lectures. Notes and videos are published with the course."
      },
      {
        "title": "Carl Cook — When a Microsecond Is an Eternity: High Performance Trading Systems in C++ (CppCon 2017)",
        "url": "https://isocpp.org/blog/2018/09/cppcon-2017-when-a-microsecond-is-an-eternity-high-performance-trading-syst",
        "type": "Conference talk",
        "use": "Watch for how a real trading firm designs low-latency C++. Return to it once you have finished the C++ topic."
      },
      {
        "title": "Optiver — Designing low-latency C++ systems (CppCon 2024 talk by David Gross)",
        "url": "https://www.optiver.com/insights/technology-blog/designing-low-latency-cpp-systems/",
        "type": "Company article with embedded talk",
        "use": "A summary page for the CppCon talk on concurrent data structures and low-latency design; open the embedded video for the detail."
      },
      {
        "title": "Bilokon & Gunduz — C++ Design Patterns for Low-latency Applications Including HFT",
        "url": "https://arxiv.org/abs/2309.04259v1",
        "type": "Research paper",
        "use": "Benchmarks low-latency techniques (cache warming, constexpr, a Disruptor-style queue); use it as a checklist of effects to measure yourself."
      }
    ]
  },
  "numerical-methods": {
    "status": "partial",
    "gap": "The authored six-lesson finance-computation course now applies the theory to valuation, calibration, trees and PDEs; external resources remain the source for general numerical-analysis depth.",
    "items": [
      {
        "title": "Fundamentals of Numerical Computation",
        "url": "https://fncbook.com/",
        "type": "Free online textbook",
        "use": "Use the chapters on floating-point arithmetic, conditioning, linear systems, least squares, nonlinear equations, interpolation and numerical integration. Run the code experiments."
      },
      {
        "title": "SciPy — Scientific computing reference",
        "url": "https://docs.scipy.org/doc/scipy/tutorial/",
        "type": "Implementation reference",
        "use": "Use optimize, integrate, linalg and stats tutorials to connect numerical algorithms to production Python routines. Check convergence and error rather than treating library output as exact."
      },
      {
        "title": "MIT 18.335J — Introduction to Numerical Methods (Spring 2019)",
        "url": "https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/",
        "type": "Graduate course (free)",
        "use": "Use the floating-point, conditioning and numerical linear algebra lectures and the problem sets for rigorous error analysis. Graduate level: take the first third before the eigenvalue and iterative-solver material."
      }
    ]
  },
  "stochastic-processes": {
    "status": "partial",
    "gap": "Deeper martingale-convergence and optional-stopping exercises beyond the UW notes are still to be written; order-book dynamics are handled under Stochastic Modelling. See Labs.",
    "items": [
      {
        "title": "MIT 6.041SC — Probabilistic Systems Analysis",
        "url": "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/",
        "type": "Primary course",
        "use": "Study random processes, Markov chains, Poisson processes and limit behaviour. Use lecture notes, recitations and problem sets."
      },
      {
        "title": "QuantEcon — Continuous-Time Markov Chains",
        "url": "https://continuous-time-mcs.quantecon.org/",
        "type": "Applied supplement",
        "use": "Study memoryless distributions, Poisson processes, Markov property, forward/backward equations, stationarity and ergodicity. Implement the examples in Python."
      },
      {
        "title": "Free College: Stochastic Processes — Quant Guild",
        "url": "https://github.com/romanmichaelpaolucci/Free-College-Stochastic-Processes",
        "type": "Free 16-week course",
        "use": "Follow the 16 lectures on Markov chains, Poisson/compound Poisson processes, CTMCs, renewal theory, queueing and Brownian motion. Complete derivations, exercises and computational demonstrations; this is a foundation course, not a market-microstructure course."
      },
      {
        "title": "NPTEL — Introduction to Queueing Theory",
        "url": "https://nptel.ac.in/courses/117103017",
        "type": "Free university course",
        "use": "Study Kendall notation, Little's Law, PASTA, M/M/1 and M/M/c queues, birth–death models, M/G/1, priority queues and queueing networks. Prioritise order-waiting-time applications; an exchange order book is not identical to a service queue."
      },
      {
        "title": "UW–Madison — Measure-Theoretic Probability Notes",
        "url": "https://people.math.wisc.edu/~roch/grad-prob/index.html",
        "type": "Free graduate probability notes",
        "use": "Use Notes 1–3 for measure-theoretic foundations and modes of convergence, Notes 4–9 for LLN/weak convergence/CLT, Notes 14–20 for martingales and optional sampling, and Notes 21–29 for Markov chains and Brownian motion. Focus on the convergence and martingale material beyond the introductory stochastic-process course."
      }
    ]
  },
  "regression": {
    "status": "sufficient",
    "gap": "The core regression material is covered; add a financial return-prediction exercise with strict time-ordered validation.",
    "items": [
      {
        "title": "An Introduction to Statistical Learning (ISLR)",
        "url": "https://www.statlearning.com/",
        "type": "Free textbook and labs",
        "use": "Read the regression chapter for least squares, diagnostics and qualitative predictors; then regularisation and classification chapters for ridge, lasso and logistic regression. Complete labs."
      },
      {
        "title": "MIT 18.650 — Statistics for Applications",
        "url": "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/",
        "type": "Theory supplement",
        "use": "Use the regression lecture notes and problem sets for matrix derivations, inference and model assumptions."
      }
    ]
  },
  "hypothesis-testing": {
    "status": "partial",
    "gap": "Alpha-spending/group-sequential designs (O'Brien-Fleming, Pocock) not verified from a free source; the simulation + trading-signal case study still has to be built.",
    "items": [
      {
        "title": "MIT 18.05 — Introduction to Probability and Statistics",
        "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
        "type": "Primary course",
        "use": "Study tests, p-values, confidence intervals and Bayesian comparisons. Work the exercises and state the null, alternative, test statistic and error rates for each."
      },
      {
        "title": "MIT 18.650 — Statistics for Applications",
        "url": "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/",
        "type": "Theory supplement",
        "use": "Use parametric testing and goodness-of-fit material for likelihood-ratio tests, power and assumptions. Add multiplicity and sequential-testing methods separately."
      },
      {
        "title": "Penn State STAT 555 — Lesson 4: Multiple Testing",
        "url": "https://online.stat.psu.edu/stat555/node/56/",
        "type": "Free lesson",
        "use": "Work through the multiple-testing example, Bonferroni method and FDR estimation. Recreate it with thousands of simulated null trading signals and measure false discoveries."
      },
      {
        "title": "UW–Madison — Martingales and Optional Sampling Notes",
        "url": "https://people.math.wisc.edu/~roch/grad-prob/index.html",
        "type": "Free graduate probability notes",
        "use": "Read Notes 14–20, especially optional sampling. Use these as the probability foundation for stopping times and why repeatedly checking a conventional test can invalidate naive error guarantees; supplement with dedicated sequential-testing material."
      },
      {
        "title": "Harvey & Liu — Backtesting (J. Portfolio Mgmt 2015)",
        "url": "https://people.duke.edu/~charvey/Research/Published_Papers/P120_Backtesting.PDF",
        "type": "Paper (free PDF)",
        "use": "Read fully: converts a backtest Sharpe ratio to a t-stat and applies Bonferroni/Holm/BHY haircuts for number of trials. Reproduce its 200-test example in Python."
      },
      {
        "title": "Harvey & Liu — False (and Missed) Discoveries in Financial Economics",
        "url": "https://arxiv.org/pdf/2006.04269",
        "type": "Paper (free arXiv)",
        "use": "Read the introduction and double-bootstrap method to learn FDR hurdles and Type II error calibration; skip the empirical fund application."
      },
      {
        "title": "Bailey & López de Prado — The Deflated Sharpe Ratio",
        "url": "https://papers.ssrn.com/abstract=2460551",
        "type": "Paper (SSRN)",
        "use": "Use for selection bias across many strategy trials and non-normal returns; implement the deflated Sharpe on a simulated trial set. Check SSRN for the download link."
      },
      {
        "title": "Johari, Pekelis & Walsh — Always Valid Inference",
        "url": "https://arxiv.org/abs/1512.04922",
        "type": "Paper (free arXiv)",
        "use": "Read for optional stopping/peeking and always-valid p-values; simulate repeated peeking at a signal's t-stat and compare with these corrections."
      },
      {
        "title": "Stanford STATS 300C (Candès) — notes",
        "url": "https://web.stanford.edu/~lindrew/stats300C.pdf",
        "type": "Lecture notes (free PDF)",
        "use": "Use the FWER/FDR chapters (Holm, BH, Storey) as the theory behind the haircut methods."
      }
    ]
  },
  "time-series": {
    "status": "sufficient",
    "gap": "Core forecasting and ARIMA are covered; volatility clustering and regime changes need an applied financial-data extension.",
    "items": [
      {
        "title": "Forecasting: Principles and Practice (3rd ed.)",
        "url": "https://otexts.com/fpp3/",
        "type": "Free online textbook",
        "use": "Read chapters 2–5 for graphics, decomposition and diagnostics; 7–9 for regression, smoothing and ARIMA; use forecast evaluation and practical issues chapters for validation. Do not random-shuffle time series."
      },
      {
        "title": "statsmodels — Time Series Analysis",
        "url": "https://www.statsmodels.org/stable/tsa.html",
        "type": "Implementation reference",
        "use": "Use AR, ARIMA, state-space and diagnostic documentation to fit models after understanding the assumptions. Compare residuals and out-of-sample forecasts."
      }
    ]
  },
  "econometrics": {
    "status": "partial",
    "gap": "A six-lesson authored course now covers regression specification, HAC inference, unit roots/cointegration, GARCH, panel/factor regressions and identification/forecast evaluation. The existing spurious-regression lab remains; additional fully verified hands-on datasets and deeper structural econometrics remain follow-up work.",
    "items": [
      {
        "title": "Introduction to Econometrics with R",
        "url": "https://www.econometrics-with-r.org/",
        "type": "Free online textbook",
        "use": "Use the chapters on linear regression, inference, heteroskedasticity, time series and panel data. Reproduce examples in R or translate them to Python."
      },
      {
        "title": "MIT 14.32 — Econometrics",
        "url": "https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/pages/syllabus/",
        "type": "Primary course",
        "use": "Follow the syllabus from regression and inference through heteroskedasticity, autocorrelation, instrumental variables, simultaneous equations and policy evaluation. Complete the six problem sets and computer exercises."
      },
      {
        "title": "OpenEconometrics — Free Teaching and Replication Labs",
        "url": "https://openeconometrics.com/teaching-labs",
        "type": "Free Python labs",
        "use": "Use the Econometrics and Advanced Econometrics labs for guided regression, inference and applied analysis. Download the student edition, run supplied Python scripts and inspect synthetic datasets; use replication labs where source-paper data and code are available."
      },
      {
        "title": "Cunningham — Causal Inference: The Mixtape (online edition)",
        "url": "https://mixtape.scunning.com/",
        "type": "Open textbook",
        "use": "Read Ch. 7 (Instrumental Variables) and Ch. 8 (Causal Panel Designs) for identification arguments with code; skip synthetic control until later. Page notes the 2nd edition is work in progress."
      }
    ]
  },
  "stochastic-modelling": {
    "status": "partial",
    "gap": "No verified free walkthrough or open dataset for calibrating on real exchange event data (e.g. LOBSTER-style); the Cont-Stoikov-Talreja Poisson LOB paper was not opened.",
    "items": [
      {
        "title": "QuantEcon — Continuous-Time Markov Chains",
        "url": "https://continuous-time-mcs.quantecon.org/",
        "type": "Mathematical foundation",
        "use": "Use Poisson arrivals, transition rates, generators, forward/backward equations and stationary distributions as the base for event-arrival models."
      },
      {
        "title": "Avellaneda & Stoikov — High-Frequency Trading in a Limit Order Book",
        "url": "https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf",
        "type": "Market-model paper",
        "use": "Read the model setup, reservation-price derivation, optimal bid/ask quotes and numerical illustrations. Re-derive assumptions and test how inventory risk and volatility change quotes."
      },
      {
        "title": "Free College: Stochastic Processes — Quant Guild",
        "url": "https://github.com/romanmichaelpaolucci/Free-College-Stochastic-Processes",
        "type": "Free 16-week course",
        "use": "Use lectures on Poisson arrivals, nonhomogeneous/compound Poisson processes, CTMCs, renewal theory and queueing. Complete derivations and Python simulations before market-specific calibration."
      },
      {
        "title": "NPTEL — Introduction to Queueing Theory",
        "url": "https://nptel.ac.in/courses/117103017",
        "type": "Free university course",
        "use": "Prioritise Kendall notation, Little's Law, M/M/1 and M/M/c, M/G/1, priority queues and queueing networks. Derive waiting-time/occupancy results, then identify which assumptions fail for a limit order book."
      },
      {
        "title": "Bacry, Mastromatteo & Muzy — Hawkes Processes in Finance",
        "url": "https://arxiv.org/abs/1502.04592",
        "type": "Survey (free arXiv)",
        "use": "Read the definitions/properties section, then the order book and volatility-from-transactions sections; skip systemic-risk parts initially."
      },
      {
        "title": "Laub, Taimre & Pollett — Hawkes Processes (tutorial)",
        "url": "https://arxiv.org/pdf/1507.02822",
        "type": "Tutorial (free arXiv)",
        "use": "Do Section 4 (likelihood/MLE), Section 5 (goodness of fit via time-change to Poisson) and Section 6 (Ogata thinning simulation) to implement and test a Hawkes fit."
      },
      {
        "title": "Cont & de Larrard — Order book dynamics in liquid markets",
        "url": "https://arxiv.org/pdf/1202.6412.pdf",
        "type": "Paper (free arXiv)",
        "use": "Read Sections 2-3 for the LOB queue model and order-flow statistics (sizes, durations), Section 5 for the price-move probability; skip the proofs in the appendix."
      }
    ]
  },
  "monte-carlo-methods": {
    "status": "partial",
    "gap": "The authored six-lesson course now covers stratification, control variates, importance sampling, quasi-Monte Carlo and MCMC diagnostics; external notes remain useful for deeper general theory.",
    "items": [
      {
        "title": "University of Edinburgh — Monte Carlo Methods",
        "url": "https://www.maths.ed.ac.uk/~dsiska/MonteCarloMethods.pdf",
        "type": "Primary lecture notes",
        "use": "Study sections 1–3 for integration, convergence and random sampling; section 4 for antithetic and control variates. Implement each estimator and compare empirical standard errors."
      },
      {
        "title": "Stan — MCMC Convergence Diagnostics",
        "url": "https://mc-stan.org/rstan/reference/Rhat.html",
        "type": "Free technical reference",
        "use": "Study split R-hat and effective sample size, including bulk and tail ESS. Apply to simulated chains and Bayesian estimates; diagnose poor mixing instead of accepting posterior summaries from unconverged chains."
      },
      {
        "title": "CMU — Monte Carlo Methods and Applications",
        "url": "https://geometrycollective.github.io/monte-carlo/mcma-fa2023.html",
        "type": "Course",
        "use": "Follow the variance reduction, quasi-Monte Carlo and MCMC lectures (single entry replacing the duplicate)."
      },
      {
        "title": "Vehtari et al. — Rank-normalized R-hat and ESS (arXiv 1903.08008)",
        "url": "https://arxiv.org/abs/1903.08008",
        "type": "Paper (free arXiv)",
        "use": "Read to understand why classic R-hat fails for heavy tails or differing chain variances, and build a failing-chain experiment; skip the discussion appendices."
      },
      {
        "title": "NYU Monte Carlo (Goodman) — resources",
        "url": "https://math.nyu.edu/~goodman/teaching/MonteCarlo17/resources.html",
        "type": "Course notes",
        "use": "Use Week 2 notes (importance sampling review, Haugh variance reduction notes) for derivation-level practice; page links Owen's free online book as extra reading."
      }
    ]
  },
  "bayesian-statistics": {
    "status": "sufficient",
    "gap": "Core Bayesian inference is covered; add a trading-focused sequential parameter update and prior-sensitivity exercise.",
    "items": [
      {
        "title": "Think Bayes 2",
        "url": "https://allendowney.github.io/ThinkBayes2/",
        "type": "Free textbook with code",
        "use": "Read the chapters on Bayesian updating, probability distributions, prediction and hierarchical models. Run the notebooks and modify priors."
      },
      {
        "title": "PyMC — Bayesian modelling documentation",
        "url": "https://www.pymc.io/projects/docs/en/stable/learn.html",
        "type": "Practical modelling",
        "use": "Use the introductory examples for model specification, posterior sampling, posterior predictive checks and diagnostics. Do not rely on default sampler output without checking convergence."
      }
    ]
  },
  "statistical-learning": {
    "status": "sufficient",
    "gap": "The general ML curriculum is covered; a dedicated financial leakage, purged validation and regime-stability module should be authored.",
    "items": [
      {
        "title": "An Introduction to Statistical Learning (ISLR)",
        "url": "https://www.statlearning.com/",
        "type": "Free textbook and labs",
        "use": "Study resampling, regularisation, tree methods, support-vector machines and unsupervised learning. Complete labs and compare test error, not training fit."
      },
      {
        "title": "scikit-learn — Model selection and evaluation",
        "url": "https://scikit-learn.org/stable/model_selection.html",
        "type": "Implementation reference",
        "use": "Use cross-validation, scoring, calibration and learning-curve documentation. For time series, use chronological splits and guard against leakage."
      }
    ]
  },
  "stochastic-calculus": {
    "status": "partial",
    "gap": "A fully worked set of Girsanov and Feynman–Kac exercises with solutions was not found in verified free form; the Cambridge notes give proofs. See Labs.",
    "items": [
      {
        "title": "MIT 18.642 — Topics in Mathematics with Applications in Finance",
        "url": "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/lecture-notes/",
        "type": "Primary finance-oriented course",
        "use": "Use Lecture 14 for Brownian motion and quadratic variation, Lectures 24–25 for Itô integrals, Itô's formula and SDEs, and the linked slides/simulations. This is the main applied route for the topic."
      },
      {
        "title": "Carnegie Mellon — Stochastic Calculus for Finance course notes",
        "url": "https://dantes.io/resource/46-944-stochastic-calculus-for-finance",
        "type": "Graduate theory supplement",
        "use": "Use the linked course notes and problem sets for martingales, Brownian motion, Itô integration, Girsanov and risk-neutral measures. Check the linked source files and solve the exercises; retain the measure-theory and proof steps."
      },
      {
        "title": "UW–Madison — Measure-Theoretic Probability Notes",
        "url": "https://people.math.wisc.edu/~roch/grad-prob/index.html",
        "type": "Free graduate prerequisite",
        "use": "Use Notes 1–3 for measure-theoretic foundations/convergence, Notes 14–20 for martingales/optional sampling and Notes 26–29 for Brownian motion. This strengthens prerequisites; it does not cover the full Itô integral/Girsanov syllabus."
      },
      {
        "title": "Cambridge Part III — Stochastic Calculus and Applications (Bauerschmidt, Lent 2020)",
        "url": "https://cims.nyu.edu/~bauerschmidt/teaching/sc2020/index.html",
        "type": "Course page",
        "use": "Follow the lecture plan: Girsanov and Cameron-Martin are lectures 14-15, Dynkin/Dirichlet-Poisson links SDEs to PDEs (lectures 20-21). Do Example Sheets 1-4 from this page; Feynman-Kac is not named, so supplement."
      }
    ]
  },
  "volatility-modelling": {
    "status": "partial",
    "gap": "Local volatility (Dupire), Heston and variance-swap replication need a dedicated treatment beyond the research-level Gatheral notes; the Labs section adds a volatility forecasting lab.",
    "items": [
      {
        "title": "Kevin Sheppard (Oxford) — Univariate Volatility Modeling slides",
        "url": "https://bashtage.github.io/kevinsheppard.com/files/teaching/mfe/slides/univariate_volatility_slides_2021-2022-notes.pdf",
        "type": "Lecture slides (free)",
        "use": "Covers ARCH/GARCH/GJR/EGARCH, estimation, forecast evaluation (Mincer–Zarnowitz, Diebold–Mariano, QLIKE), realised variance with HAR models, implied volatility, VIX and the variance risk premium. Do the review questions at each section end."
      },
      {
        "title": "Gatheral — The Volatility Surface (Lecture 2, Courant)",
        "url": "https://www.maths.univ-evry.fr/pages_perso/crepey/Finance/lecture2_2004.pdf",
        "type": "Lecture notes",
        "use": "Research-level introduction to the smile, local and stochastic volatility. Read after the Sheppard slides."
      }
    ]
  },
  "factor-models-alpha": {
    "status": "partial",
    "gap": "A six-lesson authored Factor Models and Systematic Research course now covers point-in-time construction, IC/sorts/decay, factor regressions, Fama–MacBeth, neutralisation, multiple testing and chronological validation. Existing references provide supplementary Fama–MacBeth and factor-model material; deeper verified datasets and specialist factor families remain enrichment gaps.",
    "items": [
      {
        "title": "R. Susmel — Financial Econometrics, Lecture 3-d (CAPM tests, Fama–MacBeth, Fama–French 3 and 5 factors)",
        "url": "https://www.bauer.uh.edu/rsusmel/4397/fec-3-d.pdf",
        "type": "Lecture notes (free)",
        "use": "Use the CAPM time-series and cross-sectional tests, the Fama–MacBeth two-step procedure and the factor-zoo discussion. Skip the MLE material at the end."
      },
      {
        "title": "Bernt Arne Ødegaard — Fama–MacBeth type of analysis (updated 2025)",
        "url": "https://ba-odegaard.no/teach/notes/fama_macbeth/lecture_fm.pdf",
        "type": "Course notes (free)",
        "use": "Read the Fama–MacBeth, Fama–French three-factor and principal-components factor sections, plus the note on why Newey–West errors matter."
      }
    ]
  },
  "financial-machine-learning": {
    "status": "partial",
    "gap": "No verified free code for purged and embargoed cross-validation or sample-weight methods, and the main reference book is paid; the Labs section builds purged splits from scratch.",
    "items": [
      {
        "title": "The Probability of Backtest Overfitting (Bailey, Borwein, Lopez de Prado, Zhu) - SSRN",
        "url": "https://papers.ssrn.com/abstract=2326253",
        "type": "Paper (free SSRN download)",
        "use": "Read the combinatorially symmetric cross-validation (CSCV) section and the PBO definition; then reproduce PBO on a grid of strategy variants. Skip the proofs on first pass."
      },
      {
        "title": "The Deflated Sharpe Ratio (Bailey, Lopez de Prado) - SSRN",
        "url": "https://papers.ssrn.com/abstract=2460551",
        "type": "Paper (SSRN abstract page; free download not confirmed on page)",
        "use": "Study how the Sharpe ratio must be deflated for number of trials and non-normality, then compute it for your own backtest sweep. Check the SSRN page itself for download access."
      },
      {
        "title": "mlfinpy docs - Data Labelling (triple-barrier, meta-labelling)",
        "url": "https://mlfinpy.readthedocs.io/en/latest/Labelling.html",
        "type": "Library docs",
        "use": "Follow add_vertical_barrier, get_events, get_bins and the meta-labelling section to build labels from a price series. Page shows (c) 2024 Robert Bach but no licence; check the project repo before copying code."
      },
      {
        "title": "scikit-learn TimeSeriesSplit",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit",
        "type": "Official docs",
        "use": "Use the gap parameter to emulate a purge between train and test; note it is not full purging/embargo, so you must extend it yourself for overlapping labels. BSD-3 licensed library."
      },
      {
        "title": "scikit-learn - Permutation feature importance",
        "url": "https://scikit-learn.org/1.0/modules/permutation_importance.html",
        "type": "Official docs",
        "use": "Read the held-out vs training importance and correlated-feature sections to avoid misleading importances; compute on validation folds only. Version 1.0 page."
      }
    ]
  },
  "financial-markets": {
    "status": "partial",
    "gap": "Returns, adjusted prices and reading market data have no verified free source; clearing, settlement, margin and short-selling chapters were not opened. The Labs section covers market-data arithmetic.",
    "items": [
      {
        "title": "Zerodha Varsity — Introduction to Stock Markets (Module 1)",
        "url": "https://zerodha.com/varsity/module/introduction-to-stock-markets/",
        "type": "Primary course (free)",
        "use": "Read the module in order for primary and secondary markets, exchanges, indices and how orders become trades. Skip the account-opening and broker-specific parts."
      },
      {
        "title": "Zerodha Varsity — Futures Trading (Module 4)",
        "url": "https://zerodha.com/varsity/module/futures-trading/",
        "type": "Primary course (free)",
        "use": "Use for contract mechanics, margins and mark-to-market on index and stock futures, with Indian contract examples."
      },
      {
        "title": "Zerodha Varsity — Who are the different actors in the market",
        "url": "https://zerodha.com/varsity/chapter/who-are-the-different-actors-in-market/",
        "type": "Chapter",
        "use": "Use to map participants (retail, institutions, market makers, arbitrageurs) to the behaviour they create in prices and liquidity."
      }
    ]
  },
  "indian-markets-regulation": {
    "status": "partial",
    "gap": "Current F&O lot sizes and expiry days, STT and charges, circuit-filter bands and participant data must be read from the live NSE, NSE Clearing and SEBI pages, because they change. The Labs section gives a dated checklist to fill in.",
    "items": [
      {
        "title": "SEBI circular, 4 Feb 2025 — Safer participation of retail investors in algorithmic trading",
        "url": "https://www.sebi.gov.in/legal/circulars/feb-2025/safer-participation-of-retail-investors-in-algorithmic-trading_91614.html",
        "type": "Regulatory circular",
        "use": "Read the whole circular: it sets the framework for retail algo access, broker responsibility and algo registration. This is the base document; later circulars change dates, not the intent."
      },
      {
        "title": "SEBI circular, 30 Sep 2025 — Extension of timeline",
        "url": "https://www.sebi.gov.in/sebi_data/attachdocs/sep-2025/1759232056254.pdf",
        "type": "Regulatory circular",
        "use": "Read to see how the implementation timeline was extended. Treat it as a dated update, then check the newest NSE circular for what is enforced now."
      },
      {
        "title": "NSE circular 58/2026, 20 Nov 2026 — Compliance with the retail algo-trading guidelines",
        "url": "https://nsearchives.nseindia.in/content/circulars/INSP77559.pdf",
        "type": "Exchange circular (current)",
        "use": "The most recent exchange-level instruction found: static-IP access is reserved for retail clients who write their own algorithms, with a signed undertaking from the client. Read it before planning any personal API trading."
      },
      {
        "title": "BSE — Equity trading session timings",
        "url": "https://bseindia.com/markets/equity/session_timings.aspx",
        "type": "Exchange reference",
        "use": "Use for pre-open, normal and closing session structure. Check the page date before relying on exact timings."
      }
    ]
  },
  "market-microstructure": {
    "status": "partial",
    "gap": "A current NSE/BSE rulebook-level source for matching rules, order types, disclosed quantity and fees was not reachable; use the NSE MTBT specification for the data format and check live circulars. Free NSE event-level data does not exist, so replay exercises need LOBSTER-style sample data. See Labs.",
    "items": [
      {
        "title": "SEC — Equity Market Structure",
        "url": "https://www.sec.gov/marketstructure",
        "type": "Regulatory overview",
        "use": "Use the market-structure materials to understand venues, order routing, displayed liquidity and regulatory context. Treat rules as jurisdiction-specific."
      },
      {
        "title": "Nasdaq Trader — Fact Sheets and Guides",
        "url": "https://www.nasdaqtrader.com/Trader.aspx?id=Support_FactSheets",
        "type": "Venue mechanics",
        "use": "Read the order types, routing strategies, midpoint liquidity, post-only orders, market-maker peg orders and order-entry reference guide. Use these as concrete examples, not universal rules for every exchange."
      },
      {
        "title": "NSE India — Equity Market Trading System",
        "url": "https://www.nseindia.com/static/products-services/equity-market-trading-system",
        "type": "Official Indian exchange documentation",
        "use": "Study order books, timestamps, price-time priority, order conditions, passive/active orders and matching rules. Use as the India-specific starting point and verify current rules against latest NSE circulars/rulebooks before implementing."
      },
      {
        "title": "NISM — How Orders Are Matched and Converted into Trades",
        "url": "https://www.nism.ac.in/knowledge_base/an-insight-into-various-back-office-operations-activities-in-securities-markets/",
        "type": "Free Indian market-structure explainer",
        "use": "Read section 5 for price-time priority, best-price matching, time priority at equal prices, trade confirmation and modification/cancellation context. This is an introductory explainer; exchange rulebooks remain authoritative."
      },
      {
        "title": "Hambly (Oxford) — Introduction to Limit Order Book Markets (NUS@Oxford 2019 notes)",
        "url": "https://www.maths.ox.ac.uk/system/files/attachments/NUS-LOB19.pdf",
        "type": "Free university lecture notes",
        "use": "Read the LOB mechanics, priority rules (price-time, pro-rata), iceberg/hidden liquidity and stylised-facts sections first, then the queueing-model sections (M/M/1 book, heavy-traffic limit) for queue-position intuition. Skip the Levy/SPDE material on a first pass."
      },
      {
        "title": "Hasbrouck — Securities Trading: Principles and Procedures (draft 14c, 13 Dec 2025)",
        "url": "https://pages.stern.nyu.edu/~jhasbrou/STPP/drafts/STPPms14c.pdf",
        "type": "Free textbook draft",
        "use": "Read Ch. 4 (Limit order markets), Ch. 13 (Private information/adverse selection), Ch. 16-17 (TCA, order splitting), Ch. 19 (fees and rebates) and Ch. 21 (HFT). Treat the US-regulation parts (Ch. 20 Reg NMS) as context only."
      },
      {
        "title": "NSE — MTBT API Specification v7.1 (Sept 2026)",
        "url": "https://nsearchives.nseindia.com//web/mediaattachment/2026-09/MTBT_CM_NNF_PROTOCOL_7.1_20260902170834.pdf",
        "type": "Official exchange market-data spec",
        "use": "Read the order messages (new/modify/cancel by Order ID), trade messages, trade-cancel structure, and the tick-recovery and snapshot-recovery chapters; use it to design an order-book rebuild/replay parser exercise. Version 7.1 is dated Sept 2026; the document history also notes closing-auction-session support, so re-check the NSE protocols page for a newer version before coding."
      }
    ]
  },
  "options-derivatives": {
    "status": "partial",
    "gap": "Greeks/delta-hedging P&L and a hands-on implied-vol calibration lab are not covered by a directly verified free resource; Gatheral lecture 2 is research-level only.",
    "items": [
      {
        "title": "MIT OCW 15.401 Finance Theory I — Options lectures and slides (Lo, Fall 2008)",
        "url": "https://www.ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/options/",
        "type": "Free video lectures + slides",
        "use": "Watch Options I-III and work through slides 1-30: call/put payoffs, strategies, then the generalised binomial pricing model. Intuition-level; do the algebra yourself in code."
      },
      {
        "title": "MIT OCW 18.S096 — Lecture 19 notes: Black-Scholes Formula & Risk-neutral Valuation",
        "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/mit18_s096f13_lecnote19/",
        "type": "Free lecture notes (PDF)",
        "use": "Use after the binomial lectures to derive Black-Scholes via risk-neutral valuation; pair with Lecture 18 (Ito calculus) from the same course page if Ito's lemma is shaky."
      },
      {
        "title": "Gatheral — Lecture 2: The Volatility Surface (Courant, Fall 2004)",
        "url": "https://www.maths.univ-evry.fr/pages_perso/crepey/Finance/lecture2_2004.pdf",
        "type": "Free graduate lecture notes",
        "use": "Read for how implied-vol surfaces are fitted and why Heston-type models miss short-dated skew. Advanced; do only after Black-Scholes and Greeks are comfortable."
      }
    ]
  },
  "fixed-income": {
    "status": "partial",
    "gap": "Optional extra work: real-data curve bootstrapping and current Indian G-sec conventions are not covered by a verified free source; read RBI and CCIL pages on the day. The Study notes explain pricing, duration, bootstrapping and short-rate models, and the Labs section covers bootstrapping.",
    "items": [
      {
        "title": "NYU Stern B40.3333 — Debt Instruments and Markets (Carpenter)",
        "url": "https://pages.stern.nyu.edu/~jcarpen0/courses/b403333/b403333-start.html",
        "type": "Primary course (free notes)",
        "use": "A 24-lecture sequence on bonds, forwards, swaps, options on rates and futures. Work lectures 1–7 first, then swaps (10) and no-arbitrage pricing (12–13)."
      },
      {
        "title": "Lecture 4 — Duration",
        "url": "https://pages.stern.nyu.edu/~jcarpen0/courses/b403333/04duration.pdf",
        "type": "Lecture notes",
        "use": "Learn Macaulay and modified duration and the first-order price change formula."
      },
      {
        "title": "Lecture 6 — Convexity",
        "url": "https://pages.stern.nyu.edu/~jcarpen0/courses/b403333/06convexity.pdf",
        "type": "Lecture notes",
        "use": "Adds the second-order term; do the numerical examples alongside the duration lecture."
      },
      {
        "title": "Lecture 7 — Forward Contracts and Forward Rates",
        "url": "https://pages.stern.nyu.edu/~jcarpen0/courses/b403333/07forward.pdf",
        "type": "Lecture notes",
        "use": "Derives forward rates from the zero curve, the idea behind bootstrapping."
      }
    ]
  },
  "market-making": {
    "status": "partial",
    "gap": "Optional extra work: no free source on queue position, latency or fee-rebate-aware fills was found; the Daru simulator is the only practical piece. The Study notes explain adverse selection, inventory quoting, markouts and queues.",
    "items": [
      {
        "title": "Avellaneda & Stoikov — High-Frequency Trading in a Limit Order Book",
        "url": "https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf",
        "type": "Primary academic paper",
        "use": "Derive the reservation price and optimal quote distances. Reproduce the numerical experiment, then vary inventory, volatility and order-arrival intensity."
      },
      {
        "title": "Nasdaq Trader — Fact Sheets and Guides",
        "url": "https://www.nasdaqtrader.com/Trader.aspx?id=Support_FactSheets",
        "type": "Venue documentation",
        "use": "Use the order-type, routing-strategy and market-maker order guides to map quote behaviour to actual venue instructions. For a chosen venue, then inspect its current rulebook for priority and fee details."
      },
      {
        "title": "DaruFinance — Quant Market-Making Simulator",
        "url": "https://github.com/DaruFinance/quant-mm-simulator",
        "type": "Open-source practical simulator (MIT)",
        "use": "Inspect README and run the event-driven simulator on sample L2 snapshots and trade tape. Study queue-aware fills, Avellaneda–Stoikov/Cartea–Jaimungal/GLFT quoting, hedging, costed fills and markout/adverse-selection PnL. Extend with parameter calibration and controlled experiments; check data suitability before treating results as evidence."
      },
      {
        "title": "Gueant, Lehalle, Fernandez-Tapia — Dealing with the Inventory Risk (arXiv 1105.3115)",
        "url": "https://arxiv.org/abs/1105.3115v5",
        "type": "Primary paper",
        "use": "Read after Avellaneda-Stoikov: reduces the HJB problem to linear ODEs under inventory limits and gives closed-form quotes. Implement the closed-form quotes and compare to A-S."
      },
      {
        "title": "Gueant — Optimal Market Making (arXiv 1605.01862)",
        "url": "https://arxiv.org/abs/1605.01862",
        "type": "Primary paper / survey",
        "use": "Study Sections 2-4 (framework, Models A and B, closed-form approximations with comparative statics on skew, spread, risk aversion); do Section 5 (multi-asset) only if you want correlated inventory."
      }
    ]
  },
  "execution-transaction-costs": {
    "status": "partial",
    "gap": "A six-lesson authored course now covers implementation shortfall, impact models, TWAP/VWAP/participation schedules, the Almgren–Chriss framework, child-order fill risk and TCA validation. Remaining enrichment includes richer venue-specific data examples and independently verified empirical datasets; the course uses synthetic data.",
    "items": [
      {
        "title": "Almgren & Chriss — Optimal Execution of Portfolio Transactions (1999)",
        "url": "https://static1.squarespace.com/static/5df018ec4c9d61288094246c/t/5e39db229a16b072d97fce9b/1580849954431/Optimal%2BExecution%2Bof%2BPortfolio%2BTransaction%2B_%2BAlmgren%26Chriss%2B1999.pdf",
        "type": "Primary paper",
        "use": "Read sections 1–3: the trading model, the efficient frontier of execution and the risk/reward trade-off. Skip the appendices on first reading."
      },
      {
        "title": "Hasbrouck — Securities Trading: Principles and Procedures (draft 14c, Dec 2025)",
        "url": "https://pages.stern.nyu.edu/~jhasbrou/STPP/drafts/STPPms14c.pdf",
        "type": "Free draft textbook",
        "use": "Use the table of contents to find the chapters on trading costs and price impact; read after the TCA chapter above, which is the most direct treatment."
      },
      {
        "title": "Hasbrouck — Chapter 14: Trading/Transaction Cost Analysis (2018)",
        "url": "https://pages.stern.nyu.edu/~jhasbrou/Teaching/POST%20Draft%20syllabus/OLDpowerpoints/transactionCostAnalysis.pdf",
        "type": "Textbook chapter (free)",
        "use": "Read the sections on back-testing pitfalls (a strategy that looks profitable at closing prices can lose money in practice), implementation shortfall, and effective cost, realised cost and price impact with worked examples. Skip the SEC Rule 605 section, which is US-specific."
      }
    ]
  },
  "portfolio-optimization": {
    "status": "partial",
    "gap": "The new six-lesson authored course now covers mean–variance and minimum-variance formulations, covariance estimation/shrinkage, robust allocation, turnover constraints, tail risk, factor attribution and stress testing. Risk parity and full Black–Litterman derivations remain enrichment topics; the linked papers and implementation references provide deeper follow-up.",
    "items": [
      {
        "title": "Convex Optimization — Boyd and Vandenberghe",
        "url": "https://web.stanford.edu/~boyd/cvxbook/",
        "type": "Mathematical foundation",
        "use": "Use chapters 4–5 and 9–11 for convex formulations, duality and numerical optimisation. Translate mean–variance allocation and constrained variants into CVXPY."
      },
      {
        "title": "PyPortfolioOpt documentation",
        "url": "https://pyportfolioopt.readthedocs.io/en/latest/",
        "type": "Implementation reference",
        "use": "Use expected-return, risk-model and efficient-frontier sections to compare covariance estimators, constraints and portfolio construction. Inspect assumptions before accepting weights."
      },
      {
        "title": "Ledoit & Wolf — Honey, I Shrunk the Sample Covariance Matrix (2003)",
        "url": "https://econ-papers.upf.edu/papers/691.pdf",
        "type": "Primary paper",
        "use": "Read in full: why the sample covariance misleads optimisers and the constant-correlation shrinkage estimator with its intensity formula; the out-of-sample tests include turnover. Reproduce on a small stock universe."
      },
      {
        "title": "Kolm, Ritter, Simonian — Black-Litterman and Beyond: The Bayesian Paradigm (2021)",
        "url": "https://cims.nyu.edu/~ritter/kolm2021black.pdf",
        "type": "Free survey paper (~38 pp)",
        "use": "Read the original BL model section and the practical-considerations part on priors, views and transaction costs; skip copula/entropy pooling initially."
      },
      {
        "title": "PyPortfolioOpt — Black-Litterman Allocation",
        "url": "https://pyportfolioopt.readthedocs.io/en/latest/BlackLitterman.html",
        "type": "Implementation guide",
        "use": "Code the prior (market-implied returns), views via P and Q, and Omega/Idzorek confidence, then feed posteriors into the efficient frontier."
      },
      {
        "title": "MIT OCW 18.S096 — Lecture 16 notes: Portfolio Management",
        "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/mit18_s096f13_lecnote16/",
        "type": "Free lecture notes (PDF)",
        "use": "Use as a practitioner follow-on to Lecture 14 (Portfolio Theory) for portfolio construction; I confirmed titles only, not the PDF contents."
      }
    ]
  },
  "position-sizing-kelly": {
    "status": "partial",
    "gap": "Optional extra work: no verified free source covers volatility targeting or risk budgeting across strategies. The Study notes explain both, and the Labs section works Kelly and sizing numerically.",
    "items": [
      {
        "title": "Thorp — The Kelly Criterion in Blackjack, Sports Betting and the Stock Market",
        "url": "https://sites.oxy.edu/lengyel/M330/thorp/paper.htm",
        "type": "Primary paper",
        "use": "Read sections 2–4 (coin tossing, optimal growth formulas, when Kelly dominates) and the Wall Street case study. Skip the blackjack detail."
      },
      {
        "title": "The Deflated Sharpe Ratio — Bailey and López de Prado",
        "url": "https://papers.ssrn.com/abstract=2460551",
        "type": "Research paper",
        "use": "Use for how noisy a Sharpe ratio is and how multiple trials inflate it before you size capital to it."
      }
    ]
  },
  "backtesting": {
    "status": "sufficient",
    "gap": "Optional extra work: a free open-source fill simulator with queue-position modelling was not found. The Study notes give the capacity rule of thumb and a conservative limit-order fill model, and the Labs section has the tests.",
    "items": [
      {
        "title": "Backtrader — Documentation",
        "url": "https://www.backtrader.com/docu/",
        "type": "Implementation reference",
        "use": "Use data feeds, strategies, order execution, commissions, slippage and analyzers to build a small event-driven backtest. Verify whether its fill assumptions match the market being modelled."
      },
      {
        "title": "Probability of Backtest Overfitting — Bailey et al.",
        "url": "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2326253",
        "type": "Research paper",
        "use": "Study the motivation and method for estimating backtest overfitting. Extract why repeated strategy selection invalidates naive holdout results; reproduce the core experiment if possible."
      },
      {
        "title": "Trading.HK — Backtesting Methodology",
        "url": "https://trading.hk/courses/backtesting-methodology?lang=en",
        "type": "Free self-study reading course",
        "use": "Complete all three lessons: point-in-time data and survivorship-safe universe; transaction costs plus out-of-sample/walk-forward testing; performance reports and robustness checks. Extend to execution assumptions, market impact and capacity, which the short course does not fully cover."
      },
      {
        "title": "The Deflated Sharpe Ratio — Bailey and López de Prado",
        "url": "https://papers.ssrn.com/abstract=2460551",
        "type": "Research paper",
        "use": "Read the argument for correcting a Sharpe ratio for the number of trials and for non-normal returns. Use it as the standard for how many strategy variants you may try."
      },
      {
        "title": "Hasbrouck — Chapter 14: Trading/Transaction Cost Analysis (2018)",
        "url": "https://pages.stern.nyu.edu/~jhasbrou/Teaching/POST%20Draft%20syllabus/OLDpowerpoints/transactionCostAnalysis.pdf",
        "type": "Textbook chapter (free)",
        "use": "Read the sections on back-testing pitfalls (a strategy that looks profitable at closing prices can lose money in practice), implementation shortfall, and effective cost, realised cost and price impact with worked examples. Skip the SEC Rule 605 section, which is US-specific."
      },
      {
        "title": "Bailey, Borwein, López de Prado, Zhu — Pseudo-Mathematics and Financial Charlatanism (Notices of the AMS, 2014)",
        "url": "https://scholarworks.wmich.edu/math_pubs/40/",
        "type": "Research paper",
        "use": "Read for why trying many configurations makes a good backtest almost guaranteed, and why the number of trials must be reported. The abstract page links the free full text."
      }
    ]
  },
  "risk-management": {
    "status": "sufficient",
    "gap": "Optional extra work: a free desk-level risk-policy template and current Indian F&O margin examples were not found; read the exchange's live margin pages on the day. The Study notes cover liquidity, concentration, drawdown and kill-switch design.",
    "items": [
      {
        "title": "RBI — Guidance Note on Market Risk Management (2025)",
        "url": "https://www.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=4788",
        "type": "India-specific regulatory reference",
        "use": "Read policy framework, risk identification, monitoring, model governance, reporting and trading-book risk controls. Use as governance context, not as a substitute for desk-level quantitative methods."
      },
      {
        "title": "BIS Basel Consolidated Guidelines — Stress Testing",
        "url": "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/30",
        "type": "Regulatory principles",
        "use": "Study stress-test objectives, governance, methodologies, documentation, implementation and oversight. Build scenarios and explain limitations."
      },
      {
        "title": "University of Copenhagen — Quantitative Risk Management Notes",
        "url": "https://noter.math.ku.dk/QRMv2.pdf",
        "type": "Free university lecture notes",
        "use": "Study loss distributions, VaR and Expected Shortfall, estimation/computation of risk measures and dependence/tail risk. Derive measures and reproduce calculations; pair this mathematical treatment with RBI/Basel governance material."
      },
      {
        "title": "MIT OCW 18.S096 — Lecture 7 notes: Value at Risk (VaR) Models (Abbott)",
        "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/mit18_s096f13_lecnote7/",
        "type": "Free lecture notes (PDF)",
        "use": "Work through variance-covariance, historical-simulation and Monte Carlo VaR, marginal VaR decomposition and VaR backtesting, and implement all three in Python. It does not cover Expected Shortfall; use the Copenhagen notes for that."
      }
    ]
  },
  "quant-interview-prep": {
    "status": "partial",
    "gap": "Only Jane Street's official preparation page and the Harvard Stat 110 page were verified; other firms' official pages and the Brainstellar problem bank were not opened. The Study notes explain the methods and the eight-month book plan, and the Labs section has six problem sets with answers.",
    "items": [
      {
        "title": "Jane Street — Probability & Markets (official interview preparation)",
        "url": "https://www.janestreet.com/probability-markets/",
        "type": "Official firm resource",
        "use": "Read the firm's own guide to probability, expected value and making markets, and try its practice problems before any paid material."
      },
      {
        "title": "Harvard Stat 110 — Probability (Blitzstein; textbook, lectures, problems)",
        "url": "https://stat110.hsites.harvard.edu/",
        "type": "University course",
        "use": "The page says a free online edition of Blitzstein and Hwang's Introduction to Probability is at probabilitybook.net and that the lecture videos are on YouTube. Use it as the free route for the probability month of the study plan, and prioritise conditional probability and expectation."
      },
      {
        "title": "Quantt — Optiver interview guide (third-party)",
        "url": "https://www.quantt.co.uk/resources/optiver-interview",
        "type": "Third-party guide",
        "use": "Not an official Optiver page and partly promotional; its format details come largely from candidate reports. Use for the question types and a mental-maths practice set, and treat timelines as unverified."
      }
    ]
  },
  "quant-careers-applications": {
    "status": "partial",
    "gap": "Checked on 11 Dec 2026: Optiver (India applicants enter through campus placement), Citadel Securities India (IIT students only), IMC (named campuses, NITK not listed), Tower and Squarepoint (no India route stated). No firm page gave a direct off-campus route for a non-IIT student, and 2026–27 application windows must be read from each firm's live page. The Study notes lay out roles, firm types and routes to look into. Your own tier list and eight-month plan are summarised in the Study notes; the tier placements and readiness percentages in them are the author's estimates, not checked data.",
    "items": [
      {
        "title": "IICPC Global QuantFest 2026 — announcement on Codeforces",
        "url": "https://codeforces.com/blog/entry/155466",
        "type": "Event announcement",
        "use": "Read how the 2026 edition worked: registration, a screen-proctored prelim, in-person regionals and a finale, with no entry fee. The 2026 dates (23 Aug to 20 Oct) are over, so use it to plan for the next edition."
      },
      {
        "title": "IICPC QuantFest — official site (as named in the announcement)",
        "url": "https://quantfest.iicpc.com/",
        "type": "Official site",
        "use": "Check here for the next edition's dates and registration. This link was taken from the Codeforces announcement and was not opened directly."
      },
      {
        "title": "Optiver — Quantitative Research Internship programme",
        "url": "https://www.optiver.com/join-us/students/internships/research/",
        "type": "Official firm page",
        "use": "Read the programme scope, research project types and target student profiles. This is a programme overview, not a live vacancy. For India, use the relevant campus placement process when announced and verify the current graduating-cohort eligibility on the specific role page."
      },
      {
        "title": "Graviton Research Capital — open positions",
        "url": "https://job-boards.greenhouse.io/gravitonresearchcapital/jobs/8630903002",
        "type": "Official careers board",
        "use": "Lists openings in Gurugram and elsewhere (quantitative researcher, quantitative analyst, machine-learning researcher, software engineer in C++ or Python). The index shows no eligibility or dates, so open each role's own page before planning."
      },
      {
        "title": "Citadel Securities — Discover Citadel Securities India (read 11 Dec 2026)",
        "url": "https://www.citadelsecurities.com/careers/programs-and-events/discover-citadel-securities/apply-india/",
        "type": "Official programme page",
        "use": "A Hong Kong event for undergraduates (end of March 2027; apply by 14 Feb 2027). The page limits eligibility to students at an IIT with graduation from December 2028 onwards, so it is not open to NITK students. Use it as an example of how firms target campuses."
      },
      {
        "title": "Tower Research Capital — Internship programme (read 11 Dec 2026)",
        "url": "https://tower-research.com/internship/",
        "type": "Official programme page",
        "use": "Lists summer 2027 roles in London, New York, Chicago, Singapore, Paris, Hong Kong, Shanghai and Sydney; the page does not mention India. It has a campus-interest form and says Tower visits career fairs. Read the open-positions pages before assuming an India route."
      },
      {
        "title": "Squarepoint Capital — Early careers (read 11 Dec 2026)",
        "url": "https://squarepoint-capital.com/early-careers",
        "type": "Official programme page",
        "use": "Internships (quant researcher, software developer) are usually for penultimate-year students in maths, physics, statistics, machine learning, engineering or similar, lasting 2–6 months. The page does not mention India or list dates; check its Locations page and open roles."
      },
      {
        "title": "IMC — Launchpad India 2027 programme",
        "url": "https://www.imc.com/in/careers/students-graduates/programs/launchpad",
        "type": "Official programme page",
        "use": "A two-day discovery programme for students eligible for a 2027 summer internship. The published India eligibility list names seven IITs, BITS Pilani, ISI Kolkata, CMI and IISc Bengaluru; NITK is not listed, so treat this as programme-format and recruiting-context information rather than an available application route. The page says Launchpad applications open in January."
      }
    ]
  },
  "autonomous-dealer": {
    "status": "partial",
    "gap": "The seven-lesson course, 21 worked examples, 36 self-marked exercises and teaching sandbox are in place, but the reference baseline and independent blind-solve review remain pending. The course does not bundle the organisers' round-specific simulator, datasets or SDK. Obtain the participant development kit, read README.md and PARTICIPANTS.md, and verify exact fields, scoring rules and helper behaviour before treating this as an executable competition specification.",
    "items": [
      {"title":"Inter IIT Tech Meet 15.0 — Official high-preparation problem-statement index",
        "url":"https://www.interiit-techmeet.com/problem-statement?domain=high-prep",
        "type":"Official event/problem-statement index",
        "use":"Open the official High Prep listing and select IMC Trading to verify the challenge title and current publication. Use the actual participant kit distributed for the applicable round as the source of truth for executable rules and files."},
      {"title":"Archived 2026 IMC Trading problem-statement PDF mirror","url":"https://criticic.github.io/InterIIT-TechMeet-Problem-Statements/InterIIT_Tech_Meet_PDFs/2026_HighPrep_IMCTrading.pdf","type":"Problem-statement archive copy","use":"Use the archived detailed PDF to study the round structure, RFQ process, settlement, interface and evaluation described in the 2026 statement. It is a third-party archive; compare every detail with the organiser's current participant kit before implementation."},
      {"title":"Cambridge University Press front matter — Algorithmic and High-Frequency Trading (2015)","url":"https://assets.cambridge.org/97811070/91146/frontmatter/9781107091146_frontmatter.pdf","type":"Publisher contents / reading map","use":"Use the official contents to locate Chapters 1–2 (electronic markets and microstructure), 5 (stochastic optimal control), 10 (market making and adverse selection) and 12 (order imbalance). The linked PDF is the publisher front matter/contents, not the full textbook; obtain the book through a legitimate library or publisher source. This is the main mathematical market-making reference, not the source of the IMC-specific RFQ rules."},
      {"title":"Xinfeng Zhou — A Practical Guide to Quantitative Finance Interviews","url":"https://books.google.com/books/about/A_Practical_Guide_to_Quantitative_Financ.html?id=QYSMzQEACAAJ","type":"Quantitative-finance interview reference","use":"Use §4.5 (expected value, variance and covariance), §4.6 (order statistics), §§5.1–5.3 (Markov chains, martingales/random walks and dynamic programming), and §7.3 (Monte Carlo) as supplementary mathematical practice. These sections support the quantitative reasoning in this module; they are not a substitute for market-microstructure theory or the official challenge rules."},
      {"title":"Frederick Mosteller — Fifty Challenging Problems in Probability with Solutions","url":"https://old.maa.org/press/maa-reviews/fifty-challenging-problems-in-probability-with-solutions","type":"Probability problem book review","use":"Use Problem 10, “An experiment in personal taste for money,” to distinguish expected value from willingness to pay and risk preference; use Problem 6, “Chuck-a-luck,” for a discrete expected-value calculation. This is a probability-problem reference, not a trading model; obtain the book through a legitimate library or bookseller."},
      {"title":"Avellaneda & Stoikov — High-frequency trading in a limit order book (2008)","url":"https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf","type":"Research paper","use":"Read Sections 1–3.1, especially §2.2 (reservation prices), §2.4 (limit orders) and §3.1 (optimal bid/ask quotes). Re-derive the inventory shift and identify its assumptions: a stylised limit order book, continuous-time arrivals and a simplified price process. Its policy is not automatically optimal for a multi-product RFQ auction."},
      {"title":"Glosten & Milgrom — Bid, Ask and Transaction Prices in a Specialist Market with Heterogeneously Informed Traders (1985)","url":"https://www.sciencedirect.com/science/article/pii/0304405X85900443","type":"Foundational market-microstructure paper","use":"Use the paper's informed-versus-liquidity-motivated trader model to understand why the expected value changes conditional on being traded with and how adverse selection affects the bid–ask spread. Full-text access may require a library subscription; the reference remains pending until the relevant section is checked."},
      {"title":"AshJha0 — rates-algo-trading (Apache-2.0): open-source dealer architecture case study","url":"https://github.com/AshJha0/rates-algo-trading","type":"Read-only architecture and code-review case study","use":"Compare its RFQ simulator, quoting, inventory/risk, hedging, replay and audit architecture. It is a USD rates desk requiring JDK 25 and Python 3.12, not the Inter IIT Python 3.11 Dealer API, so do not adopt it as a dependency. Its README says it was built with AI coding sessions and had no independent human review; its 2026-11-23 review found fixed-PnL simulator assumptions and an earlier fail-open safety path. Read the review, trace claims to tests and code, and treat the project as a code-review exercise rather than evidence of profitability."},
      {"title":"HftBacktest — latency- and queue-aware market replay (MIT)","url":"https://github.com/nkaz001/hftbacktest","type":"Advanced open-source HFT reference","use":"After the RFQ course, inspect its L2/L3 order-book reconstruction, queue-position fill models, feed/order latency and multi-asset replay. It is an exchange order-book backtester, not an RFQ customer auction or a compatible competition runner; use it to deepen the separate market-microstructure track."},
      {"title":"ABIDES — Agent-Based Interactive Discrete Event Simulation (BSD-3-Clause)","url":"https://github.com/abides-sim/abides","type":"Advanced agent-based market simulator","use":"Use it to study many interacting agents, exchange messages and configurable network latency. It models agent-based exchange markets rather than the IMC customer-RFQ protocol; treat it as a later extension, not a replacement for this course's RFQ simulator."}
    ]
  }
};
