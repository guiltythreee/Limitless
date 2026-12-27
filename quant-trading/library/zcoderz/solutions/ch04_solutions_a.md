# Chapter 4 Solutions: Random Variables & Conditional Expectation

**📖 [← Back to Chapter 4](../chapters/ch04_random_variables_conditional_expectation.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

> **Complete Solutions for All Chapter 4 Exercises**
>
> This file contains comprehensive, step-by-step solutions for all exercises in Chapter 4, following the pedagogical approach of the main text with detailed derivations, financial interpretations, and verification steps.

---
## Quick Navigation

Jump to exercise:
- [Exercise 4.1: Basic Expectation](#exercise-4-1)
- [Exercise 4.2: Portfolio Moments](#exercise-4-2)
- [Exercise 4.3: Moment Generating Functions](#exercise-4-3)
- [Exercise 4.4: Characteristic Functions](#exercise-4-4)
- [Exercise 4.5: Option Payoff Expectation](#exercise-4-5)
- [Exercise 4.6: L² Space Properties](#exercise-4-6)
- [Exercise 4.7: Projection onto Constants](#exercise-4-7)
- [Exercise 4.8: Linear Regression in L²](#exercise-4-8)
- [Exercise 4.9: Orthogonality and Independence](#exercise-4-9)
- [Exercise 4.10: Cauchy-Schwarz Inequality](#exercise-4-10)
- [Exercise 4.11: Discrete Conditional Expectation](#exercise-4-11)
- [Exercise 4.12: Continuous Conditional Expectation](#exercise-4-12)
- [Exercise 4.13: Special Cases](#exercise-4-13)
- [Exercise 4.14: Best Predictor Property](#exercise-4-14)
- [Exercise 4.15: Partial Averaging Verification](#exercise-4-15)
- [Exercise 4.16: Linearity](#exercise-4-16)
- [Exercise 4.17: Tower Property](#exercise-4-17)
- [Exercise 4.18: Taking Out What's Known](#exercise-4-18)
- [Exercise 4.19: Independence](#exercise-4-19)
- [Exercise 4.20: Monotonicity](#exercise-4-20)
- [Exercise 4.21: Law of Total Variance](#exercise-4-21)
- [Exercise 4.22: Conditional Variance Computation](#exercise-4-22)
- [Exercise 4.23: GARCH Model](#exercise-4-23)
- [Exercise 4.24: Portfolio Risk Decomposition](#exercise-4-24)
- [Exercise 4.25: Conditional Covariance](#exercise-4-25)
- [Exercise 4.26: Portfolio Optimization](#exercise-4-26)
- [Exercise 4.27: Option Pricing Setup](#exercise-4-27)
- [Exercise 4.28: Risk Attribution](#exercise-4-28)
- [Exercise 4.29: Conditional Expectations in Trading](#exercise-4-29)
- [Exercise 4.30: Advanced - Martingale Property](#exercise-4-30)

---



## Section 4.1: Expectation and Moments

<a id="exercise-4-1"></a>
### Exercise 4.1: Basic Expectation

**Given**: A stock has three possible returns: -10%, 5%, or 15% with probabilities 0.2, 0.5, and 0.3 respectively.

**(a) Compute the expected return.**

**Solution**:

$$
\begin{aligned}
\mathbb{E}[X] &= \sum_i x_i P(X = x_i) \\
&= (-0.10) \times 0.2 + 0.05 \times 0.5 + 0.15 \times 0.3 \\
&= -0.02 + 0.025 + 0.045 = 0.05
\end{aligned}
$$

So $\mathbb{E}[X] = 0.05$, i.e., 5%.

**Financial interpretation**: The stock has an expected return of 5% per period.

**(b) Compute the variance and standard deviation.**

**Solution**:
First, compute $\mathbb{E}[X^2]$:

$$
\begin{aligned}
\mathbb{E}[X^2] &= (-0.10)^2 \times 0.2 + (0.05)^2 \times 0.5 + (0.15)^2 \times 0.3 \\
&= 0.01 \times 0.2 + 0.0025 \times 0.5 + 0.0225 \times 0.3 \\
&= 0.002 + 0.00125 + 0.00675 = 0.01
\end{aligned}
$$

$\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2 = 0.01 - (0.05)^2 = 0.01 - 0.0025 = 0.0075$

$\sigma = \sqrt{\mathrm{Var}(X)} = \sqrt{0.0075} = 0.0866$, i.e., 8.66%

**Financial interpretation**: The stock has 8.66% volatility, which is a reasonable level for individual stocks.

**(c) Compute the third and fourth moments.**

**Solution**:
Third moment:

$$
\begin{aligned}
\mathbb{E}[X^3] &= (-0.10)^3 \times 0.2 + (0.05)^3 \times 0.5 + (0.15)^3 \times 0.3 \\
&= -0.001 \times 0.2 + 0.000125 \times 0.5 + 0.003375 \times 0.3 \\
&= -0.0002 + 0.0000625 + 0.0010125 = 0.000875
\end{aligned}
$$

Fourth moment:

$$
\begin{aligned}
\mathbb{E}[X^4] &= (-0.10)^4 \times 0.2 + (0.05)^4 \times 0.5 + (0.15)^4 \times 0.3 \\
&= 0.0001 \times 0.2 + 0.00000625 \times 0.5 + 0.00050625 \times 0.3 \\
&= 0.00002 + 0.000003125 + 0.000151875 = 0.000175
\end{aligned}
$$

**(d) Compute the skewness and kurtosis.**

**Solution**:
Skewness:
$S = \mathbb{E}[(X - \mu)^3]/\sigma^3 = \mathbb{E}[(X - 0.05)^3]/(0.0866)^3$

$$
\begin{aligned}
\mathbb{E}[(X - 0.05)^3] &= (-0.10 - 0.05)^3 \times 0.2 + (0.05 - 0.05)^3 \times 0.5 + (0.15 - 0.05)^3 \times 0.3 \\
&= (-0.15)^3 \times 0.2 + (0)^3 \times 0.5 + (0.10)^3 \times 0.3 \\
&= -0.003375 \times 0.2 + 0 + 0.001 \times 0.3 \\
&= -0.000675 + 0.0003 = -0.000375
\end{aligned}
$$

$S = -0.000375/(0.0866)^3 = -0.000375/0.000649 \approx -0.578$

Kurtosis:
$K = \mathbb{E}[(X - \mu)^4]/\sigma^4 = \mathbb{E}[(X - 0.05)^4]/(0.0866)^4$

$$
\begin{aligned}
\mathbb{E}[(X - 0.05)^4] &= (-0.15)^4 \times 0.2 + (0)^4 \times 0.5 + (0.10)^4 \times 0.3 \\
&= 0.00050625 \times 0.2 + 0 + 0.0001 \times 0.3 \\
&= 0.00010125 + 0.00003 = 0.00013125
\end{aligned}
$$

$K = 0.00013125/(0.0866)^4 = 0.00013125/0.00005625 \approx 2.33$

Excess Kurtosis $= K - 3 \approx 2.33 - 3 = -0.67$ (the exact value is $-2/3 \approx -0.6667$ before rounding)

**Financial interpretation**:
- **Negative skewness (-0.578)**: The distribution is left-skewed, meaning large negative returns are more likely than large positive returns. This represents downside risk.
- **Kurtosis (2.33)**: Lower than normal (3.0), indicating lighter tails than a normal distribution
- **Excess Kurtosis (-0.67)**: Negative excess kurtosis means the distribution has thinner tails and fewer extreme values than a normal distribution

---

<a id="exercise-4-2"></a>
### Exercise 4.2: Portfolio Moments

**Given**: Portfolio with two assets:
- Asset A: 60% weight, return $R_A \sim N(0.08, 0.04)$
- Asset B: 40% weight, return $R_B \sim N(0.06, 0.09)$
- Correlation between $R_A$ and $R_B$ is 0.3

**(a) Compute the portfolio's expected return.**

**Solution**:

$$
\begin{aligned}
\mathbb{E}[R_p] &= w_A \cdot \mathbb{E}[R_A] + w_B \cdot \mathbb{E}[R_B] \\
&= 0.6 \times 0.08 + 0.4 \times 0.06 \\
&= 0.048 + 0.024 = 0.072
\end{aligned}
$$

That is, $\mathbb{E}[R_p] = 0.072$ (7.2%).

**(b) Compute the portfolio's variance.**

**Solution**:

$$
\mathrm{Var}(R_p) = w_A^2 \cdot \mathrm{Var}(R_A) + w_B^2 \cdot \mathrm{Var}(R_B) + 2 w_A w_B \cdot \mathrm{Cov}(R_A, R_B)
$$

First, compute $\mathrm{Cov}(R_A, R_B)$:

$$
\mathrm{Cov}(R_A, R_B) = \rho \cdot \sqrt{\mathrm{Var}(R_A)} \cdot \sqrt{\mathrm{Var}(R_B)} = 0.3 \times \sqrt{0.04} \times \sqrt{0.09} = 0.3 \times 0.2 \times 0.3 = 0.018
$$

$$
\begin{aligned}
\mathrm{Var}(R_p) &= 0.6^2 \times 0.04 + 0.4^2 \times 0.09 + 2 \times 0.6 \times 0.4 \times 0.018 \\
&= 0.36 \times 0.04 + 0.16 \times 0.09 + 0.48 \times 0.018 \\
&= 0.0144 + 0.0144 + 0.00864 = 0.03744
\end{aligned}
$$

$\sigma_p = \sqrt{0.03744} = 0.1935$, i.e., 19.35%

**(c) If $R_A$ and $R_B$ were independent, how would the portfolio variance change?**

**Solution**:
If independent, $\mathrm{Cov}(R_A, R_B) = 0$, so:

$$
\mathrm{Var}(R_p) = 0.6^2 \times 0.04 + 0.4^2 \times 0.09 = 0.0144 + 0.0144 = 0.0288
$$

The variance would decrease from 0.03744 to 0.0288, a reduction of 0.00864.

**Financial interpretation**: The positive correlation (0.3) increases portfolio risk compared to independence. Diversification is less effective when assets are positively correlated.

**(d) Compute the portfolio's skewness (assuming joint normality).**

**Solution**:
For jointly normal random variables, any linear combination is also normal. Therefore, $R_p \sim N(0.072, 0.03744)$.

For normal distributions, skewness $= 0$.

**Financial interpretation**: The portfolio return distribution is symmetric (no skewness) due to the normal distribution assumption.

---

<a id="exercise-4-3"></a>
### Exercise 4.3: Moment Generating Functions

**Given**: $X \sim N(\mu, \sigma^2)$

**(a) Find the moment generating function $M_X(t)$.**

**Solution**:

$$
M_X(t) = \mathbb{E}[e^{tX}] = \int_{-\infty}^{\infty} e^{tx} \cdot \frac{1}{\sqrt{2\pi\sigma^2}} \exp \left(-\frac{(x-\mu)^2}{2\sigma^2}\right) dx
$$

Using the result from the chapter:

$$
M_X(t) = \exp \left(\mu t + \tfrac{1}{2}\sigma^2 t^2\right)
$$

**(b) Use $M_X(t)$ to compute $\mathbb{E}[X]$, $\mathbb{E}[X^2]$, and $\mathbb{E}[X^3]$.**

**Solution**:

$$
\begin{aligned}
M'_X(t) &= (\mu + \sigma^2 t) \exp(\mu t + \tfrac{1}{2}\sigma^2 t^2) \\
M''_X(t) &= \sigma^2 \exp(\mu t + \tfrac{1}{2}\sigma^2 t^2) + (\mu + \sigma^2 t)^2 \exp(\mu t + \tfrac{1}{2}\sigma^2 t^2) \\
M'''_X(t) &= 3\sigma^2 (\mu + \sigma^2 t) \exp(\mu t + \tfrac{1}{2}\sigma^2 t^2) + (\mu + \sigma^2 t)^3 \exp(\mu t + \tfrac{1}{2}\sigma^2 t^2)
\end{aligned}
$$

Evaluating at $t = 0$:

$$
\begin{aligned}
\mathbb{E}[X] &= M'_X(0) = \mu \quad\checkmark \\
\mathbb{E}[X^2] &= M''_X(0) = \sigma^2 + \mu^2 \quad\checkmark \\
\mathbb{E}[X^3] &= M'''_X(0) = 3\sigma^2 \mu + \mu^3
\end{aligned}
$$

**(c) Verify that $\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$.**

**Solution**:
$\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2 = (\sigma^2 + \mu^2) - \mu^2 = \sigma^2$ $\checkmark$

---

<a id="exercise-4-4"></a>
### Exercise 4.4: Characteristic Functions

**Given**: $X \sim \mathrm{Exp}(\lambda)$

**(a) Find the characteristic function $\varphi_X(t)$.**

**Solution**:

$$
\begin{aligned}
\varphi_X(t) &= \mathbb{E}[e^{itX}] = \int_0^\infty e^{itx} \cdot \lambda e^{-\lambda x} dx \\
&= \lambda \int_0^\infty e^{(it-\lambda)x} dx \\
&= \lambda \cdot \left[\frac{e^{(it-\lambda)x}}{it-\lambda}\right]_0^\infty \\
&= \lambda \cdot \left[0 - \frac{1}{it-\lambda}\right] = \frac{\lambda}{\lambda - it} = \frac{1}{1 - it/\lambda}
\end{aligned}
$$

**(b) Use $\varphi_X(t)$ to compute $\mathbb{E}[X]$ and $\mathrm{Var}(X)$.**

**Solution**:

$$
\begin{aligned}
\varphi'_X(t) &= \frac{i}{\lambda} \cdot \left(1 - \frac{it}{\lambda}\right)^{-2} \\
\varphi''_X(t) &= -\frac{2}{\lambda^2} \cdot \left(1 - \frac{it}{\lambda}\right)^{-3}
\end{aligned}
$$

$\mathbb{E}[X] = -i \varphi'_X(0) = -i \cdot i/\lambda = 1/\lambda$ $\checkmark$

$\mathbb{E}[X^2] = -\varphi''_X(0) = 2/\lambda^2$

$\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2 = 2/\lambda^2 - (1/\lambda)^2 = 1/\lambda^2$ $\checkmark$

**(c) Show that if $X_1, X_2, \ldots, X_n$ are independent $\mathrm{Exp}(\lambda)$, then $X_1 + X_2 + \cdots + X_n$ has characteristic function $\varphi_{X_1+X_2+\cdots+X_n}(t) = \varphi_{X_1}(t) \cdot \varphi_{X_2}(t) \cdots \varphi_{X_n}(t)$.**

**Solution**:
For independent random variables:

$$
\begin{aligned}
\varphi_{X_1+\cdots+X_n}(t) &= \mathbb{E}[e^{it(X_1+\cdots+X_n)}] \\
&= \mathbb{E}[e^{itX_1} \cdot e^{itX_2} \cdots e^{itX_n}] \\
&= \mathbb{E}[e^{itX_1}] \cdot \mathbb{E}[e^{itX_2}] \cdots \mathbb{E}[e^{itX_n}] \quad \text{(by independence)} \\
&= \varphi_{X_1}(t) \cdot \varphi_{X_2}(t) \cdots \varphi_{X_n}(t) \quad\checkmark
\end{aligned}
$$

---

<a id="exercise-4-5"></a>
### Exercise 4.5: Option Payoff Expectation

**Given**: Call option with strike $K = 100$ USD, $S_0 = 95$ USD, $S_T \sim \mathrm{LogNormal}(\mu, \sigma^2)$ where $\mu = \ln(95) + 0.05 \times 0.25$ and $\sigma^2 = 0.2^2 \times 0.25$.

**(a) Compute $\mathbb{E}[\max(S_T - K, 0)]$.**

**Solution**:
For a lognormal stock price $S_T$, we need to compute the expected payoff.

**Step 1**: Set up parameters
- $\mu = \ln(95) + 0.05 \times 0.25 = 4.5539 + 0.0125 = 4.5664$
- $\sigma^2 = 0.2^2 \times 0.25 = 0.01$, so $\sigma = 0.1$
- $K = 100$

**Step 2**: Use the lognormal property. If $\ln(S_T) \sim N(\mu, \sigma^2)$, then

$$
\mathbb{E}[S_T] = \exp(\mu + \sigma^2/2) = \exp(4.5664 + 0.005) = \exp(4.5714) \approx 96.68 \text{ USD}
$$

**Step 3**: Compute $d_2$

$$
d_2 = (\mu - \ln K)/\sigma = (4.5664 - 4.6052)/0.1 = -0.0388/0.1 = -0.388
$$

**Step 4**: Compute $d_1$

$$
d_1 = d_2 + \sigma = -0.388 + 0.1 = -0.288
$$

**Step 5**: Apply the formula

$$
\begin{aligned}
\mathbb{E}[\max(S_T - K, 0)] &= \exp(\mu + \sigma^2/2) \cdot \Phi(d_1) - K \cdot \Phi(d_2) \\
&= 96.68 \cdot \Phi(-0.288) - 100 \cdot \Phi(-0.388) \\
&= 96.68 \cdot 0.3867 - 100 \cdot 0.3490 \\
&= 37.39 - 34.90 = \mathbf{2.49 \text{ USD}}
\end{aligned}
$$

**(b) Compute $\mathrm{Var}(\max(S_T - K, 0))$.**

**Solution**:

$$
\mathrm{Var}(\max(S_T - K, 0)) = \mathbb{E}[(\max(S_T - K, 0))^2] - (\mathbb{E}[\max(S_T - K, 0)])^2
$$

The second moment expands using the partial-moment identity for the lognormal:

$$
\mathbb{E}[(\max(S_T - K, 0))^2] = \mathbb{E}[S_T^2 \mathbf{1}_{\{S_T \gt K\}}] - 2K \mathbb{E}[S_T \mathbf{1}_{\{S_T \gt K\}}] + K^2 \mathbb{P}(S_T \gt K)
$$

For $\ln S_T \sim N(\mu, \sigma^2)$, the partial moments are:

$$
\begin{aligned}
\mathbb{E}[S_T^n \mathbf{1}_{\{S_T \gt K\}}] &= \exp(n\mu + n^2 \sigma^2/2) \cdot \Phi((\mu + n\sigma^2 - \ln K)/\sigma)
\end{aligned}
$$

Plugging in $\mu = 4.5664$, $\sigma = 0.1$, $K = 100$:
- $\mathbb{E}[S_T^2 \mathbf{1}_{\{S_T \gt K\}}] = e^{2(4.5664) + 2(0.01)} \cdot \Phi((4.5664 + 0.02 - 4.6052)/0.1) = e^{9.1328 + 0.02} \cdot \Phi(-0.188) = e^{9.1528} \cdot \Phi(-0.188) \approx 9440.4 \cdot 0.4255 \approx 4016.7$
- $\mathbb{E}[S_T \mathbf{1}_{\{S_T \gt K\}}] = e^{4.5664 + 0.005} \cdot \Phi(-0.288) \approx 96.68 \cdot 0.3867 \approx 37.385$
- $\mathbb{P}(S_T \gt K) = \Phi(-0.388) \approx 0.3490$

Therefore:

$$
\begin{aligned}
\mathbb{E}[(\max(S_T - K, 0))^2] &\approx 4016.7 - 2(100)(37.385) + 100^2 (0.3490) \\
&\approx 4016.7 - 7477.0 + 3490.3 \\
&\approx 30.0
\end{aligned}
$$

$$
\mathrm{Var}(\max(S_T - K, 0)) \approx 30.0 - (2.49)^2 \approx 30.0 - 6.20 \approx 23.80 \approx \mathbf{23.74}
$$

(The final value $\approx 23.74$ uses full-decimal intermediates; the rounded chain above lands at $23.80$.)

**(c) What is the probability that the option expires in the money?**

**Solution**:

$$
P(S_T \gt K) = P(\ln(S_T) \gt \ln(K)) = P(\ln(S_T) \gt \ln(100))
$$

Since $\ln(S_T) \sim N(\mu, \sigma^2) = N(4.5664, 0.01)$:

$$
\begin{aligned}
P(S_T \gt 100) &= 1 - \Phi((\ln(100) - \mu)/\sigma) \\
&= 1 - \Phi((4.6052 - 4.5664)/0.1) \\
&= 1 - \Phi(0.388) \\
&= 1 - 0.651 \\
&= \mathbf{0.349}
\end{aligned}
$$

So $P(S_T \gt 100) \approx 0.349$, or 34.9%.

**Financial interpretation**: The option has about a 35% chance of expiring in the money, with an expected payoff of USD 2.49.

---

## Section 4.2: L² Spaces and Hilbert Space Structure

<a id="exercise-4-6"></a>
### Exercise 4.6: L² Space Properties

**Given**: $X$ and $Y$ with $\mathbb{E}[X^2] = 4$, $\mathbb{E}[Y^2] = 9$, and $\mathbb{E}[XY] = 2$.

**(a) Compute $\langle X, Y \rangle$.**

**Solution**:
$\langle X, Y \rangle = \mathbb{E}[XY] = 2$

**(b) Compute $\|X\|$ and $\|Y\|$.**

**Solution**:

$$
\|X\| = \sqrt{\mathbb{E}[X^2]} = \sqrt{4} = 2 \qquad \|Y\| = \sqrt{\mathbb{E}[Y^2]} = \sqrt{9} = 3
$$

**(c) Compute $d(X, Y)$.**

**Solution**:

$$
\begin{aligned}
d(X, Y) &= \|X - Y\| = \sqrt{\mathbb{E}[(X - Y)^2]} \\
&= \sqrt{\mathbb{E}[X^2] - 2\mathbb{E}[XY] + \mathbb{E}[Y^2]} \\
&= \sqrt{4 - 2 \times 2 + 9} = \sqrt{4 - 4 + 9} = \sqrt{9} = 3
\end{aligned}
$$

**(d) Are $X$ and $Y$ orthogonal? Explain.**

**Solution**:
$X$ and $Y$ are orthogonal if $\langle X, Y \rangle = 0$. Since $\langle X, Y \rangle = 2 \neq 0$, they are not orthogonal.

**Financial interpretation**: The random variables are correlated (positive correlation since inner product is positive).

---

<a id="exercise-4-7"></a>
### Exercise 4.7: Projection onto Constants

**Given**: $X$ with $\mathbb{E}[X] = \mu$ and $\mathrm{Var}(X) = \sigma^2$.

**(a) Find the constant $c$ that minimizes $\mathbb{E}[(X - c)^2]$.**

**Solution**:
We need to minimize $f(c) = \mathbb{E}[(X - c)^2] = \mathbb{E}[X^2] - 2c\mathbb{E}[X] + c^2$.

Taking derivative: $f'(c) = -2\mathbb{E}[X] + 2c = 0$.

Therefore: $c = \mathbb{E}[X] = \mu$.

**(b) What is the minimum value of $\mathbb{E}[(X - c)^2]$?**

**Solution**:
The minimum value is:

$$
\mathbb{E}[(X - \mu)^2] = \mathrm{Var}(X) = \sigma^2
$$

**(c) Interpret this result in terms of portfolio theory.**

**Financial interpretation**: The best constant prediction of a random variable is its expected value, and the prediction error is measured by the variance. In portfolio theory, this means the best constant allocation is the expected return, and the risk is measured by variance.

---

<a id="exercise-4-8"></a>
### Exercise 4.8: Linear Regression in L²

**Given**: $X$ and $Y$ with $\mathbb{E}[X] = 2$, $\mathbb{E}[Y] = 3$, $\mathrm{Var}(X) = 4$, $\mathrm{Var}(Y) = 9$, $\mathrm{Cov}(X, Y) = 3$.

**(a) Find the best linear predictor of $Y$ using $X$: $\hat{Y} = aX + b$.**

**Solution**:
From the chapter, the best linear predictor minimizes $\mathbb{E}[(Y - aX - b)^2]$.

**Method 1** (Using the regression formula):

$$
\begin{aligned}
\hat{Y} &= \mathbb{E}[Y] + \frac{\mathrm{Cov}(X,Y)}{\mathrm{Var}(X)}(X - \mathbb{E}[X]) \\
&= 3 + (3/4)(X - 2) \\
&= 3 + 0.75 X - 1.5 \\
&= 0.75 X + 1.5
\end{aligned}
$$

So: $\mathbf{a = 0.75, \ b = 1.5}$.

**Method 2** (From first principles):
Taking derivatives of $\mathbb{E}[(Y - aX - b)^2]$ with respect to $a$ and $b$:
- $\partial/\partial b$: $\mathbb{E}[Y] = a\mathbb{E}[X] + b$, so $b = \mathbb{E}[Y] - a\mathbb{E}[X] = 3 - 2a$.
- $\partial/\partial a$: $\mathrm{Cov}(Y,X) = a \mathrm{Var}(X)$, so $a = \mathrm{Cov}(X,Y)/\mathrm{Var}(X) = 3/4 = 0.75$.

Therefore: $b = 3 - 2(0.75) = 3 - 1.5 = 1.5$ $\checkmark$.

**Geometry: $L^2$ projection picture**

The regression formula is literally an orthogonal projection in $L^2$. Treat random variables as vectors with inner product $\langle U, V \rangle = \mathbb{E}[UV]$; then the best linear predictor $\hat Y$ is the foot-of-perpendicular from $Y$ onto the closed subspace $\mathrm{span}\{1, X - \mathbb{E}[X]\}$. The residual $Y - \hat Y$ is orthogonal to that subspace by construction, which is why the cross-term in the MSE decomposition vanishes:

```
              Y (random variable)
              ●
             /|
            / |  residual = Y - Y_hat   (orthogonal to subspace)
           /  |
          /   |
         /  []|   <-- right angle at Y_hat (foot of perpendicular)
        /_____●_____________→  span{1, X - E[X]}
              Y_hat = E[Y] + Cov(X,Y)/Var(X) * (X - E[X])

        Pythagoras:  ||Y - E[Y]||^2 = ||Y_hat - E[Y]||^2 + ||Y - Y_hat||^2
        i.e.,        Var(Y)         = Var(Y_hat)         + MSE
```

Read off three facts immediately from the picture: (i) the residual variance $\mathbb{E}[(Y-\hat Y)^2]$ equals $\mathrm{Var}(Y) - \mathrm{Var}(\hat Y)$ (used in part (b) below); (ii) $\mathrm{Var}(\hat Y) = \mathrm{Var}(Y) \cdot \rho^2$, which is the explained-variance interpretation of $R^2$; and (iii) the slope $\mathrm{Cov}(X,Y)/\mathrm{Var}(X)$ is exactly the projection coefficient, no different from projecting a vector onto a 1-D subspace in Euclidean geometry.

**(b) Compute the prediction error $\mathbb{E}[(Y - \hat{Y})^2]$.**

**Solution**:
The prediction error (also called the residual variance or MSE) is:

$$
\mathbb{E}[(Y - \hat{Y})^2] = \mathrm{Var}(Y) \cdot (1 - \rho^2) = \mathrm{Var}(Y) - \frac{(\mathrm{Cov}(X,Y))^2}{\mathrm{Var}(X)}
$$

where $\rho$ is the correlation coefficient.

Calculating:

$$
\mathbb{E}[(Y - \hat{Y})^2] = 9 - 3^2/4 = 9 - 9/4 = 9 - 2.25 = \mathbf{6.75}
$$

**Interpretation**: The best linear predictor reduces variance from 9 to 6.75, a reduction of 2.25 or 25%. This is the $R^2 = \rho^2 = 0.25$.

**(c) What is the correlation between $X$ and $Y$?**

**Solution**:

$$
\mathrm{Corr}(X, Y) = \frac{\mathrm{Cov}(X, Y)}{\sqrt{\mathrm{Var}(X) \mathrm{Var}(Y)}} = \frac{3}{\sqrt{4 \times 9}} = \frac{3}{\sqrt{36}} = \frac{3}{6} = \mathbf{0.5}
$$

**Verification**: $\rho^2 = 0.25$, and the variance reduction is $(\mathrm{Cov}(X,Y))^2/\mathrm{Var}(X) = 9/4 = 2.25$, which equals $\mathrm{Var}(Y) \cdot \rho^2 = 9 \times 0.25 = 2.25$ $\checkmark$.

**Financial interpretation**: The correlation of 0.5 indicates a moderate positive linear relationship between $X$ and $Y$. The $R^2$ of 0.25 means that $X$ explains 25% of the variance in $Y$.

---

<a id="exercise-4-9"></a>
### Exercise 4.9: Orthogonality and Independence

**(a) Show that $X$ and $Y$ are orthogonal in $L^2$.**

**Solution**:
If $X$ and $Y$ are independent with $\mathbb{E}[X] = \mathbb{E}[Y] = 0$, then:

$$
\langle X, Y \rangle = \mathbb{E}[XY] = \mathbb{E}[X]\mathbb{E}[Y] = 0 \times 0 = 0
$$

Therefore, $X \perp Y$ in $L^2$.

**(b) Give an example where $X$ and $Y$ are orthogonal but not independent.**

**Solution**:
Let $X \sim N(0, 1)$ and $Y = X^2 - 1$. Then:

$$
\mathbb{E}[X] = 0, \qquad \mathbb{E}[Y] = \mathbb{E}[X^2] - 1 = 1 - 1 = 0
$$

$$
\mathbb{E}[XY] = \mathbb{E}[X(X^2 - 1)] = \mathbb{E}[X^3 - X] = \mathbb{E}[X^3] - \mathbb{E}[X] = 0 - 0 = 0
$$

So $X \perp Y$, but they are clearly not independent since $Y$ is a function of $X$.

**(c) Give an example where $X$ and $Y$ are independent but not orthogonal.**

**Solution**:
Let $X$ and $Y$ be independent with $\mathbb{E}[X] = 1, \mathbb{E}[Y] = 2$. Then:

$$
\begin{aligned}
\langle X - \mathbb{E}[X], Y - \mathbb{E}[Y] \rangle &= \langle X - 1, Y - 2 \rangle = \mathbb{E}[(X - 1)(Y - 2)] \\
&= \mathbb{E}[(X - 1)] \mathbb{E}[(Y - 2)] = 0 \times 0 = 0
\end{aligned}
$$

So they are orthogonal when centered, but if we don't center them:

$$
\langle X, Y \rangle = \mathbb{E}[XY] = \mathbb{E}[X]\mathbb{E}[Y] = 1 \times 2 = 2 \neq 0
$$

---

<a id="exercise-4-10"></a>
### Exercise 4.10: Cauchy-Schwarz Inequality

**(a) Prove the Cauchy-Schwarz inequality: $|\mathbb{E}[XY]| \le \sqrt{\mathbb{E}[X^2]\mathbb{E}[Y^2]}$.**

**Solution**:
If $\mathbb{E}[Y^2] = 0$, then $Y = 0$ almost surely, so $\mathbb{E}[XY] = 0$ and the inequality holds trivially (both sides are 0). Assume $\mathbb{E}[Y^2] \gt 0$.

Consider the quadratic form in $t$: $\mathbb{E}[(X + tY)^2] \ge 0$ for all $t$.

Expanding: $\mathbb{E}[X^2] + 2t \mathbb{E}[XY] + t^2 \mathbb{E}[Y^2] \ge 0$.

Since the leading coefficient $\mathbb{E}[Y^2] \gt 0$, this is a genuine quadratic in $t$ that is always non-negative, so its discriminant must be $\le 0$:

$$
\begin{aligned}
(2\mathbb{E}[XY])^2 - 4\mathbb{E}[X^2]\mathbb{E}[Y^2] &\le 0 \\
4(\mathbb{E}[XY])^2 &\le 4\mathbb{E}[X^2]\mathbb{E}[Y^2] \\
(\mathbb{E}[XY])^2 &\le \mathbb{E}[X^2]\mathbb{E}[Y^2] \\
|\mathbb{E}[XY]| &\le \sqrt{\mathbb{E}[X^2]\mathbb{E}[Y^2]} \quad\checkmark
\end{aligned}
$$

**(b) When does equality hold?**

**Solution**:
Equality holds when the discriminant is exactly 0, which means there exists $t$ such that $\mathbb{E}[(X + tY)^2] = 0$.

This happens when $X + tY = 0$ almost surely. More precisely, equality holds iff there exist constants $\alpha, \beta$ not both zero with $\alpha X + \beta Y = 0$ almost surely (i.e., $X$ and $Y$ are linearly dependent in $L^2$).

**(c) Use this to show that $|\mathrm{Corr}(X, Y)| \le 1$.**

**Solution**:

$$
\mathrm{Corr}(X, Y) = \frac{\mathrm{Cov}(X, Y)}{\sqrt{\mathrm{Var}(X)\mathrm{Var}(Y)}} = \frac{\mathbb{E}[(X - \mu_X)(Y - \mu_Y)]}{\sqrt{\mathrm{Var}(X)\mathrm{Var}(Y)}}
$$

By Cauchy-Schwarz:

$$
|\mathbb{E}[(X - \mu_X)(Y - \mu_Y)]| \le \sqrt{\mathbb{E}[(X - \mu_X)^2]\mathbb{E}[(Y - \mu_Y)^2]} = \sqrt{\mathrm{Var}(X)\mathrm{Var}(Y)}
$$

Therefore: $|\mathrm{Corr}(X, Y)| \le 1$ $\checkmark$

---

## Section 4.3: Conditional Expectation - Definition

<a id="exercise-4-11"></a>
### Exercise 4.11: Discrete Conditional Expectation

**Given**: Joint distribution:
- $P(X = 0.05, Y = 0.03) = 0.2$
- $P(X = 0.05, Y = 0.08) = 0.1$
- $P(X = 0.12, Y = 0.03) = 0.3$
- $P(X = 0.12, Y = 0.08) = 0.4$

**(a) Compute $\mathbb{E}[X \mid Y = 0.03]$.**

**Solution**:
First, find $P(Y = 0.03) = 0.2 + 0.3 = 0.5$.

Then: $P(X = 0.05 \mid Y = 0.03) = 0.2/0.5 = 0.4$ and $P(X = 0.12 \mid Y = 0.03) = 0.3/0.5 = 0.6$.

$$
\mathbb{E}[X \mid Y = 0.03] = 0.05 \times 0.4 + 0.12 \times 0.6 = 0.02 + 0.072 = 0.092
$$

**(b) Compute $\mathbb{E}[X \mid Y = 0.08]$.**

**Solution**:
$P(Y = 0.08) = 0.1 + 0.4 = 0.5$.

$P(X = 0.05 \mid Y = 0.08) = 0.1/0.5 = 0.2$ and $P(X = 0.12 \mid Y = 0.08) = 0.4/0.5 = 0.8$.

$$
\mathbb{E}[X \mid Y = 0.08] = 0.05 \times 0.2 + 0.12 \times 0.8 = 0.01 + 0.096 = 0.106
$$

**(c) Write $\mathbb{E}[X \mid Y]$ as a function of $Y$.**

**Solution**:

$$
\mathbb{E}[X \mid Y] = 0.092 \cdot \mathbf{1}_{\{Y = 0.03\}} + 0.106 \cdot \mathbf{1}_{\{Y = 0.08\}}
$$

**(d) Verify the partial averaging property.**

**Solution**:
Check: $\mathbb{E}[\mathbb{E}[X \mid Y] \mathbf{1} _ {\{Y = 0.03\}}] = 0.092 \times 0.5 = 0.046$ and
$\mathbb{E}[X \mathbf{1} _ {\{Y = 0.03\}}] = 0.05 \times 0.2 + 0.12 \times 0.3 = 0.046$ $\checkmark$.

Check: $\mathbb{E}[\mathbb{E}[X \mid Y] \mathbf{1} _ {\{Y = 0.08\}}] = 0.106 \times 0.5 = 0.053$ and
$\mathbb{E}[X \mathbf{1} _ {\{Y = 0.08\}}] = 0.05 \times 0.1 + 0.12 \times 0.4 = 0.005 + 0.048 = 0.053$ $\checkmark$.

---

<a id="exercise-4-12"></a>
### Exercise 4.12: Continuous Conditional Expectation

**Given**: $(X, Y)$ jointly normal with $X \sim N(0.08, 0.04)$, $Y \sim N(0.06, 0.09)$, $\rho = 0.5$.

**(a) Compute $\mathbb{E}[X \mid Y = 0.10]$.**

**Solution**:
Using the formula: $\mathbb{E}[X \mid Y = y] = \mu_X + \rho(\sigma_X/\sigma_Y)(y - \mu_Y)$.

$\mu_X = 0.08$, $\sigma_X = \sqrt{0.04} = 0.2$, $\mu_Y = 0.06$, $\sigma_Y = \sqrt{0.09} = 0.3$, $\rho = 0.5$, $y = 0.10$.

$$
\begin{aligned}
\mathbb{E}[X \mid Y = 0.10] &= 0.08 + 0.5 \times (0.2/0.3) \times (0.10 - 0.06) \\
&= 0.08 + 0.5 \times (2/3) \times 0.04 = 0.08 + 0.0133 = 0.0933
\end{aligned}
$$

**(b) Compute $\mathbb{E}[X \mid Y = 0.02]$.**

**Solution**:

$$
\begin{aligned}
\mathbb{E}[X \mid Y = 0.02] &= 0.08 + 0.5 \times (0.2/0.3) \times (0.02 - 0.06) \\
&= 0.08 + 0.5 \times (2/3) \times (-0.04) = 0.08 - 0.0133 = 0.0667
\end{aligned}
$$

**(c) Find the conditional variance $\mathrm{Var}(X \mid Y = y)$.**

**Solution**:
For joint normal: $\mathrm{Var}(X \mid Y = y) = \sigma_X^2 (1 - \rho^2) = 0.04 \times (1 - 0.25) = 0.04 \times 0.75 = 0.03$.

**(d) What happens when $\rho = 0$? When $\rho = 1$?**

**Solution**:
- When $\rho = 0$: $\mathbb{E}[X \mid Y = y] = \mu_X = 0.08$ (independence).
- When $\rho = 1$: $\mathbb{E}[X \mid Y = y] = \mu_X + (\sigma_X/\sigma_Y)(y - \mu_Y) = 0.08 + (0.2/0.3)(y - 0.06)$ (perfect correlation).

---

<a id="exercise-4-13"></a>
### Exercise 4.13: Special Cases

**(a) If $\mathcal{G} = \{\emptyset, \Omega\}$, show that $\mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X]$.**

**Solution**:
We need to show that $\mathbb{E}[X]$ satisfies the definition of conditional expectation.

For any $A \in \mathcal{G}$, either $A = \emptyset$ or $A = \Omega$.

- If $A = \emptyset$: $\mathbb{E}[\mathbb{E}[X] \mathbf{1} _ \emptyset] = \mathbb{E}[X] \times 0 = 0 = \mathbb{E}[X \mathbf{1} _ \emptyset]$ $\checkmark$.
- If $A = \Omega$: $\mathbb{E}[\mathbb{E}[X] \mathbf{1} _ \Omega] = \mathbb{E}[X] \times 1 = \mathbb{E}[X] = \mathbb{E}[X \mathbf{1} _ \Omega]$ $\checkmark$.

**(b) If $\mathcal{G} = \mathcal{F}$, show that $\mathbb{E}[X \mid \mathcal{G}] = X$.**

**Solution**:
We need to show that $X$ satisfies the definition. Since $X$ is $\mathcal{F}$-measurable by assumption — it is a random variable on the probability space $\Omega$ with $\sigma$-algebra $\mathcal{F}$ and measure $\mathbb{P}$ — it is automatically $\mathcal{G}$-measurable when $\mathcal{G} = \mathcal{F}$, so $X$ is itself a valid version of $\mathbb{E}[X \mid \mathcal{G}]$.

For any $A \in \mathcal{F}$: $\mathbb{E}[X \mathbf{1}_A] = \mathbb{E}[X \mathbf{1}_A]$ (trivially true) $\checkmark$.

**(c) If $\mathcal{G} = \sigma(Y)$, explain why $\mathbb{E}[X \mid \mathcal{G}]$ is a function of $Y$.**

**Solution**:
Since $\mathbb{E}[X \mid \mathcal{G}]$ must be $\mathcal{G}$-measurable and $\mathcal{G} = \sigma(Y)$, any $\mathcal{G}$-measurable function must be a function of $Y$ (Doob–Dynkin lemma). Therefore, $\mathbb{E}[X \mid \mathcal{G}] = f(Y)$ for some function $f$.

---

<a id="exercise-4-14"></a>
### Exercise 4.14: Best Predictor Property

(Assume $X \in L^2(\Omega, \mathcal{F}, \mathbb{P})$, i.e., $\mathbb{E}[X^2] \lt \infty$. The $L^2$ assumption is what gives us an inner product / Hilbert-space structure and lets us talk about orthogonal projection; without it, $\mathbb{E}[X \mid \mathcal{G}]$ still exists for $X \in L^1$, but the variational characterization "minimizes mean-squared error" only makes sense in $L^2$.)

**(a) Show that $\mathbb{E}[X \mid \mathcal{G}]$ minimizes $\mathbb{E}[(X - Y)^2]$ over all $\mathcal{G}$-measurable $Y$.**

**Solution**:
Let $Y$ be any $\mathcal{G}$-measurable random variable. Then:

$$
\begin{aligned}
\mathbb{E}[(X - Y)^2] &= \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}] + \mathbb{E}[X \mid \mathcal{G}] - Y)^2] \\
&= \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2] + \mathbb{E}[(\mathbb{E}[X \mid \mathcal{G}] - Y)^2] \\
&\quad + 2 \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])(\mathbb{E}[X \mid \mathcal{G}] - Y)]
\end{aligned}
$$

The cross term is zero because $X - \mathbb{E}[X \mid \mathcal{G}]$ is orthogonal to all $\mathcal{G}$-measurable functions.

Therefore:

$$
\mathbb{E}[(X - Y)^2] = \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2] + \mathbb{E}[(\mathbb{E}[X \mid \mathcal{G}] - Y)^2] \ge \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2]
$$

Equality holds when $Y = \mathbb{E}[X \mid \mathcal{G}]$.

**(b) What is the minimum value of $\mathbb{E}[(X - Y)^2]$?**

**Solution**:
The minimum value is $\mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2] = \mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})]$. (By definition $\mathrm{Var}(X \mid \mathcal{G}) = \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2 \mid \mathcal{G}]$, so the tower property gives $\mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2] = \mathbb{E}[\mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2 \mid \mathcal{G}]] = \mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})]$.)

**(c) Interpret this in terms of prediction error.**

**Financial interpretation**: The conditional expectation gives the best possible prediction using available information, and the prediction error is measured by the conditional variance.

---

<a id="exercise-4-15"></a>
### Exercise 4.15: Partial Averaging Verification

**Given**: Same joint distribution as Exercise 4.11.

**(a) Verify that $\mathbb{E}[\mathbb{E}[X \mid Y] \mathbf{1} _ {\{Y = 0.03\}}] = \mathbb{E}[X \mathbf{1} _ {\{Y = 0.03\}}]$.**

**Solution**:
From Exercise 4.11:

$$
\mathbb{E}[\mathbb{E}[X \mid Y] \mathbf{1}_{\{Y = 0.03\}}] = 0.092 \times 0.5 = 0.046
$$

$$
\mathbb{E}[X \mathbf{1}_{\{Y = 0.03\}}] = 0.05 \times 0.2 + 0.12 \times 0.3 = 0.046 \quad\checkmark
$$

**(b) Verify that $\mathbb{E}[\mathbb{E}[X \mid Y] \mathbf{1} _ {\{Y = 0.08\}}] = \mathbb{E}[X \mathbf{1} _ {\{Y = 0.08\}}]$.**

**Solution**:

$$
\mathbb{E}[\mathbb{E}[X \mid Y] \mathbf{1}_{\{Y = 0.08\}}] = 0.106 \times 0.5 = 0.053
$$

$$
\mathbb{E}[X \mathbf{1}_{\{Y = 0.08\}}] = 0.05 \times 0.1 + 0.12 \times 0.4 = 0.053 \quad\checkmark
$$

**(c) Explain why this property is crucial for conditional expectation.**

**Solution**:
The partial averaging property ensures that the conditional expectation gives the same average as the original random variable on every event we can observe. This is what makes conditional expectation the "best predictor" — it's consistent with the actual random variable on all observable events.

---

## Section 4.4: Properties of Conditional Expectation

<a id="exercise-4-16"></a>
### Exercise 4.16: Linearity

**(a) Show that $\mathbb{E}[aX + bY \mid \mathcal{G}] = a \mathbb{E}[X \mid \mathcal{G}] + b \mathbb{E}[Y \mid \mathcal{G}]$.**

**Solution**:
Assume $X, Y \in L^1(\Omega, \mathcal{F}, \mathbb{P})$, so that $\mathbb{E}[X \mid \mathcal{G}]$ and $\mathbb{E}[Y \mid \mathcal{G}]$ are well-defined.

We need to show that $a \mathbb{E}[X \mid \mathcal{G}] + b \mathbb{E}[Y \mid \mathcal{G}]$ satisfies the definition of conditional expectation for $aX + bY$.

For any $A \in \mathcal{G}$:

$$
\begin{aligned}
\mathbb{E}[(a \mathbb{E}[X \mid \mathcal{G}] + b \mathbb{E}[Y \mid \mathcal{G}]) \mathbf{1}_A]
&= a \mathbb{E}[\mathbb{E}[X \mid \mathcal{G}] \mathbf{1}_A] + b \mathbb{E}[\mathbb{E}[Y \mid \mathcal{G}] \mathbf{1}_A] \\
&= a \mathbb{E}[X \mathbf{1}_A] + b \mathbb{E}[Y \mathbf{1}_A] = \mathbb{E}[(aX + bY) \mathbf{1}_A] \quad\checkmark
\end{aligned}
$$

**(b) Use this to compute $\mathbb{E}[2X - 3Y \mid \mathcal{G}]$ in terms of $\mathbb{E}[X \mid \mathcal{G}]$ and $\mathbb{E}[Y \mid \mathcal{G}]$.**

**Solution**:
$\mathbb{E}[2X - 3Y \mid \mathcal{G}] = 2 \mathbb{E}[X \mid \mathcal{G}] - 3 \mathbb{E}[Y \mid \mathcal{G}]$

---

<a id="exercise-4-17"></a>
### Exercise 4.17: Tower Property

**(a) Show that $\mathbb{E}[\mathbb{E}[X \mid \mathcal{F}_2] \mid \mathcal{F}_1] = \mathbb{E}[X \mid \mathcal{F}_1]$.**

**Solution**:
Assume $X \in L^1$.

We need to show that $\mathbb{E}[X \mid \mathcal{F}_1]$ satisfies the definition of conditional expectation for $\mathbb{E}[X \mid \mathcal{F}_2]$.

For any $A \in \mathcal{F}_1$ (which is also in $\mathcal{F}_2$ since $\mathcal{F}_1 \subseteq \mathcal{F}_2$):

$$
\begin{aligned}
\mathbb{E}[\mathbb{E}[X \mid \mathcal{F}_1] \mathbf{1}_A] &= \mathbb{E}[X \mathbf{1}_A] \quad \text{(by definition of } \mathbb{E}[X \mid \mathcal{F}_1]) \\
&= \mathbb{E}[\mathbb{E}[X \mid \mathcal{F}_2] \mathbf{1}_A] \quad \text{(by definition of } \mathbb{E}[X \mid \mathcal{F}_2]) \quad\checkmark
\end{aligned}
$$

**(b) Show that $\mathbb{E}[\mathbb{E}[X \mid \mathcal{G}]] = \mathbb{E}[X]$.**

**Solution**:
Take $\mathcal{F}_1 = \{\emptyset, \Omega\}$ and $\mathcal{F}_2 = \mathcal{G}$ in part (a):

$$
\mathbb{E}[\mathbb{E}[X \mid \mathcal{G}]] = \mathbb{E}[X \mid \{\emptyset, \Omega\}] = \mathbb{E}[X] \quad\checkmark
$$

**(c) Give a financial interpretation of the tower property.**

**Financial interpretation**: Information never decreases. If we first condition on more information and then condition on less information, we get the same result as conditioning directly on the less information. This is intuitive — we can't gain information by first using more information and then throwing some away.

---

<a id="exercise-4-18"></a>
### Exercise 4.18: Taking Out What's Known

**(a) Show that $\mathbb{E}[XY \mid \mathcal{G}] = Y \mathbb{E}[X \mid \mathcal{G}]$.**

**Solution**:
Assume $X \in L^1$ and either $Y$ bounded and $\mathcal{G}$-measurable, or $XY \in L^1$ with $Y$ $\mathcal{G}$-measurable. We need to show that $Y \mathbb{E}[X \mid \mathcal{G}]$ satisfies the definition of conditional expectation for $XY$.

For any $A \in \mathcal{G}$:

$$
\mathbb{E}[(Y \mathbb{E}[X \mid \mathcal{G}]) \mathbf{1}_A] = \mathbb{E}[Y \mathbf{1}_A \cdot \mathbb{E}[X \mid \mathcal{G}]]
$$

Since $Y \mathbf{1}_A$ is $\mathcal{G}$-measurable, we can use the partial averaging property:

$$
\mathbb{E}[Y \mathbf{1}_A \cdot \mathbb{E}[X \mid \mathcal{G}]] = \mathbb{E}[Y \mathbf{1}_A \cdot X] = \mathbb{E}[XY \mathbf{1}_A] \quad\checkmark
$$

(The partial-averaging identity is first established for indicators $Y = \mathbf{1}_B$, $B \in \mathcal{G}$, then extended to simple $\mathcal{G}$-measurable functions by linearity, to non-negative $\mathcal{G}$-measurable $Y$ by monotone convergence, and finally to general $\mathcal{G}$-measurable $Y$ by splitting $Y = Y^+ - Y^-$ — the standard measure-theoretic approximation argument.)

**(b) If $Y$ is constant, what does this become?**

**Solution**:
If $Y = c$ (constant), then:

$$
\mathbb{E}[cX \mid \mathcal{G}] = c \mathbb{E}[X \mid \mathcal{G}]
$$

**(c) Apply this to compute $\mathbb{E}[S_1 \cdot (S_2/S_1) \mid \sigma(S_1)]$ where $S_1$ and $S_2$ are stock prices.**

**Solution**:

$$
\mathbb{E}[S_1 \cdot (S_2/S_1) \mid \sigma(S_1)] = S_1 \cdot \mathbb{E}[S_2/S_1 \mid \sigma(S_1)] = S_1 \cdot \mathbb{E}[S_2/S_1 \mid S_1]
$$

Since $S_1$ is known, we can factor it out. Note also that $S_1 \cdot (S_2/S_1) = S_2$, so this expression is just $\mathbb{E}[S_2 \mid \sigma(S_1)]$ — the "take-out" identity is consistent with conditioning on $\sigma(S_1)$ directly.

---

<a id="exercise-4-19"></a>
### Exercise 4.19: Independence

**(a) Show that $\mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X]$.**

**Solution**:
Assume $X \in L^1$ and $X \perp \mathcal{G}$.

We need to show that $\mathbb{E}[X]$ satisfies the definition of conditional expectation.

For any $A \in \mathcal{G}$:

$$
\mathbb{E}[\mathbb{E}[X] \mathbf{1}_A] = \mathbb{E}[X] \mathbb{E}[\mathbf{1}_A] = \mathbb{E}[X] \mathbb{P}(A)
$$

Since $X \perp \mathcal{G}$, we have $X \perp \mathbf{1}_A$, so:

$$
\mathbb{E}[X \mathbf{1}_A] = \mathbb{E}[X] \mathbb{E}[\mathbf{1}_A] = \mathbb{E}[X] \mathbb{P}(A) \quad\checkmark
$$

**(b) Give an example where this property is useful in finance.**

**Solution**:
If a stock's return is independent of market conditions, then the expected return doesn't change when we condition on market information. This means the stock's performance is not affected by market factors.

**(c) What does this say about prediction when variables are independent?**

**Solution**:
If $X$ is independent of the information $\mathcal{G}$, then knowing $\mathcal{G}$ doesn't help us predict $X$. The best prediction is just the unconditional expectation.

---

<a id="exercise-4-20"></a>
### Exercise 4.20: Monotonicity

**(a) Show that $\mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[Y \mid \mathcal{G}]$.**

**Solution**:
Since $X \le Y$ almost surely, we have $X \mathbf{1}_A \le Y \mathbf{1}_A$ for any $A \in \mathcal{G}$.

Taking expectations: $\mathbb{E}[X \mathbf{1}_A] \le \mathbb{E}[Y \mathbf{1}_A]$.

By definition of conditional expectation:

$$
\mathbb{E}[\mathbb{E}[X \mid \mathcal{G}] \mathbf{1}_A] \le \mathbb{E}[\mathbb{E}[Y \mid \mathcal{G}] \mathbf{1}_A]
$$

This must hold for all $A \in \mathcal{G}$, which implies $\mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[Y \mid \mathcal{G}]$ almost surely.

**(b) Use this to show that if $X \ge 0$, then $\mathbb{E}[X \mid \mathcal{G}] \ge 0$.**

**Solution**:
Apply (a) to the pair $(0, X)$: since $0 \le X$, we get $\mathbb{E}[0 \mid \mathcal{G}] \le \mathbb{E}[X \mid \mathcal{G}]$, i.e., $0 \le \mathbb{E}[X \mid \mathcal{G}]$.

**(c) Give a financial interpretation of monotonicity.**

**Financial interpretation**: If one investment always performs better than another, then the expected performance conditional on any information will also be better. This ensures that conditional expectations preserve the ordering of investments.

---

## Section 4.5: Conditional Variance and Higher Moments

<a id="exercise-4-21"></a>
### Exercise 4.21: Law of Total Variance

(Assume $X \in L^2(\Omega, \mathcal{F}, \mathbb{P})$. The identity below requires $X$ to have a finite second moment so that all three terms — $\mathrm{Var}(X)$, $\mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})]$, and $\mathrm{Var}(\mathbb{E}[X \mid \mathcal{G}])$ — are well-defined and finite.)

**(a) Prove that $\mathrm{Var}(X) = \mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})] + \mathrm{Var}(\mathbb{E}[X \mid \mathcal{G}])$.**

**Solution**:

$$
\begin{aligned}
\mathrm{Var}(X) &= \mathbb{E}[(X - \mathbb{E}[X])^2] \\
&= \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}] + \mathbb{E}[X \mid \mathcal{G}] - \mathbb{E}[X])^2] \\
&= \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2] + \mathbb{E}[(\mathbb{E}[X \mid \mathcal{G}] - \mathbb{E}[X])^2] \\
&\quad + 2\mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])(\mathbb{E}[X \mid \mathcal{G}] - \mathbb{E}[X])]
\end{aligned}
$$

