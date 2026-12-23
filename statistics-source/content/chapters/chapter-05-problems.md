# Statistics · Chapter 5 — Long Problems (54)

**Maximum Likelihood Estimation · Limitless Statistics Archive**

Three tiers, 18 problems each:
- **Tier A (warm-up, classics):** one idea, a few steps. Difficulty L2–L3.
- **Tier B (core):** derivations, information and standard errors, censoring, numerical MLE. Difficulty L3–L4.
- **Tier C (challenge):** theory, non-regular and misspecified models, and quant applications. Difficulty L4–L5.

**How to use the hint ladder.** Attempt the problem first. If stuck, open *Hint 1* only, try again, then *Hint 2*, then *Hint 3*. Full solutions, each naming the theory section to re-read, are in `chapter-05-problem-solutions.md`. Every numerical answer was checked by code.

**Conventions.** ℓ is the log-likelihood, U = ℓ′ the score, I(θ) the Fisher information per observation, and nI(θ) the information in a sample of size n.

---

## Tier A — Warm-up and classics

### STAT5-A01 · The likelihood of a coin · L2 · Theory §5.1
A coin is tossed 5 times and shows heads, tails, heads, heads, tails.
(a) Write the likelihood L(p).
(b) Evaluate it at p = 0.5, 0.6 and 0.7. Which value of p do the data favour?

- *Hint 1:* The tosses are independent, so multiply.
- *Hint 2:* Three heads and two tails give p³(1 − p)².
- *Hint 3:* Compare the three numbers.

### STAT5-A02 · Binomial MLE · L2 · Theory §5.2–5.3
x = 12 successes are observed in n = 40 independent trials.
(a) Write the log-likelihood and solve the score equation.
(b) Verify that the stationary point is a maximum.

- *Hint 1:* ℓ(p) = x ln p + (n − x) ln(1 − p).
- *Hint 2:* U(p) = x/p − (n − x)/(1 − p).
- *Hint 3:* ℓ″(p) = −x/p² − (n − x)/(1 − p)² < 0.

### STAT5-A03 · Poisson MLE · L2 · Theory §5.3
The counts 2, 5, 3, 4, 1 are an iid Poisson(λ) sample.
(a) Find the MLE.
(b) Evaluate the log-likelihood at the MLE.

- *Hint 1:* λ̂ = X̄.
- *Hint 2:* ℓ(λ) = Σ(xᵢ ln λ − λ − ln xᵢ!).
- *Hint 3:* Σ ln xᵢ! = ln 2 + ln 120 + ln 6 + ln 24 + ln 1.

### STAT5-A04 · Exponential MLE · L2 · Theory §5.3–5.4
Waiting times 2.1, 0.5, 1.7, 3.2, 0.5 are iid exponential with rate λ.
(a) Find the MLE of λ.
(b) Find the MLE of the mean waiting time 1/λ.

- *Hint 1:* λ̂ = 1/X̄.
- *Hint 2:* X̄ = 8.0/5.
- *Hint 3:* By invariance, the MLE of 1/λ is 1/λ̂.

### STAT5-A05 · Normal MLE · L2 · Theory §5.3
The data 4, 6, 7, 9, 9 are iid N(μ, σ²).
(a) Find the MLEs of μ and σ².
(b) Compare σ̂² with the sample variance s².

- *Hint 1:* μ̂ = X̄.
- *Hint 2:* σ̂² = SS/n, with SS = Σ(xᵢ − x̄)².
- *Hint 3:* s² = SS/(n − 1).

### STAT5-A06 · Uniform MLE · L3 · Theory §5.2–5.3
The data 3.2, 1.1, 4.7, 2.9 are iid Uniform(0, θ).
(a) Find the MLE of θ and say why setting the derivative to zero does not work.
(b) Is the MLE biased? In which direction?

- *Hint 1:* L(θ) = θ⁻ⁿ for θ ≥ max xᵢ, and 0 otherwise.
- *Hint 2:* L is decreasing on its support.
- *Hint 3:* E[max] = nθ/(n + 1) < θ.

### STAT5-A07 · Geometric MLE · L2 · Theory §5.3
Numbers of trials until the first success are 3, 1, 4, 2 (iid geometric with success probability p). Find the MLE.

