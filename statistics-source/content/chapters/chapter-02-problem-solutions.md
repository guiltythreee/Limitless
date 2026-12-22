# Statistics · Chapter 2 — Solutions to the Long Problems

**Random Variables: Expectation, Variance, Covariance and MGFs · Limitless Statistics Archive**

Every numerical answer below was checked by code (and by simulation where noted). Each solution names the theory section to re-read.

---

## Tier A — Warm-up and classics

### STAT2-A01 · A discrete random variable
*Re-read: Theory §2.2, §2.3.*

**(a)** E[X] = 0(0.1) + 1(0.3) + 2(0.4) + 5(0.2) = 0 + 0.3 + 0.8 + 1.0 = **2.1**.

**(b)** By LOTUS, E[X²] = 0(0.1) + 1(0.3) + 4(0.4) + 25(0.2) = 0 + 0.3 + 1.6 + 5.0 = **6.9**. Then Var(X) = 6.9 − 2.1² = 6.9 − 4.41 = **2.49**, and sd(X) = √2.49 ≈ **1.578**.

---

### STAT2-A02 · Linear change
*Re-read: Theory §2.2, §2.3.*

By linearity, E[Y] = 3(2.1) − 4 = **2.3**. The shift −4 does not change the spread, and the factor 3 multiplies the variance by 3² = 9: Var(Y) = 9 × 2.49 = **22.41**, so sd(Y) = 3 × 1.578 = **4.734**. In short: a shift moves the mean only; a scale factor a moves the mean by a and the sd by |a|.

---

### STAT2-A03 · Dice
*Re-read: Theory §2.2, §2.3, §2.5.*

**(a)** E[X] = (1 + … + 6)/6 = **3.5**. E[X²] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 ≈ 15.17, so Var(X) = 91/6 − 12.25 = **35/12 ≈ 2.917**.

**(b)** For two independent dice: E = 3.5 + 3.5 = **7**; Var = 35/12 + 35/12 = **35/6 ≈ 5.833**; sd = **2.415**.

**(c)** Variances add only when the covariance is zero. If the second die always equals the first, the sum is 2X with Var(2X) = 4 × 35/12 = 11.67, which is double the 5.83 you would get by wrongly adding variances. The extra comes from Cov(X, X) = Var(X): Var(X + X) = Var(X) + Var(X) + 2Var(X).

---

### STAT2-A04 · The matching problem
*Re-read: Theory §2.2.*

**(a)** Let Iᵢ = 1 if person i gets their own hat and 0 otherwise. Then X = I₁ + I₂ + I₃ + I₄ + I₅.

**(b)** By symmetry each person is equally likely to get any hat, so P(Iᵢ = 1) = 1/5 and E[Iᵢ] = 1/5. By linearity, E[X] = 5 × 1/5 = **1**.

**(c)** For n people, E[X] = n × (1/n) = **1** for every n. Independence is not needed. In fact the indicators are dependent (if four people have their own hats, so does the fifth), but linearity of expectation holds regardless. This is why the indicator trick is so powerful.

---

### STAT2-A05 · Binomial
*Re-read: Theory §2.4.*

**(a)** Mean np = 20 × 0.3 = **6**; variance np(1 − p) = 20 × 0.3 × 0.7 = **4.2**; sd = **2.049**.

**(b)** P(X = 6) = C(20, 6)(0.3)⁶(0.7)¹⁴ = 38 760 × 0.000729 × 0.006784 ≈ **0.1916**.

**(c)** P(X ≥ 1) = 1 − P(X = 0) = 1 − 0.7²⁰ = 1 − 0.000798 = **0.9992**.

---

### STAT2-A06 · Poisson
*Re-read: Theory §2.4.*

**(a)** Mean = variance = λ = **4**.

**(b)** P(X = 0) = e⁻⁴ ≈ **0.0183**.

**(c)** P(X ≤ 2) = e⁻⁴(1 + 4 + 16/2) = 13e⁻⁴ ≈ **0.2381**.

---

### STAT2-A07 · Uniform
*Re-read: Theory §2.4.*

**(a)** Mean (0 + 10)/2 = **5**; variance 10²/12 = **8.33** (sd 2.887).

**(b)** The density is flat, so P(X > 7) = (10 − 7)/10 = **0.3**.

**(c)** The density is symmetric about 5, so the median is **5**.

---

### STAT2-A08 · Exponential waiting time
*Re-read: Theory §2.4.*

**(a)** Mean 1/λ = **2 hours** and sd 1/λ = **2 hours**.

**(b)** P(X > 3) = e^(−0.5 × 3) = e^(−1.5) ≈ **0.2231**.

**(c)** P(X > 5 | X > 2) = P(X > 5)/P(X > 2) = e^(−2.5)/e^(−1) = e^(−1.5) ≈ **0.2231**. This equals P(X > 3): having already waited 2 hours does not change the distribution of the *remaining* wait. That is memorylessness.

---

### STAT2-A09 · Normal probabilities
*Re-read: Theory §2.4.*

**(a)** 85 and 115 are 1 sd from the mean: P(−1 < Z < 1) = **0.6827**.

**(b)** 130 is 2 sd above: P(Z > 2) = **0.0228**.

**(c)** The 90th percentile is 100 + 1.2816 × 15 = **119.2**.

---

### STAT2-A10 · Linear combination of a normal
*Re-read: Theory §2.4.*

