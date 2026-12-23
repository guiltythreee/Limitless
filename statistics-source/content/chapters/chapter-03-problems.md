# Statistics · Chapter 3 — Long Problems (54)

**Sampling Distributions: LLN, CLT, and the Chi-square, t and F Distributions · Limitless Statistics Archive**

Three tiers, 18 problems each:
- **Tier A (warm-up, classics):** one idea, a few steps. Difficulty L2–L3.
- **Tier B (core):** derivations, small-sample inference building blocks and the famous examples. Difficulty L3–L4.
- **Tier C (challenge):** proofs, exact distributions and quant applications. Difficulty L4–L5.

**How to use the hint ladder.** Attempt the problem first. If stuck, open *Hint 1* only, try again, then *Hint 2*, then *Hint 3*. Full solutions, each naming the theory section to re-read, are in `chapter-03-problem-solutions.md`. Every numerical answer was checked by code (including simulation where noted).

**Tables.** A few problems need critical values or tail probabilities. Use software or tables; the values quoted in Theory §3.6–3.8 cover the common cases. A "normal sample" means iid N(μ, σ²).

---

## Tier A — Warm-up and classics

### STAT3-A01 · The standard error of a mean · L2 · Theory §3.1–3.2
A population has standard deviation σ = 12. A random sample of n = 36 is taken.
(a) Find the standard error of the sample mean.
(b) If the population is normal, find P(|X̄ − μ| < 4).

- *Hint 1:* SE = σ/√n.
- *Hint 2:* Express 4 as a multiple of the SE.
- *Hint 3:* X̄ is exactly normal for a normal population.

### STAT3-A02 · Mean and variance of X̄ · L2 · Theory §3.2
Observations are iid with mean 50 and variance 100. For n = 25, find E[X̄], Var(X̄) and SE(X̄). What do you need to assume about the shape of the population for these three answers?

- *Hint 1:* E[X̄] = μ.
- *Hint 2:* Var(X̄) = σ²/n.
- *Hint 3:* None of the three answers needs a shape assumption; only independence and finite variance.

### STAT3-A03 · Mean versus single observation · L3 · Theory §3.2
Scores are N(100, 15²). Compare P(X > 105) for one observation with P(X̄ > 105) for the mean of n = 9 independent observations.

- *Hint 1:* One observation has sd 15.
- *Hint 2:* The mean of 9 has sd 15/3 = 5.
- *Hint 3:* Standardise each separately.

### STAT3-A04 · Sample size for a target precision · L2 · Theory §3.2
The population sd is σ = 20.
(a) How large must n be for SE(X̄) ≤ 2?
(b) For SE(X̄) ≤ 1?
(c) What happens to n when the required precision doubles?

- *Hint 1:* Solve σ/√n ≤ target for n.
- *Hint 2:* n ≥ (σ/target)².
- *Hint 3:* Halving the SE multiplies n by 4.

### STAT3-A05 · The LLN and Chebyshev · L3 · Theory §3.3
A fair coin is tossed n times; p̂ is the proportion of heads.
(a) Find E[p̂] and Var(p̂) for n = 100.
(b) Use Chebyshev to bound P(|p̂ − 0.5| ≥ 0.1), and compare with the normal approximation.
(c) For the Chebyshev bound to be at most 0.05, how large must n be?

- *Hint 1:* Var(p̂) = p(1 − p)/n.
- *Hint 2:* Chebyshev: P ≤ Var/ε².
- *Hint 3:* The normal approximation gives 2P(Z > 2).

### STAT3-A06 · CLT for a sum of dice · L3 · Theory §3.4
100 fair dice are rolled; S is the total.
(a) Find E[S] and sd(S).
(b) Use the CLT to approximate P(S > 370), with and without the continuity correction.

- *Hint 1:* One die has mean 3.5 and variance 35/12.
- *Hint 2:* Variances of independent dice add.
- *Hint 3:* P(S > 370) = P(S ≥ 371), so with the correction use 370.5.

### STAT3-A07 · CLT for an exponential mean · L3 · Theory §3.4
Waiting times are Exponential with mean 1 (and variance 1). For a sample of n = 64, approximate P(X̄ > 1.2).

- *Hint 1:* SE = 1/√64 = 0.125.
- *Hint 2:* Standardise: z = (1.2 − 1)/0.125.
- *Hint 3:* The CLT applies although the exponential is skewed.

