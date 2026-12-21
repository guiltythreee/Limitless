# Statistics · Chapter 2 — Long Problems (54)

**Random Variables: Expectation, Variance, Covariance and MGFs · Limitless Statistics Archive**

Three tiers, 18 problems each:
- **Tier A (warm-up, classics):** one idea, a few steps. Difficulty L2–L3.
- **Tier B (core):** derivations, the famous distributions and puzzles. Difficulty L3–L4.
- **Tier C (challenge):** proofs, sharp bounds and quant applications. Difficulty L4–L5.

**How to use the hint ladder.** Attempt the problem first. If stuck, open *Hint 1* only, try again, then *Hint 2*, then *Hint 3*. Full solutions, each naming the theory section to re-read, are in `chapter-02-problem-solutions.md`. Every numerical answer was checked by code (including simulation where a closed form was involved).

---

## Tier A — Warm-up and classics

### STAT2-A01 · A discrete random variable · L2 · Theory §2.2–2.3
X takes the values 0, 1, 2, 5 with probabilities 0.1, 0.3, 0.4, 0.2.
(a) Find E[X].
(b) Find E[X²], then Var(X) and sd(X).

- *Hint 1:* E[X] = Σ x · p(x).
- *Hint 2:* By LOTUS, E[X²] = Σ x² · p(x); no new distribution is needed.
- *Hint 3:* Var(X) = E[X²] − (E[X])².

### STAT2-A02 · Linear change · L2 · Theory §2.2–2.3
With X as in A01, let Y = 3X − 4. Find E[Y], Var(Y) and sd(Y). Explain which parts of the transformation affect which answer.

- *Hint 1:* Linearity gives E[Y] without recomputing a table.
- *Hint 2:* A shift does not change the variance.
- *Hint 3:* Var(aX) = a² Var(X).

### STAT2-A03 · Dice · L2 · Theory §2.2–2.3
(a) For one fair die, find E and Var.
(b) For the sum of two independent fair dice, find E, Var and sd.
(c) Why can you add the variances in (b) but would not be able to if the second die were always equal to the first?

- *Hint 1:* E[X²] for a die is (1 + 4 + 9 + 16 + 25 + 36)/6.
- *Hint 2:* E[X + Y] = E[X] + E[Y] always; variances add only under a condition.
- *Hint 3:* If the dice are always equal, the sum is 2X.

### STAT2-A04 · The matching problem · L3 · Theory §2.2
Five people each throw a hat into a bin and each takes a hat at random (a uniformly random permutation of 5). Let X be the number of people who get their own hat.
(a) Write X as a sum of indicators.
(b) Find E[X].
(c) Does the answer change with the number of people n? Is independence needed?

- *Hint 1:* Let Iᵢ = 1 if person i gets their own hat.
- *Hint 2:* P(Iᵢ = 1) = 1/5 for each person.
- *Hint 3:* Linearity of expectation never needs independence.

### STAT2-A05 · Binomial · L2 · Theory §2.4
X ~ Binomial(20, 0.3).
(a) Find the mean, variance and sd.
(b) Find P(X = 6).
(c) Find P(X ≥ 1).

- *Hint 1:* Mean np, variance np(1 − p).
- *Hint 2:* P(X = 6) = C(20, 6)(0.3)⁶(0.7)¹⁴.
- *Hint 3:* P(X ≥ 1) = 1 − P(X = 0).

### STAT2-A06 · Poisson · L2 · Theory §2.4
X ~ Poisson(4).
(a) State the mean and variance.
(b) Find P(X = 0).
(c) Find P(X ≤ 2).

- *Hint 1:* For a Poisson, the mean equals the variance equals λ.
- *Hint 2:* P(X = k) = e^(−λ) λᵏ/k!.
- *Hint 3:* P(X ≤ 2) adds the terms for k = 0, 1, 2.

### STAT2-A07 · Uniform · L2 · Theory §2.4
X ~ Uniform(0, 10).
(a) Find the mean and the variance.
(b) Find P(X > 7).
(c) What is the median?

