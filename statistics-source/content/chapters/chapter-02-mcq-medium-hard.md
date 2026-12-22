# Statistics · Chapter 2 — Medium MCQs (50)

**Random Variables: Expectation, Variance, Covariance and MGFs · Limitless Statistics Archive**

Level L3: multi-step calculations and applications of the chapter's tools.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### M001 · L3 · Expectation from a pmf · Theory §2.2

X takes the values 0, 2, 5 with probabilities 0.3, p, 0.2. What is E[X]?

- A. 2.33
- B. 2.0
- C. 7
- D. 1.0

**Answer: B**

**Why B is correct.** p = 1 − 0.3 − 0.2 = 0.5, so E[X] = 0(0.3) + 2(0.5) + 5(0.2) = 2.0.

**Why the others are wrong.**
- **A. 2.33:** That is the unweighted average of 0, 2 and 5, ignoring the probabilities.
- **C. 7:** That is the sum of the values, not a weighted average.
- **D. 1.0:** That is 2 × 0.5 alone; the contribution 5 × 0.2 = 1 is missing.

### M002 · L3 · Variance from a pmf · Theory §2.3

With the distribution of the previous question (mean 2.0), what is Var(X)?

- A. 7
- B. 11
- C. 1.73
- D. 3

**Answer: D**

**Why D is correct.** E[X²] = 0 + 0.5(4) + 0.2(25) = 7, so Var = 7 − 2² = 3.

**Why the others are wrong.**
- **A. 7:** That is E[X²], the second moment, not the variance.
- **B. 11:** That adds the squared mean instead of subtracting it.
- **C. 1.73:** That is the standard deviation √3, not the variance.

### M003 · L3 · Variance of a linear map · Theory §2.3

Var(X) = 3. What is Var(1 − 2X)?

- A. 13
- B. 12
- C. 6
- D. 9

**Answer: B**

**Why B is correct.** Var(a + bX) = b²Var(X) = (−2)² × 3 = 12; the constant and the sign do not matter.

**Why the others are wrong.**
- **A. 13:** That adds the constant 1 to the variance.
- **C. 6:** That multiplies by 2 instead of squaring the factor.
- **D. 9:** That squares the variance.

### M004 · L3 · Indicators · Theory §2.2

12 people each have a birthday in one of 12 equally likely months, independently. What is the expected number of months in which nobody has a birthday?

- A. 4.22
- B. 1.00
- C. 11.0
- D. 0.35

**Answer: A**

**Why A is correct.** Each month is empty with probability (11/12)¹² ≈ 0.352, and by linearity the expected count is 12 × 0.352 ≈ 4.22.

**Why the others are wrong.**
- **B. 1.00:** That is the expected number of people per month, not the number of empty months.
- **C. 11.0:** That is 12 − 1, with no basis in the calculation.
- **D. 0.35:** That is the probability that one particular month is empty.

### M005 · L3 · Sampling without replacement · Theory §2.5

Five cards are dealt from a standard deck of 52. What is the expected number of hearts?

- A. 0.25
- B. 2.5
- C. 0.38
- D. 1.25

**Answer: D**

**Why D is correct.** Each card is a heart with probability 13/52 = 1/4, so E = 5 × 1/4 = 1.25 by linearity.

**Why the others are wrong.**
- **A. 0.25:** That is the probability that one card is a heart, not the expected count.
- **B. 2.5:** That treats half the deck as hearts.
- **C. 0.38:** That uses 5/13 instead of 5 × 13/52.

### M006 · L3 · Binomial tail · Theory §2.4

X ~ Binomial(5, 0.4). What is P(X ≥ 4)?

- A. 0.0870
- B. 0.0768
- C. 0.2304
- D. 0.9130

**Answer: A**

**Why A is correct.** P(X = 4) = 5(0.4)⁴(0.6) = 0.0768 and P(X = 5) = 0.4⁵ = 0.0102, so P(X ≥ 4) = 0.0870.

**Why the others are wrong.**
- **B. 0.0768:** That is P(X = 4) only; P(X = 5) = 0.0102 must be added.
- **C. 0.2304:** That is P(X = 3), not the upper tail.
- **D. 0.9130:** That is the complement, P(X ≤ 3).

### M007 · L3 · Poisson at least one · Theory §2.4

X ~ Poisson(2). What is P(X ≥ 1)?

- A. 0.1353
- B. 0.2707
- C. 0.8647
- D. 0.5000

**Answer: C**

**Why C is correct.** P(X ≥ 1) = 1 − P(X = 0) = 1 − e⁻² ≈ 0.8647.

**Why the others are wrong.**
- **A. 0.1353:** That is P(X = 0), the complement.
- **B. 0.2707:** That is P(X = 1) = 2e⁻².
- **D. 0.5000:** There is no reason for the probability to be 1/2.

### M008 · L3 · Conditional uniform · Theory §2.4

X ~ Uniform(0, 10). What is P(X > 7 | X > 4)?

- A. 0.6
- B. 0.5
- C. 0.75
- D. 0.3

**Answer: B**

**Why B is correct.** Given X > 4, X is uniform on (4, 10), so P(X > 7) = 3/6 = 0.5.

**Why the others are wrong.**
- **A. 0.6:** That is P(X > 4), the conditioning event itself.
- **C. 0.75:** That has no basis; the favourable length is 3 out of 6.
- **D. 0.3:** That is the unconditional P(X > 7); the condition X > 4 shrinks the sample space.

### M009 · L3 · Memoryless wait · Theory §2.4

A waiting time is exponential with rate 0.2 per minute. Given that you have already waited 5 minutes, what is the probability that the total wait exceeds 15 minutes?