### STAT3-A08 · Normal approximation to a binomial · L3 · Theory §3.4
X ~ Binomial(100, 0.4). Approximate P(X ≤ 35) using a continuity correction.

- *Hint 1:* Mean np = 40, variance np(1 − p) = 24.
- *Hint 2:* Use 35.5 as the upper limit.
- *Hint 3:* z = (35.5 − 40)/√24.

### STAT3-A09 · Chi-square basics · L2 · Theory §3.6
V ~ χ²₅.
(a) State the mean and variance.
(b) What value does V exceed with probability 0.05?

- *Hint 1:* Mean k, variance 2k.
- *Hint 2:* This is the upper 5% critical value for 5 degrees of freedom.
- *Hint 3:* It is about 11.07.

### STAT3-A10 · A squared normal · L2 · Theory §3.6
Z is standard normal.
(a) What is the distribution of Z²?
(b) Show that P(Z² > 3.841) equals P(|Z| > 1.96).

- *Hint 1:* By definition a χ² with 1 degree of freedom is a squared standard normal.
- *Hint 2:* Z² > 3.841 exactly when |Z| > √3.841.
- *Hint 3:* √3.841 = 1.96.

### STAT3-A11 · A sum of squares · L2 · Theory §3.6
Z₁, Z₂, Z₃ are iid N(0, 1). Let W = Z₁² + Z₂² + Z₃².
(a) What is the distribution of W and its mean and variance?
(b) Find P(W > 7.815).

- *Hint 1:* A sum of k squared standard normals is χ²_k.
- *Hint 2:* Mean k, variance 2k.
- *Hint 3:* 7.815 is the 5% upper critical value for 3 degrees of freedom.

### STAT3-A12 · t critical values · L2 · Theory §3.7
(a) Find the two-sided 95% critical values of t₉ and t₂₉.
(b) Compare with the normal value 1.96 and explain the pattern.

- *Hint 1:* Look up the 97.5th percentile.
- *Hint 2:* t₉ ≈ 2.262 and t₂₉ ≈ 2.045.
- *Hint 3:* The t has heavier tails; as df grows it approaches the normal.

### STAT3-A13 · A one-sample t statistic · L3 · Theory §3.7
A normal sample has n = 16, x̄ = 52 and s = 8. We test whether μ = 50.
(a) Compute the standard error and the t statistic.
(b) State the degrees of freedom and compare with the 5% two-sided critical value.

- *Hint 1:* SE = s/√n = 8/4.
- *Hint 2:* t = (x̄ − μ₀)/SE.
- *Hint 3:* df = n − 1 = 15, critical value 2.131.

### STAT3-A14 · Sample variance of a normal sample · L3 · Theory §3.5
A normal sample has n = 11 and σ² = 4.
(a) What is the distribution of 10s²/4?
(b) Find E[s²] and Var(s²).
(c) Find the value that s² exceeds with probability 5%.

- *Hint 1:* (n − 1)s²/σ² ~ χ²_{n−1}.
- *Hint 2:* Var(s²) = 2σ⁴/(n − 1).
- *Hint 3:* The 95th percentile of χ²₁₀ is 18.307; then s² = 18.307 × σ²/10.

### STAT3-A15 · A variance-ratio statistic · L3 · Theory §3.8
Two independent normal samples give s₁² = 16 (n₁ = 10) and s₂² = 4 (n₂ = 13).
(a) Compute F = s₁²/s₂² and state its degrees of freedom under the null σ₁² = σ₂².
(b) Compare with the upper 5% critical value 2.796 and find the one-sided p-value.

- *Hint 1:* The degrees of freedom are n₁ − 1 and n₂ − 1.
- *Hint 2:* F = 4.
- *Hint 3:* P(F > 4) for F(9, 12) is well below 0.05.

### STAT3-A16 · The standard error of a proportion · L2 · Theory §3.4
In a sample of n = 400, 30% are "yes".
(a) Estimate the standard error of p̂.
(b) Give the approximate range p̂ ± 1.96 SE.

- *Hint 1:* SE = √(p̂(1 − p̂)/n).
- *Hint 2:* 0.3 × 0.7 = 0.21.
- *Hint 3:* The half-width is 1.96 × SE.

