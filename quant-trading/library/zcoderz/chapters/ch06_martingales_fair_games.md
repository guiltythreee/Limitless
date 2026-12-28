# Chapter 6: Martingales & Fair Game Interpretation

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 5](ch05_filtrations_information_adapted_processes.md) | [Ch 7 →](ch07_brownian_motion_path_properties.md) | [💡 Solutions](../solutions/ch06_solutions_a.md)

**⏱️ Reading Time**: 2-3 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (fair game intuition is clear and accessible)
- Mathematical: ⭐⭐⭐☆☆ (martingale properties, optional stopping)
- Implementation: ⭐⭐☆☆☆ (martingale tests, simulation checks)
- Production: ⭐⭐⭐☆☆ (risk-neutral pricing relies on martingale property)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Core concept in pricing theory and no-arbitrage
- **Quant Trader**: Important - Understanding fair value and expected returns
- **Quant Developer**: Important - Implementing martingale tests for model validation
- **Model Risk**: Essential - Validating martingale assumptions in pricing models

**Prerequisites**: 
- Ch 4: Conditional Expectation (tower property)
- Ch 5: Filtrations (adapted processes, information flow)

**After this chapter, you can claim on your CV**:
- "Applied martingale theory to verify risk-neutral pricing models and no-arbitrage conditions"
- "Implemented martingale tests for option pricing model validation and calibration"

---

## Introduction

Imagine you're at a casino, and you've found a game that's truly fair. No matter how you bet, your expected winnings are exactly zero. The house has no edge, and neither do you. This is the essence of a **martingale** - a mathematical model of a fair game where the expected future value equals the current value, given all available information.

But martingales aren't just about gambling. They're the mathematical foundation of modern quantitative finance. When we price options using the risk-neutral approach, we're essentially saying that discounted asset prices are martingales. When we hedge portfolios, we're creating martingale strategies. When we model stock prices, we often assume they follow martingale properties under certain probability measures.

In this chapter, we'll develop the theory of martingales from the ground up, starting with the intuitive "fair game" interpretation and building to the sophisticated mathematical framework that underlies option pricing and risk management.

### Why Martingales Matter in Finance

The concept of a martingale captures something fundamental about efficient markets: there should be no systematic way to make money without taking risk. This principle, when formalized mathematically, becomes the cornerstone of modern quantitative finance.

**The No-Arbitrage Principle**: In an efficient market, there should be no risk-free profit opportunities. This means that, under the right probability measure, asset prices should follow martingale dynamics. When we say that discounted stock prices are martingales under the risk-neutral measure, we're essentially saying that the market is "fair" in a very precise mathematical sense.

**Risk-Neutral Pricing**: The revolutionary insight of Black, Scholes, and Merton was that option prices don't depend on the actual expected return of the underlying asset. Instead, they depend only on the risk-free rate and volatility. This is possible because we can change to a probability measure (the risk-neutral measure) where the discounted asset price is a martingale.

**Portfolio Management**: When we construct hedging strategies, we're essentially trying to create portfolios that are martingales. A perfectly hedged portfolio should have zero expected return, making it a martingale under the risk-neutral measure.

**Model Validation**: Many financial models assume that certain processes are martingales. This assumption can be tested empirically, and violations often indicate model misspecification or market inefficiencies.

### The Historical Context

The theory of martingales has deep roots in probability theory, but its application to finance is relatively recent. The concept was first developed by Paul Lévy in the 1930s, but it wasn't until the 1970s that mathematicians like Harrison, Kreps, and Pliska realized its profound implications for financial markets.

The connection between martingales and option pricing was one of the great mathematical discoveries of the 20th century. It showed that the seemingly complex world of derivatives pricing could be reduced to the elegant mathematics of martingale theory.

### What You'll Learn

By the end of this chapter, you'll understand:

1. **The mathematical definition** of martingales and why they represent "fair games"
2. **Concrete examples** of martingales in finance and probability
3. **The optional stopping theorem** and when it applies (and when it doesn't)
4. **The connection** between martingales and risk-neutral pricing
5. **How to use martingales** to price simple derivatives
6. **The intuition** behind the risk-neutral measure

This foundation will prepare you for the advanced topics in subsequent chapters, where we'll see how martingales enable us to price complex derivatives and manage risk in sophisticated ways.

---

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Chapter Overview](#chapter-overview)
- [Section 6.1: Martingale Definition and Examples](#section-6-1-martingale-definition-and-examples)
- [Section 6.2: Properties of Martingales](#section-6-2-properties-of-martingales)
- [Section 6.3: Optional Stopping Theorem](#section-6-3-optional-stopping-theorem)
- [Section 6.4: Martingale Pricing Intuition](#section-6-4-martingale-pricing-intuition)
- [Summary](#summary)
- [📋 Quick Reference Card](#quick-reference-card-chapter-6-martingales-fair-games)
- [References](#references)
- [Exercises](#exercises)
- [Solutions](#solutions)
---

## Fast Path (10 minutes)

- A **martingale** is the formal version of a fair game: $\mathbb{E}[M_t\mid F_s]=M_s$ for $s\le t$, with integrability.
- **Submartingale / supermartingale** are “favorable / unfavorable” in the conditional-expectation sense.
- A **predictable strategy** applied to a martingale (martingale transform / stochastic integral) stays a martingale — this is why “no-arbitrage via clever trading” fails when strategies are non-anticipative.
- **Optional stopping** is *not free*: $\mathbb{E}[M_\tau]=\mathbb{E}[M_0]$ needs conditions (bounded $\tau$, bounded $M$, or other sufficient hypotheses such as bounded increments + $\mathbb{E}[\tau] \lt \infty$).
- In risk-neutral pricing, the key mantra is: **discounted tradables are martingales under $\mathbb{Q}$**, so prices become conditional expectations.

---

## Chapter Overview

This chapter turns conditional expectation + filtrations into a pricing engine:

1. Define martingales (and sub/supermartingales) and build intuition through examples.
2. Prove “stability” properties you rely on in finance: linearity, stopping, and trading transforms.
3. Study optional stopping carefully (where intuition often fails).
4. Connect all of the above to risk-neutral pricing: price = conditional expectation under the right measure.

---

## Section 6.1: Martingale Definition and Examples

### The Intuition (Plain English)

Think of a martingale as a fair betting game. At any moment, given all the information you have, your expected future wealth equals your current wealth. There's no systematic advantage to either side - no way to guarantee profits through clever betting strategies.

**What makes a game "fair"?**
- The expected gain from any bet is zero
- Past information doesn't help predict future outcomes
- No strategy can guarantee positive expected returns

**Why does this matter in finance?**
- In efficient markets, you can't consistently beat the market
- Risk-neutral pricing assumes markets are "fair" in this sense
- Arbitrage opportunities are like unfair games - they shouldn't exist

### Building the Intuition Step by Step

Let's start with a simple example. Imagine you're playing a coin-flipping game where you can bet any amount on heads or tails. If the coin is fair (50% chance of heads), then no matter how much you bet or what strategy you use, your expected winnings are zero.

**The key insight**: In a fair game, your expected future wealth equals your current wealth, regardless of what you know about the past.

> **💡 Key Intuition**  
> In a fair game, your expected future wealth equals your current wealth, regardless of what you know about the past. This "no advantage" property is the essence of a martingale.

This might seem obvious, but it has profound implications. It means that:
1. **No strategy can guarantee profits** - every strategy has zero expected return
2. **Past performance doesn't predict future performance** - the game has no memory
3. **The game is "efficient"** - all available information is already reflected in the current state

### The Definition (Mathematical)

**Definition (Martingale)**: A stochastic process $(M_t, F_t)_{t \geq 0}$ is a **martingale** if:

1. **Adapted**: $M_t$ is $F_t$-measurable for all $t$
2. **Integrable**: $\mathbb{E}[|M_t|] \lt \infty$ for all $t$  
3. **Martingale property**: $\mathbb{E}[M_t | F_s] = M_s$ for all $s \leq t$

**What this means**: Given all information up to time $s$, the expected value of $M_t$ equals $M_s$. The process has "no drift" in expectation.

### Understanding Each Condition

**Condition 1 - Adapted**: This means that the value of $M_t$ is determined by the information available at time $t$. You can't "look into the future" to determine $M_t$. This is a natural requirement - you can only know what you can observe.

**Condition 2 - Integrable**: This ensures that the expected value $\mathbb{E}[M_t]$ exists and is finite. Without this condition, we couldn't even talk about expectations.

**Condition 3 - Martingale Property**: This is the heart of the definition. It says that, given all current information, the expected future value equals the current value. There's no systematic trend up or down.

### What It Means (Bridge)

The martingale property captures the idea that, on average, the process doesn't trend up or down. It's like a random walk where each step is equally likely to go up or down, so your expected position never changes.

**Visualizing a martingale path**: Imagine a drunk person taking random steps left or right along a street. At any moment, your best guess of where they'll be in 10 minutes is exactly where they are now. They might wander far away, but on average they're expected to stay put. The path zigzags unpredictably, but the expectation flatlines.

**Key insight**: The conditional expectation $\mathbb{E}[M_t | F_s]$ represents your best prediction of $M_t$ given all information up to time $s$. For a martingale, this best prediction is always the current value $M_s$.

### Why This Matters for Finance

In financial markets, the martingale property has a profound interpretation: **discounted asset prices should be martingales under the risk-neutral measure**. This means that, after accounting for the time value of money, there should be no systematic advantage to holding any asset.

This is the mathematical foundation of the **efficient market hypothesis**: in an efficient market, all available information is already reflected in prices, so there's no way to consistently make money without taking risk.

### The Three Types of Martingales

Before we dive into examples, let's understand the three types of processes we'll encounter:

**Martingales**: $\mathbb{E}[M_t | F_s] = M_s$ (fair game)
**Sub-martingales**: $\mathbb{E}[M_t | F_s] \geq M_s$ (favorable game)  
**Super-martingales**: $\mathbb{E}[M_t | F_s] \leq M_s$ (unfavorable game)

**Financial interpretation**:
- **Martingale**: Risk-neutral world, no systematic advantage
- **Sub-martingale**: Physical world, positive expected returns
- **Super-martingale**: Gambling with house edge, negative expected returns

### Examples of Martingales

Now let's work through several concrete examples to build your intuition. Each example will illustrate different aspects of martingales and their applications in finance.

#### Example 1: Simple Random Walk

Consider the process $M_n = \sum_{i=1}^n X_i$ where $X_i = \pm 1$ with equal probability (coin flips).

**Why it's a martingale**:
- Each $X_i$ has mean zero: $\mathbb{E}[X_i] = 0$
- By linearity: $\mathbb{E}[M_{n+1} | F_n] = \mathbb{E}[M_n + X_{n+1} | F_n] = M_n + \mathbb{E}[X_{n+1}] = M_n + 0 = M_n$

**Detailed explanation**: This is the simplest example of a martingale. Each step is equally likely to go up or down, so the expected position after any number of steps equals the current position. The key insight is that past steps don't affect the expected future - each step is independent and has zero expected value.

**Financial interpretation**: This models a stock price that moves up or down by USD 1 each period with equal probability. The expected future price equals the current price, which is exactly what we expect in an efficient market.

**Why this matters**: This simple example captures the essence of what makes a process "fair" - there's no systematic advantage to either direction.

> **🎯 Financial Application**  
> This models a stock price in an efficient market where each move up or down is equally likely. No past pattern helps predict future moves - all available information is already reflected in the current price.

**Numerical Example**: Suppose you start with $USD 100$ and flip a fair coin 10 times, betting $USD 10$ per flip.
- After 10 flips with 6 heads and 4 tails: Wealth = $100 + 10(6) - 10(4) = USD 120$
- Expected wealth = $\mathbb{E}[M_{10}] = M_0 = USD 100$ (fair game)
- But actual outcome varies! The martingale property only guarantees the **expectation** remains constant.

> **💡 Key Point**: Individual paths wander, but the average stays put.

> **✍️ Try It Yourself**  
> Suppose $M_n$ is a symmetric random walk starting at $M_0 = 5$. What is $\mathbb{E}[M_{100} | M_{50} = 12]$?  
> *Hint: Use the martingale property!*  
> Answer: $\mathbb{E}[M_{100} | M_{50} = 12] = M_{50} = 12$ by the martingale property.

#### Example 2: Brownian Motion (Preview)

**Fact**: Standard Brownian motion $(W_t, F_t)$ is a martingale.

**Why**: $\mathbb{E}[W_t | F_s] = W_s$ for $s \lt t$ because:
- $W_t = W_s + (W_t - W_s)$
- $W_t - W_s$ is independent of $F_s$ and has mean zero
- Therefore: $\mathbb{E}[W_t | F_s] = W_s + \mathbb{E}[W_t - W_s] = W_s + 0 = W_s$

**Detailed explanation**: Brownian motion is the continuous-time analog of the random walk. The key property is that increments are independent and have zero mean. This makes it a natural model for the "noise" in financial markets.

**Financial interpretation**: In the risk-neutral world, stock prices (after discounting) follow martingale dynamics. This is the mathematical foundation of the Black-Scholes model.

**Why this is crucial**: Brownian motion is the building block of most continuous-time financial models. Understanding that it's a martingale is essential for everything that follows.

**We'll explore Brownian motion in detail in Chapter 7.**

#### Example 2.5: Quadratic Martingale

For Brownian motion $W_t$, the process $(M_t, F_t)$ where $M_t = W_t^2 - t$ is also a martingale.

**Verification**: For $s \lt t$, we need to show $\mathbb{E}[W_t^2 - t | F_s] = W_s^2 - s$.

$$\begin{align}
\mathbb{E}[W_t^2 - t | F_s] &= \mathbb{E}[W_t^2 | F_s] - t \\
&= \mathbb{E}[(W_s + (W_t - W_s))^2 | F_s] - t \\
&= \mathbb{E}[W_s^2 + 2W_s(W_t - W_s) + (W_t - W_s)^2 | F_s] - t
\end{align}$$

Using independence of increments and the fact that $\mathbb{E}[(W_t - W_s)^2] = t - s$:

$$\begin{align}
&= W_s^2 + 2W_s \cdot 0 + (t-s) - t \\
&= W_s^2 - s
\end{align}$$

**Why this matters**: This martingale captures the "variance accumulation" of Brownian motion. The term $-t$ compensates for the expected quadratic growth of Brownian paths.

> **⚠️ Watch Out**  
> Notice the $-t$ adjustment term. Without it, $W_t^2$ would NOT be a martingale because $\mathbb{E}[W_t^2] = t$ grows linearly over time. The adjustment $-t$ removes this systematic growth, leaving a process with constant expectation.

**Financial interpretation**: This martingale is related to the volatility of asset prices. In stochastic volatility models, similar quadratic terms help us understand how variance affects option prices.

**Key insight**: This example shows that even nonlinear functions of Brownian motion (like $W_t^2$) can be martingales with the right adjustment. This foreshadows Itô's lemma in Chapter 9.

> **✍️ Try It Yourself**  
> For Brownian motion $W_t$, is the process $W_t^3 - 3tW_t$ a martingale? Verify using conditional expectation.  
> Hint: Expand $(W_s + (W_t - W_s))^3$ and use independence of increments.

#### Example 3: Compensated Poisson Process

Let $N_t$ be a Poisson process with rate $\lambda$. Then $M_t = N_t - \lambda t$ is a martingale.

**Why**: The Poisson process has drift $\lambda t$, so we "compensate" by subtracting this drift. The compensated process has zero mean.

**Detailed explanation**: A Poisson process counts the number of events (like jumps in stock prices) up to time $t$. It has a systematic drift of $\lambda t$ (the expected number of events). By subtracting this drift, we get a process with zero mean - a martingale.

**Financial interpretation**: This models jump arrivals in stock prices, where we remove the systematic drift to get a fair game. This is crucial for jump-diffusion models like the Merton model.

**Why this matters**: Many financial models include jumps (sudden price changes). The compensated Poisson process allows us to model these jumps while maintaining the martingale property.

#### Example 4: Exponential Martingale

For Brownian motion $W_t$, the process $\\{M_t, F_t\\}$ where $M_t = \exp(W_t - t/2)$ is a martingale.

**Direct verification**: For $s \lt t$, we need to show $\mathbb{E}[M_t | F_s] = M_s$.

$$\mathbb{E}[M_t | F_s] = \mathbb{E}[e^{W_t - t/2} | F_s] = e^{W_s - s/2} \cdot \mathbb{E}[e^{(W_t - W_s) - (t-s)/2}]$$

Since $W_t - W_s \sim N(0, t-s)$ and is independent of $F_s$, the moment-generating function gives:

$$\mathbb{E}[e^{W_t - W_s}] = e^{(t-s)/2}$$

Therefore:

$$\mathbb{E}[M_t | F_s] = e^{W_s - s/2} \cdot e^{(t-s)/2 - (t-s)/2} = e^{W_s - s/2} = M_s \checkmark$$

**Alternative**: Using Itô's lemma (which we'll see in Chapter 9), we can show that $dM_t = M_t dW_t$. Since there's no drift term, $M_t$ is a martingale.

**Detailed explanation**: This is a more sophisticated example. The exponential function of Brownian motion, properly adjusted, creates a martingale. The adjustment factor $t/2$ is crucial - without it, the process would have a drift.

**Financial importance**: This exponential martingale is the **Radon-Nikodym derivative** that we studied in Chapter 3 (Section 3.5)! It's the key to the **Girsanov theorem** (Chapter 14), which shows how to change probability measures in finance.

**Why this is profound**: This example shows how we can transform a process with drift into a martingale by changing the probability measure. This is the mathematical foundation of risk-neutral pricing.

#### Example 5: Geometric Brownian Motion Under Risk-Neutral Measure

**Fact**: Under the risk-neutral measure $\mathbb{Q}$, the discounted stock price $e^{-rt} S_t$ is a martingale, where $\\{S_t, F_t\\}$ follows:

$$dS_t = r S_t dt + \sigma S_t d\tilde W_t$$

(here $\tilde W_t$ denotes Brownian motion under $\mathbb{Q}$; we write $\tilde W$ rather than $W$ in §6.4 below to make the measure change explicit.)

**Why**: The drift $r$ exactly compensates for the discounting factor $e^{-rt}$, leaving only the martingale component.

**Detailed explanation**: This is the most important example for option pricing. In the risk-neutral world, the stock price grows at the risk-free rate $r$, not at its actual expected return $\mu$. This makes the discounted price a martingale.

**How do we create this risk-neutral measure?** We use the exponential martingale from Example 4 as the Radon-Nikodym derivative (recall Chapter 3, Section 3.5). The Girsanov theorem (Chapter 14) shows exactly how to do this measure change.

**Financial interpretation**: This is the foundation of the Black-Scholes model. It says that, under the risk-neutral measure, there's no systematic advantage to holding the stock - it grows at the risk-free rate.

**Why this is revolutionary**: This example shows that option prices don't depend on the actual expected return of the stock, only on the risk-free rate and volatility. This was the key insight of Black, Scholes, and Merton.

**We'll see the full derivation in Chapters 11 (via replication) and 14-15 (via measure change).**

### Sub-martingales and Super-martingales

**Definition (Submartingale)**: A process $\\{X_t\\}$ is a **sub-martingale** if $\mathbb{E}[X_t | F_s] \geq X_s$ for all $s \leq t$.

**Definition (Supermartingale)**: A process $\\{X_t\\}$ is a **super-martingale** if $\mathbb{E}[X_t | F_s] \leq X_s$ for all $s \leq t$.

**Intuition**:
- **Sub-martingale**: Favorable game - expected future value ≥ current value
- **Super-martingale**: Unfavorable game - expected future value ≤ current value  
- **Martingale**: Fair game - expected future value = current value

### Understanding Sub-martingales

A sub-martingale represents a "favorable game" where you expect to gain over time. The expected future value is always at least as large as the current value.

**Key properties**:
- **Monotonicity**: The expected value increases over time
- **Optimism**: You're in a position where the future looks better than the present
- **Growth**: There's a systematic upward trend

**Financial examples**:
- **Stock price under physical measure**: $S_t$ is typically a sub-martingale because stocks have positive expected returns
- **Wealth in a growing economy**: Your expected future wealth exceeds your current wealth
- **Investment portfolio**: A well-diversified portfolio should be a sub-martingale

**Mathematical insight**: If $X$ is a sub-martingale, then $-X$ is a super-martingale. This duality is often useful in proofs.

### Understanding Super-martingales

A super-martingale represents an "unfavorable game" where you expect to lose over time. The expected future value is always at most as large as the current value.

**Key properties**:
- **Decline**: The expected value decreases over time
- **Pessimism**: You're in a position where the future looks worse than the present
- **Decay**: There's a systematic downward trend

**Financial examples**:
- **Gambling with house edge**: Casino games are super-martingales for the player
- **Wealth in a declining economy**: Your expected future wealth is less than your current wealth
- **Depreciating assets**: Assets that lose value over time

**Mathematical insight**: Super-martingales are the "opposite" of sub-martingales. If you're in a super-martingale situation, you want to get out as soon as possible.

### The Relationship Between the Three Types

**Martingales are the boundary**: A martingale is both a sub-martingale and a super-martingale. It's the "neutral" case where there's no systematic advantage or disadvantage.

**Decomposition (discrete-time intuition)**: In discrete time, any **integrable** adapted process admits a unique decomposition into a martingale part plus a predictable part (Doob decomposition). In continuous time, the analogous result is the Doob–Meyer decomposition for (sub/super)martingales under suitable regularity assumptions.

**Financial interpretation**:
- **Sub-martingale**: Physical world, positive expected returns
- **Super-martingale**: Gambling with house edge, negative expected returns
- **Martingale**: Risk-neutral world, no systematic advantage

### Why This Classification Matters

Understanding whether a process is a martingale, sub-martingale, or super-martingale is crucial for:

1. **Option pricing**: We need martingales under the risk-neutral measure
2. **Risk management**: Sub-martingales represent favorable positions, super-martingales represent unfavorable positions
3. **Model validation**: If a model predicts a sub-martingale but we observe a super-martingale, something is wrong
4. **Trading strategies**: You want to be in sub-martingale positions and avoid super-martingale positions

### Examples in Finance

**Stock prices under different measures**:
- **Physical measure**: $S_t$ is typically a sub-martingale (positive expected returns)
- **Risk-neutral measure**: $e^{-rt} S_t$ is a martingale (no systematic advantage)
- **Deflated measure**: $S_t / B_t$ (where $B_t$ is a numéraire) might be a martingale

**Portfolio values**:
- **Well-diversified portfolio**: Should be a sub-martingale
- **Poorly diversified portfolio**: Might be a super-martingale
- **Risk-free asset (discounted)**: $e^{-rt} B_t$ is constant (martingale); the undiscounted $B_t$ grows deterministically and is not a martingale

**Derivative prices**:
- **Underlying asset**: Sub-martingale under physical measure
- **Derivative price**: Martingale under risk-neutral measure
- **Hedged portfolio**: Should be a martingale (no systematic risk)

### Doob's Decomposition Theorem

Now that we understand martingales, sub-martingales, and super-martingales, we can appreciate a powerful result that (in **discrete time**) applies to any **integrable adapted** process.

**Theorem (Doob decomposition, discrete time)**: Let $(X_n, F_n)_{n \ge 0}$ be an integrable adapted process (so $\mathbb{E}[|X_n|] \lt \infty$ for each $n$). Then there exists a unique decomposition $X_n = M_n + A_n$, where $(M_n)$ is a martingale with $M_0 = X_0$ and $(A_n)$ is predictable with $A_0 = 0$. A standard construction is

$$A_n := \sum_{k=1}^n \mathbb{E}[X_k - X_{k-1} \mid F_{k-1}], \qquad M_n := X_n - A_n.$$

**Continuous-time note**: In continuous time, the analogous statement is the **Doob–Meyer decomposition** for (sub/super)martingales under standard regularity assumptions (right-continuity and integrability conditions). The core intuition remains the same: “predictable drift” + “martingale noise.”

**Detailed explanation**: This decomposition separates an (integrable, adapted) process into two components:
1. **$M$ (the martingale part)**: The "noise" - unpredictable, fair, zero-mean component
2. **$A$ (the predictable part)**: The "trend" - systematic, predictable, forecastable component

> **⚠️ Common Terminology Confusion**  
> The term "noise" here means the unpredictable component, not necessarily small fluctuations! The martingale part $M$ has no exploitable pattern - it's "fair" but can have large swings.

**Why this matters**: This decomposition is crucial for understanding the structure of financial processes. It separates the random fluctuations from the systematic trends.

**Financial interpretation**: 
- **$M$**: The random noise in asset prices (unpredictable movements)
- **$A$**: The systematic drift (expected returns, dividends, etc.)

**Example**: Poisson process
- $N_t$ = Poisson process with rate $\lambda$
- $N_t = (N_t - \lambda t) + \lambda t$
- $M_t = N_t - \lambda t$ (martingale - the unpredictable component)
- $A_t = \lambda t$ (predictable trend)

**Why this is important**: This example shows how we can "compensate" a process to make it a martingale. By subtracting the systematic drift $\lambda t$, we get a process with zero mean - a martingale.

**Connection to sub/super-martingales**:
- If $A$ is increasing, then $X$ is a sub-martingale (favorable trend)
- If $A$ is decreasing, then $X$ is a super-martingale (unfavorable trend)
- If $A = 0$, then $X$ is a martingale (no trend)

---

## Section 6.2: Properties of Martingales

Now that we understand what martingales are and have seen several examples, let's explore their key properties. You might be wondering: "Can we combine martingales? What happens if we trade using a martingale? Can we stop a martingale early?" These properties answer exactly those questions.

These properties are not just mathematical curiosities - they have profound implications for finance and form the foundation of many pricing and hedging strategies. Understanding these properties is what separates knowing the definition from truly mastering martingales.

### Linearity

**Property**: If $M$ and $N$ are martingales, then $aM + bN$ is also a martingale for any constants $a, b$.

**Proof**: 

$$\mathbb{E}[aM_t + bN_t | F_s] = a\mathbb{E}[M_t | F_s] + b\mathbb{E}[N_t | F_s] = aM_s + bN_s$$

**Detailed explanation**: This property says that if you have two fair games, then any linear combination of them is also a fair game. This is intuitive - if neither game gives you an advantage, then combining them in any proportion won't give you an advantage either.

**Financial interpretation**: Linear combinations of fair games are still fair. This is crucial for portfolio theory - if you hold a portfolio of assets that are all fair games (under the risk-neutral measure), then the portfolio itself is a fair game.

**Why this matters**: This property allows us to construct complex financial instruments from simpler ones while maintaining the martingale property. It's the mathematical foundation of portfolio diversification.

### Martingale Transform (Discrete Stochastic Integral)

**Definition (Martingale Transform)**: If $M$ is a martingale and $H$ is a predictable process, then the **martingale transform** is:

$$(H \cdot M)_n = \sum_{i=1}^n H_i(M_i - M_{i-1})$$

**Key result**: If $M$ is a martingale and $H$ is predictable, then $(H \cdot M)$ is also a martingale.

**Detailed explanation**: This is one of the most important properties of martingales. It says that if you trade a fair game using a predictable strategy (one that doesn't look into the future), then your total gains form a fair game.

**Why this matters**: This is the discrete version of stochastic integration. The gains from a trading strategy using a martingale as the underlying asset are themselves a martingale.

**Financial interpretation**: If you trade a fair game using a predictable strategy, your total gains form a fair game. This is the mathematical foundation of hedging - you can't create systematic profits by trading a fair game.

**Example**: Betting strategy on coin flips
- $M_n$ = your wealth after $n$ flips (martingale)
- $H_n$ = amount you bet on flip $n$ (must be decided before flip $n$)
- $(H \cdot M)_n$ = total gains from your betting strategy

**Why predictability matters**: The strategy $H$ must be predictable (decided before each flip) because you can't bet based on information you don't have. This prevents "clairvoyant" strategies that would violate the martingale property.

### The Self-Financing Property

**Key insight**: The martingale transform represents a self-financing trading strategy. The gains from each trade are reinvested, and there's no external cash flow.

**Mathematical formulation**: If $V_n$ represents your portfolio value and $H_n$ represents your position in the martingale, then:

$$V_n = V_0 + (H \cdot M)_n$$

**Financial interpretation**: This is exactly how portfolio management works in practice. You start with some initial capital, make trades based on predictable strategies, and your wealth evolves according to the gains from those trades.

**Why this is profound**: It shows that any self-financing trading strategy in a fair game results in a fair game. This is the mathematical foundation of the no-arbitrage principle.

### Stopped Martingale

**Definition**: If $M$ is a martingale and $\tau$ is a stopping time, then the **stopped martingale** is:

$$M_t^{\tau} = M_{t \wedge \tau}$$

**Detailed explanation**: This represents the process $M$ "frozen" at time $\tau$. If $\tau$ has occurred by time $t$, then $M_t^{\tau} = M_{\tau}$. If $\tau$ hasn't occurred yet, then $M_t^{\tau} = M_t$.

**Key result**: If $M$ is a martingale, then $M^{\tau}$ is also a martingale.

**Why this matters**: This leads to the optional stopping theorem, which is crucial for understanding when we can stop a martingale and still maintain the martingale property.

**Financial interpretation**: This represents a trading strategy where you stop trading at a certain time (like exercising an American option). The stopped process represents your wealth if you stop trading at time $\tau$.

### Martingale Inequalities

Martingales can have large fluctuations even though their expected value stays constant. These inequalities help us quantify the risk of large movements - a crucial consideration in risk management.

**Doob's maximal inequality (discrete time; a standard version)**: If $(X_k)_{k=0}^{n}$ is a nonnegative submartingale and $\bar X_n:=\max(X_0,X_1,\dots,X_n)$, then for any $a \gt 0$,

$$\mathbb{P}(\bar X_n \geq a) \leq \frac{\mathbb{E}[X_n]}{a}.$$

In particular, since $(|M_k|)$ is a submartingale whenever $(M_k)$ is a martingale, applying this to $X_k:=|M_k|$ gives

$$\mathbb{P}\left(\max_{0 \leq k \leq n} |M_k| \geq a\right) \leq \frac{\mathbb{E}[|M_n|]}{a}.$$

**What it says**: The probability of $\max_{k \le n} |M_k|$ ever reaching a high level $a$ is controlled by the expected absolute value at the terminal time $n$.

**Detailed explanation**: Even though a martingale has zero drift, it can still have large excursions. This inequality bounds the tail risk - the probability of hitting extreme levels.

**Financial interpretation**: Even if your *expected* P&L is flat, your path can have large excursions; this inequality gives a clean (often loose) tail bound in terms of $\mathbb{E}[|M_t|]$.

**Concrete example**: Suppose your portfolio value $V_k$ (marked at discrete times $k=0,1,\dots,n$) is a martingale with $\mathbb{E}[|V_n|] = USD 1,000$.
- Probability of ever reaching magnitude $USD 10,000$ by time $n$: $\mathbb{P}(\max_{k \leq n} |V_k| \geq 10000) \leq 1000/10000 = 0.1$ (at most 10%)
- Probability of ever reaching magnitude $USD 5,000$ by time $n$: $\mathbb{P}(\max_{k \leq n} |V_k| \geq 5000) \leq 1000/5000 = 0.2$ (at most 20%)
- This bound holds regardless of the portfolio's volatility or path-dependency!

> **🎯 Risk Management Application**  
> This inequality is crucial for setting risk limits. It tells us that even "fair games" can have significant drawdowns, and we need to account for this in our risk budgets. The bound becomes tighter as we increase the threshold $\lambda$.

**Doob's $L^p$ Inequality**: For $p \gt 1$:

$$\mathbb{E}\left[\left(\max_{s \leq t} |M_s|\right)^p\right] \leq \left(\frac{p}{p-1}\right)^p \mathbb{E}[|M_t|^p]$$

**What it says**: Higher moments of the maximum are controlled by higher moments of the endpoint.

**Why $p \gt 1$?** The inequality fails for $p = 1$ (that's the maximal inequality above). The constant $\left(\frac{p}{p-1}\right)^p$ grows as $p$ decreases to 1, and equals $4$ when $p = 2$.

**Applications**: 
- Prove convergence of martingales
- Bound the risk of extreme movements  
- Control Value-at-Risk (VaR) and Expected Shortfall (ES)
- Used to control maxima of martingales and stochastic integrals (via maximal inequalities)

### Why These Properties Matter

Understanding these properties is crucial for several reasons:

1. **Option pricing**: We need to know that certain processes are martingales under the risk-neutral measure
2. **Hedging strategies**: We need to understand how trading strategies affect the martingale property
3. **Risk management**: We need to understand the risk of large movements in martingale processes
4. **Model validation**: We need to check whether our models preserve the martingale property

These properties form the mathematical foundation of modern quantitative finance. Without them, we couldn't develop the sophisticated pricing and hedging strategies that are used in practice.

---

## Section 6.3: Optional Stopping Theorem

One of the most natural questions about martingales is: "If I stop playing a fair game at some random time, is it still fair?" The answer is subtle and depends critically on **how** you stop. This section explores the optional stopping theorem - one of the most important and practical results in martingale theory.

### The Problem

Suppose you have a martingale $M$ and a stopping time $\tau$. When can we say that $\mathbb{E}[M_{\tau}] = \mathbb{E}[M_0]$?

**Why this matters**: This would mean that stopping a fair game at any stopping time still gives you a fair game. But this isn't always true! Understanding when and why it works is crucial for pricing American options, analyzing trading strategies, and avoiding "get-rich-quick" fallacies.

### When Optional Stopping Works

**Optional Stopping Theorem**: If $(M_t, F_t)$ is a martingale and $\tau$ is a stopping time, then $\mathbb{E}[M_{\tau}] = \mathbb{E}[M_0]$ provided one of these conditions holds:

1. **Bounded stopping time**: $\tau \leq T$ almost surely for some fixed $T$
2. **Uniformly integrable (in particular, bounded) martingale**: e.g. $|M_t|\le K$ for all $t$ (this is a sufficient condition for uniform integrability)
3. **Bounded increments + integrable stopping (discrete time)**: $\mathbb{E}[\tau] \lt \infty$ and $|M_n - M_{n-1}| \leq K$ for all $n$ (the bounded-increment hypothesis already implies $\mathbb{E}[|M_\tau|] \lt \infty$ via $|M_\tau - M_0| \leq K\tau$).

**Proof for Condition 1 (Bounded Stopping Time)**:

Suppose $\tau \leq T$ almost surely for some fixed $T$. We'll show that $\mathbb{E}[M_{\tau}] = \mathbb{E}[M_0]$.

**Step 1**: Recall that the stopped martingale $M_{t \wedge \tau}$ is itself a martingale (Section 6.2). Therefore:

$$\mathbb{E}[M_{t \wedge \tau}] = \mathbb{E}[M_0] \quad \text{for all } t \geq 0.$$

**Step 2**: Take $t = T$. Since $\tau \leq T$ almost surely, we have $\tau \wedge T = \tau$ almost surely.

**Step 3**: Therefore:

$$\mathbb{E}[M_{\tau}] = \mathbb{E}[M_{\tau \wedge T}] = \mathbb{E}[M_{T \wedge \tau}] = \mathbb{E}[M_0]$$

This completes the proof. $\square$

**Why this works**: The key is that stopping at a bounded time means we're taking expectations at a fixed, finite time $T$. The stopped martingale property gives us exactly what we need.

**What about the other conditions?**:
- **Condition 2** (uniform integrability; bounded as a simple sufficient condition): Uniform integrability prevents mass from “escaping to infinity” and lets you justify limits (e.g., by truncating $\tau$ via $\tau\wedge n$).
- **Condition 3** (discrete time; bounded increments + finite mean stopping time): The bounded increments prevent large jumps, and finite expected stopping time ensures we don't wait too long.

The full proofs of Conditions 2 and 3 use standard measure-theory tools (especially dominated convergence from Chapter 3).

### When It Fails: The Doubling Strategy

**The "sure win" strategy**:
1. Bet $USD 1$ on the first flip
2. If you lose, bet $USD 2$ on the second flip  
3. If you lose again, bet $USD 4$ on the third flip
4. Continue doubling until you win

**Why it "works"**: You're guaranteed to win eventually, and your net gain will be $USD 1$.

> **⚠️ Why This "Sure Win" Strategy Fails**  
> The doubling strategy violates optional stopping because:
> - $\mathbb{E}[\tau] = \infty$ (infinite expected waiting time)
> - Potential losses grow exponentially without bound
> - You need infinite capital to guarantee success
> - The martingale is unbounded along the path
> 
> **This is exactly why casinos impose table limits!** The limits force $\tau$ to be bounded or the martingale to be bounded, preventing this strategy.

**Mathematical reality**: Even though you win eventually with probability 1, the expected payoff is still zero because the rare cases where you lose many times in a row have catastrophically large losses.

**Numerical example**: If you start with $USD 1,000$ capital:
- After 10 losses in a row, you'd need to bet $USD 1,024$ (more than your capital!)
- Probability of 10 losses in a row: $(1/2)^{10} \approx 0.001$ (0.1%)
- This "rare" event happens often enough to ruin you!

### Example 1: Symmetric Random Walk

Let $M_n$ be a symmetric random walk starting at 0, and let $\tau = \inf\\{n : M_n = \pm N\\}$ (first time hitting $\pm N$).

**Verifying OST conditions**: The stopped walk $M_{n \wedge \tau}$ stays in $[-N, N]$, so $|M_{n \wedge \tau}| \le N$. The stopped martingale is bounded, hence uniformly integrable (Condition 2 of OST), so $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$.

**Using optional stopping**:

$$\mathbb{E}[M_{\tau}] = \mathbb{E}[M_0] = 0$$

But $M_{\tau} = \pm N$, so:

$$0 = \mathbb{E}[M_{\tau}] = N \cdot \mathbb{P}(M_{\tau} = N) + (-N) \cdot \mathbb{P}(M_{\tau} = -N)$$

This gives us:

$$\mathbb{P}(M_{\tau} = N) = \mathbb{P}(M_{\tau} = -N) = \frac{1}{2}$$

**Financial interpretation**: In a fair game, you're equally likely to hit the upper or lower boundary first.

### Example 2: Gambler's Ruin (Complete Analysis)

Start with $USD k$, bet $USD 1$ each round on a fair coin flip, stop when you reach $USD 0$ (ruin) or $USD N$ (success).

**Setup**: 
- $M_n = k + \sum_{i=1}^n X_i$ where $X_i = \pm 1$ with equal probability (fair game)
- $(M_n, F_n)$ is a martingale (symmetric random walk)
- $\tau = \inf\\{n \ge 0 : M_n = 0 \text{ or } M_n = N\\}$ (stopping time — first time hitting $0$ or $N$)

#### Part A: Probability of Success

**OST conditions**: The stopped walk satisfies $0 \le M_{n \wedge \tau} \le N$, so $M_{n \wedge \tau}$ is uniformly integrable (Condition 2 of OST). One also checks $\mathbb{P}(\tau \lt \infty) = 1$ via the standard "bounded interval" argument: in any window of $N$ consecutive steps the chain has probability $\ge 2^{-N}$ of exiting, so $\tau$ is geometrically dominated.

Using the optional stopping theorem:

$$\mathbb{E}[M_{\tau}] = \mathbb{E}[M_0] = k$$

But $M_{\tau} \in \\{0, N\\}$, so:

$$k = 0 \cdot \mathbb{P}(\text{ruin}) + N \cdot \mathbb{P}(\text{success})$$

Since $\mathbb{P}(\text{ruin}) + \mathbb{P}(\text{success}) = 1$:

$$k = N \cdot \mathbb{P}(\text{success})$$

Therefore:

$$\boxed{\mathbb{P}(\text{success}) = \frac{k}{N}}$$

**Financial interpretation**: Your probability of success is proportional to your initial capital. If you start with half the target ($k = N/2$), you have a 50% chance of success.

#### Part B: Expected Time to Finish

Now let's use a **different martingale** to find $\mathbb{E}[\tau]$!

**The auxiliary martingale**: Define $N_n = M_n^2 - n$. We claim this is a martingale.

**Verification**:

$$\mathbb{E}[N_{n+1} | F_n] = \mathbb{E}[M_{n+1}^2 - (n+1) | F_n]$$

$$= \mathbb{E}[(M_n + X_{n+1})^2 | F_n] - n - 1$$

$$= \mathbb{E}[M_n^2 + 2M_n X_{n+1} + X_{n+1}^2 | F_n] - n - 1$$

$$= M_n^2 + 2M_n \cdot 0 + 1 - n - 1 = M_n^2 - n = N_n$$

So $\\{N_n\\}$ is indeed a martingale!

**Applying optional stopping** to $N_n$:

$$\mathbb{E}[N_{\tau}] = \mathbb{E}[N_0] = k^2$$

But $N_{\tau} = M_{\tau}^2 - \tau$, so:

$$\mathbb{E}[M_{\tau}^2 - \tau] = k^2$$

$$\mathbb{E}[M_{\tau}^2] = k^2 + \mathbb{E}[\tau]$$

Now, $M_{\tau}^2 = 0^2$ with probability $\frac{N-k}{N}$ and $M_{\tau}^2 = N^2$ with probability $\frac{k}{N}$:

$$\mathbb{E}[M_{\tau}^2] = 0 \cdot \frac{N-k}{N} + N^2 \cdot \frac{k}{N} = kN$$

Therefore:

$$kN = k^2 + \mathbb{E}[\tau]$$

$$\boxed{\mathbb{E}[\tau] = k(N - k)}$$

**Result**: The expected time to finish is $k(N-k)$, which is **maximized when $k = N/2$** (halfway to the target).

**Visualizing the result**: If we plot $\mathbb{E}[\tau]$ as a function of starting capital $k$:
- It's a parabola: $k(N-k)$
- Maximum at $k = N/2$ (halfway point) with value $N^2/4$
- Symmetric around the midpoint
- Goes to zero at both boundaries ($k=0$ and $k=N$)

This means the "hardest" game is when you start halfway to your goal - you'll wait longest before finishing! Starting near a boundary (either ruin or success) means you'll finish quickly.

**Why this is beautiful**: We used TWO different martingales to answer TWO different questions about the SAME process:
1. **Martingale $M_n$**: Found probability of success
2. **Martingale $M_n^2 - n$**: Found expected time to finish

This demonstrates the power and flexibility of martingale methods!

**Financial application**: If you're managing a portfolio with:
- **Stop-loss** at $USD 0$ (exit to prevent further losses)
- **Target** at $USD N$ (exit when goal achieved)

These formulas tell you:
1. Your probability of hitting the target before the stop-loss
2. How long you can expect to wait

Both depend critically on your starting capital $k$ relative to the target $N$.

### Example 3: Hitting Times of Brownian Motion

Let $\\{W_t\\}$ be Brownian motion starting at $0$, and define $\tau_b = \inf\\{t : W_t = b\\}$ for $b \gt 0$ (the first time BM hits level $b$).

**Goal**: Find the Laplace transform $\mathbb{E}[e^{-\lambda \tau_b}]$ for $\lambda \gt 0$.

**Strategy**: Use the exponential martingale $M_t = \exp(\theta W_t - \theta^2 t/2)$ from Example 4 in Section 6.1.

#### Step 1: Choose Theta Cleverly

Let $\theta = \sqrt{2\lambda}$. Then our martingale becomes:

$$M_t = \exp(\sqrt{2\lambda} W_t - \lambda t)$$

Why this choice? Because we want the time variable $t$ to appear with coefficient $-\lambda$ (for the Laplace transform).

#### Step 2: Apply Optional Stopping

The stopped martingale $M_{t \wedge \tau_b}$ is also a martingale. Note that $|M_{t \wedge \tau_b}| \leq e^{\sqrt{2\lambda} b}$ (bounded above), so we can take $t \to \infty$:

$$\mathbb{E}[M_{\tau_b}] = \mathbb{E}[M_0] = 1$$

#### Step 3: Evaluate at the Stopping Time

At time $\tau_b$, we have $W_{\tau_b} = b$ by definition. Therefore:

$$\mathbb{E}[\exp(\sqrt{2\lambda} W_{\tau_b} - \lambda \tau_b)] = 1$$

$$\mathbb{E}[\exp(\sqrt{2\lambda} \cdot b - \lambda \tau_b)] = 1$$

$$e^{b\sqrt{2\lambda}} \mathbb{E}[e^{-\lambda \tau_b}] = 1$$

#### Step 4: Solve for the Laplace Transform

$$\boxed{\mathbb{E}[e^{-\lambda \tau_b}] = e^{-b\sqrt{2\lambda}}}$$

This is the Laplace transform of $\tau_b$!

**Bonus - Finiteness**: Taking $\lambda \to 0$, we get:

$$\mathbb{P}(\tau_b \lt \infty) = \lim_{\lambda \to 0} \mathbb{E}[e^{-\lambda \tau_b}] = \lim_{\lambda \to 0} e^{-b\sqrt{2\lambda}} = 1$$

So Brownian motion hits every level with probability 1 (it's **recurrent** in one dimension).

**Why this is powerful**: By choosing the RIGHT martingale for the problem, we computed a distribution that would be impossible to find otherwise. The key was recognizing that the exponential martingale from Section 6.1 is perfect for this question.

**Financial application**: This result determines the distribution of the time it takes a stock price (modeled as geometric Brownian motion) to reach a certain level. It's used extensively in:
- **Barrier option pricing**: Options that activate/deactivate when crossing a level
- **First-passage-time derivatives**: Exotic options depending on hitting times
- **Risk management**: Time to reach a stop-loss or profit target

**Connection**: This example shows how the exponential martingale (Example 4, Section 6.1) becomes a powerful tool for computing distributions. We'll use similar techniques extensively in Chapter 13 (American options) and Chapter 19 (Poisson processes and jump-diffusion).

### Financial Application: American Option Exercise

**Setup**: American option can be exercised at any stopping time $\tau$.

**Key insight**: The option value satisfies:

$$V_0 = \sup_{\tau \le T} E_{\mathbb{Q}}[e^{-r\tau} g(S_\tau)]$$

where the supremum is over stopping times $\tau$ with values in $[0, T]$ and $g(S_\tau)$ is the option payoff at exercise time $\tau$.

**Connection to optional stopping**: The optimal exercise time maximizes the expected discounted payoff, subject to the constraints of optional stopping.

**Why this matters**: American options are more valuable than European options because you can choose the optimal stopping time.

---

## Section 6.4: Martingale Pricing Intuition

We've now seen the mathematics of martingales: their definition, properties, and the optional stopping theorem. But how does all this connect to pricing derivatives? This section brings everything together, showing how the "fair game" interpretation becomes the **risk-neutral pricing framework** that revolutionized quantitative finance.

The key insight is that "fairness" in gambling and "no-arbitrage" in finance are mathematically the same concept. Both are captured by the martingale property.

### Fair Price = No-Arbitrage Price

**The fundamental insight**: In a fair market, there should be no way to guarantee profits without risk. This means that, under the right probability measure, discounted asset prices should be martingales.

**Why martingales?**: If discounted prices are martingales under the risk-neutral measure $\mathbb{Q}$, then:

$$E_{\mathbb{Q}}[e^{-rT} S_T \mid F_t] = e^{-rt} S_t$$

This means the expected future discounted price equals the current discounted price - no systematic advantage.

### Martingale Property Under Risk-Neutral Measure

**Physical measure $\mathbb{P}$**: Stock price follows:

$$dS_t = \mu S_t dt + \sigma S_t dW_t$$

**Risk-neutral measure $\mathbb{Q}$**: Under $\mathbb{Q}$:

$$dS_t = r S_t dt + \sigma S_t d\tilde W_t$$

**Key result**: Under $\mathbb{Q}$, the discounted stock price $e^{-rt} S_t$ is a martingale.

**Why**: The drift $\mu$ (which reflects risk preferences) disappears and is replaced by the risk-free rate $r$.

### Connection to Conditional Expectation

**Martingale property**: For the **discounted** stock price:

$$e^{-rs} S_s = E_{\mathbb{Q}}[e^{-rt} S_t \mid F_s] \quad \text{for } s \lt t$$

> **⚠️ Critical Distinction**  
> The martingale property $E_{\mathbb{Q}}[e^{-rt}S_t | F_s] = e^{-rs}S_s$ does NOT mean the stock price is expected to stay constant! It means:
> - **Discounted price** $e^{-rt}S_t$ is a martingale
> - **Actual price** $S_t$ grows at rate $r$ under $\mathbb{Q}$
> - From $E_{\mathbb{Q}}[e^{-rt}S_t] = S_0$ we get $E_{\mathbb{Q}}[S_t] = S_0 e^{rt}$
> - This is why we say "discounted stock price is a martingale", not just "stock price is a martingale"

**Option pricing**: For a European option with payoff $g(S_T)$:

$$V_0 = E_{\mathbb{Q}}[e^{-rT} g(S_T) | F_0]$$

**Why this works**: We're taking the expected discounted payoff under the risk-neutral measure, where the discounted stock price is a martingale.

### Preview: Black-Scholes as Martingale Pricing

**Call option**: $C = E_{\mathbb{Q}}[e^{-rT} \max(S_T - K, 0)]$

**The magic**: Under $\mathbb{Q}$, we don't need to know the actual drift $\mu$ of the stock. The risk-neutral measure "removes" the risk preferences from pricing.

**Full derivation**: We'll see this in Chapters 11 (via replication) and 14-15 (via measure change), with the PDE viewpoint in Chapter 16 (Feynman-Kac).

### Why Risk-Neutral Measure?

**Eliminates drift**: The physical drift $\mu$ (which depends on investor risk preferences) disappears.

**Makes pricing objective**: All investors agree on the risk-neutral measure, regardless of their risk preferences.

**Law of one price**: If two portfolios have the same payoff, they must have the same price (no arbitrage).

### Example: Pricing a Simple Derivative

**Binary option**: Pays $USD 1$ if $S_T \gt K$, otherwise $USD 0$.

**Price**: $V_0 = e^{-rT} \mathbb{Q}(S_T \gt K)$

**Under risk-neutral measure**: $S_T = S_0 e^{(r-\sigma^2/2)T + \sigma \tilde W_T}$, with $\tilde W_T \sim N(0,T)$ under $\mathbb{Q}$.

**Therefore**: writing $\tilde W_T = Z\sqrt{T}$ with $Z \sim N(0,1)$,

$$\mathbb{Q}(S_T \gt K) = \mathbb{Q}\left(Z \gt \frac{\ln(K/S_0) - (r-\sigma^2/2)T}{\sigma \sqrt{T}}\right) = \Phi(d_2),$$

where $d_2 = \dfrac{\ln(S_0/K) + (r-\sigma^2/2)T}{\sigma\sqrt{T}}$.

**Using normal distribution**: This can be computed using the standard normal CDF.

**Worked Example**: Price a binary option on AAPL

**Given**:
- Current price: $S_0 = USD 150$
- Strike: $K = USD 160$
- Time to expiration: $T = 0.25$ years (3 months)
- Risk-free rate: $r = 5\\%$ per year
- Volatility: $\sigma = 30\\%$ per year

**Solution**:

**Step 1**: Under risk-neutral measure, $S_T = 150 e^{(0.05 - 0.09/2) \cdot 0.25 + 0.3\sqrt{0.25} Z}$ where $Z \sim N(0,1)$

**Step 2**: We need $\mathbb{Q}(S_T \gt 160)$:

$$S_T \gt 160 \iff 150 e^{0.00125 + 0.15 Z} \gt 160 \iff e^{0.00125 + 0.15 Z} \gt \frac{160}{150}$$

$$\iff 0.00125 + 0.15 Z \gt \ln(16/15) \iff Z \gt \frac{\ln(16/15) - 0.00125}{0.15}$$

**Step 3**: Calculate:

$$d_2 = \frac{\ln(150/160) + (0.05 - 0.045) \cdot 0.25}{0.15} \approx -0.422$$

**Step 4**: Therefore:

$$\mathbb{Q}(S_T \gt 160) = \Phi(d_2) = \Phi(-0.422) \approx 0.337$$

**Step 5**: Option price:

$$V_0 = e^{-0.05 \cdot 0.25} \cdot 0.337 \approx 0.333$$

The binary option costs about **33.3 cents** per dollar of payoff. This means the market assigns about 33.7% probability (under the risk-neutral measure) that AAPL will be above $USD 160$ in 3 months.

### Example: Forward Contract Pricing

**Forward contract**: Agree to buy asset at price $F$ at time $T$.

**Fair price**: $F$ such that the contract has zero value today.

**Using martingale property**: $S_0 = e^{-rT} E_{\mathbb{Q}}[S_T]$

**Under risk-neutral measure**: $E_{\mathbb{Q}}[S_T] = S_0 e^{rT}$

**Therefore**: $F = S_0 e^{rT}$

**Financial interpretation**: The forward price equals the current price plus the cost of carry (interest).

### The Big Picture

**No-arbitrage ⟺ Martingale measure exists**: This is the First Fundamental Theorem of Asset Pricing (Chapter 15).

**Pricing = Taking conditional expectations under $\mathbb{Q}$**: This is the heart of modern quantitative finance.

**Risk-neutral pricing**: Transform the problem from "what's the expected payoff under the real world" to "what's the expected payoff under a risk-neutral world where prices are martingales."

---

### The Central Message

Martingales capture the essence of "fairness" in financial markets. Every major concept in this chapter connects to practice:

1. **Fair game → No arbitrage**: If markets are efficient, prices should be martingales (under the right measure)
2. **Martingale transform → Self-financing strategies**: Trading strategies preserve the martingale property
3. **Optional stopping → American options**: Exercise decisions are optimal stopping problems
4. **Risk-neutral measure → Option pricing**: Transform any pricing problem into a martingale expectation

> **💡 The Big Picture**  
> Everything in modern quantitative finance rests on this foundation. When you price a derivative, you're computing a martingale expectation. When you hedge a portfolio, you're creating a martingale. When you manage risk, you're bounding martingale fluctuations.

Master these concepts, and you'll have the key to understanding not just option pricing, but the entire mathematical framework of modern finance.

### Looking Forward

The concepts in this chapter form the mathematical foundation for everything that follows. In the next chapters, you'll see how martingales connect to:

- **Chapter 7**: Brownian motion is a continuous martingale with special properties called *quadratic variation* - we'll explore this in detail
- **Chapter 8-9**: Stochastic integrals and Itô's lemma, which generalize the martingale transform to continuous time
- **Chapter 14-15**: Change of measure and the Girsanov theorem, which show how to construct the risk-neutral measure
- **Chapter 16**: Feynman-Kac formula, connecting martingales to PDEs
- **Chapter 30 (Foundations Reference)**: Advanced topics like local martingales, martingale convergence theorems, and the martingale representation theorem

For now, focus on mastering the core ideas: martingales as fair games, optional stopping, and the connection to pricing. These intuitions will carry you through the rest of the book.

---

## Summary

**Key Takeaways**:

✅ **Martingales are fair games** - no systematic advantage  
✅ **Optional stopping works under boundedness conditions**  
✅ **Risk-neutral pricing uses martingale measures**  
✅ **No-arbitrage ⟺ martingale measure exists**  
✅ **Pricing = conditional expectations under $\mathbb{Q}$**

**Next**: [Chapter 7: Brownian Motion & Path Properties →](ch07_brownian_motion_path_properties.md)

**Chapter Outline**: [Complete Chapter Outline →](CHAPTER_OUTLINE.md)

---

<a id="quick-reference-card-chapter-6-martingales-fair-games"></a>
## 📋 Quick Reference Card — Chapter 6: Martingales & Fair Games

### 🎯 Five Must-Knows

1. **Martingale Property**: $\mathbb{E}[M_t | F_s] = M_s$ for $s \lt t$  
   "Fair game"; expected future value equals current value given past → See [§6.1](#section-6-1-martingale-definition-and-examples)

2. **Brownian Motion is a Martingale**: $W_t$ satisfies $\mathbb{E}[W_t \mid F_s] = W_s$  
   Fundamental martingale (Example 2 in §6.1); the compensated quadratic $W_t^2 - t$ is also a martingale (Example 2.5) → See [§6.1](#section-6-1-martingale-definition-and-examples)

3. **Doob's Martingale Inequality**: $\mathbb{P}(\max_{0 \leq t \leq T} |M_t| \gt \lambda) \leq \frac{\mathbb{E}[|M_T|^2]}{\lambda^2}$  
   Bounds probability of large excursions; used for convergence proofs → See [§6.2](#martingale-inequalities)

4. **Optional Stopping Theorem**: For bounded stopping time $\tau$, $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$  
   Martingale property extends to random times (with conditions); no arbitrage in fair games → See [§6.3](#section-6-3-optional-stopping-theorem)

5. **Martingale Convergence**: Bounded martingales converge a.s. to integrable r.v.  
   Ensures long-run behavior is well-defined; key for Radon-Nikodym (covered in later chapters)

---

### ⚠️ Three Common Pitfalls

1. **Assuming all martingales are continuous**: Compensated Poisson $(N_t - \lambda t)$ is martingale with jumps  
   → **Fix**: Martingale property is about conditional expectation, not path regularity

2. **Applying optional stopping without checking conditions**: Need at least one of: bounded $\tau$, uniformly integrable $M$, or bounded increments + $\mathbb{E}[\tau] \lt \infty$  
   → **Fix**: Verify *one* of those sufficient conditions before concluding $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$ (boundedness of $\tau$ alone is the easiest to check)

3. **Confusing martingale vs local martingale**: Local martingales satisfy property on stopped processes  
   → **Fix**: Stochastic exponential can be strict local martingale (not a true martingale)

---

### 💡 Three Interview Questions

1. **What is a martingale and give an example?**  
   **Answer**: A martingale $M_t$ satisfies $\mathbb{E}[M_t | F_s] = M_s$ for $s \lt t$ (conditional expectation of future equals present). Brownian motion $W_t$ is the canonical example; also $W_t^2 - t$ is a martingale.

2. **State the optional stopping theorem and its key conditions.**  
   **Answer**: For stopping time $\tau$ and martingale $M_t$, $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$ holds under any of: (i) $\tau$ bounded; (ii) $M$ uniformly integrable; or (iii) discrete time with bounded increments and $\mathbb{E}[\tau] \lt \infty$. Without these, theorem fails — the doubling strategy in a casino satisfies $\mathbb{E}[\tau] \lt \infty$ but has unbounded increments, so $\mathbb{E}[M_\tau] \ne \mathbb{E}[M_0]$.

3. **Why is Brownian motion squared minus time a martingale?**  
   **Answer**: By Itô's lemma, $d(W_t^2) = 2W_t dW_t + dt$. The drift term cancels when we compute $W_t^2 - t$, leaving only $\int 2W_s dW_s$, which is a martingale (stochastic integral w.r.t. Brownian motion).

---

### ✓ Two Production Checks

1. **Martingale Property Verification**: For discretized process, check $\mathbb{E}[M_{t+\Delta} | F_t] \approx M_t$  
   Large deviations indicate incorrect drift or simulation error

2. **Optional Stopping Validity**: Before applying the theorem, verify **one** of: (i) $\tau$ bounded a.s.; (ii) $M$ uniformly integrable; or (iii) bounded increments + $\mathbb{E}[\tau] \lt \infty$. Note: $\mathbb{E}[\tau] \lt \infty$ alone is **not** sufficient (doubling strategy is the counter-example).  
   Violations lead to incorrect arbitrage-free pricing

---

### 🔗 Related Chapters

- [Ch 4: Conditional Expectation](ch04_random_variables_conditional_expectation.md) — Defines $\mathbb{E}[\cdot | F_s]$ used in martingale property
- [Ch 7: Brownian Motion](ch07_brownian_motion_path_properties.md) — Brownian motion is the fundamental continuous martingale
- [Ch 15: Risk-Neutral Pricing](ch15_risk_neutral_pricing_fundamental_theorems.md) — Uses martingale property for arbitrage-free pricing

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Lawler, *Stochastic Calculus: An Introduction* — conditional expectation and martingales; core examples and intuition.
- Duffie, *Dynamic Asset Pricing Theory* — martingales as the language of no-arbitrage pricing; Doob–Meyer decomposition in asset-pricing settings.
- *Introduction to Stochastic Calculus with Applications* — Doob–Meyer decomposition and compensators; martingale tools used in finance.
- *Stochastic Calculus: An Introduction Through Theory and Exercises* — discrete-time martingale tools and the bridge to continuous-time results.

---

## Exercises

### Warm-up Problems

**Exercise 6.1 (Linearity)**: Show that if $M$ and $N$ are martingales, then $aM + bN$ is also a martingale for any constants $a, b$.  
*Hint: Use linearity of conditional expectation from Chapter 4.*

**Exercise 6.2 (Random Walk Variance)**: Let $X_1, X_2, \ldots$ be independent random variables with $\mathbb{E}[X_i] = 0$ and $\text{Var}(X_i) = \sigma_i^2$ for all $i$. Show that $M_n = \sum_{i=1}^n X_i$ is a martingale and compute $\text{Var}(M_n)$.  
*Connection: This generalizes Example 1 (Simple Random Walk) from Section 6.1.*

**Exercise 6.3 (Higher Moments)**: For a symmetric random walk $M_n$ starting at 0, compute $\mathbb{E}[M_n^2]$ and $\mathbb{E}[M_n^4]$. What do these tell us about the behavior of the random walk?  
Hint: Use independence of increments and the fact that $\mathbb{E}[X_i] = 0$, $\mathbb{E}[X_i^2] = 1$.

**Exercise 6.4 (Fair Game Intuition)**: A coin flip pays $USD 1$ if heads and $-USD 1$ if tails, with equal probability. You start with $USD 100$ and play 50 times. What is your expected wealth after 50 flips? What about after 100 flips? Explain how this demonstrates the martingale property.  
*Connection: This is the numerical example from Section 6.1.*

### Conceptual Problems

**Exercise 6.5 (Sub/Super-martingales)**: Explain the difference between a martingale, sub-martingale, and super-martingale. For each type, give a financial example and explain when you would want to hold that position.  
*Connection: Section 6.1 covers the three types and their financial interpretations.*

**Exercise 6.6 (Doubling Strategy)**: Explain why the doubling strategy in gambling violates the conditions of the optional stopping theorem. What would happen if a casino allowed unlimited betting? Use the numerical example from Section 6.3 (starting with $USD 1,000$) to illustrate.  
*Connection: Section 6.3 explains why this "sure win" strategy fails.*

**Exercise 6.7 (Doob's Decomposition)**: Explain Doob's Decomposition Theorem in your own words. Why is it useful to separate a process into a martingale part and a predictable part? Give a financial example where this decomposition helps understand market behavior.  
*Connection: Section 6.1 discusses this theorem after sub/super-martingales.*

**Exercise 6.8 (Risk-Neutral Measure Necessity)**: Why do we need the risk-neutral measure for option pricing? Why can't we just use the physical measure? What would happen if we tried to price options using the physical measure?  
*Connection: Section 6.4 explains the fundamental role of the risk-neutral measure.*

**Exercise 6.9 (Dividends and Martingales)**: Consider a stock that pays dividends at rate $q$. Under what conditions is the discounted stock price $e^{-(r-q)t} S_t$ a martingale under the risk-neutral measure? Why does the dividend yield affect the discounting rate?  
*Hint: Think about how dividends affect the growth rate of the stock price.*

### Mathematical Problems

**Exercise 6.10 (Martingale Transform)**: Let $M$ be a martingale and $H$ be a predictable process. Show that the martingale transform $(H \cdot M)$ is also a martingale. What does this tell us about trading strategies?  
*Connection: Section 6.2 covers the martingale transform and self-financing strategies.*

**Exercise 6.11 (Compensated Poisson Process)**: Let $N_t$ be a Poisson process with rate $\lambda = 2$ per hour. Show that $M_t = N_t - 2t$ is a martingale. Compute $\mathbb{E}[M_3]$ and $\mathbb{E}[M_3^2]$.  
*Connection: Example 3 in Section 6.1 covers the compensated Poisson process.*

**Exercise 6.12 (Quadratic Martingale)**: Let $M_t = W_t^2 - t$ where $W_t$ is Brownian motion. 
(a) Verify that $M_t$ is a martingale by computing $\mathbb{E}[M_t | F_s]$ for $s \lt t$.  
(b) Find $\text{Var}(M_t)$.  
(c) Why does the adjustment term $-t$ make this a martingale?  
*Connection: Example 2.5 in Section 6.1 works through this verification.*

**Exercise 6.13 (Exponential Martingale)**: Let $M_t = \exp(\sigma W_t - \sigma^2 t/2)$ where $W_t$ is Brownian motion.  
(a) Show that $M_t$ is a martingale.  
(b) Find $\mathbb{E}[M_t]$ and explain why this equals 1.  
(c) What is the financial significance of this martingale?  
*Connection: Example 4 in Section 6.1 - this is the Radon-Nikodym derivative for measure change.*

**Exercise 6.14 (Stopped Martingale)**: Let $M_n$ be a martingale and $\tau = \inf\\{n : |M_n| \geq 10\\}$ be a stopping time. Show that $M_n^{\tau} = M_{n \wedge \tau}$ is also a martingale.  
*Connection: Section 6.2 discusses stopped martingales.*

**Exercise 6.15 (Doob's Maximal Inequality Application)**: Let $M_t$ be a martingale with $\mathbb{E}[|M_T|] = 100$. Use Doob's maximal inequality to bound $\mathbb{P}(\max_{0 \leq t \leq T} M_t \geq 500)$.  
*Connection: Section 6.2 covers Doob's inequalities with a concrete portfolio example.*

### Financial Applications

**Exercise 6.16 (Discounted Stock Price Martingale)**: Consider a stock price $S_t$ following geometric Brownian motion under the risk-neutral measure:

$$dS_t = r S_t dt + \sigma S_t dW_t$$

(a) Show that $e^{-rt} S_t$ is a martingale.  
(b) What does this tell us about $E_{\mathbb{Q}}[S_T]$?  
(c) What does this mean for option pricing?  
*Connection: Example 5 in Section 6.1 covers this crucial martingale.*

**Exercise 6.17 (Binary Option Pricing - AAPL)**: Reproduce the binary option calculation from Section 6.4, but now for:
- Current price: $S_0 = USD 180$  
- Strike: $K = USD 175$  
- Time to expiration: $T = 0.5$ years  
- Risk-free rate: $r = 4\\%$  
- Volatility: $\sigma = 25\\%$  

What is the probability (under $\mathbb{Q}$) that the option finishes in-the-money? What is the option price?  
*Connection: Section 6.4 works through the detailed calculation for different parameters.*

**Exercise 6.18 (Forward Contract Pricing)**: A forward contract on a stock with dividend yield $q = 3\\%$ has payoff $S_T - F$ at time $T = 1$ year. The current stock price is $S_0 = USD 100$ and $r = 5\\%$.  
(a) Find the fair forward price $F$ using martingale methods.  
(b) How does the dividend yield affect the forward price?  
(c) What would $F$ be if $q = 0$?  
*Connection: Section 6.4 covers forward pricing using martingale property.*

**Exercise 6.19 (Martingale Pricing Formula)**: Consider a derivative that pays $g(S_T) = S_T^2$ at time $T$.  
(a) Write down the martingale pricing formula for this derivative.  
(b) Under the risk-neutral measure, $S_T = S_0 e^{(r-\sigma^2/2)T + \sigma \sqrt{T} Z}$ where $Z \sim N(0,1)$. Compute the expected payoff $E_{\mathbb{Q}}[S_T^2]$.  
(c) What is the fair price of this derivative?  
*Hint: Use the moment-generating function of the normal distribution.*

**Exercise 6.20 (Put-Call Parity via Martingales)**: Use martingale pricing to derive put-call parity: $C - P = S_0 - Ke^{-rT}$ where $C$ is a call price and $P$ is a put price with the same strike $K$ and expiration $T$.  
Hint: Consider the payoff $(S_T - K) = \max(S_T - K, 0) - \max(K - S_T, 0)$ and take expectations under $\mathbb{Q}$.

### Advanced Problems

**Exercise 6.21 (Gambler's Ruin with Unequal Probabilities)**: Modify the gambler's ruin problem so that the probability of winning each bet is $p \neq 1/2$. Start with capital $k$ and target $N$.  
(a) Let $r = \frac{1-p}{p}$. Show that $Y_n = r^{M_n}$ is a martingale, where $M_n$ is your wealth after $n$ bets.  
(b) Use optional stopping to find the probability of reaching $N$ before going broke.  
(c) What happens as $p \to 1/2$? Does this match the result from Section 6.3?  
*Connection: This generalizes Example 2 from Section 6.3.*

**Exercise 6.22 (Optional Stopping Conditions)**: Let $M$ be a martingale and $\tau$ be a stopping time.  
(a) Prove the optional stopping theorem for the case where $\tau$ is bounded: $\tau \leq T$ a.s.  
(b) Give an example where $\tau$ is unbounded and $\mathbb{E}[M_{\tau}] \neq \mathbb{E}[M_0]$.  
(c) Why do we need conditions on $\tau$ or $M$ for optional stopping to work?  
*Connection: Section 6.3 states the theorem and proves Condition 1.*

**Exercise 6.23 (Brownian Motion Hitting Time)**: For Brownian motion $W_t$ starting at 0, define $\tau_a = \inf\\{t : W_t = a\\}$ for $a \gt 0$.  
(a) Use the exponential martingale $M_t = \exp(\theta W_t - \theta^2 t/2)$ to find $\mathbb{E}[e^{-\lambda \tau_a}]$ for $\lambda \gt 0$.  
(b) By taking $\lambda \to 0$, show that $\mathbb{P}(\tau_a \lt \infty) = 1$.  
(c) Can you find $\mathbb{E}[\tau_a]$? Why or why not?  
*Connection: Example 3 in Section 6.3 works through this calculation.*

**Exercise 6.24 (Drift Removal)**: Consider a process $X_t = \mu t + \sigma W_t$ where $W_t$ is Brownian motion.  
(a) Find the value of $\mu$ that makes $X_t$ a martingale.  
(b) For general $\mu \neq 0$, apply Doob's Decomposition to $X_t$. What are the martingale and predictable parts?  
(c) What is the financial interpretation of this result?  
*Connection: Doob's Decomposition in Section 6.1.*

**Exercise 6.25 (Continuous-Time Martingale Transform)**: Let $M_t = \int_0^t H_s dW_s$ where $H_s$ is a predictable process with $\mathbb{E}[\int_0^T H_s^2 ds] \lt \infty$.  
(a) Explain why $M_t$ should be a martingale (intuition from discrete case).  
(b) This is the continuous-time version of the martingale transform. What does it represent financially?  
(c) Why do we need the condition $\mathbb{E}[\int_0^T H_s^2 ds] \lt \infty$?  
*Connection: Section 6.2 covers the discrete martingale transform; this previews Chapter 8.*

**Exercise 6.26 (Jensen's Inequality for Martingales)**: Let $M$ be a martingale and $f$ be a convex function.  
(a) Show that $f(M)$ is a sub-martingale.  
(b) Use this to show that $|M|^p$ is a sub-martingale for $p \geq 1$.  
(c) What is the financial interpretation? Why is convexity important?  
*Hint: Use Jensen's inequality for conditional expectations from Chapter 4.*

### Computational Problems

**Exercise 6.27 (Simulate Random Walk)**: Simulate a symmetric random walk for 1000 steps starting at 0.  
(a) Plot 5 sample paths on the same graph.  
(b) Compute the sample mean at times $n = 100, 500, 1000$ and verify it's close to 0.  
(c) Compute the sample variance at these times and verify it grows linearly with $n$.  
*Connection: Example 1 in Section 6.1 introduces the random walk.*

**Exercise 6.28 (Gambler's Ruin Simulation)**: Implement the gambler's ruin problem with $N = 100$.  
(a) For $k \in \\{10, 25, 50, 75, 90\\}$, simulate 10,000 games and estimate $\mathbb{P}(\text{success})$.  
(b) Plot your estimates against the theoretical probability $k/N$ from Section 6.3.  
(c) For $k = 50$, estimate $\mathbb{E}[\tau]$ and compare with the theoretical value $k(N-k) = 2500$.  
*Connection: Section 6.3, Example 2 derives these formulas.*

**Exercise 6.29 (Exponential Martingale Paths)**: Simulate the exponential martingale $M_t = \exp(W_t - t/2)$ for $t \in [0, 10]$.  
(a) Generate and plot 20 sample paths.  
(b) Verify that $\mathbb{E}[M_t] \approx 1$ for various $t$ by computing sample means.  
(c) What happens to typical paths as $t \to \infty$? Does this match $\mathbb{E}[M_t] = 1$?  
*Connection: Example 4 in Section 6.1 proves this is a martingale.*

**Exercise 6.30 (Discounted Stock Price Martingale)**: Simulate a stock price following geometric Brownian motion under $\mathbb{Q}$:

$$dS_t = r S_t dt + \sigma S_t dW_t$$

with $S_0 = 100$, $r = 0.05$, $\sigma = 0.2$, $T = 1$.  
(a) Generate 10,000 paths and compute $\mathbb{E}[e^{-rT} S_T]$. Compare with $S_0$.  
(b) Verify the martingale property: pick $s = 0.5$ and compute $\mathbb{E}[e^{-rT} S_T | S_s]$ for various values of $S_s$.  
*Connection: Example 5 in Section 6.1.*

**Exercise 6.31 (Binary Option Monte Carlo)**: Use Monte Carlo to price the binary option from Section 6.4:
- $S_0 = 150$, $K = 160$, $T = 0.25$, $r = 0.05$, $\sigma = 0.30$  

(a) Generate 100,000 paths and estimate $\mathbb{Q}(S_T \gt K)$.  
(b) Compute the option price and compare with the analytical value $\approx USD 0.333$ (the binary call price computed in Section 6.4).  
(c) Compute a 95% confidence interval for your estimate.  
*Connection: Section 6.4 works through the analytical calculation.*

**Exercise 6.32 (Doob's Maximal Inequality Empirical Test)**: For a symmetric random walk $M_n$:  
(a) Simulate 10,000 paths of length $n = 1000$.  
(b) For each path, compute $\max_{0 \leq k \leq 1000} M_k$.  
(c) Estimate $\mathbb{P}(\max M_k \geq 30)$ and compare with Doob's bound from Section 6.2.  
(d) Is the bound tight? Why or why not?  
*Connection: Section 6.2 covers Doob's maximal inequality.*

### Real-World Applications

**Exercise 6.33 (Hedging Strategy)**: A portfolio manager holds 1000 shares of AAPL at $USD 150$ per share and wants to hedge using a risk-free bond paying $r = 5\\%$.  
(a) Under the risk-neutral measure, what is the expected value of the portfolio in 1 year?  
(b) Show that the discounted portfolio value is a martingale.  
(c) If the manager sells 500 shares, how does this affect the martingale property?  
*Connection: Section 6.2 discusses self-financing strategies and martingale preservation.*

**Exercise 6.34 (Market Efficiency Test)**: A quant trader tests whether a stock follows a martingale by checking if returns are unpredictable.  
(a) If daily log-returns are independent with mean 0, is the log-price a martingale?  
(b) What would violate the martingale property? Give three specific examples.  
(c) If you find a violation, what does this suggest about market efficiency?  
*Connection: Section 6.1 links martingales to the efficient market hypothesis.*

**Exercise 6.35 (Algorithmic Trading)**: An algorithmic trading system needs to classify processes as martingale, sub-martingale, or super-martingale.  
(a) The system observes a stock price drifting up 0.1% per day on average. What type is this under the physical measure?  
(b) After changing to the risk-neutral measure, what type should it be?  
(c) If the system finds a super-martingale under $\mathbb{Q}$, what arbitrage opportunity exists?  
*Connection: Section 6.1 covers the three types and their financial interpretations.*

**Exercise 6.36 (Market Making)**: A market maker provides liquidity by buying at bid and selling at ask.  
(a) If the mid-price follows a martingale, what is the market maker's expected profit per trade from price movements?  
(b) Where does the market maker's actual profit come from?  
(c) What happens if the mid-price is a super-martingale (declining trend)?  
*Connection: Martingale property means zero expected profit from directional bets.*

**Exercise 6.37 (Stop-Loss Strategy)**: A trader uses a stop-loss at $USD 90$ on a stock currently at $USD 100$.  
(a) Model this as an optimal stopping problem. What is the stopping time $\tau$?  
(b) If the stock follows a martingale under $\mathbb{Q}$, what can you say about $\mathbb{E}[S_{\tau}]$?  
(c) Can the trader guarantee limiting losses using this strategy? Why or why not?  
*Connection: Section 6.3 covers stopping times and optional stopping theorem.*

### Challenge Problems

**Exercise 6.38 (Transaction Costs Break Martingales)**: Consider a market where each trade incurs a cost of $c\\%$ of the transaction value.  
(a) If the underlying stock price $S_t$ is a martingale, show that the value of a trading strategy (after transaction costs) is typically a super-martingale.  
(b) Under what conditions could a self-financing strategy remain a martingale?  
(c) How does this relate to market efficiency in real markets?  
*Hint: The transaction costs create a systematic downward drift in portfolio value.*

**Exercise 6.39 (Incomplete Markets)**: In an incomplete market, there may be multiple equivalent martingale measures.  
(a) Give an example of an incomplete market (e.g., stock with jumps, no jump assets).  
(b) How would multiple martingale measures affect option pricing?  
(c) What is the range of no-arbitrage prices for a derivative in this market?  
*Connection: This previews Chapter 19 (jump-diffusion models, where market incompleteness arises) and Chapter 15 (FTAP).*

**Exercise 6.40 (General Optional Stopping)**: Let $(M_n)$ be a discrete-time martingale (indexed by $n \ge 0$) and $\tau$ a stopping time. Prove that if $\mathbb{E}[\tau] \lt \infty$ and $|M_{n+1} - M_n| \leq K$ for all $n \ge 0$, then $\mathbb{E}[M_{\tau}] = \mathbb{E}[M_0]$.  
Hint: Use the bounded increments to control $|M_\tau - M_0| \le K\tau$ and apply the dominated convergence theorem to $M_{n \wedge \tau} \to M_\tau$.  
*Connection: This is Condition 3 of the optional stopping theorem from Section 6.3.*

**Exercise 6.41 (Martingale Convergence)**: Let $(M_n)$ be a martingale with $\sup_n \mathbb{E}[|M_n|] \lt \infty$.  
(a) Show that $\mathbb{P}(\max_{k \leq n} |M_k| \geq \lambda) \leq \dfrac{\mathbb{E}[|M_n|]}{\lambda}$ for $\lambda \gt 0$ (Doob's maximal inequality applied to the submartingale $|M_k|$).  
(b) Use this — combined with an upcrossing argument — to argue that $M_n$ converges almost surely as $n \to \infty$.  
(c) Does $M_n$ converge in $L^1$? Give conditions.  
*Note: This is the martingale convergence theorem, a powerful result revisited in Chapter 30.*

**Exercise 6.42 (Likelihood Ratio as Martingale)**: Let $X_1, X_2, \ldots$ be i.i.d. with density $f$ under $\mathbb{P}$ and density $g$ under $\mathbb{Q}$, where both measures agree on $F_0$.  
(a) Define $L_n = \prod_{i=1}^n \frac{g(X_i)}{f(X_i)}$. Show that $(L_n, F_n)$ is a martingale under $\mathbb{P}$.  
(b) What is the connection to the Radon-Nikodym derivative?  
(c) How does this relate to the exponential martingale from Section 6.1?  
*Connection: This extends Example 4 (exponential martingale) to general measure changes.*

**Exercise 6.43 (Optimal Stopping with Cost)**: Consider the gambler's ruin problem but with a cost $c \gt 0$ per time period.  
(a) Write down the value function for this optimal stopping problem.  
(b) Show that the value function satisfies a recursive equation.  
(c) How does the cost affect the optimal strategy compared to the no-cost case?  
*Extension: This connects to American option pricing with dividends in Chapter 13.*

---
## Solutions

**Note**: Solutions to all exercises are available in [Chapter 6 Solutions →](../solutions/ch06_solutions_a.md)