- A. 0.0498
- B. 0.0183
- C. 0.1353
- D. 0.3679

**Answer: C**

**Why C is correct.** By memorylessness the extra wait must exceed 10 minutes: e^(−0.2 × 10) = e⁻² ≈ 0.1353.

**Why the others are wrong.**
- **A. 0.0498:** That is P(X > 15) = e⁻³, which ignores the information that 5 minutes have already passed.
- **B. 0.0183:** That is e⁻⁴, with no basis in the problem.
- **D. 0.3679:** That is P(X > 5).

### M010 · L3 · Normal tail · Theory §2.4

X ~ N(70, 10²). What is P(X > 85)?

- A. 0.0228
- B. 0.9332
- C. 0.0668
- D. 0.1587

**Answer: C**

**Why C is correct.** z = (85 − 70)/10 = 1.5 and P(Z > 1.5) = 0.0668.

**Why the others are wrong.**
- **A. 0.0228:** That is the tail beyond 2 sd, 90.
- **B. 0.9332:** That is the complement, P(X ≤ 85).
- **D. 0.1587:** That is the tail beyond 1 sd, 80.

### M011 · L3 · Normal percentile · Theory §2.4

X ~ N(50, 4²). What is the 95th percentile?

- A. 76.3
- B. 54.0
- C. 56.6
- D. 58.0

**Answer: C**

**Why C is correct.** x = μ + 1.645σ = 50 + 1.645 × 4 ≈ 56.6.

**Why the others are wrong.**
- **A. 76.3:** That multiplies 1.645 by the variance 16 instead of the sd 4.
- **B. 54.0:** That is only 1 sd above the mean, the 84th percentile.
- **D. 58.0:** That is 2 sd above the mean, the 97.7th percentile.

### M012 · L3 · Difference of normals · Theory §2.4

X ~ N(10, 4) and Y ~ N(5, 9) are independent (variances given). What is P(X − Y > 8)?

- A. 0.4087
- B. 0.7973
- C. 0.2027
- D. 0.0899

**Answer: C**

**Why C is correct.** X − Y ~ N(5, 13), so z = (8 − 5)/√13 = 0.832 and P(Z > 0.832) ≈ 0.2027.

**Why the others are wrong.**
- **A. 0.4087:** That uses 13 as the standard deviation instead of the variance.
- **B. 0.7973:** That is the complement, P(X − Y ≤ 8).
- **D. 0.0899:** That takes Var(X − Y) = 9 − 4 = 5; the variances add, giving 13.

### M013 · L3 · Correlation from a table · Theory §2.5

A joint pmf has P(0, 0) = 0.4, P(0, 1) = 0.1, P(1, 0) = 0.1 and P(1, 1) = 0.4. What is the correlation of X and Y?

- A. 0.8
- B. 0.15
- C. 0.6
- D. 0.4

**Answer: C**

**Why C is correct.** Cov = E[XY] − E[X]E[Y] = 0.4 − 0.25 = 0.15, each variance is 0.25, so ρ = 0.15/0.25 = 0.6.

**Why the others are wrong.**
- **A. 0.8:** That is the probability that X and Y agree.
- **B. 0.15:** That is the covariance; dividing by σ_Xσ_Y = 0.25 gives the correlation.
- **D. 0.4:** That is P(1, 1), not the correlation.

### M014 · L3 · Variance with correlation · Theory §2.5

σ_X = 3, σ_Y = 4 and the correlation is −0.5. What is Var(X + Y)?

- A. 13
- B. 49
- C. 37
- D. 25

**Answer: A**

**Why A is correct.** Var(X + Y) = 9 + 16 + 2(−0.5)(3)(4) = 25 − 12 = 13.

**Why the others are wrong.**
- **B. 49:** That squares the sum of the standard deviations, which needs ρ = +1.
- **C. 37:** That has the covariance term with the wrong sign.
- **D. 25:** That ignores the correlation (correct only for ρ = 0).

### M015 · L3 · Covariance of sum and difference · Theory §2.5

Var(X) = 9 and Var(Y) = 4. What is Cov(X + Y, X − Y)?

- A. 5
- B. −5
- C. 0
- D. 13

**Answer: A**

**Why A is correct.** Cov(X + Y, X − Y) = Var(X) − Cov(X, Y) + Cov(Y, X) − Var(Y) = 9 − 4 = 5.

**Why the others are wrong.**
- **B. −5:** That has the sign reversed: it is Var(X) − Var(Y), not Var(Y) − Var(X).
- **C. 0:** The covariance is zero only when Var(X) = Var(Y).
- **D. 13:** That is Var(X) + Var(Y); the cross terms in the expansion cancel.

### M016 · L3 · Average of correlated variables · Theory §2.5

Three variables each have variance 1 and every pair has correlation 0.5. What is the variance of their average?

- A. 0.667
- B. 1.000
- C. 0.500
- D. 0.333

**Answer: A**

**Why A is correct.** Var(ΣXᵢ) = 3 + 6(0.5) = 6, so Var(average) = 6/9 = 0.667.

**Why the others are wrong.**
- **B. 1.000:** That would require the variables to be perfectly correlated.
- **C. 0.500:** That is ρσ², the limit as the number of variables grows.
- **D. 0.333:** That is σ²/n, correct only for uncorrelated variables.

### M017 · L3 · When variances add · Theory §2.5

For which condition is Var(X + Y) = Var(X) + Var(Y) exactly?

- A. X and Y have the same distribution
- B. E[X] = E[Y]
- C. Cov(X, Y) = 0
- D. Var(X) = Var(Y)

**Answer: C**

**Why C is correct.** Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y), so the covariance term must vanish.