- *Hint 1:* Mean (a + b)/2, variance (b − a)²/12.
- *Hint 2:* The probability of an interval is its length divided by 10.
- *Hint 3:* For a symmetric density the median equals the mean.

### STAT2-A08 · Exponential waiting time · L3 · Theory §2.4
The time between arrivals is Exponential with rate λ = 0.5 per hour.
(a) Find the mean and the standard deviation.
(b) Find P(X > 3).
(c) Given that you have already waited 2 hours, find P(X > 5 | X > 2). What does this show?

- *Hint 1:* Mean 1/λ and sd 1/λ.
- *Hint 2:* P(X > x) = e^(−λx).
- *Hint 3:* P(X > 5 | X > 2) = P(X > 5)/P(X > 2).

### STAT2-A09 · Normal probabilities · L2 · Theory §2.4
Scores are N(100, 15²).
(a) Find P(85 < X < 115).
(b) Find P(X > 130).
(c) Find the 90th percentile.

- *Hint 1:* Standardise: z = (x − μ)/σ.
- *Hint 2:* 85 and 115 are one standard deviation from the mean.
- *Hint 3:* Φ⁻¹(0.90) ≈ 1.2816.

### STAT2-A10 · Linear combination of a normal · L2 · Theory §2.4
X ~ N(10, 4) (variance 4). Let Y = 2X − 3.
(a) State the distribution of Y.
(b) Find P(Y > 21).

- *Hint 1:* A linear function of a normal is normal.
- *Hint 2:* E[Y] = 2 × 10 − 3 and Var(Y) = 2² × 4.
- *Hint 3:* Standardise Y with its own mean and sd.

### STAT2-A11 · Covariance from a table · L3 · Theory §2.5
The joint pmf of (X, Y), each taking values 0 or 1, is P(0, 0) = 0.3, P(0, 1) = 0.2, P(1, 0) = 0.1, P(1, 1) = 0.4.
(a) Find the marginals and E[X], E[Y].
(b) Find E[XY] and Cov(X, Y).
(c) Find Var(X), Var(Y) and the correlation.

- *Hint 1:* Add across rows and down columns to get the marginals.
- *Hint 2:* E[XY] = P(X = 1, Y = 1).
- *Hint 3:* Var of a 0/1 variable is p(1 − p).

### STAT2-A12 · Are they independent? · L3 · Theory §2.5
The joint pmf is P(0, 0) = 0.12, P(0, 1) = 0.28, P(1, 0) = 0.18, P(1, 1) = 0.42.
(a) Compute the marginals.
(b) Check whether the table equals the product of the marginals.
(c) Compute Cov(X, Y).

- *Hint 1:* P(X = 0) = 0.12 + 0.28.
- *Hint 2:* Independence needs P(x, y) = P(x)P(y) in all four cells.
- *Hint 3:* Independent variables have zero covariance.

### STAT2-A13 · Variance of sums and differences · L2 · Theory §2.3, §2.5
Var(X) = 4 and Var(Y) = 9.
(a) If X and Y are independent, find Var(X + Y) and Var(X − Y).
(b) If Cov(X, Y) = −2, find them again.

- *Hint 1:* Var(X ± Y) = Var(X) + Var(Y) ± 2 Cov(X, Y) with the plus for X + Y and the minus for X − Y.
- *Hint 2:* Independence sets Cov = 0.
- *Hint 3:* The sign of the covariance term depends on whether you add or subtract.

### STAT2-A14 · MGF of a Bernoulli · L2 · Theory §2.8
X ~ Bernoulli(0.3).
(a) Write M(t) = E[e^(tX)].
(b) Compute M′(0) and M″(0), and obtain E[X] and Var(X).

- *Hint 1:* X is 1 with probability 0.3 and 0 otherwise.
- *Hint 2:* M(t) = 0.7 + 0.3e^t.
- *Hint 3:* Var = M″(0) − (M′(0))².

### STAT2-A15 · MGF of a Poisson · L3 · Theory §2.8
The MGF of a Poisson(4) variable is M(t) = exp(4(e^t − 1)).
(a) Find M′(t) and M″(t).
(b) Deduce E[X], E[X²] and Var(X).