**(a)** A linear function of a normal is normal. E[Y] = 2 × 10 − 3 = 17 and Var(Y) = 2² × 4 = 16, so **Y ~ N(17, 16)** with sd 4.

**(b)** P(Y > 21) = P(Z > (21 − 17)/4) = P(Z > 1) = **0.1587**.

---

### STAT2-A11 · Covariance from a table
*Re-read: Theory §2.5.*

**(a)** Marginal of X: P(X = 0) = 0.3 + 0.2 = 0.5 and P(X = 1) = 0.5. Marginal of Y: P(Y = 0) = 0.3 + 0.1 = 0.4 and P(Y = 1) = 0.2 + 0.4 = 0.6. So E[X] = **0.5** and E[Y] = **0.6**.

**(b)** E[XY] = P(X = 1, Y = 1) = **0.4**, so Cov(X, Y) = 0.4 − 0.5 × 0.6 = **0.10**.

**(c)** Var(X) = 0.5 × 0.5 = **0.25** and Var(Y) = 0.6 × 0.4 = **0.24**. The correlation is 0.10/√(0.25 × 0.24) = 0.10/0.2449 = **0.408**.

---

### STAT2-A12 · Are they independent?
*Re-read: Theory §2.5.*

**(a)** P(X = 0) = 0.12 + 0.28 = 0.4 and P(X = 1) = 0.6. P(Y = 0) = 0.12 + 0.18 = 0.3 and P(Y = 1) = 0.7.

**(b)** The products are 0.4 × 0.3 = 0.12, 0.4 × 0.7 = 0.28, 0.6 × 0.3 = 0.18 and 0.6 × 0.7 = 0.42, matching all four cells. **X and Y are independent.**

**(c)** E[XY] = 0.42 and E[X]E[Y] = 0.6 × 0.7 = 0.42, so **Cov(X, Y) = 0**, as it must be for independent variables.

---

### STAT2-A13 · Variance of sums and differences
*Re-read: Theory §2.3, §2.5.*

**(a)** Independent: Var(X + Y) = 4 + 9 = **13** and Var(X − Y) = 4 + 9 = **13**. (Uncertainty adds even when you subtract.)

**(b)** With Cov = −2: Var(X + Y) = 4 + 9 + 2(−2) = **9**, and Var(X − Y) = 4 + 9 − 2(−2) = **17**. A negative covariance makes the sum less variable and the difference more variable.

---

### STAT2-A14 · MGF of a Bernoulli
*Re-read: Theory §2.8.*

**(a)** M(t) = E[e^(tX)] = 0.7 e⁰ + 0.3 e^t = **0.7 + 0.3e^t**.

**(b)** M′(t) = 0.3e^t, so M′(0) = **0.3 = E[X]**. M″(t) = 0.3e^t, so M″(0) = 0.3 = E[X²]. Then Var(X) = 0.3 − 0.3² = **0.21** = p(1 − p). ✓

---

### STAT2-A15 · MGF of a Poisson
*Re-read: Theory §2.8.*

**(a)** M′(t) = 4e^t · M(t). By the product rule, M″(t) = 4e^t M(t) + 4e^t M′(t) = 4e^t M(t) + 16e^(2t) M(t).

**(b)** At t = 0 we have M(0) = 1, so E[X] = M′(0) = **4**, E[X²] = M″(0) = 4 + 16 = **20**, and Var(X) = 20 − 16 = **4**. The mean and the variance both equal λ, as expected for a Poisson.

---

### STAT2-A16 · Markov and Chebyshev
*Re-read: Theory §2.9.*

**(a)** Markov: P(X ≥ 20) ≤ E[X]/20 = 5/20 = **0.25**.

**(b)** Chebyshev: P(|X − 5| ≥ 6) ≤ σ²/t² = 4/36 = **1/9 ≈ 0.111**.

---

### STAT2-A17 · Jensen's inequality in numbers
*Re-read: Theory §2.2.*

**(a)** E[X] = ½(1) + ½(9) = 5 and E[X²] = ½(1) + ½(81) = **41**. Compare with (E[X])² = 25: indeed **41 ≥ 25** (the difference 16 is Var(X)).

**(b)** E[√X] = ½(1) + ½(3) = **2**, while √E[X] = √5 ≈ **2.236**. So **E[√X] < √E[X]**.

**(c)** x² is **convex**, so E[g(X)] ≥ g(E[X]). √x is **concave**, so E[g(X)] ≤ g(E[X]). Both are what Jensen's inequality predicts.

---

### STAT2-A18 · Conditional expectation from a table
*Re-read: Theory §2.6.*

**(a)** Given X = 0, P(Y = 1 | X = 0) = 0.2/0.5 = 0.4, so **E[Y | X = 0] = 0.4**. Given X = 1, P(Y = 1 | X = 1) = 0.4/0.5 = 0.8, so **E[Y | X = 1] = 0.8**.

**(b)** E[E[Y | X]] = 0.5(0.4) + 0.5(0.8) = **0.6**, which equals E[Y] = 0.6 from A11. ✓ The average of the group averages is the overall average.


---

## Tier B — Core

### STAT2-B01 · The tail-sum formula
*Re-read: Theory §2.2.*

**(a)** For a non-negative integer X, write X = Σₖ₌₁^∞ 1{X ≥ k}: the sum counts the integers k from 1 up to X, which is exactly X. Taking expectations and using linearity, E[X] = Σₖ₌₁^∞ P(X ≥ k).

