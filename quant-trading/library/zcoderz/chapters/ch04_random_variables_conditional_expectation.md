# Chapter 4: Random Variables & Conditional Expectation

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 3](ch03_measure_theory_probability_spaces.md) | [Ch 5 →](ch05_filtrations_information_adapted_processes.md) | [💡 Solutions](../solutions/ch04_solutions_a.md)

**⏱️ Reading Time**: 3-4 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐⭐☆ (conditional expectation is subtle and requires geometric intuition)
- Mathematical: ⭐⭐⭐☆☆ (measure-theoretic definitions, L² projections)
- Implementation: ⭐⭐☆☆☆ (projection algorithms, conditional estimators)
- Production: ⭐⭐⭐☆☆ (conditional expectations everywhere in pricing)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Foundation for martingale theory and conditional modeling
- **Quant Trader**: Useful - Understanding conditional risk and expectations
- **Quant Developer**: Important - Implementing conditional expectation estimators
- **Model Risk**: Important - Validating conditional models and projection methods

**Prerequisites**: 
- Ch 3: Measure Theory & Probability Spaces (σ-algebras, Lebesgue integration, Radon-Nikodym)
- Basic linear algebra (inner products, projections)

**After this chapter, you can claim on your CV**:
- "Implemented conditional expectation algorithms using L² projection for risk-neutral pricing"
- "Applied tower property and iterated expectations in derivative valuation frameworks"

---

