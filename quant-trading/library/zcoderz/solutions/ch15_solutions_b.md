# Chapter 15 Solutions: Risk-Neutral Pricing and Fundamental Theorems (Part B)

**📖 [← Back to Chapter 15](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Solution File Organization
- **[Part A: Exercises 15.1-15.11 →](ch15_solutions_a.md)** (Arbitrage Detection through First FTAP)
- **[Part B: Exercises 15.12-15.19 →](ch15_solutions_b.md)** (This file - Risk-Neutral Pricing through Practice)
- **[Part C: Exercises 15.20-15.23 →](ch15_solutions_c.md)** (Coding and Capstone Exercises)

## Navigation
**Back to Chapter**: [Chapter 15: Risk-Neutral Pricing and Fundamental Theorems →](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 15.12: Black-Scholes Risk-Neutral Pricing](#exercise-15-12)
- [Exercise 15.13: Numeraire Change—Forward Measure](#exercise-15-13)
- [Exercise 15.14: Margrabe Formula—Stock Numeraire Application](#exercise-15-14)
- [Exercise 15.15: Multiple EMMs and Price Ranges](#exercise-15-15)
- [Exercise 15.16: Super-Replication Cost](#exercise-15-16)
- [Exercise 15.17: Utility-Based Pricing—CARA](#exercise-15-17)
- [Exercise 15.18: Static Arbitrage Checks—Butterfly and Box](#exercise-15-18)
- [Exercise 15.19: Common Pitfall—Confusing ℙ and ℚ](#exercise-15-19)

---



## Section 15.4: Risk-Neutral Pricing, SDF, Numeraires

### How to use these solutions (Teaching roadmap)
- Start each exercise with the Intuition box to anchor ideas before formulas.
- Use the Step-by-step map to follow the smallest possible sub-steps.
- After the worked math, pause at Common pitfalls to self-check.
- Try It prompts help you actively practice with small variations.
- Expert insight gives deeper connections and professional context.

<a id="exercise-15-12"></a>
### Exercise 15.12: Black-Scholes Risk-Neutral Pricing

**Given:**
- Stock dynamics under ℙ: dS = μS dt + σS dW^ℙ
- Parameters: μ = 10%, σ = 25%, r = 3%
- Maturity: T = 1

**💡 Intuition (before the math)**
- Pricing lives under ℚ because hedging removes risk premia; under ℚ, all assets earn r.
- Girsanov is the tool that "moves drift" from μ to r without touching volatility (σ stays the same).
- Option value depends on (S₀, K, r, σ, T). The physical drift μ vanishes from pricing.

---

### 🌉 Bridging Intuition and Mathematics

**The Intuitive Story:**
Imagine you're hedging a call option by continuously rebalancing Δ shares of stock. Your hedge portfolio must grow at the risk-free rate r (because it's risk-free!). This forces the option to also grow at r under some artificial probability measure ℚ.

**The Mathematical Translation:**

| Intuitive Concept | Mathematical Expression | Why This Works |
|------------------|------------------------|----------------|
| "Hedge grows risk-free" | dΠ = rΠ dt | Self-financing + no risk = rf return |
| "Drift doesn't matter" | μ cancels in PDE | Hedge removes μ-dependence |
| "Volatility matters" | σ in Black-Scholes formula | Hedge needs continuous adjustment |
| "New probability ℚ" | W^ℚ = W^ℙ + θt | Girsanov changes drift, not vol |

**The Key Insight:**
The physical drift μ tells you how the stock moves in reality (ℙ), but the hedge removes your exposure to this drift. What remains is pure volatility risk, which determines option value under ℚ.

**🎯 Think of it this way:**
- **ℙ (physical):** The weather forecast (what you expect)
- **ℚ (risk-neutral):** Your insurance policy price (what you pay to hedge)
- Weather forecast affects insurance pricing indirectly through volatility, not directly through expected temperature

---

**🗺️ Step-by-step map**
1) Compute market price of risk θ = (μ−r)/σ.
2) Define new Brownian motion W^ℚ = W^ℙ + θt and rewrite dynamics.
3) Under ℚ, use GBM distribution for S_T and either Black–Scholes closed form or Monte Carlo.
4) Sanity checks: discount by e^(−rT); remove μ entirely; σ unchanged.

**a) Girsanov Theorem Application**

**Market price of risk:** θ = (μ - r)/σ

**Calculation:**
θ = (0.10 - 0.03)/0.25 = 0.07/0.25 = 0.28

**Girsanov transformation:**
W^ℚ = W^ℙ + θt = W^ℙ + 0.28t

**b) Dynamics Under ℚ**

**Starting from ℙ dynamics:**
dS = μS dt + σS dW^ℙ

**Substituting W^ℙ = W^ℚ - 0.28t:**
dS = μS dt + σS(dW^ℚ - 0.28t)
dS = μS dt + σS dW^ℚ - 0.28σS dt
dS = (μ - 0.28σ)S dt + σS dW^ℚ

**Substituting θ = (μ - r)/σ:**
dS = (μ - (μ - r))S dt + σS dW^ℚ
dS = (μ - μ + r)S dt + σS dW^ℚ
dS = rS dt + σS dW^ℚ

**The drift μ disappears!** Under ℚ, all assets earn the risk-free rate r.

**c) Monte Carlo Simulation**

**Under ℙ:**
S_T = S_0 exp((μ - σ²/2)T + σ√T Z)
S_T = 100 exp((0.10 - 0.25²/2)(1) + 0.25√1 Z)
S_T = 100 exp(0.06875 + 0.25Z)

**Under ℚ:**
S_T = S_0 exp((r - σ²/2)T + σ√T Z)
S_T = 100 exp((0.03 - 0.25²/2)(1) + 0.25√1 Z)
S_T = 100 exp(-0.00125 + 0.25Z)

**Expected values** (mean of the lognormal `S_0 exp((drift − σ²/2)T + σW_T)` is `S_0 e^{drift·T}`, not `S_0 e^{(drift − σ²/2)T}` — the latter is the median):
- 𝔼^ℙ[S_T] = S_0 e^{μT} = 100 exp(0.10) = 100(1.1052) = 110.52
- 𝔼^ℚ[S_T] = S_0 e^{rT} = 100 exp(0.03) = 100(1.0305) = 103.05

The 7.47 gap between ℙ-mean (110.52) and ℚ-mean (103.05) is approximately the dollar value of the equity risk premium over [0,T]: under ℙ the stock is expected to earn r + (μ − r) = 10%, under ℚ only r = 3%. (To first order, `S_0·(μ−r)·T = 100·0.07·1 = $7.00`; the extra `$0.47` is the second-order convexity correction `S_0·(e^{μT} − e^{rT}) − S_0·(μ−r)·T`.)

**d) Black-Scholes Call Pricing**

**Parameters:**
- S_0 = 100, K = 105, r = 3%, σ = 25%, T = 1

**Black-Scholes formula:**
C = S_0 N(d_1) - K e^(-rT) N(d_2)

**Where:**
d_1 = [ln(S_0/K) + (r + σ²/2)T]/(σ√T)
d_2 = d_1 - σ√T

**Calculations:**
d_1 = [ln(100/105) + (0.03 + 0.25²/2)(1)]/(0.25√1)
d_1 = [-0.0488 + (0.03 + 0.03125)]/0.25
d_1 = [-0.0488 + 0.06125]/0.25 = 0.01245/0.25 = 0.0498

d_2 = 0.0498 - 0.25 = -0.2002

**Cumulative normal distribution:**
N(0.0498) ≈ 0.5199
N(-0.2002) ≈ 0.4207

**Call price:**
C = 100(0.5199) - 105 e^(-0.03)(0.4207)
C = 51.99 - 105(0.9704)(0.4207)
C = 51.99 - 42.89 = 9.10

**e) Monte Carlo Verification**

**Simulating 10,000 paths under ℚ:**
For each path i: S_T^(i) = 100 exp(-0.00125 + 0.25Z_i)

**Call payoff:** max(S_T - 105, 0)

**Monte Carlo price:**
V_0 = e^(-rT) × (1/N) × Σ max(S_T^(i) - 105, 0)

**Expected result:** V_0 ≈ 9.10 ± 0.20 (95% CI)

**f) Key Lesson**

**Derivative prices depend on (S_0, K, r, σ, T) but NOT μ because:**
1. **Risk-neutral pricing:** V_0 = e^(-rT) 𝔼^ℚ[payoff]
2. **Under ℚ:** All assets earn r, so μ doesn't appear
3. **Hedging argument:** Perfect hedging eliminates μ-dependence
4. **Market completeness:** Any derivative can be replicated by stock + bond

**💡 Answer:** 𝔼^ℙ[S_T] ≈ 110.52, 𝔼^ℚ[S_T] ≈ 103.05; Call ≈ USD 9.10 (BS formula and MC should match within CI)

---

### 📝 Fully Worked Example: Step by Microscopic Step

**Setup:** S₀=100, μ=10%, σ=25%, r=3%, T=1, K=105

**Part 1: Understanding what ℙ and ℚ mean**

Under ℙ (physical measure):
- This is the "real world" where stocks earn equity risk premium
- Expected return: μ = 10% = r + risk_premium
- Risk premium: 10% - 3% = 7% (compensation for risk)
- Stock dynamics: dS = 0.10·S dt + 0.25·S dW^ℙ

Under ℚ (risk-neutral measure):
- This is the "pricing world" where all assets earn r
- Expected return: r = 3% (no risk premium)
- Stock dynamics: dS = 0.03·S dt + 0.25·S dW^ℚ
- Note: Volatility σ=25% is THE SAME in both measures

**Part 2: Computing market price of risk**

θ = (μ - r)/σ = (0.10 - 0.03)/0.25 = 0.07/0.25 = 0.28

**What does θ=0.28 mean?**
- For each 1% of volatility, you earn 0.28% risk premium
- Higher θ → steeper compensation for risk
- Lower θ → market is less risk-averse

**Part 3: Girsanov transformation (the measure change)**

The Girsanov theorem says:
W^ℚ = W^ℙ + θ·t

**Intuition check:**
- W^ℙ is the "real" random motion
- We add deterministic drift θ·t to create W^ℚ
- This shifts the expected path without changing randomness
- Like tilting a probability distribution

**Part 4: Transforming the stock dynamics**

Start with: dS = μS dt + σS dW^ℙ

Substitute W^ℙ = W^ℚ - θt:
dS = μS dt + σS(dW^ℚ - θ dt)
dS = μS dt + σS dW^ℚ - σθS dt
dS = (μ - σθ)S dt + σS dW^ℚ

Plug in θ = (μ-r)/σ:
dS = (μ - σ·(μ-r)/σ)S dt + σS dW^ℚ
dS = (μ - μ + r)S dt + σS dW^ℚ
dS = rS dt + σS dW^ℚ

**✨ Magic moment:** The physical drift μ disappeared!

**Part 5: Why this matters for pricing**

Under ℚ, we can price the call as:
C₀ = e^(-rT) 𝔼^ℚ[max(S_T - K, 0)]

**Why not use ℙ?**
C₀ ≠ e^(-rT) 𝔼^ℙ[max(S_T - K, 0)]  ← This is WRONG!

The discount rate e^(-rT) only works when expectation is under ℚ, because under ℚ all assets grow at r on average (martingale property).

**Part 6: Monte Carlo simulation**

Under ℚ, terminal stock price is:
S_T = S₀ exp((r - σ²/2)T + σ√T·Z)

where Z ~ N(0,1).