### STAT3-A17 · Difference of two sample means · L3 · Theory §3.9
Two independent samples of size 25 come from populations with σ₁ = σ₂ = 10 and the same mean.
(a) Find the standard error of X̄₁ − X̄₂.
(b) Find P(X̄₁ − X̄₂ > 5).

- *Hint 1:* Variances of independent means add.
- *Hint 2:* SE = √(100/25 + 100/25).
- *Hint 3:* The difference has mean 0.

### STAT3-A18 · Independence of X̄ and s² · L3 · Theory §3.5
A normal sample of size 4 comes from N(0, 1).
(a) State the distributions of X̄ and of 3s².
(b) Find P(X̄ > 0.5 and 3s² > 7.815).

- *Hint 1:* X̄ ~ N(0, 1/4) and 3s² ~ χ²₃.
- *Hint 2:* For a normal sample X̄ and s² are independent.
- *Hint 3:* Multiply the two probabilities.

---

## Tier B — Core

### STAT3-B01 · Mean and variance of X̄, with correlation · L3 · Theory §3.2
(a) Prove E[X̄] = μ and Var(X̄) = σ²/n for iid observations.
(b) Now suppose every pair of observations has correlation ρ = 0.2, with n = 10. Find Var(X̄) and the "effective sample size" n_eff defined by Var(X̄) = σ²/n_eff.

- *Hint 1:* Use linearity for the mean; use independence to add variances.
- *Hint 2:* With equicorrelation, Var(X̄) = σ²[1/n + (n − 1)ρ/n].
- *Hint 3:* n_eff = σ²/Var(X̄).

### STAT3-B02 · The weak LLN with Chebyshev · L3 · Theory §3.3
(a) Prove that X̄ₙ →ᵖ μ for iid observations with finite variance.
(b) For a sample proportion with worst-case variance 0.25, how large must n be to guarantee P(|p̂ − p| > 0.05) ≤ 0.05?
(c) Is this guarantee tight? Compare with what the normal approximation says.

- *Hint 1:* P(|X̄ − μ| > ε) ≤ σ²/(nε²).
- *Hint 2:* Solve 0.25/(nε²) ≤ 0.05 with ε = 0.05.
- *Hint 3:* The normal approximation needs about n = 385 for 95% confidence at ε = 0.05.

### STAT3-B03 · A CLT calculation · L3 · Theory §3.4
An insurer has 40 independent claims, each with mean 500 and standard deviation 300 (the distribution is skewed). Approximate the probability that the total exceeds 22 000.

- *Hint 1:* The total has mean 40 × 500 and sd 300√40.
- *Hint 2:* Standardise the total.
- *Hint 3:* The CLT applies because the sample is large and the variance finite.

### STAT3-B04 · Normal approximation to a Poisson · L3 · Theory §3.4
X ~ Poisson(50).
(a) Approximate P(X ≥ 60) with a continuity correction.
(b) Compare with the exact value 0.0923 and comment.

- *Hint 1:* Mean and variance are both 50.
- *Hint 2:* P(X ≥ 60) uses the lower limit 59.5.
- *Hint 3:* z = (59.5 − 50)/√50.

### STAT3-B05 · How noisy is a volatility estimate? · L4 · Theory §3.5, §3.11
For a normal sample, Var(s²) = 2σ⁴/(n − 1).
(a) Show that the relative standard error of s is approximately 1/√(2(n − 1)).
(b) A daily volatility of 1.2% is estimated from n = 21 returns. Find the standard error of s.

- *Hint 1:* Use the delta idea: s = √(s²), so the relative error of s is half that of s².
- *Hint 2:* The relative sd of s² is √(2/(n − 1)).
- *Hint 3:* Halving it gives 1/√(2(n − 1)).

### STAT3-B06 · The chi-square distribution · L3 · Theory §3.6
(a) Use the MGF (1 − 2t)^(−k/2) to derive the mean k and variance 2k of χ²_k.
(b) For k = 4, find the 95th percentile.
(c) Show that the sum of independent χ²_a and χ²_b is χ²_{a+b}.

- *Hint 1:* Differentiate the MGF at t = 0.
- *Hint 2:* Mean is M′(0) and E[V²] is M″(0).
- *Hint 3:* The MGF of the sum is the product of the MGFs.

