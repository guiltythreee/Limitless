# Statistics · Chapter 3 — Medium MCQs (50)

**Sampling Distributions: LLN, CLT, and the Chi-square, t and F Distributions · Limitless Statistics Archive**

Level L3: multi-step calculations and applications of the chapter's tools.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### M001 · L3 · Normal sample mean · Theory §3.2

A normal population has σ = 10 and n = 25. What is P(|X̄ − μ| > 3)?

- A. 0.7642
- B. 0.1336
- C. 0.0668
- D. 0.0455

**Answer: B**

**Why B is correct.** SE = 10/5 = 2, so |X̄ − μ| > 3 is |Z| > 1.5 and the probability is 2 × 0.0668 = 0.1336.

**Why the others are wrong.**
- **A. 0.7642:** That uses σ = 10 instead of the standard error 2.
- **C. 0.0668:** That is the one-sided tail; the event includes both directions.
- **D. 0.0455:** That is the probability beyond 2 standard errors, but 3 is 1.5 standard errors.

### M002 · L3 · Sample size for a margin · Theory §3.2

σ = 15. What is the smallest n so that 1.96 × SE ≤ 3?

- A. 97
- B. 166
- C. 25
- D. 96

**Answer: A**

**Why A is correct.** n ≥ (1.96σ/3)² = (9.8)² = 96.04, so n = 97.

**Why the others are wrong.**
- **B. 166:** That uses 2.576 (99% confidence) instead of 1.96.
- **C. 25:** That is (σ/3)², forgetting the factor 1.96².
- **D. 96:** n = 96.04 must be rounded up; 96 observations give a margin slightly above 3.

### M003 · L3 · CLT for a sum · Theory §3.4

50 iid observations each have mean 3 and variance 4. Approximately, what is P(total > 170)?

- A. 0.5000
- B. 0.1587
- C. 0.0228
- D. 0.0787

**Answer: D**

**Why D is correct.** The total has mean 150 and sd √(50 × 4) = 14.14, so z = 20/14.14 = 1.414 and P(Z > 1.414) ≈ 0.0787.

**Why the others are wrong.**
- **A. 0.5000:** That ignores the fact that 170 is above the mean 150.
- **B. 0.1587:** That treats the standard deviation of the total as 20.
- **C. 0.0228:** That treats the standard deviation of the total as 10 instead of √200 ≈ 14.14.

### M004 · L3 · Continuity correction · Theory §3.4

X ~ Binomial(64, 0.5). Using the normal approximation with a continuity correction, what is P(X ≥ 38)?

- A. 0.9154
- B. 0.0668
- C. 0.0846
- D. 0.0521

**Answer: C**

**Why C is correct.** Mean 32, sd 4. P(X ≥ 38) uses the limit 37.5: z = 5.5/4 = 1.375 and P ≈ 0.0846.

**Why the others are wrong.**
- **A. 0.9154:** That is the complement, P(X ≤ 37).
- **B. 0.0668:** That omits the continuity correction (z = 1.5).
- **D. 0.0521:** That applies the correction in the wrong direction (38.5).

### M005 · L3 · Poisson approximation · Theory §3.4

X ~ Poisson(100). Using a normal approximation with continuity correction, what is P(X ≤ 90)?

- A. 0.8289
- B. 0.1711
- C. 0.1469
- D. 0.1587

**Answer: B**

**Why B is correct.** Mean 100, sd 10. P(X ≤ 90) uses 90.5: z = −0.95 and P ≈ 0.1711.

**Why the others are wrong.**
- **A. 0.8289:** That is the complement, P(X ≥ 91).
- **C. 0.1469:** That uses 89.5 as the limit.
- **D. 0.1587:** That omits the continuity correction (z = −1).

### M006 · L3 · Bound versus truth · Theory §3.3

A fair coin is tossed 100 times. Which value is the exact probability P(|p̂ − 0.5| ≥ 0.1)?

- A. 0.25
- B. 0.0228
- C. 0.0569
- D. 0.0455

**Answer: C**

**Why C is correct.** The event is X ≥ 60 or X ≤ 40 for X ~ Binomial(100, 0.5), which has probability 2 × 0.0284 = 0.0569.

**Why the others are wrong.**
- **A. 0.25:** That is Chebyshev's bound, an upper limit rather than the exact value.
- **B. 0.0228:** That is a one-sided normal tail.
- **D. 0.0455:** That is the normal approximation without a continuity correction.

### M007 · L3 · Correlated observations · Theory §3.2

Four observations each have σ = 2 and every pair has correlation 0.5. What is Var(X̄)?

- A. 2.0
- B. 1.0
- C. 2.5
- D. 4.0

**Answer: C**

**Why C is correct.** Var(X̄) = σ²[1/n + (n − 1)ρ/n] = 4[0.25 + 0.375] = 2.5.

**Why the others are wrong.**
- **A. 2.0:** That is ρσ², the limit as n → ∞.
- **B. 1.0:** That is σ²/n, valid only for uncorrelated observations.
- **D. 4.0:** That is the variance of one observation.

### M008 · L3 · Standard error of a proportion · Theory §3.4

A sample of n = 200 has p̂ = 0.35. What is the estimated standard error of p̂?

- A. 0.0238
- B. 0.0337
- C. 0.2275
- D. 0.0011

**Answer: B**

**Why B is correct.** SE = √(0.35 × 0.65/200) = √0.0011375 ≈ 0.0337.

**Why the others are wrong.**
- **A. 0.0238:** That uses n = 400 instead of 200.
- **C. 0.2275:** That is p̂(1 − p̂), not divided by n and square-rooted.
- **D. 0.0011:** That is the variance, not the standard error.