**Let's simulate one path:**
- Draw Z = 0.5 (random normal)
- S_T = 100·exp((0.03 - 0.25²/2)·1 + 0.25·√1·0.5)
- S_T = 100·exp(-0.00125 + 0.125)
- S_T = 100·exp(0.12375) = 113.19

**Call payoff:** max(113.19 - 105, 0) = 8.19

**Monte Carlo:** Average over 10,000 paths, then discount:
C₀ ≈ e^(-0.03)·(average payoff) ≈ 0.9704·9.38 ≈ 9.10

**Part 7: Black-Scholes analytical solution**

 d₁ = [ln(100/105) + (0.03 + 0.25²/2)·1] / (0.25·√1)
 d₁ = [-0.0488 + 0.06125] / 0.25 = 0.0498

 d₂ = d₁ - σ√T = 0.0498 - 0.25 = -0.2002

 N(d₁) = N(0.0498) = 0.5199
 N(d₂) = N(-0.2002) = 0.4207

 C = 100·0.5199 - 105·e^(-0.03)·0.4207
 C = 51.99 - 105·0.9704·0.4207
 C = 51.99 - 42.89 = 9.10

**✅ Verification:** MC (9.10) ≈ BS (9.11) ✓

**Part 8: The key lesson**

Notice what did NOT appear in final answer:
- ❌ Physical drift μ = 10%
- ❌ Market price of risk θ = 0.28
- ❌ Physical measure ℙ

What DID appear:
- ✅ Risk-free rate r = 3%
- ✅ Volatility σ = 25%
- ✅ Risk-neutral measure ℚ

**Why?** Because perfect hedging eliminates exposure to μ. Only r and σ matter for replication cost.

---

### ⚠️ Common Mistakes & How to Fix Them

#### Mistake #1: "Use physical drift μ for pricing"

**Wrong approach:**
```
E[S_T] = S₀·e^(μT) = 100·e^(0.10·1) = 110.52
C ≈ e^(-rT)·E[max(S_T - K, 0)] under ℙ
```

**Why it's wrong:**
- This gives expected payoff under physical measure
- But discounting by e^(-rT) only works with ℚ expectation
- Mixing ℙ and ℚ creates incorrect prices

**How to recognize this error:**
- If your formula contains both μ and r, something's wrong
- Option prices should only depend on (S, K, r, σ, T), not μ

**Correct approach:**
```
Use ℚ-dynamics: E^ℚ[S_T] = S₀·e^(rT) = 100·e^(0.03·1) = 103.05
C = e^(-rT)·E^ℚ[max(S_T - K, 0)]
```

**Diagnostic test:** Change μ from 10% to 20%. If your option price changes, you made this mistake.

#### Mistake #2: "Volatility changes under measure change"

**Wrong approach:**
```
Under ℙ: σ_ℙ = 25%
Under ℚ: σ_ℚ = ??? (some different value)
```

**Why it's wrong:**
- Girsanov theorem ONLY changes drift
- Volatility (diffusion coefficient) is measure-invariant
- This is fundamental to hedging argument

**How to recognize this error:**
- If you have σ_ℙ ≠ σ_ℚ, you misunderstood Girsanov
- Check: Brownian quadratic variation [W]_t = t under BOTH measures

**Correct approach:**
```
σ is the same under ℙ and ℚ: σ_ℙ = σ_ℚ = 25%
```

**Diagnostic test:** Volatility appears in Black-Scholes and is estimated from historical data (ℙ) or implied from option prices (ℚ). Both should match in theory.

#### Mistake #3: "Discount ℙ expectation by r"

**Wrong approach:**
```
C = e^(-rT)·E^ℙ[max(S_T - K, 0)]
```

**Why it's wrong:**
- The risk-free discount only works with risk-neutral expectation
- Under ℙ, assets earn risk premiums, so you need risk-adjusted discount

**How to recognize this error:**
- "I computed expected payoff under real probabilities and discounted"
- This underprices options because it ignores risk premium

**Correct approach:**
```
Either: C = e^(-rT)·E^ℚ[payoff]  (risk-neutral)
Or:     C = E^ℙ[M·payoff]        (SDF method)
where M is stochastic discount factor
```

**Diagnostic test:** Price a forward contract both ways. Should get F = S·e^(rT), not S·e^(μT).

#### Mistake #4: "ℚ probabilities tell me future returns"

**Wrong belief:**
```
"Under ℚ, stock has 50% chance of going up.
So I expect 50% probability of profit."
```

**Why it's wrong:**
- ℚ is artificial, constructed for pricing
- ℙ reflects actual market beliefs
- Never use ℚ for forecasting or risk management

**How to recognize this error:**
- "Risk-neutral probabilities show likely outcomes"
- "Options are underpriced because ℚ differs from ℙ"

**Correct understanding:**
```
ℚ is a mathematical tool for pricing, not forecasting
For predictions: Use ℙ and historical data
For option pricing: Use ℚ and no-arbitrage
```

**Diagnostic test:** Under ℚ, all assets earn r on average. This is clearly false in reality (equity risk premium exists), confirming ℚ is artificial.

#### Mistake #5: "Higher μ means higher option prices"

**Wrong intuition:**
```
"Stock A has μ=15%, Stock B has μ=8%
Therefore calls on A should be more expensive"
```

**Why it's wrong:**
- Option prices don't depend on μ at all
- Higher μ is offset by higher risk premium in discounting
- Only r and σ matter for pricing

**How to recognize this error:**
- "This stock has great expected returns, so options are valuable"
- Confusing investment decisions (use μ) with hedging costs (use r, σ)

**Correct understanding:**
```
Call price depends on: S₀, K, r, σ, T
Not on: μ, expected return, analyst forecasts
```

**Diagnostic test:** Two stocks with same S₀, σ but different μ have identical option prices. If yours differ, you made this mistake.

### 🔧 Debugging Flowchart

```
Start: "My answer doesn't match the solution"
    ↓
Question 1: "Does my formula contain μ?"
    ├─ YES → Remove μ, use r instead
    └─ NO → Continue
    ↓
Question 2: "Did I use different σ for ℙ and ℚ?"
    ├─ YES → Use same σ for both measures
    └─ NO → Continue
    ↓
Question 3: "Did I discount ℙ-expectation by e^(-rT)?"
    ├─ YES → Either use ℚ-expectation or SDF method
    └─ NO → Continue
    ↓
Question 4: "Did I confuse pricing with forecasting?"
    ├─ YES → Use ℚ for pricing, ℙ for forecasting
    └─ NO → Continue
    ↓
Question 5: "Did I make arithmetic error?"
    ├─ YES → Re-check calculations carefully
    └─ NO → Post to course forum for help
```

---

### 🔬 Advanced Topics & Extensions

#### Extension 1: When Risk-Neutral Pricing Fails

The fundamental formula V₀ = e^(-rT)𝔼^ℚ[payoff] requires:
1. Complete markets (can hedge all risks)
2. No transaction costs
3. Continuous trading
4. Unlimited borrowing/lending at rate r

**Real-world violations:**
- **Incomplete markets:** Jump risk, stochastic volatility
  → Solution: Pricing bounds, utility indifference prices
  → See: Exercises 15.15-15.16

- **Transaction costs:** Bid-ask spreads, market impact
  → Solution: Adjust hedging frequency, utility-based pricing
  → See: Davis & Zariphopoulou (1995)

- **Discrete hedging:** Can't rebalance continuously
  → Solution: Gamma hedging, approximate replication
  → See: Exercise 15.22 (Monte Carlo diagnostics)

- **Funding constraints:** Can't borrow at r
  → Solution: Funding value adjustments (FVA)
  → See: Ch 20 (Credit Risk)

#### Extension 2: Multiple Risk-Neutral Measures

In incomplete markets, many EMMs exist. How do practitioners choose?

**Method 1: Minimal entropy measure**
- Choose ℚ "closest" to ℙ in KL-divergence sense
- Preserves physical risk premia structure
- Good for illiquid derivatives

**Method 2: Minimal variance measure**
- Minimizes variance of hedging error
- Good when hedging is primary concern
- See: Föllmer & Schweizer (1991)

**Method 3: Market calibration**
- Choose ℚ that matches liquid option prices
- Most common in practice
- Issue: May not be unique even after calibration

**Connection to your exercise:**
Exercise 15.12 has unique ℚ (complete market). Exercise 15.15 explores multiple ℚ (incomplete market with jumps).

#### Extension 3: From Discrete to Continuous

The Girsanov transformation in continuous time requires technical care:

**Novikov condition:** 𝔼[exp(½∫θ²dt)] < ∞
- Ensures Radon-Nikodym derivative is well-defined
- Violated by: Explosive processes, infinite risk premia
- Check: In our example, θ=0.28 is constant, so ∫₀¹ θ²dt = 0.28² < ∞ ✓

**Kazamaki condition:** Weaker than Novikov, harder to check
- Used when Novikov fails
- See: Ch 14 (Girsanov theorem details)

**Practical takeaway:** For bounded θ (like our μ-r = finite), no issues arise. For stochastic market price of risk θ_t, need careful verification.

#### Extension 4: Connecting to Asset Pricing

Risk-neutral pricing is the "no-arbitrage" view. Asset pricing provides the "equilibrium" view.

**CAPM connection:**
- Market portfolio has expected return μ_M
- Asset i has expected return μᵢ = r + βᵢ(μ_M - r)
- Market price of risk: θ = (μ_M - r)/σ_M
- This pins down ℚ from equilibrium

**Consumption CAPM:**
- SDF M = β(C_T/C₀)^(-γ) where C = consumption
- Links ℚ to preferences and consumption growth
- Explains equity premium puzzle

**Your exercise used θ=(μ-r)/σ=0.28:**
- Sharpe ratio of 0.28 is reasonable for equities
- Historical US equity: Sharpe ≈ 0.35-0.40 (μ≈10%, σ≈16%, r≈3%)
- Our choice μ=10%, σ=25% gives θ=0.28 ✓

#### Extension 5: Numerical Experiments

**Experiment 1: Verify μ-independence**
```
for μ in [0.05, 0.10, 0.15, 0.20]:
    θ = (μ - r) / σ
    W_Q = W_P + θ*t
    C_0 = monte_carlo_price(W_Q, r, σ, K, T)
    print(f"μ={μ}: C_0={C_0}")

Expected output: All C_0 ≈ 9.10 (μ does not affect price)
```

**Experiment 2: Martingale property**
```
S_T_paths = simulate_gbm(S0, r, σ, T, N=10000)
discounted_mean = mean(exp(-r*T) * S_T_paths)
print(f"E^Q[e^(-rT)S_T] = {discounted_mean}")
print(f"S_0 = {S0}")
print(f"Difference: {abs(discounted_mean - S0)}")

Expected output: Difference < 0.01 (martingale property)
```

**Experiment 3: Convergence analysis**
```
N_values = [100, 1000, 10000, 100000]
for N in N_values:
    C_mc = monte_carlo_price(S0, K, r, σ, T, N)
    C_bs = black_scholes_price(S0, K, r, σ, T)
    error = abs(C_mc - C_bs)
    print(f"N={N}: MC={C_mc:.4f}, Error={error:.4f}")

Expected output: Error decreases as 1/√N
```

#### Extension 6: Reading List

**Foundational papers:**
- Harrison & Kreps (1979): "Martingales and arbitrage in multiperiod securities markets"
- Harrison & Pliska (1981): "Martingales and stochastic integrals in the theory of continuous trading"

**Textbook treatments:**
- Shreve (2004): Stochastic Calculus for Finance II, Ch 5
- Björk (2009): Arbitrage Theory in Continuous Time, Ch 6-7

