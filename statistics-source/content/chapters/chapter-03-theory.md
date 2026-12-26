# Statistics · Chapter 3 — Sampling Distributions: LLN, CLT, and the Chi-square, t and F Distributions

**Limitless Statistics Archive · Part I: Foundations (how data behaves)**

Chapter 1 summarised a data set. Chapter 2 described the random process behind data. Chapter 3 joins the two: if the data are a random sample, then **every statistic computed from them (the mean, the variance, the median) is itself a random variable with its own distribution**. That distribution, the **sampling distribution**, is what tells you how far a statistic is likely to be from the truth. Everything in Part II (estimation, confidence intervals, tests) is built on it.

**How to read this chapter.** Sections §3.1 to §3.11 build on each other. Each ends with a **Quant lens** where useful. Every problem and every MCQ solution names the section to re-read (for example "Theory §3.7").

**Conventions.**
- X₁, …, Xₙ is a **random sample**: independent and identically distributed (iid) with mean μ and variance σ².
- X̄ is the sample mean; s² = Σ(Xᵢ − X̄)²/(n − 1) is the sample variance (Chapter 1 §1.3).
- The **standard error** (SE) of a statistic is its standard deviation across repeated samples.
- χ²_k, t_k and F(d₁, d₂) denote the chi-square, Student's t and F distributions with the stated degrees of freedom.
- Z always denotes a standard normal variable, with Φ its CDF.

---

## 3.1 A statistic is a random variable

**The idea.** Suppose a population has mean μ. You draw a sample of n and compute x̄. Draw another sample and you get a different x̄. Repeating this forever produces a whole distribution of values of x̄: its **sampling distribution**. It has a centre, a spread and a shape, and we can describe all three.

**Parameter versus statistic (recap of Chapter 1 §1.1).** A parameter (μ, σ²) is a fixed unknown number. A statistic (x̄, s²) is a function of the sample, so it varies from sample to sample.

> **Analogy.** The sample mean is like the reading on a bathroom scale that has a small random error each time you step on it. One reading is not the truth, but the *pattern* of readings (centred on the truth, with a certain spread) tells you how much to trust a single reading.

**Why it matters.** Without a sampling distribution a single number (say, "the average return was 0.8%") is meaningless: you cannot say whether 0.8% is distinguishable from 0%. With one, you can say "0.8% with a standard error of 0.3%".

**Standard error.** For a statistic T, SE(T) = sd of T over repeated samples. It is the standard deviation of the *statistic*, not of the data.

---

## 3.2 The sample mean

For an iid sample with mean μ and variance σ²:

**E[X̄] = μ** and **Var(X̄) = σ²/n**, so **SE(X̄) = σ/√n**.

*Proof.* Linearity: E[X̄] = (1/n)ΣE[Xᵢ] = μ. Independence: Var(X̄) = (1/n²)ΣVar(Xᵢ) = nσ²/n² = σ²/n.

**Reading the formula.**
- X̄ is **unbiased**: its centre is the truth.
- Its spread shrinks like 1/√n, not 1/n. To halve the standard error you need **four times** as much data; to get ten times more precision you need a hundred times more data.
- The data's own spread σ does not shrink; the *mean's* spread does.

**If the population is normal**, then X̄ is *exactly* normal: **X̄ ~ N(μ, σ²/n)** for every n, because a sum of independent normals is normal (Chapter 2 §2.4). Standardising,
 **Z = (X̄ − μ)/(σ/√n) ~ N(0, 1).**

**If the observations are correlated**, the formula changes. For equicorrelated variables with common correlation ρ: Var(X̄) = σ²[1/n + (n − 1)ρ/n] → ρσ² as n → ∞ (Chapter 1 problem C06, Chapter 2 §2.5). Positive correlation means the effective sample size is smaller than n.

**Quant lens.** The standard error of an average return is σ/√n, the reason it takes years of data to tell a skilled manager from a lucky one (§3.11).

---

## 3.3 The law of large numbers (LLN)

**Statement.** As n grows, X̄ₙ gets close to μ. Precisely, for every ε > 0,
 **P(|X̄ₙ − μ| > ε) → 0 as n → ∞.**
