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
      }
    ],
    closes: "Role and firm context, the routes found in the checked pages, and a way to plan around them."
  }
};