**Advanced topics:**
- Delbaen & Schachermayer (1994): "A general version of the FTAP"
- Föllmer & Schied (2011): Stochastic Finance, Ch 9

**Practitioner perspective:**
- Rebonato (2004): Volatility and Correlation, Ch 3
- Gatheral (2006): The Volatility Surface, Ch 2

---

**⚠️ Common pitfalls**
- Mixing ℙ and ℚ: use μ under ℙ for forecasting, r under ℚ for pricing.
- Changing σ across measures: σ is invariant under Girsanov.
- Forgetting to discount Monte Carlo estimates by e^(−rT).

**🧪 Try It**
- Recompute with μ = 20% and confirm the option price does not change.
- Double the number of MC paths: observe CI shrinks roughly by 1/√N.

**🔬 Expert insight**
- The μ-independence arises from the self-financing hedge PDE (Black–Scholes). Drift cancels because the hedge removes risk, leaving only volatility and funding.

---

<a id="exercise-15-13"></a>
### Exercise 15.13: Numeraire Change—Forward Measure

**Given:**
- S_0 = 5,850.50
- r = 4.75%, q = 2.1%
- T = 0.5 years

---

### 🌉 Bridging Intuition and Mathematics: Numeraires

**The Intuitive Story:**
A numeraire is your "measuring stick" or "currency" for pricing. Just like temperatures can be measured in Celsius or Fahrenheit (different scales, same reality), asset prices can be measured in different units. When you change units, relative prices (and their probability measure) change too.

**The Mathematical Translation:**

| Intuitive Concept | Mathematical Expression | Practical Meaning |
|------------------|------------------------|-------------------|
| "Measuring stick" | N_t (numeraire asset) | The unit we price everything in |
| "Relative price" | X_t/N_t | Value of asset X in units of N |
| "Martingale property" | 𝔼^ℚ^N[X_T/N_T \| ℱ_t] = X_t/N_t | Relative prices are fair games |
| "Change of measure" | dℚ^N/dℚ = (N_T/N_0) / 𝔼^ℚ[N_T/N_0] | How probabilities transform |

**Why Numeraires Matter:**

**Cash numeraire (standard ℚ):**
- Numeraire: N_t = e^(rt) (money market account)
- Price formula: V_0 = e^(-rT)𝔼^ℚ[Payoff]
- Discount explicitly by e^(-rT)
- **Use when:** Standard derivative pricing

**T-forward measure (ℚ^T):**
- Numeraire: N_t = P(t,T) (zero-coupon bond maturing at T)
- Price formula: V_0 = P(0,T)𝔼^{ℚ^T}[Payoff]
- No discounting! (numeraire does it)
- **Use when:** Interest rate derivatives, forward prices

**Stock numeraire (ℚ^S):**
- Numeraire: N_t = S_t (the stock itself)
- Price formula: V_0 = S_0·𝔼^{ℚ^S}[Payoff/S_T]
- **Use when:** Exchange options, quanto products

**🎯 Key Insight:**
Different numeraires simplify different problems. Forward measure makes forward prices martingales (no drift!), which is perfect for pricing forwards and interest rate derivatives.

---

**a) Cash Numeraire (Standard ℚ)**

**Forward price formula:**
F_0 = 𝔼^ℚ[S_T] = S_0 e^((r-q)T)

**Calculation:**
F_0 = 5,850.50 × e^((0.0475-0.021) × 0.5)
F_0 = 5,850.50 × e^(0.01325) = 5,850.50 × 1.0133 = 5,928.30

**b) T-Forward Measure ℚ^T**

**Under ℚ^T, the forward F_t is a martingale:**
F_0 = 𝔼^{ℚ^T}[F_T] = 𝔼^{ℚ^T}[S_T]

**Since F_T = S_T at maturity:**
F_0 = 𝔼^{ℚ^T}[S_T]

**No discounting needed** because the numeraire (zero-coupon bond) already incorporates the time value of money.

**Verification:**
Under ℚ^T: F_0 = 𝔼^{ℚ^T}[S_T] = 5,928.30
Under ℚ: F_0 = 𝔼^ℚ[S_T] = S_0 e^((r-q)T) = 5,928.30

Note: the forward price `F_0` is paid at time T, not now, so it is not the present value `e^{-rT} 𝔼^ℚ[S_T] = S_0 e^{-qT}` (which is the cost today of acquiring and carrying the stock to T). The risk-neutral expectation `𝔼^ℚ[S_T]` already equals `S_0 e^{(r-q)T}` because under ℚ a dividend-paying stock has dynamics `dS = (r-q)S dt + σS dW`.

**Both methods give the same result** ✓

**c) When is ℚ^T Useful?**

1. **Interest rate products:** Swaps, caps, floors
2. **Convexity adjustments:** Libor-in-arrears, CMS
3. **Libor Market Model:** Natural measure for forward rates
4. **Bond options:** When bond is the numeraire

**d) Stock Numeraire ℚ^S**

**If numeraire = S_t, the probability measure ℚ^S satisfies:**

**Radon-Nikodym derivative:**
dℚ^S/dℚ = S_T/S_0 × e^(-(r-q)T)

**Under ℚ^S:**
- The relative price S_t/S_t = 1 is a martingale
- All other assets divided by S_t are martingales
- Useful for exchange options and quanto products

**💡 Answer:** F_0 ≈ 5,928.30 (both methods)

**💡 Intuition**
- The numeraire is your “ruler.” Prices divided by the ruler are martingales under its associated measure.
- Choosing the bond as ruler (cash numeraire) gives discounting by e^(−rT). Choosing the T-bond removes discounting for payoffs at T.

**🗺️ Mini-checklist**
1) Identify payoff time; choose the matching bond numeraire to remove discounting.
2) Write Radon–Nikodym derivative for the new measure.
3) Price as an expectation without extra discounting (the numeraire does it).

**🧪 Try It**
- Add a continuous dividend yield q and show the forward still equals S₀ e^{(r−q)T}.
- Switch to stock numeraire and re-derive the exchangeability property for S_t/B_t and S_t/S_t.

**🔬 Expert insight**
- Forward measure simplifies interest-rate derivatives by making forward prices martingales; this underpins the Libor Market Model and convexity adjustments.

---

### 🔬 Advanced Topics & Extensions: Numeraire Theory

#### Extension 1: General Numeraire Change Formula

For any tradeable positive asset N_t (the numeraire), there exists a unique measure ℚ^N such that:
```
X_t/N_t is a ℚ^N-martingale for all tradeable assets X_t
```

**Radon-Nikodym derivative:**
```
dℚ^N/dℚ = (N_T/N_0) / 𝔼^ℚ[N_T/N_0]
```

**Practical computation:**
1. Choose numeraire N_t (must be tradeable and positive)
2. Compute Radon-Nikodym derivative
3. Price as V_0 = N_0 · 𝔼^{ℚ^N}[V_T/N_T]

#### Extension 2: Libor Market Model (LMM)

The forward measure is the foundation of LMM, the industry standard for interest rate derivatives.

**Setup:**
- Forward Libor: L(t,T) = (1/Δ)·(P(t,T)/P(t,T+Δ) - 1)
- Under ℚ^{T+Δ}: L(t,T) is a martingale!

**Dynamics:**
```
dL(t,T) = σ(t,T) L(t,T) dW^{T+Δ}(t)
```

**Why this matters:**
- Caplets/Floorlets: Black's formula applies directly
- Swaptions: Approximations via swap measure
- Calibration: Market quotes → implied vols

**Connection to your exercise:**
Forward price S_t e^{(r-q)(T-t)} is martingale under ℚ^T, just like Libor is martingale under its natural measure.

#### Extension 3: Convexity Adjustments

When measuring stick ≠ payment date, convexity adjustments arise.

**Example: Libor-in-arrears**
- Standard: Libor set at T, paid at T+Δ (natural measure ℚ^{T+Δ})
- In-arrears: Libor set at T, paid at T (measure mismatch!)

**Adjustment formula:**
```
𝔼^ℚ^T[L(T,T)] = L(0,T) + Convexity Adjustment
CA ≈ ρ σ_L σ_P L(0,T) P(0,T) T
```

where:
- ρ = correlation(Libor, discount factor)
- σ_L = Libor volatility
- σ_P = discount factor volatility

**Magnitude:** Typically 1-5 bps, but can reach 10-20 bps for long tenors

#### Extension 4: Quanto Adjustments

When asset and currency differ, numeraire changes create quanto adjustments.

**Setup:**
- Asset S_t in currency 1 (e.g., EUR)
- Option pays in currency 2 (e.g., USD)
- Exchange rate: X_t (USD per EUR)

**Quanto forward:**
```
F_quanto = S_0 e^{(r_EUR - ρ σ_S σ_X)T}
```

where ρ = correlation(S, X). Here F_quanto is the strike K^f (in EUR units) that makes a contract paying `Q̄·(S_T − K^f)` USD at maturity worth zero today; equivalently, F_quanto = 𝔼^{ℚ_USD}[S_T], the expectation of the foreign stock price under the USD risk-neutral measure (see derivation below).

**Intuition (Girsanov drift under USD risk-neutral measure):**

Under the USD-RN measure ℚ_USD (USD money-market numeraire), the EUR-denominated stock S no longer drifts at its own foreign rate r_EUR; Girsanov adds a covariance-driven correction so that the dollar-denominated discounted value `e^{-r_USD t} · X_t · S_t` is a martingale. The adjusted drift of S under ℚ_USD is `δ = r_EUR − ρ σ_S σ_X`, so F_quanto = S_0 · e^{δT}.
- Positive correlation (ρ > 0): S and X tend to move together — S tends to be high when EUR is strong (high X), so a quanto contract (which strips out the X-translation) misses upside that ordinary FX-translated exposure would capture; the USD-RN drift drops by `ρ σ_S σ_X`, lowering F_quanto.
- Negative correlation (ρ < 0): S tends to be high when EUR is weak (low X) — the quanto investor effectively avoids buying EUR exposure on its bad days; the USD-RN drift increases by `|ρ| σ_S σ_X`, raising F_quanto.
- Zero correlation: F_quanto reduces to `S_0 e^{r_EUR T}`, the foreign-rate forward of S — the no-covariance benchmark.

**Connection to the FX-translated forward.** With FX exposure intact, the domestic-currency forward of the FX-translated stock `Ỹ_t = X_t · S_t` is `Ỹ_0 · e^{r_USD T} = X_0 · S_0 · e^{r_USD T}` (since `Ỹ` is a tradable USD asset). The quanto contract differs because the FX is fixed at Q̄ rather than floating, so the relevant expectation is `𝔼^{ℚ_USD}[S_T]` (the EUR-price expectation under ℚ_USD), not the FX-translated forward. Hull-style references sometimes quote a "quanto forward" of the form `S_0 e^{(r_USD − r_EUR − ρ σ_S σ_X)T}`; that quantity is the FX-forward-translated drift under ℚ_USD, applied to S, and corresponds to a different normalization convention than the K^f-strike definition used here.

**Real-world example:**
- Nikkei futures trading in Chicago (yen asset, dollar settlement)
- Quanto adjustment ≈ -50 to -100 bps (negative correlation JPY/USD vs Nikkei)

#### Extension 5: Siegel's Paradox

Numeraire changes are not symmetric! This creates arbitrage-like opportunities.

**Paradox:**
- 𝔼^ℚ[X_T] = X_0 e^{(r_USD - r_EUR)T} (USD numeraire)
- 𝔼^{ℚ*}[1/X_T] = (1/X_0) e^{(r_EUR - r_USD)T} (EUR numeraire)

