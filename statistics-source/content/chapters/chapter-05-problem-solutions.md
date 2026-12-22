# Statistics · Chapter 5 — Solutions to the Long Problems

**Maximum Likelihood Estimation · Limitless Statistics Archive**

Every numerical answer below was checked by code. Each solution names the theory section to re-read.

---

## Tier A — Warm-up and classics

### STAT5-A01 · The likelihood of a coin
*Re-read: Theory §5.1.*

**(a)** The tosses are independent with three heads and two tails, so **L(p) = p³(1 − p)²**.

**(b)** L(0.5) = 0.125 × 0.25 = **0.03125**; L(0.6) = 0.216 × 0.16 = **0.03456**; L(0.7) = 0.343 × 0.09 = **0.03087**. The data favour **p = 0.6** among the three, the observed fraction of heads (3/5). The true maximiser of L is exactly 0.6.

---

### STAT5-A02 · Binomial MLE
*Re-read: Theory §5.2, §5.3.*

**(a)** ℓ(p) = x ln p + (n − x) ln(1 − p) + const. The score is U(p) = x/p − (n − x)/(1 − p). Setting U = 0 gives x(1 − p) = (n − x)p, so **p̂ = x/n = 12/40 = 0.3**.

**(b)** ℓ″(p) = −x/p² − (n − x)/(1 − p)². At p̂ = 0.3: −12/0.09 − 28/0.49 = −133.3 − 57.1 = −190.5 < 0, so it is a maximum.

---

### STAT5-A03 · Poisson MLE
*Re-read: Theory §5.3.*

**(a)** λ̂ = X̄ = 15/5 = **3**.

**(b)** ℓ(3) = Σxᵢ ln 3 − nλ − Σ ln xᵢ! = 15(1.0986) − 15 − (0.693 + 4.787 + 1.792 + 3.178 + 0) = 16.479 − 15 − 10.450 = **−8.971**.

---

### STAT5-A04 · Exponential MLE
*Re-read: Theory §5.3, §5.4.*

**(a)** The sample mean is X̄ = 8.0/5 = 1.6, so **λ̂ = 1/X̄ = 0.625**.

**(b)** By invariance the MLE of the mean waiting time 1/λ is 1/λ̂ = **1.6**, the sample mean.

---

### STAT5-A05 · Normal MLE
*Re-read: Theory §5.3.*

**(a)** μ̂ = X̄ = **7**. SS = 9 + 1 + 0 + 4 + 4 = 18, so σ̂² = SS/n = **3.6**.

**(b)** The sample variance is s² = 18/4 = **4.5**. The MLE divides by n and so is smaller by the factor (n − 1)/n = 0.8; the MLE is biased downward, the sample variance is unbiased.

---

### STAT5-A06 · Uniform MLE
*Re-read: Theory §5.2, §5.3.*

**(a)** The likelihood is L(θ) = θ⁻⁴ for θ ≥ max xᵢ = 4.7, and 0 for smaller θ (a smaller θ could not have produced 4.7). On its support L is decreasing in θ, so its maximum is at the boundary: **θ̂ = 4.7**. There is no stationary point: ℓ′(θ) = −n/θ never vanishes, so the score equation has no solution.

**(b)** Yes, **biased downward**: E[max] = nθ/(n + 1) = 0.8θ for n = 4, since the maximum can never exceed θ.

---

### STAT5-A07 · Geometric MLE
*Re-read: Theory §5.3.*

ℓ(p) = n ln p + Σ(xᵢ − 1) ln(1 − p). Setting n/p = Σ(xᵢ − 1)/(1 − p) gives p̂ = n/Σxᵢ = **1/X̄**. Here X̄ = 10/4 = 2.5, so **p̂ = 0.4**.

---

### STAT5-A08 · Invariance
*Re-read: Theory §5.4.*

**(a)** The MLE of P(X = 0) = e^(−λ) is e^(−λ̂) = e⁻³ = **0.0498**, and of P(X ≥ 1) = 1 − e^(−λ) is **0.9502**.

**(b)** The MLE of σ is √σ̂² = √3.6 = **1.897**.

---

### STAT5-A09 · Bernoulli information
*Re-read: Theory §5.5.*

