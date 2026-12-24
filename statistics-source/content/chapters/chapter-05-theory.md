# Statistics · Chapter 5 — Maximum Likelihood Estimation

**Limitless Statistics Archive · Part II: Estimation and inference**

Chapter 4 gave you the yardsticks for judging an estimator (bias, variance, MSE, consistency, efficiency). It did not say where good estimators come from. **Maximum likelihood** is the most important recipe: choose the parameter value under which the data you actually saw would have been most probable. Under suitable identifiability, smoothness, interior-parameter and other regularity conditions, maximum-likelihood estimators are often consistent, asymptotically normal and asymptotically efficient. These are large-sample results, not unconditional guarantees: boundary parameters, parameter-dependent support and non-identifiable models can violate the usual conclusions. Under the regular model, standard errors can often be approximated from the curvature of the log-likelihood. It underlies logistic regression, GARCH, survival models and most of modern statistics.

**How to read this chapter.** Sections §5.1 to §5.11 build on each other, and each ends where useful with a **Quant lens**. Every problem and every MCQ solution names the section to re-read (for example "Theory §5.3").

**Conventions.**
- X₁, …, Xₙ is an iid sample from a density (or pmf) f(x; θ) with unknown parameter θ.
- L(θ) is the likelihood, ℓ(θ) = ln L(θ) the log-likelihood, U(θ) = ℓ′(θ) the **score**, and θ̂ the MLE.
- I(θ) is the **Fisher information per observation**; the information in the whole sample is nI(θ).
- "Regular" means the usual smoothness conditions hold (the support does not depend on θ, ℓ is differentiable, and so on). The uniform distribution is the standard non-regular example.

**Why the regularity caveat matters — a boundary MLE.** Let \(X_1,\ldots,X_n\) be iid \(\operatorname{Uniform}(0,\theta)\), with \(\theta>0\). The likelihood is \(L(\theta)=\theta^{-n}\mathbf 1\{\theta\ge X_{(n)}\}\), so it is maximised at the boundary \(\hat\theta=X_{(n)}=\max_i X_i\). Its distribution satisfies \(P(\hat\theta\le x)=(x/\theta)^n\) for \(0\le x\le\theta\). Consequently \(n(\theta-\hat\theta)/\theta\) converges to an \(\operatorname{Exp}(1)\) random variable, not a normal one. The support depends on \(\theta\) and the maximum is a boundary estimate, so the usual regular-model asymptotic normality result does not apply.

---

## 5.1 The likelihood function

**Definition.** Given observed data x = (x₁, …, xₙ), the **likelihood** is the joint density (or pmf) *viewed as a function of the parameter*:
 **L(θ) = f(x₁, …, xₙ; θ) = ∏ f(xᵢ; θ)** (for an iid sample).

**Probability versus likelihood.** Same formula, different question. Probability fixes θ and asks how likely various data are; likelihood fixes the data and asks how plausible various θ are. L(θ) is **not** a probability distribution over θ: it need not integrate to 1, and only *ratios* L(θ₁)/L(θ₂) are meaningful.

**Example (coin).** A coin is tossed 5 times and gives H, T, H, H, T (3 heads). The likelihood of p is L(p) = p³(1 − p)². L(0.5) = 0.03125, L(0.6) = 0.03456, L(0.7) = 0.03087: the data are most plausible near p = 0.6 (problem A01).

**Log-likelihood.** Because products are awkward, work with ℓ(θ) = Σ ln f(xᵢ; θ). The logarithm is increasing, so L and ℓ have the same maximiser, and sums are far easier to differentiate and to handle numerically than products.

**Relative likelihood.** L(θ)/L(θ̂) ∈ (0, 1] says how plausible θ is compared with the best value. Likelihood ratios are the basis of the tests in Chapter 9.

> **Analogy.** A detective compares suspects. The likelihood of each suspect is how well that suspect's story explains the evidence. The MLE is the suspect whose story explains the evidence best; it does not say the suspect is probably guilty (that needs prior information, Chapter 7).

---

## 5.2 The maximum likelihood estimator

**Definition.** The **MLE** θ̂ is the value of θ that maximises L(θ) (equivalently ℓ(θ)).

