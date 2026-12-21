# Statistics · Chapter 4 — Long Problems (54)

**Point Estimation: Bias, Variance, MSE and Consistency · Limitless Statistics Archive**

Three tiers, 18 problems each:
- **Tier A (warm-up, classics):** one idea, a few steps. Difficulty L2–L3.
- **Tier B (core):** comparisons of estimators, derivations and the famous examples. Difficulty L3–L4.
- **Tier C (challenge):** proofs, shrinkage, Stein's paradox and quant applications. Difficulty L4–L5.

**How to use the hint ladder.** Attempt the problem first. If stuck, open *Hint 1* only, try again, then *Hint 2*, then *Hint 3*. Full solutions, each naming the theory section to re-read, are in `chapter-04-problem-solutions.md`. Every numerical answer was checked by code (including simulation where noted).

**Conventions.** MSE(θ̂) = Var(θ̂) + Bias(θ̂)². "Normal sample" means iid N(μ, σ²). SS = Σ(Xᵢ − X̄)².

---

## Tier A — Warm-up and classics

### STAT4-A01 · Which estimators are unbiased? · L2 · Theory §4.1–4.2
X₁, X₂, X₃ are iid with mean μ and variance σ². Consider three estimators of μ:
T₁ = (X₁ + X₂ + X₃)/3, T₂ = (X₁ + 2X₂)/3, T₃ = (X₁ + X₂)/2 + 1.
(a) Find the bias of each.
(b) Find the variance of T₁ and T₂ and say which unbiased estimator is better.

- *Hint 1:* E[Tᵢ] is a linear combination of μ.
- *Hint 2:* Var(aX₁ + bX₂) = (a² + b²)σ² for independent variables.
- *Hint 3:* T₃ adds the constant 1, so its bias is 1.

### STAT4-A02 · MSE of a biased estimator · L2 · Theory §4.3
μ is estimated by T = X̄ + 2 from n = 25 observations with σ = 5.
(a) Find the bias and the variance of T.
(b) Find its MSE and compare with X̄.

- *Hint 1:* The shift of 2 is the bias.
- *Hint 2:* Var(X̄) = σ²/n.
- *Hint 3:* MSE = variance + bias².

### STAT4-A03 · The MSE decomposition in numbers · L2 · Theory §4.3
An estimator has variance 4 and bias −1.5. Find its MSE and its root mean squared error.

- *Hint 1:* Square the bias.
- *Hint 2:* MSE = 4 + 2.25.
- *Hint 3:* RMSE is the square root of the MSE.

### STAT4-A04 · Which is better? · L2 · Theory §4.3
Estimator A is unbiased with variance 9. Estimator B has bias 1 and variance 4.
(a) Compute both MSEs.
(b) Which would you use, and what do you give up?

- *Hint 1:* For an unbiased estimator MSE = variance.
- *Hint 2:* MSE of B = 4 + 1.
- *Hint 3:* B trades a little bias for much less variance.

### STAT4-A05 · Bias of the divisor-n variance · L2 · Theory §4.2
For a sample of size n = 10 from a population with σ² = 20, the estimator σ̂² = SS/n is used.
(a) Find E[σ̂²] and its bias.
(b) How would you remove the bias?

- *Hint 1:* E[SS] = (n − 1)σ².
- *Hint 2:* Bias = E[σ̂²] − σ².
- *Hint 3:* Multiply by n/(n − 1).

### STAT4-A06 · The sample proportion · L2 · Theory §4.2, §4.6
X ~ Binomial(50, 0.3) and p̂ = X/n.
(a) Show p̂ is unbiased and find its variance and standard error.
(b) What is its MSE?

- *Hint 1:* E[X] = np.
- *Hint 2:* Var(p̂) = p(1 − p)/n.
- *Hint 3:* For an unbiased estimator, MSE = variance.

### STAT4-A07 · MSE and consistency · L2 · Theory §4.4
(a) Find the MSE of X̄ as an estimator of μ.
(b) Use it to show X̄ is consistent.