**(a)** ℓ₁(p) = x ln p + (1 − x) ln(1 − p) gives ℓ₁″ = −x/p² − (1 − x)/(1 − p)². Taking expectations with E[X] = p: I(p) = 1/p + 1/(1 − p) = **1/(p(1 − p))**. At p = 0.3, I = 1/0.21 = **4.762**.

**(b)** SE = 1/√(nI) = √(p(1 − p)/n) = √(0.21/100) = **0.0458**.

---

### STAT5-A10 · Poisson information
*Re-read: Theory §5.5.*

ℓ₁ = x ln λ − λ − ln x!, so ℓ₁″ = −x/λ² and I(λ) = E[X]/λ² = **1/λ** = 0.25. The sample information is nI = 50/4 = 12.5, so SE = 1/√12.5 = √(λ/n) = **0.283**.

---

### STAT5-A11 · Exponential information
*Re-read: Theory §5.5.*

ℓ₁ = ln λ − λx, so ℓ₁″ = −1/λ² and **I(λ) = 1/λ²** = 0.25 at λ = 2. SE = 1/√(nI) = λ/√n = 2/10 = **0.2**.

---

### STAT5-A12 · Normal mean information
*Re-read: Theory §5.5.*

ℓ₁ = −(x − μ)²/(2σ²) + const, so ℓ₁″ = −1/σ² and **I(μ) = 1/σ²** = 0.01. SE = 1/√(nI) = σ/√n = 10/5 = **2**.

---

### STAT5-A13 · Bias of the variance MLE
*Re-read: Theory §5.6.*

E[SS] = (n − 1)σ² = 9 × 20 = 180, so E[σ̂²] = 180/10 = **18**. The bias is 18 − 20 = **−2** (= −σ²/n). The MLE underestimates σ² on average.

---

### STAT5-A14 · Relative likelihood
*Re-read: Theory §5.1.*

L(0.6)/L(0.5) = 0.03456/0.03125 = **1.106**, and ℓ(0.6) − ℓ(0.5) = ln 1.106 = **0.1007**. The data are about 11% more plausible at p = 0.6 than at 0.5, a very small advantage: five tosses cannot tell a fair coin from a coin with p = 0.6. Likelihood ratios, not the individual likelihoods, carry the meaning.

---

### STAT5-A15 · The score
*Re-read: Theory §5.2.*

**(a)** U(0.5) = 3/0.5 − 2/0.5 = 6 − 4 = **+2**. U(0.6) = 5 − 5 = **0**. U(0.7) = 4.286 − 6.667 = **−2.38**.

**(b)** Where U > 0 the log-likelihood is still increasing, so the maximiser lies to the right; where U < 0 it is decreasing, so the maximiser lies to the left. The score vanishes exactly at the MLE p̂ = 0.6.

---

### STAT5-A16 · Pooling experiments
*Re-read: Theory §5.3.*

**(a)** The experiments are independent and share p, so the log-likelihoods add: ℓ(p) = (3 + 9) ln p + (7 + 11) ln(1 − p) + const = **12 ln p + 18 ln(1 − p)**.

**(b)** p̂ = 12/30 = **0.4**, the pooled proportion (not the average of 0.3 and 0.45, which would be 0.375).

---

### STAT5-A17 · A censored exponential
*Re-read: Theory §5.9.*

**(a)** A failure at time t contributes ln λ − λt. A censored item contributes ln e^(−λ × 5) = −5λ. So ℓ(λ) = 4 ln λ − λ(1 + 2 + 3 + 4) − 2 × 5λ = **4 ln λ − 20λ**.

**(b)** Setting 4/λ = 20: **λ̂ = 4/20 = 0.2** (events divided by total time on test). Ignoring the two censored items would give 4/10 = 0.4, which is twice as large and badly biased.

---

### STAT5-A18 · A rate with exposure
*Re-read: Theory §5.9.*

**(a)** The count is Poisson(40λ), so the MLE is λ̂ = 12/40 = **0.3** per unit of exposure.

**(b)** Var(λ̂) = λ/40, estimated by 0.3/40 = 0.0075, so **SE = 0.0866**. A 95% Wald interval would be 0.3 ± 0.17, roughly (0.13, 0.47).


---

## Tier B — Core

### STAT5-B01 · Deriving the normal MLEs
*Re-read: Theory §5.3.*

