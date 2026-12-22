# Statistics · Chapter 4 — Medium MCQs (50)

**Point Estimation: Bias, Variance, MSE and Consistency · Limitless Statistics Archive**

Level L3: multi-step calculations and applications of the chapter's tools.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### M001 · L3 · MSE from bias and variance · Theory §4.3

An estimator has variance 9 and bias −2. What is its MSE?

- A. 11
- B. 13
- C. 7
- D. 9

**Answer: B**

**Why B is correct.** MSE = 9 + (−2)² = 13.

**Why the others are wrong.**
- **A. 11:** That adds the bias without squaring it.
- **C. 7:** That subtracts the squared bias.
- **D. 9:** That is the variance alone.

### M002 · L3 · Which has smaller MSE · Theory §4.3

Estimator A is unbiased with variance 16. Estimator B has bias 2 and variance 9. Which has the smaller MSE?

- A. B: MSE 9 against 16
- B. A: MSE 16 against 13
- C. They are equal: both have MSE 16
- D. B: MSE 13 against 16

**Answer: D**

**Why D is correct.** MSE(A) = 16 and MSE(B) = 9 + 2² = 13.

**Why the others are wrong.**
- **A. B: MSE 9 against 16:** B's MSE includes its squared bias: 9 + 4 = 13.
- **B. A: MSE 16 against 13:** B's MSE is 9 + 4 = 13, smaller than A's 16.
- **C. They are equal: both have MSE 16:** B's MSE is 13, not 16.

### M003 · L3 · Bias of SS/n · Theory §4.2

n = 20 and σ² = 50. What is the bias of SS/n as an estimator of σ²?

- A. +2.5
- B. −50
- C. −0.125
- D. −2.5

**Answer: D**

**Why D is correct.** E[SS/n] = (19/20) × 50 = 47.5, so the bias is −2.5 (= −σ²/n).

**Why the others are wrong.**
- **A. +2.5:** SS/n underestimates σ², so the bias is negative.
- **B. −50:** That is σ² itself, not the bias.
- **C. −0.125:** That divides σ²/n by 20 again.

### M004 · L3 · Optimal divisor · Theory §4.6

A normal sample has n = 15. Among SS/14, SS/15 and SS/16, which has the smallest MSE, and what is it in units of σ⁴?

- A. SS/14, with MSE 0.143
- B. SS/15, with MSE 0.129
- C. SS/16, with MSE 0.143
- D. SS/16, with MSE 0.125

**Answer: D**

**Why D is correct.** MSE(SS/c) = [2·14 + (14 − c)²]/c²: 0.143, 0.129 and 2/16 = 0.125 respectively.

**Why the others are wrong.**
- **A. SS/14, with MSE 0.143:** That is the unbiased version, whose MSE is the largest of the three.
- **B. SS/15, with MSE 0.129:** That is the maximum likelihood divisor; its MSE is between the other two.
- **C. SS/16, with MSE 0.143:** SS/16 has the smallest MSE, 2/16 = 0.125, not 0.143.

### M005 · L3 · MSE of the maximum · Theory §4.6

X₁, …, X₁₉ are iid Uniform(0, 20) and M is the maximum (bias −1, variance 0.905). What is MSE(M)?

- A. 1.905
- B. 1.000
- C. 0.905
- D. 2.905

**Answer: A**

**Why A is correct.** MSE = 0.905 + (−1)² = 1.905.

**Why the others are wrong.**
- **B. 1.000:** That is the squared bias alone.
- **C. 0.905:** That is the variance alone; the squared bias 1 must be added.
- **D. 2.905:** That adds the bias 1 twice.

### M006 · L3 · Unbiased uniform estimator · Theory §4.6

For the same sample (n = 19, θ = 20) the unbiased estimator (n + 1)M/n has variance θ²/(n(n + 2)). What is it?

- A. 1.905
- B. 1.003
- C. 0.905
- D. 2.105

**Answer: B**

**Why B is correct.** 400/(19 × 21) = 1.003: removing the bias also cut the MSE from 1.905 to 1.003.

**Why the others are wrong.**
- **A. 1.905:** That is MSE(M).
- **C. 0.905:** That is the variance of M itself, before the correction factor.
- **D. 2.105:** That has no basis in θ²/(n(n + 2)).

### M007 · L3 · Shrunk proportion · Theory §4.6

X ~ Binomial(20, 0.5). What is MSE of p̃ = (X + 1)/22 (bias 0 at p = 0.5)?

- A. 0.0116
- B. 0.0500
- C. 0.0103
- D. 0.0125

**Answer: C**

**Why C is correct.** Var(p̃) = np(1 − p)/(n + 2)² = 5/484 = 0.0103, below p̂'s 0.0125.

**Why the others are wrong.**
- **A. 0.0116:** That has no basis in np(1 − p)/(n + 2)².
- **B. 0.0500:** That is the variance of X/√n scale, not of p̃.
- **D. 0.0125:** That is MSE(p̂) = p(1 − p)/n at p = 0.5.

### M008 · L3 · When shrinking hurts · Theory §4.3

X ~ Binomial(20, p) with p = 0.05. Which estimator has the smaller MSE: p̂ = X/20 or p̃ = (X + 1)/22?

- A. p̃ (MSE 0.0036 against 0.0024)
- B. p̂ (MSE 0.0024 against 0.0036)
- C. p̃ (MSE 0.0024 against 0.0036)
- D. They are equal at p = 0.05

**Answer: B**

