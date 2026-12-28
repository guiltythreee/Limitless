# Chapter 14 Solutions: Change of Measure and Girsanov's Theorem

## Solution File Organization
- **[Part A: Exercises 14.1-14.3 →](ch14_solutions_a.md)** (This file - Discrete Foundations)
- **[Part B: Exercises 14.4-14.6 →](ch14_solutions_b.md)** (Radon-Nikodym Derivatives & Density Processes)
- **[Part C: Exercises 14.7-14.10 →](ch14_solutions_c.md)** (Girsanov Theorem Derivation)
- **[Part D: Exercises 14.11-14.12 →](ch14_solutions_d.md)** (Novikov Condition and Validity)
- **[Part E: Exercises 14.13-14.15 →](ch14_solutions_e.md)** (Applications to Option Pricing)
- **[Part F: Exercises 14.16-14.17 →](ch14_solutions_f.md)** (Advanced Topics)
- **[Part G: Exercises 14.18-14.20 →](ch14_solutions_g.md)** (Computational Implementation)

## Navigation
**Back to Chapter**: [Chapter 14: Change of Measure and Girsanov's Theorem →](../chapters/ch14_change_of_measure_girsanov.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 14.1: Equivalent Measures on Finite Space ⭐](#exercise-14-1)
- [Exercise 14.2: Change-of-Measure Formula ⭐](#exercise-14-2)
- [Exercise 14.3: One-Period Binomial with Stock Prices ⭐](#exercise-14-3)

---



<a id="progressive-complexity-ladder"></a>
## 🎓 Progressive Complexity Ladder: How Exercises Build on Each Other

This chapter follows a carefully designed learning path from simple discrete cases to advanced continuous-time applications:

```
═══════════════════════════════════════════════════════════════════════════
LEVEL 1: BEGINNER (Foundation) - Finite Spaces
═══════════════════════════════════════════════════════════════════════════
14.1 → 14.2 → 14.3
[Equivalent measures] → [Change-of-measure formula] → [Binomial tree pricing]

Key concepts: What is a measure change? Why do we need it?
Time investment: 30-45 minutes per exercise
Prerequisites: Basic probability

═══════════════════════════════════════════════════════════════════════════
LEVEL 2: INTERMEDIATE (Continuous Time Foundations) - Density Processes
═══════════════════════════════════════════════════════════════════════════
14.4 → 14.5 → 14.6
[Multi-period tree] → [Normal shift] → [Martingale property]

Key concepts: Density process evolution, martingale property
Builds on: 14.1-14.3 (measure change basics)
Leads to: 14.7-14.10 (Girsanov theorem)
Time investment: 45-60 minutes per exercise

═══════════════════════════════════════════════════════════════════════════
LEVEL 3: ADVANCED (Girsanov Theorem) - Continuous Time
═══════════════════════════════════════════════════════════════════════════
14.7 → 14.8 → 14.9 → 14.10
[Derive -½θ²t] → [Verify BM under Q] → [Market price of risk] → [Stoch exponential]

Key concepts: Girsanov's theorem, drift transformation, market price of risk
Builds on: 14.4-14.6 (density processes)
Leads to: 14.13-14.15 (option pricing applications)
Time investment: 60-90 minutes per exercise
Critical: This is the heart of risk-neutral pricing!

═══════════════════════════════════════════════════════════════════════════
LEVEL 4: EXPERT (Validity & Conditions) - When It Works
═══════════════════════════════════════════════════════════════════════════
14.11 → 14.12
[Novikov verification] → [When Novikov fails]

Key concepts: Sufficient conditions, failure modes, diagnostics
Builds on: 14.7-14.10 (Girsanov theorem)
Parallel track: Can study alongside applications
Time investment: 45-60 minutes per exercise
Important for: Production implementations

═══════════════════════════════════════════════════════════════════════════
LEVEL 5: APPLICATION (Option Pricing) - Using the Theory
═══════════════════════════════════════════════════════════════════════════
14.13 → 14.14 → 14.15
[European call - 2 methods] → [Digital option] → [Asian call]

Key concepts: Risk-neutral pricing in practice, path-dependent derivatives
Builds on: 14.7-14.10 (Girsanov theorem)
Parallel track: Requires 14.9 (market price of risk)
Time investment: 60-75 minutes per exercise
Reward: See theory in action!

═══════════════════════════════════════════════════════════════════════════
LEVEL 6: EXPERT II (Extensions) - Advanced Techniques
═══════════════════════════════════════════════════════════════════════════
14.16 → 14.17
[Change of numeraire] → [Multi-dimensional Girsanov]

Key concepts: Alternative numeraires, correlation preservation
Builds on: All previous (complete understanding required)
Time investment: 90-120 minutes per exercise
Advanced: For those pursuing quant finance careers

═══════════════════════════════════════════════════════════════════════════
LEVEL 7: IMPLEMENTATION (Coding) - Theory to Practice
═══════════════════════════════════════════════════════════════════════════
14.18 → 14.19 → 14.20
[European MC] → [Asian MC] → [Basket MC]

Key concepts: Monte Carlo implementation, variance analysis, correlation
Builds on: 14.13-14.15 (applications) + 14.17 (multi-dimensional)
Time investment: 90-120 minutes per exercise
Deliverable: Working code you can use in practice

═══════════════════════════════════════════════════════════════════════════
```

**Recommended Learning Paths:**

| Your Goal | Suggested Path | Time Commitment |
|-----------|---------------|-----------------|
| **Understand basics of risk-neutral pricing** | 14.1 → 14.2 → 14.3 → 14.7 → 14.8 → 14.9 → 14.13 | 6-8 hours |
| **Implement option pricing** | All of above + 14.18 → 14.19 | 9-11 hours |
| **Master the theory (quant analyst)** | All exercises 14.1-14.17 | 15-20 hours |
| **Complete mastery (quant developer)** | All exercises 14.1-14.20 | 20-25 hours |
| **Quick refresher (practiced trader)** | 14.3 → 14.9 → 14.13 → 14.14 | 3-4 hours |

**Dependencies Diagram:**

```
         14.1 ──┐
                ├──► 14.2 ──► 14.3 ──┐
         (equiv)│    (formula) (binom)│
                                      ▼
                            14.4 ──► 14.5 ──► 14.6 ──┐
                          (2-period) (normal) (mart)  │
                                                       ▼
                              14.7 ──► 14.8 ──► 14.9 ──► 14.10
                           (-½θ²t)  (verify)  (MPR)   (stoch exp)
                                       │        │         │
                          ┌────────────┴────────┴─────────┘
                          │            │                 │
                          ▼            ▼                 ▼
                        14.11        14.13             14.16
                      (Novikov)    (euro call)     (numeraire)
                          │            │                 │
                          ▼            ▼                 ▼
                        14.12        14.14             14.17
                      (failures)   (digital)        (multi-dim)
                                      │                 │
                                      ▼                 ▼
                                    14.15         14.20
                                   (Asian)      (basket)
                                      │            
                          ┌───────────┴────────┐
                          ▼                    ▼
                        14.18               14.19
                     (euro MC)           (asian MC)
```

**Study Tips:**
- ✓ Complete each level before moving to the next
- ✓ Do the exercises in order within each level
- ✓ Don't skip exercises (each builds crucial intuition)
- ✓ If stuck, review prerequisites before proceeding
- ✓ Implement code exercises even if not planning to code (builds understanding)
- ✓ Return to earlier exercises after completing later ones (deepen understanding)

---

## Your Progress in Chapter 14

**[███░░░░] 15% Complete - Part A: Discrete Foundations**

✓ **Part A: Discrete Foundations (Exercises 14.1-14.3)** ← YOU ARE HERE  
○ Part B: Radon-Nikodym Derivatives (Exercises 14.4-14.6)  
○ Part C: Girsanov Theorem (Exercises 14.7-14.10)  
○ Part D: Novikov Condition (Exercises 14.11-14.12)  
○ Part E: Applications (Exercises 14.13-14.15)  
○ Part F: Advanced Topics (Exercises 14.16-14.17)  
○ Part G: Implementation (Exercises 14.18-14.20)

---

## Notation Guide for Chapter 14

**Core Measure Theory** (Parts A-B):

| Symbol | Meaning | First Appears |
|--------|---------|---------------|
| $\mathbb{P}$ | Physical (real-world) probability measure | Ex 14.1 |
| $\mathbb{Q}$ | Risk-neutral (equivalent martingale) measure | Ex 14.1 |
| $Z$ or $Z_t$ | Radon-Nikodym derivative $\frac{d\mathbb{Q}}{d\mathbb{P}}$ (density process) | Ex 14.1 |
| $Z_T$ | Terminal Radon-Nikodym derivative at maturity | Ex 14.1 |
| $\omega$ | Outcome in sample space $\Omega$ | Ex 14.1 |
| $\mathcal{F}_t$ | Filtration (information available at time $t$) | Ex 14.4 |
| $\mathbb{E}^{\mathbb{P}}[\cdot]$ | Expectation under physical measure | Ex 14.1 |
| $\mathbb{E}^{\mathbb{Q}}[\cdot]$ | Expectation under risk-neutral measure | Ex 14.1 |

**Brownian Motion & Stochastic Calculus** (Parts C-D):

| Symbol | Meaning | First Appears |
|--------|---------|---------------|
| $W_t^{\mathbb{P}}$ | Brownian motion under physical measure $\mathbb{P}$ | Ex 14.8 |
| $\tilde{W}_t$ or $W_t^{\mathbb{Q}}$ | Transformed Brownian motion under $\mathbb{Q}$ | Ex 14.8 |
| $\theta$ or $\theta_t$ | Market price of risk (drift adjustment) | Ex 14.9 |
| $[M]_t$ | Quadratic variation of process $M$ | Ex 14.7 |
| $\langle X, Y \rangle_t$ | Quadratic covariation of $X$ and $Y$ | Ex 14.17 |
| $\mathcal{E}(M)_t$ | Stochastic exponential of $M$ | Ex 14.10 |
| $d\tilde{W}_t$ | Brownian increment under $\mathbb{Q}$ | Ex 14.8 |

**Financial Parameters** (Throughout):

| Symbol | Meaning | First Appears |
|--------|---------|---------------|
| $S_t$ or $S(t)$ | Stock price at time $t$ | Ex 14.3 |
| $\mu$ | Real-world drift (expected return) of stock | Ex 14.3 |
| $r$ | Risk-free interest rate (continuously compounded) | Ex 14.3 |
| $\sigma$ | Volatility (diffusion coefficient) | Ex 14.3 |
| $p$, $q$ | Real-world and risk-neutral binomial probabilities | Ex 14.3 |
| $u$, $d$ | Up and down factors in binomial tree | Ex 14.3 |
| $K$ | Strike price | Ex 14.13 |
| $T$ | Time to maturity | Ex 14.3 |
| $V_t$ | Derivative value at time $t$ | Ex 14.13 |
| $C_0$ | Call option price at time 0 | Ex 14.13 |

**Multi-Dimensional Extensions** (Parts F-G):

| Symbol | Meaning | First Appears |
|--------|---------|---------------|
| $\boldsymbol{\theta}$ | Vector market price of risk | Ex 14.17 |
| $\mathbf{W}_t$ | Vector Brownian motion | Ex 14.17 |
| $\Sigma$ | Correlation matrix | Ex 14.17 |
| $\rho$ or $\rho_{ij}$ | Correlation coefficient | Ex 14.17 |
| $\mathbb{Q}^S$ or $\mathbb{Q}^N$ | Measure with alternative numeraire | Ex 14.16 |
| $N_t$ | Numeraire asset | Ex 14.16 |

**Conventions**:
- Time: $t \in [0,T]$ where $T$ is maturity
- $\mathbb{P}$-martingale: martingale under physical measure
- $\mathbb{Q}$-martingale: martingale under risk-neutral measure  
- $\mathcal{F}_t$-adapted: process measurable with respect to information at time $t$

---

## **PART A: Discrete Foundations (Exercises 14.1-14.3)**

### Learning Objectives
By the end of Part A, you will understand:
- What makes two probability measures "equivalent"
- How the Radon-Nikodym derivative transforms probabilities
- The fundamental change-of-measure formula
- How risk-neutral probabilities emerge from no-arbitrage
- The connection between abstract theory and concrete option pricing

<a id="exercise-14-1"></a>
### Exercise 14.1: Equivalent Measures on Finite Space ⭐

📚 **Prerequisites**: Basic probability theory (sample spaces, probability measures)

**This exercise builds toward**: [Exercise 14.2: Change-of-measure formula](#exercise-14-2) | [Exercise 14.4: Density process evolution](ch14_solutions_b.md#exercise-14-4)

**Solution:**

> 💡 **The Big Picture**: Think of $\mathbb{P}$ and $\mathbb{Q}$ as two different ways of assigning probabilities to the same set of outcomes. They're "equivalent" if they agree on what's impossible (zero probability) and what's possible (positive probability). This is crucial in finance because we often need to switch between the "real world" probabilities ($\mathbb{P}$) and "risk-neutral" probabilities ($\mathbb{Q}$) for pricing derivatives.

**(a) Are $\mathbb{P}$ and $\mathbb{Q}$ equivalent?**

**Step 1: Understanding equivalence**
Two probability measures are equivalent if they agree on zero-probability events. In other words:
- If $\mathbb{P}$ says something is impossible (probability 0), then $\mathbb{Q}$ must also say it's impossible
- If $\mathbb{Q}$ says something is impossible, then $\mathbb{P}$ must also say it's impossible
- Everything that's possible under one measure must be possible under the other

**Step 2: Check each outcome systematically**

Let's examine each outcome $\omega \in \{1, 2, 3, 4\}$:

| Outcome | $\mathbb{P}(\omega)$ | $\mathbb{Q}(\omega)$ | Both > 0? |
|---------|---------------------|---------------------|-----------|
| 1       | 0.1                 | 0.2                 | ✓ Yes     |
| 2       | 0.2                 | 0.2                 | ✓ Yes     |
| 3       | 0.3                 | 0.2                 | ✓ Yes     |
| 4       | 0.4                 | 0.4                 | ✓ Yes     |

**Step 3: Conclusion**
Since all outcomes have positive probability under both measures, **yes, $\mathbb{P}$ and $\mathbb{Q}$ are equivalent**.

🎯 **Real-world analogy**: Imagine you're a weather forecaster with two different models:
- Model $\mathbb{P}$: Your current forecasting system
- Model $\mathbb{Q}$: A new system you're testing

The models are "equivalent" if they both agree that certain weather conditions are impossible (like snow in the Sahara) and both consider the same set of weather conditions as possible. They can disagree on the exact probabilities, but they must agree on what's impossible.

**(b) Compute the Radon-Nikodym derivative $Z(\omega)=\frac{d\mathbb{Q}}{d\mathbb{P}}(\omega)$**

> 💡 **What is the Radon-Nikodym derivative?** Think of it as a "reweighting factor" that tells you how to transform probabilities from one measure to another. It's like a conversion factor between different probability "currencies."

**Step 1: Understanding the formula**
The Radon-Nikodym derivative is simply the ratio of the probability masses:

$$Z(\omega) = \frac{\mathbb{Q}(\omega)}{\mathbb{P}(\omega)}$$

**Step 2: Compute for each outcome**

Let's calculate this systematically:

| Outcome | $\mathbb{Q}(\omega)$ | $\mathbb{P}(\omega)$ | $Z(\omega) = \frac{\mathbb{Q}(\omega)}{\mathbb{P}(\omega)}$ | Interpretation |
|---------|---------------------|---------------------|-----------------------------------------------------------|----------------|
| 1       | 0.2                 | 0.1                 | $\frac{0.2}{0.1} = 2.0$                                   | Double weight  |
| 2       | 0.2                 | 0.2                 | $\frac{0.2}{0.2} = 1.0$                                   | Same weight    |
| 3       | 0.2                 | 0.3                 | $\frac{0.2}{0.3} = \frac{2}{3} \approx 0.667$            | Reduced weight |
| 4       | 0.4                 | 0.4                 | $\frac{0.4}{0.4} = 1.0$                                   | Same weight    |

**Step 3: Interpretation**
- $Z(1) = 2.0$: Outcome 1 gets **double weight** under $\mathbb{Q}$ compared to $\mathbb{P}$
- $Z(2) = 1.0$: Outcome 2 has the **same weight** in both measures
- $Z(3) = 0.667$: Outcome 3 gets **reduced weight** under $\mathbb{Q}$ (about 67% of original)
- $Z(4) = 1.0$: Outcome 4 has the **same weight** in both measures

🎯 **Financial intuition**: In option pricing, we use the Radon-Nikodym derivative to "reweight" scenarios. High-return scenarios (which investors like) get downweighted, while low-return scenarios get upweighted. This removes the risk premium and makes all assets have the same expected return (the risk-free rate).

**(c) Verify that $\mathbb{E}^{\mathbb{P}}[Z]=\sum_{\omega} Z(\omega)P(\omega)=1$**

> 💡 **Why must this equal 1?** This is a crucial sanity check! The Radon-Nikodym derivative must have expectation 1 under the original measure $\mathbb{P}$ because it's converting one probability measure to another. If the total "weight" wasn't 1, we wouldn't have a valid probability measure.

**Step 1: Set up the calculation**
We need to compute the expected value of $Z$ under measure $\mathbb{P}$:

$$\mathbb{E}^{\mathbb{P}}[Z] = \sum_{\omega=1}^{4} Z(\omega) \mathbb{P}(\omega)$$

**Step 2: Substitute our values**

| Outcome | $Z(\omega)$ | $\mathbb{P}(\omega)$ | $Z(\omega) \times \mathbb{P}(\omega)$ |
|---------|-------------|---------------------|---------------------------------------|
| 1       | 2.0         | 0.1                 | $2.0 \times 0.1 = 0.2$                |
| 2       | 1.0         | 0.2                 | $1.0 \times 0.2 = 0.2$                |
| 3       | $\frac{2}{3}$ | 0.3                 | $\frac{2}{3} \times 0.3 = 0.2$        |
| 4       | 1.0         | 0.4                 | $1.0 \times 0.4 = 0.4$                |

**Step 3: Sum up**

$$\mathbb{E}^{\mathbb{P}}[Z] = 0.2 + 0.2 + 0.2 + 0.4 = 1.0$$

✓

**Step 4: Why this makes sense**
This result confirms that our Radon-Nikodym derivative is properly normalized. It's like checking that when you convert currencies, the total value remains the same - you're just changing the "units" of measurement.

🎯 **Financial insight**: This normalization is essential for risk-neutral pricing. It ensures that when we reweight scenarios, we don't create or destroy probability mass - we just redistribute it to remove risk premiums.

**Visual Summary: Reweighting in Action**

```
Original Measure ℙ          Reweighting Factor Z          New Measure ℚ
================            ===================           ==============
Outcome 1: ████ (0.10)  ×       2.0 (↑↑)        →      ████████ (0.20)
Outcome 2: ████████ (0.20) ×    1.0 (→)         →      ████████ (0.20)
Outcome 3: ████████████ (0.30)× 0.67 (↓)        →      ████████ (0.20)
Outcome 4: ████████████████ (0.40)× 1.0 (→)     →      ████████████████ (0.40)

Key Pattern: Low-probability outcomes get upweighted (Z > 1)
            High-probability outcomes get downweighted (Z < 1)

Color-Coded Interpretation:
  🟢 Green (Z > 1): Outcome gets MORE weight under ℚ (increased probability)
  🔵 Blue (Z = 1): Outcome has SAME weight under ℚ (unchanged probability)
  🔴 Red (Z < 1): Outcome gets LESS weight under ℚ (decreased probability)
```

**Table Summary with Color Coding**

| Outcome | ℙ(ω) | ℚ(ω) | Z(ω) | Effect | Interpretation |
|---------|------|------|------|--------|----------------|
| 1 | 0.10 | 0.20 | 2.00 | 🟢 Upweighted | Probability doubled |
| 2 | 0.20 | 0.20 | 1.00 | 🔵 Unchanged | Probability stays same |
| 3 | 0.30 | 0.20 | 0.67 | 🔴 Downweighted | Probability reduced by 33% |
| 4 | 0.40 | 0.40 | 1.00 | 🔵 Unchanged | Probability stays same |

> 🧪 **Try it**: Change $\mathbb{Q}(3)$ from $0.2$ to $0.25$ (and reduce $\mathbb{Q}(4)$ to $0.35$ so total stays 1). Recompute $Z(\omega)$ and check that $\mathbb{E}^{\mathbb{P}}[Z]=1$ still holds. What happens to $Z(3)$ and $Z(4)$?

> ⚠️ **Common Mistakes - Watch Out!**
>
> **Mistake 1: Confusing equivalence with similarity**
> - ❌ Wrong: "Measures must have similar probabilities to be equivalent"
> - ✓ Right: "Measures are equivalent if they agree on zero-probability events"
> - Why tempting? We naturally think "equivalent" means "similar"
> - How to fix: Focus on the zeros! If $\mathbb{P}(\omega)=0$ ⟺ $\mathbb{Q}(\omega)=0$, they're equivalent
>
> **Mistake 2: Computing $Z$ as $\mathbb{Q}/\mathbb{P}$ (treating measures as numbers)**
> - ❌ Wrong: Trying to divide measure objects
> - ✓ Right: $Z(\omega) = \frac{\mathbb{Q}(\omega)}{\mathbb{P}(\omega)}$ is the ratio of probability masses
> - Why tempting? The notation $\frac{d\mathbb{Q}}{d\mathbb{P}}$ looks like division
> - How to fix: Remember $Z$ is a random variable, not a ratio of measures
>
> **Mistake 3: Forgetting to check $\mathbb{E}^{\mathbb{P}}[Z]=1$**
> - ❌ Wrong: Computing $Z$ without verifying normalization
> - ✓ Right: Always verify $\sum_\omega Z(\omega)\mathbb{P}(\omega) = 1$
> - Why tempting? It seems like extra work
> - How to fix: Make it a habit - no valid Radon-Nikodym derivative without this check!

> 🎯 **Practitioner lens**: Equivalence is the mathematical expression of "no impossible scenarios are introduced or deleted" when we go from real-world to risk-neutral probabilities. This underpins the no-arbitrage assumption: we are only reweighting the same scenarios, not inventing new ones.

**Real-World Example: S&P 500 Index Scenarios**

Imagine forecasting S&P 500 returns over one year with four scenarios:

| Scenario | Description | $\mathbb{P}$ (Historical) | $\mathbb{Q}$ (Risk-Neutral) | $Z$ |
|----------|-------------|--------------------------|------------------------------|-----|
| Deep Recession | -20% return | 0.10 | 0.20 | 2.0 |
| Mild Slowdown | -5% return | 0.20 | 0.20 | 1.0 |
| Steady Growth | +8% return | 0.30 | 0.20 | 0.67 |
| Strong Rally | +15% return | 0.40 | 0.40 | 1.0 |

**Interpretation**: The risk-neutral measure doubles the weight of the worst scenario (recession) and reduces the weight of moderate growth, systematically removing the equity risk premium. This is exactly how option pricing works!

**(d) Is $\mathbb{R}=(0.3, 0.3, 0.4, 0)$ equivalent to $\mathbb{P}$?**

> ⚠️ **Common Pitfall**: Students often think that as long as the probabilities sum to 1, any measure is equivalent to any other. This is wrong! Equivalence requires agreement on what's impossible.

**Step 1: Check the equivalence condition**
Let's examine each outcome under both measures:

| Outcome | $\mathbb{P}(\omega)$ | $\mathbb{R}(\omega)$ | Both > 0? |
|---------|---------------------|---------------------|-----------|
| 1       | 0.1                 | 0.3                 | ✓ Yes     |
| 2       | 0.2                 | 0.3                 | ✓ Yes     |
| 3       | 0.3                 | 0.4                 | ✓ Yes     |
| 4       | 0.4                 | **0.0**             | ❌ **No!** |

**Step 2: Identify the problem**
The issue is with outcome 4:
- $\mathbb{P}(4) = 0.4 \gt 0$ (outcome 4 is possible under $\mathbb{P}$)
- $\mathbb{R}(4) = 0.0$ (outcome 4 is impossible under $\mathbb{R}$)

**Step 3: Why this violates equivalence**
This violates the equivalence condition because:
- $\mathbb{P}$ says outcome 4 is possible
- $\mathbb{R}$ says outcome 4 is impossible
- They don't agree on zero-probability events!

**Step 4: What does this imply for Radon–Nikodym derivatives and equivalence?**
Under $\mathbb{P}$, the Radon–Nikodym derivative $\frac{d\mathbb{R}}{d\mathbb{P}}$ exists and satisfies
$Z(4)=\frac{\mathbb{R}(4)}{\mathbb{P}(4)}=0$; normalization still holds (the probabilities of $\mathbb{R}$ sum to 1).
However, the reverse derivative $\frac{d\mathbb{P}}{d\mathbb{R}}$ does not exist because $\mathbb{R}(4)=0$ while
$\mathbb{P}(4)\gt 0$; thus $\mathbb{P}$ is not absolutely continuous with respect to $\mathbb{R}$. In symbols,
$\mathbb{R} \ll \mathbb{P}$ but $\mathbb{P} \not\ll \mathbb{R}$.

**Conclusion**: No, $\mathbb{R}$ is **not equivalent** to $\mathbb{P}$ (equivalence requires both $\mathbb{R} \ll \mathbb{P}$ and $\mathbb{P} \ll \mathbb{R}$).

🎯 **Real-world analogy**: Imagine you're comparing two weather models:
- Model $\mathbb{P}$: Says there's a 40% chance of rain tomorrow
- Model $\mathbb{R}$: Says there's a 0% chance of rain tomorrow

These models are not equivalent because they fundamentally disagree on whether rain is possible. You can't use one to predict the other's behavior.

---

📌 **Key Takeaways - Exercise 14.1**

1. **Main Result**: Two measures are equivalent if they agree on zero-probability events: $\mathbb{P}(\omega)=0 \Leftrightarrow \mathbb{Q}(\omega)=0$
2. **Why It Matters**: Equivalence ensures we don't "invent" or "delete" scenarios when changing measures - crucial for no-arbitrage pricing
3. **Common Mistake**: Thinking equivalent means similar probabilities (it doesn't - only the zeros matter!)
4. **Remember**: Always check $\mathbb{E}^{\mathbb{P}}[Z]=1$ for valid Radon-Nikodym derivatives
5. **Next Step**: Learn how to use $Z$ to transform expectations (Exercise 14.2)

---

<a id="exercise-14-2"></a>
### Exercise 14.2: Change-of-Measure Formula ⭐

📚 **Prerequisites**: [Exercise 14.1: Understanding Z and measure equivalence](#exercise-14-1)

**This exercise builds toward**: [Exercise 14.3: Risk-neutral pricing](#exercise-14-3) | [Exercise 14.13: Option pricing applications](ch14_solutions_e.md#exercise-14-13)

**Solution:**

> 💡 **The Big Picture**: This exercise demonstrates the fundamental change-of-measure formula: $\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[XZ]$. This is the mathematical foundation of risk-neutral pricing! Instead of computing expectations under different measures directly, we can compute them under one measure by reweighting with the Radon-Nikodym derivative.

**Visual: Two Roads to the Same Destination**

```
Starting Point: We want to compute 𝔼^ℚ[X]
                     │
                     ├─────────────────┬─────────────────┐
                     │                 │                 │
              Path 1 (Direct)    Path 2 (Reweighting)   │
                     │                 │                 │
                     ▼                 ▼                 │
         ╔═══════════════════╗  ╔═══════════════════╗   │
         ║  Compute directly ║  ║ Use ℙ but adjust ║   │
         ║  under measure ℚ  ║  ║ with Z weights    ║   │
         ╚═══════════════════╝  ╚═══════════════════╝   │
                     │                 │                 │
                     ▼                 ▼                 │
         𝔼^ℚ[X] = Σ X(ω)ℚ(ω)   𝔼^ℙ[XZ] = Σ X(ω)Z(ω)ℙ(ω) │
                     │                 │                 │
                     └─────────┬───────┘                 │
                               ▼                         │
                    ✓ Both give SAME result!            │
                          (= 9.2 in our example)         │
                                                         │
Why Path 2 is powerful:                                  │
• Works when ℚ is complex or unknown                    │
• Useful for importance sampling in Monte Carlo         │
• Foundation of risk-neutral pricing                    │
                                                         │
When to use which path?                                  │
├─ Use Path 1: When ℚ is simple and directly simulable │
└─ Use Path 2: When you only have ℙ data/simulator     │
```

**(a) Compute $\mathbb{E}^{\mathbb{P}}[X]$ directly**

**Step 1: Understand what we're computing**
We have $X(\omega) = \omega^2$, so $X$ takes values $(1, 4, 9, 16)$ for outcomes $(1, 2, 3, 4)$.

**Step 2: Apply the expectation formula**

$$\mathbb{E}^{\mathbb{P}}[X] = \sum_{\omega=1}^{4} X(\omega) \mathbb{P}(\omega)$$

**Step 3: Calculate systematically**

| Outcome | $X(\omega) = \omega^2$ | $\mathbb{P}(\omega)$ | $X(\omega) \times \mathbb{P}(\omega)$ |
|---------|------------------------|---------------------|---------------------------------------|
| 1       | 1                      | 0.1                 | $1 \times 0.1 = 0.1$                  |
| 2       | 4                      | 0.2                 | $4 \times 0.2 = 0.8$                  |
| 3       | 9                      | 0.3                 | $9 \times 0.3 = 2.7$                  |
| 4       | 16                     | 0.4                 | $16 \times 0.4 = 6.4$                 |

**Step 4: Sum up**

$$\mathbb{E}^{\mathbb{P}}[X] = 0.1 + 0.8 + 2.7 + 6.4 = 10.0$$

🎯 **Intuition**: This is the "weighted average" of the squared outcomes, where the weights are the probabilities under measure $\mathbb{P}$. Higher outcomes (like 16) get more weight because they have higher probability (0.4).

**(b) Compute $\mathbb{E}^{\mathbb{Q}}[X]$ directly**

**Step 1: Apply the expectation formula under $\mathbb{Q}$**

$$\mathbb{E}^{\mathbb{Q}}[X] = \sum_{\omega=1}^{4} X(\omega) \mathbb{Q}(\omega)$$

**Step 2: Calculate systematically**

| Outcome | $X(\omega) = \omega^2$ | $\mathbb{Q}(\omega)$ | $X(\omega) \times \mathbb{Q}(\omega)$ |
|---------|------------------------|---------------------|---------------------------------------|
| 1       | 1                      | 0.2                 | $1 \times 0.2 = 0.2$                  |
| 2       | 4                      | 0.2                 | $4 \times 0.2 = 0.8$                  |
| 3       | 9                      | 0.2                 | $9 \times 0.2 = 1.8$                  |
| 4       | 16                     | 0.4                 | $16 \times 0.4 = 6.4$                 |

**Step 3: Sum up**

$$\mathbb{E}^{\mathbb{Q}}[X] = 0.2 + 0.8 + 1.8 + 6.4 = 9.2$$

**Step 4: Compare with part (a)**
Notice that $\mathbb{E}^{\mathbb{Q}}[X] = 9.2 \lt \mathbb{E}^{\mathbb{P}}[X] = 10.0$. This makes sense because:
- Under $\mathbb{Q}$, the high-value outcome 3 has lower probability (0.2 vs 0.3)
- Under $\mathbb{Q}$, the low-value outcome 1 has higher probability (0.2 vs 0.1)
- The net effect is to reduce the expected value

🎯 **Financial insight**: This is exactly what happens in risk-neutral pricing! The risk-neutral measure $\mathbb{Q}$ downweights high-return scenarios and upweights low-return scenarios to remove the risk premium.

> ✅ **Checklist: Using the change-of-measure formula**
> - Identify $Z = \frac{d\mathbb{Q}}{d\mathbb{P}}$ (ensure $\mathbb{E}^{\mathbb{P}}[Z]=1$)
> - Compute $\mathbb{E}^{\mathbb{P}}[XZ]$ instead of $\mathbb{E}^{\mathbb{Q}}[X]$
> - Sanity-check: If $X$ correlates positively with "good outcomes," $\mathbb{E}^{\mathbb{Q}}[X]$ is typically lower than $\mathbb{E}^{\mathbb{P}}[X]$

> 🧪 **Try it**: Replace $X(\omega)$ by $X(\omega)=2\omega$ and recompute parts (a)-(c). Does the sign of the difference $\mathbb{E}^{\mathbb{P}}[X]-\mathbb{E}^{\mathbb{Q}}[X]$ remain the same? Why?

> 🎯 **Practitioner lens**: In pricing, $X$ is often a payoff. Using $\mathbb{E}^{\mathbb{P}}[XZ]$ is how we compute risk-neutral expectations without simulating under $\mathbb{Q}$ directly—hugely useful when only a real-world simulator is available.

**(c) Verify the change-of-measure formula**

> 💡 **The Magic Formula**: This is the heart of change-of-measure theory! Instead of computing expectations under different measures, we can compute them under one measure by reweighting with the Radon-Nikodym derivative.

**Step 1: State the change-of-measure formula**

$$\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[XZ]$$

**Step 2: Apply the formula**

$$\mathbb{E}^{\mathbb{P}}[XZ] = \sum_{\omega=1}^{4} X(\omega) Z(\omega) \mathbb{P}(\omega)$$

**Step 3: Calculate systematically using our $Z$ values from Exercise 14.1(b)**

| Outcome | $X(\omega)$ | $Z(\omega)$ | $\mathbb{P}(\omega)$ | $X(\omega) \times Z(\omega) \times \mathbb{P}(\omega)$ |
|---------|-------------|-------------|---------------------|-------------------------------------------------------|
| 1       | 1           | 2.0         | 0.1                 | $1 \times 2.0 \times 0.1 = 0.2$                      |
| 2       | 4           | 1.0         | 0.2                 | $4 \times 1.0 \times 0.2 = 0.8$                      |
| 3       | 9           | $\frac{2}{3}$ | 0.3                 | $9 \times \frac{2}{3} \times 0.3 = 1.8$              |
| 4       | 16          | 1.0         | 0.4                 | $16 \times 1.0 \times 0.4 = 6.4$                     |

**Step 4: Sum up**

$$\mathbb{E}^{\mathbb{P}}[XZ] = 0.2 + 0.8 + 1.8 + 6.4 = 9.2$$

**Step 5: Verify the match**
This matches $\mathbb{E}^{\mathbb{Q}}[X] = 9.2$ ✓

🎯 **Why this works**: The Radon-Nikodym derivative $Z(\omega)$ acts as a "conversion factor" that transforms the probability weights from $\mathbb{P}$ to $\mathbb{Q}$. When we multiply $X(\omega)$ by $Z(\omega)$, we're effectively reweighting each outcome according to the new measure.

**(d) Interpretation**

> 💡 **The Key Insight**: The Radon-Nikodym derivative tells us how probabilities are redistributed when we change measures. This redistribution affects expectations in predictable ways.

**Progressive Understanding: Building from Concrete to Abstract**

**Level 1: What's happening? (Concrete observation)**

From our calculations, we can see how $Z(\omega)$ redistributes probability:

| Outcome | $Z(\omega)$ | Effect on Probability | Interpretation |
|---------|-------------|----------------------|----------------|
| 1       | 2.0         | Upweighted           | Probability increases from 0.1 to 0.2 |
| 2       | 1.0         | No change            | Probability stays at 0.2 |
| 3       | $\frac{2}{3}$ | Downweighted        | Probability decreases from 0.3 to 0.2 |
| 4       | 1.0         | No change            | Probability stays at 0.4 |

**Level 2: Why does it matter? (Impact on expectations)**

Since $X(\omega) = \omega^2$ increases with $\omega$, we can analyze the effect:

- **Outcome 1** (value = 1, lowest): Gets **upweighted** (2.0×) → increases contribution to expectation
- **Outcome 3** (value = 9, high): Gets **downweighted** (0.67×) → decreases contribution to expectation
- **Outcomes 2 & 4**: No change in weight → contribution stays same

```
Visual Impact Analysis:

Under ℙ:  outcome 1 contributes 0.1·1 = 0.1   ──► Total expectation = 10.0
          outcome 3 contributes 0.3·9 = 2.7

Under ℚ:  outcome 1 contributes 0.2·1 = 0.2   ──► Total expectation =  9.2
          outcome 3 contributes 0.2·9 = 1.8

In this example, the reweighting shifts 0.1 of probability mass
from outcome 3 (value 9) to outcome 1 (value 1); outcomes 2 and 4
are unchanged. The net effect lowers the expectation by 0.8.
```

**Level 3: Can we predict the direction? (Pattern recognition)**

The net effect is to:
- Increase the weight of low-value outcomes
- Decrease the weight of high-value outcomes
- Therefore: $\mathbb{E}^{\mathbb{Q}}[X] \lt \mathbb{E}^{\mathbb{P}}[X]$

**Verification**: We found $\mathbb{E}^{\mathbb{Q}}[X] = 9.2 \lt \mathbb{E}^{\mathbb{P}}[X] = 10.0$ ✓

**Level 4: General principle (Abstract understanding)**

🎯 **The Reweighting Principle**: 
- When $Z(\omega)$ is negatively correlated with $X(\omega)$ (high $X$ gets low $Z$), then $\mathbb{E}^{\mathbb{Q}}[X] \lt \mathbb{E}^{\mathbb{P}}[X]$
- When $Z(\omega)$ is positively correlated with $X(\omega)$ (high $X$ gets high $Z$), then $\mathbb{E}^{\mathbb{Q}}[X] \gt \mathbb{E}^{\mathbb{P}}[X]$
- In finance, $X$ is often a payoff, and we systematically design $Z$ to downweight favorable outcomes

**Level 5: Financial application (Concrete real-world use)**

🎯 **Financial intuition**: This is exactly what happens in risk-neutral pricing! The risk-neutral measure $\mathbb{Q}$ systematically downweights high-return scenarios (which investors prefer) and upweights low-return scenarios (which investors dislike). This removes the risk premium and makes all assets have the same expected return (the risk-free rate).

**Real-world example**: Imagine you're pricing a stock option. Under the real-world measure $\mathbb{P}$, investors expect higher returns for taking risk. But under the risk-neutral measure $\mathbb{Q}$, we remove this risk premium by reweighting scenarios so that the stock has the same expected return as a risk-free bond.

```
Concrete Example: Tech Stock Option

Under ℙ (Real World):
Stock scenarios:  $80 (20%), $100 (40%), $120 (40%)
Expected return:  $104 (4% above risk-free of $100)
Investors' view:  "I expect to make money on average"

Under ℚ (Risk-Neutral):
Z weights:        1.50,      1.0,       0.75
Reweighted prob:  30%,       40%,       30%    (sums to 100%)
Expected return:  $100 (same as risk-free)
Pricing view:     "For valuation, assume no risk premium"

Key insight: The downweighting (Z=0.75) of the best outcome ($120)
            exactly cancels the risk premium!
```

---

📌 **Key Takeaways - Exercise 14.2**

1. **Main Result**: The change-of-measure formula $\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[XZ]$ lets us compute expectations under $\mathbb{Q}$ using $\mathbb{P}$
2. **Why It Matters**: Foundation of risk-neutral pricing - we can price derivatives by reweighting real-world scenarios
3. **Common Mistake**: Forgetting that $Z$ acts as a "correction factor" when changing measures
4. **Remember**: The reweighting $Z$ systematically downweights good outcomes and upweights bad ones
5. **Next Step**: Apply this to actual stock prices and option pricing (Exercise 14.3)

---

<a id="exercise-14-3"></a>
### Exercise 14.3: One-Period Binomial with Stock Prices ⭐

📚 **Prerequisites**: [Exercise 14.1: Radon-Nikodym derivative](#exercise-14-1) | [Exercise 14.2: Change-of-measure formula](#exercise-14-2)

**This exercise builds toward**: [Exercise 14.4: Multi-period trees](ch14_solutions_b.md#exercise-14-4) | [Exercise 14.13: European call pricing](ch14_solutions_e.md#exercise-14-13)

**Solution:**

> 💡 **The Big Picture**: This exercise connects the abstract theory of measure changes to concrete option pricing! We'll see how the risk-neutral probability $q$ emerges naturally from the no-arbitrage condition, and how it relates to the Radon-Nikodym derivative. This is the foundation of the famous Cox-Ross-Rubinstein binomial model.

**Visual Overview: One-Period Binomial Tree**

```
                               t=0                    t=1
                            (Today)            (One period later)
                            
Stock Price:                S₀ = $100          ↗ S₁(u) = $120  (up)
                                               ↘ S₁(d) = $90   (down)

Real-World ℙ:                                  ↗ p = 0.60
                              1                ↘ (1-p) = 0.40

Risk-Neutral ℚ:                                ↗ q = ???
                              1                ↘ (1-q) = ???

Radon-Nikodym Z:                               ↗ Z(u) = q/p
                             Z₀ = 1            ↘ Z(d) = (1-q)/(1-p)

Call Payoff (K=$105):                          ↗ max(120-105,0) = $15
                            C₀ = ???           ↘ max(90-105,0) = $0

Risk-free rate: r = 2%
```

**Goal**: Find the risk-neutral probability $q$ that makes the stock price a martingale when discounted.

**(a) Compute the risk-neutral probability $q$**

**Step 1: Understand the setup**
We have a one-period binomial model:
- Current stock price: $S_0 = 100$
- Up move: $S_1(u) = 120$ (with probability $p = 0.6$)
- Down move: $S_1(d) = 90$ (with probability $1-p = 0.4$)
- Risk-free rate: $r = 2\\%$

**Step 2: Apply the no-arbitrage condition**
The fundamental principle of no-arbitrage pricing states that the current stock price must equal the discounted expected future price under the risk-neutral measure:

$$S_0 = e^{-r}\mathbb{E}^{\mathbb{Q}}[S_1]$$

**Step 3: Expand the expectation**

$$\mathbb{E}^{\mathbb{Q}}[S_1] = q \cdot S_1(u) + (1-q) \cdot S_1(d)$$

Substituting our values:

$$100 = e^{-0.02}[q \cdot 120 + (1-q) \cdot 90]$$

**Step 4: Simplify the equation**

$$100 = e^{-0.02}[q \cdot 120 + (1-q) \cdot 90]$$

$$100 = e^{-0.02}[120q + 90 - 90q]$$

$$100 = e^{-0.02}[90 + 30q]$$

**Step 5: Solve for $q$**

$$100 = e^{-0.02} \cdot 90 + e^{-0.02} \cdot 30q$$

$$100 = 88.22 + 29.41q$$

$$q = \frac{100 - 88.22}{29.41} = \frac{11.78}{29.41} \approx 0.4007$$

**Step 6: Verify the result**
Let's check: $q \approx 0.4007$ means the risk-neutral probability of an up move is about 40.07%.

🎯 **Financial intuition**: The risk-neutral probability $q$ is different from the real-world probability $p = 0.6$. This difference reflects the risk premium that investors demand. The risk-neutral probability "adjusts" the real-world probabilities to remove the risk premium, making the stock have the same expected return as the risk-free rate.

**Visual Summary: Completed Binomial Tree with All Values**

```
                               t=0                    t=1
                            
Stock Price:                S₀ = $100          ↗ S₁(u) = $120  
                                               ↘ S₁(d) = $90   

Real-World ℙ:                                  ↗ p = 0.60      (Higher! Market expects up)
                              1                ↘ (1-p) = 0.40

Risk-Neutral ℚ:                                ↗ q = 0.4007    (Lower! Risk-neutral pricing)
                              1                ↘ (1-q) = 0.5993

Radon-Nikodym Z:                               ↗ Z(u) = 0.6678  (Down-weighted!)
                             Z₀ = 1            ↘ Z(d) = 1.4983  (Up-weighted!)

Call Payoff (K=$105):                          ↗ $15
                            C₀ = $5.89         ↘ $0

Key Insight: q < p means the risk-neutral world is "more pessimistic" than reality!
             This pessimism exactly cancels the risk premium investors demand.
```

**(b) Compute the Radon-Nikodym derivative**

**Step 1: Apply the definition**
The Radon-Nikodym derivative is the ratio of probabilities:

$$Z(\omega) = \frac{\mathbb{Q}(\omega)}{\mathbb{P}(\omega)}$$

**Step 2: Calculate for the up state**

$$Z(u) = \frac{\mathbb{Q}(u)}{\mathbb{P}(u)} = \frac{q}{p} = \frac{0.4007}{0.6} \approx 0.6678$$

**Step 3: Calculate for the down state**

$$Z(d) = \frac{\mathbb{Q}(d)}{\mathbb{P}(d)} = \frac{1-q}{1-p} = \frac{1-0.4007}{1-0.6} = \frac{0.5993}{0.4} \approx 1.4983$$

**Step 4: Interpret the results**
- $Z(u) = 0.6678 \lt 1$: The up state gets **downweighted** under the risk-neutral measure
- $Z(d) = 1.4983 \gt 1$: The down state gets **upweighted** under the risk-neutral measure

🎯 **Financial intuition**: This makes perfect sense! The risk-neutral measure downweights the "good" outcome (stock goes up) and upweights the "bad" outcome (stock goes down). This removes the risk premium that investors demand for holding risky assets.

**(c) Verify $\mathbb{E}^{\mathbb{P}}[Z]=1$**

**Step 1: Apply the expectation formula**

$$\mathbb{E}^{\mathbb{P}}[Z] = Z(u) \cdot p + Z(d) \cdot (1-p)$$

**Step 2: Substitute our values**

$$= 0.6678 \times 0.6 + 1.4983 \times 0.4$$

**Step 3: Calculate**

$$= 0.4007 + 0.5993 = 1.0000$$

✓

**Step 4: Why this must equal 1**
This is a crucial sanity check! The Radon-Nikodym derivative must have expectation 1 under the original measure $\mathbb{P}$ because it's converting one probability measure to another. If the total "weight" wasn't 1, we wouldn't have a valid probability measure.

🎯 **Financial insight**: This normalization ensures that when we reweight scenarios, we don't create or destroy probability mass - we just redistribute it to remove risk premiums.

**(d) Price a call option with strike $K=105$ (USD)**

**Step 1: Understand the option payoff**
A call option pays $(S_1 - K)^+ = \max(S_1 - K, 0)$ at maturity.

With $K = 105$:
- If stock goes up to $120$: Payoff = $(120 - 105)^+ = 15$
- If stock goes down to $90$: Payoff = $(90 - 105)^+ = 0$ (option expires worthless)

**Step 2: Apply risk-neutral pricing**
Under the risk-neutral measure $\mathbb{Q}$:

$$C_0 = e^{-r}\mathbb{E}^{\mathbb{Q}}[(S_1-K)^+]$$

**Step 3: Expand the expectation**

$$= e^{-0.02}[q \cdot (120-105)^+ + (1-q) \cdot (90-105)^+]$$

$$= e^{-0.02}[q \cdot 15 + (1-q) \cdot 0]$$

$$= e^{-0.02}[0.4007 \times 15 + 0.5993 \times 0]$$

**Step 4: Calculate**

$$= e^{-0.02} \times 6.0105 = 0.9802 \times 6.0105 \approx 5.89$$

≈ \$5.89

**Step 5: Interpret the result**
The call option is worth about \$5.89. This makes sense because:
- The option only pays off if the stock goes up (probability 40.07% under risk-neutral measure)
- When it pays off, it pays USD 15
- The expected payoff is \$15 × 0.4007 = \$6.01
- Discounted back: \$6.01 × 0.9802 = \$5.89

🎯 **Financial insight**: This is the fundamental principle of risk-neutral pricing! We don't need to know the real-world probability $p = 0.6$ to price the option. We only need the risk-neutral probability $q = 0.4007$, which emerges from the no-arbitrage condition.

**(e) Verify using the $\mathbb{P}$-expectation**

> 💡 **The Magic Moment**: This is where we see the change-of-measure formula in action! Instead of computing the expectation under the risk-neutral measure $\mathbb{Q}$, we can compute it under the real-world measure $\mathbb{P}$ by reweighting with the Radon-Nikodym derivative.

**Step 1: Apply the change-of-measure formula**

$$C_0 = e^{-r}\mathbb{E}^{\mathbb{P}}[(S_1-K)^+ Z]$$

**Step 2: Expand the expectation**

$$= e^{-0.02}[p \cdot (120-105)^+ \cdot Z(u) + (1-p) \cdot (90-105)^+ \cdot Z(d)]$$

**Step 3: Substitute our values**

$$= e^{-0.02}[0.6 \times 15 \times 0.6678 + 0.4 \times 0 \times 1.4983]$$

**Step 4: Calculate**

$$= e^{-0.02} \times 6.0105 = 5.89$$

≈ \$5.89
✓

**Step 5: Verify the match**
Both methods give the same price: \$5.89! This confirms that the change-of-measure formula works correctly.

**Step 6: Understand what happened**
- **Method 1** (risk-neutral): We computed the expectation under $\mathbb{Q}$ directly
- **Method 2** (change-of-measure): We computed the expectation under $\mathbb{P}$ but reweighted with $Z$

The reweighting factor $Z$ exactly compensates for the difference between the real-world and risk-neutral probabilities, giving us the same result!

🎯 **Financial insight**: This is the power of the change-of-measure approach! We can price derivatives using either:
1. **Risk-neutral probabilities** (Method 1): Direct but requires finding the risk-neutral measure
2. **Real-world probabilities with reweighting** (Method 2): More general and works even when the risk-neutral measure is complex

Both methods are mathematically equivalent, but Method 2 is more powerful because it works in continuous-time models where the risk-neutral measure might be difficult to find directly.

> 🧠 **Hedging insight (expert note)**: In the one-period binomial, the call price can also be derived from replication: hold $\Delta=\frac{C_u - C_d}{S_u - S_d}$ shares and invest the rest in the bond. This replication argument yields the same $q$ and price; it is the discrete prototype of the Black–Scholes hedging strategy.

> 🧪 **Try it**: Change $K$ from $105$ to $100$. Recompute $C_0$ via both (risk-neutral and reweighting) methods. Check that the replication delta changes in the expected direction.

> ⚠️ **Common Mistakes - Watch Out!**
>
> **Mistake 1: Using the real-world probability $p$ for option pricing**
> - ❌ Wrong: $C_0 = e^{-r}[p \cdot 15 + (1-p) \cdot 0] = e^{-0.02}[0.6 \times 15] = 8.82$ (USD)
> - ✓ Right: $C_0 = e^{-r}[q \cdot 15 + (1-q) \cdot 0] = e^{-0.02}[0.4007 \times 15] = 5.89$ (USD)
> - Why tempting? We naturally want to use "real" probabilities
> - How to fix: Remember - option pricing uses risk-neutral probabilities $q$, not real-world $p$!
>
> **Mistake 2: Forgetting the discount factor $e^{-r}$**
> - ❌ Wrong: $C_0 = q \cdot 15 = 0.4007 \times 15 = 6.01$ (USD)
> - ✓ Right: $C_0 = e^{-0.02} \times 6.01 = 5.89$ (USD)
> - Why tempting? The discount factor seems small ($e^{-0.02} \approx 0.98$)
> - How to fix: Always discount! Even small interest rates matter over longer periods
>
> **Mistake 3: Computing $q$ incorrectly by using $\mu$ instead of $r$**
> - ❌ Wrong: Using expected stock return $\mu$ instead of risk-free rate $r$
> - ✓ Right: The no-arbitrage equation uses $r$: $S_0 = e^{-r}\mathbb{E}^{\mathbb{Q}}[S_1]$
> - Why tempting? The stock's actual expected return seems more "real"
> - How to fix: Risk-neutral pricing always uses the risk-free rate $r$, never $\mu$!

**Real-World Example: TSLA Call Option**

Imagine TSLA stock trading at USD 200, and you're pricing a one-month call option with strike USD 220:

```
Setup:
- Current price: S₀ = $200
- Strike: K = $220
- One month: T = 1/12 year
- Historical probability of +10% move: p = 0.55
- Historical probability of -5% move: (1-p) = 0.45
- Risk-free rate: r = 5% annual
- Implied volatility: σ = 60% (from option market)

Outcomes in one month:
- Up: S₁(u) = $220 (10% gain)
- Down: S₁(d) = $190 (-5% loss)

Step 1: Find risk-neutral probability q
$200 = e^{-0.05/12}[q \cdot 220 + (1-q) \cdot 190]
Solving: q = (200 · e^{0.05/12} − 190) / (220 − 190) ≈ 0.3612
        (much lower than p = 0.55!)

Step 2: Price the call
Payoff up: $220 - $220 = $0 (at-the-money)
Payoff down: $0
C₀ = e^{-0.05/12}[0.3612 × $0 + 0.6388 × $0] = $0

Wait, that can't be right! The strike equals the up-move price exactly, 
so we're at-the-money. Let's adjust:

Better example with S₁(u) = $230:
Recompute q with the new up-move:
q' = (200 · e^{0.05/12} − 190) / (230 − 190) ≈ 0.2709
Payoff up: $230 - $220 = $10
C₀ = e^{-0.05/12}[q' × $10] ≈ 0.9958 × 0.2709 × $10 ≈ $2.70

This shows why option traders care about volatility, not expected returns!
```

---

📌 **Key Takeaways - Exercise 14.3**

1. **Main Result**: Risk-neutral probability $q$ emerges from no-arbitrage: $S_0 = e^{-r}\mathbb{E}^{\mathbb{Q}}[S_1]$
2. **Why It Matters**: This is the foundation of the Cox-Ross-Rubinstein binomial model - the discrete precursor to Black-Scholes
3. **Common Mistake**: Using real-world probability $p$ instead of risk-neutral $q$ for pricing options
4. **Remember**: $q \neq p$ in general! The difference reflects the risk premium. And always discount at rate $r$!
5. **Next Step**: Extend to multi-period trees where the density process evolves (Exercise 14.4)

---

## 📋 Part A Quick Reference Card

| Concept | Formula | When to Use |
|---------|---------|-------------|
| **Equivalent Measures** | $\mathbb{P}(\omega)=0 \Leftrightarrow \mathbb{Q}(\omega)=0$ | Checking if measure change is valid |
| **Radon-Nikodym Derivative** | $Z(\omega) = \frac{\mathbb{Q}(\omega)}{\mathbb{P}(\omega)}$ | Converting between measures |
| **Normalization** | $\mathbb{E}^{\mathbb{P}}[Z] = 1$ | Verifying valid probability measure |
| **Change of Measure** | $\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[XZ]$ | Computing expectations under $\mathbb{Q}$ |
| **Risk-Neutral Probability** | $S_0 = e^{-r}\mathbb{E}^{\mathbb{Q}}[S_1]$ | Finding $q$ from no-arbitrage |
| **Option Pricing (Binomial)** | $C_0 = e^{-r}\mathbb{E}^{\mathbb{Q}}[(S_1-K)^+]$ | Pricing derivatives |

---

## ✅ Self-Check: Do You Understand Part A?

Before moving to Part B, make sure you can answer these questions:

**Conceptual Understanding:**
- [ ] Can you explain what makes two measures "equivalent" in plain English?
- [ ] Why must $\mathbb{E}^{\mathbb{P}}[Z]=1$ for a valid Radon-Nikodym derivative?
- [ ] How does $Z$ redistribute probability mass between measures?
- [ ] Why is $q \neq p$ in the binomial model, and what does this difference represent?

**Computational Skills:**
- [ ] Given two probability measures, can you compute $Z(\omega)$ and verify $\mathbb{E}[Z]=1$?
- [ ] Can you use the change-of-measure formula to compute $\mathbb{E}^{\mathbb{Q}}[X]$?
- [ ] Given stock prices and $r$, can you solve for the risk-neutral probability $q$?
- [ ] Can you price a call option in a one-period binomial tree?

**Financial Intuition:**
- [ ] Why do we use risk-neutral probabilities for option pricing instead of real-world probabilities?
- [ ] What does it mean that "the risk-neutral measure removes the risk premium"?
- [ ] How does the Radon-Nikodym derivative connect the real world to risk-neutral pricing?

**If you answered "no" to any question, review the relevant exercises before proceeding to Part B.**

---

## 🎯 What's Next in Part B?

You've mastered the discrete foundations! Next, you'll learn:
- How the density process $Z_t$ evolves over multiple time periods (Exercise 14.4)
- The continuous-time version: shifting normal distributions (Exercise 14.5)
- Why $Z_t$ is a martingale and what that means for pricing (Exercise 14.6)

**[Continue to Part B: Radon-Nikodym Derivatives & Density Processes →](ch14_solutions_b.md)**

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Next Part: Part B →](ch14_solutions_b.md)**
