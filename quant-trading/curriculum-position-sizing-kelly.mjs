// Position Sizing & Kelly Criterion curriculum module. Kept in its own file so it merges cleanly with other
// curriculum work; curriculum.mjs spreads it into QUANT_CURRICULUM. Every number below was checked by computation.
export const QUANT_CURRICULUM_POSITION_SIZING_KELLY = {
  "position-sizing-kelly": {
    title: "Position Sizing & Kelly Criterion: a complete course",
    level: "Needs probability (expectation, variance) and Calculus Lessons 2 and 3 (derivatives and optimisation); Stochastic Processes Lessons 1 and 5 are helpful",
    hours: "About 50 hours over 6 weeks (6 lessons, a project and a checkpoint)",
    intro: "A trading signal says what to buy. Position sizing says how much, and it matters as much as the signal: the same edge can compound a small account into a large one or wipe it out, depending only on the size of the bets. This course starts from the Kelly criterion, which finds the bet size that maximises long-run growth. It then shows why practitioners use only a fraction of Kelly (because the edge is never known exactly), how to size by volatility and risk budget, how to measure performance honestly given how noisy the measurements are, and how to split capital across several strategies. Work the lessons in order and do the exercises before you open the answers.",
    outcomes: [
      "Derive the Kelly fraction for a discrete bet and compute its long-run growth rate.",
      "Apply Kelly to returns with several outcomes and to a trading asset (f = μ/σ²), and explain why full Kelly is very volatile.",
      "Explain how an error in the estimated edge changes growth, and why fractional Kelly and shrinkage are used.",
      "Size positions by volatility target, by stop distance and by risk contribution, with EWMA volatility forecasts.",
      "Compute Sharpe, Sortino, Calmar and drawdown, and judge them against their sampling error and multiple testing.",
      "Allocate capital across several strategies with multi-asset Kelly and a diversification formula."
    ],
    lessons: [
      {
        title: "Lesson 1. The Kelly criterion for a discrete bet",
        time: "7 hours",
        teach: [
          "Assume the bets are independent and identically distributed, with fixed win probability p, fixed net odds b > 0, and q = 1 − p. You stake a fixed fraction 0 ≤ f < 1 of current wealth each time. After a win wealth is multiplied by 1 + bf; after a loss it is multiplied by 1 − f. The logarithm of wealth is therefore a sum of independent log returns. By the law of large numbers, its long-run average per bet is G(f) = p·ln(1 + bf) + q·ln(1 − f). This formula requires positive wealth factors; the Kelly criterion chooses the admissible f that maximises G.",
          "Setting the derivative to zero, G′(f) = pb/(1 + bf) − q/(1 − f) = 0, gives the Kelly fraction f* = (bp − q)/b = p − q/b. With p = 0.6 and even odds (b = 1), f* = 0.2 and the growth rate is G = 0.6·ln 1.2 + 0.4·ln 0.8 = 0.02014 per bet. With p = 0.55 and b = 1, f* = 0.10 and G = 0.00501. With p = 0.4 and b = 2, f* = 0.10 and G = 0.00971. When the edge bp − q is zero, f* is zero: you bet nothing on a fair bet. Under the long-only constraint f ≥ 0, a negative unconstrained f* means do not take the bet; shorting it is a different strategy with its own payoff and constraints.",
          "The growth curve G(f) rises to its peak at f* and then falls, and it falls faster than it rose. For p = 0.6 and b = 1, G is 0.01504 at f = 0.1, 0.02014 at 0.2, 0.01475 at 0.3, −0.00245 at 0.4 and −0.03398 at 0.5. Betting half of Kelly (0.1) keeps 74.7% of the maximum growth. Betting twice Kelly (0.4) gives a growth rate slightly below zero, and anything larger loses money in the long run even though every bet has a positive expected profit. After 100 bets the median wealth multiple is e^(100 × 0.02014) = 7.49 at f = 0.2, and e^(100 × −0.03398) = 0.033 at f = 0.5.",
          "Why maximise the growth of the logarithm instead of expected wealth? For a positive edge and with no leverage or loss constraints, expected wealth is maximised by betting everything every time because its one-step expectation is linear in f; with a non-positive edge, the long-only optimum is not to bet. With p = 0.6, the mean after ten all-in bets is 1.2¹⁰ = 6.19 times the start, but you survive with probability 0.6¹⁰ = 0.006; the mean is made of a few extremely lucky paths. The Kelly bettor grows faster than any other fixed-fraction bettor with probability 1 in the long run, and in a simulation of 100,000 players betting 100 times at f = 0.4 the average wealth is 2,178 times the start while the median player has 0.78 times the start. The median and the log are the guide to what typically happens; the mean is not."
        ],
        worked: [
          { q: "A bet wins with probability 0.6 and pays even odds. Find the Kelly fraction and the growth rate per bet.", a: "f* = (bp − q)/b = (0.6 − 0.4)/1 = 0.2. G = 0.6·ln 1.2 + 0.4·ln 0.8 = 0.6 × 0.18232 + 0.4 × (−0.22314) = 0.10939 − 0.08926 = 0.02014." },
          { q: "A bet wins with probability 0.4 and pays 2 to 1. Find f* and G.", a: "f* = (2 × 0.4 − 0.6)/2 = 0.1. G = 0.4·ln 1.2 + 0.6·ln 0.9 = 0.07293 − 0.06322 = 0.00971." }
        ],
        exercises: [
          { q: "A coin that lands heads with probability 0.52 pays even odds. What are f* and G?", a: "f* = 0.52 − 0.48 = 0.04. G = 0.52·ln 1.04 + 0.48·ln 0.96 = 0.00080 per bet." },
          { q: "A bet wins with probability 1/3 and pays 2 to 1. What is the Kelly fraction?", a: "f* = (2 × 1/3 − 2/3)/2 = 0. The edge is zero, so Kelly bets nothing." },
          { q: "For p = 0.6 and even odds, compute G at f = 0.3 and f = 0.4. What does the sign at f = 0.4 tell you?", a: "G(0.3) = 0.01475 and G(0.4) = −0.00245. At twice Kelly the growth rate is slightly negative, so the bettor loses money in the long run despite a positive edge on every bet." },
          { q: "What share of the maximum growth does half Kelly give for p = 0.6 and even odds?", a: "G(0.1)/G(0.2) = 0.01504/0.02014 = 74.7%." },
          { q: "Starting with 1, what is the median wealth after 100 bets at f = 0.2 and at f = 0.5 (p = 0.6, even odds)?", a: "e^(100 × 0.02014) = 7.49 and e^(100 × −0.03398) = 0.033. A simulation of 100,000 players gives 7.49 and 0.033." },
          { q: "With p = 0.6 and even odds you bet everything ten times in a row. What is the expected wealth, and the chance of being alive at the end?", a: "Expected wealth 1.2¹⁰ = 6.19. Survival probability 0.6¹⁰ = 0.0060. The mean is carried by a 0.6% chance of winning 1,024 times the stake." }
        ]
      },
      {
        title: "Lesson 2. Kelly for returns and trading assets",
        time: "7 hours",
        teach: [
          "The same idea works when a bet has several outcomes. If the return on the risked amount is a random variable R, the growth rate of a fraction f is G(f) = E[ln(1 + fR)], and you maximise it numerically or by setting the derivative to zero. Take a game that returns +50% or −40% with equal probability. The derivative condition 0.25/(1 + 0.5f) = 0.2/(1 − 0.4f) gives f* = 0.25 and G = 0.00621. Putting everything in (f = 1) gives G = −0.05268 even though the average return is +5% per round (the arithmetic factor is 1.05, the geometric factor √(1.5 × 0.6) = 0.9487). Volatility drag, the gap between arithmetic and geometric growth, is what Kelly manages.",
          "For a one-period excess return R with mean μ and variance σ², expand ln(1 + fR) for small |fR|: g(f) = E[ln(1 + fR)] ≈ fμ − (f²/2)E[R²] = fμ − (f²/2)(σ² + μ²), with higher-order terms controlled only when the return distribution and position size make the expansion valid. In the small-edge regime μ² is negligible relative to σ², giving the familiar approximation g(f) ≈ fμ − f²σ²/2, f* ≈ μ/σ² and g* ≈ μ²/(2σ²) = S²/2, where S = μ/σ. These are approximations, not exact Kelly identities for arbitrary discrete returns. With μ = 6% and σ = 12%, they give f* ≈ 4.17 times capital, S = 0.5 and g* ≈ 12.5% a year. With σ = 15%, f* ≈ 2.67 and g* ≈ 8%. The exact optimum instead solves E[R/(1 + fR)] = 0 when differentiation under the expectation is justified and 1 + fR remains positive.",
          "The growth rate is a parabola in f. At half Kelly (f = 2.08 in the example) growth is 0.09375, which is 75% of the maximum. At twice Kelly the growth is exactly zero, and above it growth is negative. Because the parabola is symmetric about f*, betting 50% too little costs the same as betting 50% too much (both 75%); the difference is that there is no floor on the loss side. Betting three times Kelly, for example, gives a growth rate of −3 times the maximum.",
          "Under the single risky-asset, risk-free-cash continuous-time model with constant excess drift μ > 0 and volatility σ, unconstrained leverage and no trading costs, full Kelly leverage is f* = μ/σ². The risky exposure then has volatility f*σ = μ/σ = S, the asset's Sharpe ratio: 50% a year for S = 0.5 and 100% for S = 1. This is model-dependent, not a universal identity for arbitrary return distributions or multi-asset constraints. The model also assumes the edge and volatility are known; estimation error and drawdown tolerance motivate fractional Kelly."
        ],
        worked: [
          { q: "A game returns +50% or −40% with equal probability. Find the Kelly fraction, the growth rate, and the growth rate when you stake everything.", a: "G(f) = 0.5·ln(1 + 0.5f) + 0.5·ln(1 − 0.4f). Setting G′ = 0 gives 0.25(1 − 0.4f) = 0.2(1 + 0.5f), so f* = 0.25 and G = 0.5·ln 1.125 + 0.5·ln 0.9 = 0.00621. At f = 1, G = 0.5·ln 1.5 + 0.5·ln 0.6 = −0.05268." },
          { q: "A strategy has excess return 6% and volatility 12%. Find the Kelly leverage, the Sharpe ratio and the maximum growth rate.", a: "f* = 0.06/0.0144 = 4.17. S = 0.5. g* = S²/2 = 0.125, or 12.5% a year." }
        ],
        exercises: [
          { q: "An asset has excess return 6% and volatility 15%. Find f* and g*.", a: "f* = 0.06/0.0225 = 2.67. g* = 0.06²/(2 × 0.0225) = 0.08, or 8% a year." },
          { q: "For μ = 6% and σ = 12%, find the growth rate at half Kelly, and as a share of the maximum.", a: "f = 2.083. g = 2.083 × 0.06 − 2.083² × 0.0144/2 = 0.125 − 0.03125 = 0.09375, which is 75% of 0.125." },
          { q: "Show that the growth rate at f = 2f* is zero.", a: "g(2f*) = 2f*μ − 2f*²σ² = 2f*(μ − f*σ²) = 0, because f*σ² = μ." },
          { q: "In the +50%/−40% game find G at f = 0.5 and f = 0.75, and explain why G is negative at f = 1 despite the +5% average return.", a: "G(0.5) = 0 (twice Kelly) and G(0.75) = −0.01911. At f = 1 the geometric growth factor per round is √(1.5 × 0.6) = 0.9487, below 1, so wealth shrinks over time even though the arithmetic average factor is 1.05." },
          { q: "What are the volatilities of full-Kelly portfolios for strategies with Sharpe ratios 0.5 and 1.0?", a: "The volatility of the Kelly portfolio equals the Sharpe ratio: 50% and 100% a year." },
          { q: "A strategy has Sharpe 0.3 and volatility 20%. Find the Kelly leverage and the maximum growth rate.", a: "μ = 0.3 × 0.2 = 0.06, so f* = 0.06/0.04 = 1.5. g* = S²/2 = 0.045, or 4.5% a year." }
        ]
      },
      {
        title: "Lesson 3. Fractional Kelly and estimation error",
        time: "7 hours",
        teach: [
          "Kelly's formula assumes that the edge is known. In practice it is estimated from a limited history, and a backtest picked from many candidates overstates it. The cost of a mistake can be measured. Write x for the ratio of the bet you place to the true Kelly bet. In the quadratic approximation of Lesson 2, the growth you get as a share of the true maximum is 2x − x². It is 0.75 at x = 0.5, 0.9375 at x = 0.75, 1 at x = 1, 0.9375 at x = 1.25, 0.75 at x = 1.5, 0 at x = 2 and −1.25 at x = 2.5. The curve is symmetric, but it bottoms out at zero on the underbet side and has no floor on the overbet side, and in practice estimates of edge err on the high side.",
          "A discrete example shows it. You believe p = 0.6, so Kelly is f = 0.2. The truth is p = 0.55, for which the true Kelly fraction is 0.1 and the true growth rate is 0.00501. At f = 0.2 your true growth rate is −0.00014, essentially nothing: a five-point error in p wipes out the entire edge. If there were no edge at all (p = 0.5), betting 0.2 would lose 0.0204 per bet and betting 0.1 would lose 0.0050. Half of the believed Kelly bet here equals the true Kelly bet.",
          "Estimation noise can be computed exactly. Let the true p be 0.55 and let the bettor estimate p̂ from 100 past bets, so p̂ has a standard deviation of 0.0497 and exceeds 0.6 with probability 0.183. A bettor who sizes at full Kelly of p̂ (f = 2p̂ − 1, or zero if negative) earns an expected true growth rate of 0.00113 per bet. A bettor who uses half of Kelly on p̂ earns 0.00302, more than two and a half times as much, and the bettor who knew the true p would earn 0.00501. Estimation noise makes full Kelly overbet half of the time, and the overbets cost more than the underbets gain.",
          "Two further tools help. Shrinkage pulls an estimate toward a prior: if the prior for the annual excess return is centred on zero with a standard deviation of 3% and your estimate is 8% with a standard error of 4%, the posterior mean is 8% × 0.03²/(0.03² + 0.04²) = 8% × 0.36 = 2.88%, and the position should be sized on that smaller number. Drawdown limits give a second reason for fractions. In a geometric Brownian motion model with constant positive drift and volatility, continuous rebalancing, no jumps and no trading costs, if exposure is a fraction c > 0 of the unconstrained full-Kelly exposure, the probability that wealth ever hits x times its starting value (0 < x < 1) is x^(2/c − 1). Thus the probability of ever halving (x = 0.5) is 0.5 at full Kelly, 0.125 at half Kelly and 0.0078 at quarter Kelly; the probability of ever reaching 80% of starting wealth is 0.8, 0.512 and 0.2097. This is a continuous-path model result, not a general formula for jump processes or arbitrary discrete strategies. A simulation of 100 years of daily returns gives about 0.492 and 0.124 for halving, consistent with the formula."
        ],
        worked: [
          { q: "You believe p = 0.6 (even odds) and bet Kelly, f = 0.2. The true p is 0.55. What is your true growth rate, and what would it be at the true Kelly fraction?", a: "G(0.2) = 0.55·ln 1.2 + 0.45·ln 0.8 = 0.10028 − 0.10042 = −0.00014. At the true Kelly f = 0.1, G = 0.55·ln 1.1 + 0.45·ln 0.9 = 0.00501." },
          { q: "An annual excess-return estimate is 8% with a standard error of 4%. A prior is centred on zero with a standard deviation of 3%. What is the shrunk estimate?", a: "Shrinkage factor = 0.03²/(0.03² + 0.04²) = 0.0009/0.0025 = 0.36. Posterior mean = 0.36 × 8% = 2.88%." }
        ],
        exercises: [
          { q: "The true p is 0.5 (no edge). Compute the growth per bet at f = 0.2 and f = 0.1 (even odds).", a: "G(0.2) = 0.5·ln 1.2 + 0.5·ln 0.8 = −0.0204. G(0.1) = 0.5·ln 1.1 + 0.5·ln 0.9 = −0.0050." },
          { q: "What share of the true maximum growth do you get when you bet 1.5 times the true Kelly, and 2.5 times?", a: "2x − x² gives 2(1.5) − 2.25 = 0.75 at 1.5 times, and 2(2.5) − 6.25 = −1.25 at 2.5 times." },
          { q: "With 100 observed bets and true p = 0.55, what is the standard deviation of p̂, and the probability that p̂ ≥ 0.6?", a: "√(0.55 × 0.45/100) = 0.0497. P(p̂ ≥ 0.6) = 0.183." },
          { q: "What is the probability of ever halving your wealth at a quarter of Kelly, and of ever losing 20%?", a: "0.5^(2/0.25 − 1) = 0.5⁷ = 0.0078, and 0.8⁷ = 0.2097." },
          { q: "An estimate of 5% has a standard error of 5% and the prior standard deviation is 2%. What is the shrunk estimate?", a: "Factor = 0.0004/(0.0004 + 0.0025) = 0.138. The estimate becomes 0.69%." },
          { q: "Give two reasons why overestimating the edge is more common than underestimating it.", a: "First, selection: a strategy is picked because its backtest looks good, so its estimated edge includes luck. Second, trading costs, crowding and regime change usually shrink an edge after discovery, so the future edge is typically below the historical one." }
        ]
      },
      {
        title: "Lesson 4. Volatility targeting and risk budgeting",
        time: "7 hours",
        teach: [
          "A simple and robust rule is to size each position so that it contributes a chosen amount of risk: position = target risk ÷ forecast risk. With a target of 10% annual volatility, which is 10%/√252 = 0.63% a day, an asset with 20% volatility gets leverage 0.5 and an asset with 40% volatility gets 0.25. In dollars, a 1,000,000 account targeting daily risk of 6,299 holds 500,000 of an asset whose daily volatility is 1.26%. When the asset's volatility doubles, the position halves.",
          "Volatility is forecast from past returns because it clusters: calm periods follow calm periods and turbulent ones follow turbulent ones, while the direction of returns is almost unpredictable. A standard forecast is the exponentially weighted moving average, σ²ₜ = λσ²ₜ₋₁ + (1 − λ)rₜ², with λ often 0.94. If yesterday's volatility forecast was 1% a day and today's return is −3%, the new forecast is √(0.94 × 0.0001 + 0.06 × 0.0009) = 1.217%, a jump of 22% from one large move. Sizing by stop distance is the same idea: risking 10,000 on a stock with a stop 4 below the entry means holding 2,500 shares, and risking 1% of capital with a stop 2% away means a position of 50% of capital.",
          "Risk budgeting asks how much each position contributes to total risk. The contribution of asset i is wᵢ(Σw)ᵢ/σₚ², and the contributions sum to 100%. Take two uncorrelated assets with 10% and 20% volatility. At 50/50 the portfolio volatility is 11.18% and the risk is 20% from the first and 80% from the second. Inverse-volatility weights (2/3, 1/3) give portfolio volatility 9.43% and equal risk contributions of 50% each; this is risk parity. With 15% and 30% volatilities the inverse-volatility weights are again (2/3, 1/3), giving 14.14%, while 50/50 gives 16.77% with an 80% risk share in the second asset.",
          "The effect on a whole strategy can be large. In a simulation of 20 years of an asset with an expected excess return of 6%, switching between 10% volatility (80% of the time) and 40% volatility (20% of the time), holding it unscaled earns 5.9% with 19.9% volatility, a Sharpe ratio of 0.30 and a mean maximum drawdown of 55.8%. Targeting 10% volatility with a 3-times leverage cap and the EWMA forecast earns 4.7% with 10.6% volatility, a Sharpe of 0.44 and a mean maximum drawdown of 30.0%. Volatility targeting pays off when volatility changes much more than expected return does, as it does here. It also adds turnover cost and can lag after a sudden spike."
        ],
        worked: [
          { q: "Target 10% annual volatility. An asset has 20% volatility. Find the leverage, and the position in a 1,000,000 account in dollars.", a: "Leverage = 0.10/0.20 = 0.5. In dollars: daily target risk = 1,000,000 × 0.10/√252 = 6,299, and the asset's daily volatility is 0.20/√252 = 1.26%, so the position is 6,299/0.0126 = 500,000." },
          { q: "The EWMA daily volatility forecast is 1% and the new return is −3%. With λ = 0.94, find the new forecast.", a: "σ² = 0.94 × 0.0001 + 0.06 × 0.0009 = 0.000094 + 0.000054 = 0.000148. σ = 1.217%." }
        ],
        exercises: [
          { q: "Target 15% volatility. What leverage for assets with volatility 25% and 50%?", a: "0.15/0.25 = 0.6 and 0.15/0.50 = 0.3." },
          { q: "What is the daily risk target for an 8% annual volatility target?", a: "0.08/√252 = 0.504%." },
          { q: "The EWMA forecast is 1.5% a day and the return is +2%. With λ = 0.94, find the new forecast.", a: "σ² = 0.94 × 0.000225 + 0.06 × 0.0004 = 0.0002355, so σ = 1.535%." },
          { q: "A 500,000 account risks 0.5% on a trade with a stop 2.50 below the entry. How many shares?", a: "Risk = 2,500, so 2,500/2.50 = 1,000 shares." },
          { q: "Two uncorrelated assets have volatilities 15% and 30%. Find the volatility and the risk contributions of a 50/50 portfolio, and the inverse-volatility weights and the volatility they give.", a: "50/50: variance = 0.25 × 0.0225 + 0.25 × 0.09 = 0.028125, volatility 16.77%, contributions 20% and 80%. Inverse-volatility: weights (2/3, 1/3), variance 0.01 + 0.01 = 0.02, volatility 14.14%, contributions 50% each." },
          { q: "Why is it better to scale positions by forecast volatility than by forecast return alone?", a: "Volatility is persistent and forecastable from past returns, while return forecasts are very noisy. Sizing by volatility uses the more reliable forecast, and it keeps risk steady as conditions change." }
        ]
      },
      {
        title: "Lesson 5. Measuring performance: Sharpe, drawdown and their errors",
        time: "7 hours",
        teach: [
          "The Sharpe ratio is the mean excess return divided by the standard deviation of returns. For approximately independent, stationary daily returns, an annualised daily Sharpe is the daily figure multiplied by √252; serial dependence or changing distributions can invalidate this scaling. A strategy with a daily mean excess return of 0.05% and a daily standard deviation of 1% has a daily Sharpe of 0.05 and an annual Sharpe of 0.794. The Sortino ratio divides by the downside deviation (returns below a threshold), so that upside volatility is not penalised. The Calmar ratio divides the annual return by the maximum drawdown, the largest fall from a peak: a strategy returning 12% a year with a worst drawdown of 25% has a Calmar ratio of 0.48. For the equity curve 100, 110, 105, 120, 90, 100, 130 the maximum drawdown is (120 − 90)/120 = 25%.",
          "None of these numbers is exact, because they are estimated from a finite history. For independent returns the standard error of an annual Sharpe estimate is close to 1/√T, with T the number of years, whatever the true Sharpe is (for daily data the correction is a fraction of one percent). After five years it is 0.447, so a measured Sharpe of 0.794 has a t-statistic of 1.77 and a 95% interval of roughly ±0.88; it does not distinguish the strategy from zero. To reach a t-statistic of 2 at this Sharpe you need (2/0.794)² = 6.35 years of data. A simulation of 20,000 five-year histories of a strategy whose true Sharpe is 0.8 gives estimates with a mean of 0.80 and a standard deviation of 0.446; 3.5% of them are negative and 5.8% are above 1.5.",
          "Selection makes it worse. If you test 100 strategies that have no edge at all, a single one shows a Sharpe above 1 over five years only 1.25% of the time, but the best of the 100 has a Sharpe above 1 in about 72% of trials, and its Sharpe averages 1.11. A backtest result is the best of many attempts unless you count the attempts. Report how many variants were tried, require out-of-sample confirmation and demand a higher hurdle when the search was wide.",
          "Each statistic has blind spots. The Sharpe ratio treats a big gain and a big loss the same and is silent on skew: a strategy that sells insurance earns small steady profits and has an excellent Sharpe until a crash. Smoothed or stale prices understate volatility and inflate Sharpe. Maximum drawdown is a single extreme observation, so it is noisy and grows with the length of history. Judge a strategy on several measures together, and on how it behaves in the worst periods, not only on its average."
        ],
        worked: [
          { q: "A strategy has a daily mean excess return of 0.05% and a daily standard deviation of 1%. Find the annual Sharpe, its standard error with five years of data and the t-statistic.", a: "Daily Sharpe 0.05, annual 0.05 × √252 = 0.794. Standard error ≈ 1/√5 = 0.447. t = 0.794/0.447 = 1.77, below 2." },
          { q: "Find the maximum drawdown of the equity curve 100, 110, 105, 120, 90, 100, 130.", a: "The running peaks are 100, 110, 110, 120, 120, 120, 130. The drawdowns are 0, 0, 4.5%, 0, 25%, 16.7%, 0. The maximum is 25% (from 120 to 90)." }
        ],
        exercises: [
          { q: "A daily mean excess return of 0.04% with a standard deviation of 0.8% gives what annual Sharpe?", a: "0.04/0.8 = 0.05 daily, times √252 = 0.794." },
          { q: "What is the standard error of an annual Sharpe estimate from ten years of data, and the 95% interval half-width?", a: "1/√10 = 0.316. The 95% half-width is 1.96 × 0.316 = 0.62." },
          { q: "How many years of data are needed for a t-statistic of 2 when the true Sharpe is 1.5?", a: "(2/1.5)² = 1.78 years." },
          { q: "Find the maximum drawdown of the equity curve 100, 120, 90, 110, 80, 130.", a: "Running peaks: 100, 120, 120, 120, 120, 130. Drawdowns: 0, 0, 25%, 8.3%, 33.3%, 0. The maximum is 33.3% (120 to 80)." },
          { q: "A strategy returns 15% a year with a maximum drawdown of 30%. What is its Calmar ratio?", a: "0.15/0.30 = 0.5." },
          { q: "You tried 100 variants of a signal and report the best, which has a Sharpe of 1.1 over five years. Why should you doubt it?", a: "Even if no variant had any edge, the best of 100 would show a Sharpe near 1.1 on average, and above 1 in about 72% of trials. The result is what chance alone produces from a wide search." }
        ]
      },
      {
        title: "Lesson 6. Allocating capital across strategies",
        time: "7 hours",
        teach: [
          "In the continuous-time diffusion model with constant expected excess-return vector μ, positive-definite covariance matrix Σ, risk-free financing, unconstrained weights and no trading costs, multi-asset Kelly is f* = Σ⁻¹μ. The maximum log-growth rate is ½μᵀΣ⁻¹μ = S_p²/2, where S_p is the Sharpe ratio of the optimal combination. Outside this model the expression is an approximation or may need constraints. Take two strategies with returns 6% and 4%, volatilities 12% and 10% and correlation 0.3. The Kelly leverages are (3.48, 2.75), the combined Sharpe is 0.5645 (against 0.5 and 0.4 for the strategies alone) and the maximum growth is 0.1593 a year. With zero correlation the leverages are (4.17, 4.00) and the combined Sharpe is 0.6403. A higher correlation shrinks the benefit of combining.",
          "For uncorrelated strategies the answer simplifies: the volatility allocated to strategy i, fᵢσᵢ, equals its Sharpe ratio Sᵢ, so risk is allocated in proportion to Sharpe, and the combined Sharpe is √(S₁² + S₂² + ...). Three uncorrelated strategies with Sharpe ratios 1.0, 0.5 and 0.5 get volatility shares of 50%, 25% and 25% and a combined Sharpe of √1.5 = 1.2247. Allocating by risk rather than by capital matters because a dollar in a volatile strategy carries far more risk than a dollar in a calm one.",
          "A quick formula covers N strategies, each with Sharpe S and an average pairwise correlation ρ: S_p = S·√(N/(1 + (N − 1)ρ)). For S = 0.5 and N = 4, the combined Sharpe is 1.0 when ρ = 0, 0.7255 when ρ = 0.3, and with N = 10 and ρ = 0.3 it is 0.822. The benefit saturates: even with endless strategies at ρ = 0.3 the limit is 0.5/√0.3 = 0.913. Most of the gain comes from the first few strategies that are truly different from one another, and one correlated bet gives little.",
          "The optimal weights are very sensitive to the inputs, because Σ⁻¹ amplifies small errors in the estimated means and correlations. Robust practice uses shrinkage and simpler rules: allocate equal risk, or risk proportional to Sharpe after shrinking the Sharpe estimates, bound each strategy's weight, apply a fraction of Kelly overall, and stress the allocation with correlations that rise toward 1, which they tend to do in market crashes. Also consider capacity (how much each strategy can absorb) and turnover costs."
        ],
        worked: [
          { q: "Strategies A and B have excess returns 6% and 4%, volatilities 12% and 10% and correlation 0.3. Find the Kelly leverages, the combined Sharpe and the growth rate.", a: "Σ = [[0.0144, 0.0036], [0.0036, 0.0100]], det = 0.00013104. f* = Σ⁻¹μ = (1/det)(0.01 × 0.06 − 0.0036 × 0.04, −0.0036 × 0.06 + 0.0144 × 0.04) = (3.480, 2.747). μᵀf* = 0.3187, so S_p = √0.3187 = 0.5645 and g* = 0.1593." },
          { q: "Three uncorrelated strategies have Sharpe ratios 1.0, 0.5 and 0.5. Find the Kelly volatility shares and the combined Sharpe.", a: "Volatility allocated equals Sharpe: 1.0, 0.5, 0.5, so shares of 50%, 25%, 25%. Combined Sharpe = √(1 + 0.25 + 0.25) = 1.2247." }
        ],
        exercises: [
          { q: "Four strategies each have Sharpe 0.5 and an average pairwise correlation of 0.3. What is the combined Sharpe?", a: "0.5 × √(4/(1 + 3 × 0.3)) = 0.5 × √2.105 = 0.7255." },
          { q: "What does the combined Sharpe tend to as N grows, for S = 0.5 and ρ = 0.3?", a: "0.5/√0.3 = 0.913." },
          { q: "For the two strategies above with zero correlation, find the Kelly leverages and the combined Sharpe.", a: "f* = μ/σ² for each: 0.06/0.0144 = 4.17 and 0.04/0.01 = 4.00. S_p = √(0.5² + 0.4²) = √0.41 = 0.6403." },
          { q: "Find the leverages and the growth rate of half Kelly for the correlated two-strategy example.", a: "Leverages (1.74, 1.37). Growth = (2c − c²) × g* = 0.75 × 0.1593 = 0.1195 a year." },
          { q: "Why does a higher correlation among strategies reduce the benefit of adding another one?", a: "A correlated strategy is partly a repeat of the bets you already hold, so only the independent part adds new return per unit of risk. In the formula, the denominator 1 + (N − 1)ρ grows as correlation rises." },
          { q: "Why is equal-risk allocation a sensible default when the Sharpe estimates are uncertain?", a: "The Kelly weights depend on estimated means, which are noisy, and they change a lot when the estimates change. Equal risk ignores the means, so it cannot be misled by an overestimated one, and it is close to Sharpe-proportional allocation when the true Sharpe ratios are similar." }
        ]
      }
    ],
    project: {
      title: "Project: a position-sizing laboratory in Python",
      time: "8 hours",
      goal: "Reproduce the key results of the course by simulation, so that each rule is checked against its formula.",
      tasks: [
        "Simulate 100,000 players making 100 bets with p = 0.6 and even odds, at f = 0.1, 0.2, 0.4 and 0.5. Report the mean log growth per bet, the median and the mean final wealth, and the share of players who end below their starting wealth. Compare the growth rates with G(f).",
        "For a true p of 0.55 and an estimate p̂ from 100 past bets, compute exactly (from the binomial distribution) the expected true growth rate when you bet full Kelly of p̂ and half Kelly of p̂, and compare with the growth rate at the known true Kelly fraction.",
        "Simulate 20 years of daily returns for an asset with an expected excess return of 6% a year whose volatility switches between 10% (stay probability 0.995 a day) and 40% (stay probability 0.98). Compare holding it unscaled with targeting 10% volatility using the EWMA forecast (λ = 0.94, leverage capped at 3). Report the annual return, volatility, Sharpe ratio and the mean maximum drawdown over 400 paths.",
        "Simulate 20,000 five-year daily histories of a strategy with true annual Sharpe 0.8, and of one with Sharpe 0. Report the mean and standard deviation of the estimated Sharpe, the share of negative estimates, and the average of the best estimate among groups of 100 strategies with Sharpe 0.",
        "Simulate 100 years of daily log-wealth for a portfolio with μ = 6% and σ = 12% at one and one-half times, one times and one half of full Kelly, over 20,000 paths. Report the share of paths that ever fall to half of the starting wealth and compare with x^(2/c − 1).",
        "Compute the multi-strategy Kelly leverages, combined Sharpe and growth for the two-strategy example with correlations 0, 0.3 and 0.8, and plot the combined Sharpe against correlation."
      ],
      check: "In the betting simulation the mean log growth per bet is about 0.0150, 0.0201, −0.0025 and −0.0341 for f = 0.1, 0.2, 0.4, 0.5; the median wealth is about 4.50, 7.49, 0.78 and 0.033; the mean wealth is about 7.3, 52, 2,178 and 8,067 in the simulation (the exact expected values are 1.02¹⁰⁰ = 7.24, 1.04¹⁰⁰ = 50.5, 1.08¹⁰⁰ = 2,200 and 1.1¹⁰⁰ = 13,781; at the large fractions the average is carried by a few lucky players, so a simulated mean falls well short of the exact one); and the share below the starting wealth is about 6.5%, 18.0%, 53.8% and 76.3%. The exact calculation gives expected true growth 0.00113 for full Kelly of p̂, 0.00302 for half Kelly and 0.00501 for the known Kelly fraction. In the volatility-targeting simulation the unscaled asset has about 5.9% return, 19.9% volatility, 0.30 Sharpe and a mean maximum drawdown of about 56%, and the targeted one about 4.7% return, 10.6% volatility, 0.44 Sharpe and a drawdown of about 30% (expect a few percent of noise). The Sharpe estimates for a true Sharpe of 0.8 have mean about 0.80 and standard deviation about 0.45, with about 3.5% negative; for a true Sharpe of 0 the standard deviation is about 0.44 and the best of 100 averages about 1.11. The probability of ever halving is about 0.49 at full Kelly and 0.12 at half Kelly (theory 0.5 and 0.125), and at one and one-half times Kelly the formula gives 0.5^(2/1.5 − 1) = 0.79. For the two strategies the Kelly leverages are (3.48, 2.75) at correlation 0.3 with combined Sharpe 0.5645, and (4.17, 4.00) with 0.6403 at correlation 0."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "90 minutes, closed book. Pass mark: 8 out of 10.",
      questions: [
        { q: "A bet wins with probability 0.55 and pays even odds. Find the Kelly fraction and the growth rate per bet.", a: "f* = 0.10. G = 0.55·ln 1.1 + 0.45·ln 0.9 = 0.00501." },
        { q: "A bet wins with probability 0.4 and pays 2 to 1. What are f* and G?", a: "f* = 0.1 and G = 0.00971." },
        { q: "An asset has excess return 8% and volatility 16%. Find the Kelly leverage, the maximum growth rate and the volatility of the Kelly portfolio.", a: "f* = 0.08/0.0256 = 3.125. g* = 0.08²/(2 × 0.0256) = 0.125. The volatility is 3.125 × 0.16 = 50%, equal to the Sharpe ratio 0.5." },
        { q: "What share of the maximum growth do you get at 1.5 times Kelly, and at twice Kelly?", a: "2x − x²: 0.75 at x = 1.5, and 0 at x = 2." },
        { q: "An annual excess-return estimate is 6% with a standard error of 4% and the prior standard deviation is 3%. What is the shrunk estimate?", a: "Factor = 0.0009/0.0025 = 0.36, so 2.16%." },
        { q: "You target 10% volatility on an asset with 25% volatility. Find the leverage and the daily risk target.", a: "Leverage 0.4. Daily risk target 0.10/√252 = 0.63%." },
        { q: "Two uncorrelated assets have 10% and 20% volatility. At 50/50 what are the risk contributions, and what weights equalise them?", a: "20% and 80%. Inverse-volatility weights (2/3, 1/3) give 50% each." },
        { q: "A strategy has a daily mean excess return of 0.05% and daily standard deviation of 1%. What is its annual Sharpe, and is it significant after five years?", a: "0.794. The standard error is about 0.447, so t = 1.77 < 2: not significant at the 5% level." },
        { q: "At half Kelly, what is the probability that wealth ever falls to half of its starting value?", a: "0.5^(2/0.5 − 1) = 0.5³ = 0.125." },
        { q: "Four strategies each have Sharpe 0.5 and an average correlation of 0.3. What is the combined Sharpe?", a: "0.5 × √(4/1.9) = 0.7255." }
      ]
    }
  }
};