**Why B is correct.** MSE(p̂) = 0.0475/20 = 0.00238; for p̃ the bias 0.0409 gives 0.00167 plus variance 0.00196 = 0.00364.

**Why the others are wrong.**
- **A. p̃ (MSE 0.0036 against 0.0024):** The estimator with 0.0036 is p̃, which is the worse one.
- **C. p̃ (MSE 0.0024 against 0.0036):** p̃ is pulled toward ½, which is far from p = 0.05, so its bias hurts.
- **D. They are equal at p = 0.05:** The MSEs are 0.0024 and 0.0036.

### M009 · L3 · Optimal shrinkage factor · Theory §4.8

X̄ has variance v = 1 and the true mean is μ = 2. What is the MSE-optimal multiplier c* and the resulting MSE?

- A. c* = 0.8 with MSE 0.64
- B. c* = 0.8 with MSE 0.8
- C. c* = 0.2 with MSE 0.2
- D. c* = 1 with MSE 1

**Answer: B**

**Why B is correct.** c* = 4/(4 + 1) = 0.8 and MSE = c*v = 0.8.

**Why the others are wrong.**
- **A. c* = 0.8 with MSE 0.64:** MSE = c*v = 0.8; 0.64 is only the variance part c²v.
- **C. c* = 0.2 with MSE 0.2:** c* = μ²/(μ² + v) = 4/5, not 1/5.
- **D. c* = 1 with MSE 1:** c = 1 is optimal only when v = 0.

### M010 · L3 · MSE of a shrunk mean · Theory §4.8

With v = 1 and μ = 2, what is the MSE of 0.8X̄?

- A. 0.80
- B. 0.64
- C. 1.00
- D. 0.16

**Answer: A**

**Why A is correct.** Variance 0.64 plus squared bias 0.16 gives 0.80, better than X̄ (1.0).

**Why the others are wrong.**
- **B. 0.64:** That is the variance 0.8² × 1 only.
- **C. 1.00:** That is the MSE of X̄ itself.
- **D. 0.16:** That is the squared bias (0.2 × 2)² = 0.16 only.

### M011 · L3 · Optimal combination · Theory §4.5

Two independent unbiased estimators have variances 2 and 6. What is the minimum variance of a weighted combination?

- A. 2.0
- B. 1.0
- C. 4.0
- D. 1.5

**Answer: D**

**Why D is correct.** Var_min = 2 × 6/(2 + 6) = 1.5, with weight 0.75 on the first.

**Why the others are wrong.**
- **A. 2.0:** That is the variance of the equal-weight average (2 + 6)/4.
- **B. 1.0:** That is below the true minimum v₁v₂/(v₁ + v₂) = 1.5.
- **C. 4.0:** That is the average of the two variances.

### M012 · L3 · Pooled mean · Theory §4.5

Sample 1 (n = 20) has mean 5 and sample 2 (n = 60) has mean 9, both from the same population. What is the minimum-variance combination?

- A. 6.5
- B. 8
- C. 9
- D. 7

**Answer: B**

**Why B is correct.** Weights proportional to sample sizes: (20 × 5 + 60 × 9)/80 = 8.

**Why the others are wrong.**
- **A. 6.5:** That weights the smaller sample too heavily.
- **C. 9:** That ignores the smaller sample.
- **D. 7:** That is the unweighted average of 5 and 9.

### M013 · L3 · Cost of the median · Theory §4.5

For normal data the mean needs n = 200 for a target standard error. About how many observations does the median need?

- A. 314
- B. 400
- C. 127
- D. 200

**Answer: A**

**Why A is correct.** n_median = n_mean × π/2 = 314.

**Why the others are wrong.**
- **B. 400:** That would be an efficiency of 0.5, not 2/π.
- **C. 127:** That is 200 × 2/π, the inverse direction.
- **D. 200:** The median is less efficient, so it needs more.

### M014 · L3 · Efficiency of the method of moments · Theory §4.5

For Uniform(0, θ) and n = 20, what is the efficiency of the unbiased estimator 2X̄ relative to the unbiased max-based estimator?

- A. 0.250
- B. 0.500
- C. 7.33
- D. 0.136

**Answer: D**

**Why D is correct.** Var(2X̄) = θ²/60 and the max-based variance is θ²/440, so the ratio (θ²/440)/(θ²/60) = 3/22 = 0.136.

**Why the others are wrong.**
- **A. 0.250:** That is the efficiency for n = 10.
- **B. 0.500:** That has no basis in 3/(n + 2).
- **C. 7.33:** That is the reciprocal: how much more variable 2X̄ is.

### M015 · L3 · Known-mean variance · Theory §4.6

A normal sample has n = 25. What is Var of (1/n)Σ(Xᵢ − μ)² (μ known) in units of σ⁴?

- A. 0.04
- B. 0.0833
- C. 0.16
- D. 0.08

**Answer: D**

**Why D is correct.** (1/n)Σ(Xᵢ − μ)² has variance 2σ⁴/n = 0.08σ⁴, slightly below s²'s 0.0833σ⁴.

**Why the others are wrong.**
- **A. 0.04:** That halves the correct value.
- **B. 0.0833:** That is the variance of s², 2/(n − 1).
- **C. 0.16:** That doubles the correct value.

### M016 · L3 · Expectation of 1/X̄ · Theory §4.6

X₁, …, X₂₀ are iid exponential with rate λ = 3. What is E[1/X̄]?

- A. 2.850
- B. 3.000
- C. 3.158
- D. 3.300

**Answer: C**