### STAT3-B07 · The distribution of s² · L3 · Theory §3.5
A normal sample has n = 10.
(a) Find P(s² > 2σ²).
(b) Find P(s² < 0.5σ²).

- *Hint 1:* 9s²/σ² ~ χ²₉.
- *Hint 2:* s² > 2σ² means 9s²/σ² > 18.
- *Hint 3:* s² < 0.5σ² means 9s²/σ² < 4.5.

### STAT3-B08 · Heavier tails of the t · L3 · Theory §3.7
T ~ t₁₀. Find P(T > 2) and compare with P(Z > 2). What does the ratio tell you?

- *Hint 1:* P(Z > 2) = 0.0228.
- *Hint 2:* P(T > 2) for 10 df is about 0.0367.
- *Hint 3:* The ratio is about 1.6.

### STAT3-B09 · A one-sample t test · L3 · Theory §3.7
A normal sample has n = 25, x̄ = 0.8 and s = 2. Test H₀: μ = 0.
(a) Compute the t statistic and its degrees of freedom.
(b) Find the two-sided p-value and compare with the 5% critical value.

- *Hint 1:* SE = 2/√25 = 0.4.
- *Hint 2:* df = 24.
- *Hint 3:* The critical value is 2.064.

### STAT3-B10 · A squared t is an F · L4 · Theory §3.7–3.8
(a) Show that if T ~ t_k then T² ~ F(1, k).
(b) Verify numerically with k = 10: the squared 97.5% t quantile equals the 95% F(1, 10) quantile.

- *Hint 1:* T² = Z²/(V/k) with Z² ~ χ²₁.
- *Hint 2:* A two-sided 5% t test rejects when |T| > t_{0.975}.
- *Hint 3:* Compare 2.228² with the F quantile.

### STAT3-B11 · A variance-ratio test · L3 · Theory §3.8
Sample 1 has n₁ = 21 and s₁² = 9; sample 2 has n₂ = 16 and s₂² = 3. Test H₀: σ₁² = σ₂² against σ₁² > σ₂².
(a) Compute F and the degrees of freedom.
(b) Find the one-sided p-value and compare with the critical value 2.328.

- *Hint 1:* F = s₁²/s₂².
- *Hint 2:* df = (20, 15).
- *Hint 3:* The p-value is P(F(20, 15) > F_obs).

### STAT3-B12 · Pooled variance · L3 · Theory §3.9
Two independent normal samples: n₁ = 10, s₁² = 16 and n₂ = 12, s₂² = 25. Assume equal variances.
(a) Compute the pooled variance.
(b) Compute the standard error of X̄₁ − X̄₂ and the degrees of freedom of the t statistic.

- *Hint 1:* sₚ² = [(n₁ − 1)s₁² + (n₂ − 1)s₂²]/(n₁ + n₂ − 2).
- *Hint 2:* SE = sₚ√(1/n₁ + 1/n₂).
- *Hint 3:* df = n₁ + n₂ − 2.

### STAT3-B13 · A poll margin · L3 · Theory §3.4
A poll of n = 1000 people is taken where the true proportion is p = 0.5.
(a) Find P(|p̂ − 0.5| > 0.03).
(b) Find the 95% margin of error 1.96 SE.

- *Hint 1:* SE = √(0.25/1000).
- *Hint 2:* P(|Z| > 0.03/SE).
- *Hint 3:* The margin is about 3.1 percentage points.

### STAT3-B14 · Mean versus median · L4 · Theory §3.9
A normal population has σ = 15 and n = 100.
(a) Find SE(X̄).
(b) Using Var(median) ≈ (π/2)σ²/n, find SE(median) and the efficiency of the median relative to the mean.

- *Hint 1:* SE(X̄) = 15/10.
- *Hint 2:* SE(median) = SE(X̄) × √(π/2).
- *Hint 3:* Efficiency = Var(X̄)/Var(median) = 2/π.

### STAT3-B15 · The maximum of uniforms · L4 · Theory §3.9
X₁, …, X₁₀ are iid Uniform(0, θ) with θ = 5, and M is the sample maximum.
(a) Find E[M] and Var(M).
(b) Show that (n + 1)M/n is unbiased for θ and find its variance.

- *Hint 1:* M/θ has CDF xⁿ on (0, 1).
- *Hint 2:* E[M] = nθ/(n + 1) and Var(M) = θ²n/((n + 1)²(n + 2)).
- *Hint 3:* Var((n + 1)M/n) = ((n + 1)/n)² Var(M).