- *Hint 1:* Use the chain rule: the derivative of exp(g) is g′ exp(g).
- *Hint 2:* At t = 0, e⁰ = 1 and the exponent is 0.
- *Hint 3:* M′(t) = 4e^t · M(t). To get M″(t), differentiate this product with the product rule.

### STAT2-A16 · Markov and Chebyshev · L2 · Theory §2.9
(a) X ≥ 0 has mean 5. Bound P(X ≥ 20).
(b) X has mean 5 and standard deviation 2. Bound P(|X − 5| ≥ 6).

- *Hint 1:* Markov: P(X ≥ a) ≤ E[X]/a.
- *Hint 2:* Chebyshev: P(|X − μ| ≥ t) ≤ σ²/t².
- *Hint 3:* Take a = 20 and t = 6.

### STAT2-A17 · Jensen's inequality in numbers · L3 · Theory §2.2
X equals 1 or 9 with probability ½ each.
(a) Compute E[X] and E[X²], and compare E[X²] with (E[X])².
(b) Compute E[√X] and √E[X], and compare.
(c) State which functions are convex or concave here.

- *Hint 1:* E[X] = 5.
- *Hint 2:* E[√X] = ½(1) + ½(3).
- *Hint 3:* x² is convex; √x is concave.

### STAT2-A18 · Conditional expectation from a table · L3 · Theory §2.6
Use the joint table of A11.
(a) Find E[Y | X = 0] and E[Y | X = 1].
(b) Verify the tower property E[Y] = E[E[Y | X]].

- *Hint 1:* E[Y | X = x] = Σᵧ y P(Y = y | X = x).
- *Hint 2:* P(Y = 1 | X = 0) = P(0, 1)/P(X = 0).
- *Hint 3:* Average the two conditional means with weights P(X = 0) and P(X = 1).

---

## Tier B — Core

### STAT2-B01 · The tail-sum formula · L3 · Theory §2.2
(a) Prove that for a non-negative integer-valued X, E[X] = Σₖ₌₁^∞ P(X ≥ k).
(b) Use it to find the mean of a Geometric(0.25) variable (the number of trials until the first success).
(c) State and use the continuous analogue E[X] = ∫₀^∞ P(X > x) dx to recover E[X] = 1/λ for an Exponential(λ).

- *Hint 1:* Write X = Σₖ₌₁^∞ 1{X ≥ k}.
- *Hint 2:* For a geometric, P(X ≥ k) = (1 − p)^(k−1).
- *Hint 3:* For an exponential, P(X > x) = e^(−λx).

### STAT2-B02 · Variance identity and the binomial variance · L3 · Theory §2.3, §2.5
(a) Prove Var(X) = E[X²] − (E[X])².
(b) Write a Binomial(n, p) variable as a sum of independent indicators and derive its mean and variance.
(c) Check with n = 20, p = 0.3.

- *Hint 1:* Expand (X − μ)² and take expectations term by term.
- *Hint 2:* Each indicator has variance p(1 − p).
- *Hint 3:* Independent variances add.

### STAT2-B03 · Sampling without replacement · L4 · Theory §2.5
An urn has N = 50 balls, K = 20 of them red. Draw n = 10 without replacement; X is the number of red balls.
(a) Find E[X].
(b) Find Var(X) using indicators and the covariance of two draws.
(c) Compare with the binomial variance and explain the finite-population correction.

- *Hint 1:* Each draw is red with probability K/N, by symmetry.
- *Hint 2:* For i ≠ j, Cov(Iᵢ, Iⱼ) = −pq/(N − 1), where p = K/N.
- *Hint 3:* Var(X) = npq + n(n − 1)Cov.

### STAT2-B04 · Variance in the matching problem · L4 · Theory §2.5
Let X be the number of fixed points of a uniformly random permutation of n items.
(a) Compute Var(Iᵢ) and Cov(Iᵢ, Iⱼ) for i ≠ j.
(b) Show Var(X) = 1 for every n ≥ 2.
(c) What does that say about the sd of the number of correct matches for n = 5 and for n = 1000?