**But:**
```
𝔼[1/X] ≠ 1/𝔼[X] when X is random!
```

**Resolution:**
- Both formulas are correct under their respective measures
- Jensen's inequality: 𝔼[1/X] > 1/𝔼[X] for random X
- No arbitrage because measures differ

**Practical implication:**
Currency futures have different prices when quoted in different currencies (after accounting for interest rate differentials).

#### Extension 6: Optimal Numeraire Choice

How to choose numeraire for a given problem?

**Rule 1: Payoff alignment**
- If payoff at time T: Use P(t,T) numeraire (forward measure)
- If payoff in asset S: Use S numeraire (stock measure)

**Rule 2: Martingale simplification**
- Choose numeraire to make the "difficult" process a martingale
- Example: Exchange option max(S^B - S^A, 0) → use S^A numeraire

**Rule 3: Volatility reduction**
- Relative price X_t/N_t may have lower volatility than X_t
- Lower vol → better convergence for Monte Carlo

**Example: Barrier option**
- Standard: Price under cash numeraire ℚ
- Better: Use barrier-crossing asset as numeraire
- Result: Barrier level becomes fixed at 1 (easier to simulate)

#### Extension 7: Reading List

**Foundational papers:**
- Geman et al. (1995): "Changes of Numeraire, Changes of Probability Measure and Option Pricing"
- Jamshidian (1997): "LIBOR and Swap Market Models and Measures"

**Textbook treatments:**
- Brigo & Mercurio (2006): Interest Rate Models, Ch 6-7 (LMM)
- Rebonato (2002): Modern Pricing of Interest-Rate Derivatives, Ch 4

**Practitioner guides:**
- Hunt & Kennedy (2004): Financial Derivatives in Theory and Practice, Ch 14
- Piterbarg (2010): "Funding beyond discounting: collateral agreements and derivatives pricing"

**Advanced topics:**
- Schönbucher (2003): Credit Derivatives Pricing Models, Ch 3 (survival measures)
- Hagan et al. (2002): "Managing Smile Risk" (SABR model with numeraire changes)

---

<a id="exercise-15-14"></a>
### Exercise 15.14: Margrabe Formula—Stock Numeraire Application

**Given:**
- S^A: σ_A = 25%
- S^B: σ_B = 30%
- Correlation: ρ = 0.6
- No dividends, T = 1

---

### 🌉 Bridging Intuition and Mathematics: Exchange Options

**The Intuitive Story:**
An exchange option gives you the right to swap one asset for another. Think of it as "I'll trade my Apple shares for Google shares if Google looks better at expiry." The key insight: by measuring everything in Apple shares (using stock numeraire), this becomes a simple call option on the ratio Google/Apple.

**Why Standard Black-Scholes Doesn't Apply:**

| Challenge | Why It's Hard | Solution |
|-----------|---------------|----------|
| Two risky assets | Black-Scholes assumes one risky + one riskless | Use stock numeraire |
| Correlation matters | Payoff depends on joint distribution | Effective volatility σ_eff |
| No strike price | Exchange at ratio 1:1 | Set K = 1 in relative price |
| No discounting? | Both assets are risky | Numeraire handles time value |

**The Key Transformation:**

**Original problem:**
```
Value max(S_T^B - S_T^A, 0) under cash numeraire ℚ
→ Need joint distribution of (S^A, S^B)
→ Correlation, drift rates, both matter
```

**After numeraire change to S^A:**
```
Value S_0^A · 𝔼^{ℚ^A}[max(Y_T - 1, 0)]
where Y_t = S_t^B/S_t^A (the relative price)
→ Y_t follows simple GBM under ℚ^A
→ Black-Scholes applies to Y with K=1!
```

**🎯 The Magic:**
- Measuring in units of Asset A makes the drift of A disappear
- Relative price Y = B/A has volatility σ_eff = √(σ_A² + σ_B² - 2ρσ_Aσ_B)
- Correlation ρ determines effective volatility (positive ρ reduces it, negative ρ amplifies it)

---

**a) Exchange Option Pricing**

**Exchange option payoff:** max(S_T^B - S_T^A, 0)

**Why standard Black-Scholes doesn't apply:**
1. **Two underlying assets:** Not a single asset option
2. **Correlation dependence:** Payoff depends on both assets' joint distribution
3. **No risk-free rate appears:** the natural numeraire is one of the risky assets (S^A), so discounting is absorbed into the numeraire and the risk-free rate r drops out of the pricing formula entirely (this is a feature of the stock-numeraire change, not of the two assets having the "same return")

**b) Stock Numeraire Approach**

**Under S^A numeraire, relative price Y_t = S_t^B/S_t^A is a martingale.**

**Dynamics of Y_t:**
dY_t = Y_t(σ_B dW_B - σ_A dW_A)
dY_t = Y_t√(σ_A² + σ_B² - 2ρσ_Aσ_B) dW

**Where W is a new Brownian motion.**

**c) Effective Volatility**

**Formula:** σ_eff = √(σ_A² + σ_B² - 2ρσ_Aσ_B)

**Calculation:**
σ_eff = √(0.25² + 0.30² - 2(0.6)(0.25)(0.30))
σ_eff = √(0.0625 + 0.09 - 0.09)
σ_eff = √0.0625 = 0.25 = 25%

**d) Margrabe's Formula**

**For exchange option max(S_T^B - S_T^A, 0):**

**Margrabe formula:**
V_0 = S_0^B N(d_1) - S_0^A N(d_2)

**Where:**
d_1 = [ln(S_0^B/S_0^A) + σ_eff²T/2]/(σ_eff√T)
d_2 = d_1 - σ_eff√T

**e) Why r Doesn't Appear**

**Under stock numeraire:**
- Both S^A and S^B earn the same expected return
- The risk-free rate cancels out in the relative pricing
- Only the volatility difference matters

**Mathematical explanation:**
- Under ℚ^A: S^B/S^A is a martingale
- No discounting needed (numeraire handles time value)
- Only volatility structure determines the price

**💡 Answer:** σ_eff ≈ 25%; Margrabe gives closed form analogous to BS with σ→σ_eff, K=0 effectively

**💡 Intuition**
- With stock A as the ruler, the relative price Y_t = S_t^B/S_t^A is the only thing that matters. We’re valuing a call on Y with strike 1.
- Correlation determines how volatile the ratio is: high positive ρ dampens σ_eff; negative ρ amplifies it.

**🧪 Try It (micro-example)**
- Let S₀^A = 100, S₀^B = 100, σ_A = 20%, σ_B = 20%, ρ = 1. Compute σ_eff = 0 and confirm value collapses to max(S_T^B/S_T^A − 1, 0) ≈ 0.
- Now set ρ = −1 with equal vols; show σ_eff doubles to 40% and option value increases.

**🔬 Expert insight**
- Exchange options naturally lead to pricing in units of one asset. This perspective generalizes to quanto and cross-currency options where numeraire and measure selection control drift terms.

---

### 🔬 Advanced Topics & Extensions: Exchange Options & Beyond

#### Extension 1: Margrabe Formula Derivation

The full derivation reveals beautiful symmetry:

**Under stock numeraire ℚ^A:**
```
Y_t = S_t^B / S_t^A is a martingale
dY_t = Y_t · σ_eff · dW^A(t)
where σ_eff² = σ_A² + σ_B² - 2ρσ_Aσ_B
```

**Terminal distribution:**
```
Y_T = Y_0 exp(-σ_eff²T/2 + σ_eff√T Z)
where Z ~ N(0,1)
```

**Exchange option value:**
```
V_0 = S_0^A · 𝔼^{ℚ^A}[max(Y_T - 1, 0)]
    = S_0^A · [Y_0 N(d_1) - N(d_2)]
    = S_0^B N(d_1) - S_0^A N(d_2)
```

where:
```
d_1 = [ln(S_0^B/S_0^A) + σ_eff²T/2] / (σ_eff√T)
d_2 = d_1 - σ_eff√T
```

**Notice:** Looks exactly like Black-Scholes with S = S^B, K = S^A, r = 0, q = 0!

#### Extension 2: Correlation Effects

Correlation ρ has profound impact on effective volatility:

**Case 1: Perfect correlation (ρ = 1)**
```
σ_eff = √(σ_A² + σ_B² - 2σ_Aσ_B) = |σ_B - σ_A|
```
- If σ_A = σ_B: σ_eff = 0 → ratio is deterministic!
- Exchange option worth max(S_0^B - S_0^A, 0) (no time value)

**Case 2: No correlation (ρ = 0)**
```
σ_eff = √(σ_A² + σ_B²)
```
- Volatilities add in quadrature (like independent Brownian motions)

**Case 3: Perfect negative correlation (ρ = -1)**
```
σ_eff = σ_A + σ_B
```
- Maximum effective volatility (assets move in opposite directions)
- Exchange option most valuable

**Real-world examples:**
- Equity pairs (AAPL vs MSFT): ρ ≈ 0.6-0.8 → moderate σ_eff
- Stock vs bond: ρ ≈ -0.2 to +0.2 → near-independent
- Gold vs Gold ETF: ρ ≈ 0.99 → very low σ_eff

#### Extension 3: Applications in Practice

**Application 1: Merger arbitrage**
- Target stock T, Acquirer stock A
- Deal: Exchange T shares for A shares (fixed ratio R)
- Value: R · Margrabe(S^A, S^T) (right to exchange)
- Risk: Deal breaks → spread widens

**Application 2: Fund performance fees**
- Manager gets max(Fund - Benchmark, 0) × fee%
- This is an exchange option! (fund vs benchmark)
- Margrabe formula values the fee structure
- Higher tracking error (lower ρ) → higher fee value

**Application 3: Quality spread options (credit)**
- Corporate bond C, Treasury bond T
- Payoff: max(Yield_C - Yield_T - K, 0)
- Model credit spread as ratio C/T
- Margrabe-like formula for spread options

**Application 4: Outperformance options**
- Payoff: max(S^B/S^A - K, 0) (relative performance)
- Popular in structured products
- Margrabe with K > 1 (strike in ratio terms)

#### Extension 4: Multi-Asset Extensions

Margrabe generalizes to N assets:

**Rainbow options:**
- Max(S¹, S², ..., S^N): Call on the best of N assets
- Min(S¹, S², ..., S^N): Call on the worst of N assets
- No closed form, but numeraire tricks help

**Basket options:**
- Payoff on weighted average: max(Σw_i S^i - K, 0)
- Moment matching: Approximate basket as single asset
- Kirk's approximation (1995): Extends Margrabe to basket vs fixed strike

**Spread options:**
- max(S¹ - S² - K, 0): Exchange with fixed strike K
- Kirk's approximation:
  ```
  σ_eff ≈ √(σ₁² - 2ρσ₁σ₂(S₂/(S₂+K)) + (σ₂S₂/(S₂+K))²)
  ```
- Common in commodity markets (crack spread, spark spread)

#### Extension 5: Stochastic Volatility and Jumps

Standard Margrabe assumes constant volatilities. Reality is messier:

**Stochastic volatility:**
- Each asset has its own vol process: dσ_i = ... (Heston, SABR, etc.)
- Correlation structure: ρ_{S₁,S₂}, ρ_{S₁,σ₁}, ρ_{S₂,σ₂}, ρ_{σ₁,σ₂}
- Typically 6 correlations to specify!
- Solution: Monte Carlo or PDE methods

**Jump diffusions:**
- Assets can jump together (systematic risk) or independently (idiosyncratic)
- Jump correlation ≠ diffusion correlation
- Example: Earnings announcements (idiosyncratic jumps)
- Margrabe formula still holds if jumps are "self-scaling" (rare)