## Table of Contents
- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Chapter Overview](#chapter-overview)
- [Section 4.1: Expectation and Moments](#section-4-1-expectation-and-moments-8-pages)
- [Section 4.2: L² Spaces and Hilbert Space Structure](#section-4-2-l²-spaces-and-hilbert-space-structure-10-pages)
- [Section 4.3: Conditional Expectation (Definition)](#section-4-3-conditional-expectation---definition-10-pages)
- [Section 4.4: Properties of Conditional Expectation](#section-4-4-properties-of-conditional-expectation-10-pages)
- [Section 4.5: Conditional Variance and Higher Moments](#section-4-5-conditional-variance-and-higher-moments-5-pages)
- [📋 Quick Reference Card](#quick-reference-card-chapter-4-random-variables-co)
- [References](#references)
- [Exercises](#exercises)
- [Summary](#summary)
- [Solutions](#solutions)

---

## Fast Path (10 minutes)

Conditional expectation is one of those topics that feels “obvious” in discrete examples but is subtle in continuous time. For a first pass, aim to internalize these invariants:

- $\mathbb E[X\mid\mathcal G]$ is **a random variable**, not a number (it depends on the information set $\mathcal G$).
- It must be **$\mathcal G$-measurable** (you’re not allowed to use information outside $\mathcal G$).
- It’s characterized by the **averaging property**: it matches $X$ on averages over all events in $\mathcal G$.
- If $X\in L^2$, then $\mathbb E[X\mid\mathcal G]$ is the **$L^2$ projection** of $X$ onto the subspace of $\mathcal G$-measurable random variables.
- Two rules you use constantly in finance:
  - **Tower property**: conditioning “collapses” to the coarser information.
  - **Taking out what is known**: if $Y$ is $\mathcal G$-measurable, then $\mathbb E[XY\mid\mathcal G] = Y \mathbb E[X\mid\mathcal G]$.

---

## Chapter Overview

This chapter is the “bridge” between measure theory (Ch 3) and martingales/filtrations (Ch 5–6).

In continuous-time finance, you repeatedly do one operation:

> **Given what we know now, take an expectation of what we care about later.**

That is exactly conditional expectation. You should walk away with two complementary mental models:

1. **Best predictor**: $\mathbb E[X\mid\mathcal G]$ is the best mean-square prediction of $X$ using only $\mathcal G$.
2. **Projection**: in $L^2$, it’s literally an orthogonal projection onto a subspace (so “Pythagorean” error decompositions become automatic).

---

<a id="section-41-random-variables"></a>
<a id="section-4-1-expectation-and-moments"></a>
<a id="section-4-1-expectation-and-moments-8-pages"></a>
## Section 4.1: Expectation and Moments (8 pages)

### The Problem (Motivation)

In quantitative finance, we constantly ask: "What's the expected value?" Whether we're pricing options, calculating risk measures, or building portfolios, expectation is the fundamental tool for dealing with uncertainty.

**The questions we face**:
- What's the expected return on a stock portfolio?
- What's the fair price of a derivative contract?
- How much capital should we set aside for potential losses?
- What's the expected payoff of a trading strategy?

**The challenge**: We need a rigorous mathematical framework that can handle:
- Discontinuous payoffs (digital options, barrier options)
- Complex probability distributions (lognormal, jump processes)
- Conditional information (what we know today vs. tomorrow)
- Change of measure (moving between real-world and risk-neutral probabilities)

### The Intuition (Before Math)

Think of expectation as the "center of mass" of a probability distribution. Just as the center of mass of a physical object tells you where it would balance, the expectation of a random variable tells you its "typical" value.

**A concrete example**: Suppose you're considering buying a stock. Tomorrow it might go up 10%, stay flat, or drop 5%, with probabilities 0.4, 0.3, and 0.3 respectively. The expected return is

$$
\mathbb E[\text{Return}] = 0.4 \times 10\\% + 0.3 \times 0\\% + 0.3 \times (-5\\%) = 2.5\\%.
$$

This 2.5% is the "balance point" of all possible outcomes, weighted by their probabilities.

**What we're trying to capture**:
- **Expected returns**: The average return we expect from an investment over many repetitions
- **Risk measures**: How much variability exists around this expected value (measured by variance, skewness, kurtosis)
- **Fair pricing**: The price that makes a contract fair to both parties on average
- **Portfolio optimization**: Balancing expected return (the mean) against risk (the variance and higher moments)

**Visual aid**: Imagine a probability distribution as a weighted beam. The expectation is the point where the beam would balance if you placed it on a fulcrum. The variance tells you how spread out the weights are from this balance point.

### The Mathematics (Formal Treatment)

#### Definition via Lebesgue Integral

For a random variable $X$ on a probability space $(\Omega, \mathcal F, \mathbb P)$, we define

$$
\mathbb E[X] = \int_{\Omega} X(\omega)\\, d\mathbb P(\omega).
$$

This is the **Lebesgue integral** of $X$ with respect to the probability measure $\mathbb P$.

**Why Lebesgue integration?** Because it can handle:
- Discontinuous functions (essential for option payoffs)
- Complex probability measures (needed for risk-neutral pricing)
- Limits and convergence (crucial for stochastic processes)

**Alternative expressions**:

- **Discrete case**: $\mathbb E[X] = \sum_i x_i\\, \mathbb P(X = x_i)$
- **Continuous case**: $\mathbb E[X] = \int x\\, f(x)\\, dx$ (when $X$ has density $f$)

#### Properties of Expectation

**Linearity**: $\mathbb E[aX + bY] = a\\,\mathbb E[X] + b\\,\mathbb E[Y]$.

**Why this matters**: Portfolio returns are linear combinations of individual asset returns.

**Monotonicity**: If $X \le Y$, then $\mathbb E[X] \le \mathbb E[Y]$.

**Why this matters**: Better investments should have higher expected returns.

**Law of the Unconscious Statistician**: $\mathbb E[g(X)] = \int g(x)\\, f(x)\\, dx$.

**Why this matters**: We can compute expectations of functions without knowing the distribution of $g(X)$.

#### Variance and Standard Deviation

**Definition**:

$$
\mathrm{Var}(X) = \mathbb E\bigl[(X - \mathbb E[X])^2\bigr] = \mathbb E[X^2] - (\mathbb E[X])^2.
$$

**Standard deviation**: $\sigma = \sqrt{\mathrm{Var}(X)}$.

**Why variance matters in finance**:

- **Risk measurement**: Higher variance means higher risk
- **Portfolio optimization**: We want high expected return with low variance
- **Option pricing**: Volatility (standard deviation) is a key input

**Properties of variance**:

- $\mathrm{Var}(aX + b) = a^2\\, \mathrm{Var}(X)$
- $\mathrm{Var}(X + Y) = \mathrm{Var}(X) + \mathrm{Var}(Y) + 2\\, \mathrm{Cov}(X, Y)$
- $\mathrm{Var}(X) = 0 \iff X$ is constant (almost surely)

#### Higher Moments

**Skewness**: $\displaystyle S(X) = \frac{\mathbb E[(X - \mu)^3]}{\sigma^3}$

- **Positive skew**: Right tail is longer (lottery tickets)
- **Negative skew**: Left tail is longer (insurance losses)

**Kurtosis**: $\displaystyle K(X) = \frac{\mathbb E[(X - \mu)^4]}{\sigma^4}$

- **High kurtosis**: Heavy tails (market crashes)
- **Low kurtosis**: Light tails (stable periods)

**Why moments matter in finance**:
- **Risk management**: Tail risk (kurtosis) can be more important than variance
- **Portfolio selection**: Investors may prefer positive skewness
- **Model validation**: Real returns often have different moments than assumed

#### Moment Generating Functions

**What are Moment Generating Functions?**

A moment generating function (MGF) is like a "DNA fingerprint" for a probability distribution. Just as your DNA contains all the information needed to build your entire body, the MGF contains all the information needed to completely characterize a probability distribution.

**Definition**:

$$
M_X(t) = \mathbb E\bigl[e^{tX}\bigr].
$$

**Why the name "moment generating"?** Because if we can find $M_X(t)$, we can easily compute all the moments of $X$ by taking derivatives:

$$
\mathbb E[X^n] = M_X^{(n)}(0) = \left.\frac{d^n}{dt^n} M_X(t)\right|_{t=0}.
$$

**Step-by-step explanation**:

1. **Start with the definition**: $M_X(t) = \mathbb E\bigl[e^{tX}\bigr]$
2. **Take the first derivative**: $M_X'(t) = \mathbb E\bigl[X\\, e^{tX}\bigr]$
3. **Evaluate at $t = 0$**: $M_X'(0) = \mathbb E[X]$ (the first moment!)
4. **Take the second derivative**: $M_X''(t) = \mathbb E\bigl[X^2\\, e^{tX}\bigr]$
5. **Evaluate at $t = 0$**: $M_X''(0) = \mathbb E[X^2]$ (the second moment!)

**Why MGFs are incredibly powerful**:

**1. Complete characterization (when the MGF exists)**: If two random variables have the same MGF on an open interval containing 0, then they have the same distribution.

**2. Easy moment calculation**: Instead of computing complex integrals, we just take derivatives:

- $\mathbb E[X] = M_X'(0)$
- $\mathbb E[X^2] = M_X''(0)$
- $\mathbb E[X^3] = M_X'''(0)$
- And so on...

**3. Sum of independent variables**: If $X$ and $Y$ are independent, then

$$
M_{X+Y}(t) = M_X(t)\\, M_Y(t).
$$

This is incredibly useful: instead of computing the distribution of $X + Y$ directly (which can be very complicated), we just multiply the MGFs.

**Worked Example 4.1a**: Computing MGF for Normal Distribution

Let $X \sim N(\mu, \sigma^2)$. We want to find $M_X(t) = \mathbb E\bigl[e^{tX}\bigr]$.

**Step 1**: Write out the expectation as an integral.

$$
M_X(t) = \mathbb E\bigl[e^{tX}\bigr] = \int_{-\infty}^{\infty} e^{tx}\\, \frac{1}{\sqrt{2\pi\sigma^2}}\\, \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right) dx.
$$

**Step 2**: Expand the exponent.

$$
\begin{aligned}
tx - \frac{(x-\mu)^2}{2\sigma^2}
&= tx - \frac{x^2 - 2\mu x + \mu^2}{2\sigma^2} \\
&= -\frac{x^2}{2\sigma^2} + \left(\frac{\mu}{\sigma^2} + t\right) x - \frac{\mu^2}{2\sigma^2}.
\end{aligned}
$$

**Step 3**: Complete the square. Write the exponent as $-(x-a)^2/(2\sigma^2) + b$ and match coefficients:

$$
-\frac{(x-a)^2}{2\sigma^2} = -\frac{x^2}{2\sigma^2} + \frac{ax}{\sigma^2} - \frac{a^2}{2\sigma^2}.
$$

Matching the linear term: $\dfrac{a}{\sigma^2} = \dfrac{\mu}{\sigma^2} + t$, so $a = \mu + t\sigma^2$.

Matching the constant term:

$$
\begin{aligned}
b &= -\frac{\mu^2}{2\sigma^2} + \frac{a^2}{2\sigma^2}
   = -\frac{\mu^2}{2\sigma^2} + \frac{(\mu + t\sigma^2)^2}{2\sigma^2} \\
  &= -\frac{\mu^2}{2\sigma^2} + \frac{\mu^2 + 2\mu t\sigma^2 + t^2\sigma^4}{2\sigma^2} \\
  &= \frac{2\mu t\sigma^2 + t^2\sigma^4}{2\sigma^2}
   = \mu t + \tfrac{1}{2}\sigma^2 t^2.
\end{aligned}
$$

**Step 4**: Substitute back into the integral:

$$
M_X(t) = e^{\mu t + \tfrac{1}{2}\sigma^2 t^2} \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi\sigma^2}}\\, \exp\left(-\frac{(x - (\mu + t\sigma^2))^2}{2\sigma^2}\right) dx.
$$

**Step 5**: The integral is $1$ (it's a normal density with mean $\mu + t\sigma^2$):

$$
\boxed{M_X(t) = \exp\left(\mu t + \tfrac{1}{2}\sigma^2 t^2\right).}
$$

**Step 6**: Verify by computing moments:

$$
\begin{aligned}
M_X'(t) &= (\mu + \sigma^2 t)\\, e^{\mu t + \tfrac{1}{2}\sigma^2 t^2}, &\quad M_X'(0) &= \mu = \mathbb E[X], \\
M_X''(t) &= \bigl[\sigma^2 + (\mu + \sigma^2 t)^2\bigr]\\, e^{\mu t + \tfrac{1}{2}\sigma^2 t^2}, &\quad M_X''(0) &= \sigma^2 + \mu^2 = \mathbb E[X^2].
\end{aligned}
$$

**Financial interpretation**: The MGF tells us everything about the distribution of returns. The term $\mu t$ captures the drift (expected return), and $\tfrac{1}{2}\sigma^2 t^2$ captures the volatility effect.

**When MGFs don't exist**: Some distributions don't have MGFs because the integral $\mathbb E\bigl[e^{tX}\bigr]$ doesn't converge for any $t \gt 0$. For example, the Cauchy distribution doesn't have an MGF. This is why we need characteristic functions.

#### Characteristic Functions

**What are Characteristic Functions?**

A characteristic function is like a moment generating function, but it always exists. It's the Fourier transform of the probability density function, and it's one of the most powerful tools in probability theory.

**Definition**:

$$
\varphi_X(t) = \mathbb E\bigl[e^{itX}\bigr].
$$

**Wait, what's $i$?** $i = \sqrt{-1}$ is the imaginary unit. We evaluate $\varphi_X$ at real $t$, and $\varphi_X(t)$ is generally complex-valued with $|\varphi_X(t)| \le 1$.

**Why characteristic functions are better than MGFs**:

**1. Always exists**: Unlike MGFs, which may not converge, characteristic functions always exist for any random variable. This is because $|e^{itX}| = 1$ for all $t$ and $X$, so the integral always converges.

**2. Complete characterization**: Just like MGFs, the characteristic function uniquely determines the distribution. If two random variables have the same characteristic function, they have the same distribution.

**3. Fourier transform connection**: The characteristic function is the Fourier transform of the probability density function. This connects probability theory to signal processing and makes many calculations easier.

**4. Inversion formula**: We can recover the probability density function from the characteristic function using the inverse Fourier transform.

**Worked Example 4.1b**: Computing Characteristic Function for Normal Distribution

Let $X \sim N(\mu, \sigma^2)$. We want to find $\varphi_X(t) = \mathbb E\bigl[e^{itX}\bigr]$.

**Step 1**: Write out the expectation:

$$
\varphi_X(t) = \mathbb E\bigl[e^{itX}\bigr] = \int_{-\infty}^{\infty} e^{itx}\\, \frac{1}{\sqrt{2\pi\sigma^2}}\\, \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right) dx.
$$

**Step 2**: Expand the exponent (same algebra as the MGF case, with $t \to it$):

$$
itx - \frac{(x-\mu)^2}{2\sigma^2} = -\frac{x^2}{2\sigma^2} + \left(\frac{\mu}{\sigma^2} + it\right) x - \frac{\mu^2}{2\sigma^2}.
$$

**Step 3**: Complete the square. Set $a = \mu + it\sigma^2$. Then

$$
-\frac{(x-a)^2}{2\sigma^2} = -\frac{x^2}{2\sigma^2} + \frac{ax}{\sigma^2} - \frac{a^2}{2\sigma^2},
$$

so $\dfrac{a}{\sigma^2} = \dfrac{\mu}{\sigma^2} + it$ matches Step 2's linear term, confirming $a = \mu + it\sigma^2$.

For the constant term:

$$
\begin{aligned}
b &= -\frac{\mu^2}{2\sigma^2} + \frac{a^2}{2\sigma^2}
   = -\frac{\mu^2}{2\sigma^2} + \frac{(\mu + it\sigma^2)^2}{2\sigma^2} \\
  &= -\frac{\mu^2}{2\sigma^2} + \frac{\mu^2 + 2\mu it\sigma^2 - t^2\sigma^4}{2\sigma^2} \\
  &= \frac{2\mu it\sigma^2 - t^2\sigma^4}{2\sigma^2}
   = i\mu t - \tfrac{1}{2}\sigma^2 t^2.
\end{aligned}
$$

(Note the sign flip on the $t^2\sigma^4$ term because $(it)^2 = -t^2$.)

**Step 4**: Substitute back:

$$
\varphi_X(t) = e^{i\mu t - \tfrac{1}{2}\sigma^2 t^2} \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi\sigma^2}}\\, \exp\left(-\frac{(x - (\mu + it\sigma^2))^2}{2\sigma^2}\right) dx.
$$

**Step 5**: The integral is $1$ (complex contour integration shifts the contour back to the real line):

$$
\boxed{\varphi_X(t) = \exp\left(i\mu t - \tfrac{1}{2}\sigma^2 t^2\right).}
$$

**Step 6**: Verify by computing moments:

$$
\varphi_X'(t) = (i\mu - \sigma^2 t)\\, e^{i\mu t - \tfrac{1}{2}\sigma^2 t^2}, \qquad \varphi_X'(0) = i\mu = i\\, \mathbb E[X],
$$

so $\mathbb E[X] = -i\\, \varphi_X'(0) = \mu$. ✓

**Why characteristic functions are so powerful**:

**1. Sum of independent variables**: If $X$ and $Y$ are independent, then $\varphi_{X+Y}(t) = \varphi_X(t)\\, \varphi_Y(t)$.

**2. Central Limit Theorem**: The characteristic function is the key tool for proving the Central Limit Theorem. It shows why the sum of many independent random variables tends to be normal.

**3. Convergence of distributions**: A sequence of random variables converges in distribution if and only if their characteristic functions converge pointwise.

**4. Inversion formula**: We can recover the distribution from the characteristic function:

$$
f(x) = \frac{1}{2\pi} \int_{-\infty}^{\infty} e^{-itx}\\, \varphi_X(t)\\, dt.
$$

**Financial applications**:

**1. Option pricing**: Many option pricing formulas use characteristic functions because they're easier to compute than the actual probability densities.

**2. Risk management**: Characteristic functions make it easy to compute the distribution of portfolio returns when individual assets have known distributions.

**3. Monte Carlo simulation**: Characteristic functions can be used to generate random variables from complex distributions.

**Comparison: MGF vs Characteristic Function**

| Aspect | MGF | Characteristic Function |
|--------|-----|------------------------|
| **Definition** | $\mathbb E\bigl[e^{tX}\bigr]$ | $\mathbb E\bigl[e^{itX}\bigr]$ |
| **Always exists?** | No | Yes |
| **Moment calculation** | $M_X^{(n)}(0)$ | $(-i)^n \varphi_X^{(n)}(0)$ |
| **Sum of independent** | $M_X(t)\\, M_Y(t)$ | $\varphi_X(t)\\, \varphi_Y(t)$ |
| **Complex numbers** | No | Yes |
| **Fourier transform** | No | Yes |

**When to use which**:
- **Use MGFs** when they exist and you need to compute moments
- **Use characteristic functions** when MGFs don't exist or you need the Fourier transform properties

### Example (Concrete Application)

**Worked Example 4.1c**: Computing Expected Option Payoff

Consider a call option with strike $K = \mathrm{USD}\\, 100$ on a stock with current price $S_0 = \mathrm{USD}\\, 95$. The stock price at expiration is lognormally distributed: $S_T \sim \mathrm{LogNormal}(\mu, \sigma^2)$ where $\mu = \ln(95) + 0.05 \times 0.25$ and $\sigma^2 = 0.2^2 \times 0.25$.

**Goal**: Compute $\mathbb E\bigl[\max(S_T - K,\\, 0)\bigr]$.

**Step 1**: Set up the integral.

$$
\mathbb E\bigl[\max(S_T - K,\\, 0)\bigr] = \int_0^\infty \max(s - 100,\\, 0)\\, f(s)\\, ds.
$$

**Step 2**: Since $\max(s - 100,\\, 0) = 0$ for $s \le 100$:

$$
\mathbb E\bigl[\max(S_T - K,\\, 0)\bigr] = \int_{100}^\infty (s - 100)\\, f(s)\\, ds.
$$

**Step 3**: Use the lognormal density:

$$
f(s) = \frac{1}{s\\, \sigma\\, \sqrt{2\pi}} \exp\left(-\frac{(\ln s - \mu)^2}{2\sigma^2}\right).
$$

**Step 4**: Substitute $u = \ln s$, so $s = e^u$ and $ds = e^u\\, du$:

$$
\mathbb E\bigl[\max(S_T - K,\\, 0)\bigr] = \int_{\ln 100}^\infty (e^u - 100)\\, \frac{1}{\sigma\\, \sqrt{2\pi}} \exp\left(-\frac{(u - \mu)^2}{2\sigma^2}\right) du.
$$

**Step 5**: Split the integral:

$$
\begin{aligned}
\mathbb E\bigl[\max(S_T - K,\\, 0)\bigr]
&= \int_{\ln 100}^\infty e^u\\, \frac{1}{\sigma\\, \sqrt{2\pi}} \exp\left(-\frac{(u - \mu)^2}{2\sigma^2}\right) du \\
&\quad - 100 \int_{\ln 100}^\infty \frac{1}{\sigma\\, \sqrt{2\pi}} \exp\left(-\frac{(u - \mu)^2}{2\sigma^2}\right) du.
\end{aligned}
$$

**Step 6**: Use properties of the normal distribution.

The first integral evaluates to $e^{\mu + \sigma^2/2}\\, \bigl(1 - \Phi\bigl((\ln 100 - \mu - \sigma^2)/\sigma\bigr)\bigr)$.

The second integral evaluates to $1 - \Phi\bigl((\ln 100 - \mu)/\sigma\bigr)$, so the subtracted term is $100\\, \bigl(1 - \Phi\bigl((\ln 100 - \mu)/\sigma\bigr)\bigr)$.

**Step 7**: Plug in numbers. With $\mu = \ln(95) + 0.0125 \approx 4.5664$ and $\sigma = 0.1$, define

$$
d_2' = \frac{\mu - \ln 100}{\sigma} \approx -0.3879, \qquad d_1' = d_2' + \sigma \approx -0.2879.
$$

Then

$$
\begin{aligned}
\mathbb E\bigl[\max(S_T - K,\\, 0)\bigr]
&= e^{\mu + \sigma^2/2}\\, \Phi(d_1') - 100\\, \Phi(d_2') \\
&\approx e^{4.5664 + 0.005} \times \Phi(-0.2879) - 100 \times \Phi(-0.3879) \\
&\approx 96.68 \times 0.3867 - 100 \times 0.3490 \\
&\approx 37.39 - 34.90 = \mathrm{USD}\\, 2.48.
\end{aligned}
$$

**Financial interpretation**: The expected payoff is approximately USD 2.48 under the stated lognormal distribution. Under risk-neutral pricing, the option price would be the discounted risk-neutral expectation; here we illustrated the expectation under a specified (real-world) distribution.

**Worked Example 4.1d**: Computing Portfolio Expected Return

Consider a portfolio with three assets:
- Asset A: 40% weight, expected return 8%, volatility 15%
- Asset B: 35% weight, expected return 12%, volatility 20%
- Asset C: 25% weight, expected return 6%, volatility 10%

**Goal**: Compute the portfolio's expected return and variance.

**Step 1**: Portfolio expected return.

$$
\begin{aligned}
\mathbb E[R_p]
&= w_A\\, \mathbb E[R_A] + w_B\\, \mathbb E[R_B] + w_C\\, \mathbb E[R_C] \\
&= 0.40 \times 0.08 + 0.35 \times 0.12 + 0.25 \times 0.06 \\
&= 0.032 + 0.042 + 0.015 = 0.089 = 8.9\\%.
\end{aligned}
$$

**Step 2**: Portfolio variance (assuming independence for simplicity).

$$
\begin{aligned}
\mathrm{Var}(R_p)
&= w_A^2\\, \mathrm{Var}(R_A) + w_B^2\\, \mathrm{Var}(R_B) + w_C^2\\, \mathrm{Var}(R_C) \\
&= 0.40^2 \times 0.15^2 + 0.35^2 \times 0.20^2 + 0.25^2 \times 0.10^2 \\
&= 0.16 \times 0.0225 + 0.1225 \times 0.04 + 0.0625 \times 0.01 \\
&= 0.0036 + 0.0049 + 0.000625 = 0.009125.
\end{aligned}
$$

**Step 3**: Portfolio volatility.

$$
\sigma_p = \sqrt{0.009125} \approx 0.0955 = 9.55\\%.
$$

**Financial interpretation**: The portfolio has an expected return of 8.9% with 9.55% volatility under the (stylized) independence assumption used here. The weighted-average volatility is $0.40 \times 15\\% + 0.35 \times 20\\% + 0.25 \times 10\\% = 15.5\\%$, so the realized 9.55% portfolio volatility shows a substantial diversification effect — when assets are uncorrelated, individual variances add (squared), so the portfolio variance is below the squared weighted-average volatility. With non-zero pairwise correlations, the cross-term $2\\, w_i\\, w_j\\, \mathrm{Cov}(R_i, R_j)$ would have to be added to $\mathrm{Var}(R_p)$, reducing the diversification benefit; only the residual (factor-orthogonal) component diversifies in large portfolios, while common-factor exposures remain.

**Worked Example 4.1e**: Computing Skewness and Kurtosis

Consider a stock with daily returns that follow a distribution with:
- Mean $\mu = 0.001$ (0.1% daily return)
- Standard deviation $\sigma = 0.02$ (2% daily volatility)
- Third central moment $\mathbb E\bigl[(X - \mu)^3\bigr] = 0.000008$
- Fourth central moment $\mathbb E\bigl[(X - \mu)^4\bigr] = 0.00000048$

**Goal**: Compute skewness and kurtosis.

**Step 1**: Skewness.

$$
S = \frac{\mathbb E\bigl[(X - \mu)^3\bigr]}{\sigma^3} = \frac{0.000008}{(0.02)^3} = \frac{0.000008}{0.000008} = 1.0.
$$

**Step 2**: Kurtosis.

$$
K = \frac{\mathbb E\bigl[(X - \mu)^4\bigr]}{\sigma^4} = \frac{0.00000048}{(0.02)^4} = \frac{0.00000048}{0.00000016} = 3.0.
$$

**Step 3**: Excess kurtosis.

$$
\text{Excess Kurtosis} = K - 3 = 3.0 - 3.0 = 0.0.
$$

**Financial interpretation**:
- **Skewness = 1.0**: The distribution is moderately right-skewed, meaning large positive returns are more likely than large negative returns. This positive skew is favorable for investors.
- **Excess Kurtosis = 0.0**: The distribution has normal tail behavior (neither fat tails nor thin tails)
- **Risk implications**: This suggests the stock has some upside bias but normal tail risk. For a normal distribution, we expect skewness = 0 and excess kurtosis = 0, so this stock shows a modest positive skew while maintaining normal tail behavior.

---

<a id="section-4-2-l²-spaces-and-hilbert-space-structure-10-pages"></a>
<a id="section-4-2-l2-spaces-and-hilbert-space-structure-10-pages"></a>
<a id="section-4-2-l²-spaces-and-hilbert-space-structure"></a>
## Section 4.2: L² Spaces and Hilbert Space Structure (10 pages)

### The Problem (Motivation)

In finance, we often need to work with random variables that have finite variance. But more importantly, we need geometric intuition for concepts like "best prediction" and "orthogonal projections." This is where L² spaces become essential.

**The questions we face**:
- What's the "best" prediction of a random variable given partial information?
- How do we measure the "distance" between two random variables?
- What does it mean for two random variables to be "uncorrelated"?
- How do we project one random variable onto a subspace of others?

**The challenge**: We need a mathematical framework that provides:
- Geometric intuition for conditional expectation
- Rigorous foundation for "best predictor" concepts
- Tools for working with infinite-dimensional spaces
- Connection between probability and linear algebra

### The Intuition (Before Math)

Think of L² space as an infinite-dimensional vector space where each "vector" is a random variable. Just as we can take dot products and projections in ordinary vector spaces, we can do the same with random variables.

**What we're trying to capture**:
- **Inner products**: Measure how "aligned" two random variables are
- **Norms**: Measure the "size" of a random variable
- **Orthogonality**: In $L^2$, $X \perp Y$ means $\langle X, Y\rangle = \mathbb E[XY] = 0$ (for centered variables, this is "uncorrelated")
- **Projections**: Find the "closest" random variable in a subspace

**Visual aid**: Imagine random variables as arrows in a high-dimensional space. The inner product tells you how much they point in the same direction, and projection finds the "shadow" of one arrow onto a subspace.

### The Mathematics (Formal Treatment)

#### Definition of L²(Ω, ℱ, ℙ)

The **$L^2$ space** consists of all random variables $X$ with finite second moment:

$$
L^2 = \bigl\\{X : \mathbb E[X^2] \lt \infty\bigr\\}.
$$

**What does "square integrable" mean?** A random variable $X$ is square integrable if its second moment $\mathbb E[X^2]$ is finite. This might seem like a technical condition, but it's actually very natural in finance.

**Why square integrability is crucial**:

**1. Finite variance**: If $\mathbb E[X^2] \lt \infty$, then $\mathrm{Var}(X) = \mathbb E[X^2] - (\mathbb E[X])^2 \lt \infty$. This means we can measure risk.

**2. Finite expectation**: By the Cauchy–Schwarz inequality, $\mathbb E[|X|] \le \sqrt{\mathbb E[X^2]}$. So if $X$ is square integrable, its expectation exists.

**3. Well-defined inner product**: The inner product $\langle X, Y\rangle = \mathbb E[XY]$ only makes sense if both $X$ and $Y$ are square integrable.

**4. Portfolio applications**: In portfolio theory, we need $\mathbb E[R^2] \lt \infty$ for the portfolio return $R$, otherwise we can't compute variance or covariance.

**Equivalence classes**: We identify $X$ and $Y$ if $\mathbb P(X = Y) = 1$, since they're indistinguishable from a probabilistic viewpoint. This is like saying two functions are the same if they differ only on a set of measure zero.

**Examples of $L^2$ functions**:
- **Normal random variables**: $X \sim N(\mu, \sigma^2)$ has $\mathbb E[X^2] = \mu^2 + \sigma^2 \lt \infty$
- **Bounded random variables**: If $|X| \le M$, then $\mathbb E[X^2] \le M^2 \lt \infty$
- **Lognormal random variables**: If $X \sim \mathrm{LogNormal}(\mu, \sigma^2)$, then $\mathbb E[X^2] = e^{2\mu + 2\sigma^2} \lt \infty$

**Examples of random variables not in $L^2$**:
- **Cauchy distribution**: $\mathbb E[X^2] = \infty$
- **Pareto distribution with $\alpha \le 2$**: $\mathbb E[X^2] = \infty$

#### Inner Product Structure

**Definition**:

$$
\langle X, Y\rangle = \mathbb E[XY].
$$

**What is an inner product?** An inner product is a way to measure the "angle" between two vectors (in our case, random variables). It generalizes the dot product from ordinary vector spaces.

**Properties of the inner product**:

**1. Symmetry**: $\langle X, Y\rangle = \langle Y, X\rangle$.
- **Intuition**: The "angle" between $X$ and $Y$ is the same as the angle between $Y$ and $X$
- **Proof**: $\langle X, Y\rangle = \mathbb E[XY] = \mathbb E[YX] = \langle Y, X\rangle$

**2. Linearity**: $\langle aX + bY, Z\rangle = a\\, \langle X, Z\rangle + b\\, \langle Y, Z\rangle$.
- **Intuition**: The inner product is linear in the first argument
- **Proof**:

$$
\langle aX + bY, Z\rangle = \mathbb E\bigl[(aX + bY)Z\bigr] = a\\, \mathbb E[XZ] + b\\, \mathbb E[YZ] = a\\, \langle X, Z\rangle + b\\, \langle Y, Z\rangle.
$$

**3. Positive-definiteness**: $\langle X, X\rangle \ge 0$, with equality iff $X = 0$ (a.s.).
- **Intuition**: The "length" of a vector is always non-negative, and is zero only for the zero vector
- **Proof**: $\langle X, X\rangle = \mathbb E[X^2] \ge 0$, and $\mathbb E[X^2] = 0 \iff X = 0$ (a.s.)

**Why this is the right inner product**:

**1. Covariance connection**: $\mathrm{Cov}(X, Y) = \langle X - \mathbb E[X],\\, Y - \mathbb E[Y]\rangle$.
- **Intuition**: Covariance is the inner product of the centered (mean-zero) random variables
- **Financial meaning**: Covariance measures how two assets move together

**2. Correlation connection**:

$$
\mathrm{Corr}(X, Y) = \frac{\langle X - \mathbb E[X],\\, Y - \mathbb E[Y]\rangle}{\\|X - \mathbb E[X]\\|\\, \\|Y - \mathbb E[Y]\\|}.
$$

- **Intuition**: Correlation is the cosine of the angle between centered random variables
- **Financial meaning**: Correlation measures the strength of linear relationship

**3. Independence connection**: If $X$ and $Y$ are independent, then $\langle X - \mathbb E[X],\\, Y - \mathbb E[Y]\rangle = 0$.
- **Intuition**: Independence implies the centered variables are uncorrelated (orthogonal)
- **Financial meaning**: Independent assets have zero correlation
- **Caveat**: The converse need not hold in general; zero correlation does not imply independence.

#### Norm and Distance

**Norm**:

$$
\\|X\\|^2 = \mathbb E[X^2] = \langle X, X\rangle.
$$

**What is a norm?** A norm measures the "size" or "length" of a vector. In our case, it measures the "size" of a random variable.

**$L^2$ metric**:

$$
d(X, Y) = \\|X - Y\\| = \sqrt{\mathbb E\bigl[(X - Y)^2\bigr]}.
$$

**Why this distance makes sense**:

**1. Mean squared error**: This is exactly the MSE between $X$ and $Y$.
- **Intuition**: We're measuring how far apart $X$ and $Y$ are on average
- **Financial meaning**: This measures the "risk" of using $Y$ to approximate $X$

**2. Risk measure**: $\\|X - Y\\|^2$ measures the "risk" of using $Y$ to approximate $X$.
- **Intuition**: If we use $Y$ as a prediction of $X$, this measures how much error we expect
- **Financial meaning**: This is the basis for portfolio optimization and hedging

**3. Convergence**: $X_n \to X$ in $L^2$ means $\mathbb E\bigl[(X_n - X)^2\bigr] \to 0$.
- **Intuition**: The sequence $X_n$ converges to $X$ if the distance between them goes to zero
- **Financial meaning**: This is how we define convergence of portfolio strategies

**Properties of the norm**:

1. **Positive-definiteness**: $\\|X\\| \ge 0$, with equality iff $X = 0$ (a.s.)
2. **Homogeneity**: $\\|aX\\| = |a|\\, \\|X\\|$
3. **Triangle inequality**: $\\|X + Y\\| \le \\|X\\| + \\|Y\\|$

#### L² is a Hilbert Space

**What is a Hilbert space?** A Hilbert space is a complete inner product space. "Complete" means that all Cauchy sequences converge.

**Why $L^2$ is complete**: All Cauchy sequences converge. This is crucial for:

**1. Approximation theory**: We can approximate general functions by simple ones.
- **Intuition**: Any function in $L^2$ can be approximated by simple functions
- **Financial meaning**: We can approximate complex payoffs by simple ones

**2. Conditional expectation**: The projection always exists.
- **Intuition**: We can always find the "best" prediction in any subspace
- **Financial meaning**: We can always find the best hedge for any derivative

**3. Martingale theory**: Limits of martingales are still martingales.
- **Intuition**: If a sequence of fair games converges, the limit is still a fair game
- **Financial meaning**: If a sequence of arbitrage-free prices converges, the limit is still arbitrage-free

**Key properties**:

**1. Cauchy–Schwarz inequality**: $|\langle X, Y\rangle| \le \\|X\\|\\, \\|Y\\|$.
- **Intuition**: The inner product is bounded by the product of the norms
- **Financial meaning**: Correlation is bounded by 1 in absolute value

**2. Triangle inequality**: $\\|X + Y\\| \le \\|X\\| + \\|Y\\|$.
- **Intuition**: The length of the sum is bounded by the sum of the lengths
- **Financial meaning**: Portfolio risk is bounded by the sum of individual risks

**3. Parallelogram law**: $\\|X + Y\\|^2 + \\|X - Y\\|^2 = 2\bigl(\\|X\\|^2 + \\|Y\\|^2\bigr)$.
- **Intuition**: This is the geometric law of parallelograms
- **Financial meaning**: This connects to portfolio theory and risk decomposition

#### Orthogonality

**Definition**: $X \perp Y$ if $\langle X, Y\rangle = 0$.

**What does orthogonality mean?** Two random variables are orthogonal if their inner product is zero. This is like saying two vectors are perpendicular.

**Assuming zero mean**: If $\mathbb E[X] = \mathbb E[Y] = 0$, then $X \perp Y \iff \mathrm{Cov}(X, Y) = 0$.

**Why center the variables?** Because we want to measure the relationship between the random parts, not the deterministic parts.

**Orthogonal decomposition**: Any $X \in L^2$ can be written as $X = X_\parallel + X_\perp$ where:
- $X_\parallel$ is the projection onto a subspace
- $X_\perp$ is orthogonal to the subspace

**Why this decomposition matters**:
- **Signal and noise**: $X_\parallel$ is the "signal" we can predict, $X_\perp$ is the "noise" we can't
- **Risk decomposition**: We can separate predictable risk from unpredictable risk
- **Portfolio theory**: We can separate systematic risk from idiosyncratic risk

**Pythagorean theorem**: If $X \perp Y$, then $\\|X + Y\\|^2 = \\|X\\|^2 + \\|Y\\|^2$.

**Why this is important**:
- **Risk decomposition**: If two risks are orthogonal, total risk is the sum of individual risks
- **Portfolio theory**: If assets are uncorrelated, portfolio variance is the sum of individual variances

#### Projections

**Projection theorem**: For any **closed** subspace $M \subseteq L^2$ and $X \in L^2$, there exists a unique $Y \in M$ such that

$$
\\|X - Y\\| = \min_{Z \in M} \\|X - Z\\|.
$$

**What does this mean?** For any random variable $X$ and any subspace $M$, there's a unique "closest" element $Y$ in $M$ to $X$.

**The projection $Y$ is characterized by**: $X - Y \perp M$.

**Why projections matter**:

**1. Best approximation**: $Y$ is the "closest" element of $M$ to $X$.
- **Intuition**: If we're restricted to using only functions in $M$, $Y$ is the best choice
- **Financial meaning**: If we're restricted to certain trading strategies, $Y$ is the best hedge

**2. Conditional expectation**: Is a projection onto information subspaces.
- **Intuition**: Conditional expectation is the best prediction using available information
- **Financial meaning**: This is how we price derivatives and manage risk

**3. Portfolio optimization**: Finding the best portfolio in a given class.
- **Intuition**: We're finding the portfolio that best approximates our target
- **Financial meaning**: This is how we construct optimal portfolios

**How to compute projections**:

**Step 1**: Find an orthonormal basis $\\{e_1, e_2, \ldots, e_n\\}$ for the subspace $M$.

**Step 2**: The projection is

$$
Y = \sum_{i=1}^n \langle X, e_i\rangle\\, e_i.
$$

**Step 3**: The error is $X - Y$, which is orthogonal to $M$.

**Financial example**: If $M$ is the subspace of constant functions, then the projection of $X$ onto $M$ is $\mathbb E[X]$, and the error is $X - \mathbb E[X]$, which has mean zero.

### Example (Concrete Application)

**Worked Example 4.2**: Projecting onto Constants

Consider the random variable $X$ representing tomorrow's stock return. We want to find the "best" constant prediction of $X$.

**Goal**: Find the constant $c$ that minimizes $\mathbb E\bigl[(X - c)^2\bigr]$.

**Solution**: This is a projection problem. We want to project $X$ onto the subspace of constants.

**Step 1**: Expand the objective:

$$
\min_c\\, \mathbb E\bigl[(X - c)^2\bigr] = \min_c\\, \bigl(\mathbb E[X^2] - 2c\\, \mathbb E[X] + c^2\bigr).
$$

**Step 2**: Differentiate with respect to $c$:

$$
\frac{d}{dc}\\, \mathbb E\bigl[(X - c)^2\bigr] = -2\\, \mathbb E[X] + 2c = 0.
$$

**Step 3**: Solve for $c$: $c = \mathbb E[X]$.

**Step 4**: Verify this is a minimum: $\dfrac{d^2}{dc^2}\\, \mathbb E\bigl[(X - c)^2\bigr] = 2 \gt 0$.

**Result**: The best constant prediction is $c = \mathbb E[X]$, and the minimum error is

$$
\mathbb E\bigl[(X - \mathbb E[X])^2\bigr] = \mathrm{Var}(X).
$$

**Financial interpretation**: The expected return is the best constant prediction, and the variance measures how much error this prediction has.

**Connection to conditional expectation**: This is exactly what conditional expectation does — it finds the best prediction in a given subspace (the subspace of measurable functions with respect to some σ-algebra).

**Worked Example 4.2b**: Projecting onto Linear Functions

Consider the random variable $X$ representing stock returns, and we want to find the best linear prediction of $X$ using market return $Y$.

**Goal**: Find the linear function $f(Y) = aY + b$ that minimizes $\mathbb E\bigl[(X - f(Y))^2\bigr]$.

**Step 1**: Set up the minimization problem.

$$
\min_{a, b}\\, \mathbb E\bigl[(X - aY - b)^2\bigr].
$$

**Step 2**: Take partial derivatives.

$$
\begin{aligned}
\frac{\partial}{\partial a}\\, \mathbb E\bigl[(X - aY - b)^2\bigr] &= -2\\, \mathbb E\bigl[(X - aY - b)\\, Y\bigr] = 0, \\
\frac{\partial}{\partial b}\\, \mathbb E\bigl[(X - aY - b)^2\bigr] &= -2\\, \mathbb E[X - aY - b] = 0.
\end{aligned}
$$

**Step 3**: Solve the system. From the $\partial/\partial b$ equation,

$$
\mathbb E[X] = a\\, \mathbb E[Y] + b, \quad\text{so}\quad b = \mathbb E[X] - a\\, \mathbb E[Y].
$$

From the $\partial/\partial a$ equation, $\mathbb E[XY] = a\\, \mathbb E[Y^2] + b\\, \mathbb E[Y]$. Substituting $b$:

$$
\begin{aligned}
\mathbb E[XY]
&= a\\, \mathbb E[Y^2] + \bigl(\mathbb E[X] - a\\, \mathbb E[Y]\bigr)\\, \mathbb E[Y] \\
&= a\\, \mathbb E[Y^2] + \mathbb E[X]\\, \mathbb E[Y] - a\\, (\mathbb E[Y])^2 \\
&= a\\, \bigl(\mathbb E[Y^2] - (\mathbb E[Y])^2\bigr) + \mathbb E[X]\\, \mathbb E[Y] \\
&= a\\, \mathrm{Var}(Y) + \mathbb E[X]\\, \mathbb E[Y].
\end{aligned}
$$

**Step 4**: Solve for $a$:

$$
a = \frac{\mathbb E[XY] - \mathbb E[X]\\, \mathbb E[Y]}{\mathrm{Var}(Y)} = \frac{\mathrm{Cov}(X, Y)}{\mathrm{Var}(Y)}.
$$

**Step 5**: Final result.

$$
\boxed{f(Y) = \mathbb E[X] + \frac{\mathrm{Cov}(X, Y)}{\mathrm{Var}(Y)}\\, \bigl(Y - \mathbb E[Y]\bigr).}
$$

**Financial interpretation**: This is the familiar regression formula. The best linear prediction of $X$ using $Y$ is the mean of $X$ plus a slope term that depends on the correlation between $X$ and $Y$.

**Worked Example 4.2c**: Orthogonality in Portfolio Theory

Consider two random variables:
- $X$: Return on stock A
- $Y$: Return on stock B

Suppose we know:
- $\mathbb E[X] = 0.08$, $\mathbb E[Y] = 0.06$
- $\mathrm{Var}(X) = 0.04$, $\mathrm{Var}(Y) = 0.09$
- $\mathrm{Cov}(X, Y) = 0$

**Goal**: Determine whether $X$ and $Y$ are orthogonal; if not, show their centered versions are.

**Step 1**: Check the orthogonality condition: $\langle X, Y\rangle = \mathbb E[XY] \stackrel{?}{=} 0$.

**Step 2**: Compute $\mathbb E[XY]$. Since $\mathrm{Cov}(X, Y) = 0$:

$$
\mathbb E[XY] = \mathrm{Cov}(X, Y) + \mathbb E[X]\\, \mathbb E[Y] = 0 + 0.08 \times 0.06 = 0.0048 \ne 0.
$$

Conclusion: $X$ and $Y$ are not orthogonal.

**Step 3**: Center the variables. Let $\tilde X = X - \mathbb E[X]$ and $\tilde Y = Y - \mathbb E[Y]$. Then

$$
\langle \tilde X, \tilde Y\rangle = \mathbb E\bigl[\tilde X\\, \tilde Y\bigr] = \mathrm{Cov}(X, Y) = 0.
$$

**Financial interpretation**: The centered returns (deviations from mean) are orthogonal, meaning the random parts of the returns are uncorrelated. This is the foundation of portfolio diversification — uncorrelated assets can reduce portfolio risk.

---

<a id="section-43-conditional-expectation"></a>
<a id="section-4-3-conditional-expectation---definition-10-pages"></a>
## Section 4.3: Conditional Expectation - Definition (10 pages)

### The Problem (Motivation)

In finance, we constantly face situations where we have partial information. We know today's stock price, but not tomorrow's. We know the current interest rate, but not the future path. We need a mathematical framework for making the "best" predictions given what we know.

**The questions we face**:
- Given today's stock price, what's the best prediction of tomorrow's price?
- Given current market conditions, what's the expected payoff of an option?
- Given a portfolio's current value, what's the expected return?
- Given partial information, how do we update our beliefs?

**The challenge**: We need a rigorous definition that:
- Works with any information structure (not just simple cases)
- Provides the "best" prediction in a well-defined sense
- Connects to the geometric intuition of projections
- Handles the technical requirements of measure theory

### The Intuition (Before Math)

Think of conditional expectation as the "best predictor" given partial information. If you're trying to predict tomorrow's stock price, and you only know today's price, then the conditional expectation gives you the best possible prediction using that information.

**What we're trying to capture**:
- **Best prediction (mean-square)**: The prediction that minimizes expected squared error (when $X$ has finite second moment)
- **Information filtering**: Using only the information we have available
- **Updating beliefs**: How our predictions change as we learn more
- **Geometric projection**: Finding the "closest" random variable in a subspace

**Visual aid**: Imagine you're trying to approximate a complex curve with a simpler function. Conditional expectation finds the "closest" simple function that only depends on the information you have.

### The Mathematics (Formal Treatment)

#### Definition via Radon-Nikodym

Let $X$ be an **integrable** random variable — that is, $X \in L^{1}$ under the probability space $(\Omega, \mathcal F, \mathbb P)$ — and let $\mathcal G \subseteq \mathcal F$ be a sub-σ-algebra. A (version of the) **conditional expectation** $\mathbb E[X \mid \mathcal G]$ is a $\mathcal G$-measurable random variable satisfying

$$
\mathbb E\bigl[\mathbb E[X \mid \mathcal G] \cdot \mathbf 1_A\bigr] = \mathbb E\bigl[X \cdot \mathbf 1_A\bigr] \qquad \text{for all } A \in \mathcal G.
$$

This is the **partial averaging property** — the conditional expectation averages $X$ over each set in $\mathcal G$.

**Uniqueness**: Any two versions of $\mathbb E[X\mid\mathcal G]$ are equal **almost surely** (they may differ only on a set of probability zero).

**Equivalent formulation** (often easier to use): for every bounded $\mathcal G$-measurable random variable $Z$,

$$
\mathbb E[Z\mathbb E[X\mid\mathcal G]] = \mathbb E[ZX].
$$

**What does this definition mean?**

Let's break this down step by step:

1. **The setup**: We have a random variable $X$ and some information $\mathcal G$.
2. **The goal**: Find the best prediction of $X$ using only information in $\mathcal G$.
3. **The method**: The conditional expectation $\mathbb E[X \mid \mathcal G]$ is the unique function that gives the same average as $X$ over every event we can observe.

**Why this definition works**:

**1. Uniqueness**: The Radon-Nikodym theorem guarantees uniqueness (up to null sets).
- **Intuition**: There's only one "best" prediction for any given information
- **Technical**: This follows from the uniqueness of the Radon-Nikodym derivative

**2. Measurability**: $\mathbb E[X \mid \mathcal G]$ is $\mathcal G$-measurable, so it only depends on information in $\mathcal G$.
- **Intuition**: Our prediction can only use information we actually have
- **Technical**: This ensures we don't "cheat" by using future information

**3. Partial averaging**: It captures the idea of "averaging over what we know".
- **Intuition**: For any event we can observe, our prediction should give the same average as the actual random variable
- **Technical**: This is the key property that makes conditional expectation work

#### Two Key Properties

**1. Measurability**: $\mathbb E[X \mid \mathcal G]$ is $\mathcal G$-measurable.

**What does this mean?** The conditional expectation only depends on information in $\mathcal G$.

**Intuition**: If $\mathcal G$ represents information available at time $t$, then $\mathbb E[X \mid \mathcal G]$ only depends on what we know at time $t$. We can't use information from the future.

**Practical meaning**:
- If $\mathcal G = \sigma(S_1, S_2, \ldots, S_t)$ (information about stock prices up to time $t$), then $\mathbb E[X \mid \mathcal G]$ only depends on $S_1, S_2, \ldots, S_t$
- We can't use $S_{t+1}, S_{t+2}, \ldots$ in our prediction

**Why this matters**: This ensures that our prediction is "causal" — it only uses information that's actually available at the time we're making the prediction.

**2. Partial averaging**: $\mathbb E\bigl[\mathbb E[X \mid \mathcal G] \cdot \mathbf 1_A\bigr] = \mathbb E\bigl[X \cdot \mathbf 1_A\bigr]$ for all $A \in \mathcal G$.

**What does this mean?** The conditional expectation averages $X$ over each set in $\mathcal G$.

**Intuition**: For any event $A$ we can observe, the conditional expectation gives the same average as $X$ itself.

**Practical meaning**:
- If $A = \\{S_t \gt 100\\}$ (stock price above USD 100), then $\mathbb E\bigl[\mathbb E[X \mid \mathcal G] \cdot \mathbf 1_A\bigr] = \mathbb E\bigl[X \cdot \mathbf 1_A\bigr]$
- This means our prediction is consistent with the actual random variable on every event we can observe

**Why this matters**: This ensures that our prediction is "consistent" — it gives the right average on every event we can observe.

#### Geometric Interpretation: L² Projection

**Key insight (when $X \in L^2$)**: $\mathbb E[X \mid \mathcal G]$ is the orthogonal projection of $X$ onto $L^2(\Omega, \mathcal G, \mathbb P)$.

**What this means in plain English**:

Imagine you're standing in a room (representing all possible random variables), and there's a floor (representing the subspace of $\mathcal G$-measurable random variables). The conditional expectation is like dropping a perpendicular from where you stand to the floor — it's the point on the floor closest to you.

More precisely:
- **$L^2(\Omega, \mathcal G, \mathbb P)$**: The subspace of all $\mathcal G$-measurable random variables (things we can "see" or predict using information $\mathcal G$)
- **Projection**: $\mathbb E[X \mid \mathcal G]$ is the closest point to $X$ in this subspace, measured using the $L^2$ distance
- **Best predictor**: It minimizes the mean squared error $\mathbb E\bigl[(X - Y)^2\bigr]$ over all possible $\mathcal G$-measurable predictions $Y$

**Why conditional expectation is the "best predictor"**:

**1. Minimization property**: $\mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])^2\bigr] \le \mathbb E\bigl[(X - Y)^2\bigr]$ for all $\mathcal G$-measurable $Y$.
- **Intuition**: No other $\mathcal G$-measurable function can predict $X$ better than $\mathbb E[X \mid \mathcal G]$
- **Technical**: This follows from the projection theorem in Hilbert spaces

**2. Orthogonality**: $X - \mathbb E[X \mid \mathcal G] \perp L^2(\Omega, \mathcal G, \mathbb P)$.
- **Intuition**: The prediction error is orthogonal to all $\mathcal G$-measurable functions
- **Technical**: This means the error can't be predicted using information in $\mathcal G$

**3. Geometric interpretation**: $\mathbb E[X \mid \mathcal G]$ is the closest point to $X$ in the subspace.
- **Intuition**: We're finding the "closest" function that only depends on $\mathcal G$
- **Technical**: This is exactly what projection means in geometry

**Visual analogy**: Imagine you're trying to project a 3D point onto a 2D plane. The projection is the point on the plane that's closest to the original 3D point. Similarly, $\mathbb E[X \mid \mathcal G]$ is the "projection" of $X$ onto the subspace of $\mathcal G$-measurable functions.

#### Special Cases

**1. $\mathcal G = \\{\emptyset, \Omega\\}$**: $\mathbb E[X \mid \mathcal G] = \mathbb E[X]$.

**What does this mean?** No information available, so we use the unconditional expectation.

**Intuition**: If we have no information, the best prediction is just the average value of $X$.

**Financial example**: If we have no information about market conditions, the best prediction of tomorrow's stock return is the historical average return.

**Why this makes sense**: Without any information, we can't do better than just using the overall average.

**2. $\mathcal G = \mathcal F$**: $\mathbb E[X \mid \mathcal G] = X$.

**What does this mean?** Complete information available, so we know $X$ exactly.

**Intuition**: If we have complete information, we don't need to predict — we know the exact value.

**Financial example**: If we have complete information about all market factors, we can predict tomorrow's stock return exactly.

**Why this makes sense**: With complete information, there's no uncertainty left to predict.

**3. $\mathcal G = \sigma(Y)$**: $\mathbb E[X \mid \mathcal G] = \mathbb E[X \mid Y]$ (a function of $Y$).

**What does this mean?** Information is generated by $Y$, so the conditional expectation is a function of $Y$.

**Intuition**: If our information consists of knowing the value of $Y$, then our prediction should be a function of $Y$.

**Financial example**: If we know today's stock price $S_t$, then our prediction of tomorrow's return should be a function of $S_t$.

**Why this makes sense**: Our prediction should only depend on the information we actually have.

#### Proof of Minimization Property

**Theorem ($L^2$ / MMSE form)**: If $X \in L^2$, then $\mathbb E[X \mid \mathcal G]$ minimizes $\mathbb E\bigl[(X - Y)^2\bigr]$ over all $\mathcal G$-measurable $Y \in L^2$.

**Proof**: Let $Y$ be any $\mathcal G$-measurable random variable. Decompose the error around the conditional expectation:

$$
\begin{aligned}
\mathbb E\bigl[(X - Y)^2\bigr]
&= \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G] + \mathbb E[X \mid \mathcal G] - Y)^2\bigr] \\
&= \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])^2\bigr] + \mathbb E\bigl[(\mathbb E[X \mid \mathcal G] - Y)^2\bigr] \\
&\quad + 2\\, \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])(\mathbb E[X \mid \mathcal G] - Y)\bigr].
\end{aligned}
$$

**Key insight**: The cross term is zero because $X - \mathbb E[X \mid \mathcal G]$ is orthogonal to $L^2(\Omega, \mathcal G, \mathbb P)$. Therefore

$$
\mathbb E\bigl[(X - Y)^2\bigr] = \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])^2\bigr] + \mathbb E\bigl[(\mathbb E[X \mid \mathcal G] - Y)^2\bigr] \ge \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])^2\bigr].
$$

**Equality holds** when $Y = \mathbb E[X \mid \mathcal G]$.

**What does this proof show?**

**1. The error decomposition**: We can write the prediction error as the sum of two terms:
   - The error of the conditional expectation
   - The error of any other prediction

**2. The orthogonality**: The cross term is zero because the prediction error is orthogonal to all 𝒢-measurable functions

**3. The optimality**: The conditional expectation gives the smallest possible prediction error

**Financial interpretation**: This means that 𝔼[X|𝒢] is the best possible prediction of X using only information in 𝒢, in the sense of minimizing expected squared error.

**Why this matters**: This is the foundation for all of modern quantitative finance. Every time we price a derivative, manage risk, or optimize a portfolio, we're using this principle - we're finding the best prediction using available information.

### Example (Concrete Application)

**Worked Example 4.3**: Computing Conditional Expectation

Consider two random variables $X$ and $Y$ with joint distribution
- $\mathbb P(X = 1, Y = 1) = 0.2$
- $\mathbb P(X = 1, Y = 2) = 0.3$
- $\mathbb P(X = 2, Y = 1) = 0.1$
- $\mathbb P(X = 2, Y = 2) = 0.4$

**Goal**: Compute $\mathbb E[X \mid Y]$.

**Step 1**: Find the marginal distribution of $Y$:

$$
\mathbb P(Y = 1) = 0.2 + 0.1 = 0.3, \qquad \mathbb P(Y = 2) = 0.3 + 0.4 = 0.7.
$$

**Step 2**: Find the conditional distribution of $X$ given $Y$:

$$
\begin{aligned}
\mathbb P(X = 1 \mid Y = 1) &= \frac{0.2}{0.3} = \tfrac{2}{3}, & \mathbb P(X = 2 \mid Y = 1) &= \frac{0.1}{0.3} = \tfrac{1}{3}, \\
\mathbb P(X = 1 \mid Y = 2) &= \frac{0.3}{0.7} = \tfrac{3}{7}, & \mathbb P(X = 2 \mid Y = 2) &= \frac{0.4}{0.7} = \tfrac{4}{7}.
\end{aligned}
$$

**Step 3**: Compute the conditional expectations:

$$
\mathbb E[X \mid Y = 1] = 1 \times \tfrac{2}{3} + 2 \times \tfrac{1}{3} = \tfrac{4}{3}, \qquad \mathbb E[X \mid Y = 2] = 1 \times \tfrac{3}{7} + 2 \times \tfrac{4}{7} = \tfrac{11}{7}.
$$

**Step 4**: Write the conditional expectation as a function of $Y$:

$$
\mathbb E[X \mid Y] = \tfrac{4}{3}\\, \mathbf 1_{\\{Y = 1\\}} + \tfrac{11}{7}\\, \mathbf 1_{\\{Y = 2\\}}.
$$

**Verification**: Check the partial averaging property.

$$
\begin{aligned}
\mathbb E\bigl[\mathbb E[X \mid Y]\\, \mathbf 1_{\\{Y = 1\\}}\bigr] &= \tfrac{4}{3} \times 0.3 = 0.4, & \mathbb E\bigl[X\\, \mathbf 1_{\\{Y = 1\\}}\bigr] &= 1 \times 0.2 + 2 \times 0.1 = 0.4 \\;\checkmark, \\
\mathbb E\bigl[\mathbb E[X \mid Y]\\, \mathbf 1_{\\{Y = 2\\}}\bigr] &= \tfrac{11}{7} \times 0.7 = 1.1, & \mathbb E\bigl[X\\, \mathbf 1_{\\{Y = 2\\}}\bigr] &= 1 \times 0.3 + 2 \times 0.4 = 1.1 \\;\checkmark.
\end{aligned}
$$

**Financial interpretation**: If $Y$ indexes market conditions (1 = bad, 2 = good) and $X$ is a generic outcome score (not a return percentage — for that, scale and re-center), then $\mathbb E[X \mid Y]$ is the expected outcome conditional on market conditions. The conditional means are higher in the "good" state ($11/7 \approx 1.57$) than in the "bad" state ($4/3 \approx 1.33$), as expected.

**Worked Example 4.3b**: Continuous Case — Joint Normal Distribution

Consider two stocks with joint normal returns:
- $X \sim N(0.08, 0.04)$ (Stock A: 8% mean, 20% volatility)
- $Y \sim N(0.06, 0.09)$ (Stock B: 6% mean, 30% volatility)
- Correlation $\rho = 0.3$

**Goal**: Compute $\mathbb E[X \mid Y = 0.10]$ (expected return of Stock A given Stock B has 10% return).

**Step 1**: Use the conditional expectation formula for joint normal:

$$
\mathbb E[X \mid Y = y] = \mu_X + \rho\\, \frac{\sigma_X}{\sigma_Y}\\, (y - \mu_Y).
$$

**Step 2**: Plug in $\mu_X = 0.08$, $\sigma_X = 0.2$, $\mu_Y = 0.06$, $\sigma_Y = 0.3$, $\rho = 0.3$, $y = 0.10$:

$$
\begin{aligned}
\mathbb E[X \mid Y = 0.10]
&= 0.08 + 0.3 \times \frac{0.2}{0.3} \times (0.10 - 0.06) \\
&= 0.08 + 0.3 \times \tfrac{2}{3} \times 0.04 \\
&= 0.08 + 0.008 = 0.088.
\end{aligned}
$$

**Step 3**: Financial interpretation. When Stock B has a 10% return (above its 6% mean), we expect Stock A to have an 8.8% return (above its 8% mean). The positive correlation means good performance in Stock B is associated with good performance in Stock A.

**Worked Example 4.3c**: Conditional Expectation with Three States

Consider a market with three possible states:
- State 1 (Recession): $\mathbb P = 0.2$, stock return $= -5\\%$
- State 2 (Normal): $\mathbb P = 0.6$, stock return $= 8\\%$
- State 3 (Boom): $\mathbb P = 0.2$, stock return $= 15\\%$

Let $X$ be the stock return and $Y$ be an indicator of market conditions (1, 2, or 3).

**Goal**: Compute $\mathbb E[X \mid Y]$ for each state.

**Step 1**: Conditional expectations.

$$
\mathbb E[X \mid Y = 1] = -0.05, \qquad \mathbb E[X \mid Y = 2] = 0.08, \qquad \mathbb E[X \mid Y = 3] = 0.15.
$$

**Step 2**: Write as a function of $Y$:

$$
\mathbb E[X \mid Y] = -0.05\\, \mathbf 1_{\\{Y = 1\\}} + 0.08\\, \mathbf 1_{\\{Y = 2\\}} + 0.15\\, \mathbf 1_{\\{Y = 3\\}}.
$$

**Step 3**: Verify the partial averaging property.

$$
\begin{aligned}
\mathbb E\bigl[\mathbb E[X \mid Y]\\, \mathbf 1_{\\{Y = 1\\}}\bigr] &= -0.05 \times 0.2 = -0.01, & \mathbb E\bigl[X\\, \mathbf 1_{\\{Y = 1\\}}\bigr] &= -0.05 \times 0.2 = -0.01 \\;\checkmark, \\
\mathbb E\bigl[\mathbb E[X \mid Y]\\, \mathbf 1_{\\{Y = 2\\}}\bigr] &= 0.08 \times 0.6 = 0.048, & \mathbb E\bigl[X\\, \mathbf 1_{\\{Y = 2\\}}\bigr] &= 0.08 \times 0.6 = 0.048 \\;\checkmark, \\
\mathbb E\bigl[\mathbb E[X \mid Y]\\, \mathbf 1_{\\{Y = 3\\}}\bigr] &= 0.15 \times 0.2 = 0.03, & \mathbb E\bigl[X\\, \mathbf 1_{\\{Y = 3\\}}\bigr] &= 0.15 \times 0.2 = 0.03 \\;\checkmark.
\end{aligned}
$$

**Financial interpretation**: The conditional expectation gives us the expected return for each market state. This is exactly what we need for state-dependent portfolio optimization and risk management.

---

## Section 4.4: Properties of Conditional Expectation (10 pages)

### The Problem (Motivation)

Now that we have a definition of conditional expectation, we need to understand how it behaves. What happens when we combine conditional expectations? How do they interact with other operations? These properties are essential for practical calculations and theoretical developments.

**The questions we face**:
- How do we compute $\mathbb E[aX + bY \mid \mathcal G]$?
- What happens when we condition on nested information sets?
- How do we handle products of random variables?
- What are the connections to independence and correlation?

**The challenge**: We need to develop a calculus of conditional expectations that:
- Provides computational tools for practical problems
- Connects to the geometric intuition of projections
- Handles the technical requirements of measure theory
- Leads to important financial applications

### The Intuition (Before Math)

Think of conditional expectation as a "projection operator" that takes a random variable and projects it onto a subspace. Just as projection operators in linear algebra have nice properties (linearity, idempotency), conditional expectation has similar properties.

**What we're trying to capture**:
- **Linearity**: Projection preserves linear combinations
- **Tower property**: Projecting twice is the same as projecting once to the smaller subspace
- **Taking out what's known**: If we already know something, we can factor it out
- **Independence**: If two things are unrelated, conditioning doesn't change the expectation

**Visual aid**: Imagine projecting a vector onto a plane, then projecting the result onto a line in that plane. The final result is the same as projecting directly onto the line.

### The Mathematics (Formal Treatment)

#### Linearity

**Property**: $\mathbb E[aX + bY \mid \mathcal G] = a\\, \mathbb E[X \mid \mathcal G] + b\\, \mathbb E[Y \mid \mathcal G]$.

**Proof**: We need to show that $a\\, \mathbb E[X \mid \mathcal G] + b\\, \mathbb E[Y \mid \mathcal G]$ satisfies the definition of conditional expectation. For any $A \in \mathcal G$:

$$
\begin{aligned}
\mathbb E\bigl[(a\\, \mathbb E[X \mid \mathcal G] + b\\, \mathbb E[Y \mid \mathcal G])\\, \mathbf 1_A\bigr]
&= a\\, \mathbb E\bigl[\mathbb E[X \mid \mathcal G]\\, \mathbf 1_A\bigr] + b\\, \mathbb E\bigl[\mathbb E[Y \mid \mathcal G]\\, \mathbf 1_A\bigr] \\
&= a\\, \mathbb E[X\\, \mathbf 1_A] + b\\, \mathbb E[Y\\, \mathbf 1_A] \\
&= \mathbb E\bigl[(aX + bY)\\, \mathbf 1_A\bigr].
\end{aligned}
$$

**Why this matters**: We can compute conditional expectations of linear combinations by computing them separately and combining.

#### Tower Property

**Property**: If $\mathcal G_1 \subseteq \mathcal G_2 \subseteq \mathcal F$, then

$$
\mathbb E\bigl[\mathbb E[X \mid \mathcal G_2] \\,\big|\\, \mathcal G_1\bigr] = \mathbb E[X \mid \mathcal G_1].
$$

**Also**: $\mathbb E\bigl[\mathbb E[X \mid \mathcal G]\bigr] = \mathbb E[X]$ (the "law of iterated expectations").

**Why is this called the "Tower Property"?**

Think of information as layers in a tower:
- **Bottom layer ($\mathcal G_1$)**: Limited information (e.g., today's stock price)
- **Middle layer ($\mathcal G_2$)**: More information (e.g., today's price + trading volume + news)
- **Top layer ($\mathcal F$)**: Complete information (everything)

The tower property says: If you're standing at the middle layer and look down to the bottom layer, you see the same expected value as if you looked all the way down from the top. The intermediate step doesn't add anything when you ultimately condition on less information.

**Proof using $L^2$ projection (when $X \in L^2$)**:
- $\mathbb E[X \mid \mathcal G_2]$ is the projection of $X$ onto $L^2(\Omega, \mathcal G_2, \mathbb P)$ (the "middle floor")
- $\mathbb E\bigl[\mathbb E[X \mid \mathcal G_2] \\,\big|\\, \mathcal G_1\bigr]$ is the projection of $\mathbb E[X \mid \mathcal G_2]$ onto $L^2(\Omega, \mathcal G_1, \mathbb P)$ (the "bottom floor")
- Since $L^2(\Omega, \mathcal G_1, \mathbb P) \subseteq L^2(\Omega, \mathcal G_2, \mathbb P)$, projecting twice is the same as projecting once directly to the smaller subspace
- It's like projecting onto a plane, then onto a line in that plane — you get the same result as projecting directly onto the line

**Financial interpretation**: Information never decreases, but future expectations average out. If we first condition on detailed information ($\mathcal G_2$), then condition on less information ($\mathcal G_1$), we get the same result as conditioning directly on the less information. Any extra detail in $\mathcal G_2$ that's not in $\mathcal G_1$ averages out.

**Practical example**:

$$
\mathbb E\Bigl[\mathbb E\bigl[S_{t+1} \\,\big|\\, \mathcal F_t\bigr] \\,\Big|\\, \sigma(S_t)\Bigr] = \mathbb E\bigl[S_{t+1} \\,\big|\\, \sigma(S_t)\bigr].
$$

This says: the expected future price, given all today's information, averaged over what we know today (just $S_t$), equals the expected future price given only today's price.

#### Taking Out What's Known

**Property**: If $Y$ is $\mathcal G$-measurable, then $\mathbb E[XY \mid \mathcal G] = Y \cdot \mathbb E[X \mid \mathcal G]$.

**Why is this called "Taking Out What's Known"?**

This property says: If you already know $Y$ (because it's $\mathcal G$-measurable), you can factor it out of the conditional expectation. It's like saying "the expected value of $Y$ times something uncertain, given you know $Y$, equals $Y$ times the expected value of the uncertain thing."

**Analogy**: Imagine you're computing the expected cost of buying $X$ apples at $Y$ dollars per apple. If you already know the price $Y$, then:
- Expected cost = $Y \times$ (expected number of apples)
- Not: (expected value of price times apples)

**Proof**: We need to show that $Y \cdot \mathbb E[X \mid \mathcal G]$ satisfies the definition of conditional expectation for $XY$. For any $A \in \mathcal G$:

$$
\mathbb E\bigl[(Y \cdot \mathbb E[X \mid \mathcal G])\\, \mathbf 1_A\bigr] = \mathbb E\bigl[(Y \cdot \mathbf 1_A) \cdot \mathbb E[X \mid \mathcal G]\bigr].
$$

Since $Y \cdot \mathbf 1_A$ is $\mathcal G$-measurable, we can apply the partial averaging property with test function $Z = Y \cdot \mathbf 1_A$:

$$
\mathbb E\bigl[(Y \cdot \mathbf 1_A) \cdot \mathbb E[X \mid \mathcal G]\bigr] = \mathbb E[(Y \cdot \mathbf 1_A) \cdot X] = \mathbb E[XY \cdot \mathbf 1_A]. \quad\checkmark
$$

**Intuition**: If we already know $Y$ (it's determined by information in $\mathcal G$), we can factor it out of the conditional expectation. Only the unknown part $X$ needs to be averaged.

**Practical examples**:
- $\mathbb E\bigl[S_t \cdot D \\,\big|\\, \sigma(S_t)\bigr] = S_t \cdot \mathbb E\bigl[D \\,\big|\\, \sigma(S_t)\bigr]$ where $D$ is a future dividend
- $\mathbb E[Q \cdot R \mid \sigma(Q)] = Q \cdot \mathbb E[R \mid \sigma(Q)]$ where $Q$ is position size and $R$ is the asset return
- $\mathbb E[N \cdot X \mid \sigma(N)] = N \cdot \mathbb E[X \mid \sigma(N)]$ where $N$ is a known quantity

**Financial interpretation**: If your position size is known, the expected P&L is your position size times the expected return. You don't take expectation over the position size because you already know it.

<a id="section-44-independence"></a>
#### Independence

> **Notation caveat**: in §4.2 we used $X \perp Y$ for $L^2$-**orthogonality** ($\mathbb E[XY] = 0$). Here $\perp$ is being used in the **independence** sense — that is, $X$ is probabilistically independent of every event in $\mathcal G$, hence $\mathbb E[XY] = \mathbb E[X]\\, \mathbb E[Y]$ for all $\mathcal G$-measurable bounded $Y$. The two notions agree on centered variables but differ in general; we use the same symbol because the surrounding text disambiguates.

**Property**: If $X$ is independent of $\mathcal G$, then $\mathbb E[X \mid \mathcal G] = \mathbb E[X]$.

**Proof**: We need to show that $\mathbb E[X]$ satisfies the definition of conditional expectation. For any $A \in \mathcal G$:

$$
\mathbb E\bigl[\mathbb E[X] \cdot \mathbf 1_A\bigr] = \mathbb E[X] \cdot \mathbb E[\mathbf 1_A] = \mathbb E[X] \cdot \mathbb P(A).
$$

Since $X$ is independent of $\mathcal G$, in particular $X$ is independent of $\mathbf 1_A$ (which is $\mathcal G$-measurable), so

$$
\mathbb E[X \cdot \mathbf 1_A] = \mathbb E[X] \cdot \mathbb E[\mathbf 1_A] = \mathbb E[X] \cdot \mathbb P(A). \quad\checkmark
$$

**Intuition**: If $X$ is independent of the information in $\mathcal G$, then knowing $\mathcal G$ doesn't help us predict $X$.

**Practical example**: $\mathbb E\bigl[\xi \\,\big|\\, \sigma(S_t)\bigr] = \mathbb E[\xi]$ when $\xi$ is an independent random shock (e.g., next period's idiosyncratic innovation).

#### Conditional Jensen's Inequality

**Property**: If $f$ is convex and $X$, $f(X)$ are integrable, then

$$
\mathbb E[f(X) \mid \mathcal G] \ge f\bigl(\mathbb E[X \mid \mathcal G]\bigr).
$$

**Proof (idea)**: View conditional expectation as "take expectation inside each information set". For each $\omega$, we can consider the conditional law of $X$ given $\mathcal G$; applying Jensen inside that conditional world gives $f\bigl(\mathbb E[X \mid \mathcal G]\bigr) \le \mathbb E[f(X) \mid \mathcal G]$ (a.s.).

**Application to option pricing**: For a call option with convex payoff $f(S) = \max(S - K, 0)$:

$$
\mathbb E\bigl[\max(S - K, 0) \\,\big|\\, \mathcal G\bigr] \ge \max\bigl(\mathbb E[S \mid \mathcal G] - K,\\, 0\bigr).
$$

This is a lower bound on the **conditional expected payoff**, not directly on the option price (the price involves discounting under a specific pricing measure). Combining it with risk-neutral pricing gives the standard no-arbitrage lower bound for a European call, $\max\bigl(S_t - K\\, e^{-r(T-t)},\\, 0\bigr)$ — i.e., the *discounted-strike* intrinsic value, not the undiscounted intrinsic value. See Ch 15 for the precise risk-neutral statement.

#### Monotonicity

**Property**: If $X \le Y$, then $\mathbb E[X \mid \mathcal G] \le \mathbb E[Y \mid \mathcal G]$.

**Proof**: This follows from the monotonicity of expectation and the definition of conditional expectation.

**Intuition**: Better random variables should have better conditional expectations.

### Examples - Computing Conditionals

**Worked Example 4.4**: Discrete Case via Conditional Distribution

Consider two stocks A and B. Let $X$ be the return on stock A, and let $Y$ be the return on stock B. The joint distribution is
- $\mathbb P(X = 0.1, Y = 0.05) = 0.3$
- $\mathbb P(X = 0.1, Y = 0.15) = 0.2$
- $\mathbb P(X = 0.2, Y = 0.05) = 0.1$
- $\mathbb P(X = 0.2, Y = 0.15) = 0.4$

**Goal**: Compute $\mathbb E[X \mid Y = 0.05]$.

**Step 1**: Find $\mathbb P(Y = 0.05) = 0.3 + 0.1 = 0.4$.

**Step 2**: Find $\mathbb P(X = 0.1 \mid Y = 0.05) = \dfrac{0.3}{0.4} = 0.75$.

**Step 3**: Find $\mathbb P(X = 0.2 \mid Y = 0.05) = \dfrac{0.1}{0.4} = 0.25$.

**Step 4**: Compute the conditional expectation.

$$
\mathbb E[X \mid Y = 0.05] = 0.1 \times 0.75 + 0.2 \times 0.25 = 0.075 + 0.05 = 0.125.
$$

**Financial interpretation**: When stock B has a return of 5%, the expected return on stock A is 12.5%.

**Worked Example 4.4b**: Continuous Case with Joint Normal Distribution

Consider two random variables $X$ and $Y$ with joint normal distribution:
- $X \sim N(\mu_X, \sigma_X^2)$
- $Y \sim N(\mu_Y, \sigma_Y^2)$
- $\mathrm{Cov}(X, Y) = \rho\\, \sigma_X\\, \sigma_Y$

**Goal**: Compute $\mathbb E[X \mid Y = y]$.

**Step 1**: Use the formula for conditional expectation in the joint normal:

$$
\mathbb E[X \mid Y = y] = \mu_X + \rho\\, \frac{\sigma_X}{\sigma_Y}\\, (y - \mu_Y).
$$

**Step 2**: Interpret the formula.
- **Base level**: $\mu_X$ (unconditional mean of $X$)
- **Adjustment**: $\rho\\, (\sigma_X/\sigma_Y)\\, (y - \mu_Y)$ (adjustment based on $Y$ being above/below its mean)
- **Correlation effect**: $\rho$ determines how much $Y$ affects $X$
- **Scale effect**: $\sigma_X / \sigma_Y$ adjusts for different scales

**Step 3**: Special cases.

$$
\begin{aligned}
\rho = 0 &: \mathbb E[X \mid Y = y] = \mu_X \quad\text{(independence)}, \\
\rho = 1 &: \mathbb E[X \mid Y = y] = \mu_X + \frac{\sigma_X}{\sigma_Y}\\, (y - \mu_Y) \quad\text{(perfect positive correlation)}, \\
\rho = -1 &: \mathbb E[X \mid Y = y] = \mu_X - \frac{\sigma_X}{\sigma_Y}\\, (y - \mu_Y) \quad\text{(perfect negative correlation)}.
\end{aligned}
$$

**Financial interpretation**: This is the foundation for regression analysis and portfolio theory. The conditional expectation gives us the "best" prediction of $X$ given $Y$, with the correlation determining how much $Y$ helps us predict $X$.

**Worked Example 4.4c**: Tower Property Application

Consider a two-period stock price process (three time points $S_0, S_1, S_2$):
- $S_0 = \mathrm{USD}\\, 100$ (known)
- $S_1$ can be $\mathrm{USD}\\, 90$ or $\mathrm{USD}\\, 110$ with equal probability
- If $S_1 = \mathrm{USD}\\, 90$, then $S_2$ can be $\mathrm{USD}\\, 85$ or $\mathrm{USD}\\, 95$ with equal probability
- If $S_1 = \mathrm{USD}\\, 110$, then $S_2$ can be $\mathrm{USD}\\, 105$ or $\mathrm{USD}\\, 115$ with equal probability

Let $\mathcal F_1 = \sigma(S_1)$ and $\mathcal F_2 = \sigma(S_1, S_2)$.

**Goal**: Verify the tower property $\mathbb E\bigl[\mathbb E[S_2 \mid \mathcal F_2] \\,\big|\\, \mathcal F_1\bigr] = \mathbb E[S_2 \mid \mathcal F_1]$.

**Step 1**: Compute $\mathbb E[S_2 \mid \mathcal F_2]$. Since $\mathcal F_2$ contains complete information about $S_2$: $\mathbb E[S_2 \mid \mathcal F_2] = S_2$.

**Step 2**: Compute $\mathbb E[S_2 \mid \mathcal F_1]$.

$$
\begin{aligned}
\mathbb E[S_2 \mid S_1 = 90] &= 0.5 \times 85 + 0.5 \times 95 = 90, \\
\mathbb E[S_2 \mid S_1 = 110] &= 0.5 \times 105 + 0.5 \times 115 = 110.
\end{aligned}
$$

So $\mathbb E[S_2 \mid \mathcal F_1] = 90\\, \mathbf 1_{\\{S_1 = 90\\}} + 110\\, \mathbf 1_{\\{S_1 = 110\\}}$.

**Step 3**: Apply the tower property.

$$
\mathbb E\bigl[\mathbb E[S_2 \mid \mathcal F_2] \\,\big|\\, \mathcal F_1\bigr] = \mathbb E[S_2 \mid \mathcal F_1] = 90\\, \mathbf 1_{\\{S_1 = 90\\}} + 110\\, \mathbf 1_{\\{S_1 = 110\\}}.
$$

**Step 4**: Verify. Both sides give the same result: the expected value of $S_2$ given only $S_1$.

**Financial interpretation**: The tower property says that if we first condition on complete information ($\mathcal F_2$) and then condition on partial information ($\mathcal F_1$), we get the same result as conditioning directly on partial information. This is intuitive — we can't gain information by first using more information and then throwing some away.

**Worked Example 4.4d**: Taking Out What's Known

Consider a portfolio with:
- Number of shares: $N = 100$ (known at time $0$)
- Stock price: $S_1$ (random, unknown at time $0$)
- Portfolio value: $V_1 = N \cdot S_1$

Let $\mathcal F_1 = \sigma(S_1)$ (we know the stock price).

**Goal**: Compute $\mathbb E[V_1 \mid \mathcal F_1]$ using the "taking out what's known" property.

**Step 1**: Apply the property. Since $N$ is deterministic (hence $\mathcal F_1$-measurable), we can factor it out:

$$
\mathbb E[V_1 \mid \mathcal F_1] = \mathbb E[N \cdot S_1 \mid \mathcal F_1] = N \cdot \mathbb E[S_1 \mid \mathcal F_1].
$$

**Step 2**: Since $S_1$ is $\mathcal F_1$-measurable, $\mathbb E[S_1 \mid \mathcal F_1] = S_1$.

**Step 3**: Final result.

$$
\mathbb E[V_1 \mid \mathcal F_1] = N \cdot S_1 = V_1.
$$

**Financial interpretation**: If we know the stock price $S_1$, then we know the portfolio value $V_1$ exactly. The conditional expectation of a known quantity is just the quantity itself.

**Worked Example 4.4e**: Independence Property

Consider two independent random variables:
- $X$: Stock A return (independent of market conditions)
- $Y$: Market indicator (1 = good, 2 = bad)

Suppose:
- $\mathbb P(Y = 1) = 0.6$, $\mathbb P(Y = 2) = 0.4$
- $X \sim N(0.08, 0.04)$, independent of $Y$

**Goal**: Show that $\mathbb E[X \mid Y] = \mathbb E[X]$.

**Step 1**: Since $X \perp Y$ (independence sense), $\mathbb E[X \mid Y] = \mathbb E[X]$.

**Step 2**: Compute $\mathbb E[X] = 0.08$.

**Step 3**: Verify for each value of $Y$:

$$
\mathbb E[X \mid Y = 1] = \mathbb E[X] = 0.08, \qquad \mathbb E[X \mid Y = 2] = \mathbb E[X] = 0.08.
$$

**Financial interpretation**: Since Stock A's return is independent of market conditions, knowing the market condition doesn't help us predict Stock A's return. The conditional expectation equals the unconditional expectation.

---

<a id="section-45-conditional-variance"></a>
<a id="section-4-5-conditional-variance-and-higher-moments-5-pages"></a>
<a id="section-4-5-conditional-variance-and-higher-moments"></a>
## Section 4.5: Conditional Variance and Higher Moments (5 pages)

### The Problem (Motivation)

In finance, we often need to understand not just the expected value, but also the risk. Given partial information, what's the variance of our prediction? How do we decompose total risk into systematic and idiosyncratic components?

**The questions we face**:
- Given today's information, what's the variance of tomorrow's return?
- How do we decompose portfolio risk into different sources?
- What's the relationship between conditional and unconditional variance?
- How do we measure the "uncertainty" in our predictions?

**The challenge**: We need to extend our framework to handle:
- Conditional variance and higher moments
- Risk decomposition formulas
- Connections to portfolio theory and risk management
- Applications to volatility modeling

### The Intuition (Before Math)

Think of conditional variance as measuring the "uncertainty" in our prediction. Even after we've made the best possible prediction using available information, there's still some uncertainty left. The conditional variance measures this remaining uncertainty.

**What we're trying to capture**:
- **Remaining risk**: The risk that can't be eliminated by using available information
- **Risk decomposition**: How total risk breaks down into predictable and unpredictable components
- **Information value**: How much risk reduction we get from additional information
- **Prediction quality**: How good our predictions are in terms of uncertainty

**Visual aid**: Imagine trying to predict tomorrow's weather. Even if you know today's weather, there's still some uncertainty. The conditional variance measures this remaining uncertainty.

### The Mathematics (Formal Treatment)

#### Definition

**Conditional variance**:

$$
\mathrm{Var}(X \mid \mathcal G) = \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])^2 \mid \mathcal G\bigr].
$$

**Alternative form**:

$$
\mathrm{Var}(X \mid \mathcal G) = \mathbb E[X^2 \mid \mathcal G] - (\mathbb E[X \mid \mathcal G])^2.
$$

**Why this definition makes sense**:
- **Measures prediction error**: It's the expected squared error of our best prediction
- **Conditional on information**: It only depends on information in $\mathcal G$
- **Remaining uncertainty**: It measures the uncertainty that can't be eliminated by $\mathcal G$

#### Law of Total Variance

**Theorem**:

$$
\mathrm{Var}(X) = \mathbb E\bigl[\mathrm{Var}(X \mid \mathcal G)\bigr] + \mathrm{Var}\bigl(\mathbb E[X \mid \mathcal G]\bigr).
$$

**What does this say in plain English?**

Total variance = average "within-information" variance + "between-information" variance.

This fundamental decomposition breaks total variance into two parts:
1. **Residual uncertainty after conditioning on $\mathcal G$**: the part that remains even after you use all information in $\mathcal G$.
2. **Variability of the conditional mean**: the part that comes from $\mathbb E[X \mid \mathcal G]$ changing as the information $\mathcal G$ changes.

**Proof**: Start with $\mathrm{Var}(X) = \mathbb E\bigl[(X - \mathbb E[X])^2\bigr]$, add and subtract the conditional expectation, and expand:

$$
\begin{aligned}
\mathrm{Var}(X)
&= \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G] + \mathbb E[X \mid \mathcal G] - \mathbb E[X])^2\bigr] \\
&= \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])^2\bigr] + \mathbb E\bigl[(\mathbb E[X \mid \mathcal G] - \mathbb E[X])^2\bigr] \\
&\quad + 2\\, \mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])(\mathbb E[X \mid \mathcal G] - \mathbb E[X])\bigr].
\end{aligned}
$$

**Key insight**: The cross term is zero. Why? Because $X - \mathbb E[X \mid \mathcal G]$ is orthogonal to $\mathbb E[X \mid \mathcal G] - \mathbb E[X]$ in $L^2$ — the prediction error is uncorrelated with the prediction itself. To see this, apply the tower property and pull out the $\mathcal G$-measurable factor:

$$
\begin{aligned}
\mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])(\mathbb E[X \mid \mathcal G] - \mathbb E[X])\bigr]
&= \mathbb E\Bigl[\mathbb E\bigl[(X - \mathbb E[X \mid \mathcal G])(\mathbb E[X \mid \mathcal G] - \mathbb E[X]) \\,\big|\\, \mathcal G\bigr]\Bigr] \\
&= \mathbb E\Bigl[(\mathbb E[X \mid \mathcal G] - \mathbb E[X])\\, \mathbb E\bigl[X - \mathbb E[X \mid \mathcal G] \\,\big|\\, \mathcal G\bigr]\Bigr] \\
&= 0,
\end{aligned}
$$

since $\mathbb E[X - \mathbb E[X \mid \mathcal G] \mid \mathcal G] = \mathbb E[X \mid \mathcal G] - \mathbb E[X \mid \mathcal G] = 0$. Therefore

$$
\boxed{\mathrm{Var}(X) = \mathbb E\bigl[\mathrm{Var}(X \mid \mathcal G)\bigr] + \mathrm{Var}\bigl(\mathbb E[X \mid \mathcal G]\bigr).}
$$

**Interpretation of each term**:
- $\mathbb E\bigl[\mathrm{Var}(X \mid \mathcal G)\bigr]$: Average remaining uncertainty after using information $\mathcal G$.
  - Think "within-information-set" variance (unexplained variance given $\mathcal G$)
  - In prediction language (with squared-error loss): this is the **irreducible mean-square error** when you restrict yourself to $\mathcal G$-measurable predictors
  - In a **factor model** setting where $\mathcal G = \sigma(\text{market factors})$, this corresponds to **residual / idiosyncratic variance** relative to those factors

- $\mathrm{Var}\bigl(\mathbb E[X \mid \mathcal G]\bigr)$: Variability in our predictions due to different realizations of $\mathcal G$.
  - Think "between-information-set" variance (variance explained by $\mathcal G$)
  - In a factor model setting, this is the **factor-driven / systematic** component: it exists because common factors move many assets together

**A key caution**: "systematic vs idiosyncratic" is not intrinsic to $X$ alone — it depends on what you decide to put into $\mathcal G$ (which factors/information you treat as "systematic").

**Financial example**: For a stock return:
- Total risk = residual uncertainty given market factors + variability explained by market factors
- In large portfolios, the residual/idiosyncratic component is often reducible via diversification **if** residuals are weakly correlated; the factor-driven component is not diversified away (you reduce it by changing/hedging factor exposures)

#### Conditional Covariance

**Definition**:

$$
\mathrm{Cov}(X, Y \mid \mathcal G) = \mathbb E[XY \mid \mathcal G] - \mathbb E[X \mid \mathcal G]\\, \mathbb E[Y \mid \mathcal G].
$$

**Properties**:
- **Symmetry**: $\mathrm{Cov}(X, Y \mid \mathcal G) = \mathrm{Cov}(Y, X \mid \mathcal G)$
- **Linearity**: $\mathrm{Cov}(aX + bY, Z \mid \mathcal G) = a\\, \mathrm{Cov}(X, Z \mid \mathcal G) + b\\, \mathrm{Cov}(Y, Z \mid \mathcal G)$
- **Independence**: If $X \perp Y$ given $\mathcal G$, then $\mathrm{Cov}(X, Y \mid \mathcal G) = 0$

### Financial Applications

#### Volatility Clustering (GARCH Preview)

**The problem**: In financial markets, volatility tends to cluster. High volatility periods are followed by high volatility periods, and low volatility periods are followed by low volatility periods.

**The solution**: Use conditional variance to model this:

$$
\mathrm{Var}(r_t \mid \mathcal F_{t-1}) = \sigma_t^2.
$$

**GARCH(1,1) model**:

$$
\sigma_t^2 = \omega + \alpha\\, \varepsilon_{t-1}^2 + \beta\\, \sigma_{t-1}^2.
$$

- $\omega$: Base volatility level
- $\alpha$: Impact of recent shocks
- $\beta$: Persistence of volatility

**Why this works**: The conditional variance depends on past information, allowing for volatility clustering.

#### Portfolio Variance Decomposition

**The problem**: How do we decompose portfolio risk into different sources?

**The solution**: Apply the law of total variance with $\mathcal F$ = market-factor information:

$$
\mathrm{Var}(R_p) = \mathbb E\bigl[\mathrm{Var}(R_p \mid \mathcal F)\bigr] + \mathrm{Var}\bigl(\mathbb E[R_p \mid \mathcal F]\bigr).
$$

**Interpretation**:
- $\mathbb E\bigl[\mathrm{Var}(R_p \mid \mathcal F)\bigr]$: residual variance **after** accounting for the market factors (often called idiosyncratic/residual risk **relative to those factors**)
- $\mathrm{Var}\bigl(\mathbb E[R_p \mid \mathcal F]\bigr)$: factor-driven variance (systematic risk with respect to the chosen factor set)

**Practical application**: This decomposition helps us understand how much risk comes from market factors versus company-specific factors.

#### Risk Attribution

**The problem**: How do we attribute risk to different sources in a portfolio?

**A first-pass diagnostic** (one-factor explanatory power, not a true additive attribution):

$$
\mathrm{ExplanatoryPower}_i = \frac{\mathrm{Var}\bigl(\mathbb E[R_p \mid F_i]\bigr)}{\mathrm{Var}(R_p)}.
$$

This is the fraction of portfolio variance "explained" by $F_i$ alone via the law of total variance — i.e., the $R^2$ from regressing the portfolio return on that single factor. It tells you how much information $F_i$ carries about the portfolio, but it is **not** a genuine variance decomposition: with multiple correlated factors the per-factor $R^2$'s do not sum to $1$, and the same variance is double-counted across overlapping factors.

**For genuine additive attribution** (component VaR / Euler decomposition), see Ch 28 (Portfolio Risk & Scenario Engine), §28.3 "Risk Attribution Analysis". Standard schemes start from a multi-factor model $R_p = \beta \cdot F + \varepsilon$ and split $\mathrm{Var}(R_p) = \beta' \Sigma \beta + \mathrm{Var}(\varepsilon)$, then allocate the systematic term as $\mathrm{RC}_i = \beta_i\\, (\Sigma \beta)_i / \mathrm{Var}(R_p)$, which **does** sum to $1$ by Euler's theorem.

### Example (Concrete Application)

**Worked Example 4.5**: Conditional Variance in a Two-Period Model

Consider a stock that can go up or down each period. Let $X$ be the total return over two periods, and let $Y$ be the return in the first period.

**Setup**:
- $\mathbb P(Y = 0.1) = 0.6$, $\mathbb P(Y = -0.05) = 0.4$
- $X \mid Y = 0.1 \sim N(0.2, 0.01)$
- $X \mid Y = -0.05 \sim N(-0.1, 0.04)$

**Goal**: Compute $\mathrm{Var}(X)$ using the law of total variance.

**Step 1**: $\mathbb E[X \mid Y = 0.1] = 0.2$ and $\mathbb E[X \mid Y = -0.05] = -0.1$.

**Step 2**: $\mathrm{Var}(X \mid Y = 0.1) = 0.01$ and $\mathrm{Var}(X \mid Y = -0.05) = 0.04$.

**Step 3**: $\mathbb E[\mathrm{Var}(X \mid Y)] = 0.6 \times 0.01 + 0.4 \times 0.04 = 0.022$.

**Step 4**: $\mathbb E[X] = 0.6 \times 0.2 + 0.4 \times (-0.1) = 0.08$.

**Step 5**: Variance of the conditional mean:

$$
\mathrm{Var}(\mathbb E[X \mid Y]) = 0.6 \times (0.2 - 0.08)^2 + 0.4 \times (-0.1 - 0.08)^2 = 0.00864 + 0.01296 = 0.0216.
$$

**Step 6**: Apply the law of total variance:

$$
\mathrm{Var}(X) = \mathbb E[\mathrm{Var}(X \mid Y)] + \mathrm{Var}(\mathbb E[X \mid Y]) = 0.022 + 0.0216 = 0.0436.
$$

**Financial interpretation**:
- **Total variance**: 0.0436 (total risk of the two-period return)
- $\mathbb E[\mathrm{Var}(X \mid Y)] = 0.022$ (average remaining uncertainty about the two-period return after observing the first-period return)
- $\mathrm{Var}(\mathbb E[X \mid Y]) = 0.0216$ (risk "explained" by the first-period return: the conditional mean varies across different values of $Y$)

**Risk management insight**: About half the total risk comes from the variability in the first-period return, and half comes from the remaining uncertainty after observing it.

**Worked Example 4.5b**: Conditional Variance in GARCH Model

Consider a GARCH(1,1) model for stock returns:

$$
r_t = \mu + \varepsilon_t, \quad \varepsilon_t \mid \mathcal F_{t-1} \sim N(0, \sigma_t^2), \quad \sigma_t^2 = \omega + \alpha\\, \varepsilon_{t-1}^2 + \beta\\, \sigma_{t-1}^2,
$$

with parameters $\omega = 0.0001$, $\alpha = 0.05$, $\beta = 0.9$.

**Goal**: Compute $\mathrm{Var}(r_t \mid \mathcal F_{t-1})$ and show how it depends on past information.

**Step 1**: Identify the conditional variance:

$$
\mathrm{Var}(r_t \mid \mathcal F_{t-1}) = \mathrm{Var}(\mu + \varepsilon_t \mid \mathcal F_{t-1}) = \mathrm{Var}(\varepsilon_t \mid \mathcal F_{t-1}) = \sigma_t^2.
$$

**Step 2**: Plug parameters into the GARCH equation: $\sigma_t^2 = 0.0001 + 0.05\\, \varepsilon_{t-1}^2 + 0.9\\, \sigma_{t-1}^2$.

**Step 3**: Interpret the components.
- $\omega = 0.0001$: Constant term in the **variance** equation (units: daily variance, not volatility); long-run variance is $\omega / (1 - \alpha - \beta) = 0.0001 / 0.05 = 0.002$, i.e., long-run daily volatility $\approx 4.47\\%$.
- $\alpha\\, \varepsilon_{t-1}^2$: Impact of yesterday's shock ($\alpha = 5\\%$ — fraction of squared shock that feeds into today's variance)
- $\beta\\, \sigma_{t-1}^2$: Persistence of yesterday's variance ($\beta = 90\\%$ — autoregressive weight on prior conditional variance)

**Step 4**: Example calculation. If yesterday $\varepsilon_{t-1} = 0.02$ (2% shock) and $\sigma_{t-1}^2 = 0.0004$ (2% volatility), then

$$
\sigma_t^2 = 0.0001 + 0.05 \times 0.0004 + 0.9 \times 0.0004 = 0.00048.
$$

**Financial interpretation**: The conditional variance depends on both the magnitude of yesterday's shock and yesterday's volatility level. This captures the "volatility clustering" phenomenon where high volatility periods tend to be followed by high volatility periods.

**Worked Example 4.5c**: Portfolio Risk Decomposition

Consider a portfolio with two assets: Asset A (60% weight, return $R_A$) and Asset B (40% weight, return $R_B$), so $R_p = 0.6 R_A + 0.4 R_B$. Given information $\mathcal F$ about market factors, decompose portfolio risk.

**Step 1**: Apply law of total variance: $\mathrm{Var}(R_p) = \mathbb E[\mathrm{Var}(R_p \mid \mathcal F)] + \mathrm{Var}(\mathbb E[R_p \mid \mathcal F])$.

**Step 2**: Conditional expectation: $\mathbb E[R_p \mid \mathcal F] = 0.6\\, \mathbb E[R_A \mid \mathcal F] + 0.4\\, \mathbb E[R_B \mid \mathcal F]$.

**Step 3**: Conditional variance:

$$
\mathrm{Var}(R_p \mid \mathcal F) = 0.6^2\\, \mathrm{Var}(R_A \mid \mathcal F) + 0.4^2\\, \mathrm{Var}(R_B \mid \mathcal F) + 2 \times 0.6 \times 0.4 \times \mathrm{Cov}(R_A, R_B \mid \mathcal F).
$$

**Step 4**: Risk decomposition.
- $\mathbb E[\mathrm{Var}(R_p \mid \mathcal F)]$: residual variance after conditioning on the factors in $\mathcal F$ (often called idiosyncratic/residual risk **relative to those factors**)
- $\mathrm{Var}(\mathbb E[R_p \mid \mathcal F])$: factor-driven variance (systematic risk with respect to the chosen factor set)

**Financial interpretation**:
- **Residual/idiosyncratic**: risk not explained by the chosen market factors (in large portfolios, this is often the component diversification reduces if residuals are weakly correlated)
- **Systematic**: risk coming from common factor moves (not diversified away; you reduce it by changing/hedging factor exposures)

**Worked Example 4.5d**: Conditional Covariance

Consider two stocks with returns $R_A$ and $R_B$, and let $\mathcal F$ represent market information.

**Goal**: Show that $\mathrm{Cov}(R_A, R_B \mid \mathcal F) = \mathbb E[R_A R_B \mid \mathcal F] - \mathbb E[R_A \mid \mathcal F]\\, \mathbb E[R_B \mid \mathcal F]$.

**Step 1**: Definition of conditional covariance:

$$
\mathrm{Cov}(R_A, R_B \mid \mathcal F) = \mathbb E\bigl[(R_A - \mathbb E[R_A \mid \mathcal F])(R_B - \mathbb E[R_B \mid \mathcal F]) \mid \mathcal F\bigr].
$$

**Step 2**: Expand the product (using "taking out what's known", since $\mathbb E[R_A \mid \mathcal F]$ and $\mathbb E[R_B \mid \mathcal F]$ are both $\mathcal F$-measurable):

$$
= \mathbb E[R_A R_B \mid \mathcal F] - \mathbb E[R_A \mid \mathcal F]\\, \mathbb E[R_B \mid \mathcal F] - \mathbb E[R_A \mid \mathcal F]\\, \mathbb E[R_B \mid \mathcal F] + \mathbb E[R_A \mid \mathcal F]\\, \mathbb E[R_B \mid \mathcal F].
$$

**Step 3**: Simplify:

$$
\mathrm{Cov}(R_A, R_B \mid \mathcal F) = \mathbb E[R_A R_B \mid \mathcal F] - \mathbb E[R_A \mid \mathcal F]\\, \mathbb E[R_B \mid \mathcal F].
$$

**Financial interpretation**: The conditional covariance measures how much the returns move together after accounting for the market information. This is crucial for portfolio optimization — we need to know how assets covary given what we know about market conditions.

---

## 📋 Quick Reference Card — Chapter 4: Random Variables & Conditional Expectation

### 🎯 Five Must-Knows

1. **Random Variable**: Measurable function $X: \Omega \to \mathbb{R}$, i.e., $X^{-1}(B) \in \mathcal F$ for all Borel sets $B$  
   Bridges probability space to real line; enables computing expectations → See [Ch 3 (Measure Theory)](ch03_measure_theory_probability_spaces.md) for the formal RV definition; this chapter (§4.1) builds on it via expectation

2. **Conditional Expectation**: For $X\in L^{1}$, $\mathbb E[X\mid\mathcal G]$ is the (a.s.-unique) $\mathcal G$-measurable r.v. matching $X$ on averages over $\mathcal G$; if $X\in L^{2}$ it is the $L^{2}$ projection (MMSE predictor)  
   Optimal predictor given information $\mathcal G$; foundation for martingales and filtering → See [§4.3](#section-43-conditional-expectation)

3. **Tower Property**: $\mathbb E[\mathbb E[X | \mathcal G] | \mathcal H] = \mathbb E[X | \mathcal H]$ when $\mathcal H \subseteq \mathcal G$  
   Iterated conditioning collapses to coarser information; key for martingale proofs → See [§4.3](#section-43-conditional-expectation)

4. **Independence**: $X \perp Y$ iff $\mathbb E[f(X)g(Y)] = \mathbb E[f(X)]\mathbb E[g(Y)]$ for all bounded measurable $f, g$  
   Implies $\mathbb E[X \mid Y] = \mathbb E[X]$; simplifies many stochastic calculus derivations → See [§4.4 → Independence subsection](#section-44-independence)

5. **Conditional Variance**: $\mathrm{Var}(X) = \mathbb E[\mathrm{Var}(X \mid \mathcal G)] + \mathrm{Var}(\mathbb E[X \mid \mathcal G])$  
   Decomposes total variance into explained and unexplained components → See [§4.5](#section-45-conditional-variance)

---

### ⚠️ Three Common Pitfalls

1. **Confusing $\mathbb E[X | Y]$ and $\mathbb E[X | Y=y]$**: First is a random variable, second is a number  
   → **Fix**: $\mathbb E[X | Y]$ is $\mathcal G$-measurable r.v.; $\mathbb E[X | Y=y]$ is conditional on specific value

2. **Assuming $\mathbb E[XY | \mathcal G] = \mathbb E[X | \mathcal G]\mathbb E[Y | \mathcal G]$**: Only true if $Y$ is $\mathcal G$-measurable  
   → **Fix**: Use "taking out what is known": If $Y \in \mathcal G$, then $\mathbb E[XY | \mathcal G] = Y \cdot \mathbb E[X | \mathcal G]$

3. **Forgetting measurability**: $\mathbb E[X | \mathcal G]$ must be $\mathcal G$-measurable by definition  
   → **Fix**: Verify candidate conditional expectation is measurable w.r.t. conditioning σ-algebra

---

### 💡 Three Interview Questions

1. **What is conditional expectation and why do we need it?**  
   **Answer**: $\mathbb E[X | \mathcal G]$ is the optimal $\mathcal G$-measurable predictor of $X$ (minimizes squared error). It's the "best guess" of $X$ given partial information $\mathcal G$—essential for filtering and option pricing with incomplete information.

2. **State the tower property of conditional expectation.**  
   **Answer**: For σ-algebras $\mathcal H \subseteq \mathcal G$, we have $\mathbb E[\mathbb E[X | \mathcal G] | \mathcal H] = \mathbb E[X | \mathcal H]$. Iterated conditioning collapses to the coarsest information.

3. **How does independence simplify conditional expectations?**  
   **Answer**: If $X \perp \mathcal G$, then $\mathbb E[X | \mathcal G] = \mathbb E[X]$ (constant). Information $\mathcal G$ tells us nothing about $X$, so best predictor is unconditional mean.

---

### ✓ Two Production Checks

1. **Tower Property Verification**: For nested filtrations $\mathcal F_s \subseteq \mathcal F_t$, check $\mathbb E[\mathbb E[X | \mathcal F_t] | \mathcal F_s] = \mathbb E[X | \mathcal F_s]$  
   If violated, filtration structure is incorrect or conditioning is wrong

2. **Independence Test**: For $X \perp Y$, verify $\mathbb E[XY] = \mathbb E[X]\mathbb E[Y]$ empirically  
   Correlation ≠ 0 indicates dependence; test with sample data

---

### 🔗 Related Chapters

- [Ch 5: Filtrations & Information](ch05_filtrations_information_adapted_processes.md) — Formalizes information flow over time
- [Ch 6: Martingales](ch06_martingales_fair_games.md) — Uses conditional expectation to define martingale property
- [Ch 8: Stochastic Integration](ch08_stochastic_integration.md) — Integrand must be adapted (measurable w.r.t. past)

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Lawler, *Stochastic Calculus: An Introduction* — conditional expectation via Radon–Nikodym; $L^{2}$ projection and MMSE characterization.
- *Stochastic Calculus: An Introduction Through Theory and Exercises* — practical checklist for verifying a candidate conditional expectation (measurability + averaging property).
- *Probability and Statistical Inference* — conditional expectation via bounded test functions; conditional variance and the law of total variance decomposition.
- Brandimarte, *Numerical Methods in Finance and Economics* — conditioning/variance decomposition as variance-reduction intuition in Monte Carlo.
- Duffie, *Dynamic Asset Pricing Theory* — conditional expectations under change of measure (density processes), which becomes central later in the book.

---

## Exercises

### Section 4.1: Expectation and Moments

**Exercise 4.1** (Basic Expectation)
A stock has three possible returns: -10%, 5%, or 15% with probabilities 0.2, 0.5, and 0.3 respectively.
(a) Compute the expected return.
(b) Compute the variance and standard deviation.
(c) Compute the third and fourth moments.
(d) Compute the skewness and kurtosis.

**Exercise 4.2** (Portfolio Moments)
Consider a portfolio with two assets:
- Asset A: 60% weight, return R_A ~ N(0.08, 0.04)
- Asset B: 40% weight, return R_B ~ N(0.06, 0.09)
- Correlation between R_A and R_B is 0.3

(a) Compute the portfolio's expected return.
(b) Compute the portfolio's variance.
(c) If R_A and R_B were independent, how would the portfolio variance change?
(d) Compute the portfolio's skewness (assuming joint normality).

**Exercise 4.3** (Moment Generating Functions)
Let X ~ N(μ, σ²).
(a) Find the moment generating function M_X(t).
(b) Use M_X(t) to compute 𝔼[X], 𝔼[X²], and 𝔼[X³].
(c) Verify that Var(X) = 𝔼[X²] - (𝔼[X])².

**Exercise 4.4** (Characteristic Functions)
Let X ~ Exp(λ) (exponential distribution with rate λ).
(a) Find the characteristic function φ_X(t).
(b) Use φ_X(t) to compute 𝔼[X] and Var(X).
(c) Show that if X₁, X₂, ..., Xₙ are independent Exp(λ), then X₁ + X₂ + ... + Xₙ has characteristic function φ_{X₁+X₂+...+Xₙ}(t) = φ_X₁(t) × φ_X₂(t) × ... × φ_Xₙ(t).

**Exercise 4.5** (Option Payoff Expectation)
Consider a call option with strike K = USD 100 on a stock with current price S₀ = USD 95. The stock price at expiration follows S_T ~ LogNormal(μ, σ²) where μ = ln(95) + 0.05×0.25 and σ² = 0.2²×0.25.
(a) Compute 𝔼[max(S_T - K, 0)].
(b) Compute Var(max(S_T - K, 0)).
(c) What is the probability that the option expires in the money?

### Section 4.2: L² Spaces and Hilbert Space Structure

**Exercise 4.6** (L² Space Properties)
Let X and Y be random variables with 𝔼[X²] = 4, 𝔼[Y²] = 9, and 𝔼[XY] = 2.
(a) Compute ⟨X, Y⟩.
(b) Compute ‖X‖ and ‖Y‖.
(c) Compute d(X, Y).
(d) Are X and Y orthogonal? Explain.

**Exercise 4.7** (Projection onto Constants)
Let X be a random variable with 𝔼[X] = μ and Var(X) = σ².
(a) Find the constant c that minimizes 𝔼[(X - c)²].
(b) What is the minimum value of 𝔼[(X - c)²]?
(c) Interpret this result in terms of portfolio theory.

**Exercise 4.8** (Linear Regression in L²)
Let X and Y be random variables with:
- 𝔼[X] = 2, 𝔼[Y] = 3
- Var(X) = 4, Var(Y) = 9
- Cov(X, Y) = 3

(a) Find the best linear predictor of Y using X: Ŷ = aX + b.
(b) Compute the prediction error 𝔼[(Y - Ŷ)²].
(c) What is the correlation between X and Y?

**Exercise 4.9** (Orthogonality and Independence)
Let X and Y be independent random variables with 𝔼[X] = 𝔼[Y] = 0.
(a) Show that X and Y are orthogonal in L².
(b) Give an example where X and Y are orthogonal but not independent (e.g., uncorrelated but with a deterministic functional relationship).
(c) Give an example of independent random variables U, V with 𝔼[U] ≠ 0 or 𝔼[V] ≠ 0 such that U and V are not orthogonal in L² (i.e., 𝔼[UV] ≠ 0), even though their centered versions Ũ = U - 𝔼[U], Ṽ = V - 𝔼[V] are orthogonal.

**Exercise 4.10** (Cauchy-Schwarz Inequality)
Let X and Y be random variables with finite second moments.
(a) Prove the Cauchy-Schwarz inequality: |𝔼[XY]| ≤ √(𝔼[X²]𝔼[Y²]).
(b) When does equality hold?
(c) Use this to show that |Corr(X, Y)| ≤ 1.

### Section 4.3: Conditional Expectation - Definition

**Exercise 4.11** (Discrete Conditional Expectation)
Consider two stocks with joint distribution:
- P(X = 0.05, Y = 0.03) = 0.2
- P(X = 0.05, Y = 0.08) = 0.1
- P(X = 0.12, Y = 0.03) = 0.3
- P(X = 0.12, Y = 0.08) = 0.4

(a) Compute 𝔼[X|Y = 0.03].
(b) Compute 𝔼[X|Y = 0.08].
(c) Write 𝔼[X|Y] as a function of Y.
(d) Verify the partial averaging property.

**Exercise 4.12** (Continuous Conditional Expectation)
Let (X, Y) have joint normal distribution with:
- X ~ N(0.08, 0.04)
- Y ~ N(0.06, 0.09)
- Correlation ρ = 0.5

(a) Compute 𝔼[X|Y = 0.10].
(b) Compute 𝔼[X|Y = 0.02].
(c) Find the conditional variance Var(X|Y = y).
(d) What happens when ρ = 0? When ρ = 1?

**Exercise 4.13** (Special Cases)
Let X be a random variable and consider different σ-algebras:
(a) If 𝒢 = {∅, Ω}, show that 𝔼[X|𝒢] = 𝔼[X].
(b) If 𝒢 = ℱ, show that 𝔼[X|𝒢] = X.
(c) If 𝒢 = σ(Y), explain why 𝔼[X|𝒢] is a function of Y.

**Exercise 4.14** (Best Predictor Property)
Let X be a random variable and 𝒢 a sub-σ-algebra of ℱ.
(a) Show that 𝔼[X|𝒢] minimizes 𝔼[(X - Y)²] over all 𝒢-measurable Y.
(b) What is the minimum value of 𝔼[(X - Y)²]?
(c) Interpret this in terms of prediction error.

**Exercise 4.15** (Partial Averaging Verification)
Let X and Y be random variables with joint distribution as in Exercise 4.11.
(a) Verify that 𝔼[𝔼[X|Y]𝟙_{Y=0.03}] = 𝔼[X𝟙_{Y=0.03}].
(b) Verify that 𝔼[𝔼[X|Y]𝟙_{Y=0.08}] = 𝔼[X𝟙_{Y=0.08}].
(c) Explain why this property is crucial for conditional expectation.

### Section 4.4: Properties of Conditional Expectation

**Exercise 4.16** (Linearity)
Let X and Y be random variables and 𝒢 a sub-σ-algebra.
(a) Show that 𝔼[aX + bY|𝒢] = a𝔼[X|𝒢] + b𝔼[Y|𝒢].
(b) Use this to compute 𝔼[2X - 3Y|𝒢] in terms of 𝔼[X|𝒢] and 𝔼[Y|𝒢].

**Exercise 4.17** (Tower Property)
Let ℱ₁ ⊆ ℱ₂ ⊆ ℱ be nested σ-algebras and X a random variable.
(a) Show that 𝔼[𝔼[X|ℱ₂]|ℱ₁] = 𝔼[X|ℱ₁].
(b) Show that 𝔼[𝔼[X|𝒢]] = 𝔼[X].
(c) Give a financial interpretation of the tower property.

**Exercise 4.18** (Taking Out What's Known)
Let Y be 𝒢-measurable and X any random variable.
(a) Show that 𝔼[XY|𝒢] = Y𝔼[X|𝒢].
(b) If Y is constant, what does this become?
(c) Apply this to compute 𝔼[S₁ × (S₂/S₁)|σ(S₁)] where S₁ and S₂ are stock prices.

**Exercise 4.19** (Independence)
Let X be independent of 𝒢.
(a) Show that 𝔼[X|𝒢] = 𝔼[X].
(b) Give an example where this property is useful in finance.
(c) What does this say about prediction when variables are independent?

**Exercise 4.20** (Monotonicity)
Let X ≤ Y almost surely.
(a) Show that 𝔼[X|𝒢] ≤ 𝔼[Y|𝒢].
(b) Use this to show that if X ≥ 0, then 𝔼[X|𝒢] ≥ 0.
(c) Give a financial interpretation of monotonicity.

### Section 4.5: Conditional Variance and Higher Moments

**Exercise 4.21** (Law of Total Variance)
Let X be a random variable and 𝒢 a sub-σ-algebra.
(a) Prove that Var(X) = 𝔼[Var(X|𝒢)] + Var(𝔼[X|𝒢]).
(b) Interpret each term in the context of portfolio risk.
(c) When is 𝔼[Var(X|𝒢)] = 0? When is Var(𝔼[X|𝒢]) = 0?

**Exercise 4.22** (Conditional Variance Computation)
Let (X, Y) be jointly normal with:
- X ~ N(0.08, 0.04)
- Y ~ N(0.06, 0.09)
- Correlation ρ = 0.3

(a) Compute Var(X|Y = 0.10).
(b) Compute Var(X|Y = 0.02).
(c) How does the conditional variance depend on Y?

**Exercise 4.23** (GARCH Model)
Consider a GARCH(1,1) model: σ_t² = ω + αε_{t-1}² + βσ_{t-1}² with ω = 0.0001, α = 0.05, β = 0.9.
(a) If ε_{t-1} = 0.03 and σ_{t-1}² = 0.0009, compute σ_t².
(b) What is the long-run variance lim_{t→∞} σ_t²?
(c) Interpret the parameters α and β.

**Exercise 4.24** (Portfolio Risk Decomposition)
Consider a portfolio with returns R_p = w₁R₁ + w₂R₂ where w₁ + w₂ = 1.
Let ℱ represent market information.
(a) Apply the law of total variance to Var(R_p).
(b) Identify the systematic and idiosyncratic risk components.
(c) How does diversification affect each component?

**Exercise 4.25** (Conditional Covariance)
Let X, Y, and Z be random variables, and let 𝒢 = σ(Z).
(a) Show that Cov(X, Y|𝒢) = 𝔼[XY|𝒢] - 𝔼[X|𝒢]𝔼[Y|𝒢].
(b) If X and Y are independent given 𝒢, what is Cov(X, Y|𝒢)?
(c) Give a financial example where conditional covariance is important.

### Comprehensive Chapter Exercises

**Exercise 4.26** (Portfolio Optimization)
Consider a portfolio with two assets:
- Asset 1: Expected return 10%, volatility 20%
- Asset 2: Expected return 8%, volatility 15%
- Correlation: 0.3

(a) Find the portfolio weights that minimize variance for a given expected return.
(b) Compute the minimum variance portfolio.
(c) Find the portfolio with maximum Sharpe ratio (assuming risk-free rate 3%).

**Exercise 4.27** (Option Pricing Setup)
Consider a stock with current price S₀ = USD 100 and log-return R ~ N(0.05, 0.04) over one year.
(a) Compute 𝔼[S₁] where S₁ = S₀e^R.
(b) Compute Var(S₁).
(c) Find the probability that S₁ > USD 110.
(d) Compute 𝔼[max(S₁ - 105, 0)] (call option payoff).

**Exercise 4.28** (Risk Attribution)
A portfolio has returns R_p = 0.6R_A + 0.4R_B where:
- R_A ~ N(0.08, 0.04)
- R_B ~ N(0.06, 0.09)
- Cov(R_A, R_B) = 0.02

Let ℱ represent market factors that affect both assets.
(a) Decompose Var(R_p) into systematic and idiosyncratic components.
(b) Compute the contribution of each asset to portfolio risk.
(c) How would the decomposition change if the assets were independent?

**Exercise 4.29** (Conditional Expectations in Trading)
A trader observes a signal S that predicts stock returns R. The joint distribution is:
- P(S = 1, R = 0.05) = 0.3
- P(S = 1, R = -0.02) = 0.2
- P(S = 0, R = 0.05) = 0.2
- P(S = 0, R = -0.02) = 0.3

(a) Compute 𝔼[R|S = 1] and 𝔼[R|S = 0].
(b) What is the optimal trading strategy based on the signal?
(c) Compute the expected profit from this strategy.

**Exercise 4.30** (Advanced: Martingale Property)
Let {S_t} be a stock price process and let ℱ_t be the information available at time t.
(a) Show that if S_t is a martingale, then 𝔼[S_T|ℱ_t] = S_t for t ≤ T.
(b) If S_t follows geometric Brownian motion dS_t = μS_t dt + σS_t dW_t, under what conditions is S_t a martingale?
(c) What does this imply about option pricing?

---

## Summary

In this chapter, we've built the mathematical foundation for working with random variables and conditional expectations. Here are the key takeaways:

### ✅ Key Concepts Mastered

- **Expectation and moments**: The fundamental tools for measuring central tendency and risk
- **L² spaces**: The geometric framework for understanding random variables as vectors
- **Conditional expectation**: The "best predictor" given partial information
- **Tower property**: How conditional expectations behave with nested information
- **Conditional variance**: Measuring remaining uncertainty after using available information

### ✅ Mathematical Tools Developed

- **Lebesgue integration**: For computing expectations of complex random variables
- **Hilbert space theory**: For geometric intuition about projections and best approximations
- **Radon-Nikodym theorem**: For rigorous definition of conditional expectation
- **Law of total variance**: For decomposing risk into different sources

### ✅ Financial Applications

- **Option pricing**: Computing expected payoffs under different probability measures
- **Portfolio theory**: Understanding risk decomposition and attribution
- **Risk management**: Measuring and decomposing portfolio risk
- **Volatility modeling**: Using conditional variance to model volatility clustering

### ✅ Connections to Future Topics

- **Martingales**: Conditional expectation is the foundation for martingale theory
- **Risk-neutral pricing**: Change of measure requires conditional expectation
- **Black-Scholes**: Option pricing uses conditional expectations under risk-neutral measure
- **Stochastic processes**: Conditional expectation is essential for understanding stochastic differential equations

**Next**: [Chapter 5: Filtrations, Information & Adapted Processes →](ch05_filtrations_information_adapted_processes.md)

---

## Solutions

> **📚 Complete Solutions Available**
> 
> Comprehensive, step-by-step solutions for all Chapter 4 exercises are available in:
> 
> **[📖 Chapter 4 Solutions →](../solutions/ch04_solutions_a.md)**
> 
> The solutions include:
> - Detailed mathematical derivations
> - Financial interpretations for each problem
> - Verification steps and alternative approaches
> - Complete coverage of all 30 exercises
> - Progressive difficulty from basic to advanced applications

---

*End of Chapter 4*
