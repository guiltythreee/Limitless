# Statistics · Chapter 3 — Solutions to the Long Problems

**Sampling Distributions: LLN, CLT, and the Chi-square, t and F Distributions · Limitless Statistics Archive**

Every numerical answer below was checked by code (and by simulation where noted). Each solution names the theory section to re-read.

---

## Tier A — Warm-up and classics

### STAT3-A01 · The standard error of a mean
*Re-read: Theory §3.1, §3.2.*

**(a)** SE = σ/√n = 12/√36 = 12/6 = **2**.

**(b)** For a normal population X̄ is exactly N(μ, 2²). The event |X̄ − μ| < 4 is |Z| < 4/2 = 2, so the probability is P(|Z| < 2) = **0.9545**.

---

### STAT3-A02 · Mean and variance of X̄
*Re-read: Theory §3.2.*

E[X̄] = μ = **50**. Var(X̄) = σ²/n = 100/25 = **4**. SE(X̄) = **2**. None of these needs a shape assumption: the mean and variance of X̄ follow from linearity and independence alone (with a finite variance). The *shape* of X̄'s distribution does depend on the population (exactly normal for a normal population, approximately normal by the CLT otherwise).

---

### STAT3-A03 · Mean versus single observation
*Re-read: Theory §3.2.*

For one observation, z = (105 − 100)/15 = 0.333 and P(X > 105) = **0.3694**. For the mean of 9, SE = 15/√9 = 5, so z = (105 − 100)/5 = 1 and P(X̄ > 105) = **0.1587**. An average is much less likely than a single score to land far from the mean: averaging shrinks the spread by √9 = 3.

---

### STAT3-A04 · Sample size for a target precision
*Re-read: Theory §3.2.*

**(a)** σ/√n ≤ 2 gives n ≥ (20/2)² = **100**.

**(b)** σ/√n ≤ 1 gives n ≥ 20² = **400**.

**(c)** Doubling the required precision (halving the SE) multiplies the sample size by **4**. Precision grows like √n, which is why each extra decimal of accuracy gets expensive.

---

### STAT3-A05 · The LLN and Chebyshev
*Re-read: Theory §3.3.*

**(a)** E[p̂] = 0.5 and Var(p̂) = 0.25/100 = **0.0025** (sd 0.05).

**(b)** Chebyshev: P(|p̂ − 0.5| ≥ 0.1) ≤ 0.0025/0.1² = **0.25**. The normal approximation says |p̂ − 0.5| ≥ 0.1 is a 2-sd event: 2P(Z > 2) = **0.0455**, about 5.5 times smaller. Chebyshev is valid for every distribution, so it is conservative.

**(c)** 0.25/(n × 0.01) ≤ 0.05 gives **n ≥ 500**.

---

### STAT3-A06 · CLT for a sum of dice
*Re-read: Theory §3.4.*

**(a)** E[S] = 100 × 3.5 = **350**. Var(S) = 100 × 35/12 = 291.7, so sd = **17.08**.

**(b)** Without correction: z = (370 − 350)/17.08 = 1.171, so P ≈ **0.1208**. With the continuity correction, P(S > 370) = P(S ≥ 371) ≈ P(Z > (370.5 − 350)/17.08 = 1.200) = **0.1151**. The exact value (by convolution) is 0.1152, so the corrected version is much closer.

---

### STAT3-A07 · CLT for an exponential mean
*Re-read: Theory §3.4.*

SE = 1/√64 = 0.125, so z = (1.2 − 1)/0.125 = 1.6 and P(X̄ > 1.2) ≈ **0.0548**. The CLT works even though individual exponential waiting times are strongly skewed; the exact answer (a Gamma tail) is slightly larger because X̄ keeps a little of the skew.

---

### STAT3-A08 · Normal approximation to a binomial
*Re-read: Theory §3.4.*

Mean np = 40 and variance np(1 − p) = 24 (sd 4.899). With the continuity correction, P(X ≤ 35) ≈ P(Z ≤ (35.5 − 40)/4.899) = P(Z ≤ −0.918) = **0.1792**. The exact binomial value is 0.1795.

---

### STAT3-A09 · Chi-square basics
*Re-read: Theory §3.6.*