- *Hint 1:* X̄ is unbiased.
- *Hint 2:* MSE = σ²/n.
- *Hint 3:* σ²/n → 0 as n → ∞.

### STAT4-A08 · Shrinking an estimator · L3 · Theory §4.3, §4.8
X̄ is based on n = 25 observations with σ² = 25, so Var(X̄) = 1. Consider 0.9X̄.
(a) For μ = 10, find the bias, variance and MSE of 0.9X̄ and compare with X̄.
(b) Repeat for μ = 1.

- *Hint 1:* E[0.9X̄] = 0.9μ.
- *Hint 2:* Var(0.9X̄) = 0.81.
- *Hint 3:* The shrinkage helps only when μ is small relative to the standard error.

### STAT4-A09 · The maximum of uniforms · L3 · Theory §4.2, §4.6
X₁, …, X₉ are iid Uniform(0, 10); M is the sample maximum.
(a) Find the bias of M.
(b) Find Var(M) and MSE(M).
(c) Compare with the unbiased estimator (n + 1)M/n, whose variance is θ²/(n(n + 2)).

- *Hint 1:* E[M] = nθ/(n + 1).
- *Hint 2:* Var(M) = θ²n/((n + 1)²(n + 2)).
- *Hint 3:* MSE(M) = Var + bias².

### STAT4-A10 · Relative efficiency · L2 · Theory §4.5
For normal data, Var(median) ≈ (π/2)σ²/n and Var(mean) = σ²/n.
(a) What is the efficiency of the median relative to the mean?
(b) How many observations does the median need to match the precision of the mean based on 100?

- *Hint 1:* Efficiency = Var(mean)/Var(median).
- *Hint 2:* It equals 2/π.
- *Hint 3:* Required n = 100 × π/2.

### STAT4-A11 · Combining two estimates · L3 · Theory §4.5
Two independent unbiased estimators of the same μ have variances 4 and 9.
(a) Find the weight on the first that minimises the variance of the combination, and that minimum variance.
(b) Compare with the equal-weight average.

- *Hint 1:* w* = v₂/(v₁ + v₂).
- *Hint 2:* Var_min = v₁v₂/(v₁ + v₂).
- *Hint 3:* The equal-weight variance is (4 + 9)/4.

### STAT4-A12 · The bias of s · L2 · Theory §4.2
For a normal sample of size 5, E[s] = 0.940σ.
(a) What is the bias of s as an estimator of σ?
(b) Is s consistent?

- *Hint 1:* Bias = (0.940 − 1)σ.
- *Hint 2:* The bias is negative.
- *Hint 3:* s² → σ² in probability, and the square root is continuous.

### STAT4-A13 · How big a sample for a proportion? · L2 · Theory §4.4
To estimate a proportion, how large must n be for the standard error to be at most 0.01 in the worst case?

- *Hint 1:* SE = √(p(1 − p)/n).
- *Hint 2:* Worst case p = 0.5, so p(1 − p) = 0.25.
- *Hint 3:* Solve 0.25/n ≤ 0.0001.

### STAT4-A14 · An estimated standard error · L2 · Theory §4.3
In a sample of n = 250, the estimated proportion is p̂ = 0.4. Estimate the standard error of p̂.

- *Hint 1:* Replace p by p̂ in √(p(1 − p)/n).
- *Hint 2:* 0.4 × 0.6 = 0.24.
- *Hint 3:* √(0.24/250).

### STAT4-A15 · A biased estimate of a variance · L3 · Theory §4.7
p̂ = X/n for X ~ Binomial(n, p). Consider p̂(1 − p̂) as an estimator of p(1 − p).
(a) Show E[p̂(1 − p̂)] = p(1 − p)(1 − 1/n).
(b) For n = 20 and p = 0.5, find the bias.
(c) Give an unbiased version.

