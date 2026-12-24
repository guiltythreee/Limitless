# Statistics · Chapter 1 — Easy MCQs (100)

**Descriptive Statistics and Heavy Tails · Limitless Statistics Archive**

Levels L1–L2: definitions, one-step computations and the basic ideas of the chapter.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Quartiles use linear interpolation (Theory §1.4) and sample variances divide by n−1 unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### E001 · L1 · Mean · Theory §1.2

What is the mean of the data 3, 5, 7, 9, 21?

- A. 11.25
- B. 7
- C. 9
- D. 45

**Answer: C**

**Why C is correct.** The sum is 3 + 5 + 7 + 9 + 21 = 45 and there are 5 values, so the mean is 45/5 = 9.

**Why the others are wrong.**
- **A. 11.25:** This divides the sum 45 by 4 instead of by the number of values, 5.
- **B. 7:** That is the median, the middle value of the sorted list, not the mean.
- **D. 45:** That is the sum of the data; the mean divides the sum by n.

### E002 · L1 · Median · Theory §1.2

What is the median of the (unsorted) data 9, 3, 12, 1, 5?

- A. 5
- B. 12
- C. 3
- D. 6

**Answer: A**

**Why A is correct.** Sorted: 1, 3, 5, 9, 12. With n = 5 the median is the 3rd value, which is 5.

**Why the others are wrong.**
- **B. 12:** That is the middle entry of the list as written. The median needs the data sorted first.
- **C. 3:** That is the 2nd smallest value, not the middle one.
- **D. 6:** That is the mean (30/5), a different measure of centre.

### E003 · L1 · Median · Theory §1.2

What is the median of 2, 4, 8, 10, 12, 20?

- A. 9.33
- B. 10
- C. 8
- D. 9

**Answer: D**

**Why D is correct.** With n = 6 the median is the average of the 3rd and 4th sorted values: (8 + 10)/2 = 9.

**Why the others are wrong.**
- **A. 9.33:** That is the mean (56/6), not the median.
- **B. 10:** That is only the upper of the two middle values.
- **C. 8:** That is only the lower of the two middle values.

### E004 · L1 · Mode · Theory §1.2

What is the mode of 4, 7, 4, 9, 7, 4, 2?

- A. 9
- B. 7
- C. 4
- D. 5.29

**Answer: C**

**Why C is correct.** The mode is the most frequent value. The value 4 appears three times, more than any other.

**Why the others are wrong.**
- **A. 9:** That is the largest value, which has nothing to do with frequency.
- **B. 7:** The value 7 appears twice, but 4 appears three times.
- **D. 5.29:** That is the mean (37/7); the mode is the most frequent value, not an average.

### E005 · L2 · Outliers and location · Theory §1.2

The data 10, 11, 12, 13, 14 have mean 12 and median 12. If 14 is replaced by 140, what are the new median and mean?

- A. median 37.2, mean 37.2
- B. median 12, mean 12
- C. median 12, mean 37.2
- D. median 37.2, mean 12

**Answer: C**

**Why C is correct.** Sorted: 10, 11, 12, 13, 140. The median is still the 3rd value, 12. The mean is 186/5 = 37.2. The median uses only order; the mean uses size.

**Why the others are wrong.**
- **A. median 37.2, mean 37.2:** The median depends only on the order of the values, so it does not follow the outlier.
- **B. median 12, mean 12:** The mean uses the size of every value, so it cannot stay at 12.
- **D. median 37.2, mean 12:** The two are swapped. The mean is the one that chases the large value.

### E006 · L2 · Weighted mean · Theory §1.2

Quizzes count 60% and the exam 40% of a grade. A student has a quiz average of 70 and an exam score of 90. What is the overall grade?

- A. 80
- B. 82
- C. 36
- D. 78

**Answer: D**

**Why D is correct.** Overall = 0.6 × 70 + 0.4 × 90 = 42 + 36 = 78.

**Why the others are wrong.**
- **A. 80:** This is the plain average of 70 and 90, which ignores the weights.
- **B. 82:** This applies the weights the wrong way round (40% to the quizzes and 60% to the exam).
- **C. 36:** This is only the exam's contribution 0.4 × 90; the quiz contribution 42 is missing.

### E007 · L1 · Deviations · Theory §1.2

For any data set, the sum of the deviations Σ(xᵢ − x̄) from the sample mean always equals what?

- A. the variance
- B. 0
- C. the sum of the data
- D. n − 1

**Answer: B**

**Why B is correct.** Σ(xᵢ − x̄) = Σxᵢ − n x̄ = n x̄ − n x̄ = 0. The mean is the balance point: positive and negative deviations cancel exactly.

**Why the others are wrong.**
- **A. the variance:** The variance sums the squared deviations, which are never negative; the plain sum of deviations cancels out.
- **C. the sum of the data:** The sum of the data is Σxᵢ. The deviations subtract the mean, which removes it.
- **D. n − 1:** That number appears as a divisor in the sample variance, not as the sum of deviations.

### E008 · L1 · What the mean minimises · Theory §1.2

Which value of c makes Σ(xᵢ − c)² as small as possible?

- A. the midrange (max + min)/2
- B. the mode
- C. the median
- D. the mean

**Answer: D**

**Why D is correct.** Differentiating Σ(xᵢ − c)² gives −2Σ(xᵢ − c) = 0, so c = x̄.

**Why the others are wrong.**
- **A. the midrange (max + min)/2:** The midrange uses only two values and does not minimise either sum.
- **B. the mode:** The mode is just the most frequent value; it has no minimising property.
- **C. the median:** The median minimises the sum of absolute deviations Σ|xᵢ − c|, not the squared ones.

### E009 · L1 · Shifting data · Theory §1.2

Every value in a data set with mean 20 is increased by 5. What is the new mean?

- A. 100
- B. 25
- C. 20
- D. 5

**Answer: B**

**Why B is correct.** If yᵢ = xᵢ + 5 then ȳ = x̄ + 5 = 25.

**Why the others are wrong.**
- **A. 100:** That multiplies the mean by 5 instead of adding 5.
- **C. 20:** A shift moves every value, so it moves the mean by the same amount; only spread measures are unaffected.
- **D. 5:** That is just the amount added, not the new mean.

### E010 · L1 · Scaling data · Theory §1.2

Every value in a data set with mean 8 is multiplied by 3. What is the new mean?

- A. 11
- B. 24
- C. 2.67
- D. 8

**Answer: B**

**Why B is correct.** If yᵢ = 3xᵢ then ȳ = 3x̄ = 24.

**Why the others are wrong.**
- **A. 11:** That adds 3 to the mean instead of multiplying by 3.
- **C. 2.67:** That divides by 3 instead of multiplying.
- **D. 8:** Multiplying every value by 3 multiplies their average by 3.

### E011 · L1 · Range · Theory §1.3

What is the range of 4, 9, 15, 2, 11?

- A. 6.5
- B. 17
- C. 13
- D. 15

**Answer: C**

**Why C is correct.** Range = max − min = 15 − 2 = 13.

**Why the others are wrong.**
- **A. 6.5:** That is half of the range.
- **B. 17:** That is max + min; the range is max − min.
- **D. 15:** That is the maximum, not the range.

### E012 · L1 · Sample variance · Theory §1.3

The sample variance of n observations divides the sum of squared deviations by which number?

- A. n − 2
- B. n − 1
- C. n
- D. n + 1

**Answer: B**

