# Statistics · Chapter 4 — Point Estimation: Bias, Variance, MSE and Consistency

**Limitless Statistics Archive · Part II: Estimation and inference**

Part I taught you how data and statistics behave. Part II turns that around: **given data, what is our best guess for the unknown parameter, and how good is that guess?** An **estimator** is a rule for producing a guess from a sample. This chapter builds the vocabulary for judging estimators: bias, variance, mean squared error (MSE), consistency and efficiency. Chapters 5 to 7 will then *construct* estimators (maximum likelihood, method of moments, Bayes); this chapter tells you how to *compare* them.

**How to read this chapter.** Sections §4.1 to §4.11 build on each other, and each ends where useful with a **Quant lens**. Every problem and every MCQ solution names the section to re-read (for example "Theory §4.3").

**Conventions.**
- θ is the unknown parameter; **θ̂** is an estimator (a function of the sample, hence a random variable). The value it takes for the data in hand is an **estimate**.
- X₁, …, Xₙ is an iid sample. X̄ is the sample mean and s² the sample variance (divisor n − 1).
- Bias(θ̂) = E[θ̂] − θ. SE(θ̂) = sd(θ̂). MSE(θ̂) = E[(θ̂ − θ)²].

---

## 4.1 Estimators and estimates

**Definition.** A **point estimator** of θ is a statistic θ̂ = g(X₁, …, Xₙ) intended to be close to θ. An **estimate** is its realised value for one observed sample.

**Many estimators for one parameter.** To estimate the centre μ of a symmetric distribution you could use the sample mean, the sample median, a trimmed mean, the midrange (max + min)/2, or even just X₁. Which is best? There is no single answer: it depends on the criterion and on the population. The criteria below make the comparison precise.

> **Analogy.** An estimator is an archer. The target's bullseye is θ. Each shot is one sample's estimate. Judging the archer means looking at both where the shots cluster on average (bias) and how scattered they are (variance).

---

## 4.2 Bias

**Definition.** Bias(θ̂) = E[θ̂] − θ. An estimator is **unbiased** if E[θ̂] = θ for every value of θ: it hits the target on average.

**Examples.**
- X̄ is unbiased for μ.
- s² (divisor n − 1) is unbiased for σ²; the divisor-n version SS/n has expectation (n − 1)σ²/n and a bias of **−σ²/n**.
- The sample proportion p̂ = X/n is unbiased for p.
- For the uniform on (0, θ), the maximum M has E[M] = nθ/(n + 1), a bias of **−θ/(n + 1)**; (n + 1)M/n is unbiased (problem A09).
- The sample standard deviation s is *biased* for σ: E[s] = c₄σ < σ (Chapter 3 §3.5).

**Unbiasedness is not sacred.** It says nothing about how *far* a typical estimate is from θ, and it is not preserved by non-linear transformations (§4.7). Sometimes a biased estimator is much closer to the truth (§4.3, §4.8).

---

## 4.3 Variance, standard error and mean squared error

**Variance and standard error.** Var(θ̂) measures scatter around E[θ̂]; SE(θ̂) = √Var(θ̂). The **estimated** standard error replaces unknown parameters by estimates, for instance SE(X̄) = s/√n.

**MSE.** MSE(θ̂) = E[(θ̂ − θ)²] is the average squared distance from the *truth*, and it combines both ingredients:

 **MSE(θ̂) = Var(θ̂) + (Bias(θ̂))².**

*Proof.* Write θ̂ − θ = (θ̂ − E θ̂) + (E θ̂ − θ). Squaring and taking expectations, the cross term vanishes (E[θ̂ − E θ̂] = 0), leaving Var(θ̂) + Bias² (problem B01).

**The bias–variance trade-off.** An estimator with a little bias but much less variance can have a smaller MSE than an unbiased one. Examples:
- **Variance estimators.** For normal data, SS/(n + 1) has the smallest MSE of all estimators of the form SS/c, even though it is biased (problems B02, C05).
- **Proportions.** The estimator (X + 1)/(n + 2) is biased but beats X/n in MSE when p is not near 0 or 1 (problem B03).
- **Shrinkage.** Multiplying an unbiased estimator by a constant c < 1 introduces bias but cuts the variance by c²; the net effect can be a smaller MSE (problem B06, §4.8).

For an unbiased estimator, MSE = Variance.

**Quant lens.** In finance the "truth" is never observed, so the practical question is the *MSE of a forecast*, which always includes both estimation noise and any bias from model misspecification.

---

## 4.4 Consistency

**Definition.** θ̂ₙ is **consistent** if θ̂ₙ →ᵖ θ as n → ∞: for every ε > 0, P(|θ̂ₙ − θ| > ε) → 0.

