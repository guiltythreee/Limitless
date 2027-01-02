// Options & Derivatives curriculum module. Kept in its own file so it merges cleanly with other curriculum work;
// curriculum.mjs spreads it into QUANT_CURRICULUM. Every number below was checked by computation.
// Source cross-check: shreejitverma/The-Quant-Prep, pinned commit 2df12ba64e4a280e75793216a9dc883a783a9355, files 05-Derivatives-and-Volatility/07-Implied-Volatility-and-the-Smile.md and 08-Volatility-Surface-Construction.md (MIT). This lesson is independently authored; no source prose, code, figures or exercises are copied.
// Lesson 8 cross-check: zcoderz/quant-finance-practice-and-theory, commit 2e3d11fb055d67411d49db2c3a5eb2e355d4afdb, chapters/ch14_change_of_measure_girsanov.md (MIT, Copyright (c) 2025 zcoderz). Independently authored; no source prose, code, figures or exercises are copied.
// Lesson 9 cross-check: same zcoderz commit, chapters/ch15_risk_neutral_pricing_fundamental_theorems.md and ch16_feynman_kac_computational_pricing.md (MIT). Independently authored; no source prose, code, figures or exercises are copied.
export const QUANT_CURRICULUM_OPTIONS_DERIVATIVES = {
  "options-derivatives": {
    title: "Options & Derivatives: a complete course",
    level: "Needs probability (expectation, the normal distribution) and Calculus Lessons 2 to 4 (derivatives, optimisation and linearisation, Taylor approximation)",
    hours: "About 74 hours over 9 lessons, a project and a checkpoint",
    intro: "A derivative is a contract whose value depends on something else, usually the price of an asset. The central idea of this course is that many derivatives can be priced without any opinion about where the asset is going, because a trader can copy the contract with a portfolio of the asset and cash. From that single idea come put-call parity, binomial trees, the Black–Scholes formula, the Greeks and the whole practice of trading volatility. Work the lessons in order and do the exercises before you open the answers.",
    outcomes: [
      "Draw and compute the payoff and profit of forwards, options and common option structures.",
      "Use no-arbitrage arguments to derive bounds and put-call parity, and spot a mispricing.",
      "Price European and American options on a binomial tree by replication and risk-neutral valuation.",
      "Compute Black–Scholes prices and explain d1, d2 and the risk-neutral probability of finishing in the money.",
      "Compute and interpret delta, gamma, vega, theta and rho, and use delta and gamma to estimate price changes.",
      "Construct and validate volatility surfaces in forward log-moneyness and total variance, including calendar and butterfly checks.",
      "Solve for implied volatility, and explain how delta-hedged profit depends on realised versus implied volatility."
    ],
    lessons: [
      {
        title: "Lesson 1. Forwards, options and payoffs",
        time: "6 hours",
        teach: [
          "A forward contract is an agreement to buy an asset at a fixed price K on a fixed future date. At that date the buyer (the long) receives S_T − K, where S_T is the asset price then, and the seller (the short) receives K − S_T. No money changes hands at the start; the delivery price K is set so that the contract has zero value. For a non-dividend-paying asset with no other carry costs and a deterministic continuously compounded rate r, buying the asset today and financing it to date T costs S·e^(rT), so the fair forward price is F = S·e^(rT). Dividends or other carrying benefits change this formula. With S = 100, r = 5% and T = 1, F = 105.13. If the forward were anything else, someone could buy the cheap side and sell the expensive side and lock in a profit.",
          "An option gives a right without an obligation. A call lets the holder buy at the strike K and a put lets the holder sell at K. At expiry the call pays max(S_T − K, 0) and the put pays max(K − S_T, 0). The buyer pays a premium up front, so the profit is the payoff minus the premium (ignoring the small interest on it). The seller (the writer) receives the premium and has the opposite payoff, a bounded gain and a potentially large loss. The buyer's worst loss is the premium; the call writer's worst loss is unlimited, which is why writers must post margin.",
          "Everything else is built from these pieces. A straddle is a long call plus a long put at the same strike, a bet that the price will move a lot in either direction. A bull call spread is a long call at a lower strike and a short call at a higher strike: it costs less than the single call and caps the gain. A covered call is the stock plus a short call, and a protective put is the stock plus a long put, which puts a floor under the position. Always find the break-even by setting the profit to zero, and the maximum gain and loss by looking at the ends of the price range.",
          "Two ways of describing the same contract help later. Moneyness compares S with K: a call is in the money if S > K, at the money if S = K and out of the money if S < K, and the reverse for a put. Intrinsic value is the payoff you would get from exercising now, max(S − K, 0) for a call, and time value is whatever the option costs above that. European options can be exercised only at expiry; American options can be exercised at any time up to expiry, so an American option is always worth at least as much as the European one with the same terms."
        ],
        worked: [
          { q: "You buy a call with strike 100 for a premium of 5. What is your profit if the price at expiry is 90, 105 and 120, and where is break-even?", a: "At 90 the call expires worthless, so the profit is −5. At 105 the payoff is 5, so the profit is 0. At 120 the payoff is 20, so the profit is 15. Break-even is K + premium = 105." },
          { q: "A stock trades at 100, r = 5% and T = 1. Find the forward price, and the payoff to the long at S_T = 110 and at S_T = 95.", a: "F = 100 e^0.05 = 105.13. At 110 the long gains 110 − 105.13 = 4.87. At 95 the long loses 95 − 105.13 = −10.13." }
        ],
        exercises: [
          { q: "You buy a put with strike 100 for a premium of 4. Find the profit at expiry prices of 80, 100 and 120, and the break-even.", a: "At 80 the payoff is 20 and the profit 16. At 100 and 120 the payoff is 0, so the profit is −4. Break-even is K − premium = 96." },
          { q: "A straddle at strike 100 is a call for 5 plus a put for 4. Find the cost, the two break-evens and the profit at 85, 100 and 120.", a: "Cost 9. Break-evens 100 − 9 = 91 and 100 + 9 = 109. Profit at 85: payoff 15 minus 9 = 6. At 100: −9. At 120: 20 − 9 = 11." },
          { q: "A bull call spread buys the 100 call for 8 and sells the 110 call for 4. Find the cost, the maximum profit and loss, and the break-even.", a: "Cost 8 − 4 = 4, which is the maximum loss. The payoff is capped at 10, so the maximum profit is 10 − 4 = 6. Break-even is 100 + 4 = 104." },
          { q: "You own a stock bought at 100 and sell a call with strike 105 for 3 (a covered call). Find the maximum profit, the break-even and the profit if the price falls to 90.", a: "Maximum profit: the stock gains at most 5 up to 105 and you keep the premium 3, so 8. Break-even is 100 − 3 = 97. At 90 the stock loses 10 and you keep the premium 3, for −7." },
          { q: "You own a stock bought at 100 and also buy a put with strike 95 for 2 (a protective put). Find the worst-case loss and the profit if the price rises to 120.", a: "The worst case is that the price ends at or below 95: the stock loses 5 and the put cost 2, for −7. At 120 the stock gains 20 and the put expires worthless, for 20 − 2 = 18." },
          { q: "You are short a forward struck at 105.13. What do you gain if the price at expiry is 100?", a: "The short receives K − S_T = 105.13 − 100 = 5.13." }
        ]
      },
      {
        title: "Lesson 2. No-arbitrage and put-call parity",
        time: "6 hours",
        teach: [
          "An arbitrage is a trade that costs nothing, can never lose and has some chance of making money. Markets that allow arbitrage do not last, because traders pile in, so prices should obey the rules that rule arbitrage out. These rules do not need a model of the stock. They only need that a dollar in the bank grows at rate r, so a payment K at time T is worth K·e^(−rT) today. That present value is the tool for everything below.",
          "For European options on a non-dividend-paying asset, put-call parity is the most important rule. Hold a call and sell a put at the same strike and expiry. At expiry the payoff is max(S_T − K, 0) − max(K − S_T, 0) = S_T − K, whatever the price does. That is exactly the payoff of a forward struck at K, so the two must cost the same today: C − P = S − K·e^(−rT). With S = 100, K = 100, r = 5% and T = 1 the right side is 100 − 95.12 = 4.8771. If the market shows a different difference, you can sell the expensive side, buy the cheap side and keep the gap.",
          "Parity is a trade recipe. Suppose C = 10 and P = 5, so C − P = 5, above the fair 4.8771. Sell the call, buy the put, buy the stock and borrow K·e^(−rT) = 95.12 to pay for part of it. Today you collect 10 − 5 − 100 + 95.12 = 0.1229 and at expiry the position is worth exactly zero, whatever the price. If C − P is too low, reverse every leg. When the strike is the forward price F = S·e^(rT), parity gives C = P, so at-the-forward calls and puts have equal value.",
          "Other rules follow the same way. A European call on a non-dividend-paying asset is worth at least max(S − K·e^(−rT), 0), because a call plus K·e^(−rT) in cash is worth at least the stock at expiry. A call cannot exceed S, and a put cannot exceed K·e^(−rT). Call prices fall as the strike rises, and they must be convex in K: for equally spaced strikes C(K − d) − 2C(K) + C(K + d) ≥ 0, since that combination is a butterfly that pays zero or more. Finally, an American call on a stock that pays no dividend is never exercised early: it is worth at least S − K·e^(−rT), which is more than the exercise value S − K when r > 0, so you would rather sell the option than exercise it."
        ],
        worked: [
          { q: "S = 100, K = 100, r = 5%, T = 1. The market shows C = 10 and P = 5. Find the arbitrage and its profit.", a: "Fair C − P = 100 − 100e^(−0.05) = 4.8771, but the market shows 5, so the call is too dear relative to the put. Sell the call, buy the put, buy the stock and borrow 95.12. The cash today is 10 − 5 − 100 + 95.12 = 0.1229 and the position is worth zero at expiry." },
          { q: "S = 50, K = 55, r = 4%, T = 0.5. What is the lowest possible price of a European put?", a: "P ≥ K·e^(−rT) − S = 55e^(−0.02) − 50 = 53.911 − 50 = 3.911. If the put sold for less, buy it and the stock, borrow the present value of K and lock in a gain." }
        ],
        exercises: [
          { q: "With the same S, K, r and T as the first worked example, the market shows C = 10 and P = 5.5. What is the arbitrage?", a: "C − P = 4.5 is below the fair 4.8771. Buy the call, sell the put, short the stock and lend 95.12. The profit today is 4.8771 − 4.5 = 0.3771 per share." },
          { q: "Calls with strikes 90, 100 and 110 trade at 14, 8 and 4. Is there an arbitrage? What if they trade at 12, 8 and 3?", a: "For 14, 8, 4 the butterfly costs 14 − 16 + 4 = 2 ≥ 0, so no arbitrage. For 12, 8, 3 it costs 12 − 16 + 3 = −1, a negative price for a position that never pays less than zero: buy the 90 and 110 calls, sell two 100 calls and collect 1." },
          { q: "The 100 call trades at 8 and the 105 call trades at 9. What is wrong, and what is the trade?", a: "A call with a higher strike cannot be worth more. Buy the 100 call, sell the 105 call and collect 1. The position pays (S − 100)+ − (S − 105)+, which is never negative." },
          { q: "S = 120, K = 100, r = 5%, T = 1 for an American call on a stock with no dividends. What is the lowest price it can have, and why is early exercise never optimal?", a: "The lowest price is S − Ke^(−rT) = 120 − 95.12 = 24.877. Exercising now would give only 20. Selling the option for at least 24.877 beats exercising for 20." },
          { q: "Show that a long call and short put struck at K = 105.13 (the forward price from Lesson 1) has zero value today when S = 100, r = 5% and T = 1.", a: "Parity says C − P = S − Ke^(−rT) = 100 − 105.13 × 0.9512 = 100 − 100 = 0. A call and a put struck at the forward price are worth the same." },
          { q: "Why must a put satisfy P ≤ K·e^(−rT)?", a: "The best a put can ever pay is K (when the stock goes to zero), received at time T. That payment is worth K·e^(−rT) today, so no one should pay more." }
        ]
      },
      {
        title: "Lesson 3. Binomial trees and replication",
        time: "7 hours",
        teach: [
          "The simplest model of a stock lets it move to one of two values after one step: up to S·u or down to S·d. Take a call with strike K and let V_u and V_d be its payoffs in the two cases. You can copy it exactly with Δ shares and an amount B in cash, by solving ΔSu + B(1 + r) = V_u and ΔSd + B(1 + r) = V_d. Subtracting gives Δ = (V_u − V_d)/(S(u − d)), and B follows. Because the portfolio matches the option in both states, it must cost the same today, so the option price is ΔS + B. The probability of going up never appears.",
          "The same answer can be written as a discounted average. Define the risk-neutral probability q = (1 + r − d)/(u − d), which exists as a probability only if d < 1 + r < u (otherwise the model has an arbitrage). Then the price is V = (q·V_u + (1 − q)·V_d)/(1 + r). Take S = 100, u = 1.2, d = 0.9 and r = 0, so q = 1/3, and a call with K = 100 pays 20 or 0. The price is (1/3)(20) = 6.67, with Δ = 2/3 share and B = −60 (borrow 60). Check: 100 × 2/3 − 60 = 6.67. With r = 5% per step, q = 0.5 and the price is 0.5 × 20/1.05 = 9.52.",
          "For more steps, work backwards from the last date. At each node the value is the discounted q-weighted average of the two nodes after it. With S = 100, u = 1.1, d = 0.9 and r = 2% per step, q = 0.6, and after two steps the prices are 121, 99 and 81. A call with K = 100 pays 21, 0 and 0, so its value is q²·21/1.02² = 0.36 × 21/1.0404 = 7.27. A European put on the same tree pays 0, 1 and 19 and is worth 3.38. Parity holds on the tree too: 7.27 − 3.38 = 3.88 = 100 − 100/1.02².",
          "An American option can be exercised at any node, so at each node take the larger of the continuation value and the exercise value. On the same tree the American put is worth 4.15 against 3.38 for the European. After a down move the stock is 90: continuing is worth 8.04 but exercising gives 10, so exercise. To approximate a continuous stock, divide time T into n steps with u = e^(σ√Δt), d = 1/u and q = (e^(rΔt) − d)/(u − d). As n grows the tree price converges to the Black–Scholes price of the next lesson, though not smoothly: it oscillates around the limit."
        ],
        worked: [
          { q: "S = 100, u = 1.2, d = 0.9, r = 0 for one step. Price a call with K = 100 and give the replicating portfolio.", a: "q = (1 − 0.9)/0.3 = 1/3. V_u = 20 and V_d = 0, so V = (1/3)(20) = 6.67. Δ = 20/(120 − 90) = 2/3 share and B = −60, since 120 × 2/3 − 60 = 20 and 90 × 2/3 − 60 = 0. Value today: 100 × 2/3 − 60 = 6.67." },
          { q: "Same tree but r = 5% per step. Find q and the call price.", a: "q = (1.05 − 0.9)/0.3 = 0.5. V = 0.5 × 20/1.05 = 9.52." }
        ],
        exercises: [
          { q: "Two steps: S = 100, u = 1.1, d = 0.9, r = 2% per step. Price a European call with K = 100.", a: "q = (1.02 − 0.9)/0.2 = 0.6. Terminal prices 121, 99, 81 give payoffs 21, 0, 0. V = 0.36 × 21/1.02² = 7.27." },
          { q: "On the same tree price a European put with K = 100.", a: "Payoffs 0, 1, 19. Node values after one step: up node (0.6 × 0 + 0.4 × 1)/1.02 = 0.3922, down node (0.6 × 1 + 0.4 × 19)/1.02 = 8.0392. Price = (0.6 × 0.3922 + 0.4 × 8.0392)/1.02 = 3.38." },
          { q: "On the same tree price an American put with K = 100.", a: "At the down node continuing is worth 8.0392 and exercising gives 10, so the value is 10. The up node stays at 0.3922. Price = (0.6 × 0.3922 + 0.4 × 10)/1.02 = 4.15." },
          { q: "Use put-call parity with discrete discounting to get the put from the call in the two-step example.", a: "C − P = S − K/1.02² = 100 − 96.117 = 3.883. So P = 7.266 − 3.883 = 3.383, matching the tree." },
          { q: "In the two-step call example, what is Δ at the first step?", a: "The up node is worth 0.6 × 21/1.02 = 12.353 and the down node is worth 0. Δ = (12.353 − 0)/(110 − 90) = 0.618 share." },
          { q: "A CRR tree with S = K = 100, r = 5%, σ = 20% and T = 1 prices the call at 10.25 (n = 10), 10.41 (n = 50), 10.44 (n = 200) and 10.4486 (n = 1000). What does it converge to?", a: "The Black–Scholes price 10.4506 (Lesson 4). The error at n = 1000 is about 0.002, and it shrinks roughly in proportion to 1/n." }
        ]
      },
      {
        title: "Lesson 4. The Black–Scholes formula",
        time: "7 hours",
        teach: [
          "Black–Scholes is the limit of the binomial tree as the steps get smaller. It assumes the stock price follows geometric Brownian motion with a constant volatility σ, that you can trade continuously without cost and that the interest rate r is constant. Then the price of a European call is C = S·N(d1) − K·e^(−rT)·N(d2) and the price of a put is P = K·e^(−rT)·N(−d2) − S·N(−d1), where N is the standard normal cumulative distribution, d1 = [ln(S/K) + (r + σ²/2)T]/(σ√T) and d2 = d1 − σ√T. Put and call prices obey parity exactly. The stock's expected return does not appear, for the same reason that the up probability did not appear in the tree.",
          "Each term has a meaning. N(d2) is the risk-neutral probability that the call finishes in the money, that is, the probability under the model in which the stock grows at r. The call price is the value of the stock received on exercise, S·N(d1), minus the present value of the strike paid, K·e^(−rT)·N(d2). The risk-neutral mean of the stock at T is S·e^(rT), so with S = 100, r = 5% it is 105.13, while the median is S·exp((r − σ²/2)T) = 103.05 for σ = 20%, lower because of the skew in a lognormal distribution.",
          "Work an example. S = 100, K = 100, r = 5%, σ = 20% and T = 1 give d1 = [0 + (0.05 + 0.02)]/0.2 = 0.35 and d2 = 0.15. Then N(0.35) = 0.6368 and N(0.15) = 0.5596. The call is 100 × 0.6368 − 95.12 × 0.5596 = 10.45 and the put is 5.57. Parity holds: 10.45 − 5.57 = 4.88 = 100 − 95.12. The probability of finishing in the money under the risk-neutral measure is 56%, higher than 50% because the drift is positive.",
          "Two limits are worth knowing. When σ shrinks to zero the call tends to max(S − K·e^(−rT), 0), the lower bound from Lesson 2 (at σ = 1% the price is 4.8771 in the example above). For an at-the-money option with r = 0 the formula simplifies, because d1 = σ√T/2 and the normal density near zero is nearly flat, giving C ≈ 0.4·S·σ√T, a mental-math rule. With S = 100, σ = 20% and T = 1 this gives 8.0, against the exact 7.97. For S = 50, σ = 30% and T = 0.25 it gives 3.0 against the exact 2.99."
        ],
        worked: [
          { q: "Price the call and the put for S = 100, K = 100, r = 5%, σ = 20%, T = 1.", a: "d1 = 0.35 and d2 = 0.15. C = 100 × 0.63683 − 95.123 × 0.55962 = 10.4506. P = 95.123 × 0.44038 − 100 × 0.36317 = 5.5735. Check parity: 10.4506 − 5.5735 = 4.8771 = 100 − 95.123." },
          { q: "Estimate the at-the-money call price with the 0.4·S·σ·√T rule for S = 100, r = 0, σ = 20%, T = 1, and compare it with the exact value.", a: "0.4 × 100 × 0.2 × 1 = 8.0. The exact Black–Scholes value is 7.966, so the rule is within 0.5%." }
        ],
        exercises: [
          { q: "S = 100, K = 110, r = 3%, σ = 25%, T = 0.5. Find d1, d2, the call and the put.", a: "d1 = −0.3659 and d2 = −0.5427. The call is 3.899 and the put is 12.261." },
          { q: "For the problem above, what is the risk-neutral probability that the call finishes in the money? And for the call in the first worked example?", a: "N(d2) = N(−0.5427) = 0.2937 for the 110 call, and N(0.15) = 0.5596 for the first example." },
          { q: "Check put-call parity for the S = 100, K = 110 option above.", a: "C − P = 3.899 − 12.261 = −8.362 and S − Ke^(−rT) = 100 − 110e^(−0.015) = 100 − 108.362 = −8.362." },
          { q: "Estimate the at-the-money call for S = 50, r = 0, σ = 30%, T = 0.25 with the 0.4 rule, and compare with the exact 2.989.", a: "0.4 × 50 × 0.3 × 0.5 = 3.0, within 0.4% of the exact 2.989." },
          { q: "For S = 100 and r = 5%, what are the risk-neutral mean and median of S_T when σ = 20% and T = 1?", a: "Mean 100e^0.05 = 105.13. Median 100e^(0.05 − 0.02) = 100e^0.03 = 103.05." },
          { q: "Why does the formula not contain the stock's expected return?", a: "The option can be replicated by trading the stock and cash, so its price is fixed by what replication costs, not by anyone's forecast. The drift of the stock changes how likely each path is, but the replication cost depends only on the volatility and r." }
        ]
      },
      {
        title: "Lesson 5. The Greeks and hedging",
        time: "8 hours",
        teach: [
          "The Greeks are the sensitivities of an option's price V to its inputs. Delta is ∂V/∂S, gamma is ∂²V/∂S², vega is ∂V/∂σ, theta is ∂V/∂t (time passing) and rho is ∂V/∂r. In Black–Scholes, a call has Δ = N(d1), a put Δ = N(d1) − 1, and both have the same Γ = φ(d1)/(Sσ√T) and vega = S·φ(d1)·√T, where φ is the normal density. For S = K = 100, r = 5%, σ = 20% and T = 1: call delta 0.6368, put delta −0.3632, gamma 0.01876 and vega 37.52 per unit of volatility, which is 0.3752 for one volatility point. Call theta is −6.41 a year, or −0.0176 a calendar day, and call rho is 53.23.",
          "Delta is the hedge ratio: to remove exposure to small moves in S, hold −Δ shares per option you are long. A long ATM straddle has delta 0.6368 − 0.3632 = 0.2737 here, almost flat. Delta alone is only a first-order guide. For a move dS, the better estimate is dV ≈ Δ·dS + ½Γ·dS². For dS = +2 this gives 0.6368 × 2 + 0.5 × 0.01876 × 4 = 1.3112, against the exact price change of 1.3105. Gamma measures how fast the hedge goes out of date, and it is largest for short-dated at-the-money options.",
          "Gamma and theta trade off against each other. Black–Scholes satisfies Θ + ½σ²S²Γ + rSΔ = rV. For the call above, −6.414 + 3.752 + 3.184 = 0.522 = 0.05 × 10.4506. When r is small, a delta-hedged option's theta is almost exactly −½σ²S²Γ: you pay time decay each day in exchange for owning gamma. A hedged long-gamma position makes money when the stock moves more than the market implied, and loses when it moves less. The profit from a move dS between hedges is about ½Γ·dS²; for dS = 3 it is 0.0844, for dS = 1 it is 0.0094.",
          "Vega is the sensitivity to the market's view of volatility. It is largest at the money and grows with time to expiry. If implied volatility rises two points, this option gains 2 × 0.3752 = 0.75. An option's Greeks change as the market moves, so risk is monitored continuously. The 110 strike, six-month, 25% volatility option above has delta 0.3572, gamma 0.02111 and vega 26.38: less delta (it is out of the money) and less vega (less time) than the at-the-money one-year option. Rho is usually small for equity options and larger for long-dated ones."
        ],
        worked: [
          { q: "Compute delta, gamma, vega and theta for the call with S = K = 100, r = 5%, σ = 20%, T = 1.", a: "Δ = N(0.35) = 0.6368. Γ = φ(0.35)/(100 × 0.2 × 1) = 0.3752/20 = 0.01876. Vega = 100 × 0.3752 × 1 = 37.52 per unit, 0.3752 per volatility point. Θ = −Sφ(d1)σ/(2√T) − rKe^(−rT)N(d2) = −3.752 − 2.662 = −6.414 a year." },
          { q: "The stock rises by 2. Estimate the change in the call using delta and gamma, and compare with the exact change.", a: "Δ·dS + ½Γ·dS² = 0.6368 × 2 + 0.5 × 0.01876 × 4 = 1.3112. The exact price at 102 is 11.7611, a change of 1.3105." }
        ],
        exercises: [
          { q: "What is the delta of the ATM straddle (call plus put) with the numbers above?", a: "0.6368 + (−0.3632) = 0.2737." },
          { q: "You hold one delta-hedged long call with Γ = 0.01876. Estimate the gamma profit if the stock moves 3 points between hedges, and 1 point.", a: "½ × 0.01876 × 9 = 0.0844 and ½ × 0.01876 × 1 = 0.0094. The profit grows with the square of the move." },
          { q: "Implied volatility rises from 20% to 22%. Estimate the change in the call from vega.", a: "2 × 0.3752 = 0.75, on a price of 10.45." },
          { q: "Convert theta into a daily figure for the call, using 365 calendar days and 252 trading days.", a: "−6.414/365 = −0.0176 per calendar day and −6.414/252 = −0.0255 per trading day." },
          { q: "Why do a call and a put with the same strike and expiry have the same gamma and vega?", a: "Parity says C − P = S − Ke^(−rT), which is linear in S and does not depend on σ. Differentiating twice in S, or once in σ, gives zero for the right side, so Γ and vega match." },
          { q: "Verify the identity Θ + ½σ²S²Γ + rSΔ = rV for the call using the numbers in this lesson.", a: "−6.414 + 0.5 × 0.04 × 10,000 × 0.01876 + 0.05 × 100 × 0.6368 = −6.414 + 3.752 + 3.184 = 0.522, and rV = 0.05 × 10.4506 = 0.5225." }
        ]
      },
      {
        title: "Lesson 6. Volatility: implied, realised and the P&L of hedging",
        time: "8 hours",
        teach: [
          "Of the inputs to Black–Scholes, volatility is the only one you cannot observe. Implied volatility is the σ that makes the model price equal the market price. Because the price rises with σ (vega is positive), there is exactly one such σ, and it can be found by bisection or by Newton's method, σ_next = σ − (C(σ) − market)/vega. For the base call with a market price of 12.00, the implied volatility is 24.11%. Newton starting from 20% gives 0.24129 after one step and 0.2411169 after two; bisection on [1e-6, 5] needs 36 halvings to reach a width of 1e-10.",
          "Implied volatility is not the same for every strike. Put-call parity forces a call and a put with the same strike to have the same implied volatility, but across strikes it varies, a pattern called the smile or skew. For an equity index, low-strike puts usually cost more than the model with a constant σ says. In this lesson's six-month example, a 90-strike put at 2.00 implies 23.9% while a 110-strike call at 3.00 implies 20.4%. Implied volatility also varies with expiry, called the term structure. The Black–Scholes number is best seen as a quote convention: a price expressed in volatility terms, which makes options of different strikes comparable.",
          "Hedging turns an option into a bet on volatility. Suppose you buy an option at implied volatility σ_i and delta-hedge it until expiry. If the stock then actually moves with volatility σ_r, your expected profit is close to the option's price at σ_r minus the price you paid. For an at-the-money one-year option with r = 0 and S = K = 100, the price is 7.97 at 20%, 11.92 at 30% and 5.98 at 15%. Buy at 20%: realising 30% earns about 3.96 on average, and realising 15% loses about 1.99. Locally, the profit each period is ½Γ·S²·(σ_r² − σ_i²)·dt, the dollar gamma times the gap in variance, which is the same gamma-theta trade from Lesson 5.",
          "Hedging in practice is discrete, so there is also hedging error. The error does not depend on direction; it grows with the gamma and shrinks as you rebalance more often, with a standard deviation roughly proportional to 1/√n for n rebalances. With the 20% option and hedges 12, 52 and 252 times a year the standard deviation of the profit is about 1.93, 0.95 and 0.44, with a mean near zero when realised and implied volatility agree. Transaction costs push the other way: more hedges cost more. Choosing the frequency, and what to do with the volatility view itself (a skew trade, a variance trade, a spread between expiries), is the day-to-day work of an options desk."
        ],
        worked: [
          { q: "The base call (S = K = 100, r = 5%, T = 1) trades at 12.00. Find the implied volatility with one Newton step from 20%.", a: "At 20% the model price is 10.4506 and vega is 37.524. σ_next = 0.2 + (12 − 10.4506)/37.524 = 0.20 + 0.04129 = 0.24129. The exact implied volatility is 24.112%." },
          { q: "You buy the S = K = 100, T = 1, r = 0 option at 20% implied volatility and delta-hedge to expiry. Realised volatility is 30%. What is your expected profit?", a: "The price at 30% is 11.92 and at 20% is 7.97, so about 11.92 − 7.97 = 3.96. A simulation of 40,000 paths hedged daily gives 3.96." }
        ],
        exercises: [
          { q: "A six-month 90-strike put (S = 100, r = 5%) trades at 2.00. A six-month 110-strike call trades at 3.00. Find both implied volatilities. What do they say about skew?", a: "The put implies 23.9% and the call implies 20.4%. The lower strike has the higher implied volatility, the usual equity skew." },
          { q: "You buy the same option at 20% implied volatility, but realised volatility is only 15%. What is the expected profit from delta hedging?", a: "The price at 15% is 5.98 against 7.97 paid, so about −1.99. A simulation gives −1.99." },
          { q: "With realised volatility equal to implied at 20%, hedging a one-year ATM option 12, 52 and 252 times gives a profit standard deviation of 1.93, 0.95 and 0.44. How does the error scale, and what would you expect with 1,008 hedges?", a: "It scales as 1/√n: 1.93/√(52/12) = 0.93 and 0.95/√(252/52) = 0.43. With 1,008 hedges (4 times 252) the error should be about 0.22." },
          { q: "Use vega to estimate the change in the base call when implied volatility rises from 20% to 24%, and compare with the exact change.", a: "4 × 0.3752 = 1.50. The exact change is 11.9578 − 10.4506 = 1.507." },
          { q: "Why does the implied volatility exist and is it unique for a European call?", a: "The call price increases strictly with σ (vega is positive) from the lower bound S − Ke^(−rT) at σ = 0 up towards S as σ grows. So any market price between those bounds matches exactly one σ." },
          { q: "A trader buys an option at 20% implied and later sees realised volatility of 25%, with a dollar gamma ½ΓS² of 93.8. Estimate the profit per trading day and per year from the local formula.", a: "93.8 × (0.0625 − 0.04)/252 = 0.0084 a day, and 93.8 × 0.0225 = 2.11 a year. This is a local guide: the gamma changes as the stock moves and time passes." }
        ]
      },
      {
        title: "Lesson 7. Volatility surfaces, calibration and static-arbitrage controls",
        time: "8 hours",
        openingProblem: {
          q: "At the same forward log-moneyness k, 3-month implied volatility is 32% and 1-year implied volatility is 20%. Is this automatically calendar arbitrage? What must be compared, and what separate condition rules out butterfly arbitrage?",
          solution: "No. Compare total variance at the same k: 0.25 x 0.32 squared = 0.0256 for 3 months, versus 1 x 0.20 squared = 0.04 for one year. Total variance rises, so this pair passes the calendar monotonicity check. Separately, call prices must be convex in strike, equivalently the implied risk-neutral density must be non-negative."
        },
        teach: [
          "A volatility surface is the market-implied volatility indexed by option expiry and strike. A desk fits it because option prices across strikes and maturities feed valuation, hedging, risk and relative-value decisions. A smooth-looking plot is not enough: fitted prices must remain consistent with static no-arbitrage restrictions and observed bid and ask quotes.",
          "Use forward and log-forward-moneyness coordinates. For expiry T, let F(T) be the forward and define k = ln(K/F(T)). Let sigma_imp(k,T) be Black-Scholes implied volatility and define total implied variance w(k,T) = T sigma_imp(k,T)^2. The forward removes deterministic carry from the strike coordinate; total variance removes the trivial square-root-of-time scaling. Do not confuse volatility with total variance: a longer-dated option can have lower annualised volatility and still have greater total variance.",
          "For European options under deterministic rates and proportional dividends, a standard calendar-arbitrage check is that w(k,T) is non-decreasing in T at fixed forward log-moneyness k. Compare the same k, not blindly the same strike, because the forward changes with expiry. In the opening example, short total variance is 0.25 x 0.32 squared = 0.0256; long total variance is 1 x 0.20 squared = 0.04. Annualised volatility falls, but total variance rises. Discrete cash dividends and American exercise require price-based checks rather than applying this simplified rule mechanically.",
          "A separate restriction applies within each expiry. European call prices must be decreasing and convex in strike: for equally spaced strikes, successive call-price slopes must be non-decreasing. Convexity makes the implied risk-neutral density non-negative. In a smooth implied-variance representation, write w' = partial w / partial k and w'' = partial-squared w / partial k-squared. The Durrleman density factor is g(k) = (1 - k w'/(2w))^2 - (w'^2/4)(1/w + 1/4) + w''/2. Under the regularity and tail conditions of the representation, g(k) must be non-negative.",
          "Raw SVI is a common five-parameter fit for one expiry: w(k) = a + b[rho(k-m) + sqrt((k-m)^2 + s^2)]. Here a shifts the level, b controls wing slope, rho controls asymmetry, m shifts the smile and s controls its centre's smoothness. Basic admissibility requires b >= 0, |rho| < 1, s > 0 and a + b s sqrt(1-rho^2) >= 0. The right and left asymptotic slopes are b(1+rho) and b(1-rho); Lee's moment bound requires b(1+|rho|) <= 2. These checks are not a complete butterfly-arbitrage proof: calculate g(k) over a wide, fine grid and inspect the tails too.",
          "Calibration begins with data quality, not an optimiser. Remove stale, crossed and unusable quotes; record timestamps and sizes; infer a consistent discount factor and forward from put-call parity where appropriate; use liquid out-of-the-money options; and account for early exercise before treating American prices as European. Fit with weights reflecting quote uncertainty, such as inverse bid-ask width in volatility or vega-scaled price error. Inspect residuals against bid and ask, parameter stability and changes from the previous surface.",
          "Make the calibration objective explicit. For quote j, let C_j(θ) be the model price under surface parameters θ, m_j the mid-price and s_j a price-uncertainty scale derived from the bid–ask spread and quote quality. A weighted least-squares objective is L(θ)=Σ_j[(C_j(θ)−m_j)/s_j]^2; a robust loss such as Huber can reduce the influence of isolated bad observations. A bid–ask dead-zone objective instead penalises only the distance of C_j(θ) outside [bid_j, ask_j]. In volatility space, use (σ_model−σ_mid)/u_σ with u_σ estimated consistently; do not mix price-vega units with volatility-point units. Report the objective, scaling, quote filters and residuals in both price and volatility units so the optimiser cannot conceal a poor fit behind arbitrary weights.",
          "Raw-SVI parameters can be weakly identified when strikes cover only the centre of the smile: level and curvature can trade off, while m and rho can compensate for one another over a narrow range. Sparse wings make asymptotic slopes especially uncertain. A low objective therefore does not imply unique or stable parameters. Use sensible parameter scaling and admissible bounds, multiple initialisations, inspect the Jacobian or parameter sensitivity, compare nearby fits and warm-start only as an initial guess—not as a constraint that forces yesterday’s shape. If several parameter sets fit within bid–ask, report that uncertainty rather than claiming a uniquely calibrated surface.",
          "Across expiries, calibration is a coupled surface problem even if each slice is first fitted separately. A practical workflow may fit slices, then impose calendar and butterfly constraints jointly or perform a constrained refit. Soft penalty terms can help an optimiser search, but a finite penalty does not guarantee no arbitrage: the final surface must pass explicit checks on the full relevant domain and tails. Keep quote-fit error, static-arbitrage violations and parameter regularisation as separately reported quantities.",
          "Interpolation should preserve the coordinates and restrictions used by the checks. Interpolate total variance w(k,T), not annualised volatility, across maturity at fixed forward log-moneyness; use a monotone-in-maturity method so the calendar condition is not undone between quoted expiries. Across strike, prefer an arbitrage-aware parameterisation or constrained interpolation of call prices; an unconstrained cubic spline can overshoot and create negative density between valid nodes. Recompute monotonicity, convexity and density diagnostics after interpolation, not only at market quote locations.",
          "Extrapolation is model risk, not a neutral extension of the last quote. In the wings, use an explicitly stated asymptotic form whose total-variance slopes respect Lee’s moment bound, and verify call-price bounds, monotonicity and butterfly conditions over the extrapolated region. In maturity, preserve non-decreasing total variance at common forward log-moneyness and state the model assumption beyond the longest liquid expiry. Do not silently clamp implied volatility or extend a spline indefinitely; flag unsupported regions, widen uncertainty and record the boundary rule used.",
          "A fitted surface is also an input to local-volatility extraction. In total-variance coordinates, the Dupire relation has the form sigma_loc^2 = partial_T w / g(k), with derivatives evaluated at the same surface point under the model's carry assumptions. A negative calendar derivative or negative density factor can produce invalid negative local variance. Do not finite-difference raw, noisy option quotes and treat the result as a reliable local-volatility surface.",
          "Local volatility can reproduce current European marginal prices by construction, but that does not mean it reproduces market future-smile dynamics. It is a Markovian projection: it matches one-time distributions, not the full transition law. A local-vol model can therefore misprice forward-start options and cliquets whose value depends on the future smile. Stochastic-volatility or local-stochastic-volatility models may be needed when forward-smile behaviour matters.",
          "Smile dynamics also affect hedging. If implied volatility at a fixed strike changes with spot, effective delta contains a vega adjustment: Delta_effective = Delta_BlackScholes + Vega x partial_sigma_imp/partial_S. Sticky strike, sticky delta and local-volatility dynamics imply different spot/vol responses and therefore different hedge ratios. Treat these as competing assumptions, not universal laws; estimate the response for the instrument and market being traded."
        ],
        workflow: [
          "Clean and timestamp quotes; reject crossed, stale or unusable observations.",
          "Infer discount factors and forwards consistently; map strikes to forward log-moneyness.",
          "Convert quotes to implied volatilities and total variances with robust inversion.",
          "Fit each expiry with an explicitly constrained parameterisation and bid-ask-aware weights.",
          "Check call-price monotonicity/convexity, Durrleman density factors and calendar total-variance monotonicity.",
          "Interpolate and extrapolate only under documented no-arbitrage controls; publish residuals, parameter moves and rejected-quote diagnostics."
        ],
        surfaceFigure: "Illustrative one-year raw-SVI slice\nforward log-moneyness k | total variance w | implied volatility\n-0.20                    | 0.0562843          | 23.72%\n 0.00                    | 0.0400000          | 20.00%\n+0.20                    | 0.0402843          | 20.07%\n\nThe left wing is richer than the right: a downside skew.",
        failureCase: {
          title: "Failure case: a smooth fit that contains an arbitrage",
          text: "A raw SVI optimiser can return positive total variance and wing slopes below Lee's bound while still producing g(k) < 0 over an interior region. The fit may look smooth and have low RMSE, but its implied density is negative there. Parameter bounds are necessary safeguards, not a substitute for the butterfly check. Reject or refit the slice under an explicit density constraint; do not hide the negative region with a coarse plot."
        },
        worked: [
          { id: "options-surface-worked-total-variance", level: "warm-up", q: "Warm-up — At one expiry, implied volatility is 24% and time to expiry is 0.5 years. Find total implied variance.", a: "w = T sigma^2 = 0.5 x 0.24^2 = 0.0288. This is total variance over the option's life, not annualised volatility.", hints: ["Convert the time to years.", "Square the volatility.", "Multiply by T."], commonWrong: "Using sigma times T instead of sigma squared times T." },
          { id: "options-surface-worked-svi", level: "interview", q: "Interview — A raw SVI slice has a=0.02, b=0.10, rho=-0.40, m=0 and s=0.20. Calculate w at k=-0.20, 0 and +0.20, then interpret the asymmetry.", a: "At -0.20, w=0.0562843; at 0, w=0.0400000; at +0.20, w=0.0402843. At one year the implied vols are about 23.72%, 20.00% and 20.07%. The left wing is richer, indicating downside skew.", hints: ["Substitute each k into the SVI formula.", "At k=0, w(0)=a+b s.", "Convert total variance to volatility by taking the square root when T=1."], commonWrong: "Confusing total variance with volatility or treating a negative rho as a symmetric smile." },
          { id: "options-surface-worked-arbitrage", level: "hard", q: "Hard — A surface fit has low price RMSE and passes basic SVI non-negativity and Lee wing-slope checks, but g(k) is negative near k=0.12. What should the desk do, and why is a finer plot not a fix?", a: "A tempting first response is to accept the low-RMSE fit or merely increase plot resolution. Both fail: fit quality is not no-arbitrage validity, and a finer grid only exposes the negative-density region more clearly. Reject or recalibrate under an explicit butterfly constraint, then recheck the full strike range and tails.", hints: ["Separate quote fit from static-arbitrage validity.", "A negative density factor violates the butterfly condition.", "The optimiser must be constrained or the slice rejected; plotting cannot repair it."], commonWrong: "Keeping the slice because its RMSE and asymptotic wing slopes look acceptable." }
        ],
        exercises: [
          { id: "options-surface-total-variance", level: "warm-up", q: "A 9-month option has 18% implied volatility. Compute total implied variance.", a: "T=0.75, so w=0.75 x 0.18^2 = 0.0243.", hints: ["Convert months to years.", "Square volatility before multiplying by time.", "Use w=T sigma^2."], commonWrong: "Multiplying volatility by time or forgetting to square it." },
          { id: "options-surface-forward-moneyness", level: "warm-up", q: "The forward is 104 and the strike is 100. Compute k=ln(K/F), and state whether the strike is below or above the forward.", a: "k=ln(100/104), approximately -0.03922. The strike is below the forward, so k is negative.", hints: ["Use K divided by F.", "A strike below the forward has negative log-forward-moneyness.", "Evaluate ln(100/104)."], commonWrong: "Using spot instead of the expiry-matched forward or reversing the ratio." },
          { id: "options-surface-svi-evaluate", level: "warm-up", q: "For raw SVI with a=0.02, b=0.10, rho=0, m=0 and s=0.20, compute w(0).", a: "w(0)=0.02+0.10 x 0.20=0.04. At one year this corresponds to 20% implied volatility.", hints: ["At k=0 the rho term vanishes.", "The square-root term is sqrt(m^2+s^2).", "Here m=0, so the square-root term is 0.20."], commonWrong: "Calling 0.04 a 4% volatility; it is total variance." },
          { id: "options-surface-svi-admissibility", level: "interview", q: "Check the basic raw-SVI conditions for a=0.02, b=0.10, rho=-0.40, m=0, s=0.20. Is total variance non-negative for every k?", a: "b>=0, |rho|<1 and s>0. The minimum is a+b s sqrt(1-rho^2)=0.02+0.02 sqrt(0.84), approximately 0.03833. The slice passes these basic checks but still needs a separate butterfly test.", hints: ["Check b, |rho| and s.", "The minimum is a+b s sqrt(1-rho^2).", "Substitute the given values."], commonWrong: "Treating basic SVI admissibility as proof of butterfly-arbitrage freedom." },
          { id: "options-surface-lee-slopes", level: "interview", q: "For b=0.10 and rho=-0.40, find the left and right asymptotic total-variance wing slopes and check Lee's upper bound.", a: "The left slope is b(1-rho)=0.14; the right is b(1+rho)=0.06. Both are below 2, so the asymptotic upper-bound check passes.", hints: ["The slopes are b(1-rho) and b(1+rho).", "Keep the sign of rho.", "Substitute b=0.10 and rho=-0.40."], commonWrong: "Using b(1+rho) for both wings." },
          { id: "options-surface-calendar-test", level: "interview", q: "A 3-month expiry has forward F1=102 and a quoted 32% implied volatility at K1=100. A 1-year expiry has forward F2=108 and a quoted 20% implied volatility at K2=100(108/102). These strikes have the same forward log-moneyness. Compute both total variances and assess the calendar condition. Explain why comparing K=100 at both expiries would not be the same test.", a: "The second strike is K2≈105.8824, so K1/F1=K2/F2=100/102 and both quotes share k=ln(100/102). The 3-month total variance is 0.25(0.32)^2=0.0256; the 1-year total variance is 1(0.20)^2=0.0400. The total variance rises, so this pair passes the stated fixed-k calendar check even though annualised volatility falls. Comparing K=100 at both expiries would compare different forward log-moneyness because the forwards differ; it would not test the same surface coordinate.", hints: ["Map each quote to k=ln(K/F), not raw strike.", "Compute w=T sigma^2 at the common k.", "Explain why fixed strike and fixed forward-moneyness are different when forwards differ."], commonWrong: "Comparing annualised volatilities or equal strikes across expiries without matching forward log-moneyness." },
          { id: "options-surface-butterfly-convexity", level: "interview", q: "European call quotes at strikes K=(90,100,120) are C=(14,12,2). The strikes are not equally spaced. Compute the two adjacent secant slopes and determine whether the quotes satisfy discrete strike convexity. Why is checking only that call prices decrease insufficient?", a: "The first slope is (12-14)/(100-90)=-0.20; the second is (2-12)/(120-100)=-0.50. For convexity, secant slopes must be non-decreasing with strike, but -0.50 < -0.20, so the quotes violate discrete convexity. Call prices do decrease, which is necessary, but a decreasing sequence can still bend the wrong way and imply a negative butterfly value / negative density over the relevant region.", hints: ["Divide each price change by its own strike interval.", "Convexity requires the later secant slope to be at least the earlier slope.", "Distinguish monotonicity from convexity."], commonWrong: "Using an equal-spacing second difference when the strike intervals differ, or treating decreasing call prices as proof of convexity." },
          { id: "options-surface-quote-weights", level: "interview", q: "Three option quotes have (vega, price half-spread) equal to A=(20,0.40), B=(40,0.80) and C=(10,0.30), where vega is measured per 1.00 change in volatility. Using half-spread/vega as a first-order volatility-uncertainty proxy, compute each proxy and the relative inverse-variance calibration weights. What does this calculation omit?", a: "The volatility-uncertainty proxies are A: 0.40/20=0.020, B: 0.80/40=0.020 and C: 0.30/10=0.030. Inverse-variance weights are proportional to 1/proxy^2, giving A:B:C=2500:2500:1111.11, or approximately 1:1:0.444. A and B therefore receive equal weight despite different price spreads and vegas; C receives less. This is only a local approximation: it omits quote size/depth, stale or crossed markets, non-Gaussian quote errors, parameter sensitivity and correlation across quotes.", hints: ["Convert each price half-spread into volatility units by dividing by vega.", "Use inverse squared uncertainty, not inverse uncertainty, for variance-based weights.", "Normalise the three weights by the A weight and state omitted market-data structure."], commonWrong: "Weighting directly by price spread or vega alone instead of estimating volatility-space uncertainty." },
          { id: "options-surface-smile-delta", level: "interview", q: "An option has Black–Scholes delta 0.52 and vega 18 currency units per 1.00 volatility. Under a local sticky-strike estimate, partial sigma_imp/partial S=-0.0015 per currency unit; under an alternative smile-dynamics estimate it is -0.0005. Compute both effective deltas using the chain rule and explain why the hedge is model-dependent.", a: "The sticky-strike estimate gives 0.52+18(-0.0015)=0.493. The alternative gives 0.52+18(-0.0005)=0.511. The direct Black–Scholes delta is identical, but the volatility-mediated term differs because the assumed spot response of the smile differs. These are local sensitivities; the slope must be estimated for the instrument, expiry and market regime rather than treated as universal.", hints: ["Use Delta_eff=Delta_BS+Vega times the spot derivative of implied volatility.", "Keep vega's per-1.00-volatility units consistent with the derivative.", "Compare the two volatility-response assumptions, not just the resulting hedge numbers."], commonWrong: "Multiplying vega by a volatility-point change rather than the stated derivative per currency unit, or treating one smile-dynamics rule as universal." },
          { id: "options-surface-durrleman", level: "hard", q: "At k=-0.20 a fitted total-variance slice has w=0.04 and w'=-0.10. Two candidate fits have the same level and slope but different curvature: candidate A has w''=0.20 and candidate B has w''=-1.20. Using g(k)=(1-k w'/(2w))^2-(w'^2/4)(1/w+1/4)+w''/2, compute g for both candidates and decide which passes the local butterfly-density sign check. Explain why equal fit level and slope do not make the candidates equivalent.", a: "The shared first term is (1-(-0.20)(-0.10)/(2(0.04)))^2=(1-0.25)^2=0.5625. The shared subtracted term is (0.10^2/4)(1/0.04+1/4)=0.0025(25.25)=0.063125. Thus g=0.5625-0.063125+w''/2=0.499375+w''/2. Candidate A gives g=0.599375 and passes this local sign check; candidate B gives g=-0.100625 and fails it. Curvature enters directly, so matching the level and first derivative does not determine the implied density or butterfly validity. A production check must still inspect the full strike range and tails.", hints: ["Compute the common level/slope contribution before adding half the curvature.", "Evaluate the expression for each w'' separately.", "Interpret g<0 as a local failure of the non-negative-density condition, not as a mere plotting defect."], commonWrong: "Checking only SVI parameter admissibility or matching w and w' while ignoring the second derivative." },
          { id: "options-surface-local-vol", level: "hard", q: "At a surface point, suppose the total-variance Dupire numerator is partial_T w=0.025 per year and the butterfly-density factor is g(k)=0.50. Compute local volatility. Then quantify the range if finite-difference noise puts partial_T w between 0.015 and 0.035 while g is unchanged. What does this say about extracting local volatility from a noisy surface?", a: "The central estimate is sigma_loc^2=0.025/0.50=0.05, so sigma_loc=sqrt(0.05)=0.2236, or 22.36%. At the lower numerator, sigma_loc=sqrt(0.015/0.50)=17.32%; at the upper numerator, sigma_loc=sqrt(0.035/0.50)=26.46%. A modest derivative range creates a wide local-volatility range. Differentiation amplifies quote and interpolation noise, so the surface must be smoothed and constrained in a controlled way, with derivative stability and arbitrage checks reported; clipping unstable outputs does not repair the source.", hints: ["Divide the maturity derivative by g(k) to obtain local variance.", "Take the square root only after calculating local variance.", "Evaluate both endpoints and interpret derivative sensitivity."], commonWrong: "Reporting local variance as volatility, or assuming a point estimate is stable without checking derivative sensitivity." },
          { id: "options-surface-production-gate", level: "hard", q: "Candidate A has the lowest RMSE but prices outside bid-ask and fails butterfly checks. Candidate B has slightly higher RMSE, residuals inside bid-ask, stable parameters and passes calendar and butterfly checks. Which should the desk prefer, and what evidence should it retain?", a: "Prefer B. Lower RMSE does not compensate for prices outside executable quotes or static-arbitrage violations. Retain quote cleaning, forwards/discount inputs, bid-ask residuals, parameter moves, calendar/butterfly diagnostics, rejected quotes and calibration version.", hints: ["RMSE is only one fit statistic.", "Production fit must respect executable quotes and no-arbitrage.", "Choose the candidate passing both arbitrage and quote-quality gates."], commonWrong: "Selecting the lowest-RMSE fit while ignoring arbitrage and market quote quality." }
        ]
      },
      {
        "title": "Lesson 8. Changing measure: real-world odds, pricing odds and Girsanov",
        "time": "8 hours",
        "openingProblem": {
          "q": "A stock is at 100 and will be 120 or 90 next period. You believe up has probability 60%. The interest rate is zero. Is a 100-strike call worth 0.6 x 20 = 12?",
          "solution": "No. Holding 2/3 of a share and borrowing 60 pays 20 up and 0 down, exactly what the call pays. That portfolio costs 2/3 x 100 - 60 = 6.67, so the call must cost 6.67. The same number is the expected payoff under up probability q = (100 - 90)/(120 - 90) = 1/3. Your 60% is a belief about what will happen; q is the weighting that reproduces the cost of copying the payoff."
        },
        "teach": [
          "Two sets of probabilities live side by side. The real-world measure P describes how often you think outcomes happen and is what you use for forecasting and risk. The pricing (risk-neutral) measure Q is the weighting under which every traded asset, divided by the money-market account, has no expected drift. You price with Q. You never need to believe that investors are indifferent to risk.",
          "The two measures must agree on what is possible: an outcome has zero probability under P exactly when it has zero probability under Q. Such measures are called equivalent. They may disagree freely on how likely each possible outcome is.",
          "The conversion rate from one to the other is the likelihood ratio L = dQ/dP, also called the Radon-Nikodym derivative. With finitely many outcomes it is just Q-probability divided by P-probability. Then E_Q[X] = E_P[L X] for any payoff X, and E_P[L] = 1. In the opening example L is (1/3)/0.6 = 5/9 in the up state and (2/3)/0.4 = 5/3 in the down state. Pricing under P is correct if you carry this weight: 0.6 x 5/9 x 20 = 6.67.",
          "Read L as the price of a state per unit of real-world probability. It is above 1 in bad states, where a payment is worth more, and below 1 in good states. Multiplying L by the discount factor gives the stochastic discount factor.",
          "In the Black-Scholes model the real-world dynamics are dS = mu S dt + sigma S dW. Set theta = (mu - r)/sigma, the market price of risk: the excess drift earned per unit of volatility. Girsanov's theorem says that if Q is defined by L_T = exp(-theta W_T - theta^2 T/2), then W_Q(t) = W(t) + theta t is a Brownian motion under Q. Substituting dW = dW_Q - theta dt gives dS = r S dt + sigma S dW_Q. The drift becomes r and the volatility does not change.",
          "The term -theta^2 T/2 is there so that E_P[L_T] = 1: the average of exp(-theta W_T) alone is exp(theta^2 T/2). When theta is a process instead of a constant, L must still be a true martingale. Novikov's condition, E_P[exp(half the integral of theta^2 over [0,T])] finite, is sufficient for this. A constant theta always satisfies it on a finite horizon.",
          "Only the drift can be changed this way. Quadratic variation is a property of the path, so two equivalent measures cannot disagree about sigma in this model. That is why volatility matters to an option price and the expected return does not: if you can watch the path closely, sigma is pinned down, while mu is absorbed into L.",
          "The measure depends on the unit you count in. Using the money-market account as the unit (numeraire) gives Q. Using the stock as the unit gives another measure Q_S with dQ_S/dQ = exp(-rT) S_T / S_0, under which W_Q gains drift sigma. This explains the two terms of Black-Scholes: N(d2) is the Q-probability of finishing in the money, N(d1) is the same event's probability under Q_S.",
          "Change of measure is also a computing tool. To estimate the price of a deep out-of-the-money option, sample from a shifted distribution where the payoff happens often, then multiply each sample by the likelihood ratio. Always inspect the weights: a shift that is too large leaves a few samples carrying nearly all the weight. For the general measure theory and stochastic calculus, use the Mathematics section; this lesson covers only what pricing needs."
        ],
        "workflow": [
          "Say which question you are answering: a forecast or risk number (P), or a price of a replicable payoff (Q).",
          "Name the numeraire and write every traded asset in units of it.",
          "Find the drift change that removes the drift of those ratios; in Black-Scholes it is theta = (mu - r)/sigma.",
          "Price as a discounted Q expectation. Do not mix the real-world drift into it.",
          "Check the result: discounted stock is a martingale, the weights average to 1, and put-call parity holds."
        ],
        "failureCase": {
          "title": "Failure case: using the desk's return forecast as the pricing drift",
          "text": "A model values a one-year at-the-money call by simulating the stock with a 12% forecast drift and discounting at 5%. With S = K = 100 and volatility 20% it reports about 15.53 instead of 10.45. Selling at 10.45 while believing 15.53 is not a mistake by the market: anyone quoting 15.53 can be sold the call and hedged with the replicating portfolio. The forecast belongs in the decision to hold an unhedged position, not in the price."
        },
        "worked": [
          {
            "id": "options-measure-worked-ratio",
            "level": "warm-up",
            "q": "Warm-up: in the opening example, find L in each state, check that it averages to 1 under P, and price a claim paying 30 in the down state only.",
            "a": "L_up = (1/3)/0.6 = 5/9 and L_down = (2/3)/0.4 = 5/3. E_P[L] = 0.6 x 5/9 + 0.4 x 5/3 = 1/3 + 2/3 = 1. The price is 0.4 x 5/3 x 30 = 20, equal to q_down x 30.",
            "hints": [
              "L is Q-probability over P-probability.",
              "Average L using the P-probabilities.",
              "Price is E_P[L X]."
            ],
            "commonWrong": "Averaging L with the Q-probabilities."
          },
          {
            "id": "options-measure-worked-probabilities",
            "level": "interview",
            "q": "Interview: S = K = 100, mu = 12%, r = 5%, sigma = 20%, T = 1. Give the market price of risk and the probability of finishing above the strike under P, under Q and under the stock measure.",
            "a": "theta = 0.07/0.20 = 0.35. ln S_T is normal with variance 0.04 and mean ln 100 + drift - 0.02. P: N((0.12 - 0.02)/0.2) = N(0.50) = 0.6915. Q: N((0.05 - 0.02)/0.2) = N(0.15) = 0.5596. Stock measure: N((0.05 + 0.02)/0.2) = N(0.35) = 0.6368, which is the call delta.",
            "hints": [
              "Only the drift differs between the three.",
              "Under Q_S the drift of ln S is r + sigma^2/2.",
              "Standardise ln(S_T/K)."
            ],
            "commonWrong": "Using N(d1) as the real-world or risk-neutral exercise probability."
          },
          {
            "id": "options-measure-worked-girsanov",
            "level": "hard",
            "q": "Hard: show that the discounted stock is a Q-martingale after the Girsanov change, and state where the volatility went.",
            "a": "Let X = exp(-rt) S. Under P, dX = (mu - r) X dt + sigma X dW. With dW = dW_Q - theta dt and theta = (mu - r)/sigma, the drift is (mu - r) X - sigma theta X = 0, so dX = sigma X dW_Q. With constant sigma this stochastic exponential is a true martingale. The diffusion coefficient sigma X is the same under both measures.",
            "hints": [
              "Apply the product rule to exp(-rt) S.",
              "Replace dW using the new Brownian motion.",
              "Zero drift gives a local martingale; say why it is a true one."
            ],
            "commonWrong": "Changing sigma along with the drift."
          }
        ],
        "exercises": [
          {
            "id": "options-measure-expectation",
            "level": "warm-up",
            "q": "A state has P-probability 0.25 and Q-probability 0.40. What is L there, and what is the zero-rate price of 1 paid in that state?",
            "a": "L = 0.40/0.25 = 1.6. The price is 0.25 x 1.6 = 0.40.",
            "hints": [
              "Divide Q by P.",
              "Price with E_P[L X].",
              "X is 1 in that state and 0 elsewhere."
            ],
            "commonWrong": "Quoting 0.25 as the price."
          },
          {
            "id": "options-measure-theta",
            "level": "warm-up",
            "q": "mu = 11%, r = 3%, sigma = 32%. Find the market price of risk.",
            "a": "theta = (0.11 - 0.03)/0.32 = 0.25.",
            "hints": [
              "Take the excess drift.",
              "Divide by volatility.",
              "Do not divide by variance."
            ],
            "commonWrong": "Dividing by sigma squared."
          },
          {
            "id": "options-measure-equivalence",
            "level": "warm-up",
            "q": "P gives an outcome zero probability and Q gives it 1%. Can Q be a pricing measure equivalent to P?",
            "a": "No. Equivalent measures share the same impossible events. A positive price for a claim that pays only in an impossible state would let you sell it for money and never pay.",
            "hints": [
              "Recall the definition of equivalent.",
              "Think of a claim paying only there.",
              "Ask who could be exploited."
            ],
            "commonWrong": "Treating equivalent as approximately equal."
          },
          {
            "id": "options-measure-discrete-q",
            "level": "interview",
            "q": "A stock at 50 moves to 60 or 45 and the period rate is 2%. Real-world up probability is 0.7. Find q, L in both states and the price of a 50-strike put.",
            "a": "q = (50 x 1.02 - 45)/(60 - 45) = 0.4. L_up = 0.4/0.7 = 4/7 and L_down = 0.6/0.3 = 2. The put pays 5 down, so the price is 0.6 x 5/1.02 = 2.94.",
            "hints": [
              "q makes the expected stock equal to 50 x 1.02.",
              "L is q over p, state by state.",
              "Discount the Q expectation."
            ],
            "commonWrong": "Using 0.7 in the price."
          },
          {
            "id": "options-measure-weight-mean",
            "level": "interview",
            "q": "Why does E_P[exp(-theta W_T - theta^2 T/2)] equal 1 for constant theta?",
            "a": "W_T is normal with variance T, so E[exp(-theta W_T)] = exp(theta^2 T/2). The second term cancels it exactly.",
            "hints": [
              "Use the normal moment generating function.",
              "The variance of W_T is T.",
              "Multiply by the constant factor."
            ],
            "commonWrong": "Assuming the expectation of an exponential is the exponential of the expectation."
          },
          {
            "id": "options-measure-drift-irrelevant",
            "level": "interview",
            "q": "Two analysts agree on sigma but one expects 20% return and the other 0%. Why do they agree on the Black-Scholes price?",
            "a": "The call can be replicated by trading stock and cash, and the replication cost depends on r and sigma, not on mu. Their different views enter L, which converts each of their P measures to the same Q.",
            "hints": [
              "Ask what the hedger needs to know.",
              "The hedge ratio does not use mu.",
              "Different P, same Q."
            ],
            "commonWrong": "Saying both must believe the stock grows at r."
          },
          {
            "id": "options-measure-numeraire",
            "level": "interview",
            "q": "Using the stock as numeraire, price a claim that pays S_T when S_T > K and nothing otherwise, with S = K = 100, r = 5%, sigma = 20%, T = 1.",
            "a": "Its value is S_0 x Q_S(S_T > K) = 100 x N(0.35) = 63.68. It is the first term of the Black-Scholes call.",
            "hints": [
              "Divide the payoff by the numeraire.",
              "The ratio is an indicator.",
              "Multiply the Q_S probability by S_0."
            ],
            "commonWrong": "Discounting the answer again."
          },
          {
            "id": "options-measure-digital",
            "level": "interview",
            "q": "With the same numbers, price a claim paying 1 when S_T > K, and combine it with the previous claim to recover the call.",
            "a": "The digital is exp(-0.05) x N(0.15) = 0.5323. Call = 63.68 - 100 x 0.5323 = 10.45.",
            "hints": [
              "Use Q and discount.",
              "Call payoff is S_T 1 - K 1.",
              "Use the same event for both."
            ],
            "commonWrong": "Using the P-probability 0.6915."
          },
          {
            "id": "options-measure-importance",
            "level": "interview",
            "q": "You sample Z from N(m,1) instead of N(0,1) to estimate E[f(Z)]. What weight multiplies each f(Z)?",
            "a": "The density ratio phi(z)/phi(z - m) = exp(-m z + m^2/2).",
            "hints": [
              "Divide the target density by the sampling density.",
              "Expand both exponents.",
              "Check that m = 0 gives weight 1."
            ],
            "commonWrong": "Inverting the ratio."
          },
          {
            "id": "options-measure-vol-change",
            "level": "hard",
            "q": "Why can no equivalent change of measure turn a Brownian model with 20% volatility into one with 30% volatility on [0,T]?",
            "a": "Realised quadratic variation of log price over [0,T] equals sigma^2 T with probability 1. It is 0.04 T under one model and 0.09 T under the other, so an event certain under one is impossible under the other. The measures are not equivalent.",
            "hints": [
              "Look at quadratic variation.",
              "It is known from a single path.",
              "Find an event with probability 1 in one and 0 in the other."
            ],
            "commonWrong": "Claiming Girsanov can change any parameter."
          },
          {
            "id": "options-measure-incomplete",
            "level": "hard",
            "q": "A three-outcome stock at 100 moves to 130, 100 or 80 with a zero rate. Is Q unique? What happens to the price of a 100-strike call?",
            "a": "Q must satisfy q1 + q2 + q3 = 1 and 130 q1 + 100 q2 + 80 q3 = 100, so q3 = 1.5 q1 and q2 = 1 - 2.5 q1 with 0 < q1 < 0.4. Q is not unique. The call is worth 30 q1, anywhere strictly between 0 and 12: stock and cash cannot replicate it.",
            "hints": [
              "Two equations, three unknowns.",
              "Require all probabilities positive.",
              "Price as a function of q1."
            ],
            "commonWrong": "Picking one Q and calling its price the price."
          },
          {
            "id": "options-measure-sdf",
            "level": "hard",
            "q": "Using the opening example, show that the stock is priced by E_P[M S_1] with M the stochastic discount factor, and say in which state M is larger.",
            "a": "With r = 0, M = L. 0.6 x 5/9 x 120 + 0.4 x 5/3 x 90 = 40 + 60 = 100. M is larger in the down state, 5/3 against 5/9: a payment in bad times costs more per unit of probability.",
            "hints": [
              "M is the discount factor times L.",
              "Evaluate both states.",
              "Compare M across states."
            ],
            "commonWrong": "Expecting M to be larger where probability is higher."
          }
        ]
      },
      {
        "title": "Lesson 9. When is there a price? Fundamental theorems, Feynman–Kac and Monte Carlo",
        "time": "8 hours",
        "openingProblem": {
          "q": "A stock is at 100 and will be 120, 100 or 90 next period. The interest rate is zero. What must a 100-strike call cost?",
          "solution": "No-arbitrage does not give one number. Pricing probabilities must add to 1 and price the stock at 100, so q_down = 2 q_up and q_mid = 1 - 3 q_up, with q_up anywhere strictly between 0 and 1/3. The call pays 20 only in the up state, so its price can be any value strictly between 0 and 6.67. Two traded assets cannot copy three different outcomes."
        },
        "teach": [
          "Start with states. A state price is what you pay today for 1 unit of money if that state happens and nothing otherwise. A price for every payoff is then the sum of state price times payment. Divide each state price by the discount factor and they become probabilities that add to 1: the pricing measure Q of Lesson 8.",
          "An arbitrage is a trade that costs nothing, can never lose and sometimes pays. The first fundamental theorem of asset pricing says that in a finite model there is no arbitrage exactly when some Q, equivalent to P, makes every traded price divided by the money-market account a martingale. In continuous time the statement needs a stronger condition (no free lunch with vanishing risk) and allows local or sigma-martingales, and trading strategies must be restricted so that doubling schemes are not allowed.",
          "The second fundamental theorem says that, in an arbitrage-free market, every payoff can be replicated exactly when Q is unique. The binomial tree and Black-Scholes models are complete. The three-state model above is not, and neither are models with jumps of random size or with volatility driven by a source of risk you cannot trade.",
          "In an incomplete market the model gives an interval. Its upper end is the cheapest portfolio that pays at least the claim in every state (super-replication), and its lower end is the dearest portfolio that pays at most the claim. A quoted price inside the interval comes from extra information, such as traded options, or from a choice about which risk to carry. Calibration is that choice made explicit, and it is why two desks can both be arbitrage-free and disagree.",
          "Now suppose Q is fixed and the underlying X follows dX = a(t,X) dt + b(t,X) dW under Q. The value of a payment g(X_T) is V(t,x) = E_Q[exp(-r(T-t)) g(X_T) given X_t = x]. Feynman-Kac says that this expectation and the partial differential equation V_t + a V_x + (b^2/2) V_xx - r V = 0, with final condition V(T,x) = g(x), describe the same function.",
          "The reason is short. Apply Ito's formula to exp(-rt) V(t,X_t). The result is exp(-rt) (V_t + a V_x + (b^2/2) V_xx - r V) dt plus a dW term. A price in units of the money-market account is a martingale, so the dt part must vanish. Conversely, if V solves the equation and the dW term is a true martingale (a growth condition on V takes care of this), taking expectations gives the formula. With a = rS and b = sigma S you get the Black-Scholes equation.",
          "This gives two numerical routes. A grid solves the equation backwards from the payoff and suits one or two underlyings and early exercise. Monte Carlo simulates the Q dynamics forwards and suits many underlyings and path-dependent payoffs. In Black-Scholes a payoff that depends only on S_T needs no time steps: S_T = S_0 exp((r - sigma^2/2) T + sigma sqrt(T) Z) with Z standard normal.",
          "A Monte Carlo price is an estimate, so report its standard error: the sample standard deviation of the discounted payoffs divided by sqrt(N). For the at-the-money call with S = K = 100, r = 5%, sigma = 20% and T = 1, that deviation is about 14.72. With 10,000 paths the standard error is about 0.147; halving it takes 40,000 paths.",
          "Variance reduction buys accuracy without more paths. Antithetic sampling averages the payoffs from Z and -Z. A control variate subtracts a related quantity whose mean you know, such as the discounted stock, whose Q expectation is S_0. Measure the improvement in your own run: it depends on the payoff."
        ],
        "workflow": [
          "List the traded instruments and check that they admit some pricing measure.",
          "Ask whether the claim can be replicated. If not, report a range or state which calibration picks the price.",
          "Write the Q dynamics, the payoff and the discounting before choosing a numerical method.",
          "Choose a formula, a grid or simulation, and test it on a case whose answer you know.",
          "Report the numerical error next to the price."
        ],
        "failureCase": {
          "title": "Failure case: pricing an American put as a discounted expectation at expiry",
          "text": "With S = K = 100, r = 5%, sigma = 20% and T = 1, simulating S_T and discounting the put payoff gives about 5.57. That is the European price. A binomial tree that allows early exercise gives about 6.09. The simple Feynman-Kac formula values a payment at a fixed date; when the holder chooses the date, the value is the best over exercise times and the equation becomes an inequality with a boundary to be found."
        },
        "worked": [
          {
            "id": "options-pricing-worked-interval",
            "level": "warm-up",
            "q": "Warm-up: in the opening model, find a portfolio of stock and cash that pays at least the 100-strike call in every state at least cost.",
            "a": "Hold 2/3 of a share and borrow 60. It pays 20, 6.67 and 0 in the states 120, 100 and 90, which is never less than the call's 20, 0 and 0. It costs 2/3 x 100 - 60 = 6.67, the top of the price range.",
            "hints": [
              "You need at least 20 up and at least 0 elsewhere.",
              "Make the portfolio exact in two of the states.",
              "Try the states 120 and 90."
            ],
            "commonWrong": "Matching the up and middle states, which gives a portfolio that loses money in the down state."
          },
          {
            "id": "options-pricing-worked-square",
            "level": "interview",
            "q": "Interview: price a claim paying S_T^2 in Black-Scholes and check the answer in the pricing equation. Use S = 100, r = 5%, sigma = 20%, T = 1.",
            "a": "ln S_T is normal under Q, so E_Q[S_T^2] = S^2 exp((2r + sigma^2) T) and V = S^2 exp((r + sigma^2)(T - t)), about 10,941.74 today. Check: V_t = -(r + sigma^2) V, r S V_S = 2r V, sigma^2 S^2 V_SS / 2 = sigma^2 V, and subtracting r V leaves zero.",
            "hints": [
              "Use the mean of a lognormal variable.",
              "Discount once.",
              "Differentiate with respect to t and S separately."
            ],
            "commonWrong": "Squaring the expected stock price, which drops the variance."
          },
          {
            "id": "options-pricing-worked-mc",
            "level": "hard",
            "q": "Hard: you want the standard error of the call above to be 0.01. How many plain paths are needed, and what does a control variate with correlation 0.925 change?",
            "a": "N = (14.72 / 0.01)^2, about 2.17 million. With the best coefficient the variance is multiplied by 1 - 0.925^2, about 0.145, so roughly 313,000 paths give the same error. The exact saving depends on the correlation estimate.",
            "hints": [
              "Standard error is deviation over sqrt(N).",
              "Solve for N.",
              "A control variate multiplies variance by 1 - rho^2."
            ],
            "commonWrong": "Multiplying the variance by 1 - rho instead of 1 - rho^2."
          }
        ],
        "exercises": [
          {
            "id": "options-pricing-state-price",
            "level": "warm-up",
            "q": "In a two-state market the state prices are 0.55 (up) and 0.40 (down). What are the riskless gross return and the Q-probability of up?",
            "a": "The bond paying 1 in both states costs 0.95, so the gross return is 1/0.95 = 1.0526. q_up = 0.55/0.95 = 0.579.",
            "hints": [
              "Add the state prices.",
              "That sum is the discount factor.",
              "Divide the up state price by it."
            ],
            "commonWrong": "Treating the state price as the probability."
          },
          {
            "id": "options-pricing-complete-count",
            "level": "warm-up",
            "q": "A one-period model has four states and three independent traded assets. Can every payoff be replicated?",
            "a": "No. Three assets span at most a three-dimensional set of payoffs, and there are four states. Some payoffs have only a price range.",
            "hints": [
              "A payoff is a vector with one entry per state.",
              "Count independent assets.",
              "Compare the two numbers."
            ],
            "commonWrong": "Saying no-arbitrage alone makes the market complete."
          },
          {
            "id": "options-pricing-negative-state",
            "level": "warm-up",
            "q": "Solving a market for its state prices gives 0.7 and -0.1. What follows?",
            "a": "A negative state price means an arbitrage: the portfolio paying 1 in that state has a negative cost, so you are paid to hold something that never loses.",
            "hints": [
              "Recall what a state price buys.",
              "Think about its cost.",
              "Apply the definition of arbitrage."
            ],
            "commonWrong": "Calling it a very unlikely state."
          },
          {
            "id": "options-pricing-lower-bound",
            "level": "interview",
            "q": "In the opening model, find the price range of a put with strike 100 and check put-call parity.",
            "a": "The put pays 10 only in the down state and q_down = 2 q_up, so it is worth 20 q_up, between 0 and 6.67. It equals the call for every admissible Q, as parity requires when S = K and r = 0.",
            "hints": [
              "Use the same family of Q.",
              "Only one state pays.",
              "Compare with the call."
            ],
            "commonWrong": "Choosing different Q for the call and the put."
          },
          {
            "id": "options-pricing-extra-asset",
            "level": "interview",
            "q": "In the opening model a 100-strike call now trades at 4. Find Q and the price of a claim paying 1 in the middle state.",
            "a": "20 q_up = 4 gives q_up = 0.2, q_down = 0.4 and q_mid = 0.4. The claim is worth 0.4. Adding the call completes the market.",
            "hints": [
              "The call fixes q_up.",
              "Use q_down = 2 q_up.",
              "Probabilities add to 1."
            ],
            "commonWrong": "Leaving a free parameter after using the call price."
          },
          {
            "id": "options-pricing-linear-claim",
            "level": "interview",
            "q": "Show that V(t,S) = S - K exp(-r(T-t)) solves the Black-Scholes equation, and name the contract.",
            "a": "V_t = -r K exp(-r(T-t)), r S V_S = r S, V_SS = 0 and -r V = -r S + r K exp(-r(T-t)). The sum is zero and V(T,S) = S - K: a forward with delivery price K.",
            "hints": [
              "Compute the three derivatives.",
              "The second derivative is zero.",
              "Check the value at expiry."
            ],
            "commonWrong": "Forgetting the -r V term."
          },
          {
            "id": "options-pricing-standard-error",
            "level": "interview",
            "q": "A simulation with 2,500 paths has payoff standard deviation 30. Give the standard error and the paths needed to reach 0.2.",
            "a": "30/sqrt(2500) = 0.6. Reaching 0.2 needs (30/0.2)^2 = 22,500 paths, nine times as many.",
            "hints": [
              "Divide by sqrt(N).",
              "A third of the error is wanted.",
              "Error falls with the square root."
            ],
            "commonWrong": "Using three times as many paths."
          },
          {
            "id": "options-pricing-antithetic-square",
            "level": "interview",
            "q": "Antithetic sampling is applied to the payoff Z^2. What happens?",
            "a": "Nothing is gained: Z^2 and (-Z)^2 are equal, so each pair holds one piece of information. Per payoff evaluated the variance doubles. The method helps when the two payoffs are negatively correlated.",
            "hints": [
              "Evaluate the payoff at -Z.",
              "Compare the pair.",
              "Think about their correlation."
            ],
            "commonWrong": "Assuming antithetic sampling always helps."
          },
          {
            "id": "options-pricing-digital",
            "level": "interview",
            "q": "Price a claim paying 1 if S_T > 100, with S = 100, r = 5%, sigma = 20%, T = 1.",
            "a": "It is exp(-r T) N(d2) with d2 = (0.05 - 0.02)/0.2 = 0.15, so 0.9512 x 0.5596 = 0.5323.",
            "hints": [
              "Write it as a discounted Q-probability.",
              "Use the drift r - sigma^2/2 for ln S.",
              "Discount the probability."
            ],
            "commonWrong": "Using N(d1)."
          },
          {
            "id": "options-pricing-bounds",
            "level": "hard",
            "q": "In the opening model, find the most expensive portfolio that pays no more than the call in every state.",
            "a": "The lower bound is 0, reached by holding nothing. Any portfolio with a positive cost would have to pay at most 0 in the middle and down states and at most 20 up. Every admissible Q gives it cost equal to its Q-expected payoff, at most 20 q_up, and q_up can be taken close to 0.",
            "hints": [
              "Cost equals the Q-expectation under every admissible Q.",
              "Look for the Q that makes it smallest.",
              "Let q_up go to 0."
            ],
            "commonWrong": "Quoting the midpoint of the range as a bound."
          },
          {
            "id": "options-pricing-source-term",
            "level": "hard",
            "q": "A contract also pays a continuous cash flow c per year until T, with constant c and r > 0. How do the value formula and the equation change?",
            "a": "The value gains the discounted cash flows, c (1 - exp(-r(T-t)))/r, and the equation gains a source term: V_t + a V_x + (b^2/2) V_xx - r V + c = 0.",
            "hints": [
              "Discount each instant's payment.",
              "Integrate from t to T.",
              "The holder earns c dt, which changes the dt balance."
            ],
            "commonWrong": "Adding c (T - t) without discounting."
          },
          {
            "id": "options-pricing-beta",
            "level": "hard",
            "q": "For a control variate Y with known mean, the estimator averages X - beta (Y - E[Y]). Derive the best beta and the variance left.",
            "a": "The variance is Var X - 2 beta Cov(X,Y) + beta^2 Var Y. It is smallest at beta = Cov(X,Y)/Var Y, leaving Var X (1 - rho^2). The mean is unchanged for any fixed beta.",
            "hints": [
              "Expand the variance.",
              "Differentiate in beta.",
              "Write the result with the correlation rho."
            ],
            "commonWrong": "Fixing beta at 1 and assuming it must help."
          }
        ]
      }
    ],
    project: {
      title: "Project: an options pricing and hedging toolkit in Python",
      time: "8 hours",
      goal: "Implement the pricing models and Greeks from scratch and test each against a number derived by hand.",
      tasks: [
        "Write payoff and profit functions for the call, put, straddle, bull call spread and covered call. Reproduce the break-evens and maximum losses from Lesson 1.",
        "Write a CRR binomial pricer for European and American options with n steps. Price the ATM call (S = K = 100, r = 5%, σ = 20%, T = 1) for n = 10, 50, 200 and 1000, and the two-step American put from Lesson 3.",
        "Write Black–Scholes prices and the five Greeks. Check delta, gamma and vega against central finite differences, and check parity and the gamma-theta identity.",
        "Write implied_vol by bisection and by Newton. Solve for the 12.00 call and count the steps each needs to reach a tolerance of 1e-10.",
        "Simulate delta hedging. Use r = 0, S = K = 100, σ_i = 20%, T = 1 and 40,000 geometric Brownian paths. Buy the option at the model price, hedge with delta computed at σ_i, and record the profit with 12, 52 and 252 hedges a year when σ_r = 20%, then with 252 hedges when σ_r = 30% and 15%.",
        "Compute the whole implied volatility smile for a set of option prices of your choice (invented or taken from a free data source) and plot implied volatility against strike. State whether it shows a skew.",
        "Fit a raw-SVI slice to a synthetic quote set. Report parameter constraints, bid-ask residuals, Lee wing slopes and a grid-based butterfly-density diagnostic.",
        "Build a two-expiry surface in total variance. Check calendar monotonicity at common forward log-moneyness points and document interpolation/extrapolation rules."
      ],
      check: "The ATM call by CRR is 10.2534 (n = 10), 10.4107 (50), 10.4406 (200) and 10.4486 (1000), converging to the Black–Scholes 10.4506, and the American two-step put is 4.1522 (the European one is 3.3833). The Greeks are Δ = 0.63683, Γ = 0.018762, vega = 37.524 and Θ = −6.414, and central differences agree to about 1e-6. The Lesson 7 SVI example also gives w(-0.20)=0.0562843, w(0)=0.0400000, w(0.20)=0.0402843, minimum w=0.0383303 and wing slopes 0.14/0.06; these are parameter and wing checks, not a substitute for the butterfly-density test. For a market price of 12.00 the implied volatility is 0.2411169, found by Newton in four steps from 20% (to a change below 1e-10) and by 36 bisection halvings. In the hedging simulation the standard deviation of profit is about 1.93, 0.95 and 0.44 for 12, 52 and 252 hedges with mean profit within 0.02 of zero; at σ_r = 30% the mean is about 3.96 and at 15% about −1.99, close to the differences of model prices, 3.958 and −1.987."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "105 minutes, closed book. Pass mark: 10 out of 12.",
      questions: [
        { q: "A stock is at 100, r = 5% and T = 1. Find the forward price. Which two options struck at that price have equal value?", a: "F = 100e^0.05 = 105.13. A call and a put struck at 105.13 are worth the same, by put-call parity." },
        { q: "You buy a 100-strike call for 8 and sell a 110-strike call for 4. State the maximum profit, maximum loss and break-even.", a: "Maximum profit 6, maximum loss 4, break-even 104." },
        { q: "S = 100, K = 100, r = 5%, T = 1. The market shows C = 10 and P = 5. State the trade and its profit.", a: "Sell the call, buy the put, buy the stock and borrow 95.12. The profit today is 0.1229 per share and the position is worth zero at expiry." },
        { q: "Calls with strikes 90, 100 and 110 are priced 12, 8 and 3. Is there an arbitrage? If so, what is the trade?", a: "Yes. 12 − 16 + 3 = −1 < 0. Buy the 90 and 110 calls, sell two 100 calls, and collect 1 up front with a payoff that is never negative." },
        { q: "On a one-step tree with S = 100, u = 1.2, d = 0.9 and r = 0, price a 100-strike call and give its replicating portfolio.", a: "q = 1/3 and the price is 6.67. Hold 2/3 share and borrow 60." },
        { q: "On a two-step tree with S = 100, u = 1.1, d = 0.9 and r = 2% per step, price the European call and put with K = 100.", a: "The call is 7.27 and the put is 3.38. Parity: 7.27 − 3.38 = 3.88 = 100 − 100/1.02²." },
        { q: "Compute the Black–Scholes call price for S = K = 100, r = 5%, σ = 20% and T = 1, and the risk-neutral probability that it finishes in the money.", a: "d1 = 0.35 and d2 = 0.15. The price is 10.45 and the probability is N(0.15) = 0.5596." },
        { q: "Estimate the ATM call for S = 100, r = 0, σ = 25% and T = 0.25 using the 0.4 rule.", a: "0.4 × 100 × 0.25 × 0.5 = 5.0. The exact value is 4.98." },
        { q: "Using delta 0.6368 and gamma 0.01876, estimate the call price change for a 2-point rise in the stock. What does the gamma term contribute?", a: "0.6368 × 2 + 0.5 × 0.01876 × 4 = 1.311. The gamma term adds 0.0375." },
        { q: "You buy an ATM one-year option at 20% implied volatility, delta-hedge daily, and realised volatility turns out to be 30%. Estimate the profit, and say what happens if realised volatility is 15%. (r = 0, S = K = 100.)", a: "About +3.96 at 30% and about −1.99 at 15%: the profit is roughly the model price at realised volatility minus the price paid." }
,
        { q: "At k = −0.20, a total-variance slice has w = 0.04, w′ = −0.10 and w″ = −1.20. Using g(k) = (1 − kw′/(2w))² − (w′²/4)(1/w + 1/4) + w″/2, compute g(k). What does its sign imply, even if the raw-SVI parameter and Lee-wing checks pass?", a: "The common level/slope contribution is 0.499375, and w″/2 = −0.60, so g(k) = −0.100625. The local butterfly-density condition fails: parameter admissibility and wing bounds do not replace the density check." },
        { q: "For two expiries at the same forward log-moneyness, T₁ = 0.25 with σ₁ = 32% and T₂ = 1 with σ₂ = 20%, compute total variance and assess the calendar condition. State a suitable maturity interpolation variable and one post-interpolation check.", a: "w₁ = 0.25(0.32²) = 0.0256 and w₂ = 1(0.20²) = 0.0400, so total variance increases and this pair passes the fixed-k calendar check. Interpolate total variance w(k,T), not annualised volatility, monotonically in maturity; then recheck calendar monotonicity and strike convexity/density between quoted nodes." }
      ]
    }
  }
};