**Why C is correct.** E[1/X̄] = nλ/(n − 1) = 60/19 = 3.158.

**Why the others are wrong.**
- **A. 2.850:** That multiplies by (n − 1)/n instead of n/(n − 1).
- **B. 3.000:** That would mean 1/X̄ is unbiased, but it is biased upward.
- **D. 3.300:** That has no basis in nλ/(n − 1).

### M017 · L3 · Bias of e^(−X̄) · Theory §4.7

X₁, …, X₁₀ are iid Poisson(2). What is the approximate bias of e^(−X̄) as an estimator of e^(−2) = 0.1353?

- A. 0
- B. −0.0137
- C. +0.0137
- D. +0.1353

**Answer: C**

**Why C is correct.** E[e^(−X̄)] = exp(20(e^(−0.1) − 1)) = 0.1491, so the bias is 0.1491 − 0.1353 = +0.0137.

**Why the others are wrong.**
- **A. 0:** The plug-in is biased for a non-linear function.
- **B. −0.0137:** e^(−x) is convex, so Jensen gives a positive bias.
- **D. +0.1353:** That is the target itself, not the bias.

### M018 · L3 · Bias of X̄² · Theory §4.7

n = 25 and σ² = 100. What is the bias of X̄² as an estimator of μ²?

- A. +4
- B. +0.16
- C. +100
- D. −4

**Answer: A**

**Why A is correct.** Bias = σ²/n = 100/25 = 4.

**Why the others are wrong.**
- **B. +0.16:** That is σ²/n² with no basis.
- **C. +100:** That is σ², not σ²/n.
- **D. −4:** The bias is positive: E[X̄²] = μ² + σ²/n.

### M019 · L3 · Unbiased estimate of μ² · Theory §4.7

A sample of n = 4 has x̄ = 3 and s² = 16. What is the unbiased estimate X̄² − s²/n of μ²?

- A. 9
- B. −7
- C. 13
- D. 5

**Answer: D**

**Why D is correct.** 9 − 16/4 = 5.

**Why the others are wrong.**
- **A. 9:** That is x̄² alone, which is biased upward.
- **B. −7:** That subtracts s² without dividing by n.
- **C. 13:** That adds s²/n instead of subtracting it.

### M020 · L3 · Sample Sharpe ratio · Theory §4.7

A normal sample has n = 10 and the true Sharpe ratio is 0.5. On average, X̄/s equals about what (bias factor 1.094)?

- A. 0.547
- B. 0.457
- C. 0.500
- D. 0.640

**Answer: A**

**Why A is correct.** E[X̄/s] = 1.094 × 0.5 = 0.547, an upward bias of about 9%.

**Why the others are wrong.**
- **B. 0.457:** That divides by 1.094 instead of multiplying.
- **C. 0.500:** That would mean the estimator is unbiased.
- **D. 0.640:** That has no basis in the bias factor.

### M021 · L3 · Bias of r · Theory §4.7

For ρ = 0.5 and n = 20, E[r] ≈ ρ[1 − (1 − ρ²)/(2n)]. What is the approximate mean of r?

- A. 0.500
- B. 0.519
- C. 0.469
- D. 0.491

**Answer: D**

**Why D is correct.** E[r] ≈ 0.5(1 − 0.75/40) = 0.4906.

**Why the others are wrong.**
- **A. 0.500:** That would mean r is unbiased.
- **B. 0.519:** That has the bias with the wrong sign.
- **C. 0.469:** That uses (1 − ρ²)/n instead of (1 − ρ²)/(2n).

### M022 · L3 · Delta method for a log · Theory §4.7

X̄ has mean 4 and standard error 0.2. What is the approximate standard error of ln X̄?

- A. 0.80
- B. 0.0125
- C. 0.05
- D. 0.20

**Answer: C**

**Why C is correct.** g(x) = ln x has g′(4) = 1/4, so SE ≈ 0.2/4 = 0.05.

**Why the others are wrong.**
- **A. 0.80:** That multiplies by the mean instead of dividing.
- **B. 0.0125:** That divides by 16 (μ²) instead of 4 (μ).
- **D. 0.20:** That is the standard error of X̄ itself.

### M023 · L3 · Delta method for a square · Theory §4.7

X̄ has mean 3 and standard error 0.5. What is the approximate standard error of X̄²?

- A. 9
- B. 3
- C. 1.5
- D. 0.5

**Answer: B**

**Why B is correct.** g(x) = x² has g′(3) = 6, so SE ≈ 6 × 0.5 = 3.

**Why the others are wrong.**
- **A. 9:** That squares the mean, with no basis.
- **C. 1.5:** That uses g′ = μ instead of 2μ.
- **D. 0.5:** That is the standard error of X̄.

### M024 · L3 · Concave transformation · Theory §4.7

s² is unbiased for σ². What is the sign of the bias of s = √s² as an estimator of σ?

- A. negative
- B. positive
- C. it depends on the sign of σ
- D. zero

**Answer: A**

**Why A is correct.** By Jensen's inequality E[√s²] < √E[s²] = σ.

**Why the others are wrong.**
- **B. positive:** The concave square root gives a negative bias.
- **C. it depends on the sign of σ:** σ is positive, so the sign is always negative.
- **D. zero:** Unbiasedness is lost under a non-linear transformation.

### M025 · L3 · Choosing a window · Theory §4.11

The true mean drifts by β = 0.02 per period with noise σ = 1. Using MSE(n) = β²(n − 1)²/4 + σ²/n, which window length is best among 10, 20, 30 and 50?