- *Hint 1:* P(Iᵢ Iⱼ = 1) = 1/(n(n − 1)).
- *Hint 2:* Cov(Iᵢ, Iⱼ) = 1/(n(n − 1)) − 1/n².
- *Hint 3:* There are n variances and n(n − 1) ordered pairs.

### STAT2-B05 · The coupon collector · L4 · Theory §2.2, §2.4
A die is rolled until every face has appeared at least once.
(a) Show the number of rolls is T = T₁ + … + T₆, where Tᵢ is a geometric waiting time with success probability (7 − i)/6.
(b) Find E[T].
(c) Find Var(T) and sd(T).

- *Hint 1:* After i − 1 faces are collected, each roll gives a new face with probability (6 − (i − 1))/6.
- *Hint 2:* E[Geometric(p)] = 1/p and Var = (1 − p)/p².
- *Hint 3:* The stage times are independent, so variances add.

### STAT2-B06 · Geometric distribution · L3 · Theory §2.4
You roll a fair die until the first 6. Let X be the number of rolls.
(a) Derive E[X] and Var(X) for a Geometric(p) variable and apply p = 1/6.
(b) Find P(X > 12).
(c) Given that 8 rolls have already passed without a 6, find P(X > 20 | X > 8).

- *Hint 1:* P(X > k) = (1 − p)ᵏ.
- *Hint 2:* E[X] = Σ k(1 − p)^(k−1)p, or use the tail-sum formula.
- *Hint 3:* Memorylessness: P(X > 20 | X > 8) = P(X > 12).

### STAT2-B07 · Exponential: moments, memorylessness, minima · L4 · Theory §2.4
(a) Derive E[X] and Var(X) for X ~ Exponential(λ) by integration.
(b) Prove memorylessness.
(c) X₁ ~ Exp(1) and X₂ ~ Exp(2) are independent. Find the distribution and mean of min(X₁, X₂), and P(X₁ < X₂).

- *Hint 1:* ∫₀^∞ x λe^(−λx) dx by parts.
- *Hint 2:* P(min > t) = P(X₁ > t)P(X₂ > t).
- *Hint 3:* The probability that X₁ is first is λ₁/(λ₁ + λ₂).

### STAT2-B08 · Moments of the normal · L3 · Theory §2.7–2.8
Z ~ N(0, 1).
(a) Show E[Z³] = 0 and E[Z⁴] = 3 (any method).
(b) Hence find the kurtosis of a normal distribution.
(c) For X ~ N(0, 2²), find E[X⁴].

- *Hint 1:* Odd moments of a symmetric variable vanish.
- *Hint 2:* By parts, E[Z⁴] = 3E[Z²].
- *Hint 3:* X = 2Z, so X⁴ = 16Z⁴.

### STAT2-B09 · Sums of independent normals · L3 · Theory §2.4
X ~ N(5, 4) and Y ~ N(3, 9) are independent.
(a) Find the distribution of X + Y and P(X + Y > 12).
(b) Find P(X > Y).

- *Hint 1:* Means add and variances add.
- *Hint 2:* X + Y ~ N(8, 13).
- *Hint 3:* X > Y means X − Y > 0, and X − Y ~ N(2, 13).

### STAT2-B10 · Covariance algebra · L3 · Theory §2.5
Var(X) = 1, Var(Y) = 4 and ρ = 0.5.
(a) Find Var(2X − 3Y).
(b) Find Cov(2X − 3Y, X + Y).

- *Hint 1:* Cov(X, Y) = ρσ_Xσ_Y.
- *Hint 2:* Var(aX + bY) = a²Var(X) + b²Var(Y) + 2ab Cov(X, Y).
- *Hint 3:* Expand Cov bilinearly into four terms.

### STAT2-B11 · Uncorrelated but dependent · L3 · Theory §2.5
X ~ Uniform(−1, 1) and Y = X².
(a) Show Cov(X, Y) = 0.
(b) Find E[Y] and Var(Y).
(c) Show that X and Y are not independent.