**Why the others are wrong.**
- **A. X and Y have the same distribution:** Identical distributions can still be strongly correlated.
- **B. E[X] = E[Y]:** Equal means play no role in the variance of a sum.
- **D. Var(X) = Var(Y):** Equal variances do not remove the covariance term.

### M018 · L3 · Conditional variance · Theory §2.6

The joint pmf is P(0, 0) = 0.3, P(0, 1) = 0.2, P(1, 0) = 0.1, P(1, 1) = 0.4. What is Var(Y | X = 1)?

- A. 0.8
- B. 0.16
- C. 0.64
- D. 0.24

**Answer: B**

**Why B is correct.** Given X = 1, Y is Bernoulli with p = 0.4/0.5 = 0.8, so the variance is 0.8 × 0.2 = 0.16.

**Why the others are wrong.**
- **A. 0.8:** That is E[Y | X = 1], the conditional mean.
- **C. 0.64:** That is the square of the conditional mean.
- **D. 0.24:** That is the unconditional Var(Y) = 0.6 × 0.4.

### M019 · L3 · Tower property · Theory §2.6

E[Y | X = 0] = 1, E[Y | X = 1] = 3 and P(X = 1) = 0.25. What is E[Y]?

- A. 1.5
- B. 3.0
- C. 2.0
- D. 1.0

**Answer: A**

**Why A is correct.** E[Y] = 0.75(1) + 0.25(3) = 1.5.

**Why the others are wrong.**
- **B. 3.0:** That is E[Y | X = 1] only.
- **C. 2.0:** That is the unweighted average of 1 and 3.
- **D. 1.0:** That is E[Y | X = 0] only.

### M020 · L3 · Total variance · Theory §2.6

Two equally likely groups have E[Y | group] = 0 and 4, each with Var(Y | group) = 1. What is Var(Y)?

- A. 17
- B. 1
- C. 4
- D. 5

**Answer: D**

**Why D is correct.** Within = 1. The group means 0 and 4 are equally likely, so their variance is 4. Total = 1 + 4 = 5.

**Why the others are wrong.**
- **A. 17:** That adds the full squared gap 16 to the within part instead of averaging the two groups.
- **B. 1:** That is the within-group part only.
- **C. 4:** That is the between-group part only (the variance of 0 and 4 taken equally).

### M021 · L3 · Random sum · Theory §2.6

N ~ Poisson(2) and the Xᵢ are independent of N with mean 3 and variance 4. What is Var(X₁ + … + X_N)?

- A. 18
- B. 36
- C. 26
- D. 8

**Answer: C**

**Why C is correct.** Var(S) = E[N]Var(X) + Var(N)(E[X])² = 2(4) + 2(9) = 26.

**Why the others are wrong.**
- **A. 18:** That is Var(N)(E[X])² only; the part E[N]Var(X) = 8 is missing.
- **B. 36:** That uses (E[N]E[X])² = 36, which is not the variance.
- **D. 8:** That is E[N]Var(X) only; the part Var(N)(E[X])² = 18 is missing.

### M022 · L3 · Variance from an MGF · Theory §2.8

A variable has MGF (0.6 + 0.4e^t)¹⁰. What is its variance?

- A. 2.4
- B. 0.24
- C. 4.0
- D. 6.0

**Answer: A**

**Why A is correct.** This is Binomial(10, 0.4), whose variance is np(1 − p) = 10 × 0.4 × 0.6 = 2.4.

**Why the others are wrong.**
- **B. 0.24:** That is p(1 − p), the variance of a single trial.
- **C. 4.0:** That is the mean np, not the variance.
- **D. 6.0:** That is n(1 − p), the expected number of failures.

### M023 · L3 · MGF product · Theory §2.8

X has MGF (0.5 + 0.5e^t)⁴ and Y has MGF (0.5 + 0.5e^t)⁶, and they are independent. What is the distribution of X + Y?

- A. Binomial(5, 0.5)
- B. Binomial(10, 0.5)
- C. Binomial(24, 0.5)
- D. Poisson(10)

**Answer: B**

**Why B is correct.** The MGF of the sum is (0.5 + 0.5e^t)¹⁰, which is the Binomial(10, 0.5) MGF.

**Why the others are wrong.**
- **A. Binomial(5, 0.5):** That averages the numbers of trials.
- **C. Binomial(24, 0.5):** That multiplies the numbers of trials instead of adding them.
- **D. Poisson(10):** The MGF of a Poisson has the form exp(λ(e^t − 1)), not a power of 0.5 + 0.5e^t.

### M024 · L3 · Second moment · Theory §2.8

X has MGF M(t) = 1/(1 − t) for t < 1. What is E[X²]?

- A. 0.5
- B. 4
- C. 1
- D. 2

**Answer: D**

**Why D is correct.** M′(t) = (1 − t)⁻² and M″(t) = 2(1 − t)⁻³, so E[X²] = M″(0) = 2.

**Why the others are wrong.**
- **A. 0.5:** That halves the second derivative.
- **B. 4:** That is 2², the square of the correct answer, with no basis.
- **C. 1:** That is E[X] = M′(0) = 1.

### M025 · L3 · Normal MGF · Theory §2.8

X ~ N(1, 4) (variance 4). What is E[e^X]?

- A. 148.4
- B. 2.72
- C. 7.39
- D. 20.09

**Answer: D**

**Why D is correct.** E[e^X] = M(1) = exp(μ + σ²/2) = exp(1 + 2) = e³ ≈ 20.09.

**Why the others are wrong.**
- **A. 148.4:** That is e⁵, which adds σ² instead of σ²/2 to the exponent.
- **B. 2.72:** That is e^μ = e¹, the median of e^X, not its mean.
- **C. 7.39:** That is e^(σ²/2) = e², the Jensen factor alone.