- A. 30
- B. 20
- C. 50
- D. 10

**Answer: B**

**Why B is correct.** MSE(10) = 0.108, MSE(20) = 0.086, MSE(30) = 0.117, MSE(50) = 0.26.

**Why the others are wrong.**
- **A. 30:** MSE(30) = 0.117 is larger: too much drift bias.
- **C. 50:** MSE(50) = 0.26 is far larger: very stale.
- **D. 10:** MSE(10) = 0.108 is larger: too noisy.

### M026 · L3 · EWMA window · Theory §4.11

An exponentially weighted mean with decay λ = 0.97 has effective sample size (1 + λ)/(1 − λ). What is it?

- A. about 33
- B. about 97
- C. about 66
- D. about 16

**Answer: C**

**Why C is correct.** (1 + 0.97)/(1 − 0.97) = 65.7.

**Why the others are wrong.**
- **A. about 33:** That is the value for λ = 0.94.
- **B. about 97:** That is λ × 100, which has no basis.
- **D. about 16:** That is 1/(1 − λ)/2, which has no basis.

### M027 · L3 · James–Stein risk at the origin · Theory §4.8

X ~ N(θ, I₆) with θ = 0. The James–Stein risk is p − (p − 2). What is it?

- A. 2
- B. 8
- C. 4
- D. 6

**Answer: A**

**Why A is correct.** Risk = 6 − 4 = 2: a threefold reduction relative to X at θ = 0.

**Why the others are wrong.**
- **B. 8:** That adds the two terms.
- **C. 4:** That is p − 2, one of the terms.
- **D. 6:** That is the risk of X itself.

### M028 · L3 · Winner's curse · Theory §4.11

20 assets with no edge are evaluated over n = 36 months. Estimates are about N(0, 1/36) in monthly units, and the expected maximum of 20 standard normals is 1.87. What is the expected best estimate?

- A. 0.31
- B. 0.00
- C. 1.87
- D. 0.17

**Answer: A**

**Why A is correct.** 1.87/6 = 0.31 per month, a spurious Sharpe ratio of 1.08 annualised.

**Why the others are wrong.**
- **B. 0.00:** Each estimate has mean 0, but the maximum of 20 does not.
- **C. 1.87:** That forgets the standard deviation 1/√36 = 1/6.
- **D. 0.17:** That divides by 11 instead of 6.

### M029 · L3 · Years of data · Theory §4.11

Annual volatility is 20%. About how many years are needed to estimate the annual mean to a standard error of 4%?

- A. 625
- B. 100
- C. 25
- D. 5

**Answer: C**

**Why C is correct.** n = (σ/SE)² = (20/4)² = 25.

**Why the others are wrong.**
- **A. 625:** That squares the answer a second time.
- **B. 100:** That gives a standard error of 2%.
- **D. 5:** That gives a standard error of about 8.9%.

### M030 · L3 · Markov-type bound · Theory §4.4

An estimator has MSE 0.04. What does P(|θ̂ − θ| > 0.5) ≤ MSE/ε² give?

- A. at most 0.64
- B. at most 0.02
- C. at most 0.16
- D. at most 0.08

**Answer: C**

**Why C is correct.** 0.04/0.25 = 0.16.

**Why the others are wrong.**
- **A. at most 0.64:** That multiplies MSE by ε² instead of dividing.
- **B. at most 0.02:** That has no basis.
- **D. at most 0.08:** That divides by ε instead of ε².

### M031 · L3 · Bound for s² · Theory §4.4

For a normal sample with n = 100, MSE(s²) = 2σ⁴/99. What bound does Chebyshev give for P(|s² − σ²| > 0.5σ²)?

- A. about 0.020
- B. about 0.200
- C. about 0.081
- D. about 0.320

**Answer: C**

**Why C is correct.** (2/99)/(0.5²) = 0.0808.

**Why the others are wrong.**
- **A. about 0.020:** That multiplies by 0.25 instead of dividing by it.
- **B. about 0.200:** That has no basis in MSE/ε².
- **D. about 0.320:** That is four times too large.

### M032 · L3 · Estimated standard error · Theory §4.3

A sample has n = 25, x̄ = 12 and s = 5. What is the estimated standard error of x̄?

- A. 1.0
- B. 5.0
- C. 0.2
- D. 2.5

**Answer: A**

**Why A is correct.** s/√n = 5/5 = 1.

**Why the others are wrong.**
- **B. 5.0:** That is s, the standard deviation of the data.
- **C. 0.2:** That divides by n twice.
- **D. 2.5:** That has no basis in s/√n.

### M033 · L3 · Optimal weight · Theory §4.5

Independent unbiased estimators have variances 1 and 9. What weight on the first minimises the variance of the combination?

- A. 0.9
- B. 0.5
- C. 0.1
- D. 0.75

**Answer: A**

**Why A is correct.** w* = 9/(1 + 9) = 0.9.

**Why the others are wrong.**
- **B. 0.5:** Equal weights are optimal only for equal variances.
- **C. 0.1:** That is the weight on the second estimator.
- **D. 0.75:** That has no basis in v₂/(v₁ + v₂).

### M034 · L3 · Known versus unknown mean · Theory §4.6

For a normal sample with n = 10, what is the ratio of Var((1/n)Σ(Xᵢ − μ)²) to Var(s²)?

- A. 0.90
- B. 0.81
- C. 1.11
- D. 0.50

**Answer: A**

**Why A is correct.** (2/10)/(2/9) = 0.9: knowing μ gives a 10% variance reduction.