**A sufficient condition.** By Chebyshev/Markov, P(|θ̂ − θ| > ε) ≤ MSE(θ̂)/ε². So **if MSE(θ̂ₙ) → 0, then θ̂ₙ is consistent** (problem B08). Equivalently, Bias → 0 and Var → 0.

**Examples.**
- X̄ is consistent for μ (MSE = σ²/n → 0): the weak LLN of Chapter 3 §3.3.
- p̂, s², and SS/n are consistent; the bias of SS/n vanishes like 1/n.
- **Unbiased but not consistent:** the estimator T = X₁ (just the first observation) is unbiased for μ, but its variance σ² never shrinks (problem B07).
- **Consistent but with MSE not → 0:** an estimator that equals X̄ except for a rare, very large wrong value can be consistent while its MSE explodes (problem C17). So MSE → 0 is sufficient, not necessary.

**Why consistency matters.** It guarantees that more data eventually helps. An inconsistent estimator is useless in the long run, however unbiased.

---

## 4.5 Efficiency

**Relative efficiency.** For two unbiased estimators θ̂₁ and θ̂₂, the efficiency of θ̂₁ relative to θ̂₂ is Var(θ̂₂)/Var(θ̂₁). Equal to 1 means equally good; below 1 means θ̂₁ is worse, needing about 1/eff times as much data for the same precision.
- For normal data, the median has efficiency 2/π ≈ 0.64 relative to the mean (Chapter 3 §3.9, problem A10).
- For Uniform(0, θ), the method-of-moments estimator 2X̄ has variance θ²/(3n), while the max-based unbiased estimator has variance θ²/(n(n + 2)): efficiency 3/(n + 2) → 0 (problem B14).

**Combining independent unbiased estimators.** If θ̂₁ and θ̂₂ are independent and unbiased with variances v₁ and v₂, the combination wθ̂₁ + (1 − w)θ̂₂ is unbiased, with minimum variance at
 **w* = v₂/(v₁ + v₂)** (weights proportional to the precisions 1/v), and Var_min = v₁v₂/(v₁ + v₂), i.e. **1/Var_min = 1/v₁ + 1/v₂** (problems A11, B05, C01).
This is why a pooled variance weights each sample by its degrees of freedom (problem C06).

**Better than "best unbiased"?** A uniformly best unbiased estimator (the one with the smallest variance for every θ) may exist, and Chapter 6 gives a lower bound (Cramér–Rao) and tools (sufficiency, Rao–Blackwell) to find it. But the *MSE*-best estimator can be biased (§4.3).

---

## 4.6 A gallery of standard estimators

| Parameter | Estimator | Bias | Variance / MSE | Notes |
|---|---|---|---|---|
| μ (normal) | X̄ | 0 | σ²/n | consistent, efficient |
| σ² (normal) | s² = SS/(n − 1) | 0 | 2σ⁴/(n − 1) | unbiased |
| σ² (normal) | SS/n | −σ²/n | MSE (2n − 1)σ⁴/n² | biased, consistent |
| σ² (normal) | SS/(n + 1) | −2σ²/(n + 1) | MSE 2σ⁴/(n + 1) | **smallest MSE** in the family SS/c |
| p | X/n | 0 | p(1 − p)/n | unbiased |
| p | (X + 1)/(n + 2) | (1 − 2p)/(n + 2) | Var = np(1 − p)/(n + 2)²; MSE = [np(1 − p) + (1 − 2p)²]/(n + 2)² | shrunk toward ½ |
| λ (Poisson) | X̄ | 0 | λ/n | |
| θ (Uniform(0, θ)) | max M | −θ/(n + 1) | θ²n/((n + 1)²(n + 2)) | MSE 2θ²/((n + 1)(n + 2)) |
| θ (Uniform(0, θ)) | (n + 1)M/n | 0 | θ²/(n(n + 2)) | unbiased, efficient |
| θ (Uniform(0, θ)) | 2X̄ | 0 | θ²/(3n) | method of moments, inefficient |
| 1/λ (exponential mean) | X̄ | 0 | 1/(nλ²) | |
| λ (exponential rate) | 1/X̄ | +λ/(n − 1) | | biased up; (n − 1)/ΣXᵢ is unbiased |

---

## 4.7 Estimating a function of a parameter

**Plug-in principle.** To estimate g(θ), use g(θ̂). It is consistent whenever θ̂ is and g is continuous.

