# Statistics · Chapter 4 — Solutions to the Long Problems

**Point Estimation: Bias, Variance, MSE and Consistency · Limitless Statistics Archive**

Every numerical answer below was checked by code (and by simulation where noted). Each solution names the theory section to re-read.

---

## Tier A — Warm-up and classics

### STAT4-A01 · Which estimators are unbiased?
*Re-read: Theory §4.1, §4.2.*

**(a)** E[T₁] = (μ + μ + μ)/3 = μ, so **bias 0**. E[T₂] = (μ + 2μ)/3 = μ, so **bias 0**. E[T₃] = μ + 1, so **bias +1**.

**(b)** Var(T₁) = 3σ²/9 = **σ²/3 ≈ 0.333σ²**. Var(T₂) = (1 + 4)σ²/9 = **5σ²/9 ≈ 0.556σ²**. Both are unbiased, and T₁ has the smaller variance, so **T₁ is better**: it uses all the data with equal weights, while T₂ wastes information by ignoring X₃ and weighting X₂ too heavily.

---

### STAT4-A02 · MSE of a biased estimator
*Re-read: Theory §4.3.*

**(a)** Bias = E[T] − μ = **2**. Variance = σ²/n = 25/25 = **1**.

**(b)** MSE = 1 + 2² = **5**, compared with MSE(X̄) = 1. The shift of 2 makes the estimator five times worse in MSE.

---

### STAT4-A03 · The MSE decomposition in numbers
*Re-read: Theory §4.3.*

MSE = 4 + (−1.5)² = 4 + 2.25 = **6.25**. The root mean squared error is √6.25 = **2.5**, which is the typical size of the estimation error. The sign of the bias does not matter because it is squared.

---

### STAT4-A04 · Which is better?
*Re-read: Theory §4.3.*

**(a)** MSE(A) = 9. MSE(B) = 4 + 1² = **5**.

**(b)** B has the smaller MSE, so it is closer to the truth on average. What you give up is unbiasedness: B systematically misses by 1, while A is right on average but often far off. If the aim is accuracy for the data at hand, choose B.

---

### STAT4-A05 · Bias of the divisor-n variance
*Re-read: Theory §4.2.*

**(a)** E[SS] = (n − 1)σ² = 9 × 20 = 180, so E[SS/n] = 18. The bias is 18 − 20 = **−2** (= −σ²/n). The estimator systematically under-estimates.

**(b)** Multiply by n/(n − 1), i.e. divide SS by n − 1 instead: s² = SS/9 has expectation 180/9 = 20.

---

### STAT4-A06 · The sample proportion
*Re-read: Theory §4.2, §4.6.*

**(a)** E[p̂] = E[X]/n = np/n = p, so p̂ is unbiased. Var(p̂) = p(1 − p)/n = 0.21/50 = **0.0042**, so SE = **0.0648**.

**(b)** For an unbiased estimator, MSE = variance = **0.0042**.

---

### STAT4-A07 · MSE and consistency
*Re-read: Theory §4.4.*

**(a)** X̄ is unbiased, so MSE(X̄) = Var(X̄) = **σ²/n**.

**(b)** σ²/n → 0 as n → ∞. Since P(|X̄ − μ| > ε) ≤ MSE/ε² = σ²/(nε²) → 0, X̄ is consistent (this is the weak law of large numbers).

---

### STAT4-A08 · Shrinking an estimator
*Re-read: Theory §4.3, §4.8.*

**(a)** μ = 10: E[0.9X̄] = 9, so bias = **−1**; variance = 0.81 × 1 = **0.81**; MSE = 0.81 + 1 = **1.81**. That is *worse* than X̄ (MSE 1).

**(b)** μ = 1: bias = −0.1, variance 0.81, MSE = 0.81 + 0.01 = **0.82**, *better* than X̄ (MSE 1). Shrinkage pays only when μ is small relative to the standard error (here μ < about 4.4, where the bias squared 0.01μ² equals 0.19).

---

### STAT4-A09 · The maximum of uniforms
*Re-read: Theory §4.2, §4.6.*

**(a)** E[M] = nθ/(n + 1) = 9 × 10/10 = 9, so the bias is **−1** (= −θ/(n + 1)).