**(a)** Mean k = **5** and variance 2k = **10**.

**(b)** The upper 5% point of χ²₅ is **11.07**.

---

### STAT3-A10 · A squared normal
*Re-read: Theory §3.6.*

**(a)** Z² is **χ² with 1 degree of freedom** (the definition).

**(b)** Z² > 3.841 holds exactly when |Z| > √3.841 = 1.96. So P(Z² > 3.841) = P(|Z| > 1.96) = **0.05**. This is why the 5% critical value of χ²₁ is 3.841 = 1.96².

---

### STAT3-A11 · A sum of squares
*Re-read: Theory §3.6.*

**(a)** W is the sum of three squared independent standard normals, so **W ~ χ²₃**, with mean **3** and variance **6**.

**(b)** 7.815 is the upper 5% critical value of χ²₃, so P(W > 7.815) = **0.05**.

---

### STAT3-A12 · t critical values
*Re-read: Theory §3.7.*

**(a)** t₉: **2.262**; t₂₉: **2.045**.

**(b)** The normal value is 1.960. The t critical values are larger because the t has heavier tails (we are estimating σ with s, which adds uncertainty), and they decrease toward 1.96 as the degrees of freedom increase.

---

### STAT3-A13 · A one-sample t statistic
*Re-read: Theory §3.7.*

**(a)** SE = s/√n = 8/4 = **2**, so t = (52 − 50)/2 = **1.0**.

**(b)** df = n − 1 = **15** and the two-sided 5% critical value is 2.131. Since |1.0| < 2.131, the data are consistent with μ = 50 (the two-sided p-value is about 0.33).

---

### STAT3-A14 · Sample variance of a normal sample
*Re-read: Theory §3.5.*

**(a)** (n − 1)s²/σ² = 10s²/4 ~ **χ²₁₀**.

**(b)** E[s²] = σ² = **4**. Var(s²) = 2σ⁴/(n − 1) = 2 × 16/10 = **3.2** (sd 1.79).

**(c)** The 95th percentile of χ²₁₀ is 18.307, so s² exceeds 18.307 × 4/10 = **7.32** with probability 5%.

---

### STAT3-A15 · A variance-ratio statistic
*Re-read: Theory §3.8.*

**(a)** F = 16/4 = **4** with (n₁ − 1, n₂ − 1) = **(9, 12)** degrees of freedom.

**(b)** The critical value 2.796 is below 4, and the one-sided p-value is P(F(9, 12) > 4) = **0.0143**. So there is evidence at the 5% level that σ₁² > σ₂².

---

### STAT3-A16 · The standard error of a proportion
*Re-read: Theory §3.4.*

**(a)** SE = √(0.3 × 0.7/400) = √0.000525 = **0.0229**.

**(b)** 1.96 × 0.0229 = 0.0449, so the range is 0.30 ± 0.045, i.e. about **(0.255, 0.345)**.

---

### STAT3-A17 · Difference of two sample means
*Re-read: Theory §3.9.*

**(a)** The variances of independent means add: SE = √(100/25 + 100/25) = √8 = **2.828**.

**(b)** If the population means are equal, X̄₁ − X̄₂ has mean 0, so P(X̄₁ − X̄₂ > 5) = P(Z > 5/2.828 = 1.768) = **0.0385**.

---

### STAT3-A18 · Independence of X̄ and s²
*Re-read: Theory §3.5.*

**(a)** X̄ ~ N(0, 1/4) (sd 0.5), and (n − 1)s²/σ² = 3s² ~ χ²₃.

**(b)** For a normal sample, X̄ and s² are independent, so the probabilities multiply: P(X̄ > 0.5) = P(Z > 1) = 0.1587 and P(3s² > 7.815) = 0.05, giving **0.1587 × 0.05 = 0.00793**. Without independence the joint probability could not be found from the two marginals.


---

## Tier B — Core

### STAT3-B01 · Mean and variance of X̄, with correlation
*Re-read: Theory §3.2.*

**(a)** E[X̄] = (1/n)ΣE[Xᵢ] = (1/n)(nμ) = **μ**. By independence, Var(X̄) = (1/n²)ΣVar(Xᵢ) = nσ²/n² = **σ²/n**.