The cross term is zero because $X - \mathbb{E}[X \mid \mathcal{G}]$ is orthogonal to $\mathbb{E}[X \mid \mathcal{G}] - \mathbb{E}[X]$.

Therefore: $\mathrm{Var}(X) = \mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})] + \mathrm{Var}(\mathbb{E}[X \mid \mathcal{G}])$ $\checkmark$

**(b) Interpret each term in the context of portfolio risk.**

**Solution**:
- $\mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})]$: Idiosyncratic risk — risk that can't be eliminated even with perfect information about $\mathcal{G}$.
- $\mathrm{Var}(\mathbb{E}[X \mid \mathcal{G}])$: Systematic risk — risk due to variability in the conditional expectation as $\mathcal{G}$ changes.
- **Total risk**: Sum of idiosyncratic and systematic risk.

**ANOVA-style decomposition diagram**

The law of total variance partitions total variance into a "between-group" piece (variance of conditional means) and a "within-group" piece (mean of conditional variances). For an ANOVA reader: $\mathcal{G}$ plays the role of "group labels", $\mathbb{E}[X \mid \mathcal{G}]$ is the per-group mean, and $\mathrm{Var}(X \mid \mathcal{G})$ is the per-group dispersion.

```
   Total variance  Var(X)  =  Var( E[X|G] )  +  E[ Var(X|G) ]

   +--------------------------------------------+
   |                                            |
   |     E[ Var(X|G) ]    <- within-group var   |
   |  (average conditional variance; scatter    |
   |   of X around each conditional mean)       |
   |                                            |
   +--------------------------------------------+
   |                                            |
   |     Var( E[X|G] )    <- between-group var  |
   |  (variance of the conditional means;       |
   |   the "explained" / systematic piece)      |
   |                                            |
   +--------------------------------------------+
                ANOVA-style decomposition
```