- *Hint 1:* Cov(X, Y) = E[X³] − E[X]E[X²], and X is symmetric about 0.
- *Hint 2:* E[X²] = ∫x² (1/2) dx and E[X⁴] = ∫x⁴ (1/2) dx on (−1, 1).
- *Hint 3:* Compare P(Y > 0.81) with P(Y > 0.81 | X > 0.95).

### STAT2-B12 · A mixture of regimes · L4 · Theory §2.6–2.7
Daily returns are N(0, 1) with probability 0.8 (calm) and N(0, 9) with probability 0.2 (turbulent), in percent units.
(a) Find the mean and variance of the return.
(b) Find E[X⁴] and the kurtosis of the mixture.
(c) Explain why each regime is normal but the mixture is not.

- *Hint 1:* Total variance = average within + variance of means (the means are equal here).
- *Hint 2:* For N(0, σ²), E[X⁴] = 3σ⁴.
- *Hint 3:* E[X⁴] of the mixture is the weighted average of the regimes' fourth moments.

### STAT2-B13 · A random sum · L4 · Theory §2.6
The number of claims N is Poisson(3), and each claim Xᵢ is independent with mean 2 and variance 1. Let S = X₁ + … + X_N.
(a) Find E[S].
(b) Find Var(S) using the law of total variance.

- *Hint 1:* E[S | N] = N E[X].
- *Hint 2:* Var(S | N) = N Var(X).
- *Hint 3:* Var(S) = E[N]Var(X) + Var(N)(E[X])².

### STAT2-B14 · MGFs and sums · L4 · Theory §2.8
(a) Derive the MGF of Binomial(n, p) from that of a Bernoulli and recover the mean and variance.
(b) X ~ Poisson(2) and Y ~ Poisson(3) are independent. Use MGFs to identify X + Y and find P(X + Y = 3).

- *Hint 1:* The MGF of an independent sum is the product of the MGFs.
- *Hint 2:* exp(2(e^t − 1)) × exp(3(e^t − 1)).
- *Hint 3:* The sum is Poisson(5).

### STAT2-B15 · The normal MGF and the lognormal mean · L4 · Theory §2.4, §2.8
(a) Derive M(t) = exp(μt + σ²t²/2) for X ~ N(μ, σ²) by completing the square.
(b) A log-return is N(0.05, 0.2²). Find the mean and the median of the price relative e^R.
(c) Interpret the gap.

- *Hint 1:* e^(tx) times the normal density can be rewritten as another normal density times a constant.
- *Hint 2:* E[e^R] = M_R(1).
- *Hint 3:* The median of e^R is e^(median of R), which is e^(0.05).

### STAT2-B16 · Jensen and compound growth · L3 · Theory §2.2
An investment returns +50% or −50% with probability ½ each.
(a) Find E[R].
(b) Find E[ln(1 + R)] and the corresponding per-period compound growth rate.
(c) Explain the gap using Jensen's inequality.

- *Hint 1:* E[R] = ½(0.5) + ½(−0.5).
- *Hint 2:* ln 1.5 and ln 0.5.
- *Hint 3:* ln is concave, so E[ln(1 + R)] ≤ ln(1 + E[R]).

### STAT2-B17 · Distribution-free tail bounds · L4 · Theory §2.9
(a) A loss X ≥ 0 has mean 2. Bound P(X ≥ 10).
(b) A daily return has mean 0.05% and standard deviation 1%. Using Chebyshev, bound P(|R − 0.05%| ≥ 3.95%), and using Cantelli bound P(R − 0.05% ≥ 3.95%).
(c) Compare with the normal value P(Z ≥ 3.95).

- *Hint 1:* Markov needs only the mean.
- *Hint 2:* Chebyshev: σ²/t². Cantelli: σ²/(σ² + t²).
- *Hint 3:* Φ(3.95) is very close to 1.

### STAT2-B18 · Two-asset portfolio · L4 · Theory §2.5
Asset A has mean 6% and sd 10%; asset B has mean 10% and sd 20%; the correlation is 0.3.
(a) For a 50/50 portfolio, find the mean, variance and sd.
(b) Find the weight on A that minimises the variance, and the resulting variance, sd and mean.