- *Hint 1:* ℓ(p) = n ln p + Σ(xᵢ − 1) ln(1 − p).
- *Hint 2:* Solve n/p = Σ(xᵢ − 1)/(1 − p).
- *Hint 3:* p̂ = 1/X̄.

### STAT5-A08 · Invariance · L2 · Theory §5.4
(a) A Poisson sample has λ̂ = 3. Find the MLE of P(X = 0) and of P(X ≥ 1).
(b) A normal sample has σ̂² = 3.6. Find the MLE of σ.

- *Hint 1:* The MLE of g(λ) is g(λ̂).
- *Hint 2:* P(X = 0) = e^(−λ).
- *Hint 3:* σ̂ = √3.6.

### STAT5-A09 · Bernoulli information · L3 · Theory §5.5
(a) Show I(p) = 1/(p(1 − p)) for a Bernoulli observation and evaluate it at p = 0.3.
(b) For n = 100 find the asymptotic standard error of p̂.

- *Hint 1:* ℓ₁(p) = x ln p + (1 − x) ln(1 − p).
- *Hint 2:* −E[ℓ₁″] = E[X]/p² + E[1 − X]/(1 − p)² = 1/p + 1/(1 − p).
- *Hint 3:* SE = 1/√(nI(p)).

### STAT5-A10 · Poisson information · L2 · Theory §5.5
For a Poisson sample of size n = 50 with λ = 4, find I(λ) and the asymptotic standard error of λ̂.

- *Hint 1:* I(λ) = 1/λ.
- *Hint 2:* nI = 50/4.
- *Hint 3:* SE = √(λ/n).

### STAT5-A11 · Exponential information · L2 · Theory §5.5
For an exponential sample of size n = 100 with rate λ = 2, find I(λ) and the asymptotic standard error of λ̂.

- *Hint 1:* ℓ₁ = ln λ − λx, so ℓ₁″ = −1/λ².
- *Hint 2:* I(λ) = 1/λ².
- *Hint 3:* SE = λ/√n.

### STAT5-A12 · Normal mean information · L2 · Theory §5.5
For a normal sample with σ = 10 known and n = 25, find I(μ) and the standard error of μ̂ = X̄.

- *Hint 1:* ℓ₁ = −(x − μ)²/(2σ²) + const.
- *Hint 2:* I(μ) = 1/σ².
- *Hint 3:* SE = σ/√n.

### STAT5-A13 · Bias of the variance MLE · L2 · Theory §5.6
For a normal sample of size n = 10 and σ² = 20, find E[σ̂²] and the bias of σ̂² = SS/n.

- *Hint 1:* E[SS] = (n − 1)σ².
- *Hint 2:* E[σ̂²] = 0.9 × 20.
- *Hint 3:* The bias is −σ²/n.

### STAT5-A14 · Relative likelihood · L2 · Theory §5.1
For the coin data of A01, compute L(0.6)/L(0.5) and the difference ℓ(0.6) − ℓ(0.5). Interpret.

- *Hint 1:* Use the values 0.03456 and 0.03125.
- *Hint 2:* The ratio is about 1.106.
- *Hint 3:* Only ratios of likelihoods are meaningful.

### STAT5-A15 · The score · L3 · Theory §5.2
For the coin data (3 heads in 5 tosses) the score is U(p) = 3/p − 2/(1 − p).
(a) Evaluate U at p = 0.5, 0.6 and 0.7.
(b) What does the sign of U tell you?

- *Hint 1:* U(0.5) = 6 − 4.
- *Hint 2:* U(0.6) = 5 − 5.
- *Hint 3:* Positive means the likelihood is still rising.

### STAT5-A16 · Pooling experiments · L3 · Theory §5.3
Two independent binomial experiments share the same p: 3 successes in 10 trials and 9 in 20.
(a) Write the combined log-likelihood.
(b) Find the MLE of p.

- *Hint 1:* Add the two log-likelihoods.
- *Hint 2:* ℓ(p) = (3 + 9) ln p + (7 + 11) ln(1 − p) + const.
- *Hint 3:* p̂ = 12/30.

### STAT5-A17 · A censored exponential · L3 · Theory §5.9
Six items are observed. Four fail at times 1, 2, 3 and 4; two are still working at the end of the study at time 5 (censored). Lifetimes are exponential with rate λ.
(a) Write the log-likelihood.
(b) Find the MLE of λ.