**Recipe (regular, one-parameter case).**
1. Write the log-likelihood ℓ(θ) = Σ ln f(xᵢ; θ).
2. Differentiate to get the **score** U(θ) = ℓ′(θ) and solve the **score equation** U(θ) = 0.
3. Check it is a maximum (ℓ″(θ̂) < 0), and compare with the boundary of the parameter space.
4. If there is no closed form, maximise numerically (§5.7).

**Reading the score.** U(θ) > 0 means the likelihood is still increasing, so θ should move up; U(θ) < 0 means move down. For the coin data (3 heads in 5) the score is U(p) = 3/p − 2/(1 − p), which equals +2 at p = 0.5 (problem A15).

**Non-regular case.** When the support depends on θ the maximum may sit on a **boundary**, and calculus fails. For Uniform(0, θ) the likelihood is θ⁻ⁿ for θ ≥ max(xᵢ) and 0 otherwise, so it is decreasing in θ over its support and the MLE is θ̂ = max xᵢ (problem A06, B03).

---

## 5.3 MLEs of the standard families

Derivations are one line each (problems B01, B02). Learn the table.

| Model | Log-likelihood (up to constants) | MLE | Notes |
|---|---|---|---|
| Bernoulli(p), x successes in n | x ln p + (n − x) ln(1 − p) | **p̂ = x/n** | unbiased |
| Poisson(λ) | Σxᵢ ln λ − nλ | **λ̂ = X̄** | unbiased |
| Exponential(rate λ) | n ln λ − λΣxᵢ | **λ̂ = 1/X̄** | biased upward: E = nλ/(n − 1) |
| Geometric(p) (trials to first success) | n ln p + Σ(xᵢ − 1) ln(1 − p) | **p̂ = 1/X̄** | |
| Normal(μ, σ²) | −(n/2) ln σ² − Σ(xᵢ − μ)²/(2σ²) | **μ̂ = X̄, σ̂² = SS/n** | σ̂² is biased: E = (n − 1)σ²/n |
| Uniform(0, θ) | −n ln θ, θ ≥ max xᵢ | **θ̂ = max xᵢ** | boundary maximum; biased low |
| Pareto(x_m, α) | n ln α + nα ln x_m − (α + 1)Σ ln xᵢ | **α̂ = n/Σ ln(xᵢ/x_m)** | tail index (Hill estimator) |
| Multinomial(n; p₁…p_k) | Σ xⱼ ln pⱼ | **p̂ⱼ = xⱼ/n** | |

**Observations about the table.**
- For the exponential family the MLE often matches the observed mean to the model mean (Poisson, Bernoulli, normal mean). That is a structural property (problem C10).
- The MLE need not be unbiased; the normal variance MLE divides by n, not n − 1, and Chapter 4 showed that this can even lower the MSE.
- For several independent samples with the same parameter, add the log-likelihoods: pool the counts (problem A16).

---

## 5.4 The invariance property

**If θ̂ is the MLE of θ, then g(θ̂) is the MLE of g(θ)** for any function g (one-to-one or not, with the appropriate definition). This is a major practical advantage over unbiased estimation, where transforming destroys unbiasedness.

**Examples.**
- Poisson: λ̂ = X̄ gives the MLE of P(X = 0) = e^(−λ) as **e^(−X̄)** (problem A08).
- Normal: σ̂ = √(SS/n) is the MLE of σ.
- Bernoulli: the MLE of the odds p/(1 − p) is p̂/(1 − p̂) (problem B07).
- Log-returns N(μ, σ²): the MLE of the expected simple return e^(μ + σ²/2) − 1 is e^(μ̂ + σ̂²/2) − 1 (problem B17).

Invariance gives the *estimate*; to find its *standard error* use the delta method (§5.5).

---

## 5.5 Large-sample properties and Fisher information

**Fisher information.** For one observation define
 **I(θ) = E[(∂ ln f(X; θ)/∂θ)²] = −E[∂² ln f(X; θ)/∂θ²]** (the two forms agree in regular models, problem C01).
It measures how sharply the log-likelihood curves around the truth: the more curvature, the more the data tell you about θ. For n iid observations the information is **nI(θ)**.