**(b)** For a Geometric(p) variable, P(X ≥ k) = (1 − p)^(k−1) (the first k − 1 trials all fail). So E[X] = Σₖ₌₁^∞ (1 − p)^(k−1) = 1/p. For p = 0.25 this is **4**.

**(c)** For non-negative continuous X, X = ∫₀^∞ 1{X > x} dx, so E[X] = ∫₀^∞ P(X > x) dx. For an exponential, P(X > x) = e^(−λx) and ∫₀^∞ e^(−λx) dx = **1/λ**.

---

### STAT2-B02 · Variance identity and the binomial variance
*Re-read: Theory §2.3, §2.5.*

**(a)** With μ = E[X]: Var(X) = E[(X − μ)²] = E[X² − 2μX + μ²] = E[X²] − 2μE[X] + μ² = E[X²] − 2μ² + μ² = **E[X²] − μ²**.

**(b)** Write X = I₁ + … + Iₙ with independent Bernoulli(p) indicators. Each has E = p and Var = p(1 − p). By linearity E[X] = **np**; by independence Var(X) = **np(1 − p)**.

**(c)** For n = 20 and p = 0.3: mean 6 and variance 20 × 0.3 × 0.7 = **4.2**.

---

### STAT2-B03 · Sampling without replacement
*Re-read: Theory §2.5.*

**(a)** Let Iᵢ = 1 if draw i is red. By symmetry P(Iᵢ = 1) = K/N = 0.4 for every draw, so E[X] = 10 × 0.4 = **4**.

**(b)** Each Iᵢ has Var = pq = 0.24 with p = 0.4. For i ≠ j, P(both red) = (20/50)(19/49) = 0.1551, so Cov(Iᵢ, Iⱼ) = 0.1551 − 0.16 = −0.004898 = −pq/(N − 1). There are n variances and n(n − 1) = 90 ordered pairs:
 Var(X) = 10(0.24) + 90(−0.004898) = 2.4 − 0.4408 = **1.959**.

**(c)** With replacement (binomial) the variance would be npq = 2.4. The ratio is 1.959/2.4 = 0.8163 = (N − n)/(N − 1) = 40/49, the **finite-population correction**. Drawing without replacement makes the draws slightly negatively correlated (a red ball taken out makes the next one less likely to be red), which reduces the variability. When N is large relative to n, the factor is close to 1.

---

### STAT2-B04 · Variance in the matching problem
*Re-read: Theory §2.5.*

**(a)** Var(Iᵢ) = (1/n)(1 − 1/n) = (n − 1)/n². For i ≠ j, P(Iᵢ = Iⱼ = 1) = (n − 2)!/n! = 1/(n(n − 1)), so
 Cov(Iᵢ, Iⱼ) = 1/(n(n − 1)) − 1/n² = 1/(n²(n − 1)).

**(b)** There are n variance terms and n(n − 1) ordered pairs:
 Var(X) = n(n − 1)/n² + n(n − 1) × 1/(n²(n − 1)) = (n − 1)/n + 1/n = **1**.

**(c)** The sd is **1** for n = 5 and also for n = 1000. The number of correct matches has mean 1 and variance 1 regardless of how many people take part (for large n it is approximately Poisson(1)).

---

### STAT2-B05 · The coupon collector
*Re-read: Theory §2.2, §2.4.*

**(a)** Stage i begins when i − 1 faces have been collected, and ends with the first roll that shows a new face. Each roll gives a new face with probability pᵢ = (6 − (i − 1))/6 = (7 − i)/6, so Tᵢ is Geometric(pᵢ), and T = T₁ + … + T₆. The pᵢ are 1, 5/6, 4/6, 3/6, 2/6, 1/6.

**(b)** E[T] = Σ 1/pᵢ = 1 + 1.2 + 1.5 + 2 + 3 + 6 = **14.7** rolls.

**(c)** The stage times are independent, so Var(T) = Σ(1 − pᵢ)/pᵢ² = 0 + 0.24 + 0.75 + 2 + 6 + 30 = **38.99**, and sd(T) ≈ **6.24**. The last stage (waiting for the one missing face) contributes most of the mean and almost all the variance.

---

### STAT2-B06 · Geometric distribution
*Re-read: Theory §2.4.*

**(a)** P(X > k) = (1 − p)ᵏ. By the tail-sum formula E[X] = Σₖ₌₀^∞ P(X > k) = 1/p. For the variance, E[X(X − 1)] = 2(1 − p)/p², so Var(X) = E[X(X − 1)] + E[X] − (E[X])² = (1 − p)/p². With p = 1/6: **E[X] = 6** and **Var(X) = (5/6)/(1/36) = 30**.

**(b)** P(X > 12) = (5/6)¹² ≈ **0.1122**.

**(c)** By memorylessness, P(X > 20 | X > 8) = P(X > 12) = (5/6)¹² ≈ **0.1122**. The 8 failed rolls change nothing about the future. (This is why "I'm due a six" is a fallacy.)

---

### STAT2-B07 · Exponential: moments, memorylessness, minima
*Re-read: Theory §2.4.*

**(a)** By parts, ∫₀^∞ x λe^(−λx) dx = [−xe^(−λx)]₀^∞ + ∫₀^∞ e^(−λx) dx = 1/λ. Similarly E[X²] = ∫₀^∞ x² λe^(−λx) dx = 2/λ². So Var(X) = 2/λ² − 1/λ² = **1/λ²**.

**(b)** P(X > s + t | X > s) = e^(−λ(s+t))/e^(−λs) = e^(−λt) = P(X > t).