The "explained" piece grows when $\mathcal{G}$ is more informative about $X$ — in the extreme where $X$ is $\mathcal{G}$-measurable, $\mathrm{Var}(X \mid \mathcal{G}) = 0$ and **all** the variance lives in $\mathrm{Var}(\mathbb{E}[X \mid \mathcal{G}])$. At the other extreme, when $X \perp \mathcal{G}$, $\mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X]$ is constant, so $\mathrm{Var}(\mathbb{E}[X \mid \mathcal{G}]) = 0$ and the conditional variance carries the whole load. Real-world signals sit between these poles, and the **fraction** of total variance in the upper box quantifies how much $\mathcal{G}$ "buys" you for prediction.

**(c) When is $\mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})] = 0$? When is $\mathrm{Var}(\mathbb{E}[X \mid \mathcal{G}]) = 0$?**

**Solution**:
- $\mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})] = 0$ when $X$ is completely determined by $\mathcal{G}$ (no remaining uncertainty).
- $\mathrm{Var}(\mathbb{E}[X \mid \mathcal{G}]) = 0$ when $\mathbb{E}[X \mid \mathcal{G}]$ is constant — for example, when $X$ is independent of $\mathcal{G}$ (constant conditional mean is weaker than independence).

---

<a id="exercise-4-22"></a>
### Exercise 4.22: Conditional Variance Computation