- *Hint 1:* E[p̂²] = Var(p̂) + p².
- *Hint 2:* E[p̂(1 − p̂)] = p − p² − p(1 − p)/n.
- *Hint 3:* Multiply by n/(n − 1).

### STAT4-A16 · Estimating μ² · L3 · Theory §4.7
X̄ is the mean of n = 16 observations with σ² = 64.
(a) Show E[X̄²] = μ² + σ²/n and find the bias of X̄² as an estimator of μ².
(b) Give an unbiased estimator of μ².

- *Hint 1:* E[X̄²] = Var(X̄) + (E[X̄])².
- *Hint 2:* The bias is σ²/n = 64/16.
- *Hint 3:* Subtract an unbiased estimate of σ²/n, namely s²/n.

### STAT4-A17 · Mean or median? · L3 · Theory §4.9
For normal data with σ = 15 and n = 100, compare the MSE of the sample mean and of the sample median.

- *Hint 1:* Both are unbiased for the centre.
- *Hint 2:* Var(mean) = 225/100.
- *Hint 3:* Var(median) ≈ (π/2) × 2.25.

### STAT4-A18 · A Poisson rate · L2 · Theory §4.6
X₁, …, X₃₀ are iid Poisson(λ) with λ = 4, and λ̂ = X̄.
(a) Show λ̂ is unbiased and find its variance.
(b) Find its standard error.

- *Hint 1:* E[Xᵢ] = Var(Xᵢ) = λ.
- *Hint 2:* Var(X̄) = λ/n.
- *Hint 3:* SE = √(4/30).

---

## Tier B — Core

### STAT4-B01 · Proof of the MSE decomposition · L3 · Theory §4.3
Prove that MSE(θ̂) = Var(θ̂) + (Bias(θ̂))².

- *Hint 1:* Write θ̂ − θ = (θ̂ − E θ̂) + (E θ̂ − θ).
- *Hint 2:* Square and take expectations.
- *Hint 3:* The cross term has expectation 0 because E[θ̂ − E θ̂] = 0.

### STAT4-B02 · Which divisor for the variance? · L4 · Theory §4.3, §4.6
For a normal sample of size n = 10, consider σ̂²_c = SS/c with c = 9, 10, 11. Using SS/σ² ~ χ²₉:
(a) Find the bias and variance of each in units of σ² and σ⁴.
(b) Find the MSE of each and say which is smallest.

- *Hint 1:* E[SS] = 9σ² and Var(SS) = 2 × 9σ⁴.
- *Hint 2:* MSE = Var(SS)/c² + (E[SS]/c − σ²)².
- *Hint 3:* The smallest MSE is at c = n + 1 = 11.

### STAT4-B03 · A shrunk proportion · L4 · Theory §4.3, §4.6
X ~ Binomial(n = 10, p). Compare p̂ = X/n with p̃ = (X + 1)/(n + 2).
(a) Find the bias and variance of p̃.
(b) Compute MSE(p̂) and MSE(p̃) for p = 0.5 and p = 0.1.
(c) Which is better in each case, and why?

- *Hint 1:* E[p̃] = (np + 1)/(n + 2).
- *Hint 2:* Var(p̃) = np(1 − p)/(n + 2)².
- *Hint 3:* p̃ shrinks toward 0.5, so it is bad when p is near 0 or 1.

### STAT4-B04 · The best multiple of the maximum · L4 · Theory §4.3, §4.6
X₁, …, Xₙ are iid Uniform(0, θ), M is the maximum, and θ̂_c = cM.
(a) Using E[M] = nθ/(n + 1) and E[M²] = nθ²/(n + 2), write MSE(θ̂_c).
(b) For n = 9 and θ = 10, evaluate it for c = 1, c = (n + 1)/n and c = (n + 2)/(n + 1).
(c) Which c minimises the MSE?

- *Hint 1:* MSE = c²E[M²] − 2cθE[M] + θ².
- *Hint 2:* The minimiser is c = θE[M]/E[M²].
- *Hint 3:* That gives c = (n + 2)/(n + 1).

