// Original Limitless study notes, written bottom-up, for the parts of a topic that no verified free source covers.
// Notes explain ideas and give worked numbers; anything that depends on a live rule, date or price says so
// and is left to the learner to read from the source on the day.
export const QUANT_TOPIC_NOTES = {
  "risk-management": {
    title: "Risk management on a trading desk: the missing pieces",
    intro: "Risk management answers one question: how much can we lose, how fast, and what stops it? Start from the loss itself and build up to the controls that limit it.",
    sections: [
      {
        title: "1. Start with the loss distribution",
        text: [
          "Every position has a profit-and-loss distribution over some horizon. Risk measures are different ways to summarise its bad side. Value at Risk (VaR) at 99% over one day is the loss that is exceeded on only 1% of days. Expected shortfall (ES) is the average loss on those worst days, so it always sits at or above VaR.",
          "Two cautions. VaR says nothing about how bad the days beyond the threshold are, and scaling a one-day VaR to ten days by multiplying by √10 is only valid if daily returns are independent with stable volatility. For a 4.65% one-day VaR that gives about 14.7% over ten days, which is a rough guide, not a fact."
        ]
      },
      {
        title: "2. Limits turn measures into rules",
        text: ["A limit is a number someone must not exceed without approval. Good desks use several, because each catches a different failure."],
        points: [
          "Exposure limits: gross (sum of absolute positions), net (longs minus shorts) and per-instrument size.",
          "Loss limits: a daily loss limit and a cumulative drawdown limit, which is the fall from the highest equity so far.",
          "Risk limits: VaR or volatility-based limits, so a quiet portfolio and a leveraged one are not treated alike.",
          "Concentration limits: a cap on the share of capital in one name, one sector or one correlated theme, because correlations rise in a crisis."
        ]
      },
      {
        title: "3. Drawdown controls",
        text: [
          "A drawdown rule reduces risk as losses build, before the loss limit is reached. One simple design is a ladder: at a first drawdown threshold the strategy halves its size, at a second it stops trading and a person reviews it. The exact thresholds belong to the strategy's volatility and your mandate; the principle is that size falls automatically and a human decides when to restart.",
          "The reason is arithmetic: a 50% loss needs a 100% gain to recover, so avoiding deep drawdowns matters more than chasing the last gains."
        ]
      },
      {
        title: "4. Liquidity risk and concentration",
        text: [
          "A position is only as safe as your ability to exit it. A practical measure is days to liquidate: position size divided by the volume you are willing to trade each day. If you hold 1,000,000 shares, the average daily volume is 5,000,000 and you will take at most 10% of volume, you need 1,000,000 ÷ (0.10 × 5,000,000) = 2 days.",
          "In a stress, volume can fall and spreads widen at the same time, so size limits are usually set against a stressed, not an average, volume."
        ]
      },
      {
        title: "5. Stress tests and scenarios",
        text: [
          "Stress testing asks what happens under a named shock, without assuming a probability. Historical scenarios replay past episodes (for example 2008 or March 2020) on today's positions. Hypothetical scenarios shift several inputs together, such as equities down 15%, volatility up sharply and spreads wider. The BIS and RBI documents in the resources describe the formal versions."
        ]
      },
      {
        title: "6. Operational risk and the kill switch",
        text: [
          "Many large trading losses come from software and process errors, not from bad forecasts. The best-known case is Knight Capital in 2012, where a faulty deployment sent unintended orders and the firm lost a reported figure of about $440 million in under an hour. The lesson is that controls must sit outside the strategy code.",
          "Pre-trade checks reject an order before it reaches the exchange. A kill switch cancels working orders and blocks new ones when a limit is hit."
        ],
        points: [
          "Pre-trade checks: maximum order size (fat-finger), price band against a reference price, maximum order rate, position and notional limits.",
          "Kill switch: triggered automatically by loss, rate or connectivity limits, and manually by a person. After it fires, restarting requires a deliberate, logged decision.",
          "Monitoring: live P&L, positions and message rates on a dashboard with alerts, compared against what the backtest predicted.",
          "Governance: who may change a limit, who approves a new strategy, and how every change is recorded."
        ]
      },
      {
        title: "7. Model risk",
        text: ["A model can be wrong in ways its builder cannot see. Validation by a second person, ongoing comparison of live results to expectations, and a written statement of when the model must not be used are the standard defences. The Fed's SR 26-2 in the resources lists the expected elements."]
      }
    ],
    closes: "Liquidity risk, concentration limits, drawdown controls and kill-switch governance."
  },
  "backtesting": {
    title: "Backtesting: how to trust (or distrust) a result",
    intro: "A backtest replays a strategy on past data. Its value is not the profit it shows but whether you can believe it. Learn the ways it lies, then test for each one.",
    sections: [
      {
        title: "1. Vectorised or event-driven",
        text: ["A vectorised backtest computes positions and returns with whole-array operations: fast, good for first checks on daily data. An event-driven backtest processes one event at a time (a bar, a trade, an order-book update) and mirrors live code: slower, but it handles order logic, fills and timing honestly. Use vectorised to explore and event-driven before you believe a number."]
      },
      {
        title: "2. The ways a backtest lies",
        text: ["Each one makes results look better than live trading will."],
        points: [
          "Look-ahead bias: using information that was not available at the decision time (today's close to trade at today's close, or fundamentals before they were published).",
          "Survivorship bias: testing only on companies that still exist, which removes the failures.",
          "Data snooping: trying many ideas and reporting the best one.",
          "Unadjusted data: splits and dividends that create false jumps, or adjustments applied with future knowledge.",
          "Unrealistic execution: assuming you trade at the price you saw."
        ]
      },
      {
        title: "3. Point-in-time data",
        text: ["Store every value with the date it became known, not the date it refers to. A quarterly profit for March that was published in May may only be used in a May decision. Build tests that fail if any feature at time t uses data stamped after t."]
      },
      {
        title: "4. Costs: net return, not gross",
        text: [
          "Net return is gross return minus the cost of trading. A first model of cost is annual turnover times cost per unit traded. If turnover (the sum of absolute weight changes) is 20 times capital per year and each unit traded costs 5 basis points all in, the drag is 20 × 0.0005 = 1.0% a year.",
          "Costs have three parts: fees and taxes, half the bid-ask spread, and market impact. Hasbrouck's chapter in the resources shows why a strategy that wins at closing prices can lose after realistic execution."
        ]
      },
      {
        title: "5. Capacity: how much money before the edge is gone",
        text: [
          "Impact grows with your size, so a strategy's return falls as you scale. A rough square-root rule puts impact near σ × √(Q/V), where σ is daily volatility, Q your order and V daily volume. Suppose the gross edge is 20 basis points per trade and σ = 2%. Impact equals the edge when 0.02 × √(Q/V) = 0.002, so Q/V = (0.002 / 0.02)² = 1% of daily volume. Above that size, the strategy loses money on each trade, so capacity sits well below it.",
          "This is a rule of thumb. Measure impact on your own fills before relying on it."
        ]
      },
      {
        title: "6. A simple fill model for limit orders",
        text: ["A passive order is filled only if the market trades through your price, or enough volume trades at your price to clear the queue ahead of you. A conservative simulator fills a limit order only when the opposite side trades strictly through it, and assumes partial fills. Aggressive (market) orders pay the spread and some impact."]
      },
      {
        title: "7. Out-of-sample tests and walk-forward",
        text: ["Fix the rules before you look at the test period. Walk-forward testing chooses parameters on a past window and trades the next window, then rolls forward, so every trade uses only past information. If labels overlap in time, purge the overlap, as in the financial machine learning topic."]
      },
      {
        title: "8. Overfitting and the number of trials",
        text: [
          "If you try many variants, the best one looks good by chance. For one year of daily data, the annualised Sharpe ratio of pure noise is roughly a standard normal number, so the best of 100 noise strategies typically shows a Sharpe near 2.5. The Deflated Sharpe Ratio paper in the resources adjusts a result for how many trials you ran. Always report the number of variants you tried."
        ]
      }
    ],
    closes: "Capacity modelling, a limit-order fill model and cost arithmetic."
  },
  "quant-interview-prep": {
    title: "Interview preparation: the method behind the problems",
    intro: "Trading interviews test how you think under time pressure, not what you have memorised. Learn a small set of methods, then practise them until they are automatic.",
    sections: [
      {
        title: "1. What is being screened",
        text: ["Most firms look for four things: quick, accurate arithmetic and probability; calibrated judgement about uncertain quantities; clear explanation of your reasoning; and, for developer and research roles, strong coding. A wrong answer with clear reasoning usually scores better than a lucky right answer you cannot explain."]
      },
      {
        title: "2. Four probability methods that solve most problems",
        text: ["Learn these in order; each handles a family of problems."],
        points: [
          "Linearity of expectation: the expected total is the sum of the expected parts, even when the parts depend on each other. Expected number of aces in the first five cards is 5 × 4/52.",
          "First-step analysis: write the expected value in terms of the next step. Rolls until the first six: E = 1 + (5/6)E, so E = 6.",
          "Symmetry: when outcomes are interchangeable, their probabilities are equal. The chance that a given card is the first ace in a shuffled deck is the same for each ace.",
          "Conditioning: split into cases that cover everything, solve each, and weight by probability."
        ]
      },
      {
        title: "3. Mental arithmetic",
        text: ["Speed comes from a few identities, not from brute force: (a − b)(a + b) = a² − b², (100 − x)² = 10,000 − 200x + x², and multiplying by 5 as halving and then multiplying by 10. Practise daily for ten minutes and record errors; accuracy first, then speed."]
      },
      {
        title: "4. Market-making games",
        text: [
          "In a market-making game the interviewer asks you to quote a bid and an offer on an uncertain number. Work in four steps: find the fair value (the expected value), judge the uncertainty (the standard deviation), quote a spread that is a sensible fraction of it, and react to what trades.",
          "If someone buys at your offer, that is a clue the true value may be higher than you thought, so move the whole market up. Counterparties who trade a lot of size against you are likely better informed, so widen or reduce size. This is adverse selection, the central idea of market making."
        ]
      },
      {
        title: "5. Coding rounds",
        text: ["Say your plan before you code: the approach, the time and space cost, and one edge case. Then write clean code and test it on a small example by hand. Know hash maps, sorting, heaps, two pointers, prefix sums and basic dynamic programming well; the Codeforces work in Limitless builds exactly this."]
      },
      {
        title: "6. Statistics and research questions",
        text: ["Expect questions on estimators, bias and variance, regression assumptions, overfitting and multiple testing. The honest answer to \"is this signal real?\" always mentions how many things you tried, sample size and out-of-sample evidence."]
      },
      {
        title: "7. A six-week practice rhythm",
        text: ["Weeks 1–2: the probability methods above, ten problems a week, redoing misses after seven days. Weeks 3–4: add mental arithmetic and one market-making game each week with a partner. Weeks 5–6: timed mixed sets and mock interviews, speaking your reasoning aloud. Adjust to your calendar, and use the problem sets in the Labs section."]
      },
      {
        "title": "8. An eight-month book plan (from your own study plan)",
        "text": [
          "This plan is the learner's own, written for a second-year student with about 1.5 hours a day and a target of a third-year summer internship. Each month has one main book and one job: build the skill, then turn it into speed."
        ],
        "points": [
          "Month 1, AoPS Volume 1: algebra, number theory and counting. Do exponents and logs, linear equations, radicals, inequalities, polynomials (Vieta), functions, sequences, counting, probability and number theory in full; skim complex numbers and proportions; skip the geometry chapters.",
          "Month 2, Blitzstein and Hwang, Introduction to Probability: conditional probability, expectation and conditional expectation are the three chapters to protect (extra time on each). Skim Markov chains; skip MCMC.",
          "Month 3, AoPS Volume 2: pigeonhole and inclusion-exclusion, number theory, AM-GM, Cauchy-Schwarz and Jensen, and recurrences in full; the rest selectively; skip geometry, trigonometry and complex geometry. Sixty per cent done properly beats a hundred per cent done lightly.",
          "Month 4, Heard on the Street: brainteasers, probability and the mental-maths section in full; statistics selectively; skim the finance section. From now on solve every problem aloud.",
          "Month 5, Mosteller (Fifty Challenging Problems in Probability) plus the first three chapters of Zhou's guide: problems 1–30 in full, 31–40 selectively, 41–50 by reading the solutions.",
          "Month 6, Zhou in full: statistics and linear algebra in full depth; stochastic processes (random walks, gambler's ruin), finance, and calculus selectively; algorithms only for developer roles. Treat the month as interview simulation.",
          "Month 7, Brainstellar problem bank: probability and expectation first, then brainteasers, number theory and combinatorics; a ten-minute timer per problem, and a mock-interview partner from this month.",
          "Month 8, no new material: error-log review, timed mixed sets, at least three full mock interviews and targeted work on the three weakest areas."
        ]
      },
      {
        "title": "9. Habits the plan treats as non-negotiable",
        "text": [
          "Four habits carry the plan, and they are about how you work rather than what you read."
        ],
        "points": [
          "Mental maths for about 10 to 20 minutes every day, using a free trainer app, from two-digit multiplication and squares in the first months to timed drills later.",
          "An error log: for each problem you miss or need a hint for, write the book, chapter and number, the one technique you missed in a sentence, and a retry date three days later. Solve it cold; delete it when you get it right.",
          "Verbal solving from Month 4: explain every step aloud as in an interview, and do not stay silent for more than about thirty seconds.",
          "Hints before solutions: after 20 to 30 minutes stuck, read only the hint, and do not read more than three or four solutions in a row without attempting problems."
        ]
      },
      {
        "title": "10. What to protect when exams hit",
        "text": [
          "The plan ranks its parts so that a bad exam week does not wreck it. Never drop the daily mental maths, the three key probability chapters (conditioning, expectation, conditional expectation) and the core interview chapters of Zhou. Compress the harder olympiad volume next, and defer Mosteller and the wide Brainstellar categories if you must."
        ]
      },
      {
        "title": "11. Checkpoints, and a caution on the numbers",
        "text": [
          "Each month ends with a test: for example, five random problems from the chapters just studied solved without hints, ten random Mosteller problems with six solved in fifteen minutes, and by Month 8 seven of ten random interview problems solved verbally in under ten minutes. The plan also gives readiness percentages by firm tier. Those are the plan author's own estimates, not measured data; use the checkpoints, not the percentages, to judge yourself."
        ]
      }
    ],
    closes: "A method for each question type, with a practice schedule."
  },
  "quant-careers-applications": {
    title: "Quant careers: roles, firms and what to do about the routes",
    intro: "Quant jobs sound alike but differ a lot. Understanding the roles and the hiring routes first stops you from preparing for the wrong thing.",
    sections: [
      {
        title: "1. Three roles",
        text: ["Titles vary by firm, but three families recur."],
        points: [
          "Quant trader: makes pricing and risk decisions in real time, often at a market maker. Heavy on probability, mental speed, judgement under uncertainty.",
          "Quant researcher: finds and tests predictive signals and models from data. Heavy on statistics, machine learning, coding and scientific rigour.",
          "Quant developer: builds the research and trading systems. Heavy on C++ or Python, systems and performance engineering."
        ]
      },
      {
        title: "2. Four kinds of firm",
        text: ["The kind of firm shapes the work and the interview."],
        points: [
          "Market makers (for example Optiver, IMC, Jane Street, Citadel Securities) quote prices to buy and sell and earn the spread; trading games and probability dominate their interviews.",
          "High-frequency and proprietary firms (for example Tower Research Capital, Graviton Research Capital) trade their own capital at high speed; engineering and statistics matter.",
          "Systematic hedge funds (for example Squarepoint) run research-driven portfolios; research ability matters most.",
          "Banks run trading, structuring and risk desks; roles vary widely."
        ]
      },
      {
        title: "3. What the firm pages checked on 11 December 2026 show",
        text: ["The pages we opened point the same way for a student at a campus outside the named lists."],
        points: [
          "Optiver: applicants in India enter through the campus placement office's internship hiring season (July and August).",
          "Citadel Securities: its India programme is open only to students at IITs.",
          "IMC: its India programme and 2027 intern postings name specific campuses, and NITK is not among them; the Launchpad programme also asks for a CGPA of at least 8.0.",
          "Tower and Squarepoint: the pages we read state no India route.",
          "No page offered a direct off-campus route for a student at NITK. That does not prove none exists, and each page can change, so check again before you apply."
        ]
      },
      {
        title: "4. Your own timeline",
        text: ["Most internship programmes target students one year before graduation. Work out your graduation year and which hiring season is truly yours; if you are in the second year of a four-year degree, the first structured cycle you are eligible for is probably the one a year or more away. That is a gift: it means you can build evidence now instead of rushing."]
      },
      {
        title: "5. Routes to look into",
        text: ["These are options to investigate, not promises."],
        points: [
          "Your college's placement and training office: ask which quant and trading firms visit, what the eligibility rules are, and what you must register for and when.",
          "Contest results: strong ratings on Codeforces and top placings in events such as IICPC QuantFest are visible signals firms can verify; watch for the next edition.",
          "Referrals: alumni and seniors at these firms can tell you how their teams hire. Ask specific questions about the process, not for favours.",
          "Other employers: smaller Indian trading and research firms and the Indian offices of larger ones may hire by routes not shown above; read each careers page and note the dates."
        ]
      },
      {
        title: "6. Evidence to build",
        text: ["A one-page CV works best when every line can be defended in a conversation. Three kinds of evidence carry the most weight: a contest or rating result, a public project with tests and a written explanation (a backtest with an honest account of trials and costs, or a matching engine), and clear marks in maths and probability courses. List only what you can discuss in depth, and keep a record of each application with its date and source link."]
      },
      {
        "title": "7. A map of firms, from your own tier list",
        "text": [
          "The learner's tier list groups firms as one reading of how competitive they are and where Indian students tend to end up. The group sizes (for example, a few dozen hires a year at the very top) and the ordering are the list author's estimates and opinions and were not checked against firm data; read it as a starting map."
        ],
        "points": [
          "Top quant and trading: Jane Street, Citadel, Renaissance, Two Sigma, D. E. Shaw, Optiver, IMC and Virtu.",
          "Elite finance: large investment banks, asset managers, private equity and Bridgewater.",
          "Consulting and big technology: strategy and management firms, and the large software employers that hire heavily from top Indian colleges.",
          "Indian quant firms, which the list calls the realistic first step: Graviton, iRageCapital, AlphaGrep, Tower Research, Quadeye and Transmarket.",
          "Domestic technology, fintech and IT services, where most graduates land."
        ]
      },
      {
        "title": "8. How the map fits what the firm pages said",
        "text": [
          "Your list calls the Indian quant firms the realistic first step; that is the author's view and was not tested here. What was checked on 11 December 2026 adds two cautions. Tower Research appears in your list as an Indian firm, but the Tower page checked stated no India route. And for the global firms, the routes found were campus-linked (Optiver via the placement office, IMC from named campuses, Citadel Securities India for IIT students), so the first conversation is with your placement office. Graviton's board was checked; iRageCapital, AlphaGrep, Quadeye and Transmarket were not, so read each on its own site before assuming a route. Dates and eligibility change each year, so re-read the live pages."
        ]
      },
      {
        "title": "9. Timing: how the eight-month plan sits on your calendar",
        "text": [
          "The plan targets a summer internship after the third year. Counting from December 2026, eight months of study ends around August 2027, so you would finish the preparation about a year before the likely 2028 hiring season. That leaves room to repeat the weak months, add the coding and statistics work, and start contests and projects early. This is an inference from the plan's wording and your year; confirm your own cycle with your placement office."
        ]
      }
    ],
    closes: "Role and firm context, the routes found in the checked pages, and a way to plan around them."
  },
  "position-sizing-kelly": {
    "title": "Position sizing and the Kelly rule: the missing pieces",
    "intro": "Sizing decides how much of an edge you actually use. Start from one repeated bet, find the size that grows capital fastest, then see why practitioners bet less.",
    "sections": [
      {
        "title": "1. Why size matters more than it looks",
        "text": [
          "Capital compounds by multiplication, so one big loss hurts more than the same-sized gain helps. Lose 50% and you need +100% to recover. Growth is therefore governed by the average of log returns, not the average of returns, and that is the quantity Kelly maximises."
        ]
      },
      {
        "title": "2. The discrete Kelly bet",
        "text": [
          "For a bet that wins b per unit staked with probability p and loses the stake with probability q = 1 − p, the growth-optimal fraction is f* = (bp − q) / b. If it is a coin that pays even money (b = 1) and wins 60% of the time, f* = 0.6 − 0.4 = 0.2, so stake 20% of capital each time. The expected log growth per bet at f* is 0.02014 in the lab example. Bet more than twice f* and the expected growth turns negative."
        ]
      },
      {
        "title": "3. The continuous version for trading",
        "text": [
          "For a strategy with expected excess return μ and variance σ² per year, the Kelly leverage is f* = μ / σ² and the growth rate is f*μ − ½f*²σ², which at f* equals ½(μ/σ)² = SR²/2. With μ = 8% and σ = 20%, f* = 0.08 / 0.04 = 2× leverage, the Sharpe ratio is 0.4 and growth is 0.4²/2 = 8% a year."
        ],
        "points": [
          "Half Kelly (1×) gives growth 0.08 − 0.02 = 6%, which is 75% of the maximum.",
          "Double Kelly (4×) gives 0.32 − 0.32 = 0 growth: all the risk, none of the reward."
        ]
      },
      {
        "title": "4. Why people bet a fraction of Kelly",
        "text": [
          "Kelly assumes you know μ and σ exactly. In practice both are estimates, and the Sharpe ratio estimated from a few years of data has standard error of about 1/√years when it is built from daily or monthly returns (0.58 for a Sharpe of 1 measured over three years, so the 95% range is roughly −0.1 to 2.1). Over-estimating μ pushes you past the optimum, where the curve falls steeply, while under-estimating only costs a little growth. The curve is lopsided, so fractional Kelly (a half or a third) is the safer side to err on. It also cuts drawdowns."
        ]
      },
      {
        "title": "5. Volatility targeting",
        "text": [
          "A simple practical rule: choose a target volatility for each strategy, then scale its position by target / recent estimated volatility. When the market becomes twice as volatile, the position is halved, so the risk you carry stays roughly constant. The weakness is that volatility estimates lag, so it helps in slow-moving regimes and lags in sudden shocks."
        ]
      },
      {
        "title": "6. Risk budgeting across strategies",
        "text": [
          "With several strategies, decide a risk budget for each (how much portfolio volatility or drawdown it may consume), then size by that budget rather than by capital. The simplest allocation is inverse volatility: strategies with volatilities 5%, 10% and 20% get weights 0.5714, 0.2857 and 0.1429, so each contributes equal stand-alone risk. It ignores correlation; the portfolio-optimisation notes show how to include it."
        ]
      }
    ],
    "closes": "Kelly in discrete and continuous form, why to bet a fraction, volatility targeting and risk budgeting."
  },
  "portfolio-optimization": {
    "title": "Portfolio optimisation: the missing pieces",
    "intro": "Optimisation turns forecasts of return and risk into weights. The hard part is not the algebra but that the inputs are noisy, so we build up from the algebra to the fixes.",
    "sections": [
      {
        "title": "1. The basic problem",
        "text": [
          "Given expected returns μ and a covariance matrix Σ, mean-variance optimisation picks weights w to maximise μᵀw − (λ/2)wᵀΣw, where λ is risk aversion. The minimum-variance portfolio ignores μ entirely and minimises wᵀΣw subject to weights summing to one."
        ]
      },
      {
        "title": "2. Why the textbook answer misbehaves",
        "text": [
          "The optimiser rewards whatever looks best in the inputs, including estimation errors, so it piles into assets whose estimated return is too high or whose estimated risk is too low. Small changes in μ produce large changes in w. This is called error maximisation. Expected returns are far harder to estimate than covariances, which is why minimum-variance and risk-based methods are popular."
        ]
      },
      {
        "title": "3. Shrinking the covariance",
        "text": [
          "The sample covariance of N assets from T observations is noisy when N is not small relative to T. Shrinkage blends it with a simple target, such as a constant-correlation or identity matrix: Σ̂ = δ·F + (1 − δ)·S. Ledoit and Wolf give a formula for the best δ, so the result is stable and always invertible."
        ]
      },
      {
        "title": "4. Black–Litterman",
        "text": [
          "Start from the returns implied by market-cap weights, so that holding the market is the optimiser's answer when you have no views. Then add your views with stated confidence, and the posterior blends the two. The effect is that weights move away from the market only as far as your confidence justifies."
        ]
      },
      {
        "title": "5. Risk parity",
        "text": [
          "Instead of equal capital, give each asset an equal contribution to portfolio risk. If assets are uncorrelated, that means inverse volatility: volatilities 5%, 10%, 20% give weights 0.5714, 0.2857, 0.1429. With correlation, solve numerically for weights whose contributions wᵢ(Σw)ᵢ are equal. It needs no return forecasts, but low-volatility assets get large weights and are often levered."
        ]
      },
      {
        "title": "6. Turnover and costs",
        "text": [
          "Re-optimising every day makes weights jump, and trading costs eat the gain. Add a penalty κ·Σ|wᵢ − wᵢ,prev| to the objective, or a trade-size limit. The penalty acts like a no-trade zone: you only move when the improvement is bigger than the cost."
        ]
      },
      {
        "title": "7. The 1/N benchmark",
        "text": [
          "DeMiguel, Garlappi and Uppal found that equal-weighting 1/N was hard to beat out of sample against many optimised rules, because estimation error swamps the theoretical gain. Treat 1/N as the benchmark your optimiser must beat after costs, not as a joke."
        ]
      }
    ],
    "closes": "Why optimisers amplify errors, and the fixes: shrinkage, Black–Litterman, risk parity, turnover penalties."
  },
  "execution-transaction-costs": {
    "title": "Execution and transaction costs: the missing pieces",
    "intro": "A strategy's paper profit is the price at the decision moment. Execution is everything that separates that price from what you actually get, and it is measured and managed.",
    "sections": [
      {
        "title": "1. Implementation shortfall",
        "text": [
          "Implementation shortfall is the difference between the decision price and the average price you obtained, in cost terms, plus the opportunity cost of any shares not filled. Example: decide to buy at 100.00 and average 100.20, the shortfall is 0.20, or 20 basis points (1 bp = 0.01%)."
        ]
      },
      {
        "title": "2. The pieces of cost",
        "points": [
          "Spread: crossing from mid to ask costs half the quoted spread.",
          "Fees and taxes: known and fixed; check the current schedule on the day.",
          "Market impact: your own order moves the price against you; it grows with size relative to volume.",
          "Timing or delay cost: the price drifts between decision and execution.",
          "Opportunity cost: the part you did not trade, because you waited or the order did not fill."
        ],
        "text": [
          "Costs are not additive by magic, but a list like this tells you where to look when a measured shortfall is large."
        ]
      },
      {
        "title": "3. The square-root law",
        "text": [
          "Empirically, impact per order scales roughly as Y·σ·√(Q/V), where Q is the order size, V the daily volume, σ the daily volatility and Y a constant near one. Doubling the order does not double the impact; it multiplies it by about 1.41. That is why splitting is worth doing but not infinitely."
        ]
      },
      {
        "title": "4. Schedules",
        "points": [
          "TWAP: equal slices over equal time. Simple and predictable.",
          "VWAP: slices proportional to the usual volume curve, so you trade when the market is deep.",
          "POV (percentage of volume): trade a fixed share of live volume, e.g. 10%.",
          "Implementation shortfall: front-load to limit delay risk, accepting more impact."
        ],
        "text": [
          "Trading faster raises impact; trading slower raises price risk. The schedule is a choice on that trade-off."
        ]
      },
      {
        "title": "5. Almgren–Chriss in plain words",
        "text": [
          "Almgren and Chriss formalise the trade-off: minimise expected cost plus a risk-aversion multiple of the variance of cost. A risk-neutral trader sells evenly (TWAP); a risk-averse one sells faster at the start. The result is a smooth path whose speed depends on volatility, impact and risk aversion."
        ]
      },
      {
        "title": "6. Measuring it: TCA",
        "text": [
          "Transaction-cost analysis compares every fill to a benchmark (decision price, arrival price, VWAP) and reports slippage per order. Slice results by size, time of day and venue; patterns you cannot see in one trade appear in hundreds. A backtest should use these measured costs, not a flat guess."
        ]
      },
      {
        "title": "7. Routing",
        "text": [
          "Orders can go to several venues. A router weighs displayed size, fees and the chance of an adverse fill. Passive limit orders earn the spread but may not fill, and they fill most when the price is about to move against you, so adverse selection is the hidden cost of patience."
        ]
      }
    ],
    "closes": "Implementation shortfall, the cost components, the square-root law, schedules, Almgren–Chriss and TCA."
  },
  "market-making": {
    "title": "Market making: the missing pieces",
    "intro": "A market maker quotes both a buy and a sell price and earns the spread for providing immediacy. The craft is earning the spread without being picked off.",
    "sections": [
      {
        "title": "1. Where the money comes from",
        "text": [
          "Quote a bid at 99.95 and an ask at 100.05. A buyer pays 100.05, a seller receives 99.95, and a round trip earns 0.10. That works if buyers and sellers arrive in balance and the price does not move while you hold stock."
        ]
      },
      {
        "title": "2. Adverse selection",
        "text": [
          "Some counterparties know more than you. When an informed trader buys from you, the price is about to rise, so you sold too cheaply. Informed flow loses you money, uninformed flow makes it, and the spread must cover the difference."
        ]
      },
      {
        "title": "3. The Glosten–Milgrom idea",
        "text": [
          "Let a fraction μ of traders be informed, and suppose the asset is worth either high or low with equal chance. The ask must equal the expected value given a buy order. In the simplest symmetrical version the quoted spread comes out equal to μ times the gap between high and low values: more informed traders, wider spread. The spread is the price of not knowing who you are trading with."
        ]
      },
      {
        "title": "4. Inventory and Avellaneda–Stoikov",
        "text": [
          "Holding stock exposes you to price risk, so you lean quotes against your inventory. Avellaneda and Stoikov derive a reservation price r = s − q·γ·σ²·(T − t), where s is mid, q your inventory (positive means long), γ risk aversion, σ volatility, and T − t time left. With s = 100, q = 2 and the lab's parameters, r = 99.6, and the optimal spread is 1.69. Being long lowers both quotes so that you sell more easily and buy less."
        ]
      },
      {
        "title": "5. Measure what happens after the fill",
        "text": [
          "A markout is the mid-price move some interval after a fill, signed in your favour. Average markouts per venue, per size and per time of day show which flow is toxic. Negative markouts mean you are being picked off."
        ]
      },
      {
        "title": "6. Queue position",
        "text": [
          "On price-time-priority books, orders at the same price fill in arrival order. Being early in the queue gets you filled, and being late gets filled only when prices are about to turn. Fee rebates and latency change who is early; they are venue-specific, so read the current rulebook."
        ]
      },
      {
        "title": "7. Controls",
        "points": [
          "Hard inventory limits and automatic quote widening as inventory grows.",
          "Quote pull on news, volatility spikes or stale data.",
          "Kill switch and maximum order rate.",
          "Daily PnL attribution into spread capture, adverse selection, inventory PnL and fees."
        ]
      }
    ],
    "closes": "Spread, adverse selection, Glosten–Milgrom, Avellaneda–Stoikov inventory quoting, markouts and controls."
  },
  "fixed-income": {
    "title": "Fixed income: the missing pieces",
    "intro": "A bond is a stream of future cash. Everything in fixed income is about turning those cash flows into a price, and then into how the price moves when rates move.",
    "sections": [
      {
        "title": "1. Price is a sum of discounted cash flows",
        "text": [
          "A bond pays coupons on scheduled dates and returns principal at maturity. Under annual compounding with annual periods, its price is P(y) = Σₜ CFₜ/(1 + y)ᵗ, where CFₜ is the cash flow at year t and y is the annual effective yield per period. More generally, discount each dated cash flow with the discount factor for its payment date; do not use the annual-period formula unchanged for semiannual or irregular cash flows. Price falls as the discount rate rises because every positive cash flow is discounted more heavily. The lab's five-year bond has face value 100, annual coupon 6 and annual yield 5%, giving price 104.3295."
        ]
      },
      {
        "title": "2. Duration and convexity",
        "text": [
          "Macaulay duration is the present-value-weighted average payment time, Dₘₐc = [Σₜ t·CFₜ/(1+y)ᵗ]/P. For annual coupon periods, modified duration is Dₘₒd = Dₘₐc/(1+y); for other compounding/payment conventions the conversion must be adjusted. The lab bond has Dₘₐc = 4.4778 years and Dₘₒd = 4.2645 years. The first-order local estimate is ΔP/P ≈ −Dₘₒd·Δy, so a 0.01 yield increase predicts about a 4.26% price fall before curvature. Convexity C = [Σₜ t(t+1)CFₜ/(1+y)ᵗ⁺²]/P gives the second-order approximation ΔP/P ≈ −Dₘₒd·Δy + ½·C·(Δy)²; the lab value is about 23.44. Here Δy is a decimal yield change, not a percentage-point number. Duration and convexity are local sensitivities, not exact forecasts for large curve moves."
        ]
      },
      {
        "title": "3. Discount factors and the curve",
        "text": [
          "A discount factor DF(t) is today's price of one unit of currency paid at time t. A zero-coupon bond gives it directly. With annual effective compounding and t measured in years, the corresponding zero rate satisfies DF(t) = (1 + zₜ)⁻ᵗ. Under continuous compounding the relation is DF(t) = e^(−zₜt); these conventions must not be mixed. The zero curve is the collection of maturity-specific zero rates or discount factors."
        ]
      },
      {
        "title": "4. Bootstrapping, step by step",
        "text": [
          "Coupon instruments involve several payment dates, so bootstrap discount factors from the shortest maturity outward. For a unit-notional, two-year par bond with annual coupon amount c and annual payments, c·DF(1) + (1+c)·DF(2) = 1, which determines DF(2) once DF(1) is known. In a general schedule, solve Σᵢ CFᵢ·DF(tᵢ) = observed instrument price, using the already-known earlier discount factors. The simple one-new-unknown-at-a-time description assumes a suitable set of instruments and a consistent collateral/discounting convention; real curves may require interpolation, basis treatment and instrument-specific conventions."
        ]
      },
      {
        "title": "5. Forwards and swaps",
        "text": [
          "With annual effective zero rates z₁ and z₂, the annualised forward rate f over [t₁,t₂] satisfies (1+z₂)^t₂ = (1+z₁)^t₁(1+f)^(t₂−t₁). Equivalently, (1+f)^(t₂−t₁) = DF(t₁)/DF(t₂). The exponent is essential unless the forward period is exactly one year. For a unit-notional par fixed-for-floating swap with payment accrual fractions αᵢ and discount factors DF(tᵢ), the par fixed rate is K = [1−DF(T)]/[Σᵢ αᵢDF(tᵢ)] under the standard single-curve simplifying setup. The shorthand without αᵢ assumes annual accruals of one. With DF₁ = 0.96154 and DF₂ = 0.91553, annual payments give a two-year par swap rate of 4.500%."
        ]
      },
      {
        "title": "6. Short-rate models",
        "text": [
          "The Vasicek short-rate model is drₜ = a(b−rₜ)dt + σdWₜ, with a>0, and can assign positive probability to negative rates. The Cox–Ingersoll–Ross (CIR) model is drₜ = a(b−rₜ)dt + σ√rₜ dWₜ, with a,b,σ>0 and r₀≥0. It preserves non-negativity; the stronger condition 2ab≥σ² makes the zero boundary unattainable. These are idealised term-structure models, not direct forecasts: their assumptions, parameter estimation, calibration fit and limitations must be assessed before using them in any model."
        ]
      },
      {
        "title": "7. Indian government securities",
        "text": [
          "India's government securities include dated G-secs, Treasury bills and state development loans. Dated coupon securities commonly pay periodic coupons, while Treasury bills are discount instruments rather than coupon bonds. The applicable coupon frequency, day-count basis, settlement cycle, price/yield quotation and accrued-interest treatment depend on the instrument and current market rules. Treat this as an instrument taxonomy only: verify the latest RBI, CCIL and exchange documentation before using any convention in a worked real-market example."
        ]
      }
    ],
    "closes": "Bond pricing, duration, convexity, bootstrapping, forwards and swaps, short-rate models and Indian G-sec basics."
  }
};