### M026 · L3 · Lognormal mean · Theory §2.4

Z ~ N(0, 1) and S = e^Z. What is E[S]?

- A. 4.671
- B. 2.718
- C. 1.649
- D. 1.000

**Answer: C**

**Why C is correct.** E[S] = exp(μ + σ²/2) = e^0.5 ≈ 1.649.

**Why the others are wrong.**
- **A. 4.671:** That is Var(S), not the mean.
- **B. 2.718:** That is e¹, which has no basis here.
- **D. 1.000:** That is the median of S, e⁰.

### M027 · L3 · Lognormal variance · Theory §2.4

Z ~ N(0, 1) and S = e^Z. What is Var(S)?

- A. 7.389
- B. 4.671
- C. 2.718
- D. 1.718

**Answer: B**

**Why B is correct.** Var(S) = E[S²] − (E[S])² = e² − e = e(e − 1) ≈ 4.671.

**Why the others are wrong.**
- **A. 7.389:** That is E[S²] = e², with the squared mean not subtracted.
- **C. 2.718:** That is e, which is not the variance.
- **D. 1.718:** That is e − 1, missing the factor e.

### M028 · L3 · Chebyshev numeric · Theory §2.9

X has mean 100 and standard deviation 15. What does Chebyshev say about P(|X − 100| ≥ 45)?

- A. at most 0.111
- B. at most 0.250
- C. at most 0.333
- D. at most 0.022

**Answer: A**

**Why A is correct.** 45 = 3σ, so P ≤ 1/3² = 1/9 ≈ 0.111.

**Why the others are wrong.**
- **B. at most 0.250:** That is the bound for k = 2, not k = 3.
- **C. at most 0.333:** That is 1/k with k = 3, not 1/k².
- **D. at most 0.022:** That is 1/45, which has no basis.

### M029 · L3 · Cantelli · Theory §2.9

X has mean 0 and standard deviation 1. What does Cantelli's inequality give for P(X ≥ 2)?

- A. at most 0.25
- B. at most 0.125
- C. at most 0.2
- D. at most 0.5

**Answer: C**

**Why C is correct.** P(X − μ ≥ t) ≤ σ²/(σ² + t²) = 1/(1 + 4) = 0.2.

**Why the others are wrong.**
- **A. at most 0.25:** That is the Chebyshev two-sided bound 1/k², weaker than Cantelli's.
- **B. at most 0.125:** That halves Chebyshev, which is valid only for symmetric distributions.
- **D. at most 0.5:** That is far weaker and not Cantelli's value.

### M030 · L3 · Chernoff bound · Theory §2.9

What upper bound does the Chernoff argument give for P(Z ≥ 2) with Z standard normal?

- A. 0.0228
- B. e⁻² ≈ 0.135
- C. 0.25
- D. e⁻⁴ ≈ 0.018

**Answer: B**

**Why B is correct.** Minimising e^(−sa + s²/2) over s gives s = a and the bound e^(−a²/2) = e⁻².

**Why the others are wrong.**
- **A. 0.0228:** That is the exact tail probability, not the Chernoff bound.
- **C. 0.25:** That is the two-tailed Chebyshev bound.
- **D. e⁻⁴ ≈ 0.018:** That would be e^(−a²) rather than e^(−a²/2).

### M031 · L3 · Jensen numeric · Theory §2.2

X equals 1 or 4 with probability ½ each. What is E[√X]?

- A. 2.0
- B. 1.5
- C. 1.58
- D. 2.5

**Answer: B**

**Why B is correct.** E[√X] = ½(1) + ½(2) = 1.5, below √2.5 = 1.58, as Jensen predicts for the concave square root.

**Why the others are wrong.**
- **A. 2.0:** That is the √ of the larger value only.
- **C. 1.58:** That is √E[X] = √2.5, which is larger than E[√X] by Jensen.
- **D. 2.5:** That is E[X], not E[√X].

### M032 · L3 · Compound growth · Theory §2.2

A return is +20% or −20% with equal probability each period. What is the per-period compound growth rate?

- A. about −2.0%
- B. 0.0%
- C. −4.0%
- D. +2.0%

**Answer: A**

**Why A is correct.** exp(½ ln 1.2 + ½ ln 0.8) = √0.96 = 0.9798, a loss of about 2% per period despite a 0% average return.

**Why the others are wrong.**
- **B. 0.0%:** That is the arithmetic mean return, not the compound growth rate.
- **C. −4.0%:** That doubles the correct gap.
- **D. +2.0%:** The compound rate is negative because 1.2 × 0.8 = 0.96 < 1.

### M033 · L3 · Inverse transform · Theory §2.10

U = 0.25 is a uniform draw. What value does X = −ln(U)/λ give for λ = 2?

- A. 0.125
- B. 0.347
- C. 1.386
- D. 0.693

**Answer: D**

**Why D is correct.** −ln(0.25) = 1.386, and 1.386/2 = 0.693.

**Why the others are wrong.**
- **A. 0.125:** That is U/2, which is not the transformation.
- **B. 0.347:** That divides −ln(U) by 4 instead of by λ = 2.
- **C. 1.386:** That is −ln(U) without dividing by λ.

### M034 · L3 · Maximum of uniforms · Theory §2.10

U₁, …, U₄ are iid Uniform(0, 1) and M is their maximum. What is Var(M)?

- A. 0.1600
- B. 0.0267
- C. 0.0125
- D. 0.0833

**Answer: B**