- *Hint 1:* Failures contribute ln λ − λt; censored items contribute −λ × 5.
- *Hint 2:* ℓ(λ) = 4 ln λ − λT with T the total time on test.
- *Hint 3:* T = 1 + 2 + 3 + 4 + 5 + 5 = 20 and λ̂ = d/T.

### STAT5-A18 · A rate with exposure · L3 · Theory §5.9
12 events occur over 40 units of exposure (for example 40 years). Events follow a Poisson process with rate λ per unit.
(a) Find the MLE of λ.
(b) Find its standard error.

- *Hint 1:* The count is Poisson(λ × 40).
- *Hint 2:* λ̂ = 12/40.
- *Hint 3:* Var(λ̂) = λ/40, estimated by λ̂/40.

---

## Tier B — Core

### STAT5-B01 · Deriving the normal MLEs · L3 · Theory §5.3
For an iid N(μ, σ²) sample:
(a) Write the log-likelihood.
(b) Find the MLEs of μ and σ².
(c) Show that σ̂² is biased and find its bias.

- *Hint 1:* ℓ = −(n/2) ln(2πσ²) − Σ(xᵢ − μ)²/(2σ²).
- *Hint 2:* ∂ℓ/∂μ = 0 gives μ̂ = X̄; then ∂ℓ/∂σ² = 0.
- *Hint 3:* E[SS] = (n − 1)σ².

### STAT5-B02 · Exponential and Poisson MLEs · L3 · Theory §5.3
(a) Derive the MLE of the exponential rate and verify it is a maximum.
(b) Derive the MLE of the Poisson mean and verify it is a maximum.

- *Hint 1:* ℓ(λ) = n ln λ − λΣxᵢ.
- *Hint 2:* ℓ(λ) = Σxᵢ ln λ − nλ + const.
- *Hint 3:* Check ℓ″ < 0.

### STAT5-B03 · The uniform MLE in detail · L4 · Theory §5.3, §5.6
X₁, …, X₉ are iid Uniform(0, 10).
(a) Derive the MLE of θ and its bias.
(b) Compare its MSE with that of the unbiased estimator (n + 1)M/n (Chapter 4).

- *Hint 1:* MSE(M) = Var(M) + bias², with E[M] = nθ/(n + 1).
- *Hint 2:* Var(M) = θ²n/((n + 1)²(n + 2)).
- *Hint 3:* The unbiased estimator has variance θ²/(n(n + 2)).

### STAT5-B04 · Two forms of Fisher information · L3 · Theory §5.5
For a Bernoulli(p) observation, compute I(p) both as E[(ℓ′)²] and as −E[ℓ″] and check that they agree.

- *Hint 1:* ℓ′ = x/p − (1 − x)/(1 − p).
- *Hint 2:* E[(ℓ′)²] = Var(ℓ′) since E[ℓ′] = 0.
- *Hint 3:* Both give 1/(p(1 − p)).

### STAT5-B05 · Asymptotic normality for the Poisson · L3 · Theory §5.5
n = 100 Poisson(3) observations are taken, and λ̂ = X̄.
(a) State the approximate distribution of λ̂.
(b) Find P(|λ̂ − 3| > 0.5).

- *Hint 1:* λ̂ ≈ N(λ, λ/n).
- *Hint 2:* SE = √(3/100) = 0.1732.
- *Hint 3:* 0.5/0.1732 = 2.887.

### STAT5-B06 · A Wald interval · L3 · Theory §5.5
In n = 100 trials there are 45 successes.
(a) Find p̂ and its estimated standard error.
(b) Give the 95% Wald confidence interval.

- *Hint 1:* SE = √(p̂(1 − p̂)/n).
- *Hint 2:* SE ≈ 0.0497.
- *Hint 3:* p̂ ± 1.96 SE.

### STAT5-B07 · Odds and the delta method · L4 · Theory §5.4–5.5
With p̂ = 0.45 and n = 100:
(a) Find the MLE of the odds θ = p/(1 − p).
(b) Use the delta method to find its standard error.

- *Hint 1:* By invariance, θ̂ = p̂/(1 − p̂).
- *Hint 2:* dθ/dp = 1/(1 − p)².
- *Hint 3:* SE(θ̂) ≈ SE(p̂)/(1 − p̂)².