**Why the others are wrong.**
- **B. 0.81:** That squares the correct ratio.
- **C. 1.11:** That is the reciprocal.
- **D. 0.50:** That has no basis.

### M035 · L3 · Trimmed mean cost · Theory §4.9

On normal data the 10% trimmed mean has efficiency 0.94. About how many observations does it need to match the precision of a sample mean based on 100?

- A. 200
- B. 106
- C. 150
- D. 94

**Answer: B**

**Why B is correct.** n = 100/0.94 ≈ 106.

**Why the others are wrong.**
- **A. 200:** That would be an efficiency of 0.5.
- **C. 150:** That would be an efficiency of 0.67.
- **D. 94:** That multiplies by the efficiency instead of dividing.

### M036 · L3 · Contaminated normal · Theory §4.9

In a 95/5 contaminated normal, the mean has asymptotic variance 2.2/n and the median 1.70/n. What is the efficiency of the median relative to the mean?

- A. 0.64
- B. 1.29
- C. 2.20
- D. 0.77

**Answer: B**

**Why B is correct.** Var(mean)/Var(median) = 2.2/1.704 = 1.29, so the median wins.

**Why the others are wrong.**
- **A. 0.64:** That is the median's efficiency on pure normal data.
- **C. 2.20:** That is the mean's variance, not an efficiency.
- **D. 0.77:** That is the reciprocal: the mean's efficiency relative to the median.

### M037 · L3 · Variance of the midrange · Theory §4.9

X₁, …, X₈ are iid Uniform(μ − 3, μ + 3). The midrange has variance 2a²/((n + 1)(n + 2)). What is it?

- A. 0.1
- B. 0.5
- C. 0.375
- D. 0.2

**Answer: D**

**Why D is correct.** 2 × 9/(9 × 10) = 0.2, against 0.375 for the mean.

**Why the others are wrong.**
- **A. 0.1:** That halves the correct value.
- **B. 0.5:** That has no basis.
- **C. 0.375:** That is the variance of the sample mean, a²/(3n).

### M038 · L3 · Rao–Blackwell · Theory §4.10

Var(X₁) = 16 and the sample has n = 8 normal observations. What is the variance of E[X₁ | X̄] = X̄?

- A. 4
- B. 16
- C. 2
- D. 8

**Answer: C**

**Why C is correct.** Var(X̄) = 16/8 = 2.

**Why the others are wrong.**
- **A. 4:** That is 16/4, dividing by 4 instead of by n = 8.
- **B. 16:** That is the variance of X₁ itself.
- **D. 8:** That is 16/2, dividing by 2 instead of by n = 8.

### M039 · L3 · Bias factor of e^(X̄) · Theory §4.7

X̄ ~ N(μ, σ²/n) with σ = 2 and n = 50. By what factor does E[e^(X̄)] exceed e^μ?

- A. 1.020
- B. 1.083
- C. 1.000
- D. 1.041

**Answer: D**

**Why D is correct.** E[e^(X̄)] = e^(μ + σ²/(2n)), so the factor is e^(4/100) = 1.041.

**Why the others are wrong.**
- **A. 1.020:** That uses σ² = 2 instead of σ² = 4 in the exponent.
- **B. 1.083:** That doubles the exponent.
- **C. 1.000:** The plug-in is biased upward.

### M040 · L3 · Second-order bias of 1/X̄ · Theory §4.7

X̄ has mean μ = 2 and variance σ²/n = 4/16. Using E[1/X̄] ≈ 1/μ + Var(X̄)/μ³, what is the approximate expectation of 1/X̄?

- A. 0.469
- B. 0.531
- C. 0.500
- D. 0.563

**Answer: B**

**Why B is correct.** 0.5 + 0.25/8 = 0.531.

**Why the others are wrong.**
- **A. 0.469:** That subtracts the correction instead of adding it.
- **C. 0.500:** That is 1/μ with no bias correction.
- **D. 0.563:** That uses Var(X̄)/μ² instead of Var(X̄)/μ³.

### M041 · L3 · Comparing three estimators · Theory §4.3

T₁ has bias 0 and variance 5; T₂ has bias 1 and variance 3; T₃ has bias 2 and variance 1. Which has the smallest MSE?

- A. T₁
- B. T₂
- C. They all have the same MSE
- D. T₃

**Answer: B**

**Why B is correct.** MSE(T₁) = 5, MSE(T₂) = 3 + 1 = 4, MSE(T₃) = 1 + 4 = 5.

**Why the others are wrong.**
- **A. T₁:** MSE(T₁) = 5 and MSE(T₂) = 4.
- **C. They all have the same MSE:** The MSEs are 5, 4 and 5.
- **D. T₃:** MSE(T₃) = 1 + 4 = 5.

### M042 · L3 · Shrinking a null mean · Theory §4.8

μ = 0 and Var(X̄) = 4. What is the MSE of 0.5X̄?

- A. 4.0
- B. 2.0
- C. 1.0
- D. 0.5

**Answer: C**

**Why C is correct.** With μ = 0 there is no bias: MSE = 0.25 × 4 = 1.

**Why the others are wrong.**
- **A. 4.0:** That is the MSE of X̄.
- **B. 2.0:** That halves the variance instead of quartering it.
- **D. 0.5:** That is the shrinkage factor itself.

### M043 · L3 · Variance of 2X̄ · Theory §4.6

X₁, …, X₁₂ are iid Uniform(0, 6). What is Var(2X̄) as an estimator of θ?

- A. 0.25
- B. 3.0
- C. 1.0
- D. 0.083