**(a)** ℓ(μ, σ²) = −(n/2) ln(2πσ²) − Σ(xᵢ − μ)²/(2σ²).

**(b)** ∂ℓ/∂μ = Σ(xᵢ − μ)/σ² = 0 gives **μ̂ = X̄** (whatever σ² is). Substituting, ∂ℓ/∂σ² = −n/(2σ²) + Σ(xᵢ − μ̂)²/(2σ⁴) = 0 gives **σ̂² = SS/n**, with SS = Σ(xᵢ − X̄)².

**(c)** E[SS] = (n − 1)σ², so E[σ̂²] = (n − 1)σ²/n and the bias is **−σ²/n**: the MLE under-estimates the variance because it measures deviations from X̄, which was fitted to the same data. Multiplying by n/(n − 1) gives s².

---

### STAT5-B02 · Exponential and Poisson MLEs
*Re-read: Theory §5.3.*

**(a)** ℓ(λ) = n ln λ − λΣxᵢ. Then ℓ′ = n/λ − Σxᵢ = 0 gives **λ̂ = n/Σxᵢ = 1/X̄**, and ℓ″ = −n/λ² < 0, so it is a maximum.

**(b)** ℓ(λ) = Σxᵢ ln λ − nλ + const. Then ℓ′ = Σxᵢ/λ − n = 0 gives **λ̂ = X̄**, and ℓ″ = −Σxᵢ/λ² < 0, so it is a maximum.

---

### STAT5-B03 · The uniform MLE in detail
*Re-read: Theory §5.3, §5.6.*

**(a)** L(θ) = θ⁻ⁿ on θ ≥ M = max xᵢ, decreasing, so **θ̂ = M**. E[M] = nθ/(n + 1) = 9, so the bias is **−1** (= −θ/(n + 1)).

**(b)** Var(M) = θ²n/((n + 1)²(n + 2)) = 100 × 9/(100 × 11) = 0.818, so MSE(M) = 0.818 + 1 = **1.818**. The unbiased estimator (n + 1)M/n has variance (and MSE) θ²/(n(n + 2)) = 100/99 = **1.010**. In small samples the MLE is clearly inferior in MSE here, a reminder that MLE optimality is asymptotic.

---

### STAT5-B04 · Two forms of Fisher information
*Re-read: Theory §5.5.*

ℓ₁(p) = x ln p + (1 − x) ln(1 − p). The score is ℓ₁′ = x/p − (1 − x)/(1 − p) = (x − p)/(p(1 − p)).

- **E[(ℓ₁′)²]** = E[(X − p)²]/(p(1 − p))² = p(1 − p)/(p(1 − p))² = **1/(p(1 − p))**.
- **−E[ℓ₁″]** = E[X]/p² + E[1 − X]/(1 − p)² = 1/p + 1/(1 − p) = **1/(p(1 − p))**.

Both give 1/(p(1 − p)), as the information identity (C01) requires. The information is smallest at p = ½ (value 4) and large near 0 and 1.

---

### STAT5-B05 · Asymptotic normality for the Poisson
*Re-read: Theory §5.5.*

**(a)** I(λ) = 1/λ, so **λ̂ ≈ N(λ, λ/n) = N(3, 0.03)**, with SE = 0.1732.

**(b)** P(|λ̂ − 3| > 0.5) = P(|Z| > 0.5/0.1732 = 2.887) = **0.0039**. (In fact nλ̂ is exactly Poisson(300), so this is a very good approximation.)

---

### STAT5-B06 · A Wald interval
*Re-read: Theory §5.5.*

**(a)** p̂ = 0.45, SE = √(0.45 × 0.55/100) = **0.0497**.

**(b)** The 95% Wald interval is 0.45 ± 1.96 × 0.0497 = 0.45 ± 0.0975 = **(0.352, 0.548)**.

---

### STAT5-B07 · Odds and the delta method
*Re-read: Theory §5.4, §5.5.*

**(a)** By invariance, θ̂ = p̂/(1 − p̂) = 0.45/0.55 = **0.818**.

**(b)** g(p) = p/(1 − p) has g′(p) = 1/(1 − p)². So SE(θ̂) ≈ SE(p̂)/(1 − p̂)² = 0.0497/0.3025 = **0.1645**. The odds estimate 0.82 ± 0.16 is much less precise in relative terms (20%) than p̂ (11%), because the odds amplify errors when p is not small.