**Why B is correct.** Var(M) = n/((n + 1)²(n + 2)) = 4/(25 × 6) ≈ 0.0267.

**Why the others are wrong.**
- **A. 0.1600:** That is 0.4², with no basis.
- **C. 0.0125:** That has no basis in n/((n + 1)²(n + 2)).
- **D. 0.0833:** That is the variance of a single uniform, 1/12.

### M035 · L3 · Geometric variance · Theory §2.4

X ~ Geometric(0.25), counting trials to the first success. What is Var(X)?

- A. 16
- B. 3
- C. 4
- D. 12

**Answer: D**

**Why D is correct.** Var(X) = (1 − p)/p² = 0.75/0.0625 = 12.

**Why the others are wrong.**
- **A. 16:** That is 1/p², without the factor (1 − p).
- **B. 3:** That is (1 − p)/p = 3, missing the second factor 1/p.
- **C. 4:** That is the mean 1/p.

### M036 · L3 · Coupon collector · Theory §2.2

A fair four-sided die is rolled until every face has appeared. What is the expected number of rolls?

- A. 8.33
- B. 16
- C. 4
- D. 6

**Answer: A**

**Why A is correct.** E = 4(1 + 1/2 + 1/3 + 1/4) = 25/3 ≈ 8.33; the last face alone takes 4 rolls on average.

**Why the others are wrong.**
- **B. 16:** That is n², an overestimate.
- **C. 4:** That is the number of faces; far more rolls are needed.
- **D. 6:** That is 4 × 1.5, which has no basis.

### M037 · L3 · Finite-population correction · Theory §2.5

An urn has 20 balls, 8 of them red. Five are drawn without replacement. What is the variance of the number of red balls?

- A. 0.947
- B. 1.520
- C. 1.200
- D. 0.600

**Answer: A**

**Why A is correct.** Var = npq (N − n)/(N − 1) = 1.2 × 15/19 ≈ 0.947.

**Why the others are wrong.**
- **B. 1.520:** That inverts the correction factor: 1.2 × 19/15 instead of 1.2 × 15/19.
- **C. 1.200:** That is the with-replacement (binomial) variance npq.
- **D. 0.600:** That is half of the binomial variance, which has no basis.

### M038 · L3 · Mixture variance · Theory §2.6

A coin picks N(0, 1) or N(4, 1) with equal probability. What is the variance of the resulting variable?

- A. 17
- B. 4
- C. 1
- D. 5

**Answer: D**

**Why D is correct.** Within = 1; the means 0 and 4 equally likely have variance 4; total = 5.

**Why the others are wrong.**
- **A. 17:** That adds the squared gap 16 to the within part with no averaging.
- **B. 4:** That is the variance of the regime means only.
- **C. 1:** That is the within-regime variance only.

### M039 · L3 · Mixture kurtosis · Theory §2.7

Two zero-mean normal regimes with different variances are mixed. What is the kurtosis of the mixture?

- A. exactly 3
- B. greater than 3
- C. less than 3
- D. undefined

**Answer: B**

**Why B is correct.** The mixture's fourth moment grows faster than its squared variance, giving positive excess kurtosis.

**Why the others are wrong.**
- **A. exactly 3:** That is the kurtosis of each separate regime, not of the mixture.
- **C. less than 3:** A mixture of scales has heavier tails, not lighter.
- **D. undefined:** Both fourth moments are finite, so the kurtosis exists.

### M040 · L3 · Poisson approximation · Theory §2.4

X ~ Binomial(1000, 0.002). Using the Poisson approximation, what is P(X = 0)?

- A. 0.2707
- B. 0.0020
- C. 0.1353
- D. 0.8647

**Answer: C**

**Why C is correct.** λ = np = 2, so P(X = 0) ≈ e⁻² ≈ 0.1353.

**Why the others are wrong.**
- **A. 0.2707:** That is P(X = 1).
- **B. 0.0020:** That is the single-trial success probability.
- **D. 0.8647:** That is the complement, P(X ≥ 1).

### M041 · L3 · Normal approximation of a sum · Theory §2.8

100 iid observations have mean 2 and variance 4. Approximately, what is P(sum > 240)?

- A. 0.1587
- B. 0.0228
- C. 0.0013
- D. 0.0455

**Answer: B**

**Why B is correct.** The sum has mean 200 and sd 2 × 10 = 20, so z = 40/20 = 2 and P(Z > 2) ≈ 0.0228.

**Why the others are wrong.**
- **A. 0.1587:** That is the tail beyond 1 sd, with the wrong standard deviation 40.
- **C. 0.0013:** That is the tail beyond 3 sd, with the wrong standard deviation.
- **D. 0.0455:** That is the two-sided tail beyond ±2 sd.

### M042 · L3 · Expected positive part · Theory §2.10

Z ~ N(0, 1). What is E[max(Z, 0)]?

- A. 0.159
- B. 0.500
- C. 0.399
- D. 0.250

**Answer: C**

**Why C is correct.** E[Z⁺] = φ(0) = 1/√(2π) ≈ 0.399.

**Why the others are wrong.**
- **A. 0.159:** That is the tail probability P(Z > 1).
- **B. 0.500:** That is P(Z > 0), a probability, not the expected positive part.
- **D. 0.250:** That has no basis.

### M043 · L3 · CDF of a maximum · Theory §2.10

U₁, U₂, U₃ are iid Uniform(0, 1). What is P(max ≤ 0.9)?

- A. 0.810
- B. 0.729
- C. 0.271
- D. 0.900

**Answer: B**

**Why B is correct.** All three must be ≤ 0.9, so the probability is 0.9³ = 0.729.