**(c)** P(min > t) = P(X₁ > t)P(X₂ > t) = e^(−t)e^(−2t) = e^(−3t), so **min ~ Exponential(3)** with mean **1/3**. P(X₁ < X₂) = λ₁/(λ₁ + λ₂) = **1/3**: the faster clock (rate 2) wins two times out of three.

---

### STAT2-B08 · Moments of the normal
*Re-read: Theory §2.7, §2.8.*

**(a)** φ(z) is symmetric about 0 and z³ is odd, so **E[Z³] = 0**. For E[Z⁴], integrate by parts using zφ(z) = −φ′(z): E[Z⁴] = ∫ z³ · zφ(z) dz = [−z³φ(z)] + 3∫ z²φ(z) dz = 3E[Z²] = **3**.

**(b)** The kurtosis is E[Z⁴]/σ⁴ = **3**, so the normal's excess kurtosis is 0.

**(c)** X = 2Z, so E[X⁴] = 2⁴E[Z⁴] = 16 × 3 = **48**.

---

### STAT2-B09 · Sums of independent normals
*Re-read: Theory §2.4.*

**(a)** X + Y ~ N(5 + 3, 4 + 9) = **N(8, 13)** (sd 3.606). P(X + Y > 12) = P(Z > 4/3.606) = P(Z > 1.109) = **0.1336**.

**(b)** X − Y ~ N(5 − 3, 4 + 9) = N(2, 13). P(X > Y) = P(X − Y > 0) = P(Z > −2/3.606) = P(Z > −0.555) = Φ(0.555) = **0.7105**.

---

### STAT2-B10 · Covariance algebra
*Re-read: Theory §2.5.*

**(a)** Cov(X, Y) = ρσ_Xσ_Y = 0.5 × 1 × 2 = 1. Then Var(2X − 3Y) = 4(1) + 9(4) + 2(2)(−3)(1) = 4 + 36 − 12 = **28**.

**(b)** By bilinearity: Cov(2X − 3Y, X + Y) = 2Var(X) + 2Cov(X, Y) − 3Cov(Y, X) − 3Var(Y) = 2 + 2 − 3 − 12 = **−11**.

---

### STAT2-B11 · Uncorrelated but dependent
*Re-read: Theory §2.5.*

**(a)** X is symmetric about 0, so E[X] = 0 and E[X³] = 0. Then Cov(X, Y) = E[X³] − E[X]E[X²] = **0**.

**(b)** E[Y] = E[X²] = ∫₋₁¹ x² (1/2) dx = **1/3**. E[Y²] = E[X⁴] = ∫₋₁¹ x⁴ (1/2) dx = 1/5. So Var(Y) = 1/5 − 1/9 = **4/45 ≈ 0.089**.

**(c)** P(Y > 0.81) = P(|X| > 0.9) = 0.1, but P(Y > 0.81 | X > 0.95) = 1. Knowing X changes the distribution of Y, so they are **not independent**, even though they are uncorrelated. Y is an exact function of X.

---

### STAT2-B12 · A mixture of regimes
*Re-read: Theory §2.6, §2.7.*

**(a)** Both regimes have mean 0, so **E[X] = 0**. The variance is the average of the regime variances (there is no between-regime part): 0.8(1) + 0.2(9) = **2.6**.

**(b)** For N(0, σ²), E[X⁴] = 3σ⁴: this is 3 for the calm regime and 3 × 81 = 243 for the turbulent one. So E[X⁴] = 0.8(3) + 0.2(243) = 2.4 + 48.6 = **51**. The kurtosis is 51/2.6² = 51/6.76 ≈ **7.54** (excess 4.54).

**(c)** Each regime has kurtosis exactly 3, but the mixture has kurtosis 7.5. A mixture is not a normal: it has a sharp peak (calm days) and heavy tails (turbulent days). This is one of the simplest explanations of fat-tailed returns.

---

### STAT2-B13 · A random sum
*Re-read: Theory §2.6.*

**(a)** E[S | N] = N E[X] = 2N, so E[S] = 2E[N] = **6**.

**(b)** Var(S | N) = N Var(X) = N. By the law of total variance, Var(S) = E[Var(S | N)] + Var(E[S | N]) = E[N] + Var(2N) = 3 + 4 × 3 = **15**. (This is E[N]Var(X) + Var(N)(E[X])² = 3 + 3 × 4.)

---

### STAT2-B14 · MGFs and sums
*Re-read: Theory §2.8.*

**(a)** A Binomial(n, p) is a sum of n independent Bernoulli(p) variables, so M(t) = (1 − p + pe^t)ⁿ. Then M′(t) = n(1 − p + pe^t)ⁿ⁻¹ pe^t gives E[X] = M′(0) = **np**. Differentiating again, M″(0) = n(n − 1)p² + np, so Var(X) = n(n − 1)p² + np − n²p² = np − np² = **np(1 − p)**.

**(b)** M_{X+Y}(t) = exp(2(e^t − 1)) × exp(3(e^t − 1)) = exp(5(e^t − 1)), the MGF of Poisson(5); by uniqueness **X + Y ~ Poisson(5)**. P(X + Y = 3) = e⁻⁵ 5³/3! = e⁻⁵ × 125/6 ≈ **0.1404**.

---

### STAT2-B15 · The normal MGF and the lognormal mean
*Re-read: Theory §2.4, §2.8.*