### M009 · L3 · Poll size · Theory §3.4

How many people must be polled so that the 95% margin of error is at most 3 percentage points (worst case p = 0.5)?

- A. 1068
- B. 1067
- C. 4271
- D. 385

**Answer: A**

**Why A is correct.** n ≥ 1.96² × 0.25/0.03² = 1067.1, so 1068.

**Why the others are wrong.**
- **B. 1067:** n = 1067.1 must be rounded up to 1068.
- **C. 4271:** That gives a margin of 1.5 points.
- **D. 385:** That gives a margin of 5 points, not 3.

### M010 · L3 · Quantile of s² · Theory §3.5

A normal sample of n = 15 comes from a population with σ² = 9. Which value of s² is exceeded with probability 5%?

- A. 9.0
- B. 15.0
- C. 23.7
- D. 15.2

**Answer: D**

**Why D is correct.** 14s²/9 ~ χ²₁₄, whose 95th percentile is 23.685, so s² = 23.685 × 9/14 ≈ 15.2.

**Why the others are wrong.**
- **A. 9.0:** That is σ² itself, the mean of s².
- **B. 15.0:** That uses 15 degrees of freedom instead of n − 1 = 14.
- **C. 23.7:** That is the χ²₁₄ quantile, not rescaled by σ²/(n − 1).

### M011 · L3 · A t test · Theory §3.7

A normal sample has n = 9, x̄ = 5.4 and s = 1.5. What is the conclusion of the two-sided 5% test of H₀: μ = 4.5?

- A. t = 0.6 on 8 df; not significant
- B. t = 5.4 on 9 df; significant
- C. t = 1.8 on 8 df; significant, since 1.8 > 1.645
- D. t = 1.8 on 8 df; not significant (critical value 2.306)

**Answer: D**

**Why D is correct.** SE = 0.5, t = 0.9/0.5 = 1.8 with 8 df. The two-sided 5% critical value is 2.306, so the result is not significant (p ≈ 0.11).

**Why the others are wrong.**
- **A. t = 0.6 on 8 df; not significant:** That omits √n: SE = 1.5/3 = 0.5, so t = 0.9/0.5 = 1.8.
- **B. t = 5.4 on 9 df; significant:** That uses x̄ as the statistic and the wrong degrees of freedom.
- **C. t = 1.8 on 8 df; significant, since 1.8 > 1.645:** Using the one-sided normal value 1.645 for a two-sided test with 8 df is wrong.

### M012 · L3 · Confidence interval for a mean · Theory §3.7

A normal sample has n = 16, x̄ = 20 and s = 8. What is the 95% confidence interval for μ?

- A. (15.74, 24.26)
- B. (16.08, 23.92)
- C. (2.95, 37.05)
- D. (12.0, 28.0)

**Answer: A**

**Why A is correct.** SE = 8/4 = 2, and 20 ± 2.131 × 2 = 20 ± 4.26.

**Why the others are wrong.**
- **B. (16.08, 23.92):** That uses the normal value 1.96 instead of t₁₅ = 2.131.
- **C. (2.95, 37.05):** That multiplies t by s = 8 instead of the standard error s/√n = 2.
- **D. (12.0, 28.0):** That uses ± s, which is a range for individual observations, not for the mean.

### M013 · L3 · t critical value · Theory §3.7

What is the two-sided 95% critical value for a one-sample t test with n = 20?

- A. 1.960
- B. 2.086
- C. 1.729
- D. 2.093

**Answer: D**

**Why D is correct.** df = n − 1 = 19 and t₁₉,₀.₉₇₅ = 2.093.

**Why the others are wrong.**
- **A. 1.960:** That is the normal value, valid only for infinitely many degrees of freedom.
- **B. 2.086:** That is the value for 20 degrees of freedom, not 19.
- **C. 1.729:** That is the one-sided 95% value for 19 df.

### M014 · L3 · Pooled standard error · Theory §3.9

Two independent samples each have n = 10 and s² = 9. What is the pooled standard error of X̄₁ − X̄₂?

- A. 3.000
- B. 1.342
- C. 1.800
- D. 0.949

**Answer: B**

**Why B is correct.** sₚ² = 9 and SE = √(9 × (1/10 + 1/10)) = √1.8 ≈ 1.342.

**Why the others are wrong.**
- **A. 3.000:** That is the standard deviation of one observation.
- **C. 1.800:** That is the variance of the difference, not its standard error.
- **D. 0.949:** That is √(9/10), the standard error of a single mean.

### M015 · L3 · Welch standard error · Theory §3.9

Sample 1 has s₁² = 9 and n₁ = 9; sample 2 has s₂² = 16 and n₂ = 16. What is the Welch standard error of the difference of means?

- A. 1.000
- B. 5.000
- C. 2.000
- D. 1.414

**Answer: D**

**Why D is correct.** SE = √(9/9 + 16/16) = √2 ≈ 1.414.

**Why the others are wrong.**
- **A. 1.000:** That is the standard error of one of the two means.
- **B. 5.000:** That is √25, adding the raw variances without dividing by n.
- **C. 2.000:** That is the variance 1 + 1, not its square root.

### M016 · L3 · Variance-ratio test · Theory §3.8

Sample 1 has n = 8 and s² = 20; sample 2 has n = 11 and s² = 10. For H₀: σ₁² = σ₂² against σ₁² > σ₂², which statement is correct?

- A. F = 0.5 on (10, 7) df; small value, so H₀ is rejected
- B. F = 2 on (7, 10) df; critical value 3.14, so H₀ is not rejected
- C. F = 2 on (8, 11) df; critical value 3.0, so H₀ is rejected
- D. F = 10 on (7, 10) df; large value, so H₀ is rejected