**Answer: C**

**Why C is correct.** Var(2X̄) = θ²/(3n) = 36/36 = 1.

**Why the others are wrong.**
- **A. 0.25:** That is θ²/(3n²) or has no basis.
- **B. 3.0:** That is the variance of one observation.
- **D. 0.083:** That is 1/12, with no basis.

### M044 · L3 · Pooled variance · Theory §4.5

Two samples with n₁ = 10 and n₂ = 20 have s₁² = 4 and s₂² = 6. What is the pooled variance?

- A. 5.36
- B. 5.33
- C. 5.00
- D. 10.0

**Answer: A**

**Why A is correct.** (9 × 4 + 19 × 6)/28 = 150/28 = 5.36.

**Why the others are wrong.**
- **B. 5.33:** That weights by n rather than by n − 1.
- **C. 5.00:** That is the simple average of 4 and 6.
- **D. 10.0:** That is the sum of the variances.

### M045 · L3 · Efficiency from variances · Theory §4.5

Unbiased estimator A has variance 6 and unbiased estimator B has variance 3. What is the efficiency of A relative to B?

- A. 3
- B. 2
- C. 0.5
- D. 1

**Answer: C**

**Why C is correct.** Var(B)/Var(A) = 3/6 = 0.5.

**Why the others are wrong.**
- **A. 3:** That is the variance of B.
- **B. 2:** That is the efficiency of B relative to A.
- **D. 1:** Their variances differ.

### M046 · L3 · Sample size for an RMSE · Theory §4.3

σ = 2 and X̄ estimates μ. What n gives a root mean squared error of 0.1?

- A. 40
- B. 200
- C. 20
- D. 400

**Answer: D**

**Why D is correct.** RMSE = σ/√n = 0.1 gives n = (2/0.1)² = 400.

**Why the others are wrong.**
- **A. 40:** That gives an RMSE of 0.32.
- **B. 200:** That gives an RMSE of 0.14.
- **C. 20:** That gives an RMSE of 0.45.

### M047 · L3 · Sharpe ratio data requirement · Theory §4.11

An annualised Sharpe ratio of 0.4 needs how many years of data to reach t = 2?

- A. 5
- B. 25
- C. 10
- D. 50

**Answer: B**

**Why B is correct.** t ≈ SR√T, so T = (2/0.4)² = 25.

**Why the others are wrong.**
- **A. 5:** That would give t = 0.89.
- **C. 10:** That would give t = 1.26.
- **D. 50:** That would give t = 2.83.

### M048 · L3 · Rank of a covariance matrix · Theory §4.8

40 observations are used to estimate the covariance matrix of 50 assets. What is its maximum rank?

- A. 1275
- B. 39
- C. 50
- D. 40

**Answer: B**

**Why B is correct.** The sample covariance matrix has rank at most T − 1 = 39, so it is singular for N = 50.

**Why the others are wrong.**
- **A. 1275:** That is the number of distinct entries N(N + 1)/2, not the rank.
- **C. 50:** The rank cannot exceed T − 1 = 39.
- **D. 40:** Demeaning removes one dimension, so the rank is at most T − 1.

### M049 · L3 · Equal precision · Theory §4.5

Estimator A has MSE 4/n and estimator B has MSE 10/n (both unbiased). If A uses n = 100, what n does B need for the same MSE?

- A. 160
- B. 40
- C. 100
- D. 250

**Answer: D**

**Why D is correct.** 10/n = 4/100 gives n = 250.

**Why the others are wrong.**
- **A. 160:** That has no basis.
- **B. 40:** That is 100 × 4/10, the wrong direction.
- **C. 100:** B is noisier, so it needs more data.

### M050 · L3 · Unbiased estimate of e^(−λ) · Theory §4.7

In a Poisson sample with n = 10, ΣXᵢ = 20. What does the unbiased estimator (1 − 1/n)^(ΣXᵢ) give for e^(−λ)?

- A. 0.122
- B. 0.200
- C. 0.135
- D. 0.900

**Answer: A**

**Why A is correct.** 0.9²⁰ = 0.1216.

**Why the others are wrong.**
- **B. 0.200:** That has no basis.
- **C. 0.135:** That is the plug-in e^(−X̄) = e^(−2), which is biased upward.
- **D. 0.900:** That is 1 − 1/n, one factor of the estimator.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| M001 | B | M002 | D | M003 | D | M004 | D | M005 | A |
| M006 | B | M007 | C | M008 | B | M009 | B | M010 | A |
| M011 | D | M012 | B | M013 | A | M014 | D | M015 | D |
| M016 | C | M017 | C | M018 | A | M019 | D | M020 | A |
| M021 | D | M022 | C | M023 | B | M024 | A | M025 | B |
| M026 | C | M027 | A | M028 | A | M029 | C | M030 | C |
| M031 | C | M032 | A | M033 | A | M034 | A | M035 | B |
| M036 | B | M037 | D | M038 | C | M039 | D | M040 | B |
| M041 | B | M042 | C | M043 | C | M044 | A | M045 | C |
| M046 | D | M047 | B | M048 | B | M049 | D | M050 | A |

*Answer-position balance: {'A': 13, 'B': 13, 'C': 12, 'D': 12}.*


---

# Hard MCQs (15)

Levels L4–L5: derived results, sharp comparisons and subtle traps.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### H001 · L4 · Smallest achievable MSE for the variance · Theory §4.6

For a normal sample of size n = 10, what is the smallest MSE (in units of σ⁴) among estimators of the form SS/c?