**(a)** Complete the square in the exponent: tx − (x − μ)²/(2σ²) = −(x − μ − σ²t)²/(2σ²) + μt + σ²t²/2. The first part is a normal density in x (with mean μ + σ²t) which integrates to 1, so M(t) = **exp(μt + σ²t²/2)**.

**(b)** E[e^R] = M_R(1) = exp(0.05 + 0.2²/2) = e^0.07 ≈ **1.0725**, a mean simple return of **7.25%**. The median of e^R is e^(median R) = e^0.05 ≈ **1.0513**, i.e. **5.13%**.

**(c)** The mean exceeds the median by the factor e^(σ²/2) = e^0.02 ≈ 1.020. The lognormal is right-skewed: rare large gains raise the mean above the typical outcome. This is the same Jensen gap that lowers compound growth relative to arithmetic average return.

---

### STAT2-B16 · Jensen and compound growth
*Re-read: Theory §2.2.*

**(a)** E[R] = ½(0.5) + ½(−0.5) = **0**.

**(b)** E[ln(1 + R)] = ½ ln 1.5 + ½ ln 0.5 = ½(0.4055) + ½(−0.6931) = **−0.1438**. The per-period compound growth rate is e^(−0.1438) − 1 = **−13.4%**.

**(c)** ln is concave, so E[ln(1 + R)] ≤ ln(1 + E[R]) = ln 1 = 0. The "average return of 0%" hides a typical compound loss of 13.4% per period. This is the volatility drag of Chapter 1 §1.12 in its purest form.

---

### STAT2-B17 · Distribution-free tail bounds
*Re-read: Theory §2.9.*

**(a)** Markov: P(X ≥ 10) ≤ 2/10 = **0.2**.

**(b)** With t = 3.95% and σ = 1%: Chebyshev gives P(|R − μ| ≥ t) ≤ σ²/t² = 1/15.6 = **0.0641** (two tails together). Cantelli gives the one-sided bound P(R − μ ≥ t) ≤ σ²/(σ² + t²) = 1/16.6 = **0.0602**.

**(c)** For a normal distribution P(Z ≥ 3.95) ≈ **3.9 × 10⁻⁵**, about 1500 times smaller than the bounds. The bounds are valid for every distribution with that mean and variance, so they must allow for very ugly tails; that is why they are loose for well-behaved ones. Cantelli improves modestly on Chebyshev for a single tail.

---

### STAT2-B18 · Two-asset portfolio
*Re-read: Theory §2.5.*

**(a)** Mean = 0.5(6%) + 0.5(10%) = **8%**. Cov = 0.3 × 0.10 × 0.20 = 0.006, so Var = 0.25(0.01) + 0.25(0.04) + 2(0.25)(0.006) = 0.0025 + 0.01 + 0.003 = **0.0155**, sd = **12.45%**.

**(b)** w* = (0.04 − 0.006)/(0.01 + 0.04 − 0.012) = 0.034/0.038 = **0.8947** on A. The minimum variance is **0.009579**, sd = **9.79%**, and the mean is 0.8947(6%) + 0.1053(10%) = **6.42%**. This portfolio is *less* volatile than holding A alone (10%), even though it includes the much riskier asset B: the diversification benefit.


---

## Tier C — Challenge

### STAT2-C01 · Jensen's inequality and its consequences
*Re-read: Theory §2.2.*

**(a)** Let μ = E[X] and let g be convex and differentiable. A convex function lies above its tangent line at μ:
 g(x) ≥ g(μ) + g′(μ)(x − μ) for all x.
Put x = X and take expectations. The last term has expectation g′(μ)(E[X] − μ) = 0, so **E[g(X)] ≥ g(μ) = g(E[X])**.

**(b)**
- g(x) = x² is convex, so E[X²] ≥ (E[X])².
- g(x) = 1/x is convex on (0, ∞), so E[1/X] ≥ 1/E[X].
- ln is concave, so E[ln X] ≤ ln E[X]. Take X = a or b with probability ½: ½(ln a + ln b) ≤ ln((a + b)/2), i.e. ln √(ab) ≤ ln((a + b)/2), which gives **√(ab) ≤ (a + b)/2** (AM–GM).

**(c)** For X ∈ {1, 3}: E[1/X] = ½(1 + 1/3) = 2/3, while 1/E[X] = 1/2. Indeed **2/3 ≥ 1/2**.

---

### STAT2-C02 · Markov, Chebyshev and Cantelli
*Re-read: Theory §2.9.*

**(a)** For X ≥ 0 and a > 0: a · 1{X ≥ a} ≤ X (if X ≥ a the left side is a ≤ X; otherwise it is 0 ≤ X). Taking expectations, a P(X ≥ a) ≤ E[X], so **P(X ≥ a) ≤ E[X]/a**.

**(b)** Apply Markov to the non-negative variable (X − μ)² with threshold t²: P(|X − μ| ≥ t) = P((X − μ)² ≥ t²) ≤ E[(X − μ)²]/t² = **σ²/t²**.

**(c)** For any c ≥ 0, the event {X − μ ≥ t} implies X − μ + c ≥ t + c > 0, hence (X − μ + c)² ≥ (t + c)². By Markov,
 P(X − μ ≥ t) ≤ E[(X − μ + c)²]/(t + c)² = (σ² + c²)/(t + c)².
Minimising over c: setting the derivative to zero gives c = σ²/t, and then
 (σ² + σ⁴/t²)/(t + σ²/t)² = [σ²(t² + σ²)/t²]/[(t² + σ²)²/t²] = **σ²/(σ² + t²)**.