### STAT5-B08 · Geometric information · L4 · Theory §5.5
A geometric sample (number of trials) of size n = 50 gives p̂ = 0.4.
(a) Show I(p) = 1/(p²(1 − p)).
(b) Find the estimated standard error of p̂.

- *Hint 1:* ℓ₁ = ln p + (x − 1) ln(1 − p).
- *Hint 2:* −ℓ₁″ = 1/p² + (x − 1)/(1 − p)², and E[X] = 1/p.
- *Hint 3:* SE = √(p̂²(1 − p̂)/n).

### STAT5-B09 · The bias of the exponential MLE · L4 · Theory §5.6
For an exponential sample of size n = 10, λ̂ = 1/X̄.
(a) Using ΣXᵢ ~ Gamma(n, λ), show E[λ̂] = nλ/(n − 1).
(b) Find the relative bias for n = 10 and the unbiased correction.

- *Hint 1:* E[1/ΣXᵢ] = λ/(n − 1).
- *Hint 2:* λ̂ = n/ΣXᵢ.
- *Hint 3:* The correction is (n − 1)/n × λ̂.

### STAT5-B10 · Information for the normal variance · L4 · Theory §5.5, §5.8
For a normal sample with μ known, the log-likelihood in terms of v = σ² is ℓ₁(v) = −½ ln(2πv) − (x − μ)²/(2v).
(a) Show I(v) = 1/(2v²).
(b) Compare the asymptotic variance of v̂ with the exact variance of SS/n for n = 50.

- *Hint 1:* −E[ℓ₁″] = −1/(2v²) + E[(x − μ)²]/v³.
- *Hint 2:* The asymptotic variance is 1/(nI) = 2v²/n.
- *Hint 3:* The exact Var(SS/n) = 2(n − 1)σ⁴/n².

### STAT5-B11 · A two-parameter information matrix · L4 · Theory §5.8
For the normal model with parameters (μ, σ²):
(a) Show that the information matrix per observation is diag(1/σ², 1/(2σ⁴)).
(b) State the asymptotic covariance of (μ̂, σ̂²) and interpret the zero off-diagonal.

- *Hint 1:* The mixed second derivative has expectation zero.
- *Hint 2:* Invert a diagonal matrix.
- *Hint 3:* Zero covariance means μ̂ and σ̂² are asymptotically independent.

### STAT5-B12 · The tail-index MLE · L4 · Theory §5.3, §5.11
Observations above the threshold x_m = 1 are 1.5, 2, 3, 1.2 and 4, assumed Pareto with density αx_m^α/x^(α+1).
(a) Derive α̂ = n/Σ ln(xᵢ/x_m).
(b) Evaluate it and its standard error α̂/√n.

- *Hint 1:* ℓ = n ln α + nα ln x_m − (α + 1)Σ ln xᵢ.
- *Hint 2:* Set the derivative n/α − Σ ln(xᵢ/x_m) = 0.
- *Hint 3:* Σ ln xᵢ = 3.766.

### STAT5-B13 · A censored exponential in detail · L4 · Theory §5.9
d = 4 events are observed over a total time on test T = 20 (exponential rate λ).
(a) Derive λ̂ = d/T and its asymptotic standard error.
(b) Give a 95% Wald interval.

- *Hint 1:* ℓ = d ln λ − λT, so ℓ″ = −d/λ².
- *Hint 2:* SE = λ̂/√d.
- *Hint 3:* λ̂ = 0.2, SE = 0.1.

### STAT5-B14 · Newton–Raphson · L4 · Theory §5.7
The exponential log-likelihood with n = 5 and Σxᵢ = 8 is ℓ(λ) = 5 ln λ − 8λ.
(a) Write the Newton step.
(b) Starting from λ₀ = 1, compute two iterations and compare with the exact MLE.

- *Hint 1:* ℓ′ = 5/λ − 8 and ℓ″ = −5/λ².
- *Hint 2:* λ₁ = λ₀ − ℓ′/ℓ″.
- *Hint 3:* The exact answer is 5/8.

### STAT5-B15 · A likelihood interval · L4 · Theory §5.1, §5.5
A normal sample with σ = 10 known has n = 25.
(a) Show L(μ)/L(μ̂) = exp(−n(μ − x̄)²/(2σ²)).
(b) Find the relative likelihood at μ = x̄ + 4, and the half-width of the interval where it is at least e^(−1.92) ≈ 0.147.