| Model | I(θ) | Asymptotic variance of the MLE, 1/(nI) |
|---|---|---|
| Bernoulli(p) | 1/(p(1 − p)) | p(1 − p)/n |
| Poisson(λ) | 1/λ | λ/n |
| Exponential(λ) | 1/λ² | λ²/n |
| Geometric(p) | 1/(p²(1 − p)) | p²(1 − p)/n |
| Normal mean (σ known) | 1/σ² | σ²/n |
| Normal variance (σ² as parameter) | 1/(2σ⁴) | 2σ⁴/n |

**Main theorem (regular models).** As n → ∞:
1. **Consistency:** θ̂ →ᵖ θ.
2. **Asymptotic normality:** **√n(θ̂ − θ) → N(0, 1/I(θ))**, i.e. θ̂ ≈ N(θ, 1/(nI(θ))).
3. **Asymptotic efficiency:** no regular unbiased estimator has asymptotically smaller variance (the Cramér–Rao lower bound 1/(nI(θ)) is attained in the limit; Chapter 6).

**Standard errors.** Estimate 1/√(nI(θ)) by plugging in θ̂. Two common versions:
- **Expected information:** SE = 1/√(nI(θ̂)).
- **Observed information:** SE = 1/√(−ℓ″(θ̂)), based on the actual curvature of the log-likelihood at the maximum.
A **Wald interval** is θ̂ ± 1.96 SE (problem B06). Its quality depends on the parameterisation: intervals for p near 0 or 1 or for a rate near 0 can include impossible values (problem C18).

**Delta method for functions.** For smooth g, g(θ̂) ≈ N(g(θ), g′(θ)²/(nI(θ))). For example the odds estimator p̂/(1 − p̂) has SE ≈ SE(p̂)/(1 − p̂)² (problem B07).

**Reparametrisation of information.** If η = h(θ), then I_η(η) = I_θ(θ)(dθ/dη)². For a Poisson rate, I(λ) = 1/λ. In terms of η = ln λ the information is I(η) = λ, so ln λ̂ has asymptotic SE 1/√(nλ), which depends on λ. In terms of η = √λ it is I(η) = 4, a constant: √λ̂ has asymptotic SE 1/(2√n) whatever λ is. This is the idea of a **variance-stabilising transformation** (problem C07).

**Quant lens.** Standard errors from the likelihood make it possible to say how precisely a volatility, a default rate or a tail index is estimated (§5.11); and the same curvature measure underlies Wald tests of regression coefficients.

---

## 5.6 Finite-sample behaviour

Asymptotic results describe large n. In small samples the MLE can be **biased** and can have MSE larger or smaller than alternatives:
- Normal σ̂² = SS/n: bias −σ²/n; but MSE(SS/n) < MSE(s²) (Chapter 4).
- Exponential rate: λ̂ = 1/X̄ has bias λ/(n − 1); the unbiased version is (n − 1)/ΣXᵢ.
- Uniform: θ̂ = max has bias −θ/(n + 1); (n + 1)M/n is unbiased.

The bias of an MLE is typically O(1/n), small compared with its standard deviation O(1/√n), which is why it matters little for large samples. **The MLE is a good default, not a guarantee of optimality for every n.**

---

## 5.7 Numerical maximum likelihood

When the score equation has no closed form (Gamma shape, Weibull, Student-t degrees of freedom, GARCH), maximise ℓ numerically.

**Newton–Raphson.** From a starting value θ₀, iterate θ_{k+1} = θ_k − ℓ′(θ_k)/ℓ″(θ_k). Near a smooth maximum it converges very quickly (quadratically). For the exponential likelihood with n = 5 and Σxᵢ = 8 starting from λ₀ = 1, the iterates are 0.4, 0.544, 0.6145, 0.6248, 0.625 (the true MLE 5/8; problem B14).

**Fisher scoring** replaces −ℓ″ by its expectation nI(θ); **iteratively reweighted least squares** is scoring for generalised linear models (Chapter 18).

**Pitfalls.**
- **Multiple maxima.** The Cauchy location likelihood can have several local maxima (problem C06); start from several points.
- **Boundary maxima** and flat ridges (identifiability problems).
- **Starting values** matter; use a method-of-moments estimate (Chapter 6) as a start.
- **Scale and constraints:** optimise a transformed parameter (ln σ, logit p) so that the search stays in the valid region.