### STAT3-B16 · How much data do we need? · L4 · Theory §3.11
A strategy has daily return volatility 1.2% and an annual mean return of 8% (252 days).
(a) Find the standard error of the mean daily return over one year, and the t-statistic.
(b) For an annual Sharpe ratio of 0.5, how many years are needed to reach t = 2?

- *Hint 1:* SE = σ/√n and the daily mean is 8%/252.
- *Hint 2:* t after T years ≈ SR × √T.
- *Hint 3:* Solve 0.5√T = 2.

### STAT3-B17 · A confidence interval for volatility · L4 · Theory §3.5–3.6
Monthly returns, assumed normal, give s = 4% from n = 60 observations.
(a) Using χ²₅₉ quantiles 39.66 and 82.12, give a 95% confidence interval for σ.
(b) Comment on its asymmetry.

- *Hint 1:* (n − 1)s²/σ² is between the two quantiles with probability 0.95.
- *Hint 2:* Invert for σ: s√((n − 1)/χ²_upper) to s√((n − 1)/χ²_lower).
- *Hint 3:* The interval is not symmetric about s.

### STAT3-B18 · When the chi-square law fails · L4 · Theory §3.5, §3.11
For n = 10 normal data, P(s² > 2σ²) = 0.0352. A simulation of 400 000 samples of size 10 from a t₅ distribution rescaled to variance 1 gives P(s² > 2) ≈ 0.075.
(a) Explain why the heavy-tailed population makes s² more likely to be large.
(b) What does this say about volatility confidence intervals built from the chi-square?

- *Hint 1:* Look at the formula for Var(s²) with kurtosis κ.
- *Hint 2:* The t₅ has excess kurtosis 6.
- *Hint 3:* The intervals from the chi-square assume normal data and will under-cover.

---

## Tier C — Challenge

### STAT3-C01 · Why (n − 1)s²/σ² is chi-square · L5 · Theory §3.5
Let the Xᵢ be iid N(μ, σ²). Assume that X̄ and s² are independent.
(a) Show Σ(Xᵢ − μ)²/σ² = (n − 1)s²/σ² + n(X̄ − μ)²/σ².
(b) Use MGFs to deduce that (n − 1)s²/σ² ~ χ²_{n−1}.

- *Hint 1:* Write Xᵢ − μ = (Xᵢ − X̄) + (X̄ − μ) and expand.
- *Hint 2:* The left side is χ²_n and the last term is χ²₁.
- *Hint 3:* Independence turns the MGF of the sum into a product: (1 − 2t)^(−n/2) = M(t) · (1 − 2t)^(−1/2).

### STAT3-C02 · The variance of a t variable · L5 · Theory §3.7
T = Z/√(V/k) with Z ~ N(0, 1) and V ~ χ²_k independent.
(a) Show E[T²] = k E[1/V].
(b) Given E[1/V] = 1/(k − 2) for k > 2, deduce Var(T) = k/(k − 2).
(c) Evaluate for k = 5.

- *Hint 1:* T² = Z² · k/V, and Z, V are independent.
- *Hint 2:* E[Z²] = 1.
- *Hint 3:* E[T] = 0 by symmetry.

### STAT3-C03 · t₁ is the Cauchy distribution · L5 · Theory §3.7
(a) Show that t₁ = Z/|Z′| with Z and Z′ independent standard normals.
(b) Explain why this is the same as Z/Z′ and deduce that the ratio has the Cauchy distribution.
(c) What does this say about the mean of t₁?

- *Hint 1:* With k = 1, V = Z′².
- *Hint 2:* Z′ and −Z′ have the same distribution and are independent of Z.
- *Hint 3:* The ratio of two independent standard normals is standard Cauchy.

### STAT3-C04 · How good is the CLT? · L4 · Theory §3.4
X₁, …, X₃₀ are iid Exponential with mean 1.
(a) The mean X̄ follows a Gamma distribution. Compute the exact P(X̄ > 1.3) (software), and the CLT approximation.
(b) Explain the gap using the skewness of X̄.

- *Hint 1:* Sₙ = ΣXᵢ ~ Gamma(n, rate 1) and X̄ = Sₙ/n.
- *Hint 2:* The CLT approximation uses N(1, 1/30).
- *Hint 3:* The skewness of X̄ is 2/√30 ≈ 0.37.