**(b)** With common pairwise correlation ρ, Var(ΣXᵢ) = nσ² + n(n − 1)ρσ², so Var(X̄) = σ²[1/n + (n − 1)ρ/n]. For n = 10 and ρ = 0.2: Var(X̄) = σ²[0.1 + 0.9 × 0.2] = **0.28σ²**. The effective sample size is n_eff = 1/0.28 = **3.57**: ten correlated observations carry about as much information about the mean as 3.6 independent ones.

---

### STAT3-B02 · The weak LLN with Chebyshev
*Re-read: Theory §3.3.*

**(a)** Fix ε > 0. By Chebyshev, P(|X̄ₙ − μ| > ε) ≤ Var(X̄ₙ)/ε² = σ²/(nε²), which tends to 0 as n → ∞. That is X̄ₙ →ᵖ μ.

**(b)** Using the worst case Var(Xᵢ) = 0.25 we need 0.25/(nε²) ≤ 0.05 with ε = 0.05: n ≥ 0.25/(0.0025 × 0.05) = **2000**.

**(c)** It is not tight. The normal approximation needs z = 1.96, i.e. n = 1.96² × 0.25/0.05² ≈ **385**. Chebyshev requires about 5 times more data because it must work for every distribution with that variance, not just the bell-shaped ones.

---

### STAT3-B03 · A CLT calculation
*Re-read: Theory §3.4.*

The total has mean 40 × 500 = 20 000 and sd 300√40 = 1897.4. Then P(total > 22 000) ≈ P(Z > (22 000 − 20 000)/1897.4 = 1.054) = **0.146**. Forty independent claims are enough for the sum to be close to normal even if individual claims are skewed (a larger skew would need more).

---

### STAT3-B04 · Normal approximation to a Poisson
*Re-read: Theory §3.4.*

**(a)** Mean 50, sd √50 = 7.071. With the continuity correction, P(X ≥ 60) ≈ P(Z > (59.5 − 50)/7.071 = 1.3435) = **0.0896**.

**(b)** The exact value is 0.0923, so the approximation is within about 3%. It slightly underestimates the upper tail because the Poisson is right-skewed (a normal curve is symmetric).

---

### STAT3-B05 · How noisy is a volatility estimate?
*Re-read: Theory §3.5, §3.11.*

**(a)** The relative standard deviation of s² is √(Var(s²))/σ² = √(2/(n − 1)). Since s = √(s²), a small relative error in s² produces half that relative error in s (because d(√x)/√x = ½ dx/x). So the relative standard error of s is ½√(2/(n − 1)) = **1/√(2(n − 1))**.

**(b)** For n = 21 the relative error is 1/√40 = 0.158, so SE(s) ≈ 1.2% × 0.158 = **0.19 percentage points**. A volatility measured from one month of daily data is therefore uncertain by roughly 16%.

---

### STAT3-B06 · The chi-square distribution
*Re-read: Theory §3.6.*

**(a)** The MGF is M(t) = (1 − 2t)^(−k/2). Differentiating, M′(t) = k(1 − 2t)^(−k/2 − 1), so E[V] = M′(0) = **k**. Again, M″(t) = k(k + 2)(1 − 2t)^(−k/2 − 2), so E[V²] = k(k + 2) and Var(V) = k² + 2k − k² = **2k**.

**(b)** The 95th percentile of χ²₄ is **9.488**.

**(c)** For independent V_a ~ χ²_a and V_b ~ χ²_b, the MGF of the sum is the product (1 − 2t)^(−a/2)(1 − 2t)^(−b/2) = (1 − 2t)^(−(a+b)/2), which is the MGF of χ²_{a+b}.

---

### STAT3-B07 · The distribution of s²
*Re-read: Theory §3.5.*

With n = 10, 9s²/σ² ~ χ²₉.

**(a)** s² > 2σ² means 9s²/σ² > 18, so P = P(χ²₉ > 18) = **0.0352**.

**(b)** s² < 0.5σ² means 9s²/σ² < 4.5, so P = P(χ²₉ < 4.5) = **0.1245**.