---

## 5.8 Multi-parameter MLE

For θ = (θ₁, …, θ_k) the score is a vector, the information a k × k **matrix** I(θ), and
 **θ̂ ≈ N(θ, [nI(θ)]⁻¹).**

**Normal (μ, σ²):** I = diag(1/σ², 1/(2σ⁴)). The MLEs X̄ and σ̂² are asymptotically (in fact exactly) independent, with variances σ²/n and 2σ⁴/n (problem B10, B11).

**Profile likelihood.** To focus on one parameter, maximise out the others: ℓ_p(μ) = max_σ² ℓ(μ, σ²). For normal data this gives the exact relation 2[ℓ(μ̂) − ℓ(μ₀)] = n ln(1 + t²/(n − 1)), linking the likelihood ratio to the t-statistic (problem C05).

**Delta method in several parameters:** the SE of g(θ̂) uses the gradient of g and the inverse information matrix (problem C15).

---

## 5.9 Censored and truncated data

Real data are often incomplete. In **survival or default-time** data an observation may be **right-censored**: all we know is that the event had not yet occurred by time c.

For exponential lifetimes with rate λ:
- a fully observed time t contributes the density λe^(−λt) to the likelihood;
- a censored time (survived beyond c) contributes the survival probability e^(−λc).

With d observed events and total exposure T = Σ(all times, censored or not):
 **ℓ(λ) = d ln λ − λT, so λ̂ = d/T**, with SE ≈ λ̂/√d (problems A17, B13).

**Key points.** The MLE uses censored observations through their exposure and only the *events* count toward the information: information is roughly dI instead of nI, so heavy censoring costs precision (problem C14).

**Quant lens.** Default intensities, mortality, time-to-fill models and duration models are estimated this way.

---

## 5.10 Misspecification (quasi-maximum likelihood)

If the assumed model is wrong, the MLE converges to the parameter value that minimises the **Kullback–Leibler divergence** KL(true‖model) (problem C11). Two practical consequences:
- **Gaussian MLE of a mean and variance is still consistent** for the true mean and variance under non-normality: σ̂² →ᵖ σ².
- **But the standard errors can be wrong.** For example the true variance of σ̂² is σ⁴(κ − 1)/n (kurtosis κ), not 2σ⁴/n. For exponential data (κ = 9) the standard error is twice the normal-theory value (problem C08). "Robust" (sandwich) standard errors correct this.

**Student-t likelihood.** Using a heavy-tailed model for returns downweights outliers automatically: the t location MLE is an iteratively reweighted mean with weights wᵢ = (ν + 1)/(ν + (xᵢ − μ)²/σ²) (problem C16).

---

## 5.11 The quant lens, in one page

1. **Volatility.** For zero-mean returns the Gaussian MLE of the variance is the mean of squared returns, σ̂² = (1/n)Σrᵢ². For five returns (1, −2, 0.5, 3, −1.5)% it gives σ̂² = 3.3 and σ̂ = 1.82% with SE about 0.57% (problem B18). Because the estimator is consistent even without normality, "mean squared return" is the workhorse realised variance.
2. **Tail index (Hill estimator).** For Pareto tails above a threshold, α̂ = n/Σ ln(xᵢ/u) is the MLE; with 40 exceedances and Σ ln(xᵢ/u) = 10, α̂ = 4 with SE α̂/√n ≈ 0.63 (problem C17). Tail estimates are intrinsically imprecise because only the exceedances inform them.
3. **Default and event intensities.** Poisson and exponential MLEs (count/exposure) with censoring (§5.9) give intensity estimates and standard errors.
4. **Fat tails.** The MLE under a Student-t model is a robust location/scale estimator; the Gaussian MLE of variance remains consistent but its standard error must be corrected for kurtosis (§5.10).
5. **Models with no closed form** (GARCH, stochastic volatility, regime switching) are fitted by numerical MLE; the Hessian at the optimum gives the standard errors.
6. **Constraints and transformations.** Estimating ln σ and logit p instead of σ and p keeps estimates in the parameter space and improves the accuracy of Wald intervals.
7. **Likelihood-based intervals.** For small counts or rates near zero, intervals from the likelihood ratio are far better than Wald intervals (problem C18).