- *Hint 1:* Mean is the weighted average; variance needs the covariance term.
- *Hint 2:* Cov = ρσ_Aσ_B = 0.006.
- *Hint 3:* w* = (σ_B² − ρσ_Aσ_B)/(σ_A² + σ_B² − 2ρσ_Aσ_B).

---

## Tier C — Challenge

### STAT2-C01 · Jensen's inequality and its consequences · L5 · Theory §2.2
(a) Prove Jensen for a differentiable convex g: E[g(X)] ≥ g(E[X]).
(b) Deduce E[X²] ≥ (E[X])², E[1/X] ≥ 1/E[X] for X > 0, and the AM–GM inequality for two positive numbers.
(c) Check E[1/X] ≥ 1/E[X] for X equal to 1 or 3 with probability ½ each.

- *Hint 1:* A convex function lies above its tangent line at μ = E[X].
- *Hint 2:* Take expectations of g(X) ≥ g(μ) + g′(μ)(X − μ).
- *Hint 3:* For AM–GM, apply Jensen to the concave function ln with equal weights.

### STAT2-C02 · Markov, Chebyshev and Cantelli · L5 · Theory §2.9
(a) Prove Markov's inequality.
(b) Derive Chebyshev from Markov.
(c) Prove Cantelli's one-sided inequality P(X − μ ≥ t) ≤ σ²/(σ² + t²) by considering P(X − μ ≥ t) ≤ E[(X − μ + c)²]/(t + c)² and optimising over c.
(d) For σ = 1 and t = 3, compare with Chebyshev's one-sided use.

- *Hint 1:* a · 1{X ≥ a} ≤ X for X ≥ 0.
- *Hint 2:* Apply Markov to (X − μ)² with threshold t².
- *Hint 3:* Minimise (σ² + c²)/(t + c)² over c; the minimiser is c = σ²/t.

### STAT2-C03 · Correlation is bounded by 1 · L5 · Theory §2.5
(a) Prove |Cov(X, Y)| ≤ σ_Xσ_Y.
(b) Show equality holds exactly when Y is a linear function of X.
(c) Why does this bound make −1/(n − 1) the floor for a common correlation (Chapter 1 problem C06)?

- *Hint 1:* Consider the non-negative quadratic E[(a(X − μ_X) − (Y − μ_Y))²].
- *Hint 2:* A quadratic in a that is never negative has a non-positive discriminant.
- *Hint 3:* Equality means the quadratic has a double root, so the variable inside is 0 almost surely.

### STAT2-C04 · A hierarchical model · L5 · Theory §2.6
Θ ~ N(0, 4) is a hidden "regime level" and, given Θ, X ~ N(Θ, 1).
(a) Find E[X] and Var(X) with the tower property and total variance.
(b) Identify the distribution of X using MGFs or sums of independent normals.
(c) Find P(X > 3).

- *Hint 1:* E[X | Θ] = Θ and Var(X | Θ) = 1.
- *Hint 2:* X = Θ + ε with ε ~ N(0, 1) independent of Θ.
- *Hint 3:* X ~ N(0, 5).

### STAT2-C05 · The best predictor and the bivariate normal · L5 · Theory §2.6
(a) Prove that h(X) = E[Y | X] minimises E[(Y − h(X))²] among all functions h.
(b) For a bivariate normal with μ_X = μ_Y = 0, σ_X = 1, σ_Y = 2 and ρ = 0.6, find E[Y | X = 1.5], Var(Y | X) and P(Y > 4 | X = 1.5).

- *Hint 1:* Write Y − h = (Y − E[Y | X]) + (E[Y | X] − h).
- *Hint 2:* The cross term has expectation 0 by the tower property.
- *Hint 3:* E[Y | X = x] = μ_Y + ρ(σ_Y/σ_X)(x − μ_X) and Var(Y | X) = σ_Y²(1 − ρ²).

### STAT2-C06 · Exponential moments from the MGF · L4 · Theory §2.7–2.8
X ~ Exponential(λ = 2), with M(t) = λ/(λ − t).
(a) Show E[Xᵏ] = k!/λᵏ by expanding M(t) as a power series.
(b) Find E[X³], and the skewness and kurtosis of an exponential.