**Answer: B**

**Why B is correct.** F = 20/10 = 2 with (7, 10) df; since 2 < 3.14 (p ≈ 0.15), we do not reject.

**Why the others are wrong.**
- **A. F = 0.5 on (10, 7) df; small value, so H₀ is rejected:** The larger variance is placed in the numerator for the one-sided test of σ₁² > σ₂², giving F = 2.
- **C. F = 2 on (8, 11) df; critical value 3.0, so H₀ is rejected:** The degrees of freedom are n − 1 = 7 and 10, and 2 is below the critical value.
- **D. F = 10 on (7, 10) df; large value, so H₀ is rejected:** F is the ratio 20/10 = 2, not the difference.

### M017 · L3 · Lower F critical value · Theory §3.8

The upper 5% point of F(5, 10) is 3.326. What is the lower 5% point of F(10, 5)?

- A. 0.700
- B. 3.326
- C. 0.301
- D. 0.050

**Answer: C**

**Why C is correct.** P(F(10, 5) < c) = P(F(5, 10) > 1/c) = 0.05, so 1/c = 3.326 and c = 0.301.

**Why the others are wrong.**
- **A. 0.700:** That is not the reciprocal 1/3.326.
- **B. 3.326:** That is the upper point of F(5, 10), not the lower point of F(10, 5).
- **D. 0.050:** That is the tail probability, not the quantile.

### M018 · L3 · t squared and F · Theory §3.8

The two-sided 5% critical value of t₂₀ is 2.086. What is the upper 5% critical value of F(1, 20)?

- A. 2.086
- B. 3.841
- C. 4.351
- D. 8.702

**Answer: C**

**Why C is correct.** T² ~ F(1, 20), so the critical value is 2.086² = 4.351.

**Why the others are wrong.**
- **A. 2.086:** That is the t value itself; F(1, 20) is its square.
- **B. 3.841:** That is 1.96², the chi-square value, ignoring the degrees of freedom of the denominator.
- **D. 8.702:** That doubles the correct value.

### M019 · L3 · Fisher z interval · Theory §3.9

A sample of n = 53 pairs has r = 0.6. What is an approximate 95% confidence interval for the true correlation using Fisher's z?

- A. (0.456, 0.744)
- B. (0.150, 0.600)
- C. (0.394, 0.749)
- D. (0.280, 0.920)

**Answer: C**

**Why C is correct.** z = atanh(0.6) = 0.693 with SE 1/√50 = 0.1414. The z interval (0.416, 0.970) transforms by tanh to about (0.39, 0.75).

**Why the others are wrong.**
- **A. (0.456, 0.744):** That is symmetric about r on the correlation scale, which ignores the skewed distribution of r.
- **B. (0.150, 0.600):** That is not centred on the transformed estimate.
- **D. (0.280, 0.920):** That is far too wide; it uses a standard error on the correlation scale of about 0.16.

### M020 · L3 · Standard error of a median · Theory §3.9

A normal population has σ = 10 and n = 100. What is the approximate standard error of the sample median?

- A. 1.253
- B. 0.798
- C. 1.000
- D. 1.571

**Answer: A**

**Why A is correct.** SE(median) ≈ √(π/2) × σ/√n = 1.2533 × 1 = 1.253.

**Why the others are wrong.**
- **B. 0.798:** That is the efficiency-related factor √(2/π) applied the wrong way.
- **C. 1.000:** That is the standard error of the sample mean.
- **D. 1.571:** That is π/2 × 1, i.e. the variance ratio, not the sd ratio.

### M021 · L3 · Monte Carlo error · Theory §3.10

g(X) has variance 4. A Monte Carlo average uses n = 10 000 independent draws. What is its standard error?

- A. 0.2
- B. 0.0004
- C. 0.02
- D. 2.0

**Answer: C**

**Why C is correct.** SE = √(4/10 000) = 2/100 = 0.02.

**Why the others are wrong.**
- **A. 0.2:** That divides 2 by √100, not by √10 000.
- **B. 0.0004:** That divides the variance by n, giving the variance of the average, not its sd.
- **D. 2.0:** That is the standard deviation of one draw.

### M022 · L3 · A backtest t-statistic · Theory §3.11

A strategy has n = 60 monthly returns with mean 0.8% and standard deviation 3%. What is the t-statistic?

- A. 16.0
- B. 2.07
- C. 0.27
- D. 1.00

**Answer: B**

**Why B is correct.** SE = 3%/√60 = 0.387%, so t = 0.8/0.387 = 2.07.

**Why the others are wrong.**
- **A. 16.0:** That multiplies by n instead of √n.
- **C. 0.27:** That is mean/sd, which omits the factor √n.
- **D. 1.00:** That has no basis in the formula.

### M023 · L3 · Years of data · Theory §3.11

A strategy has an annualised Sharpe ratio of 0.8. About how many years of data are needed for t = 2?

- A. 16
- B. 3.1
- C. 6.25
- D. 2.5

**Answer: C**

**Why C is correct.** t ≈ SR√T, so T = (2/0.8)² = 6.25 years.

**Why the others are wrong.**
- **A. 16:** That is the answer for a Sharpe ratio of 0.5.
- **B. 3.1:** That has no basis in t = SR√T.
- **D. 2.5:** That is 2/0.8, forgetting that t grows like √T.

### M024 · L3 · Best of 20 · Theory §3.11

Twenty independent strategies have no true edge. What is the probability that at least one has a one-sided p-value below 0.0228 (z > 2)?

- A. 0.023
- B. 0.369
- C. 0.977
- D. 0.455

**Answer: B**

**Why B is correct.** P(at least one) = 1 − (1 − 0.0228)²⁰ = 1 − 0.631 = 0.369.