**(b)** Var(M) = θ²n/((n + 1)²(n + 2)) = 100 × 9/(100 × 11) = **0.818**. MSE(M) = 0.818 + 1 = **1.818**.

**(c)** The unbiased estimator (n + 1)M/n = 1.1M has variance θ²/(n(n + 2)) = 100/99 = **1.010** = its MSE. Removing the bias cut the MSE from 1.82 to 1.01.

---

### STAT4-A10 · Relative efficiency
*Re-read: Theory §4.5.*

**(a)** Efficiency of the median relative to the mean = (σ²/n)/((π/2)σ²/n) = **2/π ≈ 0.637**.

**(b)** The median needs π/2 ≈ 1.571 times as many observations: about **157** to match 100.

---

### STAT4-A11 · Combining two estimates
*Re-read: Theory §4.5.*

**(a)** w* = v₂/(v₁ + v₂) = 9/13 ≈ **0.692** on the first (the more precise estimate). Var_min = v₁v₂/(v₁ + v₂) = 36/13 ≈ **2.77**.

**(b)** The equal-weight average has variance (4 + 9)/4 = **3.25**, worse than 2.77. The precise estimator deserves more weight; note that 2.77 is even below the smaller variance 4.

---

### STAT4-A12 · The bias of s
*Re-read: Theory §4.2.*

**(a)** Bias = 0.940σ − σ = **−0.06σ**, a 6% under-estimate on average.

**(b)** Yes. s² is consistent for σ², and s = √s² is a continuous function of s², so s →ᵖ σ. A biased estimator can be consistent when the bias vanishes as n grows (here c₄ → 1).

---

### STAT4-A13 · How big a sample for a proportion?
*Re-read: Theory §4.4.*

SE = √(p(1 − p)/n) is largest at p = 0.5, where p(1 − p) = 0.25. Requiring √(0.25/n) ≤ 0.01 gives 0.25/n ≤ 0.0001, so **n ≥ 2500**.

---

### STAT4-A14 · An estimated standard error
*Re-read: Theory §4.3.*

SE ≈ √(p̂(1 − p̂)/n) = √(0.24/250) = √0.00096 = **0.0310**. This "plug-in" standard error replaces the unknown p with the estimate p̂.

---

### STAT4-A15 · A biased estimate of a variance
*Re-read: Theory §4.7.*

**(a)** E[p̂²] = Var(p̂) + p² = p(1 − p)/n + p². So E[p̂(1 − p̂)] = p − p(1 − p)/n − p² = p(1 − p) − p(1 − p)/n = **p(1 − p)(1 − 1/n)**.

**(b)** For n = 20 and p = 0.5: E = 0.25 × 0.95 = 0.2375, so the bias = **−0.0125**.

**(c)** **[n/(n − 1)] p̂(1 − p̂)** is unbiased for p(1 − p).

---

### STAT4-A16 · Estimating μ²
*Re-read: Theory §4.7.*

**(a)** E[X̄²] = Var(X̄) + (E[X̄])² = σ²/n + μ². So the bias is σ²/n = 64/16 = **4**, always positive (x² is convex; Jensen).

**(b)** X̄² − s²/n is unbiased for μ², because E[s²/n] = σ²/n.

---

### STAT4-A17 · Mean or median?
*Re-read: Theory §4.9.*

Both are unbiased for the centre of a symmetric population. MSE(mean) = 225/100 = **2.25**. MSE(median) ≈ (π/2) × 2.25 = **3.53**. For normal data the mean is clearly better. (The median would win only for heavy-tailed or contaminated data, see B12.)

---

### STAT4-A18 · A Poisson rate
*Re-read: Theory §4.6.*

**(a)** E[X̄] = λ, so λ̂ is unbiased. Var(X̄) = λ/n = 4/30 = **0.1333**.

**(b)** SE = √0.1333 = **0.365**.


---

## Tier B — Core

### STAT4-B01 · Proof of the MSE decomposition
*Re-read: Theory §4.3.*

Write θ̂ − θ = (θ̂ − E θ̂) + (E θ̂ − θ), where the second bracket is the constant Bias(θ̂). Squaring and taking expectations:
E[(θ̂ − θ)²] = E[(θ̂ − E θ̂)²] + 2 Bias · E[θ̂ − E θ̂] + Bias².
The middle term is zero because E[θ̂ − E θ̂] = 0. Therefore **MSE = Var(θ̂) + Bias²**.