**(d)** For σ = 1 and t = 3: Cantelli gives 1/(1 + 9) = **0.100**, while Chebyshev's two-sided bound is 1/9 = **0.111** (and, without symmetry, it cannot be halved for one tail). Cantelli is the sharper guarantee for a single tail.

---

### STAT2-C03 · Correlation is bounded by 1
*Re-read: Theory §2.5.*

**(a)** For every real a, the quantity
 q(a) = E[(a(X − μ_X) − (Y − μ_Y))²] = a²σ_X² − 2a Cov(X, Y) + σ_Y²
is non-negative. A quadratic in a that is never negative has a non-positive discriminant:
 4Cov(X, Y)² − 4σ_X²σ_Y² ≤ 0, so **|Cov(X, Y)| ≤ σ_Xσ_Y**, i.e. |ρ| ≤ 1.

**(b)** Equality means the discriminant is 0, so q has a double root a₀ = Cov(X, Y)/σ_X² with q(a₀) = 0. A non-negative random variable with zero mean is 0 almost surely, so a₀(X − μ_X) − (Y − μ_Y) = 0 almost surely, i.e. **Y = μ_Y + a₀(X − μ_X) is an exact linear function of X** (ρ = ±1 according to the sign of a₀). Conversely, any exact line gives |ρ| = 1.

**(c)** For n variables with common variance σ² and common correlation ρ, Var(ΣXᵢ) = nσ²[1 + (n − 1)ρ] ≥ 0 is required, which gives ρ ≥ −1/(n − 1). This is the same principle, that a variance cannot be negative, applied to a sum of several variables rather than to a pair; it is why many variables cannot all be strongly negatively correlated.

---

### STAT2-C04 · A hierarchical model
*Re-read: Theory §2.6.*

**(a)** E[X] = E[E[X | Θ]] = E[Θ] = **0**. By the law of total variance, Var(X) = E[Var(X | Θ)] + Var(E[X | Θ]) = E[1] + Var(Θ) = 1 + 4 = **5**.

**(b)** Write X = Θ + ε, where ε ~ N(0, 1) is independent of Θ ~ N(0, 4). A sum of independent normals is normal, so **X ~ N(0, 5)**. (Via MGFs: M_X(t) = e^(2t²) × e^(t²/2) = e^(5t²/2).)

**(c)** P(X > 3) = P(Z > 3/√5) = P(Z > 1.342) = **0.0899**.

The regime level adds uncertainty that does not disappear with more data on X alone: the marginal sd (2.24) is bigger than the within-regime sd (1).

---

### STAT2-C05 · The best predictor and the bivariate normal
*Re-read: Theory §2.6.*

**(a)** Let m(X) = E[Y | X]. For any function h,
 E[(Y − h)²] = E[(Y − m)²] + 2E[(Y − m)(m − h)] + E[(m − h)²].
The cross term is 0: since m − h is a function of X, E[(Y − m)(m − h)] = E[(m − h)E[Y − m | X]] = 0. So E[(Y − h)²] = E[(Y − m)²] + E[(m − h)²] ≥ E[(Y − m)²], with equality exactly when h = m. **The conditional expectation is the best predictor in the mean-square sense.**

**(b)** E[Y | X = 1.5] = 0 + 0.6 × (2/1) × 1.5 = **1.8**. Var(Y | X) = σ_Y²(1 − ρ²) = 4 × 0.64 = **2.56** (sd 1.6). Given X = 1.5, Y ~ N(1.8, 2.56), so P(Y > 4 | X = 1.5) = P(Z > (4 − 1.8)/1.6) = P(Z > 1.375) = **0.0846**.

Note that the conditional variance (2.56) is smaller than the unconditional variance (4): knowing X explains a fraction ρ² = 36% of the variance of Y.

---

### STAT2-C06 · Exponential moments from the MGF
*Re-read: Theory §2.7, §2.8.*

**(a)** M(t) = λ/(λ − t) = 1/(1 − t/λ) = Σₖ₌₀^∞ (t/λ)ᵏ for |t| < λ. Since M(t) = Σ E[Xᵏ] tᵏ/k!, matching coefficients gives E[Xᵏ]/k! = 1/λᵏ, so **E[Xᵏ] = k!/λᵏ**.

**(b)** For λ = 2: E[X] = 1/2, E[X²] = 2/4 = 1/2, E[X³] = 6/8 = **0.75**, E[X⁴] = 24/16 = 3/2. Then Var = 1/2 − 1/4 = 1/4.
- Third central moment: E[X³] − 3μE[X²] + 2μ³ = 0.75 − 0.75 + 0.25 = 0.25, so **skewness = 0.25/(0.5)³ = 2**.
- Fourth central moment: E[X⁴] − 4μE[X³] + 6μ²E[X²] − 3μ⁴ = 1.5 − 1.5 + 0.75 − 0.1875 = 0.5625, so **kurtosis = 0.5625/0.0625 = 9** (excess 6).

These do not depend on λ: every exponential has skewness 2 and kurtosis 9.

---

### STAT2-C07 · Lognormal moments and a missing MGF
*Re-read: Theory §2.4, §2.8.*

**(a)** E[Sᵏ] = E[e^(kZ)] = M_Z(k) = **e^(k²/2)**. So E[S] = e^(1/2) ≈ 1.6487, E[S²] = e², and **Var(S) = e² − e = e(e − 1) ≈ 4.671** (sd 2.161).

