# Statistics · Chapter 1 — Medium MCQs (50)

**Descriptive Statistics and Heavy Tails · Limitless Statistics Archive**

Level L3: multi-step calculations, comparing conventions, and applying the chapter's ideas to finance and data.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Quartiles use linear interpolation (Theory §1.4) and sample variances divide by n−1 unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### M001 · L3 · Variance from sums · Theory §1.3

For n = 8 observations, Σx = 40 and Σx² = 260. What is the sample variance?

- A. 7.50
- B. 8.57
- C. 32.5
- D. 60

**Answer: B**

**Why B is correct.** Σ(x − x̄)² = Σx² − (Σx)²/n = 260 − 200 = 60, so s² = 60/7 ≈ 8.57.

**Why the others are wrong.**
- **A. 7.50:** That divides the sum of squared deviations (60) by n = 8 instead of n − 1 = 7.
- **C. 32.5:** That is Σx²/n, the mean of the squares, with the mean never subtracted.
- **D. 60:** That is the sum of squared deviations, not yet divided by n − 1.

### M002 · L3 · Normal tail · Theory §1.4

Scores are approximately normal with mean 100 and sd 15. About what fraction score above 130?

- A. 4.6%
- B. 97.7%
- C. 15.9%
- D. 2.3%

**Answer: D**

**Why D is correct.** 130 is 2 sd above the mean (z = 2), and the upper tail beyond z = 2 is about 0.0228.

**Why the others are wrong.**
- **A. 4.6%:** That is the two-sided fraction beyond ±2 sd; the question asks only about scores above 130.
- **B. 97.7%:** That is the fraction below 130.
- **C. 15.9%:** That is the fraction above 1 sd, 115, not 130.

### M003 · L3 · Rescaling a score · Theory §1.4

Test scores have mean 50 and sd 10. They are rescaled to have mean 100 and sd 15. What does a raw score of 70 become?

- A. 115
- B. 130
- C. 105
- D. 120

**Answer: B**

**Why B is correct.** The raw score has z = (70 − 50)/10 = 2, so the new score is 100 + 2 × 15 = 130.

**Why the others are wrong.**
- **A. 115:** That adds 15, which is not the rescaling rule.
- **C. 105:** That multiplies by 1.5 but forgets to move the mean from 75 to 100.
- **D. 120:** That only adds 50 and does not change the spread.

### M004 · L3 · Fence computation · Theory §1.4

Data: 3, 5, 6, 8, 9, 11, 12, 14, 15, 18, 21, 40. Using linear interpolation, what is the upper Tukey fence?

- A. 28.125
- B. 30.75
- C. 12.375
- D. 24.0

**Answer: A**

**Why A is correct.** Q1 sits at position 3.75 (7.5) and Q3 at position 9.25 (15.75). IQR = 8.25, so the fence is 15.75 + 12.375 = 28.125; 40 is flagged.

**Why the others are wrong.**
- **B. 30.75:** That comes from the 'median of each half' (Tukey hinges) convention, not the stated one.
- **C. 12.375:** That is 1.5 × IQR on its own; the fence is Q3 plus that amount.
- **D. 24.0:** That adds only 1 × IQR to Q3 instead of 1.5 × IQR.

### M005 · L3 · Sensitivity to an outlier · Theory §1.10

Data 10, 12, 14, 16, 18 are joined by a new value 100. Which statistic changes by the smallest percentage?

- A. the IQR (4 → 5)
- B. the mean (14 → 28.3)
- C. the standard deviation (3.2 → 35.2)
- D. the median (14 → 15)

**Answer: D**

**Why D is correct.** The median moves from 14 to 15 (+7%), the IQR by +25%, while the mean and the sd explode. The median is the most resistant.

**Why the others are wrong.**
- **A. the IQR (4 → 5):** The IQR rises by 25%, more than the median's 7%.
- **B. the mean (14 → 28.3):** The mean roughly doubles, a rise of about 102%.
- **C. the standard deviation (3.2 → 35.2):** The standard deviation grows more than tenfold.

### M006 · L3 · Welford update · Theory §1.7

A running summary has n = 3, mean 8 and M₂ = 42. A new value 16 arrives. What is the updated M₂?

- A. 90
- B. 106
- C. 48
- D. 58

**Answer: A**

**Why A is correct.** δ = 16 − 8 = 8, the new mean is 10 and M₂ = 42 + 8 × (16 − 10) = 90 (equivalently 42 + 64 × 3/4).

**Why the others are wrong.**
- **B. 106:** That adds δ² = 64 in full, missing the factor (n − 1)/n = 3/4.
- **C. 48:** That is only the increment (64 × 3/4); the old M₂ = 42 must be added to it.
- **D. 58:** That adds δ²/n = 16, using the wrong factor.

### M007 · L3 · Pooled mean · Theory §1.7

A class of 25 students has mean 60 and a class of 75 students has mean 80. What is the mean of all 100?

- A. 70
- B. 80
- C. 75
- D. 65

**Answer: C**

**Why C is correct.** Total = 25 × 60 + 75 × 80 = 7500, and 7500/100 = 75.

**Why the others are wrong.**
- **A. 70:** That is the unweighted average of 60 and 80.
- **B. 80:** That is just the larger class's mean.
- **D. 65:** That swaps the weights, giving 75% to the smaller class.

### M008 · L3 · Within and between · Theory §1.7

Two equal-sized groups have means 10 and 20, and each has variance 4. What is the variance of the combined data?

- A. 25
- B. 29
- C. 8
- D. 4

**Answer: B**

**Why B is correct.** Within = 4. Between = average of (10 − 15)² and (20 − 15)² = 25. Total = 4 + 25 = 29.

