# Chapter 2: Probability Distributions & Statistical Inference

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 1](ch01_calculus_review_functions.md) | [Ch 3 →](ch03_measure_theory_probability_spaces.md) | [💡 Solutions](../solutions/ch02_solutions_a.md)

**⏱️ Reading Time**: 4-6 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (distributions require careful understanding)
- Mathematical: ⭐⭐⭐☆☆ (integration, likelihood theory)
- Implementation: ⭐⭐☆☆☆ (standard statistical computations)
- Production: ⭐⭐⭐☆☆ (parameter estimation can be tricky)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Statistical foundations for modeling and research methodology
- **Quant Trader**: Important - Understanding returns distribution and risk measures critical
- **Quant Developer**: Important - Implementing statistical estimators and data pipelines
- **Model Risk**: Essential - Validating distributional assumptions and parameter estimates

**Prerequisites**: 
- Ch 1: Calculus Review (continuous functions, limits, derivatives)
- Basic probability theory and integration

**After this chapter, you can claim on your CV**:
- "Implemented maximum likelihood estimators for financial time series parameter estimation"
- "Calculated historical volatility and distributional statistics for asset returns using statistical inference"

---

## Table of Contents
- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Chapter Overview](#chapter-overview)
- [Section 2.1: The Normal Distribution](#section-2-1-the-normal-distribution)
- [Section 2.2: The Lognormal Distribution](#section-2-2-the-lognormal-distribution)
- [Section 2.3: Exponential and Poisson Distributions](#section-2-3-exponential-and-poisson-distributions)
- [Section 2.4: Maximum Likelihood Estimation](#section-2-4-maximum-likelihood-estimation)
- [Section 2.5: Historical Volatility & Time Series Basics](#section-2-5-historical-volatility-time-series-basics)
- [Summary](#summary)
- [📋 Quick Reference Card](#quick-reference-card-chapter-2-probability-distrib)
- [Exercises](#exercises)
- [Solutions](#solutions)

---

## Fast Path (10 minutes)

If you’re moving quickly, focus on these “must-know” ideas first (then use the **📋 Quick Reference Card** near the end to lock in formulas and pitfalls):

- **Prices vs returns**: prices must stay positive ⇒ lognormal is natural; log-returns are often modeled as normal.
- **Drift vs volatility**: $\mu$ is hard to estimate and unstable; for options and short horizons, **$\sigma$ dominates** practical decisions.
- **Poisson + exponential**: Poisson counts events; exponential models waiting times between events (memoryless).
- **MLE**: maximize the log-likelihood; know closed-form MLEs for normal, exponential, Poisson.
- **Historical volatility**: know sample vol vs annualization, and why volatility is time-varying (rolling vs EWMA).

---

## Chapter Overview

Welcome to the statistical foundation of quantitative finance! This chapter introduces the key probability distributions that appear throughout finance and the statistical methods needed to estimate their parameters from market data.

**Why does this matter?** Every financial model relies on assumptions about how prices, returns, or other quantities are distributed. Understanding these distributions and how to estimate them from data is fundamental to:
- Option pricing (Black-Scholes assumes lognormal prices)
- Risk management (VaR calculations use distributional assumptions)
- Portfolio optimization (mean-variance analysis requires variance estimates)
- Model calibration (fitting models to market data)

**The Central Story**: This chapter builds the statistical toolkit you'll use throughout the book. We start with the normal distribution (the most important distribution in finance), then see how it connects to the lognormal distribution (the right model for stock prices). We then explore distributions for modeling jumps and rare events, before learning how to estimate parameters from real market data.

## Section 2.1: The Normal Distribution

### The Problem (Motivation)

The normal (Gaussian) distribution is arguably the most important distribution in all of finance. But why? And more importantly, when is it appropriate to use it?

Consider this: You're analyzing daily returns of the S&P 500. You want to calculate the probability that tomorrow's return will exceed 2%. What distribution should you assume? The choice has real consequences:
- For risk management (VaR calculations)
- For option pricing (Black-Scholes assumes normal log-returns)
- For portfolio optimization (mean-variance analysis)

**The fundamental question**: Why is the normal distribution so central to finance, and what are its limitations?

### The Intuition (Before Math)

The normal distribution has the famous "bell curve" shape. Think of it as describing outcomes that result from many small, independent random effects adding up. 

**What we're trying to capture**:
- Symmetric distribution around the mean
- Most values cluster near the center
- Extreme values are rare but possible
- Completely characterized by just two parameters: mean and variance

**Visual aid**: The classic bell curve - imagine plotting heights of people, test scores, or daily stock returns. They all tend to follow this shape (though financial returns have "fatter tails" than pure normal).

**Real-world intuition**: If you flip 100 coins and count heads, the result will be approximately normal. Similarly, if stock returns are driven by many small pieces of news, they might be approximately normal.

### The Mathematics (Formal Treatment)

**Definition (Normal Distribution)**: A random variable $X$ follows a **normal distribution** with parameters $\mu$ (mean) and $\sigma^2$ (variance), denoted $X \sim N(\mu, \sigma^2)$, if it has probability density function:

$$f(x) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right),   x \in \mathbb{R}$$

**Standard Normal Distribution**: When $\mu = 0$ and $\sigma^2 = 1$, we get the **standard normal** $Z \sim N(0, 1)$:

$$\phi(z) = \frac{1}{\sqrt{2\pi}} e^{-z^2/2}$$

The cumulative distribution function (CDF) is:

$$\Phi(z) = P(Z \leq z) = \int_{-\infty}^z \phi(u)   du$$

**Key Transformation**: Any normal variable can be standardized:

$$Z = \frac{X - \mu}{\sigma} \sim N(0, 1)$$

This means: $P(X \leq x) = \Phi\left(\frac{x-\mu}{\sigma}\right)$

#### Properties of the Normal Distribution

**1. Moment Generating Function (MGF)**:

$$M_X(t) = E[e^{tX}] = \exp\left(\mu t + \frac{\sigma^2 t^2}{2}\right)$$

This is incredibly powerful: **when the MGF exists on an open interval around 0**, it uniquely determines the distribution. (Unlike the MGF, the characteristic function always exists.)

**2. Moments**:
- Mean: $E[X] = \mu$
- Variance: $\mathrm{Var}(X) = \sigma^2$
- Skewness: 0 (symmetric)
- Kurtosis: 3 (excess kurtosis = 0)

**3. Linear Combinations** (Reproductive Property):
If $X_i \sim N(\mu_i, \sigma_i^2)$ independently, then:

$$\sum_{i=1}^n a_i X_i \sim N\left(\sum_{i=1}^n a_i \mu_i, \sum_{i=1}^n a_i^2 \sigma_i^2\right)$$

**4. The 68-95-99.7 Rule** (Empirical Rule):
- 68% of values within $\mu \pm \sigma$
- 95% of values within $\mu \pm 2\sigma$
- 99.7% of values within $\mu \pm 3\sigma$

**5. Quantiles** (Important for VaR):
- $\Phi^{-1}(0.95) \approx 1.645$ (95th percentile)
- $\Phi^{-1}(0.99) \approx 2.326$ (99th percentile)
- $\Phi^{-1}(0.05) \approx -1.645$ (5th percentile)

#### Central Limit Theorem

**Why the normal is everywhere**: The Central Limit Theorem states that the sum (or average) of many independent random variables tends to be normally distributed, regardless of the original distribution.

**Theorem** (Central Limit Theorem): Let $X_1, X_2, \ldots, X_n$ be i.i.d. with mean $\mu$ and variance $\sigma^2$. Then:

$$\frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0, 1)$$

**Financial implication**: If daily returns result from many small pieces of information, they should be approximately normal. But be careful - this assumption breaks down for extreme events!

### Example (Concrete Application)

**Worked Example 2.1**: Value at Risk (VaR) Calculation

Suppose a portfolio has expected daily return $\mu = 0.0005$ (0.05%) and daily volatility $\sigma = 0.015$ (1.5%). Assume returns are normally distributed. Calculate the 1-day VaR at 95% and 99% confidence levels.

**Solution**:

**Step 1**: Identify the distribution. Daily return $R \sim N(0.0005, 0.015^2)$.

**Step 2**: Find the 5th percentile (for 95% VaR). We need $r$ such that $P(R \leq r) = 0.05$.

Standardizing: $P\left(\frac{R - 0.0005}{0.015} \leq \frac{r - 0.0005}{0.015}\right) = 0.05$

So: $\frac{r - 0.0005}{0.015} = \Phi^{-1}(0.05) = -1.645$

Therefore: $r = 0.0005 + 0.015 \times (-1.645) = 0.0005 - 0.0247 = -0.0242$

**95% VaR**: There's a 5% chance of losing more than 2.42% in one day.

**Step 3**: For 99% VaR, use $\Phi^{-1}(0.01) = -2.326$:

$r = 0.0005 + 0.015 \times (-2.326) = 0.0005 - 0.0349 = -0.0344$

**99% VaR**: There's a 1% chance of losing more than 3.44% in one day.

**For a USD 10 million portfolio**:
- 95% VaR = USD 242,000
- 99% VaR = USD 344,000

---

**Worked Example 2.2**: Sum of Normal Returns

If daily returns are i.i.d. $N(0.0005, 0.015^2)$, what's the distribution of the 5-day cumulative return?

**Solution**:

Let $R_i$ be the return on day $i$. The 5-day return is:

$$R_{5-day} = R_1 + R_2 + R_3 + R_4 + R_5$$

By the reproductive property:

$$R_{5-day} \sim N(5 \times 0.0005, 5 \times 0.015^2) = N(0.0025, 0.001125)$$

Standard deviation: $\sqrt{0.001125} \approx 0.0335$

**Key insight**: Volatility scales with $\sqrt{time}$, not linearly! 
- 1-day vol: 1.5%
- 5-day vol: $1.5\\% \times \sqrt{5} \approx 3.35\\%$

This `sqrt(t)` scaling is fundamental to all of stochastic calculus.

---

**Try It Yourself**: 
1. If $X \sim N(100, 225)$ (so $\sigma = 15$), find $P(X \gt 130)$.
2. Portfolio has $\mu = 12\\%$ annual, $\sigma = 20\\%$ annual. Find 95% VaR over 1 year.

### Financial Application

#### Real-World Usage in Finance

**1. Option Pricing**: The Black-Scholes model assumes **log-returns** are normal (so prices are lognormal). This leads directly to the famous pricing formula.

**2. Risk Management**: 
- Value at Risk (VaR) calculations
- Expected Shortfall (CVaR)
- Stress testing scenarios

**3. Portfolio Theory**:
- Mean-variance optimization assumes returns are normal
- Efficient frontier calculations
- CAPM and factor models

**4. Hypothesis Testing**:
- Testing if mean return is significantly different from zero
- Comparing portfolio performance to benchmarks

#### Practical Considerations

**⚠️ The Normal Distribution is NOT Perfect for Finance!**

Real financial returns exhibit:
- **Fat tails**: Extreme events are more common than normal predicts
- **Skewness**: Returns aren't always symmetric
- **Volatility clustering**: High volatility periods persist
- **Jumps**: Sudden large movements (crashes)

**When to use it anyway**:
- For quick calculations and first approximations
- When CLT justifies it (many small effects)
- For liquid markets over short horizons
- When tractability is essential

**When to look for alternatives**:
- Modeling extreme events (use t-distribution, EVT)
- Dealing with options far out-of-the-money
- Crisis periods and tail risk analysis
- Jump risk and discontinuous price movements

#### Numerical Example: Testing Normality

Let's analyze S&P 500 daily returns (2019-2023):

**Sample Statistics**:
- Mean: $\mu = 0.0005$ (0.05% daily)
- Std Dev: $\sigma = 0.0112$ (1.12% daily)
- Skewness: $-0.34$ (slightly left-skewed)
- Excess Kurtosis: $5.12$ (fat tails!)

**Normality Tests**:
- **Jarque-Bera test**: $p \lt 0.001$ → Reject normality
- **Q-Q plot**: Shows deviation in tails
- **Kolmogorov-Smirnov test**: $p \lt 0.01$ → Reject normality

**Conclusion**: Returns are **approximately** normal near the center, but have fatter tails. For 95% VaR we might get away with normal assumption, but for 99% VaR we'd be underestimating risk.

### Common Pitfalls

> **⚠️ Watch out for**:
> 
> 1. **Confusing variance and standard deviation**: $\sigma^2$ vs $\sigma$
> 2. **Applying normal to prices instead of returns**: Prices can't be negative!
> 3. **Ignoring fat tails**: Normal underestimates extreme event probability
> 4. **Wrong time scaling**: $\sigma_T = \sigma_1 \sqrt{T}$, not $\sigma_T = \sigma_1 \cdot T$
> 5. **Assuming independence**: Real returns show autocorrelation in volatility

### Cross-References

**Prerequisites**: 
- Basic probability theory
- Integration and calculus

**Used in**: 
- [Section 2.2](#section-2-2-the-lognormal-distribution) (Lognormal Distribution) - next section
- Chapter 7: Brownian Motion - normally distributed increments
- Chapter 11: Black-Scholes Model - assumes normal log-returns
- Chapter 17: Finite Difference Methods & Advanced Monte Carlo - simulating normal random variables

**See also**: 
- [Section 2.5](#section-2-5-historical-volatility-time-series-basics) - estimating $\sigma$ from data
- Chapter 21: Stochastic Volatility Models - when $\sigma$ itself is random

### Connection to Next Section

The normal distribution is perfect for modeling **changes** in prices (returns), but what about the **prices themselves**? 

Stock prices have important properties:
- ✓ Must be positive (can't have negative prices)
- ✓ Returns are approximately normal
- ✓ Price changes are proportional to current price

This leads us naturally to the **lognormal distribution** - the distribution that arises when log-returns are normal. This is the foundation of the Black-Scholes model and geometric Brownian motion!

---

## Section 2.2: The Lognormal Distribution

### The Problem (Motivation)

Here's a fundamental issue with modeling stock prices: If we assume prices $S(t)$ follow a normal distribution, then there's positive probability that $S(t) \lt 0$. But stock prices can't be negative!

**The insight**: Instead of modeling prices as normal, we model **log-returns** as normal. This automatically ensures prices stay positive and captures the multiplicative nature of returns.

**The fundamental question**: What distribution do prices follow if log-returns are normal? Answer: **Lognormal**.

### The Intuition (Before Math)

Think of the lognormal distribution as "exponential of normal." If you take a normally distributed variable and exponentiate it, you get a lognormal variable.

**What we're trying to capture**:
- Prices that are always positive
- Right-skewed distribution (long right tail)
- Multiplicative returns (not additive)
- Geometric growth with randomness

**Visual aid**: Unlike the symmetric bell curve, the lognormal is skewed right. It starts at zero, has a mode left of the mean, and has a long right tail. Think of income distributions or asset prices.

**Real-world intuition**: If a stock goes up 50% then down 33%, you're back where you started: $1 \times 1.5 \times 0.667 = 1$. This multiplicative structure naturally leads to lognormal distributions.

### The Mathematics (Formal Treatment)

**Definition (Lognormal Distribution)**: A random variable $Y$ follows a **lognormal distribution** if $X = \log Y$ follows a normal distribution. Equivalently, $Y = e^X$ where $X \sim N(\mu, \sigma^2)$.

We write: $Y \sim \text{Lognormal}(\mu, \sigma^2)$

**Probability Density Function**: If $Y \sim \text{Lognormal}(\mu, \sigma^2)$, then:

$$f_Y(y) = \frac{1}{y\sigma\sqrt{2\pi}} \exp\left(-\frac{(\log y - \mu)^2}{2\sigma^2}\right),   y \gt 0$$

**Key Observation**: The density is zero for $y \leq 0$, ensuring prices are positive!

#### Moments of the Lognormal Distribution

This is where it gets interesting! The moments of lognormal are **not** what you might expect:

**Mean**:

$$E[Y] = e^{\mu + \sigma^2/2}$$

**Median**:

$$\text{Median}(Y) = e^\mu$$

**Mode**:

$$\text{Mode}(Y) = e^{\mu - \sigma^2}$$

**Variance**:

$$\mathrm{Var}(Y) = e^{2\mu + \sigma^2}(e^{\sigma^2} - 1)$$

**Standard Deviation**:

$$\mathrm{SD}(Y) = e^{\mu + \sigma^2/2}\sqrt{e^{\sigma^2} - 1}$$

**Moment Generating Function**: The MGF $E[e^{tY}]$ is finite only for $t \le 0$; it diverges for every $t \gt 0$, so it fails to exist on any open neighborhood of zero. (Consequence: the lognormal is not characterized by its moments — distinct distributions can share all integer moments with it.)

**Important Note**: $\mu$ and $\sigma^2$ are **not** the mean and variance of $Y$! They're the mean and variance of $X = \log Y$.

#### Connection to Geometric Brownian Motion

The lognormal distribution naturally arises from the stock price model:

$$dS_t = \mu S_t dt + \sigma S_t dW_t$$

The solution is:

$$S_T = S_0 \exp\left[\left(\mu - \frac{\sigma^2}{2}\right)T + \sigma W_T\right]$$

Since $W_T \sim N(0, T)$, we have:

$$\log\left(\frac{S_T}{S_0}\right) \sim N\left[\left(\mu - \frac{\sigma^2}{2}\right)T, \sigma^2 T\right]$$

Therefore $S_T$ is lognormally distributed!

#### Why the Mu-Minus-Sigma-Squared-Over-Two Correction?

This mysterious correction term appears because of **Jensen's inequality**. For a convex function (like exponential):

$$E[e^X] \gt e^{E[X]}$$

The correction $-\sigma^2/2$ ensures that the expected growth rate matches the drift $\mu$. This is our first glimpse of Itô's lemma!

### Example (Concrete Application)

**Worked Example 2.3**: Stock Price Distribution

A stock is currently at $S_0 = 100$. Assume it follows geometric Brownian motion with drift $\mu = 0.10$ (10% per year) and volatility $\sigma = 0.20$ (20% per year). Find the distribution of $S_1$ (price after 1 year) and calculate:
a) $E[S_1]$
b) $P(S_1 \gt 120)$
c) The median of $S_1$

**Solution**:

**Step 1**: Determine the distribution. We have:

$$\log\left(\frac{S_1}{S_0}\right) \sim N\left[\left(\mu - \frac{\sigma^2}{2}\right), \sigma^2\right] = N[0.10 - 0.02, 0.04] = N(0.08, 0.04)$$

So: $\log S_1 \sim N(\log 100 + 0.08, 0.04) = N(4.6852, 0.04)$

Therefore: $S_1 \sim \text{Lognormal}(4.6852, 0.04)$

**Step 2**: Calculate $E[S_1]$.

$$E[S_1] = e^{4.6852 + 0.04/2} = e^{4.7052} = 110.52$$

Alternatively: $E[S_1] = S_0 e^{\mu} = 100 \times e^{0.10} = 110.52$

**Step 3**: Calculate $P(S_1 \gt 120)$.

$$P(S_1 \gt 120) = P(\log S_1 \gt \log 120) = P(X \gt 4.7875)$$

where $X \sim N(4.6852, 0.04)$.

Standardize: $Z = \frac{X - 4.6852}{0.2}$

$$P(X \gt 4.7875) = P\left(Z \gt \frac{4.7875 - 4.6852}{0.2}\right) = P(Z \gt 0.5115)$$

$$= 1 - \Phi(0.5115) = 1 - 0.6954 = 0.3046$$

**Answer**: About 30.5% chance the stock exceeds 120.

**Step 4**: Find the median.

$$\text{Median}(S_1) = e^{4.6852} = e^{\log 100 + 0.08} = 100 \times e^{0.08} = 108.33$$

**Key Observations**:
- Mean (110.52) > Median (108.33) → Right skewed!
- The distribution is not symmetric
- There's significant probability of large upside moves

---

**Worked Example 2.4**: Option Payoff Expectation

For the same stock as above, calculate $E[\max(S_1 - 110, 0)]$ (expected payoff of a call option with strike $K = 110$).

**Solution**:

This is a preview of option pricing. We use the identity:

$$E[\max(S_1 - K, 0)] = E[S_1 \cdot I(S_1 \gt K)] - K \cdot P(S_1 \gt K).$$

Parameters: $S_0=100$, $\mu=0.10$, $\sigma=0.20$, $T=1$, $K=110$. For lognormal $S_1$, let $m = \log S_0 + (\mu - \tfrac{1}{2}\sigma^2)T = 4.6852$ and $s = \sigma\sqrt{T} = 0.2$.

**Part 1 (probability)**:

$$P(S_1 \gt 110) = 1 - \Phi\left(\frac{\log 110 - m}{s}\right) = 1 - \Phi\left(\frac{4.7005 - 4.6852}{0.2}\right) = 1 - \Phi(0.0766) \approx 0.469.$$

**Part 2 (truncated expectation)**:
For lognormal $S_1$, 

$$E[S_1 \cdot I(S_1 \gt K)] = S_0 e^{\mu T} \Phi\left(\frac{\log(S_0/K) + (\mu + \tfrac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}\right).$$

Here, 

$$d = \frac{\log(100/110) + 0.12}{0.2} = 0.1234,   \Phi(d) \approx 0.549.$$

Thus,

$$E[S_1 \cdot I(S_1 \gt 110)] \approx 110.52 \times 0.549 \approx 60.7.$$

Putting together:

$$E[\max(S_1 - 110, 0)] \approx 60.7 - 110 \times 0.469 \approx 9.1.$$

Note: These are physical-measure expectations (using $\mu$), not risk-neutral prices (which would replace $\mu$ with $r$ and discount by $e^{-rT}$).

---

**Try It Yourself**:
1. If $\log Y \sim N(2, 1)$, find $E[Y]$ and $\mathrm{Var}(Y)$.
2. A stock at $S_0 = 50$ has $\mu = 0.08$, $\sigma = 0.25$. Find $P(S_1 \lt 45)$.

### Financial Application

#### Why Lognormal for Stock Prices?

**Theoretical Justification**:
1. **Limited liability**: Stock prices can't be negative
2. **Multiplicative returns**: Returns multiply over time
3. **Geometric Brownian motion**: Natural model for prices
4. **Central Limit Theorem**: Product of many random effects → lognormal

**Empirical Evidence**:
- Short-term returns (daily/weekly): Approximately normal (by CLT)
- Longer-term prices: Better described by lognormal
- But still has limitations (fat tails, jumps)

#### The Black-Scholes Connection

The entire Black-Scholes framework relies on lognormal prices:

**Assumption**: $S_T = S_0 e^{(r - \sigma^2/2)T + \sigma\sqrt{T}Z}$ where $Z \sim N(0,1)$

This leads to the famous formula for call options:

$$C = S_0 \Phi(d_1) - Ke^{-rT}\Phi(d_2)$$

where:

$$d_1 = \frac{\log(S_0/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}},   d_2 = d_1 - \sigma\sqrt{T}$$

**Key Point**: The $\sigma^2/2$ correction appears directly in the formula because of the lognormal distribution!

#### Practical Applications

**1. Simulation**: To simulate lognormal stock prices:
```python
import numpy as np

S0 = 100
mu = 0.10
sigma = 0.20
T = 1
n_paths = 10000

# Simulate log-returns
log_returns = np.random.normal((mu - 0.5*sigma**2)*T, sigma*np.sqrt(T), n_paths)

# Get prices
ST = S0 * np.exp(log_returns)

print(f"Mean price: {np.mean(ST):.2f}")
print(f"Theoretical mean: {S0 * np.exp(mu*T):.2f}")
```

**2. Option Pricing**: Lognormal assumption allows closed-form formulas

**3. Risk Management**: Calculate probability of large losses

**4. Portfolio Optimization**: Model future wealth distribution

#### Reality Check: Violations of Lognormality

**Real markets show**:
- **Volatility smiles**: Implied volatility varies with strike
- **Fat tails**: More extreme moves than lognormal predicts
- **Skewness**: Asymmetric return distributions
- **Jumps**: Discontinuous price movements

**Solutions**:
- Use lognormal as baseline, adjust for smile
- Add jump components (Merton, Heston models)
- Use local or stochastic volatility models

### Common Pitfalls

> **⚠️ Watch out for**:
> 
> 1. **Confusing parameters**: $\mu$ in lognormal is NOT the mean of $Y$!
> 2. **Forgetting the $\sigma^2/2$ term**: It's crucial for correct expectations
> 3. **Assuming symmetry**: Lognormal is right-skewed
> 4. **Wrong variance formula**: $\mathrm{Var}(Y) \neq \sigma^2$
> 5. **Applying to very short horizons**: For tick-by-tick data, other models may be better

### Cross-References

**Prerequisites**: 
- [Section 2.1](#section-2-1-the-normal-distribution) - Normal Distribution

**Used in**: 
- Chapter 10: Stochastic Differential Equations - geometric Brownian motion
- Chapter 11: Black-Scholes Model - option pricing formula
- Chapter 12: Option Greeks - delta, gamma calculations
- Chapter 17: Finite Difference Methods & Advanced Monte Carlo - simulating price paths

**See also**: 
- Chapter 21: Stochastic Volatility Models - when volatility isn't constant
- Chapter 23: Equity Model Calibration Playbooks - fitting lognormal models to market data

### Connection to Next Section

The normal and lognormal distributions describe continuous processes - prices that change smoothly over time (even if not differentiably). But what about **discontinuous events**?

- Credit defaults happen at random times
- Major news causes price jumps
- Trades arrive at irregular intervals

For these phenomena, we need distributions that model **waiting times** and **counting processes**. Enter the exponential and Poisson distributions!

---

## Section 2.3: Exponential and Poisson Distributions

### The Problem (Motivation)

Not everything in finance happens continuously. Some events are discrete and arrive at random times:
- Corporate defaults
- Earnings announcements  
- Large trades
- Market crashes
- Dividend payments

**The questions**: How do we model the **time until** an event occurs? How do we count the **number of events** in a given period?

**The answers**: Exponential distribution (for waiting times) and Poisson distribution (for counting events).

### The Intuition (Before Math)

Think of the exponential distribution as describing "how long until something happens" when events arrive completely randomly with no memory.

The Poisson distribution counts "how many events in a fixed time period" when events arrive independently at a constant average rate.

**What we're trying to capture**:
- Random arrival times
- Independence between events
- Constant average rate of occurrence
- Memoryless property (past doesn't affect future)

**Visual aid**: Imagine radioactive decay, phone calls to a call center, or customers arriving at a store. These follow exponential/Poisson patterns.

### The Mathematics (Formal Treatment)

#### The Exponential Distribution

**Definition (Exponential Distribution)**: A continuous random variable $T$ follows an **exponential distribution** with rate parameter $\lambda \gt 0$, denoted $T \sim \text{Exp}(\lambda)$, if it has PDF:

$$f(t) = \lambda e^{-\lambda t},   t \geq 0$$

**Cumulative Distribution Function**:

$$F(t) = P(T \leq t) = 1 - e^{-\lambda t}$$

**Survival Function** (probability of surviving past time $t$):

$$S(t) = P(T \gt t) = e^{-\lambda t}$$

**Key Properties**:

1. **Mean** (average waiting time):

$$E[T] = \frac{1}{\lambda}$$

2. **Variance**:

$$\mathrm{Var}(T) = \frac{1}{\lambda^2}$$

3. **Memoryless Property** (The defining characteristic!):

$$P(T \gt s + t \mid T \gt s) = P(T \gt t)$$

**Interpretation**: If you've already waited $s$ time units, the probability of waiting an additional $t$ units is the same as the original probability of waiting $t$ units. The past provides no information about the future!

**Proof of Memoryless Property**:

$$P(T \gt s+t \mid T \gt s) = \frac{P(T \gt s+t)}{P(T \gt s)} = \frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(T \gt t)$$

4. **Moment Generating Function**:

$$M_T(u) = \frac{\lambda}{\lambda - u},   u \lt \lambda$$

#### The Poisson Distribution

**Definition (Poisson Distribution)**: A discrete random variable $N$ follows a **Poisson distribution** with parameter $\lambda \gt 0$, denoted $N \sim \text{Pois}(\lambda)$, if:

$$P(N = k) = \frac{\lambda^k e^{-\lambda}}{k!},   k = 0, 1, 2, \ldots$$

**Key Properties**:

1. **Mean**: $E[N] = \lambda$

2. **Variance**: $\mathrm{Var}(N) = \lambda$

   (Interesting: mean equals variance!)

3. **Moment Generating Function**:

$$M_N(t) = e^{\lambda(e^t - 1)}$$

4. **Sum of Independent Poisson Variables**:
If $N_1 \sim \text{Pois}(\lambda_1)$ and $N_2 \sim \text{Pois}(\lambda_2)$ independently, then:

$$N_1 + N_2 \sim \text{Pois}(\lambda_1 + \lambda_2)$$

#### Connection Between Exponential and Poisson

These distributions are intimately connected through the **Poisson process**:

**Theorem**: If events occur according to a Poisson process with rate $\lambda$:
- The **number** of events in time interval $[0, t]$ follows $\text{Pois}(\lambda t)$
- The **time until** the first event follows $\text{Exp}(\lambda)$
- The **inter-arrival times** (times between successive events) are i.i.d. $\text{Exp}(\lambda)$

**Mathematical Statement**: If $N_t \sim \text{Pois}(\lambda t)$ and $T_1$ is the first arrival time, then:

$$P(T_1 \gt t) = P(N_t = 0) = e^{-\lambda t}$$

This shows $T_1 \sim \text{Exp}(\lambda)$.

### Example (Concrete Application)

**Worked Example 2.5**: Credit Default Timing

A BBB-rated corporate bond has a constant default intensity (hazard rate) $\lambda = 0.02$ per year. The 1-year default probability is $1 - e^{-\lambda} \approx 0.0198$ (≈ 2%, since $\lambda$ is small). Assume the default time follows an exponential distribution.

a) What's the probability the bond survives 5 years?
b) Given it survived 3 years, what's the probability it survives another 5 years?
c) What's the median survival time?

**Solution**:

**Part a**: Survival probability:

$$P(T \gt 5) = e^{-\lambda \cdot 5} = e^{-0.02 \times 5} = e^{-0.1} = 0.9048$$

About 90.5% chance of surviving 5 years.

**Part b**: By the memoryless property:

$$P(T \gt 3 + 5 \mid T \gt 3) = P(T \gt 5) = 0.9048$$

Same answer! The fact it survived 3 years provides no information.

**Part c**: Median survival time $t_{0.5}$ satisfies:

$$P(T \gt t_{0.5}) = 0.5$$

$$e^{-\lambda t_{0.5}} = 0.5$$

$$t_{0.5} = \frac{\log 2}{\lambda} = \frac{0.693}{0.02} = 34.7 \text{ years}$$

---

**Worked Example 2.6**: Trade Arrivals

Large trades for a particular stock arrive according to a Poisson process with rate $\lambda = 3$ per hour.

a) What's the probability of exactly 5 large trades in the next hour?
b) What's the expected number of trades in 2 hours?
c) What's the probability that the first trade arrives within 10 minutes?

**Solution**:

**Part a**: Number of trades in 1 hour: $N_1 \sim \text{Pois}(3)$

$$P(N_1 = 5) = \frac{3^5 e^{-3}}{5!} = \frac{243 \times 0.0498}{120} = 0.1008$$

About 10% chance.

**Part b**: In 2 hours: $N_2 \sim \text{Pois}(3 \times 2) = \text{Pois}(6)$

$$E[N_2] = 6 \text{ trades}$$

**Part c**: Time to first trade $T \sim \text{Exp}(3)$ (per hour).

For 10 minutes = 1/6 hour:

$$P(T \leq 1/6) = 1 - e^{-3 \times 1/6} = 1 - e^{-0.5} = 1 - 0.606 = 0.394$$

About 39% chance.

---

**Worked Example 2.7**: Jump-Diffusion Preview

Suppose a stock price follows:
- Continuous part: diffusion with $\mu = 0.10$, $\sigma = 0.20$
- Jump part: Poisson arrivals with $\lambda = 0.5$ per year, each jump is $\pm 10\\%$ with equal probability

What's the probability of at least one jump in the next year?

**Solution**:

Number of jumps $N \sim \text{Pois}(0.5)$.

$$P(N \geq 1) = 1 - P(N = 0) = 1 - \frac{0.5^0 e^{-0.5}}{0!} = 1 - e^{-0.5} = 1 - 0.606 = 0.394$$

About 39% chance of at least one jump.

This is a preview of **jump-diffusion models** (Chapter 19/20)!

---

**Try It Yourself**:
1. If $T \sim \text{Exp}(2)$, find $P(T \gt 1)$ and $E[T]$.
2. Defaults arrive at rate $\lambda = 0.1$ per month. How many defaults in 6 months on average?
3. Use the memoryless property: If $T \sim \text{Exp}(\lambda)$ and $T \gt 3$, find $P(T \gt 7 \mid T \gt 3)$.

### Financial Application

#### 1. Credit Risk Modeling

**Intensity-Based Models**: Default time $\tau$ modeled as first jump of a Poisson process.

$$P(\tau \gt t) = e^{-\int_0^t \lambda_s ds}$$

For constant intensity: $P(\tau \gt t) = e^{-\lambda t}$ (exponential).

**Credit Spreads**: The spread compensates for expected loss:

$$\text{Spread} \approx \lambda \times \text{LGD}$$

where LGD = Loss Given Default.

**Example**: If $\lambda = 0.02$ and LGD = 60%, spread $\approx 1.2\\%$ (120 bps).

#### 2. High-Frequency Trading

**Order Book Dynamics**: Model arrival of market/limit orders as Poisson processes.

- Buy orders arrive at rate $\lambda_b$
- Sell orders arrive at rate $\lambda_s$
- Price changes when imbalance exceeds threshold

#### 3. Insurance and Operational Risk

**Loss Events**: Operational losses (fraud, errors, system failures) modeled as Poisson arrivals.

- Frequency: Poisson distribution (number of events)
- Severity: Lognormal or Pareto distribution (size of each loss)
- Total loss: Compound Poisson process

#### 4. Jump-Diffusion Models

**Merton (1976) Model**:

$$dS_t = \mu S_t dt + \sigma S_t dW_t + S_t dJ_t$$

where $J_t$ is a compound Poisson process:
- Jumps arrive at rate $\lambda$ (Poisson)
- Jump sizes are random (e.g., normal or double exponential)

This extends the Black-Scholes model to include sudden price movements.

#### Practical Considerations

**Estimation from Data**:
- **Exponential rate**: $\hat{\lambda} = 1/\bar{t}$ where $\bar{t}$ is average waiting time
- **Poisson rate**: $\hat{\lambda} = \bar{n}/T$ where $\bar{n}$ is average count in period $T$

**Testing the Models**:
- **Exponential**: Check if inter-arrival times are memoryless
- **Poisson**: Check if counts have equal mean and variance

**Limitations**:
- Real arrival rates may vary over time (non-homogeneous Poisson)
- Events may cluster (self-exciting processes, Hawkes processes)
- Not truly independent (market microstructure effects)

### Common Pitfalls

> **⚠️ Watch out for**:
> 
> 1. **Confusing rate $\lambda$ with mean**: Mean of $\text{Exp}(\lambda)$ is $1/\lambda$, not $\lambda$!
> 2. **Misunderstanding memoryless property**: Only exponential has this property
> 3. **Assuming constant intensity**: Real rates may vary over time
> 4. **Forgetting discreteness**: Poisson is for counts (0, 1, 2, ...), not continuous values
> 5. **Independence assumption**: Real events often cluster or are correlated

### Cross-References

**Prerequisites**: 
- Basic probability theory
- [Section 2.1](#section-2-1-the-normal-distribution) - understanding of continuous distributions

**Used in**: 
- Chapter 19: Poisson Processes & Jump-Diffusion for Risk - Poisson jump processes and credit/default modeling
- Chapter 20: Jump-Diffusion for Equity Derivatives - jumps in equity option pricing
- Chapter 14: Change of Measure & Girsanov - intensity under different measures
- Chapter 29: Cross-Asset Survey - credit risk and intensity-based models

**See also**: 
- Chapter 7: Brownian Motion - continuous analog
- Advanced: Hawkes processes, self-exciting point processes

### Connection to Next Section

Now we understand the key distributions used in finance:
- Normal (for returns)
- Lognormal (for prices)
- Exponential/Poisson (for jumps and events)

But where do the **parameters** ($\mu$, $\sigma$, $\lambda$) come from? In practice, we must **estimate** them from market data. This brings us to statistical inference and parameter estimation!

---

## Section 2.4: Maximum Likelihood Estimation

### The Problem (Motivation)

You have historical data: daily returns for Apple stock over the past year. You want to fit a normal distribution $N(\mu, \sigma^2)$ to model future returns. But what values of $\mu$ and $\sigma$ should you use?

**The questions**:
- How do we choose parameters that "best fit" the data?
- What makes one estimate better than another?
- How confident can we be in our estimates?

**The answer**: Maximum Likelihood Estimation (MLE) - arguably the most important method in statistical inference.

### The Intuition (Before Math)

The intuition behind MLE is beautifully simple:

> **Choose parameters that make the observed data most likely to have occurred.**

Think of it like this: You observe some data. Different parameter values would make this data more or less probable. Pick the parameters that maximize the probability (likelihood) of seeing exactly what you saw!

**What we're trying to capture**:
- A principled way to estimate parameters
- Uses all available data efficiently
- Provides optimal estimates (under regularity conditions)
- Allows us to quantify uncertainty

**Visual aid**: Imagine a likelihood function as a curve. The peak of this curve gives the MLE - the parameter value that best explains the data.

### The Mathematics (Formal Treatment)

**Definition (Likelihood Function / MLE Setup)**: Given data $x_1, \ldots, x_n$ from a distribution with PDF/PMF $f(x; \theta)$, the **likelihood function** is:

$$L(\theta) = L(\theta; x_1, \ldots, x_n) = \prod_{i=1}^n f(x_i; \theta)$$

The **log-likelihood** is:

$$\ell(\theta) = \log L(\theta) = \sum_{i=1}^n \log f(x_i; \theta)$$

The **Maximum Likelihood Estimator** (MLE) is:

$$\theta_{\mathrm{MLE}} = \arg\max_\theta L(\theta) = \arg\max_\theta \ell(\theta)$$

**Why log-likelihood?**
1. Products become sums (easier to work with)
2. Logarithm is monotonic (doesn't change location of maximum)
3. Better numerical stability
4. Easier derivatives

**Finding the MLE**: Typically solve:

$$\frac{\partial \ell(\theta)}{\partial \theta} = 0$$

This is called the **score equation** or **likelihood equation**.

#### Properties of Maximum Likelihood Estimators

**1. Consistency**: As $n \to \infty$, $\theta_{\mathrm{MLE}} \xrightarrow{p} \theta_0$ (true value)

**2. Asymptotic Normality**: For large $n$:

$$\sqrt{n}(\theta_{\mathrm{MLE}} - \theta_0) \xrightarrow{d} N(0, I(\theta_0)^{-1})$$

where $I(\theta)$ is the Fisher Information:

$$I(\theta) = -E\left[\frac{\partial^2 \ell(\theta)}{\partial \theta^2}\right]$$

**3. Asymptotic efficiency (under regularity)**: under standard regularity conditions, the MLE is asymptotically efficient (its asymptotic variance attains the Cramér–Rao lower bound).

**4. Invariance**: If $\hat{\theta}$ is MLE of $\theta$, then $g(\hat{\theta})$ is MLE of $g(\theta)$

**5. Often low-dimensional structure**: for many common families (e.g., exponential families), the likelihood depends on low-dimensional sufficient statistics; but this is not guaranteed in general.

#### MLE for Common Distributions

**Normal Distribution**: $X_1, \ldots, X_n \sim N(\mu, \sigma^2)$ i.i.d.

Log-likelihood:

$$\ell(\mu, \sigma^2) = -\frac{n}{2}\log(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2$$

**Derivatives**:

$$\frac{\partial \ell}{\partial \mu} = \frac{1}{\sigma^2}\sum_{i=1}^n (x_i - \mu)$$

$$\frac{\partial \ell}{\partial \sigma^2} = -\frac{n}{2\sigma^2} + \frac{1}{2\sigma^4}\sum_{i=1}^n (x_i - \mu)^2$$

Setting to zero:

$$\mu_{\mathrm{MLE}} = \frac{1}{n}\sum_{i=1}^n x_i = \bar{x}$$

$$\hat{\sigma}^2_{\mathrm{MLE}} = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2$$

**Note**: $\hat{\sigma}^2_{\mathrm{MLE}}$ is biased! The unbiased estimator uses $n-1$ instead of $n$.

**Exponential Distribution**: $X_1, \ldots, X_n \sim \text{Exp}(\lambda)$ i.i.d.

Log-likelihood:

$$\ell(\lambda) = n\log\lambda - \lambda\sum_{i=1}^n x_i$$

Derivative:

$$\frac{\partial \ell}{\partial \lambda} = \frac{n}{\lambda} - \sum_{i=1}^n x_i$$

Setting to zero:

$$\lambda_{\mathrm{MLE}} = \frac{n}{\sum_{i=1}^n x_i} = \frac{1}{\bar{x}}$$

This makes sense: if average waiting time is $\bar{x}$, then rate is $1/\bar{x}$.

**Poisson Distribution**: $X_1, \ldots, X_n \sim \text{Pois}(\lambda)$ i.i.d.

Log-likelihood:

$$\ell(\lambda) = \sum_{i=1}^n [x_i \log\lambda - \lambda - \log(x_i!)]$$

$$= \log\lambda \sum_{i=1}^n x_i - n\lambda - \sum_{i=1}^n \log(x_i!)$$

Derivative:

$$\frac{\partial \ell}{\partial \lambda} = \frac{1}{\lambda}\sum_{i=1}^n x_i - n$$

Setting to zero:

$$\lambda_{\mathrm{MLE}} = \frac{1}{n}\sum_{i=1}^n x_i = \bar{x}$$

The MLE is simply the sample mean!

### Example (Concrete Application)

**Worked Example 2.8**: Estimating Stock Return Parameters

You observe 5 days of returns for a stock: $r_1 = 0.02$, $r_2 = -0.01$, $r_3 = 0.03$, $r_4 = 0.00$, $r_5 = 0.01$. Assume returns are i.i.d. normal. Find MLE for $\mu$ and $\sigma^2$, and calculate 95% confidence intervals.

**Solution**:

**Step 1**: Calculate sample mean.

$$\hat{\mu} = \frac{1}{5}(0.02 - 0.01 + 0.03 + 0.00 + 0.01) = \frac{0.05}{5} = 0.01$$

**Step 2**: Calculate sample variance.

$$\hat{\sigma}^2 = \frac{1}{5}\sum_{i=1}^5 (r_i - 0.01)^2$$

$$= \frac{1}{5}[(0.01)^2 + (-0.02)^2 + (0.02)^2 + (-0.01)^2 + (0.00)^2]$$

$$= \frac{1}{5}[0.0001 + 0.0004 + 0.0004 + 0.0001 + 0] = \frac{0.001}{5} = 0.0002$$

So $\hat{\sigma} = \sqrt{0.0002} = 0.0141$ (1.41%).

**Step 3**: For the unbiased estimate (using $n-1$):

$$s^2 = \frac{1}{4} \times 0.001 = 0.00025,   s = 0.0158$$

**Step 4**: 95% Confidence interval for $\mu$.

Standard error: $SE = s/\sqrt{n} = 0.0158/\sqrt{5} = 0.00707$

For small sample, use $t$-distribution with $n-1 = 4$ df: $t_{0.025, 4} = 2.776$

$$CI: 0.01 \pm 2.776 \times 0.00707 = 0.01 \pm 0.0196 = [-0.0096, 0.0296]$$

**Interpretation**: We're 95% confident the true mean daily return is between -0.96% and 2.96%.

**Annualized estimates** (assuming 252 trading days):
- Annualized log-return drift: $\hat{\mu}_{\mathrm{annual}} = 0.01 \times 252 = 2.52$ (i.e., 252% per year continuously compounded)
- Annualized volatility, using the MLE estimate $\hat\sigma = 0.0141$: $\sigma_{\mathrm{annual}} = 0.0141 \times \sqrt{252} \approx 22.4\\%$ (using the unbiased $s = 0.0158$ instead gives ≈ 25.1%)

**Reality check**: a 252% annualized drift is wildly implausible for a real stock. With only $n=5$ observations the standard error of $\hat\mu$ is enormous (the 95% CI above, when annualized, spans roughly $-242\\%$ to $+746\\%$), illustrating the **§2.1 fast-path point that $\mu$ is hard to estimate**. For options and short horizons $\sigma$ — not $\mu$ — is the parameter that matters operationally.

---

**Worked Example 2.9**: Maximum Likelihood for Lognormal

You observe 4 stock prices after 1 year: $S_1 = 105$, $S_2 = 98$, $S_3 = 110$, $S_4 = 102$. Starting price was $S_0 = 100$. Assuming lognormal prices, estimate $\mu$ and $\sigma$.

**Solution**:

**Step 1**: Convert to log-returns.

$$r_i = \log(S_i/S_0)$$

$$r_1 = \log(105/100) = 0.0488$$

$$r_2 = \log(98/100) = -0.0202$$

$$r_3 = \log(110/100) = 0.0953$$

$$r_4 = \log(102/100) = 0.0198$$

**Step 2**: If $S_T \sim \text{Lognormal}$, then $\log(S_T/S_0) \sim N((\mu - \sigma^2/2)T, \sigma^2 T)$.

For $T = 1$, these log-returns are $N(\mu - \sigma^2/2, \sigma^2)$.

**Step 3**: Estimate from log-returns.

$$\bar{r} = \frac{1}{4}(0.0488 - 0.0202 + 0.0953 + 0.0198) = 0.0359$$

Compute the variance two ways (both show up in practice):

- **MLE** with denominator $n$: $\hat{\sigma}^2_{\mathrm{MLE}} = \frac{1}{n}\sum (r_i - \bar{r})^2 \approx 0.00178$
- **Unbiased sample variance** with denominator $n-1$: $s_r^2 = \frac{1}{n-1}\sum (r_i - \bar{r})^2 \approx 0.00237$

**Step 4**: Recover $\mu$ and $\sigma$.
Using the MLE variance:

$$\hat{\sigma}^2 = 0.00178 \Rightarrow \hat{\sigma} = 0.0421$$

$$\hat{\mu} - \hat{\sigma}^2/2 = \bar{r} = 0.0359 \Rightarrow \hat{\mu} = 0.0359 + 0.00178/2 = 0.0368$$

**Answer (MLE)**: $\hat{\mu} = 3.68\\%$ drift, $\hat{\sigma} = 4.21\\%$ volatility (per year, since $T=1$).

**Important practical note**: estimating **$\mu$** from historical returns is extremely noisy; for options and short horizons, **$\sigma$** is typically the parameter that matters operationally (via implied volatility).

---

**Try It Yourself**:
1. Five inter-default times (years): 2.5, 3.1, 1.8, 2.9, 2.2. Assuming exponential, find MLE for $\lambda$.
2. You observe 0, 2, 1, 3, 2 arrivals in 5 consecutive hours. Assuming Poisson, find MLE for $\lambda$.

### Financial Application

#### Parameter Estimation in Practice

**1. Stock Returns**: Estimate $\mu$ and $\sigma$ from historical data
- Daily returns → annualize appropriately
- Check for non-stationarity (drift changes over time)
- Test for normality (Jarque-Bera, Shapiro-Wilk)

**2. Volatility Estimation**: Critical for options pricing
- Historical volatility (from MLE)
- Implied volatility (from option prices)
- GARCH models (time-varying volatility)

**3. Credit Risk**: Estimate default intensities
- Historical default rates
- CDS spreads → implied intensities
- Survival analysis methods

**4. Model Calibration**: Fit entire models to market data
- Black-Scholes: estimate $\sigma$
- Heston: estimate 5 parameters (κ, θ, ξ, ρ, V₀)
- Local volatility: fit to entire volatility surface

#### Practical Considerations

**Sample Size**: 
- Need enough data for accurate estimates
- But not so much that parameters change (non-stationarity)
- Typical: 1-3 years of daily data for volatility

**Data Frequency**:
- Higher frequency → more data points
- But microstructure noise at very high frequency
- Typical: daily data for $\mu$, intraday for $\sigma$

**Out-of-Sample Testing**:
- Estimate on training period
- Test on validation period
- Rolling window estimation

**Confidence Intervals**:
- Quantify estimation uncertainty
- Use bootstrap for complex models
- Important for risk management

#### Code Example: MLE in Practice

```python
import numpy as np
from scipy.stats import norm
from scipy.optimize import minimize

# Load daily returns (example)
returns = np.array([0.01, -0.02, 0.03, 0.00, 0.01, -0.01, 0.02])
n = len(returns)

# Method 1: Closed-form MLE for normal
mu_hat = np.mean(returns)
sigma_hat = np.std(returns, ddof=1)  # unbiased

print(f"MLE: μ = {mu_hat:.4f}, σ = {sigma_hat:.4f}")

# Method 2: Numerical optimization
def neg_log_likelihood(params):
    mu, sigma = params
    if sigma <= 0:
        return np.inf
    return -np.sum(norm.logpdf(returns, mu, sigma))

result = minimize(neg_log_likelihood, x0=[0, 0.01], method='Nelder-Mead')
print(f"Numerical MLE: μ = {result.x[0]:.4f}, σ = {result.x[1]:.4f}")

# Confidence intervals (using Fisher Information)
SE_mu = sigma_hat / np.sqrt(n)
SE_sigma = sigma_hat / np.sqrt(2*n)  # approximate

from scipy.stats import t
t_crit = t.ppf(0.975, n-1)
CI_mu = (mu_hat - t_crit*SE_mu, mu_hat + t_crit*SE_mu)
print(f"95% CI for μ: ({CI_mu[0]:.4f}, {CI_mu[1]:.4f})")
```

### Common Pitfalls

> **⚠️ Watch out for**:
> 
> 1. **Biased vs Unbiased**: MLE for variance uses $n$, unbiased uses $n-1$
> 2. **Local maxima**: Numerical optimization may find local maximum, not global
> 3. **Non-regular cases**: MLE theory breaks down at boundary points or non-smooth likelihoods
> 4. **Non-stationarity**: Parameters change over time, making historical estimates misleading
> 5. **Ignoring uncertainty**: Point estimates don't capture estimation risk

### Cross-References

**Prerequisites**: 
- [Section 2.1](#section-2-1-the-normal-distribution) - Normal distribution
- Basic calculus (derivatives, optimization)

**Used in**: 
- [Section 2.5](#section-2-5-historical-volatility-time-series-basics) - Volatility estimation
- Chapter 23: Equity Model Calibration Playbooks - fitting complex models
- Chapter 17: Finite Difference Methods & Advanced Monte Carlo - parameter estimation algorithms

**See also**: 
- Bayesian estimation (alternative approach)
- Method of moments (simpler but less efficient)

### Connection to Next Section

We now know how to estimate parameters from data using MLE. But in finance, one parameter is more important than all others: **volatility** ($\sigma$).

Volatility is:
- The primary input to option pricing models
- The key measure of risk
- Time-varying (not constant!)

The next section focuses specifically on estimating volatility from historical price data - a fundamental skill for any quantitative analyst.

---

## Section 2.5: Historical Volatility & Time Series Basics

### The Problem (Motivation)

Volatility is the most important quantity in options pricing and risk management. But volatility is **not directly observable** - we can't just look at a stock price and read off its volatility.

**The challenges**:
- How do we estimate something we can't observe?
- Volatility changes over time (not constant!)
- Different horizons give different estimates
- How do we weight recent vs distant observations?

**The fundamental question**: How do we extract volatility information from historical prices?

### The Intuition (Before Math)

Think of volatility as measuring "how much prices wiggle around." If prices move a lot day-to-day, volatility is high. If prices are stable, volatility is low.

**What we're trying to capture**:
- The standard deviation of returns
- How this changes over time
- How to balance recent data (more relevant) with more data (more accurate)

**Visual aid**: Imagine plotting daily price changes. In calm periods, they cluster near zero (low volatility). In volatile periods, they spread out widely (high volatility).

**Real-world intuition**: During the 2008 financial crisis, stock volatility spiked. During calm periods, it's much lower. We need methods that can capture this time-variation.

### The Mathematics (Formal Treatment)

**Definition (Historical Volatility)**: **Historical volatility** is the sample standard deviation of returns over a specified historical period, typically annualized.

#### Basic Historical Volatility Calculation

**Step 1**: Compute log returns:

$$r_t = \log\left(\frac{S_t}{S_{t-1}}\right) = \log S_t - \log S_{t-1}$$

**Step 2**: Calculate sample variance:

$$\hat{\sigma}^2 = \frac{1}{n-1}\sum_{i=1}^n (r_i - \bar{r})^2$$

where $\bar{r} = \frac{1}{n}\sum_{i=1}^n r_i$.

**Step 3**: Annualize (if using daily data):

$$\sigma_{\mathrm{annual}} = \sigma_{\mathrm{daily}} \times \sqrt{252}$$

(252 = typical number of trading days per year)

**Why annualize?** Volatility scales with $\sqrt{time}$ under the geometric Brownian motion model.

#### Why Use Log Returns?

**Advantages**:
1. **Time-additivity**: $r_{t,t+n} = r_t + r_{t+1} + \cdots + r_{t+n-1}$
2. **Symmetry**: $r(S_0 \to S_1) = -r(S_1 \to S_0)$
3. **Theoretical justification**: GBM has normal log-returns

**Simple returns vs log returns**:
- Simple: $R_t = (S_t - S_{t-1})/S_{t-1}$
- Log: $r_t = \log(S_t/S_{t-1}) = \log(1 + R_t) \approx R_t$ (for small $R_t$)

For small returns (typical in daily data), they're approximately equal.

#### Rolling Window Volatility

Instead of a single estimate, calculate volatility over moving windows:

$$\sigma_t^2(w) = \frac{1}{w-1}\sum_{i=t-w+1}^t (r_i - \bar{r}_t)^2$$

where $w$ is the window length (e.g., 30 days, 60 days, 252 days).

**Trade-off**:
- Larger $w$ → more data, more accurate, but slower to adapt
- Smaller $w$ → more responsive, but noisier

#### Exponentially Weighted Moving Average (EWMA)

Give more weight to recent observations. After observing return $r_t$, update the variance estimate as

$$\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_t^2$$

where $\lambda \in (0, 1)$ is the decay factor. (Indexing convention: $\sigma_t^2$ is the variance estimate that incorporates returns up to and including time $t$. RiskMetrics often writes the same recursion as a one-step-ahead forecast $\sigma_{t+1|t}^2 = \lambda \sigma_{t|t-1}^2 + (1-\lambda) r_t^2$; the two are algebraically identical.)

**Note on notation**: this $\lambda$ is the EWMA decay factor and is unrelated to the rate parameter $\lambda$ of the exponential/Poisson distributions in §2.3.

**Typical value**: $\lambda = 0.94$ for daily data (RiskMetrics standard).

**Expanding the recursion** (with $\sigma_0^2$ as initial seed):

$$\sigma_t^2 = (1-\lambda)\sum_{i=0}^{t-1} \lambda^i r_{t-i}^2 + \lambda^t \sigma_0^2$$

For large $t$ the seed term decays away and weights become geometric: today's return $r_t$ gets weight $(1-\lambda)$, the return $k$ days ago gets weight $(1-\lambda)\lambda^k$.

**Advantages**:
- Adapts quickly to changing volatility
- Simple recursive update
- No need to store long history

**Disadvantage**:
- Choice of $\lambda$ is somewhat arbitrary

#### GARCH Models (Preview)

**Generalized Autoregressive Conditional Heteroskedasticity** models allow volatility to depend on both past squared returns and past volatility:

$$\sigma_t^2 = \omega + \alpha r_{t-1}^2 + \beta \sigma_{t-1}^2$$

This is more flexible than EWMA and captures:
- **Persistence**: $\beta$ (weight on past volatility)
- **Reactivity**: $\alpha$ (weight on past shocks)
- **Long-run mean**: $\bar{\sigma}^2 = \omega/(1 - \alpha - \beta)$

**Estimation**: Use MLE to estimate $\omega$, $\alpha$, $\beta$.

We'll explore GARCH and related conditional-variance models more in Chapter 24 (Time Series & ML for Volatility); fully stochastic volatility (Heston, SABR) is Chapter 21.

#### Realized Volatility (High-Frequency)

With intraday data, we can estimate volatility from **realized variance**:

$$RV_t = \sum_{i=1}^n r_{t,i}^2$$

where $r_{t,i}$ are intraday returns (e.g., 5-minute returns).

**Theoretical justification**: As sampling frequency increases, $RV_t \to \int_0^T \sigma_s^2 ds$ (integrated variance).

**Advantage**: Much more accurate than daily-based estimates.

**Challenge**: Microstructure noise at very high frequencies.

### Example (Concrete Application)

**Worked Example 2.10**: Computing Historical Volatility

You observe 10 days of closing prices for a stock:
100, 102, 101, 103, 102, 104, 103, 105, 106, 105

Calculate 10-day historical volatility (annualized).

**Solution**:

**Step 1**: Compute log returns.

$$r_1 = \log(102/100) = 0.0198$$

$$r_2 = \log(101/102) = -0.0099$$

$$r_3 = \log(103/101) = 0.0196$$

$$r_4 = \log(102/103) = -0.0098$$

$$r_5 = \log(104/102) = 0.0194$$

$$r_6 = \log(103/104) = -0.0097$$

$$r_7 = \log(105/103) = 0.0192$$

$$r_8 = \log(106/105) = 0.0095$$

$$r_9 = \log(105/106) = -0.0095$$

**Step 2**: Calculate mean return.

The log-returns telescope: $\sum_{i=1}^9 r_i = \log(105/100) = 0.0488$, so

$$\bar{r} = \frac{1}{9}\log(105/100) = \frac{0.0488}{9} \approx 0.00542$$

**Step 3**: Calculate variance (unbiased, $n-1=8$).

$$\hat{\sigma}^2 = \frac{1}{8}\sum_{i=1}^9 (r_i - \bar r)^2$$

Computing each squared deviation $(r_i - 0.0054)^2$ using the rounded $r_i$ above:

$$(0.0198 - 0.0054)^2 \approx 0.000207, \quad (-0.0099 - 0.0054)^2 \approx 0.000234$$

$$(0.0196 - 0.0054)^2 \approx 0.000202, \quad (-0.0098 - 0.0054)^2 \approx 0.000231$$

$$(0.0194 - 0.0054)^2 \approx 0.000196, \quad (-0.0097 - 0.0054)^2 \approx 0.000228$$

$$(0.0192 - 0.0054)^2 \approx 0.000190, \quad (0.0095 - 0.0054)^2 \approx 0.000017, \quad (-0.0095 - 0.0054)^2 \approx 0.000222$$

Sum $\approx 0.001727$ (the unrounded calculation gives 0.001724).

$$\hat{\sigma}^2 = 0.001727/8 \approx 0.000216$$

$$\sigma_{\mathrm{daily}} = \sqrt{0.000216} \approx 0.01469 \approx 1.47\\%$$

**Step 4**: Annualize.

$$\sigma_{\mathrm{annual}} = 0.01469 \times \sqrt{252} \approx 0.233 = 23.3\\%$$

**Answer**: Historical volatility is approximately **23.3% annually**.

> **⚠️ Caveat**: this estimate is based on only $n=9$ returns. With so few observations, the standard error of the volatility estimate is roughly $\hat\sigma/\sqrt{2n} \approx 23.3\\% / \sqrt{18} \approx 5.5\\%$ (annualized) — i.e., the true vol could plausibly lie anywhere from ~12% to ~34%. In practice, use 30–252 returns.

---

**Worked Example 2.11**: EWMA Volatility

Start with $\sigma_0^2 = 0.0004$ (2% daily vol). Observe returns: $r_1 = 0.03$, $r_2 = -0.02$. Use $\lambda = 0.94$ to update volatility.

**Solution**:

**After day 1**:

$$\sigma_1^2 = 0.94 \times 0.0004 + 0.06 \times (0.03)^2$$

$$= 0.000376 + 0.000054 = 0.000430$$

$$\sigma_1 = 0.0207 = 2.07\\%$$

**After day 2**:

$$\sigma_2^2 = 0.94 \times 0.000430 + 0.06 \times (-0.02)^2$$

$$= 0.000404 + 0.000024 = 0.000428$$

$$\sigma_2 = 0.0207 = 2.07\\%$$

The volatility increased slightly after the large positive return on day 1, then stabilized.

---

**Try It Yourself**:
1. Prices: 50, 52, 51, 53, 54. Calculate 4-day historical volatility (annualized).
2. If daily volatility is 1.5%, what's the annual volatility? What's the weekly volatility?
3. Explain why we use $\sqrt{252}$ and not just $252$ to annualize.

### Financial Application

#### Volatility in Practice

**1. Option Pricing Input**:
- Black-Scholes requires volatility as input
- Historical volatility provides one estimate
- Compare to implied volatility from market prices
- VIX index: implied volatility of S&P 500 options

**2. Risk Management**:
- VaR calculations
- Portfolio risk decomposition
- Stress testing scenarios
- Regulatory capital requirements

**3. Trading Strategies**:
- Volatility arbitrage
- Selling overpriced options
- Delta-hedging adjustments
- Volatility targeting

**4. Performance Measurement**:
- Sharpe ratio: $(\mu - r_f)/\sigma$
- Risk-adjusted returns
- Comparing strategies with different volatilities

#### Volatility Phenomena in Markets

**1. Volatility Clustering**: High volatility tends to persist
- Calm periods stay calm
- Turbulent periods stay turbulent
- Captured by GARCH models

**2. Leverage Effect**: Volatility increases when prices fall
- Down moves → higher subsequent volatility
- Asymmetric response
- Important for risk management

**3. Mean Reversion**: Volatility tends toward long-run average
- Extremely high volatility doesn't last forever
- Extremely low volatility also temporary
- Models: Heston, GARCH

**4. Volatility Smile**: Implied volatility varies with strike
- Out-of-the-money puts: higher implied vol
- Violation of Black-Scholes assumptions
- Suggests fat tails, jumps

#### Practical Implementation

**Python Code**: Complete volatility analysis

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# Load data (example with synthetic data)
np.random.seed(42)
n = 252  # one year of daily data
mu_daily = 0.0005
sigma_daily = 0.015
prices = 100 * np.exp(np.cumsum(np.random.normal(mu_daily, sigma_daily, n)))
dates = pd.date_range('2023-01-01', periods=n, freq='B')
df = pd.DataFrame({'Price': prices}, index=dates)

# Calculate returns
df['Return'] = np.log(df['Price'] / df['Price'].shift(1))

# 1. Simple historical volatility (30-day window)
df['Vol_30d'] = df['Return'].rolling(30).std() * np.sqrt(252)

# 2. EWMA volatility
lambda_param = 0.94
df['EWMA_Var'] = df['Return'].ewm(alpha=1-lambda_param).var()
df['Vol_EWMA'] = np.sqrt(df['EWMA_Var'] * 252)

# 3. Full-sample volatility
full_vol = df['Return'].std() * np.sqrt(252)

# Plot
fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(12, 8), sharex=True)

ax1.plot(df.index, df['Price'], label='Price')
ax1.set_ylabel('Price ($)')
ax1.legend()
ax1.grid(True)

ax2.plot(df.index, df['Vol_30d'] * 100, label='30-day Rolling Vol', alpha=0.7)
ax2.plot(df.index, df['Vol_EWMA'] * 100, label='EWMA Vol', alpha=0.7)
ax2.axhline(full_vol * 100, color='r', linestyle='--', label='Full-sample Vol')
ax2.set_ylabel('Volatility (%)')
ax2.set_xlabel('Date')
ax2.legend()
ax2.grid(True)

plt.tight_layout()
plt.show()

# Statistics
print(f"Full-sample volatility: {full_vol*100:.2f}%")
print(f"Current 30-day volatility: {df['Vol_30d'].iloc[-1]*100:.2f}%")
print(f"Current EWMA volatility: {df['Vol_EWMA'].iloc[-1]*100:.2f}%")
```

#### Comparing Historical vs Implied Volatility

**Historical Volatility**:
- Backward-looking (past data)
- Objective (formula-based)
- Reflects realized price movements
- Free to calculate

**Implied Volatility**:
- Forward-looking (market expectations)
- From option prices (back out $\sigma$ in BS)
- Market's view of future volatility
- Varies with strike and maturity

**Volatility Trading**:
- If historical < implied → sell options (expect realized vol to be lower)
- If historical > implied → buy options (expect realized vol to be higher)
- But be careful: past volatility ≠ future volatility!

### Common Pitfalls

> **⚠️ Watch out for**:
> 
> 1. **Wrong annualization**: Must use $\sqrt{252}$, not $252$
> 2. **Including non-trading days**: Use trading days only
> 3. **Corporate actions**: Adjust for splits, dividends
> 4. **Too short window**: Noisy estimates
> 5. **Too long window**: Doesn't capture current conditions
> 6. **Ignoring time-variation**: Volatility is not constant!

### Cross-References

**Prerequisites**: 
- [Section 2.1](#section-2-1-the-normal-distribution) - Normal distribution
- [Section 2.4](#section-2-4-maximum-likelihood-estimation) - Parameter estimation

**Used in**: 
- Chapter 11: Black-Scholes Model - volatility as input
- Chapter 12: Option Greeks - vega sensitivity
- Chapter 21: Stochastic Volatility Models - time-varying volatility models
- Chapter 23: Equity Model Calibration Playbooks - model parameter estimation
- Chapter 24: Time Series & ML for Volatility - advanced volatility estimators

**See also**: 
- Implied volatility (Chapter 11)
- GARCH models (Chapter 24)
- Realized volatility (advanced topic)

---

## Summary

### Key Takeaways

This chapter established the statistical foundation for quantitative finance:

1. **Normal Distribution** - The cornerstone of financial modeling
   - Bell curve, characterized by $\mu$ and $\sigma^2$
   - Linear combinations remain normal
   - Central Limit Theorem justifies its ubiquity
   - **Limitation**: Real returns have fatter tails

2. **Lognormal Distribution** - The right model for prices
   - Ensures prices stay positive
   - Arises when log-returns are normal
   - Foundation of geometric Brownian motion
   - **Key formula**: $E[Y] = e^{\mu + \sigma^2/2}$ (not $e^\mu$!)

3. **Exponential & Poisson Distributions** - For jumps and arrivals
   - Exponential: memoryless waiting times
   - Poisson: counting rare events
   - Intimately connected through Poisson processes
   - **Application**: Credit defaults, jump-diffusion models

4. **Maximum Likelihood Estimation** - Optimal parameter estimation
   - Choose parameters that maximize likelihood of observed data
   - Consistent, asymptotically normal, efficient
   - **Practical**: Often has closed-form solutions (normal, exponential, Poisson)

5. **Historical Volatility** - Measuring market risk
   - Sample standard deviation of returns, annualized
   - Rolling windows vs EWMA for time-variation
   - **Critical input**: Option pricing, risk management, portfolio optimization

### The Big Picture

**The story arc of this chapter**:

1. **Normal distribution** → Models returns, but not prices
2. **Lognormal distribution** → Models prices (always positive)
3. **Exponential/Poisson** → Models jumps and discrete events
4. **MLE** → Estimates parameters from data
5. **Historical volatility** → The most important parameter to estimate

**Connecting to finance**:
- Every model needs parameters (μ, σ, λ, ...)
- Parameters must be estimated from market data
- Volatility is the single most important parameter
- Statistical assumptions have real consequences

### What's Next

- **Chapter 3: Measure Theory & Probability Spaces** → Rigorous foundations
  - σ-algebras (mathematical representation of information)
  - Probability spaces (Ω, ℱ, ℙ)
  - Radon-Nikodym theorem (essential for change of measure)

- **Chapter 4: Random Variables & Conditional Expectation** → Advanced probability
  - L² spaces
  - Conditional expectation (martingale foundation)
  - Tower property

- **Chapter 6: Martingales** → Fair games and risk-neutral pricing
  - Uses conditional expectation from Ch 4
  - Foundation for option pricing

### Practical Skills Acquired

After this chapter, you should be able to:

✅ Calculate probabilities using normal distribution
✅ Convert between normal and lognormal
✅ Model arrival times with exponential/Poisson
✅ Estimate parameters using MLE
✅ Calculate historical volatility from price data
✅ Implement rolling windows and EWMA
✅ Understand when statistical assumptions break down

### Final Thoughts

**Statistical modeling is an art, not just a science**:
- Models are simplifications (all models are wrong!)
- Normal distribution is tractable but imperfect
- Always check assumptions against data
- Be aware of model limitations
- Use multiple approaches when possible

**The volatility paradox**:
- Volatility is crucial for pricing and risk management
- But it's not directly observable
- And it changes over time!
- This motivates advanced models (GARCH, stochastic volatility)

**Next**: We'll develop the rigorous measure-theoretic foundations needed for advanced stochastic calculus. Chapter 3 might seem abstract, but it's essential for understanding martingales, filtrations, and change of measure - the cornerstones of modern quantitative finance.

---

## 📋 Quick Reference Card — Chapter 2: Probability Distributions & Statistical Inference

### 🎯 Five Must-Knows

1. **Normal Distribution**: $f(x) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$  
   Central Limit Theorem guarantees normality for sums; foundation for Black-Scholes → See [§2.1](#section-2-1-the-normal-distribution)

2. **Lognormal Distribution**: If $\ln(S) \sim N(\mu, \sigma^2)$, then $S \sim \text{Lognormal}$  
   Stock prices are lognormal (never negative); returns are normal → See [§2.2](#section-2-2-the-lognormal-distribution)

3. **Maximum Likelihood Estimation**: $\theta_{\mathrm{MLE}} = \arg\max_{\theta} \sum_{i=1}^{n} \ln f(x_i; \theta)$  
   Asymptotically efficient estimator; standard method for parameter calibration → See [§2.4](#section-2-4-maximum-likelihood-estimation)

4. **Historical Volatility**: $\hat{\sigma} = \sqrt{\frac{252}{n-1} \sum_{i=1}^{n} (r_i - \bar{r})^2}$, where $r_i = \ln(S_i/S_{i-1})$  
   Annualized using 252 trading days; unbiased estimator of true volatility → See [§2.5](#section-2-5-historical-volatility-time-series-basics)

5. **Fat Tails in Real Data**: Empirical returns exhibit excess kurtosis > 3 (normal has kurtosis = 3)  
   Normal underestimates extreme events; leads to stochastic volatility and jump models → See [§2.1](#section-2-1-the-normal-distribution) and [§2.2](#section-2-2-the-lognormal-distribution)

---

### ⚠️ Three Common Pitfalls

1. **Confusing log-returns vs arithmetic returns**: $r_{\log} = \ln(S_t/S_0) \neq r_{\text{arith}} = (S_t - S_0)/S_0$  
   → **Fix**: Log-returns are additive over time; arithmetic returns are not. Use log-returns for modeling.

2. **Sample vs population volatility**: Using $n$ instead of $n-1$ in denominator introduces bias  
   → **Fix**: Bessel's correction $(n-1)$ makes sample variance unbiased estimator

3. **Ignoring annualization**: Daily vol $\sigma_{\text{daily}}$ ≠ annual vol; must scale by $\sqrt{252}$  
   → **Fix**: $\sigma_{\text{annual}} = \sigma_{\text{daily}} \times \sqrt{252}$ (not 252!)

---

### 💡 Three Interview Questions

1. **Why do we model stock prices as lognormal rather than normal?**  
   **Answer**: Normal distribution allows negative prices; lognormal ensures $S_t \gt 0$ always. If log-returns are normal, prices are lognormal by construction. Under geometric Brownian motion, $S_t = S_0 \exp((\mu - \tfrac12 \sigma^2) t + \sigma W_t)$ — the $-\tfrac12\sigma^2$ correction comes from Itô's lemma and ensures $E[S_t] = S_0 e^{\mu t}$.

2. **How do you estimate volatility from historical data?**  
   **Answer**: Compute log-returns $r_i = \ln(S_i/S_{i-1})$, calculate sample standard deviation, annualize by $\sqrt{252}$. For daily data over $n$ days: $\sigma_{\mathrm{annual}} = \sqrt{\frac{252}{n-1} \sum (r_i - \bar{r})^2}$.

3. **What's the main limitation of assuming normal returns?**  
   **Answer**: Real returns have fat tails (excess kurtosis) and volatility clustering. Normal distribution underestimates probability of large moves, leading to VaR underestimation and mispriced tail options.

---

### ✓ Two Production Checks

1. **Volatility Scaling Check**: Compute 1-day, 5-day, 20-day realized vol; verify $\sigma_T \approx \sigma_1 \sqrt{T}$  
   If scaling deviates significantly, volatility is not constant (leads to stochastic vol models)

2. **Parameter Stability**: Estimate $\hat{\sigma}$ over rolling 30-day, 60-day, 90-day windows  
   Large variations indicate regime changes or structural breaks; MLE assumes stationarity

---

### 🔗 Related Chapters

- [Ch 11: Black-Scholes Model](ch11_black_scholes_model_via_replication.md) — Uses lognormal price assumption as foundation
- [Ch 21: Stochastic Volatility Models](ch21_stochastic_volatility_models.md) — Relaxes constant volatility, captures fat tails
- [Ch 24: Time Series & ML for Volatility](ch24_timeseries_ml_volatility.md) — Advanced estimation beyond historical vol

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Billingsley, *Probability and Measure* — core distribution theory and probability foundations.
- Durrett, *Probability: Theory and Examples* — modern probability foundations and useful examples.
- Tsay, *Analysis of Financial Time Series* — volatility estimation and empirical time-series behavior in finance.

---

## Exercises

### Conceptual Questions

1. **Normal vs Lognormal**: Explain why we model stock returns as normal but stock prices as lognormal. What would go wrong if we did it the other way?

2. **Memoryless Property**: Prove that the exponential distribution is the only continuous distribution with the memoryless property.

3. **Volatility Scaling**: Explain why volatility scales with $\sqrt{time}$ and not linearly with time. What assumption underlies this scaling?

4. **MLE vs Moments**: Compare MLE to the method of moments. When would you prefer one over the other?

5. **Fat Tails**: Real financial returns have "fatter tails" than the normal distribution. What are the practical implications for (a) VaR calculations, (b) option pricing, (c) portfolio optimization?

### Mathematical Problems

6. **Normal Calculations**: If $X \sim N(100, 225)$, calculate:
   a) $P(X \gt 115)$
   b) $P(85 \lt X \lt 115)$
   c) The 95th percentile of $X$

7. **Lognormal Moments**: If $\log Y \sim N(3, 0.25)$, find:
   a) $E[Y]$
   b) $\mathrm{Var}(Y)$
   c) $P(Y \gt 25)$

8. **Exponential Waiting Times**: Defaults arrive with rate $\lambda = 0.05$ per year. Calculate:
   a) Probability of no default in 10 years
   b) Expected time to first default
   c) Given no default in 5 years, probability of no default in next 5 years

9. **Poisson Counting**: Trades arrive at rate 4 per hour. Calculate:
   a) Probability of exactly 10 trades in 2 hours
   b) Probability of at least 5 trades in 1 hour
   c) Expected number of trades in 30 minutes

10. **MLE Derivation**: Derive the MLE for $\lambda$ in the exponential distribution. Show all steps.

11. **MLE for Lognormal**: If $Y_1, \ldots, Y_n$ are i.i.d. lognormal with parameters $\mu$ and $\sigma^2$, derive the MLEs $\hat{\mu}$ and $\hat{\sigma}^2$.

### Financial Applications

12. **VaR Calculation**: A \$10M portfolio has daily returns distributed as $N(0.0003, 0.015^2)$. Calculate:
    a) 1-day 95% VaR
    b) 1-day 99% VaR
    c) 10-day 95% VaR (assume independent days)

13. **Option Payoff**: Stock at $S_0 = 100$ follows GBM with $\mu = 0.08$, $\sigma = 0.25$ (annualized). Calculate the expected payoff of:
    a) A call option with strike $K = 110$ after 1 year
    b) A put option with strike $K = 90$ after 1 year

14. **Credit Spreads**: A bond has 5 years to maturity. Default intensity is $\lambda = 0.02$ and loss-given-default is 60%. What credit spread (in basis points) should compensate for default risk?

15. **Historical Volatility**: Given 5 daily prices: 100, 102, 101, 103, 102, calculate:
    a) Daily log returns
    b) Sample variance of returns
    c) Annualized volatility (use 252 trading days)

16. **EWMA Update**: Volatility yesterday was $\sigma_{t-1} = 0.02$ (2%). Today's return was $r_t = 0.03$ (3%). Using $\lambda = 0.94$, calculate today's EWMA volatility estimate.

17. **Volatility Comparison**: You estimate historical volatility from 30 days of data and get 18%. Market implied volatility for ATM options is 25%. Discuss possible reasons for this discrepancy and trading implications.

### Computational Problems

18. **Simulation Study**: 
    a) Simulate 10,000 samples of size $n=100$ from $N(0, 1)$
    b) For each sample, calculate the MLE $\hat{\sigma}^2$
    c) Plot the sampling distribution of $\hat{\sigma}^2$
    d) Verify that $E[\hat{\sigma}^2] \approx 1$ and calculate the variance

19. **Option Pricing**: Implement a Monte Carlo simulation to price a European call option:
    - $S_0 = 100$, $K = 105$, $r = 0.05$, $\sigma = 0.20$, $T = 1$
    - Simulate 10,000 paths of $S_T = S_0 e^{(r-\sigma^2/2)T + \sigma\sqrt{T}Z}$
    - Calculate average payoff $\max(S_T - K, 0)$
    - Discount at rate $r$ to get option price
    - Compare to Black-Scholes formula

20. **Rolling Volatility**: 
    a) Download 2 years of daily prices for SPY (S&P 500 ETF)
    b) Calculate 30-day rolling volatility (annualized)
    c) Calculate EWMA volatility with $\lambda = 0.94$
    d) Plot both against time
    e) Compare to VIX index

### Advanced Problems

21. **Lognormal Integral**: Derive the formula for $E[S_T \cdot I(S_T \gt K)]$ when $S_T$ is lognormal. This appears in the Black-Scholes formula.

22. **Fisher Information**: For $X_1, \ldots, X_n \sim N(\mu, \sigma^2)$, calculate the Fisher Information matrix for $\theta = (\mu, \sigma^2)$.

23. **GARCH(1,1)**: Explain how the model $\sigma_t^2 = \omega + \alpha r_{t-1}^2 + \beta \sigma_{t-1}^2$ generalizes EWMA. What constraints on parameters ensure positive variance and stationarity?

24. **Compound Poisson**: Losses occur according to a Poisson process with rate $\lambda = 0.5$ per year. Each loss is lognormally distributed with parameters $\mu = 10$, $\sigma = 2$ (in dollars). Calculate the expected total loss over 1 year.

25. **Implied vs Realized**: Over the past year, implied volatility averaged 22% while realized volatility was 18%. Explain how a trader could have profited from this discrepancy (ignoring transaction costs and other market frictions).

---


## Appendix: Technical Details

### Derivation of Lognormal Mean

If $Y = e^X$ where $X \sim N(\mu, \sigma^2)$:

$$E[Y] = \int_{-\infty}^\infty e^x \cdot \frac{1}{\sqrt{2\pi\sigma^2}} e^{-(x-\mu)^2/(2\sigma^2)} dx$$

Complete the square in the exponent:

$$x - \frac{(x-\mu)^2}{2\sigma^2} = -\frac{1}{2\sigma^2}[x^2 - 2x\mu - 2\sigma^2 x + \mu^2]$$

$$= -\frac{1}{2\sigma^2}[x^2 - 2x(\mu + \sigma^2) + \mu^2]$$

$$= -\frac{1}{2\sigma^2}[(x - (\mu + \sigma^2))^2 - 2\mu\sigma^2 - \sigma^4]$$

$$= -\frac{(x - (\mu + \sigma^2))^2}{2\sigma^2} + \mu + \frac{\sigma^2}{2}$$

Therefore:

$$E[Y] = e^{\mu + \sigma^2/2} \int_{-\infty}^\infty \frac{1}{\sqrt{2\pi\sigma^2}} e^{-(x-(\mu+\sigma^2))^2/(2\sigma^2)} dx = e^{\mu + \sigma^2/2}$$

### Box-Muller Transform

To generate normal random variables from uniform:

1. Generate $U_1, U_2 \sim \text{Uniform}(0,1)$ independently
2. Transform:

   $Z_1 = \sqrt{-2\log U_1} \cos(2\pi U_2)$

   $Z_2 = \sqrt{-2\log U_1} \sin(2\pi U_2)$

3. Then $Z_1, Z_2 \sim N(0,1)$ independently

### Characteristic Functions

The characteristic function is the Fourier transform of the PDF:

$$\phi_X(t) = E[e^{itX}] = \int_{-\infty}^\infty e^{itx} f(x) dx$$

For normal $X \sim N(\mu, \sigma^2)$:

$$\phi_X(t) = e^{i\mu t - \sigma^2 t^2/2}$$

Characteristic functions always exist (unlike MGFs) and uniquely determine the distribution.

---

**📋 [← Back to Chapter Outline](CHAPTER_OUTLINE.md) | [Next Chapter: Measure Theory & Probability Spaces →](ch03_measure_theory_probability_spaces.md)**

---

## Solutions

**Note**: Solutions to all exercises are available in [Chapter 2 Solutions →](../solutions/ch02_solutions_a.md)
