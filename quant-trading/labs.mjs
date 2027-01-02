// Original Limitless material for topics where no complete free resource exists.
// Each lab states a goal, concrete tasks and a "check": a result you can verify yourself.
// Numeric checks were computed independently in Python before being written here.
// Where a value must be read from a live source (rules, rates, dates), the lab says so
// instead of quoting it from memory.
export const QUANT_TOPIC_LABS = {
  "real-analysis": [{
    title: "Convergence bridge: four modes and what implies what",
    time: "3–4 hours, pen and paper",
    goal: "See how rigorous convergence ideas become the probability limit theorems.",
    tasks: [
      "Prove: if X_n → X almost surely then X_n → X in probability. Hint: a.s. convergence means P(sup over m ≥ n of |X_m − X| > ε) → 0.",
      "Prove: if E|X_n − X|^p → 0 then X_n → X in probability, using Markov's inequality.",
      "Counterexample 1: independent X_n ~ Bernoulli(1/n). Show X_n → 0 in probability but not almost surely (second Borel–Cantelli, since the sum of 1/n diverges).",
      "Counterexample 2: X_n = n on an event of probability 1/n, else 0. Show X_n → 0 in probability while E|X_n| = 1 does not go to 0.",
      "Show convergence in probability implies convergence in distribution, and that the converse holds only when the limit is a constant."
    ],
    check: "You can draw the implication diagram from memory: a.s. and L^p each imply in probability, which implies in distribution. Also: every sequence converging in probability has a subsequence converging a.s."
  }],
  "statistical-inference": [{
    title: "One data set, four intervals, and a multiple-testing correction",
    time: "3 hours, Python",
    goal: "Compare frequentist, likelihood and Bayesian answers to the same question.",
    tasks: [
      "For a win rate with k wins in n trades, compute the Wald, Wilson, likelihood-ratio and Beta(1,1)-posterior 95% intervals for n = 30, k = 3.",
      "Simulate 20,000 data sets for true p in {0.05, 0.2, 0.5} with n = 30 and measure each interval's actual coverage.",
      "Run 1,000 hypothesis tests where 100 have a real effect. Compare the number of discoveries and false discoveries under no correction, Bonferroni and Benjamini–Hochberg at level 0.05.",
      "Write half a page on which procedure you would use to report a trading signal, and why."
    ],
    check: "Wald coverage falls well below 95% for small p; Wilson stays close. Without correction roughly 5% of the 900 null tests (about 45) are false discoveries; Bonferroni removes almost all of them at the cost of power; BH controls the false discovery proportion near 5%."
  }],
  "hypothesis-testing": [{
    title: "How noise looks like skill, and why peeking breaks p-values",
    time: "3 hours, Python",
    goal: "Quantify selection bias and optional stopping on trading signals.",
    tasks: [
      "Simulate 100 strategies of pure noise: 252 daily returns each, mean 0. Compute each annualised Sharpe ratio and report the best one.",
      "Compare the best Sharpe with the expected maximum of N standard normals for N = 10, 100, 1000.",
      "Apply a Bonferroni threshold and a Benjamini–Hochberg threshold to the 100 p-values.",
      "Optional stopping: for one noise strategy, compute a t-statistic after every day from day 10 and stop if |t| > 1.96. Repeat 2,000 times and measure the false-rejection rate."
    ],
    check: "With one year of data the annualised Sharpe of noise is about standard normal, so the best of 100 should be near 2.5 (expected maximum ≈ 1.58, 2.53 and 3.26 for N = 10, 100, 1000). The chance that at least one of 100 independent tests passes at 5% is about 99.4%; the Bonferroni cut-off is 0.0005. Peeking daily rejects the true null around one time in three, far above 5%."
  }],
  "multivariate-statistics": [{
    title: "Wishart, Hotelling and high-dimensional covariance",
    time: "4 hours, Python",
    goal: "Check three pieces of sampling theory by simulation.",
    tasks: [
      "Draw many samples of n = 30 vectors from N(0, I) in p = 4 dimensions. Verify E[W] = nΣ for W = sum of x xᵀ, and that the sample covariance is unbiased.",
      "Compute Hotelling's T² = n x̄ᵀ S⁻¹ x̄ and its 5% critical value p(n−1)/(n−p) · F(p, n−p; 0.95). Simulate under the null and check the rejection rate.",
      "Take p = 100, n = 200 with true covariance I. Plot the eigenvalues of the sample covariance and compare them with the Marchenko–Pastur edges (1 ± √(p/n))².",
      "Repeat the eigenvalue plot after Ledoit–Wolf shrinkage (scikit-learn) and describe what changes."
    ],
    check: "The T² critical value for n = 30, p = 4 is about 12.24 and the simulated rejection rate is about 5%. The sample eigenvalues spread from about 0.086 to 2.91 although every true eigenvalue is 1; shrinkage pulls them back toward 1."
  }],
  "mathematical-modelling": [{
    title: "Modelling casebook: one market question, end to end",
    time: "6–8 hours over a week",
    goal: "Practise the full modelling workflow and write down its limits.",
    tasks: [
      "Choose a question, for example: how large is the daily one-sigma move of an index and does it cluster?",
      "State the model, its assumptions, units and state variables (for example i.i.d. normal returns versus GARCH(1,1)).",
      "Calibrate on the first 70% of the data. Keep the last 30% untouched.",
      "Compare both models out of sample on a loss you chose in advance, and run a sensitivity table on each parameter.",
      "Write a one-page model-risk note covering purpose, data, assumptions, validation results, monitoring plan and known failure cases. Use the Fed's SR 26-2 headings as a template."
    ],
    check: "A reader who has not seen your code can reproduce the numbers from your note, and the note names at least two conditions under which your model should not be used."
  }],
  "trading-systems-engineering": [{
    title: "Event replay and latency measurement in C++",
    time: "6–8 hours",
    goal: "Build a small market-data replay and measure it honestly.",
    tasks: [
      "Generate a CSV of 5 million synthetic trade ticks (timestamp, price, size). Write a C++ program that reads it and maintains a running VWAP.",
      "Time each event with std::chrono::steady_clock and report p50, p99 and p99.9, not the mean.",
      "Compare an array of structs with a struct of arrays, and report the effect on tail latency.",
      "Implement a single-producer single-consumer ring buffer with std::atomic and run it under ThreadSanitizer.",
      "Put the project in Git with a build script and one command that reproduces your benchmark."
    ],
    check: "Your report shows the median and the tail separately, states the compiler flags and machine, and the sanitiser run is clean."
  }],
  "numerical-methods": [{
    title: "Stability and error: four small experiments",
    time: "3–4 hours, Python",
    goal: "Learn to see numerical failure before it reaches a model.",
    tasks: [
      "Compute the variance of 10⁶ numbers near 10⁸ with standard deviation 1 using E[x²] − E[x]² and using Welford's one-pass method. Compare with numpy's result.",
      "Compute the condition number of the 10×10 Hilbert matrix and solve Ax = b with b from a known x. Report the relative error.",
      "Fit a degree-15 polynomial by the normal equations and by QR and compare the coefficient errors.",
      "Estimate E[max(S_T − K, 0)] by Monte Carlo for N = 10², 10³, …, 10⁶ and fit the slope of log-error against log-N."
    ],
    check: "The naive variance can be wildly wrong or negative; the Hilbert condition number is about 1.6 × 10¹³, so you lose around 13 digits; QR beats the normal equations; the Monte Carlo log-log slope is close to −0.5."
  }],
  "stochastic-processes": [{
    title: "Optional stopping on a random walk",
    time: "2–3 hours, paper and Python",
    goal: "Use martingales to solve a problem exactly, then check by simulation.",
    tasks: [
      "Let S_n be a simple symmetric random walk. Show S_n and S_n² − n are martingales.",
      "Stop at the first time T the walk hits −a or +b. Use optional stopping to find P(hit +b) and E[T].",
      "Simulate a = 3, b = 7 with 20,000 paths and compare.",
      "Explain why the 'double your bet after each loss' strategy does not contradict the martingale result (hint: the stopping time is unbounded and the wealth is not bounded below)."
    ],
    check: "P(hit +b) = a/(a+b) = 0.3 and E[T] = ab = 21; simulation gives values near 0.30 and 21."
  }],
  "econometrics": [{
    title: "Spurious regression and cointegration in market data",
    time: "4 hours, Python",
    goal: "See why levels regressions fail and what to do instead.",
    tasks: [
      "Generate two independent random walks, regress one on the other and record R² and the Durbin–Watson statistic. Repeat 1,000 times.",
      "Difference both series and repeat the regression.",
      "Take two price series that should be linked (for example an index ETF and its futures, or two share classes of one company), using point-in-time data only. Run the Engle–Granger test and report the hedge ratio.",
      "Report standard errors with a heteroskedasticity-and-autocorrelation-consistent (HAC) estimator and say how they differ from the naive ones."
    ],
    check: "Independent random walks often show a high R² and a very low Durbin–Watson value in levels, and no relationship after differencing; the cointegrated pair passes the test only if the residual is stationary."
  }],
  "stochastic-modelling": [{
    title: "Simulate and fit a Hawkes order-arrival model",
    time: "5–6 hours, Python",
    goal: "Turn the theory of clustered arrivals into a calibrated model.",
    tasks: [
      "The intensity is λ(t) = μ + Σ α·exp(−β(t − tᵢ)) over past events. Simulate it by Ogata thinning with μ = 0.5, α = 0.6, β = 1.5.",
      "Compute the branching ratio α/β and the mean event rate μ/(1 − α/β). Check the simulated event count over a long horizon against it.",
      "Fit μ, α, β by maximum likelihood on your simulated data and compare with the truth.",
      "Time-rescale the events and test the rescaled gaps against an exponential distribution with mean 1 (Kolmogorov–Smirnov)."
    ],
    check: "Branching ratio 0.4 and mean rate 0.5/0.6 ≈ 0.833 events per unit time. Fitted parameters should land near the truth, and the rescaled-gap test should not reject if the model is right. If α/β ≥ 1 the process is not stationary."
  }],
  "monte-carlo-methods": [{
    title: "Variance reduction workbook",
    time: "4 hours, Python",
    goal: "Compare estimators by their standard error for the same cost.",
    tasks: [
      "Price a European call with S = 100, K = 100, r = 5%, σ = 20%, T = 1 by plain Monte Carlo with 200,000 draws. The exact Black–Scholes price is 10.4506.",
      "Repeat with antithetic variates (use Z and −Z).",
      "Add a control variate using S_T, whose expectation S·e^{rT} is known.",
      "For K = 180 compare plain sampling with a proposal Z = 2.2 + ε, ε ~ N(0,1). Weight each payoff by φ(Z)/φ(Z−2.2) = exp(−2.2Z + 2.2²/2); report the weighted estimate, standard error, likelihood-weight effective sample size, maximum weight and selected weight quantiles.",
      "Report mean, standard error and RMSE for each method in one table."
    ],
    check: "For the at-the-money K=100 case, the plain, antithetic and control-variate estimates should be statistically compatible with 10.4506 at roughly three reported standard errors; antithetic sampling should roughly halve the standard error here (about 0.033 down to about 0.016), with the control variate doing better still. Evaluate the K=180 importance-sampling estimate against its own deep-out-of-the-money Black–Scholes benchmark (about 0.02864), not against the at-the-money price. A lower standard error must be reported alongside likelihood-weight concentration diagnostics."
  }],
  "stochastic-calculus": [{
    title: "Four worked derivations with answers",
    time: "3–4 hours, paper",
    goal: "Practise the four results every pricing argument rests on.",
    tasks: [
      "Itô's formula for f(W) = W²: show d(W²) = 2W dW + dt, so ∫₀ᵀ W dW = (W_T² − T)/2.",
      "Solve dS = μS dt + σS dW. Show S_t = S₀·exp((μ − σ²/2)t + σW_t) and E[S_T] = S₀e^{μT}.",
      "Girsanov: let θ = (μ − r)/σ and W̃_t = W_t + θt. Show that under the measure where W̃ is a Brownian motion, S has drift r.",
      "Feynman–Kac: show that u(t, x) = E[g(X_T) | X_t = x] for dX = μ dt + σ dW solves u_t + μu_x + ½σ²u_xx = 0 with u(T, x) = g(x).",
      "Check E[W_T²] = T and E[S_T] by Monte Carlo."
    ],
    check: "The expectation of ∫W dW is 0 and so E[W_T²] = T. Under the risk-neutral measure the drift of S is the risk-free rate r, which is why the real-world drift μ disappears from option prices."
  }],
  "volatility-modelling": [{
    title: "GARCH versus EWMA, scored out of sample",
    time: "4 hours, Python",
    goal: "Fit, forecast and fairly compare two volatility models.",
    tasks: [
      "Verify by hand: for GARCH(1,1) with ω = 2×10⁻⁶, α = 0.08, β = 0.90, the long-run variance is ω/(1 − α − β). Convert to daily and annual volatility, and compute the shock half-life ln(0.5)/ln(α + β).",
      "Compute the Parkinson estimator σ² = (ln(H/L))² / (4 ln 2) for each day from high and low prices and compare it with close-to-close squared returns.",
      "Fit GARCH(1,1) with the arch package on an index return series using the first 70% of the data. Forecast the rest one day ahead.",
      "Compare against an EWMA with λ = 0.94 using the QLIKE loss, and report which wins and by how much."
    ],
    check: "The example gives long-run variance 1×10⁻⁴ (1% daily, about 15.9% annualised) and a half-life of about 34 days. Range-based estimators are less noisy than squared returns."
  }],
  "factor-models-alpha": [{
    title: "Alpha research workflow on one signal",
    time: "6–8 hours, Python",
    goal: "Evaluate a signal the way a research team would.",
    tasks: [
      "Build a 12-1 month momentum signal on a stock universe using point-in-time prices.",
      "Each month rank stocks, compute the Spearman information coefficient (IC) with next-month returns, and report mean IC and IC divided by its standard deviation.",
      "Form quintile portfolios, report the spread and the monthly turnover of the long-short.",
      "Regress the long-short return on market, size and value factors with Newey–West errors. Report the intercept (alpha) and its t-statistic.",
      "Subtract trading costs of turnover × cost per unit traded and report net alpha."
    ],
    check: "The fundamental law gives a rough information ratio ≈ IC × √(breadth); an IC of 0.02 over 500 independent names suggests about 0.45. Treat this as an upper-end guide: correlated names and costs lower it. If the alpha vanishes after controlling for the factors, it was exposure, not skill."
  }],
  "financial-machine-learning": [{
    title: "Purged cross-validation from scratch",
    time: "4–5 hours, Python",
    goal: "Show leakage with overlapping labels and remove it.",
    tasks: [
      "Label each day by the sign of the next 10-day return, so neighbouring labels overlap.",
      "Use only persistent features (for example 20-day moving averages of past returns) and a simple classifier.",
      "Run ordinary shuffled K-fold and record accuracy.",
      "Implement purged K-fold: remove from training any sample whose label window overlaps the test fold, and add an embargo of a few days after each test fold. Record accuracy.",
      "Compare the two and compute the deflated Sharpe ratio of the best of 50 hyperparameter trials."
    ],
    check: "On a random-walk price series there is no real signal, so honest accuracy is about 50%. A visibly higher score under ordinary K-fold means leakage, and the purged score should return to about 50%."
  }],
  "game-theory": [{
    title: "Solve four games that appear in trading",
    time: "2–3 hours, paper",
    goal: "Practise equilibrium reasoning on small, checkable problems.",
    tasks: [
      "Zero-sum game with row payoffs [[3, −1], [−2, 1]]. Find the row player's optimal mixed strategy and the value.",
      "First-price sealed-bid auction with two bidders and values uniform on [0, 1]. Show that bidding half your value is an equilibrium.",
      "Glosten–Milgrom: the asset is worth 0 or 1 with equal probability. A fraction μ = 0.2 of traders are informed, the rest buy or sell at random with equal probability. Find the market maker's ask and bid.",
      "Backward induction: two traders split 1 unit. Round 1: A proposes a split and B accepts or rejects. If B rejects, round 2: B proposes and A must accept, but everything is discounted by δ = 0.9. Solve from the last round backwards."
    ],
    check: "The first game has row strategy (3/7, 4/7) and value 1/7. In the bargaining game B keeps 0.9 only if offered it, so A offers 0.9 and keeps 0.1. In the Glosten–Milgrom example the ask is 0.6 and the bid 0.4, so the spread equals the informed fraction μ = 0.2."
  }],
  "financial-markets": [{
    title: "Returns, leverage and adjusted prices by hand",
    time: "1–2 hours",
    goal: "Get the arithmetic of returns and leverage exactly right.",
    tasks: [
      "A price goes from 100 to 110. Compute the simple return and the log return.",
      "A price falls 50% and then rises 50%. Compute the total simple return and the sum of log returns.",
      "A position is held with 5× leverage. Compute the return on equity for a +10% and a −10% move, and the adverse move that wipes out the equity.",
      "A stock at 100 pays a dividend of 5 and the price drops to 95 on the ex-date. Explain why an unadjusted price series shows a loss and how adjustment fixes it."
    ],
    check: "Simple return 10%, log return ln(1.1) ≈ 9.53%. The up-down example loses 25% in simple terms and the log returns sum to ln(0.75) ≈ −0.288. At 5× leverage the equity changes by ±50%, and a 20% adverse move erases it."
  }],
  "indian-markets-regulation": [{
    title: "Dated fact sheet: fill from live sources, never from memory",
    time: "2–3 hours, then monthly",
    goal: "Build a sourced reference you can trust and keep current.",
    tasks: [
      "Make a table with columns: item, value, source URL, date read.",
      "Fill in, from the NSE and NSE Clearing sites: lot size and expiry rule for one index future and one stock future; the margin components (SPAN and exposure); circuit-filter rules.",
      "Fill in, from the broker's published charges page and the current tax rules: brokerage, STT, exchange charges, GST, stamp duty.",
      "Read SEBI's 4 Feb 2025 circular, its 30 Sep 2025 extension and NSE circular 58/2026 (20 Nov 2026). Write four sentences on what a retail person who writes their own algorithm must do now.",
      "Compute the round-trip cost in rupees of one lot at a price of your choice using the figures you collected."
    ],
    check: "Every number in your table has a source and a date. Nothing is copied from older articles. Re-run the table monthly, because these values change."
  }],
  "market-microstructure": [{
    title: "Build and test a price-time priority matching engine",
    time: "5–6 hours",
    goal: "Understand the order book by implementing one.",
    tasks: [
      "Implement a limit order book with limit orders, market orders and cancels, using price-time priority.",
      "Write a unit test: bids 100 × 10 (placed first) and 100 × 5 (placed second), ask 101 × 8. A market sell of 12 must fill 10 from the first bid and 2 from the second at 100.",
      "Compute spread, mid price and the micro-price (bid × ask size + ask × bid size) / (bid size + ask size) for bid 100 with size 10 and ask 101 with size 30.",
      "Replay a sample event file of your choice (LOBSTER-style sample data works) and plot the spread and queue imbalance."
    ],
    check: "The test fills exactly as stated. For the quote above the mid is 100.5, the micro-price is 100.25 and the imbalance bid/(bid + ask) = 0.25, pointing to downward pressure."
  }],
  "options-derivatives": [{
    title: "Black–Scholes, parity, implied volatility and hedging error",
    time: "4–5 hours, Python",
    goal: "Verify the main pricing identities numerically.",
    tasks: [
      "Implement Black–Scholes for S = 100, K = 100, r = 5%, σ = 20%, T = 1. Compute call, put and delta.",
      "Verify put–call parity C − P = S − K·e^{−rT}.",
      "Recover σ from the call price with a root finder and confirm you get 0.20.",
      "Price the same call with a binomial tree with 50, 200 and 800 steps and watch it converge.",
      "Delta-hedge a short call over one year by simulation, rebalancing 4, 12, 52 and 252 times, and record the standard deviation of final profit and loss."
    ],
    check: "Call ≈ 10.4506, put ≈ 5.5735, delta ≈ 0.6368, and C − P ≈ 4.8771. Hedging error shrinks roughly like 1/√(number of rebalances)."
  }],
  "fixed-income": [{
    title: "Price, hedge and bootstrap",
    time: "3 hours, Python or spreadsheet",
    goal: "Compute duration and convexity and bootstrap a small curve.",
    tasks: [
      "Price a 5-year bond with a 6% annual coupon at a 5% yield. Compute Macaulay duration, modified duration and convexity.",
      "Estimate the price at a 6% yield using duration only, then with the convexity term. Compare with the exact price.",
      "Bootstrap discount factors from par yields: 1-year 4.0% and 2-year 4.5%. Compute the 2-year zero rate and the 1-year rate one year forward.",
      "Explain why a bond fund manager would match duration to a liability."
    ],
    check: "Price ≈ 104.3295, Macaulay duration ≈ 4.478 years, modified duration ≈ 4.265, convexity ≈ 23.4. At a 6% yield the exact price is 100 and the duration-plus-convexity estimate is about 100.003. Discount factors are 0.96154 and 0.91553; the 2-year zero rate is about 4.511% and the forward rate about 5.025%."
  }],
  "market-making": [{
    title: "Inventory skew versus symmetric quoting",
    time: "5 hours, Python",
    goal: "See why a maker moves quotes with inventory, and what adverse selection costs.",
    tasks: [
      "Using the Avellaneda–Stoikov reservation price r = s − qγσ²(T − t), compute it for s = 100, q = 1, γ = 0.1, σ = 2, T − t = 1. The optimal total spread is γσ²(T − t) + (2/γ)·ln(1 + γ/k); compute it for k = 1.5.",
      "Simulate a mid price as a random walk and orders arriving with intensity decreasing in distance from the mid.",
      "Run two market makers: one quoting symmetrically around the mid, one around the reservation price. Compare final profit and loss and the standard deviation of inventory.",
      "Make a fraction of the order flow informed, so that fills are followed by a price move against you. Report how much spread you need to break even."
    ],
    check: "Reservation price 99.6 and total spread about 1.69. The inventory-skewed maker should show clearly lower inventory variance, at similar or slightly lower mean profit."
  }, {
    title: "Options quotes and expiry-bucket risk",
    solutionKey: "market-making-options",
    time: "4 hours, Python 3 (numpy, scipy)",
    goal: "Turn an expiry-specific volatility surface into tick-valid option quotes, then measure the risk that remains after delta hedging.",
    tasks: [
      "Implement a European call pricer and its delta, gamma and vega. Define a small synthetic surface across two expiries and three strikes; state clearly that it is a teaching surface, not a calibrated market surface.",
      "For each option, quote one volatility point either side of theo. Reprice both endpoints exactly, convert them into prices and round the bid down and ask up to a 0.05 tick. Compare exact repricing with the local vega approximation.",
      "Apply the supplied option positions and contract multiplier. Aggregate delta, gamma and vega by expiry, then calculate the underlying hedge that neutralises the portfolio delta without claiming that it removes gamma or volatility risk.",
      "Calculate first-order scenario P&L for a parallel volatility move and for a non-parallel term-structure shock. Explain why the same net vega can produce different outcomes under different expiry shocks.",
      "Apply a bounded expiry-specific volatility lean proportional to negative bucket vega. Check the sign: a short-vega bucket receives a positive volatility lean so option sellers are more likely to trade into the maker's bid."
    ],
    check: "For the supplied positions, portfolio delta is about −642.20 shares, so the local hedge is to buy 642 shares. Gamma is about −24.78 shares per dollar and vega is about −$144.44 per vol point, split into −$151.63 for three months and +$7.18 for nine months. A +1-point parallel volatility shock combined with a +$1 spot move gives a local gamma-plus-vega estimate near −$156.83 before theta and cross terms. A +2-point front / −1-point back shock gives about −$310.44. The front bucket should receive a positive lean; the back bucket a small negative lean."
  }, {
    title: "Options fills, skew exposure and adverse-selection attribution",
    solutionKey: "market-making-fills",
    time: "4–5 hours, Python 3 (numpy, scipy)",
    goal: "Simulate two option quotes under informed and uninformed flow, then reconcile spread capture, markout, fees and residual skew risk.",
    tasks: [
      "Model an at-the-money call and a downside-wing call on the same underlying. Let the wing volatility load on both a parallel volatility factor and a separate skew factor; keep the ATM option insensitive to the skew factor.",
      "At every time step, calculate theoretical option values and quote around an inventory-adjusted reservation price. Use a fill intensity that decreases with the actual distance from the theoretical value, and permit partial fills.",
      "Make a stated fraction of incoming flow informed: informed buyers arrive when the next theoretical option-value move is positive, and informed sellers when it is negative. Compare this with uninformed flow.",
      "Track each fill's quote edge and its signed terminal markout. Deduct fees, then verify that spread capture + markout − fees equals terminal cash plus marked inventory, less fees.",
      "Report final inventory, parallel-vega exposure and skew-vega exposure separately. Explain why a small net parallel vega does not imply small skew risk."
    ],
    check: "With seed 17 and the stated parameters, the reference run records 15 fill events and 32 contracts. Spread capture is about 3.345, signed terminal markout about −1.719, and fees 0.160, giving P&L about 1.466. The decomposition reconciles to numerical precision. The final book has −3 wing calls and +1 ATM call, with parallel-vega exposure about −25.20 and skew-vega exposure about −45.08 in the stated units. These are synthetic teaching results, not execution forecasts."
  }],
  "execution-transaction-costs": [{
    title: "Impact, TWAP and an Almgren–Chriss schedule",
    time: "4 hours, Python",
    goal: "Estimate execution cost and compare schedules under one model.",
    tasks: [
      "Use the square-root rule of thumb impact ≈ σ·√(Q/V) with a coefficient near 1. For daily volatility 2%, compute the impact for an order of 1% and of 4% of daily volume.",
      "Implement the Almgren–Chriss optimal trajectory x(t) = X·sinh(κ(T − t))/sinh(κT) with κ ≈ √(λσ²/η), where λ is risk aversion and η the temporary-impact coefficient.",
      "Show numerically that as λ → 0 the schedule becomes TWAP (a straight line), and that larger λ front-loads the trade.",
      "Compare TWAP with a volume-weighted schedule on an intraday volume profile."
    ],
    check: "The rule gives about 0.2% (20 basis points) at 1% of volume and 0.4% at 4% of volume: four times the size, only twice the cost. The λ → 0 limit is exactly a straight-line schedule."
  }],
  "portfolio-optimization": [{
    title: "Estimation error and shrinkage",
    time: "4 hours, Python",
    goal: "Measure how estimation error damages optimised portfolios.",
    tasks: [
      "Two assets with volatilities 20% and 10% and correlation 0.3. Compute the minimum-variance weights and portfolio volatility.",
      "Simulate 20 assets with a known covariance matrix. Estimate it from 60 observations and compute minimum-variance weights from the sample covariance.",
      "Repeat with Ledoit–Wolf shrinkage and with equal weights. Compare the realised variance on fresh data from the true model.",
      "Add a turnover penalty and report how portfolio weights and turnover change."
    ],
    check: "Part 1 gives weights ≈ 0.105 and 0.895 and volatility ≈ 9.79%. Sample-covariance weights should be the most unstable; shrinkage and equal weights are typically much closer to the true minimum."
  }],
  "position-sizing-kelly": [{
    title: "Kelly fraction and what over-betting costs",
    time: "3 hours, Python",
    goal: "Compute Kelly sizing and see the cost of being too aggressive.",
    tasks: [
      "A bet wins with probability 0.6 and pays even money. Compute the Kelly fraction f* = (bp − q)/b and the growth rate g(f) = p·ln(1 + f) + q·ln(1 − f) at f*, f*/2 and 2f*.",
      "Simulate 1,000 paths of 500 bets at f = 0.1, 0.2, 0.3, 0.4. Report median wealth and worst drawdown.",
      "Suppose p is uncertain between 0.5 and 0.7. Choose a fraction and defend it.",
      "A strategy has 20% volatility and your target is 10%. Compute the volatility-targeted leverage. Estimate the standard error of an annualised Sharpe ratio of 1 measured over 3 years of daily returns."
    ],
    check: "f* = 0.2, g(f*) ≈ 0.0201, half-Kelly g ≈ 0.0150 (about 75% of the growth with half the bet) and double-Kelly g ≈ −0.0025: negative growth. Leverage 0.5. With daily returns the Sharpe standard error is about √((1 + SR²/(2 × 252))/years) ≈ 1/√years = 0.58, so the 95% interval is roughly −0.1 to 2.1."
  }],
  "backtesting": [{
    title: "A backtest that tries to catch its own mistakes",
    time: "6 hours, Python",
    goal: "Build the tests that expose leakage and overfitting.",
    tasks: [
      "Write a minimal event-driven backtester with a cost model (spread plus fees) and next-bar execution.",
      "Look-ahead test: delay your signal by one extra bar. Performance should degrade gradually. A collapse from strong to zero suggests the original used information that was not available at decision time.",
      "Null test: run the strategy on shuffled returns. The Sharpe ratio should be about zero.",
      "Walk-forward test: choose parameters on a rolling window and trade the next window.",
      "Multiple-trial test: count every variant you tried and compare the best Sharpe with what noise would give for that many trials."
    ],
    check: "The shuffled-returns Sharpe is statistically indistinguishable from 0, and your reported Sharpe is quoted together with the number of trials you ran. With 100 noise trials and one year of data the best Sharpe is typically around 2.5."
  }],
  "risk-management": [{
    title: "VaR, expected shortfall and a kill switch",
    time: "4 hours, Python",
    goal: "Compute tail measures and write the controls that act on them.",
    tasks: [
      "For daily volatility 2% and normal returns compute the 99% VaR and expected shortfall.",
      "Repeat with Student-t returns (4 degrees of freedom) scaled to the same volatility and compare.",
      "Run historical-simulation VaR on an index and count exceptions over time. Under a correct model about 1% of days should exceed it.",
      "Write a risk-check function that rejects an order for any of: position above limit, order size above a fat-finger limit, order rate above limit, daily loss beyond a stop. Unit-test each rule and write what happens after the stop is hit."
    ],
    check: "Normal 99% VaR = 2.326 × 2% ≈ 4.65% and expected shortfall ≈ 5.33%. The t-distribution gives a larger 99% VaR (about 5.3%), showing how a normal assumption understates the tail. Expected shortfall is always at least the VaR."
  }],
  "quant-interview-prep": [{
    title: "Warm-up problem set with worked answers",
    time: "2 hours, then repeat weekly with new problems",
    goal: "Practise the standard question types and check your reasoning.",
    tasks: [
      "Expected number of rolls of a fair die to get the first six.",
      "Expected value of the larger of two fair dice.",
      "Expected number of fair coin tosses to first see HH, and to first see HT. Explain why they differ: after a first H, a miss costs HH a full restart but costs HT nothing.",
      "Break a stick at two random points. What is the probability the three pieces form a triangle?",
      "Make a market: you are asked for a bid and offer on the sum of two dice. State your fair value, how wide you quote and how you adjust after being traded against.",
      "Without a calculator, estimate 17 × 23 and 1/7 to three digits, and time yourself."
    ],
    check: "Answers: 6; 161/36 ≈ 4.47; HH takes 6 tosses on average and HT takes 4; 1/4; fair value 7; 17 × 23 = 391; 1/7 ≈ 0.143. Speak your reasoning aloud, because that is what is graded."
  },
  {
    title: "Set A: probability and expected value (12 problems)",
    time: "3 hours; redo missed ones after a week",
    goal: "Build speed on the classic probability questions. Attempt each before reading the answers.",
    tasks: [
      "Expected number of rolls of a fair die until you have seen both a 1 and a 6.",
      "How many people are needed before the chance that two share a birthday first exceeds 50%? (365 days, equally likely.)",
      "Expected number of rolls to see all six faces of a fair die.",
      "Expected value of the maximum of three fair dice.",
      "A standard 52-card deck is shuffled. Expected number of cards drawn before the first ace appears.",
      "Probability that the sum of two fair dice is prime.",
      "Expected number of fair coin tosses until the first HHH.",
      "You roll a die and may re-roll once, keeping the second result. What is the expected payout (the value shown) under the best strategy? And if you may re-roll twice?",
      "A family has two children and at least one is a boy. Probability both are boys. Then: at least one is a boy born on a Tuesday.",
      "Probability of at least one six in four rolls of a die.",
      "Monty Hall with three doors: probability of winning by switching.",
      "Secretary problem with many candidates: roughly what fraction should you reject before choosing the next best-so-far, and what is the chance of picking the best?"
    ],
    check: "1) 9. 2) 23 (probability about 50.7%). 3) 6 × (1 + 1/2 + … + 1/6) = 14.7. 4) 119/24 ≈ 4.96. 5) 48/5 = 9.6 (the first ace is on average at position 53/5). 6) 15/36 = 5/12. 7) 14. 8) 17/4 = 4.25 with one re-roll (keep 4, 5 or 6), and 14/3 ≈ 4.67 with two. 9) 1/3, then 13/27 (the extra information changes the answer). 10) 1 − (5/6)⁴ ≈ 0.518. 11) 2/3. 12) reject about 1/e ≈ 37%; success probability about 37%."
  },
  {
    title: "Set B: mental arithmetic and estimation drills",
    time: "15 minutes a day for four weeks",
    goal: "Get fast and accurate without a calculator, with checkable results.",
    tasks: [
      "Methods first: for squares near 50 use (50 + a)² = 2500 + 100a + a²; for products like 47 × 53 use (50 − 3)(50 + 3) = 50² − 3²; for 99 × 99 use (100 − 1)².",
      "Drill 1 (time yourself): 17 × 23, 99 × 99, 47 × 53, 13², 2¹⁰.",
      "Drill 2, reciprocals and roots to three digits: 1/7, 1/13, √2, √3.",
      "Drill 3, logarithm facts worth memorising: ln 2, ln 10, and the rule of 72 for doubling time.",
      "Drill 4, estimation: how many rupees of equity cash turnover trade on the NSE per day? Write your reasoning in steps (number of active traders, trades each, size). Then check against a published figure and note which assumption was worst.",
      "Keep a log: date, drill, time taken, errors. Aim for no errors before pushing speed."
    ],
    check: "Drill 1: 391, 9801, 2491, 169, 1024. Drill 2: 1/7 = 0.142857…, 1/13 = 0.0769…, √2 = 1.414, √3 = 1.732. Drill 3: ln 2 ≈ 0.693, ln 10 ≈ 2.303, doubling time ≈ 72 divided by the percentage rate. For the estimation drill there is no single right answer; what is graded is a clear chain of assumptions and a sensible order of magnitude."
  },
  {
    title: "Set C: market-making interview game",
    time: "1–2 hours with a partner, repeated weekly",
    goal: "Practise quoting a two-sided market under uncertainty and reacting to trades.",
    tasks: [
      "Partner asks for a market on the sum of three fair dice. Compute the fair value and standard deviation, then quote a bid and offer around it.",
      "Partner asks for a market on the number of heads in 100 fair coin flips. State fair value and standard deviation and quote.",
      "Partner asks for a market on the total of five cards drawn without replacement from a deck where ace = 1 and king = 13. State fair value and standard deviation.",
      "Run ten rounds: the partner secretly knows the true outcome for some rounds and trades against you only when your quote is wrong. After each trade, update your fair value and quote.",
      "Write down your rules: how wide to quote at the start, how much to widen after a large trade against you, and when to refuse to quote."
    ],
    check: "Dice: fair value 10.5 and standard deviation about 2.96. Coins: fair value 50 and standard deviation 5. Cards: fair value 35 and standard deviation about 8.0 (the without-replacement correction lowers it slightly). Good play quotes a spread that is a meaningful fraction of the standard deviation, moves the whole market away from the side that traded against you, and reduces size once someone repeatedly trades against you."
  },
  {
    title: "Set D: coding round, approach and complexity",
    time: "4–6 hours; implement each in C++ or Python",
    goal: "Practise explaining the approach and its cost before coding.",
    tasks: [
      "Given an array and a target, find two numbers that sum to the target.",
      "Find the maximum sum of a contiguous subarray.",
      "Maintain the median of a stream of numbers as each arrives.",
      "Design a structure for the best bid and best ask that supports add, cancel and top-of-book in near-constant or logarithmic time.",
      "Implement a least-recently-used cache with get and put.",
      "For each, state the approach, time and space complexity, and one edge case before you write code."
    ],
    check: "Two-sum: hash map, O(n) time. Maximum subarray: Kadane's one-pass method, O(n). Streaming median: a max-heap and a min-heap kept balanced, O(log n) per insert. Order book: a sorted map of price levels (or a heap with lazy deletion) plus a hash map from order id to level, O(log n) per update. LRU: a hash map plus a doubly linked list, O(1) per operation. Edge cases to name: empty input, duplicates, all-negative arrays, cancelling an order that is already gone."
  },
  {
    title: "Set E: statistics and machine-learning questions",
    time: "2 hours",
    goal: "Give short, correct answers to common research-round questions.",
    tasks: [
      "A sample of 100 returns has standard deviation 10. What is the standard error of the mean, and what does it tell you?",
      "In one sentence each: what does ridge regression do to variance and bias, and when does it help?",
      "A backtest with a high in-sample R² has a near-zero out-of-sample R². List three likely causes.",
      "Two features are almost perfectly correlated. What happens to regression coefficients and to predictions?",
      "You tested 50 signals and one has p = 0.03. Is it significant? What would you do?",
      "Why is the maximum-likelihood estimator of a normal variance biased, and how do you correct it?"
    ],
    check: "1) 10/√100 = 1: the mean is estimated to within about ±2 at roughly 95% confidence if the data are roughly independent. 2) It shrinks coefficients, lowering variance at the cost of some bias; it helps with many correlated features or few observations. 3) Overfitting through many trials, leakage of future information, and a change of regime. 4) Individual coefficients become unstable with large standard errors, while predictions can remain fine. 5) Not on its own: with 50 tests about 2.5 false positives are expected, so correct for multiple testing and confirm out of sample. 6) The ML estimator divides by n, which underestimates on average; divide by n − 1 for the unbiased estimator."
  }],
  "quant-careers-applications": [{
    title: "Six-month plan and application tracker",
    time: "1 hour to set up, then weekly review",
    goal: "Turn preparation into dated, checkable evidence. Adjust to your own situation.",
    tasks: [
      "Month 1: finish probability fundamentals; reach consistent Div. 2 A–B solves on Codeforces; set up Git and a Linux environment.",
      "Month 2: complete the probability and expected-value problem sets; learn C++ and the standard library well enough to implement contest problems.",
      "Month 3: statistics and regression, plus one small research project on public data with a written report.",
      "Month 4: build the backtesting lab and the matching-engine lab; publish both with tests.",
      "Month 5: mock interviews every week with a friend; refine the CV to one page and list only things you can discuss in depth.",
      "Month 6: apply wherever a route exists (see the rules above) and keep building evidence for the 2027 cycle. Keep a tracker with columns: firm, role, date opened, deadline, source link, status, referral, notes. Fill the dates from each firm's live careers page.",
      "Work out your own cycle first. Most structured quant internships (Optiver, Squarepoint and others) target penultimate-year students: with a four-year B.Tech starting in 2025 and graduation in 2029, that is the 2027–28 year, so the main internship cycle is for summer 2028 and applications open in 2027. Confirm your graduation year and write down the cycle you are really aiming for.",
      "Pages read on 11 Dec 2026: Optiver says India applicants enter through the placement office; Citadel Securities' India programme is open only to IIT students; IMC's India programme and 2027 intern postings name specific campuses and NITK is not listed; Tower and Squarepoint pages do not state an India route. None offered a direct off-campus route to a non-IIT student, so plan for campus placement, referrals and contests, and check each firm again before you apply.",
      "Check each firm's own rule for India before planning. Optiver's 2027 internship page says applicants based in India enter through the placement office's internship hiring season (July/August), so find out now how your college's placement or training office handles quant firms, and what you must register for and by when.",
      "Watch the IICPC QuantFest site for the next edition; the 2026 edition's stages ended in October 2026."
    ],
    check: "By the end you can show three things on a one-page CV: a contest or rating result, a public project with tests, and a written research note. Each application has a recorded date and source link, and you know for each firm whether it hires through the campus placement office or directly."
  }],
  "autonomous-dealer": [
    {
      title: "RFQ economics: hold the market path fixed",
      time: "60–90 minutes, browser simulator",
      goal: "See why a higher fill rate can reduce net PnL when tighter quotes surrender edge or attract informed flow.",
      tasks: [
        "Run the teaching simulator with its default settings and record net PnL, customer fill rate, hedge cost, average absolute inventory and maximum inventory.",
        "Keep the seed and all settings fixed except half-spread. Compare a tighter, default and wider quote; explain the change in fills and net PnL.",
        "Restore the half-spread and vary inventory skew. Explain how it affects the direction of later positions and the risk carried to settlement.",
        "Increase informed-flow frequency. Compare the filled-order markout intuition with the result, and explain why fill rate is not the objective.",
        "Repeat the default configuration with the same seed to verify determinism; then change the seed and explain why the path changes."
      ],
      check: "The same seed and same parameters reproduce identical results. A tighter quote does not guarantee higher net PnL: the result depends on customer limits, rival prices, informed flow, inventory and hedge cost. The simulator's customer limit and rival quote appear only in the after-run diagnostic ledger; the dealer decision does not receive them."
    },
    {
      title: "Dealer contract: test sides, ticks, lots and failure paths",
      time: "2–3 hours, Python 3.11",
      goal: "Turn a quote idea into a self-contained strategy that obeys the published participant API.",
      tasks: [
        "Download autonomous-dealer-starter.py and read it line by line. Explain the inputs and exact return types of Dealer.quote and Dealer.hedge.",
        "Run the starter's local contract tests. Then run the official kit's pre-flight and demo command using the current round's own SDK and participant guide.",
        "Create tests for customer BUY and SELL, both positive and negative inventory, missing products, empty orders, tick rounding, lot rounding and hedge direction.",
        "Add one strategy change at a time. Record a hypothesis and the baseline/candidate paired-seed results before keeping the change.",
        "Profile the worst expected product count. Keep each quote/hedge call inside the organiser's time limit and avoid file, network, thread or subprocess work in the live call."
      ],
      check: "The class can be constructed with Dealer(), returns exactly the required quote and hedge shapes, respects tick/lot rules and passes the actual kit's pre-flight. The local fake-SDK test is only a unit-test aid; it is not proof of compatibility with the official SDK."
    }
  ]
};