**Why the others are wrong.**
- **A. 25:** That is the between-group part only; the within-group variance is missing.
- **C. 8:** That adds the two group variances, which is not the law of total variance.
- **D. 4:** That is the within-group part only; it ignores the gap between the group means.

### M009 · L3 · Condition for reversal · Theory §1.7

Treatment A beats treatment B in every subgroup but loses overall. What must be true about how the treatments were applied?

- A. They were given to the subgroups in identical proportions.
- B. The total sample must be smaller than 30.
- C. They were given to the subgroups in very different proportions.
- D. All subgroups must have the same success rate.

**Answer: C**

**Why C is correct.** The overall rate is a weighted average with each treatment's own subgroup sizes. A reversal needs those weights to differ materially.

**Why the others are wrong.**
- **A. They were given to the subgroups in identical proportions.:** With identical proportions both overall rates use the same weights and no reversal can occur.
- **B. The total sample must be smaller than 30.:** Sample size has nothing to do with the existence of the paradox.
- **D. All subgroups must have the same success rate.:** Equal subgroup rates would remove the effect that drives the reversal.

### M010 · L3 · Correlation from sums · Theory §1.6

For a data set, Σ(x − x̄)(y − ȳ) = −30, Σ(x − x̄)² = 50 and Σ(y − ȳ)² = 36. What is the correlation?

- A. +0.71
- B. −0.60
- C. −0.71
- D. −0.83

**Answer: C**

**Why C is correct.** r = −30/√(50 × 36) = −30/42.43 ≈ −0.707.

**Why the others are wrong.**
- **A. +0.71:** The covariance is negative, so r must be negative.
- **B. −0.60:** That divides by Σ(x − x̄)² alone (−30/50); the denominator is √(50 × 36).
- **D. −0.83:** That divides by Σ(y − ȳ)² alone (−30/36); the denominator is √(50 × 36).

### M011 · L3 · Variance of a sum · Theory §1.6

X and Y have standard deviations 2 and 3 and correlation −0.5. What is Var(X + Y)?

- A. 25
- B. 13
- C. 7
- D. 19

**Answer: C**

**Why C is correct.** Var(X + Y) = 4 + 9 + 2 × (−0.5) × 2 × 3 = 13 − 6 = 7.

**Why the others are wrong.**
- **A. 25:** That squares the sum of the standard deviations, which holds only for correlation +1.
- **B. 13:** That ignores the covariance term, which is correct only for uncorrelated variables.
- **D. 19:** That has the covariance term with the wrong sign (it would apply to a correlation of +0.5).

### M012 · L3 · Variance of a difference · Theory §1.6

X and Y are independent with Var(X) = 4 and Var(Y) = 9. What is Var(X − Y)?

- A. 5
- B. 1
- C. 13
- D. −5

**Answer: C**

**Why C is correct.** For independent variables Var(X − Y) = Var(X) + Var(Y) = 13: variability adds even when we subtract.

**Why the others are wrong.**
- **A. 5:** That takes the absolute difference of the variances, which is not a rule.
- **B. 1:** That is (3 − 2)², squaring the difference of standard deviations.
- **D. −5:** That subtracts the variances; a variance can never be negative.

### M013 · L3 · Skew from mean and median · Theory §1.5

A data set has mean 40 and median 46. What does this tend to suggest?

- A. positive excess kurtosis
- B. a long right tail
- C. a long left tail
- D. an exactly symmetric distribution

**Answer: C**

**Why C is correct.** Small values drag the mean below the median, which points to negative skew (a long left tail).

**Why the others are wrong.**
- **A. positive excess kurtosis:** The gap between mean and median says nothing about tail weight.
- **B. a long right tail:** A right tail pulls the mean above the median.
- **D. an exactly symmetric distribution:** Symmetric data have mean equal to median.

### M014 · L3 · Excess kurtosis · Theory §1.5

What is the excess kurtosis of the data 1, 2, 3, 4, 5 (central moments with divisor n)?

- A. −1.3
- B. −3.0
- C. 0.0
- D. 1.7

**Answer: A**

**Why A is correct.** m₂ = 2 and m₄ = 6.8, so kurtosis = 6.8/4 = 1.7 and excess = 1.7 − 3 = −1.3: lighter tails than a normal.

**Why the others are wrong.**
- **B. −3.0:** That subtracts 3 from a kurtosis of zero, which is not what the data give.
- **C. 0.0:** That would match the normal distribution, but this data set has no tails at all.
- **D. 1.7:** That is the kurtosis itself, m₄/m₂²; the excess subtracts 3.

### M015 · L3 · Chebyshev, solving for k · Theory §1.5

Without assuming a shape, we want a guarantee that at most 4% of the data lie k or more sd from the mean. What k is enough?

- A. k = 5
- B. k = 4
- C. k = 2
- D. k = 25

**Answer: A**

**Why A is correct.** 1/k² = 0.04 gives k² = 25, so k = 5.

**Why the others are wrong.**
- **B. k = 4:** That reads 4% as k = 4 directly.
- **C. k = 2:** k = 2 only guarantees at most 25% outside.
- **D. k = 25:** That solves 1/k = 0.04; Chebyshev uses 1/k².

### M016 · L3 · Scaling over 5 days · Theory §1.12

Daily returns are uncorrelated with mean 0.1% and sd 2%. What are the mean and sd of the 5-day return?

- A. mean 0.5%, sd 4.47%
- B. mean 0.5%, sd 0.89%
- C. mean 0.22%, sd 4.47%
- D. mean 0.5%, sd 10%

**Answer: A**

**Why A is correct.** Means add: 5 × 0.1% = 0.5%. Variances add: 5 × 4 = 20, so sd = √20 ≈ 4.47%.

**Why the others are wrong.**
- **B. mean 0.5%, sd 0.89%:** That divides the sd by √5 instead of multiplying.
- **C. mean 0.22%, sd 4.47%:** The mean scales with 5, not √5.
- **D. mean 0.5%, sd 10%:** Multiplying the sd by 5 would need perfectly correlated days.