### STAT3-C05 · The variance of s² for non-normal data · L5 · Theory §3.5
For iid data with kurtosis κ, Var(s²) = σ⁴[2/(n − 1) + (κ − 3)/n].
(a) Check that this reduces to 2σ⁴/(n − 1) for a normal population.
(b) For n = 25, compute Var(s²)/σ⁴ and the relative sd of s² for a normal population and for an exponential population (κ = 9).
(c) A simulation of 200 000 exponential samples of size 25 gave Var(s²) ≈ 0.326. Does this agree?

- *Hint 1:* A normal population has κ = 3.
- *Hint 2:* The relative sd is √(Var(s²))/σ².
- *Hint 3:* 2/24 + 6/25.

### STAT3-C06 · Lower critical values of F · L4 · Theory §3.8
(a) Prove that if F ~ F(d₁, d₂) then 1/F ~ F(d₂, d₁).
(b) Given the upper 5% point of F(12, 8) is 3.284, find the lower 5% point of F(8, 12).

- *Hint 1:* F = (U/d₁)/(V/d₂), so 1/F = (V/d₂)/(U/d₁).
- *Hint 2:* P(F(8, 12) < c) = P(F(12, 8) > 1/c).
- *Hint 3:* c = 1/3.284.

### STAT3-C07 · The mean of the F distribution · L5 · Theory §3.8
F = (U/d₁)/(V/d₂) with U ~ χ²_{d₁} and V ~ χ²_{d₂} independent.
(a) Show E[F] = d₂ E[1/V].
(b) Using E[1/V] = 1/(d₂ − 2), find E[F] and evaluate for d₂ = 10.
(c) Explain why E[F] does not depend on d₁ and why it exceeds 1.

- *Hint 1:* By independence E[U/d₁] = 1 and E[d₂/V] = d₂E[1/V].
- *Hint 2:* E[F] = d₂/(d₂ − 2).
- *Hint 3:* Jensen: E[1/V] ≥ 1/E[V] = 1/d₂.

### STAT3-C08 · The LLN fails for the Cauchy · L5 · Theory §3.3
X₁, X₂, … are iid standard Cauchy.
(a) Show that X̄ₙ is standard Cauchy for every n (characteristic function e^(−|t|)).
(b) Compute P(|X̄ₙ| > 1).
(c) A simulation of 20 000 samples gave P(|X̄₁₀₀| > 1) ≈ 0.498 and P(|X̄₁₀₀₀| > 1) ≈ 0.496. Interpret.

- *Hint 1:* φ_{X̄}(t) = [φ(t/n)]ⁿ.
- *Hint 2:* P(|X| > 1) for a Cauchy is 2(½ − arctan(1)/π).
- *Hint 3:* The distribution of the average does not change with n.

### STAT3-C09 · Consistency of the sample variance · L5 · Theory §3.3, §3.5
Let the Xᵢ be iid with finite fourth moment.
(a) Write s² = (n/(n − 1))[(1/n)ΣXᵢ² − X̄²].
(b) Use the weak LLN twice to show s² →ᵖ σ².
(c) What does this say about estimating volatility from long histories?

- *Hint 1:* Expand Σ(Xᵢ − X̄)².
- *Hint 2:* (1/n)ΣXᵢ² →ᵖ E[X²] and X̄ →ᵖ μ.
- *Hint 3:* Continuous functions of convergent sequences converge; n/(n − 1) → 1.

### STAT3-C10 · Monte Carlo accuracy · L4 · Theory §3.10
To estimate π, draw n points (U, V) uniformly in the unit square and let p̂ be the fraction with U² + V² < 1; the estimate is 4p̂.
(a) Show E[4p̂] = π and find the standard error of 4p̂.
(b) How many draws are needed for a standard error of 0.001?

- *Hint 1:* P(U² + V² < 1) = π/4.
- *Hint 2:* Var(4p̂) = 16 p(1 − p)/n with p = π/4.
- *Hint 3:* Solve SE = 0.001 for n.

### STAT3-C11 · Deriving the one-sample t · L5 · Theory §3.5, §3.7
(a) Show (X̄ − μ)/(s/√n) = Z/√(V/(n − 1)) where Z = (X̄ − μ)/(σ/√n) and V = (n − 1)s²/σ².
(b) State why this is t_{n−1}.
(c) For n = 5, x̄ = 10 and s = 2, give a 95% confidence interval for μ.