- *Hint 1:* Σ(xᵢ − μ)² = Σ(xᵢ − x̄)² + n(x̄ − μ)².
- *Hint 2:* At μ = x̄ + 4: exp(−25 × 16/200).
- *Hint 3:* The cutoff e^(−1.92) corresponds to ±1.96σ/√n.

### STAT5-B16 · The multinomial · L3 · Theory §5.3
Counts of three categories are 20, 30 and 50 out of n = 100.
(a) Find the MLEs of the probabilities.
(b) Find the standard error of p̂₁.

- *Hint 1:* p̂ⱼ = xⱼ/n.
- *Hint 2:* Marginally x₁ is binomial.
- *Hint 3:* SE = √(p̂₁(1 − p̂₁)/n).

### STAT5-B17 · Invariance for returns · L3 · Theory §5.4, §5.11
Annual log-returns are iid N(μ, σ²) and the MLEs are μ̂ = 0.05 and σ̂² = 0.04.
(a) Find the MLE of the expected simple return e^(μ + σ²/2) − 1.
(b) Find the MLE of the median simple return.

- *Hint 1:* By invariance substitute the MLEs.
- *Hint 2:* e^(0.05 + 0.02) − 1.
- *Hint 3:* The median is e^μ − 1.

### STAT5-B18 · Volatility by maximum likelihood · L3 · Theory §5.11
Daily returns (in %) are 1, −2, 0.5, 3, −1.5, assumed iid N(0, σ²).
(a) Find the MLE of σ² and of σ.
(b) Find approximate standard errors of σ̂² (≈ σ̂²√(2/n)) and of σ̂ (≈ σ̂/√(2n)).

- *Hint 1:* σ̂² = (1/n)Σrᵢ².
- *Hint 2:* Σrᵢ² = 16.5.
- *Hint 3:* Use the information 1/(2σ⁴).

---

## Tier C — Challenge

### STAT5-C01 · The information identity · L5 · Theory §5.5
For a regular model, prove E[∂ ln f/∂θ] = 0 and E[(∂ ln f/∂θ)²] = −E[∂² ln f/∂θ²].

- *Hint 1:* ∫ f dx = 1; differentiate under the integral sign.
- *Hint 2:* ∂ ln f/∂θ × f = ∂f/∂θ.
- *Hint 3:* Differentiate ∫(∂ ln f/∂θ) f dx = 0 once more.

### STAT5-C02 · The Cramér–Rao bound for the Poisson · L5 · Theory §5.5
(a) State the bound Var(θ̃) ≥ 1/(nI(θ)) for unbiased estimators.
(b) Show that X̄ attains it for a Poisson sample.
(c) What does "efficient" mean here?

- *Hint 1:* For the Poisson I(λ) = 1/λ.
- *Hint 2:* Var(X̄) = λ/n.
- *Hint 3:* An estimator is efficient if it attains the bound.

### STAT5-C03 · The standard error of σ̂ · L4 · Theory §5.4, §5.5
For a normal sample (μ known), σ̂² has asymptotic variance 2σ⁴/n. Use the delta method for σ̂ = √(σ̂²).
(a) Show Var(σ̂) ≈ σ²/(2n).
(b) Evaluate for σ = 2 and n = 50.

- *Hint 1:* g(v) = √v has g′(v) = 1/(2√v).
- *Hint 2:* Var ≈ g′(v)² × 2v²/n.
- *Hint 3:* σ²/(2n) = 4/100.

### STAT5-C04 · A confidence interval from the uniform MLE · L5 · Theory §5.3, §5.5, §5.11
X₁, …, Xₙ are iid Uniform(0, θ) and θ̂ = max xᵢ.
(a) Show P(θ̂ ≤ θ(1 − c/n)) = (1 − c/n)ⁿ → e^(−c): the MLE converges at rate 1/n, not 1/√n, and is not asymptotically normal.
(b) Show [θ̂, θ̂/α^(1/n)] is a (1 − α) confidence interval.
(c) Evaluate for n = 100, θ̂ = 4.7, α = 0.05.

- *Hint 1:* P(θ̂ ≤ t) = (t/θ)ⁿ.
- *Hint 2:* P(θ̂/θ < α^(1/n)) = α.
- *Hint 3:* 4.7/0.05^(0.01).