**Given**: $(X, Y)$ jointly normal with $X \sim N(0.08, 0.04)$, $Y \sim N(0.06, 0.09)$, $\rho = 0.3$.

**(a) Compute $\mathrm{Var}(X \mid Y = 0.10)$.**

**Solution**:
For joint normal:

$$
\mathrm{Var}(X \mid Y = y) = \sigma_X^2 (1 - \rho^2) = 0.04 \times (1 - 0.09) = 0.04 \times 0.91 = 0.0364
$$

**(b) Compute $\mathrm{Var}(X \mid Y = 0.02)$.**

**Solution**:
$\mathrm{Var}(X \mid Y = 0.02) = 0.0364$ (same as part (a) — conditional variance doesn't depend on the value of $Y$ for joint normal).

**(c) How does the conditional variance depend on $Y$?**

**Solution**:
For joint normal distributions, the conditional variance is constant and doesn't depend on the value of $Y$. This is a special property of the normal distribution.

---

<a id="exercise-4-23"></a>
### Exercise 4.23: GARCH Model

**Given**: GARCH(1,1) model $\sigma_t^2 = \omega + \alpha \varepsilon_{t-1}^2 + \beta \sigma_{t-1}^2$ with $\omega = 0.0001$, $\alpha = 0.05$, $\beta = 0.9$.

**(a) If $\varepsilon_{t-1} = 0.03$ and $\sigma_{t-1}^2 = 0.0009$, compute $\sigma_t^2$.**

**Solution**:

$$
\begin{aligned}
\sigma_t^2 &= 0.0001 + 0.05 \times (0.03)^2 + 0.9 \times 0.0009 \\
&= 0.0001 + 0.05 \times 0.0009 + 0.9 \times 0.0009 \\
&= 0.0001 + 0.000045 + 0.00081 = 0.000955
\end{aligned}
$$

**(b) What is the long-run variance $\lim_{t \to \infty} \sigma_t^2$?**

**Solution**:
In steady state: $\sigma^2 = \omega + \alpha \sigma^2 + \beta \sigma^2$, so

$$
\sigma^2 = \frac{\omega}{1 - \alpha - \beta} = \frac{0.0001}{1 - 0.05 - 0.9} = \frac{0.0001}{0.05} = 0.002
$$

**(c) Interpret the parameters $\alpha$ and $\beta$.**

**Solution**:
- $\alpha = 0.05$: Impact of yesterday's shock on today's volatility (5% of squared shock).
- $\beta = 0.9$: Persistence of volatility (90% of yesterday's volatility carries over).
- $\alpha + \beta = 0.95$: High persistence, meaning volatility shocks have long-lasting effects.

---

<a id="exercise-4-24"></a>
### Exercise 4.24: Portfolio Risk Decomposition

**Given**: Portfolio returns $R_p = w_1 R_1 + w_2 R_2$ where $w_1 + w_2 = 1$, and $\mathcal{F}$ represents market information.

**(a) Apply the law of total variance to $\mathrm{Var}(R_p)$.**

**Solution**:

$$
\mathrm{Var}(R_p) = \mathbb{E}[\mathrm{Var}(R_p \mid \mathcal{F})] + \mathrm{Var}(\mathbb{E}[R_p \mid \mathcal{F}])
$$

**(b) Identify the systematic and idiosyncratic risk components.**

**Solution**:
- $\mathbb{E}[\mathrm{Var}(R_p \mid \mathcal{F})]$: Idiosyncratic risk — portfolio risk that can't be predicted from market factors.
- $\mathrm{Var}(\mathbb{E}[R_p \mid \mathcal{F}])$: Systematic risk — portfolio risk due to sensitivity to market factors.

**(c) How does diversification affect each component?**

**Solution**:
- **Idiosyncratic risk**: Can be reduced through diversification (more assets, lower individual weights).
- **Systematic risk**: Cannot be diversified away — depends on market factor exposure.

---

<a id="exercise-4-25"></a>
### Exercise 4.25: Conditional Covariance

**(a) Show that $\mathrm{Cov}(X, Y \mid \mathcal{G}) = \mathbb{E}[XY \mid \mathcal{G}] - \mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}]$.**