**Skew effects:**
- OTM exchange options trade at different implied vols than ATM
- Market prices embed volatility smile/skew
- Calibrate local volatility or stochastic vol models to match market

#### Extension 6: Dividends and Carry Costs

With dividends/carry, forward prices differ:

**Continuous dividends:**
```
F_0^A = S_0^A e^{-q_A T}
F_0^B = S_0^B e^{-q_B T}
```

Note: in the Margrabe formulation, stock A acts as the numeraire, which normalizes the money-market rate r out of the pricing problem entirely — so the relevant "forward" here is the dividend-discounted spot, not the cash-numeraire forward `S_0 e^{(r − q)T}`. The latter is what you would see under standard risk-neutral (cash-numeraire) pricing of a single asset against a strike, but Margrabe prices stock-against-stock, so r cancels.

**Margrabe formula modified:**
```
V_0 = S_0^B e^{-q_B T} N(d_1) - S_0^A e^{-q_A T} N(d_2)
```

**Effective volatility unchanged:**
```
σ_eff = √(σ_A² + σ_B² - 2ρσ_Aσ_B)
```

**d₁, d₂ formulas:**
```
d_1 = [ln(F_0^B/F_0^A) + σ_eff²T/2] / (σ_eff√T)
d_2 = d_1 - σ_eff√T
```

**Application:** Commodity spread options (oil vs gas, different storage costs)

#### Extension 7: Cross-Currency Exchange Options

When assets trade in different currencies:

**Setup:**
- Asset A in USD: S^A (USD)
- Asset B in EUR: S^B (EUR)
- Exchange rate: X (USD per EUR)

**Payoff in USD:**
```
max(X_T S_T^B - S_T^A, 0)
```

**This is 3-asset problem:**
- Need correlations: ρ_{AB}, ρ_{AX}, ρ_{BX}
- Effective volatility:
  ```
  σ_eff² = σ_A² + σ_B² + σ_X² - 2ρ_{AB}σ_Aσ_B 
          - 2ρ_{AX}σ_Aσ_X + 2ρ_{BX}σ_Bσ_X
  ```

**Practical note:** Currency correlation matters! USD assets vs EUR assets have built-in FX exposure.

#### Extension 8: Numerical Methods Comparison

When closed forms don't exist, compare methods:

| Method | Accuracy | Speed | Flexibility |
|--------|----------|-------|-------------|
| Margrabe (closed form) | Exact | Instant | 2 assets, GBM only |
| Monte Carlo | Good (√N) | Slow | Any process, any payoff |
| PDE (finite difference) | Very good | Medium | Up to 3-4 dimensions |
| Fourier methods | Excellent | Fast | Affine processes |
| Kirk approximation | ~1% error | Instant | Spread options |

**Recommendation:**
- 2 assets + GBM → Margrabe
- 2 assets + stoch vol → Fourier or MC
- 3+ assets → MC or approximation
- Path-dependent → MC

#### Extension 9: Reading List

**Original papers:**
- Margrabe (1978): "The Value of an Option to Exchange One Asset for Another"
- Kirk (1995): "Correlation in the Energy Markets" (spread option approximation)
- Carmona & Durrleman (2003): "Pricing and Hedging Spread Options"

**Textbook treatments:**
- Haug (2007): Complete Guide to Option Pricing Formulas, Ch 7
- Brigo & Mercurio (2006): Interest Rate Models, Ch 13 (spread options)
- Zhang (1998): "Pricing and Hedging American Options Analytically" (American exchange)

**Practitioner papers:**
- Deng, Johnson & Sogomonian (2001): "Exotic Electricity Options" (spark spread)
- Bjerksund & Stensland (2006): "Closed Form Spread Option Valuation"
- Alexander & Venkatramanan (2012): "Analytic Approximations for Multi-Asset Options"

**Advanced topics:**
- Hurd & Zhou (2010): "A Fourier Transform Method for Spread Option Pricing" (stoch vol)
- Caldana & Fusai (2013): "A General Closed-Form Spread Option Pricing Formula" (Lévy)
- Bates (2006): "Maximum Likelihood Estimation of Latent Affine Processes" (calibration)

---

## Section 15.5: Incomplete Markets & Pricing Bounds

<a id="exercise-15-15"></a>
### Exercise 15.15: Multiple EMMs and Price Ranges

**Given:**
- Jump-diffusion model: dS = (r-λk)S dt + σS dW + (J-1)S dN
- Parameters: S_0 = 100, r = 3%, T = 1, mean jump = -5%
- Jump intensity range: λ ∈ [0.05, 0.15]

---

### 🌉 Bridging Intuition and Mathematics: Incomplete Markets

**The Intuitive Story:**
Imagine you're trying to replicate a digital option that pays if a stock jumps. You have two trading tools: the stock (hedges smooth price changes) and the bond (hedges time value). But jumps are sudden, discrete events—you can't perfectly hedge them by continuously trading! This gap between risks and hedge instruments creates market incompleteness.

**Complete vs Incomplete Markets:**

| Feature | Complete Market | Incomplete Market |
|---------|----------------|-------------------|
| **Hedge instruments** | Enough to span all risks | Missing instruments for some risks |
| **EMM uniqueness** | Unique ℚ | Many valid ℚ |
| **Pricing result** | Single price | Price range [V_min, V_max] |
| **Example** | GBM (1 stock hedges 1 BM) | Jump-diffusion (stock can't hedge jumps) |
| **Practical approach** | Black-Scholes formula | Bounds + calibration |

**Why Incompleteness Arises:**

**Mathematical criterion:**
```
Market incomplete ⟺ # risk sources > # tradeable assets
```

**In our jump-diffusion:**
- **2 risk sources:** W (Brownian motion), N (Poisson jumps)
- **2 assets:** Stock, Bond
- **Problem:** Stock hedges W, bond hedges time, but **nothing hedges N**!

**The Key Question:**
If we can't perfectly hedge, what's the "fair" price?

**Answer:** There is no single fair price! Instead:
```
V_sub ≤ V_true ≤ V_super
```

where:
- **V_sub:** Maximum seller would accept (sub-replication bound)
- **V_super:** Minimum buyer would pay (super-replication bound)
- Any price in [V_sub, V_super] is arbitrage-free

**🎯 Practical Workflow:**
1. **Identify unhedgeable risks** (jumps, stochastic vol, etc.)
2. **Parameterize EMM family** (sweep λ in [λ_min, λ_max])
3. **Compute price bounds** (min/max over parameter range)
4. **Calibrate to market** (narrow bounds using liquid option prices)
5. **Report range** (acknowledge model uncertainty honestly)

---

**a) Why Market is Incomplete**

**Risk sources:**
- W (diffusion): can be hedged with stock
- N (jumps): cannot be hedged with stock + bond

**Incompleteness:**
- 2 tradeable assets (stock, bond)
- 2 independent risk sources (W, N)
- But jumps are not hedgeable with continuous trading
- Need jump instruments (options) for completeness

**b) Plausible Range Under ℚ**

**Physical vs Risk-Neutral Jump Intensity:**
- Physical λ^ℙ: estimated from historical data
- Risk-neutral λ^ℚ: calibrated to market option prices
- Typically: λ^ℚ > λ^ℙ (jump risk premium)

**Range λ ∈ [0.05, 0.15] represents:**
- Conservative estimate: λ^ℚ = 0.05
- Aggressive estimate: λ^ℚ = 0.15
- Market-calibrated range

**c) Binary Option Pricing**

**Binary option payoff:** 100 × 𝟙{N_T ≥ 1}

**Under ℚ_λ:**
ℙ^ℚ(N_T ≥ 1) = 1 - e^(-λT) = 1 - e^(-λ)

**Price:**
V(λ) = 100 e^(-rT)(1 - e^(-λ))
V(λ) = 100 e^(-0.03)(1 - e^(-λ))
V(λ) = 97.05(1 - e^(-λ))

**d) Price Range Calculation**

**V(λ = 0.05):**
V(0.05) = 97.05(1 - e^(-0.05)) = 97.05(1 - 0.9512) = 97.05(0.0488) = 4.73

**V(λ = 0.15):**
V(0.15) = 97.05(1 - e^(-0.15)) = 97.05(1 - 0.8607) = 97.05(0.1393) = 13.52

**Price range:**
[V_min, V_max] = [4.73, 13.52]

**Midpoint:**
(4.73 + 13.52)/2 = 9.125

**Is midpoint = (min+max)/2?**
No. V(λ) = 97.05(1 − e^{−λ}) is concave, not linear. The arithmetic midpoint 9.125 is just the average of endpoint prices; at the parameter midpoint λ=0.10 we get V(0.10) ≈ 97.05(1 − e^{−0.10}) ≈ 9.24, which is larger than 9.125.

**e) Market Calibration**

**How market option prices narrow λ:**
1. **OTM puts are jump-sensitive:** Higher λ → higher put prices
2. **Calibration process:** Find λ* minimizing squared error
3. **Weighted by liquidity:** More weight to liquid strikes
4. **Time series:** Use multiple maturities for stability

**💡 Answer:** V(λ=0.05) ≈ USD 4.73, V(λ=0.15) ≈ USD 13.52; range ≈ [USD 4.73, USD 13.52]; wide range reflects model risk

**💡 Intuition**
- New risk sources (jumps) without new hedge instruments create many valid pricing measures (EMMs), hence ranges not points.

**⚠️ Common pitfalls**
- Treating λ^ℙ as λ^ℚ: jump risk premia typically push λ^ℚ higher.
- Assuming linearity beyond this digital: most jump-sensitive payoffs lead to nonlinear parameter effects.

**🧪 Try It**
- Vary T to see how the binary price range widens with horizon.
- Hold λ fixed and change jump mean from −5% to −10%: observe larger digital prices.

---

<a id="exercise-15-16"></a>
### Exercise 15.16: Super-Replication Cost

**Given:**
- Bond: (1.05, 1.05, 1.05, 1.05), costs 1.00
- Stock: (80, 100, 120, 140), costs 100
- Derivative X: (10, 5, 15, 8)

**a) Why Market is Incomplete**

**Dimension analysis:**
- 4 states (Recession, Normal, Good, Boom)
- 2 assets (bond, stock)
- 2 < 4 → incomplete market

**Mathematical proof:**
- Payoff matrix has rank 2
- Need 4 independent assets to span 4-dimensional payoff space
- Only 2 assets available

**b) Super-Replication Setup**

**Find minimum V_0 such that strategy (α, β) satisfies:**
αS + βB ≥ X in all states

**Constraints:**
- State 1: α(80) + β(1.05) ≥ 10
- State 2: α(100) + β(1.05) ≥ 5
- State 3: α(120) + β(1.05) ≥ 15
- State 4: α(140) + β(1.05) ≥ 8

**Objective:**
Minimize V_0 = α(100) + β(1.00)

**c) Sub-Replication**

**Find maximum V_0 such that strategy satisfies:**
αS + βB ≤ X in all states

**Constraints:**
- State 1: α(80) + β(1.05) ≤ 10
- State 2: α(100) + β(1.05) ≤ 5
- State 3: α(120) + β(1.05) ≤ 15
- State 4: α(140) + β(1.05) ≤ 8

**d) Linear Program Formulation**

**Super-replication LP:**
```
Minimize: V_0 = 100α + 1.00β
Subject to: 80α + 1.05β ≥ 10
           100α + 1.05β ≥ 5
           120α + 1.05β ≥ 15
           140α + 1.05β ≥ 8
           α, β unrestricted
```

