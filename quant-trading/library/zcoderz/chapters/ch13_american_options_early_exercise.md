# Chapter 13: American Options & Early Exercise

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 12](ch12_option_greeks_hedging_strategies.md) | [Ch 14 →](ch14_change_of_measure_girsanov.md) | [💡 Solutions](../solutions/ch13_solutions_a.md)

**⏱️ Reading Time**: 4-6 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (early exercise intuition is clear)
- Mathematical: ⭐⭐⭐☆☆ (free boundary problems, optimal stopping)
- Implementation: ⭐⭐⭐⭐☆ (tree methods, Longstaff-Schwartz algorithm)
- Production: ⭐⭐⭐⭐☆ (exercise boundaries can be tricky to locate accurately)

**🎯 Career Relevance**: 
- **Quant Researcher**: Important - Optimal stopping theory and free boundary problems
- **Quant Trader**: Essential - Understanding early exercise value and timing
- **Quant Developer**: Essential - Implementing American option pricers (trees, LSM)
- **Model Risk**: Important - Validating early exercise algorithms and boundary detection

**Prerequisites**: 
- Ch 11: Black-Scholes Model (European option pricing baseline)
- Ch 6: Martingales (optimal stopping theorem)
- Ch 12: Greeks (behavior near exercise boundaries)

**After this chapter, you can claim on your CV**:
- "Implemented Longstaff-Schwartz least-squares Monte Carlo algorithm for American option pricing"
- "Developed early exercise boundary detection algorithms for path-dependent American options"

 ---
 
## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Chapter Overview](#chapter-overview)
- [Introduction: The American Advantage](#introduction-the-american-advantage)
- [Section 13.1: American vs European Options](#section-13-1-american-vs-european-options)
- [Section 13.2: When to Exercise Early - Economic Intuition](#section-13-2-when-to-exercise-early---economic-intuition)
- [Section 13.3: Perpetual American Put (Closed-Form Solution)](#section-13-3-perpetual-american-put-closed-form-solution)
- [Section 13.4: Finite Maturity Americans - Free-Boundary Problem](#section-13-4-finite-maturity-americans---free-boundary-problem)
- [Section 13.5: Binomial and Trinomial Tree Methods](#section-13-5-binomial-and-trinomial-tree-methods)
- [Section 13.6: Dividends and Early Exercise](#section-13-6-dividends-and-early-exercise)
- [Section 13.7: Greeks at the Exercise Boundary](#section-13-7-greeks-at-the-exercise-boundary)
- [Section 13.8: Put-Call Parity for Americans](#section-13-8-put-call-parity-for-americans)
- [Section 13.9: Bermudan Options and LSM Method](#section-13-9-bermudan-options-and-lsm-method)
- [Section 13.10: Practical Considerations and Applications](#section-13-10-practical-considerations-and-applications)
- [Summary: The American Option Universe](#summary-the-american-option-universe)
- [📋 Quick Reference Card](#quick-reference-card-chapter-13-american-options-early-exercise)
- [References](#references)
- [Exercises](#exercises)
- [Solutions](#solutions)

<details>
<summary>Detailed section-by-section contents (optional)</summary>

- [Introduction: The American Advantage](#introduction-the-american-advantage)
  - [Executive Summary for Practitioners](#executive-summary-for-practitioners)
  - [The Economic Intuition](#the-economic-intuition)
  - [The Mathematical Challenge](#the-mathematical-challenge)
  - [Real-World Impact](#real-world-impact)
  - [The Mathematical Beauty](#the-mathematical-beauty)
  - [A Preview of What's Coming](#a-preview-of-whats-coming)
- [Section 13.1: American vs European Options](#section-13-1-american-vs-european-options)
  - [The Fundamental Difference: A Simple Analogy](#the-fundamental-difference-a-simple-analogy)
  - [The Formal Comparison](#the-formal-comparison)
  - [The Economic Logic](#the-economic-logic)
  - [Feature Comparison Table](#feature-comparison-table)
  - [Detailed Comparison: Rights and Obligations](#detailed-comparison-rights-and-obligations)
  - [Mathematical Formulation: From Intuition to Formulas](#section-13-1-early-exercise-problem)
  - [The Exercise Boundary Concept](#the-exercise-boundary-concept)
  - [Real-World Examples](#real-world-examples)
  - [Market Conventions: Who Uses What?](#market-conventions-who-uses-what)
  - [Try It: Spot the Premium Drivers](#try-it-spot-the-premium-drivers)
  - [Value Relationships](#value-relationships)
  - [The Early Exercise Premium](#the-early-exercise-premium)
  - [The Exercise Decision Framework](#the-exercise-decision-framework)
  - [The Valuation Challenge](#the-valuation-challenge)
- [Section 13.2: When to Exercise Early - Economic Intuition](#section-13-2-when-to-exercise-early---economic-intuition)
  - [The Fundamental Tradeoff](#the-fundamental-tradeoff)
  - [The Mental Model: Understanding the Deep Economics](#the-mental-model-understanding-the-deep-economics)
  - [American Calls Without Dividends: The Famous Theorem](#american-calls-without-dividends-the-famous-theore)
  - [American Puts: Why Early Exercise Makes Sense](#american-puts-why-early-exercise-makes-sense)
  - [Progressive Numerical Example: When Does Exercise Become Optimal?](#progressive-numerical-example-when-does-exercise-b)
  - [The Exercise Boundary: Where Mathematics Meets Economics](#the-exercise-boundary-where-mathematics-meets-econ)
  - [Impact of Dividends](#impact-of-dividends)
  - [The Time Value of Money Connection](#the-time-value-of-money-connection)
  - [Common Pitfalls and Misconceptions](#common-pitfalls-and-misconceptions)
- [Section 13.3: Perpetual American Put (Closed-Form Solution)](#section-13-3-perpetual-american-put-closed-form-solution)
  - [The Setup: No Expiration Date](#the-setup-no-expiration-date)
  - [The Economic Intuition](#the-economic-intuition)
  - [The ODE Formulation: From PDE to ODE](#the-ode-formulation-from-pde-to-ode)
  - [The Boundary Conditions: Where Math Meets Economics](#the-boundary-conditions-where-math-meets-economics)
  - [Solving the ODE: A Step-by-Step Journey](#solving-the-ode-a-step-by-step-journey)
  - [What Does β Mean Economically?](#what-does-β-mean-economically)
  - [The Smooth Pasting Condition: Finding S* and A](#the-smooth-pasting-condition-finding-s-and-a)
  - [The Complete Solution](#the-complete-solution)
  - [Worked Example with Full Calculations](#worked-example-with-full-calculations)
  - [Economic Interpretation](#economic-interpretation)
  - [Comparative Statics](#comparative-statics)
  - [Connection to Finite Maturity](#connection-to-finite-maturity)
- [Section 13.4: Finite Maturity Americans - Free-Boundary Problem](#section-13-4-finite-maturity-americans---free-boundary-problem)
  - [From Perpetual to Finite: What Changes?](#from-perpetual-to-finite-what-changes)
  - [The Free-Boundary Problem](#the-free-boundary-problem)
  - [Smooth Pasting Conditions](#smooth-pasting-conditions)
  - [Variational Inequality Formulation: A Unified Approach](#variational-inequality-formulation-a-unified-appro)
  - [Snell Envelope Representation: The Beginner's Guide](#snell-envelope-representation-the-beginners-guide)
  - [Boundary Properties](#boundary-properties)
  - [Numerical Solution Preview](#numerical-solution-preview)
- [Section 13.5: Binomial and Trinomial Tree Methods](#section-13-5-binomial-and-trinomial-tree-methods)
  - [The Binomial Tree Philosophy](#the-binomial-tree-philosophy)
  - [Cox-Ross-Rubinstein (CRR) with Early Exercise](#cox-ross-rubinstein-crr-with-early-exercise)
  - [Worked Example: 3-Step Tree with Full Visualization](#worked-example-3-step-tree-with-full-visualization)
  - [Detailed Algorithm Implementation](#detailed-algorithm-implementation)
  - [Convergence Properties](#convergence-properties)
  - [Practical Implementation Details](#practical-implementation-details)
  - [Trinomial Trees](#trinomial-trees)
  - [Handling Discrete Dividends](#handling-discrete-dividends)
  - [Greeks Computation](#greeks-computation)
- [Section 13.6: Dividends and Early Exercise](#section-13-6-dividends-and-early-exercise)
  - [Continuous Dividend Yield](#continuous-dividend-yield)
  - [Discrete Dividends - The Practical Case](#discrete-dividends---the-practical-case)
  - [Worked Example: AAPL Call with Dividend](#worked-example-aapl-call-with-dividend)
  - [Multiple Dividend Dates](#multiple-dividend-dates)
  - [Tree Implementation with Dividends](#tree-implementation-with-dividends)
- [Section 13.7: Greeks at the Exercise Boundary](#section-13-7-greeks-at-the-exercise-boundary)
  - [The Fundamental Problem: When Math Meets Reality](#the-fundamental-problem-when-math-meets-reality)
  - [Delta Behavior: The Hedging Nightmare](#delta-behavior-the-hedging-nightmare)
  - [Gamma Explosions: The Real Risk](#gamma-explosions-the-real-risk)
  - [Theta Discontinuities: Time Decay Complexity](#theta-discontinuities-time-decay-complexity)
  - [Charm (Delta Decay Over Time)](#charm-delta-decay-over-time)
  - [Computational Methods for Greeks](#computational-methods-for-greeks)
  - [Risk Management Strategies](#risk-management-strategies)
- [Section 13.8: Put-Call Parity for Americans](#section-13-8-put-call-parity-for-americans)
  - [Why American Parity Breaks](#why-american-parity-breaks)
  - [Inequality Bounds](#inequality-bounds)
  - [Worked Example](#worked-example)
  - [With Dividends](#with-dividends)
- [Section 13.9: Bermudan Options and LSM Method](#section-13-9-bermudan-options-and-lsm-method)
  - [Definition: Discrete Exercise Dates](#definition-discrete-exercise-dates)
  - [Pricing via Backward Induction](#pricing-via-backward-induction)
  - [Longstaff-Schwartz (LSM) Method: Monte Carlo Meets Regression](#longstaff-schwartz-lsm-method-monte-carlo-meets-re)
  - [LSM: The Intuitive Explanation](#lsm-the-intuitive-explanation)
  - [Why Regression Works: The Crystal Ball](#why-regression-works-the-crystal-ball)
  - [The Complete LSM Algorithm ](#the-complete-lsm-algorithm-am-016)
  - [LSM Pitfalls and Solutions](#lsm-pitfalls-and-solutions)
  - [Worked Example: 3-Date Bermudan Put](#worked-example-3-date-bermudan-put)
  - [Basis Functions](#basis-functions)
  - [Applications](#applications)
- [Section 13.10: Practical Considerations and Applications](#section-13-10-practical-considerations-and-applications)
  - [Decision Framework: Which Method to Use?](#decision-framework-which-method-to-use)
  - [Transaction Costs and Optimal Exercise](#transaction-costs-and-optimal-exercise)
  - [Pin Risk Management Near Expiry](#pin-risk-management-near-expiry)
  - [Convertible Bonds (Brief Application)](#convertible-bonds-brief-application)
  - [Employee Stock Options (ESOs)](#employee-stock-options-esos)
  - [When Early Exercise Matters Most](#when-early-exercise-matters-most)
- [Summary: The American Option Universe](#summary-the-american-option-universe)
  - [The Mathematical Beauty](#the-mathematical-beauty)
  - [The Practical Challenges](#the-practical-challenges)
  - [The Real-World Applications](#the-real-world-applications)
  - [The Key Insights](#the-key-insights)
  - [The Bottom Line](#the-bottom-line)
  - [Part A: Conceptual Understanding (Exercises 13.1-13.10)](#part-a-conceptual-understanding-exercises-131-1310)
  - [Part B: Derivations and Analytical Work (Exercises 13.11-13.17)](#part-b-derivations-and-analytical-work-exercises-1)
  - [Part C: Computational Exercises (Exercises 13.18-13.24)](#part-c-computational-exercises-exercises-1318-1324)
  - [Part D: Applications and Risk Management (Exercises 13.25-13.28)](#part-d-applications-and-risk-management-exercises-)
  - [Part E: Coding Projects (Exercises 13.29-13.32)](#part-e-coding-projects-exercises-1329-1332)
- [Solutions](#solutions)
  - [Solution File Organization](#solution-file-organization)
  - [Navigation](#navigation)

</details>

 ---
 
## Fast Path (10 minutes)

- **American = optimal stopping**: you choose an exercise time $\tau$ (a stopping time) to maximize discounted expected payoff.
- **Calls (no dividends)**: in frictionless markets with $r\ge 0$, early exercise is never optimal; $C_A=C_E$.
- **Puts**: early exercise can be optimal when deep ITM and rates are meaningful; it creates an exercise boundary $S^\star(t)$.
- **Dividends**: calls can be optimal to exercise just before an ex-dividend date when the dividend benefit exceeds the remaining time value.
- **Perpetual American put (closed form, no dividends)**: boundary $S^\star = \frac{2r}{2r+\sigma^2}K$, value is piecewise with a power-law continuation.
- **Numerics**: trees use backward induction with $V=\max(\text{exercise},\text{discounted continuation})$; PDE methods use an LCP/variational inequality; LSM uses regression to estimate continuation.
- **Greeks**: delta has a kink and gamma can spike near $S^\star(t)$; hedging needs more frequent rebalancing near expiry.
- **Sanity checks**: enforce American bounds (e.g., $P_A\ge P_E\ge (K-S)^+$) and verify the boundary is monotone in time for a put.

---

## Chapter Overview

- Section 13.1 reframes American options as an **early-exercise / optimal stopping** problem and fixes intuition (why “American ≥ European” is true but can be tight).
- Section 13.2 builds the **economic decision rule** and introduces the **exercise boundary** $S^\star(t)$.
- Section 13.3 solves the **perpetual American put** in closed form (the cleanest “free boundary” example).
- Sections 13.4–13.5 show how the free boundary becomes a **variational inequality / LCP** and why trees work so well in practice.
- Sections 13.6–13.9 cover **dividends**, **Greeks near the boundary**, **American bounds**, and **LSM** for Bermudans / path-dependent payoffs.
- Section 13.10 closes with production considerations (boundary location, pin risk, transaction costs, exercise policy QA).

---

## Introduction: The American Advantage

**The fundamental question**: When should you exercise an American option early?

This seemingly simple question opens up a world of mathematical complexity that has fascinated financial engineers for decades. Unlike European options, which can only be exercised at maturity, American options give you the **right** to exercise at any time before expiration.

**Why does this matter?** Because this extra flexibility has value. An American option is worth **at least** as much as its European counterpart, and often significantly more.

### Executive Summary for Practitioners

- **Calls (no dividends)**: Early exercise is never optimal; price = European call. Assumptions: r ≥ 0, no dividends, frictionless markets.
- **Puts**: Early exercise can be optimal when deep ITM and rates are meaningful; an exercise boundary S*(t) separates continuation vs exercise.
- **Numerics**: Use trees for speed, FDM (with LCP) for accuracy, LSM for path-dependent/Bermudan; handle dividends carefully.
- **Greeks**: Expect delta kinks and gamma spikes near the boundary; hedge more frequently near expiry.

**Why this matters now**: Most single-stock options are American. Around ex-dividend dates and in high-rate regimes, early exercise decisions materially affect value, hedging, and risk.

### The Economic Intuition

**Think of an American option as a "flexible contract"**:
- **European option**: "I'll pay you USD X if the stock is above USD Y on December 31st"
- **American option**: "I'll pay you USD X if the stock is above USD Y **anytime** between now and December 31st"

**The key insight**: More flexibility = more value. But how much more? And when should you use that flexibility?

**Real-world analogy**: Imagine you have a "rain check" for a concert. You can use it:
- **European style**: Only on the original date
- **American style**: Any day this month

Which is more valuable? Obviously the American style, because you can choose the best day.

### The Mathematical Challenge

**The challenge**: There's no closed-form formula for American options (except in special cases). We need numerical methods, sophisticated mathematical theory, and deep understanding of when early exercise makes economic sense.

**Why is this so hard?** Because the exercise decision depends on:
1. **Current stock price** (obvious)
2. **Time to expiry** (less time = different strategy)
3. **Interest rates** (opportunity cost of waiting)
4. **Dividends** (capture dividend vs lose time value)
5. **Volatility** (more uncertainty = different strategy)

**The mathematical complexity**: This creates a **free-boundary problem** where the "exercise boundary" (the stock price below which you should exercise) is **unknown** and must be determined as part of the solution.

### Real-World Impact

**Most exchange-traded equity options in the US are American style**. Understanding American options is essential for:

**Trading**:
- **Pricing**: How much is that AAPL call really worth?
- **Hedging**: Delta changes discontinuously at exercise boundary
- **Arbitrage**: American vs European price differences

**Risk Management**:
- **Exercise behavior**: When will clients exercise?
- **Pin risk**: Huge gamma exposure near expiry
- **Greeks discontinuities**: Delta jumps at boundary

**Structured Products**:
- **Convertible bonds**: Embedded American calls
- **Employee stock options**: American with vesting constraints
- **Callable bonds**: Issuer can call early

### The Mathematical Beauty

**American options connect to some of the most elegant areas of mathematics**:

**Optimal Stopping Theory**: When to stop a stochastic process
- **The question**: "When should I exercise to maximize expected value?"
- **The answer**: "When the benefit of exercising now exceeds the cost of waiting"
- **The math**: Snell envelopes, Doob decomposition, martingale theory

**Free-Boundary Problems**: Moving boundaries in PDEs
- **The challenge**: The boundary S*(t) is unknown
- **The solution**: Value matching + smooth pasting conditions
- **The beauty**: The boundary emerges naturally from optimization

**Variational Inequalities**: Optimization with constraints
- **The problem**: Maximize value subject to V ≥ payoff
- **The math**: Linear complementarity problems (LCP)
- **The beauty**: Constraints become part of the solution

**Snell Envelopes**: Smallest supermartingales
- **The insight**: American option value is the smallest supermartingale dominating the payoff
- **The connection**: Links to martingale theory and optimal stopping
- **The elegance**: Unifies discrete and continuous time

### A Preview of What's Coming

**In this chapter, we'll discover**:

1. **Why American calls = European calls** (no dividends) - the famous theorem
2. **Why American puts > European puts** - the economic logic
3. **The perpetual American put** - the only closed-form solution
4. **Binomial trees** - the workhorse of American option pricing
5. **The exercise boundary** - where mathematics meets economics
6. **Greeks discontinuities** - the hedging nightmare
7. **Dividends and early exercise** - when timing matters
8. **Bermudan options** - discrete-time Americans
9. **The LSM method** - Monte Carlo for Americans

**The journey**: From simple economic intuition to sophisticated mathematical theory, always grounded in real-world applications.

Let's dive into this fascinating world where mathematics meets practical finance.

---

<a id="section-13-1-american-vs-european"></a>

## Section 13.1: American vs European Options

> **💡 Key Intuition**: American options give you **more rights** than European options, so they must be worth **at least as much**. The question is: how much more?

### The Fundamental Difference: A Simple Analogy

**Think of options like airline tickets**:

**European Option** = Fixed-date ticket
- You can only fly on December 31st
- Miss that date? Your ticket expires worthless
- Price: USD 300

**American Option** = Flexible ticket
- You can fly **any day** between now and December 31st
- Choose the best day for you
- Price: USD 350 (more expensive, but more flexible)

**The key question**: How much extra is that flexibility worth?

### The Formal Comparison

**European Options**:
- Can only be exercised **at maturity** (time T)
- Value determined by final payoff: max(S_T - K, 0) for calls
- Black-Scholes gives **exact formula**
- **No early exercise decision** - just wait until expiry
- **Your rights**: One decision at expiry

**American Options**:
- Can be exercised **any time** before maturity (t ∈ [0, T])
- Value determined by **optimal exercise strategy**
- **No closed-form formula** (except special cases)
- Must use numerical methods
- **Continuous decision making** - exercise now or wait?
- **Your rights**: Daily decision "Is today the right day?"

**💡 Try It: Spot the Difference**

Imagine you own a call option on AAPL:
- Current: S = USD 180, K = USD 170
- Intrinsic value: USD 10
- 60 days to expiry

**If European**: You must wait 60 days. Hope the stock doesn't drop!
**If American**: You can exercise today if you want the stock now, or wait.

*Which gives you more control? Which should be worth more?*

### The Economic Logic

**Why American ≥ European?**

**The fundamental principle**: More rights can't have negative value.

**Proof by contradiction**: Suppose American < European
1. Buy American option for X
2. Sell European option for $Y \gt X$
3. **Net cost**: X - Y < USD 0 (you get paid!)
4. **Strategy**: Hold American until maturity, then exercise like European
5. **Result**: Arbitrage profit! This can't exist in efficient markets.

**The key insight**: You can always choose to **not exercise early**, making the American option behave like a European option. Since you have this choice, the American option must be worth at least as much.

**In mathematical terms**:

$$V_{American}(S,t) \geq V_{European}(S,t) \geq \text{Intrinsic Value}$$

This inequality is **always true**, no matter what the market conditions.

### Feature Comparison Table

| Feature | European | American | Impact |
|---------|----------|----------|--------|
| **Exercise Rights** | Only at maturity | Any time before maturity | American ≥ European |
| **Black-Scholes** | ✅ Exact formula | ❌ No closed form | Need numerical methods |
| **Early Exercise** | ❌ Never optimal (no divs) | ✅ Sometimes optimal | Changes value |
| **Typical Premium** | — | 0% (calls), 2-10% (puts) | Depends on moneyness, rates |
| **Hedging** | Delta = Φ(d₁) | Delta more complex | Different hedge ratio |
| **Pricing Methods** | Black-Scholes | Binomial/PDE/Monte Carlo | More complex |
| **Market Examples** | SPX, VIX options | AAPL, MSFT options | Different conventions |
| **Market Liquidity** | Lower (index options) | Higher (single stocks) | Tighter bid-ask spreads |
| **Greeks** | Smooth functions | Discontinuous at boundary | Hedging challenges |
| **Ease of Hedging** | Easier | Harder near boundary | More frequent rebalancing |
| **Transaction Costs** | Minimal impact | Affects exercise decision | Real-world complexity |
| **Dividend Impact** | Only at maturity | Can exercise before ex-date | Timing matters |

### Detailed Comparison: Rights and Obligations

**European Option Holder**:
- **Right**: To buy/sell at strike K at maturity T
- **Obligation**: None (can let expire worthless)
- **Decision**: Only at maturity T
- **Value**: E[max(S_T - K, 0)] (discounted)

**American Option Holder**:
- **Right**: To buy/sell at strike K **anytime** before maturity
- **Obligation**: None (can let expire worthless)
- **Decision**: **Every day** until maturity
- **Value**: max(continuation value, intrinsic value) at each time

**The key difference**: American options require **continuous decision making** about when to exercise.

<a id="section-13-1-early-exercise-problem"></a>
<a id="section-13-1-optimal-stopping"></a>

### Mathematical Formulation: From Intuition to Formulas

Before we write the formulas, let's understand what we're trying to capture:

**For European options**: Simple question
- *"What will this option be worth at maturity T?"*
- Answer: Take the average of all possible payoffs (discounted)

**For American options**: Complex question
- *"When should I exercise to maximize value?"*
- Answer: Try **every possible exercise time**, pick the best one

**Now the formulas capture this intuition**:

**European Option Value**:

$$V_E(S,t) = e^{-r(T-t)} \mathbb{E}^\mathbb{Q}[\text{payoff}(S_T) | S_t = S]$$

**Translation**: Discount the expected payoff from maturity T back to today.

**American Option Value**:

$$V_A(S,t) = \sup_{\tau \in [t,T]} \mathbb{E}^\mathbb{Q}\bigl[e^{-r(\tau-t)} \text{payoff}(S_\tau) \mid S_t = S\bigr]$$

**Translation**: Over all admissible exercise rules τ (stopping times), maximise the expected discounted payoff. Note that τ is random (it depends on the path of S), so the discount factor $e^{-r(\tau-t)}$ lives **inside** the expectation.

**Where**:
- **τ** = stopping time (exercise time) — can be any $\mathcal{F}$-stopping time in [t, T]
- **sup** = supremum over all such stopping times
- **Key insight**: the American value is the supremum over the entire set of admissible exercise strategies

**The mathematical difference**:
- European: One exercise time (T), calculate expected value
- American: All exercise times ([t,T]), optimize over them

### The Exercise Boundary Concept

**For European options**: No boundary needed - just wait until maturity.

**For American options**: There exists a **critical stock price** S*(t) such that:
- **If S > S*(t)**: Continue holding (for puts)
- **If S ≤ S*(t)**: Exercise immediately (for puts)

**The boundary S*(t) is unknown** and must be determined as part of the solution.

**Why this matters**: The boundary determines when to exercise, which determines the option value, which determines the boundary - a **circular problem**!

### Real-World Examples

**Example 1: AAPL American Put** (illustrative numbers; exact values depend on σ)
- **Current**: S = USD 150, K = USD 160, T = 30 days, r = 5%, σ = 30%
- **European put**: $P_E \approx$ USD 11.4 (Black-Scholes)
- **American put**: $P_A \approx$ USD 11.5 (binomial tree)
- **Early-exercise premium**: ≈ USD 0.10 — small for a 30-day put with these parameters
- **Exercise boundary**: $S^\star(0) \approx$ USD 145–150 (exercise if S ≤ that level); the boundary tightens toward $K$ as expiry approaches

**Example 2: SPX European Put**
- **Current**: S = 4200, K = 4000, T = 30 days
- **European put**: P_European ≈ USD 15.30 (Black-Scholes)
- **American put**: P_American = USD 15.30 (same!)
- **Why no premium?** SPX options are European style

**Example 3: Deep ITM American Call** (illustrative; values depend on σ)
- **Current**: S = USD 120, K = USD 100, T = 60 days, r = 6%, σ = 30%
- **Intrinsic value**: USD 20.00
- **European call**: $C_E \approx$ USD 21.3 (Black-Scholes)
- **American call**: $C_A = C_E \approx$ USD 21.3 (no early exercise)
- **Why no early exercise?** No dividends, r > 0 — paying K later (financed at r) is strictly better than paying it today.

### Market Conventions: Who Uses What?

**📊 Visual Decision Tree**: Is this option American or European?

```
What are you trading?
│
├── Individual Stock (AAPL, MSFT, TSLA)? 
│   └── ✅ AMERICAN (equity options are American-style)
│
├── ETF (SPY, QQQ, IWM)?
│   └── ✅ AMERICAN (ETF options are American-style)
│
├── Index (SPX, NDX, RUT)?
│   └── ✅ EUROPEAN (index options are European-style)
│
├── VIX Options?
│   └── ✅ EUROPEAN (VIX options are European-style)
│
└── FX Options (EUR/USD, etc.)?
    └── ✅ EUROPEAN (currency options typically European-style)
```

**Why the difference?**

**American Style** (individual stocks & ETFs):
- **Benefit for holders**: Flexibility to exercise before dividends or corporate actions
- **Cost for holders**: Pay slightly more premium
- **Challenge for market makers**: More complex hedging near boundaries

**European Style** (indices & VIX):
- **Benefit for market makers**: Easier to hedge (no early exercise surprises)
- **Benefit for pricing**: Can use Black-Scholes formula directly
- **Cost for holders**: Less flexibility, but usually cheaper premium

**Real-world perspective**:
- **Market makers prefer European**: Predictable hedging, no pin risk at expiry
- **Retail traders get American**: For most single stocks, giving more control
- **Institutions trade both**: Choose based on strategy

### Try It: Spot the Premium Drivers

- Increase r and hold others fixed: deep ITM puts gain early-exercise premium; calls (no divs) unchanged.
- Increase σ: continuation value rises; for puts, the boundary moves lower (exercise later).
- Add a discrete dividend: deep ITM calls may rationally exercise just before ex-date.

### Value Relationships

**The fundamental inequality**:

$$V_{American} \geq V_{European} \geq \text{intrinsic value}$$

**Why American ≥ European?**
- American option gives you **all the rights** of European option **plus** early exercise
- You can always choose to wait until maturity (making it European)
- Extra rights can't have negative value

**When the premium matters most**:
- **Deep in-the-money options**: Intrinsic value dominates
- **High interest rates**: Opportunity cost of waiting
- **Large dividends expected**: Capture dividend vs lose time value
- **Near expiry**: Time value small, intrinsic value matters

### The Early Exercise Premium

**Definition**: Early exercise premium = V_American - V_European

**When is it large?**
- **Deep ITM puts**: Intrinsic value >> time value
- **High interest rates**: Opportunity cost of waiting
- **Large dividends**: Capture dividend vs lose time value
- **Near expiry**: Time value small

**When is it small?**
- **OTM options**: No intrinsic value
- **Long maturity**: Lots of time value
- **Low interest rates**: Small opportunity cost
- **No dividends**: No incentive to exercise early

**Mathematical insight**: The premium depends on the **exercise boundary** S*(t). If S*(t) is far from current price, premium is small. If S*(t) is close, premium can be large.

### The Exercise Decision Framework

**At any time t, the holder faces a choice**:

**Option 1: Exercise now**
- **Get**: Intrinsic value = max(S - K, 0) for calls, max(K - S, 0) for puts
- **Lose**: Time value (optionality)

**Option 2: Continue holding**
- **Get**: Continuation value = E[e^(-r·dt) · V(S + dS, t + dt)]
- **Keep**: Time value and optionality

**The decision rule**: Exercise if and only if

$$\text{Intrinsic Value} \gt \text{Continuation Value}$$

**This creates the exercise boundary**: S*(t) is the stock price where intrinsic value = continuation value.

### The Valuation Challenge

**European options**: Black-Scholes gives exact formula

$$C_E = S_0 e^{-qT} \Phi(d_1) - K e^{-rT} \Phi(d_2)$$

**American options**: No closed-form formula exists (except perpetual case)
- **Must use numerical methods**: Trees, PDEs, Monte Carlo
- **Must determine exercise boundary**: S*(t) for all t
- **Must handle near-boundary effects**: gamma is large near S*(t) and discontinuous across it (delta is continuous by smooth pasting)

**The complexity**: American options require solving a **free-boundary problem** where the boundary is part of the solution.

---

## Section 13.2: When to Exercise Early - Economic Intuition

> **💡 Key Intuition**: Early exercise is optimal when the **benefit of exercising now** exceeds the **cost of giving up the option**.

### The Fundamental Tradeoff

**When you exercise early, you get**:
- **Intrinsic value**: max(S - K, 0) for calls, max(K - S, 0) for puts
- **Certainty**: Lock in the current payoff
- **Immediate cash**: Can invest the proceeds (for puts)
- **The stock**: Can collect dividends (for calls)

**When you exercise early, you lose**:
- **Time value**: The option's value from future price movements
- **Optionality**: The right to wait and see what happens
- **Insurance value**: Protection against adverse moves
- **Leverage**: Options give you exposure without tying up capital

**The decision rule**: Exercise if and only if

$$\text{Intrinsic Value} \gt \text{Continuation Value}$$

**💡 Try It: Make the Decision**

You own an American put: S = USD 70, K = USD 100, 60 days to expiry, r = 5%
- **Intrinsic value**: USD 100 − USD 70 = USD 30 — exercising right now nets you USD 30 in cash today (selling the share at K and buying it back, or delivering an already-owned share).
- **Continuation value**: ≈ USD 31.50 from a numerical pricer (intrinsic + small remaining time value).
- **What should you do?** (Answer: **Wait** — continuation USD 31.50 > intrinsic USD 30.) Both quantities are present values, so the comparison is apples-to-apples.

### The Mental Model: Understanding the Deep Economics

Let's build intuition for why calls and puts behave so differently.

**For Calls (No Dividends): Think "Interest-Free Loan"**

When you hold an American call, you have the right to pay K "someday" to get the stock.

**The financing perspective**:
- **If you exercise now**: Pay K **today** → USD 100,000 out of pocket now
- **If you wait**: Pay K **later** → Keep USD 100,000 in the bank earning interest

**Concrete example**:
- Strike K = USD 100,000
- Interest rate r = 5% 
- Time remaining = 90 days

**Value of waiting**:
- Interest saved = USD 100,000 × 5% × (90/365) = **USD 1,233**
- This is "free money" from delaying payment!

**The key insight**: The option gives you **interest-free financing** on the strike price. Every day you wait is another day of free financing. This is why early exercise destroys value for calls (when there's no dividend).

**For Puts: Think "Savings Account Earning Zero"**

When you hold an American put, you have the right to receive K "someday" when you sell the stock.

**The opportunity cost perspective**:
- **If you exercise now**: Get K **today** → Can invest at interest rate r
- **If you wait**: Get K **later** → Miss out on interest earnings

**Concrete example**:
- Strike K = USD 100,000
- Interest rate r = 5%
- Time remaining = 90 days

**Cost of waiting**:
- Interest lost = USD 100,000 × 5% × (90/365) = **USD 1,233**
- This is "lost money" from delayed receipt!

**The key insight**: The put is like a "savings account" with your K dollars "on deposit," but it earns **0% interest**. When interest rates are high and the put is deep in-the-money, you'd rather "withdraw" K now and invest it in a real account earning r%.

**Why the asymmetry?**

| Feature | Call | Put |
|---------|------|-----|
| **Cash direction** | You pay K (outflow) | You receive K (inflow) |
| **Time value of money** | Delay payment → Save interest | Delay receipt → Lose interest |
| **Early exercise** | Destroys value (pay sooner) | Can create value (receive sooner) |
| **Interest rate effect** | Higher r → Never exercise | Higher r → Exercise sooner |

### American Calls Without Dividends: The Famous Theorem

**Theorem **: For American calls on non-dividend-paying stocks, **early exercise is never optimal**.

**Translation**: C_American = C_European (no early exercise premium!)

**Assumptions**: r ≥ 0, no dividends, frictionless markets, no exercise fees, perfect divisibility.

**The economic intuition in one sentence**: 
Exercising early forces you to pay K **now** instead of **later**, giving up free financing worth K(1 - e^{-r(T-t)}) > 0.

**Progressive Proof (Each Step Builds on the Last)**

**Step 1: What do you get if you exercise now?**
- You pay K today
- You receive stock worth S today
- Net value: S - K

**Step 2: What's the minimum value if you wait?**
- At worst, the call is worth its European value
- European call satisfies: C_E ≥ S - Ke^{-r(T-t)} (lower bound from arbitrage)
- Why? If C_E < S - Ke^{-r(T-t)}: buy the call, short the stock, and lend Ke^{-r(T-t)} at the risk-free rate. The opening trade nets +S - C_E - Ke^{-r(T-t)} > 0 in cash today, and at expiry the bond pays K, which either exercises the call (if S_T ≥ K, closing the short flat) or buys the stock back at S_T < K (yielding an extra K - S_T ≥ 0). Strict arbitrage.

**Step 3: Compare the two**
- Exercise now: S - K
- Wait (minimum): S - Ke^{-r(T-t)}
- Difference: [S - Ke^{-r(T-t)}] - [S - K] = K - Ke^{-r(T-t)} = K[1 - e^{-r(T-t)}]

**Step 4: Is this difference positive?**
- Under the chapter's assumption $r \ge 0$: $1 - e^{-r(T-t)} \ge 0$, so $K[1 - e^{-r(T-t)}] \ge 0$.
- The inequality is **strict** when $r \gt 0$ (then $e^{-r(T-t)} \lt 1$ for $T - t \gt 0$); waiting is strictly better.
- The inequality is an **equality** in the special case $r = 0$ (no time-value-of-money), where exercising and waiting yield the same intrinsic — exercise is then weakly suboptimal but not strictly so.

**Step 5: Conclusion**
- For $r \gt 0$ and no dividends, early exercise is never optimal (waiting is strictly better) → $C_{American} = C_{European}$.
- For $r = 0$, early exercise is never *strictly* preferred either (you can always choose to wait), so $C_{American} = C_{European}$ still holds.

**The Cashflow Lens (Alternative Perspective)**

Present value comparison at time t:

| Decision | Cashflow at $t$ | Cashflow at $T$ | PV at $t$ |
|----------|-----------------|-----------------|-----------|
| **Exercise now** | Pay $K$, get $S$ | Nothing | $S - K$ |
| **Wait**         | Nothing | Pay $K$, get $S$ | $S - K \cdot e^{-r(T-t)}$ |

Since $e^{-r(T-t)} \lt 1$ when $r \gt 0$, we have:
- Waiting PV: $S - K \cdot e^{-r(T-t)} \gt S - K$ (Exercise PV)

**Real Example with Numbers**

Suppose you own an AAPL call:
- **Current stock price**: S = USD 105
- **Strike price**: K = USD 100
- **Interest rate**: r = 5% per year
- **Time to expiry**: T - t = 91 days = 0.25 years

**Option 1: Exercise now**
- Pay USD 100 now
- Get stock worth USD 105
- Net value: USD 105 - USD 100 = **USD 5.00**

**Option 2: Wait**
- Minimum value (European bound): $105 - 100 \cdot e^{-0.05 \cdot 0.25}$
- Calculate: $105 - 100 \cdot e^{-0.0125} = 105 - 100 \cdot 0.9876 = 105 - 98.76$
- Minimum value: **USD 6.24**

**The gain from waiting**: USD 6.24 − USD 5.00 = **USD 1.24**

**Where does USD 1.24 come from?**
- It's the interest on USD 100 for 91 days at 5%
- $100 \times 0.05 \times (91/365) = 1.24$ (USD)
- **This is the cost of paying USD 100 now vs later**

**The key insight**: the option gives you "free financing" on the USD 100 strike price. By waiting, you keep USD 100 in the bank earning 5%, which is worth USD 1.24 over 91 days. Exercising early means giving up this USD 1.24 for no reason.

### American Puts: Why Early Exercise Makes Sense

**The key insight**: For puts, early exercise can be optimal, especially when deep in-the-money.

**Why early exercise makes sense for puts** (three forces at work):

**1. Opportunity cost of capital**:
- **If S << K**: You get K now and can invest it at rate r
- **If you wait**: You get K - S later, but miss the interest on K
- **The trade-off**: Interest earned on K vs potential recovery of S

**2. Limited upside**:
- **Stock can't go below zero**: Put has limited upside of K (when S = 0)
- **If S is very low**: Put is near its maximum value
- **Further downside limited**: Not much more to gain by waiting

**3. Time decay**:
- **Put loses time value as time passes** (if S stays low)
- **Deep ITM puts**: Time value becomes negligible
- **Better to lock in K now** and start earning interest

### Progressive Numerical Example: When Does Exercise Become Optimal?

Let's watch what happens as the stock price drops for an American put.

**Setup**: K = USD 100, r = 5%, T - t = 0.5 years (6 months), σ = 30%

**Scenario 1: S = USD 100 (At-the-money)**
- **Intrinsic value**: USD 100 - USD 100 = USD 0
- **Time value**: ~USD 8 (option has value from potential downside)
- **Continuation value**: ~USD 8
- **Decision**: **Don't exercise** (no intrinsic value!)
- **Why**: All value is time value; exercising gets you nothing

**Scenario 2: S = USD 90 (Slightly ITM)**
- **Intrinsic value**: USD 100 - USD 90 = USD 10
- **Time value**: ~USD 5 (option could go deeper ITM)
- **Continuation value**: ~USD 15
- **Decision**: **Don't exercise** (continuation > intrinsic)
- **Why**: Time value of USD 5 > interest on USD 100 for 6 months = USD 2.50

**Scenario 3: S = USD 70 (Moderately ITM)**
- **Intrinsic value**: USD 100 - USD 70 = USD 30
- **Time value**: ~USD 3 (less room for further gains)
- **Continuation value**: ~USD 33
- **Decision**: **Don't exercise** (continuation > intrinsic)
- **Why**: Time value still USD 3 > potential gain from immediate exercise
- **But getting close!** The forces are balancing

**Scenario 4: S = USD 50 (Deep ITM)**
- **Intrinsic value**: USD 100 − USD 50 = USD 50
- **Time value**: shrinking — at this depth, the put has very little upside left to harvest
- **Continuation value**: roughly USD 50 plus a small time-value bump as S drops further; close to intrinsic
- **Decision** depends on whether continuation strictly exceeds USD 50 — and at this depth ITM the gap can collapse to zero

**The right comparison, at the same point in time**:
- *Exercise now*: cash = $K - S =$ USD 50 (this **is** the present value).
- *Continue holding*: value $V_A(S=50, t=0)$ from a numerical method (binomial / FDM).
- **Rule**: exercise iff $V_A(S, t) \le K - S$, i.e. continuation has collapsed to intrinsic. By smooth pasting that equality holds exactly at the boundary $S^\star(t)$.

For this 6-month, $r = 5\\%$, $\sigma = 30\\%$ put, a fine binomial tree puts the inception boundary $S^\star(0)$ in the USD 70–75 range — sitting between the perpetual lower bound $S^\star_\infty \approx 52.64$ and the strike $K = 100$, and consistent with $S^\star(t)$ rising monotonically toward $K$ as $t \to T$. So $S = 50$ is well below $S^\star(0)$ — we are in the **exercise region** and should exercise immediately.

**The pattern**: as $S$ drops, intrinsic value grows but time value shrinks. Once $S$ crosses below $S^\star(t)$, continuation no longer beats intrinsic and exercise becomes optimal.

**💡 Try It: Find the Boundary**

Continuation values from a fine binomial tree for this put (K = 100, r = 5%, σ = 30%, T = 0.5):
- At $S = 80$: Continuation ≈ USD 20.4, Intrinsic = USD 20 → Continue (continuation > intrinsic by ~ USD 0.4).
- At $S = 75$: Continuation ≈ USD 25.0, Intrinsic = USD 25 → essentially on the boundary; either exercise or continue gives the same value.
- At $S = 72$: Continuation ≈ USD 28.0, Intrinsic = USD 28 → already in the exercise region; continuation has collapsed to intrinsic.
- At $S = 50$: well inside the exercise region; $V_A = K - S = 50$ (USD).

So the inception boundary is around $S^\star(0) \approx 75$ for this 6-month put. The exact $S^\star(t)$ is the largest stock price for which $V_A(S, t) = K - S$; below that, $V_A$ tracks the linear payoff exactly.

<a id="section-13-2-exercise-boundary"></a>

### The Exercise Boundary: Where Mathematics Meets Economics

**The exercise boundary S*(t) is the critical stock price where**:

$$\text{Intrinsic Value} = \text{Continuation Value}$$

**For puts**: S*(t) is the stock price below which you should exercise
- **If S > S*(t)**: Continue holding (time value > intrinsic value)
- **If S ≤ S*(t)**: Exercise immediately (intrinsic value > time value)

**For calls**: S*(t) is the stock price above which you should exercise
- **If S < S*(t)**: Continue holding (time value > intrinsic value)  
- **If S ≥ S*(t)**: Exercise immediately (intrinsic value > time value)

**The boundary depends on**:
- **Time to expiry**: S*(t) changes as t approaches T
- **Interest rates**: Higher r → different boundary
- **Volatility**: Higher σ → different boundary
- **Dividends**: Dividends change the boundary

### Impact of Dividends

**For American calls with dividends**:
- **May be optimal to exercise** just before ex-dividend date
- **Trade-off**: Capture dividend vs lose time value
- **Rule**: Exercise if dividend > time value lost

**Example**: Call with a sizable dividend (showing dividend capture for an ITM call)
- **Current** (cum-dividend): S = USD 110, K = USD 100, div = USD 5 tomorrow, T − t = 0.25 yr, σ ≈ 30%, r ≈ 5%.
- **Exercise today** (just before ex-div): the holder nets $S - K = 10$ (in USD). Equivalently: pay $K$, get 1 share worth $S$; the share drops to $S - D = 105$ at ex-div but you also receive $D = 5$ in dividend cash, so total assets after ex-div equal $105 + 5 = 110$, minus the 100 paid for the strike, i.e. **USD 10**.
- **Wait**: hold the call. After ex-div, it is a $\Delta t = 0.25$ European call on the post-dividend stock $S - D = 105$. Black-Scholes with σ = 30%, r = 5% gives $C_E(105, 0.25) \approx 9.71$ (USD).
- **Exercise wins** (just barely): USD 10 > USD 9.71. The USD 0.29 premium for exercising is the early-exercise value at this point.

Note: the cum-div spot $S$ already embeds the upcoming dividend; intrinsic at exercise is just $S - K$, with no extra "+D" term — the dividend is balanced by the post-ex-div price drop. Exercising **before** ex-div is strictly required to capture the dividend; after ex-div you would face an OTM call.

**For American puts with dividends**:
- **Dividend reduces stock price** → makes put more valuable
- **But also reduces incentive** to exercise early
- **Net effect**: Usually reduces early exercise premium

**💡 Try It: Dividend Exercise Decision**

MSFT call: S = USD 350, K = USD 340, div = USD 0.75 tomorrow, T-t = 30 days
- Intrinsic if exercise: USD 10
- After dividend: S becomes USD 349.25
- Call value after div: Approximately USD 10.50
- **Should you exercise?** (Answer: No. USD 10.50 > USD 10.)

> Note: Dividends are important enough to deserve their own treatment. See also **Section 13.6** for discrete dividends, ex-div timing, and practical decision rules.

### The Time Value of Money Connection

**The fundamental insight**: Early exercise is about **time value of money**.

**For calls**: 
- **Exercise now**: Pay K now
- **Wait**: Pay K later (discounted value Ke^(-r(T-t)))
- **If no dividends**: Always better to wait (pay less later)

**For puts**:
- **Exercise now**: Get K now, can invest at rate r
- **Wait**: Get K later, but miss interest on K
- **If S << K**: Better to get K now and invest

**The mathematical connection**:
- **Interest rate r**: Determines opportunity cost of waiting
- **Dividend yield q**: Determines benefit of waiting
- **Volatility σ**: Determines uncertainty about future value
- **Time to expiry T-t**: Determines how long to wait

### Common Pitfalls and Misconceptions

**❌ Wrong**: "American options are always worth more than European"
- **Reality**: American calls = European calls (no dividends)
- **Only puts** typically have early exercise premium

**❌ Wrong**: "Early exercise is always bad"
- **Reality**: For puts, early exercise can be optimal
- **Economic logic**: Opportunity cost of capital matters

**❌ Wrong**: "Black-Scholes works for all American options"
- **Reality**: Black-Scholes is approximation for American options
- **Need numerical methods** for accurate pricing

**❌ Wrong**: "Exercise when intrinsic value > 0"
- **Reality**: Exercise when intrinsic value > continuation value
- **Deep ITM options** might still be better to hold

**❌ Wrong**: "Early exercise premium is always positive"
- **Reality**: For calls (no divs), premium = 0
- **For puts**, premium can be significant

---

> **💡 Interview Spotlight — When and why should you exercise an American option early?**
>
> **🎯 60-Second Answer**: Exercise early when **intrinsic value > continuation value**. For **American calls without dividends**, never exercise early—you'd rather pay the strike later (interest-free loan) than now. For **American puts**, exercise early when deep in-the-money: you can invest the strike proceeds at rate r, which exceeds the remaining time value. The **exercise boundary** S*(t) is where intrinsic = continuation; for puts, exercise if S < S*(t). As expiration approaches, S*(t) → K from below. Mathematically: balance K·r (interest earned) vs time value (optionality).
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Write the decision rule: Exercise if max(K-S, 0) > E^Q[e^(-r·dt)·V(S+dS, t+dt)]
> 2. For deep ITM put (S << K): Intrinsic ≈ K, Continuation ≈ K·e^(-r(T-t)) + small time value
> 3. Exercise boundary condition: K - S*(t) = E^Q[e^(-r·dt)·V(S*(t)+dS, t+dt)]
> 4. Near expiry: S*(T) → K; for perpetual put: S*_∞ = K·r/(r+½σ²) (closed form exists!)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What if there are dividends?  
>   **A**: American calls may be optimal to exercise just before ex-dividend date if dividend > time value lost. Creates a discrete exercise boundary
> - **Q**: How does volatility affect the boundary?  
>   **A**: Higher σ → lower S*(t) for puts (more time value, wait longer). Higher volatility makes optionality more valuable
> - **Q**: What's the perpetual American put worth?  
>   **A**: In the perpetual (T=∞) no-dividend Black–Scholes case:
>   - If $S \le S^\star$: $V(S)=K-S$
>   - If $S \gt S^\star$: $V(S)=(K-S^\star)\left(\frac{S}{S^\star}\right)^\beta$, where $\beta=-2r/\sigma^2 \lt 0$ and $S^\star=\frac{\beta}{\beta-1}K=\frac{2r}{2r+\sigma^2}K$.
>
> **✓ Sanity Checks** (Do This at the Board):
> - ATM put (S=K=USD 100, r=5%, σ=30%, T=1yr): $S^\star(0)$ ≈ USD 70–75 from a fine binomial; you wait for roughly a 25–30% drop before exercising (lower σ moves $S^\star$ closer to $K$, higher σ pushes it further down)
> - Deep ITM (S = USD 50, K = USD 100): exercise. Interest $K \cdot r \cdot T = 100 \times 5\\% \times 1 = 5$ (USD) > small time value.
> - Near expiry (T=1 week): S* ≈ USD 98-99 (boundary converges to strike)
> - Call with no dividends (any S, K, T, r ≥ 0): Never exercise — exercising gives S − K, but the European-call lower bound is S − K e^(-rT) ≥ S − K. Concretely, S=USD 105, K=USD 100, r=5%, T=1yr: exercise = USD 5 vs lower bound for waiting = 105 − 100·e^(−0.05) ≈ USD 9.88, a USD 4.88 free-financing benefit on the strike.
> - High interest rates (r=20%): S* increases toward K (opportunity cost of waiting is huge)
> - Perpetual put with r=5%, σ=30%, K=USD 100: β ≈ -1.11, S* ≈ USD 52.6
>
> **⚠️ Production Gotcha**: “Exercise vs hold” is not only about $r$ vs time value. In practice you also consider:
> - **Discrete dividends / ex-div dates** (early exercise of calls is mostly a dividend-capture problem)
> - **Funding/borrow costs and market frictions** (bid/ask, hard-to-borrow, settlement, assignment risk) can change the economics; if severe enough, early exercise can be optimal even without dividends
> - **Transaction costs / fees** can dominate for small dividends—when liquidity allows, selling the option is often better than exercising it

---

## Section 13.3: Perpetual American Put (Closed-Form Solution)

> **💡 Key Intuition**: The perpetual American put is the **limiting case** as T → ∞. It gives us the **exact solution** and reveals the **smooth pasting condition**.

### The Setup: No Expiration Date

**Perpetual American Put**:
- **No expiration**: T = ∞ (it lasts forever)
- **Can exercise anytime**: t ∈ [0, ∞)
- **Payoff**: max(K - S, 0) when exercised
- **Question**: What's the optimal exercise boundary S*?

**Why study perpetual case?**
1. **Exact solution exists**: We can solve it with pen and paper!
2. **Reveals key insights**: Shows smooth pasting and boundary behavior
3. **Benchmark**: Limiting case for finite maturity options
4. **Mathematical beauty**: Elegant closed-form solution
5. **Teaching tool**: Understand finite maturity by seeing the simpler case first

### The Economic Intuition

**Think of a perpetual put as a "permanent insurance policy"**:
- **You can "claim" K - S anytime** the stock price is below K
- **No expiration date**: Unlike real options, you never lose the right to exercise
- **The question**: When should you "claim" to maximize value?
- **The answer**: When the benefit of claiming now exceeds the cost of waiting

**The key insight**: Since there's no expiration, the optimal strategy is **time-homogeneous** - the boundary S* doesn't change over time.

**What does "time-homogeneous" mean?**
- If S = USD 60 is the optimal exercise boundary today, it's also optimal tomorrow
- No "time pressure" like with finite maturity options
- The decision depends only on S, not on calendar time t
- This simplification is **why we can solve it exactly**

**Real-world analogy**: 
- **Finite maturity put**: "Exercise before December 31st or lose it"
- **Perpetual put**: "Exercise whenever you want, no deadline"

The lack of deadline means the exercise decision is purely economic: exercise when opportunity cost (lost interest) exceeds option value.

### The ODE Formulation: From PDE to ODE

**Why does the PDE become an ODE?**

For finite maturity options, we have the Black-Scholes **PDE** (partial differential equation):

$$\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + rS \frac{\partial V}{\partial S} - rV = 0$$

This has **two variables**: S (stock price) and t (time).

**For perpetual options**: No expiration, so V doesn't depend on t!
- **V(S, t) becomes V(S)** (only depends on S)
- **∂V/∂t = 0** (time derivative vanishes)
- **PDE becomes ODE** (only one variable S left)

**The perpetual put ODE**:

**In the continuation region** (S > S*):

$$\frac{1}{2}\sigma^2 S^2 V''(S) + rS V'(S) - rV(S) = 0$$

**In the exercise region** (S ≤ S*):

$$V(S) = K - S$$

**Why this is simpler**: Ordinary differential equations (ODEs) are much easier to solve than PDEs. We can use standard techniques like characteristic equations.

### The Boundary Conditions: Where Math Meets Economics

Before we solve, we need **boundary conditions** to pin down the solution.

**Condition 1: Value Matching**

$$V(S^\star) = K - S^\star$$

**In English**: At the boundary, the option value must equal the payoff from exercising.

**Why?** If you're at the boundary S*, you're indifferent between exercising and waiting. So the option value must equal what you'd get by exercising: K - S*.

**Condition 2: Smooth Pasting**

$$V'(S^\star) = -1$$

**In English**: The slope of the option value curve must match the slope of the payoff line at the boundary.

**Why?** A kink in V at the boundary signals a sub-optimal exercise rule (you can do better by moving S*):
- If V'(S*) > -1 (continuation curve flatter than the payoff line): the boundary is set too high — exercise **later** (lower S*).
- If V'(S*) < -1 (continuation curve steeper than the payoff line): the boundary is set too low — exercise **earlier** (higher S*).
- Only V'(S*) = -1 maximizes the option value (and ensures V ≥ payoff smoothly across S*).

**Visual intuition**:
```
V(S)
  │
K ●
  │.
  │ .
  │  .         (Payoff line K - S, slope -1)
  │   .
  │    .          (Continuation curve V(S) for S > S*)
  │     ●..._
  │     S*    `--..._
  │                  `--..._
  │                         `------..._____
  └─────────────────────────────────────────── S
  0      S*              K

For S ≤ S*: V(S) = K - S (exercise region; straight line, slope -1).
For S > S*: V(S) is the smooth power-law curve, joining the payoff
            line tangentially at S* (slope -1 on both sides).
```

**📚 Deeper Dive (for experts)**: Smooth pasting is the **first-order condition** from optimizing the exercise decision. It's also called the "high-contact condition" in free-boundary problems. Economically, it says the marginal value of waiting equals the marginal cost of exercising.

### Solving the ODE: A Step-by-Step Journey

**Our goal**: Find V(S) for S > S* and determine S*.

**Step 1: The Power-Law Ansatz**

**Guess**: V(S) = A·S^β for S > S*

**Why this form?**
1. The ODE is **homogeneous** (all terms have the same "degree")
2. If you multiply S by a constant, the equation scales predictably
3. Power laws S^β are the natural solutions for homogeneous ODEs

**Analogy**: This is like guessing y = e^(λx) for second-order linear ODEs with constant coefficients. It's not a random guess - it's motivated by the structure of the equation.

**What we don't know yet**: 
- The exponent β (to be determined from the ODE)
- The coefficient A (to be determined from boundary conditions)
- The boundary S* (to be determined from boundary conditions)

**Step 2: Calculate the Derivatives**

If V(S) = A·S^β, we need V'(S) and V''(S):

**First derivative**:

$$V'(S) = A \cdot \beta \cdot S^{\beta-1}$$

**Why?** Power rule: d/dS[S^β] = β·S^{β-1}

**Second derivative**:

$$V''(S) = A \cdot \beta \cdot (\beta-1) \cdot S^{\beta-2}$$

**Why?** Power rule again: d/dS[β·S^{β-1}] = β(β-1)·S^{β-2}

**Step 3: Substitute into the ODE**

Now plug V(S), V'(S), V''(S) into the ODE:

$$\frac{1}{2}\sigma^2 S^2 V''(S) + rS V'(S) - rV(S) = 0$$

**Term by term**:

**Term 1**: 

$$\frac{1}{2}\sigma^2 S^2 \cdot V''(S) = \frac{1}{2}\sigma^2 S^2 \cdot A\beta(\beta-1)S^{\beta-2}$$

$$= \frac{1}{2}\sigma^2 A\beta(\beta-1)S^{2+\beta-2} = \frac{1}{2}\sigma^2 A\beta(\beta-1)S^{\beta}$$

**Term 2**:

$$rS \cdot V'(S) = rS \cdot A\beta S^{\beta-1}$$

$$= rA\beta S^{1+\beta-1} = rA\beta S^{\beta}$$

**Term 3**:

$$-r \cdot V(S) = -r \cdot AS^{\beta}$$

$$= -rAS^{\beta}$$

**Combine all terms**:

$$\frac{1}{2}\sigma^2 A\beta(\beta-1)S^{\beta} + rA\beta S^{\beta} - rAS^{\beta} = 0$$

**The key observation**: Every term has **AS^β** as a factor!

**Step 4: Factor Out AS^β**

$$AS^{\beta}\left[\frac{1}{2}\sigma^2 \beta(\beta-1) + r\beta - r\right] = 0$$

**Since AS^β ≠ 0** (we want a non-trivial solution), the term in brackets must equal zero:

**The characteristic equation**:

$$\frac{1}{2}\sigma^2 \beta(\beta-1) + r\beta - r = 0$$

**What just happened?** We converted a differential equation into an algebraic equation! This is much easier to solve.

**Step 5: Solve for β (The Characteristic Equation)**

We need to solve:

$$\frac{1}{2}\sigma^2 \beta(\beta-1) + r\beta - r = 0$$

**Multiply both sides by 2/σ²** to clear fractions:

$$\beta(\beta-1) + \frac{2r}{\sigma^2}\beta - \frac{2r}{\sigma^2} = 0$$

**Expand β(β-1)**:

$$\beta^2 - \beta + \frac{2r}{\sigma^2}\beta - \frac{2r}{\sigma^2} = 0$$

**Collect the β terms**:

$$\beta^2 + \left(-1 + \frac{2r}{\sigma^2}\right)\beta - \frac{2r}{\sigma^2} = 0$$

$$\beta^2 + \left(\frac{2r}{\sigma^2} - 1\right)\beta - \frac{2r}{\sigma^2} = 0$$

**This is a quadratic equation** in standard form aβ² + bβ + c = 0:
- **a = 1**
- **b = (2r/σ²) - 1**
- **c = -2r/σ²**

**Step 6: Apply the Quadratic Formula**

$$\beta = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{-(b) \pm \sqrt{b^2 - 4(1)(c)}}{2(1)}$$

Substituting our values:

$$\beta = \frac{-\left(\frac{2r}{\sigma^2} - 1\right) \pm \sqrt{\left(\frac{2r}{\sigma^2} - 1\right)^2 - 4(1)\left(-\frac{2r}{\sigma^2}\right)}}{2}$$

$$\beta = \frac{1 - \frac{2r}{\sigma^2} \pm \sqrt{\left(\frac{2r}{\sigma^2} - 1\right)^2 + \frac{8r}{\sigma^2}}}{2}$$

**Step 7: Simplify the Discriminant** (The part under the square root)

Let's compute $\left(\frac{2r}{\sigma^2} - 1\right)^2 + \frac{8r}{\sigma^2}$:

**Expand the square**:

$$\left(\frac{2r}{\sigma^2} - 1\right)^2 = \left(\frac{2r}{\sigma^2}\right)^2 - 2 \cdot \frac{2r}{\sigma^2} \cdot 1 + 1^2$$

$$= \frac{4r^2}{\sigma^4} - \frac{4r}{\sigma^2} + 1$$

**Add the other term**:

$$\frac{4r^2}{\sigma^4} - \frac{4r}{\sigma^2} + 1 + \frac{8r}{\sigma^2}$$

$$= \frac{4r^2}{\sigma^4} + \frac{4r}{\sigma^2} + 1$$

**Factor as a perfect square**:

$$= \frac{4r^2}{\sigma^4} + 2 \cdot \frac{2r}{\sigma^2} \cdot 1 + 1 = \left(\frac{2r}{\sigma^2} + 1\right)^2$$

**So the discriminant simplifies beautifully**!

**Step 8: Find the Two Roots**

Now we have:

$$\beta = \frac{1 - \frac{2r}{\sigma^2} \pm \sqrt{\left(\frac{2r}{\sigma^2} + 1\right)^2}}{2}$$

$$= \frac{1 - \frac{2r}{\sigma^2} \pm \left(\frac{2r}{\sigma^2} + 1\right)}{2}$$

**Root 1** (positive sign):

$$\beta_1 = \frac{1 - \frac{2r}{\sigma^2} + \frac{2r}{\sigma^2} + 1}{2} = \frac{2}{2} = 1$$

**Root 2** (negative sign):

$$\beta_2 = \frac{1 - \frac{2r}{\sigma^2} - \frac{2r}{\sigma^2} - 1}{2} = \frac{-\frac{4r}{\sigma^2}}{2} = -\frac{2r}{\sigma^2}$$

**Summary of roots**:
- **β₁ = 1** (growing solution: V(S) = A·S grows with S)
- **β₂ = -2r/σ²** (decaying solution: V(S) = A·S^{-2r/σ²} decays as S grows)

**Step 9: Choose the Right Root**

**Which β should we use?**

**Economic reasoning**: As S → ∞ (stock price goes to infinity), the put option becomes worthless:
- If S = USD 1,000,000 and K = USD 100, the put is nearly worthless
- So we need V(S) → 0 as S → ∞

**Mathematical check**:
- **β₁ = 1**: V(S) = A·S¹ → ∞ as S → ∞ ❌ (wrong behavior!)
- **β₂ = -2r/σ²**: Since r > 0, we have β₂ < 0, so V(S) = A·S^{β₂} → 0 as S → ∞ ✓

**Therefore**: We choose **β = β₂ = -2r/σ²** (the negative root)

**For puts**: Choose β₂ (decaying) since V(S) → 0 as S → ∞

### What Does β Mean Economically?

Before we find S*, let's understand what β = -2r/σ² tells us.

**β controls how fast the option value decays** as S increases:

$$V(S) = A \cdot S^\beta = A \cdot S^{-2r/\sigma^2}$$

**Parameter sensitivity**:

**Higher interest rate r** → More negative β → Faster decay
- Intuition: Higher r means higher opportunity cost of waiting
- Exercise sooner, so option value drops faster with S

**Higher volatility σ** → Less negative β → Slower decay
- Intuition: Higher σ means more uncertainty, more option value
- Worth waiting longer, so option value persists at higher S

**💡 Try It: Feel the Decay**

For K = USD 100:
- Low rates (r=2%, σ=30%): β = -2(0.02)/0.09 = -0.44 → gradual decay
- High rates (r=8%, σ=30%): β = -2(0.08)/0.09 = -1.78 → steep decay
- V(S) falls off much faster when rates are high!

### The Smooth Pasting Condition: Finding S* and A

Now we use the two boundary conditions to find S* and A.

**Condition 1: Value matching at S***

$$V(S^\star) = K - S^\star$$

Substituting V(S) = A·(S*)^β:

$$A(S^\star)^\beta = K - S^\star$$

...(equation 1)

**Condition 2: Smooth pasting at S***

$$V'(S^\star) = -1$$

Since V'(S) = Aβ·S^{β-1}:

$$A\beta(S^\star)^{\beta-1} = -1$$

...(equation 2)

**Step 1: Solve equation 2 for A**

From equation 2:

$$A = -\frac{1}{\beta(S^\star)^{\beta-1}}$$

**Step 2: Substitute A into equation 1**

$$-\frac{1}{\beta(S^\star)^{\beta-1}} \cdot (S^\star)^\beta = K - S^\star$$

**Simplify the left side**:

$$-\frac{(S^\star)^\beta}{\beta(S^\star)^{\beta-1}} = -\frac{(S^\star)^{\beta-(\beta-1)}}{\beta} = -\frac{(S^\star)^1}{\beta} = -\frac{S^\star}{\beta}$$

**So we have**:

$$-\frac{S^\star}{\beta} = K - S^\star$$

**Step 3: Solve for S***

Multiply both sides by β (remember, β < 0!):

$$-S^\star = \beta(K - S^\star)$$

$$-S^\star = \beta K - \beta S^\star$$

$$\beta S^\star - S^\star = \beta K$$

$$S^\star(\beta - 1) = \beta K$$

$$S^\star = \frac{\beta}{\beta - 1} \cdot K$$

**Step 4: Substitute β = -2r/σ²**

$$S^\star = \frac{-2r/\sigma^2}{-2r/\sigma^2 - 1} \cdot K$$

**Clean up the fraction** (multiply numerator and denominator by -1):

$$S^\star = \frac{2r/\sigma^2}{2r/\sigma^2 + 1} \cdot K$$

**Alternative form** (multiply numerator and denominator by σ²):

$$S^\star = \frac{2r}{2r + \sigma^2} \cdot K$$

**This is the optimal exercise boundary!**

### The Complete Solution

**For S > S***:

$$V(S) = (K - S^\star)\left(\frac{S}{S^\star}\right)^β$$

**For S ≤ S***:

$$V(S) = K - S$$

**Key properties**:
- **S* is independent of time** (perpetual case)
- **Solution is time-homogeneous**
- **Smooth pasting ensures no arbitrage**

### Worked Example with Full Calculations

Let's compute everything step-by-step with real numbers.

**Given**: r = 5% = 0.05, σ = 30% = 0.30, K = USD 100

**Step 1: Calculate β**

Using β = -2r/σ²:

$$\beta = -\frac{2 \times 0.05}{(0.30)^2} = -\frac{0.10}{0.09} = -1.111...$$

**Interpretation**: β ≈ -1.11 means the option value decays as roughly S^{-1.11} as S increases.

**Step 2: Calculate S***

Using $S^\star = \frac{\beta}{\beta - 1} \cdot K$:

$$S^\star = \frac{-1.111}{-1.111 - 1} \cdot 100 = \frac{-1.111}{-2.111} \cdot 100$$

$$= 0.526 \cdot 100 = 52.64$$

**Interpretation**: Exercise the put immediately if S ≤ USD 52.64

**Why is $S^\star$ well below $K$?** Because of the time value of money. The 5% interest you can earn on the strike $K$ once exercised has to dominate the remaining option value before exercise becomes worthwhile, and at σ = 30% there is still substantial continuation value until the stock falls roughly 47% below the strike: $S^\star / K = 2r / (2r + \sigma^2) \approx 0.526$.

**Step 3: Calculate A**

From $A = -\frac{1}{\beta(S^\star)^{\beta-1}}$:

$$A = -\frac{1}{(-1.111) \times (52.64)^{-1.111-1}} = -\frac{1}{(-1.111) \times (52.64)^{-2.111}}$$

Let's compute (52.64)^{-2.111}:

$$(52.64)^{-2.111} = \frac{1}{(52.64)^{2.111}} \approx \frac{1}{3,660} \approx 0.000273$$

So:

$$A = -\frac{1}{(-1.111) \times 0.000273} = -\frac{1}{-0.000303} \approx 3,300$$

**Alternative calculation**: From value matching:

$$A = \frac{K - S^\star}{(S^\star)^\beta} = \frac{100 - 52.64}{(52.64)^{-1.111}}$$

$$= \frac{47.36}{(52.64)^{-1.111}} = \frac{47.36}{0.01436} \approx 3,297$$

**Step 4: Write the Complete Solution**

**For S ≤ USD 52.64** (exercise region):

$$V(S) = 100 - S$$

**For S > USD 52.64** (continuation region):

$$V(S) = (K - S^\star)\left(\frac{S}{S^\star}\right)^\beta = 47.36 \times \left(\frac{S}{52.64}\right)^{-1.111}$$

**Step 5: Check Some Values**

**At S = USD 52.64** (the boundary):
- From exercise: V = 100 - 52.64 = USD 47.36
- From continuation: V = 47.36 × (52.64/52.64)^{-1.111} = 47.36 × 1 = USD 47.36 ✓
- **Value matching works!**

**At S = USD 60** (above boundary):
- From formula: V = 47.36 × (60/52.64)^{-1.111} = 47.36 × (1.14)^{-1.111}
- Calculate: (1.14)^{-1.111} ≈ 0.864
- V ≈ 47.36 × 0.864 ≈ **USD 40.94**
- Intrinsic: 100 − 60 = USD 40
- Time value: USD 40.94 − USD 40 = USD 0.94 (worth waiting!)

**At S = USD 80** (further above boundary):
- From formula: V = 47.36 × (80/52.64)^{-1.111} = 47.36 × (1.52)^{-1.111}
- Calculate: (1.52)^{-1.111} ≈ 0.628
- V ≈ 47.36 × 0.628 ≈ **USD 29.74**
- Intrinsic: 100 − 80 = USD 20
- Time value: USD 29.74 − USD 20 = USD 9.74 (significant time value!)

**At S = USD 100** (at-the-money):
- From formula: V = 47.36 × (100/52.64)^{-1.111} = 47.36 × (1.90)^{-1.111}
- Calculate: (1.90)^{-1.111} ≈ 0.490
- V ≈ 47.36 × 0.490 ≈ **USD 23.21**
- Intrinsic: USD 0
- All value is time value!

**Key takeaway**: The solution smoothly transitions from exercise region to continuation region, with no kinks or discontinuities.

### Economic Interpretation

**The exercise boundary S* = USD 52.64 means**:
- **If S > USD 52.64**: Continue holding (time value > intrinsic value)
- **If S ≤ USD 52.64**: Exercise immediately (intrinsic value > time value)

**Why S* < K?** Because of the time value of money. You'd rather get USD 52.64 now and invest it than wait to get USD 100 later.

**The solution V(S) = 47.36 × (S/52.64)^(-1.111) for S > S***:
- **As S → ∞**: V(S) → 0 (put becomes worthless)
- **As S → S***: V(S) → K - S* (smooth pasting)
- **The power -1.111**: Determines how quickly the value decays

### Comparative Statics

**How does S* change with parameters?**

**Interest rate (r)**:
- **Higher r** → **Higher S*** (exercise earlier)
- **Intuition**: Higher opportunity cost of waiting → exercise at higher trigger
- **Mathematical**: ∂S*/∂r > 0

**Volatility (σ)**:
- **Higher σ** → **Lower S*** (exercise later)
- **Intuition**: Higher volatility raises continuation value; wait longer
- **Mathematical**: ∂S*/∂σ < 0

**Strike (K)**:
- **Higher K** → **Higher S*** (S* scales linearly with K)
- **Intuition**: The boundary is homogeneous of degree 1 in (K, S); only the moneyness ratio S/K matters for the exercise decision, and S*/K = 2r/(2r+σ²) is a fixed constant in r and σ.
- **Mathematical**: ∂S*/∂K = 2r/(2r+σ²) > 0

**The economic logic**: S* represents the "trigger point" where the benefit of exercising now equals the cost of waiting.

### Connection to Finite Maturity

**The perpetual case is the limit as T → ∞**:
- **Finite maturity**: S*(t) changes over time
- **Perpetual**: S*(t) = S* (constant)
- **As T → ∞**: S*(t) → S*_perpetual

**This gives us insight into finite maturity options**:
- **Near expiry**: S*(t) approaches K
- **Far from expiry**: S*(t) approaches S*_perpetual
- **The transition**: Smooth interpolation between these limits

---

## Section 13.4: Finite Maturity Americans - Free-Boundary Problem

> **💡 Key Intuition**: Finite maturity American options have a **moving boundary** S*(t) that changes over time. This creates a **free-boundary problem** that requires sophisticated mathematical techniques.

### From Perpetual to Finite: What Changes?

**Recall the perpetual case (Section 13.3)**:
- **No expiration** → No time pressure
- **Boundary S*** is constant (doesn't depend on time)
- **V(S)** depends only on S, not on t
- **We could solve it exactly** using an ODE

**Now add an expiration date T**:
- **Time pressure emerges**: Must decide whether to exercise before T
- **Boundary S*(t) moves** as time passes
- **V(S,t)** depends on both S and t
- **PDE** (not ODE) with a **free boundary**

**The big conceptual shift**:

| Feature | Perpetual | Finite Maturity |
|---------|-----------|-----------------|
| **Time dependence** | No | Yes |
| **Boundary** | S* (constant) | S*(t) (function of time) |
| **Equation type** | ODE | PDE |
| **Solution** | Closed-form | Numerical methods |
| **Exercise urgency** | None | Increases as t → T |

**Visualizing S*(t)**:

```
S*(t) = Exercise boundary as function of time

Stock
Price
  │
K │................  ← At expiry: S*(T) = K (must exercise at K)
  │       __......│
  │    __/        │
  │  _/           │ Continuation region
  │_/             │ (hold the put)
  │_______________│____________________________________
S*│perpet         │            Exercise region        Time
  │               │            (exercise immediately)
  0               T
  
- Starts near S*_perpetual at t=0
- Rises gradually as t increases  
- Approaches K as t → T
- At T: boundary = K (no choice, must exercise if ITM)
```

**The economic intuition**:
- **Far from expiry**: Behaves like perpetual (S*(t) ≈ S*_perpetual)
- **Near expiry**: Time pressure dominates (S*(t) → K)
- **At expiry**: No optionality left (S*(T) = K exactly)

**💡 Try It: Boundary Movement**

Imagine a put with K = USD 100:
- **6 months to expiry**: S*(t) ≈ USD 55 (lots of time, close to perpetual)
- **1 month to expiry**: S*(t) ≈ USD 75 (time running out)
- **1 day to expiry**: S*(t) ≈ USD 98 (almost no time value left)
- **At expiry**: S*(T) = USD 100 (exercise if ITM, let expire if OTM)

### The Free-Boundary Problem

**The challenge**: The exercise boundary S*(t) is **unknown** and must be determined **simultaneously** with the option value V(S,t).

This is called a "free-boundary problem" because the boundary is "free" to take whatever shape the optimization requires.

**PDE formulation**:

**In the continuation region** (S > S*(t)):

$$\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + rS \frac{\partial V}{\partial S} - rV = 0$$

**In the exercise region** (S ≤ S*(t)):

$$V(S,t) = \text{payoff}(S) = K - S \text{ for puts}$$

**Boundary conditions**:
- At S = S*(t): Value matching and smooth pasting (just like perpetual!)
- As S → ∞: V → 0 (put becomes worthless)
- At t = T: V(S,T) = max(K - S, 0) (terminal payoff)

**The circular dependency**:
1. To find V(S,t), we need to know S*(t)
2. To find S*(t), we need to know V(S,t)
3. We must solve for **both simultaneously**!

**The moving boundary**:
- **S*(t) typically increases** as t increases (toward T)
- **S*(T⁻) = K** for puts (at expiry, exercise if S < K)
- **S*(0) depends** on r, σ, K, T (starting point near perpetual boundary)

### Smooth Pasting Conditions

**Value matching**: V(S*(t), t) = payoff(S*(t))
- **For puts**: V(S*(t), t) = K - S*(t)
- **For calls**: V(S*(t), t) = S*(t) - K

**Smooth pasting**: ∂V/∂S(S*(t), t) = payoff'(S*(t))
- **For puts**: ∂V/∂S(S*(t), t) = -1
- **For calls**: ∂V/∂S(S*(t), t) = +1

**Why smooth pasting?**
- **Prevents arbitrage**: No kinks in the value function
- **Optimization principle**: Boundary is where exercise becomes optimal
- **Mathematical necessity**: Ensures solution is well-behaved

### Variational Inequality Formulation: A Unified Approach

**The problem with two regions**:
- In continuation region: Black-Scholes PDE holds, V > payoff
- In exercise region: V = payoff, PDE doesn't hold
- We don't know which region we're in!

**The solution: One equation for everything**

**The LCP (Linear Complementarity Problem)**:

$$\max\bigl(\mathcal{L}V, \text{payoff} - V\bigr) = 0$$

where the Black-Scholes operator is

$$\mathcal{L}V = \frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + rS \frac{\partial V}{\partial S} - rV$$

**What does this mean?** At each point (S,t), **at least one** of these must be zero:
1. **ℒV = 0** (Black-Scholes PDE satisfied) - we're in continuation region
2. **payoff = V** (exercise is optimal) - we're in exercise region

**The complementarity condition**: 

$$(\mathcal{L}V) (\text{payoff} - V) = 0$$

**Translation**:
- If V > payoff (continuation): Then ℒV = 0 (PDE holds)
- If V = payoff (exercise): Then ℒV ≤ 0 (PDE can be violated)

**Why "complementarity"?** The two conditions complement each other - if one is active (= 0), the other is slack (≠ 0).

**Constraints**:
1. **V ≥ payoff** everywhere (can always exercise)
2. **ℒV ≤ 0** everywhere (no arbitrage)

**Intuitive interpretation**:

Think of it as an optimization problem:
- **Objective**: Maximize option value V
- **Constraint 1**: V must be at least payoff (American feature)
- **Constraint 2**: V can't grow faster than risk-free rate (no arbitrage)

The computer tries to satisfy the PDE (ℒV = 0) while respecting V ≥ payoff. Wherever this is impossible, it gives up and sets V = payoff (exercise).

**Why this formulation is powerful**:

1. **Handles both regions automatically**: No need to track boundary
2. **Natural for computers**: Standard optimization problem
3. **Extends easily**: Works for Bermudans, exotic payoffs, etc.
4. **Theory connects**: To optimal stopping, variational inequalities, control theory

**Numerical methods**:
- **PSOR** (Projected Successive Over-Relaxation): Simple, robust
- **Policy iteration**: Fast convergence near boundary
- **Penalty methods**: Smooth the complementarity, convenient for PDE solvers
 
**📚 Deeper Dive (for experts)**: PSOR vs policy iteration vs penalty methods. PSOR is simple and robust; policy iteration converges quickly near the boundary; penalty methods replace the complementarity by a smooth equation, e.g. solving $\mathcal{L}V - \tfrac{1}{\varepsilon} \max(0, \text{payoff}-V) = 0$ for small $\varepsilon \gt 0$ and letting $\varepsilon \to 0$. The penalty term pushes $V$ above the payoff in the exercise region while leaving the PDE essentially undisturbed in the continuation region, so standard PDE solvers can be reused. Each method trades speed, stability, and implementation complexity differently.

### Snell Envelope Representation: The Beginner's Guide

**The Snell envelope connects American options to optimal stopping theory (Chapter 6).**

**The question**: When should you exercise to maximize value?

**The answer (in plain English)**:

At time t, imagine you could try **every possible future exercise time** τ:
- τ = today
- τ = tomorrow  
- τ = next week
- ...
- τ = expiry T

For each choice of τ:
1. Calculate the expected payoff if you exercise at τ
2. Discount it back to today
3. Average over all possible future paths

Now pick the τ that gives the **highest value**. That's your American option value!

**The mathematical formula**:

**The Snell envelope** :

$$V_t = \sup_{\tau \ge t} \mathbb{E}^{\mathbb{Q}}\left[e^{-r(\tau-t)} \Pi_{\tau}\mid \mathcal{F}_t\right]$$

**Translation of symbols**:
- **V_t** = American option value at time t
- **τ** = stopping time (a random exercise time)
- **sup** = supremum over all admissible stopping times τ (ess sup in measure-theoretic terms)
- **𝔼^ℚ** = risk-neutral expectation
- **Π_τ** = payoff if you exercise at time τ
- **ℱ_t** = information available at time t

**Why "Snell envelope"?**

Imagine plotting all possible exercise strategies:
- Strategy 1: "Exercise when S < USD 60"
- Strategy 2: "Exercise when S < USD 55"  
- Strategy 3: "Exercise at expiry"
- ... (infinitely many strategies)

Each strategy gives you a value process V^i_t. The Snell envelope is the **upper boundary** (envelope) of all these curves - it represents the **best possible strategy**.

**Visualize it**:
```
Value
  │     ┌─────────  Snell envelope (American value)
  │    ╱│
  │   ╱ │  ← All suboptimal strategies lie below
  │  ╱  │    
  │ ╱___│___ Intrinsic value (payoff)
  │╱    │
  └─────┴─────────────────────────────────── Time
  t                                         T
```

**Key properties** (for deeper understanding):

1. **The discounted process $\tilde V_t \equiv e^{-rt} V_t$ is a $\mathbb{Q}$-supermartingale**
   - Translation: under the risk-neutral measure, the discounted value can only drift down on average
   - Why? optionality is being consumed by the passage of time
   - (Note: the *undiscounted* $V_t$ is **not** generally a supermartingale when $r \gt 0$; rates can lift the option value on average.)

2. **V_t ≥ payoff_t always**
   - Translation: Option value ≥ intrinsic value
   - Why? You can always exercise immediately

3. **$\tilde V_t$ is the smallest $\mathbb{Q}$-supermartingale dominating the discounted payoff $e^{-rt}\Pi_t$**
   - Translation: among all supermartingales that stay above the discounted payoff, the Snell envelope is the lowest such curve.
   - Why? Anything strictly smaller would fail to dominate the payoff at some node, contradicting the constraint $V_t \ge \Pi_t$ — and anything strictly larger would not be reachable by any admissible exercise rule, so the optimal-stopping value sits exactly at this minimum.

4. **Exercise when V_t = payoff_t**
   - Translation: Exercise when option value = intrinsic value
   - Why? No time value left, so exercise optimal

**Connection to Doob–Meyer decomposition** (for experts):

$$\tilde V_t = M_t - A_t$$

where $M_t$ is a $\mathbb{Q}$-martingale and $A_t$ is a non-decreasing predictable process with $A_0 = 0$.

- **$M_t$**: the unhedgeable part — pure martingale fluctuations
- **$A_t$**: the time-decay / early-exercise premium absorbed before the optimal stopping time; on $\{\tau^\star \gt t\}$, $A_t$ is flat
- This decomposition is the bridge between optimal stopping and martingale theory.

### Boundary Properties

**Monotonicity in time**:
- **S*(t) is increasing** in t (for puts)
- **Intuition**: Less time remaining → exercise at higher stock prices
- **Proof**: Comparison principle for parabolic PDEs

**Monotonicity in parameters**:
 - **∂S*/∂r > 0**: Higher rates → exercise earlier
 - **∂S*/∂σ < 0**: Higher vol → exercise later (lower boundary, more time value)
 - **∂S*/∂q < 0**: Higher dividend yield → exercise later (puts benefit from expected drops)

**Boundary limits**:
- **As t → T**: S*(T−) = K (puts)
- **As T − t → ∞**: S*(t) → S*_perpetual
- **At inception**: S*(0) depends on r, σ, K, T

**Try It**: Parameter bumps and boundary shifts
- Increase r by 200 bps: S*(t) curve shifts upward (exercise sooner at higher S).
- Increase σ by 10 vol points: S*(t) curve shifts downward (more continuation value → wait longer).
- Add a quarterly dividend: S*(t) shows small upward drift between ex-dates with downward "jumps" at ex-dates (puts more valuable after drops).

### Numerical Solution Preview

**The challenge**: No closed-form solution exists for finite maturity.

**Numerical methods**:
1. **Binomial trees**: Discrete approximation
2. **Finite differences**: PDE discretization
3. **Monte Carlo**: LSM method for path-dependent
4. **Variational methods**: Direct optimization

**Key insight**: The free-boundary problem is fundamentally different from European options, requiring specialized numerical techniques.

---

## Section 13.5: Binomial and Trinomial Tree Methods

> **💡 Key Intuition**: Binomial trees approximate the continuous-time problem with discrete steps. The key insight is to check early exercise at **every node** during backward induction.

### The Binomial Tree Philosophy

**The fundamental idea**: Approximate continuous-time Brownian motion with discrete up/down moves.

**Why this works**:
- **Law of large numbers**: As n → ∞, binomial → continuous
- **Central limit theorem**: Sum of independent moves → normal distribution
- **Risk-neutral pricing**: Works in both discrete and continuous time

**The key insight**: American options require **backward induction** because the exercise decision depends on future values.

**Rule of Thumb**: Use CRR parameters for general use; consider Jarrow–Rudd or Tian parameterizations if you need specific moment matching or better stability near extreme σ or small Δt.

### Cox-Ross-Rubinstein (CRR) with Early Exercise

**The setup**: Discrete time steps Δt = T/n, stock moves S → uS or dS

**CRR parameters**:
- **u = e^(σ√Δt)**: Up factor
- **d = 1/u**: Down factor  
- **p = (e^(rΔt) - d)/(u - d)**: Risk-neutral probability

**Why these parameters?**
- **u and d**: Chosen to match the variance of the continuous process
- **p**: Chosen to match the expected return (risk-neutral drift)
- **The magic**: These choices ensure convergence to Black-Scholes

**The algorithm** :
1. **Initialize terminal nodes**: V_T = payoff(S_T)
2. **Backward induction**: For each node (S, t):
   - **Continuation value**: V_continue = e^(-rΔt)[pV_up + (1-p)V_down]
   - **Intrinsic value**: V_intrinsic = payoff(S)
   - **Option value**: V = max(V_continue, V_intrinsic)
3. **Check early exercise**: If V_intrinsic > V_continue, exercise is optimal

**The economic interpretation**:
- **Continuation value**: Expected value if you wait one more period
- **Intrinsic value**: Value if you exercise now
- **Decision**: Choose the better of the two

### Worked Example: 3-Step Tree with Full Visualization

**Given**: S = USD 100, K = USD 100, r = 5%, σ = 30%, T = 1 year, n = 3 steps

**Step 1: Calculate Tree Parameters**

- **Time step**: Δt = T/n = 1/3 = 0.333 years
- **Up factor**: u = e^(σ√Δt) = e^(0.30×√0.333) = e^(0.173) = 1.189
- **Down factor**: d = 1/u = 1/1.189 = 0.841
- **Risk-neutral probability**: 
  - p = (e^(rΔt) - d)/(u - d)
  - p = (e^(0.05×0.333) - 0.841)/(1.189 - 0.841)
  - p = (1.017 - 0.841)/(0.348) = 0.176/0.348 = 0.506

**Step 2: Build Stock Price Tree**

```
Time:   t=0          t=1          t=2          t=3
                                              168.19
                                    ↗ 
                           141.42 ───
                     ↗              ↘
              118.92 ───────────────  118.92
        ↗              ↘          ↗
100.00 ───────────────  100.00 ───
        ↘          ↗              ↘
              84.09 ────────────────   84.09
                     ↘          ↗
                           70.74 ───
                                    ↘
                                              59.50

Node notation: (Time, Ups, Downs)
```

**Step 3: Initialize Terminal Payoffs** (t=3, Put payoff = max(K-S, 0))

```
S = $168.19  →  V = max(100-168.19, 0) = $0.00
S = $118.92  →  V = max(100-118.92, 0) = $0.00
S = $84.09   →  V = max(100-84.09,  0) = $15.91
S = $59.50   →  V = max(100-59.50,  0) = $40.50
```

**Step 4: Backward Induction with Early Exercise Check**

**At t=2, S=USD 141.42**:
- Continuation value = e^(-0.05×0.333) × [0.506×$0 + (1-0.506)×$0]
- V_continue = 0.983 × $0 = $0
- Intrinsic value = max(100-141.42, 0) = USD 0
- **V = max(USD 0, USD 0) = USD 0** (no exercise)

**At t=2, S=USD 100.00**:
- Continuation value = e^(-0.05×0.333) × [0.506×$0 + 0.494×$15.91]
- V_continue = 0.983 × $7.86 = $7.73
- Intrinsic value = max(100-100, 0) = USD 0
- **V = max(USD 7.73, USD 0) = USD 7.73** (no exercise)

**At t=2, S=USD 70.74**: ← **EARLY EXERCISE HAPPENS HERE!**
- Continuation value = e^(-0.05×0.333) × [0.506×$15.91 + 0.494×$40.50]
- V_continue = 0.983 × [$8.05 + $20.01] = 0.983 × $28.06 = $27.58
- Intrinsic value = max(100-70.74, 0) = USD 29.26
- **V = max(USD 27.58, USD 29.26) = USD 29.26** ← **EXERCISE!**
- **Why?** Intrinsic (USD 29.26) > Continuation (USD 27.58) → Better to exercise now

**Complete Tree with Option Values** (rows show V at each (t, S) node; values rounded to 2 decimals):

```
Time:   t=0          t=1          t=2          t=3

                                              $0.00
                                    ↗         (S=168.19)
                           $0.00 ───
                     ↗    (S=141.42)  ↘
              $3.75                     $0.00
        ↗    (S=118.92) ───────────  (S=118.92)
$10.63                 ↘          ↗
(S=100)                   $7.73 ───
        ↘              ↗  (S=100)    ↘
             $18.05                     $15.91
            (S=84.09) ───────────── (S=84.09)
                     ↘          ↗
                          $29.26* ───
                         (S=70.74)   ↘
                                              $40.50
                                            (S=59.50)

*← Early exercise at this node (intrinsic > continuation)
```

**Step 5: Continue Backward to t=1**

**At t=1, S=USD 118.92**:
- V_continue = 0.983 × [0.506×USD 0 + 0.494×USD 7.73] = 0.983 × USD 3.82 = USD 3.75
- V_intrinsic = max(100−118.92, 0) = USD 0 (out-of-the-money)
- **V = max(USD 3.75, USD 0) = USD 3.75** (continue)

**At t=1, S=USD 84.09**:
- V_continue = 0.983 × [0.506×USD 7.73 + 0.494×USD 29.26]
- V_continue = 0.983 × [USD 3.91 + USD 14.46] = 0.983 × USD 18.37 = USD 18.05
- V_intrinsic = max(100−84.09, 0) = USD 15.91
- **V = max(USD 18.05, USD 15.91) = USD 18.05** (continue; time value still beats intrinsic)

**Step 6: Final Step to t=0**

**At t=0, S=USD 100**:
- V_continue = 0.983 × [0.506×USD 3.75 + 0.494×USD 18.05]
- V_continue = 0.983 × [USD 1.90 + USD 8.92] = 0.983 × USD 10.82 = USD 10.63
- V_intrinsic = max(100−100, 0) = USD 0
- **V = max(USD 10.63, USD 0) = USD 10.63**

**Final Answer**: American put value ≈ **USD 10.68** (the precise n=3 CRR result; computing intermediate node values to two decimals — as in the prose above — the chain gives ≈ USD 10.63 because of compounding rounding. Production code should use full machine precision and report ≈ USD 10.68.)

**📊 Visual Summary: The Early Exercise Decision**

```
At each node, we compare:

┌─────────────────────────────┐
│  Continuation Value         │  ← Expected future value (discounted)
│  = e^(-rΔt)[pV_up + (1-p)V_down] │
└─────────────────────────────┘
              VS
┌─────────────────────────────┐
│  Intrinsic Value            │  ← Payoff if exercise now
│  = max(K - S, 0)            │
└─────────────────────────────┘

American Value = MAX of the two!
```

**Key Observation**: Early exercise occurred at S=USD 70.74 because the put was deep in-the-money and the opportunity cost of waiting exceeded the time value remaining.

### Detailed Algorithm Implementation

**The complete algorithm in pseudocode**:

```python
def american_put_binomial(S0, K, r, sigma, T, n):
    """
    Price American put using binomial tree
    """
    # Step 1: Calculate tree parameters
    dt = T / n
    u = exp(sigma * sqrt(dt))
    d = 1 / u
    p = (exp(r * dt) - d) / (u - d)
    
    # Step 2: Build stock price tree
    stock_prices = [[S0 * (u ** (j - i)) * (d ** i) for i in range(j + 1)] 
                    for j in range(n + 1)]
    
    # Step 3: Initialize terminal values
    option_values = [max(K - S, 0) for S in stock_prices[n]]
    
    # Step 4: Backward induction
    for t in range(n - 1, -1, -1):
        for i in range(t + 1):
            S = stock_prices[t][i]
            
            # Continuation value
            V_continue = exp(-r * dt) * (p * option_values[i] + 
                                       (1 - p) * option_values[i + 1])
            
            # Intrinsic value
            V_intrinsic = max(K - S, 0)
            
            # American option value
            option_values[i] = max(V_continue, V_intrinsic)
    
    return option_values[0]
```

**Key implementation details**:
- **Memory efficiency**: Only store current and next time step
- **Indexing**: Careful with up/down node indexing
- **Early exercise check**: Compare intrinsic vs continuation value
- **Convergence**: Use Richardson extrapolation for better accuracy

### Convergence Properties

**CRR convergence theorem**:
- **European options**: CRR → Black-Scholes as n → ∞
- **American options**: CRR → true American value as n → ∞
- **Convergence rate**: typically $O(1/n)$ with oscillation in $n$ (driven by where the exercise boundary $S^\star(t)$ falls relative to the discrete grid). With boundary smoothing or pair-averaging, observed rates can approach $O(1/n^2)$ — see the Deeper Dive note below.

**Richardson extrapolation** (assuming the leading error is $C/n$ — appropriate for American-style binomials):

$$V_{\text{extrapolated}} = 2V_{2n} - V_n$$

**Example**: $n=100$ gives $V_{100} = 12.45$, $n=200$ gives $V_{200} = 12.48$ (USD).
- **Extrapolated**: $V_R = 2 \times 12.48 - 12.45 = 12.51$ — closer to the limit than either input.

**Why Richardson works**: assume the error has the form $V_n = V_\text{true} + C/n + O(1/n^2)$.
- $V_n = V_\text{true} + C/n + O(1/n^2)$
- $V_{2n} = V_\text{true} + C/(2n) + O(1/n^2)$
- $2 V_{2n} - V_n = 2 V_\text{true} + C/n - V_\text{true} - C/n + O(1/n^2) = V_\text{true} + O(1/n^2)$

so the linear-in-$1/n$ error cancels. (For methods with leading error $C/n^2$ instead — e.g., trapezoid-rule integration — the corresponding Richardson formula is $(4V_{2n} - V_n)/3$.)

**📚 Deeper Dive (for experts)**: Error behavior in American binomials is driven by boundary alignment. If $S^\star(t)$ lies between nodes, the leading error is $O(1/n)$; with boundary-smoothing or alignment, observed rates approach $O(1/n^2)$.

### Practical Implementation Details

**Step size selection**:
- **n = 100**: Fast (±USD 0.10 accuracy)
- **n = 500**: Accurate (±USD 0.01 accuracy)
- **n = 1000**: High precision (±USD 0.001 accuracy)

**Memory optimization**: Only store current and next time step
```python
# Pseudocode for memory-efficient implementation
for t in range(T-1, -1, -1):
    for i in range(t+1):
        S = S0 * u**(t-i) * d**i
        V_continue = exp(-r*dt) * (p*V_up + (1-p)*V_down)
        V_intrinsic = max(K-S, 0)  # for put
        V[i] = max(V_continue, V_intrinsic)
```

**Computational complexity**:
- **Time**: O(n²) for n steps
- **Space**: O(n) with memory optimization
- **Convergence**: O(1/n) without extrapolation, O(1/n²) with extrapolation

 

### Trinomial Trees

**Motivation**: Better stability, especially near boundaries

**Construction**:
- **Up**: S → S·u with probability p_u
- **Middle**: S → S with probability p_m
- **Down**: S → S·d with probability p_d

**Parameter choices** (Boyle 1986):
- $u = e^{\sigma\sqrt{3\Delta t}}$, $d = 1/u$, $m = 1$
- **Match mean and variance**: Solve for $p_u, p_m, p_d$

**Advantages over binomial**:
- **More flexible**: Can center tree at strike K
- **Better near boundaries**: Smoother convergence
- **Easier to enforce**: ℙ ∈ [0,1] constraints

**When to use trinomial**:
- **Deep OTM/ITM options**: Better stability
- **Near expiry**: Smoother behavior
- **Stability issues**: If binomial becomes unstable

**Visual/Diagram**: Show continuation vs exercise at each node; highlight the max(V_continue, V_intrinsic) decision.

### Handling Discrete Dividends

**The problem**: Stock price tree no longer recombines after dividend

**Solution 1: Escrowed dividend**
- **Subtract PV(dividend)**: S_adj = S - D·e^(-r(T-t_div))
- **Tree recombines**: Use S_adj for tree construction
- **Add back dividend**: At exercise, add D to stock price

**Solution 2: Non-recombining tree**
- **Exponential nodes**: Each path creates separate node
- **Memory intensive**: O(2^n) nodes instead of O(n²)
- **Accurate**: Handles arbitrary dividend schedules

**Solution 3: Interpolation**
- **Use recombining tree**: Ignore dividend timing
- **Interpolate values**: When dividend affects exercise decision
- **Approximation**: Fast but less accurate

### Greeks Computation

**Delta**: (V_up - V_down)/(S_up - S_down) at t=0
**Gamma**: Central difference of deltas
**Theta**: (V_t+Δt - V_t)/Δt

**Example**: For the 3-step tree above (illustrative)
- **Delta**: Use central difference at t=0 with nearby nodes
- **Gamma**: Central difference of deltas across adjacent nodes
- **Theta**: Reprice with T−Δt and difference quotient

---

## Section 13.6: Dividends and Early Exercise

> **💡 Key Intuition**: Dividends create **discontinuities** in stock prices and change the **early exercise decision**. The key is understanding when dividends make early exercise optimal.

### Continuous Dividend Yield

**Modified Black-Scholes PDE**: Add -qS∂V/∂S term

$$\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + (r-q)S \frac{\partial V}{\partial S} - rV = 0$$

**Dividend-adjusted forward**: F = S₀e^((r-q)T)

**American calls with q > 0**:
- **Early exercise can be optimal** near ex-dividend dates
- **Trade-off**: Capture dividend vs lose time value and financing benefit
- **Rule of thumb**: Exercise just before ex-date if dividend exceeds remaining time value and financing benefit

**American puts with q > 0**:
- **Dividend makes stock price lower** → put more valuable
- **But also reduces incentive** to exercise early
- **Net effect**: Usually reduces early exercise premium

**Tree implementation**: Replace e^(rΔt) with e^((r-q)Δt) in probabilities

### Discrete Dividends - The Practical Case

**Stock price jump**: S → S - D at ex-dividend date t_ex

**Pre-dividend exercise decision**:
- **Compare**: Exercise now (intrinsic $S - K$) vs Wait (option value after dividend).
- **Rule for calls**: Exercise if $S - K \gt C_E(S - D, T - t_{\text{ex}})$.
- **Simplification (deep-ITM, short-dated calls only — when the residual European put $P_E(S-D, \Delta t)$ is negligible)**: Exercise approximately if $D \gt K (e^{r \Delta t} - 1)$, where $\Delta t = T - t_{\text{ex}}$. The full rule below shows the precise condition.

**Quantitative rule (calls, just before ex-date)** — the standard textbook condition:
- Exercise just before the ex-date if and only if **S − K > C_E(S − D, T − t_ex)**, i.e. the immediate intrinsic value beats the European call value priced on the post-dividend stock S − D over the remaining life Δt = T − t_ex.
- Equivalently (via European put-call parity on the post-dividend underlying): exercise if **D > P_E(S − D, Δt) + K (1 − e^{−rΔt})**, i.e. the dividend has to cover the residual put value plus the financing benefit on the strike.
- Practitioner tip: for short-dated, deep-ITM calls the residual put value P_E is tiny, so the rule collapses to *exercise if D exceeds the financing benefit K(1 − e^{−rΔt}) on the strike*.

### Worked Example: AAPL Call with Dividend

**Given**:
- **Current**: S = USD 175, K = USD 170, div = USD 0.96, ex-date = tomorrow
- **Option**: 30 days to expiry, σ = 28%, r = 4.5%

**Step 1**: Intrinsic if exercise now
- **Intrinsic**: USD 175 - USD 170 = USD 5.00

**Step 2**: Price after dividend (σ = 28%, r = 4.5%)
- **Stock after div**: USD 175 − USD 0.96 = USD 174.04
- **Time to expiry**: 29 days
- **Call value**: $C_E(174.04,\ 29\ \text{days}) \approx$ USD 8.0 (Black–Scholes; ITM with significant residual time value)

**Step 3**: Decision
- **Intrinsic if exercise**: USD 5.00
- **Continuation if wait**: USD 8.0
- **Decision**: Don't exercise — time value plus financing benefit on the strike beats the USD 0.96 dividend captured by exercising.

**Now suppose the dividend were USD 8 (large, ex-div tomorrow, 29 days left, σ = 28%, r = 4.5%, S still cum-div USD 175 so cum-div intrinsic = USD 5)**:
- **Stock after div**: USD 175 − USD 8 = USD 167 (now OTM relative to K = 170)
- **Call value after div**: $C_E(167,\ 29\ \text{days}) \approx$ USD 4.0 (Black–Scholes)
- **Decision**: **Exercise** — intrinsic USD 5 > continuation USD 4.0. The big dividend swamps the residual time value, making early exercise optimal.

### Multiple Dividend Dates

**Recursive structure**: Work backwards from last dividend to first

**Exercise boundary becomes piecewise**: Resets after each dividend

**Example**: MSFT with quarterly dividends (USD 0.68 each)
- **4 dividends** over 1-year option life
- **Exercise boundary** has 4 "jumps" at ex-dates
- **Models**: Escrowed dividend approach most common

### Tree Implementation with Dividends

**Problem**: Node structure breaks (non-recombining)

**Solution 1**: Escrowed dividend approach
```python
# Subtract present value of all future dividends
S_adj = S - sum(D_i * exp(-r * (t_div_i - t)) for i in future_dividends)
# Build tree using S_adj
# At exercise, add back dividends to get actual stock price
```

**Solution 2**: Non-recombining tree
```python
# Each path creates separate node
# Memory: O(2^n) instead of O(n²)
# Accurate but computationally expensive
```

**Solution 3**: Interpolation schemes
```python
# Use recombining tree, ignore dividend timing
# Interpolate values when dividend affects exercise
# Fast but approximation
```

---

## Section 13.7: Greeks at the Exercise Boundary

> **💡 Key Intuition**: American options have **discontinuous Greeks** at the exercise boundary. This creates **hedging challenges** and **risk management issues** that don't exist for European options.

### The Fundamental Problem: When Math Meets Reality

**European options**: Greeks are smooth, well-behaved functions
- **Delta**: $\Delta = \Phi(d_1)$ for calls, $\Delta = -\Phi(-d_1)$ for puts — changes gradually
- **Gamma** (same for calls and puts): $\Gamma = \phi(d_1)/(S\sigma\sqrt T)$ — smooth hump shape
- **Theta** (call): $\Theta_C = -S\phi(d_1)\sigma/(2\sqrt T) - rKe^{-rT}\Phi(d_2)$ — gradual decay
- **Theta** (put): $\Theta_P = -S\phi(d_1)\sigma/(2\sqrt T) + rKe^{-rT}\Phi(-d_2)$
- **Hedging**: Rebalance daily or weekly, predictable costs

**American options**: Greeks **misbehave** at the exercise boundary
- **Delta**: continuous at $S^\star(t)$ by smooth pasting (the limits from above and below both equal $-1$ for puts), but its slope (gamma) is **discontinuous** — gamma jumps from a large positive value just above the boundary to zero in the exercise region.
- **Gamma**: explodes to very large values just above the boundary; identically zero in the exercise region (the payoff is linear).
- **Theta**: can flip sign abruptly at the boundary.
- **Hedging**: even though delta is continuous, very large gamma means rapid delta changes for tiny S moves — frequent rebalancing, large round-trip costs.

**Why this matters**: 
- **For traders**: Hedging costs explode near boundaries
- **For risk managers**: Position limits needed near expiry
- **For quants**: Standard hedging formulas break down
- **For everyone**: Greeks from European formulas are **wrong** for Americans

**The root cause**: at the exercise boundary, $V$ and $V'$ are continuous (smooth pasting), but $V''$ jumps. The continuation curve has positive convexity right above $S^\star$ while the linear payoff has zero curvature on the exercise side, so $V''$ — i.e. gamma — jumps and stays large in a thin band right above $S^\star(t)$.

### Delta Behavior: The Hedging Nightmare

**European put delta**:

$$\Delta_E = -\Phi(-d_1) = \Phi(d_1) - 1, \qquad d_1 = \frac{\ln(S/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}$$

**American put delta** (assuming $0 \le S^\star(t) \lt K$):
- **Above the strike (OTM)**, with $S \gt K$: $\Delta \in (-0.5, 0)$ — mostly time value; small probability of finishing ITM.
- **Between strike and boundary (ITM continuation)**, with $S^\star(t) \lt S \le K$: $\Delta \in (-1, -0.5)$ — sweeps toward $-1$ as $S$ falls toward the boundary.
- **At the boundary**, with $S = S^\star(t)$: $\Delta = -1$ (continuous, by smooth pasting).
- **Below boundary (exercise region)**, with $S \lt S^\star(t)$: $\Delta = -1$ — value is the linear payoff $K - S$.

**The economic interpretation**:
- **OTM**: option has substantial time value relative to its zero intrinsic; small absolute delta.
- **ITM but above boundary**: delta steepens toward $-1$ as continuation value approaches the payoff line.
- **At/below boundary**: exercise is optimal; effective short-stock position is one share per put.

**Hedging implications**:
- **Need more frequent rebalancing** near boundary because gamma is large there
- **Hedge ratio sweeps from ~−0.5 to −1.0** over a thin band of stock prices around S*(t)
- **Round-trip costs** add up if S oscillates across this band

### Gamma Explosions: The Real Risk

**This is the most dangerous feature of American options for practitioners.**

Gamma measures how fast delta changes. Near the exercise boundary, delta changes from ~-0.6 to -1.0 over a tiny price range, causing gamma to explode.

**Level 1: The Intuition (For Everyone)**

**Gamma = "How fast does delta change?"**

**For European puts**: Delta changes smoothly as S moves
- S = USD 105: Δ ≈ -0.3
- S = USD 100: Δ ≈ -0.5
- S = USD 95: Δ ≈ -0.7
- **Gamma** ≈ 0.04 (delta changes by 0.04 per USD 1 move in S)

**For American puts near expiry**: delta is continuous at $S^\star(t)$ by smooth pasting, but it sweeps from delta around $-0.6$ in the continuation region down to exactly $-1$ at the boundary across a thin band of stock prices, so its slope (gamma) explodes there:
- S = USD 101: Δ ≈ -0.6 (continuation region)
- S = USD 100: Δ ≈ -0.7 (getting close to boundary S* = USD 99.50)
- S = USD 99.6: Δ ≈ -0.9 (very close to boundary)
- S = USD 99.5: Δ = -1.0 (smooth pasting at boundary)
- S < USD 99.5: Δ = -1.0 (exercise region)
- **Gamma** near USD 99.50 can be 10× to 50× higher than European!

**Visual intuition**:

```
Delta(S) for American Put near expiry:

Δ
 0 ┐
   │                    Smooth European delta (gentle slope everywhere)
   │                 ___/
   │              __/
-0.5┤           __/
   │        __/
   │      _/
-1.0┤────●─────────────  American delta: slopes steeply down to -1
        ↑                near S*, then stays flat at -1 for S < S*
     S*=99.5             (continuous, but slope/gamma is ≫ European here)
     (boundary)

Near S*, delta "jumps" from -0.6 to -1.0 over a tiny range
→ Gamma = (change in delta)/(change in S) = huge!
```

**Level 2: The Mathematics (For Quants)**

**Gamma formula**:

$$\Gamma = \frac{\partial^2 V}{\partial S^2} = \frac{\partial \Delta}{\partial S}$$

**For European puts**:

$$\Gamma_E = \frac{\phi(d_1)}{S\sigma\sqrt{T}} \approx \frac{0.4}{S\sigma\sqrt{T}}$$

This is finite and well-behaved.

**For American puts**: Near the boundary S*(t), smooth pasting creates a problem:
- **Above S***: V follows the smooth continuation curve
- **At S***: V must match the payoff K - S* (value matching)
- **At S***: V' must equal -1 (smooth pasting)
- **Below S***: V = K - S, so V' = -1 and V'' = 0

**The kink**: While V and V' are continuous at S*, the second derivative V'' is **not**:
- Just above S*: V'' > 0 (curve is convex)
- Just below S*: V'' = 0 (straight line)
- **At S***: V'' has a jump discontinuity!

**Mathematically**: writing $\tau = T - t$ for time to expiry, gamma near $S^\star(t)$ from above scales like:

$$\Gamma \approx \frac{1}{S^\star \sigma \sqrt{2\pi \tau}}$$

This **blows up** as $\tau \to 0$ (i.e., as we approach expiry). In practice, with daily rebalancing (rebalancing interval $\Delta t_\text{reb} = 1/252$), the holder cannot exploit moves smaller than the bid–ask spread, so the *effective* gamma exposure on a discrete schedule is finite but very large — and the closer we get to expiry, the more frequent the rebalancing has to be.

**Level 3: Worked Example with Numbers**

**Setup**: American put with K = USD 100, very close to expiry, parameters chosen so the boundary $S^\star(t)$ sits roughly USD 0.50 below the strike at the current time (this is the regime where gamma-explosion effects are most visible — e.g., very short time-to-expiry or a low-volatility name).
- **Exercise boundary**: $S^\star \approx$ USD 99.50 (illustrative).

To keep the European-vs-American gamma comparison clean, take K = USD 100, T = 1 week, σ = 30%, r = 5% for the European reference values below — those are the standard "1-week, 30-vol" Black-Scholes Greeks. The American gamma values are illustrative figures from a fine binomial pricer parameterized to put $S^\star$ at USD 99.50; they should be read as showing the *qualitative* near-boundary scaling, not as Greeks of the same European put.

European reference: $\Gamma_E = \phi(d_1)/(S \sigma \sqrt{T})$, with $\sigma \sqrt{T} \approx 0.30 \times 0.1385 \approx 0.0416$.

**Gamma at different stock prices** (illustrative — Γ_A values from a fine binomial tree):

**At S = USD 105** (far from boundary, OTM):
- European gamma: Γ_E ≈ 0.044 (φ(d₁) ≈ 0.19 with d₁ ≈ 1.22)
- American gamma: Γ_A ≈ 0.046 (essentially European; far above the boundary)
- **Ratio**: ≈ 1.05×

**At S = USD 100** (ATM, approaching boundary):
- European gamma: Γ_E ≈ 0.096 (φ(d₁) ≈ 0.40 at d₁ ≈ 0)
- American gamma: Γ_A ≈ 0.15
- **Ratio**: ≈ 1.6×

**At S = USD 99.70** (near boundary):
- European gamma: Γ_E ≈ 0.096
- American gamma: Γ_A ≈ 0.50
- **Ratio**: ≈ 5×

**At S = USD 99.55** (very near boundary S* = USD 99.50):
- European gamma: Γ_E ≈ 0.096
- American gamma: Γ_A ≈ 2.0
- **Ratio**: ≈ 20×

**At S = USD 99.50** (exactly at boundary):
- Gamma has a **jump discontinuity** at $S^\star(t)$ — finite-positive limit from above, identically zero on the exercise side. As the option approaches expiry $(T - t \to 0)$ the right-limit grows like $O(1/\sqrt{T - t})$, so for very short $T - t$ the gamma is finite but very large.
- In a discrete grid the value is finite and grid-dependent, scaling roughly as $1/\sqrt{\Delta t_{\text{grid}}}$.
- **This is where hedging becomes prohibitively expensive.**

**Level 4: Real-World Impact (For Traders & Risk Managers)**

**Scenario**: You're short 1,000 American put contracts
- $K = 100$ (USD), $S = 99.70$ (USD), $S^\star \approx 99.50$ (USD), 1 week to expiry — consistent with the Level-3 table above where $\Gamma_A \approx 0.50$ per share at this spot.
- Long-put per-share gamma $\Gamma_A \approx +0.50$; short side: $\Gamma_{\text{short put}} \approx -0.50$ per share.
- 1,000 contracts × 100 shares = 100,000 share-equivalents of exposure.
- **Position gamma (per share)**: $-0.50$; total position $\Gamma = -50{,}000$ shares per dollar move.

**What happens if $S$ drops by USD 0.20 (to USD 99.50)?**
- Delta change per share: $\Delta\Delta = \Gamma \cdot \Delta S = (-0.50)\times(-0.20) = +0.10$ per share.
- **Total delta change**: $+0.10 \times 100{,}000 \approx +10{,}000$ shares.
- You need to **buy ≈ 10,000 shares** to stay delta-neutral.
- At USD 99.50 per share, that is **≈ USD 995,000 of stock** to lift in a single move.

**What if $S$ bounces back up USD 0.20?**
- Now you need to **sell ≈ 10,000 shares**.
- **Round-trip transaction cost** (per share spread $\sim$ USD 0.01–0.02): roughly USD 100 – USD 400 per round trip on this size; over a week of oscillations the cumulative slippage stacks up.

**The nightmare scenario**:
- Stock oscillates around USD 99.50 for a week
- You're constantly buying high and selling low
- Hedging costs can exceed the premium you collected!

**Risk management strategies**:

1. **Position limits**:
   - Max |Γ| per trader: 100
   - Max |Γ| per desk: 1,000
   - Force closing 1 week before expiry

2. **Gamma hedging**:
   - Buy ATM options to offset gamma
   - Costs theta but reduces risk
   - Example: Buy 500 ATM calls to neutralize -300 gamma from puts

3. **Widen markets**:
   - Increase bid-ask spread near expiry
   - Charge for the hedging risk
   - Example: Normally USD 0.05 bid-ask, widen to USD 0.15 in last week

4. **Avoid deep ITM positions**:
   - Close positions when S approaches S*
   - Take loss if necessary
   - Better than gamma explosion risk

**⚠️ Common Mistake: Using European Gamma for Americans**

**Wrong approach**: Calculate Δ using European Black-Scholes
- Use Δ = -Φ(-d₁) = -0.45
- Hedge by buying 45 shares per contract
- Think you're delta-neutral

**What actually happens**:
- American put delta is -0.70 (not -0.45!)
- You're under-hedged by 25 shares per contract
- On 1,000 contracts, you're under-hedged by 25,000 shares!
- **If S drops USD 1, you lose USD 25,000 unexpectedly**

**Right approach**: Use numerical methods (trees, FDM) to get American gamma
- Recalculate daily (or more frequently near boundary)
- Budget for higher hedging costs
- Set appropriate position limits

### Theta Discontinuities: Time Decay Complexity

**European put theta** (calendar-time, $\partial P/\partial t$):

$$\Theta_E = -\frac{S\phi(d_1)\sigma}{2\sqrt{T}} + rKe^{-rT}\Phi(-d_2)$$

**American put theta**:
- **Above boundary**: Θ < 0 (time decay)
- **At boundary**: Θ can change sign abruptly
- **Below boundary**: Θ = 0 (already exercised)

**The economic logic**:
- **Above boundary**: Time decay works against you
- **At boundary**: Time decay vs boundary movement
- **Below boundary**: No time decay (already exercised)

**Special case**: Deep ITM American puts
- **Can have positive theta** (Θ > 0)
- **Why?** Boundary moves up over time, increasing value
- **Economic interpretation**: "Time decay" becomes "time appreciation"

### Charm (Delta Decay Over Time)

**Charm = ∂Δ/∂t** - how delta changes over time

**European options**: Smooth charm function

**American options**: Charm behaves non-smoothly near boundary

**Friday-to-Monday effect** (boundary $S^\star(t)$ rises as $t \to T$ for puts):
- **Friday 4pm**: $S = 99.4$, boundary $S^\star = 99.3$. Stock just above the boundary → $\Delta \approx -0.9$ (continuation, with little time left).
- **Monday 9:30am**: $S = 99.4$ unchanged, but the boundary has crept up to $S^\star \approx 99.5$ over the weekend → stock now below boundary → $\Delta = -1.0$.
- **Charm effect**: $\Delta$ slipped from $-0.9$ to $-1.0$ purely because of the passage of time, not a stock move. Hedging at the close on Friday based on $\Delta = -0.9$ leaves the book under-hedged on Monday open.

**Large charm near $S^\star(t)$** close to expiry

**Hedging implication**: Delta changes over weekends/holidays even when the stock does not move

### Computational Methods for Greeks

**Tree-based finite differences**:
```python
def american_delta(S, K, r, sigma, T, n=100):
    """Compute American put delta using binomial tree"""
    # Bump stock price up and down
    V_up = american_put_value(S * 1.01, K, r, sigma, T, n)
    V_down = american_put_value(S * 0.99, K, r, sigma, T, n)
    
    return (V_up - V_down) / (0.02 * S)
```

**Accuracy issues**:
- **Greeks less accurate** than values (second derivative of approximation)
- **Need finer grids** near boundary
- **Smoothing techniques** required

**Warning**: No closed-form formulas (unlike European Chapter 12)

### Risk Management Strategies

**Position limits**:
- **Gamma limits**: Max Γ per position near expiry
- **Delta limits**: Max |Δ| per position
- **Charm limits**: Max charm exposure over weekends

**Hedging strategies**:
- **Dynamic hedging**: Rebalance frequently near boundary
- **Static hedging**: Use other options to offset gamma
- **Portfolio approach**: Diversify across strikes/maturities

**Real-world example**: short-dated, deep-ITM single-stock American puts around earnings or dividend events
- Market makers caught short of gamma when the underlying drifted across S*(t)
- Repeated round-trip rebalancing while the stock oscillates near the boundary can erase the original premium
- **Lesson**: American options require different risk management than European single-name desks; gamma explosions near S*(t) are a structural risk, not a one-off event

---

## Section 13.8: Put-Call Parity for Americans

> **💡 Key Intuition**: American put-call parity **breaks down** because early exercise destroys the hedge relationship. We get **inequality bounds** instead of exact equality.

### Why American Parity Breaks

**European parity**: C - P = S - Ke^(-rT) (exact)

**American parity breaks because**:
- **Early exercise destroys hedge**: Can't maintain hedge if one option exercised early
- **Different optimal strategies**: C_Am and P_Am have different exercise policies
- **Timing mismatch**: Exercise times don't align

### Inequality Bounds

**Two-sided bound** (no dividends): $S - K \le C_{Am} - P_{Am} \le S - Ke^{-rT}$

**Can be tight** (near expiry, deep ITM/OTM)
**Can be loose** (ATM, long maturity)

**Arbitrage if violated**:
- **If $C_{Am} - P_{Am} \lt S - K$**: Buy call, sell put, short stock, lend K → profit
- **If $C_{Am} - P_{Am} \gt S - Ke^{-rT}$**: Reverse trade

### Worked Example

**Given**: S = 100, K = 100, r = 5%, T = 1, σ = 30% (no dividends)

**Prices** (consistent with $C_{Am} = C_E$ for non-dividend-paying calls and a small early-exercise premium for the put):
- $C_{Am} = C_E \approx 14.23$
- $P_E \approx 9.36$ (Black–Scholes)
- $P_{Am} \approx 9.71$ (a small early-exercise premium ≈ 0.35 from a fine binomial tree)

**Check bounds**:
- $S - K = 0 \le C_{Am} - P_{Am} = 14.23 - 9.71 = 4.52$ ✓
- $4.52 \le S - Ke^{-rT} = 100 - 95.12 = 4.88$ ✓

**Sanity check**: $C_{Am} - P_{Am}$ sits below the European parity gap $C_E - P_E = 4.88$, consistent with the put's early-exercise premium reducing the put-call difference for Americans.

**Market implications**: Can bound American prices from European
 
**Visual/Diagram**: Show European parity line C−P = S − Ke^{−rT} with an American "band" between S − K and S − Ke^{−rT}.

### With Dividends

**Add -PV(dividends)** to right side

**Example**: Quarterly dividend USD 0.50
- **PV(divs)**: 0.50 × (e^(-0.05×0.25) + e^(-0.05×0.5) + e^(-0.05×0.75) + e^(-0.05×1.0)) = USD 1.95
- **Adjusted upper bound**: S - Ke^(-rT) - PV(divs) = 100 - 95.12 - 1.95 = USD 2.93

---

> **💡 Interview Spotlight — Why does put-call parity break for American options?**
>
> **🎯 60-Second Answer**: **Put-call parity breaks** for American options because **early exercise destroys the hedge**. European parity C - P = S - Ke^(-rT) is exact (no-arbitrage). But American options can be exercised early, breaking the static hedge. We get **inequality bounds** instead: S - K ≤ C_Am - P_Am ≤ S - Ke^(-rT). Lower bound: can't violate intrinsic value parity. Upper bound: American can't exceed "pay strike later" benefit. The bounds are tight near expiry or when deep ITM/OTM, but loose for ATM options with long maturity.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. European parity proof: Portfolio (long call, short put, lend Ke^(-rT)) replicates stock at T → C - P + Ke^(-rT) = S
> 2. For Americans: If put exercised early at τ, you get K at time τ, not T → breaks the replication
> 3. Lower bound: C_Am - P_Am ≥ S - K (intrinsic value argument: can always exercise both simultaneously)
> 4. Upper bound: C_Am - P_Am ≤ S - Ke^(-rT) (American call worth at most European + early exercise benefit)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Can we arbitrage if the bounds are violated?  
>   **A**: Yes! If C_Am - P_Am < S - K, buy call, sell put, short stock, lend K → guaranteed profit. If > S - Ke^(-rT), reverse
> - **Q**: When are the bounds tight?  
>   **A**: Near expiry (T small → Ke^(-rT) ≈ K), deep ITM (early exercise likely), or deep OTM (both worthless). Loosest for ATM with long maturity
> - **Q**: How do dividends affect the bounds?  
>   **A**: Subtract PV(dividends) from RHS: S - K - PV(divs) ≤ C - P ≤ S - Ke^(-rT) - PV(divs). Dividends favor put early exercise, tighten bounds
>
> **✓ Sanity Checks** (Do This at the Board):
> - ATM options, S=K=USD 100, r=5%, T=1yr: Ke^(-rT)=USD 95.12, so bounds are [0, 4.88]; difference is USD 4.88 (wide!)
> - Near expiry T=1 week, r=5%: Ke^(-rT)=USD 99.90, so bounds are [0, 0.10]; difference is USD 0.10 (tight!)
> - Deep ITM put, S=USD 50, K=USD 100, r=5%, T=1yr: lower bound $S-K = -50$, upper bound $S-Ke^{-rT} \approx -45.12$. With $C_{Am}\approx 0.10$ and $P_{Am}\approx 50.05$, $C_{Am}-P_{Am} \approx -49.95$ — sits inside $[-50, -45.12]$.
> - Test: If $C_{Am}=14$, $P_{Am}=8$, $S=K=100$, $Ke^{-rT}=95.12$: check $0 \le 14-8 = 6$ — lower bound holds; check $6 \le 4.88$ — upper bound **violated**. Arbitrage: sell call, buy put, buy stock, borrow $Ke^{-rT}$ for net cash $6 - 4.88 = 1.12 \gt 0$.
> - With quarterly div USD 0.50, PV(divs)=USD 1.95: Upper bound becomes 100-95.12-1.95=USD 2.93 (much tighter due to dividends)
> - European vs American (ATM, $r=5\\%$, $T=1$): for European, $C_E - P_E = 4.88$ exactly; for American, the band is $0 \le C_{Am} - P_{Am} \le 4.88$, with the upper edge approached only when early put exercise is most attractive.
>
> **⚠️ Production Gotcha**: Desks use these bounds for **arbitrage monitoring** and for **hard QA** on pricing models. If your American option pricer violates the bounds, treat it as a bug—not an “arbitrage”.
> - Make it a unit test: plot $C-P$ against the band $[S-K, S-Ke^{-rT}]$ (and subtract PV(divs) when relevant).
> - Corporate actions (dividends, splits) update the bounds; your inputs must update daily.

---

## Section 13.9: Bermudan Options and LSM Method

> **💡 Key Intuition**: Bermudan options are **discrete-time Americans** with exercise allowed at specific dates. The LSM method uses **regression** to estimate continuation values in Monte Carlo.

### Definition: Discrete Exercise Dates

**Bermudan option**: Exercise allowed at times {t₁, t₂, ..., t_M} only

**Continuum**: European (M=1) ← Bermudan (M finite) ← American (M→∞)

**Common in practice**: Quarterly exercise, monthly exercise

### Pricing via Backward Induction

**At each exercise date t_i**: V(t_i) = max(intrinsic, continuation)

**Between dates**: Solve as European (no exercise allowed)

**Connection to trees**: Binomial is discrete-time Bermudan!

### Longstaff-Schwartz (LSM) Method: Monte Carlo Meets Regression

**The fundamental problem**: Monte Carlo simulates **forward** in time, but American options require **backward** induction (to check early exercise).

**The brilliant insight**: Use **regression** to estimate continuation values from simulated paths!

**Why LSM is revolutionary**:
- Makes Monte Carlo work for American options
- Handles path-dependent payoffs easily
- Extends to Bermudans, complex exotics
- Relatively simple to implement

### LSM: The Intuitive Explanation

**The question at each exercise date**: "Should I exercise now or wait?"

**What we need to know**: Continuation value (expected value if we wait)

**The problem**: In Monte Carlo, we don't know continuation value—we're simulating forward!

**The solution**: 
1. Simulate many paths **all the way to maturity**
2. Work **backwards** through exercise dates
3. At each exercise date, look at all paths
4. **Regress** future payoffs on current stock price
5. The regression gives us an **estimate** of continuation value
6. **Decide**: Exercise if intrinsic > estimated continuation

**The key insight**: Paths that have high stock price at t_i tend to have lower payoffs later. By regressing payoff on stock price, we **learn this relationship** and can estimate continuation value.

### Why Regression Works: The Crystal Ball

Imagine you're at time t₁, deciding whether to exercise:

**What you observe on your simulated paths**:
- Path 1: S = USD 110 at t₁ → Eventually paid USD 0 (expired OTM)
- Path 2: S = USD 90 at t₁ → Eventually paid USD 15
- Path 3: S = USD 85 at t₁ → Eventually paid USD 18
- Path 4: S = USD 100 at t₁ → Eventually paid USD 5
- Path 5: S = USD 80 at t₁ → Eventually paid USD 22
- ... (thousands more paths)

**The pattern**: Lower S at t₁ → Higher payoff later

**The regression**: Fit a curve through these (S, payoff) points
- Could be linear: Payoff ≈ a + b·S
- Could be polynomial: Payoff ≈ a + b·S + c·S²
- Could be Laguerre: Payoff ≈ Σ aᵢ·Lᵢ(S)

**The prediction**: For a path with S = USD 95 at t₁:
- Plug into regression: Continuation ≈ $a + b \cdot 95 + c \cdot 95^2$
- Get estimated continuation value
- Compare to intrinsic value (USD 100 − USD 95 = USD 5)
- **Exercise if intrinsic > continuation**

**Visual/Diagram**: scatter plot with regression curve (vertical axis is discounted future payoff in USD; horizontal axis is the stock price at time $t_1$ in USD)
```
Future
Payoff
     │
  40 │  ×
     │     ×
  30 │        ×
     │           ×   ← Regression curve fits these points
  20 │              ×
     │                 ×
  10 │                    ×
     │                       ×
   0 │_________________________×_×_×____________ Stock Price S
      60    70    80    90   100  110  120      at time t₁
     
Decision: If current payoff > curve value → Exercise
```

<a id="the-complete-lsm-algorithm-am-016"></a>
### The Complete LSM Algorithm 

**Step 0: Setup**
- Choose N paths (e.g., 50,000 for production)
- Choose M exercise dates (e.g., monthly for Bermudan)
- Choose basis functions (e.g., 3-4 Laguerre polynomials)

**Step 1: Simulate Forward**
- Generate N paths of S_t from t=0 to T
- Use standard GBM simulation (Euler or exact)

**Step 2: Initialize at Maturity** (t = T)
- Cashflow_path[i] = payoff(S_T[i]) for each path i

**Step 3: Backward Induction** (from t = M-1 down to t = 1)

For each exercise date t_i:
  
  a) **Identify ITM paths**: Only paths where intrinsic > 0
     - For puts: paths where S < K
     - For calls: paths where S > K
     
  b) **Compute continuation values**: For ITM paths only
     - Y = discounted cashflows from future: e^{-r(t_{i+1}-t_i)} × Cashflow[i]
     - X = current stock price: S[t_i, path]
     - **Regression**: Fit Y ~ f(X) using basis functions
     - Continuation[path] = predicted value from regression
     
  c) **Exercise decision**: For each ITM path
     - Intrinsic = payoff(S[t_i, path])
     - If Intrinsic > Continuation:
       - Exercise! Set Cashflow[path] = Intrinsic
     - Else:
       - Don't exercise, keep Cashflow[path] unchanged
       
  d) **Continue backwards** to previous exercise date

**Step 4: Time 0 Value**
- Option value = Average[e^{-r·t_exercise} × Cashflow[i]] over all paths

### LSM Pitfalls and Solutions

**Pitfall 1: Using the same paths for regression and valuation**

**Problem**: Creates **look-ahead bias**
- You fit regression on paths A, B, C, ...
- Then use the same regression to value paths A, B, C, ...
- The regression "knows" the outcomes, creating upward bias

**Solution**: Use **cross-validation** or **separate path sets**
- Simulate 2N paths
- Use first N paths for regression (training set)
- Use second N paths for valuation (test set)
- Or: Use k-fold cross-validation

**Practical note**: In practice, with large N (50,000+), the bias is small and often ignored.

**Pitfall 2: Overfitting with too many basis functions**

**Problem**: 10-degree polynomial with 100 paths
- Regression fits noise perfectly
- Terrible out-of-sample predictions
- Exercise decisions are wrong

**Solution**: Use 2-4 basis functions typically
- Start with 3 Laguerre polynomials
- Add more only if cross-validation error improves
- Monitor regression R² (should be 0.5-0.9, not 0.99)

**Pitfall 3: Wrong basis functions**

**Problem**: Simple monomials (1, S, S²) for deep OTM options
- Extrapolation errors outside data range
- Continuation value can go negative!

**Solution**: Use Laguerre polynomials (better tail behavior)
- L₀(x) = 1
- L₁(x) = 1 - x
- L₂(x) = 1 - 2x + x²/2
- L₃(x) = 1 - 3x + 3x²/2 - x³/6
- These are orthogonal and handle wide ranges better

**Pitfall 4: Too few paths**

**Problem**: 1,000 paths for 10 exercise dates
- Only ~100 ITM paths per date
- Noisy regression
- High standard error

**Solution**: Use at least 10,000 paths
- 50,000+ for production use
- 100,000+ for complex payoffs or many exercise dates
- **Rule of thumb**: Need at least 1,000 ITM paths per exercise date

**Pitfall 5: Negative continuation values**

**Problem**: Regression predicts negative continuation value
- Makes no sense (option value ≥ 0)
- Causes wrong exercise decisions

**Solution**: Enforce non-negativity
- Simple: max(regression, 0)
- Better: Constrained regression (force coefficients to give non-negative predictions)
- Best: Use exponential basis functions that are always positive

**Pitfall 6: Not enforcing V ≥ payoff**

**Problem**: Regression might predict continuation < intrinsic
- This violates the American option constraint
- Should exercise immediately

**Solution**: Always check max(intrinsic, continuation)
- This is built into the LSM algorithm naturally
- But watch for cases where regression is systematically too low

### Worked Example: 3-Date Bermudan Put

**Given**: K = USD 100, 5 paths, 3 exercise dates $t_1, t_2, t_3$ (with $t_3 = T$). For brevity, take $r = 0$ so we can ignore discounting between exercise dates and focus on the algorithm. The regression formulas below are illustrative — they replace what an actual ordinary-least-squares fit on the simulated paths would produce.

**Step 1**: Simulated stock paths (columns are $t_0, t_1, t_2, t_3$):
```
            t=0    t=1    t=2    t=3
Path 1:    100 →  110 →  105 →   95
Path 2:    100 →   90 →   85 →   80
Path 3:    100 →   95 →  100 →  105
Path 4:    100 →  105 →  110 →  115
Path 5:    100 →   85 →   90 →   85
```

Initialise the cashflow array with the terminal put payoffs at $t_3$:

| Path | $S_{t_3}$ | Payoff $\max(K-S_{t_3}, 0)$ | Cashflow ($t = t_3$) |
|------|-----------|------------------------------|------------------------|
| 1    | 95        | 5                            | 5                      |
| 2    | 80        | 20                           | 20                     |
| 3    | 105       | 0                            | 0                      |
| 4    | 115       | 0                            | 0                      |
| 5    | 85        | 15                           | 15                     |

After Step 1: cashflows = [5, 20, 0, 0, 15], all timed at $t_3$.

**Step 2**: Backward induction at $t_2$.
- Intrinsic values $\max(K - S_{t_2}, 0)$: [0, 15, 0, 0, 10] (paths 1, 3, 4 are out of the money).
- ITM paths to regress on: **2 and 5**.
- Regression (illustrative): Continuation $= 0.8 \cdot S_{t_2} - 60$.
- Path 2: $S_{t_2} = 85 \Rightarrow$ Continuation $= 8$; Intrinsic $= 15$. **Exercise** at $t_2$ → cashflow[2] becomes $15$ at time $t_2$.
- Path 5: $S_{t_2} = 90 \Rightarrow$ Continuation $= 12$; Intrinsic $= 10$. **Continue** → cashflow[5] stays $15$ at time $t_3$.

After Step 2: cashflow times/amounts = $P_1$: 5 at $t_3$; $P_2$: 15 at $t_2$; $P_3$: 0; $P_4$: 0; $P_5$: 15 at $t_3$.

**Step 3**: Backward induction at $t_1$.
- Intrinsic values $\max(K - S_{t_1}, 0)$: [0, 10, 5, 0, 15] (paths 2, 3, 5 are ITM).
- ITM paths to regress on: **2, 3, and 5**.
- Regression (illustrative): Continuation $= 0.6 \cdot S_{t_1} - 40$.
- Path 2: $S_{t_1} = 90 \Rightarrow$ Continuation $= 14$; Intrinsic $= 10$. **Continue** → cashflow[2] stays $15$ at $t_2$.
- Path 3: $S_{t_1} = 95 \Rightarrow$ Continuation $= 17$; Intrinsic $= 5$. **Continue** → cashflow[3] stays $0$.
- Path 5: $S_{t_1} = 85 \Rightarrow$ Continuation $= 11$; Intrinsic $= 15$. **Exercise** at $t_1$ → cashflow[5] becomes $15$ at $t_1$.

After Step 3: $P_1$: 5 at $t_3$; $P_2$: 15 at $t_2$; $P_3$: 0; $P_4$: 0; $P_5$: 15 at $t_1$.

**Step 4**: Discount each cashflow back to $t_0$ and average. With $r = 0$ the discount factor is $1$ at every date, so

$$
V_0 = \tfrac{1}{5}(5 + 15 + 0 + 0 + 15) = \tfrac{35}{5} = 7.0.
$$

So the LSM estimate of this 5-path Bermudan put is **USD 7.0**. With $r \gt 0$ the same algorithm applies; just multiply each path's cashflow by $e^{-r t_\text{exercise}}$ before averaging. This estimate has high variance because we used only 5 paths — production runs need 10k–50k paths.

### Basis Functions

**Polynomials**: 1, S, S², S³
**Laguerre polynomials**: L₀(S), L₁(S), L₂(S)
**Powers**: S^α for various α

**Choice depends on**:
- **Option type**: Different basis for calls vs puts
- **Moneyness**: ATM vs OTM options
- **Maturity**: Short vs long dated

### Applications

**Swaptions**: Standard quarterly exercise schedule
**Callable bonds**: Call dates specified in prospectus
**Employee stock options**: Vesting creates exercise windows
**Structured products**: Many have early termination features

**Connection to Chapter 17**: Full LSM implementation, variance reduction

---

> **💡 Interview Spotlight — Explain the Longstaff-Schwartz (LSM) algorithm for American options**
>
> **🎯 60-Second Answer**: **LSM** (Longstaff-Schwartz) solves the American option problem by combining **Monte Carlo simulation** (forward paths) with **regression** (backward induction). The key insight: at each exercise date, regress the **discounted future cashflows** onto **current stock price** using basis functions (Laguerre polynomials). This estimates the continuation value. Then compare: if intrinsic > continuation, exercise. LSM works backwards from maturity, updating cashflows. Only regress on **in-the-money paths** to avoid noise. For production, use 50k+ paths and 3-4 Laguerre basis functions.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Simulate N paths of S_t from 0 to T; initialize cashflow[i] = payoff(S_T[i]) at maturity
> 2. Loop backwards through exercise dates t_M-1, ..., t_1: For each date t_i, identify ITM paths
> 3. For ITM paths: Y = e^(-r·dt)·cashflow (future discounted payoff), X = S[t_i] (current stock price)
> 4. Regression: fit Y ~ β₀L₀(X) + β₁L₁(X) + β₂L₂(X); if intrinsic(X) > continuation(X), exercise → cashflow = intrinsic
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why only regress on ITM paths?  
>   **A**: OTM paths have intrinsic = 0, so exercise decision is trivial (don't exercise). Including them adds noise and biases regression toward zero
> - **Q**: What are Laguerre polynomials and why use them?  
>   **A**: Orthogonal basis: L₀=1, L₁=1-x, L₂=1-2x+x²/2. Better than monomials (1,x,x²) because they handle extreme values without extrapolation errors or negative continuation values
> - **Q**: What's the biggest pitfall in LSM?  
>   **A**: Look-ahead bias if you use same paths for regression AND valuation. Solution: use cross-validation or split paths (half for regression, half for pricing)
>
> **✓ Sanity Checks** (Do This at the Board):
> - Bermudan put, K = USD 100, 3 exercise dates, 10k paths: at t₁ with S = USD 95, intrinsic = USD 5, continuation = USD 6.50 → don't exercise.
> - At t₂ with S = USD 85, intrinsic = USD 15, continuation = USD 14.20 → exercise; update cashflow[path] = USD 15.
> - Basis function count: 2-3 for simple options, 4-5 for complex payoffs; more than 5 risks overfitting
> - Standard error ∝ 1/√N: 10k paths → SE ≈ USD 0.15; 50k paths → SE ≈ USD 0.07; 100k paths → SE ≈ USD 0.05
> - Regression R²: Should be 0.7-0.9 for good fit; if R² < 0.5, need better basis functions or more ITM paths
> - Convergence: Compare N=10k, 50k, 100k; value should stabilize within 2-3 standard errors
>
> **⚠️ Production Gotcha**: LSM is a **low-biased** estimator of the true American value (the simulated exercise policy is suboptimal — sub-optimal policies can only lose money, so the resulting cashflow average is ≤ the optimal-policy expectation). To bracket the answer use the **dual method** (Andersen–Broadie / Rogers): simulate forward with LSM's policy and add a martingale built from the regressed continuation, yielding a **high-biased** estimate. The true value lies between the two. For an American put whose true value is ≈ USD 10.25, LSM might return USD 10.15 (low) and the dual method USD 10.35 (high); reporting "USD 10.25 ± USD 0.10" gives an honest confidence band. Without the dual upper bound, clients can reject LSM prices as systematically too low. **Variance reduction is critical** — antithetic variates and a European-option control variate cut path counts by ~4×. A desk pricing 1,000 Bermudans daily saved roughly USD 50k/month in compute by adding a control variate.

---

## Section 13.10: Practical Considerations and Applications

> **💡 Key Intuition**: American options require **practical judgment** about which method to use, how to handle transaction costs, and how to manage the unique risks they present.

### Decision Framework: Which Method to Use?

**Closed-form**: American call (no divs) = European
**Binomial tree**: Fast pricing (n=100-500 steps), Greeks, real-time
**Trinomial**: Better stability, use if binomial unstable
**FDM with LCP**: High accuracy (Ch 17), batch pricing
**LSM Monte Carlo**: Path-dependent Americans, Bermudan (Ch 17)

**Decision tree flowchart**:
**Method selection (speed vs accuracy)**:
- **Real-time quotes**: Binomial (n=100–500), Richardson smoothing if needed.
- **Batch pricing/curves**: FDM with LCP; stable Greeks and boundaries.
- **Path-dependent/Bermudan**: LSM with variance reduction (Ch 17).
```
American Option?
├── No → Black-Scholes
└── Yes → Early exercise likely?
    ├── No (calls, no divs) → Black-Scholes
    └── Yes → Speed needed?
        ├── Instant → Binomial (n=100-500)
        ├── Fast → FDM with LCP
        └── Accurate → Monte Carlo LSM
```

### Transaction Costs and Optimal Exercise

**Bid-ask spreads**: Make early exercise less attractive
**Tax implications**: May prefer to hold for long-term gains
**Opportunity cost**: Can sell the option in the market instead of exercising

**Sell vs exercise example** (intrinsic value alone is rarely the right comparison):
- **Exercise**: Get USD 5.00 (intrinsic) — but pay assignment fee, lose any time value
- **Sell**: Get USD 5.50 (bid) — net of brokerage and bid-ask costs
- **Decision**: Sell whenever (bid − costs) exceeds (intrinsic − exercise/assignment fee)

**Trader checklist (ex-div week)**:
- For deep ITM calls, compare dividend to remaining time value the day before ex-date.
- Account for borrow availability and assignment risk when short calls.
- Prefer selling to exercising if bid exceeds intrinsic by more than costs.

**Trader checklist (deep ITM puts, high rates)**:
- Compare immediate exercise vs selling; consider the financing benefit on $K$.
- If assignment risk is acceptable, exercise when continuation value falls below intrinsic by more than costs.

### Pin Risk Management Near Expiry

**The problem**: Stock near strike, don't know if will be exercised/assigned

**Gamma risk**: Huge exposure over weekend

**Solutions**:
- **Close position** before expiry
- **Use spreads** to cap exposure
- **Exercise slightly ITM** to lock in hedge

**Real example**: high-volume single-stock options expiries — market makers exposed to American assignment when the closing print straddles a strike. After the close, the option is either in or out of the money, but the trader does not know whether the long holder will exercise or let it expire, so the post-close hedge can be off by 100 shares per contract.

### Convertible Bonds (Brief Application)

**Embedded American call**: Bondholder can convert to equity anytime

**Early conversion optimal**: If dividend > coupon, or if called by issuer

**Valuation**: Tree or PDE with call provision and put provision

**Conversion ratio**: Fixed number of shares per bond

**Example**: Convert USD 1000 bond at ratio 20 when S > USD 50

### Employee Stock Options (ESOs)

**American features**: Can exercise after vesting

**Suboptimality**: Employees often exercise early (risk aversion, liquidity)

**Valuation for company**: Use expected exercise multiplier (1.5-3x)

**FASB accounting**: Must expense using fair value model

### When Early Exercise Matters Most

**Deep ITM options**: Intrinsic value dominates time value
**High interest rates**: Opportunity cost of waiting
**Large dividends expected**: Capture dividend vs lose time value
**Near expiry**: Time value small
**Corporate actions**: M&A, spinoffs

---

## Summary: The American Option Universe

American options represent one of the most fascinating areas in quantitative finance, where elegant mathematics meets practical trading challenges. We've seen how:

### The Mathematical Beauty

**Perpetual puts** have exact closed-form solutions:
- **The only closed-form** American option formula
- **Reveals smooth pasting** conditions
- **Benchmark for finite maturity** options
- **Economic intuition** about exercise boundaries

**Free-boundary problems** require sophisticated PDE techniques:
- **Moving boundaries** S*(t) that change over time
- **Value matching** and **smooth pasting** conditions
- **Variational inequalities** and **linear complementarity problems**
- **Connection to optimal stopping theory**

**Snell envelopes** connect to optimal stopping theory:
- **Smallest supermartingale** dominating the discounted payoff (in the discounted process $\tilde V_t = e^{-rt} V_t$)
- **Doob–Meyer decomposition** $\tilde V = M - A$ (martingale minus a non-decreasing predictable process)
- **Optimal stopping times** and **exercise strategies**
- **Unified framework** for discrete and continuous time

### The Practical Challenges

**No closed-form formulas** for finite maturity:
- **Must use numerical methods**: Trees, PDEs, Monte Carlo
- **Exercise boundary** must be determined as part of solution
- **Computational complexity** increases significantly

**Greeks behavior** at exercise boundaries:
- **Delta is continuous** by smooth pasting; only its slope (gamma) jumps
- **Gamma explodes** as $S$ approaches $S^\star(t)$ from above and is identically zero in the exercise region
- **Theta can change sign** abruptly
- **Hedging becomes much more complex** because of large gamma in a thin band around $S^\star(t)$

**Transaction costs** affect exercise decisions:
- **Bid-ask spreads** make early exercise less attractive
- **Tax implications** may prefer holding for long-term gains
- **Opportunity cost** of selling vs exercising

### The Real-World Applications

**Most equity options** are American style:
- **Individual stocks**: AAPL, MSFT, GOOGL options
- **ETFs**: SPY, QQQ, IWM options
- **Trading implications**: More complex pricing and hedging

**Employee stock options** have American features:
- **Vesting constraints** create exercise windows
- **Suboptimal exercise** due to risk aversion and liquidity needs
- **FASB accounting** requires fair value modeling

**Convertible bonds** have embedded American calls:
- **Bondholders can convert** to equity anytime
- **Issuers can call** bonds early
- **Complex exercise strategies** with multiple boundaries

**Structured products** often have early termination:
- **Callable bonds** with embedded American calls
- **Puttable bonds** with embedded American puts
- **Complex derivatives** with multiple exercise features

### The Key Insights

**American calls** = European calls (no dividends):
- **Famous theorem**: Early exercise never optimal
- **Economic logic**: Free financing on strike price
- **Exception**: With dividends, early exercise can be optimal

**American puts** often have early exercise premium:
- **Economic logic**: Opportunity cost of capital
- **Limited upside**: Stock can't go below zero
- **Time decay**: Works against you when deep ITM

**Dividends** change the early exercise decision:
- **Calls**: May exercise before ex-dividend date
- **Puts**: Dividends reduce early exercise incentive
- **Timing matters**: Capture dividend vs lose time value

**Boundary behavior** creates unique hedging challenges:
- **Continuous delta but discontinuous gamma** at the exercise boundary
- **Gamma explodes** as the boundary is approached, especially close to expiry
- **Risk management** requires more frequent rebalancing and tighter position limits than European-style books

### The Bottom Line

American options are more complex than European options, but understanding them is essential for real-world quantitative finance. The mathematical tools we've developed—optimal stopping theory, free-boundary problems, variational inequalities—are not just academic curiosities; they're the foundation of modern derivatives pricing.

**The journey from theory to practice**:
1. **Economic intuition** → When should you exercise early?
2. **Mathematical theory** → Optimal stopping and free boundaries
3. **Numerical methods** → Trees, PDEs, Monte Carlo
4. **Practical implementation** → Greeks, hedging, risk management
5. **Real-world applications** → Trading, structured products, employee options

**The key takeaway**: American options require a deep understanding of both mathematical theory and practical implementation. The early exercise feature, while seemingly simple, creates a world of complexity that has fascinated financial engineers for decades.

**Next steps**: In Chapter 17, we'll see how to implement these methods computationally; Chapter 27 covers the model-validation and governance side of American-option pricers in production.

---

**Cross-References**:
- **Prerequisites**: Ch 11 (Black-Scholes formula and PDE), Ch 6 (stopping times and optional stopping), Ch 12 (Greeks)
- **Used in**: Ch 17 (numerical methods - full FDM, LSM implementation, advanced trees), Ch 27 (model validation and governance for American pricers)
- **Related**: Ch 5 (filtrations and information), Ch 20 (jump-diffusion American extensions), Ch 21 (American options under stochastic volatility)

---

<a id="quick-reference-card-chapter-13-american-options-early-exercise"></a>

## 📋 Quick Reference Card — Chapter 13: American Options & Early Exercise

### 🎯 Five Must-Knows

1. **Early Exercise Boundary**: Optimal to exercise when $S_t \geq S^\star(t)$ (call) or $S_t \leq S^\star(t)$ (put)  
   Free boundary problem; $S^\star(t)$ determined by smooth pasting condition → See [§13.2](#section-13-2-exercise-boundary)

2. **American Put > European Put**: Always $P_{\text{Amer}} \geq P_{\text{Euro}}$; equality only if never optimal to exercise early  
   Early exercise premium compensates for optionality to exercise → See [§13.1](#section-13-1-american-vs-european)

3. **Perpetual American Put (no dividends)**: Let $\beta=-2r/\sigma^2 \lt 0$ and $S^\star=\frac{\beta}{\beta-1}K=\frac{2r}{2r+\sigma^2}K$.  
   Then $P(S)=K-S$ for $S\le S^\star$, and $P(S)=(K-S^\star)\left(\frac{S}{S^\star}\right)^\beta$ for $S \gt S^\star$ → See [§13.3](#section-13-3-perpetual-american-put-closed-form-solution)

4. **Binomial Tree Method**: Backward induction with $V_i = \max(\text{exercise}, e^{-r\Delta t}\mathbb{E}[V_{i+1}])$ at each node  
   Standard numerical method; converges to BS in continuous limit → See [§13.5](#section-13-5-binomial-and-trinomial-tree-methods)

5. **Smooth Pasting**: At exercise boundary, $\frac{\partial V}{\partial S} = \frac{\partial \text{Payoff}}{\partial S}$ (Delta continuous)  
   Prevents arbitrage; ensures optimal stopping → See [§13.2](#section-13-2-exercise-boundary)

---

### ⚠️ Three Common Pitfalls

1. **Assuming early exercise is always optimal near expiry**: Depends on moneyness and dividends  
   → **Fix**: Check if immediate exercise value > continuation value

2. **Forgetting smooth pasting**: Boundary must satisfy value matching AND smooth pasting  
   → **Fix**: Both $V(S^\star) = \text{Payoff}(S^\star)$ and $V'(S^\star) = \text{Payoff}'(S^\star)$ required

3. **Using Black-Scholes for American options**: BS formula is for Europeans only  
   → **Fix**: Use binomial trees, finite differences, or Longstaff-Schwartz for Americans

---

### 💡 Three Interview Questions

1. **When is it optimal to exercise an American call early (no dividends)?**  
   **Answer**: Never optimal! For call without dividends, continuation value always exceeds intrinsic value. You lose time value and optionality. With dividends, early exercise can be optimal just before ex-dividend date.

2. **Explain smooth pasting condition for American options.**  
   **Answer**: At optimal exercise boundary $S^\star$, both value and derivative must match: $V(S^\star) = (K-S^\star)$ and $V'(S^\star) = -1$ for put. This prevents arbitrage from jumping across boundary.

3. **How do you price American options numerically?**  
   **Answer**: Backward induction: start at expiry with payoff, work backward comparing continuation value (discounted expected future value) to exercise value, take maximum at each node/time step.

---

### ✓ Two Production Checks

1. **Early Exercise Premium**: Verify $P_{\text{Amer}} - P_{\text{Euro}} \geq 0$ always  
   If negative, pricing error or model inconsistency

2. **Boundary Monotonicity**: For American put, $S^\star(t)$ should increase as $t \to T$ (closer to expiry)  
   Violations indicate numerical error in boundary calculation

---

### 🔗 Related Chapters

- [Ch 11: Black-Scholes](ch11_black_scholes_model_via_replication.md) — European option pricing foundation
- [Ch 16: Feynman-Kac & Computational Pricing](ch16_feynman_kac_computational_pricing.md) — PDE methods for American options
- [Ch 17: Finite Differences & Monte Carlo](ch17_finite_difference_methods_advanced_monte_carlo.md) — Numerical methods for free boundary problems

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Hull — *Options, Futures, and Other Derivatives*: American option bounds and early exercise intuition (including dividends / ex-div effects).
- Crack — *Black-Scholes Option Pricing and Trading*: call early-exercise restrictions; perpetual American option formulas and boundary conditions.
- Papanicolaou — *Introduction to Stochastic Differential Equations for Finance*: statements connecting American exercise to dividends and parity/bounds.
- Avellaneda — *An Introduction to Option Pricing*: variational inequality / obstacle formulation for American options and free-boundary conditions.
- Glasserman — *Monte Carlo Methods in Financial Engineering*: regression-based methods (Longstaff–Schwartz, Tsitsiklis–Van Roy) and basis-function considerations.

## Exercises

### Part A: Conceptual Understanding (Exercises 13.1-13.10)

**Exercise 13.1 (Early Exercise Theorem)**: Prove that American calls on non-dividend-paying stocks should never be exercised early when r ≥ 0. 
- **(a)** State all assumptions precisely (no dividends, frictionless markets, no transaction costs, etc.)
- **(b)** Give the economic "free financing" argument explaining why waiting dominates
- **(c)** Prove mathematically that S − Ke^{−r(T−t)} > S − K for any t < T when r > 0
- **(d)** Calculate the numerical "cost of early exercise" for: S = USD 105, K = USD 100, r = 5%, T − t = 90 days

**Exercise 13.2 (Fundamental Inequalities)**: 
- **(a)** Prove that V_American(S,t) ≥ V_European(S,t) ≥ intrinsic(S) always holds
- **(b)** Construct an explicit arbitrage strategy if V_American < V_European
- **(c)** Show by example that the premium V_American − V_European can be zero (calls, no divs) or substantial (puts, high r)
- **(d)** For a put with S = USD 80, K = USD 100, T = 6 months, r = 6%, σ = 25%: estimate the early exercise premium and explain its drivers

**Exercise 13.3 (Boundary Conditions)**: At the optimal exercise boundary S*(t) for an American put:
- **(a)** State and interpret the **value matching** condition V(S*(t), t) = K − S*(t)
- **(b)** State and interpret the **smooth pasting** condition ∂V/∂S(S*(t), t) = −1
- **(c)** Explain economically why smooth pasting prevents arbitrage (what would happen if V'(S*) ≠ −1?)
- **(d)** Sketch V(S) showing the continuation region curve meeting the payoff line at S*

**Exercise 13.4 (Free-Boundary Problem)**:
- **(a)** Write the complete PDE system for a finite-maturity American put: PDE in continuation region S > S*(t), payoff in exercise region S ≤ S*(t), boundary conditions at S*(t), terminal condition at t=T
- **(b)** Explain the "circular dependency": why do we need V to find S* and S* to find V?
- **(c)** Describe qualitatively how S*(t) behaves as t → T (approaches K) and as T−t → ∞ (approaches perpetual boundary)

**Exercise 13.5 (Variational Inequality)**: 
- **(a)** Write the LCP (linear complementarity problem) formulation: max(ℒV, payoff − V) = 0
- **(b)** State the complementarity condition (ℒV) · (payoff − V) = 0 and explain when each factor is zero
- **(c)** Describe how PSOR (projected successive over-relaxation) enforces V ≥ payoff at each iteration
- **(d)** Why is the LCP formulation useful for numerical methods? (Hint: avoids tracking the boundary explicitly)

**Exercise 13.6 (Snell Envelope)**: 
- **(a)** Define the Snell envelope: V_t = ess sup_{τ≥t} 𝔼^ℚ[e^{−r(τ−t)} payoff_τ | ℱ_t]
- **(b)** Explain in plain English what "smallest supermartingale dominating the payoff" means
- **(c)** Prove that V_t ≥ payoff_t always (American can always exercise immediately)
- **(d)** State the optimal exercise rule in terms of the Snell envelope (exercise when V_t = payoff_t)

**Exercise 13.7 (Gamma Explosion Mechanism)**:
- **(a)** Explain qualitatively why Γ = ∂²V/∂S² becomes very large near the exercise boundary S*(t)
- **(b)** Describe the "kink" in V(S) at S*: smooth continuation curve above, linear payoff below
- **(c)** Show heuristically that if Δ changes from −0.6 to −1.0 over a range ΔS = USD 0.50, then Γ ≈ 0.4/0.50 = 0.8
- **(d)** Calculate the hedging cost if you're short 1,000 puts with Γ = −0.8 and S oscillates ±USD 0.25 around S* daily for one week

**Exercise 13.8 (American Put-Call Bounds)**:
- **(a)** Derive the inequality: S − K ≤ C_Am − P_Am ≤ S − Ke^{−rT}
- **(b)** Construct arbitrage strategies if either bound is violated
- **(c)** When are the bounds tight? (near expiry, deep ITM/OTM)
- **(d)** Add discrete dividends: modify the upper bound to include −PV(dividends)

**Exercise 13.9 (Dividend Effects)**:
- **(a)** Write the modified Black-Scholes PDE with continuous dividend yield q
- **(b)** Explain how q > 0 affects early exercise incentives for calls vs puts
- **(c)** For a call with S = USD 102, K = USD 100, div = USD 2.50 tomorrow, T = 30 days: should you exercise before ex-div? Compare intrinsic = USD 2 vs the call value after the dividend drop.
- **(d)** Describe how the exercise boundary S*(t) behaves around ex-dividend dates

**Exercise 13.10 (Method Comparison)**:
Create a comparison table for pricing a 6-month American put (K = USD 100, S = USD 100, r = 5%, σ = 30%):

| Method | Speed | Accuracy | Greeks Quality | Best Use Case | Main Pitfall |
|--------|-------|----------|----------------|---------------|--------------|
| CRR Binomial (n=100) | | | | | |
| CRR Binomial (n=1000) | | | | | |
| Trinomial | | | | | |
| FDM with LCP | | | | | |
| LSM Monte Carlo | | | | | |

Fill in each cell with specific assessments and explain when you'd choose each method in practice.

---

### Part B: Derivations and Analytical Work (Exercises 13.11-13.17)

**Exercise 13.11 (Perpetual Put ODE)**:
- **(a)** Starting from the Black-Scholes PDE, explain why ∂V/∂t = 0 for perpetual options
- **(b)** Derive the ODE: ½σ²S²V'' + rSV' − rV = 0 in the continuation region
- **(c)** Use the power-law ansatz V(S) = AS^β to derive the characteristic equation
- **(d)** Solve for the two roots β₁ = 1 and β₂ = −2r/σ², and explain why we must choose β₂

**Exercise 13.12 (Perpetual Boundary Formula)**:
- **(a)** Derive S* = (β/(β−1))K from the value matching and smooth pasting conditions
- **(b)** Show that ∂S*/∂K > 0, ∂S*/∂r > 0, ∂S*/∂σ < 0 (calculate the derivatives from S*/K = 2r/(2r+σ²))
- **(c)** For K=USD 100, compute S* for: (r=2%, σ=20%), (r=5%, σ=30%), (r=8%, σ=40%)
- **(d)** Interpret economically why S* **increases** with r (higher opportunity cost makes you pull the trigger sooner, at a higher S) and **decreases** with σ (more continuation value, so you wait longer)

**Exercise 13.13 (Finite Maturity Boundary Limits)**:
- **(a)** Prove that S*(T^−) = K for an American put as time approaches expiry
- **(b)** Show that as T−t → ∞, S*(t) → S*_perpetual
- **(c)** Argue that ∂S*/∂t ≥ 0 (boundary rises over time) using time-value decay logic
- **(d)** For a put with K=USD 100, r=5%, σ=30%, T=1 year: sketch S*(t) from t=0 to t=T showing these limits

**Exercise 13.14 (Call Early Exercise with Dividends)**:
- **(a)** For a call with discrete dividend D at time t_d < T, write the continuation value C(S−D, T−t_d) after the dividend
- **(b)** Derive the exercise condition: exercise if (S−K) > C(S−D, T−t_d) just before ex-div
- **(c)** Show this simplifies approximately to: exercise if D > (time value lost)
- **(d)** Work through a numerical example: S=USD 175, K=USD 170, D=USD 0.96, T=30 days, σ=28%, r=4.5%

**Exercise 13.15 (Gamma Jump at Boundary)**:
- **(a)** Write Taylor expansions for V(S) around S*: one from above (continuation region), one from below (exercise region)
- **(b)** Show that V'(S*) is continuous (smooth pasting) but V''(S*) has a jump
- **(c)** Estimate the jump in V'': [V''(S*+ε) − V''(S*−ε)] for small ε, relating it to the curvature difference
- **(d)** Explain why this jump causes gamma to be very large in a neighborhood of S*

**Exercise 13.16 (Positive Theta for Deep ITM Puts)**:
- **(a)** For a deep ITM American put, explain why the financing benefit on $K$ (the $+rKe^{-rT}\Phi(-d_2)$ term in put theta) can outweigh the volatility-decay term, leading to positive theta.
- **(b)** Theta is $\partial V/\partial t$ at fixed $S$. Show that for a deep ITM American put close to expiry, the financing term $+rK\Phi(-d_2)e^{-rT}$ can dominate the volatility decay $-S\phi(d_1)\sigma/(2\sqrt T)$, giving $\Theta \gt 0$.
- **(c)** Construct a numerical example where $\Theta \gt 0$: use S = USD 60, K = USD 100, T = 3 months, r = 6%, σ = 30%.
- **(d)** Contrast with European put theta. European put theta is *not* always negative — for deep ITM European puts at high $r$, the $+rKe^{-rT}\Phi(-d_2)$ term can dominate and give $\Theta_E \gt 0$. The American case adds the moving-boundary effect, which generally pushes $\Theta_A$ above $\Theta_E$ in the deep-ITM region.

**Exercise 13.17 (Richardson Extrapolation)**:
- **(a)** Explain why binomial tree values have error O(1/n): $V_n = V_\text{true} + C/n + O(1/n^2)$
- **(b)** Derive the Richardson formula appropriate for $C/n$ leading error: $V_\text{extrapolated} = 2V_{2n} - V_n$ (verify the $C/n$ term cancels)
- **(c)** For an American put, compute $V_{100}$, $V_{200}$, and $V_\text{extrapolated} = 2V_{200} - V_{100}$; compare each to $V_{1000}$ (reference)
- **(d)** Plot convergence: $|V_n − V_\text{true}|$ vs $n$ on a log-log scale; show $O(1/n) \to O(1/n^2)$ after extrapolation

---

### Part C: Computational Exercises (Exercises 13.18-13.24)

**Exercise 13.18 (3-Step Binomial by Hand)**:
Work through the complete 3-step CRR tree for an American put:
- **Given**: S₀=100, K=100, r=5%, σ=30%, T=1 year
- **(a)** Calculate u, d, p (CRR parameters)
- **(b)** Build the stock price tree (4 terminal nodes)
- **(c)** Initialize terminal payoffs
- **(d)** Backward induction: at each node, compute continuation value and intrinsic value, take max
- **(e)** Identify all early exercise nodes (where intrinsic > continuation)
- **(f)** Report V₀ and compare to European put value (calculate using Black-Scholes)

**Exercise 13.19 (Trinomial Matching)**:
Design a one-step trinomial tree to match GBM moments:
- **Given**: S₀=100, r=5%, σ=30%, Δt=0.25
- **(a)** Choose u = e^{σ√3Δt}, d = 1/u, m = 1
- **(b)** Solve for p_u, p_m, p_d to match: 𝔼[S₁] = S₀e^{rΔt} and Var[S₁] = S₀²e^{2rΔt}(e^{σ²Δt}−1)
- **(c)** Verify 0 ≤ p_u, p_m, p_d ≤ 1 and p_u + p_m + p_d = 1
- **(d)** Price a 3-month American put (K=100) using this single trinomial step and compare to CRR binomial

**Exercise 13.20 (Convergence Study)**:
Investigate CRR convergence for an American put (S=100, K=100, r=5%, σ=30%, T=0.5):
- **(a)** Compute V_n for n = 10, 25, 50, 100, 200, 500, 1000
- **(b)** Plot |V_n − V_1000| vs n on a log-log scale
- **(c)** Fit a line to estimate the convergence rate (slope ≈ −1 for O(1/n))
- **(d)** Apply Richardson extrapolation to the pair $(V_{100}, V_{200})$ and compare its error against $V_{1000}$ to the raw $V_{200}$ error

**Exercise 13.21 (LSM Regression Choice)**:
Design a 3-date Bermudan put LSM simulation:
- **Given**: K=100, T=1, exercise at t=0.33, 0.67, 1.0; use 10,000 paths
- **(a)** Try at least three basis-function choices: monomials $(1, S, S^2)$, Laguerre polynomials $(L_0, L_1, L_2)$, and weighted monomials $(1/S, 1, S)$
- **(b)** For each choice, simulate paths and run LSM; report option value
- **(c)** Plot continuation value vs S at t=0.33 for each basis; check for negative values or poor fits
- **(d)** Recommend the best basis based on stability, fit quality (R²), and absence of negative predictions

**Exercise 13.22 (LSM Diagnostics)**:
Implement LSM for a 6-month American put with monthly exercise dates:
- **(a)** Generate N=50,000 paths and run backward LSM with Laguerre basis (L₀, L₁, L₂, L₃)
- **(b)** At each exercise date, record: # of ITM paths, regression R², mean continuation value, # exercised
- **(c)** Plot these diagnostics over time; identify any issues (too few ITM paths, low R², etc.)
- **(d)** Re-run with N=10,000 and N=100,000; compare option values and standard errors

**Exercise 13.23 (PSOR Iteration Sketch)**:
Outline a projected SOR scheme for the LCP formulation:
- **(a)** Discretize the Black-Scholes operator on a grid: (S_i, t_j) for i=0..N_S, j=0..N_T
- **(b)** Write the SOR update: V_i^{j,new} = ω·(update from PDE) + (1−ω)·V_i^{j,old}
- **(c)** Add the projection: V_i^{j,new} = max(V_i^{j,new}, payoff_i^j)
- **(d)** Describe convergence criteria: check max|V^{new} − V^{old}| < tol and V ≥ payoff everywhere

**Exercise 13.24 (Greeks via Finite Differences)**:
Compute American put Greeks using binomial trees (S=100, K=100, T=0.25, r=5%, σ=30%, n=500):
- **(a)** Delta: Δ = [V(S+h) − V(S−h)]/(2h) with h=USD 1
- **(b)** Gamma: Γ = [V(S+h) − 2V(S) + V(S−h)]/h²
- **(c)** Theta: Θ = [V(t+Δt) − V(t)]/Δt (recompute tree with T−Δt)
- **(d)** Plot Δ, Γ, Θ for S ∈ [70, 130]; mark the exercise boundary S* and note discontinuities

---

### Part D: Applications and Risk Management (Exercises 13.25-13.28)

**Exercise 13.25 (Hedging Near the Boundary)**:
You're a market maker short 1,000 American puts (100,000 shares exposure):
- **Position**: K=USD 100, T=2 weeks, S=USD 98 (near boundary S*≈USD 97.50), r=4%, σ=30%
- **(a)** Estimate delta and gamma for the position (use binomial or quote approximate values)
- **(b)** Describe the hedging nightmare: if S oscillates between $97 and $99, how much stock do you trade daily?
- **(c)** Design a combined hedge: buy X ATM calls (K=USD 100) to offset gamma; choose X to neutralize Γ
- **(d)** Calculate the theta cost of the call hedge and compare to the reduced hedging transaction costs

**Exercise 13.26 (Pin Risk Playbook)**:
With S ≈ K = USD 100 and T = 5 days for an American put:
- **(a)** Define pin risk: uncertainty about exercise/assignment when S finishes near K at expiry
- **(b)** List position limits: max |Γ| per trader, max notional near expiry, forced closing rules
- **(c)** Describe quoting adjustments: widen bid-ask spread from $0.05 to $0.20; reduce max size
- **(d)** Create a daily checklist: monitor S vs S*, update delta hedge 2x/day, report Γ to risk manager, plan for weekend/holiday gaps

**Exercise 13.27 (Employee Stock Options)**:
ESOs have American features but employees exercise suboptimally:
- **(a)** Explain 3 behavioral reasons for early exercise: liquidity needs, risk aversion, lack of diversification
- **(b)** Define the "expected exercise multiple": the ratio (actual exercise time)/(optimal exercise time), typically 1.5–3.0
- **(c)** For an ESO with K=USD 50, S=USD 100, T=5 years, σ=40%, r=4%: compare the rational American option value to a "behavioral value" assuming the employee exercises at $T/2.5$ (2.5× early relative to the rational stopping rule), capturing only the option's value at that time
- **(d)** Discuss FASB requirements: companies must expense ESOs at grant date using a fair value model; describe how the multiplier affects reported expense

**Exercise 13.28 (Convertible Bond)**:
A 3-year convertible bond with face USD 1000, coupon 3%, convertible into 25 shares:
- **Given**: S=USD 38, K_effective=USD 40, r=4%, σ=30%, dividend yield q=2%
- **(a)** Explain when early conversion is optimal: compare coupon received vs dividends on 25 shares
- **(b)** If the issuer can call the bond at USD 1050 after 1 year, describe how this call provision creates a "soft barrier" that limits upside
- **(c)** Sketch the effective exercise boundary for the embedded call: shows S*(t) for bondholder conversion and the call barrier at USD 1050/25 = USD 42 per share
- **(d)** Discuss why convertibles trade with a "conversion premium": investors pay more than intrinsic because of the bond floor and optionality

---

### Part E: Coding Projects (Exercises 13.29-13.32)

**Exercise 13.29 (Coding: CRR Binomial Pricer)**:

Implement a complete American put pricer using Cox-Ross-Rubinstein binomial tree:

```python
def american_put_binomial(S, K, r, sigma, T, n, option_type='put'):
    """
    Price American option using CRR binomial tree.
    
    Parameters:
    -----------
    S : float - Current stock price
    K : float - Strike price
    r : float - Risk-free rate (annual)
    sigma : float - Volatility (annual)
    T : float - Time to maturity (years)
    n : int - Number of time steps
    option_type : str - 'put' or 'call'
    
    Returns:
    --------
    value : float - Option value
    early_exercise_nodes : list of tuples - [(time_idx, stock_price, intrinsic, continuation)]
    """
    # TODO: implement
    pass

def richardson_extrapolation(V_n, V_2n):
    """Apply Richardson extrapolation to improve convergence."""
    # TODO: implement
    pass
```

**Requirements**:
- **(a)** Implement full backward induction with early exercise check at each node
- **(b)** Track and return all early exercise nodes (where intrinsic > continuation)
- **(c)** Add Richardson extrapolation using n and 2n step prices
- **(d)** Validate on the 3-step example from Section 13.5 (target $V_0 \approx$ USD 10.68 with full precision; intermediate-rounded calculations land near USD 10.63)

**Test cases**:
```python
# Test 1: 3-step tree (Section 13.5 example)
V, nodes = american_put_binomial(100, 100, 0.05, 0.30, 1.0, 3)
assert abs(V - 10.68) < 0.10  # Full-precision target

# Test 2: American call = European (no dividends)
V_am_call, _ = american_put_binomial(100, 100, 0.05, 0.30, 1.0, 100, 'call')
V_eur_call = black_scholes_call(100, 100, 0.05, 0.30, 1.0)
assert abs(V_am_call - V_eur_call) < 0.10

# Test 3: Convergence with Richardson
V_100, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 100)
V_200, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 200)
V_rich = richardson_extrapolation(V_100, V_200)
V_1000, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 1000)
assert abs(V_rich - V_1000) < abs(V_200 - V_1000)  # Richardson is closer
```

---

**Exercise 13.30 (Coding: Perpetual Put Analyzer)**:

Implement the perpetual American put solution and visualization:

```python
def perpetual_american_put(K, r, sigma):
    """
    Compute perpetual American put value and boundary.
    
    Parameters:
    -----------
    K : float - Strike price
    r : float - Risk-free rate
    sigma : float - Volatility
    
    Returns:
    --------
    S_star : float - Optimal exercise boundary
    beta : float - Power exponent
    value_function : callable - V(S) for any S
    """
    # TODO: implement
    pass

def verify_smooth_pasting(V_func, S_star, h=0.01):
    """Verify smooth pasting condition numerically: V'(S*) ≈ -1."""
    # TODO: implement finite difference check
    pass

def plot_perpetual_put(K, r, sigma, S_range=(0, 150)):
    """
    Plot perpetual put value function with annotations.
    
    - Show V(S) for S in S_range
    - Mark exercise boundary S*
    - Show payoff line K-S
    - Annotate smooth pasting tangency
    """
    # TODO: implement
    pass
```

**Requirements**:
- **(a)** Calculate β = −2r/σ² and S* = (β/(β−1))K exactly
- **(b)** Implement V(S) = (K − S*)(S/S*)^β for S > S*, V(S) = K−S for S ≤ S*
- **(c)** Verify smooth pasting: |V'(S*) + 1| < 0.01 using finite differences
- **(d)** Create publication-quality plot showing all features

**Test cases**:
```python
# Test: Section 13.3 example (r=5%, σ=30%, K=$100)
S_star, beta, V = perpetual_american_put(100, 0.05, 0.30)
assert abs(S_star - 52.64) < 0.50  # Target ≈ $52.64
assert abs(beta - (-1.111)) < 0.01
assert abs(V(100) - 23.21) < 1.0

# Verify smooth pasting
smooth_pasting_error = verify_smooth_pasting(V, S_star)
assert smooth_pasting_error < 0.01

# Plot
plot_perpetual_put(100, 0.05, 0.30)
```

---

**Exercise 13.31 (Coding: Greeks and Boundary Visualization)**:

Implement American Greeks computation and visualize discontinuities:

```python
def american_greeks(S, K, r, sigma, T, n=500, h_delta=1.0, h_gamma=0.5):
    """
    Compute American option Greeks using finite differences on binomial tree.
    
    Parameters:
    -----------
    S : float - Current stock price
    K : float - Strike price
    r, sigma, T : float - Standard parameters
    n : int - Binomial steps
    h_delta : float - Bump size for delta
    h_gamma : float - Bump size for gamma
    
    Returns:
    --------
    greeks : dict - {'delta': float, 'gamma': float, 'theta': float}
    """
    # TODO: implement
    pass

def plot_greeks_comparison(K, r, sigma, T, S_range=(70, 130), n=500):
    """
    Plot American vs European Greeks side-by-side.
    
    For S in S_range, compute:
    - Delta (American vs European)
    - Gamma (American vs European)
    - Mark exercise boundary S*
    - Highlight regions of large differences
    """
    # TODO: implement
    pass

def find_exercise_boundary(K, r, sigma, T, n=500):
    """
    Extract exercise boundary S*(t) from binomial tree.
    
    Returns:
    --------
    times : array - Exercise times t_i
    boundaries : array - S*(t_i) at each time
    """
    # TODO: implement
    pass

def plot_boundary_evolution(K, r, sigma, T, n=500):
    """
    Plot S*(t) over time, showing:
    - S*(t) curve from t=0 to t=T
    - Perpetual boundary S*_perp (horizontal line)
    - Limit S*(T) = K
    """
    # TODO: implement
    pass
```

**Requirements**:
- **(a)** Implement finite-difference Greeks: Δ = [V(S+h) − V(S−h)]/(2h), Γ = [V(S+h) − 2V(S) + V(S−h)]/h², Θ = [V(T−dt) − V(T)]/dt
- **(b)** Compare to European Greeks (Black-Scholes formulas)
- **(c)** Extract boundary from tree: at each time step, find highest S where early exercise occurs
- **(d)** Create 2×2 subplot: (Delta comparison, Gamma comparison, S*(t) evolution, V(S) at final time)

**Test cases**:
```python
# Test: Near-expiry gamma explosion
greeks = american_greeks(99.5, 100, 0.05, 0.30, 0.02, n=500)  # 1 week to expiry
assert greeks['gamma'] > 0.2  # Should be very large near boundary

# Test: Boundary evolution
times, boundaries = find_exercise_boundary(100, 0.05, 0.30, 1.0, n=500)
assert boundaries[-1] > 99  # S*(T) ≈ K
assert boundaries[0] < 60   # S*(0) ≈ perpetual boundary

# Plots
plot_greeks_comparison(100, 0.05, 0.30, 0.25)  # 3 months
plot_boundary_evolution(100, 0.05, 0.30, 1.0)
```

---

**Exercise 13.32 (Coding: LSM for Bermudan Options)**:

Implement the Longstaff-Schwartz method for Bermudan options:

```python
def lsm_bermudan_put(S0, K, r, sigma, T, exercise_dates, n_paths=50000, basis='laguerre', seed=42):
    """
    Price Bermudan put using Longstaff-Schwartz Monte Carlo.
    
    Parameters:
    -----------
    S0 : float - Initial stock price
    K : float - Strike price
    r, sigma : float - Risk-free rate, volatility
    T : float - Maturity
    exercise_dates : array - Times when exercise is allowed (e.g., monthly)
    n_paths : int - Number of simulation paths
    basis : str - 'laguerre', 'polynomial', 'power'
    seed : int - Random seed
    
    Returns:
    --------
    value : float - Option value
    std_error : float - Standard error of estimate
    diagnostics : dict - {'exercise_times': array, 'R2_by_date': array, 'n_itm_by_date': array}
    """
    # TODO: implement
    pass

def lsm_diagnostics(S_paths, cashflows, exercise_dates, K):
    """
    Compute LSM diagnostics for each exercise date:
    - Number of ITM paths
    - Regression R²
    - Mean continuation value
    - Fraction of paths exercised
    """
    # TODO: implement
    pass

def compare_path_counts(S0, K, r, sigma, T, exercise_dates, path_counts=[1000, 10000, 50000, 100000]):
    """
    Study convergence vs number of paths.
    Plot value estimate and standard error vs n_paths.
    """
    # TODO: implement
    pass
```

**Requirements**:
- **(a)** Simulate n_paths using GBM: S_{t+dt} = S_t exp((r−σ²/2)dt + σ√dt·Z)
- **(b)** Backward induction: at each exercise date, regress discounted future cashflows on S using chosen basis
- **(c)** Implement 3 basis choices: Laguerre polynomials (L₀, L₁, L₂, L₃), monomials (1, S, S², S³), powers (1, S, 1/S, S²)
- **(d)** Track diagnostics: # ITM, R², exercise decisions at each date
- **(e)** Standard error: std(cashflows)/√n_paths

**Test cases**:
```python
# Test 1: Bermudan ≈ American for frequent exercise
exercise_dates = np.linspace(0.1, 1.0, 10)  # Monthly exercise
V_berm, se, diag = lsm_bermudan_put(100, 100, 0.05, 0.30, 1.0, exercise_dates, n_paths=50000)
V_am_tree, _ = american_put_binomial(100, 100, 0.05, 0.30, 1.0, n=500)
assert abs(V_berm - V_am_tree) < 0.50  # Should be close

# Test 2: Bermudan → European as exercise dates decrease
exercise_dates_sparse = [0.5, 1.0]  # Only 2 exercise dates
V_berm_sparse, _, _ = lsm_bermudan_put(100, 100, 0.05, 0.30, 1.0, exercise_dates_sparse)
V_eur = black_scholes_put(100, 100, 0.05, 0.30, 1.0)
V_am = american_put_binomial(100, 100, 0.05, 0.30, 1.0, n=500)[0]
assert V_eur < V_berm_sparse < V_am  # Should be between

# Test 3: Diagnostics check
assert all(diag['R2_by_date'] > 0.5)  # Decent fit
assert all(diag['R2_by_date'] < 0.99)  # Not overfitting

# Test 4: Convergence study
compare_path_counts(100, 100, 0.05, 0.30, 1.0, exercise_dates)
# Should show: value stabilizes, standard error ∝ 1/√n_paths
```

---

## Solutions

### Solution File Organization
- **[Part A: Exercises 13.1-13.10 →](../solutions/ch13_solutions_a.md)** (Conceptual Understanding)
- **[Part B: Exercises 13.11-13.17 →](../solutions/ch13_solutions_b.md)** (Derivations and Analytical Work)
- **[Part C: Exercises 13.18-13.24 →](../solutions/ch13_solutions_c.md)** (Computational Exercises)
- **[Part D: Exercises 13.25-13.28 →](../solutions/ch13_solutions_d.md)** (Applications and Risk Management)
- **[Part E: Exercises 13.29-13.32 →](../solutions/ch13_solutions_e.md)** (Coding Projects)

### Navigation
**Back to Chapter**: [Chapter 13: American Options & Early Exercise →](ch13_american_options_early_exercise.md)
**Chapter Outline**: [Complete Chapter Outline →](CHAPTER_OUTLINE.md)