**Why the others are wrong.**
- **A. 0.810:** That is 0.9², which is the probability for two variables.
- **C. 0.271:** That is the complement, P(max > 0.9).
- **D. 0.900:** That is the probability for a single variable.

### M044 · L3 · Sum of exponentials · Theory §2.8

X₁, …, X₄ are iid Exponential(2). What is the variance of their sum?

- A. 4
- B. 0.25
- C. 2
- D. 1

**Answer: D**

**Why D is correct.** Var(sum) = n/λ² = 4/4 = 1.

**Why the others are wrong.**
- **A. 4:** That is the number of terms.
- **B. 0.25:** That is the variance 1/λ² of a single term.
- **C. 2:** That is the mean n/λ of the sum, not its variance.

### M045 · L3 · Normal independence · Theory §2.5

X and Y are jointly normal and uncorrelated. What follows?

- A. They need not be independent.
- B. Their sum has variance 0.
- C. They must be equal.
- D. They are independent.

**Answer: D**

**Why D is correct.** For a bivariate normal the joint density factorises exactly when the covariance is 0.

**Why the others are wrong.**
- **A. They need not be independent.:** That holds in general, but not for jointly normal variables.
- **B. Their sum has variance 0.:** The variance of the sum is Var(X) + Var(Y), which is positive.
- **C. They must be equal.:** Uncorrelated variables are generally not equal.

### M046 · L3 · Bivariate normal · Theory §2.6

(X, Y) is bivariate normal with means 0, σ_X = 2, σ_Y = 4 and ρ = 0.5. What is E[Y | X = 3]?

- A. 3
- B. 12
- C. 1.5
- D. 6

**Answer: A**

**Why A is correct.** E[Y | X = x] = ρ(σ_Y/σ_X)x = 0.5 × 2 × 3 = 3.

**Why the others are wrong.**
- **B. 12:** That is Var(Y | X), 16 × 0.75, not the conditional mean.
- **C. 1.5:** That uses ρx without the ratio σ_Y/σ_X = 2.
- **D. 6:** That is 2x, forgetting the correlation.

### M047 · L3 · Probability integral transform · Theory §2.10

X has a continuous CDF F. What is P(F(X) ≤ 0.3)?

- A. 0.7
- B. F(0.3)
- C. 0.09
- D. 0.3

**Answer: D**

**Why D is correct.** F(X) ~ Uniform(0, 1), so P(F(X) ≤ 0.3) = 0.3.

**Why the others are wrong.**
- **A. 0.7:** That is the complement.
- **B. F(0.3):** F(X) is uniform on (0, 1), so the probability is 0.3 whatever F is.
- **C. 0.09:** That squares the probability, which has no basis.

### M048 · L3 · LOTUS · Theory §2.2

X ~ Uniform(0, 2). What is E[X²]?

- A. 2.000
- B. 1.333
- C. 1.000
- D. 0.667

**Answer: B**

**Why B is correct.** E[X²] = ∫₀² x² (1/2) dx = (1/2)(8/3) = 4/3.

**Why the others are wrong.**
- **A. 2.000:** That is E[X] doubled, with no basis.
- **C. 1.000:** That is (E[X])², which is smaller than E[X²] by Jensen.
- **D. 0.667:** That is half of E[X²], using ∫₀² x² dx = 8/3 divided by 4.

### M049 · L3 · Tail integral · Theory §2.2

A non-negative X has P(X > x) = e^(−x/2) for x ≥ 0. What is E[X]?

- A. 0.5
- B. 4
- C. 1
- D. 2

**Answer: D**

**Why D is correct.** E[X] = ∫₀^∞ P(X > x) dx = ∫₀^∞ e^(−x/2) dx = 2.

**Why the others are wrong.**
- **A. 0.5:** That is the rate 1/2, not the mean.
- **B. 4:** That is the variance 1/λ² of this exponential.
- **C. 1:** That has no basis.

### M050 · L3 · Portfolio risk · Theory §2.5

A 60/40 portfolio holds assets with volatilities 10% and 20% and correlation 0.25. What is its volatility?

- A. 11.1%
- B. 12.4%
- C. 9.0%
- D. 14.0%

**Answer: A**

**Why A is correct.** Var = 0.36(0.01) + 0.16(0.04) + 2(0.6)(0.4)(0.25)(0.1)(0.2) = 0.0124, so sd ≈ 11.1%.

**Why the others are wrong.**
- **B. 12.4%:** That reads the variance 0.0124 as a percentage volatility.
- **C. 9.0%:** That has no basis in the portfolio variance formula.
- **D. 14.0%:** That is the weighted average of the volatilities, valid only for correlation 1.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| M001 | B | M002 | D | M003 | B | M004 | A | M005 | D |
| M006 | A | M007 | C | M008 | B | M009 | C | M010 | C |
| M011 | C | M012 | C | M013 | C | M014 | A | M015 | A |
| M016 | A | M017 | C | M018 | B | M019 | A | M020 | D |
| M021 | C | M022 | A | M023 | B | M024 | D | M025 | D |
| M026 | C | M027 | B | M028 | A | M029 | C | M030 | B |
| M031 | B | M032 | A | M033 | D | M034 | B | M035 | D |
| M036 | A | M037 | A | M038 | D | M039 | B | M040 | C |
| M041 | B | M042 | C | M043 | B | M044 | D | M045 | D |
| M046 | A | M047 | D | M048 | B | M049 | D | M050 | A |

*Answer-position balance: {'A': 13, 'B': 13, 'C': 12, 'D': 12}.*


---

# Hard MCQs (15)

Levels L4–L5: derived results, sharp bounds and subtle traps.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### H001 · L5 · Cantelli versus Chebyshev · Theory §2.9