### M017 · L3 · Log return path · Theory §1.12

A price goes 50 → 60 → 45. What is the total log return?

- A. −0.053
- B. −0.050
- C. −0.105
- D. −0.100

**Answer: C**

**Why C is correct.** ln(60/50) + ln(45/60) = ln(45/50) = ln 0.9 ≈ −0.1054.

**Why the others are wrong.**
- **A. −0.053:** That is the average of the two log returns, not their sum.
- **B. −0.050:** That adds the simple returns (+20% and −25%), which does not give the total.
- **D. −0.100:** That is the simple total return, 45/50 − 1.

### M018 · L3 · Three-leg speed · Theory §1.8

A journey has three equal-length legs driven at 20, 30 and 60 km/h. What is the average speed?

- A. 36.7 km/h
- B. 30 km/h
- C. 40 km/h
- D. 33.0 km/h

**Answer: B**

**Why B is correct.** Time = d(1/20 + 1/30 + 1/60) = d/10 for 3d of distance, so the average speed is 30 km/h (the harmonic mean).

**Why the others are wrong.**
- **A. 36.7 km/h:** That is the arithmetic mean of the speeds.
- **C. 40 km/h:** That is the midrange (20 + 60)/2.
- **D. 33.0 km/h:** That is the geometric mean, which does not match distance over time.

### M019 · L3 · Geometric growth · Theory §1.8

Annual returns are +10%, +20% and −5%. What constant yearly return gives the same final value?

- A. 7.84%
- B. 25.4%
- C. 8.33%
- D. 10%

**Answer: A**

**Why A is correct.** The product is 1.1 × 1.2 × 0.95 = 1.254, and its cube root is 1.0784.

**Why the others are wrong.**
- **B. 25.4%:** That is the total three-year growth, not a yearly rate.
- **C. 8.33%:** That is the arithmetic mean of the three returns.
- **D. 10%:** That is the median return, which has no link to the compounded result.

### M020 · L3 · Spread of Fₙ(t) · Theory §1.9

n = 50 independent draws, and F(t) = 0.4. What is the standard deviation of Fₙ(t)?

- A. 0.40
- B. 0.0048
- C. 0.49
- D. 0.069

**Answer: D**

**Why D is correct.** n·Fₙ(t) is Binomial(50, 0.4), so Var(Fₙ(t)) = 0.4 × 0.6/50 = 0.0048 and the sd is 0.069.

**Why the others are wrong.**
- **A. 0.40:** That is the mean of Fₙ(t), not its standard deviation.
- **B. 0.0048:** That is the variance, F(1 − F)/n, not its square root.
- **C. 0.49:** That is √(F(1 − F)) without the division by n.

### M021 · L3 · Interpolated quantile · Theory §1.4

For the data 1, 2, …, 20, what is the 90th percentile using h = 1 + p(n − 1)?

- A. 18.9
- B. 19.0
- C. 18.1
- D. 18.0

**Answer: C**

**Why C is correct.** h = 1 + 0.9 × 19 = 18.1, so the value is x₁₈ + 0.1 (x₁₉ − x₁₈) = 18.1.

**Why the others are wrong.**
- **A. 18.9:** That uses the convention h = (n + 1)p = 18.9, which is not the stated rule.
- **B. 19.0:** That rounds the position up to the 19th value instead of interpolating.
- **D. 18.0:** That drops the interpolation; h = 18.1 lies slightly beyond the 18th value.

### M022 · L3 · Portfolio return · Theory §1.2

A portfolio holds 60% in an asset returning +10% and 40% in an asset returning −5%. What is its return?

- A. 4.0%
- B. 1.0%
- C. 2.5%
- D. 6.0%

**Answer: A**

**Why A is correct.** 0.6 × 10% + 0.4 × (−5%) = 6% − 2% = 4%.

**Why the others are wrong.**
- **B. 1.0%:** That swaps the weights.
- **C. 2.5%:** That is the plain average of the two returns, ignoring the weights.
- **D. 6.0%:** That is only the first asset's contribution; the second asset's −2% is missing.

### M023 · L3 · Diversification · Theory §1.6

Two uncorrelated assets each have volatility 20%. What is the volatility of a 50/50 portfolio?

- A. 10%
- B. 14.1%
- C. 20%
- D. 2%

**Answer: B**

**Why B is correct.** Var = 0.25 × 0.04 + 0.25 × 0.04 = 0.02, so the sd is √0.02 ≈ 14.1%.

**Why the others are wrong.**
- **A. 10%:** That halves the volatility, which would require the assets to move perfectly in opposition.
- **C. 20%:** That would need correlation 1, with no diversification.
- **D. 2%:** That reads the variance 0.02 as a percentage volatility.

### M024 · L3 · Class-size average · Theory §1.11

A school has three classes of sizes 10, 10 and 40. What is the average class size experienced by a randomly chosen student?

- A. 40
- B. 25
- C. 20
- D. 30

**Answer: D**

**Why D is correct.** Σs²/Σs = (100 + 100 + 1600)/60 = 30.

**Why the others are wrong.**
- **A. 40:** That is the largest class only.
- **B. 25:** That averages 10 and 40 with equal weight, ignoring the numbers of students.
- **C. 20:** That is the average over classes, not over students.

### M025 · L3 · Friendship paradox · Theory §1.11

A group has one hub with 3 friends and three others with 1 friend each. A random friendship is chosen and one of its two people is picked at random. What is the expected number of friends of that person?

- A. 1.75
- B. 1.5
- C. 3
- D. 2

**Answer: D**

**Why D is correct.** Σd²/Σd = (9 + 1 + 1 + 1)/6 = 2, larger than the mean degree 1.5.