### STAT4-B05 · Pooling two samples · L3 · Theory §4.5
Sample 1 (n₁ = 10) has mean 12 and sample 2 (n₂ = 40) has mean 10; both come from populations with the same mean μ and variance σ².
(a) Find the variances of the two means.
(b) Find the minimum-variance weighted combination and its variance.
(c) Compare with the simple average of the two means.

- *Hint 1:* Var(X̄ᵢ) = σ²/nᵢ.
- *Hint 2:* Weights proportional to 1/variance, i.e. proportional to nᵢ.
- *Hint 3:* The combination equals the mean of all 50 observations.

### STAT4-B06 · Optimal shrinkage · L4 · Theory §4.8
X̄ has mean μ and variance v. Consider cX̄.
(a) Write MSE(cX̄) and find the c that minimises it.
(b) For μ = 1 and v = 1, find c* and the minimum MSE, and compare with X̄.

- *Hint 1:* MSE = c²v + (c − 1)²μ².
- *Hint 2:* Differentiate with respect to c.
- *Hint 3:* c* = μ²/(μ² + v).

### STAT4-B07 · Unbiased but inconsistent · L3 · Theory §4.4
T = X₁ is used to estimate μ from a sample of size n.
(a) Show T is unbiased.
(b) Show T is not consistent.
(c) Contrast with X̄.

- *Hint 1:* E[X₁] = μ.
- *Hint 2:* Var(T) = σ² for every n.
- *Hint 3:* P(|X₁ − μ| > ε) does not depend on n.

### STAT4-B08 · MSE → 0 implies consistency · L3 · Theory §4.4
(a) Prove that if MSE(θ̂ₙ) → 0 then θ̂ₙ is consistent.
(b) For a normal sample, MSE(s²) = 2σ⁴/(n − 1). Bound P(|s²− σ²| > 0.5σ²) for n = 101.

- *Hint 1:* Apply Markov's inequality to (θ̂ − θ)².
- *Hint 2:* P(|θ̂ − θ| > ε) ≤ MSE/ε².
- *Hint 3:* 2σ⁴/(100 × 0.25σ⁴).

### STAT4-B09 · A biased estimate of a probability · L4 · Theory §4.7
X₁, …, X₁₀ are iid Poisson(λ) with λ = 2, and we want e^(−λ) = P(X = 0).
(a) Find E[e^(−X̄)] using the fact that ΣXᵢ ~ Poisson(nλ), and the bias.
(b) Show (1 − 1/n)^(ΣXᵢ) is unbiased.

- *Hint 1:* E[e^(−T/n)] with T ~ Poisson(nλ) equals exp(nλ(e^(−1/n) − 1)).
- *Hint 2:* Evaluate with n = 10 and λ = 2.
- *Hint 3:* For (b) use the Poisson MGF at s = ln(1 − 1/n).

### STAT4-B10 · Estimating an exponential rate · L4 · Theory §4.7
X₁, …, Xₙ are iid Exponential with rate λ. X̄ is unbiased for 1/λ.
(a) Show that 1/X̄ is biased upward for λ, with E[1/X̄] = nλ/(n − 1), using ΣXᵢ ~ Gamma(n, λ).
(b) For n = 10 and λ = 2, find the bias and the unbiased fix.

- *Hint 1:* E[1/ΣXᵢ] = λ/(n − 1) for a Gamma(n, rate λ).
- *Hint 2:* E[1/X̄] = n E[1/ΣXᵢ].
- *Hint 3:* The unbiased version is (n − 1)/ΣXᵢ.

### STAT4-B11 · The price of using the median · L3 · Theory §4.5
For normal data the median has efficiency 2/π relative to the mean. A study needs the mean's standard error to equal 1.5 with σ = 15.
(a) What n does the mean need?
(b) What n does the median need for the same standard error?

- *Hint 1:* SE = σ/√n.
- *Hint 2:* Median needs π/2 times as many observations.
- *Hint 3:* n = 100 for the mean.