- A. 0.2222
- B. 0.1818
- C. 0.1900
- D. 0.1500

**Answer: B**

**Why B is correct.** The minimum is at c = n + 1 = 11 with MSE 2/(n + 1) = 0.1818.

**Why the others are wrong.**
- **A. 0.2222:** That is the MSE of the unbiased s² (c = 9).
- **C. 0.1900:** That is the MSE of SS/10, the maximum likelihood divisor.
- **D. 0.1500:** That has no basis in 2/(n + 1).

### H002 · L4 · Optimal shrinkage · Theory §4.8

X̄ has variance 1 and the true mean is 1. What is the MSE of the optimally shrunk estimator c*X̄?

- A. 0.5
- B. 1.0
- C. 0.25
- D. 0.75

**Answer: A**

**Why A is correct.** c* = 1/(1 + 1) = 0.5 and MSE = c*v = 0.5.

**Why the others are wrong.**
- **B. 1.0:** That is the MSE of X̄ itself.
- **C. 0.25:** That is only the variance part c*²v.
- **D. 0.75:** That has no basis in c*v with c* = 0.5.

### H003 · L5 · Rao–Blackwell improvement · Theory §4.10

In a Poisson sample (n = 10, λ = 2), T = 1{X₁ = 0} has variance 0.117 and its conditioned version (0.9)^(ΣXᵢ) has variance 0.00406. About what fraction of the variance remains?

- A. about 3.5%
- B. about 97%
- C. about 35%
- D. about 50%

**Answer: A**

**Why A is correct.** 0.00406/0.117 = 0.035: the Rao–Blackwellised estimator is about 29 times less variable.

**Why the others are wrong.**
- **B. about 97%:** That is the fraction removed, not the fraction remaining.
- **C. about 35%:** That is ten times too large.
- **D. about 50%:** Conditioning removes far more than half the variance here.

### H004 · L5 · James–Stein at the origin · Theory §4.8

X ~ N(0, I₁₀) and the James–Stein estimator is applied. Its total risk is 10 − 64 E[1/‖X‖²]. What is it?

- A. 8
- B. 0
- C. 2
- D. 10

**Answer: C**

**Why C is correct.** E[1/χ²₁₀] = 1/8, so the risk is 10 − 64/8 = 2.

**Why the others are wrong.**
- **A. 8:** That has no basis in E[1/χ²₁₀] = 1/8.
- **B. 0:** The risk cannot be zero.
- **D. 10:** That is the risk of X itself.

### H005 · L4 · Best multiple of the maximum · Theory §4.6

X₁, …, X₉ are iid Uniform(0, 10) and the best multiple of the maximum is (n + 2)/(n + 1) × M. Its MSE is θ²/(n + 1)². What is it?

- A. 0.500
- B. 1.818
- C. 1.0
- D. 1.010

**Answer: C**

**Why C is correct.** 100/100 = 1.0, slightly below the unbiased estimator's 1.010.

**Why the others are wrong.**
- **A. 0.500:** That has no basis in θ²/(n + 1)².
- **B. 1.818:** That is the MSE of M itself.
- **D. 1.010:** That is the MSE of the unbiased estimator (n + 1)M/n.

### H006 · L5 · Crossover for the shrunk proportion · Theory §4.8

For n = 10, for which values of p does p̃ = (X + 1)/12 have a smaller MSE than p̂ = X/10?

- A. only for p = 0.5
- B. for p below 0.138 and above 0.862
- C. for every p
- D. for p between about 0.138 and 0.862

**Answer: D**

**Why D is correct.** Setting MSE(p̃) = MSE(p̂) gives 84p² − 84p + 10 = 0, with roots 0.138 and 0.862.

**Why the others are wrong.**
- **A. only for p = 0.5:** It wins on a whole interval, not at one point.
- **B. for p below 0.138 and above 0.862:** That is where p̃ loses.
- **C. for every p:** Near 0 and 1 the bias of p̃ makes it worse.

### H007 · L5 · Consistency versus MSE · Theory §4.4

An estimator equals X̄ₙ except with probability 1/n, when it equals n. Which statement is correct?

- A. It is inconsistent and its MSE tends to 0.
- B. It is consistent, but its MSE tends to infinity.
- C. It is consistent, and its MSE tends to 0.
- D. It is inconsistent, because its MSE does not tend to 0.

**Answer: B**

**Why B is correct.** P(|Tₙ − μ| > ε) → 0, but MSE ≥ (n − μ)²/n → ∞: MSE → 0 is sufficient, not necessary.

**Why the others are wrong.**
- **A. It is inconsistent and its MSE tends to 0.:** Neither statement holds.
- **C. It is consistent, and its MSE tends to 0.:** The MSE is at least (n − μ)²/n, which grows.
- **D. It is inconsistent, because its MSE does not tend to 0.:** Consistency concerns probabilities; the large value has probability 1/n → 0.

### H008 · L5 · Optimal window · Theory §4.11

The mean drifts by β = 0.01 per period with σ = 1, and MSE(n) = β²(n − 1)²/4 + σ²/n. Which window is near the optimum?

- A. about 270 periods
- B. about 100 periods
- C. about 27 periods
- D. about 5 periods

**Answer: C**

**Why C is correct.** The optimum is near n = 27 with MSE ≈ 0.054; n = 100 gives 0.255 and n = 10 gives 0.102.

**Why the others are wrong.**
- **A. about 270 periods:** That has MSE about 1.8, dominated by bias.
- **B. about 100 periods:** That has MSE about 0.25 because of drift bias.
- **D. about 5 periods:** That is far too noisy: MSE ≈ 0.2.