**Sub-replication LP:**
```
Maximize: V_0 = 100α + 1.00β
Subject to: 80α + 1.05β ≤ 10
           100α + 1.05β ≤ 5
           120α + 1.05β ≤ 15
           140α + 1.05β ≤ 8
           α, β unrestricted
```

**e) Solution Analysis**

**Using scipy.optimize.linprog (or analytic envelope analysis):**

**Super-replication solution (minimum-cost dominating portfolio):**
- α = 0.125, β = 0.00
- V_super = 100α + β = 12.50
- Binding constraints: States 1 and 3

**Sub-replication solution (maximum-value dominated portfolio):**
- α = 0.075, β = -2.381
- V_sub = 100α + β ≈ 7.50 − 2.381 = 5.12
- Binding constraints: States 2 and 4

**Pricing interval:**
V_sub ≤ V ≤ V_super
5.12 ≤ V ≤ 12.50

**💡 Answer:** V_sub ≈ 5.12, V_super = 12.50; pricing interval [5.12, 12.50]

**💡 Intuition**
- Super-replication is a worst-case hedge: you over-hedge in every state, so cost is an upper price bound. Sub-replication is the mirror lower bound.

**🗺️ Quick workflow**
1) Write linear constraints state-by-state.
2) Choose objective (min cost for super; max value for sub).
3) Inspect which constraints bind to build economic intuition about where the derivative is hardest to cover.

**🧪 Try It**
- Add a third asset with payoff vector linearly independent of the first two. Re-run and observe interval collapse (toward completeness).

---

<a id="exercise-15-17"></a>
### Exercise 15.17: Utility-Based Pricing—CARA

**Given:**
- CARA utility: U(x) = -e^(-γx)
- Risk aversion: γ = 0.01
- Wealth: W_0 = USD 10,000

**a) Indifference Price Definition**

**Indifference price π satisfies:**
𝔼[U(W_0)] = 𝔼[U(W_0 - π + X_T)]

**For CARA utility:**
U(W_0) = -e^(-γW_0) = -e^(-0.01×10000) = -e^(-100)

**Indifference condition:**
-e^(-100) = 𝔼[-e^(-γ(W_0 - π + X_T))]
e^(-100) = 𝔼[e^(-γ(W_0 - π + X_T))]
e^(-100) = e^(-γ(W_0 - π)) 𝔼[e^(-γX_T)]

**Taking logs:**
-100 = -γ(W_0 - π) + ln(𝔼[e^(-γX_T)])
-100 = -0.01(10000 - π) + ln(𝔼[e^(-0.01X_T)])
-100 = -100 + 0.01π + ln(𝔼[e^(-0.01X_T)])
0 = 0.01π + ln(𝔼[e^(-0.01X_T)])

**Therefore:**
π = -100 ln(𝔼[e^(-0.01X_T)])

**b) Certainty-Equivalent Approximation**

**For small γX_T, Taylor expansion:**
e^(-γX_T) ≈ 1 - γX_T + (γX_T)²/2

**Taking expectation:**
𝔼[e^(-γX_T)] ≈ 1 - γ𝔼[X_T] + γ²𝔼[X_T²]/2
𝔼[e^(-γX_T)] ≈ 1 - γ𝔼[X_T] + γ²(Var(X_T) + 𝔼[X_T]²)/2

**For small γ, expand the log to second order in γ (using ln(1+x) ≈ x − x²/2):**
Let x = −γ𝔼[X_T] + γ²𝔼[X_T²]/2. Then to order γ²:
ln(𝔼[e^(-γX_T)]) ≈ x − x²/2
                  ≈ −γ𝔼[X_T] + γ²𝔼[X_T²]/2 − γ²𝔼[X_T]²/2
                  = −γ𝔼[X_T] + (γ²/2)(𝔼[X_T²] − 𝔼[X_T]²)
                  = −γ𝔼[X_T] + (γ²/2) Var(X_T)

**Therefore (using 100 = 1/γ since γ=0.01):**
π ≈ −(1/γ) × (−γ𝔼[X_T] + (γ²/2) Var(X_T))
π ≈ 𝔼[X_T] − (γ/2) Var(X_T)

**c) Binary Option Example**

**Given:** X_T = 100 with prob 0.6, X_T = 0 with prob 0.4

**Risk-neutral price:**
𝔼[X_T] = 0.6(100) + 0.4(0) = 60

**Utility-based price:**
π = 60 - (0.01/2)Var(X_T)
Var(X_T) = 0.6(100-60)² + 0.4(0-60)² = 0.6(1600) + 0.4(3600) = 960 + 1440 = 2400
π = 60 - (0.005)(2400) = 60 - 12 = 48

**d) Comparison to Super-Replication**

**Super-replication bound:** V_super ≥ V ≥ V_sub

**Utility-based price lies within bounds because:**
1. **V_sub ≤ π ≤ V_super** (by no-arbitrage combined with the agent's risk-aversion: π must lie in the no-arbitrage interval since any price outside [V_sub, V_super] permits a riskless gain against this agent)
2. **Risk aversion:** π < 𝔼[X_T] (demands discount for risk)
3. **Unhedgeable risk:** Agent requires compensation for bearing unhedgeable risk

**e) Sensitivity to Risk Aversion**

**Higher γ (more risk-averse):**
- Larger discount: π = 𝔼[X_T] - (γ/2)Var(X_T)
- Lower bid price for risky payoffs
- More conservative pricing

**Lower γ (less risk-averse):**
- Smaller discount
- Higher bid price
- Closer to risk-neutral pricing

**💡 Answer:** π ≈ USD 48 < USD 60 (risk-neutral); agent demands discount for unhedgeable risk

**💡 Intuition**
- CARA utility trades off mean for variance at a constant dollar rate. Indifference price ≈ expected payoff − risk penalty.

**🧮 Bridge formula**
- π ≈ 𝔼[X_T] − (γ/2)Var(X_T) shows how risk aversion γ scales variance into dollars.

**🧪 Try It**
- Double γ to 0.02 and recompute π for the binary payoff; compare to super-replication bounds from Exercise 15.16.

**🔬 Expert insight**
- For Gaussian X_T, CARA yields closed-form certainty equivalents; for non-Gaussian, cumulant expansions connect higher moments to the risk adjustment.

---

### 🔬 Advanced Topics & Extensions: Incomplete Markets Theory

#### Extension 1: Fundamental Theorem of Asset Pricing (FTAP) in Incomplete Markets

**Second Fundamental Theorem (FTAP-II):**
```
Market is complete ⟺ EMM is unique
```

**Implications for incomplete markets:**
- Multiple EMMs exist: ℚ¹, ℚ², ..., ℚⁿ
- Each ℚⁱ gives different price: Vⁱ = e^(-rT)𝔼^{ℚⁱ}[X_T]
- All prices in convex hull are arbitrage-free
- **No-arbitrage ≠ unique price**

**Geometric interpretation:**
- Complete markets: Asset span = state space (full rank)
- Incomplete markets: Asset span ⊂ state space (rank deficient)
- Missing dimensions = unhedgeable risks

#### Extension 2: Good-Deal Bounds

Relaxing no-arbitrage to "no good deals" tightens bounds:

**Sharpe ratio constraint:**
```
|θ(ℚ)| ≤ θ_max
where θ(ℚ) = market price of risk under ℚ
```

**Why this helps:**
- Pure no-arbitrage: θ can be anything → wide bounds
- Good-deal: |θ| ≤ 0.5 (realistic risk premium) → tighter bounds

**Cochrane & Saa-Requejo (2000) bounds:**
```
V_min = inf{𝔼^ℚ[e^(-rT)X_T] : |θ(ℚ)| ≤ θ_max}
V_max = sup{𝔼^ℚ[e^(-rT)X_T] : |θ(ℚ)| ≤ θ_max}
```

**Example:**
- Jump intensity λ ∈ [0, ∞] (no-arbitrage only) → Very wide bounds
- Sharpe ratio |θ| ≤ 0.5 → λ ∈ [0.05, 0.25] → Narrower bounds

#### Extension 3: Utility Indifference Pricing Theory

Rigorous framework for utility-based pricing:

**Setup:**
- Agent with utility U(w)
- Initial wealth W_0
- Wants to price derivative X_T

**Indifference price π:**
```
sup_{θ ∈ Θ} 𝔼[U(W_0 + ∫θ·dS)] = 
sup_{θ ∈ Θ} 𝔼[U(W_0 - π + X_T + ∫θ·dS)]
```