### STAT4-B12 · A contaminated normal · L4 · Theory §4.9
Observations are N(0, 1) with probability 0.95 and N(0, 25) with probability 0.05.
(a) Find the variance of one observation and hence Var(X̄) × n.
(b) The median's asymptotic variance is 1/(4n f(0)²), with f(0) = 0.95φ(0) + 0.05φ(0)/5. Find it.
(c) Which estimator of the centre is better and by how much?

- *Hint 1:* Mixture variance 0.95(1) + 0.05(25).
- *Hint 2:* φ(0) = 0.3989.
- *Hint 3:* Efficiency of the median relative to the mean is (mean variance)/(median variance).

### STAT4-B13 · Known versus unknown mean · L3 · Theory §4.6
For a normal sample of size n = 10, compare the variance estimator σ̂² = (1/n)Σ(Xᵢ − μ)² (μ known) with s².
(a) Show σ̂² is unbiased and has Var = 2σ⁴/n.
(b) Compare with Var(s²) = 2σ⁴/(n − 1).

- *Hint 1:* Σ(Xᵢ − μ)²/σ² ~ χ²_n.
- *Hint 2:* Var(χ²_n) = 2n.
- *Hint 3:* Knowing μ gains one degree of freedom.

### STAT4-B14 · Method of moments for the uniform · L4 · Theory §4.5, §4.6
X₁, …, Xₙ are iid Uniform(0, θ). The method of moments gives θ̂ = 2X̄.
(a) Show it is unbiased and find its variance.
(b) Compare with the unbiased max-based estimator, for n = 10.

- *Hint 1:* E[X̄] = θ/2 and Var(X) = θ²/12.
- *Hint 2:* Var(2X̄) = θ²/(3n).
- *Hint 3:* The max-based variance is θ²/(n(n + 2)).

### STAT4-B15 · The bias of a Sharpe ratio · L4 · Theory §4.7
A normal sample of size n = 10 has X̄ ~ N(μ, σ²/n) independent of s. The Sharpe estimator is X̄/s.
(a) Show E[X̄/s] = μ E[1/s].
(b) Using E[1/s] = (1/σ)√((n − 1)/2) Γ((n − 2)/2)/Γ((n − 1)/2) = 1.0942/σ for n = 10, find the bias factor.
(c) A simulation gave a mean of 1.096 for true Sharpe 1. Interpret.

- *Hint 1:* Independence gives E[X̄/s] = E[X̄]E[1/s].
- *Hint 2:* 1/s is convex in s, so Jensen predicts E[1/s] > 1/E[s].
- *Hint 3:* The estimator is biased by about 9%.

### STAT4-B16 · The bias of a sample correlation · L4 · Theory §4.7
For bivariate normal data, E[r] ≈ ρ[1 − (1 − ρ²)/(2n)].
(a) Compute the approximate bias for ρ = 0.8, n = 10.
(b) A simulation of 60 000 samples gave a mean r of 0.783. Compare.

- *Hint 1:* (1 − ρ²) = 0.36.
- *Hint 2:* Divide by 2n = 20.
- *Hint 3:* Multiply by ρ.

### STAT4-B17 · Sample size for a target MSE · L3 · Theory §4.3
X̄ estimates μ with σ = 12. What n gives (a) MSE ≤ 1, and (b) root MSE at most 0.5?

- *Hint 1:* MSE = σ²/n for X̄.
- *Hint 2:* n ≥ σ²/target MSE.
- *Hint 3:* Root MSE 0.5 means MSE 0.25.

### STAT4-B18 · How well can a mean return be estimated? · L3 · Theory §4.11
Monthly returns have volatility 4%, and you have 5 years (n = 60) of data.
(a) Find the standard error of the average monthly return.
(b) Annualise it (× 12).
(c) Compare with a typical expected return of 8% per year.