X has mean 0 and standard deviation 2. Which is the tightest bound for P(X ≥ 6) that holds for every such distribution?

- A. 0.111
- B. 0.333
- C. 0.056
- D. 0.100

**Answer: D**

**Why D is correct.** Cantelli: P(X − μ ≥ t) ≤ σ²/(σ² + t²) = 4/(4 + 36) = 0.100.

**Why the others are wrong.**
- **A. 0.111:** That is Chebyshev's bound σ²/t² = 4/36, valid but weaker than Cantelli's.
- **B. 0.333:** That is 1/3 and has no basis here.
- **C. 0.056:** That halves Chebyshev, which is valid only if the distribution is symmetric.

### H002 · L5 · Compound Poisson variance · Theory §2.6

Claims arrive as Poisson(3) and each claim is exponential with mean 2, independent of the count. What is the variance of the total claim amount?

- A. 6
- B. 36
- C. 24
- D. 12

**Answer: C**

**Why C is correct.** Var(S) = λE[X²] = 3 × (4 + 4) = 24.

**Why the others are wrong.**
- **A. 6:** That is the mean of the total, λE[X].
- **B. 36:** That is (λE[X])² = 36, which is not the variance.
- **D. 12:** That is λVar(X) = 3 × 4 only; the term λ(E[X])² = 12 is missing.

### H003 · L5 · Reading an MGF · Theory §2.8

A variable has MGF exp(3(e^t − 1)) × exp(2t + t²). What is its variance?

- A. 3
- B. 5
- C. 2
- D. 7

**Answer: B**

**Why B is correct.** The MGF factors into a Poisson(3) part (variance 3) and an N(2, 2) part (σ²t²/2 = t², so σ² = 2); independent variances add to 5.

**Why the others are wrong.**
- **A. 3:** That is the Poisson part only; the normal part contributes 2.
- **C. 2:** That is the normal part only; the Poisson part contributes 3.
- **D. 7:** That adds the squares of the exponent coefficients, with no basis.

### H004 · L4 · Mean over median · Theory §2.4

A log-return R ~ N(0.05, 0.2²). What is the ratio E[e^R]/median(e^R)?

- A. 1.073
- B. 0.980
- C. 1.051
- D. 1.020

**Answer: D**

**Why D is correct.** Mean = e^(μ + σ²/2) and median = e^μ, so the ratio is e^(σ²/2) = e^0.02 ≈ 1.020.

**Why the others are wrong.**
- **A. 1.073:** That is the mean e^0.07 itself, not the ratio.
- **B. 0.980:** The mean exceeds the median for a lognormal, so the ratio is above 1.
- **C. 1.051:** That is the median e^0.05 itself, not the ratio.

### H005 · L5 · Chernoff for a Poisson · Theory §2.9

X ~ Poisson(4). What is the Chernoff bound e^(−λ)(eλ/k)ᵏ on P(X ≥ 10)?

- A. 0.111
- B. 0.400
- C. 0.0423
- D. 0.0081

**Answer: C**

**Why C is correct.** e⁻⁴ (4e/10)¹⁰ = 0.0183 × 2.31 ≈ 0.0423. It is valid and much tighter than Markov or Chebyshev, though above the exact value 0.0081.

**Why the others are wrong.**
- **A. 0.111:** That is Chebyshev's bound 4/6².
- **B. 0.400:** That is Markov's bound E[X]/10.
- **D. 0.0081:** That is the exact tail probability, not the Chernoff bound.

### H006 · L5 · Missing MGF · Theory §2.8

S is lognormal. Which statement is correct?

- A. All moments E[Sᵏ] are finite, but E[e^(tS)] = ∞ for every t > 0.
- B. S has no finite moments of order above 2.
- C. E[e^(tS)] is finite for every t, so the MGF exists everywhere.
- D. The mean of S does not exist.

**Answer: A**

**Why A is correct.** The moments are finite (E[Sᵏ] = e^(kμ + k²σ²/2)), but exp(t e^z) grows faster than the normal density decays, so the MGF is infinite for t > 0.

**Why the others are wrong.**
- **B. S has no finite moments of order above 2.:** E[Sᵏ] = e^(kμ + k²σ²/2) is finite for every k.
- **C. E[e^(tS)] is finite for every t, so the MGF exists everywhere.:** The double exponential growth of e^(tS) overwhelms the normal density.
- **D. The mean of S does not exist.:** E[S] = e^(μ + σ²/2) is finite.

### H007 · L4 · Prediction error · Theory §2.6

(X, Y) is bivariate normal with σ_Y = 2 and ρ = 0.6. What is the smallest possible mean squared error when predicting Y from X?

- A. 4.00
- B. 1.44
- C. 1.60
- D. 2.56

**Answer: D**

**Why D is correct.** The best predictor is E[Y | X], with error E[Var(Y | X)] = σ_Y²(1 − ρ²) = 4 × 0.64 = 2.56.

**Why the others are wrong.**
- **A. 4.00:** That is Var(Y), the error of predicting by the mean alone.
- **B. 1.44:** That is ρ²σ_Y², the variance explained by X.
- **C. 1.60:** That is the conditional standard deviation, not the variance.

### H008 · L5 · Hierarchical model · Theory §2.6

Θ ~ N(0, 4) and, given Θ, X ~ N(Θ, 1). What is P(X > 3)?

- A. 0.2743
- B. 0.0013
- C. 0.0899
- D. 0.0668

**Answer: C**

**Why C is correct.** X ~ N(0, 1 + 4) = N(0, 5), so P(X > 3) = P(Z > 3/√5) = P(Z > 1.342) ≈ 0.0899.