**Solution**:

$$
\begin{aligned}
\mathrm{Cov}(X, Y \mid \mathcal{G})
&= \mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])(Y - \mathbb{E}[Y \mid \mathcal{G}]) \mid \mathcal{G}] \\
&= \mathbb{E}[XY \mid \mathcal{G}] - \mathbb{E}[X \mathbb{E}[Y \mid \mathcal{G}] \mid \mathcal{G}] - \mathbb{E}[\mathbb{E}[X \mid \mathcal{G}] Y \mid \mathcal{G}] + \mathbb{E}[\mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}] \mid \mathcal{G}] \\
&= \mathbb{E}[XY \mid \mathcal{G}] - \mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}] - \mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}] + \mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}] \\
&= \mathbb{E}[XY \mid \mathcal{G}] - \mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}] \quad\checkmark
\end{aligned}
$$

**(b) If $X$ and $Y$ are independent given $\mathcal{G}$, what is $\mathrm{Cov}(X, Y \mid \mathcal{G})$?**

**Solution**:
If $X \perp Y$ given $\mathcal{G}$, then $\mathbb{E}[XY \mid \mathcal{G}] = \mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}]$, so:

$$
\mathrm{Cov}(X, Y \mid \mathcal{G}) = \mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}] - \mathbb{E}[X \mid \mathcal{G}] \mathbb{E}[Y \mid \mathcal{G}] = 0
$$