**Why the others are wrong.**
- **A. 0.023:** That is the probability for one strategy.
- **C. 0.977:** That is the probability that a single strategy stays below z = 2.
- **D. 0.455:** That is 20 × 0.0228, which overcounts overlaps.

### M025 · L3 · Volatility uncertainty · Theory §3.5

A daily volatility of 1.5% is estimated from n = 51 returns (normal data). What is the approximate standard error of s?

- A. 0.015%
- B. 0.75%
- C. 1.5%
- D. 0.15%

**Answer: D**

**Why D is correct.** SE(s) ≈ s/√(2(n − 1)) = 1.5%/√100 = 0.15%.

**Why the others are wrong.**
- **A. 0.015%:** That is off by a factor of 10.
- **B. 0.75%:** That is half the estimate, which would require n = 3.
- **C. 1.5%:** That is the estimate itself.

### M026 · L3 · Average of dice · Theory §3.4

36 fair dice are rolled. Approximately, what is P(average > 3.8)?

- A. 0.146
- B. 0.430
- C. 0.023
- D. 0.002

**Answer: A**

**Why A is correct.** SE = 1.708/6 = 0.2847, so z = 0.3/0.2847 = 1.054 and P ≈ 0.146.

**Why the others are wrong.**
- **B. 0.430:** That uses the standard deviation of one die (1.71) instead of the standard error 0.285.
- **C. 0.023:** That corresponds to z = 2.
- **D. 0.002:** That corresponds to a z of about 2.9.

### M027 · L3 · Exponential average · Theory §3.4

100 iid exponential waiting times have mean 2 (and sd 2). Approximately, what is P(X̄ > 2.4)?

- A. 0.0228
- B. 0.0455
- C. 0.1587
- D. 0.0013

**Answer: A**

**Why A is correct.** SE = 2/10 = 0.2, so z = 0.4/0.2 = 2 and P(Z > 2) = 0.0228.

**Why the others are wrong.**
- **B. 0.0455:** That is the two-sided probability.
- **C. 0.1587:** That uses the standard deviation 2 instead of the standard error 0.2.
- **D. 0.0013:** That corresponds to z = 3.

### M028 · L3 · When the approximation works · Theory §3.4

For which binomial is the normal approximation most reliable (rule of thumb: np and n(1 − p) both at least 10)?

- A. Binomial(15, 0.5)
- B. Binomial(100, 0.02)
- C. Binomial(30, 0.1)
- D. Binomial(50, 0.3)

**Answer: D**

**Why D is correct.** np = 15 and n(1 − p) = 35 are both above 10.

**Why the others are wrong.**
- **A. Binomial(15, 0.5):** Here np = 7.5 is below 10.
- **B. Binomial(100, 0.02):** Here np = 2 is far below 10.
- **C. Binomial(30, 0.1):** Here np = 3 is far below 10.

### M029 · L3 · Median of Cauchy data · Theory §3.3

For n = 100 standard Cauchy observations the standard deviation of the sample median is about π/(2√n). What is it?

- A. 0.016
- B. 0.157
- C. 1.000
- D. 0.100

**Answer: B**

**Why B is correct.** π/(2 × 10) = 0.157: the median does converge (unlike the mean) at rate 1/√n.

**Why the others are wrong.**
- **A. 0.016:** That is off by a factor of 10.
- **C. 1.000:** That is the scale of a single Cauchy observation.
- **D. 0.100:** That would be the standard error of a mean with unit sd, which the Cauchy does not have.

### M030 · L3 · Variance of s² with fat tails · Theory §3.5

n = 21 and the population kurtosis is 7. What is Var(s²)/σ⁴?

- A. 0.1905
- B. 0.7000
- C. 0.2905
- D. 0.1000

**Answer: C**

**Why C is correct.** 2/(n − 1) + (κ − 3)/n = 0.1 + 4/21 = 0.2905.

**Why the others are wrong.**
- **A. 0.1905:** That is only the kurtosis part (κ − 3)/n.
- **B. 0.7000:** That is not given by the formula.
- **D. 0.1000:** That is the normal-data value 2/(n − 1).

### M031 · L3 · Bias of s · Theory §3.5

A normal sample of size 5 comes from a population with σ = 2 (c₄ = 0.940). What is E[s]?

- A. 1.88
- B. 1.60
- C. 2.13
- D. 2.00

**Answer: A**

**Why A is correct.** E[s] = c₄σ = 0.940 × 2 = 1.88.

**Why the others are wrong.**
- **B. 1.60:** That has no basis in c₄σ.
- **C. 2.13:** That divides by c₄ instead of multiplying.
- **D. 2.00:** That would hold only if s were unbiased for σ.

### M032 · L3 · Pooled degrees of freedom · Theory §3.9

Samples of sizes 8 and 12 are compared with a pooled t test. What are the degrees of freedom?

- A. 18
- B. 20
- C. 7
- D. 19

**Answer: A**

**Why A is correct.** df = 8 + 12 − 2 = 18.

**Why the others are wrong.**
- **B. 20:** That is n₁ + n₂, without losing two degrees of freedom.
- **C. 7:** That is n₁ − 1 only.
- **D. 19:** That loses only one degree of freedom.

### M033 · L3 · Variance of a sum of chi-squares · Theory §3.6

V₁ ~ χ²₃ and V₂ ~ χ²₅ are independent. What is Var(V₁ + V₂)?

- A. 16
- B. 15
- C. 32
- D. 8

**Answer: A**

**Why A is correct.** V₁ + V₂ ~ χ²₈, whose variance is 2 × 8 = 16.