---

### STAT4-B02 · Which divisor for the variance?
*Re-read: Theory §4.3, §4.6.*

**(a)** SS/σ² ~ χ²₉, so E[SS] = 9σ² and Var(SS) = 18σ⁴. For σ̂²_c = SS/c: E = 9σ²/c and Var = 18σ⁴/c².

| c | bias (units σ²) | variance (units σ⁴) |
|---|---|---|
| 9 | 0 | 0.2222 |
| 10 | −0.1 | 0.1800 |
| 11 | −0.1818 | 0.1488 |

**(b)** MSE = Var + Bias²: c = 9: **0.2222σ⁴**; c = 10: 0.18 + 0.01 = **0.1900σ⁴**; c = 11: 0.1488 + 0.0331 = **0.1818σ⁴**. The smallest MSE is at **c = 11 = n + 1**, even though that estimator is the most biased. Dividing by more than n − 1 shrinks the estimate, and the variance reduction outweighs the added bias.

---

### STAT4-B03 · A shrunk proportion
*Re-read: Theory §4.3, §4.6.*

**(a)** E[p̃] = (np + 1)/(n + 2), so Bias = (np + 1)/(n + 2) − p = **(1 − 2p)/(n + 2)** = (1 − 2p)/12. Var(p̃) = np(1 − p)/(n + 2)² = **10p(1 − p)/144**.

**(b)**
- p = 0.5: MSE(p̂) = 0.25/10 = **0.0250**. For p̃: bias 0, variance 2.5/144 = **0.01736**.
- p = 0.1: MSE(p̂) = 0.09/10 = **0.0090**. For p̃: bias = 0.8/12 = 0.0667, variance = 0.9/144 = 0.00625, MSE = 0.00444 + 0.00625 = **0.01069**.

**(c)** At p = 0.5, p̃ is better (0.0174 < 0.0250): its variance is smaller and it has no bias there. At p = 0.1, p̂ is better (0.0090 < 0.0107): p̃ is shrunk toward ½, which is far from 0.1, so the bias hurts. Shrinkage helps when the truth is near the shrinkage target.

---

### STAT4-B04 · The best multiple of the maximum
*Re-read: Theory §4.3, §4.6.*

**(a)** MSE(cM) = E[(cM − θ)²] = c²E[M²] − 2cθE[M] + θ² = **c²nθ²/(n + 2) − 2cnθ²/(n + 1) + θ²**.

**(b)** For n = 9 and θ = 10:
- c = 1: MSE = **1.818**.
- c = (n + 1)/n = 1.111 (unbiased): MSE = **1.0101**.
- c = (n + 2)/(n + 1) = 1.1: MSE = **1.0000**.

**(c)** Differentiating in c, the minimiser is c = θE[M]/E[M²] = (n/(n + 1))/(n/(n + 2)) = **(n + 2)/(n + 1)**, with minimum MSE θ²/(n + 1)². This is slightly *less* than the unbiased factor (n + 1)/n: the MSE-best estimator is biased downward, again a bias–variance trade-off.

---

### STAT4-B05 · Pooling two samples
*Re-read: Theory §4.5.*

**(a)** Var(X̄₁) = σ²/10 and Var(X̄₂) = σ²/40.

**(b)** The optimal weights are proportional to the precisions 10/σ² and 40/σ², i.e. 0.2 and 0.8. The combination is 0.2(12) + 0.8(10) = **10.4**, which is exactly the mean of all 50 observations. Its variance is **σ²/50 = 0.02σ²**.

**(c)** The simple average (12 + 10)/2 = 11 has variance (0.1 + 0.025)σ²/4 = 0.03125σ², about 56% larger, and it gives the small sample as much weight as the large one.

---

### STAT4-B06 · Optimal shrinkage
*Re-read: Theory §4.8.*

**(a)** E[cX̄] = cμ, so the bias is (c − 1)μ and the variance is c²v. Thus **MSE(c) = c²v + (c − 1)²μ²**. Setting the derivative 2cv + 2(c − 1)μ² to zero gives **c* = μ²/(μ² + v)**.

**(b)** For μ = 1 and v = 1: c* = **0.5**, and MSE = 0.25 + 0.25 = **0.5**, half the MSE of X̄ (which is 1). When the signal is as large as the noise, halving the estimate is optimal.