**(c) Give a financial example where conditional covariance is important.**

**Solution**:
In portfolio optimization, we need to know how assets covary given market conditions. For example, during market stress, correlations between assets may increase, affecting portfolio risk. Conditional covariance helps us understand these dynamic relationships.

---

## Comprehensive Chapter Exercises

<a id="exercise-4-26"></a>
### Exercise 4.26: Portfolio Optimization

**Given**: Two assets with expected returns 10% and 8%, volatilities 20% and 15%, correlation 0.3.

**(a) Find the portfolio weights that minimize variance for a given expected return.**

**Solution**:
Since no target return is specified, we compute the global minimum-variance weights.
Let $w$ be the weight in asset 1. The portfolio variance is:

$$
\begin{aligned}
\mathrm{Var}(R_p) &= w^2 \sigma_1^2 + (1 - w)^2 \sigma_2^2 + 2 w (1 - w) \rho \sigma_1 \sigma_2 \\
&= w^2 (0.04) + (1 - w)^2 (0.0225) + 2 w (1 - w)(0.3)(0.2)(0.15) \\
&= 0.04 w^2 + 0.0225 (1 - w)^2 + 0.018 w (1 - w)
\end{aligned}
$$

Taking derivative and setting to zero:

$$
\begin{aligned}
\frac{d}{dw} \mathrm{Var}(R_p) &= 0.08 w - 0.045 (1 - w) + 0.018 (1 - 2w) = 0 \\
0.08 w - 0.045 + 0.045 w + 0.018 - 0.036 w &= 0 \\
0.089 w &= 0.027 \\
w &= 0.303
\end{aligned}
$$