The sample variance can easily be off by a factor of 2 downward (12%) with only 10 observations, and upward only 3.5% of the time: the distribution of s² is right-skewed.

---

### STAT3-B08 · Heavier tails of the t
*Re-read: Theory §3.7.*

P(Z > 2) = 0.0228 and P(T > 2) for 10 degrees of freedom = **0.0367**. The ratio is about **1.6**: a t₁₀ puts about 61% more probability beyond 2 than a normal does. This is the cost of estimating σ from only 11 observations.

---

### STAT3-B09 · A one-sample t test
*Re-read: Theory §3.7.*

**(a)** SE = 2/√25 = 0.4, so t = 0.8/0.4 = **2.0** with **24** degrees of freedom.

**(b)** The two-sided p-value is **0.0569**. The 5% critical value is 2.064 > 2.0, so the result is not significant at 5%; it is borderline (it would be significant at 10%).

---

### STAT3-B10 · A squared t is an F
*Re-read: Theory §3.7, §3.8.*

**(a)** T = Z/√(V/k), so T² = Z²/(V/k) = (Z²/1)/(V/k). Since Z² ~ χ²₁ is independent of V ~ χ²_k, this is the ratio (χ²₁/1)/(χ²_k/k), i.e. **F(1, k)**.

**(b)** For k = 10 the 97.5% quantile of t₁₀ is 2.228, and 2.228² = **4.965**, which equals the 95% quantile of F(1, 10) (4.965). A two-sided t test at 5% and an F test with 1 numerator degree of freedom are the same test.

---

### STAT3-B11 · A variance-ratio test
*Re-read: Theory §3.8.*

**(a)** F = 9/3 = **3** with (20, 15) degrees of freedom.

**(b)** The one-sided p-value is P(F(20, 15) > 3) = **0.0172**. The upper 5% critical value is 2.328 < 3, so we reject H₀: σ₁² = σ₂² in favour of σ₁² > σ₂² at the 5% level.

---

### STAT3-B12 · Pooled variance
*Re-read: Theory §3.9.*

**(a)** sₚ² = (9 × 16 + 11 × 25)/20 = (144 + 275)/20 = **20.95** (sₚ = 4.577).

**(b)** SE = √(20.95 × (1/10 + 1/12)) = √(20.95 × 0.18333) = **1.960**. The t statistic has n₁ + n₂ − 2 = **20** degrees of freedom. The pooled variance weights each sample's variance by its degrees of freedom.

---

### STAT3-B13 · A poll margin
*Re-read: Theory §3.4.*

**(a)** SE = √(0.25/1000) = 0.01581. The event |p̂ − 0.5| > 0.03 is |Z| > 0.03/0.01581 = 1.897, so P = **0.0578**.

**(b)** The 95% margin of error is 1.96 × 0.01581 = **0.031**, about 3.1 percentage points. That is the headline "±3%" of a poll with 1000 respondents.

---

### STAT3-B14 · Mean versus median
*Re-read: Theory §3.9.*

**(a)** SE(X̄) = 15/√100 = **1.5**.

**(b)** SE(median) ≈ 1.5 × √(π/2) = **1.88**. The efficiency of the median relative to the mean is Var(X̄)/Var(median) = 2/π ≈ **0.637**: for normal data the median needs about 57% more data to match the mean's precision. A simulation of 100 000 samples gave sd 1.5008 for the mean and 1.8642 for the median, matching these figures. (The median pays this price for robustness to outliers.)

---

### STAT3-B15 · The maximum of uniforms
*Re-read: Theory §3.9.*

**(a)** M/θ has CDF xⁿ and density nxⁿ⁻¹ on (0, 1), so E[M] = nθ/(n + 1) = 10 × 5/11 = **4.545** and Var(M) = θ²n/((n + 1)²(n + 2)) = 25 × 10/(121 × 12) = **0.1722** (sd 0.415). The maximum is always below θ, so it is biased downward.

**(b)** E[(n + 1)M/n] = ((n + 1)/n)(nθ/(n + 1)) = **θ**, so the corrected statistic is unbiased. Its variance is ((n + 1)/n)² Var(M) = 1.21 × 0.1722 = **0.2083** = θ²/(n(n + 2)). Note how its standard error shrinks like 1/n, much faster than the 1/√n of a mean.