**Why the others are wrong.**
- **A. 1.75:** That averages 1.5 and 2 for no reason.
- **B. 1.5:** That is the mean over people, not over friendship ends.
- **C. 3:** That is the hub's degree only.

### M026 · L3 · Survivorship numbers · Theory §1.11

A database holds 80 surviving funds with average return 8%. 20 funds that closed had average return −10%. What is the average over all 100 funds?

- A. 6.4%
- B. −1.0%
- C. 4.4%
- D. 8.0%

**Answer: C**

**Why C is correct.** (80 × 8 + 20 × (−10))/100 = (640 − 200)/100 = 4.4%.

**Why the others are wrong.**
- **A. 6.4%:** That is 0.8 × 8%, with the closed funds' losses left out.
- **B. −1.0%:** That is the unweighted average of 8% and −10%.
- **D. 8.0%:** That is the survivors' average, the biased figure.

### M027 · L3 · Scaled MAD · Theory §1.10

A sample has MAD 2.5. What robust estimate of the standard deviation does this give for roughly normal data?

- A. 2.50
- B. 3.71
- C. 6.25
- D. 1.69

**Answer: B**

**Why B is correct.** σ̂ = 1.4826 × 2.5 = 3.71.

**Why the others are wrong.**
- **A. 2.50:** That treats the MAD as the standard deviation, which is only about 67% of it for normal data.
- **C. 6.25:** That squares the MAD, which has no meaning here.
- **D. 1.69:** That multiplies by 0.6745 instead of dividing by it.

### M028 · L3 · Trimmed mean · Theory §1.10

For 2, 3, 3, 4, 5, 5, 6, 7, 8, 60, what is the 10% trimmed mean?

- A. 5.125
- B. 4.78
- C. 10.3
- D. 5.0

**Answer: A**

**Why A is correct.** Drop the 2 and the 60 and average 3, 3, 4, 5, 5, 6, 7, 8: 41/8 = 5.125.

**Why the others are wrong.**
- **B. 4.78:** That trims only the top value; a 10% trim removes one value from each end.
- **C. 10.3:** That is the ordinary mean, dominated by the value 60.
- **D. 5.0:** That is the median, not the trimmed mean.

### M029 · L3 · Chebyshev for returns · Theory §1.5

Daily returns have mean 0.05% and sd 1%. Without assuming normality, at least what fraction of days have a return within 3 sd of the mean (between −2.95% and 3.05%)?

- A. 99.7%
- B. 66.7%
- C. 88.9%
- D. 75%

**Answer: C**

**Why C is correct.** Chebyshev: at least 1 − 1/9 ≈ 88.9% lie within 3 sd.

**Why the others are wrong.**
- **A. 99.7%:** That is the normal-distribution fraction, which needs the normality assumption.
- **B. 66.7%:** That is 1 − 1/3, using 1/k instead of 1/k².
- **D. 75%:** That is the guarantee for 2 sd, not 3 sd.

### M030 · L3 · Skewness under a linear map · Theory §1.5

X has skewness 1.2. What is the skewness of Y = −3X + 2?

- A. 1.2
- B. −1.2
- C. −3.6
- D. 3.6

**Answer: B**

**Why B is correct.** Skewness is unaffected by shifts and by the size of a scale factor, but a negative factor mirrors the distribution, flipping the sign.

**Why the others are wrong.**
- **A. 1.2:** Multiplying by a negative number flips the sign of the skewness.
- **C. −3.6:** Skewness is a standardised measure, so it does not scale with the factor 3.
- **D. 3.6:** It neither scales with 3 nor keeps its sign.

### M031 · L3 · Bessel numeric · Theory §1.3

A sample of 4 observations has Σ(x − x̄)² = 48. What is the sample variance?

- A. 4
- B. 16
- C. 12
- D. 48

**Answer: B**

**Why B is correct.** s² = 48/(4 − 1) = 16.

**Why the others are wrong.**
- **A. 4:** That divides by 12, which has no meaning here.
- **C. 12:** That divides by n = 4, the population version.
- **D. 48:** That is the sum of squares, not yet divided.

### M032 · L3 · Dollar-cost averaging · Theory §1.8

You buy $100 of a stock each month at prices 10, 20 and 40. What is your average cost per share?

- A. 17.14
- B. 23.33
- C. 20.00
- D. 25.00

**Answer: A**

**Why A is correct.** Shares bought: 10 + 5 + 2.5 = 17.5 for $300, so the cost per share is 300/17.5 = 17.14 (the harmonic mean).

**Why the others are wrong.**
- **B. 23.33:** That is the arithmetic mean of the prices; you buy more shares when the price is low.
- **C. 20.00:** That is the geometric mean (and the median) of the prices.
- **D. 25.00:** That is the midrange, (10 + 40)/2.

### M033 · L3 · Volatility drag · Theory §1.12

An asset has mean return 10% and volatility 30%. Approximately what is its long-run compound growth rate?

- A. 14.5%
- B. 1%
- C. 10%
- D. 5.5%

**Answer: D**

**Why D is correct.** g ≈ μ − σ²/2 = 10% − 4.5% = 5.5%.

**Why the others are wrong.**
- **A. 14.5%:** That adds the drag instead of subtracting it.
- **B. 1%:** That subtracts σ² = 9% in full instead of σ²/2 = 4.5%.
- **C. 10%:** That ignores the drag from volatility.

### M034 · L3 · Annualised Sharpe · Theory §1.12

Daily excess returns have mean 0.04% and sd 1%. What is the annualised Sharpe ratio (252 days)?

- A. 0.040
- B. 0.635
- C. 0.764
- D. 10.08

**Answer: B**

**Why B is correct.** Daily Sharpe = 0.04/1 = 0.04. Annual = 0.04 × √252 ≈ 0.635.