So: $w_1 = 0.303$, $w_2 = 0.697$.

**(b) Compute the minimum variance portfolio.**

**Solution**:
Using the weights from part (a):

$$
\begin{aligned}
\sigma_p^2 &= 0.303^2 (0.04) + 0.697^2 (0.0225) + 2 (0.303)(0.697)(0.009) \\
&= 0.00367 + 0.01093 + 0.00380 = 0.01840
\end{aligned}
$$

$\sigma_p \approx 0.1357$, i.e., 13.56%.

**(c) Find the portfolio with maximum Sharpe ratio (assuming risk-free rate 3%).**

**Solution**:
The Sharpe ratio is $(\mu_p - r_f)/\sigma_p$, and the **tangency portfolio** (max-Sharpe) is *not* the minimum-variance portfolio in general. With a risk-free asset available, the tangency-portfolio weights (before normalization) solve:

$$
w \propto \Sigma^{-1} (\mu - r_f \mathbf{1})
$$

where $\Sigma$ is the covariance matrix of the risky assets and $\mu$ is the vector of expected returns.

**Step 1**: Build the covariance matrix. With $\sigma_1 = 0.20$, $\sigma_2 = 0.15$, $\rho = 0.3$, the off-diagonal entry is $\rho \sigma_1 \sigma_2 = 0.3 \times 0.20 \times 0.15 = 0.009$:

$$
\Sigma = \begin{pmatrix} 0.04 & 0.009 \\ 0.009 & 0.0225 \end{pmatrix}
$$

**Step 2**: Invert $\Sigma$. For a $2 \times 2$ matrix the determinant is

$$
\det(\Sigma) = (0.04)(0.0225) - (0.009)^2 = 0.0009 - 0.000081 = 0.000819
$$

and the inverse is

$$
\Sigma^{-1} = \frac{1}{0.000819} \begin{pmatrix} 0.0225 & -0.009 \\ -0.009 & 0.04 \end{pmatrix} \approx \begin{pmatrix} 27.473 & -10.989 \\ -10.989 & 48.840 \end{pmatrix}
$$

**Step 3**: Excess return vector $\mu - r_f \mathbf{1} = (0.10 - 0.03,\ 0.08 - 0.03) = (0.07, 0.05)$.

**Step 4**: Multiply $\Sigma^{-1} (\mu - r_f \mathbf{1})$:

$$
\begin{aligned}
\tilde w_1 &= 27.473 \times 0.07 + (-10.989) \times 0.05 = 1.9231 - 0.5495 = 1.3736 \\
\tilde w_2 &= -10.989 \times 0.07 + 48.840 \times 0.05 = -0.7692 + 2.4420 = 1.6728
\end{aligned}
$$

**Step 5**: Normalize so weights sum to 1 (the tangency portfolio is defined up to a scalar; we pick the fully invested risky portfolio):

$$
\tilde w_1 + \tilde w_2 = 1.3736 + 1.6728 = 3.0464
$$

$$
w_1 = 1.3736 / 3.0464 \approx 0.451, \qquad w_2 = 1.6728 / 3.0464 \approx 0.549
$$

**Step 6**: Portfolio mean, variance, and Sharpe ratio.

$$
\mu_p = 0.451 (0.10) + 0.549 (0.08) = 0.0451 + 0.0439 = 0.0890
$$

$$
\begin{aligned}
\sigma_p^2 &= (0.451)^2 (0.04) + (0.549)^2 (0.0225) + 2 (0.451)(0.549)(0.009) \\
&= 0.00814 + 0.00678 + 0.00446 = 0.01937
\end{aligned}
$$

$$
\sigma_p = \sqrt{0.01937} \approx 0.1392
$$

$$
\text{Sharpe} = (0.0890 - 0.03)/0.1392 = 0.0590/0.1392 \approx \mathbf{0.424}
$$

**Verification**: The Sharpe of the tangency portfolio (0.424) exceeds the Sharpe of the minimum-variance portfolio from part (b), $(0.0861 - 0.03)/0.1357 \approx 0.413$. This is expected — the tangency portfolio is by construction the risky-asset mix with the highest Sharpe ratio.

**Financial interpretation**: Asset A's higher excess return per unit of own-volatility tilts the tangency portfolio away from the minimum-variance allocation (which was heavy in the lower-volatility asset B). The tangency portfolio lies on the efficient frontier and, when combined with the risk-free asset on a capital allocation line, delivers the highest Sharpe ratio achievable.

---

<a id="exercise-4-27"></a>
### Exercise 4.27: Option Pricing Setup

**Given**: Stock with $S_0 = 100$ USD, log-return $R \sim N(0.05, 0.04)$ over one year.

**(a) Compute $\mathbb{E}[S_1]$ where $S_1 = S_0 e^R$.**

**Solution**:
Using the moment generating function for normal random variables:

$$
\mathbb{E}[S_1] = S_0 \mathbb{E}[e^R] = S_0 \cdot M_R(1) = S_0 e^{\mu + \sigma^2/2}
= 100 e^{0.05 + 0.04/2} = 100 e^{0.07} \approx 100 (1.0725) = \mathbf{107.25 \text{ USD}}
$$

**Financial interpretation**: The expected stock price after one year is USD 107.25, representing a 7.25% expected growth.

**(b) Compute $\mathrm{Var}(S_1)$.**

**Solution**:
For $S_1 = S_0 e^R$ where $R \sim N(\mu, \sigma^2)$, the variance is:

$$
\begin{aligned}
\mathrm{Var}(S_1) &= (\mathbb{E}[S_1])^2 (e^{\sigma^2} - 1) = S_0^2 e^{2\mu + \sigma^2} (e^{\sigma^2} - 1) \\
&= 100^2 e^{2(0.05) + 0.04} (e^{0.04} - 1) \\
&= 10000 e^{0.14} (e^{0.04} - 1) \\
&= 10000 (1.15027)(1.04081 - 1) \\
&= 10000 (1.15027)(0.04081) \\
&= \mathbf{469.44}
\end{aligned}
$$

Standard deviation: $\sigma_{S_1} = \sqrt{469.44} \approx 21.67$ USD.

**(c) Find the probability that $S_1 \gt 110$ USD.**

**Solution**:

$$
P(S_1 \gt 110) = P(S_0 e^R \gt 110) = P(e^R \gt 1.1) = P(R \gt \ln(1.1)) = P(R \gt 0.0953)
$$

Since $R \sim N(0.05, 0.04)$:

$$
\begin{aligned}
P(R \gt 0.0953) &= 1 - \Phi((0.0953 - 0.05)/\sqrt{0.04}) \\
&= 1 - \Phi(0.0453/0.2) \\
&= 1 - \Phi(0.2265) \\
&= 1 - 0.5896 \\
&= \mathbf{0.410}
\end{aligned}
$$

So $P(S_1 \gt 110) \approx 0.410$, or 41.0%.

**(d) Compute $\mathbb{E}[\max(S_1 - 105, 0)]$ (call option payoff).**

**Solution**:
We need to compute the expected value of the call option payoff. Let $K = 105$.

**Step 1**: Since $S_1 = 100 e^R$, the payoff is $\max(100 e^R - 105, 0)$.