---

### STAT3-B16 · How much data do we need?
*Re-read: Theory §3.11.*

**(a)** SE of the mean daily return = 1.2%/√252 = **0.0756%**. The mean daily return is 8%/252 = 0.0317%. So t = 0.0317/0.0756 = **0.42**: a year of data cannot distinguish an 8%-per-year strategy from zero.

**(b)** The t-statistic after T years is approximately SR × √T. Setting 0.5√T = 2 gives T = (2/0.5)² = **16 years**.

---

### STAT3-B17 · A confidence interval for volatility
*Re-read: Theory §3.5, §3.6.*

**(a)** P(39.66 ≤ 59s²/σ² ≤ 82.12) = 0.95. Inverting for σ: the interval is [s√(59/82.12), s√(59/39.66)] = [4% × 0.8476, 4% × 1.2197] = **(3.39%, 4.88%)**.

**(b)** The interval is not symmetric about s = 4%: the lower side is 0.61 below and the upper side 0.88 above. The chi-square is right-skewed, so the uncertainty about σ is larger on the high side (volatility is easier to under-estimate than to over-estimate from a small sample).

---

### STAT3-B18 · When the chi-square law fails
*Re-read: Theory §3.5, §3.11.*

**(a)** The general formula Var(s²) = σ⁴[2/(n − 1) + (κ − 3)/n] shows that kurtosis inflates the variability of s². The t₅ has kurtosis 9 (excess 6), so for n = 10 the variance of s² is σ⁴(2/9 + 6/10) = 0.82σ⁴, versus 0.22σ⁴ for normal data, almost four times as large. A few extreme observations occasionally produce a very large sample variance, so P(s² > 2σ²) is about 7.5% instead of 3.5%.

**(b)** Chi-square confidence intervals for σ assume normal data and will **under-cover** when returns have heavy tails: the upper limit is too low. Robust or resampling methods (Chapter 12) are needed for volatility intervals of real returns.


---

## Tier C — Challenge

### STAT3-C01 · Why (n − 1)s²/σ² is chi-square
*Re-read: Theory §3.5.*

**(a)** Write Xᵢ − μ = (Xᵢ − X̄) + (X̄ − μ) and square:
Σ(Xᵢ − μ)² = Σ(Xᵢ − X̄)² + 2(X̄ − μ)Σ(Xᵢ − X̄) + n(X̄ − μ)².
The middle term is zero because Σ(Xᵢ − X̄) = 0. Dividing by σ²:
 **Σ(Xᵢ − μ)²/σ² = (n − 1)s²/σ² + n(X̄ − μ)²/σ².**

**(b)** The left side is a sum of n squared standard normals, so it is χ²_n with MGF (1 − 2t)^(−n/2). The last term is the square of √n(X̄ − μ)/σ ~ N(0, 1), so it is χ²₁ with MGF (1 − 2t)^(−1/2). Since X̄ and s² are independent, the MGF of the left side is the product of the MGFs of the two terms on the right:
 (1 − 2t)^(−n/2) = M_{(n−1)s²/σ²}(t) × (1 − 2t)^(−1/2).
So M_{(n−1)s²/σ²}(t) = (1 − 2t)^(−(n−1)/2), the MGF of **χ²_{n−1}**. By uniqueness, (n − 1)s²/σ² ~ χ²_{n−1}. (The independence of X̄ and s² is itself proved by an orthogonal transformation of the sample, which separates X̄ from the n − 1 independent deviations.)

---

### STAT3-C02 · The variance of a t variable
*Re-read: Theory §3.7.*

**(a)** T² = Z² · k/V. Because Z and V are independent, E[T²] = E[Z²] · k E[1/V] = 1 · k E[1/V] = **k E[1/V]**.

**(b)** E[T] = 0 by symmetry (for k > 1), so Var(T) = E[T²] = k/(k − 2), valid for k > 2. For k ≤ 2 the variance is infinite (and for k = 1 even the mean fails to exist).

**(c)** For k = 5, Var(T) = 5/3 ≈ **1.667**, and the standard deviation is 1.29. A t₅ is clearly more spread out than a standard normal.

---