- *Hint 1:* Divide numerator and denominator by σ/√n.
- *Hint 2:* Z and V are independent for a normal sample.
- *Hint 3:* The critical value is t₄ = 2.776.

### STAT3-C12 · Welch's t test · L4 · Theory §3.9
Sample 1: n₁ = 10, s₁² = 4. Sample 2: n₂ = 15, s₂² = 9. Variances are not assumed equal.
(a) Compute SE = √(s₁²/n₁ + s₂²/n₂).
(b) Compute the Welch–Satterthwaite degrees of freedom
 ν = (s₁²/n₁ + s₂²/n₂)²/[(s₁²/n₁)²/(n₁ − 1) + (s₂²/n₂)²/(n₂ − 1)].

- *Hint 1:* s₁²/n₁ = 0.4 and s₂²/n₂ = 0.6.
- *Hint 2:* SE = √1.
- *Hint 3:* ν = 1/(0.16/9 + 0.36/14).

### STAT3-C13 · Fisher's z for a correlation · L4 · Theory §3.9
A sample of n = 28 pairs has correlation r = 0.5.
(a) Compute z = atanh(r) and its standard error 1/√(n − 3).
(b) Give a 95% confidence interval for z and transform back to an interval for the true correlation.

- *Hint 1:* atanh(0.5) = ½ ln 3.
- *Hint 2:* SE = 1/5.
- *Hint 3:* Back-transform with tanh.

### STAT3-C14 · The median of three uniforms · L4 · Theory §3.9
U₁, U₂, U₃ are iid Uniform(0, 1) and M is their median.
(a) Show P(M ≤ x) = 3x² − 2x³.
(b) Find E[M] and Var(M).
(c) Compare Var(M) with Var(X̄) for the same three variables.

- *Hint 1:* M ≤ x exactly when at least two of the variables are ≤ x.
- *Hint 2:* The density is 6x(1 − x).
- *Hint 3:* Var(X̄) = (1/12)/3.

### STAT3-C15 · The range of uniforms · L4 · Theory §3.9
U₁, …, U₅ are iid Uniform(0, 1). Find the expected range E[max − min].

- *Hint 1:* E[max] = n/(n + 1).
- *Hint 2:* E[min] = 1/(n + 1).
- *Hint 3:* Subtract.

### STAT3-C16 · The Wilson–Hilferty approximation · L5 · Theory §3.6
Wilson–Hilferty says (χ²_k/k)^(1/3) is approximately N(1 − 2/(9k), 2/(9k)).
(a) For k = 10, approximate the 95th percentile of χ²₁₀.
(b) Compare with the exact value 18.307 and comment.

- *Hint 1:* The 95th percentile of N(0, 1) is 1.645.
- *Hint 2:* Transform back by cubing and multiplying by k.
- *Hint 3:* (1 − 0.0222 + 1.645 × √0.0222)³ × 10.

### STAT3-C17 · The bias of the sample standard deviation · L5 · Theory §3.5
For a normal sample, E[s] = c₄σ with c₄ = √(2/(n − 1)) Γ(n/2)/Γ((n − 1)/2).
(a) Use Jensen to show E[s] < σ.
(b) Evaluate c₄ for n = 2, 5, 10, 30.
(c) How would you remove the bias, and does it matter in practice?

- *Hint 1:* √x is concave and E[s²] = σ².
- *Hint 2:* c₄(2) = √(2/π) = 0.798.
- *Hint 3:* Divide s by c₄; the correction is under 1% for n above 30.

### STAT3-C18 · The best of 50 strategies · L5 · Theory §3.7, §3.11
A strategy backtest has n = 120 monthly returns with mean 1% and standard deviation 4%.
(a) Compute the t statistic and the one-sided p-value (use the normal approximation).
(b) If 50 independent strategies with no true edge are tried, what is the probability that at least one reaches this t?
(c) Interpret.

- *Hint 1:* t = mean/(s/√n).
- *Hint 2:* P(at least one) = 1 − (1 − p)⁵⁰.
- *Hint 3:* The maximum of 50 independent null t-statistics is about √(2 ln 50) ≈ 2.8.