---

## Formula sheet (Chapter 5)

| Quantity | Formula |
|---|---|
| Likelihood (iid) | L(θ) = ∏ f(xᵢ; θ) |
| Log-likelihood, score | ℓ = Σ ln f(xᵢ; θ); U = ℓ′ |
| Score equation | U(θ̂) = 0, ℓ″(θ̂) < 0 |
| Fisher information | I(θ) = E[(ℓ′₁)²] = −E[ℓ″₁] |
| Asymptotic law | θ̂ ≈ N(θ, 1/(nI(θ))) |
| Observed-information SE | 1/√(−ℓ″(θ̂)) |
| Wald interval | θ̂ ± 1.96 SE |
| Invariance | MLE of g(θ) = g(θ̂) |
| Delta method | Var(g(θ̂)) ≈ g′(θ)²/(nI(θ)) |
| Bernoulli, Poisson, Exp. | x/n; X̄; 1/X̄ |
| Normal | X̄; SS/n |
| Uniform(0, θ) | max xᵢ |
| Pareto tail index | n/Σ ln(xᵢ/x_m) |
| Censored exponential | d/T, SE λ̂/√d |
| Newton step | θ − ℓ′(θ)/ℓ″(θ) |
| Reparametrised information | I_η = I_θ (dθ/dη)² |
| Normal LR vs t | 2[ℓ(μ̂) − ℓ(μ₀)] = n ln(1 + t²/(n − 1)) |

## Tool choice: which approach do I use?

| Situation | Use | Why |
|---|---|---|
| Standard model with closed form | solve the score equation | exact, quick |
| Support depends on θ | inspect the likelihood directly | calculus fails at the boundary |
| Function of a parameter | invariance | the MLE transforms |
| Standard error of the MLE | 1/√(nI(θ̂)) or observed information | large-sample normality |
| Standard error of g(θ̂) | delta method | first-order expansion |
| No closed form | Newton–Raphson / scoring | fast near the maximum |
| Several local maxima | multiple starts; check the likelihood | avoid a local optimum |
| Incomplete (censored) data | add the survival terms | uses partial information |
| Doubtful normality | sandwich standard errors | consistent under misspecification |
| Small count or boundary parameter | likelihood-ratio interval | Wald intervals misbehave |

## Common traps

1. Treating the likelihood as a probability distribution of θ.
2. Forgetting that the normal-variance MLE divides by n, not n − 1.
3. Applying calculus to Uniform(0, θ): the MLE is the sample maximum.
4. Assuming the MLE is unbiased (λ̂ = 1/X̄ and σ̂² are not).
5. Using the asymptotic standard error for a tiny sample or for a parameter at the boundary.
6. Forgetting censored observations (or treating them as events).
7. Taking the first stationary point found by a numerical optimiser without checking for other maxima.
8. Using the normal-theory standard error 2σ⁴/n for σ̂² when returns are fat-tailed.
9. Reporting a Wald interval that includes impossible values (negative rates, probabilities outside [0, 1]).
10. Confusing the information of one observation I(θ) with that of the sample nI(θ).

## Problem map

| Section | Long problems |
|---|---|
| 5.1 Likelihood | A01, A14 |
| 5.2 The MLE | A02, A15, A16 |
| 5.3 Standard families | A03, A04, A05, A06, A07, B01, B02, B03, B12, B16, C13 |
| 5.4 Invariance | A08, B07, B17 |
| 5.5 Fisher information and asymptotics | A09, A10, A11, A12, A13, B04, B05, B06, B08, B09, B10, C01, C02, C03, C07 |
| 5.6 Finite-sample behaviour | A13, B09, B03 |
| 5.7 Numerical MLE | B14, C06, C09 |
| 5.8 Multi-parameter | B11, C05, C15 |
| 5.9 Censored data | A17, A18, B13, C14 |
| 5.10 Misspecification | C08, C11, C12, C16 |
| 5.11 Quant lens | B12, B18, C04, C17, C18 |