---

### STAT5-B08 · Geometric information
*Re-read: Theory §5.5.*

**(a)** ℓ₁(p) = ln p + (x − 1) ln(1 − p). So ℓ₁″ = −1/p² − (x − 1)/(1 − p)². With E[X] = 1/p, E[X − 1] = (1 − p)/p, so −E[ℓ₁″] = 1/p² + (1 − p)/(p(1 − p)²) = 1/p² + 1/(p(1 − p)) = **1/(p²(1 − p))**.

**(b)** SE = 1/√(nI(p̂)) = √(p̂²(1 − p̂)/n) = √(0.16 × 0.6/50) = **0.0438**.

---

### STAT5-B09 · The bias of the exponential MLE
*Re-read: Theory §5.6.*

**(a)** λ̂ = n/T with T = ΣXᵢ ~ Gamma(n, λ), and E[1/T] = λ/(n − 1). So **E[λ̂] = nλ/(n − 1)**, which exceeds λ.

**(b)** For n = 10: E[λ̂] = 10λ/9 = 1.111λ, a **relative bias of +11.1%**. The unbiased estimator is **(n − 1)/n × λ̂ = (n − 1)/ΣXᵢ** (0.9 λ̂ here). The bias is O(1/n), small relative to the standard error λ/√n for large n.

---

### STAT5-B10 · Information for the normal variance
*Re-read: Theory §5.5, §5.8.*

**(a)** With v = σ², ℓ₁ = −½ ln(2πv) − (x − μ)²/(2v). So ℓ₁″ = 1/(2v²) − (x − μ)²/v³. Taking expectations with E[(x − μ)²] = v: −E[ℓ₁″] = −1/(2v²) + v/v³ = **1/(2v²)**.

**(b)** The asymptotic variance of v̂ is 1/(nI) = **2v²/n** = 0.04σ⁴ for n = 50. For the estimator SS/n with μ unknown, the exact variance is 2(n − 1)σ⁴/n² = **0.0392σ⁴**. The asymptotic formula is within 2% already at n = 50. (With μ known and the divisor n the exact variance equals 2σ⁴/n.)

---

### STAT5-B11 · A two-parameter information matrix
*Re-read: Theory §5.8.*

**(a)** For one observation, ∂²ℓ₁/∂μ² = −1/σ² (constant), ∂²ℓ₁/∂μ∂σ² = −(x − μ)/σ⁴ (expectation 0), and ∂²ℓ₁/∂(σ²)² = 1/(2σ⁴) − (x − μ)²/σ⁶ (expectation −1/(2σ⁴)). Hence **I = diag(1/σ², 1/(2σ⁴))**.

**(b)** The asymptotic covariance of (μ̂, σ̂²) is [nI]⁻¹ = **diag(σ²/n, 2σ⁴/n)**. The zero off-diagonal says μ̂ and σ̂² are asymptotically independent. In the normal model they are in fact exactly independent for every n (Chapter 3 §3.5).

---

### STAT5-B12 · The tail-index MLE
*Re-read: Theory §5.3, §5.11.*

**(a)** ℓ(α) = n ln α + nα ln x_m − (α + 1)Σ ln xᵢ. The score n/α + n ln x_m − Σ ln xᵢ = n/α − Σ ln(xᵢ/x_m) = 0 gives **α̂ = n/Σ ln(xᵢ/x_m)**.

**(b)** With x_m = 1: Σ ln xᵢ = ln 1.5 + ln 2 + ln 3 + ln 1.2 + ln 4 = 0.405 + 0.693 + 1.099 + 0.182 + 1.386 = 3.766. So **α̂ = 5/3.766 = 1.328**. Since I(α) = 1/α², SE = α̂/√n = **0.594**: with five observations the tail index is determined only roughly (1.33 ± 0.59).

---

### STAT5-B13 · A censored exponential in detail
*Re-read: Theory §5.9.*

**(a)** ℓ = d ln λ − λT gives λ̂ = d/T = 4/20 = **0.2**. Since ℓ″ = −d/λ², the observed information at λ̂ is d/λ̂² = 100, so **SE = λ̂/√d = 0.2/2 = 0.1**.