### STAT5-C05 · The likelihood ratio and the t statistic · L5 · Theory §5.8
For a normal sample with both parameters unknown, the profile log-likelihood ratio for H₀: μ = μ₀ is 2[ℓ(μ̂, σ̂²) − ℓ(μ₀, σ̂₀²)] = n ln(1 + t²/(n − 1)), where t = (x̄ − μ₀)/(s/√n).
(a) Evaluate for n = 10 and t = 2.5.
(b) Compare with the χ²₁ 5% critical value 3.841 and with the t-test.

- *Hint 1:* ln(1 + 6.25/9).
- *Hint 2:* n ln(1.694) = 10 × 0.527.
- *Hint 3:* The two tests agree here (t₉ critical value 2.262).

### STAT5-C06 · A likelihood with two maxima · L4 · Theory §5.7
Two observations x = (−5, 5) come from a Cauchy location model with density 1/(π(1 + (x − θ)²)), so ℓ(θ) = −Σ ln(1 + (xᵢ − θ)²) + const.
(a) Evaluate ℓ at θ = −5, 0 and 5, and at θ = ±4.9.
(b) Describe the shape and the MLE.

- *Hint 1:* ℓ(0) = −2 ln 26.
- *Hint 2:* ℓ(5) = −ln 1 − ln 101.
- *Hint 3:* The maxima are at ±4.899 with equal height.

### STAT5-C07 · Reparametrisation and variance stabilising · L5 · Theory §5.5
For a Poisson rate, I(λ) = 1/λ.
(a) Find the information for η = ln λ and for η = √λ.
(b) State the asymptotic standard errors of ln λ̂ and √λ̂, and evaluate the second for n = 100.

- *Hint 1:* I_η = I_λ (dλ/dη)².
- *Hint 2:* For η = √λ, dλ/dη = 2η = 2√λ.
- *Hint 3:* I(√λ) = (1/λ) × 4λ = 4.

### STAT5-C08 · Misspecified variance standard errors · L4 · Theory §5.10
The Gaussian MLE σ̂² is used on data with kurtosis κ. Its true asymptotic variance is σ⁴(κ − 1)/n.
(a) For normal data (κ = 3) check against 2σ⁴/n.
(b) For exponential data (κ = 9) and n = 100 (σ = 1), compare the true standard error with the normal-theory one.

- *Hint 1:* κ − 1 = 2 for the normal.
- *Hint 2:* √(8/100) versus √(2/100).
- *Hint 3:* The ratio is 2.

### STAT5-C09 · A numerical MLE: the Gamma shape · L5 · Theory §5.7
Data 0.8, 1.9, 2.6, 0.5, 3.1 come from a Gamma(α, scale 1) distribution, f(x) = x^(α−1)e^(−x)/Γ(α).
(a) Show the score equation is ψ(α) = mean of ln xᵢ, with ψ the digamma function.
(b) The mean of ln xᵢ is 0.3625 and the solution is α̂ = 1.909. Find the standard error 1/√(nψ′(α̂)) given ψ′(1.909) = 0.684.

- *Hint 1:* ℓ = −n ln Γ(α) + (α − 1)Σ ln xᵢ − Σxᵢ.
- *Hint 2:* I(α) = ψ′(α).
- *Hint 3:* SE = 1/√(5 × 0.684).

### STAT5-C10 · Moment matching in exponential families · L5 · Theory §5.3
For the Bernoulli, Poisson and normal-mean models, show that the MLE solves "model mean = sample mean". Why does this follow from the score equation for a one-parameter exponential family f(x; θ) = h(x) exp(θT(x) − A(θ))?

- *Hint 1:* ℓ′ = ΣT(xᵢ) − nA′(θ).
- *Hint 2:* E[T(X)] = A′(θ).
- *Hint 3:* The score equation says the sample mean of T equals its model mean.

### STAT5-C11 · MLE minimises a divergence · L5 · Theory §5.10
(a) Show that (1/n)ℓ(θ) → E[ln f(X; θ)] and that maximising this is the same as minimising KL(f₀‖f_θ) = E₀[ln(f₀/f_θ)].
(b) Compute KL(Poisson(3)‖Poisson(4)).

- *Hint 1:* E₀[ln f₀] does not depend on θ.
- *Hint 2:* KL = λ₀ ln(λ₀/λ) − λ₀ + λ for Poisson.
- *Hint 3:* 3 ln(3/4) − 3 + 4.