**Why the others are wrong.**
- **A. 0.040:** That is the daily ratio, not annualised.
- **C. 0.764:** That uses √365 calendar days instead of 252 trading days.
- **D. 10.08:** That multiplies the daily ratio by 252, as if the ratio scaled like the mean.

### M035 · L3 · Comparing with CV · Theory §1.3

Stock A has mean 10 and sd 5; stock B has mean 20 and sd 8. Which has less risk per unit of mean?

- A. Neither, since CV cannot compare different means
- B. A, because its mean is smaller
- C. A, because its standard deviation is smaller
- D. B, with CV 0.40 against A's 0.50

**Answer: D**

**Why D is correct.** CV_A = 5/10 = 0.50 and CV_B = 8/20 = 0.40; B has less spread relative to its mean.

**Why the others are wrong.**
- **A. Neither, since CV cannot compare different means:** Comparing spread across different scales is exactly what the CV is for.
- **B. A, because its mean is smaller:** A lower mean does not mean lower relative risk.
- **C. A, because its standard deviation is smaller:** The sd is smaller, but so is the mean; CV compares risk relative to the mean.

### M036 · L3 · Volatility regimes · Theory §1.7

80 calm days have return variance 1 and 20 turbulent days have variance 9, both with mean 0. What is the variance over all 100 days?

- A. 2.6
- B. 1.0
- C. 5.0
- D. 9.0

**Answer: A**

**Why A is correct.** The means are equal, so there is no between part: (80 × 1 + 20 × 9)/100 = 2.6.

**Why the others are wrong.**
- **B. 1.0:** That is the calm days' variance only.
- **C. 5.0:** That is the unweighted average of 1 and 9.
- **D. 9.0:** That is the turbulent days' variance only.

### M037 · L3 · Recovering a loss · Theory §1.12

An investment loses 50%. What gain is needed to get back to the starting value?

- A. 100%
- B. 200%
- C. 50%
- D. 25%

**Answer: A**

**Why A is correct.** 0.5 × (1 + g) = 1 gives g = 1, i.e. +100%.

**Why the others are wrong.**
- **B. 200%:** That would triple the reduced value, well beyond the start.
- **C. 50%:** Gaining 50% of a halved value only reaches 75% of the start.
- **D. 25%:** That is far too small; 25% of half is an eighth of the start.

### M038 · L3 · Reading an ECDF · Theory §1.9

In a sample of n = 40, Fₙ(t) = 0.35. How many observations are at or below t?

- A. 40
- B. 35
- C. 26
- D. 14

**Answer: D**

**Why D is correct.** Fₙ(t) × n = 0.35 × 40 = 14.

**Why the others are wrong.**
- **A. 40:** That is the sample size.
- **B. 35:** That confuses the proportion 0.35 with a count.
- **C. 26:** That is the number above t.

### M039 · L3 · Skew of returns · Theory §1.5

Daily stock returns have negative skewness. What does this mean?

- A. Returns are negative on most trading days of the year.
- B. Large down moves tend to be bigger than large up moves.
- C. The mean return must be negative over any long period.
- D. The excess kurtosis of the returns must be negative.

**Answer: B**

**Why B is correct.** Negative skewness means a longer left tail: crashes are larger than rallies.

**Why the others are wrong.**
- **A. Returns are negative on most trading days of the year.:** Skewness is about the tails' asymmetry, not the sign of typical returns.
- **C. The mean return must be negative over any long period.:** A positive mean is compatible with negative skewness.
- **D. The excess kurtosis of the returns must be negative.:** Skewness and kurtosis are separate measures.

### M040 · L3 · Five-sigma days · Theory §1.12

Equity returns show several moves of 5 standard deviations or more per decade. What does this suggest?

- A. Returns are exactly normal and the sample was unlucky.
- B. The excess kurtosis must be negative.
- C. The tails are heavier than a normal distribution implies.
- D. The data must contain recording errors.

**Answer: C**

**Why C is correct.** Under a normal model such moves would almost never occur, so heavier tails (positive excess kurtosis) are indicated.

**Why the others are wrong.**
- **A. Returns are exactly normal and the sample was unlucky.:** A normal model gives a 5-sd move a chance of about 1 in 3.5 million per day.
- **B. The excess kurtosis must be negative.:** Heavy tails correspond to positive, not negative, excess kurtosis.
- **D. The data must contain recording errors.:** Such moves appear in reliable data.

### M041 · L3 · VaR from data · Theory §1.4

You have 1000 daily losses. Roughly what is the 99% Value at Risk?

- A. the 100th largest loss
- B. the 10th largest loss
- C. the average of the 10 largest losses
- D. the largest loss

**Answer: B**

**Why B is correct.** 1% of 1000 is 10, so the 99% VaR is about the 10th-worst loss.

**Why the others are wrong.**
- **A. the 100th largest loss:** That is the 90% level.
- **C. the average of the 10 largest losses:** That is the expected shortfall, a different measure.
- **D. the largest loss:** That is the 99.9% level, not the 99% level.

### M042 · L3 · Log and simple returns · Theory §1.12

A simple return of 10% corresponds to what log return?

- A. 10.5%
- B. 10.0%
- C. 9.53%
- D. 9.0%

**Answer: C**

**Why C is correct.** ln(1.1) ≈ 0.0953, a bit below the simple return.

**Why the others are wrong.**
- **A. 10.5%:** That adds half of R² instead of subtracting it.
- **B. 10.0%:** That equates the log return to the simple return, which is only approximate for small returns.
- **D. 9.0%:** That subtracts R² (1%) instead of R²/2.

### M043 · L3 · Equal means · Theory §1.7

Two groups have the same mean. Group 1 has 30 values with variance 4 and group 2 has 70 values with variance 16. What is the total variance?