**Why the others are wrong.**
- **B. 15:** That is 6 + 10 − 1, with no basis.
- **C. 32:** That doubles the correct variance.
- **D. 8:** That is the mean of V₁ + V₂.

### M034 · L3 · Chi-square variance · Theory §3.6

V ~ χ²₁₂. What is Var(V)?

- A. 4.9
- B. 12
- C. 144
- D. 24

**Answer: D**

**Why D is correct.** Var(χ²_k) = 2k = 24.

**Why the others are wrong.**
- **A. 4.9:** That is the standard deviation √24, not the variance.
- **B. 12:** That is the mean.
- **C. 144:** That squares the degrees of freedom.

### M035 · L3 · Variance of a t · Theory §3.7

T ~ t₆. What is Var(T)?

- A. 1.0
- B. 6.0
- C. 1.5
- D. 0.667

**Answer: C**

**Why C is correct.** Var(T) = k/(k − 2) = 6/4 = 1.5.

**Why the others are wrong.**
- **A. 1.0:** That is the variance of the standard normal, the limit as df → ∞.
- **B. 6.0:** That is the degrees of freedom k.
- **D. 0.667:** That is (k − 2)/k, the reciprocal of the correct ratio.

### M036 · L3 · Mean of an F · Theory §3.8

F ~ F(5, 8). What is E[F]?

- A. 8.000
- B. 1.333
- C. 0.750
- D. 1.000

**Answer: B**

**Why B is correct.** E[F] = d₂/(d₂ − 2) = 8/6 = 1.333.

**Why the others are wrong.**
- **A. 8.000:** That is d₂ itself.
- **C. 0.750:** That is (d₂ − 2)/d₂, the reciprocal.
- **D. 1.000:** The mean exceeds 1 by Jensen's inequality.

### M037 · L3 · t tail probability · Theory §3.7

T ~ t₁₀. What is P(T > 2.228)?

- A. 0.975
- B. 0.050
- C. 0.0129
- D. 0.025

**Answer: D**

**Why D is correct.** 2.228 is the 97.5th percentile of t₁₀, so the upper tail is 0.025.

**Why the others are wrong.**
- **A. 0.975:** That is the complement.
- **B. 0.050:** That is the two-sided probability.
- **C. 0.0129:** That is the normal tail beyond 2.228, which is smaller than the t tail.

### M038 · L3 · Using independence · Theory §3.5

A normal sample has n = 11. What is P(X̄ > μ and s² > σ²)?

- A. 0.441
- B. 0.220
- C. 0.500
- D. 0.250

**Answer: B**

**Why B is correct.** X̄ and s² are independent: 0.5 × P(χ²₁₀ > 10) = 0.5 × 0.4405 ≈ 0.220.

**Why the others are wrong.**
- **A. 0.441:** That is P(s² > σ²) alone, i.e. P(χ²₁₀ > 10).
- **C. 0.500:** That would be P(X̄ > μ) alone; the second event also has to hold.
- **D. 0.250:** That would be the answer if both events had probability one half.

### M039 · L3 · A chi-square with two df · Theory §3.6

Z₁ and Z₂ are iid N(0, 1). What is P(Z₁² + Z₂² > 2)?

- A. 0.368
- B. 0.607
- C. 0.500
- D. 0.135

**Answer: A**

**Why A is correct.** χ²₂ is exponential with mean 2, so P(χ²₂ > 2) = e⁻¹ ≈ 0.368.

**Why the others are wrong.**
- **B. 0.607:** That is e^(−0.5), P(χ²₂ > 1).
- **C. 0.500:** That has no basis; the median of χ²₂ is 1.386.
- **D. 0.135:** That is e⁻², P(χ²₂ > 4).

### M040 · L3 · Sample size for a volatility estimate · Theory §3.5

For normal data, what n makes the relative standard error of s about 5%?

- A. 201
- B. 101
- C. 21
- D. 401

**Answer: A**

**Why A is correct.** 1/√(2(n − 1)) = 0.05 gives n − 1 = 200, so n = 201.

**Why the others are wrong.**
- **B. 101:** That sets n − 1 = 100 instead of 2(n − 1) = 400.
- **C. 21:** That gives a relative error of about 16%.
- **D. 401:** That sets n − 1 = 400.

### M041 · L3 · Standard deviation of a sum · Theory §3.2

n = 400 iid observations have σ = 5. What is the standard deviation of their sum?

- A. 2000
- B. 5
- C. 100
- D. 0.25

**Answer: C**

**Why C is correct.** sd(sum) = σ√n = 5 × 20 = 100.

**Why the others are wrong.**
- **A. 2000:** That multiplies by n instead of √n.
- **B. 5:** That is the sd of one observation.
- **D. 0.25:** That is the standard error of the mean.

### M042 · L3 · z for a mean · Theory §3.2

A population has μ = 7 and σ = 0.5. A sample of n = 25 has mean 7.1. What is the z-score of the sample mean?

- A. 0.1
- B. 5.0
- C. 1.0
- D. 0.2

**Answer: C**

**Why C is correct.** SE = 0.5/5 = 0.1, so z = 0.1/0.1 = 1.

**Why the others are wrong.**
- **A. 0.1:** That is the raw difference.
- **B. 5.0:** That multiplies by √n twice.
- **D. 0.2:** That divides by σ instead of the standard error 0.1.

### M043 · L3 · Bonferroni · Theory §3.11

Twenty independent tests are run and the family-wise level is to stay at 5%. What per-test level does the Bonferroni rule use?

- A. 0.01
- B. 0.0025
- C. 0.25
- D. 0.05

**Answer: B**

**Why B is correct.** α/m = 0.05/20 = 0.0025.