**Why the others are wrong.**
- **A. 0.2743:** That treats the variance 5 as if it were the standard deviation.
- **B. 0.0013:** That uses only the within variance 1, ignoring the variability of Θ.
- **D. 0.0668:** That uses sd 2 (the variance of Θ alone).

### H009 · L5 · Maximum of two normals · Theory §2.10

X and Y are independent N(0, 1). What is E[max(X, Y)]?

- A. 0.798
- B. 0.564
- C. 0.000
- D. 0.399

**Answer: B**

**Why B is correct.** max = (X + Y + |X − Y|)/2 and E|X − Y| = 2/√π, so E[max] = 1/√π ≈ 0.564.

**Why the others are wrong.**
- **A. 0.798:** That is E|Z|, the mean absolute value of one normal.
- **C. 0.000:** The maximum of two symmetric variables is positive on average, not 0.
- **D. 0.399:** That is φ(0) = E[max(Z, 0)], a different quantity.

### H010 · L5 · Sum of exponentials · Theory §2.8

S is the sum of three iid Exponential(2) variables. What is P(S > 2)?

- A. 0.7619
- B. 0.2381
- C. 0.1465
- D. 0.0916

**Answer: B**

**Why B is correct.** S > 2 exactly when at most 2 arrivals occur in [0, 2] for a rate-2 process, so P = P(Poisson(4) ≤ 2) = 13e⁻⁴ ≈ 0.2381.

**Why the others are wrong.**
- **A. 0.7619:** That is P(S ≤ 2), the complement.
- **C. 0.1465:** That is P(Poisson(4) = 2), a single term of the sum.
- **D. 0.0916:** That is P(Poisson(4) ≤ 1), omitting the term for 2.

### H011 · L5 · St Petersburg · Theory §2.2

A fair coin is tossed until the first head, on toss k, and the payoff is 2ᵏ. What is the certainty equivalent e^(E[ln payoff])?

- A. 4
- B. 2
- C. ∞
- D. 1.386

**Answer: A**

**Why A is correct.** E[ln payoff] = Σ k ln 2 · 2⁻ᵏ = 2 ln 2, and e^(2 ln 2) = 4.

**Why the others are wrong.**
- **B. 2:** That is the expected number of tosses.
- **C. ∞:** That is the expected payoff itself, not the certainty equivalent under log utility.
- **D. 1.386:** That is E[ln payoff] = 2 ln 2, not its exponential.

### H012 · L4 · Limit of diversification · Theory §2.5

Each of n assets has volatility 20% and every pair has correlation 0.25. What volatility does an equal-weight portfolio approach as n → ∞?

- A. 5%
- B. 10%
- C. 0%
- D. 20%

**Answer: B**

**Why B is correct.** Var → ρσ² = 0.25 × 0.04 = 0.01, so the volatility → 10%.

**Why the others are wrong.**
- **A. 5%:** That is σρ = 0.2 × 0.25, not σ√ρ.
- **C. 0%:** Diversification cannot remove the common component ρσ².
- **D. 20%:** That is the volatility of a single asset.

### H013 · L4 · Matching problem · Theory §2.5

What is the variance of the number of fixed points of a uniformly random permutation of 100 objects?

- A. 1
- B. 0.99
- C. 100
- D. 0.01

**Answer: A**

**Why A is correct.** Var = (n − 1)/n + n(n − 1) × 1/(n²(n − 1)) = 1 for every n ≥ 2.

**Why the others are wrong.**
- **B. 0.99:** That would be n − 1 over n times 1, which has no basis.
- **C. 100:** That would be the variance if all 100 matches were independent coin flips with probability 1/2.
- **D. 0.01:** That is the probability that one object is fixed, not the variance.

### H014 · L4 · Competing clocks · Theory §2.4

X₁ ~ Exp(2), X₂ ~ Exp(3) and X₃ ~ Exp(5) are independent. What is the probability that X₁ is the smallest?

- A. 0.2
- B. 1/3
- C. 0.5
- D. 0.4

**Answer: A**

**Why A is correct.** P(X₁ is smallest) = λ₁/(λ₁ + λ₂ + λ₃) = 2/10 = 0.2.

**Why the others are wrong.**
- **B. 1/3:** That would be the answer if the three rates were equal.
- **C. 0.5:** That has no basis in the rates.
- **D. 0.4:** That is 2/5, using only the rate of X₃ as the competitor.

### H015 · L4 · Covariance bound · Theory §2.5

Var(X) = 4 and Var(Y) = 9. Could Cov(X, Y) equal 7?

- A. Yes, if X and Y are positively correlated.
- B. Yes, but only if X and Y are independent.
- C. No, because |Cov(X, Y)| cannot exceed 6.
- D. Yes, since 4 + 9 = 13 is larger than 7.

**Answer: C**

**Why C is correct.** Cauchy–Schwarz gives |Cov(X, Y)| ≤ σ_Xσ_Y = 2 × 3 = 6.

**Why the others are wrong.**
- **A. Yes, if X and Y are positively correlated.:** Positive correlation allows covariances up to σ_Xσ_Y = 6 only.
- **B. Yes, but only if X and Y are independent.:** Independent variables have covariance 0.
- **D. Yes, since 4 + 9 = 13 is larger than 7.:** The bound involves the product σ_Xσ_Y = 6, not the sum of the variances.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| H001 | D | H002 | C | H003 | B | H004 | D | H005 | C |
| H006 | A | H007 | D | H008 | C | H009 | B | H010 | B |
| H011 | A | H012 | B | H013 | A | H014 | A | H015 | C |

*Answer-position balance: {'A': 4, 'B': 4, 'C': 4, 'D': 3}.*