- A. 16.0
- B. 12.4
- C. 20.0
- D. 10.0

**Answer: B**

**Why B is correct.** Equal means mean no between component: (30 × 4 + 70 × 16)/100 = 12.4.

**Why the others are wrong.**
- **A. 16.0:** That is the larger group's variance only.
- **C. 20.0:** That adds the variances.
- **D. 10.0:** That is the unweighted average of 4 and 16.

### M044 · L3 · Transforming variables · Theory §1.6

X and Y have correlation 0.6. What is the correlation between U = X + 3 and V = −2Y?

- A. 1.2
- B. 0.6
- C. −1.2
- D. −0.6

**Answer: D**

**Why D is correct.** Shifts do not matter, scale sizes cancel, and a single negative factor flips the sign: r = −0.6.

**Why the others are wrong.**
- **A. 1.2:** Correlation cannot exceed 1 in absolute value.
- **B. 0.6:** A negative multiplier flips the sign of the correlation.
- **C. −1.2:** Correlation cannot exceed 1 in absolute value and does not scale with the factor 2.

### M045 · L3 · Units of covariance · Theory §1.6

X is height in metres and Y is weight in kilograms. In what units is Cov(X, Y)?

- A. metres per kilogram
- B. kilograms squared
- C. no units
- D. metre-kilograms

**Answer: D**

**Why D is correct.** Cov(X, Y) averages products of deviations, so its units are the product of the units.

**Why the others are wrong.**
- **A. metres per kilogram:** Covariance multiplies the units; it does not divide them.
- **B. kilograms squared:** That would be the units of Var(Y).
- **C. no units:** That is the correlation, not the covariance.

### M046 · L3 · IQR with interpolation · Theory §1.4

For 2, 4, 7, 8, 10, 13, 21, what is the IQR using linear interpolation?

- A. 6.0
- B. 5.5
- C. 9.0
- D. 19.0

**Answer: A**

**Why A is correct.** Q1 sits at position 2.5 (5.5) and Q3 at position 5.5 (11.5), so IQR = 6.

**Why the others are wrong.**
- **B. 5.5:** That is Q1 alone, not Q3 − Q1.
- **C. 9.0:** That uses the median of each half (Tukey hinges), 13 − 4, a different convention.
- **D. 19.0:** That is the range, 21 − 2.

### M047 · L3 · MAD of normal data · Theory §1.10

For normal data with standard deviation 4, what MAD is expected?

- A. 4.00
- B. 5.93
- C. 2.00
- D. 2.70

**Answer: D**

**Why D is correct.** MAD ≈ 0.6745σ = 0.6745 × 4 ≈ 2.70.

**Why the others are wrong.**
- **A. 4.00:** The MAD is about 67% of σ for normal data, not equal to it.
- **B. 5.93:** That multiplies σ by 1.4826, which is the conversion in the other direction.
- **C. 2.00:** That is σ/2, which is not the relation.

### M048 · L3 · Comparing extremeness · Theory §1.4

A stock rises 3% on a day when the daily sd is 1%. Another rises 5% over a month when the monthly sd is 4%. Which move is more extreme relative to its own scale?

- A. they are equally extreme
- B. the +3% day (z = 3)
- C. the +5% month (z = 1.25)
- D. they cannot be compared

**Answer: B**

**Why B is correct.** z = 3/1 = 3 for the day and z = 5/4 = 1.25 for the month.

**Why the others are wrong.**
- **A. they are equally extreme:** The z-scores 3 and 1.25 differ.
- **C. the +5% month (z = 1.25):** That z-score is smaller, so it is less extreme.
- **D. they cannot be compared:** z-scores exist precisely to compare across scales.

### M049 · L3 · Simpson numbers · Theory §1.7

Easy cases: A succeeds 9/10, B succeeds 80/100. Hard cases: A succeeds 30/100, B succeeds 2/10. What is the pattern?

- A. A is better within each group and better overall.
- B. The two treatments are equal overall.
- C. B is better within each group and better overall.
- D. A is better within each group, yet B is better overall.

**Answer: D**

**Why D is correct.** A: 90% and 30%; B: 80% and 20%. Overall A = 39/110 and B = 82/110, so B wins overall: Simpson's paradox.

**Why the others are wrong.**
- **A. A is better within each group and better overall.:** Pooling gives A 39/110 ≈ 35% against B's 82/110 ≈ 75%.
- **B. The two treatments are equal overall.:** The overall rates differ strongly.
- **C. B is better within each group and better overall.:** A has the higher rate in both groups.

### M050 · L3 · Assumptions of √T · Theory §1.12

Which condition is needed for the volatility over T days to equal σ√T?

- A. Daily returns are uncorrelated with the same variance.
- B. Daily returns are all positive numbers on every day.
- C. Daily returns have an average of exactly zero.
- D. Daily returns are normally distributed around their mean.

**Answer: A**

**Why A is correct.** Var(sum) = Tσ² requires zero covariances between days and a common variance.

**Why the others are wrong.**
- **B. Daily returns are all positive numbers on every day.:** Signs do not matter for the variance of a sum.
- **C. Daily returns have an average of exactly zero.:** A non-zero mean does not change the variance of the sum.
- **D. Daily returns are normally distributed around their mean.:** Normality is not required; only the variance structure matters.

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

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Quartiles use linear interpolation (Theory §1.4) and sample variances divide by n−1 unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### H001 · L5 · Lognormal skewness · Theory §1.12

S = e^Z with Z normal with mean 0 and sd 0.5. What is the skewness of S?

- A. 1.75
- B. 0
- C. 3.28
- D. 0.53

**Answer: A**

**Why A is correct.** Skewness = (e^σ² + 2)√(e^σ² − 1) = 3.284 × 0.533 ≈ 1.75, even though Z is perfectly symmetric.