**(b)** For t > 0, E[e^(tS)] = ∫ exp(t e^z) φ(z) dz. As z grows, t e^z grows exponentially while the density only decays like e^(−z²/2) in the exponent, so exp(t e^z − z²/2) → ∞ and the integral diverges. Hence **E[e^(tS)] = ∞ for every t > 0**: the MGF exists only at t ≤ 0, not on an interval around 0.

**(c)** All moments E[Sᵏ] are finite (part a), but they cannot be obtained by differentiating an MGF at 0. The lognormal is also the classic example of a distribution that is **not determined by its moments**: other distributions have exactly the same moments. So the uniqueness theorem of §2.8 genuinely needs the MGF to exist near 0.

---

### STAT2-C08 · A proof sketch of the central limit theorem
*Re-read: Theory §2.8.*

**(a)** Zₙ = Σ Yᵢ/√n where Yᵢ = (Xᵢ − μ)/σ are iid with mean 0 and variance 1. By independence, M_{Zₙ}(t) = Π E[e^(tYᵢ/√n)] = **[M_Y(t/√n)]ⁿ**.

**(b)** Expand M_Y(s) = 1 + sE[Y] + s²E[Y²]/2 + o(s²) = 1 + s²/2 + o(s²). With s = t/√n:
 M_Y(t/√n) = 1 + t²/(2n) + o(1/n).
Raising to the n-th power, [1 + t²/(2n) + o(1/n)]ⁿ → **e^(t²/2)**, since (1 + a/n + o(1/n))ⁿ → eᵃ.

**(c)** e^(t²/2) is the MGF of N(0, 1). Since convergence of MGFs (near 0) implies convergence of distributions, **Zₙ is approximately standard normal for large n**, whatever the original distribution (provided the variance is finite). The general theorem uses characteristic functions, so it needs no MGF assumption. This is the reason normal approximations work in Chapter 3 and beyond.

---

### STAT2-C09 · Chernoff bounds
*Re-read: Theory §2.9.*