This is **convergence in probability**, written X̄ₙ →ᵖ μ (the **weak** LLN). The **strong** LLN says that, with probability 1, the sequence of averages itself converges to μ.

**Proof of the weak LLN (finite variance).** By Chebyshev (Chapter 2 §2.9),
 P(|X̄ₙ − μ| > ε) ≤ Var(X̄ₙ)/ε² = σ²/(nε²) → 0.
This also tells you how large n must be: to have P(|X̄ₙ − μ| > ε) ≤ δ it suffices that n ≥ σ²/(ε²δ) (a conservative bound; problem B02).

**Consistency.** An estimator is **consistent** if it converges in probability to the parameter it estimates. The LLN says X̄ is consistent for μ. Likewise, the sample proportion p̂ is consistent for p, and the sample variance s² is consistent for σ² (problem C09).

**What the LLN does not say.**
- It does not say that *deviations* cancel: the *sum* Sₙ = X₁ + … + Xₙ keeps wandering by about σ√n; only the *average* settles.
- It does not apply when the mean does not exist. For the **Cauchy** distribution, X̄ₙ has exactly the same Cauchy distribution as a single observation for every n, so P(|X̄ₙ| > 1) = 0.5 forever (problem C08).
- It says nothing about how fast convergence happens. The CLT does.

**Quant lens.** The LLN justifies estimating an expected return, a default probability or a risk measure by an average over history. It also justifies Monte Carlo (problem C10). It fails, practically, if the data come from a process whose mean is unstable.

---

## 3.4 The central limit theorem (CLT)

**Statement.** If X₁, …, Xₙ are iid with mean μ and **finite variance** σ², then for large n
 **Zₙ = (X̄ₙ − μ)/(σ/√n)** is approximately **N(0, 1)**,
whatever the shape of the original distribution. Equivalently, X̄ₙ ≈ N(μ, σ²/n) and the sum Sₙ ≈ N(nμ, nσ²).

**Why it is remarkable.** Dice, coin flips, exponential waiting times, skewed incomes: averages of enough of them all look bell-shaped. (A proof sketch via MGFs is in Chapter 2 problem C08.)

**How large must n be?** The "n ≥ 30" rule is a rough guide.
- For symmetric, light-tailed data (dice), n = 5 to 10 is often enough.
- For skewed data, convergence is slower: the skewness of X̄ₙ is γ/√n (problem C04). Exponential data have γ = 2, so at n = 30 the skewness is still 0.37.
- For heavy-tailed data, much larger n may be needed. If the variance is infinite, the standard finite-variance \(\sqrt n\)-normal CLT does not apply; for example, a Cauchy sample mean remains Cauchy rather than becoming normal.

**Normal approximation to discrete distributions.**
- Binomial(n, p) ≈ N(np, np(1 − p)) when np and n(1 − p) are both at least about 10.
- Poisson(λ) ≈ N(λ, λ) for large λ.
- **Continuity correction:** since the discrete variable takes whole values, approximate P(X ≤ k) by the normal probability up to **k + ½**, and P(X ≥ k) by the normal probability from **k − ½** (problems A06, A08, B04).

**Sample proportion.** For a Bernoulli(p) sample, p̂ = X̄ has mean p and SE √(p(1 − p)/n), and p̂ ≈ N(p, p(1 − p)/n) (problem B13). The standard error is largest at p = ½.

**Quant lens.** The CLT is why portfolio P&L over many independent bets is approximately normal, and why the daily return of a diversified book looks normal even if each position's return is not. It is also why it can mislead: with heavy tails and few independent bets the normal approximation understates tail risk.

---

## 3.5 The sample variance

**Unbiasedness.** E[s²] = σ² for any iid sample with finite variance (Chapter 1 problem B02).

**Variance of s².** For a **normal** population, **Var(s²) = 2σ⁴/(n − 1)**. In general,
 **Var(s²) = σ⁴[2/(n − 1) + (κ − 3)/n]**, where κ is the kurtosis of the population (problem C05).
Heavy tails (κ > 3) make s² noisier, and the relative error of s² cannot be reduced by the sample size as quickly as for a normal population.

**Sample standard deviation is biased downwards.** E[s] < σ because the square root is concave (Jensen, Chapter 2 §2.2). For normal data, E[s] = c₄σ with c₄ = 0.940 at n = 5, 0.973 at n = 10 and 0.991 at n = 30 (problem C17).