**For exponential utility U(w) = -e^(-γw) (buyer's indifference price for receiving X_T, consistent with section (a) above):**
```
π = −(1/γ) ln(𝔼[e^{−γX_T}])
```

The seller (writer) of the same claim demands `π^seller = (1/γ) ln(𝔼[e^{γX_T}])` instead; the two coincide only when X_T is degenerate. In what follows we use the buyer's convention.

**Key properties:**
1. **Monotonicity:** X ≥ Y ⟹ π(X) ≥ π(Y)
2. **Translation invariance:** π(X + c) = π(X) + ce^(-rT)
3. **Subadditivity:** π(X+Y) ≤ π(X) + π(Y) (diversification benefit)
4. **Collapses to ℚ-price when complete:** π = e^(-rT)𝔼^ℚ[X_T]

**Davis (1997) expansion (small claims):**
```
π ≈ 𝔼^ℚ*[e^(-rT)X_T] - (γ/2)Var^ℚ*(e^(-rT)X_T)
where ℚ* = minimal martingale measure
```

#### Extension 4: Föllmer-Schweizer Hedging

When perfect replication impossible, minimize quadratic hedging error:

**Mean-variance hedging:**
```
min_θ 𝔼[(X_T - (V_0 + ∫θ·dS))²]
```

**Optimal hedge:**
- **Price:** V_0 = 𝔼^ℚ*[e^(-rT)X_T] (minimal martingale measure)
- **Strategy:** θ_t = ∂V_t/∂S_t (like Delta, but approximate)

**Residual risk:**
```
R² = 𝔼[(X_T - (V_0 + ∫θ*·dS))²] > 0
```

**Interpretation:**
- ℚ* chosen to minimize variance of hedging error
- Not necessarily arbitrage-free for all payoffs
- Good when hedging > pricing

#### Extension 5: Calibration Techniques for Incomplete Models

How to narrow λ range using market data:

**Method 1: OTM put calibration**
- OTM puts highly sensitive to jump risk
- Match model prices to market for strikes K < S_0
- Minimize weighted squared error:
  ```
  λ* = argmin Σ w_K (P_model(K, λ) - P_market(K))²
  ```

**Method 2: Implied jump intensity**
- Variance swap rate ≈ integrated variance + jump contribution
- Separate diffusion vol (from ATM options) and jump vol (from variance swap)
- Back out implied λ

**Method 3: Time series + option-implied**
- Historical jumps from stock returns → λ^ℙ
- Risk premium adjustment → λ^ℚ = λ^ℙ + λ_risk_premium
- Calibrate λ_risk_premium to option smile

**Method 4: Cross-sectional consistency**
- Calibrate to entire smile surface (strikes × maturities)
- Penalize jumps to avoid overfitting:
  ```
  min ||P_model - P_market||² + α·λ  (Tikhonov regularization)
  ```

#### Extension 6: Stochastic Volatility as Incompleteness

Heston model is incomplete even without jumps:

**Model:**
```
dS_t = rS_t dt + √v_t S_t dW₁
dv_t = κ(θ - v_t)dt + ξ√v_t dW₂
dW₁·dW₂ = ρ dt
```

**Incompleteness:**
- 2 risk sources: (W₁, W₂)
- 1 tradeable asset: stock (hedges W₁ only)
- **Volatility risk W₂ is unhedgeable**

**EMM family:**
Specify market price of vol risk λ_v → unique ℚ_λ

**Pricing implications:**
- Vanilla options: Wide range of prices for different λ_v
- Variance swaps: Very sensitive to λ_v
- In practice: Calibrate λ_v to match liquid option smile

**Connection to jumps:**
- Large jumps ≈ sudden vol spikes
- Stoch vol can approximate jump effects
- Combined models (SVJ) even more incomplete

#### Extension 7: Practical Pricing in Incomplete Markets

What do practitioners actually do?

**Approach 1: Pick a "reasonable" EMM**
- Methods: Minimum entropy, minimum variance, market calibration
- Acknowledge: This is one choice among many
- Report: Sensitivity to EMM choice (stress tests)

**Approach 2: Report bounds**
- Super-replication: Worst-case hedge cost
- Sub-replication: Best-case hedge revenue
- Utility indifference: Personalized price
- Good-deal bounds: Economically plausible range

**Approach 3: "Complete" the market**
- Trade volatility swaps, variance swaps → hedge vol risk
- Trade jump-sensitive OTM options → hedge jump risk
- Dynamically complete: Add instruments until market approximately complete

**Approach 4: Model combination**
- Price under multiple models (BS, Heston, SVJ, etc.)
- Weight by calibration fit + parsimony
- Report: Model-averaged price ± model risk

**Industry practice (sell-side):**
- Price at "mid-EMM" from calibration
- Widen bid-ask to reflect model uncertainty
- Reserve capital for unhedgeable risks

**Industry practice (buy-side):**
- Utility-based pricing for exotic books
- Mark-to-model with conservative assumptions
- Stress test across EMM family

#### Extension 8: Real-World Examples of Incompleteness

**Example 1: Credit default swaps (CDS)**
- Default is a jump (Poisson intensity λ)
- No "default bond" to trade → incomplete
- Solution: Calibrate λ to CDS spreads across seniority

**Example 2: VIX options**
- Payoff on realized vol (unhedgeable with stock alone)
- VIX futures help, but basis risk remains
- Variance swaps provide better hedge

**Example 3: Structured credit (CDOs)**
- Tranche payoffs depend on correlation (unobservable)
- Correlation skew: Equity vs mezzanine vs senior
- Solution: Base correlation curve from market quotes

**Example 4: Longevity risk**
- Pension liabilities depend on mortality (unhedgeable)
- Life settlements market thin
- Solution: Securitization (longevity bonds) emerging

**Example 5: Climate risk**
- Cat bonds, weather derivatives
- No "climate stock" to hedge
- Solution: Index-based contracts (HDD/CDD)

#### Extension 9: Theoretical Developments

**Key papers:**
- Kramkov & Schachermayer (1999): "The Asymptotic Elasticity of Utility Functions and Optimal Investment in Incomplete Markets"
- Delbaen & Schachermayer (2006): "The Mathematics of Arbitrage" (book) - comprehensive treatment
- Becherer (2003): "Rational Hedging and Valuation of Integrated Risks under Constant Absolute Risk Aversion"

**Open problems:**
- Optimal exercise boundaries for American options in incomplete markets
- Model selection criteria beyond calibration fit
- Dynamic completeness: When can options complete the market?

**Recent trends:**
- Machine learning for model-free bounds
- Robust pricing (worst-case over model misspecification)
- Agent-based models (endogenous incompleteness)

#### Extension 10: Reading List

**Foundational books:**
- Föllmer & Schied (2011): Stochastic Finance, Ch 5 (incomplete markets, utility pricing)
- Delbaen & Schachermayer (2006): The Mathematics of Arbitrage (rigorous FTAP)
- Pliska (1997): Introduction to Mathematical Finance, Ch 4 (discrete incomplete markets)

**Practitioner guides:**
- Cont & Tankov (2004): Financial Modelling with Jump Processes, Ch 12 (incomplete market pricing)
- Björk (2009): Arbitrage Theory, Ch 18-19 (stochastic volatility, incompleteness)

**Advanced research:**
- Henderson & Hobson (2004): "Utility Indifference Pricing - An Overview"
- Carmona (2009): Indifference Pricing: Theory and Applications (edited volume)
- Schweizer (2001): "A Guided Tour through Quadratic Hedging Approaches" (survey)

**Empirical studies:**
- Bakshi, Cao & Chen (1997): "Empirical Performance of Alternative Option Pricing Models"
- Eraker, Johannes & Polson (2003): "The Impact of Jumps in Volatility and Returns"
- Carr & Wu (2004): "Time-Changed Lévy Processes and Option Pricing" (calibration)

---

## Section 15.6: Practice and Reality—Validation & Model Selection

<a id="exercise-15-18"></a>
### Exercise 15.18: Static Arbitrage Checks—Butterfly and Box

**Given:**
- SPX option chain, T = 30 days
- Strikes: K ∈ {5,800, 5,850, 5,900}
- Calls: C(5800) = 96.10, C(5850) = 70.55, C(5900) = 48.65
- Puts: P(5800) = 38.90, P(5850) = 63.15, P(5900) = 91.80
- Spot: S = 5,850.50, r = 4.75%, q = 2.1%

**a) Butterfly Spread Analysis**

**Call butterfly (K-Δ, K, K+Δ) where Δ = 50:**
- Buy 1×C(5800) = 96.10
- Sell 2×C(5850) = 2×70.55 = 141.10
- Buy 1×C(5900) = 48.65
- **Cost**: 96.10 - 141.10 + 48.65 = 3.65

**Must be ≥ 0:** 3.65 > 0 ✓

**Put butterfly:**
- Buy 1×P(5800) = 38.90
- Sell 2×P(5850) = 2×63.15 = 126.30
- Buy 1×P(5900) = 91.80
- **Cost**: 38.90 - 126.30 + 91.80 = 4.40

**Must be ≥ 0:** 4.40 > 0 ✓

**b) Calendar Spread Check**

**Time-value monotonicity:** C_30d ≤ C_60d (holds for American calls in general; for European calls on a continuously-dividend-paying asset it holds when r ≥ q, as in this exercise where r = 4.75% > q = 2.1%; European calls with q > r need not be monotone in T)

**If 60-day data available:**
- C_30d(5850) = 70.55
- C_60d(5850) should be > 70.55

**Reasoning:** More time = more optionality = higher price

**c) Box Spread Analysis**

**Box spread formula:**
(C(K₁) - P(K₁)) - (C(K₂) - P(K₂)) = (K₂ - K₁)e^(-rT)

**Using K₁ = 5,800, K₂ = 5,900:**

**LHS calculation:**
- C(5800) - P(5800) = 96.10 - 38.90 = 57.20
- C(5900) - P(5900) = 48.65 - 91.80 = -43.15
- LHS = 57.20 - (-43.15) = 100.35

**RHS calculation:**
- K₂ - K₁ = 5,900 - 5,800 = 100
- e^(-rT) = e^(-0.0475×30/365) = e^(-0.0039) = 0.9961
- RHS = 100(0.9961) = 99.61

**Difference:**
100.35 - 99.61 = 0.74

**Implied rate:**
- LHS = (K₂ - K₁)e^(-r_implied T)
- 100.35 = 100e^(-r_implied × 30/365)
- r_implied = -365/30 × ln(100.35/100) ≈ -0.0426 (≈ -4.26% annualized)

**This gives r_implied ≈ -4.26% vs SOFR 4.75%**

**d) Trading Decision**

**Violation analysis:**
- Butterfly: 3.65 > 0 ✓ (no violation)
- Box spread: 0.74 USD discrepancy in box value (i.e. 74 bps of the K_2 − K_1 = 100 strike difference); the implied rate from this box is negative ≈ −4.26% vs SOFR 4.75% (likely data inconsistency / quote staleness rather than a true arbitrage)
- **Decision**: No actionable violations given quote noise and transaction costs; treat box inference cautiously here

**💡 Answer:** Butterfly ≈ USD 3.65 > 0 ✓; Box implied rate ≈ −4.26% vs 4.75% SOFR (reflects noisy quotes; not a clean arbitrage signal)

**💡 Intuition**
- Butterflies test convexity of option prices in strike; violations imply negative probabilities or broken densities.
- Box spreads pin down an implied financing rate from options alone—useful “rate from options” sanity check.

**🧪 Try It**
- Perturb each option by ±USD 0.10 and see which constraint breaks first; this builds sensitivity to quoted noise vs true violations.

---

<a id="exercise-15-19"></a>
### Exercise 15.19: Common Pitfall—Confusing ℙ and ℚ

**a) Risk-Neutral Drift Confusion**

**❌ Error:** "The risk-neutral drift is r=5%, so I expect the stock to grow at 5% per year in reality."

**✓ Correct:** Under ℙ, stock grows at μ ≈ 8-12% (with equity risk premium). Under ℚ, drift is r for **pricing**, not forecasting.

**Explanation:**
- ℚ is a **pricing tool**, not a forecasting measure
- Physical measure ℙ reflects actual market expectations
- Risk-neutral measure ℚ is constructed for derivative pricing
- Use ℙ for forecasting, ℚ for pricing

**b) Volatility Confusion**

**❌ Error:** "Physical volatility is σ_ℙ=20%, so for pricing I should use risk-neutral volatility σ_ℚ=15%."

**✓ Correct:** σ_ℚ = σ_ℙ = 20%. Volatility is **unchanged** by measure change (Girsanov only changes drift).

**Explanation:**
- Girsanov theorem only changes the drift term
- Volatility σ is invariant under measure changes
- Use same σ for pricing and hedging
- Reference: §15.4.1 (Girsanov theorem)

**c) Physical Drift in Option Pricing**

**❌ Error:** "This stock has μ=12% real drift, so call options should be worth more than Black-Scholes predicts."

**✓ Correct:** Option prices depend on ℚ, not μ. Higher μ means higher equity risk premium but doesn't affect derivative pricing.

**Explanation:**
- V_0 = e^(-rT)𝔼^ℚ[payoff]; μ does not appear
- Hedging argument eliminates μ-dependence
- Higher μ → higher equity risk premium → higher discount rate for stocks
- But options are priced under ℚ where all assets earn r

**d) Risk-Neutral Probabilities for Forecasting**

**❌ Error:** "Risk-neutral probabilities ℚ predict future returns."

**✓ Correct:** Use ℙ for forecasting, ℚ for pricing. Under ℚ, all assets earn r in expectation (martingale property).

**Explanation:**
- ℚ is artificial, constructed for pricing
- ℙ reflects actual market beliefs and expectations
- Under ℚ: 𝔼^ℚ[S_T] = S_0 e^(rT) (all assets earn risk-free rate)
- Under ℙ: 𝔼^ℙ[S_T] = S_0 e^(μT) (stocks earn equity risk premium)

**e) Economic Intuition**

**Why these confusions are common:**
1. **Mathematical similarity:** Both measures use similar notation
2. **Pricing vs forecasting:** Easy to confuse the two purposes
3. **Risk premium:** The difference between μ and r is the equity risk premium
4. **Practical application:** Need to know which measure to use when

**Key principle:** ℚ for pricing, ℙ for forecasting

**🧪 Try It (diagnostic checklist)**
- Are you forecasting realized returns? Use μ and ℙ.
- Are you valuing derivatives? Use r, keep σ unchanged, and work under ℚ.
- Are you changing numeraires? Check that discounting disappears appropriately.

**🔬 Expert insight**
- Option-implied distributions are ℚ-distributions. To infer ℙ, you need an SDF (or risk premia) model—this is the essence of asset pricing.