**Why the others are wrong.**
- **A. 0.01:** That would correspond to 5 tests.
- **C. 0.25:** That is 5 divided by 20, ignoring the percentage scale.
- **D. 0.05:** That is the family-wise level, not the per-test level.

### M044 · L3 · Effective sample size · Theory §3.2

100 observations have common correlation 0.5. What is the effective sample size n_eff = σ²/Var(X̄)?

- A. 50
- B. 100
- C. 0.50
- D. 1.98

**Answer: D**

**Why D is correct.** Var(X̄) = σ²[0.01 + 0.99 × 0.5] = 0.505σ², so n_eff = 1/0.505 ≈ 1.98.

**Why the others are wrong.**
- **A. 50:** That has no basis in the formula.
- **B. 100:** That is the nominal sample size, valid only for independent observations.
- **C. 0.50:** That is ρ itself.

### M045 · L3 · t versus normal coverage · Theory §3.7

T ~ t₄. What is P(−1.96 < T < 1.96) approximately?

- A. 0.95
- B. 0.975
- C. 0.99
- D. 0.88

**Answer: D**

**Why D is correct.** The t₄ has heavy tails, so the interval ±1.96 covers only about 88% (the correct 95% value is 2.776).

**Why the others are wrong.**
- **A. 0.95:** That is the coverage for a standard normal.
- **B. 0.975:** That is the one-sided normal probability below 1.96.
- **C. 0.99:** That requires a much wider interval for 4 degrees of freedom.

### M046 · L3 · Poll margin · Theory §3.4

A poll has n = 2500 (worst case p = 0.5). What is the 95% margin of error?

- A. 0.0196
- B. 0.0400
- C. 0.0392
- D. 0.0098

**Answer: A**

**Why A is correct.** SE = 0.5/50 = 0.01, and 1.96 × 0.01 = 0.0196.

**Why the others are wrong.**
- **B. 0.0400:** That is a rounded 4 points, which is too wide for n = 2500.
- **C. 0.0392:** That is the margin for n = 625.
- **D. 0.0098:** That is the margin for n = 10 000.

### M047 · L3 · Comparing two means · Theory §3.9

X̄ is the mean of 9 draws from N(50, 36) and Ȳ the mean of 16 independent draws from N(48, 64). What is P(X̄ > Ȳ)?

- A. 0.977
- B. 0.841
- C. 0.500
- D. 0.760

**Answer: D**

**Why D is correct.** X̄ − Ȳ ~ N(2, 36/9 + 64/16 = 8), so P(> 0) = Φ(2/2.83) = Φ(0.707) ≈ 0.760.

**Why the others are wrong.**
- **A. 0.977:** That uses a standard error of 1, which is too small.
- **B. 0.841:** That uses only the standard error of X̄ (2), not of the difference (2.83).
- **C. 0.500:** That ignores the gap of 2 between the population means.

### M048 · L3 · Minimum of uniforms · Theory §3.9

X₁, …, X₅ are iid Uniform(0, 12). What is E[min]?

- A. 1
- B. 2
- C. 2.4
- D. 6

**Answer: B**

**Why B is correct.** E[min] = θ/(n + 1) = 12/6 = 2.

**Why the others are wrong.**
- **A. 1:** That has no basis in θ/(n + 1).
- **C. 2.4:** That is 12/5, the mean spacing, not 12/(n + 1).
- **D. 6:** That is the mean of one observation.

### M049 · L3 · Skewness of an average · Theory §3.4

Exponential data have skewness 2. What is the skewness of the sample mean for n = 100?

- A. 0.02
- B. 0.2
- C. 2.0
- D. 0.1

**Answer: B**

**Why B is correct.** γ/√n = 2/10 = 0.2.

**Why the others are wrong.**
- **A. 0.02:** That divides by n instead of √n.
- **C. 2.0:** That is the skewness of one observation.
- **D. 0.1:** That halves the correct value.

### M050 · L3 · Volatility estimate from a month of data · Theory §3.11

A volatility of 1.2% is measured from n = 21 daily returns. Which statement describes its uncertainty (normal data)?

- A. its standard error is about 0.19 percentage points
- B. its standard error is zero for large n
- C. its standard error is about 0.057 percentage points
- D. its standard error is about 1.2 percentage points

**Answer: A**

**Why A is correct.** SE(s) ≈ 1.2% × 1/√40 = 0.19 pp, about 16% of the estimate.

**Why the others are wrong.**
- **B. its standard error is zero for large n:** It shrinks like 1/√n but never reaches zero.
- **C. its standard error is about 0.057 percentage points:** That divides by 21 instead of using 1/√(2(n − 1)).
- **D. its standard error is about 1.2 percentage points:** That would mean the estimate carries no information.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| M001 | B | M002 | A | M003 | D | M004 | C | M005 | B |
| M006 | C | M007 | C | M008 | B | M009 | A | M010 | D |
| M011 | D | M012 | A | M013 | D | M014 | B | M015 | D |
| M016 | B | M017 | C | M018 | C | M019 | C | M020 | A |
| M021 | C | M022 | B | M023 | C | M024 | B | M025 | D |
| M026 | A | M027 | A | M028 | D | M029 | B | M030 | C |
| M031 | A | M032 | A | M033 | A | M034 | D | M035 | C |
| M036 | B | M037 | D | M038 | B | M039 | A | M040 | A |
| M041 | C | M042 | C | M043 | B | M044 | D | M045 | D |
| M046 | A | M047 | D | M048 | B | M049 | B | M050 | A |

*Answer-position balance: {'A': 13, 'B': 13, 'C': 12, 'D': 12}.*


---

# Hard MCQs (15)

Levels L4–L5: derived results, sharp bounds and subtle traps.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### H001 · L4 · Heavy tails and s² · Theory §3.5