**But unbiasedness is lost.** If g is not linear, E[g(θ̂)] ≠ g(E[θ̂]) in general, and Jensen's inequality (Chapter 2 §2.2) gives the direction:
- g convex ⇒ E[g(θ̂)] ≥ g(θ): positive bias. Example: X̄² estimates μ² with bias +σ²/n (problem A16); 1/X̄ over-estimates λ (problem B10); e^(−X̄) over-estimates e^(−λ) (problem B09).
- g concave ⇒ negative bias. Example: s underestimates σ.

**Bias correction.** Sometimes there is an exact fix: (X̄² − s²/n) is unbiased for μ²; (1 − 1/n)^(ΣXᵢ) is unbiased for e^(−λ) in the Poisson model.

**First-order accuracy (delta method preview).** For smooth g, Var(g(θ̂)) ≈ g′(θ)² Var(θ̂). For example, e^(X̄) has SE ≈ e^μ σ/√n (problem C08). Chapter 11 develops this fully.

**Quant lens.** Estimating a Sharpe ratio X̄/s: for normal data with n = 10 the estimator over-states the true Sharpe ratio by about 9% (problem B15). Estimating a correlation by r gives a slight downward bias, about ρ(1 − ρ²)/(2n) (problem B16).

---

## 4.8 Shrinkage and Stein's paradox

**Shrinkage** means pulling an estimate toward a target (zero, a pooled mean, a prior guess). It adds bias but cuts variance.

**Optimal scaling.** If X̄ ~ (μ, v) with v = σ²/n, the multiple cX̄ has MSE c²v + (c − 1)²μ². This is minimised at c* = μ²/(μ² + v) < 1, giving MSE = c*v < v (problem B06, C02). The catch: c* depends on the unknown μ.

**Stein's paradox.** For X ~ N(θ, Iₚ) with p ≥ 3 *unknown means estimated together*, the James–Stein estimator
 θ̂_JS = (1 − (p − 2)/‖X‖²) X
has **smaller total MSE than X itself for every θ**. For example, with p = 10 and θ = 0, its risk is 2, against 10 for X (problem C03). The paradox is that the improvement comes from borrowing strength across unrelated-looking parameters.

**Quant lens.** Sample covariance matrices are noisy and, when the number of assets N exceeds the number of observations T, singular. Shrinking the sample covariance toward a structured target (identity, one-factor model, constant correlation) is standard practice precisely because of this bias–variance trade-off (problems C15, C18).

---

## 4.9 Robust estimators and contamination

**Efficiency depends on the population.**
- Normal data: mean efficiency 1, median 0.64, 10%-trimmed mean about 0.94 (problem C10).
- **Contaminated normal** (95% N(0, 1) plus 5% N(0, 25)): the mean's variance is the mixture variance 2.2/n; the median's is about 1.70/n, so the median becomes the *more* efficient (problem B12).
- **Midrange for uniform data:** for a Uniform(μ − a, μ + a) sample the midrange (min + max)/2 has variance 2a²/((n + 1)(n + 2)), far smaller than the mean's a²/(3n) (problem C16).

**Lesson.** "Best" estimator depends on the data-generating distribution. When you do not know it, choose an estimator with good performance across plausible shapes (a trimmed mean, a Huber-type estimator) rather than the optimum for one shape.

---

## 4.10 Rao–Blackwell: improving an estimator by conditioning (preview)

Given any unbiased estimator T and a statistic S that "captures all the information" about θ (a sufficient statistic, Chapter 6), the estimator E[T | S] is also unbiased and **never has larger variance** than T. Examples:
- T = X₁ for μ; conditioning on X̄ gives X̄, reducing the variance from σ² to σ²/n.
- T = 1{X₁ = 0} for e^(−λ) in the Poisson model; conditioning on ΣXᵢ gives (1 − 1/n)^(ΣXᵢ), cutting the variance by about 97% in the case n = 10, λ = 2 (problem C07).

---

## 4.11 The quant lens, in one page

1. **Estimating mean returns is hopeless in short samples.** With monthly volatility 4% and 5 years of data, the standard error of the average monthly return is 0.52%, i.e. about 6.2% per year, comparable to the expected return itself (problem B18). Even 56 years of data are needed to pin an annual mean to ±2% when volatility is 15% (problem C18).
2. **Estimation error is a bigger problem than model error.** Plugging noisy estimates of means and covariances into an optimiser amplifies the noise: the optimiser piles into assets whose estimates are accidentally too good. Shrinkage estimators (for means, covariances) are the cure.
3. **Selection bias in estimates.** If you pick the best of K assets by sample Sharpe ratio, the winner's estimate is biased upward. With K = 50 assets and no true edge, n = 60 months, the expected best monthly Sharpe is about 2.25/√60 = 0.29, an annualised 1.0 (problem C14).
4. **Window length is a bias–variance choice.** A longer window reduces variance but adds bias if the mean drifts: with drift 0.01 per period and unit volatility, the MSE-optimal window is about 27 periods (problem C13). Exponential weighting with decay λ is equivalent to an effective window of (1 + λ)/(1 − λ) observations (problem C12).
5. **Transformations bias estimates.** Sharpe ratios, correlations, volatilities and growth rates computed from estimated parameters are biased; the bias is small for large n but not negligible for short histories.
6. **Unbiasedness is not the goal.** The estimator with smallest MSE is usually what you want; sometimes that means accepting bias (variance estimation, shrinkage).