**Normal populations: the key facts.** If X₁, …, Xₙ are iid N(μ, σ²):
1. **(n − 1)s²/σ² ~ χ²_{n−1}** (a chi-square with n − 1 degrees of freedom).
2. **X̄ and s² are independent.** (This is special to the normal distribution.)

These two facts are exactly what is needed to derive the t and F distributions below. The proof of (1) rests on the identity
 Σ(Xᵢ − μ)²/σ² = (n − 1)s²/σ² + n(X̄ − μ)²/σ²,
where the left side is χ²_n and the last term is χ²₁ (problem C01).

---

## 3.6 The chi-square distribution

**Definition.** If Z₁, …, Z_k are iid N(0, 1), then **χ²_k = Z₁² + … + Z_k²** is chi-square with k degrees of freedom.

**Properties.**
- Mean **k**, variance **2k**.
- Always positive and right-skewed; it becomes more symmetric and normal-like as k grows (Wilson–Hilferty approximation, problem C16).
- **Additive:** independent χ²_a and χ²_b add to χ²_{a+b}.
- A single squared standard normal is χ²₁ (so P(Z² > 3.841) = P(|Z| > 1.96) = 0.05).
- Its MGF is (1 − 2t)^(−k/2).

**Where it is used.**
- Inference about variances and volatility: confidence intervals for σ and tests of σ² (§3.5, problem B17).
- Goodness-of-fit and independence tests (Chapter 10).
- Building blocks of t and F.

**Common critical values (upper 5%):** χ²₁ = 3.841; χ²₃ = 7.815; χ²₄ = 9.488; χ²₅ = 11.070; χ²₁₀ = 18.307.

---

## 3.7 Student's t distribution

**The problem it solves.** Z = (X̄ − μ)/(σ/√n) needs σ. In practice σ is unknown and is replaced by s. The result,
 **T = (X̄ − μ)/(s/√n),**
is *not* normal: s is itself random, which adds variability, especially for small n. W. S. Gosset ("Student") found its exact distribution.

**Definition.** If Z ~ N(0, 1) and V ~ χ²_k are independent, then **T = Z/√(V/k) ~ t_k**.

**Result.** For a normal sample, **(X̄ − μ)/(s/√n) ~ t_{n−1}**. It follows from §3.5: the numerator is N(0, 1) after scaling, the denominator uses (n − 1)s²/σ² ~ χ²_{n−1}, and the two are independent (problem C11).

**Properties.**
- Symmetric about 0, bell-shaped, but with **heavier tails** than the normal. The smaller the degrees of freedom, the heavier the tails.
- Mean 0 (for k > 1) and variance **k/(k − 2)** (for k > 2), which is larger than 1 (problem C02).
- As k → ∞, t_k → N(0, 1). By k = 30 the two are close.
- **t₁ is the Cauchy distribution** (problem C03).

**Critical values (two-sided 95%).** t₉ = 2.262; t₁₅ = 2.131; t₂₄ = 2.064; t₂₉ = 2.045; z = 1.960. The extra width relative to 1.96 is the price of not knowing σ.

**Quant lens.** The "t-statistic" of a strategy's mean return is x̄/(s/√n). For monthly returns with n = 120, a t of 2.7 looks significant, but with 50 strategies tried, the best of them will often show t near 2.8 by luck alone (problem C18).

---

## 3.8 The F distribution

**Definition.** If U ~ χ²_{d₁} and V ~ χ²_{d₂} are independent, then **F = (U/d₁)/(V/d₂) ~ F(d₁, d₂)**.

**Properties.**
- Positive and right-skewed; the mean is d₂/(d₂ − 2) for d₂ > 2 (problem C07).
- **Reciprocal:** if F ~ F(d₁, d₂), then 1/F ~ F(d₂, d₁). This gives lower critical values from upper ones (problem C06).
- **t² is an F:** if T ~ t_k, then T² ~ F(1, k). So a two-sided t test and an F test with one numerator degree of freedom are the same test (problem B10).