**Why the others are wrong.**
- **B. 0:** S is a positive, right-skewed variable; only Z itself is symmetric.
- **C. 3.28:** That is e^σ² + 2, one factor of the skewness formula; it must be multiplied by √(e^σ² − 1).
- **D. 0.53:** That is √(e^σ² − 1), the coefficient of variation of S, not its skewness.

### H002 · L5 · Minimum-variance weight · Theory §1.6

Asset X has volatility 20% and asset Y has volatility 30%; their correlation is 0.5. What weight on X minimises the portfolio variance?

- A. 0.69
- B. 0.857
- C. 0.50
- D. 0.60

**Answer: B**

**Why B is correct.** w* = (σ_Y² − ρσ_Xσ_Y)/(σ_X² + σ_Y² − 2ρσ_Xσ_Y) = (0.09 − 0.03)/(0.07) = 6/7 ≈ 0.857.

**Why the others are wrong.**
- **A. 0.69:** That is the optimal weight when the correlation is 0, not 0.5.
- **C. 0.50:** Equal weights are not optimal; X is the less volatile asset and deserves more weight.
- **D. 0.60:** That is σ_Y/(σ_X + σ_Y), a rule that ignores the correlation.

### H003 · L4 · DKW sample size · Theory §1.9

Using the DKW inequality P(sup|Fₙ − F| > ε) ≤ 2e^(−2nε²), what sample size guarantees sup|Fₙ − F| ≤ 0.05 with probability at least 95%?

- A. 369
- B. 37
- C. 1476
- D. 738

**Answer: D**

**Why D is correct.** Require 2e^(−2nε²) ≤ 0.05, i.e. n ≥ ln(40)/(2ε²) = 3.689/0.005 = 737.8, so n = 738.

**Why the others are wrong.**
- **A. 369:** That drops the factor 2 in the exponent, halving the correct answer.
- **B. 37:** That forgets to square ε.
- **C. 1476:** That drops the factor 2 in front of nε², doubling the correct answer.

### H004 · L5 · Skewness–kurtosis bound · Theory §1.5

A distribution has skewness 2. Which kurtosis value is impossible?

- A. 5
- B. 12
- C. 4
- D. 7

**Answer: C**

**Why C is correct.** Kurtosis ≥ 1 + γ² = 5 for γ = 2, so a kurtosis of 4 cannot occur.

**Why the others are wrong.**
- **A. 5:** The bound is kurtosis ≥ 1 + skewness² = 5; the value 5 is attained by a two-point distribution.
- **B. 12:** 12 is above the lower bound of 5, so it is possible.
- **D. 7:** 7 is above the lower bound of 5, so it is possible.

### H005 · L4 · Averaging Cauchy data · Theory §1.12

You average 100 independent standard Cauchy observations. What is the distribution of the average?

- A. tightly concentrated around 0 as the sample grows large
- B. Cauchy, but with spread reduced to 1/100 of a single draw
- C. standard Cauchy, the same as a single observation
- D. normal, with standard deviation 1/10 of a single draw

**Answer: C**

**Why C is correct.** The characteristic function of the average is (e^(−|t|/n))ⁿ = e^(−|t|), the same as a single Cauchy variable.

**Why the others are wrong.**
- **A. tightly concentrated around 0 as the sample grows large:** There is no mean to converge to; the average is as wild as one observation.
- **B. Cauchy, but with spread reduced to 1/100 of a single draw:** The spread does not shrink; the characteristic function of the average is e^(−|t|) again.
- **D. normal, with standard deviation 1/10 of a single draw:** The central limit theorem does not apply without a finite variance.

### H006 · L5 · Waiting for a bus · Theory §1.11

Bus gaps are 2 or 8 minutes with equal probability. You arrive at a random time. What is the expected wait?

- A. 3.4 minutes
- B. 2.5 minutes
- C. 4.25 minutes
- D. 5.0 minutes

**Answer: A**

**Why A is correct.** E[G] = 5, E[G²] = 34, so the expected wait is E[G²]/(2E[G]) = 34/10 = 3.4.

**Why the others are wrong.**
- **B. 2.5 minutes:** That is half the mean gap, ignoring that you are likelier to land in a long gap.
- **C. 4.25 minutes:** That is E[G²]/(2 × 4), mixing up the denominator.
- **D. 5.0 minutes:** That is the full mean gap, which applies only to exponential gaps.

### H007 · L4 · Average of correlated variables · Theory §1.6

Four variables each have variance 1 and every pair has correlation 0.5. What is the variance of their average?

- A. 0.50
- B. 0.625
- C. 0.25
- D. 0.375

**Answer: B**

**Why B is correct.** Var(X̄) = σ²[1/n + (n − 1)ρ/n] = 0.25 + 0.375 = 0.625.

**Why the others are wrong.**
- **A. 0.50:** That is ρσ², the limit as the number of variables grows.
- **C. 0.25:** That is σ²/n, correct only for uncorrelated variables.
- **D. 0.375:** That is only the covariance part; the σ²/n part is missing.

### H008 · L5 · Autocorrelation and √T · Theory §1.12

Daily returns have lag-1 autocorrelation 0.2 and no other correlation. Over 100 days, how does the true volatility compare with the σ√100 rule?

- A. about 18% lower
- B. about 18% higher
- C. exactly the same
- D. about 40% higher

**Answer: B**

**Why B is correct.** Variance = σ²(100 + 2 × 99 × 0.2) = 139.6σ², so the volatility is √1.396 ≈ 1.18 times σ√100.

**Why the others are wrong.**
- **A. about 18% lower:** Positive autocorrelation increases the risk of a long horizon.
- **C. exactly the same:** The rule needs uncorrelated returns; here lag-1 correlation adds 2(T − 1)ρσ² to the variance.
- **D. about 40% higher:** That is the increase in the variance (1.396×), not in the volatility.