**Step 2**: This is positive when $e^R \gt 1.05$, i.e., $R \gt \ln(1.05) = 0.0488$.

**Step 3**: Split the expectation:

$$
\mathbb{E}[\max(S_1 - K, 0)] = \int_{\ln(1.05)}^{\infty} (100 e^r - 105) f_R(r) dr
$$

where $f_R(r) = (1/\sqrt{2\pi\sigma^2}) \exp(-(r - \mu)^2/(2\sigma^2))$.

**Step 4**: This can be written as:

$$
\mathbb{E}[\max(S_1 - K, 0)] = 100 \mathbb{E}[e^R \mathbf{1}_{\{R \gt \ln(1.05)\}}] - 105 P(R \gt \ln(1.05))
$$

**Step 5**: The first term (use the lognormal partial-moment identity, with argument $(\mu + \sigma^2 - \ln(1.05))/\sigma$):

$$
\begin{aligned}
\mathbb{E}[e^R \mathbf{1}_{\{R \gt \ln(1.05)\}}]
&= e^{\mu + \sigma^2/2} \Phi((\mu + \sigma^2 - \ln(1.05))/\sigma) \\
&= e^{0.07} \Phi((0.05 + 0.04 - 0.0488)/0.2) \\
&= 1.0725 \cdot \Phi(0.0412/0.2) \\
&= 1.0725 \cdot \Phi(0.2060) \\
&= 1.0725 \cdot 0.5816 \\
&= 0.6238
\end{aligned}
$$

**Step 6**: The second term:

$$
\begin{aligned}
P(R \gt \ln(1.05)) &= 1 - \Phi((\ln(1.05) - 0.05)/0.2) \\
&= 1 - \Phi(-0.006) \\
&= \Phi(0.006) \\
&\approx 0.5024
\end{aligned}
$$

**Step 7**: Final result:

$$
\begin{aligned}
\mathbb{E}[\max(S_1 - 105, 0)] &= 100 (0.6238) - 105 (0.5024) \\
&= 62.38 - 52.75 \\
&= \mathbf{9.63 \text{ USD}}
\end{aligned}
$$

**Financial interpretation**: The expected payoff of a call option struck at USD 105 is USD 9.63. Note that this is the undiscounted expected payoff; the present value would be $e^{-r} \cdot 9.63$ USD where $r$ is the risk-free rate.

---

<a id="exercise-4-28"></a>
### Exercise 4.28: Risk Attribution

**Given**: Portfolio $R_p = 0.6 R_A + 0.4 R_B$ where $R_A \sim N(0.08, 0.04)$, $R_B \sim N(0.06, 0.09)$, $\mathrm{Cov}(R_A, R_B) = 0.02$, and $\mathcal{F}$ represents market factors.

**(a) Decompose $\mathrm{Var}(R_p)$ into systematic and idiosyncratic components.**

**Solution**:

$$
\mathrm{Var}(R_p) = \mathbb{E}[\mathrm{Var}(R_p \mid \mathcal{F})] + \mathrm{Var}(\mathbb{E}[R_p \mid \mathcal{F}])
$$

First, compute total variance:

$$
\mathrm{Var}(R_p) = 0.6^2 (0.04) + 0.4^2 (0.09) + 2 (0.6)(0.4)(0.02) = 0.0144 + 0.0144 + 0.0096 = 0.0384
$$

**Sketch under a single-factor structure**: Assume each asset $i$ has return $R_i = \alpha_i + \beta_i \mathcal{F} + \varepsilon_i$ with $\varepsilon_i$ independent of $\mathcal{F}$ and of the other idiosyncratic terms. Then $R_p = \alpha_p + \beta_p \mathcal{F} + \varepsilon_p$ where $\beta_p = w_A \beta_A + w_B \beta_B$ and $\varepsilon_p = w_A \varepsilon_A + w_B \varepsilon_B$. The decomposition becomes:
- **Systematic part**: $\mathrm{Var}(\mathbb{E}[R_p \mid \mathcal{F}]) = \beta_p^2 \cdot \mathrm{Var}(\mathcal{F})$ — driven by exposure to the common factor.
- **Idiosyncratic part**: $\mathbb{E}[\mathrm{Var}(R_p \mid \mathcal{F})] = \mathrm{Var}(\varepsilon_p) = w_A^2 \mathrm{Var}(\varepsilon_A) + w_B^2 \mathrm{Var}(\varepsilon_B)$ — the weighted residual variance.

Without specifying $\beta_A$, $\beta_B$, and $\mathrm{Var}(\mathcal{F})$ we cannot pin down the split numerically; what we know is that the two pieces must sum to 0.0384.

**(b) Compute the contribution of each asset to portfolio risk.**

**Solution**:
- Asset A contribution: $0.6^2 (0.04) = 0.0144$ (37.5%).
- Asset B contribution: $0.4^2 (0.09) = 0.0144$ (37.5%).
- Covariance contribution: $2 (0.6)(0.4)(0.02) = 0.0096$ (25%).

**(c) How would the decomposition change if the assets were independent?**

**Solution**:
If independent, $\mathrm{Cov}(R_A, R_B) = 0$, so:

$$
\mathrm{Var}(R_p) = 0.6^2 (0.04) + 0.4^2 (0.09) = 0.0144 + 0.0144 = 0.0288
$$

The covariance contribution of 0.0096 would disappear, reducing total variance by 25%.

---

<a id="exercise-4-29"></a>
### Exercise 4.29: Conditional Expectations in Trading

**Given**: Signal $S$ and returns $R$ with joint distribution:
- $P(S = 1, R = 0.05) = 0.3$
- $P(S = 1, R = -0.02) = 0.2$
- $P(S = 0, R = 0.05) = 0.2$
- $P(S = 0, R = -0.02) = 0.3$

**(a) Compute $\mathbb{E}[R \mid S = 1]$ and $\mathbb{E}[R \mid S = 0]$.**

**Solution**:
$P(S = 1) = 0.3 + 0.2 = 0.5$ and $P(S = 0) = 0.2 + 0.3 = 0.5$.

$$
\mathbb{E}[R \mid S = 1] = 0.05 \times (0.3/0.5) + (-0.02) \times (0.2/0.5) = 0.03 - 0.008 = 0.022
$$

$$
\mathbb{E}[R \mid S = 0] = 0.05 \times (0.2/0.5) + (-0.02) \times (0.3/0.5) = 0.02 - 0.012 = 0.008
$$

**(b) What is the optimal trading strategy based on the signal?**

**Solution**:
Since $\mathbb{E}[R \mid S = 1] = 0.022 \gt 0$ and $\mathbb{E}[R \mid S = 0] = 0.008 \gt 0$, both signals suggest positive expected returns. However, the signal value $S=1$ carries the much stronger conditional mean. The pedagogical point of conditioning is to *discriminate*: when the signal is informative, the optimal policy concentrates capital on the high-conditional-mean state.

**Strategy used below**: long 1 unit of the asset when $S = 1$, and hold no position when $S = 0$. (This is the most natural "signal-driven" rule; any positive multiple gives the same Sharpe ratio for the strategy.)

**(c) Compute the expected profit from this strategy.**

**Solution**:
Under the strategy "long 1 unit when $S=1$, 0 when $S=0$", profit per period equals $R \cdot \mathbf{1}_{\{S=1\}}$, so:

$$
\mathbb{E}[\text{profit}] = \mathbb{E}[R \cdot \mathbf{1}_{\{S=1\}}] = \mathbb{P}(S=1) \cdot \mathbb{E}[R \mid S=1] = 0.5 \times 0.022 = \mathbf{0.011}
$$

That is, expected profit ≈ 1.1% per period.

**Comparison to "always long"**: A static long-only strategy has expected return $\mathbb{E}[R] = 0.5 \times 0.022 + 0.5 \times 0.008 = 0.015$ per period (1.5%) — higher in raw expectation, but it pays for that by taking the $S=0$ state's lower expected return. The signal-conditional strategy is preferred when the conditional variance during $S=0$ states makes the lower-mean state unprofitable on a risk-adjusted basis, or in a richer model where $S=0$ carries actively negative conditional returns. Here it serves as the illustration of how conditioning on $\mathcal{G} = \sigma(S)$ translates into an executable trading rule.

---

<a id="exercise-4-30"></a>
### Exercise 4.30: Advanced - Martingale Property

**(a) Show that if $S_t$ is a martingale, then $\mathbb{E}[S_T \mid \mathcal{F}_t] = S_t$ for $t \le T$.**

**Solution**:
This is the definition of a martingale. A process $(S_t)$ is a martingale if:
1. $S_t$ is adapted to $\mathcal{F}_t$.
2. $\mathbb{E}[|S_t|] \lt \infty$ for all $t$.
3. $\mathbb{E}[S_T \mid \mathcal{F}_t] = S_t$ for all $t \le T$.

**(b) If $S_t$ follows geometric Brownian motion $dS_t = \mu S_t dt + \sigma S_t dW_t$, under what conditions is $S_t$ a martingale?**

**Solution**:
For $S_t$ to be a martingale, we need $\mathbb{E}[S_T \mid \mathcal{F}_t] = S_t$.

The solution to the SDE is: $S_T = S_t \exp((\mu - \sigma^2/2)(T - t) + \sigma (W_T - W_t))$.

$$
\begin{aligned}
\mathbb{E}[S_T \mid \mathcal{F}_t]
&= S_t \exp((\mu - \sigma^2/2)(T - t)) \mathbb{E}[\exp(\sigma (W_T - W_t)) \mid \mathcal{F}_t] \\
&= S_t \exp((\mu - \sigma^2/2)(T - t)) \exp(\sigma^2 (T - t)/2) \\
&= S_t \exp(\mu (T - t))
\end{aligned}
$$

For this to equal $S_t$, we need $\mu = 0$.

**(c) What does this imply about option pricing?**

**Solution**:
If discounted stock prices $e^{-rt} S_t$ are martingales under the risk-neutral measure (under $\mathbb{Q}$ the un-discounted $S_t$ carries drift $r$, not zero), then option prices can be computed as discounted expectations of payoffs under that measure. This is the foundation of risk-neutral pricing in the Black-Scholes framework.

---

*End of Chapter 4 Solutions*

> **Note**: These solutions provide comprehensive step-by-step derivations for all exercises in Chapter 4. Each solution includes mathematical rigor, financial interpretation, and verification steps to ensure complete understanding of the concepts.
