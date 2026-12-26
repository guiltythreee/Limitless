# Statistics · Chapter 2 — Random Variables: Expectation, Variance, Covariance and MGFs

**Limitless Statistics Archive · Part I: Foundations (how data behaves)**

Chapter 1 described *data you have*. Chapter 2 describes the *machine that produces data*: the random variable and its distribution. Every statistic in the rest of the course (estimators, tests, regression coefficients, risk numbers) is itself a random variable, so we need the tools of this chapter to say how it behaves: its centre (expectation), its spread (variance), how it moves with another variable (covariance), and a compact fingerprint that makes sums easy (the moment generating function).

**How to read this chapter.** Sections §2.1 to §2.11 build on each other. Each ends with a **Quant lens** where useful. Every problem and every MCQ solution names the section to re-read (for example "Theory §2.5").

**Conventions.**
- Capital letters (X, Y) are random variables; lowercase (x, y) are values.
- E[X] = expectation; Var(X) = E[(X − E[X])²]; Cov(X, Y) = E[(X − E X)(Y − E Y)].
- Φ and φ are the standard normal CDF and density.
- Where Chapter 1 had a "sample" version of a formula, this chapter has its **population** counterpart: sums over data become sums (or integrals) weighted by probabilities.

---

## 2.1 Random variables and distributions

**Random variable.** A number whose value depends on chance: the roll of a die, tomorrow's return, the number of trades before a loss.

**Discrete versus continuous.**
- **Discrete:** takes countably many values. Described by a **probability mass function** p(x) = P(X = x), with p(x) ≥ 0 and Σp(x) = 1.
- **Continuous:** takes values in an interval. Described by a **density** f(x) ≥ 0 with ∫f(x)dx = 1. Probabilities are areas: P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx, and P(X = x) = 0 for every single x.

**CDF.** F(x) = P(X ≤ x). It rises from 0 to 1 and determines everything. In the discrete case it is a staircase (the population version of the empirical CDF of Chapter 1 §1.9); in the continuous case F′(x) = f(x).

**Quantile.** The p-quantile is the value q with F(q) = p. The median is the 0.5-quantile, and **Value at Risk** (Chapter 1 §1.4) is a quantile of the loss distribution.

> **Analogy.** A distribution is a recipe, and a sample is one dish cooked from the recipe. Chapter 1 tasted dishes; this chapter reads the recipe.

---

## 2.2 Expectation: the long-run average