**(b)** The 95% Wald interval is 0.2 ± 0.196 = **(0.004, 0.396)**. With only four events the interval is very wide, and the lower end almost touches zero: a hint that Wald intervals are unreliable with few events (see C18).

---

### STAT5-B14 · Newton–Raphson
*Re-read: Theory §5.7.*

**(a)** With ℓ′ = 5/λ − 8 and ℓ″ = −5/λ², the Newton step is λ_{k+1} = λ_k − ℓ′/ℓ″ = λ_k + (5/λ_k − 8)λ_k²/5 = **λ_k(2 − 1.6λ_k)**.

**(b)** From λ₀ = 1: **λ₁ = 0.4**, **λ₂ = 0.4 × (2 − 0.64) = 0.544**. The next iterates are 0.6145, 0.6248 and 0.6250, converging quadratically to the exact MLE 5/8 = **0.625**. (A poor start, such as λ₀ > 1.25, would make the step negative: Newton's method needs a sensible starting value.)

---

### STAT5-B15 · A likelihood interval
*Re-read: Theory §5.1, §5.5.*

**(a)** Σ(xᵢ − μ)² = Σ(xᵢ − x̄)² + n(x̄ − μ)². So L(μ)/L(μ̂) = exp(−[Σ(xᵢ − μ)² − Σ(xᵢ − x̄)²]/(2σ²)) = **exp(−n(μ − x̄)²/(2σ²))**.

**(b)** At μ = x̄ + 4: exp(−25 × 16/200) = e⁻² = **0.135**. The relative likelihood is at least e^(−1.92) = 0.147 when n(μ − x̄)²/(2σ²) ≤ 1.92, i.e. |μ − x̄| ≤ √(3.84) σ/√n = 1.96 × 2 = **3.92**. So the likelihood interval with cutoff 0.147 is exactly the usual 95% interval x̄ ± 1.96σ/√n.

---

### STAT5-B16 · The multinomial
*Re-read: Theory §5.3.*

**(a)** p̂ = (20, 30, 50)/100 = **(0.2, 0.3, 0.5)**.

**(b)** Marginally x₁ ~ Binomial(100, p₁), so SE(p̂₁) = √(0.2 × 0.8/100) = **0.04**.

---

### STAT5-B17 · Invariance for returns
*Re-read: Theory §5.4, §5.11.*

**(a)** The expected simple return is e^(μ + σ²/2) − 1, so its MLE is e^(0.05 + 0.02) − 1 = **7.25%**.

**(b)** The median simple return is e^μ − 1, with MLE e^0.05 − 1 = **5.13%**. The expected return exceeds the median by the lognormal Jensen gap e^(σ²/2).

---

### STAT5-B18 · Volatility by maximum likelihood
*Re-read: Theory §5.11.*

**(a)** σ̂² = (1/5)(1 + 4 + 0.25 + 9 + 2.25) = 16.5/5 = **3.3** (%²), so σ̂ = **1.817%**.

**(b)** With I(σ²) = 1/(2σ⁴): SE(σ̂²) = σ̂²√(2/n) = 3.3 × 0.632 = **2.09**, and SE(σ̂) = σ̂/√(2n) = 1.817/3.162 = **0.574**. With five observations the estimated volatility 1.82% is uncertain by about 32% of its value: realised volatility from a handful of days is very noisy.


---

## Tier C — Challenge

### STAT5-C01 · The information identity
*Re-read: Theory §5.5.*

Let s(x; θ) = ∂ ln f/∂θ = (∂f/∂θ)/f. Assume we may differentiate under the integral sign.

**Mean zero.** ∫f dx = 1 for every θ. Differentiating, 0 = ∫(∂f/∂θ) dx = ∫s f dx = **E[s] = 0**.

**Information identity.** Differentiate ∫s f dx = 0 again with respect to θ:
0 = ∫(∂s/∂θ) f dx + ∫s (∂f/∂θ) dx = E[∂² ln f/∂θ²] + ∫s² f dx = E[∂² ln f/∂θ²] + E[s²].
Hence **E[(∂ ln f/∂θ)²] = −E[∂² ln f/∂θ²]**. (The identity fails when the support depends on θ, which is why the uniform MLE is non-regular.)

---

### STAT5-C02 · The Cramér–Rao bound for the Poisson
*Re-read: Theory §5.5.*

**(a)** For any unbiased estimator θ̃ of θ in a regular model, **Var(θ̃) ≥ 1/(nI(θ))**.

**(b)** For a Poisson I(λ) = 1/λ, so the bound is λ/n. Since Var(X̄) = λ/n, X̄ **attains the bound exactly**.

**(c)** An unbiased estimator is **efficient** if its variance equals the Cramér–Rao bound; no unbiased estimator can do better. For the Poisson, X̄ is both the MLE and the best unbiased estimator.

---

### STAT5-C03 · The standard error of σ̂
*Re-read: Theory §5.4, §5.5.*

**(a)** Let v = σ² with v̂ asymptotic variance 2v²/n. For g(v) = √v, g′(v) = 1/(2√v). So Var(σ̂) ≈ g′(v)² × 2v²/n = (1/(4v)) × 2v²/n = v/(2n) = **σ²/(2n)**.

**(b)** For σ = 2 and n = 50: Var ≈ 4/100 = 0.04, so **SE ≈ 0.2**. The relative standard error of σ̂ is 1/√(2n) = 10%, half that of σ̂² (√(2/n) = 20%).

---

### STAT5-C04 · A confidence interval from the uniform MLE
*Re-read: Theory §5.3, §5.5, §5.11.*

**(a)** P(θ̂ ≤ t) = (t/θ)ⁿ for 0 ≤ t ≤ θ. With t = θ(1 − c/n): P = (1 − c/n)ⁿ → **e^(−c)**. So n(θ − θ̂)/θ converges to an Exponential(1) variable: the error is of order 1/n, much faster than the 1/√n of regular MLEs, and the limit is not normal.

**(b)** Since θ̂/θ has CDF xⁿ on (0, 1), P(θ̂/θ < α^(1/n)) = α. The event θ > θ̂/α^(1/n) is exactly the event θ̂/θ < α^(1/n), and θ ≥ θ̂ always holds. So P(θ̂ ≤ θ ≤ θ̂/α^(1/n)) = 1 − α: the interval **[θ̂, θ̂/α^(1/n)]** has exact coverage 1 − α.

**(c)** α^(1/n) = 0.05^0.01 = 0.9705, so the interval is **[4.70, 4.843]**. With n = 100 the upper limit is only 3% above the maximum.

---

### STAT5-C05 · The likelihood ratio and the t statistic
*Re-read: Theory §5.8.*

**(a)** n ln(1 + t²/(n − 1)) = 10 ln(1 + 6.25/9) = 10 ln 1.694 = 10 × 0.5274 = **5.27**.

**(b)** 5.27 exceeds the χ²₁ 5% critical value 3.841, so the likelihood-ratio test rejects H₀. The t test with 9 degrees of freedom also rejects (|t| = 2.5 > 2.262). The two statistics are a one-to-one function of each other, so they rank samples identically; they differ only in the reference distribution used (exact t versus asymptotic χ²).

---

### STAT5-C06 · A likelihood with two maxima
*Re-read: Theory §5.7.*

**(a)** ℓ(θ) = −ln(1 + (−5 − θ)²) − ln(1 + (5 − θ)²):
- ℓ(0) = −2 ln 26 = **−6.516**.
- ℓ(5) = −ln 101 − ln 1 = **−4.615**; ℓ(−5) = −4.615.
- ℓ(±4.9) ≈ **−4.6053**.

**(b)** The log-likelihood is **bimodal**: it has a **local minimum at θ = 0** (the point halfway between the observations) and two **equal global maxima at θ = ±4.899** (ℓ = −4.605). The MLE is not unique, and θ̂ = 0, the natural "average", is the *worst* point. A numerical optimiser would converge to whichever peak is nearer to its starting value, which is why several starting points should be tried for heavy-tailed models.

---

### STAT5-C07 · Reparametrisation and variance stabilising
*Re-read: Theory §5.5.*

**(a)** I_η = I_λ (dλ/dη)².
- η = ln λ: dλ/dη = λ, so I(η) = (1/λ)λ² = **λ**.
- η = √λ: dλ/dη = 2√λ, so I(η) = (1/λ)(4λ) = **4**.

**(b)** The asymptotic SE of ln λ̂ is 1/√(nλ), which depends on λ (the log of a rate is estimated more precisely for larger rates). The asymptotic SE of √λ̂ is 1/√(4n) = **1/(2√n)**, the same for every λ: for n = 100, **0.05**. This is a **variance-stabilising transformation**: on the √ scale the uncertainty does not depend on the unknown rate, which gives simple intervals and a natural scale for comparing counts.

---

### STAT5-C08 · Misspecified variance standard errors
*Re-read: Theory §5.10.*

**(a)** For normal data κ = 3, so σ⁴(κ − 1)/n = 2σ⁴/n, matching the information-based formula.

**(b)** For exponential data (κ = 9, σ = 1, n = 100): true SE = √(8/100) = **0.283** versus the normal-theory √(2/100) = **0.141**. The correct standard error is **twice** the textbook one. Confidence intervals built from the Gaussian formula would be too narrow by half, a serious understatement of volatility uncertainty for fat-tailed returns. Sandwich standard errors fix this.

---

### STAT5-C09 · A numerical MLE: the Gamma shape
*Re-read: Theory §5.7.*

**(a)** ℓ(α) = −n ln Γ(α) + (α − 1)Σ ln xᵢ − Σxᵢ. Differentiating, ℓ′(α) = −nψ(α) + Σ ln xᵢ = 0, i.e. **ψ(α) = (1/n)Σ ln xᵢ**, with ψ(α) = Γ′(α)/Γ(α).

**(b)** ℓ″(α) = −nψ′(α), so I(α) = ψ′(α) (the trigamma function). The root of ψ(α) = 0.3625 is α̂ = 1.909, and **SE = 1/√(5 × 0.684) = 0.541**. There is no closed form for α̂, so a numerical root-finder (Newton or bisection) is needed; the shape estimate 1.91 ± 0.54 is imprecise with five observations.

---

### STAT5-C10 · Moment matching in exponential families
*Re-read: Theory §5.3.*

For f(x; θ) = h(x) exp(θT(x) − A(θ)), the log-likelihood is ℓ = θΣT(xᵢ) − nA(θ) + const, with score ℓ′ = ΣT(xᵢ) − nA′(θ). Since ∫f = 1 implies E[T(X)] = A′(θ), the score equation is
 **(1/n)ΣT(xᵢ) = E_θ[T(X)]**: the sample mean of T equals its model mean.

Examples: Bernoulli (T = x, mean p, so p̂ = x̄); Poisson (T = x, mean λ, so λ̂ = x̄); normal mean with σ known (T = x, mean μ, so μ̂ = x̄). The MLE equates the model's expected sufficient statistic with its observed value, which is why these MLEs are simply sample means.

---

### STAT5-C11 · MLE minimises a divergence
*Re-read: Theory §5.10.*

**(a)** By the law of large numbers, (1/n)ℓ(θ) = (1/n)Σ ln f(Xᵢ; θ) →ᵖ E₀[ln f(X; θ)] = E₀[ln f₀] − KL(f₀‖f_θ), where f₀ is the true density and KL(f₀‖f_θ) = E₀[ln(f₀/f_θ)] ≥ 0. The first term does not depend on θ, so maximising the likelihood is asymptotically the same as **minimising the Kullback–Leibler divergence** between the truth and the model. If the model is wrong, the MLE converges to the best-fitting member of the model family.

**(b)** For Poisson distributions, KL(λ₀‖λ) = λ₀ ln(λ₀/λ) − λ₀ + λ. So KL(Poisson(3)‖Poisson(4)) = 3 ln(0.75) − 3 + 4 = −0.863 + 1 = **0.137**.

---

### STAT5-C12 · A likelihood ratio for two hypotheses
*Re-read: Theory §5.1.*

**(a)** L(λ) ∝ λ^(Σx) e^(−nλ) = λ¹⁵e^(−5λ). So L(3)/L(4) = (3/4)¹⁵ e^(−15 + 20) = (3/4)¹⁵ e⁵. Its logarithm is 15 ln 0.75 + 5 = −4.315 + 5 = +0.685, so **L(3)/L(4) = e^0.685 = 1.98**, i.e. L(4)/L(3) = 0.504.

**(b)** The data are about **twice as likely under λ = 3 than under λ = 4** (equivalently, λ = 4 has 0.504 times the likelihood of λ = 3). The sample mean is 3, so λ = 3 is the better fit, but the evidence is weak: a ratio of 2 is nowhere near decisive.

---

### STAT5-C13 · A constrained multinomial
*Re-read: Theory §5.3.*

**(a)** ℓ(θ) = (x₁ + x₂) ln θ + x₃ ln(1 − 2θ) = 56 ln θ + 44 ln(1 − 2θ).

**(b)** ℓ′ = 56/θ − 88/(1 − 2θ) = 0 gives 56(1 − 2θ) = 88θ, so θ = 56/200 = **0.28**, i.e. θ̂ = (x₁ + x₂)/(2n). The estimate pools the two categories that share θ. Check: p₃ = 1 − 0.56 = 0.44, matching the observed 44/100 exactly.

---

### STAT5-C14 · The cost of censoring
*Re-read: Theory §5.9.*

**(a)** For an exponential with censoring at c, an observed event contributes ln λ − λt (curvature −1/λ²) and a censored item contributes −λc (no curvature in λ). So the expected information per item is P(event) × 1/λ² = **(1 − e^(−λc))/λ²**.

**(b)** For λ = 1 and c = 2: I = 1 − e^(−2) = **0.8647**. The asymptotic SE is 1/√(100 × 0.8647) = **0.1075**, versus 1/√100 = **0.1** without censoring: about **7.5% larger**, corresponding to the loss of 13.5% of the information. Heavier censoring (smaller c) costs more.

---

### STAT5-C15 · The ratio of two Poisson rates
*Re-read: Theory §5.4, §5.8.*

**(a)** By invariance, ρ̂ = λ̂₁/λ̂₂ = 6/4 = **1.5**.

**(b)** With g(λ₁, λ₂) = λ₁/λ₂, ∂g/∂λ₁ = 1/λ₂ and ∂g/∂λ₂ = −λ₁/λ₂². The samples are independent, so
Var(ρ̂) ≈ Var(λ̂₁)/λ₂² + λ₁² Var(λ̂₂)/λ₂⁴ = (6/20)/16 + 36 × (4/30)/256 = 0.01875 + 0.01875 = 0.0375,
so **SE ≈ 0.194**. The ratio 1.50 ± 0.19 is a ratio of two noisy numbers, and both contribute equally to the uncertainty here.

---

### STAT5-C16 · A Student-t location MLE
*Re-read: Theory §5.10.*

**(a)** At μ = 0 the weights are 4/(3 + xᵢ²): for x = 0, 0.5, −0.5, 10: **1.333, 1.231, 1.231, 0.0388**. The updated location is μ₁ = Σwᵢxᵢ/Σwᵢ = (0 + 0.615 − 0.615 + 0.388)/3.834 = **0.101**.

**(b)** The iteration converges to **μ ≈ 0.115**, whereas the sample mean (the Gaussian MLE) is **2.5**, pulled up by the single outlier 10. The t model recognises 10 as a likely tail event and gives it a weight 34 times smaller than the typical points, so the estimate stays at the centre of the bulk of the data. The heavy-tailed likelihood yields an automatically robust estimator.

---

### STAT5-C17 · The Hill estimator
*Re-read: Theory §5.11.*

**(a)** α̂ = n/Σ ln(xᵢ/u) = 40/10 = **4**.

**(b)** SE = α̂/√n = 4/6.32 = **0.632**, so the 95% Wald interval is 4 ± 1.24 = **(2.76, 5.24)**. A tail index between about 2.8 and 5.2 means a finite variance and a finite fourth moment are plausible but not certain, and the width reflects that only 40 exceedances inform the estimate.

---

### STAT5-C18 · Wald versus likelihood intervals
*Re-read: Theory §5.5, §5.11.*

**(a)** The Wald interval is 3 ± 1.96 × √3 = 3 ± 3.39 = **(−0.39, 6.39)**: its lower limit is negative, which is impossible for a rate.

**(b)** The likelihood-ratio interval **(0.746, 7.779)** respects λ > 0 and is skewed to the right, as the Poisson likelihood is. The exact (Garwood) interval **(0.619, 8.767)** is wider still. So the Wald interval is both asymmetric-blind and invalid at the lower end; the likelihood interval is much better, and the exact interval is the most conservative. For small counts, rates near zero or probabilities near 0 or 1, prefer likelihood-based or exact intervals, or apply the Wald approach on a transformed scale such as ln λ.