### STAT3-C03 · t₁ is the Cauchy distribution
*Re-read: Theory §3.7.*

**(a)** For k = 1, V ~ χ²₁ is the square of a standard normal Z′ independent of Z, so √V = |Z′| and **t₁ = Z/|Z′|**.

**(b)** The standard normal Z′ is symmetric and independent of Z, so replacing |Z′| by Z′ (randomly flipping its sign) does not change the distribution of the ratio: Z/|Z′| has the same distribution as Z/Z′. A classical result is that the ratio of two independent standard normals is **standard Cauchy**, with density 1/(π(1 + x²)).

**(c)** The Cauchy has no mean. So a t distribution with 1 degree of freedom has no mean, and (from C02) a t with 2 degrees of freedom has a mean but no variance. This is the connection between the t's degrees of freedom and the heaviness of its tails. In practice, a one-sample t test from n = 2 observations has 1 degree of freedom and an enormous critical value (12.71 at 5%).

---

### STAT3-C04 · How good is the CLT?
*Re-read: Theory §3.4.*

**(a)** S₃₀ = ΣXᵢ ~ Gamma(30, 1), so X̄ ~ Gamma(30, rate 30). Exactly, P(X̄ > 1.3) = **0.0591**. The CLT approximation uses X̄ ≈ N(1, 1/30): z = 0.3 × √30 = 1.643 and P ≈ **0.0502**. The CLT underestimates the exact tail by about 15%.

**(b)** The skewness of X̄ is γ/√n = 2/√30 = **0.365**: the true distribution still has a longer right tail than a normal one, so tail probabilities on the right are larger. A first-order skewness correction (Edgeworth) adds (γₙ/6)(z² − 1)φ(z) = (0.365/6)(1.70)(0.103) = 0.0107 to the CLT value, giving 0.0609, close to the exact 0.0591. The CLT is an approximation whose error shrinks like 1/√n.

---

### STAT3-C05 · The variance of s² for non-normal data
*Re-read: Theory §3.5.*

**(a)** For a normal population κ = 3, so (κ − 3)/n = 0 and Var(s²) = σ⁴ · 2/(n − 1) = 2σ⁴/(n − 1). ✓

**(b)** For n = 25:
- Normal: Var(s²)/σ⁴ = 2/24 = **0.0833**, so the relative sd of s² is √0.0833 = **0.289**.
- Exponential (κ = 9): 2/24 + 6/25 = 0.0833 + 0.24 = **0.3233**, so the relative sd is **0.569**.

The heavy-tailed population makes the sample variance almost twice as noisy as the normal formula suggests.

**(c)** The simulated value 0.326 agrees with 0.3233 (the small difference is simulation error). The textbook normal formula 0.0833 would have been wrong by a factor of nearly 4.

---

### STAT3-C06 · Lower critical values of F
*Re-read: Theory §3.8.*

**(a)** F = (U/d₁)/(V/d₂), so 1/F = (V/d₂)/(U/d₁), the ratio of independent χ²/df in the opposite order: **1/F ~ F(d₂, d₁)**.

**(b)** Let c be the lower 5% point of F(8, 12): P(F(8, 12) < c) = 0.05. Taking reciprocals, P(1/F(8, 12) > 1/c) = 0.05, and 1/F(8, 12) ~ F(12, 8). So 1/c is the upper 5% point of F(12, 8), which is 3.284, and **c = 1/3.284 = 0.3045**. This is why tables only list upper critical values.

---

### STAT3-C07 · The mean of the F distribution
*Re-read: Theory §3.8.*

**(a)** By independence of U and V, E[F] = E[U/d₁] × E[d₂/V] = 1 × d₂E[1/V] = **d₂E[1/V]**, since E[U/d₁] = d₁/d₁ = 1.

**(b)** With E[1/V] = 1/(d₂ − 2): **E[F] = d₂/(d₂ − 2)**, valid for d₂ > 2. For d₂ = 10, E[F] = 10/8 = **1.25**.

**(c)** The numerator U/d₁ has mean 1 whatever d₁ is, so d₁ drops out. E[F] > 1 because of Jensen's inequality: 1/x is convex, so E[1/V] ≥ 1/E[V] = 1/d₂ and hence E[F] ≥ 1. The denominator V/d₂ has mean 1 but its reciprocal has mean greater than 1.