**Variance ratio.** For two independent normal samples with sizes n₁ and n₂,
 **(s₁²/σ₁²)/(s₂²/σ₂²) ~ F(n₁ − 1, n₂ − 1).**
So if σ₁² = σ₂², the ratio s₁²/s₂² ~ F(n₁ − 1, n₂ − 1), the basis of the variance-ratio test (problems A15, B11).

**Where it is used.** Comparing variances, ANOVA, and testing whole regression models (Chapters 10, 14, 15).

**Critical values (upper 5%):** F(9, 12) = 2.796; F(12, 8) = 3.284; F(20, 15) = 2.328.

---

## 3.9 Sampling distributions of other statistics

**Difference of two means.** For independent samples, E[X̄₁ − X̄₂] = μ₁ − μ₂ and Var = σ₁²/n₁ + σ₂²/n₂ (variances add, even for a difference).
- If the variances are equal, the **pooled variance** sₚ² = [(n₁ − 1)s₁² + (n₂ − 1)s₂²]/(n₁ + n₂ − 2) estimates σ² with n₁ + n₂ − 2 degrees of freedom, and SE = sₚ√(1/n₁ + 1/n₂) (problem B12).
- If not, **Welch's** approach uses SE = √(s₁²/n₁ + s₂²/n₂) with the Welch–Satterthwaite degrees of freedom (problem C12).

**Sample median.** For a continuous population with density f and median m, the sample median is approximately normal with variance 1/(4n f(m)²). For a **normal** population this is (π/2)σ²/n ≈ 1.57σ²/n: the median is about 64% as efficient as the mean (problem B14), but much more resistant to outliers.

**Sample maximum and minimum.** For n iid Uniform(0, θ): the maximum has density nxⁿ⁻¹/θⁿ and mean nθ/(n + 1) (problem B15). Extremes have their own limit laws (Chapter 23).

**Sample correlation.** r is not normal in small samples. **Fisher's z-transform** z = ½ ln((1 + r)/(1 − r)) = atanh(r) is approximately normal with SE 1/√(n − 3), which gives confidence intervals for the true correlation (problem C13).

**Order statistics.** The sample median of 3 iid Uniform(0, 1) variables has CDF 3x² − 2x³ and variance 1/20 (problem C14).

---

## 3.10 Simulation and Monte Carlo error

You can *see* a sampling distribution by simulation: draw many samples, compute the statistic each time, and look at the histogram. This works for any statistic, even when no formula exists, and it is the idea behind the **bootstrap** (Chapter 12).

**Monte Carlo error.** To estimate θ = E[g(X)] by the average of n simulated values, the standard error is σ_g/√n, where σ_g = sd(g(X)). To get one more decimal digit of accuracy you need 100 times more draws (problem C10).

---

## 3.11 The quant lens, in one page

1. **Standard error of a mean return.** With daily volatility 1.2% and n = 252 days, SE = 1.2%/√252 = 0.076% per day. An annual mean return of 8% is only 0.032% per day: t = 0.42. A full year of data cannot tell an 8%-per-year strategy from zero (problem B16).
2. **How much data for significance.** For an annualised Sharpe ratio SR, the t-statistic after T years is about SR·√T. For a Sharpe ratio of 0.5, you need T = (2/0.5)² = 16 years to reach t = 2.
3. **Volatility is also uncertain.** For normal returns, the relative standard error of s is about 1/√(2(n − 1)). With 21 daily returns, a measured volatility of 1.2% has a standard error of about 0.19 percentage points (problem B05). Confidence intervals for σ use the chi-square distribution (problem B17).
4. **Heavy tails break the textbook rules.** The χ² law for s² fails when kurtosis is large: for t₅-distributed data (rescaled to unit variance) and n = 10, P(s² > 2σ²) is about 7.5% instead of the normal-theory 3.5% (problem B18).
5. **Autocorrelation shrinks the effective sample size.** Positive serial correlation makes Var(X̄) larger than σ²/n (§3.2).
6. **Multiple testing.** If you try 50 strategies, the probability that at least one has t > 2.74 by luck alone is about 14% (problem C18). The cure is the subject of Chapter 13.
7. **The CLT needs finite variance and independence.** Diversification across truly independent bets gives normal-looking totals; a few correlated, fat-tailed positions do not.

---