For n = 25, how many times larger is Var(s²) for exponential data (kurtosis 9) than for normal data with the same σ²?

- A. about 3.9 times
- B. about 1.0 times
- C. about 1.5 times
- D. about 9 times

**Answer: A**

**Why A is correct.** Var(s²)/σ⁴ = 0.0833 + 0.24 = 0.3233 versus 0.0833, a ratio of 3.88.

**Why the others are wrong.**
- **B. about 1.0 times:** The kurtosis term (κ − 3)/n = 0.24 adds a lot to the normal value 2/24 = 0.083.
- **C. about 1.5 times:** The extra term 0.24 is nearly three times the normal part 0.083, so the ratio is about 3.9.
- **D. about 9 times:** The kurtosis itself is not the ratio of the variances.

### H002 · L5 · Variance of a t · Theory §3.7

T = Z/√(V/k) with V ~ χ²_k. Given E[1/V] = 1/(k − 2), what is Var(T) for k = 8?

- A. 8.000
- B. 1.333
- C. 1.000
- D. 0.750

**Answer: B**

**Why B is correct.** E[T²] = k E[1/V] = 8/6 = 1.333, and E[T] = 0.

**Why the others are wrong.**
- **A. 8.000:** That is k, the mean of V.
- **C. 1.000:** That is the limit as k → ∞, not the value for k = 8.
- **D. 0.750:** That is (k − 2)/k = 6/8, the reciprocal.

### H003 · L4 · Reciprocal property · Theory §3.8

The upper 5% point of F(12, 8) is 3.284. What is the lower 5% point of F(8, 12)?

- A. 3.284
- B. 0.0500
- C. 0.6716
- D. 0.3045

**Answer: D**

**Why D is correct.** P(F(8, 12) < c) = P(F(12, 8) > 1/c), so c = 1/3.284 = 0.3045.

**Why the others are wrong.**
- **A. 3.284:** That is the upper point of the reciprocal distribution.
- **B. 0.0500:** That is the tail probability, not the quantile.
- **C. 0.6716:** That is 1 − 0.3284, which has no basis.

### H004 · L4 · Selecting the best strategy · Theory §3.11

50 independent strategies have no edge. Each has a one-sided p-value of 0.0031 for exceeding t = 2.74. What is the probability that at least one does?

- A. 0.0031
- B. 0.857
- C. 0.143
- D. 0.155

**Answer: C**

**Why C is correct.** 1 − (1 − 0.0031)⁵⁰ = 1 − 0.857 = 0.143.

**Why the others are wrong.**
- **A. 0.0031:** That is the probability for one strategy.
- **B. 0.857:** That is the probability that none does.
- **D. 0.155:** That is 50 × 0.0031, which overcounts overlaps.

### H005 · L4 · Welch degrees of freedom · Theory §3.9

Sample 1 has n = 10, s² = 4 and sample 2 has n = 15, s² = 9. What are the Welch–Satterthwaite degrees of freedom (approximately)?

- A. 12
- B. 25
- C. 23
- D. 9

**Answer: C**

**Why C is correct.** ν = (0.4 + 0.6)²/(0.4²/9 + 0.6²/14) = 1/0.0435 ≈ 23.

**Why the others are wrong.**
- **A. 12:** That averages the two sample sizes minus one.
- **B. 25:** That is n₁ + n₂, ignoring the two lost degrees of freedom.
- **D. 9:** That is min(n₁, n₂) − 1, a conservative lower bound.

### H006 · L4 · Monte Carlo for π · Theory §3.10

π is estimated by 4p̂, where p̂ is the fraction of n uniform points in the unit square falling inside the quarter circle. About how many points give a standard error of 0.001?

- A. 2.7 million
- B. 270 000
- C. 1 million
- D. 27 million

**Answer: A**

**Why A is correct.** SE = 4√(p(1 − p)/n) = 1.642/√n, and 1.642/√n = 0.001 gives n ≈ 2.7 million.

**Why the others are wrong.**
- **B. 270 000:** That is a hundred times too few.
- **C. 1 million:** That corresponds to a standard error of about 0.0016.
- **D. 27 million:** That is ten times too many.

### H007 · L4 · Averaging Cauchy data · Theory §3.3

X̄₅₀ is the mean of 50 independent standard Cauchy variables. What is P(|X̄₅₀| > 1)?

- A. about 0.05
- B. 0.5
- C. about 0.32
- D. close to 0

**Answer: B**

**Why B is correct.** X̄₅₀ is standard Cauchy, so P(|X̄₅₀| > 1) = P(|X| > 1) = 0.5, as for a single observation.

**Why the others are wrong.**
- **A. about 0.05:** There is no basis for 0.05: averaging does not make a Cauchy mean concentrate.
- **C. about 0.32:** That is P(|Z| > 1) for a standard normal, which does not describe Cauchy averages.
- **D. close to 0:** The average of Cauchy variables does not concentrate.

### H008 · L4 · Independence of X̄ and s² · Theory §3.5

For which population are the sample mean and the sample variance independent?

- A. the uniform distribution
- B. the normal distribution
- C. every distribution with a finite variance
- D. the exponential distribution

**Answer: B**