- *Hint 1:* M(t) = 1/(1 − t/λ) = Σ (t/λ)ᵏ.
- *Hint 2:* The coefficient of tᵏ/k! is E[Xᵏ].
- *Hint 3:* Central moments from raw moments: μ₃ = E[X³] − 3μE[X²] + 2μ³ and so on.

### STAT2-C07 · Lognormal moments and a missing MGF · L5 · Theory §2.4, §2.8
S = e^Z with Z ~ N(0, 1).
(a) Find E[Sᵏ] and Var(S).
(b) Show that E[e^(tS)] = ∞ for every t > 0, so the MGF does not exist on any interval around 0.
(c) What can still be said about the moments?

- *Hint 1:* E[Sᵏ] is the MGF of Z at t = k.
- *Hint 2:* For large s, e^(ts) = exp(t e^z) grows much faster than the normal density decays.
- *Hint 3:* The moments all exist and are finite.

### STAT2-C08 · A proof sketch of the central limit theorem · L5 · Theory §2.8
X₁, …, Xₙ are iid with mean μ and variance σ², and Zₙ = (ΣXᵢ − nμ)/(σ√n).
(a) Let Y = (X − μ)/σ with MGF M_Y. Show the MGF of Zₙ is [M_Y(t/√n)]ⁿ.
(b) Using M_Y(s) = 1 + s²/2 + o(s²), show [M_Y(t/√n)]ⁿ → e^(t²/2).
(c) What does this say about the distribution of Zₙ?

- *Hint 1:* Independence turns the MGF of a sum into a product.
- *Hint 2:* (1 + a/n + o(1/n))ⁿ → eᵃ.
- *Hint 3:* e^(t²/2) is the MGF of N(0, 1).

### STAT2-C09 · Chernoff bounds · L5 · Theory §2.9
(a) For Z ~ N(0, 1) derive P(Z ≥ a) ≤ e^(−a²/2) and evaluate at a = 3, comparing with the exact tail.
(b) For X ~ Poisson(4), derive P(X ≥ 10) ≤ e^(−λ)(eλ/k)ᵏ with k = 10 and compare with the exact value.

- *Hint 1:* P(Z ≥ a) ≤ e^(−sa)M(s) = e^(−sa + s²/2); minimise over s.
- *Hint 2:* For the Poisson, M(s) = exp(λ(e^s − 1)) and the best s is ln(k/λ).
- *Hint 3:* For the exact tail, sum the Poisson pmf from k = 10 upward, or use 1 − P(X ≤ 9).

### STAT2-C10 · A random walk: three ways to bound a tail · L4 · Theory §2.9
S₁₀₀ is the sum of 100 independent ±1 steps with equal probability.
(a) Find E[S₁₀₀] and Var(S₁₀₀).
(b) Bound P(|S₁₀₀| ≥ 20) by Chebyshev.
(c) Approximate it with the normal distribution.
(d) Compute it exactly using the binomial.

- *Hint 1:* Each step has mean 0 and variance 1.
- *Hint 2:* Chebyshev: 100/20².
- *Hint 3:* S = 2B − 100 with B ~ Binomial(100, ½), so |S| ≥ 20 means B ≥ 60 or B ≤ 40.

### STAT2-C11 · The expected maximum of two normals · L5 · Theory §2.10
X and Y are independent N(0, 1).
(a) Show max(X, Y) = (X + Y + |X − Y|)/2.
(b) Find E[max(X, Y)].

- *Hint 1:* Consider the two cases X ≥ Y and X < Y.
- *Hint 2:* X − Y ~ N(0, 2), and E|N(0, s²)| = s√(2/π).
- *Hint 3:* E[X + Y] = 0.

### STAT2-C12 · The normal call payoff · L5 · Theory §2.10
(a) Show E[(X − K)⁺] = σφ(d) + (μ − K)Φ(d) with d = (μ − K)/σ for X ~ N(μ, σ²).
(b) Evaluate for (μ, σ, K) = (0, 1, 0), (0, 1, 1) and (100, 20, 110).

