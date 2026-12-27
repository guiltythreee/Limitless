# Chapter 2: Solutions to Exercises
# Probability Distributions & Statistical Inference

**📖 [← Back to Chapter 2](../chapters/ch02_statistical_foundations.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

---

## Quick Navigation

**Conceptual Questions:**
- [Exercise 1: Normal vs Lognormal](#exercise-1)
- [Exercise 2: Memoryless Property](#exercise-2)
- [Exercise 3: Volatility Scaling](#exercise-3)
- [Exercise 4: MLE vs Moments](#exercise-4)
- [Exercise 5: Fat Tails](#exercise-5)

**Mathematical Problems:**
- [Exercise 6: Normal Calculations](#exercise-6)
- [Exercise 7: Lognormal Moments](#exercise-7)
- [Exercise 8: Exponential Waiting Times](#exercise-8)
- [Exercise 9: Poisson Counting](#exercise-9)
- [Exercise 10: MLE Derivation](#exercise-10)
- [Exercise 11: MLE for Lognormal](#exercise-11)

**Financial Applications:**
- [Exercise 12: VaR Calculation](#exercise-12)
- [Exercise 13: Option Payoff](#exercise-13)
- [Exercise 14: Credit Spreads](#exercise-14)
- [Exercise 15: Historical Volatility](#exercise-15)
- [Exercise 16: EWMA Update](#exercise-16)
- [Exercise 17: Volatility Comparison](#exercise-17)

**Computational Problems:**
- [Exercise 18: Simulation Study](#exercise-18)
- [Exercise 19: Option Pricing Monte Carlo](#exercise-19)
- [Exercise 20: Rolling Volatility](#exercise-20)

**Advanced Problems:**
- [Exercise 21: Lognormal Integral](#exercise-21)
- [Exercise 22: Fisher Information](#exercise-22)
- [Exercise 23: GARCH(1,1)](#exercise-23)
- [Exercise 24: Compound Poisson](#exercise-24)
- [Exercise 25: Implied vs Realized](#exercise-25)

---

## Conceptual Questions

<a id="exercise-1"></a>
### Exercise 1: Normal vs Lognormal

**Question**: Explain why we model stock returns as normal but stock prices as lognormal. What would go wrong if we did it the other way?

**Solution**:

**Why returns are normal and prices are lognormal**:

1. **Stock prices must be positive**: If we modeled prices $S_t$ as normal, there would be positive probability that $S_t \lt 0$, which is impossible (limited liability).

2. **Returns are approximately symmetric**: Daily returns (percent changes) tend to be approximately normally distributed, with roughly equal probability of positive and negative moves.

3. **Multiplicative nature**: Stock returns multiply over time. If today's return is $r_1$ and tomorrow's is $r_2$, the total effect is $(1+r_1)(1+r_2)$. Log returns add: $\log(1+r_1) + \log(1+r_2)$, which by the Central Limit Theorem tends to be normal.

4. **Mathematical consistency**: If log-returns are normal, then $\log\left(\frac{S_t}{S_0}\right) \sim N(\mu t, \sigma^2 t)$. Therefore: $S_t = S_0 e^{X_t}$ where $X_t$ is normal, making $S_t$ lognormal.

**What would go wrong if reversed**:

- **Normal prices**: Would allow negative prices (probability disaster). This conflicts with limited liability.

- **Lognormal simple returns**: If simple returns $r_t$ were lognormal, then $r_t \gt  0$ almost surely, implying prices only go up — unrealistic. In practice, log returns $X_t$ are normal, so gross returns $R_t = e^{X_t}$ are lognormal and simple returns $r_t = R_t - 1$ can be negative. Note: $\log$ of a lognormal is normal (not lognormal).

**Conclusion**: The normal-lognormal pairing is both mathematically natural and empirically reasonable.

---

<a id="exercise-2"></a>
### Exercise 2: Memoryless Property

**Question**: Prove that the exponential distribution is the only continuous distribution with the memoryless property.

**Solution**:

**Proof**:

Let $T$ be a continuous positive random variable with the memoryless property:

$$P(T \gt  s + t \mid T \gt  s) = P(T \gt  t) \text{ for all } s, t \geq 0$$

Define the survival function $S(t) = P(T \gt  t)$.

**Step 1**: Rewrite the memoryless property using the survival function.

$$P(T \gt  s + t \mid T \gt  s) = \frac{P(T \gt  s + t)}{P(T \gt  s)} = \frac{S(s+t)}{S(s)}$$

By the memoryless property, this equals $S(t)$. Therefore:

$$S(s+t) = S(s) \cdot S(t) \text{ for all } s, t \geq 0$$

**Step 2**: This is Cauchy's functional equation. For continuous functions, the only solution is:

$$S(t) = e^{ct}$$

for some constant $c$.

**Step 3**: Since $S(t) = P(T \gt  t)$ is a survival function, we need:
- $S(0) = 1$ (certainly alive at time 0)
- $S(\infty) = 0$ (eventually fails)
- $S(t)$ is decreasing

From $S(0) = 1$: $e^{c \cdot 0} = 1$ ✓

For $S(\infty) = 0$ and decreasing, we need $c \lt  0$. Let $c = -\lambda$ where $\lambda \gt  0$.

Therefore: $S(t) = e^{-\lambda t}$

**Step 4**: The corresponding PDF is:

$$f(t) = -\frac{dS}{dt} = \lambda e^{-\lambda t}$$

This is precisely the exponential distribution with rate $\lambda$.

**Conclusion**: The exponential distribution is the unique continuous distribution with the memoryless property.

**Intuition**: The memoryless property says "the past doesn't matter." This is characteristic of completely random processes with no aging or wear-out. Exponential is the continuous analog of the geometric distribution (discrete memoryless).

---

<a id="exercise-3"></a>
### Exercise 3: Volatility Scaling

**Question**: Explain why volatility scales with $\sqrt{time}$ and not linearly with time. What assumption underlies this scaling?

**Solution**:

**Why $\sqrt{T}$ scaling**:

Suppose daily returns are i.i.d. with variance $\sigma^2_{daily}$. Over $T$ days, the cumulative return is:

$$R_T = r_1 + r_2 + \cdots + r_T$$

**Step 1**: Calculate the variance of $R_T$.

By independence:

$$\mathrm{Var}(R_T) = \mathrm{Var}(r_1) + \cdots + \mathrm{Var}(r_T) = T \sigma^2_{daily}$$

**Step 2**: The standard deviation (volatility) is:

$$\sigma_T = \sqrt{\mathrm{Var}(R_T)} = \sqrt{T \sigma^2_{daily}} = \sigma_{daily} \sqrt{T}$$

**Not linear**: If volatility scaled linearly ($\sigma_T = T \sigma_{daily}$), then after many periods the uncertainty would grow without bound relative to the mean, making long-term forecasts impossible.

**Intuition**: When you sum independent random variables:
- **Means add linearly**: $E[R_T] = T \cdot E[r_{daily}]$
- **Variances add linearly**: $\mathrm{Var}(R_T) = T \cdot \mathrm{Var}(r_{daily})$
- **Standard deviations add as square root**: $\sigma_T = \sqrt{T} \cdot \sigma_{daily}$

This is why the signal-to-noise ratio $\frac{\mu T}{\sigma\sqrt{T}} = \frac{\mu\sqrt{T}}{\sigma}$ improves with time.

**Key assumption**: **Independence** (or at least uncorrelated returns). If returns were perfectly correlated, volatility would scale linearly. If negatively correlated (mean reversion), volatility would grow slower than $\sqrt{T}$.

**Practical implication**: To annualize daily volatility (252 trading days):

$$\sigma_{annual} = \sigma_{daily} \times \sqrt{252} \approx \sigma_{daily} \times 15.87$$

---

<a id="exercise-4"></a>
### Exercise 4: MLE vs Moments

**Question**: Compare MLE to the method of moments. When would you prefer one over the other?

**Solution**:

**Method of Moments (MoM)**:
- Match sample moments to theoretical moments
- Example: For normal, $\hat{\mu} = \bar{X}$, $\hat{\sigma}^2 = \frac{1}{n}\sum (X_i - \bar{X})^2$

**Maximum Likelihood Estimation (MLE)**:
- Choose parameters that maximize the likelihood of observing the data
- Solve: $\frac{\partial \ell(\theta)}{\partial \theta} = 0$

**Comparison**:

| Aspect | MLE | Method of Moments |
|--------|-----|-------------------|
| **Efficiency** | Asymptotically efficient (lowest variance) | Generally less efficient |
| **Consistency** | Consistent under regularity conditions | Consistent if moments exist |
| **Computation** | May require numerical optimization | Usually simple closed-form |
| **Robustness** | Sensitive to model misspecification | Can be more robust |
| **Theory** | Strong asymptotic theory | Simpler theory |

**When to prefer MLE**:
1. When computational resources allow
2. When model is believed to be correct
3. When efficiency matters (small samples)
4. When confidence intervals needed (Fisher information)
5. For complex models where moments are hard to derive

**When to prefer Method of Moments**:
1. Quick exploratory analysis
2. When MLE has no closed form
3. When computational resources limited
4. For robust estimation (less affected by outliers in some cases)
5. When intuition about moments is strong

**Example**: For normal distribution, MLE and MoM give same estimates for $\mu$ (both use $\bar{X}$). For $\sigma^2$, MLE uses $n$ divisor while unbiased uses $n-1$ (slight difference).

**Financial practice**: MLE is standard for serious model fitting (GARCH, stochastic volatility), but quick volatility estimates often use simple sample variance (MoM-style).

---

<a id="exercise-5"></a>
### Exercise 5: Fat Tails

**Question**: Real financial returns have "fatter tails" than the normal distribution. What are the practical implications for (a) VaR calculations, (b) option pricing, (c) portfolio optimization?

**Solution**:

**Fat tails** mean extreme events are more common than normal distribution predicts. Kurtosis > 3 (excess kurtosis > 0).

**a) VaR Calculations**:

**Problem**: Normal-based VaR underestimates tail risk.
- Normal 99% VaR uses $\Phi^{-1}(0.01) = -2.33\sigma$
- With fat tails, the true 1% quantile is further out (e.g., $-3\sigma$ or more)

**Consequence**: Bank loses money more than "1 day in 100" as predicted.

**Solutions**:
- Use t-distribution or other fat-tailed distributions
- Extreme Value Theory (EVT) for tail modeling
- Historical simulation (doesn't assume normality)
- Stress testing for extreme scenarios

**Example**: During 2008 crisis, "25-sigma events" occurred (impossible under normal), but reasonable under fat-tailed distributions.

**b) Option Pricing**:

**Problem**: Black-Scholes assumes lognormal (thin-tailed) price distribution.

**Consequence**: 
- Out-of-the-money puts are underpriced (crash risk underestimated)
- Out-of-the-money calls may be underpriced (large up-moves more likely)
- This creates the "volatility smile" or "smirk"

**Observation**: Market prices show **higher** implied volatility for OTM options, compensating for fat tails.

**Solutions**:
- Jump-diffusion models (Merton, Kou)
- Stochastic volatility (Heston)
- Local volatility models
- Use market-implied distributions instead of assuming lognormal

**c) Portfolio Optimization**:

**Problem**: Mean-variance optimization assumes returns are normal (or only cares about first two moments).

**Consequence**:
- Underestimates probability of large losses
- Optimal portfolios may be too aggressive
- Doesn't account for skewness (asymmetry)

**Solutions**:
- Include higher moments (mean-variance-skewness-kurtosis)
- Use Conditional VaR (CVaR) or Expected Shortfall instead of variance
- Robust optimization (account for parameter uncertainty)
- Risk parity approaches
- Tail risk hedging strategies

**Example**: A portfolio optimized for Sharpe ratio under normal assumption might allocate heavily to strategies that "sell volatility" (collect small premiums but have occasional large losses). This looks great until tail event occurs.

**General Implications**:
- Always stress-test models with extreme scenarios
- Use multiple approaches (parametric, non-parametric, scenario-based)
- Be humble about model assumptions
- Consider tail hedges (put options, volatility products)

---

## Mathematical Problems

<a id="exercise-6"></a>
### Exercise 6: Normal Calculations

**Question**: If $X \sim N(100, 225)$, calculate: (a) $P(X \gt  115)$, (b) $P(85 \lt  X \lt  115)$, (c) The 95th percentile of $X$

**Solution**:

Given: $X \sim N(100, 225)$, so $\mu = 100$, $\sigma^2 = 225$, $\sigma = 15$.

**a) $P(X \gt  115)$**:

Standardize: $Z = \frac{X - \mu}{\sigma} = \frac{X - 100}{15} \sim N(0,1)$

$$P(X \gt  115) = P\left(\frac{X-100}{15} \gt  \frac{115-100}{15}\right) = P(Z \gt  1)$$

Using standard normal table: $\Phi(1) = 0.8413$

$$P(Z \gt  1) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$$

**Answer**: 15.87% probability

**b) $P(85 \lt  X \lt  115)$**:

$$P(85 \lt  X \lt  115) = P\left(\frac{85-100}{15} \lt  Z \lt  \frac{115-100}{15}\right) = P(-1 \lt  Z \lt  1)$$

$$= \Phi(1) - \Phi(-1) = 0.8413 - 0.1587 = 0.6826$$

**Answer**: 68.26% probability (this is the famous 68% rule!)

**c) 95th percentile**:

Find $x$ such that $P(X \leq x) = 0.95$.

$$P(X \leq x) = P\left(Z \leq \frac{x-100}{15}\right) = 0.95$$

From table: $\Phi^{-1}(0.95) = 1.645$

$$\frac{x - 100}{15} = 1.645$$

$$x = 100 + 15 \times 1.645 = 100 + 24.675 = 124.675$$

**Answer**: 124.68

**Interpretation**: 95% of values are below 124.68, and 5% are above.

---

<a id="exercise-7"></a>
### Exercise 7: Lognormal Moments

**Question**: If $\log Y \sim N(3, 0.25)$, find: (a) $E[Y]$, (b) $\mathrm{Var}(Y)$, (c) $P(Y \gt  25)$

**Solution**:

Given: $\log Y \sim N(3, 0.25)$, so $\mu = 3$, $\sigma^2 = 0.25$, $\sigma = 0.5$.

Therefore $Y \sim \text{Lognormal}(3, 0.25)$.

**a) $E[Y]$**:

Use the lognormal mean formula:

$$E[Y] = e^{\mu + \sigma^2/2} = e^{3 + 0.25/2} = e^{3 + 0.125} = e^{3.125}$$

$$= 22.76$$

**Answer**: $E[Y] = 22.76$

**Note**: This is NOT $e^3 = 20.09$. The $\sigma^2/2$ correction is crucial!

**b) $\mathrm{Var}(Y)$**:

Use the lognormal variance formula:

$$\mathrm{Var}(Y) = e^{2\mu + \sigma^2}(e^{\sigma^2} - 1)$$

$$= e^{2(3) + 0.25}(e^{0.25} - 1)$$

$$= e^{6.25}(e^{0.25} - 1)$$

$$= 518.01 \times (1.284 - 1)$$

$$= 518.01 \times 0.284 = 147.11$$

**Answer**: $\mathrm{Var}(Y) = 147.11$

**Check**: Standard deviation $= \sqrt{147.11} = 12.13$, which is reasonable.

**c) $P(Y \gt  25)$**:

Since $Y = e^X$ where $X \sim N(3, 0.25)$:

$$P(Y \gt  25) = P(e^X \gt  25) = P(X \gt  \log 25)$$

Calculate: $\log 25 = 3.219$

$$P(X \gt  3.219) = P\left(\frac{X-3}{0.5} \gt  \frac{3.219-3}{0.5}\right) = P(Z \gt  0.438)$$

From table: $\Phi(0.438) \approx 0.669$

$$P(Z \gt  0.438) = 1 - 0.669 = 0.331$$

**Answer**: 33.1% probability

**Interpretation**: There's roughly 1-in-3 chance that $Y$ exceeds 25, even though the mean is only 22.76. This reflects the right-skewed nature of lognormal distributions.

---

<a id="exercise-8"></a>
### Exercise 8: Exponential Waiting Times

**Question**: Defaults arrive with rate $\lambda = 0.05$ per year. Calculate: (a) Probability of no default in 10 years, (b) Expected time to first default, (c) Given no default in 5 years, probability of no default in next 5 years

**Solution**:

Given: $T \sim \text{Exp}(0.05)$ where $T$ is time to default.

**a) Probability of no default in 10 years**:

$$P(T \gt  10) = e^{-\lambda t} = e^{-0.05 \times 10} = e^{-0.5} = 0.6065$$

**Answer**: 60.65% survival probability

**Interpretation**: With a 5% annual default rate, there's still a 61% chance of surviving 10 years.

**b) Expected time to first default**:

For exponential distribution:

$$E[T] = \frac{1}{\lambda} = \frac{1}{0.05} = 20 \text{ years}$$

**Answer**: 20 years

**Interpretation**: On average, default occurs after 20 years, though the median is lower: $\text{median} = \frac{\log 2}{\lambda} = 13.86$ years.

**c) Given no default in 5 years, probability of no default in next 5 years**:

By the **memoryless property**:

$$P(T \gt  5+5 \mid T \gt  5) = P(T \gt  5) = e^{-0.05 \times 5} = e^{-0.25} = 0.7788$$

**Answer**: 77.88%

**Key insight**: The fact that the bond survived 5 years provides NO information about future default probability! This is the memoryless property - "the past doesn't matter."

**Alternative calculation** (without using memoryless property):

$$P(T \gt  10 \mid T \gt  5) = \frac{P(T \gt  10)}{P(T \gt  5)} = \frac{e^{-0.5}}{e^{-0.25}} = e^{-0.25} = 0.7788$$

Same answer!

---

<a id="exercise-9"></a>
### Exercise 9: Poisson Counting

**Question**: Trades arrive at rate 4 per hour. Calculate: (a) Probability of exactly 10 trades in 2 hours, (b) Probability of at least 5 trades in 1 hour, (c) Expected number of trades in 30 minutes

**Solution**:

Given: $\lambda = 4$ trades per hour.

**a) Probability of exactly 10 trades in 2 hours**:

In 2 hours, $N \sim \text{Pois}(4 \times 2) = \text{Pois}(8)$.

$$P(N = 10) = \frac{8^{10} e^{-8}}{10!}$$

Calculate:
- $8^{10} = 1,073,741,824$
- $e^{-8} = 0.000335$
- $10! = 3,628,800$

$$P(N = 10) = \frac{1,073,741,824 \times 0.000335}{3,628,800} = \frac{359,704}{3,628,800} = 0.0993$$

**Answer**: 9.93% probability

**b) Probability of at least 5 trades in 1 hour**:

In 1 hour, $N \sim \text{Pois}(4)$.

$$P(N \geq 5) = 1 - P(N \leq 4) = 1 - \sum_{k=0}^4 \frac{4^k e^{-4}}{k!}$$

Calculate each term:
- $P(N=0) = e^{-4} = 0.0183$
- $P(N=1) = 4e^{-4} = 0.0733$
- $P(N=2) = \frac{16e^{-4}}{2} = 0.1465$
- $P(N=3) = \frac{64e^{-4}}{6} = 0.1954$
- $P(N=4) = \frac{256e^{-4}}{24} = 0.1954$

Sum: $0.0183 + 0.0733 + 0.1465 + 0.1954 + 0.1954 = 0.6289$

$$P(N \geq 5) = 1 - 0.6289 = 0.3711$$

**Answer**: 37.11% probability

**c) Expected number of trades in 30 minutes**:

30 minutes = 0.5 hours, so $N \sim \text{Pois}(4 \times 0.5) = \text{Pois}(2)$.

For Poisson, $E[N] = \lambda$:

$$E[N] = 2$$

**Answer**: 2 trades on average

**Interpretation**: The rate scales linearly with time. Double the time, double the expected count.

---

<a id="exercise-10"></a>
### Exercise 10: MLE Derivation

**Question**: Derive the MLE for $\lambda$ in the exponential distribution. Show all steps.

**Solution**:

Given: $X_1, \ldots, X_n$ are i.i.d. $\text{Exp}(\lambda)$ with PDF $f(x; \lambda) = \lambda e^{-\lambda x}$ for $x \geq 0$.

**Step 1**: Write the likelihood function.

$$L(\lambda) = \prod_{i=1}^n f(x_i; \lambda) = \prod_{i=1}^n \lambda e^{-\lambda x_i} = \lambda^n e^{-\lambda \sum_{i=1}^n x_i}$$

**Step 2**: Take the log-likelihood.

$$\ell(\lambda) = \log L(\lambda) = \log(\lambda^n) + \log(e^{-\lambda \sum x_i})$$

$$= n \log \lambda - \lambda \sum_{i=1}^n x_i$$

**Step 3**: Differentiate with respect to $\lambda$.

$$\frac{\partial \ell}{\partial \lambda} = \frac{n}{\lambda} - \sum_{i=1}^n x_i$$

**Step 4**: Set equal to zero and solve.

$$\frac{n}{\lambda} - \sum_{i=1}^n x_i = 0$$

$$\frac{n}{\lambda} = \sum_{i=1}^n x_i$$

$$\hat{\lambda}_{MLE} = \frac{n}{\sum_{i=1}^n x_i} = \frac{1}{\bar{x}}$$

**Step 5**: Verify it's a maximum (second derivative test).

$$\frac{\partial^2 \ell}{\partial \lambda^2} = -\frac{n}{\lambda^2} \lt  0$$

Since the second derivative is negative, this is indeed a maximum.

**Answer**: $\hat{\lambda}_{MLE} = \frac{1}{\bar{x}}$

**Interpretation**: If the average waiting time is $\bar{x}$, then the estimated rate is $1/\bar{x}$ events per unit time. This makes intuitive sense!

**Example**: If defaults occur at average intervals of 20 years, the estimated rate is $\lambda = 1/20 = 0.05$ per year (5% annual default rate).

---

<a id="exercise-11"></a>
### Exercise 11: MLE for Lognormal

**Question**: If $Y_1, \ldots, Y_n$ are i.i.d. lognormal with parameters $\mu$ and $\sigma^2$, derive the MLEs $\hat{\mu}$ and $\hat{\sigma}^2$.

**Solution**:

Given: $Y_i \sim \text{Lognormal}(\mu, \sigma^2)$, which means $\log Y_i \sim N(\mu, \sigma^2)$.

**Key insight**: Instead of working with the complicated lognormal PDF, transform to normal!

**Step 1**: Define $X_i = \log Y_i$. Then $X_1, \ldots, X_n$ are i.i.d. $N(\mu, \sigma^2)$.

**Step 2**: The likelihood for $X_i$ (normal) is:

$$L(\mu, \sigma^2) = \prod_{i=1}^n \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(x_i - \mu)^2}{2\sigma^2}\right)$$

**Step 3**: Log-likelihood:

$$\ell(\mu, \sigma^2) = -\frac{n}{2}\log(2\pi) - \frac{n}{2}\log(\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2$$

**Step 4**: Differentiate with respect to $\mu$:

$$\frac{\partial \ell}{\partial \mu} = \frac{1}{\sigma^2}\sum_{i=1}^n (x_i - \mu)$$

Setting equal to zero:

$$\sum_{i=1}^n (x_i - \mu) = 0 \Rightarrow \hat{\mu} = \frac{1}{n}\sum_{i=1}^n x_i = \bar{x}$$

**Step 5**: Differentiate with respect to $\sigma^2$:

$$\frac{\partial \ell}{\partial \sigma^2} = -\frac{n}{2\sigma^2} + \frac{1}{2\sigma^4}\sum_{i=1}^n (x_i - \mu)^2$$

Setting equal to zero:

$$-\frac{n}{2\sigma^2} + \frac{1}{2\sigma^4}\sum_{i=1}^n (x_i - \hat{\mu})^2 = 0$$

$$\frac{n}{\sigma^2} = \frac{1}{\sigma^4}\sum_{i=1}^n (x_i - \hat{\mu})^2$$

$$\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \hat{\mu})^2$$

**Step 6**: Express in terms of original data $Y_i$:

Since $X_i = \log Y_i$:

$$\hat{\mu} = \frac{1}{n}\sum_{i=1}^n \log Y_i = \overline{\log Y}$$

$$\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (\log Y_i - \hat{\mu})^2$$

**Answer**:

$$\hat{\mu}_{MLE} = \frac{1}{n}\sum_{i=1}^n \log Y_i$$

$$\hat{\sigma}^2_{MLE} = \frac{1}{n}\sum_{i=1}^n (\log Y_i - \hat{\mu})^2$$

**Practical implementation**:
1. Take logarithm of all observations
2. Calculate mean and variance of log-observations
3. These are your MLE estimates!

**Example**: Stock prices 100, 105, 98, 110
- Log prices: 4.605, 4.654, 4.585, 4.700
- Mean: $\hat{\mu} = 4.636$
- Variance: $\hat{\sigma}^2 = 0.00201$

---

## Financial Applications

<a id="exercise-12"></a>
### Exercise 12: VaR Calculation

**Question**: A USD 10M portfolio has daily returns distributed as $N(0.0003, 0.015^2)$. Calculate: (a) 1-day 95% VaR, (b) 1-day 99% VaR, (c) 10-day 95% VaR (assume independent days)

**Solution**:

Given: Portfolio value $V = 10\\text{M}$ USD, daily return $R \sim N(0.0003, 0.015^2)$.

VaR is the quantile such that losses exceed it only with the stated tail probability (e.g. 5% for 95% VaR). It is **not** an "expected loss" — that quantity is Expected Shortfall (CVaR).

**a) 1-day 95% VaR**:

95% VaR corresponds to the 5th percentile of the return distribution (worst 5% of outcomes).

Find $r_{0.05}$ such that $P(R \leq r_{0.05}) = 0.05$:

$$r_{0.05} = \mu + \sigma \cdot \Phi^{-1}(0.05) = 0.0003 + 0.015 \times (-1.645)$$

$$= 0.0003 - 0.0247 = -0.0244$$

Loss in dollar terms: $VaR = V \times |r_{0.05}| = 10\\text{M} \times 0.0244 = 244,000$ USD

**Answer**: USD 244,000 (95% VaR)

**Interpretation**: We expect to lose no more than USD 244k in 95% of days. Or: 1 day in 20, we'll lose more than this amount.

**b) 1-day 99% VaR**:

For 99% confidence (1st percentile):

$$r_{0.01} = 0.0003 + 0.015 \times \Phi^{-1}(0.01) = 0.0003 + 0.015 \times (-2.326)$$

$$= 0.0003 - 0.0349 = -0.0346$$

$$VaR = 10\\text{M} \times 0.0346 = 346,000$$

**Answer**: USD 346,000 (99% VaR)

**Interpretation**: 1 day in 100, we expect losses exceeding USD 346k.

**c) 10-day 95% VaR**:

With independent returns, the 10-day return is:

$$R_{10} = \sum_{i=1}^{10} R_i \sim N(10 \times 0.0003, 10 \times 0.015^2)$$

Mean: $\mu_{10} = 10 \times 0.0003 = 0.003$
Std dev: $\sigma_{10} = \sqrt{10} \times 0.015 = 0.0474$

5th percentile:

$$r_{0.05} = 0.003 + 0.0474 \times (-1.645) = 0.003 - 0.0780 = -0.0750$$

$$VaR_{10} = 10\\text{M} \times 0.0750 = 750,000$$

**Answer**: USD 750,000 (10-day 95% VaR)

**Key observation**: 10-day VaR is NOT 10× the 1-day VaR! It's only $\sqrt{10} \approx 3.16$ times larger: $244k \times 3.16 \approx 771k$ (close to USD 750k after accounting for mean).

---

<a id="exercise-13"></a>
### Exercise 13: Option Payoff

**Question**: Stock at $S_0 = 100$ follows GBM with $\mu = 0.08$, $\sigma = 0.25$ (annualized). Calculate the expected payoff of: (a) A call option with strike $K = 110$ after 1 year, (b) A put option with strike $K = 90$ after 1 year

**Solution**:

Given: $S_0 = 100$, $\mu = 0.08$, $\sigma = 0.25$, $T = 1$ year.

Under GBM: $\log(S_T/S_0) \sim N((\mu - \sigma^2/2)T, \sigma^2 T)$

$$\log(S_T/S_0) \sim N(0.08 - 0.03125, 0.0625) = N(0.04875, 0.0625)$$

So: $\log S_T \sim N(\log 100 + 0.04875, 0.0625) = N(4.6538, 0.0625)$

Standard deviation: $\sigma_{\log S} = \sqrt{0.0625} = 0.25$

**a) Call option payoff: $\max(S_T - 110, 0)$**

$$E[\max(S_T - 110, 0)] = E[S_T \cdot \mathbb{1}_{S_T \gt  110}] - 110 \cdot P(S_T \gt  110)$$

**Step 1**: Calculate $P(S_T \gt  110)$

$$P(S_T \gt  110) = P(\log S_T \gt  \log 110) = P(X \gt  4.7005)$$

where $X \sim N(4.6538, 0.0625)$.

Standardize:

$$P(X \gt  4.7005) = P\left(Z \gt  \frac{4.7005 - 4.6538}{0.25}\right) = P(Z \gt  0.1868)$$

$$= 1 - \Phi(0.1868) = 1 - 0.574 = 0.426$$

**Step 2**: Calculate $E[S_T \cdot \mathbb{1}_{S_T \gt  110}]$

For lognormal, this equals:

$$S_0 e^{\mu T} \Phi(d) \text{ where } d = \frac{\log(S_0/K) + (\mu + \sigma^2/2)T}{\sigma\sqrt{T}}$$

$$d = \frac{\log(100/110) + (0.08 + 0.03125) \times 1}{0.25} = \frac{-0.0953 + 0.1113}{0.25} = 0.064$$

$$E[S_T \cdot \mathbb{1}_{S_T \gt  110}] = 100 \times e^{0.08} \times \Phi(0.064) = 108.33 \times 0.5254 = 56.92$$

**Step 3**: Calculate expected payoff

$$E[\max(S_T - 110, 0)] = 56.92 - 110 \times 0.426 = 56.92 - 46.86 = 10.06$$

**Answer**: \$10.06

**Note**: This is the **undiscounted** expected payoff. For option pricing, we'd discount at risk-free rate and use risk-neutral measure.

**b) Put option payoff: $\max(90 - S_T, 0)$**

$$E[\max(90 - S_T, 0)] = 90 \cdot P(S_T \lt  90) - E[S_T \cdot \mathbb{1}_{S_T \lt  90}]$$

**Step 1**: Calculate $P(S_T \lt  90)$

$$P(S_T \lt  90) = P(\log S_T \lt  \log 90) = P(X \lt  4.4998)$$

$$= P\left(Z \lt  \frac{4.4998 - 4.6538}{0.25}\right) = P(Z \lt  -0.616) = \Phi(-0.616) = 0.269$$

**Step 2**: Calculate $E[S_T \cdot \mathbb{1}_{S_T \lt  90}]$

$$E[S_T \cdot \mathbb{1}_{S_T \lt  90}] = 100 \times e^{0.08} \times \Phi(-d)$$

where $d = \frac{\log(100/90) + 0.1113}{0.25} = \frac{0.1054 + 0.1113}{0.25} = 0.867$

$$= 108.33 \times \Phi(-0.867) = 108.33 \times 0.193 = 20.91$$

**Step 3**: Calculate expected payoff

$$E[\max(90 - S_T, 0)] = 90 \times P(S_T \lt  90) - E[S_T \cdot \mathbb{1}_{S_T \lt  90}] = 90 \times 0.2688 - 20.92 = 24.19 - 20.92 = 3.27$$

**Answer**: \$3.27

**Interpretation**: The call has higher expected payoff because the stock is expected to drift upward ($\mu = 8\\%$). In risk-neutral pricing, we'd replace $\mu$ with $r$ (risk-free rate).

---

<a id="exercise-14"></a>
### Exercise 14: Credit Spreads

**Question**: A bond has 5 years to maturity. Default intensity is $\lambda = 0.02$ and loss-given-default is 60%. What credit spread (in basis points) should compensate for default risk?

**Solution**:

Given: $T = 5$ years, $\lambda = 0.02$ per year, LGD = 60% = 0.60.

**Step 1**: Calculate survival probability

$$P(\tau \gt  T) = e^{-\lambda T} = e^{-0.02 \times 5} = e^{-0.1} = 0.9048$$

Default probability: $P(\tau \leq T) = 1 - 0.9048 = 0.0952$ (9.52%)

**Step 2**: Calculate expected loss

$$\text{Expected Loss} = P(\text{default}) \times \text{LGD} = 0.0952 \times 0.60 = 0.0571$$

Or 5.71% of face value.

**Step 3**: Approximate credit spread

For small spreads and moderate maturity, the credit spread $s$ approximately satisfies:

$$s \times T \approx \text{Expected Loss}$$

$$s = \frac{0.0571}{5} = 0.01142 = 1.142\\%$$

In basis points: $1.142\\% \times 10,000 = 114.2$ basis points

**Answer**: **114 basis points** (or 1.14% per annum)

**Alternative formula** (more accurate):

$$s \approx \lambda \times \text{LGD} = 0.02 \times 0.60 = 0.012 = 1.2\\% = 120 \text{ bps}$$

This gives 120 bps, slightly higher because it doesn't account for the time value of money.

**Interpretation**: An investor should demand 114-120 bps above the risk-free rate to compensate for the expected loss from default. This assumes risk-neutrality; in practice, spreads also include a risk premium.

---

<a id="exercise-15"></a>
### Exercise 15: Historical Volatility

**Question**: Given 5 daily prices: 100, 102, 101, 103, 102, calculate: (a) Daily log returns, (b) Sample variance of returns, (c) Annualized volatility (use 252 trading days)

**Solution**:

Given prices: $S_0 = 100, S_1 = 102, S_2 = 101, S_3 = 103, S_4 = 102$

**a) Daily log returns**:

$$r_t = \log(S_t/S_{t-1})$$

$$r_1 = \log(102/100) = \log(1.02) = 0.0198$$

$$r_2 = \log(101/102) = \log(0.9902) = -0.0099$$

$$r_3 = \log(103/101) = \log(1.0198) = 0.0196$$

$$r_4 = \log(102/103) = \log(0.9903) = -0.0098$$

**Answer**: Returns are: $0.0198, -0.0099, 0.0196, -0.0098$

**b) Sample variance**:

**Step 1**: Calculate sample mean

$$\bar{r} = \frac{1}{4}(0.0198 - 0.0099 + 0.0196 - 0.0098) = \frac{0.0197}{4} = 0.0049$$

**Step 2**: Calculate deviations

$$r_1 - \bar{r} = 0.0198 - 0.0049 = 0.0149$$

$$r_2 - \bar{r} = -0.0099 - 0.0049 = -0.0148$$

$$r_3 - \bar{r} = 0.0196 - 0.0049 = 0.0147$$

$$r_4 - \bar{r} = -0.0098 - 0.0049 = -0.0147$$

**Step 3**: Calculate sample variance (unbiased estimator, using $n-1 = 3$)

$$s^2 = \frac{1}{3}\sum_{i=1}^4 (r_i - \bar{r})^2$$

$$= \frac{1}{3}[(0.0149)^2 + (-0.0148)^2 + (0.0147)^2 + (-0.0147)^2]$$

$$= \frac{1}{3}[0.000222 + 0.000219 + 0.000216 + 0.000216]$$

$$= \frac{0.000873}{3} = 0.000291$$

**Answer**: Sample variance = $0.000291$ (daily)

Daily volatility: $s = \sqrt{0.000291} = 0.01706 = 1.706\\%$

**c) Annualized volatility**:

$$\sigma_{annual} = \sigma_{daily} \times \sqrt{252}$$

$$= 0.01706 \times \sqrt{252} = 0.01706 \times 15.875 = 0.2708$$

**Answer**: **27.08% annualized volatility**

**Interpretation**: This is quite high! SPY (S&P 500) typically has 15-20% annualized volatility. But with only 4 returns, our estimate is very noisy. More data would give a more reliable estimate.

**Note**: We use $\sqrt{252}$ because:
- There are 252 trading days per year
- Volatility scales with square root of time
- This converts daily volatility to annual volatility

---

<a id="exercise-16"></a>
### Exercise 16: EWMA Update

**Question**: Volatility yesterday was $\sigma_{t-1} = 0.02$ (2%). Today's return was $r_t = 0.03$ (3%). Using $\lambda = 0.94$, calculate today's EWMA volatility estimate.

**Solution**:

Given: $\sigma_{t-1} = 0.02$, $r_t = 0.03$, $\lambda = 0.94$

The EWMA formula for variance is:

$$\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_t^2$$

**Step 1**: Calculate yesterday's variance

$$\sigma_{t-1}^2 = (0.02)^2 = 0.0004$$

**Step 2**: Calculate today's squared return

$$r_t^2 = (0.03)^2 = 0.0009$$

**Step 3**: Apply EWMA formula

$$\sigma_t^2 = 0.94 \times 0.0004 + 0.06 \times 0.0009$$

$$= 0.000376 + 0.000054 = 0.000430$$

**Step 4**: Take square root for volatility

$$\sigma_t = \sqrt{0.000430} = 0.0207 = 2.07\\%$$

**Answer**: **2.07% (daily volatility)**

**Interpretation**: 
- Yesterday's volatility was 2%
- Today we observed a large return (3%), which is a "surprise"
- The EWMA updates the volatility estimate upward to 2.07%
- The large return signals increased market volatility
- 94% weight on previous estimate, 6% on new information

**Effect of $\lambda$**:
- Larger $\lambda$ (e.g., 0.97) → slower adaptation, smoother estimates
- Smaller $\lambda$ (e.g., 0.90) → faster adaptation, more reactive to recent data
- RiskMetrics standard: $\lambda = 0.94$ for daily data

---

<a id="exercise-17"></a>
### Exercise 17: Volatility Comparison

**Question**: You estimate historical volatility from 30 days of data and get 18%. Market implied volatility for ATM options is 25%. Discuss possible reasons for this discrepancy and trading implications.

**Solution**:

**Observed**: Historical vol = 18%, Implied vol = 25% (significant 7% gap)

**Possible reasons for the discrepancy**:

**1. Forward-looking vs Backward-looking**:
- Historical vol: Based on past 30 days (what happened)
- Implied vol: Market's expectation for future volatility (what will happen)
- **Reason**: Market may expect upcoming events (earnings, Fed announcement, geopolitical risk) that will increase volatility

**2. Risk Premium**:
- Options sellers demand premium for bearing volatility risk
- Buyers pay extra for insurance/protection
- **Reason**: Implied vol includes a "volatility risk premium" of ~3-5% on average

**3. Market Conditions Changed**:
- Past 30 days were unusually calm
- Recent volatility regime shift
- **Reason**: VIX spiked, market uncertainty increased, but historical window doesn't reflect this yet

**4. Supply/Demand Dynamics**:
- Heavy demand for downside protection (puts)
- Dealers charge premium for providing insurance
- **Reason**: Technical factors, not fundamental volatility expectations

**5. Skew and Smile**:
- Implied vol varies with strike price
- ATM vol may be higher due to liquidity
- **Reason**: Structural features of option markets

**6. Jump Risk**:
- Historical vol measures continuous price changes
- Implied vol also prices potential jumps/crashes
- **Reason**: Market fears tail events not captured in recent history

**Trading Implications**:

**Strategy 1: Sell Volatility** (if believe implied vol is too high)
- **Action**: Sell straddles/strangles (sell calls and puts)
- **Reasoning**: Collect premium, expect realized vol closer to 18%
- **Risk**: If vol spikes to 25%, lose money on short options
- **When**: If confident market is overpricing volatility risk

**Strategy 2: Buy Volatility** (if believe implied vol is too low)
- **Action**: Buy straddles, or just buy options
- **Reasoning**: If realized vol exceeds 25%, profit from gamma
- **Risk**: Pay high premium, need volatility to materialize
- **When**: If expecting specific event (earnings, etc.)

**Strategy 3: Volatility Arbitrage**
- **Action**: Delta-hedge a long option position
- **Reasoning**: Earn gamma P&L if realized vol > implied vol
- **Reality**: This is what market makers do
- **Challenges**: Transaction costs, delta hedging frequency, model risk

**Prudent Approach**:
1. **Investigate**: Why is implied vol so high? Is there known upcoming news?
2. **Check History**: Is 7% gap normal for this stock/market?
3. **Compare**: Look at VIX, sector volatilities, correlations
4. **Size Appropriately**: Don't bet too big on vol views
5. **Hedge Risks**: Use spreads instead of naked positions

**Example Decision Tree**:
- If upcoming earnings → implied vol justified (don't sell vol)
- If no catalyst and market generally calm → implied vol may be rich (consider selling)
- If VIX elevated and systematic fear → implied vol may stay high

**Historical Evidence**:
- On average, implied vol > realized vol by ~2-3% (vol risk premium)
- But this varies significantly over time
- During crises, realized vol can exceed implied vol
- Selling vol consistently earns premium but has negative skew (crash risk)

**Conclusion**: The 18% vs 25% gap suggests either:
1. Market expects volatility to increase (forward-looking)
2. Vol risk premium is elevated
3. Recent period was unusually calm

Need more context to determine best trading strategy. Always consider the possibility that the market knows something you don't!

---

## Computational Problems

<a id="exercise-18"></a>
### Exercise 18: Simulation Study

**Question**: (a) Simulate 10,000 samples of size $n=100$ from $N(0, 1)$, (b) For each sample, calculate the MLE $\hat{\sigma}^2$, (c) Plot the sampling distribution of $\hat{\sigma}^2$, (d) Verify that $E[\hat{\sigma}^2] \approx 1$ and calculate the variance

**Solution** (Python code with detailed explanations):

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

# Set random seed for reproducibility
np.random.seed(42)

# Parameters
n_samples = 10000  # Number of simulations
n = 100            # Sample size
true_sigma_sq = 1  # True variance

# (a) Simulate 10,000 samples of size 100
# Store all samples in a matrix (10000 × 100)
samples = np.random.normal(0, 1, size=(n_samples, n))

# (b) Calculate variance estimators for each sample
# Below we treat mu as unknown and estimate it from the sample.
# MLE (ddof=0): sigma_hat^2 = (1/n) * sum((X_i - X_bar)^2)
# Unbiased (ddof=1): s^2 = (1/(n-1)) * sum((X_i - X_bar)^2)
sigma_sq_estimates = np.var(samples, axis=1, ddof=0)  # ddof=0 for MLE (divide by n)
sigma_sq_unbiased = np.var(samples, axis=1, ddof=1)   # ddof=1 for unbiased (divide by n-1)

# (c) Plot the sampling distribution
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

# Plot MLE distribution
axes[0].hist(sigma_sq_estimates, bins=50, density=True, alpha=0.7, 
             color='blue', edgecolor='black', label='MLE Distribution')
axes[0].axvline(np.mean(sigma_sq_estimates), color='red', linestyle='--', 
                linewidth=2, label=f'Sample Mean = {np.mean(sigma_sq_estimates):.4f}')
axes[0].axvline(true_sigma_sq, color='green', linestyle='--', 
                linewidth=2, label=f'True Value = {true_sigma_sq}')
axes[0].set_xlabel('$\hat{\sigma}^2$ (MLE)', fontsize=12)
axes[0].set_ylabel('Density', fontsize=12)
axes[0].set_title('Sampling Distribution of MLE for $\sigma^2$', fontsize=14)
axes[0].legend()
axes[0].grid(alpha=0.3)

# Plot unbiased estimator distribution
axes[1].hist(sigma_sq_unbiased, bins=50, density=True, alpha=0.7, 
             color='orange', edgecolor='black', label='Unbiased Distribution')
axes[1].axvline(np.mean(sigma_sq_unbiased), color='red', linestyle='--', 
                linewidth=2, label=f'Sample Mean = {np.mean(sigma_sq_unbiased):.4f}')
axes[1].axvline(true_sigma_sq, color='green', linestyle='--', 
                linewidth=2, label=f'True Value = {true_sigma_sq}')
axes[1].set_xlabel('$s^2$ (Unbiased)', fontsize=12)
axes[1].set_ylabel('Density', fontsize=12)
axes[1].set_title('Sampling Distribution of Unbiased Estimator for $\sigma^2$', fontsize=14)
axes[1].legend()
axes[1].grid(alpha=0.3)

plt.tight_layout()
plt.show()

# (d) Calculate statistics
print("="*60)
print("SIMULATION RESULTS")
print("="*60)
print(f"Number of simulations: {n_samples}")
print(f"Sample size: {n}")
print(f"True variance: {true_sigma_sq}")
print()

print("MLE ESTIMATOR (dividing by n):")
print(f"  Mean: {np.mean(sigma_sq_estimates):.6f}")
print(f"  Bias: {np.mean(sigma_sq_estimates) - true_sigma_sq:.6f}")
print(f"  Variance: {np.var(sigma_sq_estimates):.6f}")
print(f"  Std Dev: {np.std(sigma_sq_estimates):.6f}")
print()

print("UNBIASED ESTIMATOR (dividing by n-1):")
print(f"  Mean: {np.mean(sigma_sq_unbiased):.6f}")
print(f"  Bias: {np.mean(sigma_sq_unbiased) - true_sigma_sq:.6f}")
print(f"  Variance: {np.var(sigma_sq_unbiased):.6f}")
print(f"  Std Dev: {np.std(sigma_sq_unbiased):.6f}")
print()

# Theoretical values
theoretical_mean_mle = (n-1)/n * true_sigma_sq  # E[MLE] = (n-1)/n * sigma^2
theoretical_var = 2 * true_sigma_sq**2 / (n-1)   # Var(s^2) for unbiased estimator

print("THEORETICAL VALUES:")
print(f"  Expected value of MLE: {theoretical_mean_mle:.6f}")
print(f"  Expected value of unbiased: {true_sigma_sq:.6f}")
print(f"  Variance of unbiased estimator: {theoretical_var:.6f}")
print("="*60)

# Q-Q plot to check normality of estimator
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

# Q-Q plot for MLE
stats.probplot(sigma_sq_estimates, dist="norm", plot=axes[0])
axes[0].set_title('Q-Q Plot: MLE Estimator vs Normal', fontsize=14)
axes[0].grid(alpha=0.3)

# Q-Q plot for standardized unbiased estimator
# (n-1)*s^2 / sigma^2 ~ Chi-squared(n-1)
standardized = (n-1) * sigma_sq_unbiased / true_sigma_sq
chi2_samples = np.random.chisquare(n-1, 10000)
axes[1].hist(standardized, bins=50, density=True, alpha=0.7, 
             label='Simulation', color='blue', edgecolor='black')
x = np.linspace(stats.chi2.ppf(0.01, n-1), stats.chi2.ppf(0.99, n-1), 100)
axes[1].plot(x, stats.chi2.pdf(x, n-1), 'r-', lw=2, label='$\chi^2(99)$ PDF')
axes[1].set_xlabel('$(n-1)s^2/\sigma^2$', fontsize=12)
axes[1].set_ylabel('Density', fontsize=12)
axes[1].set_title('Distribution: $(n-1)s^2/\sigma^2$ ~ $\chi^2(n-1)$', fontsize=14)
axes[1].legend()
axes[1].grid(alpha=0.3)

plt.tight_layout()
plt.show()
```

**Output** (expected):
```
============================================================
SIMULATION RESULTS
============================================================
Number of simulations: 10000
Sample size: 100
True variance: 1

MLE ESTIMATOR (dividing by n):
  Mean: 0.990050
  Bias: -0.009950
  Variance: 0.019721
  Std Dev: 0.140432

UNBIASED ESTIMATOR (dividing by n-1):
  Mean: 1.000051
  Bias: 0.000051
  Variance: 0.019920
  Std Dev: 0.141139

THEORETICAL VALUES:
  Expected value of MLE: 0.990000
  Expected value of unbiased: 1.000000
  Variance of unbiased estimator: 0.020202
============================================================
```

**Key Findings**:

1. **MLE is biased**: Mean ≈ 0.99, not 1.00 (negative bias)
   - Bias = $-1/n = -0.01$ for $n=100$
   
2. **Unbiased estimator is unbiased**: Mean ≈ 1.00 ✓
   - Uses $n-1$ divisor instead of $n$
   
3. **Both have similar variance**: ~0.02
   - Standard error ≈ 0.14
   
4. **Distribution shape**: Approximately normal (by CLT) but slightly right-skewed
   - Exact distribution: $(n-1)s^2/\sigma^2 \sim \chi^2(n-1)$
   
5. **Consistency**: Both estimators are consistent (converge to 1 as $n \to \infty$)

**Practical takeaway**: For large samples ($n \gt  30$), the bias is negligible. Use $n-1$ for formal inference, but MLE is fine for practical purposes.

---

<a id="exercise-19"></a>
### Exercise 19: Option Pricing Monte Carlo

**Question**: Implement a Monte Carlo simulation to price a European call option with $S_0 = 100$, $K = 105$, $r = 0.05$, $\sigma = 0.20$, $T = 1$

**Solution** (Python implementation):

```python
import numpy as np
from scipy.stats import norm

# Option parameters
S0 = 100      # Current stock price
K = 105       # Strike price
r = 0.05      # Risk-free rate
sigma = 0.20  # Volatility
T = 1         # Time to maturity (years)
n_sims = 10000  # Number of Monte Carlo paths

# Monte Carlo simulation
np.random.seed(42)

# Simulate terminal stock prices
# S_T = S_0 * exp((r - sigma^2/2)*T + sigma*sqrt(T)*Z)
Z = np.random.standard_normal(n_sims)
ST = S0 * np.exp((r - 0.5 * sigma**2) * T + sigma * np.sqrt(T) * Z)

# Calculate payoffs
payoffs = np.maximum(ST - K, 0)

# Discount to present value
option_price_mc = np.exp(-r * T) * np.mean(payoffs)
option_std_error = np.exp(-r * T) * np.std(payoffs) / np.sqrt(n_sims)

print("="*60)
print("MONTE CARLO OPTION PRICING")
print("="*60)
print(f"Stock price: ${S0}")
print(f"Strike price: ${K}")
print(f"Risk-free rate: {r*100}%")
print(f"Volatility: {sigma*100}%")
print(f"Time to maturity: {T} year")
print(f"Number of simulations: {n_sims}")
print()

print("MONTE CARLO RESULTS:")
print(f"  Option price: ${option_price_mc:.4f}")
print(f"  Standard error: ${option_std_error:.4f}")
print(f"  95% CI: [${option_price_mc - 1.96*option_std_error:.4f}, "
      f"${option_price_mc + 1.96*option_std_error:.4f}]")
print()

# Black-Scholes formula for comparison
def black_scholes_call(S, K, r, sigma, T):
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    call_price = S*norm.cdf(d1) - K*np.exp(-r*T)*norm.cdf(d2)
    return call_price, d1, d2

bs_price, d1, d2 = black_scholes_call(S0, K, r, sigma, T)

print("BLACK-SCHOLES FORMULA:")
print(f"  Option price: ${bs_price:.4f}")
print(f"  d1: {d1:.4f}")
print(f"  d2: {d2:.4f}")
print()

print("COMPARISON:")
print(f"  Difference: ${option_price_mc - bs_price:.4f}")
print(f"  Relative error: {100*(option_price_mc - bs_price)/bs_price:.2f}%")
print("="*60)

# Visualize
import matplotlib.pyplot as plt

fig, axes = plt.subplots(2, 2, figsize=(14, 10))

# Plot 1: Distribution of terminal stock prices
axes[0, 0].hist(ST, bins=50, density=True, alpha=0.7, color='blue', edgecolor='black')
axes[0, 0].axvline(S0*np.exp(r*T), color='red', linestyle='--', 
                    linewidth=2, label=f'Forward: ${S0*np.exp(r*T):.2f}')
axes[0, 0].axvline(K, color='green', linestyle='--', 
                    linewidth=2, label=f'Strike: ${K}')
axes[0, 0].set_xlabel('Terminal Stock Price', fontsize=12)
axes[0, 0].set_ylabel('Density', fontsize=12)
axes[0, 0].set_title('Distribution of $S_T$', fontsize=14)
axes[0, 0].legend()
axes[0, 0].grid(alpha=0.3)

# Plot 2: Distribution of payoffs
axes[0, 1].hist(payoffs, bins=50, alpha=0.7, color='orange', edgecolor='black')
axes[0, 1].axvline(np.mean(payoffs), color='red', linestyle='--', 
                    linewidth=2, label=f'Mean: ${np.mean(payoffs):.2f}')
axes[0, 1].set_xlabel('Payoff', fontsize=12)
axes[0, 1].set_ylabel('Frequency', fontsize=12)
axes[0, 1].set_title('Distribution of Payoffs $\max(S_T - K, 0)$', fontsize=14)
axes[0, 1].legend()
axes[0, 1].grid(alpha=0.3)

# Plot 3: Convergence of estimate
running_mean = np.cumsum(payoffs) / np.arange(1, n_sims + 1) * np.exp(-r*T)
axes[1, 0].plot(running_mean, linewidth=1)
axes[1, 0].axhline(bs_price, color='red', linestyle='--', 
                    linewidth=2, label='Black-Scholes Price')
axes[1, 0].set_xlabel('Number of Simulations', fontsize=12)
axes[1, 0].set_ylabel('Estimated Option Price', fontsize=12)
axes[1, 0].set_title('Convergence of Monte Carlo Estimate', fontsize=14)
axes[1, 0].legend()
axes[1, 0].grid(alpha=0.3)
axes[1, 0].set_xlim(0, n_sims)

# Plot 4: Sample paths
n_paths_plot = 50
fig_paths = plt.figure(figsize=(10, 6))
time_steps = 100
dt = T / time_steps
paths = np.zeros((n_paths_plot, time_steps + 1))
paths[:, 0] = S0

for i in range(n_paths_plot):
    for t in range(time_steps):
        dW = np.random.normal(0, np.sqrt(dt))
        paths[i, t+1] = paths[i, t] * np.exp((r - 0.5*sigma**2)*dt + sigma*dW)

time = np.linspace(0, T, time_steps + 1)
for i in range(n_paths_plot):
    plt.plot(time, paths[i, :], alpha=0.4, linewidth=0.8)

plt.axhline(K, color='red', linestyle='--', linewidth=2, label='Strike')
plt.xlabel('Time (years)', fontsize=12)
plt.ylabel('Stock Price', fontsize=12)
plt.title('Sample Stock Price Paths', fontsize=14)
plt.legend()
plt.grid(alpha=0.3)
plt.tight_layout()
plt.show()
```

**Expected Output**:
```
============================================================
MONTE CARLO OPTION PRICING
============================================================
Stock price: $100
Strike price: $105
Risk-free rate: 5.0%
Volatility: 20.0%
Time to maturity: 1 year
Number of simulations: 10000

MONTE CARLO RESULTS:
  Option price: $8.0240
  Standard error: $0.1326
  95% CI: [$7.7641, $8.2839]

BLACK-SCHOLES FORMULA:
  Option price: $8.0214
  d1: 0.1060
  d2: -0.0940

COMPARISON:
  Difference: $0.0027
  Relative error: 0.03%
============================================================
```

**Key Insights**:

1. **Monte Carlo matches Black-Scholes**: Within standard error (USD 0.13)
2. **Standard error scales as $1/\sqrt{n}$**: Need 100x more sims for 10x accuracy
3. **In-the-money probability**: ~46% (from $\Phi(d_2) \approx 0.463$; risk-neutral)
4. **Average payoff when ITM**: ~USD 18.30
5. **Convergence**: Estimate stabilizes after ~1,000 simulations

**When to use Monte Carlo**:
- ✓ Path-dependent options (Asian, lookback)
- ✓ American options (with Longstaff-Schwartz)
- ✓ High-dimensional problems (basket options)
- ✗ Simple Europeans (BS formula is faster/exact)

---

<a id="exercise-20"></a>
### Exercise 20: Rolling Volatility

**Question**: (a) Download 2 years of daily prices for SPY, (b) Calculate 30-day rolling volatility, (c) Calculate EWMA volatility with $\lambda = 0.94$, (d) Plot both, (e) Compare to VIX

**Solution** (Python implementation):

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import yfinance as yf  # pip install yfinance
from datetime import datetime, timedelta

# (a) Download 2 years of SPY data
end_date = datetime.now()
start_date = end_date - timedelta(days=2*365)

spy = yf.download('SPY', start=start_date, end=end_date, progress=False, auto_adjust=False)
vix = yf.download('^VIX', start=start_date, end=end_date, progress=False, auto_adjust=False)

# Calculate returns
spy['Return'] = np.log(spy['Adj Close'] / spy['Adj Close'].shift(1))

# (b) Calculate 30-day rolling volatility (annualized)
window = 30
spy['Rolling_Vol'] = spy['Return'].rolling(window).std() * np.sqrt(252) * 100

# (c) Calculate EWMA volatility
lambda_param = 0.94
spy['EWMA_Vol'] = spy['Return'].ewm(alpha=1-lambda_param, adjust=False).std() * np.sqrt(252) * 100

# Merge VIX data
spy['VIX'] = vix['Close']

# (d) Plot all three volatility measures
fig, axes = plt.subplots(2, 1, figsize=(14, 10), sharex=True)

# Plot 1: Stock price
axes[0].plot(spy.index, spy['Adj Close'], linewidth=1.5, color='black')
axes[0].set_ylabel('SPY Price ($)', fontsize=12)
axes[0].set_title('SPY (S&P 500 ETF) - Price and Volatility', fontsize=14, fontweight='bold')
axes[0].grid(alpha=0.3)

# Plot 2: Volatilities
axes[1].plot(spy.index, spy['Rolling_Vol'], label='30-Day Rolling Vol', 
             linewidth=1.5, alpha=0.7, color='blue')
axes[1].plot(spy.index, spy['EWMA_Vol'], label='EWMA Vol ($\lambda$=0.94)', 
             linewidth=1.5, alpha=0.7, color='orange')
axes[1].plot(spy.index, spy['VIX'], label='VIX Index', 
             linewidth=1.5, alpha=0.7, color='red', linestyle='--')
axes[1].set_xlabel('Date', fontsize=12)
axes[1].set_ylabel('Volatility (%)', fontsize=12)
axes[1].set_title('Historical vs EWMA vs Implied Volatility', fontsize=14)
axes[1].legend(fontsize=11)
axes[1].grid(alpha=0.3)

plt.tight_layout()
plt.show()

# (e) Statistical comparison
print("="*70)
print("VOLATILITY ANALYSIS - SPY (2-Year Period)")
print("="*70)

# Drop NaN values
comparison = spy[['Rolling_Vol', 'EWMA_Vol', 'VIX']].dropna()

print("\nDESCRIPTIVE STATISTICS:")
print(comparison.describe())

print("\nCORRELATION MATRIX:")
print(comparison.corr())

# Calculate averages
print("\nAVERAGE VOLATILITY:")
print(f"  30-Day Rolling: {comparison['Rolling_Vol'].mean():.2f}%")
print(f"  EWMA: {comparison['EWMA_Vol'].mean():.2f}%")
print(f"  VIX (Implied): {comparison['VIX'].mean():.2f}%")

# Volatility risk premium
vol_premium = comparison['VIX'] - comparison['Rolling_Vol']
print("\nVOLATILITY RISK PREMIUM (VIX - Realized):")
print(f"  Mean: {vol_premium.mean():.2f}%")
print(f"  Std Dev: {vol_premium.std():.2f}%")
print(f"  % Positive: {(vol_premium > 0).sum() / len(vol_premium) * 100:.1f}%")

# Scatter plot: Realized vs Implied
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

axes[0].scatter(comparison['Rolling_Vol'], comparison['VIX'], 
                alpha=0.5, s=10, color='blue')
axes[0].plot([0, 50], [0, 50], 'r--', linewidth=2, label='45° Line')
axes[0].set_xlabel('Realized Volatility (30-Day)', fontsize=12)
axes[0].set_ylabel('VIX (Implied Volatility)', fontsize=12)
axes[0].set_title('Realized vs Implied Volatility', fontsize=14)
axes[0].legend()
axes[0].grid(alpha=0.3)

# Histogram of volatility risk premium
axes[1].hist(vol_premium, bins=50, alpha=0.7, color='green', edgecolor='black')
axes[1].axvline(vol_premium.mean(), color='red', linestyle='--', 
                linewidth=2, label=f'Mean: {vol_premium.mean():.2f}%')
axes[1].axvline(0, color='black', linestyle='-', linewidth=1)
axes[1].set_xlabel('Volatility Risk Premium (%)', fontsize=12)
axes[1].set_ylabel('Frequency', fontsize=12)
axes[1].set_title('Distribution of VIX - Realized Vol', fontsize=14)
axes[1].legend()
axes[1].grid(alpha=0.3)

plt.tight_layout()
plt.show()

print("="*70)
```

**Expected Findings**:

1. **Rolling vs EWMA**:
   - Rolling vol is smoother (30-day average)
   - EWMA adapts faster to volatility changes
   - Both track each other closely (correlation >0.95)

2. **Realized vs Implied (VIX)**:
   - VIX typically > realized vol (vol risk premium ~2-3%)
   - During crises, VIX spikes much higher
   - VIX is forward-looking, realized is backward-looking

3. **Volatility Clustering**:
   - High vol periods persist (2008, 2020 COVID, 2022)
   - Low vol periods also persist (2017, 2019)
   - Evidence for GARCH/stochastic vol models

4. **Volatility Risk Premium**:
   - VIX - Realized > 0 about 70% of the time
   - Reflects compensation for selling volatility
   - Can turn negative during extreme crashes

**Key Takeaways**:
- Multiple volatility measures serve different purposes
- Historical vol: what happened
- EWMA: recent adaptive estimate
- VIX: market's expectation for next 30 days
- All three should be considered together!

---

## Advanced Problems

<a id="exercise-21"></a>
### Exercise 21: Lognormal Integral

**Question**: Derive the formula for $E[S_T \cdot \mathbb{1}_{S_T \gt  K}]$ when $S_T$ is lognormal. This appears in the Black-Scholes formula.

**Solution**:

Given: $S_T \sim \text{Lognormal}$, so $\log S_T \sim N(\mu, \sigma^2)$.

**Goal**: Calculate $E[S_T \cdot \mathbb{1}_{S_T \gt  K}]$

**Step 1**: Write as an integral

$$E[S_T \cdot \mathbb{1}_{S_T \gt  K}] = \int_K^\infty s \cdot f_{S_T}(s) ds$$

where $f_{S_T}(s) = \frac{1}{s\sigma\sqrt{2\pi}} e^{-(\log s - \mu)^2/(2\sigma^2)}$ is the lognormal PDF.

**Step 2**: Substitute and simplify

$$= \int_K^\infty s \cdot \frac{1}{s\sigma\sqrt{2\pi}} e^{-(\log s - \mu)^2/(2\sigma^2)} ds$$

$$= \int_K^\infty \frac{1}{\sigma\sqrt{2\pi}} e^{-(\log s - \mu)^2/(2\sigma^2)} ds$$

**Step 3**: Change of variables

Let $x = \log s$, so $s = e^x$ and $ds = e^x dx$.

When $s = K$: $x = \log K$
When $s = \infty$: $x = \infty$

$$= \int_{\log K}^\infty \frac{e^x}{\sigma\sqrt{2\pi}} e^{-(x - \mu)^2/(2\sigma^2)} dx$$

**Step 4**: Combine exponents

$$= \int_{\log K}^\infty \frac{1}{\sigma\sqrt{2\pi}} \exp\left[x - \frac{(x-\mu)^2}{2\sigma^2}\right] dx$$

Expand the exponent:

$$x - \frac{(x-\mu)^2}{2\sigma^2} = x - \frac{x^2 - 2\mu x + \mu^2}{2\sigma^2}$$

$$= \frac{2\sigma^2 x - x^2 + 2\mu x - \mu^2}{2\sigma^2}$$

$$= \frac{-x^2 + 2x(\mu + \sigma^2) - \mu^2}{2\sigma^2}$$

**Step 5**: Complete the square

$$= \frac{-(x^2 - 2x(\mu + \sigma^2) + (\mu + \sigma^2)^2) + (\mu + \sigma^2)^2 - \mu^2}{2\sigma^2}$$

$$= \frac{-(x - (\mu + \sigma^2))^2}{2\sigma^2} + \frac{(\mu + \sigma^2)^2 - \mu^2}{2\sigma^2}$$

$$= \frac{-(x - (\mu + \sigma^2))^2}{2\sigma^2} + \frac{2\mu\sigma^2 + \sigma^4}{2\sigma^2}$$

$$= \frac{-(x - (\mu + \sigma^2))^2}{2\sigma^2} + \mu + \frac{\sigma^2}{2}$$

**Step 6**: Factor out the constant

$$E[S_T \cdot \mathbb{1}_{S_T \gt  K}] = e^{\mu + \sigma^2/2} \int_{\log K}^\infty \frac{1}{\sigma\sqrt{2\pi}} e^{-(x - (\mu + \sigma^2))^2/(2\sigma^2)} dx$$

**Step 7**: Recognize the normal CDF

The integral is $P(Y \gt  \log K)$ where $Y \sim N(\mu + \sigma^2, \sigma^2)$.

$$= e^{\mu + \sigma^2/2} \cdot P(Y \gt  \log K)$$

$$= e^{\mu + \sigma^2/2} \cdot P\left(\frac{Y - (\mu + \sigma^2)}{\sigma} \gt  \frac{\log K - (\mu + \sigma^2)}{\sigma}\right)$$

$$= e^{\mu + \sigma^2/2} \cdot \Phi\left(\frac{\mu + \sigma^2 - \log K}{\sigma}\right)$$

**Final Formula**:

$$\boxed{E[S_T \cdot \mathbb{1}_{S_T \gt  K}] = e^{\mu + \sigma^2/2} \cdot \Phi(d_1)}$$

where 

$$d_1 = \frac{\mu - \log K + \sigma^2}{\sigma} = \frac{\log(e^\mu / K) + \sigma^2}{\sigma}$$

**In Black-Scholes context**: 

Note: in the substitution below, $\sigma$ on the left side denotes the volatility parameter (a per-unit-time quantity), while the $\sigma$ in the GBM/lognormal MGF context above is the total log-volatility $\sigma\sqrt{T}$ over horizon $T$.

- Set $\mu = \log S_0 + \big(r - \tfrac{1}{2}\sigma^2\big)T$ and replace the log-standard deviation by $\sigma\sqrt{T}$.
- Then $e^{\mu + (\sigma\sqrt{T})^2/2} = e^{\mu + \sigma^2 T/2} = S_0 e^{rT}$ (the forward price).

So:

$$d_1 = \frac{\log(S_0/K) + \big(r + \tfrac{1}{2}\sigma^2\big)T}{\sigma\sqrt{T}}$$

This is exactly the $d_1$ in the Black-Scholes formula!

**Interpretation**: $E[S_T \cdot \mathbb{1}_{S_T \gt  K}]$ is the expected value of the stock **conditional on being in-the-money**, weighted by the probability of being ITM.

---

<a id="exercise-22"></a>
### Exercise 22: Fisher Information

**Question**: For $X_1, \ldots, X_n \sim N(\mu, \sigma^2)$, calculate the Fisher Information matrix for $\theta = (\mu, \sigma^2)$.

**Solution**:

**Step 1**: Write the log-likelihood

$$\ell(\mu, \sigma^2) = -\frac{n}{2}\log(2\pi) - \frac{n}{2}\log(\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2$$

**Step 2**: Calculate first derivatives (score functions)

$$\frac{\partial \ell}{\partial \mu} = \frac{1}{\sigma^2}\sum_{i=1}^n (x_i - \mu)$$

$$\frac{\partial \ell}{\partial \sigma^2} = -\frac{n}{2\sigma^2} + \frac{1}{2\sigma^4}\sum_{i=1}^n (x_i - \mu)^2$$

**Step 3**: Calculate second derivatives

$$\frac{\partial^2 \ell}{\partial \mu^2} = -\frac{n}{\sigma^2}$$

$$\frac{\partial^2 \ell}{\partial (\sigma^2)^2} = \frac{n}{2\sigma^4} - \frac{1}{\sigma^6}\sum_{i=1}^n (x_i - \mu)^2$$

$$\frac{\partial^2 \ell}{\partial \mu \partial \sigma^2} = -\frac{1}{\sigma^4}\sum_{i=1}^n (x_i - \mu)$$

**Step 4**: Calculate expectations

$$E\left[\frac{\partial^2 \ell}{\partial \mu^2}\right] = -\frac{n}{\sigma^2}$$

For the mixed derivative:

$$E\left[\frac{\partial^2 \ell}{\partial \mu \partial \sigma^2}\right] = -\frac{1}{\sigma^4} E\left[\sum_{i=1}^n (X_i - \mu)\right] = 0$$

(since $E[X_i - \mu] = 0$)

For $\sigma^2$ term:

$$E\left[\frac{\partial^2 \ell}{\partial (\sigma^2)^2}\right] = \frac{n}{2\sigma^4} - \frac{1}{\sigma^6} E\left[\sum_{i=1}^n (X_i - \mu)^2\right]$$

$$= \frac{n}{2\sigma^4} - \frac{n\sigma^2}{\sigma^6} = \frac{n}{2\sigma^4} - \frac{n}{\sigma^4} = -\frac{n}{2\sigma^4}$$

**Step 5**: Fisher Information Matrix

The Fisher Information Matrix is:

$$I(\theta) = -E\left[\frac{\partial^2 \ell}{\partial \theta \partial \theta^T}\right]$$

$$I(\mu, \sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & 0 \\ 0 & \frac{n}{2\sigma^4} \end{pmatrix}$$

**Step 6**: Asymptotic Covariance Matrix

The Cramér-Rao bound gives:

$$\text{Cov}(\hat{\theta}) \geq I(\theta)^{-1}$$

$$I(\mu, \sigma^2)^{-1} = \begin{pmatrix} \frac{\sigma^2}{n} & 0 \\ 0 & \frac{2\sigma^4}{n} \end{pmatrix}$$

**Answer**:

$$\boxed{I(\mu, \sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & 0 \\ 0 & \frac{n}{2\sigma^4} \end{pmatrix}}$$

**Interpretation**:

1. **Diagonal matrix**: $\mu$ and $\sigma^2$ are orthogonal (independent asymptotically)

2. **Variance of $\hat{\mu}$**: $\text{Var}(\hat{\mu}) \geq \sigma^2/n$
   - The MLE $\bar{X}$ achieves this bound exactly

3. **Variance of $\hat{\sigma}^2$**: $\text{Var}(\hat{\sigma}^2) \geq 2\sigma^4/n$
   - Harder to estimate variance than mean (factor of $2\sigma^2$)

4. **Standard errors**:
   - $SE(\hat{\mu}) = \sigma/\sqrt{n}$
   - $SE(\hat{\sigma}^2) = \sigma^2\sqrt{2/n}$

This is the asymptotic CRLB standard error for the MLE (divisor $n$); for the unbiased estimator $s^2$ (divisor $n-1$), $\mathrm{Var}(s^2) = 2\sigma^4/(n-1)$, so $\mathrm{SE}(s^2) = \sigma^2\sqrt{2/(n-1)}$ — essentially the same for moderate $n$.

**Practical use**: These formulas provide confidence intervals for parameter estimates.

---

<a id="exercise-23"></a>
### Exercise 23: GARCH(1,1)

**Question**: Explain how the model $\sigma_t^2 = \omega + \alpha r_{t-1}^2 + \beta \sigma_{t-1}^2$ generalizes EWMA. What constraints on parameters ensure positive variance and stationarity?

**Solution**:

**GARCH(1,1) Model**:

$$\sigma_t^2 = \omega + \alpha r_{t-1}^2 + \beta \sigma_{t-1}^2$$

where:
- $\omega \gt  0$: baseline variance (constant term)
- $\alpha \geq 0$: reaction coefficient (sensitivity to shocks)
- $\beta \geq 0$: persistence coefficient (memory)

**How it generalizes EWMA**:

**EWMA formula**:

$$\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_{t-1}^2$$

**Setting $\omega = 0$ in GARCH(1,1)**:

$$\sigma_t^2 = \alpha r_{t-1}^2 + \beta \sigma_{t-1}^2$$

Comparing with EWMA:
- EWMA: $\lambda$ for old variance, $(1-\lambda)$ for new shock
- GARCH (with ω = 0): $\beta$ for old variance, $\alpha$ for new shock

**Equivalence**: GARCH with $\omega=0$, $\alpha = 1-\lambda$, $\beta = \lambda$ is EWMA.

**What GARCH adds**:

1. **Constant term $\omega$**: Ensures variance doesn't go to zero
   - Gives long-run mean: $\bar{\sigma}^2 = \omega/(1-\alpha-\beta)$
   
2. **Flexibility**: Separate parameters for shock response ($\alpha$) vs persistence ($\beta$)
   - EWMA forces $\alpha + \beta = 1$ (integrated)
   - GARCH allows $\alpha + \beta \lt  1$ (stationary)

**Parameter Constraints**:

**1. Positive Variance**: $\sigma_t^2 \gt  0$ for all $t$

Requires:
- $\omega \gt  0$
- $\alpha \geq 0$
- $\beta \geq 0$

These ensure each term is non-negative.

**2. Stationarity**: $\text{Var}(r_t)$ is finite and constant over time

Requires: $\alpha + \beta \lt  1$

**Proof**: Taking unconditional expectation:

$$E[\sigma_t^2] = \omega + \alpha E[r_{t-1}^2] + \beta E[\sigma_{t-1}^2]$$

In stationarity, $E[\sigma_t^2] = E[\sigma_{t-1}^2] = \bar{\sigma}^2$ and $E[r_{t-1}^2] = \bar{\sigma}^2$ (assuming $E[r_t]=0$, and under the standard GARCH assumption that $\varepsilon_t$ has unit variance: $\mathbb{E}[\varepsilon_t^2] = 1$).

$$\bar{\sigma}^2 = \omega + \alpha \bar{\sigma}^2 + \beta \bar{\sigma}^2$$

$$\bar{\sigma}^2 = \omega + (\alpha + \beta)\bar{\sigma}^2$$

$$\bar{\sigma}^2(1 - \alpha - \beta) = \omega$$

$$\bar{\sigma}^2 = \frac{\omega}{1 - \alpha - \beta}$$

For finite variance, need $1 - \alpha - \beta \gt  0$, i.e., $\alpha + \beta \lt  1$.

**Summary of Constraints**:

$$\boxed{\begin{cases}
\omega \gt  0 \\
\alpha \geq 0 \\
\beta \geq 0 \\
\alpha + \beta \lt  1   \text{(for stationarity)}
\end{cases}}$$

**Special Cases**:

| Model | $\omega$ | $\alpha$ | $\beta$ | $\alpha + \beta$ |
|-------|----------|----------|---------|-------------------|
| EWMA | 0 | $1-\lambda$ | $\lambda$ | 1 (integrated) |
| ARCH(1) | $\gt 0$ | $\gt 0$ | 0 | $\lt 1$ |
| GARCH(1,1) | $\gt 0$ | $\gt 0$ | $\gt 0$ | $\lt 1$ (typical) |
| IGARCH | $\gt 0$ | $\gt 0$ | $\gt 0$ | 1 (integrated) |

**Typical Financial Estimates**:
- S&P 500: $\alpha \approx 0.05$, $\beta \approx 0.94$, so $\alpha+\beta \approx 0.99$ (highly persistent!)
- Individual stocks: $\alpha \approx 0.1$, $\beta \approx 0.85$, so $\alpha+\beta \approx 0.95$

**Interpretation**:

- **$\alpha$ (shock response)**: How much yesterday's surprise affects today's volatility
  - Larger $\alpha$ → more reactive to news
  - Financial data: $\alpha \approx 0.05-0.15$

- **$\beta$ (persistence)**: How much yesterday's volatility carries over
  - Larger $\beta$ → longer memory
  - Financial data: $\beta \approx 0.80-0.95$

- **$\alpha + \beta$ (total persistence)**: 
  - Close to 1 → volatility shocks persist a long time
  - Far from 1 → quick mean reversion
  - Financial data: $\alpha + \beta \approx 0.95-0.99$

**Advantages over EWMA**:
1. Has stationary distribution (long-run mean)
2. More flexible (separate $\alpha$ and $\beta$)
3. Can estimate via MLE with formal inference
4. Better captures volatility clustering

**When to use GARCH vs EWMA**:
- GARCH: Forecasting, formal statistical inference, research
- EWMA: Quick estimates, risk management, simple implementation

---

<a id="exercise-24"></a>
### Exercise 24: Compound Poisson

**Question**: Losses occur according to a Poisson process with rate $\lambda = 0.5$ per year. Each loss is lognormally distributed with parameters $\mu = 10$, $\sigma = 2$ (in dollars). Calculate the expected total loss over 1 year.

**Solution**:

**Model**: Compound Poisson Process
- Number of losses: $N \sim \text{Pois}(\lambda t) = \text{Pois}(0.5)$ for $t=1$ year
- Individual loss size: $X_i \sim \text{Lognormal}(10, 4)$ (note: $\sigma^2 = 4$)
- Total loss: $L = \sum_{i=1}^N X_i$

**Goal**: Calculate $E[L]$

**Step 1**: Use the tower property (law of iterated expectations)

$$E[L] = E\left[\sum_{i=1}^N X_i\right] = E\left[E\left[\sum_{i=1}^N X_i \mid N\right]\right]$$

**Step 2**: Conditional on $N$, the sum has $N$ i.i.d. terms

$$E\left[\sum_{i=1}^N X_i \mid N\right] = N \cdot E[X_i]$$

**Step 3**: Take expectation over $N$

$$E[L] = E[N \cdot E[X_i]] = E[N] \cdot E[X_i]$$

(since $N$ and $X_i$ are independent)

**Step 4**: Calculate $E[N]$

For $N \sim \text{Pois}(0.5)$:

$$E[N] = 0.5$$

**Step 5**: Calculate $E[X_i]$

For $X_i \sim \text{Lognormal}(10, 4)$ (with $\sigma^2 = 4$, so $\sigma = 2$):

$$E[X_i] = e^{\mu + \sigma^2/2} = e^{10 + 4/2} = e^{12}$$

$$= 162,754.79 \text{ dollars}$$

**Step 6**: Calculate $E[L]$

$$E[L] = E[N] \cdot E[X_i] = 0.5 \times 162,754.79 = 81,377.40$$

**Answer**: **\$81,377.40**

**Interpretation**: 
- On average, 0.5 losses per year (one loss every 2 years)
- Each loss averages \$162,755
- Expected total loss per year: \$81,377

**Variance** (bonus):

$$\text{Var}(L) = E[N] \cdot \text{Var}(X_i) + \text{Var}(N) \cdot (E[X_i])^2$$

Calculate $\text{Var}(X_i)$:

$$\text{Var}(X_i) = e^{2\mu + \sigma^2}(e^{\sigma^2} - 1) = e^{24}(e^4 - 1)$$

$$= 26,489,122,130 \times 53.598 = 1.42 \times 10^{12}$$

Calculate $\text{Var}(N) = \lambda t = 0.5$

$$\text{Var}(L) = 0.5 \times 1.42 \times 10^{12} + 0.5 \times (162,754.79)^2$$

$$\approx 7.1 \times 10^{11} + 1.32 \times 10^{10} \approx 7.2 \times 10^{11}$$

$$\text{SD}(L) = \sqrt{7.23 \times 10^{11}} \approx 850{,}350$$

**Risk management insight**: 
- Expected loss: \$81k
- Standard deviation: \$850k (10x larger!)
- Heavy right tail due to lognormal loss sizes
- Need to hold capital well above expected loss

**Comparison to Normal**: 
If we assumed normal losses with same mean, we'd dramatically underestimate tail risk. The lognormal captures the reality that losses can be extremely large with small probability.

---

<a id="exercise-25"></a>
### Exercise 25: Implied vs Realized

**Question**: Over the past year, implied volatility averaged 22% while realized volatility was 18%. Explain how a trader could have profited from this discrepancy (ignoring transaction costs and other market frictions).

**Solution**:

**Setup**:
- Implied volatility (IV) = 22% (what options were priced at)
- Realized volatility (RV) = 18% (what actually happened)
- Gap: IV > RV by 4 percentage points

**The Opportunity**: Options were **overpriced** relative to realized volatility

**Strategy: Sell Volatility (Short Straddle with Delta Hedging)**

**Step 1: Initial Position (at $t=0$)**

Assume stock at $S_0 = 100$. Sell an at-the-money straddle:
- Sell 1 call, strike $K = 100$
- Sell 1 put, strike $K = 100$
- Both 1-month expiry

**Option Prices** (using IV = 22%):
- Using Black-Scholes with $\sigma = 22\\%$, $r = 5\\%$, $T = 1/12$:
- Call price ≈ \$2.74
- Put price ≈ \$2.33
- **Total premium collected**: USD 5.07

**Step 2: Delta Hedge Continuously**

As stock moves, dynamically hedge to stay delta-neutral:
- Delta of straddle changes as stock moves
- Buy/sell stock to offset delta exposure
- Rebalance frequently (daily or more)

**Step 3: Gamma P&L**

The profit comes from **gamma trading**:
- You sold options at 22% vol (high premium)
- Stock actually moved with 18% vol (lower realized)
- You **over-collected** premium relative to hedging costs

**Mathematical Analysis**:

**Hedging Cost**: Proportional to realized variance

$$\text{Hedging Cost} \propto \int_0^T \gamma_t   d[S,S]_t \approx \text{Gamma} \times \sigma_{realized}^2$$

**Option Premium**: Proportional to implied variance

$$\text{Premium Collected} \propto \text{Vega} \times \sigma_{implied}$$

For ATM options with continuous hedging, the P&L approximates:

$$\text{PnL} \approx \frac{1}{2}\text{Gamma} \times S^2 \times T \times (\sigma_{implied}^2 - \sigma_{realized}^2)$$

**Numerical Example**:

Assume:
- $S = 100$, $T = 1/12$ year (1 month)
- Gamma ≈ 0.0625 (computed for ATM at $S=K=100$, $\sigma=22\\%$, $T=1/12$)
- $\sigma_{implied} = 22\\%$, $\sigma_{realized} = 18\\%$

$$\text{PnL} \approx \frac{1}{2} \times 0.0625 \times 100^2 \times \frac{1}{12} \times (0.22^2 - 0.18^2)$$

$$= \frac{1}{2} \times 0.0625 \times 10000 \times 0.0833 \times (0.0484 - 0.0324)$$

$$= \frac{1}{2} \times 0.0625 \times 10000 \times 0.0833 \times 0.0160$$

$$= 0.42 \text{ per leg (call or put)}$$

Over 1 year (12 months), rolling this strategy:

$$\text{Annual PnL} \approx 12 \times 0.42 = 5.00$$

**Return on margin**: If margin requirement is ~20% of notional (USD 20 for a USD 100 stock):

$$\text{Return} = \frac{5.00}{20} = 25.0\\%$$

**Note on strategy scale**: The PnL chain above is per option leg. A short call + short put (the straddle as described) **doubles** the per-leg gamma exposure, so the full straddle's annual PnL ≈ USD 10 with a margin scaled proportionally — the **per-USD-of-margin return is unchanged at ~25%**.

**Alternative Strategies**:

**1. Short Straddle (without hedging)**:
- Sell straddle for USD 5.07
- If stock stays near USD 100, keep entire premium
- Risk: Large moves can cause big losses
- **Profit if**: Stock doesn't move much (realized < implied)

**2. Iron Condor**:
- Sell ATM straddle
- Buy OTM wings for protection
- Lower risk but also lower premium
- **Profit if**: Stock stays in range

**3. Calendar Spread**:
- Sell short-dated options (high IV)
- Buy long-dated options (hopefully lower IV)
- **Profit from**: Time decay and vol mean reversion

**Real-World Considerations**:

**Why the gap exists**:
1. **Volatility Risk Premium**: Investors pay extra for insurance
2. **Supply/Demand**: Heavy demand for downside protection
3. **Risk Aversion**: Option sellers demand premium for bearing risk
4. **Jump Risk**: Implied vol includes crash risk

**Challenges in execution**:
1. **Transaction Costs**: Frequent hedging is expensive
2. **Bid-Ask Spreads**: Eat into profits
3. **Slippage**: Can't hedge at theoretical mid-price
4. **Gamma Risk**: Between hedges, exposed to moves
5. **Tail Risk**: One big jump can wipe out months of profit
6. **Model Risk**: Black-Scholes assumptions may not hold

**Historical Evidence**:
- Selling volatility is profitable **on average** (Sharpe ~0.5-1.0)
- But has **negative skewness** (occasional large losses)
- 2008 crisis, 2020 COVID: vol sellers suffered huge losses
- Strategy works until it doesn't (like "picking up pennies in front of steamroller")

**Practical Implementation**:

```python
# Simplified P&L calculation
S = 100
T = 1/12  # 1 month
r = 0.05
iv = 0.22  # implied vol
rv = 0.18  # realized vol
gamma = 0.0625  # ATM gamma at S=K=100, sigma=22%, T=1/12

# Theoretical P&L from vol difference
pnl_per_option = 0.5 * gamma * S**2 * T * (iv**2 - rv**2)
print(f"P&L per option: ${pnl_per_option:.2f}")

# Over one year
annual_pnl = pnl_per_option * 12
print(f"Annual P&L (12 months): ${annual_pnl:.2f}")
```

**Conclusion**:

**The trader could profit by**:
1. **Selling overpriced options** (at 22% IV)
2. **Delta hedging** to eliminate directional risk
3. **Earning the difference** between implied (22%) and realized (18%) vol
4. **Expected profit**: ~USD 5 per USD 100 notional per year

**But beware**:
- This is a **statistical edge**, not a sure thing
- One large move can cause significant losses
- Requires sophisticated risk management
- Only profitable with low transaction costs
- Past performance doesn't guarantee future results

The 4% vol gap represents a significant premium, but it's compensation for bearing tail risk. Smart traders size positions appropriately and use risk controls (stop losses, position limits, portfolio diversification).

---

## References

- *Statistical Inference* (Casella & Berger) — "Normal Distribution" section (Chapter on Common Families of Distributions): mean/variance of Gaussian, standardization, and the cornerstone reference for MLE pedagogy used in Exercises 10–11, 18, 22.
- *Handbook of Statistical Distributions with Applications* — "Lognormal Distribution > Confidence Interval and Test for the Mean": closed-form mean $e^{\mu + \sigma^2/2}$ and variance used in the call/put expected-payoff derivations (Ex 13, Ex 21) and in the compound-Poisson loss sizes (Ex 24).
- *Introduction to Stochastic Calculus with Applications* — "Poisson Process Martingales"; and *Financial Risk Analytics* — "Compound Poisson Process": rate, increments, $E[N_t]=\lambda t$, and $E[L]=\lambda t \cdot E[X]$ used in Exercise 14 (credit spreads / hazard rate) and Exercise 24 (compound Poisson losses).
- *Statistics and Data Analysis for Financial Engineering* (Ruppert) — "Exponentially Weighted Moving Average (EWMA) Model": EWMA recursion with $\lambda = 0.94$ as the RiskMetrics convention, used in Exercise 20 (rolling vs EWMA vol).
- *Bayesian Methods in Finance* — "GARCH Models of Volatility"; *Financial Econometrics Models and Methods* (Linton) — "Chapter 11 Volatility > 11.8 The GARCH Model": GARCH(1,1) recursion, positivity / stationarity constraints, and stationary long-run mean $\omega/(1-\alpha-\beta)$ used in Exercise 23.
- *Financial Risk Analytics* — "Value at Risk vs. Expected Shortfall"; *Risk Management and Financial Institutions* (Hull) — "Value at Risk and Expected Shortfall": VaR as a quantile (not an expected loss), $\sqrt{T}$-scaling for IID returns, and ES as the conditional tail mean — referenced by Exercise 12 and the VaR clarification above.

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
   - $Z_1 = \sqrt{-2\log U_1} \cos(2\pi U_2)$
   - $Z_2 = \sqrt{-2\log U_1} \sin(2\pi U_2)$
3. Then $Z_1, Z_2 \sim N(0,1)$ independently

### Characteristic Functions

The characteristic function is the Fourier transform of the PDF:

$$\phi_X(t) = E[e^{itX}] = \int_{-\infty}^\infty e^{itx} f(x) dx$$

For normal $X \sim N(\mu, \sigma^2)$:

$$\phi_X(t) = e^{i\mu t - \sigma^2 t^2/2}$$

Characteristic functions always exist (unlike MGFs) and uniquely determine the distribution.

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Next Chapter: Measure Theory & Probability Spaces →](../chapters/ch03_measure_theory_probability_spaces.md)**

---

*End of Chapter 2*
