# Chapter 8 Solutions: Stochastic Integration

**📖 [← Back to Chapter 8](../chapters/ch08_stochastic_integration.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Solutions Overview

This document provides complete solutions to all exercises in Chapter 8: Stochastic Integration. Solutions are organized by difficulty level and include detailed explanations, financial interpretations, and step-by-step derivations.

**Key Concepts Used**:
- Itô integral definition and properties
- Itô isometry: E[(∫₀ᵀ X(t)dB(t))²] = ∫₀ᵀ E[X²(t)]dt
- Martingale property of stochastic integrals
- Quadratic variation of stochastic integrals
- Financial applications to trading strategies

---
## Quick Navigation

Jump to exercise:
- [Exercise 1: Unbounded Variation](#exercise-1)
- [Exercise 2: Simple Process Definition](#exercise-2)
- [Exercise 3: Constant Integrand](#exercise-3)
- [Exercise 4: Zero Mean Property - The "Fair Game" Theorem](#exercise-4)
- [Exercise 5: Simple Process Computation](#exercise-5)
- [Exercise 6: Itô Isometry Verification](#exercise-6)
- [Exercise 7: Linear Function Integral](#exercise-7)
- [Exercise 8: The Famous Integral ⭐⭐⭐](#exercise-8)
- [Exercise 9: Variance via Itô Isometry](#exercise-9)
- [Exercise 10: Quadratic Integrand](#exercise-10)
- [Exercise 11: Martingale Property](#exercise-11)
- [Exercise 12: Quadratic Variation](#exercise-12)
- [Exercise 13: Portfolio P&L - Constant Position](#exercise-13)
- [Exercise 14: Time-Varying Position](#exercise-14)
- [Exercise 15: Risk Management - The Time Diversification Puzzle 🧩](#exercise-15)
- [Exercise 16: Covariance Formula](#exercise-16)
- [Exercise 17: Numerical Implementation](#exercise-17)
- [Exercise 18: Delta-Hedging P&L - Why Hedging Isn't Free 💰](#exercise-18)
- [Exercise 19: L² Convergence](#exercise-19)
- [Exercise 20: Multidimensional Extension](#exercise-20)

---


## Part A: Foundations and Basic Concepts (Exercises 1-5)

<a id="exercise-1"></a>
### Exercise 1: Unbounded Variation

**Problem**: Explain why the total variation of Brownian motion is infinite. What specific property of Brownian motion causes Riemann-Stieltjes integration to fail?

**Solution**:

**🎯 Why This Matters**: Understanding why Brownian motion has infinite variation is THE reason we need stochastic calculus. This isn't just a mathematical curiosity—it's why ordinary calculus breaks down for stock prices and why we need entirely new tools.

We'll solve this step-by-step, building from basic concepts to the complete understanding.

**Step 1: Understanding Total Variation (Intuitive Level)**

Think of total variation as the "total distance traveled" by a function. Imagine you're tracking your walk:
- **Smooth path**: Walk from home to work in a straight line → finite distance (say 2 miles)
- **Brownian path**: Like a drunk person zigzagging infinitely—every time you measure more carefully, they've somehow walked even farther!

For a smooth function like f(x) = x², the total distance is finite. But Brownian motion is like a fractal—no matter how closely you zoom in, it's ALWAYS jagged. More zoom = more jaggedness = more distance traveled.

**Step 2: Mathematical Definition**

For any function f on [0,T], the total variation is:

$$
\text{Var}(f) = \sup_{\text{partitions}} \sum_{i=1}^n |f(t_i) - f(t_{i-1})|
$$


This measures the maximum possible "distance traveled" across all possible partitions.

**Step 3: Computing Expected Variation for Brownian Motion**

Consider a uniform partition: 0 = t₀ < t₁ < ... < tₙ = T with Δt = T/n.

**Substep 3a: Individual Increments**
Each increment B(tᵢ) - B(tᵢ₋₁) ~ N(0, Δt), so:

$$
E[|B(t_i) - B(t_{i-1})|] = \sqrt{\frac{2}{\pi}} \sqrt{\Delta t}
$$


**Substep 3b: Total Expected Variation**

$$
E\left[\sum_{i=1}^n |B(t_i) - B(t_{i-1})|\right] = n \cdot \sqrt{\frac{2}{\pi}} \sqrt{\Delta t}
$$


Substituting Δt = T/n:

$$
= n \cdot \sqrt{\frac{2}{\pi}} \sqrt{\frac{T}{n}} = \sqrt{\frac{2T}{\pi}} \sqrt{n}
$$


**Step 4: The Critical Limit**

As we make the partition finer (n → ∞):

$$
\lim_{n \to \infty} E\left[\sum_{i=1}^n |B(t_i) - B(t_{i-1})|\right] = \lim_{n \to \infty} \sqrt{\frac{2T}{\pi}} \sqrt{n} = \infty
$$


**Step 5: Why Riemann-Stieltjes Integration Fails**

Riemann-Stieltjes integration requires the integrator g(t) to have **bounded variation**:

$$
\text{Var}(g) = \sup_{\text{partitions}} \sum_{i=1}^n |g(t_i) - g(t_{i-1})| \lt \infty
$$


Since Brownian motion has infinite variation, the approximating sums don't converge, making the integral ill-defined.

**🎯 Financial Interpretation - The Trading Floor Reality**: 

Imagine you're a trader trying to calculate your P&L. Stock prices jitter continuously—tick, tick, tick. If you tried to sum up all the tiny price movements (like classical integration), you'd get INFINITY because prices are constantly wiggling. This is why:
- **Accountants can't use ordinary calculus** to track trading P&L
- **Risk managers need stochastic calculus** to measure exposure
- **Quants need Itô integrals** to price derivatives

**💡 The Profound Insight**: 

Ordinary calculus assumes smooth curves. But financial markets are rough—infinitely rough. This one property (infinite variation) breaks 300 years of calculus and forces us to invent entirely new mathematics. That's not a bug in the market—it's a fundamental feature of randomness!

**The "Aha!" Moment**: Stock prices don't just have some randomness added to a smooth trend. They're fundamentally, irreducibly rough at ALL scales. This is why day traders who zoom in on 1-second charts see the same choppiness as long-term investors looking at daily charts.

<a id="exercise-2"></a>
### Exercise 2: Simple Process Definition

**Problem**: Which of the following are valid simple processes on [0,2]? Explain why or why not:
- (a) X(t) = B(1) for t ∈ (0,1], X(t) = B(2) for t ∈ (1,2]
- (b) X(t) = B(2) for t ∈ (0,1], X(t) = B(1) for t ∈ (1,2]
- (c) X(t) = max{B(s) : 0 ≤ s ≤ 1} for t ∈ (0,1], X(t) = B(1) for t ∈ (1,2]

**Solution**:

We'll analyze each case systematically by checking the three requirements for simple processes.

**Step 1: Understanding Simple Process Requirements**

A simple process X(t) on partition 0 = t₀ < t₁ < … < tₙ = T must satisfy:
1. **Piecewise constant**: X(t) = ξᵢ on (tᵢ, tᵢ₊₁] (constant on each interval)
2. **Measurability (predictability)**: ξᵢ is ℱₜᵢ-measurable, i.e., ξᵢ depends only on {B(s) : s ≤ tᵢ} — the **left** endpoint of the interval on which ξᵢ acts
3. **Square integrability**: E[ξᵢ²] < ∞ (finite variance)

For all three cases here, the natural partition is t₀ = 0, t₁ = 1, t₂ = 2. So ξ₀ acts on (0,1] and must be ℱ₀-measurable, while ξ₁ acts on (1,2] and must be ℱ₁-measurable.

**Important**: ℱ₀ is the trivial σ-algebra (B(0) = 0 is deterministic), so the only ℱ₀-measurable random variables are **constants**. Anything that depends on B(s) for s > 0 fails ξ₀'s measurability requirement.

**Step 2: Analyzing Case (a) - X(t) = B(1) for t ∈ (0,1], X(t) = B(2) for t ∈ (1,2]**

**Substep 2a: Check Piecewise Constant**
- X(t) = B(1) on (0,1] ✓ (constant)
- X(t) = B(2) on (1,2] ✓ (constant)

**Substep 2b: Check Measurability (left-endpoint rule)**
- ξ₀ = B(1) must be ℱ₀-measurable, but B(1) uses information up to time 1, not time 0. ❌
- ξ₁ = B(2) must be ℱ₁-measurable, but B(2) uses future information after time 1. ❌

**Result**: ❌ **INVALID** (both heights violate predictability)

**Financial interpretation**: This strategy peeks at the future on both intervals — it's as if a trader at 0am committed to "I'll hold B(1) shares overnight," when B(1) won't be known until 1am. Using a future Brownian-motion value as today's position is clairvoyance.

**Step 3: Analyzing Case (b) - X(t) = B(2) for t ∈ (0,1], X(t) = B(1) for t ∈ (1,2]**

**Substep 3a: Check Piecewise Constant**
- X(t) = B(2) on (0,1] ✓ (constant)
- X(t) = B(1) on (1,2] ✓ (constant)

**Substep 3b: Check Measurability (left-endpoint rule)**
- ξ₀ = B(2) must be ℱ₀-measurable, but B(2) uses information from times 1 and 2. ❌
- ξ₁ = B(1) must be ℱ₁-measurable, and B(1) is observed by time 1. ✓

**Result**: ❌ **INVALID** (ξ₀ violates predictability, even though ξ₁ is fine)

**Financial interpretation - The Time Travel Paradox**:

This strategy says: "At 0am, I'll size my overnight position using a Brownian value B(2) from two periods in the future." That's time travel.

**Real-world analogy**: Imagine a poker player saying "I'll bet based on what cards my opponent will draw next." The casino would throw you out. Markets enforce the same rule: **you can only use information available at the moment you commit to the position, not information from the future**.

**Why markets care**: If this were allowed, you could print infinite money (buy if price will rise, sell if price will fall). The measurability condition isn't just math pedantry — it's the fundamental "no clairvoyance" rule that prevents arbitrage.

**Step 4: Analyzing Case (c) - X(t) = max{B(s) : 0 ≤ s ≤ 1} for t ∈ (0,1], X(t) = B(1) for t ∈ (1,2]**

**Substep 4a: Check Piecewise Constant**
- X(t) = max{B(s) : 0 ≤ s ≤ 1} on (0,1] ✓ (constant)
- X(t) = B(1) on (1,2] ✓ (constant)

**Substep 4b: Check Measurability (left-endpoint rule)**
- ξ₀ = max{B(s) : 0 ≤ s ≤ 1} must be ℱ₀-measurable, but this max depends on the entire Brownian path on [0,1], not just on time 0. The running max at time 1 cannot be known at time 0. ❌
- ξ₁ = B(1) must be ℱ₁-measurable, and B(1) is observed by time 1. ✓

**Result**: ❌ **INVALID** (ξ₀ violates predictability)

**Financial interpretation**: ξ₀ requires you to know the *peak* price over [0,1] at time 0 — that's future information about how the path will unfold. The second piece ξ₁ = B(1) would be a perfectly fine height on (1,2] if it appeared alone, but case (c) as stated still fails.

**🎯 Key Insight**: All three cases fail the **left-endpoint** measurability requirement (ξᵢ on (tᵢ, tᵢ₊₁] must be ℱ_{tᵢ}-measurable, i.e., depend only on {B(s) : s ≤ tᵢ}). This is exactly how the chapter rules out naïve constructions: predictability requires you to commit to ξᵢ using only information available *before* the interval begins. The "obvious" choices that use the running Brownian value on the same interval, or a future Brownian value, all collapse.

**Fix**: To turn each case into a valid simple process while keeping the spirit of the construction, push every random height into the earlier σ-algebra. For instance, "ξ₀ = constant (e.g. 1) on (0,1], ξ₁ = B(1) on (1,2]" is valid: ξ₀ is trivially ℱ₀-measurable and ξ₁ is ℱ₁-measurable.

<a id="exercise-3"></a>
### Exercise 3: Constant Integrand

**Problem**: Compute ∫₀ᵗ c dB(s) where c is a constant. Find its mean and variance. What does this represent in a trading context?

**Solution**:

We'll build this solution step-by-step, starting with the definition and working up to the financial interpretation.

**Step 1: Understanding the Problem**

We need to compute the Itô integral of a constant function c with respect to Brownian motion. This is the simplest possible stochastic integral.

**Step 2: Applying the Definition**

For a simple process X(t) = c (constant), the Itô integral is:

$$
\int_0^t c   dB(s) = \lim_{n \to \infty} \sum_{i=0}^{n-1} c[B(t_{i+1}) - B(t_i)]
$$


**Step 3: Simplifying the Sum**

Factor out the constant c:

$$
= c \lim_{n \to \infty} \sum_{i=0}^{n-1} [B(t_{i+1}) - B(t_i)]
$$


**Step 4: The Telescoping Sum**

The sum inside the limit is:

$$
\sum_{i=0}^{n-1} [B(t_{i+1}) - B(t_i)] = B(t_1) - B(t_0) + B(t_2) - B(t_1) + \cdots + B(t_n) - B(t_{n-1})
$$


Most terms cancel out (telescoping), leaving:

$$
= B(t_n) - B(t_0) = B(t) - B(0) = B(t)
$$


**Step 5: Final Result**

Therefore:

$$
\int_0^t c   dB(s) = cB(t)
$$


**Step 6: Statistical Properties**

**Substep 6a: Mean**
E[cB(t)] = cE[B(t)] = c · 0 = 0

**Substep 6b: Variance**
Var(cB(t)) = c²Var(B(t)) = c²t

**Substep 6c: Distribution**

$$
\int_0^t c   dB(s) \sim N(0, c^2t)
$$


**Step 7: Financial Interpretation**

This represents the P&L from holding a **constant position of c shares** in a stock whose price follows Brownian motion.

**Trading Strategy**:
- **Position**: Hold c shares throughout [0,t]
- **Price change**: B(t) (assuming B(0) = 0)
- **P&L**: c × B(t) = cB(t)
- **Risk**: Variance grows linearly with time (c²t)
- **Expected P&L**: Zero (martingale property)

**🎯 Key Insights**:

1. **Variance Scaling**: Variance scales quadratically with position size (c²) and linearly with time (variance is c²t; std-dev is c√t)
2. **Position Size Impact**: Double your position → quadruple your **variance** (std-dev doubles — see Note on "risk" in Ex 13).
3. **Time Impact**: Double your holding period → **doubles the variance** (std-dev scales as √2).
4. **Fair Game (mathematical analogue)**: Expected P&L is zero under the measure where B is Brownian motion — the real-market efficient-market claim is a separate empirical question.

**💡 Practical Application**: 
This is the foundation of portfolio theory - larger positions and longer holding periods increase risk proportionally.

<a id="exercise-4"></a>
### Exercise 4: Zero Mean Property - The "Fair Game" Theorem

**Problem**: Explain why E[∫₀ᵗ X(s)dB(s)] = 0 for any simple process X(t). What is the financial interpretation of this property?

**Solution**:

**🎯 Why This Is Profound**: This simple property — that every stochastic integral with respect to `B` has zero expected value — is the mathematical analogue of the Efficient Market Hypothesis (under the measure where `B` is Brownian motion). It says: **no predictable trading strategy can manufacture expected profit from a driftless integrator.** Whether *real* prices are martingales under the real-world (physical) measure is a separate empirical question.

**The Claim (seems too strong to be true!)**:
- Hold 100 shares? Expected P&L = 0
- Hold 1000 shares? Expected P&L = 0
- Hold B(t) shares (dynamic strategy)? Expected P&L = 0
- Hold any adapted strategy X(t)? Expected P&L = 0

How can this possibly be true for ALL strategies? Let's prove it!

We'll prove this fundamental property step-by-step, building from the definition to the deep financial implications.

**Step 1: Setting Up the Problem**

We need to show that for any simple process X(t), the expected value of the stochastic integral is zero. This is a crucial property that underlies much of financial mathematics.

**Step 2: Definition for Simple Process**

For a simple process X(t) = ξᵢ on (tᵢ, tᵢ₊₁]:

$$
\int_0^t X(s)dB(s) = \sum_{i=0}^{n-1} \xi_i[B(t_{i+1}) - B(t_i)]
$$


**Step 3: Taking Expectations**

$$
E\left[\int_0^t X(s)dB(s)\right] = E\left[\sum_{i=0}^{n-1} \xi_i[B(t_{i+1}) - B(t_i)]\right]
$$


By linearity of expectation:

$$
= \sum_{i=0}^{n-1} E[\xi_i[B(t_{i+1}) - B(t_i)]]
$$


**Step 4: The Key Insight - Independence**

This is where the magic happens! We need to understand the relationship between ξᵢ and the Brownian increment.

**Substep 4a: Measurability Condition**
Since ξᵢ is ℱₜᵢ-measurable, it depends only on information available up to time tᵢ.

**Substep 4b: Independence Property**
The increment B(tᵢ₊₁) - B(tᵢ) is independent of ℱₜᵢ (the information up to time tᵢ).

**Substep 4c: Conditional Expectation**

$$
E[\xi_i[B(t_{i+1}) - B(t_i)]] = E[\xi_i \cdot E[B(t_{i+1}) - B(t_i)|\mathcal{F}_{t_i}]]
$$


**Step 5: The Critical Calculation**

Since B(tᵢ₊₁) - B(tᵢ) is independent of ℱₜᵢ:

$$
E[B(t_{i+1}) - B(t_i)|\mathcal{F}_{t_i}] = E[B(t_{i+1}) - B(t_i)] = 0
$$


Therefore:

$$
E[\xi_i \cdot E[B(t_{i+1}) - B(t_i)|\mathcal{F}_{t_i}]] = E[\xi_i \cdot 0] = 0
$$


**Step 6: Final Result**

$$
E\left[\int_0^t X(s)dB(s)\right] = \sum_{i=0}^{n-1} 0 = 0
$$


**Step 7: Financial Interpretation - Why the Itô Integral is a "Fair Game" (Mathematical Analogue of EMH)**

This is the *mathematical* **"fair game" property**: under the measure where B is Brownian motion, ∫XdB has mean zero. Whether real-world prices exhibit this is an empirical question (see notes in Ex 11). Let's understand what it really means:

**Substep 7a: No Expected Profit (The Core Insight)**

ANY trading strategy has zero expected P&L. Not just simple strategies—ANY adapted strategy:
- **Day trading**: E[P&L] = 0
- **Momentum trading**: E[P&L] = 0
- **Mean reversion**: E[P&L] = 0
- **Technical analysis**: E[P&L] = 0
- **Your brilliant new algorithm**: E[P&L] = 0

You can't make money on average without taking risk. Period.

**Substep 7b: The Efficient Market Hypothesis (Mathematical Analogue)**

The martingale property of the Itô integral is the **mathematical analogue** of the EMH idea — but only under the measure where `B` is a (driftless) Brownian motion. Whether *real* asset prices behave as martingales under the physical measure is a separate empirical claim about return predictability and is not settled by this theorem. What the theorem does say, rigorously, is:

`E[ξᵢ · (B(tᵢ₊₁) - B(tᵢ))] = E[ξᵢ · E[B(tᵢ₊₁) - B(tᵢ) | ℱ_{tᵢ}]] = E[ξᵢ · 0] = 0`

The future Brownian increment is independent of the past, so no matter how clever your predictable strategy `ξᵢ`, its expected payoff against `dB` is zero. In risk-neutral pricing this is what makes hedging costs fair; in real markets it is one ingredient of (not equivalent to) the empirical EMH.

**Substep 7c: Martingale Property (The Mathematical Statement)**

The integral M(t) = ∫₀ᵗ X(s)dB(s) is a martingale:
E[M(t)|ℱₛ] = M(s) for s < t

**What this means in English**: Your expected future P&L equals your current P&L. No matter how much you know now, you can't predict whether you'll make or lose money.

**Substep 7d: Risk-Return Tradeoff (The Economic Principle)**

You can only make money by taking risk, not by clever timing or information.

**Real-world example** (one-year horizon, T = 1):
- **Low risk (hold 1 share)**: Variance = σ²T, Expected profit = 0
- **High risk (hold 100 shares)**: Variance = 10,000σ²T, Expected profit = 0
- **More risk**: ✓ (variance goes up)
- **More expected return**: ✗ (still zero!)

**🎯 Practical Implications - What This Means for You**:

**1. Hedging Strategies**
Expected hedging cost is zero. This is why:
- Market makers can provide liquidity without losing money on average
- Delta hedging works (expected cost = 0)
- Option pricing is possible (fair value exists)

**2. Arbitrage**
No risk-free profit opportunities exist. If E[∫XdB] = 0 for ALL strategies, then:
- You can't find a "free money" strategy
- This zero-mean property is a *necessary ingredient* in the no-arbitrage construction (it implies no costless predictable strategy generates positive expected P&L); arbitrage-freeness of *real* markets is a separate empirical question.

**3. Portfolio Management**
Expected return comes from risk premium, not market timing:
- **Active management**: Can't beat market on average (E = 0)
- **Passive indexing**: Also has E = 0, but lower costs
- **Risk premium**: Only way to get E[return] > 0 is to take systematic risk (beyond Brownian motion)

**4. Trading Strategies**
No strategy can guarantee positive expected returns without risk:
- **Day traders**: On average break even (minus costs!)
- **Hedge funds**: Can't generate alpha from market timing alone
- **Quants**: Need to find risk factors beyond pure randomness

**💡 The Deep Insight - Why This Is Beautiful**: 

This property is the mathematical foundation of modern finance. It tells us:
- **Mathematical "fairness"**: Under the martingale measure, no predictable strategy gains expected P&L from timing the Brownian increments alone. The real-market analogue depends on the physical measure.
- **Risk is priced**: Returns come from bearing risk, not cleverness
- **Information is embedded**: Prices reflect all available information
- **Competition works**: If there were free money, someone would take it

**⚠️ Important Caveat**: This assumes the market follows Brownian motion (pure randomness). In reality:
- **Risk premiums exist** (stocks return > 0 on average because they're riskier than bonds)
- **Market inefficiencies exist** (but they're rare and quickly arbitraged away)
- **Transaction costs matter** (they eat into any potential profits)

The E = 0 property applies to the Brownian component of returns, not to risk premiums or inefficiencies.

<a id="exercise-5"></a>
### Exercise 5: Simple Process Computation

**Problem**: Let X(t) = 1 for 0 ≤ t ≤ 1, X(t) = -1 for 1 < t ≤ 2, X(t) = 2 for 2 < t ≤ 3. Compute ∫₀³ X(t)dB(t) and find its distribution (mean and variance).

**Solution**:

We'll work through this step-by-step, from identifying the process to computing the final distribution.

**Step 1: Understanding the Simple Process**

We have a piecewise constant function with three intervals:
- **Partition**: 0 = t₀ < t₁ = 1 < t₂ = 2 < t₃ = 3
- **Values**: ξ₀ = 1, ξ₁ = -1, ξ₂ = 2
- **Intervals**: X(t) = 1 on (0,1], X(t) = -1 on (1,2], X(t) = 2 on (2,3]

**Step 2: Computing the Stochastic Integral**

For a simple process, the integral is:

$$
\int_0^3 X(t)dB(t) = \sum_{i=0}^{2} \xi_i[B(t_{i+1}) - B(t_i)]
$$


**Substep 2a: Expand the Sum**

$$
= 1 \cdot [B(1) - B(0)] + (-1) \cdot [B(2) - B(1)] + 2 \cdot [B(3) - B(2)]
$$


**Substep 2b: Simplify Each Term**

$$
= B(1) - [B(2) - B(1)] + 2[B(3) - B(2)]
$$


**Substep 2c: Distribute and Combine**

$$
= B(1) - B(2) + B(1) + 2B(3) - 2B(2)
$$


$$
= 2B(1) - 3B(2) + 2B(3)
$$


**Step 3: Statistical Analysis**

**Substep 3a: Mean**
E[2B(1) - 3B(2) + 2B(3)] = 2E[B(1)] - 3E[B(2)] + 2E[B(3)] = 2(0) - 3(0) + 2(0) = 0

**Substep 3b: Variance Calculation**
We need to compute Var(2B(1) - 3B(2) + 2B(3)).

**Important**: B(1), B(2), B(3) are correlated, so we can't just add variances!

**Substep 3c: Using Covariance Formula**

$$
\text{Var}(2B(1) - 3B(2) + 2B(3)) = 4\text{Var}(B(1)) + 9\text{Var}(B(2)) + 4\text{Var}(B(3)) - 12\text{Cov}(B(1),B(2)) + 8\text{Cov}(B(1),B(3)) - 12\text{Cov}(B(2),B(3))
$$


**Substep 3d: Computing Covariances**
Using Cov(B(s),B(t)) = min(s,t):
- Var(B(1)) = 1, Var(B(2)) = 2, Var(B(3)) = 3
- Cov(B(1),B(2)) = 1, Cov(B(1),B(3)) = 1, Cov(B(2),B(3)) = 2

**Substep 3e: Final Calculation**

$$
= 4(1) + 9(2) + 4(3) - 12(1) + 8(1) - 12(2)
$$


$$
= 4 + 18 + 12 - 12 + 8 - 24 = 6
$$


**Step 4: Final Distribution**

$$
\int_0^3 X(t)dB(t) \sim N(0, 6)
$$


**Step 5: Financial Interpretation**

This represents a trading strategy where you:
- **Hold 1 share** from 0 to 1: gain B(1)
- **Short 1 share** from 1 to 2: gain -(B(2) - B(1))
- **Hold 2 shares** from 2 to 3: gain 2(B(3) - B(2))

**Total P&L**: 2B(1) - 3B(2) + 2B(3) with variance 6.

**Step 6: Risk Analysis**

**Substep 6a: Naive Calculation**
If we ignored correlation: 2² + (-3)² + 2² = 4 + 9 + 4 = 17

**Substep 6b: Actual Variance**
With correlation: 6

**Substep 6c: Correlation Effect**
The correlation reduces variance from 17 to 6 - a significant reduction!

**🎯 Key Insights**:

1. **Correlation Matters**: Ignoring correlation between Brownian increments would overestimate the **variance** by 17/6 ≈ 2.83× (std-dev overestimate ≈ 1.68×). See "Note on risk" in Ex 13.
2. **Position Changes**: The strategy involves both long and short positions
3. **Time Decay**: Risk accumulates over the three periods
4. **Net Exposure**: The final position is 2B(3) - 3B(2) + 2B(1), showing the cumulative effect

**💡 Practical Application**: 
This demonstrates why risk management must account for correlations between different time periods - naive approaches can severely misestimate risk.

---

## Part B: The Itô Isometry and Basic Integrals (Exercises 6-10)

<a id="exercise-6"></a>
### Exercise 6: Itô Isometry Verification

**Problem**: Verify the Itô isometry E[(∫₀ᵗ X(s)dB(s))²] = ∫₀ᵗ E[X²(s)]ds for the deterministic process X(t) = t. Compute both sides explicitly.

**Solution**:

We'll verify this fundamental property step-by-step, computing both sides of the Itô isometry explicitly.

**Step 1: Understanding the Itô Isometry**

The Itô isometry states that the variance of a stochastic integral equals the integral of the squared integrand. This is a crucial property that connects risk to position size.

**Given**: X(t) = t (deterministic function)

**Step 2: Computing the Left Side - E[(∫₀ᵗ s dB(s))²]**

**Substep 2a: First, compute ∫₀ᵗ s dB(s)**
Using integration by parts for stochastic integrals:

$$
\int_0^t s   dB(s) = tB(t) - \int_0^t B(s)   ds
$$


**Substep 2b: Square the Result**

$$
\left(\int_0^t s   dB(s)\right)^2 = \left(tB(t) - \int_0^t B(s)   ds\right)^2
$$


Expanding:

$$
= t^2B^2(t) - 2tB(t)\int_0^t B(s)   ds + \left(\int_0^t B(s)   ds\right)^2
$$


**Substep 2c: Take Expectations**

$$
E\left[\left(\int_0^t s   dB(s)\right)^2\right] = t^2E[B^2(t)] - 2tE\left[B(t)\int_0^t B(s)   ds\right] + E\left[\left(\int_0^t B(s)   ds\right)^2\right]
$$


**Step 3: Computing Each Term**

**Substep 3a: First Term**
E[B²(t)] = t (variance of Brownian motion)

**Substep 3b: Second Term**

$$
E[B(t)\int_0^t B(s)   ds] = \int_0^t E[B(t)B(s)]   ds = \int_0^t \min(t,s)   ds = \int_0^t s   ds = \frac{t^2}{2}
$$


**Substep 3c: Third Term**

$$
E\left[\left(\int_0^t B(s)   ds\right)^2\right] = \int_0^t \int_0^t E[B(s)B(u)]   ds   du = \int_0^t \int_0^t \min(s,u)   ds   du = \frac{t^3}{3}
$$


**Step 4: Final Left Side Calculation**

Substituting all terms:

$$
= t^2 \cdot t - 2t \cdot \frac{t^2}{2} + \frac{t^3}{3} = t^3 - t^3 + \frac{t^3}{3} = \frac{t^3}{3}
$$


**Step 5: Computing the Right Side - ∫₀ᵗ E[X²(s)]ds**

Since X(s) = s (deterministic):

$$
\int_0^t E[X^2(s)]   ds = \int_0^t E[s^2]   ds = \int_0^t s^2   ds = \frac{t^3}{3}
$$


**Step 6: Verification**

**Left side**: t³/3
**Right side**: t³/3
**Result**: ✓ **VERIFIED** - Both sides are equal!

**Step 7: Financial Interpretation**

This verifies that the risk of a strategy holding s shares at time s equals the integral of the squared position size over time.

**🎯 Key Insights**:

1. **Risk Accumulation**: Risk grows as the cube of time (t³) for this strategy
2. **Position Scaling**: The risk scales with the square of the position size
3. **Time Dependence**: Longer strategies have polynomially higher risk (variance grows as t³)
4. **Itô Isometry**: This fundamental property connects stochastic integrals to deterministic risk measures

**💡 Practical Application**: 
This is why risk management systems use the Itô isometry to compute portfolio risk - it provides a direct connection between trading strategies and their risk profiles.

<a id="exercise-7"></a>
### Exercise 7: Linear Function Integral

**Problem**: Compute ∫₀¹ s dB(s) using the definition for simple processes and taking limits. Verify your answer using integration by parts: show that ∫₀¹ s dB(s) = B(1) - ∫₀¹ B(s)ds.

**Solution**:

We'll solve this using two different methods to verify our answer and understand the connection between stochastic and ordinary calculus.

**Method 1: Definition with Simple Processes**

**Step 1: Understanding the Approach**
We'll approximate the linear function s by a simple process and take the limit.

**Step 2: Approximating s by Simple Process**
For partition 0 = t₀ < t₁ < ... < tₙ = 1 with tᵢ = i/n:

$$
s_n(t) = \sum_{i=0}^{n-1} t_i I_{(t_i, t_{i+1}]}(t)
$$


This creates a step function that approximates s.

**Step 3: Compute Integral of Simple Process**

$$
\int_0^1 s_n(t)   dB(t) = \sum_{i=0}^{n-1} t_i[B(t_{i+1}) - B(t_i)]
$$


**Step 4: Take the Limit**

$$
\int_0^1 s   dB(t) = \lim_{n \to \infty} \sum_{i=0}^{n-1} t_i[B(t_{i+1}) - B(t_i)]
$$


**Method 2: Integration by Parts Verification**

**Step 1: Understanding Integration by Parts**
For stochastic integrals, integration by parts works differently than in ordinary calculus due to the quadratic variation of Brownian motion.

**Step 2: Apply Integration by Parts**

$$
\int_0^1 s   dB(s) = sB(s)\Big|_0^1 - \int_0^1 B(s)   ds
$$


**Step 3: Evaluate the Boundary Terms**

$$
= 1 \cdot B(1) - 0 \cdot B(0) - \int_0^1 B(s)   ds
$$


$$
= B(1) - \int_0^1 B(s)   ds
$$


**Step 4: Verification**
Both methods give the same result: B(1) - ∫₀¹ B(s)ds

**Step 5: Understanding the Result**

**Substep 5a: The B(1) Term**
This represents the "classical" part - what you'd get in ordinary calculus.

**Substep 5b: The -∫₀¹ B(s)ds Term**
This is the "stochastic correction" - the extra term that appears due to the quadratic variation of Brownian motion.

**Step 6: Financial Interpretation**

This represents the P&L from a strategy that holds s shares at time s.

**Trading Strategy**:
- **Position**: Hold s shares at time s
- **Classical P&L**: B(1) (what you'd expect)
- **Stochastic Correction**: -∫₀¹ B(s)ds (the extra term)

**🎯 Key Insights**:

1. **Stochastic vs Classical**: The result differs from ordinary calculus by the correction term
2. **Quadratic Variation**: The correction comes from the roughness of Brownian motion
3. **Risk Management**: This correction term is crucial for accurate risk assessment
4. **Verification**: Both methods give the same answer, confirming our understanding

**💡 Deep Insight**: 
This exercise shows why stochastic calculus is fundamentally different from ordinary calculus - the quadratic variation of Brownian motion introduces correction terms that don't appear in classical integration.

<a id="exercise-8"></a>
### Exercise 8: The Famous Integral ⭐⭐⭐

**Problem**: Using a partition 0 = t₀ < t₁ < ... < tₙ = 1 with tᵢ = i/n:
- (a) Write out the approximating sum for ∫₀¹ B(s)dB(s)
- (b) Show that it can be written as ½B²(1) - ½∑ᵢ(B(tᵢ₊₁) - B(tᵢ))²
- (c) Explain why the sum converges to ½B²(1) - ½

**Solution**:

**🌟 THIS IS THE MOST FAMOUS INTEGRAL IN STOCHASTIC CALCULUS! 🌟**

If you understand this one integral, you understand why stochastic calculus is different from ordinary calculus. This is the "E=mc²" of quantitative finance—deceptively simple, profoundly important.

**Why this matters before we dive in**:
- In ordinary calculus: ∫₀¹ x dx = ½x²|₀¹ = **½**
- In stochastic calculus: ∫₀¹ B(s)dB(s) = ½B²(1) - **½** 
- **That extra -½ changes EVERYTHING in finance!**

This -½ term is where Black-Scholes comes from, why hedging has a cost, and why options aren't free. Let's see where it comes from!

**Part (a): The Approximating Sum**

**Step 1: Setting Up the Partition**
For partition tᵢ = i/n, the approximating sum is:

$$
\int_0^1 B_n(s)   dB(s) = \sum_{i=0}^{n-1} B(t_i)[B(t_{i+1}) - B(t_i)]
$$


This uses the left-endpoint approximation (crucial for Itô calculus).

**Part (b): The Algebraic Magic**

**Step 1: The Key Identity**
We need to manipulate 2B(tᵢ)[B(tᵢ₊₁) - B(tᵢ)]:

$$
2B(t_i)[B(t_{i+1}) - B(t_i)] = 2B(t_i)B(t_{i+1}) - 2B^2(t_i)
$$


**Step 2: Complete the Square**
The trick is to recognize that:

$$
2B(t_i)B(t_{i+1}) = B^2(t_{i+1}) + B^2(t_i) - (B(t_{i+1}) - B(t_i))^2
$$


**Step 3: Substitute Back**

$$
2B(t_i)[B(t_{i+1}) - B(t_i)] = [B^2(t_{i+1}) + B^2(t_i) - (B(t_{i+1}) - B(t_i))^2] - 2B^2(t_i)
$$


$$
= B^2(t_{i+1}) - B^2(t_i) - (B(t_{i+1}) - B(t_i))^2
$$


**Step 4: Divide by 2**

$$
B(t_i)[B(t_{i+1}) - B(t_i)] = \frac{1}{2}[B^2(t_{i+1}) - B^2(t_i)] - \frac{1}{2}(B(t_{i+1}) - B(t_i))^2
$$


**Step 5: Sum Over All Intervals**

$$
\sum_{i=0}^{n-1} B(t_i)[B(t_{i+1}) - B(t_i)] = \frac{1}{2}\sum_{i=0}^{n-1}[B^2(t_{i+1}) - B^2(t_i)] - \frac{1}{2}\sum_{i=0}^{n-1}(B(t_{i+1}) - B(t_i))^2
$$


**Step 6: The Telescoping Sum**

$$
\sum_{i=0}^{n-1}[B^2(t_{i+1}) - B^2(t_i)] = B^2(t_n) - B^2(t_0) = B^2(1) - B^2(0) = B^2(1)
$$


Therefore:

$$
\int_0^1 B_n(s)   dB(s) = \frac{1}{2}B^2(1) - \frac{1}{2}\sum_{i=0}^{n-1}(B(t_{i+1}) - B(t_i))^2
$$


**Part (c): The Convergence**

**Step 1: Understanding the Sum**
The sum ∑ᵢ(B(tᵢ₊₁) - B(tᵢ))² is the quadratic variation of Brownian motion.

**Step 2: Quadratic Variation Property**
From Chapter 7, we know:

$$
\sum_{i=0}^{n-1}(B(t_{i+1}) - B(t_i))^2 \xrightarrow{n \to \infty} [B,B]_1 = 1
$$


**Step 3: Take the Limit**

$$
\int_0^1 B(s)   dB(s) = \lim_{n \to \infty} \int_0^1 B_n(s)   dB(s)
$$


$$
= \lim_{n \to \infty} \left[\frac{1}{2}B^2(1) - \frac{1}{2}\sum_{i=0}^{n-1}(B(t_{i+1}) - B(t_i))^2\right]
$$


$$
= \frac{1}{2}B^2(1) - \frac{1}{2} \cdot 1 = \frac{1}{2}B^2(1) - \frac{1}{2}
$$


**Step 4: The Final Result**

$$
\int_0^1 B(s)   dB(s) = \frac{1}{2}B^2(1) - \frac{1}{2}
$$


**🎯 The Deep Insight - WHY THE -½ MATTERS**:

Let's compare side-by-side what just happened:

| **Ordinary Calculus** | **Stochastic Calculus** |
|----------------------|------------------------|
| ∫₀¹ x dx = ½x²\|₀¹ = **½** | ∫₀¹ B(s)dB(s) = ½B²(1) - **½** |
| Path is smooth | Path is rough (infinite variation) |
| No correction needed | Correction = -½ × (quadratic variation) |
| Works for deterministic functions | Works for random processes |

**The "Aha!" Moment - Where Does -½ Come From?**

The -½ isn't random—it's precisely ½ × [B,B]₁ = ½ × 1. This is the **cost of roughness**:

1. **Smooth functions** (ordinary calculus): No zigzags → no correction → ∫xdx = ½x²
2. **Brownian motion** (stochastic calculus): Infinite zigzags → correction needed → ∫BdB = ½B² - ½

**💡 Financial Interpretation - The Cost of Randomness**:

Imagine trading a stock that follows Brownian motion. You hold B(s) shares at time s:
- **Naive calculation**: "My P&L should be ½B²(1)" (wrong!)
- **Correct calculation**: "My P&L is ½B²(1) - ½" (right!)
- **The difference**: The -½ is the cost of the stock's continuous wiggling

**Real-world example**: Suppose B(1) = 2 (stock went up USD 2):
- **What you'd expect** (classical): ½ × 2² = **USD 2.00 profit**
- **What you actually get** (stochastic): ½ × 2² - ½ = **USD 1.50 profit**
- **The "cost"**: USD 0.50 vanished due to the roughness of the path

That USD 0.50 isn't a fee—it's the fundamental cost of randomness. This is why:
- **Delta hedging** isn't free (there's always a correction term)
- **Black-Scholes** has that mysterious -½σ² term (it's the same -½!)
- **Options** have time decay (the randomness costs money)

**🔑 The Profound Takeaway**: 

Randomness isn't free. The roughness of Brownian motion extracts a "tax" equal to ½ × (quadratic variation). This tax appears EVERYWHERE in finance—it's why volatility matters, why options aren't just gambling, and why risk management exists. The -½ in this integral is the mathematical signature of that tax.

**For experts**: This is the discrete-time martingale convergence at work. The sum ∑B(tᵢ)[B(tᵢ₊₁)-B(tᵢ)] isn't quite a martingale—it needs the quadratic variation correction to become one. The -½ is the "martingale correction term" that makes E[∫BdB] = 0.

<a id="exercise-9"></a>
### Exercise 9: Variance via Itô Isometry

**Problem**: For M(t) = ∫₀ᵗ B(s)dB(s), use the Itô isometry to compute Var(M(t)). Check your answer against M(t) = ½B²(t) - ½t.

**Solution**:

We'll compute the variance using two different methods to verify our understanding and demonstrate the power of the Itô isometry.

**Method 1: Using Itô Isometry**

**Step 1: Understanding the Problem**
We need to compute Var(M(t)) where M(t) = ∫₀ᵗ B(s)dB(s).

**Step 2: Apply Itô Isometry**
Since M(t) has mean zero (from Exercise 4):

$$
\text{Var}(M(t)) = E[M^2(t)] = E\left[\left(\int_0^t B(s)dB(s)\right)^2\right]
$$


By Itô isometry:

$$
= \int_0^t E[B^2(s)]   ds
$$


**Step 3: Compute the Integral**
Since E[B²(s)] = s (variance of Brownian motion):

$$
\int_0^t E[B^2(s)]   ds = \int_0^t s   ds = \frac{t^2}{2}
$$


**Method 2: Direct Computation from Formula**

**Step 1: Use the Known Formula**
From Exercise 8, we know M(t) = ½B²(t) - ½t.

**Step 2: Compute the Variance**

$$
\text{Var}(M(t)) = E\left[\left(\frac{1}{2}B^2(t) - \frac{1}{2}t\right)^2\right]
$$


**Step 3: Expand the Square**

$$
= E\left[\frac{1}{4}B^4(t) - \frac{1}{2}tB^2(t) + \frac{1}{4}t^2\right]
$$


**Step 4: Compute Each Term**

**Substep 4a: First Term**
E[B⁴(t)] = 3t² (fourth moment of normal distribution)

**Substep 4b: Second Term**
E[B²(t)] = t (variance of Brownian motion)

**Substep 4c: Third Term**
E[t²] = t² (deterministic)

**Step 5: Substitute and Simplify**

$$
= \frac{1}{4}(3t^2) - \frac{1}{2}t \cdot t + \frac{1}{4}t^2
$$


$$
= \frac{3t^2}{4} - \frac{t^2}{2} + \frac{t^2}{4}
$$


$$
= \frac{3t^2}{4} - \frac{2t^2}{4} + \frac{t^2}{4} = \frac{2t^2}{4} = \frac{t^2}{2}
$$


**Step 6: Verification**
**Method 1**: t²/2
**Method 2**: t²/2
**Result**: ✓ **VERIFIED** - Both methods give the same answer!

**Step 7: Understanding the Result**

**Substep 7a: Why t²/2?**
The variance grows quadratically with time because:
1. The position size B(s) grows with time
2. The time horizon t also contributes to risk
3. Both factors multiply together

**Substep 7b: Comparison with Brownian Motion**
- **Brownian motion**: Var(B(t)) = t (linear growth)
- **Stochastic integral**: Var(M(t)) = t²/2 (quadratic growth)

**Step 8: Financial Interpretation**

This represents the variance of P&L from a strategy that holds B(s) shares at time s.

**Risk Analysis**:
- **Position scaling**: Risk grows with the square of position size
- **Time scaling**: Risk grows quadratically with time horizon
- **Combined effect**: The variance is t²/2, showing the interaction between position size and time

**🎯 Key Insights**:

1. **Itô Isometry Power**: The isometry provides a direct way to compute variance without knowing the explicit formula
2. **Risk Accumulation**: Risk grows quadratically, not linearly, with time
3. **Position Dependence**: The risk depends on the square of the position size
4. **Verification**: Both methods give the same answer, confirming our understanding

**💡 Practical Application**: 
This is why risk management systems use the Itô isometry - it provides a direct connection between trading strategies and their risk profiles without needing to solve the integral explicitly.

<a id="exercise-10"></a>
### Exercise 10: Quadratic Integrand

**Problem**: Compute ∫₀ᵗ s² dB(s). Find E[∫₀ᵗ s² dB(s)] and Var(∫₀ᵗ s² dB(s)).

**Solution**:

We'll work through this step-by-step, using integration by parts and the Itô isometry to understand this higher-order integral.

**Step 1: Computing the Integral**

**Substep 1a: Integration by Parts**
For stochastic integrals with deterministic integrands:

$$
\int_0^t s^2   dB(s) = t^2B(t) - \int_0^t B(s) \cdot 2s   ds
$$


**Substep 1b: Simplify**

$$
= t^2B(t) - 2\int_0^t sB(s)   ds
$$


**Step 2: Computing the Mean**

**Substep 2a: Apply Linearity**

$$
E\left[\int_0^t s^2   dB(s)\right] = E[t^2B(t) - 2\int_0^t sB(s)   ds]
$$


**Substep 2b: Use Properties**

$$
= t^2E[B(t)] - 2\int_0^t sE[B(s)]   ds
$$


**Substep 2c: Evaluate**

$$
= t^2 \cdot 0 - 2\int_0^t s \cdot 0   ds = 0
$$


**Step 3: Computing the Variance**

**Substep 3a: Using Itô Isometry**

$$
\text{Var}\left(\int_0^t s^2   dB(s)\right) = E\left[\left(\int_0^t s^2   dB(s)\right)^2\right]
$$


By Itô isometry:

$$
= \int_0^t E[s^4]   ds
$$


**Substep 3b: Since s² is Deterministic**

$$
= \int_0^t s^4   ds = \frac{t^5}{5}
$$


**Step 4: Understanding the Result**

**Substep 4a: Why t⁵/5?**
The variance grows as t⁵ because:
1. The integrand s² grows quadratically
2. The time horizon t also contributes
3. The Itô isometry squares the integrand: (s²)² = s⁴
4. Integrating s⁴ gives t⁵/5

**Substep 4b: Risk Scaling**
- **Integrand**: The integrand `s²` is deterministic — there is no position-size knob to vary.
- **Time scaling**: Variance grows with the 5th power of the time horizon (`∫₀ᵀ s⁴ ds = T⁵/5`)
- **Combined effect**: For this strategy `Var(integral) = t⁵/5`, dominated by the rapid time-horizon growth

**Step 5: Financial Interpretation**

This represents the P&L from a strategy that holds s² shares at time s.

**Trading Strategy**:
- **Position**: Hold s² shares at time s
- **Risk profile**: Variance grows as t⁵/5
- **Risk characteristics**: Extremely high risk for longer time horizons

**Step 6: Risk Analysis**

**Substep 6a: Comparison with Lower Orders**
- **Constant position**: Var = t (linear)
- **Linear position**: Var = t³/3 (cubic)
- **Quadratic position**: Var = t⁵/5 (quintic)

**Substep 6b: Risk Explosion**
The risk grows extremely rapidly with time:
- At t = 1: Var = 1/5
- At t = 2: Var = 32/5 = 6.4
- At t = 3: Var = 243/5 = 48.6

**🎯 Key Insights**:

1. **Risk Explosion**: Higher-order strategies have polynomially increasing risk (variance ∝ t⁵ here, growing much faster than the linear-in-t Brownian baseline)
2. **Time Dependence**: Risk grows with the 5th power of time
3. **Deterministic Integrand**: The integrand `s²` is fixed in time, not a tunable position size — the growth in variance comes from the time horizon, not from scaling shares
4. **Practical Implication**: Such strategies are extremely risky for longer time horizons

**💡 Practical Application**: 
This demonstrates why risk management systems must carefully monitor higher-order trading strategies - their risk profiles can become unmanageable very quickly.

**⚠️ Warning**: 
This type of strategy (holding s² shares) would be extremely risky in practice and is mainly of theoretical interest to understand the risk scaling properties of stochastic integrals.

---

## Part C: Properties and Financial Applications (Exercises 11-15)

<a id="exercise-11"></a>
### Exercise 11: Martingale Property

**Problem**: Show that M(t) = ∫₀ᵗ s dB(s) is a martingale by verifying E[M(t)|ℱₛ] = M(s) for s < t.

**Solution**:

We'll prove the martingale property step-by-step, building from the definition to the financial interpretation.

**Step 1: Understanding the Problem**

We need to show that M(t) = ∫₀ᵗ s dB(s) is a martingale. This means that the expected future value, given current information, equals the current value.

**Step 2: Splitting the Integral**

**Substep 2a: Break the Integral**

$$
M(t) = \int_0^t u   dB(u) = \int_0^s u   dB(u) + \int_s^t u   dB(u)
$$


**Substep 2b: Identify Components**

$$
= M(s) + \int_s^t u   dB(u)
$$


The first term M(s) is the "past" (known at time s), and the second term is the "future" (unknown at time s).

**Step 3: Taking Conditional Expectation**

**Substep 3a: Apply Linearity**

$$
E[M(t)|\mathcal{F}_s] = E\left[M(s) + \int_s^t u   dB(u)\Big|\mathcal{F}_s\right]
$$


**Substep 3b: Split the Expectation**

$$
= E[M(s)|\mathcal{F}_s] + E\left[\int_s^t u   dB(u)\Big|\mathcal{F}_s\right]
$$


**Step 4: Analyzing Each Term**

**Substep 4a: First Term**
Since M(s) is ℱₛ-measurable (it depends only on information up to time s):

$$
E[M(s)|\mathcal{F}_s] = M(s)
$$


**Substep 4b: Second Term**
The integral ∫ₛᵗ u dB(u) has two key properties:
1. **Mean zero**: E[∫ₛᵗ u dB(u)] = 0 (from Exercise 4)
2. **Independence**: The increment is independent of ℱₛ

Therefore:

$$
E\left[\int_s^t u   dB(u)\Big|\mathcal{F}_s\right] = 0
$$


**Step 5: Final Result**

**Substep 5a: Combine Terms**

$$
E[M(t)|\mathcal{F}_s] = M(s) + 0 = M(s)
$$


**Substep 5b: Martingale Property**
This proves that M(t) is a martingale!

**Step 6: Financial Interpretation**

**Substep 6a: What This Means**
The P&L from a strategy holding s shares at time s is a martingale. This means:
- **No expected profit**: The expected future P&L equals the current P&L
- **Fair game**: You can't make money on average without taking risk
- **Mathematical fairness**: Under the measure where B is Brownian motion, no predictable trading strategy can systematically beat the martingale component. (See Substep 7a for the empirical caveat.)

**Substep 6b: Practical Implications**
1. **Risk management**: Expected hedging cost is zero
2. **Portfolio theory**: Expected returns come from risk premium, not market timing
3. **Trading strategies**: No strategy can guarantee positive expected returns without risk

**Step 7: Why This Matters**

**Substep 7a: Connection to the Efficient Market Hypothesis (mathematical analogue)**
Under the measure where B is Brownian motion, the martingale property says no trading strategy with bounded, predictable θ has positive expected P&L. This is the *mathematical analogue* of the EMH — whether real-world prices under the physical measure actually satisfy this is a separate empirical question.

**Substep 7b: Risk-Return Tradeoff**
The martingale property confirms that you can only make money by taking risk, not by clever timing or information.

**🎯 Key Insights**:

1. **Martingale Foundation**: Stochastic integrals are martingales - this is fundamental to financial mathematics
2. **No Arbitrage**: The martingale property prevents risk-free profit opportunities
3. **Risk Management**: This property is crucial for pricing derivatives and managing risk
4. **Mathematical fairness**: Under the martingale measure, no predictable trading strategy can systematically beat the random component. The empirical question of whether real prices are martingales under the physical measure is separate.

**💡 Deep Insight**: 
This exercise shows why stochastic calculus is so powerful in finance - it provides the mathematical framework for understanding market efficiency and risk management.

<a id="exercise-12"></a>
### Exercise 12: Quadratic Variation

**Problem**: Compute the quadratic variation [M,M]ₜ for M(t) = ∫₀ᵗ B(s)dB(s). How does it compare to the quadratic variation of Brownian motion itself?

**Solution**:

We'll compute the quadratic variation step-by-step and understand why it's so important for risk management.

**Step 1: Understanding Quadratic Variation**

Quadratic variation measures the "roughness" or "volatility" of a process. For stochastic integrals, it's directly related to the risk of the underlying strategy.

**Step 2: Using the General Formula**

**Substep 2a: The Key Formula**
For M(t) = ∫₀ᵗ X(s)dB(s), the quadratic variation is:

$$
[M,M]_t = \int_0^t X^2(s)   ds
$$


**Substep 2b: Apply to Our Case**
For M(t) = ∫₀ᵗ B(s)dB(s), we have X(s) = B(s), so:

$$
[M,M]_t = \int_0^t B^2(s)   ds
$$


**Step 3: Expected Quadratic Variation**

The quadratic variation `[M,M]_t = ∫₀ᵗ B²(s) ds` is itself a random quantity. Its **expectation** has a clean closed form via Fubini and `E[B²(s)] = s`:

$$
E\big[[M,M]_t\big] = E\left[\int_0^t B^2(s) ds\right] = \int_0^t E[B^2(s)] ds = \int_0^t s ds = \frac{t^2}{2}
$$

So on average the quadratic variation grows like `t²/2`, much faster than the linear-in-`t` quadratic variation of `B` itself. Note that `B²(s) - s` is a martingale, so the deviation `[M,M]_t - t²/2` is a mean-zero random correction; the typical *realised* `[M,M]_t` will scatter around `t²/2`.

**Step 4: Understanding the Result**

**Substep 4a: What We Get**

$$
[M,M]_t = \int_0^t B^2(s)   ds
$$


This is a **random** quantity (not deterministic like Brownian motion's quadratic variation).

**Substep 4b: Why It's Random**
The quadratic variation depends on the actual path of Brownian motion, making it stochastic.

**Step 5: Comparison with Brownian Motion**

**Substep 5a: Brownian Motion**
- **Quadratic variation**: [B,B]ₜ = t (linear in time, deterministic)
- **Interpretation**: Constant "roughness" over time

**Substep 5b: Stochastic Integral**
- **Quadratic variation**: [M,M]ₜ = ∫₀ᵗ B²(s)ds (quadratic in time, random)
- **Interpretation**: Variable "roughness" that depends on the path

**Step 6: Financial Interpretation**

**Substep 6a: Risk Profile**
The quadratic variation of the stochastic integral grows much faster than Brownian motion itself, reflecting the increased risk from the B(s) integrand.

**Substep 6b: Why This Matters**
1. **Risk scaling**: The risk grows quadratically with time
2. **Path dependence**: The risk depends on the actual path taken
3. **Volatility clustering**: High volatility periods lead to higher risk

**Step 7: Practical Implications**

**Substep 7a: Risk Management**
This shows why risk management systems must account for the quadratic variation of trading strategies - it's not just the position size that matters, but also the path taken.

**Substep 7b: Model Validation**
The quadratic variation provides a way to validate stochastic models against market data.

**🎯 Key Insights**:

1. **Risk Accumulation**: The quadratic variation grows much faster than the underlying Brownian motion
2. **Path Dependence**: The risk depends on the actual path taken, not just the time horizon
3. **Volatility Impact**: Higher volatility periods lead to polynomially higher risk (variance grows like t² here, faster than the linear-in-t Brownian baseline)
4. **Model Complexity**: Stochastic integrals have much more complex risk profiles than simple Brownian motion

**💡 Practical Application**: 
This is why risk management systems must use sophisticated models that account for the quadratic variation of trading strategies - simple models that ignore this effect can severely underestimate risk.

**🔑 Key Takeaway**: 
The quadratic variation of stochastic integrals is fundamentally different from that of Brownian motion, requiring more sophisticated risk management approaches.

<a id="exercise-13"></a>
### Exercise 13: Portfolio P&L - Constant Position

**Problem**: A trader holds a constant position of θ shares in a stock with price S(t) = S₀ + σB(t). 
- (a) Write their cumulative P&L as a stochastic integral
- (b) Compute the mean and variance of the P&L over [0,T]
- (c) How does risk scale with position size and time horizon?

**Solution**:

> **Note on "risk"**: Throughout these solutions we sometimes use "risk" as shorthand for **variance** of P&L. Real desk usage often means standard deviation (or VaR/ES). Variance scales **quadratically** with position size; standard deviation scales **linearly**. We will state explicitly when we mean std-dev rather than variance.

We'll work through this step-by-step to understand the fundamental relationship between position size, time, and risk.

**Part (a): Cumulative P&L as Stochastic Integral**

**Step 1: Understanding the Setup**
- **Position**: Hold θ shares throughout [0,T]
- **Stock price**: S(t) = S₀ + σB(t)
- **Goal**: Express P&L as a stochastic integral

**Step 2: Portfolio Value Analysis**
**Substep 2a: Initial Value**
At time 0: Portfolio value = θS₀

**Substep 2b: Final Value**
At time T: Portfolio value = θS(T) = θ(S₀ + σB(T))

**Substep 2c: P&L Calculation**
P&L = Final value - Initial value = θ(S₀ + σB(T)) - θS₀ = θσB(T)

**Step 3: Stochastic Integral Representation**
The P&L can be written as:

$$
\text{PnL} = \int_0^T \theta   dS(t) = \int_0^T \theta \cdot \sigma   dB(t) = \theta\sigma \int_0^T dB(t) = \theta\sigma B(T)
$$


**Part (b): Mean and Variance**

**Step 1: Computing the Mean**
E[θσB(T)] = θσE[B(T)] = θσ · 0 = 0

**Step 2: Computing the Variance**
Var(θσB(T)) = (θσ)²Var(B(T)) = (θσ)²T = θ²σ²T

**Step 3: Distribution**
P&L ~ N(0, θ²σ²T)

**Part (c): Risk Scaling Analysis - The Dangerous Truth**

**Step 1: Position Size Scaling - THE QUADRATIC TRAP**

**Substep 1a: The Relationship**
**Variance** of P&L scales **quadratically** with position size; **standard deviation** scales **linearly**:
- Double position (2θ) → 4× variance (4θ²σ²T), 2× std-dev
- Triple position (3θ) → 9× variance (9θ²σ²T), 3× std-dev
- 10× position → 100× variance, 10× std-dev

**Substep 1b: Why This Is Terrifying (and Why Traders Blow Up)**

This quadratic relationship in variance is why "doubling down" is so dangerous. The table below tracks **variance** (P&L²) multipliers — the corresponding std-dev multiplier is just `√variance-multiplier`:

| Position Size | Variance Multiplier | Std-Dev Multiplier | Real Example (variance basis) |
|--------------|---------------------|-------------------|-------------------------------|
| 1× (θ) | 1× | 1× | 100 shares → baseline P&L variance V; std-dev σ_P |
| 2× (2θ) | **4×** | 2× | 200 shares → 4V variance, 2σ_P std-dev |
| 3× (3θ) | **9×** | 3× | 300 shares → 9V variance, 3σ_P std-dev |
| 10× (10θ) | **100×** | 10× | 1000 shares → 100V variance, 10σ_P std-dev |

**The "Aha!" Moment**: A 10× levered position has 10× the std-dev (linear in shares) but **100× the variance**. Whether you call that "10× riskier" or "100× riskier" depends on which scale you use, so always state the scale. This is why:
- LTCM collapsed in 1998 (huge leverage → variance and tail risk exploded)
- Individual traders blow up their accounts (margin = leverage = quadratic variance growth)
- Risk managers obsess over position limits (a small bump in size = a sizeable bump in std-dev and a much larger bump in variance / VaR)

**Step 2: Time Horizon Scaling**
**Substep 2a: The Relationship**
Risk scales **linearly** with time:
- Double time (2T) → double variance (2θ²σ²T)
- Triple time (3T) → triple variance (3θ²σ²T)

**Substep 2b: Why Linear?**
This reflects the accumulation of uncertainty over time - each additional time period adds more risk.

**Step 3: Combined Effect**
**Substep 3a: The Formula**
Var(P&L) = θ²σ²T

**Substep 3b: Risk Factors**
- **θ²**: Position size effect (quadratic)
- **σ²**: Volatility effect (quadratic)
- **T**: Time effect (linear)

**Step 4: Financial Implications**

**Substep 4a: Position Sizing**
- **Critical importance**: Small changes in position size have large risk impacts
- **Risk management**: Position limits are essential for risk control
- **Portfolio theory**: This is the foundation of modern portfolio theory

**Substep 4b: Time Management**
- **Time decay**: Risk accumulates linearly with time
- **Holding period**: Longer positions have higher risk
- **Risk management**: Time limits are important for risk control

**Substep 4c: Volatility Impact**
- **Volatility matters**: Higher σ means higher risk for the same position size
- **Market conditions**: Risk increases during volatile periods
- **Risk management**: Volatility-adjusted position sizing is crucial

**🎯 Key Insights**:

1. **Risk-Return Tradeoff**: The quadratic relationship between position size and risk is fundamental to finance
2. **Time Accumulation**: Risk accumulates linearly with time, making time management crucial
3. **Volatility Dependence**: Risk depends on the square of volatility, making volatility forecasting important
4. **Position Sizing**: This relationship is the foundation of risk management and portfolio theory

**💡 Practical Application**: 
This is why risk management systems use position limits, time limits, and volatility adjustments - they're all based on this fundamental relationship between position size, time, and risk.

**🔑 Key Takeaway**: 
The risk of a trading strategy depends on the square of the position size and linearly on the time horizon, making both position sizing and time management crucial for risk control.

<a id="exercise-14"></a>
### Exercise 14: Time-Varying Position

**Problem**: A trader holds θ(t) = t shares of a stock with dS(t) = σS₀dB(t) (assume S₀ constant for simplicity).
- (a) Express their P&L over [0,T] as a stochastic integral
- (b) Compute E[P&L] and Var(P&L)
- (c) Compare the risk to holding a constant position of T/2 shares

**Solution**:

We'll analyze this time-varying position strategy step-by-step and understand why timing matters for risk.

**Part (a): P&L as Stochastic Integral**

**Step 1: Understanding the Setup**
- **Position**: θ(t) = t shares (grows linearly with time)
- **Price process**: dS(t) = σS₀dB(t), so S(t) = S₀ + σS₀B(t)
- **Goal**: Express P&L as a stochastic integral

**Step 2: P&L Calculation**
**Substep 2a: The Stochastic Integral**

$$
\text{PnL} = \int_0^T \theta(t)   dS(t) = \int_0^T t \cdot \sigma S_0   dB(t)
$$


**Substep 2b: Simplify**

$$
= \sigma S_0 \int_0^T t   dB(t)
$$


**Part (b): Mean and Variance**

**Step 1: Computing the Mean**
**Substep 1a: Apply Linearity**
E[σS₀∫₀ᵀ t dB(t)] = σS₀E[∫₀ᵀ t dB(t)]

**Substep 1b: Use Martingale Property**
From Exercise 4, we know E[∫₀ᵀ t dB(t)] = 0, so:
E[P&L] = σS₀ · 0 = 0

**Step 2: Computing the Variance**
**Substep 2a: Using Itô Isometry**

$$
\text{Var}(\text{PnL}) = E\left[\left(\sigma S_0 \int_0^T t   dB(t)\right)^2\right]
$$


**Substep 2b: Apply Itô Isometry**

$$
= (\sigma S_0)^2 \int_0^T E[t^2]   dt
$$


**Substep 2c: Compute the Integral**

$$
= (\sigma S_0)^2 \int_0^T t^2   dt = (\sigma S_0)^2 \cdot \frac{T^3}{3}
$$


**Part (c): Risk Comparison**

**Step 1: Constant Position Strategy**
**Substep 1a: Setup**
Hold θ = T/2 shares throughout [0,T]

**Substep 1b: P&L**
P&L = (T/2)σS₀B(T)

**Substep 1c: Variance**
Var(P&L) = (T/2)²(σS₀)²T = (σS₀)²T³/4

**Step 2: Time-Varying Position Strategy**
**Substep 2a: Setup**
Hold θ(t) = t shares at time t

**Substep 2b: Variance**
Var(P&L) = (σS₀)²T³/3

**Step 3: Risk Comparison**
**Substep 3a: Calculate Variance Ratio**
Variance ratio = (T³/3)/(T³/4) = 4/3 ≈ 1.33

**Substep 3b: Interpretation**
The time-varying strategy has **≈ 33% more variance** than the constant strategy (and `√(4/3) ≈ 1.155×` the std-dev, i.e. roughly 15.5% more std-dev). When we say "riskier" we mean the variance comparison; the std-dev gap is smaller.

**Step 4: Why This Happens**

**Substep 4a: Average Position Size**
Both strategies have the same average position size (T/2), but different risk profiles.

**Substep 4b: Timing Effect**
The time-varying strategy:
- Starts with θ(0) = 0 shares, ends with θ(T) = T shares
- Has higher exposure in later periods — and what matters for variance is the *instantaneous size of θ*, not "remaining time"
- Each Brownian increment dB(t) contributes `θ(t) dB(t)` to P&L, so it contributes `θ(t)² dt` to the variance integral

**Step 5: Financial Interpretation**

**Substep 5a: Risk Accumulation**
The time-varying strategy is riskier because the Itô isometry weights θ **quadratically** in time:
1. **Variance integrand is θ(t)²**: with θ(t) = t, the integrand is `t²`, which is large at late t
2. **Total variance** = `∫₀ᵀ t² dt = T³/3` vs. constant-θ = `∫₀ᵀ (T/2)² dt = T³/4`
3. **What drives the gap**: the size of θ at each instant, not the time remaining after that instant

**Substep 5b: Practical Implications**
1. **Risk management**: Timing of exposure is crucial for risk control
2. **Connection to DCA**: θ(t)=t mirrors the dollar-cost-averaging *mechanism* of accumulating exposure over time. Whether DCA actually lowers risk relative to a lump-sum buy depends on the comparison you choose — see Ex 15 for the sharper concentration-vs-spread comparison.
3. **Trading strategies**: The timing of position changes affects overall risk

**🎯 Key Insights**:

1. **Timing Matters**: When you take risk affects the total risk, even with the same average exposure
2. **Risk Accumulation**: Later positions are riskier because they have more time for risk to accumulate
3. **Position Sizing**: The timing of position changes is as important as the position size itself
4. **Risk Management**: This is why risk management systems must account for the timing of exposure

**💡 Practical Application**: 
The position function θ(t)=t mirrors the dollar-cost-averaging mechanism (gradually accumulating exposure over time). Whether DCA actually lowers risk versus a particular alternative is a separate, comparison-dependent question — Ex 15 makes the cleanest version of that comparison precise.

**🔑 Key Takeaway**: 
The timing of risk exposure matters as much as the amount of exposure - this is a fundamental principle of risk management that goes beyond simple position sizing.

<a id="exercise-15"></a>
### Exercise 15: Risk Management - The Time Diversification Puzzle 🧩

**Problem**: Consider two strategies: 
- Strategy A: Hold 1 share for the entire period [0,T]
- Strategy B: Hold 2 shares for [0,T/2], then 0 shares for [T/2,T]
   
Both have the same total "share-time" exposure. Compute and compare their P&L variances. What does this tell you about timing of risk exposure?

**Solution**:

**🎯 Why This Is Mind-Bending**: Two traders with the SAME total exposure (same total number of share-hours) end up with DIFFERENT variance levels. How is that possible? This is the puzzle that explains why concentrating exposure in a shorter window is riskier in variance than spreading it out — the same intuition behind VIX futures term-structure trading and many "timing matters" stories in risk management.

**The Setup - The "Fair" Comparison**:
- **Strategy A**: Hold 1 share for 1 year = **1 share-year** of exposure
- **Strategy B**: Hold 2 shares for 6 months = 2 × 0.5 = **1 share-year** of exposure

Same total exposure, but... let's see what happens!

We'll analyze these two strategies step-by-step to understand why timing of risk exposure matters for risk management.

**Step 1: Understanding the Problem**

Both strategies have the same total exposure (T share-time), but different timing patterns:
- **Strategy A**: Spread exposure evenly over the full window
- **Strategy B**: Concentrate the same share·time budget into the first half

**Step 2: Strategy A - Constant Position**

**Substep 2a: Position Function**
θ(t) = 1 for all t ∈ [0,T]

**Substep 2b: P&L Calculation**
P&L = ∫₀ᵀ 1 · dB(t) = B(T)

**Substep 2c: Variance**
Var(B(T)) = T

**Step 3: Strategy B - Time-Varying Position**

**Substep 3a: Position Function**
θ(t) = 2 for t ∈ [0,T/2], θ(t) = 0 for t ∈ (T/2,T]

**Substep 3b: P&L Calculation**
P&L = ∫₀ᵀ θ(t)dB(t) = ∫₀ᵀ/² 2dB(t) + ∫ᵀ/²ᵀ 0dB(t) = 2B(T/2)

**Substep 3c: Variance**
Var(2B(T/2)) = 4Var(B(T/2)) = 4(T/2) = 2T

**Step 4: Risk Comparison - The Shocking Result**

**Substep 4a: Calculate the Ratios**
- **Strategy A variance**: T
- **Strategy B variance**: 2T
- **Variance ratio**: 2T/T = **2** (Strategy B has 2× the variance)
- **Std-dev ratio**: √2 ≈ **1.41** (Strategy B has ≈ 41% more std-dev)

**Substep 4b: The Shocking Truth**

Strategy B has **2× the variance** (equivalently, **√2 ≈ 1.41× the std-dev**) of Strategy A, even though both have the same total share-time exposure!

**Let's make this concrete**:
Suppose T = 1 year, S₀ = USD 100, and σ = 20% per year. Then "1 share" of P&L `B(T)` is rescaled to dollars by `σ · S₀ · √T = 0.20 · 100 · 1 = USD 20` per unit standard deviation. With those numbers:

| Strategy | Exposure | Risk (Std Dev) | 95% Confidence Interval |
|----------|----------|----------------|------------------------|
| **Strategy A** (spread evenly) | 1 share-year | USD 20 | ±USD 39 |
| **Strategy B** (front-loaded) | 1 share-year | USD 28 | ±USD 55 |

Same exposure, but Strategy B could lose **USD 16 more** at the 95% level!

**The "Aha!" Moment**: It's not just the total share·time budget that matters — it's how that budget is *shaped* in time. The variance integrand is `θ(t)²`, so concentrating shares into a shorter window squares the height inside the integral, which beats the shortening of the integration interval.

**Step 5: Why This Happens**

**Substep 5a: Exposure Analysis**
Both strategies have total exposure of T share-time, but different risk profiles.

**Substep 5b: Timing Effect**
Strategy B is riskier because the variance integrand `θ²(t)` weights position size **quadratically**:
1. **Strategy A**: `∫₀ᵀ 1² dt = T`
2. **Strategy B**: `∫₀^(T/2) 2² dt = 4 · T/2 = 2T`
3. **Mechanism**: doubling shares for half the time *squares* the height (×4) inside the integral, which beats the halved time-width (÷2) — net 2× variance. Same share·time budget, but variance weights θ quadratically.

**Step 6: Financial Interpretation - Real-World Applications**

**Substep 6a: The Fundamental Risk Management Principle**

For the same total exposure, **diversifying over time reduces risk** compared to concentrating exposure.

This isn't just theory—it's why these strategies exist:

**Substep 6b: Practical Applications You've Actually Seen**

**1. Concentrating exposure in time increases variance**

Strategy B (front-load 2 shares for [0, T/2], then 0) and Strategy A (1 share throughout) both have the same `share·time = T` exposure budget — yet Strategy B has 2× the variance (√2× the std-dev). The mechanism is purely the `∫θ²(t) dt` factor in Itô isometry: concentrating shares in a shorter window squares the larger height inside the integral.

This is the same principle that makes a concentrated bet (twice the position for half the time) riskier in *variance* than a spread bet (the same shares stretched over the full window). Note that Strategy A is **not** dollar-cost averaging (which would *grow* the position over time, not hold it constant) and Strategy B is **not** a one-shot lump-sum buy (which would buy once then hold for the full T) — the right analogy here is "concentrated exposure window vs. spread-out exposure window," not DCA vs. lump-sum.

**Quantitative restatement**: For the same total share·time budget,
- Variance reduction (spread vs. concentrated): 1 - T/(2T) = **50%**
- Std-dev reduction: 1 - √(T/(2T)) = 1 - 1/√2 ≈ **29%**

Both numbers describe the same effect on different scales — variance halves, std-dev shrinks by ~29%.

**2. 401(k) Contributions**
Why do employers spread contributions across paychecks instead of giving you a lump sum annually? **This exercise is why!** Spreading reduces risk.

**3. Vesting Schedules**
Why do startups vest stock options over 4 years instead of giving them all upfront? Risk management—both for the company AND the employee.

**4. Rebalancing Strategies**
Why do portfolios rebalance quarterly instead of setting and forgetting? This timing effect means WHEN you adjust positions affects total risk.

**5. VIX Term Structure Trading**
Professional volatility traders exploit this timing effect. Selling front-month VIX (concentrated exposure) has different risk than selling back-month VIX (spread exposure).

**Step 7: Deep Insights**

**Substep 7a: Why Concentrating Exposure is Riskier**
The variance integrand is `θ(t)²`, so what matters is the **size of θ at each instant**, not "how much time is left after that instant":
- Doubling the position size squares its contribution to the variance integrand (×4)
- Halving the window only halves the integration interval (÷2)
- Net effect: 2× variance for the same total share·time budget

**Substep 7b: Risk Management Implications**
1. **Position timing**: When you take risk affects the total risk
2. **Risk diversification**: Spreading risk over time reduces overall risk
3. **Risk management**: This is why risk management systems must account for the timing of exposure

**🎯 Key Insights**:

1. **Same Exposure, Different Risk**: Both strategies have the same total exposure but different risk profiles
2. **Concentration Risk**: Concentrating exposure in one period increases risk
3. **Timing Matters**: When you take risk affects the total risk
4. **Risk Diversification**: Spreading risk over time reduces overall risk

**💡 Practical Application**: 
For the same total share·time budget, concentrating that exposure in a shorter window (Strategy B) yields **2× the variance** (√2× the std-dev) of spreading it across the full window (Strategy A). The mechanism is the `∫θ²(t) dt` factor in the Itô isometry — squaring a larger height inside the integral dominates any shortening of the time window.

**🔑 Key Takeaway**: 
The timing of risk exposure matters as much as the amount of exposure — this is a fundamental principle of risk management that goes beyond simple position sizing.

**⚠️ Risk Management Lesson**: 
This exercise demonstrates why risk management systems must account for the timing of exposure, not just the amount of exposure. Concentrating exposure in one period can significantly increase variance, even with the same total share·time budget.

---

## Part D: Advanced Computations (Exercises 16-18)

<a id="exercise-16"></a>
### Exercise 16: Covariance Formula

**Problem**: Let M₁(t) = ∫₀ᵗ X(s)dB(s) and M₂(t) = ∫₀ᵗ Y(s)dB(s). Show that:

$$
E[M_1(t)M_2(t)] = \int_0^t E[X(s)Y(s)]ds
$$

Apply this to compute Cov(∫₀ᵗ s dB(s), ∫₀ᵗ B(s)dB(s)).

**Solution**:

We'll prove this fundamental covariance formula step-by-step and then apply it to understand the relationship between different stochastic integrals.

**Step 1: Understanding the Problem**

We need to find a general formula for the covariance of two stochastic integrals. This is crucial for understanding the risk of portfolios with multiple strategies.

**Step 2: The Key Identity**

**Substep 2a: The Polarization Identity**
We'll use the identity 4XY = (X+Y)² - (X-Y)²

Let Z₁ = X + Y and Z₂ = X - Y, then:

$$
4XY = Z_1^2 - Z_2^2
$$


**Substep 2b: Why This Works**
This identity allows us to express the product XY in terms of squares, which we can handle using the Itô isometry.

**Step 3: Applying to Stochastic Integrals**

**Substep 3a: Apply the Identity**

$$
4E[M_1(t)M_2(t)] = E\left[\left(\int_0^t (X(s) + Y(s))dB(s)\right)^2\right] - E\left[\left(\int_0^t (X(s) - Y(s))dB(s)\right)^2\right]
$$


**Substep 3b: Use Itô Isometry**

$$
= \int_0^t E[(X(s) + Y(s))^2]ds - \int_0^t E[(X(s) - Y(s))^2]ds
$$


**Step 4: Expanding and Simplifying**

**Substep 4a: Expand the First Term**

$$
E[(X(s) + Y(s))^2] = E[X^2(s) + 2X(s)Y(s) + Y^2(s)]
$$


**Substep 4b: Expand the Second Term**

$$
E[(X(s) - Y(s))^2] = E[X^2(s) - 2X(s)Y(s) + Y^2(s)]
$$


**Substep 4c: Take the Difference**

$$
= \int_0^t [E[X^2(s)] + 2E[X(s)Y(s)] + E[Y^2(s)]]ds - \int_0^t [E[X^2(s)] - 2E[X(s)Y(s)] + E[Y^2(s)]]ds
$$


**Substep 4d: Simplify**

$$
= \int_0^t 4E[X(s)Y(s)]ds
$$


**Step 5: Final Result**

**Substep 5a: Divide by 4**

$$
E[M_1(t)M_2(t)] = \int_0^t E[X(s)Y(s)]ds
$$


**Substep 5b: Covariance Formula**

$$
\text{Cov}(M_1(t), M_2(t)) = E[M_1(t)M_2(t)] - E[M_1(t)]E[M_2(t)] = \int_0^t E[X(s)Y(s)]ds - 0 \cdot 0
$$


$$
= \int_0^t E[X(s)Y(s)]ds
$$


**Step 6: Application to Specific Case**

**Substep 6a: Identify X(s) and Y(s)**
- M₁(t) = ∫₀ᵗ s dB(s) → X(s) = s
- M₂(t) = ∫₀ᵗ B(s)dB(s) → Y(s) = B(s)

**Substep 6b: Compute E[X(s)Y(s)]**

$$
E[X(s)Y(s)] = E[s \cdot B(s)] = s \cdot E[B(s)] = s \cdot 0 = 0
$$


**Substep 6c: Apply the Formula**

$$
E[M_1(t)M_2(t)] = \int_0^t E[s \cdot B(s)]ds = \int_0^t 0   ds = 0
$$


**Substep 6d: Covariance**

$$
\text{Cov}(M_1(t), M_2(t)) = 0 - 0 \cdot 0 = 0
$$


**Step 7: Financial Interpretation**

**Substep 7a: What This Means**
The stochastic integrals ∫₀ᵗ s dB(s) and ∫₀ᵗ B(s)dB(s) are uncorrelated.

**Substep 7b: Why This Makes Sense**
This makes sense because:
- s (deterministic) and B(s) (random) are independent
- The strategies have different risk profiles
- One is based on time, the other on the stock price

**Step 8: Practical Implications**

**Substep 8a: Portfolio Risk**
This formula is crucial for computing the risk of portfolios with multiple trading strategies.

**Substep 8b: Risk Management**
Understanding the covariance between different strategies is essential for risk management and portfolio optimization.

**🎯 Key Insights**:

1. **Itô isometry, bilinear form**: The expected product of two Itô integrals equals the integral of the expected product of their integrands: `E[M₁(t)M₂(t)] = ∫₀ᵗ E[X(s)Y(s)] ds`. When both `M₁` and `M₂` have mean zero — which holds for L² integrands by Exercise 4 — the LHS equals `Cov(M₁(t), M₂(t))`. When `X` and `Y` are deterministic, `E[XY] = X · Y`.
2. **Independence**: When the product `X(s) · Y(s)` has mean zero (e.g. one factor is deterministic and the other a mean-zero stochastic process), the two stochastic integrals are uncorrelated
3. **Portfolio Risk**: This formula is essential for computing portfolio risk with multiple strategies
4. **Risk Management**: Understanding correlations between strategies is crucial for risk management

**💡 Practical Application**: 
This formula is used in portfolio risk management to compute the covariance between different trading strategies, which is essential for portfolio optimization and risk control.

**🔑 Key Takeaway**: 
The expected product of two stochastic integrals depends on the expected product of their integrands (`E[M₁(t)M₂(t)] = ∫₀ᵗ E[X(s)Y(s)] ds`). Because Itô integrals of L² integrands are mean-zero, this expected product *is* the covariance — making the formula a workhorse of portfolio risk management.

<a id="exercise-17"></a>
### Exercise 17: Numerical Implementation

**Problem**: Write pseudocode (or actual code) to numerically approximate ∫₀¹ B(s)dB(s):
- (a) Generate a Brownian path with n = 1000 steps
- (b) Compute the stochastic integral using left-endpoint approximation
- (c) Compare with the theoretical value ½B²(1) - ½
- (d) Repeat 10,000 times and verify that the approximation converges

**Solution**:

We'll implement a numerical approximation of the famous integral ∫₀¹ B(s)dB(s) and verify our theoretical results.

**Part (a): Generate Brownian Path**

**Step 1: Understanding the Setup**
We need to generate a Brownian motion path with n = 1000 steps and compute the stochastic integral numerically.

**Step 2: Brownian Motion Generation**
```python
import numpy as np

def generate_brownian_path(n=1000):
    """
    Generate a Brownian motion path with n steps
    """
    dt = 1/n
    t = np.linspace(0, 1, n+1)
    dB = np.sqrt(dt) * np.random.randn(n)
    B = np.concatenate(([0.0], np.cumsum(dB)))  # B[0] = 0, B[1] = dB[0], etc.
    return t, B, dB
```

**Part (b): Left-Endpoint Approximation**

**Step 1: Understanding the Method**
The left-endpoint approximation uses the value of B at the left endpoint of each interval.

**Step 2: Implementation**
```python
def approximate_stochastic_integral(B, dB):
    """
    Approximate ∫₀¹ B(s)dB(s) using left-endpoint method
    """
    integral_approx = 0
    for i in range(len(dB)):
        integral_approx += B[i] * dB[i]
    return integral_approx
```

**Part (c): Compare with Theoretical Value**

**Step 1: Theoretical Formula**
From Exercise 8, we know: ∫₀¹ B(s)dB(s) = ½B²(1) - ½

**Step 2: Implementation**
```python
def theoretical_value(B):
    """
    Compute the theoretical value ½B²(1) - ½
    """
    return 0.5 * B[-1]**2 - 0.5
```

**Part (d): Complete Implementation**

**Step 1: Full Simulation**
```python
def simulate_integral(n=1000, num_simulations=10000):
    """
    Approximate ∫₀¹ B(s)dB(s) using left-endpoint method
    """
    results = []
    
    for sim in range(num_simulations):
        # Generate Brownian motion path
        t, B, dB = generate_brownian_path(n)
        
        # Left-endpoint approximation
        integral_approx = 0
        for i in range(n):
            integral_approx += B[i] * dB[i]
        
        # Theoretical value
        theoretical = 0.5 * B[-1]**2 - 0.5
        
        results.append({
            'approximation': integral_approx,
            'theoretical': theoretical,
            'error': abs(integral_approx - theoretical)
        })
    
    return results
```

**Step 2: Analysis**
```python
# Run the simulation
results = simulate_integral()

# Analyze results
approximations = [r['approximation'] for r in results]
theoreticals = [r['theoretical'] for r in results]
errors = [r['error'] for r in results]

print(f"Mean approximation: {np.mean(approximations):.6f}")
print(f"Mean theoretical: {np.mean(theoreticals):.6f}")
print(f"Mean error: {np.mean(errors):.6f}")
print(f"Std error: {np.std(errors):.6f}")
```

**Step 3: Expected Results (n = 1000, 10,000 paths)**

The signed error is `error = integral_approx - theoretical = ½(1 - Σ(ΔB)²) = -½(Σ(ΔB)² - 1)`, since the left-endpoint Itô sum satisfies `Σ B(tᵢ)ΔB = ½B(1)² - ½Σ(ΔB)²` while the theoretical value is `½B(1)² - ½`. (The distribution of the error is symmetric, so std and mean-|err| below are unaffected by the sign.) So:

- **Mean approximation** ≈ 0 (martingale property)
- **Mean theoretical** ≈ 0 (martingale property)
- **Mean signed error** ≈ 0 (the error is mean-zero by construction: E[Σ(ΔB)²] = 1)
- **Std of signed error** ≈ 1/√(2n) ≈ 0.0224 for n = 1000 (since Var(Σ(ΔB)²) = 2/n and the error is half of that deviation)
- **Mean absolute error** ≈ √(2/π) · (1/√(2n)) ≈ 0.0178 for n = 1000

**Note**: If you redefine `error = abs(integral_approx - theoretical)` as the code above does, then `np.mean(errors) ≈ 0.018`, not `0`. Be careful to distinguish *signed* error (mean-zero) from *absolute* error (the printed `mean(errors)`).

**Step 4: Verification**

**Substep 4a: Convergence**
The standard deviation of the error scales as `1/√n` (signed error has variance `1/(2n)`). So to **halve** the typical error you must **quadruple** the number of steps — Euler-type weak convergence at rate 1/2.

**Substep 4b: Error Analysis**
As n grows, both the signed-error std and the mean absolute error shrink at the `1/√n` rate, confirming the numerical method behaves as the L² theory predicts.

**Step 5: Financial Interpretation**

**Substep 5a: What This Represents**
This numerical implementation represents the P&L from a strategy that holds B(s) shares at time s.

**Substep 5b: Risk Management**
The numerical approximation is crucial for risk management systems that need to compute the risk of complex trading strategies.

**🎯 Key Insights**:

1. **Numerical Verification**: The numerical approximation confirms our theoretical results
2. **Convergence**: The method converges to the theoretical value as n → ∞
3. **Practical Implementation**: This shows how to implement stochastic integrals in practice
4. **Risk Management**: Numerical methods are essential for real-world risk management

**💡 Practical Application**: 
This numerical implementation is used in risk management systems to compute the risk of complex trading strategies that can't be solved analytically.

**🔑 Key Takeaway**: 
Numerical methods are essential for implementing stochastic calculus in practice, and they provide a way to verify theoretical results.

<a id="exercise-18"></a>
### Exercise 18: Delta-Hedging P&L - Why Hedging Isn't Free 💰

**Problem**: Consider a derivative with value V(S,t) where S(t) follows dS(t) = σS(t)dB(t). A trader delta-hedges by holding Δ(t) = ∂V/∂S shares.
- (a) Express the hedging P&L as a stochastic integral
- (b) If V = S², show that the hedging strategy involves computing ∫₀ᵗ 2S(u)dS(u)
- (c) Explain why this is different from the change in V itself

**Solution**:

**🎯 The Big Question**: If you own a derivative (like an option) and hedge it perfectly by holding Δ shares, shouldn't your P&L exactly match the derivative's value change? Spoiler: **NO!** There's a mysterious "cost" that appears due to randomness. This cost is where the Black-Scholes equation comes from.

**The Setup - A Trader's Dilemma**:
- You sold a derivative worth V(S,t) to a client
- You want to hedge by holding Δ = ∂V/∂S shares
- Question: Does your hedging P&L exactly match the derivative value change?
- Answer: **Almost, but not quite...** there's a correction term!

We'll analyze delta-hedging step-by-step to understand why it's not a perfect hedge and what the "cost" of hedging represents.

**Part (a): Hedging P&L as Stochastic Integral**

**Step 1: Understanding Delta-Hedging**
Delta-hedging is a strategy where a trader holds Δ(t) = ∂V/∂S shares to replicate the derivative's price sensitivity.

**Step 2: The Hedging Strategy**
- **Position**: Hold Δ(t) = ∂V/∂S shares at time t
- **Stock price**: dS(t) = σS(t)dB(t)
- **Goal**: Replicate the derivative's price changes

**Step 3: Hedging P&L**
The P&L from the hedging strategy is:

$$
\text{Hedging PnL} = \int_0^t \Delta(u)dS(u) = \int_0^t \frac{\partial V}{\partial S}(S(u),u) \cdot \sigma S(u)dB(u)
$$


**Part (b): Specific Case - V = S²**

**Step 1: Compute the Delta**

$$
\Delta(t) = \frac{\partial V}{\partial S} = \frac{\partial}{\partial S}(S^2) = 2S
$$


**Step 2: Hedging P&L**

$$
\text{Hedging PnL} = \int_0^t \Delta(u)dS(u) = \int_0^t 2S(u)dS(u)
$$


**Step 3: Compute the Integral**
**Substep 3a: Use the Chain Rule**
We know that d(S²) = 2SdS + (dS)²

**Substep 3b: Apply to Our Case**

$$
\int_0^t 2S(u)dS(u) = \int_0^t d(S^2(u)) - \int_0^t (dS(u))^2
$$


**Substep 3c: Use (dS)² = σ²S²dt**

$$
\int_0^t 2S(u)dS(u) = \int_0^t d(S^2(u)) - \int_0^t \sigma^2 S^2(u)du
$$


**Substep 3d: Evaluate the First Integral**

$$
\int_0^t d(S^2(u)) = S^2(t) - S^2(0)
$$


**Substep 3e: Final Result**

$$
\text{Hedging PnL} = S^2(t) - S^2(0) - \sigma^2 \int_0^t S^2(u)du
$$


**Part (c): Difference from Change in V**

**Step 1: Change in Derivative Value**
**Substep 1a: Direct Calculation**
V(t) - V(0) = S²(t) - S²(0)

**Substep 1b: What This Represents**
This is the actual change in the derivative's value.

**Step 2: Hedging P&L**
**Substep 2a: From Part (b)**
Hedging P&L = S²(t) - S²(0) - σ²∫₀ᵗ S²(u)du

**Substep 2b: What This Represents**
This is the P&L from the hedging strategy.

**Step 3: The Difference**
**Substep 3a: Calculate the Difference**
Difference = (S²(t) - S²(0)) - (S²(t) - S²(0) - σ²∫₀ᵗ S²(u)du) = σ²∫₀ᵗ S²(u)du

**Substep 3b: Interpretation**
The hedging P&L has an extra term -σ²∫₀ᵗ S²(u)du compared to the change in V.

**Step 4: Financial Interpretation - The Cost of Removing Randomness**

**Substep 4a: Why the Difference Exists**

Let's understand what's happening with a side-by-side comparison:

| **What Changes** | **What You Get from Hedging** | **Difference** |
|-----------------|------------------------------|----------------|
| V(t) - V(0) = S²(t) - S²(0) | Hedging P&L = S²(t) - S²(0) - σ²∫S²(u)du | **-σ²∫S²(u)du** |
| Derivative value change | Replication P&L | **The "Cost"** |

**The Three Key Insights**:

1. **Perfect hedge (classical)**: If there were no randomness (σ = 0), hedging P&L would exactly equal the change in V. The cost term vanishes!

2. **Stochastic correction**: The extra term -σ²∫₀ᵗ S²(u)du accounts for the quadratic variation of S(t). This is the "tax" randomness extracts!

3. **Hedging cost**: The trader pays a cost of σ²∫₀ᵗ S²(u)du to maintain the hedge. This is where option prices come from!

**Substep 4b: What This Means in Dollars**

**Concrete example**: Suppose you're hedging V = S² for a stock starting at S₀ = USD 100 with σ = 20% over T = 1 year, with `dS = σ S dB` so `S(u) = S₀ exp(σ B(u) − σ²u/2)` and `E[S²(u)] = S₀² e^{σ²u}`.

The expected cost term is

`E[σ²∫₀ᵀ S²(u) du] = σ² · S₀² · (e^{σ²T} − 1)/σ² = S₀² (e^{σ²T} − 1)`

Plugging in `S₀ = 100`, `σ² T = 0.04`: `100² · (e^{0.04} − 1) ≈ 10000 · 0.0408 ≈ USD 408`. To first order in `σ²T`, this is `S₀²σ²T = 10000 · 0.04 = USD 400`.

- **Derivative value change**: Might be +USD 500 or −USD 500 (random, depends on `S(1)`)
- **Expected hedging P&L vs. value change**: Hedging P&L is on average **USD 400 lower** than `V(T) − V(0)` (the cost term `σ²∫S²(u)du` has expectation ≈ USD 408)
- **The "cost"**: You pay roughly USD 400 on average to eliminate the randomness — this is the gamma·variance bill from `½σ²S²·V_{SS}` integrated over the year

**The "Aha!" Moment**: 
- **Risk elimination**: The hedging strategy eliminates the stochastic risk ✓
- **Cost of hedging**: But you pay σ²∫S²(u)du to do it! 💰
- **This is option pricing**: This cost is exactly why options have value—you're paying someone to take on the hedging cost!

**Why This Matters**:
- **Black-Scholes equation**: The -½σ²S²∂²V/∂S² term in the BS PDE is precisely this hedging cost
- **Theta decay**: Options lose value over time because you're paying this hedging cost daily
- **Vega risk**: Higher volatility σ → higher hedging cost → higher option prices

**Step 5: Deep Insights**

**Substep 5a: Why Delta-Hedging Isn't Perfect**
Delta-hedging doesn't perfectly replicate the derivative value because:
1. **Quadratic variation**: The stochastic nature of S(t) introduces correction terms
2. **Continuous rebalancing**: The hedge needs to be continuously rebalanced
3. **Transaction costs**: Real-world hedging involves transaction costs

**Substep 5b: Practical Implications**
1. **Risk management**: This cost must be accounted for in risk management
2. **Pricing**: The cost of hedging affects derivative pricing
3. **Strategy**: This is why delta-hedging is not a perfect strategy

**🎯 Key Insights**:

1. **Hedging Cost**: Delta-hedging has a cost that depends on the quadratic variation of the underlying
2. **Risk Elimination**: The cost is the price of eliminating stochastic risk
3. **Imperfect Hedge**: Delta-hedging is not a perfect hedge due to stochastic corrections
4. **Risk Management**: This cost must be accounted for in risk management systems

**💡 Practical Application**: 
This is why risk management systems must account for the cost of hedging when pricing derivatives and managing risk.

**🔑 Key Takeaway**: 
Delta-hedging doesn't perfectly replicate the derivative value - there's always a stochastic correction term that represents the "cost" of hedging, which is the price of eliminating stochastic risk.

---

## Part E: Theoretical Extensions (Exercises 19-20)

<a id="exercise-19"></a>
### Exercise 19: L² Convergence

**Problem**: Let X(t) = B(t) and approximate it by simple processes:

$$
X_n(t) = \sum_{i=0}^{n-1} B(i/n) I_{(i/n, (i+1)/n]}(t)
$$

- (a) Show that ∫₀¹ E[(X(t) - Xₙ(t))²]dt → 0 as n → ∞
- (b) Conclude that ∫₀¹ Xₙ(t)dB(t) converges to ∫₀¹ B(t)dB(t) in L²

**Solution**:

We'll prove the L² convergence step-by-step, which is fundamental to extending the Itô integral beyond simple processes.

**Part (a): L² Convergence**

**Step 1: Understanding the Problem**
We need to show that the simple process approximation Xₙ(t) converges to B(t) in L² norm.

**Step 2: Define the Error**
**Substep 2a: Error Function**

$$
X(t) - X_n(t) = B(t) - B(i/n)   \text{for } t \in (i/n, (i+1)/n]
$$


**Substep 2b: What This Represents**
This is the error between the continuous Brownian motion and its step function approximation.

**Step 3: Compute the L² Norm**
**Substep 3a: Set Up the Integral**

$$
\int_0^1 E[(X(t) - X_n(t))^2]dt = \sum_{i=0}^{n-1} \int_{i/n}^{(i+1)/n} E[(B(t) - B(i/n))^2]dt
$$


**Substep 3b: Why This Works**
We break the integral into pieces corresponding to each step of the approximation.

**Step 4: Use Independence of Increments**
**Substep 4a: Key Property**
For t ∈ (i/n, (i+1)/n], the increment B(t) - B(i/n) is independent of the past.

**Substep 4b: Compute the Expectation**

$$
E[(B(t) - B(i/n))^2] = t - i/n
$$


**Step 5: Compute the Integral**
**Substep 5a: For Each Interval**

$$
\int_{i/n}^{(i+1)/n} (t - i/n)dt = \int_0^{1/n} u   du = \frac{1}{2n^2}
$$


**Substep 5b: Sum Over All Intervals**

$$
\int_0^1 E[(X(t) - X_n(t))^2]dt = \sum_{i=0}^{n-1} \frac{1}{2n^2} = n \cdot \frac{1}{2n^2} = \frac{1}{2n}
$$


**Step 6: Take the Limit**

$$
\lim_{n \to \infty} \int_0^1 E[(X(t) - X_n(t))^2]dt = \lim_{n \to \infty} \frac{1}{2n} = 0
$$


**Part (b): L² Convergence of Integrals**

**Step 1: Understanding the Goal**
We need to show that the stochastic integrals of the approximations converge to the integral of the limit.

**Step 2: Use Itô Isometry**
**Substep 2a: Set Up the Problem**

$$
E\left[\left(\int_0^1 X_n(t)dB(t) - \int_0^1 B(t)dB(t)\right)^2\right]
$$


**Substep 2b: Apply Linearity**

$$
= E\left[\left(\int_0^1 (X_n(t) - B(t))dB(t)\right)^2\right]
$$


**Step 3: Apply Itô Isometry**
**Substep 3a: Use the Isometry**

$$
= \int_0^1 E[(X_n(t) - B(t))^2]dt
$$


**Substep 3b: Connect to Part (a)**
From part (a), we know this converges to 0 as n → ∞.

**Step 4: Conclusion**

$$
\int_0^1 X_n(t)dB(t) \xrightarrow{L^2} \int_0^1 B(t)dB(t)
$$


**Step 5: Financial Interpretation**

**Substep 5a: What This Means**
This proves that the L² extension of the Itô integral works - we can approximate any process in M²[0,1] by simple processes, and the integrals converge.

**Substep 5b: Practical Implications**
1. **Numerical methods**: This justifies numerical approximation methods
2. **Risk management**: This allows us to compute risk for complex strategies
3. **Model validation**: This provides a way to validate stochastic models

**Step 6: Deep Insights**

**Substep 6a: Why L² Convergence Matters**
L² convergence is crucial because:
1. **Itô isometry**: It allows us to use the Itô isometry for complex processes
2. **Risk management**: It enables risk computation for sophisticated strategies
3. **Numerical methods**: It justifies numerical approximation methods

**Substep 6b: Connection to Risk Management**
This convergence result is fundamental to risk management systems that need to compute the risk of complex trading strategies.

**🎯 Key Insights**:

1. **L² Extension**: The Itô integral can be extended to any process in M²[0,1] using L² convergence
2. **Approximation Methods**: This justifies numerical approximation methods for stochastic integrals
3. **Risk Management**: This enables risk computation for sophisticated trading strategies
4. **Model Validation**: This provides a way to validate stochastic models against market data

**💡 Practical Application**: 
This convergence result is used in risk management systems to compute the risk of complex trading strategies that can't be solved analytically.

**🔑 Key Takeaway**: 
L² convergence is fundamental to extending the Itô integral beyond simple processes, enabling risk management for sophisticated trading strategies.

<a id="exercise-20"></a>
### Exercise 20: Multidimensional Extension

**Problem**: Consider two independent Brownian motions B₁(t) and B₂(t).
- (a) Define what it means to compute ∫₀ᵗ X₁(s)dB₁(s) + ∫₀ᵗ X₂(s)dB₂(s)
- (b) Derive a two-dimensional Itô isometry formula
- (c) Compute E[(∫₀ᵗ s dB₁(s) + ∫₀ᵗ B₂(s)dB₂(s))²]

**Solution**:

We'll extend the Itô integral to multiple dimensions step-by-step, which is crucial for portfolio risk management.

**Part (a): Multidimensional Stochastic Integral**

**Step 1: Understanding the Setup**
We have two independent Brownian motions B₁(t) and B₂(t), and we want to compute a sum of stochastic integrals.

**Step 2: Definition**
**Substep 2a: The Sum**

$$
\int_0^t X_1(s)dB_1(s) + \int_0^t X_2(s)dB_2(s)
$$


**Substep 2b: What This Represents**
This is the sum of two independent stochastic integrals, each with its own Brownian motion.

**Step 3: Orthogonality Property**
**Substep 3a: Key Insight**
Since B₁(t) and B₂(t) are independent, and X₁, X₂ are square-integrable processes adapted to their respective filtrations, the stochastic integrals are orthogonal martingales (zero covariance).

**Substep 3b: Practical Implication**
Cross terms vanish in second-moment calculations, so we can compute each variance separately and then add them.

**Part (b): Two-Dimensional Itô Isometry**

**Step 1: Understanding the Goal**
We need to find a formula for the variance of the sum of two independent stochastic integrals.

**Step 2: Expand the Square**
**Substep 2a: The Expression**

$$
E\left[\left(\int_0^t X_1(s)dB_1(s) + \int_0^t X_2(s)dB_2(s)\right)^2\right]
$$


**Substep 2b: Expand the Square**

$$
= E\left[\left(\int_0^t X_1(s)dB_1(s)\right)^2\right] + E\left[\left(\int_0^t X_2(s)dB_2(s)\right)^2\right] + 2E\left[\int_0^t X_1(s)dB_1(s) \int_0^t X_2(s)dB_2(s)\right]
$$


**Step 3: Apply Single-Dimensional Itô Isometry**
**Substep 3a: First Two Terms**

$$
= \int_0^t E[X_1^2(s)]ds + \int_0^t E[X_2^2(s)]ds + 2E\left[\int_0^t X_1(s)dB_1(s) \int_0^t X_2(s)dB_2(s)\right]
$$


**Substep 3b: Cross-Term Analysis**
Since B₁(t) and B₂(t) are independent:

$$
E\left[\int_0^t X_1(s)dB_1(s) \int_0^t X_2(s)dB_2(s)\right] = 0
$$


**Step 4: Final Formula**

$$
E\left[\left(\int_0^t X_1(s)dB_1(s) + \int_0^t X_2(s)dB_2(s)\right)^2\right] = \int_0^t E[X_1^2(s)]ds + \int_0^t E[X_2^2(s)]ds
$$


**Part (c): Specific Computation**

**Step 1: Identify the Processes**
**Substep 1a: Given**
X₁(s) = s, X₂(s) = B₂(s)

**Substep 1b: What This Represents**
- First strategy: Hold s shares at time s
- Second strategy: Hold B₂(s) shares at time s

**Step 2: Apply the Formula**
**Substep 2a: Use Part (b)**

$$
E\left[\left(\int_0^t s dB_1(s) + \int_0^t B_2(s)dB_2(s)\right)^2\right] = \int_0^t E[s^2]ds + \int_0^t E[B_2^2(s)]ds
$$


**Step 3: Compute Each Term**
**Substep 3a: First Term**

$$
\int_0^t E[s^2]ds = \int_0^t s^2ds = \frac{t^3}{3}
$$


**Substep 3b: Second Term**

$$
\int_0^t E[B_2^2(s)]ds = \int_0^t s ds = \frac{t^2}{2}
$$


**Step 4: Final Result**

$$
= \frac{t^3}{3} + \frac{t^2}{2}
$$


**Step 5: Financial Interpretation**

**Substep 5a: What This Represents**
This represents the risk of a portfolio with two independent strategies:
- **Strategy 1**: Hold s shares at time s (deterministic exposure)
- **Strategy 2**: Hold B₂(s) shares at time s (stochastic exposure)

**Substep 5b: Risk Decomposition**
- **First term (t³/3)**: Risk from the deterministic strategy
- **Second term (t²/2)**: Risk from the stochastic strategy
- **Total risk**: Sum of individual risks due to independence

**Step 6: Deep Insights**

**Substep 6a: Why Independence Matters**
Independence is crucial because:
1. **Risk separation**: We can compute risk for each strategy separately
2. **Portfolio theory**: This is the foundation of portfolio risk management
3. **Risk management**: This enables sophisticated risk management strategies

**Substep 6b: Practical Implications**
1. **Portfolio risk**: This formula is used to compute portfolio risk
2. **Risk management**: This enables risk management for complex portfolios
3. **Model validation**: This provides a way to validate portfolio risk models

**🎯 Key Insights**:

1. **Multidimensional Extension**: The Itô integral can be extended to multiple dimensions
2. **Orthogonality (zero covariance)**: Independence of Brownian motions implies the stochastic integrals are orthogonal martingales (cross terms vanish)
3. **Risk Separation**: Risk can be computed separately for each strategy and then combined
4. **Portfolio Theory**: This is the foundation of portfolio risk management

**💡 Practical Application**: 
This multidimensional extension is used in portfolio risk management to compute the risk of portfolios with multiple trading strategies.

**🔑 Key Takeaway**: 
The multidimensional extension of the Itô integral enables risk management for complex portfolios with multiple trading strategies, which is essential for modern financial risk management.

---

## Summary - Your Journey Through Stochastic Integration

You've just mastered one of the most profound mathematical innovations of the 20th century! Let's recap what you now understand:

**1. Foundations - Why We Needed Something New**
- **Why classical integration fails**: Brownian motion has infinite variation—ordinary calculus breaks
- **Simple processes**: Building blocks that let us approximate any strategy
- **Itô isometry**: The magic formula that connects variance to integrals: E[(∫XdB)²] = ∫E[X²]dt

**2. Properties - The Rules of the Game**
- **Martingale property**: E[∫XdB] = 0 → no free lunch in this mathematical model
- **Quadratic variation**: Risk accumulates in surprising ways
- **Linearity**: We can combine strategies mathematically

**3. Computations - The Famous Results**
- **∫BdB = ½B² - ½**: The extra -½ is where Black-Scholes comes from!
- **Numerical methods**: How to implement these integrals in practice
- **Financial applications**: Every result connects to real trading strategies

**4. Extensions - Going Further**
- **Multidimensional case**: Portfolio risk with multiple assets
- **L² convergence**: How to extend beyond simple processes
- **Advanced theory**: The mathematical foundations are rigorous

**🎯 Key Insights You Can Now Explain to Anyone**:

1. **Randomness isn't free**: The -½ term in ∫BdB represents the fundamental cost of roughness
2. **Variance scales quadratically with position**: Double your position → quadruple your variance (std-dev doubles). Leverage amplifies P&L variance much faster than position size.
3. **Timing matters**: When you take risk affects total risk as much as how much risk you take
4. **Hedging has a cost**: Delta hedging isn't perfect—there's always a correction term
5. **Mathematical "fairness"**: E[∫XdB] = 0 under the measure where B is Brownian motion — no predictable strategy beats the martingale component; real-market efficiency is a separate empirical question.

**💡 What You Can Now Do**:

- ✅ Understand why option pricing requires stochastic calculus
- ✅ Explain why Black-Scholes has that mysterious -½σ² term
- ✅ Compute the risk of dynamic trading strategies
- ✅ Understand why delta hedging has a cost
- ✅ See why markets are efficient (mathematically!)

**🚀 Next Steps - Itô's Lemma Awaits!**: 

You've learned how to integrate with respect to Brownian motion. Now we need the chain rule for stochastic calculus—**Itô's lemma**. This is where everything comes together:

- **What it is**: The fundamental theorem of stochastic calculus (like d(f(x)) = f'(x)dx, but with corrections)
- **Why it matters**: This is THE tool for deriving Black-Scholes, pricing options, and understanding derivatives
- **What's different**: The chain rule has an extra term (½σ²f''(X)dt) that doesn't appear in ordinary calculus
- **Where we're going**: With Itô's lemma, we can tackle any derivative pricing problem

**The Journey So Far**:
- ✅ Ch 1-6: Built mathematical foundations
- ✅ Ch 7: Understood Brownian motion's roughness
- ✅ Ch 8: Learned to integrate stochastic processes (you are here!)
- 🎯 Ch 9: **Master Itô's lemma** → Then Black-Scholes awaits!

**For Beginners**: Take your time—this material is dense. Revisit the examples, work through the numerical implementations, and don't worry if some details are fuzzy. The big picture is more important than every technical detail.

**For Experts**: You now have the tools to derive Black-Scholes from scratch. Challenge yourself: Can you derive the BS PDE using only what you've learned so far? (Hint: Use the hedging cost calculation from Exercise 18!)

**A Final Thought**: 

Stochastic integration isn't just beautiful mathematics—it's the language of uncertainty. Every time someone prices an option, manages risk, or hedges a portfolio, they're using the tools you just learned. Welcome to quantitative finance! 🎉

---

**📖 [← Back to Chapter 8](../chapters/ch08_stochastic_integration.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**
