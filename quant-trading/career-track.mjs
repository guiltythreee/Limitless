// The single recommended career path and its baseline diagnostic for the Quant Trading workspace.
// This is a career-specific projection over existing topic owners, not a second topic registry.
export const QUANT_CAREER_TRACK = {
  "id": "hft-quant-trader",
  "title": "HFT Quantitative Trader",
  "subtitle": "A focused route into systematic trading and market making.",
  "goal": "Build the probability, decision-making, coding, market and research skills needed to compete for quantitative trading internships and graduate roles.",
  "positioning": "Primary entry target: Quantitative Trader / Market-Making Trader. Quant Research is a later specialisation after stronger statistics and research evidence. Quant Developer is a separate C++/systems route, not a prerequisite.",
  "workload": "5–6 hours/day total self-study during holidays; 3–4 hours/day total during the semester",
  "workloadNote": "These are total self-study budgets, not Quant-only hours. Protect degree coursework and CGPA first; Quant preparation is the second block.",
  "studySchedule": {
    "holiday": { "total": "5–6 h/day", "degree": "about 3–3.5 h/day", "quant": "about 2–2.5 h/day" },
    "semester": { "total": "3–4 h/day", "degree": "about 2–2.5 h/day", "quant": "about 1–1.5 h/day" }
  },
  "weeklyRoutine": [
    {
      "time": "15–20 min",
      "label": "Probability and quantitative reasoning",
      "detail": "Do problems from a blank page; write the reasoning and check the solution only afterwards."
    },
    {
      "time": "15–20 min",
      "label": "Algorithmic problem solving",
      "detail": "Use the existing Competitive Programming workspace. Focus on correctness, complexity and explaining solutions; rating is a signal, not the goal."
    },
    {
      "time": "20–30 min",
      "label": "Python and data work",
      "detail": "Implement calculations, manipulate small datasets and validate outputs with tests."
    },
    {
      "time": "10–15 min",
      "label": "Markets and review",
      "detail": "Study one market-making concept, then explain it without notes."
    },
    {
      "time": "1–2 sessions/week · after the foundations",
      "label": "Research project",
      "detail": "Replace the normal short study blocks with one or two project sessions; keep the total Quant allocation within the holiday/semester budget."
    }
  ],
  "careerEvidence": [
    {
      "title": "IMC India · Trading Internship",
      "url": "https://www.imc.com/in/careers/students-graduates/internships/trading-internship",
      "evidence": "The current India page accepts undergraduates in mathematics, science, engineering, statistics, actuarial studies, finance or economics; prior trading/finance experience is not required. Its training includes market making, volatility trading, game theory, options, Python and Pandas, followed by an individual strategy-improvement research project.",
      "application": "The India internship is nine weeks in summer, starting in July; the page directs students to their university campus placement team for the application form."
    },
    {
      "title": "IMC India · Recruitment process",
      "url": "https://www.imc.com/in/careers/recruitment-process",
      "evidence": "IMC describes aptitude assessments and role-dependent home assignments. Its FAQ says trader work uses Python/data analysis to improve automated strategies, and interviews value the approach to unfamiliar problems, not only final answers."
    },
    {
      "title": "Optiver · Student pathways",
      "url": "https://www.optiver.com/join-us/students/",
      "evidence": "A second market-making firm reference for comparing trading, research and technology roles. Verify each current vacancy's office, degree, graduation year and academic criteria before applying."
    }
  ],
  "stages": [
    {
      "id": "probability",
      "title": "Probability and quantitative reasoning",
      "duration": "First priority · about 6–8 weeks",
      "why": "This is the strongest common foundation for trading interviews, pricing intuition and decisions under uncertainty.",
      "topics": [
        "probability",
        "combinatorics",
        "quant-interview-prep"
      ],
      "study": [
        {
          "label": "Canonical Probability course",
          "href": "../probability/studies/"
        }
      ],
      "tasks": [
        "Refresh algebra, ratios, powers, logarithms and fast arithmetic only where the diagnostic exposes a gap.",
        "Master counting, permutations, combinations, conditional probability, independence and Bayes' theorem.",
        "Work with random variables, expectation, variance, covariance and common discrete and continuous distributions.",
        "Practise expected value, repeated bets, stopping decisions, order statistics and probability puzzles.",
        "Explain each solution aloud, including the sample space and assumptions."
      ],
      "gate": "Solve a mixed, timed set of probability and expected-value problems accurately; explain conditional reasoning and the assumptions behind each answer. Use a fresh set for the gate rather than memorising a fixed answer key.",
      "topicAction": "probability",
      "actionLabel": "Start the Probability course"
    },
    {
      "id": "coding",
      "title": "Python, data analysis and algorithmic problem solving",
      "duration": "Build alongside Stage 1 · about 6–8 weeks",
      "why": "Trading internships use coding and data analysis. The existing Codeforces system is the right place to practise algorithms without duplicating its tracker.",
      "topics": [
        "python",
        "scientific-python",
        "data-structures-algorithms",
        "competitive-programming"
      ],
      "study": [
        {
          "label": "Competitive Programming workspace",
          "href": "../codeforces-red/"
        }
      ],
      "tasks": [
        "Become fluent with Python functions, containers, sorting, generators, file I/O and debugging.",
        "Use NumPy and Pandas for arrays, tabular data, grouping, joins, missing values and time-indexed data.",
        "Learn complexity analysis, binary search, hash maps, sorting, heaps, two pointers and basic dynamic programming.",
        "Solve and upsolve problems in the existing Road to Red workspace; record why a solution failed.",
        "Write small tests and compare optimised implementations against simple reference implementations."
      ],
      "gate": "Implement a small data-analysis pipeline and solve unfamiliar easy-to-medium algorithmic problems under a time limit, with correct complexity explanations.",
      "topicAction": "python",
      "actionLabel": "Start Python"
    },
    {
      "id": "markets",
      "title": "Market microstructure and market making",
      "duration": "About 4–6 weeks after the probability base",
      "why": "This is the job-specific layer: how orders, spreads, fills, inventory and adverse selection create trading decisions.",
      "topics": [
        "market-microstructure",
        "market-making",
        "options-derivatives",
        "position-sizing-kelly"
      ],
      "study": [],
      "tasks": [
        "Understand order types, matching, bid and ask, mid-price, spread, liquidity and queue priority.",
        "Model fills and explain why a market maker can lose after being filled even when the spread looked attractive.",
        "Study inventory risk, quote skew, adverse selection, volatility and risk limits.",
        "Complete the existing Market Making course and then the Options / Derivatives material.",
        "Learn option payoffs, put-call relationships, delta, gamma, vega and basic hedging intuition."
      ],
      "gate": "Given an order-book scenario, propose quotes, calculate spread and inventory exposure, and explain how your quotes change when volatility or adverse selection rises.",
      "topicAction": "market-making",
      "actionLabel": "Open the Market Making course"
    },
    {
      "id": "statistics",
      "title": "Statistics and evidence-based strategy evaluation",
      "duration": "About 6–8 weeks; overlap with Stage 3",
      "why": "A trading idea is not useful until you can tell signal from noise and test it without leakage or selection bias.",
      "topics": [
        "statistics",
        "statistical-inference",
        "regression",
        "time-series",
        "backtesting",
        "risk-management"
      ],
      "study": [],
      "tasks": [
        "Study sampling distributions, estimation, uncertainty intervals and bootstrap intuition.",
        "Understand hypothesis tests, p-values, multiple testing and why repeated strategy searches create false discoveries.",
        "Learn regression, residual diagnostics, autocorrelation and basic time-series reasoning.",
        "Measure returns, volatility, drawdown, turnover, transaction costs and uncertainty.",
        "Use chronological train/validation/test splits and walk-forward evaluation; never tune on the final test period."
      ],
      "gate": "Write a short research report that states a hypothesis, defines a leakage-safe test, compares against a baseline, includes costs and uncertainty, and reports failure cases.",
      "topicAction": "statistics",
      "actionLabel": "Open Statistics resources",
      "caveat": "The canonical Limitless Mathematics Statistics course is currently an empty scaffold. Do not treat that route as a completed course; this is a real content gap to author in the Statistics owner."
    },
    {
      "id": "project",
      "title": "Build a market-making research simulator",
      "duration": "About 6–8 weeks after the first foundations",
      "why": "A reproducible, technically honest project gives you something concrete to discuss in interviews and tests whether you enjoy the actual work.",
      "topics": [
        "market-making",
        "market-microstructure",
        "backtesting",
        "risk-management",
        "scientific-python"
      ],
      "study": [],
      "tasks": [
        "Build an event-driven limit-order-book simulator with explicit order arrival, cancellation and fill assumptions.",
        "Implement a simple market maker with bid/ask quotes, inventory limits and quote skew.",
        "Track spread capture, fill rate, inventory P&L, adverse-selection markouts, fees, drawdown and turnover.",
        "Compare a naive baseline with one improvement using chronological out-of-sample tests.",
        "Stress test volatility, order-flow imbalance, latency, fees and fill assumptions; document where the model fails.",
        "Publish clean code, reproducible experiments, plots and a concise technical report. Do not claim live profitability from a simulator."
      ],
      "gate": "Another person can reproduce the results from the repository; the report compares against a baseline, includes costs and out-of-sample results, and explains limitations.",
      "topicAction": "market-making",
      "actionLabel": "Use Market Making as the project foundation"
    },
    {
      "id": "interviews",
      "title": "Interview preparation and applications",
      "duration": "Run continuously; intensify before each recruitment cycle",
      "why": "Convert the foundations into timed performance and apply to roles whose degree, batch and academic filters you actually satisfy.",
      "topics": [
        "quant-interview-prep",
        "quant-careers-applications",
        "probability",
        "market-making"
      ],
      "study": [
        {
          "label": "IMC India students and graduates",
          "href": "https://www.imc.com/in/careers/students-graduates"
        },
        {
          "label": "Optiver student pathways",
          "href": "https://www.optiver.com/join-us/students/"
        }
      ],
      "tasks": [
        "Run timed probability, expected-value, mental-math and logical-reasoning drills.",
        "Practise market-making games and explain how you update prices and inventory after new information.",
        "Solve coding exercises in Python; add C++ only if targeting roles that explicitly require it.",
        "Prepare a clear walkthrough of your simulator, including assumptions, metrics, failed experiments and what changed.",
        "Check each employer's exact graduation year, degree branch, CGPA and internship criteria before investing application effort."
      ],
      "gate": "Complete realistic mock interviews across probability, coding, trading decisions and project discussion; maintain a role-specific application and eligibility log.",
      "topicAction": "quant-interview-prep",
      "actionLabel": "Open Quant Interview Preparation"
    }
  ],
  "advancedMathExtension": {
    "title": "Mathematics depth for the long game",
    "note": "Do not delay trader interview preparation for advanced theory. After the probability and coding base is stable, deepen these subjects to expand towards quantitative research and more mathematical trading work.",
    "topics": ["calculus", "linear-algebra", "statistics", "mathematical-statistics", "stochastic-processes", "optimization", "numerical-methods"],
    "order": ["Calculus and multivariable calculus", "Linear algebra and numerical linear algebra", "Statistics and mathematical statistics", "Stochastic processes and stochastic modelling", "Optimization and numerical methods"]
  },
  "alternatives": [
    {
      "title": "Quantitative Research",
      "when": "Choose this later if you become strong in statistical inference, time series, mathematical modelling and empirical research.",
      "topics": [
        "mathematical-statistics",
        "statistical-inference",
        "stochastic-processes",
        "time-series",
        "financial-machine-learning"
      ]
    },
    {
      "title": "Quant Developer / Low-latency Engineering",
      "when": "Choose this only if you prefer building performance-critical software over trading decisions.",
      "topics": [
        "cpp",
        "data-structures-algorithms",
        "trading-systems-engineering"
      ],
      "note": "Requires a separate systems curriculum: modern C++, memory, operating systems, networking, concurrency and profiling."
    }
  ],
  "guardrails": [
    "Protect and improve your degree CGPA; recruiter and campus eligibility thresholds vary, so verify them from the current notice rather than assuming one universal cutoff.",
    "Do not make GATE MT, BARC/DRDO preparation or a second Metallurgy curriculum the foundation of HFT preparation. Keep core degree work strong as the fallback.",
    "Do not make Codeforces Red or ICPC qualification a hiring prerequisite. Use the existing Competitive Programming workspace to improve reasoning and implementation.",
    "Do not start with real analysis, advanced stochastic calculus, deep learning or low-latency C++ before the core probability, Python and trading foundations are solid.",
    "A high HFT offer is not guaranteed. Use timed readiness gates and actual role eligibility, not hours studied or topic counts, to judge progress."
  ]
};