- *Hint 1:* SE = σ/√n.
- *Hint 2:* Means scale with time, so the SE of the annual mean is 12 × SE.
- *Hint 3:* The annual SE is about 6%.

---

## Tier C — Challenge

### STAT4-C01 · Optimal weights for independent estimators · L4 · Theory §4.5
θ̂₁ and θ̂₂ are independent unbiased estimators with variances v₁ and v₂.
(a) Show that wθ̂₁ + (1 − w)θ̂₂ is unbiased for every w.
(b) Find the w minimising the variance, and the minimum variance.
(c) Show 1/Var_min = 1/v₁ + 1/v₂.

- *Hint 1:* Var = w²v₁ + (1 − w)²v₂.
- *Hint 2:* Differentiate.
- *Hint 3:* w* = v₂/(v₁ + v₂).

### STAT4-C02 · The gain from optimal shrinkage · L5 · Theory §4.8
Let v = Var(X̄) and μ the true mean. With c* = μ²/(μ² + v):
(a) Show MSE(c*X̄) = c* v.
(b) Show it is below v for every finite μ, and find the limits of MSE as μ → 0 and as μ → ∞.
(c) Why is c* not directly usable?

- *Hint 1:* Substitute c* into c²v + (c − 1)²μ².
- *Hint 2:* c* = μ²/(μ² + v) and 1 − c* = v/(μ² + v).
- *Hint 3:* c* depends on the unknown μ.

### STAT4-C03 · Stein's paradox · L5 · Theory §4.8
X ~ N(θ, I_p) with p = 10 and the James–Stein estimator θ̂ = (1 − (p − 2)/‖X‖²)X. Its total risk is p − (p − 2)²E[1/‖X‖²].
(a) The risk of X itself is p. Compute the JS risk at θ = 0, where ‖X‖² ~ χ²_p and E[1/χ²_p] = 1/(p − 2).
(b) A simulation gave JS risks 5.98 (‖θ‖ = 3) and 8.48 (‖θ‖ = 6). Interpret.
(c) Why is this a "paradox"?

- *Hint 1:* At θ = 0, E[1/‖X‖²] = 1/8.
- *Hint 2:* Risk = 10 − 64/8.
- *Hint 3:* The improvement fades as ‖θ‖ grows but never reverses for p ≥ 3.

### STAT4-C04 · Bias of an exponential of the mean · L4 · Theory §4.7
X̄ ~ N(μ, σ²/n). We estimate e^μ by e^(X̄).
(a) Show E[e^(X̄)] = e^(μ + σ²/(2n)).
(b) Find the bias factor for n = 25 and σ = 1, and the unbiased correction.

- *Hint 1:* Use the normal MGF at t = 1.
- *Hint 2:* The factor is e^(σ²/(2n)).
- *Hint 3:* Multiply by e^(−σ²/(2n)).

### STAT4-C05 · The MSE-optimal variance divisor · L5 · Theory §4.3, §4.6
For a normal sample, SS/σ² ~ χ²_{n−1}. Let σ̂²_c = SS/c.
(a) Show MSE(σ̂²_c)/σ⁴ = [2(n − 1) + (n − 1 − c)²]/c².
(b) Show the minimum is at c = n + 1, with value 2/(n + 1).
(c) Compare with the MSE of s² (c = n − 1), 2/(n − 1).

- *Hint 1:* E[SS/c] = (n − 1)σ²/c and Var(SS/c) = 2(n − 1)σ⁴/c².
- *Hint 2:* Differentiate with respect to c, or complete the square.
- *Hint 3:* At c = n + 1, the numerator is 2(n − 1) + 4 = 2(n + 1).

### STAT4-C06 · Pooling variance estimates · L4 · Theory §4.5
Two independent normal samples of sizes n₁ = 10 and n₂ = 20 share a common σ². Their sample variances s₁², s₂² are unbiased for σ² with Var(sᵢ²) = 2σ⁴/(nᵢ − 1).
(a) Find the weights of the minimum-variance combination.
(b) Show it is the pooled variance.