---

### STAT4-B07 · Unbiased but inconsistent
*Re-read: Theory §4.4.*

**(a)** E[X₁] = μ, so T is unbiased.

**(b)** Var(T) = σ² for every n, and P(|X₁ − μ| > ε) is a fixed positive number that does not depend on n, so it does not tend to 0. T is **not consistent**.

**(c)** X̄ has variance σ²/n → 0 and is consistent. Throwing away all but one observation keeps the estimator unbiased but wastes everything the extra data could provide.

---

### STAT4-B08 · MSE → 0 implies consistency
*Re-read: Theory §4.4.*

**(a)** For ε > 0, P(|θ̂ₙ − θ| > ε) = P((θ̂ₙ − θ)² > ε²) ≤ E[(θ̂ₙ − θ)²]/ε² = MSE(θ̂ₙ)/ε² by Markov's inequality. If MSE → 0, the bound → 0, so θ̂ₙ →ᵖ θ.

**(b)** P(|s² − σ²| > 0.5σ²) ≤ [2σ⁴/(n − 1)]/(0.25σ⁴) = 2/(100 × 0.25) = **0.08** for n = 101. The sample variance is within 50% of σ² with probability at least 92%.

---

### STAT4-B09 · A biased estimate of a probability
*Re-read: Theory §4.7.*

**(a)** With T = ΣXᵢ ~ Poisson(nλ), E[e^(−X̄)] = E[e^(−T/n)] = exp(nλ(e^(−1/n) − 1)) = exp(20(e^(−0.1) − 1)) = **0.14908**. The target is e^(−2) = 0.13534, so the bias is **+0.01375** (about 10% too high). This is Jensen: e^(−x) is convex.

**(b)** E[(1 − 1/n)^T] = exp(nλ((1 − 1/n) − 1)) = exp(−λ), using the Poisson MGF at s = ln(1 − 1/n). So (1 − 1/n)^(ΣXᵢ) is **exactly unbiased** for e^(−λ).

---

### STAT4-B10 · Estimating an exponential rate
*Re-read: Theory §4.7.*

**(a)** T = ΣXᵢ ~ Gamma(n, λ) with E[1/T] = λ/(n − 1) (for n ≥ 2). So E[1/X̄] = nE[1/T] = **nλ/(n − 1)**, which exceeds λ.

**(b)** For n = 10 and λ = 2: E[1/X̄] = 20/9 = 2.222, a bias of **+0.222** (λ/(n − 1), about 11%). The unbiased version is **(n − 1)/ΣXᵢ = (n − 1)/(nX̄)**.

---

### STAT4-B11 · The price of using the median
*Re-read: Theory §4.5.*

**(a)** SE = σ/√n = 1.5 gives n = (15/1.5)² = **100** for the mean.

**(b)** The median has variance (π/2)σ²/n, so for the same standard error it needs n = 100 × π/2 ≈ **157**. Using the median on normal data costs 57% more data.

---

### STAT4-B12 · A contaminated normal
*Re-read: Theory §4.9.*

**(a)** The variance of one observation is 0.95(1) + 0.05(25) = **2.2**, so n·Var(X̄) = 2.2.

**(b)** f(0) = 0.95φ(0) + 0.05φ(0)/5 = 0.3989(0.95 + 0.01) = 0.3830. The median's asymptotic variance is 1/(4f(0)²) = 1/(4 × 0.1467) = **1.704/n**.

**(c)** The **median is better**: its variance is 1.70/n versus 2.2/n for the mean, an efficiency of 2.2/1.704 = **1.29** (the mean needs 29% more data). A 5% contamination of large-variance observations was enough to reverse the ranking that holds for pure normal data.

---

### STAT4-B13 · Known versus unknown mean
*Re-read: Theory §4.6.*

**(a)** Σ(Xᵢ − μ)²/σ² ~ χ²_n, so E[σ̂²] = σ² (unbiased) and Var(σ̂²) = σ⁴ · 2n/n² = **2σ⁴/n**.

**(b)** For n = 10: Var(σ̂²) = 0.200σ⁴ versus Var(s²) = 2σ⁴/9 = 0.222σ⁴. Knowing μ gains one degree of freedom, so the estimator is about 10% less variable.

---