### H009 · L4 · A spurious Sharpe ratio · Theory §4.11

Fifty assets with no true edge are evaluated over n = 60 months (monthly estimates about N(0, 1/60)). Using E[max of 50 N(0, 1)] ≈ 2.25, what is the expected annualised Sharpe ratio of the best one?

- A. about 0.0
- B. about 1.0
- C. about 0.29
- D. about 3.5

**Answer: B**

**Why B is correct.** 2.25/√60 = 0.29 monthly, times √12 gives about 1.0.

**Why the others are wrong.**
- **A. about 0.0:** The expected maximum is far above the mean of each estimate.
- **C. about 0.29:** That is the monthly figure before annualising.
- **D. about 3.5:** That multiplies by √12 twice.

### H010 · L4 · A singular covariance matrix · Theory §4.8

100 assets are observed for T = 60 months. How many zero eigenvalues does the 100 × 100 sample covariance matrix have (at least)?

- A. 40
- B. 41
- C. 0
- D. 59

**Answer: B**

**Why B is correct.** Rank ≤ T − 1 = 59, so at least 100 − 59 = 41 eigenvalues are zero.

**Why the others are wrong.**
- **A. 40:** The rank is at most T − 1 = 59, giving 100 − 59 = 41.
- **C. 0:** The rank is at most 59, so many eigenvalues vanish.
- **D. 59:** That is the maximum rank, not the number of zero eigenvalues.

### H011 · L4 · Bias of a plug-in probability · Theory §4.7

X₁, …, X₁₀ are iid Poisson(2). e^(−X̄) estimates e^(−2) = 0.1353. By Jensen, which is correct?

- A. It is biased upward by about 0.14.
- B. It is biased downward by about 0.014.
- C. It is unbiased.
- D. It is biased upward by about 0.014.

**Answer: D**

**Why D is correct.** E[e^(−X̄)] = 0.1491, so the bias is +0.0137.

**Why the others are wrong.**
- **A. It is biased upward by about 0.14.:** The bias is 0.0137, not 0.14.
- **B. It is biased downward by about 0.014.:** e^(−x) is convex, so the bias is positive.
- **C. It is unbiased.:** The plug-in is biased for the non-linear function e^(−x).

### H012 · L4 · Expectation of the reciprocal mean · Theory §4.6

X₁, …, X₅ are iid exponential with rate λ = 1. What is E[1/X̄]?

- A. 0.80
- B. 5.00
- C. 1.25
- D. 1.00

**Answer: C**

**Why C is correct.** E[1/X̄] = nλ/(n − 1) = 5/4 = 1.25.

**Why the others are wrong.**
- **A. 0.80:** That is (n − 1)/n, the wrong direction.
- **B. 5.00:** That is n, with no basis.
- **D. 1.00:** That would mean 1/X̄ is unbiased.

### H013 · L4 · MSE ratio for the variance · Theory §4.3

For normal data with n = 10, what is MSE(SS/(n + 1))/MSE(s²)?

- A. 0.900
- B. 0.500
- C. 1.222
- D. 0.818

**Answer: D**

**Why D is correct.** (2/(n + 1))/(2/(n − 1)) = (n − 1)/(n + 1) = 9/11 = 0.818.

**Why the others are wrong.**
- **A. 0.900:** That is (n − 1)/n, with no basis here.
- **B. 0.500:** That has no basis.
- **C. 1.222:** That is the reciprocal.

### H014 · L4 · Precision of a combination · Theory §4.5

Independent unbiased estimators have variances 2 and 4. What is the variance of their optimal combination?

- A. 1.333
- B. 6.000
- C. 0.750
- D. 3.000

**Answer: A**

**Why A is correct.** 1/Var = 1/2 + 1/4 = 0.75, so Var = 1.333.

**Why the others are wrong.**
- **B. 6.000:** That is the sum of the variances.
- **C. 0.750:** That is 1/2 + 1/4, the sum of the precisions, not the variance.
- **D. 3.000:** That is the average of the two variances.

### H015 · L5 · An unbiased but silly estimator · Theory §4.2

X ~ Poisson(1) and (−1)^X is unbiased for e^(−2λ). Its MSE at λ = 1 is 1 − e^(−4) = 0.982, whereas the biased e^(−2X) has MSE 0.279. What does this show?

- A. Unbiasedness alone does not guarantee a good estimator.
- B. MSE cannot be used to compare such estimators.
- C. Biased estimators are always better than unbiased ones.
- D. (−1)^X is the best possible estimator of e^(−2λ).

**Answer: A**

**Why A is correct.** A single-observation unbiased estimator can be absurd (it takes only the values ±1) and have a much larger MSE than a sensible biased one.

**Why the others are wrong.**
- **B. MSE cannot be used to compare such estimators.:** MSE is exactly the right tool for this comparison.
- **C. Biased estimators are always better than unbiased ones.:** Bias is not an advantage in itself; here the variance of the unbiased one is huge.
- **D. (−1)^X is the best possible estimator of e^(−2λ).:** Its MSE is 3.5 times that of the biased estimator.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| H001 | B | H002 | A | H003 | A | H004 | C | H005 | C |
| H006 | D | H007 | B | H008 | C | H009 | B | H010 | B |
| H011 | D | H012 | C | H013 | D | H014 | A | H015 | A |

*Answer-position balance: {'A': 4, 'B': 4, 'C': 4, 'D': 3}.*