---

### 🔬 Advanced Topics & Extensions: ℙ vs ℚ Deep Dive

#### Extension 1: The Two Perspectives on Asset Pricing

**Risk-neutral pricing (ℚ) view:**
```
V_0 = e^(-rT) 𝔼^ℚ[X_T]
```
- Discount at risk-free rate
- Expectation under artificial measure
- No risk premia appear explicitly

**Real-world pricing (ℙ) view:**
```
V_0 = 𝔼^ℙ[M_T · X_T]
```
- No discounting (SDF M_T incorporates time value + risk)
- Expectation under physical measure
- Risk premia embedded in M_T

**Key identity connecting them:**
```
M_T = (1/B_T)·(dℚ/dℙ)  (bank-account numeraire)
equivalently: dℚ/dℙ = B_T·M_T, and 𝔼^ℙ[B_T M_T] = 1
```

**When to use which:**
- **Pricing derivatives:** Use ℚ (simpler, no need for SDF)
- **Forecasting returns:** Use ℙ (reflects actual beliefs)
- **Risk management:** Use ℙ (VaR, stress tests)
- **Asset allocation:** Use ℙ (expected returns matter)

#### Extension 2: Common Student Misconceptions Analyzed

**Misconception 1: "ℚ is wrong because stocks don't earn r"**

**Why students think this:**
- Under ℚ, stock has drift r (not observed μ ≈ 8-12%)
- Seems to contradict equity premium puzzle

**Resolution:**
- ℚ is artificial, constructed for pricing
- No claim that stocks "really" earn r
- Analogy: Fourier transform doesn't mean signal "lives" in frequency domain

**Deep insight:**
- ℚ embeds risk preferences through the SDF (pricing kernel): in equilibrium, the SDF M_T is proportional to marginal utility — for example $M_T \propto u'(C_T)$ in a representative-agent economy. The Radon–Nikodym density is then $d\mathbb{Q}/d\mathbb{P} = B_T M_T$.

**Misconception 2: "Higher μ doesn't affect option price—paradox!"**

**Why students find this paradoxical:**
- Higher expected stock return seems "better"
- Options should be more valuable

**Resolution:**
- Options are priced by replication cost, not intrinsic value
- Higher μ → higher discount rate (equilibrium)
- Two effects cancel exactly in complete markets

**Numerical example:**
```
Stock A: μ=10%, σ=20%, r=2% → Call price = $10.00
Stock B: μ=20%, σ=20%, r=2% → Call price = $10.00 (same!)
```

Why? Hedging removes exposure to μ entirely.

**Misconception 3: "Volatility should differ across measures"**

**Why students think this:**
- Changing measure changes drift
- Why not diffusion coefficient?

**Mathematical answer:**
- Girsanov theorem: dW^ℚ = dW^ℙ + θ dt (drift change only)
- Quadratic variation invariant: d[W^ℚ]_t = d[W^ℙ]_t = dt

**Intuitive answer:**
- Volatility = actual randomness in price
- Measure change = relabeling probabilities
- Can't change actual variation by relabeling

**Practical check:**
- Historical vol (from ℙ data) ≈ Implied vol (from ℚ prices)
- Differences → smile/skew, not measure change

#### Extension 3: The Stochastic Discount Factor (SDF) Bridge

The SDF M_T connects ℙ and ℚ rigorously:

**Definition:**
```
V_0 = 𝔼^ℙ[M_T · X_T]  (SDF pricing formula)
```

**Properties of M_T:**
1. **Positive:** M_T > 0 a.s. (no arbitrage)
2. **Normalizes bonds:** 𝔼^ℙ[M_T] = e^(-rT)
3. **Prices all assets:** V_0 = 𝔼^ℙ[M_T · X_T]

**Connection to ℚ:**
```
ℚ(A) = 𝔼^ℙ[M_T/𝔼^ℙ[M_T] · 𝟙_A]
```

**For GBM:**
```
M_T = exp(-rT - θW_T^ℙ - θ²T/2)
where θ = (μ-r)/σ (market price of risk)
```

**Key insight:**
- M_T high when consumption low (bad states)
- Assets paying in bad states more valuable
- This is source of risk premia

#### Extension 4: Practical Estimation Issues

**Estimating σ:**
- **From ℙ:** Historical returns → realized volatility
- **From ℚ:** Option prices → implied volatility
- **Should match:** Yes, but differences indicate smile/skew

**Estimating μ:**
- **From ℙ:** Historical returns → sample mean
- **Problem:** Huge standard error (≈ σ/√T)
- **Example:** 100 years of data → SE ≈ 2% (!)
- **ℚ gives no information:** Options don't depend on μ

**Estimating risk premium (μ-r):**
- **Direct:** Historical equity premium ≈ 6-8% (but noisy)
- **Implied from SDF:** Calibrate M_T to cross-section of assets
- **Consumption-based:** Link to consumption growth (CCAPM)
- **Survey data:** Ask investors their beliefs (Duke CFO survey)

**Practical workflow:**
- **For derivatives:** Use ℚ, calibrate to market (ignore μ)
- **For asset allocation:** Use ℙ, estimate carefully (focus on μ)
- **For risk management:** Use ℙ, stress test (vary μ)

#### Extension 5: When the Distinction Matters Most

**Matters little:**
- Short-dated vanilla options (μ barely appears in math)
- Delta hedging (removes μ exposure)
- Arbitrage relationships (parity, etc.)

**Matters a lot:**
- Long-dated derivatives (ℙ vs ℚ drift compounds)
- Unhedgeable risks (jumps, stoch vol)
- Exotic path-dependents (barriers, lookbacks)
- Real options (project valuation with physical projects)

**Example: 10-year equity-linked note**
- Under ℚ: S_10 = S_0 e^{(r-σ²/2)10} (drift 3%)
- Under ℙ: S_10 = S_0 e^{(μ-σ²/2)10} (drift 10%)
- Huge difference in forecast!

**Resolution:**
- For pricing: Use ℚ (replication argument still holds)
- For understanding payoff: Use ℙ (actual expectations)
- For selling to clients: Show both (manage expectations)

#### Extension 6: Asset Pricing Models and Measure Changes

Different models = different SDF = different ℚ:

**CAPM:**
```
M_T = β (R_M^T)^(-1)  (market return)
→ ℚ has market portfolio as numeraire
```

**Consumption CAPM:**
```
M_T = β (C_T/C_0)^(-γ)  (consumption growth)
→ ℚ reflects consumption smoothing
```

**Habit formation:**
```
M_T = β (C_T/(C_T - H_T))^(-γ)  (habit H_T)
→ ℚ incorporates habit persistence
```

**Long-run risks:**
```
M_T depends on long-run consumption growth expectations
→ ℚ reflects Epstein-Zin preferences
```

**Key point:**
- ℚ is not unique without specifying equilibrium model
- Different SDFs → different risk premia → different ℚ
- Derivative pricing insensitive (hedgeable risks)
- Asset allocation very sensitive (unhedgeable risks)

#### Extension 7: Forecasting vs Pricing Examples

**Example 1: Stock forecast**
- **Question:** What will S&P 500 be in 1 year?
- **Answer:** Use ℙ: 𝔼^ℙ[S_1] = S_0 e^{μT} = 5000 e^{0.10} ≈ 5,525
- **Wrong:** Don't use ℚ: 𝔼^ℚ[S_1] = S_0 e^{rT} = 5000 e^{0.03} ≈ 5,152

**Example 2: Call option value**
- **Question:** What is fair price for 1-year call, K = 5,200?
- **Answer:** Use ℚ: C = e^{-rT}𝔼^ℚ[max(S_1 - 5200, 0)] ≈ USD 325
- **Wrong:** Don't use ℙ: e^{-rT}𝔼^ℙ[max(S_1 - 5200, 0)] ≈ USD 380

**Example 3: Hedge ratio**
- **Question:** How many shares to hedge 100 calls?
- **Answer:** Use Delta = ∂C/∂S ≈ 50 shares per call → 5,000 shares total
- **Measure-independent:** Delta comes from PDE, not measure

**Example 4: Probability of profit**
- **Question:** What's probability call expires ITM?
- **For client:** Use ℙ: ℙ(S_1 > 5200) ≈ 65%
- **For pricing:** Use ℚ: ℚ(S_1 > 5200) = N(d_2) ≈ 48%
- **Interpretation:** ℙ = actual odds, ℚ = hedging odds

#### Extension 8: Historical Development

Understanding why we have two measures:

**1970s: Black-Scholes**
- Pricing by PDE (heat equation)
- No explicit measures
- μ "canceled out" mysteriously

**1978: Harrison & Kreps**
- Martingale approach introduced
- ℚ formally defined
- Connection to no-arbitrage made rigorous

**1981: Harrison & Pliska**
- Complete theory in continuous time
- FTAP: No arbitrage ⟺ EMM exists
- Completeness ⟺ EMM unique

**1990s: Asset pricing integration**
- SDF framework developed (Cochrane, Campbell)
- ℙ and ℚ unified through M_T
- Empirical tests (equity premium puzzle, etc.)

**2000s: Incomplete markets**
- Multiple EMMs studied systematically
- Good-deal bounds (Cochrane & Saa-Requejo)
- Utility indifference pricing (Hodges & Neuberger)

**2010s: Post-crisis developments**
- Collateralization → different discount curves
- Funding costs → FVA, MVA, XVA
- Multiple curves → different ℚ for different products

#### Extension 9: Philosophical Interpretation

What is ℚ "really"?

**Instrumentalist view:**
- ℚ is just a computational tool
- No deep meaning, just convenient
- Like Fourier transforms in signal processing

**Realist view:**
- ℚ encodes market risk preferences
- Reflects aggregate risk aversion
- Has economic content (via SDF)

**Pragmatic view (most practitioners):**
- ℚ = what market prices imply
- Use it for pricing, not forecasting
- Don't overthink the philosophy

**Author's take:**
- ℚ is real in sense of being "priced in"
- Market-implied ℚ more reliable than estimated ℙ (for pricing)
- But ℙ is real in sense of actual outcomes
- Use right tool for right job!

#### Extension 10: Reading List

**On measure changes:**
- Shreve (2004): Stochastic Calculus for Finance II, Ch 5 (clearest treatment)
- Baxter & Rennie (1996): Financial Calculus, Ch 2 (intuitive)
- Karatzas & Shreve (1998): Brownian Motion, Ch 3 (rigorous)

**On SDF vs ℚ:**
- Cochrane (2005): Asset Pricing, Ch 4 (SDF approach)
- Duffie (2001): Dynamic Asset Pricing Theory, Ch 2 (unified treatment)
- Hansen & Richard (1987): "The Role of Conditioning Information" (original SDF paper)

**On practical issues:**
- Rebonato (2004): Volatility and Correlation, Ch 3 (practitioner view)
- Taleb (1997): Dynamic Hedging, Ch 5 (trading desk perspective)
- Haug (2007): Complete Guide to Option Pricing Formulas, Appendix A (μ independence)

**On common mistakes:**
- Hull (2021): Options, Futures, and Other Derivatives, Ch 15 (troubleshooting)
- Wilmott (2006): Paul Wilmott on Quantitative Finance, Ch 12 (myths and errors)
- Jorion (2007): Value at Risk, Ch 11 (when to use ℙ vs ℚ)

---

**📋 [← Back to Chapter 15](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md) | [Part A: Exercises 15.1-15.11 →](ch15_solutions_a.md) | [Part C: Exercises 15.20-15.23 →](ch15_solutions_c.md)**