---

### STAT3-C08 · The LLN fails for the Cauchy
*Re-read: Theory §3.3.*

**(a)** The characteristic function of a standard Cauchy is φ(t) = e^(−|t|). For the average, φ_{X̄ₙ}(t) = [φ(t/n)]ⁿ = (e^(−|t|/n))ⁿ = e^(−|t|). So **X̄ₙ is standard Cauchy for every n**.

**(b)** P(|X̄ₙ| > 1) = P(|X| > 1) = 2P(X > 1) = 2 × (½ − arctan(1)/π) = 2 × (½ − ¼) = **0.5**, for every n.

**(c)** The simulated 0.498 (n = 100) and 0.496 (n = 1000) agree with 0.5 and do not decrease with n. Averaging 1000 Cauchy observations is no more informative than a single one: the LLN requires a finite mean, and the Cauchy has none. For such data one should use the median, which does converge.

---

### STAT3-C09 · Consistency of the sample variance
*Re-read: Theory §3.3, §3.5.*

**(a)** Σ(Xᵢ − X̄)² = ΣXᵢ² − nX̄², so s² = (1/(n − 1))(ΣXᵢ² − nX̄²) = (n/(n − 1))[(1/n)ΣXᵢ² − X̄²].

**(b)** By the weak LLN, (1/n)ΣXᵢ² →ᵖ E[X²] (this uses that X² has a finite mean, i.e. a finite second moment; the stated finite fourth moment ensures X² has a finite variance), and X̄ →ᵖ μ, so X̄² →ᵖ μ² (continuous mapping). Also n/(n − 1) → 1. Therefore s² →ᵖ E[X²] − μ² = **σ²**.

**(c)** With long histories, the sample variance (and hence the volatility) settles on the truth, provided the process is stable and has finite moments. How *fast* it settles is controlled by Var(s²) = σ⁴[2/(n − 1) + (κ − 3)/n], so fat tails slow convergence.

---

### STAT3-C10 · Monte Carlo accuracy
*Re-read: Theory §3.10.*

**(a)** P(U² + V² < 1) is the area of a quarter-disc in the unit square, π/4, so E[p̂] = π/4 and **E[4p̂] = π**. With p = π/4 = 0.7854, Var(4p̂) = 16p(1 − p)/n = 16 × 0.1685/n = 2.697/n, so **SE = 1.642/√n**.

**(b)** SE = 0.001 requires n = (1.642/0.001)² = **2.70 million** draws. Each extra decimal digit of accuracy costs 100 times more draws, which is why Monte Carlo needs variance-reduction tricks for high accuracy.

---

### STAT3-C11 · Deriving the one-sample t
*Re-read: Theory §3.5, §3.7.*

**(a)** Divide numerator and denominator of (X̄ − μ)/(s/√n) by σ/√n:
 (X̄ − μ)/(s/√n) = [(X̄ − μ)/(σ/√n)] / [s/σ] = Z/√(s²/σ²) = Z/√(V/(n − 1)),
since s²/σ² = V/(n − 1) with V = (n − 1)s²/σ².

**(b)** Z ~ N(0, 1), V ~ χ²_{n−1}, and Z and V are independent (because X̄ and s² are independent for a normal sample). By the definition of the t distribution, the ratio is **t_{n−1}**.

**(c)** For n = 5, x̄ = 10 and s = 2: SE = 2/√5 = 0.894, the critical value is t₄ = 2.776, and the half-width is 2.776 × 0.894 = 2.483. The 95% confidence interval is **(7.52, 12.48)**. Using 1.96 instead would give the too-narrow interval (8.25, 11.75).

---

### STAT3-C12 · Welch's t test
*Re-read: Theory §3.9.*

**(a)** s₁²/n₁ = 4/10 = 0.4 and s₂²/n₂ = 9/15 = 0.6, so SE = √(0.4 + 0.6) = **1.0**.