export const QUANT_CAREER_DIAGNOSTIC = [
  {
    "id": "p1",
    "domain": "probability",
    "question": "A fair die is rolled twice. Given that the sum is at least 10, what is the probability that both rolls are six?",
    "options": [
      "1/3",
      "1/6",
      "1/9",
      "1/12"
    ],
    "answer": 1,
    "explanation": "The ordered outcomes with sum at least 10 are (4,6), (5,5), (5,6), (6,4), (6,5), (6,6). Only one of the six is (6,6)."
  },
  {
    "id": "p2",
    "domain": "probability",
    "question": "A bet pays ₹100 with probability 0.30 and loses ₹40 otherwise. What is its expected profit?",
    "options": [
      "−₹2",
      "₹0",
      "₹2",
      "₹30"
    ],
    "answer": 2,
    "explanation": "Expected profit = 0.30×100 + 0.70×(−40) = ₹2."
  },
  {
    "id": "p3",
    "domain": "probability",
    "question": "P(A)=0.4, P(B)=0.5 and P(A∩B)=0.2. What is P(A|B)?",
    "options": [
      "0.2",
      "0.4",
      "0.5",
      "0.8"
    ],
    "answer": 1,
    "explanation": "P(A|B)=P(A∩B)/P(B)=0.2/0.5=0.4."
  },
  {
    "id": "c1",
    "domain": "coding",
    "question": "A loop runs n times and contains another loop that runs n times. What is the time complexity?",
    "options": [
      "O(n)",
      "O(n log n)",
      "O(n²)",
      "O(2ⁿ)"
    ],
    "answer": 2,
    "explanation": "The inner loop executes n times for each of n outer iterations, giving n² operations."
  },
  {
    "id": "c2",
    "domain": "coding",
    "question": "You need average O(1) membership checks for many distinct integer keys. Which structure is the usual choice?",
    "options": [
      "A sorted vector with linear scan",
      "A hash set",
      "A linked list",
      "A stack"
    ],
    "answer": 1,
    "explanation": "A hash set provides average constant-time membership; worst-case behaviour and hashing assumptions still matter."
  },
  {
    "id": "c3",
    "domain": "coding",
    "question": "A Python list contains one million numbers. You need its mean. Which approach is best for a first correct implementation?",
    "options": [
      "Sort it, then take the middle value",
      "Sum the values and divide by the count",
      "Build every pairwise difference",
      "Use nested loops"
    ],
    "answer": 1,
    "explanation": "The arithmetic mean is sum(x)/n. A vectorised NumPy implementation is usually preferable for larger numerical workflows, but the definition is the same."
  },
  {
    "id": "s1",
    "domain": "statistics",
    "question": "A p-value is best interpreted as:",
    "options": [
      "The probability that the null hypothesis is true",
      "The probability of data at least this extreme, assuming the null model",
      "The probability the result replicates",
      "The size of the treatment effect"
    ],
    "answer": 1,
    "explanation": "A p-value is conditional on the null model. It is not the probability that the null hypothesis is true or that the result will replicate."
  },
  {
    "id": "s2",
    "domain": "statistics",
    "question": "You try 500 strategy variations and report only the best backtest on the same sample. The main danger is:",
    "options": [
      "Lower transaction costs",
      "Multiple-testing / selection bias",
      "Guaranteed robustness",
      "Reduced variance"
    ],
    "answer": 1,
    "explanation": "Searching many variants and selecting the winner on the same data makes the apparent performance optimistically biased."
  },
  {
    "id": "s3",
    "domain": "statistics",
    "question": "Which split is safer for evaluating a time-series strategy?",
    "options": [
      "Randomly shuffle all rows",
      "Train on the future and test on the past",
      "Train on earlier data and test on later unseen data",
      "Use the full sample for tuning and reporting"
    ],
    "answer": 2,
    "explanation": "Chronological splits respect time order and reduce look-ahead leakage. Walk-forward testing is a stronger repeated version."
  },
  {
    "id": "m1",
    "domain": "markets",
    "question": "The best bid is ₹99.90 and the best ask is ₹100.10. What are the mid-price and quoted spread?",
    "options": [
      "₹100.00 and ₹0.20",
      "₹99.90 and ₹0.20",
      "₹100.10 and ₹0.10",
      "₹100.00 and ₹0.10"
    ],
    "answer": 0,
    "explanation": "Mid = (99.90+100.10)/2 = ₹100.00. Spread = ask−bid = ₹0.20."
  },
  {
    "id": "m2",
    "domain": "markets",
    "question": "A market maker is repeatedly filled just before the market price moves against its quote. This is:",
    "options": [
      "Positive carry",
      "Adverse selection",
      "A guaranteed arbitrage",
      "Diversification"
    ],
    "answer": 1,
    "explanation": "Informed or better-timed order flow can select the stale side of a market maker's quote; the fill is followed by an unfavourable price move."
  },
  {
    "id": "m3",
    "domain": "markets",
    "question": "A market maker is carrying too much long inventory. A sensible response is to:",
    "options": [
      "Increase the bid to buy more",
      "Skew quotes to encourage selling and reduce further buys",
      "Ignore inventory",
      "Double both quote sizes"
    ],
    "answer": 1,
    "explanation": "A long inventory position raises downside exposure. Lowering the reservation price / reducing bid aggressiveness and making the ask more attractive encourages inventory reduction."
  }
];

export const QUANT_CAREER_COURSE_INVENTORY = {
  existingCourseCoverage: [
    "Probability (canonical Mathematics route)",
    "Calculus (partial canonical coverage)",
    "Linear Algebra (partial canonical coverage)",
    "Stochastic Processes",
    "Options and Derivatives",
    "Market Making",
    "Position Sizing and Kelly"
  ],
  gapsToAuthor: [
    { owner:"statistics-source/", gap:"A complete Statistics course: sampling distributions, estimation, uncertainty intervals, hypothesis testing, multiple testing, regression diagnostics and time-series foundations." },
    { owner:"quant-trading/", gap:"A practical Python and Pandas course for market data, event-driven simulation, testing and reproducible research." },
    { owner:"quant-trading/", gap:"A substantive Market Microstructure course covering order-book mechanics, queue position, order flow, fill models, adverse selection and execution costs." },
    { owner:"quant-trading/", gap:"A structured Quant Interview practice bank for probability, expected value, mental arithmetic, market-making decisions and timed review." }
  ]
};