---

## Formula sheet (Chapter 4)

| Quantity | Formula |
|---|---|
| Bias | E[θ̂] − θ |
| MSE | Var(θ̂) + Bias² |
| Chebyshev link | P(\|θ̂ − θ\| > ε) ≤ MSE/ε² |
| Consistency | MSE → 0 ⇒ consistent |
| Relative efficiency | Var(θ̂₂)/Var(θ̂₁) |
| Inverse-variance weights | w* = v₂/(v₁ + v₂); Var = v₁v₂/(v₁ + v₂) |
| Variance family (normal) | MSE(SS/c) = σ⁴[2(n − 1) + (n − 1 − c)²]/c², minimised at c = n + 1 |
| Proportion shrinkage | p̃ = (X + 1)/(n + 2) |
| Uniform max | E[M] = nθ/(n + 1); unbiased (n + 1)M/n has Var θ²/(n(n + 2)) |
| Optimal scaling | c* = μ²/(μ² + σ²/n), MSE = c* σ²/n |
| James–Stein | (1 − (p − 2)/‖X‖²)X for p ≥ 3 |
| Jensen bias | convex g: E[g(θ̂)] ≥ g(θ) |
| Delta method | Var(g(θ̂)) ≈ g′(θ)² Var(θ̂) |
| EWMA effective window | (1 + λ)/(1 − λ) |

## Tool choice: which estimator should I use?

| Situation | Choose | Why |
|---|---|---|
| Mean of normal data | sample mean | unbiased, minimum variance |
| Mean of heavy-tailed or contaminated data | median or trimmed mean | resistant, more efficient |
| Variance of normal data, minimising MSE | SS/(n + 1) | smallest MSE |
| Variance of normal data, unbiased | SS/(n − 1) | unbiased |
| Proportion near 0 or 1 | X/n | shrinkage hurts at the ends |
| Proportion with small n, p mid-range | (X + 1)/(n + 2) | lower MSE |
| Several independent estimates of one quantity | inverse-variance weighted average | minimum variance |
| Many related parameters (p ≥ 3) | shrinkage (James–Stein) | dominates the raw estimates |
| Function of a parameter | plug-in, then bias-correct or use delta method | transformations bias |
| Covariance with N ≥ T | shrinkage to a structured target | sample matrix is singular/noisy |

## Common traps

1. Believing unbiased means "close". An unbiased estimator can have a huge variance.
2. Ignoring the bias–variance trade-off: lower MSE sometimes needs bias.
3. Computing MSE as Var only when the estimator is biased.
4. Assuming E[g(θ̂)] = g(E[θ̂]) (Jensen).
5. Confusing the standard deviation of the data (σ) with the standard error of the estimator.
6. Calling an estimator consistent because it is unbiased (X₁ is unbiased but not consistent).
7. Using the sample variance divisor n − 1 for MSE-optimality; it is unbiased, not MSE-optimal.
8. Averaging two estimates of different precision with equal weights.
9. Comparing efficiencies without checking the population shape.
10. Forgetting that sample Sharpe ratios and correlations are biased in short samples.

## Problem map

| Section | Long problems |
|---|---|
| 4.1 Estimators and estimates | A01 |
| 4.2 Bias | A01, A02, A05, A09, A12, A15, A16 |
| 4.3 Variance and MSE | A02, A03, A04, A06, A08, B01, B02, B03, B06, C05 |
| 4.4 Consistency | A07, A13, B07, B08, C17 |
| 4.5 Efficiency | A10, A11, B05, B11, B14, C01, C06 |
| 4.6 Standard estimators | A06, A09, A14, A18, B02, B03, B04, B13 |
| 4.7 Functions of parameters | A15, A16, B09, B10, B15, B16, C04, C08, C11 |
| 4.8 Shrinkage | A08, B06, C02, C03, C09, C15 |
| 4.9 Robust estimators | A17, B12, C10, C16 |
| 4.10 Rao–Blackwell | C07 |
| 4.11 Quant lens | B15, B16, B18, C12, C13, C14, C15, C18 |