**(b)** ν = (0.4 + 0.6)²/[0.4²/9 + 0.6²/14] = 1/[0.01778 + 0.02571] = **22.99 ≈ 23**. The degrees of freedom lie between min(n₁, n₂) − 1 = 9 and n₁ + n₂ − 2 = 23: here the larger sample dominates the SE, so ν is near the top of the range.

---

### STAT3-C13 · Fisher's z for a correlation
*Re-read: Theory §3.9.*

**(a)** z = atanh(0.5) = ½ ln((1 + 0.5)/(1 − 0.5)) = ½ ln 3 = **0.5493**, and SE = 1/√(28 − 3) = **0.2**.

**(b)** A 95% interval for z is 0.5493 ± 1.96 × 0.2 = **(0.157, 0.941)**. Back-transforming with tanh gives an interval for the true correlation of **(0.156, 0.736)**. It is skewed toward lower values, reflecting that a correlation of 0.5 from 28 pairs is compatible with weak association but not with near-perfect association.

---

### STAT3-C14 · The median of three uniforms
*Re-read: Theory §3.9.*

**(a)** M ≤ x exactly when at least two of the three variables are ≤ x: P = 3x²(1 − x) + x³ = **3x² − 2x³**.

**(b)** The density is 6x − 6x² = 6x(1 − x), symmetric about ½, so **E[M] = 0.5**. E[M²] = ∫₀¹ x² · 6x(1 − x) dx = 6(1/4 − 1/5) = 0.3, so **Var(M) = 0.3 − 0.25 = 0.05**.

**(c)** The mean of the three has variance (1/12)/3 = **0.0278**. The median has variance 0.05, so it is the less efficient estimator of the centre (efficiency 0.0278/0.05 = 0.556), as with normal data (B14); its advantage is robustness, not precision.

---

### STAT3-C15 · The range of uniforms
*Re-read: Theory §3.9.*

E[max] = n/(n + 1) = 5/6 and E[min] = 1/(n + 1) = 1/6, so E[range] = 5/6 − 1/6 = **4/6 ≈ 0.667**. In general E[range] = (n − 1)/(n + 1), which approaches 1 as n grows.

---

### STAT3-C16 · The Wilson–Hilferty approximation
*Re-read: Theory §3.6.*

**(a)** For k = 10, 2/(9k) = 0.02222 with sd √0.02222 = 0.1491. The 95th percentile of the approximating normal is 1 − 0.02222 + 1.645 × 0.1491 = 0.97778 + 0.24526 = 1.22304. Then χ²₀.₉₅ ≈ 10 × 1.22304³ = **18.29**.

**(b)** The exact value is 18.307, so the approximation is accurate to 0.1%. A cube-root transformation removes most of the skewness of the chi-square, which is why a normal approximation works so well after transforming.

---

### STAT3-C17 · The bias of the sample standard deviation
*Re-read: Theory §3.5.*

**(a)** √x is strictly concave and s² is not constant, so by Jensen's inequality E[s] = E[√(s²)] < √E[s²] = √σ² = **σ**.

**(b)** c₄ = 0.798 (n = 2), **0.940** (n = 5), **0.973** (n = 10) and **0.991** (n = 30).

**(c)** Dividing s by c₄ removes the bias for normal data. In practice the correction is below 1% for n ≥ 30 and is usually ignored, and the bias is small compared with the standard error of s itself (B05). Note that unbiasedness for σ² and for σ cannot both hold.

---

### STAT3-C18 · The best of 50 strategies
*Re-read: Theory §3.7, §3.11.*

**(a)** t = 1%/(4%/√120) = 1%/0.3651% = **2.74**. The one-sided p-value is P(Z > 2.74) = **0.0031**.

**(b)** If 50 independent strategies have no true edge, each has a 0.0031 chance of reaching t ≥ 2.74, so the probability that at least one does is 1 − (1 − 0.0031)⁵⁰ = **0.143**. The expected maximum of 50 independent null t-statistics is about √(2 ln 50) = 2.8.

**(c)** A "highly significant" backtest chosen as the best out of a few dozen tries is not significant at all: there is a 14% chance of seeing at least one t this large from pure noise. The correct approach is to adjust for the number of trials (for instance by the Bonferroni rule, requiring p < 0.05/50 = 0.001, i.e. t > 3.1), a topic developed in Chapter 13.