### H009 · L4 · Breakdown count · Theory §1.10

A sample has 21 values. What is the largest number that can be replaced by arbitrarily large values while the median stays finite?

- A. 10
- B. 11
- C. 20
- D. 5

**Answer: A**

**Why A is correct.** The median is the 11th smallest. With k values sent to +∞, it stays finite while 21 − k ≥ 11, i.e. k ≤ 10.

**Why the others are wrong.**
- **B. 11:** Replacing 11 values would let the corrupted values occupy the 11th position, which is the median.
- **C. 20:** Replacing 20 values leaves one good value, but the median is then a corrupted one.
- **D. 5:** That is a quarter of the data, the IQR's breakdown count, not the median's.

### H010 · L5 · Merging running summaries · Theory §1.7

Two summaries (n, mean, M₂) are (3, 4, 8) and (5, 14, 40). What is M₂ of the combined data?

- A. 187.5
- B. 148
- C. 48
- D. 235.5

**Answer: D**

**Why D is correct.** M₂ = M₂₁ + M₂₂ + δ² n₁n₂/(n₁ + n₂) = 8 + 40 + 100 × 15/8 = 235.5.

**Why the others are wrong.**
- **A. 187.5:** That is the between-group term alone; the within-group sum 48 is missing.
- **B. 148:** That adds δ² = 100 without the weight n₁n₂/(n₁ + n₂) = 15/8.
- **C. 48:** That is M₂ of group 1 plus M₂ of group 2; the gap between the means is missing.

### H011 · L5 · Same growth, different risk · Theory §1.12

Asset X has mean 8% and volatility 20%; asset Y has mean 6.5% and volatility 10%. Approximately how do their long-run compound growth rates compare?

- A. They are about equal, near 6%.
- B. X grows about 1.5 points faster.
- C. Y grows about 1.5 points faster.
- D. X grows at 8% and Y at 6.5%.

**Answer: A**

**Why A is correct.** g ≈ μ − σ²/2: X gives 8% − 2% = 6% and Y gives 6.5% − 0.5% = 6%.

**Why the others are wrong.**
- **B. X grows about 1.5 points faster.:** That compares the arithmetic means and ignores the larger drag σ²/2 = 2% on X.
- **C. Y grows about 1.5 points faster.:** Y's drag is only 0.5%, but its mean is also lower; the net growth is the same as X's.
- **D. X grows at 8% and Y at 6.5%.:** Those are the arithmetic means, not the compound growth rates.

### H012 · L5 · Kurtosis of a Bernoulli · Theory §1.5

What is the (non-excess) kurtosis of a Bernoulli(0.1) variable?

- A. 11.11
- B. 3.00
- C. 5.11
- D. 8.11

**Answer: D**

**Why D is correct.** κ = (1 − 3pq)/(pq) = (1 − 0.27)/0.09 = 8.11, which equals 1 + γ² for this two-point law.

**Why the others are wrong.**
- **A. 11.11:** That is 1/(pq), a partial expression without the −3 adjustment in the formula (1 − 3pq)/(pq).
- **B. 3.00:** That is the kurtosis of a normal distribution.
- **C. 5.11:** That is the excess kurtosis; the question asks for the kurtosis itself.

### H013 · L5 · Extremal Chebyshev law · Theory §1.5

A distribution on {−3σ, 0, +3σ} (with mean 0 and variance σ²) attains Chebyshev's bound for k = 3. What probability does it put on 0?

- A. 17/18
- B. 1/18
- C. 8/9
- D. 1/9

**Answer: C**

**Why C is correct.** Mass 1/(2k²) = 1/18 at each end gives variance 2 × (1/18) × 9σ² = σ², so the mass at 0 is 1 − 1/9 = 8/9.

**Why the others are wrong.**
- **A. 17/18:** That would leave only 1/18 on the two ends together, which would give too small a variance.
- **B. 1/18:** That is the probability at each of ±3σ.
- **D. 1/9:** That is the total probability at ±3σ, not at 0.

### H014 · L5 · Mean–median gap · Theory §1.2

A distribution has standard deviation 5. What is the best universal upper bound on |mean − median|?

- A. There is no bound.
- B. 2.5
- C. 5
- D. 10

**Answer: C**

**Why C is correct.** |mean − median| ≤ E|X − μ| ≤ σ, so the gap cannot exceed one standard deviation.

**Why the others are wrong.**
- **A. There is no bound.:** The inequality |mean − median| ≤ σ holds for every distribution.
- **B. 2.5:** No bound this small holds: two-point distributions with probabilities near ½ get arbitrarily close to a gap of σ.
- **D. 10:** That exceeds σ, which the inequality forbids.

### H015 · L4 · Limit of diversification · Theory §1.6

Each of many assets has volatility 20% and every pair has correlation 0.3. What does the variance of an equal-weight portfolio approach as the number of assets grows?

- A. 0
- B. 0.012
- C. 0.11
- D. 0.04

**Answer: B**

**Why B is correct.** Var → ρσ² = 0.3 × 0.04 = 0.012 (a volatility of about 11%).

**Why the others are wrong.**
- **A. 0:** Diversification removes only the part σ²/n; the common part ρσ² remains.
- **C. 0.11:** That is the volatility √0.012, not the variance.
- **D. 0.04:** That is a single asset's variance; diversification has removed part of it.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| H001 | A | H002 | B | H003 | D | H004 | C | H005 | C |
| H006 | A | H007 | B | H008 | B | H009 | A | H010 | D |
| H011 | A | H012 | D | H013 | C | H014 | C | H015 | B |

*Answer-position balance: {'A': 4, 'B': 4, 'C': 4, 'D': 3}.*