### STAT4-B14 · Method of moments for the uniform
*Re-read: Theory §4.5, §4.6.*

**(a)** E[2X̄] = 2 × θ/2 = θ (unbiased). Var(2X̄) = 4 Var(X)/n = 4(θ²/12)/n = **θ²/(3n)**.

**(b)** For n = 10: Var(2X̄) = θ²/30 = 0.0333θ², whereas the max-based estimator has variance θ²/(10 × 12) = 0.00833θ². The efficiency of the method-of-moments estimator is 0.00833/0.0333 = **0.25**: it needs four times as much data. Using only the mean wastes the information in the maximum, which pins θ down far more tightly for the uniform distribution.

---

### STAT4-B15 · The bias of a Sharpe ratio
*Re-read: Theory §4.7.*

**(a)** X̄ and s are independent for a normal sample, so E[X̄/s] = E[X̄]E[1/s] = μE[1/s].

**(b)** For n = 10, E[1/s] = 1.0942/σ, so E[X̄/s] = 1.0942 μ/σ: the estimated Sharpe ratio is **9.4% too high on average**. (Intuitively, 1/s is convex in s, so Jensen gives E[1/s] > 1/E[s] > 1/σ.)

**(c)** The simulation (mean 1.096 for true Sharpe 1) agrees. Sample Sharpe ratios from short histories are systematically optimistic; dividing by 1.094 (or using a bias-corrected formula) removes this part of the bias, though not the large sampling noise.

---

### STAT4-B16 · The bias of a sample correlation
*Re-read: Theory §4.7.*

**(a)** E[r] ≈ 0.8[1 − 0.36/20] = 0.8 × 0.982 = **0.7856**, so the bias is about **−0.0144**.

**(b)** The simulated mean 0.783 corresponds to a bias of −0.017, close to the approximation. The sample correlation slightly underestimates a strong true correlation for small n, because r is bounded by 1 and its distribution is skewed.

---

### STAT4-B17 · Sample size for a target MSE
*Re-read: Theory §4.3.*

**(a)** MSE = σ²/n = 144/n ≤ 1 gives **n ≥ 144**.

**(b)** Root MSE ≤ 0.5 means MSE ≤ 0.25, so n ≥ 144/0.25 = **576**. Halving the target error quadruples the sample.

---

### STAT4-B18 · How well can a mean return be estimated?
*Re-read: Theory §4.11.*

**(a)** SE = 4%/√60 = **0.516%** per month.

**(b)** The annual mean is 12 times the monthly mean, so its standard error is 12 × 0.516% = **6.2%** per year.

**(c)** A standard error of 6.2% against a typical expected return of 8% a year means the estimate (t ≈ 1.3) cannot be distinguished from zero, and an interval of ±2 SE would run from about −4% to 20%. Five years of monthly data say very little about the average return; volatilities and correlations, which are estimated much more precisely, are far more useful inputs.


---

## Tier C — Challenge

### STAT4-C01 · Optimal weights for independent estimators
*Re-read: Theory §4.5.*

**(a)** E[wθ̂₁ + (1 − w)θ̂₂] = wθ + (1 − w)θ = θ for every w.

**(b)** By independence, V(w) = w²v₁ + (1 − w)²v₂. Setting V′(w) = 2wv₁ − 2(1 − w)v₂ = 0 gives **w* = v₂/(v₁ + v₂)**. Then
V(w*) = [v₂²v₁ + v₁²v₂]/(v₁ + v₂)² = v₁v₂(v₂ + v₁)/(v₁ + v₂)² = **v₁v₂/(v₁ + v₂)**.

**(c)** Taking reciprocals, 1/V(w*) = (v₁ + v₂)/(v₁v₂) = **1/v₁ + 1/v₂**: precisions add. The combination is always more precise than either estimator alone.

---

### STAT4-C02 · The gain from optimal shrinkage
*Re-read: Theory §4.8.*

**(a)** With c* = μ²/(μ² + v) and 1 − c* = v/(μ² + v):
MSE = c*²v + (1 − c*)²μ² = [μ⁴v + v²μ²]/(μ² + v)² = μ²v(μ² + v)/(μ² + v)² = μ²v/(μ² + v) = **c*v**.