**Why B is correct.** Independence of X̄ and s² holds exactly for normal samples (Geary's theorem), which is why the t statistic has an exact t distribution there.

**Why the others are wrong.**
- **A. the uniform distribution:** For uniform data the two are dependent.
- **C. every distribution with a finite variance:** Independence characterises the normal distribution.
- **D. the exponential distribution:** For exponential data X̄ and s² are positively dependent.

### H009 · L4 · Approximating a chi-square quantile · Theory §3.6

Wilson–Hilferty gives (χ²_k/k)^(1/3) ≈ N(1 − 2/(9k), 2/(9k)). For k = 10, what 95th percentile does this give?

- A. 18.29
- B. 17.36
- C. 16.45
- D. 20.00

**Answer: A**

**Why A is correct.** (1 − 0.0222 + 1.645 × 0.1491)³ × 10 = 1.223³ × 10 ≈ 18.29, close to the exact 18.307.

**Why the others are wrong.**
- **B. 17.36:** That uses the plain approximation N(k, 2k), 10 + 1.645√20, with no cube-root transformation; it is less accurate.
- **C. 16.45:** That is 10 × 1.645, ignoring the spread of the distribution.
- **D. 20.00:** That is twice the mean, with no basis.

### H010 · L4 · Correcting the maximum · Theory §3.9

X₁, …, X₁₀ are iid Uniform(0, 5). The estimator (n + 1)M/n, with M the maximum, is unbiased for θ. What is its variance?

- A. 2.0833
- B. 0.0417
- C. 0.1722
- D. 0.2083

**Answer: D**

**Why D is correct.** Var((n + 1)M/n) = θ²/(n(n + 2)) = 25/120 = 0.2083.

**Why the others are wrong.**
- **A. 2.0833:** That is 25/12, the variance of a single uniform.
- **B. 0.0417:** That divides θ²/(n(n + 2)) by 5.
- **C. 0.1722:** That is the variance of M itself, before the correction factor.

### H011 · L4 · Fisher interval · Theory §3.9

A sample of n = 28 pairs has r = 0.5. What is the upper end of the 95% Fisher z interval for the true correlation?

- A. 0.736
- B. 0.941
- C. 0.892
- D. 0.650

**Answer: A**

**Why A is correct.** z = 0.549, SE = 1/√25 = 0.2, so z ≤ 0.941 and tanh(0.941) = 0.736.

**Why the others are wrong.**
- **B. 0.941:** That is the upper end on the z scale before back-transforming.
- **C. 0.892:** That is r + 1.96 × 0.2, a symmetric interval on the correlation scale.
- **D. 0.650:** That is not obtained from the z interval.

### H012 · L4 · Interval for volatility · Theory §3.6

Monthly returns (assumed normal) give s = 4% from n = 60 observations. Which is the lower end of the 95% confidence interval for σ?

- A. 4.88%
- B. 2.74%
- C. 3.14%
- D. 3.39%

**Answer: D**

**Why D is correct.** The lower end uses the upper χ²₅₉ quantile 82.12: 4% × √(59/82.12) = 3.39%.

**Why the others are wrong.**
- **A. 4.88%:** That is the upper end of the interval.
- **B. 2.74%:** That is half the estimate, which has no basis in the chi-square quantiles.
- **C. 3.14%:** That is 4% − 1.96 × 0.44, a symmetric normal-theory interval.

### H013 · L4 · CLT versus exact · Theory §3.4

For n = 30 iid exponential(1) observations, the exact P(X̄ > 1.3) is 0.059, while the CLT gives 0.050. Why is the exact value larger?

- A. The exponential has no mean, so the CLT cannot apply.
- B. The sample variance is not used in the CLT calculation here.
- C. The mean of skewed data keeps a longer right tail than a normal.
- D. The CLT is exact for exponential data of any size.

**Answer: C**

**Why C is correct.** X̄ has skewness 2/√30 ≈ 0.37, so its right tail is heavier than the normal's.

**Why the others are wrong.**
- **A. The exponential has no mean, so the CLT cannot apply.:** The exponential has mean 1 and variance 1.
- **B. The sample variance is not used in the CLT calculation here.:** The CLT value here uses the true σ = 1, so this is not the reason.
- **D. The CLT is exact for exponential data of any size.:** The CLT is an approximation; here the exact value differs.

### H014 · L4 · Median versus mean · Theory §3.9

U₁, U₂, U₃ are iid Uniform(0, 1). The median has variance 0.05. How does it compare with the variance of the mean?

- A. The mean has no variance.
- B. It is smaller: the mean has variance 0.083.
- C. It is larger: the mean has variance 1/36 ≈ 0.028.
- D. They are equal.

**Answer: C**

**Why C is correct.** Var(X̄) = (1/12)/3 = 0.0278 < 0.05, so for uniform data the mean is the more precise estimator of the centre.

**Why the others are wrong.**
- **A. The mean has no variance.:** The mean of three bounded variables has a finite variance.
- **B. It is smaller: the mean has variance 0.083.:** The variance of the mean of 3 uniforms is (1/12)/3 = 0.028, not 0.083.
- **D. They are equal.:** The median is less efficient for uniform data.

### H015 · L4 · Effective sample size · Theory §3.2

10 observations each have variance σ² and common correlation 0.2. What is n_eff, defined by Var(X̄) = σ²/n_eff?

- A. 10
- B. 3.57
- C. 8
- D. 5

**Answer: B**

**Why B is correct.** Var(X̄) = σ²[0.1 + 0.9 × 0.2] = 0.28σ², so n_eff = 1/0.28 = 3.57.

**Why the others are wrong.**
- **A. 10:** That is the nominal sample size, valid for independent data.
- **C. 8:** That is n(1 − ρ), a common mistake.
- **D. 5:** That has no basis in the formula.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| H001 | A | H002 | B | H003 | D | H004 | C | H005 | C |
| H006 | A | H007 | B | H008 | B | H009 | A | H010 | D |
| H011 | A | H012 | D | H013 | C | H014 | C | H015 | B |

*Answer-position balance: {'A': 4, 'B': 4, 'C': 4, 'D': 3}.*