**(a)** For any s > 0, P(Z ≥ a) ≤ e^(−sa)E[e^(sZ)] = e^(−sa + s²/2). The exponent −sa + s²/2 is minimised at s = a, giving **P(Z ≥ a) ≤ e^(−a²/2)**. At a = 3 the bound is e^(−4.5) ≈ **0.0111**, versus the exact tail **0.00135**. The bound is about 8 times too large, but it has the correct exponential decay (compare Chebyshev's bound 1/9 ≈ 0.111 for two tails).

**(b)** For X ~ Poisson(λ): P(X ≥ k) ≤ e^(−sk) exp(λ(e^s − 1)). Choose s = ln(k/λ) (valid when k > λ): the bound becomes e^(−k ln(k/λ)) e^(k − λ) = **e^(−λ)(eλ/k)ᵏ**. For λ = 4 and k = 10: e⁻⁴ (e × 0.4)¹⁰ = 0.01832 × (1.0873)¹⁰ ≈ **0.0423**. The exact value is **0.00813**, so the bound is about 5 times too large, but valid for every k.

---

### STAT2-C10 · A random walk: three ways to bound a tail
*Re-read: Theory §2.9.*

**(a)** Each step has mean 0 and variance 1, so E[S₁₀₀] = **0** and Var(S₁₀₀) = **100** (sd 10).

**(b)** Chebyshev: P(|S| ≥ 20) ≤ 100/20² = **0.25**.

**(c)** Normal approximation: |S| ≥ 20 is |Z| ≥ 2, with probability 2(0.0228) = **0.0455**.

**(d)** Exactly: S = 2B − 100 with B ~ Binomial(100, ½), so |S| ≥ 20 means B ≥ 60 or B ≤ 40. By symmetry the probability is 2P(B ≥ 60) = **0.0569**.

Chebyshev's 0.25 is a factor of 4 too large; the normal approximation (0.0455) is close but slightly low because S only takes even values (using the continuity correction, |S| ≥ 19 → z = 1.9, gives 0.057, a better match).

---

### STAT2-C11 · The expected maximum of two normals
*Re-read: Theory §2.10.*

**(a)** If X ≥ Y, then |X − Y| = X − Y and (X + Y + X − Y)/2 = X = max. If X < Y, then |X − Y| = Y − X and (X + Y + Y − X)/2 = Y = max. So **max(X, Y) = (X + Y + |X − Y|)/2**.

**(b)** E[X + Y] = 0. X − Y ~ N(0, 2), and for N(0, s²), E|·| = s√(2/π), so E|X − Y| = √2 × √(2/π) = 2/√π. Therefore
 **E[max(X, Y)] = ½ × 2/√π = 1/√π ≈ 0.5642.**
A simulation of 2 million pairs gave 0.5648.

---

### STAT2-C12 · The normal call payoff
*Re-read: Theory §2.10.*

**(a)** Write X = μ + σZ and d = (μ − K)/σ. Then (X − K)⁺ = σ(Z + d)⁺, and
 E[(X − K)⁺] = σ∫_{z > −d}(z + d)φ(z)dz = σ[∫_{z > −d} zφ(z)dz + d P(Z > −d)].
Since zφ(z) = −φ′(z), ∫_{z > −d} zφ(z) dz = φ(−d) = φ(d), and P(Z > −d) = Φ(d). So
 E[(X − K)⁺] = σ[φ(d) + dΦ(d)] = **σφ(d) + (μ − K)Φ(d)**.

**(b)**
- (μ, σ, K) = (0, 1, 0): d = 0, so the value is φ(0) = **0.3989**.
- (0, 1, 1): d = −1, so φ(1) + (−1)Φ(−1) = 0.2420 − 0.1587 = **0.0833**.
- (100, 20, 110): d = −0.5, so 20φ(0.5) − 10Φ(−0.5) = 20(0.3521) − 10(0.3085) = 7.042 − 3.085 = **3.956**.

Direct numerical integration for the second case gives 0.08332, matching the formula.

---

### STAT2-C13 · Expected return versus typical return
*Re-read: Theory §2.4.*

**(a)** E[e^R] = e^(μ + σ²/2) = e^(0.05 + 0.02) = e^0.07, so the expected simple return is **7.25%**. The median of e^R is e^μ = e^0.05, so the median simple return is **5.13%**.

**(b)** The gap is the factor e^(σ²/2) = e^0.02: the lognormal's right tail pulls the mean above the median (a Jensen gap). If volatility doubles to σ = 0.4, the expected simple return becomes e^(0.05 + 0.08) − 1 = **13.88%** while the median stays at **5.13%**. Higher volatility raises the *average* outcome (through rare, huge gains) without changing the *typical* outcome, so expected return is a misleading guide to what a typical investor experiences.

---

### STAT2-C14 · The St Petersburg paradox
*Re-read: Theory §2.2, §2.11.*

**(a)** E[payoff] = Σₖ₌₁^∞ 2ᵏ · 2⁻ᵏ = Σ 1 = **∞**.

**(b)** If the payoff is 2ᵏ only when the first head occurs by toss n (and 0 otherwise), then E = Σₖ₌₁ⁿ 1 = **n**. Each additional possible toss adds exactly 1 to the expected value, which is why the game is worth only a few dollars in practice (about 20 if the casino can pay up to a million).

**(c)** E[ln payoff] = Σₖ k ln 2 · 2⁻ᵏ = ln 2 × Σ k2⁻ᵏ = **2 ln 2 ≈ 1.386**. The certainty equivalent is e^(2 ln 2) = **4**. A log-utility player values the game at 4, not infinity. This is the Kelly-style criterion: maximise the expected log of wealth, not the expected wealth.

---

### STAT2-C15 · A compound Poisson loss
*Re-read: Theory §2.6.*

**(a)** E[X] = 2 and Var(X) = 4 (exponential with mean 2). E[S] = E[N]E[X] = 5 × 2 = **10**. Var(S) = E[N]Var(X) + Var(N)(E[X])² = 5 × 4 + 5 × 4 = **40**.

**(b)** For a Poisson, Var(N) = E[N] = λ, so Var(S) = λVar(X) + λ(E[X])² = λ(Var(X) + (E[X])²) = **λE[X²]**. Here E[X²] = 4 + 4 = 8, so Var(S) = 5 × 8 = **40** ✓.

---

### STAT2-C16 · Order statistics of uniforms
*Re-read: Theory §2.10.*

**(a)** M ≤ x exactly when all n variables are ≤ x, so P(M ≤ x) = xⁿ for x ∈ [0, 1], with density nxⁿ⁻¹. Then **E[M] = ∫₀¹ x · nxⁿ⁻¹ dx = n/(n + 1)**.

**(b)** The map U → 1 − U preserves the uniform distribution and turns the minimum into 1 minus the maximum. So E[m] = 1 − n/(n + 1) = **1/(n + 1)**.

**(c)** E[M²] = ∫₀¹ x² · nxⁿ⁻¹ dx = n/(n + 2), so Var(M) = n/(n + 2) − n²/(n + 1)² = **n/((n + 1)²(n + 2))**. For n = 5: 5/(36 × 7) = **0.01984**. (A simulation gave mean 0.8335 and variance 0.01984.)

---

### STAT2-C17 · Simulating from a CDF
*Re-read: Theory §2.10.*

**(a)** For a continuous strictly increasing F, F⁻¹ exists and is increasing. Then P(F⁻¹(U) ≤ x) = P(U ≤ F(x)) = F(x), since P(U ≤ u) = u on [0, 1]. So X = F⁻¹(U) has CDF F.

**(b)** P(Y > y) = P(−ln(U)/λ > y) = P(−ln U > λy) = P(U < e^(−λy)) = e^(−λy), the exponential survival function. So **Y ~ Exponential(λ)**.

**(c)** For λ = 2: E[Y] = **0.5** and Var(Y) = **0.25**. A simulation of a million draws gave 0.5003 and 0.2514.

---

### STAT2-C18 · Sums of exponentials
*Re-read: Theory §2.8.*

**(a)** The MGF of one Exp(2) is 2/(2 − t). By independence, M_S(t) = **(2/(2 − t))³**, the MGF of a **Gamma(3, 2)** (Erlang) variable.

**(b)** E[S] = 3/2 = **1.5** and Var(S) = 3/4 = **0.75**.

**(c)** S is the time of the third arrival of a Poisson process with rate 2. S > 2 exactly when at most 2 arrivals have occurred in [0, 2], and the number of arrivals in [0, 2] is Poisson(4). So P(S > 2) = P(Poisson(4) ≤ 2) = e⁻⁴(1 + 4 + 8) = 13e⁻⁴ ≈ **0.2381**. Integrating the Gamma(3, 2) density directly gives the same value.