**Definition.**
- Discrete: E[X] = Σ x · p(x).
- Continuous: E[X] = ∫ x · f(x) dx.
It is the balance point of the distribution (the population analogue of Chapter 1's mean) and the long-run average over many independent repetitions.

**Law of the unconscious statistician (LOTUS).** To get E[g(X)] you do **not** need the distribution of g(X):
 E[g(X)] = Σ g(x) p(x) or ∫ g(x) f(x) dx.

**Linearity (the most useful fact in the chapter).** For any random variables X and Y (dependent or not) and constants a, b:
 **E[aX + bY + c] = a E[X] + b E[Y] + c.**
No independence is needed. *Proof sketch:* sums and integrals are linear.

**Indicator trick.** The indicator of an event A, written 1_A, equals 1 if A happens and 0 otherwise, and E[1_A] = P(A). To count something, write the count as a sum of indicators and use linearity. Example: the expected number of fixed points in a random permutation of n objects is n × (1/n) = 1, whatever n is (problem A04).

**Tail-sum formula.** For a non-negative integer-valued X: E[X] = Σₖ₌₁^∞ P(X ≥ k). For non-negative continuous X: E[X] = ∫₀^∞ P(X > x) dx (problem B01).

**Expectation of a product.** In general E[XY] ≠ E[X]E[Y]. If X and Y are **independent**, then E[XY] = E[X]E[Y].

**Jensen's inequality.** If g is **convex** (it bends upward, like x², 1/x for x > 0, eˣ), then
 **E[g(X)] ≥ g(E[X])**,
and the inequality reverses for concave g (like √x or ln x). Equality holds only if X is constant or g is linear on the range of X. Examples: E[X²] ≥ (E[X])² (that is just Var ≥ 0); E[ln X] ≤ ln E[X]; E[√X] ≤ √E[X] (problems A17, C01).

**Quant lens.** Jensen's inequality is the reason "average return" and "compound growth" differ (Chapter 1 §1.12): E[ln(1 + R)] ≤ ln(1 + E[R]), so the log of the average growth overstates the average of the log growth. It is also why a convex payoff (an option) is worth more when volatility is higher.

---

## 2.3 Variance and standard deviation

**Definition.** Var(X) = E[(X − μ)²] with μ = E[X]. The standard deviation is sd(X) = √Var(X).

**Computational form.** **Var(X) = E[X²] − (E[X])².** *Proof:* expand (X − μ)² = X² − 2μX + μ² and take expectations: E[X²] − 2μ² + μ² = E[X²] − μ².

**Linear changes.** Var(aX + b) = a² Var(X); sd(aX + b) = |a| sd(X). A shift never changes spread.

**Standardising.** Z = (X − μ)/σ has E[Z] = 0 and Var(Z) = 1.

**Independent sums.** If X and Y are independent, Var(X + Y) = Var(X) + Var(Y). Note that Var(X − Y) is also Var(X) + Var(Y): uncertainty adds even when you subtract. For n independent copies, Var(X₁ + … + Xₙ) = nσ², so the sd of the sum is σ√n and the sd of the average is σ/√n. This is the engine behind the √T rule of Chapter 1 §1.12.

**Chebyshev (population form).** P(|X − μ| ≥ kσ) ≤ 1/k² for every distribution with a finite variance (Chapter 1 §1.5, proved again in §2.9).

---

## 2.4 A catalogue of distributions and their moments

Learn this table; it is used in every later chapter.

| Distribution | Describes | pmf / density | Mean | Variance |
|---|---|---|---|---|
| Bernoulli(p) | one yes/no trial | P(1) = p, P(0) = 1 − p | p | p(1 − p) |
| Binomial(n, p) | successes in n independent trials | C(n,k)pᵏ(1 − p)ⁿ⁻ᵏ | np | np(1 − p) |
| Geometric(p) | trials until the first success (support 1, 2, …) | (1 − p)ᵏ⁻¹p | 1/p | (1 − p)/p² |
| Poisson(λ) | count of rare events at rate λ | e^(−λ)λᵏ/k! | λ | λ |
| Uniform(a, b) | "no preference" on an interval | 1/(b − a) | (a + b)/2 | (b − a)²/12 |
| Exponential(λ) | waiting time at rate λ | λe^(−λx), x ≥ 0 | 1/λ | 1/λ² |
| Normal(μ, σ²) | sums of many small effects | (1/σ√2π) e^(−(x−μ)²/2σ²) | μ | σ² |
| Lognormal(μ, σ²) | e^Z with Z ~ N(μ, σ²) | — | e^(μ + σ²/2) | (e^(σ²) − 1)e^(2μ + σ²) |
| Cauchy | ratio of two normals | 1/(π(1 + x²)) | **does not exist** | **does not exist** |

**Useful facts.**
- **Memorylessness** (geometric and exponential): P(X > s + t | X > s) = P(X > t). The past does not change the remaining wait.
- **Sums of independent variables** of the same family stay in the family: Binomial(n₁, p) + Binomial(n₂, p) = Binomial(n₁ + n₂, p); Poisson(λ₁) + Poisson(λ₂) = Poisson(λ₁ + λ₂); N(μ₁, σ₁²) + N(μ₂, σ₂²) = N(μ₁ + μ₂, σ₁² + σ₂²) (problems B09, B14).
- **Minimum of independent exponentials:** min(Exp(λ₁), Exp(λ₂)) ~ Exp(λ₁ + λ₂), and P(X₁ < X₂) = λ₁/(λ₁ + λ₂) (problem B07).
- **Normal probabilities:** 68.3% within 1σ, 95.4% within 2σ, 99.7% within 3σ. Always standardise first: P(X ≤ x) = Φ((x − μ)/σ).
- **Lognormal:** its mean e^(μ + σ²/2) is *above* its median e^μ; the factor e^(σ²/2) is a Jensen gap (§2.2).

---

## 2.5 Two random variables: joint distributions, covariance, correlation

**Joint distribution.** A joint pmf p(x, y) (or density f(x, y)) describes the pair. The **marginal** of X is obtained by summing (or integrating) out Y: p_X(x) = Σᵧ p(x, y).

**Independence.** X and Y are independent if p(x, y) = p_X(x)p_Y(y) for all x, y: the joint table is the product of its margins. Independence implies E[XY] = E[X]E[Y] and Cov = 0, and it also makes every function of X independent of every function of Y.

**Covariance.** Cov(X, Y) = E[(X − μ_X)(Y − μ_Y)] = **E[XY] − E[X]E[Y]**. Properties:
1. Cov(X, X) = Var(X).
2. Cov(aX + b, cY + d) = ac Cov(X, Y).
3. Cov is **bilinear**: Cov(X + Y, Z) = Cov(X, Z) + Cov(Y, Z).

**Correlation.** ρ = Cov(X, Y)/(σ_X σ_Y), always in [−1, 1] (Cauchy–Schwarz, problem C03). ρ = ±1 exactly when Y = aX + b with a ≠ 0.

**Variance of a combination.**
 **Var(aX + bY) = a²Var(X) + b²Var(Y) + 2ab Cov(X, Y).**
For many variables: Var(ΣXᵢ) = ΣVar(Xᵢ) + 2Σ_{i<j}Cov(Xᵢ, Xⱼ).

**Uncorrelated is weaker than independent.** Independent ⇒ uncorrelated, but not the reverse. If X is symmetric about 0 with a finite third moment and Y = X², then Cov(X, Y) = E[X³] = 0 although Y is a function of X (problem B11). (For **jointly normal** variables, uncorrelated *does* imply independent.)

**Quant lens.** The portfolio variance formula above, with weights w and 1 − w, is the whole story of two-asset diversification (problem B18).

---

## 2.6 Conditional expectation and the law of total variance

**Conditional expectation.** E[Y | X = x] is the average of Y among the cases where X = x. Written E[Y | X], it is itself a random variable (a function of X).

**Tower property (law of total expectation).** **E[Y] = E[ E[Y | X] ].** Average the conditional averages.

**Law of total variance.**
 **Var(Y) = E[ Var(Y | X) ] + Var( E[Y | X] ).**
This is the population version of Chapter 1's "total = within + between" (§1.7). The first term is the average spread *inside* each X-group; the second is the spread *between* the group means.

**Best prediction.** Among all functions h(X), the one that minimises the mean squared error E[(Y − h(X))²] is **h(X) = E[Y | X]** (problem C05). This is why regression (Chapter 14) is, at heart, a conditional expectation.

**Mixtures and random sums.**
- A **mixture** (pick a regime at random, then draw from it) has total variance = average regime variance + variance of regime means. Mixing normal regimes with different variances produces **heavy tails** (positive excess kurtosis) even though each regime is normal (problem B12).
- **Random sum** S = X₁ + … + X_N with N independent of the Xᵢ: E[S] = E[N]E[X] and Var(S) = E[N]Var(X) + Var(N)(E[X])² (problems B13, C15).

**Bivariate normal.** If (X, Y) is jointly normal, then E[Y | X = x] = μ_Y + ρ(σ_Y/σ_X)(x − μ_X) (a straight line in x) and Var(Y | X) = σ_Y²(1 − ρ²) (a constant) (problem C05).

---

## 2.7 Moments, skewness and kurtosis of a distribution

**Moments.** The k-th moment is E[Xᵏ]; the k-th **central moment** is E[(X − μ)ᵏ]. The first central moment is 0, the second is the variance.

**Shape.** Skewness γ = E[(X − μ)³]/σ³ and kurtosis κ = E[(X − μ)⁴]/σ⁴ (excess = κ − 3) are the population versions of Chapter 1 §1.5.
- Normal: γ = 0, κ = 3.
- Exponential(λ): γ = 2, κ = 9 (problem C06).
- Bernoulli(p): κ = (1 − 3pq)/(pq), and the bound κ ≥ 1 + γ² holds for every distribution (Chapter 1 problem C17).

**Heavy tails.** Heavy-tailed distributions can have **infinite** higher moments: the Cauchy has no mean, and some distributions have a mean but no variance. Whether E[Xᵏ] exists depends on how fast the tail decays.

---

## 2.8 The moment generating function (MGF)

**Definition.** M_X(t) = E[e^(tX)], for t in an interval around 0 where the expectation is finite.

**Why it is useful.**
1. **Moments by differentiation:** M_X(0) = 1, M′_X(0) = E[X], M″_X(0) = E[X²], and in general **E[Xᵏ] = M_X^(k)(0)**. (Expand e^(tX) = 1 + tX + t²X²/2! + …; the coefficient of tᵏ/k! is E[Xᵏ].)
2. **Sums of independent variables multiply:** if X and Y are independent, M_{X+Y}(t) = M_X(t)M_Y(t). This turns convolutions into products.
3. **Uniqueness:** if two distributions have MGFs that agree on an interval around 0, they are the same distribution. So we can *recognise* a distribution from its MGF.
4. **Linear changes:** M_{aX+b}(t) = e^(bt)M_X(at).

**Key MGFs.**
| Distribution | M(t) |
|---|---|
| Bernoulli(p) | 1 − p + pe^t |
| Binomial(n, p) | (1 − p + pe^t)ⁿ |
| Poisson(λ) | exp(λ(e^t − 1)) |
| Exponential(λ) | λ/(λ − t), t < λ |
| Normal(μ, σ²) | exp(μt + σ²t²/2) |
| Gamma(n, λ) (sum of n Exp(λ)) | (λ/(λ − t))ⁿ |

**Examples of recognition.** The sum of n independent Bernoulli(p) variables has MGF (1 − p + pe^t)ⁿ, so it is Binomial(n, p). The sum of independent Poissons has MGF exp((λ₁ + λ₂)(e^t − 1)), so it is Poisson(λ₁ + λ₂).

**Limitation.** The MGF may not exist for any t ≠ 0 when tails are heavy: the Cauchy has none, and the **lognormal's MGF is infinite for every t > 0** (problem C07). The **characteristic function** E[e^(itX)] always exists and plays the same role; the Cauchy's is e^(−|t|) (Chapter 1 problem C08).

**Central limit theorem (idea).** For iid variables with mean μ and variance σ², the standardised sum Zₙ = (ΣXᵢ − nμ)/(σ√n) has MGF [M_Y(t/√n)]ⁿ, where Y = (X − μ)/σ has mean 0 and variance 1. If the standardised variable Y has an MGF finite in a neighbourhood of 0, then M_Y(s) = 1 + s²/2 + o(s²), so [M_Y(t/√n)]ⁿ → e^(t²/2), the standard normal's MGF. This gives an MGF-based proof under that extra condition. The finite-variance CLT itself does not require an MGF to exist (for example, a lognormal variable has finite variance but no MGF for positive t); its general proof uses characteristic functions or other methods (problem C08). Chapter 3 uses this heavily.

---

## 2.9 Inequalities

**Markov.** If X ≥ 0 then P(X ≥ a) ≤ E[X]/a for every a > 0. (E[X] ≥ E[X · 1{X ≥ a}] ≥ a P(X ≥ a).) It needs *only* a non-negative variable and its mean.

**Chebyshev.** Apply Markov to (X − μ)²: P(|X − μ| ≥ t) ≤ σ²/t², i.e. ≤ 1/k² for t = kσ.

**Cantelli (one-sided Chebyshev).** P(X − μ ≥ t) ≤ σ²/(σ² + t²) for t > 0. It is sharper than Chebyshev for one tail (problems B17, C02).

**Cauchy–Schwarz.** (E[XY])² ≤ E[X²]E[Y²]; for covariance, |Cov(X, Y)| ≤ σ_Xσ_Y.

**Jensen.** See §2.2.

**Chernoff bound (via the MGF).** For any s > 0, P(X ≥ a) = P(e^(sX) ≥ e^(sa)) ≤ e^(−sa)M_X(s). Minimise the right side over s to get the best bound. For a standard normal this gives P(Z ≥ a) ≤ e^(−a²/2): exponentially small in a, far tighter than Chebyshev's polynomial bound (problem C09).

**Quant lens.** These bounds are distribution-free guardrails for risk limits: they say how bad a tail can be given only a mean and a variance. Chernoff-type bounds are what justify "5-sigma events are rare *if* tails are light" (the "if" is the assumption in an MGF).

---

## 2.10 Transformations

**Linear.** Y = aX + b: E[Y] = aE[X] + b, Var(Y) = a²Var(X), and a normal stays normal.

**Monotone g.** If Y = g(X) with g increasing, then F_Y(y) = F_X(g⁻¹(y)), and for the density f_Y(y) = f_X(g⁻¹(y)) · |d g⁻¹(y)/dy|.

**Probability integral transform.** If X has a continuous CDF F, then U = F(X) is Uniform(0, 1). Conversely, X = F⁻¹(U) has distribution F. This is how simulation produces any distribution: for example, −ln(U)/λ is Exponential(λ) (problem C17).

**Normal ↔ lognormal.** If Z ~ N(μ, σ²), then e^Z is lognormal. Prices are modelled this way: log-returns normal, prices lognormal.

**Min and max of iid variables.** For n iid U(0, 1): E[max] = n/(n + 1), E[min] = 1/(n + 1) (problem C16). For iid N(0, 1) pairs, E[max(X, Y)] = 1/√π (problem C11).

**Expected payoff of a call-type function (normal case).** If X ~ N(μ, σ²) and d = (μ − K)/σ, then
 **E[(X − K)⁺] = σ φ(d) + (μ − K) Φ(d).**
It is the building block of option pricing (problem C12).

---

## 2.11 The quant lens, in one page

1. **Expectation is linear; variance is not.** Portfolio return is a weighted sum of returns, so its mean is exact; its variance needs the covariances (§2.5).
2. **Diversification** works through covariance. The variance of an equal-weight average of n assets with variance σ² and common correlation ρ is σ²[1/n + (n − 1)ρ/n], which tends to ρσ², not to 0.
3. **Jensen's gap** explains why compound growth is below average return (≈ σ²/2), why the lognormal mean exceeds its median, and why convex payoffs gain from volatility.
4. **Conditional expectation** is the best forecast; the law of total variance splits risk into "explained" and "unexplained" parts.
5. **Mixtures create fat tails.** A market that is calm 80% of the time and turbulent 20% of the time has far higher kurtosis than either regime alone (problem B12).
6. **St Petersburg warning.** Expectation can be infinite, and then it is the wrong summary: the game that pays 2ᵏ with probability 2⁻ᵏ has E = ∞, yet nobody pays more than a few dollars. Utility (e.g. a log) fixes this: E[ln payoff] = 2 ln 2, a certainty equivalent of only 4 (problem C14).
7. **MGFs fail for heavy tails.** If E[e^(tX)] = ∞ for all t > 0 (lognormal, Cauchy), Chernoff-type bounds are unavailable and tail risk must be handled with other tools.

---

## Formula sheet (Chapter 2)

| Quantity | Formula |
|---|---|
| Expectation | Σx p(x) or ∫x f(x)dx |
| LOTUS | E[g(X)] = Σg(x)p(x) or ∫g(x)f(x)dx |
| Linearity | E[aX + bY + c] = aE[X] + bE[Y] + c |
| Indicator | E[1_A] = P(A) |
| Tail sum | E[X] = Σ_{k≥1} P(X ≥ k) (non-negative integer X) |
| Jensen | convex g: E[g(X)] ≥ g(E[X]) |
| Variance | E[X²] − (E[X])²; Var(aX + b) = a²Var(X) |
| Cov | E[XY] − E[X]E[Y]; Cov(aX+b, cY+d) = ac·Cov(X,Y) |
| Var(aX + bY) | a²VarX + b²VarY + 2ab Cov(X,Y) |
| Correlation | Cov/(σ_Xσ_Y) ∈ [−1, 1] |
| Tower | E[Y] = E[E[Y\|X]] |
| Total variance | Var(Y) = E[Var(Y\|X)] + Var(E[Y\|X]) |
| Random sum | E[S] = E[N]E[X]; Var(S) = E[N]Var(X) + Var(N)(E[X])² |
| MGF | M(t) = E[e^(tX)]; E[Xᵏ] = M⁽ᵏ⁾(0); independent sum: product |
| Markov | P(X ≥ a) ≤ E[X]/a (X ≥ 0) |
| Chebyshev, Cantelli | P(\|X − μ\| ≥ t) ≤ σ²/t²; P(X − μ ≥ t) ≤ σ²/(σ² + t²) |
| Chernoff | P(X ≥ a) ≤ min_s e^(−sa)M(s) |
| Lognormal mean | e^(μ + σ²/2) |
| Normal call payoff | σφ(d) + (μ − K)Φ(d), d = (μ − K)/σ |
| Min/max of n U(0,1) | E[max] = n/(n+1), E[min] = 1/(n+1) |

## Tool choice: which tool should I reach for?

| Situation | Tool | Why |
|---|---|---|
| Expected count of something | indicators + linearity | no independence needed |
| Variance of a sum | Var of each + 2 × covariances | independence only removes the covariance terms |
| Sum of independent variables, recognise the family | MGF product | multiplication instead of convolution |
| Mixture or two-stage experiment | tower and total variance | split by stage |
| Best forecast of Y from X | E[Y \| X] | minimises mean squared error |
| Only the mean (and variance) known | Markov, Chebyshev, Cantelli | distribution-free bounds |
| Tail of a light-tailed sum | Chernoff with the MGF | exponentially small bound |
| Convex or concave function of a random variable | Jensen | tells you the sign of the gap |
| Distribution of g(X) for monotone g | CDF method / change of variables | or LOTUS if only the mean is needed |

## Common traps

1. Using E[XY] = E[X]E[Y] without independence.
2. Treating "uncorrelated" as "independent".
3. Var(X − Y) = Var(X) − Var(Y) (it is the **sum** when independent).
4. Forgetting that Var(aX) = a²Var(X), not a·Var(X).
5. Applying E[g(X)] = g(E[X]) to a non-linear g (Jensen says it goes the wrong way for convex g).
6. Standardising with σ² instead of σ when computing normal probabilities.
7. Using a geometric variable's support from 0 when the definition counts trials from 1 (check the convention).
8. Believing an MGF always exists (it does not for the Cauchy or the lognormal).
9. Using the mean as a "typical value" for a heavily skewed or infinite-mean distribution.
10. Mixing up the sum of n iid variables (variance nσ²) with the average (variance σ²/n).

## Problem map

| Section | Long problems |
|---|---|
| 2.1 Random variables | A01, A09, A10 |
| 2.2 Expectation | A02, A03, A04, A17, B01, B16, C01, C14 |
| 2.3 Variance | A01, A02, A03, A13, B02 |
| 2.4 Distributions | A05, A06, A07, A08, B03, B05, B06, B07, B09, B15, C13 |
| 2.5 Covariance | A11, A12, A13, B03, B04, B10, B11, B18, C03 |
| 2.6 Conditional expectation | A18, B12, B13, C04, C05, C15 |
| 2.7 Moments and shape | B08, B12, C06 |
| 2.8 MGFs | A14, A15, B08, B14, B15, C06, C07, C08, C18 |
| 2.9 Inequalities | A16, B17, C02, C09, C10 |
| 2.10 Transformations | C11, C12, C16, C17 |
| 2.11 Quant lens | B16, B18, C13, C14 |