- *Hint 1:* Weights ∝ 1/Var(sᵢ²) ∝ (nᵢ − 1).
- *Hint 2:* 9 and 19.
- *Hint 3:* The result is [(n₁ − 1)s₁² + (n₂ − 1)s₂²]/(n₁ + n₂ − 2).

### STAT4-C07 · Rao–Blackwell in action · L5 · Theory §4.10
X₁, …, Xₙ are iid Poisson(λ), n = 10, λ = 2, and the target is e^(−λ).
(a) T = 1{X₁ = 0} is unbiased. Find its variance.
(b) Condition on S = ΣXᵢ: show E[T | S] = (1 − 1/n)^S, and compute its variance.
(c) What is the reduction?

- *Hint 1:* Var(T) = e^(−λ)(1 − e^(−λ)).
- *Hint 2:* Given S, X₁ ~ Binomial(S, 1/n), so P(X₁ = 0 | S) = (1 − 1/n)^S.
- *Hint 3:* Var((1 − 1/n)^S) = exp(nλ((1 − 1/n)² − 1)) − e^(−2λ).

### STAT4-C08 · A first look at the delta method · L4 · Theory §4.7
X̄ is the mean of n = 25 observations with σ = 0.2, estimating μ = 0.05. We use e^(X̄) for e^μ.
(a) Using Var(g(X̄)) ≈ g′(μ)² Var(X̄), approximate its standard error.
(b) Compare with the exact bias factor from C04.

- *Hint 1:* g′(μ) = e^μ.
- *Hint 2:* Var(X̄) = 0.04/25.
- *Hint 3:* SE ≈ e^μ σ/√n.

### STAT4-C09 · Where does shrinking a proportion pay? · L4 · Theory §4.3, §4.8
X ~ Binomial(10, p). Compare MSE(p̂) = p(1 − p)/10 with MSE(p̃), where p̃ = (X + 1)/12.
(a) Show MSE(p̃) = [10p(1 − p) + (1 − 2p)²]/144.
(b) Find the values of p where the two are equal, and the range where p̃ wins.

- *Hint 1:* Bias = (1 − 2p)/12 and Var = 10p(1 − p)/144.
- *Hint 2:* Set MSE(p̃) = MSE(p̂) and solve the quadratic in p.
- *Hint 3:* The roots are about 0.138 and 0.862.

### STAT4-C10 · Efficiency of the trimmed mean · L4 · Theory §4.9
For normal data and n = 100, a simulation of 200 000 samples gave Var(X̄) = 0.01001 and Var(10%-trimmed mean) = 0.01061 (times σ² = 1).
(a) Find the efficiency of the trimmed mean.
(b) Why might one still prefer it?

- *Hint 1:* Efficiency = Var(mean)/Var(trimmed).
- *Hint 2:* It is about 0.94.
- *Hint 3:* Consider contaminated data.

### STAT4-C11 · A silly unbiased estimator · L5 · Theory §4.2, §4.3
X ~ Poisson(λ), a single observation. The target is e^(−2λ).
(a) Show (−1)^X is unbiased for e^(−2λ).
(b) For λ = 1 compute its MSE.
(c) Compare with the biased estimator e^(−2X), whose MSE at λ = 1 is 0.279.

- *Hint 1:* E[(−1)^X] = Σ(−λ)ᵏe^(−λ)/k! = e^(−λ)e^(−λ).
- *Hint 2:* (−1)^X takes only the values ±1, so (−1)^(2X) = 1 and MSE = 1 − (e^(−2λ))².
- *Hint 3:* At λ = 1, MSE = 1 − e^(−4).

### STAT4-C12 · Effective sample size of exponential weights · L4 · Theory §4.11
An exponentially weighted mean uses weights wₖ = (1 − λ)λᵏ (k = 0, 1, 2, …) on iid observations with variance σ².
(a) Show its variance is σ²(1 − λ)/(1 + λ).
(b) Find the effective window n_eff = (1 + λ)/(1 − λ) for λ = 0.94 and λ = 0.97.