**(b)** Because c* < 1 for every finite μ, MSE = c*v < v: the shrunk estimator **always beats X̄**, at the optimal c*. As μ → 0, c* → 0 and MSE → 0 (we can estimate a mean that is exactly 0 perfectly by predicting 0). As μ → ∞, c* → 1 and MSE → v: no gain when the signal dominates the noise.

**(c)** c* depends on the unknown μ, so it cannot be computed from the data. Practical shrinkage estimators plug in an estimate of μ²/(μ² + v) or use the James–Stein form (C03), which remarkably achieves the improvement without knowing μ.

---

### STAT4-C03 · Stein's paradox
*Re-read: Theory §4.8.*

**(a)** At θ = 0, ‖X‖² ~ χ²₁₀ and E[1/‖X‖²] = 1/(p − 2) = 1/8. So JS risk = p − (p − 2)² × 1/8 = 10 − 64/8 = **2**, compared with **10** for X. A simulation of 400 000 samples gave 1.999.

**(b)** The risk is 5.98 at ‖θ‖ = 3 and 8.48 at ‖θ‖ = 6, both below 10. The improvement is largest near θ = 0 and fades as ‖θ‖ grows (the risk tends to 10 as ‖θ‖ → ∞) but never reverses.

**(c)** The 10 means may belong to unrelated quantities (wheat yields, ages, returns), yet estimating them *jointly* with a shrinkage rule beats estimating each separately by its own sample value, in total squared error. The natural estimator X is **inadmissible** for p ≥ 3. The shrinkage trades a little bias on each coordinate for a large reduction in total variance; the gain is largest when the true means are near the shrinkage point (here 0).

---

### STAT4-C04 · Bias of an exponential of the mean
*Re-read: Theory §4.7.*

**(a)** X̄ ~ N(μ, σ²/n), so E[e^(X̄)] = M_X̄(1) = exp(μ + σ²/(2n)) = e^μ · e^(σ²/(2n)).

**(b)** For n = 25 and σ = 1: the bias factor is e^(1/50) = **1.0202**, a 2% overestimate. The unbiased correction is e^(X̄ − σ²/(2n)) (when σ is known).

---

### STAT4-C05 · The MSE-optimal variance divisor
*Re-read: Theory §4.3, §4.6.*

**(a)** With m = n − 1 and SS/σ² ~ χ²_m: E[SS/c] = mσ²/c and Var(SS/c) = 2mσ⁴/c². So
MSE/σ⁴ = 2m/c² + (m/c − 1)² = [2m + (m − c)²]/c², i.e. **[2(n − 1) + (n − 1 − c)²]/c²**.

**(b)** Put u = 1/c: g(u) = 2mu² + (mu − 1)². Then g′(u) = 4mu + 2m(mu − 1) = 0 gives u(4 + 2m) = 2, i.e. u = 1/(m + 2), so **c = m + 2 = n + 1**. The minimum value is 2m/(m + 2)² + (m/(m + 2) − 1)² = (2m + 4)/(m + 2)² = **2/(m + 2) = 2/(n + 1)**.

**(c)** For s² (c = n − 1 = m): MSE = 2m/m² = 2/(n − 1). The ratio of the two MSEs is (n − 1)/(n + 1); for n = 10 it is 0.82, an 18% reduction, obtained by accepting a bias of −2σ²/(n + 1).

---

### STAT4-C06 · Pooling variance estimates
*Re-read: Theory §4.5.*

**(a)** The minimum-variance weights are proportional to 1/Var(sᵢ²) ∝ (nᵢ − 1): the weights are **9/28 ≈ 0.321** and **19/28 ≈ 0.679**.

**(b)** The combination (9s₁² + 19s₂²)/28 equals [(n₁ − 1)s₁² + (n₂ − 1)s₂²]/(n₁ + n₂ − 2), the **pooled variance**. It weights each sample by its degrees of freedom and is exactly the inverse-variance weighted average.

---

### STAT4-C07 · Rao–Blackwell in action
*Re-read: Theory §4.10.*

**(a)** T = 1{X₁ = 0} is Bernoulli with mean e^(−λ), so Var(T) = e^(−λ)(1 − e^(−λ)) = 0.1353 × 0.8647 = **0.1170**.