### STAT5-C12 · A likelihood ratio for two hypotheses · L4 · Theory §5.1
A Poisson sample of size n = 5 has Σxᵢ = 15. Compare λ = 3 with λ = 4.
(a) Compute L(3)/L(4).
(b) Interpret.

- *Hint 1:* L(λ) ∝ λ^(Σx) e^(−nλ).
- *Hint 2:* L(3)/L(4) = (3/4)^15 e^(5).
- *Hint 3:* The log of the ratio is +0.685, so L(3)/L(4) ≈ 1.98.

### STAT5-C13 · A constrained multinomial · L4 · Theory §5.3
Genotype counts (30, 26, 44) out of n = 100 have probabilities (θ, θ, 1 − 2θ).
(a) Write the log-likelihood.
(b) Find the MLE of θ.

- *Hint 1:* ℓ = (x₁ + x₂) ln θ + x₃ ln(1 − 2θ).
- *Hint 2:* Set 56/θ − 2 × 44/(1 − 2θ) = 0.
- *Hint 3:* θ̂ = (x₁ + x₂)/(2n).

### STAT5-C14 · The cost of censoring · L5 · Theory §5.9
Lifetimes are exponential with λ = 1, observed up to a censoring time c = 2, so each item gives an event with probability 1 − e^(−λc).
(a) Show that the expected information per item is (1 − e^(−λc))/λ².
(b) Compare the asymptotic SE of λ̂ for n = 100 with the uncensored case.

- *Hint 1:* Only events carry information about λ beyond exposure; I = P(event)/λ².
- *Hint 2:* 1 − e^(−2) = 0.8647.
- *Hint 3:* SE = 1/√(nI).

### STAT5-C15 · The ratio of two Poisson rates · L5 · Theory §5.4, §5.8
Sample 1 has n₁ = 20 counts with mean 6; sample 2 has n₂ = 30 counts with mean 4. The target is the ratio ρ = λ₁/λ₂.
(a) Find its MLE.
(b) Use the delta method with Var(λ̂ᵢ) = λᵢ/nᵢ to find the standard error.

- *Hint 1:* By invariance, ρ̂ = 6/4.
- *Hint 2:* Var(ρ̂) ≈ Var(λ̂₁)/λ₂² + λ₁² Var(λ̂₂)/λ₂⁴.
- *Hint 3:* Each term is 0.01875.

### STAT5-C16 · A Student-t location MLE · L5 · Theory §5.10
Data 0, 0.5, −0.5, 10 are modelled with a Student-t location model (ν = 3, scale 1). The MLE satisfies μ = Σwᵢxᵢ/Σwᵢ with wᵢ = (ν + 1)/(ν + (xᵢ − μ)²).
(a) Starting from μ = 0, compute the first iteration.
(b) The iteration converges to μ ≈ 0.1153. Compare with the sample mean 2.5 and explain.

- *Hint 1:* The weights are 4/(3 + (xᵢ − 0)²).
- *Hint 2:* The outlier 10 gets weight 4/103 = 0.039.
- *Hint 3:* The normal MLE (the mean) is dragged by the outlier.

### STAT5-C17 · The Hill estimator · L4 · Theory §5.11
Forty daily losses exceed a threshold u, and Σ ln(xᵢ/u) = 10.0.
(a) Find the MLE of the Pareto tail index α.
(b) Find its standard error and a 95% Wald interval.

- *Hint 1:* α̂ = n/Σ ln(xᵢ/u).
- *Hint 2:* SE = α̂/√n.
- *Hint 3:* α̂ = 4.

### STAT5-C18 · Wald versus likelihood intervals · L5 · Theory §5.5, §5.11
A single Poisson count is x = 3 (n = 1).
(a) Compute the 95% Wald interval λ̂ ± 1.96√λ̂.
(b) The likelihood-ratio interval contains λ with 2[ℓ(λ̂) − ℓ(λ)] = 2[3 ln(3/λ) − 3 + λ] ≤ 3.841. Its endpoints are 0.746 and 7.779. The exact interval is (0.619, 8.767). Compare the three.

- *Hint 1:* 1.96√3 = 3.39.
- *Hint 2:* The Wald lower limit is negative.
- *Hint 3:* The likelihood interval respects the constraint λ > 0 and the skew of the Poisson.
