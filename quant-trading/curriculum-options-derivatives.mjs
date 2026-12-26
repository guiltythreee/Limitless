// Options & Derivatives curriculum module. Kept in its own file so it merges cleanly with other curriculum work;
// curriculum.mjs spreads it into QUANT_CURRICULUM. Every number below was checked by computation.
export const QUANT_CURRICULUM_OPTIONS_DERIVATIVES = {
  "options-derivatives": {
    title: "Options & Derivatives: a complete course",
    level: "Needs probability (expectation, the normal distribution) and Calculus Lessons 2 to 4 (derivatives, optimisation and linearisation, Taylor approximation)",
    hours: "About 50 hours over 6 weeks (6 lessons, a project and a checkpoint)",
    intro: "A derivative is a contract whose value depends on something else, usually the price of an asset. The central idea of this course is that many derivatives can be priced without any opinion about where the asset is going, because a trader can copy the contract with a portfolio of the asset and cash. From that single idea come put-call parity, binomial trees, the Black–Scholes formula, the Greeks and the whole practice of trading volatility. Work the lessons in order and do the exercises before you open the answers.",
    outcomes: [
      "Draw and compute the payoff and profit of forwards, options and common option structures.",
      "Use no-arbitrage arguments to derive bounds and put-call parity, and spot a mispricing.",
      "Price European and American options on a binomial tree by replication and risk-neutral valuation.",
      "Compute Black–Scholes prices and explain d1, d2 and the risk-neutral probability of finishing in the money.",
      "Compute and interpret delta, gamma, vega, theta and rho, and use delta and gamma to estimate price changes.",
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
          "Black–Scholes is the limit of the binomial tree as the steps get smaller. In its basic form it assumes a non-dividend-paying stock follows geometric Brownian motion with constant volatility σ, the risk-free rate r is constant, and trading/borrowing are frictionless so the hedge can be adjusted continuously without costs or constraints. Then the price of a European call is C = S·N(d1) − K·e^(−rT)·N(d2) and the price of a put is P = K·e^(−rT)·N(−d2) − S·N(−d1), where N is the standard normal cumulative distribution, d1 = [ln(S/K) + (r + σ²/2)T]/(σ√T) and d2 = d1 − σ√T. Put and call prices obey parity exactly. The stock's expected return does not appear, for the same reason that the up probability did not appear in the tree.",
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
        "Compute the whole implied volatility smile for a set of option prices of your choice (invented or taken from a free data source) and plot implied volatility against strike. State whether it shows a skew."
      ],
      check: "The ATM call by CRR is 10.2534 (n = 10), 10.4107 (50), 10.4406 (200) and 10.4486 (1000), converging to the Black–Scholes 10.4506, and the American two-step put is 4.1522 (the European one is 3.3833). The Greeks are Δ = 0.63683, Γ = 0.018762, vega = 37.524 and Θ = −6.414, and central differences agree to about 1e-6. For a market price of 12.00 the implied volatility is 0.2411169, found by Newton in four steps from 20% (to a change below 1e-10) and by 36 bisection halvings. In the hedging simulation the standard deviation of profit is about 1.93, 0.95 and 0.44 for 12, 52 and 252 hedges with mean profit within 0.02 of zero; at σ_r = 30% the mean is about 3.96 and at 15% about −1.99, close to the differences of model prices, 3.958 and −1.987."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "90 minutes, closed book. Pass mark: 8 out of 10.",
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
      ]
    }
  }
};