**(b)** Given S = ΣXᵢ, the count X₁ is Binomial(S, 1/n). So P(X₁ = 0 | S) = (1 − 1/n)^S, and **E[T | S] = (0.9)^S**. Its variance is E[(0.81)^S] − (e^(−λ))² = exp(nλ(0.81 − 1)) − e^(−2λ) = e^(−3.8) − e^(−4) = 0.02237 − 0.01832 = **0.004055**.

**(c)** The variance falls from 0.1170 to 0.00406, a reduction of **96.5%** (a ratio of 0.035). Conditioning on the sufficient statistic S threw away only noise: the improved estimator uses all n observations rather than just the first.

---

### STAT4-C08 · A first look at the delta method
*Re-read: Theory §4.7.*

**(a)** g(x) = e^x has g′(μ) = e^0.05 = 1.0513, and Var(X̄) = 0.04/25 = 0.0016. So Var(e^(X̄)) ≈ 1.0513² × 0.0016 = 0.001768 and **SE ≈ 0.0421**.

**(b)** From C04, the bias factor is e^(σ²/(2n)) = e^0.0008 = 1.0008, a bias of about 0.0008 × e^0.05 = 0.00084. That is only 2% of the standard error 0.042: for these numbers the bias is negligible compared with the sampling noise. As n grows, the bias shrinks like 1/n while the SE shrinks like 1/√n.

---

### STAT4-C09 · Where does shrinking a proportion pay?
*Re-read: Theory §4.3, §4.8.*

**(a)** Bias(p̃) = (1 − 2p)/12 and Var(p̃) = 10p(1 − p)/144, so **MSE(p̃) = [10p(1 − p) + (1 − 2p)²]/144**.

**(b)** Setting MSE(p̃) = p(1 − p)/10 and multiplying by 1440:
100p(1 − p) + 10(1 − 2p)² = 144p(1 − p) ⇒ 84p² − 84p + 10 = 0 ⇒ p² − p + 0.119 = 0,
so p = [1 ± √(1 − 0.4762)]/2 = (1 ± 0.7237)/2, i.e. **p ≈ 0.138 and 0.862**. The shrunk estimator p̃ wins for **0.138 < p < 0.862** and loses outside that range (where the truth is near 0 or 1, far from the shrinkage point ½).

---

### STAT4-C10 · Efficiency of the trimmed mean
*Re-read: Theory §4.9.*

**(a)** Efficiency = Var(X̄)/Var(trimmed) = 0.01001/0.01061 = **0.943**: the 10%-trimmed mean loses about 6% efficiency on perfectly normal data.

**(b)** It is far more resistant to outliers and to heavy tails. On contaminated data (like B12) the trimmed mean can be *more* efficient than the mean, and its breakdown point is 10%. A small price on clean data buys a large insurance against bad data.

---

### STAT4-C11 · A silly unbiased estimator
*Re-read: Theory §4.2, §4.3.*

**(a)** E[(−1)^X] = Σₖ (−1)ᵏe^(−λ)λᵏ/k! = e^(−λ)Σₖ(−λ)ᵏ/k! = e^(−λ)e^(−λ) = **e^(−2λ)**: unbiased.

**(b)** (−1)^X takes only the values +1 and −1, so its square is 1 and Var = 1 − (e^(−2λ))². At λ = 1: MSE = Var = 1 − e^(−4) = **0.982**.

**(c)** The biased estimator e^(−2X) has MSE 0.279 at λ = 1, **3.5 times smaller**. The unbiased estimator is absurd (it estimates a probability using −1 or +1!), yet it is the unique unbiased one based on a single observation. Unbiasedness alone is a poor criterion.

---

### STAT4-C12 · Effective sample size of exponential weights
*Re-read: Theory §4.11.*

**(a)** For iid observations, Var = σ²Σwₖ² with wₖ = (1 − λ)λᵏ: Σwₖ² = (1 − λ)²Σλ²ᵏ = (1 − λ)²/(1 − λ²) = (1 − λ)/(1 + λ). So Var = **σ²(1 − λ)/(1 + λ)**.

**(b)** n_eff = σ²/Var = (1 + λ)/(1 − λ): **32.3** for λ = 0.94 (the RiskMetrics daily decay) and **65.7** for λ = 0.97. An exponentially weighted average with decay 0.94 is as noisy as an equal-weighted average of about 32 observations, although it nominally uses the whole history.

---

### STAT4-C13 · Window length as a bias–variance choice
*Re-read: Theory §4.11.*