## Formula sheet (Chapter 3)

| Quantity | Formula |
|---|---|
| Mean of X̄, variance of X̄ | μ; σ²/n |
| Standard error of X̄ | σ/√n (estimated by s/√n) |
| Normal sample | X̄ ~ N(μ, σ²/n) exactly |
| Weak LLN (Chebyshev) | P(\|X̄ − μ\| > ε) ≤ σ²/(nε²) |
| CLT | (X̄ − μ)/(σ/√n) → N(0, 1) |
| Continuity correction | P(X ≤ k) ≈ Φ((k + ½ − μ)/σ) |
| Sample proportion | SE = √(p(1 − p)/n) |
| Unbiased variance | E[s²] = σ² |
| Variance of s² | 2σ⁴/(n−1) (normal); σ⁴[2/(n−1) + (κ − 3)/n] (general) |
| Chi-square (normal sample) | (n − 1)s²/σ² ~ χ²_{n−1}; mean k, variance 2k |
| t statistic | (X̄ − μ)/(s/√n) ~ t_{n−1}; variance k/(k − 2) |
| F | (U/d₁)/(V/d₂); (s₁²/s₂²)/(σ₁²/σ₂²) ~ F(n₁−1, n₂−1) |
| Reciprocal, square | 1/F(d₁,d₂) = F(d₂,d₁); t_k² = F(1, k) |
| Difference of means | Var = σ₁²/n₁ + σ₂²/n₂ |
| Pooled variance | [(n₁−1)s₁² + (n₂−1)s₂²]/(n₁+n₂−2) |
| Sample median (normal) | Var ≈ (π/2)σ²/n |
| Fisher z | atanh(r), SE 1/√(n − 3) |
| Monte Carlo error | σ_g/√n |
| Sharpe significance | t ≈ SR·√T (T in years) |

## Tool choice: which distribution do I use?

| Situation | Use | Why |
|---|---|---|
| Mean of a normal sample, σ known | standard normal | X̄ is exactly normal |
| Mean of a normal sample, σ unknown | t with n − 1 df | s adds variability |
| Mean, large n, any shape | normal (CLT) | needs finite variance |
| Variance of a normal sample | chi-square with n − 1 df | (n − 1)s²/σ² |
| Ratio of two variances | F | ratio of independent χ²/df |
| Proportion | normal with √(p(1 − p)/n) | CLT for Bernoulli |
| Difference of two means | normal or t with SE √(σ₁²/n₁ + σ₂²/n₂) | variances add |
| Correlation | Fisher z | stabilises the variance |
| Statistic with no formula | simulation or bootstrap | draw many samples |

## Common traps

1. Confusing the standard deviation of the data (σ) with the standard error of the mean (σ/√n).
2. Using n instead of √n: precision grows like √n, not n.
3. Using the z-table (1.96) with a small sample and unknown σ; use t.
4. Applying (n − 1)s²/σ² ~ χ² to non-normal data.
5. Forgetting the continuity correction for discrete counts.
6. Applying the CLT to data with infinite variance, or to a handful of strongly dependent observations.
7. Using the t-table with n degrees of freedom instead of n − 1 (one-sample case).
8. Treating a sample median as having the same standard error as the sample mean.
9. Dividing the standard error by an extra √n (SE = s/√n, not s/n).
10. Reading a significant t-statistic without asking how many things were tried.

## Problem map

| Section | Long problems |
|---|---|
| 3.1 Statistic as a random variable | A01, A02 |
| 3.2 The sample mean | A01, A02, A03, A04, B01 |
| 3.3 LLN | A05, B02, C08, C09, C10 |
| 3.4 CLT | A06, A07, A08, B03, B04, B13, C04 |
| 3.5 Sample variance | A14, A18, B05, B07, C01, C05, C17 |
| 3.6 Chi-square | A09, A10, A11, B06, B17, C16 |
| 3.7 t distribution | A12, A13, B08, B09, C02, C03, C11 |
| 3.8 F distribution | A15, B10, B11, C06, C07 |
| 3.9 Other statistics | A16, A17, B12, B14, B15, C12, C13, C14, C15 |
| 3.10 Simulation | C10 |
| 3.11 Quant lens | B05, B16, B17, B18, C18 |