- *Hint 1:* Standardise X = μ + σZ and integrate over z > −d.
- *Hint 2:* ∫ z φ(z) dz = −φ(z).
- *Hint 3:* Split (z + d)φ(z) into zφ(z) and dφ(z), and integrate each over z > −d.

### STAT2-C13 · Expected return versus typical return · L4 · Theory §2.4
A log-return over a year is N(0.05, 0.2²).
(a) Find the expected simple return E[e^R − 1] and the median simple return.
(b) Explain the gap and what happens when the volatility doubles to 0.4.

- *Hint 1:* E[e^R] = e^(μ + σ²/2).
- *Hint 2:* The median of e^R is e^μ.
- *Hint 3:* For σ = 0.4 the gap factor is e^(σ²/2) = e^0.08.

### STAT2-C14 · The St Petersburg paradox · L5 · Theory §2.2, §2.11
A fair coin is tossed until the first head, which occurs on toss k with probability 2⁻ᵏ, and the payoff is 2ᵏ.
(a) Show that the expected payoff is infinite.
(b) If the game is stopped after n tosses (payoff at most 2ⁿ), find the expected payoff.
(c) Find the expected log-payoff and the certainty equivalent, e^(E[ln payoff]).

- *Hint 1:* Each term 2ᵏ · 2⁻ᵏ equals 1.
- *Hint 2:* Truncate the sum at n terms.
- *Hint 3:* Σ k2⁻ᵏ = 2.

### STAT2-C15 · A compound Poisson loss · L5 · Theory §2.6
Claims arrive as N ~ Poisson(5), and each claim X is Exponential with mean 2, independent of N and of the other claims. S is the total loss.
(a) Find E[S] and Var(S).
(b) Show Var(S) = λE[X²] for a compound Poisson, and evaluate it.

- *Hint 1:* Use E[S] = E[N]E[X] and the total-variance formula.
- *Hint 2:* For a Poisson, Var(N) = E[N] = λ.
- *Hint 3:* E[X²] = Var(X) + (E[X])² = 4 + 4 = 8.

### STAT2-C16 · Order statistics of uniforms · L5 · Theory §2.10
U₁, …, Uₙ are iid Uniform(0, 1), with maximum M and minimum m.
(a) Find the CDF of M and E[M].
(b) By symmetry find E[m].
(c) Find Var(M) for n = 5 (the density of M is nxⁿ⁻¹).

- *Hint 1:* P(M ≤ x) = xⁿ.
- *Hint 2:* E[M] = ∫ x · nxⁿ⁻¹ dx = n/(n + 1).
- *Hint 3:* Var(M) = n/((n + 1)²(n + 2)).

### STAT2-C17 · Simulating from a CDF · L4 · Theory §2.10
(a) Prove that if F is a continuous strictly increasing CDF and U ~ Uniform(0, 1), then X = F⁻¹(U) has CDF F.
(b) Show that Y = −ln(U)/λ is Exponential(λ).
(c) For λ = 2, what are E[Y] and Var(Y)?

- *Hint 1:* P(F⁻¹(U) ≤ x) = P(U ≤ F(x)).
- *Hint 2:* For the exponential, F(x) = 1 − e^(−λx), so F⁻¹(u) = −ln(1 − u)/λ, and 1 − U is also uniform.
- *Hint 3:* E[Y] = 1/λ and Var(Y) = 1/λ².

### STAT2-C18 · Sums of exponentials · L5 · Theory §2.8
S = X₁ + X₂ + X₃ where the Xᵢ are iid Exponential(2).
(a) Find the MGF of S and identify its distribution.
(b) Find E[S] and Var(S).
(c) Find P(S > 2) using the Poisson connection: S > 2 exactly when a Poisson process of rate 2 has at most 2 arrivals in [0, 2].

- *Hint 1:* Multiply three copies of λ/(λ − t).
- *Hint 2:* The mean is n/λ and the variance n/λ².
- *Hint 3:* The number of arrivals in [0, 2] is Poisson(4).