**(a)** The last n observations have means μ₀ + β·t for t = −(n − 1), …, 0, so their average has mean μ₀ − β(n − 1)/2. The target is the current mean μ₀, so **Bias = −β(n − 1)/2**. The noise is iid with variance σ², so **Var = σ²/n**.

**(b)** **MSE(n) = β²(n − 1)²/4 + σ²/n.** With β = 0.01 and σ = 1 the minimum is near **n ≈ 27**, with MSE ≈ 0.0539. For comparison, n = 10 gives MSE ≈ 0.102 (too noisy) and n = 100 gives ≈ 0.255 (too much bias). Short windows are noisy, long windows are stale; the best window balances the two.

---

### STAT4-C14 · The winner's curse
*Re-read: Theory §4.11.*

**(a)** Each estimate has standard deviation 1/√60 = 0.129 monthly. The expected maximum of 50 standard normals is about 2.25 (a simulation gave 2.2485), so the expected best estimate is 2.25 × 0.129 = **0.290 per month**.

**(b)** Annualised: 0.290 × √12 ≈ **1.0**.

**(c)** Picking the best of 50 assets with *no* true edge produces an apparent annualised Sharpe ratio of about 1, which looks like a good strategy. The estimate of the selected asset is biased upward by the act of selection ("winner's curse"). Any honest evaluation must correct for the number of candidates tried.

---

### STAT4-C15 · Shrinking a variance estimate
*Re-read: Theory §4.8.*

**(a)** E = 0.5(1) + 0.5(1.2) = 1.1, so **bias = 0.1**. Variance = 0.5² Var(s²) = 0.25 × 2/19 = **0.0263**. MSE = 0.0263 + 0.01 = **0.0363**.

**(b)** MSE(s²) = 2/19 = 0.1053. The shrunk estimator's MSE is **about 3 times smaller**, even though the target 1.2 is wrong by 20%. Shrinkage toward a reasonable target is very effective when the data are noisy; if the target were far off (say 3), the bias² would dominate and the shrunk estimator would be worse.

---

### STAT4-C16 · The midrange for uniform data
*Re-read: Theory §4.9.*

**(a)** With a = 1 and n = 10: a²/(3n) = 1/30 = 0.0333 (simulated 0.0334) and 2a²/((n + 1)(n + 2)) = 2/132 = 0.01515 (simulated 0.01523). The simulation agrees with theory.

**(b)** The midrange has variance 2.2 times smaller than the mean. For bounded data the extreme observations carry most of the information about the centre, and the mean (which uses all points equally) is far from optimal. As n grows the midrange variance falls like 1/n², much faster than the mean's 1/n. The lesson: the best estimator depends on the data-generating distribution, and the sample mean is optimal only for the normal.

---

### STAT4-C17 · Consistent but with exploding MSE
*Re-read: Theory §4.4.*

**(a)** For ε > 0, P(|Tₙ − μ| > ε) ≤ P(|X̄ₙ − μ| > ε) + P(Tₙ = n) = P(|X̄ₙ − μ| > ε) + 1/n → 0 + 0. So Tₙ →ᵖ μ.

**(b)** MSE(Tₙ) ≥ (1/n)(n − μ)² = (n − μ)²/n ≈ n → ∞.

**(c)** Consistency concerns the *probability* of a big error, which can shrink even when rare huge errors keep the *mean square* large. So "MSE → 0" is sufficient for consistency but not necessary. (This is also a reminder that MSE is sensitive to rare disasters, which is sometimes exactly what one wants.)

---

### STAT4-C18 · The curse of too many assets
*Re-read: Theory §4.8, §4.11.*

**(a)** SE = σ/√T = 2% requires T = (15/2)² = 56.25, i.e. about **57 years** of data. Expected returns cannot be estimated precisely from any realistic history.

**(b)** The sample covariance matrix of N = 100 assets built from T = 60 observations has rank at most T − 1 = **59** (the demeaned observations span at most 59 dimensions). A 100 × 100 matrix with rank 59 has at least 41 zero eigenvalues: it is **singular**, so it cannot be inverted for mean–variance portfolio optimisation, and its small eigenvalues are badly under-estimated. This is the standard motivation for shrinkage estimators (e.g. toward a one-factor model or a constant-correlation matrix) and for factor models.