- *Hint 1:* Var = σ²Σwₖ².
- *Hint 2:* Σwₖ² = (1 − λ)²/(1 − λ²).
- *Hint 3:* n_eff = σ²/Var.

### STAT4-C13 · Window length as a bias–variance choice · L5 · Theory §4.11
The true mean drifts linearly: μₜ = μ₀ + βt, with β = 0.01 and noise sd σ = 1. We estimate the current mean by the average of the last n observations.
(a) Show the bias is −β(n − 1)/2 and the variance σ²/n.
(b) Write MSE(n) and find the minimising n numerically.

- *Hint 1:* The average of t = −(n − 1), …, 0 is −(n − 1)/2.
- *Hint 2:* MSE = β²(n − 1)²/4 + σ²/n.
- *Hint 3:* The optimum is near n ≈ 27.

### STAT4-C14 · The winner's curse · L4 · Theory §4.11
You compute sample Sharpe ratios for K = 50 assets with no true edge from n = 60 months of data. The estimates are roughly independent N(0, 1/60) in monthly units.
(a) The expected maximum of 50 standard normals is about 2.25. Find the expected best monthly Sharpe estimate.
(b) Annualise by √12.
(c) Interpret.

- *Hint 1:* The sd of each estimate is 1/√60.
- *Hint 2:* E[max] ≈ 2.25 × 1/√60.
- *Hint 3:* Multiply by √12 to annualise.

### STAT4-C15 · Shrinking a variance estimate · L4 · Theory §4.8
A normal sample of n = 20 has true σ² = 1. The sample variance has MSE = 2/19. A shrinkage estimator is w s² + (1 − w)σ₀² with target σ₀² = 1.2 and w = 0.5.
(a) Find its bias, variance and MSE.
(b) Compare with s².

- *Hint 1:* E = 0.5 × 1 + 0.5 × 1.2.
- *Hint 2:* Var = 0.25 × 2/19.
- *Hint 3:* MSE = Var + bias².

### STAT4-C16 · The midrange for uniform data · L5 · Theory §4.9
X₁, …, X₁₀ are iid Uniform(−1, 1), so the centre is 0. A simulation of 400 000 samples gave Var(X̄) = 0.0334 and Var(midrange) = 0.01523.
(a) Compare with the theoretical values a²/(3n) and 2a²/((n + 1)(n + 2)).
(b) Interpret the efficiency, and the lesson for estimator choice.

- *Hint 1:* a = 1 and n = 10.
- *Hint 2:* 1/30 and 2/132.
- *Hint 3:* The midrange uses only the extremes, which are the most informative for bounded data.

### STAT4-C17 · Consistent but with exploding MSE · L5 · Theory §4.4
Define Tₙ = X̄ₙ with probability 1 − 1/n, and Tₙ = n with probability 1/n (independently of the data).
(a) Show Tₙ is consistent for μ.
(b) Show MSE(Tₙ) → ∞.
(c) What does this say about "MSE → 0"?

- *Hint 1:* P(|Tₙ − μ| > ε) ≤ P(|X̄ₙ − μ| > ε) + 1/n.
- *Hint 2:* MSE ≥ (1/n)(n − μ)².
- *Hint 3:* MSE → 0 is sufficient for consistency but not necessary.

### STAT4-C18 · The curse of too many assets · L4 · Theory §4.8, §4.11
(a) How many years of data are needed to estimate an annual mean to a standard error of 2% when annual volatility is 15%?
(b) A covariance matrix of N = 100 assets is estimated from T = 60 monthly observations. What is the maximum rank of the sample covariance matrix, and what does this imply?

- *Hint 1:* SE = σ/√T, so T = (σ/SE)².
- *Hint 2:* The sample covariance has rank at most T − 1.
- *Hint 3:* A singular matrix cannot be inverted for portfolio optimisation.