**Why B is correct.** Using x̄ in place of μ uses up one degree of freedom, so we divide by n − 1 (Bessel's correction).

**Why the others are wrong.**
- **A. n − 2:** Only one degree of freedom is used up by estimating the mean, not two.
- **C. n:** That gives the population variance, or a sample variance that is too small on average.
- **D. n + 1:** Dividing by more than n would make the estimate even smaller; nothing in the theory calls for it.

### E013 · L2 · Population variance · Theory §1.3

Treating 2, 4, 4, 4, 5, 5, 7, 9 as a complete population, what is its variance?

- A. 4
- B. 4.571
- C. 2
- D. 32

**Answer: A**

**Why A is correct.** The mean is 5, the sum of squared deviations is 32, and 32/8 = 4.

**Why the others are wrong.**
- **B. 4.571:** That divides the sum of squared deviations (32) by 7, which is the sample variance.
- **C. 2:** That is the standard deviation, the square root of the variance.
- **D. 32:** That is the sum of squared deviations, not yet divided by N.

### E014 · L2 · Sample standard deviation · Theory §1.3

What is the sample standard deviation of 3, 7, 7, 19?

- A. 6.00
- B. 144
- C. 48
- D. 6.93

**Answer: D**

**Why D is correct.** The mean is 9 and Σ(x − x̄)² = 144. So s² = 144/3 = 48 and s = √48 ≈ 6.93.

**Why the others are wrong.**
- **A. 6.00:** That divides by n = 4 (the population version, √36).
- **B. 144:** That is the sum of squared deviations, with no division and no square root.
- **C. 48:** That is the sample variance; the standard deviation is its square root.

### E015 · L1 · Units · Theory §1.3

Heights are measured in metres. In what units is the sample standard deviation?

- A. metres
- B. no units
- C. metres per observation
- D. square metres

**Answer: A**

**Why A is correct.** The standard deviation is the square root of the variance, which returns it to the original unit.

**Why the others are wrong.**
- **B. no units:** That describes a z-score or a correlation, not a standard deviation.
- **C. metres per observation:** Dividing by the number of observations does not change the units of the measurement.
- **D. square metres:** Square metres are the units of the variance, not the standard deviation.

### E016 · L2 · Scaling and variance · Theory §1.3

A data set has variance 5. Every value is multiplied by 3. What is the new variance?

- A. 5
- B. 8
- C. 45
- D. 15

**Answer: C**

**Why C is correct.** Var(3X) = 3² Var(X) = 9 × 5 = 45.

**Why the others are wrong.**
- **A. 5:** Scaling changes spread, so the variance cannot stay the same.
- **B. 8:** That adds 3 to the variance; adding does not describe multiplying the data.
- **D. 15:** That multiplies the variance by 3; variance scales with the square of the factor.

### E017 · L1 · Shift and spread · Theory §1.3

Every value in a data set with standard deviation 4 is increased by 100. What is the new standard deviation?

- A. 400
- B. 104
- C. 2
- D. 4

**Answer: D**

**Why D is correct.** Shifting every value by the same amount leaves all distances between values, and so the spread, unchanged.

**Why the others are wrong.**
- **A. 400:** That multiplies by 100, but the data were shifted, not scaled.
- **B. 104:** A shift moves the centre; it does not add to the spread.
- **C. 2:** Nothing about a shift halves the spread.

### E018 · L1 · Coefficient of variation · Theory §1.3

A data set has mean 50 and standard deviation 10. What is its coefficient of variation?

- A. 0.02
- B. 0.2
- C. 60
- D. 5

**Answer: B**

**Why B is correct.** CV = sd/mean = 10/50 = 0.2, i.e. 20%.

**Why the others are wrong.**
- **A. 0.02:** That is off by a factor of 10; 10/50 = 0.2.
- **C. 60:** That is mean + sd, which is not a ratio.
- **D. 5:** That is mean/sd, the reciprocal of the CV.

### E019 · L2 · Degrees of freedom · Theory §1.3

Why is there only n − 1 independent information in the deviations xᵢ − x̄?

- A. The largest observation is always discarded before computing them.
- B. The deviations are always independent random variables of equal size.
- C. They must sum to zero, so one is determined by the rest.
- D. The mean of the deviations equals the variance of the data.

**Answer: C**

**Why C is correct.** Because Σ(xᵢ − x̄) = 0, once n − 1 deviations are known the last is fixed. That is why there are n − 1 degrees of freedom.

**Why the others are wrong.**
- **A. The largest observation is always discarded before computing them.:** No observation is discarded; all n values are used in the deviations.
- **B. The deviations are always independent random variables of equal size.:** They are tied together by the constraint Σ(xᵢ − x̄) = 0, so they are not independent.
- **D. The mean of the deviations equals the variance of the data.:** The mean of the deviations is 0, not the variance.

### E020 · L2 · MAD · Theory §1.3

What is the median absolute deviation (MAD) of 1, 3, 5, 7, 9?

- A. 4
- B. 5
- C. 2
- D. 2.4

**Answer: C**

**Why C is correct.** The median is 5. The absolute deviations are 4, 2, 0, 2, 4; sorted 0, 2, 2, 4, 4. Their median is 2.

**Why the others are wrong.**
- **A. 4:** That is the largest absolute deviation, not the median of them.
- **B. 5:** That is the median of the data, not of the absolute deviations.
- **D. 2.4:** That is the mean absolute deviation (12/5), a different statistic.

### E021 · L1 · IQR · Theory §1.4

The interquartile range is defined as which of the following?

- A. Q3 + Q1
- B. Q3 − Q1
- C. max − min
- D. median − Q1

**Answer: B**

**Why B is correct.** The IQR is the width of the middle half of the data: Q3 − Q1.

**Why the others are wrong.**
- **A. Q3 + Q1:** Adding the quartiles gives nothing about spread.
- **C. max − min:** That is the range, which is sensitive to extremes.
- **D. median − Q1:** That is only half of the interquartile range when the data are symmetric.

### E022 · L1 · Zero variance · Theory §1.3

When is the variance of a data set equal to zero?

- A. when the data are symmetric
- B. when all the values are identical
- C. when the mean is zero
- D. when the median equals the mean

**Answer: B**

**Why B is correct.** Variance is the average squared deviation; it is zero only if every deviation is zero, i.e. all values equal the mean.

**Why the others are wrong.**
- **A. when the data are symmetric:** Symmetric data can be widely spread; symmetry says nothing about the variance being zero.
- **C. when the mean is zero:** A set like −1, 1 has mean zero but a positive variance.
- **D. when the median equals the mean:** Symmetric data have this property and still have spread.

### E023 · L1 · z-score · Theory §1.4

A score of 85 comes from data with mean 70 and standard deviation 5. What is its z-score?

- A. 0.33
- B. 15
- C. 17
- D. 3

**Answer: D**

**Why D is correct.** z = (x − mean)/sd = (85 − 70)/5 = 3.

**Why the others are wrong.**
- **A. 0.33:** That divides the wrong way round (5/15).
- **B. 15:** That is the raw deviation 85 − 70; it still has to be divided by the standard deviation.
- **C. 17:** That is 85 − 70 + 2, which has no basis in the formula.

### E024 · L1 · Median as a quantile · Theory §1.4

The median is which percentile?

- A. the 50th
- B. the percentile equal to the mean
- C. the 25th
- D. the 75th

**Answer: A**

**Why A is correct.** Half the data lie at or below the median, so it is the 0.5-quantile, the 50th percentile.

**Why the others are wrong.**
- **B. the percentile equal to the mean:** The mean can sit anywhere in the distribution, so this is not a fixed percentile.
- **C. the 25th:** That is the first quartile, Q1.
- **D. the 75th:** That is the third quartile, Q3.

### E025 · L2 · Quartile by interpolation · Theory §1.4

Using linear interpolation (position h = 1 + p(n − 1)), what is Q1 of 1, 3, 4, 7, 8, 9, 12, 14, 20?

- A. 4
- B. 3
- C. 3.5
- D. 5.5

**Answer: A**

**Why A is correct.** With n = 9, h = 1 + 0.25 × 8 = 3 exactly, so Q1 is the 3rd sorted value, 4.

**Why the others are wrong.**
- **B. 3:** That is the 2nd value; the position is h = 1 + 0.25 × 8 = 3, so the 3rd value.
- **C. 3.5:** This uses the position (n + 1)p = 2.5, a different convention from the one stated.
- **D. 5.5:** There is no step in the method that averages the 3rd and 4th values here.

### E026 · L2 · Outlier fence · Theory §1.4

A data set has Q1 = 10 and Q3 = 20. What is the upper Tukey fence?

- A. 21.5
- B. 30
- C. 35
- D. 50

**Answer: C**

**Why C is correct.** IQR = 10, so the upper fence is Q3 + 1.5 × IQR = 20 + 15 = 35.

**Why the others are wrong.**
- **A. 21.5:** That adds 1.5 to Q3 instead of 1.5 times the IQR.
- **B. 30:** That adds one IQR to Q3; the rule uses 1.5 IQRs.
- **D. 50:** That adds 3 IQRs to Q3, which is the threshold some texts use for 'extreme' outliers.

### E027 · L1 · Meaning of a flag · Theory §1.4

A value above the upper Tukey fence is best described as what?

- A. the most frequent value of the data
- B. an estimate of the median of the data
- C. a potential outlier worth investigating
- D. an error that should be deleted from the data

**Answer: C**

**Why C is correct.** The 1.5 × IQR rule is a screening heuristic. It flags values for inspection, not for automatic removal.

**Why the others are wrong.**
- **A. the most frequent value of the data:** Being extreme has nothing to do with being the most frequent.
- **B. an estimate of the median of the data:** An extreme value is far from the median, not an estimate of it.
- **D. an error that should be deleted from the data:** A flag does not prove the value is wrong; real extreme values exist.

### E028 · L1 · Percentile rank · Theory §1.4

A student is at the 82nd percentile. What does that mean?

- A. The student scored 82 marks
- B. 18% of the students scored at or below this student
- C. 82 students scored lower
- D. 82% of the students scored at or below this student

**Answer: D**

**Why D is correct.** The 82nd percentile has 82% of the data at or below it.

**Why the others are wrong.**
- **A. The student scored 82 marks:** Percentile rank is a position in the ranking, not a mark.
- **B. 18% of the students scored at or below this student:** That is the reverse; 82% are at or below.
- **C. 82 students scored lower:** A percentage of students, not a count of students.

### E029 · L1 · Skew · Theory §1.5

A distribution with positive skewness has what shape?

- A. no tails at all
- B. a longer tail to the left
- C. a longer tail to the right
- D. two equal tails

**Answer: C**

**Why C is correct.** Positive skewness comes from large positive cubed deviations, i.e. a long right tail.

**Why the others are wrong.**
- **A. no tails at all:** Every distribution has tails; skewness describes their imbalance.
- **B. a longer tail to the left:** That is negative skewness.
- **D. two equal tails:** That is symmetry, with skewness near zero.

### E030 · L1 · Mean versus median · Theory §1.5

A data set has a mean larger than its median. What does this tend to suggest?

- A. that the data contain no outliers
- B. a long left tail
- C. a long right tail (positive skew)
- D. exactly symmetric data

**Answer: C**

**Why C is correct.** Large values pull the mean up but barely move the median, so mean > median usually signals a right tail.

**Why the others are wrong.**
- **A. that the data contain no outliers:** Mean and median can differ with or without outliers; the gap points to skew.
- **B. a long left tail:** A left tail pulls the mean below the median.
- **D. exactly symmetric data:** Symmetric data have mean equal to the median.

### E031 · L1 · Normal kurtosis · Theory §1.5

What is the excess kurtosis of a normal distribution?

- A. 1
- B. −3
- C. 3
- D. 0

**Answer: D**

**Why D is correct.** Excess kurtosis = kurtosis − 3, and the normal distribution has kurtosis 3, so its excess kurtosis is 0.

**Why the others are wrong.**
- **A. 1:** That is the smallest possible kurtosis, attained by a symmetric two-point distribution.
- **B. −3:** A value of −3 would arise only if the kurtosis were 0; the normal has kurtosis 3, so subtracting 3 leaves exactly 0.
- **C. 3:** That is the kurtosis (not the excess) of a normal distribution.

### E032 · L1 · Excess kurtosis · Theory §1.5

A distribution has positive excess kurtosis. Which statement is guaranteed by the definition?

- A. Its skewness is positive.
- B. Its standardised fourth central moment exceeds 3.
- C. Its density has a sharper peak than the normal density.
- D. Its tails are asymptotically heavier than normal tails.

**Answer: B**

**Why B is correct.** Excess kurtosis is the standardised fourth central moment (kurtosis) minus 3. Positive excess therefore means the standardised fourth moment is greater than 3.

**Why the others are wrong.**
- **A.** Skewness is a separate third-moment measure; positive excess kurtosis does not determine its sign.
- **C.** A fourth-moment value does not by itself determine the height or shape of the central peak.
- **D.** Asymptotic tail decay is a separate property and cannot be inferred from the fourth moment alone.

### E033 · L2 · Chebyshev · Theory §1.5

Nothing is known about the shape of a distribution. At least what fraction lies within 2 standard deviations of the mean?

- A. 50%
- B. 75%
- C. 68%
- D. 95%

**Answer: B**

**Why B is correct.** Chebyshev: at least 1 − 1/k² lies within k sd. For k = 2 that is 1 − 1/4 = 75%.

**Why the others are wrong.**
- **A. 50%:** Chebyshev guarantees more than that for k = 2.
- **C. 68%:** That is the normal figure for 1 sd.
- **D. 95%:** That is the figure for a normal distribution, which needs an assumption about shape.

### E034 · L1 · Empirical rule · Theory §1.5

For approximately normal data, about what percentage lies within 1 standard deviation of the mean?

- A. 50%
- B. 68%
- C. 99.7%
- D. 95%

**Answer: B**

**Why B is correct.** The empirical rule: 68% within 1 sd, 95% within 2 sd, 99.7% within 3 sd.

**Why the others are wrong.**
- **A. 50%:** That is the share below the median, not within 1 sd of the mean.
- **C. 99.7%:** That is the figure for 3 sd.
- **D. 95%:** That is the figure for 2 sd.

### E035 · L2 · Chebyshev outside · Theory §1.5

Without assuming a shape, at most what fraction of data can lie 3 or more standard deviations from the mean?

- A. 0.27%
- B. 33.3%
- C. 11.1%
- D. 25%

**Answer: C**

**Why C is correct.** Chebyshev: P(|X − μ| ≥ kσ) ≤ 1/k². For k = 3 that is 1/9 ≈ 11.1%.

**Why the others are wrong.**
- **A. 0.27%:** That is the normal-distribution figure, which needs an assumption Chebyshev avoids.
- **B. 33.3%:** That is 1/k, not 1/k².
- **D. 25%:** That is the bound for k = 2.

### E036 · L1 · Symmetric skewness · Theory §1.5

What is the skewness of a perfectly symmetric data set?

- A. 0
- B. 3
- C. 1
- D. −1

**Answer: A**

**Why A is correct.** Positive and negative cubed deviations cancel exactly in a symmetric data set.

**Why the others are wrong.**
- **B. 3:** That is the kurtosis of a normal distribution, a different quantity.
- **C. 1:** A value of 1 would signal a clear right tail.
- **D. −1:** A value of −1 would signal a clear left tail.

### E037 · L1 · Range of r · Theory §1.6

Which interval contains every possible value of the correlation coefficient r?

- A. from −∞ to ∞
- B. from 0 to 1
- C. from 0 to 100
- D. from −1 to 1

**Answer: D**

**Why D is correct.** Cauchy–Schwarz gives |Cov(X, Y)| ≤ sd(X)·sd(Y), so −1 ≤ r ≤ 1.

**Why the others are wrong.**
- **A. from −∞ to ∞:** By the Cauchy–Schwarz inequality, |r| cannot exceed 1.
- **B. from 0 to 1:** Negative correlations exist, so the interval must extend below 0.
- **C. from 0 to 100:** r is a pure number, not a percentage.

### E038 · L1 · r squared · Theory §1.6

If r = −0.8, what is r²?

- A. 0.8
- B. 0.2
- C. 0.64
- D. −0.64

**Answer: C**

**Why C is correct.** r² = (−0.8)² = 0.64, i.e. 64% of the variation in y is linearly associated with x.

**Why the others are wrong.**
- **A. 0.8:** That is |r|, not its square.
- **B. 0.2:** That is 1 − 0.8, with no justification.
- **D. −0.64:** A square of a real number cannot be negative.

### E039 · L1 · Zero correlation · Theory §1.6

If the correlation between X and Y is exactly 0, what can we conclude?

- A. There is no linear association between them.
- B. Either X or Y must be constant.
- C. X and Y are independent.
- D. There is no relationship of any kind.

**Answer: A**

**Why A is correct.** Correlation measures straight-line association only. Zero correlation means no linear trend, not no relationship.

**Why the others are wrong.**
- **B. Either X or Y must be constant.:** Non-constant variables can have r = 0.
- **C. X and Y are independent.:** Y = X² with X symmetric about 0 has r = 0 but is completely dependent on X.
- **D. There is no relationship of any kind.:** Correlation detects only straight-line relationships; curves can hide behind r = 0.

### E040 · L1 · Units and correlation · Theory §1.6

Heights are converted from centimetres to inches and the correlation with weight is recomputed. What happens to r?

- A. It becomes negative.
- B. It is multiplied by 2.54.
- C. It becomes smaller by a factor of 2.54.
- D. It is unchanged.

**Answer: D**

**Why D is correct.** r is unchanged by x → ax + b with a > 0; the scale factor cancels between covariance and the standard deviations.

**Why the others are wrong.**
- **A. It becomes negative.:** A positive scale factor cannot flip the sign of r.
- **B. It is multiplied by 2.54.:** Correlation is unit-free; the scale factor cancels in r.
- **C. It becomes smaller by a factor of 2.54.:** The factor cancels between covariance and the standard deviation.

### E041 · L2 · Variance of a sum · Theory §1.6

X and Y are independent with Var(X) = 9 and Var(Y) = 16. What is Var(X + Y)?

- A. 25
- B. 5
- C. 7
- D. 49

**Answer: A**

**Why A is correct.** For independent variables the covariance is 0, so Var(X + Y) = 9 + 16 = 25.

**Why the others are wrong.**
- **B. 5:** That is the standard deviation of X + Y, not its variance.
- **C. 7:** That adds the standard deviations; sd's do not add for independent variables.
- **D. 49:** That squares the sum of standard deviations (3 + 4)²; this is only right if the correlation is 1.

### E042 · L1 · Causation · Theory §1.6

Ice-cream sales and drowning deaths are strongly correlated across months. What is the sound conclusion?

- A. The correlation must come from an arithmetic mistake.
- B. More drownings cause people to buy more ice cream.
- C. Correlation alone does not show that one causes the other.
- D. Eating ice cream causes people to drown more often.

**Answer: C**

**Why C is correct.** A shared cause (summer heat) can create correlation between unrelated outcomes. Correlation does not imply causation.

**Why the others are wrong.**
- **A. The correlation must come from an arithmetic mistake.:** The correlation can be perfectly real; it just does not imply causation.
- **B. More drownings cause people to buy more ice cream.:** The same objection applies: no causal direction follows from correlation.
- **D. Eating ice cream causes people to drown more often.:** A third factor (hot weather) drives both.

### E043 · L1 · Sign of covariance · Theory §1.6

A positive covariance between X and Y means what?

- A. Above-average x values tend to go with above-average y values.
- B. Above-average x values tend to go with below-average y values.
- C. X and Y are independent.
- D. X and Y have equal means.

**Answer: A**

**Why A is correct.** Cov is the average of (x − x̄)(y − ȳ). It is positive when the two deviations tend to share a sign.

**Why the others are wrong.**
- **B. Above-average x values tend to go with below-average y values.:** That describes a negative covariance.
- **C. X and Y are independent.:** Independent variables have zero covariance.
- **D. X and Y have equal means.:** Covariance says nothing about whether the means are equal.

### E044 · L1 · Perfect negative line · Theory §1.6

The points lie exactly on the line y = −2x + 1. What is the correlation?

- A. 1
- B. −0.5
- C. −1
- D. −2

**Answer: C**

**Why C is correct.** Points on a straight line with negative slope have r = −1, regardless of the slope's size.

**Why the others are wrong.**
- **A. 1:** The line slopes downward, so the correlation is negative.
- **B. −0.5:** Correlation is exactly −1 for any exact decreasing line, whatever the slope.
- **D. −2:** That is the slope; correlation cannot be below −1.

### E045 · L1 · Anscombe's lesson · Theory §1.6

Anscombe's quartet is four data sets with nearly identical means, variances, correlations and fitted lines. What is the lesson?

- A. The four data sets must really be one data set copied four times.
- B. Regression lines should never be fitted to real data.
- C. Plot the data: summary numbers can hide very different patterns.
- D. Correlation coefficients are always misleading and should be avoided.

**Answer: C**

**Why C is correct.** The four sets share summary numbers but have different shapes (a line, a curve, an outlier, a lever point), so a plot is essential.

**Why the others are wrong.**
- **A. The four data sets must really be one data set copied four times.:** They look completely different when plotted.
- **B. Regression lines should never be fitted to real data.:** Fitting lines is fine; one must also check the picture.
- **D. Correlation coefficients are always misleading and should be avoided.:** The correlation is correct; the issue is that it is not enough on its own.

### E046 · L2 · Pooled mean · Theory §1.7

Group A has 10 values with mean 5 and group B has 30 values with mean 9. What is the mean of all 40 values?

- A. 7
- B. 8
- C. 9
- D. 14

**Answer: B**

**Why B is correct.** The totals are 10 × 5 = 50 and 30 × 9 = 270, so the grand total is 320 over 40 values: 320/40 = 8.

**Why the others are wrong.**
- **A. 7:** That is the plain average of 5 and 9, ignoring that B is three times larger.
- **C. 9:** That ignores group A completely.
- **D. 14:** That adds the two means instead of averaging them.

### E047 · L2 · Total variance · Theory §1.7

Several groups are combined. Which statement about the total variance is correct?

- A. It is the within-group average plus the between-group variance.
- B. It is the average of the group variances and nothing more than that.
- C. It is the sum of the separate group variances, taken with equal weights.
- D. It is always equal to the largest single group variance.

**Answer: A**

**Why A is correct.** The law of total variance splits the total spread into a within-group part and a between-group part.

**Why the others are wrong.**
- **B. It is the average of the group variances and nothing more than that.:** That leaves out the spread caused by groups having different means.
- **C. It is the sum of the separate group variances, taken with equal weights.:** That ignores the group sizes and the differences between the means.
- **D. It is always equal to the largest single group variance.:** The total can exceed every group's own variance when the means differ.

### E048 · L1 · Simpson's paradox · Theory §1.7

What is Simpson's paradox?

- A. Every subgroup always agrees with the overall result of the full data.
- B. The sample mean always lies above the sample median in any data set.
- C. A trend in every subgroup can reverse after pooling the groups.
- D. A correlation always becomes stronger when the sample is made larger.

**Answer: C**

**Why C is correct.** Unequal group sizes can make the pooled comparison point the opposite way from every within-group comparison.

**Why the others are wrong.**
- **A. Every subgroup always agrees with the overall result of the full data.:** The paradox is precisely that they can disagree.
- **B. The sample mean always lies above the sample median in any data set.:** That is not a statistical law.
- **D. A correlation always becomes stronger when the sample is made larger.:** Sample size does not govern the paradox.

### E049 · L2 · Welford's method · Theory §1.7

Which three quantities does Welford's running update need to keep?

- A. the running median together with the running range of the data
- B. only the running mean and the running maximum of the data
- C. every single observation that has been seen so far
- D. the count, the mean and M₂ (the sum of squared deviations)

**Answer: D**

**Why D is correct.** Welford's update stores n, the mean and M₂ = Σ(xᵢ − x̄)², so memory use is constant.

**Why the others are wrong.**
- **A. the running median together with the running range of the data:** These are not enough to update the variance.
- **B. only the running mean and the running maximum of the data:** The mean alone cannot give a variance.
- **C. every single observation that has been seen so far:** Storing all the data is exactly what the method avoids.

### E050 · L2 · Shifting before squaring · Theory §1.7

The data have a huge mean and a tiny spread, and the shortcut formula Σx² − n x̄² gives nonsense. What is a good fix?

- A. Subtract a constant (like the first value) from every observation first.
- B. Round every observation to the nearest whole number first.
- C. Square each observation twice before summing them up.
- D. Divide every observation by the sample size before starting.

**Answer: A**

**Why A is correct.** Variance is unchanged by shifting, and the shifted numbers are small, so no precision is lost in the subtraction.

**Why the others are wrong.**
- **B. Round every observation to the nearest whole number first.:** Rounding adds error and does not cure the cancellation.
- **C. Square each observation twice before summing them up.:** That makes the numbers larger and the cancellation worse.
- **D. Divide every observation by the sample size before starting.:** Rescaling does not remove the subtraction of two nearly equal large numbers.

### E051 · L2 · Pooled pass rate · Theory §1.7

School A has 100 students with an 80% pass rate; school B has 300 students with a 60% pass rate. What is the overall pass rate?

- A. 60%
- B. 65%
- C. 70%
- D. 75%

**Answer: B**

**Why B is correct.** Passes: 80 + 180 = 260 out of 400 students, so 260/400 = 65%.

**Why the others are wrong.**
- **A. 60%:** That ignores school A entirely.
- **C. 70%:** That averages 80 and 60 with equal weight, ignoring the school sizes.
- **D. 75%:** That swaps the weights, giving the larger weight to school A.

### E052 · L1 · Geometric mean · Theory §1.8

What is the geometric mean of 2 and 8?

- A. 10
- B. 4
- C. 3.2
- D. 5

**Answer: B**

**Why B is correct.** GM = √(2 × 8) = √16 = 4.

**Why the others are wrong.**
- **A. 10:** That is the sum.
- **C. 3.2:** That is the harmonic mean.
- **D. 5:** That is the arithmetic mean.

### E053 · L1 · Harmonic mean · Theory §1.8

What is the harmonic mean of 2 and 6?

- A. 4
- B. 1.5
- C. 3.46
- D. 3

**Answer: D**

**Why D is correct.** HM = 2/(1/2 + 1/6) = 2/(2/3) = 3.

**Why the others are wrong.**
- **A. 4:** That is the arithmetic mean.
- **B. 1.5:** That is the value 2/(2 + 6) × 6, which has no meaning here.
- **C. 3.46:** That is the geometric mean, √12.

### E054 · L1 · Which mean: growth · Theory §1.8

Which average is appropriate for the typical per-period growth factor of an investment?

- A. harmonic mean
- B. mode
- C. geometric mean
- D. arithmetic mean

**Answer: C**

**Why C is correct.** Growth factors multiply, so the constant factor with the same product is their geometric mean.

**Why the others are wrong.**
- **A. harmonic mean:** That is for averaging rates over equal distances or amounts.
- **B. mode:** The most frequent factor says nothing about the compound outcome.
- **D. arithmetic mean:** That overstates compound growth when the factors vary.

### E055 · L1 · Which mean: speeds · Theory §1.8

A trip is made in equal-length legs at different speeds. Which average gives the overall average speed?

- A. geometric mean
- B. harmonic mean
- C. arithmetic mean
- D. median

**Answer: B**

**Why B is correct.** Total distance over total time works out to n/Σ(1/vᵢ), the harmonic mean.

**Why the others are wrong.**
- **A. geometric mean:** It does not equal total distance over total time.
- **C. arithmetic mean:** That would be right only if equal times, not equal distances, were spent at each speed.
- **D. median:** The middle speed ignores how long is spent at each speed.

### E056 · L2 · Round trip · Theory §1.8

A route is driven at 30 km/h and the return at 60 km/h. What is the average speed for the whole round trip?

- A. 30 km/h
- B. 45 km/h
- C. 40 km/h
- D. 42.4 km/h

**Answer: C**

**Why C is correct.** Time = d/30 + d/60 = d/20 for a total distance of 2d, so the average speed is 2d/(d/20) = 40 km/h.

**Why the others are wrong.**
- **A. 30 km/h:** The faster return leg raises the average above the slow leg's speed.
- **B. 45 km/h:** That is the arithmetic mean of the two speeds.
- **D. 42.4 km/h:** That is the geometric mean, which is not total distance over total time.

### E057 · L2 · Order of the means · Theory §1.8

For positive numbers that are not all equal, which ordering is correct?

- A. arithmetic < geometric < harmonic
- B. geometric < arithmetic < harmonic
- C. all three are always equal
- D. harmonic < geometric < arithmetic

**Answer: D**

**Why D is correct.** HM ≤ GM ≤ AM, with equality only for identical values.

**Why the others are wrong.**
- **A. arithmetic < geometric < harmonic:** This reverses the correct order.
- **B. geometric < arithmetic < harmonic:** The harmonic mean is the smallest, not the largest.
- **C. all three are always equal:** They are equal only when all the numbers are identical.

### E058 · L2 · Up 100%, down 50% · Theory §1.8

An investment doubles in year 1 and then loses half its value in year 2. What is the net change over the two years?

- A. −25% (a net loss of a quarter)
- B. 0% (no net change)
- C. +25% (the average of +100% and −50%)
- D. +50% (adding the two percentages)

**Answer: B**

**Why B is correct.** The growth factors are 2 and 0.5 and their product is 1, so the investment ends where it began.

**Why the others are wrong.**
- **A. −25% (a net loss of a quarter):** The factors multiply to 2 × 0.5 = 1, so there is no loss overall.
- **C. +25% (the average of +100% and −50%):** That is the arithmetic mean of +100% and −50%, which is not the compound result.
- **D. +50% (adding the two percentages):** That is just 100% − 50%, adding percentages instead of multiplying factors.

### E059 · L2 · P/E of a portfolio · Theory §1.8

Equal amounts of money are invested in stocks with P/E ratios 10 and 40. What kind of average gives the portfolio's P/E?

- A. geometric mean
- B. mode
- C. harmonic mean
- D. arithmetic mean

**Answer: C**

**Why C is correct.** Earnings per unit of money is 1/PE, and these earnings yields average arithmetically, so P/E averages harmonically.

**Why the others are wrong.**
- **A. geometric mean:** It does not correspond to total price over total earnings.
- **B. mode:** No value is most frequent here, and it would not matter anyway.
- **D. arithmetic mean:** That would overstate the P/E, since the expensive stock earns little per unit of money.

### E060 · L1 · ECDF at the maximum · Theory §1.9

What is the empirical CDF Fₙ(t) for any t at or above the largest observation?

- A. 1
- B. 0
- C. 1/n
- D. 0.5

**Answer: A**

**Why A is correct.** All n values are at or below t, so Fₙ(t) = n/n = 1.

**Why the others are wrong.**
- **B. 0:** That is the value below the smallest observation.
- **C. 1/n:** That is the size of one jump.
- **D. 0.5:** That is the value at the median.

### E061 · L2 · ECDF value · Theory §1.9

For the data 2, 5, 5, 8, what is F₄(5)?

- A. 0.25
- B. 0.5
- C. 1
- D. 0.75

**Answer: D**

**Why D is correct.** Three of the four values (2, 5, 5) are at or below 5, so F₄(5) = 3/4.

**Why the others are wrong.**
- **A. 0.25:** That counts only the value 2.
- **B. 0.5:** That counts only the values strictly below 5 (just the 2) plus one 5, ignoring the repeat.
- **C. 1:** The value 8 is above 5, so not all the data are at or below 5.

### E062 · L2 · Size of a jump · Theory §1.9

In a sample of n = 10, a value occurs exactly 3 times. How large is the jump of the empirical CDF at that value?

- A. 0.7
- B. 0.1
- C. 3
- D. 0.3

**Answer: D**

**Why D is correct.** Each observation carries 1/n, so three copies give a jump of 3/10 = 0.3.

**Why the others are wrong.**
- **A. 0.7:** That is the remaining mass, 1 − 0.3.
- **B. 0.1:** That is the jump for a single occurrence.
- **C. 3:** A CDF cannot jump by more than 1; the jump is a proportion.

### E063 · L2 · Median from the ECDF · Theory §1.9

How can the sample median be read from the empirical CDF?

- A. It is the smallest t at which Fₙ(t) reaches 0.5 or more.
- B. It is the value of t at which Fₙ(t) equals the mean.
- C. It is the t at which the staircase is steepest.
- D. It is the largest t at which Fₙ(t) equals 0.

**Answer: A**

**Why A is correct.** The median is the 0.5-quantile: the first value where at least half of the data lie at or below.

**Why the others are wrong.**
- **B. It is the value of t at which Fₙ(t) equals the mean.:** The ECDF values are proportions, not data values to be compared to a mean.
- **C. It is the t at which the staircase is steepest.:** Steepness reflects repeated values, not the middle of the data.
- **D. It is the largest t at which Fₙ(t) equals 0.:** That is the point just below the smallest observation.

### E064 · L1 · Shape of the ECDF · Theory §1.9

Which description fits the empirical CDF of any sample?

- A. a straight line from 0 to n
- B. a non-decreasing staircase from 0 up to 1
- C. a staircase that goes up and then down
- D. a smooth bell curve

**Answer: B**

**Why B is correct.** Fₙ(t) counts the data at or below t, so it can only increase, in jumps of 1/n, from 0 to 1.

**Why the others are wrong.**
- **A. a straight line from 0 to n:** It runs from 0 to 1 and moves in jumps, not along a line to n.
- **C. a staircase that goes up and then down:** A CDF can never decrease.
- **D. a smooth bell curve:** That is a density, not a CDF, and the ECDF is a step function.

### E065 · L1 · Resistant statistic · Theory §1.10

Which of these is hardly affected by one extreme observation?

- A. the range
- B. the median
- C. the standard deviation
- D. the mean

**Answer: B**

**Why B is correct.** The median depends only on the order of the data, not on how extreme the largest values are.

**Why the others are wrong.**
- **A. the range:** The range is defined by the extremes, so it is changed directly.
- **C. the standard deviation:** Squared deviations make it even more sensitive than the mean.
- **D. the mean:** Every value contributes its size to the mean, so one huge value moves it.

### E066 · L1 · Breakdown of the median · Theory §1.10

Roughly what fraction of the data can be corrupted before the median can be made arbitrarily wrong?

- A. 50%
- B. 100%
- C. 10%
- D. 0%

**Answer: A**

**Why A is correct.** The median's breakdown point is 50%: the good values must be a majority to control the middle.

**Why the others are wrong.**
- **B. 100%:** Once more than half the data are corrupted, the median is no longer determined by the good values.
- **C. 10%:** That is the typical trimming fraction, not the median's breakdown point.
- **D. 0%:** That is the breakdown point of the mean: a single bad value can ruin it.

### E067 · L1 · Scaled MAD · Theory §1.10

To estimate the standard deviation of normal data from the MAD, one multiplies the MAD by which constant?

- A. 1.96
- B. 1.4826
- C. 0.6745
- D. 3

**Answer: B**

**Why B is correct.** MAD ≈ 0.6745σ for normal data, so σ ≈ MAD/0.6745 = 1.4826 × MAD.

**Why the others are wrong.**
- **A. 1.96:** That is the 97.5% normal quantile used in confidence intervals.
- **C. 0.6745:** That is the reciprocal; MAD ≈ 0.6745σ, so σ ≈ MAD/0.6745.
- **D. 3:** That is the Chebyshev/empirical rule multiplier for 3 sd, which has no link with MAD.

### E068 · L1 · Winsorising · Theory §1.10

What does winsorising the extreme 10% of a sample do?

- A. It deletes the extreme values from the sample entirely.
- B. It caps the extremes at the nearest values that are kept.
- C. It doubles the extreme values to emphasise them.
- D. It replaces all of them with the overall sample mean.

**Answer: B**

**Why B is correct.** Winsorising caps the extremes at the most extreme retained values instead of discarding them.

**Why the others are wrong.**
- **A. It deletes the extreme values from the sample entirely.:** That is trimming, not winsorising.
- **C. It doubles the extreme values to emphasise them.:** Doubling would make outliers worse.
- **D. It replaces all of them with the overall sample mean.:** The replacement values are the nearest retained data points, not the mean.

### E069 · L2 · Trimmed mean · Theory §1.10

A 10% trimmed mean of 20 observations averages how many values?

- A. 20
- B. 18
- C. 10
- D. 16

**Answer: D**

**Why D is correct.** 10% of 20 is 2 values trimmed from each end, leaving 20 − 4 = 16.

**Why the others are wrong.**
- **A. 20:** That is the plain mean with no trimming.
- **B. 18:** That drops only one value from each end (5%).
- **C. 10:** That would drop half the data.

### E070 · L1 · Breakdown of the mean · Theory §1.10

What is the breakdown point of the sample mean?

- A. 25% (as for the IQR)
- B. 50% (as for the median)
- C. 0 (a single bad value suffices)
- D. 10% (a common trimming level)

**Answer: C**

**Why C is correct.** A single arbitrarily large value drags the mean arbitrarily far, so its breakdown point is 0.

**Why the others are wrong.**
- **A. 25% (as for the IQR):** That is the IQR's breakdown point.
- **B. 50% (as for the median):** That is the median's breakdown point.
- **D. 10% (a common trimming level):** That is a common trimming level, not the mean's breakdown point.

### E071 · L2 · Survivorship bias · Theory §1.11

A database reports the average return of funds that exist today and omits funds that closed. What is the problem?

- A. It has no effect on the average since closed funds are few.
- B. It overstates past returns because the poor funds disappeared.
- C. It makes the average return look more negative than it was.
- D. It understates past returns because good funds disappeared.

**Answer: B**

**Why B is correct.** Survivorship bias: only the survivors are observed, so the average of what remains looks better than the truth.

**Why the others are wrong.**
- **A. It has no effect on the average since closed funds are few.:** The closed funds were mostly poor performers, so removing them matters.
- **C. It makes the average return look more negative than it was.:** The sample is left with the winners, so the average is more positive.
- **D. It understates past returns because good funds disappeared.:** Removing the failures pushes the average up, not down.

### E072 · L2 · Class-size paradox · Theory §1.11

Compared with the average class size over classes, what is the average class size experienced by students?

- A. larger, because big classes contain more students
- B. exactly the same
- C. smaller, because small classes are more common
- D. unrelated to the first

**Answer: A**

**Why A is correct.** Sampling a student picks class size s with probability proportional to s, so larger classes are over-represented.

**Why the others are wrong.**
- **B. exactly the same:** They agree only if every class has the same size.
- **C. smaller, because small classes are more common:** Counting students gives large classes more weight, not less.
- **D. unrelated to the first:** Both come from the same sizes, but weight them differently.

### E073 · L2 · Size-biased mean · Theory §1.11

If items are sampled with probability proportional to their size X, what is the mean size of the sampled items?

- A. E[X]²
- B. Var(X)/E[X]
- C. E[X]/E[X²]
- D. E[X²]/E[X]

**Answer: D**

**Why D is correct.** Weighting each size x by x gives Σx·x P(x)/Σx P(x) = E[X²]/E[X], which is at least E[X].

**Why the others are wrong.**
- **A. E[X]²:** That is the square of the ordinary mean.
- **B. Var(X)/E[X]:** That is not the size-biased mean; it is the gap between the size-biased and the ordinary mean.
- **C. E[X]/E[X²]:** This is the reciprocal of the right formula.

### E074 · L2 · Friendship paradox · Theory §1.11

What does the friendship paradox say?

- A. On average, your friends have more friends than you do.
- B. Popular people have fewer friends than average.
- C. Everyone has the same number of friends.
- D. Your friends have fewer friends than you do on average.

**Answer: A**

**Why A is correct.** People with many friends appear on more friend lists, so a random friend tends to be better connected than a random person.

**Why the others are wrong.**
- **B. Popular people have fewer friends than average.:** The opposite is the issue: popular people appear in many friend lists.
- **C. Everyone has the same number of friends.:** The paradox arises precisely because degrees vary.
- **D. Your friends have fewer friends than you do on average.:** The sampling of friends over-represents well-connected people.

### E075 · L2 · Where to armour · Theory §1.11

Returning bombers show few hits on the engines. What is the right inference about armour?

- A. The engines need no armour, since they are rarely hit.
- B. The data prove that engines are never hit.
- C. Armour should go where the returning planes have most holes.
- D. The engines are the weak point: planes hit there often did not return.

**Answer: D**

**Why D is correct.** Survivors are a filtered sample. The lack of engine hits among them suggests that engine hits were deadly.

**Why the others are wrong.**
- **A. The engines need no armour, since they are rarely hit.:** The rarity is among survivors; engine hits were fatal and so are missing.
- **B. The data prove that engines are never hit.:** The data are filtered by survival, so they say nothing like that.
- **C. Armour should go where the returning planes have most holes.:** Those hits were survivable, so armour there adds little.

### E076 · L2 · Inspection paradox · Theory §1.11

You arrive at a random moment at a bus stop where gap lengths vary. How does the gap you land in compare with a typical gap?

- A. It tends to be shorter, because short gaps are more frequent.
- B. It tends to be longer, because long gaps cover more of the time axis.
- C. It cannot be compared with the typical gap.
- D. It has exactly the typical length.

**Answer: B**

**Why B is correct.** A random time falls into a gap with probability proportional to its length, so the gap seen is size-biased.

**Why the others are wrong.**
- **A. It tends to be shorter, because short gaps are more frequent.:** Frequent does not mean time-weighted; long gaps occupy more time.
- **C. It cannot be compared with the typical gap.:** It can be compared and is on average larger, by E[G²]/E[G] versus E[G].
- **D. It has exactly the typical length.:** That would hold only if all gaps had the same length.

### E077 · L1 · Selection bias · Theory §1.11

A website asks visitors to rate it and only motivated users reply. Why is the average rating unreliable?

- A. Respondents are self-selected, so the sample is unrepresentative.
- B. Averages can never be computed from ratings on a scale.
- C. The sample is far too large to analyse with a computer.
- D. The ratings must all be identical to one another.

**Answer: A**

**Why A is correct.** Self-selection means those who respond differ systematically from those who do not.

**Why the others are wrong.**
- **B. Averages can never be computed from ratings on a scale.:** Averages can be computed; the issue is the sample.
- **C. The sample is far too large to analyse with a computer.:** Size is not the issue; representativeness is.
- **D. The ratings must all be identical to one another.:** Ratings can vary; the problem is who answers.

### E078 · L2 · Log return · Theory §1.12

A price rises from 100 to 104. What is the log return?

- A. 0.0408
- B. 0.0392
- C. 0.0400
- D. −0.0392

**Answer: B**

**Why B is correct.** r = ln(104/100) = ln 1.04 ≈ 0.0392.

**Why the others are wrong.**
- **A. 0.0408:** That is e^0.04 − 1, which has no meaning for this question.
- **C. 0.0400:** That is the simple return, 104/100 − 1.
- **D. −0.0392:** That is the sign-flipped value; the price went up, so the log return is positive.

### E079 · L2 · Adding log returns · Theory §1.12

Three daily log returns are +1%, +2% and −1%. What is the total log return over the three days?

- A. 4%
- B. 1.99%
- C. 2%
- D. 0.67%

**Answer: C**

**Why C is correct.** Log returns add over time: 1% + 2% − 1% = 2%.

**Why the others are wrong.**
- **A. 4%:** That adds the sizes of the returns and ignores the sign of the last one.
- **B. 1.99%:** That multiplies the numbers as if they were simple returns, (1.01)(1.02)(0.99) − 1.
- **D. 0.67%:** That is the average, not the total.

### E080 · L2 · Weekly volatility · Theory §1.12

Daily returns are uncorrelated with a standard deviation of 2%. What is the standard deviation over a 5-day week?

- A. 4.47%
- B. 2%
- C. 10%
- D. 0.89%

**Answer: A**

**Why A is correct.** Variances add for uncorrelated days, so the 5-day sd is 2% × √5 ≈ 4.47%.

**Why the others are wrong.**
- **B. 2%:** The weekly sd is larger than the daily one.
- **C. 10%:** That multiplies by 5, which would require the returns to be perfectly correlated.
- **D. 0.89%:** That divides by √5 instead of multiplying.

### E081 · L2 · Annual volatility · Theory §1.12

Monthly returns are uncorrelated with a standard deviation of 5%. What is the annual standard deviation?

- A. 1.44%
- B. 17.3%
- C. 5%
- D. 60%

**Answer: B**

**Why B is correct.** σ_annual = 5% × √12 ≈ 17.3%.

**Why the others are wrong.**
- **A. 1.44%:** That divides by √12.
- **C. 5%:** Annual volatility is larger than monthly volatility.
- **D. 60%:** That multiplies by 12; variances add, not standard deviations.

### E082 · L2 · Arithmetic versus geometric · Theory §1.12

Over many periods with varying returns, how does the arithmetic mean of the simple returns compare with the geometric (compound) growth rate?

- A. It is larger or equal, and equal only if every return is the same.
- B. It is always smaller than the geometric mean growth rate.
- C. The two quantities are unrelated to each other.
- D. It is always exactly equal to the geometric mean growth rate.

**Answer: A**

**Why A is correct.** By the AM–GM inequality, the arithmetic mean of the growth factors is at least their geometric mean.

**Why the others are wrong.**
- **B. It is always smaller than the geometric mean growth rate.:** The arithmetic mean is at least the geometric mean.
- **C. The two quantities are unrelated to each other.:** They are linked by the drag of roughly σ²/2.
- **D. It is always exactly equal to the geometric mean growth rate.:** Variation in returns creates a volatility drag.

### E083 · L1 · Cauchy mean · Theory §1.12

What is special about the mean of the Cauchy distribution?

- A. It equals the variance.
- B. It equals zero and averages converge quickly.
- C. It is infinite and positive.
- D. It does not exist.

**Answer: D**

**Why D is correct.** The integral of |x| times the density diverges, so the Cauchy distribution has no mean.

**Why the others are wrong.**
- **A. It equals the variance.:** Neither exists.
- **B. It equals zero and averages converge quickly.:** The symmetric shape suggests 0, but the integral defining the mean diverges.
- **C. It is infinite and positive.:** It is undefined, not positive infinity.

### E084 · L2 · Heavy tails and sd · Theory §1.12

Why can the sample standard deviation be unreliable for heavy-tailed data?

- A. It ignores extreme values.
- B. It is always zero.
- C. It is dominated by a few huge observations.
- D. It cannot be computed for large samples.

**Answer: C**

**Why C is correct.** Squared deviations amplify the extremes, so a few tail events can dominate the result.

**Why the others are wrong.**
- **A. It ignores extreme values.:** The opposite is true; squaring gives extremes extra weight.
- **B. It is always zero.:** It is positive whenever the data vary.
- **D. It cannot be computed for large samples.:** It can be computed for any sample size.

### E085 · L1 · Sharpe ratio · Theory §1.12

Which formula defines the Sharpe ratio?

- A. standard deviation of returns / mean return of the asset
- B. (mean return − risk-free rate) / the mean return itself
- C. (mean return − risk-free rate) / standard deviation of returns
- D. (mean return − risk-free rate) / variance of returns

**Answer: C**

**Why C is correct.** The Sharpe ratio is excess return per unit of risk: (μ − r_f)/σ.

**Why the others are wrong.**
- **A. standard deviation of returns / mean return of the asset:** That is the coefficient of variation.
- **B. (mean return − risk-free rate) / the mean return itself:** That is not a risk-adjusted measure.
- **D. (mean return − risk-free rate) / variance of returns:** Variance has the wrong units; the ratio uses the standard deviation.

### E086 · L1 · Value at Risk · Theory §1.4

A 99% one-day Value at Risk of 3% means what?

- A. A loss larger than 3% is expected on only about 1% of days.
- B. The worst loss that could ever happen in one day is 3%.
- C. The loss is exactly 3% on 99% of all trading days.
- D. The average loss on a typical trading day is about 3%.

**Answer: A**

**Why A is correct.** VaR at 99% is the 1% upper quantile of the loss distribution.

**Why the others are wrong.**
- **B. The worst loss that could ever happen in one day is 3%.:** VaR does not cap losses; the remaining 1% can be larger.
- **C. The loss is exactly 3% on 99% of all trading days.:** VaR is a threshold for rare losses, not a typical loss.
- **D. The average loss on a typical trading day is about 3%.:** The average is not a tail quantile.

### E087 · L2 · Return distributions · Theory §1.12

Daily stock returns typically show what feature compared with the normal distribution?

- A. positive excess kurtosis (heavier tails)
- B. negative excess kurtosis
- C. a bounded range
- D. zero skewness and zero kurtosis always

**Answer: A**

**Why A is correct.** Large moves occur more often than a normal curve predicts: excess kurtosis is positive.

**Why the others are wrong.**
- **B. negative excess kurtosis:** That would mean fewer extreme moves than the normal.
- **C. a bounded range:** Returns can take very large values, far beyond a bounded range.
- **D. zero skewness and zero kurtosis always:** Real returns are not exactly normal.

### E088 · L2 · Annualising the mean · Theory §1.12

A strategy earns 0.04% per day on average. Using 252 trading days, what is the annual mean return (simple scaling)?

- A. 10.08%
- B. 0.04%
- C. 0.635%
- D. 14.6%

**Answer: A**

**Why A is correct.** The mean scales with time: 0.04% × 252 = 10.08%.

**Why the others are wrong.**
- **B. 0.04%:** That ignores the number of days.
- **C. 0.635%:** That applies the √T rule, which is for volatility, to the mean.
- **D. 14.6%:** That uses 365 calendar days instead of the stated 252 trading days.

### E089 · L2 · Small returns · Theory §1.12

For a very small return R, how does the log return ln(1 + R) compare with R?

- A. It is about twice R.
- B. It is always negative.
- C. It is almost the same as R.
- D. It is about R².

**Answer: C**

**Why C is correct.** ln(1 + R) ≈ R − R²/2, which is very close to R when R is small.

**Why the others are wrong.**
- **A. It is about twice R.:** ln(1 + R) ≈ R − R²/2, which is close to R, not 2R.
- **B. It is always negative.:** It has the same sign as R.
- **D. It is about R².:** R² is much smaller than R for small R.

### E090 · L2 · Grouped mean · Theory §1.2

A table shows value 0 twice, value 1 three times and value 2 five times. What is the mean?

- A. 1.3
- B. 1.0
- C. 13
- D. 2

**Answer: A**

**Why A is correct.** Σf·x = 0 + 3 + 10 = 13 over 10 observations: 13/10 = 1.3.

**Why the others are wrong.**
- **B. 1.0:** That is the unweighted mean of 0, 1, 2, ignoring the frequencies.
- **C. 13:** That is the sum of f·x with the same total, but not divided by the 10 observations.
- **D. 2:** That is the most frequent value, the mode.

### E091 · L1 · Interpreting z · Theory §1.4

A value has z = −1.5. What does this mean?

- A. It lies 1.5 standard deviations below the mean.
- B. It lies 1.5% below the mean.
- C. It lies 1.5 units below the mean.
- D. It lies 1.5 standard deviations above the mean.

**Answer: A**

**Why A is correct.** z = (x − x̄)/s; a negative sign means below the mean and the size is in standard-deviation units.

**Why the others are wrong.**
- **B. It lies 1.5% below the mean.:** z is not a percentage.
- **C. It lies 1.5 units below the mean.:** z is measured in standard deviations, not in the data's own units.
- **D. It lies 1.5 standard deviations above the mean.:** The negative sign indicates below.

### E092 · L1 · Standardised data · Theory §1.4

If every value is converted to its z-score, what are the mean and standard deviation of the new data?

- A. mean 0 and standard deviation 0
- B. the same mean and standard deviation as before
- C. mean 1 and standard deviation 0
- D. mean 0 and standard deviation 1

**Answer: D**

**Why D is correct.** Subtracting the mean centres the data at 0; dividing by s rescales the spread to 1.

**Why the others are wrong.**
- **A. mean 0 and standard deviation 0:** A standardised set still has spread.
- **B. the same mean and standard deviation as before:** Standardising changes both: it centres and rescales.
- **C. mean 1 and standard deviation 0:** The roles are swapped.

### E093 · L1 · Variance and sd · Theory §1.3

A data set has variance 49. What is its standard deviation?

- A. 14
- B. 24.5
- C. 2401
- D. 7

**Answer: D**

**Why D is correct.** sd = √variance = √49 = 7.

**Why the others are wrong.**
- **A. 14:** That doubles the root.
- **B. 24.5:** That halves the variance, which has no meaning.
- **C. 2401:** That squares the variance instead of taking its root.

### E094 · L2 · Missing value · Theory §1.2

Five numbers have mean 12. Four of them are 10, 11, 13 and 14. What is the fifth?

- A. 12
- B. 11
- C. 13
- D. 60

**Answer: A**

**Why A is correct.** The total must be 5 × 12 = 60 and 10 + 11 + 13 + 14 = 48, so the fifth is 12.

**Why the others are wrong.**
- **B. 11:** That would make the sum 59, giving a mean of 11.8, not 12.
- **C. 13:** That would make the sum 61, giving a mean of 12.2, not 12.
- **D. 60:** That is the required total, not the fifth value.

### E095 · L2 · Up 25%, down 20% · Theory §1.8

A price rises by 25% and then falls by 20%. What is the net change?

- A. −5%
- B. +2.5%
- C. +5%
- D. 0%

**Answer: D**

**Why D is correct.** 1.25 × 0.80 = 1.00, so the price returns to where it started.

**Why the others are wrong.**
- **A. −5%:** That has the wrong sign and uses the same flawed subtraction.
- **B. +2.5%:** That averages the two percentages.
- **C. +5%:** That is 25% − 20%, which adds percentages instead of multiplying factors.

### E096 · L2 · Which is largest · Theory §1.2

For the data 1, 1, 1, 2, 100, which summary is largest?

- A. all three are equal
- B. the mean
- C. the mode
- D. the median

**Answer: B**

**Why B is correct.** The mean is 105/5 = 21, while the median and the mode are both 1; the outlier pulls only the mean.

**Why the others are wrong.**
- **A. all three are equal:** The mean is 21 while the median and mode are 1.
- **C. the mode:** The mode is 1, the most frequent value.
- **D. the median:** The median is 1, the middle sorted value.

### E097 · L1 · Five-number summary · Theory §1.4

Which list is the five-number summary?

- A. Q1, Q2, Q3, Q4, Q5
- B. mean, variance, skewness, kurtosis, range
- C. mode, mean, median, range, variance
- D. minimum, Q1, median, Q3, maximum

**Answer: D**

**Why D is correct.** The five-number summary uses the two extremes and the three quartiles.

**Why the others are wrong.**
- **A. Q1, Q2, Q3, Q4, Q5:** Quartiles number only three cut points.
- **B. mean, variance, skewness, kurtosis, range:** Those are moments and a range, not the quantile summary.
- **C. mode, mean, median, range, variance:** That mixes measures without describing the distribution's quantiles.

### E098 · L2 · Sample sd of four numbers · Theory §1.3

What is the sample standard deviation of 2, 4, 6, 8?

- A. 6.67
- B. 2.24
- C. 5
- D. 2.58

**Answer: D**

**Why D is correct.** The mean is 5 and Σ(x − x̄)² = 20, so s² = 20/3 = 6.67 and s = 2.58.

**Why the others are wrong.**
- **A. 6.67:** That is the sample variance, not its square root.
- **B. 2.24:** That divides by n = 4, giving the population standard deviation √5.
- **C. 5:** That is the population variance, with the divisor n.

### E099 · L1 · Negative covariance · Theory §1.6

For the pairs (1, 3), (2, 2), (3, 1), what is the sign of the covariance?

- A. undefined
- B. positive
- C. zero
- D. negative

**Answer: D**

**Why D is correct.** Above-average x goes with below-average y, so the product of deviations is negative.

**Why the others are wrong.**
- **A. undefined:** Both variables vary, so the covariance is defined.
- **B. positive:** As x rises, y falls, so the deviations have opposite signs.
- **C. zero:** The relationship is an exact downward line, so the covariance cannot be zero.

### E100 · L1 · Correlation with itself · Theory §1.6

What is the correlation of a (non-constant) variable with itself?

- A. its variance
- B. 1
- C. −1
- D. 0

**Answer: B**

**Why B is correct.** Cov(X, X) = Var(X), so r = Var(X)/(sd(X)·sd(X)) = 1.

**Why the others are wrong.**
- **A. its variance:** Correlation is unit-free; variance has units of squares.
- **C. −1:** The relationship slopes upward, so r is positive.
- **D. 0:** A variable is perfectly linearly related to itself.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| E001 | C | E002 | A | E003 | D | E004 | C | E005 | C |
| E006 | D | E007 | B | E008 | D | E009 | B | E010 | B |
| E011 | C | E012 | B | E013 | A | E014 | D | E015 | A |
| E016 | C | E017 | D | E018 | B | E019 | C | E020 | C |
| E021 | B | E022 | B | E023 | D | E024 | A | E025 | A |
| E026 | C | E027 | C | E028 | D | E029 | C | E030 | C |
| E031 | D | E032 | B | E033 | B | E034 | B | E035 | C |
| E036 | A | E037 | D | E038 | C | E039 | A | E040 | D |
| E041 | A | E042 | C | E043 | A | E044 | C | E045 | C |
| E046 | B | E047 | A | E048 | C | E049 | D | E050 | A |
| E051 | B | E052 | B | E053 | D | E054 | C | E055 | B |
| E056 | C | E057 | D | E058 | B | E059 | C | E060 | A |
| E061 | D | E062 | D | E063 | A | E064 | B | E065 | B |
| E066 | A | E067 | B | E068 | B | E069 | D | E070 | C |
| E071 | B | E072 | A | E073 | D | E074 | A | E075 | D |
| E076 | B | E077 | A | E078 | B | E079 | C | E080 | A |
| E081 | B | E082 | A | E083 | D | E084 | C | E085 | C |
| E086 | A | E087 | A | E088 | A | E089 | C | E090 | A |
| E091 | A | E092 | D | E093 | D | E094 | A | E095 | D |
| E096 | B | E097 | D | E098 | D | E099 | D | E100 | B |

*Answer-position balance: {'A': 25, 'B': 25, 'C': 25, 'D': 25}.*
